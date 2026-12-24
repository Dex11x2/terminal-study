// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "لغة PowerShell",
      l: 3,
      n: R`ملف .ps1 فيه أوامر ولغة كاملة. ابدأ بأول درس هنا، وكل سكربت بعد كده بيتحفظ ويتشغّل بنفس الطريقة`,
      projects: [
        { lvl: 'صغير', t: R`سكربت تحية بجد`, what: R`[[greet.ps1]] بياخد [[-Name]] (افتراضيًا اسم اليوزر من [[$env:USERNAME]]) ويطبع تحية فيها الساعة بـ [[Get-Date -Format HH:mm]]، ولو الاسم فاضي أو مسافات بس يطبع رسالة ويخرج بـ [[exit 2]]. من دروس أول سكربت والنصوص و if.`, done: R`[[.\greet.ps1]] بيستخدم اسمك، و [[.\greet.ps1 -Name Sara]] بيستخدم Sara، و [[.\greet.ps1 -Name ' ']] بيخرج بـ 2، و [[pwsh -File]] و [[powershell -File]] بيطلعوا نفس الناتج.`, sol: R`**هتشوف إيه:** تحية باسمك أو بالاسم اللي بعته والساعة، ورسالة و exit 2 لو الاسم فاضي، ونفس الناتج من النسختين.

~~~powershell greet.ps1
# greet.ps1: تحية فيها الساعة
param([string]$Name = $env:USERNAME)
if ([string]::IsNullOrWhiteSpace($Name)) {
    Write-Host 'الاسم فاضي. اكتب اسم بعد -Name.'
    exit 2
}
"أهلًا يا $($Name.Trim())، الساعة دلوقتي $(Get-Date -Format HH:mm)"
~~~

~~~text الناتج
> .\greet.ps1
أهلًا يا student، الساعة دلوقتي 11:55
> .\greet.ps1 -Name Sara
أهلًا يا Sara، الساعة دلوقتي 11:55
> .\greet.ps1 -Name ' '; $LASTEXITCODE
الاسم فاضي. اكتب اسم بعد -Name.
2
> pwsh -NoProfile -File .\greet.ps1 -Name Sara
أهلًا يا Sara، الساعة دلوقتي 11:55
> powershell -NoProfile -File .\greet.ps1 -Name Sara
أهلًا يا Sara، الساعة دلوقتي 11:55
~~~

**كل حتة مهمة:**
- **[[= $env:USERNAME]] كقيمة افتراضية:** القيمة الافتراضية ممكن تبقى تعبير مش بس نص ثابت.
- **[[[string]::IsNullOrWhiteSpace]]:** بيمسك [[$null]] والنص الفاضي و [[' ']] مرة واحدة. [[if (-not $Name)]] كان هيعدّي [[' ']] لأن نص فيه مسافة = True.
- **[[.Trim()]]:** [[-Name ' Sara ']] بيطلع [[Sara]] من غير مسافات.
- **[[Write-Host]] لرسالة الغلط والنص العادي للتحية:** التحية output ينفع يتخزّن، والرسالة لليوزر بس.

(السكربت محفوظ UTF-8 with BOM عشان العربي في 5.1، التمرين التالت في درس أول سكربت.)` },
        { lvl: 'صغير', t: R`bump-version`, what: R`[[bump.ps1 v2.15.0 minor]] بيطبع النسخة الجاية: [[major]] بتصفّر الاتنين اللي بعدها، و [[minor]] بتصفّر الـ patch، و [[patch]] بتزوّد الأخير. والنسخة لازم تطابق [[-match '^v?\d+\.\d+\.\d+$']] وإلا يقف. من دروس النصوص وعوامل المقارنة و switch.`, done: R`[[v2.15.0 minor]] بيطبع v2.16.0، و [[v2.15.9 patch]] بيطبع v2.15.10، و [[1.9.3 major]] بيطبع 2.0.0، و [[v2.x]] بيطلع رسالة وكود 1.`, sol: R`**هتشوف إيه:** النسخة الجاية حسب الجزء، والـ [[v]] بيفضل لو كان موجود، ورسالة و exit 1 لنسخة بايظة.

~~~powershell bump.ps1
# bump.ps1: النسخة الجاية
param(
    [Parameter(Mandatory)][string]$Version,
    [ValidateSet('major', 'minor', 'patch')][string]$Part = 'patch'
)
if ($Version -notmatch '^(v?)(\d+)\.(\d+)\.(\d+)$') {
    Write-Host "'$Version' مش نسخة بالشكل 1.2.3 أو v1.2.3"
    exit 1
}
$prefix = $Matches[1]
[int]$maj = $Matches[2]; [int]$min = $Matches[3]; [int]$pat = $Matches[4]
switch ($Part) {
    'major' { $maj++; $min = 0; $pat = 0 }
    'minor' { $min++; $pat = 0 }
    'patch' { $pat++ }
}
"$prefix$maj.$min.$pat"
~~~

~~~text الناتج (7.7 و 5.1)
> .\bump.ps1 v2.15.0 minor
v2.16.0
> .\bump.ps1 v2.15.9 patch
v2.15.10
> .\bump.ps1 1.9.3 major
2.0.0
> .\bump.ps1 v2.x; $LASTEXITCODE
'v2.x' مش نسخة بالشكل 1.2.3 أو v1.2.3
1
> .\bump.ps1 v1.0.0 mega
Cannot validate argument on parameter 'Part'. The argument "mega" does not belong to the set "major,minor,patch" ...
~~~

**كل حتة مهمة:**
- **[[(v?)]] مجموعة لوحدها:** [[$Matches[1]]] = [['v']] أو نص فاضي، فالناتج بنفس شكل الداخل.
- **[[[int]$maj = ...]]:** المتغيرات ليها نوع، فـ [[$pat++]] على [["9"]] بيبقى 10 مش [["91"]]. ده اللي خلّى [[v2.15.9 patch]] يطلع [[2.15.10]] صح.
- **[[ValidateSet]]:** جزء غلط بيوقف قبل ما السكربت يبدأ، و Tab بيكمّل major/minor/patch.
- **[[-notmatch]] بـ [[^...$]]:** النسخة كلها لازم تطابق من أولها لآخرها، فـ [[v2.15.0-beta]] بيترفض بدل ما يتحوّل غلط.` },
        { lvl: 'متوسط', t: R`ملخص اللوج`, what: R`[[log-summary.ps1 -Path app.log]] بيعدّي على الملف بـ [[switch -Regex -File]]، ويعدّ كل مستوى في hashtable، ويجمّع رسايل الـ ERROR المتكررة، ويرجّع [[[PSCustomObject]]] لكل مستوى (Level و Count) كـ output حقيقي، والعناوين والألوان بس بـ [[Write-Host]]. من دروس if / switch و array و hashtable و Write-Host.`, done: R`على لوج فيه ١٠ سطور الأرقام بتطابق [[Select-String]]، و [[.\log-summary.ps1 -Path app.log | Export-Csv sum.csv]] بيطلع CSV فيه الداتا بس من غير العناوين الملونة، والسطور اللي مفيهاش مستوى مبتتعدّش.`, sol: R`**هتشوف إيه:** عنوان ملوّن، ورسايل الـ ERROR المتكررة بالأحمر، وجدول Level و Count كـ objects حقيقية. ولو بعته لـ [[Export-Csv]] الملف فيه الداتا بس.

~~~powershell log-summary.ps1
# log-summary.ps1: عدد كل مستوى + رسايل الـ ERROR المتكررة. الداتا output، والعناوين Write-Host.
param([Parameter(Mandatory)][string]$Path)
$count = [ordered]@{ INFO = 0; WARN = 0; ERROR = 0 }
$errors = @{}
switch -Regex -File $Path {
    '\b(INFO|WARN|ERROR)\b\s+(.*)$' {
        $count[$Matches[1]]++
        if ($Matches[1] -eq 'ERROR') { $errors[$Matches[2]]++ }
    }
}
Write-Host "== ملخص $(Split-Path -Leaf $Path) ==" -ForegroundColor Cyan
foreach ($k in $count.Keys) { [pscustomobject]@{ Level = $k; Count = $count[$k] } }
$rep = $errors.GetEnumerator() | Where-Object Value -gt 1 | Sort-Object Value -Descending
if ($rep) {
    Write-Host '== ERROR متكرر ==' -ForegroundColor Red
    foreach ($e in $rep) { Write-Host ('{0,3}x  {1}' -f $e.Value, $e.Name) -ForegroundColor Red }
}
~~~

~~~text app.log (١٠ سطور، منهم سطر stack trace من غير مستوى)
2026-12-01 10:00:01 INFO server started on 3000
2026-12-01 10:00:05 INFO connected to db
2026-12-01 10:01:10 WARN slow query 1200ms
2026-12-01 10:02:00 ERROR db timeout
    at Db.query (db.js:41)
2026-12-01 10:02:30 ERROR db timeout
2026-12-01 10:03:00 INFO retry ok
2026-12-01 10:04:00 ERROR payment failed: card declined
2026-12-01 10:05:00 WARN cache miss rate 40%
2026-12-01 10:06:00 ERROR db timeout
~~~

~~~text الناتج: .\log-summary.ps1 -Path app.log (7.7 و 5.1)
== ملخص app.log ==
== ERROR متكرر ==
  3x  db timeout
Level Count
----- -----
INFO      3
WARN      2
ERROR     4
~~~

~~~text الناتج: Select-String للتأكد، و sum.csv
INFO 3
WARN 2
ERROR 4
"Level","Count"
"INFO","3"
"WARN","2"
"ERROR","4"
~~~

**ليه الجدول ظهر بعد سطور Write-Host:** [[Write-Host]] بيطبع فورًا، والجدول بيستنى [[Format-Table]] يجمع كام object عشان يحسب عرض الأعمدة. الداتا نفسها مترتبة صح، والفرق في العرض بس.

**كل حتة مهمة:**
- **[[[ordered]]] بأصفار:** المستويات بتطلع بنفس الترتيب كل مرة، والمستوى اللي ملوش سطور بيطلع 0 بدل ما يختفي.
- **مجموعة تانية [[(.*)$]]:** نص الرسالة، و [[$errors[...]++]] بيعد كل رسالة. اللي اتكرر أكتر من مرة بس بيتطبع.
- **سطر [[at Db.query]]** مفيهوش مستوى فمطابقش ومتعدّش، والأرقام طابقت [[Select-String]].
- **الداتا [[[pscustomobject]]] والزينة [[Write-Host]]:** [[| Export-Csv sum.csv]] أخد الـ objects بس، فالـ CSV نضيف من غير عناوين ولا ألوان (في 7.7 فيه تحذير [[-NoTypeInformation]] obsolete؛ في 5.1 السطر ده لازم).` },
        { lvl: 'متوسط', t: R`تقرير أحجام الفولدرات`, what: R`[[folder-report.ps1 -Path C:\Users\you\projects]] بيعدّي على كل فولدر جوه المسار بـ [[Get-FolderSize]] بتاعتك، ويطبع أكبر ٥ في جدول متظبط بـ [[-f]] (الاسم شمال والحجم يمين برقم واحد بعد العلامة)، ويعلّم أي فولدر جواه [[node_modules]]، ويحفظ كله في CSV. من دروس function والنصوص و foreach.`, done: R`الجدول أعمدته مستقيمة حتى مع أسامي طويلة وقصيرة، والمجموع اللي بيطبعه في الآخر زي [[Measure-Object Length -Sum]] على المسار كله، والفولدر اللي ملوش صلاحية قراية بيطلع تحذير ومبيوقّفش التقرير.`, sol: R`**هتشوف إيه:** جدول أكبر ٥ فولدرات بأعمدة مستقيمة حتى مع اسم طويل، وعلامة جنب اللي فيه node_modules، وسطر مجموع، وتحذير للفولدر اللي مقدرش يقراه، و CSV بكل الفولدرات.

~~~powershell folder-report.ps1
# folder-report.ps1: أكبر 5 فولدرات + علامة node_modules + CSV
param([Parameter(Mandatory)][string]$Path, [int]$Top = 5, [string]$Csv = 'folder-report.csv')
function Get-FolderSize {
    param([Parameter(Mandatory)][string[]]$Path)
    foreach ($p in $Path) {
        if (-not (Test-Path $p -PathType Container)) { Write-Warning "مش لاقي '$p'، هكمّل"; continue }
        $errs = $null
        $files = Get-ChildItem $p -Recurse -File -Force -ErrorAction SilentlyContinue -ErrorVariable errs
        if ($errs) { Write-Warning "'$(Split-Path -Leaf $p)': $($errs.Count) مكان مقدرتش أقراه، الحجم ناقص" }
        [pscustomobject]@{
            Name        = Split-Path -Leaf $p
            MB          = [math]::Round((($files | Measure-Object Length -Sum).Sum) / 1MB, 1)
            NodeModules = [bool](Get-ChildItem $p -Directory -Recurse -Filter node_modules -ErrorAction SilentlyContinue | Select-Object -First 1)
        }
    }
}
$rows = Get-FolderSize -Path (Get-ChildItem $Path -Directory).FullName | Sort-Object MB -Descending
$rows | Export-Csv $Csv -NoTypeInformation -Encoding utf8 3>$null
$show = @($rows | Select-Object -First $Top)
$w = [math]::Max(17, ($show.Name | Measure-Object Length -Maximum).Maximum)   # عرض عمود الاسم = أطول اسم
$fmt = "{0,-$w} {1,9:N1}{2}"
"{0,-$w} {1,9}" -f 'Folder', 'MB'
"{0,-$w} {1,9}" -f ('-' * $w), ('-' * 9)
foreach ($r in $show) {
    $mark = if ($r.NodeModules) { '  *node_modules' } else { '' }
    $fmt -f $r.Name, $r.MB, $mark
}
$total = (Get-ChildItem $Path -Recurse -File -Force -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum
$fmt -f 'TOTAL (all files)', ($total / 1MB), ''
~~~

~~~text الناتج: .\folder-report.ps1 -Path rep (7.7 و 5.1؛ فولدر locked اتقفل على اليوزر بـ icacls للتجربة)
WARNING: 'locked': 1 مكان مقدرتش أقراه، الحجم ناقص
Folder                                MB
------------------------------ ---------
videos                               8.8
shop-frontend-with-a-long-name       4.4  *node_modules
backup                               1.5
x                                    0.7
api                                  0.1
TOTAL (all files)                   15.5
~~~

و [[(Get-ChildItem rep -Recurse -File -Force -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum / 1MB]] طلّع 15.5 برضه. والـ CSV فيه ٧ فولدرات (منهم [[locked]] بـ 0 و [[notes]] بـ 0).

**باج التشغيل الأول:** النسخة الأولى كانت بعرض ثابت [[{0,-22}]]، والاسم [[shop-frontend-with-a-long-name]] (30 حرف) زق الرقم بتاعه يمين وبوّظ العمود. التصليح: العرض بيتحسب من أطول اسم في اللي هيتعرض ([[Measure-Object Length -Maximum]]) وبيتحط جوه نص الشكل نفسه ([["{0,-$w} ..."]] بين double quotes عشان [[$w]] يتبدّل).

**كل حتة مهمة:**
- **[[-ErrorVariable errs]]:** الأخطاء (Access denied) بتتسكت من الشاشة بس بتتجمع في [[$errs]]، فنطبع تحذير واحد مفهوم بدل سطور حمرا، والتقرير بيكمّل.
- **[[-Force]]:** بيعد الملفات المخفية كمان (زي [[.git]])، وإلا الحجم هيبقى أقل من الحقيقي.
- **[[NodeModules]] بـ [[Select-Object -First 1]]:** أول ما يلاقي واحد يقف، بدل ما يلف على كل الفولدر.
- **icacls للتجربة بس:** [[icacls rep\locked /deny "$env:USERNAME:(RX)"]] قفل الفولدر، و [[/remove:d]] رجّعه بعد التجربة. على جهازك هتقابل ده طبيعي في فولدرات زي [[C:\ProgramData]] من غير ما تعمله.` },
        { lvl: 'كبير', t: R`منضّف الفولدرات`, what: R`[[cleanup.ps1 -Path ... -Days 30]] بيمسح الملفات الأقدم من عدد أيام (بـ [[LastWriteTime]]). افتراضيًا بيشتغل «على الناشف» ويطبع اللي هيتمسح بس، ومع [[-Apply]] بيمسح فعلًا. بيرفض المسارات الخطيرة (جذر درايف زي [[C:\]]، و [[$HOME]] نفسه، و [[C:\Windows]]) ويخرج بكود 2، وبيكتب كل ملف اتمسح وحجمه في [[cleanup.log]]، وفي الآخر ملخص: كام ملف وكام ميجا. فانكشن لكل جزء (اختيار الملفات، والفحص، والمسح). من كل دروس الوحدة ودروس Remove-Item و Test-Path.`, done: R`على فولدر تجارب فيه ملفات قديمة وجديدة (غيّر [[LastWriteTime]] بـ [[(Get-Item f).LastWriteTime = (Get-Date).AddDays(-40)]]): من غير [[-Apply]] مفيش ولا ملف اتمسح والقايمة صح، ومع [[-Apply]] القديم بس اتمسح واللوج فيه سطر لكل واحد، وتشغيله تاني بيقول «مفيش حاجة تتمسح». و [[-Path C:\]] بيخرج بـ 2 من غير ما يلمس حاجة.`, sol: R`**هتشوف إيه:** من غير [[-Apply]] لستة باللي هيتمسح ومفيش حاجة اتمسحت، ومع [[-Apply]] القديم بس اتمسح ولوج بسطر لكل ملف، والتشغيل تاني بيقول «مفيش حاجة»، والمسارات الخطيرة بتترفض بـ 2.

~~~powershell cleanup.ps1
# cleanup.ps1: يمسح الملفات الأقدم من -Days. على الناشف افتراضيًا، و -Apply يمسح فعلًا.
param([Parameter(Mandatory)][string]$Path, [int]$Days = 30, [switch]$Apply, [string]$Log = 'cleanup.log')

function Test-SafePath([string]$Full) {
    $f = $Full.TrimEnd('\')
    if ($Full -eq [IO.Path]::GetPathRoot($Full)) { return 'جذر درايف' }
    if ($f -eq $HOME.TrimEnd('\')) { return 'فولدر اليوزر نفسه' }
    $win = $env:windir.TrimEnd('\')
    if ($f -eq $win -or $f.StartsWith("$win\", [StringComparison]::OrdinalIgnoreCase)) { return 'فولدر ويندوز' }
    return $null
}
function Get-OldFile([string]$Full, [int]$Days) {
    $limit = (Get-Date).AddDays(-$Days)
    Get-ChildItem $Full -Recurse -File | Where-Object LastWriteTime -lt $limit
}
function Remove-OldFile($Files, [string]$Log) {
    foreach ($f in $Files) {
        Remove-Item -LiteralPath $f.FullName
        Add-Content $Log ('{0} deleted {1} ({2:N1} KB)' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $f.FullName, ($f.Length / 1KB))
    }
}

if (-not (Test-Path $Path -PathType Container)) { Write-Host "مش لاقي الفولدر '$Path'"; exit 1 }
$full = (Resolve-Path $Path).Path
$why = Test-SafePath $full
if ($why) { Write-Host "رافض: '$full' $why. اختار فولدر جوّاه."; exit 2 }

$old = @(Get-OldFile $full $Days)
if ($old.Count -eq 0) { "مفيش حاجة تتمسح (أقدم من $Days يوم) في $full"; exit 0 }
$mb = ($old | Measure-Object Length -Sum).Sum / 1MB
if (-not $Apply) {
    "على الناشف: هيتمسح $($old.Count) ملف ({0:N2} MB). شغّل بـ -Apply عشان تمسح فعلًا." -f $mb
    $old | ForEach-Object { '  ' + $_.FullName.Substring($full.Length + 1) + '  ' + $_.LastWriteTime.ToString('yyyy-MM-dd') }
    exit 0
}
Remove-OldFile $old $Log
"اتمسح $($old.Count) ملف ({0:N2} MB). التفاصيل في $Log" -f $mb
~~~

~~~text الناتج (فولدر تجارب tmpdl فيه ٣ ملفات عمرها ٤٠ يوم، و new1.txt عمره ٢٩ يوم، و new2.txt جديد؛ 7.7 و 5.1)
> .\cleanup.ps1 -Path tmpdl -Days 30
على الناشف: هيتمسح 3 ملف (0.59 MB). شغّل بـ -Apply عشان تمسح فعلًا.
  old1.log  2026-11-13
  old2.zip  2026-11-13
  sub\old3.tmp  2026-11-13
> (Get-ChildItem tmpdl -Recurse -File).Count
5
> .\cleanup.ps1 -Path tmpdl -Days 30 -Apply
اتمسح 3 ملف (0.59 MB). التفاصيل في cleanup.log
> Get-ChildItem tmpdl -Recurse -File | ForEach-Object Name
new1.txt
new2.txt
> Get-Content cleanup.log
2026-12-23 11:55:31 deleted C:\Users\student\lab\tmpdl\old1.log (200.0 KB)
2026-12-23 11:55:31 deleted C:\Users\student\lab\tmpdl\old2.zip (200.0 KB)
2026-12-23 11:55:31 deleted C:\Users\student\lab\tmpdl\sub\old3.tmp (200.0 KB)
> .\cleanup.ps1 -Path tmpdl -Days 30 -Apply
مفيش حاجة تتمسح (أقدم من 30 يوم) في C:\Users\student\lab\tmpdl
~~~

~~~text الناتج: المسارات الخطيرة (كلها exit 2، من غير ما يلف على ولا ملف)
رافض: 'C:\' جذر درايف. اختار فولدر جوّاه.
رافض: 'C:\Users\student' فولدر اليوزر نفسه. اختار فولدر جوّاه.
رافض: 'C:\WINDOWS' فولدر ويندوز. اختار فولدر جوّاه.
رافض: 'C:\WINDOWS\Temp' فولدر ويندوز. اختار فولدر جوّاه.
~~~

**كل حتة مهمة:**
- **ترتيب الفحص:** موجود؟ ← آمن؟ ← اختار ← اعرض أو امسح. الرفض قبل [[Get-OldFile]]، فـ [[C:\]] عمره ما اتلف عليه.
- **[[Resolve-Path]] قبل الفحص:** [[-Path .]] وانت في [[C:\]] أو [[-Path ~]] بيتحوّلوا للمسار الحقيقي، فالفحص بيمسكهم. لو فحصت النص زي ما اتكتب كانوا هيعدّوا.
- **[[GetPathRoot]]:** بيمسك أي درايف ([[D:\]] كمان) مش [[C:\]] بس.
- **[[StartsWith("$win\")]]:** بيمسك أي حاجة جوه Windows، والـ [[\]] بعد الاسم عشان [[C:\WindowsApps-lab]] ميتمسكش غلط.
- **[[new1.txt]] عمره ٢٩ يوم فضل:** [[-lt $limit]] أقدم من ٣٠ يوم بس.
- **[[-LiteralPath]]:** أسامي فيها [[[ ]]] متتفهمش wildcard.
- **فانكشن لكل جزء:** تقدر تختبر [[Test-SafePath]] لوحدها على ١٠ مسارات من غير ما تمسح حاجة.` },
        { lvl: 'فكرة', t: R`أداتك اللي بتحل مشكلة عندك`, what: R`اختار حاجة بتعملها بإيدك أكتر من مرة في الأسبوع (تسمية ملفات، ترتيب Downloads حسب النوع، تجهيز فولدر مشروع، تقرير صغير) واعملها سكربت بكل اللي اتعلمته في الوحدة: parameters، وفانكشنز، وشروط، ولوبات، وناتج حقيقي ينفع يتبعت لأمر تاني.`, done: R`استخدمتها فعلًا ٣ مرات على حاجة حقيقية، وفيها وضع «على الناشف» لأي حاجة بتغيّر ملفات، وبتخرج بكود غير صفر لما حاجة تفشل.`, ext: R`حوّلها لموديول بأوامر Verb-Noun (وحدة «سكربتات زي المحترفين»)، وزوّد [[-WhatIf]] و help لكل أمر، وشغّلها كمهمة مجدولة لو ينفع.`, sol: R`**هتشوف إيه (في الحل ده):** سكربت بيرتّب فولدر زي Downloads في فولدرات حسب النوع. على الناشف بيقول هينقل إيه لفين، ومع [[-Apply]] بينقل فعلًا. الملف اللي له نسخة بنفس الاسم في المكان الجديد بيتخطّى، والكود بيبقى 1.

**ليه المشكلة دي:** Downloads بيتملي صور وملفات PDF وملفات تسطيب، والترتيب بإيدك كل أسبوع ممل.

~~~powershell organize.ps1
# organize.ps1: يرتّب فولدر (زي Downloads) في فولدرات حسب النوع. على الناشف افتراضيًا.
param([Parameter(Mandatory)][string]$Path, [switch]$Apply)
$map = [ordered]@{
    Images = '.jpg', '.jpeg', '.png', '.gif', '.webp'
    Docs   = '.pdf', '.docx', '.xlsx', '.txt', '.md'
    Setup  = '.exe', '.msi'
    Zips   = '.zip', '.7z', '.rar'
}
function Get-Category([string]$ext) {
    foreach ($k in $map.Keys) { if ($map[$k] -contains $ext) { return $k } }
    'Other'
}
$root = (Resolve-Path $Path).Path   # مسار كامل مرة واحدة
$fail = 0
$plan = foreach ($f in Get-ChildItem $root -File) {
    [pscustomobject]@{ File = $f; To = Join-Path (Join-Path $root (Get-Category $f.Extension.ToLower())) $f.Name }
}
foreach ($p in $plan) {
    $rel = $p.To.Substring($root.Length + 1)
    if (Test-Path -LiteralPath $p.To) { Write-Warning "موجود قبل كده، اتخطّيته: $rel"; $fail++; continue }
    if (-not $Apply) { "هينقل $($p.File.Name) -> $rel"; continue }
    try {
        New-Item -ItemType Directory (Split-Path $p.To) -Force | Out-Null
        Move-Item -LiteralPath $p.File.FullName $p.To -ErrorAction Stop
        "اتنقل $($p.File.Name) -> $rel"
    } catch { Write-Warning "فشل $($p.File.Name): $($_.Exception.Message)"; $fail++ }
}
if ($fail) { exit 1 }
~~~

~~~text الناتج (فولدر تجارب dl فيه ٦ ملفات، وفيه من قبل Docs\notes.txt؛ 7.7 و 5.1)
> .\organize.ps1 -Path dl; $LASTEXITCODE
هينقل cv.pdf -> Docs\cv.pdf
هينقل data.zip -> Zips\data.zip
WARNING: موجود قبل كده، اتخطّيته: Docs\notes.txt
هينقل photo.JPG -> Images\photo.JPG
هينقل setup.exe -> Setup\setup.exe
هينقل song.mp3 -> Other\song.mp3
1
> .\organize.ps1 -Path dl -Apply
اتنقل cv.pdf -> Docs\cv.pdf
اتنقل data.zip -> Zips\data.zip
WARNING: موجود قبل كده، اتخطّيته: Docs\notes.txt
اتنقل photo.JPG -> Images\photo.JPG
اتنقل setup.exe -> Setup\setup.exe
اتنقل song.mp3 -> Other\song.mp3
> Get-ChildItem dl -Recurse -File -Name
notes.txt
Docs\cv.pdf
Docs\notes.txt
Images\photo.JPG
Other\song.mp3
Setup\setup.exe
Zips\data.zip
~~~

بعد الناشف الملفات الستة كانت لسه في مكانها. و [[notes.txt]] فضل في الأول عشان مكتبتش فوق النسخة القديمة.

**باج التشغيل الأول:** المسار كان بيتبني من [[$Path]] زي ما اتكتب ([[dl]] نسبي)، والقص بيتحسب من طول [[(Resolve-Path $Path).Path]] (كامل)، فـ [[Substring]] وقع بـ [[startIndex cannot be larger than length of string]] على كل ملف. التصليح: [[$root]] مسار كامل مرة واحدة في الأول وكل حاجة بتتبني منه.

**إزاي يغطي شروط الفكرة:** parameters ([[-Path]] و [[-Apply]])، وفانكشن ([[Get-Category]])، وشروط ولوبات، وناتج حقيقي (سطر لكل ملف)، ووضع على الناشف افتراضيًا، و exit 1 لو حاجة اتخطّت أو فشلت. [[photo.JPG]] الكابيتال اتعرف بـ [[.ToLower()]].

**خليه بتاعك:** زوّد فئة لامتداداتك (مثلًا [[Code = '.ps1', '.py']])، أو رتّب بالشهر بدل النوع ([[$f.LastWriteTime.ToString('yyyy-MM')]]). جرّبه على نسخة من Downloads الأول، وبعدين على الحقيقي من غير [[-Apply]].` },
      ],
      items: [
        {
          cmd: "أول سكربت .ps1",
          title: "اكتب أول سكربت وشغّله من الصفر",
          desc: R`السكربت ملف نصي امتداده [[.ps1]] فيه أوامر PowerShell ورا بعض، بتشغّله بأمر واحد بدل ما تكتبهم كل مرة. الخطوات: اعمل فولدر للسكربتات وادخله، وافتح ملف جديد في VS Code بـ [[code hello.ps1]] (أو [[notepad hello.ps1]] لو مفيش VS Code). اكتب جواه الكود اللي في «الحل» تحت واحفظ. وسطّب extension اسمه PowerShell في VS Code: بيلوّن ويكمّل ويطلّعلك التحذيرات وانت بتكتب، و F5 بيشغّل الملف و F8 بيشغّل السطور اللي معلّم عليها بس.

أول حاجز: Windows PowerShell 5.1 بيمنع السكربتات خالص افتراضيًا على ويندوز 10 و 11 (درس ExecutionPolicy)، أما PowerShell 7 على ويندوز فجاي RemoteSigned من الأول. [[Get-ExecutionPolicy]] يقولك الحالي، و [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] مرة واحدة من غير أدمن بتسمح بسكربتاتك انت. وكل نسخة ليها الإعداد بتاعها: اللي تعمله في 5.1 مش بيأثر على 7 والعكس. والحاجز التاني: أي ملف نزل من النت أو من إيميل ويندوز بيعلّم عليه، و RemoteSigned بيرفضه لحد ما تقراه وتعمله [[Unblock-File]].

التشغيل: [[.\hello.ps1]]. الـ [[.\]] (يعني «من الفولدر ده») لازمة: PowerShell مش بيشغّل ملف من الفولدر الحالي بالاسم بس، عشان محدش يحطلك ملف اسمه زي أمر مشهور فيتشغّل بداله. والـ arguments بعد الاسم زي أي أمر: [[-Name Sara]]. ومن بره PowerShell (CMD أو اختصار على الديسكتوب أو Task Scheduler) استخدم [[pwsh -File]]، و [[-NoProfile]] بيخليه ميحمّلش البروفايل بتاعك، فيبقى أسرع ويشتغل نفس الشغل على أي جهاز. وأي option لـ pwsh نفسه يتكتب قبل [[-File]]، لأن كل اللي بعد اسم السكربت بيروح للسكربت.`,
          example: R`New-Item -ItemType Directory $HOME\scripts -Force
Set-Location $HOME\scripts
code hello.ps1
Get-ExecutionPolicy
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
.\hello.ps1
.\hello.ps1 -Name Sara
Unblock-File .\downloaded.ps1
pwsh -NoProfile -File .\hello.ps1 -Name Sara`,
          try: R`اكتب hello.ps1 اللي في الحل. شغّله الأول بـ [[hello.ps1]] من غير [[.\]] واقرا الـ error، وبعدين [[.\hello.ps1]] و [[.\hello.ps1 -Name Sara]]. وبعدين من Explorer كليك يمين على الملف، Run with PowerShell، ولاحظ النافذة بتعمل إيه.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** شغّل نفس السكربت من نافذة CMD بالنسختين: [[pwsh -NoProfile -File .\hello.ps1 -Name Sara]] و [[powershell -NoProfile -File .\hello.ps1 -Name Sara]].`, done: R`الاتنين بيطبعوا نفس التحية. ولو [[powershell]] قال [[running scripts is disabled]] يبقى 5.1 لسه على Restricted: كل نسخة ليها إعدادها، وتصلّحه بـ [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] من جوه [[powershell]] نفسه.`, sol: R`~~~powershell hello.ps1
param([string]$Name = 'World')
"Hello $Name, from PowerShell $($PSVersionTable.PSVersion)"
~~~

~~~text الناتج: من نافذة CMD
C:\Users\student\lab>pwsh -NoProfile -File .\hello.ps1 -Name Sara
Hello Sara, from PowerShell 7.7.1

C:\Users\student\lab>powershell -NoProfile -File .\hello.ps1 -Name Sara
Hello Sara, from PowerShell 5.1.26100.10248
~~~

**ليه نفس الناتج:** السكربت بيستخدم حاجات موجودة في النسختين ([[param]] والنص بين double quotes). السطر التاني زوّدته عشان تشوف بعينك إن كل أمر شغّل نسخة مختلفة: [[pwsh]] = PowerShell 7، و [[powershell]] = Windows PowerShell 5.1، وهما برنامجين منفصلين على نفس الجهاز.

**[[-File]]:** بيقول للبرنامج «شغّل الملف ده وابعتله الباقي كـ parameters»، فـ [[-Name Sara]] وصلت لـ [[param]].

**لو 5.1 قال [[running scripts is disabled]]:** كل نسخة ليها execution policy لوحدها. على جهاز التجربة [[powershell -NoProfile -Command 'Get-ExecutionPolicy -Scope CurrentUser']] طلّع [[RemoteSigned]] فاشتغل. على جهاز جديد 5.1 بيبقى [[Restricted]]؛ الحل [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] من جوه [[powershell]] نفسه (درس ExecutionPolicy في الوحدة ١٠). تغييرها من [[pwsh]] مش هيأثر على 5.1.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** سكربت [[check.ps1]] آخر سطر فيه [[exit 3]]. شغّله بـ [[pwsh -NoProfile -File .\check.ps1]] واطبع [[$LASTEXITCODE]]، وبعدين من CMD شغّله واكتب [[echo %ERRORLEVEL%]].`, done: R`[[$LASTEXITCODE]] بيطبع 3 (اتجرّب في 7.7 و 5.1)، و [[%ERRORLEVEL%]] في CMD برضه 3 لو كتبته في سطر لوحده. دي الطريقة اللي Task Scheduler والـ CI بيعرفوا بيها إن سكربتك فشل.`, sol: R`~~~powershell check.ps1
"checking..."
exit 3
~~~

~~~text الناتج: من PowerShell
> pwsh -NoProfile -File .\check.ps1; $LASTEXITCODE
checking...
3
~~~

~~~bat run-check.cmd
@echo off
pwsh -NoProfile -File .\check.ps1
echo ERRORLEVEL=%ERRORLEVEL%
powershell -NoProfile -File .\check.ps1
echo ERRORLEVEL=%ERRORLEVEL%
~~~

~~~text الناتج: cmd /c .\run-check.cmd
checking...
ERRORLEVEL=3
checking...
ERRORLEVEL=3
~~~

**ليه:** [[exit 3]] بيقفل السكربت ويرجّع الرقم 3 لنظام التشغيل كـ exit code. PowerShell بيحطه في [[$LASTEXITCODE]]، و CMD في [[%ERRORLEVEL%]]. صفر = نجح، أي رقم تاني = فشل، وده اللي Task Scheduler و GitHub Actions بيبصوا عليه.

**فخ CMD اللي ظهر في التجربة:** لما كتبت الاتنين في سطر واحد:

~~~text الناتج
> cmd /c "pwsh -NoProfile -File .\check.ps1 & echo ERRORLEVEL=%ERRORLEVEL%"
checking...
ERRORLEVEL=0
~~~

CMD بيبدّل [[%ERRORLEVEL%]] وهو بيقرا السطر **قبل** ما يشغّل أي حاجة فيه، فطبع القيمة القديمة. الحل يا إما سطر لوحده (زي الملف)، يا إما [[cmd /v:on /c "... & echo !ERRORLEVEL!"]] (طلّع 3)، يا إما [[pwsh -File .\check.ps1 || echo failed]] ([[||]] = «لو فشل»، وطبع failed).` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[new-project.ps1 -Name shop]] بيعمل فولدر باسم المشروع وجواه [[src]] و [[README.md]] فيه الاسم والتاريخ. ولو الفولدر موجود يطبع رسالة ويخرج بـ [[exit 1]] من غير ما يلمس حاجة. ولو فيه عربي و 5.1 طبعه حروف غريبة، احفظ الملف UTF-8 with BOM من VS Code.`, done: R`أول تشغيلة بتعمل الفولدر و [[$LASTEXITCODE]] بـ 0. التانية بتطبع الرسالة و [[$LASTEXITCODE]] بـ 1، و [[(Get-Item .\shop\README.md).LastWriteTime]] زي ما كان. وبيشتغل بنفس الشكل من [[pwsh -File]] و [[powershell -File]].`, sol: R`~~~powershell new-project.ps1
# new-project.ps1: فولدر مشروع جديد فيه src و README
param([Parameter(Mandatory)][string]$Name)
if (Test-Path $Name) {
    Write-Host "الفولدر '$Name' موجود. مش هلمس حاجة."
    exit 1
}
New-Item -ItemType Directory (Join-Path $Name 'src') | Out-Null
"# $Name$__btn$__btnاتعمل في $(Get-Date -Format 'yyyy-MM-dd')" | Set-Content (Join-Path $Name 'README.md') -Encoding utf8
Write-Host "اتعمل المشروع '$Name'"
exit 0
~~~

~~~text الناتج (pwsh -File و powershell -File نفس الشكل)
> pwsh -NoProfile -File .\new-project.ps1 -Name shop; $LASTEXITCODE
اتعمل المشروع 'shop'
0
> Get-ChildItem shop -Recurse -Name; Get-Content shop\README.md
src
README.md
# shop

اتعمل في 2026-12-23
> pwsh -NoProfile -File .\new-project.ps1 -Name shop; $LASTEXITCODE
الفولدر 'shop' موجود. مش هلمس حاجة.
1
~~~

و [[(Get-Item shop\README.md).LastWriteTime]] قبل التشغيلة التانية وبعدها طلع نفس الوقت ([[True]]).

**كل حتة:**
- **[[Mandatory]]:** لو نسيت [[-Name]] PowerShell بيسألك عليه بدل ما يعمل فولدر باسم فاضي.
- **الفحص الأول وبعدين [[exit 1]]:** السكربت بيخرج قبل أي سطر بيغيّر حاجة، فالمشروع الموجود محدش لمسه.
- **[[New-Item ... src]]:** بيعمل [[shop]] و [[shop\src]] مرة واحدة (بيعمل الفولدرات الناقصة في السكة).
- **[[$__btn]]:** سطر جديد جوه النص (لازم double quotes).

**العربي و BOM:** على جهاز التجربة 5.1 طبع العربي صح حتى من ملف UTF-8 **من غير** BOM، لأن الجهاز مفعّل فيه «Use Unicode UTF-8 for worldwide language support» ([[[Text.Encoding]::Default.CodePage]] في 5.1 طلّع [[65001]]). على جهاز من غير الإعداد ده 5.1 بيقرا الملف بترميز ويندوز القديم والعربي بيطلع حروف غريبة (التوثيق: about_Character_Encoding)، والحل حفظه «UTF-8 with BOM» من VS Code (تحت يمين: UTF-8 ← Save with Encoding).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** انت في نفس فولدر [[hello.ps1]] وكتبت [[hello.ps1]] من غير حاجة قبله. اقرا الرسالة وشغّله صح.`, done: R`الرسالة [[The term 'hello.ps1' is not recognized]] مع إن الملف قدامك: PowerShell مبيدوّرش في الفولدر الحالي لوحده (عشان محدش يحط سكربت باسم أمر مشهور جنبك). و [[.\hello.ps1]] بيشغّله، في 7 و 5.1.`, sol: R`~~~powershell
hello.ps1
~~~

~~~text الناتج (7.7)
hello.ps1: The term 'hello.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text الناتج (5.1)
hello.ps1 : The term 'hello.ps1' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~powershell
.\hello.ps1
~~~

~~~text الناتج
Hello World, from PowerShell 7.7.1
~~~

**ليه:** PowerShell لما تكتب اسم من غير مسار بيدوّر في الأوامر والفانكشنز والـ aliases والفولدرات اللي في [[$env:PATH]] بس، **مش** في الفولدر الحالي. ده مقصود: لو حد حط [[ls.ps1]] أو [[git.ps1]] في فولدر نزّلته، مش هيشتغل بدل الأمر الحقيقي لمجرد إنك دخلت الفولدر.

**[[.\]]:** نقطة = الفولدر الحالي، فـ [[.\hello.ps1]] مسار صريح للملف.

**ملحوظة:** CMD القديم بيدوّر في الفولدر الحالي، فـ [[hello.bat]] بيشتغل من غير [[.\]] هناك. عادة PowerShell أأمن.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** سكربت [[setvar.ps1]] فيه سطر واحد [[$inside = 42]]. شغّله بـ [[.\setvar.ps1]] واطبع [[$inside]]، وبعدين بـ [[. .\setvar.ps1]] (نقطة ومسافة) واطبعه تاني. واكتب لزميل في سطرين الفرق.`, done: R`بعد التشغيل العادي [[$inside]] فاضي، وبعد الـ dot-sourcing بقى [[42]] (في 7 و 5.1). والشرح: العادي بيشتغل في scope لوحده وبيترمي لما يخلص، والنقطة بتشغّله جوه جلستك فمتغيراته وفانكشنزه بتفضل، وده اللي البروفايل بيعمله.`, sol: R`~~~powershell
Set-Content setvar.ps1 '$inside = 42'
.\setvar.ps1;   "after .\: [$inside]"
. .\setvar.ps1; "after . .\: [$inside]"
~~~

~~~text الناتج (7.7 و 5.1)
after .\: []
after . .\: [42]
~~~

**الشرح لزميل في سطرين:**
- [[.\setvar.ps1]] بيشغّل السكربت في «أوضة» (scope) لوحده؛ لما يخلص الأوضة بتتقفل وكل متغيراته بتتمسح، فـ [[$inside]] فاضي.
- [[. .\setvar.ps1]] (نقطة ومسافة قبل المسار) بيشغّله **في أوضتك انت**، فـ [[$inside]] والفانكشنز اللي فيه بيفضلوا بعد ما يخلص. ده اسمه dot-sourcing، وده اللي PowerShell بيعمله مع [[$PROFILE]].

**الأقواس [[[ ]]]:** حطيتها حوالين المتغير عشان «فاضي» يبان كـ [[[]]] مش سطر مختفي.

**الغلطة الشائعة:** تنسى المسافة: [[..\setvar.ps1]] معناها «الفولدر اللي فوق»، مش dot-source.` },
          ],
          deep: {
            why: "كل اللي فات كنت بتكتبه سطر سطر. أول ما تلاقي نفسك بتكتب نفس الخمس أوامر كل يوم، حطهم في ملف. بس أول سكربت على ويندوز بيقابله ٣ حواجز ملهمش علاقة بالكود: الـ ExecutionPolicy، وعلامة «الملف ده جاي من النت»، وإن اسم الملف لوحده مش بيشغّله. الدرس ده بيعدّيك منهم مرة واحدة.",
            how: R`الملف نص عادي، أي محرر ينفع، بس لازم الامتداد يبقى [[.ps1]] بالظبط. Notepad ساعات بيحفظه [[hello.ps1.txt]] من غير ما تاخد بالك، فشغّل إظهار الامتدادات في Explorer (View، Show، File name extensions)، وشوف تاب «الملفات وامتداداتها».

الترميز: PowerShell 7 بيقرا UTF-8 عادي. Windows PowerShell 5.1 بيقرا الملف اللي من غير BOM على إنه ANSI (ترميز لغة ويندوز)، فالعربي اللي جوه [[Write-Host]] يطلع رموز. لو هتكتب عربي وهتشغّل بـ 5.1، احفظ الملف «UTF-8 with BOM» من شريط VS Code تحت على اليمين. (الاستثناء: لو مفعّل «Beta: Use Unicode UTF-8 for worldwide language support» في إعدادات اللغة، الـ ANSI نفسه بيبقى UTF-8 فبيشتغل. ده كان مفعّل على الجهاز اللي جربت عليه، فمتعتمدش عليه.)

[[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]]: السكربتات اللي اتكتبت على جهازك تشتغل، واللي جاية من النت لازم تبقى موقّعة أو تعملها Unblock. ويندوز بيعرف إن الملف من النت من علامة مخفية اسمها Zone.Identifier بيحطها المتصفح، و [[Unblock-File]] بيشيلها. ومن Explorer نفس الحكاية: Properties، وعلّم على Unblock.

طرق التشغيل:
[[.\hello.ps1]] من جوه PowerShell، في نفس النافذة، والمتغيرات اللي السكربت بيعملها بتروح لما يخلص.
[[pwsh -File .\hello.ps1 -Name Sara]] من أي مكان (CMD، اختصار، Task Scheduler). ولو عايز النافذة تفضل مفتوحة بعد ما يخلص ضيف [[-NoExit]]. و [[-ExecutionPolicy Bypass]] بتعدّي الـ policy للتشغيلة دي بس من غير ما تغيّر إعدادات الجهاز. والاتنين قبل [[-File]]: [[pwsh -NoExit -File .\hello.ps1]]. لو كتبتهم بعد اسم السكربت بيروحوا للسكربت كـ arguments وبيتجاهلوا.
كليك يمين، Run with PowerShell: بيشغّله بـ Windows PowerShell 5.1 ([[powershell.exe -file]]) في نافذة بتتقفل أول ما يخلص.
الدبل كليك على .ps1 بيفتحه في Notepad مش بيشغّله، وده مقصود عشان محدش يشغّل سكربت بالغلط.

وفي VS Code: F5 بيشغّل الملف كله في الترمنال اللي تحت، و F8 بيشغّل السطر أو السطور اللي معلّم عليها بس، ودي أحسن طريقة تجرّب سطر سطر.`,
            when: "أول ما تكرر نفس الأوامر أكتر من مرتين. وكل سكربت في الدروس اللي جاية بيتعمل بنفس الطريقة دي: ملف، وحفظ، و .\ قبل الاسم.",
            mistakes: R`تعمل [[Set-ExecutionPolicy Unrestricted]] أو Bypass على الجهاز كله عشان «يشتغل وخلاص»، و RemoteSigned كفاية وأأمن. أو تكتب [[hello.ps1]] من غير [[.\]] وتفتكر الملف مش موجود. أو تشغّل بكليك يمين وتستغرب إن النافذة اتقفلت قبل ما تقرا حاجة: ضيف في آخر السكربت [[Read-Host "Press Enter to exit"]] لو هيتشغّل بالطريقة دي. أو تعمل [[Unblock-File]] لسكربت نازل من النت من غير ما تقراه: العلامة دي موجودة عشان تقراه الأول.`
          },
          teach: R`## الفكرة: ملف نصي فيه أوامر، وأمر واحد يشغّله

المثال ده مش سكربت، ده الخطوات اللي بتعملها **مرة واحدة** عشان تكتب أول سكربت وتشغّله: تعمل فولدر، وتفتح ملف، وتظبط الإذن، وتشغّل. وكود السكربت نفسه (hello.ps1) في الـ solCode، وهنفكّه في الآخر. كل اللي تحت اتجرّب على ويندوز 11 في PowerShell 7.6 و Windows PowerShell 5.1.

---

## ١. فولدر للسكربتات: [[New-Item -ItemType Directory $HOME\scripts -Force]]

~~~powershell
New-Item -ItemType Directory $HOME\scripts -Force
~~~

| الحتة | معناها |
|---|---|
| [[New-Item]] | اعمل حاجة جديدة (ملف أو فولدر) |
| [[-ItemType Directory]] | النوع فولدر مش ملف |
| [[$HOME]] | متغير جاهز فيه فولدرك الشخصي، زي [[C:\Users\Sara]] |
| [[\scripts]] | اسم الفولدر الجديد جوه فولدرك |
| [[-Force]] | لو الفولدر موجود متطلعش error، كمّل |

والناتج سطر بيوصف الفولدر اللي اتعمل:

~~~text الناتج
    Directory: C:\Users\ali

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----           10/6/2026  9:36 AM                scripts
~~~

الـ [[d]] في أول [[Mode]] يعني directory، يعني فولدر.

---

## ٢. ادخله وافتح الملف

~~~powershell
Set-Location $HOME\scripts
code hello.ps1
~~~

[[Set-Location]] (اختصاره [[cd]]) بيدخلك الفولدر. و [[code]] هو VS Code: بيفتح ملف اسمه hello.ps1، ولو مش موجود بيفتحه فاضي ويتعمل لما تعمل Save. اكتب جواه الكود اللي في الحل (هنشرحه تحت) واحفظ بـ Ctrl+S.

> الامتداد لازم يبقى [[.ps1]] بالظبط. لو استخدمت Notepad ممكن يحفظه [[hello.ps1.txt]] من غير ما تاخد بالك.

---

## ٣. الإذن: [[Get-ExecutionPolicy]]

ويندوز عنده إعداد اسمه **Execution Policy** بيقول «السكربتات مسموح تشتغل ولا لأ». اسأله الأول:

~~~powershell
Get-ExecutionPolicy
~~~

~~~text الناتج على الجهاز اللي اتجرّب عليه (في 7 و 5.1)
RemoteSigned
~~~

| القيمة | معناها |
|---|---|
| [[Restricted]] | مفيش سكربتات خالص. الافتراضي في 5.1 على ويندوز 10 و 11 |
| [[RemoteSigned]] | سكربتاتك تشتغل، واللي جاي من النت لازم يبقى موقّع أو تعمله Unblock |
| [[Unrestricted]] و [[Bypass]] | كله يشتغل، ومش محتاجهم |

ولو طلعلك [[Restricted]]، أي سكربت هيقف بالرسالة دي (جربتها بـ [[powershell -ExecutionPolicy Restricted]]):

~~~text الناتج
.\hello.ps1 : File ...\hello.ps1 cannot be loaded because running scripts is disabled on this system.
~~~

### الحل: [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]]

~~~powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
~~~

- [[Set-ExecutionPolicy]] غيّر الإعداد.
- [[-Scope CurrentUser]] لليوزر بتاعك بس، فمش محتاج أدمن ومش بتأثر على باقي اليوزرز.
- [[RemoteSigned]] القيمة اللي شرحناها فوق.

بتتعمل مرة واحدة على الجهاز، ومبتطبعش حاجة لو نجحت. (الأمر ده بيغيّر إعداد الجهاز، فمتجرّبش هنا؛ الكلام من docs مايكروسوفت.) وافتكر إن 5.1 و 7 كل واحد ليه الإعداد بتاعه.

---

## ٤. التشغيل: [[.\hello.ps1]]

~~~powershell
.\hello.ps1
.\hello.ps1 -Name Sara
~~~

~~~text الناتج
Hello, World! It's 09:36
Hello, Sara! It's 09:36
~~~

### ليه [[.\]]؟

[[.]] يعني «الفولدر اللي أنا فيه»، و [[\]] فاصل المسار. فـ [[.\hello.ps1]] يعني «الملف ده اللي هنا». لو كتبت الاسم لوحده، PowerShell بيدوّر في الأوامر وفي فولدرات الـ PATH بس، مش في الفولدر الحالي:

~~~text الناتج من hello.ps1 من غير .\ (PowerShell 7)
The term 'hello.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

ده مقصود: لو حد حط في فولدر ملف اسمه [[ls.ps1]]، ميتشغّلش بدل الأمر الحقيقي من غير ما تاخد بالك.

### [[-Name Sara]]

السكربت فيه parameter اسمه [[Name]] (هنشوفه في الكود)، فبتبعتله قيمة بالظبط زي أي أمر. و [[.\hello.ps1 Omar]] من غير [[-Name]] اشتغلت برضه وطبعت [[Hello, Omar! It's 09:36]]، لأن Name أول parameter.

---

## ٥. ملف نازل من النت: [[Unblock-File]]

~~~powershell
Unblock-File .\downloaded.ps1
~~~

المتصفح بيحط على أي ملف بينزله علامة مخفية اسمها **Zone.Identifier** (معناها «الملف ده جه من النت»). مع [[RemoteSigned]] الملف ده مش هيشتغل. جربت أحط العلامة دي بإيدي على ملف، فطلع:

~~~text الناتج (نفس الرسالة في 7 و 5.1)
... downloaded.ps1 is not digitally signed. You cannot run this script on the current system.
~~~

[[Unblock-File]] بيشيل العلامة، وبعدها اشتغل وطبع [[from net]]. **اقرا الملف قبل ما تعمله Unblock**، العلامة موجودة عشان كده.

---

## ٦. من بره PowerShell: [[pwsh -NoProfile -File]]

~~~powershell
pwsh -NoProfile -File .\hello.ps1 -Name Sara
~~~

| الحتة | معناها |
|---|---|
| [[pwsh]] | برنامج PowerShell 7 نفسه (5.1 اسمه [[powershell]]) |
| [[-NoProfile]] | متحمّلش ملف البروفايل بتاعك، فيبدأ أسرع ويتصرف زي أي جهاز |
| [[-File .\hello.ps1]] | شغّل الملف ده |
| [[-Name Sara]] | أي حاجة بعد اسم الملف بتروح للسكربت |

~~~text الناتج
Hello, Sara! It's 09:36
~~~

ده الشكل اللي بتحطه في اختصار على الديسكتوب أو في Task Scheduler. وأي option لـ pwsh نفسه (زي [[-NoProfile]] و [[-NoExit]]) لازم قبل [[-File]].

---

## ٧. كود السكربت نفسه (الـ solCode)

~~~powershell
param([string]$Name = "World")
$now = Get-Date -Format "HH:mm"
Write-Output "Hello, $Name! It's $now"
~~~

### السطر الأول: [[param([string]$Name = "World")]]

- [[param( )]] بيعرّف الـ arguments اللي السكربت بياخدها، ولازم يبقى أول سطر.
- [[[string]]] نوع القيمة: نص.
- [[$Name]] اسم المتغير، وهو نفسه اسم الـ parameter: [[-Name]].
- [[= "World"]] القيمة لو محدش بعت حاجة.

### السطر التاني: [[Get-Date -Format "HH:mm"]]

[[Get-Date]] بيجيب الوقت دلوقتي، و [[-Format]] بيحدد شكله: [[HH]] الساعة بنظام ٢٤، و [[mm]] الدقايق (سمول، لأن [[MM]] كابيتال يعني الشهر). والنتيجة نص زي [[09:36]] بيتحط في [[$now]].

### السطر التالت: [[Write-Output "..."]]

[[Write-Output]] بيطلّع النص. والنص بين double quotes، فـ [[$Name]] و [[$now]] جواه بيتبدّلوا بقيمهم. والـ [[']] في [[It's]] عادية جوه الـ double quotes.

---

## ٨. الكلمات المحجوزة (language keywords)

> **ممكن تفوّت القسم ده في أول قراية.** الكود اللي فيه بيستخدم الـ tokenizer بتاع PowerShell نفسه، وده متقدم. المهم منه فكرة واحدة: الكلمات دي مينفعش تبقى اسم أمر أو دالة، واللستة في الجدول تحت.

فيه كلمات هي اللغة نفسها، مش أوامر: [[if]] و [[foreach]] و [[function]] وغيرهم. PowerShell بيعرف يطلّع اللستة بنفسه من الـ tokenizer بتاعه:

~~~powershell
$T = [System.Management.Automation.Language.TokenTraits]
$kw = [enum]::GetValues([System.Management.Automation.Language.TokenKind]) |
  Where-Object { $T::HasTrait($_, 'Keyword') } | ForEach-Object { $T::Text($_) }
$kw.Count
$kw -join ' '
$tok = $null
$null = [System.Management.Automation.Language.Parser]::ParseInput('foreach ($x in 1) { if ($x) { break } else { return } }', [ref]$tok, [ref]$null)
($tok | Where-Object { $_.TokenFlags -band 'Keyword' } | ForEach-Object Text) -join ' '
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
52
begin break catch class continue data define do dynamicparam else elseif end exit filter finally for foreach from function if in param process return switch throw trap try until using var while workflow parallel sequence inlinescript configuration <dynamic keyword> public private static interface enum namespace module type assembly command hidden base default clean
foreach in if break else return
~~~

في Windows PowerShell 5.1 طلع [[50]]: نفس اللستة من غير [[default]] و [[clean]] (اتضافوا في 7).

| المجموعة | الكلمات | هتتعلمها في |
|---|---|---|
| القرار والتكرار | [[if]] [[elseif]] [[else]] [[switch]] [[foreach]] [[for]] [[while]] [[do]] [[until]] [[break]] [[continue]] | دروس [[if / switch]] و [[foreach / for / while]] |
| الدوال | [[function]] [[filter]] [[param]] [[begin]] [[process]] [[end]] [[clean]] [[dynamicparam]] [[return]] [[exit]] | [[function]] و [[pipeline function]] |
| الأخطاء | [[try]] [[catch]] [[finally]] [[throw]] [[trap]] | [[try / catch]] |
| الأنواع | [[class]] [[enum]] [[hidden]] [[static]] [[using]] | [[enum]] و [[class]] في «array و hashtable» |
| خاصة أو محجوزة | [[workflow]] [[parallel]] [[sequence]] [[inlinescript]] [[configuration]] [[data]] [[define]] [[from]] [[var]] | الأربعة الأولانين لـ workflows اللي كانت في 5.1 بس، و [[configuration]] لـ DSC، و [[data]] لقسم بيانات في سكربت، و [[define]] و [[from]] و [[var]] محجوزة من غير استخدام (من التوثيق about_Language_Keywords) |

السطر الأخير في الخرج بيوريك الـ parser بيعلّم الكلمات المحجوزة جوه سطر حقيقي. الفايدة العملية: متسمّيش متغيرات أو دوال بالكلمات دي، والـ editor بيلوّنها بلون مختلف عن الأوامر.

---

## الخلاصة

| الخطوة | الأمر | ليه |
|---|---|---|
| مرة واحدة | [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] | تسمح بسكربتاتك |
| كل سكربت | [[code name.ps1]] واحفظ | الامتداد [[.ps1]] بالظبط |
| التشغيل | [[.\name.ps1 -Param value]] | الـ [[.\]] لازمة |
| ملف من النت | اقراه وبعدين [[Unblock-File]] | يشيل علامة النت |
| من بره | [[pwsh -NoProfile -File .\name.ps1]] | للاختصارات و Task Scheduler |`,
          lines: [
            R`بيعمل فولدر اسمه scripts جوه فولدرك الشخصي ([[$HOME]] زي [[C:\Users\اسمك]]). [[-ItemType Directory]] بتقول إنه فولدر مش ملف، و [[-Force]] بتخليه ميطلعش error لو الفولدر موجود من قبل، فتقدر تشغّل السطر ده أكتر من مرة بأمان.`,
            R`بيدخلك الفولدر اللي لسه عاملينه (زي [[cd]]). مهم لأن السطور اللي بعده بتكتب اسم الملف من غير مسار، فلو انت واقف في فولدر تاني [[.\hello.ps1]] مش هيلاقي الملف.`,
            R`بيفتح [[hello.ps1]] في VS Code، ولو الملف مش موجود بيفتحه فاضي ويتعمل أول ما تحفظ. اكتب فيه كود الحل واحفظ. لو [[code]] طلع «not recognized» يبقى VS Code مش في الـ PATH، واستخدم [[notepad hello.ps1]] بداله.`,
            R`بيقولك الـ execution policy الفعّالة: القاعدة اللي بتحدد ويندوز يسمح بتشغيل ملفات [[.ps1]] ولا لأ. لو طلعت Restricted، أي سكربت هيترفض برسالة «running scripts is disabled on this system» حتى لو الكود سليم.`,
            R`بيخلي الـ policy بتاعتك RemoteSigned: السكربتات اللي انت كاتبها على جهازك تشتغل، واللي نازلة من النت لازم تبقى موقّعة. [[-Scope CurrentUser]] بتخلي التغيير ليوزرك بس، فمش محتاج أدمن. خلي بالك إن 5.1 و 7 كل واحد بيحفظ الإعداد ده لوحده، فلو عملته في واحد اعمله في التاني كمان.`,
            R`بيشغّل السكربت. الـ [[.\]] معناها «الملف ده من الفولدر اللي أنا فيه»، ولازمة لأن PowerShell مش بيدوّر على الأوامر في الفولدر الحالي (عشان محدش يحط ملف بنفس اسم أمر مشهور ويتشغّل بداله). لو كتبت [[hello.ps1]] بس هيقولك «not recognized» والملف قدامك.`,
            R`نفس التشغيل، بس بيبعت القيمة [[Sara]] للـ parameter اللي اسمه [[$Name]] في [[param()]] أول السكربت، فجوه السكربت [[$Name]] بقت Sara. لو نسيت [[-Name]] القيمة هتبقى فاضية ([[$null]]) إلا لو حاطط قيمة افتراضية.`,
            R`ملف نزل من النت ويندوز بيعلّم عليه علامة مخفية إنه «جاي من بره»، و RemoteSigned بيرفض يشغّله لأنه مش موقّع. [[Unblock-File]] بيشيل العلامة دي. اعملها بس بعد ما تقرا الكود وتتأكد منه، لأنها بتشيل الحماية الوحيدة اللي كانت قدامه.`,
            R`بيشغّل السكربت من بره PowerShell (من CMD أو اختصار أو Task Scheduler). [[-File]] بعدها اسم السكربت، وكل اللي بعده بيروح للسكربت كـ arguments، و [[-NoProfile]] بتمنع تحميل البروفايل بتاعك فالسكربت يشتغل في بيئة نضيفة وأسرع. في 5.1 نفس الكلام بس الأمر اسمه [[powershell]] مش [[pwsh]].`
          ],
          sol: R`[[hello.ps1]] من غير [[.\]] بيطلع في PowerShell 7: [[hello.ps1: The term 'hello.ps1' is not recognized as a name of a cmdlet, function, script file, or executable program.]]، وفي 5.1 نفس المعنى بكلمة [[operable program]] بدل [[executable program]]. ولو كاتبه بإيدك في نافذة مفتوحة، بيظهر تحته اقتراح: في 7 [[The command "hello.ps1" was not found, but does exist in the current location.]] وتحته الأمر الصح [[.\hello.ps1]]، وفي 5.1 سطر بيبدأ بـ [[Suggestion [3,General]:]] وآخره [[instead type: ".\hello.ps1"]]. (الاقتراح ده مبيظهرش لما الأمر جاي من [[-Command]] أو من سكربت.)

بعدين [[.\hello.ps1]] طبع [[Hello, World! It's 20:31]] (بالساعة بتاعتك)، و [[.\hello.ps1 -Name Sara]] طبع [[Hello, Sara! It's 20:31]]، و [[.\hello.ps1 Omar]] من غير كلمة [[-Name]] اشتغل برضه لأن Name أول parameter. نفس الناتج في PowerShell 7.6 و 5.1، ومن CMD بـ [[pwsh -NoProfile -File .\hello.ps1 -Name Sara]].

لو طلعلك [[cannot be loaded because running scripts is disabled on this system]] يبقى الـ policy لسه Restricted (جربتها بـ [[powershell -ExecutionPolicy Restricted]])، ولو [[is not digitally signed. You cannot run this script on the current system]] يبقى الملف متعلّم إنه من النت والـ policy بتاعتك RemoteSigned: علّمت ملف بإيدي بنفس العلامة اللي المتصفح بيحطها (stream اسمه Zone.Identifier) فطلع الـ error ده في 7 و 5.1، وبعد [[Unblock-File]] اشتغل. و Run with PowerShell على ويندوز 11 أمره في الـ registry [[powershell.exe -file]]، يعني 5.1 ونفس الـ policy، وبيقفل النافذة أول ما السكربت يخلص فمش هتلحق تقرا.`,
          solCode: R`# hello.ps1
param([string]$Name = "World")
$now = Get-Date -Format "HH:mm"
Write-Output "Hello, $Name! It's $now"`
        },
        {
          cmd: "المتغيرات والأنواع",
          title: "خزّن قيمة واعرف نوعها",
          desc: R`المتغير بيبدأ بـ [[$]] وبتحط فيه قيمة بـ [[=]]، ومش محتاج تقول نوعه: PowerShell بيعرف من القيمة. [["Ali"]] نص، و [[5]] رقم، و [[$true]] و [[$false]] (بالدولار) قيم صح وغلط، و [[$null]] «مفيش قيمة». و [[@("web", "api", "db")]] array، و [[@{ port = 3000; env = "dev" }]] hashtable (مفاتيح وقيم، و [[;]] بينهم). والشرح الكامل للتلاتة الأخيرة في درس «array و hashtable».

جوه double quotes [[$name]] بيتفك لقيمته، لكن أي حاجة بعد اسم المتغير ([[.Count]] أو [[[0]]]) لازم تتحط جوه [[$( )]]: [["items: $($list.Count)"]]. و single quotes مش بتفك حاجة خالص (درس النصوص).

[[$config.port]] قيمة من الـ hashtable بالنقطة، و [[$list[0]]] أول عنصر في الـ array (العد من صفر). و [[.GetType().Name]] بيقولك النوع (Int32 يعني رقم صحيح، String نص). وتقدر تحوّل بنفسك بكتابة النوع بين أقواس مربعة قبل القيمة: [[[int]"42"]].`,
          example: R`$name = "Ali"
$count = 5
$isAdmin = $false
$list = @("web", "api", "db")
$config = @{ port = 3000; env = "dev" }

"Name: $name, items: $($list.Count)"
$config.port
$list[0]
$count.GetType().Name`,
          try: "اطبع [[$list.Count]] جوه نص من غير [[$( )]] وشوف الفرق.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اطبع نوع كل قيمة: [[foreach ($v in 42, "42", 3.5, $true, @(1), @{}, (Get-Date)) { $v.GetType().Name }]].`, done: R`بالترتيب: [[Int32]] و [[String]] و [[Double]] و [[Boolean]] و [[Object[]]] و [[Hashtable]] و [[DateTime]]، نفس الناتج في 7.7 و 5.1.`, sol: R`~~~powershell
foreach ($v in 42, "42", 3.5, $true, @(1), @{}, (Get-Date)) { $v.GetType().Name }
~~~

~~~text الناتج (7.7 و 5.1)
Int32
String
Double
Boolean
Object[]
Hashtable
DateTime
~~~

**اقرا الناتج:**
- [[42]] من غير علامات = رقم صحيح ([[Int32]])، و [["42"]] بعلامات = نص، حتى لو شكله رقم.
- [[3.5]] = [[Double]] (رقم بكسور).
- [[$true]] = [[Boolean]].
- [[@(1)]] = لستة ([[Object[]]]: لستة ممكن يبقى فيها أي نوع) حتى لو فيها عنصر واحد.
- [[@{}]] = [[Hashtable]] (مفاتيح وقيم).
- [[(Get-Date)]] لازم بين أقواس جوه اللستة، وإلا [[Get-Date]] كانت هتتقرا كنص.

**ليه ده مهم:** نفس العملية بتعمل حاجة مختلفة حسب النوع. [[42 + 1]] = 43، و [["42" + 1]] = [["421"]]. التمرين الجاي بيوري الفخ ده.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عندك [[$s = 'port=3000']]. طلّع البورت بـ [[($s -split '=')[1] ]] وزوّد عليه 1 مرة من غير تحويل ومرة بـ [[[int]]] قبله.`, done: R`من غير تحويل بيطلع [[30001]] (لزق نصوص، لأن الشمال نص)، ومع [[[int]]] بيطلع [[3001]].`, sol: R`~~~powershell
$s = 'port=3000'
($s -split '=')[1] + 1
[int]($s -split '=')[1] + 1
~~~

~~~text الناتج (7.7 و 5.1)
30001
3001
~~~

**ليه:** [[-split]] بيرجّع نصوص دايمًا، فـ [[($s -split '=')[1]]] هو النص [["3000"]]. و [[+]] بيبص على **الشمال**: نص + أي حاجة = لزق نصوص، فطلع [["3000" + "1"]] = [["30001"]].

**[[[int]]] قبل:** بيحوّل النص لرقم الأول، فبقى [[3000 + 1]] = [[3001]]. لاحظ إن [[[int]]] بيطبق على اللي بعده على طول ([[($s -split '=')[1]]])، وبعدين [[+ 1]].

**الغلطة الشائعة:** [[($s -split '=')[1] + [int]1]]: تحويل اليمين مش بيفرق، لأن الشمال لسه نص والناتج لسه [[30001]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** جرّب المتغير اللي ليه نوع: [[[int]$n = 5]]، وبعدين [[$n = "12"]] و [[$n.GetType().Name]]، وبعدين [[$n = "abc"]]. وبعدين اطبع [[[int]2.5]] و [[[int]3.5]] و [[[int]2.6]].`, done: R`[[$n = "12"]] بيعدّي والنوع لسه [[Int32]]، و [[$n = "abc"]] بيطلع [[Cannot convert value "abc" to type "System.Int32"]] و [[$n]] بيفضل 12. والتقريب: [[[int]2.5]] بيطلع 2 و [[[int]3.5]] بيطلع 4 و [[[int]2.6]] بيطلع 3، يعني النص بيروح لأقرب رقم زوجي (banker's rounding) مش دايمًا لفوق. اتجرّب في 7.7 و 5.1.`, sol: R`~~~powershell
[int]$n = 5
$n = "12"; $n.GetType().Name
$n = "abc"
$n
[int]2.5; [int]3.5; [int]2.6
~~~

~~~text الناتج (7.7)
Int32
MetadataError: Cannot convert value "abc" to type "System.Int32". Error: "The input string 'abc' was not in a correct format."
12
2
4
3
~~~

في 5.1 نفس النتايج ونهاية الرسالة [[Error: "Input string was not in a correct format."]].

**[[[int]$n]] = متغير ليه نوع ثابت:** كل قيمة بتتحط فيه بعد كده بتتحوّل لـ Int32. [["12"]] اتحوّلت لـ 12 من غير كلام، و [["abc"]] مينفعش تبقى رقم فرفض **وساب القيمة القديمة** (12). ده مفيد في السكربتات: الغلطة بتظهر في سطر التخزين مش بعدين.

**التقريب:** [[[int]]] بيقرّب لأقرب رقم، ولو الكسر نص بالظبط ([[.5]]) بيروح للرقم **الزوجي**: 2.5 ← 2، و 3.5 ← 4. ده اسمه banker's rounding (افتراضي .NET) عشان الأخطاء متتجمعش لفوق في الحسابات الكتير. و 2.6 ← 3 عادي.

**لو عايز التقريب المدرسي:** [[[math]::Round(2.5, [MidpointRounding]::AwayFromZero)]] = 3.` },
            { lvl: 'تطبيق', t: R`**مسألة:** عندك قيمة جاية من اليوزر كنص ([[$in = '25']] مرة و [[$in = 'abc']] مرة). اكتب سطر بيحوّلها رقم ويزوّد ١، ولو مش رقم يطبع [[not a number]] من غير ولا error أحمر.`, done: R`الحل بـ [[-as]]: [[$n = $in -as [int]; if ($null -eq $n) { 'not a number' } else { $n + 1 }]] بيطبع [[26]] للأولى و [[not a number]] للتانية، لأن [[-as]] بيرجّع [[$null]] بدل ما يرمي error زي [[[int]'abc']]. في 7 و 5.1.`, sol: R`~~~powershell
foreach ($in in '25', 'abc') {
    $n = $in -as [int]
    if ($null -eq $n) { 'not a number' } else { $n + 1 }
}
~~~

~~~text الناتج (7.7 و 5.1)
26
not a number
~~~

**ليه [[-as]]:** [[[int]'abc']] بيرمي error أحمر ويوقف اللي بعده لو [[$ErrorActionPreference]] = Stop. أما [[-as [int]]] فبيقول «حاول، ولو منفعش رجّع [[$null]]» من غير أي error، فتسأل بـ [[if]] بنفسك.

**ليه [[$null -eq $n]] مش [[if (-not $n)]]:** لو اليوزر كتب [['0']]، [[$n]] = 0، و [[-not 0]] = True، فكان هيقول «not a number» على رقم سليم. [[$null -eq]] بيسأل عن «مفيش قيمة» بس. و [[$null]] على الشمال عادة كويسة (لو اليمين لستة المقارنة بتتصرف غلط).` },
            { lvl: 'سريع', t: R`**ابني:** عدّاد أيام لحد آخر السنة بالأنواع: [[([datetime]'2026-12-31' - (Get-Date).Date).Days]]. واعرف نوع ناتج الطرح بـ [[.GetType().Name]].`, done: R`بيطبع عدد أيام صحيح (قارنه بالتقويم)، ونوع الطرح [[TimeSpan]]، ومنه تقدر تاخد [[.TotalHours]] كمان. وبيشتغل نفس الشكل في 7 و 5.1.`, sol: R`~~~powershell
$d = [datetime]'2026-12-31' - (Get-Date).Date
$d.Days
$d.GetType().Name
$d.TotalHours
~~~

~~~text الناتج (يوم ٢٣ ديسمبر ٢٠٢٦، 7.7 و 5.1)
8
TimeSpan
192
~~~

**القراية:** من ٢٣ لـ ٣١ = ٨ أيام (زي التقويم)، و 8 × 24 = 192 ساعة.

**كل حتة:**
- **[[[datetime]'2026-12-31']]:** بيحوّل النص لتاريخ (الساعة 00:00). الشكل [[yyyy-MM-dd]] بيتفهم صح على أي لغة جهاز.
- **[[(Get-Date).Date]]:** النهارده الساعة 00:00. من غير [[.Date]] الطرح هيبقى فيه ساعات ودقايق، و [[.Days]] هيطلع 7 لو الساعة دلوقتي بعد نص الليل بشوية (٧ أيام و ١٢ ساعة مثلًا).
- **تاريخ − تاريخ = [[TimeSpan]]:** مدة، فيها [[.Days]] (الأيام الكاملة) و [[.TotalHours]] (المدة كلها بالساعات بكسور).` },
          ],
          flag: "script",
          deep: {
            why: "PowerShell بيتعامل مع أنواع بيانات متعددة، وفهمهم بيوفّر عليك errors كتيرة في السكربتات.",
            how: R`[[$num = 5]] integer. [[$str = "text"]] string. [[$bool = $true]] أو [[$false]]. [[$null]] فاضي.

فيه مجموعة special variables: [[$null]] فاضي، [[$true]] و[[$false]] boolean، [[$_]] pipeline variable.

للأنواع المركبة: [[$arr = @(1, 2, 3)]] array. [[$dict = @{name="Ali"; age=25}]] hashtable. وبتوصلهم بنفس الطريقة.

التحويل: [[[int]"5"]] نص لرقم. [[[string]42]] رقم لنص. [[[DateTime]"2024-01-01"]] نص لتاريخ. لو التحويل فشل بيطلع error، لو عايز تتجنب: [[$r = $null; [int]::TryParse("text", [ref]$r)]].`,
            when: "كل سكربت يتعامل مع أنواع مختلفة.",
            mistakes: "الخلط بين [[0]] و[[$false]] و[[$null]]: الـ if بيعتبرهم كلهم false، بس في المقارنة مش نفسهم: [[$null -eq 0]] بترجع False. وحط [[$null]] على الشمال دايمًا: [[$null -eq $x]]."
          },
          teach: R`## الفكرة: علبة ليها اسم، وجواها قيمة

المتغير اسم بتحط فيه قيمة عشان تستخدمها بعدين. المثال بيعمل ٥ متغيرات من ٥ أنواع، وبعدين يقرا منهم بـ ٤ طرق. اتجرّب كله كملف [[.ps1]] في PowerShell 7.6 و 5.1 وطلع نفس الناتج.

---

## ١. خمس متغيرات بخمس أنواع

~~~powershell
$name = "Ali"
$count = 5
$isAdmin = $false
$list = @("web", "api", "db")
$config = @{ port = 3000; env = "dev" }
~~~

كل سطر شكله واحد: [[$]] وبعدها اسم، وبعدين [[=]] يعني «حط فيه»، وبعدين القيمة. الأسطر دي مبتطبعش حاجة، لأن القيمة راحت للمتغير.

ومش بتقول النوع: PowerShell بيعرفه من شكل القيمة. و [[.GetType().Name]] بيقولك هو شافه إيه:

| السطر | القيمة | النوع اللي طلع |
|---|---|---|
| [[$name]] | [["Ali"]] بين علامات تنصيص | [[String]] نص |
| [[$count]] | [[5]] رقم من غير علامة عشرية | [[Int32]] رقم صحيح |
| [[$isAdmin]] | [[$false]] | [[Boolean]] صح أو غلط |
| [[$list]] | [[@( ... )]] | [[Object[]]] array |
| [[$config]] | [[@{ ... }]] | [[Hashtable]] |

### [[$false]] ليه بالدولار؟

لأن [[false]] من غير دولار PowerShell هيفتكرها اسم أمر. [[$true]] و [[$false]] و [[$null]] متغيرات جاهزة، فبتبدأ بدولار زي أي متغير.

### [[@("web", "api", "db")]]

[[@( )]] معناها «array»: لستة عناصر بترتيب، والفاصلة بين كل عنصر والتاني.

### [[@{ port = 3000; env = "dev" }]]

[[@{ }]] معناها hashtable: كل عنصر **مفتاح = قيمة**، و [[;]] بتفصل بينهم لو على سطر واحد. يعني [[port]] قيمته 3000، و [[env]] قيمته dev.

---

## ٢. القراءة: نص فيه متغيرات

~~~powershell
"Name: $name, items: $($list.Count)"
~~~

~~~text الناتج
Name: Ali, items: 3
~~~

النص لوحده في سطر بيتطبع، مش محتاج echo. وجوه الـ double quotes:

- [[$name]] اتبدّل بقيمته [[Ali]].
- [[$($list.Count)]]: [[.Count]] عدد العناصر، بس عشان النص يفهم إنها جزء من المتغير لازم تتحط في [[$( )]]، ومعناها «نفّذ اللي جوه وحط الناتج هنا».

ومن غير [[$( )]] (ده الـ try):

~~~text الناتج من "items: $list.Count"
items: web api db.Count
~~~

النص فكّ [[$list]] بس (العناصر بمسافات بينها) وساب [[.Count]] كلام عادي.

---

## ٣. قيمة من الـ hashtable: [[$config.port]]

~~~powershell
$config.port
~~~

~~~text الناتج
3000
~~~

النقطة بعد الـ hashtable معناها «هات قيمة المفتاح ده». ونفس الحكاية بالأقواس: [[$config["env"]]] طلعت [[dev]].

---

## ٤. عنصر من الـ array: [[$list[0]]]

~~~powershell
$list[0]
~~~

~~~text الناتج
web
~~~

الرقم بين [[[ ]]] اسمه index، والعد بيبدأ من **صفر**: [[0]] الأول، و [[1]] التاني، و [[2]] التالت. ولو طلبت [[$list[3]]] (مش موجود) مبيطلعش error، بيرجع [[$null]] بهدوء.

---

## ٥. النوع: [[$count.GetType().Name]]

~~~powershell
$count.GetType().Name
~~~

~~~text الناتج
Int32
~~~

- [[.GetType()]] method (فعل) موجودة على أي قيمة، بترجع وصف كامل للنوع. والأقواس [[()]] بعد اسم الـ method لازمة عشان تتنفذ.
- [[.Name]] من الوصف ده خد الاسم بس.

[[Int32]] يعني رقم صحيح بياخد 32 bit (من حوالي سالب ٢ مليار لموجب ٢ مليار). ولو كتبت [[3.5]] النوع بيبقى [[Double]] (رقم بكسور).

---

## ٦. التحويل بإيدك: [[[int]"42"]]

النوع بين أقواس مربعة قبل القيمة معناه «حوّلها للنوع ده». والفرق باين في الجمع:

~~~text الناتج
[int]"42" + 1    →  43     (رقم + رقم)
"42" + 1         →  421    (نص + حاجة = لزق)
~~~

وده مهم لأن أي قيمة جاية من ملف أو من [[Read-Host]] بتيجي نص.

---

## ٧. متغيرات PowerShell بيملاها لوحده (automatic variables)

فيه متغيرات انت مبتعملهاش: PowerShell بيحط فيها قيمة لوحده، وانت بتقراها بس.

~~~powershell
"PSEdition=$PSEdition IsWindows=$IsWindows IsLinux=$IsLinux IsMacOS=$IsMacOS"
if ($IsWindows -or $PSEdition -eq 'Desktop') { 'ويندوز' } else { 'مش ويندوز' }
$PSHOME
1..3 | ForEach-Object { $PSItem * 10 }
function Get-Sum { $t = 0; foreach ($n in $input) { $t += $n }; $t }
1..4 | Get-Sum
$box = [pscustomobject]@{ W = 3; H = 4 }
$box | Add-Member -MemberType ScriptMethod -Name Area -Value { $this.W * $this.H }
$box.Area()
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
PSEdition=Core IsWindows=True IsLinux=False IsMacOS=False
ويندوز
C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe
10
20
30
10
12
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
PSEdition=Desktop IsWindows= IsLinux= IsMacOS=
ويندوز
C:\Windows\System32\WindowsPowerShell\v1.0
10
20
30
10
12
~~~

| المتغير | فيه إيه | اتشاف فوق |
|---|---|---|
| [[$PSEdition]] | [[Core]] (PowerShell 6 وما بعده) أو [[Desktop]] (Windows PowerShell 5.1) | السطر الأول |
| [[$IsWindows]] | [[True]] لو الجهاز ويندوز | في 5.1 **فاضي**: المتغير مش موجود هناك، فـ [[if ($IsWindows)]] لوحدها تقول «مش ويندوز» على ويندوز |
| [[$IsLinux]] و [[$IsMacOS]] | [[True]] على لينكس أو ماك | عشان كده السطر التاني بيسأل [[$PSEdition -eq 'Desktop']] كمان: 5.1 ويندوز دايمًا |
| [[$PSHOME]] | الفولدر اللي PowerShell نفسه متسطّب فيه | مختلف بين 7.7 (من الـ Store هنا) و 5.1 |
| [[$PSItem]] | الـ object اللي في الـ pipeline دلوقتي، وهو هو [[$_]] باسم أطول | [[1..3]] بقوا [[10 20 30]] |
| [[$input]] | كل اللي داخل الدالة من الـ pipeline، تلفّ عليه بـ [[foreach]] | [[1..4]] جمعهم [[10]] |
| [[$this]] | جوه method بتاعة object (أو class): الـ object نفسه | [[3 * 4]] = [[12]] |

**الفخ:** متعملش متغير بالأسماء دي. جربنا [[$input = 'mine']] جوه دالة جايلها [[1, 2]] من الـ pipeline (في 7.7 و 5.1): PowerShell قبلها من غير أي خطأ، والـ [[foreach ($i in $input)]] لفّ على [[mine]] بس، فقيمة الـ pipeline ضاعت في صمت. التوثيق بيقول نفس الكلام عن كل المتغيرات التلقائية: متكتبش فيها.

---

## ٨. متغيرات بتغيّر سلوك PowerShell (preference variables)

النوع التاني موجود من الأول بقيمة افتراضية، وانت **بتغيّره** عشان PowerShell يتصرّف بشكل تاني. التغيير بيعيش لحد ما تقفل الجلسة (ولو عايزه دايم، حطه في الـ [[$PROFILE]]).

~~~powershell
$a = 'x', 'y', 'z'
"$a"
$OFS = '-'
"$a"
Remove-Variable OFS
$o = [pscustomobject]@{ Name = 'lab'; Items = 1..10 }
$FormatEnumerationLimit
$o | Format-List
$FormatEnumerationLimit = 2
$o | Format-List
$MaximumHistoryCount
$OutputEncoding.WebName
"[$PSNativeCommandArgumentPassing]"
New-Item -ItemType Directory lab -Force | Out-Null
'a' | Set-Content lab\one.txt
$PSDefaultParameterValues['Get-ChildItem:Name'] = $true
Get-ChildItem lab
$PSDefaultParameterValues.Clear()
(Get-ChildItem lab).GetType().Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (الأسطر الفاضية حوالين Format-List اتشالت)
x y z
x-y-z
4
Name  : lab
Items : {1, 2, 3, 4…}
Name  : lab
Items : {1, 2…}
4096
utf-8
[Windows]
one.txt
FileInfo
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 (الأسطر الفاضية اتشالت)
x y z
x-y-z
4
Name  : lab
Items : {1, 2, 3, 4...}
Name  : lab
Items : {1, 2...}
4096
us-ascii
[]
one.txt
FileInfo
~~~

| المتغير | بيتحكّم في إيه | الافتراضي هنا |
|---|---|---|
| [[$OFS]] | الفاصل لما array تتحط جوه نص [["$a"]] | مسافة. خليناه [[-]] فبقى [[x-y-z]]، و [[Remove-Variable]] رجّعه |
| [[$FormatEnumerationLimit]] | كام عنصر من لستة يتعرض في [[Format-List]] و [[Format-Table]] قبل [[…]] | [[4]]. لو عايز الكل: [[-1]] |
| [[$MaximumHistoryCount]] | كام أمر [[Get-History]] يفتكره في الجلسة | [[4096]] |
| [[$OutputEncoding]] | الـ encoding اللي PowerShell بيبعت بيه نص لبرنامج خارجي في الـ pipe | 7.7 [[utf-8]] و 5.1 [[us-ascii]]: في 5.1 العربي بيوصل علامات استفهام (التجربة تحت الجدول) |
| [[$PSNativeCommandArgumentPassing]] | إزاي الـ arguments تتبعت للبرامج الخارجية | 7.7 [[Windows]]، و 5.1 مش موجود (فاضي) |
| [[$PSDefaultParameterValues]] | قيمة افتراضية لـ parameter في cmdlet، بالشكل [['Cmdlet:Parameter']] | فاضي. حطينا [[Get-ChildItem:Name]] فرجع اسم بس، وبعد [[Clear()]] رجع [[FileInfo]] |

تجربة [[$OutputEncoding]]: بعتنا [['سلام']] لـ [[node]] يطبع الـ bytes اللي وصلته بالـ hex:

~~~powershell
$hex = "let b=[];process.stdin.on('data',d=>b.push(d)).on('end',()=>console.log(Buffer.concat(b).toString('hex')))"
$OutputEncoding.WebName
'سلام' | node -e $hex
$OutputEncoding = [Text.Encoding]::UTF8
'سلام' | node -e $hex
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
utf-8
d8b3d984d8a7d9850d0a
efbbbfd8b3d984d8a7d9850d0a
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1 على الجهاز ده
us-ascii
efbbbf3f3f3f3f0d0a
efbbbfefbbbfd8b3d984d8a7d9850d0a
~~~

[[d8b3 d984 d8a7 d985]] هي «سلام» في UTF-8، و [[3f]] هي [[?]]: فـ 5.1 بعت [[????]]. بعد [[[Text.Encoding]::UTF8]] الحروف وصلت صح، بس قدامها [[efbbbf]] (BOM) لأن الـ encoding ده بيكتب BOM، وفي 5.1 على الجهاز ده ظهر BOM زيادة في أول الـ pipe في الحالتين. برنامج بيقرا أول byte (زي parser JSON) ممكن يتلخبط منه، فجرّب على برنامجك.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| متغير | [[$x = قيمة]] |
| صح وغلط وفاضي | [[$true]] و [[$false]] و [[$null]] (بالدولار) |
| لستة | [[@("a", "b")]] وتقرا [[$x[0]]] |
| مفتاح وقيمة | [[@{ k = 1; j = 2 }]] وتقرا [[$x.k]] |
| خاصية جوه نص | [[$( )]]: [["$($x.Count)"]] |
| النوع | [[$x.GetType().Name]] |
| تحويل | [[[int]"42"]] |`,
          lines: [
            R`بيحط النص [[Ali]] في متغير اسمه [[$name]]. كل متغير في PowerShell بيبدأ بـ [[$]]، ومش محتاج تعلن نوعه: PowerShell بيعرف إنه string من الـ quotes.`,
            R`رقم صحيح من غير quotes، فـ PowerShell بيخزّنه كـ Int32 وتقدر تجمع عليه. لو كتبته [["5"]] بين quotes هيبقى نص، و [["5" + 1]] هيطلع [[51]] مش 6.`,
            R`قيمة boolean (صح أو غلط). في PowerShell بتتكتب [[$false]] و [[$true]] بالدولار لأنهم متغيرات جاهزة؛ لو كتبت [[false]] من غير دولار PowerShell هيعاملها كاسم أمر يدوّر عليه ويشغّله، مش كقيمة.`,
            R`array فيها ٣ نصوص: [[@( )]] وجواها العناصر بفاصلة. الـ [[@( )]] بتضمن إن الناتج array حتى لو فيها عنصر واحد بس، وده مهم لما تيجي تعد بـ [[.Count]] أو تلف عليها.`,
            R`hashtable: كل عنصر مفتاح وقيمة ([[port = 3000]])، جوه [[@{ }]]، والعناصر بينها [[;]] لو على نفس السطر (أو سطر جديد بدلها). بتستخدمها لما عايز تجيب قيمة باسمها مش برقم مكانها.`,
            R`نص بين double quotes فالمتغيرات جواه بتتبدّل بقيمتها. [[$name]] لوحده بيتفك عادي، لكن [[$list.Count]] من غير [[$( )]] هيطلع «web api db.Count» لأنه بيفك [[$list]] بس ويسيب [[.Count]] كلام. الـ [[$( )]] بتنفّذ اللي جواها كله وتحط الناتج.`,
            R`بيقرا قيمة المفتاح [[port]] من الـ hashtable بالنقطة، فيطبع 3000. ولو المفتاح مش موجود مش بيطلع error، بيرجّع [[$null]] بهدوء، فغلطة في اسم المفتاح ممكن تعدي من غير ما تاخد بالك.`,
            R`أول عنصر في الـ array، لأن العد بيبدأ من صفر: [[$list[0]]] هي web و [[$list[2]]] هي db. لو طلبت رقم بره الحدود ([[$list[5]]]) بيرجّع [[$null]] من غير error.`,
            R`بيسأل المتغير عن نوعه: [[GetType()]] بترجّع النوع و [[.Name]] اسمه المختصر، فيطبع Int32. مفيد لما حاجة تتصرف غريب، زي رقم جاي من ملف وطلع String فالمقارنة بقت مقارنة نصوص.`
          ],
          sol: R`[["items: $list.Count"]] طبعت [[items: web api db.Count]]: الـ double quotes فكّت [[$list]] بس (العناصر بمسافات) وسابت [[.Count]] نص عادي. أما [[items: $($list.Count)]] فطبعت [[items: 3]]. وبـ single quotes [['items: $($list.Count)']] طبعت الكلام زي ما هو من غير أي فك.

القاعدة: أي حاجة بعد اسم المتغير (نقطة، أقواس، index) لازم تبقى جوه [[$( )]] في النص. ونفس الحكاية [["$config.port"]] هتطبع حاجة زي [[System.Collections.Hashtable.port]] بدل 3000.`,
          solCode: R`$list = @("web", "api", "db")
"items: $list.Count"
"items: $($list.Count)"
'items: $($list.Count)'`
        },
        {
          cmd: "النصوص (strings)",
          title: "اشتغل على النصوص: دمج وتنسيق وتقطيع",
          desc: R`نص بين double quotes [["..."]] بيتفك: أي [[$name]] جواه بتتبدّل بقيمتها. ونص بين single quotes [['...']] بيتكتب زي ما هو حرف حرف من غير أي تبديل، ودي اللي تستخدمها مع الـ regex والمسارات اللي فيها [[$]]. ولو جوه الـ double quotes عايز حاجة أكتر من اسم متغير (خاصية زي [[.Count]]، أو index زي [[[0]]]، أو أمر)، حطها في [[$( )]].

[[-f]] اسمه format operator: الشمال نص فيه أماكن مترقمة [[{0}]] و [[{1}]]، واليمين القيم بالترتيب. وتقدر تحدد الشكل: [[{1:N1}]] رقم برقم واحد بعد العلامة، و [[{0:D3}]] رقم ٣ خانات بأصفار (007). والـ backtick هو حرف الـ escape في PowerShell (مش [[\]] زي bash): [[$__btn]] سطر جديد، و [[$__btt]] tab. و [[@" ... "@]] اسمه here-string: نص على كذا سطر، بيتفك زي الـ double quotes، والـ [["@]] اللي بيقفله لازم يبقى في أول سطره لوحده.

للتعديل: [[-replace 'regex', 'بدل']] يبدّل (بـ regex، فالنقطة لازم [[\.]])، و [[-split ',']] يقطّع النص لـ array عند كل فاصلة، و [[-join ' | ']] العكس: يلزق array لنص واحد. وكل نص عنده methods: [[.Trim()]] تشيل المسافات من الطرفين، و [[.Substring(0, 5)]] ٥ حروف من أول حرف (العد من صفر)، و [[.ToUpper()]] و [[.EndsWith(".gz")]] وغيرهم، وتعرفهم كلهم بـ [["x" | Get-Member]].`,
          example: R`$name = "Sara"
$files = @("a.txt", "b.txt")
"Hello $name"
'Hello $name'
"Count: $($files.Count), first: $($files[0])"
"Total: {0} files, {1:N1} MB" -f 12, 3.14159
"Path:$__btt$HOME$__btnDone"
$msg = @"
User: $name
Date: $(Get-Date -Format yyyy-MM-dd)
"@
$msg
"report_2026.txt" -replace '\.txt$', '.md'
"a,b,,c" -split ','
"web", "api", "db" -join ' | '
"  hello  ".Trim()
"PowerShell".Substring(0, 5)
"PowerShell".ToUpper()
"file.tar.gz".EndsWith(".gz")`,
          try: R`اعمل [[$v = "v2.15.0"]] وطلّع منه رقم الـ minor (15) مرة بـ [[-split]] ومرة بـ [[-replace]]. وبعدين اطبع [["{0:D3}" -f 7]].`,
          practice: [
            { lvl: 'سريع', t: R`**أشكال:** اطبع سطر جدول بأعمدة ثابتة: [["[{0,-12}{1,8:N1} MB]" -f 'node_modules', 123.456]].`, done: R`الناتج [[[node_modules   123.5 MB]]]: الاسم واخد ١٢ خانة ومحاذي شمال ([[-12]] بالسالب)، والرقم ٨ خانات محاذي يمين برقم واحد بعد العلامة. والأقواس المربعة بتوريك فين المسافات.`, sol: R`~~~powershell
"[{0,-12}{1,8:N1} MB]" -f 'node_modules', 123.456
"[{0,-12}{1,8:N1} MB]" -f 'src', 4.04
~~~

~~~text الناتج (7.7 و 5.1)
[node_modules   123.5 MB]
[src              4.0 MB]
~~~

**فك [[{1,8:N1}]]:** رقم العنصر ([[1]] = تاني قيمة بعد [[-f]])، وبعد الفاصلة العرض ([[8]] خانات)، وبعد النقطتين الشكل ([[N1]] = رقم بفواصل الآلاف ورقم واحد بعد العلامة). العرض الموجب = محاذاة يمين (الأرقام)، والسالب ([[-12]]) = محاذاة شمال (الأسامي).

**السطر التاني بيثبت الفكرة:** [[src]] اتمدّت بمسافات لحد ١٢ خانة، و [[4.0]] اتزقت يمين لحد ٨، فالعمودين على نفس الخط.

**الحد:** لو الاسم أطول من ١٢ مش بيتقص، بيزق الباقي (المشروع المتوسط التاني بيحل ده بعرض محسوب من أطول اسم).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** قطّع سطر لوج: [[$p = '2026-10-29 14:03:11 ERROR db timeout' -split ' ', 4]]، واطبع [[$p.Count]] و [[$p[2] ]] و [[$p[3] ]]. وبعدين نفس الحاجة من غير [[, 4]].`, done: R`مع الـ 4: [[$p.Count]] بيطلع 4، و [[$p[2] ]] بيطلع ERROR، و [[$p[3] ]] بيطلع [[db timeout]] كاملة بالمسافة اللي جواها، لأن الرقم معناه «٤ حتت بالكتير». ومن غيره العدد 5 والرسالة اتقسمت.`, sol: R`~~~powershell
$p = '2026-10-29 14:03:11 ERROR db timeout' -split ' ', 4
$p.Count; $p[2]; $p[3]
$q = '2026-10-29 14:03:11 ERROR db timeout' -split ' '
$q.Count; $q[3]
~~~

~~~text الناتج (7.7 و 5.1)
4
ERROR
db timeout
5
db
~~~

**[[, 4]] = «٤ حتت بالكتير»:** بيقسم عند أول ٣ مسافات وبعدين يسيب الباقي حتة واحدة، فالرسالة [[db timeout]] فضلت كاملة. ده بالظبط اللي محتاجه في سطور اللوج: التاريخ والوقت والمستوى ثابتين، والرسالة فيها مسافات بعدد مش معروف.

**من غير الرقم:** كل مسافة فاصل، فـ [[$q[3]]] = [[db]] بس، والرسالة اتقسمت.

**الترقيم من صفر:** [[$p[0]]] التاريخ، و [[$p[1]]] الوقت، و [[$p[2]]] المستوى.` },
            { lvl: 'تحدي', t: R`**مسألة:** زوّد الـ minor في [[v2.15.0]] وخليه [[v2.16.0]] (والـ patch يرجع صفر). وجرّب كمان [[-replace]] بـ [[$1]] مرة والنص التاني بين single quotes ومرة بين double quotes.`, done: R`الناتج [[v2.16.0]]. و [['v2.15.0' -replace '^v(\d+)\.(\d+)\.(\d+)$', 'v$1.$2']] بيطلع [[v2.15]]، بينما نفس السطر والتاني بين double quotes ([["v$1.$2"]]) بيطلع [[v.]]، لأن PowerShell فك [[$1]] كمتغير فاضي قبل ما [[-replace]] يشوفه. اتجرّب في 7.7 و 5.1.`, sol: R`~~~powershell
$v = 'v2.15.0'
if ($v -match '^v(\d+)\.(\d+)\.(\d+)$') { 'v{0}.{1}.0' -f $Matches[1], ([int]$Matches[2] + 1) }
'v2.15.0' -replace '^v(\d+)\.(\d+)\.(\d+)$', 'v$1.$2'
'v2.15.0' -replace '^v(\d+)\.(\d+)\.(\d+)$', "v$1.$2"
~~~

~~~text الناتج (7.7 و 5.1)
v2.16.0
v2.15
v.
~~~

**السطر الأول:** الـ regex فيه ٣ مجموعات بين أقواس ([[(\d+)]] = رقم أو أكتر)، و [[$Matches[1]]] و [[[2]]] و [[[3]]] هما الأرقام كنصوص. [[[int]]] قبل الـ minor عشان [[+ 1]] يبقى جمع مش لزق (التمرين التاني في درس المتغيرات)، والـ patch مكتوبة [[0]] على طول.

**ليه [["v$1.$2"]] طلّع [[v.]]:** بين double quotes PowerShell بيفك المتغيرات **قبل** ما ينفّذ السطر، و [[$1]] و [[$2]] متغيرات PowerShell فاضية، فالنص اللي وصل لـ [[-replace]] كان [["v."]]. بين single quotes النص وصل زي ما هو ([['v$1.$2']]) و [[-replace]] فهم [[$1]] كـ «المجموعة الأولى».

**القاعدة:** الجزء التاني من [[-replace]] دايمًا single quotes. ولو محتاج متغير PowerShell كمان: [["v$__bt$1.$minor"]] (الـ backtick بيمنع فك [[$1]]).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[$total = 1234.5; "Total: $total.ToString('N2')"]]. شغّله، واعرف ليه طبع كده، وصلّحه بطريقتين.`, done: R`طبع [[Total: 1234.5.ToString('N2')]]: جوه النص [[$total]] بس اللي اتبدّل والباقي كلام عادي. والتصليح [["Total: $($total.ToString('N2'))"]] أو [["Total: {0:N2}" -f $total]]، والاتنين بيطبعوا [[Total: 1,234.50]] (الفواصل حسب لغة الجهاز؛ عندنا en-US).`, sol: R`~~~powershell
$total = 1234.5
"Total: $total.ToString('N2')"
"Total: $($total.ToString('N2'))"
"Total: {0:N2}" -f $total
~~~

~~~text الناتج (7.7 و 5.1، لغة الجهاز en-US)
Total: 1234.5.ToString('N2')
Total: 1,234.50
Total: 1,234.50
~~~

**ليه السطر الأول طبع كده:** جوه double quotes PowerShell بيبدّل **اسم المتغير بس** ([[$total]])، والنقطة وكل اللي بعدها كلام عادي. فطلع [[1234.5]] وبعده النص [[.ToString('N2')]] حرف بحرف.

**التصليح ١: [[$( )]]:** أي كود جوه [[$( )]] بيتنفّذ والناتج بيتحط مكانه. لازمة لأي حاجة أكتر من اسم متغير: [[$($x.Name)]] و [[$($a + $b)]].

**التصليح ٢: [[-f]]:** النص قالب و [[{0:N2}]] مكان القيمة الأولى بشكل [[N2]] (فواصل ورقمين بعد العلامة). أنضف لما يبقى فيه كذا قيمة.

**الفواصل:** [[1,234.50]] لأن لغة الجهاز [[en-US]]. على جهاز [[de-DE]] [[N2]] بيطلّع [[1.234,50]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** السكربت ده مبيطبعش ولا سطر، حتى [[start]]. ليه؟ وصلّحه من غير ما تغيّر شكل الناتج، وبعدين قول ليه السطر الأخير (لو شلت الغلطة الأولى بس) هيطبع جزء فاضي من غير خطأ.

~~~powershell progress.ps1
"start"
$files = 'a.txt', 'b.txt'
$i = 1
foreach ($n in $files) { "file $i: $n"; $i++ }
"owner $env:USERNAME, user $n:last"
~~~`, done: R`السكربت بيطبع [[start]] و [[file 1: a.txt]] و [[file 2: b.txt]] والسطر الأخير فيه اسم الملف الأخير بعد [[user]]، في 7 و 5.1.`, sol: R`~~~powershell progress.ps1
"start"
$files = 'a.txt', 'b.txt'
$i = 1
foreach ($n in $files) { "file $__{i}: $n"; $i++ }
"owner $env:USERNAME, user $__{n}:last"
~~~

~~~text الناتج (7.6 و 5.1، الاسم بعد owner اسم اليوزر عندك)
start
file 1: a.txt
file 2: b.txt
owner lab, user b.txt:last
~~~

**ليه مكانش بيطبع حاجة:** [["file $i: $n"]] فيها [[$i:]] ووراها مسافة، فالـ parser شافها متغير من مكان اسمه [[i]] من غير اسم، ووقف الملف كله بـ [[Variable reference is not valid. ':' was not followed by a valid variable name character.]] قبل ما ينفّذ أي سطر.

**والسطر الأخير:** [[$n:last]] شكلها صح (بعد النقطتين حروف)، فبتتقري «متغير [[last]] في مكان [[n]]»، ومفيش حاجة كده، فبتطلع فاضية من غير خطأ: [[user ]]. و [[$env:USERNAME]] صح لأن [[env]] مكان حقيقي، والـ [[,]] بعده مش جزء من الاسم.

الغلطة الشائعة: تصلّح أول سطر بس لأن الخطأ بيشاور عليه، وتسيب [[$n:last]] لأنها مبتطلّعش خطأ.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** قبل ما تشغّل، اكتب عدد الحتت لكل سطر: [[('a,b,,c' -split ',').Count]] و [[('a b  c' -split '\s+').Count]] و [[('a.b' -split '.').Count]] و [[('a.b' -split '\.').Count]].`, done: R`[[4]] (الحتة الفاضية بتتعد) و [[3]] و [[4]] و [[2]]. التالت هو الفخ: [[-split]] بياخد regex و [[.]] معناها «أي حرف» فكل حرف بقى فاصل والناتج ٤ نصوص فاضية. نفس الأرقام في 7 و 5.1.`, sol: R`~~~powershell
('a,b,,c' -split ',').Count
('a b  c' -split '\s+').Count
('a.b' -split '.').Count
('a.b' -split '\.').Count
~~~

~~~text الناتج (7.7 و 5.1)
4
3
4
2
~~~

**كل سطر:**
1. [['a,b,,c']]: بين الفاصلتين ورا بعض حتة فاضية، وبتتعد: [[a]] و [[b]] ونص فاضي و [[c]] = 4.
2. [[\s+]] = «مسافة واحدة أو أكتر»، فالمسافتين بعد [[b]] فاصل واحد: [[a]] و [[b]] و [[c]] = 3.
3. **الفخ:** [[-split]] بياخد regex، و [[.]] في regex = «أي حرف». فكل حرف من التلاتة بقى فاصل، والناتج ٤ نصوص فاضية (قبل وبين وبعد).
4. [[\.]] = النقطة نفسها، فـ [[a]] و [[b]] = 2.

**لو مش عايز regex خالص:** [['a.b' -split '.', 0, 'SimpleMatch']] (طلّع 2 برضه)، أو [[[regex]::Escape('.')]] لما الفاصل جاي من متغير.` },
          ],
          flag: "script",
          deep: {
            why: "أغلب شغل السكربتات نصوص: أسامي ملفات تبنيها، ورسايل تطبعها، وسطور لوج تقطّعها، وأرقام نسخ تقارنها. ولو مفهمتش الفرق بين نوعين علامات التنصيص هتلاقي [[$name]] متطبعة حرفيًا، أو مسار فيه [[$]] اتبوظ.",
            how: R`الفك (interpolation) جوه [["..."]] بياخد اسم المتغير بس: [["$file.Name"]] بيطبع قيمة [[$file]] كلها وبعدها [[.Name]] كنص. الصح [["$($file.Name)"]]. ولو بعد الاسم حرف ممكن يتلزق فيه زي [["$name_log"]] (هيدوّر على متغير اسمه name_log)، اكتبه [["$($name)_log"]].

الـ escape بالـ backtick جوه [["..."]] بس: [[$__btn]] سطر، و [[$__btt]] tab، و [[$__bt$]] دولار حرفي، و [[$__bt"]] علامة تنصيص. وجوه [['...']] مفيش escape خالص، وعشان تكتب [[']] جواها اكتبها مرتين: [['it''s']].

[[-f]] بيستخدم إعدادات اللغة بتاعة الجهاز: على ويندوز إنجليزي [[{0:N1}]] لـ 3.14159 بتطلع 3.1، وعلى جهاز لغته عربي ممكن تطلع بعلامة عشرية عربي (جربتها بلغة ar-EG: PowerShell 7 طلّع [[3٫1]] بالفاصلة العربي، و 5.1 طلّع [[3.1]]، لأن كل نسخة بتجيب إعدادات اللغة من مكان مختلف). لو النص ده رايح ملف أو API، استخدم [[.ToString("F1", [cultureinfo]::InvariantCulture)]].

[[-replace]] و [[-split]] بياخدوا regex. فـ [[-split '.']] هيقطّع عند كل حرف (النقطة يعني أي حرف) ويرجع فاضي. الصح [[-split '\.']]، أو [[.Split('.')]] (الـ method بتاخد نص عادي مش regex). وفي [[-replace]] تقدر ترجّع جزء من اللي لقيته: [['v2.15.0' -replace '^v(\d+)\.(\d+).*', '$2']] بيرجع 15، و [['$2']] لازم بين single quotes عشان PowerShell ميفكهاش كمتغير.

و [[-join]] من غير حاجة على الشمال ([[-join $list]]) بيلزقهم من غير فاصل. و [[-split]] على سطور ملف: [[(Get-Content f.txt -Raw) -split "$__btr?$__btn"]].`,
            when: "أسامي ملفات بالتاريخ، رسايل للمستخدم، تقطيع CSV بسيط أو سطور لوج، تجهيز JSON صغير، ومقارنة أرقام نسخ.",
            mistakes: R`[["$obj.Property"]] من غير [[$( )]] فيطبع [[System.Collections.Hashtable.port]] أو اسم النوع. و [[\n]] زي bash بدل [[$__btn]] فيتطبع حرفيًا. و [[-split '.']] أو [[-replace '.', '']] ناسي إنها regex. وكلام بعد [[@"]] على نفس السطر ([[No characters are allowed after a here-string header]])، أو مسافة قبل [["@]] اللي بيقفل ([[White space is not allowed before the string terminator]]): الاتنين ParserError. وخلي بالك إن الـ backtick جوه مسار بين double quotes بيبوّظه: [["C:$__btnew"]] بقت C: وسطر جديد و ew. وكمان [["frame $f:"]] (نقطتين بعد الاسم): الـ [[:]] بتتقري scope زي [[$env:]]، فالسكربت كله مبيتحللش ([[Variable reference is not valid]])، ولو بعدها حروف ([["$user:home"]]) القيمة بتطلع فاضية في صمت. الحل [["$__{f}:"]].`
          },
          teach: R`## الفكرة: ٣ أسئلة عن أي نص

المثال طويل بس كله تلات أسئلة: النص بيتفك ولا لأ (نوع علامات التنصيص)؟ إزاي أبني نص من قيم (الدمج والتنسيق)؟ وإزاي أعدّل نص موجود (الـ operators والـ methods)؟ كل الناتج تحت من تشغيل المثال كملف في PowerShell 7.6 و 5.1 بلغة إنجليزي، ونفس الناتج في الاتنين.

---

## ١. نوعين علامات تنصيص

~~~powershell
$name = "Sara"
$files = @("a.txt", "b.txt")
"Hello $name"
'Hello $name'
~~~

~~~text الناتج
Hello Sara
Hello $name
~~~

| الشكل | اسمه | بيعمل إيه |
|---|---|---|
| [["..."]] | double quotes | بيدوّر على [[$اسم]] ويبدّلها بالقيمة (اسمها interpolation) |
| [['...']] | single quotes | بيكتب كل حرف زي ما هو، حتى [[$]] |

القاعدة: لو النص فيه متغيرات استخدم [["..."]]، ولو فيه [[$]] حقيقي (regex أو باسورد) استخدم [['...']].

---

## ٢. أكتر من اسم متغير: [[$( )]]

~~~powershell
"Count: $($files.Count), first: $($files[0])"
~~~

~~~text الناتج
Count: 2, first: a.txt
~~~

جوه [["..."]] الفك بياخد **اسم المتغير بس**. أي حاجة بعده زي [[.Count]] أو [[[0]]] لازم تتحط في [[$( )]]، ومعناها «نفّذ الكود ده وحط ناتجه هنا». فـ [[$($files.Count)]] بقت 2، و [[$($files[0])]] أول عنصر a.txt.

### فخ: نقطتين بعد اسم المتغير [["frame $f:"]]

سكربت بيطبع تقدّم الشغل: [["frame $f: ok"]]. شغّلته فمطبعش **ولا سطر**، حتى السطر الأول اللي قبله:

~~~powershell scope1.ps1
"start"
$f = 3
"frame $f: ok"
~~~

~~~text الناتج (PowerShell 7.6)
ParserError: ...\scope1.ps1:3
Line |
   3 |  "frame $f: ok"
     |         ~~~
     | Variable reference is not valid. ':' was not followed by a valid variable name character. Consider using $__{} to
     | delimit the name.
~~~

ليه؟ في PowerShell الـ [[:]] جوه اسم متغير معناها «من أنهي مكان»: [[$env:PATH]] (متغير بيئة)، و [[$script:count]] (scope السكربت)، و [[$function:prompt]]. فـ [[$f:]] اتقرت «متغير من مكان اسمه [[f]]» وبعدها مسافة مش اسم. ودي غلطة **parsing**: PowerShell بيقرا الملف كله الأول، ولو فيه غلطة زي دي مبيشغّلش ولا سطر، عشان كده [["start"]] مطبعتش. وفي 5.1 نفس الرسالة ومعاها [[InvalidVariableReferenceWithDrive]].

والأخطر لما بعد النقطتين حروف: مفيش خطأ خالص، والقيمة بتختفي في صمت:

~~~powershell
$f = 3; $user = "mona"
"frame $f:done"
"user $user:home"
"user $__{user}:home"
~~~

~~~text الناتج (7.6 و 5.1)
frame
user
user mona:home
~~~

[[$user:home]] اتقرت متغير اسمه [[home]] في مكان اسمه [[user]]، ومفيش حاجة كده، فطلعت فاضية من غير أي تحذير.

**الحل:** حط الاسم بين [[$__{ }]]: [["frame $__{f}: ok"]]. أو [["$($f):"]]، أو [["frame {0}: ok" -f $f]]. والأولانيين لازمين برضه لما بعد الاسم حرف أو [[_]] ([["$__{name}_log"]]).

| تكتب | النتيجة |
|---|---|
| [["frame $f: ok"]] | السكربت كله مبيشتغلش: [[Variable reference is not valid]] |
| [["user $user:home"]] | [[user ]]: فاضي من غير خطأ |
| [["frame $__{f}: ok"]] | [[frame 3: ok]]: الأقواس بتقول الاسم خلص فين |
| [["frame $($f): ok"]] | [[frame 3: ok]]: [[$( )]] بينفّذ وبيحط الناتج |
| [["frame {0}: ok" -f $f]] | [[frame 3: ok]]: القيمة بتتحط في الخانة [[{0}]] |

---

## ٣. التنسيق: [[-f]]

~~~powershell
"Total: {0} files, {1:N1} MB" -f 12, 3.14159
~~~

~~~text الناتج
Total: 12 files, 3.1 MB
~~~

نفكّه:

| الحتة | معناها |
|---|---|
| [[{0}]] | مكان القيمة رقم 0 (أول قيمة بعد [[-f]]): 12 |
| [[{1:N1}]] | القيمة رقم 1 (3.14159)، بشكل [[N1]] |
| [[N1]] | N يعني number، و 1 يعني رقم واحد بعد العلامة العشرية، ومعاه فاصلة الآلاف |
| [[-f 12, 3.14159]] | القيم اللي هتتحط في الأماكن بالترتيب: الأولى (12) في [[{0}]] والتانية (3.14159) في [[{1}]]، وبينهم فاصلة |

ليه 3.1 مش 3.14159؟ لأن [[N1]] قرّب لرقم عشري واحد. وجربت [["{0:N1}" -f 1234.5678]] فطلعت [[1,234.6]]، يعني الفاصلة بين الآلاف بتتحط لوحدها. وفي الـ solCode [["{0:D3}" -f 7]] طلعت [[007]]: [[D3]] يعني رقم صحيح (Decimal) في ٣ خانات على الأقل، والناقص أصفار.

---

## ٤. الـ backtick: حرف الـ escape

~~~powershell
"Path:$__btt$HOME$__btnDone"
~~~

~~~text الناتج
Path:	C:\Users\ali
Done
~~~

الـ backtick (الحرف اللي على زرار ~ في الكيبورد) هو حرف الـ escape في PowerShell، يعني «الحرف اللي بعدي معناه مختلف»:

| تكتب | يطلع |
|---|---|
| backtick وبعده t | tab (المسافة الكبيرة بعد Path:) |
| backtick وبعده n | سطر جديد (Done نزلت تحت) |

وده شغال جوه [["..."]] بس. وخلي بالك: في bash الـ escape هو [[\]]، لكن في PowerShell [[\]] حرف عادي (فاصل مسارات ويندوز).

---

## ٥. نص على كذا سطر: here-string

~~~powershell
$msg = @"
User: $name
Date: $(Get-Date -Format yyyy-MM-dd)
"@
$msg
~~~

~~~text الناتج
User: Sara
Date: 2026-10-06
~~~

- [[@"]] في **آخر** السطر بيفتح النص، ومينفعش يبقى بعده أي حاجة على نفس السطر.
- السطور اللي بعده بتتفك زي الـ double quotes: [[$name]] بقت Sara، و [[$(Get-Date -Format yyyy-MM-dd)]] اتنفذ وبقى تاريخ النهارده ([[yyyy]] السنة و [[MM]] الشهر و [[dd]] اليوم).
- [["@]] لازم يبقى في **أول** سطره لوحده، من غير ولا مسافة قبله.

ولو عايز here-string مبيتفكش، استخدم [[@']] و [['@]].

---

## ٦. التبديل: [[-replace]]

~~~powershell
"report_2026.txt" -replace '\.txt$', '.md'
~~~

~~~text الناتج
report_2026.md
~~~

[[-replace]] بياخد حاجتين: اللي تدوّر عليه (regex)، واللي تحطه مكانه. والـ regex هنا:

| الحتة | معناها |
|---|---|
| [[\.]] | نقطة حقيقية. النقطة لوحدها في regex معناها «أي حرف»، فالـ [[\]] بتلغي المعنى ده |
| [[txt]] | الحروف دي بالظبط ورا بعض، ومن غير ما يفرّق كابيتال وسمول (فـ [[.TXT]] كمان بتتبدّل) |
| [[$]] | آخر النص: يعني الـ .txt لازم تبقى آخر حاجة في الاسم، مش في النص |

يعني «.txt في الآخر بالظبط». وعشان كده [["report.txt.bak" -replace '\.txt$', '.md']] رجعت زي ما هي: الـ .txt مش في الآخر. والـ regex بين single quotes عشان [[$]] متتفكش كمتغير.

---

## ٧. التقطيع والدمج: [[-split]] و [[-join]]

~~~powershell
"a,b,,c" -split ','
"web", "api", "db" -join ' | '
~~~

~~~text الناتج
a
b

c
web | api | db
~~~

- [[-split ',']] بيقطّع النص عند كل فاصلة ويرجّع array. الناتج **٤** عناصر (جربت [[.Count]] فطلع 4): a و b وعنصر فاضي (بين الفاصلتين) و c، والفاضي ظهر سطر فاضي.
- [[-join ' | ']] العكس: بياخد array (الـ ٣ نصوص اللي على الشمال) ويلزقهم بالفاصل ده.

و [[-split]] بياخد regex زي [[-replace]]. فـ [[-split '.']] (من غير [[\]]) بيقطّع عند كل حرف: جربتها على [["v2.15.0"]] فرجعت ٨ عناصر فاضيين.

---

## ٨. الـ methods: أفعال جاهزة على أي نص

~~~powershell
"  hello  ".Trim()
"PowerShell".Substring(0, 5)
"PowerShell".ToUpper()
"file.tar.gz".EndsWith(".gz")
~~~

~~~text الناتج
hello
Power
POWERSHELL
True
~~~

النقطة بعد النص وبعدها اسم وأقواس معناها «نفّذ الفعل ده على النص»:

| الـ method | بتعمل إيه | الناتج |
|---|---|---|
| [[.Trim()]] | تشيل المسافات من الأول والآخر | [[hello]] |
| [[.Substring(0, 5)]] | من الحرف رقم 0، خد 5 حروف | [[Power]] |
| [[.ToUpper()]] | كله كابيتال | [[POWERSHELL]] |
| [[.EndsWith(".gz")]] | بيخلص بكده؟ | [[True]] |

و [[.Substring(5)]] برقم واحد بتاخد من الحرف 5 للآخر: طلعت [[Shell]].

---

## ٩. الـ solCode: رقم الـ minor من [[v2.15.0]]

~~~powershell
$v = "v2.15.0"
($v -split '\.')[1]
$v -replace '^v(\d+)\.(\d+)\.(\d+)$', '$2'
"{0:D3}" -f 7
~~~

~~~text الناتج
15
15
007
~~~

### بـ [[-split]]

[[$v -split '\.']] بيقطّع عند النقط فيرجّع [[v2]] و [[15]] و [[0]]. الأقواس حواليه بتخليه يتنفذ الأول، وبعدين [[[1]]] تاخد العنصر التاني (العد من صفر): 15.

### بـ [[-replace]]

| الحتة | معناها |
|---|---|
| [[^v]] | النص بيبدأ بـ v |
| [[(\d+)]] | رقم أو أكتر ([[\d]] رقم، [[+]] واحد أو أكتر)، والأقواس بتحفظه كمجموعة |
| [[\.]] | نقطة حقيقية بين الأرقام، والـ [[\]] بتلغي معنى «أي حرف» بتاع النقطة |
| [[$]] | آخر النص: الـ regex لازم يغطي الاسم لحد آخره عشان التبديل ياخد النص كله |
| [['$2']] | بدّل النص كله بالمجموعة التانية بس |

فيه ٣ مجموعات: 2 و 15 و 0، والتانية 15. و [['$2']] بين single quotes لازم، وإلا PowerShell يفتكرها متغير اسمه 2.

---

## ١٠. نفس الكلام بيتقري إزاي؟ argument mode و expression mode (parsing)

PowerShell بيقرا السطر بطريقتين. لو أوله اسم أمر، الباقي **arguments** (كلام). لو أوله رقم أو متغير أو قوس، يبقى **expression** (حساب).

~~~powershell
Write-Output 2+3
Write-Output (2+3)
Write-Output $(2+3)
Write-Output -5
2+3
cmd /c echo a;b
cmd /c echo 'a;b'
cmd /c echo --% a;b %OS%
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (السطر السادس طلّع خطأ، وده مختصره)
2+3
5
5
-5
5
a
The term 'b' is not recognized as a name of a cmdlet, function, script file, or executable program. ...
a;b
 a;b Windows_NT
~~~

وفي Windows PowerShell 5.1 نفس النتايج، ورسالة الخطأ بصيغة 5.1: [[b : The term 'b' is not recognized as the name of a cmdlet, function, script file, or operable program.]]

| السطر | الوضع | ليه طلع كده |
|---|---|---|
| [[Write-Output 2+3]] | argument | [[2+3]] بعد اسم أمر = نص، فاتطبع زي ما هو |
| [[Write-Output (2+3)]] | الأقواس بتفتح expression | اتحسب [[5]]. ونفس الكلام [[$( )]] |
| [[Write-Output -5]] | argument | [[-5]] رقم سالب، مش اسم parameter، لأنه بيبدأ برقم |
| [[2+3]] | expression | السطر بيبدأ برقم، فاتحسب |
| [[cmd /c echo a;b]] | الـ [[;]] بتقفل الأمر | PowerShell بعت [[a]] بس، وحاول يشغّل [[b]] كأمر لوحده |
| [[--%]] (stop-parsing) | كل اللي بعده يتبعت زي ما هو | [[;]] وصلت لـ cmd، و [[%OS%]] اتفكّت جوه cmd مش PowerShell |

القاعدة: لو قيمة فيها [[;]] أو [[|]] أو [[$]] رايحة لبرنامج خارجي، حطها بين [['...']]. و [[--%]] للحالات اللي فيها سطر cmd جاهز عايز تبعته من غير ما PowerShell يلمسه (ومينفعش تحط بعده متغيرات PowerShell).

---

## ١١. التاريخ كنص: parameters الـ [[Get-Date]]

أغلب النصوص اللي بتعملها في السكربتات فيها تاريخ: اسم ملف، سطر لوج، تقرير. [[Get-Date]] بيعمل التاريخ ويحوّله لنص بالشكل اللي عايزه:

~~~powershell
$d = Get-Date -Date '2026-03-15 14:30:00'
$d.DayOfWeek
Get-Date -Date $d -Format 'yyyy-MM-dd HH:mm'
Get-Date -Date $d -UFormat '%Y-%m-%d %H:%M'
(Get-Date -Year 2027 -Month 1 -Day 31 -Hour 0 -Minute 0 -Second 0 -Millisecond 0).ToString('yyyy-MM-dd HH:mm')
Get-Date -Date $d -DisplayHint Date
Get-Date -Date $d -DisplayHint Time
(Get-Date -UnixTimeSeconds 0 -AsUTC).ToString('yyyy-MM-dd HH:mm')
(Get-Date -Date '2026-03-15T14:30:00Z' -AsUTC).ToString('HH:mm')
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Sunday
2026-03-15 14:30
2026-03-15 14:30
2027-01-31 00:00

Sunday, March 15, 2026
2:30:00 PM
1970-01-01 00:00
14:30
~~~

في Windows PowerShell 5.1 أول 7 سطور زيها، و [[-UnixTimeSeconds]] و [[-AsUTC]] مش موجودين ([[A parameter cannot be found that matches parameter name ...]]). شكل [[Sunday, March 15, 2026]] و [[2:30:00 PM]] جاي من إعدادات اللغة على الجهاز، وعلى جهاز عربي أو ألماني هيطلع بشكل تاني.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Date -Date '2026-03-15 14:30:00']] | تاريخ معيّن بدل دلوقتي، من نص أو من تاريخ تاني. ده اللي بيتملي في [[Get-Date '2026-03-15']] | تقرا تاريخ من ملف أو CSV وتحسب بيه (يوم إيه؟ فات كام يوم؟) |
| [[Get-Date -UFormat '%Y-%m-%d %H:%M']] | تنسيق بحروف Unix ([[%Y]] السنة، [[%m]] الشهر، [[%d]] اليوم، [[%H]] الساعة، [[%M]] الدقيقة)، نفس حروف [[date +%Y-%m-%d]] في bash | جاي من لينكس ومتعوّد على الحروف دي، أو بتنقل سكربت bash |
| [[Get-Date -Year 2027 -Month 1 -Day 31]] | بيبدأ من دلوقتي ويغيّر الأجزاء دي بس. عشان كده كتبت [[-Hour 0 -Minute 0 -Second 0 -Millisecond 0]] كمان، وإلا الساعة كانت هتبقى الساعة الحالية | تعمل تاريخ من أجزاء: آخر يوم في الشهر، معاد ثابت |
| [[Get-Date -DisplayHint Date]] | بيخلي الـ object يتعرض كتاريخ بس، أو [[Time]] للوقت بس. الـ object نفسه لسه فيه التاريخ والوقت، العرض بس اللي اتغيّر | تطبع التاريخ في الشاشة من غير ما تحوّله لنص (عكس [[-Format]] اللي بيرجّع نص) |
| [[Get-Date -UnixTimeSeconds 0]] | بيحوّل رقم Unix (ثواني من 1970-01-01 UTC) لتاريخ. PowerShell 7 بس | APIs ولوجات كتير بترجّع الوقت كرقم زي [[1700000000]] |
| [[Get-Date -AsUTC]] | بيرجّع الوقت بتوقيت UTC بدل التوقيت المحلي. [[14:30:00Z]] (الـ Z معناها UTC) فضلت [[14:30]]. PowerShell 7 بس | لوجات وسيرفرات في بلاد مختلفة: UTC بيخلي كل الأوقات قابلة للمقارنة |

---

## الخلاصة

| عايز | استخدم |
|---|---|
| نص فيه متغيرات | [["Hi $name"]] |
| نص حرفي | [['Hi $name']] |
| خاصية جوه نص | [["$($x.Count)"]] |
| أرقام بشكل معين | [["{0:N1}" -f $n]] |
| tab وسطر جديد | backtick t و backtick n جوه [["..."]] |
| كذا سطر | [[@"]] ... [["@]] |
| تبديل وتقطيع | [[-replace]] و [[-split]] (الاتنين regex، فالنقطة [[\.]]) |
| دمج | [[-join]] |`,
          lines: [
            R`بيحط النص Sara في [[$name]] عشان السطور اللي تحت تبيّن الفرق بين أنواع الـ quotes عليه.`,
            R`array فيها اسمين ملفات، عشان نوري إزاي تحط property زي [[.Count]] أو عنصر زي [[$files[0]]] جوه نص.`,
            R`double quotes بتعمل expansion: [[$name]] بتتبدّل بقيمتها فيطبع «Hello Sara». ده اللي هتستخدمه أغلب الوقت لما تبني رسالة فيها قيم.`,
            R`single quotes حرفية: مفيش expansion، فيطبع [[Hello $name]] زي ما هو. استخدمها لما النص فيه [[$]] لازم يفضل [[$]]، زي regex أو كلمة سر.`,
            R`أي حاجة أعقد من اسم متغير لوحده لازم تتحط جوه [[$( )]]: هنا [[$files.Count]] (طلعت 2) و [[$files[0]]] (طلعت a.txt). من غيرها [["$files.Count"]] كانت هتطبع «a.txt b.txt.Count».`,
            R`الـ format operator [[-f]]: الشمال نص فيه أماكن مترقّمة، واليمين القيم بالترتيب. [[{0}]] اتبدّلت بـ 12، و [[{1:N1}]] اتبدّلت بـ 3.14159 مقرّبة لرقم واحد بعد العلامة (3.1). أنضف من لزق نصوص كتير لما عايز تتحكم في شكل الأرقام.`,
            R`الـ backtick هو حرف الـ escape في PowerShell (مش [[\]] زي bash): backtick وبعده t بيبقى tab، و backtick وبعده n بيبقى سطر جديد، فـ Done بتنزل سطر لوحدها. ده شغال جوه double quotes بس.`,
            R`بداية here-string: [[@"]] لازم تبقى آخر حاجة في السطر، وكل السطور اللي بعدها لحد ما يتقفل بتبقى نص واحد في [[$msg]]. مفيد لرسالة أو ملف إعدادات على كذا سطر.`,
            R`سطر جوه الـ here-string، وبيتفك زي الـ double quotes فـ [[$name]] بتبقى Sara.`,
            R`وحتى الـ [[$( )]] بتشتغل جواه: [[Get-Date -Format yyyy-MM-dd]] بيتنفّذ ويتحط تاريخ النهارده مكانه.`,
            R`قفلة الـ here-string: [["@]] لازم تبقى في أول السطر لوحدها من غير ولا مسافة قبلها، وإلا PowerShell مش هيعرف إن النص خلص ويطلع error.`,
            R`اسم المتغير لوحده في سطر بيطبع قيمته، فتشوف السطرين بعد ما اتفكّوا.`,
            R`[[-replace]] بياخد regex واللي يحطه مكانه: [[\.txt$]] يعني «.txt في آخر النص» ([[\.]] نقطة حقيقية و [[$]] آخر النص)، فيطلع report_2026.md. حط الـ regex بين single quotes عشان [[$]] متتفكش كمتغير.`,
            R`[[-split]] بيقطّع النص عند كل فاصلة ويرجّع array: a و b وعنصر فاضي (بين الفاصلتين اللي ورا بعض) و c، يعني ٤ عناصر. خلي بالك إن [[-split]] بياخد regex، فـ [[-split '.']] هيقطّع عند كل حرف.`,
            R`[[-join]] العكس: بياخد الـ array اللي على الشمال (التلات نصوص) ويلزقهم في نص واحد وبينهم الفاصل [[' | ']]، فيطلع «web | api | db».`,
            R`[[.Trim()]] بتشيل المسافات (والـ tabs والسطور الجديدة) من أول النص وآخره بس، مش من النص. مفيد جدًا مع قيم جاية من ملف أو من [[Read-Host]] فيها مسافة زيادة بتبوّظ المقارنة.`,
            R`[[.Substring(0, 5)]]: من الحرف اللي رقمه 0 (العد من صفر) خد 5 حروف، فيطلع Power. لو الطول أكبر من النص بيرمي error، مش بيقصّ لوحده.`,
            R`[[.ToUpper()]] بترجّع نسخة كلها حروف كابيتال (POWERSHELL)، والنص الأصلي مبيتغيرش. وفيه [[.ToLower()]] للعكس.`,
            R`[[.EndsWith(".gz")]] بتسأل «النص بيخلص بكده؟» فترجّع True. خلي بالك: الـ methods دي من .NET وبتفرّق كابيتال وسمول، فـ [["file.tar.GZ".EndsWith(".gz")]] بترجّع False، عكس [[-like]] اللي مش بيفرّق.`
          ],
          sol: R`الناتج كله (جربته على PowerShell 7.6 و 5.1 بلغة إنجليزي، ونفس الناتج في الاتنين): [[Hello Sara]] و [[Hello $name]] و [[Count: 2, first: a.txt]] و [[Total: 12 files, 3.1 MB]] وسطر فيه Path و tab والمسار وتحته Done، وبعدين سطرين [[User: Sara]] و [[Date: 2026-10-01]]، و [[report_2026.md]]، وبعدين a و b وسطر فاضي و c، و [[web | api | db]] و [[hello]] و [[Power]] و [[POWERSHELL]] و [[True]].

الحل في الـ solCode: [[($v -split '\.')[1]]] بيقطّع عند النقطة وياخد العنصر التاني (العد من صفر) فيطلع [[15]]، والـ [[\.]] لازمة لأن [[-split]] بياخد regex. و [[-replace]] بيمسك الأرقام في مجموعات بالأقواس ويرجّع التانية [['$2']] فيطلع [[15]] برضه. و [["{0:D3}" -f 7]] طبع [[007]]. لو كتبت [[-split '.']] هيرجعلك عناصر فاضية بس، لأن كل حرف بقى فاصل.`,
          solCode: R`$v = "v2.15.0"
($v -split '\.')[1]
$v -replace '^v(\d+)\.(\d+)\.(\d+)$', '$2'
"{0:D3}" -f 7`
        },
        {
          cmd: "array و hashtable",
          title: "اللستات والقواميس و PSCustomObject",
          desc: R`الـ array لستة عناصر بترتيب: [[@("web", "api")]]، وبتوصل لعنصر برقمه بين [[[ ]]] والعد من صفر: [[$services[0]]] الأول، و [[$services[-1]]] الأخير (السالب بيعد من الآخر). و [[+=]] بيضيف عنصر، و [[.Count]] العدد، و [[-contains]] بيسأل «العنصر ده جوه اللستة؟».

الـ hashtable قاموس: كل مفتاح ليه قيمة، [[@{ web = 3000; api = 8000 }]]، والـ [[;]] بتفصل لو على سطر واحد. بتقرا بالنقطة [[$ports.api]] أو بالأقواس [[$ports["db"]]]، وبتضيف مفتاح جديد بنفس الطريقة. الـ hashtable العادي مش بيحافظ على ترتيب الإدخال، فلو الترتيب فارق معاك اكتب [[[ordered]]] قبله. و [[.Keys]] المفاتيح، و [[.GetEnumerator()]] بيلف على المفتاح والقيمة مع بعض (كل عنصر فيه [[.Key]] و [[.Value]]).

و [[[PSCustomObject]@{ ... }]] بيحوّل الـ hashtable لـ object حقيقي زي اللي الأوامر بترجعها: بيتعرض جدول مرتب، وينفع تبعته لـ Export-Csv و Sort-Object و Where-Object. القاعدة: hashtable للإعدادات والبحث بالمفتاح، و PSCustomObject لأي «صف بيانات» هيطلع من السكربت. وخلي بالك إن [[@()]] و [[@{}]] شبه بعض بس مختلفين تمامًا، وشرح كل رمز في درس «رموز PowerShell».`,
          example: R`$services = @("web", "api")
$services += "db"
$services.Count
$services[0]
$services[-1]
$services -contains "api"
$ports = [ordered]@{ web = 3000; api = 8000 }
$ports["db"] = 5432
$ports.api
$ports.Keys
foreach ($kv in $ports.GetEnumerator()) { "$($kv.Key) -> $($kv.Value)" }
$server = [PSCustomObject]@{ Name = "api"; Port = 8000; Up = $true }
$server.Port
$rows = foreach ($s in $services) { [PSCustomObject]@{ Service = $s; Port = $ports[$s] } }
$rows | Format-Table`,
          try: R`شيل [[[ordered]]] من السطر السابع وشغّل تاني، ولاحظ ترتيب [[$ports.Keys]]. وبعدين صدّر [[$rows]] لملف CSV.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[$a = 1..5]]، واطبع [[$a[-1] ]] و [[$a[1..2] ]] و [[$a.Count]].`, done: R`5، وبعدين 2 و 3، وبعدين 5. الرقم السالب بيعد من الآخر، و [[1..2]] جوه الأقواس بيرجّع حتة من اللستة.`, sol: R`~~~powershell
$a = 1..5
$a[-1]
$a[1..2]
$a.Count
~~~

~~~text الناتج (7.7 و 5.1)
5
2
3
5
~~~

**كل سطر:**
- [[1..5]] بيعمل لستة [[1,2,3,4,5]].
- [[$a[-1]]]: الرقم السالب بيعد من الآخر، [[-1]] آخر عنصر، و [[-2]] اللي قبله.
- [[$a[1..2]]]: لستة أرقام جوه الأقواس = حتة من اللستة. الترقيم من صفر، فـ [[1]] = تاني عنصر (2) و [[2]] = التالت (3).
- [[$a.Count]] عدد العناصر.

**الغلطة الشائعة:** تتوقع [[$a[1]]] يرجّع أول عنصر. أول عنصر [[$a[0]]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** اعدّ الملفات حسب الامتداد بـ hashtable: [[$count = @{}; foreach ($f in Get-ChildItem -File) { $count[$f.Extension]++ }]]، واطبع [[$count]].`, done: R`كل امتداد قدامه عدده، ونفس الأرقام اللي [[Get-ChildItem -File | Group-Object Extension]] بيطلعها. و [[++]] على مفتاح مش موجود بيبدأه من 1 من غير error.`, sol: R`~~~powershell
$count = @{}
foreach ($f in Get-ChildItem -File) { $count[$f.Extension]++ }
$count.GetEnumerator() | Sort-Object Name | ForEach-Object { '{0} {1}' -f $_.Name, $_.Value }
Get-ChildItem -File | Group-Object Extension | Sort-Object Name | ForEach-Object { '{0} {1}' -f $_.Name, $_.Count }
~~~

~~~text الناتج (فولدر فيه x.txt و y.txt و z.log و run.ps1 و b.ps1 و c.ps1؛ 7.7 و 5.1)
.log 1
.ps1 3
.txt 2
.log 1
.ps1 3
.txt 2
~~~

**ليه [[++]] على مفتاح مش موجود بيشتغل:** [[$count['.txt']]] لمفتاح جديد = [[$null]]، و [[$null + 1]] = 1 في PowerShell، فأول مرة بيبقى 1 وبعدها 2 وهكذا. مفيش داعي لـ [[if (-not $count.ContainsKey(...))]].

**ليه [[GetEnumerator()]] قبل [[Sort-Object]]:** الـ hashtable object واحد، فـ [[$count | Sort-Object]] مش هيرتّب حاجة. [[GetEnumerator()]] بيطلّعه أزواج (Name و Value) كل واحد لوحده في الـ pipeline.

**نفس الأرقام من [[Group-Object]]:** ده أقصر للعد بس. الـ hashtable أحسن لما بتعد وانت بتعمل حاجة تانية في نفس اللفة (زي المشروع المتوسط الأول).` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** ابني لستة فيها 20000 رقم بتلات طرق وقيس كل واحدة بـ [[Measure-Command]]: [[$a += $i]] جوه [[foreach]]، و [[$l = New-Object System.Collections.Generic.List[int]]] و [[$l.Add($i)]]، و [[$c = foreach ($i in 1..20000) { $i }]]. جرّب في pwsh وفي powershell.`, done: R`التلاتة [[Count]] بتاعهم 20000. في 5.1 [[+=]] بياخد ثواني والاتنين التانيين ملي ثواني قليلة. في 7.7 [[+=]] أسرع بكتير من 5.1 (حوالي ثانية مقابل ١٢) بس لسه الأبطأ. وفي الاتنين أسرع طريقة إنك تخزّن ناتج الـ [[foreach]] في المتغير مرة واحدة.`, sol: R`~~~powershell
$t = Measure-Command { $arr = @(); foreach ($i in 1..20000) { $arr += $i } }
'+= : {0:N0} ms count {1}' -f $t.TotalMilliseconds, $arr.Count
$t = Measure-Command { $l = New-Object System.Collections.Generic.List[int]; foreach ($i in 1..20000) { $l.Add($i) } }
'List: {0:N0} ms count {1}' -f $t.TotalMilliseconds, $l.Count
$t = Measure-Command { $c = foreach ($i in 1..20000) { $i } }
'assign foreach: {0:N0} ms count {1}' -f $t.TotalMilliseconds, $c.Count
~~~

~~~text الناتج (pwsh 7.7)
+= : 1,064 ms count 20000
List: 261 ms count 20000
assign foreach: 18 ms count 20000
~~~

~~~text الناتج (powershell 5.1)
+= : 12,390 ms count 20000
List: 38 ms count 20000
assign foreach: 25 ms count 20000
~~~

**ليه [[+=]] بطيء:** اللستة العادية في PowerShell حجمها ثابت. [[$arr += $i]] مبيزوّدش عنصر، بيعمل لستة **جديدة** أكبر بواحد وينسخ فيها كل القديم. فاللفة رقم 20000 بتنسخ 19999 عنصر، والمجموع حوالي ٢٠٠ مليون نسخة. 7.7 حسّن ده (ثانية مقابل ١٢) بس لسه الأبطأ.

**[[List[int]]]:** لستة بتكبر لوحدها، و [[.Add()]] بيزوّد في الآخر من غير نسخ. (الـ 261 ms في 7.7 أغلبها أول استخدام لـ [[New-Object]]؛ الرقم بيتغيّر من تشغيلة لتانية.)

**[[$c = foreach ...]]:** كل لفة بتطلّع قيمة، و PowerShell بيجمعهم هو في لستة مرة واحدة في الآخر. أسرع وأقصر، وده الشكل اللي تستخدمه.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[$h = @{ b = 2; a = 1; c = 3 }; $h.Keys -join ',']] المفروض يطبع المفاتيح بالترتيب اللي كتبته عشان التقرير. شغّله في 7 وفي 5.1 وصلّحه.`, done: R`الترتيب مش زي ما كتبته: في 5.1 [[c,a,b]] كل مرة، وفي 7.7 بيتغيّر من نافذة للتانية (٥ نوافذ جديدة طلّعوا [[a,c,b]] و [[c,b,a]] و [[a,b,c]] و [[b,c,a]] و [[c,a,b]]). و [[[ordered]@{ b = 2; a = 1; c = 3 }]] بيطبع [[b,a,c]] في الاتنين.`, sol: R`~~~powershell
$h = @{ b = 2; a = 1; c = 3 }; $h.Keys -join ','
$o = [ordered]@{ b = 2; a = 1; c = 3 }; $o.Keys -join ','
~~~

~~~text الناتج: السطر الأول في ٥ نوافذ pwsh 7.7 جديدة
a,c,b
c,b,a
a,b,c
b,c,a
c,a,b
~~~

~~~text الناتج: السطر الأول في ٥ نوافذ powershell 5.1 جديدة
c,a,b
c,a,b
c,a,b
c,a,b
c,a,b
~~~

~~~text الناتج: السطر التاني (7.7 و 5.1، كل مرة)
b,a,c
~~~

**ليه الترتيب عشوائي:** الـ hashtable بيوزّع المفاتيح حسب رقم بيتحسب من كل مفتاح (hash)، مش حسب ترتيب الكتابة. و .NET الجديد (اللي تحت 7.x) بيغيّر طريقة حساب الرقم ده مع كل process جديد لأسباب أمان، فكل نافذة بترتيب. 5.1 على .NET Framework ثابت، فالغلطة بتستخبى سنين لحد ما السكربت يتنقل لـ 7.

**[[[ordered]]]:** بيعمل hashtable بيفتكر ترتيب الإدخال، فالتقرير بيطلع زي ما كتبته في كل النسخ وكل مرة.

**إمتى يفرق:** أي حاجة اليوزر بيشوفها (أعمدة تقرير، ترتيب [[[pscustomobject]]] من hashtable، JSON هيتقارن بـ git diff). للعد والبحث بس الترتيب مش مهم.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[$a = 1,2,3; $b = $a; $b[0] = 99; $a[0] ]]. توقّع الرقم، وبعدين جرّب نفس الحاجة بـ [[$c = $a.Clone()]].`, done: R`[[$a[0] ]] بقى [[99]]: [[$b = $a]] مش نسخة، الاتنين بيشاوروا على نفس اللستة. ومع [[.Clone()]] التعديل في [[$c]] مبيلمسش [[$a]]. نفس الكلام في 7 و 5.1، وفي الـ hashtable كمان.`, sol: R`~~~powershell
$a = 1, 2, 3; $b = $a; $b[0] = 99; $a[0]
$a = 1, 2, 3; $c = $a.Clone(); $c[0] = 99; $a[0]
$h1 = @{ x = 1 }; $h2 = $h1; $h2.x = 5; $h1.x
$h1 = @{ x = 1 }; $h3 = $h1.Clone(); $h3.x = 5; $h1.x
~~~

~~~text الناتج (7.7 و 5.1)
99
1
5
1
~~~

**ليه:** المتغير مش «صندوق فيه اللستة»، هو «سهم بيشاور على اللستة». [[$b = $a]] بيعمل سهم تاني لنفس اللستة، فالتعديل من [[$b]] بيبان من [[$a]]. نفس الكلام في الـ hashtable.

**[[.Clone()]]:** بيعمل لستة جديدة فيها نفس العناصر، فكل واحد بيتعدّل لوحده.

**حدّه:** [[.Clone()]] نسخة «سطحية». لو اللستة فيها objects (زي [[[pscustomobject]]])، النسخة فيها **نفس** الـ objects، وتعديل [[$c[0].port]] هيبان في الأصل. الأرقام والنصوص مفيهاش المشكلة دي.` },
            { lvl: 'تحدي', t: R`**ابني:** لستة ٣ سيرفرات كـ [[[pscustomobject]]] (name و port): [[web 8080]] و [[db 5432]] و [[cache 2000]]. اطبع اللي البورت بتاعهم أكبر من ٣٠٠٠، وصدّر اللستة كلها JSON في سطر واحد.`, done: R`الفلتر طلّع [[web]] و [[db]]، و [[$servers | ConvertTo-Json -Compress]] طلّع [[[{"name":"web","port":8080},...]]] والبورت رقم من غير علامات تنصيص، في 7 و 5.1.`, sol: R`~~~powershell
$servers = @(
    [pscustomobject]@{ name = 'web'; port = 8080 }
    [pscustomobject]@{ name = 'db'; port = 5432 }
    [pscustomobject]@{ name = 'cache'; port = 2000 }
)
$servers | Where-Object port -gt 3000 | ForEach-Object name
$servers | ConvertTo-Json -Compress
~~~

~~~text الناتج (7.7 و 5.1)
web
db
[{"name":"web","port":8080},{"name":"db","port":5432},{"name":"cache","port":2000}]
~~~

**كل حتة:**
- **[[[pscustomobject]@{...}]]:** object بخصايص ليها أسامي، زي اللي الـ cmdlets بترجّعه، فـ [[Where-Object]] و [[Sort-Object]] و [[Export-Csv]] بيشتغلوا عليه على طول. والخصايص بتطلع بترتيب الكتابة (مش زي الـ hashtable العادي).
- **كل object في سطر جوه [[@( )]]:** السطر الجديد فاصل، فمش محتاج فواصل.
- **[[port = 8080]] من غير علامات:** رقم، فالـ JSON فيه [[8080]] مش [["8080"]]، والفلتر [[-gt 3000]] مقارنة أرقام.
- **[[-Compress]]:** الـ JSON في سطر واحد من غير مسافات (للإرسال أو التخزين في سطر لوج).` },
          ],
          flag: "script",
          deep: {
            why: "أي سكربت حقيقي فيه لستات: سيرفرات تلف عليها، امتدادات تفلتر بيها، إعدادات بالاسم والقيمة، ونتايج عايز تطلعها جدول أو CSV. التلات أنواع دول هم كل اللي هتحتاجه تقريبًا.",
            how: R`الـ array في PowerShell حجمها ثابت، و [[+=]] في الحقيقة بتعمل array جديدة وتنسخ كل العناصر. على كام مية عنصر مش هتحس، لكن في لوب على عشرات الآلاف هتبقى بطيئة جدًا. البديل: خلّي اللوب نفسه يرجّع القيم ([[$rows = foreach (...) { ... }]] زي السطر قبل الأخير)، أو استخدم لستة بتكبر فعلًا: [[$names = New-Object System.Collections.Generic.List[string]]] وبعدين [[$names.Add("x")]].

[[@()]] بتضمن إن الناتج array حتى لو عنصر واحد أو مفيش: [[$logs = @(Get-ChildItem *.log)]]. من غيرها، لو مفيش نتايج المتغير بيبقى [[$null]]، ولو نتيجة واحدة بيبقى object لوحده مش لستة، ولو النتيجة دي نص [[$x[0]]] بترجع أول حرف فيه مش أول عنصر.

الـ array جوه الـ array: [[$matrix = @(@(1,2), @(3,4))]] و [[$matrix[1][0]]] بترجع 3. وتقطيع جزء: [[$services[0..1]]] أول عنصرين.

hashtable: [[.ContainsKey("db")]] موجود ولا لأ، و [[.Remove("db")]] تشيله، و [[.Count]] عدد المفاتيح. بس الـ [[[ordered]]] نوعه تاني (OrderedDictionary) ومفيهوش ContainsKey: [[$ports.ContainsKey("db")]] طلع [[Method invocation failed ... does not contain a method named 'ContainsKey']]، والصح معاه [[$ports.Contains("db")]]. المفاتيح مش بتفرّق بين الكابيتال والسمول افتراضيًا. ولما تلف عليه بـ [[foreach ($k in $h.Keys)]] متعدّلش فيه جوه اللوب، هيطلع error.

[[[PSCustomObject]]] بيحافظ على ترتيب الأعمدة زي ما كتبتها، وتقدر تزوّد عمود بعدين بـ [[Add-Member]] أو تعمل objects جديدة من القديمة بـ [[Select-Object]].`,
            when: "Hashtable لإعدادات السكربت والـ splatting (درس splatting). PSCustomObject لأي تقرير أو ناتج هيتعرض أو يتصدّر. Array لأي لستة بتلف عليها.",
            mistakes: R`تبني نتيجة كبيرة بـ [[$result += ...]] جوه لوب فالسكربت يبطأ جدًا. أو تنسى [[[ordered]]] وتستغرب إن الأعمدة طالعة بترتيب عشوائي. أو تطبع hashtable جوه نص [["$ports"]] فيطلع [[System.Collections.Specialized.OrderedDictionary]]. أو تعمل [[Export-Csv]] لـ hashtable مباشرة: في 5.1 بيطلع أعمدة ملهاش علاقة ببياناتك زي Count و Keys و Values، وفي 7 بيطلع صف واحد المفاتيح فيه أعمدة. لو عايز صف لكل حاجة، حوّلها لـ PSCustomObject الأول.`
          },
          teach: R`## الفكرة: ٣ أشكال تشيل بيها أكتر من قيمة

| الشكل | بيتكتب | بتوصل للعنصر بـ |
|---|---|---|
| array (لستة) | [[@("web", "api")]] | رقمه: [[$x[0]]] |
| hashtable (قاموس) | [[@{ web = 3000 }]] | مفتاحه: [[$x.web]] |
| PSCustomObject (صف بيانات) | [[[PSCustomObject]@{ Name = "api" }]] | اسم الخاصية: [[$x.Name]] |

المثال بيمشي على التلاتة بالترتيب. اتشغّل كملف في PowerShell 7.6 و 5.1 وطلع نفس الناتج.

---

## ١. الـ array

~~~powershell
$services = @("web", "api")
$services += "db"
$services.Count
$services[0]
$services[-1]
$services -contains "api"
~~~

~~~text الناتج
3
web
db
True
~~~

| السطر | بيعمل إيه |
|---|---|
| [[@("web", "api")]] | لستة بعنصرين |
| [[+= "db"]] | زوّد عنصر في الآخر. [[+=]] اختصار [[$services = $services + "db"]] |
| [[.Count]] | العدد: 3 |
| [[[0]]] | أول عنصر، لأن العد من صفر |
| [[[-1]]] | الرقم السالب بيعد من الآخر: [[-1]] الأخير، و [[-2]] اللي قبله |
| [[-contains "api"]] | السؤال «api جوه اللستة؟» والجواب True أو False |

---

## ٢. الـ hashtable المترتب

~~~powershell
$ports = [ordered]@{ web = 3000; api = 8000 }
$ports["db"] = 5432
$ports.api
$ports.Keys
~~~

~~~text الناتج
8000
web
api
db
~~~

### [[[ordered]]]

الـ hashtable العادي [[@{ }]] مش بيحفظ ترتيب الإدخال. [[[ordered]]] قبله بيخليه يحفظه، ونوعه بيبقى [[OrderedDictionary]] (جربت [[$ports.GetType().Name]]).

### [[$ports["db"] = 5432]]

لو المفتاح مش موجود بيتضاف، ولو موجود قيمته بتتغيّر. والقراءة بنفس الطريقة أو بالنقطة: [[$ports.api]] طلعت 8000.

### [[.Keys]]

المفاتيح بس، كل واحد في سطر، وبالترتيب لأنه [[ordered]]. وفيه [[.Values]] للقيم.

---

## ٣. اللف على المفاتيح والقيم: [[.GetEnumerator()]]

~~~powershell
foreach ($kv in $ports.GetEnumerator()) { "$($kv.Key) -> $($kv.Value)" }
~~~

~~~text الناتج
web -> 3000
api -> 8000
db -> 5432
~~~

نفكّه من جوه لبرة:

1. [[$ports.GetEnumerator()]] بيحوّل الـ hashtable للستة أزواج، كل زوج فيه [[.Key]] و [[.Value]].
2. [[foreach ($kv in ...)]] بيلف على الأزواج، وكل لفة الزوج الحالي اسمه [[$kv]] (اسم انت بتختاره، اختصار key/value).
3. [["$($kv.Key) -> $($kv.Value)"]] نص بيتطبع، و [[$( )]] لازمة لأن فيه نقطة بعد اسم المتغير. والـ [[->]] هنا مجرد حروف في النص، ملهاش معنى في PowerShell.

ليه [[GetEnumerator()]]؟ لأن [[foreach ($kv in $ports)]] من غيرها بيتعامل مع الـ hashtable كحاجة واحدة، فبيلف مرة واحدة بس.

---

## ٤. الـ PSCustomObject

~~~powershell
$server = [PSCustomObject]@{ Name = "api"; Port = 8000; Up = $true }
$server.Port
~~~

~~~text الناتج
8000
~~~

[[[PSCustomObject]]] قبل الـ hashtable بيحوّله لـ **object**: نفس النوع اللي أوامر زي [[Get-Process]] بترجعه. والمفاتيح بقت **خصايص** (properties)، بالترتيب اللي كتبته. ولو كتبت [[$server]] لوحده بيتعرض جدول:

~~~text الناتج
Name Port   Up
---- ----   --
api  8000 True
~~~

---

## ٥. صف لكل خدمة: اللوب بيرجّع لستة objects

~~~powershell
$rows = foreach ($s in $services) { [PSCustomObject]@{ Service = $s; Port = $ports[$s] } }
$rows | Format-Table
~~~

~~~text الناتج
Service Port
------- ----
web     3000
api     8000
db      5432
~~~

نفكّه:

1. [[foreach ($s in $services)]] لف على web و api و db.
2. كل لفة بتعمل object فيه [[Service]] = اسم الخدمة، و [[Port]] = [[$ports[$s]]]، يعني دوّر في الـ hashtable بالاسم ده.
3. الـ object مش متخزن في متغير، فبيطلع output من اللوب.
4. [[$rows = foreach ...]] بيلم كل اللي طلع من اللوب في لستة. [[$rows.Count]] طلع 3.
5. [[| Format-Table]] بيعرضهم جدول، كل object صف وكل خاصية عمود.

---

## ٦. الـ solCode: التصدير لـ CSV

~~~powershell
$rows | Export-Csv services.csv -NoTypeInformation
Get-Content services.csv
~~~

~~~text الناتج
"Service","Port"
"web","3000"
"api","8000"
"db","5432"
~~~

[[Export-Csv]] بيكتب كل object سطر، وأسامي الخصايص أول سطر. و [[-NoTypeInformation]] بيمنع سطر زيادة في أول الملف في 5.1 فيه اسم النوع (في 7 ده الافتراضي أصلًا). وده السبب إننا عملنا PSCustomObject: الـ hashtable مش بيتصدّر صفوف كده.

---

## ٧. [[enum]] و [[class]]: أنواع بتعملها بنفسك

الـ [[PSCustomObject]] بيقبل أي قيمة في أي خاصية. لو عايز PowerShell **يرفض** القيمة الغلط بنفسه، اعمل نوع: [[enum]] لقايمة كلمات ثابتة، و [[class]] لشكل object بخصايص ليها أنواع و methods.

~~~powershell
enum Level { Low = 1; Medium = 2; High = 3 }
[Level]::High
[int][Level]::High
[Level]'Medium'
[Level]2
[enum]::GetNames([Level]) -join ', '
try { [Level]'Huge' } catch { $_.Exception.Message }
class Task {
  [string]$Name
  [Level]$Level = 'Low'
  Task([string]$name) { $this.Name = $name }
  [string] Show() { return "$($this.Name) [$($this.Level)]" }
}
$t = [Task]::new('backup')
$t.Show()
$t.Level = 'High'
$t.Show()
try { $t.Level = 'Huge' } catch { $_.Exception.Message }
$t | Get-Member -MemberType Property | Select-Object -ExpandProperty Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
High
3
Medium
Medium
Low, Medium, High
Cannot convert value "Huge" to type "Level". Error: "Unable to match the identifier name Huge to a valid enumerator name. Specify one of the following enumerator names and try again:
Low, Medium, High"
backup [Low]
backup [High]
Exception setting "Level": "Cannot convert value "Huge" to type "Level". Error: "Unable to match the identifier name Huge to a valid enumerator name. Specify one of the following enumerator names and try again:
Low, Medium, High""
Level
Name
~~~

| الجزء | بيعمل إيه |
|---|---|
| [[enum Level { Low = 1; ... }]] | نوع قيمه كلمات ثابتة، وكل كلمة ليها رقم. [[[Level]'Medium']] و [[[Level]2]] الاتنين بقوا [[Medium]] |
| [[[enum]::GetNames([Level])]] | يطلّع الكلمات المسموحة، مفيد في رسالة خطأ أو [[ValidateSet]] |
| [[class Task { }]] | شكل object: كل خاصية بنوعها ([[[string]$Name]]) وقيمة افتراضية لو عايز ([[= 'Low']]) |
| [[Task([string]$name) { }]] | الـ constructor: بيتنفّذ مع [[[Task]::new('backup')]] |
| [[[string] Show() { return ... }]] | method: لازم تكتب نوع اللي بترجّعه و [[return]]، وجوهها [[$this]] هو الـ object |
| [[$t.Level = 'Huge']] | اترفضت بخطأ، لأن الخاصية نوعها [[Level]]. مع PSCustomObject كانت هتتقبل في صمت |

---

## ٨. خاصية على لستة كاملة: member-access enumeration

لو كتبت خاصية على **array**، PowerShell بيجيبها من كل عنصر ويرجّع لستة، من غير ما تكتب لوب.

~~~powershell
New-Item -ItemType Directory lab -Force | Out-Null
'a' | Set-Content lab\one.txt; 'bb' | Set-Content lab\two.txt
$files = Get-ChildItem lab
$files.GetType().Name
$files.Name
$files | ForEach-Object Name
$files.Length
$files.Count
(Get-Item lab\one.txt).Name.Count
@('a','bb').Length
@('a','bb').ForEach('Length')
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Object[]
one.txt
two.txt
one.txt
two.txt
2
2
1
2
1
2
~~~

| السطر | طلع | ليه |
|---|---|---|
| [[$files.Name]] | الاسمين | [[$files]] نوعه [[Object[]]] ومفيهوش [[Name]]، فـ PowerShell جابها من كل ملف. هي هي [[ForEach-Object Name]] |
| [[$files.Length]] | [[2]] مش حجم الملفات! | الـ array **نفسها** ليها خاصية [[Length]] (عدد العناصر)، وخاصية اللستة بتكسب. عايز الأحجام: [[$files \| ForEach-Object Length]] |
| [[(Get-Item ...).Name.Count]] | [[1]] | object واحد مش لستة، و PowerShell بيدّي أي قيمة [[Count]] = [[1]] عشان كودك يشتغل في الحالتين |
| [[@('a','bb').ForEach('Length')]] | [[1]] و [[2]] | [[.ForEach('اسم')]] بيجيبها من كل عنصر حتى لو الـ array عندها خاصية بنفس الاسم |

القاعدة: member-access enumeration مريحة للقراية السريعة، بس لو اسم الخاصية ممكن يبقى موجود على الـ array نفسها ([[Length]] و [[Count]] و [[Rank]])، استخدم [[ForEach-Object]] أو [[.ForEach()]].

---

## ٩. اختار من الـ array عشوائي: parameters الـ [[Get-Random]]

~~~powershell
Get-Random -Minimum 1 -Maximum 7 -SetSeed 42
Get-Random -Minimum 1 -Maximum 7 -SetSeed 42
(Get-Random -InputObject 'red', 'green', 'blue' -Count 2 -SetSeed 7) -join ', '
(1..5 | Get-Random -Shuffle -SetSeed 3) -join ', '
@(1..10 | Get-Random -Count 3).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
2
2
green, red
2, 3, 1, 4, 5
3
~~~

في Windows PowerShell 5.1 أول تلات سطور طلعوا **نفس الأرقام بالظبط** (نفس الـ seed بيدي نفس النتيجة في النسختين)، و [[-Shuffle]] مش موجود ([[A parameter cannot be found that matches parameter name 'Shuffle'.]]). البديل هناك [[Get-Random -Count $arr.Count]] بيرجّع كل العناصر بترتيب عشوائي.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Random -Minimum 1 -Maximum 7]] | رقم من 1 لحد 6: [[-Maximum]] نفسه مش داخل، و [[-Minimum]] داخل | زهر، رقم تجربة، تأخير عشوائي بين محاولات |
| [[Get-Random -SetSeed 42]] | بيثبّت نقطة البداية، فنفس الـ seed بيرجّع نفس «العشوائي» كل مرة (السطرين الأولانيين [[2]] و [[2]]) | اختبارات: عايز النتيجة تتكرر عشان تقارنها |
| [[Get-Random -InputObject 'red', 'green', 'blue']] | بيختار من العناصر دي بدل رقم. هو اللي بيحصل لما تبعت array في الـ pipe | تختار سيرفر من لستة، أو سؤال من بنك أسئلة |
| [[Get-Random -Count 2]] | كام عنصر مختلف يختار (من غير تكرار) | عينة: 3 ملفات من 1000 تفحصهم |
| [[Get-Random -Shuffle]] | بيرجّع كل العناصر بترتيب عشوائي. PowerShell 7 بس | تلخبط ترتيب أسئلة أو لستة تشغيل |

---

## الخلاصة

| عايز | استخدم |
|---|---|
| لستة بتلف عليها | array [[@( )]] و [[$x[0]]] و [[$x[-1]]] |
| تدوّر بالاسم | hashtable [[@{ }]]، و [[[ordered]]] لو الترتيب يهمك |
| تلف على المفتاح والقيمة | [[.GetEnumerator()]] و [[.Key]] و [[.Value]] |
| صف بيانات يتعرض أو يتصدّر | [[[PSCustomObject]@{ }]] |
| لستة من لوب | [[$rows = foreach (...) { ... }]] |`,
          lines: [
            R`بيعمل array فيها عنصرين في [[$services]]. الـ [[@( )]] بتضمن إنها array حتى لو حطيت عنصر واحد.`,
            R`[[+=]] بتضيف db في الآخر. الـ array في PowerShell حجمها ثابت، فـ [[+=]] بتعمل array جديدة فيها القديم + الجديد. ده مش مشكلة لعناصر قليلة، لكن جوه loop على آلاف العناصر بيبقى بطيء.`,
            R`[[.Count]] بترجّع عدد العناصر: 3 بعد ما ضفنا db.`,
            R`أول عنصر لأن العد من صفر، فيطبع web. ولو طلبت رقم مش موجود زي [[$services[10]]] بيرجّع [[$null]] من غير error.`,
            R`الرقم السالب بيعد من الآخر: [[-1]] آخر عنصر (db)، و [[-2]] اللي قبله. أسهل من إنك تحسب [[$services.Count - 1]].`,
            R`[[-contains]] بيسأل «الـ array دي فيها العنصر ده؟» فيرجّع True. الـ array على الشمال والقيمة على اليمين، والمقارنة مش بتفرّق كابيتال وسمول.`,
            R`hashtable بكلمة ordered بين أقواس مربعة قبل [[@{ }]]، فالمفاتيح بتفضل بالترتيب اللي كتبتها بيه. من غيرها الترتيب ممكن يطلع مختلف وانت بتطبع أو بتحوّل لـ JSON.`,
            R`بيضيف مفتاح جديد db بقيمة 5432. لو المفتاح موجود بالفعل بتتغيّر قيمته بدل ما يتضاف تاني، والمفاتيح مش بتفرّق كابيتال وسمول ([[$ports["DB"]]] هو نفس المفتاح).`,
            R`بيقرا قيمة المفتاح api بالنقطة فيطبع 8000، وهي نفس [[$ports["api"]]]. النقطة أقصر، والأقواس لازمة لو اسم المفتاح جاي من متغير.`,
            R`[[.Keys]] بترجّع أسامي المفاتيح بس: web و api و db بالترتيب بفضل ordered. وفيه [[.Values]] للقيم بس.`,
            R`[[foreach]] على hashtable مباشرة بيلف مرة واحدة على الـ hashtable كلها، فـ [[.GetEnumerator()]] بتحوّلها لأزواج تلف عليها واحد واحد، وكل زوج فيه [[.Key]] و [[.Value]]. الـ [[$( )]] لازمة عشان تقرا الـ property جوه النص.`,
            R`الـ cast لـ PSCustomObject قبل الـ hashtable بيحوّلها لـ object حقيقي بـ 3 خصائص بالترتيب. الفرق إن الـ object بيتعرض كجدول بأعمدة، وأوامر زي [[Export-Csv]] و [[Select-Object]] و [[Sort-Object]] بتفهمه صح.`,
            R`بيقرا الخاصية Port من الـ object فيطبع 8000. نفس شكل قراية مفتاح من hashtable، بس هنا هي property ثابتة.`,
            R`لكل خدمة في [[$services]] بيعمل object فيه اسمها والبورت بتاعها من [[$ports]]. أي حاجة الـ loop بيطلّعها بتتجمّع، فـ [[$rows =]] قبل الـ [[foreach]] بتمسك كل الصفوف في array واحدة من غير [[+=]].`,
            R`بيبعت الصفوف لـ [[Format-Table]] فتتعرض جدول بعمودين Service و Port. خلي [[Format-Table]] آخر حاجة دايمًا، لأن اللي بيطلع منه شكل للعرض مش objects تقدر تكمّل بيها.`
          ],
          sol: R`الناتج: [[3]] و [[web]] و [[db]] و [[True]] و [[8000]]، وبعدين web و api و db كل واحد في سطر، و [[web -> 3000]] و [[api -> 8000]] و [[db -> 5432]]، و [[8000]]، وفي الآخر جدول بعمودين Service و Port فيه التلات خدمات.

لما شلت [[[ordered]]]، [[$ports.Keys]] طلعت web و db و api في PowerShell 7.6، و db و api و web في 5.1: مش ترتيب الإدخال ولا أبجدي، وبيختلف من نسخة للتانية، وفي 7 كمان من نافذة للتانية (جربت ٥ نوافذ pwsh جديدة على نفس الـ hashtable وطلع ٥ ترتيبات)، فمتعتمدش عليه. (نفس الجدول في الآخر طلع مترتب برضه، لأن [[$rows]] اتبنت باللف على [[$services]] مش على الـ hashtable.)

والتصدير في الـ solCode: [[$rows | Export-Csv services.csv -NoTypeInformation]] عمل ملف أوله [["Service","Port"]] وبعدين [["web","3000"]] و [["api","8000"]] و [["db","5432"]]، نفس الملف في 7 و 5.1. ولو صدّرت [[$ports]] نفسه (hashtable): 5.1 طلّع أعمدة [["Count","IsReadOnly","Keys","Values",...]] ملهاش علاقة ببياناتك، و 7 طلّع صف واحد [["web","api","db"]] وتحته [["3000","8000","5432"]].`,
          solCode: R`$rows | Export-Csv services.csv -NoTypeInformation
Get-Content services.csv`
        },
        {
          cmd: "عوامل المقارنة",
          title: "-eq و -like و -match و -contains: مين بيعمل إيه",
          desc: R`في PowerShell المقارنة بكلمات بتبدأ بشرطة مش برموز، لأن [[>]] و [[<]] محجوزين للتوجيه زي bash. الأساسيين: [[-eq]] يساوي، [[-ne]] مش يساوي، [[-gt]] أكبر من، [[-ge]] أكبر من أو يساوي، [[-lt]] أصغر من، [[-le]] أصغر من أو يساوي. وكلهم مش بيفرّقوا بين الكابيتال والسمول افتراضيًا ([["ABC" -eq "abc"]] صح)، ولو عايز تفرّق حط [[c]] قبلهم: [[-ceq]] و [[-clike]] و [[-cmatch]].

للنصوص: [[-like]] بـ wildcard ([[*]] أي حروف و [[?]] حرف واحد)، و [[-match]] بـ regex، ولما ينجح بيملى متغير اسمه [[$Matches]] باللي لقاه، و [[$Matches[1]]] أول جزء بين أقواس. وعكسهم [[-notlike]] و [[-notmatch]]. وللستات: [[-contains]] اللستة على الشمال والعنصر على اليمين، و [[-in]] العكس، وعكسهم [[-notcontains]] و [[-notin]].

فخّين لازم تعرفهم: النوع بيتحدد من اللي على الشمال، فـ [["10" -gt "9"]] مقارنة نصوص فبترجع False (زي ترتيب القاموس)، و [[8 + "2"]] بيطلع 10 بينما [["8" + 2]] بيطلع 82. ولو الشمال array، المقارنة مش بترجع True أو False، بترجع العناصر اللي بتحقق الشرط ([[@(1,5,8,12) -gt 4]] بيرجع 5 و 8 و 12). عشان كده [[$null]] يتحط على الشمال دايمًا: [[$null -eq $x]]. والربط بين شرطين [[-and]] و [[-or]] و [[-not]] في درس if / switch.`,
          example: R`5 -eq 5
"ABC" -eq "abc"
"ABC" -ceq "abc"
10 -gt 9
"10" -gt "9"
"report.pdf" -like "*.pdf"
"v2.15.0" -match '^v(\d+)\.(\d+)'
$Matches[1]
@("web", "api") -contains "api"
"api" -in @("web", "api")
@(1, 5, 8, 12) -gt 4
$null -eq $x
"8" + 2
8 + "2"`,
          try: R`اعمل [[$ext = ".JPG"]] واكتب شرط بيقول True لو الامتداد صورة (jpg أو png) بطريقتين: مرة بـ [[-in]] ومرة بـ [[-match]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** جرّب فخ النوع: [["10" -gt "9"]] و [[10 -gt "9"]] و [["9" -gt 10]].`, done: R`False ثم True ثم True: النوع بيتحدد من اللي على الشمال، فلما الشمال نص المقارنة بالحروف («9» بعد «1» في الترتيب)، ولما الشمال رقم اليمين بيتحوّل لرقم.`, sol: R`~~~powershell
"10" -gt "9"
10 -gt "9"
"9" -gt 10
~~~

~~~text الناتج (7.7 و 5.1)
False
True
True
~~~

**القاعدة:** نوع المقارنة بيتحدد من اللي على **الشمال**، واليمين بيتحوّل له.
1. نص ونص: مقارنة حروف من أول حرف، و [["1"]] قبل [["9"]] في الترتيب، فـ [["10"]] «أصغر». False.
2. الشمال رقم: [["9"]] اتحوّل لـ 9، و 10 > 9. True.
3. الشمال نص: 10 اتحوّل لـ [["10"]]، و [["9"]] بعد [["1"]]. True (مع إن 9 أصغر من 10 كرقم).

**أين بيقابلك:** بورتات أو أحجام جاية من [[-split]] أو CSV أو [[Read-Host]] كلها نصوص. حوّل بـ [[[int]]] قبل المقارنة: [[[int]$a -gt [int]$b]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** فلتر لستة: [[@('app.log', 'a.txt', 'b.LOG') -like '*.log']]، وبعدين نفس السطر بـ [[-clike]].`, done: R`الأول بيرجّع [[app.log]] و [[b.LOG]] لأنه مش بيفرّق كابيتال، والتاني [[app.log]] بس. والناتج لستة مش True أو False، لأن الشمال array.`, sol: R`~~~powershell
@('app.log', 'a.txt', 'b.LOG') -like '*.log'
@('app.log', 'a.txt', 'b.LOG') -clike '*.log'
~~~

~~~text الناتج (7.7 و 5.1)
app.log
b.LOG
app.log
~~~

**ليه:** كل عوامل المقارنة في PowerShell مش بتفرّق بين الكابيتال والسمول افتراضيًا، فـ [[b.LOG]] طابقت [[*.log]]. [[c]] قبل الاسم ([[-clike]] و [[-ceq]] و [[-cmatch]]) = case-sensitive.

**ليه الناتج لستة مش True:** لما الشمال لستة، العامل بيشتغل كفلتر ويرجّع العناصر اللي طابقت. ده بيخلي [[if (@(...) -like '*.log')]] True لو فيه عنصر واحد بس طابق، و False لو مفيش.

**إمتى [[-clike]]:** على ويندوز أسامي الملفات مش بتفرّق، فـ [[-like]] هو الصح. [[-clike]] لما الحالة ليها معنى (أسامي branches على لينكس، أو أكواد زي [[OK]] و [[ok]]).` },
            { lvl: 'تحدي', t: R`**مسألة:** فانكشن [[Test-Older]] بتاخد نسختين زي [[v2.9.1]] و [[v2.15.0]] وترجّع True لو الأولى أقدم. جرّب الأول المقارنة كنصوص، وبعدين شيل الـ v بـ [[.TrimStart('v')]] وحوّل لـ [[[version]]].`, done: R`كنصوص [['2.9.1' -lt '2.15.0']] بيطلع False (غلط)، و [[[version]'2.9.1' -lt [version]'2.15.0']] بيطلع True (صح). وفانكشنك بترجّع True لـ v2.9.1 قبل v2.15.0، و False لما تعكسهم، و False لما الاتنين زي بعض.`, sol: R`~~~powershell
function Test-Older([string]$A, [string]$B) {
    [version]$A.TrimStart('v') -lt [version]$B.TrimStart('v')
}
'2.9.1' -lt '2.15.0'
[version]'2.9.1' -lt [version]'2.15.0'
Test-Older v2.9.1 v2.15.0
Test-Older v2.15.0 v2.9.1
Test-Older v2.9.1 v2.9.1
~~~

~~~text الناتج (7.7 و 5.1)
False
True
True
False
False
~~~

**ليه النصوص غلط:** المقارنة حرف حرف: [[2]] و [[2]] زي بعض، [[.]] و [[.]] زي بعض، وبعدين [[9]] و [[1]]، و [["9"]] بعد [["1"]]، فـ [['2.9.1']] «أكبر». غلط، لأن 15 أكبر من 9.

**[[[version]]]:** نوع بيفهم [[major.minor.build]] ويقارن كل جزء كرقم: 2 = 2، وبعدين 9 < 15، فـ True.

**[[.TrimStart('v')]]:** [[[version]'v2.9.1']] بيطلع error لأن [[v]] مش رقم. لاحظ إن [[[version]]] في الفانكشن بيتطبق على [[$A.TrimStart('v')]] كله (الـ method بتتنفّذ الأول).

**الحالة التالتة:** نفس النسخة مش «أقدم»، فـ False صح.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[if ('app.log' -contains 'log') { 'is a log' }]] مبيطبعش حاجة. اعرف ليه، وصلّحه.`, done: R`[[-contains]] بيسأل «اللستة فيها العنصر ده بالظبط؟» مش «النص فيه الكلمة دي»، فرجّع [[False]]. والتصليح [['app.log' -like '*.log']] أو [['app.log'.Contains('log')]]، والاتنين [[True]]. و [[-in]] نفس [[-contains]] بالعكس.`, sol: R`~~~powershell
'app.log' -contains 'log'
'app.log' -like '*.log'
'app.log'.Contains('log')
'b' -in 'a', 'b'
~~~

~~~text الناتج (7.7 و 5.1)
False
True
True
True
~~~

**ليه [[-contains]] رجّع False:** [[-contains]] للستات: «اللستة دي فيها عنصر **يساوي** ده بالظبط؟». [['app.log']] اتعاملت كلستة فيها عنصر واحد هو [['app.log']]، ومفيش عنصر يساوي [['log']].

**التصليح:** [[-like '*.log']] (wildcard، ومش بيفرّق كابيتال) أو [[.Contains('log')]] (method على النص، **بيفرّق** كابيتال، ومش بيهتم المكان: [['catalog.txt'.Contains('log')]] True برضه). للامتداد بالظبط [[-like '*.log']] أدق.

**[[-in]]:** نفس [[-contains]] بس معكوس: العنصر على الشمال واللستة على اليمين. [['b' -in 'a','b']] True.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** من سطر لوج [['2026-01-31 ERROR [db] timeout after 30s']] طلّع اسم الجزء والثواني بـ [[-match '\[(\w+)\].*after (\d+)s']] و [[$Matches]]. وبعدين جرّب [[-match]] على array واعرف [[$Matches]] اتغيّر ولا لأ.`, done: R`[[$Matches[1] ]] بيطبع [[db]] و [[$Matches[2] ]] بيطبع [[30]]. وعلى array [[@('x1','y') -match '\d']] بيرجّع [[x1]] بس و [[$Matches]] **مبيتحدّثش** (فاضل زي ما كان)، فلو بتلف على سطور طابق كل سطر لوحده. في 7 و 5.1.`, sol: R`~~~powershell
if ('2026-01-31 ERROR [db] timeout after 30s' -match '\[(\w+)\].*after (\d+)s') { $Matches[1]; $Matches[2] }
@('x1', 'y') -match '\d'
'Matches[1] still: ' + $Matches[1]
~~~

~~~text الناتج (7.7 و 5.1)
db
30
x1
Matches[1] still: db
~~~

**فك الـ regex:** [[\[]] قوس مربع حقيقي، [[(\w+)]] مجموعة ١ = حروف وأرقام (اسم الجزء)، [[\]]] القوس اللي بيقفل، [[.*]] أي حاجة، [[after ]] نص ثابت، [[(\d+)]] مجموعة ٢ = أرقام، و [[s]].

**[[$Matches]]:** بعد [[-match]] على **نص واحد** PowerShell بيملاه: [[0]] = الحتة كلها اللي طابقت، و [[1]] و [[2]] المجموعات. القيم نصوص، فـ [[[int]$Matches[2]]] لو هتحسب.

**على لستة:** [[-match]] اشتغل فلتر ورجّع [[x1]]، و [[$Matches]] **متغيّرش** (لسه فيه [[db]] من السطر اللي قبله). فلو بتلف على سطور، اعمل [[-match]] على كل سطر جوه [[foreach]] عشان [[$Matches]] يبقى بتاع السطر ده.` },
          ],
          deep: {
            why: R`أول حاجة بتلخبط أي حد جاي من JavaScript أو Python أو bash: [[==]] مش موجودة، و [[>]] بتعمل ملف (درس if / switch). وبعد ما تتعلم [[-eq]] بتقابلك مفاجآت أصعب: أرقام بتتقارن كنصوص، و array بترجع عناصر بدل True، و [[-contains]] بيتستخدم غلط على النصوص.`,
            how: R`القاعدة الذهبية: PowerShell بيحوّل اللي على اليمين لنوع اللي على الشمال. [[10 -eq "10"]] صح، و [["10" -eq 10]] صح، بس [["10" -gt "9"]] نص مع نص فبيقارن حرف حرف و "1" أصغر من "9". القيم اللي جاية من CSV أو Read-Host أو ملف نصوص دايمًا، فحوّلها: [[[int]$age -gt 30]].

[[-like]] لازم يطابق النص كله: [["report.pdf" -like "pdf"]] False، لازم [["*pdf"]]. أما [[-match]] بيدوّر في أي حتة: [["report.pdf" -match "pdf"]] True. ولو عايز [[-match]] يطابق الكل حط [[^]] و [[$]].

[[-contains]] للستات بس، مش «النص ده فيه كلمة كذا». [["hello world" -contains "world"]] بترجع False، لأن النص اتعامل كلستة فيها عنصر واحد بيساوي "hello world". للنص استخدم [[-like "*world*"]] أو [[-match "world"]] أو [[.Contains("world")]] (الأخيرة بتفرّق بين الكابيتال والسمول).

مع array على الشمال: [[-eq]] و [[-gt]] و [[-like]] و [[-match]] بيشتغلوا كفلتر. فـ [[if ($list -eq "x")]] بتبقى True لو فيه عنصر بيساوي x (لأن اللستة الراجعة مش فاضية)، وده بيلخبط. و [[$null]] بالذات: [[@(1, $null, 2) -eq $null]] بيرجع لستة فيها $null، مش True. عشان كده [[$null -eq $x]].

[[$Matches]] بيتملى بس لما [[-match]] ينجح على قيمة واحدة (مش array)، وبيفضل بالقيمة القديمة لو الـ match اللي بعده فشل، فاستخدمه جوه [[if]] على طول.`,
            when: "كل [[if]] و [[Where-Object]] و [[switch]] هتكتبهم. ولما بتقارن أرقام نسخ أو أعمار أو أحجام جاية من ملف، افتكر تحوّل النوع.",
            mistakes: R`[[if ($a == $b)]] بيطلع ParserError، و [[if ($a > 5)]] بيعمل ملف اسمه 5. و [[-contains]] على نص. و [[-like "pdf"]] من غير نجوم. ومقارنة أرقام جاية من CSV كنصوص فـ "9" تطلع أكبر من "30". و [[$x -eq $null]] لما [[$x]] ممكن تبقى array.`
          },
          teach: R`## الفكرة: سؤال جوابه True أو False

كل سطر في المثال سؤال، والـ operator هو الكلمة اللي بالشرطة في النص. المثال اتشغّل كملف في PowerShell 7.6 و 5.1 وطلع نفس الناتج بالظبط، وهنمشي عليه بالترتيب.

ليه كلمات مش رموز زي [[==]] و [[>]]؟ لأن [[>]] في PowerShell معناها «اكتب في ملف» زي bash، فالمقارنة اتعملت بكلمات: [[-eq]] من **eq**ual، و [[-gt]] من **g**reater **t**han، وهكذا.

---

## ١. المساواة والكابيتال

~~~powershell
5 -eq 5
"ABC" -eq "abc"
"ABC" -ceq "abc"
~~~

~~~text الناتج
True
True
False
~~~

- [[-eq]] يساوي. [[5 -eq 5]] صح.
- [["ABC" -eq "abc"]] صح كمان، لأن PowerShell **مش بيفرّق** بين الكابيتال والسمول افتراضيًا.
- [[-ceq]]: الـ [[c]] من case-sensitive، يعني فرّق. فبقت False.

وأي operator ليه نسخة بـ [[c]]: [[-clike]] و [[-cmatch]] و [[-ccontains]].

---

## ٢. أكبر وأصغر، وفخ النصوص

~~~powershell
10 -gt 9
"10" -gt "9"
~~~

~~~text الناتج
True
False
~~~

نفس الأرقام، والجواب اتعكس! لأن في السطر التاني الاتنين نصوص (بين علامات تنصيص)، والنصوص بتتقارن **حرف حرف** زي ترتيب القاموس: أول حرف [["1"]] وأول حرف [["9"]]، و 1 قبل 9، فـ "10" أصغر.

القاعدة: **النوع بيتحدد من اللي على الشمال**، واللي على اليمين بيتحوّل له. فـ [[10 -gt "9"]] (رقم على الشمال) طلعت True. ولو القيمة جاية من ملف أو CSV حوّلها: [[[int]$age]].

| الـ operator | معناه |
|---|---|
| [[-eq]] و [[-ne]] | يساوي، مش يساوي |
| [[-gt]] و [[-ge]] | أكبر، أكبر أو يساوي |
| [[-lt]] و [[-le]] | أصغر، أصغر أو يساوي |

---

## ٣. النصوص: [[-like]] و [[-match]]

~~~powershell
"report.pdf" -like "*.pdf"
"v2.15.0" -match '^v(\d+)\.(\d+)'
$Matches[1]
~~~

~~~text الناتج
True
True
2
~~~

### [[-like]]: wildcard

[[*]] يعني «أي حروف، أو مفيش»، و [[?]] حرف واحد. و [[-like]] لازم يطابق النص **كله**: [["report.pdf" -like "pdf"]] طلعت False، لأن pdf لوحدها مش النص كله.

### [[-match]]: regex

| الحتة | معناها |
|---|---|
| [[^v]] | النص بيبدأ بـ v |
| [[(\d+)]] | رقم أو أكتر، والأقواس بتحفظه (مجموعة رقم 1) |
| [[\.]] | نقطة حقيقية، والـ [[\]] بتلغي معنى «أي حرف» بتاع النقطة في regex |
| [[(\d+)]] | رقم تاني (مجموعة رقم 2) |

و [[-match]] بيدوّر في أي حتة من النص: [["report.pdf" -match "pdf"]] طلعت True.

### [[$Matches]]

لما [[-match]] ينجح، PowerShell بيملى hashtable اسمه [[$Matches]] باللي لقاه:

~~~text الناتج من $Matches
Name                           Value
----                           -----
2                              15
1                              2
0                              v2.15
~~~

[[0]] الحتة كلها اللي اتطابقت، و [[1]] أول مجموعة، و [[2]] التانية. فـ [[$Matches[1]]] = 2.

---

## ٤. اللستات: [[-contains]] و [[-in]]

~~~powershell
@("web", "api") -contains "api"
"api" -in @("web", "api")
~~~

~~~text الناتج
True
True
~~~

نفس السؤال، والفرق مين على الشمال: [[-contains]] اللستة الأول، و [[-in]] العنصر الأول. والاتنين بيقارنوا العنصر **كله**: [["hello world" -contains "world"]] طلعت False، لأن النص اتعامل كلستة فيها عنصر واحد بيساوي "hello world". للبحث جوه نص استخدم [[-like "*world*"]] أو [[-match]].

---

## ٥. array على الشمال = فلتر

~~~powershell
@(1, 5, 8, 12) -gt 4
~~~

~~~text الناتج
5
8
12
~~~

مش True! لما الشمال array، الـ operator بيرجّع **العناصر اللي بتحقق الشرط**. وده بيأثر على [[$null]]:

~~~powershell
$null -eq $x
~~~

~~~text الناتج
True
~~~

[[$x]] مش متعرّف فقيمته [[$null]]، فالجواب True. وبنحط [[$null]] على الشمال عشان لو [[$x]] طلع array، [[$x -eq $null]] هيبقى فلتر يرجّع عناصر مش True أو False.

---

## ٦. الجمع: نفس الفكرة

~~~powershell
"8" + 2
8 + "2"
~~~

~~~text الناتج
82
10
~~~

الشمال نص، فـ [[+]] بقت لزق نصوص: "8" و "2" = "82". والشمال رقم، فالـ "2" اتحوّل رقم واتجمع: 10.

---

## ٧. الـ solCode: الامتداد صورة؟

~~~powershell
$ext = ".JPG"
$ext -in ".jpg", ".jpeg", ".png"
$ext -match '^\.(jpe?g|png)$'
~~~

~~~text الناتج
True
True
~~~

- [[-in]] مع لستة الامتدادات: True رغم إن [[.JPG]] كابيتال، لأن [[-in]] مش بيفرّق.
- الـ regex: [[^\.]] بيبدأ بنقطة، و [[jpe?g]] يعني jpg أو jpeg ([[?]] في regex يعني الحرف اللي قبلي اختياري)، و [[|]] يعني «أو»، و [[$]] آخر النص.

## ٨. عوامل تانية: الكابيتال، والنوع، واختصارات PowerShell 7

~~~powershell
'ABC' -eq 'abc'; 'ABC' -ceq 'abc'; 'ABC' -ieq 'abc'
5 -is [int]; '5' -is [int]; '5' -isnot [int]
'5' -as [int]; ('5' -as [int]).GetType().Name
$null -eq ('abc' -as [int])
$name = $null
$name ?? 'guest'
$name ??= 'guest'; $name
$name ??= 'admin'; $name
$n = 7
$n % 2 -eq 0 ? 'زوجي' : 'فردي'
$o = $null
"null-conditional رجّع: [$($__{o}?.Name)]"
$list = $null
"index: [$($__{list}?[0])]"
$p = [pscustomobject]@{ Name = 'lab' }
$__{p}?.Name
$j = Start-Sleep 1 &
$j.GetType().Name
$j | Wait-Job | Select-Object -ExpandProperty State
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True
False
True
True
False
True
5
Int32
True
guest
guest
guest
فردي
null-conditional رجّع: []
index: []
lab
PSRemotingJob
Completed
~~~

| الـ operator | بيعمل إيه | من السطور فوق |
|---|---|---|
| [[-ceq]] و [[-ieq]] | [[c]] = فرّق الكابيتال، و [[i]] = متفرّقش (ده الافتراضي، فـ [[-ieq]] هو [[-eq]] بس مكتوب صريح) | [['ABC' -ceq 'abc']] False، و [[-ieq]] True |
| [[-is]] و [[-isnot]] | القيمة من النوع ده؟ بيشوف النوع الحقيقي، مش «ينفع يتحوّل» | [['5' -is [int]]] False، لأن [['5']] نص |
| [[-as]] | حوّل للنوع، ولو منفعش رجّع [[$null]] بدل خطأ | [['5' -as [int]]] بقى [[Int32]]، و [['abc' -as [int]]] بقى [[$null]] |
| [[$a ?? 'x']] | لو الشمال [[$null]] خد اليمين (null-coalescing) | [[$name ?? 'guest']] |
| [[$a ??= 'x']] | حط القيمة **لو** المتغيّر [[$null]] بس | التاني ([['admin']]) مااتحطّش، لأن [[$name]] بقى فيه قيمة |
| [[$c ? 'yes' : 'no']] | ternary: شرط، وقيمة لو صح، وقيمة لو غلط، في سطر | [[7]] فردي |
| [[$__{o}?.Name]] و [[$__{a}?[0]]] | null-conditional: لو الـ object [[$null]] رجّع [[$null]] بدل خطأ | [[$o]] و [[$list]] [[$null]] فرجعوا فاضي |
| [[Start-Sleep 1 &]] | الـ [[&]] في **آخر** السطر = شغّله في الخلفية كـ job (زي [[Start-Job]]) | رجع [[PSRemotingJob]] وخلص [[Completed]] |

**ليه [[$__{o}]] بالأقواس:** اسم المتغيّر في PowerShell ممكن يكون فيه [[?]]، فـ [[$o?.Name]] بيتقري متغيّر اسمه [[o?]]. مع [[Set-StrictMode -Version Latest]] ده بيبان:

~~~text اتشغّل فعلًا · $o?.Name تحت StrictMode (PowerShell 7.7)
The variable '$o?' cannot be retrieved because it has not been set.
~~~

**وفي Windows PowerShell 5.1 الخمسة الأخيرين مش موجودين.** الـ parser نفسه بيرفضهم، فالسكربت كله مبيشتغلش:

~~~text اتشغّل فعلًا · [Parser]::ParseInput في Windows PowerShell 5.1
$x ?? 1          -> Unexpected token '??' in expression or statement.
$x ??= 1         -> Unexpected token '??=' in expression or statement.
$true ? 1 : 2    -> Unexpected token '?' in expression or statement.
$__{x}?.Name       -> Unexpected token '?.Name' in expression or statement.
Start-Sleep 1 &  -> The ampersand (&) character is not allowed. The & operator is reserved for future use; wrap an ampersand in double quotation marks ("&") to pass it as part of a string.
~~~

فلو السكربت لازم يشتغل على 5.1: [[if ($null -eq $a) { 'x' } else { $a }]] بدل [[??]]، و [[if/else]] بدل [[? :]]، و [[Start-Job]] بدل [[&]] في الآخر. ولو 7 بس، حط [[#Requires -Version 7]] في أول السكربت، عشان 5.1 يقول السبب بوضوح بدل [[Unexpected token]].

---

---

## الخلاصة

| السؤال | الـ operator |
|---|---|
| يساوي؟ أكبر؟ | [[-eq]] [[-ne]] [[-gt]] [[-ge]] [[-lt]] [[-le]] |
| بشكل معين؟ | [[-like "*.pdf"]] (لازم النص كله) |
| فيه pattern؟ | [[-match 'regex']] وبعدها [[$Matches]] |
| جوه لستة؟ | [[-contains]] (اللستة على الشمال) أو [[-in]] (العنصر على الشمال) |
| فرّق الكابيتال | ضيف [[c]]: [[-ceq]] |

وافتكر: النوع من الشمال، والـ array على الشمال بتفلتر، و [[$null]] على الشمال دايمًا.`,
          lines: [
            R`[[-eq]] يعني «يساوي» فيرجّع True. PowerShell بيستخدم كلمات بشَرطة بدل [[==]] لأن [[>]] و [[<]] محجوزين للـ redirect.`,
            R`[[-eq]] على النصوص مش بيفرّق كابيتال وسمول افتراضيًا، فـ ABC و abc متساويين: True. ده مريح، بس خليك عارفه لو بتقارن حاجة الحروف فيها فارقة.`,
            R`حرف [[c]] قبل أي عامل (case-sensitive) بيخليه يفرّق، فـ [[-ceq]] بيرجّع False لأن ABC مش abc. وفيه [[-clike]] و [[-cmatch]] بنفس الفكرة.`,
            R`[[-gt]] يعني «أكبر من» (greater than)، والاتنين أرقام فبيقارن قيمتهم: True. والباقيين: [[-lt]] أصغر، و [[-ge]] أكبر أو يساوي، و [[-le]] أصغر أو يساوي.`,
            R`نفس الأرقام بس بين quotes فبقوا نصوص، والنصوص بتتقارن حرف حرف: «1» أصغر من «9» فالناتج False. لو جايلك رقم من ملف أو من [[Read-Host]] حوّله الأول بـ cast لـ int، وإلا المقارنة هتبقى غلط من غير error.`,
            R`[[-like]] بيقارن بـ wildcard: [[*]] يعني «أي حروف»، فـ [[*.pdf]] يعني أي اسم بيخلص بـ .pdf: True. وفيه [[?]] لحرف واحد بالظبط. مش بيفرّق كابيتال وسمول.`,
            R`[[-match]] بيقارن بـ regex: [[^v]] يبدأ بـ v، و [[(\d+)]] رقم أو أكتر محفوظ كمجموعة، و [[\.]] نقطة حقيقية. لقاه فرجّع True، وحفظ اللي لقاه في المتغير الجاهز [[$Matches]].`,
            R`[[$Matches]] hashtable بتتملي بعد [[-match]] ناجح: [[$Matches[0]]] الحتة اللي اتطابقت كلها (v2.15)، و [[$Matches[1]]] أول مجموعة بين أقواس: 2. لو الـ match فشل [[$Matches]] بتفضل بقيمتها القديمة، فمتقراهاش غير لما الشرط يطلع True.`,
            R`[[-contains]] بيسأل «الـ array دي فيها القيمة دي؟» فيرجّع True. الـ array على الشمال، وبيقارن العنصر كله بالظبط مش جزء منه.`,
            R`[[-in]] نفس السؤال بس مقلوب: القيمة على الشمال والـ array على اليمين، فيرجّع True. اختار اللي يتقري أسهل في الجملة بتاعتك.`,
            R`لما الشمال array، عوامل المقارنة بتشتغل كفلتر: بترجّع العناصر اللي الشرط صح عليها (5 و 8 و 12) مش True أو False. عشان كده [[if ($list -eq 0)]] ممكن تتصرف غريب.`,
            R`اكتب [[$null]] على الشمال دايمًا. لو [[$x]] كان array، [[$x -eq $null]] كانت هتفلتر الـ array وترجّع عناصر بدل True/False. هنا [[$x]] مش متعرّف فقيمته [[$null]]، فالناتج True.`,
            R`نوع الشمال بيحدد العملية: الشمال نص، فاليمين بيتحوّل نص والـ [[+]] بتلزق: 82. ده سبب مشهور لأرقام غريبة لما رقم يجي كنص من ملف.`,
            R`الشمال رقم، فاليمين ([["2"]]) بيتحوّل رقم والـ [[+]] بتجمع: 10. لو اليمين مينفعش يتحوّل رقم (زي [["abc"]]) هيطلع error.`
          ],
          sol: R`جربت المثال على PowerShell 7.6 و 5.1 وطلع نفس الناتج بالترتيب: [[True]] و [[True]] و [[False]] و [[True]] و [[False]] و [[True]] و [[True]] و [[2]] و [[True]] و [[True]]، وبعدين 5 و 8 و 12 كل واحد في سطر، و [[True]] و [[82]] و [[10]].

الحل في الـ solCode، والاتنين طلعوا [[True]] مع [[.JPG]] لأن [[-in]] و [[-match]] مش بيفرّقوا كابيتال وسمول. في الـ regex [[\.]] نقطة حقيقية و [[(jpe?g|png)]] يعني jpg أو jpeg أو png و [[$]] آخر النص. لو كتبت [[$ext -contains ".jpg"]] هتلاقيها شغالة صدفة (لأن النص عنصر واحد بيساوي)، بس دي مش وظيفتها، ومع [[".jpeg"]] مش هتلاقي jpg.`,
          solCode: R`$ext = ".JPG"
$ext -in ".jpg", ".jpeg", ".png"
$ext -match '^\.(jpe?g|png)$'`
        },
        {
          cmd: "if / switch",
          title: "الشروط",
          desc: R`[[if (شرط) { كود }]]: الشرط بين أقواس هلالية، والكود بين أقواس معقوفة، وبعده [[elseif (شرط تاني) { }]] و [[else { }]] اختياريين. والنص لوحده في سطر بيتطبع، فمش محتاج echo.

المقارنة بكلمات مش رموز: [[-eq]] يساوي، و [[-ne]] مش يساوي، و [[-gt]] أكبر، و [[-lt]] أصغر، و [[-like]] و [[-match]] للنصوص (كلهم في درس «عوامل المقارنة»). والربط: [[-and]] الاتنين صح، و [[-or]] واحد منهم، و [[-not]] (أو [[!]]) العكس. ولو الشرط أمر، حطه في أقواس جوه الأقواس: [[if ((Test-Path .env) -and ...)]]. أشهر غلطة: [[if ($x > 5)]] مش بيقارن، [[>]] بيكتب 5 في ملف اسمه 5 (جرّبها في «جرّب»)، و [[==]] بيطلع error.

[[switch ($value) { ... }]] أنضف من if كتير ورا بعض: كل سطر جواه قيمة وبعدها الكود بتاعها، و [[default]] لأي حاجة تانية. و [[$args[0]]] أول argument اتبعت للسكربت لو مفيهوش param (الطريقة الأحسن في درس «param()»).`,
          example: R`$port = 3000
if ($port -eq 3000) {
    "Default port"
} elseif ($port -lt 1024) {
    "Needs admin"
} else {
    "Custom port"
}

if ((Test-Path .env) -and -not (Test-Path .env.example)) {
    "Missing example file"
}

switch ($args[0]) {
    "start" { "Starting..." }
    "stop"  { "Stopping..." }
    default { "Usage: script.ps1 start|stop" }
}`,
          try: R`جرب [[if (5 > 3) { "yes" }]] وشوف الملف اللي اتعمل اسمه 3.`,
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[$free = 15]]، وصنّف المساحة الفاضية بـ [[if]] و [[elseif]] و [[else]]: أقل من 10 [[critical]]، أقل من 20 [[low]]، غير كده [[ok]].`, done: R`15 بتطبع low، و 5 critical، و 50 ok، و 10 بالظبط low (لأن [[-lt]] «أصغر» بس مش «أصغر أو يساوي»).`, sol: R`~~~powershell
foreach ($free in 15, 5, 50, 10) {
    $r = if ($free -lt 10) { 'critical' } elseif ($free -lt 20) { 'low' } else { 'ok' }
    "$free $r"
}
~~~

~~~text الناتج (7.7 و 5.1)
15 low
5 critical
50 ok
10 low
~~~

**ليه 10 طلعت low:** [[-lt]] = «أصغر من» بس. 10 مش أصغر من 10، فالشرط الأول فشل، و 10 أصغر من 20 فطلعت low. لو عايز 10 تبقى critical: [[-le 10]] («أصغر أو يساوي»).

**الترتيب مهم:** [[if]] بيقف عند أول شرط صح. لو كتبت [[-lt 20]] الأول، الـ 5 كانت هتطلع low، لأن 5 أصغر من 20 برضه.

**[[$r = if ...]]:** [[if]] في PowerShell بيرجّع قيمة، فتخزّنها مرة واحدة بدل ما تكتب [[$r = ...]] في كل فرع.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[switch -Wildcard]] على أسامي ملفات: [[switch -Wildcard (Get-ChildItem -Name) { '*.log' { "$_ log" } '*.ps1' { "$_ script" } default { "$_ other" } }]].`, done: R`كل ملف في الفولدر ليه سطر واحد بنوعه، لأن [[switch]] على لستة بيلف على كل عنصر لوحده و [[$_]] هو العنصر الحالي.`, sol: R`~~~powershell
switch -Wildcard (Get-ChildItem -Name) {
    '*.log' { "$_ log" }
    '*.ps1' { "$_ script" }
    default { "$_ other" }
}
~~~

~~~text الناتج (فولدر فيه b.ps1 و c.ps1 و run.ps1 و x.txt و y.txt و z.log؛ 7.7 و 5.1)
b.ps1 script
c.ps1 script
run.ps1 script
x.txt other
y.txt other
z.log log
~~~

**ليه سطر لكل ملف:** [[Get-ChildItem -Name]] بيرجّع لستة أسامي، و [[switch]] على لستة بيلف عليها عنصر عنصر (زي [[foreach]] جواه [[if]])، و [[$_]] هو العنصر الحالي.

**[[-Wildcard]]:** الحالات بتتقارن بـ [[-like]] بدل [[-eq]]، فـ [['*.log']] نجمة حقيقية. من غيرها كانت هتدوّر على ملف اسمه حرفيًا [[*.log]].

**[[default]]:** لو مفيش حالة طابقت. وكالعادة مش بيفرّق كابيتال، فـ [[APP.LOG]] هتطلع log.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** اعدّ مستويات لوج: ملف فيه سطور INFO و WARN و ERROR، و [[$cnt = @{}; switch -Regex -File .\log.txt { '\b(INFO|WARN|ERROR)\b' { $cnt[$Matches[1] ]++ } }]]. وبعدين جرّب [[switch (5) { 5 { 'first' } 5 { 'second' } }]] ونفسها بـ [[break]] بعد first.`, done: R`العدد لكل مستوى زي [[(Select-String -Path .\log.txt -Pattern '\bERROR\b').Count]] بالظبط. والتجربة التانية بتطبع first و second الاتنين: [[switch]] بيكمّل على كل الحالات اللي بتطابق، ومع [[break]] بيطبع first بس.`, sol: R`~~~powershell
$cnt = @{}
switch -Regex -File .\log.txt { '\b(INFO|WARN|ERROR)\b' { $cnt[$Matches[1]]++ } }
$cnt.GetEnumerator() | Sort-Object Name | ForEach-Object { '{0} {1}' -f $_.Name, $_.Value }
(Select-String -Path .\log.txt -Pattern '\bERROR\b').Count
(Select-String -Path .\log.txt -Pattern '\bINFO\b').Count
~~~

~~~text log.txt
2026-01-01 INFO start
2026-01-01 WARN disk 80%
2026-01-01 ERROR db down
stack trace line
2026-01-01 INFO ok
2026-01-01 ERROR db down
INFORMATION is not a level
~~~

~~~text الناتج (7.7 و 5.1)
ERROR 2
INFO 2
WARN 1
2
2
~~~

**[[\b]]:** «حدود كلمة»، فـ [[INFORMATION]] متتعدّش INFO. من غيرها INFO كان هيبقى 3 والأرقام متطابقش [[Select-String]].

**[[-File]]:** [[switch]] بيقرا الملف سطر سطر بنفسه (من غير [[Get-Content]])، والسطر اللي مطابقش ([[stack trace line]]) بيتعدّى.

**الجزء التاني:**

~~~powershell
switch (5) { 5 { 'first' } 5 { 'second' } }
switch (5) { 5 { 'first'; break } 5 { 'second' } }
~~~

~~~text الناتج
first
second
first
~~~

[[switch]] في PowerShell بيجرّب **كل** الحالات ويشغّل كل اللي طابق (مش زي C اللي بيقف عند أول واحدة). [[break]] بيوقفه بعد الحالة دي. ولو بتلف على لستة، [[break]] بيوقف اللف كله؛ لو عايز تروح للعنصر الجاي بس استخدم [[continue]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** فيهم غلطتين مشهورتين: [[$n = 3; if ($n > 10) { 'big' } else { 'small' }]] و [[$x = 0; if ($x = 5) { "x is $x" }]]. شغّلهم في فولدر تجربة، واعرف كل واحد عمل إيه بالظبط.`, done: R`الأول طبع [[small]] وعمل ملف اسمه [[10]] (الـ [[>]] تحويل لملف)، والتاني دخل الـ if وطبع [[x is 5]] لأن [[=]] تخزين مش مقارنة. والتصليح [[-gt]] و [[-eq]]، وامسح ملف [[10]].`, sol: R`~~~powershell
$n = 3; if ($n > 10) { 'big' } else { 'small' }
Get-ChildItem -Name
Get-Content .\10
$x = 0; if ($x = 5) { "x is $x" }
~~~

~~~text الناتج (فولدر تجربة فاضي؛ 7.7 و 5.1)
small
10
3
x is 5
~~~

**الغلطة الأولى:** [[>]] في PowerShell **تحويل لملف** مش «أكبر من». [[($n > 10)]] كتب قيمة [[$n]] (3) في ملف اسمه [[10]]، والتعبير نفسه مرجّعش حاجة (فاضي = False)، فطلع small. يعني غلطة صامتة وملف زيادة. التصليح [[$n -gt 10]]، وامسح الملف: [[Remove-Item .\10]].

**الغلطة التانية:** [[=]] تخزين. [[($x = 5)]] حط 5 في [[$x]] ورجّع 5، و 5 ≠ 0 = True، فدخل الـ if دايمًا وكمان غيّر [[$x]]. التصليح [[$x -eq 5]].

**عادة بتحميك:** VS Code مع إضافة PowerShell بيحط خط أصفر تحت [[=]] جوه [[if]] ويقول (PSPossibleIncorrectUsageOfAssignmentOperator).` },
            { lvl: 'تطبيق', t: R`**refactor:** [[if ($ext -eq '.jpg' -or $ext -eq '.png') { 'image' } elseif ($ext -eq '.mp4') { 'video' } else { 'other' }]]. اكتبه بـ [[switch]] من غير ما الناتج يتغيّر، واختبر الاتنين على [[.jpg]] و [[.PNG]] و [[.mp4]] و [[.txt]].`, done: R`نسخة [[switch ($ext) { { $_ -in '.jpg', '.png' } { 'image' } '.mp4' { 'video' } default { 'other' } }]] بتطلّع نفس الأربع نواتج ([[image]] و [[image]] و [[video]] و [[other]])، و [[.PNG]] الكابيتال طلع image في الاتنين لأن المقارنة مش بتفرّق في الحروف.`, sol: R`~~~powershell
foreach ($ext in '.jpg', '.PNG', '.mp4', '.txt') {
    $a = if ($ext -eq '.jpg' -or $ext -eq '.png') { 'image' } elseif ($ext -eq '.mp4') { 'video' } else { 'other' }
    $b = switch ($ext) { { $_ -in '.jpg', '.png' } { 'image' } '.mp4' { 'video' } default { 'other' } }
    "$ext $a $b"
}
~~~

~~~text الناتج (7.7 و 5.1)
.jpg image image
.PNG image image
.mp4 video video
.txt other other
~~~

**النسختين بيطلّعوا نفس الحاجة** (العمود التاني والتالت)، والـ [[.PNG]] الكابيتال طلعت image في الاتنين لأن [[-eq]] و [[-in]] و حالات [[switch]] مش بيفرّقوا.

**[[{ $_ -in '.jpg', '.png' }]] كحالة:** لو الحالة script block، [[switch]] بيشغّله ويعتبرها مطابقة لو رجّع True. كده تقدر تحط أي شرط (لستة، رينج أرقام [[{ $_ -gt 100 }]]...).

**ليه [[switch]] أحسن هنا:** إضافة امتداد جديد = كلمة في اللستة أو سطر حالة، بدل [[-or $ext -eq ...]] بيطول. وكل نوع في سطر فبتقراه كجدول.` },
          ],
          flag: "script",
          deep: {
            why: R`السكربت محتاج ياخد قرارات: الملف موجود؟ الأمر نجح؟ المستخدم كتب start ولا stop؟ وهنا أكتر مكان بيقع فيه اللي جاي من لغة تانية، لأن المقارنة بكلمات زي [[-eq]] مش رموز.`,
            how: R`[[if (condition) { } elseif { } else { }]]. الأقواس الهلالية [[()]] مهمة حوالين الشرط.

عوامل المقارنة: [[-eq]] يساوي، [[-ne]] مش يساوي، [[-gt]] أكبر، [[-lt]] أصغر، [[-ge]] أكبر أو يساوي، [[-le]] أصغر أو يساوي، [[-like "*.txt"]] wildcard، [[-match "regex"]] regex، [[-contains]] تحقق من وجود في array.

وللنصوص: [[-ceq]] case-sensitive. والنفي بـ [[-not]] أو [[!]].

[[switch]] أنضف لما عندك كذا احتمال: بيقارن على [[$_]] وبيسمح بـ wildcards وregex.`,
            when: "أي logic في السكربت. التحقق من وجود ملف. المقارنة بين قيمتين.",
            mistakes: "استخدام [[==]] بدل [[-eq]] أو [[>]] بدل [[-gt]]. مش شغالة في PowerShell."
          },
          teach: R`## الفكرة: السكربت بيختار يعمل إيه

المثال ٣ حتت: [[if]] بـ ٣ احتمالات، و [[if]] بشرطين، و [[switch]] على كلمة اتبعتت للسكربت. اتحفظ [[script.ps1]] واتشغّل في PowerShell 7.6 و 5.1 بكذا شكل، ونفس الناتج في الاتنين.

---

## ١. [[if]] و [[elseif]] و [[else]]

~~~powershell
$port = 3000
if ($port -eq 3000) {
    "Default port"
} elseif ($port -lt 1024) {
    "Needs admin"
} else {
    "Custom port"
}
~~~

~~~text الناتج
Default port
~~~

### الشكل

~~~text
if (الشرط) { الكود لو صح }
elseif (شرط تاني) { الكود لو الأول غلط والتاني صح }
else { الكود لو ولا واحد صح }
~~~

- **الأقواس الهلالية** [[( )]] حوالين الشرط، و **المعقوفة** [[{ }]] حوالين الكود.
- [[$port -eq 3000]]: [[-eq]] يساوي (مش [[==]]). صح، فطبع [[Default port]] ومبصّش على الباقي.
- [[elseif]] و [[else]] اختياريين، وتقدر تحط [[elseif]] كتير.
- [["Default port"]] نص لوحده في سطر، فبيتطبع.

جربت [[$port = 80]]: الأول غلط، والتاني ([[80 -lt 1024]]، [[-lt]] أصغر من) صح، فطبع [[Needs admin]]. ليه 1024؟ لأن البورتات تحت 1024 كانت محجوزة للأدمن تاريخيًا.

---

## ٢. شرطين مع بعض

~~~powershell
if ((Test-Path .env) -and -not (Test-Path .env.example)) {
    "Missing example file"
}
~~~

نفكّه من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[Test-Path .env]] | الملف .env موجود؟ True أو False |
| [[( ... )]] حواليه | نفّذ الأمر الأول وخد ناتجه. من غيرها PowerShell هيفتكر [[-and]] parameter لـ Test-Path |
| [[-not ( ... )]] | اعكس: موجود يبقى False |
| [[-and]] | الاتنين لازم يبقوا صح |
| الأقواس اللي برة | أقواس الـ if نفسها |

يعني «فيه .env ومفيش .env.example». في فولدر فاضي مطبعش حاجة، ولما عملت ملف .env بس طبع [[Missing example file]]. وفيه [[-or]] واحد منهم كفاية، و [[!]] اختصار [[-not]].

---

## ٣. [[switch]]

~~~powershell
switch ($args[0]) {
    "start" { "Starting..." }
    "stop"  { "Stopping..." }
    default { "Usage: script.ps1 start|stop" }
}
~~~

- [[$args]] array فيها الكلام اللي اتكتب بعد اسم السكربت (لو السكربت مفيهوش [[param()]])، و [[$args[0]]] أول كلمة.
- [[switch (القيمة) { }]] بيقارنها بكل سطر جوه بالترتيب. السطر شكله: القيمة، وبعدها الكود بين [[{ }]].
- [[default]] لو ولا واحدة طابقت.

جربته بالأشكال دي:

~~~text الناتج
.\script.ps1          →  Default port
                          Usage: script.ps1 start|stop
.\script.ps1 start    →  Default port
                          Starting...
.\script.ps1 STOP     →  Default port
                          Stopping...
~~~

[[Default port]] بتطلع كل مرة لأنها من الحتة الأولى. و [[STOP]] كابيتال اشتغلت، لأن [[switch]] زي [[-eq]] مش بيفرّق كابيتال وسمول. ومن غير argument، [[$args[0]]] بيبقى [[$null]] فراح لـ [[default]]. والـ [[|]] جوه النص [["start|stop"]] مجرد حرف، مش pipe، لأنه جوه علامات تنصيص.

و [[switch -Wildcard]] بيخليه يقارن بـ [[*]]: جربت [[switch -Wildcard ("app.log") { "*.log" { "log file" } }]] فطبع [[log file]].

---

## ٤. الغلطة اللي في الـ try: [[if (5 > 3)]]

~~~powershell
if (5 > 3) { "yes" }
~~~

مطبعش حاجة، وظهر ملف جديد اسمه [[3]]، جواه [[5]]. [[>]] مش «أكبر من»، دي redirect: «اكتب 5 في ملف اسمه 3». والكتابة ملهاش output، فالشرط اتحسب False. حجم الملف 3 bytes في 7 و 8 في 5.1 (لأن 5.1 بيكتب UTF-16). امسحه بـ [[Remove-Item 3]].

و [[==]] بيطلع error صريح، وده أحسن:

~~~text الناتج من if (5 == 3) في 7
ParserError:
     | The assignment expression is not valid. ...
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| شرط | [[if ($x -eq 1) { } elseif (...) { } else { }]] |
| شرطين | [[-and]] و [[-or]] و [[-not]] |
| أمر جوه شرط | في أقواس: [[(Test-Path .env)]] |
| قيمة واحدة واحتمالات كتير | [[switch ($x) { "a" { } default { } }]] |
| أكبر من | [[-gt]]، مش [[>]] (دي بتعمل ملف) |`,
          lines: [
            R`بيحط 3000 في [[$port]] عشان الشروط اللي تحت يبقى عندها قيمة تختبرها. غيّر الرقم وشغّل تاني وشوف الفرع اللي بيتنفذ بيتغيّر.`,
            R`بيسأل «[[$port]] يساوي 3000؟». المقارنة بـ [[-eq]] مش [[==]]، والشرط بين أقواس هلالية والكود اللي يتنفذ لو صح بين معقوفة. لو صح بيتنفذ ده ويتخطى الباقي.`,
            R`نص لوحده في سطر بيتطبع، فمش محتاج [[echo]] أو [[Write-Host]]. ده الكود اللي بيتنفذ لو الشرط الأول صح.`,
            R`[[elseif]] بيتسأل بس لو الشرط اللي قبله طلع غلط: «طب البورت أقل من 1024؟» ([[-lt]] أصغر من). البورتات دي محجوزة للسيستم وغالبًا محتاجة صلاحيات أدمن.`,
            R`النص اللي بيتطبع لو البورت أقل من 1024.`,
            R`[[else]] من غير شرط: بيتنفذ لو كل الشروط اللي فوقه طلعت غلط، فهو «أي حالة تانية».`,
            R`النص اللي بيتطبع لو البورت مش 3000 ومش أقل من 1024.`,
            R`بيقفل كتلة [[else]]، وبكده الـ [[if]] كلها خلصت.`,
            R`شرطين لازم الاتنين يبقوا صح ([[-and]]): ملف [[.env]] موجود، و [[.env.example]] مش موجود ([[-not]] بيعكس True لـ False). كل أمر جوه أقواس لوحده عشان يتنفذ الأول ويرجّع True أو False قبل ما [[-and]] تشتغل.`,
            R`الرسالة اللي بتطلع لو عندك [[.env]] ومفيش نسخة مثال منه للناس اللي هتشتغل معاك.`,
            R`بيقفل الـ [[if]] التانية.`,
            R`[[switch]] بيقارن قيمة واحدة بكذا احتمال. هنا القيمة [[$args[0]]]: أول كلمة اتكتبت بعد اسم السكربت (لو السكربت مفيهوش [[param()]]). المقارنة مش بتفرّق كابيتال وسمول.`,
            R`لو القيمة start، بيطبع Starting.... كل سطر: القيمة وبعدها كودها بين معقوفة.`,
            R`لو القيمة stop، بيطبع Stopping.... خلي بالك إن [[switch]] بيكمّل يقارن بعد أول تطابق، فلو قيمتين اتطابقوا الاتنين هيتنفذوا؛ حط [[break]] جوه الكود لو عايز يقف.`,
            R`[[default]] بيتنفذ لو مفيش ولا قيمة اتطابقت، بما فيهم لو السكربت اتشغّل من غير argument خالص. هنا بيطبع طريقة الاستخدام الصح.`,
            R`بيقفل الـ [[switch]].`
          ],
          sol: R`[[if (5 > 3) { "yes" }]] مطبعش [[yes]]، ولو عملت [[Get-ChildItem]] هتلاقي ملف جديد اسمه [[3]]، وجواه [[5]]. جربتها بالظبط كده في 7.6 و 5.1. [[>]] في PowerShell redirect زي bash، فالشرط بقى «اكتب 5 في ملف اسمه 3»، والشرط نفسه ملوش output فاتحسب False. (حجم الملف 3 bytes في 7، و 8 في 5.1، لأن [[>]] في 5.1 بيكتب UTF-16.)

الصح [[if (5 -gt 3) { "yes" }]] وده طبع [[yes]]. امسح الملف بـ [[Remove-Item 3]]. ولو جربت [[==]] بيطلع ParserError: [[The assignment expression is not valid]]. والغلطة دي مبتطلعش أي error، عشان كده خطيرة في السكربتات: الشرط دايمًا False وملفات بأرقام بتظهر في الفولدر.`
        },
        {
          cmd: "foreach / for / while",
          title: "اللوب",
          desc: R`اللوب بيكرر كود. PowerShell فيه ٣ أنواع، وكل واحد ليه استخدام:

[[foreach ($f in $list) { }]] بيلف على كل عنصر في لستة، و [[$f]] اسم انت بتختاره للعنصر الحالي. ده الأكتر استخدامًا، وبيلف على أي حاجة: ملفات أو أرقام أو أسطر. و [[for ($i = 1; $i -le 3; $i++) { }]] لوب بعدّاد بنفس شكل JavaScript و C: البداية، والشرط ([[-le]] يعني أصغر من أو يساوي)، والزيادة ([[$i++]] زوّد واحد). و [[while (شرط) { }]] بيفضل يلف طول ما الشرط صح، فلازم حاجة جوه تغيّره وإلا هيلف للأبد.

في الآخر [[1..5 | ForEach-Object { $_ * 2 }]] نفس فكرة التكرار بس جوه pipeline. و [[break]] يخرج من اللوب، و [[continue]] يعدّي للّفة اللي بعدها. وخلي بالك: [[foreach]] كلمة اللوب و [[ForEach-Object]] أمر الـ pipe حاجتين مختلفين، حتى لو [[foreach]] كمان اختصار ليه بعد [[|]].`,
          example: R`foreach ($f in Get-ChildItem *.log) {
    "$($f.Name): $($f.Length) bytes"
}

for ($i = 1; $i -le 3; $i++) {
    "Try $i"
}

$n = 0
while ($n -lt 3) {
    $n++
}

1..5 | ForEach-Object { $_ * 2 }`,
          try: "اعمل 5 فولدرات day1 لـ day5 بلوب.",
          practice: [
            { lvl: 'سريع', t: R`**أشكال:** بـ [[for]] جوه [[for]] اطبع جدول ضرب من ١ لـ ٥، كل خانة ٣ حروف ([[{0,3}]] مع [[-f]]) وكل صف في سطر.`, done: R`٥ سطور والأعمدة على خط واحد، وآخر سطر [[  5 10 15 20 25]]. ولو غيّرت ٥ لـ ٩ الجدول بيكبر من غير ما يتلخبط لحد ما رقم يعدّي ٣ خانات.`, sol: R`~~~powershell
for ($i = 1; $i -le 5; $i++) {
    $row = ''
    for ($j = 1; $j -le 5; $j++) { $row += '{0,3}' -f ($i * $j) }
    $row
}
~~~

~~~text الناتج (7.7 و 5.1)
  1  2  3  4  5
  2  4  6  8 10
  3  6  9 12 15
  4  8 12 16 20
  5 10 15 20 25
~~~

**كل حتة:**
- **[[for (بداية; شرط; خطوة)]]:** [[$i = 1]] مرة واحدة، و [[$i -le 5]] قبل كل لفة، و [[$i++]] بعد كل لفة.
- **اللوب الداخلي** بيلف ٥ مرات لكل صف، فيكوّن السطر في [[$row]].
- **[['{0,3}']]:** كل رقم في ٣ خانات محاذي يمين، فـ [[  5]] و [[ 10]] نفس العرض والأعمدة مستقيمة.
- **[[$row]] لوحده في سطر:** بيطلّع الصف كـ output بعد ما يكمل.

لو غيّرت ٥ لـ ٩ الجدول بيكبر عادي (أكبر رقم 81 = خانتين). من ٣٢ وطالع (32×32 = 1024) الأرقام هتعدّي ٣ خانات وتلزق في بعض، فكبّر لـ [[{0,5}]].` },
            { lvl: 'تطبيق', t: R`**محاكاة:** استنى ملف يظهر بـ [[while]]: لوب بيسأل [[Test-Path .\ready.txt]] كل ثانية بحد أقصى ١٠ مرات، ويطبع [[waiting 1]] و [[waiting 2]]... واعمل الملف من نافذة تانية وهو بيستنى.`, done: R`لما تعمل الملف اللوب بيقف في اللفة اللي بعدها ويطبع [[ready]]. ولو معملتوش بيقف بعد ١٠ محاولات ويطبع [[timeout]]، يعني مستحيل يلف للأبد.`, sol: R`~~~powershell
$found = $false
for ($k = 1; $k -le 10; $k++) {
    if (Test-Path .\ready.txt) { 'ready'; $found = $true; break }
    "waiting $k"
    Start-Sleep -Seconds 1
}
if (-not $found) { 'timeout' }
~~~

~~~text الناتج (الملف اتعمل بعد حوالي ٣ ثواني؛ 7.7 و 5.1)
waiting 1
waiting 2
waiting 3
waiting 4
ready
~~~

~~~text الناتج (من غير ما الملف يتعمل، بحد ٣ محاولات للتجربة)
waiting 1
waiting 2
waiting 3
timeout
~~~

**إزاي اتجرّب «من نافذة تانية»:** بدل نافذة بإيدي، [[Start-Job]] شغّل في الخلفية [[Start-Sleep 3; Set-Content ready.txt x]]. اللوب لاحظه في اللفة الخامسة (بداية الـ job نفسها بتاخد ثانية تقريبًا).

**ليه [[for]] مش [[while ($true)]]:** الحد الأقصى (١٠) جزء من اللوب نفسه، فمستحيل يلف للأبد لو الملف عمره ما ظهر. و [[$found]] بيفرّق في الآخر بين «لقاه» و «خلص المحاولات».

**الغلطة الشائعة:** [[Start-Sleep]] قبل [[Test-Path]]: كده لو الملف موجود من الأول هتستنى ثانية على الفاضي.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** اقرا [[tasks.txt]] سطر سطر بـ [[foreach]]: اللي بيبدأ بـ [[#]] اتخطاه بـ [[continue]]، ولما توصل لسطر [[END]] اقف بـ [[break]]. وبعدين لوبين جوه بعض واخرج من الاتنين مرة واحدة بـ label: [[:outer foreach ($i in 1..3) { foreach ($j in 1..3) { if ($j -eq 2) { break outer }; "$i-$j" } }]].`, done: R`مفيش ولا سطر تعليق اتطبع، ولا أي سطر بعد END. و [[break outer]] بيطبع [[1-1]] بس ويوقف اللوب الخارجي كمان، بينما [[break]] من غير label كان هيخرج من الداخلي بس ويطبع [[1-1]] و [[2-1]] و [[3-1]].`, sol: R`~~~powershell
foreach ($line in Get-Content tasks.txt) {
    if ($line.StartsWith('#')) { continue }
    if ($line -eq 'END') { break }
    $line
}
~~~

~~~text tasks.txt
# todo list
buy milk
# comment
call ali
END
after end
~~~

~~~text الناتج (7.7 و 5.1)
buy milk
call ali
~~~

**[[continue]]:** «سيب اللفة دي وروح للي بعدها»، فسطور [[#]] اتعدّت. **[[break]]:** «اقف اللوب خالص»، فـ [[after end]] متقريش.

**الـ label:**

~~~powershell
:outer foreach ($i in 1..3) { foreach ($j in 1..3) { if ($j -eq 2) { break outer }; "$i-$j" } }
foreach ($i in 1..3) { foreach ($j in 1..3) { if ($j -eq 2) { break }; "$i-$j" } }
~~~

~~~text الناتج
1-1
1-1
2-1
3-1
~~~

[[break]] لوحده بيخرج من **أقرب** لوب بس (الداخلي)، فالخارجي كمّل لـ 2 و 3. [[:outer]] اسم للوب الخارجي، و [[break outer]] بيخرج منه هو مباشرة، فطبع [[1-1]] بس. مفيد لما بتدوّر في جدول ولقيت اللي عايزه.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ملف فيه سطرين: [["start"]] وتحته [[foreach ($f in Get-ChildItem) { $f.Name } | Sort-Object]]. لما تشغّله، [["start"]] هيتطبع ولا لأ؟ وإيه أول كلمة في الرسالة؟ اكتب توقعك وشغّله في 7 و 5.1.`, done: R`توقعت إن مفيش حاجة هتتطبع خالص (ParserError قبل التنفيذ)، والرسالة فيها [[An empty pipe element is not allowed]] في النسختين، وفي 7 بتبدأ بـ [[ParserError:]].`, sol: R`~~~powershell l3.ps1
"start"
foreach ($f in Get-ChildItem) { $f.Name } | Sort-Object
~~~

~~~text الناتج (pwsh 7.7)
ParserError: C:\Users\student\lab\l3.ps1:2
Line |
   2 |  foreach ($f in Get-ChildItem) { $f.Name } | Sort-Object
     |                                            ~
     | An empty pipe element is not allowed.
~~~

~~~text الناتج (powershell 5.1)
At C:\Users\student\lab\l3.ps1:2 char:43
+ foreach ($f in Get-ChildItem) { $f.Name } | Sort-Object
+                                           ~
An empty pipe element is not allowed.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : EmptyPipeElement
~~~

**[["start"]] متطبعش** في الاتنين. PowerShell بيقرا الملف **كله** ويفهمه الأول (parsing)، ولو فيه غلطة في القواعد مبيشغّلش ولا سطر، حتى اللي قبلها.

**ليه الغلطة:** [[foreach (...) { }]] كلمة من اللغة (statement) مش أمر، فمبيطلّعش حاجة في الـ pipeline، و [[|]] بعده لاقى «فاضي» على الشمال. التمرين الجاي فيه الـ ٣ تصليحات.

**الفرق بين النسختين:** 7 بيبدأ بـ [[ParserError:]] ويرسم سهم تحت المكان، و 5.1 بيقول [[At ... char:43]] (رقم الحرف) والنوع في [[CategoryInfo]] تحت.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صلّح السكربت ده بالـ ٣ طرق ([[$( )]] و [[& { }]] ومتغير): [[foreach ($p in Get-Process) { "$($p.Name) $([int]($p.WS/1MB))" } | Select-Object -First 5]]. وبعدين اكتبه بـ [[ForEach-Object]].`, done: R`الأربع نسخ بيطبعوا ٥ سطور بالشكل [[name 123]] من غير أخطاء في 7 و 5.1.`, sol: R`~~~powershell
# ١: $( ) بيجمع الناتج كله الأول
$(foreach ($p in Get-Process) { "$($p.Name) $([int]($p.WS/1MB))" }) | Select-Object -First 5
# ٢: & { } بيشغّل block والناتج بيطلع للـ pipeline وهو بيتعمل
& { foreach ($p in Get-Process) { "$($p.Name) $([int]($p.WS/1MB))" } } | Select-Object -First 5
# ٣: متغير
$lines = foreach ($p in Get-Process) { "$($p.Name) $([int]($p.WS/1MB))" }
$lines | Select-Object -First 5
# ٤: ForEach-Object (cmdlet، فبيتحط في الـ pipeline عادي)
Get-Process | ForEach-Object { "$($_.Name) $([int]($_.WS/1MB))" } | Select-Object -First 5
~~~

~~~text الناتج (كل نسخة طلّعت ٥ سطور بالشكل ده، 7.7 و 5.1؛ الأسامي والأرقام حسب الجهاز)
pwsh 189
~~~

**ليه التلاتة الأولى بتشتغل:** الغلطة كانت إن [[foreach]] statement ملوش output في الـ pipeline. [[$( )]] و [[& { }]] بيحطوه جوه حاجة ليها output، والمتغير بيخزّنه وبعدين تبعته. و [[ForEach-Object]] أمر أصلًا، و [[$_]] فيه بدل [[$p]].

**[[$([int]($p.WS/1MB))]]:** [[WS]] الذاكرة بالبايت، ÷ [[1MB]] = ميجا بكسور، و [[[int]]] بيقرّب. و [[$( )]] لازم عشان جوه النص.

**الفرق بينهم في السرعة:** التمرين الجاي بيقيسه. باختصار: [[$( )]] والمتغير بيستنوا اللوب كله، و [[& { }]] و [[ForEach-Object]] بيبعتوا أول بأول.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** كرر قياس الدرس على [[1..2000000]] بـ [[Measure-Command]] للحلول التلاتة مع [[Select-Object -First 1]]، وبعدين غيّرها لـ [[-Last 1]] وقيس تاني. مين كسب المرة دي، وليه؟`, done: R`مع [[-First 1]] [[$( )]] أبطأ بمئات المرات. ومع [[-Last 1]] الميزة اختفت لأن الكل لازم يتلف: [[$( )]] و [[& { }]] قريبين، و [[ForEach-Object]] بقى الأبطأ (في المعمل ٢.٦ و ١.٩ و ٥ ثواني في 7.7، و ٦.١ و ٤.٦ و ١٥ في 5.1) لأن الـ script block بتاعه بيتنادى مرة لكل عنصر. وكتبت السبب في جملتين.`, sol: R`~~~powershell
$N = 2000000
(Measure-Command { $(foreach ($i in 1..$N) { $i }) | Select-Object -First 1 }).TotalSeconds
(Measure-Command { & { foreach ($i in 1..$N) { $i } } | Select-Object -First 1 }).TotalSeconds
(Measure-Command { 1..$N | ForEach-Object { $_ } | Select-Object -First 1 }).TotalSeconds
# وبعدين نفس التلاتة بـ -Last 1
~~~

~~~text الناتج (ثواني)
                -First 1        -Last 1
              7.7    5.1      7.7    5.1
$( )          0.8    1.8      2.6    6.1
& { }         0.0    0.0      1.9    4.6
ForEach       0.0    0.0      5.0   15.1
~~~

**[[-First 1]]: [[$( )]] خسر.** [[$( )]] بيلف المليونين كلهم ويجمعهم في لستة **قبل** ما يبعت أي حاجة. أما [[& { }]] و [[ForEach-Object]] فبيبعتوا أول رقم على طول، و [[Select-Object -First 1]] بيقول «كفاية» ويوقف كل اللي قبله، فخلصوا في أقل من ٠.٠٥ ثانية.

**[[-Last 1]]: الميزة اختفت.** آخر عنصر لازم كل اللوب يخلص عشان يتعرف. هنا [[ForEach-Object]] بقى الأبطأ بفرق كبير، لأنه بينادي الـ script block بتاعه **مرة لكل عنصر** (مليونين نداء)، بينما [[foreach]] جوه [[$( )]] أو [[& { }]] لوب واحد في اللغة نفسها.

**الخلاصة في جملتين:** لو هتاخد أول كام نتيجة بس، خلّي الناتج يتدفق ([[& { }]] أو [[ForEach-Object]]). لو هتلف على الكل، [[foreach]] (في متغير أو [[& { }]]) أسرع بمراحل من [[ForEach-Object]]، خصوصًا في 5.1.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`pwsh`, run: R`try { [scriptblock]::Create('foreach ($n in 1..3) { $n } | Select-Object -First 1') | Out-Null } catch { $_.Exception.Message }
$(foreach ($n in 1..5) { $n * 10 }) | Select-Object -First 2
& { foreach ($n in 1..5) { $n * 10 } } | Select-Object -Last 1`, expect: [R`An empty pipe element is not allowed`, R`20`, R`50`] },
            { os: [R`windows`], sh: R`powershell`, run: R`try { [scriptblock]::Create('foreach ($n in 1..3) { $n } | Select-Object -First 1') | Out-Null } catch { $_.Exception.Message }
$(foreach ($n in 1..5) { $n * 10 }) | Select-Object -First 2`, expect: [R`An empty pipe element is not allowed`, R`20`] },
          ],
          flag: "script",
          deep: {
            why: R`أي أتمتة حقيقية معناها «اعمل نفس الحاجة لكل ملف أو كل سيرفر أو كل سطر». من غير لوب هتكتب نفس السطر مية مرة.`,
            how: R`[[foreach ($item in $collection) { }]] أوضح لوب. [[for ($i = 0; $i -lt 10; $i++) { }]] للعد. [[while ($condition) { }]] طول ما شرط صح.

وهنا مهم تعرف الفرق بين [[ForEach-Object]] في pipeline و[[foreach]] في السكربت: ForEach-Object pipeline بيبدأ يعالج بمجرد ما يجي أول element. foreach في السكربت بيجمع كل الـ collection أول. عشان كده لو بتتعامل مع output ضخم، ForEach-Object في pipeline أحسن للذاكرة.

[[break]] يخرج من اللوب. [[continue]] يعدّي للـ iteration الجاية.`,
            when: "تعمل حاجة على كل ملف أو كل عنصر.",
            mistakes: R`[[foreach]] مع pipeline بدل [[ForEach-Object]] فـ PowerShell يجمع كل الـ objects في الذاكرة الأول. وتكتب [[| Select-Object]] (أو أي pipe) بعد قفلة [[foreach (...) { }]] على طول، فيطلعلك [[An empty pipe element is not allowed]] والسكربت كله ميشتغلش لأنه ParserError: لفّه في [[$( )]] أو [[& { }]].`
          },
          teach: R`## الفكرة: نفس الكود، كذا مرة

المثال فيه ٤ طرق تكرر بيها كود، وكل واحدة ليها استخدام. اتشغّل كملف في PowerShell 7.6 و 5.1 في فولدر فيه ملفين لوج: [[app.log]] و [[error.log]]، ونفس الناتج في الاتنين.

---

## ١. [[foreach]]: لكل عنصر في لستة

~~~powershell
foreach ($f in Get-ChildItem *.log) {
    "$($f.Name): $($f.Length) bytes"
}
~~~

~~~text الناتج
app.log: 13 bytes
error.log: 122 bytes
~~~

### نفكّه

| الحتة | معناها |
|---|---|
| [[Get-ChildItem *.log]] | هات الملفات اللي آخرها .log. ده بيتنفذ الأول ويرجّع لستة |
| [[foreach ( ... in ... )]] | لف على اللستة دي |
| [[$f]] | اسم انت بتختاره للعنصر الحالي. أول لفة app.log، والتانية error.log |
| [[{ ... }]] | الكود اللي بيتكرر |
| [[$($f.Name)]] | اسم الملف، و [[$( )]] لازمة عشان النقطة جوه النص |
| [[$($f.Length)]] | الحجم بالـ byte |

ليه app.log حجمه 13 مع إن جواه [[hello world]] (11 حرف)؟ لأن آخر الملف فيه سطر جديد، وعلى ويندوز السطر الجديد حرفين (CR و LF)، فـ 11 + 2 = 13.

---

## ٢. [[for]]: عدّاد

~~~powershell
for ($i = 1; $i -le 3; $i++) {
    "Try $i"
}
~~~

~~~text الناتج
Try 1
Try 2
Try 3
~~~

جوه الأقواس ٣ حتت بينهم [[;]]، نفس شكل JavaScript و C:

| الحتة | امتى بتتنفذ | معناها |
|---|---|---|
| [[$i = 1]] | مرة واحدة في الأول | ابدأ من 1 |
| [[$i -le 3]] | قبل كل لفة | كمّل طول ما [[$i]] أصغر من أو يساوي 3 ([[-le]] = less or equal) |
| [[$i++]] | بعد كل لفة | زوّد 1 |

ولو كتبت [[-lt 3]] (أصغر من بس) هتلف مرتين بس.

---

## ٣. [[while]]: طول ما الشرط صح

~~~powershell
$n = 0
while ($n -lt 3) {
    $n++
}
~~~

السطور دي مبتطبعش حاجة، لأن [[$n++]] بيغيّر المتغير من غير output. بعد اللوب [[$n]] بقى 3 (جربت أطبعه). الترتيب:

~~~text اللفات
n = 0  →  0 -lt 3 صح  →  n بقى 1
n = 1  →  1 -lt 3 صح  →  n بقى 2
n = 2  →  2 -lt 3 صح  →  n بقى 3
n = 3  →  3 -lt 3 غلط →  خروج
~~~

لو نسيت [[$n++]]، الشرط هيفضل صح للأبد واللوب مش هيقف (Ctrl+C يوقفه).

---

## ٤. [[ForEach-Object]]: التكرار في pipeline

~~~powershell
1..5 | ForEach-Object { $_ * 2 }
~~~

~~~text الناتج
2
4
6
8
10
~~~

- [[1..5]]: الـ [[..]] بتعمل لستة أرقام من 1 لـ 5.
- [[|]] بيبعتهم واحد واحد للأمر اللي بعده.
- [[ForEach-Object { }]] بينفّذ الكود لكل رقم جاي.
- [[$_]] هو العنصر الحالي في الـ pipeline (زي [[$f]] في foreach بس اسمه ثابت).
- [[* 2]] ضرب.

---

## ٥. [[break]] و [[continue]]

جربت:

~~~powershell
foreach ($i in 1..10) { if ($i -eq 2) { continue }; if ($i -eq 4) { break }; $i }
~~~

~~~text الناتج
1
3
~~~

[[continue]] عند 2 عدّى اللفة دي، و [[break]] عند 4 خرج من اللوب خالص.

---

## ٦. الـ solCode: ٥ فولدرات

~~~powershell
foreach ($i in 1..5) {
    New-Item -ItemType Directory "day$i" -Force | Out-Null
}
Get-ChildItem -Directory day* | Select-Object Name
~~~

~~~text الناتج
Name
----
day1
day2
day3
day4
day5
~~~

- [["day$i"]] اسم الفولدر: day1 لحد day5.
- [[-Force]] متطلعش error لو موجود.
- [[| Out-Null]] بيرمي سطر الوصف اللي New-Item بيطبعه، عشان الشاشة متتملاش.
- [[Get-ChildItem -Directory day*]] فولدرات بس اسمها بيبدأ بـ day، و [[Select-Object Name]] عمود الاسم بس.

---

## ٧. فخ: [[foreach (...) { } | Select-Object]]

عايز آخر ٣ نتايج من لوب، فكتبت [[| Select-Object]] بعد قفلة الـ [[foreach]] (ده حصل فعلًا في سكربت بيلف على commits في git، درس «فولدر ZIP لريبو git» في تاب git). اتشغّل كملف [[t1.ps1]] فيه سطر واحد:

~~~powershell
foreach ($n in 1..5) { $n * 10 } | Select-Object -First 2
~~~

~~~text الناتج في PowerShell 7.6
ParserError: C:\lab\t1.ps1:1
Line |
   1 |  foreach ($n in 1..5) { $n * 10 } | Select-Object -First 2
     |                                   ~
     | An empty pipe element is not allowed.
~~~

~~~text الناتج في Windows PowerShell 5.1
At C:\lab\t1.ps1:1 char:34
+ foreach ($n in 1..5) { $n * 10 } | Select-Object -First 2
+                                  ~
An empty pipe element is not allowed.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : EmptyPipeElement
~~~

### نقرا الرسالة

- [[ParserError]]: الغلط في **قراية** الكود، قبل ما يتنفّذ أصلًا. فحتى لو قبل السطر ده سطر [["start"]]، مش هيتطبع: جرّبناها، والسكربت كله مااشتغلش.
- العلامة [[~]] تحت الـ [[|]]: هنا المشكلة.
- [[An empty pipe element is not allowed]]: «قبل الـ [[|]] مفيش حاجة تتبعت».

ليه؟ الـ [[foreach]] هنا **statement** (جملة تحكّم زي [[if]] و [[while]])، مش أمر بيطلّع output في pipeline. فالـ parser شايف قبل الـ [[|]] «فاضي». ده مختلف عن [[ForEach-Object]] (أو اختصاره [[foreach]] **بعد** [[|]]) اللي هو cmdlet.

> لو شغّلت نفس السطر جوه [[Invoke-Expression]] (أدوات كتير بتعمل كده من وراك)، الرسالة بتبدأ بـ [[Invoke-Expression:]] بدل [[ParserError:]]، ونفس المعنى.

### ٤ حلول، وكلها اتجرّبت في 7.6 و 5.1

~~~powershell
$(foreach ($n in 1..5) { $n * 10 }) | Select-Object -First 2
1..5 | ForEach-Object { $_ * 10 } | Select-Object -First 2
$r = foreach ($n in 1..5) { $n * 10 }; $r | Select-Object -Last 2
& { foreach ($n in 1..5) { $n * 10 } } | Select-Object -First 2
~~~

~~~text الناتج (بالترتيب)
10
20
10
20
40
50
10
20
~~~

| الحل | بيعمل إيه |
|---|---|
| [[$( ... )]] | subexpression: نفّذ اللي جوه، والناتج كله يبقى قيمة تتبعت للـ pipe |
| [[ForEach-Object]] | cmdlet من الأول، فهو جزء طبيعي من الـ pipeline |
| [[$r = foreach ...]] | خزّن الناتج في متغير، وبعدين ابعته. أوضح في سكربت طويل |
| [[& { ... }]] | script block وتشغّله بـ [[&]]: بيطلّع كل نتيجة أول ما تجهز |

### الفرق اللي بيبان مع الداتا الكبيرة

[[Select-Object -First 1]] بيقدر يوقّف اللي قبله أول ما ياخد العنصر الأول، بس لو اللي قبله بيطلّع واحد واحد. قسناها على ٢ مليون عنصر بـ [[Measure-Command]]:

| الحل | 7.6 | 5.1 |
|---|---|---|
| [[$( foreach ... )]] | ٩١٩ ms | ١٢٥٥ ms |
| [[& { foreach ... }]] | ١٠ ms | ٥ ms |
| [[ForEach-Object]] | ٤ ms | ٤ ms |

[[$( )]] بيلف المليونين كلهم الأول ويبني لستة، وبعدين [[Select-Object]] ياخد واحد. أما [[& { }]] و [[ForEach-Object]] فبيبعتوا أول واحد، و [[Select-Object]] يقفل الباقي. فلو اللوب طويل أو بيكلّم شبكة، اختار [[& { }]] أو [[ForEach-Object]].

---

## ٨. [[do { } while]] و [[do { } until]]: اللوب اللي بيلف مرة على الأقل

[[while]] بيسأل الأول، فلو الشرط غلط من البداية مبيلفّش خالص. [[do]] بيلف الأول وبعدين يسأل، فبيتنفّذ مرة على الأقل.

~~~powershell
$n = 10
while ($n -lt 3) { "while: $n"; $n++ }
do { "do-while: $n"; $n++ } while ($n -lt 3)
$try = 0
do { $try++; "محاولة $try" } until ($try -ge 3)
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
do-while: 10
محاولة 1
محاولة 2
محاولة 3
~~~

| اللوب | بيلف طول ما | لو الشرط غلط من الأول |
|---|---|---|
| [[while (شرط) { }]] | الشرط صح | مبيلفّش ولا مرة (سطر [[while]] مطبعش حاجة) |
| [[do { } while (شرط)]] | الشرط صح | بيلف مرة ([[do-while: 10]]) وبعدين يقف |
| [[do { } until (شرط)]] | الشرط **غلط**، ويقف أول ما يبقى صح | بيلف مرة برضه |

[[until]] مريحة لـ «حاول لحد ما تنجح»: [[do { ... } until ($ok -or $try -ge 3)]]. وخلي بالك إن [[until]] عكس [[while]]: نفس الشرط بيعمل عكس الحاجة.

---

## الخلاصة

| اللوب | امتى |
|---|---|
| [[foreach ($x in $list) { }]] | لكل عنصر في لستة (الأكتر استخدامًا) |
| [[for ($i = 1; $i -le 3; $i++) { }]] | عدّاد بعدد معروف |
| [[while (شرط) { }]] | لحد ما حاجة تتغيّر، وافتكر تغيّرها جوه |
| [[1..5 | ForEach-Object { $_ * 2 }]] | جوه pipeline، و [[$_]] العنصر الحالي |
| [[break]] و [[continue]] | اخرج، أو عدّي اللفة دي |
| [[$(foreach ...) \| Select-Object]] | الـ [[foreach]] statement مبيتعملوش pipe على طول: لفّه في [[$( )]] أو [[& { }]] أو استخدم [[ForEach-Object]] |`,
          lines: [
            R`[[foreach]] بيلف على كل ملف [[.log]] في الفولدر الحالي، وفي كل لفة الملف الحالي اسمه [[$f]]. [[Get-ChildItem]] بيرجّع objects، فـ [[$f]] object فيه Name و Length وغيرهم مش مجرد اسم. لو مفيش ولا ملف، الـ loop مش بيتنفذ خالص.`,
            R`بيطبع اسم الملف وحجمه بالبايت. [[$( )]] لازمة لأن [[$f.Name]] جوه نص من غيرها هيطبع مسار الملف وبعده «.Name» كلام.`,
            R`بيقفل الـ [[foreach]].`,
            R`[[for]] بعدّاد له ٣ أجزاء: البداية [[$i = 1]]، والشرط [[$i -le 3]] (أصغر من أو يساوي، يتسأل قبل كل لفة)، والتغيير [[$i++]] (يزوّد واحد بعد كل لفة). فبيلف ٣ مرات بـ 1 و 2 و 3.`,
            R`بيطبع «Try» ورقم اللفة الحالية، لأن [[$i]] بيتفك جوه الـ double quotes.`,
            R`بيقفل الـ [[for]].`,
            R`بيبدأ العدّاد [[$n]] من صفر قبل الـ [[while]]، لأن [[while]] مش بيعمل عدّاد لوحده زي [[for]].`,
            R`[[while]] بيلف طول ما الشرط صح: طول ما [[$n]] أقل من ٣. الشرط بيتسأل قبل كل لفة، فلو طلع غلط من الأول الـ loop مش بيتنفذ ولا مرة.`,
            R`بيزوّد [[$n]] واحد. لازم السطر ده، لأن من غيره الشرط هيفضل صح للأبد والـ loop مش هيقف (اقفله بـ Ctrl+C).`,
            R`بيقفل الـ [[while]].`,
            R`نفس التكرار بس في pipeline: [[1..5]] بيعمل الأرقام من 1 لـ 5، وكل رقم بيعدّي لـ [[ForEach-Object]] وجوه الكتلة اسمه [[$_]]، فبيطبع كل رقم مضروب في ٢ (2 و 4 و 6 و 8 و 10). استخدمه لما الداتا جاية من أمر تاني في pipeline.`
          ],
          sol: R`الحل في الـ solCode (أو [[1..5 | ForEach-Object { New-Item -ItemType Directory "day$_" }]] في سطر). جربته و [[Get-ChildItem -Directory day*]] طلع [[day1]] لـ [[day5]].

من غير [[-ItemType Directory]] هتلاقي 5 ملفات فاضية مش فولدرات. ولو كتبت [[for ($i = 1; $i -lt 5; $i++)]] هتعمل 4 بس، عشان كده [[-le]]. ولو شغلته مرتين New-Item هيطلع error إن الفولدر موجود، [[-Force]] أو [[mkdir]] بتعدّيها.`,
          solCode: R`foreach ($i in 1..5) {
    New-Item -ItemType Directory "day$i" -Force | Out-Null
}
Get-ChildItem -Directory day* | Select-Object Name`
        },
        {
          cmd: "function",
          title: "فانكشنز",
          desc: R`الفانكشن اسم لحتة كود بتناديها كذا مرة، زي أي أمر. بتتكتب [[function الاسم { الكود }]]، وتناديها باسمها ومعاها parameters زي أي cmdlet ([[Get-FolderSize -Path .\node_modules]]).

جوه [[param( )]] بتعرّف الـ parameters: [[[string]$Path]] يعني parameter اسمه Path ونوعه نص، و [[[Parameter(Mandatory)]]] فوقه يعني إجباري: لو مكتبتوش PowerShell هيسألك عليه بدل ما يكمّل بقيمة فاضية. وفي سطر الحساب [[[math]::Round(x, 2)]] بتقرّب لرقمين بعد العلامة.

أهم فرق عن أي لغة تانية: أي قيمة مش متخزنة في متغير ولا متبعتة لحاجة بتطلع «output» للفانكشن، فمش محتاج [[return]]. ده كويس بس بيعمل مفاجآت: أمر زي [[New-Item]] جوه الفانكشن بيطبع ناتجه وبيبقى جزء من اللي الفانكشن بترجعه، فحط بعده [[| Out-Null]]. وسمّي فانكشنزك Verb-Noun زي الأوامر الأصلية ([[Get-]] و [[Test-]] و [[New-]]). الـ parameters المتقدمة في درس «param()».`,
          example: R`function Get-FolderSize {
    param(
        [Parameter(Mandatory)]
        [string]$Path
    )
    $bytes = (Get-ChildItem $Path -Recurse -File | Measure-Object Length -Sum).Sum
    [math]::Round($bytes / 1MB, 2)
}

Get-FolderSize -Path .\node_modules`,
          try: "اعمل فانكشن Test-Tool بتاخد اسم برنامج وترجع True أو False حسب إنه متسطب.",
          practice: [
            { lvl: 'سريع', t: R`**ابني:** [[function Get-Greeting { param($Name = 'World') "Hello $Name" }]]، ونادي عليها من غير parameters ومرة بـ [[-Name Sara]].`, done: R`[[Hello World]] وبعدين [[Hello Sara]]، و [[(Get-Command Get-Greeting).CommandType]] بيطبع [[Function]].`, sol: R`~~~powershell
function Get-Greeting { param($Name = 'World') "Hello $Name" }
Get-Greeting
Get-Greeting -Name Sara
(Get-Command Get-Greeting).CommandType
~~~

~~~text الناتج (7.7 و 5.1)
Hello World
Hello Sara
Function
~~~

**كل حتة:**
- **[[param($Name = 'World')]]:** الـ parameter وقيمته لو محدش بعته.
- **[["Hello $Name"]] لوحده في سطر:** ده الـ output بتاع الفانكشن (مش محتاج [[return]] ولا [[Write-Host]]).
- **[[Get-Command]]:** بيقول الاسم ده إيه. [[Function]] = اتعرّف في الجلسة دي، و [[Cmdlet]] = جاي من موديول متكتب بـ C#، و [[Application]] = برنامج exe.

**الاسم [[Verb-Noun]]:** [[Get-]] من لستة [[Get-Verb]] الرسمية، فاللي بيقرا يعرف إن الفانكشن بتقرا بس ومبتغيّرش حاجة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** اكتب فانكشن [[New-Thing]] فيها [[New-Item -ItemType Directory .\nt -Force]] من غير [[Out-Null]] وآخر سطر فيها [[$true]]. خزّن ناتجها واعرف فيه كام حاجة: [[$r = New-Thing; @($r).Count]].`, done: R`العدد 2 مش 1: [[DirectoryInfo]] بتاع [[New-Item]] اللي سرّب و [[Boolean]] (اتجرّب في 7.7 و 5.1). وبعد [[| Out-Null]] العدد بقى 1 و [[$r]] بقى [[True]] بس.`, sol: R`~~~powershell
function New-Thing { New-Item -ItemType Directory .\nt -Force; $true }
$r = New-Thing; @($r).Count
$r | ForEach-Object { $_.GetType().Name }
~~~

~~~text الناتج (7.7 و 5.1)
2
DirectoryInfo
Boolean
~~~

~~~powershell
function New-Thing { New-Item -ItemType Directory .\nt -Force | Out-Null; $true }
$r = New-Thing; @($r).Count; $r
~~~

~~~text الناتج
1
True
~~~

**ليه 2:** في PowerShell **أي** قيمة مش متخزّنة ولا متحوّلة جوه الفانكشن بتبقى جزء من الـ output، مش بس آخر سطر. [[New-Item]] بيرجّع الفولدر اللي عمله (DirectoryInfo)، فالفانكشن رجّعت لستة فيها الفولدر و [[$true]].

**ليه ده بيبوّظ:** [[if (New-Thing)]] هيبقى True حتى لو الفانكشن رجّعت [[$false]]، لأن لستة فيها حاجتين = True. و [[$r -eq $true]] على لستة بيفلتر بدل ما يقارن.

**التصليح:** [[| Out-Null]] (أو [[$null = New-Item ...]] أو [[[void](...)]]) لأي أمر بيرجّع حاجة مش عايزها في الناتج. كل الطرق دي بترمي القيمة.` },
            { lvl: 'تحدي', t: R`**مسألة:** طوّر [[Get-FolderSize]] من مثال الدرس: [[$Path]] ياخد أكتر من مسار (اكتب نوعه [[string[] ]] بدل [[string]])، وترجّع لكل مسار [[[PSCustomObject]]] فيه Path و MB، ولو مسار مش موجود تطبع [[Write-Warning]] وتكمّل.`, done: R`[[Get-FolderSize -Path .\a, .\b, .\nosuch | Sort-Object MB -Descending]] بيطلّع سطرين متترتبين وتحذير أصفر لـ nosuch، و [[@(Get-FolderSize -Path .\a, .\nosuch).Count]] بيطلع 1 (التحذير مش جزء من الناتج). وخلي بالك: [[@( )]] لازمة هنا عشان في 5.1 [[.Count]] على object واحد من النوع ده بيرجّع فاضي، وفي 7.7 بيرجّع 1.`, sol: R`~~~powershell
function Get-FolderSize {
    param([Parameter(Mandatory)][string[]]$Path)
    foreach ($p in $Path) {
        if (-not (Test-Path $p -PathType Container)) { Write-Warning "مش لاقي '$p'، هكمّل"; continue }
        $sum = (Get-ChildItem $p -Recurse -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum
        [pscustomobject]@{ Path = $p; MB = [math]::Round($sum / 1MB, 2) }
    }
}
Get-FolderSize -Path .\fa, .\fb, .\nosuch | Sort-Object MB -Descending
@(Get-FolderSize -Path .\fa, .\nosuch 3>$null).Count
~~~

~~~text الناتج (fa فيه ملف 3 MB و fb فيه ملف 512 KB؛ 7.7)
WARNING: مش لاقي '.\nosuch'، هكمّل

Path   MB
----   --
.\fa 3.00
.\fb 0.50

1
~~~

في 5.1 نفس الناتج بس العمود مكتوب [[3]] و [[0.5]] (5.1 مبيوحّدش عدد الأرقام بعد العلامة في الجدول).

**كل حتة:**
- **النوع [[string[] ]]:** لستة نصوص، فـ [[.\fa, .\fb]] بيوصلوا كلستة، و [[foreach]] بيلف عليهم. ولو بعت مسار واحد بيبقى لستة فيها عنصر واحد.
- **[[Write-Warning]] + [[continue]]:** التحذير بيروح لـ stream رقم 3 (مش الـ output)، و [[continue]] بيكمّل على المسار اللي بعده بدل ما يوقف.
- **[[[pscustomobject]]]:** ناتج حقيقي ينفع يترتّب ويتصدّر.

**ليه [[@( )]] لازمة:** لما الناتج object **واحد**، [[$one.Count]] طلّع [[1]] في 7.7 و **فاضي** في 5.1 (اتجرّب). 7 بيضيف [[.Count]] لأي object، و 5.1 لأ للنوع ده. [[@(...)]] بيخلي الناتج لستة دايمًا، فـ [[.Count]] صح في الاتنين.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** فانكشن [[ConvertTo-Slug]] بتعمل [[($Text.ToLower() -replace '[^a-z0-9]+', '-').Trim('-')]]. اكتب اختبار من غير أي موديول: [[[ordered]]] فيه ٤ حالات (منهم مسافات زيادة وكلمة عربي)، ولوب بيطبع PASS أو FAIL، وفي الآخر [[exit 1]] لو فيه FAIL.`, done: R`الحالات [['Hello World!']] ← [[hello-world]] و [['  A  B ']] ← [[a-b]] و [['v2.0 Release']] ← [[v2-0-release]] والعربي ← نص فاضي، كلهم PASS و [[$LASTEXITCODE]] بـ 0. ولو شلت [[.Trim('-')]] من الفانكشن الاختبار بيطبع FAIL والكود بقى 1.`, sol: R`~~~powershell test-slug.ps1
function ConvertTo-Slug([string]$Text) { ($Text.ToLower() -replace '[^a-z0-9]+', '-').Trim('-') }

$cases = [ordered]@{
    'Hello World!' = 'hello-world'
    '  A  B '      = 'a-b'
    'v2.0 Release' = 'v2-0-release'
    'مرحبا'        = ''
}
$fail = 0
foreach ($k in $cases.Keys) {
    $got = ConvertTo-Slug $k
    if ($got -eq $cases[$k]) { "PASS [$k] -> [$got]" }
    else { "FAIL [$k] -> [$got] expected [$($cases[$k])]"; $fail++ }
}
if ($fail) { exit 1 }
~~~

~~~text الناتج (7.7 و 5.1)
PASS [Hello World!] -> [hello-world]
PASS [  A  B ] -> [a-b]
PASS [v2.0 Release] -> [v2-0-release]
PASS [مرحبا] -> []
~~~

و [[$LASTEXITCODE]] بعد [[pwsh -File .\test-slug.ps1]] = 0. وبعد ما شلت [[.Trim('-')]] من الفانكشن:

~~~text الناتج
FAIL [Hello World!] -> [hello-world-] expected [hello-world]
FAIL [  A  B ] -> [-a-b-] expected [a-b]
PASS [v2.0 Release] -> [v2-0-release]
FAIL [مرحبا] -> [-] expected []
~~~

والكود بقى 1.

**ليه [[[ordered]]]:** الحالات بتتطبع بالترتيب اللي كتبته في كل نسخة (من غيره 7 بيرتّبهم عشوائي كل مرة، التمرين التالت في درس array).

**ليه العربي بيطلع فاضي:** [[[^a-z0-9]+]] = «أي حاجة مش حرف إنجليزي صغير أو رقم»، فالكلمة كلها اتحوّلت لـ [[-]] واحدة، و [[.Trim('-')]] شالها. ده سلوك الفانكشن الحالي والاختبار بيوثّقه؛ لو عايز تدعم العربي هتغيّر الاختبار الأول وبعدين الكود.

**ليه الاختبار بيكسب:** أي تعديل جاي في الفانكشن بتشغّل الملف ده وتعرف في ثانية لو كسرت حالة قديمة، و [[exit 1]] بيخلي CI يقف لوحده.` },
            { lvl: 'تحدي', t: R`**refactor:** سكربت فيه نفس السطر ٣ مرات لـ ٣ فولدرات: [["{0}: {1:N1} MB" -f 'logs', ((Get-ChildItem logs -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)]]. حوّله لفانكشن واحدة بتتنادى ٣ مرات (أو مرة بلستة) والناتج يفضل زي ما هو حرف بحرف.`, done: R`[[Compare-Object]] بين ناتج النسخة القديمة والجديدة مبيطبعش حاجة، والرقم [[1MB]] والشكل [[{1:N1}]] مكتوبين مرة واحدة بس، وفولدر جديد بيتضاف بكلمة مش بسطر.`, sol: R`~~~powershell
# قبل
"{0}: {1:N1} MB" -f 'logs', ((Get-ChildItem logs -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)
"{0}: {1:N1} MB" -f 'cache', ((Get-ChildItem cache -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)
"{0}: {1:N1} MB" -f 'dist', ((Get-ChildItem dist -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)
~~~

~~~powershell
# بعد
function Show-Size([string[]]$Dir) {
    foreach ($x in $Dir) {
        "{0}: {1:N1} MB" -f $x, ((Get-ChildItem $x -Recurse -File | Measure-Object Length -Sum).Sum / 1MB)
    }
}
Show-Size logs, cache, dist
~~~

~~~text الناتج: الاتنين (7.7)
logs: 1.2 MB
cache: 2.1 MB
dist: 1.8 MB
~~~

~~~powershell
$old = @( <السطور التلاتة القديمة> )
$new = Show-Size logs, cache, dist
Compare-Object $old $new
~~~

[[Compare-Object]] مطبعش ولا سطر في 7.7 و 5.1 = الناتجين متطابقين حرف بحرف.

**ليه أحسن:** [[1MB]] و [[{1:N1}]] و [[Measure-Object]] مكتوبين مرة واحدة. لو عايز تغيّر الشكل لـ [[N2]] بتغيّره في مكان واحد. وفولدر جديد = كلمة زيادة في النداء.

**ليه [[string[]]]:** بنادي مرة واحدة بلستة بدل ٣ نداءات، وبرضه [[Show-Size logs]] لوحدها شغّالة.` },
          ],
          flag: "script",
          deep: {
            why: R`لما سطرين ولا تلاتة بيتكرروا في السكربت، أو عايز تدّي حتة كود اسم واضح وتختبرها لوحدها. وكمان بتحطها في الـ profile فتبقى أمر عندك في كل نافذة.`,
            how: R`[[function Name { param([type]$Name) ... }]]. [[param()]] بيعرّف الـ parameters بأنواعها وقيمها الافتراضية.

[[return $value]] بيرجع قيمة. أو تكتب القيمة من غير return: أي قيمة مش متخزنة في متغير بترجع، مش آخر سطر بس. و [[return]] بيخرج من الفانكشن على طول.

[[CmdletBinding()]] بيضيف behavior زي الـ cmdlets: [[-Verbose]] و [[-ErrorAction]]، و [[-WhatIf]] لو كتبتها [[CmdletBinding(SupportsShouldProcess)]] (درس [CmdletBinding()]).

وfunction ممكن ترجع objects، وأي حاجة تطبعها في الـ function بترجع كـ output في الـ pipeline (مش لازم return).`,
            when: "كود بيتكرر. منطق التحقق. تنظيم السكربت.",
            mistakes: "كتابة الناتج بـ Write-Host في function وتتوقع توصلك في pipeline. Write-Host بيكتب على الشاشة بس. استخدم Write-Output أو خليها بدون كلمة."
          },
          teach: R`## الفكرة: اسم لحتة كود، وبتناديها زي أي أمر

المثال بيعرّف فانكشن اسمها [[Get-FolderSize]] بتحسب حجم فولدر بالميجا، وبعدين يناديها. اتجرّب في PowerShell 7.6 و 5.1 على فولدر [[node_modules]] تجريبي فيه ملفين: واحد 3 ميجا وواحد نص ميجا. ونفس الناتج في الاتنين.

---

## ١. التعريف: [[function Get-FolderSize { ... }]]

~~~powershell
function Get-FolderSize {
    ...
}
~~~

[[function]] كلمة بتقول «هعرّف فانكشن»، وبعدها الاسم، وبعدها الكود بين [[{ }]]. التعريف نفسه مبيشغّلش حاجة ومبيطبعش حاجة، هو بس بيحفظ الكود تحت الاسم ده.

والاسم [[Get-FolderSize]] بشكل **Verb-Noun** زي أوامر PowerShell: [[Get]] فعل («هات»)، و [[FolderSize]] الحاجة. فلما حد يشوف الاسم يعرف هي بتعمل إيه.

---

## ٢. الـ parameters: [[param( )]]

~~~powershell
    param(
        [Parameter(Mandatory)]
        [string]$Path
    )
~~~

| الحتة | معناها |
|---|---|
| [[param( )]] | هنا بتتعرّف القيم اللي الفانكشن بتاخدها |
| [[[Parameter(Mandatory)]]] | الـ parameter اللي تحته إجباري |
| [[[string]]] | نوعه نص |
| [[$Path]] | اسمه. وده نفسه اللي بتكتبه وانت بتنادي: [[-Path]] |

ولو ناديتها من غير [[-Path]]: في نافذة عادية PowerShell بيسألك [[Path:]] ويستنى تكتب. ولو مفيش حد يكتب (جربت بـ [[pwsh -NonInteractive]]) بيطلع:

~~~text الناتج
Get-FolderSize: Cannot process command because of one or more missing mandatory parameters: Path.
~~~

---

## ٣. الحساب: السطر الطويل

~~~powershell
    $bytes = (Get-ChildItem $Path -Recurse -File | Measure-Object Length -Sum).Sum
~~~

نفكّه من جوه لبرة:

### الخطوة ١: [[Get-ChildItem $Path -Recurse -File]]

هات كل الملفات في الفولدر، و [[-Recurse]] يعني كمان اللي في الفولدرات اللي جواه، و [[-File]] ملفات بس من غير الفولدرات نفسها.

### الخطوة ٢: [[| Measure-Object Length -Sum]]

[[Measure-Object]] بيحسب على خاصية: هنا [[Length]] (حجم الملف بالـ byte)، و [[-Sum]] اجمعهم. لو شغلته لوحده:

~~~text الناتج
Count             : 2
Average           :
Sum               : 3670016
Maximum           :
Minimum           :
StandardDeviation :
Property          : Length
~~~

([[StandardDeviation]] بيظهر في 7 بس.) طلع object فيه خانات كتير، وإحنا عايزين [[Sum]].

### الخطوة ٣: [[( ... ).Sum]]

الأقواس بتنفّذ الـ pipeline الأول، والنقطة بتاخد خانة [[Sum]] منه: [[3670016]]. وده بيتحط في [[$bytes]].

---

## ٤. التحويل لميجا: [[[math]::Round($bytes / 1MB, 2)]]

~~~powershell
    [math]::Round($bytes / 1MB, 2)
~~~

- [[1MB]] PowerShell فاهمه كرقم: 1048576 byte. فـ [[3670016 / 1MB]] = [[3.5]] (3 ميجا ونص بالظبط).
- [[[math]]] الـ class بتاعة الحسابات في .NET، و [[::]] معناها «هات منها الحاجة دي»، و [[Round(x, 2)]] قرّب لرقمين بعد العلامة.

والسطر ده **مش متخزن في متغير**، فناتجه بيطلع output من الفانكشن. مفيش [[return]]: أي قيمة لوحدها في سطر بتبقى جزء من اللي الفانكشن بترجعه.

---

## ٥. النداء

~~~powershell
Get-FolderSize -Path .\node_modules
~~~

~~~text الناتج
3.5
~~~

ولأنها بترجع قيمة حقيقية، تقدر تخزنها: [[$r = Get-FolderSize .\node_modules]] حطت [[3.5]] في [[$r]] ونوعها [[Double]] (رقم بكسور). و [[.\node_modules]] من غير [[-Path]] اشتغلت لأنه أول parameter.

> الفانكشن لازم تتعرّف **قبل** ما تناديها في السكربت، لأن PowerShell بيقرا الملف من فوق لتحت.

---

## ٦. الـ solCode: [[Test-Tool]]

~~~powershell
function Test-Tool {
    param(
        [Parameter(Mandatory)]
        [string]$Name
    )
    [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

Test-Tool node
Test-Tool nosuchtool
~~~

~~~text الناتج
True
False
~~~

السطر المهم من جوه لبرة:

1. [[Get-Command $Name]] بيدوّر على أمر أو برنامج بالاسم ده. لو لقاه بيرجّع وصفه.
2. [[-ErrorAction SilentlyContinue]] لو ملقاهوش، متطبعش error ورجّع ولا حاجة.
3. [[[bool]( ... )]] حوّل الناتج لـ True أو False: أي حاجة موجودة = True، وولا حاجة = False.

---

## ٧. مفاجأة الـ output

أي أمر جوه الفانكشن بيطبع حاجة، اللي طبعه بيبقى جزء من الناتج. جربت:

~~~powershell
function New-Thing { New-Item -ItemType Directory .\thing -Force; "done" }
$x = New-Thing
$x.Count
~~~

~~~text الناتج
2
~~~

[[$x]] فيه حاجتين: الفولدر اللي New-Item رجّعه، و [["done"]]. الحل: [[New-Item ... | Out-Null]] عشان ترمي ناتجه.

---

## ٨. [[[ref]]]: دالة تغيّر متغير بتاع اللي ناداها

الـ parameter العادي بياخد **نسخة** من القيمة. لو عايز الدالة تغيّر المتغير نفسه، ابعته [[[ref]]].

~~~powershell
function Add-One($x) { $x++ }
function Add-OneRef([ref]$x) { $x.Value++ }
$count = 5
Add-One $count; $count
Add-OneRef ([ref]$count); $count
$num = 0
[int]::TryParse('42', [ref]$num)
$num
[int]::TryParse('abc', [ref]$num)
$num
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
5
6
True
42
False
0
~~~

| السطر | ليه |
|---|---|
| [[Add-One $count]] | [[$x]] نسخة، فـ [[$count]] فضل [[5]] |
| [[Add-OneRef ([ref]$count)]] | [[$x]] بقى «عنوان» [[$count]]، وتقرا وتكتب جواه بـ [[.Value]]، فبقى [[6]] |
| [[[int]::TryParse('42', [ref]$num)]] | methods كتير في .NET بترجّع النتيجة في متغير [[[ref]]]: الـ [[True]] معناه نجح، والرقم في [[$num]] |

الأقواس في [[([ref]$count)]] لازمة: جربنا [[Add-OneRef [ref]$count]] من غيرها (في 7.7 و 5.1) ورفضت بـ [[Cannot process argument transformation on parameter 'x'. Reference type is expected in argument.]]، لأن في argument mode [[[ref]$count]] بقى نص مش ref. وفي سكربتاتك، الأوضح إن الدالة **ترجّع** القيمة الجديدة ([[$count = Add-One $count]])، و [[[ref]]] سيبه لـ methods .NET اللي محتاجاه.

---

## ٩. اسمين لنفس الأمر: مين يكسب؟ (command precedence)

لو عملت دالة بنفس اسم cmdlet أو برنامج، PowerShell بيدوّر بترتيب ثابت وأول واحد يلاقيه هو اللي يشتغل.

~~~powershell
function Get-Date { 'دالة اسمها Get-Date' }
Get-Date
Get-Command Get-Date -All | Select-Object CommandType, Name, Source
Microsoft.PowerShell.Utility\Get-Date -Year 2030 -Month 1 -Day 1 -Format yyyy-MM-dd
Remove-Item function:Get-Date
Set-Alias ping Get-Date
(Get-Command ping).CommandType
Remove-Item alias:ping
(Get-Command ping).CommandType
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور، وعرض الجدول بس اللي بيفرق)
دالة اسمها Get-Date

CommandType Name     Source
----------- ----     ------
   Function Get-Date
     Cmdlet Get-Date Microsoft.PowerShell.Utility
2030-01-01
Alias
Application
~~~

| الترتيب | النوع | اللي حصل فوق |
|---|---|---|
| ١ | [[Alias]] | [[ping]] بقى alias، فكسب [[ping.exe]] |
| ٢ | [[Function]] | دالتنا [[Get-Date]] كسبت الـ cmdlet |
| ٣ | [[Cmdlet]] | الـ cmdlet الأصلي لسه موجود، و [[Get-Command -All]] بيوريك الاتنين بالترتيب |
| ٤ | برنامج خارجي ([[Application]]) | بعد ما شلنا الـ alias رجع [[ping]] يبقى [[ping.exe]] |

عايز الـ cmdlet الأصلي غصب عن أي دالة؟ اكتبه باسم الموديول: [[Microsoft.PowerShell.Utility\Get-Date]]. وعشان كده متسمّيش دوالك بأسماء cmdlets موجودة: الأحسن تستخدم بادئة ليك ([[Get-LabDate]]).

---

## ١٠. مين نادى مين؟ [[Get-PSCallStack]]

~~~powershell
function Inner { Get-PSCallStack | Select-Object -ExpandProperty Command }
function Outer { Inner }
Outer
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (من سكربت اسمه misc.ps1)
Inner
Outer
misc.ps1
~~~

[[Get-PSCallStack]] بيرجّع سلسلة النداءات من الأحدث للأقدم: [[Inner]] اتنادت من [[Outer]]، و [[Outer]] اتنادت من السكربت. كل عنصر فيه كمان [[Location]] (الملف ورقم السطر) و [[Arguments]]. مفيد في دالة لوج: [[(Get-PSCallStack)[1].Command]] = اسم الدالة اللي نادت دالة اللوج.

---

## الخلاصة

| الحتة | معناها |
|---|---|
| [[function Verb-Noun { }]] | التعريف، قبل النداء |
| [[param([string]$X)]] | الـ parameters، وتتنادي [[-X]] |
| [[[Parameter(Mandatory)]]] | إجباري، وإلا يسأل |
| أي قيمة لوحدها في سطر | بترجع من الفانكشن (مش محتاج return) |
| [[| Out-Null]] | ارمي ناتج أمر مش عايزه يرجع |`,
          lines: [
            "فانكشن باسم Verb-Noun زي أوامر PowerShell.",
            "بداية تعريف الـ parameters.",
            "الـ parameter ده إجباري، لو مكتبتوش PowerShell هيسأل عليه.",
            "نوعه نص واسمه Path.",
            "قفلة الـ parameters.",
            "مجموع أحجام الملفات في الفولدر.",
            "حوّله لميجا وقرّب لرقمين. القيمة دي هي اللي الفانكشن بترجعها (آخر حاجة اتطبعت).",
            "قفلة.",
            "نادي الفانكشن زي أي أمر."
          ],
          sol: R`الفكرة: [[Get-Command]] بيرجع الأمر لو موجود، و [[-ErrorAction SilentlyContinue]] يخليه يرجع لا شيء من غير error لو مش موجود، و [[bool]] بيحول ده لـ True أو False. جربتها: [[Test-Tool node]] رجّع [[True]] و [[Test-Tool nosuchtool]] رجّع [[False]].

لو نسيت [[-ErrorAction SilentlyContinue]] هتشوف error أحمر قبل False. ولو ناديتها من غير اسم، [[Mandatory]] هيطلب منك [[Name:]] في الترمنال. ولاحظ إنها بتلاقي أي حاجة ممكن تتشغل (برامج و cmdlets و aliases)، فـ [[Test-Tool ls]] هترجع True.`,
          solCode: R`function Test-Tool {
    param(
        [Parameter(Mandatory)]
        [string]$Name
    )
    [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

Test-Tool node
Test-Tool nosuchtool`
        },
        {
          cmd: "Write-Host والـ output",
          title: "الفرق اللي بيلخبط الناس",
          desc: R`في PowerShell فيه طريقين تطلع بيهم حاجة، والفرق بينهم بيلخبط ناس كتير. الأول الـ output الحقيقي: أي قيمة لوحدها في سطر (زي [["hi"]]) أو [[Write-Output]]، ودي بتروح للـ pipeline: الأمر اللي بعدك يستلمها، أو تتخزن في متغير، أو تترجع من الفانكشن. ولو مفيش حاجة بعدك، بتتطبع على الشاشة.

التاني [[Write-Host]]: بيكتب على الشاشة مباشرة وبس، ومش بيدخل الـ pipeline. ميزته الألوان ([[-ForegroundColor Green]]). فالمثال: [[Show-Greeting]] بتستخدم Write-Host فـ [[Measure-Object]] بيستلم صفر حاجات، و [[Get-Greeting]] بترجع النص فبيستلم واحدة. والأقواس [[( ... ).Count]] بتنفّذ الـ pipeline وتاخد عدد اللي طلع.

القاعدة: البيانات اللي حد هيستخدمها ترجع output عادي، والرسايل اللي للإنسان بس (جاري التحميل، تم) Write-Host. وفيه كمان [[Write-Verbose]] للتفاصيل (بتظهر بـ [[-Verbose]] بس) و [[Write-Warning]] بالأصفر.`,
          example: R`function Show-Greeting { Write-Host "hi" }
function Get-Greeting { "hi" }

(Show-Greeting | Measure-Object).Count
(Get-Greeting | Measure-Object).Count`,
          try: "شغّلهم: الأولى هتطبع hi والعدد 0، والتانية العدد 1.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[$x = Write-Host hi]] وبعدين [[$null -eq $x]].`, done: R`[[hi]] بتتطبع على الشاشة وقت التخزين نفسه، و [[$null -eq $x]] بيطلع True: المتغير فاضي لأن Write-Host مرجّعش حاجة.`, sol: R`~~~powershell
$x = Write-Host hi
$null -eq $x
~~~

~~~text الناتج (7.7 و 5.1)
hi
True
~~~

**ليه:** [[Write-Host]] بيكتب على الشاشة مباشرة ومبيرجّعش حاجة للـ pipeline، فـ [[hi]] ظهرت **وقت** سطر التخزين نفسه، و [[$x]] فضل فاضي.

**القاعدة:** أي حاجة عايزها تتخزّن أو تتبعت لأمر تاني اكتبها كقيمة لوحدها ([["hi"]] أو [[Write-Output hi]])، و [[Write-Host]] للكلام اللي اليوزر يشوفه بس (عناوين، ألوان، تقدّم).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من PowerShell 5 الـ Write-Host بيروح لـ stream رقم 6 (Information)، فتقدر تتحكم فيه: [[Show-Greeting 6>$null]]، وبعدين [[$y = Show-Greeting 6>&1]] واطبع [[$y.GetType().Name]].`, done: R`الأول مبيطبعش حاجة خالص، والتاني [[$y]] فيه hi ونوعه [[InformationRecord]] مش String (اتجرّب في 7.7 و 5.1).`, sol: R`~~~powershell
function Show-Greeting { Write-Host hi }
Show-Greeting 6>$null
$y = Show-Greeting 6>&1
$y
$y.GetType().Name
~~~

~~~text الناتج (7.7 و 5.1)
hi
InformationRecord
~~~

(السطر التاني مطبعش حاجة خالص، و [[hi]] اللي ظاهرة هي من [[$y]].)

**الشرح:** من PowerShell 5 [[Write-Host]] بيكتب في stream رقم 6 (Information) اللي الـ host بيعرضه. [[6>$null]] = ارمي stream 6، فمفيش حاجة اتطبعت. [[6>&1]] = حوّل 6 للـ output (رقم 1)، فاتخزّن في [[$y]].

**ليه [[InformationRecord]] مش String:** اللي اتخزّن هو «سجل» فيه الرسالة ([[$y.MessageData]]) ووقتها ومصدرها. لما بتطبعه بيبان [[hi]]، بس [[$y.Length]] مثلًا مش طول النص. لو عايز النص: [[[string]$y]] أو [[$y.MessageData.ToString()]].` },
            { lvl: 'تحدي', t: R`**ابني:** فانكشن [[Get-Thing]] فيها [[[CmdletBinding()]]] و [[param()]]، بتكتب [[Write-Verbose "detail"]] و [[Write-Warning "careful"]] وبترجّع 42. خزّن ناتجها مرة بـ [[$d = Get-Thing -Verbose]] ومرة بـ [[$d = Get-Thing 3>warn.txt]].`, done: R`في المرتين [[$d]] فيه 42 بس، من غير ولا رسالة جواه. في الأولى رسالة VERBOSE والتحذير ظهروا على الشاشة، وفي التانية التحذير مظهرش واتكتب في [[warn.txt]] ([[Get-Content warn.txt]] بيطبع careful).`, sol: R`~~~powershell
function Get-Thing {
    [CmdletBinding()] param()
    Write-Verbose "detail"
    Write-Warning "careful"
    42
}
$d = Get-Thing -Verbose
"d=$d count=" + @($d).Count
$d = Get-Thing 3>warn.txt
"d=$d"
Get-Content warn.txt
~~~

~~~text الناتج (7.7 و 5.1)
VERBOSE: detail
WARNING: careful
d=42 count=1
d=42
careful
~~~

**كل حتة:**
- **[[[CmdletBinding()]]] مع [[param()]]:** بيدّي الفانكشن الـ parameters المشتركة ([[-Verbose]] و [[-WarningAction]] و [[-ErrorAction]]...) من غير ما تكتبها.
- **[[Write-Verbose]]:** مخفي افتراضيًا، و [[-Verbose]] بيظهّره (stream 4).
- **[[$d]] فيه 42 بس في المرتين:** الرسايل في streams تانية (3 و 4) مش الـ output، فمدخلتش المتغير.
- **[[3>warn.txt]]:** stream 3 (Warning) راح لملف، فمظهرش على الشاشة، والملف فيه [[careful]] من غير كلمة WARNING.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[function Get-Sum { param($a, $b) Write-Host ($a + $b) }; $r = Get-Sum 2 3; $r * 10]]. المفروض يطبع ٥٠. شغّله واعرف ليه لأ، وصلّحه.`, done: R`بيطبع [[5]] على الشاشة و [[$r * 10]] مبيطبعش حاجة لأن [[$r]] فاضي ([[$null -eq $r]] بـ True). والتصليح إن الفانكشن تكتب [[$a + $b]] من غير Write-Host، فـ [[(Get-Sum 2 3) * 10]] بيطبع [[50]]. في 7 و 5.1.`, sol: R`~~~powershell
function Get-Sum { param($a, $b) Write-Host ($a + $b) }
$r = Get-Sum 2 3
$r * 10
$null -eq $r
~~~

~~~text الناتج (7.7 و 5.1)
5
True
~~~

**ليه:** [[5]] اتطبعت على الشاشة من [[Write-Host]] وقت النداء، بس الفانكشن مرجّعتش حاجة، فـ [[$r]] = [[$null]]، و [[$null * 10]] = لا شيء (سطر فاضي مش 0).

**التصليح:**

~~~powershell
function Get-Sum { param($a, $b) $a + $b }
(Get-Sum 2 3) * 10
~~~

~~~text الناتج
50
~~~

[[$a + $b]] لوحده = output حقيقي. والأقواس حوالين النداء لازمة: من غيرها [[Get-Sum 2 3 * 10]] كانت هتبعت [[*]] و [[10]] كـ parameters.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** اعمل جدول بالـ streams الستة (رقم واسم والأمر اللي بيكتب فيه)، وجنب كل واحد سطر جرّبته بيخفيه، زي [[Write-Warning w 3>$null]].`, done: R`الجدول: 1 Output و 2 Error و 3 Warning و 4 Verbose و 5 Debug و 6 Information (Write-Host)، وكل سطر تجربة فعلًا مطلّعش حاجة على الشاشة، و [[*>$null]] بيخفيهم كلهم مرة واحدة.`, sol: R`| رقم | الاسم | الأمر اللي بيكتب فيه | سطر جرّبته بيخفيه |
|---|---|---|---|
| 1 | Output | أي قيمة، [[Write-Output]] | [['out' 1>$null]] |
| 2 | Error | [[Write-Error]]، والأخطاء | [[Write-Error 'err' 2>$null]] |
| 3 | Warning | [[Write-Warning]] | [[Write-Warning 'w' 3>$null]] |
| 4 | Verbose | [[Write-Verbose]] | [[Write-Verbose 'v' -Verbose 4>$null]] |
| 5 | Debug | [[Write-Debug]] | [[$DebugPreference = 'Continue'; Write-Debug 'd' 5>$null]] |
| 6 | Information | [[Write-Host]]، [[Write-Information]] | [[Write-Host 'h' 6>$null]] |
| الكل | | | [[& { 'o'; Write-Error 'e'; Write-Warning 'w'; Write-Host 'h' } *>$null]] |

كل سطر من دول مطلّعش ولا حرف على الشاشة في 7.7 و 5.1.

**الفخ اللي ظهر في 5.1:** [[Write-Debug 'd' -Debug 5>$null]] في 5.1 طلّع:

~~~text الناتج (powershell 5.1)
Write-Debug : Object reference not set to an instance of an object.
    + CategoryInfo          : NotSpecified: (:) [Write-Debug], NullReferenceException
~~~

في 5.1 [[-Debug]] معناه [[$DebugPreference = 'Inquire']] (يسألك «تكمّل؟» عند كل رسالة)، والسكربت كان شغّال من غير شاشة يسأل فيها فوقع. في 7 [[-Debug]] = [[Continue]] (اتجرّب: فانكشن بتطبع [[$DebugPreference]] مع [[-Debug]] طلّعت [[Inquire]] في 5.1 و [[Continue]] في 7). عشان كده السطر في الجدول بيستخدم [[$DebugPreference = 'Continue']] اللي بيشتغل في الاتنين.

**الأرقام بتتحفظ إزاي:** الترتيب نفس ترتيب «الأهمية»: الناتج، والغلط، والتحذير، والتفاصيل، والـ debug، والمعلومات.` },
          ],
          flag: "script",
          deep: {
            why: R`فانكشن بترجع قيمة، بس لما تخزنها في متغير تلاقيه فاضي، والقيمة اتطبعت على الشاشة بس. أو العكس: فانكشن بترجع حاجات زيادة مكانتش قاصدها. الاتنين سببهم إنك مش فارق بين «اطبع للإنسان» و «رجّع للكود».`,
            how: R`[[Write-Host]] بيكتب مباشرة على الشاشة، ما بيمررش في الـ pipeline. [[Write-Output]] بيكتب في الـ pipeline (أو على الشاشة لو مفيش pipe). [[Write-Verbose]] بيظهر بس لو [[-Verbose]] متضاف. [[Write-Error]] للأخطاء. [[Write-Warning]] للتحذيرات.

في سكربت: لو عايز تعرض حاجة للمستخدم بس، استخدم Write-Host. لو عايز الـ output يتمرر في pipeline، اكتبها بس أو Write-Output.

[[Write-Host]] بيسمح بـ [[-ForegroundColor Red]] للألوان. مفيد في الـ logging.`,
            when: "تعرض تقدم السكربت للمستخدم. تفرق بين الـ output المفيد للـ pipeline والرسايل للمستخدم.",
            mistakes: "تستخدم Write-Host لـ output هتحتاجه في pipeline. والعكس: تسيب قيمة من غير ما تخزنها وانت مش عايزها تدخل الـ pipeline، فتلاقيها جزء من اللي الفانكشن بترجعه."
          },
          teach: R`## الفكرة: «اطبع للإنسان» غير «رجّع للكود»

المثال فانكشنين شبه بعض بالظبط: الاتنين بيطلّعوا [[hi]] على الشاشة. بس واحدة منهم القيمة بتوصل للكود اللي ناداها، والتانية لأ. وبنعدّ اللي وصل بـ [[Measure-Object]] عشان نشوف الفرق. اتشغّل كملف في PowerShell 7.6 و 5.1 ونفس الناتج.

---

## ١. الفانكشنين

~~~powershell
function Show-Greeting { Write-Host "hi" }
function Get-Greeting { "hi" }
~~~

- [[Show-Greeting]]: [[Write-Host]] بيكتب على **الشاشة** مباشرة.
- [[Get-Greeting]]: [["hi"]] نص لوحده، فبيطلع **output**. يعني بيروح للـ pipeline: للأمر اللي بعده، أو لمتغير، ولو مفيش حاجة بيتطبع على الشاشة.

السطرين دول تعريف بس، مبيطبعوش حاجة.

---

## ٢. نعدّ اللي وصل

~~~powershell
(Show-Greeting | Measure-Object).Count
~~~

~~~text الناتج
hi
0
~~~

من جوه لبرة:

1. [[Show-Greeting]] اتنفذت، و [[Write-Host]] كتب [[hi]] على الشاشة على طول. ده السطر الأول في الناتج.
2. [[|]] بيبعت الـ output لـ [[Measure-Object]]. بس الفانكشن ملهاش output، فوصل **ولا حاجة**.
3. [[Measure-Object]] عدّ اللي وصله: صفر.
4. [[( ... ).Count]] الأقواس بتنفّذ الكلام ده وتاخد خانة [[Count]]: [[0]].

~~~powershell
(Get-Greeting | Measure-Object).Count
~~~

~~~text الناتج
1
~~~

هنا [[hi]] **متطبعتش**، لأنها راحت في الـ pipe لـ Measure-Object، فاتعدّت: 1. ده الفرق كله.

---

## ٣. نفس الفرق مع متغير

جربت:

~~~powershell
$a = Show-Greeting
$b = Get-Greeting
~~~

السطر الأول طبع [[hi]] على الشاشة و [[$a]] فضل [[$null]] (جربت [[$null -eq $a]] فطلع True). والتاني مطبعش حاجة، و [[$b]] فيه [[hi]]. فلو فانكشن المفروض ترجّع داتا وبتستخدم Write-Host، المتغير هيبقى فاضي.

---

## ٤. أنواع الرسايل التانية

| الأمر | بيروح فين | بيظهر امتى |
|---|---|---|
| قيمة لوحدها أو [[Write-Output]] | الـ pipeline (الـ output) | لو مفيش حد استلمه |
| [[Write-Host]] | الشاشة (information stream) | دايمًا، وبألوان: [[-ForegroundColor Green]] |
| [[Write-Verbose]] | رسايل تفاصيل | بس مع [[-Verbose]] |
| [[Write-Warning]] | تحذير | دايمًا، بالأصفر وقبله [[WARNING:]] |

جربت [[Write-Verbose "details"]] من غير حاجة فمطبعش حاجة، و [[Write-Verbose "details shown" -Verbose]] طبع [[VERBOSE: details shown]]، و [[Write-Warning "careful"]] طبع [[WARNING: careful]].

---

## ٥. لو محتاج تمسك Write-Host

من PowerShell 5، Write-Host بيكتب في stream رقم 6 (اسمه information). و [[6>&1]] معناها «حوّل stream رقم 6 للـ output (رقم 1)»:

~~~powershell
(Show-Greeting 6>&1 | Measure-Object).Count
~~~

~~~text الناتج
1
~~~

بس ده ترقيع. الصح إن الفانكشن ترجّع output من الأول.

---

## ٦. اسأل اليوزر: [[Read-Host]]

[[Write-Host]] بيكتب لليوزر، و [[Read-Host]] بيقرا منه سطر:

~~~powershell
$name = Read-Host 'Project name'
"got: [$name]"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 بالأمر echo 'site-a' | pwsh -NoProfile -File rh.ps1
site-a
got: [site-a]
~~~

في الترمنال العادي بيطبع [[Project name: ]] ويستنى لحد ما تكتب وتدوس Enter. هنا بعتنا الإجابة من الـ pipe عشان نقدر نسجّل الناتج، فظهرت الإجابة نفسها مكان السؤال.

| الشكل | امتى |
|---|---|
| [[Read-Host 'سؤال']] | نص عادي. دايمًا بيرجّع **نص**، فلو عايز رقم: [[[int](Read-Host 'Count')]] |
| [[Read-Host -AsSecureString]] | باسورد: بيطبع [[*]] مكان الحروف ويرجّع [[SecureString]] |
| [[param([Parameter(Mandatory)]$Name)]] | الأحسن في السكربتات: PowerShell يسأل لوحده لو الـ parameter ناقص، والسكربت يشتغل من غير سؤال لو اتبعت |

**الفخ:** سكربت فيه [[Read-Host]] بيقف ويستنى للأبد لو اشتغل من Task Scheduler أو من غير ترمنال. السكربتات اللي بتشتغل لوحدها خد قيمها من parameters أو ملف إعدادات.

---

## ٧. parameters الـ [[Write-Host]]: على نفس السطر، وفاصل، وخلفية

~~~powershell
Write-Host 'checking disk... ' -NoNewline; Write-Host 'OK' -ForegroundColor Green
Write-Host 'api', 'web', 'db' -Separator ' | '
Write-Host ' FAIL ' -ForegroundColor White -BackgroundColor Red
$out = Write-Host 'only on screen'
$null -eq $out
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور، والألوان بتظهر في الترمنال بس)
checking disk... OK
api | web | db
 FAIL 
only on screen
True
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Write-Host -NoNewline]] | مبيروحش لسطر جديد بعد الكلام، فالأمر اللي بعده بيكمّل جنبه: [[checking disk... OK]] | رسالة «جاري...» والنتيجة جنبها على نفس السطر |
| [[Write-Host -Separator ' \| ']] | لما تديه أكتر من قيمة، ده اللي بيتحط بينهم بدل المسافة | تطبع لستة قصيرة على سطر واحد بشكل مقروء |
| [[Write-Host -BackgroundColor Red]] | لون خلفية الكلام، ومعاه [[-ForegroundColor]] لون الكلام نفسه. الألوان: [[Black]] و [[Red]] و [[Green]] و [[Yellow]] و [[Blue]] و [[White]] وغيرهم (16 لون) | كلمة [[FAIL]] أو [[PASS]] تبان من بعيد في سكربت فحص |

آخر سطرين بيفكّروك بالفرق المهم: [[Write-Host]] بيكتب في الشاشة بس ومبيرجّعش حاجة، فـ [[$out]] فضل [[$null]]. لو محتاج القيمة في متغير أو ملف استخدم [[Write-Output]] (أو اكتب القيمة لوحدها).

---

## الخلاصة

| عايز | اكتب |
|---|---|
| داتا هتتخزن أو تتبعت لأمر تاني | القيمة لوحدها أو [[Write-Output]] |
| رسالة للي قاعد قدام الشاشة | [[Write-Host]] (وبألوان) |
| تفاصيل لما تصلّح | [[Write-Verbose]] |
| تحذير | [[Write-Warning]] |`,
          lines: [
            "فانكشن بتطبع على الشاشة مباشرة.",
            "فانكشن بترجع قيمة (النص لوحده = output).",
            "عدّ اللي رجع منها: صفر، لأن Write-Host مش بيدخل الـ pipeline.",
            "عدّ اللي رجع من التانية: واحد. ده الفرق كله."
          ],
          sol: R`شغلتهم: الأول طبع [[hi]] وبعدها [[0]]، والتاني طبع [[1]] بس من غير hi. Write-Host بعت hi للشاشة مباشرة، فـ Measure-Object مستلمش حاجة. أما [["hi"]] في Get-Greeting راحت للـ pipeline فاتعدّت.

من PowerShell 5 Write-Host بيكتب في information stream (رقم 6)، فتقدر تمسكه بـ [[6>&1]]: [[(Show-Greeting 6>&1 | Measure-Object).Count]] هترجع 1، وجربتها. والقاعدة في الفانكشنز: الداتا اللي هترجع تطلع output عادي، والرسايل للمستخدم Write-Host أو Write-Verbose.`
        }
      ]
    }
]);
