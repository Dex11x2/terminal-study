// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "مشروع ٥: جهاز جديد في أمر واحد",
      l: 3,
      time: R`حوالي ساعة ونص`,
      goal: [
        R`تكتب أداة تظبط جهاز تطوير من الصفر، وآمن تشغّلها مية مرة.`,
        R`تفرّق بين «سطّب» وبين «اتأكد إنه متسطّب» — ودي اللي بتخلي التشغيل التاني مايعملش حاجة.`,
        R`تعرض **خطة** بالأول، وتنفّذ بـ [[-Apply]] بس.`,
        R`تكتشف لو حد غيّر إعداد بإيده وترجّعه.`,
      ],
      use: {
        prog: R`دي فكرة Infrastructure as Code في أصغر صورة: بتوصف **الحالة المطلوبة**، والأداة بتقارن وتصلّح الفرق. نفس اللي بيعمله Ansible و Terraform و Puppet، بس في ١٠٠ سطر PowerShell.`,
        net: R`تظبيط سيرفر جديد بإيدك معناه إن كل سيرفر هيطلع مختلف شوية، والفروق دي هي سبب «شغّال على ده ومش شغّال على ده». السكربت اللي بيتشغّل تاني بأمان هو الحل.`,
        cs: R`الـ idempotence خاصية رياضية: [[f(f(x)) = f(x)]]. وفي الأنظمة الموزّعة هي اللي بتخلي إعادة المحاولة آمنة — لأن الرسالة ممكن توصل مرتين.`,
        work: R`جهازك بيتفرمت، أو بتشتري جهاز جديد، أو بيجي زميل جديد. الملف ده بيوفّر يوم كامل في كل مرة.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\setup" -Force
Set-Location "$HOME\lab\setup"`,
      projects: [
        { lvl: 'صغير', t: R`ملف إعدادات بدل كود`, what: R`شيل قايمة [[$Items]] من السكربت وحطها في [[setup.psd1]]، واقراه بـ [[Import-PowerShellDataFile]]، وخلي السكربت ياخد [[-Config]]. ساعتها يبقى عندك [[setup.work.psd1]] و [[setup.home.psd1]] بنفس الأداة. من دروس ١ و ٤.`, done: R`[[.\setup-dev.ps1 -Config .\setup.home.psd1]] بيطلّع خطة غير [[setup.work.psd1]]، والسكربت نفسه مفيهوش ولا اسم برنامج، وملف config فيه غلطة syntax بيطلّع رسالة فيها اسم الملف وكود ١ قبل أي فحص.`, sol: R`الأداة كلها زي درس ٤، والفرق في أولها: القايمة بقت من ملف، والمسارات النسبية بتتحسب من فولدر ملف الإعدادات:

~~~powershell setup-dev.ps1
param([switch]$Apply, [string]$GitConfigFile, [string]$Config)

$gitScope = @(if ($GitConfigFile) { '--file', $GitConfigFile } else { '--global' })

if (-not $Config) { $Config = Join-Path $PSScriptRoot 'setup.psd1' }

try   { $data = Import-PowerShellDataFile -Path $Config -ErrorAction Stop }
catch { "ملف الإعدادات فيه مشكلة: $($_.Exception.Message)"; exit 1 }

$cfgDir = Split-Path (Resolve-Path $Config).Path
$Items = foreach ($i in $data.Items) {
    $item = [pscustomobject]$i
    if ($item.Path) {
        $p = $item.Path -replace "^~", $HOME
        if (-not [IO.Path]::IsPathRooted($p)) { $p = Join-Path $cfgDir $p }
        $item.Path = $p
    }
    $item
}

function Test-Item {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget list --id $Item.Id --exact 2>&1 | Out-Null; return $LASTEXITCODE -eq 0 }
        'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; return $cur -eq $Item.Value }
        'dir'    { return Test-Path $Item.Path -PathType Container }
    }
}

function Get-Current {
    param([pscustomobject]$Item, [bool]$Ok)
    switch ($Item.Kind) {
        'winget' { if ($Ok) { 'متسطّب' } else { 'مش متسطّب' } }
        'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; if ($cur) { $cur } else { '(مفيش)' } }
        'dir'    { if (Test-Path $Item.Path) { $Item.Path } else { '(مفيش)' } }
    }
}

function Set-Item2 {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget install --id $Item.Id --exact --silent --accept-package-agreements --accept-source-agreements 2>&1 | Out-Null }
        'gitcfg' { git config @gitScope $Item.Key $Item.Value 2>&1 | Out-Null }
        'dir'    { New-Item -ItemType Directory $Item.Path -Force | Out-Null }
    }
}

# --- ١. الخطة: افحص كل حاجة الأول ---
$plan = foreach ($item in $Items) {
    $ok = Test-Item $item
    [pscustomobject]@{
        Name   = $item.Name
        Kind   = $item.Kind
        Ok     = $ok
        Before = Get-Current -Item $item -Ok $ok
        Item   = $item
    }
}

$todo = @($plan | Where-Object { -not $_.Ok })

'== الخطة =='
$plan | Format-Table -AutoSize Name, Kind, @{n='الحالة';e={ if ($_.Ok) { 'موجود' } else { 'ناقص' } }}, Before
"ناقص: $($todo.Count) من $($plan.Count)"

if (-not $Apply) {
    'مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.'
    exit $(if ($todo.Count -eq 0) { 0 } else { 2 })
}

# --- ٢. التنفيذ، وبعده فحص تاني ---
$done = 0; $failed = 0
foreach ($row in $todo) {
    try { Set-Item2 $row.Item } catch { }
    if (Test-Item $row.Item) { $done++;   '  [اتعمل] ' + $row.Name }
    else                     { $failed++; '  [فشل]   ' + $row.Name }
}

"كان موجود: $($plan.Count - $todo.Count) | اتعمل: $done | فشل: $failed"
exit $(if ($failed -eq 0) { 0 } else { 1 })
~~~

~~~powershell setup.work.psd1
@{
    Items = @(
        @{ Kind = 'winget'; Name = 'Git';            Id    = 'Git.Git' }
        @{ Kind = 'winget'; Name = 'PowerShell 7';   Id    = 'Microsoft.PowerShell' }
        @{ Kind = 'gitcfg'; Name = 'اسمك في git';    Key   = 'user.name';     Value = 'nour-dev' }
        @{ Kind = 'gitcfg'; Name = 'إيميل الشغل';    Key   = 'user.email';    Value = 'nour@work.example' }
        @{ Kind = 'dir';    Name = 'فولدر المشاريع'; Path  = 'work-code' }
    )
}
~~~

~~~powershell setup.home.psd1
@{
    Items = @(
        @{ Kind = 'winget'; Name = 'Git';            Id    = 'Git.Git' }
        @{ Kind = 'gitcfg'; Name = 'اسمك في git';    Key   = 'user.name';     Value = 'nour-dev' }
        @{ Kind = 'gitcfg'; Name = 'الإيميل الشخصي'; Key   = 'user.email';    Value = 'nour@home.example' }
        @{ Kind = 'dir';    Name = 'فولدر الألعاب';  Path  = 'home-games' }
    )
}
~~~

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
.\setup-dev.ps1 -Config .\setup.work.psd1 -GitConfigFile $cfg; "كود: $LASTEXITCODE"
.\setup-dev.ps1 -Config .\setup.home.psd1 -GitConfigFile $cfg; "كود: $LASTEXITCODE"
.\setup-dev.ps1 -Config .\setup.home.psd1 -GitConfigFile $cfg -Apply | Select-Object -Last 1
.\setup-dev.ps1 -Config .\setup.home.psd1 -GitConfigFile $cfg | Select-Object -Last 2; "كود: $LASTEXITCODE"
"@{ Items = @( @{ Kind = 'dir'; Name = 'x'; Path = 'x' } }" | Set-Content .\setup.bad.psd1 -Encoding utf8
.\setup-dev.ps1 -Config .\setup.bad.psd1 -GitConfigFile $cfg; "كود: $LASTEXITCODE"
(Select-String -Path .\setup-dev.ps1 -Pattern 'Git\.Git|Microsoft\.' | Measure-Object).Count
~~~

~~~text الناتج (PowerShell 7.7)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
PowerShell 7   winget موجود  متسطّب
اسمك في git    gitcfg ناقص   (مفيش)
إيميل الشغل    gitcfg ناقص   (مفيش)
فولدر المشاريع dir    ناقص   (مفيش)

ناقص: 3 من 5
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 2
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
اسمك في git    gitcfg ناقص   (مفيش)
الإيميل الشخصي gitcfg ناقص   (مفيش)
فولدر الألعاب  dir    ناقص   (مفيش)

ناقص: 3 من 4
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 2
كان موجود: 1 | اتعمل: 3 | فشل: 0
ناقص: 0 من 4
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 0
ملف الإعدادات فيه مشكلة: The file 'C:\Users\student\lab\setup.bad.psd1' could not be parsed as a PowerShell Data File.
كود: 1
0
~~~

في 5.1 نفس الخطط والأكواد ونفس رسالة الملف البايظ، والجداول فيها مسافات وسطر فاضي زيادة.

**[[Import-PowerShellDataFile]] مش [[. .\setup.psd1]]**: الأول بيقرا الملف كبيانات بس، ولو حد حط فيه أمر ([[Remove-Item ...]]) بيرفضه. الـ dot-sourcing كان هيشغّله. ملف إعدادات بيتبادل بين الناس لازم يتقري مش يتنفّذ.

**الغلطة في الملف وقّفت كل حاجة قبل أي فحص**: [[-ErrorAction Stop]] خلّى الـ parse error يوصل للـ [[catch]]، والرسالة فيها اسم الملف، و [[exit 1]] قبل ما نلمس winget أو git.

**[[[pscustomobject]$i]]** بيحوّل كل hashtable من الملف لـ object، فـ [[Test-Item]] و [[Set-Item2]] زي ما هما من غير ولا تعديل ([[$Item.Kind]] و [[$Item.Path]] شغالين على الاتنين).

**المسارات**: الملف ميقدرش يكتب [[$HOME]] (ملفات psd1 مبتقبلش متغيرات)، فالسكربت بيحوّل [[~]] في أول المسار لـ [[$HOME]]، وأي مسار نسبي بيتحسب من فولدر ملف الإعدادات (مش من المكان اللي واقف فيه). في التجربة المسارات كانت نسبية ([[work-code]] و [[home-games]]) عشان متطلعش بره فولدر المعمل.

**[[Config]] متحسبتش في [[param()]]** وإنما في أول سطر بعده: في 5.1، [[$PSScriptRoot]] ممكن يبقى فاضي في القيم الافتراضية بتاعة [[param]] لما السكربت يتشغّل بـ [[-File]] (اتقابلنا معاه في مشروع ٤).` },
        { lvl: 'صغير', t: R`الـ dotfiles بتاعتك`, what: R`نوع عنصر [[copy]]: ملف من فولدر [[dotfiles]] جنب السكربت (زي [[.gitconfig]] بتاعك أو settings بتاعة Windows Terminal) لازم يبقى منسوخ في مكانه. الفحص بـ [[Get-FileHash]] على الاتنين مش بالاسم. من دروس ١ و ٥.`, done: R`أول [[-Apply]] بينسخ، والتاني [[اتعمل: 0]]. ولو عدّلت النسخة اللي في المكان بإيدك، الخطة بتقول [[ناقص]] لأن الـ hash اختلف، و [[-Apply]] بيرجّعها. وجرّبه بمكان هدف في فولدر مؤقت الأول.`, sol: R`النوع الجديد تلات أجزاء، والباقي زي أداة المشروع اللي فات بالظبط:

~~~powershell setup-dev.ps1
# في لوب قراية العناصر: مسار المصدر كمان نسبي لفولدر الإعدادات
if ($item.Source -and -not [IO.Path]::IsPathRooted($item.Source)) { $item.Source = Join-Path $cfgDir $item.Source }

# في Test-Item
'copy'   { return (Test-Path $Item.Path -PathType Leaf) -and
                  (Get-FileHash $Item.Path).Hash -eq (Get-FileHash $Item.Source).Hash }

# في Get-Current
'copy'   { if (Test-Path $Item.Path) { 'hash ' + (Get-FileHash $Item.Path).Hash.Substring(0, 8) } else { '(مفيش)' } }

# في Set-Item2
'copy'   {
    New-Item -ItemType Directory (Split-Path $Item.Path) -Force | Out-Null
    Copy-Item -Path $Item.Source -Destination $Item.Path -Force
}
~~~

~~~powershell setup.psd1
@{
    Items = @(
        @{ Kind = 'dir';  Name = 'فولدر المشاريع'; Path   = 'lab-code' }
        @{ Kind = 'copy'; Name = '.gitconfig';     Source = 'dotfiles\.gitconfig'; Path = 'fake-home\.gitconfig' }
    )
}
~~~

الهدف في التجربة [[fake-home\.gitconfig]] جوه فولدر المعمل. على جهازك الحقيقي هتكتب [[Path = '~\.gitconfig']] بعد ما تجرّب.

~~~powershell
foreach ($n in 1, 2) { "--- -Apply $n"; .\setup-dev.ps1 -Apply | Select-Object -Last 1; "كود: $LASTEXITCODE" }
Add-Content .\fake-home\.gitconfig "[core]$__btn$__btteditor = notepad"     # تعديل بالإيد
.\setup-dev.ps1; "كود: $LASTEXITCODE"
.\setup-dev.ps1 -Apply | Select-Object -Last 2
"نفس الـ hash؟ $((Get-FileHash .\fake-home\.gitconfig).Hash -eq (Get-FileHash .\dotfiles\.gitconfig).Hash)"
~~~

~~~text الناتج (PowerShell 7.7)
--- -Apply 1
كان موجود: 0 | اتعمل: 2 | فشل: 0
كود: 0
--- -Apply 2
كان موجود: 2 | اتعمل: 0 | فشل: 0
كود: 0
== الخطة ==

Name           Kind الحالة Before
----           ---- ------ ------
فولدر المشاريع dir  موجود  C:\Users\student\lab\lab-code
.gitconfig     copy ناقص   hash 055A2CA6

ناقص: 1 من 2
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 2
  [اتعمل] .gitconfig
كان موجود: 1 | اتعمل: 1 | فشل: 0
نفس الـ hash؟ True
~~~

في 5.1 نفس الأرقام والـ hash نفسه ([[055A2CA6]]: نفس البايتات = نفس الـ hash في أي نسخة).

**الـ hash مش الاسم ولا التاريخ**: [[Get-FileHash]] (SHA256 افتراضيًا) بيتغيّر لو أي بايت اتغيّر، فالتعديل اللي بالإيد بان [[ناقص]] رغم إن الملف موجود بنفس الاسم. والتاريخ مش هينفع: [[Copy-Item]] بيحافظ على تاريخ التعديل، والنسخة ممكن تتعدّل في نفس الدقيقة.

**[[Split-Path]] + [[New-Item -Force]] قبل النسخ**: الفولدر الهدف ممكن ميبقاش موجود (أول مرة على جهاز جديد)، و [[Copy-Item]] مبيعملش فولدرات ناقصة.

**الاتجاه واحد**: النسخة اللي في [[dotfiles]] هي المرجع، والأداة بترجّع اللي في المكان ليها. لو انت اللي عدّلت في المكان وعايز تحتفظ بالتعديل، انسخه لـ [[dotfiles]] الأول.` },
        { lvl: 'متوسط', t: R`اعمل الملف من جهازك الحالي`, what: R`سكربت [[export-setup.ps1]] بيقرا [[git config --global --list]] (والبرامج اللي انت عايزها من [[winget list]]) ويكتب [[setup.psd1]] لوحده. بدل ما تكتبه من الصفر، تولّده من جهاز شغّال وتنضّفه. من دروس ٢ و ٣.`, done: R`الملف اللي اتولّد بيتقري بـ [[Import-PowerShellDataFile]] من غير error، ولما تشغّل [[setup-dev.ps1]] بيه على نفس الجهاز الخطة بتقول [[ناقص: 0]] والكود [[0]]: الجهاز بيطابق الملف اللي اتعمل منه.`, sol: R`~~~powershell export-setup.ps1
param([string]$Out = 'setup.psd1', [string[]]$WingetIds = @(), [string]$GitConfigFile)

$gitScope = @(if ($GitConfigFile) { '--file', $GitConfigFile } else { '--global' })
function Format-Psd1String([string]$s) { "'" + ($s -replace "'", "''") + "'" }

$lines = @('@{', '    Items = @(')

foreach ($id in $WingetIds) {
    winget list --id $id --exact 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) {
        $lines += "        @{ Kind = 'winget'; Name = $(Format-Psd1String $id); Id = $(Format-Psd1String $id) }"
    } else {
        Write-Warning "$id مش متسطّب هنا، مش هيتكتب في الملف"
    }
}

$pairs  = foreach ($kv in git config @gitScope --list) { $k, $v = $kv -split '=', 2; [pscustomobject]@{ Key = $k; Value = $v } }
$groups = $pairs | Group-Object Key
foreach ($g in $groups) {
    if ($g.Count -gt 1) { Write-Warning "$($g.Name) ليه $($g.Count) قيم؛ النوع gitcfg بيدعم قيمة واحدة، فمش هيتكتب"; continue }
    $key = $g.Name; $value = $g.Group[0].Value
    $lines += "        @{ Kind = 'gitcfg'; Name = $(Format-Psd1String $key); Key = $(Format-Psd1String $key); Value = $(Format-Psd1String $value) }"
}

$lines += '    )', '}'
$lines | Set-Content -Path $Out -Encoding utf8
"اتكتب $Out فيه $($lines.Count - 4) عنصر"
~~~

التجربة على ملف git مؤقت ([[$env:GIT_CONFIG_GLOBAL]] متحوّل لملف في المعمل، فـ [[--global]] بيكتب ويقرا منه، وفيه مفتاح [[safe.directory]] بقيمتين عن قصد)، وبعدين أداة المشروع الأول بالملف اللي اتولّد:

~~~powershell
git config --global --list
.\export-setup.ps1 -WingetIds 'Git.Git', 'Totally.NotInstalled.Xyz' 3>&1 | ForEach-Object { "$_" }
Get-Content .\setup.psd1
(Import-PowerShellDataFile .\setup.psd1).Items.Count
.\setup-dev.ps1 -Config .\setup.psd1 | Select-Object -Last 2
"كود: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
user.name=nour-dev
user.email=nour@example.com
core.autocrlf=true
init.defaultbranch=main
alias.last=log -1 HEAD --format='%h %s'
safe.directory=C:/code/a
safe.directory=C:/code/b
Totally.NotInstalled.Xyz مش متسطّب هنا، مش هيتكتب في الملف
safe.directory ليه 2 قيم؛ النوع gitcfg بيدعم قيمة واحدة، فمش هيتكتب
اتكتب setup.psd1 فيه 6 عنصر
@{
    Items = @(
        @{ Kind = 'winget'; Name = 'Git.Git'; Id = 'Git.Git' }
        @{ Kind = 'gitcfg'; Name = 'alias.last'; Key = 'alias.last'; Value = 'log -1 HEAD --format=''%h %s''' }
        @{ Kind = 'gitcfg'; Name = 'core.autocrlf'; Key = 'core.autocrlf'; Value = 'true' }
        @{ Kind = 'gitcfg'; Name = 'init.defaultbranch'; Key = 'init.defaultbranch'; Value = 'main' }
        @{ Kind = 'gitcfg'; Name = 'user.email'; Key = 'user.email'; Value = 'nour@example.com' }
        @{ Kind = 'gitcfg'; Name = 'user.name'; Key = 'user.name'; Value = 'nour-dev' }
    )
}
6
ناقص: 0 من 6
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 0
~~~

في 5.1 نفس التحذيرات ونفس النتيجة ([[ناقص: 0 من 6]] وكود ٠)، بس ترتيب العناصر في الملف زي ترتيب [[--list]] (user.name الأول)، لأن [[Group-Object]] في 5.1 بيسيب المجموعات بترتيب أول ظهور، وفي 7 بيرتّبهم بالاسم.

**أول نسخة طلّعت «ناقص: 1 من 7»**: كانت بتكتب أول قيمة لأي مفتاح متكرر ([[safe.directory = C:/code/a]])، و [[git config --get]] على مفتاح ليه أكتر من قيمة بيرجّع **آخر** واحدة ([[C:/code/b]])، فالمقارنة فشلت على نفس الجهاز اللي الملف اتعمل منه. النوع [[gitcfg]] مبني على قيمة واحدة لكل مفتاح، فالصح إن المفاتيح المتكررة متتكتبش وتطلع تحذير، وتتعمل لها نوع لوحدها لو محتاجها (بـ [[--get-all]] و [[--add]]).

**[[Group-Object Key]]** بيجمّع السطور حسب المفتاح، فالمتكرر بيبان بـ [[Count]] أكبر من ١. وفي 7 بيرتّب المجموعات بالاسم، وعشان كده الملف طالع مرتّب أبجديًا.

**[[Format-Psd1String]]** بتحط القيمة بين [[' ']] وتكرّر أي [[']] جواها ([[''%h %s'']]): دي طريقة الهروب في النص أحادي العلامة في PowerShell. من غيرها قيمة [[alias.last]] كانت هتقفل النص في النص وملف الإعدادات يبوظ. و [[Import-PowerShellDataFile]] قراه وعدّ ٦ عناصر، يعني الملف سليم.

**[[init.defaultbranch]] بحروف صغيرة**: [[git config --list]] بيطلّع أسامي الأقسام والمفاتيح صغيرة دايمًا، و [[--get]] مبيفرّقش فيها، فالفحص شغال. القيمة نفسها بتتقارن بـ [[-eq]] زي الدرس.

**[[3>&1]]** بيجيب التحذيرات (stream رقم ٣) في الناتج العادي عشان تبان في الترتيب.

البرامج: [[winget list]] كله طويل ومليان برامج جاية مع ويندوز، فالسكربت بياخد الـ ids اللي انت عايزها في [[-WingetIds]] ويتأكد إنها متسطّبة قبل ما يكتبها.` },
        { lvl: 'متوسط', t: R`فحص الانحراف كل أسبوع`, what: R`مهمة مجدولة (مشروع ٤) بتشغّل الأداة من غير [[-Apply]] كل أسبوع، و [[-GitConfigFile]] لو بتجرّب، وبتسجّل النتيجة في JSONL، وبتنبّه بس لو الكود بقى [[2]] بعد ما كان [[0]]. من دروس ٤ و ٥.`, done: R`قبل ما تسجّل المهمة، [[pwsh -NoProfile -NonInteractive -File]] من [[C:\]] بيشتغل ويرجّع [[0]]. ولو غيّرت إعداد بإيدك، التشغيل اللي بعده بيدّي إشعار واحد فيه اسم الإعداد، والتشغيل التالت مبيدّيش.`, sol: R`الأداة هي بتاعة المشروع الأول ومعاها [[-Json]] من تمرين درس ٤، والفحص الأسبوعي سكربت صغير حواليها:

~~~powershell drift-check.ps1
# drift-check.ps1 — بيشغّل setup-dev.ps1 من غير -Apply، ويسجّل، وينبّه لما الحالة تبعد
param([string]$GitConfigFile)

$tool   = Join-Path $PSScriptRoot 'setup-dev.ps1'
$config = Join-Path $PSScriptRoot 'setup.psd1'
$log    = Join-Path $PSScriptRoot 'drift.jsonl'
$alerts = Join-Path $PSScriptRoot 'alerts.txt'

$toolArgs = @{ Config = $config; Json = $true }
if ($GitConfigFile) { $toolArgs.GitConfigFile = $GitConfigFile }
$out  = & $tool @toolArgs
$code = $LASTEXITCODE

$plan    = @(($out -join "$__btn") | ConvertFrom-Json) | ForEach-Object { $_ }
$missing = @($plan | Where-Object { -not $_.Ok } | ForEach-Object { $_.Name })

$prev = $null
if (Test-Path $log) {
    $last = Get-Content $log -Encoding utf8 | Select-Object -Last 1
    try { $prev = ($last | ConvertFrom-Json).code } catch { $prev = $null }
}

[pscustomobject]@{ t = (Get-Date).ToString('o'); code = $code; missing = $missing } |
    ConvertTo-Json -Compress | Add-Content -Path $log -Encoding utf8

if ($code -eq 2 -and $prev -ne 2) {
    $msg = '{0:yyyy-MM-dd HH:mm} انحراف: {1}' -f (Get-Date), ($missing -join '، ')
    Add-Content -Path $alerts -Value $msg -Encoding utf8
    $msg
}
exit $code
~~~

~~~powershell setup.psd1
@{
    Items = @(
        @{ Kind = 'gitcfg'; Name = 'اسمك في git';   Key = 'user.name';     Value = 'nour-dev' }
        @{ Kind = 'gitcfg'; Name = 'نهايات السطور'; Key = 'core.autocrlf'; Value = 'true' }
        @{ Kind = 'dir';    Name = 'فولدر المشاريع'; Path = 'lab-code' }
    )
}
~~~

جرّبته زي المهمة بالظبط: عملية جديدة، [[-NonInteractive]]، واقف في [[C:\]]، والمسار كامل:

~~~powershell
.\setup-dev.ps1 -Config .\setup.psd1 -GitConfigFile $cfg -Apply | Select-Object -Last 1
$full = Join-Path $PWD 'drift-check.ps1'
function Invoke-Drift([string]$Label) {
    "--- $Label"
    Push-Location C:\
    & pwsh -NoProfile -NonInteractive -File $full -GitConfigFile $cfg
    "  كود: $LASTEXITCODE"
    Pop-Location
}
Invoke-Drift 'تشغيل ١ (الجهاز مظبوط)'
git config --file $cfg core.autocrlf input
Invoke-Drift 'تشغيل ٢ (بعد ما غيّرت core.autocrlf)'
Invoke-Drift 'تشغيل ٣ (لسه متغيّر)'
git config --file $cfg core.autocrlf true
Invoke-Drift 'تشغيل ٤ (رجّعته)'
Get-Content .\drift.jsonl
@(Get-Content .\alerts.txt).Count
~~~

~~~text الناتج (PowerShell 7.7، الوقت في اللوج اتشال)
كان موجود: 0 | اتعمل: 3 | فشل: 0
--- تشغيل ١ (الجهاز مظبوط)
  كود: 0
--- تشغيل ٢ (بعد ما غيّرت core.autocrlf)
2026-12-23 23:11 انحراف: نهايات السطور
  كود: 2
--- تشغيل ٣ (لسه متغيّر)
  كود: 2
--- تشغيل ٤ (رجّعته)
  كود: 0
{"t":"…","code":0,"missing":[]}
{"t":"…","code":2,"missing":["نهايات السطور"]}
{"t":"…","code":2,"missing":["نهايات السطور"]}
{"t":"…","code":0,"missing":[]}
1
~~~

في 5.1 ([[powershell -NoProfile -NonInteractive -File]]) نفس الأكواد الأربعة ونفس اللوج وإشعار واحد.

**إشعار واحد بس**: الشرط [[$code -eq 2 -and $prev -ne 2]]، و [[$prev]] هو كود آخر سطر في اللوج قبل التشغيل ده. التشغيل التالت لقى قبله ٢ فسكت. ولما رجّعت الإعداد ورجع ٠، الدورة اللي بعدها لو حصل انحراف هتبلّغ تاني.

**[[($out -join "$__btn") | ConvertFrom-Json]]**: [[$out]] جاي من [[& $tool]]، وأي نص بيطلع من سكربت بيتجمّع كمصفوفة. الـ [[-join]] بيضمن إنه نص واحد قبل التحويل في أي نسخة. و [[| ForEach-Object { $_ }]] بعدها عشان 5.1 بيرجّع مصفوفة الـ JSON كـ object واحد مش عناصر.

**[[Push-Location C:\]]**: المهمة المجدولة بتبدأ في فولدر النظام مش فولدر السكربت، فكل المسارات في [[drift-check.ps1]] متحسبة من [[$PSScriptRoot]]. لو كان فيه [[.\setup-dev.ps1]] كان هيفشل هنا قبل ما يفشل في المهمة.

**المهمة نفسها** (من التوثيق، متسجّلتش على جهاز التجربة؛ [[Register-ScheduledTask]] بيغيّر الجهاز). الـ action والـ trigger اتعملوا في الذاكرة بس عشان أشوفهم:

~~~powershell
$action  = New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument ('-NoProfile -NonInteractive -WindowStyle Hidden -File "{0}"' -f $full)
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Sunday -At '10:00'
$trigger | Format-List DaysOfWeek, WeeksInterval, StartBoundary
# والتسجيل (من التوثيق، متشغّلش هنا):
# Register-ScheduledTask -TaskName 'setup-drift' -Action $action -Trigger $trigger
~~~

~~~text الناتج (PowerShell 7.7، التاريخ اتشال)
DaysOfWeek    : 1
WeeksInterval : 1
StartBoundary : YYYY-MM-DDT08:00:00Z
~~~

[[DaysOfWeek = 1]] هو الحد (كل يوم bit: الحد ١ والاتنين ٢ والتلات ٤...). و [[StartBoundary]] بالـ UTC: الساعة ١٠ عندي (+02:00) = ٨ UTC.` },
        { lvl: 'كبير', t: R`setup-dev كامل لفريقك`, what: R`الأداة كلها: config من ملف، وأنواع [[winget]] و [[gitcfg]] و [[dir]] و [[file]] و [[line]] و [[copy]]، وخطة بأكواد [[0]] و [[2]] و [[1]]، و [[-Apply]] و [[-Force]] و [[-Json]]، ولوج بكل عملية فيه الوقت والقيمة قبل وبعد، وفحص إن winget موجود، و [[Start-Transcript]] لملف في كل تشغيل. وسكربت [[test-idempotent.ps1]] بيشغّلها مرتين على [[-GitConfigFile]] وفولدرات مؤقتة ويتأكد إن التانية [[اتعمل: 0]]. من الخمس دروس.`, done: R`[[test-idempotent.ps1]] بيخرج بـ [[0]] على جهازك، وبيخرج بـ [[1]] لو بوّظت فحص نوع واحد عمدًا (مثلًا خليت [[file]] يقارن من غير [[-Raw]]). عنصر فاشل بيطلع بالاسم في الملخص واللوج وكود [[1]]، والتشغيل بعد التصليح بيعمله هو بس. ومفيش أي تشغيل لمس [[~/.gitconfig]] الحقيقي في الاختبارات.`, ext: R`زوّد نوع [[module]] بيتأكد إن موديول PowerShell متسطّب بنسخة معيّنة، ونوع [[envvar]]، و [[-Only gitcfg]] يشغّل نوع واحد. وحط الأداة و [[setup.team.psd1]] في repo، وخلي GitHub Actions يشغّل [[test-idempotent.ps1]] على [[windows-latest]] في كل push.`, sol: R`~~~powershell setup-dev.ps1
param(
    [switch]$Apply,
    [switch]$Force,
    [switch]$Json,
    [string]$Config,
    [string]$GitConfigFile,
    [string]$LogDir
)

if (-not $Config) { $Config = Join-Path $PSScriptRoot 'setup.psd1' }
if (-not $LogDir) { $LogDir = Join-Path $PSScriptRoot 'logs' }
New-Item -ItemType Directory $LogDir -Force | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$opLog = Join-Path $LogDir 'operations.jsonl'
$gitScope = @(if ($GitConfigFile) { '--file', $GitConfigFile } else { '--global' })

# ---------- الأنواع: فحص، وقيمة حالية، وتنفيذ ----------
function Test-Item {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget list --id $Item.Id --exact 2>&1 | Out-Null; return $LASTEXITCODE -eq 0 }
        'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; return $cur -ceq $Item.Value }
        'dir'    { return Test-Path $Item.Path -PathType Container }
        'file'   { return (Test-Path $Item.Path -PathType Leaf) -and ((Get-Content $Item.Path -Raw) -ceq $Item.Value) }
        'line'   { return (Test-Path $Item.Path -PathType Leaf) -and (@(Get-Content $Item.Path) -ccontains $Item.Line) }
        'copy'   { return (Test-Path $Item.Path -PathType Leaf) -and
                          (Get-FileHash $Item.Path).Hash -eq (Get-FileHash $Item.Source).Hash }
        default  { throw "نوع مش معروف: $($Item.Kind)" }
    }
}

function Get-Current {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget list --id $Item.Id --exact 2>&1 | Out-Null; if ($LASTEXITCODE -eq 0) { 'متسطّب' } else { 'مش متسطّب' } }
        'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; if ($cur) { $cur } else { '(مفيش)' } }
        'dir'    { if (Test-Path $Item.Path) { 'موجود' } else { '(مفيش)' } }
        'file'   { if (Test-Path $Item.Path) { "$((Get-Item $Item.Path).Length) بايت" } else { '(مفيش)' } }
        'line'   { if (Test-Path $Item.Path) { "$(@(Get-Content $Item.Path).Count) سطر" } else { '(مفيش)' } }
        'copy'   { if (Test-Path $Item.Path) { 'hash ' + (Get-FileHash $Item.Path).Hash.Substring(0, 8) } else { '(مفيش)' } }
    }
}

function Set-Item2 {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget install --id $Item.Id --exact --silent --accept-package-agreements --accept-source-agreements 2>&1 | Out-Null }
        'gitcfg' { git config @gitScope $Item.Key $Item.Value 2>&1 | Out-Null }
        'dir'    { New-Item -ItemType Directory $Item.Path -Force -ErrorAction Stop | Out-Null }
        'file'   { Set-Content -Path $Item.Path -Value $Item.Value -NoNewline -Encoding utf8 -ErrorAction Stop }
        'line'   {
            $add = @($Item.Line)
            if ((Test-Path $Item.Path) -and (Get-Item $Item.Path).Length -gt 0) {
                $raw = [IO.File]::ReadAllText((Resolve-Path $Item.Path).Path)
                if (-not $raw.EndsWith("$__btn")) { $add = @('') + $add }
            }
            Add-Content -Path $Item.Path -Value $add -Encoding utf8 -ErrorAction Stop
        }
        'copy'   {
            New-Item -ItemType Directory (Split-Path $Item.Path) -Force -ErrorAction Stop | Out-Null
            Copy-Item -Path $Item.Source -Destination $Item.Path -Force -ErrorAction Stop
        }
    }
}

function Write-Op {
    param($Row, [string]$Result, [string]$After, [string]$ErrorText)
    [pscustomobject]@{
        t = (Get-Date).ToString('o'); name = $Row.Name; kind = $Row.Kind
        before = $Row.Before; after = $After; result = $Result; error = $ErrorText
    } | ConvertTo-Json -Compress | Add-Content -Path $opLog -Encoding utf8
}

# ---------- التشغيل ----------
$exitCode = 0
if (-not $Json) { Start-Transcript -Path (Join-Path $LogDir "run-$stamp.txt") | Out-Null }
# الشغل كله في دالة: return بتخرج منها، و finally وبعده exit بيتنفّذوا دايمًا
function Invoke-Setup {
    # ١. الإعدادات
    try   { $data = Import-PowerShellDataFile -Path $Config -ErrorAction Stop }
    catch { "ملف الإعدادات فيه مشكلة: $($_.Exception.Message)"; $script:exitCode = 1; return }
    $cfgDir = Split-Path (Resolve-Path $Config).Path
    $Items = foreach ($i in $data.Items) {
        $item = [pscustomobject]$i
        foreach ($prop in 'Path', 'Source') {
            if ($item.$prop) {
                $p = $item.$prop -replace '^~', $HOME
                if (-not [IO.Path]::IsPathRooted($p)) { $p = Join-Path $cfgDir $p }
                $item.$prop = $p
            }
        }
        $item
    }

    # ٢. winget موجود؟
    if (($Items | Where-Object Kind -eq 'winget') -and -not (Get-Command winget -ErrorAction SilentlyContinue)) {
        'winget مش موجود على الجهاز ده. حدّث App Installer الأول، ومفيش حاجة اتغيّرت.'
        $script:exitCode = 1; return
    }

    # ٣. الخطة
    $plan = foreach ($item in $Items) {
        $ok = Test-Item $item
        [pscustomobject]@{ Name = $item.Name; Kind = $item.Kind; Ok = $ok; Before = Get-Current $item; Item = $item }
    }
    $todo = @($plan | Where-Object { -not $_.Ok })

    if ($Json) {
        $plan | Select-Object Name, Kind, Ok, Before | ConvertTo-Json
    } else {
        '== الخطة =='
        $plan | Format-Table -AutoSize Name, Kind, @{n='الحالة';e={ if ($_.Ok) { 'موجود' } else { 'ناقص' } }}, Before | Out-String -Width 200
        "ناقص: $($todo.Count) من $($plan.Count)"
    }

    if (-not $Apply) {
        if (-not $Json) { 'مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.' }
        $script:exitCode = if ($todo.Count -eq 0) { 0 } else { 2 }
        return
    }

    # ٤. التأكيد
    if ($todo.Count -and -not $Force) {
        try   { $answer = Read-Host "نفّذ $($todo.Count) تغييرات؟ (y/n)" }
        catch { $answer = '' }   # تحت -NonInteractive بيرمي، والفاضي = لأ
        if ($answer -ne 'y') { 'اتلغى. مفيش حاجة اتغيّرت.'; $script:exitCode = 1; return }
    }

    # ٥. التنفيذ والفحص التاني
    $done = 0; $failedNames = @()
    foreach ($row in $todo) {
        $err = $null
        try { Set-Item2 $row.Item } catch { $err = $_.Exception.Message }
        $after = Get-Current $row.Item
        if (Test-Item $row.Item) { $done++; '  [اتعمل] ' + $row.Name; Write-Op $row 'done' $after $err }
        else                     { $failedNames += $row.Name; '  [فشل]   ' + $row.Name; Write-Op $row 'failed' $after $err }
    }
    "كان موجود: $($plan.Count - $todo.Count) | اتعمل: $done | فشل: $($failedNames.Count)"
    if ($failedNames) { 'اللي فشل: ' + ($failedNames -join '، '); $script:exitCode = 1 }
}

try   { Invoke-Setup }
catch { "وقف بخطأ: $($_.Exception.Message)"; $exitCode = 1 }
finally {
    if (-not $Json) { Stop-Transcript | Out-Null }
}
exit $exitCode
~~~

~~~powershell test-idempotent.ps1
# test-idempotent.ps1 — بيشغّل setup-dev.ps1 مرتين في فولدر مؤقت ويتأكد إن التانية مغيّرتش حاجة
param([string]$Tool)

if (-not $Tool) { $Tool = Join-Path $PSScriptRoot 'setup-dev.ps1' }
$Tool = (Resolve-Path $Tool).Path
$shell = (Get-Process -Id $PID).Path          # نفس الـ PowerShell اللي شغّال دلوقتي
$root  = Join-Path ([IO.Path]::GetTempPath()) ("setup-test-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory "$root\dotfiles" -Force | Out-Null
"[core]$__btn$__bttautocrlf = true$__btn" | Set-Content "$root\dotfiles\.gitconfig" -NoNewline -Encoding utf8
@'
@{
    Items = @(
        @{ Kind = 'winget'; Name = 'Git';            Id     = 'Git.Git' }
        @{ Kind = 'gitcfg'; Name = 'user.name';      Key    = 'user.name'; Value = 'test-user' }
        @{ Kind = 'dir';    Name = 'code';           Path   = 'code' }
        @{ Kind = 'file';   Name = '.editorconfig';  Path   = 'code\.editorconfig'; Value = "root = true$__btn[*]$__btnindent_style = space$__btn" }
        @{ Kind = 'line';   Name = 'gitignore';      Path   = 'code\.gitignore';    Line  = 'node_modules/' }
        @{ Kind = 'copy';   Name = 'dotfile';        Source = 'dotfiles\.gitconfig'; Path = 'home\.gitconfig' }
    )
}
'@ | Set-Content "$root\setup.psd1" -Encoding utf8

# بصمة ملف git الحقيقي قبل، عشان نتأكد إن الاختبار ملمسهوش
$realGit = if ($env:GIT_CONFIG_GLOBAL) { $env:GIT_CONFIG_GLOBAL } else { Join-Path $HOME '.gitconfig' }
$before  = if (Test-Path $realGit) { (Get-FileHash $realGit).Hash } else { 'none' }

$common = @('-NoProfile', '-NonInteractive', '-File', $Tool, '-Config', "$root\setup.psd1",
            '-GitConfigFile', "$root\gitconfig", '-LogDir', "$root\logs", '-Apply', '-Force')
$run1 = & $shell @common; $code1 = $LASTEXITCODE
$run2 = & $shell @common; $code2 = $LASTEXITCODE

$after   = if (Test-Path $realGit) { (Get-FileHash $realGit).Hash } else { 'none' }
$summary = $run2 | Where-Object { $_ -like 'كان موجود:*' }
$checks  = [ordered]@{
    'التشغيل الأول خلص بـ 0'         = $code1 -eq 0
    'التشغيل التاني خلص بـ 0'        = $code2 -eq 0
    'التشغيل التاني: اتعمل 0 وفشل 0' = [bool]($summary -match 'اتعمل: 0 \| فشل: 0')
    'ملف git الحقيقي متلمسش'          = $before -eq $after
}
foreach ($k in $checks.Keys) { '{0}  {1}' -f $(if ($checks[$k]) { 'PASS' } else { 'FAIL' }), $k }
if ($code2 -ne 0 -or -not $checks['التشغيل التاني: اتعمل 0 وفشل 0']) { '--- ناتج التشغيل التاني'; $run2 | Where-Object { $_ -match '\[|كان موجود' } }

Remove-Item $root -Recurse -Force
exit $(if ($checks.Values -contains $false) { 1 } else { 0 })
~~~

**الاختبار، وبعدين نسخة بايظة عمدًا** (فحص [[file]] من غير [[-Raw]]):

~~~powershell
pwsh -NoProfile -File .\test-idempotent.ps1; "كود: $LASTEXITCODE"
(Get-Content .\setup-dev.ps1 -Raw).Replace('((Get-Content $Item.Path -Raw) -ceq $Item.Value)', '((Get-Content $Item.Path) -ceq $Item.Value)') |
    Set-Content .\setup-broken.ps1 -Encoding utf8
pwsh -NoProfile -File .\test-idempotent.ps1 -Tool .\setup-broken.ps1; "كود: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
PASS  التشغيل الأول خلص بـ 0
PASS  التشغيل التاني خلص بـ 0
PASS  التشغيل التاني: اتعمل 0 وفشل 0
PASS  ملف git الحقيقي متلمسش
كود: 0
FAIL  التشغيل الأول خلص بـ 0
FAIL  التشغيل التاني خلص بـ 0
FAIL  التشغيل التاني: اتعمل 0 وفشل 0
PASS  ملف git الحقيقي متلمسش
--- ناتج التشغيل التاني
  [فشل]   .editorconfig
كان موجود: 5 | اتعمل: 0 | فشل: 1
كود: 1
~~~

**عنصر فاشل، واللوج، و [[-Json]]، والحالتين اللي لازم يقفوا:**

~~~powershell
# setup.psd1 فيه: dir اسمه «فولدر المشاريع» و winget بـ id وهمي اسمه «برنامج غلط»
.\setup-dev.ps1 -Apply -Force -GitConfigFile $cfg; "كود: $LASTEXITCODE"
Get-Content .\logs\operations.jsonl
(Get-ChildItem .\logs -Filter 'run-*.txt').Count
.\setup-dev.ps1 -Json -GitConfigFile $cfg; "كود: $LASTEXITCODE"
Remove-Item .\lab-code
pwsh -NoProfile -NonInteractive -File .\setup-dev.ps1 -Apply -GitConfigFile $cfg 2>&1 | Select-Object -Last 1
"كود: $LASTEXITCODE   الفولدر: $(Test-Path .\lab-code)"
$env:PATH = "$env:SystemRoot\System32"      # كأن winget مش موجود
pwsh -NoProfile -NonInteractive -File .\setup-dev.ps1 -Apply -Force -GitConfigFile $cfg
"كود: $LASTEXITCODE   الفولدر: $(Test-Path .\lab-code)"
~~~

~~~text الناتج (PowerShell 7.7، الوقت في اللوج اتشال)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
فولدر المشاريع dir    ناقص   (مفيش)
برنامج غلط     winget ناقص   مش متسطّب


ناقص: 2 من 2
  [اتعمل] فولدر المشاريع
  [فشل]   برنامج غلط
كان موجود: 0 | اتعمل: 1 | فشل: 1
اللي فشل: برنامج غلط
كود: 1
{"t":"…","name":"فولدر المشاريع","kind":"dir","before":"(مفيش)","after":"موجود","result":"done","error":""}
{"t":"…","name":"برنامج غلط","kind":"winget","before":"مش متسطّب","after":"مش متسطّب","result":"failed","error":""}
1
[
  {
    "Name": "فولدر المشاريع",
    "Kind": "dir",
    "Ok": true,
    "Before": "موجود"
  },
  {
    "Name": "برنامج غلط",
    "Kind": "winget",
    "Ok": false,
    "Before": "مش متسطّب"
  }
]
كود: 2
اتلغى. مفيش حاجة اتغيّرت.
كود: 1   الفولدر: False
winget مش موجود على الجهاز ده. حدّث App Installer الأول، ومفيش حاجة اتغيّرت.
كود: 1   الفولدر: False
~~~

في 5.1 (الاختبار بيشغّل الأداة بـ [[powershell]] لوحده لأنه بياخد مسار الـ PowerShell الشغّال) نفس الـ PASS والـ FAIL والأكواد كلها، والـ JSON بالشكل بتاع 5.1 (أربع مسافات ومسافتين بعد النقطتين).

**[[winget install]] في التجربة مسطّبش حاجة**: [[winget]] في المعمل كان سكربت قدّام الحقيقي في الـ PATH، [[list]] بيروح للحقيقي و [[install]] بيتسجّل ويرجّع «ملقيتش». فالعنصر اللي فشل هنا فشل بنفس الطريقة اللي id غلط كان هيفشل بيها.

**أهم bug لقيته وأنا بجرّبها**: في أول نسخة، [[Read-Host]] تحت [[-NonInteractive]] خلّى الأداة تخرج بـ **٠** والفولدر متعملش. السبب إن الـ error بتاع [[Read-Host]] من نوع statement-terminating: بره أي [[try]] بيوقّف السطر بتاعه بس والسكربت بيكمّل (ده اللي في تمرين درس ٤)، بس جوه [[try { Invoke-Setup } finally { }]] من غير [[catch]] وقّف البلوك كله، و [[finally]] اشتغل، وبعدين السكربت كمّل لـ [[exit $exitCode]] و [[$exitCode]] لسه [[0]]. يعني المهمة المجدولة كانت هتقول «تمام» على تشغيل اتلغى. الحل في مكانين: [[try/catch]] حوالين [[Read-Host]] نفسه (الفاضي = لأ)، و [[catch]] في البلوك الكبير يحط [[$exitCode = 1]] لأي حاجة توقّف الشغل. جرّبت الفرق ده لوحده كمان:

~~~powershell rh.ps1
try { $a = Read-Host 'x'; 'بعد Read-Host جوه try' } catch { "catch مسكه: $($_.Exception.GetType().Name)" }
$b = Read-Host 'y'; 'بعد Read-Host بره try'
try { $c = Read-Host 'z'; 'جوه try/finally' } finally { 'finally' }
'بعد try/finally'
~~~

~~~text pwsh -NoProfile -NonInteractive -File .\rh.ps1 2>$null  (7.7 و 5.1)
catch مسكه: PSInvalidOperationException
بعد Read-Host بره try
finally
بعد try/finally
كود: 0
~~~

السطر [[جوه try/finally]] متطبعش: البلوك وقف عند [[Read-Host]]، وبعده [[finally]]، والسكربت كمّل عادي.

**الشغل كله في دالة [[Invoke-Setup]]**: عشان [[return]] تخرج منها (مش من السكربت)، فـ [[finally]] يقفل الـ transcript، و [[exit]] اللي بعده يتنفّذ دايمًا بالكود الصح. لو كان [[return]] في السكربت نفسه جوه [[try]]، السكربت كان هيخلص من غير ما يوصل لـ [[exit]].

**[[test-idempotent.ps1]] بيشغّل الأداة في عملية جديدة** ([[(Get-Process -Id $PID).Path]] = نفس الـ PowerShell اللي شغّال) بـ [[-NonInteractive]] و [[-Force]]، على فولدر في الـ TEMP وملف git مؤقت، فمفيش أي تشغيل بيلمس [[~/.gitconfig]]. والسطر الرابع بيثبت ده بالـ hash قبل وبعد.

**النسخة البايظة وقعت من أول تشغيل**: [[Get-Content]] من غير [[-Raw]] بيرجّع مصفوفة سطور، و [[-ceq]] على مصفوفة بيرجّع العناصر اللي بتساوي (مفيش)، فالفحص التاني بعد الكتابة قال «لسه ناقص» → [[فشل]] وكود ١ في التشغيلين.

**اللوج فيه القيمة قبل وبعد لكل عملية**، و [[error]] بيتملى بس لو [[Set-Item2]] رمى (winget مبيرميش، بيرجّع كود، فالحكم جه من الفحص). والـ transcript ملف لكل تشغيل في [[logs\run-<الوقت>.txt]] (واحد بس هنا لأن تشغيل [[-Json]] مبيبدأش transcript عشان ميلخبطش الـ JSON).` },
        { lvl: 'فكرة', t: R`جهازك في ملف واحد`, what: R`اكتب «جهازي المثالي» كـ config: البرامج، وإعدادات git، وفولدرات المشاريع، و dotfiles، واختصارات الـ profile، وإعدادات تانية انت بتظبطها بإيدك كل مرة تفرمت. واختار انت الأنواع الجديدة اللي محتاجها وابنيها بنفس الدورة: افحص، نفّذ، افحص تاني.`, done: R`على جهازك الحالي الخطة بتقول [[ناقص: 0]]، وعلى جهاز جديد (أو VM أو Windows Sandbox) أمر واحد [[-Apply]] بيوصّله لنفس الحالة، والتشغيل التاني بعده [[اتعمل: 0]].`, ext: R`زوّد نوع لـ [[wsl]] و VS Code extensions بـ [[code --install-extension]]، وخلي الأداة تعمل نسخة احتياطية من أي ملف قبل ما تكتب فوقه، واعمل ملف لكل دور ([[frontend]] و [[backend]]) بيورّثوا من ملف أساسي.`, sol: R`ده ملفي، والأداة هي بتاعة المشروع اللي فات ومعاها نوع جديد اخترته: [[module]] (موديول PowerShell بنسخة أدنى):

~~~powershell setup.mine.psd1
@{
    Items = @(
        # البرامج
        @{ Kind = 'winget'; Name = 'Git';               Id     = 'Git.Git' }
        @{ Kind = 'winget'; Name = 'PowerShell 7';      Id     = 'Microsoft.PowerShell' }
        # git
        @{ Kind = 'gitcfg'; Name = 'اسمي في git';       Key    = 'user.name';          Value = 'nour-dev' }
        @{ Kind = 'gitcfg'; Name = 'الفرع الافتراضي';   Key    = 'init.defaultBranch'; Value = 'main' }
        @{ Kind = 'gitcfg'; Name = 'نهايات السطور';     Key    = 'core.autocrlf';      Value = 'true' }
        # فولدرات وملفات
        @{ Kind = 'dir';    Name = 'فولدر المشاريع';    Path   = 'code' }
        @{ Kind = 'file';   Name = '.editorconfig';     Path   = 'code\.editorconfig'; Value = "root = true$__btn[*]$__btnindent_style = space$__btnindent_size = 2$__btn" }
        @{ Kind = 'copy';   Name = 'اختصارات الـ profile'; Source = 'dotfiles\profile.ps1'; Path = 'fake-profile\profile.ps1' }
        @{ Kind = 'line';   Name = 'الـ profile بيحمّلها'; Path = 'fake-profile\Microsoft.PowerShell_profile.ps1'; Line = '. "$PSScriptRoot\profile.ps1"' }
        # نوع جديد: موديول PowerShell بنسخة أدنى
        @{ Kind = 'module'; Name = 'PSResourceGet';     Module = 'Microsoft.PowerShell.PSResourceGet'; MinVersion = '1.0.0' }
        @{ Kind = 'module'; Name = 'Pester 5';          Module = 'Pester'; MinVersion = '5.0.0' }
    )
}
~~~

~~~powershell setup-dev.ps1
# في Test-Item
'module' { return [bool](Get-Module -ListAvailable -Name $Item.Module | Where-Object { $_.Version -ge [version]$Item.MinVersion }) }

# في Get-Current
'module' { $m = Get-Module -ListAvailable -Name $Item.Module | Sort-Object Version -Descending | Select-Object -First 1
           if ($m) { "$($m.Version)" } else { '(مفيش)' } }

# في Set-Item2 (متشغّلش في التجربة: بيسطّب من PSGallery، من التوثيق)
'module' { Install-PSResource -Name $Item.Module -Version "[$($Item.MinVersion),)" -Scope CurrentUser -TrustRepository -ErrorAction Stop }
~~~

~~~powershell
.\setup-dev.ps1 -Config .\setup.mine.psd1 -GitConfigFile $cfg; "كود: $LASTEXITCODE"
# -Apply مرتين على نفس الملف من غير سطور الموديولات (عشان التجربة متسطّبش)
(Get-Content .\setup.mine.psd1) | Where-Object { $_ -notmatch "Kind = 'module'" } | Set-Content .\setup.lab.psd1 -Encoding utf8
foreach ($n in 1, 2) {
    .\setup-dev.ps1 -Config .\setup.lab.psd1 -GitConfigFile $cfg -Apply -Force | Where-Object { $_ -is [string] -and $_ -match 'كان موجود|فشل' }
    "  كود: $LASTEXITCODE"
}
Get-Content .\fake-profile\Microsoft.PowerShell_profile.ps1
~~~

~~~text الناتج (PowerShell 7.7)
== الخطة ==

Name                 Kind   الحالة Before
----                 ----   ------ ------
Git                  winget موجود  متسطّب
PowerShell 7         winget موجود  متسطّب
اسمي في git          gitcfg ناقص   (مفيش)
الفرع الافتراضي      gitcfg ناقص   (مفيش)
نهايات السطور        gitcfg ناقص   (مفيش)
فولدر المشاريع       dir    ناقص   (مفيش)
.editorconfig        file   ناقص   (مفيش)
اختصارات الـ profile copy   ناقص   (مفيش)
الـ profile بيحمّلها line   ناقص   (مفيش)
PSResourceGet        module موجود  1.3.1
Pester 5             module ناقص   3.4.0


ناقص: 8 من 11
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود: 2
كان موجود: 2 | اتعمل: 7 | فشل: 0
  كود: 0
كان موجود: 9 | اتعمل: 0 | فشل: 0
  كود: 0
. "$PSScriptRoot\profile.ps1"
~~~

في 5.1 الفرق الوحيد إن [[PSResourceGet]] [[ناقص]] (مش جاي مع 5.1)، فالخطة [[ناقص: 9 من 11]]. وباقي النتايج زي 7.7.

**[[Pester 5]] ناقص و [[Before]] بيقول [[3.4.0]]**: ويندوز جاي معاه Pester 3.4 قديم في فولدر 5.1، و [[Get-Module -ListAvailable]] بيشوفه. لو كان الفحص «الموديول موجود؟» بس، كان هيقول تمام وانت محتاج 5. عشان كده النوع فيه [[MinVersion]] والمقارنة بـ [[[version]]] (مش نص: [['10.0' -ge '9.0']] كنص False).

**التشغيل التاني [[اتعمل: 0]]** على التسع عناصر اللي اتنفّذت فعلًا، و [[line]] كتب سطر التحميل مرة واحدة بس.

**الجهاز الجديد**: الخطوة الأخيرة ([[-Apply]] على VM أو Windows Sandbox فاضي) مش متشغّلة هنا. على جهاز جديد هتحتاج قبلها حاجتين من التوثيق: winget بييجي مع App Installer (حدّثه من الـ Store لو [[winget]] مش موجود، والأداة بتقف وتقولك)، و [[Install-PSResource]] جاي مع PowerShell 7.4 وأحدث، فشغّل الأداة بـ [[pwsh]] مش [[powershell]]. وفي Windows Sandbox الملفات اللي بتعملها بتتمسح لما تقفله، فجرّب فيه براحتك.` },
      ],
      n: R`أداة [[setup-dev.ps1]] بتظبط جهاز من الصفر: برامج وإعدادات وفولدرات. والحتة المهمة إنها **آمنة تتشغّل تاني** — التشغيل التاني بيلاقي كل حاجة مظبوطة فمبيعملش حاجة`,
      items: [
        {
          cmd: "مشروع ٥ — يعني إيه idempotent",
          pre: ["ps/مشروع ٤ — الفحوصات كبيانات", "ps/if / switch", "ps/New-Item", "ps/Test-Path"],
          ref: [
            { t: "Microsoft Learn: about_Switch", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_switch" },
            { t: "Microsoft Learn: New-Item", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item" },
            { t: "Microsoft Learn: Test-Path", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-path" },
            { t: "Microsoft Learn: winget install", url: "https://learn.microsoft.com/en-us/windows/package-manager/winget/install" },
          ],
          title: "افحص الأول، واعمل الناقص بس، وافحص تاني",
            learn: R`الفرق بين «نفّذ الأمر ده» و«اتأكد إن الحالة دي موجودة»، والدورة اللي بتحقّقها.`,
          out: R`أداة تشغّلها عشر مرات والنتيجة واحدة.`,
          use: {
            prog: R`[[PUT]] في HTTP بتبقى idempotent و [[POST]] لأ — نفس الفكرة بالظبط. وكل نظام بيعيد المحاولة محتاج العمليات تبقى آمنة للتكرار.`,
            cs: R`[[f(f(x)) = f(x)]]. والفايدة إن إعادة المحاولة بتبقى مجانية: مش محتاج تعرف العملية اتعملت قبل كده ولا لأ.`,
            work: R`السكربت اللي بتخاف تشغّله تاني هو سكربت هتشغّله مرة واحدة وتنساه. واللي مش بتخاف منه بيبقى جزء من شغلك.`,
          },
          desc: R`أغلب سكربتات التظبيط بتتكتب بالشكل ده:

[[winget install Git.Git]]، وبعدها [[git config --global user.name "..."]]، وبعدها [[mkdir C:\code]].

شغال — **مرة واحدة**. تشغّله تاني؟ [[mkdir]] هيرمي error إن الفولدر موجود، و [[winget install]] على برنامج متسطّب بيدوّر على نسخة أحدث ويحاول يحدّثه (التوثيق: [[--no-upgrade]] بس هو اللي بيمنع ده)، يعني تشغيل تاني ممكن يغيّر نسخة برنامج من غير ما تقصد. فالسكربت بيقع في النص، وانت مش عارف اتعمل إيه واللي لأ.

الفرق في صياغة المطلوب:

«**سطّب** Git» أمر، وبيتنفّذ مرة.
«**اتأكد إن** Git متسطّب» وصف لحالة، وبيتحقّق أي عدد مرات.

والتحويل بين الاتنين دورة من تلات خطوات لكل عنصر:

**افحص** — هل الحالة المطلوبة موجودة؟
**نفّذ** — لو لأ بس.
**افحص تاني** — عشان تتأكد إن اللي عملته نجح فعلًا.

الخطوة التالتة هي اللي أغلب الناس بتنساها. من غيرها انت بتفترض إن التنفيذ نجح، والأداة بتقولك «اتعمل» وهي مش عارفة. ومع الفحص التاني، الأداة مش بتقول حاجة غير لما تشوفها بعينها.

وفي أداتنا، كل عنصر object فيه نوعه وبياناته (نفس فكرة الفحوصات في مشروع ٤)، وفيه دالتين بس: [[Test-Item]] و [[Set-Item2]].`,
          example: R`# setup-dev.ps1
$Items = @(
    [pscustomobject]@{ Kind = 'winget'; Name = 'Git';            Id    = 'Git.Git' }
    [pscustomobject]@{ Kind = 'gitcfg'; Name = 'اسمك في git';    Key   = 'user.name';  Value = 'nour-dev' }
    [pscustomobject]@{ Kind = 'dir';    Name = 'فولدر المشاريع'; Path  = "$HOME\code" }
)

function Test-Item {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget list --id $Item.Id --exact 2>&1 | Out-Null; return $LASTEXITCODE -eq 0 }
        'gitcfg' { $cur = git config --global --get $Item.Key 2>$null; return $cur -eq $Item.Value }
        'dir'    { return Test-Path $Item.Path -PathType Container }
    }
}

function Set-Item2 {
    param([pscustomobject]$Item)
    switch ($Item.Kind) {
        'winget' { winget install --id $Item.Id --exact --silent --accept-package-agreements 2>&1 | Out-Null }
        'gitcfg' { git config --global $Item.Key $Item.Value 2>&1 | Out-Null }
        'dir'    { New-Item -ItemType Directory $Item.Path -Force | Out-Null }
    }
}

foreach ($item in $Items) {
    if (Test-Item $item) { '  [موجود] ' + $item.Name; continue }
    try { Set-Item2 $item } catch { }
    if (Test-Item $item) { '  [اتعمل] ' + $item.Name }
    else                 { '  [فشل]   ' + $item.Name }
}`,
          lines: [
            R`[[$Items]] قايمة باللي عايزه **يبقى موجود** على الجهاز. دي وصف للحالة المطلوبة، مش خطوات «اعمل كذا وبعدين كذا». و [[@( )]] بتجمّع الـ objects المكتوبة سطر سطر في مصفوفة من غير فواصل.`,
            R`عنصر من نوع برنامج: [[Kind = 'winget']] بيقول للدوال تحت تفحصه وتسطّبه بـ winget، و [[Name]] للعرض، و [[Id]] الاسم الدقيق للحزمة في winget ([[Git.Git]]) اللي هيتبعت لـ [[--id]].`,
            R`عنصر من نوع إعداد git: [[Key]] اسم الإعداد ([[user.name]]) و [[Value]] القيمة اللي لازم يبقى عليها. كل نوع ليه خصايصه، والـ [[Kind]] هو اللي بيحدد أنهي خصايص هتتقري.`,
            R`عنصر من نوع فولدر: [[Path]] المسار اللي لازم يبقى موجود. [[$HOME]] جوه [["..."]] بيتحسب لفولدرك الشخصي، فالمسار بيطلع مطلق.`,
            R`بيقفل [[@( )]]: [[$Items]] دلوقتي مصفوفة فيها ٣ عناصر بأنواع مختلفة.`,
            R`[[Test-Item]] بتجاوب على سؤال واحد بس: «الحالة المطلوبة للعنصر ده موجودة دلوقتي؟» وترجّع [[$true]] أو [[$false]]. ومبتغيّرش أي حاجة، فآمن تناديها أي عدد مرات.`,
            R`[[$Item]] العنصر اللي هيتفحص. نوع [[pscustomobject]] هنا بيوضّح المتوقّع بس، مش بيرفض أنواع تانية.`,
            R`[[switch]] بيقارن [[$Item.Kind]] بكل فرع تحت ويشغّل اللي يطابق. كل نوع ليه طريقة فحص مختلفة، والـ switch ده بيوجّه لكل واحد. ولو نوع مش معروف، مفيش فرع بيتطابق والدالة مبترجّعش حاجة، فالعنصر هيتحسب ناقص.`,
            R`[[winget list --id ... --exact]] بيدوّر على الحزمة دي بالظبط في البرامج المتسطّبة، وبيخرج بصفر لو لقاها. [[2>&1 | Out-Null]] بتبلع كل ناتجه ورسايله؛ لو اتسابت، النصوص دي كانت هتطلع من الدالة مع النتيجة والـ [[if]] اللي بينادي كان هيشوف مصفوفة مليانة فيعتبرها True دايمًا. و [[return $LASTEXITCODE -eq 0]] بترجّع True لو الكود صفر وبتخرج من الدالة كلها.`,
            R`[[git config --global --get]] بيرجّع القيمة الحالية للإعداد، ولو مش موجود بيرجّع ولا حاجة وكود ١. [[2>$null]] بتخفي أي رسالة خطأ. وبنقارن القيمة بالمطلوبة مش بنشوف الوجود بس، فقيمة غلط بتتكشف. انتبه إن [[-eq]] في PowerShell مش بتفرّق بين الحروف الكبيرة والصغيرة؛ لو ده يهمك استخدم [[-ceq]].`,
            R`[[Test-Path -PathType Container]] بيرجّع True بس لو المسار موجود **وفولدر**. من غير [[-PathType]]، ملف عادي بنفس الاسم كان هيعدّي على إنه الفولدر المطلوب، والأداة تقول «موجود» وهو مش فولدر.`,
            R`بيقفل الـ [[switch]].`,
            R`بيقفل [[Test-Item]].`,
            R`[[Set-Item2]] بتعمل العنصر الناقص، ومش بتتنادى غير لما الفحص يقول ناقص. اسمها [[Set-Item2]] مش [[Set-Item]] لأن [[Set-Item]] cmdlet موجود في PowerShell، ودالة بنفس الاسم كانت هتغطّي عليه في السكربت كله.`,
            R`[[$Item]] نفس العنصر اللي اتفحص، بنفس الخصايص ([[Kind]] و [[Id]] أو [[Key]] أو [[Path]]).`,
            R`نفس التقسيم بالنوع زي الفحص بالظبط، فكل نوع ليه فحص وتنفيذ متطابقين. لو ضفت نوع جديد، لازم تضيفه في الـ switch ده وفي بتاع [[Test-Item]].`,
            R`[[winget install]] بالـ id الدقيق، و [[--silent]] بتطلب من المسطّب ميفتحش نوافذ، و [[--accept-package-agreements]] بتوافق على شروط الحزمة عشان ميقفش يسأل. ([[--accept-source-agreements]] بتيجي في الدرس الجاي، ومن غيرها أول تشغيل على جهاز جديد ممكن يقف يسأل.) والناتج بيتبلع لأن الحكم الحقيقي هو الفحص اللي بعده.`,
            R`[[git config --global]] بالمفتاح والقيمة بيكتب الإعداد في ملف [[.gitconfig]] في فولدرك، ولو موجود بقيمة تانية بيكتب فوقها. ده idempotent لوحده: تشغّله عشر مرات والنتيجة واحدة.`,
            R`[[New-Item -ItemType Directory]] بيعمل الفولدر. [[-Force]] هنا معناها «لو موجود متزعقش»: من غيرها بيرمي «already exists»، ومعاها بيرجّع الفولدر الموجود من غير ما يلمس اللي جواه. و [[Out-Null]] بتبلع الـ object اللي بيرجّعه.`,
            R`بيقفل الـ [[switch]].`,
            R`بيقفل [[Set-Item2]].`,
            R`اللوب الرئيسية: [[foreach]] بيلف على كل عنصر في [[$Items]]، و [[$item]] العنصر الحالي. كل عنصر بيعدّي بالتلات خطوات لوحده.`,
            R`**الخطوة ١ (افحص)**: لو موجود، اطبع [[[موجود]]] مع اسمه، و [[continue]] تنط للعنصر اللي بعده من غير ما تنفّذ حاجة. ودي اللي بتخلي التشغيل التاني رخيص ومش بيلمس حاجة.`,
            R`**الخطوة ٢ (نفّذ)**: [[Set-Item2]] للعنصر الناقص. الـ [[try/catch]] بيمسك الأخطاء اللي بتوقّف (terminating) بس؛ أغلب الفشل هنا (برنامج خارجي خرج بكود غلط، أو [[New-Item]] فشل من غير [[-ErrorAction Stop]]) مش بيوصل للـ catch أصلًا. وده مقصود: الحكم الحقيقي في الخطوة الجاية.`,
            R`**الخطوة ٣ (افحص تاني)**: نفس [[Test-Item]] بعد التنفيذ. لو رجّع True، يبقى الحالة اتحقّقت فعلًا، فبس ساعتها بنطبع [[[اتعمل]]]. الأداة متقولش «اتعمل» عشان الأمر اشتغل، بتقولها عشان شافت النتيجة.`,
            R`لو العنصر لسه ناقص بعد التنفيذ، يبقى فيه فشل حقيقي مهما كان الأمر قال إيه، فبنطبع [[[فشل]]] باسمه. واللوب بتكمّل على الباقي.`,
            R`بيقفل اللوب على العناصر.`,
          ],
          try: R`اكتب الملف وشغّله مرتين ورا بعض. المرة التانية المفروض كل السطور تبقى [[موجود]]. وبعدين امسح الفولدر بإيدك وشغّل تاني — المفروض يرجع يعمله هو بس.`,
          practice: [
            { lvl: 'سريع', t: R`في فولدر تجريبي شغّل [[New-Item -ItemType Directory .\demo]] مرتين ورا بعض، وبعدين مرة تالتة بـ [[-Force]]. وشوف [[$Error[0].FullyQualifiedErrorId]] بعد التانية.`, done: R`المرة التانية بترمي error الـ id بتاعه بيبدأ بـ [[DirectoryExist]]، والتالتة بـ [[-Force]] بتعدّي من غير error. يعني [[New-Item]] لوحده «أمر»، ومع [[-Force]] أو فحص [[Test-Path]] بقى «حالة».`, sol: R`~~~powershell
New-Item -ItemType Directory .\demo | Out-Null; 'الأولى: اتعمل'
$Error.Clear()
New-Item -ItemType Directory .\demo
"FullyQualifiedErrorId = $($Error[0].FullyQualifiedErrorId)"
$Error.Clear()
New-Item -ItemType Directory .\demo -Force | Select-Object Name, Mode
"أخطاء بعد -Force: $($Error.Count)"
~~~

~~~text الناتج (PowerShell 7.7)
الأولى: اتعمل
New-Item: C:\Users\student\scripts\a1.ps1:3
Line |
   3 |  New-Item -ItemType Directory .\demo
     |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | An item with the specified name
     | C:\Users\student\lab\demo already exists.

FullyQualifiedErrorId = DirectoryExist,Microsoft.PowerShell.Commands.NewItemCommand

Name Mode
---- ----
demo d----
أخطاء بعد -Force: 0
~~~

في 5.1 الـ error بالشكل القديم ([[New-Item : An item with the specified name ... already exists.]] وتحته [[CategoryInfo : ResourceExists]])، والـ id نفسه بالظبط، و [[Mode]] بيطلع [[d-----]].

**الـ id بيتكوّن من جزئين**: [[DirectoryExist]] (سبب الخطأ) وبعد الفاصلة اسم الـ cmdlet اللي رماه. ده اللي تقارن بيه في [[catch]] لو عايز تمسك الحالة دي بالذات، مش نص الرسالة اللي بيتغيّر مع لغة الجهاز.

**[[$Error.Clear()]] قبل كل خطوة** عشان [[$Error[0]]] يبقى خطأ الخطوة دي بالظبط، و [[$Error.Count]] بعد [[-Force]] يثبت إنها عدّت من غير ولا error.

**[[-Force]] رجّع الفولدر الموجود** (السطر [[demo d----]])، ومسحش ولا لمس اللي جواه. ده اللي بيخليه «حالة»: الفولدر موجود في الآخر، مهما كان قبلها.` },
            { lvl: 'تطبيق', t: R`زوّد نوع [[file]]: ملف لازم يبقى موجود ومحتواه زي [[Value]] بالظبط (زي [[.editorconfig]] بتاع مشاريعك). [[Test-Item]] بيقارن المحتوى بـ [[Get-Content -Raw]] مش الوجود بس. وقبلها جرّب [[New-Item -ItemType File f.txt -Value 'b' -Force]] على ملف فيه كلام.`, done: R`هتلاقي إن [[-Force]] على ملف بيمسح اللي فيه ويكتب الجديد، فمتستخدموش كفحص. والأداة: التشغيل الأول [[اتعمل]]، التاني [[موجود]]، ولو غيّرت سطر في الملف بإيدك التشغيل اللي بعده [[اتعمل]] والمحتوى رجع زي المطلوب.`, sol: R`**الأول، [[-Force]] على ملف:**

~~~powershell
'a' | Set-Content .\f.txt
New-Item -ItemType File .\f.txt -Value 'b' -Force | Out-Null
"المحتوى بعدها: [$(Get-Content .\f.txt -Raw)]"
~~~

~~~text الناتج (7.7 و 5.1)
المحتوى بعدها: [b]
~~~

اللي كان فيه [[a]] اتمسح. مع الفولدر [[-Force]] معناها «متزعقش»، ومع الملف معناها «اكتب فوقه». عشان كده متنفعش فحص للملفات.

**النوع الجديد** سطر في كل [[switch]] من بتوع درس ١ (الباقي زي ما هو):

~~~powershell setup-dev.ps1
# في Test-Item
'file'   { return (Test-Path $Item.Path -PathType Leaf) -and ((Get-Content $Item.Path -Raw) -ceq $Item.Value) }

# في Set-Item2
'file'   { Set-Content -Path $Item.Path -Value $Item.Value -NoNewline -Encoding utf8 }

# والعنصر
$Items = @(
    [pscustomobject]@{ Kind = 'file'; Name = '.editorconfig'; Path = "$PSScriptRoot\.editorconfig"
                       Value = "root = true$__btn[*]$__btnindent_style = space$__btn" }
)
~~~

~~~powershell
'--- تشغيل ١'; .\setup-dev.ps1
'--- تشغيل ٢'; .\setup-dev.ps1
'--- غيّرت سطر بإيدي'
(Get-Content .\.editorconfig -Raw).Replace('space', 'tab') | Set-Content .\.editorconfig -NoNewline
'--- تشغيل ٣'; .\setup-dev.ps1
Get-Content .\.editorconfig
~~~

~~~text الناتج (7.7 و 5.1)
--- تشغيل ١
  [اتعمل] .editorconfig
--- تشغيل ٢
  [موجود] .editorconfig
--- غيّرت سطر بإيدي
--- تشغيل ٣
  [اتعمل] .editorconfig
root = true
[*]
indent_style = space
~~~

**[[-NoNewline]] في الكتابة** هو اللي بيخلي التشغيل التاني [[موجود]]: من غيره [[Set-Content]] بيزوّد سطر جديد في الآخر، و [[Get-Content -Raw]] بيرجّعه، فالمحتوى عمره ما هيساوي [[Value]] والأداة هتكتب الملف في كل تشغيل. الفحص والتنفيذ لازم يوصفوا نفس الحالة بالظبط.

**[[-Raw]] في القراية**: بيرجّع الملف كنص واحد. من غيره بيرجّع مصفوفة سطور، والمقارنة بنص فيه [[$__btn]] مبتطلعش True أبدًا.

**[[-ceq]]** عشان [[Space]] و [[space]] مختلفين في ملف إعدادات. و [[-PathType Leaf]] عشان فولدر بنفس الاسم ميعدّيش.

في 5.1، [[-Encoding utf8]] بيكتب BOM في أول الملف، و [[Get-Content -Raw]] بيشيله وهو بيقرا، فالمقارنة شغالة في الاتنين (الناتج فوق طالع من الاتنين).` },
            { lvl: 'تحدي', t: R`نوع [[line]]: سطر لازم يبقى موجود في ملف (زي [[node_modules/]] في [[.gitignore]]) من غير ما يتكرر ومن غير ما يلمس باقي السطور. وفكّر: لو الملف مش موجود أصلًا؟ ولو آخر سطر فيه مالوش newline؟`, done: R`بعد ٣ تشغيلات ورا بعض [[(Select-String -Path .gitignore -Pattern '^node_modules/$').Count]] بيطبع [[1]]، وباقي السطور زي ما هي بنفس الترتيب، وملف مش موجود بيتعمل فيه السطر ده بس، وسطر آخره من غير newline مبيتلزقش فيه السطر الجديد.`, sol: R`~~~powershell setup-dev.ps1
# في Test-Item
'line'   { return (Test-Path $Item.Path -PathType Leaf) -and (@(Get-Content $Item.Path) -ccontains $Item.Line) }

# في Set-Item2
'line'   {
    $add = @($Item.Line)
    if ((Test-Path $Item.Path) -and (Get-Item $Item.Path).Length -gt 0) {
        $raw = [IO.File]::ReadAllText((Resolve-Path $Item.Path).Path)
        if (-not $raw.EndsWith("$__btn")) { $add = @('') + $add }
    }
    Add-Content -Path $Item.Path -Value $add -Encoding utf8
}

# والعنصر
$Items = @(
    [pscustomobject]@{ Kind = 'line'; Name = 'node_modules في .gitignore'; Path = "$PSScriptRoot\.gitignore"; Line = 'node_modules/' }
)
~~~

جرّبته على ملف فيه سطرين وآخره **من غير newline**، وبعدين من غير ملف خالص، وبعدين [[Add-Content]] لوحده عشان تشوف ليه الحتة دي لازمة:

~~~powershell
[IO.File]::WriteAllText("$PWD\.gitignore", "dist/$__btr$__btn.env")
1..3 | ForEach-Object { "تشغيل $_"; .\setup-dev.ps1 }
"عدد node_modules/: $((Select-String -Path .gitignore -Pattern '^node_modules/$').Count)"
Get-Content .\.gitignore | ForEach-Object { "  |$_|" }
'--- ملف مش موجود'
Remove-Item .\.gitignore
.\setup-dev.ps1
Get-Content .\.gitignore | ForEach-Object { "  |$_|" }
'--- Add-Content لوحده على ملف آخره من غير newline'
[IO.File]::WriteAllText("$PWD\t.txt", "dist/")
Add-Content .\t.txt 'node_modules/'
Get-Content .\t.txt | ForEach-Object { "  |$_|" }
~~~

~~~text الناتج (7.7 و 5.1)
تشغيل 1
  [اتعمل] node_modules في .gitignore
تشغيل 2
  [موجود] node_modules في .gitignore
تشغيل 3
  [موجود] node_modules في .gitignore
عدد node_modules/: 1
  |dist/|
  |.env|
  |node_modules/|
--- ملف مش موجود
  [اتعمل] node_modules في .gitignore
  |node_modules/|
--- Add-Content لوحده على ملف آخره من غير newline
  |dist/node_modules/|
~~~

**السطر الأخير هو الفخ**: [[Add-Content]] بيكتب في آخر الملف بالظبط، فلو آخر سطر مالوش newline السطر الجديد بيتلزق فيه ([[dist/node_modules/]])، و [[.gitignore]] كده باظ في سطرين مش واحد. عشان كده بنقرا الملف كنص ([[ReadAllText]]) ونشوف آخره: لو مش [[$__btn]] بنبدأ بعنصر فاضي في [[$add]]، و [[Add-Content]] بيكتب كل عنصر في سطر، فالعنصر الفاضي بيقفل السطر القديم الأول.

**[[Resolve-Path]]** لأن [[ReadAllText]] من .NET وبيحسب المسار النسبي من فولدر العملية مش من [[$PWD]] (فخ مشروع ٤).

**[[-ccontains]] مش [[-match]]**: بيقارن السطر كله بالظبط، فسطر زي [[# node_modules/ قديم]] مش هيتحسب موجود. و [[@( )]] حوالين [[Get-Content]] عشان ملف فيه سطر واحد يرجع مصفوفة برضه.

**ملف مش موجود**: الفحص رجّع False (أول شرط في [[-and]])، و [[Add-Content]] عمل الملف وكتب فيه السطر لوحده. وباقي السطور في الحالة الأولى فضلت بنفس ترتيبها لأننا بنضيف في الآخر بس ومبنعيدش كتابة الملف.` },
          ],
          flag: "script",
          deep: {
            why: R`سكربت التظبيط بتشغّله لما تفرمت، أو لما تيجي تضيف حاجة ناقصة، أو لما تشك إن حاجة اتغيّرت. التلات حالات دول محتاجين إنه يشتغل تاني من غير ما تخاف. ولو بتخاف، هتكتب الأمر بإيدك بدله، والملف هيبقى قديم.`,
            how: R`الـ idempotence معناها إن تطبيق العملية مرتين زي تطبيقها مرة: [[f(f(x)) = f(x)]]. في HTTP، [[PUT]] و [[DELETE]] المفروض يكونوا كده و [[POST]] لأ — وعشان كده إعادة إرسال [[POST]] بتعمل طلبين.

بعض الأوامر idempotent لوحدها: [[New-Item -Force]] و [[Set-Content]] و [[git config <key> <value>]]. وبعضها لأ: [[Add-Content]] (بيضيف كل مرة) و [[winget install]] (لو البرنامج متسطّب بيحاول يحدّثه، والتوثيق بيقول إن [[--no-upgrade]] هو اللي بيمنع ده).

الدورة الثلاثية (Test → Set → Test) هي النمط اللي Ansible بيسمّيه check mode و Puppet بيسمّيه desired state. والفحص التاني اسمه verify، وهو اللي بيحوّل «نفّذت الأمر» لـ «الحالة بقت زي المطلوب».

و [[switch]] على النوع هي أبسط نسخة من الـ polymorphism: نوع العنصر بيحدد الفحص والتنفيذ. لما تكبر، تقدر تحوّلها لـ hashtable من scriptblocks، أو كلاس لكل نوع.

وفيه حالة تالتة مهمة: عنصر موجود **بقيمة غلط**. [[git config]] مش بس «موجود ولا لأ» — القيمة ممكن تبقى حاجة تانية. عشان كده الفحص بيقارن ([[$cur -eq $Item.Value]])، مش بيشوف الوجود بس. ودي اللي بتخلي الأداة تكشف الانحراف (درس ٥).`,
            when: R`أي سكربت تظبيط أو نشر أو تهيئة. وكل سكربت هيتشغّل بالتكرار.`,
            mistakes: R`تنفّذ من غير ما تفحص فتاخد أخطاء في التشغيل التاني. أو تفحص الوجود بس من غير ما تقارن القيمة، فميكشفش الانحراف. أو تنسى الفحص التاني فتقول «اتعمل» وهي متعملتش. أو تحط [[try/catch]] حوالي اللوب كلها بدل كل عنصر.`
          },
          teach: R`## نفس المطلوب، صياغتين

~~~powershell أوامر: بتشتغل مرة
winget install Git.Git
git config --global user.name 'nour-dev'
New-Item -ItemType Directory "$HOME\code"
~~~

شغّله تاني:

| الأمر | التشغيل التاني |
|---|---|
| [[winget install]] | بيحاول يحدّث البرنامج لنسخة أحدث (من التوثيق؛ [[--no-upgrade]] بيمنعه) |
| [[git config]] | شغال (ده idempotent لوحده) |
| [[New-Item]] | خطأ: [[An item with the specified name ... already exists.]] |

السكربت بيقع في النص، وانت مش عارف اتعمل إيه.

~~~powershell حالة مطلوبة: بتتحقّق أي عدد مرات
'اتأكد إن Git متسطّب'
'اتأكد إن user.name = nour-dev'
'اتأكد إن فولدر code موجود'
~~~

---

## ١. الدورة: تلات خطوات

~~~text لكل عنصر
افحص   ──موجود؟──>  عدّي
   │
   ├─ مش موجود ──> نفّذ ──> افحص تاني ──> اتعمل / فشل
~~~

~~~powershell setup-dev.ps1
foreach ($item in $Items) {
    if (Test-Item $item) { '  [موجود] ' + $item.Name; continue }
    try { Set-Item2 $item } catch { }
    if (Test-Item $item) { '  [اتعمل] ' + $item.Name }
    else                 { '  [فشل]   ' + $item.Name }
}
~~~

**الفحص التاني هو الحتة اللي بتتنسى.** من غيره انت بتفترض إن التنفيذ نجح. ومعاه، الأداة مبتقولش «اتعمل» غير لما تشوفها بعينها.

---

## ٢. العناصر بيانات (زي مشروع ٤)

~~~powershell
$Items = @(
    [pscustomobject]@{ Kind = 'winget'; Name = 'Git';            Id   = 'Git.Git' }
    [pscustomobject]@{ Kind = 'gitcfg'; Name = 'اسمك في git';    Key  = 'user.name'; Value = 'nour-dev' }
    [pscustomobject]@{ Kind = 'dir';    Name = 'فولدر المشاريع'; Path = "$HOME\code" }
)
~~~

نوع جديد = حالة جديدة في [[switch]]. عنصر جديد = سطر في القايمة.

---

## ٣. أوامر idempotent لوحدها، وأوامر لأ

| الأمر | idempotent؟ |
|---|---|
| [[New-Item -Force]] | **أيوه** — موجود يبقى ميعملش حاجة |
| [[Set-Content]] | **أيوه** — بيكتب نفس المحتوى |
| [[git config <key> <value>]] | **أيوه** — بيكتب فوق |
| [[Add-Content]] | **لأ** — بيضيف كل مرة |
| [[winget install]] | **لأ** — لو متسطّب بيحاول يحدّثه (من التوثيق) |

اللي في النص الأول مش محتاج فحص. اللي تحت محتاج.

> لاحظ [[-Force]] في [[New-Item]]: معناها هنا «متزعقش لو موجود»، وهي اللي بتحوّل الأمر لـ idempotent.

---

## ٤. وحالة تالتة: موجود بقيمة غلط

~~~powershell الفحص بيقارن، مش بيشوف الوجود بس
'gitcfg' { $cur = git config --global --get $Item.Key 2>$null; return $cur -eq $Item.Value }
~~~

لو [[user.name]] موجود بس قيمته حاجة تانية، الفحص بيرجّع [[$false]] والأداة بتصلّحه. ودي اللي هتخلي الأداة تكشف الانحراف في درس ٥.

---

## ٥. الناتج الحقيقي

~~~text اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7 (و 5.1 نفس السطور)
  [موجود] Git
  [اتعمل] اسمك في git
  [اتعمل] فولدر المشاريع
~~~

وتاني مرة:

~~~text اتشغّل فعلًا
  [موجود] Git
  [موجود] اسمك في git
  [موجود] فولدر المشاريع
~~~

مفيش ولا عملية اتنفّذت. ودي الأداة اللي مش بتخاف تشغّلها.

(التجربة كانت في فولدر معمل: [[$env:GIT_CONFIG_GLOBAL]] متحوّل لملف تجريبي فـ [[--global]] مكتبش في إعداداتك، والفولدر جوه فولدر المعمل بدل [[$HOME\code]]. و Git كان متسطّب فعلًا، فـ [[winget install]] متنادتش.)

---

## الخلاصة

- اوصف **الحالة المطلوبة**، مش الخطوات.
- الدورة: افحص ← نفّذ لو ناقص ← **افحص تاني**.
- العناصر بيانات، والـ [[switch]] بيفرّق بين الأنواع.
- الفحص **يقارن القيمة**، مش يشوف الوجود بس.
- [[try/catch]] حوالي كل عنصر، مش حوالي اللوب.`,
          sol: R`الدورة الثلاثية في ٦ سطور، والناتج الحقيقي في التشغيل الأول والتاني. التشغيل التاني مفيهوش ولا عملية.`,
          solCode: R`foreach ($item in $Items) {
    if (Test-Item $item) { '  [موجود] ' + $item.Name; continue }
    try { Set-Item2 $item } catch { }
    if (Test-Item $item) { '  [اتعمل] ' + $item.Name }
    else                 { '  [فشل]   ' + $item.Name }
}

# التشغيل الأول (اتشغّل فعلًا على ويندوز 11، PowerShell 7.7 و 5.1):
#   [موجود] Git
#   [اتعمل] اسمك في git
#   [اتعمل] فولدر المشاريع
#
# والتشغيل التاني:
#   [موجود] Git
#   [موجود] اسمك في git
#   [موجود] فولدر المشاريع`
        },

        {
          cmd: "مشروع ٥ — البرامج بـ winget",
          pre: ["ps/مشروع ٥ — يعني إيه idempotent", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: winget list", url: "https://learn.microsoft.com/en-us/windows/package-manager/winget/list" },
            { t: "Microsoft Learn: winget install", url: "https://learn.microsoft.com/en-us/windows/package-manager/winget/install" },
            { t: "winget-cli: Return codes", url: "https://github.com/microsoft/winget-cli/blob/master/doc/windows/package-manager/winget/returnCodes.md" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
          ],
          title: "list هو الفحص، و install للناقص بس",
          learn: R`تستخدم [[winget list]] كفحص وتقرا كود خروجه، وتسطّب بس اللي ناقص.`,
          out: R`التشغيل التاني مبيفتحش winget أصلًا للبرامج المتسطبة.`,
          use: {
            prog: R`نفس النمط في كل مدير حزم: [[npm ls]] قبل [[npm i]]، و [[pip show]] قبل [[pip install]]. الفحص رخيص والتسطيب غالي.`,
            net: R`تسطيب حزم على سيرفر من غير فحص بيخلي كل تشغيل يستهلك شبكة ووقت. والفحص بيحوّل السكربت من دقايق لتواني.`,
            work: R`جهاز جديد = ملف واحد وأمر واحد. وبعد كده، أي برنامج تضيفه للملف بيتسطّب لوحده في أي جهاز.`,
          },
          desc: R`[[winget]] مدير الحزم اللي جاي مع ويندوز. وعشان نستخدمه في أداة idempotent محتاجين حاجتين:

**فحص رخيص.** [[winget list --id <الاسم> --exact]] بتدوّر في البرامج المتسطّبة على جهازك، ومبتسطّبش ولا بتغيّر حاجة (بتقارن بفهرس المصدر بس عشان تقولك لو فيه تحديث). وبترجّع **صفر** لو لقته، وكود سالب لو ملقهوش. فالفحص بتاعنا سطر واحد: شغّلها وشوف [[$LASTEXITCODE]].

**تسطيب صامت.** [[winget install]] عادةً بيسأل عن الموافقة على الشروط. في سكربت مفيش حد يرد (نفس درس مشروع ٤)، فمحتاجين:

[[--exact]] عشان ميسطّبش حاجة شبه الاسم.
[[--silent]] عشان المسطّب نفسه ميفتحش نوافذ.
[[--accept-package-agreements]] و [[--accept-source-agreements]] عشان الموافقات.

وفي الـ id: اكتبه بالظبط زي ما [[winget search]] بيطلّعه ([[Git.Git]]، [[Microsoft.VisualStudioCode]]، [[Microsoft.PowerShell]]). ومع [[--exact]]، أي حرف غلط معناه «مش لاقيه» بدل ما يسطّب حاجة تانية — وده اللي انت عايزه. وحتى الحروف الكبيرة والصغيرة: [[git.git]] مع [[--exact]] رجّع «مش لاقي» عندي و [[Git.Git]] متسطّب.

وكود الخروج بتاع [[winget]] بيطلع رقم سالب غريب. سببه إنه [[HRESULT]] بيتعرض كـ signed integer: [[-1978335212]] هو [[0x8A150014]]، ومعناه «ملقيتش حاجة». ومش محتاج تحفظ الأرقام — محتاج تعرف إن **غير الصفر يعني مش تمام**.`,
          example: R`# الفحص: بيرجّع صفر لو البرنامج متسطّب
winget list --id Git.Git --exact
"كود الخروج: $LASTEXITCODE"

winget list --id Totally.NotInstalled.Xyz --exact
"كود الخروج: $LASTEXITCODE"

# وفي الأداة
function Test-Winget {
    param([string]$Id)
    winget list --id $Id --exact 2>&1 | Out-Null
    return $LASTEXITCODE -eq 0
}

function Install-Winget {
    param([string]$Id)
    winget install --id $Id --exact --silent --accept-package-agreements --accept-source-agreements 2>&1 | Out-Null
}`,
          lines: [
            R`[[winget list]] بيدوّر في البرامج **المتسطّبة على جهازك**، مش في كتالوج الحزم زي [[winget search]]. [[--id Git.Git]] بيحدّد الحزمة بالـ id بتاعها، و [[--exact]] بيمنع المطابقة الجزئية (وبيفرّق بين الحروف الكبيرة والصغيرة)، فـ [[Git.Git]] متطابقش حزمة تانية اسمها فيه Git. لو لقاها بيطبع صف فيه الاسم والنسخة.`,
            R`[[$LASTEXITCODE]] فيه كود الخروج بتاع آخر برنامج خارجي، وهنا winget. [[0]] معناها لقى الحزمة متسطّبة. ده الرقم اللي الأداة هتعتمد عليه، مش النص اللي اتطبع، لأن النص ممكن يتغيّر مع نسخة winget أو لغة الجهاز.`,
            R`نفس الفحص على id مش موجود عمدًا، عشان تشوف شكل «مش متسطّب» بعينك: winget بيطبع إنه ملقاش حزمة تطابق.`,
            R`المرة دي الكود رقم سالب كبير ([[-1978335212]]). ده HRESULT من winget بيتعرض signed، ولو حوّلته hex بيطلع [[0x8A150014]] يعني «ملقيتش حزمة». المهم إنه مش صفر، فالفحص هيقول «ناقص».`,
            R`[[Test-Winget]] بتلف الفحص في دالة بترجّع True أو False بس، عشان الأداة تنادي [[if (Test-Winget 'Git.Git')]] من غير ما تهتم بتفاصيل winget.`,
            R`[[$Id]] الـ id الدقيق للحزمة. الـ [[string]] بيضمن إن أي حاجة تتبعت تتحوّل نص قبل ما تتحط في أمر winget.`,
            R`نفس [[winget list]] بالـ id، بس [[2>&1]] بيحوّل الأخطاء (stderr) لنفس مجرى الناتج، و [[Out-Null]] بيرمي الاتنين. ده مش تجميل بس: أي نص بيطلع جوه دالة بيبقى جزء من اللي بترجّعه، فلو النص اتساب الدالة كانت هترجّع مصفوفة نصوص ومعاها الـ bool، و [[if]] كان هيعتبرها True حتى لو البرنامج مش موجود.`,
            R`[[$LASTEXITCODE -eq 0]] بتقارن الكود بصفر وترجّع True أو False، و [[return]] بترجّع النتيجة دي وتخرج من الدالة. [[$LASTEXITCODE]] لسه شايل كود winget لأن [[Out-Null]] cmdlet مش برنامج خارجي، فمش بيغيّره.`,
            R`بيقفل [[Test-Winget]].`,
            R`[[Install-Winget]] دالة التسطيب، ومش بتتنادى غير لما [[Test-Winget]] يقول ناقص. ومش بترجّع حاجة عن قصد: اللي بيقرّر نجحت ولا لأ هو [[Test-Winget]] تاني بعدها.`,
            R`[[$Id]] نفس الـ id اللي اتفحص، فالفحص والتسطيب بيتكلموا عن نفس الحزمة بالظبط.`,
            R`[[winget install]] بالـ id و [[--exact]] عشان ميسطّبش حزمة شبيهة. [[--silent]] بتطلب من المسطّب ميفتحش نوافذ، و [[--accept-package-agreements]] و [[--accept-source-agreements]] بيوافقوا على شروط الحزمة والمصدر مقدّمًا عشان winget ميقفش يسأل. كلهم لأن مفيش حد قدام الشاشة يرد. و [[2>&1 | Out-Null]] عشان نفس السبب اللي في الفحص.`,
            R`بيقفل [[Install-Winget]].`,
          ],
          try: R`جرّب [[winget list --id Git.Git --exact]] واطبع [[$LASTEXITCODE]]. وبعدين جرّب بـ id غلط. وبعدين شوف الفرق لو شلت [[--exact]] وكتبت [[--id Git]] بس.`,
          practice: [
            { lvl: 'سريع', t: R`لف على ٣ ids ([[Git.Git]] و [[Microsoft.PowerShell]] و [[Totally.NotInstalled.Xyz]]) وشغّل [[Test-Winget]] لكل واحد، وطلّع جدول فيه [[Id]] و [[Installed]].`, done: R`جدول ٣ صفوف، والـ id الوهمي [[False]] دايمًا، والباقي يطابق اللي بيطلّعه [[winget list]] عندك. وكل الجدول طلع من غير ما يفتح أي نافذة ولا يسأل سؤال.`, sol: R`~~~powershell
function Test-Winget {
    param([string]$Id)
    winget list --id $Id --exact 2>&1 | Out-Null
    return $LASTEXITCODE -eq 0
}
'Git.Git', 'Microsoft.PowerShell', 'Totally.NotInstalled.Xyz' | ForEach-Object {
    [pscustomobject]@{ Id = $_; Installed = Test-Winget $_ }
} | Format-Table -AutoSize

# والمقارنة بـ winget نفسه
winget list --id Microsoft.PowerShell --exact; "كود: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7، winget v1.30.320)
Id                       Installed
--                       ---------
Git.Git                       True
Microsoft.PowerShell          True
Totally.NotInstalled.Xyz     False

Name       Id                   Version Source
-----------------------------------------------
PowerShell Microsoft.PowerShell 7.7.1.0 winget
كود: 0
~~~

في 5.1 نفس الجدول بالظبط (winget برنامج خارجي، فمش فارق مين بيناديه).

**[[ForEach-Object]] بيطلّع object لكل id**، والجدول بيتعمل مرة واحدة في الآخر. و [[Installed]] جاية من [[Test-Winget]] اللي بترجّع bool بس، لأن [[2>&1 | Out-Null]] بلعت الجدول اللي winget بيطبعه.

**ولا نافذة ولا سؤال** لأن [[list]] مبيسطّبش حاجة. وفي التجربة [[install]] مش متنادي أصلًا.` },
            { lvl: 'تطبيق', t: R`شوف ليه [[--exact]] مش رفاهية: [[winget list --id Microsoft.Power]] واطبع [[$LASTEXITCODE]]، وبعدين نفس الأمر بـ [[--exact]].`, done: R`من غير [[--exact]] الكود [[0]] لو عندك أي برنامج الـ id بتاعه فيه [[Microsoft.Power]] (زي [[Microsoft.PowerShell]])، ومع [[--exact]] الكود [[-1978335212]]. يعني الفحص من غير [[--exact]] ممكن يقول «متسطّب» وهو لاقي برنامج تاني خالص.`, sol: R`~~~powershell
winget list --id Microsoft.Power
"من غير --exact: $LASTEXITCODE"
winget list --id Microsoft.Power --exact
"مع --exact: $LASTEXITCODE"
# وحروف صغيرة
winget list --id git.git --exact | Out-Null; "git.git مع --exact: $LASTEXITCODE"
winget list --id git.git | Out-Null;         "git.git من غير --exact: $LASTEXITCODE"
~~~

الأمر الأول طبع جدول فيه ٧ برامج عندي (PowerShell و PowerToys و Power Automate وأربع إضافات لـ PowerToys)، وشلته من هنا عشان طويل. الباقي:

~~~text الناتج (PowerShell 7.7، winget v1.30.320)
من غير --exact: 0
No installed package found matching input criteria.
مع --exact: -1978335212
git.git مع --exact: -1978335212
git.git من غير --exact: 0
~~~

في 5.1 نفس الأكواد بالظبط.

**من غير [[--exact]] لقى أكتر من برنامج** (عندي ٧ صفوف: PowerShell و PowerToys و Power Automate...)، والكود [[0]]. يعني فحص [[Microsoft.Power]] كان هيقول «متسطّب» بسبب أي برنامج فيهم.

**[[--exact]] بيفرّق بين الحروف الكبيرة والصغيرة كمان**: [[git.git]] مع [[--exact]] رجّع «مش لاقي» رغم إن [[Git.Git]] متسطّب. التوثيق بيقولها: «including checking for case-sensitivity». فاكتب الـ id زي ما هو في عمود [[Id]] بالظبط.` },
            { lvl: 'تحدي', t: R`خلي [[Test-Winget]] يفرّق بين ٣ حالات مش ٢: متسطّب، ومش متسطّب، و winget نفسه مش موجود (جهاز جديد لسه متحدّثش). استخدم [[Get-Command winget -ErrorAction SilentlyContinue]]، والأداة توقف قبل ما تحاول تسطّب أي حاجة لو winget مش موجود.`, done: R`لما تغيّر اسم الأمر جوه الدالة لـ [[wingetx]] تجريبيًا، الخطة بتقول «winget مش موجود» مش «ناقص»، والأداة بتخرج بـ ١ من غير ما تنادي [[install]] ولا مرة. ولما ترجّعه، الحالتين التانيين شغالين زي الأول.`, sol: R`بدل ما أغيّر اسم الأمر جوه الدالة بإيدي، خليته parameter ([[-Exe]]) قيمته الافتراضية [[winget]]، فالتجربة بـ [[wingetx]] بقت سطر:

~~~powershell
function Get-WingetState {
    param([string]$Id, [string]$Exe = 'winget')
    if (-not (Get-Command $Exe -ErrorAction SilentlyContinue)) { return 'NoWinget' }
    & $Exe list --id $Id --exact 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { 'Installed' } else { 'Missing' }
}
function Invoke-Programs {
    param([string[]]$Ids, [string]$Exe = 'winget')
    $plan = foreach ($id in $Ids) { [pscustomobject]@{ Id = $id; State = Get-WingetState $id $Exe } }
    $plan | Format-Table -AutoSize | Out-Host
    if ($plan | Where-Object State -eq 'NoWinget') {
        Write-Host 'winget مش موجود على الجهاز ده. حدّث App Installer من الـ Store الأول.'
        return 1
    }
    foreach ($row in $plan | Where-Object State -eq 'Missing') {
        & $Exe install --id $row.Id --exact --silent --accept-package-agreements --accept-source-agreements 2>&1 | Out-Null
    }
    0
}
$ids = 'Git.Git', 'Totally.NotInstalled.Xyz'
'--- بـ wingetx (كأن winget مش موجود)'
$code = Invoke-Programs $ids 'wingetx'
"الكود: $code   مرات install: $(@(Get-Content $env:WINGET_LOG -ErrorAction SilentlyContinue).Count)"
'--- بـ winget'
$code = Invoke-Programs $ids
"الكود: $code   مرات install: $(@(Get-Content $env:WINGET_LOG -ErrorAction SilentlyContinue).Count)"
~~~

~~~text الناتج (PowerShell 7.7)
--- بـ wingetx (كأن winget مش موجود)

Id                       State
--                       -----
Git.Git                  NoWinget
Totally.NotInstalled.Xyz NoWinget

winget مش موجود على الجهاز ده. حدّث App Installer من الـ Store الأول.
الكود: 1   مرات install: 0
--- بـ winget

Id                       State
--                       -----
Git.Git                  Installed
Totally.NotInstalled.Xyz Missing

الكود: 0   مرات install: 1
~~~

في 5.1 نفس الصفوف والأكواد، بمسافات زيادة في آخر الجدول.

**في التجربة [[install]] مسطّبش حاجة**: [[winget]] في المعمل كان سكربت صغير قدّام winget الحقيقي في الـ PATH: [[list]] بيروح لـ winget الحقيقي (قراية بس)، و [[install]] بيكتب سطر في [[$env:WINGET_LOG]] ويخرج بكود «ملقيتش» ([[0x8A150014]]). فـ «مرات install: 1» معناها إن الأداة نادت التسطيب للبرنامج الناقص بس، وصفر مرة لما winget مش موجود.

**[[Out-Host]] و [[Write-Host]] جوه الدالة مش صدفة**: أول نسخة كتبت الجدول والرسالة كناتج عادي، فـ [[$code]] شال الجدول والرسالة والرقم كلهم مع بعض، والسطر طلع «الكود: Id State ... 1». أي حاجة بتطلع من دالة بتبقى جزء من اللي بترجّعه، فالعرض لازم يروح للشاشة مباشرة والرقم بس يرجع.

**الفحص قبل أي تسطيب**: [[Get-Command]] بيتسأل مرة لكل id، والقرار بيتاخد بعد الخطة كلها، فمفيش حالة يتسطّب فيها نص البرامج وبعدين نكتشف إن winget مش موجود.` },
          ],
          flag: "script",
          deep: {
            why: R`التسطيب غالي: شبكة، ووقت، وأحيانًا إعادة تشغيل. والفحص رخيص: قراية محلية. وأي أداة بتشتغل بالتكرار لازم تبقى رخيصة في الحالة العادية — وإلا هتبطّل تشغّلها.`,
            how: R`[[winget list]] بتقرا البرامج المتسطبة على ويندوز (اللي اتسطّبت بـ winget وبغيره، زي ما التوثيق بيقول)، وبتقارنها بفهرس المصدر عشان تعرض لو فيه تحديث، بس مبتغيّرش حاجة. أما [[winget search]] فبتدوّر في كتالوج المصدر كله، فبرنامج مش متسطّب هيطلع فيها — متستخدمهاش في الفحص.

أكواد خروج [[winget]] كلها [[HRESULT]] بتبدأ بـ [[0x8A15]]. بتظهر سالبة لأن PowerShell بيعرضها كـ signed int32. وتقدر تحوّلها: [["0x{0:X8}" -f [int32]$LASTEXITCODE]]. اللي هتشوفه كتير: [[0x8A150014]] (ملقيتش حاجة) و [[0x8A150010]] (مفيش مسطّب يناسب جهازك) و [[0x8A150041]] (محتاج توافق على شروط الحزمة: [[--accept-package-agreements]]) و [[0x8A150061]] (الحزمة متسطبة خلاص).

[[--exact]] بتمنع المطابقة التقريبية. من غيرها [[--id Git]] ممكن تطابق أكتر من حزمة، و [[winget]] بيرجّع خطأ أو بيختار واحدة — والاتنين مش اللي انت عايزه في سكربت.

[[--silent]] بتتمرّر للمسطّب نفسه، مش لـ [[winget]]. فيه برامج مسطّبها مش بيدعمها وهتفتح نافذة برضه؛ ساعتها استخدم [[--override]] بالـ switches بتاعة المسطّب ده.

ولو عايز تسطّب مجموعة مرة واحدة، [[winget import]] بياخد ملف JSON فيه قايمة. الفرق إنه بيسطّب الكل من غير ما تتحكم في الترتيب أو تعمل فحص بينهم، فمعظم الأدوات الجادة بتفضل اللوب.

وحاجة مهمة: [[winget]] اللي شغال في جلسة عادية بيسطّب لليوزر الحالي. بعض الحزم محتاجة admin وبتطلع نافذة UAC — ودي **هتوقّف سكربتك** لو مفيش حد قدام الشاشة.`,
            when: R`أي سكربت بيسطّب برامج على ويندوز. ولو بتدعم أجهزة من غير [[winget]] (نسخ قديمة)، افحص وجوده الأول بـ [[Get-Command winget]].`,
            mistakes: R`تستخدم [[winget search]] في الفحص فيقول «لقيته» لبرنامج موجود في الكتالوج ومش متسطّب. أو تنسى [[--exact]] فتسطّب حزمة شبيهة. أو تنسى الموافقات فالسكربت يقف مستني رد. أو تفترض إن كود الخروج صفر بعد [[install]] من غير ما تفحص بـ [[list]] تاني (الفحص التاني بتاع درس ١).`
          },
          teach: R`## الفحص رخيص، والتسطيب غالي

| | بتعمل إيه | بتغيّر حاجة؟ |
|---|---|---|
| [[winget list]] | بتدوّر في المتسطّب على جهازك (وبتقارن بفهرس المصدر عشان عمود التحديث) | **لأ** |
| [[winget search]] | بتدوّر في كتالوج المصدر كله | **لأ**، بس بتدوّر في آلاف الحزم |
| [[winget install]] | بتنزّل وتسطّب | **أيوه** |

الفحص بـ [[list]]: سؤاله «متسطّب عندي؟» بالظبط. [[search]] بيجاوب على سؤال تاني («موجود في الكتالوج؟»)، فبرنامج مش متسطّب هيطلع فيه برضه.

---

## ١. الفحص والناتج الحقيقي

~~~powershell PowerShell 7.7 · ويندوز 11 · winget v1.30.320
winget list --id Git.Git --exact
"كود الخروج: $LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا (7.7 و 5.1 نفس الناتج)
Name Id      Version  Source
-----------------------------
Git  Git.Git 2.56.1.2 winget
كود الخروج: 0
~~~

وبرنامج مش موجود:

~~~text اتشغّل فعلًا
No installed package found matching input criteria.
كود الخروج: -1978335212
~~~

---

## ٢. الرقم السالب ده إيه؟

~~~powershell PowerShell 7.7
"0x{0:X8}" -f [int32]-1978335212
~~~

~~~text اتشغّل فعلًا
0x8A150014
~~~

كل أكواد [[winget]] [[HRESULT]] بتبدأ بـ [[0x8A15]]، وبتظهر سالبة لأن PowerShell بيعرضها signed. اللي هتشوفه كتير:

| الكود | معناه |
|---|---|
| [[0]] | تمام: لقى الحزمة، أو العملية خلصت من غير خطأ |
| [[0x8A150014]] | ملقيتش أي حزمة تطابق الـ id ده |
| [[0x8A150010]] | مفيش مسطّب للحزمة دي يناسب جهازك (المعمارية أو نسخة ويندوز) |
| [[0x8A150061]] | لقى نسخة من الحزمة متسطّبة خلاص |
| [[0x8A15002B]] | مفيش تحديث يناسب (اللي بيحصل غالبًا لو عملت [[install]] لبرنامج متسطّب بأحدث نسخة) |

(المعاني من جدول أكواد winget الرسمي، اللينك تحت الدرس. اللي اتشغّل فعلًا هنا [[0]] و [[0x8A150014]] بس.)

**ومش محتاج تحفظهم.** محتاج تعرف إن غير الصفر = مش تمام.

---

## ٣. الفحص كدالة

~~~powershell setup-dev.ps1
function Test-Winget {
    param([string]$Id)
    winget list --id $Id --exact 2>&1 | Out-Null
    return $LASTEXITCODE -eq 0
}
~~~

[[2>&1 | Out-Null]] بتخرس الناتج والأخطاء. إحنا عايزين كود الخروج بس. وده مش تجميل؛ جرّبت دالة من غيرها على id مش موجود:

~~~text اتشغّل فعلًا (7.7 و 5.1)
النوع: Object[]  العناصر: 2  if بيقول: True
~~~

الدالة رجّعت سطر winget ([[No installed package found...]]) ومعاه [[False]]، و [[if]] شاف مصفوفة فيها حاجة فاعتبرها True: «متسطّب» لبرنامج مش موجود.

---

## ٤. التسطيب الصامت: أربع خيارات مش اختيارية

~~~powershell
winget install --id $Id --exact --silent --accept-package-agreements --accept-source-agreements
~~~

| الخيار | من غيره |
|---|---|
| [[--exact]] | ممكن يسطّب حزمة شبه الاسم |
| [[--silent]] | المسطّب بيفتح نوافذ |
| [[--accept-package-agreements]] | بيستنى موافقة على شروط الحزمة |
| [[--accept-source-agreements]] | بيستنى موافقة على شروط المصدر |

التلاتة الأخيرين لنفس السبب بتاع مشروع ٤: **مفيش حد يرد**.

> والتوثيق بيقول إن [[install]] على برنامج متسطّب بيحاول يحدّثه. لو عايز «سطّب لو مش موجود وبس»، زوّد [[--no-upgrade]]. وفي أداتنا مش هتفرق: [[install]] مش بيتنادى أصلًا غير لما [[list]] يقول مش متسطّب.

> وفيه فخ مفيش ليه حل كامل: الحزم اللي محتاجة admin بتطلّع نافذة UAC، ودي هتوقّف سكربتك لو مفيش حد قدام الشاشة.

---

## ٥. الـ id لازم يكون بالظبط

~~~powershell تلاقيه إزاي
winget search "visual studio code"
~~~

وخده من عمود [[Id]] زي ما هو: [[Microsoft.VisualStudioCode]]. ومع [[--exact]]، أي حرف غلط = «مش لاقيه» بدل ما يسطّب حاجة تانية. ودي الحالة الأأمن. والتوثيق بيقول إن [[--exact]] بيفرّق بين الحروف الكبيرة والصغيرة كمان:

~~~text اتشغّل فعلًا (7.7 و 5.1)
git.git مع --exact: -1978335212
git.git من غير --exact: 0
~~~

---

## ٦. وفي السياق

~~~powershell
'winget' { winget list --id $Item.Id --exact 2>&1 | Out-Null; return $LASTEXITCODE -eq 0 }
~~~

سطر واحد جوه الـ [[switch]] بتاع [[Test-Item]] (درس ١). والـ [[Set-Item2]] فيه سطر التسطيب. وبينهم الدورة الثلاثية بتشتغل لوحدها.

---

## الخلاصة

- [[list]] للفحص (بيسأل «متسطّب عندي؟»)، مش [[search]].
- صفر = متسطّب؛ وأي رقم تاني = لأ. متحفظش الأكواد.
- [[--exact]] دايمًا.
- التلات موافقات مش اختيارية في سكربت.
- خد الـ id من عمود [[Id]] في [[winget search]] زي ما هو.`,
          sol: R`الفحص وناتجه في الحالتين، وتحويل الكود السالب لـ hex.`,
          solCode: R`winget list --id Git.Git --exact
"كود الخروج: $LASTEXITCODE"
winget list --id Totally.NotInstalled.Xyz --exact
"كود الخروج: $LASTEXITCODE"
"0x{0:X8}" -f [int32]-1978335212

# الناتج (اتشغّل فعلًا على ويندوز 11، winget v1.30.320، في 7.7 و 5.1):
# Name Id      Version  Source
# -----------------------------
# Git  Git.Git 2.56.1.2 winget
# كود الخروج: 0
# No installed package found matching input criteria.
# كود الخروج: -1978335212
# 0x8A150014`
        },

        {
          cmd: "مشروع ٥ — الإعدادات بـ git config",
          pre: ["ps/مشروع ٥ — البرامج بـ winget", "ps/splatting", "ps/عوامل المقارنة"],
          ref: [
            { t: "Git: git-config", url: "https://git-scm.com/docs/git-config" },
            { t: "Microsoft Learn: about_Splatting", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_splatting" },
            { t: "Microsoft Learn: about_Comparison_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comparison_operators" },
          ],
          title: "قارن قبل ما تكتب، وجرّب في ملف مؤقت",
          learn: R`تقرا الإعداد الحالي وتقارنه بالمطلوب، وتجرّب كل ده من غير ما تلمس إعداداتك.`,
          out: R`الأداة بتعرف الفرق بين «مش موجود» و«موجود بقيمة تانية».`,
          use: {
            prog: R`أي إدارة إعدادات بتحتاج تقرا الحالي قبل ما تكتب الجديد. ومن غير القراية دي مش هتعرف تقول للمستخدم «ده اللي هيتغيّر».`,
            net: R`على سيرفر، الكتابة فوق إعداد من غير ما تعرف اللي كان فيه هي أسرع طريقة تكسر حاجة شغالة.`,
            work: R`[[git config --file]] بتخليك تجرّب أداة إعدادات على ملف مؤقت بدل إعداداتك الحقيقية. استخدمها وانت بتطوّر، دايمًا.`,
          },
          desc: R`الجزء التاني من التظبيط: الإعدادات. و [[git config]] مثال كويس لأن فيه كل الحالات.

**القراية**: [[git config --global --get <المفتاح>]] بترجّع القيمة. ولو المفتاح مش موجود، بترجّع **فاضي** وكود خروج **١** — مش صفر. والكود ده مفيد: بيفرّق بين «مفيش» و«موجود وفاضي».

**المقارنة**: الفحص مش «المفتاح موجود؟»، ده «**قيمته زي المطلوب؟**». فلو [[user.name]] موجود بقيمة تانية، الأداة لازم تشوفها كناقصة وتصلّحها. ودي اللي بتخلي الأداة تكشف الانحراف.

**الكتابة**: [[git config --global <المفتاح> <القيمة>]] بتكتب فوق القديم. الأمر ده idempotent لوحده، فمش محتاج فحص عشان يشتغل — بس إحنا بنفحص عشان نعرف **نقول** إيه اللي اتغيّر.

وفيه حاجة هتوفّر عليك وجع وانت بتطوّر: [[--global]] بتكتب في [[~/.gitconfig]] بتاعك انت. وانت بتجرّب أداة بتكتب إعدادات، آخر حاجة عايزها إنها تلخبط إعداداتك. البديل [[--file <مسار>]]: بتشتغل بنفس الطريقة بالظبط، بس على ملف انت بتحدده.

فالأداة بتاخد [[-GitConfigFile]] اختياري: لو اتكتب، كل الأوامر بتروح للملف ده؛ لو لأ، بتروح لـ [[--global]].`,
          example: R`# الفرق بين مش موجود وموجود
git config --global --get user.name
"كود الخروج: $LASTEXITCODE"

git config --global --get core.autocrlf
"كود الخروج: $LASTEXITCODE"

# للتجربة: ملف مؤقت بدل إعداداتك
$f = Join-Path $env:TEMP "test-git-config"
"قبل: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"
git config --file $f user.name "اسم تجريبي"
"بعد: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"

# وفي الأداة: النطاق بيتحدد مرة واحدة
$gitScope = @(if ($GitConfigFile) { '--file', $GitConfigFile } else { '--global' })
$cur = git config @gitScope --get $Item.Key 2>$null
return $cur -eq $Item.Value`,
          lines: [
            R`[[git config --global --get user.name]] بيقرا قيمة إعداد واحد من ملف إعداداتك العامة ([[.gitconfig]] في فولدرك) ويطبعها، من غير ما يغيّر حاجة. لو انت ظابط اسمك في git قبل كده، هتشوف الاسم.`,
            R`كود الخروج لما المفتاح موجود: [[0]]. ده اللي هيخلي الأداة تفرّق بين «موجود» و «مش موجود» من غير ما تقرا رسايل.`,
            R`نفس القراية على مفتاح غالبًا مش متظبط عندك ([[core.autocrlf]]، اللي بيتحكم في تحويل نهايات السطور). مش هيطبع ولا حاجة، ولا حتى رسالة خطأ.`,
            R`الكود هنا [[1]]: ده معنى «المفتاح مش موجود» في [[git config --get]]. فالناتج الفاضي لوحده مش كفاية تفرّق بيه، لكن الكود بيقولها صراحة.`,
            R`[[Join-Path]] بيركّب مسار ملف تجريبي جوه فولدر الـ TEMP بتاعك ([[$env:TEMP]]) وبيحط الـ [[\]] بنفسه بين الجزئين. هنجرّب عليه بدل ما نلمس إعداداتك الحقيقية.`,
            R`[[--file $f]] بيخلي git يقرا من الملف ده بدل [[--global]]. ولأن الملف لسه مش موجود، القيمة فاضية والكود [[1]]. والأمر اللي بين [[( )]] بيتنفّذ الأول وناتجه بيتحط بين القوسين المربعين، فتشوف الفراغ بعينك، وبعدها [[$LASTEXITCODE]] بتتحسب بكوده هو.`,
            R`الكتابة: [[git config --file $f]] بالمفتاح والقيمة بيعمل الملف لو مش موجود ويكتب فيه الإعداد. إعداداتك العامة مش بتتلمس خالص، وده اللي بيخلي التجربة آمنة.`,
            R`نفس القراية بعد الكتابة: القيمة بقت موجودة والكود [[0]]. كده شفت الحالتين بأوامر حقيقية، وده بالظبط اللي [[Test-Item]] هيعتمد عليه.`,
            R`بيحدد **النطاق** مرة واحدة: لو [[$GitConfigFile]] متبعت، مصفوفة فيها [[--file]] والمسار؛ ولو لأ، [[--global]]. وبعدين [[@gitScope]] (الـ splatting) بتفكّ المصفوفة arguments في مكانها في كل أمر git. والـ [[@( )]] اللي لافّة الـ [[if]] كله **مش زينة**: من غيرها، الفرع اللي بيرجّع حاجة واحدة بيتفرد، فـ [[$gitScope]] بتبقى النص [[--global]] مش مصفوفة، والـ splatting بتاع نص بيفكّه حروف، و git بيرفض الأمر (جرّبناه في 5.1 و 7: «no action specified» وكود ١٢٩). مع [[@( )]] بتبقى مصفوفة دايمًا، بعنصر أو اتنين.`,
            R`القراية جوه الأداة بالنطاق اللي اتحدد، و [[$Item.Key]] اسم الإعداد. [[2>$null]] بترمي أي رسالة خطأ git بيطبعها، و [[$cur]] بيشيل القيمة الحالية أو [[$null]] لو المفتاح مش موجود.`,
            R`**المقارنة مش الوجود**: [[$cur -eq $Item.Value]] بترجّع True بس لو القيمة الحالية هي المطلوبة بالظبط، فمفتاح موجود بقيمة غلط بيتكشف كناقص. ولو [[$cur]] فاضي المقارنة بترجّع False. وخلي بالك إن [[-eq]] مش بتفرّق بين الحروف الكبيرة والصغيرة؛ لو محتاج تفرّق استخدم [[-ceq]].`,
          ],
          try: R`اقرا [[user.name]] و [[core.autocrlf]] بـ [[--global --get]] واطبع كود الخروج في الحالتين. وبعدين اعمل ملف مؤقت واكتب فيه واقراه. وبعدين غيّر قيمة في الملف وشوف المقارنة بترجّع إيه.`,
          practice: [
            { lvl: 'سريع', t: R`على ملف مؤقت جديد: [[git config --file $f --get user.email]] واطبع [[$LASTEXITCODE]]، وبعدين مفتاح من غير نقطة: [[git config --file $f --get nodot]].`, done: R`الأول مفيش ناتج والكود [[1]]. والتاني بيطبع «error: key does not contain a section: nodot» والكود برضه [[1]]. يعني الكود لوحده مش بيفرّق بين «مش موجود» و«اسم المفتاح غلط»، والـ stderr هو اللي بيفرّق.`, sol: R`~~~powershell
$f = Join-Path $env:TEMP 'drill-git-config'
"[" + (git config --file $f --get user.email) + "]"
"كود: $LASTEXITCODE"
git config --file $f --get nodot
"كود: $LASTEXITCODE"
$err = git config --file $f --get nodot 2>&1
"النص: $err"
~~~

~~~text الناتج (7.7 و 5.1، git 2.56)
[]
كود: 1
error: key does not contain a section: nodot
كود: 1
النص: error: key does not contain a section: nodot
~~~

**نفس الكود لحالتين مختلفتين**: مفتاح مش موجود ومفتاح اسمه غلط الاتنين [[1]]. الفرق في الـ stderr بس: الأولى ساكتة، والتانية فيها [[error: ...]].

**[[2>&1]] في الآخر** بيجيب الـ stderr في المتغير، فتقدر تفرّق: لو [[$err]] فاضي والكود ١ يبقى المفتاح مش موجود، ولو فيه [[error:]] يبقى اسم المفتاح نفسه غلط وده bug في ملف الإعدادات مش «ناقص». ولهنا في الأداة بنكتب [[2>$null]] لأن أسامي المفاتيح بتاعتنا مكتوبة صح ومتجرّبة.` },
            { lvl: 'تطبيق', t: R`اكتب في الملف المؤقت [[user.name]] = [[Nour]]، وخلي المطلوب في [[$Items]] [[nour]]. شغّل [[Test-Item]]، وبعدين صلّحه.`, done: R`[[Test-Item]] بيقول متطابق، لأن [[-eq]] في PowerShell مش بيفرّق بين الحروف الكبيرة والصغيرة ([['Nour' -eq 'nour']] بيطبع [[True]]). بعد ما تغيّره لـ [[-ceq]] بيقول ناقص، و [[-Apply]] بيكتب [[nour]]، والتشغيل اللي بعده [[موجود]].`, sol: R`~~~powershell
$f = Join-Path $env:TEMP 'drill-git-config'
git config --file $f user.name 'Nour'
$gitScope = @('--file', $f)
$Item = [pscustomobject]@{ Kind = 'gitcfg'; Name = 'اسمك في git'; Key = 'user.name'; Value = 'nour' }
function Test-ItemEq  { param($Item) $cur = git config @gitScope --get $Item.Key 2>$null; return $cur -eq  $Item.Value }
function Test-ItemCeq { param($Item) $cur = git config @gitScope --get $Item.Key 2>$null; return $cur -ceq $Item.Value }
"'Nour' -eq 'nour'  = $('Nour' -eq 'nour')"
"'Nour' -ceq 'nour' = $('Nour' -ceq 'nour')"
"بـ -eq:  $(Test-ItemEq $Item)"
"بـ -ceq: $(Test-ItemCeq $Item)"
git config @gitScope $Item.Key $Item.Value
"بعد الكتابة: $(git config @gitScope --get user.name)  -ceq: $(Test-ItemCeq $Item)"
~~~

~~~text الناتج (7.7 و 5.1)
'Nour' -eq 'nour'  = True
'Nour' -ceq 'nour' = False
بـ -eq:  True
بـ -ceq: False
بعد الكتابة: nour  -ceq: True
~~~

**[[-eq]] قال متطابق** والإعداد فعلًا مختلف: git بيحفظ [[Nour]] زي ما هو ويعرضه في الـ commits كده. الفحص كان هيقول «موجود» للأبد والأداة متصلّحوش.

**التصليح حرف واحد**: [[-ceq]] (الـ c من case-sensitive). وبعدها الكتابة ([[-Apply]] في الأداة بيعمل نفس سطر [[git config @gitScope]]) غيّرت القيمة لـ [[nour]]، والفحص اللي بعده True، يعني التشغيل اللي بعده [[موجود]].

**ليه [[-eq]] الافتراضي في PowerShell مش بيفرّق؟** لأن أغلب اللي بتقارنه في ويندوز (أسامي ملفات، أسامي أوامر، مفاتيح ريجستري) مش بيفرّق أصلًا. بس قيم الإعدادات نص بيتعرض للناس، فقارنها بـ [[-ceq]].` },
            { lvl: 'تحدي', t: R`اكتب [[core.autocrlf]] = [[yes]] في الملف، والمطلوب [[true]]. git شايفهم نفس الحاجة، بس المقارنة النصية هتقول drift في كل تشغيل وتعيد الكتابة. زوّد للعنصر [[Type = 'bool']] واقرا بـ [[git config --type=bool --get]].`, done: R`[[git config --file $f --type=bool --get core.autocrlf]] بيطبع [[true]] رغم إن المكتوب [[yes]]، فالفحص بقى [[موجود]] من غير ما يكتب حاجة، والملف لسه فيه [[yes]] زي ما هو. ومفاتيح النص العادية لسه بتتقارن حرف بحرف.`, sol: R`~~~powershell
$f = Join-Path $env:TEMP 'drill-git-config'
git config --file $f core.autocrlf yes
git config --file $f user.name 'nour-dev'
$gitScope = @('--file', $f)
function Get-GitValue {
    param([pscustomobject]$Item)
    $type = @(if ($Item.Type) { "--type=$($Item.Type)" })
    git config @gitScope @type --get $Item.Key 2>$null
}
function Test-Git { param([pscustomobject]$Item) return (Get-GitValue $Item) -ceq $Item.Value }
$items = @(
    [pscustomobject]@{ Name = 'نهايات السطور (نص)'; Key = 'core.autocrlf'; Value = 'true' }
    [pscustomobject]@{ Name = 'نهايات السطور (bool)'; Key = 'core.autocrlf'; Value = 'true'; Type = 'bool' }
    [pscustomobject]@{ Name = 'الاسم'; Key = 'user.name'; Value = 'nour-dev' }
)
$items | ForEach-Object { [pscustomobject]@{ Name = $_.Name; Current = Get-GitValue $_; Ok = Test-Git $_ } } | Format-Table -AutoSize
"المكتوب في الملف لسه: $(git config --file $f --get core.autocrlf)"
foreach ($v in 'yes', 'on', '1', 'false', 'off', 'maybe') {
    git config --file $f t.v $v
    $o = git config --file $f --type=bool --get t.v 2>&1
    "{0,-6} -> {1}  (كود {2})" -f $v, $o, $LASTEXITCODE
}
~~~

~~~text الناتج (7.7 و 5.1، git 2.56)
Name                 Current     Ok
----                 -------     --
نهايات السطور (نص)   yes      False
نهايات السطور (bool) true      True
الاسم                nour-dev  True

المكتوب في الملف لسه: yes
yes    -> true  (كود 0)
on     -> true  (كود 0)
1      -> true  (كود 0)
false  -> false  (كود 0)
off    -> false  (كود 0)
maybe  -> fatal: bad boolean config value 'maybe' for 't.v'  (كود 128)
~~~

(الأعمدة مش متظبطة في الجدول لأن الحروف العربي بتتحسب عرضها غلط في الكونسول.)

**[[--type=bool]] بيخلي git يرجّع القيمة بشكلها القياسي**: [[yes]] و [[on]] و [[1]] كلهم [[true]]. فالعنصر اللي فيه [[Type = 'bool']] بقى [[Ok]] من غير ما يكتب حاجة، والملف لسه فيه [[yes]] زي ما المستخدم كتبه.

**[[@type]] مصفوفة فاضية للمفاتيح العادية**: [[@(if (...) { ... })]] من غير else بيرجّع مصفوفة فاضية، والـ splatting بتاع مصفوفة فاضية مبيضيفش ولا argument، فـ [[user.name]] بيتقرا ويتقارن حرف بحرف زي الأول.

**قيمة مش bool أصلًا** ([[maybe]]) بتطلّع [[fatal]] وكود [[128]] مع [[--type=bool]]، فالفحص هيرجّع False والأداة هتكتب [[true]] فوقها. ده الصح: القيمة دي git مش هيفهمها.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي بتكتب من غير ما تقرا مش بتعرف تقولك اتغيّر إيه. والأداة اللي بتفحص الوجود بس مبتكتشفش القيمة الغلط. والاتنين بيخلوا تقرير «اتعمل كذا» كداب.`,
            how: R`[[git config]] بيقرا من تلات مستويات بالترتيب: [[--system]] (كل الجهاز) و [[--global]] (اليوزر) و [[--local]] (الريبو). الأقرب بيكسب، و [[--get]] من غير نطاق بترجّع النتيجة النهائية بعد الدمج — وعشان كده في أداة تظبيط بنحدد النطاق صراحة.

كود الخروج ١ معناه «المفتاح مش موجود» أو اسمه مش صالح (مفتاح من غير قسم زي [[nodot]] بيدّي ١ برضه، والفرق في الـ stderr). وتوثيق git-config بيذكر أكواد تانية: ٢ لو مفيش قسم أو اسم خالص، و ٣ لو ملف الإعدادات نفسه بايظ، و ٤ لو مش قادر يكتب فيه. ولو المفتاح متكرر بأكتر من قيمة، [[--get]] بيرجّع **آخر** قيمة بكود ٠ (مشروع ٢ اتخبط في دي)، و [[--get-all]] بيرجّعهم كلهم.

[[--file <مسار>]] بتخلي [[git config]] يشتغل على أي ملف بصيغة gitconfig. دي مش بس للتجربة — بتستخدمها كمان لما تولّد إعدادات لحد تاني، أو لما تقرا إعدادات ريبو من غير ما تدخله.

و [[@gitScope]] ده **splatting على مصفوفة**: [[$a = @('--file', $path)]] وبعدين [[git config @a --get key]] بتتحوّل لـ [[git config --file <path> --get key]]. الفرق عن splatting الـ hashtable (اللي استخدمناه في [[New-ModuleManifest]]) إن المصفوفة بتمرّر قيم بالترتيب، والـ hashtable بتمرّر مفاتيح.

ولو القيمة آخرها مسافات، [[git config]] بيخزّنها بين علامات تنصيص في الملف وبيرجّعها من غيرها (جرّبت [['Nour Dev  ']]: الملف فيه [[name = "Nour Dev  "]] و [[--get]] رجّع [[Nour Dev  ]] بالمسافتين). فالمقارنة بـ [[-eq]] بتشتغل صح.

ومتستخدمش [[git config --global --list]] عشان تفحص مفتاح واحد: بترجّع كل حاجة وهتضطر تفلتر، و [[--get]] أوضح وأسرع.`,
            when: R`أي أداة بتظبط إعدادات: [[git]] أو [[npm config]] أو متغيرات بيئة أو مفاتيح الريجستري.`,
            mistakes: R`تفحص الوجود بس فميكشفش القيمة الغلط. أو تنسى [[2>$null]] فالمفتاح المش موجود يطبع في الشاشة. أو تجرّب على [[--global]] وانت بتطوّر فتلخبط إعداداتك. أو تنسى تحدد النطاق فتقرا القيمة المدمجة وتكتب في مكان تاني.`
          },
          teach: R`## تلات حالات، مش اتنين

| الحالة | [[--get]] بترجّع | الكود |
|---|---|---|
| مش موجود | فاضي | **١** |
| موجود بالقيمة المطلوبة | القيمة | ٠ |
| موجود بقيمة **تانية** | القيمة التانية | ٠ |

الحالة التالتة هي اللي بتفرّق. لو فحصت الوجود بس، هتعدّيها — والإعداد هيفضل غلط.

---

## ١. القراية، بالناتج الحقيقي

~~~powershell PowerShell 7.7
"user.name     = " + (git config --global --get user.name)
"core.autocrlf = [" + (git config --global --get core.autocrlf) + "] كود: $LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا (7.7 و 5.1، على ملف git تجريبي فيه user.name بس)
user.name     = nour-dev
core.autocrlf = [] كود: 1
~~~

[[user.name]] موجود. و [[core.autocrlf]] مش موجود: ناتج فاضي **وكود ١**.

---

## ٢. جرّب من غير ما تلخبط إعداداتك

ده أهم سطر في الدرس ده:

~~~powershell PowerShell 7.7
$f = Join-Path $env:TEMP "test-git-config"
"قبل: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"
git config --file $f user.name "اسم تجريبي"
"بعد: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"
~~~

~~~text اتشغّل فعلًا (7.7 و 5.1)
قبل: [] كود: 1
بعد: [اسم تجريبي] كود: 0
~~~

[[--file]] بتشتغل بنفس الطريقة بالظبط، بس على ملف انت بتحدده. **إعداداتك الحقيقية متلمستش.**

---

## ٣. نطاق واحد، كود واحد

~~~powershell setup-dev.ps1
$gitScope = @(if ($GitConfigFile) { '--file', $GitConfigFile } else { '--global' })

# وبعدين في أي مكان
$cur = git config @gitScope --get $Item.Key 2>$null
git config @gitScope $Item.Key $Item.Value
~~~

[[@gitScope]] ده **splatting على مصفوفة**: بتفك عناصرها في مكانها بالترتيب. والـ [[@( )]] حوالين الـ [[if]] لازمة: من غيرها فرع [[--global]] بيرجّع نص مش مصفوفة، والـ splatting بيفكّ النص حروف، و git بيقول [[error: no action specified]] بكود ١٢٩ (اتجرّب تاني في 7.7 و 5.1 والنتيجة نفسها؛ الغلطة دي كانت في النسخة الأولى من الدرس ومكانتش باينة لأن التجربة كانت بـ [[-GitConfigFile]]). فالسطر بيتحوّل لـ:

~~~text لما يبقى فيه -GitConfigFile
git config --file C:\...\lab-git-config --get user.name
~~~

~~~text ومن غيره
git config --global --get user.name
~~~

نفس الكود، ونطاقين. وده الفرق عن splatting الـ hashtable اللي استخدمناه في مشروع ٣: المصفوفة بتمرّر **قيم بالترتيب**، والـ hashtable بتمرّر **مفاتيح**.

---

## ٤. الفحص بيقارن

~~~powershell
'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; return $cur -eq $Item.Value }
~~~

- [[2>$null]] عشان المفتاح المش موجود ميطبعش.
- [[-eq]] مش [[-ne $null]]: إحنا بنقارن بالقيمة المطلوبة.

وبكده، [[core.autocrlf = input]] بيبان **ناقص** لو المطلوب [[true]].

---

## ٥. النطاقات التلاتة

~~~text الأقرب بيكسب
--system   كل الجهاز
--global   اليوزر      (~/.gitconfig)
--local    الريبو      (.git/config)
~~~

[[git config --get <مفتاح>]] من غير نطاق بترجّع **النتيجة النهائية بعد الدمج**. في أداة تظبيط ده مش اللي انت عايزه: انت عايز تقرا وتكتب في نفس المكان، فحدّد النطاق صراحة.

---

## الخلاصة

- [[--get]] بترجّع كود **١** لو المفتاح مش موجود.
- الفحص يقارن القيمة، مش يشوف الوجود.
- [[--file]] للتجربة — متلمسش إعداداتك وانت بتطوّر.
- [[@array]] splatting بتمرّر قيم بالترتيب.
- حدّد النطاق صراحة، وإلا هتقرا من مكان وتكتب في مكان تاني.`,
          sol: R`التجربة الآمنة: ملف مؤقت، قراية قبل وبعد الكتابة، والناتج الحقيقي. كود ١ قبل، وكود ٠ بعد.`,
          solCode: R`$f = Join-Path $env:TEMP "test-git-config"
"قبل: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"
git config --file $f user.name "اسم تجريبي"
"بعد: [" + (git config --file $f --get user.name) + "] كود: $LASTEXITCODE"

# الناتج (اتشغّل فعلًا على ويندوز 11، PowerShell 7.7 و 5.1):
# قبل: [] كود: 1
# بعد: [اسم تجريبي] كود: 0`
        },

        {
          cmd: "مشروع ٥ — الخطة قبل التنفيذ",
          pre: ["ps/مشروع ٥ — الإعدادات بـ git config", "ps/مشروع ٤ — لما يفشل وانت مش موجود"],
          ref: [
            { t: "Microsoft Learn: about_Parameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parameters" },
            { t: "Microsoft Learn: Format-Table", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/format-table" },
            { t: "Microsoft Learn: about_Calculated_Properties", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_calculated_properties" },
            { t: "Microsoft Learn: about_Language_Keywords", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_language_keywords" },
            { t: "Microsoft Learn: ConvertTo-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertto-json" },
            { t: "Microsoft Learn: Read-Host", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host" },
          ],
          title: "اعرض اللي هيحصل، و -Apply ينفّذ",
          learn: R`تفحص كل حاجة الأول وتعرض جدول بالحالة، وتنفّذ بس لو المستخدم طلب.`,
          out: R`جدول بيقولك إيه موجود وإيه ناقص قبل ما تتغيّر حاجة.`,
          use: {
            prog: R`[[terraform plan]] قبل [[terraform apply]]، و [[git diff]] قبل [[git commit]]. الفصل بين «اللي هيحصل» و«نفّذ» هو أمان الأدوات اللي بتغيّر حاجات.`,
            net: R`على سيرفر إنتاج، الخطة هي اللي بتخليك تشوف إنك على وشك تغيّر حاجة مش قصدك قبل ما تغيّرها.`,
            cs: R`فصل الحساب عن التنفيذ: الأول نقي ومالوش أثر، والتاني ليه أثر. الفصل ده بيخلي الحساب قابل للاختبار والمراجعة لوحده.`,
          },
          desc: R`الأداة دلوقتي بتفحص وبتنفّذ في نفس اللوب. شغال، بس فيه مشكلة: **مش هتعرف هيحصل إيه غير بعد ما يحصل**.

الحل إنك تقسم اللوب لمرحلتين:

**المرحلة ١ — الخطة.** افحص كل العناصر، وجمّع لكل واحد: اسمه، ونوعه، وموجود ولا لأ، وقيمته الحالية. اطبع الجدول ده. **ومتغيّرش حاجة.**

**المرحلة ٢ — التنفيذ.** ولو المستخدم كتب [[-Apply]] بس، نفّذ اللي ناقص.

وده بالظبط [[terraform plan]] و [[terraform apply]]. الفايدة مش بس الأمان: الخطة بتدّيك **تقرير** — تقدر تشغّل الأداة على ٥ أجهزة وتقارن.

والوضع الافتراضي هو الخطة. يعني لو كتبت [[.\setup-dev.ps1]] من غير أي حاجة، مش هيتغيّر حاجة على جهازك. التغيير محتاج كلمة صريحة.

وفي كود الخروج، الخطة ليها معنى تالت:

[[0]] كل حاجة مظبوطة.
[[2]] فيه ناقص (في وضع الخطة).
[[1]] جرّبت وفشلت حاجة (في وضع التنفيذ).

التلاتة دول بيخلوا الأداة تتحط في سكربت تاني أو في CI: [[2]] معناها «محتاج تظبيط» و [[1]] معناها «حصلت مشكلة».`,
          example: R`# setup-dev.ps1
param([switch]$Apply)

# --- ١. الخطة: افحص كل حاجة الأول ---
$plan = foreach ($item in $Items) {
    $ok = Test-Item $item
    [pscustomobject]@{
        Name   = $item.Name
        Kind   = $item.Kind
        Ok     = $ok
        Before = Get-Current -Item $item -Ok $ok
        Item   = $item
    }
}

$todo = @($plan | Where-Object { -not $_.Ok })

'== الخطة =='
$plan | Format-Table -AutoSize Name, Kind, @{n='الحالة';e={ if ($_.Ok) { 'موجود' } else { 'ناقص' } }}, Before
"ناقص: $($todo.Count) من $($plan.Count)"

if (-not $Apply) {
    'مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.'
    exit $(if ($todo.Count -eq 0) { 0 } else { 2 })
}

# --- ٢. التنفيذ، وبعده فحص تاني ---
$done = 0; $failed = 0
foreach ($row in $todo) {
    try { Set-Item2 $row.Item } catch { }
    if (Test-Item $row.Item) { $done++;   '  [اتعمل] ' + $row.Name }
    else                     { $failed++; '  [فشل]   ' + $row.Name }
}

"كان موجود: $($plan.Count - $todo.Count) | اتعمل: $done | فشل: $failed"
exit $(if ($failed -eq 0) { 0 } else { 1 })`,
          lines: [
            R`[[param]] لازم يبقى أول حاجة في السكربت (التعليقات بس مسموح قبله). [[switch]] معناه parameter من غير قيمة: [[$Apply]] بيبقى True لو كتبت [[-Apply]] و False لو لأ. كده الوضع الافتراضي **خطة بس**، والتغيير محتاج كلمة صريحة منك.`,
            R`[[foreach]] هنا **تعبير**: كل object بيطلع جوه اللوب بيتجمّع في [[$plan]] لوحده كمصفوفة (زي مشروع ٤)، من غير [[+=]] اللي بتنسخ المصفوفة كل مرة. و [[$item]] العنصر الحالي من [[$Items]].`,
            R`الفحص بيتعمل **مرة واحدة** لكل عنصر وناتجه يتخزّن في [[$ok]]. الفحص ممكن يبقى غالي (winget بياخد ثواني)، فمش عايزين نعيده عشان العرض.`,
            R`صف واحد في الخطة لكل عنصر. ومش متخزّن في متغير، فبيطلع من اللوب ويتجمّع في [[$plan]].`,
            R`[[Name]]: اسم العنصر للعرض في الجدول، منقول من التعريف.`,
            R`[[Kind]]: نوعه ([[winget]] أو [[gitcfg]] أو [[dir]])، عشان تعرف من الجدول كل صف بيتكلم عن إيه.`,
            R`[[Ok]]: نتيجة الفحص اللي اتخزّنت فوق، True لو موجود و False لو ناقص. ده العمود اللي التنفيذ هيعتمد عليه.`,
            R`[[Before]]: القيمة الحالية على الجهاز (القيمة الحالية للإعداد، أو «مش متسطّب»...) عشان تشوف إيه اللي هيتغيّر قبل ما يتغيّر. [[Get-Current]] دالة مساعدة مش ظاهرة في المثال، لازم تكتبها لكل نوع زي [[Test-Item]] (الكود اللي اتجرّب في حل أول تمرين تحت)، وبنبعتلها [[$ok]] عشان متعيدش الفحص.`,
            R`[[Item]]: العنصر الأصلي نفسه محفوظ جوه الصف، عشان مرحلة التنفيذ تاخده من الخطة على طول من غير ما تدوّر عليه تاني في [[$Items]].`,
            R`بيقفل صف الخطة.`,
            R`بيقفل اللوب. [[$plan]] دلوقتي فيها صف لكل عنصر.`,
            R`[[$todo]] الصفوف اللي [[Ok]] بتاعها False بس، يعني اللي محتاج يتعمل. و [[@( )]] بتضمن إنها مصفوفة حتى لو صف واحد أو مفيش، عشان [[.Count]] ترجّع رقم صح (في 5.1 الـ object الواحد مالوش [[.Count]]).`,
            R`نص لوحده في سطر بيطلع للشاشة كعنوان للجدول، فاللي بيقرا يعرف إن اللي جاي ده خطة مش تنفيذ.`,
            R`[[Format-Table -AutoSize]] بيعرض الخطة بالأعمدة دي بالترتيب. العمود التالت محسوب: [[@{n=..;e=..}]] فيها [[n]] اسم العمود و [[e]] scriptblock بيتحسب لكل صف و [[$_]] جواه الصف الحالي، فبيحوّل True و False لكلمة «موجود» أو «ناقص» للعرض بس، من غير ما يغيّر الـ object.`,
            R`سطر ملخص: [[$( )]] جوه النص بتحسب [[$todo.Count]] و [[$plan.Count]] وتحطهم مكانهم، فيطلع زي «ناقص: 4 من 5».`,
            R`لو مكتبتش [[-Apply]]، [[$Apply]] بيبقى False و [[-not]] بتقلبه True، فبندخل الفرع ده ونقف هنا من غير أي تغيير.`,
            R`بنقول صراحة إن مفيش حاجة اتغيّرت وإزاي تنفّذ. من غير السطر ده، اللي شاف الجدول ممكن يفتكر إن الأداة صلّحت الناقص.`,
            R`[[exit]] بيخرج من السكربت: [[0]] لو مفيش ناقص، و [[2]] لو فيه، ومعناها «الجهاز محتاج تظبيط» مش «حصل فشل». كده سكربت تاني أو CI يقدر يقرا [[$LASTEXITCODE]] ويفرّق بين الحالتين.`,
            R`بيقفل شرط [[-not $Apply]]. اللي بعده مش بيتنفّذ غير مع [[-Apply]].`,
            R`عدّادين بيبدأوا من صفر: [[$done]] للي اتعمل و [[$failed]] للي فشل. و [[;]] بتحط أمرين في سطر واحد.`,
            R`بيلف على [[$todo]] بس، مش على كل العناصر: اللي موجود اتعرف من الخطة ومش هيتلمس. و [[$row]] صف من الخطة، والعنصر الأصلي جواه في [[$row.Item]].`,
            R`[[Set-Item2]] بتنفّذ العنصر. الـ [[try/catch]] الفاضي بيمسك الـ terminating errors بس عشان عنصر واحد ميوقّفش اللوب، والحكم الحقيقي هو الفحص اللي في السطر الجاي.`,
            R`الفحص التاني (درس ١): لو العنصر بقى موجود فعلًا، [[$done++]] بتزوّد العدّاد واحد، وبنطبع [[[اتعمل]]] باسمه. مش بنثق في الخطة ولا في الأمر، بنثق في اللي شفناه بعد التنفيذ.`,
            R`لو لسه ناقص بعد التنفيذ، [[$failed++]] وبنطبع [[[فشل]]] باسمه. واللوب بتكمّل على اللي بعده.`,
            R`بيقفل لوب التنفيذ.`,
            R`الملخص بالأرقام: اللي كان موجود من الأول ([[$plan.Count - $todo.Count]] محسوبة جوه [[$( )]])، واللي اتعمل، واللي فشل. سطر واحد تعرف منه نتيجة التشغيل كله.`,
            R`كود الخروج النهائي: [[0]] لو مفيش ولا فشل، و [[1]] لو فيه عنصر فضل ناقص بعد التنفيذ. ده الرقم اللي المهمة المجدولة أو الـ CI هيشوفوه.`,
          ],
          try: R`شغّل الأداة من غير [[-Apply]] واقرا الجدول وكود الخروج. وبعدين شغّلها بـ [[-Apply]]. وبعدين قارن الجدولين.`,
          practice: [
            { lvl: 'سريع', t: R`امسح فولدر من اللي في [[$Items]]، وشغّل [[.\setup-dev.ps1]] من غير [[-Apply]] واطبع [[$LASTEXITCODE]]، وبعدين [[Test-Path]] على الفولدر.`, done: R`الجدول فيه الفولدر ده [[ناقص]]، والسطر الأخير «مفيش حاجة اتغيّرت»، و [[$LASTEXITCODE]] = [[2]]، و [[Test-Path]] لسه [[False]]: الخطة مغيّرتش حاجة.`, sol: R`الأداة هنا هي اللي في الدرس بالخمس عناصر، و [[Get-Current]] (اللي الدرس قال إنها «مش ظاهرة») مكتوبة كده:

~~~powershell setup-dev.ps1
function Get-Current {
    param([pscustomobject]$Item, [bool]$Ok)
    switch ($Item.Kind) {
        'winget' { if ($Ok) { 'متسطّب' } else { 'مش متسطّب' } }
        'gitcfg' { $cur = git config @gitScope --get $Item.Key 2>$null; if ($cur) { $cur } else { '(مفيش)' } }
        'dir'    { if (Test-Path $Item.Path) { $Item.Path } else { '(مفيش)' } }
    }
}
~~~

و [[param([switch]$Apply, [string]$GitConfigFile)]] في أول السكربت، و [[$gitScope]] من درس ٣، فالتجربة كلها على ملف git مؤقت ([[$cfg]]). وفولدر المشاريع في التجربة [[$PSScriptRoot\lab-code]] بدل [[$HOME\code]].

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
.\setup-dev.ps1 -Apply -GitConfigFile $cfg | Out-Null      # نجهّز الجهاز الأول
Remove-Item .\lab-code
.\setup-dev.ps1 -GitConfigFile $cfg
"كود الخروج: $LASTEXITCODE"
"Test-Path: $(Test-Path .\lab-code)"
~~~

~~~text الناتج (PowerShell 7.7)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
مش موجود       winget ناقص   مش متسطّب
اسمك في git    gitcfg موجود  nour-dev
نهايات السطور  gitcfg موجود  true
فولدر المشاريع dir    ناقص   (مفيش)

ناقص: 2 من 5
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود الخروج: 2
Test-Path: False
~~~

في 5.1 نفس الصفوف والكود، والجدول فيه مسافات زيادة في الآخر وسطر فاضي زيادة.

**«ناقص: 2» مش 1**: عنصر [[مش موجود]] (id وهمي عمدًا) ناقص في كل تشغيل. والفولدر اللي اتمسح بقى ناقص، وعمود [[Before]] قال [[(مفيش)]].

**الخطة مغيّرتش حاجة**: [[Test-Path]] لسه False. السكربت خرج بـ [[exit 2]] قبل ما يوصل لأي [[Set-Item2]]، لأن [[$Apply]] كان False. و [[$LASTEXITCODE]] شال الـ ٢ لأن [[exit]] في سكربت بيتنادى بـ [[.\]] بيحط الرقم فيه.` },
            { lvl: 'تطبيق', t: R`زوّد [[-Json]]: الخطة تطلع JSON (من غير خاصية [[Item]]) بدل الجدول، عشان سكربت تاني أو CI يقراها.`, done: R`[[.\setup-dev.ps1 -Json | ConvertFrom-Json]] بيرجّع object لكل عنصر فيه [[Name]] و [[Kind]] و [[Ok]]، ومفيش أي نص عربي متلزق فوق الـ JSON يبوّظ القراية، وكود الخروج لسه [[0]] أو [[2]] زي الأول.`, sol: R`التعديل في تلات أماكن:

~~~powershell setup-dev.ps1
param([switch]$Apply, [string]$GitConfigFile, [switch]$Json)

# ... نفس الخطة ...

if ($Json) {
    $plan | Select-Object Name, Kind, Ok, Before | ConvertTo-Json
} else {
    '== الخطة =='
    $plan | Format-Table -AutoSize Name, Kind, @{n='الحالة';e={ if ($_.Ok) { 'موجود' } else { 'ناقص' } }}, Before
    "ناقص: $($todo.Count) من $($plan.Count)"
}

if (-not $Apply) {
    if (-not $Json) { 'مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.' }
    exit $(if ($todo.Count -eq 0) { 0 } else { 2 })
}
~~~

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
$out = .\setup-dev.ps1 -Json -GitConfigFile $cfg
"كود الخروج: $LASTEXITCODE"
$out
$out | ConvertFrom-Json | Format-Table -AutoSize
~~~

~~~text الناتج (PowerShell 7.7، على ملف git فاضي)
كود الخروج: 2
[
  {
    "Name": "Git",
    "Kind": "winget",
    "Ok": true,
    "Before": "متسطّب"
  },
  {
    "Name": "مش موجود",
    "Kind": "winget",
    "Ok": false,
    "Before": "مش متسطّب"
  },
  {
    "Name": "اسمك في git",
    "Kind": "gitcfg",
    "Ok": false,
    "Before": "(مفيش)"
  },
  {
    "Name": "نهايات السطور",
    "Kind": "gitcfg",
    "Ok": false,
    "Before": "(مفيش)"
  },
  {
    "Name": "فولدر المشاريع",
    "Kind": "dir",
    "Ok": false,
    "Before": "(مفيش)"
  }
]

Name           Kind      Ok Before
----           ----      -- ------
Git            winget  True متسطّب
مش موجود       winget False مش متسطّب
اسمك في git    gitcfg False (مفيش)
نهايات السطور  gitcfg False (مفيش)
فولدر المشاريع dir    False (مفيش)
~~~

في 5.1 نفس القيم، و [[ConvertTo-Json]] بتاعه بيعمل indent بأربع مسافات ومسافتين بعد النقطتين ([[ "Name":  "Git"]]). وفيه فخ في 5.1 لازم تعرفه: جرّبت كمان [[.\setup-dev.ps1 -Json | ConvertFrom-Json | Where-Object { -not $_.Ok }]] بعد [[-Apply]]، و 7.7 طلّع [[لسه ناقص: مش موجود]] و 5.1 مطلّعش ولا حاجة. السبب إن [[ConvertFrom-Json]] في 5.1 بيبعت مصفوفة الـ JSON كلها كـ object واحد في الـ pipeline، فـ [[Where-Object]] شاف عنصر واحد هو المصفوفة. اختبار صغير على نفس الفكرة:

~~~powershell
$json = '[{"Name":"a","Ok":true},{"Name":"b","Ok":false}]'
"من غير أقواس: " + @($json | ConvertFrom-Json | Where-Object { -not $_.Ok }).Count
"بالأقواس:     " + @(($json | ConvertFrom-Json) | Where-Object { -not $_.Ok }).Count
~~~

~~~text الناتج
7.7:  من غير أقواس: 1   بالأقواس: 1
5.1:  من غير أقواس: 0   بالأقواس: 1
~~~

فلو اللي هيقرا الـ JSON ممكن يبقى 5.1، حط [[ConvertFrom-Json]] بين قوسين قبل الـ pipe.

**[[Select-Object]] قبل [[ConvertTo-Json]]** بيشيل [[Item]]: العنصر الأصلي جوه كل صف، ولو اتساب الـ JSON كان هيطلع فيه كل خصايص العنصر متكررة، و [[ConvertTo-Json]] كان هيطبع تحذير العمق لو العنصر فيه objects جواه.

**مفيش ولا سطر عربي قبل [[[]]]**: العنوان و «ناقص: ...» و «مفيش حاجة اتغيّرت» كلهم جوه [[else]] أو [[if (-not $Json)]]. لو سطر واحد منهم طلع، [[ConvertFrom-Json]] كان هيقع لأن الناتج بقى مش JSON.

**[[ConvertTo-Json]] بيطلّع string واحد** فيه السطور كلها، فـ [[$out | ConvertFrom-Json]] شغال على طول. وكود الخروج زي ما هو لأن [[exit]] لسه في نفس المكان.` },
            { lvl: 'تحدي', t: R`خلي [[-Apply]] يسأل «نفّذ ٣ تغييرات؟ (y/n)» إلا لو اتكتب [[-Force]]. وفكّر في المهمة المجدولة: [[Read-Host]] تحت [[-NonInteractive]] بيرمي error ويكمّل بقيمة فاضية (درس مشروع ٤)، فالفاضي لازم يتحسب «لأ».`, done: R`[[pwsh -NoProfile -NonInteractive -File .\setup-dev.ps1 -Apply]] بيخرج بـ [[1]] ومفيش حاجة اتغيّرت، ومن نافذة عادية كتابة [[n]] أو Enter فاضي مبينفّذش، و [[y]] أو [[-Force]] بينفّذوا.`, sol: R`~~~powershell setup-dev.ps1
param([switch]$Apply, [string]$GitConfigFile, [switch]$Force)

# ... الخطة زي ما هي ...

# --- ٢. التنفيذ، وبعده فحص تاني ---
if ($todo.Count -and -not $Force) {
    $answer = Read-Host "نفّذ $($todo.Count) تغييرات؟ (y/n)"
    if ($answer -ne 'y') {
        'اتلغى. مفيش حاجة اتغيّرت.'
        exit 1
    }
}
# ... لوب التنفيذ زي ما هي ...
~~~

جرّبتها بأربع طرق: [[-NonInteractive]]، وردود [[n]] وفاضي و [[y]] (بعتهم في الـ stdin بـ [[|]] بدل ما أكتبهم، و pwsh بيقرا [[Read-Host]] من الـ stdin لما يكون متحوّل)، و [[-Force]]:

~~~powershell
$sh = if ($PSVersionTable.PSVersion.Major -ge 7) { 'pwsh' } else { 'powershell' }
& $sh -NoProfile -NonInteractive -File "$PWD\setup-dev.ps1" -Apply -GitConfigFile $cfg 2>&1 | Select-Object -Last 4
foreach ($a in 'n', '', 'y') {
    $a | & $sh -NoProfile -File "$PWD\setup-dev.ps1" -Apply -GitConfigFile $cfg 2>&1 | Select-Object -Last 3
}
& $sh -NoProfile -NonInteractive -File "$PWD\setup-dev.ps1" -Apply -Force -GitConfigFile $cfg 2>&1 | Select-Object -Last 4
~~~

~~~text الناتج (PowerShell 7.7، كل تجربة بتبدأ من جهاز فاضي، والكود والفولدر بعد كل واحدة)
--- -NonInteractive -Apply
       |                ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
       | PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.

  اتلغى. مفيش حاجة اتغيّرت.
كود: 1   الفولدر اتعمل؟ False
--- الرد: [n]
  ناقص: 4 من 5
  n
  اتلغى. مفيش حاجة اتغيّرت.
كود: 1   الفولدر اتعمل؟ False
--- الرد: []
  ناقص: 4 من 5
  
  اتلغى. مفيش حاجة اتغيّرت.
كود: 1   الفولدر اتعمل؟ False
--- الرد: [y]
    [اتعمل] نهايات السطور
    [اتعمل] فولدر المشاريع
  كان موجود: 1 | اتعمل: 3 | فشل: 1
كود: 1   الفولدر اتعمل؟ True
--- -Force من -NonInteractive
    [اتعمل] اسمك في git
    [اتعمل] نهايات السطور
    [اتعمل] فولدر المشاريع
  كان موجود: 1 | اتعمل: 3 | فشل: 1
كود: 1   الفولدر اتعمل؟ True
~~~

في 5.1 نفس الأكواد ونفس حالة الفولدر في الخمس تجارب، والـ error بتاع [[-NonInteractive]] بالشكل القديم (آخر سطوره [[CategoryInfo : InvalidOperation: (:) [Read-Host], PSInvalidOperationException]]).

**تحت [[-NonInteractive]]**: [[Read-Host]] رمى error أحمر (آخر سطرين منه فوق)، بس الـ error ده بيوقّف سطر [[Read-Host]] بس (statement-terminating، فخ مشروع ٤)، فالسكربت كمّل من السطر اللي بعده و [[$answer]] فاضي. وعشان الشرط [[-ne 'y']] مش [[-eq 'n']]، الفاضي اتحسب «لأ» وخرج بـ ١ والفولدر متعملش. لو كنت كتبت [[if ($answer -eq 'n')]]، المهمة المجدولة كانت هتنفّذ كل حاجة من غير ما حد يوافق.

**[[y]] و [[-Force]] نفّذوا**، والكود [[1]] في الاتنين بسبب عنصر [[مش موجود]] (الـ id الوهمي)، مش بسبب التأكيد.

**[[$todo.Count -and]]** في الشرط: لو مفيش ناقص مفيش داعي تسأل، فـ [[-Apply]] على جهاز مظبوط بيعدّي من غير سؤال حتى من غير [[-Force]].` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي بتغيّر حاجات من غير ما تقول هتغيّر إيه بتخوّف. واللي بتخوّف مش بتتستخدم. والخطة كمان تقرير: شغّلها على ٥ أجهزة وقارن.`,
            how: R`الفصل بين الفحص والتنفيذ بيخلي الفحص **نقي** (مالوش أثر جانبي)، وده بيخليه قابل للاختبار لوحده.

وفيه مقايضة: الخطة لقطة لحظية، وممكن تتغيّر الدنيا بينها وبين التنفيذ. عشان كده التنفيذ بيفحص تاني بعد كل عملية (درس ١) بدل ما يثق في الخطة. في الأدوات الكبيرة بتلاقي نفس المقايضة: [[terraform]] بيحفظ الخطة في ملف و [[apply]] بيرفضه لو الواقع اتغيّر.

[[Format-Table]] مع عمود محسوب [[@{n='الاسم'; e={ ... }}]] بيخليك تعرض قيمة محسوبة من غير ما تضيفها للـ object. و [[n]] اختصار [[Name]] و [[e]] اختصار [[Expression]].

أكواد الخروج التلاتة بتخلي الأداة تتركّب في حاجة أكبر. في CI مثلًا: شغّل بغير [[-Apply]]، ولو رجّعت [[2]] اعتبرها فشل (الجهاز مش مظبوط). ونفس الفكرة في [[git diff --exit-code]] اللي بيرجّع [[1]] لو فيه فرق.

ولو حبيت تستخدم [[-WhatIf]] بدل [[-Apply]]، ده شغال كمان: [[SupportsShouldProcess]] (مشروع ١). الفرق إن [[-WhatIf]] بيخلي التنفيذ هو الافتراضي والمعاينة اختيارية، و [[-Apply]] بيعكسها. لأداة بتغيّر جهازك كله، العكس ده أأمن.`,
            when: R`أي أداة بتغيّر حاجات أكتر من واحدة، وأي أداة هتشتغل على جهاز مش بتاعك.`,
            mistakes: R`تخلي التنفيذ هو الافتراضي فحد يشغّلها بالغلط. أو تثق في الخطة وقت التنفيذ من غير فحص تاني. أو ترجّع [[0]] من وضع الخطة وفيه ناقص، فالـ CI ميعرفش. أو تعرض جدول من غير القيمة الحالية، فالمستخدم ميعرفش اللي هيتغيّر. أو تسيب [[$ok = Test-Item $item]] من غير [[[bool]]]: في 5.1، [[Test-Path]] على مسار فيه حرف ممنوع بيرمي ومبيرجّعش حاجة، فالصف بيختفي من الخطة والأداة تخرج بـ ٠ (تمرين «شغّله تاني» التاني).`
          },
          teach: R`## مرحلتين، مش لوب واحدة

~~~text المرحلة ١: الخطة
افحص كل العناصر ──> جدول: إيه موجود وإيه ناقص ──> متغيّرش حاجة
~~~

~~~text المرحلة ٢: التنفيذ (بـ -Apply بس)
نفّذ الناقص ──> افحص تاني ──> ملخص
~~~

ده [[terraform plan]] و [[terraform apply]] بالظبط.

---

## ١. الافتراضي آمن

~~~powershell setup-dev.ps1
param([switch]$Apply)
~~~

[[.\setup-dev.ps1]] لوحده = خطة بس. التغيير محتاج كلمة صريحة. ولأداة بتغيّر جهازك كله، ده أأمن من [[-WhatIf]] (اللي بيخلي التنفيذ هو الافتراضي).

---

## ٢. الخطة الحقيقية

~~~text اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7 (.\setup-dev.ps1 -GitConfigFile $cfg)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
مش موجود       winget ناقص   مش متسطّب
اسمك في git    gitcfg ناقص   (مفيش)
نهايات السطور  gitcfg ناقص   (مفيش)
فولدر المشاريع dir    ناقص   (مفيش)

ناقص: 4 من 5
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود الخروج: 2
~~~

(التجربة: [[$cfg]] ملف git فاضي في الـ TEMP، والفولدر [[lab-code]] جنب السكربت ولسه متعملش، و 5.1 نفس الصفوف بمسافات زيادة في آخر الجدول. والأداة هي اللي في المثال بالظبط ومعاها [[-GitConfigFile]] من درس ٣.)

عمود [[Before]] هو اللي بيفرق: مش بيقولك «ناقص» بس، بيقولك **القيمة الحالية إيه**.

---

## ٣. والتنفيذ

~~~text اتشغّل فعلًا (.\setup-dev.ps1 -Apply -GitConfigFile $cfg، بعد نفس جدول الخطة اللي فوق)
ناقص: 4 من 5
  [فشل]   مش موجود
  [اتعمل] اسمك في git
  [اتعمل] نهايات السطور
  [اتعمل] فولدر المشاريع
كان موجود: 1 | اتعمل: 3 | فشل: 1
كود الخروج: 1
~~~

العنصر اللي فشل هو اللي حطيته عمدًا بـ id مش موجود ([[winget install]] في التجربة كان نسخة مزيّفة بترجّع «ملقيتش» ومبتسطّبش حاجة). والباقي اتعمل، والملخص بيقول التلاتة بالأرقام. ولاحظ إن [[-Apply]] بيطبع الخطة الأول برضه: نفس الكود، والتنفيذ بييجي بعدها.

---

## ٤. تلات أكواد خروج، تلات معاني

| الكود | معناه | إمتى |
|---|---|---|
| [[0]] | كل حاجة مظبوطة | الوضعين |
| [[2]] | فيه ناقص | وضع الخطة |
| [[1]] | حاجة فشلت | وضع التنفيذ |

~~~powershell في CI أو في سكربت تاني
.\setup-dev.ps1
if ($LASTEXITCODE -eq 2) { throw 'الجهاز مش مظبوط' }
~~~

نفس فكرة [[git diff --exit-code]] اللي بيرجّع [[1]] لو فيه فرق.

---

## ٥. العمود المحسوب

~~~powershell
$plan | Format-Table -AutoSize Name, Kind, @{n='الحالة';e={ if ($_.Ok) { 'موجود' } else { 'ناقص' } }}, Before
~~~

[[@{n=..;e=..}]] بتعرض قيمة محسوبة من غير ما تضيفها للـ object. [[n]] اختصار [[Name]] و [[e]] اختصار [[Expression]].

---

## ٦. مقايضة لازم تعرفها

الخطة **لقطة لحظية**. ممكن الدنيا تتغيّر بينها وبين التنفيذ.

عشان كده التنفيذ **بيفحص تاني** بعد كل عملية (درس ١) بدل ما يثق في الخطة. نفس المقايضة في [[terraform]]: بيحفظ الخطة في ملف، و [[apply]] بيرفضه لو الواقع اتغيّر.

---

## الخلاصة

- افحص الكل الأول، واعرض جدول، وبعدين نفّذ.
- الافتراضي خطة؛ التغيير محتاج [[-Apply]].
- اعرض **القيمة الحالية**، مش «ناقص» بس.
- تلات أكواد خروج: ٠ مظبوط، ٢ ناقص، ١ فشل.
- التنفيذ بيفحص تاني — الخطة لقطة، مش ضمان.`,
          sol: R`الخطة والتنفيذ بناتجهم الحقيقي. العنصر اللي فشل حطيته عمدًا بـ id مش موجود عشان تشوف الصف ده.`,
          solCode: R`.\setup-dev.ps1              # خطة بس
.\setup-dev.ps1 -Apply       # تنفيذ

# الخطة (اتشغّل فعلًا على ويندوز 11، PowerShell 7.7 و 5.1، بـ -GitConfigFile على ملف فاضي):
# Name           Kind   الحالة Before
# ----           ----   ------ ------
# Git            winget موجود  متسطّب
# مش موجود       winget ناقص   مش متسطّب
# اسمك في git    gitcfg ناقص   (مفيش)
# نهايات السطور  gitcfg ناقص   (مفيش)
# فولدر المشاريع dir    ناقص   (مفيش)
# ناقص: 4 من 5
# كود الخروج: 2
#
# والتنفيذ:
#   [فشل]   مش موجود
#   [اتعمل] اسمك في git
#   [اتعمل] نهايات السطور
#   [اتعمل] فولدر المشاريع
# كان موجود: 1 | اتعمل: 3 | فشل: 1
# كود الخروج: 1`
        },

        {
          cmd: "مشروع ٥ — شغّله تاني",
          pre: ["ps/مشروع ٥ — الخطة قبل التنفيذ", "ps/مشروع ٤ — إشعار من غير إزعاج"],
          ref: [
            { t: "Microsoft Learn: ConvertFrom-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json" },
            { t: "Microsoft Learn: Set-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-content" },
            { t: "Microsoft Learn: Add-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-content" },
            { t: "Microsoft Learn: Import-PowerShellDataFile", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-powershelldatafile" },
            { t: "Microsoft Learn: Get-FileHash", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash" },
          ],
          title: "الإثبات: صفر تغيير، وكشف الانحراف",
          learn: R`تثبت إن أداتك idempotent، وتشوفها بتكتشف إعداد حد غيّره بإيده.`,
          out: R`التشغيل التاني: [[اتعمل: 0]]. ولو حد غيّر حاجة، الأداة بتشوفها.`,
          use: {
            prog: R`الاختبار الحقيقي لأي أداة desired-state هو التشغيل التاني. ولو غيّر حاجة، يبقى فيه فحص غلط في مكان ما.`,
            net: R`الانحراف (configuration drift) هو إن السيرفر بيبعد عن المطلوب مع الوقت، حاجة حاجة. وأداة بتكتشفه وبترجّعه هي اللي بتخلي ٥٠ سيرفر متشابهين فعلًا.`,
            cs: R`الحلقة المغلقة: قيس، وقارن بالمرجع، وصلّح الفرق. نفس بنية أي نظام تحكّم، من الثرموستات للـ orchestrator.`,
          },
          desc: R`الأداة خلصت. الاختبار اللي بيقول إنها صح واحد: **شغّلها تاني**.

لو التشغيل التاني غيّر أي حاجة، يبقى فيه فحص غلط. والمفروض كل السطور تطلع [[موجود]] والملخص يقول [[اتعمل: 0]].

ودي مش تفصيلة شكلية. الأداة اللي التشغيل التاني بيغيّر فيها حاجة معناها إن فحصها مش بيوصف نفس الحالة اللي تنفيذها بيعملها. والنتيجة إنك مش هتعرف أبدًا إمتى الجهاز مظبوط.

والحتة التانية أحلى: **كشف الانحراف**. لو حد (أو برنامج، أو انت من شهرين) غيّر إعداد، الأداة بتشوف الفرق لأن فحصها بيقارن القيمة. ساعتها تقدر تشغّلها كمهمة مجدولة أسبوعية (مشروع ٤) من غير [[-Apply]]، وتخليها تنبّهك لو حاجة بعدت عن المطلوب.

وفيه حالة أخيرة تستاهل: **الفشل الجزئي**. عنصر فشل، والباقي اتعمل. الأداة لازم:

تكمّل الباقي (الـ [[try/catch]] حوالي كل عنصر).
تقول اللي فشل بالاسم.
ترجّع كود خروج [[1]].
**وتفضل آمنة للتشغيل تاني** — فلما تصلّح السبب وتشغّلها، هتعمل اللي فشل بس.

ودي الحاجة اللي بتفرّق بين سكربت وبين أداة بتعتمد عليها.`,
          example: R`# ١) التشغيل التاني: المفروض مفيش حاجة تتغيّر
.\setup-dev.ps1 -Apply -GitConfigFile $cfg

# ٢) خلي حد يغيّر إعداد بإيده
git config --file $cfg core.autocrlf "input"

# ٣) والأداة بتشوفه
.\setup-dev.ps1 -GitConfigFile $cfg`,
          lines: [
            R`نفس الأمر اللي اتشغّل قبل كده بالظبط، بـ [[-Apply]]، و [[-GitConfigFile $cfg]] عشان الأداة تشتغل على ملف git التجريبي ([[$cfg]]، من درس ٣) مش على إعداداتك. ده اختبار الـ idempotence: لو الأداة سليمة، كل العناصر هتطلع «موجود» والملخص يقول [[اتعمل: 0]]. لو التشغيل التاني عمل أي حاجة، يبقى فيه فحص مش بيوصف نفس اللي التنفيذ بيعمله.`,
            R`بنحاكي الانحراف: حد غيّر إعداد بإيده بره الأداة. [[--file $cfg]] بيكتب في ملف git التجريبي اللي الأداة شغالة عليه بدل إعداداتك العامة، و [[core.autocrlf]] بيتغيّر لـ [[input]] بدل القيمة اللي الأداة عايزاها.`,
            R`وضع الخطة (من غير [[-Apply]])، فالأداة بتفحص وتعرض بس من غير ما تصلّح. المفروض تشوف [[core.autocrlf]] «ناقص» وعمود [[Before]] فيه [[input]]، وكود الخروج [[2]]؛ ده بيحصل لأن الفحص بيقارن القيمة مش بس بيشوف المفتاح موجود.`,
          ],
          try: R`شغّل [[-Apply]] مرتين ورا بعض وقارن سطر الملخص. وبعدين غيّر قيمة إعداد بإيدك وشغّل وضع الخطة. وبعدين امسح الفولدر وشغّل تاني — المفروض يعمله هو بس.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[.\setup-dev.ps1 -Apply]] مرتين ورا بعض واطبع [[$LASTEXITCODE]] بعد كل مرة.`, done: R`الملخص التاني فيه [[اتعمل: 0]] و [[فشل: 0]]، وكل السطور [[موجود]] في الخطة، والكود [[0]] في المرتين.`, sol: R`الأداة فيها عنصر [[مش موجود]] (id وهمي) بيفشل كل مرة عمدًا، فالكود هيبقى [[1]] دايمًا. عشان التمرين، شلت السطر ده من [[$Items]] وسيبت الأربعة التانيين:

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
foreach ($n in 1, 2) {
    "--- -Apply مرة $n"
    .\setup-dev.ps1 -Apply -GitConfigFile $cfg | Select-Object -Last 1
    "كود الخروج: $LASTEXITCODE"
}
~~~

~~~text الناتج (7.7 و 5.1)
--- -Apply مرة 1
كان موجود: 1 | اتعمل: 3 | فشل: 0
كود الخروج: 0
--- -Apply مرة 2
كان موجود: 4 | اتعمل: 0 | فشل: 0
كود الخروج: 0
~~~

**المرة الأولى** لقت Git بس موجود (كان موجود: 1) وعملت التلاتة التانيين. **المرة التانية** لقت الأربعة موجودين، فلوب التنفيذ لفّت على [[$todo]] فاضية ومنادتش [[Set-Item2]] ولا مرة. ده إثبات الـ idempotence.

**[[Select-Object -Last 1]]** بياخد سطر الملخص بس من الناتج. و [[$LASTEXITCODE]] لسه بيتحسب صح رغم الـ pipe، لأن السكربت كمّل لآخره ووصل لـ [[exit]].` },
            { lvl: 'تطبيق', t: R`اعمل فشل جزئي: زوّد عنصر [[dir]] مساره فيه حرف ممنوع في ويندوز (زي [[$HOME\code\a|b]])، وشغّل [[-Apply]]. وبعدين صلّح المسار وشغّل تاني.`, done: R`التشغيل الأول: العنصر ده بس [[فشل]] والباقي اتعمل والكود [[1]]. التشغيل بعد التصليح: العنصر ده بس [[اتعمل]] (الملخص [[اتعمل: 1]]) والكود [[0]].`, sol: R`زوّدت سطر في [[$Items]] (والأداة من غير العنصر الوهمي زي التمرين اللي فات):

~~~powershell
[pscustomobject]@{ Kind = 'dir';    Name = 'فولدر a|b';      Path  = "$PSScriptRoot\lab-code\a|b" }
~~~

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
.\setup-dev.ps1 -Apply -GitConfigFile $cfg | Select-Object -Last 5
"كود الخروج: $LASTEXITCODE"
# صلّحت المسار لـ a-b
.\setup-dev.ps1 -Apply -GitConfigFile $cfg | Select-Object -Last 2
"كود الخروج: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
--- التشغيل الأول
New-Item: C:\Users\student\lab\setup-dev.ps1:36
Line |
  36 |  …     'dir'    { New-Item -ItemType Directory $Item.Path -Force | Out-N …
     |                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | The filename, directory name, or volume label syntax is incorrect. :
     | 'C:\Users\student\lab\lab-code\a|b'.

  [اتعمل] اسمك في git
  [اتعمل] نهايات السطور
  [اتعمل] فولدر المشاريع
  [فشل]   فولدر a|b
كان موجود: 1 | اتعمل: 3 | فشل: 1
كود الخروج: 1
--- صلّحت المسار
  [اتعمل] فولدر a-b
كان موجود: 4 | اتعمل: 1 | فشل: 0
كود الخروج: 0
~~~

**في 5.1 الأداة زي ما هي غلطت، وده أهم حاجة في التمرين:**

~~~text الناتج (Windows PowerShell 5.1، نفس الكود)
--- التشغيل الأول
Test-Path : Illegal characters in path.
At C:\Users\student\lab\setup-dev.ps1:18 char:27
+         'dir'    { return Test-Path $Item.Path -PathType Container }
+                           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (:) [Test-Path], ArgumentException
    + FullyQualifiedErrorId : System.ArgumentException,Microsoft.PowerShell.Commands.TestPathCommand
 
Get-Current : Cannot process argument transformation on parameter 'Ok'. Cannot convert value "" to type 
"System.Boolean". Boolean parameters accept only Boolean values and numbers, such as $True, $False, 1 or 0.
At C:\Users\student\lab\setup-dev.ps1:47 char:46
+         Before = Get-Current -Item $item -Ok $ok
+                                              ~~~
    + CategoryInfo          : InvalidData: (:) [Get-Current], ParameterBindingArgumentTransformationException
    + FullyQualifiedErrorId : ParameterArgumentTransformationError,Get-Current
 
ناقص: 3 من 4
  [اتعمل] اسمك في git
  [اتعمل] نهايات السطور
  [اتعمل] فولدر المشاريع
كان موجود: 1 | اتعمل: 3 | فشل: 0
كود الخروج: 0
~~~

**العنصر اختفى من الخطة والكود ٠**: في 5.1، [[Test-Path]] على مسار فيه [[|]] بيرمي error ومبيرجّعش ولا حاجة (7.7 بيرجّع False). فـ [[$ok]] بقى فاضي، و [[Get-Current -Ok $ok]] رفض يحوّل الفاضي لـ [[bool]]، فالصف كله ([[[pscustomobject]@{...}]]) متعملش. الخطة بقت «٣ من ٤» والأداة قالت «تمام» على جهاز فيه عنصر ناقص. ده أخطر من الفشل: فشل ساكت.

**التصليح سطر واحد** في الخطة: [[$ok = [bool](Test-Item $item)]]. التحويل بيخلي أي حاجة مش True (فاضي، error، مفيش return) = False، فالصف بيتعمل دايمًا:

~~~text الناتج بالتصليح (7.7 و 5.1، الـ errors الحمرا اتشالت بـ 2>$null)
== الخطة ==
ناقص: 4 من 5
  [اتعمل] اسمك في git
  [اتعمل] نهايات السطور
  [اتعمل] فولدر المشاريع
  [فشل]   فولدر a|b
كان موجود: 1 | اتعمل: 3 | فشل: 1
كود الخروج: 1
~~~

(الجدول نفسه مش ظاهر هنا لأني فلترت الناتج بـ [[Where-Object { $_ -is [string] }]].)

**[[New-Item]] رمى error بس اللوب كمّلت**: الخطأ ده non-terminating (مفيش [[-ErrorAction Stop]] في [[Set-Item2]])، فالـ [[catch]] ممسكهوش أصلًا، وده مش مهم: الفحص التاني ([[Test-Path]]) قال False فاتكتب [[[فشل]]] والكود [[1]]. اللي بيحكم هو الفحص، مش هل الأمر رمى ولا لأ.

**بعد التصليح اتعمل هو بس**: «اتعمل: 1» و «كان موجود: 4». الأداة مبتفتكرش التشغيل اللي فات؛ فحصت الواقع ولقت التلاتة اللي اتعملوا موجودين.` },
            { lvl: 'تحدي', t: R`تقرير الانحراف: وضع الخطة يحفظ [[Name]] و [[Ok]] لكل عنصر في [[last-plan.json]]، وكل تشغيل يقارن بالمرة اللي فاتت ويطبع بس العناصر اللي حالتها **اتغيّرت** (نفس فكرة إشعار مشروع ٤).`, done: R`أول تشغيل بيحفظ الملف ومبيطبعش تغييرات. غيّر إعداد بإيدك → التشغيل اللي بعده بيطبع اسم الإعداد ده بس. تشغيل تالت من غير تغيير → مفيش سطور تغيير. وملف [[last-plan.json]] بايظ مبيوقّعش الأداة.`, sol: R`الإضافة جوه فرع وضع الخطة، قبل رسالة «مفيش حاجة اتغيّرت» (والأداة من غير العنصر الوهمي):

~~~powershell setup-dev.ps1
if (-not $Apply) {
    $statePath = Join-Path $PSScriptRoot 'last-plan.json'
    $last = @{}
    if (Test-Path $statePath) {
        try { (Get-Content $statePath -Raw | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $last[$_.Name] = $_.Value } }
        catch { 'last-plan.json بايظ؛ هعتبرها أول مرة.'; $last = @{} }
    }
    foreach ($row in $plan) {
        if ($last.ContainsKey($row.Name) -and $last[$row.Name] -ne $row.Ok) {
            $was = if ($last[$row.Name]) { 'موجود' } else { 'ناقص' }
            $now = if ($row.Ok) { 'موجود' } else { 'ناقص' }
            '  [اتغيّر] {0}: {1} -> {2}' -f $row.Name, $was, $now
        }
    }
    $state = [ordered]@{}
    foreach ($row in $plan) { $state[$row.Name] = $row.Ok }
    $state | ConvertTo-Json | Set-Content -Path $statePath -Encoding utf8
    'مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.'
    exit $(if ($todo.Count -eq 0) { 0 } else { 2 })
}
~~~

~~~powershell
$cfg = Join-Path $env:TEMP 'lab-git-config'
.\setup-dev.ps1 -Apply -GitConfigFile $cfg | Out-Null
function Show-Run([string]$Label) {
    "--- $Label"
    .\setup-dev.ps1 -GitConfigFile $cfg | Where-Object { $_ -is [string] -and $_ -match 'اتغيّر|بايظ' }
    "  (كود $LASTEXITCODE)"
}
Show-Run 'تشغيل ١ (أول مرة)'
Get-Content .\last-plan.json
git config --file $cfg user.name 'someone-else'
Show-Run 'تشغيل ٢ (بعد ما غيّرت user.name)'
Show-Run 'تشغيل ٣ (من غير تغيير)'
'{not json' | Set-Content .\last-plan.json
Show-Run 'تشغيل ٤ (الملف بايظ)'
Show-Run 'تشغيل ٥'
~~~

~~~text الناتج (PowerShell 7.7)
--- تشغيل ١ (أول مرة)
  (كود 0)
{
  "Git": true,
  "اسمك في git": true,
  "نهايات السطور": true,
  "فولدر المشاريع": true
}
--- تشغيل ٢ (بعد ما غيّرت user.name)
  [اتغيّر] اسمك في git: موجود -> ناقص
  (كود 2)
--- تشغيل ٣ (من غير تغيير)
  (كود 2)
--- تشغيل ٤ (الملف بايظ)
last-plan.json بايظ؛ هعتبرها أول مرة.
  (كود 2)
--- تشغيل ٥
  (كود 2)
~~~

في 5.1 نفس السطور والأكواد بالظبط، و [[last-plan.json]] بالشكل بتاع [[ConvertTo-Json]] في 5.1 (أربع مسافات ومسافتين بعد النقطتين).

(الفلتر [[-match 'اتغيّر|بايظ']] شال سطر «مفيش حاجة اتغيّرت» اللي في آخر كل تشغيل عشان الناتج يبقى قصير.)

**التشغيل التالت ساكت والكود لسه ٢**: الكود بيقول «الجهاز مش مظبوط» في كل تشغيل، والتقرير بيقول «إيه اللي **اتغيّر** من آخر مرة». الاتنين أسئلة مختلفة، ونفس فكرة إشعار مشروع ٤: تبلّغ مرة لما الحالة تتقلب، مش كل مرة.

**[[PSObject.Properties]]**: [[ConvertFrom-Json]] بيرجّع object خصايصه أسامي العناصر، فبنلف عليها ونحوّلها hashtable عشان [[ContainsKey]]. (في 7 فيه [[-AsHashtable]] بيعملها مرة واحدة، بس 5.1 مفيهوش.)

**الملف البايظ** خلّى [[ConvertFrom-Json]] يرمي، و [[catch]] رجّع hashtable فاضي وطبع سطر، فمفيش «اتغيّر» في الدورة دي، والملف اتكتب سليم تاني، فالتشغيل الخامس قراه عادي.

**[[[ordered]]]** عشان الملف يتكتب بنفس ترتيب العناصر في [[$Items]]، فلو فتحته تقراه زي القايمة.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي مش آمنة للتشغيل التاني بتتشغّل مرة واحدة وتتنسى. واللي آمنة بتبقى المرجع: بتشغّلها لما تشك، ولما تضيف حاجة، ولما تفرمت.`,
            how: R`الفشل الجزئي بيشتغل لأن الحالة محفوظة في **العالم الحقيقي**، مش في الأداة. الأداة مبتفتكرش إيه اللي اتعمل — بتفحص كل مرة من الأول. وعشان كده إعادة التشغيل بعد فشل بتكمّل من حيث ما وقفت لوحدها، من غير أي كود إضافي.

ودي خاصية مهمة اسمها convergence: كل تشغيل بيقرّب الحالة من المطلوب، ومش محتاج يوصل من أول مرة. تشغّلها خمس مرات؟ هتوصل. ده أقوى من «نفّذ الخطوات بالترتيب ولو حاجة وقعت ابدأ من الأول».

وكشف الانحراف بيشتغل لأن الفحص بيقارن القيمة، مش بيشوف الوجود. لو كان بيشوف الوجود بس، [[core.autocrlf = input]] كانت هتعدّي كأنها مظبوطة.

ولو عايز تشغّلها كمهمة مجدولة (مشروع ٤): من غير [[-Apply]]، وافحص [[LastTaskResult]]. الكود [[2]] معناه «فيه انحراف». وتقدر تخلي السكربت يكتب في اللوج ويطلّع إشعار بنفس طريقة مشروع ٤.

ونقطة أخيرة في التصميم: الأداة **مش بتشيل**. لو شلت عنصر من [[$Items]]، الأداة مش هتشيله من الجهاز. الأدوات الكبيرة بتحل ده بإنها بتحفظ الحالة اللي عملتها (state file) عشان تعرف تشيل. وده تعقيد كبير مش محتاجه هنا — بس اعرف إنه موجود.`,
            when: R`اختبر الـ idempotence بعد كل تعديل في الأداة. وشغّل وضع الخطة بالتكرار على الأجهزة اللي بتهمك.`,
            mistakes: R`تفترض إنها idempotent من غير ما تجرّب التشغيل التاني. أو تخزّن حالة جوه الأداة («أنا عملت ده قبل كده») بدل ما تفحص الواقع. أو توقّف اللوب عند أول فشل فباقي العناصر تفضل ناقصة. أو تتوقّع إن شيل عنصر من القايمة هيشيله من الجهاز.`
          },
          teach: R`## الاختبار الوحيد: شغّلها تاني

~~~powershell نفس الأمر بالظبط
.\setup-dev.ps1 -Apply -GitConfigFile $cfg
~~~

~~~text التشغيل التاني (اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
مش موجود       winget ناقص   مش متسطّب
اسمك في git    gitcfg موجود  nour-dev
نهايات السطور  gitcfg موجود  true
فولدر المشاريع dir    موجود  C:\Users\student\lab\lab-c…

ناقص: 1 من 5
  [فشل]   مش موجود
كان موجود: 4 | اتعمل: 0 | فشل: 1
كود الخروج: 1
~~~

(عمود [[Before]] اتقص بـ [[…]] لأن الجدول أعرض من الشاشة؛ 5.1 بيقصه بـ [[...]]. والكود [[1]] بسبب العنصر الوهمي بس.)

**[[اتعمل: 0]]** — دي الكلمة. التشغيل التاني مغيّرش حاجة.

واللي فاضل فاشل هو العنصر اللي حطيته عمدًا بـ id مش موجود. وده مفيد: بيثبت إن الفشل الجزئي مش بيوقّف الباقي، وبيفضل ظاهر كل مرة لحد ما تصلّحه.

---

## ١. كشف الانحراف

خلّينا نحاكي إن حد غيّر إعداد:

~~~powershell PowerShell 7.7
git config --file $cfg core.autocrlf "input"
.\setup-dev.ps1 -GitConfigFile $cfg
~~~

~~~text اتشغّل فعلًا (7.7 و 5.1 نفس الصفوف)
== الخطة ==

Name           Kind   الحالة Before
----           ----   ------ ------
Git            winget موجود  متسطّب
مش موجود       winget ناقص   مش متسطّب
اسمك في git    gitcfg موجود  nour-dev
نهايات السطور  gitcfg ناقص   input
فولدر المشاريع dir    موجود  C:\Users\student\lab\lab-c…

ناقص: 2 من 5
مفيش حاجة اتغيّرت. شغّله بـ -Apply عشان ينفّذ.
كود الخروج: 2
~~~

الأداة شافت إن [[core.autocrlf]] بقت [[input]] بدل [[true]]، وعلّمتها **ناقص** وعرضت القيمة الحالية.

ده بيشتغل لأن الفحص **بيقارن** (درس ٣). لو كان بيشوف الوجود بس، كانت هتعدّي.

---

## ٢. ليه الفشل الجزئي مش مشكلة

الأداة **مبتفتكرش** إيه اللي عملته. بتفحص الواقع كل مرة من الأول.

~~~text يعني
التشغيل ١: عملت ٣، وواحد فشل
صلّحت السبب
التشغيل ٢: لقت التلاتة موجودين، وعملت الرابع بس
~~~

مفيش كود إضافي عشان ده يحصل. الحالة محفوظة في **العالم**، مش في الأداة.

الخاصية دي اسمها convergence: كل تشغيل بيقرّب الحالة من المطلوب، ومش لازم يوصل من أول مرة. وهي أقوى بكتير من «نفّذ الخطوات بالترتيب، ولو حاجة وقعت ابدأ من الأول».

---

## ٣. شغّلها كمهمة مجدولة

~~~powershell كل أسبوع، من غير -Apply
.\setup-dev.ps1
if ($LASTEXITCODE -eq 2) { 'فيه انحراف' }
~~~

ركّبها على مشروع ٤: اللوج والإشعار جاهزين. وبكده الجهاز بيبلّغك لوحده لما يبعد عن المطلوب.

---

## ٤. حاجة الأداة دي مش بتعملها

**مش بتشيل.** لو شلت عنصر من [[$Items]]، الأداة مش هتشيله من الجهاز — هي بس مش هتتأكد منه تاني.

عشان تشيل، محتاجة تفتكر اللي عملته (ملف حالة)، وده تعقيد حقيقي: Terraform بيعمله، و Ansible في الأغلب لأ. ومعظم أدوات التظبيط الشخصية مش محتاجاه.

---

## ٥. قايمة فحص للأداة

- شغّلتها مرتين؟ التانية [[اتعمل: 0]]؟
- غيّرت قيمة بإيدك؟ شافتها؟
- مسحت حاجة؟ عملتها هي بس؟
- عنصر فشل؟ الباقي كمّل، والكود [[1]]؟
- من غير [[-Apply]]؟ مفيش حاجة اتغيّرت؟

لو الخمسة أيوه، الأداة جاهزة.

---

## الخلاصة

- التشغيل التاني = [[اتعمل: 0]]. ده الاختبار.
- كشف الانحراف مجاني، لأن الفحص بيقارن القيمة.
- الفشل الجزئي مش مشكلة: الحالة في العالم مش في الأداة.
- Convergence: كل تشغيل بيقرّب، ومش لازم يوصل من أول مرة.
- الأداة بتضيف وبتصلّح، **مش بتشيل**.`,
          sol: R`التشغيل التاني بناتجه الحقيقي، وبعده محاكاة الانحراف. [[اتعمل: 0]] هو الإثبات، و [[ناقص input]] هو الكشف.`,
          solCode: R`.\setup-dev.ps1 -Apply -GitConfigFile $cfg          # التشغيل التاني
git config --file $cfg core.autocrlf "input"       # حد غيّر إعداد
.\setup-dev.ps1 -GitConfigFile $cfg                 # الأداة بتشوفه

# التشغيل التاني (اتشغّل فعلًا على ويندوز 11، PowerShell 7.7 و 5.1):
# اسمك في git    gitcfg موجود  nour-dev
# نهايات السطور  gitcfg موجود  true
# كان موجود: 4 | اتعمل: 0 | فشل: 1
#
# وبعد الانحراف:
# نهايات السطور  gitcfg ناقص   input
# ناقص: 2 من 5`
        }
      ]
    }
]);
