// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "أوامر قوية للسكربتات",
      l: 3,
      time: R`حوالي ساعتين`,
      goal: [
        R`تدخل أدمن من الترمنال نفسه (نافذة جديدة بـ [[Start-Process -Verb RunAs]] أو [[sudo]] بتاع ويندوز 11) بدل ما تقفل وتفتح بكليك يمين، وتعرف تقرا النافذة دي أدمن ولا لأ.`,
        R`تشيل الباسوردات والتوكنز من جوه ملف السكربت: تطلبها من اليوزر، أو تحفظها متشفّرة ليك انت بس، أو تاخدها من متغير بيئة في الـ CI.`,
        R`تشغّل شغل كتير بيستنى (شبكة أو sleep أو ديسك) بالتوازي بـ [[ForEach-Object -Parallel]]، وتقيس الفرق بنفسك بـ [[Measure-Command]].`,
        R`تقارن قايمتين (فولدرين، أو ملفين config، أو قبل وبعد تسطيب) بـ [[Compare-Object]] وتطلّع الفرق بس.`,
        R`تخلي PowerShell يقع بصوت عالي على غلطة إملا في اسم متغير أو property بدل ما يكمّل بـ [[$null]] ويشتغل على الحاجة الغلط.`,
      ],
      use: {
        prog: R`كل سكربت حقيقي بيقابل الخمس حاجات دول: محتاج صلاحية، ومحتاج سر (باسورد أو توكن)، وعنده شغل كتير بيستنى، ومحتاج يعرف إيه اللي اتغيّر، ولازم يقع بدري لو فيه غلطة بدل ما يكمّل غلط.`,
        net: R`فحص بورتات أو سيرفرات كتير بالتوازي، وتوكن API من غير ما يتكتب في الملف، وأوامر الشبكة اللي محتاجة أدمن ([[netstat -b]] وتعديل الفايروول) — دي شغل الشبكات اليومي.`,
        cs: R`الـ token بتاع البروسيس بيتحدد وهو بيبدأ ومبيتغيّرش (مبدأ أمان في أي نظام تشغيل)، والتشفير المربوط بحساب اليوزر (DPAPI)، والتوازي اللي بيكسب بس لما الشغل بيستنى مش لما بيحسب.`,
        work: R`«اقفل وافتح كأدمن» كل شوية، وباسورد مكتوب في سكربت اتبعت لزميل، وباك أب ناقص ملفات محدش لاحظ، وسكربت مسح الفولدر الغلط عشان حرف — كلها حاجات بتحصل في الشغل والدرس ده بيقفلها.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\power\photos", "$HOME\lab\power\backup" -Force | Out-Null
Set-Location "$HOME\lab\power"
'a.jpg', 'b.jpg', 'c.jpg', 'd.jpg' | ForEach-Object { Set-Content ".\photos\$_" $_ }
'a.jpg', 'b.jpg', 'd.jpg', 'old.jpg' | ForEach-Object { Set-Content ".\backup\$_" $_ }
Add-Content .\backup\d.jpg 'changed'
Set-Content .\before.env 'PORT=3000', 'DEBUG=false', 'DB_HOST=localhost'
Set-Content .\after.env 'PORT=8080', 'DEBUG=false', 'DB_HOST=localhost', 'CACHE=on'`,
      projects: [
        { lvl: 'صغير', t: R`علامة الأدمن في الـ prompt`, what: R`دالة [[prompt]] في [[$PROFILE]] بتسأل [[IsInRole(...Administrator)]] (درس ١)، ولو النافذة أدمن تكتب كلمة [[ADMIN]] بين قوسين مربعين قبل المسار بالأحمر، عشان متنساش انت في نافذة خطيرة.`, done: R`نافذة عادية مفيهاش العلامة، ونافذة فتحتها بـ [[Start-Process pwsh -Verb RunAs]] فيها العلامة، والـ prompt لسه بيطبع المسار.`, sol: R`~~~powershell admin-prompt.ps1
# علامة الأدمن في الـ prompt: بتتحسب مرة واحدة لما البروفايل يتحمّل
$script:IsAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)

function prompt {
    if ($script:IsAdmin) {
        Write-Host '[ADMIN] ' -ForegroundColor Red -NoNewline
    }
    "PS $($executionContext.SessionState.Path.CurrentLocation)$('>' * ($nestedPromptLevel + 1)) "
}
~~~

**جرّبه في الجلسة الأول قبل ما تحطه في البروفايل:**

~~~powershell
. .\admin-prompt.ps1
"IsAdmin = $script:IsAdmin"
prompt
$script:IsAdmin = $true
prompt
~~~

~~~text الناتج (نافذة عادية · 7.7 و 5.1)
IsAdmin = False
PS C:\Users\student\lab\power>
[ADMIN] PS C:\Users\student\lab\power>
~~~

السطر التالت هو نفس الدالة بعد ما خليت [[$script:IsAdmin]] بـ [[$true]] بإيدي، عشان أشوف شكلها في نافذة أدمن من غير UAC. وكلمة [[[ADMIN]]] بتطلع بالأحمر على الشاشة.

**ليه مكتوب كده:**

- **[[IsAdmin]] بيتحسب مرة واحدة** لما البروفايل يتحمّل، مش في كل [[prompt]]: الـ prompt بيتنادى بعد كل أمر، والصلاحية مبتتغيّرش طول عمر النافذة (الـ token بيتحدد وهي بتفتح).
- **[[Write-Host -ForegroundColor Red -NoNewline]]** بيكتب الكلمة بلون ومن غير سطر جديد، والـ [[prompt]] بيكمّل بعدها على نفس السطر. شغال في 5.1 و 7 من غير escape codes.
- **[[prompt]] لازم يرجّع نص**: السطر الأخير هو اللي PowerShell بيعرضه. [[$executionContext.SessionState.Path.CurrentLocation]] المسار الحالي، و [[('>' * ($nestedPromptLevel + 1))]] بيزوّد [[>]] لو انت جوه nested prompt (زي الـ debugger)، زي الـ prompt الأصلي.

**التركيب في البروفايل (من الـ docs، عشان ميعدّلش بروفايلي الحقيقي):**

~~~powershell
if (-not (Test-Path $PROFILE)) { New-Item -ItemType File $PROFILE -Force | Out-Null }
Get-Content .\admin-prompt.ps1 | Add-Content $PROFILE
~~~

وافتح نافذة عادية (مفيش علامة) ونافذة بـ [[Start-Process pwsh -Verb RunAs]] (فيها [[[ADMIN]]]). كل نسخة PowerShell ليها [[$PROFILE]] لوحدها، فلو عايزها في 5.1 كمان كرّر السطر من [[powershell]].` },
        { lvl: 'صغير', t: R`صياد الغلطات الإملائية`, what: R`خد أي سكربت قديم كتبته، وحط في أوله [[Set-StrictMode -Version Latest]] (درس ٥)، وشغّله، وصلّح كل error بيطلع واحدة واحدة.`, done: R`السكربت بيشتغل للآخر من غير ولا error والـ strict mode شغال، وكاتب في تعليق فوق كل تصليح الغلطة اللي اتمسكت كانت إيه.`, sol: R`**السكربت القديم** (بيعد ملفات اللوج في كل فولدر):

~~~powershell old-report.ps1
# سكربت قديم: بيعد ملفات اللوج في كل فولدر ويطبع تقرير
param([string]$Root = '.')
$settings = @{ Pattern = '*.log'; Title = 'تقرير اللوجات' }
$folders = Get-ChildItem $Root -Directory
$total = 0
foreach ($f in $folders) {
    $logs = Get-ChildItem $f.FullName -Filter $settings.Pattern
    $total += $logs.Count
    "{0}: {1}" -f $f.Name, $logs.Count
}
"$($settings.Titel): المجموع $totl"
~~~

الـ lab: [[logs\web]] فيه ٣ ملفات، و [[logs\db]] فيه ملف واحد، و [[logs\mail]] فاضي.

~~~text الناتج من غير strict mode (7.7 و 5.1)
db: 1
mail: 0
web: 3
: المجموع
~~~

السطر الأخير غلط (مفيش عنوان ولا مجموع)، ومفيش ولا error يقولك ليه.

**أول درس قبل ما تبدأ:** [[Set-StrictMode]] يتحط **بعد** [[param()]]، مش قبله. جرّبت أحطه في أول سطر:

~~~text الناتج (7.7)
The term 'param' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

[[param()]] لازم يبقى أول حاجة في الملف (بعد التعليقات و [[#Requires]])، وإلا PowerShell بيفتكره أمر اسمه [[param]].

**شغّلته بـ strict mode وصلّحت غلطة غلطة** (كل تشغيل بيقف عند أول واحدة):

~~~text الناتج (7.7 و 5.1)
--- (١) أول تشغيل
ERR: The property 'Count' cannot be found on this object. Verify that the property exists.
--- (٢) بعد تصليح @( )
db: 1
mail: 0
web: 3
ERR: The property 'Titel' cannot be found on this object. Verify that the property exists.
--- (٣) بعد تصليح Titel
db: 1
mail: 0
web: 3
ERR: The variable '$totl' cannot be retrieved because it has not been set.
--- (٤) النسخة النهاية
db: 1
mail: 0
web: 3
تقرير اللوجات: المجموع 4
~~~

~~~powershell report.ps1
param([string]$Root = '.')
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$settings = @{ Pattern = '*.log'; Title = 'تقرير اللوجات' }
$folders = Get-ChildItem $Root -Directory
$total = 0
foreach ($f in $folders) {
    # (١) اتمسك: The property 'Count' cannot be found on this object
    #     فولدر فيه ملف لوج واحد بيرجّع object مش array، فلفّيته في @( )
    $logs = @(Get-ChildItem $f.FullName -Filter $settings.Pattern)
    $total += $logs.Count
    "{0}: {1}" -f $f.Name, $logs.Count
}
# (٢) اتمسك: The property 'Titel' cannot be found → الاسم الصح Title
# (٣) اتمسك: The variable '$totl' cannot be retrieved → الاسم الصح $total
"$($settings.Title): المجموع $total"
~~~

**التلات غلطات اللي اتمسكت:**

1. **[[.Count]] على object واحد:** أول فولدر بالترتيب ([[db]]) فيه ملف واحد، فـ [[Get-ChildItem]] رجّع [[FileInfo]] مش array. من غير strict mode كان بيعدّي (PowerShell بيدّي [[.Count]] لأي حاجة)، ومعاه بيقع. الحل [[@( )]].
2. **[[$settings.Titel]]:** مفتاح غلط في hashtable بالنقطة = [[$null]] ساكت، ومع strict mode بيقع.
3. **[[$totl]]:** متغير مااتعرّفش = [[$null]] ساكت.

لاحظ إن الأرقام كانت صح من الأول، والغلطة كانت في سطر التقرير بس، وده بالظبط اللي بيعدّي من غير ما حد ياخد باله.` },
        { lvl: 'متوسط', t: R`باك أب بيتأكد من نفسه`, what: R`بعد ما تنسخ فولدر، قارن الأسامي والـ hash بين الأصل والنسخة بـ [[Compare-Object]] واطبع الناقص والمختلف بس. ولو فيه فرق، السكربت يخرج بكود ١ عشان المهمة المجدولة تبان فاشلة. من درس ٤.`, done: R`لو مسحت ملف من النسخة أو غيّرت حرف في ملف، السكربت بيطبع اسمه بالظبط و [[$LASTEXITCODE]] بيبقى ١. ولو النسخة سليمة بيطبع «سليم» ويخرج بـ ٠.`, sol: R`~~~powershell verify-backup.ps1
param(
    [Parameter(Mandatory)][string]$Source,
    [Parameter(Mandatory)][string]$Backup
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Get-Snapshot([string]$Root) {
    $root = (Resolve-Path $Root).Path.TrimEnd('\') + '\'
    @(Get-ChildItem $root -Recurse -File | ForEach-Object {
        [pscustomobject]@{
            Path = $_.FullName.Substring($root.Length)
            Hash = (Get-FileHash $_.FullName -Algorithm SHA256).Hash
        }
    })
}

$src = Get-Snapshot $Source
$bak = Get-Snapshot $Backup

$missing = @(Compare-Object $src $bak -Property Path | Where-Object SideIndicator -eq '<=' | ForEach-Object Path)
$common  = @($src | Where-Object { $_.Path -in $bak.Path })
$changed = @(Compare-Object $common ($bak | Where-Object { $_.Path -in $common.Path }) -Property Path, Hash |
             Where-Object SideIndicator -eq '<=' | ForEach-Object Path)

foreach ($p in $missing) { "ناقص من النسخة: $p" }
foreach ($p in $changed) { "مختلف عن الأصل: $p" }

if ($missing.Count + $changed.Count -gt 0) {
    "فيه مشاكل: ناقص $($missing.Count)، مختلف $($changed.Count) (من $($src.Count) ملف)"
    exit 1
}
"سليم: $($src.Count) ملف، الأسامي والـ hash متطابقين"
exit 0
~~~

**اتجرّب على فولدر [[proj]] (٤ ملفات في فولدرات فرعية) ونسخته [[proj-backup]]:**

~~~powershell
$v = '.\verify-backup.ps1'
Copy-Item .\proj .\proj-backup -Recurse
'--- (١) نسخة سليمة'
pwsh -NoProfile -File $v -Source .\proj -Backup .\proj-backup; "exit=$LASTEXITCODE"
'--- (٢) مسحت ملف من النسخة'
Remove-Item .\proj-backup\src\util.js
pwsh -NoProfile -File $v -Source .\proj -Backup .\proj-backup; "exit=$LASTEXITCODE"
'--- (٣) رجّعته، وغيّرت حرف واحد في ملف تاني (نفس الحجم)'
Copy-Item .\proj\src\util.js .\proj-backup\src\util.js
Set-Content .\proj-backup\docs\notes.txt 'nutes'
"الحجم: الأصل $((Get-Item .\proj\docs\notes.txt).Length) والنسخة $((Get-Item .\proj-backup\docs\notes.txt).Length)"
pwsh -NoProfile -File $v -Source .\proj -Backup .\proj-backup; "exit=$LASTEXITCODE"
~~~

(في 5.1 نفس السطور بـ [[powershell]] بدل [[pwsh]].)

~~~text الناتج (7.7 و 5.1)
--- (١) نسخة سليمة
سليم: 4 ملف، الأسامي والـ hash متطابقين
exit=0
--- (٢) مسحت ملف من النسخة
ناقص من النسخة: src\util.js
فيه مشاكل: ناقص 1، مختلف 0 (من 4 ملف)
exit=1
--- (٣) رجّعته، وغيّرت حرف واحد في ملف تاني (نفس الحجم)
الحجم: الأصل 7 والنسخة 7
مختلف عن الأصل: docs\notes.txt
فيه مشاكل: ناقص 0، مختلف 1 (من 4 ملف)
exit=1
~~~

**ليه بيشتغل:**

- **[[Get-Snapshot]]** بيرجّع لكل ملف مساره **بالنسبة للفولدر** ([[src\util.js]]) والـ hash بتاعه. المسار النسبي هو اللي بيخلي [[proj\src\util.js]] و [[proj-backup\src\util.js]] «نفس الملف». و [[Substring]] بدل [[[IO.Path]::GetRelativePath]] لأن الأخير مش موجود في 5.1.
- **الناقص:** [[Compare-Object -Property Path]] وناخد [[<=]] (في الأصل بس).
- **المختلف:** بنقارن الملفات الموجودة في الناحيتين بس على [[Path, Hash]]. لو قارنّا الكل، الملف الناقص كان هيتعد مرتين (ناقص ومختلف).
- **الحالة (٣)** هي اللي المقارنة بالحجم كانت هتفوّتها: [[notes]] و [[nutes]] نفس الطول (٧ بايت)، والـ hash مسكها.
- **[[exit 1]]** لما فيه أي مشكلة، فلو السكربت شغّال كمهمة مجدولة، [[Get-ScheduledTaskInfo]] هيبيّن [[LastTaskResult]] = [[1]].` },
        { lvl: 'متوسط', t: R`لقطة قبل وبعد`, what: R`سكربت [[snapshot.ps1]] بيحفظ البرامج المتسطّبة والخدمات ومتغير [[PATH]] في CSV، وسكربت تاني بيقارن أي لقطتين ويقولك التسطيب الأخير غيّر إيه. من درس ٤ (وانتبه لفخ الـ CSV و [[$null]] اللي في الدرس).`, done: R`تاخد لقطة، وتزوّد فولدر لـ [[PATH]] بتاع الجلسة أو تشغّل خدمة، وتاخد لقطة تانية: المقارنة بتطلّع التغيير ده بس، ومفيش ولا فرق وهمي من [[$null]] و [['']].`, sol: R`~~~powershell snapshot.ps1
param([Parameter(Mandatory)][string]$OutFile)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$keys = 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
        'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*'

$apps = Get-ItemProperty $keys -ErrorAction SilentlyContinue |
    Where-Object { $_.PSObject.Properties['DisplayName'] -and $_.DisplayName } |
    ForEach-Object {
        $ver = if ($_.PSObject.Properties['DisplayVersion']) { "$($_.DisplayVersion)" } else { '' }
        [pscustomobject]@{ Kind = 'app'; Name = "$($_.DisplayName)"; Value = $ver }
    }
$services = Get-Service | ForEach-Object {
    [pscustomobject]@{ Kind = 'service'; Name = $_.Name; Value = "$($_.Status)" }
}
$path = $env:Path -split ';' | Where-Object { $_ } | ForEach-Object {
    [pscustomobject]@{ Kind = 'path'; Name = $_; Value = '' }
}

$all = @($apps) + @($services) + @($path) | Sort-Object Kind, Name, Value -Unique
$all | Export-Csv $OutFile -Encoding utf8
"اتحفظ: $(@($apps).Count) برنامج، $(@($services).Count) خدمة، $(@($path).Count) مسار في PATH → $OutFile"
~~~

~~~powershell compare-snapshot.ps1
param([Parameter(Mandatory)][string]$Before, [Parameter(Mandatory)][string]$After)
Set-StrictMode -Version Latest
$a = @(Import-Csv $Before)
$b = @(Import-Csv $After)
$d = @(Compare-Object $a $b -Property Kind, Name, Value)
if ($d.Count -eq 0) { 'مفيش ولا فرق'; exit 0 }
$d | Sort-Object Kind, Name | ForEach-Object {
    $what = if ($_.SideIndicator -eq '=>') { 'جديد' } else { 'اتشال' }
    [pscustomobject]@{ Kind = $_.Kind; Change = $what; Name = $_.Name; Value = $_.Value }
} | Format-Table -AutoSize
exit 1
~~~

**اتجرّب:**

~~~powershell
.\snapshot.ps1 -OutFile .\snap1.csv
.\snapshot.ps1 -OutFile .\snap2.csv
.\compare-snapshot.ps1 .\snap1.csv .\snap2.csv; "exit=$LASTEXITCODE"
$env:Path += ';C:\tools\lab-new'
.\snapshot.ps1 -OutFile .\snap3.csv
.\compare-snapshot.ps1 .\snap1.csv .\snap3.csv; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
اتحفظ: 282 برنامج، 313 خدمة، 38 مسار في PATH → .\snap1.csv
اتحفظ: 282 برنامج، 313 خدمة، 38 مسار في PATH → .\snap2.csv
مفيش ولا فرق
exit=0
اتحفظ: 282 برنامج، 313 خدمة، 39 مسار في PATH → .\snap3.csv
Kind Change Name             Value
---- ------ ----             -----
path جديد   C:\tools\lab-new
exit=1
~~~

في 5.1 نفس النتيجة (والـ PATH فيه مسار أقل، لأن كل نسخة بتزوّد مسارها). أرقامك هتختلف حسب جهازك.

**ليه مفيش فروق وهمية:**

- **[[DisplayVersion]] الناقص بيتحوّل لـ [['']] قبل الحفظ** ([[if ($_.PSObject.Properties['DisplayVersion'])]])، وكل القيم بتتحوّل لنص بـ [["$(...)"]]. والمقارنة دايمًا CSV قدام CSV ([[Import-Csv]] للاتنين)، فـ [[$null]] و [['']] مش بيتقابلوا أبدًا.
- جرّبت الفخ نفسه على نفس البيانات: برامج [[DisplayVersion]] بتاعها [[$null]]: [[1]]، وفروق live قدام CSV: [[2]] (البرنامج ده طلع مرتين، [[<=]] و [[=>]])، وفروق CSV قدام CSV: [[0]].
- **[[PSObject.Properties['DisplayVersion']]]** بدل [[$_.DisplayVersion]] لأن strict mode بيقع على property مش موجودة، وفيه مفاتيح في الريجستري مالهاش القيمة دي خالص.
- **[[Sort-Object ... -Unique]]** لأن نفس البرنامج ممكن يبقى متسجّل في مكانين.

**الخدمات:** المقارنة بتشمل [[Status]]، فلو خدمة اشتغلت أو وقفت بين اللقطتين هتطلع سطرين ([[اتشال]] بالحالة القديمة و [[جديد]] بالجديدة). مجرّبتش أشغّل خدمة لأن ده بيغيّر الجهاز.

**ملحوظة من التشغيل:** كنت كاتب [[Export-Csv -NoTypeInformation]]، و 7.7 طلّع [[WARNING: Parameter 'NoTypeInformation' is obsolete...]]. في 7 ده الافتراضي أصلًا، وفي 5.1 من غيره أول سطر في الملف بيبقى [[#TYPE ...]] و [[Import-Csv]] بيتجاهله. فشلته.` },
        { lvl: 'كبير', t: R`سكربت صيانة بيرفع نفسه`, what: R`سكربت [[fix-net.ps1]] أوله [[Set-StrictMode -Version Latest]] و [[$ErrorActionPreference = 'Stop']]، وبعدهم فحص الأدمن اللي بيفتح نفسه تاني بـ [[-Verb RunAs]] (درس ١)، وبعدها أوامر محتاجة أدمن زي [[ipconfig /flushdns]] و [[netstat -abno]]، وكل خطوة بتتكتب في لوج بالوقت. من دروس ١ و ٥.`, done: R`من نافذة عادية بيطلب UAC مرة واحدة ويكمّل في نافذة الأدمن. لو رفضت UAC بيطبع رسالة مفهومة ويخرج بكود غير صفر. واللوج فيه سطر لكل خطوة، واتشغّل مرتين ورا بعض من غير مشاكل.`, sol: R`~~~powershell fix-net.ps1
[CmdletBinding()]
param(
    [switch]$DryRun,
    [string]$LogFile
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
# في 5.1: سكربت فيه [CmdletBinding()] واتشغّل بـ -File، $PSScriptRoot بيبقى فاضي جوه param()، فبنحسبه هنا
if (-not $LogFile) { $LogFile = Join-Path $PSScriptRoot 'fix-net.log' }

function Write-Log([string]$Message) {
    $line = '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $Message
    Add-Content -Path $LogFile -Value $line -Encoding utf8
    $line
}

function Test-Admin {
    ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
        [Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Invoke-Step([string]$Name, [scriptblock]$Action) {
    if ($DryRun) { Write-Log "DRY  $Name"; return }
    Write-Log "RUN  $Name"
    & $Action
    if ($LASTEXITCODE -ne 0) { throw "$Name خرج بكود $LASTEXITCODE" }
    Write-Log "OK   $Name"
}

Write-Log "start (DryRun=$DryRun, admin=$(Test-Admin))"

if (-not $DryRun -and -not (Test-Admin)) {
    $exe = (Get-Process -Id $PID).Path
    $argLine = "-NoProfile -NoExit -File ""$PSCommandPath"" -LogFile ""$LogFile"""
    try {
        Start-Process $exe -Verb RunAs -ArgumentList $argLine -ErrorAction Stop
        Write-Log 'اتفتحت نسخة أدمن، والنسخة دي هتقفل'
        exit 0
    } catch {
        Write-Log "UAC اترفض أو فشل: $($_.Exception.Message)"
        Write-Warning 'السكربت محتاج أدمن. شغّله تاني ووافق على سؤال UAC.'
        exit 2
    }
}

try {
    $global:LASTEXITCODE = 0
    Invoke-Step 'ipconfig /flushdns' { ipconfig /flushdns | Out-Null }
    Invoke-Step 'netstat -abno → netstat.txt' { netstat -abno | Set-Content (Join-Path $PSScriptRoot 'netstat.txt') }
    Write-Log 'done'
    exit 0
} catch {
    Write-Log "FAIL $($_.Exception.Message)"
    exit 1
}
~~~

**اتجرّب إزاي:** أوامر الأدمن نفسها (تفريغ كاش الـ DNS و [[netstat -abno]] بأسامي البرامج) بتغيّر الجهاز أو محتاجة UAC، فـ:

- [[-DryRun]] بيعدّي على الخطوات ويكتبها في اللوج من غير ما ينفّذها، ومش محتاج أدمن. ده اللي اتشغّل مرتين.
- الرفع والرفض اتجرّبوا بـ [[Start-Process]] متغطّي بدالة (مرة بتطبع، ومرة بترمي نفس exception الرفض).

~~~powershell
pwsh -NoProfile -File .\tool\fix-net.ps1 -DryRun | Out-Null; "exit=$LASTEXITCODE"
pwsh -NoProfile -File .\tool\fix-net.ps1 -DryRun | Out-Null; "exit=$LASTEXITCODE"
Get-Content .\tool\fix-net.log
~~~

~~~text الناتج (7.7 و 5.1 · الوقت اتشال من أول كل سطر)
exit=0
exit=0
YYYY-MM-DD HH:MM:SS start (DryRun=True, admin=False)
YYYY-MM-DD HH:MM:SS DRY  ipconfig /flushdns
YYYY-MM-DD HH:MM:SS DRY  netstat -abno → netstat.txt
YYYY-MM-DD HH:MM:SS done
YYYY-MM-DD HH:MM:SS start (DryRun=True, admin=False)
YYYY-MM-DD HH:MM:SS DRY  ipconfig /flushdns
YYYY-MM-DD HH:MM:SS DRY  netstat -abno → netstat.txt
YYYY-MM-DD HH:MM:SS done
~~~

~~~powershell
function Start-Process { param($FilePath, $Verb, $ArgumentList, $ErrorAction) "  → Start-Process -Verb $Verb -ArgumentList $ArgumentList" }
& .\tool\fix-net.ps1; "exit=$LASTEXITCODE"
~~~

~~~text الناتج · من نافذة عادية ووافقت (7.7)
2026-12-23 23:50:04 start (DryRun=False, admin=False)
  → Start-Process -Verb RunAs -ArgumentList -NoProfile -NoExit -File "C:\Users\student\lab\power\tool\fix-net.ps1" -LogFile "C:\Users\student\lab\power\tool\fix-net.log"
2026-12-23 23:50:04 اتفتحت نسخة أدمن، والنسخة دي هتقفل
exit=0
~~~

~~~powershell
function Start-Process { param($FilePath, $Verb, $ArgumentList, $ErrorAction)
    $w = [ComponentModel.Win32Exception]::new(1223)
    throw [InvalidOperationException]::new("This command cannot be run due to the error: $($w.Message)", $w)
}
& .\tool\fix-net.ps1 3>&1 | ForEach-Object { if ($_ -is [System.Management.Automation.WarningRecord]) { "WARNING: $_" } else { $_ } }; "exit=$LASTEXITCODE"
Remove-Item Function:\Start-Process
~~~

~~~text الناتج · من نافذة عادية ورفضت UAC (7.7)
2026-12-23 23:50:04 start (DryRun=False, admin=False)
2026-12-23 23:50:04 UAC اترفض أو فشل: This command cannot be run due to the error: The operation was canceled by the user.
WARNING: السكربت محتاج أدمن. شغّله تاني ووافق على سؤال UAC.
exit=2
~~~

**ليه مكتوب كده:**

- **[[Set-StrictMode]] و [[Stop]] أول حاجة بعد [[param()]]** عشان أي غلطة إملا أو أمر فاشل يوقّف السكربت ويتسجّل في اللوج، مش يكمّل.
- **[[-LogFile]] بيتبعت للنسخة الأدمن:** النافذة الأدمن بتفتح في [[C:\Windows\System32]]، فلازم مسار كامل عشان الاتنين يكتبوا في نفس اللوج.
- **كود الخروج بيفرّق الحالات:** [[0]] اتفتحت نسخة أدمن (أو خلص)، و [[2]] UAC اترفض، و [[1]] خطوة فشلت. فاللي بيشغّله يعرف إيه اللي حصل من غير ما يقرا اللوج.
- **[[Invoke-Step]]** بيكتب [[RUN]] قبل الخطوة و [[OK]] بعدها، ويفحص [[$LASTEXITCODE]] لأن [[ipconfig]] و [[netstat]] برامج خارجية و [[Stop]] مبيمسكش فشلهم.
- **[[Add-Content]]** بيزوّد على اللوج، فالتشغيل التاني كمّل تحت الأول من غير ما يمسحه.

**غلطة لقيتها وانا بجرّب:** كان الـ default مكتوب [[[string]$LogFile = (Join-Path $PSScriptRoot 'fix-net.log')]]. في 5.1 مع [[-File]] وقع بـ [[Cannot bind argument to parameter 'Path' because it is an empty string.]]. جرّبت سكربت من سطرين: [[$PSScriptRoot]] جوه [[param()]] بيبقى فاضي في 5.1 **لما السكربت فيه [[[CmdletBinding()]]] ويتشغّل بـ [[-File]]** (بـ [[&]] أو من غير [[CmdletBinding]] بيشتغل، وفي 7 بيشتغل في الحالات كلها). الحل: الـ default فاضي، والحساب بعد [[param()]] زي ما في الكود.

**مسار التنفيذ نفسه (RUN و OK و FAIL) اتجرّب على نسخة تجربة:** بوابة الأدمن بترجّع [[True]]، والخطوتين بدالهم [[cmd /c exit 0]] و [[cmd /c exit 3]]، من غير ما يتغيّر أي سطر تاني:

~~~powershell
$src = Get-Content .\tool\fix-net.ps1 -Raw
$ok = $src.Replace('function Test-Admin {', "function Test-Admin { return $__bt$true$__btr$__btn").
    Replace("Invoke-Step 'ipconfig /flushdns' { ipconfig /flushdns | Out-Null }", "Invoke-Step 'step-ok (cmd /c exit 0)' { cmd /c exit 0 }").
    Replace("Invoke-Step 'netstat -abno → netstat.txt' { netstat -abno | Set-Content (Join-Path $__bt$PSScriptRoot 'netstat.txt') }", "Invoke-Step 'step-fail (cmd /c exit 3)' { cmd /c exit 3 }")
Set-Content .\tool\fix-net-test.ps1 $ok -Encoding utf8
pwsh -NoProfile -File .\tool\fix-net-test.ps1; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (7.7 و 5.1 · الوقت اتشال)
YYYY-MM-DD HH:MM:SS start (DryRun=False, admin=True)
YYYY-MM-DD HH:MM:SS RUN  step-ok (cmd /c exit 0)
YYYY-MM-DD HH:MM:SS OK   step-ok (cmd /c exit 0)
YYYY-MM-DD HH:MM:SS RUN  step-fail (cmd /c exit 3)
YYYY-MM-DD HH:MM:SS FAIL step-fail (cmd /c exit 3) خرج بكود 3
exit=1
~~~

[[Invoke-Step]] شاف [[$LASTEXITCODE]] = [[3]] ورمى، والـ [[catch]] كتب [[FAIL]] وخرج بـ [[1]]، والخطوة اللي بعدها (لو كانت موجودة) مااتنفّذتش.

**اللي من الـ docs بس:** ناتج الأوامر الحقيقية في نافذة الأدمن: [[ipconfig /flushdns]] بيطبع [[Successfully flushed the DNS Resolver Cache.]]، و [[netstat.txt]] بيبقى فيه اسم البرنامج تحت كل اتصال.` },
        { lvl: 'فكرة', t: R`عدّة جهازك انت`, what: R`اختار ٣ حاجات بتعملها بإيدك كل أسبوع على جهازك (تنضيف، باك أب، فحص شبكة، تحديث برامج...) وحوّلهم لموديول واحد فيه أمر لكل حاجة، بيرفع نفسه أدمن لو محتاج، وبياخد أي سر من برا الكود، وبيشتغل بالتوازي لما ينفع، و strict mode شغال. انت اللي بتقرر الأوامر.`, done: R`الموديول بيتحمّل بـ [[Import-Module]]، وكل أمر خطير فيه [[-WhatIf]]، وفيه README بيشرح كل أمر بمثال حقيقي.`, ext: R`زوّد [[Get-Help]] لكل دالة، واعمله مهمة مجدولة، وخلّيه يبعتلك تقرير. وبعد كده انشره على PowerShell Gallery لو حابب.`, sol: R`ده مثال لعدّة بـ ٣ أوامر، عشان تشوف الهيكل. أوامرك انت هتبقى غير دي.

~~~powershell MyKit\MyKit.psm1
Set-StrictMode -Version Latest

function Test-KitAdmin {
    ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
        [Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Clear-KitTemp {
    [CmdletBinding(SupportsShouldProcess)]
    param([string]$Path = $env:TEMP, [int]$OlderThanDays = 7)
    $limit = (Get-Date).AddDays(-$OlderThanDays)
    $old = @(Get-ChildItem $Path -File -Recurse -ErrorAction SilentlyContinue | Where-Object LastWriteTime -lt $limit)
    foreach ($f in $old) {
        if ($PSCmdlet.ShouldProcess($f.FullName, 'Remove old temp file')) { Remove-Item $f.FullName -Force }
    }
    [pscustomobject]@{ Found = $old.Count; Path = $Path }
}

function Get-KitToken {
    param([string]$Name = 'KIT_TOKEN', [string]$CredFile = (Join-Path $HOME '.secrets\kit.xml'))
    $v = [Environment]::GetEnvironmentVariable($Name)
    if (-not [string]::IsNullOrWhiteSpace($v)) { return $v }
    if (Test-Path $CredFile) { return (Import-Clixml $CredFile).GetNetworkCredential().Password }
    throw "مفيش $Name في البيئة ولا ملف $CredFile"
}

function Test-KitPort {
    param([Parameter(Mandatory)][int[]]$Port, [string]$Target = '127.0.0.1', [int]$TimeoutMs = 1000)
    $check = {
        param($t, $p, $ms)
        $c = [Net.Sockets.TcpClient]::new()
        try { $ok = $c.ConnectAsync($t, $p).Wait($ms) } catch { $ok = $false } finally { $c.Dispose() }
        [pscustomobject]@{ Port = $p; Open = $ok }
    }
    if ($PSVersionTable.PSVersion.Major -ge 7) {
        $src = $check.ToString()
        $Port | ForEach-Object -Parallel {
            & ([scriptblock]::Create($using:src)) $using:Target $_ $using:TimeoutMs
        } -ThrottleLimit 20 | Sort-Object Port
    } else {
        foreach ($p in $Port) { & $check $Target $p $TimeoutMs }
    }
}

Export-ModuleMember -Function Test-KitAdmin, Clear-KitTemp, Get-KitToken, Test-KitPort
~~~

~~~powershell MyKit\MyKit.psd1
@{
    RootModule        = 'MyKit.psm1'
    ModuleVersion     = '0.1.0'
    GUID              = '6f1d2c3a-0b7e-4c55-9a51-2d8f4e7b1c90'
    Author            = 'student'
    PowerShellVersion = '5.1'
    FunctionsToExport = 'Test-KitAdmin', 'Clear-KitTemp', 'Get-KitToken', 'Test-KitPort'
}
~~~

**اتجرّب:**

الـ lab: فولدر [[junk]] فيه ملفين تاريخهم من ٣٠ يوم وملف جديد، وبورت [[8090]] فاتحه بـ [[TcpListener]].

~~~powershell
Import-Module .\MyKit\MyKit.psd1 -Force
(Get-Command -Module MyKit).Name -join ', '
'--- Test-KitAdmin'
Test-KitAdmin
'--- Clear-KitTemp -WhatIf'
Clear-KitTemp -Path .\junk -WhatIf | Format-List | Out-String | ForEach-Object Trim
"لسه موجودين: $((Get-ChildItem .\junk).Count)"
'--- Get-KitToken'
try { Get-KitToken -CredFile .\none.xml } catch { $_.Exception.Message }
$env:KIT_TOKEN = 'kit-demo-123'
"طول التوكن: $((Get-KitToken).Length)"
Remove-Item Env:KIT_TOKEN
'--- Test-KitPort'
$l = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 8090); $l.Start()
$t = Measure-Command { $r = Test-KitPort -Port 8090, 47011, 47012, 47013 }
$r | Format-Table -AutoSize | Out-String | ForEach-Object Trim
'الوقت: {0:N1}s' -f $t.TotalSeconds
$l.Stop()
~~~

~~~text الناتج (PowerShell 7.7)
Clear-KitTemp, Get-KitToken, Test-KitAdmin, Test-KitPort
--- Test-KitAdmin
False
--- Clear-KitTemp -WhatIf
What if: Performing the operation "Remove old temp file" on target "C:\Users\student\lab\power\junk\old1.tmp".
What if: Performing the operation "Remove old temp file" on target "C:\Users\student\lab\power\junk\old2.tmp".
Found : 2
Path  : .\junk
لسه موجودين: 3
--- Get-KitToken
مفيش KIT_TOKEN في البيئة ولا ملف .\none.xml
طول التوكن: 12
--- Test-KitPort
Port  Open
 ----  ----
 8090  True
47011 False
47012 False
47013 False
الوقت: 1.1s
~~~

(المسافة قبل [[----]] و [[8090]] من [[Trim()]]: شال المسافات من أول النص كله بس، فأول سطر بس اتأثر.)

الفحص أخد [[1.1]] ثانية في 7.7 (بالتوازي) و [[3.1]] في 5.1 (ورا بعض: ٣ بورتات مقفولة × ثانية). وكل الباقي نفس الناتج في الاتنين، والملفات التلاتة لسه موجودة بعد [[-WhatIf]].

**إزاي الموديول بيحقق الشروط:**

- **strict mode** في أول الـ [[.psm1]]، فبيأثر على دوال الموديول بس مش على الترمنال بتاعك.
- **[[-WhatIf]]** جاي ببلاش من [[[CmdletBinding(SupportsShouldProcess)]]] و [[$PSCmdlet.ShouldProcess]]: كل أمر بيمسح لازم يعدّي من السؤال ده.
- **السر من برا:** [[Get-KitToken]] بيدوّر في البيئة وبعدين في Clixml، ومبيطبعش القيمة.
- **التوازي لما ينفع:** [[Test-KitPort]] بيستخدم [[-Parallel]] في 7 وبيرجع لـ [[foreach]] عادي في 5.1. الـ scriptblock بيتبعت كنص ويتعمل تاني جوه كل runspace بـ [[[scriptblock]::Create]]، لأن scriptblock مربوط بالـ runspace اللي اتعمل فيه.
- **الأدمن:** [[Test-KitAdmin]] تستخدمه أوامرك اللي محتاجة صلاحية: لو [[False]] يا ترفع بـ [[Start-Process -Verb RunAs]] (المشروع اللي فات) يا ترفض برسالة.

**README.md** (جنب الموديول):

~~~text README.md
# MyKit
Import-Module .\MyKit\MyKit.psd1

Clear-KitTemp [-Path] [-OlderThanDays 7] [-WhatIf]
  بيمسح ملفات TEMP اللي أقدم من ٧ أيام. ابدأ دايمًا بـ -WhatIf.
Get-KitToken [-Name KIT_TOKEN] [-CredFile ~\.secrets\kit.xml]
  بيرجّع التوكن من البيئة أو من ملف Clixml، ويقع برسالة لو مش موجود.
Test-KitPort -Port 80,443 [-Target host] [-TimeoutMs 1000]
  بيفحص بورتات TCP (بالتوازي في PowerShell 7).
Test-KitAdmin
  True لو النافذة مرفوعة كأدمن.
~~~` },
        { lvl: 'كبير', t: R`فاحص سيرفرات بالتوازي`, what: R`ملف [[hosts.txt]] فيه اسم وبورت في كل سطر، وسكربت بيفحصهم كلهم بـ [[ForEach-Object -Parallel]] و [[-ThrottleLimit 20]] ويطلّع جدول متترتب. والتوكن بتاع الإشعار جاي من [[Import-Clixml]] على جهازك ومن [[$env:]] في الـ CI. من دروس ٢ و ٣ و ٥.`, done: R`٢٠ سطر بيخلصوا في وقت قريب من أبطأ واحد مش مجموعهم. السطر الغلط (من غير بورت) بيتطبع كتحذير ومبيوقّفش الباقي. والتوكن مش مكتوب في أي ملف جوه المشروع، و [[git grep]] على اسمه مبيلاقيش حاجة.`, sol: R`~~~text hosts.txt
# اسم:بورت في كل سطر
127.0.0.1:7001
127.0.0.1:7002
127.0.0.1:7003
localhost:7004
127.0.0.1:7005
127.0.0.1:7006
127.0.0.1:7007
127.0.0.1:7008
127.0.0.1:7009
127.0.0.1:7010
127.0.0.1:7011
127.0.0.1:7012
127.0.0.1:7013
127.0.0.1:7014
127.0.0.1:7015
127.0.0.1:7016
api.lab.invalid:443
127.0.0.1:7018
127.0.0.1-no-port
127.0.0.1:7020
~~~

~~~powershell check-hosts.ps1
#Requires -Version 7.0
param(
    [string]$HostsFile = (Join-Path $PSScriptRoot 'hosts.txt'),
    [int]$TimeoutMs = 1500,
    [string]$CredFile = (Join-Path $HOME '.secrets\notify.xml')
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Get-NotifyToken {
    if (-not [string]::IsNullOrWhiteSpace($env:NOTIFY_TOKEN)) { return $env:NOTIFY_TOKEN }
    if (Test-Path $CredFile) { return (Import-Clixml $CredFile).GetNetworkCredential().Password }
    return $null
}

$targets = foreach ($line in Get-Content $HostsFile) {
    $line = $line.Trim()
    if (-not $line -or $line.StartsWith('#')) { continue }
    if ($line -notmatch '^(?<h>[^:\s]+):(?<p>\d{1,5})$') { Write-Warning "سطر مش مفهوم واتساب: '$line'"; continue }
    [pscustomobject]@{ Host = $Matches.h; Port = [int]$Matches.p }
}

$results = $targets | ForEach-Object -Parallel {
    $sw = [Diagnostics.Stopwatch]::StartNew()
    $c = [Net.Sockets.TcpClient]::new()
    $err = ''
    try { $ok = $c.ConnectAsync($_.Host, $_.Port).Wait($using:TimeoutMs) }
    catch { $ok = $false; $err = $_.Exception.InnerException.Message }
    finally { $c.Dispose() }
    [pscustomobject]@{ Host = $_.Host; Port = $_.Port; Open = $ok; Ms = $sw.ElapsedMilliseconds; Error = $err }
} -ThrottleLimit 20

$results | Sort-Object Host, Port | Format-Table Host, Port, Open, Error -AutoSize | Out-String -Width 120 | ForEach-Object Trim
$down = @($results | Where-Object { -not $_.Open })
"أبطأ فحص: $(($results | Measure-Object Ms -Maximum).Maximum) ms، مقفول: $($down.Count) من $(@($results).Count)"

$token = Get-NotifyToken
if ($down.Count -and $token) { "الإشعار جاهز (توكن طوله $($token.Length))، ومش هيتبعت في التجربة" }
elseif ($down.Count) { 'مفيش توكن إشعار: اطبع بس' }
~~~

**اتجرّب:** فتحت ٣ بورتات بـ [[TcpListener]] ([[7001]] و [[7004]] و [[7010]])، والتوكن في Clixml برا فولدر المشروع:

~~~powershell
[pscredential]::new('notify', (ConvertTo-SecureString 'ntf-LAB-TOKEN-55' -AsPlainText -Force)) | Export-Clixml .\outside\notify.xml
$t = Measure-Command { $out = & .\checker\check-hosts.ps1 -CredFile .\outside\notify.xml 3>&1 | ForEach-Object { if ($_ -is [System.Management.Automation.WarningRecord]) { "WARNING: $_" } else { $_ } } }
$out
'الوقت الكلي: {0:N1}s (لو ورا بعض كان هيبقى حوالي {1}s)' -f $t.TotalSeconds, (17 * 1.5)
~~~

([[3>&1]] بيحوّل التحذيرات للناتج العادي عشان تتلم في [[$out]] جوه [[Measure-Command]]، و [[17 * 1.5]] = ١٧ هدف مقفول × الـ timeout.)

~~~text الناتج (PowerShell 7.7)
WARNING: سطر مش مفهوم واتساب: '127.0.0.1-no-port'
Host            Port  Open Error
----            ----  ---- -----
127.0.0.1       7001  True
127.0.0.1       7002 False
127.0.0.1       7003 False
127.0.0.1       7005 False
127.0.0.1       7006 False
127.0.0.1       7007 False
127.0.0.1       7008 False
127.0.0.1       7009 False
127.0.0.1       7010  True
127.0.0.1       7011 False
127.0.0.1       7012 False
127.0.0.1       7013 False
127.0.0.1       7014 False
127.0.0.1       7015 False
127.0.0.1       7016 False
127.0.0.1       7018 False
127.0.0.1       7020 False
api.lab.invalid  443 False One or more errors occurred. (No such host is known.)
localhost       7004 False
أبطأ فحص: 1521 ms، مقفول: 17 من 19
الإشعار جاهز (توكن طوله 16)، ومش هيتبعت في التجربة
الوقت الكلي: 2.1s (لو ورا بعض كان هيبقى حوالي 25.5s)
~~~

**التوكن مش في المشروع:**

~~~powershell
cd .\checker
git init -q; git add .; git commit -qm 'checker'
git grep -n 'ntf-LAB-TOKEN-55'; "git grep exit=$LASTEXITCODE"
~~~

~~~text الناتج
git grep exit=1
~~~

[[git grep]] رجّع [[1]] (ملقاش حاجة). والسطر الوحيد اللي فيه [[NOTIFY_TOKEN]] هو اسم المتغير في [[check-hosts.ps1]]:11، مش قيمته.

**ليه بيشتغل:**

- **السطر الغلط:** الـ regex [[^(?<h>[^:\s]+):(?<p>\d{1,5})$]] بيطلب اسم ثم [[:]] ثم رقم. السطر اللي مش ماشي عليه بيطبع [[Write-Warning]] و [[continue]] للي بعده، فالباقي اتفحص عادي.
- **الوقت:** ١٩ هدف و [[-ThrottleLimit 20]] = كلهم مع بعض، فالوقت الكلي [[2.1]] ثانية قريب من أبطأ واحد ([[1521]] ms = الـ timeout) مش مجموعهم.
- **[[$using:TimeoutMs]]** عشان الـ runspace يشوف الـ parameter، و [[Sort-Object Host, Port]] عشان الترتيب يبقى ثابت مهما مين خلص الأول.
- **[[api.lab.invalid]]:** النطاق [[.invalid]] محجوز إنه ميتحلّش أبدًا، فطلع [[No such host is known.]] في عمود [[Error]] بدل ما الفحص يقع.

**مفاجأة في الناتج: [[localhost:7004]] طلع [[False]]** رغم إن البورت مفتوح. الـ listener فاتح على [[127.0.0.1]] (IPv4) بس، و [[localhost]] على ويندوز بيتحل [[::1]] الأول (IPv6). قستها لوحدها: [[Wait(1500)]] رجّع [[False]] بعد [[1.53]] ثانية، و [[Wait(5000)]] رجّع [[True]] بعد [[2.05]] ثانية. يعني [[::1]] اترفض بعد حوالي ثانيتين (إعادة محاولة TCP على ويندوز)، وبعدها جرّب [[127.0.0.1]] ونجح، بس الـ timeout كان خلص. **الدرس:** في ملف الهوستات اكتب [[127.0.0.1]] لو السيرفر IPv4 بس، أو خلي الـ timeout أكبر من ثانيتين.

**في الـ CI:** حط [[NOTIFY_TOKEN]] في secrets بتاعة الـ CI وهو هيوصل للسكربت كمتغير بيئة، و [[Get-NotifyToken]] بياخده قبل ملف Clixml. والسكربت عليه [[#Requires -Version 7.0]] لأن [[-Parallel]] مش في 5.1.` },
      ],
      n: R`خمس أوامر مالهاش غنى عنها في أي سكربت جد: الأدمن من الترمنال، والأسرار برا الملف، والتوازي، والمقارنة، والـ strict mode. كله اتجرّب في PowerShell 7.7 و Windows PowerShell 5.1 على ويندوز ١١، وأي حاجة مينفعش تتجرّب (سؤال UAC، و [[Get-Credential]]، وتسجيل vault) مكتوب إنها من الـ docs`,
      items: [
        {
          cmd: "Start-Process -Verb RunAs",
          pre: ["ps/Start-Process", "ps/IsInRole (Admin check)", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: Start-Process", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/start-process" },
            { t: "Microsoft Learn: about_Requires", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_requires" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: Sudo for Windows", url: "https://learn.microsoft.com/en-us/windows/sudo/" },
            { t: "Microsoft Learn: How User Account Control works", url: "https://learn.microsoft.com/en-us/windows/security/application-security/application-control/user-account-control/how-it-works" },
          ],
          title: "ادخل أدمن من الترمنال",
          learn: R`تعرف النافذة دي أدمن ولا لأ، وتفتح نافذة أدمن أو تشغّل أمر واحد كأدمن من غير ما تقفل الترمنال، وتعرف [[sudo]] بتاع ويندوز 11 وسكربت بيرفع نفسه.`,
          out: R`مش هتحتاج كليك يمين «Run as administrator» تاني، وسكربتاتك هتطلب الصلاحية لوحدها أو ترفض تشتغل برسالة واضحة.`,
          use: {
            work: R`أمر قال «Access is denied» أو «requires elevation» وانت في نص شغلك: سطر واحد بيفتح لك نافذة أدمن جنب اللي انت فيها، والنافذة القديمة بتفضل زي ما هي بالـ history بتاعها.`,
            net: R`[[netstat -b]] (مين البرنامج اللي فاتح البورت) وتعديل الفايروول والـ DNS والـ IP كلهم محتاجين أدمن.`,
            cs: R`الصلاحية جزء من البروسيس من أول ما بيتولد (access token)، ومينفعش تتزوّد بعدين. ده نفس السبب اللي بيخلي [[sudo]] في لينكس يشغّل بروسيس جديد مش بيرفع الشيل اللي انت فيه.`,
          },
          desc: R`النافذة اللي انت فاتحها **مش هتبقى أدمن أبدًا**، حتى لو حسابك أدمن. الحل إنك تفتح بروسيس **جديد** كأدمن من نفس الترمنال: [[Start-Process pwsh -Verb RunAs]] (ويندوز هيسألك سؤال UAC)، أو [[sudo]] المدمج في ويندوز 11 بعد ما تفعّله.

الأول اعرف انت فين: [[whoami /groups]] بيطبع مستوى النافذة، [[Medium Mandatory Level]] يعني عادي و [[High Mandatory Level]] يعني أدمن. وفي سكربت، [[IsInRole(...Administrator)]] بيرجّع [[True]] أو [[False]].

[[Start-Process]] بيشغّل برنامج، و [[-Verb RunAs]] معناها «شغّله بالأمر اللي في قايمة الكليك يمين: Run as administrator». ينفع مع [[pwsh]] (PowerShell 7) و [[powershell]] (5.1) و [[wt]] (Windows Terminal كله) و [[cmd]]. ولو عايز أمر واحد بس، ابعته في [[-ArgumentList]] مع [[-NoExit]] عشان النافذة متقفلش قبل ما تقرا الناتج.

ومن CMD مفيش [[Start-Process]]، فبتنادي PowerShell يعملها: [[powershell -c "Start-Process cmd -Verb RunAs"]].

و [[sudo]] في ويندوز 11 (24H2 وأحدث) مقفول من الأول. على الجهاز ده [[sudo -h]] طبع «Sudo is disabled on this machine». بيتفعّل من Settings، وبعدها [[sudo <أمر>]] بيشغّل الأمر ده بس كأدمن (برضه بعد سؤال UAC).

وفي السكربتات: يا إما السكربت يفحص نفسه ولو مش أدمن يفتح نفسه تاني بـ [[-Verb RunAs]] و [[-File "$PSCommandPath"]] ويقفل، يا إما أول سطر فيه [[#Requires -RunAsAdministrator]] فيرفض يشتغل أصلًا برسالة واضحة.`,
          example: R`# Windows (PowerShell):
whoami /groups | Select-String 'Mandatory Level'
$me = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
$me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
Start-Process pwsh -Verb RunAs
Start-Process powershell -Verb RunAs
Start-Process wt -Verb RunAs
Start-Process pwsh -Verb RunAs -ArgumentList '-NoExit', '-Command', 'netstat -abno'
sudo -h
# Windows (CMD):
powershell -c "Start-Process cmd -Verb RunAs"`,
          lines: [
            R`[[whoami /groups]] بيطبع كل الجروبات اللي في الـ token بتاع النافذة دي، ومن ضمنهم سطر «مستوى الثقة» (integrity level). و [[Select-String 'Mandatory Level']] بيفلتر السطر ده بس من وسط حوالي ١٥ سطر. لو طلع [[Medium]] النافذة عادية، ولو [[High]] النافذة أدمن. متكتبش [[Mandatory]] بس، لأن الكلمة دي موجودة في كل سطر تقريبًا ([[Mandatory group]]).`,
            R`[[WindowsIdentity]::GetCurrent()]] بيجيب هوية الحساب اللي شغّال بيه البروسيس ده، و [[WindowsPrincipal]::new(...)]] بيلفّها في object تقدر تسأله «انت عضو في جروب كذا؟». [[$me]] اسم اخترناه، و [[::]] معناها «method تبع الـ class نفسه» مش تبع object.`,
            R`[[IsInRole(...Administrator)]] بيرجّع [[True]] بس لو النافذة **مرفوعة فعلًا** (elevated)، مش لو حسابك أدمن وخلاص. ده اللي بتحطه في [[if]] جوه سكربت، لأن ناتج [[whoami]] نص لازم تدوّر فيه، وده [[True]] أو [[False]] جاهز.`,
            R`[[Start-Process]] بيشغّل برنامج جديد في نافذة لوحده، و [[pwsh]] هو PowerShell 7، و [[-Verb RunAs]] بتطلب من ويندوز يشغّله كأدمن، فيطلع سؤال UAC «Do you want to allow this app...». لو وافقت تفتح نافذة جديدة أدمن، والنافذة اللي انت فيها تفضل زي ما هي (مش أدمن).`,
            R`نفس الكلام بس لـ Windows PowerShell 5.1 ([[powershell.exe]] الأزرق). استخدمه لو السكربت أو الموديول اللي هتشغّله مكتوب لـ 5.1 بس (زي موديولات قديمة بتاعة Active Directory أو Exchange).`,
            R`[[wt]] هو Windows Terminal. لما تفتحه أدمن، **كل التابات** اللي هتفتحها جواه أدمن (PowerShell و CMD و WSL)، وده أريح لو هتشتغل شوية كأدمن. ولو [[wt]] مش متسطّب الأمر هيقول إنه مش لاقي الملف.`,
            R`أمر واحد بس كأدمن: [[-ArgumentList]] هي الكلام اللي بيتبعت لـ [[pwsh]] الجديد. [[-NoExit]] بتخلي النافذة تفضل مفتوحة بعد الأمر عشان تقرا الناتج (من غيرها بتفتح وتقفل في ثانية)، و [[-Command 'netstat -abno']] الأمر نفسه. [[netstat -b]] بيطلّع اسم البرنامج اللي فاتح كل بورت، ومن غير أدمن بيرد «The requested operation requires elevation».`,
            R`[[sudo]] بتاع ويندوز 11 (برنامج حقيقي في [[C:\Windows\System32\sudo.exe]])، و [[-h]] بيطبع المساعدة. على الجهاز ده رد بـ «Sudo is disabled on this machine» لأنه مقفول من المصنع. بعد التفعيل من Settings، [[sudo netstat -abno]] بيشغّل الأمر ده كأدمن بعد سؤال UAC.`,
            R`من CMD: [[Start-Process]] مش أمر CMD، فبنشغّل [[powershell]] و [[-c]] (اختصار [[-Command]]) يشغّل الأمر اللي بين علامات التنصيص، وهو بيفتح [[cmd]] جديد كأدمن. علامات التنصيص الدبل لازم، عشان CMD يبعت الجملة كلها لـ PowerShell حتة واحدة.`,
          ],
          try: R`افتح PowerShell عادي واكتب [[whoami /groups | Select-String 'Mandatory Level']] واتأكد إنه [[Medium]]. بعدها [[Start-Process pwsh -Verb RunAs]] ووافق على UAC، وفي النافذة الجديدة اكتب نفس الأمر: المفروض [[High]]. وجرّب [[sudo -h]] تشوف sudo عندك مفعّل ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** من نافذة عادية افتح نافذة أدمن بأمر واحد، وفي الاتنين شغّل [[whoami /groups | Select-String 'Mandatory Level']].`, done: R`القديمة بتقول Medium والجديدة High، والقديمة لسه مفتوحة زي ما هي.`, sol: R`**في النافذة العادية:**

~~~powershell
whoami /groups | Select-String 'Mandatory Level'
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس السطر)
Mandatory Label\Medium Mandatory Level    Label    S-1-16-8192
~~~

**افتح نافذة أدمن وشغّل نفس الفحص جواها في أمر واحد:**

~~~powershell
Start-Process pwsh -Verb RunAs -ArgumentList '-NoExit', '-Command', "whoami /groups | Select-String 'Mandatory Level'"
~~~

- [[-NoExit]] بيخلي النافذة الجديدة مفتوحة بعد الأمر، فتقرا الناتج.
- الأمر كله بين [["..."]] لأن جواه [['Mandatory Level']] بعلامات تنصيص مفردة.

**اتجرّب إزاي:** سؤال UAC بيوقّف أي جلسة تجربة، فغطّيت [[Start-Process]] بدالة بنفس الاسم بتطبع اللي اتبعتلها بس، وشغّلت السطر ده بالظبط:

~~~text الناتج (7.7 و 5.1)
FilePath: pwsh
Verb: RunAs
Args: -NoExit | -Command | whoami /groups | Select-String 'Mandatory Level'
~~~

(الـ [[|]] هنا من الدالة: بتفصل بين عناصر الـ array، يعني اتبعتوا تلات قيم.)

**في النافذة الأدمن (من الـ docs، لأن UAC مينفعش يتجرّب هنا):** بعد ما توافق، النافذة الجديدة عنوانها بيبدأ بـ [[Administrator:]] وبتطبع:

~~~text من الـ docs
Mandatory Label\High Mandatory Level      Label    S-1-16-12288
~~~

**ليه القديمة فضلت Medium:** الـ token بيتحط في البروسيس وهو بيتولد. [[Start-Process -Verb RunAs]] عمل بروسيس **جديد** بالـ token الكامل، والنافذة القديمة فضلت بالـ token بتاعها وبالـ history والمتغيرات بتوعها.` },
            { lvl: 'تطبيق', t: R`**ابني:** سكربت [[check-admin.ps1]] بيطبع «أدمن» أو «مش أدمن» ويخرج بكود ٠ أو ١ حسب [[IsInRole]].`, done: R`من نافذة عادية [[& .\check-admin.ps1; $LASTEXITCODE]] بيطبع ١، ومن نافذة أدمن بيطبع ٠.`, sol: R`~~~powershell check-admin.ps1
$me = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
if ($me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    'أدمن'
    exit 0
}
'مش أدمن'
exit 1
~~~

~~~powershell
& .\check-admin.ps1; $LASTEXITCODE
pwsh -NoProfile -File .\check-admin.ps1; "من بروسيس تاني: $LASTEXITCODE"
~~~

~~~text الناتج (نافذة عادية · 7.7 و 5.1)
مش أدمن
1
مش أدمن
من بروسيس تاني: 1
~~~

**ليه بيشتغل:**

- [[IsInRole(...Administrator)]] بيرجّع [[True]] بس لو الـ token **مرفوع**، مش لو حسابك أدمن. عشان كده طلع [[False]] رغم إن الحساب أدمن.
- [[exit 0]] و [[exit 1]] بيحطوا كود الخروج. لما تشغّل السكربت بـ [[&]] جوه نفس الجلسة، الكود بيتحط في [[$LASTEXITCODE]]. ولما يشتغل كبروسيس لوحده ([[pwsh -File]])، الكود بيرجع للي شغّله (مهمة مجدولة، أو CI، أو سكربت تاني).
- **الكود قبل الكلمة:** السكربتات التانية بتقرا الكود مش النص، فالنص للبني آدم والكود للآلة.

**من نافذة أدمن (من الـ docs):** نفس الأمرين بيطبعوا [[أدمن]] و [[0]]، لأن [[IsInRole]] بيرجّع [[True]].` },
            { lvl: 'تحدي', t: R`**مسألة:** سكربت بيرفع نفسه ويبعت للنسخة الأدمن نفس الـ arguments اللي اتبعتتله، حتى لو فيها مسافات.`, done: R`[[.\up.ps1 -Name 'my file']] بيوصل للنافذة الأدمن والاسم كامل بالمسافة، ولو رفضت UAC بتطبع رسالة واضحة ومفيش نافذة اتفتحت.`, sol: R`~~~powershell up.ps1
param([string]$Name, [int]$Count = 1, [switch]$Force)
$me = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    $parts = foreach ($kv in $PSBoundParameters.GetEnumerator()) {
        if ($kv.Value -is [switch]) { if ($kv.Value) { "-$($kv.Key)" } }
        elseif ("$($kv.Value)".Contains('"')) { throw "القيمة بتاعة -$($kv.Key) فيها علامة تنصيص، ومش هتعدّي سليمة" }
        else { '-{0} "{1}"' -f $kv.Key, $kv.Value }
    }
    $argLine = "-NoProfile -NoExit -File ""$PSCommandPath"" " + ($parts -join ' ')
    try {
        Start-Process (Get-Process -Id $PID).Path -Verb RunAs -ArgumentList $argLine -ErrorAction Stop
    } catch {
        Write-Warning "مااترفعش، ومفيش نافذة اتفتحت: $($_.Exception.Message)"
        exit 1
    }
    exit 0
}
"أدمن: Name=[$Name] Count=$Count Force=$Force"
~~~

**ليه بيشتغل:**

- [[$PSBoundParameters]] فيه كل parameter اتبعت فعلًا ومعاه قيمته. بنلف عليه ونبني سطر الأوامر من جديد، فأي parameter تزوّده بعدين بيتبعت لوحده من غير ما تعدّل سطر الرفع.
- الـ switch بيتبعت اسمه بس ([[-Force]])، وأي قيمة تانية بتتبعت بين [[""]]: ده اللي بيخلي [[my file]] توصل كلمة واحدة.
- القيمة اللي فيها [["]] بنرفضها بوضوح بدل ما تتقطع في السكت.
- [[-ErrorAction Stop]] بيخلي رفض UAC يروح للـ [[catch]]، فبنطبع رسالة ونخرج بـ [[1]] من غير ما نكمّل.

**اتجرّب إزاي من غير UAC:** فولدر اسمه [[my tools]] (فيه مسافة)، و [[Start-Process]] متغطّي بدالة. في (١) الدالة بتطبع السطر وبعدين **بتشغّله بجد من غير أدمن**، بعد ما تبدّل مسار [[up.ps1]] بـ [[echo.ps1]] (نفس الـ param، وبيطبع اللي وصله). كده بنثبت إن السطر نفسه بيوصّل الاسم سليم. وفي (٢) الدالة بترمي نفس الـ exception اللي [[Start-Process]] بيرميه لما ترفض.

~~~powershell
.\up.ps1 -Name 'my file' -Count 3 -Force; "كود الخروج: $LASTEXITCODE"
~~~

~~~text الناتج (١) وافقت · 7.7 و 5.1
Verb: RunAs
Args: -NoProfile -NoExit -File "C:\Users\student\lab\power\my tools\up.ps1" -Name "my file" -Count "3" -Force
وصل للنسخة التانية: Name=[my file] Count=3 Force=True
كود الخروج: 0
~~~

~~~text الناتج (٢) رفضت UAC · 7.7
WARNING: مااترفعش، ومفيش نافذة اتفتحت: This command cannot be run due to the error: The operation was canceled by the user.
كود الخروج: 1
~~~

**نص رسالة الرفض جاي منين:** الجزء الأول اتشغّل فعلًا: [[Start-Process .\nope.exe]] (برنامج مش موجود) رجّع [[This command cannot be run due to the error: ...]]. والجزء التاني هو رسالة خطأ ويندوز رقم 1223 (ERROR_CANCELLED)، و [[[ComponentModel.Win32Exception]::new(1223).Message]] طبعها [[The operation was canceled by the user.]] في 7.7 (ومن غير النقطة في 5.1). إن ده الرقم اللي UAC بيرجّعه لما ترفض: من الـ docs.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** عايز النافذة الأدمن تطبع ناتجها في نفس النافذة: [[Start-Process pwsh -Verb RunAs -NoNewWindow]]. توقّع هيحصل إيه قبل ما يظهر سؤال UAC، وبعدين شغّله.`, done: R`مفيش سؤال UAC ظهر أصلًا: الأمر وقع بـ [[Parameter set cannot be resolved using the specified named parameters.]] في 7 و 5.1، لأن [[-Verb]] و [[-NoNewWindow]] (ومعاهم [[-RedirectStandardOutput]]) في parameter sets مختلفة. فالأدمن بيبقى نافذة لوحدها دايمًا، والناتج يرجعلك بملف.`, sol: R`**التوقع:** مفيش سؤال UAC هيظهر، لأن PowerShell بيربط الـ parameters **قبل** ما يشغّل أي حاجة.

~~~powershell
Start-Process pwsh -Verb RunAs -NoNewWindow
Start-Process pwsh -Verb RunAs -RedirectStandardOutput .\out.txt
~~~

~~~text الناتج (PowerShell 7.7)
Parameter set cannot be resolved using the specified named parameters. One or more parameters issued cannot be used together or an insufficient number of parameters were provided.
FullyQualifiedErrorId: AmbiguousParameterSet,Microsoft.PowerShell.Commands.StartProcessCommand
~~~

~~~text الناتج (Windows PowerShell 5.1)
Parameter set cannot be resolved using the specified named parameters.
~~~

والسطر التاني طلّع نفس الرسالة، و [[Test-Path .\out.txt]] رجّع [[False]]: ولا ملف اتعمل ولا بروسيس اتشغّل.

**ليه:** [[Start-Process]] عنده طريقتين يشغّل بيهم. [[-Verb]] بيستخدم الـ shell بتاع ويندوز (زي الكليك يمين)، وده بيفتح نافذة جديدة دايمًا ومبيقدرش يوصّل الناتج. و [[-NoNewWindow]] و [[-RedirectStandardOutput]] بيستخدموا التشغيل المباشر اللي بيقدر يشارك النافذة ويحوّل الناتج. كل طريقة في parameter set لوحدها، فلما تخلطهم PowerShell مش لاقي set فيها الاتنين.

**لو عايز الناتج:** خلي الأمر الأدمن يكتبه في ملف، واقراه انت من النافذة العادية:

~~~powershell
Start-Process pwsh -Verb RunAs -Wait -ArgumentList '-NoProfile', '-Command', "netstat -abno > $__bt"$PWD\netstat.txt$__bt""
Get-Content .\netstat.txt -TotalCount 5
~~~

- [[-Wait]] بيستنى النافذة الأدمن تخلص قبل ما تقرا الملف.
- [[$__bt"]] جوه [["..."]] علامة تنصيص حرفية، عشان المسار يوصل كامل حتى لو فيه مسافة.

**اتجرّب نفس السطر من غير [[-Verb RunAs]]** (و [[-WindowStyle Hidden]] بدلها عشان النافذة متظهرش):

~~~powershell
Start-Process pwsh -Wait -WindowStyle Hidden -ArgumentList '-NoProfile', '-Command', "netstat -abno > $__bt"$PWD\netstat.txt$__bt""
Get-Content .\netstat.txt -TotalCount 5
~~~

~~~text الناتج (7.7 و 5.1)
The requested operation requires elevation.
~~~

الملف اتعمل والرسالة اتكتبت جواه، يعني التوصيل بالملف شغال، والناقص الأدمن بس. مع [[-Verb RunAs]] والموافقة على UAC، [[netstat.txt]] بيبقى فيه الجدول وتحت كل اتصال اسم البرنامج (من الـ docs).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[RunAs]] مش كلمة سحرية في PowerShell، دي verb من ويندوز. اعرف الـ verbs المتاحة لبرنامج بـ [[(New-Object System.Diagnostics.ProcessStartInfo 'notepad.exe').Verbs]].`, done: R`اللستة [[open]] و [[runas]] و [[runasuser]] في 7 و 5.1، وفهمت إن [[-Verb]] بياخد واحدة منهم، ولو جرّبت نفس السطر على ملف [[.txt]] هتلاقي لستة تانية خالص حسب البرنامج المربوط بالامتداد (عندنا [[printto]] بس) ومفيهاش [[runas]].`, sol: R`~~~powershell
'--- notepad.exe'
(New-Object System.Diagnostics.ProcessStartInfo 'notepad.exe').Verbs
'--- ملف .txt'
Set-Content .\note.txt 'hi'
(New-Object System.Diagnostics.ProcessStartInfo (Resolve-Path .\note.txt).Path).Verbs
'--- ملف .ps1'
Set-Content .\x.ps1 '1'
(New-Object System.Diagnostics.ProcessStartInfo (Resolve-Path .\x.ps1).Path).Verbs -join ', '
~~~

~~~text الناتج (7.7 و 5.1 نفس اللستة)
--- notepad.exe
open
runas
runasuser
--- ملف .txt
printto
--- ملف .ps1
open
~~~

**إزاي تقراه:**

- [[ProcessStartInfo]] هو الـ object اللي [[Start-Process]] بيملاه من تحت. خاصية [[.Verbs]] بتسأل ويندوز: الملف ده عليه أنهي أوامر في الكليك يمين؟
- الـ **exe** عليه [[runas]] (شغّل كأدمن) و [[runasuser]] (شغّل بحساب تاني). فـ [[-Verb RunAs]] شغال مع أي برنامج.
- ملف [[.txt]] مش برنامج: الـ verbs بتاعته جاية من البرنامج المربوط بالامتداد. هنا طلع [[printto]] بس، ومفيش [[runas]]، فـ [[Start-Process .\note.txt -Verb RunAs]] مش هيلاقي الـ verb.
- و [[.ps1]] طلع [[open]] بس. عشان تشغّل سكربت كأدمن، شغّل **البرنامج** ([[pwsh]]) كأدمن وابعتله [[-File]].

**ملحوظة:** اللستة بتختلف من جهاز للتاني حسب البرامج المتسطّبة. لو عندك محرر نصوص تاني مربوط بـ [[.txt]] هتلاقي verbs تانية.` },
          ],
          deep: {
            why: R`أوامر كتير بتقول «Access is denied» من غير أدمن: الفايروول، والخدمات، وملف [[hosts]]، و [[netstat -b]]، وتسطيب برامج لكل اليوزرز. والطريقة اللي الناس بتعملها (تقفل الترمنال، تدوّر عليه، كليك يمين، Run as administrator، وترجع للفولدر) بتضيّع وقت وبتضيّع الـ history. سطر واحد بيفتح نافذة أدمن جنب اللي انت فيها، وسكربتك يقدر يعملها لوحده.`,
            how: R`لما بتدخل ويندوز بحساب أدمن، ويندوز بيعملك **token متقسّم** (UAC split token): نسخة «عادية» من غير صلاحيات الأدمن، ونسخة «كاملة». كل برنامج بتفتحه بياخد النسخة العادية، وده اللي بيبان في [[whoami /groups]]: جروب [[BUILTIN\Administrators]] جنبه [[Group used for deny only]]، يعني موجود بس متعطّل.

الـ token بيتحط في البروسيس **وهو بيتولد** ومفيش API بتغيّره لبروسيس شغال. عشان كده مفيش أمر يخلي النافذة اللي انت فيها أدمن. الحل الوحيد: بروسيس جديد ياخد النسخة الكاملة، وده اللي [[-Verb RunAs]] بتطلبه: ويندوز بيوقّف كل حاجة ويعرض سؤال UAC على شاشة آمنة (secure desktop) محدش يقدر يدوس عليها برمجيًا.

[[RunAs]] اسمه «verb»: أمر من أوامر الكليك يمين على الملف. [[[Diagnostics.ProcessStartInfo]::new('C:\Windows\System32\cmd.exe').Verbs]] طلّعت [[open]] و [[runas]] و [[runasuser]] على الجهاز ده. و [[sudo]] بتاع ويندوز بيستخدم نفس الآلية (UAC) من تحت، بس بيوصّل الناتج للنافذة اللي انت فيها لو اخترت الوضع «Inline».`,
            when: R`[[Start-Process -Verb RunAs]] لما تحتاج نافذة أدمن تشتغل فيها شوية، أو جوه سكربت بيرفع نفسه. [[sudo]] لأمر واحد بسرعة لو مفعّل عندك. [[#Requires -RunAsAdministrator]] لما السكربت ليك انت وعايزه يرفض بوضوح بدل ما يرفع نفسه. ومتشغّلش كل حاجة أدمن «عشان تريّح دماغك»: أي غلطة في نافذة أدمن بتعدّي من غير ما ويندوز يوقفها.`,
            mistakes: R`تفتكر إن حسابك أدمن يبقى النافذة أدمن (لأ: [[IsInRole]] هيرجّع [[False]]). أو تنسى [[-NoExit]] فالنافذة الأدمن تفتح وتقفل قبل ما تقرا حاجة. أو تبعت مسار فيه مسافة في [[-ArgumentList]] من غير علامات تنصيص فيتقطع. أو تفتكر النافذة الجديدة هتفتح في نفس الفولدر (غالبًا بتفتح في [[C:\Windows\System32]] حسب الـ docs). أو تكتب [[sudo Remove-Item ...]]: [[sudo]] بيشغّل برامج (exe) مش cmdlets.`
          },
          teach: R`## الفكرة: نافذة جديدة، مش النافذة دي

النافذة اللي انت فاتحها اتحدّدت صلاحيتها وهي بتفتح، ومفيش أمر يغيّرها. فكل الطرق هنا بتعمل حاجة واحدة: **بتشغّل بروسيس جديد كأدمن**، وويندوز بيسألك سؤال UAC قبلها. كل اللي تحت اتجرّب على ويندوز ١١ في PowerShell 7.7 و 5.1 من نافذة **عادية**، ما عدا فتح النافذة الأدمن نفسها (سؤال UAC بيوقّف الجلسة اللي بتجرّب)، ودي مكتوب عليها إنها من الـ docs.

---

## ١. انت أدمن دلوقتي؟

### بالعين: [[whoami /groups]]

~~~powershell
whoami /groups | Select-String 'Mandatory Level'
~~~

- [[whoami]] برنامج ويندوز ([[C:\Windows\System32\whoami.exe]]) بيقول انت مين، و [[/groups]] بيطبع كل الجروبات اللي في الـ token بتاع النافذة.
- [[|]] بيبعت الناتج لـ [[Select-String]]، وده بيسيب السطور اللي فيها [[Mandatory Level]] بس.

~~~text اتشغّل فعلًا · نافذة عادية · PowerShell 7.7 و 5.1 نفس الناتج
Mandatory Label\Medium Mandatory Level    Label    S-1-16-8192
~~~

المستويات اللي ممكن تشوفها:

| السطر | معناه |
|---|---|
| [[Medium Mandatory Level]] | نافذة عادية، حتى لو حسابك أدمن. ده اللي طلع هنا |
| [[High Mandatory Level]] | النافذة مرفوعة كأدمن (وافقت على UAC) |
| [[System Mandatory Level]] | شغّال كـ SYSTEM، زي الخدمات والمهام المجدولة اللي بتشتغل بالحساب ده |
| [[Low Mandatory Level]] | بروسيس محبوس أكتر من العادي، زي أجزاء من المتصفح |

والرقم في الآخر هو الـ SID بتاع المستوى: [[S-1-16-8192]] = Medium و [[S-1-16-12288]] = High (من الـ docs).

> **انتبه:** متفلترش على [[Mandatory]] لوحدها. جرّبتها وطلع ١٣ سطر، لأن كل جروب جنبه [[Mandatory group, Enabled by default]].

ودوّر على سطر جروب الأدمنز نفسه:

~~~powershell
whoami /groups | Select-String 'S-1-5-32-544'
~~~

~~~text اتشغّل فعلًا · نافذة عادية
BUILTIN\Administrators    Alias    S-1-5-32-544    Group used for deny only
~~~

[[Group used for deny only]] معناها: الحساب **أدمن**، بس الصلاحية دي متعطّلة في النافذة دي. ده الـ UAC split token اللي في «ازاي بيشتغل».

### في سكربت: [[IsInRole]]

~~~powershell
$me = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
$me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
~~~

فكّها من جوه لبرة:

1. [[[Security.Principal.WindowsIdentity]::GetCurrent()]] بيجيب الحساب اللي شغّال بيه البروسيس ده.
2. [[[Security.Principal.WindowsPrincipal]::new(...)]] بيعمل منه object تسأله عن الجروبات.
3. [[.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)]] بيسأل: الـ token ده فيه صلاحية الأدمن **شغالة**؟

~~~text اتشغّل فعلًا · نافذة عادية · 7.7 و 5.1
False
~~~

درس «IsInRole (Admin check)» في قسم «اليوزرز والصلاحيات» شارح السطرين دول بالتفصيل.

---

## ٢. ليه مفيش أمر يخلي النافذة دي أدمن؟

| اللي بتتخيله | اللي بيحصل فعلًا |
|---|---|
| «أكتب أمر والنافذة تبقى أدمن» | الـ token بيتحط في البروسيس وهو بيبدأ، ومفيش طريقة تزوّده بعدين |
| «حسابي أدمن، يبقى أنا أدمن» | ويندوز بيدّي كل برنامج النسخة العادية من الـ token، والكاملة بس للي توافق له في UAC |
| «[[sudo]] بيرفع الشيل اللي أنا فيه» | لا في لينكس ولا في ويندوز: [[sudo]] بيشغّل بروسيس **جديد** كأدمن والشيل بتاعك بيفضل زي ما هو |

فالنتيجة: افتح بروسيس جديد. والحاجات اللي عملتها في النافذة القديمة (متغيرات، [[cd]]، history) مش هتروح معاه.

---

## ٣. افتح نافذة أدمن: [[Start-Process -Verb RunAs]]

~~~powershell
Start-Process pwsh -Verb RunAs
~~~

| الحتة | معناها |
|---|---|
| [[Start-Process]] | بيشغّل برنامج كبروسيس جديد في نافذته، ومبيستناش يخلص (درس «Start-Process») |
| [[pwsh]] | البرنامج اللي هيتشغّل: PowerShell 7. بيتدوّر عليه في الـ PATH زي ما بتكتبه في الترمنال |
| [[-Verb RunAs]] | شغّله بالـ verb اللي اسمه RunAs، وده نفسه «Run as administrator» اللي في الكليك يمين |

الـ verbs المتاحة لأي برنامج بتتقري كده:

~~~powershell
[Diagnostics.ProcessStartInfo]::new('C:\Windows\System32\cmd.exe').Verbs
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
open
runas
runasuser
~~~

والبرامج اللي هتحتاجها (اتأكدت إنهم موجودين بـ [[Get-Command pwsh, powershell, wt, cmd]]):

| الأمر | بيفتح إيه أدمن |
|---|---|
| [[Start-Process pwsh -Verb RunAs]] | PowerShell 7، اللي بتستخدمه في الدروس |
| [[Start-Process powershell -Verb RunAs]] | Windows PowerShell 5.1، لموديولات قديمة مكتوبة ليه بس |
| [[Start-Process wt -Verb RunAs]] | Windows Terminal كله، وكل تاب جواه هيبقى أدمن |
| [[Start-Process cmd -Verb RunAs]] | CMD أدمن، لو هتشغّل [[.bat]] محتاج صلاحية |

**اللي بيحصل بعد الأمر (من الـ docs، لأن سؤال UAC مينفعش يتجرّب هنا):** الشاشة بتغمق وييجي سؤال «Do you want to allow this app to make changes to your device?». لو وافقت، نافذة جديدة بتفتح وعنوانها بيبدأ بـ [[Administrator:]]. ولو رفضت، [[Start-Process]] بيرمي error إن العملية اتلغت، والنافذة القديمة بتكمّل عادي.

> النافذة الأدمن غالبًا بتفتح في [[C:\Windows\System32]] مش في الفولدر اللي كنت فيه (من الـ docs). مع [[pwsh]] ابعتله الفولدر بنفسك: [[Start-Process pwsh -Verb RunAs -ArgumentList "-NoExit -WorkingDirectory ""$PWD"""]]. جرّبت [[pwsh -WorkingDirectory C:\Windows]] من غير أدمن وطبع [[C:\Windows]].

---

## ٤. أمر واحد بس كأدمن: [[-ArgumentList]]

~~~powershell
Start-Process pwsh -Verb RunAs -ArgumentList '-NoExit', '-Command', 'netstat -abno'
~~~

- [[-ArgumentList]] الكلام اللي هيتكتب بعد [[pwsh]] في النافذة الجديدة. القايمة [[ '-NoExit', '-Command', '...']] بتتلزق بمسافات، فبيبقى [[pwsh -NoExit -Command netstat -abno]].
- [[-NoExit]]: متقفلش بعد الأمر. من غيرها النافذة بتطبع وتقفل في نفس الثانية.
- [[netstat -abno]]: [[-a]] كل البورتات، و [[-b]] اسم البرنامج، و [[-n]] أرقام مش أسامي، و [[-o]] رقم البروسيس (PID).

ليه الأدمن مهم هنا؟ جرّبت [[netstat -b]] من نافذة عادية:

~~~text اتشغّل فعلًا · نافذة عادية
The requested operation requires elevation.
~~~

وكود الخروج كان [[1]].

### مسار فيه مسافة؟ علامات تنصيص بإيدك

[[-ArgumentList]] بيلزق القيم بمسافات **من غير** ما يحط علامات تنصيص. جرّبت ده من غير أدمن (نفس [[-ArgumentList]] بالظبط، من غير [[-Verb RunAs]]) على سكربت في فولدر اسمه [[my scripts]]:

~~~powershell
# غلط: المسار بيتقطع عند المسافة
Start-Process pwsh -Wait -ArgumentList '-NoProfile', '-File', $p, '-Name', 'nour dev'
# صح: نص واحد، و "" جوه النص = علامة تنصيص
Start-Process pwsh -Wait -ArgumentList "-NoProfile -File ""$p"" -Name ""nour dev"""
~~~

~~~text اتشغّل فعلًا · الأولى · PowerShell 7.7 (وبعدها صفحة Usage بتاعة pwsh)
The argument 'C:\Users\student\lab\power\my' is not recognized as the name of a script file. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text اتشغّل فعلًا · التانية · PowerShell 7.7 و 5.1 (اللي السكربت كتبه)
got Name=[nour dev] from [C:\Users\student\lab\power\my scripts\show.ps1]
~~~

المسار اتقطع عند المسافة، فـ pwsh دوّر على ملف اسمه [[my]].

---

## ٥. [[sudo]] بتاع ويندوز 11

ويندوز 11 (من 24H2) فيه [[sudo.exe]] حقيقي، بس **مقفول** لحد ما تفعّله:

~~~powershell
sudo -h
Get-Command sudo | Format-List Name, Source, Version
~~~

~~~text اتشغّل فعلًا · ويندوز ١١ · PowerShell 7.7
Sudo is disabled on this machine. To enable it, go to the Developer Settings page in the Settings app

Name    : sudo.exe
Source  : C:\WINDOWS\system32\sudo.exe
Version : 1.0.1.0
~~~

> **مفاجأة:** وهو مقفول، [[sudo -h]] رجّع [[$LASTEXITCODE]] = [[0]]. فسكربت بيفحص «sudo موجود؟» بكود الخروج هيفتكره شغّال.

**التفعيل (من الـ docs):** Settings ← System ← For developers، وشغّل «Enable sudo». (أو من نافذة أدمن: [[sudo config --enable normal]].) وفيه تلات أوضاع بتختار منهم:

| الوضع | اسمه في [[sudo config]] | بيعمل إيه |
|---|---|---|
| In a new window | [[forceNewWindow]] | الأمر بيتشغّل في نافذة أدمن جديدة لوحدها. ده الافتراضي والأأمن |
| Input closed | [[disableInput]] | الناتج بيظهر في نافذتك، بس الأمر مايقدرش يقرا منك كتابة |
| Inline | [[normal]] | زي sudo بتاع لينكس: الناتج والكتابة في نافذتك. الأقرب للي متعوّد عليه، والـ docs بتقول إنه الأقل أمان |

**الاستخدام (من الـ docs):**

~~~powershell
sudo netstat -abno
sudo pwsh -NoProfile -Command "Get-Service | Where-Object Status -eq 'Stopped'"
~~~

- كل مرة بيطلع سؤال UAC؛ مفيش «افتكر الباسورد ١٥ دقيقة» زي لينكس.
- [[sudo]] بيشغّل **برنامج**. [[Remove-Item]] و [[Get-Service]] cmdlets جوه PowerShell مش برامج، فابعتهم لـ [[pwsh -Command]] زي السطر التاني.

---

## ٦. سكربت بيرفع نفسه

لو هتبعت السكربت لحد مش هيعرف يفتح نافذة أدمن، خليه يعملها لوحده:

~~~powershell elevate.ps1
param([string]$Name = 'world')
$me = [Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent())
if (-not $me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    $exe = (Get-Process -Id $PID).Path
    Start-Process $exe -Verb RunAs -ArgumentList "-NoProfile -NoExit -File ""$PSCommandPath"" -Name ""$Name"""
    exit
}
"أدمن دلوقتي، والاسم: $Name"
~~~

| السطر | ليه موجود |
|---|---|
| [[param([string]$Name = 'world')]] | السكربت بياخد parameter، عشان نشوف إزاي بيتبعت للنسخة الأدمن |
| [[if (-not $me.IsInRole(...))]] | لو **مش** أدمن بس. لو أدمن بيعدّي على طول لآخر سطر |
| [[$exe = (Get-Process -Id $PID).Path]] | [[$PID]] رقم البروسيس الحالي، و [[.Path]] مسار البرنامج بتاعه. كده السكربت بيفتح نفسه بنفس النسخة اللي اتشغّل بيها (7 أو 5.1) |
| [[-File ""$PSCommandPath""]] | [[$PSCommandPath]] المسار الكامل للسكربت ده، بين علامات تنصيص عشان المسافات |
| [[-Name ""$Name""]] | الـ parameters لازم تتبعت بإيدك، النسخة الجديدة مش بتشوف حاجة من القديمة |
| [[exit]] | يقفل النسخة العادية. من غيره كانت هتكمّل وتفشل في الأوامر اللي محتاجة أدمن |

**اتجرّب إزاي من غير UAC:** عملت دالة اسمها [[Start-Process]] بتطبع اللي اتبعت لها بس (الدالة بتغطّي على الـ cmdlet اللي بنفس الاسم)، وشغّلت السكربت من نافذة عادية:

~~~text اتشغّل فعلًا · PowerShell 7.7
FilePath: C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe
Verb: RunAs
Args: -NoProfile -NoExit -File "C:\Users\student\lab\power\my scripts\elevate.ps1" -Name "nour dev"
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
FilePath: C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe
Verb: RunAs
Args: -NoProfile -NoExit -File "C:\Users\student\lab\power\my scripts\elevate.ps1" -Name "nour dev"
~~~

لاحظ إن [[$exe]] طلع [[pwsh.exe]] في 7 و [[powershell.exe]] في 5.1 لوحده، والمسار اللي فيه مسافة جه بين علامات تنصيص. والسكربت **لازم يبقى ملف**: لو لزقته في الترمنال [[$PSCommandPath]] بيبقى فاضي.

---

## ٧. ولا ترفع، ارفض: [[#Requires -RunAsAdministrator]]

~~~powershell req.ps1
#Requires -RunAsAdministrator
'لو شايف ده يبقى انت أدمن'
~~~

السطر ده شكله تعليق (بيبدأ بـ [[#]]) بس PowerShell بيقراه **قبل** ما يشغّل أي سطر في الملف:

~~~text اتشغّل فعلًا · نافذة عادية · PowerShell 7.7 (كود الخروج 1)
PermissionDenied: The script 'req.ps1' cannot be run because it contains a "#requires" statement for running as Administrator. The current PowerShell session is not running as Administrator. Start PowerShell by using the Run as Administrator option, and then try running the script again.
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (كود الخروج 1)
The script 'req.ps1' cannot be run because it contains a "#requires" statement for running as Administrator. The
current Windows PowerShell session is not running as Administrator. Start Windows PowerShell by  using the Run as
Administrator option, and then try running the script again.
    + CategoryInfo          : PermissionDenied: (req.ps1:String) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : ScriptRequiresElevation
~~~

ولا سطر من السكربت اشتغل، وده أحسن من سكربت يعمل نص الشغل ويقع في النص.

---

## ٨. من CMD

~~~cmd
powershell -c "Start-Process cmd -Verb RunAs"
~~~

CMD معندوش أمر يرفع الصلاحية ([[runas]] بتاع CMD بيشغّل بحساب **تاني** وبيسأل عن باسورده، مش بيرفع حسابك). فبنستلف [[Start-Process]] من PowerShell: [[-c]] = [[-Command]]، والجملة كلها بين [[""]] عشان توصل حتة واحدة.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أعرف أنا أدمن؟ (بالعين) | [[whoami /groups]] وبعدها [[Select-String 'Mandatory Level']]: Medium عادي و High أدمن |
| أعرف أنا أدمن؟ (في سكربت) | [[$me.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)]] |
| نافذة أدمن | [[Start-Process pwsh -Verb RunAs]] (أو [[powershell]] أو [[wt]] أو [[cmd]]) |
| أمر واحد كأدمن | [[-ArgumentList '-NoExit', '-Command', '...']] أو [[sudo <أمر>]] بعد التفعيل |
| سكربت يرفع نفسه | فحص ← [[Start-Process $exe -Verb RunAs -ArgumentList "-File ""$PSCommandPath"""]] ← [[exit]] |
| سكربت يرفض من غير أدمن | [[#Requires -RunAsAdministrator]] في أوله |

- النافذة اللي انت فيها **عمرها ما هتبقى أدمن**؛ كل الطرق بتفتح بروسيس جديد.
- حسابك أدمن ≠ النافذة أدمن.
- مسار فيه مسافة في [[-ArgumentList]] = علامات تنصيص بإيدك.
- [[sudo]] بيشغّل برامج مش cmdlets، ومقفول لحد ما تفعّله.`,
          sol: R`[[whoami /groups]] في النافذة العادية طلع [[Medium Mandatory Level]] و [[IsInRole]] طلع [[False]] (اتشغّلوا فعلًا في 7.7 و 5.1)، و [[sudo -h]] طبع «Sudo is disabled on this machine...» على الجهاز ده. أما فتح النافذة الأدمن نفسها و [[High Mandatory Level]] جواها وشكل سؤال UAC، فمن الـ docs، لأن سؤال UAC بيوقّف الجلسة اللي بتجرّب. وسكربت الرفع اتجرّب بدالة بتطبع اللي كان هيتشغّل بدل [[Start-Process]].`,
          solCode: R`# في النافذة العادية (اتشغّل فعلًا):
whoami /groups | Select-String 'Mandatory Level'
# Mandatory Label\Medium Mandatory Level    Label    S-1-16-8192

Start-Process pwsh -Verb RunAs
# ← سؤال UAC، وافق

# في النافذة الجديدة (من الـ docs):
whoami /groups | Select-String 'Mandatory Level'
# Mandatory Label\High Mandatory Level      Label    S-1-16-12288

sudo -h
# Sudo is disabled on this machine. To enable it, go to the Developer Settings page in the Settings app`
        },

        {
          cmd: "Get-Credential و الأسرار",
          pre: ["ps/$env:", "ps/Start-Transcript", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: Get-Credential", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/get-credential" },
            { t: "Microsoft Learn: ConvertTo-SecureString", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/convertto-securestring" },
            { t: "Microsoft Learn: ConvertFrom-SecureString", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.security/convertfrom-securestring" },
            { t: "Microsoft Learn: Export-Clixml", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-clixml" },
            { t: "Microsoft Learn: Import-Clixml", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-clixml" },
            { t: "Microsoft Learn: SecretManagement overview", url: "https://learn.microsoft.com/en-us/powershell/utility-modules/secretmanagement/overview" },
          ],
          title: "الباسورد برا ملف السكربت",
          learn: R`تطلب الباسورد بـ [[Get-Credential]]، وتعمل [[PSCredential]] من [[SecureString]]، وتحفظه متشفّر بـ [[Export-Clixml]]، وتاخد السر من متغير بيئة في الـ CI، وتعرف SecretManagement.`,
          out: R`سكربت تقدر تبعته أو ترفعه على GitHub من غير ما يبقى فيه ولا باسورد ولا توكن.`,
          use: {
            work: R`سكربت فيه [[$password = 'P@ss-123']] اتبعت لزميل، أو اترفع على repo، أو اتحفظ في لوج: الباسورد ده لازم يتغيّر في كل مكان. والأسهل إنه ميتكتبش أصلًا.`,
            net: R`الدخول على سيرفر بـ [[Invoke-Command -Credential]] أو [[Enter-PSSession]]، وتوكنز APIs في [[Invoke-RestMethod -Headers]]، كلهم محتاجين سر في وقت التشغيل.`,
            cs: R`DPAPI (Data Protection API) بيشفّر بمفتاح مشتق من باسورد حساب ويندوز بتاعك، فاللي بيفك هو نفس الحساب على نفس الجهاز بس. ده «التشفير المربوط بالهوية» بدل مفتاح محفوظ جنب البيانات.`,
          },
          desc: R`أي باسورد أو توكن مكتوب جوه [[.ps1]] بيتسرّب في الآخر: في git، أو في إيميل، أو في شاشة حد شايفها. الحل إنه ييجي من **برا** الملف في وقت التشغيل: من اليوزر بـ [[Get-Credential]]، أو من ملف متشفّر ليك انت بس بـ [[Export-Clixml]]، أو من متغير بيئة في الـ CI.

[[Get-Credential]] بيسأل اليوزر عن اسم وباسورد ويرجّع object من نوع [[PSCredential]]: فيه [[UserName]] نص عادي، و [[Password]] من نوع [[SecureString]] (نص متشفّر في الذاكرة ومبيتطبعش). وأغلب الأوامر اللي بتتصل بحاجة بتقبله في [[-Credential]].

[[Export-Clixml]] بيحفظ الـ object في ملف XML، والباسورد جواه بيتشفّر بـ **DPAPI**: مفتاح مربوط بحساب ويندوز بتاعك على الجهاز ده. [[Import-Clixml]] بيرجّعه زي ما كان، بس **لنفس اليوزر على نفس الجهاز**. يوزر تاني أو جهاز تاني بياخد error ومش بيشوف الباسورد.

وفي الـ CI (GitHub Actions مثلًا) مفيش حد يكتب ومفيش ملف DPAPI، فالسر بييجي من [[$env:DEPLOY_TOKEN]] اللي الـ CI بيحطه من الـ secrets بتاعته. والسكربت **يقع بدري** لو المتغير مش موجود، بدل ما يبعت طلب بتوكن فاضي.

ولو عندك أسرار كتير، موديول **SecretManagement** بيدّيك [[Set-Secret]] و [[Get-Secret]] فوق خزنة (vault) زي SecretStore. محتاج تسطيب، والدرس بيوريك تجرّبه من فولدر مؤقت من غير ما يلمس جهازك.`,
          example: R`$cred = Get-Credential -UserName 'nour' -Message 'باسورد سيرفر التجربة'
$cred | Export-Clixml -Path "$HOME\lab\power\cred.xml"
$back = Import-Clixml -Path "$HOME\lab\power\cred.xml"
$back.UserName
$back.GetNetworkCredential().Password.Length
if (-not $env:DEPLOY_TOKEN) { throw 'DEPLOY_TOKEN مش متظبط' }
$sec = ConvertTo-SecureString $env:DEPLOY_TOKEN -AsPlainText -Force
$ci  = [pscredential]::new('deploy-bot', $sec)`,
          lines: [
            R`[[Get-Credential]] بيسأل عن الباسورد ويرجّع [[PSCredential]] بنحطه في [[$cred]]. [[-UserName 'nour']] بيملا الاسم مسبقًا فاليوزر يكتب الباسورد بس، و [[-Message]] الجملة اللي بتظهر فوق السؤال عشان اليوزر يعرف الباسورد ده بتاع إيه. في 7 السؤال بيظهر في الترمنال نفسه، وفي 5.1 نافذة ويندوز صغيرة.`,
            R`[[|]] بيبعت الـ credential لـ [[Export-Clixml]] اللي بيحوّله لملف XML في [[-Path]]. الاسم بيتكتب عادي والباسورد بيتشفّر بـ DPAPI بمفتاح حسابك. الملف ده آمن تسيبه على جهازك، بس **متحطوش في git**: مش هيفيد حد تاني (مش هيعرف يفكه) وهيبان إن عندك ملف أسرار.`,
            R`[[Import-Clixml]] بيقرا الملف ويبني الـ [[PSCredential]] تاني بنفس النوع، والباسورد بيتفك وبيرجع [[SecureString]]. ده اللي بتحطه في أول السكربت بدل [[Get-Credential]]، فالسكربت يشتغل لوحده (مهمة مجدولة مثلًا) من غير ما يسأل حد.`,
            R`[[UserName]] نص عادي مش متشفّر، فبيتطبع على طول: طلع [[nour]]. اطبعه عشان تتأكد إنك فتحت الملف الصح، لكن الباسورد نفسه متطبعهوش.`,
            R`[[GetNetworkCredential()]] بيفك الـ [[SecureString]] لنص عادي في [[.Password]]، و [[.Length]] عدد حروفه (طلع [[8]]). بنطبع الطول بس كدليل إن الفك نجح من غير ما الباسورد يظهر على الشاشة أو في الـ transcript. استخدم [[.Password]] نفسه بس لما برنامج خارجي محتاج نص عادي.`,
            R`في الـ CI: [[$env:DEPLOY_TOKEN]] متغير بيئة الـ CI بيحطه من الـ secrets. [[-not]] بتقلب: لو المتغير مش موجود أو فاضي يبقى الشرط True، و [[throw]] بيوقّف السكربت برسالة واضحة. من غير السطر ده، السكربت كان هيبعت طلب بتوكن فاضي ويرجّع 401 مش مفهوم بعد دقايق.`,
            R`[[ConvertTo-SecureString]] بيحوّل النص لـ [[SecureString]]. [[-AsPlainText]] معناها «اللي جاي نص عادي»، و [[-Force]] معناها «أيوه أنا عارف إنه نص عادي» (من غيرها بيرفض لأن السر كان مكتوب واضح قبل كده). محتاجها لأن أوامر كتير بتقبل [[SecureString]] أو [[PSCredential]] بس.`,
            R`[[[pscredential]::new(اسم, باسورد)]] بيعمل [[PSCredential]] بإيدك من اسم و [[SecureString]] من غير أي سؤال. ده نفس النوع اللي [[Get-Credential]] بيرجّعه، فأي أمر بياخد [[-Credential $ci]]. والمسافة بعد [[$ci]] للمحاذاة بس.`,
          ],
          try: R`ابني credential بإيدك ([[ConvertTo-SecureString]] و [[[pscredential]::new]]) بدل [[Get-Credential]]، واحفظه بـ [[Export-Clixml]]، وافتح [[cred.xml]] بـ [[Get-Content]] وشوف الباسورد شكله إيه. بعدها [[Import-Clixml]] واطبع [[.UserName]] وطول الباسورد. وجرّب سطر [[DEPLOY_TOKEN]] مرة من غير المتغير ومرة بعد [[$env:DEPLOY_TOKEN = 'demo']].`,
          practice: [
            { lvl: 'سريع', t: R`احفظ credential تجريبي بـ [[Export-Clixml]] وافتح الملف بـ [[Get-Content]].`, done: R`الباسورد مش مكتوب في الملف (مكانه سطر hex طويل)، و [[(Import-Clixml f.xml).GetNetworkCredential().Password]] بيرجّع الباسورد الأصلي.`, sol: R`~~~powershell
$sec = ConvertTo-SecureString 'Demo-Pass-7' -AsPlainText -Force
[pscredential]::new('nour', $sec) | Export-Clixml .\f.xml
Get-Content .\f.xml | Select-String 'UserName|Password' | ForEach-Object { $_.Line.Trim() -replace '(>[0-9a-f]{40})[0-9a-f]+', '$1…' }
"الباسورد مكتوب في الملف؟ $([bool](Select-String -Path .\f.xml -Pattern 'Demo-Pass-7' -SimpleMatch))"
(Import-Clixml .\f.xml).GetNetworkCredential().Password
~~~

(الـ [[-replace]] في السطر التالت بيقص الـ hex بعد ٤٠ حرف عشان يتقري بس.)

~~~text الناتج (7.7 و 5.1 · الـ hex اتقص)
<S N="UserName">nour</S>
<SS N="Password">01000000d08c9ddf0115d1118c7a00c04fc297eb…</SS>
الباسورد مكتوب في الملف؟ False
Demo-Pass-7
~~~

**ليه بيشتغل:**

- [[ConvertTo-SecureString ... -AsPlainText -Force]] بيعمل [[SecureString]] من نص، عشان نبني credential من غير سؤال [[Get-Credential]] (بيستنى كتابة).
- [[Export-Clixml]] كتب الاسم واضح ([[<S>]]) والباسورد متشفّر بـ DPAPI ([[<SS>]]). أول الـ hex ثابت على أي جهاز: رقم نسخة DPAPI ورقم الـ provider.
- [[Select-String -SimpleMatch]] دوّر على الباسورد كنص عادي في الملف وملقاهوش، فده إثبات مش مجرد كلام.
- [[Import-Clixml]] رجّع الـ object بنوعه، و [[GetNetworkCredential().Password]] فكّه: [[Demo-Pass-7]]. الفك ده بيشتغل لنفس اليوزر على نفس الجهاز بس.

**اقرا الملف ده بإيدك مرة**، وبعدين امسحه: [[Remove-Item .\f.xml]].` },
            { lvl: 'تطبيق', t: R`سكربت بياخد التوكن من [[$env:DEPLOY_TOKEN]] لو موجود، ولو لأ من ملف Clixml، ولو الاتنين مش موجودين يقف برسالة.`, done: R`التلات حالات شغالة، والتوكن مش بيتطبع على الشاشة ولا في أي لوج.`, sol: R`~~~powershell get-token.ps1
param([string]$CredFile = (Join-Path $HOME '.secrets\deploy.xml'))
function Get-DeployToken {
    if (-not [string]::IsNullOrWhiteSpace($env:DEPLOY_TOKEN)) {
        return [pscustomobject]@{ From = 'env'; Token = $env:DEPLOY_TOKEN }
    }
    if (Test-Path $CredFile) {
        $c = Import-Clixml $CredFile
        return [pscustomobject]@{ From = 'clixml'; Token = $c.GetNetworkCredential().Password }
    }
    throw "مفيش توكن: حط DEPLOY_TOKEN في البيئة، أو اعمل الملف $CredFile بـ Export-Clixml"
}
$t = Get-DeployToken
"التوكن جه من: $($t.From)، طوله $($t.Token.Length)"
~~~

اتجرّب بالتلات حالات، والملف في فولدر [[secrets]] جوه الـ lab بدل [[$HOME\.secrets]]:

~~~powershell
$f = Join-Path (Get-Location) 'secrets\deploy.xml'
pwsh -NoProfile -File .\get-token.ps1 -CredFile $f; "exit=$LASTEXITCODE"
[pscredential]::new('deploy', (ConvertTo-SecureString 'tok-from-file-123' -AsPlainText -Force)) | Export-Clixml $f
pwsh -NoProfile -File .\get-token.ps1 -CredFile $f; "exit=$LASTEXITCODE"
$env:DEPLOY_TOKEN = 'tok-env-9'
pwsh -NoProfile -File .\get-token.ps1 -CredFile $f; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
Exception: C:\Users\student\lab\power\get-token.ps1:10
Line |
  10 |      throw "مفيش توكن: حط DEPLOY_TOKEN في البيئة، أو اعمل الملف $CredF …
     |      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | مفيش توكن: حط DEPLOY_TOKEN في البيئة، أو اعمل الملف
     | C:\Users\student\lab\power\secrets\deploy.xml بـ
     | Export-Clixml
exit=1
التوكن جه من: clixml، طوله 17
exit=0
التوكن جه من: env، طوله 9
exit=0
~~~

في 5.1 نفس السطور التلاتة، والـ error بالشكل القديم ([[At ...get-token.ps1:10 char:5]] وتحته [[CategoryInfo]]).

**ليه بيشتغل:**

- **الترتيب مقصود:** متغير البيئة الأول (الـ CI بيحطه، وانت تقدر تغيّره للجلسة دي بس)، وبعده الملف (جهازك)، وبعدهم [[throw]]. في الحالة التالتة الاتنين موجودين والـ env كسب.
- [[[string]::IsNullOrWhiteSpace]] بيعتبر المتغير الفاضي أو المسافات «مش موجود»، فمبيرجّعش توكن فاضي.
- **التوكن نفسه عمره ما اتطبع:** بنطبع مصدره وطوله بس. فلو السكربت شغّال جوه [[Start-Transcript]] أو لوج CI، السر مش هيبان.
- الرسالة بتقول للي بيشغّل يعمل إيه بالظبط، مش «error» وخلاص.

**عشان تعمل الملف الحقيقي مرة واحدة على جهازك:**

~~~powershell
New-Item -ItemType Directory "$HOME\.secrets" -Force | Out-Null
Get-Credential -UserName deploy -Message 'التوكن' | Export-Clixml "$HOME\.secrets\deploy.xml"
~~~

(السطر التاني بيستنى كتابة، فمن الـ docs.)` },
            { lvl: 'تحدي', t: R`اكتب سكربت فيه ٣ تسريبات: باسورد مكتوب في متغير، وفي [[Write-Host]]، وجوه [[Start-Transcript]]، وبعدين صلّحهم.`, done: R`بعد التصليح [[Select-String]] على السكربت والـ transcript مبيلاقيش الباسورد التجريبي خالص.`, sol: R`**النسخة اللي فيها التلات تسريبات:**

~~~powershell leaky.ps1
$password = 'Lab-Pass-42'
Start-Transcript -Path .\leaky.log | Out-Null
Write-Host "بدخل بالباسورد $password"
"connected as admin with $password"
Stop-Transcript | Out-Null
~~~

~~~powershell
pwsh -NoProfile -File .\leaky.ps1 | Out-Null
Select-String -Path .\leaky.ps1, .\leaky.log -Pattern 'Lab-Pass-42' -SimpleMatch | ForEach-Object { '{0}:{1}' -f $_.Filename, $_.LineNumber }
~~~

~~~text الناتج (7.7 · في 5.1 أرقام سطور اللوج 19 و 20)
leaky.ps1:1
leaky.log:20
leaky.log:21
~~~

السر ظهر في الملف نفسه (السطر ١)، وفي اللوج مرتين: مرة من [[Write-Host]] ومرة من الناتج العادي. والـ transcript بيسجّل الاتنين، حتى لو انت عملت [[| Out-Null]] على السكربت كله.

**التصليح:** السر في ملف [[Export-Clixml]] **برا فولدر المشروع**، ومحدش بيطبعه:

~~~powershell
[pscredential]::new('admin', (ConvertTo-SecureString 'Lab-Pass-42' -AsPlainText -Force)) | Export-Clixml .\outside\admin.xml
~~~

~~~powershell fixed.ps1
param([string]$CredFile)
$cred = Import-Clixml $CredFile
Start-Transcript -Path .\fixed.log | Out-Null
Write-Host "بدخل باسم $($cred.UserName)"
"connected as $($cred.UserName) (password length $($cred.GetNetworkCredential().Password.Length))"
Stop-Transcript | Out-Null
~~~

~~~powershell
pwsh -NoProfile -File .\fixed.ps1 -CredFile .\outside\admin.xml
$hits = Select-String -Path .\fixed.ps1, .\fixed.log -Pattern 'Lab-Pass-42' -SimpleMatch
"عدد المرات: $(@($hits).Count)"
~~~

~~~text الناتج (7.7 و 5.1)
بدخل باسم admin
connected as admin (password length 11)
عدد المرات: 0
~~~

**التلات تصليحات:**

1. **متغير في الملف ← [[Import-Clixml]]:** الملف بقى مفيهوش سر خالص، فينفع يترفع على git.
2. **[[Write-Host]] ← الاسم بس:** اطبع اللي بيساعدك تفهم (مين داخل) مش السر.
3. **الـ transcript:** مبيسجّلش غير اللي بيتطبع، فلما بطّلنا نطبع السر اختفى منه. والطول ([[11]]) دليل إن الفك نجح من غير ما السر يبان.

**وخلي بالك:** لو السطر اللي فيه السر كان اتعمل له commit قبل كده، مسحه من الملف مش كفاية لأنه لسه في تاريخ git: لازم السر نفسه يتغيّر.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** قبل ما تشغّل، اكتب كل سطر هيطبع إيه بالظبط، وبعدين شغّلهم في 7 و 5.1: [[$p = "Lab$ecret1"; $p.Length]] و [[$p = 'Lab$ecret1'; $p.Length]] و [[$env:T = ""; Test-Path Env:T]] و [[Set-StrictMode -Version Latest; "Lab$ecret1"]].`, done: R`توقعك طابق في النسختين: [[3]] و [[10]] والسطر التالت مختلف بين 7 و 5.1، والرابع خطأ [[cannot be retrieved because it has not been set]]، وعارف تشرح كل واحد في جملة.`, sol: R`~~~powershell pred.ps1
$p = "Lab$ecret1"; $p.Length
$p = 'Lab$ecret1'; $p.Length
$env:T = ""; Test-Path Env:T
Set-StrictMode -Version Latest; "Lab$ecret1"
~~~

~~~text الناتج (7.7)
3
10
True
InvalidOperation: ...\pred.ps1:4
     | The variable '$ecret1' cannot be retrieved because it has not been set.
~~~

~~~text الناتج (5.1)
3
10
False
The variable '$ecret1' cannot be retrieved because it has not been set.
~~~

**ليه:** (١) [["..."]] بدّلت [[$ecret1]] بفاضي فالباقي [[Lab]]. (٢) [['...']] حرفي: ١٠ حروف. (٣) نص فاضي في متغير بيئة: 5.1 بيمسح المتغير ([[False]])، و 7.7 بيسيبه موجود وفاضي ([[True]]). و [[$env:T = $null]] بيمسحه في الاتنين. (٤) StrictMode بيرفض قراية متغير متعرّفش، فالغلطة بتبان بدل ما تعدّي.

الغلطة الشائعة: تكتب سكربت بيعتمد على (٣) بشكل واحد، فيتصرف غير كده في النسخة التانية. لو عايز تمسح، اكتب [[Remove-Item Env:T]].` },
          ],
          deep: {
            why: R`الباسورد اللي في الملف بيتنسخ مع الملف: لكل زميل، ولكل نسخة باك أب، ولكل commit في تاريخ git حتى لو مسحته بعدين. وبوتات بتدوّر على GitHub على توكنز مكشوفة في دقايق. لما السر ييجي من برا الملف، السكربت نفسه بيبقى آمن تبعته وترفعه وتعرضه، والسر بيتغيّر في مكان واحد.`,
            how: R`[[SecureString]] نص محفوظ في الذاكرة متشفّر، وPowerShell مبيطبعوش (بيكتب [[System.Security.SecureString]] بداله). [[PSCredential]] = اسم + [[SecureString]].

[[Export-Clixml]] بيكتب أي object كـ XML (CLIXML = Common Language Infrastructure XML)، ولما يقابل [[SecureString]] بيشفّره بـ [[ConvertFrom-SecureString]] من غير مفتاح، وده بيستخدم DPAPI بنطاق CurrentUser. DPAPI بيشتق المفتاح من سر الحساب بتاعك، فـ [[Import-Clixml]] بيشتغل بس لنفس الحساب على نفس الجهاز. جرّبت أصدّر من 7 وأقرا من 5.1 والعكس: اشتغل، لأنه نفس الحساب ونفس الجهاز.

على لينكس والماك الكلام ده **مش صحيح**: الـ docs بتاعة [[Export-Clixml]] بتقول إن الـ credentials هناك بتتحفظ كنص من غير تشفير حقيقي. فـ [[Export-Clixml]] كخزنة أسرار على ويندوز بس.

SecretManagement طبقة موحّدة: نفس [[Get-Secret]] و [[Set-Secret]] فوق خزن مختلفة (SecretStore المحلي، أو KeePass، أو Azure Key Vault) بتتسجّل بـ [[Register-SecretVault]].`,
            when: R`[[Get-Credential]] لما فيه يوزر قاعد قدام السكربت. [[Export-Clixml]] لسكربت بيشتغل لوحده على جهازك أو سيرفرك بنفس الحساب (مهمة مجدولة). [[$env:]] في الـ CI والكونتينرز. SecretManagement لما الأسرار تكتر أو تبقى مشتركة بين سكربتات كتير، أو محتاج خزنة سحابية.`,
            mistakes: R`تكتب الباسورد في الملف «مؤقتًا» وينسى ويترفع. أو تنسخ [[cred.xml]] لجهاز أو حساب تاني وتستغرب ليه بيقول «Key not valid for use in specified state». أو تشغّل المهمة المجدولة بحساب SYSTEM وهي بتقرا ملف اتعمل بحسابك (نفس المشكلة). أو تطبع [[.GetNetworkCredential().Password]] للتأكد فيظهر في [[Start-Transcript]] واللوجات. أو تنسى الفحص في الـ CI فالسكربت يكمّل بتوكن فاضي. أو تكتب باسورد فيه [[$]] بين [["..."]] فيوصل ناقص من غير أي خطأ: اكتبه بين [['...']] وحط [[Set-StrictMode -Version Latest]] في أول السكربت.`
          },
          teach: R`## الفكرة: السر بييجي وقت التشغيل، مش مكتوب في الملف

فيه أربع طرق، وكل واحدة لموقف:

| الموقف | السر جاي منين |
|---|---|
| فيه يوزر قاعد قدام السكربت | [[Get-Credential]] بيسأله |
| السكربت بيشتغل لوحده على جهازك | ملف [[Export-Clixml]] متشفّر لحسابك |
| السكربت شغّال في CI أو كونتينر | متغير بيئة [[$env:...]] من الـ secrets |
| أسرار كتير أو مشتركة | خزنة SecretManagement |

كل اللي تحت اتشغّل في PowerShell 7.7 و 5.1، ما عدا سؤال [[Get-Credential]] (بيستنى كتابة) وتسجيل الخزنة (بيكتب في إعدادات اليوزر)، ودول من الـ docs.

---

## ١. [[Get-Credential]]: اسأل اليوزر

~~~powershell
$cred = Get-Credential -UserName 'nour' -Message 'باسورد سيرفر التجربة'
~~~

| الحتة | معناها |
|---|---|
| [[Get-Credential]] | بيسأل عن اسم وباسورد ويرجّع [[PSCredential]] |
| [[-UserName 'nour']] | الاسم مكتوب مسبقًا، فاليوزر بيكتب الباسورد بس |
| [[-Message]] | الجملة اللي فوق السؤال: قول الباسورد ده بتاع إيه |

**شكل السؤال (من الـ docs):** في PowerShell 7 السؤال بيظهر في الترمنال نفسه، والباسورد بيتكتب نجوم:

~~~text من الـ docs · PowerShell 7
PowerShell credential request
باسورد سيرفر التجربة
Password for user nour: ********
~~~

وفي 5.1 بتطلع نافذة ويندوز صغيرة فيها خانة الاسم والباسورد. ولو اليوزر داس Cancel، [[$cred]] بيبقى [[$null]]، فافحصه قبل ما تستخدمه.

> جرّبت أبعت الباسورد لـ [[Get-Credential]] من stdin ([[printf ... | pwsh -c Get-Credential]]): فضل مستني لحد ما قفلته بعد ٢٠ ثانية. يعني مينفعش في سكربت مفيش حد قدامه.

---

## ٢. [[PSCredential]] بإيدك من [[SecureString]]

ده اللي جرّبت بيه بدل [[Get-Credential]]، وهو نفس اللي بتعمله في الـ CI:

~~~powershell
$sec = ConvertTo-SecureString 'P@ss-123' -AsPlainText -Force
$sec
$cred = [pscredential]::new('nour', $sec)
$cred
$cred.GetNetworkCredential().Password
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و 5.1 نفس الناتج
System.Security.SecureString

UserName                     Password
--------                     --------
nour     System.Security.SecureString
P@ss-123
~~~

- [[$sec]] لوحده بيطبع اسم النوع بس، مش الباسورد. ده الفرق بين [[SecureString]] والنص العادي.
- النوع [[pscredential]] (بين قوسين مربعين) اختصار لـ [[System.Management.Automation.PSCredential]]، و [[::new(اسم, باسورد)]] بيبنيه.
- [[GetNetworkCredential().Password]] بيفكه لنص. ده الطريق الوحيد لنص الباسورد، فاستخدمه بس لما برنامج خارجي محتاجه.

> الباسورد مكتوب هنا عشان التجربة بس. في سكربت حقيقي النص ده جاي من [[$env:]] أو من [[Read-Host -AsSecureString]] (بيسأل ويرجّع [[SecureString]] على طول).

### الفرق بين 7 و 5.1

~~~powershell
ConvertFrom-SecureString $sec -AsPlainText
~~~

~~~text اتشغّل فعلًا
PowerShell 7.7:  P@ss-123
Windows PowerShell 5.1:  A parameter cannot be found that matches parameter name 'AsPlainText'.
~~~

[[-AsPlainText]] في [[ConvertFrom-SecureString]] جديد في 7. في 5.1 استخدم [[GetNetworkCredential().Password]] (شغال في الاتنين).

---

## ٣. [[Export-Clixml]]: احفظه متشفّر لحسابك

~~~powershell
$cred | Export-Clixml -Path "$HOME\lab\power\cred.xml"
Get-Content "$HOME\lab\power\cred.xml"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (الـ hex اتقص)
<Objs Version="1.1.0.1" xmlns="http://schemas.microsoft.com/powershell/2004/04">
  <Obj RefId="0">
    <TN RefId="0">
      <T>System.Management.Automation.PSCredential</T>
      <T>System.Object</T>
    </TN>
    <ToString>System.Management.Automation.PSCredential</ToString>
    <Props>
      <S N="UserName">nour</S>
      <SS N="Password">01000000d08c9ddf0115d1118c7a00c04fc297eb01000000…</SS>
    </Props>
  </Obj>
</Objs>
~~~

اقرا الملف:

| الحتة | معناها |
|---|---|
| [[<T>...PSCredential</T>]] | نوع الـ object، عشان [[Import-Clixml]] يرجّعه بنفس النوع |
| [[<S N="UserName">nour</S>]] | [[S]] = String: الاسم مكتوب واضح |
| [[<SS N="Password">]] | [[SS]] = SecureString: الباسورد متشفّر بـ DPAPI، ٤٩٢ حرف hex لباسورد من ٨ حروف |
| [[01000000d08c9ddf...]] | أول الـ blob ثابت على أي جهاز (رقم نسخة DPAPI ورقم الـ provider)، وبعده رقم المفتاح بتاع حسابك والبيانات المتشفّرة |

ورجّعه:

~~~powershell
$back = Import-Clixml -Path "$HOME\lab\power\cred.xml"
$back.GetType().FullName
$back.UserName
$back.GetNetworkCredential().Password.Length
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
System.Management.Automation.PSCredential
nour
8
~~~

> **مفاجأة صغيرة:** نفس الملف حجمه [[882]] بايت من 7 و [[1766]] بايت من 5.1، لأن 5.1 بيكتبه UTF-16 (حرفين بايت لكل حرف). والاتنين بيقروا ملفات بعض عادي: صدّرت من 7 وقريت من 5.1 والعكس، وطلع [[P@ss-123]] في الحالتين.

### لو يوزر تاني أو جهاز تاني فتح الملف

مينفعش أجرّب بحساب تاني على الجهاز، فقلّدت الحالة: غيّرت رقم المفتاح جوه الـ blob لرقم مش موجود (زي ملف اتعمل بحساب تاني):

~~~text اتشغّل فعلًا · PowerShell 7.7
Import-Clixml: Error occurred during a cryptographic operation.
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
Import-Clixml : Key not valid for use in specified state.
    + CategoryInfo          : NotSpecified: (:) [Import-Clixml], CryptographicException
~~~

نفس الغلطة برسالتين مختلفتين. لو شفت أي واحدة فيهم: الملف اتعمل بحساب أو على جهاز غير اللي انت عليه. الحل إنك تعمله تاني بنفس الحساب اللي هيقراه (لو مهمة مجدولة بحساب معيّن، اعمل الملف وانت داخل بالحساب ده).

---

## ٤. في الـ CI: متغير بيئة، وافحصه بدري

~~~powershell deploy.ps1
$token = $env:DEPLOY_TOKEN
if ([string]::IsNullOrWhiteSpace($token)) {
    throw 'DEPLOY_TOKEN مش متظبط. حطّه في secrets بتاعة الـ CI أو في الجلسة.'
}
$headers = @{ Authorization = "Bearer $token" }
"token length: $($token.Length), header ready: $($headers.Keys)"
~~~

- [[[string]::IsNullOrWhiteSpace($token)]] بيرجّع True لو المتغير مش موجود ([[$null]]) أو فاضي أو مسافات بس. أدق من [[-not $token]] اللي بيعدّي [[' ']].
- [[@{ Authorization = "Bearer $token" }]] الـ header اللي أغلب الـ APIs عايزاه، وبيتبعت بـ [[Invoke-RestMethod -Headers $headers]].

~~~text اتشغّل فعلًا · من غير المتغير · 7.7 (كود الخروج 1)
Exception: C:\Users\student\lab\power\deploy.ps1:3
Line |
   3 |      throw 'DEPLOY_TOKEN مش متظبط. حطّه في secrets بتاعة الـ CI أو في  …
     |      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | DEPLOY_TOKEN مش متظبط. حطّه في secrets بتاعة الـ CI أو في الجلسة.
~~~

وبعد [[$env:DEPLOY_TOKEN='abc123xyz']] في نفس الجلسة:

~~~text اتشغّل فعلًا · 7.7 و 5.1
token length: 9, header ready: Authorization
~~~

[[$env:X = '...']] بيعيش في الجلسة دي بس ويروح لما تقفلها، فمش بيتحفظ على الجهاز. وفي GitHub Actions بتحطه كده (من الـ docs):

~~~text .github/workflows/deploy.yml (جزء)
- run: ./deploy.ps1
  shell: pwsh
  env:
    DEPLOY_TOKEN: $__{{ secrets.DEPLOY_TOKEN }}
~~~

---

## ٤ب. باسورد فيه [[$]]: الدخول بيفشل في صمت

الباسورد [[Lab$ecret1]] اتحط في متغير البيئة بـ double quotes، والسكربت ([[login.mjs]]، بيطبع الطول بس) رفض:

~~~powershell pass.ps1
"double: [Lab$ecret1]"
'single: [Lab$ecret1]'
$env:APASS = "Lab$ecret1";  node login.mjs; "exit=$LASTEXITCODE"
$env:APASS = 'Lab$ecret1';  node login.mjs; "exit=$LASTEXITCODE"
$env:APASS = "Lab$__bt$ecret1"; node login.mjs; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (7.7 و 5.1 نفس الكلام)
double: [Lab]
single: [Lab$ecret1]
login failed (got 3 chars)
exit=1
login ok
exit=0
login ok
exit=0
~~~

جوه [["..."]] PowerShell شاف [[$ecret1]] متغير مش موجود، فحط فاضي من غير أي تحذير، ووصل [[Lab]] بس. نفس فخ bash بالظبط (درس [[VAR=value]] في تاب bash).

- [['...']]: حرفي، مفيش تبديل. ده الشكل الصح لأي باسورد أو توكن مكتوب.
- الـ backtick قبل [[$]] جوه [["..."]] بيخليه حرف عادي.
- [[Set-StrictMode -Version Latest]] في أول السكربت بيحوّل الصمت لخطأ: [[The variable '$ecret1' cannot be retrieved because it has not been set.]] (اتجرّب في 7.7 و 5.1).
- وأحسن من الكل: متكتبوش خالص. [[Read-Host -AsSecureString]] أو [[Get-Credential]] (فوق) أو متغير بيئة من الـ CI.

وخلي بالك من باسورد كله متغير ([[$env:APASS = "$ecret1"]]): القيمة بقت نص فاضي. في 5.1 ده بيشيل المتغير خالص، وفي 7.7 بيفضل موجود وفاضي (اتجرّب بـ [[Test-Path Env:APASS]]: [[False]] في 5.1 و [[True]] في 7.7). والاتنين السكربت بيقول عليهم [[APASS is not set]] لأن [[!pass]] في JavaScript صح للنص الفاضي. فرّق بين «مش موجود أو فاضي» و «غلط» في سكربتك عشان تعرف المشكلة فين.

---

## ٥. SecretManagement: خزنة أسرار

موديولين من Microsoft: **SecretManagement** (الأوامر) و **SecretStore** (خزنة محلية متشفّرة). مش جايين مع ويندوز. عشان تجرّبهم من غير ما يتسطّبوا في البروفايل بتاعك، نزّلهم في فولدر مؤقت واعمل import من هناك:

~~~powershell
$mods = "$env:TEMP\secmods"
New-Item -ItemType Directory $mods -Force | Out-Null
Save-Module -Name Microsoft.PowerShell.SecretManagement, Microsoft.PowerShell.SecretStore -Path $mods -Repository PSGallery
Import-Module "$mods\Microsoft.PowerShell.SecretManagement", "$mods\Microsoft.PowerShell.SecretStore"
Get-Command -Module Microsoft.PowerShell.SecretManagement
~~~

- [[Save-Module]] بينزّل الموديول بس في [[-Path]]، من غير تسطيب ومن غير ما يلمس [[PSModulePath]]. (أخد حوالي دقيقة ونص هنا: [[99]] ثانية.)
- [[Import-Module "مسار"]] بيحمّله للجلسة دي بس من الفولدر ده.

~~~text اتشغّل فعلًا · PowerShell 7.7 (الفولدرات اللي نزلت ونسختها، وبعدين الأوامر)
Microsoft.PowerShell.SecretManagement 1.1.2
Microsoft.PowerShell.SecretStore      1.0.6
Get-Secret  Get-SecretInfo  Get-SecretVault  Register-SecretVault  Remove-Secret  Set-Secret  Set-SecretInfo  Set-SecretVaultDefault  Test-SecretVault  Unlock-SecretVault  Unregister-SecretVault
~~~

(الأسامي اتطبعت بـ [[(Get-Command -Module ...).Name -join '  ']] عشان تبقى في سطر. و [[Save-Module]] في 5.1 ممكن يطلب يسطّب NuGet provider الأول، وده بيغيّر الجهاز، فمجرّبتوش هناك.)

**الاستخدام (من الـ docs، مااتشغّلش لأن [[Register-SecretVault]] بيكتب في إعدادات اليوزر في LocalAppData):**

~~~powershell
Register-SecretVault -Name LocalStore -ModuleName Microsoft.PowerShell.SecretStore -DefaultVault
Set-Secret -Name DeployToken -Secret 'ghp_xxx'
Get-Secret -Name DeployToken -AsPlainText
Get-SecretInfo
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Register-SecretVault]] | بيسجّل خزنة باسم، و [[-DefaultVault]] بيخليها اللي بتتستخدم لو مقلتش [[-Vault]] |
| [[Set-Secret -Name ... -Secret ...]] | بيحفظ سر (نص أو [[SecureString]] أو [[PSCredential]] أو hashtable) |
| [[Get-Secret -AsPlainText]] | بيرجّعه نص. من غير [[-AsPlainText]] النص بيرجع [[SecureString]] |
| [[Get-SecretInfo]] | بيعرض أسامي الأسرار وأنواعها من غير القيم |

ومساعدة SecretStore نفسها (من [[Get-Help]] بتاع الموديول اللي نزل) بتقول إن الإعداد الافتراضي: [[Scope]] = CurrentUser، و [[Authentication]] = باسورد للخزنة، و [[PasswordTimeout]] = ١٥ دقيقة، و [[Interaction]] = يسألك لو الجلسة تفاعلية. يعني أول [[Set-Secret]] هيطلب منك باسورد للخزنة نفسها.

---

## ٦. [[ConvertTo-SecureString]] و [[ConvertFrom-SecureString]]: الباسورد في ملف من غير ما يبان

~~~powershell
$sec = ConvertTo-SecureString 'Lab-Pass-1' -AsPlainText -Force
$sec.GetType().Name
$sec.Length
$enc = ConvertFrom-SecureString $sec
$enc.Length -gt 100
$enc.Substring(0, 8)
$back = ConvertTo-SecureString $enc
[System.Net.NetworkCredential]::new('', $back).Password
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
SecureString
10
True
01000000
Lab-Pass-1
~~~

| السطر | بيعمل إيه |
|---|---|
| [[ConvertTo-SecureString 'نص' -AsPlainText -Force]] | يحوّل نص عادي لـ [[SecureString]]. [[-Force]] لازمة عشان يأكد إنك عارف إن النص كان مكشوف في السكربت. [[Length]] = عدد الحروف بس |
| [[ConvertFrom-SecureString $sec]] | يطلّع نص **متشفّر** تقدر تحفظه في ملف. التشفير بـ DPAPI: مربوط باليوزر ده على الجهاز ده |
| [[01000000]] | أول النص المتشفّر (رأس DPAPI)، وهو هو في كل مرة، والباقي بيتغيّر |
| [[ConvertTo-SecureString $enc]] | من غير [[-AsPlainText]]: يفك النص المتشفّر ويرجّع [[SecureString]] |
| [[NetworkCredential]]...[[.Password]] | يطلّع النص الأصلي، عشان نتأكد إنه رجع زي ما هو. متعملش كده في سكربت حقيقي |

الاستخدام: [[Read-Host -AsSecureString | ConvertFrom-SecureString | Set-Content pass.txt]] مرة، وبعدين السكربت يقرا [[Get-Content pass.txt | ConvertTo-SecureString]]. الملف ده مينفعش يتفك على جهاز تاني أو بيوزر تاني (حسب التوثيق، مااتجرّبش هنا لأنه محتاج يوزر تاني)، فمش بديل لـ vault في سيرفر.

---

## ٧. [[Get-Credential -Credential]]: سكربت بيسأل بس لو محتاج

~~~powershell
$c = [pscredential]::new('student', (ConvertTo-SecureString 'lab-pass' -AsPlainText -Force))
$same = Get-Credential -Credential $c
$same.UserName
[object]::ReferenceEquals($c, $same)
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
student
True
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Credential -Credential $c]] | لو اديته [[PSCredential]] جاهز، بيرجّعه زي ما هو من غير ما يسأل ([[ReferenceEquals]] قال [[True]]: هو نفس الـ object). لو اديته نص (اسم يوزر)، بيسأل عن الباسورد. جربت [[Get-Credential -Credential 'student']] في سكربت شغال لوحده: الاتنين فضلوا مستنيين إدخال لحد ما قفلتهم بإيدي | parameter في سكربتك اسمه [[-Credential]]: اللي بيشغّله يقدر يبعت credential جاهز أو اسم بس ويتسأل عن الباسورد |

---

## الخلاصة

| عايز | استخدم |
|---|---|
| أسأل اليوزر | [[Get-Credential -UserName ... -Message ...]] |
| أحفظ لنفسي على الجهاز ده | [[Export-Clixml]] وبعدين [[Import-Clixml]] (ويندوز بس، نفس الحساب ونفس الجهاز) |
| الـ CI | [[$env:NAME]] + فحص بـ [[throw]] في أول السكربت |
| أعمل credential من نص | [[ConvertTo-SecureString ... -AsPlainText -Force]] وبعدين [[[pscredential]::new]] |
| أسرار كتير | SecretManagement + SecretStore |

- [[SecureString]] مبيتطبعش، و [[GetNetworkCredential().Password]] الطريق الوحيد للنص.
- ملف [[Export-Clixml]] **مش بيتنقل**: حساب تاني أو جهاز تاني = error.
- متطبعش الباسورد للتأكد؛ اطبع طوله.`,
          sol: R`اللي اتشغّل فعلًا في 7.7 و 5.1: بناء [[PSCredential]] من [[SecureString]]، و [[Export-Clixml]] وشكل الملف، و [[Import-Clixml]] (طلع [[nour]] و [[8]])، والقراية بين النسختين، والـ error لما رقم المفتاح اتغيّر، وفحص [[DEPLOY_TOKEN]]، و [[Save-Module]] لـ SecretManagement في فولدر مؤقت و [[Get-Command]] (دول في 7.7 بس). ومن الـ docs: شكل سؤال [[Get-Credential]] (بيستنى كتابة)، و [[Register-SecretVault]] و [[Set-Secret]] و [[Get-Secret]] (بيكتبوا في إعدادات اليوزر)، وسلوك [[Export-Clixml]] على لينكس والماك.`,
          solCode: R`$sec  = ConvertTo-SecureString 'P@ss-123' -AsPlainText -Force
$cred = [pscredential]::new('nour', $sec)
$cred | Export-Clixml -Path "$HOME\lab\power\cred.xml"
Get-Content "$HOME\lab\power\cred.xml"     # <SS N="Password">01000000d08c9ddf...</SS>
$back = Import-Clixml -Path "$HOME\lab\power\cred.xml"
$back.UserName                              # nour
$back.GetNetworkCredential().Password.Length # 8

if (-not $env:DEPLOY_TOKEN) { throw 'DEPLOY_TOKEN مش متظبط' }   # بيقع
$env:DEPLOY_TOKEN = 'demo'
if (-not $env:DEPLOY_TOKEN) { throw 'DEPLOY_TOKEN مش متظبط' }   # بيعدّي`
        },

        {
          cmd: "ForEach-Object -Parallel",
          pre: ["ps/ForEach-Object", "ps/Measure-Command", "ps/Start-Job", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: ForEach-Object", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/foreach-object" },
            { t: "Microsoft Learn: about_Remote_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_remote_variables" },
            { t: "Microsoft Learn: about_Thread_Jobs", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_thread_jobs" },
            { t: "Microsoft Learn: Start-ThreadJob", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.threadjob/start-threadjob" },
            { t: "Microsoft Learn: Start-Job", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/start-job" },
            { t: "Microsoft Learn: Measure-Command", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/measure-command" },
          ],
          title: "شغل كتير بيستنى؟ خليه يستنى مع بعض",
          learn: R`تقيس الفرق بين التشغيل ورا بعض والتشغيل بالتوازي، وتستخدم [[$using:]] و [[-ThrottleLimit]]، وتعرف إن الترتيب مش مضمون، وتعمل نفس الحاجة في 5.1 بـ [[Start-Job]].`,
          out: R`فحص ١٠ بورتات في ثانية بدل ٨ ثواني، ومعرفة إمتى التوازي بيبطّأ بدل ما يسرّع.`,
          use: {
            net: R`فحص بورتات أو سيرفرات أو مواقع كتير: كل فحص بيقعد يستنى رد، فالتوازي بيخلي كلهم يستنوا في نفس الوقت.`,
            prog: R`تنزيل ملفات كتير، أو نداء API لكل عنصر في قايمة، أو ضغط فولدرات: أي لوب كل لفة فيها انتظار.`,
            cs: R`الفرق بين I/O-bound (بيستنى) و CPU-bound (بيحسب). التوازي بيكسب كتير في الأولاني، وفي التاني محدود بعدد الـ cores. وكل runspace ليه تكلفة بدء، فالشغل الصغير بيبطأ.`,
          },
          desc: R`[[ForEach-Object -Parallel]] (في PowerShell 7 بس) بيشغّل الـ scriptblock على كل عنصر في نفس الوقت بدل ما يستنى كل واحد يخلص. ٥ عناصر كل واحد بيستنى ثانية: ورا بعض ٥ ثواني، وبالتوازي ثانية.

كل لفة بتشتغل في **runspace** لوحده (جلسة PowerShell صغيرة جوه نفس البروسيس)، فمبتشوفش المتغيرات اللي برا. عشان تقرا متغير من برا اكتبه [[$using:اسمه]]، وده نسخة للقراية بس.

[[-ThrottleLimit]] أقصى عدد بيشتغل في نفس الوقت، والافتراضي **٥**. ١٠ عناصر بالافتراضي = دفعتين.

**الترتيب مش مضمون:** اللي يخلص الأول يطلع الأول. لو الترتيب مهم، رتّب بعدها بـ [[Sort-Object]].

في Windows PowerShell 5.1 مفيش [[-Parallel]] خالص، والرسالة مش واضحة: «Parameter set cannot be resolved». البديل [[Start-Job]] (بروسيس لكل مهمة، أبطأ في البداية)، و [[Start-ThreadJob]] موجود في 7 بس ومحتاج موديول [[ThreadJob]] في 5.1.

ومش كل لوب يستاهل: التوازي بيكسب لما كل لفة **بتستنى** (شبكة، ديسك، sleep). لفة صغيرة بتحسب بس بتبقى أبطأ بالتوازي، لأن عمل runspace بياخد وقت أكتر من الشغل نفسه.`,
          example: R`(Measure-Command { 1..5 | ForEach-Object { Start-Sleep -Seconds 1 } }).TotalSeconds
(Measure-Command { 1..5 | ForEach-Object -Parallel { Start-Sleep -Seconds 1 } }).TotalSeconds
$timeout = 1000
$ports = 135, 445, 3000, 5432, 8080, 9001, 9002, 9003, 9004, 9005
$result = $ports | ForEach-Object -Parallel {
    $port = $_
    $c = [Net.Sockets.TcpClient]::new()
    try     { $ok = $c.ConnectAsync('127.0.0.1', $port).Wait($using:timeout) }
    catch   { $ok = $false }
    finally { $c.Dispose() }
    [pscustomobject]@{ Port = $port; Open = $ok }
} -ThrottleLimit 10
$result | Sort-Object Port | Where-Object Open`,
          lines: [
            R`القياس الأول، ورا بعض: [[1..5]] بيعمل الأرقام من ١ لـ ٥، و [[ForEach-Object]] بيشغّل [[Start-Sleep -Seconds 1]] لكل رقم واحد بعد التاني. [[Measure-Command { }]] بيقيس الوقت اللي الـ block أخده، و [[.TotalSeconds]] بيطلّعه رقم ثواني. طلع [[5.04]].`,
            R`نفس الشغل بس بـ [[-Parallel]]: الخمس sleeps بيبدأوا مع بعض في ٥ runspaces (والافتراضي ٥ بالظبط). طلع [[1.18]]: ثانية الانتظار نفسها وحوالي ١٨٠ مللي ثانية تكلفة عمل الـ runspaces.`,
            R`[[$timeout]] أقصى وقت (بالمللي ثانية) نستنى فيه أي بورت يرد. متعرّف **برا** الـ [[-Parallel]]، فجوه هنقراه بـ [[$using:timeout]]. ثانية كفاية على [[127.0.0.1]]، وعلى سيرفر بعيد ممكن تحتاج أكتر.`,
            R`[[$ports]] قايمة البورتات اللي هنفحصها على جهازك: [[135]] و [[445]] بتوع ويندوز نفسه (غالبًا فاتحين)، و [[3000]] و [[5432]] و [[8080]] بتوع مشاريع تطوير (Node و PostgreSQL)، والباقي غالبًا مقفول. الفاصلة بتعمل array.`,
            R`[[$ports]] بيدخل الـ pipeline، و [[ForEach-Object -Parallel { ... }]] بيشغّل الـ block لكل بورت في runspace لوحده. كل اللي الـ block بيطلّعه بيتجمّع في [[$result]] (بترتيب الخلصان، مش ترتيب القايمة).`,
            R`[[$_]] العنصر الحالي (البورت). بنحفظه في [[$port]] **الأول**، لأن جوه [[catch]] [[$_]] بيتغيّر ويبقى الـ error نفسه. من غير السطر ده، لو حصل exception كان [[Port]] هيطلع رسالة الـ error بدل الرقم.`,
            R`[[[Net.Sockets.TcpClient]::new()]] بيعمل عميل TCP فاضي من .NET، لسه مااتصلش بحاجة. ده أسرع وأخف من [[Test-NetConnection]] اللي بيعمل ping وحاجات تانية قبل البورت.`,
            R`[[ConnectAsync('127.0.0.1', $port)]] بيبدأ محاولة اتصال من غير ما يوقّف، و [[.Wait($using:timeout)]] بيستنى لحد ثانية ويرجّع [[True]] لو اتصل أو [[False]] لو الوقت خلص. [[$using:timeout]] بيقرا المتغير من برا. وعلى ويندوز البورت المقفول حتى على localhost بيترفض بعد حوالي ثانيتين (قستها: [[2.05]] ثانية) لأن ويندوز بيعيد المحاولة، فالـ [[Wait]] بياخد الثانية كلها: ده اللي بيخلي الفحص ورا بعض بطيء.`,
            R`[[catch]] بيمسك أي exception (زي إن الاتصال اترفض بسرعة وطلع AggregateException) ويحط [[$ok = $false]]، فالبورت يتحسب مقفول بدل ما اللفة دي تقع وتطبع error أحمر.`,
            R`[[finally]] بيتنفّذ دايمًا، نجح أو فشل. [[$c.Dispose()]] بيقفل الـ socket ويرجّع موارده للنظام. من غيره، فحص آلاف البورتات بيسيب sockets مفتوحة لحد ما الـ garbage collector يلحقها.`,
            R`كل لفة بتطلّع object فيه [[Port]] و [[Open]]، مش نص. كده تقدر تفلتر وترتّب وتصدّر النتيجة بعدين بـ [[Where-Object]] و [[Sort-Object]] و [[Export-Csv]] زي أي أمر PowerShell.`,
            R`[[}]] بيقفل الـ block، و [[-ThrottleLimit 10]] بيخلي العشرة يشتغلوا مع بعض بدل دفعتين بالافتراضي (٥). طلع الكل في [[1.2]] ثانية، وورا بعض نفس الفحص أخد [[8.1]] ثانية.`,
            R`[[Sort-Object Port]] بيرجّع الترتيب بالرقم (لأن التوازي لخبطه: طلع [[445 135 3000 5432 8080 9001...]])، و [[Where-Object Open]] بيسيب اللي [[Open]] بتاعه True بس. على الجهاز ده طلع [[135]] و [[445]].`,
          ],
          try: R`شغّل السطرين الأولانيين وقارن الرقمين. بعدها شيل [[-ThrottleLimit 10]] من فحص البورتات وقيس بـ [[Measure-Command]]: المفروض يطلع حوالي ٢ ثانية (دفعتين). وافتح سيرفر صغير على بورت منهم (زي [[python -m http.server 8080]] في نافذة تانية) وشوفه بقى [[Open]].`,
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`pwsh`, run: R`$t = (Measure-Command { 1..10 | ForEach-Object -Parallel { Start-Sleep 1 } }).TotalSeconds
if ($t -lt 4) { "parallel fast" } else { "parallel slow $t" }`, expect: [R`parallel fast`] },
          ],
          practice: [
            { lvl: 'سريع', t: R`قيس [[1..10 | ForEach-Object -Parallel { Start-Sleep 1 }]] بـ [[Measure-Command]]، وبعدين نفس الحاجة من غير [[-Parallel]].`, done: R`الأول حوالي ثانيتين (الحد الافتراضي ٥ في نفس الوقت)، والتاني حوالي ١٠ ثواني.`, sol: R`~~~powershell
'parallel: {0:N2}s' -f (Measure-Command { 1..10 | ForEach-Object -Parallel { Start-Sleep 1 } }).TotalSeconds
'normal:   {0:N2}s' -f (Measure-Command { 1..10 | ForEach-Object { Start-Sleep 1 } }).TotalSeconds
~~~

~~~text الناتج (PowerShell 7.7 · أرقامك هتختلف شوية)
parallel: 2.13s
normal:   10.11s
~~~

**ليه ٢ ثانية مش ١:** [[-ThrottleLimit]] الافتراضي ٥، فالعشرة اتقسموا دفعتين كل دفعة ثانية. والـ [[0.13]] الزيادة تكلفة عمل الـ runspaces. لو زوّدت [[-ThrottleLimit 10]] هيبقوا حوالي ثانية واحدة.

**و [['{0:N2}' -f ...]]** بيطبع الرقم بخانتين عشريتين بس بدل [[2.1347812]].

**في 5.1:** السطر الأول بيقع بـ [[Parameter set cannot be resolved using the specified named parameters.]] (مفيش [[-Parallel]] خالص)، والسطر التاني طلع [[10.06s]].` },
            { lvl: 'تطبيق', t: R`افحص ١٠ بورتات على [[127.0.0.1]] بالتوازي، وطلّع جدول متترتب بالبورت.`, done: R`الجدول متترتب مهما كان مين خلص الأول، وكل سطر فيه البورت ومفتوح ولا لأ.`, sol: R`اتجرّب على ١٠ بورتات، وفتحت اتنين منهم بنفسي بـ [[TcpListener]] عشان الجدول يبقى فيه [[True]] مضمون على أي جهاز:

~~~powershell scan.ps1
$listeners = 3000, 8080 | ForEach-Object { $l = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $_); $l.Start(); $l }
$ports = 3000, 3001, 5432, 5500, 8000, 8080, 8443, 9000, 9001, 9002
$t = Measure-Command {
    $r = $ports | ForEach-Object -Parallel {
        $port = $_
        $c = [Net.Sockets.TcpClient]::new()
        try     { $ok = $c.ConnectAsync('127.0.0.1', $port).Wait(1000) }
        catch   { $ok = $false }
        finally { $c.Dispose() }
        [pscustomobject]@{ Port = $port; Open = $ok }
    } -ThrottleLimit 10
}
'زي ما خلصوا: ' + ($r.Port -join ' ')
$r | Sort-Object Port | Format-Table -AutoSize
'الوقت: {0:N1}s' -f $t.TotalSeconds
$listeners | ForEach-Object Stop
~~~

~~~text الناتج (PowerShell 7.7)
زي ما خلصوا: 3000 8080 3001 5432 5500 8000 8443 9000 9001 9002
Port  Open
----  ----
3000  True
3001 False
5432 False
5500 False
8000 False
8080  True
8443 False
9000 False
9001 False
9002 False
الوقت: 1.2s
~~~

**ليه بيشتغل:**

- **[[TcpListener]]** بيفتح بورت على [[127.0.0.1]] بس ([[Loopback]])، فمحدش من برا الجهاز يشوفه، و [[.Stop()]] في الآخر بيقفله. ده بديل سريع لـ [[python -m http.server]].
- **الترتيب:** البورتات المفتوحة خلصت الأول (بترد على طول)، والمقفولة استنت الثانية كلها. فـ [[$r]] جه بترتيب الخلصان، و [[Sort-Object Port]] رجّعه بالرقم.
- **كل لفة بترجّع object**، مش نص، فالترتيب والجدول شغالين على [[Port]] كرقم: [[3000]] قبل [[8080]] مش ترتيب حروف.
- **الوقت ١٫٢ ثانية** = أطول لفة (ثانية الـ timeout) + تكلفة البدء، مش ٨ ثواني.` },
            { lvl: 'تحدي', t: R`اعدّ الملفات في ٥ فولدرات بالتوازي من غير ما تكتب في متغير مشترك: كل فولدر يرجّع عدده، والجمع يحصل بره.`, done: R`المجموع بيساوي [[(Get-ChildItem -Recurse -File).Count]] العادي بالظبط، في كل مرة تشغّله.`, sol: R`~~~powershell
$dirs = Get-ChildItem .\tree -Directory
foreach ($run in 1..3) {
    $counts = $dirs | ForEach-Object -Parallel {
        [pscustomobject]@{ Dir = $_.Name; Files = @(Get-ChildItem $_.FullName -Recurse -File).Count }
    }
    $sum = ($counts | Measure-Object Files -Sum).Sum
    $normal = @(Get-ChildItem .\tree -Recurse -File).Count
    "مرة $run$__bt: " + (($counts | ForEach-Object { "$($_.Dir)=$($_.Files)" }) -join ' ') + " | المجموع $sum | العادي $normal | متساويين: $($sum -eq $normal)"
}
~~~

الـ lab: ٥ فولدرات، واحد منهم فاضي وواحد فيه فولدر فرعي.

~~~text الناتج (PowerShell 7.7)
مرة 1: docs=7 code=9 empty=0 music=3 photos2=16 | المجموع 35 | العادي 35 | متساويين: True
مرة 2: code=9 docs=7 empty=0 music=3 photos2=16 | المجموع 35 | العادي 35 | متساويين: True
مرة 3: code=9 docs=7 empty=0 music=3 photos2=16 | المجموع 35 | العادي 35 | متساويين: True
~~~

**ليه بيشتغل:**

- **مفيش متغير مشترك:** كل لفة **بترجّع** object فيه اسم الفولدر وعدده، والـ pipeline بيلمّهم في [[$counts]]. الجمع بيحصل **بره** بـ [[Measure-Object -Sum]] بعد ما كله يخلص، فمفيش سباق بين الـ runspaces.
- **[[@( ).Count]]:** الفولدر الفاضي بيرجّع [[$null]]، و [[@($null).Count]] = [[0]]. من غير [[@( )]] تحت strict mode كانت هتقع.
- **الترتيب اتغيّر** بين المرة الأولى والتانية ([[docs]] الأول وبعدين [[code]] الأول)، والمجموع ثابت في التلات مرات. ده الفرق بين «الترتيب مش مضمون» و «النتيجة مش مضمونة».

**الغلط اللي التمرين بيمنعه:** [[$total += ...]] جوه [[-Parallel]] مش هيوصل لـ [[$total]] اللي برا أصلًا (كل runspace عنده نسخته)، و [[$using:total += ...]] بيدّي ParserError.` },
          ],
          deep: {
            why: R`أغلب السكربتات اللي «بطيئة» مش بتحسب: بتستنى. فحص ٥٠ سيرفر كل واحد ثانية = دقيقة إلا عشرة، وبالتوازي ٥ ثواني. ومن غير [[-Parallel]] كنت محتاج [[Start-Job]] وتجمّع النتايج بإيدك، أو تكتب C#.`,
            how: R`[[-Parallel]] بيعمل pool من الـ runspaces (كل واحد جلسة PowerShell بالمتغيرات بتاعتها) جوه نفس البروسيس، وبيوزّع العناصر عليهم بحد أقصى [[-ThrottleLimit]]. كل runspace بيبدأ نضيف: مفيش متغيرات ولا دوال من الجلسة الأصلية، عشان كده [[$using:]] بيعمل **نسخة** من القيمة وقت البداية. ومينفعش تكتب فيها: [[$using:count++]] بيدّي ParserError «The '++' operator works only on variables or on properties».

لو محتاج كل اللفات تكتب في حاجة واحدة، استخدم collection آمنة للـ threads: [[$bag = New-Object 'System.Collections.Concurrent.ConcurrentBag[int]']] وجوه الـ block [[($using:bag).Add($_)]]. جرّبتها بـ ٥ عناصر وطلع العدد ٥. لأن [[$using:]] بينسخ **الإشارة** للـ object مش الـ object نفسه، فكلهم بيكتبوا في نفس الـ bag.

[[Start-Job]] بيعمل **بروسيس** PowerShell جديد لكل مهمة، فالبداية أتقل بكتير: ٥ مهام sleep ثانية أخدوا [[2.5]] ثانية في 5.1 وفي 7. و [[Start-ThreadJob]] (موديول [[Microsoft.PowerShell.ThreadJob]] 2.2.0 جاي مع 7.7) بيستخدم threads زي [[-Parallel]]: نفس الخمسة أخدوا [[1.2]] ثانية.`,
            when: R`لما كل عنصر بيستنى حاجة برا البروسيس: شبكة، أو API، أو ديسك بطيء، أو برنامج خارجي. ومتستخدمهوش لحسابات صغيرة: [[1..100]] ضرب ٢ أخد [[0.006]] ثانية ورا بعض و [[1.0]] ثانية بالتوازي (أبطأ أكتر من ١٠٠ مرة). ولا لما كل اللفات بتكتب في نفس الملف (هتتلخبط السطور)، ولا لما السيرفر اللي بتكلمه عنده rate limit.`,
            mistakes: R`تستخدم متغير من برا من غير [[$using:]] فيطلع فاضي من غير أي error (جرّبت [[$prefix]] والأقواس طلعت فاضية بدل ما يبقى فيها [[item]]). أو تعتمد على ترتيب النتايج. أو تحط [[-ErrorAction]] على [[ForEach-Object -Parallel]]: في 7.7 بيرفض «The following common parameters are not currently supported in the Parallel parameter set: ErrorAction, WarningAction, InformationAction, PipelineVariable». أو تنادي دالة متعرّفة برا جوه الـ block (مش موجودة هناك). أو تشغّله في 5.1 وتستغرب الرسالة.`
          },
          teach: R`## الفكرة: الانتظار بيتعمل مع بعض

لو كل لفة في اللوب بتستنى ثانية (رد من سيرفر، أو sleep)، اللوب العادية بتستنى ثانية **ورا** ثانية. [[-Parallel]] بيخلي كل الانتظار يحصل في نفس الوقت. كل اللي تحت اتشغّل فعلًا في PowerShell 7.7 على ويندوز ١١، والجزء بتاع 5.1 اتشغّل في Windows PowerShell 5.1.

---

## ١. قيس بنفسك

~~~powershell
(Measure-Command { 1..5 | ForEach-Object { Start-Sleep -Seconds 1 } }).TotalSeconds
(Measure-Command { 1..5 | ForEach-Object -Parallel { Start-Sleep -Seconds 1 } }).TotalSeconds
~~~

| الحتة | معناها |
|---|---|
| [[1..5]] | الأرقام ١ و ٢ و ٣ و ٤ و ٥، والـ [[..]] اسمه range operator |
| [[Start-Sleep -Seconds 1]] | يستنى ثانية ومبيعملش حاجة، فده «شغل بيستنى» نضيف للتجربة |
| [[Measure-Command { }]] | بيشغّل الـ block ويرجّع الوقت كـ TimeSpan، ومبيطبعش ناتج الـ block |
| [[( ... ).TotalSeconds]] | القوسين بيخلّصوا القياس الأول، وبعدها بناخد الثواني كرقم عشري |

~~~text اتشغّل فعلًا · PowerShell 7.7
5.0410239
1.1838571
~~~

الـ [[0.18]] الزيادة في التاني هي تكلفة عمل ٥ runspaces. ودي بتفرق في الشغل الصغير (تحت).

---

## ٢. [[-ThrottleLimit]]: كام واحد مع بعض

~~~powershell
(Measure-Command { 1..10 | ForEach-Object -Parallel { Start-Sleep 1 } }).TotalSeconds
(Measure-Command { 1..10 | ForEach-Object -Parallel { Start-Sleep 1 } -ThrottleLimit 10 }).TotalSeconds
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
2.1465589
1.2050072
~~~

الافتراضي **٥** في نفس الوقت، فعشرة = دفعتين = ثانيتين. و [[-ThrottleLimit 10]] بيشغّلهم كلهم مرة واحدة. متكبّرهاش أوي على سيرفر حد تاني: ٢٠٠ طلب مع بعض ممكن يتحسبوا هجوم أو ياخدوا rate limit.

---

## ٣. الترتيب مش مضمون

~~~powershell
(1..8 | ForEach-Object -Parallel { Start-Sleep -Milliseconds (Get-Random -Max 300); $_ }) -join ' '
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
2 5 4 8 1 3 7 6
~~~

كل عنصر استنى وقت عشوائي ([[Get-Random -Max 300]] رقم من ٠ لـ ٢٩٩ مللي ثانية)، واللي خلص الأول طلع الأول. لو الترتيب مهم: رتّب بعدها بـ [[Sort-Object]]، أو خلي كل لفة ترجّع object فيه الرقم الأصلي.

---

## ٤. [[$using:]]: الـ runspace مبيشوفش متغيراتك

~~~powershell
$prefix = 'item'
1..2 | ForEach-Object -Parallel { "[$prefix] $_" }
1..2 | ForEach-Object -Parallel { "[$using:prefix] $_" }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
[] 1
[] 2
[item] 1
[item] 2
~~~

من غير [[$using:]] المتغير **فاضي من غير أي error**، وده أخطر من إنه يقع. وده نسخة للقراية بس:

~~~powershell
$count = 0
1..3 | ForEach-Object -Parallel { $using:count++ }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (من ملف using2.ps1)
ParserError: C:\Users\student\lab\power\using2.ps1:2
Line |
   2 |  1..3 | ForEach-Object -Parallel { $using:count++ }
     |                                    ~~~~~~~~~~~~
     | The '++' operator works only on variables or on properties.
~~~

ولو كتبت [[$count++]] من غير [[$using:]]، بيزوّد نسخة جوه الـ runspace وبرا [[$count]] بيفضل [[0]] (جرّبتها). الحل: خلي كل لفة **ترجّع** قيمة، واجمعهم برا ([[$result = ... -Parallel { ... }]] ثم [[($result | Measure-Object -Sum).Sum]]).

---

## ٥. مثال حقيقي: مين من البورتات دي فاتح

ده المثال اللي فوق. فكّه:

~~~powershell
$c = [Net.Sockets.TcpClient]::new()
try     { $ok = $c.ConnectAsync('127.0.0.1', $port).Wait($using:timeout) }
catch   { $ok = $false }
finally { $c.Dispose() }
~~~

- [[TcpClient]] عميل TCP من .NET. [[ConnectAsync]] بيبدأ الاتصال وبيرجّع Task (حاجة هتخلص بعدين).
- [[.Wait(1000)]] بيستنى الـ Task لحد ١٠٠٠ مللي ثانية: [[True]] لو اتصل، [[False]] لو الوقت خلص.
- [[try/catch/finally]]: أي exception = مقفول، و [[Dispose()]] بيتنفّذ في كل الأحوال.

~~~text اتشغّل فعلًا · PowerShell 7.7 · الترتيب زي ما طلع
445 135 3000 5432 8080 9001 9002 9003 9004 9005
~~~

~~~text اتشغّل فعلًا · بعد Sort-Object و Where-Object
Port Open
---- ----
 135 True
 445 True
~~~

| نفس الفحص | الوقت |
|---|---|
| [[foreach]] عادي، بورت ورا بورت | [[8.1]] ثانية (٨ مقفولين × ثانية) |
| [[-Parallel -ThrottleLimit 10]] | [[1.2]] ثانية |

**ليه البورت المقفول بياخد الثانية كلها؟** على ويندوز الـ TCP بيعيد المحاولة كذا مرة قبل ما يقول «مرفوض»، حتى على [[127.0.0.1]]. قسته من غير timeout:

~~~text اتشغّل فعلًا · ConnectAsync لبورت مقفول و Wait(10000)
ERR: One or more errors occurred. (No connection could be made because the target machine actively refused it.)
2.05s
~~~

يعني الرفض بييجي بعد حوالي ثانيتين، والـ [[Wait(1000)]] بيخلص قبله فبيرجّع [[False]]. ده بالظبط الشغل اللي بيستنى، واللي التوازي بيكسب فيه.

> بورتاتك هتطلع غير دي. شغّل [[python -m http.server 8080]] في نافذة تانية وشغّل الفحص تاني: [[8080]] هيبقى [[True]].

---

## ٦. إمتى التوازي بيبطّأ

~~~powershell
(Measure-Command { 1..100 | ForEach-Object { $_ * 2 } }).TotalSeconds
(Measure-Command { 1..100 | ForEach-Object -Parallel { $_ * 2 } }).TotalSeconds
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
0.0056018
1.0000374
~~~

الضرب نفسه بياخد أجزاء من المللي ثانية، وعمل runspace لكل عنصر بياخد أكتر منه بكتير. **القاعدة:** التوازي للفات اللي بتستنى (مللي ثواني لثواني)، مش للفات اللي بتحسب حاجة صغيرة.

---

## ٧. Windows PowerShell 5.1: مفيش [[-Parallel]]

~~~powershell
1..3 | ForEach-Object -Parallel { $_ }
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
ForEach-Object : Parameter set cannot be resolved using the specified named parameters.
    + FullyQualifiedErrorId : AmbiguousParameterSet,Microsoft.PowerShell.Commands.ForEachObjectCommand
~~~

> **مفاجأة:** الرسالة مش «parameter مش موجود» زي ما تتوقع. [[ForEach-Object]] في 5.1 عنده parameter اسمه [[RemainingScripts]] بيلم أي حاجة زيادة، فأي اسم غلط بيطلّع نفس الرسالة دي (جرّبت [[-Banana]] وطلعت هي هي). لو شفتها في 5.1، غالبًا انت كاتب حاجة من 7.

[[Start-ThreadJob]] كمان مش موجود في 5.1 ([[Get-Command Start-ThreadJob]] مالقاهوش)، ومحتاج موديول [[ThreadJob]] من PSGallery. البديل الموجود دايمًا [[Start-Job]]:

~~~powershell
$jobs = 1..5 | ForEach-Object {
    Start-Job -ScriptBlock { param($n) Start-Sleep -Seconds 1; "done $n" } -ArgumentList $_
}
$jobs | Wait-Job | Receive-Job
$jobs | Remove-Job
~~~

| السطر | بيعمل إيه |
|---|---|
| [[Start-Job -ScriptBlock { param($n) ... }]] | بيشغّل الـ block في بروسيس PowerShell جديد في الخلفية ويرجّع object للـ job على طول |
| [[-ArgumentList $_]] | بيبعت الرقم للـ [[param($n)]] جوه. وفي 5.1 [[$using:]] شغال مع [[Start-Job]] كمان |
| [[Wait-Job]] | بيستنى كل الـ jobs تخلص |
| [[Receive-Job]] | بيجيب اللي كل job طبعه |
| [[Remove-Job]] | بيمسح الـ jobs من الجلسة؛ من غيره بيفضلوا في [[Get-Job]] |

~~~text اتشغّل فعلًا
done 1, done 2, done 3, done 4, done 5
Start-Job x5: 2.5s (5.1)   2.5s (7.7)
Start-ThreadJob x5: 1.2s (7.7 بس)
~~~

[[Start-Job]] أبطأ لأن كل job بروسيس كامل بيتعمل (درس «Start-Job» شارحه بالتفصيل). لعشرات المهام كويس، لمئات خليك في 7 و [[-Parallel]].

---

## الخلاصة

| الأداة | فين | بتشتغل إزاي | تكلفة البداية |
|---|---|---|---|
| [[ForEach-Object -Parallel]] | 7 بس | runspaces في نفس البروسيس | قليلة |
| [[Start-ThreadJob]] | 7 (و 5.1 بموديول) | threads | قليلة |
| [[Start-Job]] | 5.1 و 7 | بروسيس لكل مهمة | عالية |

- المتغيرات من برا = [[$using:]]، ونسخة للقراية بس.
- الافتراضي ٥ مع بعض، وغيّره بـ [[-ThrottleLimit]].
- الترتيب مش مضمون: [[Sort-Object]] بعدها.
- للشغل اللي بيستنى بس. الحسابات الصغيرة بتبطأ.`,
          sol: R`اتشغّل فعلًا في PowerShell 7.7: الخمس sleeps [[5.04]] ثانية ورا بعض و [[1.18]] بالتوازي، والعشرة بالافتراضي [[2.15]] وبـ [[-ThrottleLimit 10]] [[1.21]]، وفحص البورتات [[8.1]] ورا بعض و [[1.2]] بالتوازي (طلع [[135]] و [[445]] فاتحين)، و [[$using:]] والـ ParserError، وتكلفة الشغل الصغير. وفي 5.1: رسالة [[-Parallel]] و [[Start-Job]]. أرقامك هتختلف شوية، وبورتاتك المفتوحة كمان.`,
          solCode: R`(Measure-Command { 1..5 | ForEach-Object { Start-Sleep -Seconds 1 } }).TotalSeconds            # 5.0410239
(Measure-Command { 1..5 | ForEach-Object -Parallel { Start-Sleep -Seconds 1 } }).TotalSeconds   # 1.1838571

# بعد ما تشيل -ThrottleLimit 10 من فحص البورتات:
# حوالي 2.1 ثانية: عشرة بورتات على دفعتين من خمسة`
        },

        {
          cmd: "Compare-Object",
          pre: ["ps/Get-ChildItem", "ps/Get-FileHash", "ps/Where-Object", "ps/Export-Csv / ConvertTo-Json"],
          ref: [
            { t: "Microsoft Learn: Compare-Object", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/compare-object" },
            { t: "Microsoft Learn: Get-FileHash", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash" },
            { t: "Microsoft Learn: Export-Csv", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-csv" },
            { t: "Microsoft Learn: Import-Csv", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/import-csv" },
          ],
          title: "إيه اللي اختلف بين القايمتين؟",
          learn: R`تقارن قايمتين وتقرا [[SideIndicator]] ([[<=]] و [[=>]] و [[==]])، وتقارن objects بـ [[-Property]]، وتاخد الـ objects الأصلية بـ [[-PassThru]]، وتطلّع الملفات الناقصة من باك أب.`,
          out: R`أمر واحد يقولك الباك أب ناقص إيه، أو ملف الإعدادات اتغيّر فيه إيه، أو التسطيب الأخير زوّد إيه.`,
          use: {
            work: R`«الباك أب كامل؟» و«مين غيّر الـ config؟» و«البرنامج ده سطّب إيه؟» أسئلة بتتسأل كل أسبوع، وإجابتها مقارنة قايمتين.`,
            net: R`قارن البورتات المفتوحة أو الخدمات الشغالة أو قواعد الفايروول النهارده بلقطة امبارح، فأي حاجة جديدة تبان على طول.`,
            prog: R`قارن أسامي الملفات بين فولدرين، أو الـ dependencies بين نسختين من المشروع، أو متغيرات البيئة قبل وبعد سكربت.`,
          },
          desc: R`[[Compare-Object]] بياخد قايمتين، **الأصل** (Reference) و**التانية** (Difference)، ويطلّع العناصر اللي موجودة في واحدة بس. جنب كل عنصر [[SideIndicator]]: [[<=]] يعني موجود في الأصل بس (ناقص من التانية)، و [[=>]] يعني موجود في التانية بس (زيادة)، و [[==]] موجود في الاتنين (بيظهر بس مع [[-IncludeEqual]]).

أول قايمة بتتكتب الأول: [[Compare-Object $src.Name $bak.Name]]. افتكر السهم كده: بيشاور على الناحية اللي العنصر موجود فيها.

لما تقارن objects (ملفات أو خدمات)، قول بتقارن على إيه: [[-Property Name, Length]] بيقارن الاسم والحجم مع بعض، فملف بنفس الاسم وحجم مختلف بيطلع فرق. ومن غير [[-Property]] PowerShell بيقارن النص بتاع الـ object، وده في 7 **المسار الكامل** (فكل ملفات فولدرين مختلفين بتطلع مختلفة) وفي 5.1 الاسم بس. فاكتب [[-Property]] دايمًا مع الـ objects.

[[-PassThru]] بيرجّعلك الـ objects **الأصلية** (FileInfo بكل خصايصها زي [[FullName]]) ومتعلّق عليها [[SideIndicator]]، بدل جدول فيه الخصايص اللي قارنت عليها بس.

والمقارنة **مش حساسة لحالة الحروف** ([[A.jpg]] زي [[a.jpg]]) إلا بـ [[-CaseSensitive]]، ومبتهتمش بالترتيب. و [[$null]] كقايمة بيدّي error، فلو القايمة ممكن تبقى فاضية لفّها في [[@()]].`,
          example: R`$src = Get-ChildItem .\photos -File
$bak = Get-ChildItem .\backup -File
Compare-Object $src.Name $bak.Name
Compare-Object $src.Name $bak.Name -IncludeEqual
Compare-Object $src $bak -Property Name, Length
Compare-Object $src $bak -Property Name -PassThru | Where-Object SideIndicator -eq '<=' | Select-Object Name, FullName
Compare-Object (Get-Content .\before.env) (Get-Content .\after.env)`,
          lines: [
            R`[[Get-ChildItem .\photos -File]] بيجيب الملفات اللي في فولدر الأصل كـ objects من نوع FileInfo (فيها الاسم والحجم والمسار والتاريخ)، و [[-File]] بيسيب الفولدرات اللي جواه برا المقارنة. [[$src]] = الأصل (source).`,
            R`نفس الكلام لفولدر الباك أب في [[$bak]]. في الـ lab فيه [[c.jpg]] ناقص منه، و [[old.jpg]] زيادة، و [[d.jpg]] موجود بس محتواه اتغيّر.`,
            R`[[$src.Name]] بيطلّع أسامي الملفات بس كقايمة نصوص (member enumeration)، وكده بنقارن نصوص بنصوص. الأصل الأول وبعده التاني. طلع [[old.jpg =>]] (في الباك أب بس) و [[c.jpg <=]] (في الأصل بس، يعني ناقص من الباك أب).`,
            R`[[-IncludeEqual]] بيطلّع كمان العناصر اللي في الاتنين بـ [[==]]: [[a.jpg]] و [[b.jpg]] و [[d.jpg]]. مفيد لما عايز صورة كاملة أو تعد المتطابق. لاحظ إن [[d.jpg]] طلع [[==]] رغم إن محتواه مختلف، لأننا بنقارن الأسامي بس.`,
            R`المقارنة على الـ objects نفسها بس على خاصيتين مع بعض: [[-Property Name, Length]] معناها الملف «نفسه» لو الاسم **والحجم** زي بعض. فـ [[d.jpg]] طلع مرتين: [[16 =>]] في الباك أب و [[7 <=]] في الأصل، يعني اتغيّر. والجدول بيطلع فيه الخاصيتين دول بس.`,
            R`[[-PassThru]] بيرجّع الـ FileInfo الأصلي ومعاه [[SideIndicator]]، و [[Where-Object SideIndicator -eq '<=']] بيسيب اللي في الأصل بس (اللي ناقص من الباك أب)، و [[Select-Object Name, FullName]] بيعرض الاسم والمسار الكامل. طلع [[c.jpg]] بمساره، فتقدر تبعته لـ [[Copy-Item]] على طول.`,
            R`[[Get-Content]] بيقرا كل ملف كقايمة سطور، والقوسين [[( )]] بيخلّوا كل قراية تخلص وتتبعت كقايمة. طلع [[PORT=8080 =>]] و [[CACHE=on =>]] (جديد أو اتغيّر) و [[PORT=3000 <=]] (القيمة القديمة). السطر اللي اتغيّر قيمته بيطلع مرتين: القديم بـ [[<=]] والجديد بـ [[=>]].`,
          ],
          try: R`اعمل الـ lab وشغّل السطور واحد واحد. بعدها اعرف الملفات اللي **محتواها** اتغيّر حتى لو حجمها زي بعض: قارن [[Get-FileHash]] بتاع الفولدرين بـ [[-Property Hash]]. وجرّب [[Compare-Object $src $bak]] من غير [[-Property]] في 7 وفي 5.1 وشوف الفرق.`,
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`pwsh`, run: R`Compare-Object a,b,c b,c,d | ForEach-Object { "$($_.InputObject) $($_.SideIndicator)" }`, expect: [R`a <=`, R`d =>`] },
            { os: [R`windows`], sh: R`powershell`, run: R`Compare-Object a,b,c b,c,d | ForEach-Object { "$($_.InputObject) $($_.SideIndicator)" }`, expect: [R`a <=`, R`d =>`] },
          ],
          practice: [
            { lvl: 'سريع', t: R`قارن قايمتين أسامي كاتبهم بإيدك، مرة عادي ومرة بـ [[-IncludeEqual]].`, done: R`تقدر تقول كل سهم معناه إيه، و [[==]] بيظهر للأسامي اللي في الاتنين بس مع [[-IncludeEqual]].`, sol: R`~~~powershell
$team1 = 'nour', 'omar', 'salma', 'karim'
$team2 = 'omar', 'karim', 'hana'
Compare-Object $team1 $team2
Compare-Object $team1 $team2 -IncludeEqual
~~~

~~~text الناتج (7.7 و 5.1)
InputObject SideIndicator
----------- -------------
hana        =>
nour        <=
salma       <=

InputObject SideIndicator
----------- -------------
omar        ==
karim       ==
hana        =>
nour        <=
salma       <=
~~~

**اقرا الأسهم:** [[$team1]] الأصل (شمال) و [[$team2]] التانية (يمين)، والسهم بيشاور على الناحية اللي الاسم **موجود** فيها:

| السهم | المعنى | هنا |
|---|---|---|
| [[<=]] | في الأولى بس | [[nour]] و [[salma]] مش في الفريق التاني |
| [[=>]] | في التانية بس | [[hana]] جديدة في الفريق التاني |
| [[==]] | في الاتنين، ومع [[-IncludeEqual]] بس | [[omar]] و [[karim]] |

**الترتيب في الناتج** مش ترتيب القايمتين: المتساوي الأول، وبعده [[=>]]، وبعده [[<=]]. فلو الترتيب مهم، رتّب بعدها بـ [[Sort-Object]].` },
            { lvl: 'تطبيق', t: R`قارن فولدرين بـ [[-Property Name, Length]].`, done: R`الملف اللي اتغيّر حجمه بيظهر مرتين ([[<=]] و [[=>]])، والملف الناقص بيظهر مرة واحدة.`, sol: R`الـ lab: فولدر [[site]] فيه [[index.html]] و [[about.html]] و [[style.css]]، والنسخة [[site-copy]] فيها [[index.html]] زي ما هو و [[about.html]] اتعدّل ومفيهاش [[style.css]].

~~~powershell
Compare-Object (Get-ChildItem .\site -File) (Get-ChildItem .\site-copy -File) -Property Name, Length
~~~

~~~text الناتج (7.7 و 5.1)
Name       Length SideIndicator
----       ------ -------------
about.html     19 =>
about.html     16 <=
style.css       8 <=
~~~

**ليه بيشتغل:**

- [[-Property Name, Length]] معناها: الملف «هو هو» لو الاسم **والحجم** الاتنين زي بعض.
- [[about.html]] طلع **مرتين**: [[16]] بايت في الأصل ([[<=]]) و [[19]] في النسخة ([[=>]]). نفس الاسم بحجمين = اتغيّر.
- [[style.css]] طلع **مرة واحدة** بـ [[<=]]: موجود في الأصل بس، يعني ناقص من النسخة.
- [[index.html]] مطلعش خالص: الاسم والحجم زي بعض.

**الحدود:** ملف اتغيّر حرف فيه بنفس الحجم مش هيبان هنا. لده قارن [[Get-FileHash]] بـ [[-Property Hash]] (المشروع «باك أب بيتأكد من نفسه» بيعمل كده).` },
            { lvl: 'تحدي', t: R`قارن ملفين config سطر سطر، وطلّع السطور اللي اتغيّرت بس ومعاها رقم السطر.`, done: R`لو غيّرت سطرين بيطلعوا هما الاتنين برقمهم، ولو الملفين زي بعض مفيش ناتج والكود ٠.`, sol: R`[[Compare-Object]] مبيعرفش أرقام السطور، فبنديله إياها: كل سطر يبقى object فيه [[Line]] و [[Text]]، ونقارن على الاتنين.

~~~powershell compare-config.ps1
param([Parameter(Mandatory)][string]$Before, [Parameter(Mandatory)][string]$After)
function Get-NumberedLines([string]$Path) {
    $n = 0
    @(Get-Content $Path) | ForEach-Object { $n++; [pscustomobject]@{ Line = $n; Text = $_ } }
}
$diff = @(Compare-Object @(Get-NumberedLines $Before) @(Get-NumberedLines $After) -Property Line, Text)
$diff | Group-Object Line | Sort-Object { [int]$_.Name } | ForEach-Object {
    $old = $_.Group | Where-Object SideIndicator -eq '<='
    $new = $_.Group | Where-Object SideIndicator -eq '=>'
    [pscustomobject]@{
        Line   = [int]$_.Name
        Before = if ($old) { $old.Text } else { '(مفيش)' }
        After  = if ($new) { $new.Text } else { '(مفيش)' }
    }
} | Format-Table -AutoSize
exit ([int]($diff.Count -gt 0))
~~~

~~~powershell
Set-Content .\app.conf 'PORT=3000', 'DEBUG=false', 'DB_HOST=localhost', 'LOG=info'
Copy-Item .\app.conf .\app.new.conf
.\compare-config.ps1 .\app.conf .\app.new.conf; "exit=$LASTEXITCODE"
Set-Content .\app.new.conf 'PORT=8080', 'DEBUG=false', 'DB_HOST=db.lab.local', 'LOG=info'
.\compare-config.ps1 .\app.conf .\app.new.conf; "exit=$LASTEXITCODE"
Add-Content .\app.new.conf 'CACHE=on'
.\compare-config.ps1 .\app.conf .\app.new.conf; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (7.7 و 5.1)
exit=0

Line Before            After
---- ------            -----
   1 PORT=3000         PORT=8080
   3 DB_HOST=localhost DB_HOST=db.lab.local
exit=1

Line Before            After
---- ------            -----
   1 PORT=3000         PORT=8080
   3 DB_HOST=localhost DB_HOST=db.lab.local
   5 (مفيش)            CACHE=on
exit=1
~~~

**ليه بيشتغل:**

- **[[Get-NumberedLines]]** بيحوّل كل سطر لـ object رقمه [[Line]] ونصه [[Text]]. [[@(Get-Content ...)]] عشان ملف فيه سطر واحد يفضل array.
- **[[-Property Line, Text]]:** السطر اللي اتغيّر بيطلع مرتين بنفس الرقم ([[<=]] القديم و [[=>]] الجديد)، و [[Group-Object Line]] بيلمّهم في صف واحد فيه قبل وبعد.
- **[[Sort-Object { [int]$_.Name }]]:** اسم الجروب نص، فمن غير [[[int]]] السطر [[10]] كان هييجي قبل [[2]].
- **[[exit ([int]($diff.Count -gt 0))]]:** [[True]] ← [[1]] و [[False]] ← [[0]]. الملفين زي بعض = مفيش جدول وكود [[0]].

**الحد بتاعه:** لو زوّدت سطر في **النص**، كل السطور اللي بعده هتطلع متغيّرة لأن أرقامها زقّت. هنا [[git diff --no-index app.conf app.new.conf]] أذكى: بيلاقي السطر اللي اتزوّد بس.` },
          ],
          deep: {
            why: R`العين مبتلاقيش الملف الناقص في فولدر فيه ٣٠٠٠ صورة، ولا السطر اللي اتغيّر في config من ٢٠٠ سطر. [[Compare-Object]] بيطلّع الفرق بس، والفرق بيبقى object تقدر تعمل بيه حاجة: تنسخ الناقص، أو تبعت إيميل، أو تخرج بكود خطأ لو فيه فرق.`,
            how: R`[[Compare-Object -ReferenceObject $a -DifferenceObject $b]] (الاسمين دول هم الـ parameters اللي بيتملوا بالترتيب). لكل عنصر بيشوف هل فيه عنصر «يساويه» في القايمة التانية. «يساويه» يعني: لو فيه [[-Property]] كل الخصايص دي متساوية، ولو مفيش يبقى القيمة نفسها لو نص أو رقم، أو ناتج [[ToString()]] لو object.

وده سبب الفرق بين 7 و 5.1 في الملفات: [[FileInfo.ToString()]] في .NET الجديد (اللي تحت 7) بيرجّع المسار الكامل، وفي .NET Framework (تحت 5.1) بيرجّع الاسم. فـ [[Compare-Object $src $bak]] في 7 طلّع **التمن ملفات** كلهم مختلفين، وفي 5.1 طلّع [[old.jpg]] و [[c.jpg]] بس (وفوّت [[d.jpg]] اللي اتغيّر).

المقارنة بتستخدم [[-eq]] بتاع PowerShell، فهي مش حساسة للحروف الكبيرة والصغيرة. والنتيجة مش بترتيب الملف: الـ [[=>]] بتطلع الأول وبعدها [[<=]]. وعشان تعرف المحتوى اتغيّر حتى لو الحجم زي بعض: [[Get-FileHash]] لكل فولدر وقارن بـ [[-Property Hash]].`,
            when: R`باك أب: الأصل والنسخة بـ [[-Property Name]] وبعدها بـ [[Hash]]. Config: [[Get-Content]] للملفين. قبل وبعد تسطيب أو سكربت: خد لقطة ([[Get-Service]] أو البرامج المتسطّبة أو [[$env:Path -split ';']]) واحفظها بـ [[Export-Csv]]، وقارن بعدين. ولما الملفات نصوص طويلة ومحتاج رقم السطر، [[git diff --no-index]] أوضح.`,
            mistakes: R`تقارن objects من غير [[-Property]] (في 7 كل حاجة بتطلع مختلفة). أو تعكس الترتيب فتقرا [[<=]] و [[=>]] بالعكس. أو تبعت [[$null]] فيقع بـ «Cannot bind argument to parameter 'ReferenceObject' because it is null». أو تقارن لقطة من CSV بلقطة live: CSV بيحوّل [[$null]] لنص فاضي، و [[Compare-Object]] بيعتبرهم مختلفين، فبيطلع فروق مش موجودة.`
          },
          teach: R`## الفكرة: قايمتين، والفرق بس

[[Compare-Object]] بياخد الأصل والتانية، ويقولك لكل عنصر هو في أنهي ناحية. كل اللي تحت اتشغّل في PowerShell 7.7 و 5.1 على ملفات الـ lab:

~~~text الـ lab
photos\   a.jpg  b.jpg  c.jpg  d.jpg
backup\   a.jpg  b.jpg         d.jpg (اتغيّر)  old.jpg
~~~

---

## ١. قارن أسامي: [[SideIndicator]]

~~~powershell
$src = Get-ChildItem .\photos -File
$bak = Get-ChildItem .\backup -File
Compare-Object $src.Name $bak.Name
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
InputObject SideIndicator
----------- -------------
old.jpg     =>
c.jpg       <=
~~~

| العلامة | معناها | في المثال |
|---|---|---|
| [[<=]] | في الأصل (الأولى) بس | [[c.jpg]] ناقص من الباك أب |
| [[=>]] | في التانية بس | [[old.jpg]] زيادة في الباك أب |
| [[==]] | في الاتنين، بيظهر مع [[-IncludeEqual]] بس | [[a.jpg]] و [[b.jpg]] و [[d.jpg]] |

**افتكرها كده:** السهم بيشاور على الناحية اللي العنصر **موجود** فيها. الأصل شمال، والتانية يمين.

و [[InputObject]] هو العنصر نفسه. اسم العمود ده ثابت لما بتقارن قيم من غير [[-Property]].

~~~powershell
Compare-Object $src.Name $bak.Name -IncludeEqual
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
InputObject SideIndicator
----------- -------------
a.jpg       ==
b.jpg       ==
d.jpg       ==
old.jpg     =>
c.jpg       <=
~~~

[[d.jpg]] طلع [[==]] رغم إن محتواه اتغيّر: إحنا بنقارن **أسامي**. الخطوة الجاية بتحل ده.

---

## ٢. قارن objects: [[-Property]]

~~~powershell
Compare-Object $src $bak -Property Name, Length
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
Name    Length SideIndicator
----    ------ -------------
d.jpg       16 =>
old.jpg      9 =>
c.jpg        7 <=
d.jpg        7 <=
~~~

دلوقتي «نفس الملف» = نفس الاسم **ونفس الحجم**. [[d.jpg]] طلع مرتين: ٧ بايت في الأصل و ١٦ في الباك أب. (الـ ٧ = [[d.jpg]] خمس حروف + سطر جديد [[\r\n]] بايتين.)

### من غير [[-Property]]: الفرق بين 7 و 5.1

~~~powershell
Compare-Object $src $bak
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
InputObject                               SideIndicator
-----------                               -------------
C:\Users\student\lab\power\backup\a.jpg   =>
C:\Users\student\lab\power\backup\b.jpg   =>
C:\Users\student\lab\power\backup\d.jpg   =>
C:\Users\student\lab\power\backup\old.jpg =>
C:\Users\student\lab\power\photos\a.jpg   <=
C:\Users\student\lab\power\photos\b.jpg   <=
C:\Users\student\lab\power\photos\c.jpg   <=
C:\Users\student\lab\power\photos\d.jpg   <=
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
InputObject SideIndicator
----------- -------------
old.jpg     =>
c.jpg       <=
~~~

> **مفاجأة:** نفس الأمر بنتيجتين. من غير [[-Property]]، PowerShell بيقارن [[ToString()]] بتاع الملف: في 7 ده المسار الكامل (فولدرين مختلفين = كل حاجة مختلفة)، وفي 5.1 الاسم بس (وفوّت [[d.jpg]] اللي اتغيّر). **مع الـ objects اكتب [[-Property]] دايمًا.**

---

## ٣. خد الملفات نفسها: [[-PassThru]]

~~~powershell
Compare-Object $src $bak -Property Name -PassThru |
    Where-Object SideIndicator -eq '<=' |
    Select-Object Name, FullName
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
Name  FullName
----  --------
c.jpg C:\Users\student\lab\power\photos\c.jpg
~~~

من غير [[-PassThru]] بيرجعلك object صغير فيه [[Name]] و [[SideIndicator]] بس. ومعاه بيرجّع الـ **FileInfo الأصلي** وزوّد عليه خاصية [[SideIndicator]] (اتأكدت بـ [[Get-Member]]: النوع [[System.IO.FileInfo]] و [[SideIndicator]] جواه NoteProperty). فتقدر تكمّل بيه على طول:

~~~powershell
Compare-Object $src $bak -Property Name -PassThru |
    Where-Object SideIndicator -eq '<=' |
    Copy-Item -Destination .\backup -WhatIf
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
What if: Performing the operation "Copy File" on target "Item: C:\Users\student\lab\power\photos\c.jpg Destination: C:\Users\student\lab\power\backup\c.jpg".
~~~

[[-WhatIf]] بيوريك اللي هيتنسخ من غير ما ينسخ. شيله لما تتأكد.

---

## ٤. المحتوى اتغيّر؟ قارن الـ hash

الحجم ممكن يفضل زي ما هو والمحتوى يتغيّر. [[Get-FileHash]] بيدّي بصمة للمحتوى (درس «Get-FileHash»):

~~~powershell
$h1 = $src | Get-FileHash
$h2 = $bak | Get-FileHash
Compare-Object $h1 $h2 -Property Hash -PassThru |
    Select-Object SideIndicator, @{ n = 'Name'; e = { Split-Path $_.Path -Leaf } }
~~~

- [[@{ n = 'Name'; e = { ... } }]] عمود محسوب: [[n]] اسم العمود و [[e]] الـ expression. [[Split-Path -Leaf]] بياخد اسم الملف من المسار.

~~~text اتشغّل فعلًا · 7.7 و 5.1
SideIndicator Name
------------- ----
=>            d.jpg
=>            old.jpg
<=            c.jpg
<=            d.jpg
~~~

اسم موجود في الناحيتين = الملف موجود بس محتواه اتغيّر.

---

## ٥. ملفين config

~~~powershell
Compare-Object (Get-Content .\before.env) (Get-Content .\after.env)
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
InputObject SideIndicator
----------- -------------
PORT=8080   =>
CACHE=on    =>
PORT=3000   <=
~~~

كل سطر عنصر. السطر اللي قيمته اتغيّرت بيطلع مرتين (القديم [[<=]] والجديد [[=>]])، والجديد خالص بيطلع [[=>]] بس. والترتيب مش ترتيب الملف، ومفيش أرقام سطور؛ لو محتاجها استخدم [[git diff --no-index before.env after.env]].

---

## ٦. قبل وبعد: لقطة متغير [[PATH]]

~~~powershell
$before = $env:Path -split ';'
$env:Path += ';C:\tools\demo'
Compare-Object $before ($env:Path -split ';')
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
InputObject   SideIndicator
-----------   -------------
C:\tools\demo =>
~~~

[[-split ';']] بيقسّم الـ PATH لمسارات. ونفس الفكرة بعد تسطيب برنامج: خد لقطة قبله وبعده وقارن. (التعديل هنا في الجلسة دي بس.)

### فخ: لقطة CSV ولقطة live

جرّبت أحفظ البرامج المتسطّبة في CSV وأقارنها بنفس القايمة live **من غير ما أسطّب حاجة**، وطلع فروق! (في آخر تشغيل في 7.7: برنامج واحد بس، وطلع فرقين: [[<=]] و [[=>]]، والعدد عندك حسب برامجك.) السبب: برامج مالهاش [[DisplayVersion]]، والـ live بيرجّع [[$null]] والـ CSV بيرجّع نص فاضي [['']]. وده نفسه:

~~~powershell
Compare-Object @([pscustomobject]@{ v = '' }) @([pscustomobject]@{ v = $null }) -Property v
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
v SideIndicator
- -------------
  =>
  <=
~~~

**الحل:** قارن CSV بـ CSV. احفظ اللقطة التانية بـ [[Export-Csv]] كمان واقراها بـ [[Import-Csv]]: نفس القايمتين طلعوا [[0]] فرق.

---

## ٧. حاجات تانية

~~~text اتشغّل فعلًا · 7.7 و 5.1
Compare-Object 'A.jpg' 'a.jpg'                → ولا حاجة (مش حساس للحروف)
Compare-Object 'A.jpg' 'a.jpg' -CaseSensitive → a.jpg =>   A.jpg <=
Compare-Object $null @('x')                   → Cannot bind argument to parameter 'ReferenceObject' because it is null.
Compare-Object @() $bak.Name                  → كل الأسامي بـ =>
~~~

[[Get-ChildItem]] على فولدر فاضي بيرجّع [[$null]]، فلفّه في [[@( )]] عشان يبقى قايمة فاضية بدل [[$null]].

---

## ٨. كل الـ parameters: الاتنين، والمتساوي، والترتيب

~~~powershell
$before = 'api', 'web', 'db', 'cache'
$after  = 'api', 'web', 'queue', 'db'
Compare-Object -ReferenceObject $before -DifferenceObject $after | ForEach-Object { "$($_.SideIndicator) $($_.InputObject)" }
Compare-Object $before $after -IncludeEqual | ForEach-Object { "$($_.SideIndicator) $($_.InputObject)" }
(Compare-Object $before $after -IncludeEqual -ExcludeDifferent).InputObject -join ', '
$a = 1..6; $b = 6, 1, 2, 3, 4, 5
@(Compare-Object $a $b).Count
@(Compare-Object $a $b -SyncWindow 0).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
=> queue
<= cache
== api
== web
== db
=> queue
<= cache
api, web, db
0
12
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Compare-Object -ReferenceObject $before]] | اللستة «الأصل»: اللي موجود فيها بس بيطلع بـ [[<=]] ([[cache]] اتشال). ده أول واحد لو كتبتهم من غير أسماء | النسخة القديمة: قايمة الخدمات امبارح، ملف الإعدادات قبل التعديل |
| [[Compare-Object -DifferenceObject $after]] | اللستة الجديدة: اللي فيها بس بيطلع بـ [[=>]] ([[queue]] اتضاف) | النسخة الحالية اللي بتقارنها بالأصل: خدمات النهارده، أو الملف بعد التعديل |
| [[Compare-Object -IncludeEqual]] | بيطلّع المشترك كمان بـ [[==]]. من غيره بيطلع الفرق بس | تقرير كامل: إيه اللي فضل وإيه اللي اتغيّر |
| [[Compare-Object -ExcludeDifferent]] | بيشيل الفروق ويسيب المشترك بس (مع [[-IncludeEqual]]) | «إيه الموجود في الاتنين؟»: برامج متسطبة على جهازين، يوزرز في جروبين |
| [[Compare-Object -SyncWindow 0]] | [[Compare-Object]] بيدوّر على كل عنصر في عدد عناصر حواليه في اللستة التانية (الافتراضي [[[int32]::MaxValue]] حسب صفحة Compare-Object في دليل Microsoft، يعني بيدوّر في اللستة كلها، وده أدق بس أبطأ في اللستات الكبيرة)، فـ [[1..6]] و [[6,1,2,3,4,5]] (نفس الأرقام بترتيب تاني) طلعوا من غير ولا فرق. [[0]] بيقارن مكان بمكان، فطلعت 12 سطر فرق (6 من كل ناحية) | لما الترتيب نفسه هو المهم، زي سطور ملف لازم تفضل بنفس الترتيب |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| الناقص من التانية | [[Where-Object SideIndicator -eq '<=']] |
| الزيادة في التانية | [[Where-Object SideIndicator -eq '=>']] |
| المتطابق كمان | [[-IncludeEqual]] (بيطلع [[==]]) |
| objects | [[-Property Name, Length]] دايمًا |
| الـ objects الأصلية | [[-PassThru]] |
| المحتوى اتغيّر | [[Get-FileHash]] و [[-Property Hash]] |

- الأصل الأول، والسهم بيشاور على الناحية اللي العنصر فيها.
- من غير [[-Property]] النتيجة بتختلف بين 7 و 5.1.
- مش حساس للحروف ولا للترتيب، و [[$null]] بيوقّعه.`,
          sol: R`كل ده اتشغّل فعلًا في 7.7 و 5.1 على ملفات الـ lab. الـ hash بيطلّع [[d.jpg]] في الناحيتين (المحتوى اتغيّر) و [[old.jpg]] بـ [[=>]] و [[c.jpg]] بـ [[<=]]. ومن غير [[-Property]]: في 7 التمن ملفات كلهم مختلفين بالمسار الكامل، وفي 5.1 [[old.jpg]] و [[c.jpg]] بس.`,
          solCode: R`$h1 = Get-ChildItem .\photos -File | Get-FileHash
$h2 = Get-ChildItem .\backup -File | Get-FileHash
Compare-Object $h1 $h2 -Property Hash -PassThru |
    Select-Object SideIndicator, @{ n = 'Name'; e = { Split-Path $_.Path -Leaf } }

# SideIndicator Name
# ------------- ----
# =>            d.jpg
# =>            old.jpg
# <=            c.jpg
# <=            d.jpg`
        },

        {
          cmd: "Set-StrictMode",
          pre: ["ps/-ErrorAction و $Error", "ps/array و hashtable", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: Set-StrictMode", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/set-strictmode" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: about_Scopes", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scopes" },
            { t: "Microsoft Learn: about_Requires", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_requires" },
          ],
          title: "غلطة إملا متعدّيش ساكتة",
          learn: R`تشوف إزاي غلطة في اسم متغير بتدّي [[$null]] من غير أي error وبتخلي السكربت يشتغل على الحاجة الغلط، وتقفلها بـ [[Set-StrictMode -Version Latest]] و [[$ErrorActionPreference = 'Stop']].`,
          out: R`أول سطرين تحطهم في أي سكربت، وتعرف كل واحد بيمسك إيه.`,
          use: {
            work: R`سكربت تنضيف فيه [[$logDri]] بدل [[$logDir]]: من غير strict mode بيمسح ملفات الفولدر اللي انت واقف فيه بدل فولدر اللوجات، ومعاه بيقع في نفس السطر.`,
            prog: R`نفس فكرة [[set -u]] في bash و [[strict]] في JavaScript و TypeScript الـ strict: الغلطة تبان وانت بتكتب مش وهي بتبوّظ.`,
            cs: R`Fail fast: البرنامج اللي بيقع أول ما يلاقي حاجة غلط أسهل يتصلّح بكتير من اللي بيكمّل بقيمة غلط وبيبوّظ حاجة بعد ١٠٠ سطر.`,
          },
          desc: R`في PowerShell، متغير مش موجود قيمته [[$null]] **من غير أي error**، و property مش موجودة برضه [[$null]]. فغلطة إملا واحدة ([[$logDri]] بدل [[$logDir]]) بتعدّي ساكتة، والسكربت بيكمّل بـ [[$null]] ويعمل حاجة غلط. [[Set-StrictMode -Version Latest]] بيحوّل الحاجات دي لـ errors.

[[Set-StrictMode -Version]] بياخد رقم، وكل رقم بيمسك أكتر:

• [[1.0]]: متغير مااتعرّفش.
• [[2.0]]: اللي قبله + متغير مش متعرّف جوه نص [["..."]] + property مش موجودة + نداء دالة بأقواس وفواصل [[f(1, 2)]].
• [[3.0]]: اللي قبله + index برا الـ array ([[$arr[10]]]).
• [[Latest]]: أعلى رقم في نسختك (3.0 في 5.1 و 7.7 حسب الـ docs، واتجرّب إنه بيمسك نفس اللي 3.0 بيمسكه).

ومعاه [[$ErrorActionPreference = 'Stop']]: أوامر كتير لما تفشل بتطبع error أحمر **وتكمّل** للسطر اللي بعده (non-terminating). [[Stop]] بيخلي أي error يوقّف السكربت أو يروح للـ [[catch]].

الاتنين بيمسكوا حاجات مختلفة: الأول غلطاتك في الكود، والتاني فشل الأوامر وهي شغالة. فأي سكربت جد بيبدأ بالاتنين.

[[Set-StrictMode]] بيأثر على الـ scope اللي اتكتب فيه واللي جواه بس. في سكربت بيخلص مع السكربت ومبيأثرش على الترمنال بتاعك.`,
          example: R`Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$logDir = Join-Path $PSScriptRoot 'logs'
Get-ChildItem $logDri -Filter *.log | Remove-Item -WhatIf
'done'`,
          lines: [
            R`[[Set-StrictMode]] بيشغّل الوضع الصارم، و [[-Version Latest]] بأعلى مستوى في النسخة اللي شغّالة. من دلوقتي متغير مش متعرّف أو property مش موجودة أو index برا الـ array = error بيوقّف السطر بدل [[$null]] ساكت.`,
            R`[[$ErrorActionPreference]] متغير بيقول لكل الأوامر تعمل إيه لما تفشل، والافتراضي [[Continue]] (اطبع error وكمّل). [[Stop]] بيحوّل أي فشل لـ error بيوقّف السكربت، فميكمّلش على نتيجة ناقصة. الاتنين بيبقوا أول سطرين في أي سكربت.`,
            R`[[Join-Path]] بيركّب مسار فولدر [[logs]] جنب السكربت: [[$PSScriptRoot]] فولدر ملف السكربت نفسه (مش الفولدر اللي انت واقف فيه). النتيجة في [[$logDir]]، بحرف [[r]] في الآخر.`,
            R`**الغلطة:** [[$logDri]] بدل [[$logDir]] (حرفين اتبدّلوا). من غير strict mode ده [[$null]]، و [[Get-ChildItem $null]] بيجيب ملفات **الفولدر اللي انت واقف فيه**، فـ [[Remove-Item]] كان هيمسحها. اتجرّب: طلع What if على [[strict\app.log]] و [[strict\notes.log]] بدل [[logs\old.log]]. ومع strict mode السطر بيقع بـ «The variable '$logDri' cannot be retrieved because it has not been set». و [[-WhatIf]] هنا عشان التجربة متمسحش حاجة.`,
            R`سطر بيأكد إن السكربت وصل للآخر. من غير strict mode بيطبع [[done]] بعد ما «مسح» الملفات الغلط، فشكله نجح. ومع strict mode مبيوصلوش، لأن [[Stop]] وقّف السكربت عند الـ error (كود الخروج [[1]]).`,
          ],
          try: R`اعمل فولدر [[strict]] فيه [[app.log]] و [[logs\old.log]]، واحفظ المثال [[clean.ps1]] جواه، واقف في الفولدر وشغّله. بعدها امسح سطر [[Set-StrictMode]] وشغّله تاني وشوف الـ What if على أنهي ملفات. وفي الآخر صلّح الاسم لـ [[$logDir]].`,
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`pwsh`, run: R`Set-StrictMode -Version Latest
try { $nmae = "x"; $name } catch { $_.FullyQualifiedErrorId }`, expect: [R`VariableIsUndefined`] },
            { os: [R`windows`], sh: R`powershell`, run: R`Set-StrictMode -Version Latest
try { $nmae = "x"; $name } catch { $_.FullyQualifiedErrorId }`, expect: [R`VariableIsUndefined`] },
          ],
          practice: [
            { lvl: 'سريع', t: R`اكتب [[$nmae = 'x'; $name]]، مرة من غير strict mode ومرة بعد [[Set-StrictMode -Version Latest]].`, done: R`من غيره مبيطبعش حاجة ومبيشتكيش، ومعاه بيطلع error فيه اسم المتغير الغلط.`, sol: R`~~~powershell
$nmae = 'x'; $name; "اتطبع: [$name]"
Set-StrictMode -Version Latest
$nmae = 'x'; $name
~~~

~~~text الناتج (7.7 و 5.1)
اتطبع: []
The variable '$name' cannot be retrieved because it has not been set.
~~~

(اتشغّلوا جوه [[& { }]] كل واحد لوحده عشان strict mode ميفضلش شغال بعدها.)

**اللي حصل:** من غير strict mode، [[$name]] (اللي مااتعرّفش لأننا كتبنا [[$nmae]]) قيمته [[$null]]: السطر التاني مطبعش حاجة، والتالت طبع أقواس فاضية، ومفيش ولا تحذير. ومع [[Set-StrictMode -Version Latest]] نفس السطر وقع، والرسالة فيها اسم المتغير اللي اتقرا ([[$name]])، فتعرف تدوّر على مين.` },
            { lvl: 'تطبيق', t: R`اقرا خاصية مش موجودة ([[$obj.Nmae]]) تحت [[-Version 1]] وبعدين تحت [[Latest]].`, done: R`[[-Version 1]] بيعدّيها و [[Latest]] بيمسكها، وتقدر تقول ليه.`, sol: R`~~~powershell
$obj = [pscustomobject]@{ Name = 'nour' }
& { Set-StrictMode -Version 1;      "[$($obj.Nmae)] عدّت" }
& { Set-StrictMode -Version Latest; "[$($obj.Nmae)] عدّت" }
~~~

~~~text الناتج (7.7 و 5.1)
[] عدّت
The property 'Nmae' cannot be found on this object. Verify that the property exists.
~~~

**ليه:** كل رقم في [[-Version]] مجموعة قواعد. [[1]] بيمسك المتغيرات اللي مااتعرّفتش **بس**، و [[$obj]] متعرّف، فقراية [[.Nmae]] منه عدّت وطلعت [[$null]]. قاعدة الـ property المش موجودة اتضافت في [[2.0]]، و [[Latest]] فيه كل القواعد، فمسكها. عشان كده [[Latest]] (أو [[3.0]]) هو اللي تكتبه في سكربتاتك.` },
            { lvl: 'تحدي', t: R`سكربت بيستخدم [[.Count]] على نتيجة ممكن تبقى صفر أو عنصر واحد أو كتير. شغّله تحت strict mode وصلّحه بـ [[@( )]].`, done: R`بيشتغل صح في التلات حالات، ومفيش ولا error.`, sol: R`الـ lab: تلات فولدرات فيهم صفر وواحد وتلات ملفات لوج.

~~~powershell
Set-StrictMode -Version Latest
'--- قبل التصليح'
foreach ($d in 'c0', 'c1', 'c3') {
    $logs = Get-ChildItem ".\$d" -Filter *.log
    try { "$__{d}: $($logs.Count) ملف" } catch { "$__{d}: ERR $($_.Exception.Message)" }
}
'--- بعد التصليح بـ @( )'
foreach ($d in 'c0', 'c1', 'c3') {
    $logs = @(Get-ChildItem ".\$d" -Filter *.log)
    "$__{d}: $($logs.Count) ملف"
}
~~~

~~~text الناتج (7.7 و 5.1)
--- قبل التصليح
c0: ERR The property 'Count' cannot be found on this object. Verify that the property exists.
c1: ERR The property 'Count' cannot be found on this object. Verify that the property exists.
c3: 3 ملف
--- بعد التصليح بـ @( )
c0: 0 ملف
c1: 1 ملف
c3: 3 ملف
~~~

**ليه:** [[Get-ChildItem]] بيرجّع حاجات مختلفة حسب العدد: مفيش = [[$null]]، واحد = object واحد ([[FileInfo]])، كتير = array. [[.Count]] موجودة على الـ array بس، وتحت strict mode قرايتها من [[$null]] أو من object واحد بتقع. [[@( ... )]] بيحوّل التلات حالات لـ array دايمًا ([[@($null)]] = array فاضي)، فـ [[.Count]] بتشتغل صح في الكل.

**القاعدة:** أي نتيجة ممكن تبقى صفر أو واحد أو كتير، لفّها في [[@( )]] وانت بتحطها في المتغير، مش وانت بتقرا [[.Count]].` },
          ],
          flag: "script",
          deep: {
            why: R`PowerShell اتعمل عشان تكتب فيه أوامر بسرعة في الترمنال، فبيسامح: متغير مش موجود = [[$null]] و property غلط = [[$null]]. ده مريح في سطر واحد وخطر في سكربت ٢٠٠ سطر، لأن [[$null]] بيمشي في الكود ويتحوّل لحاجة تانية: مسار فاضي = الفولدر الحالي، وشرط فاضي = False، ورقم فاضي = 0. وبتكتشف الغلطة لما تلاقي النتيجة غلط، مش في السطر اللي فيه الغلطة.`,
            how: R`الأرقام بتاعة [[-Version]] مش نسخ PowerShell، دي مستويات القواعد. جرّبت كل مستوى على خمس غلطات في 7.7 و 5.1 (نفس النتيجة بالظبط):

[[Off]]: الخمسة عدّوا. [[1.0]]: مسك المتغير المش متعرّف بس (و [["hi $usr"]] جوه نص عدّى). [[2.0]]: زوّد المتغير جوه النص، و property غلط ([[$user.Nmae]]: «The property 'Nmae' cannot be found on this object»)، و [[f(1, 2)]] («The function or command was called as if it were a method»). [[3.0]] و [[Latest]]: زوّدوا [[$arr[10]]] («Index was outside the bounds of the array»).

[[Latest]] معناها أعلى مستوى في النسخة اللي بتشغّل، ولو نسخة جاية زوّدت مستوى، سكربتك هيبقى أصرم لوحده. لو عايز السلوك ثابت، اكتب [[3.0]].

[[$ErrorActionPreference = 'Stop']] حاجة تانية: بيخلي الـ non-terminating errors (زي [[Get-Item]] لملف مش موجود) توقّف. بس مبيأثرش على البرامج الخارجية: [[cmd /c exit 3]] كمّل عادي في الاتنين. في 7.4 وأحدث فيه [[$PSNativeCommandUseErrorActionPreference = $true]]، ومعاه نفس الأمر طلّع «Program "cmd.exe" ended with non-zero exit code: 3» واتمسك في [[catch]]. وفي 5.1 المتغير ده مالوش تأثير.`,
            when: R`أول سطرين في أي ملف [[.ps1]] بتحفظه: [[Set-StrictMode -Version Latest]] و [[$ErrorActionPreference = 'Stop']]. وفي الموديولات جوه كل [[.psm1]]. ومتحطوش في [[$PROFILE]]: هيبوّظ موديولات وأوامر مكتوبة من غيره، وانت بتكتب في الترمنال محتاج التسامح.`,
            mistakes: R`تفتكر [[Set-StrictMode]] بيمسك غلطات الإملا في أسماء الأوامر (لأ: دي كانت بتقع من الأول). أو تستخدم [[.Count]] على حاجة ممكن تبقى عنصر واحد: مع strict mode [[$one.Count]] و [[$null.Count]] بيقعوا بـ «The property 'Count' cannot be found» في 5.1 و 7.7؛ الحل [[@($x).Count]]. أو [[$hash.key]] لمفتاح مش موجود (بيقع)، والحل [[$hash['key']]] أو [[ContainsKey()]]. أو تفتكر [[Stop]] بيوقّف لما [[git]] أو [[npm]] يفشل (لأ، افحص [[$LASTEXITCODE]]).`
          },
          teach: R`## الفكرة: [[$null]] الساكت

~~~powershell
$user = [pscustomobject]@{ Name = 'nour'; Port = 8080 }
$user.Nmae
$usr.Name
~~~

السطرين التانيين فيهم غلطة إملا (property و متغير)، والاتنين **مبيطبعوش حاجة ومبيقولوش حاجة**. ده سلوك PowerShell الافتراضي. اتشغّل كل اللي تحت في PowerShell 7.7 و 5.1، والنتيجة نفسها في الاتنين إلا لو مكتوب غير كده.

---

## ١. الغلطة اللي بتمسح الملفات الغلط

~~~powershell clean.ps1 (من غير strict mode)
$ErrorActionPreference = 'Stop'
$logDir = Join-Path $PSScriptRoot 'logs'
Get-ChildItem $logDri -Filter *.log | Remove-Item -WhatIf
'done'
~~~

الفولدر:

~~~text
strict\
  app.log
  notes.log
  clean.ps1
  logs\
    old.log      ← ده اللي المفروض يتمسح
~~~

وانت واقف في [[strict]] وبتشغّل [[.\clean.ps1]]:

~~~text اتشغّل فعلًا · 7.7 و 5.1
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\app.log".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\notes.log".
done
~~~

خطوة خطوة:

1. [[$logDri]] مش متعرّف ← قيمته [[$null]]، من غير error.
2. [[Get-ChildItem $null -Filter *.log]] = [[Get-ChildItem -Filter *.log]] ← ملفات **الفولدر الحالي**.
3. [[Remove-Item]] كان هيمسحهم، و [[old.log]] اللي كان المفروض يتمسح سليم.
4. [[done]]، فالسكربت شكله نجح.

[[$ErrorActionPreference = 'Stop']] ماعملش حاجة، لأن مفيش حاجة **فشلت**: كل أمر اشتغل صح على قيمة غلط.

---

## ٢. نفس السكربت بـ [[Set-StrictMode]]

~~~powershell clean.ps1
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$logDir = Join-Path $PSScriptRoot 'logs'
Get-ChildItem $logDri -Filter *.log | Remove-Item -WhatIf
'done'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (كود الخروج 1)
InvalidOperation: C:\Users\student\lab\power\strict\clean.ps1:4
Line |
   4 |  Get-ChildItem $logDri -Filter *.log | Remove-Item -WhatIf
     |                ~~~~~~~
     | The variable '$logDri' cannot be retrieved because it has not been set.
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (كود الخروج 1)
The variable '$logDri' cannot be retrieved because it has not been set.
At C:\Users\student\lab\power\strict\clean.ps1:4 char:15
+ Get-ChildItem $logDri -Filter *.log | Remove-Item -WhatIf
+               ~~~~~~~
    + CategoryInfo          : InvalidOperation: (logDri:String) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : VariableIsUndefined
~~~

اقرا الرسالة: رقم السطر ([[:4]] في 7 و [[char:15]] في 5.1 يعني الحرف رقم ١٥)، والـ [[~~~~~~~]] تحت المتغير نفسه بالظبط. ولا ملف اتلمس، و [[done]] مااتطبعتش.

وبعد ما تصلّح [[$logDri]] لـ [[$logDir]]:

~~~text اتشغّل فعلًا · 7.7 و 5.1
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\logs\old.log".
done
~~~

---

## ٣. المستويات: كل رقم بيمسك إيه

جرّبت خمس غلطات تحت كل مستوى:

~~~powershell
$user = [pscustomobject]@{ Name = 'nour'; Port = 8080 }
$arr  = 1, 2, 3
$usr.Name                          # متغير مش متعرّف
"hi $usr"                          # متغير مش متعرّف جوه نص
$user.Nmae                         # property مش موجودة
$arr[10]                           # index برا الـ array
function f($a, $b) { "$a|$b" }; f(1, 2)   # نداء دالة بأقواس وفاصلة
~~~

| الغلطة | Off | 1.0 | 2.0 | 3.0 و Latest |
|---|---|---|---|---|
| [[$usr.Name]] | [[$null]] | **error** | **error** | **error** |
| [["hi $usr"]] | [[hi ]] | [[hi ]] | **error** | **error** |
| [[$user.Nmae]] | [[$null]] | [[$null]] | **error** | **error** |
| [[$arr[10]]] | [[$null]] | [[$null]] | [[$null]] | **error** |
| [[f(1, 2)]] | [[1 2 بس]] | [[1 2 بس]] | **error** | **error** |

~~~text الرسايل (اتشغّل فعلًا · 7.7 و 5.1 نفس النص)
The variable '$usr' cannot be retrieved because it has not been set.
The property 'Nmae' cannot be found on this object. Verify that the property exists.
Index was outside the bounds of the array.
The function or command was called as if it were a method. Parameters should be separated by spaces. For information about parameters, see the about_Parameters Help topic.
~~~

الغلطة الأخيرة مهمة لو جاي من لغة تانية: [[f(1, 2)]] في PowerShell معناها «ابعت array فيها ١ و ٢ كأول parameter»، فـ [[$a]] بيبقى [[1 2]] و [[$b]] فاضي. الصح [[f 1 2]].

> [[Latest]] = أعلى مستوى في النسخة اللي بتشغّل (٣ في 5.1 و 7.7 حسب الـ docs، والجدول فوق بيأكد إن الاتنين مسكوا نفس الغلطات). لو عايز سكربت سلوكه ثابت حتى في نسخ جاية، اكتب [[-Version 3.0]].

---

## ٤. فخاخ strict mode نفسه

~~~powershell
Set-StrictMode -Version Latest
$one = 5
$one.Count
$null.Count
@($one).Count
$h = @{ a = 1 }
$h.b
$h['b']
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
$one.Count    → The property 'Count' cannot be found on this object. Verify that the property exists.
$null.Count   → The property 'Count' cannot be found on this object. Verify that the property exists.
@($one).Count → 1
$h.b          → The property 'b' cannot be found on this object. Verify that the property exists.
$h['b']       → (فاضي، من غير error)
~~~

- [[.Count]] على قيمة واحدة بيقع. وده بيحصل كتير: [[Get-ChildItem]] بيرجّع object واحد لو فيه ملف واحد. الحل [[@( ... ).Count]] دايمًا.
- مفتاح مش موجود في hashtable بالنقطة بيقع، وبالأقواس لأ. أو اسأل الأول بـ [[$h.ContainsKey('b')]].

---

## ٥. [[$ErrorActionPreference = 'Stop']]: النص التاني

~~~powershell
Get-Item .\nothere.txt
'after 1 (continue)'
$ErrorActionPreference = 'Stop'
try { Get-Item .\nothere.txt; 'after 2' } catch { 'caught: ' + $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (من ملف eap.ps1)
Get-Item: C:\Users\student\lab\power\eap.ps1:1
Line |
   1 |  Get-Item .\nothere.txt
     |  ~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path 'C:\Users\student\lab\power\nothere.txt' because it does not exist.
after 1 (continue)
caught: Cannot find path 'C:\Users\student\lab\power\nothere.txt' because it does not exist.
~~~

- من غير [[Stop]]: error أحمر **وكمّل** ([[after 1]] اتطبعت).
- مع [[Stop]]: نفس الـ error راح للـ [[catch]] و [[after 2]] مااتطبعتش.

**البرامج الخارجية مختلفة:** [[cmd /c exit 3]] كمّل عادي حتى مع [[Stop]] في الاتنين. في 7.4 وأحدث:

~~~powershell
$PSNativeCommandUseErrorActionPreference = $true
try { cmd /c exit 3; 'continued' } catch { 'caught: ' + $_.Exception.Message }
~~~

~~~text اتشغّل فعلًا
PowerShell 7.7:  caught: Program "cmd.exe" ended with non-zero exit code: 3 (0x00000003).
Windows PowerShell 5.1:  continued
~~~

في 5.1 افحص [[$LASTEXITCODE]] بعد كل برنامج خارجي (درس «$LASTEXITCODE»).

---

## ٦. النطاق: بيخلص مع السكربت

~~~powershell
& { Set-StrictMode -Version Latest; try { $nope } catch { 'inside: ERR' } }
"outside: [$nope] no error"
~~~

~~~text اتشغّل فعلًا · 7.7 و 5.1
inside: ERR
outside: [] no error
~~~

[[Set-StrictMode]] بيأثر على الـ scope اللي اتكتب فيه واللي جواه. [[& { }]] scope لوحده، وكذلك ملف السكربت. فحطّه في أول السكربت وهو مش هيبوّظ الترمنال بتاعك بعد ما يخلص.

---

## الخلاصة: أول سطور أي سكربت

~~~powershell
#Requires -Version 5.1
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
~~~

| السطر | بيمسك إيه |
|---|---|
| [[#Requires -Version 5.1]] | السكربت مش هيشتغل على نسخة أقدم |
| [[Set-StrictMode -Version Latest]] | غلطاتك في الكود: متغير أو property أو index غلط |
| [[$ErrorActionPreference = 'Stop']] | فشل الأوامر وهي شغالة: ملف مش موجود، أو صلاحية ناقصة |
| [[$LASTEXITCODE]] بعد كل برنامج خارجي | فشل [[git]] و [[npm]] وأي exe (أو [[$PSNativeCommandUseErrorActionPreference]] في 7.4+) |

- [[$null]] الساكت أخطر من الـ error: الأول بيبوّظ، والتاني بيقولك فين.
- مع strict mode: [[@( ).Count]] و [[$h['key']]].
- مش في [[$PROFILE]]؛ في السكربتات بس.`,
          sol: R`اتشغّل فعلًا في 7.7 و 5.1. من غير strict mode: What if على [[strict\app.log]] و [[strict\notes.log]] (الفولدر الحالي) وبعدها [[done]]. ومع strict mode: «The variable '$logDri' cannot be retrieved because it has not been set» في السطر ٤ وكود الخروج [[1]]. وبعد التصليح: What if على [[logs\old.log]] بس.`,
          solCode: R`# من غير Set-StrictMode (اتشغّل فعلًا · 7.7 و 5.1):
# What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\app.log".
# What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\notes.log".
# done

# بعد التصليح:
$logDir = Join-Path $PSScriptRoot 'logs'
Get-ChildItem $logDir -Filter *.log | Remove-Item -WhatIf
# What if: Performing the operation "Remove File" on target "C:\Users\student\lab\power\strict\logs\old.log".`
        },
      ]
    }
]);
