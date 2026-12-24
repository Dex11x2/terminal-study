// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "ضغط وهاش",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`zip للـ release ومعاه بصمته`, what: R`سكربت [[release.ps1]] بيضغط [[dist\*]] لملف [[app-1.0.zip]] ([[-Force]] لو موجود)، ويكتب جنبه [[app-1.0.zip.sha256]] فيه الهاش واسم الملف. من درسين Compress-Archive و Get-FileHash.`, done: R`الـ zip لما يتفك فيه الملفات على طول من غير فولدر [[dist]]، والهاش اللي في الملف هو نفس [[(Get-FileHash app-1.0.zip).Hash]]، وتشغيله مرتين ورا بعض من غير ما تغيّر dist بيطلع نفس الهاش.`, sol: R`**هتشوف إيه:** [[app-1.0.zip]] وجنبه [[app-1.0.zip.sha256]] فيه سطر واحد بشكل [[sha256sum]]، وتشغيله تاني من غير تغيير بيطلّع نفس الهاش.

~~~powershell release.ps1
# release.ps1: يضغط dist ويكتب بصمته جنبه
param([string]$Version = '1.0')
$zip = "app-$Version.zip"
Compress-Archive -Path dist\* -DestinationPath $zip -Force
$hash = (Get-FileHash $zip).Hash.ToLower()
"$hash  $zip" | Set-Content "$zip.sha256"
"اتعمل $zip ($((Get-Item $zip).Length) byte)"
Get-Content "$zip.sha256"
~~~

~~~text الناتج (7.7)
> .\release.ps1
اتعمل app-1.0.zip (245 byte)
f81620f0925fc42bf95b21de511919d883ec4966eac8acd9bb09840bbe44dfe3  app-1.0.zip
> .\release.ps1        (بعد ثانيتين، من غير ما dist يتغيّر)
اتعمل app-1.0.zip (245 byte)
f81620f0925fc42bf95b21de511919d883ec4966eac8acd9bb09840bbe44dfe3  app-1.0.zip
> Expand-Archive app-1.0.zip rel -Force; Get-ChildItem rel -Recurse -File | ForEach-Object Name
index.html
site.css
~~~

وفي 5.1 الـ zip طلع 243 byte والهاش [[43c699d7...]]: مختلف عن 7.7 (الأسامي جوّاه بـ [[\]] زي التمرين الأول)، بس ثابت بين تشغيلتين برضه. و [[(Get-FileHash app-1.0.zip).Hash -eq (الجزء الأول من .sha256)]] رجّع True في الاتنين.

**اللي التشغيل كشفه:** لما غيّرت تاريخ تعديل [[index.html]] بس ([[(Get-Item dist\index.html).LastWriteTime = ...]]) من غير ما الكلام يتغيّر، الهاش اتغيّر. الـ zip بيحفظ تاريخ كل ملف جوّاه، فأي [[git checkout]] أو build جديد بيطلّع zip بهاش جديد حتى لو مفيش حرف اتغيّر. عشان كده الهاش بيتكتب جنب **الملف ده بالذات** مش بيتقارن بين builds.

**كل حتة مهمة:**
- **[[-Force]]:** من غيره التشغيلة التانية كانت هتقع بـ [[ArchiveFileExists]] (التمرين التاني).
- **[[.ToLower()]] ومسافتين:** نفس شكل [[sha256sum]]، فاللي هينزّل على لينكس يتأكد بـ [[sha256sum -c app-1.0.zip.sha256]].
- **[[dist\*]] بالنجمة:** الملفات بتتفك على طول من غير فولدر [[dist]].` },
        { lvl: 'صغير', t: R`اتأكد من التحميل`, what: R`فانكشن [[Test-Download]] بتاخد مسار ملف والهاش المكتوب في صفحة التحميل، وترجّع True أو False، وتطبع الهاشين تحت بعض لو مختلفين عشان تشوف الفرق بعينك. من درس Get-FileHash.`, done: R`على ملف وهاشه الصح بترجع True حتى لو الهاش مكتوب سمول أو فيه مسافات في الأول والآخر ([[.Trim()]])، وعلى هاش غلط بحرف واحد بترجع False وتطبع الاتنين.`, sol: R`**هتشوف إيه:** [[True]] على الهاش الصح حتى لو مكتوب سمول وحواليه مسافات، و [[False]] مع الهاشين تحت بعض لو مختلفين.

~~~powershell
function Test-Download {
    param([Parameter(Mandatory)][string]$Path, [Parameter(Mandatory)][string]$Expected)
    $actual = (Get-FileHash $Path -Algorithm SHA256).Hash
    $exp = $Expected.Trim().ToUpper()
    if ($actual -eq $exp) { return $true }
    Write-Host "expected: $exp"
    Write-Host "actual:   $actual"
    $false
}
~~~

~~~text الناتج (7.7؛ الهاش الصح متلزق من صفحة التحميل سمول وحواليه مسافات، والغلط آخر حرف فيه متغيّر)
> Test-Download app-1.0.zip '  82e19be3984850c87acbef38a9b2f5806aa8b1f7da41efdf848352ef56c455e9 '
True
> Test-Download app-1.0.zip '82E19BE3984850C87ACBEF38A9B2F5806AA8B1F7DA41EFDF848352EF56C455EA'
expected: 82E19BE3984850C87ACBEF38A9B2F5806AA8B1F7DA41EFDF848352EF56C455EA
actual:   82E19BE3984850C87ACBEF38A9B2F5806AA8B1F7DA41EFDF848352EF56C455E9
False
~~~

نفس السلوك في 5.1 (بهاش zip تاني لأن الـ zip نفسه مختلف).

**كل حتة مهمة:**
- **[[.Trim()]]:** النسخ من صفحة ويب بيجيب مسافة أو سطر جديد معاه كتير. من غيرها المقارنة كانت هتفشل على ملف سليم.
- **[[.ToUpper()]]:** مش لازم للمقارنة ([[-eq]] مش بيفرّق)، بس بيخلي الهاشين المطبوعين بنفس الشكل فتقارن بعينك بسهولة.
- **[[Write-Host]] للطباعة و [[$false]] للنتيجة:** لو الطباعة كانت نص عادي، الفانكشن هترجّع ٣ حاجات (سطرين و False)، و [[if (Test-Download ...)]] هيبقى True دايمًا لأن لستة فيها نص = True. [[Write-Host]] بيروح للشاشة بس، فالناتج الوحيد [[$false]].
- **[[-Algorithm SHA256]] صريح:** هو الافتراضي، بس كتابته بتوضّح إنك بتقارن بهاش SHA256 مش MD5 (لو الموقع كاتب MD5 غيّره لـ [[-Algorithm MD5]]).` },
        { lvl: 'متوسط', t: R`صياد المكرر`, what: R`سكربت [[find-dupes.ps1 -Path ...]] بيلاقي الملفات المكررة بالمحتوى (الحجم الأول وبعدين الهاش)، ويطلّع [[dupes.csv]] بـ [[Export-Csv]] فيه الهاش والحجم والمسارات والمساحة الضايعة، ويطبع المجموع بالميجا في الآخر. من درس Get-FileHash ودروس Group-Object و Export-Csv.`, done: R`على فولدر تجارب فيه ملفين متكررين بـ ٣ نسخ: الـ CSV فيه سطرين، والمساحة الضايعة صح بالحساب، والسكربت مبيمسحش أي حاجة، وتشغيله مرتين بيطلع نفس الملف.`, sol: R`**هتشوف إيه:** سطر واحد بالمجموع، و [[dupes.csv]] فيه سطر لكل مجموعة مكررة مترتب بالمساحة الضايعة، ومفيش ولا ملف اتمسح.

~~~powershell find-dupes.ps1
# find-dupes.ps1: يلاقي الملفات المكررة بالمحتوى ويكتبهم في CSV. مبيمسحش حاجة.
param([Parameter(Mandatory)][string]$Path, [string]$Out = 'dupes.csv')
$files = Get-ChildItem $Path -Recurse -File
$sameSize = $files | Group-Object Length | Where-Object Count -gt 1 | ForEach-Object { $_.Group }
$rows = $sameSize | Get-FileHash | Group-Object Hash | Where-Object Count -gt 1 | ForEach-Object {
    $size = (Get-Item -LiteralPath $_.Group[0].Path).Length
    [pscustomobject]@{
        Hash   = $_.Name.Substring(0, 12)
        Size   = $size
        Copies = $_.Count
        Wasted = $size * ($_.Count - 1)
        Paths  = ($_.Group.Path | ForEach-Object { Resolve-Path -Relative -LiteralPath $_ }) -join ' | '
    }
}
$rows | Sort-Object Wasted -Descending | Export-Csv $Out -NoTypeInformation -Encoding utf8
'{0} مجموعة، {1} ملف اتفحص بالهاش من {2}. المساحة الضايعة: {3:N2} MB' -f @($rows).Count, @($sameSize).Count, @($files).Count, (($rows | Measure-Object Wasted -Sum).Sum / 1MB)
~~~

~~~text الناتج: .\find-dupes.ps1 -Path dup (فيديو 1,000,000 byte بـ ٣ نسخ، وصورة 300,000 byte بـ ٣ نسخ، و readme.txt)
2 مجموعة، 6 ملف اتفحص بالهاش من 7. المساحة الضايعة: 2.48 MB
~~~

~~~text الناتج: Import-Csv dupes.csv | Format-Table
Hash         Size    Copies Wasted  Paths
----         ----    ------ ------  -----
5ADA1A007D03 1000000 3      2000000 .\dup\clip.mp4 | .\dup\a\video.mp4 | .\dup\b\video-copy.mp4
840EBA15762D 300000  3      600000  .\dup\photo-2.jpg | .\dup\a\photo.jpg | .\dup\b\photo.jpg
~~~

**الحساب:** 2,000,000 + 600,000 = 2,600,000 byte ÷ 1,048,576 = 2.48 MB. وتشغيلة تانية طلّعت CSV بنفس الهاش بالظبط، و [[Get-ChildItem dup -Recurse -File]] لسه ٧ ملفات. نفس النتايج في 5.1.

**في 7.7 بيطلع سطر أصفر قبل الناتج:** [[WARNING: Parameter 'NoTypeInformation' is obsolete...]]. ده مش error: في 7 الـ CSV من غير سطر [[#TYPE]] أصلًا، بس في 5.1 من غير [[-NoTypeInformation]] أول سطر في الملف هيبقى [[#TYPE System.Management.Automation.PSCustomObject]]. فسيبه لو السكربت لازم يشتغل في الاتنين.

**كل حتة مهمة:**
- **الحجم الأول:** 6 ملفات بس اتحسبلهم هاش من 7 ([[readme.txt]] حجمه لوحده فاتشال من غير ما يتقرا). على فولدر حقيقي الفرق ده دقايق.
- **[[-LiteralPath]]:** أسامي الصور ممكن يبقى فيها [[[1]]] (زي [[IMG [1].jpg]])، و [[-Path]] بيفتكر الأقواس wildcard فبيقول مش لاقيه.
- **[[Resolve-Path -Relative]]:** المسارات في الـ CSV قصيرة ومن غير اسم اليوزر، فتبعتها لحد من غير ما تكشف فولدراتك.
- **[[Sort-Object Wasted -Descending]]:** أكبر مكسب أول سطر؛ ابدأ بيه.` },
        { lvl: 'متوسط', t: R`بصمة الفولدر (manifest)`, what: R`[[manifest.ps1 -Path .\docs]] بيحفظ لكل ملف المسار النسبي والحجم والهاش في [[manifest.json]] بـ [[ConvertTo-Json]]. ولو اتشغّل بـ [[-Check]] بيقرا الـ manifest القديم بـ [[ConvertFrom-Json]] ويطبع ٣ لستات: اتغيّر، وجديد، واتمسح. من درس Get-FileHash ودروس ConvertFrom-Json و Where-Object.`, done: R`بعد ما تعدّل ملف وتزوّد ملف وتمسح ملف، [[-Check]] بيطلّع كل واحد في اللستة بتاعته بالظبط، ولو مفيش تغيير بيطبع «مفيش فرق» ويخرج بـ 0، ولو فيه بيخرج بـ 1.`, sol: R`**هتشوف إيه:** [[manifest.json]] فيه لكل ملف المسار والحجم والهاش، و [[-Check]] بيقول «مفيش فرق» ويخرج بـ 0، أو ٣ لستات ويخرج بـ 1.

~~~powershell manifest.ps1
# manifest.ps1: بصمة فولدر، و -Check يقارن بيها
param([Parameter(Mandatory)][string]$Path, [string]$Manifest = 'manifest.json', [switch]$Check)
$root = (Resolve-Path $Path).Path
function Get-State {
    Get-ChildItem $root -Recurse -File | ForEach-Object {
        [pscustomobject]@{ Path = $_.FullName.Substring($root.Length + 1); Size = $_.Length; Hash = (Get-FileHash $_.FullName).Hash }
    }
}
if (-not $Check) {
    $s = @(Get-State)
    ConvertTo-Json -InputObject $s | Set-Content $Manifest -Encoding utf8
    "اتحفظ $($s.Count) ملف في $Manifest"
    exit 0
}
$old = @{}; Get-Content $Manifest -Raw | ConvertFrom-Json | ForEach-Object { $_ } | ForEach-Object { $old[$_.Path] = $_ }
$new = @{}; Get-State | ForEach-Object { $new[$_.Path] = $_ }
$changed = @($new.Keys | Where-Object { $old.ContainsKey($_) -and $old[$_].Hash -ne $new[$_].Hash } | Sort-Object)
$added   = @($new.Keys | Where-Object { -not $old.ContainsKey($_) } | Sort-Object)
$removed = @($old.Keys | Where-Object { -not $new.ContainsKey($_) } | Sort-Object)
if (-not ($changed + $added + $removed)) { 'مفيش فرق'; exit 0 }
'اتغيّر:  ' + ($changed -join ', ')
'جديد:    ' + ($added -join ', ')
'اتمسح:   ' + ($removed -join ', ')
exit 1
~~~

~~~text الناتج (7.7 و 5.1؛ docs فيه index.md و guide\setup.md و guide\faq.md)
> .\manifest.ps1 -Path docs
اتحفظ 3 ملف في manifest.json
> .\manifest.ps1 -Path docs -Check; $LASTEXITCODE
مفيش فرق
0
> (عدّلت setup.md، وزوّدت deploy.md، ومسحت faq.md)
> .\manifest.ps1 -Path docs -Check; $LASTEXITCODE
اتغيّر:  guide\setup.md
جديد:    guide\deploy.md
اتمسح:   guide\faq.md
1
~~~

~~~text أول manifest.json (7.7)
[
  {
    "Path": "index.md",
    "Size": 8,
    "Hash": "9912A118861FA1C796644DF92E64799372CB5A14CC8293F509B968B3B1058BB2"
  },
~~~

**كل حتة مهمة:**
- **[[ConvertTo-Json -InputObject $s]] مع [[@(...)]]:** لو الفولدر فيه ملف واحد بس، [[$s | ConvertTo-Json]] بيكتب object مش لستة (من غير [[[ ]]]). [[-InputObject]] بلستة بيكتب [[[ ]]] دايمًا. اتجرّب على فولدر فيه ملف واحد: اتحفظ وبعدين [[-Check]] قال «مفيش فرق» في الاتنين.
- **[[ConvertFrom-Json | ForEach-Object { $_ }]]:** في 5.1 [[ConvertFrom-Json]] بيطلّع اللستة كلها كـ object واحد في الـ pipeline، فـ [[$_.Path]] كان هيبقى لستة أسامي. السطر ده بيفردها عنصر عنصر (نفس الفخ اللي ظهر في الوحدة ٩).
- **hashtable بالمسار:** [[$old.ContainsKey()]] بيقول فورًا الملف ده كان موجود ولا لأ، بدل ما تدوّر في لستة لكل ملف.
- **المسار النسبي:** الـ manifest يفضل صالح لو نقلت الفولدر أو فحصته على جهاز تاني.
- **[[exit 1]] لو فيه فرق:** سكربت تاني (أو CI) يقدر يسأل [[$LASTEXITCODE]] من غير ما يقرا الكلام.` },
        { lvl: 'كبير', t: R`باك أب بيتأكد من نفسه`, what: R`[[backup.ps1 -Source ... -Dest ...]] بيعمل zip باسم فيه التاريخ والساعة ([[Get-Date -Format yyyy-MM-dd_HHmmss]])، ويحسب manifest للأصل، وبعدين يفك الـ zip في فولدر مؤقت ويحسب الهاش لكل ملف ويقارن بالـ manifest، ولو فيه فرق يمسح الـ zip البايظ ويخرج بـ 1. وبيسيب آخر ٥ باك أب بس ويمسح الأقدم، وبيكتب كل خطوة في [[backup.log]]، وبيقف برسالة لو [[-Source]] مش موجود. من دروس الوحدة ودروس Test-Path و Remove-Item.`, done: R`شغّلته ٧ مرات: فيه ٥ ملفات zip بس والأحدث هما اللي فاضلين، وكل سطر في اللوج فيه الوقت والخطوة. ومسار [[-Source]] غلط بيخرج بكود غير صفر من غير ما يعمل zip فاضي. والفولدر المؤقت بيتمسح في الآخر في كل الحالات.`, sol: R`**هتشوف إيه:** كل تشغيلة بتعمل zip بالتاريخ وتتأكد منه بالفك والهاش، وبعد ٧ تشغيلات فيه ٥ بس (الأحدث)، ولوج فيه كل خطوة، و [[-Source]] غلط بيخرج بـ 2 من غير ما يعمل أي حاجة.

~~~powershell backup.ps1
# backup.ps1: zip بالتاريخ، يتأكد منه بالفك والهاش، ويسيب آخر 5
param([Parameter(Mandatory)][string]$Source, [Parameter(Mandatory)][string]$Dest, [int]$Keep = 5)
$log = Join-Path $Dest 'backup.log'
function Write-Log($m) { if (Test-Path $Dest) { Add-Content $log "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" }; $m }
if (-not (Test-Path $Source -PathType Container)) { Write-Error "الفولدر '$Source' مش موجود. مفيش باك أب اتعمل."; exit 2 }
New-Item -ItemType Directory $Dest -Force | Out-Null
$src = (Resolve-Path $Source).Path
$zip = Join-Path $Dest ("backup_{0}.zip" -f (Get-Date -Format 'yyyy-MM-dd_HHmmss_fff'))
$tmp = Join-Path ([IO.Path]::GetTempPath()) ("bk-" + [guid]::NewGuid())
try {
    $manifest = @{}
    Get-ChildItem $src -Recurse -File | ForEach-Object { $manifest[$_.FullName.Substring($src.Length + 1)] = (Get-FileHash $_.FullName).Hash }
    Write-Log "manifest: $($manifest.Count) ملف"
    Compress-Archive -Path "$src\*" -DestinationPath $zip
    Write-Log "zip: $(Split-Path -Leaf $zip) ($((Get-Item $zip).Length) byte)"
    Expand-Archive $zip $tmp
    $bad = @($manifest.Keys | Where-Object {
        $f = Join-Path $tmp $_
        -not (Test-Path -LiteralPath $f) -or (Get-FileHash -LiteralPath $f).Hash -ne $manifest[$_]
    })
    $extra = (Get-ChildItem $tmp -Recurse -File).Count - $manifest.Count
    if ($bad.Count -or $extra) {
        Remove-Item $zip
        Write-Log "FAIL: $($bad.Count) ملف مختلف، $extra زيادة. الـ zip اتمسح."
        exit 1
    }
    Write-Log "verify: OK ($($manifest.Count) ملف)"
    $old = Get-ChildItem $Dest -Filter 'backup_*.zip' | Sort-Object Name -Descending | Select-Object -Skip $Keep
    foreach ($o in $old) { Remove-Item $o.FullName; Write-Log "اتمسح القديم: $($o.Name)" }
} finally {
    Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
}
~~~

~~~text الناتج: ٧ مرات ورا بعض (آخر سطر من كل تشغيلة)، 7.7
verify: OK (4 ملف)
verify: OK (4 ملف)
verify: OK (4 ملف)
verify: OK (4 ملف)
verify: OK (4 ملف)
اتمسح القديم: backup_2026-12-23_114601_634.zip
اتمسح القديم: backup_2026-12-23_114601_873.zip
~~~

~~~text الناتج: Get-ChildItem bk -Filter *.zip | ForEach-Object Name، وأول ٤ سطور في اللوج
backup_2026-12-23_114602_071.zip
backup_2026-12-23_114602_258.zip
backup_2026-12-23_114602_430.zip
backup_2026-12-23_114602_598.zip
backup_2026-12-23_114602_785.zip
2026-12-23 11:46:01 manifest: 4 ملف
2026-12-23 11:46:01 zip: backup_2026-12-23_114601_634.zip (471 byte)
2026-12-23 11:46:01 verify: OK (4 ملف)
2026-12-23 11:46:01 manifest: 4 ملف
~~~

~~~text الناتج: مسار غلط
> .\backup.ps1 -Source nosuch -Dest bk2; $LASTEXITCODE; Test-Path bk2
Write-Error: الفولدر 'nosuch' مش موجود. مفيش باك أب اتعمل.
2
False
~~~

اللوج فيه 23 سطر (٣ لكل تشغيلة + ٢ مسح)، ومفيش ولا فولدر [[bk-*]] فاضل في [[$env:TEMP]]. نفس النتايج في 5.1، بس الـ error هناك بيبدأ بمسار السكربت ([[...\backup.ps1 : الفولدر 'nosuch' ...]]) وبعده سطرين [[CategoryInfo]].

**كل حتة مهمة:**
- **الاسم بالملي ثانية ([[_fff]]):** التشغيلات السبعة حصلوا في ثانيتين؛ بالثواني بس كانوا هيكتبوا فوق بعض. والشكل [[yyyy-MM-dd_HHmmss]] بيترتّب صح كنص، فـ [[Sort-Object Name]] = ترتيب بالوقت.
- **الـ manifest قبل الضغط:** بنقارن الفك بالأصل نفسه، مش بالـ zip بنفسه. لو الـ zip اتكتب بايظ (ديسك مليان مثلًا) الفك هيطلّع ملفات ناقصة أو مختلفة.
- **[[$extra]]:** بيمسك العكس: ملف في الـ zip مش في الأصل.
- **[[try]]/[[finally]]:** الفولدر المؤقت بيتمسح سواء نجح أو فشل أو حتى [[exit 1]] من جوه الـ try.
- **[[Test-Path $Source -PathType Container]] أول حاجة:** قبل ما يعمل [[Dest]] أو zip، فالمسار الغلط مبيسيبش zip فاضي ولا فولدر جديد ([[Test-Path bk2]] = False).
- **[[Select-Object -Skip $Keep]]:** بعد الترتيب من الأحدث، أي حاجة بعد أول ٥ تتمسح.

**الفخ:** [[Compress-Archive -Path $src]] من غير [[\*]] كان هيحط اسم الفولدر جوه الـ zip، والمسارات في الـ manifest مش هتطابق الفك (كل [[$bad]] هيبقى مليان) والباك أب كله يتمسح.` },
        { lvl: 'فكرة', t: R`نقل ملفات بثقة`, what: R`صمّم انت أداة لمشكلة نقل حقيقية عندك: صور الموبايل للهارد، أو ملفات مشروع لسيرفر، أو باك أب لفلاشة. لازم تتأكد إن كل ملف وصل زي ما هو، وتعرف إيه اللي اتنقل قبل كده عشان متنقلوش تاني.`, done: R`نقلت بيها فولدر حقيقي، وعندك تقرير فيه عدد الملفات اللي اتنقلت واللي اتخطت لأنها موجودة بنفس الهاش، وأي ملف وصل بايظ اتعلّم عليه.`, ext: R`زوّد استكمال لو النقل وقف في النص، وضغط للملفات النصية بس، وخلّيها تشتغل لوحدها لما الفلاشة تتوصل.`, sol: R`**هتشوف إيه (في الحل ده):** أداة بتنقل فولدر صور لفلاشة، وتتأكد من كل ملف بالهاش بعد النسخ، وفي التشغيلة الجاية تتخطى اللي وصل قبل كده، وتكتب تقرير CSV.

**التصميم اللي اخترته وليه:**
- **الهاش هو الحَكَم مش الاسم ولا التاريخ:** ملف بنفس الاسم في الوجهة ممكن يكون نسخة ناقصة من محاولة قبل كده اتقطعت. لو الهاش مختلف بيتنسخ تاني.
- **التأكد بعد النسخ:** [[Copy-Item]] ممكن يعدّي من غير error وتكون الفلاشة بايظة. بنحسب هاش الملف **في الوجهة** ونقارن.
- **مبيمسحش من المصدر:** «نقل» هنا = نسخ + تأكيد. المسح خطوة انت تعملها بإيدك بعد ما تشوف التقرير كله copied أو skipped.
- **التقرير CSV:** تفتحه في Excel وتفلتر على [[CORRUPT]].

~~~powershell copy-verified.ps1
# copy-verified.ps1: ينقل ملفات ويتأكد منها بالهاش، ويتخطى اللي وصل قبل كده
param([Parameter(Mandatory)][string]$From, [Parameter(Mandatory)][string]$To, [string]$Report = 'transfer-report.csv')
$src = (Resolve-Path $From).Path
New-Item -ItemType Directory $To -Force | Out-Null
$rows = foreach ($f in Get-ChildItem $src -Recurse -File) {
    $rel = $f.FullName.Substring($src.Length + 1)
    $dst = Join-Path $To $rel
    $h = (Get-FileHash $f.FullName).Hash
    if ((Test-Path -LiteralPath $dst) -and (Get-FileHash -LiteralPath $dst).Hash -eq $h) { $status = 'skipped' }
    else {
        New-Item -ItemType Directory (Split-Path $dst) -Force | Out-Null
        Copy-Item -LiteralPath $f.FullName $dst -Force
        $status = if ((Get-FileHash -LiteralPath $dst).Hash -eq $h) { 'copied' } else { 'CORRUPT' }
    }
    [pscustomobject]@{ File = $rel; Size = $f.Length; Status = $status }
}
$rows | Export-Csv $Report -NoTypeInformation -Encoding utf8
$rows | Group-Object Status | ForEach-Object { '{0}: {1}' -f $_.Name, $_.Count }
~~~

~~~text الناتج (7.7 و 5.1؛ فولدر pics فيه ٥ ملفات، والوجهة فولدر تجربة usb\pics)
> .\copy-verified.ps1 -From pics -To usb\pics
copied: 5
> Set-Content pics\new-photo.txt 'new'; .\copy-verified.ps1 -From pics -To usb\pics
copied: 1
skipped: 5
> Import-Csv transfer-report.csv | Format-Table
File                  Size  Status
----                  ----  ------
beach-edited.jpg      10000 skipped
beach.jpg             10000 skipped
new-photo.txt         5     copied
notes.txt             7     skipped
2025\IMG_0001.jpg     10000 skipped
old\copy-of-beach.jpg 10000 skipped
~~~

(في 7.7 بيطلع قبل الناتج سطر التحذير بتاع [[-NoTypeInformation]] زي المشروع المتوسط.)

**[[CORRUPT]] متشافش هنا** لأن الديسك سليم؛ الفرع ده بيشتغل لو الفلاشة فيها قطاع بايظ أو اتشالت وسط النسخ.

**خليها بتاعتك:** للسيرفر بدّل [[Copy-Item]] بـ [[scp]] واحسب هاش الوجهة بـ [[ssh server sha256sum ...]]. ولآلاف الصور خزّن هاشات الوجهة في ملف (زي manifest المشروع المتوسط التاني) بدل ما تحسبها كل مرة.` },
      ],
      items: [
        {
          cmd: "Compress-Archive",
          title: "zip وفكه",
          desc: R`[[Compress-Archive]] بيعمل ملف zip و [[Expand-Archive]] بيفكه، من غير أي برنامج زيادة، زي [[zip]] و [[unzip]] في لينكس. [[-Path]] اللي هيتضغط، و [[-DestinationPath]] اسم الـ zip أو الفولدر اللي هيتفك فيه.

[[dist\*]] بالنجمة يعني «اللي جوه dist»، فالـ zip هيبقى جواه الملفات على طول. لو كتبت [[dist]] من غير [[\*]]، الـ zip هيبقى جواه فولدر اسمه dist والملفات جوّاه. وده بيفرق لما ترفعه على سيرفر وتفكه.

[[tar]] كمان موجود في ويندوز 10 و 11 بنفس حروف لينكس: [[-c]] اعمل، و [[-z]] اضغط gzip، و [[-f app.tar.gz]] اسم الملف، و [[app]] اللي هيتضغط. مفيد لو السيرفر لينكس ومتعود على tar.gz. وخلي بالك: لو الـ zip موجود قبل كده Compress-Archive هيطلع error، استخدم [[-Force]] يكتب فوقه أو [[-Update]] يضيف عليه.`,
          example: R`Compress-Archive -Path dist\* -DestinationPath dist.zip
Expand-Archive dist.zip -DestinationPath out
tar -czf app.tar.gz app`,
          try: "اضغط فولدر وفكه في مكان تاني.",
          practice: [
            { lvl: 'سريع', t: R`اضغط نفس الفولدر مرتين: [[Compress-Archive -Path dist\* -DestinationPath star.zip]] و [[Compress-Archive -Path dist -DestinationPath nostar.zip]]، وفكّهم في [[out1]] و [[out2]]، وقارن بـ [[Get-ChildItem out1, out2 -Recurse -File | Select-Object FullName]].`, done: R`[[out1]] فيه [[index.html]] على طول، و [[out2]] فيه فولدر [[dist]] والملفات جواه. اتجرّب في 7.7 و 5.1 بنفس الناتج.`, sol: R`~~~powershell
Compress-Archive -Path dist\* -DestinationPath star.zip
Compress-Archive -Path dist -DestinationPath nostar.zip
Expand-Archive star.zip out1
Expand-Archive nostar.zip out2
Get-ChildItem out1, out2 -Recurse -File | Select-Object FullName
~~~

~~~text الناتج (7.7 و 5.1؛ فولدر dist فيه index.html و css\site.css)
FullName
--------
C:\Users\student\lab\out1\index.html
C:\Users\student\lab\out1\css\site.css
C:\Users\student\lab\out2\dist\index.html
C:\Users\student\lab\out2\dist\css\site.css
~~~

**ليه الفرق:** [[dist\*]] معناها «اللي **جوه** dist»، فالـ zip بيبدأ من [[index.html]] و [[css]]. و [[dist]] من غير نجمة معناها «الفولدر نفسه»، فالـ zip فيه فولدر اسمه [[dist]] والباقي جواه. نفس فكرة [[cp -r dist/ x]] و [[cp -r dist x]] في لينكس.

**إمتى تستخدم أنهي واحدة:** release هيتفك جوه فولدر جاهز على السيرفر = نجمة (عشان ميبقاش [[www\dist\index.html]]). باك أب هيتفك في أي مكان = من غير نجمة (عشان الملفات متتفرشش في الفولدر اللي انت فيه).

**الأسامي جوه الـ zip نفسه** (اتقرت بـ [[[IO.Compression.ZipFile]::OpenRead]]):

~~~text الناتج
7.7 (Archive 1.2.7):   css/site.css   index.html
5.1 (Archive 1.0.1.0): css\site.css   index.html
~~~

ده الفرق اللي الدرس بيحذّر منه: مواصفة zip (APPNOTE) بتقول إن الفاصل [[/]]، ونسخة 5.1 بتكتب [[\]]. على ويندوز الاتنين بيتفكّوا صح؛ لو الـ zip رايح لينكس اعمله من 7 أو بـ [[tar]].` },
            { lvl: 'تطبيق', t: R`شغّل نفس أمر الضغط تاني على نفس الاسم، وبعدين زوّد ملف جديد بـ [[-Update]]، وبعدين فك تاني في نفس [[out1]].`, done: R`التانية بتطلع error [[ArchiveFileExists]] وبيقولك استخدم [[-Update]] أو [[-Force]]. و [[-Update]] بيزوّد الملف الجديد جنب القديم. والفك فوق فولدر فيه نفس الملفات بيطلع [[ExpandArchiveFileExists]] لحد ما تزوّد [[-Force]].`, sol: R`~~~powershell
Compress-Archive -Path dist\* -DestinationPath star.zip
~~~

~~~text الناتج (7.7 و 5.1)
Compress-Archive: The archive file C:\Users\student\lab\star.zip already exists. Use the -Update parameter to update the existing archive file or use the -Force parameter to overwrite the existing archive file.
~~~

و [[$Error[0].FullyQualifiedErrorId]] = [[ArchiveFileExists,Compress-Archive]].

~~~powershell
Set-Content dist\new.txt 'new'
Compress-Archive -Path dist\new.txt -DestinationPath star.zip -Update
Expand-Archive star.zip out1
Expand-Archive star.zip out1 -Force
Get-ChildItem out1 -Recurse -File | ForEach-Object Name
~~~

~~~text الناتج
(بعد -Update الـ zip فيه: css/site.css  index.html  new.txt)
Expand-Archive: Failed to create file 'C:\Users\student\lab\out1\css\site.css' while expanding the archive file '...\star.zip' contents as the file '...\out1\css\site.css' already exists. Use the -Force parameter if you want to overwrite ...
index.html
new.txt
site.css
~~~

الـ error ده id بتاعه [[ExpandArchiveFileExists,ExpandArchiveHelper]].

**الفرق بين التلاتة:**
- **من غير حاجة:** بيرفض لو الملف موجود، عشان ميمسحش zip قديم من غير ما تقصد.
- **[[-Update]]:** بيفتح الـ zip الموجود ويزوّد (أو يبدّل) الملفات اللي اديتهاله، والقديم فاضل. مفيد لما تزوّد ملف واحد لأرشيف كبير.
- **[[-Force]]:** بيمسح الـ zip القديم ويعمل واحد جديد من الصفر. ده اللي محتاجه في سكربت release بيتشغّل كل مرة.

**الغلطة الشائعة:** تفتكر [[-Update]] بيشيل الملفات اللي اتمسحت من dist. لأ، بيزوّد ويبدّل بس. لو مسحت ملف من المشروع هيفضل في الـ zip؛ عشان كده الـ release بـ [[-Force]].` },
            { lvl: 'تحدي', t: R`اعمل باك أب لمشروع من غير [[node_modules]] ومن غير ما الفولدرات تبوظ. جرّب الأول الطريقة اللي بتيجي في بالك: [[Get-ChildItem proj -Recurse -File | Where-Object FullName -notmatch 'node_modules' | Compress-Archive -DestinationPath flat.zip]]، وفكه وبص جواه.`, done: R`[[flat.zip]] فيه كل الملفات مرصوصة جنب بعض من غير فولدر [[src]]: الـ structure راح (اتجرّب في 7.7 و 5.1). والحل اللي بيحافظ عليه: [[Get-ChildItem proj -Exclude node_modules | Compress-Archive -DestinationPath backup.zip]]، وبعد الفك [[src\lib\b.js]] في مكانه ومفيش [[node_modules]] (ده بيشيل اللي في أول مستوى بس). وبـ tar: [[tar -czf app.tgz --exclude=node_modules proj]].`, sol: R`~~~powershell
Get-ChildItem proj -Recurse -File | Where-Object FullName -notmatch 'node_modules' | Compress-Archive -DestinationPath flat.zip
~~~

~~~text الناتج: الأسامي جوه flat.zip (7.7 و 5.1)
package.json
a.js
b.js
~~~

**ليه الفولدرات راحت:** [[Compress-Archive]] لما بياخد **ملفات** من الـ pipeline بيحط كل ملف باسمه بس في أول الـ zip، لأنه ميعرفش انت عايز المسار يبدأ منين. فـ [[src\lib\b.js]] بقى [[b.js]].

**وأسوأ من كده:** جرّبت مشروع فيه [[src\index.js]] و [[test\index.js]]. الـ zip اتعمل من غير error وفيه [[index.js]] **مرتين**، ولما فكيته: 7.7 وقع بـ [[Exception calling "ExtractToDirectory"]] و 5.1 بـ [[Failed to create file ... already exists]]، والفولدر فيه [[index.js]] واحد بس (بتاع src). يعني الباك أب شكله سليم وهو ناقص ملف.

**الحل اللي بيحافظ على الـ structure:** ادّيله **أول مستوى** (فولدرات وملفات) من غير node_modules، وهو بيدخل جوه كل فولدر بنفسه ويحافظ على المسارات:

~~~powershell
Get-ChildItem proj -Exclude node_modules | Compress-Archive -DestinationPath backup.zip
Expand-Archive backup.zip restored
Get-ChildItem restored -Recurse -File | ForEach-Object { $_.FullName.Substring((Resolve-Path restored).Path.Length + 1) }
Test-Path restored\node_modules
~~~

~~~text الناتج
package.json
src\a.js
src\lib\b.js
False
~~~

**حدود الحل ده:** [[-Exclude]] بيشتغل على أول مستوى بس. جرّبت مشروع فيه [[packages\api\node_modules]] (زي monorepo): الـ zip طلع فيه [[packages/api/node_modules/x/i.js]]. هنا [[tar]] أحسن لأن [[--exclude]] بيمسك الاسم في أي عمق (على نفس المشروع ده الـ tgz طلع من غير أي node_modules):

~~~powershell
tar -czf app.tgz --exclude=node_modules proj
tar -tzf app.tgz
~~~

~~~text الناتج (tar اللي جاي مع ويندوز 11، نفس الناتج من 7.7 و 5.1)
proj/
proj/package.json
proj/src/
proj/src/a.js
proj/src/lib/
proj/src/lib/b.js
~~~` },
          ],
          deep: {
            why: R`باك أب سريع لفولدر، أو تجهيز ملف ترفعه على سيرفر أو تبعته لحد، من غير ما تسطّب WinRAR أو 7-Zip. Compress-Archive مبني جوه PowerShell، و tar موجود جنبه لو محتاج tar.gz.`,
            how: R`[[Compress-Archive -Path ".\folder" -DestinationPath "archive.zip"]] بيعمل zip. لو الملف موجود بيطلع error، و [[-Force]] بيكتب فوقه، و [[-Update]] بيضيف ويحدّث الملفات جوه الـ zip الموجود. و [[-Path]] بياخد كذا مسار: [[Compress-Archive -Path .\a.txt, .\b.txt -DestinationPath files.zip]].

[[Expand-Archive -Path "archive.zip" -DestinationPath ".\output"]] بيفكه، و [[-Force]] بيكتب فوق الملفات الموجودة.

وخلي بالك من حاجتين: Compress-Archive بطيء على آلاف الملفات، و 7-Zip أو [[tar]] أسرع بكتير. وفي Windows PowerShell 5.1 الأسامي جوه الـ zip بتتكتب بـ [[\]] بين الفولدرات (جربتها: [[assets\a.js]])، وده ممكن يبوّظ الفك على لينكس؛ PowerShell 7.6 كتبها [[assets/a.js]] صح.`,
            when: "باك أب. إرسال مشروع. نقل ملفات.",
            mistakes: R`Path ممكن تاخد * : [[Compress-Archive ".\logs\*.log"]] بس الـ wildcards مش شغالة في كل الأحوال. خليها بين quotes.`
          },
          teach: R`## الأول: ٣ أوامر، ٣ شغلانات

[[Compress-Archive]] بيعمل zip، و [[Expand-Archive]] بيفكه، و [[tar]] بيعمل tar.gz (الشكل المنتشر على لينكس). اتشغّل على ويندوز 11 في PowerShell 7.6، في فولدر تجربة فيه [[dist]] جواه [[index.html]] وفولدر [[assets]] جواه [[app.css]].

---

## ١. [[Compress-Archive -Path dist\* -DestinationPath dist.zip]]

| الحتة | معناها |
|---|---|
| [[-Path dist\*]] | اللي هيتضغط. [[\*]] = كل اللي **جوه** dist |
| [[-DestinationPath dist.zip]] | اسم الـ zip اللي هيتعمل |

مبيطبعش حاجة لما ينجح. الـ zip طلع 247 بايت.

## ٢. [[Expand-Archive dist.zip -DestinationPath out]]

أول حاجة من غير اسم parameter هي الـ zip، و [[-DestinationPath out]] الفولدر اللي هيتفك فيه (بيتعمل لو مش موجود). وعشان نشوف اللي اتفك:

~~~powershell
Get-ChildItem out -Recurse -Name
~~~

~~~text الناتج
assets
index.html
assets\app.css
~~~

[[-Recurse]] جوه الفولدرات كمان، و [[-Name]] الأسامي بس. الملفات جوه [[out]] على طول.

### الفرق اللي بيعمله [[\*]]

جربت من غيرها: [[Compress-Archive -Path dist -DestinationPath dist2.zip]] وفكيته في [[out2]]:

~~~text الناتج
dist
dist\assets
dist\index.html
dist\assets\app.css
~~~

بقى فيه فولدر [[dist]] زيادة. يعني:

~~~text
-Path dist\*   →  out\index.html
-Path dist     →  out2\dist\index.html
~~~

وده بيفرق لما ترفع الـ zip على سيرفر وتفكه في [[/var/www/html]]: إما الموقع يشتغل، إما يبقى في [[/var/www/html/dist]].

### لو شغلته تاني

~~~text الناتج
The archive file ...\dist.zip already exists. Use the -Update parameter to update the existing archive file or use the -Force parameter to overwrite the existing archive file.
~~~

و [[Expand-Archive]] تاني على نفس الفولدر:

~~~text الناتج
Failed to create file '...\out\assets\app.css' while expanding the archive file '...\dist.zip' contents as the file '...\out\assets\app.css' already exists. Use the -Force parameter if you want to overwrite ...
~~~

(قصّرت المسارات بـ [[...]].) الحل في الرسالتين: [[-Force]].

---

## ٣. [[tar -czf app.tar.gz app]]

[[tar]] برنامج موجود في ويندوز 10 و 11 ([[Get-Command tar]] طلع [[C:\WINDOWS\system32\tar.exe]])، وبنفس حروف لينكس:

| الحرف | معناه |
|---|---|
| [[-c]] | create: اعمل أرشيف |
| [[-z]] | اضغطه بـ gzip |
| [[-f app.tar.gz]] | file: اسم الملف، ولازم ييجي بعده على طول |
| [[app]] | اللي هيتضغط |

وعشان تشوف اللي جواه من غير ما تفكه ([[-t]] = list):

~~~powershell
tar -tzf app.tar.gz
~~~

~~~text الناتج
app/
app/src/
app/src/server.js
~~~

لاحظ إن tar بيحط الفولدر نفسه ([[app/]]) جوه الأرشيف، زي [[Compress-Archive]] من غير [[\*]]. والفك: [[tar -xzf app.tar.gz]] ([[-x]] = extract).

---

## على لينكس والماك

| | PowerShell | لينكس والماك |
|---|---|---|
| zip | [[Compress-Archive -Path dist\* -DestinationPath dist.zip]] | [[cd dist && zip -r ../dist.zip .]] |
| فك zip | [[Expand-Archive dist.zip -DestinationPath out]] | [[unzip dist.zip -d out]] |
| tar.gz | [[tar -czf app.tar.gz app]] | نفسه |

## ٤. مستوى الضغط، والتحديث، والكتابة فوق

~~~powershell
New-Item -ItemType Directory site | Out-Null
1..2000 | ForEach-Object { "line $_ of the access log" } | Set-Content site\access.log
Compress-Archive -Path site\* -DestinationPath fast.zip -CompressionLevel Fastest
Compress-Archive -Path site\* -DestinationPath small.zip -CompressionLevel Optimal
Compress-Archive -Path site\* -DestinationPath none.zip -CompressionLevel NoCompression
'fast={0} small={1} none={2}' -f (Get-Item fast.zip).Length, (Get-Item small.zip).Length, (Get-Item none.zip).Length
'new page' | Set-Content site\index.html
try { Compress-Archive -Path site\* -DestinationPath small.zip -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Compress-Archive -Path site\index.html -DestinationPath small.zip -Update
Compress-Archive -Path site\access.log -DestinationPath fast.zip -Force
Add-Type -AssemblyName System.IO.Compression.FileSystem
([IO.Compression.ZipFile]::OpenRead("$PWD\small.zip").Entries.Name | Sort-Object) -join ', '
(Get-FileHash -Path site\index.html -Algorithm SHA256).Hash.Substring(0, 16)
$bytes = [Text.Encoding]::UTF8.GetBytes("new page$__btr$__btn")
(Get-FileHash -InputStream ([IO.MemoryStream]::new($bytes)) -Algorithm SHA256).Hash.Substring(0, 16)
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
fast=8444 small=5108 none=57011
ArchiveFileExists,Compress-Archive
access.log, index.html
D35DB054822B65A6
D35DB054822B65A6
~~~

في Windows PowerShell 5.1 كل السطور زيها ما عدا الأحجام: [[fast=5405 small=5108 none=57021]]. مكتبة الضغط اللي ورا كل نسخة مختلفة، فـ [[Fastest]] في 5.1 طلع أصغر. يعني الأحجام بتتقاس، مبتتحفظش.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Compress-Archive -CompressionLevel Optimal]] | أصغر ملف وأبطأ ضغط، وده الافتراضي. [[Fastest]] أسرع بس الملف أكبر (8444 بدل 5108 في 7.7). [[NoCompression]] بيحط الملفات زي ما هي (57011، قد الملف الأصلي تقريبًا) | [[Fastest]] لـ backup كبير كل ساعة، و [[NoCompression]] لملفات مضغوطة أصلًا (صور JPG، فيديو، zip) لأن ضغطها تاني بيضيّع وقت ومبيصغّرش |
| [[Compress-Archive -Update]] | بيضيف ملفات جديدة للـ zip الموجود ويبدّل اللي اتغيّر، من غير ما يمسح اللي فيه. [[index.html]] اتضاف جنب [[access.log]] | backup بيتجمّع: كل مرة تزوّد ملفات اليوم |
| [[Compress-Archive -Force]] | بيمسح الـ zip القديم ويعمله من الأول. من غير [[-Force]] ولا [[-Update]]، zip موجود بيطلع [[ArchiveFileExists]] | تعمل الـ zip من جديد كل مرة بنفس الاسم |

## الخلاصة

~~~text
dist\*      اللي جوه الفولدر (من غير الفولدر نفسه)
dist        الفولدر نفسه جوه الـ zip
-Force      اكتب فوق الموجود
tar -czf    موجود في ويندوز 10/11 بنفس حروف لينكس
~~~`,
          lines: [
            R`[[-Path dist\*]] النجمة معناها «محتوى الفولدر»، فجوه الـ zip هتلاقي index.html و assets على طول من غير فولدر dist حواليهم، وده اللي أغلب الاستضافات عايزاه. لو كتبت [[-Path dist]] من غير النجمة، الـ zip هيبقى جواه فولدر dist واللي فيه. ولو [[dist.zip]] موجود بيطلع error إلا مع [[-Force]] أو [[-Update]].`,
            R`[[Expand-Archive]] بيفك الـ zip في فولدر [[out]]، وبيعمل الفولدر لو مش موجود. ولو فيه ملفات بنفس الأسامي جوه out بيطلع error ومبيكتبش فوقها إلا مع [[-Force]].`,
            R`[[tar]] برنامج جاي مع ويندوز 10 و 11، بنفس حروف لينكس: [[-c]] اعمل أرشيف، و [[-z]] اضغطه gzip، و [[-f app.tar.gz]] اسم الملف، وفي الآخر [[app]] الفولدر اللي هيتضغط. مفيد لما ترفع لسيرفر لينكس متعوّد على tar.gz.`,
          ],
          sol: R`[[Compress-Archive -Path app\* -DestinationPath app.zip]] وبعدين [[Expand-Archive app.zip -DestinationPath out]]. جربتها فـ [[Get-ChildItem out -Recurse -Name]] طلع [[src]] و [[src\server.js]] زي الأصل.

لو كتبت [[-Path app]] من غير [[\*]]، الـ zip هيبقى جواه فولدر app، فبعد الفك هتلاقي [[out\app\src]]. ولو شغلت الضغط تاني على نفس اسم الـ zip هيطلع [[The archive file ... already exists. Use the -Update parameter ... or use the -Force parameter]]، ونفس الحكاية Expand-Archive على فولدر فيه نفس الملفات محتاج [[-Force]].`,
          solCode: R`Compress-Archive -Path app\* -DestinationPath app.zip
Expand-Archive app.zip -DestinationPath out
Get-ChildItem out -Recurse -Name`
        },
        {
          cmd: "Get-FileHash",
          title: "اتأكد إن الملف سليم",
          desc: R`الهاش (hash) بصمة للملف: رقم طويل بيتحسب من كل بايت فيه، ولو بايت واحد اتغير البصمة كلها بتتغير. [[Get-FileHash]] بيحسبها، و [[-Algorithm SHA256]] نوع البصمة (وده الافتراضي أصلًا، والمواقع غالبًا بتكتبه). المقابل في لينكس [[sha256sum]].

الاستخدام: صفحة تحميل برنامج بتكتب الـ SHA256 بتاعه، تحسبه انت على الملف اللي نزل وتقارن. لو زي بعض، الملف وصل سليم ومحدش عدّل فيه. ونفس الفكرة تتأكد إن نسخة باك أب زي الأصل.

المقارنة الأسهل: [[(Get-FileHash .\setup.exe).Hash -eq "الرقم من الموقع"]] بترجع True أو False، و [[-eq]] مش بيفرّق بين الحروف الكابيتال والسمول، فمش مشكلة إن الموقع كاتبه سمول. و [[.\setup.exe]] يعني الملف في الفولدر الحالي.`,
          example: R`Get-FileHash .\setup.exe -Algorithm SHA256`,
          try: "اطلع الهاش لأي ملف عندك.",
          practice: [
            { lvl: 'سريع', t: R`احسب الهاش لملف نصي، وغيّر فيه حرف واحد، واحسبه تاني: [[(Get-FileHash .\a.txt).Hash]].`, done: R`الرقمين ٦٤ حرف ([[.Hash.Length]] بيطلع 64 و [[(Get-FileHash .\a.txt).Algorithm]] بيطلع SHA256)، ومختلفين في أغلب الحروف رغم إنك غيّرت حرف واحد بس.`, sol: R`~~~powershell
Set-Content a.txt 'hello world'
(Get-FileHash .\a.txt).Hash
Set-Content a.txt 'hello worle'
(Get-FileHash .\a.txt).Hash
(Get-FileHash .\a.txt).Hash.Length
(Get-FileHash .\a.txt).Algorithm
~~~

~~~text الناتج (7.7 و 5.1 نفس الأرقام بالظبط)
572A95FEE9C0F320030789E4883707AFFE12482FBB1EA04B3EA8267C87A890FB
771C2AA1FFA085EB4AACF105C4CCA63916C5A44C43E94C8B2BC97E0A4AF5AB2E
64
SHA256
~~~

وعدّيت الخانات المختلفة بـ loop: **61 من 64** مختلفين، رغم إن الفرق حرف واحد ([[d]] بقى [[e]]).

**ليه ٦٤ حرف:** SHA256 بيطلّع 256 bit = 32 byte، وكل byte بيتكتب بحرفين hex ([[00]] لـ [[FF]]). فالطول ثابت سواء الملف 12 byte زي هنا أو 4 جيجا.

**ليه الهاشين مش شبه بعض خالص:** ده المقصود من الهاش (اسمه avalanche effect): تغيير صغير بيغيّر النتيجة كلها، فمحدش يقدر يعدّل ملف «شوية» ويخلي الهاش قريب. ومن الهاش مينفعش ترجع للملف.

**ليه 7.7 و 5.1 طلعوا نفس الرقم:** [[Set-Content]] في الاتنين كتب [[hello world]] وبعده سطر جديد (CRLF) من غير BOM، فالبايتات واحدة. لو حد كتب الملف بـ [[Out-File]] في 5.1 (UTF-16) الهاش هيختلف مع إن الكلام واحد، لأن الهاش بيشوف بايتات مش حروف.` },
            { lvl: 'تطبيق', t: R`اعمل ملف [[SHA256SUMS.txt]] بشكل لينكس (الهاش ومسافتين واسم الملف في كل سطر) لكل ملفات فولدر، وسكربت بيقراه سطر سطر ويطبع OK أو FAIL لكل ملف. اكتب الهاش في الملف سمول بـ [[.ToLower()]] زي ناتج [[sha256sum]].`, done: R`كله OK، ولو غيّرت حرف في ملف واحد هو بس اللي بيطلع FAIL. والمقارنة بـ [[-eq]] بتعدّي رغم إن [[Get-FileHash]] بيطلّع الهاش كابيتال والملف سمول، لأن [[-eq]] مش بيفرّق؛ و [[-ceq]] كانت هتطلّع FAIL للكل.`, sol: R`~~~powershell make-sums.ps1
# make-sums.ps1
Get-ChildItem files -File | ForEach-Object {
    '{0}  {1}' -f (Get-FileHash $_.FullName).Hash.ToLower(), $_.Name
} | Set-Content SHA256SUMS.txt
~~~

~~~powershell check-sums.ps1
# check-sums.ps1
param([switch]$CaseSensitive)
foreach ($line in Get-Content SHA256SUMS.txt) {
    $hash, $name = $line -split '  ', 2
    $now = (Get-FileHash (Join-Path files $name)).Hash
    $same = if ($CaseSensitive) { $now -ceq $hash } else { $now -eq $hash }
    if ($same) { "OK    $name" } else { "FAIL  $name" }
}
~~~

~~~text الناتج (7.7 و 5.1)
> .\make-sums.ps1; Get-Content SHA256SUMS.txt
94fd810e6195d806f4261d119700f3df4513f265c9450f119e9525189de35198  one.txt
f82e91a90d7528f8d6c75b7800fcba7d260998dafc1e02b6b9a2c2c187049e69  three.txt
8e30fe66c523b80f512abf095efb84cfe4e2fe43c341ea619aa181a49581e235  two.txt
> .\check-sums.ps1
OK    one.txt
OK    three.txt
OK    two.txt
> Set-Content files\two.txt 'content tw0'; .\check-sums.ps1
OK    one.txt
OK    three.txt
FAIL  two.txt
> .\check-sums.ps1 -CaseSensitive
FAIL  one.txt
FAIL  three.txt
FAIL  two.txt
~~~

**كل حتة:**
- **[['{0}  {1}']] بمسافتين:** ده شكل [[sha256sum]] بالظبط، فالملف ده تقدر تتأكد منه على لينكس بـ [[sha256sum -c SHA256SUMS.txt]] (من التوثيق).
- **[[$hash, $name = $line -split '  ', 2]]:** [[2]] = قسّم مرة واحدة بس، فلو اسم ملف فيه مسافتين جوّاه ميتقطعش. والسطر بيحط أول جزء في [[$hash]] والباقي في [[$name]].
- **[[-eq]] مش بيفرّق بين كابيتال وسمول** في النصوص، فـ [[572A...]] و [[572a...]] متساويين. و [[-ceq]] (c = case) بيفرّق، فطلّع FAIL للكل حتى للملفات اللي متغيّرتش. ده الفخ: لو حد استخدم [[-ceq]] هيفتكر كل الملفات بايظة.` },
            { lvl: 'تحدي', t: R`لاقي الملفات المكررة في فولدر حتى لو أساميها مختلفة: [[Get-ChildItem -Recurse -File | Get-FileHash | Group-Object Hash | Where-Object Count -gt 1]]، واطبع لكل مجموعة المسارات والمساحة الضايعة.`, done: R`لو نسخت ملف بـ ٣ أسامي بيطلع group واحد فيه ٣ مسارات، والمساحة الضايعة = حجم الملف × 2، والملفات اللي شبه بعض بس مش زي بعض بالظبط مبتطلعش. وعلى فولدر كبير بقى أسرع لما عملت [[Group-Object Length]] الأول وحسبت الهاش بس للملفات اللي ليها نفس الحجم.`, sol: R`~~~powershell
Get-ChildItem pics -Recurse -File | Get-FileHash | Group-Object Hash | Where-Object Count -gt 1 | ForEach-Object {
    $size = (Get-Item $_.Group[0].Path).Length
    'group of {0}, wasted {1} bytes' -f $_.Count, ($size * ($_.Count - 1))
    $_.Group | ForEach-Object { '  ' + (Resolve-Path -Relative $_.Path) }
}
~~~

~~~text الناتج (7.7 و 5.1؛ beach.jpg بـ ٣ أسامي، و beach-edited.jpg نفس الحجم بس أول byte مختلف، و notes.txt)
group of 3, wasted 20000 bytes
  .\pics\beach.jpg
  .\pics\2025\IMG_0001.jpg
  .\pics\old\copy-of-beach.jpg
~~~

**اقرا الناتج:** التلات نسخ group واحد، والمساحة الضايعة = 10000 × (3 − 1) = 20000 (نسخة واحدة لازم تفضل). و [[beach-edited.jpg]] مطلعش رغم إن اسمه شبه وحجمه نفس الحجم بالظبط، لأن byte واحد فيه مختلف فالهاش مختلف.

**أسرع على فولدر كبير:** ملفين بحجمين مختلفين مستحيل يبقوا زي بعض، والحجم ببلاش (موجود في [[Get-ChildItem]])، والهاش لازم يقرا الملف كله. فاجمع بالحجم الأول واحسب الهاش بس للي حجمهم متكرر:

~~~powershell
$all = Get-ChildItem pics -Recurse -File
$cand = $all | Group-Object Length | Where-Object Count -gt 1 | ForEach-Object { $_.Group }
"files: $($all.Count), hashed: $(@($cand).Count)"
$cand | Get-FileHash | Group-Object Hash | Where-Object Count -gt 1
~~~

~~~text الناتج
files: 5, hashed: 4
~~~

هنا وفّر ملف واحد بس ([[notes.txt]])، بس في فولدر صور حقيقي فيه آلاف الملفات بأحجام مختلفة، أغلبهم بيتشال من غير ما يتقروا. ده نفس اللي المشروع المتوسط بيعمله.

**الغلطة الشائعة:** تجمع بالاسم ([[Group-Object Name]]). ده بيلاقي [[IMG_0001.jpg]] من موبايلين مختلفين (صورتين مختلفتين بنفس الاسم) ويفوّت [[copy-of-beach.jpg]].` },
          ],
          deep: {
            why: "التأكد إن ملف وصل سليم بعد النقل أو نزل بدون تعديل. زي sha256sum في bash.",
            how: R`[[Get-FileHash file.zip]] بيحسب SHA256 افتراضيًا، والناتج object فيه [[Algorithm]] و [[Hash]] (بحروف كابيتال) و [[Path]]. و [[-Algorithm SHA512]] أو [[SHA1]] أو [[MD5]] لو الموقع حاطط نوع تاني، بس MD5 و SHA1 ضعاف ومينفعوش يثبتوا إن محدش لعب في الملف.

[[(Get-FileHash file.zip).Hash]] بيرجّع البصمة كنص بس، فتقارنها على طول: [[(Get-FileHash file.zip).Hash -eq "abc123..."]] بيرجّع True أو False. و [[-eq]] مش بيفرّق كابيتال من سمول، فلو الموقع كاتبها بحروف سمول هتطابق عادي.

ومتقارنش 64 حرف بعينك: انسخ البصمة من الموقع وحطها في الـ [[-eq]].`,
            when: "بعد تحميل برنامج. بعد نسخ ملفات مهمة. للتأكد من سلامة باك أب.",
            mistakes: "نسيان إن الأحرف lowercase وuppercase ممكن تختلف في الـ hash المعروض وذاك. PowerShell بيطبع uppercase."
          },
          teach: R`## الأول: البصمة

الهاش رقم ثابت الطول بيتحسب من **كل بايت** في الملف. نفس الملف = نفس الهاش دايمًا، وأي تغيير ولو حرف = هاش مختلف تمامًا. الأمر سطر واحد، فهنفكه ونجرّب الفكرة نفسها. اتشغّل على ويندوز 11 في PowerShell 7.6.

---

## الأمر

~~~powershell
Get-FileHash .\setup.exe -Algorithm SHA256
~~~

| الحتة | معناها |
|---|---|
| [[Get-FileHash]] | احسب الهاش |
| [[.\setup.exe]] | الملف: [[.]] الفولدر الحالي و [[\]] الفاصل |
| [[-Algorithm SHA256]] | نوع الهاش. SHA = Secure Hash Algorithm، و 256 عدد الـ bits |

عشان أجرّب، عملت ملف اسمه [[setup.exe]] فيه كلمة [[hello]] بس (5 بايت، مش برنامج حقيقي):

~~~text الناتج
Algorithm : SHA256
Hash      : 2CF24DBA5FB0A30E26E83B2AC5B9E29E1B161E5C1FA7425E73043362938B9824
Path      : C:\...\setup.exe
~~~

### ليه 64 حرف؟

256 bit ÷ 4 = **64 حرف hex** (كل حرف hex بيشيل 4 bits، من 0 لـ F). جربت [[(Get-FileHash .\setup.exe).Hash.Length]] وطلع [[64]]. والملف ممكن يبقى 5 بايت أو 5 جيجا، الهاش 64 حرف برضه.

### حرف واحد بيغيّر كله

غيّرت آخر حرف لكابيتال ([[hellO]]):

~~~text الناتج
04A6F55FACE2F46BE8C23F627D539827615851E10751B63EC59DB6D2C706B770
~~~

ولا حتة شبه الأول. وده اللي بيخلي الهاش ينفع تتأكد بيه إن محدش عدّل في الملف.

---

## المقارنة

~~~powershell
(Get-FileHash .\setup.exe).Hash -eq "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824"
~~~

1. [[(Get-FileHash .\setup.exe)]]: الأقواس تنفّذ الأول. ومن غير [[-Algorithm]] بياخد SHA256 (الافتراضي).
2. [[.Hash]]: الخانة دي بس كنص.
3. [[-eq "..."]]: يساوي؟ و [[-eq]] مش بيفرّق بين كابيتال وسمول.

~~~text الناتج
True
~~~

الرقم اللي قارنت بيه مكتوب سمول، وده نفس اللي [[sha256sum]] طلّعه على أوبونتو 24.04 لنفس المحتوى:

~~~text الناتج (لينكس)
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824  setup.exe
~~~

نفس الرقم بالظبط، بس لينكس بيكتبه سمول و PowerShell كابيتال.

---

## الأنواع

| [[-Algorithm]] | الطول | ملاحظة |
|---|---|---|
| [[SHA256]] | 64 حرف | الافتراضي، والمستخدم في مواقع التحميل |
| [[SHA512]] | 128 حرف | أطول |
| [[MD5]] | 32 حرف | قديم: بيكشف تلف الملف، بس مينفعش للأمان |

وعلى نفس الملف MD5 طلع [[5D41402ABC4B2A76B9719D911017C592]].

## على لينكس والماك

| | PowerShell | لينكس | الماك |
|---|---|---|---|
| SHA256 | [[Get-FileHash file]] | [[sha256sum file]] | [[shasum -a 256 file]] |

## شوف الـ bytes نفسها: [[Format-Hex]]

الـ hash بيتحسب من الـ bytes، مش من الحروف اللي بتشوفها. [[Format-Hex]] بيوريك الـ bytes دي:

~~~powershell
[IO.File]::WriteAllText("$PWD\a.txt", 'Hi سلام')
Format-Hex -Path a.txt
'AB' | Format-Hex
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (الألوان والـ Label بالمسار اتشالوا)
          Offset Bytes                                           Ascii
                 00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F
          ------ ----------------------------------------------- -----
0000000000000000 48 69 20 D8 B3 D9 84 D8 A7 D9 85                Hi Ø³Ù�Ø§Ù�

          Offset Bytes                                           Ascii
                 00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F
          ------ ----------------------------------------------- -----
0000000000000000 41 42                                           AB
~~~

في Windows PowerShell 5.1 نفس الـ bytes بالظبط، بس الجدول شكله أقدم (عمود [[Path:]] فوق، والـ offset [[00000000]] بتمن أرقام).

| اللي اتشاف | معناه |
|---|---|
| [[48 69 20]] | [[H]] و [[i]] والمسافة: حرف إنجليزي = byte واحد في UTF-8 |
| [[D8 B3]] | [[س]]: الحرف العربي = 2 bytes في UTF-8، فـ «سلام» 8 bytes |
| عمود [[Ascii]] | بيحاول يقرا كل byte لوحده كحرف، فالعربي بيطلع رموز غريبة: ده طبيعي ومش معناه إن الملف بايظ |
| مفيش [[EF BB BF]] في الأول | [[WriteAllText]] كتب UTF-8 من غير BOM. لو الملف بدأ بـ [[EF BB BF]] يبقى فيه BOM |

استخدامه العملي: ملفين شكلهم واحد والـ hash مختلف؟ [[Format-Hex]] أول سطرين من كل واحد، والفرق غالبًا BOM أو [[0D 0A]] (نهاية سطر ويندوز) قصاد [[0A]].

## ١. [[-Path]] بالاسم و [[-InputStream]]: hash لحاجة مش ملف

نفس المعمل اللي فوق في درس [[Compress-Archive]] (آخر تلات سطور منه):

~~~powershell
(Get-FileHash -Path site\index.html -Algorithm SHA256).Hash.Substring(0, 16)
$bytes = [Text.Encoding]::UTF8.GetBytes("new page$__btr$__btn")
(Get-FileHash -InputStream ([IO.MemoryStream]::new($bytes)) -Algorithm SHA256).Hash.Substring(0, 16)
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
D35DB054822B65A6
D35DB054822B65A6
~~~

الـ hash الاتنين واحد: [[Set-Content]] كتب [[new page]] ومعاها نهاية سطر ويندوز ([[$__btr$__btn]])، فلما عملت نفس البايتات في الذاكرة طلع نفس الـ hash. (طبعت أول 16 حرف بس عشان السطر يبقى قصير.)

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-FileHash -Path site\index.html]] | الملف (أو الملفات، بيقبل wildcard) اللي هتحسب الـ hash بتاعه. ده اللي بيتملي في [[Get-FileHash ملف]] | دايمًا: تتأكد إن ملف نزل سليم أو إن ملفين زي بعض |
| [[Get-FileHash -InputStream $stream]] | بيحسب الـ hash لأي stream: بايتات في الذاكرة، أو رد من النت، من غير ما تكتبها في ملف الأول | تحسب hash لنص في متغير، أو لرد جاي من النت، من غير ملفات مؤقتة |

## الخلاصة

~~~text
SHA256          64 حرف hex، الافتراضي
نفس الملف        نفس الهاش دايمًا
حرف واحد اتغير   هاش مختلف كله
-eq             مش بيفرّق كابيتال وسمول، فقارن على طول
~~~`,
          lines: [
            R`[[Get-FileHash]] بيقرا الملف كله ويحسب بصمة (hash): نص hex طوله 64 حرف مع SHA256. أي تغيير ولو بايت واحد في الملف بيطلّع بصمة مختلفة تمامًا، فلو بصمتك زي اللي على موقع التحميل يبقى الملف وصلك سليم ومحدش لعب فيه. [[-Algorithm SHA256]] هو الافتراضي أصلًا، بس كتابته بتوضح انت بتقارن بإيه.`,
          ],
          sol: R`[[Get-FileHash .\setup.exe -Algorithm SHA256]] بيطبع 3 حاجات: [[Algorithm SHA256]] و [[Hash]] (64 حرف hex كابيتال) و [[Path]]. جربتها على ملف وقارنتها بـ [[sha256sum]] على لينكس، طلعوا نفس الرقم بالظبط بس sha256sum بيكتبه حروف صغيرة.

الفرق في الكابيتال مش مهم، و [[-eq]] في PowerShell مش بيفرق بين كابيتال وسمول، فتقدر تقارن: [[(Get-FileHash .\setup.exe).Hash -eq "abc..."]]. لو رجع False يبقى الملف اتعدل أو التحميل بايظ، أو انت بتقارن بهاش نسخة تانية. [[SHA256]] هو الافتراضي أصلًا، فممكن تشيل [[-Algorithm]].`
        }
      ]
    }
]);
