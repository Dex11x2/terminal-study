// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "توصل للأمر بنفسك",
      l: 1,
      time: R`حوالي ساعتين`,
      goal: [
        R`تلاقي الأمر اللي بيعمل حاجة معينة من غير ما تفتح جوجل.`,
        R`تقرا سطر الاستخدام وتعرف إيه إجباري وإيه اختياري.`,
        R`تجرّب أي أمر خطير من غير ما ينفّذ، وتشوف هيعمل إيه الأول.`,
        R`تفك رسالة الخطأ وتعرف منها السطر الغلط بالظبط.`,
      ],
      use: {
        prog: R`نفس الدورة بتشتغل مع أي SDK أو CLI جديد: اعرف الفعل اللي انت عايزه، دوّر عليه، اقرا التوقيع، جرّبه على نسخة. الفرق بين واحد بيتعلم مكتبة في ساعة وواحد في أسبوع هو الدورة دي، مش الحفظ.`,
        net: R`على سيرفر بعيد مفيش متصفح ومفيش واجهة. [[Get-Command]] و [[-Syntax]] و [[Get-Help]] هما المرجع الوحيد اللي معاك، وبيشتغلوا من غير إنترنت.`,
        cs: R`أسماء الأوامر في PowerShell مبنية على فعل-اسم عشان تبقى متوقَّعة. دي نفس فكرة تصميم الـ API: الاسم المتوقَّع بيوفّر على المستخدم توثيق كامل.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\ps-find" -Force
Set-Location "$HOME\lab\ps-find"`,
      projects: [
        { lvl: 'صغير', t: R`بطاقة أمر`, what: R`دالة [[card]] بتاخد اسم أمر وتطبع: سطر الاستخدام ([[-Syntax]])، والاختصارات بتاعته ([[Get-Alias -Definition]])، وبيدعم [[-WhatIf]] ولا لأ ([[Parameters.ContainsKey]]). من دروس [[-Syntax]] و [[Get-Alias]] و [[-WhatIf]].`, done: R`[[card Remove-Item]] بيطبع [[ri]] و [[del]] ضمن الاختصارات و «بيدعم WhatIf: آه»، و [[card Get-Date]] بيقول «لأ»، واسم أمر مش موجود بيطبع رسالة مفهومة مش error أحمر.`, sol: R`**هتشوف إيه:** بطاقة لكل أمر: اسمه ونوعه وموديوله، وسطور الاستخدام، والاختصارات، وبيدعم [[-WhatIf]] ولا لأ. ولو كتبت اختصار ([[del]]) بيفتح بطاقة الأمر الأصلي، ولو الاسم غلط بيقولك تدوّر إزاي.

~~~powershell card.ps1
function card {
    param([Parameter(Mandatory)][string]$Name)
    $cmd = Get-Command $Name -ErrorAction SilentlyContinue
    if (-not $cmd) { "مفيش أمر اسمه '$Name'. جرّب: Get-Command *$Name*"; return }
    if ($cmd.CommandType -eq 'Alias') { $cmd = $cmd.ResolvedCommand }
    $aliases = @(Get-Alias -Definition $cmd.Name -ErrorAction SilentlyContinue).Name
    "== $($cmd.Name)  ($($cmd.CommandType), $($cmd.Source))"
    "الاستخدام:"
    (Get-Command $cmd.Name -Syntax).Trim() -split "$__btr?$__btn" | Where-Object { $_ } | ForEach-Object { "  $_" }
    "الاختصارات: " + $(if ($aliases) { $aliases -join ', ' } else { '(مفيش)' })
    "بيدعم WhatIf: " + $(if ($cmd.Parameters.ContainsKey('WhatIf')) { 'آه' } else { 'لأ' })
}
~~~

~~~powershell
. .\card.ps1
card Remove-Item
card Get-Date
card Remove-Itme
card del
~~~

~~~text الناتج (PowerShell 7.7، سطور Get-Date اتقصت لاتنين من أربعة)
== Remove-Item  (Cmdlet, Microsoft.PowerShell.Management)
الاستخدام:
  Remove-Item [-Path] <string[]> [-Filter <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [-Stream <string[]>] [<CommonParameters>]
  Remove-Item -LiteralPath <string[]> [-Filter <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [-Stream <string[]>] [<CommonParameters>]
الاختصارات: del, erase, rd, ri, rm, rmdir
بيدعم WhatIf: آه

== Get-Date  (Cmdlet, Microsoft.PowerShell.Utility)
الاستخدام:
  Get-Date [[-Date] <datetime>] [-Year <int>] [-Month <int>] [-Day <int>] [-Hour <int>] [-Minute <int>] [-Second <int>] [-Millisecond <int>] [-DisplayHint <DisplayHintType>] [-Format <string>] [-AsUTC] [<CommonParameters>]
  Get-Date -UnixTimeSeconds <long> [-Year <int>] ... [-Format <string>] [-AsUTC] [<CommonParameters>]
الاختصارات: (مفيش)
بيدعم WhatIf: لأ

مفيش أمر اسمه 'Remove-Itme'. جرّب: Get-Command *Remove-Itme*

== Remove-Item  (Cmdlet, Microsoft.PowerShell.Management)
...نفس بطاقة Remove-Item
~~~

**في 5.1:** نفس البطاقات، و [[Get-Date]] ليه سطرين بس (مفيش [[-UnixTimeSeconds]] ولا [[-AsUTC]])، و [[Remove-Item]] فيه [[-UseTransaction]].

**كل حتة بتعمل إيه:**
- [[Get-Command $Name -ErrorAction SilentlyContinue]]: الاسم الغلط بيرجّع لا شيء بدل error أحمر، فنطبع رسالتنا.
- [[$cmd.ResolvedCommand]]: لو الاسم alias ([[del]])، بيدّينا الأمر الأصلي، فالبطاقة تبقى عن [[Remove-Item]] مش عن الاختصار.
- [[Get-Alias -Definition]]: العكس، كل الاختصارات اللي بتشاور على الأمر. و [[@( ).Name]] عشان لو مفيش اختصارات نلاقي لستة فاضية.
- [[-Syntax]] بيرجّع نص واحد فيه كل السطور، فقسمناه على [[$__btr?$__btn]] وشيلنا السطور الفاضية وحطينا مسافتين قدام كل واحد.
- [[Parameters.ContainsKey('WhatIf')]]: من غير ما نشغّل الأمر.

**غلطة حصلت وأنا ببنيه:** أول نسخة كانت بتطبع [[(Get-Command $Name -Syntax)]] على طول، فـ [[card del]] طبع [[del (alias) -> Remove-Item]] بس من غير سطور استخدام. الحل كان [[ResolvedCommand]] قبل أي حاجة.` },
        { lvl: 'صغير', t: R`إيه الجديد في جهازي؟`, what: R`سكربت بيحفظ أسامي كل الأوامر ([[Get-Command]]) في ملف، ولما تشغّله تاني بيقارن بـ [[Compare-Object]] ويقولك إيه الأوامر اللي ظهرت أو اختفت من آخر مرة. مفيد بعد ما تسطّب موديول أو برنامج. من درس [[Get-Command -Verb]] و [[-Noun]].`, done: R`تشغيلة أولى بتعمل الملف وتقول كده. لو عرّفت دالة جديدة أو عملت [[Import-Module]] لموديول وشغّلته تاني، بيطبع أسامي أوامرها هي بس، وتشغيلة تالتة من غير تغيير بتقول «مفيش جديد».`, sol: R`**هتشوف إيه:** أول تشغيلة بتحفظ أسامي كل الأوامر. وبعدها كل تشغيلة بتطبع اللي ظهر بـ [[+]] واللي اختفى بـ [[-]]، أو «مفيش جديد».

~~~powershell whatsnew.ps1
param([string]$Snapshot = '.\commands.txt')
$now = Get-Command | Select-Object -ExpandProperty Name | Sort-Object -Unique
if (-not (Test-Path $Snapshot)) {
    $now | Set-Content $Snapshot
    "أول مرة: اتحفظ $($now.Count) أمر في $Snapshot"
    return
}
$old = Get-Content $Snapshot
$diff = Compare-Object $old $now
if (-not $diff) { 'مفيش جديد من آخر مرة' }
foreach ($d in $diff) {
    if ($d.SideIndicator -eq '=>') { "+ ظهر: $($d.InputObject)" } else { "- اختفى: $($d.InputObject)" }
}
$now | Set-Content $Snapshot
~~~

~~~powershell
.\whatsnew.ps1
function Send-Report { 'report' }
function Get-LabInfo { 'info' }
.\whatsnew.ps1
.\whatsnew.ps1
Remove-Item Function:Get-LabInfo
.\whatsnew.ps1
~~~

~~~text الناتج (PowerShell 7.7؛ 5.1 نفسه والعدد 1714)
أول مرة: اتحفظ 1717 أمر في .\commands.txt
+ ظهر: Get-LabInfo
+ ظهر: Send-Report
مفيش جديد من آخر مرة
- اختفى: Get-LabInfo
~~~

**ليه كده:**
- [[Sort-Object -Unique]]: [[Get-Command]] بيرجّع نفس الاسم أكتر من مرة لو فيه نسختين من موديول (شفنا [[Compress-Archive]] مرتين في 7.7). من غيره كل مرة هتلاقي «فروق» وهمية.
- [[Compare-Object $old $now]]: [[=>]] معناها موجود في الجديد بس (ظهر)، و [[<=]] في القديم بس (اختفى). ولو مفيش فروق بيرجّع لا شيء، فـ [[-not $diff]] بيبقى صح.
- آخر سطر بيحدّث الملف، فالتشغيلة الجاية بتقارن بآخر مرة مش بأول مرة. عشان كده التالتة قالت «مفيش جديد».
- الدالتين اتعرّفوا في الجلسة نفسها، والسكربت شافهم لأن [[Get-Command]] بيشوف كل اللي في الجلسة.

**الغلطة الشائعة:** تشغّل السكربت في نافذة جديدة ([[pwsh -File]]) بعد ما تعرّف الدالة في نافذتك: النافذة الجديدة متعرفش الدالة، فمش هيلاقي حاجة. أما موديول متسطّب ([[Install-Module]]) فبيبان في أي نافذة.` },
        { lvl: 'متوسط', t: R`دليل الأوامر بتاعك`, what: R`سكربت بياخد كلمة (زي [[service]])، يجيب كل أمر فيها بـ [[Get-Command]]، ويطلّع ملف Markdown فيه لكل أمر: اسمه، وسطر الاستخدام من [[-Syntax]]، وأول سطر من [[Get-Help]]. مرجعك انت، ومن دروس ٢ و ٣ و ٦.`, done: R`[[.\guide.ps1 Service]] بيعمل [[Service.md]] فيه قسم لكل أمر من [[Get-Command -Noun Service]] (نفس العدد بالظبط)، وكل قسم فيه سطر الاستخدام في code block، والأمر اللي مساعدته مش متحمّلة بيكتب «مفيش وصف» بدل ما السكربت يقع.`, sol: R`**هتشوف إيه:** ملف [[Service.md]] فيه عنوان رئيسي، وقسم لكل أمر: الوصف (أو «مفيش وصف» لو المساعدة مش متحمّلة)، وسطور الاستخدام كـ code block.

~~~powershell guide.ps1
param([Parameter(Mandatory)][string]$Word)
$cmds = @(Get-Command -Noun $Word -ErrorAction SilentlyContinue | Where-Object CommandType -in Cmdlet, Function | Sort-Object Name)
if ($cmds.Count -eq 0) { Write-Warning "مفيش أوامر الاسم بتاعها $Word"; exit 1 }
$out = "$Word.md"
$md = @("# أوامر $Word", '', "عددها $($cmds.Count). اتعمل من Get-Command على PowerShell $($PSVersionTable.PSVersion).", '')
foreach ($c in $cmds) {
    $syntax = (Get-Command $c.Name -Syntax).Trim()
    $help = Get-Help $c.Name -ErrorAction SilentlyContinue
    $syn = "$($help.Synopsis)".Trim()
    # من غير ملفات المساعدة الـ Synopsis بيبقى سطر الاستخدام نفسه، فده مش وصف
    if (-not $syn -or $syn -like "$($c.Name) *" -or $syn -like "*$($c.Name) *[<CommonParameters>]*") { $syn = 'مفيش وصف (المساعدة مش متحمّلة)' }
    # سطر الاستخدام بمسافة ٤ قدامه = code block في Markdown
    $md += "## $($c.Name)", '', $syn, ''
    $md += @($syntax -split '\r?\n' | Where-Object { $_ } | ForEach-Object { "    $_" }) + ''
}
$md | Set-Content $out -Encoding utf8
"كتبت $($cmds.Count) أمر في $out"
~~~

~~~powershell
.\guide.ps1 Service
"sections: " + @(Select-String -Path .\Service.md -Pattern '^## ').Count + " / commands: " + @(Get-Command -Noun Service | Where-Object CommandType -in Cmdlet, Function).Count
Get-Content .\Service.md -TotalCount 14
.\guide.ps1 Nothing
"exit: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
كتبت 9 أمر في Service.md
sections: 9 / commands: 9
# أوامر Service

عددها 9. اتعمل من Get-Command على PowerShell 7.7.1.

## Get-Service

مفيش وصف (المساعدة مش متحمّلة)

    Get-Service [[-Name] <string[]>] [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [<CommonParameters>]
    Get-Service -DisplayName <string[]> [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [<CommonParameters>]
    Get-Service [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [-InputObject <ServiceController[]>] [<CommonParameters>]

## New-Service
WARNING: مفيش أوامر الاسم بتاعها Nothing
exit: 1
~~~

**في 5.1:** [[كتبت 8 أمر]] و [[sections: 8 / commands: 8]]، لأن [[Remove-Service]] مش موجود هناك، وسطور [[Get-Service]] فيها [[-ComputerName]].

**كل حتة بتعمل إيه:**
- العدّ في آخر سطر بيقارن الأقسام في الملف بعدد الأوامر الفعلي، فـ ٩ = ٩ معناها مفيش أمر وقع من الملف.
- الوصف: من غير ملفات المساعدة، [[Get-Help]] بيرجّع object الـ Synopsis بتاعه هو سطر الاستخدام نفسه. فالشرط بيكشف ده ويكتب «مفيش وصف» بدل ما يكرر السطر مرتين. وعلى جهاز متحمّل عليه المساعدة بيكتب الجملة الحقيقية (زي [[Gets the services on the computer.]]).
- المسافة الأربعة: Markdown بيعتبر أي سطر قدامه ٤ مسافات code block، فمش محتاجين علامات fence.

**غلطة حصلت وأنا ببنيه:** أول نسخة كانت [[Get-Command -Noun $Word -CommandType Cmdlet, Function]]، ووقعت:

~~~text الناتج (7.7 و 5.1)
Get-Command: Parameter set cannot be resolved using the specified named parameters.
~~~

[[-Noun]] في مجموعة parameters و [[-CommandType]] في مجموعة تانية (زي تمرين [[Get-Process -Name -Id]]). الحل: فلتر النوع بعدها بـ [[Where-Object CommandType -in Cmdlet, Function]]. والسكربت وقتها كمّل وقال «مفيش أوامر» لأن [[-ErrorAction SilentlyContinue]] سكّت الخطأ، فخلّي بالك: السكوت هنا خبّى السبب الحقيقي.

**ومن الآخر:** أي كلمة مالهاش أوامر ([[Nothing]]) بتطبع تحذير وتخرج بـ [[1]] ومبتعملش ملف.` },
        { lvl: 'متوسط', t: R`بوابة قبل التنفيذ`, what: R`دالة بتاخد اسم أمر و parameters، تشغّله بـ [[-WhatIf]] الأول وتطبع اللي هيحصل، وتسألك تكمّل ولا لأ. أول حاجة تحطها في [[$PROFILE]] بتاعك. من دروس ٤ و ٨.`, done: R`[[Invoke-Safely Remove-Item @{ Path = '*.tmp' }]] بيطبع سطور [[What if]] ويسألك. لو رديت لأ كل الملفات لسه موجودة، ولو آه بتتمسح. وأمر مش بيدعم [[-WhatIf]] (زي [[Set-StrictMode]]) بيترفض برسالة بدل ما يتنفّذ على طول.`, sol: R`**هتشوف إيه:** البوابة بتشغّل الأمر بـ [[-WhatIf]] الأول وتطبع اللي هيحصل، وبعدين تسألك. «لأ» = مفيش حاجة اتغيّرت، «آه» = اتنفّذ. وأمر مالوش [[-WhatIf]] بيترفض من الأول.

~~~powershell Invoke-Safely.ps1
function Invoke-Safely {
    param(
        [Parameter(Mandatory)][string]$Command,
        [hashtable]$Params = @{}
    )
    $cmd = Get-Command $Command -ErrorAction Stop
    if (-not $cmd.Parameters.ContainsKey('WhatIf')) {
        Write-Warning "$($cmd.Name) مالوش -WhatIf، فمش هشغّله من البوابة. جرّبه على نسخة الأول."
        return
    }
    & $cmd @Params -WhatIf
    $answer = Read-Host 'أكمّل؟ (y/n)'
    if ($answer -eq 'y') { & $cmd @Params; 'اتنفّذ.' } else { 'اتلغى، ومفيش حاجة اتغيّرت.' }
}
~~~

**التجربة:** عشان التجربة تتكرر من غير ما أكتب بإيدي، عرّفت [[Read-Host]] مزيّفة بترد من لستة ([[n]] الأول وبعدين [[y]]). الـ function اللي بنفس اسم cmdlet بتكسبه في ترتيب البحث (درس [[Get-Alias]])، ومتحطهاش في البروفايل طبعًا.

~~~powershell
. .\Invoke-Safely.ps1
'1' | Set-Content a.tmp; '2' | Set-Content b.tmp; 'keep' | Set-Content keep.txt
$script:answers = [System.Collections.Queue]::new(@('n', 'y'))
function Read-Host { param($Prompt) $a = $script:answers.Dequeue(); "$__{Prompt}: $a" | Out-Host; $a }

Invoke-Safely Remove-Item @{ Path = '*.tmp' }
"بعد لأ: " + (@(Get-ChildItem *.tmp).Name -join ', ')
Invoke-Safely Remove-Item @{ Path = '*.tmp' }
"بعد آه: " + @(Get-ChildItem *.tmp).Count + " tmp، و keep.txt موجود: " + (Test-Path keep.txt)
Invoke-Safely Set-StrictMode @{ Version = 'Latest' }
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\a.tmp".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\b.tmp".
أكمّل؟ (y/n): n
اتلغى، ومفيش حاجة اتغيّرت.
بعد لأ: a.tmp, b.tmp
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\a.tmp".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\b.tmp".
أكمّل؟ (y/n): y
اتنفّذ.
بعد آه: 0 tmp، و keep.txt موجود: True
WARNING: Set-StrictMode مالوش -WhatIf، فمش هشغّله من البوابة. جرّبه على نسخة الأول.
~~~

**كل حتة بتعمل إيه:**
- [[@Params]] (splatting): الـ hashtable بيتفك لـ parameters، فـ [[@{ Path = '*.tmp' }]] = [[-Path *.tmp]]. ونفس الـ hashtable بيتبعت مرتين: مرة مع [[-WhatIf]] ومرة من غيره، فاللي اتعرض هو بالظبط اللي اتنفّذ.
- [[& $cmd]]: بنشغّل الـ object اللي رجع من [[Get-Command]] مش النص، فلو الاسم alias بيشتغل الأمر الأصلي.
- الرفض قبل التشغيل: [[Set-StrictMode]] لو اتبعتله [[-WhatIf]] هيقع، ولو اتشغّل من غيره هيغيّر الجلسة من غير ما يسألك. الاتنين وحشين، فالبوابة بترفض.
- [[-eq 'y']]: أي رد غير [[y]] (حتى Enter فاضي) = إلغاء. الافتراضي الآمن هو «لأ».

**عشان تحطها في [[$PROFILE]]:** انسخ الـ function بس (من غير الـ Read-Host المزيّفة) لآخر ملف البروفايل. ماجرّبتش الكتابة في البروفايل الحقيقي هنا.

**الغلطة الشائعة:** تخلي الدالة تاخد الأمر كنص واحد ([[Invoke-Safely "Remove-Item *.tmp"]]) وتشغّله بـ [[Invoke-Expression]]: أي مسافة أو علامة تنصيص في المسار بتبوّظه، وأي نص جاي من برا بيتنفّذ كأوامر.` },
        { lvl: 'كبير', t: R`مفسّر الأخطاء`, what: R`أمر [[why]] بيقرا آخر خطأ في [[$Error]] ويطبع شرح بالعربي: النوع، والكود، والسطر، ونصيحة حسب النوع ([[ItemNotFoundException]]: اتأكد من المسار بـ [[Test-Path]]، [[ParameterBindingException]]: يطبع [[-Syntax]] بتاع الأمر نفسه، [[UnauthorizedAccessException]]: صلاحيات أو أدمن، [[CommandNotFoundException]]: يدوّر بـ [[Get-Command]] على أسامي شبهه). جدول النصايح في hashtable، وكل شرح بيتسجل في لوج. من كل دروس الوحدة.`, done: R`٤ أخطاء مقصودة بيطلّعوا ٤ نصايح مختلفة، و [[Get-Itme]] (غلط إملائي) بيقترح [[Get-Item]]. لو [[$Error]] فاضي بيقول «مفيش أخطاء». فيه [[test.ps1]] بيعمل الأخطاء الأربعة ويتأكد إن النوع اتعرف صح ويخرج بـ ٠. واللوج فيه سطر لكل مرة اتنادى.`, ext: R`زوّد نوع جديد كل ما تقابل خطأ مش متغطّي، وخلي [[why -Last 5]] يشرح آخر ٥، وحطه في [[$PROFILE]] عشان يبقى معاك في كل نافذة.`, sol: R`**هتشوف إيه:** بعد أي خطأ تكتب [[why]] فيطلّعلك النوع والكود والسطر ونصيحة بالعربي حسب النوع. والغلط الإملائي في اسم أمر بيقترح الاسم الصح. وفيه [[test.ps1]] بيعمل ٤ أخطاء ويتأكد إن كل واحد اتعرف صح.

**شجرة الملفات:**

~~~text
why\
├── why.ps1     الأمر why وجدول النصايح ودالة المسافة بين الكلمتين
├── test.ps1    ٤ أخطاء مقصودة، ويخرج بعدد اللي فشل (0 = كله تمام)
└── why.log     بيتعمل لوحده: سطر لكل مرة why اتنادى
~~~

**ترتيب البناء:** (١) [[why]] اللي بيطبع النوع والكود والسطر بس، (٢) جدول النصايح كـ hashtable، (٣) دالة [[Get-Distance]] للاقتراح، (٤) اللوج، (٥) [[test.ps1]].

~~~powershell why.ps1
# why.ps1 — حمّله بـ  . .\why.ps1  وبعدين اكتب why بعد أي خطأ
$script:WhyLog = Join-Path $PSScriptRoot 'why.log'

function Get-Distance([string]$a, [string]$b) {
    # Levenshtein: أقل عدد تعديلات حرف عشان a تبقى b
    $d = New-Object 'int[,]' ($a.Length + 1), ($b.Length + 1)
    for ($i = 0; $i -le $a.Length; $i++) { $d[$i, 0] = $i }
    for ($j = 0; $j -le $b.Length; $j++) { $d[0, $j] = $j }
    for ($i = 1; $i -le $a.Length; $i++) {
        for ($j = 1; $j -le $b.Length; $j++) {
            $cost = [int]($a[$i - 1] -ne $b[$j - 1])
            # في 5.1 مينفعش $d[x, y] جوه أقواس method، فنطلّعهم في متغيرات الأول
            $del = $d[($i - 1), $j] + 1
            $ins = $d[$i, ($j - 1)] + 1
            $sub = $d[($i - 1), ($j - 1)] + $cost
            $d[$i, $j] = [math]::Min([math]::Min($del, $ins), $sub)
        }
    }
    $d[$a.Length, $b.Length]
}

$script:WhyTips = @{
    ItemNotFoundException       = { param($e) "المسار مش موجود. اتأكد منه الأول: Test-Path '$($e.TargetObject)'" }
    ParameterBindingException   = { param($e)
        $n = $e.InvocationInfo.MyCommand.Name
        "اسم parameter أو قيمته غلط. الشكل الصح لـ $__{n}:$__btn" + (Get-Command $n -Syntax).Trim() }
    UnauthorizedAccessException = { param($e) 'الملف أو الفولدر محمي: محتاج صلاحية مش معاك (نافذة أدمن، أو صاحب الملف).' }
    CommandNotFoundException    = { param($e)
        $bad = "$($e.TargetObject)"
        $near = Get-Command -CommandType Cmdlet, Function, Alias |
            Where-Object { (Get-Distance $_.Name.ToLower() $bad.ToLower()) -le 2 } |
            Select-Object -ExpandProperty Name -Unique
        if ($near) { "مفيش أمر اسمه $bad. قصدك: " + ($near -join ' أو ') + '؟' }
        else { "مفيش أمر اسمه $bad. دوّر: Get-Command *$($bad.Split('-')[-1])*" } }
}

function why {
    param([int]$Index = 0)
    if ($global:Error.Count -eq 0) { 'مفيش أخطاء في الجلسة دي.'; return }
    $e = $global:Error[$Index]
    if ($e -isnot [System.Management.Automation.ErrorRecord]) { $e = $e.ErrorRecord }
    $type = $e.Exception.GetType().Name
    $tip = if ($script:WhyTips.ContainsKey($type)) { & $script:WhyTips[$type] $e } else { 'نوع مش في الجدول: اقرا Get-Error للتفاصيل.' }
    $r = [pscustomobject]@{
        Type = $type
        Id   = $e.FullyQualifiedErrorId
        Line = $e.InvocationInfo.ScriptLineNumber
        Code = "$($e.InvocationInfo.Line)".Trim()
        Tip  = $tip
    }
    '{0:yyyy-MM-dd HH:mm:ss}  {1}  {2}' -f (Get-Date), $type, $r.Id | Add-Content $script:WhyLog -Encoding utf8
    $r
}
~~~

~~~powershell test.ps1
# test.ps1 — بيعمل ٤ أخطاء ويتأكد إن why عرف نوع كل واحد
. "$PSScriptRoot\why.ps1"
$cases = @(
    @{ Expect = 'ItemNotFoundException';       Run = { Get-Item C:\nope -ErrorAction Stop } }
    @{ Expect = 'ParameterBindingException';   Run = { Get-ChildItem -Depht 1 } }
    @{ Expect = 'UnauthorizedAccessException'; Run = { Get-Content C:\Windows\System32\config\SAM -ErrorAction Stop } }
    @{ Expect = 'CommandNotFoundException';    Run = { Get-Itme C:\Windows } }
)
$fail = 0
foreach ($c in $cases) {
    try { & $c.Run } catch { }
    $r = why
    $ok = $r.Type -eq $c.Expect
    if (-not $ok) { $fail++ }
    '{0}  {1}' -f $(if ($ok) { 'PASS' } else { 'FAIL' }), $c.Expect
}
"$($cases.Count - $fail)/$($cases.Count) passed"
exit $fail
~~~

**التشغيل** (من ملف، عشان أرقام السطور):

~~~powershell
$global:Error.Clear()
. .\why.ps1
why
try { Get-Itme C:\Windows } catch { }
why | Format-List
try { Get-ChildItem -Depht 1 } catch { }
(why).Tip
& (Get-Process -Id $PID).Path -NoProfile -File .\test.ps1
"test exit: $LASTEXITCODE"
"log lines: " + @(Get-Content .\why.log).Count
~~~

~~~text الناتج (PowerShell 7.7)
مفيش أخطاء في الجلسة دي.

Type : CommandNotFoundException
Id   : CommandNotFoundException
Line : 4
Code : try { Get-Itme C:\Windows } catch { }
Tip  : مفيش أمر اسمه Get-Itme. قصدك: Get-Item؟

اسم parameter أو قيمته غلط. الشكل الصح لـ Get-ChildItem:
Get-ChildItem [[-Path] <string[]>] [[-Filter] <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-Depth <uint>] [-Force] [-Name] [-Attributes <FlagsExpression[FileAttributes]>] [-FollowSymlink] [-Directory] [-File] [-Hidden] [-ReadOnly] [-System] [<CommonParameters>]

Get-ChildItem [[-Filter] <string>] -LiteralPath <string[]> [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-Depth <uint>] [-Force] [-Name] [-Attributes <FlagsExpression[FileAttributes]>] [-FollowSymlink] [-Directory] [-File] [-Hidden] [-ReadOnly] [-System] [<CommonParameters>]
PASS  ItemNotFoundException
PASS  ParameterBindingException
PASS  UnauthorizedAccessException
PASS  CommandNotFoundException
4/4 passed
test exit: 0
log lines: 6
~~~

**في 5.1:** نفس النتيجة ([[4/4 passed]] و [[test exit: 0]])، وسطور الـ syntax فيها [[-UseTransaction]] و [[uint32]].

~~~text why.log (بعد التشغيل)
2026-12-23 16:13:39  CommandNotFoundException  CommandNotFoundException
2026-12-23 16:13:39  ParameterBindingException  NamedParameterNotFound,Microsoft.PowerShell.Commands.GetChildItemCommand
2026-12-23 16:13:39  ItemNotFoundException  PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand
2026-12-23 16:13:40  ParameterBindingException  NamedParameterNotFound,Microsoft.PowerShell.Commands.GetChildItemCommand
2026-12-23 16:13:40  UnauthorizedAccessException  ItemExistsUnauthorizedAccessError,Microsoft.PowerShell.Commands.GetContentCommand
2026-12-23 16:13:42  CommandNotFoundException  CommandNotFoundException
~~~

**كل حتة بتعمل إيه:**
- **جدول النصايح:** hashtable المفتاح فيه اسم نوع الـ Exception والقيمة scriptblock بياخد الخطأ. نوع جديد = سطر جديد في الجدول، من غير ما تلمس [[why]]. وأي نوع مش في الجدول بيقول «اقرا Get-Error» بدل ما يقع.
- **الاقتراح:** [[Get-Distance]] بتحسب أقل عدد تعديلات حرف بين كلمتين ([[Get-Itme]] و [[Get-Item]] = ٢: حرفين اتبدّلوا). وبنقارن بكل الأوامر ونسيب اللي مسافتها ٢ أو أقل.
- **[[$global:Error]]:** لأن [[why]] جوه ملف بيتحمّل بـ dot-source، فبنقرا أخطاء الجلسة كلها صراحة.
- **[[ErrorRecord]]:** أحيانًا [[$Error]] بيبقى فيه Exception مش ErrorRecord (لما حد يعمل throw لـ exception)، فبناخد [[.ErrorRecord]] منه.
- **test.ps1:** بيخرج بعدد الحالات اللي فشلت، فـ [[exit 0]] = كله تمام، وأي CI يقدر يقرا ده. واتشغّل في process جديدة بـ [[(Get-Process -Id $PID).Path]] عشان يستخدم نفس نسخة PowerShell اللي انت فيها (7 أو 5.1).
- **اللوج:** ٦ سطور: ٢ من [[why]] اللي في الجلسة، و ٤ من الاختبار.

**غلطة كبيرة حصلت وأنا ببنيه:** أول نسخة من [[Get-Distance]] كانت بتحسب كله في سطر واحد: [[[math]::Min([math]::Min(...))]] وجوه الأقواس [[$d]] بفهرسين. في 7 اشتغلت، وفي 5.1 الملف كله ماتحمّلش:

~~~text الناتج (5.1)
At C:\Users\student\lab\why.ps1:12 char:61
+             $d[$i, $j] = [math]::Min([math]::Min($d[($i - 1), $j] + 1 ...
+                                                             ~
Missing ']' after array index expression.
~~~

وبعدها كل [[why]] طلع [[The term 'why' is not recognized]] والاختبار طلع [[0/4 passed]]. السبب إن parser بتاع 5.1 بيقرا الفاصلة اللي جوه الفهرس على إنها فاصلة بين arguments الـ method. ده بيحصل حتى في أبسط شكل:

~~~powershell
$d = New-Object 'int[,]' 2, 2
$d[1, 1] = 7
"plain: " + $d[1, 1]
"in method: " + [math]::Min($d[1, 1] + 1, 100)
~~~

~~~text الناتج
7.7:  plain: 7
      in method: 8
5.1:  Missing ']' after array index expression.  (الملف كله مبيشتغلش، حتى السطر الأول)
~~~

الحل: طلّع القيم في متغيرات ([[$del]] و [[$ins]] و [[$sub]]) وبعدين نادي [[Min]] عليهم، وده اللي في الكود فوق. والدرس: أي سكربت لازم يمشي في 5.1، جرّبه هناك؛ الـ parse error بيوقف الملف كله مش السطر بس.` },
        { lvl: 'فكرة', t: R`اتعلم موديول لوحدك`, what: R`اختار موديول على جهازك عمرك ما استخدمته (شوف [[Get-Module -ListAvailable]]، زي [[NetTCPIP]] أو [[ScheduledTasks]] أو [[Defender]])، واتعلمه بالدورة بس: الأفعال اللي فيه، والـ syntax، وجرّب بـ [[-WhatIf]]. وبعدين ابني بيه أداة صغيرة بتحل مشكلة عندك انت.`, done: R`عندك ملف ملاحظات فيه كل أمر استخدمته وإزاي وصلتله (أنهي [[Get-Command]] وأنهي سطر syntax)، والأداة بتشتغل، وأي أمر فيها بيغيّر حاجة اتجرّب بـ [[-WhatIf]] الأول.`, ext: R`حوّل الملاحظات لدليل للي بعدك، واعمل للأداة parameters بـ [[ValidateSet]] عشان يبقى فيها إكمال، وشاركها مع حد بيستخدم نفس الموديول.`, sol: R`**نسخة نموذجية:** اخترت موديول [[NetTCPIP]] (موجود في أي ويندوز)، والأداة [[Get-PortOwner]]: «مين ماسك البورت ده؟». دي مشكلة حقيقية: سيرفر مش راضي يقوم لأن البورت محجوز.

**ملف الملاحظات** ([[notes.md]]، إزاي وصلت لكل أمر):

~~~text notes.md
1. Get-Command -Module NetTCPIP | Group-Object Verb
   15 Get و 9 Set و 4 New و 4 Remove: موديول قراية أكتر منه تغيير.
2. Get-Command -Module NetTCPIP -Verb Get  →  Get-NetTCPConnection (الاسم واضح)
3. Get-Command Get-NetTCPConnection -Syntax
   [[-LocalPort] <ushort[]>] و [-State <State[]>] و [-OwningProcess <uint[]>]
   يعني: أفلتر بالبورت والحالة، والناتج فيه رقم الـ process.
4. Get-Process -Id <OwningProcess>  →  اسم البرنامج.
5. أي Set-Net* اتجرّب بـ -WhatIf الأول.
~~~

**الأداة والتجربة:**

~~~powershell portowner.ps1
Get-Command -Module NetTCPIP | Group-Object Verb | Sort-Object Count -Descending | Select-Object Count, Name
(Get-Command Get-NetTCPConnection -Syntax).Trim().Split("$__btn")[0]
function Get-PortOwner {
    param([Parameter(Mandatory)][int]$Port)
    $c = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    if (-not $c) { "مفيش حد بيسمع على $Port"; return }
    foreach ($x in $c) {
        $p = Get-Process -Id $x.OwningProcess -ErrorAction SilentlyContinue
        [pscustomobject]@{ Port = $x.LocalPort; Address = $x.LocalAddress; PID = $x.OwningProcess; Process = $p.ProcessName }
    }
}
# نجرّب على بورت إحنا فاتحينه
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45917); $l.Start()
Get-PortOwner 45917 | Format-Table -AutoSize
"PID بتاع النافذة دي: " + ($PID -eq (Get-NetTCPConnection -LocalPort 45917 -State Listen).OwningProcess)
$l.Stop()
Get-PortOwner 45917
# أي أمر بيغيّر: اتجرّب بـ WhatIf الأول
$lo = 'Loopback Pseudo-Interface 1'
Set-NetIPInterface -InterfaceAlias $lo -AddressFamily IPv4 -InterfaceMetric 5 -WhatIf
"metric لسه: " + (Get-NetIPInterface -InterfaceAlias $lo -AddressFamily IPv4).InterfaceMetric
~~~

~~~text الناتج (PowerShell 7.7)
Count Name
----- ----
   15 Get
    9 Set
    4 New
    4 Remove
    1 Find
    1 Test
Get-NetTCPConnection [[-LocalAddress] <string[]>] [[-LocalPort] <ushort[]>] [-RemoteAddress <string[]>] [-RemotePort <ushort[]>] [-State <State[]>] [-AppliedSetting <AppliedSetting[]>] [-OwningProcess <uint[]>] [-CreationTime <datetime[]>] [-OffloadState <OffloadState[]>] [-CimSession <CimSession[]>] [-ThrottleLimit <int>] [-AsJob] [<CommonParameters>]

 Port Address     PID Process
 ---- -------     --- -------
45917 127.0.0.1 34064 pwsh

PID بتاع النافذة دي: True
مفيش حد بيسمع على 45917
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 1 -AddressFamily IPv4 -Store Active"
metric لسه: 75
~~~

**في 5.1:** نفس الكلام، والـ process اسمها [[powershell]]، والأنواع في الـ syntax [[uint16]] و [[uint32]].

**ليه التصميم ده:**
- التجربة على بورت **انت** فاتحه ([[TcpListener]] على 127.0.0.1)، فالنتيجة متوقعة: لازم ترجع نافذتك انت، والسطر التالت أكّد ده ([[True]]). وبعد [[Stop()]] الأداة قالت «مفيش حد». كده اختبرت الحالتين من غير ما تعتمد على برامج الجهاز.
- [[-State Listen]]: من غيرها هتلاقي كمان الاتصالات الخارجة اللي صادف البورت المحلي بتاعها نفس الرقم.
- الأداة بترجّع objects مش نص، فتقدر [[Stop-Process -Id (Get-PortOwner 3000).PID -WhatIf]].
- الأمر اللي بيغيّر ([[Set-NetIPInterface]]) اتجرّب بـ [[-WhatIf]] على الـ loopback، والـ metric فضل [[75]] زي ما هو.

**الغلطة الشائعة:** تختار موديول وتبدأ بأوامر [[Set]] و [[Remove]] عشان «تفهمه». ابدأ بالـ [[Get]] كلها، وبعدين جرّب أي تغيير بـ [[-WhatIf]] على حاجة مش مهمة زي الـ loopback.` },
      ],
      n: R`مش هتحفظ ٥٠٠ أمر. هتحفظ الدورة اللي بتوصلك لأي أمر: تترجم المهمة لفعل واسم، تصطاد الأمر، تقرا شكله، تجرّبه من غير ما ينفّذ، وتفهم الخطأ لو وقع`,
      items: [
        {
          cmd: "الطريقة: من مهمة لأمر",
          pre: ["ps/Verb-Noun", "ps/Get-Command", "ps/Get-Help"],
          ref: [
            { t: "Microsoft Learn: Get-Verb", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-verb" },
            { t: "Microsoft Learn: Get-Command", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command" },
            { t: "Microsoft Learn: about_Command_Syntax", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_syntax" },
            { t: "Microsoft Learn: Get-CimClass", url: "https://learn.microsoft.com/en-us/powershell/module/cimcmdlets/get-cimclass" },
          ],
          title: "عندك مهمة ومش عارف الأمر؟ دي الدورة",
          learn: R`الدورة اللي بتوصلك من «عايز أعمل كذا» لاسم أمر حقيقي، من غير جوجل.`,
          out: R`تعرف تبدأ البحث عن أي أمر صح من أول مرة.`,
          use: {
            prog: R`أول حاجة بتعملها في مكتبة جديدة هي نفس الدورة: إيه الفعل اللي انت عايزه، وإيه الاسم اللي المكتبة بتسميه بيه.`,
            cs: R`الـ discoverability صفة في تصميم الأنظمة: نظام كويس بيخليك تلاقي اللي محتاجه من جواه، مش من بره.`,
          },
          desc: R`أي مهمة في PowerShell بتتحل بنفس الخمس خطوات: ترجم المهمة لـ **فعل + اسم**، اصطاد الأمر بـ [[Get-Command]]، اقرا شكله بـ [[-Syntax]]، جرّبه بـ [[-WhatIf]]، وبصّ على الناتج. الدرس ده الدورة نفسها على مهمة حقيقية.

المهمة: «عايز أوقّف خدمة الطابعة». مفيش حاجة تحفظها هنا، فيه طريقة تمشي عليها.

**الخطوة ١ — المهمة بقت فعل واسم.** «أوقّف» فعل، و «خدمة» اسم. PowerShell كل أوامره بالشكل ده ([[Verb-Noun]])، والفعل من قايمة مقفولة تشوفها بـ [[Get-Verb]]. فعل الإيقاف المعتمد [[Stop]].

**الخطوة ٢ — اصطاد الأمر.** [[Get-Command -Noun Service]] بيطلّع كل الأوامر اللي بتشتغل على الخدمات. مش محتاج تعرف الاسم الكامل، محتاج تعرف نص الاسم.

**الخطوة ٣ — اقرا شكله.** [[Get-Command Stop-Service -Syntax]] بيطبع سطر الاستخدام: الـ parameters وأنواعها وإيه اللي إجباري.

**الخطوة ٤ — جرّب من غير ما تنفّذ.** [[-WhatIf]] بيطبع «كنت هعمل كذا» وميعملش. دي أهم عادة: تجرّب الأول على الحقيقي من غير خسارة.

**الخطوة ٥ — اتأكد.** بعد ما تنفّذ، شوف الحالة بنفسك ([[Get-Service]]) بدل ما تفترض إنه نجح.

والخطوة الزيادة لما تحتاج تطلّع تفاصيل من الناتج: [[Get-Member]] بيوريك الـ object راجع فيه إيه بالظبط (درس «Get-Member»).`,
          example: R`Get-Verb | Where-Object Verb -like 'St*'
Get-Command -Noun Service
Get-Command Stop-Service -Syntax
Stop-Service -Name Spooler -WhatIf
Get-Service -Name Spooler`,
          try: R`امشي بنفس الدورة على مهمة تانية: «عايز أقفل برنامج شغّال». الفعل إيه؟ والاسم إيه؟ اصطاد الأمر بـ [[Get-Command -Noun Process]]، واقرا [[-Syntax]] بتاعه، وجرّب بـ [[-WhatIf]] على [[notepad]].`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** امشي الدورة على «عايز أعرف الـ IP بتاعي»: الفعل إيه والاسم إيه؟ ودوّر بـ [[Get-Command -Noun *IPAddress*]].`, done: R`لقيت [[Get-NetIPAddress]] في القايمة جنب [[New-NetIPAddress]] و [[Set-NetIPAddress]]، وعرفت إن [[Get]] هو اللي بيقرا بس، و [[Get-NetIPAddress -AddressFamily IPv4]] طلّع عنوانك.`, sol: R`**الدورة:** «أعرف» = قراية بس، فالفعل [[Get]]. والحاجة اللي عايزها «عنوان IP»، فالاسم فيه [[IPAddress]]. مش متأكد من الاسم بالظبط؟ حط نجوم حواليه.

~~~powershell
Get-Command -Noun *IPAddress* | Format-Table CommandType, Name, Source -AutoSize
Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.PrefixOrigin -eq 'Dhcp' -or $_.InterfaceAlias -like 'Loopback*' } |
    Format-Table InterfaceAlias, IPAddress, PrefixOrigin -AutoSize
~~~

~~~text الناتج (7.7 و 5.1، العنوان بيتغيّر من جهاز لجهاز)
CommandType Name                                      Source
----------- ----                                      ------
   Function Get-NetIPAddress                          NetTCPIP
   Function New-NetIPAddress                          NetTCPIP
   Function Remove-NetIPAddress                       NetTCPIP
   Function Remove-NetworkSwitchEthernetPortIPAddress NetworkSwitchManager
   Function Set-NetIPAddress                          NetTCPIP
   Function Set-NetworkSwitchEthernetPortIPAddress    NetworkSwitchManager

InterfaceAlias              IPAddress    PrefixOrigin
--------------              ---------    ------------
Wi-Fi                       192.168.1.65         Dhcp
Loopback Pseudo-Interface 1 127.0.0.1       WellKnown
~~~

**ليه كده:** القايمة فيها ٤ أفعال لنفس الاسم: [[Get]] بيقرا، و [[New]] و [[Set]] و [[Remove]] بيغيّروا. فمن غير ما تفتح ولا صفحة مساعدة عرفت إن [[Get-NetIPAddress]] هو الآمن. والأمرين بتوع [[NetworkSwitchManager]] بيدوّروا على سويتشات شبكة في الداتا سنتر، والـ Source بيقولك كده.

**ليه الفلتر:** [[Get-NetIPAddress -AddressFamily IPv4]] لوحده طلّع عندنا ١٠ عناوين: كروت Hyper-V و VPN وعناوين [[169.254.x.x]] (يعني الكارت مخدش عنوان من الراوتر). العنوان اللي جالك من الراوتر بيبقى [[PrefixOrigin]] بتاعه [[Dhcp]].

**الغلطة الشائعة:** تكتب [[Get-Command -Noun IPAddress]] من غير نجوم، فيطلع [[Get-NetIPAddress]] مش موجود في القايمة لأن الاسم الكامل [[NetIPAddress]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** المهمة: «عايز أضغط فولدر في zip». امشي الخمس خطوات كلها لحد [[-WhatIf]]، من غير ما تفتح جوجل.`, done: R`وصلت لـ [[Compress-Archive]] من [[Get-Command -Noun *Archive*]]، وعرفت من [[-Syntax]] إن [[-DestinationPath]] اللي بتحدد اسم الـ zip، و [[-WhatIf]] طبع سطر [[What if]] و [[Test-Path]] على اسم الـ zip بيطبع False.`, sol: R`**الخطوات الخمسة:** الفعل (أضغط = [[Compress]])، الاسم ([[Archive]])، اصطاد الأمر، اقرا شكله، جرّبه بـ [[-WhatIf]].

~~~powershell
New-Item -ItemType Directory app | Out-Null
'hello' | Set-Content app\a.txt
Get-Command -Noun *Archive* | Format-Table CommandType, Name, Version, Source -AutoSize
Get-Command Compress-Archive -Syntax
Compress-Archive -Path .\app -DestinationPath .\app.zip -WhatIf
Test-Path .\app.zip
~~~

~~~text الناتج (PowerShell 7.7، سطور -Syntax اتقصت لأول واحد)
CommandType Name             Version Source
----------- ----             ------- ------
   Function Compress-Archive 1.2.7   Microsoft.PowerShell.Archive
   Function Compress-Archive 1.0.1.0 Microsoft.PowerShell.Archive
   Function Expand-Archive   1.2.7   Microsoft.PowerShell.Archive
   Function Expand-Archive   1.0.1.0 Microsoft.PowerShell.Archive

Compress-Archive [-Path] <string[]> [-DestinationPath] <string> [-CompressionLevel <string>] [-PassThru] [-WhatIf] [-Confirm] [<CommonParameters>]
...
What if: Performing the operation "Compress-Archive" on target "C:\Users\student\lab\app".
False
~~~

**في 5.1:** الأمرين بيطلعوا مرة واحدة بس (نسخة [[1.0.1.0]])، وسطر الاستخدام مفيهوش [[-PassThru]]. والباقي زي ما هو.

**ليه كده:** [[-Syntax]] بيقول إن [[-DestinationPath]] تاني parameter بالموقع، وهو اللي بيحدد اسم الـ zip. و [[-WhatIf]] طبع سطر [[What if]] ومعملش الملف، و [[Test-Path]] أكّد بـ [[False]].

**حاجة غريبة في 7.7:** كل أمر طالع مرتين. ده لأن عندك نسختين من الموديول: [[1.2.7]] اللي جاية مع PowerShell 7، و [[1.0.1.0]] بتاعة ويندوز (PowerShell 7 بيشوف فولدر موديولات ويندوز كمان). اللي بيشتغل لما تكتب الاسم هو الأحدث.

**الغلطة الشائعة:** تجرّب [[Compress-Archive]] على طول من غير [[-WhatIf]]، ولو الاسم موجود قبل كده بيقع، ولو حطيت [[-Force]] بيكتب فوقه.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** المهمة: «الجهاز اتعمله restart آخر مرة إمتى؟». جرّبها في PowerShell 7 وفي 5.1، ولو الدورة مجابتش أمر، دوّر بالاسم في CIM ([[Get-CimInstance]] من وحدة «تحكّم في جهازك»).`, done: R`في 7 [[Get-Command *uptime*]] بيلاقي [[Get-Uptime]] و [[Get-Uptime -Since]] بيدّيك وقت التشغيل. في 5.1 مبيلاقيش حاجة، فبتوصل لـ [[(Get-CimInstance Win32_OperatingSystem).LastBootUpTime]]. والاتنين بيدّوا نفس الوقت تقريبًا (فرق ثواني).`, sol: R`~~~powershell
"PowerShell $($PSVersionTable.PSVersion)"
Get-Command *uptime* | Format-Table CommandType, Name, Source -AutoSize
"found: " + @(Get-Command *uptime*).Count
$cim = (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
"CIM  : $cim"
if (Get-Command Get-Uptime -ErrorAction SilentlyContinue) {
    $up = Get-Uptime -Since
    "Since: $up"
    "diff seconds: " + [math]::Round([math]::Abs(($up - $cim).TotalSeconds), 1)
}
~~~

~~~text الناتج (PowerShell 7.7)
PowerShell 7.7.1

CommandType Name       Source
----------- ----       ------
     Cmdlet Get-Uptime Microsoft.PowerShell.Utility

found: 1
CIM  : 12/23/2026 14:39:07
Since: 12/23/2026 14:39:07
diff seconds: 0.1
~~~

~~~text الناتج (PowerShell 5.1)
PowerShell 5.1.26100.10248
found: 0
CIM  : 12/23/2026 14:39:07
~~~

**ليه كده:** [[Get-Uptime]] اتضاف في PowerShell 6، فـ 5.1 مالقاش حاجة بالاسم ده. لما الدورة متجيبش أمر، الخطوة اللي بعدها إنك تدوّر في CIM: كلاس [[Win32_OperatingSystem]] فيه [[LastBootUpTime]]، وده شغال في النسختين. والفرق بينهم عُشر ثانية، يعني الاتنين بيقروا نفس المعلومة.

**الـ if:** [[Get-Command Get-Uptime -ErrorAction SilentlyContinue]] بيرجّع لا شيء في 5.1 فالـ if بيتخطّى، فالسكربت نفسه شغال في النسختين من غير error. دي طريقة تكتب بيها سكربت واحد يمشي في الاتنين.

**الغلطة الشائعة:** تفتكر إن «مفيش أمر» معناه «مينفعش». الأمر مش موجود، بس المعلومة موجودة في CIM أو في .NET.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** زميلك خمّن [[Get-Services]] و [[Kill-Process]]. شغّل الاتنين، وبعدين امشي الدورة ([[Get-Command -Noun Service]] و [[Get-Command -Noun Process]]) لحد ما توصل للأسامي الصح، وجرّب الإيقاف على نافذتك انت بس بـ [[Stop-Process -Id $PID -WhatIf]].`, done: R`الاتنين بيطلعوا [[is not recognized]]، والصح [[Get-Service]] (الاسم مفرد) و [[Stop-Process]] (Kill مش فعل معتمد)، و [[-WhatIf]] طبع [[What if: Performing the operation "Stop-Process" on target "pwsh (...)"]] والنافذة لسه مفتوحة.`, sol: R`~~~powershell
Get-Services
Kill-Process
Get-Command -Noun Service | Select-Object -ExpandProperty Name
Get-Command -Noun Process | Select-Object -ExpandProperty Name
Stop-Process -Id $PID -WhatIf
"still alive: $PID"
~~~

~~~text الناتج (PowerShell 7.7)
Get-Services: The term 'Get-Services' is not recognized as a name of a cmdlet, function, script file, or executable program.
Kill-Process: The term 'Kill-Process' is not recognized as a name of a cmdlet, function, script file, or executable program.
Get-Service
New-Service
Remove-Service
Restart-Service
Resume-Service
Set-Service
Start-Service
Stop-Service
Suspend-Service
Debug-Process
Get-Process
Start-Process
Stop-Process
Wait-Process
What if: Performing the operation "Stop-Process" on target "pwsh (23448)".
still alive: 23448
~~~

**في 5.1:** نفس الكلام، بس [[Remove-Service]] مش موجود (اتضاف في 6)، والهدف [[powershell (3244)]]. والرقم هو الـ PID بتاع نافذتك، بيتغيّر كل مرة.

**ليه الاتنين وقعوا:** الأسماء في PowerShell مفرد دايمًا ([[Service]] مش [[Services]])، و [[Kill]] مش فعل معتمد أصلًا ([[Get-Verb Kill]] مبيرجّعش حاجة). الفعل المعتمد للإيقاف [[Stop]]. (وعلى فكرة [[kill]] لوحده من غير اسم موجود: alias لـ [[Stop-Process]] عشان اللي جايين من لينكس، و [[Get-Alias kill]] بيقولك كده.) فلما تخمّن غلط، متخمّنش تاني: اطلب كل الأفعال للاسم ده بـ [[-Noun]].

**ليه [[$PID]]:** ده رقم النافذة اللي انت فاتحها، فالتجربة على نفسك انت بس. و [[-WhatIf]] قالك هيقفل [[pwsh]] ومقفلهاش، والسطر اللي بعده اتطبع.

**الغلطة الشائعة:** تشغّل [[Stop-Process -Name pwsh]] عشان «تجرّب»: ده بيقفل كل نوافذ PowerShell المفتوحة، مش نافذتك بس.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** المهمة «عايز أعرف البرامج اللي بتشتغل مع بداية الويندوز». امشي الدورة، واكتب لزميل ٥ سطور: سطر لكل خطوة فيه الأمر اللي شغّلته فعلًا وليه.`, done: R`الخمس سطور كل واحد فيهم أمر اشتغل عندك، والدورة وصلت لأمر بيقرا بس (زي [[Get-CimInstance Win32_StartupCommand]]) من غير ما تغيّر حاجة، والزميل يقدر يكرر نفس الخطوات على مهمة تانية.`, sol: R`~~~powershell
# 1) الفعل: عايز أقرا بس = Get
# 2) الاسم: Startup
Get-Command -Noun *Startup* | Format-Table CommandType, Name, Source -AutoSize
# 3) مفيش cmdlet، فدوّر في كلاسات CIM
Get-CimClass -ClassName *Startup* | Select-Object -ExpandProperty CimClassName
# 4) شكل الكلاس قبل ما تقراه
(Get-CimClass Win32_StartupCommand).CimClassProperties.Name -join ', '
# 5) اقرا بس
$s = Get-CimInstance Win32_StartupCommand
"count: " + @($s).Count
$s | Where-Object Name -in 'SecurityHealth', 'OneDrive' | Format-Table Name, Location -AutoSize
~~~

~~~text الناتج (7.7 و 5.1، القايمة اتقصت لبرنامج ويندوز واحد)
MSFT_NetServiceSlowStartup
Win32_StartupCommand
Win32_ProcessStartup
Caption, Description, SettingID, Command, Location, Name, User, UserSID
count: 14

Name           Location
----           --------
SecurityHealth HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run
~~~

**الخمس سطور لزميلك (إجابة نموذجية):**

1. «أعرف» = قراية، فالفعل [[Get]]، والحاجة «برامج البداية» فالاسم فيه [[Startup]].
2. [[Get-Command -Noun *Startup*]] مرجّعش ولا أمر، فمفيش cmdlet جاهز للمهمة دي.
3. [[Get-CimClass -ClassName *Startup*]] لقى [[Win32_StartupCommand]]، والاسم واضح إنه هو.
4. [[CimClassProperties.Name]] وراني الأعمدة: [[Name]] و [[Command]] و [[Location]] (المكان اللي البرنامج متسجل فيه).
5. [[Get-CimInstance Win32_StartupCommand]] قرا القايمة من غير ما يغيّر حاجة، عندنا ١٤ برنامج.

**ليه كده:** الخطوة ٢ فشلت، ودي حاجة عادية. الدورة مش بتوعدك بـ cmdlet لكل حاجة؛ بتوعدك بطريق: لو مفيش أمر، CIM فيه كلاسات بأسامي واضحة لأغلب حاجات الجهاز. و [[Get-CimClass]] بيوريك الكلاس قبل ما تقراه.

**الغلطة الشائعة:** تفتكر إن القايمة دي هي كل حاجة بتشتغل مع ويندوز. [[Win32_StartupCommand]] بيقرا مفاتيح Run وفولدر Startup بس، مش المهام المجدولة ولا الخدمات. ودرس [[Win32_StartupCommand]] في وحدة «صيانة وأمان الجهاز» بيكمّل الحتة دي.` },
          ],
          sol: R`الفعل [[Stop]] والاسم [[Process]]، فالأمر [[Stop-Process]].

~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Command -Noun Process

CommandType Name         Version   Source
----------- ----         -------   ------
Cmdlet      Debug-Process 7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Get-Process   7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Start-Process 7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Stop-Process  7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Wait-Process  7.0.0.0  Microsoft.PowerShell.Management
~~~

و [[Stop-Process -Name notepad -WhatIf]] هيطبع سطر «What if» لكل نسخة من notepad مفتوحة، ومش هيقفل حاجة. لو مفيش notepad مفتوح هيطلّع error [[NoProcessFoundForGivenName]]، وده رد صحيح كمان: معناه الأمر شغال والاسم مش موجود.`,
          deep: {
            why: R`الفرق بين حد بيستخدم الترمنال وحد بيخاف منه مش عدد الأوامر اللي حافظها. الفرق إن الأول عنده طريقة يوصل بيها لأي أمر في دقيقة، والتاني بيدوّر في جوجل على أمر جاهز وينسخه من غير ما يفهمه. الدورة دي هي الطريقة.`,
            how: R`الخطوات الخمسة بترد على خمس أسئلة بالترتيب:

1. **الأمر اسمه إيه غالبًا؟** [[Get-Verb]] بيدّيك قايمة الأفعال المعتمدة (حوالي ١٠٠ فعل). الاسم بعدها بيبقى مفرد دايمًا ([[Service]] مش [[Services]]).
2. **موجود ولا لأ؟** [[Get-Command -Noun Service]] أو [[Get-Command *service*]]. لو طلع فاضي يبقى الاسم غلط أو الموديول مش متحمّل.
3. **بياخد إيه؟** [[-Syntax]] بيطبع السطر بدل ما تقرا صفحة كاملة.
4. **هيعمل إيه لو شغّلته؟** [[-WhatIf]]. وده شغال على أي أمر بيغيّر حاجة، تعرفهم بـ [[Get-Command -ParameterName WhatIf]].
5. **نجح؟** شوف بنفسك. [[Get-Service]] بعد [[Stop-Service]]، و [[Test-Path]] بعد [[New-Item]].

وفي النص ده كله: [[Get-Help <الأمر> -Examples]] لو عايز مثال جاهز، و [[Get-Help <الأمر> -Online]] لو ملفات المساعدة مش متحمّلة على جهازك (درس «Get-Help»).`,
            when: "كل مرة تقع في مهمة جديدة. وبالذات قبل ما تنسخ أمر من النت: امشي بالدورة على الأمر اللي نسخته، وهتعرف هو بيعمل إيه قبل ما تدوس Enter.",
            mistakes: R`إنك تبدأ من جوجل بدل [[Get-Command]]. الأمر اللي هتلاقيه في النت ممكن يبقى لنسخة قديمة، أو لموديول مش متسطب عندك، أو لـ bash أصلًا.

وغلطة تانية: تنفّذ وتفترض إنه نجح. PowerShell مش دايمًا بيصرّخ لما حاجة متتعملش.`
          },
          teach: R`## الفكرة

مش هنتعلم أمر. هنتعلم إزاي نوصل لأي أمر. المهمة: **«أوقّف خدمة الطابعة»**. وهنمشي بخمس خطوات، كل واحدة بناتجها الحقيقي من PowerShell 7.7 على ويندوز 11.

---

## ١. [[Get-Verb | Where-Object Verb -like 'St*']]: الفعل اسمه إيه عندهم؟

| الحتة | معناها |
|---|---|
| [[Get-Verb]] | هات قايمة الأفعال المعتمدة في PowerShell |
| [[|]] | الـ pipe: وديها للي بعدها |
| [[Where-Object]] | فلتر: سيب اللي بيحقق الشرط بس |
| [[Verb]] | اسم العمود اللي هنفلتر بيه |
| [[-like]] | مقارنة بنجمة (wildcard) |
| [['St*']] | «أي حاجة بتبدأ بـ St» |

~~~powershell
Get-Verb | Where-Object Verb -like 'St*'
~~~

~~~text الناتج (اتشغّل فعلًا)
Verb  Group     Description
----  -----     -----------
Step  Common    Moves to the next point or resource in a sequence
Start Lifecycle Initiates an operation
Stop  Lifecycle Discontinues an activity
~~~

### نقرا الناتج

- [[Stop]] وصفه [[Discontinues an activity]] (بيوقّف نشاط). ده فعلنا.
- [[Start]] عكسه، هيلزمنا لو عايزين نشغّلها تاني.
- [[Group]] تصنيف الفعل. [[Lifecycle]] يعني أفعال دورة حياة حاجة (ابدأ، وقّف، ريستارت، سطّب، شيل).

**ليه القايمة مقفولة أصلًا؟** عشان لو كل واحد سمّى أمره باللي يعجبه، مكنتش هتعرف تخمّن. دلوقتي انت عارف إن اللي بيوقّف أي حاجة اسمه [[Stop-]]، واللي بيجيب اسمه [[Get-]]، واللي بيمسح [[Remove-]].

> [[Get-Verb]] لوحده بيطبع الـ ١٠٠ فعل كلهم. الفلتر بس عشان الناتج يبقى قد الشاشة.

---

## ٢. [[Get-Command -Noun Service]]: الأمر موجود؟

[[-Noun]] يعني «الجزء اللي بعد الشرطة». إحنا عارفين إننا عايزين حاجة عن [[Service]]، مش عارفين الاسم الكامل.

~~~powershell
Get-Command -Noun Service
~~~

~~~text الناتج (اتشغّل فعلًا)
CommandType Name            Source
----------- ----            ------
     Cmdlet Get-Service     Microsoft.PowerShell.Management
     Cmdlet New-Service     Microsoft.PowerShell.Management
     Cmdlet Remove-Service  Microsoft.PowerShell.Management
     Cmdlet Restart-Service Microsoft.PowerShell.Management
     Cmdlet Resume-Service  Microsoft.PowerShell.Management
     Cmdlet Set-Service     Microsoft.PowerShell.Management
     Cmdlet Start-Service   Microsoft.PowerShell.Management
     Cmdlet Stop-Service    Microsoft.PowerShell.Management
     Cmdlet Suspend-Service Microsoft.PowerShell.Management
~~~

### نقرا الناتج

- تسع أوامر، كلهم [[<فعل>-Service]]. [[Stop-Service]] هو بتاعنا.
- [[CommandType]] = [[Cmdlet]]: أمر مبني جوه PowerShell نفسه (مش برنامج .exe بره).
- [[Source]] = [[Microsoft.PowerShell.Management]]: اسم الموديول اللي جايبهم. ده مهم: لو أمر مش ظاهر عندك، غالبًا موديوله مش متسطب.

والمكسب التاني: شفت **كل اللي ممكن تعمله** بالخدمات في سطر واحد، مش بس اللي كنت بتدوّر عليه. [[Suspend-Service]] دي معرفتهاش قبل كده، ودلوقتي عارف إنها موجودة.

> لو منتش عارف الاسم بالظبط، النجمة بتشتغل: [[Get-Command *service*]] بيجيب أي أمر فيه الكلمة دي في أي مكان.

---

## ٣. [[Get-Command Stop-Service -Syntax]]: بياخد إيه؟

~~~powershell
Get-Command Stop-Service -Syntax
~~~

~~~text الناتج (اتشغّل فعلًا)
Stop-Service [-InputObject] <ServiceController[]> [-Force] [-NoWait] [-PassThru] [-Include <string[]>] [-Exclude <string[]>] [-WhatIf] [-Confirm] [<CommonParameters>]

Stop-Service [-Name] <string[]> [-Force] [-NoWait] [-PassThru] [-Include <string[]>] [-Exclude <string[]>] [-WhatIf] [-Confirm] [<CommonParameters>]

Stop-Service -DisplayName <string[]> [-Force] [-NoWait] [-PassThru] [-Include <string[]>] [-Exclude <string[]>] [-WhatIf] [-Confirm] [<CommonParameters>]
~~~

### نقرا الناتج

تلات سطور، يعني **تلات طرق** مختلفة تنادي بيها نفس الأمر (اسمها parameter sets):

1. تديله الـ object نفسه ([[-InputObject]]) — ده اللي بيحصل لما تعمل [[Get-Service Spooler | Stop-Service]].
2. تديله الاسم ([[-Name]]).
3. تديله الاسم المعروض ([[-DisplayName]]).

وتختار واحدة منهم بس. والمهم اللي هنستخدمه: السطر التاني، [[-Name]].

ومنه كمان شفنا إن [[-WhatIf]] مدعومة. تفاصيل قراية السطر ده (الأقواس ومعانيها) في الدرس اللي بعده.

---

## ٤. [[Stop-Service -Name Spooler -WhatIf]]: جرّب من غير ما تنفّذ

[[Spooler]] اسم خدمة الطابعة في ويندوز (الاسم المعروض [[Print Spooler]]).

~~~powershell
Stop-Service -Name Spooler -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Stop-Service" on target "Print Spooler (Spooler)".
~~~

### نقرا الناتج

- [[What if:]] يعني «لو كنت شغّلتني من غير [[-WhatIf]]، كنت هعمل الآتي».
- [[Performing the operation "Stop-Service"]] العملية اللي كانت هتتعمل.
- [[on target "Print Spooler (Spooler)"]] على مين بالظبط. ودي أهم حتة: بتأكدلك إنك ظبطت الاسم صح وإنه لقى الخدمة.

**الخدمة لسه شغالة.** [[-WhatIf]] مبينفذش.

---

## ٥. [[Get-Service -Name Spooler]]: اتأكد بنفسك

~~~powershell
Get-Service -Name Spooler
~~~

~~~text الناتج (اتشغّل فعلًا)
 Status Name    DisplayName
 ------ ----    -----------
Running Spooler Print Spooler
~~~

[[Running]] يعني لسه شغالة — وده المتوقع، لأن اللي قبله كان [[-WhatIf]]. لو كنت شغّلت الأمر من غير [[-WhatIf]] (ومعاك صلاحية أدمن) الحالة كانت هتبقى [[Stopped]].

ودي الخطوة اللي الناس بتنساها: **متفترضش، شوف**.

---

## الدورة في جدول

| الخطوة | السؤال | الأمر |
|---|---|---|
| ١ | الفعل اسمه إيه عندهم؟ | [[Get-Verb]] |
| ٢ | الأمر موجود؟ وإيه اللي حواليه؟ | [[Get-Command -Noun X]] |
| ٣ | بياخد إيه؟ | [[Get-Command X -Syntax]] |
| ٤ | هيعمل إيه؟ | [[X -WhatIf]] |
| ٥ | نجح؟ | [[Get-X]] تاني |

ولو احتجت مثال جاهز في النص: [[Get-Help X -Examples]]، ولو ملفات المساعدة مش متحمّلة: [[Get-Help X -Online]].

---

## الخلاصة

- الأمر في PowerShell = **فعل من قايمة معروفة** + **اسم مفرد**. ده اللي بيخليك تخمّن.
- [[Get-Command]] بيدوّر بالاسم أو بجزء منه أو بالفعل أو بالموديول. ابدأ منه مش من جوجل.
- [[-Syntax]] بيديك سطر الاستخدام من غير ما تقرا صفحة.
- [[-WhatIf]] بيخليك تجرّب على الحقيقي من غير خسارة. خليها عادة قبل أي أمر بيغيّر.
- بعد التنفيذ، اتأكد بأمر [[Get-]] بدل ما تفترض.`,
          lines: [
            R`[[Get-Verb]] بيرجّع لستة الأفعال المعتمدة اللي كل أوامر PowerShell بتبدأ بيها (Get و Set و Stop...). [[Where-Object Verb -like 'St*']] بيسيب اللي بيبدأ بـ St بس، فيطلع [[Step]] و [[Start]] و [[Stop]]، ومنهم عرفنا إن الفعل اللي يوقّف حاجة اسمه [[Stop]] مش End أو Kill.`,
            R`[[-Noun Service]] بيجيب كل الأوامر اللي الجزء التاني من اسمها [[Service]] (Get-Service و Start-Service و Stop-Service...). كده الفعل من السطر اللي فات والاسم من هنا بيدّوا الأمر الكامل [[Stop-Service]] من غير ما تكون حافظه.`,
            R`[[-Syntax]] بيطبع سطر الاستخدام بدل جدول المعلومات: كل parameter وقيمته من نوع إيه، وكل سطر طريقة استخدام (parameter set). لقينا فيه [[[-WhatIf]]] بين أقواس، يعني اختياري ومدعوم، فنقدر نجرّب بأمان قبل التنفيذ.`,
            R`[[-Name Spooler]] اسم الخدمة (خدمة الطباعة)، و [[-WhatIf]] بيخلي الأمر يطبع «What if: Performing the operation "Stop-Service" on target "Print Spooler (Spooler)"» من غير ما يوقّفها. دي أأمن طريقة تتأكد إن الأمر هيمسك الحاجة الصح، وكمان مش محتاجة أدمن عشان مفيش تنفيذ.`,
            R`[[Get-Service -Name Spooler]] بيعرض حالة الخدمة: [[Status]] لسه [[Running]]، وده بيثبت إن [[-WhatIf]] معملش حاجة فعلًا. خطوة التأكد دي عادة كويسة بعد أي أمر مش متأكد من تأثيره.`
          ]
        },

        {
          cmd: "Get-Command -Verb و -Noun",
          pre: ["ps/Get-Command", "ps/Where-Object", "ps/Group-Object"],
          ref: [
            { t: "Microsoft Learn: Get-Command", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command" },
            { t: "Microsoft Learn: Get-Verb", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-verb" },
            { t: "Microsoft Learn: about_Modules", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules" },
          ],
          title: "اصطاد الأمر من نص اسمه",
          learn: R`تدوّر على أمر باسمه الناقص، أو بالفعل، أو بالحاجة اللي بيشتغل عليها.`,
          out: R`تلاقي الأمر وانت فاكر نصّه بس.`,
          use: {
            prog: R`زي ما بتدوّر في الـ autocomplete بتاع الـ IDE على اسم ميثود مش فاكره كامل.`,
            net: R`على سيرفر: [[Get-Command -Noun Service]] بتوريك كل اللي ممكن تعمله بخدمة من غير ما تفتح توثيق.`,
          },
          desc: R`[[Get-Command]] هو محرك البحث بتاع PowerShell جوه الترمنال. بتديله فعل أو اسم أو جزء من اسم، فيطلّعلك كل الأوامر اللي بتطابقه. ودي الطريقة اللي بتلاقي بيها أمر من غير ما تخرج من الترمنال.

[[-Verb Stop]] كل اللي بيوقّف أي حاجة، و [[-Noun Service]] كل اللي بيشتغل على الخدمات، والاتنين مع بعض بيحددوا أمر واحد. و [[*word*]] من غير أي parameter بيدوّر بالنجمة في اسم الأمر كله.

[[-Module <اسم>]] بيطلّع كل أوامر موديول معين، وده أسرع طريقة تعرف مكتبة جديدة سطّبتها بتقدّم إيه. و [[-CommandType Application]] بيطلّع البرامج اللي في الـ [[PATH]] (ملفات [[.exe]]) بدل أوامر PowerShell.

وأقوى واحدة فيهم: [[-ParameterName WhatIf]] بيطلّع كل الأوامر اللي بتدعم parameter معين. يعني تقدر تسأل «مين الأوامر اللي بتدعم [[-WhatIf]]؟» وتلاقي الرد.

وخد بالك: الاسم ([[Noun]]) في PowerShell **مفرد دايمًا**، [[Get-Service]] مش [[Get-Services]]، حتى وهو بيرجّع عشرين خدمة.`,
          example: R`Get-Command -Verb Restart -Noun Computer
Get-Command *shutdown*
Get-Command -Module Microsoft.PowerShell.Management
Get-Command -ParameterName WhatIf
Get-Command -CommandType Application`,
          try: R`دوّر على كل الأوامر اللي بتشتغل على الملفات بـ [[Get-Command -Noun Item]]، وبعدين عدّ كام أمر عندك في موديول [[Microsoft.PowerShell.Management]] بـ [[(Get-Command -Module Microsoft.PowerShell.Management).Count]].`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** طلّع كل أوامر الـ CSV بـ [[Get-Command -Noun Csv]].`, done: R`٤ أوامر: [[ConvertFrom-Csv]] و [[ConvertTo-Csv]] و [[Export-Csv]] و [[Import-Csv]]. وتقدر تقول الفرق من الفعل بس: [[Export]] بيكتب ملف و [[ConvertTo]] بيرجّع نص. ولو كتبت [[*Csv*]] بالنجوم هتلاقي معاهم أوامر [[Pcsv]] ملهاش علاقة.`, sol: R`~~~powershell
Get-Command -Noun Csv | Format-Table CommandType, Name, Source -AutoSize
"--- *Csv* بالنجوم:"
Get-Command *Csv* | Select-Object -ExpandProperty Name
~~~

~~~text الناتج (7.7 و 5.1)
CommandType Name            Source
----------- ----            ------
     Cmdlet ConvertFrom-Csv Microsoft.PowerShell.Utility
     Cmdlet ConvertTo-Csv   Microsoft.PowerShell.Utility
     Cmdlet Export-Csv      Microsoft.PowerShell.Utility
     Cmdlet Import-Csv      Microsoft.PowerShell.Utility
--- *Csv* بالنجوم:
epcsv
ipcsv
Clear-PcsvDeviceLog
Get-PcsvDevice
Get-PcsvDeviceLog
Restart-PcsvDevice
Set-PcsvDeviceBootConfiguration
Set-PcsvDeviceNetworkConfiguration
Set-PcsvDeviceUserPassword
Start-PcsvDevice
Stop-PcsvDevice
ConvertFrom-Csv
ConvertTo-Csv
Export-Csv
Import-Csv
ucsvc.exe
~~~

**ليه كده:** [[-Noun Csv]] بيطابق الاسم بالظبط، فطلع الأربعة بس. والفرق من الفعل: [[Export]] و [[Import]] بيتعاملوا مع **ملف**، و [[ConvertTo]] و [[ConvertFrom]] بيتعاملوا مع **نص** في الذاكرة.

**النجوم:** [[*Csv*]] بيدوّر في الاسم كله، فجاب: اختصارين ([[epcsv]] و [[ipcsv]])، وأوامر [[PcsvDevice]] (أجهزة سيرفرات ملهاش علاقة بالـ CSV)، وبرنامج [[ucsvc.exe]]. فلما تعرف الاسم، [[-Noun]] أنضف بكتير.

**الغلطة الشائعة:** تستخدم [[Export-Csv]] وانت عايز النص بس عشان تبعته في API، فتلاقي ملف اتعمل. اللي محتاجه [[ConvertTo-Csv]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** عندك موديول مش عارف بيعمل إيه: [[Get-Command -Module Microsoft.PowerShell.Archive]].`, done: R`أمرين بس: [[Compress-Archive]] و [[Expand-Archive]]، وعرفت من الفعل مين بيضغط ومين بيفك قبل ما تقرا أي مساعدة.`, sol: R`~~~powershell
Get-Command -Module Microsoft.PowerShell.Archive | Format-Table CommandType, Name, Version -AutoSize
~~~

~~~text الناتج (PowerShell 7.7)
CommandType Name             Version
----------- ----             -------
   Function Compress-Archive 1.2.7
   Function Expand-Archive   1.2.7
~~~

**في 5.1:** نفس الأمرين بنسخة [[1.0.1.0]].

**ليه كده:** [[-Module]] بيوريك كل اللي الموديول بيقدّمه. أمرين بس، وفعل كل واحد بيقول شغلته: [[Compress]] يضغط و [[Expand]] يفك. ونوعهم [[Function]] مش [[Cmdlet]]، يعني الموديول مكتوب بـ PowerShell نفسه (تقدر تقرا كوده بـ [[(Get-Command Compress-Archive).Definition]]).

**الغلطة الشائعة:** تفتكر إن [[Get-Command -Module]] بيدّيك نفس الرقم في كل مكان. هنا بالظبط في 7.7، [[Get-Command -Noun *Archive*]] جاب كل أمر مرتين لأن فيه نسختين من الموديول، لكن [[-Module]] جاب الأحدث بس.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** اعمل «خريطة» لموديول [[Microsoft.PowerShell.Utility]]: كام أمر لكل فعل، متترتبين من الأكتر.`, done: R`[[Get-Command -Module Microsoft.PowerShell.Utility | Group-Object Verb | Sort-Object Count -Descending]] بيطلّع جدول كل فعل وعدده، وأول صف [[Get]] في 7 و 5.1. وتقدر من الجدول تقول الموديول ده بيعمل إيه في جملة.`, sol: R`~~~powershell
Get-Command -Module Microsoft.PowerShell.Utility |
    Group-Object Verb |
    Sort-Object Count -Descending |
    Select-Object -First 8 Count, Name
"total: " + @(Get-Command -Module Microsoft.PowerShell.Utility).Count
~~~

~~~text الناتج (PowerShell 7.7)
Count Name
----- ----
   24 Get
    8 Write
    8 New
    6 Set
    6 ConvertFrom
    6 Import
    5 Remove
    5 ConvertTo
total: 119
~~~

~~~text الناتج (PowerShell 5.1)
Count Name
----- ----
   19 Get
    8 Write
    7 New
    6 Import
    5 Export
    5 ConvertFrom
    5 Set
    5 Format
total: 107
~~~

**ليه كده:** كل أمر ليه خاصية [[Verb]]، فـ [[Group-Object Verb]] بيعدّ كام أمر لكل فعل، و [[Sort-Object Count -Descending]] بيحط الأكتر فوق. ولو الأرقام متساوية الترتيب بينهم مش مضمون، فشكل النسختين مختلف في التوسط.

**الموديول في جملة:** أغلبه [[Get]] و [[Write]] و [[ConvertFrom]]/[[ConvertTo]] و [[Import]]/[[Export]]، يعني ده موديول «أدوات عامة»: يقرا بيانات، يحوّلها بين صيغ، ويكتب خرج. و 7.7 فيه ١٢ أمر زيادة (منهم [[Get-Uptime]] و [[Get-Error]] و [[ConvertFrom-Markdown]]).

**الغلطة الشائعة:** [[Sort-Object Count]] من غير [[-Descending]]، فالمهم يبقى في آخر الجدول.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Get-Command -Noun Items]] مبيرجّعش ولا حاجة ومن غير error. ليه؟ وصلّحه.`, done: R`الأسماء في PowerShell مفرد دايمًا، فـ [[Items]] مش موجودة والأمر بيسكت. و [[Get-Command -Noun Item]] بيرجّع ٩ أوامر منهم [[Copy-Item]] و [[Remove-Item]] و [[Invoke-Item]]، في 7 و 5.1.`, sol: R`~~~powershell
"Items: " + @(Get-Command -Noun Items).Count
Get-Command -Noun Item | Select-Object -ExpandProperty Name
"Item: " + @(Get-Command -Noun Item).Count
~~~

~~~text الناتج (7.7 و 5.1)
Items: 0
Clear-Item
Copy-Item
Get-Item
Invoke-Item
Move-Item
New-Item
Remove-Item
Rename-Item
Set-Item
Item: 9
~~~

**ليه سكت:** [[Get-Command]] بيعتبر الاسم فلتر، و «مفيش حاجة طابقت الفلتر» مش خطأ، فبيرجّع لا شيء ويعدّي. والأسماء في PowerShell مفرد دايمًا حتى لو الأمر بيرجّع حاجات كتير ([[Get-Process]] بيرجّع كل العمليات واسمه مفرد).

**التصليح:** [[Get-Command -Noun Item]] جاب الـ ٩. و [[@( )]] حوالين الأمر بيخلي [[.Count]] يرجّع [[0]] بدل لا شيء لما مفيش نتايج.

**الغلطة الشائعة:** تفتكر إن «مفيش error» معناه «الأمر صح». لما فلتر يرجّع صفر، شك في الفلتر الأول.` },
            { lvl: 'تطبيق', t: R`**مسألة:** كام أمر في [[Microsoft.PowerShell.Management]] بيدعم [[-WhatIf]]؟ استخدم [[-ParameterName]] بدل ما تفتح كل أمر لوحده، وقارن النسختين.`, done: R`[[(Get-Command -Module Microsoft.PowerShell.Management -ParameterName WhatIf).Count]] بيرجّع رقم في كل نسخة (عندنا [[37]] في 7 و [[51]] في 5.1، لأن 5.1 فيها أوامر اتشالت من 7)، وكاتب ٣ أسامي من اللستة.`, sol: R`~~~powershell
$w = Get-Command -Module Microsoft.PowerShell.Management -ParameterName WhatIf
"PS $($PSVersionTable.PSVersion.Major): $($w.Count) of $(@(Get-Command -Module Microsoft.PowerShell.Management).Count)"
($w | Select-Object -First 3 -ExpandProperty Name) -join ', '
~~~

~~~text الناتج
PS 7: 37 of 61
Add-Content, Clear-Content, Clear-Item

PS 5: 51 of 89
Add-Computer, Add-Content, Clear-Content
~~~

**ليه كده:** [[-ParameterName WhatIf]] بيرجّع الأوامر اللي عندها parameter بالاسم ده بس، من غير ما تفتح كل أمر. في 7: ٣٧ من ٦١ أمر. في 5.1: ٥١ من ٨٩، لأن 5.1 فيها أوامر اتشالت من 7 زي [[Add-Computer]] و [[Clear-EventLog]] و [[Remove-Computer]].

**ليه الرقم مهم:** أكتر من نص أوامر الموديول بتغيّر حاجة (ملفات، خدمات، جهاز)، وكلها بتقبل [[-WhatIf]]. يعني قبل ما تشغّل أي واحد منهم على حاجة مهمة عندك طريقة تجرّب.

**الغلطة الشائعة:** تعدّ بـ [[(Get-Command -ParameterName WhatIf).Count]] من غير [[-Module]]، فيطلع رقم كل الموديولات المحمّلة (٨٤ في 7.7 عندنا)، وبيتغيّر كل ما موديول يتحمّل.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Command -Noun Item

CommandType Name           Version  Source
----------- ----           -------  ------
Cmdlet      Clear-Item     7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Copy-Item      7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Get-Item       7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Invoke-Item    7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Move-Item      7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      New-Item       7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Remove-Item    7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Rename-Item    7.0.0.0  Microsoft.PowerShell.Management
Cmdlet      Set-Item       7.0.0.0  Microsoft.PowerShell.Management

PS> (Get-Command -Module Microsoft.PowerShell.Management).Count
61
~~~

الموديول الواحد ده فيه ٦١ أمر، وهو واحد من كذا موديول بييجوا مع PowerShell. ودي السبب إن الحفظ مش طريقة.`,
          deep: {
            why: R`عشان تبطّل تسأل «إيه الأمر اللي بيعمل كذا؟». الرد موجود جوه الترمنال اللي قدامك، وبيجاوب في أقل من ثانية، وبيجاوب بالنسبة اللي متسطبة عندك انت مش اللي في الـ docs.`,
            how: R`[[Get-Command]] بيدور في كل الموديولات اللي في [[$env:PSModulePath]]، مش بس اللي محمّلة في الجلسة. فلو سطّبت موديول جديد وملقتوش، اقفل الترمنال وافتحه.

الفرق بين الطرق:

| تكتب | بيجيب |
|---|---|
| [[Get-Command Stop-Service]] | الأمر ده بالظبط |
| [[Get-Command *service*]] | أي أمر اسمه فيه service |
| [[Get-Command -Verb Stop]] | كل اللي بيوقّف |
| [[Get-Command -Noun Service]] | كل اللي على الخدمات |
| [[Get-Command -Module X]] | كل أوامر الموديول ده |
| [[Get-Command -CommandType Application]] | برامج .exe في الـ PATH |
| [[Get-Command -ParameterName WhatIf]] | كل أمر بيدعم -WhatIf |

و [[-CommandType]] قيمه: [[Cmdlet]] (أمر مبني في PowerShell)، و [[Function]] (دالة متعرّفة بـ PowerShell نفسه)، و [[Alias]] (اختصار)، و [[Application]] (برنامج خارجي)، و [[Script]] و [[ExternalScript]].

ولو عايز تشوف الأمر نفسه مكتوب إزاي (للـ [[Function]] بس): [[(Get-Command <الاسم>).Definition]] بيطبع الكود.`,
            when: "أول حاجة تعملها في أي مهمة جديدة. وكمان بعد ما تسطّب موديول جديد، عشان تعرف جابلك إيه.",
            mistakes: R`تكتب الاسم بالجمع ([[Get-Command -Noun Services]]) وميطلعش حاجة فتفتكر إنه مش موجود. الاسم مفرد دايمًا.

وغلطة تانية: [[Get-Command -ParameterName WhatIf]] بيطلّع عندي ٨٣ أمر، ودي الأوامر المحمّلة في الجلسة دلوقتي بس، مش كل الموجود على الجهاز.`
          },
          teach: R`## الفكرة

[[Get-Command]] بيرد على سؤال «فيه أمر بيعمل كذا؟». هنمشي على خمس طرق مختلفة تسأله بيهم، وكل واحدة بناتجها الحقيقي (PowerShell 7.7 على ويندوز 11).

---

## ١. [[Get-Command -Verb Restart -Noun Computer]]: الفعل والاسم مع بعض

~~~powershell
Get-Command -Verb Restart -Noun Computer
~~~

~~~text الناتج (اتشغّل فعلًا)
CommandType Name             Version Source
----------- ----             ------- ------
     Cmdlet Restart-Computer 7.0.0.0 Microsoft.PowerShell.Management
~~~

لما تدّي الاتنين، الناتج بيبقى أمر واحد غالبًا. ودي الطريقة لما تبقى متأكد من الفكرة ومش فاكر الإملاء.

| الحتة | معناها |
|---|---|
| [[-Verb Restart]] | الفعل: «اعمل ريستارت» |
| [[-Noun Computer]] | على إيه: الجهاز |
| [[Version 7.0.0.0]] | نسخة الموديول اللي الأمر جاي منه |
| [[Source]] | الموديول نفسه |

---

## ٢. [[Get-Command *shutdown*]]: دوّر بالنجمة

النجمة ([[*]]) معناها «أي حاجة». [[*shutdown*]] = «أي اسم فيه كلمة shutdown في أي مكان».

~~~powershell
Get-Command *shutdown*
~~~

~~~text الناتج (اتشغّل فعلًا)
CommandType Name                Source
----------- ----                ------
Application shutdown.exe        C:\WINDOWS\system32\shutdown.exe
Application SlideToShutDown.exe C:\WINDOWS\system32\SlideToShutDown.exe
~~~

### نقرا الناتج

- [[CommandType]] = [[Application]] مش [[Cmdlet]]. يعني دول **برامج ويندوز عادية** مش أوامر PowerShell.
- عشان كده [[Source]] هنا **مسار الملف** مش اسم موديول.
- ومعلومة مهمة اتعلمناها من غير ما نقصد: مفيش cmdlet اسمه [[Stop-Shutdown]] ولا حاجة. اللي بيقفل الجهاز في PowerShell اسمه [[Stop-Computer]] (الاسم [[Computer]] مش [[Shutdown]]) — والبرنامج القديم [[shutdown.exe]] لسه موجود ومعاه مميزات مش في الـ cmdlet (زي المعاد).

---

## ٣. [[Get-Command -Module Microsoft.PowerShell.Management]]: موديول كامل

~~~powershell
(Get-Command -Module Microsoft.PowerShell.Management).Count
~~~

~~~text الناتج (اتشغّل فعلًا)
61
~~~

الأقواس [[( )]] عشان ناخد ناتج الأمر الأول وبعدين نقرا [[.Count]] منه (عدد العناصر).

من غير [[.Count]] الأمر بيطبع الـ ٦١ أمر كلهم. ودي أحسن حاجة تعملها لما تسطّب موديول جديد: تشوف جابلك إيه بالظبط بدل ما تقرا صفحة الـ README.

---

## ٤. [[Get-Command -ParameterName WhatIf]]: مين بيدعم الـ parameter ده؟

~~~powershell
(Get-Command -ParameterName WhatIf).Count
Get-Command -ParameterName WhatIf | Select-Object -First 8 -ExpandProperty Name
~~~

~~~text الناتج (اتشغّل فعلًا)
84
mkdir
Add-Content
Clear-Content
Clear-History
Clear-Item
Clear-ItemProperty
Clear-RecycleBin
Clear-Variable
~~~

### نقرا الناتج

- [[83]] أمر في الجلسة دي بيدعم [[-WhatIf]]. يعني ٨٣ حاجة تقدر تجرّبها قبل ما تنفّذها.
- [[Select-Object -First 8]] ياخد أول ٨ بس، و [[-ExpandProperty Name]] يطبع الاسم كنص بدل الجدول.
- لاحظ [[mkdir]] في القايمة: دي مش cmdlet، دي [[Function]] معمولة في PowerShell بتنادي [[New-Item]]، وعشان كده ورثت منه [[-WhatIf]].

ودي قلب الفكرة: مش بتسأل «الأمر ده بياخد إيه؟» بس، تقدر تسأل العكس — **«مين الأوامر اللي بتاخد الحاجة دي؟»**.

---

## ٥. [[Get-Command -CommandType Application]]: البرامج اللي في الـ PATH

~~~powershell
(Get-Command -CommandType Application).Count
~~~

~~~text الناتج (اتشغّل فعلًا؛ بيختلف من جهاز لجهاز)
1129
~~~

دي كل البرامج التنفيذية اللي ويندوز يقدر يلاقيها من غير ما تكتب مسارها كامل (اللي في متغير [[PATH]]). الرقم عندك هيبقى مختلف حسب اللي متسطب.

ولو عايز واحد بعينه: [[Get-Command git]] بيقولك [[git.exe]] موجود فين بالظبط (ده درس «Get-Command (which)»).

---

## الفرق بين [[Cmdlet]] و [[Function]] و [[Alias]] و [[Application]]

| النوع | يعني إيه | مثال |
|---|---|---|
| [[Cmdlet]] | أمر مبني جوه PowerShell بـ C# | [[Get-Service]] |
| [[Function]] | أمر متكتب بـ PowerShell نفسه | [[mkdir]] |
| [[Alias]] | اختصار لأمر تاني | [[ls]] |
| [[Application]] | برنامج [[.exe]] بره PowerShell | [[git.exe]] |

الفرق ده مهم في حاجة واحدة بالذات: الـ [[Application]] بيرجّع **نص** و **exit code**، والـ [[Cmdlet]] بيرجّع **objects**. وده بيغيّر إزاي تتعامل مع ناتجه (درس «$? و $LASTEXITCODE»).

---

## الخلاصة

- [[Get-Command]] بيدوّر بالفعل، أو بالاسم، أو بجزء من الاسم بالنجمة، أو بالموديول، أو بالنوع، أو حتى بالـ parameter.
- الاسم ([[Noun]]) مفرد دايمًا.
- [[-Module]] أسرع طريقة تعرف موديول جديد بيقدّم إيه.
- [[-ParameterName]] بيقلب السؤال: مش «الأمر بياخد إيه» لكن «مين بياخد ده».
- [[Application]] معناه برنامج خارجي، و [[Source]] ساعتها بيبقى مسار الملف.`,
          lines: [
            R`[[-Verb Restart]] و [[-Noun Computer]] مع بعض بيحددوا الأمر بالجزئين: الفعل والاسم، فيطلع [[Restart-Computer]] بس ومعاه اسم الموديول اللي جاي منه. مفيد لما تبقى عارف عايز تعمل إيه وعلى إيه بس مش فاكر الاسم مكتوب إزاي بالظبط.`,
            R`النجوم wildcard يعني «أي حروف قبل وبعد»، فبيدوّر على أي اسم فيه shutdown في أي حتة: cmdlets و functions و aliases وبرامج خارجية زي [[shutdown.exe]]. وعمود [[CommandType]] بيقولك ده إيه، فتعرف إن [[shutdown.exe]] برنامج ويندوز مش أمر PowerShell.`,
            R`[[-Module]] بيجيب كل الأوامر اللي جوه موديول واحد بالاسم. [[Microsoft.PowerShell.Management]] الموديول اللي فيه أوامر الملفات والعمليات والخدمات، فده زي فهرس: لما تسطّب موديول جديد، الأمر ده بيوريك كل اللي يقدر يعمله.`,
            R`[[-ParameterName WhatIf]] بيقلب البحث: بدل ما تسأل «الأمر ده بيدعم إيه»، بتسأل «مين الأوامر اللي عندها parameter اسمه WhatIf». الناتج هو الأوامر اللي تقدر تعاينها قبل ما تنفّذها، وغالبًا هي اللي بتغيّر حاجة.`,
            R`[[-CommandType Application]] بيجيب البرامج الخارجية بس (.exe و .cmd وغيرهم) اللي موجودة في الفولدرات اللي في متغير [[PATH]]. لو برنامج سطّبته ومش ظاهر هنا، يبقى فولدره مش في الـ PATH وده سبب إن الترمنال مش لاقيه.`
          ]
        },

        {
          cmd: "Get-Command -Syntax",
          pre: ["ps/Get-Command", "ps/param()"],
          ref: [
            { t: "Microsoft Learn: about_Command_Syntax", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_syntax" },
            { t: "Microsoft Learn: about_Parameter_Sets", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parameter_sets" },
            { t: "Microsoft Learn: about_Parameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parameters" },
            { t: "Microsoft Learn: Get-Command", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command" },
          ],
          title: "اقرا سطر الاستخدام: الأقواس معناها إيه",
          learn: R`تقرا سطر الاستخدام: إيه إجباري، إيه اختياري، وإيه اللي بياخد قايمة.`,
          out: R`تستخدم أمر جديد صح من غير ما تجرّب وتغلط.`,
          use: {
            prog: R`ده نفس قراية توقيع دالة في التوثيق: الأقواس المربعة = اختياري، والنجمة = بيتكرر.`,
            cs: R`التوقيع هو العقد بين اللي بيكتب والـ اللي بيستخدم. تقراه صح يبقى ملكش حجة.`,
          },
          desc: R`[[-Syntax]] بيطبع سطر الاستخدام بتاع الأمر بدل صفحة المساعدة كلها. ولو عرفت تقرا الأقواس فيه، هتعرف تستخدم أي أمر من غير ما تقرا عنه حاجة تانية.

القاعدة كلها أربع علامات:
[[[ ]]] حوالين حاجة = **اختيارية**. [[[-Force]]] يعني ممكن تحطها وممكن لأ.
[[< >]] = **نوع القيمة** اللي الـ parameter بياخدها. [[<string>]] نص، [[<int>]] رقم، [[<string[]>]] قايمة نصوص.
[[[ ]]] جوه النوع = **قايمة**. [[<string[]>]] يعني ممكن تديله أكتر من قيمة بفاصلة.
[[{ }]] = **قيم محددة** مسموح بيها بس، مفصولة بـ [[|]].

وفيه حالة واحدة بتلخبط: [[[-Name] <string[]>]]، الاسم نفسه بين أقواس مربعة والنوع بعده من غير أقواس. ده معناه إن الـ parameter **إجباري** بس **اسمه** اختياري، يعني تقدر تكتب القيمة على طول من غير ما تكتب [[-Name]] (اسمها positional).

ولو الأمر طبع أكتر من سطر، ده معناه إن ليه أكتر من طريقة استعمال (parameter sets)، وانت تختار واحدة منهم مش تخلط.

و [[[<CommonParameters>]]] في آخر كل سطر هي الـ parameters اللي كل أمر بياخدها: [[-Verbose]] و [[-ErrorAction]] و [[-ErrorVariable]] وغيرهم.`,
          example: R`Get-Command Get-ChildItem -Syntax
Get-Command Stop-Service -Syntax
(Get-Command Get-Process).ParameterSets | Select-Object Name, IsDefault
Get-ChildItem C:\Windows -Filter *.ini
Get-ChildItem -Path C:\Windows -Filter *.ini`,
          try: R`اطبع [[Get-Command New-Item -Syntax]]، وجاوب من السطر: إيه الـ parameter الإجباري؟ وإيه القيم المسموحة لـ [[-ItemType]]؟`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اقرا [[Get-Command Copy-Item -Syntax]] وقول من السطر الأول مين بالموقع ومين إجباري.`, done: R`[[-Path]] إجباري وبالموقع (الاسم بس بين أقواس)، و [[-Destination]] اختياري بالكامل وبالموقع التاني، فـ [[Copy-Item a.txt b.txt]] صح من غير أسامي parameters.`, sol: R`~~~powershell
Get-Command Copy-Item -Syntax
'hi' | Set-Content a.txt
Copy-Item a.txt b.txt
Test-Path b.txt
~~~

~~~text الناتج (PowerShell 7.7)
Copy-Item [-Path] <string[]> [[-Destination] <string>] [-Container] [-Force] [-Filter <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-PassThru] [-Credential <pscredential>] [-WhatIf] [-Confirm] [-FromSession <PSSession>] [-ToSession <PSSession>] [<CommonParameters>]

Copy-Item [[-Destination] <string>] -LiteralPath <string[]> [-Container] [-Force] [-Filter <string>] [-Include <string[]>] [-Exclude <string[]>] [-Recurse] [-PassThru] [-Credential <pscredential>] [-WhatIf] [-Confirm] [-FromSession <PSSession>] [-ToSession <PSSession>] [<CommonParameters>]

True
~~~

**في 5.1:** نفس السطرين وزيادة [[-UseTransaction]].

**اقرا السطر الأول كده:**

~~~text
[-Path] <string[]>           الاسم بس بين أقواس: تقدر تشيل كلمة -Path، والقيمة إجبارية (الأولى بالموقع)
[[-Destination] <string>]    الاسم والقيمة بين أقواس: الـ parameter كله اختياري (التاني بالموقع)
~~~

فـ [[Copy-Item a.txt b.txt]] معناها [[-Path a.txt -Destination b.txt]]، و [[Test-Path b.txt]] رجّع [[True]].

**الغلطة الشائعة:** تفتكر إن «اختياري» معناه «مش مهم». لو نسيت [[-Destination]] الأمر بينسخ للفولدر الحالي، ولو انت فيه أصلًا بيقع بإن الملف بينسخ نفسه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** جرّب [[Get-Process -Name pwsh -Id $PID]]، وبعدين [[(Get-Command Get-Process).ParameterSets.Name]].`, done: R`الأول بيرفض بـ [[Parameter set cannot be resolved using the specified named parameters]]، والتاني بيوريك إن [[Name]] و [[Id]] في مجموعتين مختلفتين، فمينفعوش مع بعض.`, sol: R`~~~powershell
$me = (Get-Process -Id $PID).ProcessName
Get-Process -Name $me -Id $PID
(Get-Command Get-Process).ParameterSets.Name
~~~

~~~text الناتج (PowerShell 7.7)
Get-Process: Parameter set cannot be resolved using the specified named parameters. One or more parameters issued cannot be used together or an insufficient number of parameters were provided.
Name
NameWithUserName
Id
IdWithUserName
InputObject
InputObjectWithUserName
~~~

**في 5.1:** نفس الرسالة (أقصر)، ونفس الست مجموعات بترتيب تاني.

**ليه وقع:** الأمر له ٦ طرق نداء (parameter sets). [[Name]] موجود في مجموعات [[Name]] و [[NameWithUserName]] بس، و [[Id]] في [[Id]] و [[IdWithUserName]] بس. مفيش مجموعة فيها الاتنين، فـ PowerShell مش لاقي طريقة يفهم بيها الأمر. استخدمت [[$me]] بدل [[pwsh]] عشان نفس السطر يشتغل في 5.1 (اسم العملية هناك [[powershell]]).

**التصليح:** اختار واحد: [[Get-Process -Id $PID]] (الأدق، رقم واحد بس) أو [[Get-Process -Name pwsh]] (كل النوافذ).

**الغلطة الشائعة:** تزوّد parameters «للتأكيد» زي ما بتعمل في SQL ([[WHERE name AND id]]). هنا كل مجموعة طريقة مستقلة، مش فلاتر بتتجمع.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** اعرف أنهي parameters في [[Get-ChildItem]] بتاخد قيمتها من الـ pipeline، من غير صفحة المساعدة: [[(Get-Command Get-ChildItem).Parameters.Values | Where-Object { $_.Attributes.ValueFromPipelineByPropertyName -contains $true }]].`, done: R`بيطلع [[Path]] و [[LiteralPath]] بس، في 7 و 5.1. وده اللي بيخلي [[Get-Item C:\Windows | Get-ChildItem]] تشتغل: الـ object الداخل بيتربط بالمسار.`, sol: R`~~~powershell
(Get-Command Get-ChildItem).Parameters.Values |
    Where-Object { $_.Attributes.ValueFromPipelineByPropertyName -contains $true } |
    Select-Object -ExpandProperty Name
Get-Item C:\Windows | Get-ChildItem -Filter win.ini | Select-Object -ExpandProperty FullName
~~~

~~~text الناتج (7.7 و 5.1)
Path
LiteralPath
C:\Windows\win.ini
~~~

**ليه كده:** كل parameter عنده [[Attributes]]، ومنهم [[ParameterAttribute]] فيه [[ValueFromPipelineByPropertyName]]. ولأن الـ parameter ممكن يبقى في كذا مجموعة، [[Attributes.ValueFromPipelineByPropertyName]] بيرجّع لستة قيم، فاستخدمنا [[-contains $true]] بدل [[-eq $true]].

**إزاي [[Get-Item C:\Windows | Get-ChildItem]] اشتغل:** الـ object اللي طالع من [[Get-Item]] فيه خاصية اسمها [[PSPath]]، و [[LiteralPath]] عنده alias بالاسم ده، فالـ pipeline ربطهم بالاسم. عشان كده [[Get-ChildItem]] عرف يفتح الفولدر من غير ما تكتب مسار.

**الغلطة الشائعة:** تدوّر على [[ValueFromPipeline]] بس (الـ object كله)، فتفوّت الربط بالاسم اللي هو اللي بيحصل فعلًا هنا.` },
            { lvl: 'سريع', t: R`**اشرحها:** من [[Get-Command New-Item -Syntax]] هات مثال لكل شكل من الأربعة: [[-Name <string>]] لوحده، و [[[-Path] <string[]>]]، ونفس الـ Path لما يبقى هو ونوعه جوه قوسين مربعين كمان (في الـ set بتاع Name)، و [[[-Force]]]. واكتب لزميل معنى كل شكل في سطر.`, done: R`أربع سطور، كل سطر فيه parameter حقيقي من الأمر ومعناه: إجباري بالاسم، إجباري وينفع من غير اسم، اختياري وينفع من غير اسم، و switch مالوش قيمة. وكل سطر جنبه أمر شغّلته بالشكل ده.`, sol: R`~~~powershell
Get-Command New-Item -Syntax
New-Item -Name one.txt -ItemType File | Select-Object -ExpandProperty Name   # -Name إجباري بالاسم
New-Item two.txt | Select-Object -ExpandProperty Name                        # [-Path] من غير اسم
New-Item -Name three.txt -Path . | Select-Object -ExpandProperty Name        # [[-Path]] في set الـ Name: اختياري
New-Item two.txt -Force | Select-Object -ExpandProperty Name                 # [-Force] switch من غير قيمة
~~~

~~~text الناتج (PowerShell 7.7؛ 5.1 نفسه وزيادة -UseTransaction)
New-Item [-Path] <string[]> [-ItemType <string>] [-Value <Object>] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [<CommonParameters>]

New-Item [[-Path] <string[]>] -Name <string> [-ItemType <string>] [-Value <Object>] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [<CommonParameters>]

one.txt
two.txt
three.txt
two.txt
~~~

**الأربع سطور لزميلك (إجابة نموذجية):**

~~~text
-Name <string>          من غير أقواس خالص: إجباري، ولازم تكتب اسمه (-Name one.txt). في المجموعة التانية بس
[-Path] <string[]>      الاسم بين أقواس والقيمة لأ: إجباري، بس تقدر تشيل كلمة -Path (New-Item two.txt)
[[-Path] <string[]>]    في مجموعة Name الـ Path كله بين أقواس: اختياري، ولو مكتبتوش الملف بيتعمل في الفولدر الحالي
[-Force]                مفيش نوع بعده: switch، وجوده بس معناه «آه». هنا خلاه يكتب فوق two.txt من غير ما يقع
~~~

**الغلطة الشائعة:** تكتب [[-Force $true]] زي أي parameter: الـ switch مبياخدش قيمة بمسافة (شوف تمرين [[-WhatIf $false]] في الدرس الجاي).` },
            { lvl: 'تطبيق', t: R`**مسألة:** من [[Get-Command Get-Service -Syntax]] بس: كام طريقة (parameter set) تقدر تنادي بيها الأمر؟ وأنهي واحدة بتاخد objects من الـ pipeline؟ اتأكد بعدها بـ [[(Get-Command Get-Service).ParameterSets.Name]].`, done: R`[[3]] طرق: [[Default]] و [[DisplayName]] و [[InputObject]] (نفس الناتج في 7 و 5.1)، والتالتة هي اللي بتاخد من الـ pipeline، وعدد السطور في [[-Syntax]] طابق العدد.`, sol: R`~~~powershell
Get-Command Get-Service -Syntax
(Get-Command Get-Service).ParameterSets.Name
(Get-Command Get-Service).Parameters['InputObject'].Attributes |
    Where-Object { $_ -is [System.Management.Automation.ParameterAttribute] } |
    Select-Object ParameterSetName, ValueFromPipeline
~~~

~~~text الناتج (PowerShell 7.7)
Get-Service [[-Name] <string[]>] [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [<CommonParameters>]

Get-Service -DisplayName <string[]> [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [<CommonParameters>]

Get-Service [-DependentServices] [-RequiredServices] [-Include <string[]>] [-Exclude <string[]>] [-InputObject <ServiceController[]>] [<CommonParameters>]

Default
DisplayName
InputObject

ParameterSetName ValueFromPipeline
---------------- -----------------
InputObject                   True
~~~

**في 5.1:** نفس التلات طرق، وكل سطر فيه [[-ComputerName]] زيادة (اتشال من 7).

**ليه كده:** كل سطر في [[-Syntax]] = parameter set واحد، فتلات سطور = تلات طرق: بالاسم، بالاسم الظاهر، أو بـ objects جاهزة. والتالت هو اللي فيه [[-InputObject <ServiceController[]>]]، والـ attribute بتاعه [[ValueFromPipeline = True]]، يعني [[$services | Get-Service]] بيدخل من هنا.

**الغلطة الشائعة:** تعدّ الـ parameters بدل السطور. العدد اللي يهمك هو عدد الطرق، لأن كل طريقة ليها parameters مسموحة مختلفة.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Command New-Item -Syntax

New-Item [-Path] <string[]> [-ItemType <string>] [-Value <Object>] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [<CommonParameters>]

New-Item [[-Path] <string[]>] -Name <string> [-ItemType <string>] [-Value <Object>] [-Force] [-Credential <pscredential>] [-WhatIf] [-Confirm] [<CommonParameters>]
~~~

- في السطر الأول [[[-Path] <string[]>]]: الـ parameter **إجباري** (مفيش أقواس حوالين الحتة كلها)، بس اسمه اختياري، فـ [[New-Item x.txt]] شغالة.
- [[-ItemType <string>]] نوعها [[<string>]] مش [[{ }]]، يعني السطر مش بيقولك القيم المسموحة. دي حالة لازم تروح فيها للمساعدة: [[Get-Help New-Item -Online]]. القيم المشهورة [[File]] و [[Directory]] و [[SymbolicLink]] و [[Junction]] و [[HardLink]].

**الدرس المستفاد:** [[-Syntax]] بيقولك الشكل والأنواع، مش بيقولك القيم إلا لو كانت [[{ }]]. ساعتها كمّل بـ [[-Online]].`,
          deep: {
            why: R`صفحة المساعدة الكاملة ممكن تبقى ٣٠٠ سطر. سطر الـ Syntax بيدّيك ٩٠٪ من اللي محتاجه في سطر واحد: إيه الإجباري، إيه الاختياري، كل حاجة نوعها إيه، وإيه الطرق المختلفة للنداء.`,
            how: R`اقرا السطر من الشمال:

~~~text
Get-ChildItem [[-Path] <string[]>] [[-Filter] <string>] [-Recurse] [-Depth <uint>] ...
~~~

- [[[-Path] <string[]>]]: قوسين مربعين برّانيين = الحتة كلها **اختيارية**. وقوسين جوّانيين على الاسم = الاسم نفسه اختياري كمان. يعني الاتنين شغالين: [[Get-ChildItem C:\]] و [[Get-ChildItem -Path C:\]].
- [[[-Recurse]]]: من غير [[< >]] بعدها، يعني دي **switch**: موجودة أو لأ، مش بتاخد قيمة.
- [[[-Depth <uint>]]]: اختيارية، وبتاخد رقم صحيح موجب ([[uint]] = unsigned integer).
- [[-DisplayName <string[]>]] من غير أقواس خالص = **إجبارية** في الطريقة دي.

والترتيب مهم في الـ positional بس. [[Get-ChildItem C:\Windows *.ini]] شغالة لأن [[-Path]] أول positional و [[-Filter]] تانيهم.

ولو عايز تعرف كل parameter بالتفصيل: [[Get-Help <الأمر> -Parameter Recurse]] بيشرح واحد بس، و [[Get-Help <الأمر> -Full]] بيشرح الكل.

وفي الكود المكتوب (مش في الترمنال) **اكتب أسامي الـ parameters دايمًا**، حتى الـ positional. [[Copy-Item -Path a -Destination b]] واضحة، و [[Copy-Item a b]] محتاجة اللي بعدك يفتح المساعدة.`,
            when: "أول ما تشوف أمر جديد. وقبل ما تكتبه في سكربت، عشان تعرف الإجباري من الاختياري.",
            mistakes: R`تخلط parameter sets. لو كتبت [[Stop-Service -Name Spooler -DisplayName "Print Spooler"]] هتاخد error [[AmbiguousParameterSet]]، لأن الاتنين من سطرين مختلفين.

وغلطة تانية: تفتكر إن [[<string[]>]] معناها قايمة إجبارية. لأ، الأقواس المربعة جوه النوع معناها «**يقبل** أكتر من واحد»، وقيمة واحدة برضه شغالة.`
          },
          teach: R`## الفكرة

سطر الـ Syntax لغة ليها أربع علامات بس. لما تحفظ الأربعة، أي أمر في PowerShell بقى مقروء. هنفك سطرين حقيقيين.

---

## ١. [[Get-Command Get-ChildItem -Syntax]]

~~~powershell
Get-Command Get-ChildItem -Syntax
~~~

~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7، أول سطر بس واتقسم عشان يتقري)
Get-ChildItem [[-Path] <string[]>] [[-Filter] <string>] [-Include <string[]>]
  [-Exclude <string[]>] [-Recurse] [-Depth <uint>] [-Force] [-Name]
  [-Attributes <FlagsExpression[FileAttributes]>]
  [-FollowSymlink] [-Directory] [-File] [-Hidden] [-ReadOnly] [-System]
  [<CommonParameters>]
~~~

ونفس الأمر في [[Get-Help Get-ChildItem]] بيكتب القيم المسموحة بدل النوع: [[-Attributes {None | ReadOnly | Hidden | System | Directory | Archive | ...}]] (اتشغّل فعلًا في 7.7 و 5.1). عشان كده العلامة الرابعة تحت بتقابلك في المساعدة أكتر من [[-Syntax]].

### العلامات الأربعة

~~~text خريطة
[ ]              اختياري
< >              نوع القيمة
<string[]>       الأقواس جوه النوع = يقبل أكتر من قيمة بفاصلة
{ a | b | c }    القيم المسموحة بس، واختار واحدة
~~~

### نفكها حتة حتة

**[[[-Path] <string[]>]]**

قوسين جوه قوسين، وكل واحد معناه حاجة:

| القوس | اللي جواه | معناه |
|---|---|---|
| البرّاني | [[[-Path] <string[]>]] كلها | الـ parameter **اختياري**، ممكن متكتبهوش خالص |
| الجوّاني | [[-Path]] الاسم بس | **الاسم** اختياري، تقدر تكتب القيمة على طول |

فالتلاتة دول شغالين:

~~~powershell
Get-ChildItem
Get-ChildItem C:\Windows
Get-ChildItem -Path C:\Windows
~~~

و [[<string[]>]]: نص، والأقواس المربعة معناها **ممكن تديله قايمة**:

~~~powershell
Get-ChildItem -Path C:\Windows, C:\Users
~~~

**[[[-Recurse]]]**

مفيش [[< >]] بعدها. يعني **switch**: مش بتاخد قيمة، موجودة يعني «أيوه».

~~~powershell
Get-ChildItem -Recurse
~~~

**[[[-Depth <uint>]]]**

بتاخد رقم، ونوعه [[uint]] يعني رقم صحيح **موجب** (unsigned integer). لو كتبت [[-Depth -1]] هياخد error.

**[[[-Attributes {None | ReadOnly | Hidden | ...}]]]**

الأقواس المعقوفة [[{ }]] معناها **دي القيم المسموحة وبس**، والـ [[|]] بينهم معناه «أو». فـ [[-Attributes Hidden]] شغالة و [[-Attributes Invisible]] هتاخد error.

> والحتة الحلوة: الـ [[{ }]] دي بالظبط هي اللي بتخلي زرار Tab يعرف يكمّلك القيم.

**[[[<CommonParameters>]]]**

اختصار بيتكتب في آخر كل أمر. معناه إنه بياخد كمان الـ parameters العامة: [[-Verbose]] و [[-Debug]] و [[-ErrorAction]] و [[-ErrorVariable]] و [[-WarningAction]] و [[-OutVariable]] وغيرهم. مش بتتكتب كلها عشان ميبقاش كل سطر بطول الصفحة.

---

## ٢. [[Get-Command Stop-Service -Syntax]]: تلات سطور يعني تلات طرق

~~~text الناتج (اتشغّل فعلًا)
Stop-Service [-InputObject] <ServiceController[]> [-Force] [-NoWait] ...

Stop-Service [-Name] <string[]> [-Force] [-NoWait] ...

Stop-Service -DisplayName <string[]> [-Force] [-NoWait] ...
~~~

كل سطر **parameter set**: طريقة كاملة ومستقلة لنداء الأمر. وانت تختار واحدة، متخلطش.

| السطر | الـ parameter الأساسي | إجباري؟ | تستخدمه امتى |
|---|---|---|---|
| ١ | [[-InputObject <ServiceController[]>]] | أيوه | لما ييجي من pipeline |
| ٢ | [[-Name <string[]>]] | أيوه | لما تعرف الاسم القصير |
| ٣ | [[-DisplayName <string[]>]] | أيوه | لما تعرف الاسم المعروض |

لاحظ الفرق في السطر التالت: [[-DisplayName]] **مش** بين أقواس مربعة، يعني لازم تكتب اسمها. أما [[[-Name]]] فاسمها اختياري، عشان كده [[Stop-Service Spooler]] شغالة.

**لو خلطت:**

~~~powershell
Stop-Service -Name Spooler -DisplayName "Print Spooler"
~~~

~~~text الناتج (اتشغّل فعلًا: 7.7 و 5.1)
Stop-Service: Parameter set cannot be resolved using the specified named parameters.
~~~

---

## ٣. تشوف الـ parameter sets بأساميها

~~~powershell
(Get-Command Get-Process).ParameterSets | Select-Object Name, IsDefault
~~~

~~~text الناتج (اتشغّل فعلًا)
Name                    IsDefault
----                    ---------
Name                         True
NameWithUserName            False
Id                          False
IdWithUserName              False
InputObject                 False
InputObjectWithUserName     False
~~~

- ستة أطقم. [[IsDefault = True]] على [[Name]] معناه: لو كتبت [[Get-Process]] من غير أي parameter، هو بيستخدم الطقم ده.
- [[NameWithUserName]] طقم زيادة بيضيف عمود اليوزر، وده بيحتاج صلاحيات أعلى.

---

## ٤. الـ positional: ليه ده شغال؟

~~~powershell
Get-ChildItem C:\Windows -Filter *.ini
Get-ChildItem -Path C:\Windows -Filter *.ini
~~~

الاتنين بيعملوا نفس الحاجة بالظبط. الأول بيعتمد على إن [[-Path]] هو الـ parameter رقم ٠ (أول positional)، فـ PowerShell فهم إن [[C:\Windows]] دي قيمته.

~~~text الناتج (الاتنين)
    Directory: C:\Windows

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---            5/8/2021  9:14 AM            111 system.ini
-a---            5/8/2021  9:14 AM             92 win.ini
~~~

**القاعدة:** في الترمنال اكتب اللي يريّحك. في السكربت اكتب أسامي الـ parameters كاملة. السكربت بيتقرا أكتر ما بيتكتب.

---

## الخلاصة

| العلامة | معناها |
|---|---|
| [[[-X]]] | اختياري: تقدر تكتبه أو تسيبه خالص والأمر يشتغل |
| [[-X]] من غير أقواس | إجباري: لو مكتبتوش الأمر هيسألك عليه أو يرفض يشتغل |
| [[[-X] <type>]] | إجباري، بس اسمه ممكن يتساب (positional) |
| [[<string>]] | نوع القيمة اللي بتتكتب بعد الـ parameter، هنا نص |
| [[<string[]>]] | يقبل قايمة بفاصلة |
| [[-X]] من غير [[< >]] | switch: موجودة أو لأ |
| قيم جوه [[{ }]] بينها خط رأسي | القيم المسموحة بس، اختار واحدة منهم؛ أي قيمة تانية الأمر يرفضها |
| أكتر من سطر | أكتر من طريقة نداء، اختار واحدة |
| [[[<CommonParameters>]]] | parameters موجودة في كل الأوامر، زي [[-Verbose]] و [[-ErrorAction]] و [[-WarningAction]] |`,
          lines: [
            R`[[-Syntax]] على [[Get-ChildItem]] بيطبع سطرين (طريقة بـ [[-Path]] وطريقة بـ [[-LiteralPath]])، وفيهم كل أشكال الأقواس: [[-Path]] جاي جوه قوسين مربعين جوه قوسين تانيين، يعني الـ parameter كله اختياري واسمه نفسه ممكن يتشال، و [[-Recurse]] بين قوسين لوحده ومن غير نوع يعني switch اختياري، و [[<string>]] نوع القيمة، والقوسين الفاضيين بعد النوع (string[]) معناهم إنك تقدر تبعت أكتر من قيمة بالفاصلة.`,
            R`[[Stop-Service]] بيطبع 3 سطور: كل سطر parameter set، يعني طريقة مستقلة تحدد بيها الخدمة: بـ [[-InputObject]] (object خدمة من الـ pipe)، أو [[-Name]]، أو [[-DisplayName]]. تختار طريقة واحدة؛ لو كتبت [[-Name]] و [[-DisplayName]] مع بعض PowerShell هيرفض لأنه مش عارف تقصد انهي سطر.`,
            R`[[(Get-Command Get-Process)]] بين قوسين بيرجّع object الأمر، و [[.ParameterSets]] كل الأطقم بتاعته. [[Name]] اسم كل طقم، و [[IsDefault]] بيقولك انهي واحد PowerShell بيختاره لما متحددش (هنا [[Name]])، فـ [[Get-Process]] لوحده بيشتغل بالطقم ده ويجيب كل العمليات.`,
            R`positional: [[C:\Windows]] من غير اسم parameter راحت لـ [[-Path]] لأنه أول parameter بالترتيب في سطر الاستخدام (الأقواس حوالين [[-Path]] بس كانت معناها إن الاسم مش لازم). و [[-Filter *.ini]] بيسيب الملفات اللي آخرها .ini.`,
            R`نفس الأمر بالظبط بالاسم الصريح [[-Path]]. في السكربتات اكتب الأسامي دايمًا: اللي بيقرا بعدك يفهم من غير ما يحفظ الترتيب، ولو الأمر اتغيّر في نسخة جديدة الكود مش هيتلخبط.`
          ]
        },

        {
          cmd: "-WhatIf و -Confirm",
          pre: ["ps/Remove-Item", "ps/[CmdletBinding()]"],
          ref: [
            { t: "Microsoft Learn: about_CommonParameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: about_Functions_CmdletBindingAttribute", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_cmdletbindingattribute" },
          ],
          title: "شوف الأمر هيعمل إيه قبل ما يعمله",
          learn: R`تشغّل أي أمر خطير في وضع المعاينة: بيقولك هيعمل إيه من غير ما يعمله.`,
          out: R`تجرّب أوامر المسح والقفل على بياناتك من غير خوف.`,
          use: {
            prog: R`ده الـ dry run: [[terraform plan]] و [[git clean -n]] و [[rsync --dry-run]] نفس الفكرة بالظبط.`,
            net: R`على سيرفر إنتاج، الـ dry run هو الفرق بين تغيير وبين حادثة.`,
            work: R`خلّيها عادة: أي أمر بيمسح أو بيغيّر حاجة، شغّله بالمعاينة مرة الأول.`,
          },
          desc: R`[[-WhatIf]] بيخلي الأمر يطبع «كنت هعمل كذا على كذا» من غير ما ينفّذ حاجة. و [[-Confirm]] بيوقف ويسألك على كل عنصر قبل ما يلمسه. الاتنين دول اللي بيخلّوك تجرّب أوامر خطيرة على بياناتك الحقيقية من غير خوف.

[[-WhatIf]] موجودة في أي أمر بيغيّر حاجة (بيمسح، بينقل، بيكتب، بيوقّف). تعرف مين بيدعمها بـ [[Get-Command -ParameterName WhatIf]] — عندي طلعوا ٨٣ أمر.

الناتج بيبقى سطر زي: [[What if: Performing the operation "Remove File" on target "C:\...\a.txt"]]. وكل حتة فيه مهمة: اسم العملية، و **على مين بالظبط**. السطر ده هو اللي بيكشف إن الفلتر بتاعك واخد ملفات مكنتش قاصدها.

و [[-Confirm]] بيطلّع سؤال فيه خمس اختيارات: [[Y]] أيوه للعنصر ده، و [[A]] أيوه للكل، و [[N]] لأ للعنصر ده، و [[L]] لأ للكل، و [[S]] وقّف وادخل جلسة فرعية أبص فيها وارجع.

وتقدر تخلي [[-WhatIf]] الافتراضي في الجلسة كلها بـ [[$WhatIfPreference = $true]]، وساعتها لو عايز تنفّذ بجد تكتب [[-WhatIf:$false]].

وفي سكربتاتك انت: [[[CmdletBinding(SupportsShouldProcess)]]] فوق [[param()]] بيدّي سكربتك نفس الـ parameters دي (درس «[CmdletBinding()]»).`,
          example: R`Remove-Item *.txt -WhatIf
Stop-Service -Name Spooler -WhatIf
Restart-Computer -WhatIf
$WhatIfPreference = $true
$WhatIfPreference = $false`,
          flag: "danger",
          try: R`اعمل فولدر تجربة وحط فيه ملفات، وجرّب [[Get-ChildItem -Recurse | Remove-Item -WhatIf]] وعدّ كام سطر «What if» طلع. بعدين غيّر الفلتر لـ [[-Filter *.log]] وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[New-Item test.txt -WhatIf]] وبعدها [[Test-Path test.txt]].`, done: R`سطر [[What if: Performing the operation "Create File"]] وبعده False: الأمر قالك هيعمل إيه ومعملوش.`, sol: R`~~~powershell
New-Item test.txt -WhatIf
Test-Path test.txt
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Create File" on target "Destination: C:\Users\student\lab\test.txt".
False
~~~

**ليه كده:** [[-WhatIf]] بيخلي الأمر يمشي لحد النقطة اللي كان هيغيّر فيها حاجة، ويطبع سطر بيوصفها بدل ما يعملها. فالسطر بيقولك العملية ([[Create File]]) والهدف بالمسار الكامل، و [[Test-Path]] بيأكد إن مفيش ملف اتعمل.

**الغلطة الشائعة:** تحاول تحفظ سطر الـ What if في متغير ([[$x = New-Item test.txt -WhatIf]]): الـ What if بيتكتب للشاشة مباشرة مش للـ output، فـ [[$x]] بيفضل فاضي.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** شغّل [[$WhatIfPreference = $true]] في الجلسة، وبعدين [[Remove-Item *.txt]] و [[Set-Content x.txt hi -WhatIf:$false]]، وبعدين رجّعه [[$false]].`, done: R`كل ملفات [[txt]] لسه موجودة وطلع سطر [[What if]] لكل واحد، و [[x.txt]] اتعمل فعلًا رغم إن الوضع شغال لأن [[-WhatIf:$false]] بتكسبه، وبعد ما رجّعته كل حاجة بتتنفّذ عادي.`, sol: R`~~~powershell
'a' | Set-Content one.txt; 'b' | Set-Content two.txt
$WhatIfPreference = $true
Remove-Item *.txt
Set-Content x.txt hi -WhatIf:$false
$WhatIfPreference = $false
Get-ChildItem -Name
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\one.txt".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\two.txt".
one.txt
two.txt
x.txt
~~~

**ليه كده:** [[$WhatIfPreference = $true]] بيخلي كل أمر بيدعم [[-WhatIf]] يشتغل كأنك كتبته، فـ [[Remove-Item]] طبع سطرين ومامسحش. لكن [[-WhatIf:$false]] على أمر معيّن بيكسب الـ preference، فـ [[x.txt]] اتعمل فعلًا. وبعد ما رجّعناه [[$false]] كل حاجة بتتنفّذ عادي، والـ ٣ ملفات موجودين.

**الغلطة الشائعة:** تنسى ترجّعه [[$false]]، فتشغّل سكربت بعدها وتفتكر إنه اشتغل وهو مالمسش حاجة. المتغير ده بيعيش لحد ما تقفل النافذة.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** دوّر على أوامر بتغيّر حاجة ومفيهاش [[-WhatIf]] أصلًا: [[Get-Command -Verb Set, Remove, Clear -Module Microsoft.PowerShell.* | Where-Object { $_.Parameters -and -not $_.Parameters.ContainsKey('WhatIf') }]].`, done: R`القايمة فيها أوامر زي [[Set-StrictMode]] و [[Set-Location]]، وتقدر تقول لكل واحد فيهم ليه مينفعش تعتمد على [[-WhatIf]] معاه وتجرّبه إزاي بأمان (في نافذة لوحدها أو على نسخة).`, sol: R`~~~powershell
Get-Command -Verb Set, Remove, Clear -Module Microsoft.PowerShell.* |
    Where-Object { $_.Parameters -and -not $_.Parameters.ContainsKey('WhatIf') } |
    Select-Object -ExpandProperty Name
~~~

~~~text الناتج (PowerShell 7.7)
Remove-Alias
Set-Location
Set-MarkdownOption
Set-PSBreakpoint
Set-PSDebug
Set-StrictMode
Set-TraceSource
~~~

**في 5.1:** [[Set-Location]] و [[Set-PSBreakpoint]] و [[Set-PSDebug]] و [[Set-StrictMode]] و [[Set-TraceSource]] بس ([[Remove-Alias]] و [[Set-MarkdownOption]] مش موجودين هناك).

**ليه الشرط ده:** [[$_.Parameters]] بيبقى فاضي لو الأمر مش متحمّل لسه أو alias، فـ [[$_.Parameters -and]] بيستبعدهم الأول، وبعدها [[-not ...ContainsKey('WhatIf')]] بيسيب اللي ملوش.

**تجرّبهم إزاي بأمان:**
- [[Set-StrictMode]] و [[Set-PSDebug]] و [[Set-TraceSource]]: بيغيّروا سلوك الجلسة كلها، فجرّبهم في نافذة جديدة ([[pwsh -NoProfile]]) واقفلها.
- [[Set-Location]]: مبيغيّرش حاجة على الديسك، بس الأوامر اللي بعده بتشتغل في مكان تاني؛ استخدم [[Push-Location]] و [[Pop-Location]] عشان ترجع.
- [[Remove-Alias]]: بيشيل الاختصار من الجلسة دي بس، وبيرجع مع نافذة جديدة.
- [[Set-PSBreakpoint]]: بيأثّر على السكربت وهو بيشتغل، فجرّبه على نسخة من السكربت.

**الغلطة الشائعة:** تفتكر إن [[$WhatIfPreference = $true]] بيحميك من كل حاجة. الأوامر دي بتتجاهله لأنها مش بتعرفه أصلًا.` },
            { lvl: 'تطبيق', t: R`**ابني:** دالة [[Remove-Tmp]] فيها [[[CmdletBinding(SupportsShouldProcess)]]] وجواها [[Get-ChildItem *.tmp | Remove-Item]] بس. شغّلها بـ [[-WhatIf]] في فولدر فيه ملفين tmp.`, done: R`طلع سطرين [[What if: Performing the operation "Remove File"]] و [[(Get-ChildItem *.tmp).Count]] لسه [[2]]: الـ WhatIf اتنقل لوحده لـ Remove-Item اللي جوه الدالة من غير ما تكتب ولا if. في 7 و 5.1.`, sol: R`~~~powershell
'x' | Set-Content a.tmp; 'y' | Set-Content b.tmp
function Remove-Tmp {
    [CmdletBinding(SupportsShouldProcess)]
    param()
    Get-ChildItem *.tmp | Remove-Item
}
Remove-Tmp -WhatIf
(Get-ChildItem *.tmp).Count
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\a.tmp".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\b.tmp".
2
~~~

**ليه كده:** [[SupportsShouldProcess]] بيدّي الدالة [[-WhatIf]] و [[-Confirm]] جاهزين. ولما تناديها بـ [[-WhatIf]]، PowerShell بيحط [[$WhatIfPreference = $true]] جوه نطاق الدالة، فأي أمر جواها بيدعم [[-WhatIf]] ([[Remove-Item]] هنا) بيورثه لوحده. عشان كده مكتبناش ولا [[if]].

**الغلطة الشائعة:** تكتب جوه الدالة حاجة مش بتدعم [[-WhatIf]] (زي [[[IO.File]::Delete()]] أو برنامج خارجي): دي بتتنفّذ عادي حتى مع [[-WhatIf]]. وقتها لازم [[if ($PSCmdlet.ShouldProcess($path)) { ... }]] بإيدك.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Remove-Item a.txt -WhatIf $false]] بيقع. اقرا الرسالة واكتبه صح.`, done: R`الرسالة [[A positional parameter cannot be found that accepts argument 'False'.]]: الـ switch مبياخدش قيمة بمسافة، فـ [[$false]] اتقرت كـ argument زيادة. والصح [[-WhatIf:$false]] (بنقطتين ومن غير مسافة).`, sol: R`~~~powershell
'a' | Set-Content a.txt
Remove-Item a.txt -WhatIf $false
Remove-Item a.txt -WhatIf:$false
Test-Path a.txt
~~~

~~~text الناتج (PowerShell 7.7)
Remove-Item: A positional parameter cannot be found that accepts argument 'False'.
False
~~~

**في 5.1:** نفس الرسالة بالشكل الطويل ([[Remove-Item : A positional parameter ...]] و [[PositionalParameterNotFound]]).

**ليه وقع:** [[-WhatIf]] switch، يعني وجوده لوحده معناه [[$true]] ومبياخدش القيمة اللي بعده. فـ PowerShell فهم [[-WhatIf]] لوحدها، وبعدين لقى [[$false]] كلمة زيادة، وراح يدوّر على parameter بالموقع ياخدها، ملقاش ([[a.txt]] أخد مكان [[-Path]] خلاص). والرسالة بتقولك اسم الحاجة اللي ملهاش مكان: [[False]].

**الصح:** [[-WhatIf:$false]] بنقطتين ومن غير مسافة، وده اتنفّذ فعلًا و [[Test-Path]] رجّع [[False]] (الملف اتمسح).

**الغلطة الشائعة:** تفتكر إن السطر الأول اتنفّذ كـ WhatIf وعدّى. لأ، الأمر كله اترفض قبل ما يبدأ، ومفيش سطر What if اتطبع أصلًا.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7، فولدر فيه a.txt و b.txt و old.log)
PS> Remove-Item *.txt -WhatIf
What if: Performing the operation "Remove File" on target "C:\...\lab\a.txt".
What if: Performing the operation "Remove File" on target "C:\...\lab\b.txt".

PS> Get-ChildItem
a.txt
b.txt
old.log
~~~

سطرين «What if» بس، لأن [[*.txt]] مطابقتش [[old.log]]. والتلات ملفات لسه موجودين بعد الأمر.

**ودي الفايدة بالظبط:** لو كنت كتبت [[*]] بالغلط، كنت هتشوف تلات سطور بدل اتنين، وتعرف إنك غلطان **قبل** ما تمسح.`,
          deep: {
            why: R`في الترمنال مفيش «undo» ولا سلة مهملات (الافتراضي). [[Remove-Item]] غلط على فولدر غلط = البيانات راحت. [[-WhatIf]] بيكلفك ثانية واحدة وبيوفّر عليك ده.

والأهم: هو مش بيحميك من الأمر، هو بيحميك من **الفلتر**. أغلب الكوارث مش من أمر غلط، من [[*]] أو [[-Recurse]] واخدة أكتر من المقصود.`,
            how: R`الفكرة ورا [[-WhatIf]] اسمها [[ShouldProcess]]. أي أمر بيغيّر حاجة بيسأل جواه: «أنا مسموحلي أعمل العملية دي على الهدف ده؟». والرد بيتحدد من:

| الحالة | بيحصل إيه |
|---|---|
| عادي | بينفّذ |
| [[-WhatIf]] | بيطبع السطر ومبينفذش |
| [[-Confirm]] | بيسأل ويستنى ردك |
| [[$WhatIfPreference = $true]] | كل الأوامر في الجلسة بقت [[-WhatIf]] |
| [[-WhatIf:$false]] | نفّذ بجد حتى لو الـ preference متفعّل |

و [[-Confirm]] ليه أخ اسمه [[$ConfirmPreference]]، وده بياخد [[High]] (الافتراضي) أو [[Medium]] أو [[Low]] أو [[None]]. كل أمر عنده «خطورة» متسجّلة، ولو خطورته أعلى من الـ preference بيسأل لوحده من غير ما تكتب [[-Confirm]]. عشان كده [[Remove-Item]] على فولدر فيه حاجة بيسألك لوحده.

**الفرق بين [[-WhatIf]] و [[-Confirm]]:**

- [[-WhatIf]] للتجربة: شوف الليستة كلها الأول.
- [[-Confirm]] للتنفيذ الحذر: امشي عنصر عنصر.
- والمزيج العملي: [[-WhatIf]] الأول، تراجع الليستة، وبعدين شيلها وشغّل.

**حاجة مهمة:** [[-WhatIf]] مش ضمان كامل. هو بيشتغل على الأوامر اللي داعماه بس. لو السكربت بتاعك فيه [[[System.IO.File]::Delete()]] أو بينادي [[.exe]] خارجي، [[-WhatIf]] مش هيوقّفهم.`,
            when: "قبل أي [[Remove-]] أو [[Move-]] أو [[Set-]] أو [[Stop-]] على حاجة مش لعب. وبالذات لو فيه [[*]] أو [[-Recurse]] أو متغير في المسار.",
            mistakes: R`تحط [[-WhatIf]] في نص الـ pipeline بدل آخره. [[Get-ChildItem -WhatIf | Remove-Item]] ملهاش معنى: [[Get-ChildItem]] مبيغيّرش حاجة أصلًا، والمسح هيتم. الصح [[Get-ChildItem | Remove-Item -WhatIf]].

وتفتكر إن [[-WhatIf]] بتحمي من كل حاجة. أوامر زي [[Format-Volume]] و [[Clear-Disk]] بتدعمها، بس لو ناديت برنامج خارجي زي [[diskpart]] مفيش حماية.

وتسيب [[$WhatIfPreference = $true]] متفعّل وتنسى، وبعدين تقعد تستغرب ليه الأوامر مش بتعمل حاجة.`
          },
          teach: R`## الفكرة

[[-WhatIf]] بيحوّل أي أمر خطير لـ «معاينة». هنشوفه على ملفات، وعلى خدمة، وعلى أخطر أمر في الجهاز كله: قفل الجهاز.

كل الناتج اللي تحت من تشغيل حقيقي على PowerShell 7.7 / ويندوز 11، **ومحصلش أي تغيير**.

---

## ١. [[Remove-Item *.txt -WhatIf]]: على الملفات

الفولدر فيه تلات ملفات: [[a.txt]] و [[b.txt]] و [[old.log]].

~~~powershell
Remove-Item *.txt -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Remove File" on target "C:\...\lab\a.txt".
What if: Performing the operation "Remove File" on target "C:\...\lab\b.txt".
~~~

### نفك السطر

| الحتة | معناها |
|---|---|
| [[What if:]] | «لو كنت نفّذت، كان هيحصل الآتي» |
| [[Performing the operation "Remove File"]] | العملية: مسح ملف |
| [[on target "C:\...\lab\a.txt"]] | على الملف ده بالظبط، بالمسار الكامل |

**والحتة المهمة هي [[on target]].** هي اللي بتقولك الفلتر بتاعك مسك إيه فعلًا.

### نتأكد إن مفيش حاجة اتمسحت

~~~powershell
Get-ChildItem | Select-Object -ExpandProperty Name
~~~

~~~text الناتج (اتشغّل فعلًا)
a.txt
b.txt
old.log
~~~

التلاتة موجودين. وعدد سطور الـ «What if» كان **اتنين** مش تلاتة، لأن [[old.log]] مش [[.txt]].

> لو كنت كتبت [[Remove-Item *]] كنت هتشوف تلات سطور، وده كان هينبهك على طول.

---

## ٢. [[Stop-Service -Name Spooler -WhatIf]]: على خدمة

~~~powershell
Stop-Service -Name Spooler -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Stop-Service" on target "Print Spooler (Spooler)".
~~~

- العملية [[Stop-Service]]، والهدف [[Print Spooler (Spooler)]].
- الهدف هنا طلع بالاسمين: المعروض والقصير. فلو كنت كتبت اسم غلط، كنت هتاخد error بدل السطر ده.
- الخدمة لسه [[Running]]. اتأكدنا بـ [[Get-Service Spooler]].

---

## ٣. [[Restart-Computer -WhatIf]]: على أخطر أمر عندك

~~~powershell
Restart-Computer -WhatIf
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Enable the Local shutdown access rights and restart the computer." on target "localhost (LAB-PC)".
~~~

و [[Stop-Computer -WhatIf]]:

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Stop-Computer" on target "localhost (LAB-PC)".
~~~

### نقرا الناتج

- [[localhost (LAB-PC)]]: الجهاز المحلي، واسمه [[LAB-PC]] (هيبقى اسم جهازك انت).
- وصف العملية في [[Restart-Computer]] بيذكر [[Enable the Local shutdown access rights]]: يعني الأمر جواه بيفعّل صلاحية الإطفاء الأول وبعدين يعمل ريستارت.
- **الجهاز معملش ريستارت.** ودي الحتة اللي بتخليك تقدر تختبر سكربت بيقفل الجهاز وانت مرتاح.

> دي أهم استخدام لـ [[-WhatIf]] في الدروس دي كلها: لما نبني سكربت بيقفل الجهاز في «مشاريع PowerShell»، هنختبره كله بـ [[-WhatIf]] من غير ما الجهاز يقفل ولا مرة.

---

## ٤. [[-Confirm]]: يسألك على كل واحد

~~~powershell
Remove-Item *.txt -Confirm
~~~

~~~text الناتج (الشكل من الـ docs، لأنه محتاج رد منك)
Confirm
Are you sure you want to perform this action?
Performing the operation "Remove File" on target "C:\...\lab\a.txt".
[Y] Yes  [A] Yes to All  [N] No  [L] No to All  [S] Suspend  [?] Help (default is "Y"):
~~~

| الاختيار | معناه |
|---|---|
| [[Y]] | أيوه للعنصر ده بس |
| [[A]] | أيوه لكل اللي جاي، بلاش تسألني تاني |
| [[N]] | لأ للعنصر ده، كمّل للي بعده |
| [[L]] | لأ لكل اللي جاي، وقّف |
| [[S]] | وقّف مؤقتًا وافتحلي جلسة أبص فيها، ولما أكتب [[exit]] أرجع للسؤال |
| [[?]] | اشرحلي الاختيارات دي |

[[S]] دي الحلوة: تقدر توقف في نص عملية، تبص على الملف، وترجع تقرر.

---

## ٥. [[$WhatIfPreference]]: خلي الجلسة كلها «معاينة»

~~~powershell
$WhatIfPreference = $true
Remove-Item old.log
~~~

~~~text الناتج (اتشغّل فعلًا)
What if: Performing the operation "Remove File" on target "C:\...\lab\old.log".
~~~

مكتبناش [[-WhatIf]] وبرضه اشتغل كمعاينة. مفيد لما تبقى بتجرّب سكربت طويل.

وعشان تنفّذ أمر واحد بجد وانت في الوضع ده:

~~~powershell
Remove-Item old.log -WhatIf:$false
~~~

و عشان ترجع كل حاجة لطبيعتها:

~~~powershell
$WhatIfPreference = $false
~~~

> [[-WhatIf:$false]] بالنقطتين دي شكل كتابة الـ switch بقيمة صريحة. أي switch تقدر تكتبها [[-Force:$true]] أو [[-Force:$false]]، ودي بتلزمك لما القيمة جاية من متغير.

---

## إزاي تعرف مين بيدعمهم

~~~powershell
(Get-Command -ParameterName WhatIf).Count
~~~

~~~text الناتج (اتشغّل فعلًا)
84
~~~

٨٣ أمر في الجلسة. ولو أمر معين مش منهم، يبقى هو مش بيغيّر حاجة أصلًا (زي [[Get-]])، أو إنه مش بيدعم المعاينة فخد بالك منه.

---

## الخلاصة

- [[-WhatIf]] = اطبع اللي كنت هعمله ومتعملش. مجاني، وبيكشف غلط الفلتر.
- [[-Confirm]] = اسألني على كل واحد. و [[S]] بتوقف وتفتحلك جلسة تبص فيها.
- السطر المهم في الناتج هو [[on target]]: هو اللي بيقولك مسكت إيه بالظبط.
- [[$WhatIfPreference = $true]] بتعمّم المعاينة على الجلسة، و [[-WhatIf:$false]] بتكسرها لأمر واحد.
- [[-WhatIf]] بتحمي من أوامر PowerShell اللي داعماها بس، مش من برامج خارجية ولا من [[[System.IO.File]::Delete()]].
- حطها في آخر الـ pipeline، على الأمر اللي بيغيّر، مش في أوله.`,
          lines: [
            R`[[*.txt]] wildcard بيمسك كل ملف آخره .txt في الفولدر الحالي، و [[-WhatIf]] بيخلي [[Remove-Item]] يطبع سطر «What if: Performing the operation "Remove File" on target ...» لكل ملف بدل ما يمسحه. اقرا اللستة: لو فيها ملف مش متوقع، غيّر الـ wildcard قبل ما تشيل [[-WhatIf]].`,
            R`[[-Name Spooler]] خدمة الطباعة، و [[-WhatIf]] بيطبع اسم العملية ([[Stop-Service]]) والهدف بالاسمين: الاسم اللي بيظهر [[Print Spooler]] والاسم القصير [[Spooler]] بين قوسين، فتتأكد إنك ماسك الخدمة الصح.`,
            R`[[Restart-Computer]] من غير [[-ComputerName]] معناه جهازك انت، و [[-WhatIf]] بيطبع سطر «What if:» بس والجهاز مش بيعمل restart. ده بيوريك إن حتى أخطر الأوامر بتدعم المعاينة، فجرّبها قبل ما تشغّل سكربت بيقفل أجهزة.`,
            R`[[$WhatIfPreference]] متغير بيتحكم في كل الأوامر اللي بتدعم [[-WhatIf]] في الجلسة دي: لما يبقى [[$true]] كأنك كاتب [[-WhatIf]] على كل أمر، فتقدر تشغّل سكربت كامل كمعاينة. البرامج الخارجية زي [[git]] مش بتتأثر بيه، فهي بتتنفّذ عادي.`,
            R`بيرجّع المتغير لـ [[$false]] فالأوامر تتنفّذ تاني. التأثير بيفضل لحد آخر الجلسة، فلو نسيت السطر ده هتلاقي [[Remove-Item]] و [[Stop-Service]] بيطبعوا «What if» ومش بيعملوا حاجة، ولو قفلت الترمنال وفتحته بيرجع [[$false]] لوحده.`
          ]
        },

        {
          cmd: "Get-Alias",
          pre: ["ps/History والاختصارات", "ps/function"],
          ref: [
            { t: "Microsoft Learn: Get-Alias", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-alias" },
            { t: "Microsoft Learn: Set-Alias", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/set-alias" },
            { t: "Microsoft Learn: about_Aliases", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_aliases" },
            { t: "Microsoft Learn: about_Command_Precedence", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_precedence" },
          ],
          title: "الاختصارات: تفك كود غيرك وتكتب كود مفهوم",
          learn: R`تعرف إن [[ls]] و [[dir]] و [[gci]] كلهم نفس الأمر، وتلاقي الاسم الحقيقي.`,
          out: R`تفهم سكربتات غيرك المليانة اختصارات.`,
          use: {
            prog: R`الاختصار للكتابة السريعة، والاسم الكامل للكود اللي حد تاني هيقراه. نفس قاعدة أسماء المتغيرات.`,
            work: R`لما تنسخ سكربت من النت مليان اختصارات، [[Get-Alias]] بتفكّه لك.`,
          },
          desc: R`[[Get-Alias]] بيقولك الاختصار ده بيشاور على أمر إيه، و [[Get-Alias -Definition <الأمر>]] بيعمل العكس: يقولك الأمر ده ليه اختصارات إيه. ودي اللي بتخليك تقرا كود مكتوب بـ [[gci | ? Length -gt 1KB | % Name]] وتفهمه.

PowerShell بييجي معاه حوالي ١٥٠ اختصار جاهز. منهم اللي جاي من ويندوز ([[dir]] و [[copy]] و [[cls]])، ومنهم اللي جاي من لينكس ([[ls]] و [[cat]] و [[pwd]])، ومنهم اختصارات PowerShell نفسه ([[gci]] و [[%]] و [[?]]).

و [[Options]] في الناتج بيقول الاختصار محمي ولا لأ: [[ReadOnly]] يعني متقدرش تغيّره من غير [[-Force]]، و [[AllScope]] يعني شغال في كل الدوال والسكربتات.

وتعمل اختصار بتاعك بـ [[Set-Alias]]، بس ده بيعيش في الجلسة دي بس؛ عشان يفضل حطه في [[$PROFILE]] (درس «$PROFILE»).

**وقاعدة مهمة:** الاختصارات للترمنال بس. في السكربتات اكتب الاسم الكامل، لأن الاختصار ممكن يبقى متغيّر على جهاز تاني، و [[ls]] على لينكس في PowerShell بيتشال عشان يسيب مكان لـ [[ls]] الحقيقي.`,
          example: R`Get-Alias ls, gci, cat, cd
Get-Alias -Definition Get-ChildItem
Get-Alias | Measure-Object
Set-Alias gh Get-Help
Get-Command gci | Select-Object CommandType, Name, Definition`,
          try: R`شوف [[%]] و [[?]] بيشاوروا على إيه بـ [[Get-Alias -Definition ForEach-Object]] و [[Get-Alias -Definition Where-Object]]. وبعدين حاول [[Get-Alias '?']] وشوف الناتج الغريب واعرف ليه.`,
          practice: [
            { lvl: 'سريع', t: R`**refactor:** فك [[gci | ? Length -gt 1KB | % Name]] بـ [[Get-Alias]] واكتبه بالأسامي الكاملة.`, done: R`كتبته [[Get-ChildItem | Where-Object Length -gt 1KB | ForEach-Object Name]]، والسطرين في نفس الفولدر بيطلّعوا نفس الأسامي ([[Compare-Object]] بين الناتجين مبيطبعش حاجة).`, sol: R`**فك الاختصارات الأول:**

~~~powershell
Get-Alias -Name gci, '%' | Format-Table Name, Definition -AutoSize
Get-Alias -Definition Where-Object | Format-Table Name, Definition -AutoSize
~~~

~~~text الناتج (7.7 و 5.1)
Name Definition
---- ----------
gci  Get-ChildItem
%    ForEach-Object

Name  Definition
----  ----------
?     Where-Object
where Where-Object
~~~

**وبعدين قارن الناتجين** (في فولدر فيه [[big.txt]] و [[mid.log]] أكبر من 1KB و [[small.txt]] صغير):

~~~powershell
$short = gci | ? Length -gt 1KB | % Name
$long = Get-ChildItem | Where-Object Length -gt 1KB | ForEach-Object Name
$long
"compare: " + @(Compare-Object $short $long).Count
~~~

~~~text الناتج (7.7 و 5.1)
big.txt
mid.log
compare: 0
~~~

**ليه [[?]] لوحده:** لو كتبت [[Get-Alias gci, ?, %]] كلهم مع بعض، [[?]] هيتفهم wildcard («أي اسم حرف واحد») ويرجّع [[h]] و [[r]] كمان. فدوّرنا عليه بالعكس بـ [[-Definition Where-Object]].

**ليه [[Compare-Object]]:** بيطبع الفروق بس، فـ [[0]] معناها الناتجين متطابقين. يعني الـ refactor مغيّرش السلوك، وده الشرط الوحيد لأي refactor.

**الغلطة الشائعة:** تكتب [[% Name]] بالكامل [[ForEach-Object -Process Name]]. الصح [[ForEach-Object Name]] (أو [[-MemberName Name]])، لأن الكلمة لوحدها بتروح لـ [[-MemberName]] مش [[-Process]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** شغّل [[Get-Alias curl]] في [[pwsh -NoProfile]] وفي [[powershell -NoProfile]].`, done: R`في 5.1 بيرد [[curl -> Invoke-WebRequest]]، وفي 7 بيقول مفيش alias، فـ [[curl]] هناك بيشغّل [[curl.exe]] الحقيقي. ودي ليه سكربت فيه [[curl -o]] بيشتغل في نسخة وبيقع في التانية.`, sol: R`~~~powershell
"PS $($PSVersionTable.PSVersion.Major)"
Get-Alias curl -ErrorAction SilentlyContinue | Format-Table Name, Definition -AutoSize
(Get-Command curl).CommandType.ToString() + ' -> ' + (Get-Command curl).Name
~~~

~~~text الناتج (PowerShell 7.7)
PS 7
Application -> curl.exe
~~~

~~~text الناتج (PowerShell 5.1)
PS 5

Name Definition
---- ----------
curl Invoke-WebRequest

Alias -> curl
~~~

**ليه كده:** 5.1 فيها alias اسمه [[curl]] بيشاور على [[Invoke-WebRequest]]، والـ alias بيكسب البرنامج في ترتيب البحث، فـ [[curl]] هناك عمره ما بيوصل لـ [[curl.exe]]. في PowerShell 6 الـ alias ده اتشال (هو و [[wget]])، فـ [[curl]] في 7 بيشغّل [[C:\Windows\System32\curl.exe]] اللي جاي مع ويندوز.

**ليه السكربت بيقع:** [[curl -o file.zip https://...]] في 7 = [[curl.exe]] بالـ flags بتاعته، وده صح. في 5.1 = [[Invoke-WebRequest -o ...]]، و [[-o]] هناك بيتفهم اختصار لـ [[-OutFile]] أو [[-OutVariable]] (الاتنين بيبدأوا بـ o)، فالأمر بيقع بـ parameter مش واضح.

**الحل في أي سكربت:** اكتب [[curl.exe]] صراحة لو عايز البرنامج، أو [[Invoke-WebRequest]] باسمه الكامل لو عايز الـ cmdlet. الاسم الكامل بيشتغل نفس الشغل في النسختين.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[expand-aliases.ps1]] بياخد ملف .ps1 ويطبع كل اختصار فيه واسمه الكامل. قارن بالاسم بالظبط ([[Get-Alias | Where-Object Name -eq $word]])، مش [[Get-Alias $word]].`, done: R`على ملف فيه [[gci]] و [[?]] و [[%]] بيطبع ٣ سطور بالظبط. ولو استخدمت [[Get-Alias '?']] هتلاقيها بترجّع ٤ اختصارات، لأن [[?]] هناك wildcard معناها «أي حرف واحد».`, sol: R`**الملف اللي هنجرّب عليه** ([[sample.ps1]]):

~~~powershell sample.ps1
gci -File | ? Length -gt 0 | % Name
Write-Output done
~~~

~~~powershell expand-aliases.ps1
param([Parameter(Mandatory)][string]$Path)
$tokens = [System.Management.Automation.PSParser]::Tokenize((Get-Content $Path -Raw), [ref]$null)
foreach ($t in $tokens | Where-Object Type -eq 'Command') {
    $a = Get-Alias | Where-Object Name -eq $t.Content
    if ($a) { '{0,-4} -> {1}   (line {2})' -f $a.Name, $a.Definition, $t.StartLine }
}
~~~

~~~powershell
.\expand-aliases.ps1 .\sample.ps1
"--- Get-Alias '?' بالـ wildcard:"
Get-Alias '?' | Format-Table Name, Definition -AutoSize
~~~

~~~text الناتج (7.7 و 5.1؛ ترتيب الجدول التاني مختلف في 5.1)
gci  -> Get-ChildItem   (line 1)
?    -> Where-Object   (line 1)
%    -> ForEach-Object   (line 1)
--- Get-Alias '?' بالـ wildcard:

Name Definition
---- ----------
?    Where-Object
%    ForEach-Object
h    Get-History
r    Invoke-History
~~~

**ليه [[PSParser]]:** لو قسّمت السطر بالمسافات هتمسك كلمات مش أوامر ([[-File]] و [[Length]] و [[Name]] و [[done]]). [[Tokenize]] بيقرا الكود زي ما PowerShell بيقراه، والـ tokens اللي نوعها [[Command]] هي اللي في مكان الأمر بس، فطلعت [[gci]] و [[?]] و [[%]] و [[Write-Output]]، و [[Write-Output]] اتخطّى لأنه مش alias. وشغال في 7 و 5.1.

**ليه [[-eq]]:** [[Get-Alias '?']] بيعامل [[?]] كـ wildcard فرجّع ٤ اختصارات (كل اسم حرف واحد)، فلو استخدمته هتطبع ٤ سطور لـ [[?]] لوحدها. [[Where-Object Name -eq]] بيقارن حرف بحرف من غير wildcards.

**الغلطة الشائعة:** تستبدل الاختصار بـ [[-replace]] على النص كله، فتبوّظ كلمة [[gci]] لو موجودة جوه string أو comment. الـ tokens بتفرّق بين الأمر والنص.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[ls]] في PowerShell هو [[Get-ChildItem]]. توقّع [[ls -la]] هيعمل إيه زي لينكس ولا لأ، وبعدين شغّله.`, done: R`بيقع بـ [[A parameter cannot be found that matches parameter name 'la'.]] في 7 و 5.1: الـ alias بيغيّر الاسم بس مش الـ flags. والمقابل [[ls -Force]].`, sol: R`~~~powershell
ls -la
ls -Force | Select-Object -First 1 -ExpandProperty Name
~~~

~~~text الناتج (PowerShell 7.7)
Get-ChildItem: A parameter cannot be found that matches parameter name 'la'.
~~~

**في 5.1:** نفس الرسالة بالشكل الطويل ([[NamedParameterNotFound]]). والسطر التاني مطبعش حاجة في النسختين لأن فولدر التجربة كان فاضي؛ في فولدر فيه ملفات بيطبع أول اسم (حتى المخفي).

**ليه:** [[ls]] اسم تاني لـ [[Get-ChildItem]] وبس. الـ flags اللي بتكتبها بعده بتروح لـ [[Get-ChildItem]]، وهو معندوش [[-la]] (ولا حتى parameter بيبدأ بـ la). لاحظ إن الرسالة جاية من [[Get-ChildItem]] مش من [[ls]]: ده دليل إن الـ alias اتحوّل قبل التنفيذ.

**المقابل:** [[-a]] في لينكس (اعرض المخفي) = [[-Force]] هنا. و [[-l]] (التفاصيل) مش محتاجها، لأن [[Get-ChildItem]] بيطبع جدول بالتفاصيل لوحده.

**الغلطة الشائعة:** تفتكر إن [[ls]] في PowerShell 7 على لينكس نفس الحاجة: هناك [[ls]] مش alias أصلًا، وبيشغّل [[/bin/ls]] الحقيقي، فـ [[ls -la]] بيشتغل.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Set-Alias ll 'Get-ChildItem -Force']] وبعدين [[ll]]. اقرا الرسالة، واعمل [[ll]] اللي بيشتغل فعلًا.`, done: R`[[ll]] بيطلع [[The term 'Get-ChildItem -Force' is not recognized]]: الـ alias اسم تاني لأمر واحد ومينفعش ياخد parameters. والحل [[function ll { Get-ChildItem -Force @args }]]، و [[ll *.txt]] بيشتغل.`, sol: R`~~~powershell
Set-Alias ll 'Get-ChildItem -Force'
ll
Remove-Item Alias:ll
function ll { Get-ChildItem -Force @args }
ll *.txt | Select-Object -ExpandProperty Name
~~~

~~~text الناتج (PowerShell 7.7، في فولدر فيه a.txt و b.log و .hidden.txt مخفي)
ll: The term 'Get-ChildItem -Force' is not recognized as a name of a cmdlet, function, script file, or executable program. Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
.hidden.txt
a.txt
~~~

**في 5.1:** نفس الكلام، والرسالة [[is not recognized as the name of a cmdlet, function, script file, or operable program]].

**ليه:** [[Set-Alias]] مبيتأكدش من حاجة، بيحفظ النص زي ما هو. ولما تكتب [[ll]]، PowerShell بيدوّر على أمر **اسمه** [[Get-ChildItem -Force]] بالمسافة، ومفيش. الـ alias اسم تاني لأمر واحد، مش أمر بـ parameters.

**الـ function:** [[@args]] بيبعت أي حاجة كتبتها بعد [[ll]] زي ما هي لـ [[Get-ChildItem]]، فـ [[ll *.txt]] = [[Get-ChildItem -Force *.txt]]، وطلع [[.hidden.txt]] المخفي (بسبب [[-Force]]) و [[a.txt]]، ومطلعش [[b.log]]. و [[Remove-Item Alias:ll]] قبلها عشان الـ alias بيكسب الـ function في ترتيب البحث.

**الغلطة الشائعة:** تعرّف الـ function وتنسى تشيل الـ alias القديم من البروفايل، فتفضل الرسالة تطلع وانت متأكد إن الـ function صح.` },
            { lvl: 'تحدي', t: R`**ابني أداة صغيرة:** دالة [[Test-FunctionName]] بتاخد اسم أو أكتر، وتقول لكل واحد: فاضي ولا محجوز، ولو محجوز محجوز بإيه (alias ولا cmdlet ولا برنامج). جرّبها على [[Type]] و [[Send-Text]] و [[Sort]] و [[Notify]] و [[Move-Robot]] و [[ping]].`, done: R`بترجّع object لكل اسم فيه [[Name]] و [[Free]] و [[TakenBy]]، و [[Type]] محجوز بـ [[Alias:type]]، و [[Send-Text]] و [[Move-Robot]] فاضيين، و [[ping]] محجوز ببرنامج، في 7 و 5.1.`, sol: R`~~~powershell namecheck.ps1
function Test-FunctionName {
    param([Parameter(Mandatory)][string[]]$Name)
    foreach ($n in $Name) {
        $taken = @(Get-Command $n -All -ErrorAction SilentlyContinue)
        if ($taken.Count -eq 0) { [pscustomobject]@{ Name = $n; Free = $true; TakenBy = '' } }
        else { [pscustomobject]@{ Name = $n; Free = $false; TakenBy = ($taken | ForEach-Object { "$($_.CommandType):$($_.Name)" }) -join ', ' } }
    }
}
Test-FunctionName Type, Send-Text, Sort, Notify, Move-Robot, ping
~~~

~~~text الناتج (اتشغّل فعلًا: 7.7 و 5.1)
Name        Free TakenBy
----        ---- -------
Type       False Alias:type
Send-Text   True
Sort       False Alias:sort, Application:sort.exe, Application:sort.exe
Notify      True
Move-Robot  True
ping       False Application:PING.EXE
~~~

**ليه كده:** [[Get-Command -All]] بيرجّع كل الأوامر بالاسم ده بترتيب الأولوية، و [[@( )]] بيضمن إن الناتج array حتى لو واحد أو مفيش، فـ [[.Count]] صح دايمًا. و [[-ErrorAction SilentlyContinue]] عشان الاسم الفاضي ميطلّعش خطأ أحمر. و [[sort.exe]] طلع مرتين لأن الـ PATH اللي اتجرّب منه فيه نسخة ويندوز ونسخة Git.

والاسم «الفاضي» دلوقتي ممكن يتحجز بعدين: لو موديول اتحمّل فيه alias بنفس الاسم. فعل-اسم بيقلل الفرصة دي جدًا.

الغلطة الشائعة: [[Get-Command $n]] من غير [[-All]]، فتشوف أول واحد بس، ومتعرفش إن فيه برنامج بنفس الاسم مستخبي وراه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** function صغيرة اسمها [[R]] بتطبع تقرير: [[function R([string]$Name) { "my R ran: $Name" }]]، وبعدين [[R report]]. اقرا الرسالة واعرف مين اللي اشتغل.`, done: R`الرسالة [[Cannot locate the history for command line report.]] في 7 و 5.1: فيه alias جاهز اسمه [[r]] لـ [[Invoke-History]]، والـ alias بيكسب الـ function في ترتيب البحث، والأسامي مش حساسة للحروف. [[Get-Command R -All]] بيوري الاتنين. والحل اسم تاني ([[Show-Report]])، أو [[Remove-Item Alias:R]] في الجلسة.`, sol: R`~~~powershell
function R([string]$Name) { "my R ran: $Name" }
try { R report } catch { 'ERR: ' + $_.Exception.Message }
try { R 42 } catch { 'ERR: ' + $_.Exception.Message }
Get-Command R -All | ForEach-Object { '{0} {1} -> {2}' -f $_.CommandType, $_.Name, $_.Definition }
(Get-Command R).CommandType
Remove-Item Alias:R
R report
~~~

~~~text الناتج (7.7 و 5.1)
ERR: Cannot locate the history for command line report.
ERR: Cannot locate the history for Id 42.
Alias r -> Invoke-History
Function R -> param([string]$Name)
 "my R ran: $Name"
Alias
my R ran: report
~~~

**ليه:** لما اسم واحد يبقى alias و function، PowerShell بيدوّر بالترتيب: alias الأول، وبعدين function، وبعدين cmdlet، وبعدين برنامج. و [[r]] و [[R]] نفس الاسم لأن الأسامي مش حساسة للحروف. فـ [[R report]] شغّل [[Invoke-History report]]، اللي بيدوّر في تاريخ الجلسة على أمر بيبدأ بـ report (ولو رقم بيدوّر على Id)، وملقاش. [[Get-Command R -All]] بيطلّع كل اللي بالاسم ده بالترتيب، و [[(Get-Command R).CommandType]] بيقول مين اللي هيكسب: [[Alias]].

**الأخطر من الرسالة:** في نافذة عادية فيها تاريخ، [[R]] من غير كلام بعده بيعيد تشغيل **آخر أمر** كتبته (ده شغل [[Invoke-History]] من التوثيق). في التجربة بـ [[-Command]] مكانش فيه تاريخ، فطلع [[Cannot locate most recent history.]] بس.

**الحل:** اسم function بصيغة فعل-اسم ([[Show-Report]]) مش هيتصادم مع alias جاهز. ولو لازم الاسم القصير: [[Remove-Item Alias:R]] بيشيل الـ alias من الجلسة دي بس (حطه في البروفايل لو عايزه دايمًا)، وبعدها [[R report]] طبع [[my R ran: report]].

**الغلطة الشائعة:** تعرّف function باسم حرف أو حرفين ([[r]] و [[h]] و [[ls]] و [[sc]]) من غير ما تسأل [[Get-Command <الاسم> -All]] الأول: كتير منهم aliases جاهزة.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Alias -Definition ForEach-Object

CommandType     Name                      Definition
-----------     ----                      ----------
Alias           % -> ForEach-Object
Alias           foreach -> ForEach-Object

PS> Get-Alias -Definition Where-Object

CommandType     Name                      Definition
-----------     ----                      ----------
Alias           ? -> Where-Object
Alias           where -> Where-Object
~~~

أما [[Get-Alias '?']] فبيطلّع **كل الاختصارات اللي اسمها حرف واحد**:

~~~text الناتج
Name Definition     Options
---- ----------     -------
?    Where-Object   ReadOnly, AllScope
%    ForEach-Object ReadOnly, AllScope
h    Get-History
r    Invoke-History
~~~

**ليه؟** لأن [[?]] في PowerShell wildcard معناها «أي حرف واحد»، و [[Get-Alias]] بيقبل wildcards في الاسم. فهو فهمها «هات أي اختصار طوله حرف واحد» مش «هات الاختصار المسمّى ؟».

والحل لو عايز الاختصار ده بالذات: دوّر بالعكس ([[-Definition Where-Object]]) زي فوق.`,
          deep: {
            why: R`هتقرا أكواد في النت مكتوبة بالاختصارات، وهتلاقي [[gci]] و [[sls]] و [[iwr]] من غير ما تعرف دي إيه. [[Get-Alias]] بيفكها في ثانية.

والاتجاه التاني مهم كمان: انت بتكتب في الترمنال طول اليوم، والاختصار بيوفّر وقت حقيقي.`,
            how: R`الاختصارات في PowerShell مش مجرد «نسخ ولصق» زي [[doskey]] في CMD ولا [[alias]] في bash. هي **اسم تاني لنفس الأمر**، فبتاخد نفس الـ parameters بالظبط. [[gci -Recurse]] شغالة لأن [[gci]] هو [[Get-ChildItem]] بعينه.

وعشان كده مينفعش تعمل alias فيه parameters: [[Set-Alias ll "Get-ChildItem -Force"]] **مش** هتشتغل. اللي بيعمل ده دالة:

~~~powershell
function ll { Get-ChildItem -Force @args }
~~~

[[@args]] بتمرّر أي حاجة كتبتها بعد [[ll]] للأمر اللي جوه.

**الاختصارات اللي من ويندوز ولينكس:**

| تكتب | في الحقيقة |
|---|---|
| [[dir]] / [[ls]] / [[gci]] | [[Get-ChildItem]]: يعرض الملفات والفولدرات اللي في مكان |
| [[cat]] / [[type]] / [[gc]] | [[Get-Content]]: يقرا محتوى ملف سطر سطر |
| [[cd]] / [[chdir]] / [[sl]] | [[Set-Location]]: ينقلك لفولدر تاني |
| [[cls]] / [[clear]] | [[Clear-Host]]: يمسح الشاشة بس، مش الـ history |
| [[%]] | [[ForEach-Object]]: يشغّل بلوك لكل object جاي في الـ pipe |
| [[?]] | [[Where-Object]]: يسيب الـ objects اللي ماشية مع الشرط بس |
| [[iwr]] | [[Invoke-WebRequest]]: يطلب صفحة أو API من النت |
| [[sls]] | [[Select-String]]: يدوّر على نص جوه ملفات أو ناتج، زي grep |

**تعرف الاختصار ورا الأمر:** [[Get-Command gci]] بيطلّع الاسم الحقيقي في العمود [[Name]] نفسه ([[gci -> Get-ChildItem]]) وفي خاصية [[Definition]]، و [[Get-Help <أمر>]] بيعرض قسم [[ALIASES]].

**على لينكس وماك:** PowerShell بيشيل الاختصارات اللي بتتعارض مع أوامر النظام ([[ls]] و [[cat]] و [[man]] و [[mv]] و [[cp]] و [[rm]] و [[pwd]])، عشان لما تكتب [[ls]] هناك تاخد الأمر الحقيقي. وده السبب التاني إن السكربت ميعتمدش على اختصار.`,
            when: "لما تقرا كود مش فاهمه. ولما تبقى بتكتب في الترمنال كتير وعايز توفّر ضغطات.",
            mistakes: R`تستخدم الاختصارات في سكربت هيشتغل على جهاز تاني. ولا هتشتغل على لينكس، ولا اللي بعدك هيفهمها، و [[PSScriptAnalyzer]] هينبهك عليها بقاعدة [[PSAvoidUsingCmdletAliases]].

وتحاول تحط parameters جوه [[Set-Alias]]. ده شغل دالة مش alias.

وتنسى إن [[?]] و [[*]] wildcards، فتدوّر على اختصار باسمه وتاخد نتايج مش متوقعة.

وتسمّي دالة باسم كلمة إنجليزي قصيرة ([[Type]] أو [[Move]] أو [[Sort]] أو [[Start]]): الاسم ده alias موجود، والـ alias بيسبق الدالة، فدالتك مبتتنادىش خالص والرسالة بتيجي من أمر تاني ([[Cannot find path]]). اكشف بـ [[Get-Command <الاسم> -All]] وسمّي بفعل-اسم.`
          },
          teach: R`## الفكرة

الاختصار في PowerShell هو **اسم تاني لنفس الأمر**. هنشوف إزاي نفكه، وإزاي نعمل واحد، وإزاي ده بيختلف عن bash و CMD.

كل الناتج من PowerShell 7.7 على ويندوز 11.

---

## ١. [[Get-Alias ls, gci, cat, cd]]: الاختصار ده إيه؟

~~~powershell
Get-Alias ls, gci, cat, cd
~~~

~~~text الناتج (اتشغّل فعلًا)
Name Definition    Options
---- ----------    -------
ls   Get-ChildItem    None
gci  Get-ChildItem    ReadOnly
cat  Get-Content      None
cd   Set-Location  AllScope
~~~

### نقرا الناتج

- [[ls]] و [[gci]] الاتنين على نفس الأمر. يعني [[ls]] هنا **مش** برنامج لينكس، ده اسم تاني لـ [[Get-ChildItem]].
- [[Options]] بيقول الاختصار محمي قد إيه:

| القيمة | معناها |
|---|---|
| [[None]] | عادي، تقدر تغيّره بـ [[Set-Alias]] |
| [[ReadOnly]] | محمي، محتاج [[Set-Alias -Force]] عشان تغيّره |
| [[AllScope]] | موجود في كل الدوال والسكربتات، مش بس المستوى الحالي |

- [[gci]] [[ReadOnly]] لأنه اختصار رسمي من PowerShell، لكن [[ls]] [[None]] لأنه اختصار «راحة» ممكن تدوسه.

---

## ٢. [[Get-Alias -Definition Get-ChildItem]]: الاتجاه العكسي

~~~powershell
Get-Alias -Definition Get-ChildItem
~~~

~~~text الناتج (اتشغّل فعلًا)
CommandType     Name
-----------     ----
Alias           dir -> Get-ChildItem
Alias           gci -> Get-ChildItem
Alias           ls -> Get-ChildItem
~~~

تلات اختصارات لنفس الأمر: واحد من CMD ([[dir]])، وواحد من لينكس ([[ls]])، وواحد من PowerShell ([[gci]]).

**ليه كده؟** عشان أي حد جاي من أي خلفية يكتب اللي اتعوّد عليه ويشتغل.

> [[-Definition]] هي الطريقة الصح لما الاسم فيه رموز زي [[?]] و [[%]]، لأن دول wildcards لو كتبتهم في [[-Name]].

---

## ٣. كام اختصار عندي أصلًا؟

~~~powershell
Get-Alias | Measure-Object
~~~

~~~text الناتج (اتشغّل فعلًا: 7.7 = 140 و 5.1 = 158؛ بيختلف حسب الموديولات المحمّلة)
Count    : 140
Average  :
Sum      :
Maximum  :
Minimum  :
Property :
~~~

[[Measure-Object]] بيعد العناصر. ١٥٤ اختصار جاهز من أول ما تفتح.

---

## ٤. [[Set-Alias gh Get-Help]]: اعمل اختصارك

~~~powershell
Set-Alias gh Get-Help
Get-Alias gh
~~~

~~~text الناتج (اتشغّل فعلًا)
Name Definition Options
---- ---------- -------
gh   Get-Help      None
~~~

ودلوقتي [[gh Stop-Service]] = [[Get-Help Stop-Service]].

**بس خد بالك:** ده عايش في الجلسة دي بس. اقفل الترمنال وهيروح. عشان يفضل، حطه في ملف [[$PROFILE]].

### الحد اللي مينفعش تعدّيه

~~~powershell
Set-Alias ll "Get-ChildItem -Force"
ll
~~~

~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
ll: The term 'Get-ChildItem -Force' is not recognized as a name of a cmdlet, function, script file, or executable program.
~~~

[[Set-Alias]] نفسه عدّى من غير ولا كلمة: مبيتأكدش من حاجة. الخطأ بيطلع لما تنادي [[ll]].

**ليه؟** لأن الـ alias اسم لأمر، مش نص بيتلصق. هو دوّر على أمر **اسمه** [[Get-ChildItem -Force]] (بالمسافة والشرطة) وملقاهوش.

**الحل: دالة.**

~~~powershell
function ll { Get-ChildItem -Force @args }
ll
~~~

[[@args]] معناها «أي حاجة اتكتبت بعد [[ll]]، مرّرها زي ما هي». فـ [[ll C:\Windows]] بتشتغل.

> ودي حتة بتفرّق PowerShell عن bash: في bash [[alias ll='ls -la']] شغالة لأن الـ alias هناك **نص بيتلصق** قبل التنفيذ. في PowerShell الـ alias **اسم لأمر**، فالحاجات اللي فيها parameters بتتعمل بدوال.

---

## ٥. الاختصار ده رايح لفين بالظبط؟

~~~powershell
Get-Command gci | Select-Object CommandType, Name, Definition
~~~

~~~text الناتج (اتشغّل فعلًا)
CommandType Name Definition
----------- ---- ----------
      Alias gci  Get-ChildItem
~~~

[[Definition]] في الـ alias هو الأمر اللي بيشاور عليه. وفيه كمان خاصية [[ResolvedCommand]] (الأمر النهائي بعد فك كل الاختصارات، مفيدة لو alias بيشاور على alias)، بس اتجرّبت في جلسة جديدة في 5.1 و 7 وطلعت **فاضية** لحد ما موديول الأمر يتحمّل (بعد أول [[Get-ChildItem]]). عشان كده المثال بيستخدم [[Definition]]: بتطلع على طول.

---

## ٦. الـ alias بيسبق الدالة: فخ [[Type]] و [[Move]]

سكربت تجربة فيه دالة بتكتب نص في برنامج، واسمها [[Type]]. ودالة تانية بتحرّك حاجة، واسمها [[Move]]. شغّلناه:

~~~powershell alias1.ps1
function Type($text) { "typing: $text" }
Type "hello"
function Move($to) { "moving to $to" }
Move "room2"
~~~

~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7، المسار اتقصّر)
Get-Content: ...\alias1.ps1:2
Line |
   2 |  Type "hello"
     |  ~~~~~~~~~~~~
     | Cannot find path '...\lab\hello' because it does not exist.

Move-Item: ...\alias1.ps1:4
     | Cannot find path '...\lab\room2' because it does not exist.
~~~

الرسالة بتقول [[Get-Content]] و [[Move-Item]]، مش دالتك. يعني دالتك **متنادتش أصلًا**: [[type]] alias لـ [[Get-Content]] (من CMD، زي [[type file.txt]])، و [[move]] alias لـ [[Move-Item]]. فـ [["hello"]] اتعامل كمسار ملف. وفي 5.1 نفس الحكاية: [[Type : Cannot find path ...]] و [[GetContentCommand]].

### ليه؟ ترتيب البحث عن الأمر

لما تكتب اسم، PowerShell بيدوّر بالترتيب ده (من [[about_Command_Precedence]])، وأول واحد يلاقيه هو اللي بيشتغل:

| الترتيب | النوع | مثال |
|---|---|---|
| ١ | Alias | [[type]] و [[move]] و [[ls]] |
| ٢ | Function | دالتك [[Type]] |
| ٣ | Cmdlet | [[Get-Content]] |
| ٤ | برنامج خارجي | [[type.exe]] لو موجود في PATH |

والأسامي مش حساسة لحالة الحروف: [[Type]] و [[type]] واحد.

### الكشف: [[Get-Command -All]]

~~~powershell
Get-Command Type -All | Format-Table CommandType, Name -AutoSize
~~~

~~~text الناتج (اتشغّل فعلًا: 7.7 و 5.1، بعد ما الدالة اتعرّفت)
CommandType Name
----------- ----
      Alias type
   Function Type
~~~

[[-All]] بيطلّع **كل** الحاجات اللي بالاسم ده بترتيب الأولوية، مش أول واحدة بس. أول سطر هو اللي بيكسب. ده أول أمر تشغّله لما دالة «مش بتتنادى» أو الخطأ جاي من أمر مكتبتوش.

### الحل

سمّي بفعل-اسم ([[Send-Text]] و [[Move-Robot]])، زي باقي PowerShell. الأسامي دي مستحيل تتعارض مع alias موجود:

~~~powershell
function Send-Text($text) { "typing: $text" }
Send-Text "hello"
~~~

~~~text الناتج (اتشغّل فعلًا)
typing: hello
~~~

وكلمات إنجليزي قصيرة كتير محجوزة. اتجرّبت في 7.7 و 5.1 وكلها alias: [[Type]] و [[Move]] و [[Copy]] و [[Start]] و [[Sort]] و [[Where]] و [[Select]] و [[Measure]] و [[Group]].

| البديل | ليه اترفض |
|---|---|
| [[Remove-Item Alias:type]] قبل الدالة | بيشتغل، بس بيشيل [[type]] من الجلسة كلها، وأي حد بيستخدمه بعد سكربتك هيتفاجئ. وفي 5.1 الـ alias ده [[AllScope]] |
| [[& $function:Type "x"]] أو [[& (Get-Command Type -CommandType Function) "x"]] | بيشتغلوا (اتجرّبوا)، بس كل نداء لازم يتكتب كده، ومحدش هيفتكر |

> قبل ما تقول «البرنامج فيه عيب» من سكربت تجربة: اتأكد إن السكربت نفسه شغّال. هنا البرنامج اللي كنا بنختبره كان سليم، والعيب كان في اسم دالة في سكربت التجربة.

---

## جدول: الاختصارات اللي هتقابلها كتير

| الاختصار | الأمر الكامل | جاي منين |
|---|---|---|
| [[gci]] / [[ls]] / [[dir]] | [[Get-ChildItem]] | PowerShell / لينكس / CMD |
| [[gc]] / [[cat]] / [[type]] | [[Get-Content]] | PowerShell / لينكس / CMD |
| [[sl]] / [[cd]] | [[Set-Location]] | PowerShell / الكل |
| [[%]] | [[ForEach-Object]] | PowerShell |
| [[?]] / [[where]] | [[Where-Object]] | PowerShell |
| [[select]] | [[Select-Object]] | PowerShell |
| [[sls]] | [[Select-String]] | PowerShell |
| [[iwr]] | [[Invoke-WebRequest]] | PowerShell |
| [[irm]] | [[Invoke-RestMethod]] | PowerShell |
| [[cls]] / [[clear]] | [[Clear-Host]] | CMD / لينكس |

---

## الخلاصة

- الـ alias في PowerShell **اسم تاني لأمر**، مش نص بيتلصق زي bash. فمفيش parameters جواه؛ اللي بيعمل كده دالة بـ [[@args]].
- [[Get-Alias <اسم>]] بيفك الاختصار، و [[Get-Alias -Definition <أمر>]] بيعمل العكس.
- [[?]] و [[*]] في الاسم بيتعاملوا كـ wildcards، فاستخدم [[-Definition]] معاهم.
- [[Options]] بيقولك [[ReadOnly]] (محمي) و [[AllScope]] (في كل مكان).
- [[Set-Alias]] عايش للجلسة بس؛ للدوام حطه في [[$PROFILE]].
- **في السكربتات اكتب الاسم الكامل.** الاختصارات مش مضمونة على كل نظام، و [[PSScriptAnalyzer]] بينبّه عليها.
- الـ alias بيسبق الدالة: دالة اسمها [[Type]] أو [[Move]] مبتتناديش. [[Get-Command <اسم> -All]] بيكشف، وفعل-اسم بيمنع.`,
          lines: [
            R`[[Get-Alias]] بياخد كذا اسم بالفاصلة ويرجّع لكل واحد [[Definition]] (الأمر الحقيقي اللي بيشاور عليه، زي [[ls]] بيروح لـ [[Get-ChildItem]]) و [[Options]]: [[ReadOnly]] يعني مينفعش تغيّره من غير [[-Force]]، و [[AllScope]] (زي [[cd]]) يعني موجود في كل scope ومينفعش تشيل الخاصية دي. والقيم بتختلف بين 5.1 و 7.`,
            R`[[-Definition]] بيقلب السؤال: بدل «الاختصار ده إيه»، «الأمر ده ليه اختصارات إيه»، فيطلع [[dir]] و [[gci]] و [[ls]]. وده الطريقة الآمنة مع اختصارات زي [[?]] و [[%]]: لو كتبتهم كأسامي في [[Get-Alias]] هيتفهموا wildcard ويجيبوا حاجات كتير.`,
            R`[[Get-Alias]] من غير أسامي بيجيب كل الاختصارات، و [[Measure-Object]] بيعدّهم ويطلّع [[Count]]. العدد بيختلف حسب النسخة (5.1 فيه اختصارات أكتر، زي [[curl]] و [[wget]] اللي اتشالوا من 7) وحسب الموديولات اللي اتحمّلت.`,
            R`[[Set-Alias]] بيعمل اختصار جديد: الاسم الأول ([[gh]]) والأمر اللي بيشاور عليه ([[Get-Help]]). بيعيش لحد ما تقفل الترمنال بس؛ عشان يفضل حطه في ملف [[$PROFILE]]. خلي بالك: الاختصار بيكسب على البرامج الخارجية، فلو عندك GitHub CLI اسمه [[gh]] كمان، [[gh]] هيفتح Get-Help بداله.`,
            R`[[Get-Command]] على اختصار بيرجّع [[CommandType]] = [[Alias]]، و [[Definition]] فيها الأمر اللي الاختصار بيشاور عليه ([[Get-ChildItem]]). اخترنا [[Definition]] مش [[ResolvedCommand]] لأن التانية اتجرّبت في جلسة جديدة (5.1 و 7) وطلعت فاضية لحد ما موديول الأمر يتحمّل.`
          ]
        },

        {
          cmd: "Update-Help و about_",
          pre: ["ps/Get-Help"],
          ref: [
            { t: "Microsoft Learn: Update-Help", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/update-help" },
            { t: "Microsoft Learn: Get-Help", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help" },
            { t: "Microsoft Learn: about_Updatable_Help", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_updatable_help" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
          ],
          title: "صفحات المفاهيم، ولما المساعدة مش متحمّلة",
          learn: R`تجيب التوثيق الكامل على جهازك، وتقرا مواضيع الشرح (about_) مش الأوامر بس.`,
          out: R`يبقى معاك مرجع شغال من غير إنترنت.`,
          use: {
            net: R`على سيرفر مقفول من النت، التوثيق المحلي هو كل اللي معاك.`,
            cs: R`الفرق بين توثيق الأمر وتوثيق المفهوم: الأول بيقولك إزاي، والتاني بيقولك ليه.`,
          },
          desc: R`غير مساعدة الأوامر، PowerShell فيه نوع تاني من الصفحات اسمه [[about_]]: صفحات بتشرح **مفهوم** مش أمر. زي [[about_Operators]] (كل العمليات) و [[about_If]] و [[about_Functions]] و [[about_Comparison_Operators]].

بس فيه مفاجأة على ويندوز: **ملفات المساعدة مش بتيجي مسطّبة.** لو كتبت [[Get-Help about_Operators]] على جهاز جديد هتاخد رسالة «could not find about_Operators in a help file in this session».

[[Update-Help]] بينزّلهم مرة واحدة. في PowerShell 7 بينزّل لليوزر بتاعك ومش محتاج أدمن؛ في 5.1 لازم تفتح PowerShell كأدمن. وبعدها [[Get-Help about_*]] بيطلّع أكتر من ١٠٠ موضوع.

ولو مش عايز تنزّل: [[-Online]] بتفتح الصفحة على موقع Microsoft في المتصفح، وبتشتغل على طول.

وبعد ما تنزّلهم، أقوى حاجة: [[Get-Help -Name "*" -Category HelpFile]] أو [[Get-Help about_* | Where-Object Synopsis -match "كلمة"]] عشان تدوّر جوه المواضيع نفسها.`,
          example: R`Get-Help about_*
Get-Help about_Operators
Get-Help about_Operators -Online
Update-Help -Scope CurrentUser -ErrorAction SilentlyContinue
Get-Help Get-ChildItem -Examples`,
          try: R`شغّل [[Get-Help about_*]] على جهازك وعدّ كام موضوع طلع. لو أقل من ٢٠، يبقى ملفات المساعدة مش متحمّلة. وجرّب [[Get-Help about_Comparison_Operators -Online]] من غير أي تحميل.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** اعدّ صفحات المفاهيم عندك: [[(Get-Help about_*).Count]].`, done: R`لو الرقم صغير (أقل من ٢٠) ملفات المساعدة مش متحمّلة. اكتب الرقم، وبعد [[Update-Help -Scope CurrentUser]] في 7 اعدّ تاني والرقم يزيد.`, sol: R`~~~powershell
(Get-Help about_*).Count
Get-Help about_* | Select-Object -ExpandProperty Name
~~~

~~~text الناتج (7.7 و 5.1 على جهاز التجربة)
5
about_BeforeEach_AfterEach
about_Mocking
about_Pester
about_should
about_TestDrive
~~~

**ليه ٥:** الصفحات الخمسة دي جاية مع موديول Pester اللي في ويندوز أصلًا، مش مع PowerShell. يعني ملفات مساعدة PowerShell نفسها مش متحمّلة خالص (المساعدة بتتحمّل منفصلة من النت). جهاز متحمّل عليه المساعدة بيطلّع أكتر من ١٠٠ صفحة.

**بعد التحميل (من التوثيق، ماتشغّلش هنا):** [[Update-Help -Scope CurrentUser]] في 7 بينزّل الملفات لفولدرك ([[Documents\PowerShell\Help]]) من غير أدمن، وبعدها نفس العدّ بيطلع بالمئات. ماشغّلناهوش في التجربة عشان بينزّل من النت ويكتب في البروفايل الحقيقي.

**الغلطة الشائعة:** تفتكر إن [[about_]] فاضية يعني الأمر بايظ. هي مش بايظة، الملفات مش موجودة؛ وكل صفحة ليها نسخة على Microsoft Learn بـ [[-Online]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[Get-Help Get-ChildItem -Examples]] قبل التحميل وبعده.`, done: R`قبل التحميل بيطلّع الاسم والاختصارات بس، ومعاهم [[Get-Help cannot find the Help files for this cmdlet on this computer. It is displaying only partial help.]]. وبعد التحميل بيطلّع أمثلة مرقّمة كل واحد فيه كود وشرح.`, sol: R`~~~powershell
Get-Help Get-ChildItem -Examples
~~~

~~~text الناتج قبل التحميل (PowerShell 7.7)
NAME
    Get-ChildItem

ALIASES
    gci
    ls
    dir

REMARKS
    Get-Help cannot find the Help files for this cmdlet on this computer. It is displaying only partial help.
        -- To download and install Help files for the module that includes this cmdlet, use Update-Help.
        -- To view the Help topic for this cmdlet online, type: "Get-Help Get-ChildItem -Online" or
           go to https://go.microsoft.com/fwlink/?LinkID=2096492.
~~~

**في 5.1:** نفس الشكل، والرابط [[LinkID=113308]].

**بعد التحميل (من صفحة Get-ChildItem على Microsoft Learn):** نفس الأمر بيطلّع قسم [[EXAMPLES]] فيه أمثلة مرقّمة: كل واحد عنوانه زي [[Example 1: Get child items from a file system directory]]، وتحته الكود، وتحته شرح، وساعات الناتج.

**ليه كده:** من غير ملفات المساعدة، [[Get-Help]] بيبني صفحة من الـ cmdlet نفسه: الاسم والاختصارات (والـ syntax من غير [[-Examples]]). الأمثلة والشرح مكتوبين بإيد في ملفات XML منفصلة، فمش موجودين.

**الغلطة الشائعة:** تقرا سطر [[REMARKS]] وتفتكر إن مفيش أمثلة خالص. [[Get-Help Get-ChildItem -Online]] بيفتح نفس الأمثلة في المتصفح على طول.` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل cheat sheet للعوامل: لكل صفحة من [[Get-Help about_*Operators*]] اكتب في [[operators.md]] عنوان باسمها وتحته الـ Synopsis.`, done: R`الملف فيه عنوان لكل صفحة رجعت من الأمر (نفس العدد)، ومفيش عنوان تحته سطر فاضي. ولو المساعدة مش متحمّلة السكربت بيقول كده ويقف بدل ما يكتب ملف فاضي.`, sol: R`~~~powershell cheat.ps1
param([string]$Pattern = 'about_*Operators*', [string]$Out = 'operators.md')
$topics = @(Get-Help $Pattern -ErrorAction SilentlyContinue | Where-Object Category -eq 'HelpFile')
if ($topics.Count -eq 0) {
    Write-Warning "مفيش صفحات بالاسم $Pattern. المساعدة مش متحمّلة؟ شغّل Update-Help الأول."
    exit 1
}
$md = foreach ($t in $topics) {
    $syn = "$($t.Synopsis)".Trim()
    if (-not $syn) { $syn = '(مفيش وصف)' }
    "## $($t.Name)"; ''; $syn; ''
}
$md | Set-Content $Out -Encoding utf8
"كتبت $($topics.Count) صفحة في $Out"
~~~

~~~powershell
.\cheat.ps1
"exit: $LASTEXITCODE; file exists: $(Test-Path operators.md)"
.\cheat.ps1 -Pattern 'about_*Pester*' -Out pester.md
Get-Content pester.md
~~~

~~~text الناتج (7.7 و 5.1 على جهاز من غير مساعدة)
WARNING: مفيش صفحات بالاسم about_*Operators*. المساعدة مش متحمّلة؟ شغّل Update-Help الأول.
exit: 1; file exists: False
كتبت 1 صفحة في pester.md
## about_Pester

Pester is a BDD based test runner for PowerShell.
~~~

**ليه كده:** على جهاز التجربة المساعدة مش متحمّلة، فـ [[Get-Help about_*Operators*]] رجّع صفر، والسكربت قال كده وخرج بـ [[1]] ومعملش ملف فاضي. وعشان نتأكد إن جزء الكتابة نفسه شغال، جرّبناه على صفحات Pester الموجودة: عنوان لكل صفحة وتحته الـ Synopsis، ونفس العدد ([[1]]).

**التفاصيل:** [[@( )]] بيخلي [[.Count]] صح حتى لو صفحة واحدة. و [[Category -eq 'HelpFile']] بيستبعد أي cmdlet اسمه بيطابق النمط بالصدفة. و [[-Encoding utf8]] عشان الملف فيه عربي في الرسالة، وفي 5.1 من غيره بيتكتب بترميز تاني.

**على جهاز متحمّل عليه المساعدة** (من التوثيق): بيطلع صفحات زي [[about_Arithmetic_Operators]] و [[about_Comparison_Operators]] و [[about_Logical_Operators]] وغيرهم، كل واحدة بعنوان وسطر وصف.

**الغلطة الشائعة:** تكتب الملف الأول وتتأكد بعدين، فتلاقي [[operators.md]] فاضي وفاكره نجح.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[Get-Help about_Automatic_Variables]] (أو [[-Online]] لو مش متحمّلة)، اعرف [[$PSItem]] ده إيه وعلاقته بـ [[$_]].`, done: R`لقيت في الصفحة إنهم نفس الحاجة، و [[1..3 | % { $PSItem * 2 }]] بيطبع [[2]] و [[4]] و [[6]] زي [[$_]] بالظبط، في 7 و 5.1.`, sol: R`~~~powershell
Get-Help about_Automatic_Variables
1..3 | % { $PSItem * 2 }
1..3 | % { $_ * 2 }
~~~

~~~text الناتج (PowerShell 7.7 من غير مساعدة)
Get-Help: Get-Help could not find about_Automatic_Variables in a help file in this session. To download updated help topics type: "Update-Help". To get help online, search for the help topic in the TechNet library at https://go.microsoft.com/fwlink/?LinkID=107116.
2
4
6
2
4
6
~~~

**اللي في الصفحة (من [[about_Automatic_Variables]] على Microsoft Learn):** قسم [[$PSItem]] بيقول إنه نفس [[$_]] بالظبط: الـ object الحالي في الـ pipeline، جوه scriptblock زي [[ForEach-Object]] و [[Where-Object]] و [[catch]]. والاسم الطويل اتضاف في PowerShell 3 عشان يبقى مقروء أكتر.

**ليه الناتج متطابق:** الاتنين اسمين لنفس المتغير، فالسطرين طبعوا [[2]] و [[4]] و [[6]]، في 7 و 5.1.

**الغلطة الشائعة:** تستخدم [[$_]] جوه [[catch]] وانت جوه [[ForEach-Object]]: جوه الـ catch بيبقى الـ error مش العنصر. احفظ العنصر في متغير الأول ([[$item = $_]]).` },
            { lvl: 'تطبيق', t: R`**اشرحها:** شغّل [[(Get-Command Update-Help).Parameters.ContainsKey('Scope')]] في النسختين، واكتب لزميل ٣ سطور: ليه [[Update-Help]] في 5.1 محتاج نافذة أدمن وفي 7 لأ.`, done: R`7 بيرجّع [[True]] و 5.1 بيرجّع [[False]]، والشرح فيه إن 5.1 بيحط ملفات المساعدة جنب الموديولات في فولدر النظام، و 7 يقدر يحطها في فولدرك بـ [[-Scope CurrentUser]].`, sol: R`~~~powershell
"PS $($PSVersionTable.PSVersion.Major): " + (Get-Command Update-Help).Parameters.ContainsKey('Scope')
~~~

~~~text الناتج
PS 7: True
PS 5: False
~~~

**الشرح لزميلك (إجابة نموذجية):**

1. في 5.1، [[Update-Help]] بيحط ملفات المساعدة جنب الموديولات نفسها في [[C:\Windows\System32\WindowsPowerShell\v1.0]]، وده فولدر نظام محتاج أدمن عشان تكتب فيه.
2. في 7، فيه [[-Scope CurrentUser]] (الأمر رجّع [[True]])، فالملفات بتتحط في فولدر المستندات بتاعك، ومش محتاج أدمن. والافتراضي في 7 بقى [[CurrentUser]] أصلًا.
3. فلو [[Update-Help]] في 5.1 وقع بـ Access denied، يا تفتحه كأدمن يا تستخدم المساعدة أونلاين بـ [[-Online]].

**ليه [[ContainsKey]]:** [[Parameters]] على أي أمر hashtable أسماء parameters، فـ [[ContainsKey('Scope')]] بيقولك الأمر ده في النسخة دي بيدعم الحاجة دي ولا لأ، من غير ما تجرّبه وتستنى error.

**الغلطة الشائعة:** تنصح حد بـ [[Update-Help -Scope CurrentUser]] وهو على 5.1: هيقع بـ [[A parameter cannot be found that matches parameter name 'Scope']].` },
          ],
          sol: R`~~~text الناتج على جهاز لسه مشغّلش Update-Help (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Help about_*

Name                     Category  Module   Synopsis
----                     --------  ------   --------
about_BeforeEach_AfterEach HelpFile
about_Mocking              HelpFile
about_Pester               HelpFile
about_should               HelpFile
about_TestDrive            HelpFile

PS> (Get-Help about_*).Count
5
~~~

**خمسة بس، وكلهم بتوع Pester** (مكتبة اختبارات اتسطبت مع حاجة تانية). مفيش ولا موضوع من بتوع PowerShell نفسه.

و [[Get-Help about_Operators]]:

~~~text الناتج
Get-Help: Get-Help could not find about_Operators in a help file in this session. To download
updated help topics type: "Update-Help". To get help online, search for the help topic in the
TechNet library at https://go.microsoft.com/fwlink/?LinkID=107116.
~~~

الرسالة نفسها بتدّيك الحلّين: [[Update-Help]] أو تدوّر أونلاين. وبعد [[Update-Help]] العدد بيبقى أكتر من ١٠٠.`,
          deep: {
            why: R`فيه حاجات في PowerShell مش أوامر، فمش هتلاقيها بـ [[Get-Command]]: إزاي الـ operators شغالة، وإيه قواعد النطاقات (scopes)، وإزاي الـ pipeline بيربط. دي كلها في صفحات [[about_]].

والسبب التاني: على جهاز جديد [[Get-Help X -Examples]] مش بيطلّع أمثلة، وناس كتير بتفتكر إن الأمر ده ملوش أمثلة، والحقيقة إن الملفات مش متحمّلة.`,
            how: R`PowerShell بيشحن **من غير** ملفات مساعدة عشان يقلّل الحجم ويخلي المساعدة محدّثة. [[Update-Help]] بينزّلها من سيرفرات مايكروسوفت.

~~~powershell
Update-Help -Scope CurrentUser
~~~

- [[-Scope CurrentUser]] بينزّل في فولدر اليوزر، فمش محتاج أدمن (PowerShell 6 وأحدث).
- [[-Force]] بيتجاهل الحد بتاع «مرة كل ٢٤ ساعة».
- [[-UICulture en-US]] لو جهازك بلغة تانية وملفات لغتك مش موجودة.
- بياخد دقيقة أو اتنين، ومن الطبيعي يطلّع تحذيرات لموديولات ملهاش ملفات مساعدة أونلاين.

**المواضيع اللي تستاهل تقراها:**

| الموضوع | بيشرح إيه |
|---|---|
| [[about_Operators]] | كل العمليات والرموز |
| [[about_Comparison_Operators]] | [[-eq]] و [[-like]] و [[-match]] والفرق |
| [[about_Pipelines]] | الـ pipeline بيشتغل إزاي من جوه |
| [[about_Functions_Advanced_Parameters]] | [[[Parameter()]]] و الـ validation |
| [[about_Scopes]] | المتغير شايفه مين |
| [[about_Preference_Variables]] | المتغيرات اللي بتغيّر سلوك كل الأوامر، زي [[$ErrorActionPreference]] وإخواتها |
| [[about_Splatting]] | تمرير الـ parameters من hashtable |
| [[about_Automatic_Variables]] | [[$_]] و [[$?]] و [[$PSItem]] وكل المتغيرات الجاهزة |

**تدوّر جواهم:**

~~~powershell
Get-Help about_* | Where-Object Name -match "Operator"
Get-Help about_Comparison_Operators | Out-String -Stream | Select-String "like"
~~~

[[Out-String -Stream]] بيحوّل الصفحة لسطور، و [[Select-String]] بيدوّر فيها زي [[grep]].`,
            when: "أول حاجة تعملها على جهاز جديد: [[Update-Help -Scope CurrentUser]]. وبعدها كل ما تحتاج تفهم مفهوم مش أمر.",
            mistakes: R`تفتكر إن الأمر ملوش أمثلة والحقيقة إن الملفات مش متحمّلة. اقرا [[REMARKS]] في آخر ناتج [[Get-Help]]، هو بيقولك.

وتشغّل [[Update-Help]] من غير [[-Scope CurrentUser]] في PowerShell 5.1 من غير أدمن، فتاخد errors على كل موديول.

وتتوقع إن [[about_]] فيها أمثلة كود كتير. لأ، دي صفحات مفاهيم طويلة ونصيّة؛ الأمثلة العملية في [[Get-Help <أمر> -Examples]].`
          },
          teach: R`## الفكرة

مساعدة PowerShell نوعين: صفحة لكل **أمر**، وصفحة لكل **مفهوم** (اللي اسمها [[about_]]). وفي الاتنين فيه مفاجأة على ويندوز: مش متسطبين أصلًا. هنشوف ده بالناتج الحقيقي.

جهاز الاختبار: ويندوز 11، PowerShell 7.7، **لسه مشغّلش [[Update-Help]]**.

---

## ١. [[Get-Help about_*]]: إيه الموجود عندي؟

~~~powershell
Get-Help about_*
~~~

~~~text الناتج (اتشغّل فعلًا)
Name                       Category  Module  Synopsis
----                       --------  ------  --------
about_BeforeEach_AfterEach HelpFile
about_Mocking              HelpFile
about_Pester               HelpFile
about_should               HelpFile
about_TestDrive            HelpFile
~~~

### نقرا الناتج

خمس مواضيع بس، **وكلهم بتوع Pester** (مكتبة اختبارات اتسطبت مع أداة تانية وجابت ملفات مساعدتها معاها).

مفيش [[about_Operators]]، ولا [[about_Functions]]، ولا أي حاجة من بتوع PowerShell نفسه. **ليه؟** لأن PowerShell بيتشحن من غير ملفات المساعدة.

> المفروض العدد يبقى أكتر من ١٠٠. لو عندك ٥، يبقى انت في نفس الحالة.

---

## ٢. [[Get-Help about_Operators]]: الرسالة اللي بتلخبط

~~~powershell
Get-Help about_Operators
~~~

~~~text الناتج (اتشغّل فعلًا)
Get-Help: Get-Help could not find about_Operators in a help file in this session. To download
updated help topics type: "Update-Help". To get help online, search for the help topic in the
TechNet library at https://go.microsoft.com/fwlink/?LinkID=107116.
~~~

### نفك الرسالة

| الحتة | معناها |
|---|---|
| [[could not find about_Operators in a help file]] | الملف نفسه مش موجود على الجهاز |
| [[in this session]] | في الجلسة دي، يعني ممكن يبقى موجود بعد تحميل |
| [[To download ... type: "Update-Help"]] | الحل الأول: شغّل [[Update-Help]] ينزّل الملفات على جهازك |
| [[To get help online, search ...]] | الحل التاني: اقرا نفس الصفحة على النت من غير تحميل |

**الرسالة مش بتقول «الموضوع ده مش موجود».** بتقول «الملف مش عندي». فرق كبير.

---

## ٣. نفس المشكلة على مساعدة الأوامر

~~~powershell
Get-Help Get-ChildItem
~~~

~~~text الناتج (اتشغّل فعلًا: 7.7، اتقص)
NAME
    Get-ChildItem

SYNTAX
    Get-ChildItem [[-Path] <string[]>] [[-Filter] <string>] [-Include <string[]>] ...

ALIASES
    gci
    ls
    dir

REMARKS
    Get-Help cannot find the Help files for this cmdlet on this computer. It is displaying
    only partial help.
        -- To download and install Help files for the module that includes this cmdlet, use
    Update-Help.
        -- To view the Help topic for this cmdlet online, type: "Get-Help Get-ChildItem
    -Online" or go to https://go.microsoft.com/fwlink/?LinkID=2096492.
~~~

### نقرا الناتج

- [[NAME]] و [[SYNTAX]] و [[ALIASES]] طلعوا. دول **محفورين جوه الأمر نفسه**، مش محتاجين ملف.
- [[DESCRIPTION]] و [[EXAMPLES]] و [[PARAMETERS]] **مش** موجودين. دول في الملف.
- [[REMARKS]] بيقول الحكاية صراحة: [[It is displaying only partial help]].

**يعني من غير [[Update-Help]]:** [[-Syntax]] شغال تمام، و [[-Examples]] مش هيطلّع حاجة.

---

## ٤. [[-Online]]: الحل من غير تحميل

~~~powershell
Get-Help about_Operators -Online
Get-Help Get-ChildItem -Online
~~~

مبيطبعش حاجة في الترمنال: بيفتح المتصفح على صفحة Microsoft Learn. ودي أحدث نسخة وفيها كل الأمثلة.

الرابط في الرسالة فوق ([[LinkID=2096492]]) هو بالظبط اللي [[-Online]] بيفتحه.

---

## ٥. [[Update-Help]]: الحل الدائم

~~~powershell
Update-Help -Scope CurrentUser
~~~

| الحتة | معناها |
|---|---|
| [[Update-Help]] | نزّل ملفات المساعدة من سيرفرات مايكروسوفت |
| [[-Scope CurrentUser]] | في فولدر اليوزر بتاعي، **فمش محتاج أدمن** |

- في **PowerShell 7**: [[-Scope CurrentUser]] شغالة ومش محتاجة أدمن.
- في **PowerShell 5.1**: مفيش [[-Scope]]، فلازم تفتح PowerShell كأدمن.
- بياخد دقيقة أو اتنين على نت عادي.
- طبيعي يطلّع تحذيرات صفرا لموديولات ملهاش ملفات مساعدة منشورة. دي مش أخطاء.

> الأمر ده بينزّل ملفات على الجهاز، فمشغلتوش هنا. الكلام ده من دليل Microsoft ومن الرسالة نفسها اللي فوق.

**بعده** [[Get-Help about_*]] بيطلّع أكتر من ١٠٠ موضوع، و [[Get-Help Get-ChildItem -Examples]] بيطلّع أمثلة مترقمة.

---

## ٦. تدوّر جوه المواضيع

بعد التحميل:

~~~powershell
Get-Help about_* | Where-Object Name -match "Operator"
~~~

وعشان تدوّر جوه صفحة معينة زي [[grep]]:

~~~powershell
Get-Help about_Comparison_Operators | Out-String -Stream | Select-String "match"
~~~

| الحتة | معناها |
|---|---|
| [[Out-String -Stream]] | حوّل الصفحة الطويلة لسطور منفصلة |
| [[Select-String "match"]] | طلّع السطور اللي فيها الكلمة دي |

من غير [[-Stream]]، [[Out-String]] بيطلّع نص واحد كبير و [[Select-String]] هيرجّعه كله.

---

## المواضيع اللي تستاهل

| الموضوع | ليه |
|---|---|
| [[about_Comparison_Operators]] | [[-eq]] و [[-like]] و [[-match]] والفرق بينهم |
| [[about_Operators]] | كل الرموز في مكان واحد |
| [[about_Automatic_Variables]] | [[$_]] و [[$?]] و [[$args]] وكل المتغيرات الجاهزة |
| [[about_Preference_Variables]] | المتغيرات اللي بتغيّر سلوك كل الأوامر في الجلسة، زي [[$ErrorActionPreference]] و [[$WhatIfPreference]] |
| [[about_Splatting]] | تمرير parameters من hashtable |
| [[about_Scopes]] | المتغير ده شايفه مين |
| [[about_Pipelines]] | الـ pipeline من جوه |

---

## الخلاصة

- مساعدة PowerShell نوعين: صفحة لكل **أمر**، و [[about_]] لكل **مفهوم**.
- على ويندوز الملفات **مش بتيجي مسطّبة**. [[Get-Help about_*]] بيطلّع ٥ مواضيع بس عندي، كلهم من مكتبة تانية.
- [[NAME]] و [[SYNTAX]] و [[ALIASES]] شغالين من غير تحميل؛ [[EXAMPLES]] و [[DESCRIPTION]] لأ.
- [[Update-Help -Scope CurrentUser]] مرة واحدة بتحل المشكلة (أدمن مطلوب في 5.1 بس).
- [[-Online]] شغال على طول من غير تحميل.
- اقرا [[REMARKS]] في آخر المساعدة؛ هي بتقولك لو اللي قدامك ناقص.`,
          lines: [
            R`[[about_*]] بالنجمة بيعرض كل صفحات المفاهيم (اللي بتشرح فكرة زي الـ operators أو الـ variables، مش أمر معين) الموجودة على جهازك. على تسطيبة جديدة بيطلع كام صفحة بس، ولو أقل من 20 يبقى ملفات المساعدة لسه متنزلتش.`,
            R`بيعرض صفحة مفهوم واحدة بالاسم: [[about_Operators]] بتشرح كل العوامل ([[-eq]] و [[-and]] و [[-replace]]...). لو المساعدة مش متحمّلة، بيطلع error «could not find about_Operators in a help file» وبيقترح تشغّل [[Update-Help]] أو تدوّر على الصفحة على النت.`,
            R`[[-Online]] بيفتح نفس الصفحة على موقع Microsoft في المتصفح، فبيشتغل من غير ما تنزّل حاجة ودايمًا أحدث نسخة. محتاج نت ومتصفح، فمش هينفع على سيرفر من غير واجهة.`,
            R`[[Update-Help]] بينزّل ملفات المساعدة الكاملة من النت. [[-Scope CurrentUser]] (PowerShell 7 بس) بيحطها في فولدر يوزرك فمش محتاج أدمن، وفي 5.1 الـ parameter ده مش موجود والأمر محتاج ترمنال أدمن. [[-ErrorAction SilentlyContinue]] لأن موديولات قليلة ملهاش مساعدة على النت فبتطلّع errors حمرا مالهاش لازمة.`,
            R`[[-Examples]] بيعرض الأمثلة بس من صفحة الأمر، مترقمة وكل واحد معاه شرحه، وده غالبًا أسرع طريق تفهم بيه أمر جديد. قبل [[Update-Help]] بيطلّع الاسم والـ syntax بس لأن الأمثلة جوه الملفات اللي بتتنزل.`
          ]
        },

        {
          cmd: "Tab و Ctrl+Space",
          pre: ["ps/Get-Member", "ps/param()"],
          ref: [
            { t: "Microsoft Learn: about_Tab_Expansion", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_tab_expansion" },
            { t: "Microsoft Learn: TabExpansion2", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/tabexpansion2" },
            { t: "Microsoft Learn: Get-PSReadLineKeyHandler", url: "https://learn.microsoft.com/en-us/powershell/module/psreadline/get-psreadlinekeyhandler" },
            { t: "Microsoft Learn: about_Functions_Argument_Completion", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_functions_argument_completion" },
          ],
          title: "الإكمال التلقائي: أسرع طريقة تكتشف",
          learn: R`الإكمال التلقائي بيكمّل أسماء الأوامر والـ parameters وحتى القيم المسموحة.`,
          out: R`تكتب أسرع وتغلط أقل في الأسامي.`,
          use: {
            prog: R`نفس الـ IntelliSense، بس في الترمنال. ولو الإكمال مش لاقي حاجة، غالبًا الاسم غلط.`,
            work: R`الإكمال بيكشف غلطة الكتابة قبل ما تضغط Enter، وده بيوفّر عليك نص الأخطاء.`,
          },
          desc: R`زرار [[Tab]] مش بس بيوفّر كتابة، ده أداة اكتشاف. اكتب جزء من اسم أمر ودوس Tab فيكمّله، واكتب [[-]] بعد الأمر ودوس Tab فيلف على كل الـ parameters واحدة واحدة.

[[Ctrl+Space]] أقوى: بيفتح **قايمة** بكل الاحتمالات تحت السطر وتتحرك فيها بالأسهم، بدل ما تلف واحد واحد. وده بيوريك كل الخيارات مرة واحدة.

والإكمال شغال على حاجات أكتر مما تتخيل: أسامي الأوامر، والـ parameters، و **قيم** الـ parameters لما تكون محددة (زي [[-ItemType]])، وأسامي الملفات والفولدرات، وأسامي الخدمات في [[-Name]]، وحتى خصائص الـ object بعد النقطة جوه [[{ }]].

[[Shift+Tab]] بيرجّع للخيار اللي قبله لو عدّيت اللي انت عايزه.

واللي ورا ده كله دالة اسمها [[TabExpansion2]]، وتقدر تناديها بنفسك عشان تشوف الاحتمالات كنص (مفيدة لما تبقى بتشرح أو بتكتب سكربت).`,
          example: R`$r = TabExpansion2 -inputScript 'Get-Ch' -cursorColumn 6
$r.CompletionMatches | Select-Object CompletionText, ResultType
$s = 'Get-Service -'
$r2 = TabExpansion2 -inputScript $s -cursorColumn $s.Length
$r2.CompletionMatches | Select-Object -First 10 -ExpandProperty CompletionText
Get-PSReadLineKeyHandler -Bound | Where-Object Function -like '*Complete*'`,
          flag: "keys",
          try: R`في الترمنال: اكتب [[Get-Ch]] ودوس Tab. وبعدين اكتب [[Get-Service -]] ودوس [[Ctrl+Space]] وشوف القايمة. وبعدين [[New-Item -ItemType ]] ودوس Tab كذا مرة.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** اكتب [[New-Item -ItemType ]] ودوس Tab كذا مرة، وقارن بـ [[TabExpansion2]] على نفس السطر.`, done: R`بيلف على ٥ قيم: [[File]] و [[Directory]] و [[SymbolicLink]] و [[Junction]] و [[HardLink]]، ونفس الخمسة طلعوا من [[TabExpansion2]].`, sol: R`~~~powershell
$s = 'New-Item -ItemType '
(TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches.CompletionText
~~~

~~~text الناتج (7.7 و 5.1)
File
Directory
SymbolicLink
Junction
HardLink
~~~

**ليه كده:** [[TabExpansion2]] هو نفس المحرّك اللي Tab بيناديه، فبياخد السطر ومكان المؤشر ويرجّع الاقتراحات. و [[-ItemType]] نوعه [[string]] بس الـ provider بيعرّف القيم المسموحة، فالإكمال عارفها. ودوس Tab في النافذة بيلف على نفس الخمسة بنفس الترتيب (الدوسة نفسها مبتتسجلش في سكربت، فـ [[TabExpansion2]] هو اللي اتشغّل فعلًا هنا).

**الغلطة الشائعة:** تحط [[-cursorColumn]] أقل من طول السطر، فالإكمال يشتغل على كلمة قبلها ويرجّع حاجة تانية خالص.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** اكتب [[Get-Process | Sort-Object ]] ودوس [[Ctrl+Space]].`, done: R`القايمة فيها خصائص الـ process نفسها (منها [[CPU]] و [[WorkingSet64]] و [[StartTime]])، يعني الإكمال عارف نوع الـ object اللي جاي من الـ pipeline. اختار [[CPU]] وزوّد [[-Descending]] وشغّله.`, sol: R`~~~powershell
$s = 'Get-Process | Sort-Object '
$m = (TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches
"count: $($m.Count)"
'CPU', 'WorkingSet64', 'StartTime' | ForEach-Object { "$_ in list: " + ($m.CompletionText -contains $_) }
($m | Select-Object -First 6 -ExpandProperty CompletionText) -join ', '
$top = Get-Process | Sort-Object CPU -Descending | Select-Object -First 3
"top 3 sorted: " + (($top[0].CPU -ge $top[1].CPU) -and ($top[1].CPU -ge $top[2].CPU))
~~~

~~~text الناتج (PowerShell 7.7)
count: 105
CPU in list: True
WorkingSet64 in list: True
StartTime in list: True
__NounName, BaseAddress, BasePriority, CommandLine, Comments, Company
top 3 sorted: True
~~~

**في 5.1:** [[count: 103]] (مفيش [[CommandLine]]، اتضاف في 7)، والباقي زي ما هو.

**ليه كده:** الإكمال بيعرف إن اللي جاي من [[Get-Process]] نوعه [[System.Diagnostics.Process]]، فبعد [[Sort-Object]] بيقترح خصايص النوع ده بالظبط (١٠٥ خاصية). و [[Ctrl+Space]] بيعرض نفس اللستة دي كقايمة. والسطر الأخير اتأكد إن الترتيب نازل فعلًا من غير ما يطبع أسامي البرامج اللي شغالة عندك.

**الغلطة الشائعة:** تكتب [[Sort-Object Memory]] من دماغك: مفيش خاصية بالاسم ده، و [[Sort-Object]] مش هيقولك، هيرتّب بحاجة فاضية والترتيب يطلع عشوائي. اختار من الإكمال.` },
            { lvl: 'تحدي', t: R`**ابني:** اكتب دالة [[Set-Mode]] فيها parameter عليه [[ValidateSet('fast','safe','off')]]، وشوف الإكمال بيقترح إيه بعد [[Set-Mode -Mode ]].`, done: R`Tab بيلف على التلات قيم بس، و [[TabExpansion2]] بيرجّعهم [[fast]] و [[off]] و [[safe]] (مترتبين أبجديًا). يعني أي ValidateSet بتكتبه بيدّي اليوزر إكمال مجانًا.`, sol: R`~~~powershell
function Set-Mode {
    param([ValidateSet('fast', 'safe', 'off')][string]$Mode)
    "mode = $Mode"
}
$s = 'Set-Mode -Mode '
(TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches.CompletionText
Set-Mode -Mode safe
Set-Mode -Mode slow
~~~

~~~text الناتج (PowerShell 7.7)
fast
off
safe
mode = safe
Set-Mode: Cannot validate argument on parameter 'Mode'. The argument "slow" does not belong to the set "fast,safe,off" specified by the ValidateSet attribute. Supply an argument that is in the set and then try the command again.
~~~

**في 5.1:** نفس التلات قيم ونفس الرسالة بالشكل الطويل.

**ليه كده:** [[ValidateSet]] بيعمل حاجتين بسطر واحد: بيرفض أي قيمة برا اللستة (زي [[slow]])، وبيدّي الإكمال اللستة نفسها. والإكمال رتّبهم أبجديًا ([[fast]] ثم [[off]] ثم [[safe]])، مش بترتيب ما كتبتهم.

**الغلطة الشائعة:** تتأكد من القيمة بـ [[if ($Mode -notin ...)]] جوه الدالة: بيرفض صح، بس اليوزر مش هيلاقي إكمال، والرسالة بتطلع بعد ما الدالة بدأت مش قبلها.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** قبل ما تدوس Tab بعد [[Get-ChildItem -Fi]]، اكتب الاقتراحات اللي هتطلع بالترتيب. وبعدين اتأكد بـ [[TabExpansion2]].`, done: R`اقتراحين بس: [[-Filter]] وبعده [[-File]]، في 7 و 5.1. وكل Tab بيلف بينهم.`, sol: R`~~~powershell
$s = 'Get-ChildItem -Fi'
(TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches.CompletionText
~~~

~~~text الناتج (7.7 و 5.1)
-Filter
-File
~~~

**ليه بالترتيب ده:** الإكمال بيرتّب الـ parameters بترتيبها في تعريف الأمر، مش أبجديًا. و [[-Filter]] رقم ٢ بالموقع في [[Get-ChildItem]] (بعد [[-Path]])، و [[-File]] متعرّف بعده. لو أبجدي كان [[-File]] جه الأول. وكل Tab بيلف بين الاتنين.

**الغلطة الشائعة:** تكتب [[-Fi]] وتدوس Enter على طول: PowerShell بيرفض الاختصار لما يطابق أكتر من parameter ([[Parameter cannot be processed because the parameter name 'Fi' is ambiguous]])، فكمّل لحد ما يبقى فريد.` },
            { lvl: 'تطبيق', t: R`**مسألة:** كام parameter بيقترحهم الإكمال بعد [[Get-ChildItem -]]؟ احسبها بـ [[(TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches.Count]] و [[$s = 'Get-ChildItem -']].`, done: R`الرقم [[28]] عندنا في 7 و 5.1 (فيهم الـ common parameters زي [[-ErrorAction]])، وكاتب ٣ منهم أول مرة تعرفهم وجرّبت واحد.`, sol: R`~~~powershell
$s = 'Get-ChildItem -'
$m = (TabExpansion2 -inputScript $s -cursorColumn $s.Length).CompletionMatches
$m.Count
($m.CompletionText) -join ' '
~~~

~~~text الناتج (PowerShell 7.7)
28
-Path -LiteralPath -Filter -Include -Exclude -Recurse -Depth -Force -Name -Attributes -FollowSymlink -Directory -File -Hidden -ReadOnly -System -Verbose -Debug -ErrorAction -WarningAction -InformationAction -ProgressAction -ErrorVariable -WarningVariable -InformationVariable -OutVariable -OutBuffer -PipelineVariable
~~~

**في 5.1:** برضه [[28]]، بس فيها [[-UseTransaction]] بدل [[-ProgressAction]] (اتضاف في 7.4).

**ليه ٢٨:** ١٦ parameter بتوع الأمر نفسه، و ١٢ common parameters ([[-Verbose]] لحد [[-PipelineVariable]]) موجودين في أي أمر عليه [[CmdletBinding]].

**تلاتة ممكن تكون أول مرة تعرفهم (إجابة نموذجية):**
- [[-Depth]]: بيحدد [[-Recurse]] ينزل كام مستوى. [[Get-ChildItem -Recurse -Depth 1]] بيوقف عند الفولدرات اللي جوه على طول.
- [[-FollowSymlink]]: مع [[-Recurse]] بيدخل جوه الـ symbolic links (افتراضيًا مش بيدخل عشان ميلفش في دايرة).
- [[-OutVariable]]: بيحفظ الناتج في متغير وفي نفس الوقت يطبعه: [[Get-ChildItem -OutVariable files]] وبعدين [[$files.Count]].

**الغلطة الشائعة:** تفتكر إن العدد ده ثابت. أي parameter بيتضاف في نسخة جديدة (زي [[-ProgressAction]]) بيغيّره.` },
          ],
          sol: R`[[Get-Ch]] + Tab بتكمّل لـ [[Get-ChildItem]] على طول، لأن فيه احتمال واحد بس:

~~~text ناتج TabExpansion2 (اتشغّل فعلًا: PowerShell 7.7)
CompletionText ResultType
-------------- ----------
Get-ChildItem     Command
~~~

و [[Get-Service -]] + Ctrl+Space بيطلّع قايمة:

~~~text
-Name
-DependentServices
-RequiredServices
-DisplayName
-Include
-Exclude
-InputObject
-Verbose
-Debug
-ErrorAction
~~~

لاحظ إن أول ٧ دول parameters بتاعة [[Get-Service]] نفسه، واللي بعدهم ([[-Verbose]] و [[-Debug]] و [[-ErrorAction]]) دول الـ [[CommonParameters]] اللي كل أمر بياخدهم.

و [[New-Item -ItemType ]] + Tab بيلف على [[File]] و [[Directory]] و [[SymbolicLink]] و [[Junction]] و [[HardLink]] — وديل القيم اللي سطر الـ Syntax مكنش بيعرضها!`,
          deep: {
            why: R`الإكمال بيرد على أسئلة من غير ما تطلع من السطر اللي بتكتبه: الأمر اسمه كده ولا كده؟ الـ parameter دي موجودة؟ القيم المسموحة إيه؟ الخدمة اسمها إيه بالظبط؟

وبيمنع غلطات الإملاء، وهي أكتر سبب لـ «الأمر مش شغال».`,
            how: R`الإكمال في PowerShell مش قايمة ثابتة، ده **بيسأل النظام وقت ما تدوس**:

| بتكتب | بيكمّل من |
|---|---|
| [[Get-Ch]] + Tab | أسامي الأوامر المحمّلة |
| [[Get-Service -]] + Tab | parameters الأمر + CommonParameters |
| [[Get-Service -Name ]] + Tab | **أسامي الخدمات الموجودة على جهازك دلوقتي** |
| [[New-Item -ItemType ]] + Tab | القيم المسموحة من تعريف الـ parameter |
| [[cd Doc]] + Tab | الفولدرات اللي في مكانك |
| [[$x = Get-Date; $x.]] + Tab | خصائص وميثودز الـ object |

الحتة التالتة دي هي السحر: هو بينادي [[Get-Service]] فعلًا عشان يجيبلك الأسامي.

**الفرق بين Tab و Ctrl+Space:**

| | Tab | Ctrl+Space |
|---|---|---|
| الشكل | بيبدّل الكلمة في السطر | بيفتح قايمة تحت السطر |
| التنقل | Tab للي بعده، Shift+Tab للي قبله | الأسهم الأربعة |
| امتى | عارف اللي عايزه تقريبًا | عايز تشوف كل الاحتمالات |

والاتنين من مكتبة [[PSReadLine]] (نسخة 2.4.5 عندي)، وتقدر تشوف ربط الأزرار بـ [[Get-PSReadLineKeyHandler -Bound]].

**تخلي Tab يفتح قايمة زي Ctrl+Space:**

~~~powershell
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete
~~~

حطها في [[$PROFILE]] لو عجبتك.

**و [[TabExpansion2]]:** الدالة اللي بتشتغل تحت. [[-inputScript]] السطر، و [[-cursorColumn]] مكان المؤشر فيه. بترجّع object فيه [[CompletionMatches]]. ودي الطريقة الوحيدة تشوف الاحتمالات كنص في سكربت أو في درس زي ده.`,
            when: "طول الوقت. ومخصوص لما تكون مش متأكد من إملاء، أو عايز تعرف القيم المسموحة لـ parameter.",
            mistakes: R`تدوس Tab وتستنى قايمة فتتلخبط لما الكلمة تتبدّل. ده الفرق: Tab بيبدّل، Ctrl+Space بيعرض قايمة.

وتفتكر إن الإكمال بيعرف كل الأوامر. هو بيعرف المحمّل في الجلسة والموجود في [[$env:PSModulePath]] بس. لو سطّبت موديول جديد، افتح ترمنال جديد.

وفي CMD القديمة Tab بيكمّل **أسامي الملفات بس**، مش الأوامر ولا الـ parameters. ده فرق كبير لصالح PowerShell.`
          },
          teach: R`## الفكرة

Tab مش اختصار كتابة، ده **سؤال للنظام**. هنشوف الاحتمالات اللي بيرجّعها فعلًا، بدالة [[TabExpansion2]] اللي شغالة تحته.

كل الناتج من PowerShell 7.7 / PSReadLine 2.4.5 على ويندوز 11.

---

## ١. إكمال اسم أمر

~~~powershell
$r = TabExpansion2 -inputScript 'Get-Ch' -cursorColumn 6
$r.CompletionMatches | Select-Object CompletionText, ResultType
~~~

| الحتة | معناها |
|---|---|
| [[TabExpansion2]] | الدالة اللي بتشتغل لما تدوس Tab |
| [[-inputScript 'Get-Ch']] | السطر اللي مكتوب دلوقتي |
| [[-cursorColumn 6]] | المؤشر بعد الحرف السادس (آخر السطر هنا) |
| [[.CompletionMatches]] | قايمة الاحتمالات اللي لقاها |
| [[CompletionText]] | النص اللي هيتحط |
| [[ResultType]] | نوعه: أمر؟ parameter؟ ملف؟ |

~~~text الناتج (اتشغّل فعلًا)
CompletionText ResultType
-------------- ----------
Get-ChildItem     Command
~~~

احتمال واحد بس، فـ Tab بيكمّله على طول من غير ما يسألك.

---

## ٢. إكمال الـ parameters

~~~powershell
$s = 'Get-Service -'
$r2 = TabExpansion2 -inputScript $s -cursorColumn $s.Length
$r2.CompletionMatches | Select-Object -First 10 -ExpandProperty CompletionText
~~~

[[$s.Length]] بيدّي طول النص، يعني المؤشر في آخره.

~~~text الناتج (اتشغّل فعلًا)
-Name
-DependentServices
-RequiredServices
-DisplayName
-Include
-Exclude
-InputObject
-Verbose
-Debug
-ErrorAction
~~~

### نقرا الناتج

- أول ٧: parameters [[Get-Service]] نفسه.
- [[-Verbose]] و [[-Debug]] و [[-ErrorAction]]: دول الـ [[<CommonParameters>]] اللي كل أمر بياخدهم.
- الترتيب مش أبجدي: بيبدأ بالأهم (اللي في أول الـ parameter set).

**يعني دوسة [[-]] + Tab = «الأمر ده بياخد إيه؟»** من غير ما تفتح مساعدة.

---

## ٣. الحتة اللي بتبهر: إكمال **القيم**

~~~powershell
Get-Service -Name <Tab>
~~~

هنا PowerShell **بينادي [[Get-Service]] فعلًا** ويجيب أسامي الخدمات اللي على جهازك، ويكمّل منها. فأول دوسة ممكن تجيب [[AarSvc_...]] والتانية خدمة تانية.

ونفس الفكرة:

~~~powershell
New-Item -ItemType <Tab>
~~~

بيلف على: [[File]] و [[Directory]] و [[SymbolicLink]] و [[Junction]] و [[HardLink]].

> افتكر إن سطر الـ Syntax بتاع [[New-Item]] كان بيقول [[-ItemType <string>]] بس، من غير ما يقول القيم إيه. **Tab عرف القيم والـ Syntax مكنش عارف.** دي حالة Tab بيكسب فيها المساعدة.

ونفس الحاجة على خصائص الـ objects:

~~~powershell
$d = Get-Date
$d.<Tab>
~~~

بيلف على [[Day]] و [[DayOfWeek]] و [[Hour]] و [[AddDays]] وكل اللي في الـ object.

---

## ٤. Tab ولا Ctrl+Space؟

~~~powershell
Get-PSReadLineKeyHandler -Bound | Where-Object Function -like '*Complete*'
~~~

~~~text الناتج (اتشغّل فعلًا)
Key           Function            Description
---           --------            -----------
Ctrl+@        MenuComplete        Complete the input if there is a single completion, otherwise...
Ctrl+Spacebar MenuComplete        Complete the input if there is a single completion, otherwise...
Tab           TabCompleteNext     Complete the input using the next completion
Shift+Tab     TabCompletePrevious Complete the input using the previous completion
~~~

### نقرا الناتج

| الزرار | الدالة | بيعمل إيه |
|---|---|---|
| [[Tab]] | [[TabCompleteNext]] | يحط الاحتمال اللي بعده **مكان** الكلمة |
| [[Shift+Tab]] | [[TabCompletePrevious]] | يرجّع للي قبله |
| [[Ctrl+Space]] | [[MenuComplete]] | يفتح **قايمة** تحت السطر |

[[Ctrl+@]] هو نفسه [[Ctrl+Space]] (الترمنال بيبعتهم كنفس الكود).

**القايمة بتاعة [[Ctrl+Space]]** بتظهر تحت السطر، وتتحرك فيها بالأسهم الأربعة، و Enter بتختار، و Esc بتقفل. وبتورّيك ١٠ أو ٢٠ احتمال مرة واحدة بدل ما تلف عليهم واحد واحد.

### تخلي Tab يفتح قايمة كمان

~~~powershell
Set-PSReadLineKeyHandler -Key Tab -Function MenuComplete
~~~

حطها في [[$PROFILE]] لو عجبتك. (شغّلناهاش هنا لأنها بتغيّر إعدادات الجلسة.)

---

## ٥. جدول: Tab بيكمّل إيه

| بتكتب | Tab بيجيب | من فين |
|---|---|---|
| [[Get-Ch]] | [[Get-ChildItem]] | الأوامر المحمّلة |
| [[Get-Service -]] | الـ parameters | تعريف الأمر |
| [[Get-Service -Name ]] | أسامي الخدمات | **بينادي الأمر فعلًا** |
| [[New-Item -ItemType ]] | File, Directory... | القيم المسموحة |
| [[cd Doc]] | [[Documents\]] | الملفات والفولدرات |
| [[$d.]] | [[Day]], [[AddDays]]... | الـ object نفسه |
| [[git che]] | [[checkout]] | لو الموديول متسطب |

---

## ٦. مين مربوط بإيه: [[Get-PSReadLineKeyHandler]]

~~~powershell
Import-Module PSReadLine
$h = Get-PSReadLineKeyHandler -Bound
$h.Count -gt 50
($h | Where-Object Key -eq 'Ctrl+r').Function
($h | Where-Object Function -eq 'MenuComplete').Key
(Get-PSReadLineKeyHandler -Chord Tab).Function
(Get-PSReadLineKeyHandler -Unbound | Measure-Object).Count -gt 0
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True
ReverseSearchHistory
Ctrl+@
Ctrl+Spacebar
TabCompleteNext
True
~~~

| الجزء | بيوريك |
|---|---|
| [[Get-PSReadLineKeyHandler -Bound]] | كل اختصار مربوط بوظيفة (أكتر من 50) |
| [[Ctrl+r]] → [[ReverseSearchHistory]] | البحث لورا في الـ history |
| [[MenuComplete]] | مربوطة بـ [[Ctrl+@]] و [[Ctrl+Spacebar]]: ده الـ Ctrl+Space اللي فوق، باسمين |
| [[-Chord Tab]] | وظيفة زرار معيّن: [[TabCompleteNext]] على ويندوز |
| [[-Unbound]] | وظايف موجودة ومش مربوطة بحاجة، تربطها انت بـ [[Set-PSReadLineKeyHandler]] |

في Windows PowerShell 5.1 (PSReadLine أقدم) نفس النتايج، بس [[-Chord]] مش موجود: [[A parameter cannot be found that matches parameter name 'Chord'.]]

---

## الخلاصة

- [[Tab]] بيبدّل الكلمة بالاحتمال اللي بعده، و [[Shift+Tab]] بيرجّع، و [[Ctrl+Space]] بيفتح قايمة.
- [[-]] + Tab = قايمة الـ parameters من غير ما تفتح مساعدة.
- الإكمال بيعرف **القيم** كمان، وأحيانًا بيعرفها أكتر من سطر الـ Syntax.
- في [[-Name]] بتاع الخدمات والعمليات، PowerShell بينادي الأمر فعلًا عشان يكمّل.
- الأوامر اللي بيعرفها هي المحمّلة في الجلسة؛ بعد تسطيب موديول جديد افتح ترمنال جديد.
- [[TabExpansion2]] هي الدالة اللي تحت، ومفيدة لو عايز تشوف الاحتمالات كنص.`,
          lines: [
            R`[[TabExpansion2]] هي الدالة اللي PowerShell بينادي عليها لما تدوس Tab، وهنا بنناديها بإيدينا عشان نشوف هي بتفكر إزاي. [[-inputScript]] النص المكتوب، و [[-cursorColumn 6]] مكان المؤشر (بعد 6 حروف، يعني في آخر [[Get-Ch]]). النتيجة object بنحفظه في [[$r]].`,
            R`[[CompletionMatches]] لستة الاحتمالات اللي لقتها، و [[CompletionText]] النص اللي هيتكتب لو اخترته، و [[ResultType]] نوعه ([[Command]] أو [[ParameterName]] أو [[ProviderItem]] للملفات). هنا طلع احتمال واحد [[Get-ChildItem]]، فـ Tab بيكمّله على طول.`,
            R`نص فيه اسم أمر وبعده مسافة وشرطة. الشرطة بتقول لدالة الإكمال إنك بتكتب اسم parameter، فهي هتقترح parameters الأمر ده بالذات مش أوامر.`,
            R`المرة دي مكان المؤشر هو طول النص ([[$s.Length]])، يعني آخره، بدل ما نعدّ الحروف بإيدينا. لو حطيت المؤشر في نص الكلام، الإكمال بيشتغل على الكلمة اللي هو فيها.`,
            R`[[-First 10]] أول 10 احتمالات بس، و [[-ExpandProperty CompletionText]] بيطلّع النص نفسه بدل جدول. هتلاقي parameters [[Get-Service]] الأول زي [[-Name]] و [[-DisplayName]]، وبعدها الـ CommonParameters زي [[-Verbose]] و [[-ErrorAction]] اللي موجودة في كل الأوامر.`,
            R`[[Get-PSReadLineKeyHandler -Bound]] بيعرض الأزرار المربوطة بوظايف في PSReadLine (الموديول اللي بيتحكم في الكتابة في الترمنال)، والفلتر بيسيب وظايف الإكمال. هتلاقي [[Tab]] مربوط بـ [[TabCompleteNext]] (يلف على الاحتمالات واحد واحد)، و [[Ctrl+Spacebar]] بـ [[MenuComplete]] (يعرضهم كلهم كقايمة تختار منها).`
          ]
        },

        {
          cmd: "اقرا رسالة الخطأ",
          pre: ["ps/try / catch", "ps/-ErrorAction و $Error"],
          ref: [
            { t: "Microsoft Learn: about_Error_Handling", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_error_handling" },
            { t: "Microsoft Learn: about_Try_Catch_Finally", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally" },
            { t: "Microsoft Learn: Get-Error", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/get-error" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
          ],
          title: "الخطأ مش حيطة، ده دليل استخدام",
          learn: R`تفك رسالة الخطأ: النوع، والسطر، والـ parameter اللي زعل.`,
          out: R`تصلّح غلطتك بنفسك بدل ما تنسخ الرسالة في جوجل.`,
          use: {
            prog: R`قراية الـ stack trace نفس المهارة: ابدأ من أول سطر فيه ملفك انت، مش من أول سطر في الرسالة.`,
            cs: R`رسالة الخطأ جزء من واجهة البرنامج. لما تكتب أداة، اللي بتكتبه في رسالة الخطأ هو اللي هيحدد لو حد هيستخدمها تاني.`,
          },
          desc: R`رسالة الخطأ في PowerShell مش سطر واحد، دي **object** كامل فيه: الرسالة، ونوع الاستثناء، وكود الخطأ، والسطر اللي وقع فيه ورقمه. ولما تعرف تقراها، أغلب الأخطاء بتحل نفسها.

[[$Error]] قايمة بكل الأخطاء اللي حصلت في الجلسة، والأحدث [[$Error[0]]].

وأهم أربع حاجات تقراهم:
[[$Error[0].Exception.Message]] الرسالة نفسها.
[[$Error[0].Exception.GetType().FullName]] نوع الخطأ، ودي بتفرق بين «الملف مش موجود» و «ممنوع تفتحه».
[[$Error[0].FullyQualifiedErrorId]] كود الخطأ + الأمر اللي طلّعه. **ده أحسن حاجة تبحث بيها في جوجل.**
[[$Error[0].InvocationInfo]] السطر ورقمه في السكربت.

و [[$Error[0].CategoryInfo.Category]] بيصنّف الخطأ: [[ObjectNotFound]] أو [[PermissionDenied]] أو [[InvalidArgument]]...

وفي PowerShell 7 الأخطاء بتتعرض بشكل مختصر افتراضيًا. [[$ErrorView = 'NormalView']] بيرجّع الشكل القديم الكامل، و [[Get-Error]] بيطبع كل تفاصيل آخر خطأ منسّقة.`,
          example: R`Get-Item "C:\nope\missing.txt"
$Error[0].Exception.Message
$Error[0].Exception.GetType().FullName
$Error[0].FullyQualifiedErrorId
$Error[0].InvocationInfo.ScriptLineNumber
Get-Error`,
          try: R`غلّط بنفسك: شغّل [[Get-Content "C:\Windows\System32\config\SAM"]] (ملف محمي)، وبعدين [[Get-Content "C:\nope.txt"]] (ملف مش موجود). قارن [[$Error[0].Exception.GetType().FullName]] في الحالتين.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Get-Item C:\nope]] وبعدها [[$Error[0].FullyQualifiedErrorId]].`, done: R`بيطبع [[PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand]] في 7 و 5.1: قبل الفاصلة السبب، وبعدها الأمر اللي طلّعه.`, sol: R`~~~powershell
Get-Item C:\nope
$Error[0].FullyQualifiedErrorId
~~~

~~~text الناتج (PowerShell 7.7)
Get-Item: Cannot find path 'C:\nope' because it does not exist.
PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand
~~~

**في 5.1:** الرسالة بالشكل الطويل وفي آخرها سطر [[FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand]]، يعني 5.1 بيطبع الـ Id لوحده مع كل خطأ، و 7 بيخبّيه لحد ما تطلبه.

**اقراه كده:** [[PathNotFound]] قبل الفاصلة = السبب (اسم ثابت تقدر تدوّر بيه وتعمل عليه if). و [[Microsoft.PowerShell.Commands.GetItemCommand]] بعدها = الكلاس اللي طلّع الخطأ، يعني [[Get-Item]]. نفس الرسالة بالكلام ممكن تتغيّر بلغة الويندوز، لكن الـ Id ثابت.

**الغلطة الشائعة:** تعمل [[if ($_.Exception.Message -like '*Cannot find*')]]: على ويندوز بلغة تانية الرسالة نفسها بتتترجم والشرط بيفشل. قارن بالـ Id أو بنوع الـ Exception.` },
            { lvl: 'تطبيق', t: R`**ابني:** اكتب [[try]]/[[catch]] بيمسك نوع [[ItemNotFoundException]] بس ويطبع «الملف مش موجود»، وجرّبه على [[Get-Content C:\nope.txt -ErrorAction Stop]] وعلى [[Get-Content C:\Windows\System32\config\SAM -ErrorAction Stop]].`, done: R`الملف المش موجود بيطبع رسالتك انت، والملف المحمي مبيدخلش الـ catch ده وبيطلع error أحمر نوعه [[System.UnauthorizedAccessException]]، لأن ده غلط تاني محتاج حل تاني.`, sol: R`~~~powershell
function Read-Safe($p) {
    try {
        Get-Content $p -ErrorAction Stop
    }
    catch [System.Management.Automation.ItemNotFoundException] {
        "الملف مش موجود: $p"
    }
}
Read-Safe 'C:\nope.txt'
try { Read-Safe 'C:\Windows\System32\config\SAM' }
catch { "فلت من الـ catch: " + $_.Exception.GetType().FullName + ' | ' + $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7)
الملف مش موجود: C:\nope.txt
فلت من الـ catch: System.UnauthorizedAccessException | Access to the path 'C:\Windows\System32\config\SAM' is denied.
~~~

**في 5.1:** نفس النوع، والرسالة [[Access is denied]] بس.

**ليه كده:** الـ catch اللي عليه نوع بيمسك النوع ده بس. الملف المش موجود طلّع [[ItemNotFoundException]] فدخل وطبع رسالتنا. ملف [[SAM]] (قاعدة بيانات اليوزرز، مقفولة حتى قدام الأدمن) طلّع [[UnauthorizedAccessException]]، ده نوع تاني، فعدّى من الـ catch وطلع برا الدالة. لفّيناه بـ try تاني برا عشان نطبع نوعه؛ من غيره السكربت كان هيقف عنده بـ error أحمر.

**الغلطة الشائعة:** تكتب [[catch { "الملف مش موجود" }]] من غير نوع: كده كل الأخطاء (صلاحيات، ملف مقفول، ديسك مليان) هتقول «مش موجود»، وتدوّر على المسار ساعة والمشكلة صلاحيات.` },
            { lvl: 'تحدي', t: R`**مسألة:** دالة [[Show-LastError]] بتطبع لآخر خطأ: النوع، و [[FullyQualifiedErrorId]]، ورقم السطر، والسطر نفسه ([[InvocationInfo.Line]]). جرّبها على ٣ أخطاء: مسار غلط، و [[Get-ChildItem -Depht 1]]، وملف محمي.`, done: R`التلاتة بيطلّعوا ٣ أنواع مختلفة: [[ItemNotFoundException]] و [[ParameterBindingException]] (والكود بيبدأ بـ [[NamedParameterNotFound]]) و [[UnauthorizedAccessException]]. ولو [[$Error]] فاضي الدالة بتقول كده بدل ما تقع.`, sol: R`~~~powershell
function Show-LastError {
    if ($Error.Count -eq 0) { 'مفيش أخطاء في الجلسة دي'; return }
    $e = $Error[0]
    [pscustomobject]@{
        Type = $e.Exception.GetType().Name
        Id   = $e.FullyQualifiedErrorId
        Line = $e.InvocationInfo.ScriptLineNumber
        Code = $e.InvocationInfo.Line.Trim()
    } | Format-List
}
Show-LastError
Get-Item C:\nope -ErrorAction SilentlyContinue
Show-LastError
try { Get-ChildItem -Depht 1 } catch { }
Show-LastError
try { Get-Content C:\Windows\System32\config\SAM -ErrorAction Stop } catch { }
Show-LastError
~~~

~~~text الناتج (7.7 و 5.1، من ملف سكربت عشان أرقام السطور)
مفيش أخطاء في الجلسة دي

Type : ItemNotFoundException
Id   : PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand
Line : 12
Code : Get-Item C:\nope -ErrorAction SilentlyContinue

Type : ParameterBindingException
Id   : NamedParameterNotFound,Microsoft.PowerShell.Commands.GetChildItemCommand
Line : 14
Code : try { Get-ChildItem -Depht 1 } catch { }

Type : UnauthorizedAccessException
Id   : ItemExistsUnauthorizedAccessError,Microsoft.PowerShell.Commands.GetContentCommand
Line : 16
Code : try { Get-Content C:\Windows\System32\config\SAM -ErrorAction Stop } catch { }
~~~

**ليه كده:** كل خطأ بيتسجل في [[$Error]] حتى لو اتمسك بـ catch أو اتسكّت بـ [[SilentlyContinue]]، و [[$Error[0]]] دايمًا الأحدث. ومنه: [[Exception.GetType().Name]] للنوع، و [[InvocationInfo]] للسطر ورقمه. والشرط في الأول بيخلي الدالة تقول «مفيش» بدل ما تقع على [[$null]].

**فخ اتكشف وأنا بجرّب:** لو قريت الملف المحمي بـ [[-ErrorAction SilentlyContinue]] بدل [[Stop]]، [[Get-Content]] بيسجّل **خطأين**، والأحدث مضلّل:

~~~powershell
$Error.Clear()
Get-Content C:\Windows\System32\config\SAM -ErrorAction SilentlyContinue
"count: $($Error.Count)"
$Error | ForEach-Object { $_.Exception.GetType().Name + ' | ' + $_.Exception.Message }
~~~

~~~text الناتج (PowerShell 7.7؛ 5.1 نفسه والرسالة التانية Access is denied)
count: 2
ItemNotFoundException | Cannot find path 'C:\Windows\System32\config\SAM' because it does not exist.
UnauthorizedAccessException | Access to the path 'C:\Windows\System32\config\SAM' is denied.
~~~

يعني [[$Error[0]]] بيقولك «الملف مش موجود» وهو موجود! السبب الحقيقي في [[$Error[1]]]. عشان كده لما تشخّص، استخدم [[-ErrorAction Stop]] جوه try: بيوقف عند أول خطأ بس.

**الغلطة الشائعة:** تثق في أحدث خطأ بس. بص على [[$Error[0..2]]] لو الرسالة مش منطقية.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Get-Content C:\Program Files\x.txt]] بيطلع [[A positional parameter cannot be found that accepts argument 'Files\x.txt'.]]. من الرسالة بس: إيه اللي اتقسم؟ وصلّحه.`, done: R`الكلمة اللي في الرسالة [[Files\x.txt]] هي نص المسار التاني: المسافة قسمته لاتنين. والتصليح بعلامات تنصيص [[Get-Content 'C:\Program Files\x.txt']] بيوصل لرسالة مختلفة ([[Cannot find path]]) يعني المسار بقى واحد.`, sol: R`~~~powershell
Get-Content C:\Program Files\x.txt
Get-Content 'C:\Program Files\x.txt'
~~~

~~~text الناتج (PowerShell 7.7)
Get-Content: A positional parameter cannot be found that accepts argument 'Files\x.txt'.
Get-Content: Cannot find path 'C:\Program Files\x.txt' because it does not exist.
~~~

**في 5.1:** نفس الرسالتين بالشكل الطويل، والأولى [[PositionalParameterNotFound]] والتانية [[PathNotFound]].

**ليه:** المسافة بتفصل الـ arguments. فـ [[C:\Program]] راح لـ [[-Path]] (أول parameter بالموقع)، و [[Files\x.txt]] بقى argument تاني ملوش مكان، والرسالة قالت اسمه بالظبط. أي كلمة في رسالة [[positional parameter]] = حتة اتفصلت من حاجة كان المفروض تبقى واحدة.

**بعد التنصيص:** الرسالة اتغيّرت لـ [[Cannot find path 'C:\Program Files\x.txt']]: المسار بقى واحد كامل، والمشكلة دلوقتي إن الملف نفسه مش موجود. رسالة جديدة = تقدّم، مش فشل.

**الغلطة الشائعة:** تحط علامات تنصيص مزدوجة حوالين مسار فيه [[$]]: [[" "]] بتفك المتغيرات جواها. المسار الثابت حطه بين [[' ']].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** امسح [[$Error.Clear()]]، وغلّط ٣ مرات: مسارين مش موجودين و [[Get-ChildItem -Depht 1]]. وبعدين لخّص [[$Error]] بالسبب: [[$Error | Group-Object { $_.FullyQualifiedErrorId.Split(',')[0] }]].`, done: R`الجدول فيه سطرين: [[PathNotFound]] عدده [[2]] و [[NamedParameterNotFound]] عدده [[1]]، في 7 و 5.1. وبقيت تعرف تلخّص أخطاء سكربت طويل بنفس الطريقة.`, sol: R`~~~powershell
$Error.Clear()
Get-Item C:\nope1 -ErrorAction SilentlyContinue
Get-Item C:\nope2 -ErrorAction SilentlyContinue
try { Get-ChildItem -Depht 1 } catch { }
$Error | Group-Object { $_.FullyQualifiedErrorId.Split(',')[0] } | Select-Object Count, Name
~~~

~~~text الناتج (7.7 و 5.1)
Count Name
----- ----
    1 NamedParameterNotFound
    2 PathNotFound
~~~

**ليه كده:** [[Split(',')[0]]] بياخد الجزء اللي قبل الفاصلة من الـ Id (السبب)، و [[Group-Object]] بيعدّ كل سبب اتكرر كام مرة. و [[SilentlyContinue]] و [[catch]] الاتنين بيخلّوا الخطأ يتسجل في [[$Error]] من غير ما يطبع، فالجدول طلع كامل والشاشة نضيفة.

**في سكربت طويل:** نفس السطر بعد ما السكربت يخلص بيقولك أكتر غلطة اتكررت، فتبدأ بيها. و [[$Error]] فيه آخر ٢٥٦ خطأ بس ([[$MaximumErrorCount]])، فامسحه بـ [[$Error.Clear()]] قبل السكربت زي ما عملنا.

**الغلطة الشائعة:** تعمل [[Group-Object FullyQualifiedErrorId]] بالـ Id كله، فـ [[PathNotFound]] من [[Get-Item]] ومن [[Get-Content]] يطلعوا صفين مختلفين وانت عايزهم سبب واحد.` },
          ],
          sol: R`الاتنين بيفشلوا، بس بنوعين مختلفين — وده بيحدد الحل:

| الحالة | النوع | يعني |
|---|---|---|
| ملف مش موجود | [[System.Management.Automation.ItemNotFoundException]] | المسار غلط |
| ملف محمي | [[System.UnauthorizedAccessException]] | المسار صح، الصلاحية ناقصة |

~~~text الناتج لملف مش موجود (اتشغّل فعلًا: PowerShell 7.7)
PS> Get-Item "C:\nope\missing.txt"
Get-Item: Cannot find path 'C:\nope\missing.txt' because it does not exist.

PS> $Error[0].Exception.GetType().FullName
System.Management.Automation.ItemNotFoundException

PS> $Error[0].FullyQualifiedErrorId
PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand

PS> $Error[0].CategoryInfo.Category
ObjectNotFound
~~~

**الفايدة:** [[ItemNotFoundException]] معناها «صلّح المسار»، و [[UnauthorizedAccessException]] معناها «المسار صح، افتح كأدمن أو غيّر الصلاحيات». الرسالتين بالعين ممكن يشبهوا بعض، النوع بيفرق.`,
          deep: {
            why: R`أغلب الوقت الضايع في الترمنال بيروح في أخطاء مش مفهومة. والرسالة نفسها غالبًا فيها الحل: اسم الملف الغلط، أو الـ parameter اللي مش موجود، أو الصلاحية الناقصة. المشكلة إن الناس بتشوف الأحمر وتقفل.`,
            how: R`**الأربع حتت اللي تقراهم بالترتيب:**

1. [[.Exception.Message]] — الجملة بالإنجليزي. اقراها لآخرها، غالبًا فيها الاسم اللي غلط.
2. [[.CategoryInfo.Category]] — التصنيف: [[ObjectNotFound]] (مش لاقيه)، [[PermissionDenied]] (ممنوع)، [[InvalidArgument]] (قيمة غلط)، [[InvalidOperation]] (العملية مش منطقية دلوقتي)، [[ResourceUnavailable]] (مش متاح).
3. [[.Exception.GetType().FullName]] — النوع الدقيق. ده اللي تستخدمه في [[catch]] عشان تمسك نوع واحد بس:

~~~powershell
try { Get-Item "C:\nope.txt" -ErrorAction Stop }
catch [System.Management.Automation.ItemNotFoundException] { "مش موجود" }
~~~

4. [[.FullyQualifiedErrorId]] — زي [[PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand]]. الجزء الأول كود الخطأ والتاني الأمر. **ده أحسن نص تحطه في جوجل**، لأنه فريد ومش بيختلف باختلاف لغة الجهاز.

**وفي السكربتات:** [[.InvocationInfo]] فيه [[ScriptLineNumber]] و [[Line]] (السطر نفسه) و [[ScriptName]]. و [[.ScriptStackTrace]] بيدّي سلسلة النداءات كلها.

**أدوات مساعدة:**

| الأمر | بيعمل إيه |
|---|---|
| [[Get-Error]] | يطبع آخر خطأ بكل تفاصيله منسّقة (PowerShell 7) |
| [[$Error.Clear()]] | يفضّي القايمة عشان تبدأ نضيف |
| [[$Error.Count]] | كام خطأ حصل في الجلسة |
| [[$ErrorView = 'NormalView']] | الشكل القديم الكامل بدل المختصر |
| [[-ErrorVariable e]] | يحط الخطأ في [[$e]] من غير ما يأثر على [[$Error]] |

**فخ مهم:** [[-ErrorAction SilentlyContinue]] بيخفي الرسالة بس **بيحط الخطأ في [[$Error]] برضه**. فلو بتسكّت أخطاء متوقعة، افتكر إن [[$Error[0]]] ممكن يبقى قديم.`,
            when: "أول ما تشوف أحمر. وفي السكربتات، جوه [[catch]] عشان تعرف نوع المشكلة وترد عليها صح.",
            mistakes: R`تبص على أول سطر وتقفل. الرسالة بتقول اسم الملف أو الـ parameter اللي غلط.

وتكتب الرسالة كلها في جوجل بالمسارات بتاعتك. استخدم [[FullyQualifiedErrorId]] بدلها.

وتفتكر إن [[$Error[0]]] هو خطأك الأخير دايمًا؛ أي أمر داخلي فشل بصمت بيحطّ نفسه هناك كمان.`
          },
          teach: R`## الفكرة

في PowerShell الخطأ مش نص أحمر، ده **object** تقدر تسأله أسئلة. هنغلّط غلطة بسيطة ونفكّ الـ object اللي طلع منها.

كل الناتج من تشغيل حقيقي على PowerShell 7.7 / ويندوز 11.

---

## ١. نغلّط

~~~powershell
Get-Item "C:\nope\missing.txt"
~~~

~~~text الناتج (اتشغّل فعلًا)
Get-Item: Cannot find path 'C:\nope\missing.txt' because it does not exist.
~~~

ده الشكل المختصر بتاع PowerShell 7. سطر واحد، وفيه المعلومة الأساسية: **المسار ده مش موجود**.

> في PowerShell 5.1 نفس الخطأ بيطلع في ٥ سطور فيها [[+ CategoryInfo]] و [[+ FullyQualifiedErrorId]]. الاتنين نفس المعلومة بشكل مختلف.

---

## ٢. [[$Error[0]]]: نمسك الخطأ

~~~powershell
$Error[0].Exception.Message
~~~

~~~text الناتج (اتشغّل فعلًا)
Cannot find path 'C:\nope\missing.txt' because it does not exist.
~~~

| الحتة | معناها |
|---|---|
| [[$Error]] | متغير جاهز: قايمة بكل أخطاء الجلسة |
| [[[0]]] | العنصر رقم صفر = **الأحدث** (مش الأقدم) |
| [[.Exception]] | الاستثناء اللي جوه الخطأ |
| [[.Message]] | نص الرسالة |

> [[$Error]] بيتملى من الآخر للأول: [[$Error[0]]] آخر خطأ، و [[$Error[1]]] اللي قبله.

---

## ٣. [[.GetType().FullName]]: النوع، وده اللي بيحدد الحل

~~~powershell
$Error[0].Exception.GetType().FullName
~~~

~~~text الناتج (اتشغّل فعلًا)
System.Management.Automation.ItemNotFoundException
~~~

| الحتة | معناها |
|---|---|
| [[.GetType()]] | ميثود موجودة في أي object: «انت نوعك إيه؟» |
| [[.FullName]] | الاسم الكامل بالمسار بتاعه |

### ليه النوع أهم من الرسالة

~~~text مقارنة
الملف مش موجود    →  ItemNotFoundException        →  صلّح المسار
الملف محمي         →  UnauthorizedAccessException  →  افتح كأدمن
الملف مقفول ببرنامج →  IOException                  →  اقفل البرنامج
~~~

التلاتة ممكن يطلعوا رسايل متشابهة، والنوع بيفصل. وده كمان اللي بتمسك بيه نوع واحد في [[catch]]:

~~~powershell
try {
    Get-Item "C:\nope.txt" -ErrorAction Stop
}
catch [System.Management.Automation.ItemNotFoundException] {
    Write-Host "المسار غلط"
}
~~~

> [[-ErrorAction Stop]] لازمة هنا: من غيرها [[Get-Item]] بيطلّع خطأ «غير منهي» (non-terminating) و [[catch]] مش بيمسكه.

---

## ٤. [[FullyQualifiedErrorId]]: النص اللي تبحث بيه

~~~powershell
$Error[0].FullyQualifiedErrorId
~~~

~~~text الناتج (اتشغّل فعلًا)
PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand
~~~

### نفكه

| الجزء | معناه |
|---|---|
| [[PathNotFound]] | كود الخطأ نفسه |
| [[,]] | فاصل |
| [[Microsoft.PowerShell.Commands.GetItemCommand]] | الكلاس اللي طلّع الخطأ (يعني [[Get-Item]]) |

**ليه ده أحسن نص للبحث؟** لأنه:

- ثابت مهما اتغيرت لغة الجهاز (الرسالة بتترجم، الكود لأ).
- مفيهوش مساراتك الشخصية.
- بيحدد الأمر والمشكلة بالظبط.

فبدل ما تبحث بـ [[Cannot find path 'C:\Users\you\...' because it does not exist]]، ابحث بـ [[PathNotFound GetItemCommand]].

---

## ٥. [[CategoryInfo]]: التصنيف

~~~powershell
$Error[0].CategoryInfo.Category
~~~

~~~text الناتج (اتشغّل فعلًا)
ObjectNotFound
~~~

| التصنيف | معناه | تعمل إيه |
|---|---|---|
| [[ObjectNotFound]] | مش لاقي الحاجة | صلّح الاسم/المسار |
| [[PermissionDenied]] | ممنوع | أدمن أو صلاحيات |
| [[InvalidArgument]] | قيمة غلط | راجع الـ Syntax |
| [[InvalidOperation]] | العملية مش منطقية دلوقتي | الحالة غلط (خدمة واقفة مثلًا) |
| [[ResourceUnavailable]] | مش متاح | الشبكة أو الملف مقفول |
| [[SecurityError]] | منع أمني | ExecutionPolicy مثلًا |

---

## ٦. [[InvocationInfo]]: وقع فين بالظبط

~~~powershell
$Error[0].InvocationInfo.Line.Trim()
$Error[0].InvocationInfo.ScriptLineNumber
~~~

~~~text الناتج (اتشغّل فعلًا)
try { Get-Item "C:\nope\missing.txt" -ErrorAction Stop } catch { }
2
~~~

- [[.Line]] السطر اللي وقع فيه الخطأ **بنصه**.
- [[.Trim()]] بيشيل المسافات من حواليه.
- [[.ScriptLineNumber]] رقم السطر.
- وفيه كمان [[.ScriptName]] (اسم الملف) و [[.OffsetInLine]] (مكان الحرف).

ودي أهم حتة لما السكربت يبقى ٢٠٠ سطر.

---

## ٧. [[Get-Error]]: كل ده مرة واحدة

~~~powershell
Get-Error
~~~

بيطبع آخر خطأ بكل حقوله منسّقة (موجود من PowerShell 7). الشكل تقريبًا:

~~~text
Exception             :
    Type    : System.Management.Automation.ItemNotFoundException
    Message : Cannot find path 'C:\nope\missing.txt' because it does not exist.
    HResult : -2146233087
CategoryInfo          : ObjectNotFound: (C:\nope\missing.txt:String) [Get-Item], ItemNotFoundException
FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand
InvocationInfo        :
    MyCommand        : Get-Item
    ScriptLineNumber : 2
...
~~~

[[Get-Error -Newest 3]] بيطبع آخر تلاتة.

---

## ٨. الفخ: [[-ErrorAction SilentlyContinue]]

~~~powershell
Get-ChildItem C:\does-not-exist-xyz -ErrorAction SilentlyContinue
$?
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

- الشاشة فاضية: الرسالة اتخبّت.
- بس [[$?]] طلعت [[False]]، والخطأ **اتحط في [[$Error]] برضه**.

**يعني [[SilentlyContinue]] بيخفي مش بيلغي.** لو عايز الأمر ميسجّلش الخطأ خالص استخدم [[-ErrorAction Ignore]].

---

## خريطة الـ object

~~~text ErrorRecord
$Error[0]
├── Exception
│   ├── Message        ← الرسالة
│   ├── GetType()      ← النوع (للـ catch)
│   └── InnerException ← الخطأ الأصلي لو فيه
├── FullyQualifiedErrorId  ← للبحث في جوجل
├── CategoryInfo
│   └── Category       ← ObjectNotFound / PermissionDenied ...
├── TargetObject       ← الحاجة اللي الأمر كان شغال عليها
├── InvocationInfo
│   ├── Line           ← السطر بنصه
│   ├── ScriptLineNumber
│   └── ScriptName
└── ScriptStackTrace   ← سلسلة النداءات
~~~

---

## الخلاصة

- الخطأ object، و [[$Error[0]]] هو الأحدث.
- اقرا بالترتيب: [[.Exception.Message]] ← [[.CategoryInfo.Category]] ← [[.Exception.GetType().FullName]] ← [[.FullyQualifiedErrorId]].
- النوع هو اللي بيفرق بين «المسار غلط» و «الصلاحية ناقصة»، وهو اللي بتمسكه في [[catch]] بنوع محدد.
- ابحث في جوجل بـ [[FullyQualifiedErrorId]] مش بالرسالة كاملة.
- [[InvocationInfo.ScriptLineNumber]] بيقولك وقع فين في السكربت.
- [[Get-Error]] بيطبع كل ده مرة واحدة.
- [[-ErrorAction SilentlyContinue]] بيخفي الرسالة بس الخطأ بيفضل في [[$Error]] و [[$?]] بتبقى [[False]].`,
          lines: [
            R`بنعمل غلطة عمدًا: [[Get-Item]] على ملف في فولدر مش موجود. هيطبع رسالة حمرا «Cannot find path ... because it does not exist»، والـ error ده بيتسجل في [[$Error]] حتى لو الرسالة اختفت من الشاشة.`,
            R`[[$Error]] array فيها كل الأخطاء اللي حصلت في الجلسة، والأحدث في [[$Error[0]]]. [[.Exception.Message]] النص بس من غير المسار والألوان، وده اللي تحطه في لوج أو تقارنه في سكربت.`,
            R`[[GetType().FullName]] بيطلّع نوع الـ exception بالاسم الكامل، هنا [[System.Management.Automation.ItemNotFoundException]]. النوع ده اللي بيفرّق بين «مش موجود» و«مفيش صلاحية» ([[UnauthorizedAccessException]])، وتقدر تمسك نوع معين بـ [[catch]] لوحده.`,
            R`[[FullyQualifiedErrorId]] كود ثابت بالإنجليزي على شكل [[PathNotFound,Microsoft.PowerShell.Commands.GetItemCommand]]: سبب الخطأ وبعده الأمر اللي طلّعه. مش بيتترجم مع لغة ويندوز، فلو بحثت بيه هتلاقي نتايج أكتر من البحث بالرسالة.`,
            R`[[InvocationInfo]] فيه معلومات عن المكان اللي الخطأ حصل فيه، و [[ScriptLineNumber]] رقم السطر. في ترمنال تفاعلي الرقم قليل مالوش معنى، بس في سكربت طويل ده اللي يوديك على السطر اللي وقع على طول.`,
            R`[[Get-Error]] (PowerShell 7 وأحدث، مش موجود في 5.1) بيعرض آخر error بكل تفاصيله منسّقة: الـ exception والنوع والسطر والـ inner exceptions لو فيه. لو عايز أخطاء أقدم: [[Get-Error -Newest 3]].`
          ]
        }
      ]
    }
]);
