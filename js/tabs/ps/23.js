// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "مشروع ١: تتحكم في جهازك",
      l: 3,
      time: R`حوالي ساعة ونص`,
      goal: [
        R`تقفل جهازك أو تعمله restart بعد مهلة، وتلغي المعاد قبل ما يحصل.`,
        R`تكتب أداة ترفض المدخلات الغلط قبل ما تبدأ تشتغل أصلًا.`,
        R`تجرّب الوظيفة الخطرة بـ [[-WhatIf]] من غير ما ينفّذ حاجة.`,
        R`تنادي الأداة من أي فولدر زي أي أمر، مش تدوّر على مسار الملف.`,
      ],
      use: {
        prog: R`الأداة دي هي أصغر نموذج لأي CLI: واجهة، تحقق من المدخلات، وضع معاينة، لوج، وكود خروج. نفس الهيكل في [[git]] و [[docker]] و [[kubectl]]، وهو اللي هتكتبه لما تعمل أداة للفريق.`,
        net: R`إعادة تشغيل سيرفر بعد مهلة، مع إمكانية الإلغاء، هي عملية يومية في إدارة السيرفرات. والـ [[-WhatIf]] هي اللي بتخليك تجرّب على سيرفر إنتاج من غير ما تقع.`,
        cs: R`فصل الواجهة (الـ parameters) عن التنفيذ هو أول درس في تصميم البرامج: لو اتلخبطوا، أي واجهة جديدة معناها إعادة كتابة.`,
        work: R`أي حاجة بتعملها كل يوم بإيدك تستاهل أداة. الوقت اللي بتاخده الأداة مرة واحدة بترجعه في أول أسبوع.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\pc-tool" -Force
Set-Location "$HOME\lab\pc-tool"`,
      projects: [
        { lvl: 'صغير', t: R`لعبة خمّن الرقم`, what: R`الجهاز بيفكر في رقم بـ [[Get-Random]] وانت بتخمّن، وهو بيقولك أكبر ولا أصغر. تمرين على [[while]] و [[Read-Host]] والتحقق من المدخل — نفس التحقق بتاع درس ٢ بس في لعبة.`, done: R`الإدخال الغلط (حروف، أو رقم بره ١ لـ ١٠٠) بيطبع رسالة ومبيتحسبش محاولة، والتخمين الصح بيطبع عدد المحاولات، و [[-Max 10]] بيغيّر المدى.`, sol: R`~~~powershell
# guess.ps1
param(
    [ValidateRange(2, 1000)]
    [int]$Max = 100
)

$secret = Get-Random -Minimum 1 -Maximum ($Max + 1)
$tries  = 0

while ($true) {
    $text = Read-Host "خمّن رقم من 1 لـ $Max"
    $n = 0
    if (-not [int]::TryParse($text, [ref]$n)) {
        Write-Host "'$text' مش رقم، جرّب تاني" -ForegroundColor Yellow
        continue
    }
    if ($n -lt 1 -or $n -gt $Max) {
        Write-Host "الرقم لازم يبقى من 1 لـ $Max" -ForegroundColor Yellow
        continue
    }
    $tries++
    if ($n -lt $secret)     { Write-Host 'أكبر' }
    elseif ($n -gt $secret) { Write-Host 'أصغر' }
    else {
        Write-Host "صح! الرقم $secret، وخدت $tries محاولة" -ForegroundColor Green
        break
    }
}
~~~

جرّبناه بـ [[-Max 10]] والردود: [[abc]] ثم [[0]] ثم [[11]] ثم Enter فاضي ثم 1 و 2 و 3...

~~~text الناتج (PowerShell 7.7، الرقم السري طلع 4)
'abc' مش رقم، جرّب تاني
الرقم لازم يبقى من 1 لـ 10
الرقم لازم يبقى من 1 لـ 10
'' مش رقم، جرّب تاني
أكبر
أكبر
أكبر
صح! الرقم 4، وخدت 4 محاولة
~~~

~~~text الناتج (PowerShell 5.1، الرقم السري طلع 3)
'abc' مش رقم، جرّب تاني
الرقم لازم يبقى من 1 لـ 10
الرقم لازم يبقى من 1 لـ 10
'' مش رقم، جرّب تاني
أكبر
أكبر
صح! الرقم 3، وخدت 3 محاولة
~~~

و [[.\guess.ps1 -Max 1]] بيترفض بـ [[The 1 argument is less than the minimum allowed range of 2]].

**ليه كده:**
- [[Get-Random -Maximum]] **مش شامل**، فـ [[($Max + 1)]] عشان [[$Max]] نفسه يبقى ممكن.
- [[[int]::TryParse($text, [ref]$n)]] بيحاول يحوّل ويرجّع True أو False من غير ما يرمي error، وبيحط الرقم في [[$n]] عن طريق [[[ref]]]. أنضف من [[try/catch]] حوالين [[[int]$text]].
- [[continue]] بترجع لأول اللفة **من غير** [[$tries++]]، فالغلط مبيتحسبش محاولة. لاحظ إن العدّاد طلع 4 بالظبط برغم ٤ مدخلات غلط قبلها.
- [[break]] بتخرج من الـ [[while ($true)]].
- [[ValidateRange(2, 1000)]] على [[-Max]]: لعبة من رقم واحد ملهاش معنى.

**ليه الرقم اختلف بين النسختين؟** [[Get-Random]] من غير [[-SetSeed]] بيبدأ من seed عشوائي كل مرة. لو عايز تختبر اللعبة بنفس الرقم كل مرة: [[Get-Random -SetSeed 42 -Minimum 1 -Maximum 11]].` },
        { lvl: 'صغير', t: R`عدّاد تنازلي`, what: R`[[timer.ps1 -Minutes 5 -Message 'قوم اشرب مية']]: [[ValidateRange]] على الدقايق، و [[Write-Progress]] بيعدّ قدامك، وفي الآخر صوت ([[[console]::Beep()]]) والرسالة. من دروس ١ و ٢.`, done: R`[[-Minutes 0]] و [[-Minutes 999]] بيترفضوا برسالة ValidateRange، و [[-Minutes 1]] بيخلص بعد حوالي ٦٠ ثانية ([[Measure-Command]] بيأكد)، و [[Ctrl+C]] بيوقفه من غير ما يسيب الـ progress bar.`, sol: R`~~~powershell
# timer.ps1
param(
    [ValidateRange(1, 180)]
    [int]$Minutes = 5,

    [string]$Message = 'الوقت خلص'
)

$activity = "عدّاد $Minutes دقيقة"
$total    = $Minutes * 60
$end      = (Get-Date).AddSeconds($total)

try {
    while (($left = ($end - (Get-Date)).TotalSeconds) -gt 0) {
        $done = [int](100 * ($total - $left) / $total)
        Write-Progress -Activity $activity -Status ('فاضل {0:mm\:ss}' -f [timespan]::FromSeconds($left)) -PercentComplete $done
        Start-Sleep -Milliseconds 500
    }
    try { [console]::Beep(880, 400) } catch { Write-Verbose "مفيش صوت هنا: $($_.Exception.Message)" }
    Write-Host $Message -ForegroundColor Green
}
finally {
    Write-Progress -Activity $activity -Completed
}
~~~

~~~powershell
.\timer.ps1 -Minutes 0
.\timer.ps1 -Minutes 999
$t = Measure-Command { .\timer.ps1 -Minutes 1 -Message 'قوم اشرب مية' | Out-Host }
'TotalSeconds = {0:N1}' -f $t.TotalSeconds
~~~

~~~text الناتج (PowerShell 7.7)
timer.ps1: Cannot validate argument on parameter 'Minutes'. The 0 argument is less than the minimum allowed range of 1.
Supply an argument that is greater than or equal to 1 and then try the command again.

timer.ps1: Cannot validate argument on parameter 'Minutes'. The 999 argument is greater than the maximum allowed range of
180. Supply an argument that is less than or equal to 180 and then try the command again.

قوم اشرب مية
TotalSeconds = 60.8
~~~

وفي 5.1 نفس الرسالتين، والدقيقة خدت [[62.1]] ثانية.

**ليه كده:**
- بنحسب **وقت النهاية** مرة واحدة ([[$end]]) ونقارن بيه كل لفة. لو كنا عملنا [[for]] بـ ٦٠ لفة × [[Start-Sleep 1]]، الوقت كان هيزيد مع كل لفة (وقت الرسم نفسه)، وعداد ساعة كان هيتأخر.
- [[($left = ...)]] جوه شرط الـ [[while]]: بيحسب ويخزّن ويقارن في سطر واحد.
- [[{0:mm\:ss}]] تنسيق TimeSpan: الـ [[:]] جوه التنسيق لازم تتهرّب بـ [[\]].
- [[[console]::Beep]] جوه [[try]] لأنه ممكن يفشل في أماكن مفيهاش console حقيقي، والعداد مينفعش يقع عشان الصوت.
- [[finally]] بتتنفذ **حتى لو دوست Ctrl+C**: PowerShell بيوقف اللفة وبيشغّل الـ finally قبل ما يخرج، فـ [[Write-Progress -Completed]] بتشيل الشريط. (Ctrl+C نفسه مجرّبناهوش أوتوماتيك، ده سلوك [[finally]] الموثّق في [[about_Try_Catch_Finally]].)

**الـ 60.8 بدل 60:** وقت تشغيل الـ process والـ [[Start-Sleep]] الأخير (لحد نص ثانية). لو محتاج دقة أعلى قلّل الـ sleep.` },
        { lvl: 'متوسط', t: R`منظّف الملفات المؤقتة`, what: R`أداة بتقولك كام ميجا نايمة في فولدر Temp، وبتمسح الأقدم من عدد أيام تحدده — وبـ [[-WhatIf]] الأول دايمًا. من دروس ٢ و ٣ و ٤.`, done: R`[[-WhatIf]] بيطبع العدد والحجم ومبيمسحش حاجة. التشغيل الحقيقي بيعدّي الملفات المقفولة (برنامج فاتحها) بتحذير بدل ما يقف، وبيطبع اللي اتمسح فعلًا، و [[-Days]] بره المدى بيترفض.`, sol: R`~~~powershell
# clean-temp.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateRange(1, 365)]
    [int]$Days = 7,

    [ValidateScript({ Test-Path $_ -PathType Container })]
    [string]$Path = $env:TEMP
)

$cutoff = (Get-Date).AddDays(-$Days)
$all = @(Get-ChildItem -Path $Path -File -Recurse -Force -ErrorAction SilentlyContinue)
$old = @($all | Where-Object LastWriteTime -lt $cutoff)

function Get-MB($files) { [math]::Round((($files | Measure-Object Length -Sum).Sum) / 1MB, 1) }

Write-Host ("في الفولدر {0} ملف ({1} MB)، منهم {2} أقدم من {3} يوم ({4} MB)" -f $all.Count, (Get-MB $all), $old.Count, $Days, (Get-MB $old))

$deleted = @()
foreach ($f in $old) {
    if (-not $PSCmdlet.ShouldProcess($f.FullName, 'Delete')) { continue }
    try {
        Remove-Item -LiteralPath $f.FullName -Force -ErrorAction Stop
        $deleted += $f
    }
    catch {
        Write-Warning "اتعدّى $($f.Name): $($_.Exception.Message)"
    }
}

if (-not $WhatIfPreference) {
    Write-Host ("اتمسح {0} ملف ({1} MB)" -f $deleted.Count, (Get-MB $deleted)) -ForegroundColor Green
    $deleted | Select-Object Name, @{ n = 'MB'; e = { [math]::Round($_.Length / 1MB, 1) } }, LastWriteTime
}
~~~

**اتجرّب على فولدر معمل مش على Temp بتاعك:** ٦ ملفات كل واحد ١ ميجا، ٤ منهم خلّينا تاريخهم من ١٠ أيام بـ [[(Get-Item f).LastWriteTime = (Get-Date).AddDays(-10)]]، وواحد منهم ([[locked.tmp]]) فتحناه وقفلناه على أي حد تاني بـ [[[IO.File]::Open(path, 'Open', 'Read', 'None')]].

~~~text الناتج (PowerShell 7.7)
PS> .\clean-temp.ps1 -Path .\faketemp -Days 7 -WhatIf
في الفولدر 6 ملف (6 MB)، منهم 4 أقدم من 7 يوم (4 MB)
What if: Performing the operation "Delete" on target "C:\Users\student\lab\faketemp\locked.tmp".
What if: Performing the operation "Delete" on target "C:\Users\student\lab\faketemp\old1.tmp".
What if: Performing the operation "Delete" on target "C:\Users\student\lab\faketemp\old2.log".
What if: Performing the operation "Delete" on target "C:\Users\student\lab\faketemp\sub\old3.tmp".
الملفات لسه: 6

PS> .\clean-temp.ps1 -Path .\faketemp -Days 7 | Format-Table -AutoSize
في الفولدر 6 ملف (6 MB)، منهم 4 أقدم من 7 يوم (4 MB)
WARNING: اتعدّى locked.tmp: The process cannot access the file 'C:\Users\student\lab\faketemp\locked.tmp' because it is being used by another process.
اتمسح 3 ملف (3 MB)

Name       MB LastWriteTime
----       -- -------------
old1.tmp 1.00 12/13/2026 4:47:20 PM
old2.log 1.00 12/13/2026 4:47:20 PM
old3.tmp 1.00 12/13/2026 4:47:20 PM

PS> .\clean-temp.ps1 -Path .\faketemp -Days 0
clean-temp.ps1: Cannot validate argument on parameter 'Days'. The 0 argument is less than the minimum allowed range of 1.
~~~

و 5.1 نفس النتيجة (الـ MB بتظهر [[1]] بدل [[1.00]]).

**ليه كده:**
- بنسأل [[ShouldProcess]] بنفسنا قبل [[Remove-Item]] عشان في المعاينة [[continue]] متدخلش [[try]] أصلًا، وعشان سطر الـ What if يبقى بكلمتنا [[Delete]].
- [[-ErrorAction Stop]] على [[Remove-Item]] بيخلي «الملف مفتوح» error يتمسك في [[catch]]، فبنطبع تحذير ونكمّل على الباقي بدل ما الأداة تقف عند أول ملف مقفول. ده اللي حصل مع [[locked.tmp]]: اتعدّى، والتلاتة التانيين اتمسحوا.
- [[$deleted]] فيه بس اللي اتمسح **فعلًا**، فالرقم اللي بيتطبع حقيقي (3 مش 4).
- [[$WhatIfPreference]] بيبقى True لما السكربت يتشغّل بـ [[-WhatIf]]، فبنخبي سطر «اتمسح» لأن مفيش حاجة اتمسحت.
- [[-Force]] على [[Get-ChildItem]] عشان الملفات المخفية (Temp مليان منها).

**الغلطة الشائعة:** تمسح بـ [[Get-ChildItem $env:TEMP | Remove-Item -Recurse]] على طول. أول ملف مقفول بيطلّع error أحمر في النص، ومش هتعرف اتمسح كام.` },
        { lvl: 'متوسط', t: R`زرار «وضع التركيز»`, what: R`دوسة واحدة: تقفل برامج التشتيت بـ [[Stop-Process]]، وتكتم الصوت، وتفتح اللي بتشتغل عليه، وتضبط مؤقّت. واللوج بيقولك إيه اللي اتقفل عشان ترجّعه. من دروس ١ و ٢ و ٥.`, done: R`[[focus on -WhatIf]] بيطبع البرامج اللي هتتقفل ومبيقفلش حاجة. [[focus on]] بيقفلهم ويكتب أساميهم في اللوج، و [[focus off]] بيقرا اللوج ويفتحهم تاني. والبرنامج اللي مش شغال أصلًا مبيطلّعش error.`, sol: R`~~~powershell
# focus.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Position = 0, Mandatory)]
    [ValidateSet('on', 'off')]
    [string]$Mode,

    [string[]]$Apps = @('distract1', 'distract2', 'chatapp'),

    [string]$LogPath = "$env:LOCALAPPDATA\focus\focus.log"
)

function Write-Log([string]$Text) {
    $dir = Split-Path -Parent $LogPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $line = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Text
    Add-Content -Path $LogPath -Value $line -Encoding utf8 -WhatIf:$false -Confirm:$false
}

if ($Mode -eq 'on') {
    if ($PSCmdlet.ShouldProcess($LogPath, 'Start focus session')) { Write-Log 'ON' }
    foreach ($name in $Apps) {
        $procs = @(Get-Process -Name $name -ErrorAction SilentlyContinue)
        if ($procs.Count -eq 0) { Write-Verbose "$name مش شغال، مفيش حاجة تتقفل"; continue }
        if (-not $PSCmdlet.ShouldProcess("$name ($($procs.Count) process)", 'Stop-Process')) { continue }
        $path = $procs[0].Path
        $procs | Stop-Process -Force
        Write-Log "CLOSED|$name|$path"
        Write-Host "اتقفل: $name" -ForegroundColor Yellow
    }
}
else {
    if (-not (Test-Path $LogPath)) { Write-Host 'مفيش جلسة تركيز في اللوج'; return }
    $lines = @(Get-Content $LogPath -Encoding utf8)
    $start = ($lines | Select-String ' ON$' | Select-Object -Last 1).LineNumber
    if (-not $start) { Write-Host 'مفيش جلسة تركيز في اللوج'; return }
    foreach ($l in $lines[$start..($lines.Count - 1)]) {
        if ($l -notmatch ' CLOSED\|([^|]+)\|(.+)$') { continue }
        $name, $path = $Matches[1], $Matches[2]
        if (Get-Process -Name $name -ErrorAction SilentlyContinue) { continue }
        if ($PSCmdlet.ShouldProcess($path, 'Start-Process')) {
            Start-Process -FilePath $path -WindowStyle Hidden
            Write-Log "REOPENED|$name"
            Write-Host "اتفتح تاني: $name" -ForegroundColor Green
        }
    }
    if (-not $WhatIfPreference) { Write-Log 'OFF' }
}
~~~

**المعمل:** مقفلناش برامج حقيقية. عملنا نسختين من [[cmd.exe]] في فولدر المعمل باسم [[distract1.exe]] و [[distract2.exe]] وشغّلناهم مخفيين، و [[chatapp]] مش شغال خالص عشان نجرّب «البرنامج اللي مش شغال». وفي الآخر قفلنا اللي فتحناه احنا بس ([[Where-Object Path -like "$PWD\apps\*"]]).

~~~text الناتج (PowerShell 7.7، و 5.1 نفس الخطوات)
PS> .\focus.ps1 on -WhatIf
What if: Performing the operation "Start focus session" on target "C:\Users\student\lab\AppData\Local\focus\focus.log".
What if: Performing the operation "Stop-Process" on target "distract1 (1 process)".
What if: Performing the operation "Stop-Process" on target "distract2 (1 process)".
PS> @(Get-Process distract* -ErrorAction SilentlyContinue).Count
2

PS> .\focus.ps1 on -Verbose
VERBOSE: Performing the operation "Start focus session" on target "C:\Users\student\lab\AppData\Local\focus\focus.log".
VERBOSE: Performing the operation "Stop-Process" on target "distract1 (1 process)".
اتقفل: distract1
VERBOSE: Performing the operation "Stop-Process" on target "distract2 (1 process)".
اتقفل: distract2
VERBOSE: chatapp مش شغال، مفيش حاجة تتقفل
PS> @(Get-Process distract* -ErrorAction SilentlyContinue).Count
0
PS> Get-Content "$env:LOCALAPPDATA\focus\focus.log"
2026-12-23 16:46:36 ON
2026-12-23 16:46:36 CLOSED|distract1|C:\Users\student\lab\apps\distract1.exe
2026-12-23 16:46:36 CLOSED|distract2|C:\Users\student\lab\apps\distract2.exe

PS> .\focus.ps1 off
اتفتح تاني: distract1
اتفتح تاني: distract2
~~~

**ليه كده:**
- [[-WhatIf]] رجّعت False من كل [[ShouldProcess]]، فمفيش حاجة اتقفلت (العدد فضل 2).
- [[-Verbose]] بيخلي [[ShouldProcess]] تطبع سطر [[VERBOSE: Performing the operation]] قبل كل عملية حقيقية، ده ببلاش مع [[SupportsShouldProcess]].
- [[Get-Process -ErrorAction SilentlyContinue]] بيرجّع لا شيء للبرنامج اللي مش شغال من غير error، و [[@( )]] بتخلي [[.Count]] صفر.
- اللوج بيحفظ **المسار** مش الاسم بس، لأن [[Start-Process distract1]] من غير مسار مش هيلاقيه. والـ [[|]] فاصل مش هيظهر في اسم أو مسار.
- [[off]] بيدوّر على **آخر** [[ON]] بـ [[Select-Object -Last 1]] ويقرا اللي بعده بس، فجلسات امبارح متتفتحش تاني.

**فخ في التنضيف:** في 5.1 [[Stop-Process]] رجع قبل ما الـ process يخلص فعلًا، فالعدّ اللي بعده طلع 2. الحل [[Stop-Process -Force -PassThru | Wait-Process]] عشان تستنى لحد ما يقفل.

**كتم الصوت وفتح الشغل والمؤقّت:** مشغّلناهمش في المعمل لأنهم بيغيّروا حاجات حقيقية على الجهاز. الكتم المعروف بيبعت زرار الـ mute: [[(New-Object -ComObject WScript.Shell).SendKeys([char]173)]] (ده toggle، يعني لو الصوت مكتوم هيرجّعه، ومن التوثيق مش مجرّب)، وفتح الشغل بـ [[Start-Process 'C:\path\to\project']]، والمؤقّت بـ [[timer.ps1]] من المشروع اللي فات.

**الغلطة الشائعة:** [[Stop-Process -Name chrome]] من غير ما تتأكد إنه شغال بيطلّع [[Cannot find a process with the name "chrome"]] ويقف لو [[$ErrorActionPreference]] بـ [[Stop]].` },
        { lvl: 'متوسط', t: R`زرار على سطح المكتب يقفل الجهاز`, what: R`أيقونة تدوس عليها مرتين فيقفل الجهاز بعد ٣٠ دقيقة، من غير ما تفتح ترمنال. بتتعمل بـ [[New-Object -ComObject WScript.Shell]]، ولازم تمرّر [[-Force]] لأن مفيش حد هيرد على سؤال التأكيد. من دروس ١ و ٥ و ٦.`, done: R`الدوسة بتجدول القفل و [[pc status]] بيقول الساعة. فيه أيقونة تانية بتعمل [[pc cancel]]. واللوج فيه سطر لكل دوسة على الاتنين. جرّب الأولى بـ [[-In 30]] والغيها على طول.`, sol: R`~~~powershell
$exe   = (Get-Process -Id $PID).Path            # pwsh.exe أو powershell.exe اللي انت فاتحه
$pc    = "$HOME\tools\pc.ps1"
$shell = New-Object -ComObject WScript.Shell
$desk  = [Environment]::GetFolderPath('Desktop')

$off = $shell.CreateShortcut("$desk\اقفل بعد 30.lnk")
$off.TargetPath       = $exe
$off.Arguments        = "-NoProfile -WindowStyle Hidden -File $__bt"$pc$__bt" off -In 30 -Force"
$off.WorkingDirectory = Split-Path $pc
$off.IconLocation     = "$env:SystemRoot\System32\shell32.dll,27"
$off.Save()

$cancel = $shell.CreateShortcut("$desk\الغي القفل.lnk")
$cancel.TargetPath = $exe
$cancel.Arguments  = "-NoProfile -WindowStyle Hidden -File $__bt"$pc$__bt" cancel"
$cancel.Save()
~~~

**في المعمل** حطينا الاختصارين في فولدر [[desk]] بدل سطح المكتب الحقيقي، وقرينا الاختصار تاني بـ [[CreateShortcut]] على نفس الملف:

~~~text الناتج (PowerShell 7.7)
Name            Length
----            ------
اقفل بعد 30.lnk   2653
الغي القفل.lnk    1599

TargetPath       : C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe
Arguments        : -NoProfile -WindowStyle Hidden -File
                   "C:\Users\student\lab\tools\pc.ps1"
                   off -In 30 -Force
WorkingDirectory : C:\Users\student\lab\tools
IconLocation     : C:\WINDOWS\System32\shell32.dll,27
~~~

وفي 5.1 [[TargetPath]] بقى [[C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe]].

**دوسنا عليها؟** لأ، الدوسة الحقيقية بتجدول قفل فعلي. بدلها شغّلنا **نفس سطر الأوامر بالظبط** وزودنا [[-WhatIf]]، وبعدين سطر اختصار الإلغاء:

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "off at 17:16:41".
exit: 0
مفيش معاد متجدول أصلًا
exit: 0
PS> Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log"
2026-12-23 16:46:41 [INFO] WhatIf: off at 17:16:41
2026-12-23 16:46:41 [WARN] مفيش معاد متجدول
~~~

سطر لكل دوسة في اللوج، زي المطلوب.

**ليه كده:**
- الاختصار مجرد ملف [[.lnk]] فيه برنامج ([[TargetPath]]) و arguments. [[WScript.Shell]] هو الـ COM object اللي ويندوز بيعمل بيه الاختصارات.
- [[-WindowStyle Hidden]] عشان متظهرش نافذة سودا.
- [[-Force]] **ضرورية**: من غيرها [[ShouldContinue]] هتسأل في نافذة مخفية محدش شايفها، والقفل مش هيتجدول.
- [[-File]] مع مسار بين تنصيص عشان المسافات.
- [[shell32.dll,27]] رقم أيقونة جوه الـ DLL، وتقدر تختار غيرها من خصائص الاختصار.

**على جهازك:** جرّب الأولى، واكتب [[pc status]] (هيقول الساعة)، وبعدين دوس الإلغاء على طول.` },
        { lvl: 'كبير', t: R`pc.ps1 النسخة التانية`, what: R`طوّر الأداة: [[-At 23:30]] بديل لـ [[-In]] (parameter sets و [[ValidateScript]])، وأمر [[history]] بيرجّع اللوج objects، ومتجدولش معاد جديد لو فيه معاد شغال إلا بـ [[-Force]]، وكل حالة خروج ليها رقم موثّق في [[Get-Help]] بتاع السكربت. ومعاها [[test.ps1]] بيجرّب كل حاجة بـ [[-WhatIf]] بس، عشان الجهاز ميقفلش ولا مرة وانت بتختبر. من كل دروس الوحدة.`, done: R`[[test.ps1]] بيعدّي على: مدخلات غلط بتترفض، و [[-At]] و [[-In]] مع بعض بيترفضوا، و [[-WhatIf]] مبيعملش ملف حالة، و [[history]] بيرجّع objects تتفلتر بـ [[Where-Object Level -eq WARN]]. وبيخرج بـ ٠. وتشغيله مرتين ورا بعض بيدّي نفس النتيجة.`, ext: R`زوّد [[sleep]] و [[lock]] (من درس [[LockWorkStation]])، وخلي [[status]] يوريك عدّاد متبقي بيتحدّث، واعمل للأداة موديول بـ manifest (مشروع ٣) عشان تتسطّب على أي جهاز.`, sol: R`**pc.ps1 النسخة التانية** (الفرق عن الدرس: [[-At]] و [[history]] وكود 3 والـ help):

~~~powershell
<#
.SYNOPSIS
    يقفل الجهاز أو يعمله restart بعد مهلة، ويلغي المعاد، ويعرض الحالة واللوج.
.EXAMPLE
    .\pc.ps1 off -In 30
.EXAMPLE
    .\pc.ps1 restart -At 23:30 -WhatIf
.EXAMPLE
    .\pc.ps1 history | Where-Object Level -eq WARN
.NOTES
    أكواد الخروج:
      0  تمام، أو معاينة بـ -WhatIf
      1  اليوزر رفض التأكيد
      2  shutdown.exe فشل
      3  فيه معاد شغال أصلًا (استخدم -Force عشان تستبدله)
#>
[CmdletBinding(SupportsShouldProcess, DefaultParameterSetName = 'In')]
param(
    [Parameter(Position = 0)]
    [ValidateSet('off', 'restart', 'cancel', 'status', 'history')]
    [string]$Action = 'status',

    [Parameter(ParameterSetName = 'In')]
    [ValidateRange(0, 10080)]
    [int]$In = 0,

    [Parameter(ParameterSetName = 'At', Mandatory)]
    [ValidateScript({
        if ($_ -match '^([01]\d|2[0-3]):[0-5]\d$') { $true }
        else { throw "اكتب الساعة HH:mm بنظام ٢٤ ساعة، زي 23:30، مش '$_'" }
    })]
    [string]$At,

    [string]$Message = 'الجهاز هيقفل. احفظ شغلك.',

    [switch]$Force
)

$ErrorActionPreference = 'Stop'
$StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"
$LogPath   = "$env:LOCALAPPDATA\pc-tool\pc.log"

function Write-Log {
    param([string]$Text, [string]$Level = 'INFO')
    $dir = Split-Path -Parent $LogPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level, $Text
    Add-Content -Path $LogPath -Value $line -Encoding utf8 -WhatIf:$false -Confirm:$false
    Write-Verbose $line
}

function Get-State {
    if (-not (Test-Path $StatePath)) { return $null }
    try {
        $s = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
        $s | Add-Member -NotePropertyName When -NotePropertyValue ([datetime]::Parse($s.at)) -PassThru
    } catch {
        Remove-Item $StatePath -Force -WhatIf:$false -Confirm:$false
        Write-Log 'ملف الحالة كان بايظ واتمسح' 'WARN'
        $null
    }
}

function Save-State {
    param([string]$Kind, [datetime]$When)
    $dir = Split-Path -Parent $StatePath
    New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null
    [pscustomobject]@{ kind = $Kind; at = $When.ToString('o') } |
        ConvertTo-Json | Set-Content -Path $StatePath -Encoding utf8 -WhatIf:$false -Confirm:$false
}

function Invoke-Cancel {
    $null = & { $ErrorActionPreference = 'Continue'; shutdown.exe /a 2>&1 }
    $code = $LASTEXITCODE
    if (Test-Path $StatePath) { Remove-Item $StatePath -Force -WhatIf:$false -Confirm:$false }
    if ($code -eq 0)    { Write-Log 'المعاد اتلغى'; Write-Host 'OK: المعاد اتلغى' -ForegroundColor Green; return 0 }
    if ($code -eq 1116) { Write-Log 'مفيش معاد متجدول' 'WARN'; Write-Host 'مفيش معاد متجدول أصلًا' -ForegroundColor Yellow; return 0 }
    Write-Log "shutdown /a رجّع $code" 'ERROR'
    Write-Error "shutdown /a رجّع $code" -ErrorAction Continue
    return 2
}

function Show-Status {
    $s = Get-State
    if (-not $s -or $s.When -lt (Get-Date)) {
        if ($s) { Remove-Item $StatePath -Force -WhatIf:$false -Confirm:$false }
        Write-Host 'مفيش معاد متجدول' -ForegroundColor Yellow
        return 0
    }
    $left = [int]($s.When - (Get-Date)).TotalMinutes
    Write-Host "$($s.kind) الساعة $($s.When.ToString('HH:mm')) (فاضل $left دقيقة)" -ForegroundColor Cyan
    return 0
}

function Get-PcHistory {
    if (-not (Test-Path $LogPath)) { return }
    Get-Content $LogPath -Encoding utf8 | ForEach-Object {
        if ($_ -match '^(\S+ \S+) \[(\w+)\] (.*)$') {
            [pscustomobject]@{ Time = [datetime]$Matches[1]; Level = $Matches[2]; Text = $Matches[3] }
        }
    }
}

function Invoke-Schedule {
    param([ValidateSet('off', 'restart')][string]$Kind)

    if ($PSCmdlet.ParameterSetName -eq 'At') {
        $when = [datetime]::ParseExact($At, 'HH:mm', [cultureinfo]::InvariantCulture)
        if ($when -le (Get-Date)) { $when = $when.AddDays(1) }
    } else {
        $when = (Get-Date).AddMinutes($In)
    }
    $seconds = [math]::Max(0, [int]($when - (Get-Date)).TotalSeconds)
    $flag    = if ($Kind -eq 'off') { '/s' } else { '/r' }
    $target  = '{0} at {1:yyyy-MM-dd HH:mm}' -f $Kind, $when

    $current = Get-State
    if ($current -and $current.When -gt (Get-Date) -and -not $Force) {
        Write-Log "رفض: فيه $($current.kind) شغال الساعة $($current.When.ToString('HH:mm'))" 'WARN'
        Write-Host "فيه $($current.kind) متجدول الساعة $($current.When.ToString('HH:mm')). الغيه الأول أو استخدم -Force" -ForegroundColor Yellow
        return 3
    }
    if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) {
        Write-Log "WhatIf: $target"
        return 0
    }
    if (-not $Force -and -not $PSCmdlet.ShouldContinue("هيتعمل $target. أكمل؟", 'تأكيد')) {
        Write-Log 'اليوزر رفض' 'WARN'
        Write-Host 'اتلغى' -ForegroundColor Yellow
        return 1
    }
    if ($current) { $null = & { $ErrorActionPreference = 'Continue'; shutdown.exe /a 2>&1 } }
    shutdown.exe $flag /t $seconds /c $Message
    $code = $LASTEXITCODE
    if ($code -ne 0) {
        Write-Log "shutdown فشل بالكود $code" 'ERROR'
        Write-Error "shutdown.exe رجّع $code" -ErrorAction Continue
        return 2
    }
    Save-State -Kind $Kind -When $when
    Write-Log "اتجدول: $target"
    Write-Host "OK: $target" -ForegroundColor Green
    return 0
}

switch ($Action) {
    'off'     { exit (Invoke-Schedule -Kind 'off') }
    'restart' { exit (Invoke-Schedule -Kind 'restart') }
    'cancel'  { exit (Invoke-Cancel) }
    'status'  { exit (Show-Status) }
    'history' { Get-PcHistory; exit 0 }
}
~~~

**test.ps1** (جنب [[pc.ps1]]، وكل نداء فيه [[-WhatIf]] أو مدخل بيترفض قبل التنفيذ):

~~~powershell
# test.ps1: بيجرّب pc.ps1 بـ -WhatIf بس، في فولدر مؤقت، ومبيقفلش الجهاز ولا مرة
$ErrorActionPreference = 'Stop'
$pc = Join-Path $PSScriptRoot 'pc.ps1'
$realLocal = $env:LOCALAPPDATA
$env:LOCALAPPDATA = Join-Path ([IO.Path]::GetTempPath()) "pc-test-$PID"
New-Item -ItemType Directory $env:LOCALAPPDATA -Force | Out-Null
$state = "$env:LOCALAPPDATA\pc-tool\state.json"
$script:fail = 0

function Test-Case([string]$Name, [scriptblock]$Check) {
    try   { $ok = [bool](& $Check) }
    catch { $ok = $false; $Name += " ($($_.Exception.Message))" }
    if ($ok) { Write-Host "PASS  $Name" -ForegroundColor Green }
    else     { Write-Host "FAIL  $Name" -ForegroundColor Red; $script:fail++ }
}

function Get-BindError([scriptblock]$Call) {
    try { & $Call *> $null; 'no error' } catch { $_.FullyQualifiedErrorId }
}

try {
    Test-Case 'فعل غلط بيترفض' {
        (Get-BindError { & $pc sleep }) -like 'ParameterArgumentValidationError*'
    }
    Test-Case '-In بره المدى بيترفض' {
        (Get-BindError { & $pc off -In 99999 -WhatIf }) -like 'ParameterArgumentValidationError*'
    }
    Test-Case '-At بصيغة غلط بيترفض' {
        (Get-BindError { & $pc off -At 9pm -WhatIf }) -like 'ParameterArgumentValidationError*'
    }
    Test-Case '-At و -In مع بعض بيترفضوا' {
        (Get-BindError { & $pc off -At 23:30 -In 5 -WhatIf }) -like 'AmbiguousParameterSet*'
    }
    Test-Case '-WhatIf بيخرج بـ 0 ومبيعملش ملف حالة' {
        & $pc off -In 30 -WhatIf *> $null
        $LASTEXITCODE -eq 0 -and -not (Test-Path $state)
    }
    Test-Case '-At بـ -WhatIf بيخرج بـ 0' {
        & $pc restart -At 23:30 -WhatIf *> $null
        $LASTEXITCODE -eq 0
    }
    Test-Case 'فيه معاد شغال: بيرفض بـ 3 من غير -Force' {
        New-Item -ItemType Directory (Split-Path $state) -Force | Out-Null
        @{ kind = 'off'; at = (Get-Date).AddHours(1).ToString('o') } | ConvertTo-Json | Set-Content $state -Encoding utf8
        & $pc off -In 10 -WhatIf *> $null
        $LASTEXITCODE -eq 3
    }
    Test-Case 'ومع -Force بيعدّي للمعاينة بـ 0' {
        & $pc off -In 10 -WhatIf -Force *> $null
        $code = $LASTEXITCODE
        Remove-Item $state
        $code -eq 0
    }
    Test-Case 'history بيرجّع objects فيها Level' {
        $h = @(& $pc history)
        $h.Count -gt 0 -and ($h[0].PSObject.Properties.Name -contains 'Level')
    }
    Test-Case 'history بيتفلتر بـ Where-Object Level -eq WARN' {
        @(& $pc history | Where-Object Level -eq WARN).Count -ge 1
    }
}
finally {
    Remove-Item $env:LOCALAPPDATA -Recurse -Force
    $env:LOCALAPPDATA = $realLocal
}

Write-Host "$__btn$(10 - $script:fail)/10 عدّوا"
exit $script:fail
~~~

~~~text الناتج (PowerShell 7.7، ومرة تانية ورا بعض نفس النتيجة، و 5.1 كمان 10/10)
PASS  فعل غلط بيترفض
PASS  -In بره المدى بيترفض
PASS  -At بصيغة غلط بيترفض
PASS  -At و -In مع بعض بيترفضوا
What if: Performing the operation "schedule" on target "off at 2026-12-23 17:16".
PASS  -WhatIf بيخرج بـ 0 ومبيعملش ملف حالة
What if: Performing the operation "schedule" on target "restart at 2026-12-23 23:30".
PASS  -At بـ -WhatIf بيخرج بـ 0
PASS  فيه معاد شغال: بيرفض بـ 3 من غير -Force
What if: Performing the operation "schedule" on target "off at 2026-12-23 16:56".
PASS  ومع -Force بيعدّي للمعاينة بـ 0
PASS  history بيرجّع objects فيها Level
PASS  history بيتفلتر بـ Where-Object Level -eq WARN

10/10 عدّوا
exit: 0
~~~

وأكواد الخروج ظاهرة في الـ help:

~~~text الناتج (Get-Help .\pc.ps1 -Full، الجزء ده بس)
    أكواد الخروج:
      0  تمام، أو معاينة بـ -WhatIf
      1  اليوزر رفض التأكيد
      2  shutdown.exe فشل
      3  فيه معاد شغال أصلًا (استخدم -Force عشان تستبدله)
~~~

**ليه كده:**
- **[[-At]] و [[-In]]** في parameter sets مختلفة، فالاتنين مع بعض [[AmbiguousParameterSet]]. و [[ParseExact]] بـ [[InvariantCulture]] عشان صيغة [[HH:mm]] متتأثرش بلغة الجهاز.
- **كود 3** بيتفحص **قبل** [[ShouldProcess]]، فحتى [[-WhatIf]] بيقولك «فيه معاد شغال». و [[-Force]] بيعدّيه، وفي التنفيذ الحقيقي بيلغي القديم بـ [[/a]] الأول، عشان [[shutdown /s]] بيرفض لو فيه قفل متجدول.
- **[[history]]** بيطلّع objects على الـ pipeline قبل [[exit 0]]، فتقدر تكمّل بـ [[Where-Object]] زي أي cmdlet.
- **[[Get-State]]** دالة واحدة بتقرا الحالة وتصلّح الملف البايظ، وبتستخدمها [[status]] و [[Invoke-Schedule]] الاتنين.
- **test.ps1 مبيلمسش لوجك الحقيقي:** بيحط [[$env:LOCALAPPDATA]] على فولدر مؤقت باسم فيه [[$PID]]، وبيرجّعه في [[finally]] حتى لو اختبار وقع. عشان كده تشغيله مرتين بيدّي نفس النتيجة: كل مرة بيبدأ من فولدر فاضي.
- **[[Get-BindError]]** بيرجّع [[FullyQualifiedErrorId]]، وده ثابت بين 5.1 و 7 ومش بيتترجم، عكس نص الرسالة.
- **exit بعدد الفشل:** 0 = كله عدّى، فـ [[.\test.ps1 && git commit]] تمشي بس لو كله تمام.

**المعمل:** اتشغّل وفيه [[shutdown.exe]] متبدّل بدالة بتطبع بس (احتياط زيادة)، بس الاختبارات نفسها مفيهاش ولا نداء من غير [[-WhatIf]].` },
        { lvl: 'فكرة', t: R`أداة لحاجة بتعملها كل يوم`, what: R`اختار حاجة بتعملها بإيدك كل يوم على جهازك (تفتح مجموعة برامج للشغل، تقفل كل حاجة آخر اليوم، تغيّر الإضاءة أو الصوت، تفضّي الـ clipboard...) وابنيلها أداة بنفس خطوات المشروع: الواجهة الأول، والتحقق، والوظايف الآمنة قبل الخطرة، و [[-WhatIf]]، واللوج، وكود الخروج، ودالة في [[$PROFILE]].`, done: R`الأداة بتتنادي باسم قصير من أي فولدر، والمدخل الغلط بيترفض قبل أي تنفيذ، وكل حاجة بتغيّر في الجهاز بتدعم [[-WhatIf]]، واللوج بيقولك عملت إيه امبارح.`, ext: R`اربطها بمهمة مجدولة أو بـ shortcut على الكيبورد، واكتب لها [[test.ps1]] بالـ [[-WhatIf]] زي المشروع الكبير، واحكي في README إيه القرارات اللي خدتها في الواجهة وليه.`, sol: R`**مثال محلول:** حاجة بتتعمل كل يوم آخر اليوم: ضغط فولدر الشغل في zip عليه التاريخ، وتسيب آخر ٧ نسخ بس.

~~~powershell
# dayend.ps1
<#
.SYNOPSIS
    آخر اليوم: يضغط فولدر الشغل في zip عليه التاريخ، ويسيب آخر N نسخة بس.
.NOTES
    أكواد الخروج: 0 تمام أو معاينة، 2 الضغط فشل
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateScript({ Test-Path $_ -PathType Container })]
    [string]$Source = "$HOME\work",

    [string]$Backup = "$HOME\backups",

    [ValidateRange(1, 60)]
    [int]$Keep = 7
)

$ErrorActionPreference = 'Stop'
$LogPath = Join-Path $Backup 'dayend.log'

function Write-Log([string]$Text, [string]$Level = 'INFO') {
    New-Item -ItemType Directory $Backup -Force -WhatIf:$false -Confirm:$false | Out-Null
    $line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level, $Text
    Add-Content $LogPath $line -Encoding utf8 -WhatIf:$false -Confirm:$false
}

$zip = Join-Path $Backup ('work-{0:yyyy-MM-dd}.zip' -f (Get-Date))
if ($PSCmdlet.ShouldProcess($zip, "Compress $Source")) {
    try {
        Compress-Archive -Path "$Source\*" -DestinationPath $zip -Force
        Write-Log "اتعمل $zip ($([math]::Round((Get-Item $zip).Length / 1KB)) KB)"
        Write-Host "OK: $zip" -ForegroundColor Green
    } catch {
        Write-Log "الضغط فشل: $($_.Exception.Message)" 'ERROR'
        Write-Error "الضغط فشل: $($_.Exception.Message)" -ErrorAction Continue
        exit 2
    }
} else {
    Write-Log "WhatIf: $zip"
}

$old = Get-ChildItem $Backup -Filter 'work-*.zip' | Sort-Object Name -Descending | Select-Object -Skip $Keep
foreach ($f in $old) {
    if ($PSCmdlet.ShouldProcess($f.Name, 'Delete old backup')) {
        Remove-Item $f.FullName
        Write-Log "اتمسحت نسخة قديمة: $($f.Name)"
    }
}
exit 0
~~~

والدالة في الجلسة (وفي [[$PROFILE]] بعد ما تتأكد): [[function dayend { & "$HOME\tools\dayend.ps1" @args }]]

**المعمل:** فولدر [[work]] فيه ملفين، وفولدر [[backups]] فيه ٩ نسخ قديمة وهمية من آخر ٩ أيام، وبننادي من [[C:\]].

~~~text الناتج (PowerShell 7.7، و 5.1 نفس النتيجة)
PS> dayend -Source C:\no-such-folder -Backup C:\Users\student\lab\backups
dayend.ps1: Cannot validate argument on parameter 'Source'. The " Test-Path $_ -PathType Container " validation script for
the argument with value "C:\no-such-folder" did not return a result of True. Determine why the validation script
failed, and then try the command again.

PS> dayend -Source C:\Users\student\lab\work -Backup C:\Users\student\lab\backups -Keep 7 -WhatIf
What if: Performing the operation "Compress C:\Users\student\lab\work" on target "C:\Users\student\lab\backups\work-2026-12-23.zip".
What if: Performing the operation "Delete old backup" on target "work-2026-12-15.zip".
What if: Performing the operation "Delete old backup" on target "work-2026-12-14.zip".
exit: 0

PS> dayend -Source C:\Users\student\lab\work -Backup C:\Users\student\lab\backups -Keep 7
OK: C:\Users\student\lab\backups\work-2026-12-23.zip
exit: 0
PS> Get-ChildItem C:\Users\student\lab\backups -Filter *.zip | Select-Object -ExpandProperty Name
work-2026-12-17.zip
work-2026-12-18.zip
work-2026-12-19.zip
work-2026-12-20.zip
work-2026-12-21.zip
work-2026-12-22.zip
work-2026-12-23.zip

PS> Get-Content C:\Users\student\lab\backups\dayend.log
2026-12-23 16:47:48 [INFO] WhatIf: C:\Users\student\lab\backups\work-2026-12-23.zip
2026-12-23 16:47:50 [INFO] اتعمل C:\Users\student\lab\backups\work-2026-12-23.zip (0 KB)
2026-12-23 16:47:50 [INFO] اتمسحت نسخة قديمة: work-2026-12-16.zip
2026-12-23 16:47:50 [INFO] اتمسحت نسخة قديمة: work-2026-12-15.zip
2026-12-23 16:47:50 [INFO] اتمسحت نسخة قديمة: work-2026-12-14.zip
~~~

**ليه كده (نفس خطوات المشروع):**
- **الواجهة:** [[dayend]] لوحده بيشتغل بالافتراضي، و [[-Keep]] و [[-Source]] للي عايز يغيّر.
- **التحقق:** [[ValidateScript]] رفض فولدر مش موجود قبل أي سطر، و [[ValidateRange]] على [[-Keep]] بيمنع [[-Keep 0]] اللي كانت هتمسح كل النسخ.
- **المعاينة:** في [[-WhatIf]] الـ zip الجديد مكانش موجود، فـ «سيب ٧» مسحت نسختين بس (١٥ و ١٤). في التشغيل الحقيقي الجديد اتعمل الأول، فاتمسحت ٣ (١٦ و ١٥ و ١٤). المعاينة بتقولك الصح **بالنسبة للحالة الحالية**، وده فرق لازم تفهمه.
- **الترتيب بالاسم:** التاريخ مكتوب [[yyyy-MM-dd]]، فالترتيب الأبجدي = الترتيب الزمني، و [[Select-Object -Skip $Keep]] بعد الترتيب التنازلي بتسيب الأحدث.
- **اللوج:** فيه المعاينة والتنفيذ، فـ «عملت إيه امبارح» = [[Get-Content dayend.log | Select-String (Get-Date).AddDays(-1).ToString('yyyy-MM-dd')]].
- **[[0 KB]]:** الملفات في المعمل صغيرة، والتقريب لأقرب كيلو بيدّي صفر.

**جرّب انت:** نفس الهيكل لأي حاجة يومية: الـ [[param]] الأول، وبعدين التحقق، والجزء اللي بيغيّر حاجة جوه [[ShouldProcess]]، واللوج بـ [[-WhatIf:$false -Confirm:$false]].` },
      ],
      n: R`أداة [[pc.ps1]] بتقفل الجهاز أو تعمله restart بعد مهلة، وتلغي المعاد، وتقولك فيه معاد ولا لأ. هنبنيها على ٦ خطوات، كل خطوة بتضيف حاجة واحدة وبنشغّلها قبل ما نكمّل`,
      items: [
        {
          cmd: "مشروع ١ — الواجهة الأول",
          pre: ["ps/أول سكربت .ps1", "ps/param()", "ps/ExecutionPolicy"],
          ref: [
            { t: "Microsoft Learn: about_Scripts", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scripts" },
            { t: "Microsoft Learn: about_Functions_Advanced_Parameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters" },
            { t: "Microsoft Learn: about_Execution_Policies", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies" },
          ],
          title: "اكتب شكل الاستخدام قبل أي كود",
          learn: R`تكتب شكل الاستخدام اللي نفسك فيه، وبعدين تبني اللي يخليه يشتغل.`,
          out: R`سكربت بيستقبل [[off]] و [[restart]] و [[-In 30]].`,
          use: {
            prog: R`ده الـ API-first design: تصمّم الواجهة قبل التنفيذ، فالتنفيذ بيطلع في خدمة الواجهة مش العكس.`,
            cs: R`الفصل بين «إيه اللي بيتعمل» و«إزاي بيتعمل» هو أول حدود في أي نظام.`,
          },
          desc: R`أول خطوة في أي أداة مش الكود، دي **شكل الاستخدام**. تكتب الأوامر اللي نفسك تكتبها، وبعدين تبني اللي يخليها تشتغل. ده بيمنعك تبني حاجة طلعت وحشة في الاستعمال.

الأداة اللي هنبنيها اسمها [[pc.ps1]]، واللي عايزينه منها:

[[.\pc.ps1 off -In 30]] اقفل بعد ٣٠ دقيقة.
[[.\pc.ps1 restart -In 5]] اعمل restart بعد ٥ دقايق.
[[.\pc.ps1 cancel]] الغي المعاد.
[[.\pc.ps1 status]] فيه معاد متجدول؟

لاحظ القرارات اللي اتاخدت في السطور دي قبل أي كود: الفعل جاي **الأول من غير شرطة** (أسهل في الكتابة)، والوقت **بالدقايق مش الثواني** (أقرب لطريقة تفكيرك)، وفيه [[status]] عشان تعرف الحالة من غير ما تخمّن.

والخطوة الأولى في الكود هي **هيكل فاضي بيطبع اللي استقبله بس**. ده بيأكد إن PowerShell فهم الـ arguments زي ما انت قاصد، قبل ما تكتب أي منطق.

[[param( )]] لازم تبقى أول حاجة في الملف (غير التعليقات)، وهي اللي بتعرّف المدخلات. و [[= 'status']] قيمة افتراضية لو اليوزر مكتبش حاجة.`,
          example: R`param(
    [string]$Action = 'status',
    [int]$In = 0
)

Write-Host "Action = $Action"
Write-Host "In     = $In"`,
          flag: "script",
          try: R`احفظه باسم [[pc.ps1]] في [[$HOME\lab]]، وشغّله تلات مرات: [[.\pc.ps1]] لوحده، وبعدين [[.\pc.ps1 -Action off -In 30]]، وبعدين [[.\pc.ps1 off -In 30]] من غير [[-Action]]. التالتة هتشتغل؟`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[.\pc.ps1 restart 5]] من غير ولا اسم parameter.`, done: R`بيطبع [[Action = restart]] و [[In     = 5]]: الاتنين خدوا مكانهم بالترتيب اللي في [[param()]].`, sol: R`~~~powershell
.\pc.ps1 restart 5
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، نفس الناتج)
Action = restart
In     = 5
~~~

**ليه كده:** في الهيكل الأول مفيش [[Position]] مكتوب على أي parameter، فـ PowerShell بيدّي كل واحد رقم موقع حسب ترتيبه في [[param()]]: [[$Action]] موقع 0 و [[$In]] موقع 1. أول قيمة من غير اسم ([[restart]]) راحت لـ 0، والتانية ([[5]]) راحت لـ 1.

**الفخ اللي جاي:** ده شغال هنا بالصدفة. في الخطوة الجاية بنكتب [[[Parameter(Position = 0)]]] على [[$Action]] بس، وأول ما parameter واحد ياخد Position صريح، الباقي بيتاخد بالاسم بس. جرّبنا نفس السطر على نسخة الخطوة الجاية:

~~~text الناتج (PowerShell 7.7، نسخة درس التحقق)
pc.ps1: A positional parameter cannot be found that accepts argument '5'.
~~~

و 5.1 نفس الجملة ومعاها [[PositionalParameterNotFound]]. فمن الخطوة الجاية لازم تكتب [[-In 5]].` },
            { lvl: 'تطبيق', t: R`جرّب [[.\pc.ps1 off -In abc]] وبعدين [[.\pc.ps1 off -In 2.6]].`, done: R`الأولى بترفض قبل أي سطر بـ [[Cannot convert value "abc" to type "System.Int32"]]. والتانية بتعدّي وبتطبع [[In     = 3]]، لأن [[int]] بيقرّب الكسر من غير ما يشتكي. ودي حاجة لازم تعرفها قبل ما تبني على الرقم.`, sol: R`~~~powershell
.\pc.ps1 off -In abc
.\pc.ps1 off -In 2.6
.\pc.ps1 off -In 2.5
.\pc.ps1 off -In 3.5
~~~

~~~text الناتج (PowerShell 7.7)
pc.ps1: C:\Users\student\scripts\a1.ps1:1
Line |
   1 |  .\pc.ps1 off -In abc
     |                   ~~~
     | Cannot process argument transformation on parameter 'In'. Cannot convert value "abc" to type "System.Int32".
     | Error: "The input string 'abc' was not in a correct format."

Action = off
In     = 3
Action = off
In     = 2
Action = off
In     = 4
~~~

~~~text الناتج (PowerShell 5.1، أول error بس، والباقي زي 7)
C:\Users\student\lab\pc.ps1 : Cannot process argument
transformation on parameter 'In'. Cannot convert value "abc" to type "System.Int32". Error: "Input string was not in a
correct format."
~~~

**ليه كده:** [[[int]]] قبل [[$In]] معناه «حوّل القيمة لرقم صحيح وانت بتربطها». [[abc]] مينفعش تتحول، فالربط نفسه بيفشل قبل أول سطر في السكربت (لاحظ إن [[Action = off]] مطبعتش).

**وليه 2.6 بقت 3 من غير شكوى؟** التحويل لـ int بيقرّب مش بيقص. وبص على السطرين اللي زودناهم: [[2.5]] بقت **2** و [[3.5]] بقت **4**. ده اسمه banker's rounding: الـ .5 بيروح لأقرب رقم **زوجي**. فلو حد كتب [[-In 0.5]] هتبقى 0، يعني القفل حالًا.

**الحل لو عايز ترفض الكسور:** خلي النوع [[[double]]] وافحص بنفسك إن [[$In -eq [math]::Floor($In)]]، أو سيبه [[[int]]] واكتب في الـ help إن الدقايق أرقام صحيحة. المهم تعرف إن [[[int]]] مش «بيرفض أي حاجة مش رقم صحيح».` },
            { lvl: 'تحدي', t: R`صمّم واجهة أداة تانية قبل الكود: [[vol.ps1]] فيها [[up]] و [[down]] و [[mute]] و [[-By 10]]. اكتب ٤ سطور استخدام في تعليق فوق، وبعدين [[param()]] بيطبع القيم بس.`, done: R`الأربع سطور اللي كتبتهم بيشتغلوا كلهم وكل واحد بيطبع القيم الصح ([[.\vol.ps1 up -By 5]] بيطبع up و 5)، ومن غير ولا سطر بيغيّر الصوت فعلًا.`, sol: R`~~~powershell
# vol.ps1
# الاستخدام:
#   .\vol.ps1 up            ← علّي ١٠ (الافتراضي)
#   .\vol.ps1 up -By 5      ← علّي ٥
#   .\vol.ps1 down -By 20   ← وطّي ٢٠
#   .\vol.ps1 mute          ← اكتم
param(
    [Parameter(Position = 0)]
    [ValidateSet('up', 'down', 'mute')]
    [string]$Action = 'up',

    [ValidateRange(1, 100)]
    [int]$By = 10
)

Write-Host "Action = $Action"
Write-Host "By     = $By"
~~~

وبنشغّل الأربع سطور اللي في التعليق بالظبط، وسطر غلط:

~~~text الناتج (PowerShell 7.7، و 5.1 نفس القيم)
PS> .\vol.ps1 up
Action = up
By     = 10
PS> .\vol.ps1 up -By 5
Action = up
By     = 5
PS> .\vol.ps1 down -By 20
Action = down
By     = 20
PS> .\vol.ps1 mute
Action = mute
By     = 10
PS> .\vol.ps1 loud
vol.ps1: Cannot validate argument on parameter 'Action'. The argument "loud" does not belong to the set "up,down,mute"
specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
~~~

**ليه كده:** كتبنا الاستخدام الأول، وبعدين الـ [[param()]] اتبنى عشان يخدمه: الفعل positional عشان [[up]] من غير [[-Action]]، و [[-By]] بالاسم لأنه اختياري. ومفيش ولا سطر بيلمس الصوت، فالتجربة آمنة.

**قرار في الواجهة يستاهل تاخد بالك منه:** [[mute]] مع [[-By]] ملوش معنى، بس السكربت هيقبله ([[.\vol.ps1 mute -By 50]] هتعدّي). ده بالظبط نوع الحاجات اللي بتكتشفها وانت بتكتب الاستخدام. الحل في درس التحقق: parameter sets، زي [[-At]] و [[-In]].` },
          ],
          sol: R`التلاتة بيشتغلوا:

~~~text الناتج (PowerShell 7.7)
PS> .\pc.ps1
Action = status
In     = 0

PS> .\pc.ps1 -Action off -In 30
Action = off
In     = 30

PS> .\pc.ps1 off -In 30
Action = off
In     = 30
~~~

**التالتة اشتغلت من غير [[-Action]]** لأن PowerShell بيدّي كل parameter رقم موقع حسب ترتيب كتابته في [[param()]]. [[$Action]] أول واحد، فأي قيمة من غير اسم بتروح له.

ده شغال **بالصدفة** دلوقتي. في الخطوة الجاية هنكتبه صراحة بـ [[[Parameter(Position = 0)]]] عشان لو عدّلنا ترتيب الـ parameters بعدين، الأداة متبوظش.`,
          deep: {
            why: R`أغلب السكربتات الوحشة اتكتبت من الآخر للأول: الكود الأول، والاستعمال طلع لوحده. فبتلاقي نفسك بتكتب [[.\script.ps1 -Mode 2 -Seconds 1800 -DoIt $true]] وانت مش فاكر يعني إيه.

لما تكتب شكل الاستخدام الأول، بتكتشف إن [[-In 30]] أحلى من [[-Seconds 1800]] وانت لسه مكتبتش سطر كود.`,
            how: R`**الهيكل الفاضي بيأكد ٣ حاجات قبل ما تكمّل:**

1. الملف بيشتغل أصلًا (مفيش مشكلة [[ExecutionPolicy]]).
2. PowerShell فهم الـ arguments صح.
3. القيم الافتراضية شغالة.

**قواعد [[param()]]:**

- لازم تبقى **أول كود** في الملف. التعليقات فوقها عادي، بس أي أمر قبلها بيخلي PowerShell يرفضها.
- كل parameter: نوعه بين [[[ ]]]، وبعده [[$الاسم]]، وبعده [[=]] والقيمة الافتراضية لو عايز.
- الفاصلة بين كل واحد والتاني، ومفيش فاصلة بعد الأخير.
- النوع مش إجباري، بس اكتبه: [[[int]$In]] بيرفض [[-In abc]] لوحده، و [[$In]] من غير نوع هيقبلها كنص.

**القيمة الافتراضية بتتحسب وقت التشغيل**، فتقدر تحط فيها أمر:

~~~powershell
param(
    [string]$LogPath = "$env:LOCALAPPDATA\pc-tool\pc.log"
)
~~~

**وعشان تشغّل سكربت في المكان اللي انت فيه لازم [[.\]]:** PowerShell مبيدوّرش على البرامج في الفولدر الحالي (عكس CMD)، وده أمان: عشان ملف اسمه [[git.ps1]] في فولدر نزّلته مياخدش مكان [[git]] الحقيقي.`,
            when: "أول خطوة في أي سكربت هتكتبه. حتى لو ١٠ سطور.",
            mistakes: R`تحط أي كود قبل [[param()]]، فتاخد error [[The term 'param' is not recognized]] أو ما شابه.

وتنسى [[.\]] قدام اسم السكربت فتاخد [[not recognized as a name of a cmdlet]].

وتبدأ بالكود وتسيب الواجهة تطلع لوحدها. اكتب الاستخدام الأول حتى لو في تعليق.`
          },
          teach: R`## الفكرة

قبل أي كود: **إيه الشكل اللي نفسي أكتبه في الترمنال؟** نكتبه، وبعدين نبني اللي يخليه يشتغل.

---

## ١. الواجهة اللي اتفقنا عليها

~~~text شكل الاستخدام
.\pc.ps1 off -In 30        ← اقفل بعد ٣٠ دقيقة
.\pc.ps1 restart -In 5     ← restart بعد ٥ دقايق
.\pc.ps1 cancel            ← الغي المعاد
.\pc.ps1 status            ← فيه معاد؟
~~~

### القرارات اللي جوه السطور دي

| القرار | البديل اللي رفضناه | ليه |
|---|---|---|
| الفعل أول حاجة من غير شرطة | [[-Action off]] | أقصر، وشبه [[git commit]] و [[docker run]] |
| [[-In]] بالدقايق | [[-Seconds 1800]] | دماغك بتفكّر بالدقايق |
| فيه [[status]] | تخمّن | تعرف الحالة من غير ما تجرّب |
| فيه [[cancel]] | تفتكر [[shutdown /a]] | الأداة تعرف تلغي نفسها |

**كل ده اتقرر وإحنا لسه مكتبناش سطر كود.** لو بدأنا بالكود، كنا هنلاقي نفسنا بنكتب [[-Mode 2]] وخلاص.

---

## ٢. الهيكل الفاضي

~~~powershell
param(
    [string]$Action = 'status',
    [int]$In = 0
)

Write-Host "Action = $Action"
Write-Host "In     = $In"
~~~

### نفكه سطر سطر

**[[param(]]**

بتفتح قايمة المدخلات. **لازم تبقى أول كود في الملف** (التعليقات فوقها عادي).

**[[[string]$Action = 'status',]]**

| الحتة | معناها |
|---|---|
| [[[string]]] | النوع: نص. لو اليوزر بعت رقم، PowerShell هيحوّله لنص |
| [[$Action]] | الاسم. واليوزر بيكتبه [[-Action]] |
| [[= 'status']] | القيمة لو اليوزر مكتبش حاجة |
| [[,]] | فيه parameter تاني بعده |

**[[[int]$In = 0]]**

[[[int]]] رقم صحيح. لو اليوزر كتب [[-In abc]]، PowerShell هيرفض لوحده من غير ما نكتب أي تحقق.

**بس [[[int]]] مبيرفضش الكسور، بيقرّبها.** جرّبنا:

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
PS> .\pc.ps1 off -In 2.6
Action = off
In     = 3
PS> .\pc.ps1 off -In 2.5
Action = off
In     = 2
PS> .\pc.ps1 off -In 3.5
Action = off
In     = 4
~~~

[[2.5]] بقت 2 و [[3.5]] بقت 4: الـ .5 بيروح لأقرب رقم **زوجي** (اسمه banker's rounding). فـ [[-In 0.5]] بتبقى صفر، يعني حالًا. خليك عارف ده قبل ما تبني على الرقم.

مفيش فاصلة بعده لأنه الأخير.

**[[)]]**

بتقفل الـ param.

**[[Write-Host "Action = $Action"]]**

بيطبع على الشاشة. و [[$Action]] جوه النص بيتفسّر لقيمته.

> [[Write-Host]] بيطبع على الشاشة بس. لو عايز الناتج يعدّي في pipeline، استخدم [[Write-Output]] (درس «Write-Host والـ output»).

---

## ٣. نشغّله

~~~powershell
.\pc.ps1
~~~

~~~text الناتج (اتشغّل فعلًا)
Action = status
In     = 0
~~~

القيم الافتراضية اشتغلت.

~~~powershell
.\pc.ps1 -Action off -In 30
~~~

~~~text الناتج (اتشغّل فعلًا)
Action = off
In     = 30
~~~

استقبل الاتنين صح.

~~~powershell
.\pc.ps1 off -In 30
~~~

~~~text الناتج (اتشغّل فعلًا)
Action = off
In     = 30
~~~

**من غير [[-Action]] وبرضه اشتغل.** ليه؟

---

## ٤. ليه [[off]] لوحدها اشتغلت؟

PowerShell بيدّي كل parameter **رقم موقع** حسب ترتيبه في [[param()]]:

~~~text
param(
    [string]$Action = 'status',   ← موقع 0
    [int]$In = 0                  ← موقع 1
)
~~~

فأي قيمة مكتوبة من غير اسم بتروح للموقع اللي فاضي بالترتيب.

**بس ده شغال بالصدفة.** لو جيت بكرة وضفت parameter جديد في الأول، [[off]] هتروح له بدل [[$Action]] والأداة هتبوّظ من غير error.

الحل في الخطوة الجاية: نكتب الموقع **صراحة**.

---

## ٥. ليه [[.\]] قدام الاسم؟

~~~powershell
pc.ps1
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
pc.ps1: The term 'pc.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program. Check
the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

في 7.7 الرسالة فيها جملة تانية «Check the spelling...». و 5.1 بتقول [[is not recognized as the name of a cmdlet, function, script file, or operable program]] (لاحظ [[operable]] بدل [[executable]]).

PowerShell **مبيدوّرش** على البرامج في الفولدر اللي انت فيه (عكس CMD). ده أمان مقصود: لو نزّلت فولدر فيه ملف اسمه [[git.ps1]]، مش عايزينه ياخد مكان [[git]] الحقيقي.

[[.\]] معناها «الملف ده، في الفولدر ده»، وبكتابتها انت بتقول صراحة إنك قاصده.

---

## ٦. لو السكربت مرفض يشتغل خالص

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا بـ pwsh -ExecutionPolicy Restricted للجلسة دي بس)
.\pc.ps1: File C:\Users\student\lab\pc.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at https://go.microsoft.com/fwlink/?LinkID=135170.
~~~

عشان نشوف الرسالة من غير ما نغيّر إعداد الجهاز، شغّلنا [[pwsh -NoProfile -ExecutionPolicy Restricted -Command .\pc.ps1]]: الـ [[-ExecutionPolicy]] هنا بتأثر على الـ process ده بس. و 5.1 بتطلّع نفس الجملة ومعاها [[FullyQualifiedErrorId : UnauthorizedAccess]].

دي [[ExecutionPolicy]]. الحل لليوزر بتاعك بس:

~~~powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
~~~

(درس «ExecutionPolicy» فيه التفاصيل وليه [[RemoteSigned]] اختيار معقول.)

---

## الخلاصة

- ابدأ بـ **شكل الاستخدام** مش بالكود. القرارات المهمة بتتاخد هناك.
- [[param()]] أول كود في الملف، وكل parameter: نوع + اسم + قيمة افتراضية.
- النوع ([[[int]]]) بيرفض المدخلات الغلط لوحده.
- شغّل الهيكل الفاضي **قبل** ما تكتب أي منطق، عشان تتأكد إن المدخلات بتوصل صح.
- الموقع (positional) شغال لوحده بالترتيب، بس خليه صريح — الخطوة الجاية.
- [[.\]] لازمة قدام اسم السكربت.`,
          lines: [
            R`بتفتح قايمة المدخلات اللي السكربت بيستقبلها من سطر الأوامر. لازم تبقى أول كود في الملف (التعليقات بس مسموح فوقها)، ولو حطيت أي أمر قبلها PowerShell هيعتبر [[param]] أمر عادي ويقولك إنه مش معروف.`,
            R`أول parameter: اسمه [[$Action]] واليوزر بيكتبه [[-Action off]]. نوع [[string]] بيحوّل أي قيمة لنص، و [[= 'status']] القيمة اللي هتتاخد لو اليوزر مكتبش فعل خالص، فالسكربت ميقعش من غير مدخلات. والفاصلة في الآخر معناها إن فيه parameter تاني جاي.`,
            R`المهلة بالدقايق. الـ cast لـ int بيخلي PowerShell يحوّل القيمة لرقم صحيح ويرفض [[-In abc]] بنفسه برسالة [[Cannot convert value "abc" to type "System.Int32"]] قبل ما سطر من كودك يشتغل. والافتراضي صفر يعني حالًا، ومفيش فاصلة لأنه آخر واحد.`,
            R`بتقفل [[param(]]. بعدها بيبدأ الكود العادي اللي بيستخدم المتغيرين.`,
            R`بيطبع قيمة [[$Action]] على الشاشة. النص بين علامتين تنصيص مزدوجين، فـ [[$Action]] جواه بتتبدّل بقيمتها؛ بتنصيص مفرد كانت هتتطبع زي ما هي. الهدف نتأكد إن PowerShell فهم الـ arguments زي ما احنا قاصدين قبل ما نكتب أي منطق.`,
            R`نفس الفكرة للمهلة، والمسافات الزيادة بعد [[In]] عشان علامتين [[=]] ييجوا تحت بعض. لو طلع [[0]] وانت كاتب [[-In 30]] تعرف إن المشكلة في المدخلات مش في المنطق، وده الهدف الوحيد من الهيكل ده.`
          ]
        },

        {
          cmd: "مشروع ١ — التحقق من المدخلات",
          pre: ["ps/مشروع ١ — الواجهة الأول", "ps/if / switch"],
          ref: [
            { t: "Microsoft Learn: about_Functions_Advanced_Parameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_parameters" },
            { t: "Microsoft Learn: about_Parameter_Sets", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parameter_sets" },
            { t: "Microsoft Learn: about_Switch", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_switch" },
          ],
          title: "خلي الأداة ترفض الغلط قبل ما تشتغل",
          learn: R`تحط الشروط فوق الـ parameter نفسه، فالأداة ترفض الغلط قبل ما تبدأ.`,
          out: R`الأداة بترفض [[-In 99999]] برسالة واضحة.`,
          use: {
            prog: R`[[ValidateSet]] و [[ValidateRange]] هما نفس الـ schema validation في الـ API: ترفض بدري وبرسالة مفهومة.`,
            net: R`مدخل غلط على سيرفر معناه إعادة تشغيل في وقت غلط. التحقق هنا مش رفاهية.`,
            cs: R`Fail fast: كل ما الخطأ اتكشف أقرب لمصدره، كل ما كان أرخص.`,
          },
          desc: R`دلوقتي الأداة بتقبل أي حاجة: [[.\pc.ps1 sleep]] هتعدّي، و [[-In 99999]] كمان. الخطوة دي بتخلي PowerShell يرفض الغلط لوحده، من غير ما نكتب [[if]] واحدة.

[[[ValidateSet('off','restart','cancel','status')]]] فوق الـ parameter: القيم المسموحة دي بس، وأي حاجة تانية بترفض برسالة بتعدّد المسموح.

[[[ValidateRange(0, 10080)]]] للأرقام: من صفر لـ ١٠٠٨٠ دقيقة (أسبوع). الرقم بره المدى بيترفض.

[[[Parameter(Position = 0)]]] بتكتب الموقع صراحة بدل ما تعتمد على الترتيب.

والمكسب التاني اللي مش باين: الـ [[ValidateSet]] بتخلي **زرار Tab يكمّل القيم**. اكتب [[.\pc.ps1 ]] ودوس Tab، هيلف على [[off]] و [[restart]] و [[cancel]] و [[status]].

وفيه إخوات تانيين: [[[ValidateNotNullOrEmpty()]]] و [[[ValidatePattern('^\d{4}$')]]] (regex) و [[[ValidateScript({ Test-Path $_ })]]] (شرط انت كاتبه).

والقاعدة: **التحقق في الـ param، مش في جسم السكربت.** كده الرسالة بتطلع واضحة، و Tab بيساعد، والكود بيفضل نضيف.`,
          example: R`param(
    [Parameter(Position = 0)]
    [ValidateSet('off', 'restart', 'cancel', 'status')]
    [string]$Action = 'status',

    [ValidateRange(0, 10080)]
    [int]$In = 0
)

switch ($Action) {
    'off'     { Write-Host "هقفل بعد $In دقيقة" }
    'restart' { Write-Host "هعمل restart بعد $In دقيقة" }
    'cancel'  { Write-Host 'هلغي المعاد' }
    'status'  { Write-Host 'هقولك فيه معاد ولا لأ' }
}`,
          flag: "script",
          try: R`جرّب [[.\pc.ps1 sleep]] و [[.\pc.ps1 off -In 99999]] وشوف الرسالتين. وبعدين اكتب [[.\pc.ps1 ]] ودوس Tab كذا مرة.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[.\pc.ps1 OFF]] بحروف كبيرة.`, done: R`بيعدّي وبيطبع رسالة [[off]]: [[ValidateSet]] مبيفرّقش بين الحروف، و [[switch]] كمان مبيفرّقش فدخل الفرع الصح. ولو كتبت [[IgnoreCase = $false]] جوه الـ ValidateSet، [[OFF]] بيترفض.`, sol: R`~~~powershell
.\pc.ps1 OFF
~~~

~~~text الناتج (PowerShell 7.7 و 5.1)
هقفل بعد 0 دقيقة
~~~

ونجرّب نسخة فيها [[IgnoreCase = $false]]:

~~~powershell
[ValidateSet('off', 'restart', 'cancel', 'status', IgnoreCase = $false)]
~~~

~~~text الناتج (PowerShell 7.7)
PS> .\pc-strict.ps1 OFF
pc-strict.ps1: Cannot validate argument on parameter 'Action'. The argument "OFF" does not belong to the set
"off,restart,cancel,status" specified by the ValidateSet attribute. Supply an argument that is in the set and
then try the command again.

PS> .\pc-strict.ps1 off
هقفل بعد 0 دقيقة
~~~

**ليه كده:** [[ValidateSet]] افتراضيًا بيقارن من غير ما يفرّق بين الحروف الكبيرة والصغيرة، زي [[-eq]]. وبعدها [[switch]] كمان مبيفرّقش، فـ [[OFF]] دخلت فرع [['off']].

**امتى تحتاج [[IgnoreCase = $false]]؟** لما القيمة هتروح لحاجة بتفرّق بين الحروف (اسم ملف على لينكس، أو API). هنا الحروف مش فارقة، فالافتراضي أريح لليوزر.

**تفصيلة:** القيمة بتوصل للسكربت زي ما اليوزر كتبها: [[$Action]] جواه [[OFF]] مش [[off]]. لو هتكتبها في لوج أو تقارنها بـ [[-ceq]] اعمل [[$Action.ToLower()]] الأول.` },
            { lvl: 'تطبيق', t: R`جرّب الحدّين: [[.\pc.ps1 off -In -5]] و [[.\pc.ps1 off -In 10081]].`, done: R`الاتنين بيترفضوا قبل أي كود. الأولى رسالتها فيها [[less than the minimum allowed range of 0]]، والتانية [[greater than the maximum allowed range of 10080]]، و [[-In 10080]] بالظبط بيعدّي.`, sol: R`~~~powershell
.\pc.ps1 off -In -5
.\pc.ps1 off -In 10081
.\pc.ps1 off -In 10080
~~~

~~~text الناتج (PowerShell 7.7)
pc.ps1: C:\Users\student\scripts\b1.ps1:1
Line |
   1 |  .\pc.ps1 off -In -5
     |                   ~~
     | Cannot validate argument on parameter 'In'. The -5 argument is less than the minimum allowed range of 0. Supply
     | an argument that is greater than or equal to 0 and then try the command again.

pc.ps1: C:\Users\student\scripts\b1.ps1:3
Line |
   3 |  .\pc.ps1 off -In 10081
     |                   ~~~~~
     | Cannot validate argument on parameter 'In'. The 10081 argument is greater than the maximum allowed range of
     | 10080. Supply an argument that is less than or equal to 10080 and then try the command again.

هقفل بعد 10080 دقيقة
~~~

5.1 بتطلّع نفس الجمل بالظبط، بس بشكل الـ error القديم ([[At ...:1 char:18]] و [[CategoryInfo]]) و [[FullyQualifiedErrorId : ParameterArgumentValidationError,pc.ps1]].

**ليه كده:** [[ValidateRange(0, 10080)]] **شامل الحدين**: 0 و 10080 مسموحين، و -5 و 10081 لأ. والرسالة بتقول الحد اللي اتكسر بالظبط.

**ليه بنجرّب الحد نفسه (10080)؟** لأن أشهر غلطة في الحدود هي «أقل من» بدل «أقل من أو يساوي». اختبار الحدود معناه: الحد، وواحد قبله، وواحد بعده.` },
            { lvl: 'تحدي', t: R`زوّد [[-At]] (ساعة زي [[23:30]]) بديل لـ [[-In]]: تحقق بـ [[ValidateScript]]، واعمل parameter set لكل واحد عشان مينفعوش مع بعض.`, done: R`[[-At 9pm]] بيترفض قبل التنفيذ. وفي 7 تقدر تكتب رسالتك انت بـ [[ErrorMessage]] جوه [[ValidateScript]]، لكن في 5.1 بيقول [[Property 'ErrorMessage' cannot be found]]. و [[-At 23:30 -In 5]] بيترفض بـ [[Parameter set cannot be resolved]].`, sol: R`~~~powershell
# pcat.ps1
[CmdletBinding(DefaultParameterSetName = 'In')]
param(
    [Parameter(Position = 0)]
    [ValidateSet('off', 'restart', 'cancel', 'status')]
    [string]$Action = 'status',

    [Parameter(ParameterSetName = 'In')]
    [ValidateRange(0, 10080)]
    [int]$In = 0,

    [Parameter(ParameterSetName = 'At', Mandatory)]
    [ValidateScript({
        if ($_ -match '^([01]\d|2[0-3]):[0-5]\d$') { $true }
        else { throw "اكتب الساعة HH:mm بنظام ٢٤ ساعة، زي 23:30، مش '$_'" }
    })]
    [string]$At
)

if ($PSCmdlet.ParameterSetName -eq 'At') {
    $when = [datetime]::ParseExact($At, 'HH:mm', $null)
    if ($when -lt (Get-Date)) { $when = $when.AddDays(1) }
    $In = [math]::Ceiling(($when - (Get-Date)).TotalMinutes)
}
Write-Host "Set = $($PSCmdlet.ParameterSetName)  Action = $Action  In = $In"
~~~

~~~text الناتج (PowerShell 7.7، الساعة كانت 4:42 العصر)
PS> .\pcat.ps1 off -At 9pm
pcat.ps1: Cannot validate argument on parameter 'At'. اكتب الساعة HH:mm بنظام ٢٤ ساعة، زي 23:30، مش '9pm'

PS> .\pcat.ps1 off -At 23:30 -In 5
pcat.ps1: Parameter set cannot be resolved using the specified named parameters. One or more parameters issued cannot be
used together or an insufficient number of parameters were provided.

PS> .\pcat.ps1 off -In 5
Set = In  Action = off  In = 5
PS> .\pcat.ps1 off -At 23:30
Set = At  Action = off  In = 408
~~~

**5.1 بتدّي نفس النتايج**، والرسالة التانية فيها أول جملة بس ([[Parameter set cannot be resolved using the specified named parameters.]]) ومعاها [[AmbiguousParameterSet]].

**ليه كده:**
- [[ParameterSetName]] بيقسم الـ parameters لمجموعات. [[-In]] في مجموعة و [[-At]] في مجموعة، فلما تكتب الاتنين PowerShell مش لاقي مجموعة فيها الاتنين، فبيرفض.
- [[DefaultParameterSetName = 'In']] بيقول لو مكتبتش ولا واحد منهم اختار [[In]]، وإلا [[.\pcat.ps1 off]] لوحدها كانت هتبقى مش محسومة.
- [[$PSCmdlet.ParameterSetName]] بيقولك أنهي مجموعة اتختارت، فبتعرف تحسب [[$In]] من [[-At]].
- لو الساعة عدّت النهارده (زي 09:00 والساعة 4 العصر) [[AddDays(1)]] بتخليها بكرة.

**رسالتك انت في الاتنين:** الـ [[throw]] جوه [[ValidateScript]] بيشتغل في 5.1 و 7، والنص بتاعه بيظهر بعد [[Cannot validate argument on parameter 'At'.]]. أما [[ErrorMessage]] فـ 7 بس:

~~~powershell
param([ValidateScript({ $_ -match '^\d\d:\d\d$' }, ErrorMessage = 'الساعة لازم HH:mm، مش {0}')][string]$At)
~~~

~~~text الناتج (PowerShell 7.7)
em.ps1: Cannot validate argument on parameter 'At'. الساعة لازم HH:mm، مش 9pm
~~~

~~~text الناتج (PowerShell 5.1)
Property 'ErrorMessage' cannot be found for type 'System.Management.Automation.ValidateScriptAttribute'.
At C:\Users\student\lab\em.ps1:1 char:7
+ param([ValidateScript({ $_ -match '^\d\d:\d\d$' }, ErrorMessage = 'ال ...
+       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : PropertyNotFoundForType
~~~

**الغلطة الشائعة:** في 5.1 السكربت اللي فيه [[ErrorMessage]] **مبيشتغلش خالص** حتى من غير [[-At]]، لأن الـ attribute بيتقري قبل أي حاجة. لو السكربت لازم يشتغل في الاتنين، استخدم [[throw]].` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7)
PS> .\pc.ps1 sleep
pc.ps1: Cannot validate argument on parameter 'Action'. The argument "sleep" does not belong
to the set "off,restart,cancel,status" specified by the ValidateSet attribute. Supply an
argument that is in the set and then try the command again.

PS> .\pc.ps1 off -In 99999
pc.ps1: Cannot validate argument on parameter 'In'. The 99999 argument is greater than the
maximum allowed range of 10080. Supply an argument that is less than or equal to 10080 and
then try the command again.
~~~

**لاحظ الرسالتين:** الأولى **بتعدّد المسموح**، والتانية **بتقول الحد**. ودي رسايل PowerShell الجاهزة، مكتبناش حرف فيها.

و [[.\pc.ps1 ]] + Tab بيلف على [[off]] ثم [[restart]] ثم [[cancel]] ثم [[status]]. الـ [[ValidateSet]] هي اللي علّمت الإكمال.

**والأوامر الأربعة بقت شغالة:**

~~~text
PS> .\pc.ps1 off -In 30
هقفل بعد 30 دقيقة

PS> .\pc.ps1 cancel
هلغي المعاد

PS> .\pc.ps1
هقولك فيه معاد ولا لأ
~~~`,
          deep: {
            why: R`لو سبت الفحص لجسم السكربت، هتكتب [[if]] لكل مدخل، والرسايل هتبقى بتاعتك (وغالبًا أقل وضوحًا)، و Tab مش هيعرف يساعد، والغلط هيتكشف بعد ما السكربت يكون بدأ شغل.

في الـ [[param]]، الغلط بيترفض **قبل** ما أول سطر يتنفذ.`,
            how: R`**الـ attributes اللي هتستخدمها كتير:**

| الـ attribute | بيعمل إيه |
|---|---|
| [[[Parameter(Mandatory)]]] | لازم يتكتب، ولو منساش PowerShell بيسأل عنه |
| [[[Parameter(Position = 0)]]] | الموقع، عشان الكتابة من غير الاسم |
| [[[ValidateSet('a','b')]]] | القيم دي بس + إكمال Tab |
| [[[ValidateRange(0, 100)]]] | الرقم لازم يبقى بين الحدين دول (شاملهم)، وإلا PowerShell بيرفض برسالة فيها الحد |
| [[[ValidateNotNullOrEmpty()]]] | بيرفض [[$null]] والنص الفاضي والـ array الفاضية |
| [[[ValidatePattern('^\d{4}$')]]] | النص لازم يطابق الـ regex ده، هنا ٤ أرقام بالظبط زي [[2026]] |
| [[[ValidateScript({ Test-Path $_ })]]] | شرط انت كاتبه، [[$_]] هي القيمة |
| [[[ValidateLength(1, 50)]]] | طول النص بالحروف لازم يبقى بين الرقمين، هنا من حرف لـ ٥٠ |
| [[[Alias('t')]]] | اسم تاني مختصر للـ parameter |

**ترتيب السطور:** الـ attributes كلها فوق الـ parameter، كل واحدة في سطر، وآخر سطر هو النوع والاسم:

~~~powershell
[Parameter(Position = 0)]
[ValidateSet('off', 'restart')]
[string]$Action = 'status'
~~~

**[[switch]] مقابل [[if/elseif]]:**

[[switch]] بتقارن القيمة بكل حالة. أنضف من سلسلة [[elseif]] لما يبقى فيه أكتر من ٣ احتمالات. و [[default]] بتمسك اللي مش مطابق (مش محتاجينها هنا لأن [[ValidateSet]] ضامنة).

**الفخ:** القيمة الافتراضية **مبتتفحصش** في بعض الحالات لو الـ parameter مكتبش أصلًا. فخلي الافتراضي من ضمن الـ set دايمًا (هنا [[status]] موجودة في الـ set، فتمام).`,
            when: "على كل parameter. التحقق أرخص حاجة تكتبها، وأغلى حاجة تنساها.",
            mistakes: R`تحط الـ attribute تحت الـ parameter بدل فوقه.

وتكتب [[[ValidateSet]]] بقيم فيها حروف كبيرة وتتوقع إنها حساسة لحالة الحروف. هي **مش** حساسة افتراضيًا: [[.\pc.ps1 OFF]] هتعدّي.

وتحط قيمة افتراضية مش موجودة في الـ [[ValidateSet]].`
          },
          teach: R`## الفكرة

بدل ما تكتب [[if]] لكل مدخل، بتعلّق **شروط** فوق الـ parameter، و PowerShell بيرفض الغلط قبل ما أول سطر يشتغل.

---

## ١. المشكلة في الخطوة اللي فاتت

~~~powershell
.\pc.ps1 sleep -In 99999
~~~

~~~text الناتج (قبل التحقق، اتشغّل فعلًا)
Action = sleep
In     = 99999
~~~

قَبِل كل حاجة. [[sleep]] مش فعل عندنا، و ٩٩٩٩٩ دقيقة = ٦٩ يوم.

---

## ٢. [[[ValidateSet]]]: القيم دي بس

~~~powershell
[Parameter(Position = 0)]
[ValidateSet('off', 'restart', 'cancel', 'status')]
[string]$Action = 'status',
~~~

### الترتيب مهم

~~~text
[Parameter(Position = 0)]                  ← attribute
[ValidateSet('off','restart','cancel','status')]  ← attribute
[string]$Action = 'status',                ← النوع والاسم والقيمة الافتراضية
~~~

كل الـ attributes **فوق**، وآخر سطر هو الـ parameter نفسه.

### نجرّب

~~~powershell
.\pc.ps1 sleep
~~~

~~~text الناتج (اتشغّل فعلًا)
pc.ps1: Cannot validate argument on parameter 'Action'. The argument "sleep" does not belong
to the set "off,restart,cancel,status" specified by the ValidateSet attribute. Supply an
argument that is in the set and then try the command again.
~~~

### نقرا الرسالة

| الحتة | معناها |
|---|---|
| [[Cannot validate argument on parameter 'Action']] | أول جزء: الـ parameter اللي فيه المشكلة هو [[-Action]]، فتعرف تبص فين |
| [[does not belong to the set "off,restart,cancel,status"]] | القيمة اللي كتبتها مش من ضمن القايمة، **وبيعدّدلك القيم المسموحة** |
| [[Supply an argument that is in the set]] | المطلوب منك: اكتب قيمة من القايمة اللي فوق وجرّب تاني |

**مكتبناش الرسالة دي.** PowerShell بناها من الـ [[ValidateSet]].

### والمكسب المخفي: Tab

~~~powershell
.\pc.ps1 <Tab>
~~~

بيلف على [[off]] ثم [[restart]] ثم [[cancel]] ثم [[status]]. الإكمال بيقرا الـ [[ValidateSet]].

> ولو كتبتها [[if]] جوه السكربت، Tab مكنش هيعرف حاجة.

---

## ٣. [[[ValidateRange]]]: حدود للأرقام

~~~powershell
[ValidateRange(0, 10080)]
[int]$In = 0
~~~

[[10080]] = ٧ أيام × ٢٤ ساعة × ٦٠ دقيقة. حد منطقي لأداة زي دي.

~~~powershell
.\pc.ps1 off -In 99999
~~~

~~~text الناتج (اتشغّل فعلًا)
pc.ps1: Cannot validate argument on parameter 'In'. The 99999 argument is greater than the
maximum allowed range of 10080. Supply an argument that is less than or equal to 10080 and
then try the command again.
~~~

**وطبقتين حماية هنا:**

1. [[[int]]] بترفض [[-In abc]] (نوع غلط).
2. [[[ValidateRange]]] بترفض [[-In 99999]] (رقم بره المدى).

---

## ٤. [[[Parameter(Position = 0)]]]: خلي الموقع صريح

في الخطوة اللي فاتت [[off]] لوحدها اشتغلت بالصدفة (الترتيب). دلوقتي بقت **مكتوبة**:

~~~powershell
[Parameter(Position = 0)]
~~~

يعني: «الـ parameter ده هو الأول، مهما اتغيّر ترتيب السطور».

ولو ضفت parameter جديد فوقه بكرة، [[off]] هتفضل رايحة لـ [[$Action]].

---

## ٥. [[switch]]: نوجّه كل فعل لمكانه

~~~powershell
switch ($Action) {
    'off'     { Write-Host "هقفل بعد $In دقيقة" }
    'restart' { Write-Host "هعمل restart بعد $In دقيقة" }
    'cancel'  { Write-Host 'هلغي المعاد' }
    'status'  { Write-Host 'هقولك فيه معاد ولا لأ' }
}
~~~

| الحتة | معناها |
|---|---|
| [[switch ($Action)]] | قارن قيمة [[$Action]] باللي تحت |
| [['off' { ... }]] | لو ساوت [[off]]، نفّذ اللي في الأقواس |
| [[{ }]] | script block: الكود اللي هيتنفّذ |

**ليه [[switch]] مش [[if/elseif]]؟** مع أربع احتمالات أو أكتر بتبقى أوضح، وإضافة فعل جديد بتبقى سطر واحد.

> مفيش [[default]] هنا لأن [[ValidateSet]] ضامنة إن القيمة من الأربعة. لو مفيش [[ValidateSet]]، حط [[default]] دايمًا.

---

## ٦. نشغّلها

~~~powershell
.\pc.ps1 off -In 30
.\pc.ps1 cancel
.\pc.ps1
~~~

~~~text الناتج (اتشغّل فعلًا)
هقفل بعد 30 دقيقة
هلغي المعاد
هقولك فيه معاد ولا لأ
~~~

الأربعة بيوصلوا لمكانهم الصح. **لسه مفيش وظيفة حقيقية** — دي الخطوة الجاية.

---

## ٧. باقي أدوات التحقق

| الـ attribute | مثال | بيرفض إيه |
|---|---|---|
| [[[Parameter(Mandatory)]]] | — | إنك تنساه (بيسألك عنه) |
| [[[ValidateNotNullOrEmpty()]]] | — | النص الفاضي |
| [[[ValidatePattern()]]] | [[[ValidatePattern('^\d{4}$')]]] | اللي مش ٤ أرقام |
| [[[ValidateScript()]]] | [[[ValidateScript({ Test-Path $_ })]]] | المسار اللي مش موجود |
| [[[ValidateLength()]]] | [[[ValidateLength(1, 50)]]] | النص الطويل أوي |
| [[[Alias()]]] | [[[Alias('m')]]] | — (بيضيف اسم مختصر) |

في [[ValidateScript]]، [[$_]] هي القيمة اللي اليوزر بعتها.

**رسالة الرفض بتاعتك:** في 7 تقدر تكتب [[ErrorMessage = '...']] جوه [[ValidateScript]]. بس 5.1 **مبتعرفهاش**، والسكربت كله مبيشتغلش فيها ولا حتى من غير الـ parameter ده:

~~~text الناتج (PowerShell 5.1، اتشغّل فعلًا)
Property 'ErrorMessage' cannot be found for type 'System.Management.Automation.ValidateScriptAttribute'.
    + FullyQualifiedErrorId : PropertyNotFoundForType
~~~

اللي شغال في الاتنين: [[throw]] جوه الـ scriptblock، والنص بتاعه بيظهر بعد [[Cannot validate argument on parameter]] (التمرين التالت فيه المثال كامل).

---

## الخلاصة

- التحقق مكانه **فوق الـ parameter**، مش جوه السكربت.
- [[ValidateSet]] بتدّيك تلاتة في واحد: رفض الغلط + رسالة بتعدّد المسموح + إكمال Tab.
- [[ValidateRange]] للأرقام، و [[[int]]] نفسه طبقة حماية أولى.
- [[Position = 0]] بيخلي الكتابة من غير اسم مضمونة مش بالصدفة.
- [[switch]] أنضف من [[elseif]] لما الاحتمالات تعدّي تلاتة.
- [[ValidateSet]] **مش** حساسة لحالة الحروف: [[OFF]] هتعدّي.`,
          lines: [
            R`بداية قايمة المدخلات زي الخطوة اللي فاتت، بس المرة دي فوق كل parameter فيه attributes بين أقواس مربعة بتقول لـ PowerShell يتحقق من القيمة بنفسه قبل ما كودك يشتغل.`,
            R`بتقول إن [[$Action]] هو أول قيمة مكتوبة من غير اسم، فـ [[.\pc.ps1 off]] تساوي [[.\pc.ps1 -Action off]]. في الخطوة اللي فاتت ده كان شغال بالصدفة حسب الترتيب، وكتابته صريح بتمنع إنه يبوظ لو ضفت parameter جديد فوقه.`,
            R`بتحدد القيم الأربعة المسموحة بس. لو حد كتب [[.\pc.ps1 of]] PowerShell بيرفض قبل ما أي كود يشتغل، وبرسالة فيها القيم المسموحة. والمقارنة مش حساسة لحالة الحروف، فـ [[OFF]] بتعدّي، وكمان Tab بقى بيلف على الأربعة.`,
            R`النوع والاسم والقيمة الافتراضية. خلي بالك: القيمة الافتراضية مش بتتفحص بـ [[ValidateSet]] (جرّبناها بقيمة غلط وعدّت)، فلو كتبت [['stauts']] بالغلط هنا محدش هيقولك؛ انت المسؤول إنها من ضمن القايمة.`,
            R`بيرفض أي رقم أقل من صفر أو أكبر من 10080، وده أسبوع بالدقايق (٧ × ٢٤ × ٦٠). من غيره رقم سالب أو صفر زيادة بالغلط كان هيوصل لحد [[shutdown.exe]]، وهنا بيتوقف برسالة فيها الحد نفسه.`,
            R`الرقم نفسه. الـ cast لـ int بيشتغل الأول، فـ [[-In abc]] بتترفض كتحويل فاشل قبل ما [[ValidateRange]] يفحص المدى. ولأن [[$Action]] ليه [[Position]] و [[$In]] لأ، PowerShell بيخلي [[$In]] باسمه بس، فلازم يتكتب [[-In 30]]؛ [[.\pc.ps1 off 30]] هترفض.`,
            R`قفلة [[param(]]. من هنا القيم كلها اتحققت، فالكود اللي تحت يقدر يثق فيها من غير ما يفحصها تاني.`,
            R`بيقارن [[$Action]] بكل فرع تحت وينفّذ اللي يطابق، والمقارنة مش حساسة لحالة الحروف زي [[-eq]]. مع أربع أفعال ده أوضح من سلسلة [[if/elseif]]، وإضافة فعل جديد بقت سطر واحد.`,
            R`فرع [[off]]: لو [[$Action]] قيمته [[off]] بيتنفّذ اللي جوه الأقواس. لسه بيطبع بس عشان نجرّب التوجيه من غير أي خطر، والقفل الحقيقي هييجي بعد ما نبني شبكة الأمان.`,
            R`فرع [[restart]] بنفس الشكل، وبيستخدم [[$In]] اللي اتحقق منها فوق. النص بتنصيص مزدوج عشان [[$In]] تتبدل برقمها.`,
            R`فرع [[cancel]]: النص هنا بتنصيص مفرد لأن مفيش متغير جواه، فمفيش حاجة محتاجة تتبدل.`,
            R`فرع [[status]]، وده كمان اللي بيشتغل لو اليوزر مكتبش فعل. ولأن [[ValidateSet]] ضمنت إن القيمة واحدة من الأربعة، مش محتاجين فرع [[default]] للقيم الغلط.`,
            R`قفلة الـ [[switch]].`
          ]
        },

        {
          cmd: "مشروع ١ — cancel و status",
          pre: ["ps/مشروع ١ — التحقق من المدخلات", "ps/$LASTEXITCODE", "ps/ConvertFrom-Json", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: ConvertFrom-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json" },
            { t: "Microsoft Learn: ConvertTo-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertto-json" },
          ],
          title: "ابدأ بالوظايف الآمنة، واقرا الـ exit code",
          learn: R`تبدأ بالوظايف الآمنة، وتقرا كود الخروج بتاع برنامج خارجي.`,
          out: R`الأداة بتلغي المعاد وبتقولك فيه معاد ولا لأ.`,
          use: {
            prog: R`[[shutdown.exe]] برنامج خارجي بيرجّع **رقم** مش exception، فـ [[$LASTEXITCODE]] هي اللي بتقولك نجح ولا لأ، مش [[try/catch]].`,
            net: R`أي أداة بتنادي برنامج تاني لازم تفحص كود خروجه، وإلا هتقول «تمام» وهي فاشلة.`,
          },
          desc: R`دلوقتي نكتب وظيفة حقيقية. وهنبدأ بالوظايف **الآمنة** ([[cancel]] و [[status]]) قبل القفل نفسه، عشان نتعلم ونجرّب من غير أي خطر. القفل هييجي في الخطوة الجاية بعد ما تبقى شبكة الأمان جاهزة.

[[shutdown.exe /a]] بيلغي أي معاد قفل متجدول. ولو مفيش معاد، بيطبع [[Unable to abort the system shutdown because no shutdown was in progress.(1116)]] ويخرج بالكود [[1116]].

ودي الحتة المهمة: [[shutdown.exe]] **برنامج خارجي** مش cmdlet، فمش بيرمي error بشكل PowerShell، بيرجّع **رقم** في [[$LASTEXITCODE]]. والسكربت المحترم بيقرا الرقم ده ويترجمه لرسالة مفهومة بدل ما يسيب اليوزر مع «(1116)».

و [[status]] محتاج يعرف فيه معاد ولا لأ، وويندوز مش بيدّي طريقة مباشرة تسأله. الحل: **الأداة تفتكر بنفسها** — تكتب ملف JSON صغير فيه نوع المعاد ووقته، وتقراه بعدين.

[[ConvertTo-Json]] بيحوّل object لنص، و [[ConvertFrom-Json]] بيعمل العكس. والتاريخ بيتخزّن بصيغة [[o]] (ISO 8601) عشان يترجع زي ما هو مهما كانت إعدادات اللغة.

و [[$ErrorActionPreference = 'Stop']] فوق خالص: خلي أي error يوقّف السكربت بدل ما يكمّل وهو بايظ.`,
          example: R`$ErrorActionPreference = 'Stop'
$StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"

function Invoke-Cancel {
    $null = & { $ErrorActionPreference = 'Continue'; shutdown.exe /a 2>&1 }
    $code = $LASTEXITCODE
    if (Test-Path $StatePath) { Remove-Item $StatePath -Force }
    if ($code -eq 0)    { Write-Host 'OK: المعاد اتلغى' -ForegroundColor Green; return }
    if ($code -eq 1116) { Write-Host 'مفيش معاد متجدول أصلًا' -ForegroundColor Yellow; return }
    Write-Error "shutdown /a رجّع $code"
}

function Show-Status {
    if (-not (Test-Path $StatePath)) {
        Write-Host 'مفيش معاد متجدول' -ForegroundColor Yellow
        return
    }
    $s  = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
    $at = [datetime]::Parse($s.at)
    if ($at -lt (Get-Date)) {
        Write-Host 'المعاد القديم عدّى' -ForegroundColor Yellow
        return
    }
    $left = [int]($at - (Get-Date)).TotalMinutes
    Write-Host "$($s.kind) الساعة $($at.ToString('HH:mm:ss')) (فاضل $left دقيقة)" -ForegroundColor Cyan
}`,
          flag: "script",
          try: R`شغّل [[.\pc.ps1 cancel]] وانت متأكد إن مفيش معاد متجدول. إيه الرسالة؟ وبعدين اعمل ملف حالة بإيدك وشوف [[status]] بيقول إيه.`,
          practice: [
            { lvl: 'سريع', t: R`من غير السكربت: [[shutdown.exe /a; $LASTEXITCODE]] وانت متأكد إن مفيش معاد.`, done: R`بيطبع [[Unable to abort the system shutdown because no shutdown was in progress.(1116)]] وبعدها [[1116]]، ومفيش أي تغيير في الجهاز. ده الرقم اللي [[Invoke-Cancel]] بيترجمه لجملة.`, sol: R`~~~powershell
shutdown.exe /a; $LASTEXITCODE
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
Unable to abort the system shutdown because no shutdown was in progress.(1116)
1116
~~~

**ليه كده:** [[/a]] معناها abort: الغي أي قفل متجدول. مفيش معاد، فـ [[shutdown.exe]] طبع السبب وخرج بالكود 1116. و [[;]] بتشغّل الأمر التاني مهما حصل في الأول، فـ [[$LASTEXITCODE]] طبع الرقم.

**ليه الأمر ده آمن تجرّبه؟** [[/a]] أسوأ حاجة بيعملها إنه يلغي قفل متجدول. مفيش أي وضع بيقفل فيه الجهاز.

**الرقم 1116 جاي منين؟** ده كود خطأ ويندوز اسمه [[ERROR_NO_SHUTDOWN_IN_PROGRESS]]. وعشان كده [[Invoke-Cancel]] بيفرّق بين 0 (اتلغى فعلًا) و 1116 (مكانش فيه حاجة) وأي رقم تاني (مشكلة حقيقية).

**الغلطة الشائعة:** تكتب [[if ($?)]] بدل ما تقرا الرقم. [[$?]] هنا False، بس False مش بتقولك **ليه**، والفرق بين «مفيش معاد» و «معندكش صلاحية» مهم.` },
            { lvl: 'تطبيق', t: R`اكتب كلام بايظ في ملف الحالة ([[Set-Content $StatePath 'xyz']]) وشغّل [[.\pc.ps1 status]]. وبعدين لف القراية في [[try]]/[[catch]].`, done: R`قبل التصليح بيقع بـ error أحمر من [[ConvertFrom-Json]]. بعده بيطبع «ملف الحالة بايظ» بالأصفر ويمسح الملف، والـ [[status]] اللي بعدها بيقول «مفيش معاد متجدول».`, sol: R`~~~powershell
$StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"
Set-Content $StatePath 'xyz'
.\pc.ps1 status
$LASTEXITCODE
~~~

~~~text الناتج (PowerShell 7.7، قبل التصليح)
ConvertFrom-Json: C:\Users\student\lab\pc.ps1:52
Line |
  52 |  …   $s  = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
     |                                                         ~~~~~~~~~~~~~~~~
     | Conversion from JSON failed with error: Unexpected character encountered while parsing value: x. Path '', line
     | 0, position 0.

1
~~~

~~~text الناتج (PowerShell 5.1، قبل التصليح)
ConvertFrom-Json : Invalid JSON primitive: xyz.
At C:\Users\student\lab\pc.ps1:52 char:56
+ ...   $s  = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
+                                                          ~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (:) [ConvertFrom-Json], ArgumentException
    + FullyQualifiedErrorId : System.ArgumentException,Microsoft.PowerShell.Commands.ConvertFromJsonCommand

1
~~~

لاحظ إن الرسالة مختلفة خالص بين النسختين (7 بتستخدم Newtonsoft.Json و 5.1 بتستخدم JavaScriptSerializer)، فمتبنيش منطق على نص الرسالة.

**التصليح:** نلف القراية والـ Parse في [[try]] جوه [[Show-Status]]:

~~~powershell
    try {
        $s  = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
        $at = [datetime]::Parse($s.at)
    } catch {
        Write-Host 'ملف الحالة بايظ، هيتمسح' -ForegroundColor Yellow
        Remove-Item $StatePath -Force -WhatIf:$false -Confirm:$false
        return 0
    }
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، بعد التصليح)
PS> .\pc.ps1 status
ملف الحالة بايظ، هيتمسح
PS> $LASTEXITCODE
0
PS> .\pc.ps1 status
مفيش معاد متجدول
~~~

**ليه [[try]] بتمسك الـ error هنا؟** السكربت فيه [[$ErrorActionPreference = 'Stop']]، فـ error [[ConvertFrom-Json]] بقى terminating، وده النوع اللي [[catch]] بتمسكه. من غير [[Stop]] كان الـ error هيتطبع والكود يكمّل بـ [[$s]] فاضية.

**ليه [[[datetime]::Parse]] جوه الـ try كمان؟** ملف فيه JSON سليم بس من غير [[at]] (زي [[{}]]) هيعدّي من [[ConvertFrom-Json]] ويقع في [[Parse]]. الاتنين «ملف حالة بايظ».

**فخ شفناه وإحنا بنجرّب:** لما شغّلنا [[.\pc.ps1 status]] قبل التصليح من جوه سكربت تاني، السكربت التاني **وقف هو كمان** عند السطر ده ومكمّلش. الـ error اللي اتعمل terminating بسبب [[Stop]] جوه [[pc.ps1]] بيطلع لحد اللي ناداه. عشان كده الناتج اللي فوق من process لوحده.` },
            { lvl: 'تحدي', t: R`اعمل ملف حالة بوقت فات بإيدك: [[@{ kind = 'off'; at = (Get-Date).AddMinutes(-10).ToString('o') } | ConvertTo-Json]] في [[$StatePath]]. وعدّل [[Show-Status]] يمسح الملف القديم لوحده.`, done: R`أول [[status]] بيقول «المعاد القديم عدّى»، وبعدها [[Test-Path $StatePath]] بيطبع False، وتاني [[status]] بيقول «مفيش معاد متجدول».`, sol: R`~~~powershell
$StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"
@{ kind = 'off'; at = (Get-Date).AddMinutes(-10).ToString('o') } | ConvertTo-Json | Set-Content $StatePath -Encoding utf8
~~~

والتعديل في [[Show-Status]] سطر واحد جوه شرط «المعاد عدّى»:

~~~powershell
    if ($at -lt (Get-Date)) {
        Write-Host 'المعاد القديم عدّى' -ForegroundColor Yellow
        Remove-Item $StatePath -Force -WhatIf:$false
        return 0
    }
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
PS> .\pc.ps1 status
المعاد القديم عدّى
PS> Test-Path $StatePath
False
PS> .\pc.ps1 status
مفيش معاد متجدول
~~~

**ليه كده:** الوقت في الملف قبل دلوقتي بـ ١٠ دقايق، فـ [[$at -lt (Get-Date)]] بقت True. أول مرة بنقول لليوزر وبنمسح الملف، فالمرة التانية [[Test-Path]] مش لاقيه وبنقول «مفيش معاد».

**ليه ده مهم؟** من غيره، الملف القديم هيفضل موجود للأبد، وأي حاجة بتعتمد على وجوده (زي «متجدولش لو فيه معاد شغال» في المشروع الكبير) هتغلط.

**ليه [[-WhatIf:$false]]؟** عشان [[.\pc.ps1 status -WhatIf]] متطلّعش سطر «What if: Remove File» ملوش لازمة. تنضيف الحالة القديمة مش عملية خطرة اليوزر محتاج يعاينها.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7 على ويندوز 11، اتشغّل فعلًا)
PS> .\pc.ps1 status
مفيش معاد متجدول

PS> .\pc.ps1 cancel
مفيش معاد متجدول أصلًا
~~~

[[cancel]] اشتغل فعلًا ونادى [[shutdown /a]]، ولأن مفيش معاد، الكود رجع [[1116]] والسكربت ترجمه لجملة مفهومة. **ومحصلش أي تغيير في الجهاز.**

وعشان نشوف [[status]] بيشتغل، نعمل ملف حالة بإيدنا:

~~~powershell
New-Item -ItemType Directory "$env:LOCALAPPDATA\pc-tool" -Force | Out-Null
[pscustomobject]@{ kind = 'off'; at = (Get-Date).AddMinutes(42).ToString('o') } |
    ConvertTo-Json | Set-Content "$env:LOCALAPPDATA\pc-tool\state.json" -Encoding utf8
.\pc.ps1 status
~~~

~~~text الناتج (اتشغّل فعلًا)
off الساعة 17:24:45 (فاضل 42 دقيقة)
~~~

والملف نفسه:

~~~text state.json (PowerShell 7.7، اتشغّل فعلًا)
{
  "kind": "off",
  "at": "2026-12-23T17:24:45.5307532+02:00"
}
~~~

لاحظ شكل التاريخ: [[2026-12-23T17:24:45.5307532+02:00]]. دي صيغة [[o]]، وفيها فرق التوقيت ([[+02:00]])، فبترجع صح مهما كانت لغة الجهاز.`,
          deep: {
            why: R`أي أداة بتنادي برنامج خارجي لازم تقرا الـ exit code بتاعه. من غير كده، السكربت هيكمّل وهو فاكر إنه نجح.

و «الأداة تفتكر حالتها» فكرة بتتكرر في كل أداة تقريبًا: ملف صغير في مكان معروف، بتكتب فيه وتقرا منه.`,
            how: R`**ليه [[$null = & { ... 2>&1 }]] على [[shutdown.exe /a]]؟**

[[shutdown.exe]] بيكتب رسالته على **stderr** مش stdout. ومن غير أي تحويل، PowerShell (5.1 و 7) بيعدّي الرسالة دي للشاشة زي ما هي، نص عادي مش أحمر، فاليوزر كان هيشوف «(1116)» الإنجليزي قبل رسالتنا.

- [[2>&1]] حوّل stderr لـ stdout. هنا كل سطر stderr بيبقى error record: لو سبته يتطبع، 7 بتعرضه نص أحمر و 5.1 بتعرضه error كامل فيه [[NativeCommandError]] (جرّبناها بـ [[cmd /c "echo err 1>&2"]]).
- [[$null =]] ارميه، لأن إحنا هنكتب رسالتنا.
- [[& { $ErrorActionPreference = 'Continue'; ... }]]: في 5.1، سطور الـ error records دي مع [[Stop]] بتوقف السكربت كله (اتجرّب: [[2>&1 | Out-Null]] لوحده وقع في 5.1 لما مفيش معاد، و 7 كمّل). النطاق الصغير بيرخّي [[Stop]] للسطر ده بس.

والـ exit code بيفضل في [[$LASTEXITCODE]] عادي.

**ليه [[$code = $LASTEXITCODE]] على طول؟**

لأن [[$LASTEXITCODE]] بيتغير مع أي برنامج خارجي تاني. والسطر اللي بعده فيه [[Test-Path]] و [[Remove-Item]] — دول cmdlets مش بيغيّروه، بس العادة دي بتنقذك لما تضيف سطر بعدين.

**أكواد [[shutdown.exe]] اللي تهمك:**

| الكود | معناه |
|---|---|
| [[0]] | تمام: المعاد اتلغى أو اتجدول فعلًا |
| [[1116]] | مفيش shutdown شغال عشان تلغيه |
| [[1190]] | فيه معاد متجدول بالفعل (الغيه الأول) |
| [[5]] | Access denied (محتاج صلاحيات) |

**ليه ملف JSON مش متغير بيئة أو registry؟**

- المتغير بيروح لما الترمنال يقفل.
- الـ registry محتاج صلاحيات وأصعب في التنظيف.
- ملف JSON في [[$env:LOCALAPPDATA]] مكان ويندوز نفسه بيوصّي بيه لبيانات التطبيقات، مش محتاج أدمن، وتقدر تفتحه بعينك وتقراه.

**ليه [[-Raw]] في [[Get-Content]]؟**

من غيرها [[Get-Content]] بيبعت الملف **سطر سطر** في الـ pipe. و [[ConvertFrom-Json]] بيلمّ السطور دي ويفكها مع بعض، فملف JSON عادي متقسّم على سطور بيتقري صح في 5.1 و 7 (جرّبناها، وطلع object واحد). يعني [[-Raw]] مش شرط عشان الملف يتفك.

بس PowerShell 7 بيخمّن: بيجرّب يفك أول سطر لوحده، ولو نجح بيعتبر كل سطر JSON منفصل. والـ parser بتاعه متساهل، فبيقبل حتى سطر ناقص زي أول سطر في الملف ده:

~~~text items.json
[{"id": 1},
{"id": 2}]
~~~

من غير [[-Raw]] بيفشل في 7 بـ [[Additional text encountered after finished reading JSON content]]، ومعاها بيشتغل. و 5.1 مبتخمّنش فبتفكه عادي.

[[-Raw]] بتجيب الملف كله **نص واحد**: [[ConvertFrom-Json]] بيفكه مرة واحدة من غير تخمين، وفي 5.1 كمان أسرع بشكل واضح على الملفات الكبيرة. ولو بعت الناتج كـ argument مش pipe، زي [[ConvertFrom-Json (Get-Content f)]]، من غير [[-Raw]] بيرمي error في الاتنين لأن [[-InputObject]] عايز نص واحد مش قايمة.

**ليه [[[datetime]::Parse()]] مش [[[datetime]$s.at]]؟**

الاتنين بيشتغلوا هنا، بس [[::Parse]] أوضح في النية وبيرمي error مفهوم لو النص بايظ.

**و [[$at -lt (Get-Date)]]:** لو الوقت عدّى، الملف بقى قديم. بنعتبره «مفيش معاد» بدل ما نقول لليوزر إن فيه قفل بعد سالب ٥ دقايق.`,
            when: "أي وظيفة بتنادي [[.exe]]، وأي أداة محتاجة تفتكر حاجة بين التشغيلتين.",
            mistakes: R`تنسى [[2>&1]] فتاخد أحمر في الشاشة من برنامج نجح.

وتقرا [[$LASTEXITCODE]] بعد سطرين، وتكون أي حاجة تانية غيّرته.

وتسيب [[-Raw]]: أغلب الملفات هتتقري عادي، لحد ما ييجي ملف PowerShell 7 يعرف يفك أول سطر فيه لوحده، فيفكه سطر سطر ويرمي error غريب زي [[Additional text encountered after finished reading JSON content]].

وتخزّن التاريخ بـ [[.ToString()]] العادي، فيتكتب بصيغة لغة الجهاز ويفشل في القراية على جهاز بلغة تانية. استخدم [[('o')]].`
          },
          teach: R`## الفكرة

أول وظيفة حقيقية. وهنبدأ بالآمن: [[cancel]] و [[status]]. القفل نفسه في الخطوة الجاية، بعد ما نبني شبكة الأمان.

**كل اللي تحت اتشغّل فعلًا على ويندوز 11 / PowerShell 7.7، ومحصلش أي تغيير في الجهاز.**

---

## ١. [[$ErrorActionPreference = 'Stop']]

~~~powershell
$ErrorActionPreference = 'Stop'
~~~

افتراضيًا، لما cmdlet يطلّع error، PowerShell **بيكمّل السطر اللي بعده**. في سكربت بيقفل جهاز، ده آخر حاجة تحتاجها.

السطر ده بيقول: أي error = وقّف.

| القيمة | السلوك |
|---|---|
| [[Continue]] (الافتراضي) | اطبع الخطأ وكمّل |
| [[Stop]] | وقّف السكربت عند أول error، وتقدر تمسكه بـ [[try/catch]] |
| [[SilentlyContinue]] | اخفي الخطأ من الشاشة وكمّل، بس بيتسجّل برضه في [[$Error]] |

**وخلي بالك: الوقفة دي بتطلع بره السكربت.** لما سكربت تاني نادى [[.\pc.ps1 status]] وملف الحالة بايظ، الـ error اللي بقى terminating جوه [[pc.ps1]] وقّف **السكربت اللي ناداه كمان**، والسطر اللي بعد النداء متنفّذش. ولما شغّلناه في process لوحده خرج بـ [[$LASTEXITCODE]] = 1. فلو هتنادي أداة فيها [[Stop]] من سكربت تاني ومش عايزه يقف، لفّ النداء في [[try/catch]].

---

## ٢. [[$StatePath]]: فين الأداة هتفتكر

~~~powershell
$StatePath = "$env:LOCALAPPDATA\pc-tool\state.json"
~~~

| الحتة | معناها |
|---|---|
| [[$env:LOCALAPPDATA]] | فولدر بيانات البرامج لليوزر ده |
| [[\pc-tool\]] | فولدر خاص بأداتنا |
| [[state.json]] | الملف نفسه، وفيه نوع المعاد ووقته بصيغة JSON |

لو اسم اليوزر [[you]] مثلًا، بيطلع [[C:\Users\you\AppData\Local\pc-tool\state.json]].

**ليه المكان ده؟** مش محتاج أدمن، وبيتمسح مع ملف تعريف اليوزر، وده المكان اللي ويندوز نفسه بيوصّي بيه.

---

## ٣. [[Invoke-Cancel]]: نلغي، ونترجم الكود

~~~powershell
$null = & { $ErrorActionPreference = 'Continue'; shutdown.exe /a 2>&1 }
$code = $LASTEXITCODE
~~~

### ليه [[$null = & { ... 2>&1 }]]؟

لو كتبنا [[shutdown.exe /a]] لوحده وشغّلناه ومفيش معاد:

~~~text الناتج (اتشغّل فعلًا)
Unable to abort the system shutdown because no shutdown was in progress.(1116)
~~~

والرسالة دي بتطلع على **stderr**، و PowerShell (5.1 و 7) بيعدّيها للشاشة زي ما هي. إحنا مش عايزين اليوزر يشوف «(1116)»، عايزينه يشوف جملة مفهومة.

| الحتة | معناها |
|---|---|
| [[2>&1]] | حوّل stderr (رقم 2) لـ stdout (رقم 1) |
| [[$null =]] | ارمي الناتج |
| [[& { ... }]] | شغّل جوه نطاق صغير لوحده، فأي متغير يتغيّر جواه بيرجع زي ما كان بره |
| [[$ErrorActionPreference = 'Continue']] جواه | في 5.1، مع [[Stop]] بره، سطر stderr بعد [[2>&1]] كان هيوقف السكربت كله. هنا بيتسجّل بس ويكمّل (7 مبيوقفش أصلًا) |

والـ exit code بيفضل في [[$LASTEXITCODE]] عادي.

### ليه نخزّنه على طول؟

~~~powershell
$code = $LASTEXITCODE
~~~

[[$LASTEXITCODE]] بيتغير مع أي برنامج خارجي تاني. خزّنه قبل ما تعمل أي حاجة.

### نترجم الأكواد

~~~powershell
if ($code -eq 0)    { Write-Host 'OK: المعاد اتلغى' -ForegroundColor Green; return }
if ($code -eq 1116) { Write-Host 'مفيش معاد متجدول أصلًا' -ForegroundColor Yellow; return }
Write-Error "shutdown /a رجّع $code"
~~~

| الكود | معناه | رسالتنا |
|---|---|---|
| [[0]] | اتلغى فعلًا | أخضر |
| [[1116]] | مكانش فيه معاد | أصفر (مش خطأ، مجرد معلومة) |
| أي حاجة تانية | مشكلة معرفهاش | [[Write-Error]] |

[[return]] بتخرج من الدالة، فالسطور اللي تحت مبتتنفذش.

### نشغّله

~~~powershell
.\pc.ps1 cancel
~~~

~~~text الناتج (اتشغّل فعلًا)
مفيش معاد متجدول أصلًا
~~~

**ده اتشغّل بجد.** [[shutdown /a]] اتنادى، رجّع 1116، والسكربت ترجمه. والجهاز متغيّرش.

---

## ٤. [[Show-Status]]: الأداة بتقرا اللي افتكرته

### الملف مش موجود

~~~powershell
if (-not (Test-Path $StatePath)) {
    Write-Host 'مفيش معاد متجدول' -ForegroundColor Yellow
    return
}
~~~

أول مرة تشغّل الأداة، مفيش ملف. مش خطأ، ده الوضع الطبيعي.

### نقرا ونفك الـ JSON

~~~powershell
$s  = Get-Content $StatePath -Raw -Encoding utf8 | ConvertFrom-Json
$at = [datetime]::Parse($s.at)
~~~

| الحتة | معناها |
|---|---|
| [[Get-Content]] | اقرا محتوى الملف من الديسك |
| [[-Raw]] | **كنص واحد**، مش قايمة سطور |
| [[-Encoding utf8]] | الترميز، عشان العربي ميبوظش |
| [[ConvertFrom-Json]] | حوّل النص لـ object |
| [[$s.at]] | خاصية [[at]] من الـ object |
| [[[datetime]::Parse()]] | حوّل النص لتاريخ |

**ليه [[-Raw]] لو الملف بيتقري من غيرها؟** من غيرها [[Get-Content]] بيبعت سطور، و [[ConvertFrom-Json]] بيلمّها ويفكها، فملف عادي زي [[state.json]] بيتقري صح (جرّبناها في 5.1 و 7). بس PowerShell 7 بيخمّن من أول سطر: لو عرف يفكه لوحده، بيفك كل سطر لوحده والملف يبوظ. مع [[-Raw]] الملف نص واحد: مفيش تخمين، وأسرع كمان.

### الملف القديم

~~~powershell
if ($at -lt (Get-Date)) {
    Write-Host 'المعاد القديم عدّى' -ForegroundColor Yellow
    return
}
~~~

لو الوقت فات، الملف بايت. أحسن من إننا نقول «فاضل -٥ دقيقة».

### الحساب والعرض

~~~powershell
$left = [int]($at - (Get-Date)).TotalMinutes
Write-Host "$($s.kind) الساعة $($at.ToString('HH:mm:ss')) (فاضل $left دقيقة)" -ForegroundColor Cyan
~~~

| الحتة | معناها |
|---|---|
| [[$at - (Get-Date)]] | الفرق بين تاريخين = [[TimeSpan]] |
| [[.TotalMinutes]] | الفرق بالدقايق (بكسور) |
| [[[int]]] | قرّبه لرقم صحيح |
| [[$($s.kind)]] | [[$( )]] عشان النقطة تشتغل جوه النص |
| [[$at.ToString('HH:mm:ss')]] | الوقت بس من غير التاريخ |

---

## ٥. نجرّب [[status]] بملف حالة

عشان نشوفه شغال، نعمل الملف بإيدنا:

~~~powershell
New-Item -ItemType Directory "$env:LOCALAPPDATA\pc-tool" -Force | Out-Null
[pscustomobject]@{ kind = 'off'; at = (Get-Date).AddMinutes(42).ToString('o') } |
    ConvertTo-Json | Set-Content "$env:LOCALAPPDATA\pc-tool\state.json" -Encoding utf8
.\pc.ps1 status
~~~

~~~text الناتج (اتشغّل فعلًا)
off الساعة 17:24:45 (فاضل 42 دقيقة)
~~~

### الملف نفسه

~~~text state.json (PowerShell 7.7، اتشغّل فعلًا)
{
  "kind": "off",
  "at": "2026-12-23T17:24:45.5307532+02:00"
}
~~~

### ليه صيغة [[('o')]]؟

| الصيغة | الشكل | المشكلة |
|---|---|---|
| [[.ToString()]] | [[10/28/2026 4:51:05 AM]] | بتتغير بلغة الجهاز، والقراية بتفشل |
| [[.ToString('o')]] | [[2026-12-23T17:24:45.5307532+02:00]] | ثابتة، وفيها فرق التوقيت |

[[o]] من [[round-trip]]: اكتب واقرا وهترجع نفس القيمة بالظبط. **استخدمها في أي ملف.**

---

## الخلاصة

- ابدأ بالوظايف الآمنة. هتتعلم وتجرّب براحتك قبل ما تلمس الخطر.
- البرنامج الخارجي بيرجّع **رقم** في [[$LASTEXITCODE]]، مش error. اقراه وترجمه.
- خزّن [[$LASTEXITCODE]] في متغير على طول.
- [[$null = & { $ErrorActionPreference = 'Continue'; prog 2>&1 }]] بتسكّت رسالة البرنامج عشان تكتب رسالتك، ومبتوقعش السكربت في 5.1.
- [[1116]] من [[shutdown /a]] = مفيش معاد. مش خطأ.
- الأداة بتفتكر حالتها في JSON في [[$env:LOCALAPPDATA]].
- [[-Raw]] قبل [[ConvertFrom-Json]]: الملف نص واحد من غير تخمين وأسرع. و [[('o')]] لازمة للتواريخ.
- [[$ErrorActionPreference = 'Stop']] فوق، عشان السكربت ميكملش وهو بايظ.`,
          lines: [
            R`بيخلي أي error من cmdlet يوقّف السكربت، بدل الافتراضي [[Continue]] اللي بيطبع الأحمر ويكمّل على السطر اللي بعده. في أداة بتلمس قفل الجهاز، الوقوف أحسن من إنك تكمّل على حالة غلط. ده مبيأثرش على كود خروج البرامج الخارجية زي [[shutdown.exe]]، دي بنفحصها بـ [[$LASTEXITCODE]].`,
            R`المسار اللي الأداة هتكتب فيه حالتها. [[$env:LOCALAPPDATA]] فولدر بيانات البرامج الخاص باليوزر الحالي، فالكتابة فيه مش محتاجة أدمن. والنص بتنصيص مزدوج عشان [[$env:LOCALAPPDATA]] تتبدّل بالمسار الحقيقي.`,
            R`دالة الإلغاء. الاسم [[Verb-Noun]] بفعل معتمد ([[Invoke]])، ومفصولة في دالة عشان الـ [[switch]] بتاع الأفعال ينادي سطر واحد بدل ما الكود كله يتحشر جواه.`,
            R`[[/a]] معناها abort: الغي أي قفل متجدول. [[2>&1]] بتدمج stderr (فيه رسالة [[shutdown]]) مع الناتج العادي، و [[$null =]] بيرمي الاتنين، فاليوزر يشوف رسالتنا احنا بس. والـ [[& { }]] بيشغّل السطر في نطاق صغير لوحده، وجواه [[$ErrorActionPreference = 'Continue']] بتتغيّر للنطاق ده بس: لأن في 5.1، مع [[Stop]] اللي فوق خالص، أي سطر stderr بعد [[2>&1]] بيبقى error بيوقف السكربت (جرّبناها: [[2>&1 | Out-Null]] وقع في 5.1 و 7 كمّل). بره القوسين [[Stop]] لسه شغالة، و [[$LASTEXITCODE]] فيه الكود عادي.`,
            R`[[$LASTEXITCODE]] فيه كود خروج آخر برنامج خارجي اشتغل. بنخزّنه في متغير على طول لأن أي [[.exe]] تاني هيكتب فوقه، فالسطور اللي تحت تفضل تقرا الكود الصح حتى لو حد زوّد سطر في النص بعدين.`,
            R`بعد الإلغاء مفيش معاد، فملف الحالة لو موجود بقى كذاب ولازم يتمسح. [[Test-Path]] الأول لأن [[Remove-Item]] على ملف مش موجود بيرمي error، ومع [[Stop]] السكربت كان هيقف. و [[-Force]] بتمسح حتى لو الملف read-only.`,
            R`كود صفر يعني [[shutdown /a]] لقى معاد ولغاه، فنطبع رسالة خضرا. [[return]] بتخرج من الدالة فورًا عشان السطور اللي تحت متتنفذش، والـ [[;]] بتسمح بأمرين في نفس السطر.`,
            R`الكود 1116 معناه «مفيش قفل شغال عشان ألغيه». ده مش فشل: اليوزر طلب يلغي ومكانش فيه حاجة، فنقوله ده بالأصفر كمعلومة بدل ما نخضّه بأحمر.`,
            R`أي كود تاني (زي [[5]] لما الصلاحيات ناقصة) حالة مش متوقعة، فنبلّغها كـ error فيه الرقم عشان تعرف تدوّر عليه. ولأن [[$ErrorActionPreference]] قيمته [[Stop]]، [[Write-Error]] هنا بيوقف السكربت كمان.`,
            R`قفلة [[Invoke-Cancel]].`,
            R`دالة الحالة: بتقرا الملف اللي الأداة كتبته وقت الجدولة، لأن ويندوز مبيدّيش طريقة مباشرة تسأله فيها فيه قفل متجدول ولا لأ.`,
            R`[[Test-Path]] بترجّع [[True]] أو [[False]]، و [[-not]] بتقلبها، فالشرط معناه «لو الملف مش موجود». والأقواس حوالين [[Test-Path]] لازمة عشان [[-not]] تشتغل على ناتجه. ودي حالة طبيعية (أول تشغيل أو بعد [[cancel]])، مش خطأ.`,
            R`بيطبع إن مفيش معاد باللون الأصفر ([[-ForegroundColor Yellow]]). [[Write-Host]] بيكتب للشاشة بس، فمش هيتلزق في ناتج الدالة لو حد خزّنه في متغير.`,
            R`بيخرج من [[Show-Status]] هنا، لأن مفيش ملف نقراه والسطور اللي تحت كانت هتقع وهي بتحاول تفتحه.`,
            R`قفلة شرط «الملف مش موجود».`,
            R`[[-Raw]] بتجيب الملف كله كنص واحد بدل قايمة سطور، و [[-Encoding utf8]] عشان أي عربي جواه يتقري صح. و [[ConvertFrom-Json]] بيحوّل النص لـ object، فتقدر تقرا [[$s.kind]] و [[$s.at]] كخصائص.`,
            R`[[$s.at]] متخزّن بصيغة [[o]] زي [[2026-12-23T17:24:45+02:00]]، و [[Parse]] بتحوّله لتاريخ حقيقي تقدر تقارنه وتطرح منه. في PowerShell 7 [[ConvertFrom-Json]] بيحوّل النص ده لتاريخ لوحده، و [[Parse]] بتقبله برضه، فنفس السطر شغال في 5.1 و 7.`,
            R`[[-lt]] = أقل من. لو المعاد المتسجّل قبل دلوقتي، يبقى الوقت عدّى (الجهاز اتقفل واتفتح، أو حد لغى المعاد من برّه الأداة) والملف بقى قديم.`,
            R`نقول لليوزر إن المعاد القديم عدّى، بدل ما نعرض «فاضل -٥ دقيقة» اللي ملهاش معنى.`,
            R`ونخرج من الدالة، لأن مفيش معاد حقيقي نحسب الباقي بتاعه.`,
            R`قفلة شرط «المعاد عدّى».`,
            R`طرح تاريخين بيدّي [[TimeSpan]]، و [[.TotalMinutes]] المدة كلها بالدقايق بكسور (زي [[41.7]]). الـ cast لـ int بيقرّب لأقرب رقم صحيح مش بيقص الكسر، فـ [[41.7]] بتبقى [[42]].`,
            R`بيعرض نوع المعاد والوقت والباقي بالسماوي. [[$( )]] لازمة لأن جوه النص [[$s.kind]] من غيرها كانت هتطبع الـ object كله وبعده [[.kind]] كحروف، و [[ToString('HH:mm:ss')]] بتعرض الساعة بس من غير التاريخ.`,
            R`قفلة [[Show-Status]].`
          ]
        },

        {
          cmd: "مشروع ١ — off و restart بـ WhatIf",
          pre: ["ps/مشروع ١ — cancel و status", "ps/[CmdletBinding()]", "ps/-WhatIf و -Confirm"],
          ref: [
            { t: "Microsoft Learn: about_Functions_CmdletBindingAttribute", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_cmdletbindingattribute" },
            { t: "Microsoft Learn: about_Functions_Advanced_Methods", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_methods" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
          ],
          title: "الوظيفة الخطرة، ومعاها شبكة الأمان من أول سطر",
          learn: R`تكتب الوظيفة الخطرة ومعاها شبكة الأمان في نفس الخطوة.`,
          out: R`تجرّب القفل والـ restart من غير ما الجهاز يقفل.`,
          use: {
            prog: R`[[SupportsShouldProcess]] بتدّيك [[-WhatIf]] و [[-Confirm]] مجانًا. بس لو كتبتها ونسيت تنادي [[ShouldProcess]]، الـ [[-WhatIf]] هتتقبل و**مش هتعمل حاجة** — أخطر من إنها مش موجودة.`,
            net: R`المعاينة قبل التنفيذ على سيرفر إنتاج هي الفرق بين تغيير مخطَّط وحادثة.`,
          },
          desc: R`دلوقتي بس نكتب القفل. و **مش هنكتبه لوحده**: هنكتبه هو و [[-WhatIf]] في نفس الخطوة، عشان تقدر تختبر الأداة كلها من غير ما جهازك يقفل ولا مرة.

[[[CmdletBinding(SupportsShouldProcess)]]] فوق [[param()]] بتدّي سكربتك [[-WhatIf]] و [[-Confirm]] و [[-Verbose]] مجانًا، زي أي cmdlet أصلي.

وبعدها بتسأل بنفسك قبل أي حاجة خطرة:

[[if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) { return }]]

الدالة دي بترجّع [[True]] يعني «كمّل»، و [[False]] يعني «اليوزر طلب معاينة أو رفض». لو [[False]] بتخرج من غير ما تعمل حاجة، و PowerShell بيطبع سطر [[What if]] لوحده.

[[$target]] هو **على مين** العملية، و [['schedule']] هي **العملية**. الاتنين بيظهروا في السطر: [[What if: Performing the operation "schedule" on target "off at 17:12:45"]].

وفيه تفصيلة مهمة: أي cmdlet جوه سكربتك بيدعم [[-WhatIf]] **بيرث** الـ [[-WhatIf]] بتاعك. فلو عندك [[New-Item]] أو [[Set-Content]] لحاجة مش خطرة (زي ملف الحالة)، حطلها [[-WhatIf:$false]] عشان متظهرش في المعاينة.

و [[shutdown.exe /s /t <ثواني>]] هو اللي بيجدول، و [[/r]] للريستارت، و [[/c "رسالة"]] بتظهر في تنبيه ويندوز.`,
          example: R`[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Position = 0)]
    [ValidateSet('off', 'restart', 'cancel', 'status')]
    [string]$Action = 'status',

    [ValidateRange(0, 10080)]
    [int]$In = 0,

    [string]$Message = 'الجهاز هيقفل. احفظ شغلك.'
)

function Invoke-Schedule {
    param([ValidateSet('off', 'restart')][string]$Kind)

    $seconds = $In * 60
    $at      = (Get-Date).AddSeconds($seconds)
    $flag    = if ($Kind -eq 'off') { '/s' } else { '/r' }
    $target  = '{0} at {1:HH:mm:ss}' -f $Kind, $at

    if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) { return }

    shutdown.exe $flag /t $seconds /c $Message
    Save-State -Kind $Kind -At $at
    Write-Host "OK: $Kind الساعة $($at.ToString('HH:mm:ss'))" -ForegroundColor Green
}`,
          flag: "script danger",
          try: R`شغّل [[.\pc.ps1 off -In 30 -WhatIf]] وشوف السطر اللي بيطلع. وبعدين [[.\pc.ps1 restart -WhatIf]] من غير [[-In]]. وقارن الوقت اللي في السطرين. **متشغلهاش من غير [[-WhatIf]]** غير لما تكون متأكد.`,
          practice: [
            { lvl: 'سريع', t: R`[[.\pc.ps1 off -In 0 -WhatIf]].`, done: R`الوقت في سطر [[What if]] هو الساعة دلوقتي (صفر دقيقة)، و [[Test-Path $StatePath]] بيطبع False لأن [[Save-State]] متنادتش.`, sol: R`~~~powershell
Get-Date -Format 'HH:mm:ss'
.\pc.ps1 off -In 0 -WhatIf
Test-Path "$env:LOCALAPPDATA\pc-tool\state.json"
~~~

~~~text الناتج (PowerShell 7.7، و 5.1 نفس الشكل)
16:42:35
What if: Performing the operation "schedule" on target "off at 16:42:35".
False
~~~

**ليه كده:** [[$In]] صفر فـ [[$seconds]] صفر، و [[$at]] = دلوقتي بالظبط، وده نفس الوقت اللي [[Get-Date]] طبعه. [[ShouldProcess]] رجّعت False لأن فيه [[-WhatIf]]، فالدالة خرجت قبل [[shutdown.exe]] وقبل [[Save-State]]، فملف الحالة متعملش.

**الحالة دي بالذات مهمة تتجرّب بالـ WhatIf:** [[-In 0]] من غير [[-WhatIf]] معناها [[shutdown /s /t 0]]، يعني قفل **فوري** من غير ولا ثانية تحفظ فيها. عشان كده المشروع فيه بوابة تأكيد كمان (الدرس الجاي).` },
            { lvl: 'تطبيق', t: R`[[.\pc.ps1 off -In 30 -Confirm]] وجاوب [[N]].`, done: R`بيسألك [[Are you sure you want to perform this action?]] ومعاه الـ target ([[off at ...]])، ولما ترد N [[.\pc.ps1 status]] بيقول «مفيش معاد متجدول».`, sol: R`~~~powershell
.\pc.ps1 off -In 30 -Confirm      # وجاوب N
.\pc.ps1 status
~~~

السؤال اللي بيظهر (متسجّل بـ [[Start-Transcript]]، والرد [[N]]):

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا في المعمل)
Confirm
Are you sure you want to perform this action?
Performing the operation "schedule" on target "off at 17:14:06".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
N
PS> .\pc.ps1 status
مفيش معاد متجدول
~~~

في الترمنال العادي الاختيارات بتظهر بالشكل اللي في توثيق [[about_Preference_Variables]]: [[[Y] Yes  [A] Yes to All  [N] No  [L] No to All  [S] Suspend  [?] Help (default is "Y"):]]. الحرف اللي قبله [[&]] في الـ transcript هو اللي بتدوسه.

**ليه كده:** [[-Confirm]] بتخلي [[ShouldProcess]] تسأل بدل ما ترجّع True على طول. ردك N، فرجّعت False، والدالة خرجت قبل [[shutdown.exe]].

**فخ حقيقي طلع وإحنا بنجرّب:** لو الـ cmdlets الداخلية عليها [[-WhatIf:$false]] بس، [[-Confirm]] **كمان بتتورّث** زي [[-WhatIf]]، فبعد ما ترد N على القفل، PowerShell بيسأل تاني على فولدر اللوج:

~~~text الناتج (نسخة من غير -Confirm:$false، اتشغّل فعلًا)
Confirm
Are you sure you want to perform this action?
Performing the operation "Create Directory" on target "Destination: C:\Users\student\lab\AppData\Local\pc-tool".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
~~~

وعشان كده [[Write-Log]] و [[Save-State]] في المشروع عليهم [[-Confirm:$false]] جنب [[-WhatIf:$false]]. بعدها السؤال بيظهر مرة واحدة بس (على القفل)، واللوج اتكتب: [[2026-12-23 16:44:07 [INFO] WhatIf: off at 17:14:06]].

**ولاحظ:** اللوج كتب [[WhatIf]] مع إنك رديت N على [[-Confirm]]، لأن الكود بيكتب [[WhatIf]] لأي False من [[ShouldProcess]]. لو عايز تفرّق: [[$why = if ($WhatIfPreference) { 'WhatIf' } else { 'رفض في Confirm' }]].` },
            { lvl: 'تحدي', t: R`سكربت تجربة [[wi.ps1]] فيه [[SupportsShouldProcess]] وجواه [[Set-Content a.txt 'a']] و [[Set-Content b.txt 'b' -WhatIf:$false]]، وشغّله بـ [[-WhatIf]].`, done: R`بيطبع [[What if]] لـ [[a.txt]] ومبيعملهوش، و [[b.txt]] بيتكتب فعلًا (نفس النتيجة في 7 و 5.1). يعني [[-WhatIf]] بتاعة السكربت بتوصل لكل أمر جواه، وده بالظبط ليه [[Write-Log]] فيها [[-WhatIf:$false]].`, sol: R`~~~powershell
# wi.ps1
[CmdletBinding(SupportsShouldProcess)]
param()
Set-Content a.txt 'a'
Set-Content b.txt 'b' -WhatIf:$false
~~~

~~~powershell
.\wi.ps1 -WhatIf
Test-Path a.txt, b.txt
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، نفس الناتج)
What if: Performing the operation "Set Content" on target "Path: C:\Users\student\lab\a.txt".
False
True
~~~

**ليه كده:** لما بتشغّل سكربت فيه [[SupportsShouldProcess]] بـ [[-WhatIf]]، PowerShell بيحط [[$WhatIfPreference = $true]] جوه السكربت. وكل cmdlet بيدعم [[-WhatIf]] بيقرا المتغير ده لو انت مكتبتش [[-WhatIf]] عليه صريح. فـ [[Set-Content a.txt]] اتعامل كأنه مكتوب عليه [[-WhatIf]]: طبع السطر ومعملش الملف.

أما [[b.txt]] فإنت قلت صريح [[-WhatIf:$false]]، والصريح بيغلب الـ preference، فالملف اتكتب.

**ده ليه مهم في [[pc.ps1]]؟** اللوج لازم يتكتب حتى في المعاينة (عشان تعرف إنك جرّبت)، فـ [[Write-Log]] فيها [[-WhatIf:$false]]. وملف الحالة مش هيتكتب أصلًا في المعاينة لأن [[Save-State]] بعد البوابة.

**وزي ما شفنا في التمرين اللي فات:** [[-Confirm]] بتتورّث بنفس الطريقة ([[$ConfirmPreference]])، فالـ cmdlets الداخلية محتاجة [[-Confirm:$false]] كمان.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7 على ويندوز 11، اتشغّل فعلًا)
PS> .\pc.ps1 off -In 30 -WhatIf
What if: Performing the operation "schedule" on target "off at 17:12:45".

PS> .\pc.ps1 restart -WhatIf
What if: Performing the operation "schedule" on target "restart at 16:42:46".
~~~

الساعة وقت التجربة كانت [[16:42:45]]:

| الأمر | [[$In]] | الوقت المحسوب |
|---|---|---|
| [[off -In 30]] | 30 | [[17:12:45]] (+٣٠ دقيقة) |
| [[restart]] | 0 (الافتراضي) | [[16:42:46]] (حالًا، التشغيلة التانية بعدها بثانية) |

**الحساب مظبوط، والجهاز معملش حاجة.**

ونتأكد إن ملف الحالة متكتبش:

~~~powershell
Test-Path "$env:LOCALAPPDATA\pc-tool\state.json"
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

لأن [[Save-State]] بعد الـ [[ShouldProcess]]، فمتنفّذش أصلًا.`,
          deep: {
            why: R`سكربت بيقفل الجهاز مينفعش تختبره بتشغيله. [[-WhatIf]] هو الفرق بين أداة تقدر تطوّرها وأداة بتخاف تلمسها.

والأهم إنك بتحط الأمان **مع** الميزة مش بعدها. «هضيف -WhatIf بعدين» معناها إنك هتختبر على جهازك الحقيقي النهاردة.`,
            how: R`**[[SupportsShouldProcess]] بتدّيك ٣ حاجات:**

| الـ parameter | بيعمل إيه |
|---|---|
| [[-WhatIf]] | [[ShouldProcess]] بترجّع [[False]] وبتطبع سطر |
| [[-Confirm]] | بتسأل اليوزر «متأكد؟» قبل العملية، و [[ShouldProcess]] بترجّع رده |
| [[-Verbose]] | رسايل [[Write-Verbose]] تبقى ظاهرة، ومن غيرها مستخبية |

**[[$PSCmdlet]]** متغير جاهز بيظهر بمجرد ما تكتب [[CmdletBinding]]. منه بتوصل لـ [[.ShouldProcess()]] و [[.ShouldContinue()]] و [[.WriteVerbose()]].

**شكل النداء:**

~~~powershell
$PSCmdlet.ShouldProcess($target, $operation)
~~~

- [[$target]]: الحاجة اللي هتتعمل عليها العملية.
- [[$operation]]: اسم العملية.
- بترجّع [[True]] = كمّل، [[False]] = متعملش.

وفيه شكل بـ argument واحد ([[ShouldProcess($target)]])، بس التنين أوضح في الناتج.

**[[-f]] (format operator):**

~~~powershell
$target = '{0} at {1:HH:mm:ss}' -f $Kind, $at
~~~

| الحتة | معناها |
|---|---|
| [[{0}]] | حط الحاجة رقم ٠ (أول حاجة بعد [[-f]]) |
| [[{1:HH:mm:ss}]] | الحاجة رقم ١، بصيغة ساعة:دقيقة:ثانية |
| [[-f]] | العامل اللي بيركّب |

أنضف من [["$Kind at $($at.ToString('HH:mm:ss'))"]] لما التنسيق يطول.

**[[if]] كـ قيمة:**

~~~powershell
$flag = if ($Kind -eq 'off') { '/s' } else { '/r' }
~~~

في PowerShell [[if]] بترجّع قيمة، فتقدر تحطها في متغير على طول. مفيش [[? :]] زي لغات تانية (فيه [[? :]] في PowerShell 7 بس [[if]] أوضح).

**وراثة [[-WhatIf]]:** أي cmdlet جوه سكربتك بيدعم [[ShouldProcess]] بياخد الـ [[-WhatIf]] بتاعك تلقائيًا. ده كويس للحاجات الخطرة، ووحش للحاجات الداخلية زي كتابة ملف حالة. الحل [[-WhatIf:$false]] عليها.`,
            when: "قبل أي سطر بيغيّر حاجة بره السكربت: ملف، خدمة، registry، جهاز.",
            mistakes: R`تحط [[ShouldProcess]] **بعد** الحاجة الخطرة. ترتيبها قبلها.

وتنسى [[-WhatIf:$false]] على الحاجات الداخلية، فالمعاينة تطلع مليانة سطور مالهاش لازمة.

وتكتب [[SupportsShouldProcess]] من غير ما تنادي [[ShouldProcess]]. ساعتها [[-WhatIf]] هتتقبل كـ parameter **ومش هتعمل حاجة** — وده أخطر من إنها مش موجودة، لأن اليوزر هيثق فيها.`
          },
          teach: R`## الفكرة

الوظيفة الخطرة والأمان بتوعها في نفس الخطوة. بعد الدرس ده هتقدر تختبر الأداة كلها وجهازك مفتوح.

**كل الناتج اتشغّل فعلًا على ويندوز 11 / PowerShell 7.7، والجهاز معملش shutdown ولا restart.**

---

## ١. [[[CmdletBinding(SupportsShouldProcess)]]]

~~~powershell
[CmdletBinding(SupportsShouldProcess)]
param(
    ...
)
~~~

السطر ده فوق [[param()]] بيحوّل السكربت من «ملف فيه أوامر» لحاجة بتتصرف زي cmdlet أصلي:

| اللي بتاخده مجانًا | بيعمل إيه |
|---|---|
| [[-WhatIf]] | معاينة: بيطبع [[What if: ...]] باللي كان هيتعمل ومبينفّذش |
| [[-Confirm]] | يسأل «متأكد؟» قبل كل عملية بتعدّي على [[ShouldProcess]] |
| [[-Verbose]] | يظهر رسايل [[Write-Verbose]] اللي من غيره مستخبية |
| [[-ErrorAction]] | تتحكم في التعامل مع الأخطاء |
| [[$PSCmdlet]] | متغير بتوصل منه للدوال دي |

> [[CmdletBinding()]] لوحدها (من غير [[SupportsShouldProcess]]) بتدّي [[-Verbose]] من غير [[-WhatIf]].

---

## ٢. نحسب الوقت والعَلَم

~~~powershell
$seconds = $In * 60
$at      = (Get-Date).AddSeconds($seconds)
$flag    = if ($Kind -eq 'off') { '/s' } else { '/r' }
$target  = '{0} at {1:HH:mm:ss}' -f $Kind, $at
~~~

### [[$seconds = $In * 60]]

اليوزر بيكتب دقايق، و [[shutdown]] عايز ثواني. التحويل في مكان واحد.

### [[$at = (Get-Date).AddSeconds($seconds)]]

إمتى الحدث هيحصل. الأقواس لازمة عشان [[.AddSeconds]] تشتغل على ناتج [[Get-Date]].

### [[$flag = if (...) { '/s' } else { '/r' }]]

**في PowerShell، [[if]] بترجّع قيمة.** فتقدر تحطها في متغير على طول من غير سطرين.

| [[$Kind]] | [[$flag]] | معناه |
|---|---|---|
| [[off]] | [[/s]] | shutdown |
| [[restart]] | [[/r]] | reboot |

### [[$target = '{0} at {1:HH:mm:ss}' -f $Kind, $at]]

| الحتة | معناها |
|---|---|
| [[{0}]] | أول قيمة بعد [[-f]]، يعني [[$Kind]] |
| [[{1:HH:mm:ss}]] | تاني قيمة، معروضة كـ ساعة:دقيقة:ثانية |
| [[-f]] | عامل التنسيق: القالب على شماله والقيم على يمينه بالترتيب |

النتيجة نص زي [[off at 17:12:45]]. ده اللي هيظهر لليوزر في المعاينة.

---

## ٣. البوابة: [[ShouldProcess]]

~~~powershell
if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) { return }
~~~

### اللي بيحصل جواها

~~~text
المستخدم كتب -WhatIf؟
   ├── أيوه  →  اطبع "What if: ..."  →  رجّع False  →  return (مفيش قفل)
   └── لأ    →  رجّع True            →  كمّل للسطر اللي تحت
~~~

| الحتة | معناها |
|---|---|
| [[$PSCmdlet]] | المتغير اللي جه مع [[CmdletBinding]] |
| [[.ShouldProcess($target, 'schedule')]] | «أعمل العملية دي على ده؟» |
| [[-not]] | اعكس: [[True]] تبقى [[False]] والعكس، فالشرط يبقى «لو مش هنكمّل» |
| [[return]] | اخرج من الدالة من غير ما تعمل حاجة |

**مكان السطر ده هو كل الحكاية:** قبل [[shutdown.exe]] بالظبط.

---

## ٤. التنفيذ

~~~powershell
shutdown.exe $flag /t $seconds /c $Message
Save-State -Kind $Kind -At $at
Write-Host "OK: $Kind الساعة $($at.ToString('HH:mm:ss'))" -ForegroundColor Green
~~~

| الحتة | معناها |
|---|---|
| [[$flag]] | [[/s]] للقفل أو [[/r]] للريستارت، حسب [[$Kind]] |
| [[/t $seconds]] | بعد كام ثانية |
| [[/c $Message]] | رسالة تظهر في تنبيه ويندوز (لحد ٥١٢ حرف) |

التلات سطور دول **مبيوصلهمش التنفيذ** لما تكتب [[-WhatIf]].

---

## ٥. نشغّلها بالمعاينة

~~~powershell
.\pc.ps1 off -In 30 -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "off at 17:12:45".
~~~

~~~powershell
.\pc.ps1 restart -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "restart at 16:42:46".
~~~

### نقرا السطرين

الساعة وقت التجربة كانت **16:42:45**.

| الأمر | [[$In]] | الوقت | صح؟ |
|---|---|---|---|
| [[off -In 30]] | 30 | [[17:12:45]] | +٣٠ دقيقة ✔ |
| [[restart]] | 0 | [[16:42:46]] | حالًا ✔ (التشغيلة التانية بعدها بثانية) |

ولاحظ إن [[schedule]] و [[off at ...]] اللي في السطر هما بالظبط [[$operation]] و [[$target]] اللي بعتناهم.

### ونتأكد إن مفيش أثر

~~~powershell
Test-Path "$env:LOCALAPPDATA\pc-tool\state.json"
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

ملف الحالة متكتبش، لأن [[Save-State]] بعد البوابة.

---

## ٦. الفخ: الـ cmdlets الداخلية بترث [[-WhatIf]]

[[Save-State]] جواها:

~~~powershell
New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null
... | Set-Content -Path $StatePath -Encoding utf8 -WhatIf:$false -Confirm:$false
~~~

### ليه [[-WhatIf:$false]]؟

لأن [[New-Item]] و [[Set-Content]] بيدعموا [[ShouldProcess]]، فلما تكتب [[-WhatIf]] على السكربت، **هما كمان بياخدوها**.

ونشوف الفرق بالظبط. نسخة **من غير** [[-WhatIf:$false]] (مع اللوج اللي هنضيفه في الخطوة الجاية):

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "off at 17:14:13".
What if: Performing the operation "Create Directory" on target "Destination: C:\Users\...\pc-tool".
What if: Performing the operation "Add Content" on target "Path: C:\Users\...\pc-tool\pc.log".
~~~

ونسخة **بـ** [[-WhatIf:$false]]:

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "off at 17:14:13".
~~~

**سطر واحد نضيف.**

### القاعدة

| نوع العملية | تعمل إيه |
|---|---|
| بتغيّر حاجة لليوزر (قفل، مسح، نقل) | سيبها ترث [[-WhatIf]] |
| داخلية للأداة (لوج، ملف حالة، فولدر مؤقت) | [[-WhatIf:$false -Confirm:$false]] |

واللوج بالذات مهم يفضل شغال في المعاينة، عشان تلاقي في اللوج إنك جرّبت.

### و [[-Confirm]] بتتورّث هي كمان

نفس الحكاية بالظبط مع [[-Confirm]]: لما تشغّل [[.\pc.ps1 off -In 30 -Confirm]] وترد N، نسخة عليها [[-WhatIf:$false]] بس بتسألك **تاني** على فولدر اللوج. جرّبناها ورديّنا N وسجّلنا الشاشة بـ [[Start-Transcript]]:

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
Confirm
Are you sure you want to perform this action?
Performing the operation "schedule" on target "off at 17:12:35".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
N
Confirm
Are you sure you want to perform this action?
Performing the operation "Create Directory" on target "Destination: C:\Users\student\lab\AppData\Local\pc-tool".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
~~~

السؤال التاني ملوش أي لازمة: اليوزر وافق أو رفض على القفل، مش على فولدر داخلي. عشان كده الـ cmdlets الداخلية بياخدوا الاتنين: [[-WhatIf:$false -Confirm:$false]]. بعدها السؤال بيظهر مرة واحدة بس.

---

## الخلاصة

- [[[CmdletBinding(SupportsShouldProcess)]]] بتدّي سكربتك [[-WhatIf]] و [[-Confirm]] و [[-Verbose]].
- [[if (-not $PSCmdlet.ShouldProcess($target, $op)) { return }]] قبل أي حاجة خطرة بالظبط.
- [[$target]] و [[$op]] هما اللي بيظهروا في سطر [[What if]]، فخليهم مفهومين.
- في PowerShell [[if]] بترجّع قيمة، فـ [[$flag = if (...) {...} else {...}]] شغالة.
- [[-f]] بتركّب النصوص بتنسيق، و [[{1:HH:mm:ss}]] بتعرض الوقت بس.
- الـ cmdlets الداخلية **بترث** [[-WhatIf]] و [[-Confirm]]. حطلها [[-WhatIf:$false -Confirm:$false]] عشان المعاينة تفضل نضيفة والتأكيد يتسأل مرة واحدة.
- [[SupportsShouldProcess]] من غير نداء [[ShouldProcess]] = [[-WhatIf]] كدّابة. دي أخطر من إنها مش موجودة.`,
          lines: [
            R`بيحوّل السكربت لـ advanced script: بياخد common parameters زي [[-Verbose]] و [[-ErrorAction]]، و [[SupportsShouldProcess]] بتزوّد [[-WhatIf]] و [[-Confirm]] وبتشغّل [[$PSCmdlet.ShouldProcess]]. لازم ييجي فوق [[param(]] على طول، ومن غيره [[-WhatIf]] بتترفض كـ parameter مش معروف.`,
            R`بداية المدخلات: نفس اللي اتحقق منه في الخطوة اللي فاتت، وزوّدنا [[$Message]].`,
            R`[[$Action]] أول قيمة من غير اسم، فتكتب [[.\pc.ps1 off -In 30]] من غير [[-Action]].`,
            R`الأفعال الأربعة بس. أي حاجة تانية بتترفض قبل ما نوصل لأي سطر فيه [[shutdown.exe]]، فده خط الدفاع الأول قبل الخطر.`,
            R`الفعل كنص، والافتراضي [[status]] لأنه الوحيد اللي مبيغيّرش حاجة: لو حد شغّل السكربت فاضي، أسوأ احتمال إنه يتفرج على الحالة.`,
            R`المهلة من صفر لأسبوع بالدقايق. رقم سالب أو كبير بالغلط بيترفض برسالة فيها الحد بدل ما يوصل لـ [[shutdown.exe]].`,
            R`المهلة بالدقايق كرقم صحيح، والافتراضي صفر يعني حالًا. والفاصلة لأن بعده parameter كمان.`,
            R`النص اللي ويندوز هيعرضه في التنبيه قبل القفل، عشان اللي قاعد على الجهاز يحفظ شغله. ليه قيمة افتراضية فمش لازم يتكتب كل مرة، وتقدر تغيّره بـ [[-Message]].`,
            R`قفلة [[param(]].`,
            R`دالة واحدة للقفل وللريستارت، لأن الفرق بينهم حرف واحد في [[shutdown]] ([[/s]] أو [[/r]]). لو عملنا نسختين، أي إصلاح كان لازم يتعمل مرتين.`,
            R`الدالة بتاخد نوع العملية في [[$Kind]]، و [[ValidateSet]] هنا تاني لأن الدالة ممكن تتنادى من مكان غير الـ [[switch]]، فقيمة زي [[cancel]] بالغلط متوصلش لـ [[shutdown]] كأنها قفل.`,
            R`[[shutdown.exe]] بياخد المهلة بالثواني واليوزر بيكتب دقايق، فالتحويل في مكان واحد. و [[$In]] متعرّفة في [[param]] بتاع السكربت، والدالة شايفاها لأن الدالة بتقرا متغيرات الـ scope اللي ناداها.`,
            R`الوقت اللي القفل هيحصل فيه: دلوقتي + المهلة. [[(Get-Date)]] بين أقواس عشان ننادي [[.AddSeconds]] على ناتجها. هنحتاجه في رسالة المعاينة وفي ملف الحالة.`,
            R`في PowerShell الـ [[if]] بترجّع قيمة، فتقدر تحطها بعد [[=]] على طول. [[/s]] = shutdown (قفل) و [[/r]] = restart.`,
            R`[[-f]] عامل التنسيق: [[{0}]] بيتبدل بأول قيمة بعده ([[$Kind]])، و [[{1:HH:mm:ss}]] بالتانية ([[$at]]) معروضة ساعة:دقيقة:ثانية. النتيجة نص زي [[off at 17:12:45]]، وده اللي هيظهر في سطر [[What if]].`,
            R`[[ShouldProcess]] بتسأل «أعمل العملية دي على الهدف ده؟». مع [[-WhatIf]] بتطبع [[What if: Performing the operation "schedule" on target ...]] وترجّع [[False]]، فـ [[-not]] تقلبها و [[return]] تخرج قبل التنفيذ. مع [[-Confirm]] بتسأل اليوزر، ومن غير الاتنين بترجّع [[True]] وتكمّل.`,
            R`السطر الوحيد اللي بيغيّر حاجة في الجهاز: [[/t]] المهلة بالثواني و [[/c]] الرسالة اللي هتظهر. PowerShell بيبعت كل متغير كـ argument منفصل، وبيحط تنصيص حوالين [[$Message]] لوحده لأن فيها مسافات.`,
            R`بيكتب نوع المعاد ووقته في [[state.json]] عشان [[status]] يقراه بعدين. مكانه بعد البوابة مقصود: في [[-WhatIf]] الدالة رجعت قبل هنا، فالملف مبيتكتبش لمعاد محصلش.`,
            R`تأكيد لليوزر بالأخضر بنوع العملية والساعة. [[$( )]] لازمة عشان ننادي ميثود ([[ToString]]) جوه النص.`,
            R`قفلة [[Invoke-Schedule]].`
          ]
        },

        {
          cmd: "مشروع ١ — التأكيد واللوج",
          pre: ["ps/مشروع ١ — off و restart بـ WhatIf", "ps/-ErrorAction و $Error"],
          ref: [
            { t: "Microsoft Learn: about_Functions_Advanced_Methods", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_methods" },
            { t: "Microsoft Learn: Add-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-content" },
            { t: "Microsoft Learn: Split-Path", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/split-path" },
            { t: "Microsoft Learn: about_Functions", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions" },
          ],
          title: "اسأل قبل الخطر، وسجّل كل حاجة، وارجع بكود معبّر",
          learn: R`بوابة تأكيد قبل الخطر، ولوج بيتكتب حتى في وضع المعاينة، وكود خروج معبّر.`,
          out: R`تعرف بعد أسبوع مين شغّل إيه وإمتى.`,
          use: {
            prog: R`جوه سكربت فيه [[SupportsShouldProcess]]، الـ cmdlets الداخلية **بترث** [[-WhatIf]]، فاللوج مش بيتكتب. الحل [[-WhatIf:$__{false}]] عليها.`,
            net: R`[[ShouldContinue]] بترمي error في الجلسات غير التفاعلية، عشان كده [[-Force]] إجبارية لأي مهمة مجدولة.`,
            work: R`اللوج هو ذاكرة الأداة. من غيره كل مشكلة بتبدأ من الصفر.`,
          },
          desc: R`الأداة شغالة. فاضل التلاتة اللي بيفرّقوا بين سكربت وأداة: **تأكيد** قبل الخطر، و **لوج** تعرف منه حصل إيه، و **exit code** يخلي غيرك يبني فوقك.

**التأكيد:** [[$PSCmdlet.ShouldContinue($query, $caption)]] بتسأل اليوزر سؤال [[نعم/لا]] وبترجّع رده. وهي غير [[ShouldProcess]]: دي بتتحكم فيها [[-WhatIf]]، و [[ShouldContinue]] سؤال انت كاتبه. ومعاها [[switch]] اسمها [[-Force]] عشان اللي عايز يعدّي من غير سؤال (مهم للجدولة الأوتوماتيكية).

**اللوج:** دالة [[Write-Log]] بتضيف سطر فيه الوقت والمستوى والرسالة في ملف نصي. و [[Write-Verbose]] جواها بتخلي نفس السطر يظهر على الشاشة لو شغّلت بـ [[-Verbose]]. **ولازم [[-WhatIf:$false]] على كتابة اللوج** عشان يتسجّل حتى في المعاينة.

**الـ exit code:** كل دالة بترجّع رقم، والسطر الأخير [[exit (Invoke-Schedule ...)]]. و [[0]] نجاح، و [[1]] «اليوزر رفض»، و [[2]] «فشل حقيقي». الفرق ده بيخلي سكربت تاني يقدر يفرّق.

وخلي بالك من فخ: الدالة في PowerShell بترجّع **كل** حاجة مكتوبة من غير ما تتاخد. فلو كتبت [[New-Item ...]] جوه دالة من غير [[| Out-Null]]، الـ object بتاعه هيتلزق في الناتج مع الرقم بتاعك.`,
          example: R`function Write-Log {
    param([string]$Text, [string]$Level = 'INFO')
    $dir = Split-Path -Parent $LogPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level, $Text
    Add-Content -Path $LogPath -Value $line -Encoding utf8 -WhatIf:$false -Confirm:$false
    Write-Verbose $line
}

if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) {
    Write-Log "WhatIf: $target"
    return 0
}
if (-not $Force -and -not $PSCmdlet.ShouldContinue("هيتعمل $target. أكمل؟", 'تأكيد')) {
    Write-Log 'اليوزر رفض' 'WARN'
    Write-Host 'اتلغى' -ForegroundColor Yellow
    return 1
}

shutdown.exe $flag /t $seconds /c $Message
$code = $LASTEXITCODE
if ($code -ne 0) {
    Write-Log "shutdown فشل بالكود $code" 'ERROR'
    Write-Error "shutdown.exe رجّع $code" -ErrorAction Continue
    return 2
}`,
          flag: "script danger",
          try: R`شغّل [[.\pc.ps1 off -In 30 -WhatIf -Verbose]]، وبعدين افتح ملف اللوج [[$env:LOCALAPPDATA\pc-tool\pc.log]]. هتلاقي السطر متسجّل برغم إن مفيش قفل حصل. ليه ده مفيد؟`,
          practice: [
            { lvl: 'سريع', t: R`[[.\pc.ps1 off -In 30 -WhatIf]] مرتين، وبعدين [[Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" -Tail 2]].`, done: R`سطرين بنفس الشكل: التاريخ والوقت، وبعدهم [[[INFO] WhatIf: off at ...]]، و [[$LASTEXITCODE]] بعد كل واحدة ٠.`, sol: R`~~~powershell
.\pc.ps1 off -In 30 -WhatIf; "exit: $LASTEXITCODE"
.\pc.ps1 off -In 30 -WhatIf; "exit: $LASTEXITCODE"
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" -Tail 2
~~~

~~~text الناتج (PowerShell 7.7، و 5.1 نفس الشكل)
What if: Performing the operation "schedule" on target "off at 17:12:37".
exit: 0
What if: Performing the operation "schedule" on target "off at 17:12:38".
exit: 0
2026-12-23 16:42:37 [INFO] WhatIf: off at 17:12:37
2026-12-23 16:42:38 [INFO] WhatIf: off at 17:12:38
~~~

**ليه كده:** كل تشغيلة بـ [[-WhatIf]] بتعدّي على البوابة الأولى: [[ShouldProcess]] رجّعت False، فـ [[Write-Log "WhatIf: $target"]] اتنادت وبعدها [[return 0]]، و [[exit (Invoke-Schedule ...)]] خرج بالصفر ده.

السطرين اتكتبوا برغم [[-WhatIf]] لأن [[Add-Content]] عليه [[-WhatIf:$false]]. و [[-Tail 2]] بيقرا آخر سطرين بس، فمهما كبر اللوج القراية سريعة.

**لاحظ الوقتين:** الوقت في أول السطر هو **امتى شغّلت**، والوقت في آخره هو **امتى كان القفل هيحصل** (بعد ٣٠ دقيقة).` },
            { lvl: 'تطبيق', t: R`[[.\pc.ps1 off -In 30]] من غير [[-Force]]، وجاوب **لأ** على سؤال التأكيد.`, done: R`بيطبع «اتلغى» بالأصفر، و [[$LASTEXITCODE]] بـ ١، وآخر سطر في اللوج مستواه [[WARN]] وفيه «اليوزر رفض»، و [[status]] بيقول «مفيش معاد متجدول».`, sol: R`~~~powershell
.\pc.ps1 off -In 30      # من غير -Force، وجاوب N
$LASTEXITCODE
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" -Tail 1
.\pc.ps1 status
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا في المعمل)
تأكيد
هيتعمل off at 17:12:38. أكمل؟
&Yes  &No  &Suspend
N
اتلغى
[exit code: 1]
2026-12-23 16:42:38 [WARN] اليوزر رفض
مفيش معاد متجدول
~~~

**ليه كده:**
1. مفيش [[-WhatIf]] ولا [[-Confirm]]، فـ [[ShouldProcess]] رجّعت True من غير ما تسأل وعدّينا البوابة الأولى.
2. مفيش [[-Force]]، فـ [[-not $Force]] True، فـ [[ShouldContinue]] اتنادت وسألت سؤالنا احنا ([[تأكيد]] عنوانه، و [[هيتعمل ... أكمل؟]] نصه). لاحظ إن اختياراتها [[Yes]] و [[No]] بس، من غير «Yes to All».
3. رديت N فرجّعت False، فاتسجّل [[WARN]] واتطبع «اتلغى» و [[return 1]].

**ليه 1 مش 0؟** عشان سكربت تاني ([[.\pc.ps1 off -In 30 && ...]]) يعرف إن مفيش حاجة اتجدولت. ومش 2 لأن مفيش عطل، ده اختيار.

**المعمل:** جاوبنا N عن طريق إننا بعتنا [[N]] على الـ input وسجّلنا الشاشة بـ [[Start-Transcript]]، وكان [[shutdown.exe]] متبدّل بدالة بتطبع بس، فحتى لو الرد اتقري غلط مكانش الجهاز هيقفل.` },
            { lvl: 'تحدي', t: R`حوّل اللوج لـ objects: لكل سطر [[-match '^(\S+ \S+) \[(\w+)\] (.*)$']] واعمل [[pscustomobject]] فيه Time و Level و Text، وبعدين [[Group-Object Level]].`, done: R`جدول فيه كل مستوى ([[INFO]] و [[WARN]]...) وعدده، ومجموع الأعداد بيساوي [[(Get-Content pc.log).Count]]. وتقدر تطلّع آخر WARN بـ [[Where-Object Level -eq WARN | Select-Object -Last 1]].`, sol: R`~~~powershell
$log = "$env:LOCALAPPDATA\pc-tool\pc.log"
$entries = Get-Content $log -Encoding utf8 | ForEach-Object {
    if ($_ -match '^(\S+ \S+) \[(\w+)\] (.*)$') {
        [pscustomobject]@{
            Time  = [datetime]$Matches[1]
            Level = $Matches[2]
            Text  = $Matches[3]
        }
    }
}
$entries | Group-Object Level | Select-Object Count, Name
"المجموع: $(($entries | Group-Object Level | Measure-Object Count -Sum).Sum)  سطور الملف: $((Get-Content $log).Count)"
$entries | Where-Object Level -eq WARN | Select-Object -Last 1 | Format-List
~~~

اللوج قبلها كان فيه ٥ سطور (معاينتين، و [[cancel]] مرتين، ورفض واحد):

~~~text الناتج (PowerShell 7.7، و 5.1 نفس الأرقام)
Count Name
----- ----
    2 INFO
    3 WARN
المجموع: 5  سطور الملف: 5

Time  : 12/23/2026 4:42:40 PM
Level : WARN
Text  : اليوزر رفض
~~~

**ليه كده:**
- الـ regex: [[^(\S+ \S+)]] أول كلمتين (التاريخ والوقت)، وبعدها [[\[(\w+)\]]] المستوى بين قوسين مربعين (الأقواس متهرّبة بـ [[\]] عشان تتقري كحرف)، و [[(.*)$]] الباقي كله.
- [[$Matches]] بيتملى بعد أي [[-match]] ناجح: [[$Matches[1]]] أول قوسين وهكذا.
- [[[datetime]$Matches[1]]] بيحوّل النص لتاريخ حقيقي، فتقدر تفلتر بعدين بـ [[Where-Object Time -gt (Get-Date).AddDays(-1)]].
- مجموع [[Count]] (5) = عدد سطور الملف (5)، يعني كل سطر اتقري ومفيش سطر وقع من الـ regex.

**ليه نحوّله objects؟** [[Select-String 'WARN']] بيدّيك نص. الـ objects بتدّيك [[Group-Object]] و [[Sort-Object Time]] و [[Export-Csv]]. ودي بالظبط فكرة أمر [[history]] في المشروع الكبير.

**الغلطة الشائعة:** تحط [[$Matches]] بره الـ [[if]]. لو السطر مطابقش، [[$Matches]] بيفضل فيه نتيجة **السطر اللي قبله**، فتطلع objects مكررة غلط.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
PS> .\pc.ps1 restart -In 10 -WhatIf -Verbose
What if: Performing the operation "schedule" on target "restart at 16:52:46".
VERBOSE: 2026-12-23 16:42:46 [INFO] WhatIf: restart at 16:52:46

PS> Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log"
2026-12-23 16:42:46 [INFO] WhatIf: off at 18:12:46
2026-12-23 16:42:46 [INFO] WhatIf: restart at 16:52:46
2026-12-23 16:42:46 [WARN] مفيش معاد متجدول
~~~

**ليه مفيد إن المعاينة نفسها تتسجّل؟** لأن اللوج بيبقى سجل **لكل حاجة الأداة عملتها أو كانت هتعملها**. لما تيجي بعد أسبوع تسأل «أنا جرّبت ده قبل كده؟» الرد في الملف.

ولاحظ إن [[-Verbose]] طبّعت نفس السطر على الشاشة. ده [[Write-Verbose]] جوه [[Write-Log]]: سطر واحد بيروح لمكانين.

والسطر التالت ([[WARN]]) من [[cancel]] اللي شغّلناه قبل كده. المستوى بيخليك تفلتر:

~~~powershell
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" | Select-String 'ERROR|WARN'
~~~`,
          deep: {
            why: R`**اللوج:** الأداة دي هتشتغل وانت مش قدام الشاشة (مجدولة بالليل مثلًا). من غير لوج، لما حاجة تغلط مش هتعرف حصل إيه.

**التأكيد:** [[-WhatIf]] للمطوّر، والتأكيد لليوزر. حد ممكن يكتب [[.\pc.ps1 off]] وهو قاصد [[status]].

**الـ exit code:** عشان [[.\pc.ps1 off -Force && Write-Host "اتجدول"]] تشتغل صح، ولتعرف من Task Scheduler نجح ولا لأ.`,
            how: R`**[[ShouldProcess]] مقابل [[ShouldContinue]]:**

| | [[ShouldProcess]] | [[ShouldContinue]] |
|---|---|---|
| بيتحكم فيها | [[-WhatIf]] و [[-Confirm]] و [[$ConfirmPreference]] | انت بس |
| بتطبع | [[What if: ...]] | سؤالك انت |
| بتتجاوزها بـ | [[-Confirm:$false]] | [[-Force]] (انت بتكتبها) |
| المعتاد | قبل أي تغيير | للخطر الزيادة بس |

وترتيبهم: [[ShouldProcess]] الأول (عشان [[-WhatIf]] تمنع حتى السؤال)، وبعدها [[ShouldContinue]].

**[[-Force]] بتتكتب كده:**

~~~powershell
param(
    [switch]$Force
)
...
if (-not $Force -and -not $PSCmdlet.ShouldContinue($q, $c)) { return 1 }
~~~

[[-and]] بتعمل short-circuit: لو [[$Force]] موجودة، [[ShouldContinue]] **متتنفذش أصلًا**. وده مهم لأنها بترمي error في جلسة غير تفاعلية (زي Task Scheduler).

**[[-f]] في بناء سطر اللوج:**

~~~powershell
$line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level, $Text
~~~

بيطلّع: [[2026-12-23 16:42:46 [INFO] WhatIf: off at 18:12:46]]. التاريخ بالصيغة دي بيترتب صح بالترتيب الأبجدي، وده بيخلي [[Sort-Object]] على اللوج شغال.

**مستويات اللوج:** [[INFO]] و [[WARN]] و [[ERROR]] اتفاق شائع. الفايدة إنك تفلتر: [[Select-String 'ERROR']].

**[[Add-Content]] مقابل [[Set-Content]]:** [[Add]] بتضيف في الآخر، و [[Set]] بتمسح وتكتب من الأول. للوج دايمًا [[Add-Content]].

**الـ exit codes المتفق عليها:**

| الكود | معناه |
|---|---|
| [[0]] | نجح: العملية اتعملت (والمعاينة بتتحسب نجاح) |
| [[1]] | فشل عام / اليوزر رفض |
| [[2]] | فشل في عملية خارجية |

ومهم: [[exit]] في سكربت PowerShell بتقفل **الجلسة كلها** لو شغّلته بـ [[.]] (dot-sourcing)، فاستخدم [[.\script.ps1]] عادي.

**الفخ: الدالة بترجّع كل حاجة.**

~~~powershell
function Test-Me {
    New-Item -ItemType Directory "x"
    return 0
}
~~~

دي بترجّع **اتنين**: الـ object بتاع الفولدر، والصفر. الحل [[| Out-Null]] أو [[$null = ...]].`,
            when: "اللوج في أي أداة هتشتغل لوحدها. التأكيد في أي حاجة مش قابلة للرجوع. الـ exit code في أي سكربت حد تاني هيناديه.",
            mistakes: R`تكتب اللوج من غير [[-WhatIf:$false]]، فلا بيتسجّل في المعاينة ولا الشاشة تفضل نضيفة.

وتنسى [[-Force]]، فالأداة تعلّق في Task Scheduler مستنية رد مش جاي.

وتستخدم [[Set-Content]] للوج، فكل تشغيل يمسح اللي قبله.

وتسيب [[New-Item]] من غير [[Out-Null]] جوه دالة بترجّع رقم، فالرقم يرجع ومعاه زبالة.

وتكتب [[Write-Error]] قبل [[return 2]] في سكربت فيه [[$ErrorActionPreference = 'Stop']]، فالسكربت يقف عند الـ error ويخرج بـ [[1]] بدل [[2]]. حط [[-ErrorAction Continue]] على السطر ده.`
          },
          teach: R`## الفكرة

تلات إضافات بتحوّل السكربت لأداة: **لوج** و **تأكيد** و **exit code**.

كل الناتج اتشغّل فعلًا على ويندوز 11 / PowerShell 7.7، والجهاز معملش قفل ولا ريستارت.

---

## ١. [[Write-Log]]: دالة سطر واحد بتروح لمكانين

~~~powershell
function Write-Log {
    param([string]$Text, [string]$Level = 'INFO')
    $dir = Split-Path -Parent $LogPath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Level, $Text
    Add-Content -Path $LogPath -Value $line -Encoding utf8 -WhatIf:$false -Confirm:$false
    Write-Verbose $line
}
~~~

### سطر سطر

**[[param([string]$Text, [string]$Level = 'INFO')]]**

الدوال بتاخد [[param]] زي السكربت. [[$Level]] افتراضيها [[INFO]]، فأغلب النداءات بتبقى [[Write-Log "حصل كذا"]].

**[[$dir = Split-Path -Parent $LogPath]]**

[[Split-Path -Parent]] بتاخد الفولدر من مسار ملف:

~~~text
C:\Users\you\AppData\Local\pc-tool\pc.log
└──────────── -Parent ──────────────┘
~~~

**[[if (-not (Test-Path $dir)) { New-Item ... }]]**

اعمل الفولدر لو مش موجود. [[-Force]] عشان ميزعقش لو موجود، و [[| Out-Null]] عشان ميطبعش الـ object.

**[[-WhatIf:$false -Confirm:$false]]** عشان اللوج يشتغل حتى في المعاينة، ومن غير ما [[-Confirm]] تسأل اليوزر على فولدر اللوج (التفصيلة دي في الخطوة اللي فاتت).

**[[$line = '{0} [{1}] {2}' -f ...]]**

~~~text شكل السطر
2026-12-23 16:42:46 [INFO] WhatIf: off at 18:12:46
└── {0} التاريخ ──┘ └{1}┘ └──── {2} الرسالة ────┘
~~~

التاريخ بصيغة [[yyyy-MM-dd HH:mm:ss]]: بيترتب صح أبجديًا، فـ [[Sort-Object]] على اللوج شغال.

**[[Add-Content]] مش [[Set-Content]]**

| | بتعمل إيه |
|---|---|
| [[Add-Content]] | تضيف في الآخر |
| [[Set-Content]] | تمسح الملف وتكتب من الأول |

للوج دايمًا [[Add-Content]].

**[[Write-Verbose $line]]**

نفس السطر بيظهر على الشاشة **بس لو** شغّلت بـ [[-Verbose]]. سطر واحد، مكانين.

---

## ٢. التأكيد: [[ShouldContinue]]

~~~powershell
if (-not $PSCmdlet.ShouldProcess($target, 'schedule')) {
    Write-Log "WhatIf: $target"
    return 0
}
if (-not $Force -and -not $PSCmdlet.ShouldContinue("هيتعمل $target. أكمل؟", 'تأكيد')) {
    Write-Log 'اليوزر رفض' 'WARN'
    Write-Host 'اتلغى' -ForegroundColor Yellow
    return 1
}
~~~

### بوابتين بالترتيب

~~~text
١. ShouldProcess   →  فيه -WhatIf؟  →  سجّل واخرج بـ 0
٢. ShouldContinue  →  اليوزر وافق؟  →  لأ: سجّل واخرج بـ 1
٣. نفّذ
~~~

**ليه [[ShouldProcess]] الأول؟** عشان [[-WhatIf]] تمنع حتى **السؤال**. المعاينة مينفعش تسأل.

### الفرق بينهم

| | [[ShouldProcess]] | [[ShouldContinue]] |
|---|---|---|
| مين بيتحكم فيها | [[-WhatIf]] و [[-Confirm]] | انت |
| النص | PowerShell بيبنيه | انت بتكتبه |
| تتجاوزها بـ | [[-Confirm:$false]] | [[-Force]] |

### ليه [[-not $Force -and ...]]؟

[[-and]] بتعمل **short-circuit**: لو [[$Force]] موجودة، [[-not $Force]] تبقى [[False]]، والطرف التاني **مبيتنفذش أصلًا**.

ودي مش تحسين، دي ضرورة: [[ShouldContinue]] بترمي error في جلسة غير تفاعلية. جرّبناها:

~~~text الناتج (PowerShell 7.7 في جلسة pwsh -NonInteractive من غير -Force، اتشغّل فعلًا)
pc.ps1: Exception calling "ShouldContinue" with "2" argument(s): "PowerShell is in NonInteractive mode. Read and Prompt functionality is not available."
~~~

و 5.1 بتقول نفس الجملة بس أولها [[Windows PowerShell is in NonInteractive mode]].

فلما تجدول الأداة في Task Scheduler، **لازم** [[-Force]].

---

## ٣. الـ exit codes

~~~powershell
shutdown.exe $flag /t $seconds /c $Message
$code = $LASTEXITCODE
if ($code -ne 0) {
    Write-Log "shutdown فشل بالكود $code" 'ERROR'
    Write-Error "shutdown.exe رجّع $code" -ErrorAction Continue
    return 2
}
~~~

### ليه [[-ErrorAction Continue]] على [[Write-Error]]؟

السكربت فيه [[$ErrorActionPreference = 'Stop']] فوق خالص (من خطوة [[cancel]]). ومع [[Stop]]، [[Write-Error]] **بيوقف السكربت كله** في مكانه، فـ [[return 2]] اللي بعده مبيتنفذش أصلًا.

جرّبناها في 5.1 و 7 بسكربت صغير بيعمل نفس الحكاية، وبرنامج بيفشل بدل [[shutdown.exe]]:

| السطر | الـ exit code اللي طلع |
|---|---|
| [[Write-Error "..."]] لوحده | [[1]]، نفس رقم «اليوزر رفض»، فالفرق ضاع |
| [[Write-Error "..." -ErrorAction Continue]] | [[2]] زي ما عايزين |

[[-ErrorAction Continue]] بتغيّر السلوك للسطر ده بس: اطبع الـ error الأحمر وكمّل. فـ [[Write-Log]] و [[return 2]] بيتنفذوا، والقاعدة [[Stop]] فاضلة شغالة على باقي السكربت.

### الاتفاق اللي مشينا عليه

| الكود | معناه | مين بيرجّعه |
|---|---|---|
| [[0]] | تمام (أو معاينة) | النجاح، و [[-WhatIf]] |
| [[1]] | اليوزر رفض | [[ShouldContinue]] رجعت [[False]] |
| [[2]] | عملية خارجية فشلت | [[shutdown.exe]] رجّع حاجة غير صفر |

### وفي آخر الملف

~~~powershell
switch ($Action) {
    'off'     { exit (Invoke-Schedule -Kind 'off') }
    'restart' { exit (Invoke-Schedule -Kind 'restart') }
    'cancel'  { exit (Invoke-Cancel) }
    'status'  { exit (Show-Status) }
}
~~~

[[exit]] بتخرج من السكربت بالرقم ده، والرقم بيوصل لـ [[$LASTEXITCODE]] بتاع اللي ناداه.

### الفايدة

~~~powershell
.\pc.ps1 off -In 30 -Force && Write-Host "اتجدول"
~~~

[[&&]] بتشتغل بس لو الكود صفر. من غير exit codes، مفيش طريقة تعرف.

---

## ٤. الفخ: الدالة بترجّع كل حاجة

في PowerShell، **أي حاجة الدالة بتطبعها بتبقى جزء من اللي بترجّعه**، مش بس اللي بعد [[return]].

~~~powershell
function Test-Me {
    New-Item -ItemType Directory "x"
    return 0
}
$r = Test-Me
$r.Count
~~~

~~~text الناتج (اتشغّل فعلًا)
2
~~~

رجعت **اتنين**: الـ object بتاع الفولدر، وبعده الصفر.

### الحل

~~~powershell
New-Item -ItemType Directory "x" | Out-Null
# أو
$null = New-Item -ItemType Directory "x"
~~~

عشان كده في [[Write-Log]] و [[Save-State]] كل [[New-Item]] عليها [[| Out-Null]].

> [[Write-Host]] **استثناء**: بتكتب على الشاشة مباشرة ومبتدخلش في الناتج. عشان كده استخدمناها للرسايل.

---

## ٥. نشغّل الكل

~~~powershell
.\pc.ps1 restart -In 10 -WhatIf -Verbose
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "schedule" on target "restart at 16:52:46".
VERBOSE: 2026-12-23 16:42:46 [INFO] WhatIf: restart at 16:52:46
~~~

سطرين: المعاينة من [[ShouldProcess]]، واللوج من [[Write-Verbose]].

### واللوج نفسه

~~~powershell
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log"
~~~

~~~text الناتج (اتشغّل فعلًا)
2026-12-23 16:42:46 [INFO] WhatIf: off at 18:12:46
2026-12-23 16:42:46 [INFO] WhatIf: restart at 16:52:46
2026-12-23 16:42:46 [WARN] مفيش معاد متجدول
~~~

**تلات أسطر من تلات تشغيلات.** وكل سطر فيه الوقت والمستوى والتفصيلة.

### تفلتر فيه

~~~powershell
Get-Content "$env:LOCALAPPDATA\pc-tool\pc.log" | Select-String 'ERROR|WARN'
~~~

~~~text الناتج (اتشغّل فعلًا)
2026-12-23 16:42:46 [WARN] مفيش معاد متجدول
~~~

دي فايدة المستويات: تقدر تجيب المشاكل بس.

---

## الخلاصة

- [[Write-Log]] بتكتب في ملف و [[Write-Verbose]] جواها بتوديها الشاشة كمان لو [[-Verbose]].
- [[Add-Content]] للوج، مش [[Set-Content]].
- التاريخ [[yyyy-MM-dd HH:mm:ss]] بيترتب صح أبجديًا.
- [[ShouldProcess]] الأول (للمعاينة)، وبعدها [[ShouldContinue]] (للتأكيد).
- [[-Force]] **ضرورية** مش رفاهية: [[ShouldContinue]] بترمي error في الجلسات غير التفاعلية.
- [[-and]] بتعمل short-circuit، وده اللي بيخلي [[-not $Force -and ...]] آمنة.
- exit codes: [[0]] نجاح، [[1]] رفض، [[2]] فشل خارجي. وبتخلي [[&&]] تشتغل.
- أي حاجة الدالة تطبعها بترجع معاها. [[| Out-Null]] على اللي مش عايزه.`,
          lines: [
            R`دالة صغيرة كل الأداة بتكتب منها في ملف اللوج. وجودها في مكان واحد بيخلي شكل السطر ثابت، ولو حبيت تغيّر المكان أو الشكل بتعدّل هنا بس.`,
            R`بتاخد نص الرسالة ومستواها. [[$Level]] افتراضيه [[INFO]]، فالنداء العادي [[Write-Log "..."]] قصير، والتحذير والخطأ بيتكتبوا تاني argument زي [[Write-Log '...' 'WARN']].`,
            R`[[Split-Path -Parent]] بتشيل اسم الملف من آخر المسار وترجّع الفولدر بس، فـ [[...\pc-tool\pc.log]] تبقى [[...\pc-tool]]. محتاجينه عشان نتأكد إن الفولدر موجود قبل ما نكتب.`,
            R`لو الفولدر مش موجود (أول تشغيل) [[New-Item -ItemType Directory]] بيعمله، و [[-Force]] بتعمل أي فولدر ناقص في السكة. [[-WhatIf:$false]] لازمة لأن السكربت لو اشتغل بـ [[-WhatIf]] الإعداد ده بيتورّث لكل cmdlet جواه، فالفولدر مكانش هيتعمل. و [[-Confirm:$false]] لنفس السبب مع [[-Confirm]]: من غيرها اليوزر بيتسأل «Create Directory؟» بعد ما رد على القفل. و [[Out-Null]] بترمي الـ object اللي [[New-Item]] بيرجّعه عشان ميتلزقش في ناتج الدالة.`,
            R`بيركّب السطر بـ [[-f]]: الوقت، وبعده المستوى بين قوسين مربعين، وبعده الرسالة. صيغة [[yyyy-MM-dd HH:mm:ss]] لما تترتب كنص بتطلع بنفس الترتيب الزمني، و [[HH]] الكابيتال يعني ٢٤ ساعة من غير AM/PM.`,
            R`[[Add-Content]] بيضيف السطر في آخر الملف وبيعمل الملف لو مش موجود، عكس [[Set-Content]] اللي بيكتب فوق كل اللي فيه. [[-Encoding utf8]] عشان العربي، و [[-WhatIf:$false]] عشان حتى المعاينة تتسجّل، و [[-Confirm:$false]] عشان [[-Confirm]] متسألش على كل سطر لوج.`,
            R`نفس السطر بيظهر على الشاشة بالأصفر وقبله [[VERBOSE:]]، بس لو السكربت اشتغل بـ [[-Verbose]]. من غيرها بيتجاهل بهدوء، فاليوزر العادي مبيشوفش زحمة.`,
            R`قفلة [[Write-Log]].`,
            R`البوابة الأولى: مع [[-WhatIf]] بتطبع سطر [[What if]] وترجّع [[False]]، فبندخل الشرط. لازم تيجي قبل [[ShouldContinue]] عشان المعاينة متسألش اليوزر سؤال ملوش لازمة.`,
            R`بنسجّل إنها كانت معاينة ومعاها الهدف. لما ترجع للوج بعد أسبوع هتعرف إنك جرّبت ده قبل كده، وإن مفيش قفل حصل فعلًا.`,
            R`بنرجّع صفر لأن المعاينة عملت اللي اتطلب منها. الرقم ده بيوصل لـ [[exit]] في آخر السكربت، فأي [[&&]] بعده هتكمّل عادي.`,
            R`قفلة بوابة المعاينة.`,
            R`البوابة التانية: [[ShouldContinue]] بتسأل اليوزر سؤالك انت وترجّع رده [[True]] أو [[False]]. [[-and]] بتعمل short-circuit: لو [[-Force]] مكتوبة، [[-not $Force]] بقت [[False]] والسؤال مبيتسألش أصلًا، وده ضروري لأن [[ShouldContinue]] بترمي error في جلسة مش تفاعلية زي Task Scheduler.`,
            R`بنسجّل الرفض بمستوى [[WARN]]، عشان تقدر تفلتر بعدين بـ [[Select-String 'WARN']] وتشوف كام مرة اتراجعت.`,
            R`ونقول لليوزر بالأصفر إن مفيش حاجة اتعملت. أصفر مش أحمر لأن ده اختياره، مش عطل.`,
            R`كود [[1]] معناه «اليوزر رفض». مختلف عن صفر عشان سكربت تاني ميفتكرش إن القفل اتجدول، ومختلف عن [[2]] لأن ده مش عطل تقني.`,
            R`قفلة بوابة التأكيد.`,
            R`بعد ما البوابتين عدّوا، ده التنفيذ الحقيقي: [[$flag]] فيها [[/s]] أو [[/r]]، و [[/t]] المهلة بالثواني، و [[/c]] الرسالة اللي هتظهر.`,
            R`بنخزّن كود خروج [[shutdown.exe]] فورًا قبل ما أي برنامج تاني يكتب فوقه. [[shutdown]] مبيرميش exception لما يفشل، والرقم ده هو الدليل الوحيد.`,
            R`[[-ne]] = لا يساوي. أي رقم غير صفر يبقى فشل، زي [[1190]] لو فيه معاد متجدول أصلًا أو [[5]] لو الصلاحيات ناقصة.`,
            R`بنسجّل الفشل بمستوى [[ERROR]] ومعاه الكود، عشان لو حصل بالليل في مهمة مجدولة الرقم يكون مستنيك في اللوج.`,
            R`وبنبلّغ اللي قدام الشاشة بـ error أحمر فيه الرقم. [[-ErrorAction Continue]] هنا ضرورية: السكربت فيه [[$ErrorActionPreference = 'Stop']] فوق (من خطوة [[cancel]])، ومن غيرها [[Write-Error]] كان هيوقف السكربت في مكانه، فـ [[return 2]] مبيتنفذش والكود بيطلع [[1]] زي «اليوزر رفض». معاها بيطبع الأحمر ويكمّل للسطر اللي بعده (جرّبناها في 5.1 و 7).`,
            R`بنرجّع [[2]] = «فشل في البرنامج الخارجي»، مختلف عن رفض اليوزر، فسكربت تاني أو Task Scheduler يعرف يفرّق بينهم.`,
            R`قفلة شرط الفشل.`
          ]
        },

        {
          cmd: "مشروع ١ — ناديه من أي مكان",
          pre: ["ps/مشروع ١ — التأكيد واللوج", "ps/$PROFILE", "ps/splatting"],
          ref: [
            { t: "Microsoft Learn: about_Profiles", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_profiles" },
            { t: "Microsoft Learn: about_Splatting", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_splatting" },
            { t: "Microsoft Learn: about_Environment_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables" },
            { t: "Microsoft Learn: about_Command_Precedence", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_precedence" },
          ],
          title: "خلي الأداة أمر بتكتبه، مش ملف بتدوّر عليه",
          learn: R`تخلي الأداة أمر بتكتبه من أي فولدر، مش ملف بتدوّر على مساره.`,
          out: R`تكتب [[pc off -In 30]] من أي مكان.`,
          use: {
            prog: R`[[$PROFILE]] هو الـ dotfile بتاع PowerShell، و [[@args]] بتمرّر كل اللي اتكتب زي ما هو.`,
            work: R`الأداة اللي محتاجة مسار كامل عشان تشتغل مش هتتستخدم. اللي بتتكتب باسمها بتتستخدم كل يوم.`,
          },
          desc: R`الأداة خلصت، بس لسه محتاج تكون واقف في فولدرها وتكتب [[.\pc.ps1]]. الخطوة دي بتخليها **كلمة** تكتبها من أي مكان، زي [[git]].

**الطريقة الأسهل: دالة في [[$PROFILE]].** الـ profile ملف بيتنفّذ أول ما تفتح PowerShell. تحط فيه:

[[function pc { & "$HOME\tools\pc.ps1" @args }]]

و [[@args]] بتمرّر **كل** اللي كتبته بعد [[pc]] للسكربت زي ما هو، فـ [[pc off -In 30 -WhatIf]] بتشتغل.

**الطريقة التانية: حط الفولدر في [[PATH]].** ساعتها تكتب [[pc.ps1]] (بالامتداد) من أي مكان. أنضف لو عندك كذا أداة.

**والتالتة: جدوله.** [[Register-ScheduledTask]] بيخلي ويندوز يشغّله لوحده. وهنا [[-Force]] بتبقى **ضرورية** لأن مفيش حد قدام الشاشة يرد على التأكيد.

وملاحظة مهمة في النداء: [[& "المسار"]] بالـ ampersand. من غيرها، PowerShell بيعتبر النص اللي فيه مسافات **نص** مش أمر.

ومكان [[$PROFILE]] بيختلف: اطبعه بنفسك. عندي طلع في فولدر [[OneDrive\Documents\PowerShell\]] لأن ويندوز بيزامن Documents.`,
          example: R`$PROFILE
Test-Path $PROFILE
New-Item -ItemType File -Path $PROFILE -Force
Add-Content $PROFILE 'function pc { & "$HOME\tools\pc.ps1" @args }'
. $PROFILE`,
          flag: "script",
          try: R`اطبع [[$PROFILE]] و [[$PROFILE.CurrentUserAllHosts]] وشوف الفرق. وبعدين عرّف الدالة في الجلسة الحالية بس (من غير ما تعدّل أي ملف) وجرّبها من فولدر تاني.`,
          practice: [
            { lvl: 'سريع', t: R`عرّف [[function pc { & "$HOME\tools\pc.ps1" @args }]] في الجلسة دي بس، وبعدين [[Set-Location C:\]] و [[pc status]].`, done: R`[[pc status]] بيشتغل من [[C:\]]، و [[Get-Command pc]] بيقول [[CommandType]] بتاعه [[Function]].`, sol: R`~~~powershell
function pc { & "$HOME\tools\pc.ps1" @args }
Set-Location C:\
pc status
Get-Command pc | Select-Object CommandType, Name
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا، والسكربت في فولدر tools في المعمل)
مفيش معاد متجدول

CommandType : Function
Name        : pc
~~~

**ليه كده:** الدالة اتعرّفت في الجلسة، والدوال بتتلاقي من أي فولدر. جواها [[&]] بتشغّل السكربت بمساره الكامل، فمش فارق انت واقف فين.

**[[Function]] مش [[ExternalScript]]:** [[pc]] اسم دالة بتنادي السكربت. لما تقفل الجلسة الدالة بتروح، وعشان كده مكانها الطبيعي في [[$PROFILE]].

**الغلطة الشائعة:** تنسى إن [[$HOME]] بيتحسب **وقت النداء** مش وقت التعريف. ده كويس هنا، بس لو حطيت الدالة في profile مشترك بين يوزرز، كل واحد هيدوّر في فولدره هو.` },
            { lvl: 'تطبيق', t: R`من الدالة: [[pc off -In 30 -WhatIf]].`, done: R`سطر [[What if]] بيطلع والوقت بعد ٣٠ دقيقة: [[@args]] وصّلت [[-In]] و [[-WhatIf]] للسكربت كـ parameters مش كنص، في 7 و 5.1.`, sol: R`~~~powershell
pc off -In 30 -WhatIf
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، الساعة كانت 16:42:41)
What if: Performing the operation "schedule" on target "off at 17:12:41".
~~~

**ليه كده:** [[@args]] بيفرد كل اللي اتكتب بعد [[pc]] كـ arguments منفصلة: [[off]] و [[-In]] و [[30]] و [[-WhatIf]]، والسكربت بيربطهم كأنك كتبتهم له على طول. فـ [[-WhatIf]] وصلت كـ switch حقيقي مش كنص.

**وجرّبنا الغلطة نفسها:** [[$args]] من غير [[@]]:

~~~powershell
function pc2 { & "$HOME\tools\pc.ps1" $args }
pc2 off -In 30 -WhatIf
~~~

~~~text الناتج (PowerShell 7.7)
pc.ps1: Cannot process argument transformation on parameter 'Action'. Cannot convert value to type System.String.
~~~

القايمة كلها ([[off -In 30 -WhatIf]]) وصلت كقيمة **واحدة** لأول parameter ([[$Action]])، و PowerShell مش عارف يحوّل قايمة لنص واحد. 5.1 بتقول نفس الجملة.` },
            { lvl: 'تحدي', t: R`الطريقة التانية: زوّد [[$HOME\tools]] لـ [[$env:PATH]] في الجلسة دي بس ([[$env:PATH += ";$HOME\tools"]])، وشغّل [[pc.ps1 status]] من أي فولدر.`, done: R`[[Get-Command pc.ps1]] بيقول [[ExternalScript]] ومعاه المسار الكامل. وبعد ما تقفل النافذة وتفتح واحدة جديدة [[pc.ps1]] مبقاش معروف، لأن التعديل كان للجلسة بس.`, sol: R`~~~powershell
$env:PATH += ";$HOME\tools"
Set-Location C:\
pc.ps1 status
Get-Command pc.ps1 | Select-Object CommandType, Name, Source | Format-List
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
مفيش معاد متجدول

CommandType : ExternalScript
Name        : pc.ps1
Source      : C:\Users\student\lab\tools\pc.ps1
~~~

**ليه كده:** PowerShell بيدوّر على الأوامر في كل فولدر في [[$env:PATH]] بالترتيب، فلما زودنا [[tools]]، [[pc.ps1]] بقى يتلاقي من غير [[.\]]. و [[Source]] بيقولك لقاه فين بالظبط، ودي أسرع طريقة تعرف بيها لو فيه نسختين.

**وبعد ما تقفل النافذة؟** التعديل كان في الـ process ده بس. جرّبنا الحالتين:

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
--- process ابن من نفس الجلسة
ExternalScript
--- process بالـ PATH الأصلي بتاع اليوزر والجهاز
Get-Command: The term 'pc.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

**الفخ اللي في السطرين دول:** أي برنامج **بتفتحه من الجلسة دي** (زي [[pwsh]] جوه [[pwsh]]) بيورث الـ PATH المعدّل، فهيلاقي [[pc.ps1]] وانت تفتكر إن التعديل بقى دائم. النافذة الجديدة من قايمة Start بتبدأ من الـ PATH المتخزّن (Machine + User)، ومفيهوش [[tools]]. عشان تجرّب صح، افتح نافذة جديدة من Start مش من الترمنال.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7 على ويندوز 11)
PS> $PROFILE
C:\Users\student\OneDrive\Documents\PowerShell\Microsoft.PowerShell_profile.ps1

PS> Test-Path $PROFILE
False

PS> $PROFILE.CurrentUserAllHosts
C:\Users\student\OneDrive\Documents\PowerShell\profile.ps1
~~~

| المتغير | بيتنفّذ فين |
|---|---|
| [[$PROFILE]] | في الترمنال العادي بس |
| [[$PROFILE.CurrentUserAllHosts]] | في الترمنال **و** في VS Code و ISE |

[[Test-Path]] طلعت [[False]] يعني الملف لسه مش موجود، وده طبيعي على جهاز جديد. [[New-Item -Force]] بتعمله مع الفولدرات اللي ناقصة.

**والتجربة في الجلسة الحالية من غير ما تلمس أي ملف:**

~~~powershell
function pc { & "C:\path\to\pc.ps1" @args }
Set-Location C:\
pc status
pc off -In 30 -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
مفيش معاد متجدول
What if: Performing the operation "schedule" on target "off at 17:12:41".
~~~

**اشتغلت من [[C:\]]**، يعني مش محتاج تبقى في فولدر السكربت.`,
          deep: {
            why: R`أداة بتكتب مسارها كل مرة = أداة مش هتستخدمها. الفرق بين [[pc off -In 30]] و [[& "C:\Users\me\tools\pc.ps1" off -In 30]] هو الفرق بين حاجة بتدخل في عادتك وحاجة بتنساها.`,
            how: R`**[[$PROFILE]] أربع ملفات مش واحد:**

| المتغير | لمين |
|---|---|
| [[$PROFILE]] | اليوزر ده، الترمنال ده |
| [[$PROFILE.CurrentUserAllHosts]] | اليوزر ده، كل الواجهات (VS Code كمان) |
| [[$PROFILE.AllUsersCurrentHost]] | كل اليوزرز (محتاج أدمن) |
| [[$PROFILE.AllUsersAllHosts]] | كل اليوزرز وكل الواجهات (أدمن) |

و PowerShell 7 و 5.1 ليهم ملفات **مختلفة** ([[Documents\PowerShell\]] مقابل [[Documents\WindowsPowerShell\]]).

**[[@args]]:**

~~~powershell
function pc { & "$HOME\tools\pc.ps1" @args }
~~~

[[$args]] قايمة بكل اللي اتكتب بعد اسم الدالة. و [[@]] قدامها (اسمها splatting) بتفردها كـ arguments منفصلة بدل ما تبعتها كقايمة واحدة.

| تكتب | بيوصل للسكربت |
|---|---|
| [[& $p $args]] | قيمة واحدة (قايمة) |
| [[& $p @args]] | كل كلمة كـ argument منفصل، زي ما اتكتبت بالظبط |

**[[&]] (call operator):** لما يبقى الأمر في متغير أو نص فيه مسافات، لازم [[&]] قبله. من غيرها PowerShell بيطبع النص.

**[[. $PROFILE]] (نقطة ومسافة):** بتنفّذ الملف **في الجلسة الحالية** بدل جلسة جديدة، فالدوال اللي جواه تفضل موجودة. من غير النقطة، الدالة هتتعرّف وتموت على طول.

**طريقة الـ PATH:**

~~~powershell
$tools = "$HOME\tools"
[Environment]::SetEnvironmentVariable(
    'Path',
    [Environment]::GetEnvironmentVariable('Path', 'User') + ";$tools",
    'User'
)
~~~

بتعدّل PATH بتاع اليوزر بشكل دائم. محتاج ترمنال جديد بعدها. (متشغلهاش من غير ما تبص على [[$env:Path]] الأول.)

**الجدولة:**

~~~powershell
$action  = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\tools\pc.ps1" off -In 0 -Force'
$trigger = New-ScheduledTaskTrigger -Daily -At 2am
Register-ScheduledTask -TaskName 'NightShutdown' -Action $action -Trigger $trigger
~~~

| الحتة | ليه |
|---|---|
| [[-NoProfile]] | أسرع، وميتأثرش بتعديلاتك في الـ profile |
| [[-File]] | شغّل ملف (مش [[-Command]]) |
| [[-Force]] | **ضرورية**: مفيش حد يرد على التأكيد |
| [[-In 0]] | حالًا، لأن الـ trigger هو اللي بيحدد الوقت |

(درس «Register-ScheduledTask» فيه التفاصيل.)`,
            when: "أي أداة هتستخدمها أكتر من مرة في الأسبوع.",
            mistakes: R`تحط [[$args]] بدل [[@args]]، فكل اللي كتبته يوصل كقيمة واحدة.

وتعدّل [[$PROFILE]] بتاع PowerShell 7 وتتوقعه يشتغل في 5.1. ملفين مختلفين.

وتنسى [[-Force]] في المهمة المجدولة، فالمهمة تعلّق مستنية رد.

وتكتب [["$HOME\tools\pc.ps1"]] من غير [[&]] قدامها، فالنص يتطبع ومحصلش حاجة.`
          },
          teach: R`## الفكرة

الأداة شغالة بس لسه بتكتب مسارها. هنخليها كلمة واحدة من أي مكان.

كل الناتج من ويندوز 11 / PowerShell 7.7.

---

## ١. فين الـ profile بتاعي؟

~~~powershell
$PROFILE
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\Users\student\OneDrive\Documents\PowerShell\Microsoft.PowerShell_profile.ps1
~~~

### نقرا المسار

| الحتة | معناها |
|---|---|
| [[C:\Users\اسمك]] | فولدر اليوزر بتاعك، نفس [[$HOME]] |
| [[OneDrive\Documents]] | Documents متزامن مع OneDrive على الجهاز ده |
| [[PowerShell]] | يعني PowerShell 7 (الـ 5.1 بيستخدم [[WindowsPowerShell]]) |
| [[Microsoft.PowerShell_profile.ps1]] | ملف الترمنال العادي |

**المسار عندك هيبقى مختلف.** اطبعه، متنسخش بتاعي.

~~~powershell
Test-Path $PROFILE
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

لسه مش موجود، وده الوضع الطبيعي على جهاز جديد.

---

## ٢. [[$PROFILE]] فعلًا أربع ملفات

~~~powershell
$PROFILE.CurrentUserAllHosts
~~~

~~~text الناتج (اتشغّل فعلًا)
C:\Users\student\OneDrive\Documents\PowerShell\profile.ps1
~~~

| المتغير | بيتنفّذ فين |
|---|---|
| [[$PROFILE]] | الترمنال العادي بس |
| [[$PROFILE.CurrentUserAllHosts]] | الترمنال **و** VS Code **و** ISE |
| [[$PROFILE.AllUsersCurrentHost]] | كل اليوزرز (أدمن) |
| [[$PROFILE.AllUsersAllHosts]] | كل اليوزرز وكل الواجهات (أدمن) |

لأدواتك الشخصية، [[CurrentUserAllHosts]] أحسن: هتلاقي [[pc]] شغالة في ترمنال VS Code كمان.

---

## ٣. نعمل الملف ونضيف الدالة

~~~powershell
New-Item -ItemType File -Path $PROFILE -Force
~~~

[[-Force]] هنا بتعمل **الفولدرات الناقصة** في الطريق كمان، مش بس الملف.

~~~powershell
Add-Content $PROFILE 'function pc { & "$HOME\tools\pc.ps1" @args }'
~~~

> التنصيص **المفرد** مقصود: عايزين [[$HOME]] و [[@args]] يتكتبوا في الملف **زي ما هم**، ويتفسّروا لما الدالة تتنادى. لو استخدمنا [[" "]]، [[$HOME]] كانت هتتحوّل لمسارك دلوقتي.

### نفك الدالة

~~~powershell
function pc { & "$HOME\tools\pc.ps1" @args }
~~~

| الحتة | معناها |
|---|---|
| [[function pc]] | عرّف أمر اسمه [[pc]] |
| [[{ }]] | جسم الدالة: الكود اللي بيتنفّذ لما تكتب [[pc]] |
| [[&]] | call operator: «شغّل ده كأمر» |
| [["$HOME\tools\pc.ps1"]] | مسار السكربت، وجوه تنصيص مزدوج عشان [[$HOME]] تتبدل وقت النداء |
| [[@args]] | مرّر كل اللي اتكتب بعد [[pc]] |

### ليه [[&]] لازمة؟

من غيرها:

~~~powershell
"$HOME\tools\pc.ps1" off
~~~

PowerShell بيشوف نص، فبيطبعه. [[&]] بتقول «ده أمر، شغّله».

### ليه [[@args]] مش [[$args]]؟

| تكتب | [[pc off -In 30]] بيوصل إزاي |
|---|---|
| [[$args]] | قيمة **واحدة** = قايمة [[@('off','-In','30')]] |
| [[@args]] | تلات arguments منفصلة: [[off]] و [[-In]] و [[30]] |

[[@]] اسمها **splatting**: بتفرد القايمة لعناصر منفصلة. من غيرها السكربت هياخد كل حاجة في [[$Action]] ويزعق.

---

## ٤. نحمّل الـ profile من غير ما نقفل الترمنال

~~~powershell
. $PROFILE
~~~

**نقطة ومسافة وبعدين المسار.** دي اسمها [[dot-sourcing]]: نفّذ الملف **في الجلسة الحالية**.

| تكتب | بيحصل إيه |
|---|---|
| [[& $PROFILE]] | يتنفّذ في نطاق منفصل، والدوال تموت بعده |
| [[. $PROFILE]] | يتنفّذ هنا، والدوال تفضل موجودة |

---

## ٥. نجرّب من فولدر تاني

من غير ما نلمس أي ملف، نعرّف الدالة في الجلسة ونجرّب:

~~~powershell
function pc { & "C:\...\pc.ps1" @args }
Set-Location C:\
pc status
pc off -In 30 -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
مفيش معاد متجدول
What if: Performing the operation "schedule" on target "off at 17:12:41".
~~~

**إحنا في [[C:\]] مش في فولدر السكربت، والأداة اشتغلت.** و [[-WhatIf]] عدّت كمان، يعني [[@args]] مرّرت كل حاجة صح.

---

## ٦. الطريقة التانية: الـ PATH

لو عندك كذا أداة، أنضف تحط الفولدر كله في [[PATH]]:

~~~powershell
$tools = "$HOME\tools"
[Environment]::SetEnvironmentVariable(
    'Path',
    [Environment]::GetEnvironmentVariable('Path', 'User') + ";$tools",
    'User'
)
~~~

| الحتة | معناها |
|---|---|
| [[[Environment]::GetEnvironmentVariable('Path','User')]] | PATH بتاع اليوزر الحالي |
| [[+ ";$tools"]] | ضيف فولدرك بفاصلة منقوطة |
| [[SetEnvironmentVariable(..., 'User')]] | احفظه بشكل دائم لليوزر |

> الأمر ده بيعدّل إعدادات جهازك بشكل دائم، فمشغلتوش هنا. اطبع [[$env:Path]] وشوفه الأول، وافتح ترمنال جديد بعده.

**التجربة الآمنة:** [[$env:PATH += ";$HOME\tools"]] بتعدّل الجلسة دي بس، وده اللي جرّبناه في التمرين التالت. وفيه فخ: أي برنامج **تفتحه من الجلسة دي** (حتى [[pwsh]] جديد) بيورث الـ PATH المعدّل:

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
--- process ابن من نفس الجلسة
ExternalScript
--- process بالـ PATH الأصلي بتاع اليوزر والجهاز
Get-Command: The term 'pc.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

فلو جرّبت من ترمنال فتحته **من** الترمنال ده هتفتكر إن التعديل بقى دائم وهو مش كده. افتح نافذة جديدة من قايمة Start عشان تتأكد.

وبعدها تكتب [[pc.ps1]] (بالامتداد) من أي مكان.

| الطريقة | تكتب | أحسن لـ |
|---|---|---|
| دالة في [[$PROFILE]] | [[pc]] | أداة أو اتنين |
| فولدر في [[PATH]] | [[pc.ps1]] | مجموعة أدوات |

---

## ٧. التالتة: خليه يشتغل لوحده

~~~powershell
$action  = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\tools\pc.ps1" off -In 0 -Force'
$trigger = New-ScheduledTaskTrigger -Daily -At 2am
Register-ScheduledTask -TaskName 'NightShutdown' -Action $action -Trigger $trigger
~~~

| الحتة | ليه |
|---|---|
| [[-NoProfile]] | أسرع، وميتأثرش بأي تعديل في الـ profile |
| [[-File]] | شغّل ملف، مش [[-Command]] |
| [[-In 0]] | حالًا، لأن الـ trigger هو اللي بيحدد الوقت |
| [[-Force]] | **ضرورية جدًا**: من غيرها [[ShouldContinue]] بترمي error ومحدش موجود يرد |

### ليه [[-Force]] ضرورية هنا بالذات؟

جرّبنا الأداة في جلسة غير تفاعلية من غيرها:

~~~text الناتج (اتشغّل فعلًا)
pc.ps1: Exception calling "ShouldContinue" with "2" argument(s): "PowerShell is in NonInteractive mode. Read and Prompt functionality is not available."
~~~

مفيش حد قدام الشاشة يرد على التأكيد، فالمهمة بتفشل. [[-Force]] بتتخطى السؤال.

> [[Register-ScheduledTask]] بيسجّل مهمة في ويندوز، فمشغلتوش هنا. التفاصيل في درس «Register-ScheduledTask».

---

## المشروع خلص: اللي اتعلمناه

| الخطوة | المهارة |
|---|---|
| ١ | صمّم الواجهة قبل الكود، و [[param()]] والقيم الافتراضية |
| ٢ | [[ValidateSet]] و [[ValidateRange]] و [[Position]] و [[switch]] |
| ٣ | قراية exit code من [[.exe]]، وحفظ الحالة في JSON |
| ٤ | [[SupportsShouldProcess]] و [[ShouldProcess]] و [[-WhatIf:$false]] |
| ٥ | اللوج، و [[ShouldContinue]] و [[-Force]]، و exit codes |
| ٦ | [[$PROFILE]] و [[@args]] و [[&]] و dot-sourcing والجدولة |

والأهم من كل ده: **الترتيب**. الواجهة، فالتحقق، فالآمن، فالخطر ومعاه الأمان، فالتسجيل، فالتوزيع. نفس الترتيب هيشتغل في أي أداة تبنيها.

---

## الخلاصة

- [[$PROFILE]] ملف بيتنفّذ أول ما تفتح PowerShell، و [[CurrentUserAllHosts]] بيشتغل في VS Code كمان.
- [[function pc { & "المسار" @args }]] بتحوّل السكربت لكلمة.
- [[&]] لازمة قدام أي مسار فيه مسافات، و [[@args]] (مش [[$args]]) عشان الـ arguments تتمرّر منفصلة.
- [[. $PROFILE]] بنقطة بتحمّل الملف في الجلسة الحالية.
- PowerShell 7 و 5.1 ليهم profiles مختلفة.
- للجدولة: [[-NoProfile]] و [[-File]] و [[-Force]]، والأخيرة ضرورية مش رفاهية.`,
          lines: [
            R`[[$PROFILE]] متغير جاهز فيه مسار ملف الـ profile لليوزر الحالي في النسخة اللي انت فاتحها، وده ملف PowerShell بيشغّله أول ما تفتح أي نافذة. بنطبعه عشان نعرف مكانه: بيختلف من جهاز لجهاز، ولو Documents متزامن مع OneDrive هيبقى جوه OneDrive، و 5.1 ليها ملف تاني خالص.`,
            R`بيرجّع [[True]] لو الملف موجود و [[False]] لو لأ. المتغير بيدّيك المسار حتى لو الملف عمره ما اتعمل، فـ [[False]] على جهاز جديد طبيعي ومعناه إنك هتعمله في السطر الجاي.`,
            R`بيعمل الملف، و [[-Force]] بتعمل الفولدرات الناقصة في المسار كمان. خلي بالك: [[-Force]] على ملف **موجود** بتفضّيه، فشغّل السطر ده بس لو [[Test-Path]] رجّعت [[False]].`,
            R`بيضيف في آخر الـ profile دالة اسمها [[pc]]: بتشغّل السكربت بالـ call operator [[&]] وبتمرّر له كل اللي اتكتب بعدها عن طريق [[@args]]. النص بتنصيص مفرد عشان [[$HOME]] و [[@args]] يتكتبوا في الملف زي ما هما ويتفسروا وقت النداء؛ بتنصيص مزدوج [[$HOME]] كان هيتبدل دلوقتي، وعلامات التنصيص اللي جوه كانت هتقفل النص بدري.`,
            R`النقطة والمسافة (dot-sourcing) بتشغّل الملف جوه الجلسة الحالية، فالدالة [[pc]] تتعرّف على طول من غير ما تقفل الترمنال وتفتحه. من غير النقطة الملف كان هيشتغل في scope لوحده والدالة تختفي أول ما يخلص.`
          ]
        }
      ]
    }
]);
