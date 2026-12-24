// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "شكّل PowerShell بتاعك",
      l: 2,
      n: R`ألوان، و prompt بيوريك الفولدر والـ branch، واقتراحات من أوامرك القديمة، وأيقونات للملفات: الترمنال اللي قاعد قدامه كل يوم يبقى مريح ويديك المعلومة من غير ما تسأل عليها`,
      projects: [
        { lvl: 'صغير', t: R`ألوان الحالة`, what: R`٣ فانكشنز [[Write-Ok]] و [[Write-Fail]] و [[Write-Info]] بتطبع رسالة بلون وعلامة قدامها ([[OK]] و [[FAIL]] و [[..]])، بـ [[$PSStyle]] في 7 وبأكواد [[[char]27]] في 5.1. من درس $PSStyle.`, done: R`السكربت اللي بيستخدمهم بيطلع نفس الشكل في pwsh و powershell، ولو حوّلت الناتج لملف مفيهوش حرف ESC ([[.Contains([char]27)]] بيرجّع False).`, sol: R`**هتشوف إيه:** ٣ أنواع سطور ([[..]] و [[OK]] و [[FAIL]]) ملوّنة على الشاشة في pwsh و powershell، ولو الناتج رايح لملف من غير أي حرف ESC.

~~~powershell status.ps1
# status.ps1: Write-Ok و Write-Fail و Write-Info بلون في 7 و 5.1، ومن غير ألوان لو الناتج رايح لملف
$e = [char]27
$useColor = -not [Console]::IsOutputRedirected -and -not ($PSStyle -and $PSStyle.OutputRendering -eq 'PlainText')
function Get-Paint([int]$code) { if ($useColor) { "$e[$__{code}m" } else { '' } }
function Write-Line([int]$code, [string]$tag, [string]$msg) {
    $reset = if ($useColor) { "$e[0m" } else { '' }
    '{0}{1,-4}{2} {3}' -f (Get-Paint $code), $tag, $reset, $msg
}
function Write-Ok([string]$msg)   { Write-Line 32 'OK' $msg }
function Write-Fail([string]$msg) { Write-Line 31 'FAIL' $msg }
function Write-Info([string]$msg) { Write-Line 36 '..' $msg }
~~~

~~~powershell use-status.ps1
. "$PSScriptRoot\status.ps1"
Write-Info 'checking tools'
Write-Ok 'git found'
Write-Fail 'docker not found'
~~~

~~~text الناتج: pwsh -File .\use-status.ps1 > out.txt; Get-Content out.txt (7.7 و 5.1)
..   checking tools
OK   git found
FAIL docker not found
~~~

و [[(Get-Content out.txt -Raw).Contains([char]27)]] رجّع [[False]] في الاتنين. وعلى الشاشة (لما [[$useColor]] يبقى True) الأكواد بتبقى كده:

~~~text الناتج (5.1، بعد -replace [char]27, 'ESC')
ESC[32mOK  ESC[0m git found
ESC[31mFAILESC[0m docker not found
~~~

**كل حتة مهمة:**
- **أكواد [[[char]27]] في الاتنين بدل [[$PSStyle]]:** ملف واحد من غير [[if]] على النسخة. الأرقام 32 و 31 و 36 نفس اللي [[$PSStyle]] بيستخدمها.
- **[[[Console]::IsOutputRedirected]]:** True لما الناتج رايح لملف أو لبرنامج تاني. ده اللي بيحل مشكلة التمرين التاني في درس [[$PSStyle]] من الأساس: بدل ما تشيل الأكواد بعدين، متحطهاش.
- **[[{1,-4}]]:** الكلمة في ٤ خانات من الشمال، فالرسايل كلها بتبدأ من نفس العمود ([[OK  ]] و [[FAIL]]).
- **ليه [[Write-Line]] بترجّع نص مش [[Write-Host]]:** النص يتحوّل لملف أو يتجمّع في متغير. [[Write-Host]] بيروح للشاشة بس.

**اتشاف في التجربة:** لما حاولت أجبر الألوان ([[$useColor = $true]]) والناتج رايح لبرنامج تاني، 7.7 شال الأكواد برضه ([[OutputRendering = Host]])، و 5.1 سابها. فالسطر التاني في [[$useColor]] بيحترم اختيار اليوزر لو حط [[PlainText]] بنفسه.` },
        { lvl: 'صغير', t: R`الـ prompt بتاعك`, what: R`prompt فيه اسم الفولدر، والـ git branch لو فيه، و [[[admin]]] لو النافذة أدمن، وسهم أخضر أو أحمر حسب آخر أمر، ومحفوظ في [[$PROFILE]]. من درس function prompt.`, done: R`في repo بيبين الـ branch وبره مبيبينش، و [[Get-Item nosuchfile]] بيخلي السهم أحمر والأمر اللي بعده الناجح بيرجّعه أخضر، و [[cmd /c exit 5]] وبعده [[$LASTEXITCODE]] بيطبع 5.`, sol: R`**هتشوف إيه:** اسم الفولدر، و [[(main)]] لو انت في repo، و [[[admin]]] لو النافذة أدمن، وسهم أخضر بعد أمر نجح وأحمر بعد أمر فشل، و [[$LASTEXITCODE]] متبوّظش.

~~~powershell Microsoft.PowerShell_profile.ps1
# prompt.ps1: الفولدر + branch + [admin] + سهم أخضر/أحمر حسب آخر أمر
$global:IsAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
function global:prompt {
    $ok = $?                      # لازم أول سطر: أي أمر جوه الفانكشن هيغيّره
    $code = $global:LASTEXITCODE
    $e = [char]27
    $branch = ''
    if (Get-Command git -ErrorAction SilentlyContinue) {
        $b = git branch --show-current 2>$null
        if ($b) { $branch = " $e[35m($b)$e[0m" }
    }
    $admin = if ($global:IsAdmin) { " $e[31m[admin]$e[0m" } else { '' }
    $arrow = if ($ok) { "$e[32m>$e[0m" } else { "$e[31m>$e[0m" }
    $global:LASTEXITCODE = $code
    "$(Split-Path -Leaf $PWD)$branch$admin $arrow "
}
~~~

~~~text الناتج (الأكواد مكتوبة ESC؛ 7.7 و 5.1)
in repo:    repo ESC[35m(main)ESC[0m ESC[32m>ESC[0m
outside:    lab ESC[32m>ESC[0m
after fail: lab ESC[31m>ESC[0m
after ok:   lab ESC[32m>ESC[0m
LASTEXITCODE: 5
~~~

السطر التالت بعد [[Get-Item nosuchfile -ErrorAction SilentlyContinue]] (فشل حتى لو الرسالة متسكّتة)، والرابع بعد [[Get-Date]]، والأخير بعد [[cmd /c exit 5]] وبعدين الـ prompt اشتغل. [[[admin]]] مظهرش لأن التجربة من نافذة عادية؛ من Terminal أدمن هيظهر بالأحمر.

**كل حتة مهمة:**
- **[[$ok = $?]] أول سطر:** [[$?]] بيقول آخر أمر نجح ولا لأ، وأي أمر جوه الـ prompt (حتى [[Get-Command]]) بيغيّره. لو اتقرا بعد سطر git كان هيبقى True دايمًا.
- **[[git branch --show-current 2>$null]]:** برّه repo git بيطبع error؛ [[2>$null]] بيرميه، والناتج الفاضي معناه «مفيش branch».
- **[[$IsAdmin]] برّه الفانكشن:** بيتحسب مرة واحدة لما البروفايل يتحمّل (مش بيتغيّر طول عمر النافذة)، بدل كل سطر.
- **[[$LASTEXITCODE]]:** [[git]] نفسه برنامج وبيكتب فوقه، عشان كده بيتحفظ ويرجع زي تمرين الدرس.

**الغلطة الشائعة:** الـ prompt بيشغّل [[git status]] كامل عشان يعرف فيه تعديلات ولا لأ. في repo كبير ده بيبطّأ كل سطر ثانية. [[branch --show-current]] سريع جدًا.` },
        { lvl: 'متوسط', t: R`ثيم واحد لكل حاجة`, what: R`ملف [[theme.json]] فيه ألوان بالـ hex لكل حاجة: الأوامر والـ parameters والنصوص (PSReadLine)، والفولدرات والامتدادات ([[$PSStyle.FileInfo]])، وألوان الـ prompt. البروفايل بيقراه بـ [[ConvertFrom-Json]] ويطبّق كله، و [[Set-Theme]] بيبدّل بين ملفين. من دروس $PSStyle و function prompt و Set-PSReadLineOption -Colors.`, done: R`تغيير لون واحد في الملف وفتح نافذة جديدة بيغيّره في كل مكان بيستخدمه، ولو الملف مش موجود أو JSON بايظ البروفايل بيكمّل بألوان افتراضية وبيطبع سطر تحذير واحد بس.`, sol: R`**هتشوف إيه:** ملف JSON لكل ثيم، والبروفايل بيطبّقه على PSReadLine وألوان الملفات والـ prompt. [[Set-Theme light]] بيبدّل ويحفظ، والنافذة الجديدة بتفتكر. والملف البايظ أو المش موجود = سطر تحذير واحد والباقي شغّال.

~~~text
shell\
  theme.ps1          الكود (بيتعمله dot-source من البروفايل)
  themes\dark.json
  themes\light.json
  .shell-theme       بيتعمل لوحده: اسم الثيم المختار
~~~

~~~json themes\dark.json
{
  "name": "dark",
  "psreadline": { "Command": "#FFD700", "Parameter": "#87CEEB", "String": "#98FB98", "Comment": "#7F8C8D", "Variable": "#F5A623" },
  "files": { "Directory": "#4FC3F7", ".ps1": "#FFD700", ".json": "#98FB98" },
  "prompt": { "path": "#4FC3F7", "ok": "#2ECC71", "fail": "#E74C3C" }
}
~~~

~~~json themes\light.json
{
  "name": "light",
  "psreadline": { "Command": "#8B4513", "Parameter": "#00008B", "String": "#006400", "Comment": "#696969", "Variable": "#8B008B" },
  "files": { "Directory": "#00008B", ".ps1": "#8B4513", ".json": "#006400" },
  "prompt": { "path": "#00008B", "ok": "#006400", "fail": "#B22222" }
}
~~~

~~~powershell theme.ps1
# theme.ps1: ثيم واحد من JSON لـ PSReadLine و $PSStyle.FileInfo والـ prompt
$ThemeDir = Join-Path $PSScriptRoot 'themes'
$ThemeChoice = Join-Path $PSScriptRoot '.shell-theme'
function ConvertTo-Ansi([string]$hex) {
    $h = $hex.TrimStart('#')
    "$([char]27)[38;2;{0};{1};{2}m" -f [Convert]::ToInt32($h.Substring(0, 2), 16), [Convert]::ToInt32($h.Substring(2, 2), 16), [Convert]::ToInt32($h.Substring(4, 2), 16)
}
$script:Default = [pscustomobject]@{ prompt = [pscustomobject]@{ path = '#FFFFFF'; ok = '#00FF00'; fail = '#FF0000' } }
function Import-Theme {
    $name = if (Test-Path $ThemeChoice) { (Get-Content $ThemeChoice -Raw).Trim() } else { 'dark' }
    $file = Join-Path $ThemeDir "$name.json"
    try { $t = Get-Content $file -Raw -ErrorAction Stop | ConvertFrom-Json -ErrorAction Stop }
    catch { Write-Warning "الثيم '$name' مش متاح ($($_.Exception.Message.Split([Environment]::NewLine)[0])). هكمّل بالافتراضي."; $global:Theme = $script:Default; return }
    if (Get-Command Set-PSReadLineOption -ErrorAction SilentlyContinue) {
        $colors = @{}; foreach ($p in $t.psreadline.PSObject.Properties) { $colors[$p.Name] = $p.Value }
        Set-PSReadLineOption -Colors $colors
    }
    if ($PSStyle) {
        foreach ($p in $t.files.PSObject.Properties) {
            if ($p.Name -eq 'Directory') { $PSStyle.FileInfo.Directory = ConvertTo-Ansi $p.Value }
            else { $PSStyle.FileInfo.Extension[$p.Name] = ConvertTo-Ansi $p.Value }
        }
    }
    $global:Theme = $t
}
function global:Set-Theme([ValidateSet('dark', 'light')][string]$Name) { Set-Content $ThemeChoice $Name; Import-Theme; "الثيم: $Name" }
function global:prompt {
    $ok = $?
    $c = if ($ok) { $global:Theme.prompt.ok } else { $global:Theme.prompt.fail }
    "$(ConvertTo-Ansi $global:Theme.prompt.path)$(Split-Path -Leaf $PWD)$([char]27)[0m $(ConvertTo-Ansi $c)>$([char]27)[0m "
}
Import-Theme
~~~

~~~text الناتج: . .\theme.ps1 ثم Set-Theme light (7.7)
theme: dark
CommandColor: ESC[38;2;255;215;0m
Directory: ESC[38;2;79;195;247m  .ps1: ESC[38;2;255;215;0m
prompt: ESC[38;2;79;195;247mlabESC[0m ESC[38;2;46;204;113m>ESC[0m
الثيم: light
CommandColor: ESC[38;2;139;69;19m
saved: light
~~~

~~~text الناتج: نافذة جديدة، وبعدين light.json بايظ، وبعدين اسم ثيم مش موجود
theme: light
WARNING: الثيم 'light' مش متاح (Conversion from JSON failed with error: Unexpected end when deserializing object. Path 'name', line 3, position 0.). هكمّل بالافتراضي.
prompt still works: ESC[38;2;255;255;255mlabESC[0m ESC[38;2;0;255;0m>ESC[0m
WARNING: الثيم 'neon' مش متاح (Cannot find path '...\themes\neon.json' because it does not exist.). هكمّل بالافتراضي.
~~~

في 5.1 نفس النتايج من غير سطر [[Directory]] (مفيش [[$PSStyle]])، ورسالة الـ JSON البايظ بشكل 5.1 ([[Invalid object passed in, ':' or '}' expected. (21)]]).

**كل حتة مهمة:**
- **[[ConvertTo-Ansi]]:** [[$PSStyle.FileInfo]] عايز كود ESC جاهز مش hex، فبنحوّل [[#4FC3F7]] لـ [[38;2;79;195;247]] بـ [[[Convert]::ToInt32(..., 16)]] (من hex لرقم) لكل لونين حرف.
- **[[try]] حوالين القراية والـ JSON مع بعض:** أي واحدة فيهم تقع (ملف مش موجود أو JSON بايظ) = تحذير واحد و [[$script:Default]]، والـ prompt لسه بيشتغل لأنه بيقرا من [[$global:Theme]].
- **[[Split([Environment]::NewLine)[0]]]:** رسالة 5.1 للـ JSON البايظ بتطبع الملف كله؛ بناخد أول سطر بس عشان التحذير يفضل سطر واحد.
- **[[if (Get-Command Set-PSReadLineOption ...)]]:** لو البروفايل اتحمّل من مكان من غير PSReadLine (زي ISE أو سكربت)، الجزء ده بيتعدّى بدل error.
- **[[ValidateSet]] على [[Set-Theme]]:** مش هتقدر تحفظ اسم ثيم مش موجود بالغلط.` },
        { lvl: 'متوسط', t: R`بروفايل سريع`, what: R`قيس وقت فتح الترمنال بـ [[Measure-Command { pwsh -c exit }]] (٥ مرات، المتوسط) قبل أي تعديل، وبعدين خلّي كل حاجة تقيلة تتحمّل بشرط: Terminal-Icons في Windows Terminal بس، و oh-my-posh لو موجود، والاقتراحات لو PSReadLine 2.2 أو أحدث. من دروس Terminal-Icons و oh-my-posh و PredictionViewStyle.`, done: R`عندك رقمين (قبل وبعد) مكتوبين في تعليق أول البروفايل، والبعد أقل من أو زي القبل، والبروفايل بيفتح من غير error في Windows Terminal وفي VS Code وفي powershell 5.1.`, sol: R`**هتشوف إيه:** رقمين (قبل وبعد) في تعليق أول البروفايل، والبعد أقل بكتير برّه Windows Terminal، ومفيش ولا error في 7 ولا 5.1.

**القياس قبل أي تعديل** (بروفايل «قبل» بيحمّل كل حاجة دايمًا):

~~~powershell before.ps1
# before.ps1: كل حاجة بتتحمّل دايمًا
Import-Module Terminal-Icons
oh-my-posh init pwsh --config "$PSScriptRoot\mytheme.omp.json" | Invoke-Expression
Set-PSReadLineOption -PredictionSource History -ErrorAction SilentlyContinue
~~~

~~~powershell after.ps1
# after.ps1: كل حاجة تقيلة بشرط (فاضي ~290 ms، قبل ~1550، بعد ~790 برّه Windows Terminal، متوسط 5 مرات)
if ($env:WT_SESSION -and (Get-Module Terminal-Icons -ListAvailable)) { Import-Module Terminal-Icons }
if ($PSVersionTable.PSVersion.Major -ge 7 -and (Get-Command oh-my-posh -ErrorAction SilentlyContinue)) {
    oh-my-posh init pwsh --config "$PSScriptRoot\mytheme.omp.json" | Invoke-Expression
} else {
    function global:prompt { "$(Split-Path -Leaf $PWD)> " }
}
if ((Get-Module PSReadLine).Version -ge [version]'2.2' -and -not [Console]::IsOutputRedirected) {
    Set-PSReadLineOption -PredictionSource History -PredictionViewStyle ListView
}
~~~

~~~powershell
function Avg($cmd) { $r = 1..5 | ForEach-Object { (Measure-Command { pwsh -NoProfile -Command $cmd }).TotalMilliseconds }; [int]($r | Measure-Object -Average).Average }
'empty:          ' + (Avg 'exit')
'before:         ' + (Avg '. .\before.ps1; exit')
'after (no WT):  ' + (Avg '. .\after.ps1; exit')
'after (WT tab): ' + (Avg '$env:WT_SESSION = [guid]::NewGuid(); . .\after.ps1; exit')
~~~

~~~text الناتج (pwsh 7.7؛ Terminal-Icons و oh-my-posh من فولدرات تجربة)
empty:          297
before:         1377
after (no WT):  636
after (WT tab): 1200
~~~

وتشغيلتين قبلها: 343 و 1557 و 737 و 1347، و 293 و 1548 و 790 و 1650. يعني برّه Windows Terminal البروفايل بقى أسرع بحوالي ٧٥٠ لـ ٨٠٠ ملي، وجوّاه نفس التمن تقريبًا (لأن ده المكان اللي الأيقونات فيه بتستاهل). و [[powershell -NoProfile -Command ". .\after.ps1; (Get-Command prompt).CommandType"]] طبع [[Function]] من غير ولا سطر أحمر (oh-my-posh اتعدّى في 5.1 والـ prompt البسيط اشتغل).

**اللي التشغيل علّمه:** [[before.ps1]] طبع في كل تشغيلة [[The predictive suggestion feature cannot be enabled because the console output doesn't support virtual terminal processing or it's redirected]]، حتى مع [[-ErrorAction SilentlyContinue]] (الـ error ده بيوقف الأمر، و SilentlyContinue مبيسكّتش النوع ده). ده بيحصل لأن القياس شغّال والناتج رايح لبرنامج مش لشاشة، فـ [[after.ps1]] بيشترط [[-not [Console]::IsOutputRedirected]].

**كل حتة مهمة:**
- **Terminal-Icons بشرطين:** Windows Terminal ومتسطّب. كان أغلى حاجة (حوالي ثانية في تمرين الدرس).
- **oh-my-posh في 7 بس هنا:** اختيار؛ لو عايزه في 5.1 كمان شيل شرط الإصدار (التوثيق بيقول بيدعمها) واقبل التمن.
- **الاقتراحات بشرط النسخة:** 5.1 بيعدّيها بدل error.
- **القياس بـ [[pwsh -NoProfile -Command ". .\file"]]:** بيقيس الملف لوحده من غير بروفايلك الحالي، فالمقارنة عادلة.` },
        { lvl: 'كبير', t: R`سكربت تسطيب الترمنال`, what: R`[[shell-setup.ps1]] بيجهّز شكل الترمنال على أي جهاز: بياخد [[-ProfilePath]] (افتراضيًا [[$PROFILE]]) عشان تجرّبه على ملف تجارب الأول، ويعمل الملف لو مش موجود، ويعمل نسخة باك أب بالتاريخ والساعة قبل أي تعديل، ويحط إعداداتك بين سطرين علامة ([[# >>> my-shell >>>]] و [[# <<< my-shell <<<]]): لو البلوك موجود يبدّله، ولو مش موجود يزوّده في الآخر، ومبيلمسش أي حاجة بره البلوك. وبيكتب كل خطوة في لوج. من كل دروس الوحدة ودرس $PROFILE.`, done: R`على ملف تجارب فيه سطور قديمة: شغّلته ٣ مرات و [[(Select-String -Path $p -Pattern '>>> my-shell' -SimpleMatch).Count]] بيطلع 1، والسطور القديمة اللي بره البلوك زي ما هي، وفيه ٣ نسخ باك أب. وبعد ما تشغّله على البروفايل الحقيقي، pwsh و powershell بيفتحوا من غير ولا سطر أحمر.`, sol: R`**هتشوف إيه:** كل تشغيلة بتعمل باك أب بالتاريخ والساعة، وبتحط البلوك بين العلامتين (أو تبدّله لو موجود)، والسطور القديمة برّه البلوك زي ما هي، وكل خطوة في لوج.

~~~text
shell-setup\
  shell-setup.ps1    السكربت
  my-shell.ps1       الإعدادات اللي هتتحط في البلوك
  shell-setup.log    بيتعمل لوحده
~~~

~~~powershell shell-setup.ps1
# shell-setup.ps1: يحط إعداداتك في البروفايل بين علامتين، بباك أب ولوج، ومن غير ما يلمس أي حاجة برّه البلوك
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$ProfilePath = $PROFILE,
    [string]$BlockFile = (Join-Path $PSScriptRoot 'my-shell.ps1'),
    [string]$Log = (Join-Path $PSScriptRoot 'shell-setup.log')
)
$start = '# >>> my-shell >>>'
$end   = '# <<< my-shell <<<'
function Write-Log($m) { Add-Content $Log "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" -WhatIf:$false; $m }

if (-not (Test-Path $BlockFile)) { Write-Log "STOP: مفيش $BlockFile"; exit 1 }
$block = @($start) + @(Get-Content $BlockFile) + @($end)

$exists = Test-Path $ProfilePath
$old = @(if ($exists) { Get-Content $ProfilePath })   # @() برّه الـ if: لستة فاضية مش $null

$i = [array]::IndexOf($old, $start)
$j = [array]::IndexOf($old, $end)
if ($i -ge 0 -and $j -gt $i) {
    $before = if ($i -gt 0) { $old[0..($i - 1)] } else { @() }
    $after  = if ($j -lt $old.Count - 1) { $old[($j + 1)..($old.Count - 1)] } else { @() }
    $new = @($before) + $block + @($after)
    $what = 'اتبدّل البلوك الموجود'
} elseif ($i -ge 0 -or $j -ge 0) {
    Write-Log "STOP: علامة واحدة بس موجودة في $ProfilePath (حد عدّل بإيده؟). صلّحها الأول. متغيّرش حاجة."; exit 2
} else {
    $new = if ($exists) { $old + @('') + $block } else { $block }
    $what = if ($exists) { 'اتزوّد البلوك في الآخر' } else { 'اتعمل الملف وفيه البلوك' }
}
if ($PSCmdlet.ShouldProcess($ProfilePath, $what)) {
    if ($exists) {
        $backup = "$ProfilePath.$(Get-Date -Format 'yyyyMMdd-HHmmss-fff').bak"
        Copy-Item $ProfilePath $backup
        Write-Log "باك أب: $backup"
    } else { New-Item -ItemType Directory (Split-Path $ProfilePath) -Force | Out-Null }
    Set-Content $ProfilePath $new -Encoding utf8
    Write-Log "$what ($($block.Count - 2) سطر)"
}
~~~

~~~powershell my-shell.ps1
function mkcd([string]$Path) { New-Item -ItemType Directory $Path -Force | Out-Null; Set-Location $Path }
if ($PSVersionTable.PSVersion.Major -ge 7) { $PSStyle.FileInfo.Directory = "$__bte[34;1m" }
~~~

**التجربة على ملف تجارب فيه ٣ سطور قديمة، ٣ مرات ورا بعض:**

~~~text الناتج (7.7 و 5.1)
--- run 1
باك أب: C:\Users\student\lab\test-profile.ps1.20261223-114228-669.bak
اتزوّد البلوك في الآخر (2 سطر)
--- run 2
باك أب: C:\Users\student\lab\test-profile.ps1.20261223-114228-711.bak
اتبدّل البلوك الموجود (2 سطر)
--- run 3
باك أب: C:\Users\student\lab\test-profile.ps1.20261223-114228-741.bak
اتبدّل البلوك الموجود (2 سطر)
start markers: 1
old lines kept: 2
backups: 3
~~~

~~~text الناتج: الملف بعد التلات مرات
# سطور قديمة كتبتها بإيدي
Set-Alias ll Get-ChildItem
$env:EDITOR = 'code'

# >>> my-shell >>>
function mkcd([string]$Path) { New-Item -ItemType Directory $Path -Force | Out-Null; Set-Location $Path }
if ($PSVersionTable.PSVersion.Major -ge 7) { $PSStyle.FileInfo.Directory = "$__bte[34;1m" }
# <<< my-shell <<<
~~~

**حالات تانية اتجرّبت:**

~~~text الناتج
> Add-Content my-shell.ps1 'Set-Alias g git'; .\shell-setup.ps1 -ProfilePath $p
اتبدّل البلوك الموجود (3 سطر)          ← البلوك اتحدّث، والسطور القديمة زي ما هي
> .\shell-setup.ps1 -ProfilePath .\sub\new-profile.ps1 -WhatIf
What if: Performing the operation "اتعمل الملف وفيه البلوك" on target "C:\Users\student\lab\sub\new-profile.ps1".
> (ملف فيه علامة البداية بس) .\shell-setup.ps1 -ProfilePath .\half.ps1; $LASTEXITCODE
STOP: علامة واحدة بس موجودة في C:\Users\student\lab\half.ps1 (حد عدّل بإيده؟). صلّحها الأول. متغيّرش حاجة.
2
~~~

وبعد الـ WhatIf فولدر [[sub]] مش موجود. والملف النهائي اتحمّل في pwsh و powershell و [[Get-Command mkcd]] رجّع [[Function]] في الاتنين.

**باجين التشغيل كشفهم:**

١. أول نسخة كانت بتعمل الملف وبتعمل الباك أب **قبل** [[ShouldProcess]]. مع [[-WhatIf]] على ملف مش موجود: [[New-Item]] اتعمل WhatIf (فالملف متعملش)، وبعده [[Get-Content]] و [[Copy-Item]] وقعوا بـ [[Cannot find path]]، واللوج كتب «اتعمل ملف جديد» وهو متعملش. التصليح: كل حاجة بتغيّر (الفولدر، والباك أب، والكتابة) جوه بلوك [[ShouldProcess]] واحد، وقبله قراية بس.

٢. النسخة التانية كان فيها [[$old = if ($exists) { @(Get-Content $ProfilePath) } else { @() }]]. على ملف جديد (بروفايل زميلك لسه متعملش، أو [[-WhatIf]]) طلّع في 7.7 و 5.1:

~~~text
Exception calling "IndexOf" with "2" argument(s): "Value cannot be null. (Parameter 'array')"
~~~

السبب: [[if]] لما بيرجّع قيمة بيفرد اللستة، واللستة الفاضية بتتفرد لولا حاجة = [[$null]]، فـ [[$old]] بقى [[$null]] مش لستة فاضية. السكربت كمّل وعمل الملف صح بالصدفة، بس بعد سطرين أحمر. التصليح: [[@(...)]] **برّه** الـ [[if]]، فالناتج لستة دايمًا حتى لو فاضية. وبعد التصليح الحالتين اتعادوا من غير ولا سطر أحمر.

**كل حتة مهمة:**
- **[[[array]::IndexOf]]:** رقم السطر اللي فيه العلامة بالظبط (مقارنة سطر كامل)، فسطر فيه كلمة [[my-shell]] في نص كلام مبيتلخبطش معاها.
- **3 حالات:** العلامتين موجودين بالترتيب = بدّل، واحدة بس = وقّف (حد عدّل بإيده، والتخمين ممكن يمسح سطوره)، ولا واحدة = زوّد.
- **الباك أب بالملي ثانية ([[-fff]]):** التلات تشغيلات حصلوا في نفس الثانية، وبالثواني بس كانوا هيكتبوا فوق بعض.
- **اللوج بـ [[-WhatIf:$false]]:** اللوج بيتكتب حتى في التجربة.` },
        { lvl: 'فكرة', t: R`ترمنال فريقك`, what: R`صمّم انت شكل ترمنال يتشارك مع ناس تانية: ثيم، و prompt بيبين حاجة مهمة لشغلكم (البيئة dev ولا prod، أو المشروع، أو النسخة)، واختصارات أزرار. اختار انت إيه اللي يتحط وإيه اللي يتساب لكل واحد.`, done: R`حد تاني سطّبه على جهازه بسكربت التسطيب من غير ما يسألك، وقالك إن حاجة واحدة على الأقل في الـ prompt وفّرت عليه وقت.`, ext: R`زوّد تحذير واضح في الـ prompt لما تكون في فولدر production، وخلّي الثيم يتحدّث لوحده من repo مشترك، ونسخة لـ bash و zsh بنفس الألوان عشان اللي على لينكس.`, sol: R`**هتشوف إيه:** prompt الفريق بيبين البيئة في أوله بلون واضح (local أخضر، و staging أصفر، و prod أحمر)، واسم المشروع من الـ repo، والـ branch، وتحذير لما تدخل prod. والتسطيب بنفس [[shell-setup.ps1]] بتاع المشروع الكبير.

**التصميم اللي اخترته وليه:**
- **البيئة أول حاجة وبخلفية ملوّنة:** أغلى غلطة في فريق هي أمر اتكتب على prod وانت فاكر نفسك على local. الخلفية الحمرا بتتشاف حتى لو مش مركّز.
- **المشروع من [[git rev-parse --show-toplevel]]:** حتى لو انت في [[src\components]]، الـ prompt بيقول [[shop-api]]، فتعرف انت في أنهي repo من غير ما تبص للمسار.
- **[[Use-Env]] بـ [[ValidateSet]]:** البيئة بتتغيّر من مكان واحد بأسامي ثابتة، مش كل واحد يكتب [[$env:APP_ENV = 'Prod']] بطريقته.
- **اللي اتساب لكل واحد:** الألوان التانية والاختصارات الشخصية برّه البلوك؛ سكربت التسطيب مبيلمسش أي حاجة برّه العلامتين.

~~~powershell team-shell.ps1
# team-shell.ps1: الـ prompt بتاع الفريق: البيئة بلون (prod أحمر)، والمشروع، والـ branch
function global:prompt {
    $ok = $?; $code = $global:LASTEXITCODE; $e = [char]27
    $envName = if ($env:APP_ENV) { $env:APP_ENV } else { 'local' }
    $envColor = switch ($envName) { 'prod' { '41;97' } 'staging' { '43;30' } default { '42;30' } }
    $proj = Split-Path -Leaf (git rev-parse --show-toplevel 2>$null)
    if (-not $proj) { $proj = Split-Path -Leaf $PWD }
    $branch = git branch --show-current 2>$null
    $b = if ($branch) { " ($branch)" } else { '' }
    $arrow = if ($ok) { "$e[32m>$e[0m" } else { "$e[31m>$e[0m" }
    $global:LASTEXITCODE = $code
    "$e[$__{envColor}m $envName $e[0m $proj$b $arrow "
}
function global:Use-Env([ValidateSet('local', 'staging', 'prod')][string]$Name) {
    $env:APP_ENV = $Name
    if ($Name -eq 'prod') { Write-Warning 'انت على prod دلوقتي. أي أمر هنا حقيقي.' }
}
~~~

~~~text الناتج: جوه shop-api\src (repo على branch اسمه feature/cart)، 7.7 و 5.1
local:   ESC[42;30m local ESC[0m shop-api (feature/cart) ESC[32m>ESC[0m
staging: ESC[43;30m staging ESC[0m shop-api (feature/cart) ESC[32m>ESC[0m
WARNING: انت على prod دلوقتي. أي أمر هنا حقيقي.
prod:    ESC[41;97m prod ESC[0m shop-api (feature/cart) ESC[32m>ESC[0m
~~~

**التسطيب عند زميل:** نفس سكربت المشروع الكبير بملف بلوك تاني:

~~~text الناتج: .\shell-setup.ps1 -ProfilePath $tp -BlockFile .\team-shell.ps1 (مرتين)
اتعمل الملف وفيه البلوك (17 سطر)
باك أب: C:\Users\student\lab\teammate-profile.ps1.20261223-114230-604.bak
اتبدّل البلوك الموجود (17 سطر)
markers: 1
~~~

**الألوان:** [[42;30]] = خلفية خضرا وحروف سودا، و [[43;30]] خلفية صفرا، و [[41;97]] خلفية حمرا وحروف بيضا ساطعة. الخلفية ([[4x]]) أوضح من لون الحروف ([[3x]]) في حاجة لازم متتنسيش.

**خليه بتاعك:** لو فريقك بيستخدم Kubernetes، البيئة الحقيقية هي الـ context ([[kubectl config current-context]])؛ بدّل [[$env:APP_ENV]] بيه، بس خليه سريع (الـ prompt بيتنادى كل سطر).` },
      ],
      items: [
        {
          cmd: "$PSStyle",
          title: "لوّن الكلام والملفات",
          desc: R`[[$PSStyle]] متغير جاهز في PowerShell 7.2 وأحدث، فيه أكواد الألوان والتنسيق بأسامي مفهومة، فتلوّن أي نص بتطبعه، وتغيّر ألوان رسايل الـ error وأسامي الفولدرات والملفات في [[ls]].

الترمنال بيفهم الألوان من «أكواد ANSI»: حروف بتبدأ بحرف خاص اسمه ESC (رقمه 27) وبعده كود زي [[[32m]] (أخضر) أو [[[0m]] (رجّع كل حاجة عادي). [[$PSStyle.Foreground.Green]] هو الكود ده جاهز، و [[$PSStyle.Reset]] بيقفل التلوين، ولو نسيته كل اللي بعده هيفضل ملوّن. و [[$( )]] جوه نص بين double quotes بتحط قيمة جوه النص (درس النصوص). و [[$PSStyle.Foreground.FromRgb(0xFF8800)]] أي لون بالـ hex ([[0x]] قبل الرقم معناها إنه hex)، و [[$PSStyle.Bold]] خط عريض.

[[$PSStyle.Formatting.Error]] لون رسايل الـ error (وجنبه [[Warning]] و [[Verbose]] و [[TableHeader]] لعناوين الجداول). و [[$PSStyle.FileInfo.Directory]] لون الفولدرات في [[Get-ChildItem]]، و [[+]] بين كودين بيجمعهم (لون + bold). و [[$PSStyle.FileInfo.Extension[".md"]]] لون امتداد معين، والقوسين المربعين هنا بيختاروا المفتاح من لستة الامتدادات. و [[$PSStyle.OutputRendering]] بيقرر الألوان تطلع إمتى: [[Host]] (الافتراضي) ملوّن على الشاشة، و [[PlainText]] من غير ألوان خالص، و [[Ansi]] الأكواد دايمًا حتى لو الناتج رايح لملف.

التغيير ده للنافذة دي بس؛ عشان يفضل حطه في [[$PROFILE]] (درس «$PROFILE»). وفي Windows PowerShell 5.1 مفيش [[$PSStyle]] أصلًا، فبتكتب الكود بإيدك: [[$e = [char]27]] وبعدين [["$e[32mOK$e[0m"]]. والألوان شغالة في Windows Terminal و VS Code؛ في الكونسول القديم (conhost) مع 5.1 ممكن تشوف حروف زي [[←[32m]] بدل اللون.`,
          example: R`"$($PSStyle.Foreground.Green)OK$($PSStyle.Reset) build passed"
"$($PSStyle.Bold)$($PSStyle.Foreground.FromRgb(0xFF8800))3 warnings$($PSStyle.Reset)"
$PSStyle.Formatting.Error = $PSStyle.Foreground.BrightRed
$PSStyle.FileInfo.Directory = $PSStyle.Foreground.BrightBlue + $PSStyle.Bold
$PSStyle.FileInfo.Extension[".md"] = $PSStyle.Foreground.Magenta
Get-ChildItem
$PSStyle.OutputRendering`,
          try: R`خلّي ملفات [[.json]] تظهر أصفر في [[ls]]، واطبع [[$PSStyle.FileInfo.Extension.Keys]] عشان تشوف الامتدادات اللي ليها لون من الأول.`,
          practice: [
            { lvl: 'سريع', t: R`اطبع [[PASS]] أخضر و [[FAIL]] أحمر في نفس السطر، وبعدين شوف الأكواد المخفية: [["$($PSStyle.Foreground.Green)PASS$($PSStyle.Reset)" -replace [char]27, 'ESC']].`, done: R`الكلمتين بس ملونين وباقي السطر عادي، والسطر التاني بيطبع [[ESC[32mPASSESC[0m]]: يعني الأخضر هو [[[32m]] والـ Reset هو [[[0m]] وقبل كل واحد حرف ESC.`, sol: R`~~~powershell
"$($PSStyle.Foreground.Green)PASS$($PSStyle.Reset) and $($PSStyle.Foreground.Red)FAIL$($PSStyle.Reset)"
"$($PSStyle.Foreground.Green)PASS$($PSStyle.Reset) and $($PSStyle.Foreground.Red)FAIL$($PSStyle.Reset)" -replace [char]27, 'ESC'
~~~

~~~text الناتج (pwsh 7.7؛ السطر الأول ملوّن على الشاشة)
PASS and FAIL
ESC[32mPASSESC[0m and ESC[31mFAILESC[0m
~~~

**اقرا الأكواد:** كل لون هو حرف ESC (رقمه 27، مبيتطبعش) وبعده [[[]] ورقم وحرف [[m]]. [[32]] = أخضر، و [[31]] = أحمر، و [[0]] = رجّع كل حاجة للعادي. [[$PSStyle.Foreground.Green]] مجرد نص فيه [[ESC[32m]] جاهز، فمش محتاج تحفظ الأرقام.

**ليه [[Reset]] بعد كل كلمة:** اللون بيفضل شغّال لحد ما حاجة تقفله. من غير [[$PSStyle.Reset]] كلمة [[and]] كانت هتطلع خضرا، ولو السطر خلص من غيره الـ prompt نفسه ممكن يطلع ملوّن.

**في 5.1:** [[$PSStyle]] مش موجود ([[$null -eq $PSStyle]] رجّع [[True]])، فالسطر هيطبع [[PASS and FAIL]] من غير ألوان. التمرين التالت بيحل ده.` },
            { lvl: 'تطبيق', t: R`فانكشن [[Format-Status]] بتاخد [[$ok]] ورسالة وترجّع النص ملوّن (أخضر أو أحمر). اكتب ناتجها في ملف بـ [[Out-File log.txt]] وافحص: [[(Get-Content log.txt -Raw).Contains([char]27)]]، وجرّب تاني بعد [[$PSStyle.OutputRendering = 'PlainText']].`, done: R`على الشاشة ملوّن، والفحص بيرجّع [[True]] في المرتين: النص اللي انت حاطط فيه الأكواد بنفسك بيتكتب في الملف بأكواده حتى مع [[PlainText]] (اتجرّب في 7.7). فشيلها قبل ما تكتب: [[-replace "$([char]27)\[\d*(;\d+)*m", '']]، وبعدها الفحص بيرجّع [[False]].`, sol: R`~~~powershell
function Format-Status([bool]$ok, [string]$msg) {
    $c = if ($ok) { $PSStyle.Foreground.Green } else { $PSStyle.Foreground.Red }
    "$c$msg$($PSStyle.Reset)"
}
Format-Status $true 'build ok' | Out-File log.txt
(Get-Content log.txt -Raw).Contains([char]27)
$PSStyle.OutputRendering = 'PlainText'
Format-Status $false 'tests failed' | Out-File log.txt
(Get-Content log.txt -Raw).Contains([char]27)
(Format-Status $false 'tests failed') -replace "$([char]27)\[\d*(;\d+)*m", '' | Out-File log.txt
(Get-Content log.txt -Raw).Contains([char]27)
Get-Content log.txt
~~~

~~~text الناتج (7.7)
True
True
False
tests failed
~~~

**ليه [[PlainText]] مشالش الأكواد:** [[OutputRendering]] بيتحكم في الألوان اللي **PowerShell نفسه** بيحطها (جداول [[Get-ChildItem]] وأسامي الـ errors). النص بتاعك فيه حرف ESC حقيقي جوّاه، و PowerShell شايفه نص عادي فبيكتبه زي ما هو. لو فتحت [[log.txt]] في Notepad هتلاقي حروف غريبة زي [[←[31m]].

**الـ regex:** [[ESC]] وبعده [[\[]] (القوس نفسه، لازم \ لأنه رمز في regex)، وبعده أرقام ([[\d*]])، ويمكن [[;]] وأرقام تاني ([[(;\d+)*]]، زي [[38;2;255;0;0]])، وآخر حاجة [[m]].

**الحل الأنضف:** متحطش الألوان أصلًا لو الناتج رايح لملف. المشروع الصغير بيعمل كده بـ [[[Console]::IsOutputRedirected]].` },
            { lvl: 'تحدي', t: R`خلّي نفس السكربت يلوّن في 5.1 كمان: لو [[$PSStyle]] موجود استخدمه، ولو لأ اعمل الأكواد بنفسك من [[$e = [char]27]] (زي [["$e[32m"]] و [["$e[0m"]]).`, done: R`[[pwsh -NoProfile -File .\colors.ps1]] و [[powershell -NoProfile -File .\colors.ps1]] بيطلعوا نفس الألوان في Windows Terminal، و 5.1 مبيطلعش ولا error (فيه [[$PSStyle]] بيبقى [[$null]]).`, sol: R`~~~powershell colors.ps1
# colors.ps1: نفس الألوان في 7 و 5.1
if ($PSStyle) {
    $green = $PSStyle.Foreground.Green; $red = $PSStyle.Foreground.Red; $reset = $PSStyle.Reset
} else {
    $e = [char]27
    $green = "$e[32m"; $red = "$e[31m"; $reset = "$e[0m"
}
"$__{green}PASS$__{reset} build"
"$__{red}FAIL$__{reset} tests"
~~~

~~~text الناتج: powershell -NoProfile -File .\colors.ps1 | ForEach-Object { $_ -replace [char]27, 'ESC' }
ESC[32mPASSESC[0m build
ESC[31mFAILESC[0m tests
~~~

~~~text الناتج: نفس الأمر بـ pwsh
PASS build
FAIL tests
~~~

في Windows Terminal الاتنين بيطلعوا ملوّنين بنفس الشكل، ومفيش ولا error في 5.1.

**الفرق اللي ظهر في التجربة:** لما ناتج [[pwsh]] بيروح لبرنامج تاني (هنا [[ForEach-Object]] في نافذة تانية) مش للشاشة، 7.x بيشيل أكواد الألوان لوحده ([[OutputRendering]] افتراضيًا [[Host]] = «لوّن بس لو الناتج رايح لشاشة»)، و 5.1 بيسيبها زي ما هي. فالـ [[ESC]] ظهر في 5.1 بس.

**ليه [[$__{green}]] بالأقواس:** [["$greenPASS"]] كان هيدوّر على متغير اسمه [[greenPASS]]. القوسين بيقولوا فين اسم المتغير بيخلص.

**ليه [[if ($PSStyle)]] بيشتغل في 5.1:** متغير مش موجود = [[$null]]، و [[if]] بيعتبره False من غير error (طول ما مش مفعّل [[Set-StrictMode]]).` },
          ],
          deep: {
            why: R`الألوان مش زينة وبس: سطر [[OK]] أخضر وسطر [[FAIL]] أحمر بتلاحظهم من غير ما تقرا، والفولدرات بلون مختلف بتفرّقها عن الملفات بنظرة. وقبل 7.2 كنت لازم تحفظ أكواد زي [[[32m]] أو تستخدم [[Write-Host -ForegroundColor]] اللي مش بيدخل الـ pipeline.`,
            how: R`كل قيمة في [[$PSStyle]] نص عادي فيه كود ANSI، فتقدر تطبعه أو تلزقه في أي نص أو ترجعه من فانكشن. جرّب [[$PSStyle.Foreground.Red -replace [char]27, 'ESC']] هتشوف [[ESC[31m]]: الـ [[-replace]] بدّل حرف ESC (اللي مش بيتطبع) بكلمة عشان تشوفه.

الفرق عن [[Write-Host -ForegroundColor Green]]: Write-Host بيكتب على الشاشة بس (درس «Write-Host والـ output»)، لكن النص الملوّن بـ $PSStyle قيمة عادية تتخزن في متغير أو تبقى جزء من الـ prompt (الدرس الجاي). وكمان [[FromRgb]] بيديك أي لون من 16 مليون، و Write-Host مفيهوش غير الـ 16 لون بتوع الكونسول.

[[$PSStyle.Foreground]] فيه 16 لون: [[Black]] و [[Red]] و [[Green]] و [[Yellow]] و [[Blue]] و [[Magenta]] و [[Cyan]] و [[White]]، ولكل واحد نسخة [[Bright]] (و [[BrightBlack]] هو الرمادي). و [[$PSStyle.Background]] نفس الأسامي للخلفية. وفيه كمان [[Italic]] و [[Underline]] و [[Strikethrough]]، و [[Dim]] من 7.4. و [[$PSStyle.Progress.View]] شكل شريط التقدم: [[Minimal]] (الافتراضي، سطر واحد) أو [[Classic]] (المربع القديم فوق).

[[OutputRendering]] بـ [[Host]] بيشيل الأكواد من ناتج الـ formatting (الجداول و [[ls]] والـ errors) لما يروح لملف، فاللوج ميتملاش حروف غريبة. لكن النص اللي انت لازق فيه الأكواد بإيدك بيتكتب زي ما هو: جربت [[Get-ChildItem > ls.txt]] فالملف طلع من غير ESC، و [["$($PSStyle.Foreground.Green)hi" > s.txt]] الملف طلع فيه ESC. ولو متغير البيئة [[NO_COLOR]] موجود، PowerShell بيخلي OutputRendering بـ [[PlainText]] لوحده.`,
            when: R`في سكربتاتك عشان تلوّن النتايج المهمة (نجح، فشل، تحذير)، وفي الـ [[$PROFILE]] عشان تظبط ألوان الـ errors والملفات على ذوقك أو على خلفية الترمنال (الألوان الافتراضية معمولة لخلفية غامقة، فعلى خلفية فاتحة ممكن تحتاج تغيّرها).`,
            mistakes: R`تنسى [[$PSStyle.Reset]] في آخر النص فالسطر اللي بعده والـ prompt يتلوّنوا. أو تستخدم [[$PSStyle]] في سكربت هيشتغل على 5.1 فالألوان تبقى فاضية من غير أي error (المتغير مش موجود فقيمته [[$null]]). أو تحط ألوان في نص هيتكتب في ملف CSV أو JSON فتلاقي الأكواد جوه الداتا. أو تحط [[$PSStyle.OutputRendering = "PlainText"]] وتنسى، وبعدين تستغرب الألوان راحت فين.`
          },
          teach: R`## الأول: الترمنال بيلوّن إزاي؟

الترمنال مش بيشوف «أخضر». بيشوف حروف مخفية قبل الكلام، اسمها **أكواد ANSI**، أولها حرف اسمه **ESC** (رقمه 27) مبيتطبعش. [[$PSStyle]] متغير جاهز في PowerShell 7.2 وأحدث، شايل الأكواد دي بأسامي مفهومة. المثال: نلوّن نص، ونغيّر ألوان الـ errors والملفات، ونعرف الألوان بتطلع إمتى.

اتشغّل على PowerShell 7.6. وعشان الأكواد تتشاف في الصفحة، بدّلت حرف ESC بكلمة [[ESC]] بالأمر [[-replace [char]27, 'ESC']].

---

## ١. [[$( )]] جوه النص

~~~powershell
"$($PSStyle.Foreground.Green)OK$($PSStyle.Reset) build passed"
~~~

### [[$( )]]

جوه نص بين double quotes، [[$( )]] معناها «نفّذ اللي جوايا وحط النتيجة هنا». فالنص بيتكوّن من ٤ حتت:

~~~text الحتت
$($PSStyle.Foreground.Green)   كود الأخضر
OK                             الكلام
$($PSStyle.Reset)              كود «رجّع كل حاجة عادي»
 build passed                  باقي الكلام بلونه العادي
~~~

### النص الحقيقي

~~~text الناتج بعد ما ESC اتكتبت كلمة
ESC[32mOKESC[0m build passed
~~~

[[ESC[32m]] = ابدأ أخضر، و [[ESC[0m]] = Reset. والنص طوله 24 حرف مع إن اللي بيبان 15، لأن الأكواد حروف برضه بس مبتبانش.

> لو نسيت [[$PSStyle.Reset]]، كل اللي بعده (حتى الـ prompt) هيفضل أخضر.

---

## ٢. لون بالـ hex و bold

~~~powershell
"$($PSStyle.Bold)$($PSStyle.Foreground.FromRgb(0xFF8800))3 warnings$($PSStyle.Reset)"
~~~

- [[$PSStyle.Bold]]: خط عريض، كوده [[ESC[1m]].
- [[FromRgb(0xFF8800)]]: أي لون من 16 مليون. [[0x]] قبل الرقم معناها إنه **hex** (أساس 16)، زي ألوان المواقع [[#FF8800]]: [[FF]] أحمر و [[88]] أخضر و [[00]] أزرق.

~~~text الناتج
ESC[1mESC[38;2;255;136;0m3 warningsESC[0m
~~~

[[38;2;255;136;0]] = «لون الكلام (38)، بالـ RGB (2)، أحمر 255 وأخضر 136 وأزرق 0». و 0x88 بالعشري 136.

---

## ٣. ألوان PowerShell نفسه

### [[$PSStyle.Formatting.Error = $PSStyle.Foreground.BrightRed]]

لون رسايل الـ error. الافتراضي كان [[ESC[31;1m]] (أحمر عريض)، والجديد [[ESC[91m]] (أحمر فاتح). و [[Bright]] قبل اسم أي لون = النسخة الفاتحة.

### [[$PSStyle.FileInfo.Directory = $PSStyle.Foreground.BrightBlue + $PSStyle.Bold]]

لون الفولدرات في [[ls]]. الافتراضي [[ESC[44;1m]] (44 = **خلفية** زرقا). و [[+]] بين نصين بيلزقهم، فبقى [[ESC[94mESC[1m]]: أزرق فاتح + عريض.

### [[$PSStyle.FileInfo.Extension[".md"] = $PSStyle.Foreground.Magenta]]

[[Extension]] لستة امتداد ← لون، والأقواس المربعة بتختار المفتاح [[".md"]]. لو مش موجود بيتضاف.

## ٤. [[Get-ChildItem]]

على فولدر التجربة، والأكواد ظاهرة:

~~~text الناتج
d----   10/6/2026  9:44 AM        ESC[94mESC[1msrcESC[0m
-a---   10/6/2026  9:44 AM      3 ESC[32;1mapp.jsESC[0m
-a---   10/6/2026  9:45 AM      3 ESC[33;1mbuild.ps1ESC[0m
-a---   10/6/2026  9:44 AM      4 package.json
-a---   10/6/2026  9:44 AM      6 ESC[35mREADME.mdESC[0m
~~~

| الملف | لونه | ليه |
|---|---|---|
| [[src]] | أزرق فاتح عريض | الـ Directory اللي غيّرناه |
| [[README.md]] | Magenta ([[35]]) | الامتداد اللي زوّدناه |
| [[build.ps1]] | أصفر عريض | [[.ps1]] ليه لون من الأول |
| [[app.js]] | أخضر عريض | [[.js]] في متغير [[PATHEXT]] بتاع ويندوز، فبيتعامل كملف تنفيذي |
| [[package.json]] | من غير لون | [[.json]] ملوش لون |

---

## ٥. [[$PSStyle.OutputRendering]]

~~~text الناتج
Host
~~~

| القيمة | الألوان بتطلع إمتى |
|---|---|
| [[Host]] | على الشاشة بس. لو الناتج رايح لملف بيتشال |
| [[PlainText]] | أبدًا، حتى على الشاشة: كل الألوان بتتشال |
| [[Ansi]] | دايمًا، حتى في الملف (ده اللي استخدمته عشان أطلّع الأكواد فوق) |

---

## جدول الأكواد اللي شفناها

| الكود | معناه |
|---|---|
| [[ESC[0m]] | Reset: رجّع كل حاجة للشكل العادي |
| [[ESC[1m]] | Bold: خط عريض |
| [[ESC[31m]] لـ [[ESC[37m]] | لون الكلام (أحمر، أخضر، أصفر، أزرق، Magenta، Cyan، أبيض) |
| [[ESC[90m]] لـ [[ESC[97m]] | نفس الألوان فاتحة (Bright) |
| [[ESC[44m]] | خلفية زرقا (40 لـ 47 خلفيات) |
| [[ESC[38;2;R;G;Bm]] | أي لون بالـ RGB |

## في Windows PowerShell 5.1

[[$PSStyle]] مش موجود (جربت: [[$null -eq $PSStyle]] رجع True)، فبتكتب الكود بإيدك:

~~~powershell
$e = [char]27
"$e[32mOK$e[0m"
~~~

[[[char]27]] بيحوّل الرقم 27 للحرف ESC. وفي bash نفس الكود: [[printf '\e[32mOK\e[0m\n']].

## الخلاصة

~~~text
$PSStyle.Foreground.X    كود اللون، و Reset في الآخر دايمًا
$( ) جوه " "             حط قيمة جوه النص
Formatting / FileInfo    ألوان الـ errors و ls
التغيير للنافذة دي بس     حطه في $PROFILE عشان يفضل
~~~`,
          lines: [
            "نص فيه كلمة OK بالأخضر، و Reset بعدها عشان الباقي يرجع عادي.",
            "خط عريض ولون برتقالي بالـ hex ([[0xFF8800]]).",
            "رسايل الـ error تبقى أحمر فاتح.",
            "الفولدرات في ls أزرق فاتح وعريض (لونين مجموعين بـ [[+]]).",
            "ملفات .md بلون Magenta.",
            "اعرض الفولدر وشوف الألوان الجديدة.",
            "الألوان بتطلع إمتى؟ الافتراضي Host."
          ],
          sol: R`[[$PSStyle.FileInfo.Extension[".json"] = $PSStyle.Foreground.Yellow]] وبعدين [[Get-ChildItem]]: أسامي ملفات .json هتطلع صفرا والفولدرات بلونها. جربت المثال على PowerShell 7.6 وطلّعت الناتج بالأكواد بدل الألوان: الفولدر [[src]] طلع قبله [[ESC[94mESC[1m]] (أزرق فاتح + bold) وبعده [[ESC[0m]]، و [[notes.md]] قبله [[ESC[35m]] (Magenta)، و [[build.ps1]] قبله [[ESC[33;1m]] (لون جاهز لملفات PowerShell).

[[$PSStyle.FileInfo.Extension.Keys]] طلّع الامتدادات كل واحد في سطر: أول 11 جاهزين من الأول ([[.zip]] و [[.tgz]] و [[.gz]] و [[.tar]] و [[.nupkg]] و [[.cab]] و [[.7z]] و [[.ps1]] و [[.psd1]] و [[.psm1]] و [[.ps1xml]]، يعني ملفات الضغط وملفات PowerShell)، وبعدهم اللي انت زوّدته ([[.md]] و [[.json]]). وملحوظة: [[app.js]] طلع أخضر عريض من غير ما أحدد له لون، لأن [[.js]] موجود في متغير [[PATHEXT]] بتاع ويندوز فـ PowerShell بيعتبره ملف تنفيذي ويلوّنه بـ [[$PSStyle.FileInfo.Executable]]. ولو الألوان مش ظاهرة خالص، اطبع [[$PSStyle.OutputRendering]]: لو [[PlainText]] يبقى حد غيّره أو متغير [[NO_COLOR]] موجود (لقيته موجود في البيئة اللي جربت فيها، وأول ما شلته رجعت [[Host]]).`,
          solCode: R`$PSStyle.FileInfo.Extension[".json"] = $PSStyle.Foreground.Yellow
Get-ChildItem
$PSStyle.FileInfo.Extension.Keys`
        },
        {
          cmd: "function prompt",
          title: "اعمل الـ prompt بتاعك",
          desc: R`الـ prompt (الكلام اللي قبل المكان اللي بتكتب فيه، زي [[PS C:\Users\ali\projects\shop>]]) هو ناتج فانكشن اسمها [[prompt]]، و PowerShell بينادي عليها قبل كل أمر. لو عرّفت فانكشن بنفس الاسم، الـ prompt بتاعك هو اللي هيظهر: هنا الوقت، واسم الفولدر الحالي بس بدل المسار كله، والـ git branch، و [[[admin]]] لو النافذة أدمن، وسهم أخضر أو أحمر حسب آخر أمر نجح ولا لأ، وكمان اسم الفولدر في عنوان النافذة.

القاعدة الأساسية: الفانكشن لازم ترجع نص، والنص ده هو الـ prompt (عشان كده آخر سطر نص لوحده من غير [[Write-Host]]). لو مرجعتش حاجة أو حصل فيها error، PowerShell بيعرض [[PS>]] وخلاص.

السطرين اللي بره الفانكشن بيتحسبوا مرة واحدة بس: [[$IsAdmin]] بيسأل ويندوز «اليوزر الحالي ليه دور Administrator؟» ([[[Security.Principal.WindowsPrincipal]]] نوع من .NET، و [[::GetCurrent()]] بيجيب اليوزر الحالي)، و [[$HasGit]] هل git متسطب (و [[[bool]]] بيحوّل النتيجة لـ True أو False).

جوه الفانكشن: [[$ok = $?]] لازم أول سطر، لأن [[$?]] فيها True لو آخر أمر نجح، وأي سطر قبلها هيغيّرها. و [[$code = $LASTEXITCODE]] بيحفظ exit code آخر برنامج، لأن [[git]] جوه الـ prompt هيكتب فوقه، وفي الآخر [[$global:LASTEXITCODE = $code]] بيرجّعه ([[$global:]] يعني المتغير اللي بره الفانكشن، مش نسخة جواها). و [[Split-Path -Leaf $PWD.Path]] آخر جزء من المسار، و [[$PWD]] متغير جاهز فيه الفولدر الحالي. و [[git branch --show-current]] اسم الـ branch، و [[2>$null]] بيرمي رسالة الـ error لو انت مش جوه repo. و [[$Host.UI.RawUI.WindowTitle]] عنوان النافذة أو التاب. و [[+=]] بتزوّد على النص اللي في المتغير، والألوان من [[$PSStyle]] (الدرس اللي فات).

الكود ده بيفضل للنافذة دي بس. عشان يبقى دايم، الصقه في [[$PROFILE]] (افتحه بـ [[code $PROFILE]] أو [[notepad $PROFILE]]، والخطوات في درس «$PROFILE» في «البيئة والإعدادات») وبعدين [[. $PROFILE]].`,
          example: R`$IsAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
$HasGit = [bool](Get-Command git -ErrorAction SilentlyContinue)

function prompt {
    $ok = $?
    $code = $LASTEXITCODE
    $folder = Split-Path -Leaf $PWD.Path
    $branch = if ($HasGit) { git branch --show-current 2>$null }
    $Host.UI.RawUI.WindowTitle = "$folder - PowerShell"
    $p = "$($PSStyle.Foreground.BrightBlack)$(Get-Date -Format HH:mm) $($PSStyle.Foreground.Cyan)$folder"
    if ($branch) { $p += " $($PSStyle.Foreground.Green)($branch)" }
    if ($IsAdmin) { $p += " $($PSStyle.Foreground.Red)[admin]" }
    $arrow = if ($ok) { $PSStyle.Foreground.Green } else { $PSStyle.Foreground.Red }
    $global:LASTEXITCODE = $code
    "$p$arrow > $($PSStyle.Reset)"
}`,
          try: R`الصق الكود في النافذة، وادخل فولدر فيه git repo وفولدر مفيهوش، واكتب [[Get-Item nosuchfile]] وشوف السهم بقى أحمر. وبعدين احفظه في [[$PROFILE]].`,
          practice: [
            { lvl: 'سريع', t: R`أقصر prompt مفيد: [[function prompt { "$(Split-Path -Leaf $PWD)> " }]].`, done: R`الـ prompt بقى اسم الفولدر الحالي بس وبعده [[> ]]، وبيتغيّر لما تعمل [[cd ..]]، ولما تفتح نافذة جديدة بيرجع زي ما كان لأنك محفظتوش في [[$PROFILE]].`, sol: R`~~~powershell
function prompt { "$(Split-Path -Leaf $PWD)> " }
~~~

~~~text الناتج (الـ prompt بعد السطر، وبعد cd ..)
labps11> cd ..
scratchpad>
~~~

**ليه بيشتغل:** PowerShell بينادي فانكشن اسمها [[prompt]] قبل كل سطر، واللي بترجّعه هو اللي بيتكتب. [[$PWD]] الفولدر الحالي، و [[Split-Path -Leaf]] آخر جزء فيه. وبما إنها بتتنادى كل مرة، القيمة بتتحدّث لوحدها بعد [[cd]].

**ليه بيرجع بعد ما تقفل:** الفانكشن اتعرّفت في النافذة دي بس. عشان تفضل، حطها في [[$PROFILE]].

**الغلطة الشائعة:** [[function prompt { Write-Host "$PWD> " }]]: [[Write-Host]] بيطبع بس مبيرجّعش حاجة، فـ PowerShell بيزوّد [[PS>]] الافتراضي بعدها والسطر يبقى فيه prompt مرتين. رجّع النص.` },
            { lvl: 'تطبيق', t: R`زوّد على الـ prompt مدة آخر أمر: [[$last = Get-History -Count 1]]، ولو [[$last.Duration.TotalSeconds]] أكتر من 1 زوّد [[{0:N1}s]] على النص.`, done: R`بعد [[Start-Sleep 2]] الـ prompt بيبين حاجة زي [[2.0s]]، وبعد أمر سريع مبيبينش حاجة. وده في 7 بس: في 5.1 الـ [[HistoryInfo]] مفيهوش [[Duration]] (اتجرّب)، فهناك اطرح [[EndExecutionTime - StartExecutionTime]] بنفسك.`, sol: R`~~~powershell
function prompt {
    $last = Get-History -Count 1
    $d = if ($last.PSObject.Properties['Duration']) { $last.Duration } elseif ($last) { $last.EndExecutionTime - $last.StartExecutionTime }
    $t = if ($d -and $d.TotalSeconds -gt 1) { ' {0:N1}s' -f $d.TotalSeconds } else { '' }
    "$(Split-Path -Leaf $PWD)$t> "
}
~~~

~~~text الناتج (أمر خد 2.04 ثانية، وبعده أمر خد 30 ملي؛ 7.7 و 5.1)
labps11 2.0s>
labps11>
~~~

**إزاي اتجرّب:** في سكربت [[Get-History]] فاضي، فالأمرين اتحطوا بـ [[Add-History]] بوقت بداية ونهاية، وبعدين اتنادت [[prompt]] مباشرة.

**ليه السطر التاني فيه [[elseif]]:** [[$last.PSObject.Properties['Duration']]] رجّع موجود في 7.7 ومش موجود في 5.1 (اتجرّب). فالسطر ده بيشتغل في الاتنين: لو فيه [[Duration]] خده، وإلا اطرح [[EndExecutionTime - StartExecutionTime]] (طرح تاريخين بيطلّع [[TimeSpan]] فيه [[TotalSeconds]]).

**ليه أكتر من ثانية بس:** لو المدة بتظهر بعد كل [[ls]] الـ prompt هيبقى زحمة على الفاضي. الهدف تلاحظ الأوامر البطيئة.` },
            { lvl: 'تحدي', t: R`prompt بيقصّر المسار: [[$HOME]] يبقى [[~]]، ولو المسار أعمق من فولدرين يبين آخر اتنين بس وقبلهم [[...]]، ومن غير ما يبوّظ [[$LASTEXITCODE]] (احفظه أول سطر ورجّعه آخر سطر زي الدرس).`, done: R`في [[C:\Users\you\projects\shop\src\components]] بيبين [[~\...\src\components]]، وفي [[C:\Windows]] بيبين المسار كامل، و [[cmd /c exit 3]] وبعده [[$LASTEXITCODE]] لسه بيطبع 3 رغم إن الـ prompt اشتغل بينهم.`, sol: R`~~~powershell
function prompt {
    $code = $LASTEXITCODE
    $p = $PWD.Path
    if ($p.StartsWith($HOME, [StringComparison]::OrdinalIgnoreCase)) { $p = '~' + $p.Substring($HOME.Length) }
    $parts = $p -split '\\' | Where-Object { $_ }
    if ($parts.Count -gt 3) { $p = '{0}\...\{1}\{2}' -f $parts[0], $parts[-2], $parts[-1] }
    $global:LASTEXITCODE = $code
    "$p> "
}
~~~

نفس منطق التقصير على مسارات مختلفة:

~~~text الناتج (7.7 و 5.1)
C:\Users\student\projects\shop\src\components  ->  ~\...\src\components
C:\Windows                                     ->  C:\Windows
C:\Windows\System32\drivers\etc                ->  C:\...\drivers\etc
C:\Users\student                               ->  ~
~~~

~~~text الناتج: cmd /c exit 3، وبعده الـ prompt اشتغل، وبعده $LASTEXITCODE
3
~~~

**كل حتة:**
- **[[OrdinalIgnoreCase]]:** [[C:\users\student]] و [[C:\Users\student]] نفس الفولدر على ويندوز، فالمقارنة من غير حالة الحروف.
- **[[Where-Object { $_ }]]:** [[~\a]] بعد [[-split]] ممكن يطلّع عنصر فاضي (لو المسار بيخلص بـ [[\]])، فبنشيله قبل ما نعدّ.
- **أكتر من ٣ أجزاء:** [[~\a\b]] ٣ أجزاء فبيبان كامل؛ أعمق من كده أول جزء + [[...]] + آخر اتنين.
- **[[$LASTEXITCODE]]:** لو الـ prompt بيشغّل برنامج (زي [[git]] في المشروع الصغير)، البرنامج ده بيكتب فوق [[$LASTEXITCODE]] وانت مش واخد بالك، فبنحفظه أول سطر ونرجّعه في [[$global:]] آخر سطر.` },
          ],
          flag: "script",
          deep: {
            why: R`الـ prompt الافتراضي بيكتب المسار كله، فلما تبقى في [[C:\Users\ali\Documents\projects\shop\frontend\src]] نص الشاشة بيروح عليه. وأهم معلومة وانت شغال بـ git (انت على أنهي branch) مش ظاهرة، فتعمل commit على main بالغلط. prompt بيوريك اللي محتاجه بس بيوفّر عليك [[git status]] و [[pwd]] كل شوية.`,
            how: R`PowerShell بينادي [[prompt]] بعد كل أمر ويطبع اللي رجع. ولو PSReadLine شغال (وهو شغال افتراضيًا)، بيلوّن آخر [[> ]] في الـ prompt بالأحمر لو السطر اللي بتكتبه فيه غلطة syntax، ولو الحتة دي اتلخبطت مع الـ prompt بتاعك فيه [[Set-PSReadLineOption -PromptText "> "]].

الفانكشن بتتنفذ قبل كل أمر، فلازم تبقى سريعة: [[git branch --show-current]] بياخد ملّي ثواني، لكن [[git status]] على repo كبير ممكن ياخد ثانية كل مرة. وعشان كده [[$IsAdmin]] و [[$HasGit]] بره الفانكشن: بيتحسبوا مرة لما الـ profile يتحمّل، مش مع كل أمر.

[[(Get-Command prompt).ScriptBlock]] بيوريك كود الـ prompt الحالي. والافتراضي بتاع PowerShell هو [["PS $($ExecutionContext.SessionState.Path.CurrentLocation)$('>' * ($NestedPromptLevel + 1)) "]]. ولو عايز ترجع له، افتح نافذة جديدة (أو امسح الكود من الـ profile).

[[git branch --show-current]] محتاج git 2.22 أو أحدث، وفي حالة detached HEAD بيرجع فاضي فالـ branch مش هيظهر، وده مقصود. ولو git مش متسطب، [[2>$null]] لوحدها مش بتخفي error «is not recognized»، وعشان كده [[$HasGit]].

في 5.1 لو عايز ألوان، بدّل [[$PSStyle.Foreground.Green]] بـ [["$([char]27)[32m"]] و [[$PSStyle.Reset]] بـ [["$([char]27)[0m"]]. ولو عايز prompt جاهز بأيقونات من غير ما تكتب كود، ده oh-my-posh (آخر درس في الجزء ده)، بس هو بيعرّف [[prompt]] بتاعته، فاللي يتحمّل الأخير في الـ profile هو اللي بيكسب.`,
            when: R`أول ما تبدأ تشتغل في الترمنال يوميًا، وخصوصًا مع git ومع نوافذ أدمن ([[[admin]]] الأحمر بينبّهك قبل ما تمسح حاجة وانت بصلاحيات عالية). وعنوان النافذة مفيد لما يبقى عندك تابات كتير في Windows Terminal.`,
            mistakes: R`[[$ok = $?]] مش أول سطر، فبتقرا نتيجة سطر جوه الفانكشن مش آخر أمر انت كتبته، والسهم يفضل أخضر دايمًا. أو تطبع الـ prompt بـ [[Write-Host]] من غير ما ترجع نص، فيظهر جنبه [[PS>]]. أو تنسى ترجّع [[$LASTEXITCODE]] فسكربتاتك تقرا 128 بتاعة git. أو تحط أمر بطيء (زي [[git status]] أو طلب من النت) فكل Enter تستنى. أو تحط الكود في profile بتاع 5.1 وانت شغال على 7 (كل نسخة ليها [[$PROFILE]] منفصل).`
          },
          teach: R`## الأول: الـ prompt فانكشن

السطر [[PS C:\Users\ali>]] اللي قبل ما تكتب ده ناتج فانكشن اسمها [[prompt]]، و PowerShell بينادي عليها قبل كل أمر ويطبع النص اللي رجعته. فلو عرّفت فانكشن بنفس الاسم، الـ prompt يبقى بتاعك. والافتراضية دي:

~~~powershell
(Get-Command prompt).ScriptBlock
~~~

~~~text الناتج
"PS $($executionContext.SessionState.Path.CurrentLocation)$('>' * ($nestedPromptLevel + 1)) ";
~~~

يعني [[PS]] والمسار و [[>]]. هنفك المثال سطر سطر. اتشغّل على PowerShell 7.6 (وشلت أكواد الألوان من الناتج أو كتبتها [[ESC]]).

---

## السطرين اللي بره الفانكشن

بيتحسبوا **مرة واحدة** لما الكود يتشغّل، مش مع كل prompt.

### [[$IsAdmin = ...]]

من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[[Security.Principal.WindowsIdentity]::GetCurrent()]] | اليوزر اللي شغّال النافذة دي. [[::]] بتنادي method تبع النوع نفسه |
| [[[Security.Principal.WindowsPrincipal]...]] | حوّله لنوع يقدر يجاوب على «ليك دور كذا؟» |
| [[.IsInRole(...)]] | السؤال نفسه: اليوزر ده ليه الدور ده؟ والإجابة True أو False |
| [[[Security.Principal.WindowsBuiltInRole]::Administrator]] | الدور اللي بنسأل عليه: Administrator، يعني أدمن الجهاز |

النتيجة True أو False. في نافذة عادية طلع [[IsAdmin=False]].

### [[$HasGit = [bool](Get-Command git -ErrorAction SilentlyContinue)]]

- [[Get-Command git]]: لو git متسطب بيرجع الأمر، لو لأ error.
- [[-ErrorAction SilentlyContinue]]: من غير error، يرجع فاضي.
- [[[bool]]]: حاجة موجودة = True، فاضي = False.

جربت: [[[bool](Get-Command git ...)]] طلع True، و [[[bool](Get-Command nosuchcmd ...)]] طلع False.

---

## جوه الفانكشن، سطر سطر

### [[$ok = $?]]

[[$?]] متغير جاهز: True لو **آخر أمر** نجح. لازم يبقى أول سطر، لأن أي سطر قبله هيبقى هو «آخر أمر».

### [[$code = $LASTEXITCODE]]

[[$LASTEXITCODE]] رقم الخروج (exit code) بتاع آخر **برنامج** خارجي (زي git أو node)، و 0 يعني نجح. بنحفظه لأن [[git]] اللي تحت هيكتب فوقه.

### [[$folder = Split-Path -Leaf $PWD.Path]]

[[$PWD]] الفولدر الحالي، و [[.Path]] كنص. و [[Split-Path -Leaf]] آخر جزء بس: [[Split-Path -Leaf "C:\Users\ali\projects\shop"]] رجع [[shop]].

### [[$branch = if ($HasGit) { git branch --show-current 2>$null }]]

- [[if]] هنا بترجع قيمة تتحط في المتغير.
- [[git branch --show-current]]: اسم الـ branch.
- [[2>$null]]: [[2]] رقم مجرى الـ errors، و [[>]] وجّهه، و [[$null]] مكان بيرمي أي حاجة. فبره أي repo الـ error بيختفي والـ branch بيبقى فاضي.

### [[$Host.UI.RawUI.WindowTitle = "$folder - PowerShell"]]

[[$Host]] النافذة نفسها، و [[WindowTitle]] عنوانها (أو اسم التاب في Windows Terminal).

### [[$p = "..."]]

أول النص: الوقت باللون الرمادي ([[BrightBlack]])، و [[Get-Date -Format HH:mm]] الساعة بالـ 24 ساعة، وبعدين اسم الفولدر بالـ Cyan.

### [[if ($branch) { $p += " ...($branch)" }]]

لو فيه branch، [[+=]] تزوّد على آخر النص.

### [[if ($IsAdmin) { $p += " ...[admin]" }]]

نفس الفكرة لـ [[[admin]]] بالأحمر.

### [[$arrow = if ($ok) { ...Green } else { ...Red }]]

لون السهم حسب [[$ok]].

### [[$global:LASTEXITCODE = $code]]

رجّع الرقم اللي حفظناه. [[$global:]] معناها «المتغير اللي بره الفانكشن»، لأن من غيرها هتعمل نسخة جوه الفانكشن تموت معاها.

### [["$p$arrow > $($PSStyle.Reset)"]]

نص لوحده من غير [[Write-Host]] = ده اللي الفانكشن بترجعه = ده الـ prompt. و Reset في الآخر عشان اللي هتكتبه ميتلوّنش.

---

## جربته

~~~text الناتج في فولدر المشروع (فيه git)
ESC[90m09:46 ESC[36mfull stack road map ESC[32m(main)ESC[32m > ESC[0m
~~~

~~~text بعد Get-Item nosuchfile (فشل)
ESC[90m09:46 ESC[36mfull stack road map ESC[32m(main)ESC[31m > ESC[0m
~~~

السهم بقى [[ESC[31m]] أحمر لأن [[$?]] بقت False.

~~~text في $HOME (مفيش git repo)
ESC[90m09:46 ESC[36maliESC[32m > ESC[0m
~~~

مفيش [[(main)]] لأن الـ branch فاضي. وبعدها [[git branch --show-current]] بره repo خلّى [[$LASTEXITCODE]] = [[128]]، وده بالظبط الرقم اللي [[$global:LASTEXITCODE = $code]] بيمنعه يوصل لسكربتاتك.

---

## ملخص

| السطر | ليه |
|---|---|
| [[$ok = $?]] | لون السهم، ولازم أول سطر |
| [[$code = $LASTEXITCODE]] ... [[$global:LASTEXITCODE = $code]] | git ميبوّظش الـ exit code |
| [[Split-Path -Leaf]] | اسم الفولدر بس |
| [[git branch --show-current 2>$null]] | الـ branch، ومن غير error بره repo |
| [[WindowTitle]] | عنوان التاب أو النافذة، وبنكتب فيه اسم الفولدر |
| آخر سطر نص | ده الـ prompt |

## على bash

في bash الـ prompt متغير اسمه [[PS1]] مش فانكشن، زي [[PS1='\w \$ ']]، وفيه [[PROMPT_COMMAND]] لو عايز تشغّل كود قبل كل prompt.

## الخلاصة

~~~text
function prompt   بترجع نص، والنص ده هو الـ prompt
$? أول سطر        وإلا هتقرا نتيجة سطر جوه الفانكشن
$global:          عشان تغيّر المتغير اللي بره
احفظه في $PROFILE  وإلا يروح مع النافذة
~~~`,
          lines: [
            "مرة واحدة: اليوزر الحالي ليه دور Administrator؟ (يعني النافذة أدمن).",
            "مرة واحدة: git متسطب؟ [[[bool]]] بيحوّل الناتج لـ True أو False.",
            "فانكشن اسمها prompt بالظبط، فـ PowerShell يستخدمها بدل الافتراضية.",
            "أول سطر لازم: آخر أمر نجح؟ أي سطر قبله هيغيّر [[$?]].",
            "احفظ exit code آخر برنامج قبل ما git يكتب فوقه.",
            "اسم الفولدر الحالي بس، مش المسار كله.",
            "اسم الـ branch لو git موجود، و [[2>$null]] يخفي الـ error بره أي repo.",
            "اكتب اسم الفولدر في عنوان النافذة أو التاب.",
            "ابدأ النص: الوقت رمادي، واسم الفولدر cyan.",
            "لو فيه branch زوّدها بالأخضر بين قوسين.",
            "لو أدمن زوّد [[[admin]]] بالأحمر.",
            "لون السهم: أخضر لو آخر أمر نجح، أحمر لو فشل.",
            "رجّع الـ exit code زي ما كان للمتغير العام.",
            "النص اللي بيرجع هو الـ prompt، وفي آخره Reset عشان كلامك ميتلوّنش.",
            "قفلة الفانكشن."
          ],
          sol: R`جربته على PowerShell 7.6 (وشلت أكواد الألوان من الناتج عشان يتقري): في فولدر مشروع فيه git طلع [[13:20 full stack road map (main) > ]]، وفي [[$HOME]] طلع [[13:20 ali > ]] من غير branch، وعنوان النافذة بقى [[ali - PowerShell]]. وبعد [[Get-Item nosuchfile]] السهم بقى أحمر ([[ESC[31m]]) لأن [[$?]] بقت False، وأول أمر ناجح بعدها رجّعه أخضر.

وجربت ليه [[$global:LASTEXITCODE = $code]] مهم: من غيره، بعد [[cmd /c exit 3]] والـ prompt، [[$LASTEXITCODE]] بقى [[128]] (الـ exit code بتاع git لما يقول «not a git repository») بدل [[3]]، فأي سكربت بيفحصه بعدها هيتلخبط. ومعاه فضل [[3]].

وعلى Windows PowerShell 5.1 نفس الكود اشتغل وطلع نفس الكلام بس من غير ألوان، لأن [[$PSStyle]] مش موجود فكل الألوان بقت نص فاضي. ولما عملت [[$HasGit]] بـ False، الـ branch اختفى ومفيش error. ولو شلت الشرط ده وgit مش متسطب، [[2>$null]] مش بتخفي [[The term 'git' is not recognized]]، فكان هيطلع قبل كل prompt.`,
          solCode: R`if (-not (Test-Path $PROFILE)) { New-Item $PROFILE -Force }
code $PROFILE
. $PROFILE`
        },
        {
          cmd: "Set-PSReadLineOption -Colors",
          title: "ألوان الكلام وانت بتكتبه",
          desc: R`وانت بتكتب أمر، PSReadLine (الموديول اللي بيدير سطر الكتابة) بيلوّن كل حتة حسب نوعها: اسم الأمر لون، والـ parameters لون، والنصوص لون. [[Set-PSReadLineOption -Colors]] بيغيّر الألوان دي، و [[Get-PSReadLineOption]] بيعرض الإعدادات الحالية كلها ومنها الألوان.

[[-Colors]] بياخد hashtable ([[@{ }]]): كل مفتاح اسم حاجة، وقيمته اللون، وبينهم [[;]]. أهم المفاتيح: [[Command]] اسم الأمر، و [[Parameter]] اللي بيبدأ بشرطة زي [[-Recurse]]، و [[String]] النصوص بين علامات تنصيص، و [[Variable]] المتغيرات، و [[Comment]] التعليقات بعد [[#]]، و [[Number]] الأرقام، و [[Operator]] زي [[-eq]] و [[|]]، و [[Keyword]] زي [[if]] و [[foreach]]، و [[Error]] لون الغلطة (زي الـ [[>]] اللي بيحمر لما السطر فيه غلطة syntax)، و [[InlinePrediction]] لون الاقتراح الباهت (الدرس الجاي).

اللون ممكن يبقى بـ 3 طرق: اسم من ألوان الكونسول الـ 16 زي [["DarkGray"]] و [["Cyan"]]، أو hex زي المواقع [["#FFD700"]]، أو كود ANSI جاهز زي [[$PSStyle.Foreground.BrightRed]] أو [["$([char]27)[38;5;244m"]] (اللون رقم 244 من 256 لون). و [[(Get-PSReadLineOption).CommandColor]] بيرجع الكود الحالي، و [[-replace [char]27, 'ESC']] بيبدّل حرف ESC المخفي بكلمة عشان تشوفه.

الإعداد للنافذة دي بس؛ عشان يفضل حطه في [[$PROFILE]]. وده شغال في 5.1 كمان (PSReadLine 2.0 اللي جاي معاها بيقبل hex)، ماعدا [[InlinePrediction]] لأن الاقتراحات مش موجودة هناك.`,
          example: R`Get-PSReadLineOption
Set-PSReadLineOption -Colors @{ Command = "#FFD700"; Parameter = "DarkGray"; String = "#CE9178"; Variable = "Cyan"; Comment = "#6A9955" }
Set-PSReadLineOption -Colors @{ Error = $PSStyle.Foreground.BrightRed; InlinePrediction = "$([char]27)[38;5;244m" }
(Get-PSReadLineOption).CommandColor -replace [char]27, 'ESC'`,
          try: R`لوّن الأوامر بلون VS Code ([["#DCDCAA"]]) والـ parameters رمادي، واكتب [[Get-ChildItem -Path . -Filter "*.json" # test]] من غير Enter وشوف كل حتة بلونها.`,
          practice: [
            { lvl: 'سريع', t: R`اطبع كل ألوان PSReadLine الحالية بشكل مقروء: [[(Get-PSReadLineOption).PSObject.Properties | Where-Object Name -like '*Color' | ForEach-Object { '{0,-24} {1}' -f $_.Name, ($_.Value -replace [char]27, 'ESC') }]].`, done: R`لستة كل سطر فيها اسم زي [[CommandColor]] وجنبه كود زي [[ESC[93m]]: في 7.7 (PSReadLine 2.4.5) ١٩ لون، وفي 5.1 (2.0.0) ١٥ بس، والفرق ألوان جت في نسخ أحدث زي [[InlinePredictionColor]].`, sol: R`~~~powershell
(Get-PSReadLineOption).PSObject.Properties | Where-Object Name -like '*Color' |
    ForEach-Object { '{0,-24} {1}' -f $_.Name, ($_.Value -replace [char]27, 'ESC') }
~~~

~~~text الناتج (7.7، PSReadLine 2.4.5: ١٩ لون)
ContinuationPromptColor  ESC[37m
DefaultTokenColor        ESC[37m
CommentColor             ESC[32m
KeywordColor             ESC[92m
StringColor              ESC[36m
OperatorColor            ESC[90m
VariableColor            ESC[92m
CommandColor             ESC[93m
ParameterColor           ESC[90m
TypeColor                ESC[37m
NumberColor              ESC[97m
MemberColor              ESC[37m
EmphasisColor            ESC[96m
ErrorColor               ESC[91m
SelectionColor           ESC[30;47m
InlinePredictionColor    ESC[97;2;3m
ListPredictionColor      ESC[33m
ListPredictionSelectedColor ESC[48;5;238m
ListPredictionTooltipColor ESC[97;2;3m
~~~

في 5.1 (PSReadLine 2.0.0) أول ١٥ بس، من غير الأربعة بتوع الاقتراحات (Prediction)، و [[MemberColor]] هناك [[ESC[97m]].

**اقرا الأكواد:** [[93]] أصفر فاتح (الأوامر)، [[90]] رمادي (الـ parameters)، [[36]] سماوي (النصوص). [[30;47]] = حروف سودا على خلفية بيضا (التحديد). [[97;2;3]] = أبيض، و [[2]] باهت، و [[3]] مايل: ده شكل الاقتراح الرمادي اللي بيظهر وانت بتكتب. و [[48;5;238]] = خلفية رقم 238 من جدول الـ 256 لون.

**ليه [[PSObject.Properties]]:** بيدّيك كل خصايص الـ object كلستة (اسم وقيمة)، فتقدر تفلترهم بالاسم بدل ما تكتب ١٩ سطر.` },
            { lvl: 'تطبيق', t: R`حط ثيمك في hashtable اسمه [[$theme]] وطبّقه بـ [[Set-PSReadLineOption -Colors $theme]]، وجرّب نفس السطر في powershell 5.1 ومعاه مفتاح [[InlinePrediction]].`, done: R`في 7 بيشتغل. وفي 5.1 بيطلع [['InlinePrediction' is not a valid color property]]، فالمفتاح ده يتحط بس لو [[(Get-Module PSReadLine).Version]] 2.1 أو أحدث. والألوان بالـ hex زي [["#FFD700"]] شغالة في الاتنين، و [[CommandColor]] بعدها بيبقى [[ESC[38;2;255;215;0m]].`, sol: R`~~~powershell
$theme = @{ Command = '#FFD700'; Parameter = '#87CEEB'; String = '#98FB98'; Comment = '#808080' }
Set-PSReadLineOption -Colors $theme
(Get-PSReadLineOption).CommandColor -replace [char]27, 'ESC'
Set-PSReadLineOption -Colors @{ InlinePrediction = '#606060' }
~~~

~~~text الناتج (7.7)
ESC[38;2;255;215;0m
~~~

~~~text الناتج (5.1، PSReadLine 2.0.0)
ESC[38;2;255;215;0m
Set-PSReadLineOption : 'InlinePrediction' is not a valid color property
~~~

**ليه:** مفاتيح الـ hashtable أسامي الألوان من غير كلمة [[Color]] ([[Command]] مش [[CommandColor]]). اللون بالـ hex اتحوّل لكود [[38;2;R;G;B]] (لون كامل 24-bit): [[FF]]=255 و [[D7]]=215 و [[00]]=0. والـ hex شغّال في الاتنين.

**[[InlinePrediction]] اتضاف في 2.1**، فـ 2.0.0 مش عارفه. في بروفايل للنسختين:

~~~powershell
if ((Get-Module PSReadLine).Version -ge [version]'2.1') { $theme.InlinePrediction = '#606060' }
~~~

**الغلطة الشائعة:** تكتب [["FFD700"]] من غير [[#]]. PSReadLine بيقبل الـ hex بس لو بيبدأ بـ [[#]]، وإلا بيفتكره كود ESC جاهز.` },
            { lvl: 'تحدي', t: R`فانكشن [[Set-Theme]] بتاخد dark أو light: كل ثيم hashtable لألوان PSReadLine ولون الفولدرات في [[$PSStyle.FileInfo.Directory]]، والاختيار بيتحفظ في ملف [[$HOME\.shell-theme]]، والبروفايل بيقراه ويطبّقه أول ما النافذة تفتح.`, done: R`بعد [[Set-Theme light]] وفتح نافذة جديدة الثيم لسه light، و [[Get-Content $HOME\.shell-theme]] بيطبع light، ولو مسحت الملف البروفايل بيرجع لـ dark من غير error.`, sol: R`~~~powershell theme-switch.ps1
# theme-switch.ps1 (جزء البروفايل)
$ThemeFile = if ($env:LAB_THEME_FILE) { $env:LAB_THEME_FILE } else { "$HOME\.shell-theme" }
$Themes = @{
    dark  = @{ Colors = @{ Command = '#FFD700'; Parameter = '#87CEEB'; String = '#98FB98' }; Dir = "$([char]27)[38;2;79;195;247m" }
    light = @{ Colors = @{ Command = '#8B4513'; Parameter = '#00008B'; String = '#006400' }; Dir = "$([char]27)[38;2;0;0;139m" }
}
function Set-Theme {
    param([ValidateSet('dark', 'light')][string]$Name, [switch]$NoSave)
    Set-PSReadLineOption -Colors $Themes[$Name].Colors
    if ($PSStyle) { $PSStyle.FileInfo.Directory = $Themes[$Name].Dir }
    if (-not $NoSave) { Set-Content $ThemeFile $Name }
}
$saved = if (Test-Path $ThemeFile) { (Get-Content $ThemeFile -Raw).Trim() } else { '' }
if ($Themes.ContainsKey($saved)) { Set-Theme $saved -NoSave } else { Set-Theme dark -NoSave }
~~~

~~~text الناتج (كل سطر نافذة جديدة بتحمّل الملف، و CommandColor بيبين الثيم؛ 7.7 و 5.1)
start: ESC[38;2;255;215;0m
after Set-Theme light: ESC[38;2;139;69;19m
saved: light
new window: ESC[38;2;139;69;19m
file deleted: ESC[38;2;255;215;0m
garbage in file: ESC[38;2;255;215;0m
~~~

**اتجرّب على ملف تجربة:** [[$env:LAB_THEME_FILE]] بيخلي الملف في فولدر التجربة بدل [[$HOME]]، والسطر ده ملوش لازمة في البروفايل الحقيقي (من غيره بيروح لـ [[$HOME\.shell-theme]]).

**كل حتة:**
- **[[-NoSave]] وقت التحميل:** البروفايل بيطبّق الثيم المحفوظ من غير ما يكتب الملف تاني في كل نافذة.
- **[[ContainsKey($saved)]]:** الملف ممسوح ([['']]) أو فيه كلام غلط ([[neon]]): الاتنين رجعوا dark من غير error.
- **[[if ($PSStyle)]]:** لون الفولدرات في 7 بس؛ في 5.1 ألوان PSReadLine بس اللي بتتغيّر.
- **[[ValidateSet]]:** [[Set-Theme blue]] بيطلع error واضح فيه الاختيارات الصح، و Tab بيكمّل الاسم.` },
          ],
          deep: {
            why: R`الألوان الافتراضية معمولة لخلفية سودا، فعلى ثيم فاتح ممكن الـ parameters الرمادي متتقريش. ولما ألوان الترمنال تبقى زي ألوان الـ editor بتاعك، عينك بتتعود على نفس المعنى في المكانين. والتلوين نفسه بيكشف الغلط بدري: لو النص فضل بلون الـ String لآخر السطر، يبقى نسيت تقفل علامة التنصيص.`,
            how: R`PSReadLine بيعمل parse للسطر مع كل حرف بتكتبه، ويلوّن كل token حسب نوعه. فالتلوين «فاهم» الكود: [[ls]] لوحدها بلون Command، لكن [["ls"]] بين علامات تنصيص بلون String.

[[Get-PSReadLineOption]] بيعرض كل لون باسم المفتاح + [[Color]] ([[CommandColor]] و [[StringColor]] ...)، والقيمة نفسها كود ANSI فبتظهر ملوّنة مش مقروءة، وعشان كده [[-replace]]. وفيه كمان [[Selection]] لون الكلام اللي محدده، و [[Emphasis]] لون الكلمة اللي بتدوّر عليها في Ctrl+R، و [[ContinuationPrompt]] لون [[>>]] في الأوامر اللي على كذا سطر، و [[ListPrediction]] و [[ListPredictionSelected]] ألوان قايمة الاقتراحات.

الألوان بالاسم (الـ 16) بتتغير حسب ثيم الترمنال: «Cyan» في ثيم Campbell غير «Cyan» في ثيم One Half Dark، أما hex بيطلع نفس اللون في أي ثيم. فلو عايز تغيّر شكل الترمنال كله، غيّر ثيم Windows Terminal نفسه (شوف درس الثيمات في تاب «اختصارات النظام») والـ 16 لون هيتغيروا مع بعض، واستخدم hex للحاجات اللي عايزها ثابتة.

ملحوظة على الأسامي: [["Cyan"]] بيطلع [[ESC[96m]] (الـ cyan الفاتح)، و [["DarkCyan"]] هو العادي [[ESC[36m]]. يعني أسامي الكونسول من غير Dark هي النسخ الفاتحة.`,
            when: R`مرة واحدة لما تظبط الترمنال بتاعك، أو لما تغيّر ثيم الترمنال لفاتح أو غامق وتلاقي حاجة مش مقروءة.`,
            mistakes: R`تكتب المفتاح زي اسم الخاصية في Get-PSReadLineOption ([[CommandColor]] بدل [[Command]]) أو تزوّد حرف ([[Commands]]) فيطلع «is not a valid color property». أو تغيّر الألوان وتستغرب إنها راحت لما فتحت نافذة جديدة (لازم [[$PROFILE]]). أو تختار لون للـ Parameter قريب من الخلفية فمتشوفوش. أو تحط [[InlinePrediction]] في profile بتاع 5.1: PSReadLine 2.0 مفيهوش المفتاح ده فبيطلع [['InlinePrediction' is not a valid color property]].`
          },
          teach: R`## الأول: ألوان السطر اللي لسه بتكتبه

PSReadLine هو الموديول اللي بيدير سطر الكتابة في PowerShell، وبيلوّن الكلام **وانت بتكتبه** حسب نوعه. المثال: اعرض الإعدادات، غيّر ألوان، واقرا اللون الحالي. اتشغّل على PowerShell 7.6 (PSReadLine 2.4.5) وعلى 5.1 (PSReadLine 2.0.0).

---

## ١. [[Get-PSReadLineOption]]

بيعرض كل إعدادات PSReadLine، ومنها خانة لكل لون باسم + [[Color]]: [[CommandColor]] و [[ParameterColor]] و [[StringColor]]... وقيمها أكواد ANSI (درس $PSStyle)، فالترمنال بيعرضها ملوّنة مش مقروءة.

---

## ٢. [[Set-PSReadLineOption -Colors @{ ... }]]

[[-Colors]] بياخد hashtable ([[@{ }]]): مفتاح = نوع الكلام، والقيمة = اللون، و [[;]] بينهم.

| المفتاح | بيلوّن | مثال |
|---|---|---|
| [[Command]] | اسم الأمر | [[Get-ChildItem]] |
| [[Parameter]] | اللي بيبدأ بشرطة | [[-Recurse]] |
| [[String]] | النصوص | [["hello"]] |
| [[Variable]] | المتغيرات | [[$x]] |
| [[Comment]] | التعليقات | [[# test]] |

### اللون يتكتب ٣ طرق

| الطريقة | مثال | بيبقى الكود |
|---|---|---|
| hex زي المواقع | [["#FFD700"]] | [[ESC[38;2;255;215;0m]] |
| اسم من الـ 16 لون | [["DarkGray"]] | [[ESC[90m]] |
| كود ANSI جاهز | [[$PSStyle.Foreground.BrightRed]] | [[ESC[91m]] |

جربت المثال وقريت كل لون:

~~~text الناتج
Command:  ESC[38;2;255;215;0m
Param:    ESC[90m
String:   ESC[38;2;206;145;120m
Var:      ESC[96m
Comment:  ESC[38;2;106;153;85m
Error:    ESC[91m
Inline:   ESC[38;5;244m
~~~

[["#CE9178"]] بقى [[206;145;120]] لأن CE بالعشري 206، و 91 = 145، و 78 = 120. وده لون النصوص في VS Code.

> [["Cyan"]] طلع [[ESC[96m]]، يعني Cyan **الفاتح**. في أسامي الكونسول، اللي من غير [[Dark]] هو الفاتح.

---

## ٣. السطر التالت

~~~powershell
Set-PSReadLineOption -Colors @{ Error = $PSStyle.Foreground.BrightRed; InlinePrediction = "$([char]27)[38;5;244m" }
~~~

- [[Error]]: لون الحتة اللي بتحمر لما السطر فيه غلطة syntax.
- [[InlinePrediction]]: لون الاقتراح الباهت (الدرس الجاي).
- [["$([char]27)[38;5;244m"]]: كود بإيدك. [[[char]27]] هو ESC، و [[38;5;244]] يعني «لون الكلام من جدول الـ 256 لون، رقم 244» (رمادي).

---

## ٤. [[(Get-PSReadLineOption).CommandColor -replace [char]27, 'ESC']]

1. [[(Get-PSReadLineOption)]]: الإعدادات.
2. [[.CommandColor]]: لون الأوامر.
3. [[-replace [char]27, 'ESC']]: بدّل حرف ESC المخفي بكلمة تتقري.

~~~text الناتج
ESC[38;2;255;215;0m
~~~

---

## الغلطات بتطلع إيه

~~~text مفتاح غلط (Commands بدل Command)
'Commands' is not a valid color property
~~~

~~~text لون غلط
'Reddish' is not a valid color value.  It must be a ConsoleColor, ANSI escape sequence, or RGB value with optional leading '#'.
~~~

وعلى 5.1 (PSReadLine 2.0.0): الافتراضي لـ CommandColor طلع [[ESC[93m]] (أصفر فاتح)، والـ hex اشتغل عادي، لكن [[InlinePrediction]] طلع [['InlinePrediction' is not a valid color property]] لأن الاقتراحات مش موجودة في 2.0.

## على bash

مفيش تلوين للسطر وانت بتكتبه في bash العادي؛ ده محتاج إضافات زي [[ble.sh]]، وفي zsh إضافة [[zsh-syntax-highlighting]]. (من الـ docs.)

## الخلاصة

~~~text
-Colors @{ Key = Color }   المفتاح من غير كلمة Color في الآخر
"#RRGGBB"                  ثابت في أي ثيم
"Cyan" من الـ 16            بيتغير مع ثيم الترمنال
InlinePrediction           PowerShell 7 بس
~~~`,
          lines: [
            "اعرض الإعدادات الحالية كلها، ومنها لون كل نوع.",
            "غيّر ٥ ألوان مرة واحدة: hex زي المواقع، أو اسم لون من الـ 16.",
            "لون الغلطة من [[$PSStyle]]، ولون الاقتراح بكود ANSI (اللون 244 من 256).",
            "اقرا لون الأوامر الحالي، و [[-replace]] يبدّل حرف ESC المخفي بكلمة تتقري."
          ],
          sol: R`[[Set-PSReadLineOption -Colors @{ Command = "#DCDCAA"; Parameter = "DarkGray" }]] وبعدين اكتب السطر: [[Get-ChildItem]] هيبان أصفر فاتح، و [[-Path]] و [[-Filter]] رمادي، و [["*.json"]] بلون الـ String، و [[# test]] بلون الـ Comment. التغيير بيبان على طول على اللي بتكتبه، مش محتاج Enter.

جربت المثال على PSReadLine 2.4.5 (اللي جاي مع PowerShell 7.6) وطلّعت الأكواد: [["#FFD700"]] بقت [[ESC[38;2;255;215;0m]] (لون 24-bit: أحمر 255 وأخضر 215 وأزرق 0)، و [["DarkGray"]] بقت [[ESC[90m]]، و [["Cyan"]] بقت [[ESC[96m]]، و [[InlinePrediction]] بقت [[ESC[38;5;244m]]. ولو كتبت مفتاح غلط زي [[Commands]] بيطلع [['Commands' is not a valid color property]]، ولو لون غلط زي [["Reddish"]] بيطلع [['Reddish' is not a valid color value. It must be a ConsoleColor, ANSI escape sequence, or RGB value with optional leading '#'.]]`,
          solCode: R`Set-PSReadLineOption -Colors @{ Command = "#DCDCAA"; Parameter = "DarkGray" }
(Get-PSReadLineOption).CommandColor -replace [char]27, 'ESC'`
        },
        {
          cmd: "PredictionViewStyle",
          title: "اقتراحات من أوامرك القديمة و Tab بقايمة",
          desc: R`PSReadLine في PowerShell 7 بيقترح عليك أمر كامل من اللي كتبته قبل كده وانت لسه بتكتب أول حروفه (اسمها Predictive IntelliSense): الاقتراح بيظهر باهت بعد المؤشر، والسهم يمين يقبله. ومعاه شوية اختصارات بتخلي Tab والأسهم أذكى.

[[-PredictionSource]] الاقتراحات جاية منين: [[History]] من تاريخ أوامرك بس، و [[HistoryAndPlugin]] التاريخ + أي plugin متسطب (محتاج PowerShell 7.2 أو أحدث)، و [[None]] تقفلها. و [[-PredictionViewStyle]] شكلها: [[InlineView]] سطر باهت بعد المؤشر (الافتراضي)، و [[ListView]] قايمة تحت السطر تختار منها بالأسهم وجنب كل اقتراح مصدره زي [[[History]]]. و F2 بيبدّل بين الشكلين وانت بتكتب.

[[Set-PSReadLineKeyHandler]] بيربط زرار بوظيفة: [[-Key Tab -Function MenuComplete]] يخلي Tab يعرض قايمة بكل الاختيارات تتحرك فيها بالأسهم، بدل ما يلف عليهم واحد واحد (نفس Ctrl+Space). و [[HistorySearchBackward]] على السهم فوق: لو كتبت [[git]] وضغطت فوق، يجيبلك آخر أوامر كانت بتبدأ بـ git بس، ولو السطر فاضي بيشتغل عادي. و [[HistorySearchForward]] نفس الحكاية للسهم تحت. و [[(Get-Module PSReadLine).Version]] بيقولك نسخة PSReadLine.

النسخ مهمة هنا: الاقتراحات ظهرت في PSReadLine 2.1، و [[ListView]] و [[HistoryAndPlugin]] في 2.2، وبقت شغالة لوحدها من 2.2.6. و PowerShell 7.6.6 كان معاه 2.4.5، لكن Windows PowerShell 5.1 جاي بـ 2.0.0 اللي مفيهوش اقتراحات خالص و [[-PredictionSource]] بيطلع فيه error. وكل ده للنافذة دي بس، فحطه في [[$PROFILE]].`,
          example: R`Get-PSReadLineOption | Select-Object PredictionSource, PredictionViewStyle
Set-PSReadLineOption -PredictionSource HistoryAndPlugin
Set-PSReadLineOption -PredictionViewStyle ListView
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete
Set-PSReadLineKeyHandler -Key UpArrow -Function HistorySearchBackward
Set-PSReadLineKeyHandler -Key DownArrow -Function HistorySearchForward
(Get-Module PSReadLine).Version`,
          try: R`شغّل السطور، واكتب [[git]] بس وشوف القايمة واتحرك فيها بالأسهم. وبعدين اضغط F2 وارجع للشكل الـ Inline واقبل الاقتراح بالسهم يمين. وبعدين جرّب Tab بعد [[Get-Net]].`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-Module PSReadLine -ListAvailable | Select-Object Version, ModuleBase]] من pwsh ومن powershell.`, done: R`من pwsh غالبًا نسختين: واحدة 2.2 أو أحدث (7.7 جاي بـ 2.4.5) و 2.0.0 بتاعة 5.1، ومن powershell نسخة 2.0.0 بس. والنسخة دي هي اللي بتقرر الاقتراحات شغالة ولا لأ.`, sol: R`~~~powershell
Get-Module PSReadLine -ListAvailable | Select-Object Version, ModuleBase
~~~

~~~text الناتج من pwsh 7.7 (مسطّب من الـ Store)
Version ModuleBase
------- ----------
2.4.5   C:\program files\windowsapps\microsoft.powershell_7.7.1.0_x64__8wekyb3d8bbwe\Modules\PSReadLine
2.0.0   C:\Program Files\WindowsPowerShell\Modules\PSReadLine\2.0.0
~~~

~~~text الناتج من powershell 5.1
Version ModuleBase
------- ----------
2.0.0   C:\Program Files\WindowsPowerShell\Modules\PSReadLine\2.0.0
~~~

**ليه 7 بيشوف نسختين:** PSModulePath بتاع 7 فيه فولدر الموديولات بتاعه **وكمان** فولدر 5.1 (عشان تقدر تستخدم موديولات قديمة)، فبيلاقي الاتنين ويحمّل الأحدث. 5.1 مبيشوفش فولدر 7.

**ليه ده مهم:** الاقتراحات (Prediction) جت في 2.1 وبقت [[ListView]] في 2.2. يعني نفس سطر البروفايل بيشتغل في 7 وبيطلع error في 5.1، إلا لو حطيته جوه [[if]] على النسخة (التمرين التالت).

لو عايز الاقتراحات في 5.1 كمان: [[Install-Module PSReadLine -Scope CurrentUser -Force]] بيسطّب نسخة أحدث لليوزر (من التوثيق؛ متسطّبش هنا).` },
            { lvl: 'تطبيق', t: R`اقبل الاقتراح كلمة كلمة بدل ما تقبله كله: [[Set-PSReadLineKeyHandler -Chord Ctrl+f -Function AcceptNextSuggestionWord]]، واتأكد بـ [[Get-PSReadLineKeyHandler -Chord Ctrl+f]].`, done: R`التاني بيطبع الزرار وجنبه [[AcceptNextSuggestionWord]] (لو الكيبورد على عربي ممكن يكتب اسم الزرار بالحرف العربي اللي في نفس المكان)، ولما تكتب [[git]] ويظهر اقتراح طويل كل Ctrl+f بيقبل كلمة واحدة. وفي 5.1 الوظيفة دي مش موجودة، و [[-Chord]] مش parameter في [[Get-PSReadLineKeyHandler]].`, sol: R`~~~powershell
Set-PSReadLineKeyHandler -Chord Ctrl+f -Function AcceptNextSuggestionWord
Get-PSReadLineKeyHandler -Chord Ctrl+f
~~~

~~~text الناتج (7.7، والكيبورد كان على عربي)
Key    Function
---    --------
Ctrl+ب AcceptNextSuggestionWord
~~~

**[[Ctrl+ب]]:** PSReadLine بيطبع اسم الزرار حسب لغة الكيبورد الحالية، و [[ب]] هي الحرف اللي على زرار F في الكيبورد العربي. الربط نفسه على الزرار الفعلي، فشغّال بأي لغة.

**إزاي بيشتغل:** وانت بتكتب [[git]] ويظهر اقتراح رمادي زي [[git commit -m "fix login"]]، السهم اليمين ([[→]]) بيقبله كله، و Ctrl+f بيقبل كلمة واحدة بس ([[commit]])، فتاخد أول الأمر وتكمّل الباقي بإيدك.

~~~text الناتج في 5.1
Set-PSReadLineKeyHandler : Cannot validate argument on parameter 'Function'. The argument "AcceptNextSuggestionWord" does not belong to the set "Abort,AcceptAndGetNext,..." ...
Get-PSReadLineKeyHandler : A parameter cannot be found that matches parameter name 'Chord'.
~~~

الرسالة الأولى فيها لستة كل الوظايف اللي 2.0.0 يعرفها، ومفيهاش أي حاجة فيها [[Suggestion]]. و [[-Chord]] مش موجود في [[Get-PSReadLineKeyHandler]] بتاع 2.0.0؛ هناك [[Get-PSReadLineKeyHandler -Bound | Where-Object Key -eq 'Ctrl+f']].` },
            { lvl: 'تحدي', t: R`بروفايل آمن للنسختين: كل سطور الاقتراحات جوه [[if ((Get-Module PSReadLine).Version -ge [version]'2.2') { }]]، وزوّد [[-AddToHistoryHandler]] بيرفض أي سطر بيبدأ بمسافة (زي bash)، وللباقي يرجّع [[[Microsoft.PowerShell.PSConsoleReadLine]::GetDefaultAddToHistoryOption($line)]] عشان فلتر الأسرار الافتراضي ميضيعش.`, done: R`powershell 5.1 بيفتح من غير ولا سطر أحمر. وفي 7: سطر بيبدأ بمسافة مبيظهرش بسهم فوق، و [[(Get-PSReadLineOption).AddToHistoryHandler.Invoke('echo token1')]] لسه بيرجّع [[MemoryOnly]] و [[Invoke('git status')]] بيرجّع [[MemoryAndFile]].`, sol: R`~~~powershell
# predictions.ps1 (جزء البروفايل)
if ((Get-Module PSReadLine).Version -ge [version]'2.2') {
    Set-PSReadLineOption -PredictionSource History -PredictionViewStyle ListView
}
Set-PSReadLineOption -AddToHistoryHandler {
    param([string]$line)
    if ($line.StartsWith(' ')) { return $false }
    [Microsoft.PowerShell.PSConsoleReadLine]::GetDefaultAddToHistoryOption($line)
}
~~~

~~~text الناتج: (Get-PSReadLineOption).AddToHistoryHandler.Invoke(...) بعد ما الجزء ده اتحمّل (7.7 و 5.1)
[ ls -la]     -> False
[echo token1] -> MemoryOnly
[git status]  -> MemoryAndFile
~~~

وفي 5.1 الـ [[if]] اتعدّى (2.0.0 أقل من 2.2) والملف اتحمّل من غير ولا سطر أحمر.

**كل حتة:**
- **[[return $false]]:** السطر اللي بيبدأ بمسافة مبيتحفظش خالص، لا في الملف ولا في سهم فوق. ده نفس عادة bash ([[HISTCONTROL=ignorespace]]): لما تكتب حاجة حساسة، ابدأها بمسافة.
- **[[GetDefaultAddToHistoryOption]]:** أول ما تحط handler بتاعك، الافتراضي (اللي بيمسك [[token]] و [[password]]) بيتشال. السطر ده بينادي الافتراضي للباقي، فـ [[echo token1]] لسه [[MemoryOnly]]. ومن غير السطر ده كان هيبقى [[MemoryAndFile]] ويتكتب في الملف.
- **ليه الاختبار بـ [[' ls -la']] مش بحاجة فيها كلمة سر:** الافتراضي لوحده بيرجّع [[MemoryAndFile]] لـ [[' ls -la']] (اتجرّب)، فلما يرجع [[False]] نعرف إن قاعدة المسافة بتاعتنا هي اللي اشتغلت.

**ملحوظة من التجربة:** سطر [[-PredictionSource]] في سكربت ناتجه رايح لملف بيطلع [[The predictive suggestion feature cannot be enabled because the console output doesn't support virtual terminal processing or it's redirected]]. في نافذة عادية مبيحصلش، بس لو البروفايل بيتحمّل في سياق من غير شاشة، زوّد [[-and -not [Console]::IsOutputRedirected]] على الشرط (المشروع المتوسط التاني بيعمل كده).` },
          ],
          deep: {
            why: R`أغلب اللي بتكتبه في الترمنال كتبته قبل كده: [[npm run dev]] و [[git push origin main]] و [[docker compose up -d]]. الاقتراحات بتكمّلهولك من أول حرفين، والـ ListView بيوريك كذا أمر قديم مرة واحدة بدل ما تفضل تضغط فوق عشرين مرة. و Tab بالقايمة بيوريك كل الاختيارات بدل ما تخمّن.`,
            how: R`اقتراحات History جاية من ملف التاريخ الدائم بتاع PSReadLine (مكانه في [[(Get-PSReadLineOption).HistorySavePath]]، درس «History والاختصارات»)، مش من [[Get-History]] بتاع الجلسة، فبتلاقي أوامر من أيام فاتت.

الـ plugins موديولات بتضيف مصادر اقتراحات، زي [[CompletionPredictor]] اللي بيقترح من الحاجات اللي Tab بيكمّلها، و [[Az.Tools.Predictor]] لأوامر Azure. بتشتغل مع [[HistoryAndPlugin]] أو [[Plugin]] وفي 7.2 وأحدث بس.

السهم يمين بيقبل الاقتراح كله (الوظيفة [[ForwardChar]] بتقبله لما المؤشر يبقى في آخر السطر). ولو عايز كلمة كلمة، توثيق Microsoft بيقترح تربط زرار بـ [[ForwardWord]]: [[Set-PSReadLineKeyHandler -Chord "Ctrl+f" -Function ForwardWord]].

[[Get-PSReadLineKeyHandler]] بيعرض كل الاختصارات المربوطة، و Ctrl+Alt+? بيعرضها وانت بتكتب. و [[Set-PSReadLineOption -EditMode Emacs]] بيخلي الاختصارات زي bash (Ctrl+A أول السطر و Ctrl+E آخره)، بس بيمسح أي ربط عملته قبله، فحطه الأول في الـ profile.

في 5.1 تقدر تحدّث PSReadLine بـ [[Install-Module PSReadLine -Scope CurrentUser -Force]] (ولو طلع error حدّث PowerShellGet الأول)، فتاخد اقتراحات History بس، من غير plugins. والأسهل تستخدم PowerShell 7.`,
            when: R`أول ما تسطّب PowerShell 7 وتبدأ تستخدمه يوميًا. والـ ListView مفيد في أول أسابيع لما بتنسى الأوامر، وبعد ما تحفظها ممكن ترجع للـ Inline لأنه أهدى.`,
            mistakes: R`تحط [[-PredictionSource]] في profile بيتشغّل كمان لما برنامج يشغّل pwsh والناتج رايح لملف، فيطلع error «console output doesn't support virtual terminal processing» كل مرة، و [[-ErrorAction SilentlyContinue]] مش بيخفيه؛ حطه جوه [[try { } catch { }]] (الـ solCode). أو تنقل نفس الـ profile لـ 5.1 فيطلع «A parameter cannot be found». أو تستغرب إن الاقتراحات مش بتظهر في PowerShell ISE (مفيهوش PSReadLine). أو تنسى إن الاقتراحات من تاريخك، فلو كتبت باسورد في أمر قبل كده ممكن يظهر مقترح قدام حد؛ امسحه من ملف التاريخ.`
          },
          teach: R`## الأول: نوعين إعدادات

المثال ٧ سطور: [[Set-PSReadLineOption]] بيغيّر **إعداد** (الاقتراحات جاية منين وشكلها)، و [[Set-PSReadLineKeyHandler]] بيربط **زرار** بوظيفة. والأول والأخير عرض بس.

اتشغّل على PowerShell 7.6.6 (PSReadLine 2.4.5). وخلي بالك: الاقتراحات بتشتغل في نافذة ترمنال حقيقية بس، فلما شغّلت السطور من سكربت ناتجه رايح لملف، سطر الـ PredictionSource طلع error (تحت).

---

## ١. [[Get-PSReadLineOption | Select-Object PredictionSource, PredictionViewStyle]]

~~~text الناتج (من سكربت ناتجه رايح لملف)
PredictionSource PredictionViewStyle
---------------- -------------------
            None          InlineView
~~~

[[None]] هنا لأن الناتج مش رايح لشاشة. في نافذة عادية على 7.6 المفروض تلاقيه شغال: ملف [[Changes.txt]] اللي جاي مع PSReadLine مكتوب فيه تحت 2.2.6 «Enable Predictive Intellisense by default»، والتوثيق بيقول المصدر الافتراضي [[HistoryAndPlugin]] على PowerShell 7.2 وأحدث.

## ٢. [[Set-PSReadLineOption -PredictionSource HistoryAndPlugin]]

| القيمة | الاقتراحات من |
|---|---|
| [[None]] | مفيش اقتراحات خالص وانت بتكتب |
| [[History]] | الأوامر اللي كتبتها قبل كده |
| [[Plugin]] | موديولات بتقترح (محتاج 7.2+) |
| [[HistoryAndPlugin]] | الاتنين مع بعض: التاريخ والموديولات |

وده الـ error اللي طلع في السكربت:

~~~text الناتج
The predictive suggestion feature cannot be enabled because the console output doesn't support virtual terminal processing or it's redirected.
~~~

يعني «الناتج مش رايح لترمنال بيفهم الألوان». في نافذة عادية مفيش المشكلة دي. وعشان كده الـ solCode حاطه جوه [[try { } catch { }]]: لو فشل، يكمّل باقي الـ profile.

## ٣. [[Set-PSReadLineOption -PredictionViewStyle ListView]]

| القيمة | الشكل |
|---|---|
| [[InlineView]] | اقتراح واحد باهت بعد المؤشر، والسهم يمين يقبله |
| [[ListView]] | قايمة تحت السطر، تتحرك فيها بالأسهم |

و F2 بيبدّل بين الاتنين وانت بتكتب.

---

## ٤ لـ ٦. [[Set-PSReadLineKeyHandler -Key ... -Function ...]]

| الحتة | معناها |
|---|---|
| [[-Key Tab]] | الزرار اللي هتغيّر وظيفته |
| [[-Function MenuComplete]] | الوظيفة اللي هيعملها |

بعد التلات سطور، [[Get-PSReadLineKeyHandler -Bound]] (الأزرار المربوطة) طلع:

~~~text الناتج
Key        Function              Description
---        --------              -----------
RightArrow ForwardChar           Move the cursor forward one character
UpArrow    HistorySearchBackward Search for the previous item in the history that starts with the current input - like PreviousHistory if the input is empty
DownArrow  HistorySearchForward  Search for the next item in the history that starts with the current input - like NextHistory if the input is empty
Tab        MenuComplete          Complete the input if there is a single completion, otherwise complete the input by selecting from a menu of possible completions.
F2         SwitchPredictionView  Switch between the inline and list prediction views.
~~~

الـ [[Description]] نفسه بيشرح:

- [[MenuComplete]]: لو فيه اختيار واحد يكمّله، لو أكتر يعرض **قايمة**.
- [[HistorySearchBackward]]: دوّر لورا على أمر **بيبدأ باللي كتبته**، ولو السطر فاضي يشتغل زي السهم العادي.
- [[HistorySearchForward]]: نفس الكلام لقدام.
- [[ForwardChar]] على السهم يمين: ده اللي بيقبل الاقتراح لما تبقى في آخر السطر.
- [[SwitchPredictionView]] على F2: التبديل بين الشكلين.

## ٧. [[(Get-Module PSReadLine).Version]]

~~~text الناتج
Major  Minor  Build  Revision
-----  -----  -----  --------
2      4      5      -1
~~~

يعني 2.4.5. و [[Revision -1]] معناها «مش متحدد».

---

## النسخ مهمة

| PSReadLine | فيه |
|---|---|
| 2.0.0 (جاي مع Windows PowerShell 5.1) | مفيش اقتراحات خالص |
| 2.1 | اقتراحات Inline من التاريخ |
| 2.2 | ListView و Plugin |
| 2.2.6 | الاقتراحات شغالة لوحدها |

وعلى 5.1 [[Set-PSReadLineOption -PredictionSource History]] طلع [[A parameter cannot be found that matches parameter name 'PredictionSource'.]]

## على bash و zsh

bash مفيهوش اقتراحات زي دي، و zsh فيه إضافة [[zsh-autosuggestions]] بنفس الفكرة (اقتراح باهت والسهم يمين يقبله). والسهم فوق اللي بيدوّر باللي كتبته موجود في bash بربط [[history-search-backward]] في [[~/.inputrc]]. (من الـ docs.)

## الخلاصة

~~~text
-PredictionSource      الاقتراحات منين (History أو HistoryAndPlugin)
-PredictionViewStyle   InlineView أو ListView، و F2 يبدّل
Set-PSReadLineKeyHandler -Key X -Function Y   اربط زرار بوظيفة
PowerShell 7 بس، وحطه في try في الـ profile
~~~`,
          lines: [
            "الإعداد الحالي: مصدر الاقتراحات وشكلها.",
            "اقترح من تاريخ أوامرك ومن أي plugin متسطب (7.2 وأحدث).",
            "اعرض الاقتراحات قايمة تحت السطر بدل سطر باهت (F2 بيبدّل).",
            "Tab يعرض قايمة بكل الاختيارات بدل ما يلف عليهم واحد واحد.",
            "السهم فوق يدوّر في التاريخ على الأوامر اللي بتبدأ باللي كتبته.",
            "السهم تحت نفس الحكاية للأحدث.",
            "نسخة PSReadLine: الاقتراحات محتاجة 2.1 والقايمة 2.2."
          ],
          sol: R`بعد [[ListView]]، كتابة [[git]] بتطلّع تحت السطر قايمة بأوامر git اللي كتبتها قبل كده وجنب كل واحد [[[History]]]، والأسهم بتتحرك فيها، و Enter بينفّذ المختار. و F2 بيرجّعها سطر واحد باهت، والسهم يمين يحط الاقتراح كله في السطر تعدّله أو تنفّذه. و Tab بعد [[Get-Net]] بقى يعرض كل الأوامر (Get-NetAdapter و Get-NetIPAddress ...) تختار منها بالأسهم.

جربت السطور على PowerShell 7.6.6 فـ [[Get-PSReadLineKeyHandler -Bound]] أكد [[Tab MenuComplete]] و [[UpArrow HistorySearchBackward]] و [[DownArrow HistorySearchForward]] و [[F2 SwitchPredictionView]]، و [[(Get-Module PSReadLine).Version]] طلع [[2.4.5]]. ولما شغّلت نفس الأوامر من سكربت الناتج بتاعه رايح لملف، [[-PredictionSource]] طلع [[The predictive suggestion feature cannot be enabled because the console output doesn't support virtual terminal processing or it's redirected.]] (في نافذة عادية مفيش المشكلة دي)، و [[try/catch]] مسكه. وعلى 5.1 بـ PSReadLine 2.0.0 طلع [[A parameter cannot be found that matches parameter name 'PredictionSource'.]]`,
          solCode: R`try { Set-PSReadLineOption -PredictionSource HistoryAndPlugin -PredictionViewStyle ListView } catch { }
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete
Set-PSReadLineKeyHandler -Key UpArrow -Function HistorySearchBackward
Set-PSReadLineKeyHandler -Key DownArrow -Function HistorySearchForward`
        },
        {
          cmd: "Terminal-Icons",
          title: "أيقونات وألوان للملفات في ls",
          desc: R`[[Terminal-Icons]] موديول بيحط أيقونة جنب كل ملف وفولدر في [[Get-ChildItem]] (فولدر، JavaScript، صورة، zip...) ويلوّنهم حسب النوع، زي اللي بتشوفه في VS Code. الأيقونات دي حروف من خطوط Nerd Font، فلازم الترمنال يبقى شغال بخط منهم وإلا هتشوف مربعات أو علامات استفهام (شوف درس «Nerd Font» في تاب «اختصارات النظام»).

[[Install-Module]] بينزّل موديول من PowerShell Gallery (المخزن الرسمي للموديولات)، و [[-Repository PSGallery]] اسم المخزن، و [[-Scope CurrentUser]] يسطّبه ليك بس فمش محتاج أدمن. أول مرة هيسألك «Untrusted repository ... Are you sure?» فاكتب [[Y]]. و [[Import-Module]] بيحمّله في النافذة دي، وبعدها [[Get-ChildItem]] (أو [[ls]]) هيطلع بالأيقونات.

التحميل بياخد وقت مع كل نافذة جديدة، فالسطر الرابع بيقيسه: [[Measure-Command]] بيرجع الوقت اللي الكود اللي بين [[{ }]] خده (درس Measure-Command في المستوى التالت)، و [[-Force]] يحمّل الموديول من جديد حتى لو متحمّل. وبعدين [[Add-Content $PROFILE]] بيزوّد سطر الـ Import في آخر الـ profile عشان يتحمّل مع كل نافذة (لو الملف مش موجود اعمله الأول، درس «$PROFILE»). و [[Show-TerminalIconsTheme]] بيعرضلك الأيقونات والألوان اللي في الثيم الحالي.

الموديول شغال على 5.1 و 7، وآخر نسخة منه على PowerShell Gallery هي [[0.11.0]] من يوليو 2023، فاعتبره «شغال وثابت» مش «بيتطور».`,
          example: R`Install-Module Terminal-Icons -Repository PSGallery -Scope CurrentUser
Import-Module Terminal-Icons
Get-ChildItem
Measure-Command { Import-Module Terminal-Icons -Force }
Add-Content $PROFILE "Import-Module Terminal-Icons"
Show-TerminalIconsTheme`,
          try: R`سطّبه، واعرض فولدر مشروع فيه ملفات js و json و md، وقيس وقت التحميل. لو أكتر من نص ثانية فكّر يستاهل ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`اعرف هو متسطب فين ونسخته كام: [[Get-Module Terminal-Icons -ListAvailable | Select-Object Name, Version, ModuleBase]].`, done: R`لو متسطب بـ [[-Scope CurrentUser]] الـ [[ModuleBase]] بيبقى جوه فولدر [[Documents\PowerShell\Modules]] بتاعك. ولو مش متسطب الأمر مبيطبعش حاجة خالص ومن غير error، فينفع تستخدمه كشرط في البروفايل.`, sol: R`~~~powershell
Get-Module Terminal-Icons -ListAvailable | Select-Object Name, Version, ModuleBase
~~~

~~~text الناتج على جهاز التجربة (مش متسطّب)
(ولا حاجة، ومن غير error)
~~~

ونفس الأمر بعد ما نزّلته في فولدر تجربة بـ [[Save-Module -Name Terminal-Icons -Path .\mods]] وزوّدت الفولدر ده لـ [[$env:PSModulePath]] للجلسة:

~~~text الناتج (7.7 و 5.1)
Name           Version ModuleBase
----           ------- ----------
Terminal-Icons 0.11.0  C:\Users\student\lab\mods\Terminal-Icons\0.11.0
~~~

**اقرا الناتج:** [[ModuleBase]] هو الفولدر اللي الموديول متحمّل منه. لو اتسطّب بـ [[Install-Module Terminal-Icons -Scope CurrentUser]] هيبقى جوه [[Documents\PowerShell\Modules]] (من التوثيق)؛ هنا جوه فولدر التجربة لأنه متنزّل مش متسطّب.

**ليه «ولا حاجة من غير error» مهمة:** ده اللي بيخلي [[if (Get-Module Terminal-Icons -ListAvailable) { Import-Module Terminal-Icons }]] آمن في البروفايل: على جهاز مفيهوش الموديول الشرط False وخلاص.` },
            { lvl: 'تطبيق', t: R`حمّله بس في Windows Terminal: [[if ($env:WT_SESSION) { Import-Module Terminal-Icons }]] في البروفايل، لأن Windows Terminal بيحط المتغير [[WT_SESSION]] في كل تاب بيفتحه.`, done: R`في Windows Terminal [[$env:WT_SESSION]] فيه قيمة (GUID) و [[ls]] بالأيقونات. وفي ترمنال VS Code المتغير فاضي فمفيش أيقونات ولا وقت تحميل، إلا لو VS Code نفسه اتفتح من Windows Terminal (ساعتها بيورث المتغير).`, sol: R`~~~powershell Microsoft.PowerShell_profile.ps1
if ($env:WT_SESSION) { Import-Module Terminal-Icons }
~~~

~~~text الناتج: "WT_SESSION=[$env:WT_SESSION]" من ترمنال مش Windows Terminal
WT_SESSION=[]
~~~

فالسطر اتعدّى ومحمّلش الموديول. في تاب Windows Terminal المتغير فيه GUID (زي [[3f2c...-...]])، والأيقونات بتظهر.

**ليه الشرط ده بالذات:** Terminal-Icons بيحتاج خط Nerd Font عشان الأيقونات تبان، والخط ده متظبّط في Windows Terminal بس غالبًا. في ترمنال VS Code أو conhost القديم هتطلع مربعات، وكمان بتدفع وقت التحميل (التمرين الجاي) على الفاضي.

**الفخ المكتوب في التمرين:** المتغير بيتورث. لو فتحت VS Code بكتابة [[code .]] من تاب Windows Terminal، ترمنال VS Code هيلاقي [[WT_SESSION]] موجود ويحمّل الموديول. لو ده بيضايقك: [[if ($env:WT_SESSION -and $env:TERM_PROGRAM -ne 'vscode')]].` },
            { lvl: 'تحدي', t: R`اعرف الموديول بيكلّف كام بالظبط: [[(Measure-Command { pwsh -NoProfile -c 'Import-Module Terminal-Icons' }).TotalMilliseconds]] مقابل [[(Measure-Command { pwsh -NoProfile -c exit }).TotalMilliseconds]]، ٥ مرات لكل واحد وخد المتوسط بـ [[Measure-Object -Average]]. وخلي البروفايل يتخطاه لو مش متسطب: [[if (Get-Module Terminal-Icons -ListAvailable) { Import-Module Terminal-Icons }]].`, done: R`عندك متوسطين بالملي ثانية، والفرق بينهم هو تمن الأيقونات في كل نافذة جديدة، وقررت يستاهل ولا لأ. وعلى جهاز مش متسطب عليه البروفايل بيفتح من غير ولا error. (اتقاس هنا بنسخة متنزّلة بـ [[Save-Module]] في فولدر تجربة من غير تسطيب: حوالي ثانية زيادة في كل نافذة، في 7.7 و 5.1.)`, sol: R`~~~powershell
$mods = '.\mods'   # فولدر التجربة اللي فيه الموديول؛ على جهازك لو متسطّب امسح السطر ده والجزء بتاعه
$with = 1..5 | ForEach-Object { (Measure-Command { pwsh -NoProfile -Command "$__bt$env:PSModulePath = '$mods;' + $__bt$env:PSModulePath; Import-Module Terminal-Icons" }).TotalMilliseconds }
$wo   = 1..5 | ForEach-Object { (Measure-Command { pwsh -NoProfile -Command 'exit' }).TotalMilliseconds }
'with:    ' + (($with | ForEach-Object { [int]$_ }) -join ', ') + '  avg ' + [int]($with | Measure-Object -Average).Average
'without: ' + (($wo | ForEach-Object { [int]$_ }) -join ', ') + '  avg ' + [int]($wo | Measure-Object -Average).Average
~~~

~~~text الناتج (pwsh 7.7)
with:    1612, 1281, 1279, 1320, 1277  avg 1354
without: 401, 379, 385, 374, 362  avg 380
~~~

~~~text الناتج (powershell 5.1، نفس السكربت بـ powershell بدل pwsh)
with:    1470, 1416, 1383, 1304, 1466  avg 1408
without: 315, 294, 295, 285, 282  avg 294
~~~

**القرار بالأرقام:** الموديول بيزوّد حوالي **ثانية** (1354 − 380 ≈ 970 ملي في 7.7، و 1110 في 5.1) على كل نافذة بتفتحها. لو بتفتح ٣٠ نافذة في اليوم ده نص دقيقة استنّى. عشان كده الدرس بيحمّله بشرط (Windows Terminal بس).

**ليه ٥ مرات:** أول مرة أبطأ (1612) لأن ويندوز لسه بيقرا الملفات من الديسك، والباقي من الكاش. المتوسط بيدّيك رقم تعتمد عليه.

**الأيقونات اتشافت فعلًا:** [[Get-ChildItem]] بعد [[Import-Module]] طلّع جنب [[readme.md]] حرف أيقونة من Nerd Font، وفي 5.1 كمان لون لكل امتداد ([[ESC[38;2;240;230;140m]] قبل [[app.js]]).

والشرط في البروفايل: [[if (Get-Module Terminal-Icons -ListAvailable) { Import-Module Terminal-Icons }]] على جهاز مش متسطّب عليه بيعدّي من غير error (التمرين الأول).` },
          ],
          deep: {
            why: R`في فولدر فيه 40 ملف، الأيقونة واللون بيخلوك تلاقي الـ [[.env]] أو الـ [[Dockerfile]] أو الصور بنظرة من غير ما تقرا كل اسم. نفس فكرة الأيقونات في VS Code، وفي [[lsd]] و [[eza]] على لينكس.`,
            how: R`PowerShell بيعرض أي object حسب «format view» مكتوب له. Terminal-Icons بيضيف view جديد للملفات والفولدرات (الأنواع اللي Get-ChildItem بيرجعها) بيحط في عمود Name الأيقونة والاسم بلون. والأيقونة بتتختار من اسم الملف أو امتداده، فـ [[package.json]] ليه أيقونة غير أي [[.json]] تاني.

ده عرض بس: الـ objects نفسها متغيرتش، فـ [[Get-ChildItem | Select-Object Name]] و [[Where-Object]] و [[Export-Csv]] شغالين عادي من غير أيقونات. وعشان الموديول بيعرض عمود الاسم بطريقته، ألوانه بتيجي من ثيم Terminal-Icons، فلو لقيت ألوان [[$PSStyle.FileInfo]] (أول درس هنا) اختفت من الأسامي بعد ما حمّلته، ده السبب. [[Get-TerminalIconsColorTheme]] و [[Get-TerminalIconsIconTheme]] بيعرضوا الثيمات، و [[Set-TerminalIconsTheme]] بيغيّر.

لو التحميل بطيء: في issue «Slow import» على GitHub الناس قاسوا من حوالي نص ثانية لـ ٢ ثانية حسب الجهاز والنسخة. فيه طريقة منتشرة (مجرّبتهاش هنا) إنك تأجّل التحميل لحد ما الترمنال يفضى: [[Register-EngineEvent PowerShell.OnIdle -MaxTriggerCount 1 -Action { Import-Module Terminal-Icons -Global }]] في الـ profile بدل Import-Module العادي، فالنافذة تفتح على طول والأيقونات تظهر بعدها بشوية. أو ببساطة متحطوش في الـ profile واكتب Import-Module لما تحتاجه.`,
            when: R`على جهازك الشخصي لو بتقضي وقت كتير في الترمنال بتتنقل بين فولدرات. مش على سيرفر، ومش في سكربتات (مالهاش لازمة هناك).`,
            mistakes: R`تسطّبه وتنسى الـ Nerd Font فتلاقي مربعات وتفتكر الموديول بايظ. أو تسطّبه بـ [[-Scope AllUsers]] من نافذة مش أدمن فيطلع error. أو تحط الـ Import في profile بتاع 5.1 وانت شغال على 7 (كل واحد ليه [[$PROFILE]]). أو تكتب [[Install-Module]] في الـ profile نفسه بدل [[Import-Module]]، فكل نافذة تحاول تسطّبه من النت.`
          },
          teach: R`## الأول: الموديول ده بيغيّر «العرض» بس

[[Terminal-Icons]] موديول من PowerShell Gallery بيخلّي [[Get-ChildItem]] يحط أيقونة ولون جنب كل اسم. المثال ٦ سطور: سطّب، حمّل، اعرض، قيس الوقت، حطه في الـ profile، اعرض الثيم.

مسطّبتش الموديول على الجهاز. اللي عملته: نزّلته بـ [[Save-Module]] في فولدر تجربة (من غير تسطيب)، وحمّلته من هناك في نافذة PowerShell 7.6 منفصلة. فالناتج تحت حقيقي، ما عدا سؤال التسطيب.

---

## ١. [[Install-Module Terminal-Icons -Repository PSGallery -Scope CurrentUser]]

| الحتة | معناها |
|---|---|
| [[Install-Module]] | نزّل موديول وسطّبه |
| [[Terminal-Icons]] | اسمه |
| [[-Repository PSGallery]] | من PowerShell Gallery، المخزن الرسمي |
| [[-Scope CurrentUser]] | ليك بس، فمش محتاج أدمن |

قبل ما تسطّب، تقدر تسأل عنه:

~~~powershell
Find-Module Terminal-Icons -Repository PSGallery
~~~

~~~text الناتج (الخانات المهمة)
Name          : Terminal-Icons
Version       : 0.11.0
PublishedDate : 7/6/2023 4:55:30 AM
Author        : Brandon Olin
~~~

وأول تسطيب هيسألك «Untrusted repository» لأن PSGallery متعلّم كده افتراضيًا:

~~~text Get-PSRepository
Name      InstallationPolicy
----      ------------------
PSGallery Untrusted
~~~

[[Untrusted]] مش معناها إنه خطر، معناها «اسأل قبل ما تسطّب». اكتب [[Y]].

## ٢. [[Import-Module Terminal-Icons]]

بيحمّل الموديول في النافذة دي بس.

## ٣. [[Get-ChildItem]]

~~~text الناتج (على فولدر تجربة)
Mode                LastWriteTime         Length Name
----                -------------         ------ ----
d----         10/6/2026   9:44 AM                  src
-a---         10/6/2026   9:44 AM              3   app.js
-a---         10/6/2026   9:44 AM              4   package.json
-a---         10/6/2026   9:44 AM              6 󰪷  README.md
~~~

الأيقونات حروف من خطوط **Nerd Font**. في الصفحة هنا (أو في ترمنال من غير Nerd Font) بتبان مربعات أو فراغ. جربت أطلّع أرقامها: [[src]] قبله الحرف [[U+F489]]، و [[app.js]] قبله [[U+E74E]] (شعار JavaScript)، و [[package.json]] قبله [[U+E718]] (شعار npm، مش أيقونة json العادية، لأن الموديول بيختار من الاسم الكامل الأول).

## ٤. [[Measure-Command { Import-Module Terminal-Icons -Force }]]

- [[Measure-Command { }]]: نفّذ اللي بين القوسين وقولّي خد قد إيه.
- [[-Force]]: حمّله من جديد حتى لو متحمّل، وإلا القياس هيطلع صفر تقريبًا.

جربته ٣ مرات (بالملّي ثانية):

~~~text الناتج
283
243
258
~~~

ربع ثانية تقريبًا بتتضاف على **كل** نافذة جديدة لو حطيته في الـ profile.

## ٥. [[Add-Content $PROFILE "Import-Module Terminal-Icons"]]

بيزوّد السطر في آخر ملف الـ profile (درس $PROFILE)، فكل نافذة جديدة تحمّله. و [[Import-Module]] مش [[Install-Module]]: التسطيب مرة واحدة، والتحميل كل مرة.

## ٦. [[Show-TerminalIconsTheme]]

بيعرض كل الأيقونات والألوان في الثيم الحالي. وأوامر الموديول كلها (من [[Get-Command -Module Terminal-Icons]]):

~~~text الناتج
Add-TerminalIconsColorTheme, Add-TerminalIconsIconTheme, Format-TerminalIcons, Get-TerminalIconsColorTheme, Get-TerminalIconsGlyphs, Get-TerminalIconsIconTheme, Get-TerminalIconsTheme, Invoke-TerminalIconsThemeMigration, Remove-TerminalIconsTheme, Set-TerminalIconsIcon, Set-TerminalIconsTheme, Show-TerminalIconsTheme
~~~

---

## ملحوظة: الموديول بيكتب ملفات

وأنا بقرا كوده قبل ما أجرّبه، لقيته بيحفظ إعداداته وثيماته في فولدر جوه [[$env:APPDATA]] أول ما يتحمّل. عادي ومش ضار، بس اعرف إنه موجود لو حبيت تشيله بعدين.

## ملخص

| الخطوة | الأمر | كام مرة |
|---|---|---|
| تسطيب | [[Install-Module ... -Scope CurrentUser]] | مرة |
| تحميل | [[Import-Module Terminal-Icons]] | كل نافذة (من الـ profile) |
| الخط | Nerd Font في إعدادات الترمنال | مرة |

## على لينكس والماك

الموديول بيشتغل في PowerShell 7 هناك برضه، والمقابل في bash و zsh برامج زي [[eza --icons]] و [[lsd]]. (من الـ docs.)

## ٧. دوّر في الـ Gallery قبل ما تسطّب: [[Find-Module]] و [[Find-PSResource]] و [[Get-InstalledModule]]

~~~powershell
$m = Find-Module -Name Pester -Repository PSGallery
"$($m.Name) $($m.Version -ge [version]'5.0') $($m.Repository)"
(Find-Module -Name Pester -AllVersions | Measure-Object).Count -gt 10
$r = Find-PSResource -Name Pester -Repository PSGallery
"$($r.Name) $($r.Type) $($r.Version -ge [version]'5.0')"
(Get-InstalledModule -ErrorAction SilentlyContinue | Measure-Object).Count -ge 0
Get-InstalledModule -Name Pester -ErrorAction SilentlyContinue | ForEach-Object { 'installed' }
(Get-Module -ListAvailable Pester | Sort-Object Version -Descending | Select-Object -First 1).Version.ToString()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (محتاج نت)
Pester True PSGallery
True
Pester Module True
True
3.4.0
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Find-Module]] | يدوّر في PowerShell Gallery من غير ما يسطّب: الاسم وآخر نسخة والمخزن. [[-AllVersions]] كل النسخ |
| [[Find-PSResource]] | نفس الفكرة من PSResourceGet، الموديول الأحدث اللي جاي مع 7.4 وما بعده (مش في 5.1). بيقول النوع ([[Module]] أو [[Script]]) |
| [[Get-InstalledModule]] | الموديولات اللي اتسطّبت **بـ** [[Install-Module]] بس. Pester مطلعش فيه رغم إنه موجود |
| [[Get-Module -ListAvailable]] | كل الموديولات اللي PowerShell شايفها، أيًا كان جت منين: Pester [[3.4.0]] جاي مع ويندوز نفسه، وعشان كده [[Get-InstalledModule]] مش شايفه |

الأوامر اللي بتغيّر (من التوثيق، مااتشغّلتش هنا عشان متسطّبش ولا تشيل حاجة من الجهاز):

| الأمر | بيعمل إيه |
|---|---|
| [[Install-PSResource Pester -Scope CurrentUser]] | يسطّب لليوزر بس، البديل الجديد لـ [[Install-Module]] |
| [[Update-Module Pester]] | يجيب نسخة أحدث، وبيشتغل بس على موديول اتسطّب بـ [[Install-Module]] (غير كده بيطلّع خطأ)، وبيسأل تأكيد إلا بـ [[-Force]] |
| [[Uninstall-Module Pester -RequiredVersion 5.5.0]] | يشيل نسخة معيّنة، و [[-AllVersions]] يشيل كل النسخ |

## الخلاصة

~~~text
Install-Module   مرة، -Scope CurrentUser من غير أدمن
Import-Module    في الـ profile، وبياخد حوالي ربع ثانية هنا
الأيقونات        محتاجة Nerd Font
عرض بس           الـ objects نفسها متغيرتش
~~~`,
          lines: [
            "نزّل الموديول من PowerShell Gallery ليك بس (من غير أدمن).",
            "حمّله في النافذة دي.",
            "اعرض الفولدر: كل اسم جنبه أيقونة ولون.",
            "قيس وقت التحميل ([[-Force]] يحمّله من جديد).",
            "زوّد سطر التحميل في آخر الـ profile عشان يشتغل مع كل نافذة.",
            "اعرض أيقونات وألوان الثيم الحالي."
          ],
          sol: R`(مسطّبتش الموديول على الجهاز اللي كتبت عليه الدرس عشان مسطّبش حاجة عليه، فده من صفحة الموديول على GitHub و PowerShell Gallery؛ اتأكدت من هناك إن آخر نسخة 0.11.0 وإن أوامره فيها Show-TerminalIconsTheme و Set-TerminalIconsTheme.) بعد [[Import-Module]]، [[Get-ChildItem]] بيطلع نفس الجدول بس جنب كل اسم أيقونة: فولدر لـ [[src]]، وشعار JavaScript لـ [[app.js]]، وأقواس لـ [[package.json]]، وكل نوع بلون. لو شايف مربعات فاضية أو [[?]] بدل الأيقونات، الخط مش Nerd Font: غيّره من إعدادات الترمنال (Windows Terminal: Settings ثم الـ Profile ثم Appearance ثم Font face، و VS Code من [[terminal.integrated.fontFamily]]).

[[Measure-Command]] هيرجع TimeSpan، بص على [[TotalMilliseconds]]. الرقم ده بيتضاف على كل نافذة تفتحها. لو كبير ومضايقك، شيل السطر من الـ profile واكتب [[Import-Module Terminal-Icons]] بس لما تحتاجه، أو قارن وقت فتح الترمنال كله قبل وبعد (درس Measure-Command).`
        },
        {
          cmd: "oh-my-posh",
          title: "prompt جاهز بثيمات",
          desc: R`[[oh-my-posh]] برنامج بيرسم الـ prompt بثيمات جاهزة: الفولدر، والـ git branch وحالته، ونسخة node أو python في المشروع، ووقت تنفيذ آخر أمر، بأيقونات وألوان. بيشتغل مع PowerShell و bash و zsh، فلو بتشتغل على أكتر من شيل يبقى نفس الشكل في الكل.

محتاج خط Nerd Font زي Terminal-Icons (الثيمات اللي في اسمها [[minimal]] بس مش محتاجاه). السطر الأول بيسطّبه بـ winget، و [[--source winget]] يعني من مخزن winget مش Microsoft Store، وبعدها افتح نافذة جديدة عشان الـ PATH يتحدّث. والتاني [[oh-my-posh font install meslo]] بينزّل خط Meslo Nerd Font ويسطّبه (من غير أدمن بيتسطب لليوزر بتاعك بس)، وبعدها اختار [[MesloLGM Nerd Font]] في إعدادات خط الترمنال.

[[oh-my-posh init pwsh]] بيطبع كود PowerShell بيعرّف فانكشن [[prompt]] جديدة، و [[| Invoke-Expression]] بينفّذ النص ده كأنه كود. و [[--config]] الثيم: اسم ثيم جاهز زي [['atomic']] أو [['jandedobbeleer']] (بيتنزّل من النت أول مرة ويتخزن)، أو مسار ملف عندك، أو لينك. تشغيل السطر ده في النافذة بيغيّر شكلها هي بس، فدي طريقتك تجرّب كذا ثيم من غير ما تلمس الـ profile. وكل الثيمات بصورها في صفحة [[ohmyposh.dev/docs/themes]].

لما تختار: [[oh-my-posh config export]] بينسخ الثيم لملف عندك ([[--output]] مكانه)، فالترمنال يفتح من غير نت وتقدر تعدّل فيه. وسطر [[Add-Content]] بيحط الـ init بمسار الملف ده في آخر الـ [[$PROFILE]]: علامات التنصيص الفردية بره بتخلي [[$HOME]] يتكتب في الملف زي ما هو ويتحسب لما الـ profile يشتغل. وآخر سطر بيحدّث البرنامج.

لو لقيت شرح قديم بيقول [[Install-Module oh-my-posh]] أو [[Set-PoshPrompt]] أو مسار جوه [[$env:POSH_THEMES_PATH]]: ده كان زمان. الموديول القديم اتوقف، والدوكيومنتيشن الحالي بيستخدم اسم الثيم على طول. ونفس الطريقة شغالة في 5.1 كمان، بس ليها [[$PROFILE]] منفصل.`,
          example: R`winget install JanDeDobbeleer.OhMyPosh --source winget
oh-my-posh font install meslo
oh-my-posh init pwsh --config 'atomic' | Invoke-Expression
oh-my-posh init pwsh --config 'jandedobbeleer' | Invoke-Expression
oh-my-posh config export --config 'jandedobbeleer' --output "$HOME\.mytheme.omp.json"
Add-Content $PROFILE 'oh-my-posh init pwsh --config "$HOME\.mytheme.omp.json" | Invoke-Expression'
winget upgrade JanDeDobbeleer.OhMyPosh --source winget`,
          try: R`جرّب 3 ثيمات في نفس النافذة بالسطر التالت (غيّر الاسم بس)، واختار واحد واحفظه، وقيس وقت فتح الترمنال قبل وبعد بـ [[Measure-Command { pwsh -c exit }]].`,
          practice: [
            { lvl: 'سريع', t: R`[[oh-my-posh version]] و [[(Get-Command oh-my-posh).Source]].`, done: R`الأول بيطبع رقم نسخة، والتاني مسار الـ exe اللي winget سطّبه. ولو بيقولك [[is not recognized]] افتح نافذة جديدة عشان الـ PATH يتحدّث.`, sol: R`~~~powershell
oh-my-posh version
(Get-Command oh-my-posh).Source
~~~

~~~text الناتج (oh-my-posh.exe متنزّل في فولدر تجربة ومضاف لـ PATH الجلسة)
33.4.4
C:\Users\student\lab\omp\oh-my-posh.exe
~~~

**إزاي اتجرّب من غير تسطيب:** نزّلت الملف التنفيذي من صفحة الإصدارات ([[posh-windows-amd64.exe]]) في فولدر تجربة، وسمّيته [[oh-my-posh.exe]]، وزوّدت الفولدر لـ [[$env:PATH]] للجلسة بس. التسطيب الحقيقي بـ [[winget install JanDeDobbeleer.OhMyPosh -s winget]] بيحطه في [[AppData\Local\Programs\oh-my-posh\bin]] وبيزوّده لـ PATH اليوزر (من التوثيق).

**ليه [[is not recognized]] بعد التسطيب:** winget بيكتب PATH الجديد في الإعدادات، والنافذة المفتوحة معاها نسختها القديمة من PATH (درس [[$env:]]). افتح نافذة جديدة.

**ملحوظة:** oh-my-posh بيعمل فولدر كاش في [[$env:LOCALAPPDATA\oh-my-posh]] أول ما يشتغل. في التجربة خلّيت [[LOCALAPPDATA]] يشاور على فولدر التجربة، فالكاش اتعمل هناك.` },
            { lvl: 'تطبيق', t: R`صدّر الثيم ([[oh-my-posh config export --config 'jandedobbeleer' --output "$HOME\.mytheme.omp.json"]])، وغيّر فيه حاجة صغيرة (لون segment أو شيل segment)، واتأكد إن الملف لسه JSON سليم قبل ما تحمّله: [[Get-Content $HOME\.mytheme.omp.json -Raw | ConvertFrom-Json]].`, done: R`[[ConvertFrom-Json]] بيرجّع object من غير error (ولو نسيت فاصلة بيطلع error بيقولك مكانها)، وبعد سطر الـ init بالملف ده الـ prompt بيبين التغيير اللي عملته.`, sol: R`~~~powershell
oh-my-posh config export --config 'jandedobbeleer' --output "$HOME\.mytheme.omp.json"
$j = Get-Content $HOME\.mytheme.omp.json -Raw | ConvertFrom-Json
"blocks: $($j.blocks.Count), segments in block 1: $($j.blocks[0].segments.Count)"
($j.blocks[0].segments | Select-Object -First 3 | ForEach-Object { $_.type + ' ' + $_.background }) -join ' | '
~~~

~~~text الناتج (7.7 و 5.1؛ الملف اتكتب في فولدر التجربة)
blocks: 2, segments in block 1: 13
session #c386f1 | path #ff479c | git #fffb38
~~~

**التعديل:** غيّر [["background": "#ff479c"]] بتاع الـ segment اللي [[type]] بتاعه [[path]] لأي لون تاني، أو امسح segment كامل من [[{]] لـ [[},]] بتاعه.

**غلطة متعمّدة عشان تشوف الفحص بيمسكها** (شيلت الفاصلة بعد [["type": "path"]]):

~~~text الناتج في 7.7
Conversion from JSON failed with error: After parsing a value an unexpected character was encountered: ". Path 'blocks[0].segments[1].type', line 35, position 10.
~~~

~~~text الناتج في 5.1
Invalid object passed in, ':' or '}' expected. (977): {  "$schema": ... (وبعدها الملف كله)
~~~

7.7 بيقولك السطر والمكان بالظبط (السطر 35، بعد [[type]] في الـ segment التاني)، و 5.1 بيقول رقم الحرف (977) ويطبع الملف كله. في الحالتين الفحص منع إنك تحمّل ثيم بايظ، اللي كان هيخلي oh-my-posh يطلع prompt افتراضي أو error في كل نافذة.

**بعد ما الفحص يعدّي:** [[oh-my-posh init pwsh --config "$HOME\.mytheme.omp.json" | Invoke-Expression]] في البروفايل.` },
            { lvl: 'تحدي', t: R`بروفايل بيرجع لوحده: لو [[Get-Command oh-my-posh -ErrorAction SilentlyContinue]] لقاه يحمّل الثيم، ولو لأ يستخدم [[function prompt]] بتاعتك من الدرس التاني. واختبر الحالة التانية من غير ما تمسح البرنامج: في [[pwsh -NoProfile]] شيل فولدره من PATH بـ [[$env:PATH = ($env:PATH -split ';' | Where-Object { $_ -notlike '*oh-my-posh*' }) -join ';']] وبعدين [[. $PROFILE]].`, done: R`في الحالتين مفيش ولا سطر أحمر: مع oh-my-posh الثيم بتاعه بيظهر، ومن غيره الـ prompt بتاعك. و [[Measure-Command { pwsh -c exit }]] بيقولك كل واحد بياخد كام. (اتجرّب بـ [[oh-my-posh.exe]] متنزّل في فولدر تجربة من غير تسطيب.)`, sol: R`~~~powershell Microsoft.PowerShell_profile.ps1
# oh-my-posh لو موجود، وإلا prompt بتاعي
if (Get-Command oh-my-posh -ErrorAction SilentlyContinue) {
    $omp = Join-Path $PSScriptRoot 'mytheme.omp.json'
    oh-my-posh init pwsh --config $omp | Invoke-Expression
} else {
    function global:prompt { "$(Split-Path -Leaf $PWD)> " }
}
~~~

~~~text الناتج: نافذة pwsh -NoProfile بتحمّل الملف وتنادي prompt (oh-my-posh في PATH)
prompt length 748
oh-my-posh-core
has ESC True
~~~

~~~text الناتج: نفس الحاجة بعد ما شلت فولدره من PATH
labps11>
~~~

~~~text الوقت (متوسط ٣ مرات، 7.7)
omp avg 932 ms, fallback avg 549 ms
~~~

**اقرا الناتج:** مع oh-my-posh الـ prompt بقى نص طوله 748 حرف (أغلبه أكواد ألوان وأيقونات)، و [[(Get-Command prompt).Source]] بيقول إن الفانكشن جاية من موديول [[oh-my-posh-core]] اللي سطر الـ init عمله. ومن غيره الـ prompt بتاعك، ومن غير ولا سطر أحمر في الحالتين.

**ليه [[$PSScriptRoot]]:** مسار الثيم جنب ملف البروفايل نفسه، فلو نقلت الفولدر كله لجهاز تاني المسار بيفضل صح. (في البروفايل الحقيقي [[$PSScriptRoot]] = فولدر [[$PROFILE]].)

**التمن:** oh-my-posh زوّد حوالي 380 ملي على كل نافذة على جهاز التجربة. في 5.1 سطر [[init pwsh]] اتجرّب في 7 بس هنا؛ التوثيق بيقول إنه بيدعم Windows PowerShell كمان.` },
          ],
          deep: {
            why: R`كتابة prompt بإيدك (درس «function prompt») بتعلّمك الفكرة، لكن oh-my-posh بيديك من غير مجهود حاجات صعب تعملها بنفسك: حالة الـ git كاملة (ملفات متعدلة، commits مستنية push)، ونسخة اللغة حسب المشروع، ووقت تنفيذ آخر أمر، والـ exit code، وبنفس الشكل في PowerShell و bash على WSL.`,
            how: R`[[oh-my-posh]] برنامج exe عادي مش موديول PowerShell. سطر الـ init بيعرّف [[prompt]] بتنادي البرنامج ده قبل كل أمر، والبرنامج يقرا ملف الثيم (JSON أو YAML أو TOML) ويرجّع الـ prompt بالأكواد والألوان. فأي فانكشن [[prompt]] كتبتها بنفسك هتتلغي لو سطر oh-my-posh جه بعدها في الـ profile: اللي في الآخر هو اللي بيكسب.

[[Invoke-Expression]] بينفّذ أي نص كأنه كود، فمتستخدمهوش مع نص جاي من مصدر مش واثق فيه؛ هنا النص جاي من البرنامج اللي انت مسطّبه. ولو الـ ExecutionPolicy مانعة حاجة، الدوكيومنتيشن بيقترح [[oh-my-posh init pwsh --eval | Invoke-Expression]] وبيقول إنها أبطأ.

ملف الثيم مقسوم «segments»: كل segment حاجة بتتعرض (path و git و node و time ...)، وتقدر تشيل أو تزوّد وتغيّر ألوانها بتعديل الملف اللي عملته بـ [[config export]]. و [[oh-my-posh print preview]] بيطبع شكل الـ prompt من غير ما تغيّر حاجة.

الوقت: كل نافذة بتشغّل oh-my-posh للـ init، وكل prompt بيشغّله تاني. الثيم بالاسم أو اللينك بيتنزل من النت أول مرة وبيتخزن، والملف المحلي أسرع وبيشتغل من غير نت. وكل ده شغال مع Terminal-Icons و PSReadLine في نفس الـ profile، لأن كل واحد بيشتغل في حتة مختلفة (الـ prompt، والكتابة، وعرض الملفات).`,
            when: R`لو عايز prompt غني من غير ما تكتب كود، أو بتشتغل على PowerShell و bash في WSL وعايز نفس الشكل. ولو الترمنال بقى بطيء في الفتح على جهاز ضعيف، الـ prompt المكتوب بإيدك أخف.`,
            mistakes: R`تسطّبه وتنسى الـ Nerd Font. أو تحط الـ init قبل function prompt بتاعتك في الـ profile وتستغرب إن الشكل مش بتاعه (أو العكس). أو تمشي على شرح قديم بـ [[Install-Module oh-my-posh]] و [[Set-PoshPrompt]] أو مسار جوه [[$env:POSH_THEMES_PATH]] مش موجود عندك. أو تستخدم ثيم بالاسم والجهاز من غير نت أول مرة. أو تجرّب في نافذة كانت مفتوحة قبل التسطيب فتلاقي «oh-my-posh is not recognized».`
          },
          teach: R`## الأول: oh-my-posh برنامج، مش موديول

[[oh-my-posh]] ملف exe بيتسطب زي أي برنامج. وفكرته: سطر في الـ profile بيعرّف فانكشن [[prompt]] (درس function prompt) بتنادي البرنامج ده قبل كل أمر، والبرنامج يرجّع الـ prompt بالألوان والأيقونات حسب ملف ثيم.

مسطّبتش oh-my-posh على الجهاز، فكل اللي تحت من الدوكيومنتيشن الرسمي على ohmyposh.dev، ما عدا رقم النسخة اللي جبته بـ [[winget show]] (بيقرا بس، مبيسطّبش).

---

## ١. [[winget install JanDeDobbeleer.OhMyPosh --source winget]]

| الحتة | معناها |
|---|---|
| [[winget]] | مدير البرامج اللي جاي مع ويندوز (درس winget) |
| [[install]] | سطّب |
| [[JanDeDobbeleer.OhMyPosh]] | الـ ID: اسم صاحبه، نقطة، اسم البرنامج |
| [[--source winget]] | من مخزن winget مش Microsoft Store |

~~~powershell
winget show JanDeDobbeleer.OhMyPosh --source winget
~~~

~~~text الناتج (السطور المهمة)
Found Oh My Posh [JanDeDobbeleer.OhMyPosh]
Version: 31.4.1
Publisher: Jan De Dobbeleer
Homepage: https://ohmyposh.dev/
  Installer Type: msix
~~~

بعد التسطيب **افتح نافذة جديدة**: الـ PATH بيتقري لما النافذة تفتح، فالقديمة مش هتلاقي [[oh-my-posh]].

## ٢. [[oh-my-posh font install meslo]]

[[font install]] أمر جوه البرنامج بينزّل خط ويسطّبه، و [[meslo]] اسم الخط (Meslo Nerd Font). بعده اختار [[MesloLGM Nerd Font]] من إعدادات خط الترمنال. من غيره الأيقونات تبان مربعات (زي Terminal-Icons).

## ٣ و ٤. [[oh-my-posh init pwsh --config 'atomic' | Invoke-Expression]]

ده أهم سطر، نفكه من الشمال لليمين زي ما بيتنفّذ:

### [[oh-my-posh init pwsh]]

[[init]] = جهّز، و [[pwsh]] = للشيل ده. البرنامج **مبيغيّرش حاجة**، بيطبع نص: كود PowerShell فيه فانكشن [[prompt]] جديدة.

### [[--config 'atomic']]

الثيم: اسم ثيم جاهز (بيتنزّل أول مرة)، أو مسار ملف عندك، أو لينك.

### [[| Invoke-Expression]]

الـ pipe بيدّي النص ده لـ [[Invoke-Expression]]، اللي بينفّذ أي نص كأنه كود. فالفانكشن تتعرّف، والـ prompt يتغير على طول.

السطر الرابع نفس الحكاية بثيم [['jandedobbeleer']]. ده بيغيّر النافذة دي بس، فتجرّب ثيمات براحتك.

## ٥. [[oh-my-posh config export --config 'jandedobbeleer' --output "$HOME\.mytheme.omp.json"]]

[[config export]]: اكتب الثيم في ملف عندك، و [[--output]] مكانه. و [[$HOME]] فولدر اليوزر بتاعك. كده الترمنال يفتح من غير نت وتعدّل في الملف.

## ٦. [[Add-Content $PROFILE 'oh-my-posh init pwsh ...']]

بيزوّد سطر الـ init في آخر الـ profile. **علامات التنصيص الفردية** بره مهمة: جوه [[' ']] PowerShell مبيحسبش [[$HOME]]، فبيتكتب في الملف زي ما هو:

~~~text اللي بيتكتب في الـ profile
oh-my-posh init pwsh --config "$HOME\.mytheme.omp.json" | Invoke-Expression
~~~

وبعدين لما الـ profile يشتغل، [[$HOME]] بيتحسب جوه الـ double quotes. (ولو كنت كتبت السطر كله بين double quotes، [[$HOME]] كان هيتحسب وانت بتكتبه، والمسار كان هيتكتب ثابت، وده كمان شغال بس أقل مرونة.)

## ٧. [[winget upgrade JanDeDobbeleer.OhMyPosh --source winget]]

[[upgrade]]: حدّث لآخر نسخة.

---

## ملخص

| السطر | بيعمل إيه | كام مرة |
|---|---|---|
| ١ | سطّب البرنامج | مرة |
| ٢ | سطّب الخط | مرة |
| ٣ و ٤ | جرّب ثيم في النافذة دي | براحتك |
| ٥ | انسخ الثيم اللي اخترته لملف | مرة |
| ٦ | حطه في الـ profile | مرة |
| ٧ | حدّث | كل فترة |

## على bash و zsh

نفس البرنامج، والسطر بس بيتغير (من الدوكيومنتيشن): [[eval "$(oh-my-posh init bash --config ~/.mytheme.omp.json)"]] في [[~/.bashrc]]، و [[zsh]] مكان [[bash]] في [[~/.zshrc]]. فنفس ملف الثيم يدّيك نفس الشكل في كل الشيلات.

## الخلاصة

~~~text
init pwsh            بيطبع كود prompt، و Invoke-Expression ينفّذه
--config             ثيم بالاسم أو ملف أو لينك
config export        الثيم في ملف عندك، من غير نت
' ' في Add-Content   عشان $HOME يتحسب وقت الـ profile
~~~`,
          lines: [
            "سطّب oh-my-posh من مخزن winget، وافتح نافذة جديدة بعدها.",
            "نزّل خط Meslo Nerd Font وسطّبه لليوزر بتاعك.",
            "جرّب ثيم atomic في النافذة دي بس ([[Invoke-Expression]] بينفّذ الكود اللي init طبعه).",
            "جرّب ثيم تاني في نفس النافذة.",
            "انسخ الثيم اللي اخترته لملف عندك.",
            "زوّد سطر الـ init بالملف ده في آخر الـ profile.",
            "حدّث oh-my-posh لآخر نسخة."
          ],
          sol: R`(مسطّبتش oh-my-posh على الجهاز اللي كتبت عليه الدرس؛ الأوامر من الدوكيومنتيشن الرسمي على ohmyposh.dev وقت كتابة الدرس، صفحات Windows و Prompt و Customize و Fonts.) بعد سطر الـ init، الـ prompt بيتغيّر على طول في نفس النافذة: [[atomic]] مثلًا بيطلع سطر بخلفيات ملونة فيه اسم اليوزر والفولدر والـ branch، وبعدها سطر جديد بتكتب فيه. ولو شايف مربعات أو [[?]]، الخط مش Nerd Font: اختار [[MesloLGM Nerd Font]] في إعدادات الترمنال (Windows Terminal: Settings ثم Defaults ثم Appearance ثم Font face، أو في settings.json تحت [[profiles.defaults.font.face]]).

لو [[oh-my-posh]] نفسه طلع [[is not recognized]] بعد التسطيب، اقفل الترمنال كله وافتحه تاني (وفي VS Code اعمل Restart). ولو الـ profile طلع [[running scripts is disabled]]، ده الـ ExecutionPolicy (درس ExecutionPolicy). وللقياس: [[(Measure-Command { pwsh -c exit }).TotalMilliseconds]] قبل وبعد، وقارنه بـ [[pwsh -NoProfile -c exit]]؛ عندي من غير profile الاتنين كانوا حوالي 300 ملّي ثانية، والفرق بعد أي إضافة هو اللي الـ profile بيضيفه على كل نافذة.`
        }
      ]
    }
]);
