// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "مشروع ٤: أداة بتراقب وانت نايم",
      l: 3,
      time: R`حوالي ساعتين`,
      goal: [
        R`تعرّف فحوصات جهازك كـ **بيانات**، فتزوّد فحص جديد بسطرين من غير ما تلمس باقي الكود.`,
        R`تكتب لوج بيتقلّم لوحده، فميملاش الديسك بعد سنة.`,
        R`تنبّه على **التغيّر** بس، مش كل دورة — عشان الإشعار يفضل ليه معنى.`,
        R`تجدول الأداة تشتغل كل ساعة من غير ما تفتح أي نافذة.`,
        R`تعرف ليه فشلت وانت مكنتش قاعد قدام الجهاز.`,
      ],
      use: {
        prog: R`دي أصغر نسخة من نظام مراقبة حقيقي: فحوصات، ونتايج، وتاريخ، وتنبيه على التغيّر. نفس المعمار اللي في Nagios و Prometheus Alertmanager، بس في ١٠٠ سطر.`,
        net: R`مراقبة المساحة والخدمات والبورتات هي شغل يومي على أي سيرفر. والفرق بين تنبيه مفيد وتنبيه بيتجاهل هو بالظبط الدرس التالت هنا.`,
        cs: R`الفرق بين الحالة (state) والحدث (event): الفحص بيدّي حالة، والإشعار بيتبعت على **الانتقال** بين الحالتين. ده الـ edge-triggered مقابل level-triggered، وفكرة أساسية في الأنظمة.`,
        work: R`أي حاجة بتروح تتأكد منها بإيدك كل يوم تستاهل أداة تعمل ده وتكلّمك بس لما تلاقي حاجة.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\watch" -Force
Set-Location "$HOME\lab\watch"`,
      projects: [
        { lvl: 'صغير', t: R`تقرير أسبوعي من اللوج`, what: R`اللوج JSONL، يعني كل سطر object. اقراه كله واطلّع لكل فحص: عدد مرات التشغيل، ونسبة التمام، وآخر مرة وقع فيها. [[Group-Object]] و [[Measure-Object]]. من درس ٢.`, done: R`جدول فيه صف لكل فحص، والنسب بتطابق لوج تجريبي انت كاتبه بإيدك (مثلًا ١٠ سطور منهم ٢ فاشلين = ٨٠٪)، والسطور التالفة بتتعدّ لوحدها ومبتوقّعش التقرير.`, sol: R`~~~powershell report.ps1
# report.ps1 — تقرير أسبوعي من watch.jsonl
param([string]$Log = "$env:LOCALAPPDATA\pc-watch\watch.jsonl", [int]$Days = 7)
$cut = (Get-Date).AddDays(-$Days)
$bad = 0
$rows = foreach ($l in Get-Content $Log -Encoding utf8) {
    try { $o = $l | ConvertFrom-Json -ErrorAction Stop; if ([datetime]$o.t -ge $cut) { $o } }
    catch { $bad++ }
}
$rows | Group-Object name | ForEach-Object {
    $runs = $_.Count
    $okN  = @($_.Group | Where-Object ok).Count
    $lastFail = $_.Group | Where-Object { -not $_.ok } | ForEach-Object { [datetime]$_.t } |
        Measure-Object -Maximum | ForEach-Object Maximum
    [pscustomobject]@{
        Name     = $_.Name
        Runs     = $runs
        OkPct    = [int][math]::Round(100 * $okN / $runs)
        LastFail = if ($lastFail) { $lastFail.ToString('yyyy-MM-dd HH:mm') } else { '-' }
    }
} | Sort-Object OkPct
"سطور تالفة: $bad"
~~~

اللوج التجريبي: ١٠ دورات من يومين (كل ساعة من ٨ الصبح)، فيها [[مساحة C]] وقعت في الدورة الرابعة والتامنة، و [[خدمة الوقت]] تمام كل مرة، وفي الآخر سطرين تالفين (واحد مقطوع وواحد كلام):

~~~powershell
.\report.ps1 -Log $log | Format-Table -AutoSize
~~~

~~~text الناتج (PowerShell 7.7)

Name       Runs OkPct LastFail
----       ---- ----- --------
مساحة C      10    80 2026-12-21 15:00
خدمة الوقت   10   100 -
سطور تالفة: 2
~~~

نفس الأرقام في 5.1.

**٨ من ١٠ = ٨٠٪** بالظبط زي ما حسبتها بإيدك، و [[LastFail]] الساعة ٣ العصر لأن الدورة التامنة = ٨ الصبح + ٧ ساعات.

**[[[int]]] قبل [[[math]::Round]]**: في أول تشغيل من غيرها، 7.7 طبع العمود [[80.00]] و [[100.00]]: [[[math]::Round]] اختار النسخة اللي بتاخد [[decimal]] (لأن [[100 * 8 / 10]] طلع رقم صحيح؛ اتأكدت: [[(100 * 8 / 10).GetType().Name]] = [[Int32]] و [[[math]::Round(100 * 8 / 10).GetType().Name]] = [[Decimal]] في 7.7 و 5.1، و [[[math]::Round(80.5)]] بيرجّع [[Double]])، والجدول بيطبع الـ decimal بخانتين. الـ [[[int]]] بيخلي الشكل واحد في النسختين.

**[[Group-Object name]]** بيرجّع مجموعة لكل فحص، و [[$_.Group]] فيها السطور بتاعته. ومن هنا كل رقم سطر: العدد [[$_.Count]]، والتمام [[Where-Object ok]]، وآخر فشل [[Measure-Object -Maximum]] على التواريخ.

**[[Sort-Object OkPct]]** بيحط الأسوأ فوق، لأن ده اللي هتبص عليه.

**السطور التالفة بتتعد مش بتتشال في صمت**: لو الرقم ده بقى ٢٠٠ في أسبوع، يبقى فيه حاجة بتكتب غلط في اللوج، وده يستاهل تعرفه.` },
        { lvl: 'صغير', t: R`فحص المواقع بتاعتك`, what: R`فحص جديد في القايمة لكل URL في ملف [[urls.txt]]: [[Invoke-WebRequest -UseBasicParsing -TimeoutSec 10]] و [[Ok]] لو [[StatusCode]] = ٢٠٠، و [[Value]] الكود والوقت بالـ ms. من درس ١.`, done: R`URL شغال بيطلع تمام، و URL باسم دومين مش موجود بيطلع صف فاشل فيه نص الـ error والفحوصات التانية بتكمّل، وتزويد موقع جديد سطر في [[urls.txt]] من غير ما تلمس الكود.`, sol: R`كل سطر في [[urls.txt]] بيتحوّل لفحص بنفس العقد ([[Ok]] و [[Value]])، والمحرّك ميعرفش إن دي مواقع:

~~~powershell
function New-UrlCheck([string]$Url) {
    [pscustomobject]@{
        Name = "موقع $Url"
        Run  = [scriptblock]::Create(@"
$__bt$sw = [Diagnostics.Stopwatch]::StartNew()
$__bt$r = Invoke-WebRequest -Uri '$Url' -UseBasicParsing -TimeoutSec 10
[pscustomobject]@{ Ok = $__bt$r.StatusCode -eq 200; Value = "$__bt$($__bt$r.StatusCode) في $__bt$($__bt$sw.ElapsedMilliseconds) ms" }
"@)
    }
}

$script:Checks += @(Get-Content "$PSScriptRoot\urls.txt" | Where-Object { $_.Trim() } | ForEach-Object { New-UrlCheck $_ })
~~~

التجربة بسيرفر صغير على [[127.0.0.1]] بيرد ٢٠٠ (في [[Start-Job]] عشان يشتغل جنب الفحص)، ودومين [[.invalid]] (الامتداد ده محجوز إنه ميبقاش موجود أبدًا):

~~~text الناتج (PowerShell 7.7، البورت والوقت اتشالوا)
True  مساحة C -> ok
True  موقع http://127.0.0.1:<port>/ -> 200 في <n> ms
False موقع http://no-such-site.invalid/ -> error: No such host is known. (no-such-site.invalid:80)
--- موقع جديد = سطر جديد
عدد الفحوصات دلوقتي: 4
~~~

~~~text الناتج (PowerShell 5.1، رسالة الدومين بس اختلفت)
False موقع http://no-such-site.invalid/ -> error: The remote name could not be resolved: 'no-such-site.invalid'
~~~

**الموقع الغلط بقى صف فاشل والفحوصات كمّلت**: [[Invoke-WebRequest]] رمى، و [[catch]] بتاع [[Invoke-Check]] حوّله لـ [[error: ...]]. ده نفس الـ catch اللي من درس ١، مكتبتش ولا سطر جديد عشانه.

**ليه [[[scriptblock]::Create]] مش [[{ ... }]] عادي؟** الـ scriptblock العادي بيقرا [[$Url]] **وقت التشغيل**، ولحد ما يشتغل [[$Url]] بيكون آخر قيمة في اللوب، فكل الفحوصات كانت هتفحص آخر موقع. [[Create]] بيكتب الـ URL جوه الكود نفسه وقت البناء. (البديل: [[{ ... }.GetNewClosure()]] بيحفظ قيمة المتغيرات ساعتها.) وكل [[$]] اللي عايزها تفضل متغير جوه الكود عليها [[$__bt]] قبلها.

**[[-UseBasicParsing]]** في 5.1 بيمنع استخدام محرك Internet Explorer لتحليل الصفحة (ومن غيره ممكن يقع في مهمة مجدولة مفيهاش IE متجهّز). في 7 هو الافتراضي، والـ parameter موجود عشان السكربت يشتغل في الاتنين.

**ملحوظة**: [[Invoke-WebRequest]] بيرمي على أي كود مش 2xx (٤٠٤ و ٥٠٠)، فالـ [[Ok = StatusCode -eq 200]] بيفرق بس في 201 أو 204. والفشل بيظهر في [[Value]] كرسالة الـ error فيها الكود.` },
        { lvl: 'متوسط', t: R`مراقب المشروع`, what: R`بدل فحوصات الجهاز، افحص مشروعك: الـ build بيعدّي؟ الاختبارات بتعدّي (كود خروج [[npm test]])؟ فيه ملف [[.env]] متتبّع في git ([[git ls-files .env]])؟ نفس الهيكل بالظبط، وفحوصات مختلفة، والتنبيه على التغيّر بس. من دروس ١ و ٣.`, done: R`لما تكسر اختبار عمدًا بتاخد إشعار [[وقع]] واحد بس مهما شغّلت، ولما تصلّحه [[رجع]]. و [[git add -f .env]] في repo تجريبي بيقلب الفحص التالت فاشل.`, sol: R`~~~powershell project-watch.ps1
# project-watch.ps1 — نفس محرّك watch.ps1، بس الفحوصات على مشروع
param(
    [string]$Repo      = (Get-Location).Path,
    [string]$StatePath = "$env:LOCALAPPDATA\project-watch\state.json"
)
$ErrorActionPreference = 'Stop'
. "$PSScriptRoot\core.ps1"   # Invoke-Check و Get-LastState و Get-Alert و Save-State من الدروس

function Invoke-Npm([string]$Script) {
    $out = & npm run $Script --silent 2>&1 | Out-String
    $code = $LASTEXITCODE
    [pscustomobject]@{ Ok = $code -eq 0; Value = if ($code -eq 0) { 'عدّى' } else { "كود $code" } }
}

$checks = @(
    [pscustomobject]@{ Name = 'build';  Run = { Invoke-Npm build } }
    [pscustomobject]@{ Name = 'الاختبارات'; Run = { Invoke-Npm test } }
    [pscustomobject]@{ Name = '.env مش متتبّع'; Run = {
        $tracked = @(git ls-files .env)
        [pscustomobject]@{ Ok = $tracked.Count -eq 0; Value = if ($tracked.Count) { '.env جوه git!' } else { 'مش متتبّع' } }
    } }
)

Push-Location $Repo
try   { $results = @($checks | ForEach-Object { Invoke-Check $_ }) }
finally { Pop-Location }

$dir = Split-Path -Parent $StatePath
if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir -Force | Out-Null }
$last   = Get-LastState -Path $StatePath
$alerts = @(Get-Alert -Results $results -Last $last)
foreach ($a in $alerts) { "[$($a.Kind)] $($a.Text)" }
if (-not $alerts) { 'مفيش تغيير' }

$new = @{}; foreach ($r in $results) { $new[$r.Name] = $r.Ok }
Save-State -State $new -Path $StatePath
exit $(if (@($results | Where-Object { -not $_.Ok }).Count) { 1 } else { 0 })
~~~

التجربة: repo تجريبي فيه [[package.json]] بـ [[build]] و [[test]] (سكربتات node صغيرة، والاختبار بيفشل لو فيه ملف [[broken.txt]])، و [[.env]] في [[.gitignore]]. وإعدادات git معزولة بـ [[$env:GIT_CONFIG_GLOBAL]] على ملف في فولدر التجربة عشان منلمسش إعداداتك:

~~~powershell
$env:GIT_CONFIG_GLOBAL = "$PWD\gitconfig-lab"
git config --global user.name 'Lab Student'
git config --global user.email 'student@example.com'
# ... git init و package.json و commit أول
function Run-Watch([string]$Label) {
    $o = pwsh -NoProfile -NonInteractive -File .\project-watch.ps1 -Repo "$PWD\shop-api"
    "{0,-28} -> {1}  (كود {2})" -f $Label, ($o -join ' | '), $LASTEXITCODE
}
Run-Watch 'دورة ١: كله سليم'
'x' | Set-Content .\shop-api\broken.txt
Run-Watch 'دورة ٢: كسرت اختبار'
Run-Watch 'دورة ٣: لسه مكسور'
Run-Watch 'دورة ٤: لسه مكسور'
Remove-Item .\shop-api\broken.txt
Run-Watch 'دورة ٥: صلّحته'
Push-Location .\shop-api; git add -f .env; Pop-Location
Run-Watch 'دورة ٦: git add -f .env'
~~~

~~~text الناتج (PowerShell 7.7)
دورة ١: كله سليم             -> مفيش تغيير  (كود 0)
دورة ٢: كسرت اختبار          -> [وقع] الاختبارات: كود 1  (كود 1)
دورة ٣: لسه مكسور            -> مفيش تغيير  (كود 1)
دورة ٤: لسه مكسور            -> مفيش تغيير  (كود 1)
دورة ٥: صلّحته               -> [رجع] الاختبارات: رجع تاني  (كود 0)
دورة ٦: git add -f .env      -> [وقع] .env مش متتبّع: .env جوه git!  (كود 1)
~~~

~~~text الناتج (PowerShell 5.1، سطر دورة ٢ بس اختلف)
دورة ٢: كسرت اختبار          -> [وقع] الاختبارات: error: 1 test failed  (كود 1)
~~~

**إشعار واحد مهما شغّلت**: دورات ٣ و ٤ فاشلة بس ساكتة، لأن [[Get-Alert]] بيقارن بالحالة اللي في [[state.json]]. ونفس المحرّك ونفس الدوال بالظبط بتوع فحوصات الجهاز؛ اللي اتغيّر هو القايمة بس.

**فرق 5.1 في دورة ٢**: الاختبار كتب [[1 test failed]] على stderr، و [[2>&1]] مع [[$ErrorActionPreference = 'Stop']] في 5.1 بيحوّل أي سطر stderr من برنامج خارجي لـ error بيوقّف (NativeCommandError). فـ [[Invoke-Npm]] وقع قبل ما يقرا الكود، و [[catch]] بتاع [[Invoke-Check]] كتب نص الـ stderr. الفحص لسه فاشل صح، بس السبب مختلف. في 7.7 stderr مبقاش بيرمي، فوصلنا لـ [[$LASTEXITCODE]]. لو عايز نفس السلوك في الاتنين، خلّي [[$ErrorActionPreference = 'Continue']] جوه [[Invoke-Npm]] بس. جرّبتها ببرنامج بيكتب [[1 test failed]] على stderr ويخرج بـ ١، والسكربت كله [[Stop]]:

~~~text اتشغّل فعلًا (5.1)
Invoke-Tool -> رمت: 1 test failed
Invoke-ToolC -> Ok=False Value=كود 1
بعد الدالة: ErrorActionPreference = Stop
~~~

[[Invoke-ToolC]] هي اللي فيها السطر ده، ووصلت لـ [[$LASTEXITCODE]] زي 7.7 (اللي طلّع [[Ok=False Value=كود 1]] للاتنين). والمتغير ده محلي للدالة: بره، الـ preference لسه [[Stop]].

**[[git ls-files .env]]** بيطبع الاسم لو الملف متتبّع وبس. [[.gitignore]] مبيمنعش [[git add -f]]، وده بالظبط الغلط اللي الفحص بيمسكه قبل ما يتعمل push.

**[[Push-Location]] / [[Pop-Location]] جوه [[try/finally]]**: الأوامر ([[npm]] و [[git]]) لازم تشتغل جوه فولدر المشروع، و [[finally]] بيرجّعك حتى لو حاجة رمت.` },
        { lvl: 'متوسط', t: R`لوحة حالة في ملف HTML`, what: R`الأداة بتطلّع صفحة [[status.html]] فيها جدول أخضر وأحمر بـ [[ConvertTo-Html]]، ووقت آخر تحديث، وبتكتبها بالكتابة الذرّية (tmp وبعدين [[Move-Item]]) كل دورة. من دروس ١ و ٢.`, done: R`الصفحة بتتفتح في المتصفح وفيها صف لكل فحص بلونه، ووقت التحديث بيتغيّر كل دورة، ولو وقّفت الأداة في نص الكتابة الصفحة القديمة بتفضل سليمة.`, sol: R`~~~powershell Write-StatusPage.ps1
function Write-StatusPage {
    param([array]$Results, [string]$Path, [switch]$CrashBeforeMove)
    $css = @'
<style>
body { font-family: Segoe UI, Tahoma, sans-serif; margin: 2rem; }
table { border-collapse: collapse; }
td, th { padding: .4rem .8rem; border: 1px solid #ccc; }
tr.ok td { background: #e6f4ea; }
tr.bad td { background: #fce8e6; }
</style>
'@
    $stamp = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
    $html = $Results | Select-Object Name, Ok, Value |
        ConvertTo-Html -Title 'حالة الجهاز' -Head $css -PreContent "<h1>حالة الجهاز</h1><p>آخر تحديث: $stamp</p>" |
        Out-String
    # لون كل صف: ConvertTo-Html بيكتب True/False في عمود Ok، فبنحط class على الـ tr
    $html = $html -replace '<tr><td>([^<]*)</td><td>True</td>', '<tr class="ok"><td>$1</td><td>True</td>'
    $html = $html -replace '<tr><td>([^<]*)</td><td>False</td>', '<tr class="bad"><td>$1</td><td>False</td>'
    $tmp = "$Path.tmp"
    Set-Content -Path $tmp -Value $html -Encoding utf8
    if ($CrashBeforeMove) { throw 'وقعت في النص (قبل Move-Item)' }
    Move-Item -Path $tmp -Destination $Path -Force
}
~~~

([[-CrashBeforeMove]] موجود للتجربة بس: بيقلّد إن الأداة وقعت بعد ما كتبت الـ tmp وقبل [[Move-Item]].)

~~~powershell
$page = "$PWD\status.html"
Write-StatusPage -Results $results -Path $page
Get-Content $page -Encoding utf8 | Where-Object { $_ -match '<tr|آخر تحديث' }
# دورة تانية بعد ثانيتين: الوقت لازم يتغيّر
# دورة بتقع في النص:
$before = Get-FileHash $page
try { Write-StatusPage -Results @() -Path $page -CrashBeforeMove } catch { "error: $($_.Exception.Message)" }
"status.html زي ما هي؟ $((Get-FileHash $page).Hash -eq $before.Hash)"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1؛ الوقت اتشال)
<h1>حالة الجهاز</h1><p>آخر تحديث: <وقت></p>
<tr><th>Name</th><th>Ok</th><th>Value</th></tr>
<tr class="ok"><td>مساحة C</td><td>True</td><td>47.5 GB فاضية</td></tr>
<tr class="bad"><td>خدمة الوقت</td><td>False</td><td>Stopped</td></tr>
الوقت اتغيّر في الدورة التانية؟ True
error: وقعت في النص (قبل Move-Item)
status.html زي ما هي؟ True
فيه status.html.tmp فاضل؟ True
~~~

والصفحة في المتصفح:

~~~view 200 status.html (الملف اللي اتكتب فعلًا)
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<style>
body { font-family: Segoe UI, Tahoma, sans-serif; margin: 2rem; }
table { border-collapse: collapse; }
td, th { padding: .4rem .8rem; border: 1px solid #ccc; }
tr.ok td { background: #e6f4ea; }
tr.bad td { background: #fce8e6; }
</style>
</head><body>
<h1>حالة الجهاز</h1><p>آخر تحديث: 2026-12-23 22:27:36</p>
<table>
<colgroup><col/><col/><col/></colgroup>
<tr><th>Name</th><th>Ok</th><th>Value</th></tr>
<tr class="ok"><td>مساحة C</td><td>True</td><td>47.5 GB فاضية</td></tr>
<tr class="bad"><td>خدمة الوقت</td><td>False</td><td>Stopped</td></tr>
</table>
</body></html>
~~~

**[[ConvertTo-Html]]** بيعمل الجدول كله من الـ objects، بس مبيعرفش يلوّن صف حسب قيمة. فبنكتب HTML عادي وبعدين [[-replace]] بيحط [[class="ok"]] أو [[class="bad"]] على الـ [[<tr>]] حسب الخانة التانية. و [[$1]] في الـ replacement هو اسم الفحص اللي اتمسك بين القوسين، وبعلامات تنصيص مفردة عشان PowerShell ميفكّهوش كمتغير.

**[[-Title]] اتجاهل**: الصفحة طلعت من غير [[<title>]] رغم إننا كتبنا [[-Title 'حالة الجهاز']]. لما تدّي [[ConvertTo-Html]] الـ [[-Head]]، هو بيكتب الـ head بتاعك بدل بتاعه، فالـ title لازم يبقى جوه [[$css]] نفسه ([[<title>حالة الجهاز</title>]]).

**الصفحة القديمة فضلت سليمة**: الكتابة كانت في [[status.html.tmp]]، و [[Move-Item -Force]] هو اللي بيبدّل، وده عملية واحدة على نفس الديسك. فاللي فاتح الصفحة يا إما شايف القديمة كاملة يا إما الجديدة كاملة، عمره ما يشوف نصها.

**الـ tmp اللي فضل** مش مشكلة: الدورة الجاية هتكتب فوقه بـ [[Set-Content]] وبعدين تنقله. لو عايز تنضّفه، احذفه في أول الدالة.` },
        { lvl: 'كبير', t: R`watch.ps1 بيصلّح نفسه`, what: R`الأداة كاملة: فحوصات من ملف [[checks.psd1]]، ولو خدمة وقعت تجرّب [[Start-Service]] مرة واحدة بس في الساعة قبل ما تنبّه، وتسجّل المحاولة في اللوج. وفيها قفل ([[watch.lock]]) عشان نسختين متشتغلوش مع بعض، و [[$ErrorActionPreference = 'Stop']]، و [[$PSScriptRoot]] لكل المسارات، وتقليم اللوج، ومهمة مجدولة، و [[check-watch.ps1]]. من الخمس دروس.`, done: R`[[pwsh -NoProfile -NonInteractive -File]] من [[C:\]] بيشتغل والكود ٠ أو ١ حسب الفحوصات. خدمة واقفة بتاخد محاولة تشغيل واحدة مسجّلة في اللوج وإشعار واحد لو فشلت. تشغيل نسخة تانية وهي شغالة بيخرج على طول بسطر «شغالة بالفعل». واللوج مبيعدّيش الحد مهما شغّلتها.`, ext: R`زوّد إشعار على Telegram أو Discord webhook بـ [[Invoke-RestMethod]] والتوكن من ملف [[Export-Clixml]]، وتقرير يومي الساعة ٩ بملخص الـ ٢٤ ساعة، وخليها تراقب جهاز تاني على الشبكة بـ [[Test-NetConnection]].`, sol: R`الشكل على الديسك:

~~~text
watch\
  watch.ps1        المحرّك
  core.ps1         Invoke-Check و Write-Result و Get-LastState و Get-Alert و Save-State (من الدروس)
  checks.psd1      الفحوصات كبيانات
  check-watch.ps1  الـ dead man's switch (تحدي درس ٥)
  setup-task.ps1   تسجيل المهمة
~~~

~~~powershell checks.psd1
@{
    KeepDays = 14
    MaxLines = 20
    Checks   = @(
        @{ Name = 'مساحة C';      Type = 'Disk';    Drive = 'C'; MinGB = 20 }
        @{ Name = 'خدمة الوقت';   Type = 'Service'; Service = 'W32Time' }
        @{ Name = 'فولدر الباك أب'; Type = 'Path';    Path = 'C:\Windows' }
    )
}
~~~

**ليه [[Type]] مش scriptblock؟** [[Import-PowerShellDataFile]] بيرفض أي كود في الملف (ده الهدف منه: ملف إعدادات محدش يقدر يحط فيه أمر). فالملف بيقول «فحص من نوع Disk على C بحد 20»، والكود اللي بيعرف يعني إيه Disk جوه [[watch.ps1]].

~~~powershell watch.ps1
# watch.ps1 — بيفحص، وبيصلّح الخدمة مرة في الساعة، وبينبّه على التغيّر بس
[CmdletBinding()]
param(
    [switch]$Quiet,
    [string]$ConfigPath,
    [string]$DataDir = (Join-Path $env:LOCALAPPDATA 'pc-watch')
)
# في 5.1 $PSScriptRoot فاضي جوه param() لما السكربت فيه [CmdletBinding()]، فالافتراضي بيتحسب هنا
if (-not $ConfigPath) { $ConfigPath = Join-Path $PSScriptRoot 'checks.psd1' }
$ErrorActionPreference = 'Stop'
if (-not (Test-Path $DataDir)) { New-Item -ItemType Directory $DataDir -Force | Out-Null }
$LogPath    = Join-Path $DataDir 'watch.jsonl'
$StatePath  = Join-Path $DataDir 'state.json'
$RepairPath = Join-Path $DataDir 'repair.json'
$AlertPath  = Join-Path $DataDir 'alerts.log'

# ١. القفل: نسخة واحدة بس في نفس الوقت
$lockPath = Join-Path $DataDir 'watch.lock'
try   { $lock = [IO.File]::Open($lockPath, 'OpenOrCreate', 'ReadWrite', 'None') }
catch [System.IO.IOException] { 'شغالة بالفعل'; exit 0 }

try {
    . (Join-Path $PSScriptRoot 'core.ps1')   # Invoke-Check, Write-Result, Get-LastState, Get-Alert, Save-State
    # نقطة الاختبار: في المعمل بنبدّل Get-WatchService و Start-WatchService بنسخة مزيّفة
    function Get-WatchService([string]$Name) { Get-Service -Name $Name }
    function Start-WatchService([string]$Name) { Start-Service -Name $Name }
    if ($env:WATCH_STUB) { . $env:WATCH_STUB }

    $config = Import-PowerShellDataFile $ConfigPath

    function Read-Json([string]$Path) {
        $h = @{}
        if (Test-Path $Path) {
            try { (Get-Content $Path -Raw -Encoding utf8 | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $h[$_.Name] = $_.Value } } catch { }
        }
        $h
    }

    function Repair-Service([string]$Name) {
        $repairs = Read-Json $RepairPath
        $lastTry = if ($repairs[$Name]) { [datetime]$repairs[$Name] } else { [datetime]::MinValue }
        if ((Get-Date) - $lastTry -lt [timespan]::FromHours(1)) { return 'اتجرّب من أقل من ساعة' }
        $repairs[$Name] = (Get-Date).ToString('o')
        $repairs | ConvertTo-Json | Set-Content $RepairPath -Encoding utf8
        try   { Start-WatchService $Name; $res = 'Start-Service نجح' }
        catch { $res = "Start-Service فشل: $($_.Exception.Message)" }
        Write-Result ([pscustomobject]@{ Time = Get-Date; Name = "إصلاح $Name"; Ok = $res -like '*نجح'; Value = $res }) $LogPath
        $res
    }

    # ٢. الفحوصات من checks.psd1 (بيانات بس، مفيش كود في الملف)
    $checks = foreach ($c in $config.Checks) {
        $c = [pscustomobject]$c
        switch ($c.Type) {
            'Disk' {
                [pscustomobject]@{ Name = $c.Name; Run = {
                    $free = [math]::Round((Get-PSDrive $c.Drive).Free / 1GB, 1)
                    [pscustomobject]@{ Ok = $free -ge $c.MinGB; Value = "$free GB فاضية" }
                }.GetNewClosure() }
            }
            'Service' {
                [pscustomobject]@{ Name = $c.Name; Run = {
                    $s = Get-WatchService $c.Service
                    if ($s.Status -ne 'Running') {
                        $why = Repair-Service $c.Service
                        $s = Get-WatchService $c.Service
                        if ($s.Status -ne 'Running') { return [pscustomobject]@{ Ok = $false; Value = "$($s.Status) ($why)" } }
                    }
                    [pscustomobject]@{ Ok = $true; Value = "$($s.Status)" }
                }.GetNewClosure() }
            }
            'Path' {
                [pscustomobject]@{ Name = $c.Name; Run = {
                    [pscustomobject]@{ Ok = Test-Path $c.Path; Value = $c.Path }
                }.GetNewClosure() }
            }
            default { throw "نوع فحص مش معروف في checks.psd1: $($c.Type)" }
        }
    }

    $results = @($checks | ForEach-Object { Invoke-Check $_ })
    foreach ($r in $results) { Write-Result $r $LogPath }

    # ٣. الإشعار على التغيّر بس
    $last   = Get-LastState -Path $StatePath
    $alerts = @(Get-Alert -Results $results -Last $last)
    foreach ($a in $alerts) {
        $line = '{0} [{1}] {2}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm'), $a.Kind, $a.Text
        Add-Content $AlertPath $line -Encoding utf8
    }
    $new = @{}; foreach ($r in $results) { $new[$r.Name] = $r.Ok }
    Save-State -State $new -Path $StatePath

    # ٤. تقليم اللوج كل دورة: بالأيام وبعدد السطور
    $keep = @(foreach ($l in [IO.File]::ReadLines($LogPath)) {
        try { if ([datetime](($l | ConvertFrom-Json).t) -ge (Get-Date).AddDays(-$config.KeepDays)) { $l } } catch { }
    })
    if ($keep.Count -gt $config.MaxLines) { $keep = $keep[-$config.MaxLines..-1] }
    Set-Content "$LogPath.tmp" $keep -Encoding utf8
    Move-Item "$LogPath.tmp" $LogPath -Force

    if (-not $Quiet) { $results | Format-Table -AutoSize Name, Ok, Value | Out-String -Stream | Where-Object { $_ } }
    exit $(if (@($results | Where-Object { -not $_.Ok }).Count) { 1 } else { 0 })
}
finally {
    $lock.Dispose()
}
~~~

التجربة كلها في فولدر تجربة: [[LOCALAPPDATA]] متحوّل للمعمل، والخدمة نسخة مزيّفة. [[Start-Service]] على خدمة حقيقية بيغيّر الجهاز ومحتاج أدمن، فـ [[$env:WATCH_STUB]] بيشاور على ملف بيعرّف [[Get-WatchService]] و [[Start-WatchService]] من جديد، وبيقرا الحالة من [[svc.json]]:

~~~powershell stub.ps1
# نسخة مزيّفة من الخدمة: حالتها في svc.json جنب الملف ده
$script:SvcFile = Join-Path (Split-Path $env:WATCH_STUB) 'svc.json'
function Get-WatchService([string]$Name) {
    $s = Get-Content $script:SvcFile -Raw | ConvertFrom-Json
    [pscustomobject]@{ Name = $Name; Status = $s.Status }
}
function Start-WatchService([string]$Name) {
    $s = Get-Content $script:SvcFile -Raw | ConvertFrom-Json
    if (-not $s.CanStart) { throw "Service '$Name' cannot be started (معمل)" }
    @{ Status = 'Running'; CanStart = $true } | ConvertTo-Json | Set-Content $script:SvcFile
}
~~~

وكل تشغيل من [[C:\]] بـ [[pwsh -NoProfile -NonInteractive -File <مسار كامل>]]، زي المهمة بالظبط:

~~~text الناتج (PowerShell 7.7)
--- كله تمام، من C:\  (كود 0)
  Name             Ok Value
  ----             -- -----
  مساحة C        True 47.4 GB فاضية
  خدمة الوقت     True Running
  فولدر الباك أب True C:\Windows
--- الخدمة وقعت ومش بتقوم  (كود 1)
  Name              Ok Value
  ----              -- -----
  مساحة C         True 47.4 GB فاضية
  خدمة الوقت     False Stopped (Start-Service فشل: Service 'W32Time' cannot be started (معمل))
  فولدر الباك أب  True C:\Windows
--- دورة تانية في نفس الساعة  (كود 1)
  Name              Ok Value
  ----              -- -----
  مساحة C         True 47.4 GB فاضية
  خدمة الوقت     False Stopped (اتجرّب من أقل من ساعة)
  فولدر الباك أب  True C:\Windows
--- اللوج: سطور الإصلاح
  إصلاح W32Time: Start-Service فشل: Service 'W32Time' cannot be started (معمل)
--- alerts.log
  <وقت> [وقع] خدمة الوقت: Stopped (Start-Service فشل: Service 'W32Time' cannot be started (معمل))
--- بعد ساعة والخدمة بتقوم
--- الإصلاح نجح  (كود 0)
  Name             Ok Value
  ----             -- -----
  مساحة C        True 47.4 GB فاضية
  خدمة الوقت     True Running
  فولدر الباك أب True C:\Windows
  <وقت> [رجع] خدمة الوقت: رجع تاني
--- نسخة تانية والأولى ماسكة القفل
شغالة بالفعل
  كود: 0
--- اللوج مبيعدّيش MaxLines = 20
  سطور اللوج بعد 8 دورات زيادة: 20
--- check-watch
شغالة: آخر تشغيل من 0 دقيقة
  كود: 0
~~~

نفس الناتج في 5.1، **بعد** تصليح واحد: أول تشغيل في 5.1 وقع في كل دورة بـ:

~~~text الناتج (PowerShell 5.1، النسخة اللي كان فيها الافتراضي جوه param)
Join-Path : Cannot bind argument to parameter 'Path' because it is an empty string.
At C:\Users\student\lab\watch\watch.ps1:5 char:38
+     [string]$ConfigPath = (Join-Path $PSScriptRoot 'checks.psd1'),
~~~

في 5.1، [[$PSScriptRoot]] فاضي جوه [[param()]] لما السكربت فيه [[[CmdletBinding()]]] ويتشغّل بـ [[-File]]. فالافتراضي اتنقل لسطر بعد [[param]]. ومن هنا كمان [[DataDir]] مبني من [[$env:LOCALAPPDATA]] مش من [[$PSScriptRoot]].

**الإصلاح مرة في الساعة**: [[repair.json]] فيه وقت آخر محاولة لكل خدمة. الدورة التانية لقت المحاولة من أقل من ساعة فمجرّبتش، وده بيمنع إن الأداة تفضل تحاول تشغّل خدمة بايظة كل دورة وتملا اللوج. والمحاولة نفسها بتتكتب في اللوج كسطر [[إصلاح W32Time]] عشان تعرف الصبح إن الأداة عملت حاجة.

**إشعار واحد بس**: «وقع» في الدورة اللي الإصلاح فشل فيها، والدورة التانية ساكتة، و «رجع» لما الإصلاح نجح. والإصلاح اللي نجح من أول مرة مكانش هيبلّغ خالص لأن الفحص رجع [[Ok]].

**القفل**: [[[IO.File]::Open(... 'None')]] بيفتح الملف ومبيسمحش لأي حد تاني يفتحه. النسخة التانية بترمي [[IOException]]، فبتطبع «شغالة بالفعل» وتخرج بـ ٠ (مش فشل، دي حالة طبيعية لو دورة طوّلت). و [[finally]] بيقفل الملف حتى لو حاجة رمت، و [[exit]] جوه [[try]] بيشغّل الـ [[finally]] برضه (جرّبته في 7.7 و 5.1: سكربت فيه [[try { 'جوه try'; exit 3 } finally { 'finally اتنفّذ' }]] طبع السطرين، وكود الخروج فضل [[3]]). ولو العملية ماتت خالص، ويندوز بيقفل الملف لوحده، فمفيش «قفل عالق» زي لو كنا بنعتمد على إن الملف موجود.

**[[.GetNewClosure()]]** على كل [[Run]]: من غيرها كل الفحوصات كانت هتقرا [[$c]] وقت التشغيل = آخر فحص في القايمة.

**التقليم كل دورة هنا** لأن [[MaxLines]] صغير (20 للتجربة)؛ في الحقيقة خليه 5000 أو اربطه بالحجم زي الدرس.

**المهمة المجدولة** (من التوثيق، متسجّلتش على جهاز التجربة): نفس [[setup-task.ps1]] بتاع درس ٤ بـ [[$tool]] = المسار الكامل لـ [[watch.ps1]] و [[-Quiet]]، وقبل [[Register-ScheduledTask]] سطر [[if (Test-TaskDefinition $task) { exit 1 }]] من تحدي درس ٤. ومهمة تانية كل ساعتين بتشغّل [[check-watch.ps1]] وبتبعت إشعار لو كودها ١.` },
        { lvl: 'فكرة', t: R`راقب الحاجة اللي تهمك`, what: R`فكّر في حاجة بتروح تتأكد منها بإيدك: سعر حاجة على موقع، مساحة فلاشة الباك أب، سيرفر لعبة، بطارية اللابتوب، شهادة SSL بتاعة موقعك قربت تخلص. اعمل لها فحوصات بنفس المحرّك، وانت اللي بتحدد إمتى تبقى «فاشلة».`, done: R`عندك ٣ فحوصات على الأقل من اختيارك بتشتغل كل ساعة، وإشعار واحد لكل تغيّر، ولوج بيتقلّم، وتقدر تفتح الجهاز الصبح وتعرف من [[Get-ScheduledTaskInfo]] واللوج إيه اللي حصل بالليل.`, ext: R`حوّل المحرّك لموديول (مشروع ٣) والفحوصات لملفات منفصلة، وخلي أي حد يزوّد فحص بملف [[.ps1]] في فولدر [[checks]] من غير ما يلمس الموديول.`, sol: R`ده مثال لتلات فحوصات اتعملت بنفس المحرّك لحاجات شخصية: بطارية اللابتوب، وسيرفر لعبة على الجهاز، وباك أب الصور على فلاشة. فحوصاتك انت هتبقى غيرهم، بس نفس الشكل:

~~~powershell
$checks = @(
    [pscustomobject]@{ Name = 'البطارية'; Run = {
        $b = Get-CimInstance Win32_Battery
        if (-not $b) { return [pscustomobject]@{ Ok = $true; Value = 'مفيش بطارية (جهاز مكتبي)' } }
        $pct = [int]$b.EstimatedChargeRemaining
        $onAc = $b.BatteryStatus -eq 2
        [pscustomobject]@{ Ok = $onAc -or $pct -ge 20; Value = "$pct% $(if ($onAc) { 'على الشاحن' } else { 'على البطارية' })" }
    } }
    [pscustomobject]@{ Name = 'سيرفر اللعبة'; Run = {
        $c = [System.Net.Sockets.TcpClient]::new()
        try { $ok = $c.ConnectAsync('127.0.0.1', $port).Wait(1000) -and $c.Connected } catch { $ok = $false } finally { $c.Dispose() }
        [pscustomobject]@{ Ok = $ok; Value = if ($ok) { 'البورت بيرد' } else { 'البورت مقفول' } }
    } }
    [pscustomobject]@{ Name = 'باك أب الصور'; Run = {
        $f = Get-ChildItem .\usb-backup -Filter *.zip | Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if (-not $f) { return [pscustomobject]@{ Ok = $false; Value = 'مفيش باك أب خالص' } }
        $d = [int]((Get-Date) - $f.LastWriteTime).TotalDays
        [pscustomobject]@{ Ok = $d -le 7; Value = "آخر واحد من $d يوم" }
    } }
)
~~~

في التجربة السيرفر [[TcpListener]] على بورت في الجهاز، والفلاشة فولدر فيه zip عمره يوم. ٣ دورات بـ [[Invoke-Check]] و [[Get-Alert]] و [[Save-State]]، والسيرفر بيقف بعد الأولى:

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1؛ نسبة البطارية اتشالت)
--- دورة ١
  True  البطارية: <n>% على الشاحن
  True  سيرفر اللعبة: البورت بيرد
  True  باك أب الصور: آخر واحد من 1 يوم
  إشعارات: مفيش
--- دورة ٢: السيرفر وقف
  True  البطارية: <n>% على الشاحن
  False سيرفر اللعبة: البورت مقفول
  True  باك أب الصور: آخر واحد من 1 يوم
  إشعارات: [وقع] سيرفر اللعبة
--- دورة ٣: لسه واقف
  True  البطارية: <n>% على الشاحن
  False سيرفر اللعبة: البورت مقفول
  True  باك أب الصور: آخر واحد من 1 يوم
  إشعارات: مفيش
~~~

**انت اللي بتحدد «فاشل» يعني إيه**، والقرارات هنا:

- البطارية فاشلة بس لو **على البطارية وتحت ٢٠٪**. على الشاحن بأي نسبة تمام، وإلا هتاخد إشعار كل ما تفصل الشاحن.
- جهاز من غير بطارية = تمام مش فاشل (الفحص مش بيخصه)، بس الـ [[Value]] بتقول ده صراحة.
- [[BatteryStatus -eq 2]] معناها «على الشاحن» في [[Win32_Battery]] (من توثيق الكلاس).
- البورت بمهلة ثانية بـ [[127.0.0.1]] مش [[localhost]] (فخ IPv6 من مشروع ٣).
- الباك أب ٧ أيام لأنه أسبوعي؛ فحص يومي كان هيبقى ١.

**وبعد كده**: حطهم في [[checks.psd1]] بتاع المشروع الكبير (نوع جديد [[Battery]] و [[Port]] في الـ [[switch]])، وسجّل المهمة، وتاني يوم الصبح [[Get-ScheduledTaskInfo -TaskName 'pc-watch']] و [[Get-Content watch.jsonl -Tail 20]] بيقولولك الليلة عدّت إزاي.` },
      ],
      n: R`الأداة دي بتشتغل وانت مش موجود، ودي المشكلة الحقيقية: مفيش حد يرد على سؤال، ومفيش شاشة، والمجلد الحالي مش بتاعك، ولو فشلت مش هتعرف. ٥ خطوات بتبني [[watch.ps1]] وبتواجه كل ده`,
      items: [
        {
          cmd: "مشروع ٤ — الفحوصات كبيانات",
          pre: ["ps/مشروع ٣ — سطّبه وخليه يتحمّل لوحده", "ps/try / catch", "ps/Get-Service", "ps/$LASTEXITCODE"],
          ref: [
            { t: "Microsoft Learn: about_Script_Blocks", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_script_blocks" },
            { t: "Microsoft Learn: about_Try_Catch_Finally", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_try_catch_finally" },
            { t: "Microsoft Learn: Get-PSDrive", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-psdrive" },
            { t: "Microsoft Learn: Get-Service", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service" },
          ],
          title: "قايمة فحوصات بدل if متشعبة، وفحص بيقع ميوقّعش الباقي",
          learn: R`تعرّف كل فحص كـ object فيه اسم و scriptblock، وتشغّلهم كلهم في لوب واحدة.`,
          out: R`جدول نتايج، وفحص بيرمي error بيبقى فحص **فاشل** مش سكربت واقع.`,
          use: {
            prog: R`الكود اللي بيشتغل على بيانات أسهل في التوسيع من الكود اللي فيه حالة لكل سيناريو. ضيف عنصر في القايمة = فحص جديد، من غير ما تلمس المحرّك.`,
            net: R`فحوصات السيرفر بتزيد مع الوقت. لو كل فحص [[if]] جديد في دالة طويلة، بعد عشرين فحص مش هتعرف تقراها.`,
            cs: R`فصل **المحرّك** عن **التعريف** هو نفس فكرة الـ interpreter: كود واحد بينفّذ، وبيانات بتوصف. والنتيجة إن إضافة سلوك مش بتحتاج تعديل كود.`,
          },
          desc: R`أول قرار في أي أداة بتفحص حاجات: تكتب الفحوصات إزاي؟

الطريقة السهلة إنك تكتب [[if]] لكل حاجة في دالة واحدة. وده بيشتغل مع تلاتة، وبيبقى مستحيل يتقري مع عشرين.

الطريقة اللي هنمشي عليها: **كل فحص object**، فيه اسم و [[Run]] اللي هو scriptblock بيرجّع [[Ok]] و [[Value]]. والمحرّك لوب واحدة بتشغّل الكل. تزوّد فحص جديد؟ عنصر في القايمة. الكود اللي بيشغّل ميتغيّرش.

وفيه حاجة تانية بتفرق أكتر لما الأداة تشتغل لوحدها: **فحص بيرمي error لازم ميوقّعش الباقي**. لو الخدمة اللي بتفحصها اتشالت، [[Get-Service]] هترمي. من غير [[try/catch]] حوالين كل فحص، الأداة هتقف عند أول مشكلة، وباقي الفحوصات مش هتتشغّل أصلًا. وانت مش موجود عشان تشوف.

فالمحرّك بيلفّ كل فحص في [[try/catch]]، والـ catch بيحوّل الـ error لـ **نتيجة فاشلة** فيها نص الـ error. النتيجة إن الأداة بتكمّل دايمًا وبترجّع صف لكل فحص.`,
          example: R`# watch.ps1
$script:Checks = @(
    [pscustomobject]@{
        Name = 'مساحة C'
        Run  = {
            $free = [math]::Round((Get-PSDrive C).Free / 1GB, 1)
            [pscustomobject]@{ Ok = $free -ge 20; Value = "$free GB فاضية" }
        }
    }
    [pscustomobject]@{
        Name = 'خدمة الوقت'
        Run  = {
            $s = Get-Service W32Time -ErrorAction Stop
            [pscustomobject]@{ Ok = $s.Status -eq 'Running'; Value = $s.Status }
        }
    }
)

function Invoke-Check {
    param([pscustomobject]$Check)
    $t0 = Get-Date
    try   { $r = & $Check.Run }
    catch { $r = [pscustomobject]@{ Ok = $false; Value = "error: $($_.Exception.Message)" } }
    [pscustomobject]@{
        PSTypeName = 'Watch.Result'
        Time  = $t0
        Name  = $Check.Name
        Ok    = [bool]$r.Ok
        Value = [string]$r.Value
        Ms    = [int]((Get-Date) - $t0).TotalMilliseconds
    }
}

$results = $script:Checks | ForEach-Object { Invoke-Check $_ }
$results | Format-Table -AutoSize Name, Ok, Value, Ms

$failed = @($results | Where-Object { -not $_.Ok })
exit $(if ($failed.Count -eq 0) { 0 } else { 1 })`,
          lines: [
            R`بيبدأ قايمة الفحوصات في متغير على مستوى السكربت ([[$script:]])، عشان أي دالة في الملف تشاور على نفس القايمة من غير لبس. و [[@( )]] هنا بتجمّع كل object مكتوب على سطر لوحده في مصفوفة، فمش محتاج فاصلة بين العناصر.`,
            R`أول فحص: [[pscustomobject]] قدام الـ hashtable بيحوّلها لـ object حقيقي بخصائص، وبيحافظ على ترتيب المفاتيح زي ما كتبتها. الـ hashtable العادية مكانتش هتدّيك [[$_.Name]] بنفس السهولة في الجدول.`,
            R`[[Name]] هو الاسم اللي هيظهر للبني آدم في جدول النتايج وفي اللوج. خليه قصير وواضح، لأنه هيبقى كمان المفتاح اللي بنفتكر بيه حالة الفحص في الدرس التالت.`,
            R`[[Run]] فيه كود، مش قيمة. الأقواس [[{ }]] بتعمل **scriptblock**: كود متخزّن مش بيتنفّذ دلوقتي، وبيستنى لحد ما المحرّك يقول «شغّل». لو كتبت الكود من غير أقواس، كان هيتنفّذ مرة واحدة وقت تعريف القايمة والنتيجة كانت هتتجمّد.`,
            R`[[Get-PSDrive C]] بيرجّع object الدرايف، و [[.Free]] المساحة الفاضية بالبايت. القسمة على [[1GB]] (ثابت في PowerShell = 1073741824) بتحوّلها جيجا، و [[Round(..., 1)]] بتقرّبها لرقم عشري واحد عشان تتقري.`,
            R`آخر سطر في الـ scriptblock هو اللي بيرجع منه. بيرجّع object فيه [[Ok]] (المقارنة [[-ge 20]] نفسها بترجّع True أو False) و [[Value]] (نص للبني آدم). ده **العقد**: كل فحص لازم يرجّع الشكل ده عشان المحرّك يعرف يتعامل معاه.`,
            R`بيقفل الـ scriptblock بتاع [[Run]].`,
            R`بيقفل الـ hashtable بتاعة الفحص الأول. والسطر اللي بعده بيبدأ فحص جديد من غير فاصلة، لأن [[@( )]] بتعتبر كل سطر عنصر.`,
            R`الفحص التاني بنفس الشكل بالظبط: [[Name]] و [[Run]]. وده كل المطلوب عشان تضيف فحص — المحرّك تحت مش هيتغيّر.`,
            R`اسم الفحص التاني، اللي هيظهر في الجدول واللوج. الاسم بالعربي عادي طالما الملف متحفوظ UTF-8.`,
            R`[[Run]] تاني: scriptblock جديد، مستقل عن الأول ومتغيراته مش بتختلط بيه.`,
            R`[[Get-Service W32Time]] بتجيب خدمة الوقت في ويندوز. لو الخدمة مش موجودة، [[Get-Service]] بترمي error من نوع non-terminating: بتطبعه بالأحمر وتكمّل، والـ catch مش بيشوفه. [[-ErrorAction Stop]] بتحوّله لـ terminating، فيطلع من الـ scriptblock ويوصل للـ catch اللي في المحرّك.`,
            R`نفس العقد. [[$s.Status]] مش نص، ده enum من نوع ServiceControllerStatus، و [[-eq 'Running']] بتشتغل لأن PowerShell بيحوّل النص للـ enum قبل المقارنة. وفي [[Value]] بيتحط الـ enum، والمحرّك هيحوّله لنص بعدين.`,
            R`بيقفل الـ scriptblock بتاع الفحص التاني.`,
            R`بيقفل الـ hashtable بتاعة الفحص التاني.`,
            R`بيقفل [[@( )]]: دلوقتي [[$script:Checks]] مصفوفة فيها فحصين.`,
            R`المحرّك: دالة بتاخد فحص واحد وترجّع نتيجة واحدة بشكل ثابت. كل الذكاء هنا، والفحوصات فوق مجرد بيانات.`,
            R`الـ parameter اللي هيشيل الفحص. خلي بالك إن [[pscustomobject]] كنوع parameter مش بيرفض حاجة (لو بعت رقم هيعدّي)، فهو هنا توضيح للي بيقرا أكتر منه حماية.`,
            R`[[Get-Date]] بتسجّل لحظة البداية في [[$t0]]. هنستخدمها مرتين: كوقت الفحص في النتيجة، وعشان نطرحها من الوقت في الآخر ونعرف الفحص أخد قد إيه.`,
            R`[[&]] (call operator) بتشغّل الـ scriptblock اللي في [[$Check.Run]]، واللي بيطلع منه بيتحط في [[$r]]. من غير [[&]]، [[$Check.Run]] لوحدها هترجّع الكود نفسه كـ object ومش هتشغّله. و [[&]] بتشغّله في scope جديد، فمتغيراته ([[$free]] و [[$s]]) مش بتسرّب للمحرّك.`,
            R`**أهم سطر**: لو الفحص رمى، الـ catch بيمسكه و [[$_]] هنا هو الـ ErrorRecord، و [[$_.Exception.Message]] نص الخطأ. بدل ما الأداة توقف، بنعمل نتيجة فاشلة بنفس العقد وفيها نص الـ error، فالدالة بتكمّل وباقي الفحوصات تتشغّل.`,
            R`بيبدأ object النتيجة الموحّد. كل فحص، مهما كان بيعمل إيه، بيطلع منه نفس الأعمدة دي، فالجدول واللوج والإشعار يقدروا يتعاملوا مع أي فحص.`,
            R`[[PSTypeName]] مفتاح خاص: مش بيبقى خاصية في الـ object، لكن بيضيف [[Watch.Result]] لأسماء الأنواع بتاعته. فايدته إنك بعدين تقدر تعرّف شكل عرض للنوع ده بـ [[Update-FormatData]]، أو تفرّق بيه نتايجك عن أي object تاني.`,
            R`[[Time]]: وقت بداية الفحص اللي سجّلناه في [[$t0]]. ده اللي هيتكتب في اللوج في الدرس الجاي.`,
            R`[[Name]]: اسم الفحص منقول من التعريف، عشان كل صف في النتيجة يتعرف جه من أنهي فحص.`,
            R`الـ cast لـ bool بيضمن إن [[Ok]] دايمًا True أو False. لو الفحص مرجّعش حاجة خالص، [[$r.Ok]] بتبقى [[$null]] والـ cast بيخليها False، فالفحص الفاضي بيتحسب فاشل. بس خلي بالك: النص [['False']] بيتحوّل True لأنه نص مش فاضي، فالفحص لازم يرجّع boolean حقيقي.`,
            R`الـ cast لـ string بيحوّل [[Value]] لنص مهما كان نوعه: الـ enum بتاع الخدمة بيبقى [[Running]]، و [[$null]] بتبقى نص فاضي. كده اللوج والجدول بيتعاملوا مع نوع واحد.`,
            R`[[(Get-Date) - $t0]] بيرجّع TimeSpan، و [[.TotalMilliseconds]] المدة كلها بالملي ثانية كرقم عشري. الـ cast لـ int بيقرّبه لأقرب رقم صحيح. العمود ده بيكشف الفحص البطيء لما الفحوصات تكتر.`,
            R`بيقفل object النتيجة. ولأنه آخر حاجة في الدالة ومش متخزّن في متغير، بيطلع للـ pipeline وده اللي الدالة بترجّعه.`,
            R`بيقفل دالة [[Invoke-Check]].`,
            R`المصفوفة بتتفرد في الـ pipeline، فـ [[ForEach-Object]] بتشوف كل فحص لوحده، و [[$_]] جوه الأقواس هو الفحص الحالي (object فيه [[Name]] و [[Run]]). [[Invoke-Check $_]] بيبعته للـ parameter [[-Check]] بالمكان، وكل النتايج بتتجمّع في [[$results]].`,
            R`[[Format-Table]] بيعرض النتايج جدول، و [[-AutoSize]] بيظبط عرض الأعمدة على المحتوى. والأسامي بعده هي الأعمدة اللي عايزها بالترتيب ده ([[Time]] مش ظاهرة). استخدمه للعرض بس في الآخر: ناتجه objects تنسيق، مش بيانات تقدر تفلترها بعده.`,
            R`[[Where-Object]] بيسيب النتايج اللي [[$_.Ok]] بتاعتها False. و [[@( )]] بتضمن إن [[$failed]] مصفوفة حتى لو الناتج عنصر واحد أو مفيش: في Windows PowerShell 5.1، object واحد من [[pscustomobject]] مالوش [[.Count]] أصلًا وبترجّع فاضي بدل 1.`,
            R`[[exit]] بيخرج من السكربت برقم: صفر لو مفيش فاشل، و 1 لو فيه. [[$( )]] بتسمح تحط [[if]] كتعبير جوه الأمر. اللي شغّل السكربت يشوف الرقم في [[$LASTEXITCODE]]، والـ Task Scheduler بيسجّله (درس ٥).`,
          ],
          try: R`اعمل الملف وشغّله. وبعدين ضيف فحص تالت جواه [[throw 'الملف مش موجود']] وشغّل تاني — المفروض يبان كصف فاشل والفحوصات التانية تكمّل. وبعدين شيل الـ [[try/catch]] وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`زوّد للقايمة فحص اسمه [[فولدر الباك أب]]: [[Ok]] بيبقى [[Test-Path]] على فولدر عندك، و [[Value]] المسار نفسه. وشغّل [[pwsh -File .\watch.ps1]] واطبع [[$LASTEXITCODE]].`, done: R`الجدول فيه ٣ صفوف والكود ٠. ولو غيّرت المسار لفولدر مش موجود، الصف ده بس بيبقى [[False]] والكود بيبقى ١، ومن غير ما تلمس [[Invoke-Check]] ولا اللوب.`, sol: R`الفحص الجديد عنصر زيادة في القايمة وبس. خليت مسار الفولدر parameter عشان أجرّب الحالتين من غير ما أعدّل الملف:

~~~powershell
# أول watch.ps1
param([string]$BackupDir = "$PSScriptRoot\backup")

$script:Checks = @(
    # ... مساحة C و خدمة الوقت زي ما هما
    [pscustomobject]@{
        Name = 'فولدر الباك أب'
        Run  = { [pscustomobject]@{ Ok = Test-Path $BackupDir; Value = $BackupDir } }
    }
)
~~~

~~~powershell
pwsh -NoProfile -File .\watch.ps1; "LASTEXITCODE: $LASTEXITCODE"
pwsh -NoProfile -File .\watch.ps1 -BackupDir 'D:\no-such-backup'; "LASTEXITCODE: $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)

Name             Ok Value
----             -- -----
مساحة C        True 47.5 GB فاضية
خدمة الوقت     True Running
فولدر الباك أب True C:\Users\student\lab\backup

LASTEXITCODE: 0

Name              Ok Value
----              -- -----
مساحة C         True 47.5 GB فاضية
خدمة الوقت      True Running
فولدر الباك أب False D:\no-such-backup

LASTEXITCODE: 1
~~~

في 5.1 (نفس الكود بـ [[powershell]] بدل [[pwsh]]) نفس الصفوف والأكواد، بس الجدول فيه مسافات زيادة في الآخر وسطر فاضي زيادة.

**مالمستش [[Invoke-Check]] ولا اللوب ولا سطر [[exit]]**: المحرّك بيلف على أي حاجة في [[$script:Checks]]، فالفحص الجديد اتشغّل واتحسب في كود الخروج لوحده. ده بالظبط معنى «الفحوصات بيانات».

**ليه [[$PSScriptRoot\backup]] مش [[.\backup]]؟** المهمة المجدولة ممكن تبدأ في أي فولدر (درس ٥). [[$PSScriptRoot]] فولدر السكربت نفسه مهما كنت واقف فين.

**الـ scriptblock شاف [[$BackupDir]]** لأنه متعرّف في نفس السكربت، و [[&]] بيشغّله في scope ابن بيقدر يقرا متغيرات اللي فوقه.` },
            { lvl: 'تطبيق', t: R`فحص حقيقي لأي حد بياخد باك أب: «آخر باك أب عمره أقل من ٢٤ ساعة». هات أحدث ملف في الفولدر بـ [[Sort-Object LastWriteTime -Descending | Select-Object -First 1]]، و [[Value]] تبقى «من كام ساعة».`, done: R`مع ملف جديد الصف تمام. ولما تغيّر وقت الملف بإيدك بـ [[(Get-Item f.zip).LastWriteTime = (Get-Date).AddDays(-2)]] الصف بيبقى فاشل و [[Value]] فيها حوالي ٤٨ ساعة. ولو الفولدر فاضي الصف فاشل برسالة مفهومة، مش error أحمر.`, sol: R`~~~powershell
$dir = '.\backup'
$check = [pscustomobject]@{
    Name = 'آخر باك أب'
    Run  = {
        $f = Get-ChildItem $dir -File | Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if (-not $f) { return [pscustomobject]@{ Ok = $false; Value = "مفيش ولا ملف في $dir" } }
        $h = [math]::Round(((Get-Date) - $f.LastWriteTime).TotalHours, 1)
        [pscustomobject]@{ Ok = $h -lt 24; Value = "$($f.Name) من $h ساعة" }
    }
}
Invoke-Check $check | Format-Table -AutoSize Name, Ok, Value      # الفولدر فاضي
'x' | Set-Content "$dir\f.zip"
Invoke-Check $check | Format-Table -AutoSize Name, Ok, Value      # ملف جديد
(Get-Item "$dir\f.zip").LastWriteTime = (Get-Date).AddDays(-2)
Invoke-Check $check | Format-Table -AutoSize Name, Ok, Value      # عمره يومين
~~~

~~~text الناتج (PowerShell 7.7، ونفس القيم في 5.1)

Name          Ok Value
----          -- -----
آخر باك أب False مفيش ولا ملف في .\backup


Name         Ok Value
----         -- -----
آخر باك أب True f.zip من 0 ساعة


Name          Ok Value
----          -- -----
آخر باك أب False f.zip من 48 ساعة
~~~

**الفولدر الفاضي**: [[Select-Object -First 1]] على ولا حاجة بيرجّع [[$null]]، فلو كملت كنت هتطرح [[$null.LastWriteTime]] من الوقت وتاخد error أحمر جوه الفحص ([[Invoke-Check]] كان هيمسكه ويكتب «error: ...»، بس الرسالة مش مفهومة). الـ [[return]] بدري برسالة بتاعتك أوضح بكتير للي هيقرا الصبح.

**[[(Get-Date) - $f.LastWriteTime]]** بيدّي [[TimeSpan]]، و [[.TotalHours]] الساعات بكسورها (مش [[.Hours]] اللي بترجع من ٠ لـ ٢٣ بس وكانت هتقول ٠ لملف عمره يومين). عشان كده يومين طلعوا [[48]].

**[[Sort-Object LastWriteTime -Descending]]** مش [[CreationTime]]: لو برنامج الباك أب بيكتب فوق نفس الملف كل يوم، وقت الإنشاء بيفضل قديم ووقت التعديل هو اللي بيتغيّر.` },
            { lvl: 'تحدي', t: R`زوّد لكل فحص [[Level]] بقيمة [[crit]] أو [[warn]]: الـ warn الفاشل يتطبع بس كود الخروج يبقى ٢، والـ crit الفاشل يخلّي الكود ١ حتى لو فيه warn كمان. وجرّب فحص نسيت فيه ترجّع object خالص.`, done: R`warn فاشل لوحده → [[$LASTEXITCODE]] = ٢. crit فاشل (مع warn أو من غيره) → ١. كله تمام → ٠. والفحص اللي مرجّعش حاجة بيطلع فاشل مش ناجح، لأن [[$null]] لما يتحوّل لـ bool بيبقى [[False]]، وتقدر تشرح ليه ده الاختيار الآمن.`, sol: R`كل فحص بقى ليه [[Level]]، والحساب في دالة واحدة:

~~~powershell
function Get-ExitCode {
    param([array]$Results)
    $bad = @($Results | Where-Object { -not $_.Ok })
    if (@($bad | Where-Object Level -eq 'crit').Count) { return 1 }
    if ($bad.Count) { return 2 }
    0
}
~~~

و [[Invoke-Check]] بيرجّع object من غير [[Level]]، فبنزوّده على النتيجة من الفحص:

~~~powershell
$results = $script:Checks | ForEach-Object { Invoke-Check $_ | Add-Member Level $_.Level -PassThru }
exit (Get-ExitCode $results)
~~~

جرّبت الأربع حالات بفحصين ([[مساحة C]] crit و [[الباك أب]] warn)، وفحص نسي يرجّع object:

~~~powershell
$forgot = [pscustomobject]@{ Name = 'نسيت'; Level = 'crit'; Run = { $x = 5 } }
$r = Invoke-Check $forgot | Add-Member Level 'crit' -PassThru
"Ok = $($r.Ok)  Value = '$($r.Value)'  الكود = $(Get-ExitCode @($r))"
"[bool]$__bt$null = $([bool]$null)"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
كله تمام         -> 0
warn فاشل لوحده  -> 2
crit فاشل لوحده  -> 1
crit و warn      -> 1
Ok = False  Value = ''  الكود = 1
[bool]$null = False
~~~

**الترتيب في [[Get-ExitCode]] هو اللي بيدّي الأولوية**: بنسأل عن crit الأول، فلو فيه crit فاشل بنرجع ١ حتى لو فيه warn كمان. لو سألت عن [[$bad.Count]] الأول كانت الحالة الرابعة هتطلع ٢ وتخبّي المشكلة الخطيرة.

**ليه ٢ للـ warn؟** الـ Task Scheduler بيسجّل الرقم في [[LastTaskResult]] (درس ٥)، فتعرف من غير ما تفتح اللوج: ٠ تمام، ٢ فيه حاجة تبص عليها، ١ فيه مشكلة.

**الفحص اللي نسي**: [[$x = 5]] مبيطلّعش حاجة على الـ pipeline، فـ [[$r]] جوه [[Invoke-Check]] بقى [[$null]]، و [[$null.Ok]] = [[$null]]، و [[[bool]$null]] = [[False]]. يعني الفحص اتحسب **فاشل**. ده الاختيار الآمن: فحص مكسور بيرجّع ولا حاجة لازم يزعجك، مش يتحسب «تمام» ويسكت للأبد وانت فاكر إن كله بيتراقب.` },
          ],
          flag: "script",
          deep: {
            why: R`أدوات الفحص بتكبر. تبدأ بتلاتة وتوصل لعشرين. لو كل فحص [[if]] في دالة، كل إضافة بتبقى تعديل في كود شغّال. ولو فحص واحد بيرمي بيوقّف الباقي، الأداة بتبقى أضعف من أضعف فحص فيها.`,
            how: R`الـ scriptblock [[{ ... }]] نوع في PowerShell، زي النص والرقم. بتخزّنه في متغير أو في property، وبيتشغّل لما تنادي [[&]] أو [[.Invoke()]].

الفرق بين [[&]] و [[.]]: [[& $block]] بيشغّله في scope جديد، و [[. $block]] بيشغّله في scope الحالي (فمتغيراته بتفضل). هنا [[&]] هي الصح: كل فحص معزول.

[[-ErrorAction Stop]] بتحوّل الـ non-terminating error لـ terminating، وده اللي بيخلي [[try/catch]] يمسكها. من غيرها [[Get-Service]] بتطبع error أحمر وتكمّل، والـ catch مش هيشتغل، و [[$r]] هتفضل فاضية.

[[PSTypeName]] جوه [[pscustomobject]] بتدّي الـ object نوع تقدر تستهدفه بـ [[Update-FormatData]] عشان يتعرض بشكل معيّن من غير [[Format-Table]] في كل مرة.

و [[@( )]] حوالي [[Where-Object]] ضرورية: لو الناتج عنصر واحد، PowerShell بيفرده فمش هيبقى مصفوفة، و [[.Count]] هترجّع [[1]] لو كان نص بس هتفشل في حالات تانية. نفس الفخ اللي قابلناه في مشروع ٢.`,
            when: R`أي أداة بتعمل نفس العملية على مجموعة حاجات مختلفة: فحوصات، أو خطوات نشر، أو قواعد تحقق.`,
            mistakes: R`تكتب [[$Check.Run]] من غير [[&]] فتطبع الكود بدل ما تشغّله. أو تنسى [[-ErrorAction Stop]] فالـ catch ميشتغلش. أو تحط [[try/catch]] حوالين اللوب كلها بدل كل فحص، فأول فشل يوقّف الباقي. أو تنسى [[@( )]] فتقع في فرد المصفوفة.`
          },
          teach: R`## القرار: فحوصات مكتوبة ولا فحوصات متخزّنة

~~~powershell الطريقة اللي بتكبر وحش
function Test-All {
    if ((Get-PSDrive C).Free / 1GB -lt 20) { Write-Host 'المساحة قليلة' }
    if ((Get-Service W32Time).Status -ne 'Running') { Write-Host 'الخدمة واقفة' }
    # ... وبعد شهر: ١٨ if تانيين
}
~~~

~~~powershell الطريقة اللي هنمشي عليها
$script:Checks = @(
    [pscustomobject]@{ Name = 'مساحة C';    Run = { ... } }
    [pscustomobject]@{ Name = 'خدمة الوقت'; Run = { ... } }
)
~~~

الفرق مش شكلي. في الأولى، كل فحص جديد = تعديل في كود شغّال، ومفيش مكان واحد تشوف منه كل الفحوصات. في التانية، الفحوصات **بيانات**، والكود اللي بيشغّلها ثابت.

---

## ١. الـ scriptblock: كود متخزّن

~~~powershell PowerShell 7.7
$block = { 2 + 2 }
$block          # بيطبع الكود نفسه
& $block        # بيشغّله
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
 2 + 2
4
~~~

ده اللي بيخلي [[Run]] يشتغل: هو مش قيمة، ده كود مستني.

> [[&]] بتشغّل في scope جديد، و [[.]] بتشغّل في الـ scope الحالي. هنا عايزين كل فحص معزول، يبقى [[&]].

---

## ٢. العقد: كل فحص بيرجّع [[Ok]] و [[Value]]

~~~powershell شكل أي فحص
Run = {
    # اعمل اللي انت عايزه
    [pscustomobject]@{ Ok = <شرط>; Value = '<وصف للبني آدم>' }
}
~~~

[[Ok]] للكود، و [[Value]] للراجل اللي هيقرا. لازم الاتنين: من غير [[Value]] هتبص على اللوج وتلاقي «فشل» من غير ما تعرف فشل في إيه.

---

## ٣. المحرّك، وأهم ٣ سطور فيه

~~~powershell watch.ps1
function Invoke-Check {
    param([pscustomobject]$Check)
    $t0 = Get-Date
    try   { $r = & $Check.Run }
    catch { $r = [pscustomobject]@{ Ok = $false; Value = "error: $($_.Exception.Message)" } }
    [pscustomobject]@{
        Time = $t0; Name = $Check.Name
        Ok = [bool]$r.Ok; Value = [string]$r.Value
        Ms = [int]((Get-Date) - $t0).TotalMilliseconds
    }
}
~~~

الـ [[catch]] هو الحتة المهمة. من غيره، فحص واحد بيرمي بيوقّف الأداة كلها — وانت نايم.

---

## ٤. التجربة الحقيقية

حطيت فحص تالت بيرمي عمدًا:

~~~powershell الفحص التالت
[pscustomobject]@{ Name = 'فحص بيقع'; Run = { throw 'الملف مش موجود' } }
~~~

~~~text الناتج (اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7)
Name          Ok Value                  Ms
----          -- -----                  --
مساحة C     True 47.5 GB فاضية         246
خدمة الوقت  True Running                17
فحص بيقع   False error: الملف مش موجود  17

فشل: 1 من 3
~~~

وفي 5.1 نفس الصفوف (الأرقام بتاعة [[Ms]] كانت [[175]] و [[9]] و [[7]]).

**بص على السطر التالت:** الفحص اللي رمى بقى **صف فاشل** في الجدول، مش سكربت واقع. والفحوصات اللي قبله اتشغّلت عادي.

وعمود [[Ms]] مش زينة: [[246]] للمساحة مقابل [[17]] للخدمة. لما يبقى عندك ٢٠ فحص وواحد بياخد ٣ تواني، العمود ده هو اللي هيقولك مين.

---

## ٥. كود الخروج

~~~powershell آخر سطر
$failed = @($results | Where-Object { -not $_.Ok })
exit $(if ($failed.Count -eq 0) { 0 } else { 1 })
~~~

[[@( )]] ضرورية: من غيرها، لو النتيجة الفاشلة واحدة بس، PowerShell بيفردها ومش هتبقى مصفوفة. نفس فخ مشروع ٢.

وكود الخروج ده مش زينة كمان — الـ Task Scheduler بيسجّله، وهو اللي هيقولك الأداة لقت حاجة ولا لأ من غير ما تفتح اللوج (درس ٥).

~~~text اتشغّل فعلًا
LASTEXITCODE: 1
~~~

---

## الخلاصة

- الفحوصات **بيانات**: object فيه [[Name]] و [[Run]]؛ المحرّك ثابت.
- [[&]] بتشغّل الـ scriptblock؛ من غيرها بتطبعه.
- [[try/catch]] حوالي **كل فحص**، مش حوالي اللوب.
- [[-ErrorAction Stop]] عشان الـ catch يشتغل أصلًا.
- [[@( )]] قبل [[.Count]]، دايمًا.
- كود خروج معبّر: الجدولة بتقراه.`,
          sol: R`الفحص التالت اللي بيرمي عمدًا، والناتج الحقيقي. لاحظ إنه بقى صف فاشل والفحوصات التانية كمّلت، وإن كود الخروج طلع ١.`,
          solCode: R`[pscustomobject]@{ Name = 'فحص بيقع'; Run = { throw 'الملف مش موجود' } }

# الناتج (اتشغّل فعلًا على ويندوز 11 و PowerShell 7.7):
# Name          Ok Value                  Ms
# ----          -- -----                  --
# مساحة C     True 47.5 GB فاضية         246
# خدمة الوقت  True Running                17
# فحص بيقع   False error: الملف مش موجود  17
#
# فشل: 1 من 3
# LASTEXITCODE: 1`
        },

        {
          cmd: "مشروع ٤ — لوج بيتقلّم لوحده",
          pre: ["ps/مشروع ٤ — الفحوصات كبيانات", "ps/ConvertFrom-Json", "ps/Set-Content / Add-Content", "ps/مشروع ٢ — التصميم والتخزين"],
          ref: [
            { t: "Microsoft Learn: ConvertTo-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertto-json" },
            { t: "Microsoft Learn: ConvertFrom-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json" },
            { t: "Microsoft Learn: Add-Content", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/add-content" },
            { t: "Microsoft Learn: Move-Item", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/move-item" },
          ],
          title: "JSONL: سطر لكل نتيجة، والقديم بيتشال",
          learn: R`تكتب كل نتيجة كسطر JSON، وتشيل الأقدم من مدة معيّنة بكتابة ذرّية.`,
          out: R`لوج تقدر تقراه بالكود، وبيقف عند حجم ثابت مهما طالت المدة.`,
          use: {
            prog: R`JSONL (سطر JSON لكل حدث) هو شكل اللوج القياسي في أي نظام حديث: بتضيف في الآخر، وبتقراه سطر سطر من غير ما تحمّل الملف كله.`,
            net: R`لوج بيكبر لحد ما يملا القرص هو سبب حقيقي لتعطّل سيرفرات. التقليم مش رفاهية.`,
            cs: R`الـ append-only log فكرة أساسية: الكتابة رخيصة لأنها في الآخر بس، والقراية بتحصل بترتيب زمني طبيعي. نفس مبدأ الـ WAL في قواعد البيانات.`,
          },
          desc: R`الأداة هتشتغل كل ساعة، وانت مش هتبقى قاعد. اللوج هو الشاهد الوحيد على اللي حصل.

وفيه قرارين:

**الشكل.** لو كتبت نص عادي، هتحتاج regex عشان تقراه تاني. لو كتبت JSON واحد كبير، كل كتابة هتحتاج تقرا الملف كله وتعيد كتابته. الحل الوسط اسمه **JSONL**: كل سطر object JSON لوحده. بتضيف سطر في الآخر (رخيص)، وبتقراه سطر سطر وتحوّل كل واحد بـ [[ConvertFrom-Json]].

**التقليم.** الأداة بتشتغل ٢٤ مرة في اليوم × ٣ فحوصات = ٧٢ سطر يوميًا. بعد سنة، ٢٦ ألف سطر. مش كارثة، بس خليك متعود: أي ملف بيكبر لوحده محتاج حد يقلّمه.

والتقليم مش «امسح من الأول». الملف نص، فلازم تقراه وتكتب الباقي. والكتابة دي خطرة: لو الجهاز قفل في النص، اللوج يروح. فبنكتب في ملف [[.tmp]] وبعدين [[Move-Item -Force]] — نفس الكتابة الذرّية اللي عملناها في مشروع ٢.

وحاجة أخيرة: **السطر التالف**. ممكن تلاقي سطر مش JSON (الجهاز قفل في نص الكتابة). التقليم بيلفّ التحويل في [[try/catch]]، واللي مش بيتقري بيتشال.`,
          example: R`# watch.ps1
function Write-Result {
    param([pscustomobject]$Result, [string]$Path)
    $dir = Split-Path -Parent $Path
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir -Force | Out-Null }
    $line = $Result |
        Select-Object @{n='t';e={$_.Time.ToString('o')}}, @{n='name';e={$_.Name}},
                      @{n='ok';e={$_.Ok}}, @{n='value';e={$_.Value}} |
        ConvertTo-Json -Compress -Depth 3
    Add-Content -Path $Path -Value $line -Encoding utf8
}

function Limit-Log {
    param([string]$Path, [int]$KeepDays)
    if (-not (Test-Path $Path)) { return }
    $cut  = (Get-Date).AddDays(-$KeepDays)
    $keep = foreach ($l in [IO.File]::ReadLines((Resolve-Path $Path).Path)) {
        try { if ([datetime](($l | ConvertFrom-Json).t) -ge $cut) { $l } }
        catch { }
    }
    $tmp = "$Path.tmp"
    Set-Content -Path $tmp -Value $keep -Encoding utf8
    Move-Item -Path $tmp -Destination $Path -Force
}`,
          lines: [
            R`[[Write-Result]] بتاخد نتيجة فحص واحدة (من [[Invoke-Check]] في الدرس اللي فات) وتضيفها سطر في آخر ملف اللوج. دالة لوحدها عشان كل مكان بيكتب لوج يكتب بنفس الشكل بالظبط.`,
            R`الـ parameters: [[$Result]] الـ object اللي فيه [[Time]] و [[Name]] و [[Ok]] و [[Value]]، و [[$Path]] مسار ملف اللوج. ابعت مسار كامل: المهمة المجدولة مش هتبقى واقفة في فولدرك.`,
            R`[[Split-Path -Parent]] بتشيل اسم الملف وترجّع الفولدر اللي فيه، من غير ما تلمس الديسك. خلي بالك: لو [[$Path]] اسم ملف بس من غير فولدر، الناتج بيبقى نص فاضي، والسطر اللي بعده هيفشل.`,
            R`لو الفولدر مش موجود ([[-not (Test-Path $dir)]])، اعمله. [[-Force]] بتعمل الفولدرات اللي فوقه كمان ومش بتزعق لو اتعمل في نفس اللحظة. و [[Out-Null]] بتبلع الـ DirectoryInfo اللي [[New-Item]] بيرجّعه، عشان ميطلعش في ناتج الدالة.`,
            R`بيبدأ pipeline متقسّم على كذا سطر: الـ [[|]] في آخر السطر بيقول لـ PowerShell إن الأمر لسه مكمّل. النتيجة بتدخل الـ pipeline كـ object، وآخر ناتج هيتخزّن في [[$line]].`,
            R`[[Select-Object]] بأعمدة محسوبة: [[@{n=..;e=..}]] فيها [[n]] اسم العمود الجديد و [[e]] scriptblock بيحسب قيمته، و [[$_]] جواه هو النتيجة الداخلة. أسامي قصيرة صغيرة بتخلي اللوج أصغر. و [[ToString('o')]] بتكتب التاريخ نص ISO كامل بالـ offset: بنكتبه نص بإيدنا لأن ConvertTo-Json في 5.1 كان هيكتبه [[\/Date(...)\/]] اللي محدش بيفهمه.`,
            R`باقي الحقول بنفس الطريقة: [[ok]] من [[$_.Ok]] و [[value]] من [[$_.Value]]. والـ [[|]] في الآخر بيبعت الـ object الجديد (فيه الأربع أعمدة دول بس) للسطر اللي بعده.`,
            R`[[ConvertTo-Json]] بتحوّل الـ object لنص JSON. [[-Compress]] بتشيل المسافات والسطور الجديدة فيطلع **سطر واحد**، وده شرط JSONL: من غيرها كل نتيجة هتتكتب على ٦ سطور. و [[-Depth 3]] بتحدّد العمق صراحة بدل الافتراضي ٢.`,
            R`[[Add-Content]] بتفتح الملف وتكتب السطر في آخره وتقفله، وبتعمل الملف لو مش موجود. دي العملية الرخيصة: مش بتقرا اللي قبلها. و [[-Encoding utf8]] عشان العربي يتكتب صح؛ في 5.1 ده بيحط BOM في أول الملف بس، وفي 7 من غير BOM، والاتنين بيتقروا عادي.`,
            R`بيقفل [[Write-Result]].`,
            R`[[Limit-Log]] بتشيل السطور الأقدم من عدد أيام معيّن. مفصولة عن الكتابة عشان متشتغلش كل دورة (القسم الرابع في الشرح).`,
            R`[[$Path]] مسار اللوج، و [[$KeepDays]] كام يوم نحتفظ بيهم. الـ [[int]] بيحوّل أي حاجة تتبعت لرقم صحيح، فلو حد كتب [[-KeepDays 'abc']] هياخد error واضح من الأول بدل نتيجة غريبة.`,
            R`لو اللوج مش موجود أصلًا (أول تشغيل)، مفيش حاجة تتقلّم، فـ [[return]] بتخرج من الدالة بدري. من غيره [[ReadLines]] تحت كانت هترمي «Could not find file».`,
            R`[[(Get-Date).AddDays(-$KeepDays)]] بيرجع ورا بالعدد ده من الأيام. أي سطر وقته قبل [[$cut]] ده هيتشال، وأي سطر بعده هيتساب.`,
            R`[[foreach]] هنا **تعبير**: أي حاجة بتطلع جوه اللوب بتتجمّع في [[$keep]] لوحدها. و [[ReadLines]] بتقرا سطر سطر بدل ما تحمّل الملف كله في الذاكرة. خلي بالك إنها من .NET، فالمسار النسبي بيتحسب من فولدر العملية مش من [[$PWD]] بتاع PowerShell (جرّبناها: [[.\watch.jsonl]] اتدوّر عليه في فولدر تاني و «Could not find file»)، عشان كده [[(Resolve-Path $Path).Path]] بيحوّله لمسار كامل قبل ما يوصلها.`,
            R`كل سطر بيتحوّل من JSON لـ object، و [[.t]] وقته. لو الوقت بعد [[$cut]] أو يساويه، [[$l]] لوحده بيطلع للـ pipeline فيتجمّع في [[$keep]]. والتحويل بالـ cast لـ datetime مش بـ [[Parse]] عن قصد: في PowerShell 7 [[ConvertFrom-Json]] بيحوّل [[t]] لـ DateTime لوحده، و [[Parse]] كان هيرجّعه نص بصيغة شهر/يوم ويقراه بلغة الجهاز. جرّبناه على en-GB و ar-EG: [[Parse]] شال السطور السليمة، والـ cast سابها صح في 5.1 و 7.`,
            R`[[catch]] فاضي **عن قصد**: أي سطر مش JSON (اتكتب نصه والجهاز قفل) بيرمي في [[ConvertFrom-Json]]، فمش بيطلع حاجة والسطر بيتشال. من غير الـ try/catch، سطر تالف واحد كان هيوقّف التقليم كله.`,
            R`بيقفل اللوب. دلوقتي [[$keep]] فيها السطور اللي هتتساب كنصوص زي ما هي (مش objects)، فهتتكتب بنفس شكلها الأصلي.`,
            R`اسم الملف المؤقت: نفس المسار وفي آخره [[.tmp]]، فبيبقى في نفس الفولدر ونفس الدرايف. ده مهم عشان النقل بعد كده يبقى إعادة تسمية سريعة مش نسخ.`,
            R`[[Set-Content]] بتكتب السطور الباقية في الملف المؤقت وبتمسح أي حاجة كانت فيه. لو كل السطور اتشالت و [[$keep]] فاضية، بيتعمل ملف فاضي من غير error.`,
            R`[[Move-Item -Force]] بيحط الملف الجديد مكان الأصلي، و [[-Force]] هي اللي بتسمح يكتب فوق ملف موجود. الفكرة إن الأصلي مش بيتلمس غير بعد ما الجديد اتكتب كامل: لو الجهاز قفل وانت بتكتب الـ [[.tmp]]، اللوج القديم لسه سليم.`,
            R`بيقفل [[Limit-Log]].`,
          ],
          try: R`اكتب سطور بتواريخ قديمة (استخدم [[(Get-Date).AddDays(-40)]])، وزوّد سطر مش JSON بإيدك، وشغّل [[Limit-Log]] بـ [[-KeepDays 14]] وعدّ السطور قبل وبعد.`,
          practice: [
            { lvl: 'سريع', t: R`نادِ [[Write-Result]] تلات مرات بنتايج مختلفة، وبعدين [[Get-Content .\watch.jsonl | ConvertFrom-Json | Format-Table]].`, done: R`الملف فيه ٣ سطور بالظبط (كل object في سطر واحد بفضل [[-Compress]])، والجدول فيه ٣ صفوف بالأعمدة [[t]] و [[name]] و [[ok]] و [[value]].`, sol: R`~~~powershell
foreach ($x in @(@('مساحة C', $true, '37.1 GB فاضية'), @('خدمة الوقت', $true, 'Running'), @('فولدر الباك أب', $false, 'D:\backup'))) {
    $r = [pscustomobject]@{ Time = Get-Date; Name = $x[0]; Ok = $x[1]; Value = $x[2] }
    Write-Result -Result $r -Path .\watch.jsonl
}
"عدد السطور: " + @(Get-Content .\watch.jsonl).Count
Get-Content .\watch.jsonl -Encoding utf8
Get-Content .\watch.jsonl -Encoding utf8 | ConvertFrom-Json | Format-Table name, ok, value
~~~

~~~text الناتج (PowerShell 7.7، والوقت اتشال من السطور)
عدد السطور: 3
{"t":"<وقت>","name":"مساحة C","ok":true,"value":"37.1 GB فاضية"}
{"t":"<وقت>","name":"خدمة الوقت","ok":true,"value":"Running"}
{"t":"<وقت>","name":"فولدر الباك أب","ok":false,"value":"D:\\backup"}

name              ok value
----              -- -----
مساحة C         True 37.1 GB فاضية
خدمة الوقت      True Running
فولدر الباك أب False D:\backup
~~~

نفس الناتج في 5.1. عمود [[t]] موجود، بس مطبعتهوش في الجدول عشان الوقت بيتغيّر كل تشغيل؛ [[Format-Table t, name, ok, value]] بيطبعه.

**٣ نداءات = ٣ سطور** بفضل [[-Compress]]. من غيرها كل object كان هيتكتب على ٦ سطور، و [[Get-Content | ConvertFrom-Json]] سطر سطر كان هيقع على أول سطر لأنه [[{]] لوحده.

**[[D:\\backup]] في الملف**: الـ backslash في JSON لازم يتكتب مرتين. و [[ConvertFrom-Json]] رجّعه واحدة في الجدول. يعني متدوّرش في الملف بـ [[Select-String 'D:\backup']]؛ اقراه كـ objects.

**[[Get-Content | ConvertFrom-Json]] على طول** اشتغل لأن كل سطر object كامل، فـ [[ConvertFrom-Json]] بياخدهم واحد واحد.` },
            { lvl: 'تطبيق', t: R`اسأل اللوج سؤال حقيقي: «كل فحص وقع كام مرة آخر ٢٤ ساعة؟». اقرا سطر سطر جوه [[try]] (زي [[Limit-Log]])، وفلتر بـ [[Where-Object]] على [[t]] و [[ok]]، وبعدين [[Group-Object name]].`, done: R`لو كتبت بإيدك ٣ نتايج فاشلة لـ [[مساحة C]] من النهارده وواحدة من ٣ أيام، الناتج [[مساحة C]] بعدد ٣ مش ٤. وسطر تالف في نص الملف مبيوقّعش التقرير.`, sol: R`~~~powershell
$cut = (Get-Date).AddHours(-24)
$bad = 0
$rows = foreach ($l in Get-Content .\watch.jsonl -Encoding utf8) {
    try { $l | ConvertFrom-Json -ErrorAction Stop } catch { $bad++ }
}
$rows | Where-Object { [datetime]$_.t -ge $cut -and -not $_.ok } |
    Group-Object name | Sort-Object Count -Descending | Format-Table Count, Name -AutoSize
"سطور تالفة اتعدّت: $bad"
~~~

اللوج التجريبي: ٣ فشل لـ [[مساحة C]] في آخر ٣ ساعات، وواحد من ٣ أيام، وفشل لـ [[خدمة الوقت]] من ٤ ساعات، ونجاح ليها من ٥ ساعات، وسطر مقطوع في النص ([[{"t":"2026-12-23T1]]):

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
سطور الملف: 7

Count Name
----- ----
    3 مساحة C
    1 خدمة الوقت

سطور تالفة اتعدّت: 1
~~~

**٣ مش ٤**: السطر اللي من ٣ أيام وقع برّه [[$cut]]. والنجاح بتاع الخدمة اتشال بـ [[-not $_.ok]].

**[[try]] حوالين كل سطر لوحده** مش حوالين الـ pipeline كله: لو حطيت [[Get-Content | ConvertFrom-Json]] كله جوه [[try]] واحد، أول سطر تالف كان هيوقّف القراية والسطور اللي بعده مكانتش هتتحسب. و [[-ErrorAction Stop]] بيضمن إن أي error من [[ConvertFrom-Json]] يروح للـ [[catch]]، فالعدّاد [[$bad]] طلع ١ والتقرير كمّل.

**[[[datetime]$_.t]]**: الوقت مكتوب بصيغة [[o]]، فالتحويل بيشتغل في أي لغة جهاز. وفي 7، [[ConvertFrom-Json]] ممكن يكون حوّله لتاريخ لوحده، والـ cast مبيضرّش.` },
            { lvl: 'تحدي', t: R`زوّد [[Limit-Log]] بـ [[-MaxLines]]: بعد تقليم الأيام، لو لسه أكتر من العدد ده احتفظ بالأحدث بس. وشغّل التقليم مرتين ورا بعض. وبعدين جرّب [[-KeepDays 0]] على لوج كله قديم في [[pwsh]] وفي [[powershell]]، وبص على [[(Get-Item .\watch.jsonl).Length]].`, done: R`التشغيل التاني بيسيب نفس عدد السطور بالظبط، ومفيش ملف [[.tmp]] فاضل. ومع [[-MaxLines 2]] بيفضل آخر سطرين. ولما كل السطور تتشال: الحجم في 7 بيبقى [[0]]، وفي 5.1 بيبقى [[3]] بايت، ودول الـ BOM اللي 5.1 بيحطه مع [[-Encoding utf8]].`, sol: R`~~~powershell
function Limit-Log {
    param([string]$Path, [int]$KeepDays, [int]$MaxLines = 0)
    if (-not (Test-Path $Path)) { return }
    $full = (Resolve-Path $Path).Path
    $cut  = (Get-Date).AddDays(-$KeepDays)
    $keep = @(foreach ($l in [IO.File]::ReadLines($full)) {
        try { if ([datetime](($l | ConvertFrom-Json).t) -ge $cut) { $l } }
        catch { }
    })
    if ($MaxLines -gt 0 -and $keep.Count -gt $MaxLines) { $keep = $keep[-$MaxLines..-1] }
    $tmp = "$full.tmp"
    Set-Content -Path $tmp -Value $keep -Encoding utf8
    Move-Item -Path $tmp -Destination $full -Force
}
~~~

التجربة: لوج فيه سطور عمرها 20 و 10 و 5 و 3 و 1 و 0 يوم:

~~~powershell
Limit-Log .\watch.jsonl -KeepDays 14
Limit-Log .\watch.jsonl -KeepDays 14
Get-ChildItem . -Filter *.tmp
Limit-Log .\watch.jsonl -KeepDays 14 -MaxLines 2
# لوج كله قديم (5 و 3 أيام)
Limit-Log .\watch.jsonl -KeepDays 0
(Get-Item .\watch.jsonl).Length
~~~

~~~text الناتج (PowerShell 7.7)
قبل: 6
بعد أول تقليم: 5
بعد تاني تقليم: 5
ملفات .tmp: 0
مع -MaxLines 2: عمره 1 يوم | عمره 0 يوم
--- كله قديم و -KeepDays 0
السطور: 0   الحجم: 0 بايت
~~~

~~~text الناتج (PowerShell 5.1، السطر الأخير بس اختلف)
السطور: 0   الحجم: 3 بايت
~~~

**التشغيل التاني نفس العدد**: التقليم بيشيل اللي أقدم من الحد وبس، فلو مفيش حاجة عدّت الحد مفيش حاجة تتشال. ده اسمه idempotent، ومهم لأن الأداة بتقلّم مرة كل كام دورة ومش عارفة إمتى آخر مرة.

**[[$keep[-$MaxLines..-1]]]** بياخد آخر N عنصر (الأرقام السالبة بتعد من الآخر). والسطور مكتوبة بالترتيب، فالآخر = الأحدث. و [[@( )]] حوالين الـ foreach ضرورية: لو فضل سطر واحد، [[$keep]] كان هيبقى string و [[$keep[-2..-1]]] كان هيقطّع حروف.

**[[Resolve-Path]] أول سطر**: من غيره، [[[IO.File]::ReadLines('.\watch.jsonl')]] بيدوّر في فولدر العملية مش في [[$PWD]]. جرّبت نسخة من الدالة من غير [[Resolve-Path]] بمسار نسبي، وبعدها الدالة اللي فوق:

~~~text الناتج (7.7 و 5.1)
PWD = C:\Users\student\lab
[Environment]::CurrentDirectory = C:\Users\student\scratch\ps2
من غير Resolve-Path: Could not find file 'C:\Users\student\scratch\ps2\watch.jsonl'.
بـ Resolve-Path: اشتغل، والسطور 1
~~~

PowerShell غيّر فولدره بـ [[Set-Location]]، لكن .NET لسه واقف في الفولدر اللي العملية بدأت فيه. أي method من .NET بتاخد مسار ([[ReadLines]] و [[ZipFile]] و [[File]]::[[WriteAllText]]) لازم تديها مسار كامل.

**الـ 3 بايت في 5.1**: [[Set-Content -Encoding utf8]] في 5.1 بيكتب BOM ([[EF BB BF]]) في أول الملف حتى لو مفيش ولا سطر. في 7، [[utf8]] معناها من غير BOM، فالملف الفاضي صفر بايت. لو فحص زي «اللوج فاضي؟» بيعتمد على [[.Length -eq 0]] هيتلخبط في 5.1؛ اسأل عن عدد السطور.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة بتشتغل وانت مش موجود، فاللوج هو الدليل الوحيد. ولو اللوج صعب يتقري بالكود، مش هتعمل منه تقرير أبدًا. ولو بيكبر لوحده، هيبقى مشكلة بدل ما يكون حل.`,
            how: R`[[Add-Content]] بتفتح الملف وتكتب في آخره وتقفله. ودي عملية O(1) مهما كبر الملف، عكس قراية-تعديل-كتابة.

[[ConvertTo-Json -Compress]] بتشيل المسافات والسطور، فالناتج سطر واحد — وده شرط JSONL.

[[-Depth]] افتراضيها ٢ في 5.1 و 7 الاتنين. لو الـ object متداخل أكتر، الزيادة بتتحوّل لنص زي [[System.Collections.Hashtable]] (و 7 بيطلّع تحذير «Resulting JSON is truncated»، و 5.1 ساكت). حدّدها دايمًا.

صيغة [[('o')]] هي round-trip: [[2026-10-28T20:07:58.9756458+03:00]]. مهمة لحاجتين: الـ cast لـ datetime بيقراها من غير لبس مهما كانت لغة النظام (بيستخدم الصيغة الثابتة، مش لغة الجهاز)، وبتترتّب **نصيًا** بنفس الترتيب الزمني. أما [[Parse]] فبيستخدم لغة الجهاز: آمن على نص ISO، بس في 7 [[ConvertFrom-Json]] بيدّيك DateTime مش نص، فـ [[Parse]] بيحوّله نص محلي الأول ويغلط.

[[[IO.File]::ReadLines]] بترجّع enumerator كسول: بتقرا سطر وتسلّمه، مش بتحمّل الملف كله. مهمة مع ملف كبير.

وفي التقليم، [[foreach]] كـ **تعبير** ([[$keep = foreach (...) { ... }]]) بيجمّع كل اللي اتكتب جواه في مصفوفة. أنضف وأسرع من [[$keep += ...]] جوه لوب، لأن [[+=]] على مصفوفة بتعمل نسخة جديدة كل مرة.

وبدل التقليم بالعمر، ممكن بالحجم: تبص على [[(Get-Item $Path).Length]] ولو عدّى حد معيّن تنقل الملف لـ [[watch.1.jsonl]] وتبدأ واحد جديد. ده اسمه rotation، وبيحافظ على التاريخ بدل ما يرميه.`,
            when: R`أي سكربت بيشتغل مجدول. ومن أول يوم، لأن إضافة اللوج بعد ما تقع المشكلة بتبقى متأخرة.`,
            mistakes: R`تنسى [[-Compress]] فكل نتيجة تتكتب على ٥ سطور والملف ميبقاش JSONL. أو تقلّم بكتابة مباشرة على الملف من غير [[.tmp]] فتخسر اللوج لو حصل قطع. أو تنسى [[try/catch]] حوالي التحويل فسطر تالف واحد يوقّف التقليم كله. أو تكتب التاريخ بصيغة محلية فميتقريش على جهاز بلغة تانية.`
          },
          teach: R`## ليه JSONL

| الشكل | الكتابة | القراية بالكود |
|---|---|---|
| نص عادي | رخيصة | محتاجة regex |
| JSON واحد كبير | غالية: اقرا الكل واكتب الكل | سهلة |
| **JSONL** | **رخيصة: سطر في الآخر** | **سهلة: سطر = object** |

~~~text سطر واحد من اللوج (اتكتب فعلًا)
{"t":"2026-12-13T22:31:59.6267977+02:00","name":"فحص عمره 10 يوم","ok":true,"value":"ok"}
~~~

وبتقراه كده:

~~~powershell
Get-Content watch.jsonl | ForEach-Object { $_ | ConvertFrom-Json } |
    Where-Object { -not $_.ok } | Select-Object t, name, value
~~~

---

## ١. الكتابة

~~~powershell watch.ps1
$line = $Result |
    Select-Object @{n='t';e={$_.Time.ToString('o')}}, @{n='name';e={$_.Name}},
                  @{n='ok';e={$_.Ok}}, @{n='value';e={$_.Value}} |
    ConvertTo-Json -Compress -Depth 3
Add-Content -Path $Path -Value $line -Encoding utf8
~~~

تلات تفاصيل بتفرق:

- **[[-Compress]]**: من غيرها الـ JSON بيتكتب على كذا سطر، والملف ميبقاش JSONL.
- **[[('o')]]**: صيغة ISO. بتترتّب نصيًا صح، والـ cast لـ datetime بيقراها مهما كانت لغة النظام.
- **[[-Encoding utf8]]**: العربي.

---

## ٢. التقليم

~~~powershell watch.ps1
$cut  = (Get-Date).AddDays(-$KeepDays)
$keep = foreach ($l in [IO.File]::ReadLines((Resolve-Path $Path).Path)) {
    try { if ([datetime](($l | ConvertFrom-Json).t) -ge $cut) { $l } }
    catch { }
}
$tmp = "$Path.tmp"
Set-Content -Path $tmp -Value $keep -Encoding utf8
Move-Item -Path $tmp -Destination $Path -Force
~~~

- [[ReadLines]] بتقرا سطر سطر، مش بتحمّل الملف كله. وهي من .NET، فالمسار النسبي بيتحسب من الفولدر اللي العملية بدأت فيه، مش من [[$PWD]]. جرّبت النسخة اللي من غير [[Resolve-Path]] بمسار نسبي بعد [[Set-Location]]:

~~~text اتشغّل فعلًا (7.7 و 5.1)
PWD = C:\Users\student\lab
[Environment]::CurrentDirectory = C:\Users\student\scratch\ps2
من غير Resolve-Path: Could not find file 'C:\Users\student\scratch\ps2\watch.jsonl'.
بـ Resolve-Path: اشتغل، والسطور 1
~~~

  عشان كده [[(Resolve-Path $Path).Path]] بيحوّله لمسار كامل الأول.
- [[foreach]] كتعبير بتجمّع الناتج في مصفوفة. أنضف من [[$keep += ...]]، واللي بيعمل نسخة جديدة كل مرة.
- [[catch { }]] فاضي **عن عمد**: السطر التالف يتشال وخلاص.
- [[.tmp]] ثم [[Move-Item]]: الكتابة الذرّية بتاعة مشروع ٢.

---

## ٣. التجربة

كتبت ٦ سطور بأعمار مختلفة وسطر تالف، وقلّمت بـ ١٤ يوم:

~~~text اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7 (ونفسه في 5.1)
قبل التقليم: 7 سطر
بعد التقليم:  3 سطر (الاحتفاظ 14 يوم)

فحص عمره 10 يوم
فحص عمره 3 يوم
فحص عمره 0 يوم
~~~

اللي عمرهم ٤٠ و ٣٠ و ٢٠ يوم اتشالوا، والسطر التالف اتشال معاهم.

---

## ٤. إمتى تقلّم؟

مش كل دورة — ده هدر. تلات طرق:

~~~powershell بالعشوائي: مرة كل ٥٠ دورة تقريبًا
if ((Get-Random -Max 50) -eq 0) { Limit-Log -Path $LogPath -KeepDays 14 }
~~~

~~~powershell بالحجم: بس لما يكبر
if ((Get-Item $LogPath).Length -gt 5MB) { Limit-Log -Path $LogPath -KeepDays 14 }
~~~

~~~powershell بالوقت: لو آخر تقليم بقاله يوم
if ((Get-Item $LogPath).LastWriteTime.Date -ne (Get-Date).Date) { ... }
~~~

الحجم هو الأوضح: انت بتحمي الديسك، فاربط الشرط بالديسك.

---

## ٥. التقليم مقابل الدوران

التقليم **بيرمي** القديم. الدوران (rotation) **بينقله**:

~~~powershell rotation بسيط
if ((Get-Item $LogPath).Length -gt 5MB) {
    Move-Item $LogPath "$LogPath.1" -Force
}
~~~

كل مرة، [[watch.jsonl]] بيبقى [[watch.jsonl.1]]، والقديم بيتمسح. بتحتفظ بتاريخ أطول، وبتدفع مساحة.

---

## الخلاصة

- JSONL: سطر JSON لكل حدث، [[-Compress]] إجبارية.
- التاريخ بصيغة [[('o')]] — بتترتّب وبتتقري في أي لغة.
- [[ReadLines]] للملف الكبير، و [[foreach]] كتعبير بدل [[+=]].
- التقليم بالكتابة الذرّية: [[.tmp]] ثم [[Move-Item -Force]].
- السطر التالف يتشال في صمت، ميوقّفش التقليم.
- اربط التقليم بالحجم، مش بكل دورة.`,
          sol: R`التجربة اللي بتثبت التقليم: ٦ سطور بأعمار مختلفة وسطر تالف، والناتج الحقيقي بعد الاحتفاظ بـ ١٤ يوم.`,
          solCode: R`foreach ($d in 40, 30, 20, 10, 3, 0) {
    Write-Result -Path $LogPath -Result ([pscustomobject]@{
        Time = (Get-Date).AddDays(-$d); Name = "فحص عمره $d يوم"; Ok = $true; Value = 'ok' })
}
'سطر تالف مش JSON' | Add-Content $LogPath -Encoding utf8
Limit-Log -Path $LogPath -KeepDays 14

# الناتج (اتشغّل فعلًا على ويندوز 11 و PowerShell 7.7، ونفسه في 5.1):
# قبل التقليم: 7 سطر
# بعد التقليم:  3 سطر (الاحتفاظ 14 يوم)
# فحص عمره 10 يوم
# فحص عمره 3 يوم
# فحص عمره 0 يوم`
        },

        {
          cmd: "مشروع ٤ — إشعار من غير إزعاج",
          pre: ["ps/مشروع ٤ — لوج بيتقلّم لوحده", "ps/array و hashtable"],
          ref: [
            { t: "Microsoft Learn: about_Hash_Tables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_hash_tables" },
            { t: "Microsoft Learn: ConvertFrom-Json", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json" },
          ],
          title: "نبّه على التغيّر بس، مش كل دورة",
          learn: R`تخزّن حالة كل فحص، وتنبّه بس لما الحالة تتغيّر من تمام لفاشل أو العكس.`,
          out: R`فحص واقع من ٣ أيام بيدّي إشعار **واحد**، مش ٧٢.`,
          use: {
            prog: R`ده الفرق بين edge-triggered و level-triggered. الأول بيتفاعل مع **الانتقال**، والتاني مع **الحالة**. غلطة اختيارهم هي سبب أغلب أنظمة التنبيه اللي الناس بتقفلها.`,
            net: R`فريق بياخد ٢٠٠ إيميل تنبيه في اليوم بيبطّل يقراهم، وبعدها بيفوته التنبيه المهم. ده اسمه alert fatigue، وهو مشكلة تشغيلية حقيقية مش رفاهية.`,
            cs: R`آلة حالات بسيطة: حالتين لكل فحص، وأربع انتقالات، واتنين بس منهم بيولّدوا حدث. الفكرة دي بتتكرر في كل مكان من الـ UI للشبكات.`,
          },
          desc: R`الأداة بتشتغل كل ساعة. لو المساحة قلّت وفضلت قليلة ٣ أيام، هتاخد **٧٢ إشعار** عن نفس الحاجة. بعد التاني هتبطّل تقراهم، وبعد كده هتقفل الإشعارات خالص — وساعتها الأداة بقت عديمة الفايدة.

الحل إنك تنبّه على **التغيّر**:

| كان | بقى | إشعار؟ |
|---|---|---|
| تمام | تمام | لأ |
| تمام | فاشل | **أيوه: وقع** |
| فاشل | فاشل | لأ |
| فاشل | تمام | **أيوه: رجع** |

يعني محتاج تفتكر الحالة السابقة. وده ملف حالة صغير: اسم الفحص → تمام/فاشل.

والإشعار بـ «رجع» مهم زي «وقع» بالظبط. من غيره مش هتعرف إن المشكلة اتحلّت، وهتفضل فاكر إن الدنيا واقعة.

وفحص جديد مالوش حالة سابقة: اعتبره كان **تمام**. فلو أول فحص ليه فشل، هتاخد إشعار — وده صح.`,
          example: R`# watch.ps1
function Get-LastState {
    param([string]$Path)
    if (-not (Test-Path $Path)) { return @{} }
    try {
        $h = @{}
        (Get-Content $Path -Raw -Encoding utf8 | ConvertFrom-Json).PSObject.Properties |
            ForEach-Object { $h[$_.Name] = [bool]$_.Value }
        return $h
    } catch { return @{} }
}

function Get-Alert {
    param([array]$Results, [hashtable]$Last)
    foreach ($r in $Results) {
        $before = if ($Last.ContainsKey($r.Name)) { $Last[$r.Name] } else { $true }
        if ($before -eq $r.Ok) { continue }
        [pscustomobject]@{
            Name = $r.Name
            Kind = if ($r.Ok) { 'رجع' } else { 'وقع' }
            Text = if ($r.Ok) { "$($r.Name): رجع تاني" } else { "$($r.Name): $($r.Value)" }
        }
    }
}

$last   = Get-LastState -Path $StatePath
$alerts = @(Get-Alert -Results $results -Last $last)

$new = @{}
foreach ($r in $results) { $new[$r.Name] = $r.Ok }
Save-State -State $new -Path $StatePath`,
          lines: [
            R`[[Get-LastState]] بتقرا حالة كل فحص من آخر دورة (تمام ولا فاشل) وترجّعها hashtable: المفتاح اسم الفحص والقيمة True أو False. من غير الذاكرة دي مش هتعرف إيه اللي «اتغيّر».`,
            R`[[$Path]] مسار ملف الحالة (JSON صغير). الـ [[string]] بيضمن إنه نص، وابعته مسار كامل زي اللوج.`,
            R`أول تشغيل خالص مفيش ملف حالة، فبنرجّع hashtable فاضية [[@{}]] بدل [[$null]]. كده الكود اللي بينادي يقدر يعمل [[.ContainsKey()]] عليها من غير ما يرمي error.`,
            R`بنلفّ القراية والتحويل في [[try]]: الملف ممكن يبقى تالف (الجهاز قفل وهو بيتكتب، أو حد فتحه وعدّله غلط)، ومش عايزين ده يوقّع الأداة كلها.`,
            R`hashtable فاضية هنملاها مفتاح مفتاح من الملف.`,
            R`[[Get-Content -Raw]] بتقرا الملف كله كنص واحد (من غيرها كانت هترجّع مصفوفة سطور)، و [[ConvertFrom-Json]] بتحوّله لـ object كل فحص فيه خاصية. و [[.PSObject.Properties]] بترجّع قايمة الخصائص دي نفسها، كل واحدة فيها [[Name]] و [[Value]]، فنقدر نلف عليها كأنها مفاتيح وقيم.`,
            R`[[$_]] هنا خاصية واحدة: [[$_.Name]] اسم الفحص و [[$_.Value]] حالته. بنحطها في [[$h]] بالـ cast لـ bool عشان المقارنة بعدين تبقى bool مع bool بالظبط. (من PowerShell 6 فيه [[ConvertFrom-Json -AsHashtable]] بيعمل ده مرة واحدة، بس مش موجود في 5.1.)`,
            R`[[return $h]] بيرجّع الـ hashtable المليانة ويخرج من الدالة. الـ hashtable مش بتتفرد في الـ pipeline زي المصفوفة، فبتوصل للي نادى object واحد زي ما هي.`,
            R`أي error في القراية أو التحويل (ملف تالف أو فاضي) بيرجّع hashtable فاضية، يعني «ابدأ من الأول»: كل الفحوصات هتتحسب جديدة وكانت تمام، فاللي فاشل دلوقتي بس هو اللي هيدّي إشعار.`,
            R`بيقفل [[Get-LastState]].`,
            R`[[Get-Alert]] بتقارن النتايج الحالية بالحالة السابقة، وبترجّع object لكل فحص حالته **اتغيّرت** بس. الفحص اللي فاضل زي ما هو مش بيطلع منه حاجة.`,
            R`[[$Results]] نتايج الدورة دي، ونوعها [[array]] عشان لو اتبعت نتيجة واحدة تتحوّل مصفوفة بعنصر واحد واللوب تشتغل عادي. و [[$Last]] الـ hashtable اللي رجعت من [[Get-LastState]]؛ الـ [[hashtable]] بيرفض أي نوع تاني بـ error واضح.`,
            R`[[foreach]] بيلف على كل نتيجة، و [[$r]] النتيجة الحالية (فيها [[Name]] و [[Ok]] و [[Value]]).`,
            R`الحالة السابقة للفحص ده: لو اسمه موجود في [[$Last]] خد قيمته، ولو مش موجود (فحص لسه ضايفه) اعتبره **كان تمام** ([[$true]]). القرار ده بيخلي أول فشل لفحص جديد يدّي إشعار.`,
            R`**أهم سطر**: لو الحالة السابقة زي الحالية (تمام وتمام، أو فاشل وفاشل)، [[continue]] بتنط على النتيجة اللي بعدها من غير ما تطلّع حاجة. ده اللي بيحوّل ٧٢ إشعار لإشعار واحد.`,
            R`لو وصلنا هنا يبقى الحالة اتغيّرت، فبنطلّع object حدث. ومش متخزّن في متغير، فبيطلع من الدالة للي نادى.`,
            R`[[Name]]: اسم الفحص اللي حالته اتغيّرت، عشان الإشعار يقول مين.`,
            R`[[Kind]]: نوع الحدث. لو [[$r.Ok]] دلوقتي True يبقى الفحص **رجع**، ولو False يبقى **وقع**. الـ [[if]] هنا تعبير بيرجّع قيمة جوه الـ hashtable مباشرة.`,
            R`[[Text]]: نص الإشعار الجاهز. وقت الرجوع بنقول «رجع تاني»، ووقت الوقوع بنحط [[$r.Value]] (زي «12 GB فاضية» أو نص الـ error)، عشان تعرف فشل في إيه من غير ما تفتح اللوج. و [[$( )]] لازمة عشان [[$r.Name]] تتحسب جوه النص؛ من غيرها [[$r]] بس هي اللي بتتحسب، فيطلع الـ object كله كنص زي [[@{Name=...}]] وبعده كلمة [[.Name]] حرفيًا.`,
            R`بيقفل object الحدث.`,
            R`بيقفل اللوب على النتايج.`,
            R`بيقفل [[Get-Alert]].`,
            R`أول خطوة في الدورة: اقرا الحالة القديمة من الملف قبل أي حاجة. [[$StatePath]] متعرّف فوق في السكربت كمسار كامل.`,
            R`احسب الأحداث. [[@( )]] حوالين النداء بتضمن إن [[$alerts]] مصفوفة حتى لو طلع حدث واحد أو مفيش خالص، فتقدر تعمل [[$alerts.Count]] وتلف عليها من غير مفاجآت.`,
            R`hashtable جديدة هنكتب فيها حالة الدورة دي، عشان تبقى «الحالة السابقة» في الدورة الجاية.`,
            R`لكل نتيجة: المفتاح اسم الفحص والقيمة [[Ok]] بتاعه. بنبنيها من [[$results]] كلها، مش من الأحداث بس، عشان الملف يفضل فيه كل فحص.`,
            R`[[Save-State]] (مش ظاهرة هنا) بتكتب [[$new]] كـ JSON في [[$StatePath]]، والأحسن بالكتابة الذرّية بتاعة الدرس اللي فات. **وده آخر سطر عن قصد**: بعد ما الإشعارات تتبعت، فلو الإرسال وقع، الحالة متتحفظش والدورة الجاية تحاول تاني.`,
          ],
          try: R`شغّل خمس دورات ورا بعض بنتايج ثابتة بإيدك: تمام، فاشل، فاشل، تمام، فاشل. المفروض تاخد ٣ إشعارات بس، على التغيير مش على كل فشل: «وقع» ثم «رجع» ثم «وقع» (الفشل التاني ورا الأول مبيبعتش حاجة). وبعدين امسح ملف الحالة في النص وشوف بيحصل إيه.`,
          practice: [
            { lvl: 'سريع', t: R`نادِ [[Get-Alert]] بإيدك: [[-Last @{ 'مساحة C' = $true }]] ونتيجة فاشلة لنفس الفحص. وبعدين نفس النتيجة بـ [[-Last @{ 'مساحة C' = $false }]].`, done: R`المرة الأولى بيرجّع object واحد [[Kind]] بتاعه [[وقع]]. والمرة التانية مبيرجّعش ولا حاجة: نفس الحالة، يبقى مفيش إشعار.`, sol: R`~~~powershell
$fail = [pscustomobject]@{ Name = 'مساحة C'; Ok = $false; Value = '12 GB فاضية' }
Get-Alert -Results @($fail) -Last @{ 'مساحة C' = $true } | Format-List
$r = @(Get-Alert -Results @($fail) -Last @{ 'مساحة C' = $false })
"عدد الإشعارات: $($r.Count)"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1 بسطور فاضية زيادة)

Name : مساحة C
Kind : وقع
Text : مساحة C: 12 GB فاضية

عدد الإشعارات: 0
~~~

**المرة الأولى**: [[$before]] = [[$true]] (من الـ hashtable)، و [[$r.Ok]] = [[$false]]، مختلفين، فاتعمل object بـ [[Kind = 'وقع']] و [[Text]] فيه الـ [[Value]] عشان تعرف الحالة إيه.

**المرة التانية**: الاتنين [[$false]]، فـ [[continue]] عدّى الفحص ده من غير ما يطلّع حاجة. نفس النتيجة الفاشلة بالظبط، بس مفيش إشعار، لأن مفيش جديد.

**[[@( )]] حوالين النداء**: لو الدالة مرجّعتش حاجة، [[$r]] من غيرها هيبقى [[$null]]، و [[$null.Count]] بيدّي ٠ في الحالتين، بس مع object واحد في 5.1 [[.Count]] بتاع pscustomobject واحد مش موجود (فخ مشروع ٢). الـ [[@( )]] بتخلي العدّ صح دايمًا.` },
            { lvl: 'تطبيق', t: R`بوّظ ملف الحالة بإيدك: اكتب فيه [[{not json]] وفحص واحد فاشل، وشغّل دورتين ورا بعض.`, done: R`[[Get-LastState]] بيرجّع hashtable فاضي من غير error، فالدورة الأولى بتدّي إشعار [[وقع]] واحد (لأن الفحص الجديد بيتحسب كان تمام)، والدورة التانية مفيهاش إشعار، وملف الحالة رجع JSON سليم.`, sol: R`~~~powershell
$state = '.\state.json'
'{not json' | Set-Content $state -Encoding utf8
$results = @([pscustomobject]@{ Name = 'مساحة C'; Ok = $false; Value = '12 GB فاضية' })
foreach ($cycle in 1, 2) {
    $last = Get-LastState -Path $state
    "دورة $__{cycle}: الحالة القديمة فيها $($last.Count) مفتاح"
    $alerts = @(Get-Alert -Results $results -Last $last)
    "  إشعارات: $($alerts.Count) $(($alerts | ForEach-Object { "[$($_.Kind)] $($_.Text)" }) -join ' | ')"
    $new = @{}; foreach ($r in $results) { $new[$r.Name] = $r.Ok }
    Save-State -State $new -Path $state
}
Get-Content $state -Encoding utf8
~~~

~~~text الناتج (PowerShell 7.7)
دورة 1: الحالة القديمة فيها 0 مفتاح
  إشعارات: 1 [وقع] مساحة C: 12 GB فاضية
دورة 2: الحالة القديمة فيها 1 مفتاح
  إشعارات: 0
{
  "مساحة C": false
}
~~~

في 5.1 نفس الأسطر، و [[ConvertTo-Json]] بتاعه بيكتب [[ "مساحة C":  false]] بمسافتين بعد النقطتين.

**الملف البايظ مكسرش الأداة**: [[ConvertFrom-Json]] رمى على [[{not json]]، و [[catch { return @{} }]] جوه [[Get-LastState]] رجّع hashtable فاضي. ده نفس اللي بيحصل في أول تشغيل خالص (مفيش ملف)، فالأداة بتتصرف كأنها أول مرة.

**إشعار واحد بس**: الفحص مش في الـ hashtable، فـ [[else { $true }]] بيعتبره كان تمام، فالفشل اتحسب «وقع». وده سبب إن القرار ده مهم: لو كان الافتراضي [[$false]]، فحص جديد فاشل من أول يوم مكانش هيبلّغك أبدًا.

**[[$__{cycle}:]]** بالأقواس: من غيرها PowerShell كان هيقرا [[$cycle:]] كـ scope زي [[$env:]] و [[$script:]].

**[[Save-State]] بالكتابة الذرّية** (tmp وبعدين [[Move-Item]]) رجّع الملف JSON سليم، فالدورة التانية قرت مفتاح واحد وسكتت. ودي الدالة اللي اتشغّلت في التجربة (في [[core.ps1]] مع باقي دوال الوحدة):

~~~powershell core.ps1
function Save-State {
    param([hashtable]$State, [string]$Path)
    $tmp = "$Path.tmp"
    $State | ConvertTo-Json | Set-Content -Path $tmp -Encoding utf8
    Move-Item -Path $tmp -Destination $Path -Force
}
~~~

بتكتب في ملف جنبه الأول، وبعدين [[Move-Item -Force]] بيستبدل القديم مرة واحدة. لو الجهاز قفل وسط الكتابة، اللي باظ هو الـ [[.tmp]] بس، و [[state.json]] القديم لسه سليم.` },
            { lvl: 'تحدي', t: R`امنع التذبذب (flapping): «وقع» يتبعت بس بعد فشلين ورا بعض، و «رجع» يتبعت على طول بس لو كان اتبعت «وقع» قبلها. الحالة هتبقى عدّاد وعلامة «اتبلّغ» مش [[True]] و [[False]] بس.`, done: R`التسلسل تمام، فاشل، تمام، فاشل، فاشل بيدّي إشعار واحد بس، في الدورة الخامسة. ولو بعده تمام بيدّي «رجع». والتسلسل تمام، فاشل، تمام مبيدّيش ولا إشعار.`, sol: R`الحالة لكل فحص بقت hashtable صغير: عدد مرات الفشل ورا بعض، وهل اتبعت «وقع» ولا لأ.

~~~powershell
function Get-FlapAlert {
    param([array]$Results, [hashtable]$State, [int]$Need = 2)
    foreach ($r in $Results) {
        if (-not $State.ContainsKey($r.Name)) { $State[$r.Name] = @{ Fails = 0; Notified = $false } }
        $s = $State[$r.Name]
        if ($r.Ok) {
            if ($s.Notified) { [pscustomobject]@{ Name = $r.Name; Kind = 'رجع' } }
            $s.Fails = 0; $s.Notified = $false
        } else {
            $s.Fails++
            if ($s.Fails -ge $Need -and -not $s.Notified) {
                [pscustomobject]@{ Name = $r.Name; Kind = 'وقع' }
                $s.Notified = $true
            }
        }
    }
}
~~~

التجربة بـ دالة صغيرة بتشغّل تسلسل نتايج على حالة فاضية وتطبع الإشعارات:

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
تمام، فاشل، تمام، فاشل، فاشل       -> دورة 5: [وقع]
تمام، فاشل، تمام، فاشل، فاشل، تمام -> دورة 5: [وقع]، دورة 6: [رجع]
تمام، فاشل، تمام                   -> ولا إشعار
--- الحالة كـ JSON بعد فشلين
{"مساحة C":{"Notified":true,"Fails":2}}
~~~

**الفشل اللي في الدورة التانية اتنسى**: [[Fails]] بقى ١ ومش ≥ ٢، وبعدين التمام في التالتة رجّعه صفر. فالتذبذب (فحص بيقع ويرجع كل شوية بسبب شبكة مهزوزة مثلًا) مبيبعتش حاجة.

**[[Notified]]** هو اللي بيمنع «رجع» من غير «وقع»: في التسلسل التالت مفيش «وقع» اتبعت، فالتمام الأخير سكت. ومن غيره كنت هتاخد «رجع» عن مشكلة محدش بلّغك بيها.

**ليه [[$s.Fails++]] بيغيّر الحالة الأصلية؟** الـ hashtable reference: [[$s]] و [[$State[$r.Name]]] نفس الـ object، فأي تعديل في واحد بيبان في التاني، والحالة بتفضل للدورة الجاية. و [[ConvertTo-Json]] بيكتبها nested عادي، و [[Get-LastState]] محتاج يتعدّل يقراها كـ hashtable جوه hashtable بدل [[[bool]]].

**التمن**: إشعار «وقع» بيتأخر دورة. لو الأداة كل ساعة، يبقى ساعة. اختار [[-Need]] حسب الفحص: مساحة الديسك ملهاش تذبذب فـ ١ كفاية، وفحص موقع على النت ٢ أو ٣.` },
          ],
          flag: "script",
          deep: {
            why: R`نظام تنبيه بيبعت كتير بيتقفل. ونظام مقفول = مفيش نظام. الحفاظ على معنى الإشعار هو شغل تصميم، مش شغل كتابة كود.`,
            how: R`دي آلة حالات بحالتين لكل فحص وأربع انتقالات، اتنين منهم بيولّدوا حدث. الفكرة اسمها edge detection: مش بتتفاعل مع القيمة، بتتفاعل مع **تغيّرها**.

ملف الحالة بيتكتب في الآخر عن عمد: لو الأداة وقعت وهي بتبعت الإشعار، الحالة متتسجّلش، فالدورة الجاية هتحاول تاني. العكس (تحفظ الأول) ممكن يضيّع إشعار خالص.

[[(ConvertFrom-Json).PSObject.Properties]] هي الطريقة اللي تحوّل بيها object جاي من JSON لـ hashtable. في PowerShell 7 فيه [[-AsHashtable]] على [[ConvertFrom-Json]] بتعمل ده في خطوة واحدة (موجودة في 7.7، ومش موجودة في 5.1؛ والوثائق بتقول اتضافت في 6.0)، فالطريقة دي هي اللي شغالة في الاتنين.

والفحص الجديد بيتحسب «كان تمام» عشان أول فشل ليه يدّي إشعار. لو عملته العكس، هتفضل مستني تغيّر مش هييجي.

وفي أنظمة أكبر فيه طبقتين زيادة: **التهدئة** (متنبّهش إلا لو الفشل اتكرر مرتين ورا بعض، عشان الرعشة المؤقتة)، و**التذكير** (لو فاضلة فاشلة أكتر من ٢٤ ساعة، ابعت تذكير واحد). الاتنين بيتبنوا على نفس ملف الحالة بإضافة عدّاد وتاريخ.

وبالنسبة للإشعار نفسه (toast ويندوز)، درس «[[MessageBox]] / BurntToast» بيشرح طرقه. وفيه حاجة مهمة: المهمة المجدولة اللي شغالة بـ «Run whether user is logged on or not» **مش بتعرض أي toast**، لأنها مش في جلسة تفاعلية. فخلي اللوج دايمًا هو المصدر الرسمي، والإشعار إضافة.`,
            when: R`أي حاجة بتتفحص بالتكرار وبتنبّه: مراقبة، أو مراقبة ملفات، أو فحص صحة خدمة.`,
            mistakes: R`تحفظ الحالة قبل ما تبعت الإشعار، فلو الإرسال فشل الحدث يضيع للأبد. أو تنسى إشعار «رجع» فتفضل فاكر إن المشكلة قايمة. أو تقارن بـ [[-ne]] على قيم مش boolean فتاخد إشعارات وهمية. أو تخلي الفحص الجديد «كان فاشل» فأول فشل حقيقي ميدّيش إشعار.`
          },
          teach: R`## المشكلة في جدول

الأداة بتشتغل كل ساعة، والمساحة قليلة من ٣ أيام:

| التنبيه على الحالة | التنبيه على التغيّر |
|---|---|
| ٧٢ إشعار | **١ إشعار** |
| بتقفلهم بعد التالت | بتقراه |

---

## ١. أربع انتقالات، اتنين بس بيتكلموا

~~~text آلة الحالات
تمام  -> تمام    مفيش
تمام  -> فاشل   [وقع]   <-- حدث
فاشل -> فاشل    مفيش
فاشل -> تمام    [رجع]   <-- حدث
~~~

إشعار «رجع» مش رفاهية. من غيره، هتفضل فاكر إن المشكلة لسه موجودة.

---

## ٢. الكود: سطر واحد هو كل الفكرة

~~~powershell watch.ps1
foreach ($r in $Results) {
    $before = if ($Last.ContainsKey($r.Name)) { $Last[$r.Name] } else { $true }
    if ($before -eq $r.Ok) { continue }        # <-- ده كل الموضوع
    [pscustomobject]@{
        Name = $r.Name
        Kind = if ($r.Ok) { 'رجع' } else { 'وقع' }
        Text = if ($r.Ok) { "$($r.Name): رجع تاني" } else { "$($r.Name): $($r.Value)" }
    }
}
~~~

و [[else { $true }]] في السطر التاني قرار: الفحص الجديد بيتحسب **كان تمام**، فأول فشل ليه بيدّي إشعار.

---

## ٣. التجربة: خمس دورات

شغّلت الأداة ٥ مرات بنتايج محضّرة:

~~~text اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7 (ونفسه في 5.1)
دورة ١: كله تمام       -> مفيش إشعار
دورة ٢: المساحة وقعت   -> [وقع] مساحة C: تحت الحد
دورة ٣: لسه واقعة      -> مفيش إشعار
دورة ٤: رجعت           -> [رجع] مساحة C: رجع تاني
دورة ٥: الاتنين وقعوا  -> [وقع] مساحة C: تحت الحد | [وقع] الخدمة: تحت الحد
~~~

خمس دورات، تلات إشعارات، وكل واحد فيهم معناه «حصل تغيير». الدورة التالتة سكتت رغم إن الحالة فاشلة — ودي بالظبط اللي بتفرق.

وملف الحالة في الآخر:

~~~text state.json (اتكتب فعلًا · 7.7)
{
  "مساحة C": false,
  "الخدمة": false
}
~~~

ترتيب المفاتيح مش ثابت: الـ hashtable مالوش ترتيب، فممكن تلاقيهم معكوسين عندك. و 5.1 بيكتب [[ "مساحة C":  false]] بمسافتين. الترتيب ملوش أي تأثير لأن [[Get-LastState]] بيقرا بالاسم.

---

## ٤. ترتيب الخطوات مهم

~~~powershell الترتيب الصح
$last   = Get-LastState -Path $StatePath    # ١. اقرا القديم
$alerts = @(Get-Alert -Results $results -Last $last)
Send-Alert $alerts                           # ٢. ابعت
Save-State -State $new -Path $StatePath      # ٣. احفظ الجديد
~~~

**احفظ في الآخر.** لو الأداة وقعت وهي بتبعت، الحالة متتسجّلش، فالدورة الجاية هتحاول تاني. لو حفظت الأول، الحدث يضيع للأبد.

---

## ٥. وفي الأنظمة الأكبر

| الطبقة | بتعمل إيه | بتتبني إزاي |
|---|---|---|
| تهدئة | متنبّهش إلا لو فشل مرتين ورا بعض | عدّاد في ملف الحالة |
| تذكير | لو فاضل فاشل ٢٤ ساعة، ذكّر مرة | تاريخ أول فشل في ملف الحالة |
| تجميع | ١٠ فحوصات وقعوا = إشعار واحد | اجمع [[$alerts]] في رسالة |

كلهم بيتبنوا على نفس الملف.

---

## ٦. وفخ في الإشعار نفسه

المهمة المجدولة اللي شغالة بـ «Run whether user is logged on or not» **مش بتعرض toast** — لأنها مش في جلسة تفاعلية.

خلي اللوج هو المصدر الرسمي دايمًا، والإشعار إضافة. طرق الإشعار نفسها في درس «[[MessageBox]] / BurntToast».

---

## الخلاصة

- نبّه على **الانتقال**، مش على الحالة.
- «رجع» مهم زي «وقع».
- الفحص الجديد بيتحسب كان تمام.
- احفظ الحالة **بعد** الإرسال.
- اللوج هو المصدر الرسمي؛ الـ toast ممكن ميظهرش أصلًا في مهمة مجدولة.`,
          sol: R`الخمس دورات والناتج الحقيقي. لاحظ الدورة التالتة: الحالة فاشلة والإشعار مفيش، لأن مفيش تغيّر.`,
          solCode: R`# خمس دورات ورا بعض بنتايج محضّرة
# الناتج (اتشغّل فعلًا على ويندوز 11 و PowerShell 7.7، ونفسه في 5.1):
# دورة ١: كله تمام       -> مفيش إشعار
# دورة ٢: المساحة وقعت   -> [وقع] مساحة C: تحت الحد
# دورة ٣: لسه واقعة      -> مفيش إشعار
# دورة ٤: رجعت           -> [رجع] مساحة C: رجع تاني
# دورة ٥: الاتنين وقعوا  -> [وقع] مساحة C: تحت الحد | [وقع] الخدمة: تحت الحد
#
# state.json في الآخر (ترتيب المفاتيح ممكن يختلف):
# { "مساحة C": false, "الخدمة": false }`
        },

        {
          cmd: "مشروع ٤ — خليه يشتغل لوحده",
          pre: ["ps/مشروع ٤ — إشعار من غير إزعاج", "ps/Register-ScheduledTask", "ps/$PSScriptRoot"],
          ref: [
            { t: "Microsoft Learn: New-ScheduledTaskAction", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/new-scheduledtaskaction" },
            { t: "Microsoft Learn: New-ScheduledTaskTrigger", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/new-scheduledtasktrigger" },
            { t: "Microsoft Learn: Register-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/register-scheduledtask" },
            { t: "Microsoft Learn: Unregister-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/unregister-scheduledtask" },
            { t: "Microsoft Learn: about_Pwsh", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pwsh" },
          ],
          title: "Register-ScheduledTask: الـ action والـ trigger والـ settings",
          learn: R`تبني تعريف المهمة من أربع قطع، وتشوفه قبل ما تسجّله.`,
          out: R`الأداة بتشتغل كل ساعة من غير ما تفتح نافذة.`,
          use: {
            prog: R`كل جدولة في أي نظام هي نفس الأربع قطع: إيه اللي يتنفّذ، وإمتى، وتحت أي حساب، وبأي قيود. فهمتها هنا، هتلاقيها في cron و systemd timers و GitHub Actions.`,
            net: R`الصيانة الدورية على السيرفرات كلها مهام مجدولة. والسطر اللي بيفرق هو حساب التشغيل وصلاحياته.`,
            cs: R`المهمة المجدولة بتتنفّذ في **بيئة مختلفة** عن اللي طوّرت فيها. ده نفس الدرس بتاع «بيشتغل عندي»: البرنامج مش بيشتغل في فراغ، ده بيشتغل في سياق.`,
          },
          desc: R`الأداة شغالة. دلوقتي عايزها تشتغل كل ساعة من غير ما تعمل حاجة.

الـ Task Scheduler في ويندوز بيبني المهمة من أربع قطع، وكل واحدة أمر لوحدها:

[[New-ScheduledTaskAction]] — **إيه** اللي يتنفّذ: البرنامج، والـ arguments، والمجلد الحالي.
[[New-ScheduledTaskTrigger]] — **إمتى**: مرة، أو يومي، أو عند الإقلاع، أو عند تسجيل الدخول، ومعاها التكرار.
[[New-ScheduledTaskSettingsSet]] — **القيود**: يشتغل على البطارية؟ حد أقصى للوقت؟ يعمل إيه لو النسخة اللي قبلها لسه شغالة؟
[[New-ScheduledTaskPrincipal]] — **مين**: أي حساب، وبصلاحيات عادية ولا admin.

وبعدين [[New-ScheduledTask]] بيجمّعهم في object واحد — **من غير ما يسجّل حاجة**. ودي حتة مهمة: تقدر تبص على التعريف وتتأكد منه قبل ما تحطه على جهازك. [[Register-ScheduledTask]] هو اللي بيسجّل فعلًا.

وفي الـ action تلات حاجات لازم تبقى مظبوطة، وكلهم لنفس السبب — **المهمة بتشتغل في بيئة مش بيئتك**:

[[-NoProfile]] عشان الـ profile بتاعك مش هيتحمّل أصلًا، وأي دالة فيه مش هتبقى موجودة.
[[-NonInteractive]] عشان مفيش حد يرد على أي سؤال.
**المسار الكامل** للسكربت و للـ [[pwsh.exe]]، لأن المجلد الحالي مش بتاعك.`,
          example: R`# setup-task.ps1 — شغّله مرة واحدة
$tool     = "$HOME\lab\watch\watch.ps1"
$pwshPath = (Get-Command pwsh).Source

$action = New-ScheduledTaskAction -Execute $pwshPath -WorkingDirectory (Split-Path $tool) -Argument (
    '-NoProfile -NonInteractive -WindowStyle Hidden -File "{0}" -Quiet' -f $tool)

$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).Date.AddHours(9) -RepetitionInterval (New-TimeSpan -Hours 1)

$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew

$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited

$task = New-ScheduledTask -Action $action -Trigger $trigger -Settings $settings -Principal $principal -Description 'بيفحص الجهاز كل ساعة'

$task.Actions | Format-List Execute, Arguments, WorkingDirectory

Register-ScheduledTask -TaskName 'pc-watch' -InputObject $task -Force`,
          lines: [
            R`المسار الكامل لسكربت الأداة. [[$HOME]] بيتحسب لفولدر اليوزر بتاعك جوه النص اللي بين [["..."]]، فالناتج مسار مطلق. لازم يبقى مطلق لأن المهمة مش بتبدأ من الفولدر اللي انت واقف فيه دلوقتي.`,
            R`[[Get-Command pwsh]] بيدوّر على [[pwsh]] في الـ PATH زي ما الترمنال بيعمل، و [[.Source]] بيرجّع المسار الكامل للـ exe اللي لقاه. كده بتكتب في المهمة المسار الحقيقي على الجهاز ده بدل ما تخمّن إنه في [[Program Files]] (لو متسطّب من الـ Store بيبقى في مكان تاني خالص).`,
            R`**إيه** اللي يتنفّذ: [[-Execute]] البرنامج نفسه (pwsh)، و [[-WorkingDirectory]] الفولدر اللي المهمة هتبدأ فيه؛ [[Split-Path $tool]] بترجّع فولدر السكربت، فأي مسار نسبي جوه السكربت بيتحسب من هناك. من غيرها المهمة بتبدأ في فولدر مش بتاعك. والقوس اللي في آخر السطر بيفتح قيمة [[-Argument]] اللي في السطر الجاي.`,
            R`الـ arguments اللي هتتبعت لـ pwsh كنص واحد. [[-NoProfile]] متحمّلش الـ profile، و [[-NonInteractive]] أي سؤال يرمي error بدل ما يعلّق، و [[-WindowStyle Hidden]] مفيش نافذة. و [[-File]] لازم يبقى الأخير: كل اللي بعده (زي [[-Quiet]]) بيروح للسكربت مش لـ pwsh. و [[-f $tool]] بتحط المسار مكان [[{0}]] بين علامات تنصيص، عشان لو فيه مسافة ميتقطعش.`,
            R`**إمتى**: [[-Once -At]] بيدّي ميعاد البداية، و [[(Get-Date).Date]] النهارده الساعة ١٢ بالليل و [[.AddHours(9)]] بتخليها ٩ الصبح. [[-RepetitionInterval]] مع [[New-TimeSpan -Hours 1]] بيكرّرها كل ساعة، ومن غير [[-RepetitionDuration]] التكرار مالوش نهاية.`,
            R`**القيود**: [[-StartWhenAvailable]] لو الميعاد فات والجهاز مقفول يشتغل أول ما يبقى متاح. [[-AllowStartIfOnBatteries]] و [[-DontStopIfGoingOnBatteries]] لأن الافتراضي إنها متبدأش على البطارية وتقف لو فصلت الشاحن. [[-ExecutionTimeLimit]] ٥ دقايق بدل الافتراضي ٧٢ ساعة، فالمعلّق يتقتل. و [[-MultipleInstances IgnoreNew]] لو النسخة اللي فاتت لسه شغالة متبدأش جديدة (ده الافتراضي كمان، بس كتابته بتوضّح القرار).`,
            R`**مين**: [[-UserId $env:USERNAME]] حسابك انت. [[-LogonType Interactive]] يعني تشتغل بس وانت داخل الجهاز، في جلستك (فلو فيه إشعار هيظهر). و [[-RunLevel Limited]] يعني من غير صلاحيات admin؛ أداة بتقرا المساحة والخدمات مش محتاجة أكتر من كده، فخليها كده إلا لو محتاج فعلًا.`,
            R`[[New-ScheduledTask]] بيجمّع الأربع قطع ومعاهم [[-Description]] (اللي هيظهر في Task Scheduler) في object واحد من نوع CimInstance في الذاكرة. **لسه مفيش حاجة اتسجّلت على الجهاز**، فتقدر تراجع وتعدّل براحتك.`,
            R`[[$task.Actions]] فيها الـ action اللي بنيناه، و [[Format-List]] بيعرضه خاصية في كل سطر بالأسامي دي بس. راجع بعينك إن [[Execute]] مسار pwsh صح، وإن [[Arguments]] فيها المسار بين علامات التنصيص، وإن [[WorkingDirectory]] فولدر السكربت — قبل ما تسجّل.`,
            R`ده السطر الوحيد اللي بيغيّر حاجة على الجهاز: بيسجّل المهمة باسم [[pc-watch]] من التعريف اللي في [[-InputObject]]. [[-Force]] بتستبدل مهمة بنفس الاسم لو موجودة، فتقدر تشغّل الملف تاني بعد أي تعديل؛ من غيرها التشغيل التاني بيرمي error إن المهمة موجودة.`,
          ],
          try: R`شغّل كل حاجة لحد [[$task = New-ScheduledTask ...]] واطبع [[$task.Actions]] و [[$task.Settings]] — ده كله في الذاكرة ومش بيغيّر حاجة على جهازك. وبعد ما تراجع التعريف، شغّل سطر [[Register-ScheduledTask]]. وللشيل: [[Unregister-ScheduledTask -TaskName 'pc-watch' -Confirm:$false]].`,
          practice: [
            { lvl: 'سريع', t: R`ابني الـ trigger بتاع الدرس واطبع [[$trigger.Repetition.Interval]]. وبعدين غيّره لـ [[New-TimeSpan -Minutes 30]] واطبعه تاني.`, done: R`الأول [[PT1H]] والتاني [[PT30M]]. دي صيغة ISO 8601 للمدة: [[P]] يعني مدة، و [[T]] يعني اللي بعدها وقت، و [[1H]] ساعة. وهتشوف نفس الصيغة في XML المهمة وفي Task Scheduler.`, sol: R`~~~powershell
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).Date.AddHours(9) -RepetitionInterval (New-TimeSpan -Hours 1)
$trigger.Repetition.Interval
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).Date.AddHours(9) -RepetitionInterval (New-TimeSpan -Minutes 30)
$trigger.Repetition.Interval
"Duration: '$($trigger.Repetition.Duration)'"
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
PT1H
PT30M
Duration: ''
~~~

**مفيش حاجة اتسجّلت**: [[New-ScheduledTaskTrigger]] بيبني object في الذاكرة بس. التسجيل الوحيد في الدرس هو [[Register-ScheduledTask]].

**[[PT1H]]**: [[P]] بداية المدة، [[T]] فاصل بين الأيام والوقت، و [[1H]] ساعة. ولو كانت يوم ونص ساعة كانت هتبقى [[P1DT30M]]. نفس الصيغة اللي هتلاقيها في ملف XML المهمة ([[Export-ScheduledTask]]) وفي [[ExecutionTimeLimit]] ([[PT5M]]).

**[[Duration]] فاضي** معناه «كرّر للأبد». لو عايز التكرار يقف بعد ٨ ساعات مثلًا: [[-RepetitionDuration (New-TimeSpan -Hours 8)]].` },
            { lvl: 'تطبيق', t: R`اعرف ويندوز بيعمل إيه لو مقولتلوش: اطبع [[New-ScheduledTaskSettingsSet | Format-List ExecutionTimeLimit, DisallowStartIfOnBatteries, StopIfGoingOnBatteries]] من غير ولا parameter، وقارنه بالـ settings بتاعة الدرس.`, done: R`الافتراضي [[PT72H]] و [[True]] و [[True]]: يعني من غير flags البطارية المهمة مش هتبدأ على لابتوب شغال بطارية، ولو علّقت هتفضل ٣ أيام. وفي settings الدرس الاتنين [[False]] والحد [[PT5M]].`, sol: R`~~~powershell
New-ScheduledTaskSettingsSet | Format-List ExecutionTimeLimit, DisallowStartIfOnBatteries, StopIfGoingOnBatteries, MultipleInstances, StartWhenAvailable

New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew |
    Format-List ExecutionTimeLimit, DisallowStartIfOnBatteries, StopIfGoingOnBatteries, MultipleInstances, StartWhenAvailable
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)

ExecutionTimeLimit         : PT72H
DisallowStartIfOnBatteries : True
StopIfGoingOnBatteries     : True
MultipleInstances          : IgnoreNew
StartWhenAvailable         : False


ExecutionTimeLimit         : PT5M
DisallowStartIfOnBatteries : False
StopIfGoingOnBatteries     : False
MultipleInstances          : IgnoreNew
StartWhenAvailable         : True
~~~

**الافتراضي معمول لجهاز مكتبي، مش لأداة مراقبة على لابتوب**:

- [[DisallowStartIfOnBatteries : True]]: لو اللابتوب مش على الشاحن ساعة الميعاد، المهمة مبتبدأش خالص. ومفيش error في أي حتة، الميعاد بيعدّي وخلاص.
- [[StopIfGoingOnBatteries : True]]: لو شلت الشاحن وهي شغالة، بتتقفل في النص.
- [[PT72H]]: سكربت علّق (مستني شبكة مثلًا) بيفضل شغال ٣ أيام، ومع [[IgnoreNew]] كل الدورات اللي بعده بتتلغي لأن «لسه فيه نسخة شغالة».
- [[StartWhenAvailable : False]]: لو الجهاز كان مقفول ساعة الميعاد، مش هيعوّضه لما يفتح.

**[[MultipleInstances]] الافتراضي [[IgnoreNew]] أصلًا**، بس بنكتبه صريح في الدرس عشان اللي يقرا السكربت يعرف إنه قرار مش صدفة.` },
            { lvl: 'تحدي', t: R`اكتب [[Test-TaskDefinition]] بتاخد [[$task]] قبل التسجيل وترجّع قايمة مشاكل: الـ arguments ناقصها [[-NoProfile]] أو [[-NonInteractive]]، السكربت بعد [[-File]] مش مسار كامل أو مش موجود ([[Test-Path]])، [[WorkingDirectory]] فاضي، أو [[ExecutionTimeLimit]] لسه [[PT72H]].`, done: R`تعريف الدرس بيعدّي من غير ولا مشكلة وكود ٠. لو شلت [[-NonInteractive]] أو كتبت [[-File watch.ps1]] نسبي بيطبع المشكلة بالاسم وكود ١. وكل ده من غير ما تسجّل حاجة، وده مهم لأن [[Register-ScheduledTask]] مفيهوش [[-WhatIf]] أصلًا.`, sol: R`~~~powershell
function Test-TaskDefinition {
    param([Parameter(Mandatory)]$Task)
    $problems = @()
    foreach ($a in $Task.Actions) {
        $args1 = "$($a.Arguments)"
        foreach ($need in '-NoProfile', '-NonInteractive') {
            if ($args1 -notmatch [regex]::Escape($need)) { $problems += "الـ arguments ناقصها $need" }
        }
        if ($args1 -match '-File\s+"([^"]+)"|-File\s+(\S+)') {
            $file = if ($Matches[1]) { $Matches[1] } else { $Matches[2] }
            if (-not [IO.Path]::IsPathRooted($file)) { $problems += "السكربت بعد -File مش مسار كامل: $file" }
            elseif (-not (Test-Path $file)) { $problems += "السكربت مش موجود: $file" }
        } else { $problems += 'مفيش -File في الـ arguments' }
        if (-not $a.WorkingDirectory) { $problems += 'WorkingDirectory فاضي' }
    }
    if ($Task.Settings.ExecutionTimeLimit -eq 'PT72H') { $problems += 'ExecutionTimeLimit لسه PT72H (الافتراضي)' }
    $problems
}

$p = @(Test-TaskDefinition $task)
if ($p.Count) { $p | ForEach-Object { "- $_" }; exit 1 }
'مفيش مشاكل'; exit 0
~~~

جرّبتها على ٤ تعريفات مبنية بنفس أوامر الدرس (ولا واحد اتسجّل):

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
--- تعريف الدرس  (كود 0)
  مفيش مشاكل
--- من غير -NonInteractive  (كود 1)
  - الـ arguments ناقصها -NonInteractive
--- -File نسبي  (كود 1)
  - السكربت بعد -File مش مسار كامل: watch.ps1
--- سكربت مش موجود + مفيش WorkingDirectory + settings افتراضي  (كود 1)
  - السكربت مش موجود: C:\tools\nope.ps1
  - WorkingDirectory فاضي
  - ExecutionTimeLimit لسه PT72H (الافتراضي)
--- Register-ScheduledTask فيه -WhatIf؟
False
~~~

**ليه regex بديلين؟** [[-File "C:\..."]] بعلامات تنصيص (لو المسار فيه مسافة) أو [[-File watch.ps1]] من غيرها. [[$Matches[1]]] بيتملا في الحالة الأولى و [[$Matches[2]]] في التانية.

**[[IsPathRooted]]** بيقول المسار بيبدأ من درايف ولا لأ، من غير ما يسأل الديسك. و [[Test-Path]] بعده بيتأكد إن الملف موجود فعلًا، لأن مسار كامل غلط ([[C:\tools\nope.ps1]]) بيدّي [[0x80070002]] في [[LastTaskResult]].

**[[-match [regex]::Escape($need)]]**: الشرطة مش حرف خاص في regex، بس [[Escape]] عادة كويسة لأي نص جاي من برّه.

**أهم سطر في الناتج هو الأخير**: [[Register-ScheduledTask]] مفيهوش [[-WhatIf]]، فالفحص ده هو الـ «WhatIf» بتاعك. شغّله في [[setup-task.ps1]] قبل التسجيل، ولو رجع ١ متسجّلش.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي محتاجة تفتكر تشغّلها مش أداة مراقبة. المراقبة معناها إنها بتشتغل من غيرك.`,
            how: R`[[Register-ScheduledTask]] **مش بيدعم** [[-WhatIf]] (تقدر تتأكد: [[(Get-Command Register-ScheduledTask).Parameters.Keys -contains 'WhatIf']] بترجّع [[False]]). عشان كده الفصل بين [[New-ScheduledTask]] و [[Register-ScheduledTask]] مفيد: الأول بيبنيلك التعريف في الذاكرة وتقدر تراجعه، والتاني بيسجّل.

الـ trigger [[-Once]] مع [[-RepetitionInterval]] هو أبسط طريقة لـ «كل ساعة». وممكن تزوّد [[-RepetitionDuration]] لو عايزه يقف بعد مدة.

[[-MultipleInstances]] في [[New-ScheduledTaskSettingsSet]] ليها تلات قيم (اتجرّب في 5.1 و 7): [[IgnoreNew]] (تجاهل الجديدة لو القديمة شغالة) و [[Parallel]] (شغّلهم مع بعض) و [[Queue]] (الجديدة تستنى القديمة تخلص). وفيه قيمة رابعة «اقفل القديمة» في Task Scheduler نفسه (من الواجهة)، بس مش من الـ parameter ده. لأداة فحص، [[IgnoreNew]] هي الصح: لو الفحص اتعلّق، متشغّلش عشرة فوق بعض.

[[-ExecutionTimeLimit]] شبكة أمان: لو السكربت اتعلّق، ويندوز بيقتله. من غيرها، عملية معلّقة ممكن تفضل شهر.

[[-StartWhenAvailable]] بتخلي الميعاد اللي فات وانت مقفل يتعوّض لما تفتح.

و [[-RunLevel Highest]] بتشغّلها بصلاحيات admin — **متحطهاش** إلا لو الأداة محتاجة فعلًا. أداة بتقرا بس مش محتاجة.

ولو اخترت [[-LogonType S4U]] أو «Run whether user is logged on or not»، المهمة هتشتغل من غير جلسة، وساعتها أي toast أو نافذة **مش هتظهر** خالص.

ولو حابب تنقل نفس المهمة لجهاز تاني: [[Export-ScheduledTask -TaskName 'pc-watch']] بتطلّع XML، و [[Register-ScheduledTask -Xml]] بتسجّله هناك.`,
            when: R`أي سكربت عايزه يشتغل بتكرار أو عند حدث. وقبل الجدولة بيوم على الأقل، شغّله بإيدك بنفس الـ arguments (درس ٥).`,
            mistakes: R`تنسى [[-NoProfile]] فالمهمة تاخد وقت أو تفشل بسبب حاجة في الـ profile. أو تستخدم مسار نسبي للسكربت فمش يتلاقى. أو تنسى [[-NonInteractive]] فأول [[Read-Host]] يعلّق المهمة للأبد. أو تحط [[-RunLevel Highest]] من غير داعي. أو تنسى [[-Force]] فمتعرفش تحدّث المهمة بعد تعديل.`
          },
          teach: R`## أربع قطع

| الأمر | بيجاوب على |
|---|---|
| [[New-ScheduledTaskAction]] | **إيه** يتنفّذ: البرنامج والـ arguments والفولدر اللي يبدأ فيه |
| [[New-ScheduledTaskTrigger]] | **إمتى**: مرة، أو يومي، أو عند الإقلاع، ومعاها التكرار |
| [[New-ScheduledTaskSettingsSet]] | **بأي قيود**: البطارية، وأقصى وقت، ولو النسخة اللي قبلها لسه شغالة |
| [[New-ScheduledTaskPrincipal]] | **تحت أي حساب**، وبصلاحيات عادية ولا admin |

و [[New-ScheduledTask]] بيجمّعهم في object، و [[Register-ScheduledTask]] بيحطه على الجهاز.

---

## ١. الـ action: تلات حاجات مش اختيارية

~~~powershell setup-task.ps1
$action = New-ScheduledTaskAction -Execute (Get-Command pwsh).Source -WorkingDirectory (Split-Path $tool) -Argument (
    '-NoProfile -NonInteractive -WindowStyle Hidden -File "{0}" -Quiet' -f $tool)
~~~

| الحتة | ليه |
|---|---|
| [[-NoProfile]] | الـ profile بتاعك مش بيتحمّل في المهمة. أي دالة فيه مش موجودة |
| [[-NonInteractive]] | مفيش حد يرد. أي [[Read-Host]] هيرمي error فورًا |
| المسار الكامل | المجلد الحالي مش بتاعك |
| [[-WindowStyle Hidden]] | من غيرها نافذة سودا بتفتح وتقفل كل ساعة |
| [[(Get-Command pwsh).Source]] | مسار [[pwsh.exe]] الحقيقي بدل ما تخمّنه |

---

## ٢. ابنيه وشوفه قبل ما تسجّله

[[Register-ScheduledTask]] **مش بيدعم** [[-WhatIf]]:

~~~powershell PowerShell 7.7
(Get-Command Register-ScheduledTask).Parameters.Keys -contains 'WhatIf'
~~~

~~~text الناتج (اتشغّل فعلًا، ونفسه في 5.1)
False
~~~

عشان كده بنفصل الخطوتين: [[New-ScheduledTask]] بيبني في الذاكرة، وتقدر تبص:

~~~text $task.Actions  (اتشغّل فعلًا · ويندوز 11 · PowerShell 7.7)
Execute          : C:\Users\student\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe
Arguments        : -NoProfile -NonInteractive -WindowStyle Hidden -File "C:\Users\student\lab\watch\watch.ps1" -Quiet
WorkingDirectory : C:\Users\student\lab\watch
~~~

[[pwsh]] هنا متسطّب من Microsoft Store، فـ [[(Get-Command pwsh).Source]] رجّع الاختصار اللي في [[WindowsApps]] (وفي 5.1 نفس السطر رجّع اختصار تاني: [[C:\Users\student\AppData\Local\Microsoft\WindowsApps\pwsh.exe]]؛ الاتنين بيشغّلوا نفس البرنامج). ولو اتسطّب من MSI هتلاقيه [[C:\Program Files\PowerShell\7\pwsh.exe]]. عشان كده بنسأل [[Get-Command]] بدل ما نكتب المسار.

~~~text $task.Settings  (اتشغّل فعلًا، ونفسه في 5.1)
StartWhenAvailable         : True
ExecutionTimeLimit         : PT5M
MultipleInstances          : IgnoreNew
DisallowStartIfOnBatteries : False
~~~

و [[$task.GetType().Name]] بترجّع [[CimInstance]] (جرّبناها في 7.7 و 5.1)، و [[Get-ScheduledTask -TaskName 'pc-watch']] بيرمي [[No MSFT_ScheduledTask objects found with property 'TaskName' equal to 'pc-watch']] (نفس الرسالة اللي في تمرين الدرس الجاي). يعني لحد دلوقتي مفيش حاجة اتسجّلت.

> المواعيد بتتخزّن بتوقيت UTC: ٩ الصبح على جهاز التجربة (+02:00) اتكتبت في [[$trigger.StartBoundary]] كـ [[...T07:00:00Z]]. ده طبيعي.

---

## ٣. الـ trigger: كل ساعة

~~~powershell
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).Date.AddHours(9) -RepetitionInterval (New-TimeSpan -Hours 1)
~~~

[[-Once]] + [[-RepetitionInterval]] = «ابدأ ٩ الصبح وكرّر كل ساعة». وفيه كمان [[-Daily]] و [[-Weekly]] و [[-AtStartup]] و [[-AtLogOn]].

---

## ٤. الـ settings: شبكات الأمان

~~~powershell
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit (New-TimeSpan -Minutes 5) -MultipleInstances IgnoreNew
~~~

| الإعداد | بيحميك من |
|---|---|
| [[-ExecutionTimeLimit]] | سكربت اتعلّق وفضل شهر |
| [[-MultipleInstances IgnoreNew]] | عشر نسخ شغالة فوق بعض |
| [[-StartWhenAvailable]] | ميعاد فات والجهاز كان مقفول |
| [[-AllowStartIfOnBatteries]] | لابتوب مش بيفحص وهو على البطارية |

---

## ٥. الـ principal: صلاحيات بالقد

~~~powershell
$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
~~~

[[Limited]] يعني **مش admin**. أداة بتقرا المساحة وحالة الخدمات مش محتاجة أكتر من كده.

و [[-LogonType Interactive]] يعني تشتغل وانت داخل بحسابك. البديل ([[S4U]]، أو «Run whether user is logged on or not») بيشغّلها حتى وانت بره — بس ساعتها **مفيش toast هيظهر**، لأن مفيش جلسة.

---

## ٦. والتسجيل

~~~powershell مرة واحدة
Register-ScheduledTask -TaskName 'pc-watch' -InputObject $task -Force
~~~

[[-Force]] بتستبدل المهمة لو موجودة، فتقدر تشغّل [[setup-task.ps1]] تاني بعد أي تعديل.

وللشيل:

~~~powershell
Unregister-ScheduledTask -TaskName 'pc-watch' -Confirm:$false
~~~

---

## الخلاصة

- أربع قطع: إيه، وإمتى، وبأي قيود، وتحت أي حساب.
- [[New-ScheduledTask]] بيبني في الذاكرة — راجع التعريف قبل ما تسجّل.
- [[Register-ScheduledTask]] **مش** بيدعم [[-WhatIf]].
- [[-NoProfile]] و [[-NonInteractive]] والمسار الكامل: تلاتتهم لنفس السبب.
- [[-ExecutionTimeLimit]] و [[IgnoreNew]] شبكات أمان، مش زينة.
- [[Limited]] مش [[Highest]]، إلا لو محتاج فعلًا.`,
          sol: R`اللي اتشغّل فعلًا هو **بناء** التعريف ومراجعته — ده كله في الذاكرة ومش بيغيّر حاجة على الجهاز. وسطر [[Register-ScheduledTask]] نفسه متشغّلش هنا عشان بيسجّل مهمة فعلية على الجهاز؛ صيغته من توثيق مايكروسوفت الرسمي، وهو السطر اللي هتشغّله انت مرة واحدة بعد ما تراجع التعريف.`,
          solCode: R`$task = New-ScheduledTask -Action $action -Trigger $trigger -Settings $settings -Principal $principal
$task.Actions | Format-List Execute, Arguments, WorkingDirectory
$task.GetType().Name
'مسجّلة؟ ' + [bool](Get-ScheduledTask -TaskName 'pc-watch' -ErrorAction Ignore)

# الناتج (اتشغّل فعلًا على ويندوز 11 و PowerShell 7.7):
# Execute          : C:\Users\student\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe
# Arguments        : -NoProfile -NonInteractive -WindowStyle Hidden -File "C:\Users\student\lab\watch\watch.ps1" -Quiet
# WorkingDirectory : C:\Users\student\lab\watch
# CimInstance
# مسجّلة؟ False`
        },

        {
          cmd: "مشروع ٤ — لما يفشل وانت مش موجود",
          pre: ["ps/مشروع ٤ — خليه يشتغل لوحده", "ps/-ErrorAction و $Error"],
          ref: [
            { t: "Microsoft Learn: Get-ScheduledTaskInfo", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/get-scheduledtaskinfo" },
            { t: "Microsoft Learn: Get-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/get-scheduledtask" },
            { t: "Microsoft Learn: Start-ScheduledTask", url: "https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/start-scheduledtask" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: Read-Host", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host" },
          ],
          title: "LastTaskResult وفخاخ البيئة: اعرف ليه وقعت",
          learn: R`تقرا نتيجة آخر تشغيل، وتعيد إنتاج بيئة المهمة بإيدك عشان تشوف الخطأ.`,
          out: R`تفتح الجهاز الصبح وتعرف في دقيقة إيه اللي حصل الليل.`,
          use: {
            prog: R`«بيشتغل عندي» بيتحل بنفس الطريقة دايمًا: اعرف الفرق بين البيئتين، وأعد إنتاج بيئة الفشل. والفروق هنا تلاتة بس: المجلد الحالي، والـ profile، والتفاعل.`,
            net: R`على سيرفر، كل الأدوات بتشتغل مجدولة. القدرة إنك تعرف ليه مهمة فشلت من غير ما تكون موجودة هي نص شغل التشغيل.`,
            cs: R`كود الخروج هو قناة الاتصال الوحيدة بين عملية وبين اللي شغّلها. الـ Task Scheduler بيسجّله، فتصميمه كويس بيدّيك تشخيص مجاني.`,
          },
          desc: R`المهمة اتجدولت. الصبح بتفتح الجهاز وتلاقي إن مفيش إشعار جه — وده ممكن يبقى معناه حاجتين: كله تمام، أو الأداة نفسها فشلت.

فيه تلات مصادر تقولك:

**[[Get-ScheduledTaskInfo]]** بترجّع [[LastRunTime]] و [[LastTaskResult]] و [[NextRunTime]]. الـ [[LastTaskResult]] هو كود الخروج بتاع السكربت — أو كود من ويندوز نفسه لو المهمة مشتغلتش أصلًا.

**اللوج بتاعك.** لو الأداة اشتغلت وكتبت، آخر سطر فيه بيقولك وصلت لفين.

**Event Viewer**، في [[Applications and Services Logs > Microsoft > Windows > TaskScheduler]]. مفيد لما المهمة مشتغلتش خالص.

والأكواد اللي هتشوفها كتير في [[LastTaskResult]] بتبقى hex متحوّلة لعشري، وشكلها غريب لحد ما تحوّلها:

[[0]] نجاح.
[[1]] السكربت رجّع ١ — ده كود الخروج بتاعك انت.
[[267011]] = [[0x41303]] المهمة متشغلتش لسه.
[[267009]] = [[0x41301]] شغالة دلوقتي.
[[267014]] = [[0x41306]] اتقفلت (غالبًا عدّت الـ ExecutionTimeLimit).
[[2147942402]] = [[0x80070002]] الملف مش موجود — المسار غلط.

وأغلب الفشل بيرجع لتلات فروق بين بيئتك وبيئة المهمة: **المجلد الحالي**، و**الـ profile**، و**مفيش حد يرد**.`,
          example: R`# شوف نتيجة آخر تشغيل
Get-ScheduledTask -TaskName 'pc-watch' | Get-ScheduledTaskInfo |
    Format-List LastRunTime, LastTaskResult, NextRunTime, NumberOfMissedRuns

# حوّل الكود لـ hex عشان تعرف معناه
'0x{0:X8}' -f 267011

# شغّلها دلوقتي من غير ما تستنى الميعاد
Start-ScheduledTask -TaskName 'pc-watch'

# وآخر سطور من اللوج بتاعك
Get-Content "$env:LOCALAPPDATA\pc-watch\watch.jsonl" -Tail 5 |
    ForEach-Object { $_ | ConvertFrom-Json } | Format-Table t, name, ok, value

# وأهم حاجة: أعد إنتاج بيئة المهمة بالظبط
Set-Location C:\
pwsh -NoProfile -NonInteractive -File "$HOME\lab\watch\watch.ps1"
"كود الخروج: $LASTEXITCODE"`,
          lines: [
            R`[[Get-ScheduledTask -TaskName 'pc-watch']] بيجيب تعريف المهمة اللي سجّلناها (قراية بس)، والـ pipe بيبعت الـ object ده لـ [[Get-ScheduledTaskInfo]] اللي بيجيب **تاريخ تشغيلها**: آخر مرة اشتغلت وخرجت بكام. التعريف لوحده مش فيه النتايج دي، عشان كده محتاج الأمرين.`,
            R`[[Format-List]] بيعرض الأربع خصايص دي بس، كل واحدة في سطر. [[LastTaskResult]] هو المفتاح: صفر يعني السكربت خرج بصفر، ورقم صغير زي 1 ده كود الخروج بتاع سكربتك، ورقم كبير غريب يبقى كود من ويندوز. و [[NumberOfMissedRuns]] بيقولك كام ميعاد فات من غير تشغيل.`,
            R`عامل [[-f]] بيحط الرقم مكان [[{0}]]، و [[X8]] معناها اكتبه hex بحروف كبيرة في ٨ خانات. [[267011]] بيطلع [[0x00041303]]، ودي «المهمة متشغلتش لسه». الأكواد اللي بتبدأ بـ [[0x4130]] جاية من الـ Task Scheduler نفسه مش من سكربتك، ومعناها بيبان بس لما تشوفها hex.`,
            R`[[Start-ScheduledTask]] بيقول للـ Task Scheduler شغّلها دلوقتي بنفس تعريفها (نفس الحساب والـ arguments)، فمتستناش ساعة عشان تجرّب. وهو بيرجع على طول من غير ما يستنى السكربت يخلص، فلو بصّيت على [[LastTaskResult]] فورًا ممكن تلاقيها لسه شغالة.`,
            R`[[Get-Content -Tail 5]] بيقرا آخر ٥ سطور بس من اللوج، وده اللي يهمك: الدورة الأخيرة. والمسار هنا تحت [[$env:LOCALAPPDATA]]، يعني فولدر بيانات البرامج بتاع اليوزر، مسار مطلق مش مربوط بالفولدر الحالي.`,
            R`كل سطر نص JSON، فـ [[$_ | ConvertFrom-Json]] بيحوّله لـ object، و [[Format-Table]] بيعرض الأعمدة [[t]] و [[name]] و [[ok]] و [[value]]. لو آخر سطر وقته قديم، يبقى الأداة مكتبتش أصلًا في آخر تشغيل، يعني وقعت قبل ما توصل للوج.`,
            R`**دي أهم خطوة**: بتقف في فولدر مش فولدر السكربت، زي المهمة بالظبط لما تبدأ من غير [[-WorkingDirectory]] (غالبًا بتبدأ في System32). كده أي مسار نسبي جوه السكربت هيفشل قدامك بدل ما يفشل الساعة ٣ الفجر.`,
            R`بتشغّل السكربت في عملية pwsh جديدة بنفس الـ arguments الأساسية اللي في الـ action: [[-NoProfile]] (من غير دوالك اللي في الـ profile) و [[-NonInteractive]] (أي سؤال يرمي) و [[-File]] بمسار كامل. لو فشل هنا، هتشوف رسالة الخطأ بعينك بدل ما تخمّن من رقم.`,
            R`[[$LASTEXITCODE]] بيشيل كود الخروج بتاع آخر برنامج خارجي اشتغل، وهنا هو الـ pwsh اللي لسه خلص، يعني نفس الرقم اللي المهمة كانت هتسجّله في [[LastTaskResult]]. والـ [["..."]] بيحط قيمته جوه النص.`,
          ],
          try: R`خلي سكربتك يقرا ملف بمسار **نسبي** ([[.\checks.txt]])، شغّله من فولدره (هيشتغل)، وبعدين [[Set-Location C:\]] وشغّله بالمسار الكامل (هيفشل). وبعدين غيّر المسار لـ [[$PSScriptRoot\checks.txt]] وجرّب تاني من [[C:\]].`,
          practice: [
            { lvl: 'سريع', t: R`حوّل التلات أكواد دول لـ hex بـ [[-f]]: [[267011]] و [[2147942402]] و [[267014]]. وبعدين اسأل عن مهمة مش موجودة: [[Get-ScheduledTask -TaskName 'no-such-task']].`, done: R`بيطلعوا [[0x00041303]] و [[0x80070002]] و [[0x00041306]] وتقدر تقول معنى كل واحد من غير ما تبص. والسؤال الأخير بيرمي «No MSFT_ScheduledTask objects found with property 'TaskName'...»، وده اللي هتشوفه لو كتبت اسم المهمة غلط.`, sol: R`~~~powershell
267011, 2147942402, 267014 | ForEach-Object { '{0} = 0x{0:X8}' -f $_ }
try { Get-ScheduledTask -TaskName 'no-such-task' -ErrorAction Stop } catch { $_.Exception.Message; $_.FullyQualifiedErrorId }
~~~

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
267011 = 0x00041303
2147942402 = 0x80070002
267014 = 0x00041306
No MSFT_ScheduledTask objects found with property 'TaskName' equal to 'no-such-task'.  Verify the value of the property and retry.
CmdletizationQuery_NotFound_TaskName,Get-ScheduledTask
~~~

**[[{0:X8}]]**: [[X]] يعني hex بحروف كبيرة، و [[8]] يعني ٨ خانات بأصفار على الشمال. و [[{0}]] مرتين بيستخدم نفس القيمة.

**المعاني** (من جدول الدرس): [[0x00041303]] المهمة متشغلتش ولا مرة لسه، [[0x80070002]] الملف مش موجود (المسار في الـ action غلط)، [[0x00041306]] اتقفلت، غالبًا عدّت [[ExecutionTimeLimit]].

**رسالة الاسم الغلط** فيها [[MSFT_ScheduledTask]] لأن أوامر الجدولة مبنية على CIM (نفس [[Get-CimInstance]])، فالرسالة طالعة من طبقة CIM مش من الجدولة نفسها. لو شفتها، أول حاجة: اتأكد من الاسم بـ [[Get-ScheduledTask *watch*]].` },
            { lvl: 'تطبيق', t: R`الفخ الصامت: سكربت فيه [[$n = Read-Host 'name']] وبعده سطر بيطبع، وسكربت تاني بينادي دالة موجودة في الـ profile بس. شغّل الاتنين بـ [[pwsh -NoProfile -NonInteractive -File]] واطبع [[$LASTEXITCODE]]. وبعدين حط [[$ErrorActionPreference = 'Stop']] في أولهم وشغّل تاني.`, done: R`من غير [[Stop]] الاتنين بيطبعوا error أحمر بس بيكمّلوا للآخر والكود [[0]]: المهمة المجدولة كانت هتبان ناجحة وهي فشلت. ومع [[Stop]] الاتنين بيقفوا عند السطر الغلط والكود [[1]]. ونفس النتيجة في [[powershell]] 5.1.`, sol: R`~~~powershell
'$n = Read-Host ''name''' , '"بعد Read-Host: [$n]"' | Set-Content .\ask.ps1 -Encoding utf8
'Get-ProfileHelper' , '"بعد الدالة"' | Set-Content .\usefn.ps1 -Encoding utf8
# نفس الاتنين بس أول سطر فيهم $ErrorActionPreference = 'Stop'
"$__bt$ErrorActionPreference = 'Stop'", '$n = Read-Host ''name''' , '"بعد Read-Host: [$n]"' | Set-Content .\ask-stop.ps1 -Encoding utf8
"$__bt$ErrorActionPreference = 'Stop'", 'Get-ProfileHelper' , '"بعد الدالة"' | Set-Content .\usefn-stop.ps1 -Encoding utf8
foreach ($f in 'ask', 'usefn', 'ask-stop', 'usefn-stop') {
    "--- $f.ps1"
    pwsh -NoProfile -NonInteractive -File ".\$f.ps1"
    "LASTEXITCODE: $LASTEXITCODE"
}
~~~

~~~text الناتج (PowerShell 7.7)
--- ask.ps1
Read-Host: C:\Users\student\lab\ask.ps1:1
Line |
   1 |  $n = Read-Host 'name'
     |       ~~~~~~~~~~~~~~~~
     | PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.

بعد Read-Host: []
LASTEXITCODE: 0
--- usefn.ps1
Get-ProfileHelper: C:\Users\student\lab\usefn.ps1:1
Line |
   1 |  Get-ProfileHelper
     |  ~~~~~~~~~~~~~~~~~
     | The term 'Get-ProfileHelper' is not recognized as a name of a cmdlet, function, script file, or executable
     | program. Check the spelling of the name, or if a path was included, verify that the path is correct and try
     | again.

بعد الدالة
LASTEXITCODE: 0
--- ask-stop.ps1
Read-Host: C:\Users\student\lab\ask-stop.ps1:2
Line |
   2 |  $n = Read-Host 'name'
     |       ~~~~~~~~~~~~~~~~
     | PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.

LASTEXITCODE: 1
--- usefn-stop.ps1
Get-ProfileHelper: C:\Users\student\lab\usefn-stop.ps1:2
Line |
   2 |  Get-ProfileHelper
     |  ~~~~~~~~~~~~~~~~~
     | The term 'Get-ProfileHelper' is not recognized as a name of a cmdlet, function, script file, or executable
     | program. Check the spelling of the name, or if a path was included, verify that the path is correct and try
     | again.

LASTEXITCODE: 1
~~~

في 5.1 ([[powershell -NoProfile -NonInteractive -File]]) نفس الأكواد بالظبط (٠ و ٠ و ١ و ١)، والرسالة بتقول [[Windows PowerShell is in NonInteractive mode]] وبالشكل القديم بتاع الأخطاء ([[+ CategoryInfo ...]]).

**ده أخطر فخ في الجدولة**: من غير [[Stop]] الـ error أحمر بس بيوقّف **السطر بتاعه بس** (نوعه statement-terminating: [[try/catch]] بيمسكه، لكن من غير [[try]] السكربت بيكمّل من السطر اللي بعده)، فالسكربت كمّل ([[بعد Read-Host: []]] بقيمة فاضية، و [[بعد الدالة]] اتطبعت)، وخرج بـ ٠. يعني [[LastTaskResult]] هيبقى ٠ والمهمة «نجحت»، وانت ممكن تكون كتبت لوج فاضي أو مسحت حاجة بناءً على [[$n]] الفاضي.

**مع [[$ErrorActionPreference = 'Stop']]** أي error بقى terminating: السكربت وقف عند السطر الغلط، والسطر اللي بعده مطبعش، والكود بقى ١. والـ ١ ده هيبان في [[LastTaskResult]]، وده اللي انت عايزه.

**ليه الدالة مش موجودة؟** [[-NoProfile]] = الـ profile متحمّلش. وده نفس اللي بيحصل في المهمة المجدولة، فالتجربة دي بتعيد إنتاجه بالظبط.` },
            { lvl: 'تحدي', t: R`اعمل [[check-watch.ps1]] (dead man's switch): بيقرا آخر سطر في اللوج، ولو [[t]] بتاعه أقدم من ساعتين يطبع «الأداة واقفة» ويخرج بـ ١. عشان سكوت الإشعارات ميتفهمش إن كله تمام.`, done: R`لوج آخر سطر فيه من ٣ ساعات (اكتبه بإيدك بـ [[(Get-Date).AddHours(-3)]]) → «واقفة» وكود ١. سطر من دقيقة → كود ٠. لوج مش موجود أو آخر سطر تالف → «واقفة» وكود ١ برضه، مش error أحمر.`, sol: R`~~~powershell
# check-watch.ps1
param([string]$Log = "$env:LOCALAPPDATA\pc-watch\watch.jsonl", [int]$MaxAgeHours = 2)
function Stop-Dead([string]$Why) { "الأداة واقفة: $Why"; exit 1 }
if (-not (Test-Path $Log)) { Stop-Dead "مفيش لوج في $Log" }
$last = Get-Content $Log -Tail 1 -Encoding utf8
if (-not $last) { Stop-Dead 'اللوج فاضي' }
try { $t = [datetime](($last | ConvertFrom-Json -ErrorAction Stop).t) }
catch { Stop-Dead 'آخر سطر في اللوج تالف' }
$age = (Get-Date) - $t
if ($age.TotalHours -gt $MaxAgeHours) { Stop-Dead ("آخر تشغيل من {0:N1} ساعة" -f $age.TotalHours) }
"شغالة: آخر تشغيل من {0:N0} دقيقة" -f $age.TotalMinutes
exit 0
~~~

التجربة على لوج في فولدر التجربة ([[LOCALAPPDATA]] متحوّل للمعمل)، بسطور مكتوبة بإيدي:

~~~text الناتج (PowerShell 7.7، ونفسه في 5.1)
--- مفيش لوج
الأداة واقفة: مفيش لوج في C:\Users\student\lab\AppData\Local\pc-watch\watch.jsonl
كود: 1
--- آخر سطر من ٣ ساعات
الأداة واقفة: آخر تشغيل من 3.0 ساعة
كود: 1
--- آخر سطر من دقيقة
شغالة: آخر تشغيل من 1 دقيقة
كود: 0
--- آخر سطر تالف
الأداة واقفة: آخر سطر في اللوج تالف
كود: 1
~~~

**[[Get-Content -Tail 1]]** بيقرا آخر سطر من غير ما يمر على الملف كله، فالفحص سريع حتى لو اللوج كبير.

**كل حالة شاذة = «واقفة»**: مفيش ملف، ملف فاضي، سطر تالف (الأداة وقعت وهي بتكتب). القاعدة نفسها بتاعة الفحص اللي مرجّعش حاجة: لو مش متأكد إنها شغالة، اعتبرها واقفة.

**ليه سكربت منفصل؟** لو الأداة ماتت، مينفعش هي اللي تقولك إنها ماتت. [[check-watch.ps1]] بيتشغّل من مكان تاني: مهمة تانية، أو أول ما تفتح الترمنال من الـ profile، أو من جهاز تاني بيقرا اللوج. وكوده ١ بيوصلك بأي طريقة بتوصّل إشعار.

**[[exit]] جوه دالة [[Stop-Dead]]** هنا مقصود: ده سكربت بيتشغّل لوحده، مش موديول (درس مشروع ٣)، فـ [[exit]] بتقفل السكربت بالكود ده وده المطلوب.` },
          ],
          flag: "script",
          deep: {
            why: R`الأداة اللي بتشتغل وانت مش موجود بتفشل وانت مش موجود كمان. ولو مش عارف تعرف ليه في دقيقة، هتسيبها مكسورة.`,
            how: R`[[LastTaskResult]] بيتخزّن كـ [[uint32]]. الأكواد من الـ Task Scheduler نفسه بتبدأ بـ [[0x00041300]] ([[SCHED_S_*]])، والأكواد اللي من ويندوز بتبدأ بـ [[0x8007]] ([[HRESULT]] ملفوف حوالي كود خطأ ويندوز عادي: [[0x80070002]] = [[ERROR_FILE_NOT_FOUND]] = ٢).

أما الأرقام الصغيرة ([[0]] و [[1]] و [[2]]) فدي كود الخروج بتاع سكربتك انت. وعشان كده كود خروج معبّر (درس ١) بيدّيك تشخيص من غير ما تفتح أي لوج.

والفروق التلاتة بين بيئتك وبيئة المهمة:

**المجلد الحالي** بيبقى [[C:\Windows\System32]] أو اللي في [[-WorkingDirectory]]. الحل: [[$PSScriptRoot]] لأي مسار جوه السكربت.

**الـ profile** مش بيتحمّل (ولا المفروض يتحمّل). أي [[function]] أو [[alias]] أو متغير بيئة بتحطه في [[$PROFILE]] مش موجود.

**مفيش حد يرد**: [[Read-Host]] و [[Get-Credential]] و [[ShouldContinue]] كلهم بيرموا error. جرّبت:

~~~text pwsh -NoProfile -NonInteractive -File ./ask.ps1  (اتشغّل فعلًا)
فشل: PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.
~~~

وفيه فروق أصغر: متغيرات البيئة اللي ضفتها بعد آخر تسجيل دخول، ومحركات الشبكة المربوطة (مش موجودة لو المهمة شغالة من غير جلسة)، و [[$env:TEMP]] اللي بيبقى مختلف لو المهمة شغالة كـ SYSTEM.

وللتشخيص الأعمق: [[Get-WinEvent -LogName 'Microsoft-Windows-TaskScheduler/Operational']]، بس اللوج ده مقفول افتراضيًا ومحتاج تفتحه.`,
            when: R`بعد أول ليلة من الجدولة، وكل مرة تعدّل في السكربت بعدها.`,
            mistakes: R`تشوف [[LastTaskResult = 267011]] وتفتكرها خطأ — دي معناها «متشغلتش لسه». أو تجرّب السكربت من فولدره وتستنتج إنه شغّال، وهو بيفشل من [[C:\]]. أو تستخدم دالة من [[$PROFILE]] جوه السكربت. أو تسيب [[Read-Host]] في مسار نادر فالمهمة تعلّق لحد ما الـ ExecutionTimeLimit تقتلها.`
          },
          teach: R`## الصبح: مفيش إشعار. يعني إيه؟

يا إما كله تمام، يا إما الأداة نفسها ماتت. تلات حاجات بيقولوا:

| المصدر | بيقولك |
|---|---|
| [[Get-ScheduledTaskInfo]] | اشتغلت إمتى، وخرجت بكام |
| اللوج بتاعك | وصلت لفين قبل ما تقع |
| Event Viewer | لو مشتغلتش خالص |

---

## ١. نتيجة آخر تشغيل

~~~powershell PowerShell 7.7
Get-ScheduledTask -TaskName 'pc-watch' | Get-ScheduledTaskInfo |
    Format-List LastRunTime, LastTaskResult, NextRunTime, NumberOfMissedRuns
~~~

~~~text مثال حقيقي من مهمة ويندوز موجودة على الجهاز (MareBackup، اتشغّل فعلًا في 7.7 و 5.1)
LastRunTime        : 11/30/1999 12:00:00 AM
LastTaskResult     : 267011
NextRunTime        :
NumberOfMissedRuns : 0
~~~

[[11/30/1999]] و [[267011]] مع بعض معناهم حاجة واحدة: **المهمة دي متشغلتش ولا مرة**. التاريخ ده هو «مفيش تاريخ».

---

## ٢. الكود بيتقري بالـ hex

~~~powershell PowerShell 7.7
267008,267009,267010,267011,267012,267014,2147942402,1 | ForEach-Object {
    [pscustomobject]@{ Decimal = $_; Hex = '0x{0:X8}' -f $_ }
}
~~~

~~~text الناتج (اتشغّل فعلًا)
   Decimal Hex
   ------- ---
    267008 0x00041300
    267009 0x00041301
    267010 0x00041302
    267011 0x00041303
    267012 0x00041304
    267014 0x00041306
2147942402 0x80070002
         1 0x00000001
~~~

| الكود | معناه |
|---|---|
| [[0]] | نجاح: السكربت خلص وخرج بصفر |
| [[1]] أو [[2]] | **كود الخروج بتاع سكربتك انت** |
| [[0x41300]] | جاهزة للميعاد الجاي |
| [[0x41301]] | شغالة دلوقتي ولسه مخلصتش، فاستنى وبص تاني |
| [[0x41302]] | متوقّفة (Disabled): حد قفلها، فمش هتشتغل في ميعادها |
| [[0x41303]] | متشغلتش ولا مرة لسه، ودي مش خطأ |
| [[0x41306]] | اتقفلت — غالبًا عدّت [[ExecutionTimeLimit]] |
| [[0x80070002]] | الملف مش موجود — المسار غلط |

اللي بيبدأ بـ [[0x4130]] جاي من الـ Task Scheduler. اللي بيبدأ بـ [[0x8007]] جاي من ويندوز. الأرقام الصغيرة بتاعتك انت — وده السبب اللي يخلي كود خروجك معبّر (درس ١).

---

## ٣. الفرق التالت والأخطر: المجلد الحالي

ده أكتر سبب للفشل. سكربت فيه:

~~~powershell env.ps1
Write-Host "PWD          = $PWD"
Write-Host "PSScriptRoot = $PSScriptRoot"
Write-Host "نسبي  : $(Test-Path .\needed.txt)"
Write-Host "مطلق : $(Test-Path "$PSScriptRoot\needed.txt")"
~~~

من فولدر السكربت:

~~~text اتشغّل فعلًا (7.7 و 5.1)
PWD          = C:\Users\student\lab\watch
PSScriptRoot = C:\Users\student\lab\watch
نسبي  : True
مطلق : True
~~~

ومن [[C:\]] — زي مهمة مجدولة اتسجّلت من غير [[-WorkingDirectory]]، اللي بتبدأ في فولدر مش بتاعك (غالبًا System32). مهمتنا فيها [[-WorkingDirectory]]، بس السكربت لازم يشتغل صح حتى لو حد شالها:

~~~text اتشغّل فعلًا (7.7 و 5.1)
PWD          = C:\
PSScriptRoot = C:\Users\student\lab\watch
نسبي  : False
مطلق : True
~~~

**[[نسبي : False]]** — ده هو الفشل. السكربت نفسه، والملف موجود، والفرق إنك واقف فين.

> [[$PSScriptRoot]] بيبقى فولدر السكربت دايمًا، مهما كنت واقف فين. استخدمه لأي مسار جوه سكربت هيتجدول.

---

## ٤. والفرقين التانيين

~~~text pwsh -NoProfile -NonInteractive -File ./ask.ps1  (اتشغّل فعلًا)
فشل: PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.
~~~

([[ask.ps1]] هنا فيه [[try/catch]] حوالين [[Read-Host]] عشان نطبع الرسالة. و 5.1 بيقول [[Windows PowerShell is in NonInteractive mode]].)

أي [[Read-Host]] أو [[Get-Credential]] أو [[ShouldContinue]] في مسار نادر بيرمي هناك. والأخطر إن الـ error ده بيوقّف السطر بتاعه بس (statement-terminating): من غير [[try]] ومن غير [[$ErrorActionPreference = 'Stop']]، السكربت بيطبع error أحمر **ويكمّل** من السطر اللي بعده بقيمة فاضية، ويخرج بـ [[0]]. يعني [[LastTaskResult]] بيقول «نجحت» وهي فشلت. جرّبناه في تمرين الدرس بـ [[pwsh -NoProfile -NonInteractive -File]]: من غير [[Stop]] الكود ٠ في 7.7 و 5.1، ومع [[Stop]] الكود ١. عشان كده [[$ErrorActionPreference = 'Stop']] في أول أي سكربت هيتجدول، و [[-Force]] إجبارية في أي أداة بتسأل (مشروع ١).

والـ profile: [[-NoProfile]] معناها إن أي دالة أو alias حطيتها في [[$PROFILE]] **مش موجودة**، ونداها بيدّي نفس النوع من الـ error اللي بيكمّل بعده. السكربت لازم يبقى مكتفي بنفسه.

---

## ٥. الطريقة: أعد إنتاج البيئة

~~~powershell التشخيص في سطرين
Set-Location C:\
pwsh -NoProfile -NonInteractive -File "$HOME\lab\watch\watch.ps1"
"كود الخروج: $LASTEXITCODE"
~~~

نفس الـ arguments اللي في الـ action، ومن نفس المجلد. لو فشلت هنا، هتشوف الخطأ بعينك بدل ما تخمّن.

> و [[Start-ScheduledTask -TaskName 'pc-watch']] بتشغّلها حالًا، فمتستناش ساعة.

---

## ٦. قايمة فحص قبل ما تنام

- [[$PSScriptRoot]] في كل مسار، ومفيش ولا مسار نسبي.
- [[$ErrorActionPreference = 'Stop']] في أول السكربت، عشان أي error يوقّفه ويطلع كود غير الصفر.
- مفيش [[Read-Host]] ولا تأكيد في أي مسار، حتى النادر.
- مفيش حاجة من [[$PROFILE]].
- اللوج بيتكتب بمسار مطلق.
- كود خروج معبّر لكل حالة.
- جرّبتها بـ [[pwsh -NoProfile -NonInteractive -File <مسار كامل>]] من [[C:\]].

---

## الخلاصة

- [[LastTaskResult]]: الأرقام الصغيرة بتاعتك، و [[0x4130x]] من الجدولة، و [[0x8007xxxx]] من ويندوز.
- [[267011]] = متشغلتش لسه، مش خطأ.
- الفروق التلاتة: المجلد الحالي، والـ profile، ومفيش حد يرد.
- [[$PSScriptRoot]] بدل أي مسار نسبي.
- أعد إنتاج البيئة بإيدك من [[C:\]] — ده بيوفّر عليك ساعات تخمين.`,
          sol: R`التجربة اللي بتثبت فخ المجلد الحالي: نفس السكربت، ونفس الملف، والفرق إنك واقف فين. والمسار النسبي بيفشل من [[C:\]] بالظبط زي ما بيفشل في المهمة المجدولة.`,
          solCode: R`# من فولدر السكربت
pwsh -NoProfile -File ./env.ps1
# PWD          = C:\Users\student\lab\watch
# نسبي  : True
# مطلق : True

# ومن C:\ — زي مهمة مجدولة من غير -WorkingDirectory
Set-Location C:\; pwsh -NoProfile -File "C:\Users\student\lab\watch\env.ps1"
# PWD          = C:\
# PSScriptRoot = C:\Users\student\lab\watch
# نسبي  : False      <-- هنا الفشل
# مطلق : True

# (اتشغّل فعلًا على ويندوز 11 و PowerShell 7.7، ونفسه في 5.1)`
        }
      ]
    }
]);
