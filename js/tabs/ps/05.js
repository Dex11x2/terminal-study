// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "الـ Pipeline والـ Objects",
      l: 2,
      n: "الفرق الحقيقي بين PowerShell وأي شيل تاني",
      projects: [
        { lvl: 'صغير', t: R`أكبر ١٠ ملفات في الديسك ده`, what: R`[[Get-ChildItem -Recurse -File -ErrorAction SilentlyContinue | Sort-Object Length -Descending | Select-Object -First 10]] بعمود حجم بالميجا ([[@{ n='MB'; e={ ... } }]])، وصدّره CSV. من دروس «رتّب» و «اختار» و «صدّر».`, done: R`الـ CSV فيه ١٠ صفوف متربة من الأكبر، وعمود MB فيه أرقام برقمين عشرية، والملف بيتفتح في Excel صح.`, sol: R`**هتشوف إيه:** CSV فيه ١٠ صفوف من الأكبر، بعمود MB، وبيتفتح في Excel بالعربي والإنجليزي صح.

~~~powershell top10.ps1
param([string]$Path = '.', [string]$Out = 'top10.csv')
$enc = if ($PSVersionTable.PSVersion.Major -ge 6) { 'utf8BOM' } else { 'UTF8' }
Get-ChildItem $Path -Recurse -File -ErrorAction SilentlyContinue |
    Sort-Object Length -Descending |
    Select-Object -First 10 Name,
        @{ n = 'MB'; e = { [math]::Round($_.Length / 1MB, 2) } },
        @{ n = 'Folder'; e = { Split-Path $_.DirectoryName -Leaf } } |
    Export-Csv $Out -NoTypeInformation -Encoding $enc -WarningAction SilentlyContinue
~~~

~~~powershell
.\top10.ps1 -Path proj
Get-Content top10.csv | Select-Object -First 4
@(Import-Csv top10.csv).Count
Format-Hex top10.csv | Select-Object -First 1
~~~

~~~text الناتج (مشروع تجربة فيه ١٣ ملف، 7.7)
"Name","MB","Folder"
"demo.mp4","29.56","video"
"old.zip","14.88","backup"
"dump.sql","6.96","data"
10
0000000000000000 EF BB BF 22 4E 61 6D 65 22 2C 22 4D 42 22 2C 22 ï»¿"Name","MB","
~~~

في 5.1 نفس الصفوف ونفس أول bytes.

**كل حتة بتعمل إيه:**
- [[-ErrorAction SilentlyContinue]]: على [[C:\]] كله فيه فولدرات ممنوعة ([[System Volume Information]] مثلًا)، ومن غيره الشاشة تتملي أحمر. (على الديسك كله الأمر بياخد دقايق؛ جرّبه على فولدر الأول.)
- [[$enc]]: الاسم اللي بيدّي BOM مختلف بين النسختين: [[UTF8]] في 5.1 بيحط BOM، وفي 7 [[utf8]] من غير BOM فلازم [[utf8BOM]].
- عمود [[Folder]] بيقولك الملف فين من غير المسار الطويل.` },
        { lvl: 'صغير', t: R`مين بياكل الرام`, what: R`أكتر ٥ عمليات رام بعمود [[MB]] محسوب من [[WorkingSet]]، وجمع الرام بتاعتهم بـ [[Measure-Object -Sum]]. من دروس «رتّب» و «عدّ واجمع» و «اختار».`, done: R`جدول ٥ سطور متربة، وسطر أخير فيه المجموع بالميجا، والرقم قريب من اللي Task Manager بيقوله للبرامج دي.`, sol: R`**هتشوف إيه:** ٥ عمليات مترتبة بالرام، وسطر مجموع.

~~~powershell ram.ps1
$top = Get-Process |
    Sort-Object WorkingSet64 -Descending |
    Select-Object -First 5 Name, Id, @{ n = 'MB'; e = { [math]::Round($_.WorkingSet64 / 1MB) } }
$top | Format-Table -AutoSize
'total: {0} MB' -f ($top | Measure-Object MB -Sum).Sum
~~~

~~~text الناتج (جهاز التجربة، 7.7؛ أسامي البرامج اتشالت واتكتب مكانها app1..app5)
app1         1717 MB
app2         1586 MB
app3         1221 MB
app4         1182 MB
app5          613 MB
total: 6319 MB
~~~

وفحص الترتيب في السكربت رجّع [[sorted: True]]. في 5.1 الأرقام قريبة (الرام بتتغيّر كل ثانية).

**ليه:** [[WorkingSet64]] الرام اللي العملية ماسكاها دلوقتي بالبايت، وده نفس عمود «Memory» في Task Manager تقريبًا (Task Manager بيعرض «private working set»، فرقمه غالبًا أقل شوية). استخدم [[WorkingSet64]] مش [[WorkingSet]]: القديمة 32 bit وبتلف لأي عملية أكبر من ٢ جيجا. والمجموع بيتحسب من عمود [[MB]] اللي حسبناه، لأن [[Measure-Object]] بيقرا الخصايص المحسوبة عادي.

**فخ:** برامج زي المتصفح عملياتها متقسمة (عشرات [[msedge]] أو [[chrome]])، فكل واحدة لوحدها صغيرة. لو عايز «البرنامج» مش «العملية»: [[Group-Object Name]] وبعدين جمع [[WorkingSet64]] لكل جروب (نفس فكرة المشروع اللي جاي).` },
        { lvl: 'متوسط', t: R`تقرير أنواع الملفات`, what: R`لمشروع: [[Group-Object Extension]]، ولكل مجموعة العدد والحجم الكلي ([[$_.Group | Measure-Object Length -Sum]] جوه [[ForEach-Object]])، مترتب بالحجم، ومتصدّر CSV و JSON. من دروس الوحدة كلها.`, done: R`مجموع عمود العدد بيساوي [[(Get-ChildItem -Recurse -File).Count]]، ومجموع الأحجام بيساوي [[Measure-Object Length -Sum]] على المشروع كله، و [[ConvertFrom-Json]] على الـ JSON بيرجّع نفس الصفوف.`, sol: R`**هتشوف إيه:** جدول لكل امتداد: العدد والحجم، والأرقام بتقفل على المشروع كله.

~~~powershell types.ps1
param([string]$Path = '.')
$files = Get-ChildItem $Path -Recurse -File
$rep = $files | Group-Object Extension | ForEach-Object {
    $m = $_.Group | Measure-Object Length -Sum
    [pscustomobject]@{ Ext = $_.Name; Count = $m.Count; MB = [math]::Round($m.Sum / 1MB, 2); Bytes = [long]$m.Sum }
} | Sort-Object Bytes -Descending
$rep | Format-Table -AutoSize
$rep | Export-Csv types.csv -NoTypeInformation -WarningAction SilentlyContinue
$rep | ConvertTo-Json | Set-Content types.json
"count sum=$(($rep | Measure-Object Count -Sum).Sum) files=$($files.Count)"
"bytes sum=$(($rep | Measure-Object Bytes -Sum).Sum) all=$(($files | Measure-Object Length -Sum).Sum)"
~~~

~~~text الناتج (.\types.ps1 -Path proj، 7.7)
Ext   Count    MB    Bytes
---   -----    --    -----
.mp4      1 29.56 31000000
.zip      1 14.88 15600000
.sql      1  6.96  7300000
.jpg      1  2.29  2400000
.json     1  0.05    52000
.png      1  0.05    48000
.md       3  0.01    12300
.js       3  0.01     8600
.html     1  0.00     3100

count sum=13 files=13
bytes sum=56424000 all=56424000
~~~

والتأكيد من الـ JSON: [[$back = Get-Content types.json -Raw | ConvertFrom-Json]] رجّع ٩ صفوف، أولها [[.mp4 31000000]]. في 5.1 نفس الأرقام.

**كل حتة بتعمل إيه:**
- [[$_.Group]] جوه [[ForEach-Object]] بعد [[Group-Object]]: الملفات اللي في الجروب ده، فـ [[Measure-Object]] عليها بيجمع حجم الامتداد بس.
- عمود [[Bytes]] بالرقم الكامل جنب [[MB]]: الترتيب بيبقى بـ [[Bytes]] لأن [[MB]] المقرّب بيخلّي [[.md]] و [[.js]] متساويين ([[0.01]])، والجمع بيقفل بالظبط.
- السطرين الأخيرين هما الـ «done»: لو المجموع مختلف يبقى فيه ملف اتحسب مرتين أو اتنسى.

**فخ:** الملفات اللي ملهاش امتداد ([[Dockerfile]] و [[LICENSE]]) بتتجمع في جروب اسمه فاضي. لو عايزها تبان: [[Ext = if ($_.Name) { $_.Name } else { '(none)' }]].` },
        { lvl: 'متوسط', t: R`إيه اللي اتغيّر من آخر مرة`, what: R`أول تشغيلة بتحفظ [[inventory.csv]] فيه الاسم والحجم و [[LastWriteTime]] لكل ملف. التشغيلة التانية بتقرا الـ CSV القديم بـ [[Import-Csv]] وتطلّع الملفات الجديدة واللي حجمها اتغيّر. خد بالك إن [[Import-Csv]] بيرجّع كل حاجة نص، فحوّل الحجم لرقم بـ [[$size = [long]$_.Length]] قبل ما تقارن. من الوحدة دي و «قراءة وكتابة».`, done: R`تعمل ملف جديد وتعدّل ملف قديم بين التشغيلتين: الاتنين بيظهروا بس، ومفيش ولا ملف «اتغيّر» وهو متلمسش.`, sol: R`**هتشوف إيه:** أول تشغيلة بتحفظ، والتانية من غير تغيير مبتطبعش حاجة، وبعد تعديل وإضافة ومسح بيطلع التلاتة بس.

~~~powershell changes.ps1
param([string]$Root = '.', [string]$Db = 'inventory.csv')
$now = Get-ChildItem $Root -Recurse -File | Where-Object Name -ne (Split-Path $Db -Leaf) |
    Select-Object @{ n = 'Path'; e = { $_.FullName.Substring((Resolve-Path $Root).Path.Length).TrimStart('\') } }, Length, @{ n = 'LastWriteTime'; e = { $_.LastWriteTime.ToString('o') } }
if (Test-Path $Db) {
    $old = @{}
    Import-Csv $Db | ForEach-Object { $old[$_.Path] = $_ }
    foreach ($f in $now) {
        $o = $old[$f.Path]
        if (-not $o) { "NEW      $($f.Path)" }
        elseif ([long]$o.Length -ne [long]$f.Length -or $o.LastWriteTime -ne $f.LastWriteTime) { "CHANGED  $($f.Path)  $($o.Length) -> $($f.Length)" }
    }
    foreach ($p in $old.Keys) { if ($now.Path -notcontains $p) { "DELETED  $p" } }
} else { "first run: $(@($now).Count) files saved" }
$now | Export-Csv $Db -NoTypeInformation -WarningAction SilentlyContinue
~~~

~~~powershell
.\changes.ps1 -Root proj
.\changes.ps1 -Root proj                 # مفيش تغيير
New-Item proj\src\new-feature.js; Add-Content proj\docs\notes.md 'more'; Remove-Item proj\backup\old.zip
.\changes.ps1 -Root proj
~~~

~~~text الناتج (7.7 و 5.1)
first run: 13 files saved
CHANGED  docs\notes.md  1200 -> 1206
NEW      src\new-feature.js
DELETED  backup\old.zip
~~~

(التشغيلة التانية مطبعتش ولا سطر.)

**كل حتة مهمة:**
- المسار **نسبي** للفولدر ([[Substring]]): لو نقلت الفولدر كله أو شغّلته من مكان تاني، المفاتيح تفضل زي ما هي.
- [[$old]] hashtable بالمسار، فالبحث عن كل ملف لحظي بدل [[Where-Object]] على الـ CSV كله لكل ملف.
- [[[long]$o.Length]]: من الـ CSV القيمة نص. الفخ اتجرّب: [['900' -gt '10000']] رجّع **True** (مقارنة نصوص)، و [[[long]'900' -gt [long]'10000']] رجّع False.
- [[ToString('o')]]: الوقت بصيغة ISO كاملة لحد أجزاء الثانية، فالمقارنة كنص بالظبط. لو سبت [[LastWriteTime]] زي ما هو، [[Export-Csv]] هيكتبه بصيغة الجهاز (ممكن من غير ثواني) والمقارنة تبوظ.
- [[DELETED]] زيادة عن المطلوب، بس من غيرها ملف ممسوح مبيبانش خالص.` },
        { lvl: 'كبير', t: R`تقرير ديسك أسبوعي`, what: R`سكربت [[disk-report.ps1]]: لكل فولدر في المستوى الأول من مسار بتديهوله، الحجم والعدد ([[ForEach-Object]] و [[Measure-Object]])، مع [[-ErrorAction SilentlyContinue -ErrorVariable skipped]] عشان الفولدرات الممنوعة متوقفوش، وعدد الحاجات اللي اتعدّت بيتكتب في التقرير. الناتج CSV اسمه فيه التاريخ ([[disk-2026-10-29.csv]]) في فولدر [[reports]]، وسطر في [[disk.log]] فيه الوقت والمسار والمجموع. ولو المسار مش موجود يقف برسالة. بيجمع الوحدة دي مع «ملفات وفولدرات» و «قراءة وكتابة».`, done: R`على [[C:\Users\you]] بيخلص من غير ما يقف عند فولدر ممنوع، ومجموع الأحجام في الـ CSV قريب من Properties في Explorer. وتشغيله مرتين في نفس اليوم بيكتب فوق تقرير اليوم بس، وفي يوم تاني بيعمل ملف جديد، واللوج فيه سطر لكل تشغيلة.`, ext: R`قارن تقرير النهارده بآخر تقرير وطلّع الفولدرات اللي كبرت أكتر من ١٠٪، واعمله HTML بـ [[ConvertTo-Html]]، وبعد وحدة المهام المجدولة شغّله كل جمعة لوحده.`, sol: R`**هتشوف إيه:** تقرير لكل فولدر، ميقفش عند الممنوع، بتاريخ في الاسم، ولوج بسطر لكل تشغيلة.

~~~powershell disk-report.ps1
# disk-report.ps1: حجم وعدد ملفات كل فولدر في المستوى الأول
param([Parameter(Mandatory)][string]$Path, [string]$OutDir = 'reports')
if (-not (Test-Path $Path -PathType Container)) { Write-Host "المسار مش موجود: $Path" -ForegroundColor Red; exit 2 }
New-Item -ItemType Directory $OutDir -Force | Out-Null
$skippedAll = 0
$rows = Get-ChildItem $Path -Directory -Force -ErrorAction SilentlyContinue | ForEach-Object {
    $m = Get-ChildItem $_.FullName -Recurse -File -Force -ErrorAction SilentlyContinue -ErrorVariable skipped | Measure-Object Length -Sum
    $script:skippedAll += $skipped.Count
    [pscustomobject]@{ Folder = $_.Name; Files = $m.Count; MB = [math]::Round(($m.Sum + 0) / 1MB, 2); Skipped = $skipped.Count }
} | Sort-Object MB -Descending
$csv = Join-Path $OutDir ('disk-{0:yyyy-MM-dd}.csv' -f (Get-Date))
$rows | Export-Csv $csv -NoTypeInformation -WarningAction SilentlyContinue
$total = [math]::Round(($rows | Measure-Object MB -Sum).Sum, 2)
Add-Content (Join-Path $OutDir 'disk.log') ('{0:s} {1} total={2}MB folders={3} skipped={4}' -f (Get-Date), $Path, $total, @($rows).Count, $skippedAll)
$rows | Format-Table -AutoSize | Out-String -Width 120
"total: $total MB, skipped: $skippedAll -> $csv"
~~~

~~~text .\disk-report.ps1 -Path proj (7.7)
Folder Files    MB Skipped
------ -----    -- -------
video      1 29.56       0
data       2  7.01       0
public     3  2.34       0
docs       2  0.01       0
src        4  0.01       0
backup     0  0.00       0

total: 38.93 MB, skipped: 0 -> reports\disk-2026-12-23.csv
~~~

**التأكيدات اللي اتعملت:**
- المجموع: [[(Get-ChildItem proj -Recurse -File | Measure-Object Length -Sum).Sum / 1MB]] = [[38.93]]، نفس التقرير.
- تشغيلة تانية في نفس اليوم: لسه ملف CSV **واحد** في [[reports]] (اتكتب فوقه)، و [[disk.log]] بقى فيه سطرين:

~~~text
<time> C:\Users\student\lab\proj total=38.93MB folders=6 skipped=0
<time> C:\Users\student\lab\proj total=38.93MB folders=6 skipped=0
~~~

- فولدر فيه حاجة ممنوعة (قراية بس، مسار نظام فيه فولدر فرعي محمي): [[.\disk-report.ps1 -Path C:\Windows\System32\LogFiles -OutDir reports2]] خلص ([[exit=0]]) وكتب [[skipped: 1]]، والسطر اللي فيه [[Skipped]] أكبر من صفر كان فولدر [[WMI]].
- مسار مش موجود: [[المسار مش موجود: C:\nope-folder-xyz]] و [[exit=2]].
- في 5.1 نفس الأرقام؛ الفولدرين المتساويين ([[docs]] و [[src]] الاتنين [[0.01]]) طلعوا بترتيب مختلف.

**كل حتة مهمة:**
- [[-ErrorVariable skipped]]: بيجمع الأخطاء اللي [[SilentlyContinue]] خبّاها في متغير، فتعرف كام حاجة ماتقريتش بدل ما تتجاهلها وانت مش واخد بالك. والرقم في التقرير بيقولك «الحجم ده ناقص».
- [[$script:skippedAll]]: جوه [[ForEach-Object]] الـ scriptblock بيشوف متغيرات السكربت، بس [[$script:]] بيوضّح إنك بتعدّل متغير السكربت (وحدة الـ scope بتشرحها).
- [[($m.Sum + 0)]]: فولدر فاضي ([[backup]] بعد ما اتمسح منه الملف) [[Sum]] بتاعه [[$null]]، و [[+ 0]] بيخليه صفر.
- [[{0:yyyy-MM-dd}]]: التاريخ في الاسم، فنفس اليوم = نفس الملف، ويوم جديد = ملف جديد. (اختبار «يوم تاني» محتاج تستنى يوم أو تغيّر ساعة الجهاز، وتغيير الساعة تعديل في النظام، فاتأكدنا بالمنطق: الاسم معمول من [[Get-Date]].)
- [[-Force]]: الفولدرات المخفية زي [[AppData]] هي غالبًا أكبر حاجة في فولدر اليوزر، ومن غيره مش هتتحسب.

**على [[C:\Users\you]] الحقيقي:** نفس الأمر، وبياخد من ثواني لدقايق حسب عدد الملفات. والمجموع هيبقى أقل شوية من Explorer لو فيه حاجات اتعدّت (الرقم في Skipped).` },
        { lvl: 'فكرة', t: R`داشبورد جهازك`, what: R`اختار الأرقام اللي بتهمك عن جهازك (أكبر فولدرات، وأكتر برامج رام، وملفات اتعدّلت النهارده، وعدد ملفات كل نوع...) وطلّعهم كلهم في JSON واحد أو جدول واحد. انت اللي بتختار الأرقام وشكل العرض.`, done: R`أمر واحد بيطلّع التقرير في أقل من دقيقة، وكل رقم فيه تقدر تتأكد منه بأمر لوحده.`, ext: R`حوّل الـ JSON لصفحة HTML بـ [[ConvertTo-Html]]، واحفظ نسخة كل يوم وقارن بالأمس، وبعد وحدة المهام المجدولة خليه يشتغل لوحده.`, sol: R`**نسخة نموذجية:** JSON واحد فيه ٤ أرقام، كل رقم جاي من أمر تقدر تشغّله لوحده.

~~~powershell dashboard.ps1
param([string]$Path = '.')
$files = Get-ChildItem $Path -Recurse -File -ErrorAction SilentlyContinue
$dash = [ordered]@{
    generatedAt  = (Get-Date).ToString('s')
    topFolders   = Get-ChildItem $Path -Directory | ForEach-Object {
                       [pscustomobject]@{ Name = $_.Name; MB = [math]::Round(((Get-ChildItem $_.FullName -Recurse -File | Measure-Object Length -Sum).Sum + 0) / 1MB, 2) }
                   } | Sort-Object MB -Descending | Select-Object -First 3
    changedToday = @($files | Where-Object LastWriteTime -ge (Get-Date).Date).Count
    byType       = $files | Group-Object Extension -NoElement | Sort-Object Count -Descending | Select-Object -First 3 Name, Count
    topRamMB     = (Get-Process | Sort-Object WorkingSet64 -Descending | Select-Object -First 3 | Measure-Object WorkingSet64 -Sum).Sum / 1MB -as [int]
}
$dash | ConvertTo-Json -Depth 5 | Set-Content dashboard.json
~~~

~~~text الناتج: أجزاء من dashboard.json بعد ConvertFrom-Json (.\dashboard.ps1 -Path proj، 7.7)
changedToday : 13

Name      MB
----      --
video  29.56
data    7.01
public  2.34

Name  Count
----  -----
.js       4
.md       3
.html     1
~~~

الأمر خلص في [[0.1]] ثانية على المشروع ده. في 5.1 نفس الأرقام، بس تالت امتداد طلع [[.png]] بدل [[.html]] (الاتنين عددهم ١، والترتيب بين المتساويين مش ثابت).

**ليه الاختيارات دي:**
- [[[ordered]]]: الـ JSON بيطلع بنفس ترتيب المفاتيح اللي كتبتها، فالتقرير يتقرا من فوق لتحت.
- [[-Depth 5]]: [[topFolders]] لستة objects جوه object، يعني عمق ٢ أو ٣. من غير [[-Depth]] أي حاجة أعمق من ٢ بتتحول لنص (وحدة «قراءة وكتابة»).
- [[$files]] بيتقري مرة واحدة ويستخدمه رقمين، فالسكربت أسرع.
- [[(Get-Date).Date]] = النهارده الساعة ١٢ بالليل، فـ «اتعدّل النهارده» = [[LastWriteTime]] أكبر منها.

«خليه بتاعك»: زوّد المساحة الفاضية في الديسك ([[Get-PSDrive C]] في وحدة النظام)، أو اكتبه HTML بـ [[ConvertTo-Html]].` },
      ],
      items: [
        {
          cmd: "Where-Object",
          title: "فلتر",
          desc: R`[[Where-Object]] بيفلتر: بيعدّي من الـ pipe الـ objects اللي الشرط عليها صح بس، زي [[grep]] بس على الخصائص مش على النص. اختصاراته [[where]] و [[?]].

المقارنة في PowerShell بكلمات مش رموز: [[-gt]] أكبر من، [[-lt]] أصغر من، [[-eq]] يساوي، [[-ne]] مش يساوي، [[-like]] مع wildcard زي [["*.log"]]، و [[-match]] مع regex. ليه مش [[>]]؟ لأن [[>]] في الشيل معناها «اكتب في ملف». الشرح الكامل للعوامل دي في درس «عوامل المقارنة» في المستوى التالت.

فيه شكلين للكتابة: المختصر [[Where-Object CPU -gt 100]] (اسم الخاصية وبعدها المقارنة) لما الشرط بسيط، والكامل [[Where-Object { $_.Length -gt 1MB }]] لما الشرط أعقد: الأقواس المعقوفة كود بيتنفذ لكل object، و [[$_]] هو الـ object الحالي. و [[1MB]] رقم جاهز (1048576 بايت)، ومعاه [[1KB]] و [[1GB]].`,
          example: R`Get-Process | Where-Object CPU -gt 100
Get-ChildItem -File | Where-Object { $_.Length -gt 1MB }
Get-Service | Where-Object Status -eq Running`,
          try: "اعرض الملفات اللي اتعدلت النهارده بس: [[Where-Object LastWriteTime -gt (Get-Date).Date]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Get-ChildItem -File | Where-Object Extension -eq '.log']].`, done: R`ملفات log بس، وعددها بيساوي [[(Get-ChildItem *.log).Count]].`, sol: R`~~~powershell
Get-ChildItem -File | Where-Object Extension -eq '.log'
(Get-ChildItem *.log).Count
~~~

~~~text الناتج (فولدر تجربة فيه ١٠ ملفات، الأسامي بس، 7.7 و 5.1)
app.log
error.log
2
~~~

**ليه:** [[Where-Object Extension -eq '.log']] الشكل المختصر لـ [[Where-Object { $_.Extension -eq '.log' }]]: بيعدّي كل ملف ويسيب اللي الخاصية [[Extension]] بتاعته [[.log]]. و [[Extension]] فيها النقطة، فلو كتبت [['log']] من غير نقطة مش هيطلع ولا ملف. [[Get-ChildItem *.log]] بيفلتر بالاسم وقت القراية، فالعددين لازم يبقوا زي بعض. الفرق: [[*.log]] أسرع لأن الفلترة بتحصل جوه [[Get-ChildItem]]، و [[Where-Object]] بيقدر يفلتر بأي خاصية مش الاسم بس.` },
            { lvl: 'تطبيق', t: R`**مسألة:** الملفات اللي أكبر من 1MB **و** اتعدّلت في آخر ٧ أيام: [[Where-Object { $_.Length -gt 1MB -and $_.LastWriteTime -gt (Get-Date).AddDays(-7) }]].`, done: R`كل ملف في الناتج الشرطين عليه صح (اتأكد من اتنين بـ [[Get-Item]])، ولو غيّرت [[1MB]] لـ [[0]] العدد بيزيد أو بيفضل زي ما هو، عمره ما بيقلّ.`, sol: R`~~~powershell
Get-ChildItem -File | Where-Object { $_.Length -gt 1MB -and $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
@(Get-ChildItem -File | Where-Object { $_.Length -gt 0 -and $_.LastWriteTime -gt (Get-Date).AddDays(-7) }).Count
~~~

~~~text الناتج (الأسامي، 7.7 و 5.1)
big.bin
7
~~~

**ليه:** في الفولدر ده [[big.bin]] (حوالي ٢.١ ميجا ومتعدّل النهارده) و [[old.zip]] (١.٤ ميجا بس آخر تعديل من ٣٠ يوم). [[-and]] لازم الشرطين يبقوا صح، فـ [[old.zip]] اتشال بالشرط التاني. و [[1MB]] رقم جاهز في PowerShell (= ١٠٤٨٥٧٦). لما خليت الحد [[0]] العدد بقى ٧: الشرط بقى أسهل فالعدد زاد. القاعدة دي (شرط أسهل = عدد أكبر أو زي ما هو) طريقة سريعة تتأكد إن الفلتر مش مقلوب.

**الغلطة الشائعة:** [[(Get-Date).AddDays(-7)]] من غير القوسين حوالين [[Get-Date]]: PowerShell هيعتبر [[.AddDays]] جزء من اسم الأمر.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** قارن [['README.MD' -like '*.md']] بـ [['README.MD' -clike '*.md']]، وبعدين هات الملفات اللي امتدادها [[.md]] بالظبط بحروف صغيرة بس.`, done: R`[[-like]] بيرجّع True و [[-clike]] بيرجّع False (الـ c يعني case-sensitive). و [[Where-Object Name -clike '*.md']] بيستبعد [[README.MD]] ويجيب [[notes.md]].`, sol: R`~~~powershell
'README.MD' -like '*.md'
'README.MD' -clike '*.md'
Get-ChildItem -File | Where-Object Name -clike '*.md'
~~~

~~~text الناتج (7.7 و 5.1)
True
False
notes.md
~~~

**ليه:** كل عوامل المقارنة في PowerShell ([[-eq]] و [[-like]] و [[-match]]...) مش بتفرّق بين الكبير والصغير افتراضيًا، وليها نسخة بـ [[c]] قدامها بتفرّق ([[-ceq]] و [[-clike]] و [[-cmatch]])، ونسخة بـ [[i]] بتقول «مش بيفرّق» صراحةً. [[README.MD]] اتشال بـ [[-clike]] لأن امتداده كبير.

إمتى يهمك ده في ويندوز: الملفات نفسها مش بتفرّق، بس لما ترفع على سيرفر لينكس [[README.MD]] و [[readme.md]] ملفين مختلفين، ففحص زي ده بيمسك الاختلاف قبل الرفع.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** حد كتب [[Get-ChildItem -File | Where-Object Length > 1KB]] زي ما بيكتب في bash. شغّله في فولدر تجربة، واعرف حصل إيه بالظبط، وصلّحه.`, done: R`الأمر مطبعش حاجة، وظهر ملف جديد اسمه [[1024]]: الـ [[>]] في PowerShell تحويل لملف، و [[1KB]] اتحسبت رقم. يعني الناتج اتكتب في الملف ده. التصليح [[Where-Object Length -gt 1KB]]، وامسح ملف [[1024]].`, sol: R`~~~powershell
Get-ChildItem -File | Where-Object Length > 1KB
Get-ChildItem -Name
Get-Content 1024
~~~

~~~text الناتج (فولدر فيه x.txt بحجم 5000 و y.txt بحجم 10، 7.7)
1024
x.txt
y.txt

    Directory: C:\Users\student\lab\w3

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---          12/23/2026  6:51 AM           5000 x.txt
-a---          12/23/2026  6:51 AM             10 y.txt
~~~

**إيه اللي حصل بالظبط:** PowerShell قرا السطر كده: [[Where-Object Length]] (من غير عامل مقارنة = «اللي الـ Length بتاعه مش صفر»)، وبعدين [[> 1KB]] = «ابعت الناتج لملف اسمه 1KB»، و [[1KB]] اتحسبت رقم فالملف اسمه [[1024]]. الشاشة فضيت لأن الناتج كله راح الملف، وفيه الملفين كلهم (الفلتر ماشتغلش).

**التصليح:**

~~~powershell
Get-ChildItem -File | Where-Object Length -gt 1KB
Remove-Item 1024
~~~

~~~text الناتج
x.txt
~~~

(اتعرض هنا الاسم بس.) في 5.1 نفس الحاجة بالظبط، والملف [[1024]] نفسه طلع أكبر من 1KB فكان هيظهر في الفلتر المتصلّح لو مامسحتوش الأول. عوامل المقارنة في PowerShell كلها بشرطة: [[-gt]] و [[-lt]] و [[-ge]] و [[-le]] و [[-eq]] و [[-ne]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** على خدمات جهازك (قراءة بس): هات الخدمات اللي شغالة دلوقتي ومع ذلك نوع تشغيلها [[Manual]] بشرطين جوه [[Where-Object { ... -and ... }]]، وعدّهم.`, done: R`الأمر [[Get-Service | Where-Object { $_.Status -eq 'Running' -and $_.StartType -eq 'Manual' }]] رجّع رقم (عندنا [[55]] في 7 و 5.1)، وكاتب جملة بتفسّر إزاي خدمة Manual تبقى شغالة (برنامج تاني شغّلها لما احتاجها).`, sol: R`~~~powershell
Get-Service | Where-Object { $_.Status -eq 'Running' -and $_.StartType -eq 'Manual' } | Measure-Object
@(Get-Service | Where-Object { $_.Status -eq 'Running' -and $_.StartType -eq 'Manual' }).Count
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1)
55
~~~

**ليه:** [[Get-Service]] قراية بس، مش بيغيّر حاجة. [[Status]] حالة الخدمة دلوقتي و [[StartType]] هتبدأ إزاي: [[Automatic]] مع الويندوز، و [[Manual]] لما حد يطلبها، و [[Disabled]] متقفلة. والـ [[@( )]] بيضمن إن [[.Count]] يشتغل حتى لو النتيجة خدمة واحدة.

**إزاي Manual تبقى شغالة:** Manual معناها «متبدأش لوحدك مع الويندوز»، مش «متشتغلش». برنامج أو خدمة تانية أو trigger (توصيل جهاز USB، فتح Store...) بيطلبها فتشتغل. فالرقم ده طبيعي، والعدد بيختلف من جهاز لجهاز ومن ساعة لساعة.` },
          ],
          deep: {
            why: "فلترة الـ objects اللي طالعة من أمر قبله. زي grep بس بيفهم الـ properties مش النص.",
            how: R`[[Where-Object { $_.CPU -gt 10 }]]: الكود بين الأقواس بيتنفّذ مرة لكل object جاي من الشمال، و [[$_]] (أو [[$PSItem]]) هو الـ object ده. لو الكود رجّع True الـ object بيعدّي، لو False بيتشال.

عوامل المقارنة: [[-gt]] أكبر، و [[-lt]] أصغر، و [[-eq]] يساوي، و [[-ne]] مش يساوي، و [[-like "text*"]] wildcard، و [[-match]] regex. وكلهم مش بيفرّقوا كابيتال من سمول إلا لو حطيت c قبلهم زي [[-ceq]]. ولو الشرط خاصية واحدة ومقارنة واحدة، الشكل المختصر أوضح: [[Where-Object Name -eq "chrome"]].

واختصاراته [[where]] و [[?]]. ولو الأمر نفسه عنده فلتر زي [[-Filter]] أو [[-Name]] استخدمه الأول، لأنه بيفلتر قبل ما يعمل objects فبيبقى أسرع بكتير.`,
            when: "تلاقي processes بتاكل أكتر من X رام. تلاقي services واقفة. تفلتر ملفات بحجم معين.",
            mistakes: "نسيان [[$_]] جوه الـ block. [[.CPU]] لوحدها مش شايلة حاجة."
          },
          teach: R`## الفكرة

[[Where-Object]] بيقف في نص الـ pipe زي البوّاب: كل object جاي بيتسأل سؤال، اللي إجابته True بيعدّي، والباقي بيتشال. السؤال ده اسمه الشرط. اتجرب في PowerShell 7.6.

---

## ١. [[Get-Process | Where-Object CPU -gt 100]]

| الحتة | معناها |
|---|---|
| [[Get-Process]] | object لكل برنامج شغال |
| [[Where-Object]] | عدّي اللي الشرط عليه صح بس |
| [[CPU]] | اسم الخاصية اللي هنسأل عنها |
| [[-gt]] | greater than: أكبر من |
| [[100]] | الرقم |

### [[CPU]] هنا معناها إيه؟

**ثواني**: الوقت اللي المعالج قضّاه شغال للبرنامج ده من ساعة ما اتفتح، مش نسبة مئوية. فبرنامج فاتح من الصبح ممكن يبقى عنده ٨٠ ثانية وهو دلوقتي نايم.

على الجهاز هنا الأمر مطبعش ولا سطر: مفيش برنامج عدّى ١٠٠ ثانية. أعلى واحد كان ٨٦.٨٤. فجربت بـ ٢٠:

~~~powershell
Get-Process | Where-Object CPU -gt 20 | Select-Object Name, Id, CPU
~~~

~~~text جزء من الناتج
Name                  Id   CPU
----                  --   ---
AUEPMaster         12404 86.84
chrome             34780 49.61
Code               22444 62.11
explorer           12932 24.95
~~~

([[Select-Object]] اختار ٣ أعمدة بس عشان الجدول يبقى صغير، الدرس اللي بعده.)

ده **الشكل المختصر**: اسم الخاصية، وبعده المقارنة، وبعده القيمة.

---

## ٢. [[Get-ChildItem -File | Where-Object { $_.Length -gt 1MB }]]

ده **الشكل الكامل**:

- [[{ }]] script block: كود بيتنفذ لكل object.
- [[$_]] الـ object اللي عليه الدور.
- [[$_.Length]] حجمه بالبايت.
- [[1MB]] رقم جاهز = 1048576.

~~~text الناتج (فولدر فيه big.bin حجمه 2000000 بايت)
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:38 AM        2000000 big.bin
~~~

إمتى الشكل الكامل؟ لما الشرط فيه أكتر من حاجة، زي [[{ $_.Length -gt 1MB -and $_.Extension -eq ".log" }]] ([[-and]] = «و»).

---

## ٣. [[Get-Service | Where-Object Status -eq Running]]

[[-eq]] = equal: يساوي. و [[Running]] من غير علامات تنصيص شغالة هنا لأنها كلمة واحدة.

~~~text أول الناتج
Status   Name               DisplayName
------   ----               -----------
Running  AMD Crash Defende… AMD Crash Defender Service
Running  AMD External Even… AMD External Events Utility
Running  AnyDesk            AnyDesk Service
~~~

عدّيتهم: [[(Get-Service).Count]] طلع 308 خدمة، والشغال منهم ([[(Get-Service | Where-Object Status -eq Running).Count]]) 146. يعني الفلتر شال 162.

والعلامة [[…]] في آخر الاسم معناها إن الاسم أطول من العمود فاتقص.

---

## ٤. الشكلين بالأسماء الكاملة: [[-FilterScript]] و [[-Property]] / [[-Value]]

[[Where-Object]] ليه شكلين، وكل واحد وراه parameters بأسماء. لما تفهمهم هتفهم ليه السطرين دول بيعملوا نفس الحاجة:

~~~powershell
$apps = @(
  [pscustomobject]@{ Name = 'api'; Port = 3000; Up = $true }
  [pscustomobject]@{ Name = 'web'; Port = 8080; Up = $false }
  [pscustomobject]@{ Name = 'db';  Port = 5432; Up = $true }
)
($apps | Where-Object -FilterScript { $_.Port -gt 4000 }).Name -join ', '
($apps | Where-Object -Property Port -GT -Value 4000).Name -join ', '
($apps | Where-Object -Property Up -EQ -Value $true).Name -join ', '
($apps | Where-Object -Not Up).Name -join ', '
($apps | Where-Object Up).Name -join ', '
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
web, db
web, db
api, db
web
api, db
~~~

في Windows PowerShell 5.1 كل السطور زيها ما عدا [[-Not]]: [[Parameter cannot be processed because the parameter name 'Not' is ambiguous. Possible matches include: -NotLike -NotMatch -NotContains -NotIn.]] لأن [[-Not]] اتضاف في PowerShell 7، فـ 5.1 فهمه أول حروف من parameters تانية. البديل هناك [[Where-Object { -not $_.Up }]].

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Where-Object -FilterScript { $_.Port -gt 4000 }]] | الـ scriptblock اللي بين [[{ }]]. لما تكتب [[Where-Object { ... }]] ده هو اللي بيتملي من غير ما تكتب اسمه | أي شرط فيه أكتر من خاصية، أو [[-and]] و [[-or]]، أو حسابات |
| [[Where-Object -Property Port -GT -Value 4000]] | الشكل المختصر بأسماءه: [[-Property]] اسم الخاصية، والمقارنة ([[-GT]] و [[-EQ]] و [[-Like]]...) parameter، و [[-Value]] القيمة. [[Where-Object Port -gt 4000]] هو نفسه | شرط واحد بسيط. أسرع في الكتابة وأوضح |
| [[Where-Object Up]] | خاصية لوحدها من غير مقارنة: اللي قيمتها «true-ish» (مش [[$false]] ولا [[0]] ولا فاضية) | «اللي شغالين بس» |
| [[Where-Object -Not Up]] | العكس: اللي الخاصية بتاعتهم false أو فاضية أو مش موجودة. PowerShell 7 بس | «اللي واقفين»، أو العناصر اللي ناقصها خاصية |

---

## الخلاصة: عوامل المقارنة

| العامل | معناه | مثال |
|---|---|---|
| [[-eq]] | يساوي | [[Status -eq Running]] |
| [[-ne]] | مش يساوي | [[Status -ne Running]] |
| [[-gt]] / [[-lt]] | أكبر / أصغر | [[CPU -gt 20]] |
| [[-ge]] / [[-le]] | أكبر أو يساوي / أصغر أو يساوي | [[Length -ge 1KB]] |
| [[-like]] | بالـ wildcard | [[Name -like "*.log"]] |
| [[-match]] | بالـ regex | [[Name -match '^n\d']] |

ليه مش [[>]]؟ لأن [[>]] في الشيل معناها «اكتب في ملف»: [[CPU > 100]] هتعمل ملف اسمه 100.`,
          lines: [
            R`[[Get-Process]] بيبعت object لكل عملية، و [[Where-Object]] بيسيب اللي الشرط عليها صح بس. [[CPU -gt 100]] الشكل المختصر: اسم الخاصية وبعدين المقارنة. وخلي بالك إن [[CPU]] هنا مش نسبة مئوية: ده إجمالي ثواني المعالج اللي العملية استهلكتها من ساعة ما اشتغلت، فـ 100 يعني ١٠٠ ثانية.`,
            R`[[-File]] بيجيب الملفات بس، و [[Where-Object { }]] الشكل الكامل: الكود بين الأقواس بيتنفّذ لكل ملف، و [[$_]] هو الملف الحالي، و [[$_.Length]] حجمه بالبايت. [[1MB]] = 1048576. الشكل ده لازم لما الشرط أعقد، زي شرطين مع [[-and]]: [[{ $_.Length -gt 1MB -and $_.Extension -eq ".log" }]].`,
            R`[[Status]] خاصية في كل خدمة، و [[-eq Running]] بيسيب الشغالة بس. الـ Status مش نص، ده enum (قيمة من لستة ثابتة: Running و Stopped و Paused...)، بس PowerShell بيحوّل كلمة Running لوحده عشان المقارنة تشتغل. ولو كتبتها غلط زي Runing مش هيطلع error خالص، هيرجع فاضي (جربتها في 5.1 و 7.6)، فلو الناتج فاضي راجع الكلمة الأول.`,
          ],
          sol: R`[[Get-ChildItem -File | Where-Object LastWriteTime -gt (Get-Date).Date]] بيعرض الملفات اللي اتعدلت النهارده بس. جربتها بعد ما عملت كام ملف فظهروا هما بس. [[(Get-Date).Date]] معناها النهارده الساعة 12 بالليل، فأي حاجة اتعدلت بعدها تبقى من النهارده.

لو طلعلك ولا حاجة، جرب [[New-Item test.txt]] وشغله تاني، المفروض يظهر. ولو كتبت [[-gt Get-Date]] من غير أقواس هيطلع error، لأن PowerShell هيعتبر Get-Date كلمة نص مش أمر. والأقواس حوالين [[(Get-Date)]] هي اللي بتنفذ الأمر الأول وتاخد منه [[.Date]].`
        },
        {
          cmd: "Select-Object",
          title: "اختار أعمدة أو عدد",
          desc: R`[[Select-Object]] (اختصاره [[select]]) بيختار أعمدة أو عدد صفوف من الناتج. [[Name, Id, CPU]] أسامي الخصائص اللي عايزها مفصولة بفواصل، فالجدول يبقى فيه الأعمدة دي بس، زي [[cut]] في bash بس على أسامي مش أرقام أعمدة.

[[-First 5]] أول ٥ بس (زي [[head -5]])، و [[-Last 5]] آخر ٥ (زي tail)، و [[-Skip 2]] يعدّي أول اتنين، و [[-Unique]] يشيل المكرر. و [[-ExpandProperty Name]] بيطلع القيمة نفسها كنص عادي بدل جدول بعمود اسمه Name، ودي اللي محتاجها لما هتبعت الأسامي لأمر تاني أو تكتبها في ملف.

متتلخبطش بينه وبين Where-Object: Select بيختار أعمدة أو عدد، Where بيختار صفوف بشرط. ولو كتبت اسم خاصية مش موجود مش هيطلع error، هيطلعلك عمود فاضي، فاتأكد من الأسامي بـ Get-Member.`,
          example: R`Get-Process | Select-Object Name, Id, CPU -First 5
Get-ChildItem | Select-Object -ExpandProperty Name`,
          try: "اعرض اسم وحجم كل ملف في فولدر.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Get-ChildItem | Select-Object Name, Length -First 3]].`, done: R`جدول بعمودين بس وتلات صفوف بالظبط.`, sol: R`~~~powershell
Get-ChildItem | Select-Object Name, Length -First 3
~~~

~~~text الناتج (7.7 و 5.1)
Name    Length
----    ------
w3
a.txt   10
app.log 3000
~~~

**ليه:** [[Select-Object]] بيعمل objects جديدة فيها الخصايص اللي اخترتها بس، و [[-First 3]] بيقف بعد ٣. لاحظ أول صف: [[w3]] فولدر، والفولدر ملوش [[Length]] فالخانة فاضية. لو عايز ملفات بس: [[Get-ChildItem -File]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قارن [[(Get-ChildItem | Select-Object Name)[0].GetType().Name]] بـ [[(Get-ChildItem | Select-Object -ExpandProperty Name)[0].GetType().Name]].`, done: R`الأول [[PSCustomObject]] (object فيه عمود Name)، والتاني [[String]] (الاسم نفسه)، في 7 و 5.1. وده الفرق لما تبعت الناتج لأمر بيستنى نص.`, sol: R`~~~powershell
(Get-ChildItem | Select-Object Name)[0].GetType().Name
(Get-ChildItem | Select-Object -ExpandProperty Name)[0].GetType().Name
~~~

~~~text الناتج (7.7 و 5.1)
PSCustomObject
String
~~~

**ليه:** [[Select-Object Name]] بيرجّع object جديد فيه خاصية واحدة اسمها Name (زي صندوق فيه ورقة). [[-ExpandProperty Name]] بيطلّع الورقة نفسها: النص. الفرق بيبان لما تبعت الناتج لحاجة بتستنى نص: [[Set-Content]] و [[-join]] و [[Test-Path]]، وده التمرين اللي جاي.` },
            { lvl: 'تحدي', t: R`**ابني:** عمود محسوب: [[Get-ChildItem -File | Select-Object Name, @{ n = 'KB'; e = { [math]::Round($_.Length / 1KB, 1) } }]].`, done: R`فيه عمود اسمه [[KB]] فيه أرقام برقم عشري واحد، ولو ضربت الرقم في 1024 بيطلع قريب من [[Length]] بتاع الملف.`, sol: R`~~~powershell
Get-ChildItem -File | Select-Object Name, @{ n = 'KB'; e = { [math]::Round($_.Length / 1KB, 1) } }, Length
~~~

~~~text الناتج (5.1)
Name          KB  Length
----          --  ------
a.txt          0      10
app.log      2.9    3000
big.bin   2148.4 2200000
logo.png    49.8   51000
old.zip   1464.8 1500000
README.MD    0.8     800
~~~

(اتعرضت ٦ صفوف من ١٠.) **ليه:** الـ hashtable دي «عمود محسوب»: [[n]] (أو [[Name]]) اسم العمود، و [[e]] (أو [[Expression]]) scriptblock بيتنفّذ لكل ملف و [[$_]] هو الملف. [[1KB]] = ١٠٢٤، و [[[math]::Round(x, 1)]] رقم عشري واحد. التأكيد: ٢.٩ × ١٠٢٤ = ٢٩٦٩، قريب من ٣٠٠٠.

**فرق في العرض:** 7.7 بيعرض الأعمدة اللي فيها كسور برقمين ([[2.90]] و [[0.00]])، بس القيمة نفسها رقم عشري واحد. الفرق في شكل الجدول بس.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Get-ChildItem -File | Select-Object Name | Set-Content names.txt]]. افتح الملف واعرف ليه كل سطر شكله غريب، وصلّحه.`, done: R`كل سطر شكله [[@{Name=a.txt}]] لأن Select-Object رجّع objects فيها عمود. ومع [[-ExpandProperty Name]] الملف فيه الأسامي بس، سطر لكل ملف، في 7 و 5.1.`, sol: R`~~~powershell
Get-ChildItem -File | Select-Object Name -First 3 | Set-Content names.txt
Get-Content names.txt
Get-ChildItem -File | Select-Object -ExpandProperty Name -First 3 | Set-Content names.txt
Get-Content names.txt
~~~

~~~text الناتج (7.7 و 5.1)
@{Name=a.txt}
@{Name=app.log}
@{Name=big.bin}
a.txt
app.log
big.bin
~~~

**ليه:** [[Set-Content]] بيكتب نص، فبيحوّل كل object لنص بـ [[ToString()]]، والـ PSCustomObject بيتحوّل للشكل [[@{Name=a.txt}]]. [[-ExpandProperty]] بيبعت النص نفسه. نفس الغلطة بتحصل مع [[Out-File]] (هيكتب جدول) ومع [[foreach]] جوه نص ([["$x"]]). القاعدة: لو الخطوة الجاية عايزة قيم مش جدول، [[-ExpandProperty]] أو [[(...).Name]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** من [[1..10]] هات العناصر من الرابع للسادس بأمر واحد، وبعدين آخر عنصرين.`, done: R`[[1..10 | Select-Object -Skip 3 -First 3]] بيطبع [[4]] و [[5]] و [[6]]، و [[-Last 2]] بيطبع [[9]] و [[10]]. ونفس الفكرة بتجيب «الصفحة التانية» من أي لستة.`, sol: R`~~~powershell
1..10 | Select-Object -Skip 3 -First 3
1..10 | Select-Object -Last 2
~~~

~~~text الناتج (7.7 و 5.1)
4
5
6
9
10
~~~

**ليه:** [[-Skip 3]] بيرمي أول ٣ ([[1]] و [[2]] و [[3]])، وبعدين [[-First 3]] بياخد ٣ من اللي فاضل. الترتيب ثابت: الـ Skip الأول ثم الـ First مهما كتبتهم. ده نفسه الـ pagination: الصفحة رقم [[p]] بحجم [[n]] هي [[-Skip (($p - 1) * $n) -First $n]].` },
          ],
          deep: {
            why: "اختيار properties معينة من object أو تحديد عدد النتايج. زي [[cut]] في bash بس لـ objects.",
            how: R`[[Select-Object Name, CPU]] بيعمل objects جديدة فيها الخانات دي بس، وده بيحدد إيه اللي يظهر في الجدول وإيه اللي يتحفظ في CSV أو JSON. [[-First 5]] أول ٥، و [[-Last 5]] آخر ٥، و [[-Skip 2]] اتخطى أول اتنين، و [[-Unique]] بيشيل المتكرر.

[[-ExpandProperty Name]] بيرجّع قيمة الخاصية نفسها (نص أو رقم) مش object، وده اللي محتاجه لما عايز لستة أسامي تستخدمها في لوب أو تبعتها لأمر تاني.

[[Select-Object *]] بيعرض كل الخصائص، مفيد لما العرض العادي بيختصر. وتقدر تعمل خانة محسوبة: [[Select-Object Name, @{n="MB"; e={$_.Length / 1MB}}]] بتضيف عمود اسمه MB قيمته الحجم بالميجا.`,
            when: "تعمل output نضيف بأعمدة معينة. تاخد أول N نتايج. تجيب قيمة property كنص.",
            mistakes: "الخلط بين Select-Object وWhere-Object. Select بيختار أعمدة، Where بيفلتر صفوف."
          },
          teach: R`## الفكرة

[[Where-Object]] بيختار **صفوف**. [[Select-Object]] بيختار **أعمدة** (أو عدد صفوف من الأول أو الآخر). اتجرب في PowerShell 7.6.

---

## ١. [[Get-Process | Select-Object Name, Id, CPU -First 5]]

| الحتة | معناها |
|---|---|
| [[Name, Id, CPU]] | الأعمدة اللي عايزها، مفصولة بفاصلة، بالترتيب ده |
| [[-First 5]] | أول ٥ صفوف بس |

~~~text الناتج
Name                   Id  CPU
----                   --  ---
AcPowerNotification 11788 2.44
AggregatorHost       9132
amdfendrsr           3816
AMDRSServ           24804 0.23
AMDRSSrcExt         14972 1.00
~~~

ليه [[CPU]] فاضي في سطرين؟ دي برامج شغالة بصلاحيات أعلى منك (خدمات)، فويندوز مش بيديك وقت المعالج بتاعها. والترتيب أبجدي لأن [[Get-Process]] بيرجّعهم كده.

ومن غير [[Select-Object]]، [[Get-Process]] بيعرض أعمدته الافتراضية ([[NPM(K)]] و [[PM(M)]] و [[WS(M)]] و ...). يعني انت اللي بتختار الشكل.

---

## ٢. [[Get-ChildItem | Select-Object -ExpandProperty Name]]

~~~text الناتج
node_modules
src
.env.example
a.js
app.log
...
~~~

قارن بـ [[Select-Object Name]] من غير Expand:

~~~text Get-ChildItem | Select-Object Name -First 2
Name
----
node_modules
src
~~~

| الأمر | بيرجّع | تستخدمه لما |
|---|---|---|
| [[Select-Object Name]] | objects لسه، فيها خانة واحدة اسمها Name، فبتتطبع جدول بعنوان | عايز تعرض |
| [[Select-Object -ExpandProperty Name]] | النصوص نفسها، من غير غلاف | هتبعت الأسامي لأمر تاني أو ملف أو متغير |

---

## اختيارات تانية

| الإضافة | بتعمل إيه | في bash |
|---|---|---|
| [[-First 5]] | أول ٥ | [[head -5]] |
| [[-Last 5]] | آخر ٥ | [[tail -5]] |
| [[-Skip 2]] | عدّي أول ٢ | [[tail -n +3]] |
| [[-Unique]] | شيل المكرر | [[uniq]] |
| [[Name, Length]] | أعمدة بالاسم | [[cut]] بالرقم |

---

## ٣. شكل تاني للعرض: [[Format-Wide]] و [[Join-String]] و [[Out-Host]]

~~~powershell
'one', 'two', 'three', 'four', 'five' | ForEach-Object { [pscustomobject]@{ Name = $_ } } | Format-Wide -Property Name -Column 3
1..3 | Join-String -FormatString 'item{0}' -Separator ' | ' -OutputPrefix '[' -OutputSuffix ']'
'a', 'b' | Join-String -Separator ', ' -SingleQuote
'visible' | Out-Host
$x = 'hidden' | Out-Host
"x=[$x]"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
one                                     two                                     three
four                                    five
[item1 | item2 | item3]
'a', 'b'
visible
hidden
x=[]
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Format-Wide -Property Name -Column 3]] | خاصية واحدة بس، في أعمدة جنب بعض (زي [[ls]] العادي في لينكس). من غير [[-Column]] جربناه طلع عمودين، و [[-AutoSize]] بيحط أكتر عدد يساع الشاشة (الخمسة جنب بعض) |
| [[Join-String]] | يجمع الـ pipeline في نص واحد: [[-Separator]] بين العناصر، و [[-FormatString]] شكل كل عنصر ([[{0}]] مكانه)، و [[-OutputPrefix]] و [[-OutputSuffix]] في الأول والآخر، و [[-SingleQuote]] يحط كل عنصر بين [[' ']]. و [[-Property Name]] ياخد خاصية من كل object |
| [[Out-Host]] | يطبع على الشاشة **على طول** ومبيرجّعش حاجة للـ pipeline: [[$x]] فضل فاضي رغم إن [[hidden]] اتطبعت |

[[Join-String]] في 7 بس، و 5.1 بيقول [[The term 'Join-String' is not recognized]]؛ البديل هناك [[(1..3 | ForEach-Object { "item$_" }) -join ' | ']]. و [[Format-Wide]] و [[Out-Host]] زي ما هم في 5.1. ولأن [[Format-*]] بيطلّع objects للعرض بس، خليه آخر حاجة في السطر: بعده مفيش [[Where-Object]] ولا [[Export-Csv]].

---

## ٤. parameters تانية: [[-Property]] بالاسم، و [[-Index]]، والكابيتال، و [[-Wait]]

~~~powershell
$tags = 'Web', 'web', 'API', 'db', 'WEB'
($tags | Select-Object -Unique) -join ', '
($tags | Select-Object -Unique -CaseInsensitive) -join ', '
($tags | Select-Object -Index 0, 2) -join ', '
New-Item -ItemType Directory site | Select-Object -Property Name, @{ Name = 'Kind'; Expression = { 'folder' } } | Format-List
Get-Process -Id $PID | Select-Object -Property Id, ProcessName, CPU -ExcludeProperty CPU | Get-Member -MemberType NoteProperty | ForEach-Object Name
$seen = [System.Collections.Generic.List[int]]::new()
1..3 | ForEach-Object { $seen.Add($_); $_ } | Select-Object -First 1 | Out-Null
"without -Wait: $($seen.Count) made"
$seen.Clear()
1..3 | ForEach-Object { $seen.Add($_); $_ } | Select-Object -First 1 -Wait | Out-Null
"with -Wait: $($seen.Count) made"
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Web, web, API, db, WEB
Web, API, db
Web, API

Name : site
Kind : folder

Id
ProcessName
without -Wait: 1 made
with -Wait: 3 made
~~~

في Windows PowerShell 5.1 كله زيه ما عدا [[-CaseInsensitive]]: [[A parameter cannot be found that matches parameter name 'CaseInsensitive'.]] (اتضاف في PowerShell 7). البديل هناك [[Sort-Object -Unique]] اللي مبيفرقش بين الكابيتال والصغير أصلًا.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Select-Object -Property Name, @{...}]] | الخصائص اللي هتفضل. ده اللي بيتملي لما تكتب [[Select-Object Name, Port]]، وبيقبل خاصية محسوبة [[@{ Name = ...; Expression = { ... } }]] زي [[Kind]] هنا | دايمًا، وبالاسم لما تحط خصائص محسوبة عشان السطر يبقى مقروء |
| [[Select-Object -ExcludeProperty CPU]] | بيشيل خاصية من اللي اختارتهم. هنا فضل [[Id]] و [[ProcessName]] بس | [[Select-Object * -ExcludeProperty Password]]: كل حاجة ما عدا واحدة |
| [[Select-Object -Unique -CaseInsensitive]] | [[-Unique]] لوحده بيفرق بين [[Web]] و [[web]] و [[WEB]] فسابهم التلاتة. [[-CaseInsensitive]] بيعتبرهم واحد ويسيب أول واحد | تاجز أو أسماء كتبها ناس مختلفين بكابيتال مختلف |
| [[Select-Object -Index 0, 2]] | العناصر اللي في الأماكن دي (العدّ من 0) | تاخد عناصر معيّنة بمكانها: أول عنصر والتالت. الأرقام السالبة مش مسموحة ([[-Index 0, -1]] بيقول [[The -1 argument is less than the minimum allowed range of 0.]])، فللأخير استخدم [[-Last 1]] |
| [[Select-Object -First 1 -Wait]] | [[-First 1]] لوحده بيوقف الـ pipeline كله أول ما ياخد عنصر، فالأمر اللي قبله اتنفّذ مرة واحدة ([[1 made]]). [[-Wait]] بيخليه يستنى الأوامر اللي قبله تخلص للآخر ([[3 made]]) | لما الأوامر اللي قبله ليها أثر لازم يكمل (بتكتب لوج، أو بتعدّ) وانت عايز أول نتيجة بس |

---

## ٥. [[Format-Table]] بالتفصيل: شكل الجدول اللي في الشاشة

[[Select-Object]] بيختار البيانات، و [[Format-Table]] بيتحكم في **شكلها** في الشاشة بس (ومينفعش بعده تصدير، شوف «الغلطة الكبيرة» في درس [[Export-Csv]]). الـ [[Out-String -Width 50]] في آخر كل سطر بيثبّت عرض الجدول عشان الناتج يبقى زي ما هو عندك:

~~~powershell
$svc = @(
  [pscustomobject]@{ Name = 'api'; Team = 'core'; Note = 'handles login, payments and the public search endpoints' }
  [pscustomobject]@{ Name = 'web'; Team = 'front'; Note = 'site' }
  [pscustomobject]@{ Name = 'db';  Team = 'core'; Note = 'main store' }
)
$svc | Format-Table -Property Name, Note -HideTableHeaders | Out-String -Width 50
$svc | Format-Table -Property Name, Note -Wrap | Out-String -Width 50
$svc | Sort-Object Team | Format-Table -Property Name, Note -GroupBy Team | Out-String -Width 50
$svc | Format-Table -Property Name, @{ Name = 'Len'; Expression = { 1 / 0 } } -DisplayError | Out-String -Width 50
$svc | Format-Table -Property Name, @{ Name = 'Len'; Expression = { 1 / 0 } } -ShowError | Out-String -Width 50
(Get-Process -Id $PID | Format-Table -View StartTime | Out-String) -match 'StartTime.ToShortDateString'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (السطور الفاضية المتكررة اتشالت)
api  handles login, payments and the public searc…
web  site
db   main store

Name Note
---- ----
api  handles login, payments and the public
     search endpoints
web  site
db   main store

   Team: core

Name Note
---- ----
api  handles login, payments and the public searc…
db   main store

   Team: front

Name Note
---- ----
web  site

Name Len
---- ---
api  #ERR
web  #ERR
db   #ERR

Name Len
---- ---
api  
InvalidArgument: Failed to evaluate expression " 1 / 0 ".
web  
InvalidArgument: Failed to evaluate expression " 1 / 0 ".
db   
InvalidArgument: Failed to evaluate expression " 1 / 0 ".

True
~~~

في Windows PowerShell 5.1 نفس الجداول بفرقين: الاختصار بتلات نقط [[...]]، و [[-ShowError]] بيطبع الخطأ كامل بـ [[CategoryInfo]] و [[FullyQualifiedErrorId : mshExpressionError]]. وفي [[-GroupBy]] طلع [[db]] قبل [[api]] لأن [[Sort-Object]] في 5.1 مبيحافظش على الترتيب الأصلي للمتساوي (شوف [[-Stable]] في درس [[Sort-Object]]).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Format-Table -Property Name, Note]] | الأعمدة اللي هتظهر، وبيقبل أعمدة محسوبة [[@{ Name = ...; Expression = { ... } }]]. ده اللي بيتملي في [[Format-Table Name, Note]] | دايمًا لما الجدول الافتراضي مش بيوريك اللي محتاجه |
| [[Format-Table -HideTableHeaders]] | بيشيل سطر العناوين وسطر الشرط | ناتج هتنسخه أو هتقراه بعينك ومش محتاج عناوين |
| [[Format-Table -Wrap]] | الكلام الطويل بيكمل في السطر اللي تحته بدل ما يتقص بـ [[…]] | عمود فيه رسالة خطأ أو وصف طويل ومش عايز تخسر آخره |
| [[Format-Table -GroupBy Team]] | جدول صغير لكل قيمة من الخاصية دي، وفوقه [[Team: core]]. لازم ترتّب بنفس الخاصية الأول وإلا هيعمل جدول جديد كل ما القيمة تتغيّر | تعرض خدمات حسب الفريق، ملفات حسب الامتداد |
| [[Format-Table -DisplayError]] | لو العمود المحسوب وقع، بيكتب [[#ERR]] مكانه بدل ما يسيبه فاضي | تكتشف إن العمود المحسوب فيه غلطة |
| [[Format-Table -ShowError]] | بيطبع رسالة الخطأ نفسها تحت الصف ([[Failed to evaluate expression " 1 / 0 ".]]) | تعرف ليه العمود المحسوب وقع |
| [[Format-Table -View StartTime]] | بيستخدم شكل جدول جاهز معرّف لنوع الـ object. العملية عندها view اسمه [[StartTime]] بيجمّع العمليات بتاريخ البداية (السطر طلع [[True]] لأن الناتج فيه [[StartTime.ToShortDateString()]]) | نادر: لما تعرف إن النوع ليه view جاهز يوفّر عليك اختيار الأعمدة |

---

## الخلاصة

- [[Select-Object]] أعمدة وعدد، [[Where-Object]] صفوف بشرط.
- [[-ExpandProperty]] لما عايز القيمة نفسها مش جدول.
- اسم عمود غلط بيطلع عمود فاضي من غير error، فـ [[Get-Member]] الأول.`,
          lines: [
            R`[[Select-Object Name, Id, CPU]] بيعمل لكل عملية object جديد فيه التلات خانات دول بس، والباقي بيتشال. و [[-First 5]] بياخد أول ٥ وبيوقف. لاحظ إن أول ٥ هنا بالترتيب اللي Get-Process طلّعهم بيه (أبجدي بالاسم)، مش الأكتر استهلاكًا: لو عايز الأكبر رتّب الأول بـ [[Sort-Object]].`,
            R`[[-ExpandProperty Name]] بيطلّع **قيمة** الخاصية نفسها: نص زي "app.js" لكل ملف. من غيرها، [[Select-Object Name]] بيرجّع object فيه خانة اسمها Name، وده لما تحطه في نص أو تبعته لبرنامج تاني بيطلع [[@{Name=app.js}]] بدل الاسم.`,
          ],
          sol: R`[[Get-ChildItem -File | Select-Object Name, Length]] بيطبع جدول بعمودين. جربتها فطلع مثلًا [[b.txt  5]] و [[package.json  85]] (الحجم بالبايت).

لو شلت [[-File]] الفولدرات هتظهر وعمود Length جنبها فاضي، لأن الفولدر مفيهوش حجم. وخلي بالك: لو كتبت [[Select-Object Name, Size]] مش هيطلع error، هيطلعلك عمود Size فاضي، لأن الاسم الصح Length. استخدم [[Get-Member]] لو مش متأكد من اسم الـ property.`
        },
        {
          cmd: "Sort-Object",
          title: "رتّب",
          desc: R`[[Sort-Object]] (اختصاره [[sort]]) بيرتب الـ objects حسب أي خاصية: [[Sort-Object Length]] بالحجم من الأصغر للأكبر، و [[-Descending]] بيعكس الترتيب، و [[-Unique]] بيشيل المكرر. وتقدر ترتب بأكتر من خاصية: [[Sort-Object Extension, Name]].

المثال الأول pipeline من ٣ أوامر: هات كل الملفات في كل الفولدرات، رتّبهم بالحجم من الأكبر، وخد أول ١٠ بعمودين بس. ده المقابل لـ [[du -a | sort -rn | head]] في bash، بس من غير ما تقصّ نص. والتاني بيرتب العمليات بـ [[WorkingSet]] (الرام اللي العملية ماسكاها بالبايت).

ميزة كبيرة عن bash: بيرتب الأرقام كأرقام والتواريخ كتواريخ لوحده، لأن الخصائص ليها نوع. بس لو القيم نصوص فيها أرقام (زي اللي جاية من CSV)، [["10"]] هتيجي قبل [["9"]]، فحوّلها: [[Sort-Object { [int]$_.Age }]].`,
          example: R`Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10 Name, Length
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5`,
          try: "اعرف أكتر 5 برامج بتاكل رام.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** أكبر ٥ ملفات في فولدر: [[Get-ChildItem -File | Sort-Object Length -Descending | Select-Object -First 5 Name, Length]].`, done: R`٥ سطور، وكل سطر [[Length]] بتاعه أكبر من أو بيساوي اللي تحته.`, sol: R`~~~powershell
Get-ChildItem -File | Sort-Object Length -Descending | Select-Object -First 5 Name, Length
~~~

~~~text الناتج (7.7 و 5.1)
Name       Length
----       ------
big.bin   2200000
old.zip   1500000
logo.png    51000
app.log      3000
README.MD     800
~~~

**ليه:** [[Sort-Object Length]] بيرتّب بالحجم كرقم (لأن [[Length]] رقم فعلًا في object الملف)، و [[-Descending]] الأكبر فوق، و [[Select-Object -First 5]] بعد الترتيب. الترتيب ده مهم: لو عملت [[-First 5]] الأول هتاخد أول ٥ ملفات بالاسم وترتّبهم، وده مش «أكبر ٥».` },
            { lvl: 'تطبيق', t: R`**مسألة:** رتّب بخاصيتين: [[Get-ChildItem -File | Sort-Object Extension, Name]].`, done: R`الملفات اللي ليها نفس الامتداد جنب بعض، وجوه كل امتداد الأسامي بالترتيب الأبجدي.`, sol: R`~~~powershell
Get-ChildItem -File | Sort-Object Extension, Name | ForEach-Object { '{0,-6} {1}' -f $_.Extension, $_.Name }
~~~

~~~text الناتج (7.7 و 5.1)
.bin   big.bin
.csv   data.csv
.log   app.log
.log   error.log
.md    notes.md
.MD    README.MD
.png   logo.png
.txt   a.txt
.txt   names.txt
.TXT   up.TXT
.zip   old.zip
~~~

**ليه:** الخاصية الأولى بترتّب، والتانية بتفصل بين اللي متساويين في الأولى بس. فالـ [[.log]] جنب بعض، وجوههم [[app]] قبل [[error]]. ولاحظ [[.md]] و [[.MD]] اتعاملوا كامتداد واحد (الترتيب مش بيفرّق في الحروف افتراضيًا). لو عايز اتجاه مختلف لكل خاصية: [[Sort-Object @{e='Extension'; Descending=$true}, Name]].` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [['10', '9', '2' | Sort-Object]] وبعدين [['10', '9', '2' | Sort-Object { [int]$_ }]].`, done: R`الأول [[10]] و [[2]] و [[9]] (ترتيب نص: حرف حرف)، والتاني [[2]] و [[9]] و [[10]]. ودي نفس المشكلة اللي هتقابلها مع أي عمود جاي من CSV.`, sol: R`~~~powershell
'10', '9', '2' | Sort-Object
'10', '9', '2' | Sort-Object { [int]$_ }
~~~

~~~text الناتج (7.7 و 5.1)
10
2
9
2
9
10
~~~

**ليه:** دول نصوص، والنص بيترتّب حرف حرف: [[1]] قبل [[2]] قبل [[9]]، فـ [['10']] أول. الـ scriptblock [[{ [int]$_ }]] بيقول لـ [[Sort-Object]] «رتّب بالقيمة دي»: بيحوّل كل عنصر لرقم وقت المقارنة بس، والعناصر نفسها بتفضل نصوص. أي عمود جاي من [[Import-Csv]] أو [[Get-Content]] نص، فلازم التحويل ده (تمرين [[Export-Csv]] في نفس الوحدة بيوريها على أحجام ملفات).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** سكربت مكتوب في 7 فيه [[Get-ChildItem | Sort-Object Length -Top 3]]، وزميلك شغّله في 5.1. اقرا الرسالة واكتبه بحيث يشتغل في الاتنين.`, done: R`5.1 بيقع بـ [[A parameter cannot be found that matches parameter name 'Top'.]] ([[-Top]] و [[-Bottom]] في 7 بس). والنسخة اللي تشتغل في الاتنين [[Sort-Object Length -Descending | Select-Object -First 3]].`, sol: R`~~~powershell
Get-ChildItem | Sort-Object Length -Top 3
~~~

~~~text الناتج في 7.7 (الأسامي)
error.log
a.txt
up.TXT
~~~

~~~text الناتج في 5.1
Sort-Object : A parameter cannot be found that matches parameter name 'Top'.
~~~

**التصليح اللي يشتغل في الاتنين:**

~~~powershell
Get-ChildItem | Sort-Object Length -Descending | Select-Object -First 3
~~~

~~~text الناتج (7.7 و 5.1)
big.bin
old.zip
logo.png
~~~

**ليه:** [[-Top]] و [[-Bottom]] اتضافوا في PowerShell 7. ولاحظ حاجة تانية مهمة: [[-Top 3]] من غير [[-Descending]] بيجيب **أصغر** ٣ (أول ٣ في الترتيب التصاعدي)، فالسكربت الأصلي كان غلط حتى في 7 لو قصده أكبر ٣. النسخة المتصلّحة واضحة وبتشتغل في الاتنين.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** [['b','a','b' | Sort-Object -Unique]] قصاد [['b','a','b' | Get-Unique]]. وبعدين [['a','A' | Sort-Object -Unique]] في 7 وفي 5.1.`, done: R`الأول [[a]] و [[b]]، والتاني [[b]] و [[a]] و [[b]] لأن Get-Unique بيشيل المتكرر **اللي جنب بعض** بس (محتاج ترتيب الأول). و [['a','A']] بيرجّع عنصر واحد في الاتنين (المقارنة مش بتفرّق في الحروف)، بس 7 بيسيب [[a]] و 5.1 بيسيب [[A]].`, sol: R`~~~powershell
'b','a','b' | Sort-Object -Unique
'b','a','b' | Get-Unique
'a','A' | Sort-Object -Unique
~~~

~~~text الناتج في 7.7
a
b
b
a
b
a
~~~

~~~text الناتج في 5.1 (نفس الأول، والسطر الأخير)
A
~~~

**ليه:** [[Sort-Object -Unique]] بيرتّب ويشيل المتكرر مرة واحدة. [[Get-Unique]] بيقارن كل عنصر باللي قبله **بس**، فـ [[b]] التانية فضلت لأن قبلها [[a]]. عشان كده دايمًا [[Sort-Object | Get-Unique]]، أو [[Sort-Object -Unique]] على طول. و [['a','A']] عنصر واحد لأن المقارنة مش بتفرّق، والنسختين بيختاروا عنصر مختلف يفضل. لو الحروف مهمة: [[Sort-Object -Unique -CaseSensitive]].` },
          ],
          deep: {
            why: R`«أكبر ١٠ ملفات»، «أكتر ٥ برامج بتاكل رام»، «آخر الملفات اللي اتعدلت». أي سؤال فيه «أكتر» أو «آخر» محتاج ترتيب، و Sort-Object بيرتب بأي خاصية من غير ما تقص نص زي [[sort -k]] في bash.`,
            how: R`[[Sort-Object Name]] ترتيب أبجدي، و [[Sort-Object CPU -Descending]] من الأكبر للأصغر. وتقدر ترتّب بأكتر من خاصية: [[Sort-Object Status, Name]] بالحالة الأول، وجوه كل حالة بالاسم. و [[-Unique]] بيرتّب ويشيل المتكرر.

خلي بالك من نوع القيمة: الأرقام اللي متخزنة كنص بتترتّب كنص، فـ "10" و "100" و "9" بتطلع بالترتيب ده. حوّلها رقم: [[Sort-Object { [int]$_ }]].

و Sort-Object لازم يستنى كل الـ objects توصل عشان يرتّبهم، فبيجمعهم كلهم في الذاكرة الأول. على pipeline فيه ملايين العناصر ده ممكن ياكل رام، فلو تقدر فلتر بـ [[Where-Object]] قبله.`,
            when: "ترتيب processes بالـ CPU. ترتيب ملفات بالحجم.",
            mistakes: "ترتيب نص رقمي بدون [[-Property { [int]$_ }]] فـ «10» تيجي قبل «9»."
          },
          teach: R`## الفكرة

[[Sort-Object]] بيرتّب الـ objects حسب خاصية. ولأن الخاصية ليها نوع (رقم، تاريخ، نص)، الترتيب بيطلع صح من غير ما تقوله «رتّب كأرقام». اتجرب في PowerShell 7.6.

---

## ١. السطر الأول: أكبر ١٠ ملفات

~~~powershell
Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 10 Name, Length
~~~

### الأمر الأول: [[Get-ChildItem -Recurse -File]]

كل الملفات في الفولدر وكل اللي تحته، من غير فولدرات.

### الأمر التاني: [[Sort-Object Length -Descending]]

رتّبهم بالحجم. الافتراضي من الصغير للكبير، و [[-Descending]] بيعكس: الكبير الأول.

### الأمر التالت: [[Select-Object -First 10 Name, Length]]

خد أول ١٠ (اللي هما الأكبر دلوقتي)، بعمودين بس.

~~~text الناتج
Name          Length
----          ------
big.bin      2000000
app.log         1139
package.json     151
util.ts           36
a.js              34
server.js         23
i.js              20
b.js              13
notes.txt         13
.env.example      11
~~~

[[Sort-Object]] لازم يستلم **كل** الـ objects الأول قبل ما يطلّع أي حاجة (مش ممكن تعرف مين الأكبر قبل ما تشوف الكل)، فعلى فولدر ضخم هتستنى شوية.

---

## ٢. السطر التاني: أكتر ٥ برامج بتاكل رام

~~~powershell
Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5
~~~

[[WorkingSet]] الرام اللي البرنامج ماسكها دلوقتي بالبايت.

~~~text الناتج
 NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
    113   582.78     636.71      23.91   27384   1 Code
    137   567.50     579.95      29.44   21380   1 Code
     98   395.21     540.95      49.58   34780   1 chrome
     69   459.14     511.77       7.22    8424   1 Code
    306   479.15     496.30       0.00    6932   0 MsMpEng
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[NPM(K)]] | رام مش ممكن تتنقل للديسك، بالكيلو |
| [[PM(M)]] | رام خاصة بالبرنامج، بالميجا |
| [[WS(M)]] | Working Set: الرام اللي ماسكها فعلًا دلوقتي، بالميجا. ده اللي رتبنا بيه |
| [[CPU(s)]] | ثواني معالج من ساعة ما فتح |
| [[Id]] | رقم العملية (PID) |
| [[SI]] | Session ID: 0 خدمات النظام، و 1 اليوزر اللي فاتح |
| [[ProcessName]] | الاسم |

[[Code]] (VS Code) ظاهر ٣ مرات لأن كل نافذة وكل extension host عملية لوحدها. و [[MsMpEng]] ده Windows Defender، و [[SI]] بتاعه 0 لأنه خدمة نظام. وفي 5.1 العمود اسمه [[WS(K)]] وبالكيلو.

---

## فخ: نصوص فيها أرقام

~~~text الناتج
"10","9","100" | Sort-Object            →  10  100  9
"10","9","100" | Sort-Object { [int]$_ } →  9  10  100
~~~

النصوص بتترتب حرف حرف ("1" قبل "9")، فـ 100 جت قبل 9. الحل: script block يحوّل كل قيمة لرقم قبل المقارنة.

---

## ٣. شيل المكرر: [[Get-Unique]] و [[Sort-Object -Unique]]

~~~powershell
1, 1, 2, 2, 2, 3, 1 | Get-Unique
1, 1, 2, 2, 2, 3, 1 | Sort-Object | Get-Unique
1, 1, 2, 3, 1 | Sort-Object -Unique
'b', 'a', 'B' | Sort-Object | Get-Unique
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
1
2
3
1
1
2
3
1
2
3
a
b
B
~~~

| السطر | ليه |
|---|---|
| [[Get-Unique]] لوحده | بيشيل التكرار **اللي جنب بعض** بس، فالـ [[1]] الأخيرة فضلت |
| [[Sort-Object \| Get-Unique]] | بعد الترتيب المكرر بقى جنب بعض، فاتشال كله |
| [[Sort-Object -Unique]] | نفس النتيجة في خطوة |
| [[Get-Unique]] على [[b]] و [[B]] | بيفرّق الكابيتال، فالاتنين فضلوا. [[Sort-Object -Unique]] مبيفرّقش (إلا بـ [[-CaseSensitive]]) |

في Windows PowerShell 5.1 نفس النتايج، بس آخر سطر اترتّب [[a B b]] بدل [[a b B]] (ترتيب الكابيتال مختلف بين الاتنين).

---

## ٤. الترتيب بالتفصيل: [[-Property]] و [[-Stable]] و [[-Top]] و [[-Bottom]]

~~~powershell
$files = @(
  [pscustomobject]@{ Name = 'b.log'; Size = 30 }
  [pscustomobject]@{ Name = 'a.log'; Size = 10 }
  [pscustomobject]@{ Name = 'c.log'; Size = 30 }
  [pscustomobject]@{ Name = 'd.log'; Size = 20 }
)
($files | Sort-Object -Property Size -Descending).Name -join ', '
($files | Sort-Object -Property Size -Stable).Name -join ', '
($files | Sort-Object -Property Size -Top 2).Name -join ', '
($files | Sort-Object -Property Size -Bottom 1).Name -join ', '
('b', 'B', 'a' | Sort-Object -CaseSensitive) -join ', '
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
b.log, c.log, d.log, a.log
a.log, d.log, b.log, c.log
a.log, d.log
c.log
a, b, B
~~~

Windows PowerShell 5.1 أول سطر طلّع [[c.log, b.log, d.log, a.log]]: الملفين اللي حجمهم 30 اتبدّلوا عن ترتيبهم الأصلي. و [[-Stable]] و [[-Top]] و [[-Bottom]] مش موجودين هناك ([[A parameter cannot be found that matches parameter name ...]]). البديل [[Sort-Object Size | Select-Object -First 2]].

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Sort-Object -Property Size]] | الخاصية اللي هيرتّب بيها (أو أكتر من واحدة بفاصلة: [[Size, Name]]). ده اللي بيتملي في [[Sort-Object Size]] | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Sort-Object -Stable]] | العناصر المتساوية (b و c حجمهم 30) بتفضل بنفس ترتيبها الأصلي. PowerShell 7 بس | لما الترتيب الأصلي ليه معنى، زي لوج مترتب بالوقت وانت بترتّب بالنوع: الوقت يفضل مترتب جوه كل نوع |
| [[Sort-Object -Top 2]] | بيرتّب ويرجّع أول 2 بس (هنا الأصغر): نفس نتيجة [[Sort-Object Size \| Select-Object -First 2]] في أمر واحد. PowerShell 7 بس | «أصغر 5» أو مع [[-Descending]] «أكبر 5 ملفات» |
| [[Sort-Object -Bottom 1]] | آخر N بعد الترتيب (هنا الأكبر). PowerShell 7 بس | «أكبر واحد» من غير [[-Descending]] |
| [[Sort-Object -CaseSensitive]] | بيفرق بين الصغير والكابيتال: [[b]] قبل [[B]]. من غيره الاتنين واحد | أسماء ملفات على لينكس، أو أكواد [[a]] و [[A]] ليهم معنى مختلف |

---

## الخلاصة

| الخطوة | الحتة |
|---|---|
| هات | [[Get-ChildItem -Recurse -File]] |
| رتّب | [[Sort-Object Length -Descending]] |
| خد الأوائل | [[Select-Object -First 10 Name, Length]] |

في bash: [[du -a | sort -rn | head]]، بس هناك بتقصّ نص. هنا بتقول اسم الخاصية.`,
          lines: [
            R`[[-Recurse -File]] بيجيب كل الملفات في كل الفولدرات، و [[Sort-Object Length -Descending]] بيرتّبهم بالحجم من الأكبر للأصغر (من غير [[-Descending]] الترتيب من الأصغر). وبعدين [[Select-Object -First 10 Name, Length]] بياخد أول ١٠ بالاسم والحجم بس. يعني «فين أكبر ١٠ ملفات؟»، ومفيد لما الديسك يتملي.`,
            R`[[WorkingSet]] الرام اللي العملية ماسكاها دلوقتي بالبايت، فده «أكتر ٥ برامج بياكلوا رام». الترتيب لازم يحصل **قبل** [[-First 5]]، لأن لو اخترت الأول هتاخد أي ٥ وترتّبهم هم بس. والأدق [[WS]] أو [[WorkingSet64]]: [[WorkingSet]] نسخة قديمة رقمها 32 بت.`,
          ],
          sol: R`[[Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5]] بيطلع أكتر 5 عمليات بتاكل رام. غالبًا هتلاقي chrome أو msedge أو Code أو MsMpEng (Defender)، والعمود [[WS(M)]] في PowerShell 7 بالميجا (في 5.1 اسمه [[WS(K)]] وبالكيلو).

لو عايز عمود بالميجا واضح استخدم الـ solCode. ولاحظ إن Chrome بيطلع كذا مرة لأن كل تاب عملية لوحده، فعشان تعرف Chrome كله بياخد كام، جمّع بالاسم (درس Group-Object). ولو رتبت بـ [[CPU]] بدل WorkingSet هتجيب اللي أكل وقت معالج من ساعة ما فتح، مش الرام.`,
          solCode: R`Get-Process |
    Sort-Object WorkingSet -Descending |
    Select-Object -First 5 Name, Id, @{ Name = "MB"; Expression = { [math]::Round($_.WorkingSet / 1MB, 1) } }`
        },
        {
          cmd: "Measure-Object",
          title: "عدّ واجمع",
          desc: R`[[Measure-Object]] (اختصاره [[measure]]) بيعدّ ويحسب إحصائيات على الـ objects اللي جاية له: [[-Sum]] المجموع، و [[-Average]] المتوسط، و [[-Maximum]] و [[-Minimum]]. بتديله اسم الخاصية اللي هيحسب عليها، زي [[Length]] للحجم. الناتج object فيه [[Count]] و [[Sum]] وغيرهم، فتقدر تاخد منه بالنقطة: [[(...).Sum / 1MB]].

السطر الأول طريقة أقصر للعدّ بس: الأقواس بتجمع كل الملفات في array، و [[.Count]] بيعدّها. والتاني بيجمع أحجام كل الملفات في الفولدر واللي تحته، يعني حجم الفولدر بالبايت. في bash ده [[du -sb]] للحجم و [[wc -l]] للعدّ.

خلي بالك: الحجم ده مجموع أحجام الملفات، وممكن يختلف شوية عن «Size on disk» في Explorer. وعلى فولدر كبير زي node_modules بياخد ثواني، طبيعي.`,
          example: R`(Get-ChildItem -Recurse -File).Count
Get-ChildItem -Recurse -File | Measure-Object Length -Sum`,
          try: "اعرف حجم فولدر node_modules بالميجا: قسّم الـ Sum على [[1MB]].",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[(Get-ChildItem -Recurse -File).Count]] وبعدين [[(Get-ChildItem -Recurse -File | Measure-Object).Count]].`, done: R`نفس الرقم في الاتنين.`, sol: R`~~~powershell
(Get-ChildItem -Recurse -File).Count
(Get-ChildItem -Recurse -File | Measure-Object).Count
~~~

~~~text الناتج (7.7 و 5.1)
13
13
~~~

**ليه:** [[.Count]] عدد عناصر الـ array اللي رجعت. [[Measure-Object]] بيعدّ وهو ماشي في الـ pipe من غير ما يحتاج array في الذاكرة. الرقم واحد. الفرق الوحيد: لو النتيجة فاضية أو عنصر واحد، [[Measure-Object]] دايمًا بيدّي [[Count]] صح، و [[.Count]] صح كمان في 3.0 وأحدث، بس [[@( ).Count]] أوضح للي بيقرا الكود.` },
            { lvl: 'تطبيق', t: R`**مسألة:** حجم فولدر بالميجا مقرّب: [[$mb = [math]::Round((Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum / 1MB, 2); $mb]].`, done: R`رقم برقمين عشرية، قريب من «Size» (مش «Size on disk») في Properties بتاع الفولدر في Explorer.`, sol: R`~~~powershell
$mb = [math]::Round((Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum / 1MB, 2); $mb
(Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum
~~~

~~~text الناتج (فولدر التجربة، 7.7 و 5.1)
3.59
3760444
~~~

**ليه:** [[Measure-Object Length -Sum]] بيجمع خاصية [[Length]] لكل الملفات، والنتيجة object والرقم في [[.Sum]]. القسمة على [[1MB]] (= ١٠٤٨٥٧٦) بتحوّل لميجا، و [[Round(x, 2)]] رقمين عشرية. وده نفس اللي Explorer بيكتبه جنب «Size». «Size on disk» أكبر لأن الديسك بيحجز بلوكات كاملة (غالبًا 4KB) حتى للملف اللي حجمه 10 بايت (تمرين «اشرحها» في نفس الدرس).` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل [[wc]] بتاع لينكس: [['hello world foo' | Measure-Object -Line -Word -Character]]، وبعدين على ملف README عندك.`, done: R`السطر التجريبي بيطلّع [[Lines]] بـ 1 و [[Words]] بـ 3 و [[Characters]] بـ 15. وعلى README الأرقام منطقية (عدد السطور قريب من [[(Get-Content README.md).Count]]).`, sol: R`~~~powershell
'hello world foo' | Measure-Object -Line -Word -Character
"# Title$__btn$__btnsome words here$__btnand more" | Set-Content readme2.md
Get-Content readme2.md | Measure-Object -Line -Word -Character
(Get-Content readme2.md).Count
~~~

~~~text الناتج (7.7 و 5.1)
Lines Words Characters Property
----- ----- ---------- --------
    1     3         15

Lines Words Characters Property
----- ----- ---------- --------
    3     7         30
4
~~~

**ليه:** [[-Line]] و [[-Word]] و [[-Character]] زي [[wc -l -w -c]]. الـ 15 = الحروف والمسافتين. على الملف لاحظ إن Lines = 3 و [[.Count]] = 4: [[Measure-Object -Line]] مش بيعدّ السطر الفاضي، و [[Get-Content]] بيرجّعه عنصر فاضي. والـ Characters مش بتعدّ نهايات السطور (CRLF) لأن [[Get-Content]] بيشيلها. فـ «قريب» من [[.Count]] هو الصح، مش «بالظبط».` },
            { lvl: 'سريع', t: R`**بيانات حقيقية:** طلبات محل: [[$orders = 'amount', '120', '75.5', '300' | ConvertFrom-Csv]]. هات المجموع والمتوسط وأكبر وأصغر طلب بأمر واحد.`, done: R`[[$orders | Measure-Object amount -Sum -Average -Maximum -Minimum]] بيطلّع Sum [[495.5]] و Average حوالي [[165.17]] و Maximum [[300]] و Minimum [[75.5]] و Count [[3]]، مع إن القيم جاية نصوص من الـ CSV.`, sol: R`~~~powershell
$orders = 'amount', '120', '75.5', '300' | ConvertFrom-Csv
$orders | Measure-Object amount -Sum -Average -Maximum -Minimum
$orders[0].amount.GetType().Name
~~~

~~~text الناتج (7.7؛ 5.1 نفس الأرقام من غير سطر StandardDeviation)
Count             : 3
Average           : 165.166666666667
Sum               : 495.5
Maximum           : 300
Minimum           : 75.5
StandardDeviation :
Property          : amount

String
~~~

**ليه:** [[ConvertFrom-Csv]] أول عنصر هو العنوان ([[amount]]) والباقي صفوف. القيم نصوص ([[String]])، بس [[Measure-Object]] بيحوّلها لأرقام وهو بيحسب، فالجمع صح. [[Sort-Object]] **مبيعملش** كده (تمرين ترتيب '10' و '9')، فما تعتمدش على التحويل التلقائي غير في [[Measure-Object]]. و [[StandardDeviation]] اتضاف في 7 بـ [[-StandardDeviation]]، وفاضي هنا لأننا ماطلبناهوش.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** اكتب لزميل ٣ سطور: إمتى تكتب [[.Count]] على طول، وإمتى تحتاج [[Measure-Object]]، وليه [[(Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum]] مش نفس «Size on disk».`, done: R`الشرح فيه إن Count للعدد بس، و Measure-Object للجمع والمتوسط والأكبر والأصغر وعدد الكلمات، وإن Sum بيجمع حجم المحتوى والديسك بيحجز بلوكات كاملة فالرقم بتاعه أكبر. وكل سطر جنبه أمر شغّلته.`, sol: R`**نموذج للشرح (٣ سطور + أمر لكل سطر):**

1. **[[.Count]]** للعدد بس: [[(Get-ChildItem -File).Count]] → [[15]] في فولدر التجربة (بعد ملفات التمارين اللي فاتت).
2. **[[Measure-Object]]** لما تحتاج جمع أو متوسط أو أكبر وأصغر أو كلمات: [[Get-ChildItem -File | Measure-Object Length -Sum -Maximum]] → Sum [[3755791]] و Maximum [[2200000]].
3. **ليه Sum مش «Size on disk»:** Sum بيجمع حجم المحتوى، والديسك بيحجز بلوكات كاملة (4KB غالبًا في NTFS)، فملف 10 بايت بياخد 4096 على الديسك. الأمر: [[Get-ChildItem a.txt | Select-Object Length]] → [[10]]، و Properties في Explorer بيقول Size on disk = 0 bytes أو 4.00 KB.

**ملحوظة عن السطر التالت:** ملفات صغيرة جدًا (أقل من حوالي ٧٠٠ بايت) NTFS بيخزّنها جوه جدول الملفات نفسه (MFT)، فـ Explorer بيقول Size on disk = 0. ده من توثيق NTFS ومش بيتقاس بأمر PowerShell عادي، فالمهم في الشرح الفكرة: «الديسك بيحجز بالبلوك».` },
          ],
          deep: {
            why: "إحصاءات على مجموعة من القيم: العد، والمجموع، والمتوسط. زي wc -l في bash بس أقوى.",
            how: R`[[Measure-Object]] بيعدّ ويحسب على اللي جاي من الـ pipe. من غير أي إضافات بيعدّ بس: [[Get-Process | Measure-Object]] بيرجّع [[Count]] بعدد العمليات.

ولو اديته اسم خاصية مع [[-Sum]] أو [[-Average]] أو [[-Maximum]] أو [[-Minimum]] بيحسبهم عليها: [[Measure-Object -Property CPU -Sum -Average -Maximum]]. الناتج object واحد فيه Count و Sum و Average و Maximum، والخانات اللي مطلبتهاش بتفضل فاضية.

[[(Get-ChildItem -Recurse -File | Measure-Object -Property Length -Sum).Sum / 1MB]] بيدّيك حجم الفولدر بالميجا. وللنصوص فيه [[-Line]] و [[-Word]] و [[-Character]]: [[Get-Content app.log | Measure-Object -Line]] بيعدّ السطور زي [[wc -l]].`,
            when: "عد الملفات. إجمالي حجم فولدر. متوسط أو أعلى استهلاك CPU.",
            mistakes: "نسيان property اسمها [[-Property]] لما بتعمل Sum أو Average."
          },
          teach: R`## الفكرة

[[Measure-Object]] بيعدّ ويحسب: عدد، ومجموع، ومتوسط، وأكبر، وأصغر. اتجرب في PowerShell 7.6 على فولدر فيه ١٦ ملف (منهم [[big.bin]] بـ 2000000 بايت).

---

## ١. [[(Get-ChildItem -Recurse -File).Count]]

~~~text الناتج
16
~~~

ده مش Measure-Object خالص: الأقواس جمعت الملفات في array، و [[.Count]] عدّت العناصر. أقصر طريقة لما عايز العدد بس.

> الملفات المخفية مش بتتعد إلا بـ [[-Force]]. الفولدر ده فيه ملف مخفي، وهو مش في الـ ١٦.

---

## ٢. [[Get-ChildItem -Recurse -File | Measure-Object Length -Sum]]

| الحتة | معناها |
|---|---|
| [[Measure-Object]] | احسب على اللي جاي في الـ pipe |
| [[Length]] | على خاصية الحجم |
| [[-Sum]] | اجمع |

~~~text الناتج
Count             : 16
Average           :
Sum               : 2001465
Maximum           :
Minimum           :
StandardDeviation :
Property          : Length
~~~

- [[Count]] اتحسب لوحده دايمًا.
- [[Sum]] مجموع الأحجام بالبايت.
- الباقي فاضي لأننا مطلبناهوش.
- [[Property]] الخاصية اللي اتحسب عليها.

### اطلب كله

~~~powershell
Get-ChildItem -Recurse -File | Measure-Object Length -Sum -Average -Maximum -Minimum
~~~

~~~text الناتج
Count             : 16
Average           : 125091.5625
Sum               : 2001465
Maximum           : 2000000
Minimum           : 3
~~~

المتوسط 125091 كبير كده لأن ملف واحد ([[big.bin]]) بـ ٢ مليون والباقي صغيرين. المتوسط بيتأثر بالأرقام الشاذة.

### حوّله ميجا

~~~powershell
(Get-ChildItem -Recurse -File | Measure-Object Length -Sum).Sum / 1MB
~~~

~~~text الناتج
1.90874576568604
~~~

الأقواس جابت الـ object، و [[.Sum]] خدت المجموع، و [[/ 1MB]] قسمت على 1048576. وعشان رقمين بس بعد العلامة: [[[math]::Round(..., 2)]] (زي الـ solCode).

---

## ٣. كل الإحصائيات مرة واحدة: [[-AllStats]] و [[-StandardDeviation]]

~~~powershell
$t = 12, 15, 9, 30, 14
$t | Measure-Object -AllStats | Select-Object Count, Average, Sum, Maximum, Minimum, StandardDeviation | Format-List
($t | Measure-Object -StandardDeviation).StandardDeviation
'one line here', 'two' | Measure-Object -Line -Word -Character | Format-List Lines, Words, Characters
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7

Count             : 5
Average           : 16
Sum               : 80
Maximum           : 30
Minimum           : 9
StandardDeviation : 8.15475321515004

8.15475321515004

Lines      : 2
Words      : 4
Characters : 16
~~~

في Windows PowerShell 5.1 أول سطرين طلعوا [[A parameter cannot be found that matches parameter name 'AllStats'.]] و [['StandardDeviation']]، والتالت زيه. في 5.1 اكتب [[-Sum -Average -Maximum -Minimum]] بإيدك.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Measure-Object -AllStats]] | العدد والمتوسط والمجموع والأكبر والأصغر والانحراف المعياري مرة واحدة. PowerShell 7 بس | ملخص سريع لأرقام: أحجام ملفات، أوقات استجابة، درجات حرارة |
| [[Measure-Object -StandardDeviation]] | الانحراف المعياري: الأرقام بعيدة عن المتوسط قد إيه في المتوسط. هنا 8.15 لأن 30 بعيدة عن الباقي. PowerShell 7 بس | تعرف الأرقام ثابتة ولا متذبذبة، زي سرعة سيرفر: المتوسط كويس بس الانحراف كبير يعني فيه أوقات بطيئة جدًا |
| [[Measure-Object -Average]] | المتوسط: المجموع على العدد (هنا 80 على 5 = 16). ومع [[-Property Length]] بيحسب متوسط خاصية بدل الأرقام نفسها | متوسط حجم الملفات أو وقت تشغيل |
| [[Measure-Object -Maximum]] و [[Measure-Object -Minimum]] | أكبر وأصغر قيمة (30 و 9 هنا). بيشتغلوا على أرقام وتواريخ ونصوص، ومع [[-Property]] على خاصية معيّنة | أكبر ملف، أقدم تاريخ |
| [[Measure-Object -Line]] | عدد السطور في النص (هنا 2) | زي [[wc -l]]: كام سطر في ملف لوج |
| [[Measure-Object -Word]] | عدد الكلمات المفصولة بمسافات (4) | عدد كلمات مقال أو ملف |
| [[Measure-Object -Character]] | عدد الحروف بالمسافات ([[one line here]] 13 + [[two]] 3 = 16) | طول رسالة قبل ما تبعتها لمكان ليه حد أقصى |

---

## الخلاصة

| عايز | اكتب | في bash |
|---|---|---|
| عدد | [[(...).Count]] | [[wc -l]] |
| حجم فولدر | [[Measure-Object Length -Sum]] | [[du -sb]] |
| متوسط / أكبر / أصغر | [[-Average -Maximum -Minimum]] | [[awk]] |
| بالميجا | [[(...).Sum / 1MB]] | [[du -sh]] |

لازم تقوله **أنهي خاصية** ([[Length]])، وإلا هيحاول يجمع الملفات نفسها ويطلع [[is not numeric]].`,
          lines: [
            R`[[Get-ChildItem -Recurse -File]] بيرجّع array فيها كل الملفات، والأقواس حواليه بتخليه يخلص الأول ويرجّع الـ array كلها، وبعدين [[.Count]] بتقرا عددها. ده أسرع طريقة تعرف كام ملف في المشروع، ولو مفيش ملفات خالص بيرجّع 0 مش error.`,
            R`[[Measure-Object Length -Sum]] بيجمع خاصية [[Length]] (الحجم بالبايت) لكل الملفات اللي جاية من الـ pipe، وبيطلّع object فيه [[Count]] (عددهم) و [[Sum]] (المجموع). لحجم بالميجا: [[(... | Measure-Object Length -Sum).Sum / 1MB]]. وتقدر تضيف [[-Average -Maximum -Minimum]] في نفس الأمر.`,
          ],
          sol: R`[[Get-ChildItem node_modules -Recurse -File | Measure-Object Length -Sum]] بيطبع [[Count]] (عدد الملفات) و [[Sum]] (الحجم بالبايت)، وبعدين تقسم على [[1MB]]. جربتها على فولدر node_modules فيه 8463 ملف فطلع Sum بـ 229935708 والقسمة طلعت [[219.28]] ميجا.

الرقم ممكن يختلف شوية عن «Size on disk» في Explorer، لأن Explorer بيحسب حجم الـ clusters على الديسك. وعلى لينكس والماك ضيف [[-Force]] عشان الملفات اللي بتبدأ بنقطة متتشالش من الحساب. ولو كتبت [[Measure-Object -Sum]] من غير [[Length]] بيحاول يجمع الملفات نفسها فيطلع [[Input object "..." is not numeric.]] (جربتها في 7.6 و 5.1).`,
          solCode: R`$m = Get-ChildItem .\node_modules -Recurse -File -Force | Measure-Object Length -Sum
$m.Count
[math]::Round($m.Sum / 1MB, 2)`
        },
        {
          cmd: "ForEach-Object",
          title: "نفّذ حاجة على كل عنصر",
          desc: R`[[ForEach-Object]] بينفّذ كود على كل عنصر جاي في الـ pipe، واحد واحد. اختصاراته [[foreach]] و [[%]] (النسبة المئوية)، فلو شفت [[| % { ... }]] في كود حد، ده هو. الكود بيتكتب جوه [[{ }]]، و [[$_]] جوّاه هو العنصر الحالي.

[[1..5]] بيعمل array أرقام من 1 لـ 5 (الـ [[..]] هنا اسمها range operator). و [["Item $_"]] نص بين double quotes، فـ [[$_]] بتتبدّل بقيمتها جوه النص. وفي السطر التاني [[$_.Name.ToUpper()]]: اسم الملف، وعليه method بتحوّله لحروف كابيتال، والأقواس [[()]] في الآخر لازمة مع أي method.

ده المقابل لـ [[| while read line]] أو [[xargs]] في bash. ولو بتلف على حاجة جوه سكربت مش جوه pipe، [[foreach ($x in $list) { }]] أوضح (درس اللوب في المستوى التالت). وفي PowerShell 7 فيه [[-Parallel]] يشغّل أكتر من عنصر في نفس الوقت.`,
          example: R`1..5 | ForEach-Object { "Item $_" }
Get-ChildItem *.log | ForEach-Object { $_.Name.ToUpper() }`,
          try: "اعمل 5 ملفات test1.txt لـ test5.txt بـ ForEach-Object و New-Item.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[1..5 | ForEach-Object { $_ * $_ }]].`, done: R`بيطبع [[1]] و [[4]] و [[9]] و [[16]] و [[25]]، كل رقم في سطر.`, sol: R`~~~powershell
1..5 | ForEach-Object { $_ * $_ }
~~~

~~~text الناتج (7.7 و 5.1)
1
4
9
16
25
~~~

**ليه:** [[ForEach-Object]] بيشغّل الـ scriptblock مرة لكل عنصر، و [[$_]] (أو [[$PSItem]]) العنصر الحالي. وأي قيمة مش متخزنة في متغير بتطلع للـ pipe، فكل مربع بيطلع سطر.` },
            { lvl: 'تطبيق', t: R`**ابني:** لكل ملف اطبع سطر «الاسم - الحجم KB»: [[Get-ChildItem -File | ForEach-Object { "$($_.Name) - $([math]::Round($_.Length / 1KB, 1)) KB" }]].`, done: R`سطر نص لكل ملف (مش جدول)، والرقم مقرّب لرقم عشري واحد.`, sol: R`~~~powershell
Get-ChildItem -File | ForEach-Object { "$($_.Name) - $([math]::Round($_.Length / 1KB, 1)) KB" }
~~~

~~~text الناتج (أول ٣ سطور، 7.7 و 5.1)
a.txt - 0 KB
app.log - 2.9 KB
big.bin - 2148.4 KB
~~~

**ليه:** [[$( )]] جوه النص بيشغّل كود ويحط نتيجته، ولازم مع أي حاجة أكتر من متغير بسيط: [["$_.Name"]] من غير [[$( )]] هتطبع الـ object كله وبعده [[.Name]] كنص. والناتج نصوص، فمش هيتعرض جدول ومينفعش ترتّبه بالحجم بعدها (لو محتاج ترتيب، رتّب **قبل** [[ForEach-Object]]).` },
            { lvl: 'تحدي', t: R`**مسألة:** اجمع بـ [[-Begin]] و [[-Process]] و [[-End]]: [[1..3 | ForEach-Object -Begin { $s = 0 } -Process { $s += $_ } -End { $s }]]، وبعدين اجمع أحجام ملفات فولدر بنفس الطريقة.`, done: R`الأول بيطبع [[6]]، والتاني بيطبع نفس الرقم اللي [[(Get-ChildItem -File | Measure-Object Length -Sum).Sum]] بيطلّعه.`, sol: R`~~~powershell
1..3 | ForEach-Object -Begin { $s = 0 } -Process { $s += $_ } -End { $s }
Get-ChildItem -File | ForEach-Object -Begin { $t = 0 } -Process { $t += $_.Length } -End { $t }
(Get-ChildItem -File | Measure-Object Length -Sum).Sum
~~~

~~~text الناتج (7.7 و 5.1)
6
3755434
3755434
~~~

**ليه:** [[-Begin]] بيتنفّذ مرة قبل أول عنصر، و [[-Process]] لكل عنصر، و [[-End]] مرة بعد آخر عنصر. فـ [[$s]] بيبدأ صفر ويتجمع ويتطبع في الآخر. ده نفس شكل أي function بتستقبل pipeline ([[begin]] و [[process]] و [[end]]) اللي هتكتبها في وحدة الـ functions. وفي الشغل الحقيقي [[Measure-Object]] أوضح للجمع، والـ Begin/End مفيدين لما الحساب مش جمع (أطول اسم، أول وآخر تاريخ...).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Get-ChildItem | ForEach-Object { "file: $_" }]] بيطبع في 7 المسار الكامل، وفي 5.1 الاسم بس. شغّله في الاتنين، واكتبه بحيث يطبع نفس الحاجة في أي نسخة.`, done: R`فهمت إن [["$_"]] بيستخدم ToString واللي بيختلف بين النسخ (في 5.1 كمان بيختلف لو كتبت مسار بـ [[*]]). والنسخة الثابتة بتكتب اللي عايزه صريح: [["file: $($_.Name)"]] أو [[$_.FullName]]، ونفس الناتج في الاتنين.`, sol: R`~~~powershell
Get-ChildItem | Select-Object -First 2 | ForEach-Object { "file: $_" }
~~~

~~~text الناتج في 7.7
file: C:\Users\student\lab\w3
file: C:\Users\student\lab\a.txt
~~~

~~~text الناتج في 5.1
file: w3
file: a.txt
~~~

**ليه:** [["$_"]] بيحوّل الـ object لنص بـ [[ToString()]]. في 7، [[ToString()]] بتاع الملف بيرجّع المسار الكامل دايمًا. في 5.1 بيرجّع «الشكل اللي اتطلب بيه»: الاسم بس لو قريت الفولدر، والمسار الكامل لو استخدمت wildcard. التجربة دي في 7 طلّعت نفس الشكل للاتنين: [["star: $_"]] على [[Get-ChildItem *.md]] = [[C:\Users\student\lab\notes.md]].

**التصليح:** اكتب اللي عايزه صريح:

~~~powershell
Get-ChildItem | Select-Object -First 2 | ForEach-Object { "file: $($_.Name)" }
~~~

~~~text الناتج (7.7 و 5.1)
file: w3
file: a.txt
~~~

و [[$_.FullName]] لو عايز المسار الكامل في الاتنين.` },
            { lvl: 'سريع', t: R`**أشكال:** اطبع هرم ٤ سطور بالنجوم بـ ForEach-Object بس: كل سطر فيه مسافات وبعدها نجوم عددها فردي.`, done: R`[[1..4 | ForEach-Object { (' ' * (4 - $_)) + ('*' * (2 * $_ - 1)) }]] بيطبع هرم آخر سطر فيه [[*******]] (٧ نجوم) وأول سطر نجمة واحدة في النص. وتقدر تغيّر الـ 4 لأي رقم.`, sol: R`~~~powershell
1..4 | ForEach-Object { (' ' * (4 - $_)) + ('*' * (2 * $_ - 1)) }
~~~

~~~text الناتج (7.7 و 5.1)
   *
  ***
 *****
*******
~~~

**ليه:** [[' ' * 3]] في PowerShell = النص متكرر ٣ مرات. السطر رقم [[$_]] فيه [[4 - $_]] مسافة (٣ ثم ٢ ثم ١ ثم صفر) عشان يتوسّط، و [[2 * $_ - 1]] نجمة (١ و ٣ و ٥ و ٧: الأرقام الفردية). لو غيّرت الـ 4 لـ [[$n]] لازم تغيّرها في المكانين: [[1..$n | ForEach-Object { (' ' * ($n - $_)) + ('*' * (2 * $_ - 1)) }]].` },
          ],
          deep: {
            why: "تنفيذ كود على كل element في pipeline. زي for loop في لينكس بس داخل pipeline.",
            how: R`[[ForEach-Object { $_ }]] أو [[% { $_ }]] الاختصار. جوه الـ block [[$_]] (أو [[$PSItem]]، نفس الحاجة باسم أوضح) هو العنصر الحالي.

فيه شكل أقصر للخصائص البسيطة: [[Get-Process | ForEach-Object Name]] بدل [[Get-Process | ForEach-Object { $_.Name }]].

وفيه [[-Begin]] و [[-End]]: كود بيتنفذ مرة قبل أول عنصر ومرة بعد آخر عنصر، زي [[1..3 | ForEach-Object -Begin { $sum = 0 } -Process { $sum += $_ } -End { $sum }]].

في PowerShell 7: [[-Parallel { ... } -ThrottleLimit 5]] بيشغّل لحد ٥ عناصر في نفس الوقت، مفيد مع طلبات شبكة كتير. جوه الـ Parallel المتغيرات اللي بره مش بتتشاف إلا بـ [[$using:name]]. والترتيب مش مضمون: [[1..3 | ForEach-Object -Parallel { $_ * $using:n }]] مع [[$n = 5]] طلّع 10 و 5 و 15 في تجربتي. وفي 5.1 مفيش [[-Parallel]] خالص: بيطلع [[Parameter set cannot be resolved using the specified named parameters.]]`,
            when: "تعمل حاجة على كل ملف. تبعت طلب API لكل record.",
            mistakes: "استخدامه لحاجات موجودة كـ methods في الـ objects. لو Process عنده Kill() method، استخدمه مباشرة."
          },
          teach: R`## الفكرة

[[ForEach-Object]] بيشغّل نفس الكود على كل عنصر جاي في الـ pipe، واحد ورا التاني. الكود جوه [[{ }]]، و [[$_]] هو العنصر الحالي. اتجرب في PowerShell 7.6.

---

## ١. [[1..5 | ForEach-Object { "Item $_" }]]

### [[1..5]]

[[..]] اسمه range operator: بيعمل array أرقام من الأول للآخر.

~~~text الناتج لوحده
1
2
3
4
5
~~~

### [[| ForEach-Object { ... }]]

الأرقام بتعدّي واحد واحد. أول دورة [[$_]] = 1، والتانية 2، وهكذا.

### [["Item $_"]]

نص بين **double quotes**، فأي متغير جوّاه بيتبدّل بقيمته. والنص لوحده بيتطبع.

~~~text الناتج
Item 1
Item 2
Item 3
Item 4
Item 5
~~~

وبـ **single quotes** مفيش تبديل: [['Item $_']] طبع [[Item $_]] حرفيًا.

---

## ٢. [[Get-ChildItem *.log | ForEach-Object { $_.Name.ToUpper() }]]

بترتيب التنفيذ لكل ملف:

| الحتة | قيمتها لأول ملف |
|---|---|
| [[$_]] | object الملف [[app.log]] كله، بكل خصائصه |
| [[$_.Name]] | اسم الملف بس، كنص عادي: [["app.log"]] |
| [[.ToUpper()]] | method على النص: حوّل لكابيتال. الأقواس [[()]] لازمة مع أي method حتى لو فاضية |

~~~text الناتج
APP.LOG
ERROR.LOG
WEB.LOG
~~~

---

## ٣. التلات مراحل بأسماءها، و [[-MemberName]]

~~~powershell
1..4 | ForEach-Object -Begin { $sum = 0 } -Process { $sum += $_ } -End { "sum = $sum" }
'api', 'web' | ForEach-Object -MemberName ToUpper
'a.txt', 'b.log' | ForEach-Object -MemberName Replace -ArgumentList '.', '_'
New-Item -ItemType File a.txt, b.log | ForEach-Object -MemberName GetType | ForEach-Object Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
sum = 10
API
WEB
a_txt
b_log
FileInfo
FileInfo
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[ForEach-Object -Begin { $sum = 0 }]] | بيتنفّذ **مرة واحدة** قبل أول عنصر | تجهّز عدّاد أو لستة أو تفتح ملف قبل اللفة |
| [[ForEach-Object -Process { $sum += $_ }]] | بيتنفّذ مع كل عنصر، و [[$_]] هو العنصر. ده اللي بيتملي لما تكتب [[ForEach-Object { ... }]] | الشغل نفسه على كل عنصر |
| [[ForEach-Object -End { "sum = $sum" }]] | بيتنفّذ **مرة واحدة** بعد آخر عنصر | تطبع النتيجة النهائية: مجموع، عدد، ملخص |
| [[ForEach-Object -MemberName ToUpper]] | بدل scriptblock: نادي method أو اقرا خاصية بالاسم على كل عنصر. [[ForEach-Object Name]] (اللي استخدمناه في آخر سطر) هو هو | method أو خاصية واحدة من غير [[{ $_.Name }]] |
| [[ForEach-Object -MemberName Replace -ArgumentList '.', '_']] | نفس الحكاية، و [[-ArgumentList]] هي الـ arguments اللي هتتبعت للـ method: [[.Replace('.', '_')]] | method محتاجة قيم |

لو كتبت 3 scriptblocks ورا بعض من غير أسماء ([[ForEach-Object { } { } { }]]) PowerShell بيفهمهم Begin و Process و End بالترتيب. الأسماء أوضح بكتير.

---

## الخلاصة

| الشكل | معناه |
|---|---|
| [[| ForEach-Object { كود }]] | الكود لكل عنصر |
| [[| % { كود }]] | نفس الكلام مختصر |
| [[| ForEach-Object Name]] | هات خاصية من كل عنصر |
| [[$_]] | العنصر الحالي اللي واصل من الـ pipe دلوقتي |
| [["... $_ ..."]] | حط القيمة جوه نص (double quotes بس) |

في bash أقرب حاجة [[for i in {1..5}; do echo "Item $i"; done]] أو [[xargs]]. وفي 5.1 مفيش [[-Parallel]] (جربتها: [[Parameter set cannot be resolved using the specified named parameters.]]).`,
          lines: [
            "الأرقام من ١ لـ ٥، ولكل واحد اطبع Item ورقمه. [[$_]] هو العنصر الحالي.",
            "اسم كل ملف log بحروف كابيتال. بتقدر تنادي methods على [[$_]]."
          ],
          sol: R`[[1..5 | ForEach-Object { New-Item "test$_.txt" }]] بيعمل [[test1.txt]] لـ [[test5.txt]] وبيطبع جدول بالـ 5 ملفات. جربتها وطلعوا الخمسة.

[[$_]] جوه الـ [[{ }]] هو الرقم الحالي، والـ double quotes هي اللي بتخليه يتحط في الاسم. لو كتبت [['test$_.txt']] بـ single quotes هيعمل ملف واحد اسمه حرفيًا [[test$_.txt]] والباقي هيطلع error إنه موجود. ولو شغلته مرة تانية هيطلعلك 5 errors [[already exists]] لأن الملفات موجودة.`,
          solCode: R`1..5 | ForEach-Object { New-Item "test$_.txt" }
Get-ChildItem test*.txt | Select-Object Name`
        },
        {
          cmd: "Group-Object",
          title: "جمّع حسب قيمة",
          desc: R`[[Group-Object]] (اختصاره [[group]]) بيجمّع الـ objects اللي ليها نفس القيمة في خاصية معينة، ويعدّ كل مجموعة. الناتج جدول بـ ٣ أعمدة: [[Count]] عدد العناصر، و [[Name]] القيمة المشتركة، و [[Group]] العناصر نفسها.

المثال: هات كل الملفات، جمّعهم حسب [[Extension]] (الامتداد)، وبعدين [[Sort-Object Count -Descending]] رتّب المجموعات من الأكتر عددًا. فتعرف مشروعك فيه كام ملف js وكام css. في bash ده محتاج [[sort | uniq -c | sort -rn]] على نص متقصوص، هنا سطر واحد على خصائص.

[[-NoElement]] بيشيل عمود Group لو مش محتاجه فالجدول يبقى أنضف. والملفات اللي ملهاش امتداد بتتجمع تحت Name فاضي، ومش غلط.`,
          example: "Get-ChildItem -Recurse -File | Group-Object Extension | Sort-Object Count -Descending",
          try: "اعرف أكتر نوع ملفات في مشروعك.",
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[Get-ChildItem -Recurse -File | Group-Object Extension -NoElement | Sort-Object Count -Descending]].`, done: R`جدول بعمودين Count و Name بس، والامتداد الأكتر في الأول، ومجموع Count بيساوي عدد الملفات كلها.`, sol: R`~~~powershell
Get-ChildItem -Recurse -File | Group-Object Extension -NoElement | Sort-Object Count -Descending
(Get-ChildItem -Recurse -File | Group-Object Extension -NoElement | Measure-Object Count -Sum).Sum
~~~

~~~text الناتج (7.7)
Count Name
----- ----
    5 .txt
    2 .log
    2 .md
    1 .bin
    1 .csv
    1 .png
    1 .zip

13
~~~

**ليه:** [[Group-Object Extension]] بيحط الملفات اللي ليها نفس الامتداد في جروب، و [[Count]] عددهم. [[-NoElement]] بيشيل عمود [[Group]] (الملفات نفسها) فالجدول أخف. ومجموع Count = 13 = عدد الملفات كلها. في 5.1 نفس الأرقام، بس الجروبات المتساوية ([[.log]] و [[.md]]) طلعت بترتيب تاني: [[Sort-Object]] مش بيضمن ترتيب المتساوي، فلو عايزه ثابت زوّد خاصية تانية: [[Sort-Object Count, Name -Descending]] أو [[@{e='Count';Descending=$true}, Name]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** البرامج اللي فاتحة أكتر نسخ: [[Get-Process | Group-Object Name | Sort-Object Count -Descending | Select-Object -First 5 Count, Name]].`, done: R`٥ سطور، والأول عدده أكبر من أو بيساوي اللي تحته (المتصفح غالبًا فوق لأنه بيفتح عملية لكل تاب).`, sol: R`~~~powershell
Get-Process | Group-Object Name | Sort-Object Count -Descending | Select-Object -First 5 Count, Name
~~~

~~~text الناتج (أول سطرين على جهاز التجربة؛ التلاتة التانيين برامج الجهاز نفسه)
Count Name
----- ----
   99 svchost
   46 conhost
...
~~~

**ليه:** [[Get-Process]] بيرجّع عملية لكل process، و [[Group-Object Name]] بيعدّ كام واحدة من كل برنامج. [[svchost]] فوق في ويندوز غالبًا لأن خدمات الويندوز بتشتغل جوه نسخ كتير منه. و [[conhost]] واحدة لكل نافذة ترمنال أو برنامج console. المتصفحات و VS Code بيفتحوا عمليات كتير (تاب أو extension لكل واحدة)، فغالبًا هتلاقيهم في الخمسة. الأرقام بتتغيّر كل ثانية، فالمهم إن كل سطر Count بتاعه أكبر من أو بيساوي اللي تحته.` },
            { lvl: 'تحدي', t: R`**مسألة:** جمّع الملفات بسنة آخر تعديل: [[Get-ChildItem -Recurse -File | Group-Object { $_.LastWriteTime.Year }]].`, done: R`عمود Name فيه سنين، ومجموع Count بيساوي عدد الملفات، وتقدر تقول المشروع ده اتشغل عليه آخر مرة امتى.`, sol: R`~~~powershell
Get-ChildItem -Recurse -File | Group-Object { $_.LastWriteTime.Year } | Select-Object Count, Name
~~~

~~~text الناتج (فولدر فيه ملف متعدّل ٢٠٢٤ وملف ٢٠٢٥، والباقي النهارده، 7.7)
Count Name
----- ----
    1 2024
    1 2025
   11 2026
~~~

**ليه:** [[Group-Object]] بياخد scriptblock بدل اسم خاصية، فتجمّع بأي حاجة محسوبة: السنة هنا، أو [[$_.LastWriteTime.ToString('yyyy-MM')]] للشهر. والـ [[Name]] بيبقى نص ([["2024"]] مش رقم، اتأكدنا بـ [[.GetType().Name]] = [[String]]). المجموع ١٣ = كل الملفات. في 5.1 نفس الجروبات بس [[2026]] طلع الأول: الجروبات بتطلع بترتيب ظهورها مش متربة، فزوّد [[| Sort-Object Name]] لو الترتيب مهم.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في فولدر فيه [[a.txt]] و [[up.TXT]]، قارن [[Group-Object Extension]] بـ [[Group-Object Extension -CaseSensitive]].`, done: R`من غيرها [[.txt]] و [[.TXT]] في جروب واحد، وبيها اتقسموا لجروبين ([[.txt]] و [[.TXT]] كل واحد بعدده)، في 7 و 5.1. ويندوز نفسه مش بيفرّق، فالعادي غالبًا هو اللي انت عايزه.`, sol: R`~~~powershell
Get-ChildItem *.txt | Group-Object Extension | Select-Object Count, Name
Get-ChildItem *.txt | Group-Object Extension -CaseSensitive | Select-Object Count, Name
~~~

~~~text الناتج (a.txt و names.txt و up.TXT، 7.7 و 5.1)
Count Name
----- ----
    3 .txt

Count Name
----- ----
    2 .txt
    1 .TXT
~~~

**ليه:** [[Group-Object]] زي باقي PowerShell مش بيفرّق في الحروف افتراضيًا، فالتلاتة في جروب واحد اسمه على أول واحد ظهر. [[-CaseSensitive]] بيفصلهم. لاحظ كمان إن [[Get-ChildItem *.txt]] جاب [[up.TXT]]: ويندوز نفسه مش بيفرّق في أسامي الملفات. فالعادي (من غير [[-CaseSensitive]]) هو اللي يطابق سلوك الجهاز.` },
            { lvl: 'تحدي', t: R`**ابني:** جدول بحث سريع بالامتداد: [[$byExt = Get-ChildItem -File | Group-Object Extension -AsHashTable -AsString]]، وبعدين هات ملفات الـ log بـ [[$byExt['.log'] ]] من غير ما تفلتر تاني.`, done: R`[[$byExt['.log'].Count]] بيساوي [[(Get-ChildItem *.log).Count]]، و [[$byExt.GetType().Name]] بيقول [[Hashtable]]، والبحث بيشتغل حتى لو كتبت [['.LOG']] (المفاتيح مش بتفرّق في الحروف)، في 7 و 5.1.`, sol: R`~~~powershell
$byExt = Get-ChildItem -File | Group-Object Extension -AsHashTable -AsString
$byExt['.log'].Count
(Get-ChildItem *.log).Count
$byExt.GetType().Name
$byExt['.LOG'].Count
~~~

~~~text الناتج (7.7 و 5.1)
2
2
Hashtable
2
~~~

**ليه:** [[-AsHashTable]] بيرجّع جدول بحث: المفتاح الامتداد، والقيمة الملفات. [[-AsString]] بيخلّي المفاتيح نصوص (من غيره ممكن تبقى objects والبحث بنص يفشل). والـ hashtable في PowerShell مش بتفرّق في حروف المفاتيح، فـ [['.LOG']] لقى نفس الجروب. الفايدة: بتفلتر مرة واحدة وبعدين تسأل عن أي امتداد في لحظة، بدل [[Where-Object]] جديد كل مرة.` },
          ],
          deep: {
            why: "تجميع النتايج بـ property. زي [[uniq -c]] في bash بس بيجيب groups كاملة.",
            how: R`[[Get-Process | Group-Object Name]] بيجمع كل العمليات اللي ليها نفس الاسم في مجموعة، فتعرف مثلًا chrome فاتح كام عملية. كل مجموعة object فيه [[Count]] (العدد)، و [[Name]] (القيمة المشتركة)، و [[Group]] (العناصر نفسها كاملة).

عشان [[Group]] فيه العناصر الأصلية، تقدر تكمّل عليها: [[(Get-ChildItem | Group-Object Extension | Where-Object Name -eq ".log").Group]] بيرجّع ملفات اللوج بس. ولو مش محتاج العناصر، [[-NoElement]] بيشيلها والناتج بيبقى أخف.

وتقدر تجمع بأكتر من خاصية: [[Group-Object Extension, Directory]]. ومثال من النظام: [[Get-WinEvent -LogName Application -MaxEvents 100 | Group-Object LevelDisplayName]] بيقولك من آخر ١٠٠ حدث كام Error وكام Warning.`,
            when: "كام process بكل اسم. إيه أكتر نوع لوج بيتكرر.",
            mistakes: "استخدامه من غير Sort-Object بعده. عادة الناتج محتاج ترتيب."
          },
          teach: R`## الفكرة

[[Group-Object]] بيحط الـ objects اللي ليها نفس القيمة في كوم واحد، ويعدّ كل كوم. المثال pipeline من ٣ أوامر، اتجرب في PowerShell 7.6 على فولدر فيه ١٦ ملف.

---

## الأمر الأول: [[Get-ChildItem -Recurse -File]]

كل الملفات تحت الفولدر.

## الأمر التاني: [[Group-Object Extension]]

جمّعهم حسب [[Extension]] (الامتداد): كل الـ [[.js]] مع بعض، وكل الـ [[.txt]] مع بعض.

## الأمر التالت: [[Sort-Object Count -Descending]]

رتّب الكوَم: الأكبر عددًا الأول.

~~~text الناتج (عمود Group اتقص)
Count Name                      Group
----- ----                      -----
    5 .js                       {C:\Users\ali\AppData\Local\Temp\…
    4 .txt                      {C:\Users\ali\AppData\Local\Temp\…
    3 .log                      {C:\Users\ali\AppData\Local\Temp\…
    1 .bin                      {C:\Users\ali\AppData\Local\Temp\…
    1 .example                  {C:\Users\ali\AppData\Local\Temp\…
    1 .json                     {C:\Users\ali\AppData\Local\Temp\…
    1 .ts                       {C:\Users\ali\AppData\Local\Temp\…
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[Count]] | كام ملف في الكوم ده |
| [[Name]] | القيمة المشتركة (الامتداد) |
| [[Group]] | الـ objects نفسها. [[{ }]] في العرض معناها «لستة» |

لاحظ [[.example]]: الملف اسمه [[.env.example]]، والامتداد هو اللي بعد **آخر** نقطة.

---

## [[-NoElement]]: من غير عمود Group

~~~powershell
Get-ChildItem -Recurse -File | Group-Object Extension -NoElement | Sort-Object Count -Descending
~~~

~~~text الناتج
Count Name
----- ----
    5 .js
    4 .txt
    3 .log
    1 .bin
    1 .example
    1 .json
    1 .ts
~~~

---

## [[-Property]] بالاسم، والكابيتال، والنتيجة كـ hashtable

~~~powershell
$ev = 'Error', 'warn', 'error', 'Info', 'ERROR'
($ev | Group-Object | ForEach-Object { "$($_.Name)=$($_.Count)" }) -join ", "
($ev | Group-Object -CaseSensitive | ForEach-Object { "$($_.Name)=$($_.Count)" }) -join ", "
$files = @([pscustomobject]@{ Name = 'a.js'; Ext = '.js' }, [pscustomobject]@{ Name = 'b.css'; Ext = '.css' }, [pscustomobject]@{ Name = 'c.js'; Ext = '.js' })
$byExt = $files | Group-Object -Property Ext -AsHashTable -AsString
$byExt['.js'].Name -join ', '
$byExt.Keys.Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Error=3, Info=1, warn=1
error=1, Error=1, ERROR=1, Info=1, warn=1
a.js, c.js
2
~~~

Windows PowerShell 5.1 نفس المجموعات بس بترتيب أول ظهور ([[Error=3, warn=1, Info=1]])، و 7 بيرتّبهم بالاسم. يعني متعتمدش على ترتيب [[Group-Object]]، ورتّب بـ [[Sort-Object Count -Descending]] لو محتاج.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Group-Object -Property Ext]] | الخاصية اللي هيجمّع بيها. من غيرها بيجمّع بالقيمة نفسها (زي النصوص في أول سطر). ده اللي بيتملي في [[Group-Object Ext]] | دايمًا تقريبًا: «الملفات حسب الامتداد»، «العمليات حسب الاسم» |
| [[Group-Object -CaseSensitive]] | بيفرق بين [[Error]] و [[error]] و [[ERROR]] فعمل 3 مجموعات بدل واحدة | لوجات مكتوب فيها مستوى الخطأ بأشكال مختلفة وعايز تعرف مين بيكتب إيه |
| [[Group-Object -AsHashTable]] | بدل لستة مجموعات، بيرجّع hashtable: المفتاح قيمة المجموعة، والقيمة العناصر | لما هتدوّر على مجموعة بالاسم كتير: [[$byExt['.js']]] أسرع وأوضح من [[Where-Object Name -eq '.js']] |
| [[Group-Object -AsString]] | مع [[-AsHashTable]]: بيحوّل المفاتيح لنصوص. لما تجمّع بخاصيتين ([[Group-Object Extension, Length -AsHashTable]]) من غيره الأمر بيقع بـ [[The command cannot be run because using the AsHashTable parameter with more than one property requires adding the AsString parameter.]]. مع خاصية واحدة قيمتها نص (زي [[Ext]]) [[$byExt['.js']]] اشتغل في التجربة من غيره | لما تجمّع بأكتر من خاصية، أو الخاصية مش نص (تاريخ، رقم) وعايز تدوّر بالنص |

---

## الخلاصة

| الخطوة | الحتة | بتعمل إيه |
|---|---|---|
| ١ | [[Get-ChildItem -Recurse -File]] | هات الملفات |
| ٢ | [[Group-Object Extension]] | كوّمهم بالامتداد |
| ٣ | [[Sort-Object Count -Descending]] | الأكبر الأول |

نفس الفكرة على أي خاصية: [[Get-Process | Group-Object Name]] كام عملية من كل برنامج. وفي bash: [[sort | uniq -c | sort -rn]] على نص.`,
          lines: [
            R`[[Group-Object Extension]] بيحط الملفات اللي ليها نفس الامتداد في مجموعة واحدة، ولكل مجموعة object فيه [[Count]] (عددها) و [[Name]] (الامتداد) و [[Group]] (الملفات نفسها). وبعدين [[Sort-Object Count -Descending]] بيرتّب المجموعات من الأكتر عددًا. الملفات اللي من غير امتداد بتتجمع في مجموعة اسمها فاضي، و .TXT و .txt بيتحسبوا مجموعة واحدة إلا مع [[-CaseSensitive]].`,
          ],
          sol: R`[[Get-ChildItem -Recurse -File | Group-Object Extension | Sort-Object Count -Descending]] بيطلع جدول [[Count  Name  Group]]. جربته على مشروع صغير فطلع [[2 .js]] و [[1 .ts]]. في مشروع حقيقي أول سطر غالبًا [[.js]] بآلاف، وده لأن node_modules داخل في الحساب.

عشان تشوف كودك انت بس، فلتر node_modules الأول بـ [[Where-Object FullName -notmatch 'node_modules']]. الملفات اللي ملهاش امتداد بتتجمع تحت Name فاضي. وعمود Group فيه الملفات نفسها لو عايز تفتحها، ولو مش محتاجها ضيف [[-NoElement]] يبقى الجدول أنضف.`
        },
        {
          cmd: "Export-Csv / ConvertTo-Json",
          title: "صدّر الناتج",
          desc: R`لما الناتج يعجبك وعايز تحفظه أو تبعته: [[Export-Csv]] بيكتبه ملف CSV يتفتح في Excel، و [[ConvertTo-Json]] بيحوّله نص JSON ينفع لـ API أو ملف إعدادات. الاتنين بياخدوا objects من الـ pipe، فقبلهم [[Select-Object]] تختار الأعمدة اللي عايزها بس.

[[-NoTypeInformation]] بتشيل سطر أول غريب بيبدأ بـ [[#TYPE]] في Windows PowerShell 5.1 (في 7 مش بيتكتب أصلًا. والإضافة مش بتغيّر الملف، بس PowerShell 7.7 بيطبع تحذير أصفر إن الـ parameter ده [[obsolete]]: سيبه لو السكربت لازم يشتغل على 5.1 كمان). و [[-AutoSize]] في [[Format-Table]] بتظبط عرض الأعمدة على قد الكلام.

أهم قاعدة: أوامر [[Format-*]] (زي Format-Table و Format-List) للعرض على الشاشة بس، وبيطلّعوا أوامر رسم مش بيانات. فلو حطيت Format-Table قبل Export-Csv الملف هيطلع مليان كلام غريب. خلّي Format-Table آخر حاجة في السطر دايمًا. والعكس موجود: [[Import-Csv]] و [[ConvertFrom-Json]] بيرجّعوا الملف objects تاني.`,
          example: R`Get-Process | Select-Object Name, Id -First 5 | Format-Table -AutoSize
Get-Process | Select-Object Name, Id, CPU | Export-Csv procs.csv -NoTypeInformation
Get-Service | Select-Object Name, Status -First 3 | ConvertTo-Json`,
          try: "صدّر لستة ملفات فولدر (الاسم والحجم) لـ CSV وافتحه في Excel.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** [[Get-Process -Id $PID | Select-Object Name, Id | Export-Csv me.csv]] من غير [[-NoTypeInformation]]، وافتحه بـ [[Get-Content]] في 7 وفي 5.1.`, done: R`في 5.1 أول سطر [[#TYPE Selected.System.Diagnostics.Process]]، وفي 7 أول سطر هو أسامي الأعمدة على طول: [["Name","Id"]].`, sol: R`~~~powershell
Get-Process -Id $PID | Select-Object Name, Id | Export-Csv me.csv
Get-Content me.csv
~~~

~~~text الناتج في 5.1 (رقم الـ Id بيتغيّر)
#TYPE Selected.System.Diagnostics.Process
"Name","Id"
"powershell","<id>"
~~~

~~~text الناتج في 7.7
"Name","Id"
"pwsh","<id>"
~~~

**ليه:** 5.1 بيكتب اسم نوع الـ object في أول سطر (عشان [[Import-Csv]] يعرف يرجّعه)، و Excel وأي برنامج تاني بيعتبره صف بيانات بايظ. 7 شاله من الافتراضي، ولو عايزه: [[-IncludeTypeInformation]]. عشان كده سكربت لازم يشتغل على الاتنين بيكتب [[-NoTypeInformation]]، و 7.7 بيقبلها بس بيطبع تحذير إنها obsolete (التمرين اللي جاي بيوريه).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صدّر ملفات بحجمها لـ CSV، واقراه بـ [[Import-Csv]]، ورتّبه بـ [[Sort-Object Length]] وبعدين بـ [[Sort-Object { [int]$_.Length }]].`, done: R`[[$rows[0].Length.GetType().Name]] بيقول [[String]]، فالترتيب الأول غلط لو فيه أحجام بعدد أرقام مختلف (9 بعد 10)، والتاني صح.`, sol: R`~~~powershell
Get-ChildItem -File | Select-Object Name, Length | Export-Csv sizes.csv -NoTypeInformation
$rows = Import-Csv sizes.csv
$rows[0].Length.GetType().Name
($rows | Sort-Object Length | ForEach-Object Length) -join ','
($rows | Sort-Object { [int]$_.Length } | ForEach-Object Length) -join ','
~~~

~~~text الناتج (7.7)
WARNING: Parameter 'NoTypeInformation' is obsolete. This parameter is obsolete and has no effect. The default behavior is to not include type information. Use -IncludeTypeInformation to include type information.
String
0,10,120,1500000,20,2200000,25,29,3000,450,51000,800,9
0,9,10,20,25,29,120,450,800,3000,51000,1500000,2200000
~~~

**ليه:** CSV نص، فـ [[Import-Csv]] بيرجّع كل الخلايا [[String]]، والنص بيترتّب حرف حرف ([[1500000]] قبل [[20]]). [[{ [int]$_.Length }]] بيرتّب بالقيمة كرقم. ولأحجام أكبر من ٢ جيجا استخدم [[[long]]] لأن [[[int]]] أقصاه حوالي ٢.١ مليار. في 5.1 نفس الحاجة من غير سطر الـ WARNING.

**عن التحذير:** 7.7 بيقول إن [[-NoTypeInformation]] ملوش لازمة في 7 (الافتراضي أصلًا من غير [[#TYPE]])، والملف اتكتب صح. لو السكربت لـ 7 بس شيلها، ولو للاتنين سيبها (أو زوّد [[-WarningAction SilentlyContinue]]).` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[@(1) | ConvertTo-Json]] وبعدين [[ConvertTo-Json @(1)]]. لو انت في 7 جرّب كمان [[1 | ConvertTo-Json -AsArray]].`, done: R`الأول بيطبع [[1]] من غير أقواس (الـ pipe فكّ الـ array)، والتاني بيطبع array فيها 1، و [[-AsArray]] موجود في 7 بس (في 5.1 parameter مش معروف). وده مهم لأي API مستني لستة دايمًا حتى لو فيها عنصر واحد.`, sol: R`~~~powershell
@(1) | ConvertTo-Json
ConvertTo-Json @(1)
1 | ConvertTo-Json -AsArray
~~~

~~~text الناتج في 7.7
1
[
  1
]
[
  1
]
~~~

~~~text الناتج في 5.1 (أول اتنين زي 7 بمسافات مختلفة، والتالت)
ConvertTo-Json : A parameter cannot be found that matches parameter name 'AsArray'.
~~~

**ليه:** الـ pipe بيفكّ أي array ويبعت عناصرها واحد واحد، فـ [[ConvertTo-Json]] شاف [[1]] بس. لما تديها كـ argument ([[ConvertTo-Json @(1)]] أو [[-InputObject]]) بتوصل الـ array كما هي. [[-AsArray]] في 7 بيلفّ الناتج في [[[ ]]] دايمًا. ده بيفرق جدًا مع API مستني لستة: لستة فيها عنصر واحد بتتبعت object مش array والـ API يقع. الحل اللي يشتغل في الاتنين: [[ConvertTo-Json -InputObject @($items)]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** صدّر [[[pscustomobject]@{ name = 'منى'; city = 'الجيزة' }]] لـ CSV بـ [[Export-Csv ar.csv -NoTypeInformation]] في 7 وفي 5.1، واقرا السطر التاني من الملف.`, done: R`5.1 كتب [["???","??????"]] (الـ default بتاعه ASCII والعربي ضاع)، و 7 كتب العربي صح بس من غير BOM (أول bytes [[22 6E 61]]). وعشان Excel يفتحه صح: [[-Encoding UTF8]] في 5.1 (بيحط [[EF BB BF]]) و [[-Encoding utf8BOM]] في 7.`, sol: R`~~~powershell
[pscustomobject]@{ name = 'منى'; city = 'الجيزة' } | Export-Csv ar.csv -NoTypeInformation
(Get-Content ar.csv -Encoding utf8)[1]
Format-Hex ar.csv | Select-Object -First 1
~~~

~~~text الناتج في 5.1
"???","??????"
00000000   22 6E 61 6D 65 22 2C 22 63 69 74 79 22 0D 0A 22  "name","city".."
~~~

~~~text الناتج في 7.7 (بعد سطر الـ WARNING)
"منى","الجيزة"
0000000000000000 22 6E 61 6D 65 22 2C 22 63 69 74 79 22 0D 0A 22 "name","city"��"
~~~

**ليه:** الـ default بتاع [[Export-Csv]] في 5.1 هو ASCII، والحروف اللي برّه ASCII بتتحوّل لـ [[?]] وتضيع للأبد (مش مشكلة عرض، الملف نفسه فيه [[3F]]). 7 بيكتب UTF-8 من غير BOM (أول bytes [[22 6E 61]] = [["na]] على طول)، والنص سليم، بس Excel لما يفتح CSV من غير BOM بيفترض ترميز ويندوز فالعربي يبان رموز. الحل:

~~~powershell
# 5.1:
Export-Csv ar.csv -NoTypeInformation -Encoding UTF8      # بيحط EF BB BF
# 7:
Export-Csv ar.csv -Encoding utf8BOM
~~~

مشروع «أكبر ١٠ ملفات» في الوحدة دي بيستخدم الاتنين حسب النسخة، وأول bytes بتاعة ملفه [[EF BB BF 22 4E 61]] في الاتنين.

**ملحوظة عن السكربت نفسه:** عشان 5.1 يقرا [['منى']] صح من ملف [[.ps1]]، الملف لازم يتحفظ UTF-8 **بـ** BOM. من غيره 5.1 بيقرا السكربت بترميز ويندوز والنص يبوظ قبل ما يوصل لـ [[Export-Csv]] أصلًا.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت جرد بيضيف ملفات الفولدر (Name و Length) لـ [[inv.csv]] بـ [[-Append]]. شغّله مرتين، وبعدين عدّل عليه بحيث التشغيل التاني ميكررش الصفوف.`, done: R`بعد مرتين بالنسخة الأولى [[@(Import-Csv inv.csv).Count]] بقى ضعف عدد الملفات. والنسخة المتصلّحة بتكتب من غير [[-Append]] (أو بتشيل اللي موجود قبل ما تضيف)، فالعدد بيفضل بيساوي [[@(Get-ChildItem -File).Count]] مهما شغّلتها.`, sol: R`**النسخة الأولى (بتكرر):**

~~~powershell inv.ps1
Get-ChildItem -File | Where-Object Name -ne 'inv.csv' | Select-Object Name, Length | Export-Csv inv.csv -Append -NoTypeInformation
~~~

**النسخة المتصلّحة:**

~~~powershell inv.ps1
Get-ChildItem -File | Where-Object Name -ne 'inv.csv' | Select-Object Name, Length | Export-Csv inv.csv -NoTypeInformation
~~~

~~~text الناتج (فولدر فيه ٣ ملفات، كل نسخة اتشغّلت مرتين، 7.7 و 5.1)
append x2: rows=6
fixed x2: rows=3 files=3
~~~

**ليه:** [[-Append]] بيضيف صفوف للملف الموجود، فكل تشغيلة بتضيف الجرد كله تاني. من غيره [[Export-Csv]] بيكتب الملف من الأول، فالملف دايمًا = حالة الفولدر دلوقتي. [[-Append]] مكانه الصح لوج بيتجمع مع الوقت (سطر لكل تشغيلة فيه التاريخ)، مش «صورة» للحالة.

**غلطة حصلت أثناء التجربة:** أول نسخة كانت [[Get-ChildItem -File -Exclude inv.csv]] عشان الملف ميجردش نفسه، والنتيجة كانت **صفر** ملفات في 7.7 و 5.1. [[-Exclude]] من غير [[-Path]] فيه wildcard مبيشتغلش زي ما تتوقع: [[Get-ChildItem * -File -Exclude inv.csv]] رجّع ٣. الأوضح: [[Where-Object Name -ne 'inv.csv']] زي النسخة فوق.` },
          ],
          deep: {
            why: "تحفظ البيانات في شكل قابل للاستخدام: CSV لـ Excel، أو JSON لـ API أو ملفات config.",
            how: R`[[Export-Csv -Path out.csv -NoTypeInformation]] يحفظ مباشرة. [[-NoTypeInformation]] مهمة عشان تشيل السطر الأول الغريب اللي بيبقى اسم النوع في PowerShell.

[[ConvertTo-Json -Depth 5]] يحوّل لـ JSON. [[-Depth]] مهمة عشان الـ objects المتداخلة.

وخلي بالك في السطر التالت: [[Status]] نوعه enum، فبيتكتب في الـ JSON رقم ([["Status": 4]] يعني Running و 1 يعني Stopped) مش كلمة. في PowerShell 7 ضيف [[-EnumsAsStrings]] فيطلع [["Status": "Running"]]، وفي 5.1 مش موجودة.

[[Import-Csv]] لاستيراد CSV. [[ConvertFrom-Json]] لـ JSON. الاتنين بيتعاملوا بـ objects مش نص.`,
            when: "تصدير بيانات لـ Excel. حفظ نتايج تحليل. كتابة config جديد.",
            mistakes: "نسيان -NoTypeInformation فيطلع سطر أول غريب. ونسيان -Depth فـ JSON يكون مبتور."
          },
          teach: R`## الفكرة

٣ طرق تطلّع بيها الناتج: جدول **للعين** ([[Format-Table]])، أو ملف CSV **لـ Excel** ([[Export-Csv]])، أو نص JSON **لبرنامج تاني** ([[ConvertTo-Json]]). اتجرب في PowerShell 7.6، والفروق مع 5.1 في الآخر.

---

## ١. [[Get-Process | Select-Object Name, Id -First 5 | Format-Table -AutoSize]]

[[Format-Table]] بيرسم جدول، و [[-AutoSize]] بيخلي عرض كل عمود على قد أطول كلمة فيه.

~~~text الناتج
Name                   Id
----                   --
AcPowerNotification 11788
AggregatorHost       9132
amdfendrsr           3816
AMDRSServ           24804
AMDRSSrcExt         14972
~~~

---

## ٢. [[... | Export-Csv procs.csv -NoTypeInformation]]

بيكتب الـ objects في ملف CSV: أول سطر أسامي الأعمدة، وكل object سطر.

~~~text Get-Content procs.csv -TotalCount 4
"Name","Id","CPU"
"AcPowerNotification","11788","2.484375"
"AggregatorHost","9132",
"amdfendrsr","3816",
~~~

- كل قيمة بين علامات تنصيص، ومفصولة بفاصلة (CSV = Comma-Separated Values).
- [[CPU]] الفاضي بقى خانة فاضية بعد الفاصلة.
- [[-NoTypeInformation]]: في 5.1 من غيرها أول سطر بيبقى [[#TYPE Selected.System.Diagnostics.Process]] (جربتها). في 7 مش بيتكتب أصلًا، ولو كتبتها في 7.7 بيطلع [[WARNING: Parameter 'NoTypeInformation' is obsolete...]] والملف نفسه بيتكتب عادي (جربتها).

والعكس [[Import-Csv procs.csv]] بيرجّعهم objects، بس كل القيم بتبقى **نصوص**: [[(Import-Csv procs.csv)[0].Id.GetType().Name]] طلع [[String]].

---

## ٣. [[Get-Service | Select-Object Name, Status -First 3 | ConvertTo-Json]]

~~~text الناتج (PowerShell 7.6)
[
  {
    "Name": "AarSvc_11a339",
    "Status": 1
  },
  {
    "Name": "ADPSvc",
    "Status": 1
  },
  {
    "Name": "ALG",
    "Status": 1
  }
]
~~~

- [[[ ]]] array، وكل [[{ }]] object.
- [["Status": 1]] رقم مش كلمة! [[Status]] نوعه **enum**: لستة كلمات ثابتة كل واحدة ليها رقم ([[1]] = Stopped و [[4]] = Running). JSON بيكتب الرقم.

في PowerShell 7 ضيف [[-EnumsAsStrings]]:

~~~text الناتج
    "Status": "Stopped"
~~~

---

## الغلطة الكبيرة: [[Format-Table]] قبل التصدير

جربت [[... | Format-Table | Export-Csv bad.csv]]:

~~~text Get-Content bad.csv -TotalCount 2
"ClassId2e4f51ef21dd47e99d3c952918aff9cd","pageHeaderEntry","pageFooterEntry","autosizeInfo","shapeInfo","groupingEntry"
"033ecb2bc07a4d43b5ef94ed5a35d280",,,,"Microsoft.PowerShell.Commands.Internal.Format.TableHeaderInfo",
~~~

[[Format-Table]] مش بيطلّع بيانات، بيطلّع **تعليمات رسم** للشاشة. فـ Export-Csv كتب التعليمات دي. القاعدة: [[Format-*]] آخر حاجة في السطر، ومفيش بعدها غير الشاشة.

---

## ٤. CSV من غير ملف: [[ConvertFrom-Csv]] و [[ConvertTo-Csv]]، و HTML بـ [[ConvertTo-Html]]

[[Import-Csv]] و [[Export-Csv]] بيقروا ويكتبوا **ملف**. أخواتهم [[ConvertFrom-Csv]] و [[ConvertTo-Csv]] بيشتغلوا على **نص** في الذاكرة: نص جاي من برنامج تاني، أو هتبعته في رسالة.

~~~powershell
$rows = @'
name,size
a.txt,120
b.txt,80
'@ | ConvertFrom-Csv
$rows | ForEach-Object { "$($_.name) $($_.size.GetType().Name)" }
($rows | Sort-Object { [int]$_.size } | Select-Object -First 1).name
$rows | ConvertTo-Csv
$rows | ConvertTo-Csv -NoTypeInformation -Delimiter ';' | Select-Object -Skip 1
$html = $rows | ConvertTo-Html -Title 'Files' -PreContent '<h1>Files</h1>' -Property name, size
$html.GetType().Name
($html | Select-String '<tr>|<th>|<td>' | Select-Object -First 3).Line.Trim()
$rows | ConvertTo-Html -Fragment | Select-Object -First 4
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
a.txt String
b.txt String
b.txt
"name","size"
"a.txt","120"
"b.txt","80"
WARNING: Parameter 'NoTypeInformation' is obsolete. This parameter is obsolete and has no effect. The default behavior is to not include type information. Use -IncludeTypeInformation to include type information.
"a.txt";"120"
"b.txt";"80"
Object[]
<tr><th>name</th><th>size</th></tr>
<tr><td>a.txt</td><td>120</td></tr>
<tr><td>b.txt</td><td>80</td></tr>
<table>
<colgroup><col/><col/></colgroup>
<tr><th>name</th><th>size</th></tr>
<tr><td>a.txt</td><td>120</td></tr>
~~~

في Windows PowerShell 5.1 فرقين: [[ConvertTo-Csv]] من غير parameters بيطلّع سطر زيادة في الأول [[#TYPE System.Management.Automation.PSCustomObject]]، ومفيش التحذير (هناك [[-NoTypeInformation]] لسه لازم عشان يشيل السطر ده).

| اللي اتشاف | معناه |
|---|---|
| [[size]] نوعه [[String]] | CSV كله نص. عشان كده الترتيب كان بـ [[{ [int]$_.size }]]: من غيره [["120"]] قبل [["80"]] (ترتيب حروف) |
| [[-Delimiter ';']] | فاصل غير الـ comma |
| [[Select-Object -Skip 1]] | يشيل سطر العناوين لو هتلزق الصفوف في ملف موجود |
| [[ConvertTo-Html]] | صفحة HTML كاملة (لستة سطور [[Object[]]]) فيها جدول. [[-Title]] و [[-PreContent]] و [[-Property]] بيتحكموا فيها |
| [[ConvertTo-Html -Fragment]] | الجدول بس من غير [[<html>]]، عشان تحطه جوه صفحة أو إيميل |

تقرير HTML في سطر: [[Get-Service | Select-Object Name, Status | ConvertTo-Html | Set-Content report.html]]، وافتحه بـ [[Invoke-Item report.html]].

---

## ٥. parameters الـ CSV: الكتابة والقراية بالتفصيل

~~~powershell
$rows = @([pscustomobject]@{ Name = 'api'; Port = 3000 }, [pscustomobject]@{ Name = 'web'; Port = 8080 })
$rows | Export-Csv -Path s.csv
Get-Content s.csv
$rows | Export-Csv -Path t.csv -IncludeTypeInformation
(Get-Content t.csv)[0]
$rows | Export-Csv -Path q.csv -UseQuotes AsNeeded
Get-Content q.csv
$rows | Export-Csv -Path f.csv -QuoteFields Name
Get-Content f.csv
try { [pscustomobject]@{ Name = 'db' } | Export-Csv -Path s.csv -Append -ErrorAction Stop } catch { $_.Exception.Message }
[pscustomobject]@{ Name = 'db' } | Export-Csv -Path s.csv -Append -Force
Get-Content s.csv
(Get-Culture).TextInfo.ListSeparator
$rows | Export-Csv -Path u.csv -UseCulture
(Import-Csv -Path u.csv -UseCulture)[0].Name
'api;3000', 'web;8080' | Set-Content semi.csv
(Import-Csv -Path semi.csv -Delimiter ';' -Header Name, Port)[1].Port
'Name,City', 'Ali,القاهرة' | Set-Content ar.csv -Encoding utf8
(Import-Csv -Path ar.csv -Encoding utf8).City
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
"Name","Port"
"api","3000"
"web","8080"
#TYPE System.Management.Automation.PSCustomObject
Name,Port
api,3000
web,8080
"Name",Port
"api",3000
"web",8080
Cannot append CSV content to the following file: s.csv. The appended object does not have a property that corresponds to the following column: Port. To continue with mismatched properties, add the -Force parameter, and then retry the command.
"Name","Port"
"api","3000"
"web","8080"
"db",
,
api
8080
القاهرة
~~~

في Windows PowerShell 5.1 فرقين مهمين: أول سطر في أي ملف بيطلع [[#TYPE System.Management.Automation.PSCustomObject]] من غير ما تطلبه، و [[-IncludeTypeInformation]] و [[-UseQuotes]] و [[-QuoteFields]] مش موجودين. عشان كده هتلاقي سكربتات قديمة كتير فيها [[-NoTypeInformation]]: في 5.1 بيشيل السطر ده، وفي 7.7 بقى ملوش لازمة وبيطلع [[WARNING: Parameter 'NoTypeInformation' is obsolete.]]

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Export-Csv -Path s.csv]] | الملف اللي هيتكتب. كل خاصية عمود، وكل object سطر | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Export-Csv -IncludeTypeInformation]] | بيزوّد سطر [[#TYPE]] فوق باسم نوع الـ object. PowerShell 7 بس (في 5.1 ده الافتراضي) | نادر: برنامج قديم بيقرا الملف ومستني السطر ده |
| [[Export-Csv -UseQuotes AsNeeded]] | علامات التنصيص بس لما القيمة محتاجاها (فيها فاصلة أو تنصيص أو سطر جديد). القيم: [[Always]] (الافتراضي) و [[AsNeeded]] و [[Never]]. PowerShell 7 بس | ملف هيتقري ببرنامج بيعتبر [["3000"]] نص مش رقم |
| [[Export-Csv -QuoteFields Name]] | التنصيص للأعمدة دي بس | عمود واحد ممكن يبقى فيه فواصل (أسماء، عناوين) والباقي أرقام |
| [[Export-Csv -Append]] | بيزوّد سطور في آخر ملف موجود بدل ما يمسحه. لو الـ object ناقصه عمود موجود في الملف بيرفض بالرسالة اللي فوق | تقرير يومي بيتجمّع في ملف واحد |
| [[Export-Csv -Force]] | مع [[-Append]]: يكتب حتى لو الأعمدة مش متطابقة، والعمود الناقص بيتساب فاضي ([["db",]]). ومن غير [[-Append]] بيكتب فوق ملف read-only | لما الـ objects عندها أعمدة مختلفة شوية وانت موافق على الخانات الفاضية |
| [[Export-Csv -UseCulture]] | بيستخدم فاصل اللستة بتاع إعدادات ويندوز بدل الفاصلة. الجهاز ده عليه [[,]] فمتغيّرش حاجة، لكن أجهزة كتير (ألماني، فرنسي) عليها [[;]] | ملف هيتفتح في Excel على جهاز إعداداته فاصلها [[;]]: من غير الـ parameter ده Excel هيحط كل السطر في خانة واحدة |
| [[Export-Csv -Encoding utf8]] | الـ encoding بتاع الملف. 7 بيكتب UTF-8 من غير BOM افتراضيًا، و 5.1 بيكتب ASCII: جربت [[القاهرة]] من غير [[-Encoding]] في 5.1 فاتكتبت [["???????"]] | أي بيانات فيها عربي في 5.1: [[-Encoding utf8]] دايمًا. وفي 7 فيه كمان [[utf8BOM]] لو البرنامج اللي هيفتح الملف محتاج BOM |
| [[Import-Csv -Path ar.csv]] | الملف اللي هيتقري. السطر الأول بيبقى أسماء الخصائص | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Import-Csv -Delimiter ';']] | الفاصل بين الخانات لو مش فاصلة | ملفات من برامج أو أجهزة أوروبية فاصلها [[;]] |
| [[Import-Csv -Header Name, Port]] | أسماء الأعمدة لو الملف مفيهوش سطر عناوين. من غيره أول سطر بيتاكل كعناوين | ملفات لوج أو تصدير من غير عناوين |
| [[Import-Csv -UseCulture]] | بيقرا بفاصل إعدادات ويندوز. نفس الملف اللي اتكتب بـ [[-UseCulture]] اتقري صح ([[api]]) | تقرا ملف اتحفظ من Excel على نفس الجهاز |
| [[Import-Csv -Encoding utf8]] | بيقول للقراية الملف بأنهي encoding، فالعربي ([[القاهرة]]) طلع صح. جربت كمان ملف UTF-8 من غير BOM من غير [[-Encoding]]: اتقري صح في 7.7 و 5.1 | ملفات بـ encoding غير UTF-8، زي [[unicode]] أو encoding قديم. اكتبه صريح في السكربتات عشان متعتمدش على التخمين |

---

## الخلاصة

| عايز | آخر السطر |
|---|---|
| تشوف | [[| Format-Table -AutoSize]] |
| Excel | [[| Export-Csv f.csv -NoTypeInformation]] |
| JSON | [[| ConvertTo-Json]] |
| ترجّع CSV | [[Import-Csv f.csv]] |
| ترجّع JSON | [[Get-Content f.json -Raw | ConvertFrom-Json]] |

| | 5.1 | 7 |
|---|---|---|
| سطر [[#TYPE]] في CSV | بيتكتب من غير [[-NoTypeInformation]] | مش بيتكتب |
| [[-EnumsAsStrings]] | مش موجود | موجود |
| مسافات JSON | [["Status":  1]] (مسافتين) | [["Status": 1]] |`,
          lines: [
            R`[[Select-Object Name, Id -First 5]] بياخد خانتين من أول ٥ عمليات، و [[Format-Table -AutoSize]] بيظبط عرض كل عمود على أطول قيمة فيه. Format-Table للشاشة بس: ناتجه objects تنسيق مش بيانات، فلو بعته لـ [[Export-Csv]] أو [[ConvertTo-Json]] هتطلع زبالة. خليه دايمًا آخر حاجة في السطر.`,
            R`[[Export-Csv procs.csv]] بيكتب كل object كصف وكل خاصية كعمود، وأول سطر أسامي الأعمدة، فتفتحه في Excel على طول. في 5.1 من غير [[-NoTypeInformation]] أول سطر بيبقى [[#TYPE Selected.System.Diagnostics.Process]]؛ في PowerShell 7 السطر ده مش بيتكتب أصلًا، والـ parameter فاضل عشان السكربتات القديمة. حط [[Select-Object]] قبله، وإلا هيكتب عشرات الأعمدة.`,
            R`[[ConvertTo-Json]] بيحوّل الـ objects لنص JSON: array فيها object لكل خدمة بالخانتين Name و Status. خلي بالك إن [[Status]] بيطلع رقم (1 يعني Stopped و 4 يعني Running) مش كلمة، لأنه enum؛ في PowerShell 7 ضيف [[-EnumsAsStrings]] لو عايز الكلمة. ولو الـ objects متداخلة أكتر من مستويين زوّد [[-Depth]].`,
          ],
          sol: R`الحل في الـ solCode. جربته فطلع ملف أوله [["Name","Length"]] وبعدين سطر لكل ملف زي [["b.txt","5"]]. [[ii files.csv]] بيفتحه في Excel لو متسطب.

أشهر غلطة إنك تعمل [[Format-Table]] قبل [[Export-Csv]]: جربتها فطلع ملف فيه أعمدة غريبة زي [[ClassId2e4f51ef21dd47e99d3c952918aff9cd]] بدل الاسم والحجم، لأن Format-Table بيطلع أوامر عرض مش بيانات. ولو أسامي الملفات عربي وطلعت رموز غريبة في Excel استخدم [[-Encoding utf8BOM]] في PowerShell 7 (أو [[-Encoding UTF8]] في 5.1)، ولو كل البيانات اتحطت في عمود واحد جرب [[-UseCulture]] عشان يستخدم الفاصل بتاع إعدادات ويندوز.`,
          solCode: R`Get-ChildItem -File |
    Select-Object Name, Length |
    Export-Csv files.csv -NoTypeInformation -Encoding utf8BOM
Get-Content files.csv
ii files.csv`
        }
      ]
    }
]);
