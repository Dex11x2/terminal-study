// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "سكربتات أتمتة جاهزة",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`باك أب لفولدر شغلك بيسيب آخر ٧ بس`, what: R`خد [[backup.ps1]] وخليه ياخد فولدر شغلك الحقيقي، ويحط الثواني في الاسم، ويسيب آخر ٧ zip بس، ويطبع حجم الـ zip بالميجا. من درس backup.ps1.`, done: R`٩ تشغيلات ورا بعض بيسيبوا ٧ zip بالظبط (الأحدث)، وكل zip بيتفتح وفيه ملفاتك، والسطر الأخضر فيه الحجم.`, sol: R`**هتشوف إيه:** كل تشغيلة سطر أخضر [[Saved ...backup_2026-12-23_14-40-05.zip (0.4 MB)]]، وفولدر الباك أب عمره ما يعدّي ٧ zips.

~~~powershell
# backup.ps1
param(
    [string]$Source = ".\src",
    [string]$Dest = ".\backups",
    [int]$Keep = 7
)
$ErrorActionPreference = "Stop"
if (-not (Test-Path -LiteralPath $Source)) { throw "Source not found: $Source" }
if (-not (Test-Path $Dest)) { New-Item -ItemType Directory -Path $Dest | Out-Null }
$stamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$zip = Join-Path $Dest "backup_$stamp.zip"
Compress-Archive -Path "$Source\*" -DestinationPath $zip
$mb = [math]::Round((Get-Item $zip).Length / 1MB, 2)
Write-Host "Saved $zip ($mb MB)" -ForegroundColor Green
Get-ChildItem $Dest -Filter "backup_*.zip" | Sort-Object LastWriteTime -Descending | Select-Object -Skip $Keep | Remove-Item
~~~

~~~powershell
# ٩ تشغيلات ورا بعض (بينهم ثانية عشان الاسم فيه الثواني)
1..9 | ForEach-Object { pwsh -NoProfile -File .\backup.ps1 -Source .\work -Dest .\bk -Keep 7; Start-Sleep -Milliseconds 1050 }
(Get-ChildItem .\bk\*.zip).Count
Add-Type -AssemblyName System.IO.Compression.FileSystem
foreach ($z in Get-ChildItem .\bk\*.zip) { $a = [System.IO.Compression.ZipFile]::OpenRead($z.FullName); @($a.Entries | Where-Object Name).Count; $a.Dispose() }
~~~

~~~text الناتج (7.7 و 5.1؛ فولدر التجربة فيه ملفين صغيرين فالحجم 0)
Saved .\bk\backup_2026-12-23_14-40-01.zip (0 MB)
...   (٩ سطور)
Saved .\bk\backup_2026-12-23_14-40-10.zip (0 MB)
7
2
2
2
2
2
2
2
~~~

**كل جزء بيعمل إيه:**
- [[Test-Path -LiteralPath $Source]] في الأول: لو المسار غلط، رسالة واضحة [[Source not found]] بدل error غريب من [[Compress-Archive]] (المشروع الكبير بيعتمد على الرسالة دي).
- الثواني في [[$stamp]]: تشغيلتين في نفس الدقيقة مايتصادموش (تمرين backup.ps1#0).
- [[Sort-Object LastWriteTime -Descending | Select-Object -Skip $Keep | Remove-Item]]: بيسيب أحدث ٧ (تمرين backup.ps1#1).
- [[(Get-Item $zip).Length / 1MB]] مقرّب لرقمين: الحجم بالميجا. الـ ٠ هنا لأن ملفات التجربة كام بايت؛ على فولدر شغلك الحقيقي هتشوف رقم.
- كل zip من الـ ٧ اتفتح بـ [[OpenRead]] ولقينا جواه الملفين (التقرير والملف اللي في الفولدر الفرعي).

**على فولدر شغلك:** [[.\backup.ps1 -Source "$HOME\Documents\work" -Dest "D:\backups\work"]]. حط الـ Dest على ديسك تاني لو عندك: باك أب على نفس الديسك مبيحميش من عطل الديسك.

**الغلطة الشائعة:** تحط [[-Dest]] جوه [[-Source]]: كل باك أب هيضغط الباك أبات اللي قبله جواه، والحجم بيتضاعف كل مرة.` },
        { lvl: 'صغير', t: R`تقرير ديسك تفتحه في المتصفح`, what: R`حوّل ناتج [[disk-report.ps1]] لصفحة [[disk.html]] بـ [[ConvertTo-Html]]، والدرايف اللي تحت النسبة يتلوّن أحمر (بدّل [[<tr>]] بتاعه بـ [[Replace]] على النص). من درس disk-report.ps1.`, done: R`[[Invoke-Item disk.html]] بيفتح صفحة فيها صف لكل درايف، ومع [[-WarnPercent 100]] كل الصفوف حمرا، ومع [[-WarnPercent 0]] مفيش ولا صف أحمر.`, sol: R`**هتشوف إيه:** ملف [[disk.html]] فيه عنوان باسم الجهاز والتاريخ وجدول، والدرايف اللي تحت النسبة صفه بخلفية حمرا.

~~~powershell
# disk-html.ps1
param([int]$WarnPercent = 15, [string]$Out = (Join-Path $PSScriptRoot 'disk.html'))
$rows = Get-PSDrive -PSProvider FileSystem |
    Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 } |
    ForEach-Object {
        $total = $_.Used + $_.Free
        [PSCustomObject]@{ Drive = $_.Name; TotalGB = [math]::Round($total / 1GB, 1); FreeGB = [math]::Round($_.Free / 1GB, 1); FreePct = [math]::Round($_.Free / $total * 100, 1) }
    }
$css = '<style>body{font-family:sans-serif} table{border-collapse:collapse} td,th{border:1px solid #ccc;padding:4px 10px} tr.low{background:#ffd6d6;color:#900}</style>'
$html = $rows | ConvertTo-Html -Title 'Disk report' -Head $css -PreContent "<h1>Disks on $env:COMPUTERNAME</h1><p>$(Get-Date -Format 'yyyy-MM-dd HH:mm')</p>" | Out-String
foreach ($r in $rows | Where-Object FreePct -lt $WarnPercent) {
    $html = $html.Replace("<tr><td>$($r.Drive)</td>", "<tr class=$__bt"low$__bt"><td>$($r.Drive)</td>")
}
Set-Content $Out $html -Encoding utf8
"$(@($rows).Count) drives, $(@($rows | Where-Object FreePct -lt $WarnPercent).Count) low -> $Out"
~~~

~~~powershell
foreach ($w in 15, 100, 0) {
    pwsh -NoProfile -File .\disk-html.ps1 -WarnPercent $w
    $h = Get-Content .\disk.html -Raw
    "  rows: " + ([regex]::Matches($h, '<tr( class="low")?><td>')).Count + ', red rows: ' + ([regex]::Matches($h, '<tr class="low">')).Count
}
~~~

~~~text الناتج (7.7 و 5.1)
3 drives, 1 low -> C:\Users\student\scripts\disk.html
  rows: 3, red rows: 1
3 drives, 3 low -> C:\Users\student\scripts\disk.html
  rows: 3, red rows: 3
3 drives, 0 low -> C:\Users\student\scripts\disk.html
  rows: 3, red rows: 0
~~~

~~~view 170 disk.html بـ -WarnPercent 15
<style>body{font-family:sans-serif} table{border-collapse:collapse} td,th{border:1px solid #ccc;padding:4px 10px} tr.low{background:#ffd6d6;color:#900}</style>
<h1>Disks on LAB-PC</h1><p>2026-12-23 14:45</p>
<table>
<tr><th>Drive</th><th>TotalGB</th><th>FreeGB</th><th>FreePct</th></tr>
<tr><td>C</td><td>301.2</td><td>54.8</td><td>18.2</td></tr>
<tr><td>D</td><td>629.2</td><td>132.4</td><td>21</td></tr>
<tr class="low"><td>E</td><td>953.6</td><td>9.9</td><td>1</td></tr>
</table>
~~~

**كل جزء بيعمل إيه:**
- [[ConvertTo-Html -Head $css -PreContent ...]]: بيعمل صفحة كاملة؛ [[-Head]] بيتحط جوه [[<head>]] (الـ CSS)، و [[-PreContent]] قبل الجدول. الناتج array سطور، فـ [[Out-String]] بيلمّه نص واحد عشان [[.Replace]] يشتغل عليه.
- كل صف بيبدأ بـ [[<tr><td>]] واسم الدرايف، فـ [[.Replace("<tr><td>E</td>", "<tr class=\"low\"><td>E</td>")]] بيلوّن الصف ده بس. [[.Replace]] (مش [[-replace]]) بيدوّر على النص حرفيًا من غير regex.
- العدّ بالـ regex أثبت: كل الصفوف ٣، والحمرا ١ و ٣ و ٠ حسب النسبة.

**الجزء اللي من التوثيق:** [[Invoke-Item .\disk.html]] بيفتح الصفحة في المتصفح الافتراضي. ماتشغّلش في التجربة عشان ميفتحش نافذة؛ الشكل اللي فوق هو نفس الـ HTML.

**الغلطة الشائعة:** [[Set-Content $Out $html]] في 5.1 من غير [[-Encoding utf8]]: الملف بيتكتب ANSI، وأي حرف عربي في العنوان بيطلع علامات استفهام في المتصفح.` },
        { lvl: 'متوسط', t: R`تنظيف يوم الجمعة`, what: R`سكربت واحد بيشغّل [[disk-report.ps1]]، وبعده [[clean-old-files.ps1]] على فولدرات اللوجات والـ temp بتاعتك، و [[zip-folders.ps1]] على فولدر المشاريع القديمة، وبعدين [[disk-report.ps1]] تاني ويطبع المساحة اللي اتوفرت. وبيمرّر [[-WhatIf]] لكل خطوة بتمسح. من دروس clean-old-files و zip-folders و disk-report.`, done: R`التشغيلة بـ [[-WhatIf]] مبتغيّرش أي ملف (عدّ الملفات قبل وبعد). والتشغيلة الحقيقية بتطبع رقم الجيجات اللي اتوفرت، وقريب من الفرق بين [[FreeGB]] في التقريرين.`, sol: R`**هتشوف إيه:** جدول المساحة قبل، وبعدين سطور التنظيف والضغط، وفي الآخر سطر لكل درايف بعدد الميجات اللي اتوفرت.

~~~powershell
# friday.ps1  (جنبه فولدر tools فيه السكربتات من تمارين الوحدة)
[CmdletBinding(SupportsShouldProcess)]
param(
    [string[]]$LogDirs = @("$env:TEMP\lab-logs"),
    [string]$OldProjects = (Join-Path $HOME 'old-projects'),
    [string]$ZipDest = (Join-Path $HOME 'zips'),
    [int]$Days = 14
)
$dry = [bool]$WhatIfPreference; $WhatIfPreference = $false
$tools = Join-Path $PSScriptRoot 'tools'
$ErrorActionPreference = 'Stop'
$before = & "$tools\disk-report.ps1" -PassThru -NoCsv 3>$null
Write-Host "== before"; $before | Select-Object Drive, FreeGB, FreePct | Format-Table -AutoSize | Out-String | Write-Host
foreach ($d in $LogDirs) {
    if (Test-Path $d) { & "$tools\clean-old-files.ps1" -Path $d -Days $Days -Filter * -WhatIf:$dry }
    else { Write-Host "skip $d (not found)" }
}
if (Test-Path $OldProjects) { & "$tools\zip-folders.ps1" -Source $OldProjects -Dest $ZipDest -OlderThanDays 30 -RemoveSource -WhatIf:$dry }
$after = & "$tools\disk-report.ps1" -PassThru -NoCsv 3>$null
Write-Host "== after"
foreach ($a in $after) {
    $b = $before | Where-Object Drive -eq $a.Drive
    $freed = ($a.FreeBytes - $b.FreeBytes) / 1MB
    Write-Host ('{0}: {1:N1} MB freed (FreeGB {2} -> {3})' -f $a.Drive, $freed, $b.FreeGB, $a.FreeGB)
}
if ($dry) { Write-Host 'WhatIf: nothing was deleted or zipped' }
~~~

~~~powershell
# التعديل في tools\disk-report.ps1 (من الدرس): -PassThru يرجّع الكائنات، و -NoCsv ميكتبش ملف
param([int]$WarnPercent = 15, [string]$CsvPath = (Join-Path $PSScriptRoot "disk-report.csv"), [switch]$PassThru, [switch]$NoCsv)
$report = Get-PSDrive -PSProvider FileSystem |
    Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 } |
    ForEach-Object {
        $total = $_.Used + $_.Free
        [PSCustomObject]@{ Drive = $_.Name; TotalGB = [math]::Round($total / 1GB, 1); FreeGB = [math]::Round($_.Free / 1GB, 1); FreePct = [math]::Round($_.Free / $total * 100, 1); FreeBytes = $_.Free }
    } | Sort-Object FreePct
$csvArgs = @{ Path = $CsvPath; Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
if (-not $NoCsv) { $report | Select-Object Drive, TotalGB, FreeGB, FreePct | Export-Csv @csvArgs }
foreach ($d in $report | Where-Object FreePct -lt $WarnPercent) { Write-Warning "Drive $($d.Drive) has only $($d.FreePct)% free" }
if ($PassThru) { $report } else { $report | Select-Object Drive, TotalGB, FreeGB, FreePct | Format-Table -AutoSize | Out-String }
~~~

~~~text الناتج (7.7 و 5.1؛ logs فيه ٤ ملفات ٥ ميجا عمرهم ٢٠ يوم، و old-projects فيه site-2024 عمره ٦٠ يوم و fresh النهارده)
بـ -WhatIf:
4 files older than 14 days (20 MB) in C:\Users\student\lab\logs
What if: Performing the operation "Delete" on target "C:\Users\student\lab\logs\app1.log".
... (٤ سطور)
SKIP  fresh (newest file is 0 days old)
What if: Performing the operation "Zip to C:\Users\student\lab\zips\site-2024_2026-12-23.zip and remove the folder" on target "C:\Users\student\lab\old-projects\site-2024".
WhatIf: nothing was deleted or zipped
عدد الملفات قبل وبعد: 23 / 23

من غير -WhatIf:
4 files older than 14 days (20 MB) in C:\Users\student\lab\logs
SKIP  fresh (newest file is 0 days old)
OK    site-2024 (1 files)
== after
E: 0.0 MB freed (FreeGB 9.9 -> 9.9)
C: 20.0 MB freed (FreeGB 54.8 -> 54.8)
D: 0.0 MB freed (FreeGB 132.5 -> 132.5)
~~~

**كل جزء بيعمل إيه:**
- [[$dry]] وقفل [[$WhatIfPreference]]: نفس النمط بتاع «فحص الأمان الأسبوعي»: [[-WhatIf]] بيتبعت صريح بـ [[-WhatIf:$dry]] للخطوات اللي بتمسح بس.
- الفرق بالبايت ([[FreeBytes]]) مش بـ [[FreeGB]]: الـ ٢٠ ميجا اللي اتمسحوا ماغيّروش [[FreeGB]] المقرّب لرقم عشري واحد (54.8 قبل وبعد)، لكن الفرق بالبايت طلع 20.0 ميجا بالظبط. الضغط مأثرش لأن الـ zip (٥ ميجا عشوائي مبيتضغطش) اتعمل والفولدر (٥ ميجا) اتمسح.
- **مشكلة ظهرت في أول تشغيل:** عدد الملفات بعد [[-WhatIf]] كان ٢٤ بدل ٢٣، لأن [[disk-report.ps1]] بيكتب CSV كل مرة (مش خطوة مسح فمالهاش WhatIf). الحل [[-NoCsv]] لما بنحتاج الأرقام بس.

**الغلطة الشائعة:** ترقام «اتوفر» من الفرق بين تقريرين بـ [[FreeGB]]: أي برنامج تاني بيكتب على الديسك في نفس الوقت بيغيّر الرقم، والتقريب بيخبّي أي حاجة أقل من ١٠٠ ميجا. احسب من البايت، وقارن برقم السكربت نفسه ([[20 MB]] في سطر clean).` },
        { lvl: 'متوسط', t: R`ألبوم من فوضى التنزيلات`, what: R`[[organize-downloads.ps1]] بينقل الصور لـ [[Images]]، وبعدها [[rename-photos.ps1]] بيسمّيهم بالشهر بتاعهم ([[2026-10_001.jpg]]): اجمعهم بـ [[Group-Object]] على [[LastWriteTime.ToString('yyyy-MM')]] وسمّي كل مجموعة لوحدها. من دروس organize-downloads و rename-photos.`, done: R`فولدر تجربة فيه صور من ٣ شهور بيطلع فيه [[Images]] وكل صورة اسمها بيبدأ بشهرها والترقيم بيبدأ من ١ في كل شهر، ومفيش صورتين بنفس الاسم، وتشغيله مرة تانية مبيغيّرش ولا اسم.`, sol: R`**هتشوف إيه:** فولدر [[Images]] فيه كل الصور بأسامي [[2026-08_001.jpg]]، والترقيم بيبدأ من ١ في كل شهر، والملفات اللي مش صور فاضلة مكانها.

~~~powershell
# album.ps1
[CmdletBinding(SupportsShouldProcess)]
param([Parameter(Mandatory)][string]$Path)
$dry = [bool]$WhatIfPreference; $WhatIfPreference = $false
$img = Join-Path $Path 'Images'
$exts = '.jpg', '.jpeg', '.png'
# 1) الصور من التنزيلات لـ Images (نفس فكرة organize-downloads)
foreach ($f in Get-ChildItem $Path -File | Where-Object Extension -in $exts) {
    if (-not (Test-Path $img) -and -not $dry) { New-Item -ItemType Directory $img | Out-Null }
    $dest = Join-Path $img $f.Name; $n = 1
    while (Test-Path -LiteralPath $dest) { $dest = Join-Path $img ("{0} ({1}){2}" -f $f.BaseName, $n, $f.Extension); $n++ }
    Move-Item -LiteralPath $f.FullName -Destination $dest -WhatIf:$dry
}
if (-not (Test-Path $img)) { return }
# 2) كل شهر لوحده: مؤقت الأول وبعدين الاسم النهائي (عشان مفيش تصادم)
$groups = Get-ChildItem $img -File | Where-Object Extension -in $exts | Group-Object { $_.LastWriteTime.ToString('yyyy-MM') }
$renamed = 0
foreach ($g in $groups) {
    $sorted = @($g.Group | Sort-Object LastWriteTime, Name)
    $final = @(for ($i = 0; $i -lt $sorted.Count; $i++) { '{0}_{1:D3}{2}' -f $g.Name, ($i + 1), $sorted[$i].Extension.ToLower() })
    $changed = @(for ($i = 0; $i -lt $sorted.Count; $i++) { if ($sorted[$i].Name -cne $final[$i]) { $i } })
    if ($changed.Count -eq 0) { continue }   # مش (-not $changed): @(0) بيتحسب false
    if ($dry) { foreach ($i in $changed) { Write-Host "What if: $($sorted[$i].Name) -> $($final[$i])" }; continue }
    $tmp = @(foreach ($i in 0..($sorted.Count - 1)) { $t = '~tmp_' + [guid]::NewGuid().ToString('N') + $sorted[$i].Extension; Rename-Item -LiteralPath $sorted[$i].FullName -NewName $t; Join-Path $img $t })
    for ($i = 0; $i -lt $tmp.Count; $i++) { Rename-Item -LiteralPath $tmp[$i] -NewName $final[$i] }
    $renamed += $changed.Count
}
Write-Host "Renamed $renamed files in $(@($groups).Count) months"
~~~

~~~text الناتج (7.7 و 5.1؛ dl فيه ٥ صور من ٣ شهور و report.pdf)
بـ -WhatIf: ٥ سطور Move File ومفيش حاجة اتغيّرت

من غير -WhatIf:
Renamed 5 files in 3 months
2026-08_001.jpg (2026-08-03), 2026-08_002.jpg (2026-08-20), 2026-09_001.png (2026-09-02), 2026-10_001.jpg (2026-10-01), 2026-10_002.jpg (2026-10-11)
فاضل جنب Images: report.pdf

تشغيلة تانية:
Renamed 0 files in 3 months
~~~

**كل جزء بيعمل إيه:**
- [[Group-Object { $_.LastWriteTime.ToString('yyyy-MM') }]]: كل شهر مجموعة، و [[$g.Name]] هو الشهر نفسه، فبيبقى أول الاسم.
- [[Sort-Object LastWriteTime, Name]]: جوه الشهر بالتاريخ، ولو صورتين بنفس الثانية بالاسم، فالترتيب ثابت كل مرة.
- [[$changed]]: لو كل الأسامي صح أصلًا، المجموعة بتتعدّى من غير ما يلمسها، فالتشغيلة التانية [[Renamed 0]].
- الاسم المؤقت ([[~tmp_]] + GUID) وبعدين النهائي: نفس حل تمرين rename-photos.ps1#2.

**مشكلتين ظهروا في التشغيل (فخاخ مهمة):**
- الشرط كان [[if (-not $changed) { continue }]]. شهر سبتمبر فيه صورة واحدة ورقمها في اللستة [[0]]، و [[@(0)]] بيتحسب false (لستة فيها عنصر واحد بتتحسب زي العنصر نفسه)، فـ [[shot.png]] مااتسمّتش. اتأكدنا: [[-not @(0)]] = True و [[@(0).Count]] = 1. الحل: [[$changed.Count -eq 0]].
- بعد التصليح، [[$tmp = foreach (...) { ... }]] لما الشهر فيه صورة واحدة رجّع **نص** مش لستة، فـ [[$tmp[0]]] بقى أول حرف ([[C]]) والخطأ كان [[Cannot rename because item at 'C' does not exist.]] وفضل ملف [[~tmp_...png]]. الحل: [[@(foreach ...)]] و [[@(for ...)]] عشان يفضلوا لستة حتى بعنصر واحد.

**الغلطة الشائعة:** تسمّي بتاريخ [[CreationTime]]: النسخ من الموبايل أو التنزيل بيغيّره لتاريخ النهارده، و [[LastWriteTime]] غالبًا بيفضل تاريخ الصورة. (الأدق تاريخ التصوير من EXIF، وده محتاج قراية خصائص الصورة.)` },
        { lvl: 'كبير', t: R`صيانة ليلية متينة`, what: R`سكربت [[nightly.ps1]] بيشغّل [[backup.ps1]] و [[clean-old-files.ps1]] و [[disk-report.ps1]] و [[check-site.ps1]] ورا بعض. كل خطوة جوه [[try]]/[[catch]] لوحدها (خطوة وقعت متوقفش الباقي)، وكل حاجة في لوج بالوقت، وفي الآخر ملخص بحالة كل خطوة. وبيمرّر [[-WhatIf]] للخطوات اللي بتمسح، ويخرج بـ ١ لو أي خطوة فشلت. بيجمع الوحدة دي كلها مع [[try / catch]] و [[Start-Transcript]] و [[$LASTEXITCODE]] من وحدة «سكربتات زي المحترفين».`, done: R`تشغيلة بـ [[-WhatIf]] مبتمسحش ولا ملف واللوج بيقول كده. لو خليت خطوة تقع عن قصد (مسار باك أب مش موجود) الباقي بيكمّل، والملخص فيه [[FAIL]] للخطوة دي بس، و [[$LASTEXITCODE]] بـ ١. وتشغيله مرتين ورا بعض مبيطلّعش أخطاء جديدة.`, ext: R`خلّي الفولدرات والمواقع في ملف [[nightly.json]] بدل الكود، واعمله مهمة مجدولة بـ [[Register-ScheduledTask]] بالليل، وخلي الملخص يتبعتلك إشعار أو ملف على سطح المكتب لو فيه FAIL بس.`, sol: R`**هتشوف إيه:** سطر لكل خطوة بالوقت وهي بتبدأ، وفي الآخر ملخص بـ OK أو FAIL لكل خطوة، وملف transcript لكل تشغيلة في [[nightly-logs]]، والكود ١ لو أي خطوة وقعت.

~~~powershell
# nightly.ps1  (جنبه فولدر tools: backup.ps1 و clean-old-files.ps1 و disk-report.ps1 و check-site.ps1 من مشاريع وتمارين الوحدة)
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Work = (Join-Path $HOME 'work'),
    [string]$BackupDest = (Join-Path $HOME 'backups'),
    [string]$LogDir = "$env:TEMP\lab-logs",
    [string[]]$Ports = @('localhost:3000'),
    [string]$LogRoot
)
if (-not $LogRoot) { $LogRoot = Join-Path $PSScriptRoot 'nightly-logs' }   # مش في param(): في 5.1 $PSScriptRoot فاضي هناك
$dry = [bool]$WhatIfPreference; $WhatIfPreference = $false
$tools = Join-Path $PSScriptRoot 'tools'
New-Item -ItemType Directory $LogRoot -Force | Out-Null
$log = Join-Path $LogRoot ("nightly_{0:yyyy-MM-dd_HH-mm-ss-fff}.log" -f (Get-Date))
Start-Transcript -Path $log | Out-Null
$summary = [ordered]@{}
function Invoke-Step([string]$Name, [scriptblock]$Body) {
    Write-Host "[$(Get-Date -Format 'HH:mm:ss')] >> $Name"
    $global:LASTEXITCODE = 0
    try {
        & $Body
        if ($LASTEXITCODE) { throw "exit code $LASTEXITCODE" }
        $summary[$Name] = 'OK'
    } catch {
        $summary[$Name] = "FAIL: $($_.Exception.Message)"
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] !! $Name failed: $($_.Exception.Message)" -ForegroundColor Red
    }
}
try {
    if ($dry) { Write-Host 'WhatIf run: steps that delete only report what they would do' }
    Invoke-Step 'backup' { if ($dry) { Write-Host "What if: backup $Work -> $BackupDest" } else { & "$tools\backup.ps1" -Source $Work -Dest $BackupDest -Keep 7 } }
    Invoke-Step 'clean'  { & "$tools\clean-old-files.ps1" -Path $LogDir -Days 14 -Filter * -WhatIf:$dry }
    Invoke-Step 'disk'   { & "$tools\disk-report.ps1" -CsvPath (Join-Path $LogRoot 'disk-report.csv') 3>&1 | Write-Host }
    Invoke-Step 'sites'  { & "$tools\check-site.ps1" -Ports $Ports }
} finally {
    Write-Host '== summary'
    foreach ($k in $summary.Keys) { Write-Host ('{0,-7} {1}' -f $k, $summary[$k]) }
    Stop-Transcript | Out-Null
}
if ($summary.Values -match '^FAIL') { exit 1 } else { exit 0 }
~~~

~~~powershell
# check-site.ps1 المختصر اللي في tools (بورتات بـ TcpClient)
param($Urls = @(), $Ports = @(), [int]$TimeoutSec = 5)
$down = 0
foreach ($url in $Urls) {
    try { $res = Invoke-WebRequest $url -TimeoutSec $TimeoutSec -UseBasicParsing; "UP    {0}  {1}" -f $res.StatusCode, $url }
    catch { $down++; Write-Host ("DOWN  {0}  {1}" -f $_.Exception.Response.StatusCode.value__, $url) -ForegroundColor Red }
}
foreach ($target in $Ports) {
    $h, $p = $target -split ':'
    $c = [System.Net.Sockets.TcpClient]::new()
    try { $ok = $c.ConnectAsync($h, [int]$p).Wait($TimeoutSec * 1000) -and $c.Connected } catch { $ok = $false } finally { $c.Dispose() }
    if ($ok) { "UP    port $target" } else { $down++; Write-Host "DOWN  port $target" -ForegroundColor Red }
}
if ($down -gt 0) { exit 1 }
~~~

~~~text الناتج (7.7 و 5.1؛ الأوقات متغيّرة، وجدول الديسك محذوف)
بـ -WhatIf:
WhatIf run: steps that delete only report what they would do
[14:52:01] >> backup
What if: backup C:\Users\student\work -> C:\Users\student\backups
[14:52:01] >> clean
3 files older than 14 days (0 MB) in C:\Users\student\lab\logs
What if: Performing the operation "Delete" on target "C:\Users\student\lab\logs\old1.log".
... (٣ سطور)
[14:52:02] >> disk
[14:52:02] >> sites
UP    port 127.0.0.1:43002
== summary
backup  OK
clean   OK
disk    OK
sites   OK
exit 0   (الـ ٣ لوجات لسه موجودة، وفولدر الباك أب ماتعملش)

مسار باك أب غلط:
[14:52:05] >> backup
[14:52:05] !! backup failed: Source not found: C:\Users\student\no-such-folder
[14:52:05] >> clean
3 files older than 14 days (0 MB) in C:\Users\student\lab\logs
[14:52:05] >> disk
[14:52:06] >> sites
UP    port 127.0.0.1:43002
== summary
backup  FAIL: Source not found: C:\Users\student\no-such-folder
clean   OK
disk    OK
sites   OK
exit 1

تشغيلتين عاديتين ورا بعض: الملخص كله OK والكود 0 في الاتنين، و nightly-logs فيه 4 transcripts.
~~~

**كل جزء بيعمل إيه:**
- [[Invoke-Step]]: بياخد اسم و scriptblock، ويشغّله جوه [[try]] لوحده، فخطوة واقعة بتتسجّل في [[$summary]] والباقي بيكمّل. [[$global:LASTEXITCODE = 0]] قبل كل خطوة وفحصه بعدها بيمسك السكربتات اللي بتخرج بـ [[exit 1]] من غير error (زي check-site).
- [[$dry]]: الباك أب مالوش [[-WhatIf]] فبيطبع سطر بدل ما يتنادي، والتنضيف بياخد [[-WhatIf:$dry]]، والديسك والمواقع قراية بس فبيشتغلوا عادي.
- [[Start-Transcript]] جوه [[try]] و [[Stop-Transcript]] في [[finally]]: الملخص بيتكتب في اللوج حتى لو حصل حاجة برّه الخطوات (اتأكدنا: [[== summary]] موجود في الـ transcript). والاسم فيه ملّي ثانية عشان التشغيلتين ورا بعض مايكتبوش على نفس الملف.
- [[$summary.Values -match '^FAIL']]: [[-match]] على لستة بيرجّع العناصر اللي بتطابق، ولو فيه حاجة يبقى true.
- تشغيلة تانية ورا بعض مطلّعتش أخطاء جديدة: الباك أب اسمه بالثواني، والتنضيف مالقاش حاجة يمسحها.

**مشكلة ظهرت في أول تشغيل (5.1):** [[[string]$LogRoot = (Join-Path $PSScriptRoot 'nightly-logs')]] في [[param()]] وقّع السكربت كله في 5.1 بـ [[Cannot bind argument to parameter 'Path' because it is an empty string.]] لأن [[$PSScriptRoot]] فاضي في [[param()]] لما السكربت advanced ويتشغّل بـ [[-File]]. اتنقلت القيمة الافتراضية لجسم السكربت.

**التسجيل كمهمة كل ليلة (من التوثيق):** [[New-ScheduledTaskTrigger -Daily -At 2am]] مع [[New-ScheduledTaskAction -Execute 'pwsh.exe' -Argument '-NoProfile -File "C:\Users\student\scripts\nightly.ps1"']] و [[Register-ScheduledTask -TaskName 'LabNightly']]. بعدها [[(Get-ScheduledTaskInfo LabNightly).LastTaskResult]] = كود الخروج (٠ أو ١).

**الغلطة الشائعة:** [[try]] واحد حوالين الخطوات كلها: أول خطوة تقع بتوقف الباقي، والتنضيف والفحص مش هيشتغلوا الليلة دي.` },
        { lvl: 'كبير', t: R`مولّد مشاريع للفريق`, what: R`طوّر [[new-project.ps1]]: أنواع أكتر ([[node]] و [[static]] و [[api]])، كل نوع ملفاته في فولدر template جنب السكربت بدل ما تكون مكتوبة في الكود، والاسم بيتفحص بـ pattern حساس للحروف، ولو أي خطوة وقعت الفولدر النص بيتمسح، و [[-WhatIf]] بيوريك كل الملفات اللي هتتعمل. ومعاه [[test.ps1]] بيعمل مشروع من كل نوع في فولدر مؤقت ويعدّ ملفاته. من درس new-project.ps1 ودروس [[param()]] و [[SupportsShouldProcess]].`, done: R`[[test.ps1]] بيعدّي على الأنواع التلاتة ويطبع عدد الملفات المتوقع لكل واحد ويخرج بـ ٠. الاسم [[My Shop]] و [[MyShop]] بيترفضوا. فشل في النص مبيسيبش فولدر وراه. و [[-WhatIf]] مبيعملش ولا ملف.`, ext: R`خلي الـ templates تيجي من repo على GitHub بـ [[git clone --depth 1]]، وزوّد أسئلة تفاعلية لو مبعتش [[-Type]]، وشغّل [[verify-stack.ps1]] في الآخر لو النوع فيه [[docker-compose.yml]].`, sol: R`**هتشوف إيه:** [[test.ps1]] بيطبع PASS لكل نوع ولكل اسم غلط والكود ٠، و [[-WhatIf]] بيطبع لستة الملفات اللي هتتعمل من غير ما يعمل فولدر.

~~~text شكل الفولدر
gen\
  new-project.ps1
  test.ps1
  templates\
    _common\  .gitignore  .editorconfig  README.md
    node\     package.json  src\index.js
    static\   index.html  css\style.css
    api\      package.json  src\server.js  .env.example
~~~

~~~text templates\node\package.json (مثال: {{name}} بيتبدل باسم المشروع)
{
  "name": "{{name}}",
  "version": "0.1.0",
  "scripts": { "start": "node src/index.js" }
}
~~~

~~~powershell
# gen\new-project.ps1
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)]
    [ValidatePattern('(?-i)^[a-z0-9]+(-[a-z0-9]+)*$')]
    [string]$Name,
    [ValidateSet('node', 'static', 'api')]
    [string]$Type = 'node',
    [string]$Root = (Join-Path $HOME 'projects'),
    [switch]$NoGit
)
$ErrorActionPreference = 'Stop'
$templates = Join-Path $PSScriptRoot 'templates'
$dir = Join-Path $Root $Name
if (Test-Path $dir) { throw "Folder already exists: $dir" }
$sources = foreach ($t in '_common', $Type) {
    $base = (Resolve-Path (Join-Path $templates $t)).Path
    Get-ChildItem $base -Recurse -File -Force | ForEach-Object { [pscustomobject]@{ From = $_.FullName; Rel = $_.FullName.Substring($base.Length + 1) } }
}
if (-not $PSCmdlet.ShouldProcess($dir, "Create $Type project ($(@($sources).Count) files)")) {
    $sources | ForEach-Object { Write-Host "  would create $($_.Rel)" }
    return
}
try {
    foreach ($s in $sources) {
        $to = Join-Path $dir $s.Rel
        New-Item -ItemType Directory (Split-Path $to) -Force | Out-Null
        $text = (Get-Content -LiteralPath $s.From -Raw).Replace('{{name}}', $Name)
        [IO.File]::WriteAllText($to, $text, [Text.UTF8Encoding]::new($false))
    }
    if (-not $NoGit) {
        git -C $dir init -q
        git -C $dir add -A
        git -C $dir commit -q -m "chore: initial $Type project"
        if ($LASTEXITCODE -ne 0) { throw "git commit failed (is user.name/user.email set?)" }
    }
} catch {
    if (Test-Path $dir) { Remove-Item -LiteralPath $dir -Recurse -Force }
    throw "Setup failed, removed $dir. Reason: $($_.Exception.Message)"
}
Write-Host "Created $dir ($(@($sources).Count) files)" -ForegroundColor Green
~~~

~~~powershell
# gen\test.ps1
$ErrorActionPreference = 'Stop'
$gen = Join-Path $PSScriptRoot 'new-project.ps1'
$tmp = Join-Path ([IO.Path]::GetTempPath()) ('gen-test-' + [guid]::NewGuid().ToString('N').Substring(0, 8))
$fail = 0
try {
    foreach ($type in 'node', 'static', 'api') {
        $expected = @(Get-ChildItem (Join-Path $PSScriptRoot "templates\_common"), (Join-Path $PSScriptRoot "templates\$type") -Recurse -File -Force).Count
        & $gen -Name "t-$type" -Type $type -Root $tmp -NoGit 6>$null
        $got = @(Get-ChildItem (Join-Path $tmp "t-$type") -Recurse -File -Force).Count
        $leftover = @(Select-String -Path (Join-Path $tmp "t-$type\*") -Pattern '{{name}}' -SimpleMatch -ErrorAction SilentlyContinue).Count
        $ok = $got -eq $expected -and $leftover -eq 0
        if (-not $ok) { $fail++ }
        '{0,-6} expected {1} files, got {2}, placeholders left {3}  {4}' -f $type, $expected, $got, $leftover, $(if ($ok) { 'PASS' } else { 'FAIL' })
    }
    foreach ($bad in 'My Shop', 'MyShop', '-shop', 'shop-') {
        try { & $gen -Name $bad -Root $tmp -NoGit 6>$null; $fail++; "name '$bad' accepted  FAIL" } catch { "name '$bad' rejected  PASS" }
    }
} finally { Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue }
if ($fail) { exit 1 } else { exit 0 }
~~~

~~~text الناتج (7.7 و 5.1)
node   expected 5 files, got 5, placeholders left 0  PASS
static expected 5 files, got 5, placeholders left 0  PASS
api    expected 6 files, got 6, placeholders left 0  PASS
name 'My Shop' rejected  PASS
name 'MyShop' rejected  PASS
name '-shop' rejected  PASS
name 'shop-' rejected  PASS
exit 0

.\new-project.ps1 -Name shop -Type static -Root .\gp -WhatIf
What if: Performing the operation "Create static project (5 files)" on target "C:\Users\student\gen\gp\shop".
  would create .editorconfig
  would create .gitignore
  would create README.md
  would create index.html
  would create css\style.css
(gp مااتعملش)

.\new-project.ps1 -Name shop -Type api -Root .\gp
Created C:\Users\student\gen\gp\shop (6 files)
git log: 1c2d3e4 chore: initial api project، و name في package.json = shop

git مش في PATH:
Setup failed, removed C:\Users\student\gen\gp\shop2. Reason: The term 'git' is not recognized as a name of a cmdlet, function, script file, or executable program.
shop2 فاضل: False
~~~

**كل جزء بيعمل إيه:**
- القوالب ملفات عادية جنب السكربت: تضيف نوع جديد بفولدر جديد في [[templates]] وسطر في [[ValidateSet]]، من غير ما تلمس الكود.
- [[(?-i)^[a-z0-9]+(-[a-z0-9]+)*$]]: حروف صغيرة وأرقام، وشرطات بس **بين** الكلام، فـ [[-shop]] و [[shop-]] اترفضوا كمان، والكابيتال اترفض بسبب [[(?-i)]].
- [[Get-ChildItem -Force]]: من غيره [[.gitignore]] و [[.editorconfig]] ممكن يتعدّوا لو عليهم خاصية Hidden.
- [[.Replace('{{name}}', $Name)]] على كل ملف، و [[[Text.UTF8Encoding]::new($false)]] بيكتب UTF-8 من غير BOM (npm بيقرا [[package.json]] بـ BOM عادي، بس أدوات تانية لأ).
- [[ShouldProcess]] بيسأل مرة واحدة على المشروع كله، ولو رجّع false (WhatIf) بيطبع لستة الملفات ويرجع.
- الـ [[catch]] بيمسح الفولدر لو اتعمل ويرمي error جديد فيه السبب.
- [[test.ps1]] بيحسب العدد المتوقع من القوالب نفسها (مش رقم مكتوب بإيدك)، فلو زوّدت ملف في قالب الاختبار بيفضل صح. وبيدوّر على [[{{name}}]] فاضل في أي ملف. والفولدر المؤقت بيتمسح في [[finally]].

**الغلطة الشائعة:** تكتب العدد المتوقع في الاختبار رقم ثابت ([[5]]): أول ما تزوّد ملف في قالب، الاختبار يقع وهو مفيش مشكلة، فتبطّل تثق فيه.` },
        { lvl: 'فكرة', t: R`سكربت لروتينك انت`, what: R`اختار حاجة بتعملها بإيدك كل أسبوع على جهازك (تنقل سكرينشوتات، تفضّي فولدر، تضغط شغل وتبعته، تنضّف سطح المكتب...) واكتبلها سكربت بنفس شكل سكربتات الوحدة دي: [[param()]] بقيم افتراضية معقولة، و [[-WhatIf]] لأي حاجة بتمسح أو بتنقل، ورسالة واضحة في الآخر بعدد اللي اتعمل. انت اللي بتختار المهمة والتفاصيل.`, done: R`السكربت اتجرّب على فولدر تجربة بـ [[-WhatIf]] الأول وبعدين من غيرها، وتشغيله مرة تانية مبيكررش ولا بيكتب فوق حاجة، وفي أوله تعليق بيقول بيعمل إيه ومثال تشغيل.`, ext: R`زوّد لوج ومهمة مجدولة، وحوّله لأمر في [[$PROFILE]]، ولو اتنين صحابك بيعملوا نفس الحاجة خلي الإعدادات في ملف عشان كل واحد يظبطها من غير ما يلمس الكود.`, sol: R`**هتشوف إيه:** ده مثال لحل واحد: سكربت بيأرشف السكرينشوتات القديمة في فولدرات بالشهر. الفكرة إنك تختار روتينك انت.

~~~powershell
# archive-shots.ps1
<#
  archive-shots.ps1: ينقل السكرينشوتات الأقدم من -Days لفولدر Archive\yyyy-MM جوه نفس المكان.
  مثال: .\archive-shots.ps1 -Path "$HOME\Pictures\Screenshots" -Days 7 -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Path = (Join-Path $HOME 'Pictures\Screenshots'),
    [int]$Days = 7,
    [string[]]$Extensions = @('.png', '.jpg')
)
$cutoff = (Get-Date).AddDays(-$Days)
$moved = 0; $skipped = 0
foreach ($f in Get-ChildItem $Path -File | Where-Object { $_.Extension -in $Extensions -and $_.LastWriteTime -lt $cutoff }) {
    $destDir = Join-Path $Path ("Archive\{0:yyyy-MM}" -f $f.LastWriteTime)
    $dest = Join-Path $destDir $f.Name
    if (Test-Path -LiteralPath $dest) { Write-Warning "exists, skipped: $dest"; $skipped++; continue }
    if ($PSCmdlet.ShouldProcess($f.Name, "Move to $destDir")) {
        New-Item -ItemType Directory $destDir -Force | Out-Null
        Move-Item -LiteralPath $f.FullName -Destination $dest
        $moved++
    }
}
Write-Host "$moved moved, $skipped skipped$(if ($WhatIfPreference) { ' (WhatIf)' })"
~~~

~~~text الناتج (7.7 و 5.1؛ ٥ سكرينشوتات أعمارها 40 و 35 و 12 و 2 و 0 يوم)
بـ -WhatIf:
What if: Performing the operation "Move to C:\Users\student\lab\shots\Archive\2026-11" on target "Screenshot 0.png".
What if: Performing the operation "Move to C:\Users\student\lab\shots\Archive\2026-11" on target "Screenshot 1.png".
What if: Performing the operation "Move to C:\Users\student\lab\shots\Archive\2026-12" on target "Screenshot 2.png".
0 moved, 0 skipped (WhatIf)

أول تشغيلة:  3 moved, 0 skipped
تاني تشغيلة: 0 moved, 0 skipped
الشكل: Screenshot 3.png, Screenshot 4.png, Archive\2026-11\Screenshot 0.png, Archive\2026-11\Screenshot 1.png, Archive\2026-12\Screenshot 2.png
~~~

**ليه ده بيعدّي الشروط:**
- تعليق في الأول بيقول بيعمل إيه ومثال تشغيل (بيظهر كمان في [[Get-Help .\archive-shots.ps1]]).
- [[param()]] بقيم معقولة: الفولدر الافتراضي بتاع ويندوز للسكرينشوتات، و ٧ أيام.
- [[SupportsShouldProcess]] للنقل، والـ [[New-Item]] جوه نفس الـ [[if]] فمع [[-WhatIf]] مفيش فولدر بيتعمل.
- تشغيله تاني مبيكررش: اللي اتنقل خلاص مش في الفولدر الأساسي، ولو فيه ملف بنفس الاسم في الأرشيف بيحذّر ويعدّي بدل ما يكتب فوقه.
- رسالة في الآخر بعدد اللي اتعمل.

**أفكار تانية بنفس الشكل:** تفضية [[Downloads]] من الـ installers الأقدم من شهر، أو ضغط فولدر شغل الأسبوع وتسميته بالتاريخ، أو نقل ملفات سطح المكتب لفولدر [[Desktop-old\yyyy-MM-dd]].

**الغلطة الشائعة:** تكتب السكربت وتشغّله على الفولدر الحقيقي على طول: جرّب على نسخة أو فولدر تجربة بـ [[-WhatIf]] الأول، زي التجربة فوق.` },
      ],
      n: R`سكربتات كاملة متجربة لمهام حقيقية. احفظ أي واحد في ملف وعدّل الـ parameters، واللي بيمسح أو بينقل منهم بيدعم -WhatIf فجرّب بيه الأول`,
      items: [
        {
          cmd: "backup.ps1",
          title: "سكربت باك أب بالتاريخ",
          desc: R`أول سكربت حقيقي بيجمع اللي فات: بياخد فولدر ويعمله zip باسم فيه التاريخ والوقت، في فولدر باك أب. احفظه في ملف [[backup.ps1]] (الخطوات في درس «أول سكربت .ps1»).

[[param( )]] في أول الملف بتعرّف الـ arguments اللي السكربت بياخدها: [[[string]$Source = ".\src"]] يعني parameter اسمه Source، نصي، ولو متبعتش قيمته [[.\src]]. فتشغّله بـ [[.\backup.ps1]] بالقيم الافتراضية، أو [[.\backup.ps1 -Source .\app -Dest .\bk]].

جواه: [[$ErrorActionPreference = "Stop"]] يخلي أي error يوقف السكربت بدل ما يكمّل، و [[Get-Date -Format "yyyy-MM-dd_HH-mm"]] تاريخ ينفع في اسم ملف (من غير [[/]] ولا [[:]] اللي ممنوعين في الأسامي)، و [[Join-Path]] بيركّب المسار بالفاصل الصح، و [[Out-Null]] بيرمي ناتج New-Item عشان ميتطبعش. ولو عايزه يشتغل لوحده كل يوم، ده درس Register-ScheduledTask.`,
          example: R`param(
    [string]$Source = ".\src",
    [string]$Dest = ".\backups"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $Dest)) {
    New-Item -ItemType Directory -Path $Dest | Out-Null
}

$stamp = Get-Date -Format "yyyy-MM-dd_HH-mm"
$zip = Join-Path $Dest "backup_$stamp.zip"

Compress-Archive -Path "$Source\*" -DestinationPath $zip
Write-Host "Saved $zip" -ForegroundColor Green`,
          try: R`احفظه وشغّله على فولدر lab\app، وبعدين ضيف سطر يمسح الباك أب الأقدم من 7 أيام.`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[.\backup.ps1 -Source .\app -Dest .\bk]] مرتين ورا بعض في نفس الدقيقة.`, done: R`أول مرة بتطبع [[Saved ...zip]]، والتانية بتقف بـ error فيه [[already exists]] لأن الاسم فيه الدقيقة بس، و [[(Get-ChildItem .\bk\*.zip).Count]] لسه بيطبع ١. ولو زوّدت الثواني للاسم ([[HH-mm-ss]]) التشغيلتين بيعدّوا.`, sol: R`~~~powershell
.\backup.ps1 -Source .\app -Dest .\bk
.\backup.ps1 -Source .\app -Dest .\bk
"exit $LASTEXITCODE"
(Get-ChildItem .\bk\*.zip).Count
~~~

~~~text الناتج (7.7 و 5.1؛ التاريخ متغيّر)
Saved .\bk\backup_2026-12-23_14-05.zip
The archive file C:\Users\student\lab\bk\backup_2026-12-23_14-05.zip already exists. Use the -Update parameter to update the existing archive file or use the -Force parameter to overwrite the existing archive file.
exit 1
1
~~~

**ليه وقف:** الاسم معمول من [[yyyy-MM-dd_HH-mm]]، فتشغيلتين في نفس الدقيقة ليهم نفس الاسم بالظبط. [[Compress-Archive]] من غير [[-Force]] أو [[-Update]] بيرفض يكتب فوق ملف موجود، و [[$ErrorActionPreference = "Stop"]] في أول السكربت بيحوّل الرفض ده لوقفة كاملة، فالسكربت ماطبعش [[Saved]] تاني وخرج بكود ١ (اتقاس من [[pwsh -File]]). الملف الأول سليم، فلسه zip واحد.

**بعد التعديل:** [[Get-Date -Format "yyyy-MM-dd_HH-mm-ss"]] في السطر بتاع [[$stamp]]: التشغيلتين بينهم ثانية عدّوا الاتنين، و [[(Get-ChildItem .\bk2\*.zip).Count]] طلع ٢ (اتجرب فعلًا).

**الغلطة الشائعة:** تحل المشكلة بـ [[-Force]]: كده التشغيلة التانية بتكتب فوق باك أب الدقيقة دي من غير ما تقولك، وانت فاكر إن عندك نسختين.` },
            { lvl: 'تطبيق', t: R`ضيف parameter [[-Keep]] (افتراضي ٥) بيسيب آخر ٥ باك أبات بس: رتّب الـ zips بـ [[Sort-Object LastWriteTime -Descending]] وامسح اللي بعد [[Select-Object -Skip $Keep]]. جرّبه على فولدر فيه ٨ zip عملتهم بإيدك بتواريخ قديمة.`, done: R`بعد التشغيل [[(Get-ChildItem .\bk\*.zip).Count]] بيطبع ٥ بالظبط، واللي اتمسحوا هما الأقدم (بص على [[LastWriteTime]] بتاع الباقيين)، وتشغيله تاني مبيمسحش غير الزيادة الجديدة.`, sol: R`~~~powershell
# backup.ps1 بعد الإضافة
param(
    [string]$Source = ".\src",
    [string]$Dest = ".\backups",
    [int]$Keep = 5
)
$ErrorActionPreference = "Stop"
if (-not (Test-Path $Dest)) { New-Item -ItemType Directory -Path $Dest | Out-Null }
$stamp = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$zip = Join-Path $Dest "backup_$stamp.zip"
Compress-Archive -Path "$Source\*" -DestinationPath $zip
Write-Host "Saved $zip" -ForegroundColor Green
Get-ChildItem $Dest -Filter "backup_*.zip" |
    Sort-Object LastWriteTime -Descending |
    Select-Object -Skip $Keep |
    Remove-Item -Verbose
~~~

~~~powershell
# ٨ zips قديمة بإيدك، كل واحد أقدم من اللي قبله بيوم
1..8 | ForEach-Object {
    $z = "bk\backup_old$_.zip"
    Compress-Archive -Path app\* -DestinationPath $z
    (Get-Item $z).LastWriteTime = (Get-Date).AddDays(-10 - $_)
}
.\backup.ps1 -Source .\app -Dest .\bk
(Get-ChildItem .\bk\*.zip).Count
~~~

~~~text الناتج (7.7 و 5.1)
Saved .\bk\backup_2026-12-23_14-06-12.zip
VERBOSE: Performing the operation "Remove File" on target "C:\Users\student\lab\bk\backup_old5.zip".
VERBOSE: Performing the operation "Remove File" on target "C:\Users\student\lab\bk\backup_old6.zip".
VERBOSE: Performing the operation "Remove File" on target "C:\Users\student\lab\bk\backup_old7.zip".
VERBOSE: Performing the operation "Remove File" on target "C:\Users\student\lab\bk\backup_old8.zip".
5
~~~

**ليه بيشتغل:** كان فيه ٨ والجديد بقى ٩. [[Sort-Object LastWriteTime -Descending]] بيحط الأحدث فوق، و [[Select-Object -Skip 5]] بيعدّي أول ٥ (الجديد و old1 لـ old4) ويسيب الباقي يروح لـ [[Remove-Item]]، فاتمسح old5 لـ old8 (أقدم ٤). الباقيين كانوا: الجديد (٠ يوم)، و old1 لـ old4 (١١ لـ ١٤ يوم). وتشغيلة تانية مسحت [[backup_old4.zip]] بس، والعدد فضل ٥.

**ليه بـ [[LastWriteTime]] مش بالاسم:** الـ zips اللي عملتها بإيدك أساميها [[backup_old1]] مش تاريخ، والترتيب بالاسم كان هيبقى غلط. التاريخ بتاع الملف بيشتغل لأي اسم.

**الغلطة الشائعة:** [[Select-Object -First $Keep]] بدل [[-Skip]]: كده بتمسح الأحدث وتسيب القديم.` },
            { lvl: 'تحدي', t: R`بعد الضغط اتأكد إن الـ zip سليم: افتحه بـ [[[System.IO.Compression.ZipFile]::OpenRead()]] (في 5.1 محتاج [[Add-Type -AssemblyName System.IO.Compression.FileSystem]] الأول)، وقارن عدد الملفات جواه بـ [[(Get-ChildItem $Source -Recurse -File).Count]]، ولو مختلفين اخرج بـ [[exit 1]]. ومتنساش [[.Dispose()]] عشان الملف ميفضلش مقفول.`, done: R`على فولدر فيه فولدرات فرعية العددين زي بعض و [[$LASTEXITCODE]] بـ ٠ (الفولدر الفاضي مبيتحسبش في الاتنين). ولو زوّدت ١ على عدد المصدر عن قصد بيخرج بـ ١ والرسالة فيها العددين. وهتلاحظ إن أسامي الـ entries في 5.1 فاصلها [[\]] وفي 7 [[/]].`, sol: R`~~~powershell
# verify-zip.ps1 (نفس الكود يتحط في آخر backup.ps1 بعد Compress-Archive)
param([string]$Source, [string]$Zip, [int]$Extra = 0)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path $Zip).Path)
try {
    $files = @($archive.Entries | Where-Object { $_.Name -ne '' })
    $names = $files | ForEach-Object FullName
} finally { $archive.Dispose() }
$expected = @(Get-ChildItem $Source -Recurse -File).Count + $Extra
"entries: $($names -join ', ')"
if ($files.Count -ne $expected) { Write-Host "zip has $($files.Count) files, source has $expected" -ForegroundColor Red; exit 1 }
"OK: $($files.Count) files"
~~~

~~~powershell
# app فيه a.txt و sub\b.txt و sub\deep\c.txt وفولدر فاضي emptydir
Compress-Archive -Path app\* -DestinationPath app.zip
pwsh -NoProfile -File .\verify-zip.ps1 -Source .\app -Zip .\app.zip; "exit $LASTEXITCODE"
pwsh -NoProfile -File .\verify-zip.ps1 -Source .\app -Zip .\app.zip -Extra 1; "exit $LASTEXITCODE"
~~~

~~~text الناتج (7.7)
entries: sub/b.txt, sub/deep/c.txt, a.txt
OK: 3 files
exit 0
entries: sub/b.txt, sub/deep/c.txt, a.txt
zip has 3 files, source has 4
exit 1
~~~

~~~text الناتج (5.1)
entries: sub\b.txt, sub\deep\c.txt, a.txt
OK: 3 files
exit 0
~~~

**ليه بيشتغل:** [[OpenRead]] بيفتح الـ zip قراية بس من غير ما يفكّه، و [[Entries]] فيها كل حاجة جواه. الفولدرات بتتخزن كـ entries اسمها فاضي (المسار بيخلص بـ [[/]])، فـ [[Where-Object { $_.Name -ne '' }]] بيسيب الملفات بس. والفولدر الفاضي [[emptydir]] مااتحسبش لا في الـ zip ولا في [[Get-ChildItem -File]]، فالعددين ٣. [[-Extra 1]] زوّد واحد على المصدر عن قصد، فالسكربت قال الرقمين وخرج بـ ١. وفي 5.1 الفاصل في الأسامي [[\]] (Archive القديم) وفي 7.7 [[/]].

**ليه [[try]]/[[finally]] حوالين القراية:** [[Dispose()]] لازم يحصل حتى لو حصل error في النص، وإلا الملف بيفضل مقفول ومش هتقدر تمسحه ولا تكتب فوقه. بعد السكربت [[Remove-Item .\app.zip]] اشتغل عادي.

**ليه [[(Resolve-Path $Zip).Path]]:** دوال .NET زي [[OpenRead]] مبتعرفش الفولدر اللي انت واقف فيه في PowerShell، فالمسار النسبي [[.\app.zip]] كان ممكن يتدوّر عليه في مكان تاني (شوف تمرين zip-folders.ps1#2).

**الغلطة الشائعة:** تقارن بـ [[$archive.Entries.Count]] كله: الفولدرات هتتحسب جوه الـ zip ومش هتتحسب في المصدر، فالعددين عمرهم ما هيطابقوا على أي مشروع فيه فولدرات.` },
          ],
          flag: "script",
          deep: {
            why: "سكربت PowerShell حقيقي بيجمع كل اللي اتعلمناه. نفس فكرة backup.sh بس لـ ويندوز.",
            how: R`[[param()]] في الأول عشان السكربت ياخد arguments. ولو حطيت فوقها [[[CmdletBinding(SupportsShouldProcess)]]] السكربت ياخد [[-Verbose]] و [[-WhatIf]] (درس [CmdletBinding()])، و [[CmdletBinding()]] لوحدها بتدّي [[-Verbose]] من غير [[-WhatIf]].

[[Get-Date -Format]] بياخد format string. [[yyyy-MM-dd_HH-mm]] بيطلع format مناسب لأسامي الملفات، ومترتب صح لما تعمل sort بالاسم.

[[Compress-Archive]] بيعمل zip. و [[-Path "$Source\*"]] بالنجمة بيحط محتوى الفولدر في الـ zip، من غيرها الـ zip هيبقى جواه فولدر باسم المصدر (جربتها: [[app/a.txt]] بدل [[a.txt]]). وفي 5.1 المسارات جوه الـ zip بتتكتب بـ [[\]] ([[app\a.txt]]) بدل [[/]]، فلو الـ zip رايح لينكس أو ماك، اعمله بـ PowerShell 7.

وبديل «امسح الأقدم من ٧ أيام» اللي في الحل: «سيب آخر ٧ نسخ بس»: [[Get-ChildItem $Dest -Filter backup_*.zip | Sort-Object LastWriteTime | Select-Object -SkipLast 7 | Remove-Item]].`,
            when: "أتمتة باك أب على ويندوز. المهمة دي في Task Scheduler بتشغّلها يوميًا.",
            mistakes: "Task Scheduler بيشغّل بـ System account أو user مش logged in. اتأكد من الصلاحيات وإن المسارات كاملة."
          },
          teach: R`## الفكرة

السكربت بياخد فولدر، ويعمله ملف zip اسمه فيه التاريخ والوقت، ويحطه في فولدر باك أب. هنمشي عليه بالترتيب: ٤ أجزاء (الـ parameters، والتجهيز، والاسم، والضغط)، وبعدين الحل اللي بيمسح القديم.

كل الناتج تحت اتشغّل في PowerShell 7.6 و Windows PowerShell 5.1 على ويندوز ١١، في فولدر تجربة فيه [[app\a.txt]] و [[app\sub\b.txt]].

---

## الجزء ١: [[param( ... )]]

~~~powershell
param(
    [string]$Source = ".\src",
    [string]$Dest = ".\backups"
)
~~~

[[param]] لازم يبقى أول حاجة في الملف. هو اللي بيعرّف الـ **parameters**، يعني الحاجات اللي بتبعتها للسكربت وانت بتشغّله.

| الحتة | معناها |
|---|---|
| [[[string]]] | النوع: نص. لو بعتّ رقم هيتحوّل نص |
| [[$Source]] | اسم المتغير جوه السكربت، واسم الـ parameter بره ([[-Source]]) |
| [[= ".\src"]] | القيمة الافتراضية لو متبعتش حاجة |
| [[,]] | فاصل بين parameter والتاني |

و [[.\]] يعني «الفولدر اللي انت واقف فيه دلوقتي». فالتشغيل بيبقى بطريقتين:

~~~powershell
.\backup.ps1                              # Source = .\src و Dest = .\backups
.\backup.ps1 -Source .\app -Dest .\bk     # القيم اللي انت كتبتها
~~~

---

## الجزء ٢: التجهيز

### [[$ErrorActionPreference = "Stop"]]

متغير جاهز في PowerShell بيحدد يعمل إيه لما cmdlet يطلع error. الافتراضي [[Continue]]: يطبع الـ error ويكمّل السطر اللي بعده. و [[Stop]]: يوقف السكربت كله. هنا ده مهم: لو الضغط فشل، مش عايزين السطر الأخير يطبع «Saved» كأن كله تمام.

### [[if (-not (Test-Path $Dest)) { ... }]]

نفكّه من جوه لبرة:

1. [[Test-Path $Dest]]: المسار ده موجود؟ بيرجع [[True]] أو [[False]]. أول مرة رجّع [[False]].
2. [[-not ( ... )]]: اعكس. فالشرط بقى «لو **مش** موجود».
3. [[{ ... }]]: اللي جوه الأقواس دي بيتنفّذ لو الشرط صح.

### [[New-Item -ItemType Directory -Path $Dest | Out-Null]]

[[New-Item]] بيعمل حاجة جديدة، و [[-ItemType Directory]] يعني فولدر (مش ملف). الأمر ده لوحده بيطبع جدول:

~~~text الناتج من غير Out-Null
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----           10/6/2026 10:04 AM                bk4
~~~

و [[| Out-Null]] بياخد الناتج ده ويرميه، فالشاشة تفضل نضيفة ومفيش غير سطر «Saved» في الآخر.

---

## الجزء ٣: اسم الملف

### [[$stamp = Get-Date -Format "yyyy-MM-dd_HH-mm"]]

[[Get-Date]] التاريخ والوقت دلوقتي، و [[-Format]] بيقوله يكتبه بالشكل ده:

| الحروف | معناها | مثال |
|---|---|---|
| [[yyyy]] | السنة ٤ أرقام | 2026 |
| [[MM]] | الشهر (كابيتال) | 10 |
| [[dd]] | اليوم | 06 |
| [[HH]] | الساعة من 00 لـ 23 | 10 |
| [[mm]] | الدقيقة (سمول) | 03 |

~~~text الناتج
2026-10-06_10-03
~~~

ليه الشكل ده بالذات؟ لأن [[/]] و [[:]] ممنوعين في أسامي الملفات على ويندوز، ولأن السنة الأول بتخلي الترتيب بالاسم هو نفسه الترتيب بالتاريخ. وخلي بالك: [[MM]] شهر و [[mm]] دقيقة، لو بدلتهم التاريخ هيطلع غلط من غير error.

### [[$zip = Join-Path $Dest "backup_$stamp.zip"]]

- [["backup_$stamp.zip"]]: جوه الـ double quotes، PowerShell بيحط قيمة [[$stamp]] مكانها، فبتبقى [[backup_2026-10-06_10-03.zip]].
- [[Join-Path]] بيلزق الفولدر والاسم ويحط [[\]] بينهم من غير ما تفكر لو [[$Dest]] آخره [[\]] ولا لأ.

~~~text الناتج
.\bk\backup_2026-10-06_10-03.zip
~~~

---

## الجزء ٤: الضغط

### [[Compress-Archive -Path "$Source\*" -DestinationPath $zip]]

| الحتة | معناها |
|---|---|
| [[Compress-Archive]] | اعمل ملف zip |
| [[-Path "$Source\*"]] | ايه اللي يتضغط: [[\*]] يعني «كل اللي جوه الفولدر» |
| [[-DestinationPath $zip]] | اسم ومكان الـ zip |

النجمة فرقها كبير: بيها الـ zip جواه [[a.txt]] و [[sub/b.txt]] على طول. من غيرها هيبقى جواه فولدر [[app]] والملفات تحته. ده اللي طلع لما قريت محتويات الـ zip:

~~~text اللي جوه الـ zip
sub/b.txt
a.txt
~~~

### [[Write-Host "Saved $zip" -ForegroundColor Green]]

[[Write-Host]] بيكتب على الشاشة مباشرة، و [[-ForegroundColor Green]] لون الكلام.

~~~text الناتج
Saved .\bk\backup_2026-10-06_10-03.zip
~~~

### لو شغلته مرتين في نفس الدقيقة

الاسم بالدقيقة، فالمرة التانية بتلاقي الملف موجود:

~~~text الناتج (مختصر)
Compress-Archive: ... backup_2026-10-06_10-03.zip already exists. Use the -Update parameter to update the existing archive file or use the -Force parameter to overwrite the existing archive file.
~~~

وبسبب [[Stop]] السكربت وقف هنا ومطبعش Saved. ولو محتاج أكتر من نسخة في الدقيقة، زوّد الثواني: [[yyyy-MM-dd_HH-mm-ss]].

### لو الفولدر فاضي

جربت [[-Source .\empty]] على فولدر فاضي: طبع [[Saved .\bk9\backup_2026-10-06_10-04.zip]]، بس [[Test-Path]] على الملف قال [[False]]. يعني [[Compress-Archive]] معملش حاجة ومقالش error، في 7 و 5.1. عشان كده الحل فيه سطر فحص زيادة.

---

## الحل: امسح الباك أب الأقدم من ٧ أيام

الـ solCode فيه ٣ إضافات:

### ١. parameter جديد: [[[int]$KeepDays = 7]]

[[[int]]] يعني رقم صحيح. لو كتبت [[-KeepDays abc]] السكربت مش هيشتغل أصلًا.

### ٢. [[if (-not (Test-Path $zip)) { throw "Nothing to back up in $Source" }]]

بعد الضغط: الملف اتعمل فعلًا؟ لو لأ، [[throw]] بيرمي error برسالتك ويوقف السكربت. على الفولدر الفاضي طلع:

~~~text الناتج
Exception: ...\backup2.ps1:17
     | Nothing to back up in .\empty
~~~

### ٣. المسح: pipeline من ٣ حلقات

~~~powershell
Get-ChildItem $Dest -Filter "backup_*.zip" |
    Where-Object LastWriteTime -lt (Get-Date).AddDays(-$KeepDays) |
    Remove-Item -Verbose
~~~

الـ [[|]] في آخر السطر بيقول لـ PowerShell إن الأمر لسه مكمّل في السطر اللي بعده.

| الحلقة | بتعمل إيه |
|---|---|
| [[Get-ChildItem $Dest -Filter "backup_*.zip"]] | هات ملفات الباك أب بس (مش أي zip تاني في الفولدر) |
| [[(Get-Date).AddDays(-$KeepDays)]] | النهارده ناقص ٧ أيام. [[-$KeepDays]] بيطلع [[-7]] |
| [[Where-Object LastWriteTime -lt ...]] | سيب بس اللي آخر تعديل عليه **أقل من** (less than) التاريخ ده، يعني أقدم |
| [[Remove-Item -Verbose]] | امسحهم، و [[-Verbose]] اطبع اسم كل واحد |

جربت بملف [[backup_2020-01-01_00-00.zip]] آخر تعديل عليه من ١٠ أيام:

~~~text الناتج
Saved .\bkS\backup_2026-10-06_10-04.zip
VERBOSE: Performing the operation "Remove File" on target "...\bkS\backup_2020-01-01_00-00.zip".
~~~

وفضل في الفولدر الجديد بس. لاحظ إن الفلتر على [[LastWriteTime]] مش على التاريخ اللي في الاسم.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[param(...)]] | المصدر والوجهة يتغيروا من غير ما تعدّل الملف |
| ٢ | [[$ErrorActionPreference = "Stop"]] | أي error يوقف بدل Saved كذب |
| ٣ | [[Test-Path]] + [[New-Item]] | اعمل فولدر الباك أب لو مش موجود |
| ٤ | [[Get-Date -Format]] | تاريخ ينفع في اسم ملف ويترتب صح |
| ٥ | [[Join-Path]] | المسار الكامل من غير لعب في [[\]] |
| ٦ | [[Compress-Archive "$Source\*"]] | المحتوى، مش الفولدر نفسه |
| ٧ | [[Write-Host]] | قول اتحفظ فين |

وافتكر: [[Compress-Archive]] على فولدر فاضي بيسكت، فافحص إن الـ zip اتعمل. والمسح دايمًا بعد [[Where-Object]]، وجرّبه الأول بـ [[-WhatIf]].`,
          lines: [
            R`[[param(]] لازم تبقى أول كود في الملف (قبلها تعليقات أو [[CmdletBinding]] بس): بتعرّف الـ arguments اللي السكربت بياخدها من سطر الأوامر، فتقدر تشغّله بـ [[.\backup.ps1 -Source .\app]] بدل ما تعدّل الكود كل مرة.`,
            R`parameter اسمه [[Source]] نوعه [[string]]، ولو متبعتش قيمة ياخد [[.\src]]. خلي بالك: المسار النسبي ده بيتحسب من الفولدر اللي انت واقف فيه في الترمنال، مش من فولدر السكربت، فلو شغّلته من مكان تاني هيدوّر على src هناك. والفاصلة في آخره بتفصله عن الـ parameter اللي بعده.`,
            R`parameter تاني اسمه [[Dest]]: الفولدر اللي الباك أب هيتحط فيه، والافتراضي [[.\backups]]. ده آخر واحد فمفيش فاصلة بعده؛ لو حطيت فاصلة زيادة هنا السكربت كله مش هيشتغل وهيطلع parse error «Missing expression after ','».`,
            R`قفلة [[param(]]: كده الـ parameters خلصت والكود العادي يبدأ.`,
            R`بيخلي أي error من cmdlet يبقى «وقّف كل حاجة» بدل ما يطبع أحمر ويكمّل. من غيره لو [[Compress-Archive]] فشل، [[Write-Host]] اللي بعده هيطبع «Saved» كأن كل حاجة تمام وانت فاكر عندك باك أب.`,
            R`[[Test-Path]] بترجّع [[True]] لو المسار موجود، و [[-not]] بتقلبها، فالشرط معناه «لو فولدر الوجهة مش موجود». الأقواس حوالين [[Test-Path $Dest]] لازمة عشان الأمر يتنفّذ الأول وبعدين [[-not]] تشتغل على ناتجه.`,
            R`بيعمل الفولدر: [[-ItemType Directory]] عشان يبقى فولدر مش ملف فاضي. و [[New-Item]] بيرجّع object للفولدر الجديد كان هيتطبع جدول على الشاشة، فبنبعته في الـ pipe لـ [[Out-Null]] اللي بيرميه.`,
            R`قفلة الـ [[if]].`,
            R`[[Get-Date -Format]] بيرجّع التاريخ كنص بالشكل اللي تحدده: [[yyyy]] السنة، [[MM]] الشهر (كابيتال؛ [[mm]] الصغيرة دي الدقايق)، [[HH]] الساعة بنظام 24. استخدمنا [[-]] و [[_]] بدل [[/]] و [[:]] لأنهم ممنوعين في أسامي الملفات في ويندوز.`,
            R`[[Join-Path]] بيلزق الفولدر واسم الملف بفاصل [[\]] واحد صح، حتى لو [[Dest]] آخره [[\]] أو لأ. و [[$stamp]] جوه النص اللي بين [[" "]] بيتبدّل بقيمته، فيطلع زي [[.\backups\backup_2026-10-02_20-45.zip]].`,
            R`بيضغط محتوى المصدر في ملف zip. [[\*]] في آخر المسار معناها «اللي جوه الفولدر» فالـ zip ميبقاش جواه فولدر src نفسه. خلي بالك: الـ wildcard بيسيب الملفات اللي عليها attribute [[Hidden]]، ولو شغّلت السكربت مرتين في نفس الدقيقة هيفشل لأن الملف موجود (محتاج [[-Force]] أو [[-Update]]).`,
            R`[[Write-Host]] بيكتب على الشاشة مباشرة بلون، و [[-ForegroundColor Green]] بيخلي النجاح باين. هو مش بيطلع في الـ pipeline، فلو حد عمل [[$r = .\backup.ps1]] الرسالة هتظهر بس [[$r]] هيفضل فاضي؛ لو عايز ترجّع المسار لحد يستخدمه اكتب [[$zip]] لوحده.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 في فولدر اسمه فيه مسافة ([[my lab]]) وجوه app ملف اسمه فيه مسافة: [[.\backup.ps1 -Source .\app -Dest .\bk]] طبع [[Saved .\bk\backup_2026-10-02_20-45.zip]] بالأخضر. والحل الكامل في الـ solCode: آخر 3 سطور بيمسحوا أي باك أب أقدم من [[KeepDays]] أيام. جربته بملف قديم آخر تعديل عليه من 10 أيام فطلع [[VERBOSE: Performing the operation "Remove File" on target "...\bk\backup_2020-01-01_00-00.zip".]]، والجديد فضل.

لو شغلته مرتين في نفس الدقيقة هيطلع [[The archive file ... already exists. Use the -Update parameter...]]، لأن الاسم بالدقيقة؛ ضيف ثواني للـ format ([[yyyy-MM-dd_HH-mm-ss]]) لو محتاج. ولو المصدر مش موجود: [[The path '.\nope\*' either does not exist or is not a valid file system path.]]

وفيه غلطة لقيتها وانا بجرّب: لو فولدر المصدر فاضي، [[Compress-Archive]] مبيعملش zip ومبيطلعش error (في 7 و 5.1)، والسكربت يطبع Saved كأن كله تمام. عشان كده الـ solCode فيه سطر بعد Compress-Archive بيتأكد إن الملف اتعمل، وإلا [[throw]]. واتأكد إن [[Where-Object]] قبل [[Remove-Item]] دايمًا، وجرب الأول بـ [[-WhatIf]] بدل [[-Verbose]].`,
          solCode: R`param(
    [string]$Source = ".\src",
    [string]$Dest = ".\backups",
    [int]$KeepDays = 7
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $Dest)) {
    New-Item -ItemType Directory -Path $Dest | Out-Null
}

$stamp = Get-Date -Format "yyyy-MM-dd_HH-mm"
$zip = Join-Path $Dest "backup_$stamp.zip"

Compress-Archive -Path "$Source\*" -DestinationPath $zip
if (-not (Test-Path $zip)) { throw "Nothing to back up in $Source" }
Write-Host "Saved $zip" -ForegroundColor Green

Get-ChildItem $Dest -Filter "backup_*.zip" |
    Where-Object LastWriteTime -lt (Get-Date).AddDays(-$KeepDays) |
    Remove-Item -Verbose`
        },
        {
          cmd: "verify-stack.ps1",
          title: "شغّل الـ stack واستنى لحد ما يبقى جاهز فعلًا",
          desc: R`سكربت قبل ما تبدأ شغل: يتأكد إن Docker Desktop شغال وإن البورتات فاضية، وبعدين [[docker compose up -d --build --wait]] بيستنى لحد ما الخدمات تبقى healthy بدل [[Start-Sleep]]، ولو فشل يطبع حالة الخدمات وآخر اللوجات.`,
          example: R`$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

docker info > $null
if ($LASTEXITCODE -ne 0) { throw "Docker Desktop is not running" }

foreach ($port in 3000, 8000, 5432) {
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        Write-Warning "Port $port is already in use"
    }
}

docker compose up -d --build --wait --wait-timeout 120
if ($LASTEXITCODE -ne 0) {
    docker compose ps
    docker compose logs --tail 50
    throw "Stack did not become healthy"
}
docker compose ps
Write-Host "Ready: http://localhost:8000" -ForegroundColor Green`,
          try: "حطه جنب docker-compose.yml في مشروع عندك، وشغّله مرة و Docker Desktop مقفول ومرة وهو شغال.",
          practice: [
            { lvl: 'سريع', t: R`شغّل [[docker info > $null; $LASTEXITCODE]] مرة و Docker Desktop مقفول، ومرة وهو شغال.`, done: R`وهو مقفول بيطبع error ورقم غير الصفر، ووهو شغال بيطبع ٠ بس. والرقم ده بالظبط هو اللي أول [[throw]] في السكربت بيبني عليه.`, sol: R`~~~powershell
docker info > $null
$LASTEXITCODE
~~~

~~~text الناتج و Docker Desktop مقفول (7.7 و 5.1)
ERROR: request returned 500 Internal Server Error for API route and version http://%2F%2F.%2Fpipe%2FdockerDesktopLinuxEngine/v1.55/info, check if the server supports the requested API version
1
~~~

**قراءة الناتج:** [[> $null]] بيرمي الناتج العادي بس (stdout)، والـ error بييجي على stderr فبيظهر. الرسالة على جهاز التجربة كانت «500» من الـ pipe بتاع Docker Desktop مش «connection refused»، لأن البرنامج كان نصه شغال (الخدمة موجودة والـ engine مش جاهز). الشكل بيختلف حسب حالة Docker Desktop، بس الكود في الحالتين مش صفر، وده اللي السكربت بيعتمد عليه مش النص.

**وهو شغال (من التوثيق: مافتحناش Docker Desktop عشان ميفتحش نافذة):** مفيش أي سطر، و [[$LASTEXITCODE]] بـ [[0]].

**ليه السكربت بيبص على الكود مش على الـ error:** [[docker]] برنامج خارجي، و [[$ErrorActionPreference = "Stop"]] مبيأثرش على البرامج الخارجية (في 7.4+ فيه [[$PSNativeCommandUseErrorActionPreference]] بس مش شغال افتراضيًا)، فالسكربت كان هيكمّل لو ماعملش [[if ($LASTEXITCODE -ne 0) { throw ... }]].

**الغلطة الشائعة:** تفحص النص بدل الكود (مثلًا [[-match 'connection refused']]): الرسالة بتتغيّر حسب حالة Docker Desktop ونسخته (على جهاز التجربة كانت 500 من الـ pipe)، فالشرط هيفوّت حالات. [[$LASTEXITCODE]] هو الثابت.` },
            { lvl: 'تطبيق', t: R`حوّل البورتات لـ parameter [[-Ports]]، وخلي البورت المشغول يوقف السكربت بـ [[throw]] إلا لو بعت [[-Force]]. اشغل بورت بنفسك من نافذة تانية: [[$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 3000); $l.Start()]].`, done: R`والبورت مشغول السكربت بيقف برسالة فيها [[3000]] قبل ما يشغّل [[docker compose]]، ومع [[-Force]] بيكمّل بتحذير بس. وبعد [[$l.Stop()]] بيعدّي من غير ولا تحذير.`, sol: R`~~~powershell
# verify-stack.ps1 (الجزء الجديد)
param([int[]]$Ports = @(3000, 8000, 5432), [switch]$Force)
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
docker info > $null 2>&1
if ($LASTEXITCODE -ne 0) { throw "Docker Desktop is not running" }
foreach ($port in $Ports) {
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        if ($Force) { Write-Warning "Port $port is already in use (continuing because of -Force)" }
        else { throw "Port $port is already in use (use -Force to continue anyway)" }
    }
}
docker compose up -d --build --wait --wait-timeout 120
# ... باقي السكربت زي الدرس
~~~

~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 3000); $l.Start()
.\verify-stack.ps1 -Ports 3000
.\verify-stack.ps1 -Ports 3000 -Force
$l.Stop()
.\verify-stack.ps1 -Ports 3000
~~~

~~~text الناتج (7.7 و 5.1؛ docker كان function بديلة بترجّع 0 عشان ميقومش stack حقيقي)
Exception: Port 3000 is already in use (use -Force to continue anyway)
WARNING: Port 3000 is already in use (continuing because of -Force)
[+] Running 3/3 (fake)
Ready: http://localhost:8000
[+] Running 3/3 (fake)
Ready: http://localhost:8000
~~~

**ليه بيشتغل:** [[$Ports]] نوعه لستة أرقام، فبيقبل رقم واحد أو كذا رقم بفاصلة ([[-Ports 3000, 8000]]). [[TcpListener]] على [[Loopback]] (127.0.0.1) بيخلي البورت 3000 «Listen» من غير ما يفتحه للشبكة، و [[Get-NetTCPConnection -State Listen]] شافه، فالسكربت وقف بـ [[throw]] قبل ما يوصل لـ [[docker compose]]. مع [[-Force]] نفس الحالة بقت [[Write-Warning]] بس والسكربت كمّل. وبعد [[$l.Stop()]] البورت فضي فعدّى من غير تحذير.

**البديل بتاع docker:** في التجربة [[docker]] كان function في نفس الجلسة (الـ function بتغلب البرنامج اللي بنفس الاسم، واتأكدنا بـ [[(Get-Command docker).CommandType]] = [[Function]])، بتضبط [[$global:LASTEXITCODE = 0]] وتطبع سطر. كده اتجرب منطق البورتات من غير ما يقوم stack حقيقي. [[docker compose up]] نفسه من التوثيق.

**الغلطة الشائعة:** تفحص البورت بعد [[docker compose up]]: ساعتها البورت هيبقى مشغول بالـ stack بتاعك انت، والسكربت هيقول «مشغول» على طول.` },
            { lvl: 'تحدي', t: R`سجّل كل تشغيلة في [[stack.log]]: الوقت، ونجحت ولا لأ، وعدد الثواني اللي [[docker compose up --wait]] خدها ([[Measure-Command]] أو [[Stopwatch]]). اللوج لازم يتكتب حتى لو السكربت وقع، فحطه في [[finally]].`, done: R`بعد تشغيلة ناجحة وتشغيلة و Docker مقفول، [[Get-Content stack.log]] فيه سطرين: [[OK]] جنبه عدد ثواني، و [[FAIL]] جنبه رسالة الخطأ. والتشغيلة الفاشلة لسه بتخرج بكود غير صفر.`, sol: R`~~~powershell
param([int[]]$Ports = @(3000, 8000, 5432), [switch]$Force, [string]$Log = (Join-Path $PSScriptRoot 'stack.log'))
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$result = 'FAIL'; $detail = ''
$sw = [System.Diagnostics.Stopwatch]::new()
try {
    docker info > $null 2>&1
    if ($LASTEXITCODE -ne 0) { throw "Docker Desktop is not running" }
    foreach ($port in $Ports) {
        if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
            if ($Force) { Write-Warning "Port $port is already in use (continuing because of -Force)" }
            else { throw "Port $port is already in use (use -Force to continue anyway)" }
        }
    }
    $sw.Start()
    docker compose up -d --build --wait --wait-timeout 120
    $sw.Stop()
    if ($LASTEXITCODE -ne 0) { throw "Stack did not become healthy" }
    $result = 'OK'; $detail = '{0:N1}s' -f $sw.Elapsed.TotalSeconds
    Write-Host "Ready: http://localhost:8000" -ForegroundColor Green
} catch {
    $detail = $_.Exception.Message
    throw
} finally {
    '{0:yyyy-MM-dd HH:mm:ss}  {1,-4}  {2}' -f (Get-Date), $result, $detail | Add-Content $Log
}
~~~

~~~text stack.log بعد ٤ تشغيلات (7.7 و 5.1؛ docker بديل: «شغال» بياخد 1.5 ثانية، و«مقفول» بيرجّع 1)
2026-12-23 14:10:02  FAIL  Port 3000 is already in use (use -Force to continue anyway)
2026-12-23 14:10:04  OK    1.5s
2026-12-23 14:10:05  OK    1.5s
2026-12-23 14:10:06  FAIL  Docker Desktop is not running
~~~

~~~powershell
pwsh -NoProfile -File .\verify-stack.ps1 -Ports 3000; "exit $LASTEXITCODE"   # docker الحقيقي، مقفول
~~~

~~~text الناتج
exit 1
~~~

**ليه بيشتغل:** [[finally]] بيتنفذ في كل الحالات: نجاح، أو [[throw]] من فحص docker، أو من البورت. [[$result]] بيبدأ [[FAIL]] ومبيتغيّرش لـ [[OK]] غير في آخر سطر في الـ [[try]]، فأي وقفة قبله بتتسجّل فشل. الـ [[catch]] بيحفظ الرسالة في [[$detail]] وبعدين [[throw]] من غير حاجة بيرمي نفس الـ error تاني، فالسكربت لسه بيقع وكوده ١ (اتقاس من عملية منفصلة بـ docker الحقيقي المقفول). [[Stopwatch]] بيقيس [[docker compose up]] بس، مش فحص البورتات.

**الغلطة الشائعة:** تكتب اللوج جوه الـ [[catch]] بس: التشغيلة الناجحة مش هتتسجّل. أو تنسى [[throw]] في الـ catch: السكربت هيخرج بـ ٠ وهو فاشل.` },
          ],
          flag: "script",
          deep: {
            why: "كل يوم نفس الخطوات: تفتكر تشغّل Docker Desktop، تكتشف إن بورت 5432 ماسكه Postgres متسطب على الجهاز، تعمل up وتستنى وتعمل refresh لحد ما الـ API يرد. سكربت واحد بيعمل الفحوصات دي ويقولك جاهز إمتى بالظبط.",
            how: R`[[docker info]] بيكلّم الـ Docker daemon، فلو Docker Desktop مقفول بيفشل. [[> $null]] يرمي الناتج العادي بس، والفحص على [[$LASTEXITCODE]] لأن docker برنامج خارجي. ومش [[*> $null]]، لأن في 5.1 مع Stop أي سطر stderr متوجّه بيوقف السكربت بـ NativeCommandError قبل رسالتك الواضحة.

[[Get-NetTCPConnection -State Listen]] بيجيب البورتات اللي فيه برنامج سامع عليها فعلًا. من غير [[-State Listen]] هتلاقي اتصالات قديمة (TIME_WAIT) على نفس الرقم وتاخد تحذير كاذب.

[[--wait]] بيخلي compose بعد ما يشغّل الخدمات يستنى لحد ما كلها تبقى running، واللي ليها [[healthcheck]] تبقى healthy. و [[--wait-timeout 120]] حد أقصى دقيقتين. لو خدمة وقعت أو فضلت unhealthy، compose يرجع exit code مش صفر. فبدل ما تخمّن بـ [[Start-Sleep 10]]، السكربت بيكمّل في اللحظة اللي الـ stack بقى جاهز فيها.

ولو فشل، [[docker compose ps]] يوريك أنهي خدمة فيها المشكلة، و [[logs --tail 50]] آخر ٥٠ سطر من كل خدمة، فتعرف السبب من غير ما تدوّر.`,
            when: "أول ما تفتح الجهاز تبدأ شغل على مشروع Docker، أو قبل ما تشغّل تيستات محتاجة الـ stack. و [[--wait]] نفسها مفيدة في أي سكربت ديبلوي أو CI.",
            mistakes: R`في مشروع حقيقي السكربت الأصلي كان بيستخدم [[docker-compose]] القديم و [[Start-Sleep 10]] بدل [[--wait]]، وبيدوّر على فولدر dist مع إن الـ Dockerfile بيبنيه بنفسه، وكان بيستخدم [[Get-NetTCPConnection]] من غير [[-State Listen]] فيطلع تحذيرات كاذبة. و [[--wait]] من غير [[healthcheck]] في الخدمات بيستنى إنها تبقى running بس، مش إنها جاهزة ترد، فحط healthcheck للـ API وقاعدة البيانات. والإيموجي أو العربي في [[Write-Host]] بيطلع رموز غريبة في PowerShell 5.1 لو ملف الـ ps1 مش محفوظ «UTF-8 with BOM» (عكس ملفات bat اللي لازم تبقى من غير BOM).`
          },
          teach: R`## الفكرة

السكربت بيعمل ٣ فحوصات بالترتيب: Docker شغال؟ البورتات اللي الـ stack محتاجها فاضية؟ وبعدين يشغّل الـ stack ويستنى لحد ما يبقى healthy فعلًا. لو أي خطوة فشلت يقف برسالة واضحة.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١ مع Docker Desktop (Compose v5.3.0)، بـ [[docker-compose.yml]] تجربة فيه خدمة واحدة اسمها [[cache]] (صورة [[redis:7-alpine]] على بورت 8000، وليها healthcheck بـ [[redis-cli ping]]). والسكربت اتشغّل بـ [[pwsh -File .\verify-stack.ps1]].

---

## الجزء ١: التجهيز

### [[$ErrorActionPreference = "Stop"]]

أي error من cmdlet (أمر PowerShell زي [[Set-Location]]) يوقف السكربت. لكن خلي بالك: ده **مش** بيأثر على برامج خارجية زي [[docker]]. عشان كده هنفحص [[docker]] بنفسنا تحت.

### [[Set-Location $PSScriptRoot]]

[[$PSScriptRoot]] متغير جاهز فيه **الفولدر اللي ملف السكربت نفسه موجود فيه**، مش الفولدر اللي انت واقف فيه. و [[Set-Location]] (زي [[cd]]) بيدخله. ليه؟ لأن [[docker compose]] بيدوّر على [[docker-compose.yml]] في الفولدر الحالي، فكده السكربت يشتغل صح حتى لو شغلته من أي مكان:

~~~powershell
pwsh -File D:\shop\verify-stack.ps1     # من أي فولدر، هيشتغل جوه D:\shop
~~~

---

## الجزء ٢: Docker شغال؟

~~~powershell
docker info > $null
if ($LASTEXITCODE -ne 0) { throw "Docker Desktop is not running" }
~~~

### [[docker info > $null]]

[[docker info]] بيسأل الـ Docker daemon (البرنامج اللي شغال في الخلفية مع Docker Desktop) عن حالته. لو الـ daemon مش شغال، مفيش حد يرد فيفشل.

و [[> $null]]: [[>]] يعني «ابعت الناتج لـ»، و [[$null]] يعني «ولا حاجة». فالصفحة الطويلة اللي [[docker info]] بيطبعها بتترمي. لكن [[>]] بيرمي الناتج العادي (stdout) بس، فرسالة الـ error (stderr) بتفضل تظهر، وده كويس: بتقولك السبب.

### [[$LASTEXITCODE]]

كل برنامج خارجي لما يخلص بيرجع رقم اسمه **exit code**: [[0]] يعني نجح، وأي رقم تاني يعني فشل. و [[$LASTEXITCODE]] فيه رقم آخر برنامج خارجي اشتغل.

~~~text الناتج و Docker شغال
code: 0
~~~

### [[if ($LASTEXITCODE -ne 0) { throw "..." }]]

[[-ne]] يعني not equal (مش بيساوي). فلو الرقم مش صفر، [[throw]] يرمي error برسالتك ويوقف السكربت.

مقدرتش أقفل Docker Desktop على الجهاز ده، فجربت حالة «مفيش daemon» بإني وجّهت docker لعنوان مش موجود ([[$env:DOCKER_HOST = "npipe:////./pipe/ps16_nope"]]):

~~~text الناتج في PowerShell 7.6
failed to connect to the docker API at npipe:////./pipe/ps16_nope; check if the path is correct and if the daemon is running: open //./pipe/ps16_nope: The system cannot find the file specified.
Exception: ...\verify-stack.ps1:5
     | Docker Desktop is not running
~~~

السطر الأول من docker نفسه (stderr)، والتاني رسالتك. ولما Docker Desktop مقفول بجد الرسالة بتبقى عن [[dockerDesktopLinuxEngine]] بدل [[ps16_nope]]، والسكربت بيتصرف بنفس الطريقة.

---

## الجزء ٣: البورتات

~~~powershell
foreach ($port in 3000, 8000, 5432) {
    if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
        Write-Warning "Port $port is already in use"
    }
}
~~~

### [[foreach ($port in 3000, 8000, 5432)]]

[[3000, 8000, 5432]] لستة أرقام (الفاصلة بتعمل array). واللوب بيحط كل رقم في [[$port]] بالدور. الأرقام دي البورتات المعتادة للـ frontend والـ API و PostgreSQL، غيّرها لبورتات مشروعك.

### [[Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue]]

| الحتة | معناها |
|---|---|
| [[Get-NetTCPConnection]] | هات اتصالات TCP على الجهاز |
| [[-LocalPort $port]] | على البورت ده بس |
| [[-State Listen]] | اللي فيه برنامج **سامع** ومستني اتصالات، مش اتصالات قديمة |
| [[-ErrorAction SilentlyContinue]] | لو مفيش ولا واحد، الأمر بيطلع error؛ ده بيسكّته |

على الجهاز ده بورت 5432 كان عليه PostgreSQL متسطب:

~~~text Get-NetTCPConnection -LocalPort 5432 -State Listen
LocalAddress LocalPort  State
------------ ---------  -----
::1               5432 Listen
::                5432 Listen
~~~

### ليه الأمر نفسه جوه [[if]]؟

[[if]] في PowerShell بيعتبر أي حاجة رجعت «صح»، وأي حاجة فاضية «غلط». فلو الأمر رجّع صفوف زي اللي فوق يبقى البورت مشغول، ولو رجّع ولا حاجة يبقى فاضي.

### [[Write-Warning]]

بيطبع رسالة صفرا قدامها [[WARNING:]]. تحذير بس، مش وقف، لأن ساعات البورت مشغول بالـ stack نفسه من تشغيلة قبل كده.

~~~text الناتج
WARNING: Port 5432 is already in use
~~~

---

## الجزء ٤: شغّل واستنى

### [[docker compose up -d --build --wait --wait-timeout 120]]

| الحتة | معناها |
|---|---|
| [[docker compose up]] | شغّل كل الخدمات اللي في [[docker-compose.yml]] |
| [[-d]] | detached: في الخلفية، والترمنال يرجعلك |
| [[--build]] | ابني الصور من الـ Dockerfile الأول لو فيه تعديل |
| [[--wait]] | متخلصش غير لما كل خدمة تبقى running، واللي ليها healthcheck تبقى healthy |
| [[--wait-timeout 120]] | بحد أقصى ١٢٠ ثانية |

الـ **healthcheck** أمر بتكتبه في [[docker-compose.yml]] وDocker بيشغّله جوه الـ container كل شوية: لو نجح الخدمة [[healthy]]، ولو فشل كذا مرة ورا بعض تبقى [[unhealthy]]. ده الناتج على الـ stack التجربة:

~~~text الناتج
 Container ps16ok-cache-1 Started
 Container ps16ok-cache-1 Waiting
 Container ps16ok-cache-1 Healthy
~~~

السطر ده خلص بعد حوالي ٤ ثواني، أول ما الـ healthcheck نجح. ده الفرق عن [[Start-Sleep 10]]: مش بتستنى وقت ثابت بالتخمين.

### لو فشل

~~~powershell
if ($LASTEXITCODE -ne 0) {
    docker compose ps
    docker compose logs --tail 50
    throw "Stack did not become healthy"
}
~~~

- [[docker compose ps]]: جدول بكل خدمة وحالتها.
- [[docker compose logs --tail 50]]: آخر ٥٠ سطر من لوج كل خدمة.
- [[throw]]: وقّف.

جربته بـ stack تاني الـ healthcheck بتاعه [[false]] (بيفشل دايمًا):

~~~text الناتج (مختصر)
container ps16bad-cache-1 is unhealthy
NAME              IMAGE            ...   STATUS                     PORTS
ps16bad-cache-1   redis:7-alpine   ...   Up 5 seconds (unhealthy)   0.0.0.0:8001->6379/tcp
cache-1  | 1:M 06 Oct 2026 07:06:32.456 * Ready to accept connections tcp
Exception: ...\verify-stack.ps1:17
     | Stack did not become healthy
~~~

لاحظ إنه وقف بعد ٦ ثواني مش ١٢٠: أول ما الخدمة بقت unhealthy، compose رجّع exit code مش صفر على طول.

---

## الجزء ٥: الآخر

[[docker compose ps]] تاني عشان تشوف الحالة النهائية، و [[Write-Host ... -ForegroundColor Green]] رسالة بالأخضر:

~~~text الناتج
NAME             IMAGE            ...   STATUS                   PORTS
ps16ok-cache-1   redis:7-alpine   ...   Up 3 seconds (healthy)   0.0.0.0:8000->6379/tcp, [::]:8000->6379/tcp
Ready: http://localhost:8000
~~~

ولو شغلته والـ stack شغال أصلًا (جربتها في 5.1): هيحذّرك إن 8000 مشغول (ده الـ stack نفسه)، و compose يقول [[Running]] بدل [[Started]]، ويوصل لـ Ready عادي.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[Set-Location $PSScriptRoot]] | اشتغل جنب [[docker-compose.yml]] من أي مكان |
| ٢ | [[docker info > $null]] + [[$LASTEXITCODE]] | Docker شغال؟ برنامج خارجي، فافحص الـ exit code بنفسك |
| ٣ | [[Get-NetTCPConnection -State Listen]] | حذّر لو بورت مشغول |
| ٤ | [[up -d --build --wait]] | شغّل واستنى healthy بدل Start-Sleep |
| ٥ | [[ps]] + [[logs --tail 50]] + [[throw]] | لو فشل: مين وليه |
| ٦ | [[Ready]] | جاهز فعلًا |

افتكر: [[$ErrorActionPreference = "Stop"]] مش بيوقف على فشل [[docker]] أو أي برنامج خارجي، والفحص على [[$LASTEXITCODE]] هو اللي بيعمل كده. و [[--wait]] قوته من الـ healthcheck، من غيره بيستنى running بس.`,
          lines: [
            R`بيخلي أي error من cmdlet (زي [[Set-Location]] لو الفولدر مش موجود) يوقف السكربت. بس خلي بالك: ده مش بيأثر على البرامج الخارجية زي [[docker]]؛ فشلها مش بيرمي error، وعشان كده بنفحص [[$LASTEXITCODE]] بإيدينا تحت.`,
            R`[[$PSScriptRoot]] فيه فولدر ملف السكربت نفسه، فبننقل له عشان [[docker compose]] يلاقي [[docker-compose.yml]] اللي جنبه مهما كنت واقف فين وانت بتشغّله. لو نسخت السطر ده في الترمنال مباشرة (مش من ملف .ps1) [[$PSScriptRoot]] بيبقى فاضي.`,
            R`[[docker info]] بيكلّم الـ Docker daemon، ولو Docker Desktop مقفول بيفشل. [[> $null]] بترمي الكلام الطويل اللي بيطبعه لأننا محتاجين النتيجة بس مش التفاصيل؛ رسالة الخطأ نفسها بتطلع على stderr فممكن تفضل ظاهرة.`,
            R`كل برنامج خارجي لما يخلص بيسيب رقم في [[$LASTEXITCODE]]: صفر يعني نجح وأي رقم تاني يعني فشل. لو مش صفر، [[throw]] بيوقف السكربت برسالة مفهومة بدل ما الخطوات اللي بعده تفشل بأخطاء غريبة عن connection.`,
            R`[[foreach]] بيلف على array من 3 أرقام مكتوبة بفواصل، وفي كل لفة [[$port]] بيبقى رقم منهم: البورتات اللي الـ stack هيحتاجها (الفرونت والـ API وPostgres).`,
            R`[[Get-NetTCPConnection]] (موجود في ويندوز بس) بيدوّر على برنامج فاتح البورت ده ومستني اتصالات ([[-State Listen]]). لو ملقاش حاجة بيرمي error «No matching MSFT_NetTCPConnection objects»، فـ [[-ErrorAction SilentlyContinue]] بتسكّته ويرجّع ولا حاجة، والـ [[if]] بتعتبر «ولا حاجة» [[False]] و«لقيت اتصال» [[True]].`,
            R`[[Write-Warning]] بيطبع بالأصفر وبيكمّل، مش بيوقف. ده تحذير بدري: لو بورت محجوز، [[docker compose up]] هيفشل بعدين برسالة زي «port is already allocated»، فإنت عارف السبب قبلها.`,
            R`قفلة الـ [[if]].`,
            R`قفلة الـ [[foreach]].`,
            R`[[--build]] يبني الـ images من جديد عشان تعديلاتك تدخل، [[-d]] يشغّل في الخلفية ويرجّعلك الترمنال، و [[--wait]] يستنى لحد ما كل الخدمات تبقى running أو healthy (لو ليها healthcheck)، و [[--wait-timeout 120]] يحط حد أقصى 120 ثانية بدل ما يستنى للأبد.`,
            R`تاني فحص لـ [[$LASTEXITCODE]]، المرة دي لـ [[docker compose up]]: لو خدمة وقعت أو الـ healthcheck مخلصش في الوقت، الرقم مش صفر وندخل نجمع معلومات قبل ما نوقف.`,
            R`[[docker compose ps]] بيعرض كل container وحالته ([[running]] أو [[exited]] أو [[unhealthy]])، فتعرف مين بالظبط اللي وقع.`,
            R`[[--tail 50]] بيجيب آخر 50 سطر بس من لوج كل خدمة، لأن الـ error الحقيقي عادة في الآخر، ومن غيره هيطبع اللوج كله من الأول ويغرّق الشاشة.`,
            R`[[throw]] بيوقف السكربت بـ error، فأي حاجة بتنادي السكربت ده (CI أو سكربت تاني) تعرف إنه فشل، بدل ما يكمّل ويطبع «Ready» بالغلط.`,
            R`قفلة الـ [[if]] بتاع الفشل.`,
            R`لو وصلنا هنا يبقى كل حاجة نجحت؛ بنعرض جدول الخدمات مرة أخيرة كتأكيد إن كله [[running]] والبورتات اللي اتربطت.`,
            R`رسالة النهاية بالأخضر فيها اللينك اللي تفتحه في المتصفح. هي مجرد طباعة على الشاشة ([[Write-Host]])، مش فحص إن الـ API بيرد فعلًا؛ ده دور الـ healthcheck و [[--wait]].`
          ],
          sol: R`و Docker Desktop مقفول: [[docker info]] بيطبع error زي [[failed to connect to the docker API at npipe:////./pipe/dockerDesktopLinuxEngine; ... The system cannot find the file specified.]] (النسخ الأقدم من docker بتبدأها بـ [[error during connect]])، وبعدها السكربت يرمي [[Docker Desktop is not running]] بالأحمر ويقف، من غير ما يحاول يعمل build.

وهو شغال: لو فيه بورت مستخدم هتشوف [[WARNING: Port 5432 is already in use]]. وبعدين الـ build، وسطور زي [[Container app-db-1 Healthy]]، وفي الآخر جدول [[docker compose ps]] و [[Ready: http://localhost:8000]] بالأخضر. لو خدمة مفيهاش healthcheck، [[--wait]] بيستنى إنها تبقى running بس. ولو خدمة وقعت أو فضلت unhealthy 120 ثانية، هتشوف حالة الخدمات وآخر 50 سطر لوج وبعدين [[Stack did not become healthy]].

جربته في PowerShell 7.6 و 5.1 مع Docker Desktop و Compose v5.3.0، بـ stack فيه خدمة redis ليها healthcheck: طبع [[WARNING: Port 5432 is already in use]] (كان فيه PostgreSQL على الجهاز)، وبعدين [[Container ps16ok-cache-1 Healthy]] بعد حوالي ٤ ثواني، والجدول، و [[Ready: http://localhost:8000]]. وبـ healthcheck بيفشل دايمًا: [[container ps16bad-cache-1 is unhealthy]] بعد ٦ ثواني، والجدول فيه [[(unhealthy)]]، واللوجات، و [[Stack did not become healthy]]، و exit code [[1]]. حالة «Docker مقفول» جربتها بإني وجّهت [[DOCKER_HOST]] لـ pipe مش موجود (مقفلتش Docker Desktop نفسه)، فطلع [[failed to connect to the docker API at npipe:...]] وبعدها [[Docker Desktop is not running]].`
        },
        {
          cmd: "rename-photos.ps1",
          title: "غيّر أسامي صور كتير بترقيم وبالترتيب",
          desc: R`سكربت بياخد كل الصور في فولدر، ويرتبهم بتاريخ آخر تعديل، ويسميهم [[trip_001.jpg]] و [[trip_002.jpg]] وهكذا. بيجمع دروس كتير: [[[CmdletBinding(SupportsShouldProcess)]]] عشان [[-WhatIf]] يشتغل، و [[param()]] للفولدر والبادئة، و [[-in]] لفلترة الامتدادات (من غير ما يفرّق بين JPG و jpg)، و [[-f]] لبناء الاسم.

الاسم الجديد بيتبني بـ [["{0}_{1:D3}{2}" -f $Prefix, $i, $p.Extension.ToLower()]]: [[{0}]] البادئة، و [[{1:D3}]] الرقم ٣ خانات بأصفار (001)، و [[{2}]] الامتداد بحروف صغيرة. والـ [[if ($p.Name -ne $newName)]] بيعدّي الملف لو اسمه صح أصلًا، عشان لو شغلته مرتين ميطلعش error. و [[$i++]] يزوّد العدّاد بعد كل ملف.

الاستخدام الآمن: [[.\rename-photos.ps1 -Path D:\Photos\Dahab -Prefix dahab -WhatIf]] الأول، تقرا الأسامي اللي هتطلع، وبعدين من غير [[-WhatIf]]. الترتيب بـ LastWriteTime مش تاريخ التصوير الحقيقي (ده جوه بيانات الصورة EXIF)، بس غالبًا قريب منه للصور اللي اتنقلت من الموبايل.`,
          example: R`[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Path = ".",
    [string]$Prefix = "trip"
)

$photos = Get-ChildItem $Path -File |
    Where-Object Extension -in ".jpg", ".jpeg", ".png" |
    Sort-Object LastWriteTime

$i = 1
foreach ($p in $photos) {
    $newName = "{0}_{1:D3}{2}" -f $Prefix, $i, $p.Extension.ToLower()
    if ($p.Name -ne $newName) {
        Rename-Item -LiteralPath $p.FullName -NewName $newName
    }
    $i++
}
Write-Host "Renamed $($photos.Count) files"`,
          try: R`اعمل فولدر فيه ٣ صور (أو ملفات فاضية بامتداد .jpg و .JPG و .png) وملف txt، وشغّله بـ [[-WhatIf]] وبعدين من غيرها. وبعدين شغّله تاني بـ [[-Prefix beach]].`,
          practice: [
            { lvl: 'سريع', t: R`شغّله بـ [[-WhatIf]] على فولدر فيه ٣ صور وملف [[notes.txt]].`, done: R`بيطلع ٣ سطور [[What if: Performing the operation "Rename File"]] بالظبط (الـ txt مش منهم)، و [[Get-ChildItem -Name]] بعدها بيطبع نفس الأسامي القديمة.`, sol: R`~~~powershell
# الفولدر: IMG_2201.jpg و IMG_2190.JPG و shot.png و notes.txt
.\rename-photos.ps1 -WhatIf
Get-ChildItem -Name
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Rename File" on target "Item: C:\Users\student\photos\IMG_2201.jpg Destination: C:\Users\student\photos\trip_001.jpg".
What if: Performing the operation "Rename File" on target "Item: C:\Users\student\photos\IMG_2190.JPG Destination: C:\Users\student\photos\trip_002.jpg".
What if: Performing the operation "Rename File" on target "Item: C:\Users\student\photos\shot.png Destination: C:\Users\student\photos\trip_003.png".
Renamed 3 files
IMG_2190.JPG
IMG_2201.jpg
notes.txt
shot.png
~~~

**ليه بيشتغل:** [[[CmdletBinding(SupportsShouldProcess)]]] في أول السكربت بيدّيه [[-WhatIf]]، ولما تبعته كل [[Rename-Item]] جواه بيورث الـ WhatIf وبيطبع سطر بدل ما يسمّي. [[Where-Object Extension -in ".jpg", ".jpeg", ".png"]] ساب [[notes.txt]] برّه، و [[-in]] مبيفرقش بين الحروف فـ [[.JPG]] اتحسب. لاحظ إن [[IMG_2201]] بقى [[trip_001]] مع إن رقمه أكبر: الترتيب بـ [[LastWriteTime]] (تاريخ الصورة) مش بالاسم. و [[.ToLower()]] على الامتداد خلّى [[.JPG]] يبقى [[.jpg]].

**الغلطة الشائعة:** تصدّق سطر [[Renamed 3 files]] في الآخر: هو بيطبع العدد اللي «كان هيتسمّى»، لأن [[Write-Host]] مالوش دعوة بالـ WhatIf. الأسامي بعدها زي ما هي.` },
            { lvl: 'تطبيق', t: R`ضيف parameter [[-Start]] (افتراضي ١) عشان تكمّل ترقيم ألبوم قديم وقف عند ٤٠.`, done: R`[[-Start 41]] على ٣ صور بيسمّيهم [[trip_041]] و [[trip_042]] و [[trip_043]] بترتيب التاريخ، ومن غير [[-Start]] الترقيم بيبدأ من [[001]] زي الأول.`, sol: R`~~~powershell
# السطور اللي اتغيّرت في rename-photos.ps1
param(
    [string]$Path = ".",
    [string]$Prefix = "trip",
    [int]$Start = 1
)
# ...
$i = $Start
~~~

~~~powershell
.\rename-photos.ps1 -Start 41
Get-ChildItem -File | Where-Object Extension -ne '.ps1' | Sort-Object LastWriteTime | ForEach-Object Name
~~~

~~~text الناتج (7.7 و 5.1)
Renamed 3 files
trip_041.jpg
trip_042.jpg
trip_043.png
notes.txt
~~~

**ليه بيشتغل:** العدّاد [[$i]] كان بيبدأ من ١ ثابت، ودلوقتي بيبدأ من [[$Start]] اللي قيمته الافتراضية ١، فمن غير [[-Start]] السلوك زي الأول بالظبط (اتجرب على فولدر تاني وطلع [[trip_001.jpg, trip_002.jpg]]). [[{1:D3}]] بيكتب الرقم ٣ خانات بأصفار على الشمال، فـ ٤١ بقى [[041]]. و [[notes.txt]] في الآخر لأنه أحدث ملف ومش صورة، فاتساب زي ما هو.

**الغلطة الشائعة:** تحط [[$Start]] من غير نوع [[[int]]]: من [[pwsh -File]] القيمة بتوصل نص [["41"]]، و [[$i++]] على نص بيطلع [[The '++' operator works only on numbers. The operand is a 'System.String'.]]، ولو عدّى [[{1:D3}]] على نص مبيعملش أصفار ([["41"]] بيفضل [[41]] مش [[041]]). الاتنين اتجربوا في 7.7 و 5.1.` },
            { lvl: 'تحدي', t: R`شغّله على فولدر اتسمّى قبل كده، وضيف صورة جديدة تاريخها أقدم من الكل. السكربت هيحاول يسمّيها [[trip_001]] والاسم ده موجود. صلّحه: سمّي الكل أسامي مؤقتة الأول (مثلًا [[~tmp_001]]) وبعدين الأسامي النهائية.`, done: R`قبل التصليح بيطلع [[Cannot create a file when that file already exists]]. بعده نفس الفولدر بيتسمّى من غير ولا error، والصورة الجديدة بقت [[trip_001]] والباقي اتزحزحوا رقم، وعدد الملفات زي ما هو، ومفيش ملف اسمه بيبدأ بـ [[~tmp]] فاضل.`, sol: R`~~~powershell
# rename-photos.ps1 بعد التصليح
[CmdletBinding(SupportsShouldProcess)]
param([string]$Path = ".", [string]$Prefix = "trip", [int]$Start = 1)
$photos = @(Get-ChildItem $Path -File | Where-Object Extension -in ".jpg", ".jpeg", ".png" | Sort-Object LastWriteTime)
# 1) كله لاسم مؤقت عمره ما يتصادم مع الأسامي النهائية
$temp = foreach ($p in $photos) {
    $t = Join-Path $p.DirectoryName ("~tmp_{0}{1}" -f [guid]::NewGuid().ToString('N'), $p.Extension.ToLower())
    if ($PSCmdlet.ShouldProcess($p.Name, 'Rename (temp)')) { Rename-Item -LiteralPath $p.FullName -NewName (Split-Path $t -Leaf) }
    $t
}
if ($WhatIfPreference) { Write-Host "Would rename $($photos.Count) files"; return }
# 2) من المؤقت للنهائي بنفس الترتيب
$i = $Start
foreach ($t in $temp) {
    $newName = "{0}_{1:D3}{2}" -f $Prefix, $i, [IO.Path]::GetExtension($t)
    Rename-Item -LiteralPath $t -NewName $newName
    $i++
}
Write-Host "Renamed $($photos.Count) files"
~~~

~~~text قبل التصليح (الفولدر فيه trip_001 لـ trip_003 وصورة جديدة new.jpg أقدم منهم)
Cannot create a file when that file already exists.
Cannot create a file when that file already exists.
الأسامي بعدها: new.jpg, trip_001.jpg, trip_002.jpg, trip_003.jpg
~~~

~~~text بعد التصليح (7.7 و 5.1)
Renamed 4 files
الأسامي بالترتيب: trip_001.jpg, trip_002.jpg, trip_003.jpg, trip_004.jpg
أقدم صورة (new.jpg) بقت trip_001: True
ملفات ~tmp فاضلة: 0، وعدد الملفات: 4
~~~

**ليه كان بيقع:** السكربت القديم بيسمّي واحد واحد بالترتيب: [[new.jpg]] عايز يبقى [[trip_001]] والاسم ده لسه بتاع صورة تانية، فـ [[Rename-Item]] رفض. وبعدها [[trip_001]] عايز يبقى [[trip_002]] وده كمان موجود. أول وتاني رفض طلعوا، والتالت ([[trip_002]] → [[trip_003]]) كمان كان هيتصادم بس الرسالة اتكررت. النتيجة: نص الفولدر اتسمّى ونصه لأ.

**ليه التصليح بيشتغل:** الخطوة الأولى بتشيل كل الأسامي النهائية من الطريق ([[~tmp_]] ومعاه GUID، فمستحيل يتصادم مع حاجة)، والتانية بتدّي الأسامي النهائية لفولدر مفيهوش ولا [[trip_]]. اللستة [[$temp]] محفوظة بنفس ترتيب التاريخ، فالترقيم صح. ومع [[-WhatIf]] السكربت بيقف بعد الخطوة الأولى لأن الملفات المؤقتة مش موجودة أصلًا.

**الغلطة الشائعة:** تحل التصادم بإنك تتخطى الاسم الموجود ([[if (Test-Path) { continue }]]): كده الصورة الجديدة مش هتتسمّى خالص، والترقيم مش هيبقى بترتيب التاريخ.` },
          ],
          flag: "script",
          deep: {
            why: R`فولدر فيه ٢٠٠ صورة اسمها [[IMG_20260901_101500.jpg]] و [[WhatsApp Image 2026-09-02 at 10.00.jpeg]]، وعايزها مترقمة بالترتيب عشان ألبوم أو عرض أو ترفعها. بالإيد ده ساعة، وبالسكربت ثانية، ومع [[-WhatIf]] تشوف النتيجة قبل ما تلمس حاجة.`,
            how: R`الـ pipeline الأولاني بيجمع اللستة كلها في [[$photos]] قبل ما أي rename يحصل. ده مهم: لو كنت بتعمل rename وانت لسه بتلف على [[Get-ChildItem]] مباشرة، ممكن الملف اللي اتغيّر اسمه يتشاف تاني.

[[-in]] على [[Extension]] مش بيفرّق كابيتال وسمول، فـ [[.JPG]] بيعدّي. و [[.ToLower()]] في الاسم الجديد بتوحّد الامتدادات.

[[{1:D3}]]: الـ D يعني رقم صحيح، و 3 أقل عدد خانات. لو عندك أكتر من ٩٩٩ صورة خليها D4. الترقيم بالأصفار بيخلي الترتيب الأبجدي (حرف حرف، زي [[Sort-Object]] ومواقع الرفع) هو نفس ترتيب الأرقام.

الـ WhatIf: السكربت مفيهوش [[ShouldProcess]] بإيده، بس [[SupportsShouldProcess]] بيخلي [[-WhatIf]] يوصل لـ [[Rename-Item]] لوحده، فبيطبع «What if: Performing the operation "Rename File"...» لكل ملف.

[[-LiteralPath]] بدل [[-Path]]: في [[-Path]] الأقواس المربعة معناها wildcard، فصورة اسمها [[[1] beach.jpg]] في 5.1 طلّعت [[Cannot rename because item at '...' does not exist.]] وفضلت باسمها. بـ [[-LiteralPath]] الاسم بيتاخد حرف حرف، واشتغلت في 7 و 5.1.

لو عايز الترتيب بتاريخ التصوير الحقيقي: [[System.Drawing]] أو أداة زي exiftool بتقرا EXIF، وده أعقد من الدرس ده.`,
            when: "صور رحلة، سكرينشوتات لمشروع، فواتير PDF عايزها مترقمة، أي فولدر أسامي ملفاته عشوائية.",
            mistakes: R`تشغّله من غير [[-WhatIf]] على الفولدر الغلط. أو تزوّد صور بين تشغيلتين وتشغّله بنفس البادئة: جربتها بصورة جديدة أقدم من الباقي، فطلع [[Cannot create a file when that file already exists.]] مرتين، والصورة الجديدة فضلت باسمها، و beach_002 اختفى والباقي اتزحزح رقم. الحل تشغّله ببادئة جديدة. أو تنسى [[-File]] فيحاول يغيّر أسامي فولدرات.`
          },
          teach: R`## الفكرة

السكربت بيعمل ٣ حاجات: يجمع الصور في لستة، يرتبها من الأقدم للأحدث، ويلف عليها يدّي كل واحدة اسم مترقم. هنمشي عليه بالترتيب.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١، في فولدر اسمه [[my photos]] فيه ٤ ملفات (الناتج في الاتنين واحد):

~~~text الملفات قبل السكربت
Name             Extension LastWriteTime
----             --------- -------------
holiday pic.jpeg .jpeg     10/5/2026 10:08:07 AM
IMG 001.JPG      .JPG      10/3/2026 10:08:07 AM
IMG 002.jpg      .jpg      9/26/2026 10:08:07 AM
notes.txt        .txt      10/6/2026 10:08:07 AM
~~~

---

## الجزء ١: الرأس

### [[[CmdletBinding(SupportsShouldProcess)]]]

السطر ده فوق [[param]] بيحوّل السكربت لـ **advanced script**، يعني بيتصرف زي cmdlet حقيقي. و [[SupportsShouldProcess]] معناها «السكربت ده بيغيّر حاجات، فادّيله [[-WhatIf]] و [[-Confirm]]». أول ما تشغّله بـ [[-WhatIf]]، أي أمر جواه بيغيّر حاجة (زي [[Rename-Item]]) بيوصله الـ WhatIf لوحده، فبيطبع اللي **كان هيعمله** بدل ما يعمله.

### [[param( ... )]]

~~~powershell
param(
    [string]$Path = ".",
    [string]$Prefix = "trip"
)
~~~

parameterين نص: [[$Path]] الفولدر (و [[.]] يعني الفولدر الحالي)، و [[$Prefix]] أول الاسم الجديد.

---

## الجزء ٢: اللستة

~~~powershell
$photos = Get-ChildItem $Path -File |
    Where-Object Extension -in ".jpg", ".jpeg", ".png" |
    Sort-Object LastWriteTime
~~~

ده pipeline واحد مكسور على ٣ سطور (الـ [[|]] في آخر السطر معناه «لسه مكمّل»). نمشي عليه حلقة حلقة:

### ١. [[Get-ChildItem $Path -File]]

هات اللي في الفولدر، و [[-File]] يعني ملفات بس من غير فولدرات. هنا رجّع الأربعة.

### ٢. [[Where-Object Extension -in ".jpg", ".jpeg", ".png"]]

كل ملف ليه خانة [[Extension]] فيها الامتداد بالنقطة ([[.JPG]]). و [[-in]] بيسأل: القيمة دي موجودة في اللستة دي؟ والمقارنة في PowerShell مش بتفرّق بين كابيتال وسمول:

~~~powershell
".JPG" -in ".jpg", ".jpeg", ".png"
~~~

~~~text الناتج
True
~~~

فـ [[IMG 001.JPG]] عدّى، و [[notes.txt]] اتشال.

### ٣. [[Sort-Object LastWriteTime]]

رتّب بتاريخ آخر تعديل، من الأقدم للأحدث. فالترتيب بقى: [[IMG 002.jpg]] (9/26) ثم [[IMG 001.JPG]] (10/3) ثم [[holiday pic.jpeg]] (10/5).

### وليه نحطهم في [[$photos]] الأول؟

عشان اللستة تتجمع **كلها** قبل أي تغيير اسم. لو بتغيّر الأسامي وانت لسه بتقرا الفولدر، ممكن ملف اتغيّر اسمه يتقري تاني كأنه جديد.

---

## الجزء ٣: اللوب

### [[$i = 1]]

عدّاد بيبدأ من ١. هو اللي هيبقى رقم الصورة.

### [[foreach ($p in $photos) {]]

لكل صورة في اللستة، حطها في [[$p]]. و [[$p]] مش اسم بس، ده object فيه [[Name]] و [[FullName]] (المسار الكامل) و [[Extension]] وغيرهم.

### [[$newName = "{0}_{1:D3}{2}" -f $Prefix, $i, $p.Extension.ToLower()]]

[[-f]] اسمه format operator: على شماله قالب، وعلى يمينه القيم، وكل [[{رقم}]] في القالب بيتبدّل بالقيمة اللي في المكان ده (العد من صفر):

| في القالب | بيتبدّل بـ | في أول لفة |
|---|---|---|
| [[{0}]] | [[$Prefix]] | [[trip]] |
| [[_]] | نفسه | [[_]] |
| [[{1:D3}]] | [[$i]] بـ ٣ خانات على الأقل | [[001]] |
| [[{2}]] | الامتداد بحروف صغيرة | [[.jpg]] |

و [[:D3]]: الـ [[D]] من Decimal (رقم صحيح)، و [[3]] أقل عدد خانات، فبيكمّل بأصفار على الشمال. و [[.ToLower()]] بتحوّل النص لحروف صغيرة، فـ [[.JPG]] تبقى [[.jpg]]. جرّبهم لوحدهم:

~~~powershell
"{0}_{1:D3}{2}" -f "trip", 7, ".JPG".ToLower()
~~~

~~~text الناتج
trip_007.jpg
~~~

ليه الأصفار؟ لأن أدوات كتير بترتب الأسامي حرف حرف، فمن غيرها [[trip_10]] بتيجي قبل [[trip_2]]. جربت [[Sort-Object]] على [[trip_2.jpg]] و [[trip_10.jpg]] و [[trip_1.jpg]] فطلّع [[trip_1.jpg]] ثم [[trip_10.jpg]] ثم [[trip_2.jpg]]. (Explorer نفسه بيرتب الأرقام صح، بس مواقع الرفع وأدوات تانية لأ.)

### [[if ($p.Name -ne $newName) { ... }]]

[[-ne]] يعني «مش بيساوي». لو اسم الملف هو نفسه الاسم الجديد، عدّيه. ده بيخلي التشغيلة التانية متطلعش error.

### [[Rename-Item -LiteralPath $p.FullName -NewName $newName]]

غيّر الاسم. [[-NewName]] الاسم بس (من غير فولدر). و [[-LiteralPath]] بدل [[-Path]] عشان الاسم يتاخد حرف حرف: في [[-Path]] الأقواس المربعة [[[ ]]] ليها معنى wildcard، فصورة اسمها [[[1] beach.jpg]] كانت هتفشل.

### [[$i++]]

زوّد [[$i]] واحد. لاحظ إنه **بره** الـ [[if]]: حتى الملف اللي اتعدّى بياخد رقمه، فالترقيم ميتلخبطش.

---

## الجزء ٤: [[Write-Host "Renamed $($photos.Count) files"]]

[[$photos.Count]] عدد العناصر في اللستة. و [[$( )]] جوه النص لازمة عشان [[.Count]] تتحسب؛ من غيرها PowerShell هيحط [[$photos]] بس ويكتب [[.Count]] كلام عادي.

---

## التشغيل

### بـ [[-WhatIf]] الأول

~~~powershell
.\rename-photos.ps1 -Path ".\my photos" -WhatIf
~~~

~~~text الناتج (المسارات مختصرة)
What if: Performing the operation "Rename File" on target "Item: ...\my photos\IMG 002.jpg Destination: ...\my photos\trip_001.jpg".
What if: Performing the operation "Rename File" on target "Item: ...\my photos\IMG 001.JPG Destination: ...\my photos\trip_002.jpg".
What if: Performing the operation "Rename File" on target "Item: ...\my photos\holiday pic.jpeg Destination: ...\my photos\trip_003.jpeg".
Renamed 3 files
~~~

ولا ملف اتغيّر. و «Renamed 3 files» بتطلع برضه، لأنها عدد اللستة مش عدد اللي اتعمل فعلًا.

### من غير [[-WhatIf]]

~~~text Get-ChildItem ".\my photos" -Name
notes.txt
trip_001.jpg
trip_002.jpg
trip_003.jpeg
~~~

[[.JPG]] بقت [[.jpg]]، و [[notes.txt]] متلمسش. والتشغيلة التالتة بنفس البادئة طبعت [[Renamed 3 files]] من غير error (الـ [[if]] عدّاهم كلهم). وبـ [[-Prefix beach]] بقوا [[beach_001.jpg]] و [[beach_002.jpg]] و [[beach_003.jpeg]].

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[[CmdletBinding(SupportsShouldProcess)]]] | [[-WhatIf]] يوصل لـ Rename-Item |
| ٢ | [[Get-ChildItem -File]] | ملفات بس |
| ٣ | [[Where-Object Extension -in ...]] | صور بس، JPG زي jpg |
| ٤ | [[Sort-Object LastWriteTime]] | الأقدم ياخد 001 |
| ٥ | [[-f]] و [[{1:D3}]] | الاسم بأصفار عشان الترتيب |
| ٦ | [[if ($p.Name -ne $newName)]] | التشغيلة التانية متكسرش |
| ٧ | [[-LiteralPath]] | أسامي فيها [[[ ]]] |
| ٨ | [[$i++]] | الرقم الجاي |

افتكر: [[-WhatIf]] الأول دايمًا، والترتيب بتاريخ آخر تعديل مش تاريخ التصوير.`,
          lines: [
            R`بيحوّل السكربت لـ advanced script. [[SupportsShouldProcess]] بيدّيه [[-WhatIf]] و [[-Confirm]] مجانًا، ولما تشغّله بـ [[-WhatIf]] القيمة دي بتوصل لوحدها لكل cmdlet جواه بيغيّر حاجة زي [[Rename-Item]]، فيطبع «What if: Renaming...» من غير ما يغيّر ولا اسم. لازم يبقى فوق [[param(]] مباشرة.`,
            R`بداية الـ parameters: القيم اللي اللي بيشغّل السكربت يقدر يغيّرها من برّه بـ [[-Path]] و [[-Prefix]].`,
            R`[[Path]]: الفولدر اللي فيه الصور، نوعه [[string]]. الافتراضي [[.]] يعني الفولدر اللي انت واقف فيه في الترمنال، فلو نسيت [[-Path]] هيغيّر أسامي الصور في المكان اللي انت فيه، وعشان كده جرّب بـ [[-WhatIf]] الأول.`,
            R`[[Prefix]]: الكلمة اللي هتبدأ بيها كل الأسامي الجديدة، والافتراضي [[trip]]، فتطلع [[trip_001.jpg]] و [[trip_002.jpg]]. تقدر تشغّله بـ [[-Prefix wedding]] مثلًا.`,
            R`قفلة [[param(]].`,
            R`[[Get-ChildItem $Path -File]] بيجيب الملفات بس من غير الفولدرات (من غير [[-File]] فولدر اسمه [[x.jpg]] كان ممكن يدخل). والناتج objects من نوع FileInfo، مش أسامي نصية، وبتعدّي في الـ pipe ([[|]] آخر السطر بيكمّل الأمر على السطر اللي بعده).`,
            R`[[Where-Object Extension -in ...]] بيسيب الـ object اللي خاصية [[Extension]] بتاعته واحدة من القايمة دي. و [[-in]] مش بيفرّق بين الكابيتال والسمول، فـ [[.JPG]] بتعدّي زي [[.jpg]].`,
            R`[[Sort-Object LastWriteTime]] بيرتّب من الأقدم للأحدث حسب آخر تعديل على الملف (الترتيب التصاعدي هو الافتراضي). خلي بالك: ده وقت تعديل الملف، مش وقت التصوير المكتوب جوه الصورة (EXIF)، فلو نسخت الصور من مكان لمكان الترتيب ممكن يتلخبط. والنتيجة كلها بتتحفظ في [[$photos]].`,
            R`العدّاد اللي هيبقى رقم الصورة في الاسم، بيبدأ من 1 عشان أول صورة تبقى [[001]] مش [[000]].`,
            R`بيلف على الصور بالترتيب اللي اترتّبت بيه، وفي كل لفة [[$p]] بيبقى object صورة واحدة فيه [[Name]] و [[FullName]] و [[Extension]].`,
            R`[[-f]] بتملا الخانات: [[{0}]] بالبادئة، و [[{1:D3}]] بالعدّاد كرقم 3 خانات بأصفار على الشمال (7 تبقى [[007]]) عشان الترتيب الأبجدي يفضل صح بعد 9، و [[{2}]] بالامتداد بعد [[ToLower()]] فـ [[.JPG]] تبقى [[.jpg]].`,
            R`لو الصورة اسمها أصلًا هو الاسم الجديد (شغّلت السكربت مرتين) بنسيبها، لأن [[Rename-Item]] لنفس الاسم مالوش لازمة. و [[-ne]] هنا مش بتفرّق كابيتال وسمول.`,
            R`بيغيّر الاسم. [[-LiteralPath]] بياخد المسار زي ما هو، لأن [[-Path]] العادي بيعتبر الأقواس المربعة في الاسم wildcard فصورة اسمها [[img[1].jpg]] مش هتتلاقي. لو فيه ملف تاني اسمه الاسم الجديد بالفعل، بيفشل بـ «Cannot create a file when that file already exists» والسكربت بيكمّل للي بعدها.`,
            R`قفلة الـ [[if]].`,
            R`[[++]] بيزوّد العدّاد واحد. هو برّه الـ [[if]] عمدًا: حتى الصورة اللي اسمها متغيّرش أخدت رقمها، فاللي بعدها تاخد الرقم اللي بعده.`,
            R`قفلة الـ [[foreach]].`,
            R`[[$( )]] جوه النص بيحسب الكود اللي جواه، فـ [[$($photos.Count)]] بتتبدّل بعدد الصور. من غير [[$( )]] كان هيطبع [[$photos]] وبعدها كلمة [[.Count]]. والعدد هنا عدد الصور اللي لقاها، حتى اللي اسمها مكانش محتاج يتغيّر.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 في فولدر اسمه [[my photos]] فيه ٣ ملفات [[IMG 001.JPG]] و [[IMG 002.jpg]] و [[holiday pic.jpeg]] بتواريخ مختلفة و [[notes.txt]]. مع [[-WhatIf]] طبع ٣ سطور زي [[What if: Performing the operation "Rename File" on target "Item: ...\IMG 002.jpg Destination: ...\trip_001.jpg".]] بالترتيب من الأقدم، و [[Renamed 3 files]] (العدد حتى مع WhatIf، لأنه عدد اللستة). من غير WhatIf بقوا [[trip_001.jpg]] و [[trip_002.jpg]] و [[trip_003.jpeg]]، و notes.txt متلمسش. لاحظ إن [[.JPG]] بقت [[.jpg]].

بـ [[-Prefix beach]] بقوا beach_001 لـ beach_003. ولو شغلت بنفس البادئة مرة تانية ومفيش جديد، الـ if بيعدّي كل الملفات من غير أي error.`
        },
        {
          cmd: "organize-downloads.ps1",
          title: "نظّم فولدر Downloads حسب نوع الملف",
          desc: R`سكربت بيلف على كل الملفات في Downloads (مش الفولدرات)، ويحط كل ملف في فولدر حسب امتداده: Images و Documents و Archives و Installers، وأي حاجة تانية في Other. الـ [[$groups]] hashtable: المفتاح اسم الفولدر، والقيمة array امتدادات (درس array و hashtable)، فتزوّد نوع جديد بسطر.

لكل ملف: [[foreach ($name in $groups.Keys)]] بيدوّر على المجموعة اللي امتداده فيها بـ [[-in]]، و [[break]] أول ما يلاقي. وبعدين يعمل فولدر المجموعة لو مش موجود. ولو فيه ملف بنفس الاسم في الفولدر ده، اللوب [[while (Test-Path $dest)]] بيزوّد [[ (1)]] و [[ (2)]] على الاسم زي ما ويندوز بيعمل، بدل ما يكتب فوق الملف القديم أو يطلع error. و [[BaseName]] الاسم من غير الامتداد.

الافتراضي [[(Join-Path $HOME "Downloads")]]، فتشغّله من غير arguments، أو [[-Path]] لأي فولدر تاني. وزي كل سكربت بيحرّك ملفات: [[-WhatIf]] الأول.`,
          example: R`[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$Path = (Join-Path $HOME "Downloads")
)

$groups = @{
    Images     = ".jpg", ".jpeg", ".png", ".gif", ".webp"
    Documents  = ".pdf", ".docx", ".xlsx", ".pptx", ".txt"
    Archives   = ".zip", ".rar", ".7z"
    Installers = ".exe", ".msi"
}

foreach ($file in Get-ChildItem $Path -File) {
    $folder = "Other"
    foreach ($name in $groups.Keys) {
        if ($file.Extension -in $groups[$name]) { $folder = $name; break }
    }
    $destDir = Join-Path $Path $folder
    if (-not (Test-Path $destDir)) { New-Item -ItemType Directory $destDir | Out-Null }

    $dest = Join-Path $destDir $file.Name
    $n = 1
    while (Test-Path -LiteralPath $dest) {
        $dest = Join-Path $destDir ("{0} ({1}){2}" -f $file.BaseName, $n, $file.Extension)
        $n++
    }
    Move-Item -LiteralPath $file.FullName -Destination $dest
}`,
          try: R`اعمل فولدر تجربة فيه a.pdf و b.PNG و c.zip و d.exe و e.xyz و g.jpg، وجواه فولدر Images فيه g.jpg تاني. شغّله بـ [[-Path]] الفولدر ده و [[-WhatIf]]، وبعدين من غيرها، واعرض النتيجة بـ [[Get-ChildItem -Recurse -Name]].`,
          practice: [
            { lvl: 'سريع', t: R`شغّله بـ [[-Path]] فولدر تجربة فيه ٥ ملفات بامتدادات مختلفة و [[-WhatIf]].`, done: R`عدد سطور [[Move File]] بيساوي ٥ بالظبط، وفيه سطر [[Create Directory]] لكل فولدر مش موجود، و [[Get-ChildItem -Recurse -Name]] بعدها زي ما كان.`, sol: R`~~~powershell
# dl فيه a.jpg و b.pdf و c.zip و d.exe و e.xyz
$before = (Get-ChildItem .\dl -Recurse -Name) -join ','
$o = pwsh -NoProfile -File .\organize-downloads.ps1 -Path .\dl -WhatIf
@($o | Where-Object { $_ -like '*"Move File"*' }).Count
@($o | Where-Object { $_ -like '*"Create Directory"*' }).Count
$before -eq ((Get-ChildItem .\dl -Recurse -Name) -join ',')
~~~

~~~text الناتج (7.7 و 5.1)
5
5
True
~~~

~~~text أول سطرين من الـ WhatIf
What if: Performing the operation "Create Directory" on target "Destination: C:\Users\student\lab\dl\Images".
What if: Performing the operation "Move File" on target "Item: C:\Users\student\lab\dl\a.jpg Destination: C:\Users\student\lab\dl\Images\a.jpg".
~~~

**قراءة الناتج:** ٥ ملفات = ٥ نقلات، وكل ملف من نوع مختلف (Images و Documents و Archives و Installers و Other)، فـ ٥ فولدرات مش موجودين = ٥ سطور Create Directory. واللقطة قبل وبعد زي بعض.

**حاجة اتشافت في التجربة:** لما زوّدنا صورة تانية ([[z.jpg]])، سطر [[Create Directory ... Images]] طلع **مرتين**. السبب: مع [[-WhatIf]] الفولدر مااتعملش بجد، فـ [[Test-Path]] قبل الملف التاني لسه بيقول «مش موجود». يعني عدد سطور Create Directory في الـ WhatIf = عدد الملفات اللي فولدرها مش موجود، مش عدد الفولدرات.

**ليه عدّينا من عملية تانية:** سطور What if بتتكتب على الشاشة مباشرة، ومش بتتمسك بـ [[6>&1]] ولا بـ [[$o = ...]] جوه نفس الجلسة (جربناها وطلع العدد ٠). من [[pwsh -File]] كل الناتج بيرجع نص عادي.

**الغلطة الشائعة:** تجرّب على [[Downloads]] الحقيقي من غير [[-Path]]: القيمة الافتراضية [[$HOME\Downloads]]، وأول تشغيلة من غير [[-WhatIf]] هتنقل كل حاجة.` },
            { lvl: 'تطبيق', t: R`زوّد مجموعة [[Code]] فيها [[.ps1]] و [[.js]] و [[.py]] بسطر واحد في الـ hashtable، وجرّبه على ملف اسمه [[Script.PS1]] بحروف كبيرة.`, done: R`[[Script.PS1]] بيروح فولدر [[Code]] مش [[Other]]، لأن [[-in]] مبيفرّقش بين الحروف الكبيرة والصغيرة، ومن غير ما تلمس ولا سطر تاني في السكربت.`, sol: R`~~~powershell
$groups = @{
    Images     = ".jpg", ".jpeg", ".png", ".gif", ".webp"
    Documents  = ".pdf", ".docx", ".xlsx", ".pptx", ".txt"
    Archives   = ".zip", ".rar", ".7z"
    Installers = ".exe", ".msi"
    Code       = ".ps1", ".js", ".py"
}
~~~

~~~powershell
# dl فيه Script.PS1 و tool.js
.\organize-downloads.ps1 -Path .\dl
Get-ChildItem .\dl -Recurse -File | ForEach-Object { $_.Directory.Name + '\' + $_.Name }
'.PS1' -in '.ps1'
'.PS1' -cin '.ps1'
~~~

~~~text الناتج (7.7 و 5.1)
Code\Script.PS1
Code\tool.js
True
False
~~~

**ليه بيشتغل:** السكربت بيلف على [[$groups.Keys]] ويشوف [[$file.Extension -in $groups[$name]]]، فأي مجموعة جديدة في الـ hashtable بتشتغل لوحدها من غير ما تلمس الـ loop. [[.PS1]] راح [[Code]] لأن [[-in]] (زي كل عوامل المقارنة في PowerShell) مبيفرقش بين الكابيتال والسمول، و [[-cin]] هو اللي بيفرق (رجّع [[False]]).

**الغلطة الشائعة:** امتداد في مجموعتين (مثلًا [[.txt]] في Documents و Code): الـ hashtable ملهاش ترتيب ثابت، فالملف ممكن يروح ده مرة وده مرة. كل امتداد في مجموعة واحدة بس.` },
            { lvl: 'تحدي', t: R`خلي السكربت يكتب كل نقلة في [[moves.csv]] (من فين، ولفين، والوقت) بـ [[Export-Csv -Append]]، واكتب [[undo.ps1]] بيقرا الـ CSV بالعكس ويرجّع كل ملف مكانه.`, done: R`خد [[Get-ChildItem -Recurse -File -Name]] قبل التنظيم وبعد الـ undo: [[Compare-Object]] بين اللقطتين مبيطبعش حاجة. والملف اللي اتسمّى [[g (1).jpg]] رجع باسمه الأصلي.`, sol: R`~~~powershell
# organize-downloads.ps1: parameter جديد وسطرين بعد Move-Item
param([string]$Path = (Join-Path $HOME "Downloads"), [string]$MovesCsv)
$csvArgs = @{ Encoding = 'utf8'; Append = $true }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
# ... جوه الـ foreach بعد Move-Item:
    if ($MovesCsv -and -not $WhatIfPreference) {
        [pscustomobject]@{ From = $file.FullName; To = $dest; Time = (Get-Date).ToString('s') } | Export-Csv -Path $MovesCsv @csvArgs
    }
~~~

~~~powershell
# undo.ps1
[CmdletBinding(SupportsShouldProcess)]
param([string]$MovesCsv = '.\moves.csv')
$moves = @(Import-Csv $MovesCsv)
[array]::Reverse($moves)
foreach ($m in $moves) {
    if (-not (Test-Path -LiteralPath $m.To)) { Write-Warning "missing: $($m.To)"; continue }
    if (Test-Path -LiteralPath $m.From) { Write-Warning "already exists, skipped: $($m.From)"; continue }
    Move-Item -LiteralPath $m.To -Destination $m.From
}
# الفولدرات اللي فضيت
$moves | ForEach-Object { Split-Path $_.To } | Sort-Object -Unique |
    Where-Object { (Test-Path $_) -and -not (Get-ChildItem $_ -Force | Select-Object -First 1) } |
    Remove-Item
Remove-Item $MovesCsv
~~~

~~~powershell
# dl فيه Images\g.jpg (قديم) وجنبه a.jpg و g.jpg و notes.txt و setup.exe و data.xyz
$snap1 = Get-ChildItem .\dl -Recurse -File -Name
.\organize-downloads.ps1 -Path .\dl -MovesCsv .\moves.csv
Get-ChildItem .\dl -Recurse -File -Name
.\undo.ps1
$snap2 = Get-ChildItem .\dl -Recurse -File -Name
Compare-Object $snap1 $snap2
Get-Content .\dl\g.jpg; Get-Content .\dl\Images\g.jpg
~~~

~~~text الناتج (7.7 و 5.1)
Documents\notes.txt
Images\a.jpg
Images\g (1).jpg
Images\g.jpg
Installers\setup.exe
Other\data.xyz
content of g.jpg
old
~~~

**ليه بيشتغل:** كل نقلة بتتسجّل بالمكانين، والـ undo بيقرا الـ CSV **بالعكس** ([[[array]::Reverse]]): لو ملف اتنقل مرتين (أو اسمه اتغيّر لـ [[g (1).jpg]] عشان فيه واحد بنفس الاسم)، آخر حاجة اتعملت هي أول حاجة تترجع. [[Compare-Object]] بين اللقطتين ماطبعش ولا سطر، و [[g (1).jpg]] رجع [[g.jpg]] جنب [[Images]] بمحتواه، و [[Images\g.jpg]] القديم لسه مكانه بمحتواه [[old]]. والفولدرات اللي فضيت (Documents و Installers و Other) اتمسحت، و [[Images]] فضل لأن فيه الملف القديم.

**ليه الشرطين في الـ undo:** لو الملف اتمسح أو اتنقل بإيدك بعد التنظيم، أو فيه ملف جديد بنفس الاسم القديم، الـ undo بيحذّر ويعدّي بدل ما يكتب فوق حاجة.

**الغلطة الشائعة:** تكتب الـ CSV حتى في [[-WhatIf]]: الـ undo بعدها هيحاول يرجّع ملفات عمرها ما اتنقلت، ويطبع [[missing]] لكل واحد.` },
          ],
          flag: "script",
          deep: {
            why: "فولدر Downloads عند أغلب الناس فيه آلاف الملفات من سنين. السكربت ده بيرتبه في ثواني، وتقدر تحطه في Task Scheduler (درس Register-ScheduledTask) يشتغل كل أسبوع.",
            how: R`ليه hashtable جوه لوب ومش [[switch]]؟ الاتنين ينفعوا. الـ hashtable بيخلي الإعدادات (أنهي امتداد في أنهي فولدر) منفصلة عن المنطق، فتعدّلها من غير ما تلمس اللوب، وممكن بعدين تقراها من ملف JSON.

[[break]] جوه الـ foreach الداخلي بيخرج منه بس، مش من اللوب الخارجي. والـ [[if]] اللي على سطر واحد فيه أمرين مفصولين بـ [[;]].

الفلتر [[-File]] مهم: من غيره الفولدرات اللي السكربت لسه عاملها (Images و Documents) هتتنقل جوه Other في التشغيلة الجاية.

الاسم المكرر: [[Test-Path $dest]] لو الاسم موجود، يجرّب [[name (1).ext]] وبعدين [[(2)]] لحد ما يلاقي اسم فاضي. و [[$file.Extension]] بيرجع الامتداد بالنقطة زي ما هو، فالملف [[b.PNG]] بيفضل PNG.

ليه [[-LiteralPath]]؟ في [[-Path]] الأقواس المربعة wildcard، و Downloads مليانة أسامي زي [[[Book] guide.pdf]]. جربت النسخة اللي من غيرها: الملف ده فضل مكانه من غير أي error في 7 و 5.1، و Test-Path مشافش النسخة اللي في Documents. بـ [[-LiteralPath]] اتنقل وبقى [[[Book] guide (1).pdf]].

مع [[-WhatIf]]: الفولدرات مش بتتعمل فعلًا، فـ Test-Path بيرجع False كل مرة، وهتشوف «Create Directory» مكرر لنفس الفولدر. ده طبيعي في التجربة.

ملفات بتتحمّل دلوقتي ([[.crdownload]] في Chrome و [[.part]] في Firefox) هتروح Other؛ ممكن تستثنيها بـ [[Where-Object Extension -notin ".crdownload", ".part", ".tmp"]].`,
            when: "Downloads و Desktop وأي فولدر بيتراكم فيه كل حاجة. وكمان كقالب لأي سكربت «وزّع الملفات حسب قاعدة».",
            mistakes: R`تشغّله على فولدر مشروع بالغلط فيبعتر ملفات الكود (عشان كده [[-WhatIf]]). أو تنسى [[-File]]. أو تستخدم [[Move-Item -Force]] بدل لوب الأسامي فتكتب فوق ملفات بنفس الاسم من غير ما تعرف.`
          },
          teach: R`## الفكرة

لكل ملف في الفولدر: اعرف هو من أنهي مجموعة (صور، مستندات...)، اعمل فولدر المجموعة لو مش موجود، ولاقي اسم مش متاخد، وانقله. هنمشي عليه بالترتيب: الإعدادات، وبعدين اللوب الكبير ٤ خطوات.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١ (الناتج واحد)، في فولدر تجربة اسمه [[dl test]] فيه [[a.pdf]] و [[b.PNG]] و [[c.zip]] و [[d.exe]] و [[e.xyz]] و [[g.jpg]]، وجواه فولدر [[Images]] فيه [[g.jpg]] تاني.

---

## الجزء ١: الرأس

### [[[CmdletBinding(SupportsShouldProcess)]]]

بيخلي السكربت ياخد [[-WhatIf]]، وده بيوصل لوحده لـ [[New-Item]] و [[Move-Item]] جواه، فتشوف كل اللي هيحصل من غير ما يحصل.

### [[[string]$Path = (Join-Path $HOME "Downloads")]]

- [[$HOME]] متغير جاهز فيه فولدر اليوزر بتاعك.
- [[Join-Path]] يلزق عليه [[Downloads]].
- الأقواس [[( )]] حوالين الأمر لازمة: القيمة الافتراضية لـ parameter لو أمر لازم تبقى بين أقواس عشان تتنفذ.

~~~text Join-Path $HOME "Downloads"
C:\Users\ali\Downloads
~~~

---

## الجزء ٢: [[$groups]]، الإعدادات

~~~powershell
$groups = @{
    Images     = ".jpg", ".jpeg", ".png", ".gif", ".webp"
    Documents  = ".pdf", ".docx", ".xlsx", ".pptx", ".txt"
    Archives   = ".zip", ".rar", ".7z"
    Installers = ".exe", ".msi"
}
~~~

[[@{ }]] اسمها **hashtable**: لستة أزواج «مفتاح = قيمة». المفتاح هنا اسم الفولدر، والقيمة array امتدادات (الفاصلة بتعمل array). والمسافات قبل [[=]] للشكل بس.

حاجتين هنستخدمهم منها:

| الكتابة | بترجع إيه |
|---|---|
| [[$groups.Keys]] | كل المفاتيح: أسامي الفولدرات |
| [[$groups["Images"]]] | القيمة بتاعة المفتاح ده: امتدادات الصور |

جربتهم على hashtable أصغر:

~~~powershell
$groups = @{ Images = ".jpg", ".png"; Archives = ".zip" }
$groups.Keys -join ","
$groups["Images"] -join ","
~~~

~~~text الناتج
Images,Archives
.jpg,.png
~~~

ترتيب المفاتيح في [[@{ }]] مش مضمون، وهنا مش فارق لأن كل امتداد في مجموعة واحدة بس.

---

## الجزء ٣: اللوب الكبير

### [[foreach ($file in Get-ChildItem $Path -File) {]]

لكل **ملف** في الفولدر ([[-File]]: من غير فولدرات). ده مهم: من غيره، الفولدرات اللي السكربت نفسه عملها (Images و Documents) هتتنقل جوه Other المرة الجاية.

كل [[$file]] object فيه خانات، والسكربت بيستخدم ٣ منهم:

~~~text Get-Item ".\dl test\b.PNG" | Format-List Name, BaseName, Extension
Name      : b.PNG
BaseName  : b
Extension : .PNG
~~~

### الخطوة ١: أنهي مجموعة؟

~~~powershell
$folder = "Other"
foreach ($name in $groups.Keys) {
    if ($file.Extension -in $groups[$name]) { $folder = $name; break }
}
~~~

1. ابدأ بافتراض إن الملف [[Other]].
2. لف على أسامي المجموعات واحد واحد.
3. [[$file.Extension -in $groups[$name]]]: امتداد الملف موجود في امتدادات المجموعة دي؟ و [[-in]] مش بيفرّق كابيتال وسمول، فـ [[.PNG]] لقاها في Images.
4. لو آه: [[$folder = $name]] خد اسمها، و [[;]] بتفصل أمرين على نفس السطر، و [[break]] اخرج من اللوب **الداخلي** بس (اللوب الكبير بيكمّل للملف اللي بعده).

لـ [[e.xyz]] مفيش مجموعة فيها [[.xyz]]، فـ [[$folder]] فضل [[Other]].

### الخطوة ٢: فولدر المجموعة

~~~powershell
$destDir = Join-Path $Path $folder
if (-not (Test-Path $destDir)) { New-Item -ItemType Directory $destDir | Out-Null }
~~~

[[$destDir]] بقى زي [[.\dl test\Images]]. لو مش موجود ([[-not (Test-Path ...)]]) اعمله، و [[| Out-Null]] ارمي الجدول اللي New-Item بيطبعه.

### الخطوة ٣: اسم مش متاخد

~~~powershell
$dest = Join-Path $destDir $file.Name
$n = 1
while (Test-Path -LiteralPath $dest) {
    $dest = Join-Path $destDir ("{0} ({1}){2}" -f $file.BaseName, $n, $file.Extension)
    $n++
}
~~~

- [[$dest]] المكان اللي الملف رايحله بنفس اسمه.
- [[while (شرط) { }]] لوب بيتكرر **طول ما** الشرط صح. والشرط: فيه ملف بالاسم ده هناك؟
- لو آه، ابني اسم جديد بـ [[-f]]: [[{0}]] الاسم من غير امتداد، و [[({1})]] الرقم بين قوسين، و [[{2}]] الامتداد.

~~~powershell
"{0} ({1}){2}" -f "g", 1, ".jpg"
~~~

~~~text الناتج
g (1).jpg
~~~

- [[$n++]] زوّد الرقم، ولو [[g (1).jpg]] كمان موجود يجرّب [[g (2).jpg]]، وهكذا لحد ما يلاقي اسم فاضي.

و [[-LiteralPath]]: الاسم يتاخد زي ما هو، لأن في [[-Path]] الأقواس المربعة wildcard، وأسامي زي [[[Book] guide.pdf]] كتير في Downloads.

### الخطوة ٤: [[Move-Item -LiteralPath $file.FullName -Destination $dest]]

انقل الملف ([[FullName]] = المسار الكامل) للمكان اللي لقيناه.

---

## التشغيل

### بـ [[-WhatIf]]

~~~text الناتج (المسارات مختصرة)
What if: Performing the operation "Create Directory" on target "Destination: ...\dl test\Documents".
What if: Performing the operation "Move File" on target "Item: ...\dl test\a.pdf Destination: ...\dl test\Documents\a.pdf".
What if: Performing the operation "Move File" on target "Item: ...\dl test\b.PNG Destination: ...\dl test\Images\b.PNG".
What if: Performing the operation "Create Directory" on target "Destination: ...\dl test\Archives".
...
What if: Performing the operation "Move File" on target "Item: ...\dl test\g.jpg Destination: ...\dl test\Images\g (1).jpg".
~~~

مفيش «Create Directory» لـ Images لأنه موجود أصلًا، و [[g.jpg]] رايح باسم [[g (1).jpg]] لأن فيه واحد بنفس الاسم هناك.

### من غير [[-WhatIf]]

~~~text Get-ChildItem ".\dl test" -Recurse -Name
Archives
Documents
Images
Installers
Other
Archives\c.zip
Documents\a.pdf
Images\b.PNG
Images\g (1).jpg
Images\g.jpg
Installers\d.exe
Other\e.xyz
~~~

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[$groups = @{ ... }]] | الإعدادات منفصلة: نوع جديد = سطر |
| ٢ | [[Get-ChildItem -File]] | ملفات بس، مش الفولدرات اللي اتعملت |
| ٣ | [[foreach]] + [[-in]] + [[break]] | لاقي المجموعة، أو Other |
| ٤ | [[Test-Path]] + [[New-Item]] | فولدر المجموعة |
| ٥ | [[while (Test-Path -LiteralPath $dest)]] | [[ (1)]] و [[ (2)]] بدل الكتابة فوق ملف |
| ٦ | [[Move-Item -LiteralPath]] | انقل |

افتكر: [[-WhatIf]] الأول، و [[-File]] عشان متنقلش الفولدرات، ولوب الأسامي بدل [[-Force]].`,
          lines: [
            R`advanced script بـ [[SupportsShouldProcess]]: كده السكربت بياخد [[-WhatIf]]، ولما تشغّله بيه القيمة بتوصل لـ [[New-Item]] و [[Move-Item]] جواه، فتشوف «What if: Move File...» لكل ملف من غير ما حاجة تتنقل. جرّبه كده الأول على Downloads الحقيقية.`,
            R`بداية الـ parameters، وهنا parameter واحد بس: الفولدر اللي هيتنضّف، فتقدر تجرّب السكربت على فولدر تجربة بـ [[-Path .\test]] قبل Downloads الحقيقية.`,
            R`[[Path]] الفولدر اللي هيتنضّف. القيمة الافتراضية نفسها كود: [[Join-Path $HOME "Downloads"]] بيتنفّذ وقت التشغيل ويدّي فولدر Downloads جوه بروفايلك. الأقواس لازمة عشان الأمر يتنفّذ ويرجّع نص؛ وخلي بالك لو نقلت Downloads لمكان تاني من إعدادات ويندوز، المسار ده مش هيلاقيها فابعت [[-Path]] صريح.`,
            R`قفلة [[param(]].`,
            R`[[@{ }]] بتعمل hashtable: كل مفتاح اسم فولدر، وقيمته array الامتدادات اللي بتروحله. كده لو عايز تضيف نوع جديد بتعدّل البيانات هنا بس، من غير ما تلمس اللوب.`,
            R`مفتاح [[Images]]: الفاصلة بين النصوص بتعمل array، فالقيمة هنا 5 امتدادات صور. وكل امتداد مكتوب بالنقطة لأن خاصية [[Extension]] بتاع الملف بترجّع [[.jpg]] بالنقطة مش [[jpg]].`,
            R`مفتاح [[Documents]]: المستندات وملفات Office والنصوص، وكلهم هيروحوا فولدر اسمه Documents جوه Downloads (مش فولدر Documents بتاع ويندوز).`,
            R`مفتاح [[Archives]]: الملفات المضغوطة. ملف زي [[backup.tar.gz]] امتداده [[.gz]] بس، فمش هيتعرف هنا وهيروح Other إلا لو ضفت [[.gz]].`,
            R`مفتاح [[Installers]]: ملفات التسطيب. خلي بالك إن ترتيب المفاتيح في hashtable مش مضمون، ودي مش مشكلة هنا لأن كل امتداد موجود في مجموعة واحدة بس.`,
            R`قفلة الـ hashtable.`,
            R`[[Get-ChildItem $Path -File]] بيتنفّذ مرة واحدة قبل ما اللوب يبدأ ويجيب الملفات بس من الفولدر الرئيسي (من غير [[-Recurse]])، فالفولدرات اللي هنعملها والملفات اللي هننقلها جواها مش هتتلف عليها تاني. [[$file]] في كل لفة object ملف فيه [[Name]] و [[BaseName]] و [[Extension]] و [[FullName]].`,
            R`بنبدأ بـ [[Other]] كقيمة افتراضية، فأي ملف امتداده مش في أي مجموعة (أو مالوش امتداد خالص) هيروح فولدر Other بدل ما يفضل مكانه.`,
            R`لوب جوه لوب: بيلف على أسامي المجموعات ([[$groups.Keys]])، و [[$name]] في كل لفة اسم واحد زي [[Images]].`,
            R`[[$groups[$name]]] بيجيب array الامتدادات بتاعة المجموعة دي، و [[-in]] بتشوف امتداد الملف واحد منهم ولا لأ من غير ما تفرّق كابيتال وسمول (فـ [[.PDF]] تتعرف). لو آه بنحفظ اسم المجموعة، و [[break]] بتخرج من اللوب الداخلي بس، واللوب الخارجي بيكمّل للملف اللي بعده.`,
            R`قفلة اللوب الداخلي.`,
            R`[[Join-Path]] بيركّب مسار فولدر المجموعة جوه الفولدر الأصلي، زي [[Downloads\Images]].`,
            R`لو فولدر المجموعة مش موجود بنعمله بـ [[New-Item -ItemType Directory]]، و [[Out-Null]] بيرمي الـ object اللي بيرجّعه عشان ميتطبعش. من غير السطر ده [[Move-Item]] هيعتبر [[Images]] اسم ملف جديد وينقل الملف ويسمّيه كده.`,
            R`المسار النهائي اللي الملف هيروحله: فولدر المجموعة + اسم الملف زي ما هو.`,
            R`عدّاد هنستخدمه لو فيه ملف بنفس الاسم في الفولدر ده، عشان نجرّب [[(1)]] وبعدين [[(2)]] وهكذا.`,
            R`[[while]] بيكرر طول ما الشرط [[True]]: يعني طول ما فيه ملف موجود بالاسم ده. [[-LiteralPath]] بياخد المسار زي ما هو، لأن [[-Path]] العادي بيعتبر الأقواس المربعة في اسم زي [[photo[1].jpg]] wildcard فـ [[Test-Path]] يقول [[False]] غلط.`,
            R`بيبني اسم جديد بـ [[-f]]: [[{0}]] اسم الملف من غير امتداد ([[BaseName]])، و [[{1}]] رقم العدّاد بين قوسين، و [[{2}]] الامتداد، فيطلع [[report (1).pdf]] زي ما ويندوز بيعمل. الأقواس حوالين التعبير كله لازمة عشان [[-f]] يتحسب الأول ونتيجته تتبعت لـ [[Join-Path]].`,
            R`بيزوّد العدّاد، فلو [[report (1).pdf]] موجود هو كمان اللفة الجاية تجرّب [[report (2).pdf]]. من غيره اللوب هيفضل يجرّب نفس الاسم للأبد.`,
            R`قفلة الـ [[while]].`,
            R`بينقل الملف للمسار النهائي، و [[-LiteralPath]] برضه عشان الأقواس المربعة في الاسم. ولأننا اتأكدنا إن الاسم ده فاضي، مفيش ملف قديم هيتكتب عليه أو يتمسح.`,
            R`قفلة اللوب الخارجي: كده كل ملف في الفولدر اتنقل لمكانه.`
          ],
          sol: R`جربته على الفولدر ده بالظبط (اسمه [[dl test]] بمسافة) في PowerShell 7.6 و 5.1 والناتج واحد. مع [[-WhatIf]] طلع سطر [[Create Directory]] لكل فولدر مش موجود و [[Move File]] لكل ملف، وآخرهم [[Destination: ...\Images\g (1).jpg]] لأن g.jpg موجود في Images. وبعد التشغيل الحقيقي [[Get-ChildItem -Recurse -Name]] طلع: [[Archives\c.zip]] و [[Documents\a.pdf]] و [[Images\b.PNG]] و [[Images\g.jpg]] (القديم) و [[Images\g (1).jpg]] (الجديد) و [[Installers\d.exe]] و [[Other\e.xyz]].

لو شغلته تاني مش هيحصل حاجة، لأن مفيش ملفات بره الفولدرات. ولو الملف مفتوح في برنامج (PDF مفتوح مثلًا) Move-Item هيطلع error للملف ده بس ويكمّل الباقي.`
        },
        {
          cmd: "clean-old-files.ps1",
          title: "امسح الملفات الأقدم من N يوم (بـ -WhatIf الأول)",
          desc: R`سكربت بيمسح الملفات اللي آخر تعديل عليها أقدم من عدد أيام، في فولدر وكل اللي تحته، بنوع معين ([[*.log]] افتراضيًا). مفيد للوجات والـ temp وفولدرات الباك أب. ده المقابل لـ [[find /path -name "*.log" -mtime +14 -delete]] في bash.

[[(Get-Date).AddDays(-$Days)]] بيحسب «النهارده ناقص كذا يوم»، وأي ملف [[LastWriteTime]] بتاعه قبل التاريخ ده بيتمسح. و [[-Filter $Filter]] بيحدد النوع، و [[-Recurse]] بيدخل الفولدرات الفرعية. وقبل المسح السكربت بيطبع عدد الملفات وحجمها بالميجا ([[Measure-Object Length -Sum]])، فتعرف هتوفّر قد إيه.

[[$Path]] إجباري ([[Mandatory]]) ومن غير قيمة افتراضية، عن قصد: سكربت بيمسح مينفعش يشتغل على «الفولدر الحالي» بالغلط. و [[Remove-Item -Verbose]] بيطبع اسم كل ملف بيتمسح. والأهم: [[SupportsShouldProcess]] بيخلي [[-WhatIf]] يوصل لـ Remove-Item، فالتشغيلة الأولى دايمًا [[.\clean-old-files.ps1 -Path C:\logs -Days 30 -WhatIf]].`,
          example: R`[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)]
    [string]$Path,
    [int]$Days = 14,
    [string]$Filter = "*.log"
)

$cutoff = (Get-Date).AddDays(-$Days)
$old = Get-ChildItem $Path -Filter $Filter -File -Recurse |
    Where-Object LastWriteTime -lt $cutoff

$mb = [math]::Round(($old | Measure-Object Length -Sum).Sum / 1MB, 2)
Write-Host "$($old.Count) files older than $Days days ($mb MB)"
$old | Remove-Item -Verbose`,
          try: R`اعمل فولدر فيه [[new.log]] و [[old1.log]] و [[sub\old2.log]] و [[keep.txt]]، وخلّي تاريخ old1 و old2 و keep.txt قديم بـ [[(Get-Item old1.log).LastWriteTime = (Get-Date).AddDays(-20)]]. شغّله بـ [[-WhatIf]]، وبعدين من غيرها، وبعدين تاني.`,
          practice: [
            { lvl: 'سريع', t: R`على نفس فولدر التجربة بتاع الدرس (ملفات عمرها ٢٠ يوم)، شغّله بـ [[-Days 30 -WhatIf]].`, done: R`بيطبع [[0 files older than 30 days (0 MB)]] ومفيش ولا سطر [[What if]]، وبـ [[-Days 14]] بيرجع يلاقي الملفين.`, sol: R`~~~powershell
.\clean-old-files.ps1 -Path . -Days 30 -WhatIf
.\clean-old-files.ps1 -Path . -Days 14 -WhatIf
~~~

~~~text الناتج (7.7 و 5.1)
0 files older than 30 days (0 MB)
2 files older than 14 days (0 MB)
What if: Performing the operation "Remove File" on target "C:\Users\student\cleanup-test\old1.log".
What if: Performing the operation "Remove File" on target "C:\Users\student\cleanup-test\sub\old2.log".
~~~

**ليه بيشتغل:** الملفات عمرها ٢٠ يوم، و [[(Get-Date).AddDays(-30)]] تاريخ أقدم منها، فمفيش ملف [[LastWriteTime]] بتاعه أقل منه. [[$old]] بقى فاضي ([[$null]])، و [[$null.Count]] = ٠، و [[Measure-Object]] على ولا حاجة رجّع Sum فاضي فالـ MB ٠، و [[Remove-Item]] ماستلمش حاجة فمفيش ولا سطر What if. بـ [[-Days 14]] الملفين [[*.log]] اللي عمرهم ٢٠ يوم ظهروا، و [[keep.txt]] (نفس العمر) مظهرش لأن [[-Filter "*.log"]].

**الغلطة الشائعة:** تفتكر إن [[0 MB]] يعني مفيش ملفات: ملفات صغيرة جدًا (بايتات) بتتقرّب لـ ٠.٠٠ MB برضه. العدد هو اللي بيقولك.` },
            { lvl: 'تطبيق', t: R`بعد المسح، امسح الفولدرات الفرعية اللي فضيت (زي [[sub]] بعد ما [[old2.log]] يتمسح)، من غير ما تمسح الفولدر الأساسي حتى لو فضي.`, done: R`بعد التشغيل الحقيقي [[Test-Path .\sub]] بيطبع False والفولدر الأساسي لسه موجود، ومع [[-WhatIf]] مفيش ولا ملف ولا فولدر اتمسح.`, sol: R`~~~powershell
# الجزء اللي اتزوّد في آخر clean-old-files.ps1 (بعد مسح الملفات)
$root = (Resolve-Path $Path).Path
Get-ChildItem $root -Directory -Recurse |
    Sort-Object { $_.FullName.Length } -Descending |
    Where-Object { -not (Get-ChildItem $_.FullName -Force | Select-Object -First 1) } |
    ForEach-Object { if ($PSCmdlet.ShouldProcess($_.FullName, 'Remove empty folder')) { Remove-Item -LiteralPath $_.FullName } }
~~~

~~~text الناتج (7.7 و 5.1)
بـ -WhatIf:
2 files older than 14 days (0 MB)
What if: Performing the operation "Delete" on target "C:\Users\student\cleanup-test\old1.log".
What if: Performing the operation "Delete" on target "C:\Users\student\cleanup-test\sub\old2.log".
الملفات بعدها: 4، و sub موجود: True

من غير -WhatIf:
2 files older than 14 days (0 MB)
sub موجود: False، والفولدر الأساسي موجود: True، والباقي: keep.txt, new.log
~~~

**ليه بيشتغل:** [[Get-ChildItem $root -Directory -Recurse]] بيجيب الفولدرات **جوه** الأساسي بس، فالأساسي نفسه عمره ما يدخل اللستة حتى لو فضي. الترتيب بطول المسار من الأطول للأقصر بيمسح الأعمق الأول: لو فيه [[a\b]] الاتنين فاضيين بعد المسح، [[b]] يتمسح الأول فـ [[a]] يبقى فاضي فعلًا لما ييجي دوره. [[-Force]] في الفحص بيشوف الملفات المخفية، فالفولدر اللي فيه ملف مخفي بس مبيتمسحش. ومع [[-WhatIf]]: [[sub]] لسه فيه [[old2.log]] (المسح نفسه WhatIf)، فمش فاضي ومش بيظهر حتى.

**الغلطة الشائعة:** [[Remove-Item $_.FullName -Recurse]] على الفولدرات اللي «شكلها فاضية»: لو فيها فولدر فاضي جواه ملف مخفي، [[-Recurse]] هيمسحه.` },
            { lvl: 'تحدي', t: R`شبكة أمان: لو عدد الملفات اللي هتتمسح أكبر من [[-MaxCount]] (افتراضي ١٠٠) السكربت يقف برسالة إلا لو بعت [[-Force]]، وكل ملف اتمسح يتكتب في [[clean.log]] بالمسار والحجم والتاريخ.`, done: R`على فولدر فيه ٥ ملفات قديمة و [[-MaxCount 3]] بيقف والخمسة لسه موجودين و [[$LASTEXITCODE]] بـ ١. ومع [[-Force]] بيمسحهم و [[(Get-Content clean.log).Count]] بيطبع ٥.`, sol: R`~~~powershell
# clean-old-files.ps1 بالحد والـ log
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][string]$Path,
    [int]$Days = 14,
    [string]$Filter = "*.log",
    [int]$MaxCount = 100,
    [switch]$Force,
    [string]$Log
)
if (-not $Log) { $Log = Join-Path $PSScriptRoot 'clean.log' }   # مش في param(): في 5.1 $PSScriptRoot فاضي هناك
$root = (Resolve-Path $Path).Path
$cutoff = (Get-Date).AddDays(-$Days)
$old = @(Get-ChildItem $root -Filter $Filter -File -Recurse | Where-Object LastWriteTime -lt $cutoff)
$mb = [math]::Round(($old | Measure-Object Length -Sum).Sum / 1MB, 2)
Write-Host "$($old.Count) files older than $Days days ($mb MB)"
if ($old.Count -gt $MaxCount -and -not $Force) {
    Write-Host "Refusing: $($old.Count) files is more than -MaxCount $MaxCount. Check the path or add -Force." -ForegroundColor Red
    exit 1
}
foreach ($f in $old) {
    if ($PSCmdlet.ShouldProcess($f.FullName, 'Delete')) {
        Remove-Item -LiteralPath $f.FullName
        ("{0}$__btt{1}$__btt{2:yyyy-MM-dd}" -f $f.FullName, $f.Length, $f.LastWriteTime) | Add-Content $Log
    }
}
~~~

~~~powershell
pwsh -NoProfile -File .\clean-old-files.ps1 -Path .\t -MaxCount 3; "exit $LASTEXITCODE"
(Get-ChildItem .\t -File).Count
pwsh -NoProfile -File .\clean-old-files.ps1 -Path .\t -MaxCount 3 -Force; "exit $LASTEXITCODE"
(Get-Content .\clean.log).Count
~~~

~~~text الناتج (7.7 و 5.1)
5 files older than 14 days (0 MB)
Refusing: 5 files is more than -MaxCount 3. Check the path or add -Force.
exit 1
5
5 files older than 14 days (0 MB)
exit 0
5
~~~

**ليه بيشتغل:** الفحص بيحصل بعد ما العدد يتحسب وقبل أي مسح، فالرفض مبيسيبش فولدر نص ممسوح. [[exit 1]] بيدّي كود يقدر Task Scheduler أو سكربت تاني يشوفه. و [[@(...)]] حوالين [[$old]] بيخلي [[.Count]] صح حتى لو ملف واحد. وكل سطر في الـ log بيتكتب **بعد** ما المسح ينجح، فاللي في الـ log اتمسح فعلًا. شكل السطر: [[C:\Users\student\lab\t\old1.log]] وبعده tab والحجم ([[3]] بايت) وبعده tab والتاريخ.

**مشكلتين ظهروا في أول تشغيل:**
- السطر كان [[[string]$Log = (Join-Path $PSScriptRoot 'clean.log')]] جوه [[param()]]. في 5.1 مع [[-File]] والسكربت advanced ([[CmdletBinding]])، [[$PSScriptRoot]] فاضي جوه [[param()]]، فطلع [[Cannot bind argument to parameter 'Path' because it is an empty string.]] والكود ١ حتى مع [[-Force]]. في 7.7 كان شغال. الحل اللي فوق: القيمة الافتراضية جوه جسم السكربت.
- الـ format كان بين علامات تنصيص مفردة [[']]، فـ [[$__btt]] اتكتب حرفيًا في الملف بدل tab. الـ backtick بيشتغل جوه [["]] بس.

**الغلطة الشائعة:** [[-MaxCount]] كبير قوي «عشان ميزعجش»: الهدف إنه يمسك غلطة زي [[-Path C:\]] أو [[-Filter *]] بدل [[*.log]]، فخليه قريب من العدد الطبيعي عندك.` },
          ],
          flag: "script",
          deep: {
            why: "اللوجات والملفات المؤقتة وفولدرات الباك أب بتكبر لحد ما الديسك يتملي في يوم وكل حاجة توقف. سكربت تنضيف بيشتغل كل يوم من Task Scheduler بيمنع ده. بس سكربت مسح غلطة واحدة فيه بتمسح حاجات مهمة، عشان كده مبني بحواجز: Path إجباري، و Filter، و WhatIf.",
            how: R`[[LastWriteTime]] آخر تعديل، وده الأنسب للوجات. فيه كمان [[CreationTime]] (وقت ما الملف اتعمل على الجهاز ده، وبيتغيّر لو اتنسخ) و [[LastAccessTime]] (ويندوز غالبًا مش بيحدّثه).

[[-Filter]] أسرع من [[Where-Object Name -like]] لأن الفلترة بتحصل في نظام الملفات نفسه. ولو محتاج كذا نوع: شيل [[-Filter]] وحط [[-Include *.log, *.tmp]] (بيشتغل مع [[-Recurse]]).

الحجم: [[Measure-Object]] على لستة فاضية بيرجع Sum فاضي، و [[$null / 1MB]] بتطلع 0، فمفيش error لو مفيش ملفات. و [[$old | Remove-Item]] على لستة فاضية مش بيعمل حاجة.

الـ [[-Verbose]] مكتوبة على Remove-Item نفسه: في تجربتي، [[-Verbose]] على السكربت مخلّاش Remove-Item يطبع أسامي الملفات، لازم تتكتب عليه هو.

الفولدرات الفاضية اللي بتفضل بعد المسح: [[Get-ChildItem $Path -Directory -Recurse | Where-Object { -not (Get-ChildItem $_.FullName -Force) } | Remove-Item]]، وده يتعمل بحذر برضه.

في Task Scheduler: اكتب الـ arguments كاملة ومن غير [[-WhatIf]]، بعد ما جربته بإيدك.`,
            when: "لوجات تطبيق، فولدر backups (احتفظ بآخر ٣٠ يوم)، فولدرات temp لبرامج بتسيب ملفات، Downloads القديمة.",
            mistakes: R`تشغّله بـ [[-Path]] غلط أو فاضي. أو تنسى [[-Filter]] وتسيب الافتراضي [[*]] على فولدر فيه حاجات مهمة. أو تستخدم [[-Days 0]] وانت فاكره «ولا حاجة» وهو معناه «كل حاجة اتعدلت قبل دلوقتي». أو تحطه في Task Scheduler قبل ما تجربه بـ [[-WhatIf]] على الفولدر الحقيقي.`
          },
          teach: R`## الفكرة

السكربت بيحسب تاريخ فاصل (النهارده ناقص كذا يوم)، ويجمع الملفات اللي آخر تعديل عليها قبله، ويطبع عددهم وحجمهم، وبعدين يمسحهم. هنمشي عليه بالترتيب، وبعدين على الـ solCode اللي بيجهّز فولدر التجربة.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١ (الناتج واحد)، في فولدر اسمه [[clean dir]] اتعمل بالـ solCode، والتاريخ يوم التجربة كان 6 أكتوبر 2026.

---

## الجزء ١: الرأس والحواجز

### [[[CmdletBinding(SupportsShouldProcess)]]]

بيخلي السكربت ياخد [[-WhatIf]]، وده بيوصل لـ [[Remove-Item]] جواه لوحده. فـ [[-WhatIf]] = «قولّي هتمسح إيه، ومتمسحش».

### الـ parameters

~~~powershell
param(
    [Parameter(Mandatory)]
    [string]$Path,
    [int]$Days = 14,
    [string]$Filter = "*.log"
)
~~~

| السطر | معناه |
|---|---|
| [[[Parameter(Mandatory)]]] | الـ parameter اللي تحته **إجباري** |
| [[[string]$Path]] | الفولدر، ومن غير قيمة افتراضية عن قصد |
| [[[int]$Days = 14]] | رقم صحيح: عدد الأيام |
| [[[string]$Filter = "*.log"]] | نوع الملفات. [[*]] يعني «أي حاجة»، فـ [[*.log]] = أي ملف آخره [[.log]] |

ليه [[$Path]] إجباري؟ سكربت بيمسح ميصحش يشتغل على «الفولدر الحالي» لمجرد إنك نسيت تكتب المسار. لو نسيته في الترمنال هيسألك عليه، ولو التشغيل non-interactive (زي Task Scheduler) بيفشل:

~~~text pwsh -NonInteractive -c '.\clean-old-files.ps1'
clean-old-files.ps1: Cannot process command because of one or more missing mandatory parameters: Path.
~~~

---

## الجزء ٢: التاريخ الفاصل

### [[$cutoff = (Get-Date).AddDays(-$Days)]]

- [[(Get-Date)]]: دلوقتي. الأقواس عشان يتنفّذ الأول ونستخدم الناتج.
- [[.AddDays(...)]]: method بتزوّد أيام. وبرقم سالب بتطرح.
- [[-$Days]]: [[$Days]] بالسالب، يعني [[-14]].

~~~text (Get-Date).AddDays(-14) يوم التجربة
2026-09-22 10:09
~~~

أي ملف آخر تعديل عليه قبل اللحظة دي هيتمسح.

---

## الجزء ٣: الملفات القديمة

~~~powershell
$old = Get-ChildItem $Path -Filter $Filter -File -Recurse |
    Where-Object LastWriteTime -lt $cutoff
~~~

### [[Get-ChildItem $Path -Filter $Filter -File -Recurse]]

| الحتة | معناها |
|---|---|
| [[-Filter $Filter]] | الأسامي اللي على الشكل ده بس ([[*.log]]) |
| [[-File]] | ملفات، مش فولدرات |
| [[-Recurse]] | ادخل كل الفولدرات اللي تحته كمان |

في فولدر التجربة رجّع ٣ ([[keep.txt]] اتشال لأنه مش log):

~~~text الناتج
Name     LastWriteTime
----     -------------
new.log  10/6/2026 10:09:48 AM
old1.log 9/16/2026 10:09:48 AM
old2.log 9/16/2026 10:09:48 AM
~~~

### [[Where-Object LastWriteTime -lt $cutoff]]

[[-lt]] يعني less than: سيب بس اللي تاريخه **أقل من** (يعني قبل) [[$cutoff]]. فـ [[new.log]] (النهارده) اتشال، وفضل [[old1.log]] و [[old2.log]] (من ٢٠ يوم) في [[$old]].

---

## الجزء ٤: الحجم قبل المسح

### [[$mb = [math]::Round(($old | Measure-Object Length -Sum).Sum / 1MB, 2)]]

من جوه لبرة:

1. [[$old | Measure-Object Length -Sum]]: اجمع خانة [[Length]] (حجم الملف بالـ byte) لكل الملفات.
2. [[( ... ).Sum]]: خد المجموع من النتيجة.
3. [[/ 1MB]]: حوّله ميجا. [[1MB]] عند PowerShell = [[1048576]] byte.
4. [[[math]::Round( ..., 2)]]: قرّب لرقمين بعد العلامة.

على الـ ٣ ملفات اللي فوق المجموع كان ٩ byte (كل ملف فيه [[x]] وسطر جديد = ٣ byte)، فـ [[9 / 1MB]] مقرّبة لرقمين = [[0]]. ولو مفيش ولا ملف، [[.Sum]] بترجع فاضية و [[$null / 1MB]] = [[0]] من غير error.

### [[Write-Host "$($old.Count) files older than $Days days ($mb MB)"]]

[[$($old.Count)]]: الـ [[$( )]] لازمة عشان [[.Count]] تتحسب جوه النص. أما [[$Days]] و [[$mb]] متغيرات بسيطة فبتتحط على طول.

~~~text الناتج
2 files older than 14 days (0 MB)
~~~

---

## الجزء ٥: [[$old | Remove-Item -Verbose]]

ابعت اللستة لـ [[Remove-Item]] يمسحها، و [[-Verbose]] يطبع سطر لكل ملف. ولو اللستة فاضية مش بيعمل حاجة.

### بـ [[-WhatIf]]

~~~text .\clean-old-files.ps1 -Path . -WhatIf
2 files older than 14 days (0 MB)
What if: Performing the operation "Remove File" on target "...\clean dir\old1.log".
What if: Performing the operation "Remove File" on target "...\clean dir\sub\old2.log".
~~~

### من غير [[-WhatIf]]

~~~text الناتج
2 files older than 14 days (0 MB)
VERBOSE: Performing the operation "Remove File" on target "...\clean dir\old1.log".
VERBOSE: Performing the operation "Remove File" on target "...\clean dir\sub\old2.log".
~~~

اللي فضل: [[keep.txt]] (قديم بس مش log) و [[new.log]] (log بس جديد). والتشغيلة التالتة طبعت [[0 files older than 14 days (0 MB)]].

---

## الـ solCode: تجهيز فولدر التجربة

~~~powershell
New-Item -ItemType Directory cleanup-test\sub -Force | Out-Null
Set-Location cleanup-test
"x" | Set-Content new.log, old1.log, sub\old2.log, keep.txt
foreach ($f in "old1.log", "sub\old2.log", "keep.txt") {
    (Get-Item $f).LastWriteTime = (Get-Date).AddDays(-20)
}
..\clean-old-files.ps1 -Path . -WhatIf
..\clean-old-files.ps1 -Path .
~~~

| السطر | بيعمل إيه |
|---|---|
| [[New-Item ... cleanup-test\sub -Force]] | الفولدر و [[sub]] جواه مرة واحدة. [[-Force]] يعمل الأب لو مش موجود ومش يزعل لو موجود |
| [[Set-Location cleanup-test]] | ادخله |
| [["x" | Set-Content a, b, c]] | اكتب [[x]] في كل الملفات دي (بيعملهم لو مش موجودين) |
| [[(Get-Item $f).LastWriteTime = ...]] | غيّر تاريخ آخر تعديل بإيدك لـ ٢٠ يوم فاتوا، عشان نجرّب من غير ما نستنى |
| [[..\clean-old-files.ps1]] | [[..]] يعني الفولدر اللي فوق، لأن السكربت هناك |
| [[-Path .]] | [[.]] الفولدر الحالي، مكتوب صريح |

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[[Parameter(Mandatory)]]] | ميمسحش في مكان مش مكتوب |
| ٢ | [[(Get-Date).AddDays(-$Days)]] | التاريخ الفاصل |
| ٣ | [[-Filter -File -Recurse]] | النوع ده بس، في كل الفولدرات |
| ٤ | [[Where-Object LastWriteTime -lt]] | الأقدم بس |
| ٥ | [[Measure-Object Length -Sum]] | هتوفّر قد إيه |
| ٦ | [[Remove-Item -Verbose]] | امسح واطبع |

افتكر: [[-WhatIf]] على الفولدر الحقيقي قبل أي تشغيل حقيقي أو Task Scheduler، و [[-Days 0]] معناها «كل حاجة»، مش «ولا حاجة».`,
          lines: [
            R`advanced script بـ [[SupportsShouldProcess]]: بيدّي السكربت [[-WhatIf]] و [[-Confirm]]، والقيمة بتوصل لوحدها لـ [[Remove-Item]] تحت. ده أهم سطر في سكربت بيمسح: شغّله بـ [[-WhatIf]] الأول وشوف هيمسح إيه قبل ما تمسح بجد.`,
            R`بداية الـ parameters: الفولدر والمدة ونوع الملفات بيتبعتوا من برّه، زي [[.\clean-old-files.ps1 -Path .\logs -Days 30]]، فنفس السكربت ينفع لأي فولدر من غير تعديل.`,
            R`[[Parameter(Mandatory)]] بيخلي الـ parameter اللي تحته إجباري: لو شغّلت السكربت من غير [[-Path]] هيسألك عليه بدل ما يكمّل. ومفيش قيمة افتراضية عمدًا، لأن سكربت مسح بيشتغل على «الفولدر الحالي» من غير ما تقصد ممكن يمسح حاجات مهمة.`,
            R`[[Path]] الفولدر اللي هيدوّر فيه (هو والفولدرات اللي جواه). نوعه [[string]] والفاصلة بتفصله عن اللي بعده.`,
            R`[[Days]] نوعه [[int]]، فلو بعت [[-Days abc]] السكربت هيرفض قبل ما يبدأ بدل ما يمسح بحسبة غلط، ولو بعت [[3.7]] هيتقرّب لـ 4. الافتراضي 14 يوم.`,
            R`[[Filter]] نوع الملفات اللي تتمسح، والافتراضي [[*.log]] بس، فالسكربت ميقربش من باقي الملفات إلا لو طلبت ده صريح.`,
            R`قفلة [[param(]].`,
            R`[[(Get-Date)]] بين أقواس عشان يتنفّذ الأول ويرجّع object تاريخ، وبعدين [[AddDays(-$Days)]] بترجع بيه لورا عدد الأيام، فالناتج «النهارده من 14 يوم» بنفس الساعة. أي ملف آخر تعديل عليه قبل اللحظة دي يعتبر قديم.`,
            R`[[-Filter]] بيتبعت لنظام الملفات نفسه فهو أسرع من فلترة بعدين، و [[-File]] بيستبعد الفولدرات، و [[-Recurse]] بيدخل كل الفولدرات اللي جوه. خلي بالك: في Windows PowerShell 5.1 [[-Filter *.log]] ممكن يمسك كمان ملف زي [[b.logx]] (عيب قديم في ويندوز مع الامتدادات اللي 3 حروف)، وفي 7 لأ. و [[|]] في آخر السطر بيكمّل الأمر على السطر اللي بعده.`,
            R`[[Where-Object]] بيسيب بس الملفات اللي خاصية [[LastWriteTime]] (آخر تعديل) بتاعتها أقل من ([[-lt]]) التاريخ الفاصل، يعني أقدم منه. والنتيجة كلها بتتحفظ في [[$old]] قبل ما أي حاجة تتمسح.`,
            R`[[Measure-Object Length -Sum]] بيجمع خاصية [[Length]] (الحجم بالبايت) لكل الملفات، و [[.Sum]] بيطلّع المجموع. القسمة على [[1MB]] (يعني 1048576) بتحوّله ميجا، و [[[math]::Round(..., 2)]] بيقرّبه لرقمين بعد العلامة. ولو مفيش ملفات المجموع بيبقى فاضي والنتيجة 0.`,
            R`بيطبع ملخص قبل المسح: [[$( )]] جوه النص عشان [[$old.Count]] يتحسب، من غيرها كان هيطبع محتوى [[$old]] وبعده كلمة [[.Count]]. الرقم ده بيساعدك تكتشف بدري لو الفلتر مسك عدد مش متوقع.`,
            R`بيبعت الملفات واحد واحد في الـ pipe لـ [[Remove-Item]]، وهو بيربط كل object بالمسار بتاعه زي ما هو (الأقواس المربعة في الاسم مش مشكلة). [[-Verbose]] بيطبع سطر لكل ملف بيتمسح عشان يبقى عندك سجل. والمسح ده نهائي، مش بيروح الـ Recycle Bin.`
          ],
          sol: R`جربته بالظبط كده في PowerShell 7.6 و 5.1، في فولدر اسمه فيه مسافة ([[clean dir]]): [[-WhatIf]] طبع [[2 files older than 14 days (0 MB)]] وبعدين [[What if: Performing the operation "Remove File" on target "...\old1.log".]] ونفس السطر لـ [[sub\old2.log]]، والملفات لسه موجودة. من غير WhatIf طبع نفس الملخص وبعدين [[VERBOSE: Performing the operation "Remove File" on target ...]] للملفين، وفضل [[new.log]] (جديد) و [[keep.txt]] (قديم بس مش log). والتشغيلة التالتة طبعت [[0 files older than 14 days (0 MB)]] من غير error.

لو شغلته من غير [[-Path]] هيسألك عليه، ولو التشغيل non-interactive (Task Scheduler) هيفشل برسالة missing mandatory parameters بدل ما يمسح في المكان الغلط، وده المطلوب.`,
          solCode: R`# شغّله من الفولدر اللي فيه clean-old-files.ps1
New-Item -ItemType Directory cleanup-test\sub -Force | Out-Null
Set-Location cleanup-test
"x" | Set-Content new.log, old1.log, sub\old2.log, keep.txt
foreach ($f in "old1.log", "sub\old2.log", "keep.txt") {
    (Get-Item $f).LastWriteTime = (Get-Date).AddDays(-20)
}
..\clean-old-files.ps1 -Path . -WhatIf
..\clean-old-files.ps1 -Path .`
        },
        {
          cmd: "disk-report.ps1",
          title: "تقرير مساحة الديسكات مع تحذير",
          desc: R`سكربت بيطلع لكل درايف (C: و D: ...) المساحة الكلية والفاضية بالجيجا ونسبة الفاضي، ويعرضهم جدول، ويحفظهم CSV، ويطلع تحذير لأي درايف الفاضي فيه أقل من نسبة معينة.

[[Get-PSDrive -PSProvider FileSystem]] بيجيب الدرايفات اللي فيها ملفات (من غير Env: و HKCU: وغيرهم)، وكل واحد فيه [[Used]] و [[Free]] بالبايت. الفلتر بيشيل [[Temp]] (درايف بيعمله PowerShell 7 لفولدر الـ TEMP، مش ديسك حقيقي) وأي درايف حجمه صفر (زي DVD فاضي). وجوه [[ForEach-Object]] بنعمل [[[PSCustomObject]]] لكل درايف بالأرقام بعد ما نحوّلها جيجا بـ [[/ 1GB]] ونقرّبها بـ [[[math]::Round]].

[[$report | Format-Table -AutoSize]] للعرض بس، و [[Export-Csv]] على [[$report]] نفسه (مش على ناتج Format-Table، درس Export-Csv). وفي الآخر [[Write-Warning]] بالأصفر لكل درايف تحت [[-WarnPercent]] (افتراضيًا 15%). المقابل في لينكس [[df -h]].`,
          example: R`param(
    [int]$WarnPercent = 15,
    [string]$CsvPath = (Join-Path $PSScriptRoot "disk-report.csv")
)

$report = Get-PSDrive -PSProvider FileSystem |
    Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 } |
    ForEach-Object {
        $total = $_.Used + $_.Free
        [PSCustomObject]@{
            Drive   = $_.Name
            TotalGB = [math]::Round($total / 1GB, 1)
            FreeGB  = [math]::Round($_.Free / 1GB, 1)
            FreePct = [math]::Round($_.Free / $total * 100, 1)
        }
    }

$report | Format-Table -AutoSize
$report | Export-Csv $CsvPath -NoTypeInformation
foreach ($d in $report | Where-Object FreePct -lt $WarnPercent) {
    Write-Warning "Drive $($d.Drive) has only $($d.FreePct)% free"
}`,
          try: R`شغّله بـ [[-WarnPercent 50]] عشان تشوف التحذير، وافتح disk-report.csv. وبعدين زوّد عمود UsedGB.`,
          practice: [
            { lvl: 'سريع', t: R`شغّله بـ [[-WarnPercent 100]].`, done: R`فيه سطر [[WARNING]] لكل درايف في الجدول (أي درايف مش فاضي ١٠٠٪)، وعددهم بيساوي عدد صفوف [[disk-report.csv]] من غير سطر العناوين. (في 7.7 هتلاقي تحذير زيادة عن [[-NoTypeInformation]] مالوش دعوة بالدرايفات، والحل بيشرحه.)`, sol: R`~~~powershell
pwsh -NoProfile -File .\disk-report.ps1 -WarnPercent 100
@(Import-Csv .\disk-report.csv).Count
~~~

~~~text الناتج (5.1؛ الأرقام متغيّرة)
Drive TotalGB FreeGB FreePct
----- ------- ------ -------
C       301.2   54.8    18.2
D       629.2  132.4      21
E       953.6    9.9       1
WARNING: Drive C has only 18.2% free
WARNING: Drive D has only 21% free
WARNING: Drive E has only 1% free
3
~~~

~~~text الناتج (7.7)
Drive TotalGB FreeGB FreePct
----- ------- ------ -------
C      301.20  54.80   18.20
D      629.20 132.40   21.00
E      953.60   9.90    1.00
WARNING: Parameter 'NoTypeInformation' is obsolete. This parameter is obsolete and has no effect. The default behavior is to not include type information. Use -IncludeTypeInformation to include type information.
WARNING: Drive C has only 18.2% free
WARNING: Drive D has only 21% free
WARNING: Drive E has only 1% free
3
~~~

**قراءة الناتج:** في 5.1 ٣ تحذيرات = ٣ صفوف في الـ CSV. في 7.7 فيه تحذير رابع مالوش دعوة بالدرايفات: [[-NoTypeInformation]] اتلغى في 7 وبقى بيطبع تحذير، فالعدد بقى ٤ قدام ٣. لو عايز السكربت نضيف في الاتنين، بدّل سطر الـ Export بـ splat:

~~~powershell
$csvArgs = @{ Path = $CsvPath }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$report | Export-Csv @csvArgs
~~~

**ليه كل الدرايفات طلعت:** [[-WarnPercent 100]] معناه «حذّر لو الفاضي أقل من ١٠٠٪»، وأي درايف عليه ملفات أقل من ١٠٠٪. و [[Temp]] (درايف PowerShell 7 بيشاور على فولدر TEMP) مستبعد بـ [[$_.Name -ne "Temp"]]، فـ 7 و 5.1 طلّعوا نفس الـ ٣ درايفات. و 7.7 بيعرض الأرقام العشرية في الجدول بخانتين ([[18.20]]) لكن الـ CSV فيه [[18.2]] زي 5.1.

**الغلطة الشائعة:** تعدّ سطور [[WARNING]] عشان تعرف كام درايف فيه مشكلة: أي تحذير تاني (زي obsolete هنا) هيتحسب. اعتمد على البيانات ([[$report | Where-Object FreePct -lt ...]]) مش على الشاشة.` },
            { lvl: 'تطبيق', t: R`ضيف عمود [[UsedGB]]، ورتّب الجدول والـ CSV بـ [[FreePct]] من الأقل للأكتر.`, done: R`الـ CSV فيه ٥ أعمدة، وأول صف هو الدرايف الأقل مساحة فاضية، و [[TotalGB]] بيساوي [[UsedGB + FreeGB]] بفرق تقريب ٠.١ بالكتير.`, sol: R`~~~powershell
$report = Get-PSDrive -PSProvider FileSystem |
    Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 } |
    ForEach-Object {
        $total = $_.Used + $_.Free
        [PSCustomObject]@{
            Drive   = $_.Name
            TotalGB = [math]::Round($total / 1GB, 1)
            UsedGB  = [math]::Round($_.Used / 1GB, 1)
            FreeGB  = [math]::Round($_.Free / 1GB, 1)
            FreePct = [math]::Round($_.Free / $total * 100, 1)
        }
    } | Sort-Object FreePct
~~~

~~~text الـ CSV (5.1؛ الأرقام متغيّرة)
"Drive","TotalGB","UsedGB","FreeGB","FreePct"
"E","953.6","943.7","9.9","1"
"C","301.2","246.4","54.8","18.2"
"D","629.2","496.8","132.4","21"
~~~

**ليه بيشتغل:** [[Sort-Object FreePct]] بعد الـ [[ForEach-Object]] بيرتب الكائنات الجاهزة من الأقل للأكتر، فـ E (١٪) أول صف، والجدول والـ CSV الاتنين جايين من نفس [[$report]] فبنفس الترتيب. اتحسب [[TotalGB - UsedGB - FreeGB]] لكل صف: الفرق كان بين [[-0.1]] و [[0.0]]، وده من التقريب لرقم عشري واحد في كل عمود لوحده (في 7.7 C طلع 246.5 مستخدم والفرق -0.1).

**الغلطة الشائعة:** تحسب [[UsedGB]] من [[TotalGB - FreeGB]] بعد التقريب: الخطأ بيتجمّع. احسب كل عمود من البايتات الأصلية زي فوق.` },
            { lvl: 'تحدي', t: R`خلي التقرير تاريخ: ضيف عمود [[Date]] واكتب بـ [[Export-Csv -Append]] بدل ما تكتب فوق الملف، وقبل الكتابة اقرا آخر تشغيلة واطبع لكل درايف الفرق في [[FreeGB]].`, done: R`بعد تشغيلتين الـ CSV فيه سطر عناوين واحد بس وصفوف بعدد الدرايفات مرتين، والتشغيلة التانية بتطبع سطر فرق لكل درايف (حتى لو ٠)، وأول تشغيلة خالص بتقول إن مفيش تاريخ تقارن بيه بدل ما تقع.`, sol: R`~~~powershell
# disk-report.ps1 بالتاريخ
param([int]$WarnPercent = 15, [string]$CsvPath = (Join-Path $PSScriptRoot "disk-history.csv"))
$now = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
$report = Get-PSDrive -PSProvider FileSystem |
    Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 } |
    ForEach-Object {
        $total = $_.Used + $_.Free
        [PSCustomObject]@{
            Date = $now; Drive = $_.Name
            TotalGB = [math]::Round($total / 1GB, 1); UsedGB = [math]::Round($_.Used / 1GB, 1)
            FreeGB = [math]::Round($_.Free / 1GB, 1); FreePct = [math]::Round($_.Free / $total * 100, 1)
        }
    } | Sort-Object FreePct
# آخر تشغيلة قبل ما نكتب الجديدة
$prev = @()
if (Test-Path $CsvPath) {
    $hist = @(Import-Csv $CsvPath)
    $lastDate = ($hist | Select-Object -Last 1).Date
    $prev = @($hist | Where-Object Date -eq $lastDate)
}
$report | Format-Table -AutoSize
if (-not $prev) { "No history yet in $(Split-Path $CsvPath -Leaf), nothing to compare." }
foreach ($d in $report) {
    $p = $prev | Where-Object Drive -eq $d.Drive
    if ($p) { '{0}: {1:+0.0;-0.0;0.0} GB free since {2}' -f $d.Drive, ($d.FreeGB - [double]$p.FreeGB), $p.Date }
}
$csvArgs = @{ Path = $CsvPath; Encoding = 'utf8'; Append = $true }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$report | Export-Csv @csvArgs
~~~

~~~text تشغيلتين ورا بعض (7.7 و 5.1؛ الجدول محذوف والأوقات متغيّرة)
No history yet in disk-history.csv, nothing to compare.

E: 0.0 GB free since 2026-12-23 14:20:31
C: 0.0 GB free since 2026-12-23 14:20:31
D: 0.0 GB free since 2026-12-23 14:20:31

سطور العناوين: 1، صفوف البيانات: 6
~~~

**ليه بيشتغل:** [[-Append]] بيكتب سطر العناوين أول مرة بس (لما الملف مش موجود)، وبعدها صفوف بس، فبعد تشغيلتين: عنوان واحد و ٣ × ٢ = ٦ صفوف. القراية بتحصل **قبل** الكتابة، و [[Select-Object -Last 1]] بيجيب تاريخ آخر تشغيلة، وكل الصفوف اللي بنفس التاريخ هي التشغيلة دي. [[Import-Csv]] بيرجّع كل حاجة نص، فـ [[[double]$p.FreeGB]] قبل الطرح. وأول تشغيلة [[$prev]] فاضي فبيطبع الجملة بدل ما يقع. الفرق كان ٠.٠ لأن الملف اللي اتعمل بين التشغيلتين (١ ميجا) أصغر من التقريب لـ ٠.١ جيجا.

**[[{1:+0.0;-0.0;0.0}]]:** format بـ ٣ أجزاء: للموجب (بعلامة +)، وللسالب، وللصفر.

**الغلطة الشائعة:** تكتب الجديد الأول وبعدين تقرا «آخر تشغيلة»: هتقارن التشغيلة بنفسها، والفرق دايمًا صفر.` },
          ],
          flag: "script",
          deep: {
            why: "الديسك بيتملي بالراحة لحد ما في يوم Docker أو Windows Update أو الـ build يفشل برسالة مش واضحة. تقرير بيشتغل كل يوم ويحذرك تحت ١٥٪ بيوفّر عليك اليوم ده، ونفس السكربت بيشتغل على سيرفرات ويندوز.",
            how: R`ليه [[Get-PSDrive]] ومش [[Get-Volume]] أو [[Get-CimInstance Win32_LogicalDisk]]؟ الاتنين دول ويندوز بس، و Get-PSDrive شغال في 5.1 و 7 وعلى لينكس كمان (هناك بيطلع درايف واحد اسمه [[/]]). لو محتاج تفاصيل زي نوع الديسك أو اسم الـ volume: [[Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"]] بيرجع الديسكات المحلية بس، وفيه [[Size]] و [[FreeSpace]] و [[VolumeName]].

[[Used]] بيبقى فاضي ([[$null]]) لدرايفات زي DVD من غير CD أو درايف شبكة مش متوصل، و [[$null + $null]] بيطلع [[$null]] و [[$null -gt 0]] False، فالفلتر بيشيلهم.

[[$_.Free / $total * 100]] النسبة، و [[[math]::Round(x)]] من غير رقم تاني بيقرّب لأقرب رقم صحيح.

الـ CSV الأرقام فيه بنقطة عشرية دايمًا. والجدول على الشاشة ممكن يعرض أرقام عشرية زيادة حسب نسخة PowerShell، ده عرض بس.

عشان يشتغل كل يوم: Register-ScheduledTask (درس لوحده)، ومع [[Start-Transcript]] أو بعت التحذير في إيميل أو webhook بـ [[Invoke-RestMethod]].`,
            when: "جهازك الشخصي قبل ما تسطّب حاجة تقيلة، أو أي سيرفر ويندوز بيشتغل لوحده.",
            mistakes: R`تعمل [[Format-Table]] قبل [[Export-Csv]] فالـ CSV يطلع كلام غريب. أو تقسم على 1000 بدل [[1GB]] (اللي هو 1024 أس 3) فالأرقام متطابقش Explorer. أو تنسى فلتر الدرايفات اللي حجمها صفر فيطلع error قسمة على صفر.`
          },
          teach: R`## الفكرة

السكربت بيجيب الدرايفات، ويحسب لكل واحد الحجم الكلي والفاضي بالجيجا ونسبة الفاضي، ويطلّعهم جدول، ويحفظهم CSV، ويحذّر عن أي درايف تحت النسبة. هنمشي عليه بالترتيب: الـ parameters، والـ pipeline اللي بيعمل التقرير، والعرض والحفظ والتحذير.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١ عليه ٣ ديسكات (C و D و E).

---

## الجزء ١: الـ parameters

~~~powershell
param(
    [int]$WarnPercent = 15,
    [string]$CsvPath = (Join-Path $PSScriptRoot "disk-report.csv")
)
~~~

- [[[int]$WarnPercent = 15]]: نسبة التحذير، رقم صحيح.
- [[$PSScriptRoot]]: الفولدر اللي ملف السكربت فيه. فالـ CSV بيتحفظ جنب السكربت، مهما كنت واقف فين.
- الأقواس حوالين [[Join-Path]] لازمة عشان القيمة الافتراضية أمر لازم يتنفّذ.

---

## الجزء ٢: التقرير

### الخطوة ١: [[Get-PSDrive -PSProvider FileSystem]]

[[Get-PSDrive]] بيجيب كل «الدرايفات» اللي PowerShell شايفها، ومنها حاجات مش ديسكات زي [[Env:]] و [[HKCU:]]. و [[-PSProvider FileSystem]] يعني اللي فيها ملفات وفولدرات بس. و [[Used]] و [[Free]] بالـ byte:

~~~text Get-PSDrive -PSProvider FileSystem في PowerShell 7.6
Name         Used        Free
----         ----        ----
C    275780575232 47749156864
D    611955380224 63673589760
E    971412189184 52506542080
Temp 275780575232 47749156864
~~~

[[Temp]] ده مش ديسك: PowerShell 7 بيعمله لوحده وبيشاور على فولدر الـ TEMP ([[C:\Users\ali\AppData\Local\Temp\]])، فأرقامه هي أرقام C بالظبط. في 5.1 مش موجود أصلًا.

### الخطوة ٢: الفلتر

~~~powershell
Where-Object { $_.Name -ne "Temp" -and ($_.Used + $_.Free) -gt 0 }
~~~

- [[{ }]] scriptblock: شرط بيتنفّذ لكل درايف، و [[$_]] هو الدرايف اللي عليه الدور.
- [[$_.Name -ne "Temp"]]: الاسم مش Temp.
- [[-and]]: والشرط التاني كمان لازم يبقى صح.
- [[($_.Used + $_.Free) -gt 0]]: الحجم الكلي أكبر من صفر ([[-gt]] = greater than). ده بيشيل درايف DVD فاضي أو شبكة مش متوصلة، اللي [[Used]] بتاعهم فاضي. ومن غيره هيحصل قسمة على صفر تحت.

### الخطوة ٣: صف لكل درايف

~~~powershell
ForEach-Object {
    $total = $_.Used + $_.Free
    [PSCustomObject]@{
        Drive   = $_.Name
        TotalGB = [math]::Round($total / 1GB, 1)
        FreeGB  = [math]::Round($_.Free / 1GB, 1)
        FreePct = [math]::Round($_.Free / $total * 100, 1)
    }
}
~~~

[[ForEach-Object]] بينفّذ اللي بين [[{ }]] لكل درايف. وجواه:

- [[$total]]: الكلي = المستخدم + الفاضي.
- [[[PSCustomObject]@{ ... }]]: اعمل object جديد بالخانات اللي انت عايزها. ده «صف» في التقرير، وكل مفتاح بيبقى عمود، وبنفس الترتيب اللي كتبته.

نحسب صف C بإيدنا:

| العمود | الحساب | النتيجة |
|---|---|---|
| [[$total]] | [[275780575232 + 47749156864]] | [[323529732096]] byte |
| [[TotalGB]] | [[323529732096 / 1GB]] مقرّبة لرقم عشري | [[301.3]] |
| [[FreeGB]] | [[47749156864 / 1GB]] | [[44.5]] |
| [[FreePct]] | [[47749156864 / 323529732096 * 100]] = [[14.7588...]] مقرّبة لرقم عشري واحد | [[14.8]] |

و [[1GB]] عند PowerShell = [[1073741824]] (يعني 1024×1024×1024)، وده نفس حساب Explorer. و [[[math]::Round(x, 1)]] بيقرّب لرقم عشري واحد. والنسبة بالذات لازم تتقرّب لرقم عشري مش لرقم صحيح: لو [[[math]::Round(x)]] كانت خلت [[14.76]] تبقى [[15]]، والتحذير تحت كان هيفوّت C مع إن الفاضي فيه أقل من 15٪.

### [[$report = ...]]

كل الصفوف اللي طلعت من [[ForEach-Object]] بتتجمع في [[$report]] كلستة.

---

## الجزء ٣: العرض والحفظ والتحذير

### [[$report | Format-Table -AutoSize]]

اعرضهم جدول، و [[-AutoSize]] يظبط عرض الأعمدة على قد الكلام:

~~~text الناتج في PowerShell 7.6
Drive TotalGB FreeGB FreePct
----- ------- ------ -------
C      301.30  44.50   14.80
D      629.20  59.30    9.40
E      953.60  48.90    5.10
~~~

و 5.1 بيكتب نفس الأرقام من غير الأصفار الزيادة ([[301.3]] و [[14.8]]). ده عرض بس، الأرقام نفسها واحدة.

### [[$report | Export-Csv $CsvPath -NoTypeInformation]]

احفظ اللستة (مش الجدول) في CSV. و [[-NoTypeInformation]] بتمنع 5.1 من إنه يكتب سطر [[#TYPE ...]] في أول الملف (7 مش بيكتبه أصلًا). الملف طلع واحد في الاتنين:

~~~text disk-report.csv
"Drive","TotalGB","FreeGB","FreePct"
"C","301.3","44.5","14.8"
"D","629.2","59.3","9.4"
"E","953.6","48.9","5.1"
~~~

### التحذير

~~~powershell
foreach ($d in $report | Where-Object FreePct -lt $WarnPercent) {
    Write-Warning "Drive $($d.Drive) has only $($d.FreePct)% free"
}
~~~

- [[$report | Where-Object FreePct -lt $WarnPercent]]: الصفوف اللي نسبة الفاضي فيها أقل من الحد.
- [[foreach ($d in ...)]]: لكل واحد منهم.
- [[Write-Warning]]: سطر أصفر قدامه [[WARNING:]].
- [[$($d.Drive)]]: الـ [[$( )]] لازمة عشان [[.Drive]] تتحسب جوه النص.

بالافتراضي (15):

~~~text الناتج
WARNING: Drive C has only 14.8% free
WARNING: Drive D has only 9.4% free
WARNING: Drive E has only 5.1% free
~~~

C طلع لأن [[14.8 -lt 15]] صح. ولو كنا قرّبنا لرقم صحيح كان هيبقى [[15]]، و [[15 -lt 15]] غلط، فالتحذير مكانش هيطلع.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[Get-PSDrive -PSProvider FileSystem]] | الدرايفات اللي فيها ملفات، بالـ byte |
| ٢ | [[Where-Object { ... }]] | من غير Temp ومن غير اللي حجمها صفر |
| ٣ | [[[PSCustomObject]@{ ... }]] | صف بالأعمدة اللي انت عايزها |
| ٤ | [[/ 1GB]] و [[[math]::Round]] | أرقام تتقري |
| ٥ | [[Format-Table]] | للشاشة بس |
| ٦ | [[Export-Csv]] على [[$report]] | الملف من البيانات، مش من الجدول |
| ٧ | [[Write-Warning]] | الدرايفات اللي تحت الحد |

المقابل في لينكس [[df -h]] (درس «df / du» في تاب Bash).`,
          lines: [
            R`بداية الـ parameters: النسبة ومكان الملف ممكن يتغيّروا من برّه، زي [[.\disk-report.ps1 -WarnPercent 50]].`,
            R`[[WarnPercent]] نوعه [[int]]: أي درايف المساحة الفاضية فيه أقل من النسبة دي هيطلع عليه تحذير، والافتراضي 15%. الـ cast لـ int بيرفض قيمة زي [[abc]] قبل ما السكربت يبدأ.`,
            R`[[CsvPath]] مكان ملف التقرير، والافتراضي ملف اسمه [[disk-report.csv]] جنب السكربت نفسه ([[$PSScriptRoot]] فولدر الـ .ps1)، مش في الفولدر اللي انت واقف فيه. لو نسخت السطر ده في الترمنال مباشرة [[$PSScriptRoot]] بيبقى فاضي و [[Join-Path]] بيرمي «empty string».`,
            R`قفلة [[param(]].`,
            R`[[Get-PSDrive -PSProvider FileSystem]] بيجيب الدرايفات اللي ورا منها ملفات بس (C: و D: ...)، من غير درايفات زي [[Env:]] و [[HKCU:]] اللي PowerShell بيعاملها كدرايفات برضه. كل object فيه [[Name]] و [[Used]] و [[Free]] بالبايت، وبيعدّي في الـ pipe للسطر اللي بعده.`,
            R`[[Where-Object]] بسكربت بلوك: [[$_]] هنا هو الدرايف الحالي. بنشيل [[Temp]] (درايف بيعمله PowerShell 7 بيشاور على فولدر الـ TEMP، مش ديسك حقيقي، ومش موجود في 5.1)، وأي درايف حجمه صفر أو مالوش أرقام زي DVD فاضي، عشان القسمة على الحجم تحت متبقاش على صفر.`,
            R`[[ForEach-Object]] بيشغّل البلوك اللي بعده مرة لكل درايف عدّى من الفلتر، و [[$_]] جواه هو الدرايف ده. وأي حاجة البلوك بيطلّعها بتتجمع، فـ [[$report]] في الآخر هيبقى فيه صف لكل درايف.`,
            R`الحجم الكلي بالبايت: [[Get-PSDrive]] مفيهوش خاصية Size جاهزة، فبنجمع المستخدم والفاضي. بنحسبه في متغير مرة واحدة عشان هنحتاجه في سطرين تحت.`,
            R`[[PSCustomObject]] قبل [[@{ }]] بيحوّل الـ hashtable لـ object حقيقي بخصايص بنفس ترتيب كتابتها. ده اللي بيخلي [[Format-Table]] و [[Export-Csv]] يعرفوا يعملوا منه أعمدة؛ hashtable عادي كان هيطلع عمودين Name و Value بس.`,
            R`عمود [[Drive]]: اسم الدرايف من غير النقطتين، زي [[C]].`,
            R`عمود [[TotalGB]]: [[1GB]] في PowerShell رقم جاهز (1073741824 بايت)، فالقسمة عليه بتحوّل البايت جيجا، و [[[math]::Round(..., 1)]] بيسيب رقم واحد بعد العلامة بدل [[237.8476...]].`,
            R`عمود [[FreeGB]]: المساحة الفاضية بنفس الطريقة، بالجيجا ورقم واحد بعد العلامة.`,
            R`عمود [[FreePct]]: الفاضي على الكلي ضرب 100 يدّي النسبة المئوية. وهو رقم مش نص، فالمقارنة بـ [[-lt]] تحت بتشتغل صح كأرقام.`,
            R`قفلة الـ [[PSCustomObject]]: كده صف درايف واحد خلص وطلع من البلوك.`,
            R`قفلة بلوك [[ForEach-Object]].`,
            R`[[Format-Table -AutoSize]] بيعرض الصفوف جدول وبيظبط عرض كل عمود على أطول قيمة فيه. ده للعرض على الشاشة بس: ناتجه objects تنسيق مش بيانات، وعشان كده [[$report]] نفسه هو اللي بيتحفظ تحت، مش ناتج السطر ده.`,
            R`[[Export-Csv]] بيكتب كل صف سطر في ملف CSV والخصايص أعمدة، فتفتحه في Excel. [[-NoTypeInformation]] بيمنع سطر [[#TYPE]] اللي 5.1 بيحطه في أول الملف؛ في PowerShell 7 ده الافتراضي أصلًا، والـ parameter بيتقبل عشان السكربت يشتغل على الاتنين.`,
            R`[[foreach]] بيلف على الدرايفات اللي [[FreePct]] بتاعها أقل من ([[-lt]]) النسبة. الـ pipeline جوه قوسين الـ [[foreach]] بتتنفّذ الأول وترجّع القايمة المفلترة، و [[$d]] في كل لفة درايف واحد منها.`,
            R`[[Write-Warning]] بيطبع بالأصفر وقبله [[WARNING:]] وبيكمّل عادي. و [[$($d.Drive)]] لازم يبقى بـ [[$( )]] عشان PowerShell يجيب الخاصية؛ [[$d.Drive]] لوحده جوه النص كان هيطبع الـ object كله وبعده [[.Drive]].`,
            R`قفلة الـ [[foreach]].`
          ],
          sol: R`جربته على ويندوز فيه 3 ديسكات بـ [[-WarnPercent 50]]، في PowerShell 7.6 و 5.1: الجدول طلع C و D و E بـ TotalGB و FreeGB و FreePct (أول صف [[C 301.3 44.5 14.8]])، وتحته [[WARNING: Drive C has only 14.8% free]] وسطر لكل درايف. والـ CSV نفسه في الاتنين: [["Drive","TotalGB","FreeGB","FreePct"]] وبعدين [["C","301.3","44.5","14.8"]] وهكذا. الفرق الوحيد في العرض: 7 بيكتب [[301.30]] و [[14.80]] في الجدول، و 5.1 بيكتب [[301.3]] و [[14.8]]. ودرايف Temp ظهر في [[Get-PSDrive]] بتاع 7 بس، والفلتر شاله. من غير [[-WarnPercent]] التحذير بيطلع بس للدرايفات اللي تحت 15%.

UsedGB: زوّد سطر [[UsedGB = [math]::Round($_.Used / 1GB, 1)]] جوه الـ PSCustomObject. ولو عايزه في نص الأعمدة حطه في المكان ده بالظبط، لأن PSCustomObject بيحافظ على الترتيب.`
        },
        {
          cmd: "check-site.ps1",
          title: "اتأكد إن موقعك و البورتات شغالين",
          desc: R`سكربت بيجرّب لستة لينكات ولستة بورتات، ويطبع UP أو DOWN لكل واحد، ويخرج بـ [[exit 1]] لو أي حاجة واقعة، فتقدر تحطه في Task Scheduler أو CI.

للينكات: [[Invoke-WebRequest $url -TimeoutSec 5]] بيطلب الصفحة ويستنى ٥ ثواني بالكتير. لو الرد 200 أو أي نجاح بيكمّل، ولو 404 أو 500 أو مفيش اتصال بيرمي error فيروح للـ catch، وهناك [[$_.Exception.Response.StatusCode.value__]] رقم الـ status لو فيه رد أصلًا. و [[-UseBasicParsing]] لازمة في 5.1 بس (بتمنع تحذير أمان بيوقف السكربت) ومش بتضر في 7. و [[[System.Diagnostics.Stopwatch]::StartNew()]] ساعة إيقاف من .NET بتقيس وقت الرد بالملّي ثانية.

للبورتات: كل عنصر بالشكل [[host:port]]، و [[$hostName, $port = $target -split ':']] بيقطّعه ويحط الجزئين في متغيرين مرة واحدة. والفانكشن [[Test-Port]] بتستخدم [[Test-NetConnection]] لو موجود (ويندوز)، وإلا [[Test-Connection -TcpPort]] (PowerShell 7 على أي نظام). خلي بالك: اللستة بتتبعت [[-Urls a, b]] من جوه PowerShell، لكن من [[pwsh -File]] الفواصل مش بتعمل array (درس param()).`,
          example: R`param(
    $Urls = @("https://example.com", "http://localhost:3000/health"),
    $Ports = @("localhost:5432"),
    [int]$TimeoutSec = 5
)

function Test-Port([string]$HostName, [int]$Port) {
    if (Get-Command Test-NetConnection -ErrorAction SilentlyContinue) {
        Test-NetConnection $HostName -Port $Port -InformationLevel Quiet -WarningAction SilentlyContinue
    } else {
        Test-Connection $HostName -TcpPort $Port -Quiet -TimeoutSeconds 2
    }
}

$down = 0
foreach ($url in $Urls) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    try {
        $res = Invoke-WebRequest $url -TimeoutSec $TimeoutSec -UseBasicParsing
        "UP    {0}  {1}  {2} ms" -f $res.StatusCode, $url, $sw.ElapsedMilliseconds
    } catch {
        $down++
        $code = $_.Exception.Response.StatusCode.value__
        Write-Host ("DOWN  {0}  {1}  {2}" -f $code, $url, $_.Exception.Message) -ForegroundColor Red
    }
}
foreach ($target in $Ports) {
    $hostName, $port = $target -split ':'
    if (Test-Port $hostName $port) { "UP    port $target" }
    else { $down++; Write-Host "DOWN  port $target" -ForegroundColor Red }
}
if ($down -gt 0) { exit 1 }`,
          try: R`شغّل سيرفر محلي ([[npx http-server -p 3000]] أو [[python -m http.server 3000]])، وشغّل السكربت بـ [[-Urls http://localhost:3000/, http://localhost:3000/missing -Ports localhost:3000, localhost:9]]، واطبع [[$LASTEXITCODE]].`,
          practice: [
            { lvl: 'سريع', t: R`شغّله على بورت مفيش حد بيسمع عليه: [[.\check-site.ps1 -Urls @() -Ports localhost:9]] وبعدها [[$LASTEXITCODE]].`, done: R`بيطبع [[DOWN  port localhost:9]] بالأحمر، و [[$LASTEXITCODE]] بيطبع ١.`, sol: R`~~~powershell
.\check-site.ps1 -Urls @() -Ports localhost:9
$LASTEXITCODE
~~~

~~~text الناتج (7.7 و 5.1؛ السطر الأول بالأحمر)
DOWN  port localhost:9
1
~~~

**ليه بيشتغل:** [[-Urls @()]] لستة فاضية فالـ loop بتاع اللينكات مبيلفش خالص. البورت ٩ مفيش حد بيسمع عليه، فـ [[Test-NetConnection -InformationLevel Quiet]] رجّع [[False]] و [[$down]] بقى ١، والسكربت خرج بـ [[exit 1]]. و [[exit]] في سكربت متنادي بـ [[.\]] بيخرج من السكربت بس ويحط الكود في [[$LASTEXITCODE]]، مش بيقفل الترمنال. الفحص خد حوالي ٤ ثواني: ويندوز بيعيد محاولة الاتصال بالبورت المقفول لحد ثانيتين تقريبًا لكل عنوان قبل ما يستسلم.

**الغلطة الشائعة:** تكتب [[-Urls ""]] بدل [[@()]]: نص فاضي = عنصر واحد، و [[Invoke-WebRequest ""]] هيطلع error ويتحسب DOWN.` },
            { lvl: 'تطبيق', t: R`اقرا الأهداف من ملف [[targets.txt]] بدل الـ parameters: سطر لكل لينك أو [[host:port]]، وتجاهل السطور الفاضية واللي بتبدأ بـ [[#]].`, done: R`ملف فيه ٣ أهداف وسطر فاضي وسطر تعليق بيطبع ٣ سطور UP أو DOWN بالظبط، والملف لو مش موجود السكربت بيقول اسمه في رسالة واضحة.`, sol: R`~~~powershell
# check-site.ps1 بملف أهداف
param([string]$TargetsFile = (Join-Path $PSScriptRoot 'targets.txt'), [int]$TimeoutSec = 5)
if (-not (Test-Path -LiteralPath $TargetsFile)) { Write-Host "Targets file not found: $TargetsFile" -ForegroundColor Red; exit 2 }
$targets = Get-Content $TargetsFile | ForEach-Object { $_.Trim() } | Where-Object { $_ -and -not $_.StartsWith('#') }
$down = 0
foreach ($t in $targets) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    if ($t -match '^https?://') {
        try { $r = Invoke-WebRequest $t -TimeoutSec $TimeoutSec -UseBasicParsing; $code = [int]$r.StatusCode; $ok = $true }
        catch { $code = $_.Exception.Response.StatusCode.value__; $ok = $false }
    } else {
        $h, $p = $t -split ':'
        $c = [System.Net.Sockets.TcpClient]::new()
        try { $ok = $c.ConnectAsync($h, [int]$p).Wait($TimeoutSec * 1000) -and $c.Connected } catch { $ok = $false } finally { $c.Dispose() }
        $code = if ($ok) { 'open' } else { 'closed' }
    }
    if ($ok) { 'UP    {0}  {1}  {2} ms' -f $code, $t, $sw.ElapsedMilliseconds }
    else { $down++; Write-Host ('DOWN  {0}  {1}' -f $code, $t) -ForegroundColor Red }
}
if ($down) { exit 1 } else { exit 0 }
~~~

~~~text targets.txt
# lab targets
http://127.0.0.1:43001/

127.0.0.1:43001
localhost:9
~~~

~~~text الناتج (7.7 و 5.1؛ 43001 سيرفر تجربة على 127.0.0.1، والمللي متغيّرة)
UP    200  http://127.0.0.1:43001/  41 ms
UP    open  127.0.0.1:43001  2 ms
DOWN  closed  localhost:9
exit 1

بملف مش موجود:
Targets file not found: .\nope.txt
exit 2
~~~

**ليه بيشتغل:** [[$_.Trim()]] الأول عشان سطر فيه مسافات بس يبقى فاضي، وبعدين [[Where-Object { $_ -and ... }]] بيشيل الفاضي (النص الفاضي = false) واللي بيبدأ بـ [[#]]. الملف كان فيه ٥ سطور وطلع ٣ نتايج بالظبط. الفرق بين لينك وبورت بـ [[-match '^https?://']]. وللبورت [[TcpClient.ConnectAsync(...).Wait(ms)]] بيحط حد أقصى للانتظار. البورت المقفول مبيرجعش على طول برضه: اتقاس [[127.0.0.1:9]] = ٢ ثانية، و [[localhost:9]] = ٤ ثواني في 7.7 (جرّب [[::1]] و [[127.0.0.1]] الاتنين) و ٢ في 5.1، لأن ويندوز بيعيد المحاولة على البورت المقفول. لو عندك أهداف كتير، اكتب [[127.0.0.1]] بدل [[localhost]]. الكود ٢ للملف المش موجود مختلف عن ١ (فيه هدف واقع)، فاللي بيشغّل السكربت يعرف الفرق.

**الغلطة الشائعة:** [[Get-Content targets.txt | Where-Object { $_ -notlike '#*' }]] من غير [[Trim()]]: سطر تعليق قبله مسافة ([[  # old]]) هيتحسب هدف.` },
            { lvl: 'تحدي', t: R`إعادة محاولة: الهدف ميتحسبش DOWN غير لو فشل ٣ مرات ورا بعض بينهم ثانيتين، وكل محاولة تتسجل في [[checks.csv]] بالوقت والهدف والكود والمللي ثانية.`, done: R`لينك واقع بيعمل ٣ صفوف في [[checks.csv]] والسكربت بيخرج بـ ١، ولينك شغال بيعدّي من أول محاولة بصف واحد. والسكربت كله لسه بيرجّع ٠ لما كله شغال.`, sol: R`~~~powershell
# الإضافة على check-site.ps1 بتاع التمرين اللي فات
param([string]$TargetsFile = (Join-Path $PSScriptRoot 'targets.txt'), [int]$TimeoutSec = 5, [int]$Tries = 3, [int]$WaitSec = 2, [string]$CsvLog = (Join-Path $PSScriptRoot 'checks.csv'))
$csvArgs = @{ Encoding = 'utf8'; Append = $true }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
function Test-Once([string]$t) {
    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    # ... نفس فحص اللينك أو البورت من التمرين اللي فات، بيحط $code و $ok
    [pscustomobject]@{ Time = (Get-Date).ToString('HH:mm:ss.fff'); Target = $t; Code = $code; Ms = $sw.ElapsedMilliseconds; Ok = $ok }
}
foreach ($t in $targets) {
    for ($i = 1; $i -le $Tries; $i++) {
        $r = Test-Once $t
        $r | Select-Object Time, Target, Code, Ms | Export-Csv -Path $CsvLog @csvArgs
        if ($r.Ok) { break }
        if ($i -lt $Tries) { Start-Sleep -Seconds $WaitSec }
    }
    if ($r.Ok) { 'UP    {0}  {1}  {2} ms' -f $r.Code, $t, $r.Ms }
    else { $down++; Write-Host ('DOWN  {0}  {1}  (after {2} tries)' -f $r.Code, $t, $Tries) -ForegroundColor Red }
}
~~~

~~~text الناتج (7.7 و 5.1؛ /broken في سيرفر التجربة بيرجّع 500)
DOWN  500  http://127.0.0.1:43001/broken  (after 3 tries)
exit 1      (خد 4.2 ثانية: 3 محاولات وبينهم ثانيتين مرتين)

checks.csv:
14:31:02.118  http://127.0.0.1:43001/broken  500
14:31:04.140  http://127.0.0.1:43001/broken  500
14:31:06.157  http://127.0.0.1:43001/broken  500

لينك شغال:
UP    200  http://127.0.0.1:43001/  12 ms
exit 0      (صف واحد في checks.csv)
~~~

**ليه بيشتغل:** الـ [[for]] بيحاول لحد [[$Tries]] مرة، و [[break]] أول ما ينجح، فاللينك الشغال صف واحد. الانتظار [[if ($i -lt $Tries)]] بيحصل بين المحاولات بس مش بعد الأخيرة، فـ ٣ محاولات = انتظارين = حوالي ٤ ثواني (اتقاس ٤.٢). كل محاولة بتتكتب في الـ CSV **قبل** القرار، فحتى المحاولات الفاشلة اللي بعدها نجاح بتبان (مفيدة تعرف لو الموقع «بيرعش»). و [[Select-Object]] قبل [[Export-Csv]] بيشيل عمود [[Ok]] الداخلي من الملف.

**الغلطة الشائعة:** تحسب الهدف DOWN لو **أي** محاولة فشلت: ده عكس الهدف من إعادة المحاولة، وهيبعتلك إنذار على كل تقطيعة ثانية في الواي فاي.` },
          ],
          flag: "script",
          deep: {
            why: "الموقع وقع الساعة ٢ بالليل وعرفت من عميل الصبح. أو بعد ديبلوي عايز تتأكد إن كل الصفحات المهمة بترد 200 وإن قاعدة البيانات سامعة. سكربت صغير بيعمل الفحص ده في ثانية، و exit code بيخلي أي أداة تانية تعرف النتيجة.",
            how: R`[[Invoke-WebRequest]] بيعتبر أي status من 400 وطالع error. في PowerShell 7 فيه [[-SkipHttpErrorCheck]] لو عايز تاخد الرد عادي وتفحص [[StatusCode]] بنفسك.

[[$_.Exception.Response]] موجود بس لو السيرفر رد فعلًا. لو مفيش اتصال خالص (DNS أو connection refused أو timeout) بيبقى فاضي، فالـ code بيطلع فاضي والرسالة بتقول السبب.

الـ parameters هنا من غير نوع عشان تقبل لينك واحد أو لستة. الأدق تكتب قبلهم النوع [[string[]]] بين أقواس مربعة (لستة نصوص)، وساعتها لينك واحد بيتحوّل لستة فيها عنصر.

[[value__]] (بشرطتين) بيحوّل الـ enum بتاع الـ status (زي NotFound) لرقمه (404).

[[-TimeoutSec]] مهم: من غيره الطلب ممكن يستنى دقيقة ونص على سيرفر مش بيرد.

TLS في 5.1: على ويندوز قديم ممكن [[Invoke-WebRequest]] يفشل مع مواقع HTTPS برسالة «Could not create SSL/TLS secure channel». الحل في أول السكربت: [[[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12]]. في 7 مش محتاجه.

[[$hostName, $port = ...]] اسمها multiple assignment: أول عنصر في الأول والباقي في التاني. ومتسميش المتغير [[$host]]، ده متغير محجوز في PowerShell.

[[Test-NetConnection]] على ويندوز بطيء شوية (بيعمل ping قبل البورت). و [[Test-Connection -TcpPort]] في 7 أسرع وفيه [[-TimeoutSeconds]].

للمراقبة الدايمة: Task Scheduler كل ٥ دقايق، ولو [[$down]] أكبر من صفر ابعت رسالة لـ Slack أو Telegram بـ [[Invoke-RestMethod -Method Post]] على webhook.`,
            when: "بعد كل ديبلوي، أو كفحص دوري للمواقع، أو قبل ما تبدأ شغل تتأكد إن قاعدة البيانات و Redis شغالين.",
            mistakes: R`تسمّي المتغير [[$host]] فيطلع error إنه read-only. أو تنسى [[-TimeoutSec]] فالسكربت يعلّق. أو تقيس الوقت من غير ما تفتكر إن أول طلب أبطأ (DNS واتصال جديد). أو تخرج بـ 0 دايمًا فـ Task Scheduler يقولك كله تمام.`
          },
          teach: R`## الفكرة

السكربت بيعمل لوبين: واحد على اللينكات (يطلب كل صفحة ويشوف ردت ولا لأ)، وواحد على البورتات (فيه حد سامع ولا لأ). وبيعدّ الحاجات الواقعة في [[$down]]، ولو أكبر من صفر يخرج بـ exit code [[1]]. هنمشي عليه بالترتيب: الـ parameters، والفانكشن، واللوبين، والآخر.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١، بسيرفر Node صغير على بورت 3765 بيرد 200 على [[/]] و 404 على أي حاجة تانية، بالأمر ده:

~~~powershell
.\check-site.ps1 -Urls http://localhost:3765/, http://localhost:3765/missing, http://localhost:3999/ -Ports localhost:3765, localhost:9
~~~

---

## الجزء ١: الـ parameters

~~~powershell
param(
    $Urls = @("https://example.com", "http://localhost:3000/health"),
    $Ports = @("localhost:5432"),
    [int]$TimeoutSec = 5
)
~~~

- [[@( ... )]] array: لستة. فالافتراضي لينكين وبورت واحد.
- [[$Urls]] و [[$Ports]] من غير نوع، فيقبلوا لينك واحد أو لستة.
- البورت مكتوب [[host:port]]، يعني اسم الجهاز ونقطتين والرقم.
- [[[int]$TimeoutSec = 5]] أقصى وقت استنى لكل لينك بالثواني.

ومن جوه PowerShell بتبعت لستة بالفاصلة: [[-Urls a, b]].

---

## الجزء ٢: الفانكشن [[Test-Port]]

~~~powershell
function Test-Port([string]$HostName, [int]$Port) {
    if (Get-Command Test-NetConnection -ErrorAction SilentlyContinue) {
        Test-NetConnection $HostName -Port $Port -InformationLevel Quiet -WarningAction SilentlyContinue
    } else {
        Test-Connection $HostName -TcpPort $Port -Quiet -TimeoutSeconds 2
    }
}
~~~

[[function اسم(parameters) { }]] بتعرّف أمر جديد تستخدمه بعدين في السكربت. والفانكشن دي بترجع [[True]] لو البورت مفتوح و [[False]] لو لأ.

### [[Get-Command Test-NetConnection -ErrorAction SilentlyContinue]]

الأمر ده موجود؟ [[Test-NetConnection]] ويندوز بس، فلو السكربت شغال على لينكس أو ماك [[Get-Command]] مش هيلاقيه، و [[-ErrorAction SilentlyContinue]] يسكّت الـ error فيرجع فاضي، والـ [[if]] يروح للـ [[else]].

### الفرعين

| الحتة | معناها |
|---|---|
| [[Test-NetConnection $HostName -Port $Port]] | جرّب تتصل بالبورت ده |
| [[-InformationLevel Quiet]] | رجّع [[True]] أو [[False]] بس، بدل جدول |
| [[-WarningAction SilentlyContinue]] | من غير سطر التحذير الأصفر لما يفشل |
| [[Test-Connection ... -TcpPort $Port]] | نفس الفكرة في PowerShell 7 على أي نظام |
| [[-Quiet]] | [[True]] أو [[False]] بس |
| [[-TimeoutSeconds 2]] | متستناش أكتر من ثانيتين |

جربتهم على [[127.0.0.1]]: [[Test-Connection -TcpPort 3765 -Quiet]] رجّع [[True]]، و [[Test-NetConnection -Port 9 ... Quiet]] رجّع [[False]].

---

## الجزء ٣: لوب اللينكات

### [[$down = 0]]

عدّاد الحاجات الواقعة.

### [[$sw = [System.Diagnostics.Stopwatch]::StartNew()]]

[[[System.Diagnostics.Stopwatch]]] class من .NET، و [[::]] بيستدعي method على الـ class نفسه، و [[StartNew()]] بيعمل ساعة إيقاف ويشغّلها. بعدين [[$sw.ElapsedMilliseconds]] = عدّى كام ملّي ثانية من ساعتها. جربته على [[Start-Sleep -Milliseconds 300]] فطلع [[303]].

### [[try { ... } catch { ... }]]

جرّب اللي في [[try]]. لو حصل error، متوقفش، روح نفّذ اللي في [[catch]].

### جوه [[try]]

~~~powershell
$res = Invoke-WebRequest $url -TimeoutSec $TimeoutSec -UseBasicParsing
"UP    {0}  {1}  {2} ms" -f $res.StatusCode, $url, $sw.ElapsedMilliseconds
~~~

| الحتة | معناها |
|---|---|
| [[Invoke-WebRequest $url]] | اطلب الصفحة، زي المتصفح |
| [[-TimeoutSec $TimeoutSec]] | لو مردتش في ٥ ثواني اعتبرها فشلت |
| [[-UseBasicParsing]] | لازمة في 5.1 بس (من غيرها بيحاول يحلل الصفحة بمحرك Internet Explorer، حسب التوثيق)، وفي 7 ملهاش أي تأثير |
| [[$res.StatusCode]] | رقم الرد، [[200]] يعني تمام |

وسطر الطباعة بـ [[-f]]: [[{0}]] و [[{1}]] و [[{2}]] بيتبدّلوا بالقيم اللي على اليمين بالترتيب. والسطر ده مفيهوش [[Write-Host]]: النص لوحده في سطر بيتطبع (ده output عادي، يعني تقدر تبعته لملف).

~~~text الناتج
UP    200  http://localhost:3765/  2134 ms
~~~

### جوه [[catch]]

[[Invoke-WebRequest]] بيعتبر أي رد من 400 وطالع (زي 404 و 500) error، وكمان لو مفيش اتصال خالص. فالاتنين بيوصلوا هنا:

~~~powershell
$down++
$code = $_.Exception.Response.StatusCode.value__
Write-Host ("DOWN  {0}  {1}  {2}" -f $code, $url, $_.Exception.Message) -ForegroundColor Red
~~~

- [[$down++]]: زوّد العدّاد.
- [[$_]] جوه [[catch]] هو الـ error نفسه. و [[.Exception.Response]] الرد اللي السيرفر بعته، لو بعت.
- [[.StatusCode]] قيمته اسم زي [[NotFound]]، و [[.value__]] (بشرطتين) بيرجّع رقمه [[404]]. جربتهم: [[NotFound]] ثم [[404]].
- لو مفيش اتصال خالص، [[Response]] فاضي فـ [[$code]] بيبقى فاضي.
- [[.Exception.Message]] نص الـ error.
- الأقواس حوالين [[(... -f ...)]] لازمة عشان [[Write-Host]] ياخد النص كله بعد ما يتبني.

~~~text الناتج في PowerShell 7.6
DOWN  404  http://localhost:3765/missing  Response status code does not indicate success: 404 (Not Found).
DOWN    http://localhost:3999/  No connection could be made because the target machine actively refused it. (localhost:3999)
~~~

في السطر التاني مفيش رقم (مكانه فاضي) لأن مفيش سيرفر على 3999 يرد. وفي 5.1 نفس الأرقام بس الرسايل [[The remote server returned an error: (404) Not Found.]] و [[Unable to connect to the remote server]].

### ليه ٢١٣٤ ms؟

مش بطء السيرفر. [[localhost]] جرّب IPv6 ([[::1]]) الأول، والسيرفر كان سامع على [[127.0.0.1]] بس، فضاع حوالي ثانيتين. نفس السكربت بـ [[http://127.0.0.1:3765/]] طلع [[146 ms]].

---

## الجزء ٤: لوب البورتات

~~~powershell
foreach ($target in $Ports) {
    $hostName, $port = $target -split ':'
    if (Test-Port $hostName $port) { "UP    port $target" }
    else { $down++; Write-Host "DOWN  port $target" -ForegroundColor Red }
}
~~~

### [[$hostName, $port = $target -split ':']]

- [[-split ':']] بيقطّع النص عند [[:]] ويرجّع array.
- [[$a, $b = ...]] اسمها multiple assignment: أول عنصر في الأول، والباقي في التاني.

~~~powershell
$a, $b = "localhost:5432" -split ":"; "[$a] [$b]"
~~~

~~~text الناتج
[localhost] [5432]
~~~

والمتغير اسمه [[$hostName]] مش [[$host]]، لأن [[$host]] محجوز في PowerShell. جربت [[$host = "x"]] فطلع [[Cannot overwrite variable Host because it is read-only or constant.]]

### [[if (Test-Port $hostName $port)]]

نادي الفانكشن، والـ arguments بمسافات من غير أقواس ولا فواصل. [[$port]] نص ([["5432"]]) وبيتحوّل رقم لوحده لأن الفانكشن مستنية [[[int]]].

~~~text الناتج
UP    port localhost:3765
DOWN  port localhost:9
~~~

---

## الجزء ٥: [[if ($down -gt 0) { exit 1 }]]

[[exit 1]] بيقفل السكربت ويرجّع exit code [[1]]، فـ Task Scheduler أو CI أو سكربت تاني يعرف إن فيه حاجة واقعة. بعد التجربة اللي فوق [[$LASTEXITCODE]] طلع [[1]] في 7 و 5.1.

ولو كله شغال، السكربت مش بيعمل [[exit]] خالص. جربتها بلينك وبورت شغالين في session جديدة: [[$LASTEXITCODE]] فضل فاضي. ولما برنامج تاني بيشغّله بـ [[pwsh -File]] بياخد [[0]] (جربتها بسكربت مفيهوش exit)، يعني نجاح.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[param(...)]] | لينكات وبورتات ووقت يتغيروا من بره |
| ٢ | [[function Test-Port]] | ويندوز أو PowerShell 7 على أي نظام |
| ٣ | [[Stopwatch]] | وقت الرد |
| ٤ | [[try]] / [[Invoke-WebRequest -TimeoutSec]] | اطلب، ومتعلّقش |
| ٥ | [[catch]] / [[.value__]] | 404 و 500 ومفيش اتصال |
| ٦ | [[-split ':']] | اسم الجهاز والبورت |
| ٧ | [[$down]] + [[exit 1]] | النتيجة لأي أداة تانية |

افتكر: [[-TimeoutSec]] دايمًا، ومتسميش متغير [[$host]]، ولو أول طلب بطيء جرّب [[127.0.0.1]] بدل [[localhost]].`,
          lines: [
            R`بداية الـ parameters: اللينكات والبورتات اللي هتتفحص ممكن تتبعت من برّه بدل الافتراضي، زي [[-Urls https://mysite.com]].`,
            R`[[Urls]] من غير نوع، فيقبل لينك واحد أو أكتر. [[@( )]] بتعمل array والافتراضي فيه لينكين: موقع على النت، و [[/health]] بتاع API شغال على جهازك. ولو بعت لينك واحد كنص، [[foreach]] تحت بيلف عليه مرة واحدة عادي.`,
            R`[[Ports]] array فيها كل عنصر بالشكل [[host:port]]، زي [[localhost:5432]] بتاع PostgreSQL. ده لخدمات مش بتتكلم HTTP، فمش هينفع نفحصها بـ [[Invoke-WebRequest]]؛ بنشوف بس البورت فاتح ولا لأ.`,
            R`[[TimeoutSec]] نوعه [[int]]: أقصى عدد ثواني نستنى فيه رد كل لينك. من غيره سيرفر معلّق ممكن يخلي السكربت يستنى دقايق قبل ما يقول إنه واقع.`,
            R`قفلة [[param(]].`,
            R`بيعرّف function بتاخد اسم الجهاز ([[string]]) ورقم البورت ([[int]]، فـ [[5432]] اللي جاي كنص بيتحوّل رقم). بنحطها في function لأن فحص البورت مختلف بين الأنظمة، فنكتب الفرق ده مرة واحدة هنا.`,
            R`[[Get-Command]] بيدوّر على الأمر بالاسم؛ لو ملقاهوش بيرمي error، و [[-ErrorAction SilentlyContinue]] بتسكّته ويرجّع ولا حاجة فالـ [[if]] تبقى [[False]]. [[Test-NetConnection]] موجود في ويندوز بس (في 5.1 و 7)، ومش موجود في PowerShell على لينكس أو ماك.`,
            R`بيحاول يفتح اتصال TCP بالبورت. [[-InformationLevel Quiet]] بيخليه يرجّع [[True]] أو [[False]] بس بدل object طويل، و [[-WarningAction SilentlyContinue]] بيسكّت التحذير الأصفر «TCP connect failed» لما البورت مقفول، لأن السكربت بيطبع DOWN بنفسه.`,
            R`وإلا، يعني [[Test-NetConnection]] مش موجود: ده غالبًا PowerShell 7 على لينكس أو ماك.`,
            R`[[Test-Connection -TcpPort]] موجود في PowerShell 7 بس (في 5.1 مفيش [[-TcpPort]] خالص)، و [[-Quiet]] بيرجّع [[True]] أو [[False]]، و [[-TimeoutSeconds 2]] عشان البورت المقفول ميعطلش السكربت.`,
            R`قفلة الـ [[if]]/[[else]].`,
            R`قفلة الـ function. والقيمة اللي بتطلع منها هي الـ [[True]] أو [[False]] اللي أي فرع طلّعه، من غير [[return]].`,
            R`عدّاد الحاجات الواقعة، بيبدأ صفر. هنزوّده مع كل لينك أو بورت فشل، وفي الآخر بنستخدمه نقرر السكربت يخرج نجاح ولا فشل.`,
            R`بيلف على اللينكات، و [[$url]] في كل لفة لينك واحد كنص.`,
            R`[[Stopwatch]] من .NET بيبدأ يعد الوقت من دلوقتي بدقة ميلّي ثانية. [[StartNew()]] بيعمل الساعة ويشغّلها في خطوة واحدة، فنعرف الصفحة خدت قد إيه ترد.`,
            R`[[try]]: أي error جوه البلوك ده (السيرفر مش بيرد، أو رد بـ 404 أو 500) بيروح لـ [[catch]] بدل ما يطبع أحمر ويكمّل.`,
            R`[[Invoke-WebRequest]] بيعمل GET للينك. [[-TimeoutSec]] بيحط الحد الأقصى، و [[-UseBasicParsing]] في 5.1 بيمنعه يستخدم محرك Internet Explorer لتحليل الصفحة (ممكن يفشل أو يبطّأ)؛ في PowerShell 7 هو الوضع الوحيد أصلًا والـ parameter مالوش تأثير. وأي status مش 2xx بيرمي error في الاتنين.`,
            R`بيطبع سطر بـ [[-f]]: [[{0}]] الـ status (زي 200)، و [[{1}]] اللينك، و [[{2}]] الوقت من الـ Stopwatch. ده نص بيطلع في الـ pipeline عادي، فممكن تحفظ ناتج السكربت في ملف بـ [[> report.txt]].`,
            R`[[catch]]: هنا بنوصل لو الطلب فشل لأي سبب، و [[$_]] جوه البلوك ده هو الـ error نفسه.`,
            R`[[++]] بيزوّد عدّاد الواقع واحد.`,
            R`لو السيرفر رد بـ status غلط زي 404، [[$_.Exception.Response]] فيه الرد، و [[.StatusCode]] قيمة enum زي [[NotFound]]، و [[.value__]] بيطلّع رقمها [[404]] (اتجرّب في 5.1 و 7). لو مفيش اتصال خالص مفيش [[Response]]، فـ [[$code]] بيبقى فاضي.`,
            R`بيطبع بالأحمر: الكود (أو فاضي)، واللينك، ورسالة الـ error اللي بتقول السبب، زي «404 (Not Found)» أو «actively refused» لو مفيش حاجة شغالة على البورت. الأقواس حوالين [[-f]] لازمة عشان النص يتبني الأول وبعدين يتبعت لـ [[Write-Host]].`,
            R`قفلة الـ [[catch]].`,
            R`قفلة لوب اللينكات.`,
            R`تاني لوب: على البورتات، و [[$target]] في كل لفة نص زي [[localhost:5432]].`,
            R`[[-split ':']] بيقطّع النص عند [[:]] لـ array من جزئين، والتعيين لمتغيرين مرة واحدة بيحط الأول في [[$hostName]] والتاني في [[$port]]. الاتنين نصوص لسه، والـ function هي اللي بتحوّل البورت رقم.`,
            R`بينادي الـ function بالمسافات مش بأقواس وفواصل. لو كتبت [[Test-Port($hostName, $port)]] الاتنين هيتبعتوا array واحدة لأول parameter، والبورت يبقى 0. لو رجّعت [[True]] بيطبع UP.`,
            R`لو [[False]]: بيزوّد العدّاد ويطبع DOWN بالأحمر. [[;]] بتفصل أمرين على نفس السطر.`,
            R`قفلة لوب البورتات.`,
            R`[[exit 1]] بينهي السكربت بكود خروج 1، فاللي ناداه (Task Scheduler أو CI أو سكربت تاني بيفحص [[$LASTEXITCODE]]) يعرف إن فيه حاجة واقعة. لو كله تمام السكربت بيخلص لوحده بكود 0.`
          ],
          sol: R`جربته على ويندوز بسيرفر Node صغير على بورت 3765 (بيرد 200 على [[/]] و 404 على أي حاجة تانية). في PowerShell 7.6: [[UP    200  http://localhost:3765/  2220 ms]]، و [[DOWN  404  http://localhost:3765/missing  Response status code does not indicate success: 404 (Not Found).]] بالأحمر، ولينك على بورت مقفول [[DOWN    http://localhost:3999/  No connection could be made because the target machine actively refused it. (localhost:3999)]] من غير رقم، و [[UP    port localhost:3765]]، و [[DOWN  port localhost:9]]، و [[$LASTEXITCODE]] بعدها [[1]].

في 5.1 نفس الأرقام والنتيجة، بس نص الأخطاء مختلف: [[The remote server returned an error: (404) Not Found.]] و [[Unable to connect to the remote server]]. والـ 2220 ms دي مش بطء السيرفر: [[localhost]] جرّب IPv6 ([[::1]]) الأول والسيرفر كان سامع على IPv4 بس، فلو شايف أول طلب بياخد حوالي ثانيتين، جرّب [[127.0.0.1]] بدل localhost.

ولما شغلته من بره بـ [[pwsh -File .\check-site.ps1 -Urls http://localhost:3765/, http://localhost:3765/missing -Ports localhost:3765]] طلع [[Cannot process argument transformation on parameter 'TimeoutSec'. Cannot convert value "..." to type "System.Int32"]] في 7 و 5.1: الفواصل مش بتعمل array في [[-File]]، فاللينك التاني راح لأول parameter فاضي بالترتيب.`
        },
        {
          cmd: "zip-folders.ps1",
          title: "اضغط كل فولدر في zip لوحده بالتاريخ",
          desc: R`سكربت بياخد فولدر فيه مشاريع أو أقسام، ويعمل لكل فولدر فرعي zip لوحده باسمه وتاريخ النهارده ([[shop_2026-10-01.zip]])، في فولدر واحد. مفيد للأرشفة أو قبل ما تمسح مشاريع قديمة أو تبعتها.

[[Get-ChildItem $Source -Directory]] الفولدرات اللي في أول مستوى بس. وقبل الضغط بيتأكد إن الفولدر فيه ملف واحد على الأقل: [[Get-ChildItem -Recurse -File | Select-Object -First 1]] بيقف أول ما يلاقي ملف (سريع حتى مع فولدر كبير)، ولو مفيش، [[continue]] بيعدّي للفولدر اللي بعده. ليه؟ Compress-Archive على فولدر فاضي مبيعملش zip ومبيطلعش error (جربتها في 7 و 5.1)، فـ [[Get-Item $zip]] اللي بعده كان هيفشل ويوقف السكربت كله.

[[Join-Path $dir.FullName "*"]] يعني «اللي جوه الفولدر» فالـ zip ميبقاش جواه فولدر زيادة (درس Compress-Archive)، و [[-Force]] يكتب فوق zip النهارده لو شغلته مرتين. وبعد كل zip بيطبع حجمه بالكيلو. و [[$ErrorActionPreference = "Stop"]] يوقف لو حاجة فشلت بدل ما يطبع OK كذب.`,
          example: R`param(
    [Parameter(Mandatory)]
    [string]$Source,
    [string]$Dest = (Join-Path $HOME "zips")
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory $Dest -Force | Out-Null
$stamp = Get-Date -Format "yyyy-MM-dd"

foreach ($dir in Get-ChildItem $Source -Directory) {
    if (-not (Get-ChildItem $dir.FullName -Recurse -File | Select-Object -First 1)) {
        Write-Host "SKIP  $($dir.Name) (empty)" -ForegroundColor Yellow
        continue
    }
    $zip = Join-Path $Dest "$($dir.Name)_$stamp.zip"
    Compress-Archive -Path (Join-Path $dir.FullName "*") -DestinationPath $zip -Force
    $kb = [math]::Round((Get-Item $zip).Length / 1KB, 1)
    Write-Host "OK    $($dir.Name) -> $zip ($kb KB)"
}`,
          try: R`اعمل فولدر projects فيه shop و blog (فيهم ملفات) و empty (فاضي)، وشغّله بـ [[-Source .\projects -Dest .\out]]، وافتح واحد من الـ zips واتأكد إن الملفات على طول جواه.`,
          practice: [
            { lvl: 'سريع', t: R`شغّله على فولدر فيه ٣ مشاريع ومنهم واحد فاضي.`, done: R`بيطبع سطرين [[OK]] وسطر [[SKIP ... (empty)]] بالأصفر، و [[(Get-ChildItem .\out\*.zip).Count]] بيطبع ٢.`, sol: R`~~~powershell
# projects فيه shop (ملفين) و blog (ملف) و empty (فاضي)
.\zip-folders.ps1 -Source .\projects -Dest .\out
(Get-ChildItem .\out\*.zip).Count
~~~

~~~text الناتج (7.7 و 5.1؛ سطر SKIP بالأصفر)
OK    blog -> .\out\blog_2026-12-23.zip (0.1 KB)
SKIP  empty (empty)
OK    shop -> .\out\shop_2026-12-23.zip (0.2 KB)
2
~~~

**ليه بيشتغل:** [[Get-ChildItem $dir.FullName -Recurse -File | Select-Object -First 1]] بيدوّر على أول ملف بس ويقف (مش بيعدّ كل الملفات)، ولو مالقاش حاجة يبقى الفولدر فاضي (حتى لو جواه فولدرات فاضية). [[continue]] بيعدّي للفولدر اللي بعده. [[-Dest .\out]] مهم: الافتراضي [[$HOME\zips]] في فولدر اليوزر.

**الغلطة الشائعة:** تسيب [[Compress-Archive]] يتعامل مع الفولدر الفاضي: بيطلع error إن المسار مفيهوش ملفات، و [[$ErrorActionPreference = "Stop"]] هيوقف السكربت كله عند أول فولدر فاضي بدل ما يكمّل الباقي.` },
            { lvl: 'تطبيق', t: R`ضيف [[-OlderThanDays]]: اضغط بس المشاريع النايمة، اللي أحدث ملف فيها ([[Sort-Object LastWriteTime]] على ملفاتها) أقدم من عدد الأيام ده.`, done: R`فولدر خليت تواريخ ملفاته من ٤٠ يوم بـ [[LastWriteTime]] بيتضغط بـ [[-OlderThanDays 30]]، والفولدر اللي فيه ملف اتعدّل النهارده بيطبع [[SKIP]] ومعاه السبب.`, sol: R`~~~powershell
# الإضافة في zip-folders.ps1
param([Parameter(Mandatory)][string]$Source, [string]$Dest = (Join-Path $HOME "zips"), [int]$OlderThanDays = 0)
# ... جوه الـ foreach بعد فحص الفاضي:
    $files = @(Get-ChildItem $dir.FullName -Recurse -File)
    $newest = $files | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    $age = [int]((Get-Date) - $newest.LastWriteTime).TotalDays
    if ($OlderThanDays -and $age -lt $OlderThanDays) {
        Write-Host "SKIP  $($dir.Name) (newest file $($newest.Name) is $age days old)" -ForegroundColor Yellow
        continue
    }
~~~

~~~powershell
Get-ChildItem .\projects\shop -Recurse -File | ForEach-Object { $_.LastWriteTime = (Get-Date).AddDays(-40) }
.\zip-folders.ps1 -Source .\projects -Dest .\out2 -OlderThanDays 30
~~~

~~~text الناتج (7.7 و 5.1)
SKIP  blog (newest file index.html is 0 days old)
SKIP  empty (empty)
OK    shop (2 files, newest 40 days old)
~~~

**ليه بيشتغل:** المشروع «نايم» لو **أحدث** ملف فيه قديم، فبنرتّب الملفات من الأحدث وناخد الأول. [[(Get-Date) - $newest.LastWriteTime]] بيدّي [[TimeSpan]]، و [[.TotalDays]] عدد الأيام بكسور فبنقرّبه بـ [[[int]]]. [[shop]] كل ملفاته اتعملها ٤٠ يوم بـ [[LastWriteTime]] فاتضغط، و [[blog]] فيه ملف النهارده فاتعدّى ومعاه اسم الملف السبب. و [[if ($OlderThanDays -and ...)]]: لو مبعتّش الـ parameter (٠) الشرط مش بيشتغل والسكربت بيضغط كله زي الأول.

**الغلطة الشائعة:** تبص على [[LastWriteTime]] بتاع الفولدر نفسه: ده بيتغيّر بس لما ملف يتضاف أو يتمسح جواه مباشرة، مش لما تعدّل ملف جوه فولدر فرعي.` },
            { lvl: 'تحدي', t: R`ضيف [[-RemoveSource]] و [[SupportsShouldProcess]]: بعد ضغط كل فولدر افتح الـ zip وقارن عدد الملفات جواه بعدد ملفات الفولدر، وامسح الفولدر بس لو العددين زي بعض.`, done: R`مع [[-WhatIf]] مفيش فولدر اتمسح ولا zip اتعمل. ومن غيرها الفولدرات اللي اتضغطت صح بس هي اللي اتمسحت، وكل zip فيه نفس عدد ملفات فولدره، والفولدر الفاضي لسه موجود.`, sol: R`~~~powershell
# zip-folders.ps1 كامل بالمسح الآمن
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][string]$Source,
    [string]$Dest = (Join-Path $HOME "zips"),
    [int]$OlderThanDays = 0,
    [switch]$RemoveSource
)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem
if (-not $WhatIfPreference) { New-Item -ItemType Directory $Dest -Force | Out-Null }
$destFull = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Dest)   # مسار كامل: .NET مبيعرفش $PWD
$stamp = Get-Date -Format "yyyy-MM-dd"
foreach ($dir in Get-ChildItem $Source -Directory) {
    $files = @(Get-ChildItem $dir.FullName -Recurse -File)
    if (-not $files) { Write-Host "SKIP  $($dir.Name) (empty)" -ForegroundColor Yellow; continue }
    $newest = $files | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    $age = [int]((Get-Date) - $newest.LastWriteTime).TotalDays
    if ($OlderThanDays -and $age -lt $OlderThanDays) { Write-Host "SKIP  $($dir.Name) (newest file $($newest.Name) is $age days old)" -ForegroundColor Yellow; continue }
    $zip = Join-Path $destFull "$($dir.Name)_$stamp.zip"
    if (-not $PSCmdlet.ShouldProcess($dir.FullName, "Zip to $zip$(if ($RemoveSource) { ' and remove the folder' })")) { continue }
    Compress-Archive -Path (Join-Path $dir.FullName "*") -DestinationPath $zip -Force
    $a = [System.IO.Compression.ZipFile]::OpenRead($zip)
    try { $inZip = @($a.Entries | Where-Object { $_.Name -ne '' }).Count } finally { $a.Dispose() }
    Write-Host "OK    $($dir.Name) ($inZip files, newest $age days old)"
    if ($RemoveSource) {
        if ($inZip -eq $files.Count) { Remove-Item -LiteralPath $dir.FullName -Recurse; Write-Host "      removed $($dir.Name)" }
        else { Write-Warning "$($dir.Name): zip has $inZip files, folder has $($files.Count); folder kept" }
    }
}
~~~

~~~text الناتج (7.7 و 5.1)
بـ -WhatIf:
What if: Performing the operation "Zip to C:\Users\student\lab\out3\blog_2026-12-23.zip and remove the folder" on target "C:\Users\student\lab\projects\blog".
SKIP  empty (empty)
What if: Performing the operation "Zip to C:\Users\student\lab\out3\shop_2026-12-23.zip and remove the folder" on target "C:\Users\student\lab\projects\shop".
out3 موجود: False، والفولدرات: blog,empty,shop

من غير -WhatIf:
OK    blog (1 files, newest 0 days old)
      removed blog
SKIP  empty (empty)
OK    shop (2 files, newest 40 days old)
      removed shop
الفولدرات الباقية: empty، والـ zips: blog_2026-12-23.zip,shop_2026-12-23.zip
~~~

**ليه بيشتغل:** سؤال واحد [[$PSCmdlet.ShouldProcess]] قبل الضغط والمسح الاتنين، فمع [[-WhatIf]] بيطبع سطر لكل فولدر و [[continue]] من غير ما يضغط ولا يمسح. حتى [[New-Item]] بتاع فولدر الـ zips اتعدّى بـ [[if (-not $WhatIfPreference)]]، فـ [[out3]] ماتعملش. المسح بيحصل بس لو عدد الملفات جوه الـ zip = عدد ملفات الفولدر، ولو مختلف تحذير والفولدر بيفضل. والفولدر الفاضي اتعدّى قبل أي حاجة، فلسه موجود.

**المشكلة اللي ظهرت في أول تشغيل:** من غير [[$destFull]]، [[OpenRead]] طلّع [[Could not find a part of the path 'C:\Users\student\scripts\out3\blog_2026-12-23.zip']]: الـ zip اتعمل في [[.\out3]] جوه الفولدر اللي انت واقف فيه، لكن [[OpenRead]] دوّر عليه في فولدر تاني. السبب إن دوال .NET بتحسب المسار النسبي من [[[Environment]::CurrentDirectory]] (الفولدر اللي pwsh اتفتح فيه)، مش من [[$PWD]] بتاع PowerShell، و [[cd]] بيغيّر التاني بس (اتأكدنا: [[$PWD]] = فولدر التجربة و [[[Environment]::CurrentDirectory]] لأ). [[GetUnresolvedProviderPathFromPSPath]] بيحوّل [[.\out3]] لمسار كامل من غير ما يشترط إنه موجود (عكس [[Resolve-Path]]).

**الغلطة الشائعة:** تمسح الفولدر لمجرد إن [[Compress-Archive]] ماطلّعش error: ملف مفتوح في برنامج تاني ساعات بيتعدّى بتحذير بس، والـ zip بيطلع ناقص.` },
          ],
          flag: "script",
          deep: {
            why: "فولدر مشاريع قديمة واخد ٣٠ جيجا، أو تسليم لعميل لكل جزء ملف لوحده، أو أرشيف شهري. ضغطهم واحد واحد بالماوس ممل وبيغلط، والسكربت بيعملهم كلهم بنفس التسمية.",
            how: R`توثيق Compress-Archive بيقول إن الحد الأقصى ٢ جيجا للملف، بسبب الـ API بتاع .NET اللي تحته. لو عندك ملفات أكبر، أو عايز أسرع بكتير، استخدم [[tar -a -cf name.zip -C folder .]] (موجود في ويندوز 10 و 11) أو 7-Zip.

الملفات المخفية: التوثيق بيقول إن Compress-Archive بيتجاهل الملفات والفولدرات المخفية (زي [[.git]] على ويندوز، وأي اسم بيبدأ بنقطة على لينكس والماك). لو مهمة، استخدم tar.

[[node_modules]] جوه مشروع هتخلي الـ zip ضخم وبطيء. ممكن تبني اللستة بنفسك: [[Get-ChildItem $dir.FullName -Exclude node_modules | Compress-Archive -DestinationPath $zip -Force]] (الـ Exclude بيشتغل على أول مستوى بس، وده كفاية هنا، وجربتها فالـ zip طلع من غير node_modules).

[[continue]] بيروح للّفة اللي بعدها، و [[break]] كان هيخرج من اللوب كله.

ولو عايز تمسح الفولدر بعد ما تتأكد إن الـ zip اتعمل، اعمل ده بـ [[-WhatIf]] الأول، وبعد ما تفتح zip واحد على الأقل.`,
            when: "أرشفة مشاريع قديمة، تسليمات، باك أب شهري لفولدرات منفصلة، تجهيز ملفات للرفع.",
            mistakes: R`تنسى [[\*]] فكل zip جواه فولدر بنفس الاسم. أو تضغط على نفس الدرايف اللي هتمسح منه وتفتكر ده باك أب. أو تمسح الأصل قبل ما تفتح الـ zip وتتأكد إنه سليم. أو تعتمد على [[-Force]] وتكتب فوق zip النهارده وانت كنت محتاج النسختين.`
          },
          teach: R`## الفكرة

السكربت بيلف على الفولدرات اللي جوه [[$Source]] (أول مستوى بس)، ولكل واحد: لو فاضي يعدّيه، وإلا يعمله zip باسمه وتاريخ النهارده ويطبع حجمه. هنمشي عليه بالترتيب: الـ parameters، والتجهيز، وبعدين اللوب سطر سطر.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١، على فولدر اسمه [[my projects]] فيه:

~~~text فولدر التجربة
my projects\
  shop\index.html
  blog\posts\b.md
  empty\              (فاضي)
  readme.txt          (ملف، مش فولدر)
~~~

---

## الجزء ١: الـ parameters

~~~powershell
param(
    [Parameter(Mandatory)]
    [string]$Source,
    [string]$Dest = (Join-Path $HOME "zips")
)
~~~

- [[[Parameter(Mandatory)]]]: [[$Source]] إجباري؛ لو مكتبتهوش PowerShell هيسألك عليه.
- [[$Dest]] مكان الـ zips، والافتراضي فولدر [[zips]] جوه فولدر اليوزر بتاعك ([[$HOME]]).

---

## الجزء ٢: التجهيز

### [[$ErrorActionPreference = "Stop"]]

أي error من cmdlet يوقف السكربت كله، فميطبعش OK لفولدر الضغط بتاعه فشل.

### [[New-Item -ItemType Directory $Dest -Force | Out-Null]]

اعمل فولدر الـ zips. و [[-Force]] هنا معناها «لو موجود متطلعش error»، فمش محتاجين [[Test-Path]] قبله. و [[| Out-Null]] يرمي الجدول اللي New-Item بيطبعه.

### [[$stamp = Get-Date -Format "yyyy-MM-dd"]]

تاريخ النهارده بشكل ينفع في اسم ملف: [[2026-10-06]].

---

## الجزء ٣: اللوب

### [[foreach ($dir in Get-ChildItem $Source -Directory) {]]

[[-Directory]] فولدرات بس، ومن غير [[-Recurse]] فده أول مستوى بس:

~~~text Get-ChildItem ".\my projects" -Directory -Name
blog
empty
shop
~~~

[[readme.txt]] مش في اللستة لأنه ملف، و [[posts]] مش في اللستة لأنه جوه blog.

### الخطوة ١: الفولدر فاضي؟

~~~powershell
if (-not (Get-ChildItem $dir.FullName -Recurse -File | Select-Object -First 1)) {
    Write-Host "SKIP  $($dir.Name) (empty)" -ForegroundColor Yellow
    continue
}
~~~

من جوه لبرة:

1. [[Get-ChildItem $dir.FullName -Recurse -File]]: كل الملفات جوه الفولدر وكل اللي تحته. [[FullName]] المسار الكامل.
2. [[| Select-Object -First 1]]: خد أول واحد بس، والـ pipeline بيقف أول ما يلاقيه، فمش هيلف على آلاف الملفات في فولدر كبير.
3. [[-not ( ... )]]: لو مفيش ولا ملف (رجع فاضي)، الشرط صح.

جربت الشرط على [[empty]] لوحده: [[[bool]( ... )]] طلع [[False]]، يعني مفيش ملفات.

- [[Write-Host ... -ForegroundColor Yellow]]: اطبع SKIP بالأصفر.
- [[continue]]: سيب باقي اللفة دي وروح للفولدر اللي بعده. ([[break]] كان هيخرج من اللوب كله.)

ليه الفحص ده أصلًا؟ [[Compress-Archive]] على فولدر فاضي مش بيعمل zip ومش بيطلع error. فالسطر اللي بعده [[Get-Item $zip]] كان هيدوّر على ملف مش موجود ويوقف السكربت كله بسبب [[Stop]].

### الخطوة ٢: اسم الـ zip

~~~powershell
$zip = Join-Path $Dest "$($dir.Name)_$stamp.zip"
~~~

[[$($dir.Name)]]: الـ [[$( )]] لازمة عشان [[.Name]] تتحسب جوه النص. والنتيجة زي [[.\out\shop_2026-10-06.zip]].

### الخطوة ٣: الضغط

~~~powershell
Compress-Archive -Path (Join-Path $dir.FullName "*") -DestinationPath $zip -Force
~~~

| الحتة | معناها |
|---|---|
| [[(Join-Path $dir.FullName "*")]] | «كل اللي جوه الفولدر»: المسار وآخره [[\*]] |
| [[-DestinationPath $zip]] | اسم الـ zip |
| [[-Force]] | لو zip النهارده موجود، اكتب فوقه |

~~~text Join-Path (Get-Item ".\my projects\shop").FullName "*"
C:\...\w-zip-pwsh\my projects\shop\*
~~~

النجمة بتخلي الملفات على طول جوه الـ zip من غير فولدر زيادة فوقها. ده اللي جوه [[blog_2026-10-06.zip]]:

~~~text محتوى الـ zip
posts/b.md
~~~

في 5.1 نفس الملف بس مكتوب [[posts\b.md]] بالـ backslash.

### الخطوة ٤: الحجم

~~~powershell
$kb = [math]::Round((Get-Item $zip).Length / 1KB, 1)
~~~

[[(Get-Item $zip).Length]] حجم الـ zip بالـ byte (هنا [[123]])، و [[/ 1KB]] يقسم على 1024، و [[[math]::Round(..., 1)]] رقم عشري واحد: [[0.1]].

### الخطوة ٥: [[Write-Host "OK    $($dir.Name) -> $zip ($kb KB)"]]

~~~text الناتج (في 7 و 5.1)
OK    blog -> .\out\blog_2026-10-06.zip (0.1 KB)
SKIP  empty (empty)
OK    shop -> .\out\shop_2026-10-06.zip (0.1 KB)
~~~

ولما شغلته تاني في نفس اليوم طلع نفس الناتج بالظبط: [[-Force]] كتب فوق الـ zips.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[New-Item -Force]] | فولدر الـ zips، من غير error لو موجود |
| ٢ | [[Get-Date -Format "yyyy-MM-dd"]] | التاريخ في الاسم |
| ٣ | [[Get-ChildItem -Directory]] | الفولدرات في أول مستوى بس |
| ٤ | [[Select-Object -First 1]] + [[continue]] | عدّي الفاضي بسرعة |
| ٥ | [[Join-Path ... "*"]] | المحتوى، مش فولدر زيادة |
| ٦ | [[-Force]] | التشغيلة التانية متقفش |
| ٧ | [[Length / 1KB]] | الحجم يتقري |

افتكر: افتح zip واحد على الأقل قبل ما تمسح أي أصل، و [[Compress-Archive]] بيتجاهل الملفات المخفية وحده الأقصى ٢ جيجا للملف (حسب التوثيق)، فـ [[tar]] أو 7-Zip للحاجات الكبيرة.`,
          lines: [
            R`بداية الـ parameters: الفولدر الأصلي ومكان الـ zips بيتبعتوا من برّه، زي [[.\zip-folders.ps1 -Source .\projects]].`,
            R`[[Parameter(Mandatory)]] بيخلي [[Source]] اللي تحته إجباري: لو نسيته السكربت هيسألك عليه بدل ما يشتغل على فولدر مش قاصده.`,
            R`[[Source]] الفولدر الأب: كل فولدر فرعي جواه هيبقى ملف zip لوحده. نوعه [[string]] والفاصلة بتفصله عن اللي بعده.`,
            R`[[Dest]] مكان ملفات الـ zip. الافتراضي بيتحسب وقت التشغيل بـ [[Join-Path $HOME "zips"]]، يعني فولدر [[zips]] جوه بروفايلك، فمش هيتحط جوه [[Source]] نفسه ويتضغط في المرة الجاية.`,
            R`قفلة [[param(]].`,
            R`بيخلي أي error من cmdlet يوقف السكربت كله. يعني لو ضغط فولدر واحد فشل، اللي بعده مش هيتعمل، وده أحسن من إنه يكمّل ويطبع OK لحاجات ناقصة.`,
            R`[[New-Item -ItemType Directory]] بيعمل فولدر الـ zips، و [[-Force]] بيخليه ميرميش error لو الفولدر موجود (بيرجّع الموجود بس)، فمش محتاجين [[Test-Path]] قبله. و [[Out-Null]] بيرمي الـ object اللي بيرجّعه.`,
            R`تاريخ النهارده كنص بالشكل [[2026-10-29]] عشان يدخل في اسم كل zip. بنحسبه مرة واحدة قبل اللوب عشان كل الملفات تاخد نفس التاريخ حتى لو السكربت عدّى نص الليل.`,
            R`[[-Directory]] بيجيب الفولدرات بس من [[Source]] (المستوى الأول بس، من غير [[-Recurse]])، و [[$dir]] في كل لفة object فولدر فيه [[Name]] و [[FullName]].`,
            R`بيدوّر على أي ملف جوه الفولدر ده وكل اللي جواه ([[-Recurse -File]])، و [[Select-Object -First 1]] بيوقف البحث أول ما يلاقي ملف واحد، فمش هيلف على آلاف الملفات عشان يعرف إن الفولدر مش فاضي. لو ملقاش حاجة النتيجة فاضية و [[-not]] بتقلبها [[True]]. ملحوظة: الملفات المخفية مش بتتعد من غير [[-Force]].`,
            R`بيطبع SKIP بالأصفر واسم الفولدر. ده مهم لأن [[Compress-Archive]] على فولدر فاضي مبيعملش zip خالص ومبيطلعش error، فـ [[Get-Item $zip]] اللي تحت كان هيفشل ومع [[Stop]] يوقف السكربت كله.`,
            R`[[continue]] بتسيب باقي اللفة دي وتروح للفولدر اللي بعده على طول.`,
            R`قفلة الـ [[if]].`,
            R`اسم الـ zip: اسم الفولدر و [[_]] والتاريخ، زي [[shop_2026-10-29.zip]]. [[$($dir.Name)]] بـ [[$( )]] عشان PowerShell يجيب الخاصية جوه النص، و [[Join-Path]] بيحطه جوه فولدر الـ zips.`,
            R`بيضغط محتوى الفولدر: [[Join-Path $dir.FullName "*"]] يعني «كل اللي جواه» فالـ zip ميبقاش جواه فولدر زيادة. و [[-Force]] بيكتب فوق zip النهارده لو موجود، فتقدر تشغّل السكربت كذا مرة في نفس اليوم من غير error.`,
            R`[[Get-Item $zip]] بيجيب object الملف اللي اتعمل، و [[.Length]] حجمه بالبايت، والقسمة على [[1KB]] (يعني 1024) بتحوّله كيلو، و [[Round(..., 1)]] بيسيب رقم واحد بعد العلامة.`,
            R`سطر النتيجة لكل فولدر: الاسم والمكان والحجم. لو الحجم صغير بشكل غريب يبقى غالبًا الفولدر فيه ملفات مخفية بس أو حاجة اتسابت.`,
            R`قفلة الـ [[foreach]].`
          ],
          sol: R`جربته بالظبط كده في PowerShell 7.6 و 5.1، والفولدر اسمه فيه مسافة ([[-Source ".\my projects"]]): طبع [[OK    blog -> .\out\blog_2026-10-02.zip (0.1 KB)]] و [[SKIP  empty (empty)]] بالأصفر و [[OK    shop -> .\out\shop_2026-10-02.zip (0.1 KB)]]، وفولدر out فيه zipين. ولما فتحت blog.zip كان جواه [[posts/b.md]] على طول من غير فولدر blog فوقه (5.1 كتبها [[posts\b.md]] بالـ backslash).

وجربت كلام deep: ملف مخفي اتساب برا الـ zip في 7 و 5.1، و [[Get-ChildItem -Exclude node_modules | Compress-Archive]] طلّع zip من غير node_modules، و [[tar -a -cf t.zip -C folder .]] عمل zip فعلًا (و tar بياخد المخفي كمان).

لو شغلته تاني في نفس اليوم، [[-Force]] بيكتب فوق الـ zips. ولو شلت [[-Force]] هيطلع error إن الملف موجود، ومع [[$ErrorActionPreference = "Stop"]] السكربت هيقف عند أول واحد.`
        },
        {
          cmd: "new-project.ps1",
          title: "ابدأ مشروع جديد بأمر واحد",
          desc: R`كل مشروع جديد بيبدأ بنفس الخطوات: فولدر، src، README، .gitignore، .env.example، npm init، git init، أول commit، وتفتحه في VS Code. السكربت ده بيعملهم كلهم: [[.\new-project.ps1 -Name my-shop]].

الـ parameters: [[[ValidatePattern('^[a-z0-9-]+$')]]] بيرفض أي اسم فيه مسافات أو رموز (اسم الفولدر هيبقى اسم الباكدج)، و [[[ValidateSet("node", "static")]]] نوع المشروع، و [[$Root]] المكان. وبعدين: لو الفولدر موجود [[throw]] يوقف بدل ما يكتب فوق مشروع موجود، و [[New-Item ... -Force]] يعمل الفولدر و src مع بعض، و [[Set-Location]] يدخله.

الملفات بتتكتب بـ [[Set-Content -Encoding utf8]]، و .gitignore بـ here-string على كذا سطر. و [[if ($Type -eq "node")]] بيشغّل [[npm init -y]] (يعمل package.json بالقيم الافتراضية) ويفحص [[$LASTEXITCODE]] لأن npm برنامج خارجي (درس $LASTEXITCODE)، والـ static بياخد index.html. وفي الآخر git init و add و commit، ولو [[code]] موجود يفتح المشروع. خلي بالك: Set-Location بيسيب الترمنال جوه فولدر المشروع الجديد بعد ما السكربت يخلص، وده هنا مقصود.`,
          example: R`param(
    [Parameter(Mandatory)]
    [ValidatePattern('^[a-z0-9-]+$')]
    [string]$Name,

    [ValidateSet("node", "static")]
    [string]$Type = "node",

    [string]$Root = (Join-Path $HOME "projects")
)

$ErrorActionPreference = "Stop"
$dir = Join-Path $Root $Name
if (Test-Path $dir) { throw "Folder already exists: $dir" }

New-Item -ItemType Directory (Join-Path $dir "src") -Force | Out-Null
Set-Location $dir

Set-Content README.md "# $Name" -Encoding utf8
Set-Content .gitignore @"
node_modules/
dist/
.env
"@ -Encoding utf8
Set-Content .env.example "PORT=3000" -Encoding utf8

if ($Type -eq "node") {
    npm init -y | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "npm init failed" }
    Set-Content src\index.js 'console.log("hello")' -Encoding utf8
} else {
    Set-Content src\index.html "<h1>$Name</h1>" -Encoding utf8
}

git init -q
git add -A
git commit -q -m "chore: initial project structure"
if ($LASTEXITCODE -ne 0) { throw "git commit failed (is user.name/user.email set?)" }

Write-Host "Created $dir" -ForegroundColor Green
if (Get-Command code -ErrorAction SilentlyContinue) { code . }`,
          try: R`شغّله بـ [[-Name my-shop -Root .]] في فولدر تجربة، وبعدين بـ [[-Name "My Shop"]]، وبعدين بنفس الاسم تاني، وبعدين [[-Name site -Type static]]. وبعدين زوّد ملف .editorconfig.`,
          practice: [
            { lvl: 'سريع', t: R`جرّب [[-Name "My Shop"]] وبعدين [[-Name MyShop]].`, done: R`الأولى بترفض برسالة فيها [[does not match the "^[a-z0-9-]+$" pattern]]. والتانية بتعدّي، لأن [[ValidatePattern]] مبيفرّقش بين الحروف الكبيرة والصغيرة. وبعد ما تكتب [[(?-i)]] في أول الـ pattern، [[MyShop]] بيترفض هو كمان.`, sol: R`~~~powershell
.\new-project.ps1 -Name "My Shop" -Root .\p
.\new-project.ps1 -Name MyShop -Root .\p -Type static -NoGit
~~~

~~~text الناتج (7.7 و 5.1؛ code كان function بديلة بتطبع بس)
Cannot validate argument on parameter 'Name'. The argument "My Shop" does not match the "^[a-z0-9-]+$" pattern. Supply an argument that matches "^[a-z0-9-]+$" and try the command again.
Created .\p\MyShop
FAKE code .\p\MyShop
~~~

~~~powershell
# بعد ما الـ pattern بقى '(?-i)^[a-z0-9-]+$'
.\new-project.ps1 -Name MyShop2 -Root .\p
~~~

~~~text الناتج
Cannot validate argument on parameter 'Name'. The argument "MyShop2" does not match the "(?-i)^[a-z0-9-]+$" pattern. Supply an argument that matches "(?-i)^[a-z0-9-]+$" and try the command again.
~~~

**ليه كده:** [[ValidatePattern]] بيستخدم regex مش حساس للحروف افتراضيًا (زي [[-match]])، فـ [[[a-z]]] بيقبل [[M]] و [[S]]. المسافة في [[My Shop]] مش في [[[a-z0-9-]]] خالص، فاترفضت في الحالتين. [[(?-i)]] في أول الـ pattern بيقفل «تجاهل الحروف» للـ regex ده، فالكابيتال بقى مرفوض. الرفض بيحصل قبل أي سطر في السكربت، فمفيش فولدر اتعمل.

**ليه [[code]] كان بديل:** آخر سطر في السكربت بيفتح VS Code على المشروع. في التجربة [[code]] كان function في نفس الجلسة بتطبع سطر بس ([[(Get-Command code).CommandType]] = [[Function]])، عشان ميفتحش نافذة.

**الغلطة الشائعة:** اسم مشروع بحروف كابيتال: npm بيرفض أسامي packages فيها كابيتال، و Linux بيفرق بين [[MyShop]] و [[myshop]] في المسارات، فالمشروع هيتكسر لما يتنقل.` },
            { lvl: 'تطبيق', t: R`ضيف switch اسمه [[-NoGit]] بيعدّي خطوات git، وخلي السكربت يكتب ملف [[.editorconfig]] مع الملفات التانية.`, done: R`مع [[-NoGit]] [[Test-Path .git]] جوه المشروع بيطبع False والسكربت لسه بيطبع [[Created]]. ومن غيرها [[git log --oneline]] فيه commit واحد، و [[git ls-files]] فيه [[.editorconfig]].`, sol: R`~~~powershell
# الإضافات في new-project.ps1
param(
    # ... نفس الـ parameters
    [switch]$NoGit
)
# ... بعد .env.example:
Set-Content .editorconfig "root = true$__btn$__btn[*]$__btnindent_style = space$__btnindent_size = 2$__btnend_of_line = lf$__btninsert_final_newline = true" -Encoding utf8
# ...
if (-not $NoGit) {
    git init -q
    git add -A
    git commit -q -m "chore: initial project structure"
    if ($LASTEXITCODE -ne 0) { throw "git commit failed (is user.name/user.email set?)" }
}
~~~

~~~powershell
.\new-project.ps1 -Name shop-a -Root .\p -NoGit
Test-Path .\p\shop-a\.git
.\new-project.ps1 -Name shop-b -Root .\p
git -C .\p\shop-b log --oneline
git -C .\p\shop-b ls-files
~~~

~~~text الناتج (7.7 و 5.1)
Created .\p\shop-a
False
warning: in the working copy of '.editorconfig', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.gitignore', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
Created .\p\shop-b
3f9c2a1 chore: initial project structure
.editorconfig
.env.example
.gitignore
README.md
package.json
src/index.js
~~~

**ليه بيشتغل:** [[[switch]$NoGit]] قيمته [[$false]] لو مااتبعتش، فالخطوات بتاعة git بتشتغل زي الأول، ومع [[-NoGit]] الـ [[if]] كله بيتعدّى. [[git -C <folder>]] بيشغّل git كأنك واقف في الفولدر ده من غير [[cd]].

**التحذيرات:** [[$__btn]] في PowerShell = LF بس، و git على ويندوز بإعداد [[core.autocrlf=true]] بيقولك إنه هيحوّلها CRLF. مش error، والـ commit اتعمل. لو عايز LF دايمًا في المشروع، ضيف [[.gitattributes]] فيه [[* text=auto eol=lf]].

**الغلطة الشائعة:** [[-NoGit:$false]] تفتكره زي [[-NoGit]]: الشكل ده بيبعت القيمة [[$false]] صراحة، فـ git هيشتغل.` },
            { lvl: 'تحدي', t: R`لو أي خطوة وقعت بعد ما الفولدر اتعمل، السكربت يمسح الفولدر اللي اتعمل نصه ([[try]]/[[catch]] و [[Remove-Item -Recurse]]) عشان تقدر تعيد التشغيل. جرّبه بإنك تشيل فولدر git من [[$env:PATH]] في الجلسة دي بس.`, done: R`التشغيلة اللي git فيها مش موجود بتطبع الخطأ، و [[Test-Path]] على فولدر المشروع بيطبع False. وفي نافذة جديدة (PATH رجع) نفس الأمر بالظبط بيشتغل ومبيقولش [[Folder already exists]].`, sol: R`~~~powershell
# الجزء المحمي في new-project.ps1
New-Item -ItemType Directory (Join-Path $dir "src") -Force | Out-Null
try {
    Push-Location $dir
    # ... كل خطوات الملفات و npm و git زي ما هي
} catch {
    Pop-Location
    Remove-Item -LiteralPath $dir -Recurse -Force
    throw "Setup failed, removed $dir. Reason: $($_.Exception.Message)"
}
Pop-Location
Write-Host "Created $dir" -ForegroundColor Green
~~~

~~~powershell
$env:PATH = ($env:PATH -split ';' | Where-Object { -not (Test-Path (Join-Path $_ 'git.exe')) }) -join ';'
.\new-project.ps1 -Name shop-c -Root .\p
Test-Path .\p\shop-c
# نافذة جديدة (أو رجّع PATH):
.\new-project.ps1 -Name shop-c -Root .\p
~~~

~~~text الناتج (7.7)
Setup failed, removed .\p\shop-c. Reason: The term 'git' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
False
Created .\p\shop-c
~~~

**ليه بيشتغل:** [[$ErrorActionPreference = "Stop"]] بيخلي «git مش موجود» error بيوقف، فبيروح للـ [[catch]] بعد ما الملفات و [[npm init]] اتعملوا. الـ catch بيرجع برّه الفولدر الأول ([[Pop-Location]]: ويندوز مبيسمحش تمسح فولدر انت واقف جواه)، ويمسحه كله، ويرمي error جديد فيه السبب الأصلي. بعدها [[Test-Path]] = [[False]]، فلما PATH رجع نفس الأمر اشتغل من غير [[Folder already exists]]. في 5.1 نفس الشيء والرسالة [[is not recognized as the name of a cmdlet, function, script file, or operable program.]]

**ليه [[Push-Location]] بدل [[Set-Location]]:** السكربت الأصلي كان بيعمل [[Set-Location $dir]] ويسيبك جوه المشروع، فلو اتنادى بـ [[.\]] الترمنال بتاعك بيفضل واقف جوه. [[Push]]/[[Pop]] بيرجّعك مكانك في الحالتين.

**تغيير PATH:** في الجلسة دي بس (متغير [[$env:]])، وبيرجع لوحده في أي نافذة جديدة.

**الغلطة الشائعة:** [[Remove-Item $dir -Recurse]] من غير [[-LiteralPath]]: لو اسم المشروع فيه [[[]]] (ممنوع هنا بالـ pattern، بس في سكربت تاني ممكن)، هيتفهم wildcard وممكن يمسح فولدر تاني.` },
          ],
          flag: "script",
          deep: {
            why: "كل مرة تبدأ مشروع بتنسى حاجة: .gitignore قبل أول commit فـ node_modules تدخل git، أو .env.example، أو README. سكربت bootstrap بيخلي كل مشاريعك بادية بنفس الشكل الصح، وبيوفّر الـ ١٠ دقايق دول كل مرة.",
            how: R`[[ValidatePattern]] مش بيفرّق بين الكابيتال والسمول افتراضيًا (جربت [[MyShop]] وعدّت في 7 و 5.1). لو عايز حروف صغيرة بس اكتبها [[(?-i)^[a-z0-9-]+$]] جوه الـ pattern (جربتها و MyShop اترفضت). والمسافة مرفوضة في الحالتين.

الـ here-string متبعت كـ argument تاني لـ Set-Content، و [[-Encoding]] بعده عادي. وخلي بالك إن [["@]] لازم في أول السطر.

[[npm init -y | Out-Null]] بيخفي الـ package.json اللي npm بيطبعه. و npm على ويندوز ملف npm.cmd أو npm.ps1، فلو الـ ExecutionPolicy مانعة npm.ps1 هيفشل (درس try / catch فيه الحل).

الـ git commit محتاج [[user.name]] و [[user.email]] متظبطين (تاب Git). لو مش متظبطين git بيرجع exit code غير صفر، والسطر اللي بعده بيوقف برسالة بتقول السبب.

[[$ErrorActionPreference = "Stop"]] بيوقف على أخطاء الـ cmdlets بس، عشان كده الفحص اليدوي بعد npm و git.

توسيعه: [[-Type react]] يشغّل [[npm create vite@latest . -- --template react]]، أو يعمل repo على GitHub بـ [[gh repo create $Name --private --source . --push]] لو gh متسطب.`,
            when: "كل مشروع جديد، أو تمرين، أو تجربة سريعة. وكمان في الفرق: نفس السكربت يخلّي كل الناس تبدأ بنفس الهيكل.",
            mistakes: R`تعمل git commit قبل .gitignore فـ node_modules أو .env تدخل التاريخ. أو تنسى فحص [[$LASTEXITCODE]] بعد npm و git وتفتكر Stop كفاية. أو تشيل فحص [[Test-Path $dir]] فتكتب فوق مشروع موجود. أو تستخدم [[Set-Location]] في سكربت هيتنادى من سكربت تاني، فالتاني يلاقي نفسه في فولدر غريب ([[Push-Location]] و [[Pop-Location]] أحسن هناك).`
          },
          teach: R`## الفكرة

السكربت بيعمل مشروع جديد من الصفر بنفس الترتيب كل مرة: يتأكد من الاسم، يعمل الفولدرات، يكتب الملفات الأساسية، يشغّل npm (أو يعمل صفحة HTML)، يعمل git وأول commit، ويفتح VS Code. هنمشي عليه بالترتيب في ٥ أجزاء.

اتجرب في PowerShell 7.6 و 5.1 على ويندوز ١١ (Node و npm و git متسطبين، و [[user.name]] و [[user.email]] متظبطين في git)، في فولدر تجربة، ومن غير آخر سطر ([[code .]]) عشان ميفتحش VS Code.

---

## الجزء ١: الـ parameters والتحقق منها

~~~powershell
param(
    [Parameter(Mandatory)]
    [ValidatePattern('^[a-z0-9-]+$')]
    [string]$Name,

    [ValidateSet("node", "static")]
    [string]$Type = "node",

    [string]$Root = (Join-Path $HOME "projects")
)
~~~

السطور اللي بين [[[ ]]] فوق كل parameter اسمها **attributes**: شروط PowerShell بيفحصها **قبل** ما أول سطر في السكربت يشتغل.

### [[[Parameter(Mandatory)]]]

[[$Name]] إجباري.

### [[[ValidatePattern('^[a-z0-9-]+$')]]]

القيمة لازم تطابق الـ **regex** ده (طريقة لوصف شكل النص):

| الحتة | معناها |
|---|---|
| [[^]] | من أول النص |
| [[[a-z0-9-]]] | حرف واحد من دول: حرف إنجليزي أو رقم أو شرطة |
| [[+]] | واحد أو أكتر من اللي قبله |
| [[$]] | لحد آخر النص |

يعني الاسم كله حروف وأرقام وشرطات، من غير مسافات ولا رموز، لأنه هيبقى اسم الفولدر واسم الباكدج في package.json. جربت:

~~~text .\new-project.ps1 -Name "My Shop"
Cannot validate argument on parameter 'Name'. The argument "My Shop" does not match the "^[a-z0-9-]+$" pattern. Supply an argument that matches "^[a-z0-9-]+$" and try the command again.
~~~

ومتعملش أي حاجة. لكن خلي بالك: [[MyShop]] عدّى (المقارنة مش بتفرّق كابيتال وسمول افتراضيًا)، و npm قبله لأن [[npm init -y]] بيصغّر الاسم في package.json لوحده.

### [[[ValidateSet("node", "static")]]]

القيمة لازم تبقى واحدة من دول بالظبط:

~~~text .\new-project.ps1 -Name site -Type foo
Cannot validate argument on parameter 'Type'. The argument "foo" does not belong to the set "node,static" specified by the ValidateSet attribute. ...
~~~

وبونص: في الترمنال لما تكتب [[-Type ]] وتدوس Tab بيكمّلك القيم دي.

### [[$Root]]

مكان المشروع، والافتراضي [[projects]] جوه فولدر اليوزر. والسطور الفاضية بين الـ parameters للقراية بس.

---

## الجزء ٢: الفولدرات

~~~powershell
$ErrorActionPreference = "Stop"
$dir = Join-Path $Root $Name
if (Test-Path $dir) { throw "Folder already exists: $dir" }

New-Item -ItemType Directory (Join-Path $dir "src") -Force | Out-Null
Set-Location $dir
~~~

| السطر | ليه |
|---|---|
| [[$ErrorActionPreference = "Stop"]] | أي error من cmdlet يوقف |
| [[$dir = Join-Path $Root $Name]] | مسار المشروع: [[.\my-shop]] |
| [[if (Test-Path $dir) { throw ... }]] | لو موجود، وقّف قبل ما تكتب فوق مشروع حقيقي |
| [[New-Item ... (Join-Path $dir "src") -Force]] | اعمل [[src]] جوه المشروع؛ [[-Force]] بيعمل [[my-shop]] الأب كمان في نفس الخطوة |
| [[Set-Location $dir]] | ادخل المشروع، فكل الملفات الجاية بتتكتب جواه |

التشغيلة التانية بنفس الاسم طلعت:

~~~text الناتج
Exception: ...\new-project.ps1:14
     | Folder already exists: .\my-shop
~~~

---

## الجزء ٣: الملفات

### [[Set-Content README.md "# $Name" -Encoding utf8]]

[[Set-Content]] بيكتب نص في ملف (بيعمله لو مش موجود). النص [["# $Name"]] بيبقى [[# my-shop]]، وده عنوان في Markdown. و [[-Encoding utf8]] نوع الترميز.

### الـ .gitignore بـ here-string

~~~powershell
Set-Content .gitignore @"
node_modules/
dist/
.env
"@ -Encoding utf8
~~~

[[@"]] في آخر السطر و [["@]] في **أول** سطر لوحده: ده here-string، نص على كذا سطر. وكل اللي بينهم بيتكتب زي ما هو:

~~~text .gitignore
node_modules/
dist/
.env
~~~

يعني git يتجاهل الباكدجات ([[node_modules/]])، وناتج الـ build ([[dist/]])، وملف الأسرار ([[.env]]). وده بيتكتب **قبل** أول commit عشان دول ميدخلوش التاريخ أبدًا.

### [[Set-Content .env.example "PORT=3000" -Encoding utf8]]

مثال للمتغيرات اللي المشروع محتاجها من غير قيم حقيقية. ده بيدخل git، و [[.env]] الحقيقي لأ.

### الـ BOM في 5.1

[[utf8]] في 5.1 معناها «UTF-8 مع BOM»: ٣ bytes في أول الملف ([[EF BB BF]]). وفي 7 من غير BOM. ده أول سطر في README في الاتنين:

~~~text Format-Hex README.md
PowerShell 7.6:  23 20 6D 79 2D 73 68 6F 70 0D 0A            # my-shop..
PowerShell 5.1:  EF BB BF 23 20 6D 79 2D 73 68 6F 70 0D 0A   ï»¿# my-shop..
~~~

git عدّاها عادي، بس أدوات بتقرا .env ممكن تتلخبط منها، فالأحسن تشغّله بـ 7.

---

## الجزء ٤: node أو static

~~~powershell
if ($Type -eq "node") {
    npm init -y | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "npm init failed" }
    Set-Content src\index.js 'console.log("hello")' -Encoding utf8
} else {
    Set-Content src\index.html "<h1>$Name</h1>" -Encoding utf8
}
~~~

- [[-eq]] يعني بيساوي.
- [[npm init -y]]: اعمل [[package.json]] بالقيم الافتراضية من غير أسئلة ([[-y]] = yes لكل حاجة). و [[| Out-Null]] يخفي الـ JSON اللي npm بيطبعه.
- [[$LASTEXITCODE -ne 0]]: npm برنامج خارجي، و [[Stop]] مش بيوقف على فشله، فبنفحص الـ exit code بنفسنا.
- [['console.log("hello")']] بين single quotes عشان الـ double quotes اللي جواه تتكتب زي ما هي.

~~~text أول سطور package.json
{
  "name": "my-shop",
  "version": "1.0.0",
  "description": "",
~~~

و [[-Type static]] عمل ده من غير package.json:

~~~text Get-ChildItem .\MyShop -Recurse -Name
src
.env.example
.gitignore
README.md
src\index.html
~~~

(الـ static اتعمل بـ [[-Name MyShop]]، فده كمان بيأكد إن ValidatePattern قبل الكابيتال.)

---

## الجزء ٥: git والآخر

~~~powershell
git init -q
git add -A
git commit -q -m "chore: initial project structure"
if ($LASTEXITCODE -ne 0) { throw "git commit failed (is user.name/user.email set?)" }
~~~

| السطر | معناه |
|---|---|
| [[git init -q]] | اعمل repo جديد. [[-q]] = quiet، من غير رسايل |
| [[git add -A]] | ضيف كل الملفات (ما عدا اللي في .gitignore) |
| [[git commit -q -m "..."]] | أول commit بالرسالة دي |
| [[if ($LASTEXITCODE -ne 0)]] | git برنامج خارجي، فافحص. أشهر سبب للفشل إن اسمك وإيميلك مش متظبطين في git |

وبعدين:

- [[Write-Host "Created $dir" -ForegroundColor Green]]: رسالة النجاح.
- [[if (Get-Command code -ErrorAction SilentlyContinue) { code . }]]: لو أمر [[code]] (VS Code) موجود، افتح الفولدر الحالي ([[.]]) فيه. ولو مش موجود، [[-ErrorAction SilentlyContinue]] بيخلي [[Get-Command]] يرجع فاضي من غير error، فالسطر بيتعدّى.

~~~text الناتج في PowerShell 7.6
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
Created .\my-shop
~~~

التحذير من git: npm بيكتب package.json بنهايات سطور لينكس (LF)، و git على ويندوز بيقولك إنه هيحوّلها. عادي.

وبعد ما السكربت خلص، الترمنال كان جوه [[...\try dir\my-shop]] بسبب [[Set-Location]]، و [[git log --oneline]] طلع commit واحد [[chore: initial project structure]].

> في 5.1 لو شغلت السكربت وناتجه متحوّل ([[2>&1]] أو [[*> log.txt]])، سطر التحذير ده نفسه بيتحوّل error من نوع [[NativeCommandError]]، ومع [[Stop]] السكربت وقف عند [[git add -A]]. جربتها. من غير تحويل اشتغل عادي. في 7 الاتنين اشتغلوا.

---

## الخلاصة

| الخطوة | السطر | ليه |
|---|---|---|
| ١ | [[ValidatePattern]] و [[ValidateSet]] | ارفض اسم أو نوع غلط قبل أي حاجة |
| ٢ | [[if (Test-Path $dir) { throw }]] | متكتبش فوق مشروع موجود |
| ٣ | [[New-Item -Force]] + [[Set-Location]] | الفولدرات، وادخلها |
| ٤ | [[Set-Content]] + here-string | README و .gitignore و .env.example |
| ٥ | [[npm init -y]] + [[$LASTEXITCODE]] | package.json، وافحص بنفسك |
| ٦ | [[git init]] / [[add]] / [[commit]] | أول commit، بعد .gitignore |
| ٧ | [[Get-Command code]] | افتح VS Code لو موجود |

افتكر: [[Stop]] بيوقف على أخطاء الـ cmdlets بس، فـ npm و git محتاجين فحص [[$LASTEXITCODE]]. و .gitignore قبل أول commit دايمًا.`,
          lines: [
            R`بداية الـ parameters: هنا كل التحقق من المدخلات بيحصل قبل ما السكربت يعمل أي فولدر.`,
            R`[[Parameter(Mandatory)]] بيخلي الـ parameter اللي تحته ([[Name]]) إجباري: من غيره السكربت هيسألك عليه. ممكن كذا attribute يتحطوا فوق بعض على نفس الـ parameter.`,
            R`[[ValidatePattern]] بيرفض أي اسم مش ماشي مع الـ regex: [[^]] و [[$]] يعني الاسم كله من أوله لآخره لازم يبقى حروف من a لـ z وأرقام وشرطة. فـ [[My Shop]] (فيها مسافة) بتترفض برسالة قبل ما أي حاجة تتعمل، لأن الاسم هيبقى اسم الفولدر واسم الباكدج في npm. خلي بالك إنه مش بيفرّق كابيتال وسمول افتراضيًا.`,
            R`[[Name]] نفسه: اسم المشروع كنص، والـ attributes اللي فوقه بتتطبق عليه هو.`,
            R`[[ValidateSet]] بيقبل القيم دي بس، وبيدّيك Tab completion ليها في الترمنال. أي قيمة تانية زي [[react]] بتترفض برسالة فيها القيم المسموحة. ومش بيفرّق كابيتال وسمول، فـ [[Node]] بتعدّي.`,
            R`[[Type]] نوع المشروع، والافتراضي [[node]] لو متبعتش.`,
            R`[[Root]] الفولدر اللي المشروع هيتعمل جواه، والافتراضي [[projects]] جوه بروفايلك. بيتحسب وقت التشغيل، وممكن تبعت [[-Root .]] عشان تعمله في المكان اللي انت فيه.`,
            R`قفلة [[param(]].`,
            R`بيخلي أي error من cmdlet يوقف السكربت. مش بيأثر على [[npm]] و [[git]] لأنهم برامج خارجية، وعشان كده بنفحص [[$LASTEXITCODE]] بعدهم بإيدينا.`,
            R`مسار فولدر المشروع: [[Join-Path]] بيلزق [[Root]] والاسم بالفاصل الصح.`,
            R`لو الفولدر موجود بالفعل، [[throw]] بيوقف السكربت برسالة فيها المسار. من غيره كان هيكتب README و .gitignore فوق ملفات مشروع موجود، وده حماية لشغلك القديم.`,
            R`بيعمل [[src]] جوه فولدر المشروع، و [[New-Item]] بيعمل الفولدرات اللي في النص لوحده (فولدر المشروع نفسه، وحتى [[Root]] لو مش موجود) في خطوة واحدة. و [[-Force]] بيمنع الـ error لو فولدر منهم موجود، و [[Out-Null]] بيرمي الـ object اللي بيرجّعه.`,
            R`بيدخل فولدر المشروع عشان كل الملفات تحت تتكتب بمسارات نسبية قصيرة، و [[npm]] و [[git]] يشتغلوا هناك. والترمنال بيفضل هناك بعد ما السكربت يخلص (مقصود هنا).`,
            R`بيكتب README بسطر عنوان. [[#]] هنا جوه نص بين [[" "]] فهو مش تعليق PowerShell، و [[$Name]] بيتبدّل بالاسم. [[-Encoding utf8]] في 5.1 بيحط BOM (3 بايت مخفيين) في أول الملف، وفي PowerShell 7 من غير BOM.`,
            R`بداية here-string: [[@"]] لازم يبقى آخر حاجة على السطر، وكل اللي بعده لحد [["@]] نص واحد على كذا سطر، وده الـ argument التاني لـ [[Set-Content]] (المحتوى).`,
            R`أول سطر في [[.gitignore]]: git يتجاهل فولدر [[node_modules]] اللي ممكن يبقى فيه آلاف الملفات اللي بتتعمل تاني بـ [[npm install]].`,
            R`[[dist/]]: فولدر الـ build الناتج، بيتعمل من الكود فمالوش مكان في git.`,
            R`[[.env]]: ملف الأسرار الحقيقية (باسوردات وتوكنز). ده أهم سطر، لأنه لو دخل أول commit السر بيفضل في تاريخ git حتى لو مسحته بعدين.`,
            R`[["@]] بيقفل الـ here-string، ولازم يبقى في أول السطر من غير ولا مسافة قبله وإلا PowerShell مش هيعرف إن النص خلص. وبعده [[-Encoding utf8]] عادي كأي parameter.`,
            R`[[.env.example]] بيوضّح للي هيشتغل على المشروع إيه المتغيرات المطلوبة، بقيم مثال مش حقيقية، وده بيدخل git عادي عكس [[.env]].`,
            R`[[-eq]] بيقارن النوع اللي اتبعت، ومش بيفرّق كابيتال وسمول، فـ [[Node]] بتدخل هنا برضه.`,
            R`[[npm init -y]] بيعمل [[package.json]] بالقيم الافتراضية من غير ما يسألك أسئلة، والاسم بياخده من اسم الفولدر. npm بيطبع الملف كله على الشاشة، و [[Out-Null]] بيخفيه.`,
            R`npm برنامج خارجي، ففشله مش بيوقف السكربت لوحده رغم [[Stop]]. [[$LASTEXITCODE]] فيه كود خروجه، ولو مش صفر [[throw]] بيوقف برسالة بدل ما يكمّل لمشروع ناقص.`,
            R`ملف بداية للكود. النص بين [[' ']] فمفيش أي تبديل جواه، والـ [[" "]] اللي جوه بتتكتب زي ما هي في الملف.`,
            R`[[else]]: يعني النوع [[static]]، مشروع HTML من غير npm.`,
            R`صفحة HTML فيها اسم المشروع كعنوان. هنا [[" "]] عشان [[$Name]] يتبدّل.`,
            R`قفلة [[if]]/[[else]].`,
            R`[[git init]] بيعمل repository جديد (فولدر [[.git]] المخفي)، و [[-q]] بيسكّت رسالة «Initialized empty Git repository».`,
            R`[[git add -A]] بيجهّز كل الملفات للـ commit. ولأن [[.gitignore]] اتكتب قبله، [[node_modules]] و [[.env]] مش هيدخلوا.`,
            R`أول commit برسالة على شكل Conventional Commits ([[chore:]] يعني تجهيزات مش ميزة). [[-q]] بيسكّت ملخص الملفات.`,
            R`لو [[user.name]] أو [[user.email]] مش متظبطين، git بيرفض الـ commit ويرجّع كود غير صفر، والرسالة بتقولك السبب الأشهر بدل ما تفضل محتار.`,
            R`رسالة النجاح بالأخضر فيها مسار المشروع، وده بيوصل لهنا بس لو كل الخطوات اللي فوق نجحت.`,
            R`[[Get-Command code]] بيدوّر على VS Code في الـ PATH، و [[-ErrorAction SilentlyContinue]] بتسكّت الـ error لو مش متسطب. لو لقاه، [[code .]] بيفتح الفولدر الحالي (المشروع) فيه؛ ولو لأ السطر بيعدّي من غير ما السكربت يفشل.`
          ],
          sol: R`جربته على PowerShell 7.6 و 5.1 (من غير سطر [[code .]])، في فولدر تجربة اسمه فيه مسافة: [[-Name my-shop -Root .]] طبع [[Created .\my-shop]] بالأخضر (وقبلها git طبع [[warning: in the working copy of 'package.json', LF will be replaced by CRLF...]]، لأن npm بيكتب package.json بنهايات سطور لينكس، وده عادي على ويندوز)، والفولدر فيه [[.git]] و [[src]] و [[.env.example]] و [[.gitignore]] و [[package.json]] و [[README.md]]، و [[git log --oneline]] فيه commit واحد [[chore: initial project structure]]. ولما عملت node_modules و .env جواه، [[git status]] مشافهمش.

الفرق في 5.1: [[-Encoding utf8]] حط BOM في أول README و .gitignore و .env.example. git عدّاها عادي، بس لو أداة بتقرا .env بتتلخبط من الـ BOM، شغّل السكربت بـ PowerShell 7 (هناك [[utf8]] من غير BOM).

[[-Name "My Shop"]] طلع [[Cannot validate argument on parameter 'Name'. The argument "My Shop" does not match the "^[a-z0-9-]+$" pattern.]] قبل ما أي حاجة تتعمل. ونفس الاسم تاني طلع [[Folder already exists: ...my-shop]]. و [[-Type static]] عمل [[src\index.html]] من غير package.json. والـ .editorconfig: سطر [[Set-Content]] زيادة بـ here-string فيه [[root = true]] وقواعد المسافات، قبل [[git add]].`
        }
      ]
    }
]);
