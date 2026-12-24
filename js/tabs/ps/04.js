// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "قراءة وكتابة الملفات",
      l: 1,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`نظرة سريعة على لوج`, what: R`سطرين لأي ملف لوج: عدد السطور بـ [[(Get-Content app.log).Count]]، وآخر ١٠ سطور بـ [[-Tail 10]]، وأول سطر (امتى اللوج بدأ) بـ [[-TotalCount 1]]. من درس «اقرا الملف».`, done: R`التلات أرقام بتطابق اللي بتشوفه لو فتحت الملف في notepad، والأمر بيخلص بسرعة حتى على لوج كبير، عشان [[-Tail]] بيقرا من آخر الملف.`, sol: R`**هتشوف إيه:** ٣ معلومات عن أي لوج في ثانية.

~~~powershell
(Get-Content app.log).Count
Get-Content app.log -TotalCount 1
Get-Content app.log -Tail 10
~~~

~~~text الناتج (لوج تجربة ٢٠٠ سطر، أول سطرين من الـ Tail بس، 7.7 و 5.1)
200
2026-01-31 10:00:01 INFO event 1
2026-01-31 10:03:11 INFO event 191
2026-01-31 10:03:12 WARN event 192
...
~~~

**ليه:** السطر الأول بيقرا الملف كله (عشان يعدّ لازم يقرا)، والتانيين بيقروا جزء بس: [[-TotalCount 1]] بيقف بعد أول سطر، و [[-Tail 10]] بيبدأ من آخر الملف. على لوج ضخم العدّ الأسرع [[(Get-Content app.log -ReadCount 0).Count]] أو [[[IO.File]::ReadAllLines()]] (تمرين القياس).

**وزيادة مفيدة (من التوثيق، لأنه أمر مبيخلصش لوحده):** [[Get-Content app.log -Tail 10 -Wait]] بيفضل مفتوح ويطبع أي سطر جديد بيتكتب (زي [[tail -f]])، وتقفله بـ Ctrl+C.` },
        { lvl: 'صغير', t: R`مولّد .env نضيف`, what: R`اعمل [[.env]] بـ [[Set-Content]] لأول سطر و [[Add-Content]] للباقي، من غير [[-Encoding utf8]] في 5.1 (هناك بيحط BOM)، بحيث الملف يطلع من غير BOM في النسختين: في 7 الـ default كويس، وفي 5.1 الـ default بتاع [[Set-Content]] (ANSI) آمن طول ما الملف كله حروف إنجليزي. من درس «اكتب في ملف».`, done: R`[[Format-Hex .env]] أول بايت فيه [[50]] (حرف P في PORT) مش [[EF BB BF]]، في النسختين. وتشغيله تاني بيسيب الملف بنفس السطور (Set-Content الأول بيمسح القديم) مش متكررة.`, sol: R`**هتشوف إيه:** [[.env]] من غير BOM في النسختين، وتشغيله تاني مبيكررش.

~~~powershell make-env.ps1
Set-Content .env 'PORT=3000'
Add-Content .env 'DB_HOST=localhost'
Add-Content .env 'DEBUG=false'
~~~

~~~powershell
.\make-env.ps1
.\make-env.ps1
Get-Content .env
Format-Hex .env | Select-Object -First 1
~~~

~~~text الناتج (7.7؛ 5.1 نفس البايتات بشكل عرض قديم)
PORT=3000
DB_HOST=localhost
DEBUG=false
0000000000000000 50 4F 52 54 3D 33 30 30 30 0D 0A 44 42 5F 48 4F PORT=3000��DB_HO
~~~

**ليه:** أول بايت [[50]] = حرف [[P]]، يعني مفيش BOM. في 7 الافتراضي UTF-8 من غير BOM. وفي 5.1 الافتراضي بتاع [[Set-Content]] و [[Add-Content]] هو ترميز ويندوز المحلي (ANSI)، وده للحروف الإنجليزية نفس بايتات UTF-8 بالظبط. التشغيل التاني بدأ بـ [[Set-Content]] فمسح القديم، فالسطور ٣ مش ٦.

**الفخ:** لو حطيت قيمة عربي أو رمز زي [[é]] في 5.1 من غير [[-Encoding]]، هتتكتب بترميز ويندوز ومش UTF-8. ولو حطيت [[-Encoding utf8]] في 5.1 هيجي BOM. الحل الوحيد اللي بيدّي UTF-8 من غير BOM في 5.1: [[[IO.File]::WriteAllLines($path, $lines)]] (الافتراضي بتاعها من غير BOM).` },
        { lvl: 'متوسط', t: R`تقرير package.json`, what: R`اقرا [[package.json]] بـ [[ConvertFrom-Json]]، واكتب [[report.txt]] فيه: الاسم والنسخة، وعدد الـ dependencies وعدد الـ devDependencies ([[.PSObject.Properties.Name]] و [[.Count]])، وأسامي الـ scripts. من دروس الوحدة كلها.`, done: R`الأرقام في التقرير بتطابق اللي في الملف لو عدّيتهم بإيدك، ولو المشروع مفيهوش [[devDependencies]] التقرير بيكتب [[0]] مش error.`, sol: R`**هتشوف إيه:** تقرير ٤ سطور، وبيشتغل على مشروع مفيهوش devDependencies ولا scripts من غير error.

~~~powershell pkg-report.ps1
param([string]$Path = 'package.json')
$pkg = Get-Content $Path -Raw | ConvertFrom-Json
function Count-Keys($o) { if ($o) { @($o.PSObject.Properties).Count } else { 0 } }
$lines = @(
    "$($pkg.name) $($pkg.version)"
    "dependencies:    $(Count-Keys $pkg.dependencies)"
    "devDependencies: $(Count-Keys $pkg.devDependencies)"
    "scripts:         $(if ($pkg.scripts) { $pkg.scripts.PSObject.Properties.Name -join ', ' } else { '-' })"
)
$lines | Set-Content report.txt
$lines
~~~

~~~text الناتج (package.json كامل، وبعده tiny.json فيه dependency واحدة بس، 7.7 و 5.1)
shop-api 1.2.3
dependencies:    3
devDependencies: 1
scripts:         dev, start, test

tiny 0.1.0
dependencies:    1
devDependencies: 0
scripts:         -
~~~

**كل حتة بتعمل إيه:** [[Count-Keys]] دالة صغيرة بتعدّ الـ properties، ولو الـ object مش موجود ([[$null]]) بترجّع [[0]]. و [[@( )]] حوالين [[Properties]] عشان لو فيه property واحدة بس العدّ يفضل صح. ليه مش [[$pkg.devDependencies.PSObject.Properties.Name.Count]] على طول؟ في الوضع العادي هيطلّع [[0]] صح (PowerShell بيرجّع [[$null]] بهدوء لما تقرا property من حاجة مش موجودة). بس سكربتات كتير بتشتغل بـ [[Set-StrictMode -Version Latest]] عشان تمسك الأخطاء بدري، وهناك نفس السطر وقع في التجربة (7.7 و 5.1):

~~~text
The property 'devDependencies' cannot be found on this object. Verify that the property exists.
~~~

الدالة بتسأل الأول [[if ($o)]]، فبتشتغل في الوضعين.` },
        { lvl: 'متوسط', t: R`رفع رقم النسخة`, what: R`سطور بتقرا [[version]] من نسخة من [[package.json]]، وتحوّلها لـ version object بـ [[$v = [version]$pkg.version]] وتزوّد الرقم الأخير (patch)، وتكتب الملف تاني بـ [[ConvertTo-Json -Depth 10]]، وقبلها [[Copy-Item]] للأصل لـ [[package.json.bak]]. من الوحدة دي و «انسخ».`, done: R`[[1.2.3]] بقت [[1.2.4]]، والـ [[.bak]] فيه النسخة القديمة، وكل الحقول التانية (scripts و dependencies) لسه موجودة لما تقراه تاني بـ ConvertFrom-Json.`, sol: R`**هتشوف إيه:** النسخة زادت واحد، والباقي سليم، والأصل محفوظ.

~~~powershell bump.ps1
Copy-Item package.json package.json.bak
$pkg = Get-Content package.json -Raw | ConvertFrom-Json
$v = [version]$pkg.version
$pkg.version = '{0}.{1}.{2}' -f $v.Major, $v.Minor, ($v.Build + 1)
$pkg | ConvertTo-Json -Depth 10 | Set-Content package.json
~~~

~~~powershell التأكيد
(Get-Content package.json.bak -Raw | ConvertFrom-Json).version
$re = Get-Content package.json -Raw | ConvertFrom-Json
$re.version; $re.scripts.dev; $re.dependencies.express
~~~

~~~text الناتج (7.7 و 5.1)
1.2.3
1.2.4
node --watch server.js
^4.19.2
~~~

**ليه:** [[[version]]] نوع .NET بيفهم [[1.2.3]] كأرقام: [[Major]] و [[Minor]] و [[Build]] (الرقم التالت، اللي npm بيسميه patch). من غيره [['1.2.3' + 1]] كان هيلزّق نص. والكتابة بـ [[-Depth 10]] عشان [[scripts]] و [[dependencies]] (عمق ٢) ميتحوّلوش لـ [[@{...}]] في أي مشروع أعمق.

**فخ:** [[[version]'1.2.3-beta.1']] بيقع لأن [[[version]]] مبيفهمش الـ prerelease. في التجربة: [[Cannot convert value "1.2.3-beta.1" to type "System.Version"]]. و [[ConvertTo-Json]] بيغيّر شكل الملف (المسافات وترتيب السطور)، فالـ diff في git هيبان أكبر من التعديل. ده سبب إن [[npm version patch]] أحسن في مشروع Node حقيقي، والسكربت ده للفهم ولملفات JSON التانية.` },
        { lvl: 'كبير', t: R`محرّر config آمن`, what: R`سكربت [[set-config.ps1]] بيغيّر قيمة واحدة في [[config.json]] متداخل: لو الملف مش موجود ([[Test-Path]]) يطبع رسالة ويقف، ولو الـ JSON بايظ يمسك الـ error بـ [[try { ... } catch { ... }]] ويطبع رسالة مفهومة بدل الأحمر الطويل، وقبل أي كتابة ياخد [[Copy-Item]] لـ [[config.json.bak]]، ويكتب بـ [[-Depth 10]]، ويضيف سطر لـ [[config.log]] بـ [[Add-Content]] فيه الوقت والقيمة القديمة والجديدة. بيجمع الوحدة دي مع «ملفات وفولدرات».`, done: R`٤ تجارب: ملف مش موجود بيطبع رسالتك بس، و JSON فيه غلطة بيطبع رسالتك والملف متلمسش، وتغيير عادي بيغيّر القيمة والباقي سليم (مفيش [[@{]] في الملف)، وتشغيله تاني بنفس القيمة بيشتغل عادي واللوج فيه سطر لكل مرة.`, ext: R`خليه يقبل مسار القيمة كنص زي [[db.port]]، ويتأكد إن نوع القيمة الجديدة زي القديمة (رقم مكان رقم)، ويحتفظ بآخر ٥ نسخ backup بس ويمسح الأقدم.`, sol: R`**هتشوف إيه:** تغيير قيمة متداخلة بأمان: مفيش ملف؟ رسالة. JSON بايظ؟ رسالة والملف متلمسش. تغيير عادي؟ نسخة احتياطية ولوج.

~~~powershell set-config.ps1
param([Parameter(Mandatory)][string]$Key, [Parameter(Mandatory)][string]$Value, [string]$Path = 'config.json')
if (-not (Test-Path $Path)) { Write-Host "مفيش ملف اسمه $Path" -ForegroundColor Yellow; exit 2 }
try { $cfg = Get-Content $Path -Raw | ConvertFrom-Json -ErrorAction Stop }
catch { Write-Host "$Path مش JSON سليم، ومش هلمسه: $($_.Exception.Message.Split([Environment]::NewLine)[0])" -ForegroundColor Red; exit 3 }
$parts = $Key -split '\.'
$node = $cfg
foreach ($p in $parts[0..($parts.Count - 2)]) {
    if ($null -eq $node.$p) { Write-Host "المفتاح $Key مش موجود" -ForegroundColor Red; exit 4 }
    $node = $node.$p
}
$leaf = $parts[-1]
if ($null -eq $node.PSObject.Properties[$leaf]) { Write-Host "المفتاح $Key مش موجود" -ForegroundColor Red; exit 4 }
$old = $node.$leaf
# نفس نوع القيمة القديمة: رقم يفضل رقم، و true/false يفضلوا boolean
$new = if ($old -is [bool]) { [bool]::Parse($Value) } elseif ($old -is [int] -or $old -is [long]) { [long]$Value } else { $Value }
Copy-Item $Path "$Path.bak" -Force
$node.$leaf = $new
$cfg | ConvertTo-Json -Depth 10 | Set-Content $Path -Encoding utf8
Add-Content config.log ("{0:s} {1}: {2} -> {3}" -f (Get-Date), $Key, $old, $new) -Encoding utf8
"$Key$__bt: $old -> $new"
~~~

~~~powershell التجارب
'{ "server": { "port": 3000, "tls": { "enabled": false, "cert": "" } }, "db": { "host": "localhost" } }' | Set-Content config.json
'{ "server": { "port": 3000, }' | Set-Content broken.json
pwsh -NoProfile -File .\set-config.ps1 -Key server.port -Value 8080 -Path nope.json; "exit=$LASTEXITCODE"
pwsh -NoProfile -File .\set-config.ps1 -Key server.port -Value 8080 -Path broken.json; "exit=$LASTEXITCODE"
pwsh -NoProfile -File .\set-config.ps1 -Key server.tls.enabled -Value true
pwsh -NoProfile -File .\set-config.ps1 -Key server.tls.enabled -Value true
pwsh -NoProfile -File .\set-config.ps1 -Key server.port -Value 8080
Get-Content config.log
~~~

~~~text الناتج (7.7؛ أول عمود في config.log هو الوقت، مكتوب هنا <time>)
مفيش ملف اسمه nope.json
exit=2
broken.json مش JSON سليم، ومش هلمسه: Conversion from JSON failed with error: Unexpected end when deserializing object. Path 'server', line 3, position 0.
exit=3
server.tls.enabled: False -> True
server.tls.enabled: True -> True
server.port: 3000 -> 8080
<time> server.tls.enabled: False -> True
<time> server.tls.enabled: True -> True
<time> server.port: 3000 -> 8080
~~~

والملف بعد التلات تغييرات (مضغوط): [[{"server":{"port":8080,"tls":{"enabled":true,"cert":""}},"db":{"host":"localhost"}}]]، ومفيش فيه [[@{]]، و hash الملف البايظ قبل وبعد واحد. في 5.1 رسالة الـ JSON البايظ [[Invalid JSON primitive: .]] والباقي زي ما هو.

**كل حتة مهمة:**
- [[exit 2]] و [[exit 3]] و [[exit 4]]: كود لكل نوع فشل، فسكربت تاني يعرف حصل إيه من [[$LASTEXITCODE]].
- [[$Key -split '\.']]: [[server.tls.enabled]] بتتقسم لـ ٣، والـ loop بيمشي لحد قبل الأخير، والأخير هو اللي بيتغيّر.
- تحويل النوع: من غيره [[enabled]] كانت هتبقى النص [["true"]] في JSON مش [[true]]، و [[port]] هيبقى [["8080"]]. أي برنامج بيقرا الـ config هيتلخبط.
- [[Copy-Item ... .bak]] **قبل** الكتابة، فلو حصل أي حاجة في النص الأصل موجود.

**غلطة حصلت أثناء البناء:** رسالة الـ error من [[ConvertFrom-Json]] في 7 طويلة وفيها سطور، فـ [[.Split([Environment]::NewLine)[0]]] بياخد أول سطر بس.` },
        { lvl: 'فكرة', t: R`دفتر يومي في الترمنال`, what: R`أداة ملاحظات انت تصمّمها: كل ملاحظة سطر فيه التاريخ، أو ملف JSON فيه لستة objects. تضيف ملاحظة، وتعرض آخر ٥، وتدوّر في القديم. انت اللي بتقرر الشكل (نص ولا JSON) وليه.`, done: R`تقدر تضيف ملاحظة وتقراها تاني بعد ما تقفل النافذة وتفتح واحدة جديدة، والملف بيفضل سليم بعد ٢٠ ملاحظة.`, ext: R`لما توصل لوحدة البحث، زوّد بحث بكلمة بـ [[Select-String]]، وبعد درس الـ functions حوّلها لأمرين [[note]] و [[notes]] في [[$PROFILE]].`, sol: R`**نسخة نموذجية:** ملف JSON Lines: كل ملاحظة سطر JSON لوحده.

~~~powershell note.ps1
param([string]$Add, [string]$Find, [int]$Last = 5)
$db = Join-Path $PSScriptRoot 'notes.jsonl'
if ($Add) {
    [pscustomobject]@{ at = (Get-Date -Format s); text = $Add } | ConvertTo-Json -Compress | Add-Content $db -Encoding utf8
    return
}
if (-not (Test-Path $db)) { 'مفيش ملاحظات لسه'; return }
$all = Get-Content $db -Encoding utf8 | ForEach-Object { $_ | ConvertFrom-Json }
if ($Find) { $all | Where-Object text -like "*$Find*" } else { $all | Select-Object -Last $Last }
~~~

~~~powershell
# ٢٠ ملاحظة، والسابعة فيها call the bank
1..20 | ForEach-Object { .\note.ps1 -Add "note number $_ $(if ($_ -eq 7) { 'call the bank' })" }
(Get-Content notes.jsonl).Count
(.\note.ps1 | Measure-Object).Count       # آخر ٥
(.\note.ps1 | Select-Object -Last 1).text
(.\note.ps1 -Find bank).text
pwsh -NoProfile -Command "(& '.\note.ps1' -Find bank).text"   # من process جديد
~~~

~~~text الناتج (7.7 و 5.1)
20
5
note number 20
note number 7 call the bank
note number 7 call the bank
~~~

**ليه اخترت JSON Lines مش نص ولا JSON array:**
- نص عادي ([[2026-12-23 كلام]]) أبسط، بس لو الملاحظة فيها سطر جديد أو عايز تضيف حقل (tags مثلًا) الشكل بيبوظ.
- JSON array واحد لازم تقرا الملف كله وتكتبه كله مع كل إضافة، ولو السكربت وقع في النص الملف كله بيبوظ.
- JSON Lines: الإضافة [[Add-Content]] لسطر واحد، فمفيش حاجة قديمة بتتلمس، وكل سطر بيتقرا لوحده. ده نفس الشكل اللي أدوات اللوج الحقيقية بتستخدمه.` },
      ],
      items: [
        {
          cmd: "Get-Content",
          title: "اقرا الملف (cat / tail)",
          desc: R`[[Get-Content]] بيقرا ملف ويطبعه، زي [[cat]] في bash و [[type]] في CMD، واختصاراته [[cat]] و [[gc]] و [[type]]. الناتج مش نص واحد: ده array، كل سطر عنصر لوحده، فـ [[(Get-Content app.log).Count]] بيرجع عدد السطور (الأقواس بتنفّذ الأول وبعدين [[.Count]] بتعدّ).

الإضافات: [[-Tail 20]] آخر ٢٠ سطر بس (زي [[tail -n 20]])، و [[-Wait]] بيفضل فاتح الملف ويطبع أي سطر جديد يتضاف (زي [[tail -f]]) لحد ما تدوس Ctrl+C، و [[-TotalCount 5]] أول ٥ سطور (زي head). و [[-Raw]] بيقرا الملف كله كنص واحد بدل array، ودي اللي محتاجها مع JSON (الدرس اللي بعد الجاي).

مع لوج كبير متعملش [[-Wait]] لوحدها، هيطبع الملف كله الأول. استخدم [[-Tail 5 -Wait]] زي السطر التالت. ولو العربي طالع رموز غريبة في 5.1، حدد الترميز: [[-Encoding utf8]].`,
          example: R`Get-Content package.json
Get-Content app.log -Tail 20
Get-Content app.log -Tail 5 -Wait
(Get-Content app.log).Count`,
          try: R`في نافذة [[Get-Content app.log -Wait]]، وفي نافذة تانية [[Add-Content app.log "hello"]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Get-Content app.log -TotalCount 3]] وبعدين [[Get-Content app.log -Tail 3]].`, done: R`أول ٣ سطور وآخر ٣ سطور، و [[(Get-Content app.log).Count]] بيساوي عدد السطور اللي notepad بيوريهولك.`, sol: R`~~~powershell
1..50 | ForEach-Object { "2026-01-31 INFO request $_" } | Set-Content app.log
Get-Content app.log -TotalCount 3
Get-Content app.log -Tail 3
(Get-Content app.log).Count
~~~

~~~text الناتج (7.7 و 5.1)
2026-01-31 INFO request 1
2026-01-31 INFO request 2
2026-01-31 INFO request 3
2026-01-31 INFO request 48
2026-01-31 INFO request 49
2026-01-31 INFO request 50
50
~~~

**ليه:** [[-TotalCount]] (أو [[-Head]] أو [[-First]]، نفس الحاجة) بيقرا أول N سطر ويقف، و [[-Tail]] بيبدأ من آخر الملف. و [[Get-Content]] من غير حاجة بيرجّع array فيها سطر لكل عنصر، فـ [[.Count]] = عدد السطور. الغلطة الشائعة: [[(Get-Content app.log -Raw).Count]]: [[-Raw]] بيرجّع نص واحد كبير فالعدد [[1]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** حط السطور في متغير [[$lines = Get-Content app.log]] واطبع آخر سطر وطوله: [[$lines[-1]; $lines[-1].Length]].`, done: R`آخر سطر هو نفسه اللي [[-Tail 1]] بيطلّعه، والطول رقم بعدد حروفه. و [[-1]] معناها «آخر عنصر» من غير ما تعرف العدد.`, sol: R`~~~powershell
$lines = Get-Content app.log
$lines[-1]
$lines[-1].Length
Get-Content app.log -Tail 1
~~~

~~~text الناتج (7.7 و 5.1)
2026-01-31 INFO request 50
26
2026-01-31 INFO request 50
~~~

**ليه:** الـ index السالب بيعدّ من الآخر: [[-1]] آخر عنصر و [[-2]] اللي قبله. والسطر نص، فـ [[.Length]] عدد حروفه ([[26]])، من غير الـ CRLF لأن [[Get-Content]] بيشيل نهاية السطر. الفرق: [[$lines]] قرا الملف كله في الذاكرة، و [[-Tail 1]] بيقرا الآخر بس، فعلى لوج كبير [[-Tail]] أسرع بكتير.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اعمل ملف فاضي وملف فيه سطر واحد، واطبع [[.Count]] لكل واحد، وبعدين [[(Get-Content one.txt).GetType().Name]].`, done: R`الفاضي [[0]] واللي فيه سطر [[1]] (في 7 و 5.1)، بس النوع [[String]] مش array. يعني الـ index صفر على ملف سطر واحد بيرجّع أول **حرف** في السطر مش السطر كله، وعشان كده تكتب [[@(Get-Content one.txt)]] لما تحتاج array دايمًا.`, sol: R`~~~powershell
New-Item empty.txt
'only line' | Set-Content one.txt
(Get-Content empty.txt).Count
(Get-Content one.txt).Count
(Get-Content one.txt).GetType().Name
(Get-Content one.txt)[0]
@(Get-Content one.txt)[0]
~~~

~~~text الناتج (7.7 و 5.1)
0
1
String
o
only line
~~~

**ليه:** الـ pipeline في PowerShell بيرجّع عنصر واحد كما هو، مش array فيها عنصر. فملف بسطر واحد = نص، و [[[0]]] على النص = أول حرف ([[o]]). والملف الفاضي بيرجّع [[$null]]، و [[.Count]] عليه [[0]]. [[@( )]] بيضمن array مهما كان العدد، فـ [[[0]]] يبقى أول سطر دايمًا. القاعدة: لما الكود بتاعك بيعمل index أو loop على سطور ممكن تكون واحد، لفّها في [[@( )]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** اعمل لوج تجريبي [[1..50 | % { "2026-01-31 INFO request $_" } | Set-Content app.log]]، واطبع السطور من ١٠ لـ ١٢ بس، وآخر سطرين، وعدد السطور.`, done: R`[[(Get-Content app.log)[9..11] ]] بيطبع [[request 10]] لـ [[request 12]] (الـ index بيبدأ من صفر)، و [[-Tail 2]] بيطبع ٤٩ و ٥٠، و [[.Count]] بيرجّع [[50]].`, sol: R`~~~powershell
(Get-Content app.log)[9..11]
Get-Content app.log -Tail 2
(Get-Content app.log).Count
~~~

~~~text الناتج (7.7 و 5.1)
2026-01-31 INFO request 10
2026-01-31 INFO request 11
2026-01-31 INFO request 12
2026-01-31 INFO request 49
2026-01-31 INFO request 50
50
~~~

**ليه:** [[9..11]] range بيعمل [[9, 10, 11]]، والـ index من صفر، فالسطر رقم ١٠ index بتاعه [[9]]. القوسين حوالين [[Get-Content]] لازمين: من غيرهم [[Get-Content app.log[9..11]]] PowerShell هيفتكرها اسم ملف فيه أقواس. ولو عايز رقم السطر نفسه مع الكلام: [[Select-String . app.log | Select-Object -Skip 9 -First 3]] بيطلّع [[LineNumber]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اعمل ملف ٢٠٠ ألف سطر [[1..200000 | % { "line $_" } | Set-Content big.log]]، وقيس [[Measure-Command { (Get-Content big.log).Count }]] قصاد [[Measure-Command { [IO.File]::ReadAllLines("$PWD\big.log").Count }]].`, done: R`كاتب الرقمين بالـ milliseconds من جهازك، و ReadAllLines أسرع بعشرات المرات (عندنا حوالي ١٩٠٠ قصاد ٦٠ في 7، و حوالي ٢٠٠٠ قصاد ٢٥ في 5.1)، وتقدر تقول ليه: Get-Content بيعمل object لكل سطر.`, sol: R`~~~powershell
1..200000 | ForEach-Object { "line $_" } | Set-Content big.log
(Measure-Command { (Get-Content big.log).Count }).TotalMilliseconds
(Measure-Command { [IO.File]::ReadAllLines("$PWD\big.log").Count }).TotalMilliseconds
(Measure-Command { (Get-Content big.log -ReadCount 0).Count }).TotalMilliseconds
~~~

~~~text الناتج بالـ milliseconds (جهاز التجربة، الأرقام بتتغيّر من تشغيلة لتشغيلة)
7.7:  Get-Content 1926   ReadAllLines 59   -ReadCount 0 52
5.1:  Get-Content 1981   ReadAllLines 24   -ReadCount 0 26
~~~

**ليه:** [[Get-Content]] بيبعت كل سطر في الـ pipeline لوحده ويلزّق عليه معلومات زيادة ([[PSPath]] و [[ReadCount]]...)، فـ ٢٠٠ ألف object. [[ReadAllLines]] دالة .NET بتقرا الملف كله مرة واحدة في array. والمسار لازم كامل ([[$PWD\big.log]]) لأن .NET مبيعرفش مكانك في PowerShell. وفيه حل وسط من غير .NET: [[-ReadCount 0]] بيخلّي [[Get-Content]] يبعت كل السطور كـ array واحدة، وسرعته قريبة من ReadAllLines.

إمتى تهتم: لوج فيه آلاف السطور مش فارقة. ملايين السطور في سكربت بيتشغّل كل دقيقة: فارقة.` },
          ],
          deep: {
            why: R`قراية ملف هي أكتر حاجة بتعملها بعد ls: تشوف .env، أو config، أو آخر سطور في لوج وقع فيه السيرفر. Get-Content بيعمل شغل cat و head و tail و tail -f في أمر واحد.`,
            how: R`[[Get-Content file.txt]] بيرجّع array من السطور: كل سطر عنصر نصي (String) لوحده، ومن غير علامة السطر الجديد. ولو الملف سطر واحد بيرجّع نص واحد مش array، ولو فاضي بيرجّع [[$null]]، و [[.Count]] بتشتغل صح في الحالات التلاتة (1 و 0).

[[-Tail 20]] آخر ٢٠ سطر (زي [[tail -n 20]])، و [[-TotalCount 5]] أول ٥ (زي [[head]]). و [[-Wait]] بيفضل فاتح الملف ويطبع أي سطر جديد يتكتب فيه (زي [[tail -f]]) لحد ما تدوس Ctrl+C.

و [[-Raw]] بيرجّع الملف كله كنص واحد بدل سطور، وده اللي محتاجه قبل [[ConvertFrom-Json]]. وخلي بالك إن Get-Content من غير [[-Tail]] بيقرا الملف كله، فعلى لوج حجمه جيجات استخدم [[-Tail]] أو [[-TotalCount]].`,
            when: "قراية .env. قراية config.json. مراقبة لوج.",
            mistakes: "تستخدمه على لوج ضخم بـ -Wait وتحمّله كله. استخدم -Tail مع -Wait."
          },
          teach: R`## الفكرة

[[Get-Content]] بيقرا الملف ويرجّعه **سطور**: array، كل سطر عنصر لوحده. الأمثلة اتجربت في PowerShell 7.6 على [[package.json]] صغير و [[app.log]] فيه ٣١ سطر: ٣٠ سطر [[INFO]] وفي الآخر سطر [[ERROR]].

---

## ١. [[Get-Content package.json]]

~~~text الناتج
{
  "name": "myapp",
  "version": "1.2.0",
  "scripts": { "dev": "node index.js" },
  "dependencies": { "express": "^4.19.2", "dotenv": "^16.4.5" }
}
~~~

الملف زي ما هو، زي [[cat]] في bash.

---

## ٢. [[Get-Content app.log -Tail 20]]

[[-Tail 20]] = آخر ٢٠ سطر. جربتها بـ [[-Tail 3]] عشان الناتج يبقى قصير:

~~~text الناتج
2026-10-06 10:00:29 INFO request 29
2026-10-06 10:00:30 INFO request 30
2026-10-06 10:01:00 ERROR db timeout
~~~

ليه الآخر؟ لأن اللوج بيتكتب من تحت، فآخر سطور = آخر اللي حصل. والعكس [[-TotalCount 2]] طبع أول سطرين ([[request 1]] و [[request 2]]).

---

## ٣. [[Get-Content app.log -Tail 5 -Wait]]

[[-Wait]] = متقفلش الملف. اطبع آخر ٥، وبعدين استنى، وكل ما سطر جديد يتضاف اطبعه. الأمر مش بيرجعلك الـ prompt لحد ما تدوس Ctrl+C. ده [[tail -f]] بتاع لينكس، وبيتستخدم وانت بتشغّل سيرفر وعايز تشوف اللوج لحظة بلحظة.

ليه [[-Tail 5]] معاه؟ من غيره [[-Wait]] بيطبع الملف **كله** الأول، ولوج فيه مليون سطر هيغرّق الشاشة.

---

## ٤. [[(Get-Content app.log).Count]]

~~~text الناتج
31
~~~

الأقواس نفّذت [[Get-Content]] الأول، فبقى في إيدنا array من ٣١ نص، و [[.Count]] عدّتهم. نتأكد من النوع:

| الأمر | الناتج | يعني |
|---|---|---|
| [[(Get-Content app.log).GetType().Name]] | [[Object[]]] | array |
| [[(Get-Content app.log -Raw).GetType().Name]] | [[String]] | نص واحد |
| [[(Get-Content app.log)[0]]] | أول سطر | العدّ من صفر |
| [[(Get-Content app.log)[-1]]] | [[... ERROR db timeout]] | [[-1]] = آخر عنصر |

[[GetType()]] method بتقول نوع أي حاجة، و [[.Name]] اسم النوع. و [[-Raw]] بيقرا الملف كنص واحد بدل سطور، ودي اللي محتاجها مع JSON.

---

## ٥. parameters بتغيّر **إزاي** الملف بيتقري

~~~powershell
'one', 'two', 'three', 'four', 'five' | Set-Content -Path nums.txt
Get-Content -Path nums.txt -TotalCount 2
Get-Content nums.txt -ReadCount 2 | ForEach-Object { "batch: $($_ -join '+')" }
'a;b;c' | Set-Content -Path parts.txt -NoNewline
Get-Content parts.txt -Delimiter ';'
Get-Content -Path .\* -Filter n*.txt -TotalCount 1
(Get-Content nums.txt -AsByteStream -TotalCount 4) -join ' '
Set-Content nums.txt -Stream note -Value 'checked'
Get-Content nums.txt -Stream note
'سلام' | Set-Content ar.txt -Encoding utf8
Get-Content ar.txt -Encoding utf8
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
one
two
batch: one+two
batch: three+four
batch: five
a
b
c
one
111 110 101 13
checked
سلام
~~~

Windows PowerShell 5.1 فرق في حاجتين: [[-Delimiter]] رجّع [[a;]] و [[b;]] (الفاصل بيفضل في آخر كل حتة، و 7 بيشيله)، و [[-AsByteStream]] مش موجود ([[A parameter cannot be found that matches parameter name 'AsByteStream'.]]). البديل في 5.1 [[Get-Content nums.txt -Encoding Byte -TotalCount 4]] وطلّع نفس الأرقام.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Content -Path nums.txt]] | الملف اللي هيتقري، وبيقبل wildcard ([[*.log]] بيقرا كل اللوجات ورا بعض). الافتراضي، فـ [[cat nums.txt]] هو هو | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Get-Content -TotalCount 2]] | أول N سطر بس وبيقف، مبيقراش باقي الملف. اختصاره [[-Head]] | تبص على أول ملف كبير (لوج، CSV) من غير ما تستنى |
| [[Get-Content -ReadCount 2]] | بيبعت السطور في الـ pipe كل 2 مع بعض كـ array بدل سطر سطر. [[0]] معناها الملف كله مرة واحدة | ملفات فيها ملايين السطور: الـ pipe بيبقى أسرع بكتير لما يستلم حزم |
| [[Get-Content -Delimiter ';']] | بيقطّع الملف عند الحرف ده بدل نهاية السطر | ملف كله سطر واحد مفصول بـ [[;]] أو بأي علامة |
| [[Get-Content -Path .\* -Filter n*.txt]] | فلتر بيطبّقه نظام الملفات وهو بيجيب الملفات، ومحتاج [[-Path]] فيه wildcard. مع [[-Path .]] لوحده 7 قال إنه فولدر ([[Unable to get content because it is a directory]]) و 5.1 قال [[Access to the path ... is denied.]] | تقرا كل الملفات اللي بتطابق اسم من فولدر فيه أنواع كتير |
| [[Get-Content -AsByteStream]] | بيقرا بايتات (أرقام 0 لـ 255) بدل نص. [[111 110 101]] هي [[o]] و [[n]] و [[e]]، و [[13]] أول نهاية السطر بتاعة ويندوز. PowerShell 7 بس | تشوف الملف بيبدأ بإيه فعلًا: BOM، نوع ملف، حروف مخفية |
| [[Get-Content -Stream note]] | بيقرا stream تاني من الملف غير المحتوى العادي (شوف درس [[Get-Item]]) | تقرا [[Zone.Identifier]] وتعرف الملف نازل من أنهي موقع |
| [[Get-Content -Encoding utf8]] | بيقول للقراية الملف مكتوب بأنهي encoding. 7 بيفترض UTF-8 أصلًا، و 5.1 بيفترض الـ encoding القديم بتاع الجهاز لو الملف مفيهوش BOM | ملف عربي بيطلع حروف غريبة: جرّب [[-Encoding utf8]] |

---

## الخلاصة

| عايز | PowerShell | bash |
|---|---|---|
| الملف كله | [[Get-Content f]] | [[cat f]] |
| آخر N | [[Get-Content f -Tail N]] | [[tail -n N f]] |
| أول N | [[Get-Content f -TotalCount N]] | [[head -n N f]] |
| تابع الجديد | [[Get-Content f -Tail 5 -Wait]] | [[tail -f f]] |
| عدد السطور | [[(Get-Content f).Count]] | [[wc -l f]] |
| نص واحد | [[Get-Content f -Raw]] | [[cat f]] |`,
          lines: [
            "اطبع الملف كله (زي cat).",
            "آخر ٢٠ سطر (زي tail).",
            "آخر ٥ سطور وتابع اللي جاي (زي tail -f). Ctrl+C يوقف.",
            "عدد السطور، لأن Get-Content بيرجع array وكل سطر عنصر."
          ],
          sol: R`في النافذة الأولى [[Get-Content app.log -Wait]] هيطبع محتوى الملف الموجود ويفضل مستني. أول ما تكتب [[Add-Content app.log "hello"]] في النافذة التانية، هتلاقي [[hello]] ظهرت في الأولى خلال ثانية تقريبًا. تخرج من المتابعة بـ Ctrl+C.

لو الملف كبير ضيف [[-Tail 5]] عشان ميطبعش كل اللي فيه الأول. ولو مظهرش حاجة، اتأكد إن النافذتين واقفين في نفس الفولدر (الاسم نسبي)، بـ [[Get-Location]] في الاتنين.`
        },
        {
          cmd: "Set-Content / Add-Content",
          title: "اكتب في ملف",
          desc: "Set-Content بيكتب من الأول، Add-Content بيضيف. [[>]] و [[>>]] شغالين برضه. في PowerShell 7 كله UTF-8 عادي. في Windows PowerShell 5.1 القديم [[>]] بتكتب UTF-16، وحتى [[-Encoding utf8]] بتحط علامة BOM مخفية في أول الملف، والاتنين ممكن يبوّظوا ملفات .env مع Node. الحل الأنضف: استخدم PowerShell 7 (أول أمر في الأساسيات).",
          example: R`Set-Content .env "PORT=3000" -Encoding utf8
Add-Content .env "NODE_ENV=development"
Get-Process | Out-File procs.txt -Encoding utf8`,
          try: "اعمل .env بسطرين واعرضه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Set-Content .env 'PORT=3000']] وبعدين [[Add-Content .env 'DEBUG=true']] وبعدين [[Set-Content .env 'PORT=4000']].`, done: R`[[Get-Content .env]] بيطبع سطر واحد بس: [[PORT=4000]]. الـ Set التاني مسح كل اللي قبله.`, sol: R`~~~powershell
Set-Content .env 'PORT=3000'
Add-Content .env 'DEBUG=true'
Set-Content .env 'PORT=4000'
Get-Content .env
~~~

~~~text الناتج (7.7 و 5.1)
PORT=4000
~~~

**ليه:** [[Set-Content]] بيكتب الملف من الأول (اللي كان فيه بيروح)، و [[Add-Content]] بيضيف في الآخر. فـ Set التاني مسح السطرين. نفس الفرق بين [[>]] و [[>>]]. الغلطة الشائعة: سكربت بيعمل [[Set-Content]] جوه loop عشان يكتب لوج، فيفضل آخر سطر بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** اكتب سطر لوج فيه الوقت: [[Add-Content run.log "$(Get-Date -Format s) started"]]، وشغّله ٣ مرات.`, done: R`[[Get-Content run.log]] فيه ٣ سطور، كل واحد بيبدأ بتاريخ ووقت بالشكل [[2026-01-31T14:05:09]]، والأحدث في الآخر.`, sol: R`~~~powershell
Add-Content run.log "$(Get-Date -Format s) started"
Add-Content run.log "$(Get-Date -Format s) started"
Add-Content run.log "$(Get-Date -Format s) started"
Get-Content run.log
~~~

~~~text الناتج (7.7 و 5.1؛ الوقت مكتوب هنا YYYY-MM-DD... لأنه بيتغيّر كل تشغيلة)
YYYY-MM-DDTHH:MM:SS started
YYYY-MM-DDTHH:MM:SS started
YYYY-MM-DDTHH:MM:SS started
~~~

في التجربة كان بين كل سطر والتاني ثانية، فالتلات أوقات مختلفين، وكل سطر طابق النمط [[^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d started$]].

**ليه:** [[-Format s]] = «sortable»: [[yyyy-MM-ddTHH:mm:ss]]، الشكل اللي بيترتب صح كنص وبيفهمه أي برنامج (ISO 8601). ولأن [[Add-Content]] بيضيف للآخر، الأحدث تحت. لو عايز الأحدث فوق: [[Get-Content run.log | Sort-Object -Descending]] وقت القراية، مش وقت الكتابة.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** في 5.1 اكتب [[Set-Content a.txt 'a' -Encoding utf8]] و [['a' > b.txt]]، وافتح الاتنين بـ [[Format-Hex]]. وبعدين اعمل نفس الحاجة في 7.`, done: R`في 5.1: [[a.txt]] بيبدأ بـ [[EF BB BF]] (BOM) و [[b.txt]] بيبدأ بـ [[FF FE]] (UTF-16). في 7 الاتنين بيبدأوا بـ [[61]] على طول (حرف a). وده سبب إن [[.env]] معمول بـ 5.1 ممكن Node ميقراش أول سطر فيه صح.`, sol: R`~~~powershell
Set-Content a.txt 'a' -Encoding utf8
'a' > b.txt
Format-Hex a.txt
Format-Hex b.txt
~~~

~~~text الناتج في 5.1
00000000   EF BB BF 61 0D 0A                                ï»¿a..
00000000   FF FE 61 00 0D 00 0A 00                          .þa.....
~~~

~~~text الناتج في 7.7 (الاتنين نفس البايتات)
0000000000000000 61 0D 0A                                        a��
0000000000000000 61 0D 0A                                        a��
~~~

**ليه:** في 5.1، [[utf8]] معناها UTF-8 **بـ** BOM (التلات بايتات [[EF BB BF]] في الأول)، و [[>]] بيكتب UTF-16 LE ([[FF FE]] وكل حرف بايتين). في 7 الافتراضي في كل حاجة UTF-8 من غير BOM. برامج كتير بتقرا الملف بايت بايت بتعتبر الـ BOM جزء من أول سطر، فأول اسم في [[.env]] أو أول سطر في سكربت bash ([[#!]]) بيبوظ. ولو محتاج UTF-8 من غير BOM في 7 صراحةً: [[-Encoding utf8NoBOM]] (مش موجودة في 5.1).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Get-Process -Id $PID | Set-Content procs.txt]] المفروض يحفظ بيانات العملية. افتح الملف، واعرف ليه الناتج مش مفيد، وصلّحه.`, done: R`الملف فيه سطر واحد [[System.Diagnostics.Process (pwsh)]] ([[(powershell)]] في 5.1): Set-Content بيكتب كل object كنص بـ ToString. و [[Get-Process -Id $PID | Out-File procs.txt]] بيكتب الجدول زي ما بيظهر على الشاشة.`, sol: R`~~~powershell
Get-Process -Id $PID | Set-Content procs.txt
Get-Content procs.txt
Get-Process -Id $PID | Out-File procs2.txt
Get-Content procs2.txt
~~~

~~~text الناتج (7.7؛ أول سطر من procs.txt، وبعده أول سطرين من procs2.txt)
System.Diagnostics.Process (pwsh)
 NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
~~~

وتحت العناوين في [[procs2.txt]] سطر البرنامج بأرقامه (الذاكرة والـ Id بيتغيّروا كل تشغيلة). وفي 5.1 أول سطر [[System.Diagnostics.Process (powershell)]].

**ليه:** [[Set-Content]] بيكتب **نص**: لو اديته object بينادي [[.ToString()]] عليه، و [[Process]] بترجّع اسم النوع واسم البرنامج بس. [[Out-File]] بيكتب الجدول نفسه اللي الشاشة كانت هتعرضه. والأحسن لو هتقرا الملف تاني ببرنامج: [[Export-Csv]] أو [[ConvertTo-Json]] (وحدة الـ pipeline)، لأن الجدول للعين بس. في 5.1 عناوين الجدول مختلفة شوية (فيه [[Handles]]، والذاكرة بالـ K: [[PM(K)]]).` },
            { lvl: 'سريع', t: R`**مسألة:** اكتب [[abc]] في ملف من غير سطر جديد في الآخر. قارن [[Set-Content n1.txt 'abc']] بـ [[Set-Content n2.txt 'abc' -NoNewline]] بالحجم.`, done: R`[[(Get-Item n1.txt).Length]] بيرجّع [[5]] (الحروف التلاتة و CR و LF) و [[n2.txt]] بيرجّع [[3]]، في 7 و 5.1.`, sol: R`~~~powershell
Set-Content n1.txt 'abc'
Set-Content n2.txt 'abc' -NoNewline
(Get-Item n1.txt).Length
(Get-Item n2.txt).Length
~~~

~~~text الناتج (7.7 و 5.1)
5
3
~~~

**ليه:** [[Set-Content]] بيحط نهاية سطر بعد كل قيمة، وفي ويندوز نهاية السطر حرفين ([[0D 0A]] = CR و LF). [[-NoNewline]] بيكتب القيمة زي ما هي. مهم لملفات زي token أو رقم نسخة بيقراها برنامج حرف بحرف، أو لما بتقارن hash ملفين.` },
          ],
          deep: {
            why: R`سكربتات كتير بتكتب ملفات: .env لمشروع جديد، أو لوج، أو ناتج أمر عايز تحفظه. والكتابة على ويندوز فيها فخ الترميز (UTF-16 و BOM) اللي بيبوّظ ملفات بتقراها أدوات تانية، فلازم تعرف الأمر بيكتب إزاي.`,
            how: R`[[Set-Content]] بيكتب ويمسح اللي كان (زي [[>]]). [[Add-Content]] بيضيف في الآخر (زي [[>>]]).

الـ encoding الافتراضي بيفرق: في 5.1 [[Set-Content]] بيكتب ANSI و [[>]] بيكتب UTF-16، وفي PowerShell 7 الاتنين UTF-8 من غير BOM. [[-Encoding UTF8]] صريح. [[-Encoding ASCII]] لملفات تانية ممكن تحتاجها.

[[Out-File]] بديل: بتاخد output من pipeline وتكتبه.`,
            when: "سكربت بيكتب .env. حفظ ناتج أمر في ملف.",
            mistakes: "Set-Content مع [[-Encoding UTF8]] على ويندوز القديم بيحط BOM في الأول. استخدم [[-Encoding UTF8NoBOM]] مع PowerShell 7."
          },
          teach: R`## الفكرة

[[Set-Content]] = اكتب الملف من الأول (اللي كان فيه يتمسح). [[Add-Content]] = ضيف في الآخر. و [[Out-File]] = خد ناتج أي أمر واكتبه في ملف. والمهم في الدرس ده **الترميز**، فهنبص على البايتات نفسها.

---

## ١. [[Set-Content .env "PORT=3000" -Encoding utf8]]

| الحتة | معناها |
|---|---|
| [[.env]] | اسم الملف. لو مش موجود بيتعمل، ولو موجود بيتمسح اللي فيه |
| [["PORT=3000"]] | اللي هيتكتب |
| [[-Encoding utf8]] | اكتب الحروف بترميز UTF-8 |

### يعني إيه encoding؟

الملف على الديسك أرقام (بايتات). الـ encoding هو القاموس اللي بيقول كل حرف يتكتب بأنهي رقم. UTF-8 هو القاموس اللي كل الأدوات الحديثة (Node و Git و VS Code) متوقعاه، وفيه الحروف الإنجليزية بايت واحد لكل حرف.

---

## ٢. [[Add-Content .env "NODE_ENV=development"]]

بيضيف سطر جديد في الآخر من غير ما يلمس اللي قبله.

~~~powershell
Get-Content .env
(Get-Content .env).Count
~~~

~~~text الناتج (PowerShell 7.6)
PORT=3000
NODE_ENV=development
2
~~~

---

## ٣. نبص على البايتات: ليه 5.1 بتعمل مشاكل

~~~powershell
[System.IO.File]::ReadAllBytes("$PWD\.env")[0..3] -join ' '
~~~

السطر ده بيقرا الملف أرقام، بترتيب التنفيذ:

1. [[$PWD]] متغير جاهز فيه الفولدر الحالي، فـ [["$PWD\.env"]] المسار الكامل.
2. [[[System.IO.File]::ReadAllBytes(...)]] بينادي function جاهزة من .NET (المكتبة اللي PowerShell مبني عليها) بترجّع بايتات الملف. [[::]] معناها «نادي حاجة جاهزة جوه النوع ده».
3. [[[0..3]]] أول ٤ بايتات بس: [[0..3]] يعني من 0 لـ 3.
4. [[-join ' ']] لزقهم بمسافة.

| اتكتب بـ | أول البايتات | يعني |
|---|---|---|
| PowerShell 7: [[Set-Content -Encoding utf8]] | [[80 79 82 84]] | P و O و R و T على طول. نضيف |
| PowerShell 7: [[>]] | [[80 79 82 84]] | نفس الكلام |
| 5.1: [[Set-Content -Encoding utf8]] | [[239 187 191 80 79]] | ٣ بايتات زيادة قبل P: ده الـ BOM |
| 5.1: [[>]] | [[255 254 80 0 79 0]] | UTF-16: كل حرف بايتين (P وبعدها صفر) |

الـ BOM (Byte Order Mark) علامة مخفية في أول الملف. المحرر مش هيوريهالك، بس برنامج زي مكتبة dotenv ممكن يقرا أول مفتاح على إنه «BOM+PORT» مش «PORT». وملف UTF-16 كتير من أدوات لينكس و Node مش بتفهمه أصلًا.

---

## ٤. [[Get-Process | Out-File procs.txt -Encoding utf8]]

[[Out-File]] بياخد اللي جاي في الـ pipe ويكتبه **زي ما كان هيتطبع على الشاشة**. جربتها على عملية واحدة ([[Get-Process -Id $PID]]):

~~~text Get-Content procs.txt
 NPM(K)    PM(M)      WS(M)     CPU(s)      Id  SI ProcessName
 ------    -----      -----     ------      --  -- -----------
     67    35.75      95.70       0.66   38208   1 pwsh
~~~

يعني الملف فيه الجدول كنص، مش بيانات تقدر تقراها تاني كـ objects. للبيانات استخدم Export-Csv أو ConvertTo-Json (درس «صدّر الناتج»).

---

## ٥. فضّي الملف من غير ما تمسحه: [[Clear-Content]]

~~~powershell
'line 1', 'line 2' | Set-Content notes.txt
(Get-Item notes.txt).Length -gt 0
Clear-Content notes.txt
(Get-Item notes.txt).Length
Test-Path notes.txt
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
True
0
True
~~~

[[Clear-Content]] بيشيل المحتوى ويسيب الملف موجود بحجم [[0]]. الفرق عن [[Remove-Item]]: الملف نفسه بصلاحياته وتاريخ إنشائه فاضل، ومحتاجش تعمله تاني. مفيد للّوجات: [[Clear-Content .\app.log]] بدل ما تمسحه وتعمله تاني.

---

## ٦. parameters الكتابة: كام ملف، وملفات read-only، ومن غير سطر جديد

~~~powershell
New-Item -ItemType File -Path conf\a.ini, conf\b.ini, conf\c.txt, conf\lock.ini -Force | Out-Null
Set-Content -Path conf\* -Filter *.ini -Value 'debug=false'
(Get-ChildItem conf | ForEach-Object { "$($_.Name)=$((Get-Content $_.FullName) -join '')" }) -join ' | '
Add-Content -Path conf\*.ini -Exclude lock.ini -Value 'port=80'
@(Get-Content conf\a.ini).Count, @(Get-Content conf\lock.ini).Count -join ' '
Add-Content -Path conf\* -Filter c.txt -Value 'x' -PassThru
(Get-Item conf\lock.ini).IsReadOnly = $true
try { Set-Content conf\lock.ini -Value 'new' -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Set-Content conf\lock.ini -Value 'new' -Force; Get-Content conf\lock.ini
Add-Content conf\line.txt -Value 'a' -NoNewline; Add-Content conf\line.txt -Value 'b' -NoNewline
Get-Content conf\line.txt
(Get-Item conf\lock.ini).IsReadOnly
Add-Content conf\lock.ini -Value 'more' -Force; (Get-Content conf\lock.ini) -join ','
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
a.ini=debug=false | b.ini=debug=false | c.txt= | lock.ini=debug=false
2 1
x
System.UnauthorizedAccessException,Microsoft.PowerShell.Commands.SetContentCommand
new
ab
True
new,more
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Set-Content -Path conf\*]] | الملف (أو الملفات) اللي هيتكتب فيها، وبيقبل wildcard: سطر واحد كتب في 3 ملفات | دايمًا. خد بالك إن الـ wildcard بيكتب فوق **كل** اللي طابق |
| [[Set-Content -Value 'debug=false']] | المحتوى. لو بعتّه في الـ pipe ([['x' \| Set-Content f.txt]]) مش محتاج تكتبه | لما المحتوى في متغير: [[Set-Content f.txt -Value $text]] |
| [[Set-Content -Filter *.ini]] | من اللي طابق [[-Path]]، اكتب في اللي بيطابق الفلتر ده بس. [[c.txt]] فضل فاضي | تعدّل نوع ملفات واحد في فولدر فيه أنواع كتير |
| [[Add-Content -Path conf\*.ini]] | زي [[Set-Content]] بس بيزوّد في الآخر. [[a.ini]] بقى فيه سطرين | لوجات وملفات بتكبر مع الوقت |
| [[Add-Content -Value 'port=80']] | السطر (أو السطور، لو array) اللي هيتزوّد في الآخر | كل مرة تستخدم [[Add-Content]] من غير pipe: [[Add-Content log.txt -Value "$(Get-Date) done"]] |
| [[Add-Content -Exclude lock.ini]] | سيب الملفات دي. [[lock.ini]] فضل سطر واحد | تزوّد إعداد لكل الملفات ما عدا واحد |
| [[Add-Content -Filter c.txt]] | زي [[-Filter]] بتاع [[Set-Content]]: محتاج [[-Path]] فيه wildcard | ملفات من نوع واحد في فولدر فيه أنواع كتير: تزوّد سطر في كل [[*.txt]] بس |
| [[Add-Content -PassThru]] | بيرجّع اللي اتكتب ([[x]]) عشان تشوفه أو تبعته لأمر بعده | تطبع في الشاشة وتكتب في اللوج في نفس الوقت |
| [[Set-Content -Force]] | بيكتب في ملف read-only. من غيره الخطأ [[UnauthorizedAccessException]]. والملف بيفضل read-only بعدها ([[True]]) | سكربت بيحدّث ملف إعدادات حد قفله read-only عشان محدش يعدّله بالغلط |
| [[Add-Content -Force]] | نفس الكلام للزيادة: [[more]] اتزوّدت في الملف الـ read-only، والملف فضل read-only | لوج اتقفل read-only بالغلط والسكربت لازم يكمل يكتب فيه |
| [[Add-Content -NoNewline]] | مبيحطش سطر جديد بعد الكلام، فالمرتين بقوا [[ab]] على سطر واحد | تبني سطر على مراحل: «جاري الفحص...» وبعدين «تمام» جنبها |

### [[Out-File]]: اكتب اللي بيظهر في الشاشة زي ما هو

[[Out-File]] (والـ [[>]] اللي بيستخدمه من ورا) بيكتب الشكل اللي PowerShell كان هيطبعه، مش القيمة الخام زي [[Set-Content]]:

~~~powershell
$rows = [pscustomobject]@{ Name = 'backup-job'; Status = 'ok'; Note = 'finished copying all project folders to the external disk' }
$rows | Out-File -FilePath wide.txt -Width 40
(Get-Content wide.txt | Where-Object { $_ }) -join "$__btn"
Out-File -FilePath list.txt -InputObject 'first run'
'second run' | Out-File -FilePath list.txt -Append
Get-Content list.txt
try { 'oops' | Out-File -FilePath list.txt -NoClobber -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
Out-File -FilePath arr.txt -InputObject @(1, 2, 3)
@(Get-Content arr.txt).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Name       Status Note
----       ------ ----
backup-job ok     finished copying all …
first run
second run
NoClobber,Microsoft.PowerShell.Commands.OutFileCommand
3
~~~

Windows PowerShell 5.1 نفس السطور، بس الاختصار في آخر الجدول بتلات نقط [[...]] بدل [[…]]، وكل سطر في الجدول فيه مسافات زيادة لحد العرض.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Out-File -FilePath wide.txt]] | الملف اللي هيتكتب. الافتراضي، فـ [[... \| Out-File wide.txt]] هو هو | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Out-File -Width 40]] | عرض السطر في الملف. اللي أطول بيتقص بـ [[…]]: الـ Note اتقصّت. الافتراضي عرض الترمنال، ولو مفيش ترمنال 120 | جداول عريضة بتتقص في التقرير: كبّر العرض ([[-Width 300]]) بدل ما تخسر الكلام |
| [[Out-File -Append]] | بيزوّد في آخر الملف بدل ما يمسحه. هو اللي ورا [[>>]] | لوج بيكبر مع كل تشغيل |
| [[Out-File -NoClobber]] | يرفض يكتب فوق ملف موجود ويطلع [[NoClobber]] error | تقرير مش عايز تخسر نسخته القديمة بالغلط |
| [[Out-File -InputObject 'first run']] | اللي هيتكتب، بدل الـ pipe. الـ array [[@(1, 2, 3)]] اتكتبت 3 سطور | لما القيمة في متغير ومش عايز pipe |

---

## الخلاصة

| عايز | PowerShell | bash |
|---|---|---|
| اكتب من الأول | [[Set-Content f "..."]] | [[echo "..." > f]] |
| ضيف في الآخر | [[Add-Content f "..."]] | [[echo "..." >> f]] |
| ناتج أمر لملف | [[أمر | Out-File f]] | [[أمر > f]] |

- في PowerShell 7 كله UTF-8 من غير BOM. خلّص.
- في 5.1: [[>]] = UTF-16، و [[-Encoding utf8]] = UTF-8 **بـ** BOM. لو الملف رايح لـ Node أو Git، اكتبه من PowerShell 7.`,
          lines: [
            "اكتب في الملف ويمسح القديم (زي [[>]]). [[-Encoding utf8]]: في PowerShell 7 من غير BOM، لكن في 5.1 بيحط BOM في أول الملف.",
            "ضيف سطر في الآخر (زي [[>>]]).",
            "ودّي ناتج أمر لملف بدل الشاشة."
          ],
          sol: R`[[Set-Content .env "PORT=3000"]] وبعدين [[Add-Content .env "NODE_ENV=development"]] وبعدين [[Get-Content .env]] بيطبع السطرين: [[PORT=3000]] و [[NODE_ENV=development]]. و [[(Get-Content .env).Count]] يرجع [[2]].

لو لقيت سطر واحد بس، يبقى استخدمت Set-Content في المرتين فالتانية كتبت فوق الأولى. ولو انت على PowerShell 7 الملف UTF-8 من غير BOM (أنا فحصت أول بايتات الملف فطلعوا حروف PORT على طول). أما في 5.1، [[-Encoding utf8]] بيحط 3 بايتات BOM في الأول، وساعات مكتبة .env تقرا أول مفتاح على إنه مش PORT، فيبقى [[process.env.PORT]] فاضي من غير سبب واضح.`
        },
        {
          cmd: "ConvertFrom-Json",
          title: "اقرا JSON كـ object",
          desc: R`JSON نص، و [[ConvertFrom-Json]] بيحوّله لـ object تقدر تقرا منه بالنقطة: [[$pkg.version]] و [[$pkg.scripts.dev]]. مفيد مع package.json وملفات الإعدادات وردود الـ APIs. في bash محتاج أداة زي [[jq]]، هنا مبني جوه.

في السطر الأول [[$pkg]] متغير (أي اسم بيبدأ بـ [[$]])، و [[=]] بتحط فيه الناتج. [[-Raw]] بتقرا الملف كله نص واحد (من غيرها Get-Content بيرجع سطور منفصلة. ConvertFrom-Json في 7.6 و 5.1 لمّ السطور واشتغل في تجربتي، بس [[-Raw]] أسرع وأوضح). والـ [[|]] بتبعت النص لـ ConvertFrom-Json.

بعد كده [[$pkg.dependencies]] نفسه object جواه حقول، فبيتطبع كجدول بأسامي المكتبات ونسخها. ولو كتبت اسم حقل مش موجود مش هيطلع error، هيرجع فاضي ([[$null]])، فلو حاجة رجعت فاضية راجع الاسم والكابيتال. ولو عايز تعدّل وتكتب الملف تاني، ده درس «عدّل ملف JSON واكتبه» في المستوى التالت.`,
          example: R`$pkg = Get-Content package.json -Raw | ConvertFrom-Json
$pkg.version
$pkg.dependencies`,
          try: "اطبع اسم ونسخة أي مشروع Node عندك.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اطبع الـ scripts بتاعة مشروع: [[(Get-Content package.json -Raw | ConvertFrom-Json).scripts]].`, done: R`كل script باسمه وأمره زي ما هو في الملف، ولو كتبت [[.scripts.dev]] بيطبع أمر dev لوحده.`, sol: R`~~~powershell
(Get-Content package.json -Raw | ConvertFrom-Json).scripts
(Get-Content package.json -Raw | ConvertFrom-Json).scripts.dev
~~~

~~~text الناتج (package.json تجربة، 7.7 و 5.1)
dev   : node --watch server.js
start : node server.js
test  : node --test

node --watch server.js
~~~

**ليه:** [[-Raw]] بيقرا الملف كنص واحد. من غيره [[Get-Content]] بيبعت سطر سطر، و 5.1 بيحاول يحوّل كل سطر لوحده فيقع. [[ConvertFrom-Json]] بيحوّل كل object في JSON لـ [[PSCustomObject]]، فتمشي جواه بالنقط زي JavaScript. لو اسم مفتاح فيه شرطة ([[build:prod]]) اكتبه بين علامات تنصيص: [[.scripts.'build:prod']].` },
            { lvl: 'تطبيق', t: R`**مسألة:** اطبع أسامي الـ dependencies بس من غير النسخ: [[$pkg.dependencies.PSObject.Properties.Name]]، وعدّهم بـ [[.Count]].`, done: R`سطر لكل باكدج، والعدد بيساوي عدد السطور جوه [[dependencies]] في الملف.`, sol: R`~~~powershell
$pkg = Get-Content package.json -Raw | ConvertFrom-Json
$pkg.dependencies.PSObject.Properties.Name
$pkg.dependencies.PSObject.Properties.Name.Count
~~~

~~~text الناتج (7.7 و 5.1)
express
pg
zod
3
~~~

**ليه:** [[dependencies]] في JSON object مش array (اسم الباكدج هو المفتاح)، فـ PowerShell عمله [[PSCustomObject]] بـ property لكل باكدج. [[PSObject.Properties]] بيرجّع الـ properties نفسها كلستة، و [[.Name]] الأسامي و [[.Value]] النسخ. الغلطة الشائعة: [[$pkg.dependencies.Count]] بيرجّع [[1]] (object واحد) مش ٣.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** على نسخة من config متداخل ٣ مستويات ([[{"a":{"b":{"c":{"d":1}}}}]])، غيّر قيمة واكتبه بـ [[ConvertTo-Json]] من غير [[-Depth]]، وبعدين بـ [[-Depth 10]].`, done: R`من غير Depth المستوى التالت بقى نص [[@{d=1}]] بدل object (والـ default عمقه ٢)، و 7 بيطبع [[WARNING: Resulting JSON is truncated]] لكن 5.1 بيعمل كده ساكت. وبـ [[-Depth 10]] الملف بيرجع زي الأصل.`, sol: R`~~~powershell
'{"a":{"b":{"c":{"d":1}}}}' | Set-Content deep.json
$c = Get-Content deep.json -Raw | ConvertFrom-Json
$c.a.b.c.d = 2
$c | ConvertTo-Json -Compress
$c | ConvertTo-Json -Depth 10 -Compress
~~~

~~~text الناتج (7.7)
WARNING: Resulting JSON is truncated as serialization has exceeded the set depth of 2.
{"a":{"b":{"c":"@{d=2}"}}}
{"a":{"b":{"c":{"d":2}}}}
~~~

**ليه:** [[ConvertTo-Json]] افتراضيًا بيدخل لعمق [[2]] بس، وأي object أعمق بيكتبه بـ [[ToString()]]، فـ [[c]] بقى النص [[@{d=2}]]: الملف اتبوّظ والقيمة ضاعت. 7 بيحذّر، و 5.1 بيعمل نفس الكسر **ساكت** (نفس السطرين من غير WARNING). القاعدة: أي [[ConvertTo-Json]] على بيانات حقيقية معاه [[-Depth]] كبير ([[10]] أو [[100]]).` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** [[$j = '[{"name":"mona","age":31},{"name":"omar","age":24}]']]. اطبع أسامي اللي سنّهم أكبر من ٢٥ بـ [[$j | ConvertFrom-Json | Where-Object age -gt 25]] في 7 وفي 5.1، وصلّحه عشان يشتغل في الاتنين.`, done: R`7 بيطبع [[mona]] و 5.1 مبيطبعش حاجة: 5.1 بيبعت الـ array كلها كـ object واحد في الـ pipe. التصليح [[$users = $j | ConvertFrom-Json; $users | Where-Object age -gt 25]] (أو قوسين حوالين ConvertFrom-Json) بيطبع [[mona]] في الاتنين.`, sol: R`~~~powershell
$j = '[{"name":"mona","age":31},{"name":"omar","age":24}]'
$j | ConvertFrom-Json | Where-Object age -gt 25
# يشتغل في الاتنين:
$users = $j | ConvertFrom-Json
$users | Where-Object age -gt 25
~~~

~~~text الناتج (السطر الأول)
7.7:  mona
5.1:  (ولا حاجة)
~~~

~~~text التصليح (7.7 و 5.1)
name age
---- ---
mona  31
~~~

**ليه:** في 5.1، [[ConvertFrom-Json]] بيبعت الـ array كلها كـ object **واحد** في الـ pipe، فـ [[Where-Object]] بيشوف عنصر واحد بس هو الـ array نفسها، وبيدوّر على property اسمها [[age]] عليها، فالشرط بيفشل ومفيش حاجة بتعدّي. 7 بيفكّ الـ array ويبعت كل object لوحده. لما تحطها في متغير الأول، الـ pipe بتاع [[$users]] بيفكّها في النسختين. وقوسين حوالين الأمر [[($j | ConvertFrom-Json) | Where-Object ...]] بيعملوا نفس الحاجة.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** ملف config فيه comment و comma زيادة: [[{"port": 3000, // dev]] وبعده [[}]] في سطر لوحده. اقراه بـ ConvertFrom-Json في 7 وفي 5.1، وقرّر تصلّح الملف ولا السكربت.`, done: R`7 بيقراه عادي ويطبع [[3000]]، و 5.1 بيقع ([[Invalid object passed in, ':' or '}' expected.]] بسبب الـ comment، و [[Invalid JSON primitive]] لو الـ comma الزيادة لوحدها). والقرار: الملف يبقى JSON صافي من غير comments لو أي حد هيقراه بـ 5.1 أو بأداة تانية.`, sol: R`~~~powershell
"{$__bt"port$__bt": 3000, // dev$__btn}" | Set-Content cfg1.json
(Get-Content cfg1.json -Raw | ConvertFrom-Json).port
"{$__bt"port$__bt": 3000,$__btn}" | Set-Content cfg2.json      # comma زيادة بس
(Get-Content cfg2.json -Raw | ConvertFrom-Json).port
~~~

~~~text الناتج في 7.7
3000
3000
~~~

~~~text الناتج في 5.1
ConvertFrom-Json : Invalid object passed in, ':' or '}' expected. (16): {"port": 3000, // dev
ConvertFrom-Json : Invalid JSON primitive: .
~~~

**ليه:** 7 بيقرا JSON بمحرك أرحم (بيقبل comments و trailing comma)، و 5.1 بيلتزم بالمواصفة: JSON مفيهوش comments أصلًا. **القرار:** صلّح الملف. سكربت بيشتغل عندك في 7 بس هيقع عند زميل على 5.1، وأدوات تانية زي [[jq]] و [[JSON.parse]] في Node هترفضه برضه. لو محتاج comments في config، استخدم صيغة بتدعمها رسميًا ([[.psd1]] في PowerShell أو [[jsonc]] للأدوات اللي بتقول إنها بتقبله).` },
          ],
          deep: {
            why: "تتعامل مع JSON response من API أو تقرا ملف JSON. PowerShell بيحوّله لـ objects تقدر توصل لـ properties بسهولة.",
            how: R`[[ConvertFrom-Json]] بياخد نص JSON ويرجّع object: كل مفتاح بيبقى property، وكل array بتبقى array، والأرقام والـ true/false بيبقوا أنواعهم الحقيقية مش نص. و [[ConvertTo-Json]] بيعمل العكس.

مع [[Invoke-WebRequest]] الرد جاي نص، فتعمل [[| ConvertFrom-Json]]. أما [[Invoke-RestMethod]] فبيحوّل الـ JSON لوحده.

[[-Depth]] في [[ConvertTo-Json]] مهمة: الافتراضي ٢ مستوى بس، واللي أعمق بيتحول لنص زي [[@{d=1}]] أو اسم النوع [[System.Collections.Hashtable]] بدل JSON. لو عندك JSON متداخل، زوّد الرقم: [[-Depth 10]]. وفي PowerShell 7 فيه [[ConvertFrom-Json -AsHashtable]] لو عايز hashtable بدل object، ودي مش موجودة في 5.1.`,
            when: "أي تعامل مع API responses أو قراية package.json أو config.json.",
            mistakes: "ConvertTo-Json بـ Depth قليل يقطع الـ objects العميقة ويحوّل بعضها لنص زي «System.Object»."
          },
          teach: R`## الفكرة

JSON مجرد نص. [[ConvertFrom-Json]] بيحوّله object، فتقرا منه بالنقطة. اتجرب في PowerShell 7.6 على الـ package.json ده:

~~~text package.json
{
  "name": "myapp",
  "version": "1.2.0",
  "scripts": { "dev": "node index.js" },
  "dependencies": { "express": "^4.19.2", "dotenv": "^16.4.5" }
}
~~~

---

## ١. [[$pkg = Get-Content package.json -Raw | ConvertFrom-Json]]

بترتيب التنفيذ:

### [[Get-Content package.json -Raw]]

بيقرا الملف كله كنص **واحد** ([[-Raw]]). جربت [[(Get-Content package.json -Raw).GetType().Name]] فطلع [[String]].

### [[| ConvertFrom-Json]]

بياخد النص ويفهمه: كل [[{ }]] في JSON بيبقى object، وكل [[[ ]]] بيبقى array، وكل [["key": value]] بيبقى خانة.

### [[$pkg =]]

بيحط الـ object في متغير اسمه [[$pkg]]، فالسطر ده مش بيطبع حاجة.

ونوع اللي في [[$pkg]]:

~~~powershell
$pkg | Get-Member -MemberType NoteProperty
~~~

~~~text الناتج
   TypeName: System.Management.Automation.PSCustomObject

Name         MemberType   Definition
----         ----------   ----------
dependencies NoteProperty System.Management.Automation.PSCustomObject dependencies=@{express=^4.19.2; dotenv=^16.4.5}
name         NoteProperty string name=myapp
scripts      NoteProperty System.Management.Automation.PSCustomObject scripts=@{dev=node index.js}
version      NoteProperty string version=1.2.0
~~~

[[PSCustomObject]] object معمول على المقاس، و [[NoteProperty]] خانة اتضافت له من الـ JSON. لاحظ إن [[name]] و [[version]] نوعهم [[string]]، لكن [[dependencies]] و [[scripts]] نفسهم objects جوّاهم خانات.

---

## ٢. [[$pkg.version]]

~~~text الناتج
1.2.0
~~~

---

## ٣. [[$pkg.dependencies]]

~~~text الناتج
express dotenv
------- ------
^4.19.2 ^16.4.5
~~~

ده object، فـ PowerShell بيطبعه جدول: أسامي الخانات فوق والقيم تحت. ولو عايز قيمة واحدة: نقطة تانية، زي [[$pkg.scripts.dev]] اللي طبع [[node index.js]].

---

## اسم غلط = فاضي، مش error

جربت [[$pkg.nope]]: مطبعش حاجة خالص. PowerShell بيرجّع [[$null]] (يعني «ولا حاجة») لخانة مش موجودة. فلو حاجة طلعت فاضية، راجع الاسم.

---

## حطهم في نص: [[$( )]]

~~~powershell
"$($pkg.name)@$($pkg.version)"
~~~

~~~text الناتج
myapp@1.2.0
~~~

جوه نص بين double quotes، [[$( )]] معناها «نفّذ اللي جوّا وحط ناتجه هنا». لازمة لأن [["$pkg.name"]] من غيرها بتحط [[$pkg]] كله وبعده كلمة [[.name]].

---

## ٤. اتأكد من الـ JSON قبل ما تقراه، وصيغ تانية: [[Test-Json]] و [[ConvertFrom-StringData]] و [[Export-Clixml]]

~~~powershell
'{"name":"lab","port":8080}' | Test-Json
try { '{"name":"lab",}' | Test-Json -ErrorAction Stop } catch { $_.Exception.Message }
$schema = '{"type":"object","properties":{"port":{"type":"integer"}},"required":["port"]}'
'{"port":8080}' | Test-Json -Schema $schema
'{"port":"x"}' | Test-Json -Schema $schema -ErrorAction SilentlyContinue
$t = @'
greeting = hello
farewell = bye
# comment
path = C:\\lab\\out
'@ | ConvertFrom-StringData
$t.GetType().Name
$t.greeting
$t.path
$obj = [pscustomobject]@{ Name = 'lab'; When = [datetime]'2026-12-24'; Tags = 'a', 'b' }
$obj | Export-Clixml obj.xml
$back = Import-Clixml obj.xml
$back.When.GetType().Name
$back.Tags.Count
$back.PSObject.TypeNames[0]
(Get-Content obj.xml -TotalCount 1)
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True
Cannot parse the JSON.
True
False
Hashtable
hello
C:\lab\out
DateTime
2
Deserialized.System.Management.Automation.PSCustomObject
<Objs Version="1.1.0.1" xmlns="http://schemas.microsoft.com/powershell/2004/04">
~~~

في Windows PowerShell 5.1 [[Test-Json]] مش موجود ([[The term 'Test-Json' is not recognized]])، والبديل هناك [[try { $x | ConvertFrom-Json -ErrorAction Stop } catch { ... }]]. والباقي نفس النتايج.

| الأمر | بيعمل إيه |
|---|---|
| [[Test-Json]] | [[True]] لو النص JSON سليم. الـ comma الزيادة طلّعت [[Cannot parse the JSON.]] |
| [[Test-Json -Schema]] | سليم **وشكله صح**: [[port]] لازم رقم وموجود. [["x"]] رجّعت [[False]] |
| [[ConvertFrom-StringData]] | سطور [[key = value]] تبقى [[Hashtable]]. سطور [[#]] بتتجاهل، و [[\\]] بتبقى [[\]] لأن الـ [[\]] حرف escape هنا. بيتستخدم لنصوص الرسايل المترجمة |
| [[Export-Clixml]] و [[Import-Clixml]] | يحفظ object PowerShell كامل في XML ويرجّعه: التاريخ رجع [[DateTime]] مش نص، واللستة رجعت لستة. بس رجع **نسخة** ([[Deserialized]]) من غير methods |

امتى إيه: JSON لأي برنامج تاني، و [[.psd1]] لإعدادات تكتبها بإيدك، و Clixml لما PowerShell نفسه هو اللي هيقرا الـ object تاني (cache، أو [[Get-Credential | Export-Clixml]] اللي بيشفّر الباسورد لليوزر والجهاز ده بس).

---

## ٥. parameters القراية: hashtable، والـ array اللي فيها عنصر واحد، والعمق

~~~powershell
$h = '{"name":"api","Name":"web","port":80}' | ConvertFrom-Json -AsHashtable
$h.Keys.Count
try { '{"name":"api","Name":"web"}' | ConvertFrom-Json -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
$one = '[{"id":1}]' | ConvertFrom-Json -NoEnumerate
$one.GetType().Name
$two = '[{"id":1}]' | ConvertFrom-Json
$two.GetType().Name
try { '{"a":{"b":{"c":1}}}' | ConvertFrom-Json -Depth 2 -ErrorAction Stop } catch { $_.Exception.Message }
('{"a":{"b":{"c":1}}}' | ConvertFrom-Json -Depth 3).a.b.c
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
3
KeysWithDifferentCasingInJsonString,Microsoft.PowerShell.Commands.ConvertFromJsonCommand
Object[]
PSCustomObject
Conversion from JSON failed with error: The reader's MaxDepth of 2 has been exceeded. Path 'a.b', line 1, position 11.
1
~~~

في Windows PowerShell 5.1 التلاتة [[-AsHashtable]] و [[-NoEnumerate]] و [[-Depth]] مش موجودين ([[A parameter cannot be found that matches parameter name ...]]). والأهم: السطر [[$two.GetType().Name]] طلع هناك [[Object[]]] مش [[PSCustomObject]]، يعني 5.1 بيرجّع الـ array زي ما هي و 7 بيفكّها.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[ConvertFrom-Json -AsHashtable]] | بيرجّع hashtable بدل [[PSCustomObject]]. والـ hashtable بتفرق بين [[name]] و [[Name]] فقبلت الاتنين (3 مفاتيح)، لكن من غيره الـ JSON ده بيقع بـ [[KeysWithDifferentCasingInJsonString]] (وفي 5.1 [[DuplicateKeysInJsonString]]) | JSON جاي من API فيه مفاتيح متكررة بكابيتال مختلف، أو ملف كبير والـ hashtable أسرع، أو هتضيف وتشيل مفاتيح |
| [[ConvertFrom-Json -NoEnumerate]] | بيرجّع الـ array كـ array حتى لو فيها عنصر واحد ([[Object[]]]). من غيره PowerShell 7 بيبعت العناصر في الـ pipe واحد واحد، فالعنصر الوحيد بيوصلك لوحده ([[PSCustomObject]]) | API ممكن يرجّع لستة فيها عنصر واحد، وكودك بيعمل [[.Count]] أو [[[0]]]: من غيره ممكن تتلخبط. و [[@(...)]] حوالين النتيجة حل تاني بيشتغل في الاتنين |
| [[ConvertFrom-Json -Depth 3]] | أقصى عمق مسموح بيه في الـ JSON. لو أعمق بيقع بـ [[MaxDepth of 2 has been exceeded]]. الافتراضي 1024 فنادرًا بتوصله | تحمي سكربت من JSON غريب متداخل جدًا، أو JSON فعلًا أعمق من 1024 |

خد بالك إن [[-Depth]] في [[ConvertFrom-Json]] غير [[-Depth]] في [[ConvertTo-Json]]: في القراية بيقع لو عدّى العمق، وفي الكتابة بيقص اللي بعد العمق ويحطه نص (شوف درس [[ConvertTo-Json -Depth]]).

---

## الخلاصة

| الخطوة | الكود | النتيجة |
|---|---|---|
| ١ | [[Get-Content package.json -Raw]] | نص واحد |
| ٢ | [[| ConvertFrom-Json]] | object |
| ٣ | [[$pkg = ...]] | محفوظ في متغير |
| ٤ | [[$pkg.version]] و [[$pkg.scripts.dev]] | القيم بالنقطة |

في bash ده محتاج أداة [[jq]]: [[jq -r .version package.json]]. في PowerShell مبني جوّاه.`,
          lines: [
            R`[[Get-Content -Raw]] بيقرا [[package.json]] كنص واحد بدل array سطور، والـ pipe بيسلّمه لـ [[ConvertFrom-Json]] اللي بيحوّل الـ JSON لـ object حقيقي (PSCustomObject)، والناتج بيتحفظ في [[$pkg]]. [[-Raw]] هو الطريقة المضمونة والأسرع، لأن الـ JSON وحدة واحدة مش سطور منفصلة.`,
            R`دلوقتي كل مفتاح في الـ JSON بقى property تقراه بالنقطة: [[$pkg.version]] بيطبع 1.2.3 مثلًا. ولو كتبت اسم مش موجود زي [[$pkg.versoin]] مش هيطلع error، هيرجع فاضي، فراجع الاسم كويس.`,
            R`[[dependencies]] جواه object تاني (اسم كل باكدج وقدامه نسخته)، فبيتعرض كجدول اسم وقيمة. وتقدر تكمّل بالنقطة لجوه: [[$pkg.dependencies.express]]. ولو اسم الباكدج فيه شرطة أو @، حطه بين علامات تنصيص: [[$pkg.dependencies.'@types/node']].`,
          ],
          sol: R`في فولدر مشروع Node: [[$pkg = Get-Content package.json -Raw | ConvertFrom-Json]] وبعدين [[$pkg.name]] و [[$pkg.version]]. جربتها على package.json فيه name بـ myapp و version بـ 1.2.0، وسطر [["$($pkg.name)@$($pkg.version)"]] طبع [[myapp@1.2.0]]. و [[$pkg.dependencies]] بيطبع جدول فيه اسم كل مكتبة ونسختها.

[[-Raw]] بيقرا الملف كله كنص واحد بدل array سطور. الأمر اشتغل معايا من غيرها برضه في PowerShell 7.6 و 5.1، بس خليها عادة: أسرع، وأي أمر تاني بعد Get-Content (زي [[-replace]] على الملف كله) محتاج النص كله مرة واحدة. ولو [[$pkg.name]] رجع فاضي، يبقى انت مش في فولدر المشروع أو كتبت الاسم غلط؛ PowerShell مش بيطلع error لما property مش موجودة، بيرجع null بس.`
        }
      ]
    },
    {
      t: "البحث",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`لستة الـ TODO`, what: R`سطر واحد بيطلّع كل TODO و FIXME في مشروع بـ [[Select-String -Pattern 'TODO|FIXME']]، والناتج اسم الملف ورقم السطر. من درس «دوّر على نص».`, done: R`كل نتيجة شكلها [[ملف:رقم:السطر]]، ولو كتبت TODO جديد في أي ملف وشغّلت السطر تاني بيظهر برقم سطره الصح.`, sol: R`**هتشوف إيه:** كل TODO و FIXME بالشكل [[ملف:رقم:سطر]].

~~~powershell
Select-String -Pattern 'TODO|FIXME' -Path src\*.js, src\lib\*.js |
    ForEach-Object { '{0}:{1}:{2}' -f (Resolve-Path -Relative $_.Path), $_.LineNumber, $_.Line.Trim() }
~~~

~~~text الناتج (من جوه src، 7.7 و 5.1)
.\app.js:2:// TODO: validate input
.\lib\auth.js:1:// FIXME: race condition
~~~

**ليه:** [[|]] جوه الـ regex معناها «أو»، فنمط واحد بيمسك الكلمتين. والـ format بيطبع المسار نسبي بدل الطويل. لو المشروع فيه فولدرات كتير: [[Get-ChildItem src -Recurse -Include *.js,*.ts | Select-String 'TODO|FIXME']] بدل ما تكتب كل فولدر. والناتج الافتراضي لـ [[Select-String]] من غير format شكله قريب من ده كمان ([[app.js:2:// TODO...]]).` },
        { lvl: 'صغير', t: R`أدواتي جاية منين`, what: R`لـ [[node]] و [[git]] و [[npm]] و [[python]]: [[Get-Command -All]] والمسار والنسخة ([[--version]]). من درس «البرنامج ده فين».`, done: R`جدول فيه كل أداة ومسارها ونسختها، والأداة اللي ليها أكتر من مسار مكتوب قصادها أنهي واحد بيشتغل فعلًا (الأول في الـ PATH)، والمش متسطبة مكتوب قصادها «مش موجودة» من [[CommandNotFoundException]].`, sol: R`**هتشوف إيه:** كل أداة: نسختها، وعدد المسارات، وأنهي واحد بيشتغل.

~~~powershell tools-report.ps1
foreach ($t in 'node', 'git', 'npm', 'python') {
    $all = @(Get-Command $t -All -ErrorAction SilentlyContinue | Where-Object CommandType -eq Application)
    if (-not $all) { '{0,-7} مش موجودة' -f $t; continue }
    $ver = (& $all[0].Source --version 2>&1 | Select-Object -First 1)
    '{0,-7} {1} ({2} path(s)) -> {3}' -f $t, $ver, $all.Count, $all[0].Source
}
~~~

~~~text الناتج (جهاز التجربة، 7.7)
node    v24.22.1 (1 path(s)) -> C:\Program Files\nodejs\node.exe
git     git version 2.56.1.windows.2 (1 path(s)) -> C:\Program Files\Git\cmd\git.exe
npm     11.19.1 (2 path(s)) -> C:\Program Files\nodejs\npm.cmd
python  Python was not found; run without arguments to install from the Microsoft Store, ... (2 path(s)) -> C:\Users\student\AppData\Local\Microsoft\WindowsApps\python.exe
~~~

**اقرا الناتج:** [[-All]] بيرجّع كل الأماكن بالترتيب، والأول هو اللي بيشتغل. [[npm]] ليه مسارين في نفس الفولدر ([[npm.cmd]] و [[npm.ps1]])، و PowerShell بيختار حسب [[PATHEXT]]. و [[python]] فخ حقيقي: موجود «كمسار» بس ده **اختصار Microsoft Store** في [[WindowsApps]] مش Python، وبيطبع «Python was not found». فوجود الأمر مش معناه إن الأداة متسطبة: لازم تشغّل [[--version]] وتقرا الرد.

**ليه [[2>&1]]:** بعض الأدوات بتطبع النسخة على stderr، فبنجمعه مع الخرج. والأداة المش موجودة خالص ([[Get-Command]] رجّع فاضي) بتطبع «مش موجودة» بدل [[CommandNotFoundException]].` },
        { lvl: 'متوسط', t: R`صيّاد الأسرار`, what: R`دوّر في مشروع (من غير [[node_modules]] و [[.git]]) على سطور شكلها سر: [[password\s*=]] و [[api[_-]?key]] و [[secret]]، بـ [[Select-String]] و [[Where-Object FullName -notmatch]]. اعمل ملف تجريبي فيه سر وهمي عشان تتأكد إنه بيتمسك. من دروس الوحدة و «فلتر» لو سبقت.`, done: R`الملف التجريبي بيظهر برقم السطر الصح، وملف فيه كلمة password في تعليق عادي من غير [[=]] مبيظهرش، ومفيش ولا نتيجة من [[node_modules]].`, sol: R`**هتشوف إيه:** السر الوهمي بيتمسك برقم سطره، والتعليق العادي ونسخ [[node_modules]] و [[.git]] لأ.

~~~powershell find-secrets.ps1
Get-ChildItem -Recurse -File -Force |
    Where-Object FullName -notmatch '\\(node_modules|\.git)\\' |
    Select-String -Pattern 'password\s*=', 'api[_-]?key', 'secret' |
    ForEach-Object { '{0}:{1}: {2}' -f (Resolve-Path -Relative $_.Path), $_.LineNumber, $_.Line.Trim() }
~~~

~~~text الناتج (7.7 و 5.1)
.\src\lib\auth.js:2: export const api_key = 'sk_test_FAKE123';
.\src\lib\settings.py:1: password = 'hunter2'
~~~

**ليه مظهرش الباقي:**
- [[// the password field is hashed]] في [[auth.js]]: فيه كلمة password بس من غير [[=]]، والنمط [[password\s*=]] محتاج [[=]] بعدها (مع أي مسافات).
- [[secret = 'x']] جوه [[node_modules]] و [[password=abc]] جوه [[.git\config]]: [[Where-Object FullName -notmatch]] شالهم قبل البحث. والـ regex [[\\(node_modules|\.git)\\]] بيدوّر على اسم الفولدر بين [[\]] عشان ملف اسمه [[my.github.js]] ميتشالش بالغلط.

[[-Pattern]] بياخد أكتر من نمط مفصولين بـ [[,]] (أي واحد يطابق). و [[-Force]] عشان الملفات المخفية زي [[.env]] تدخل البحث، لأنها أكتر مكان فيه أسرار.` },
        { lvl: 'متوسط', t: R`ملخّص لوج`, what: R`على لوج فيه INFO و WARN و ERROR: عدد كل نوع بـ [[(Select-String 'ERROR' app.log).Count]] وهكذا، وآخر ٣ errors ومعاهم سطر قبل وسطر بعد بـ [[-Context 1,1]]. من درس «دوّر على نص».`, done: R`الأرقام التلاتة مجموعها بيساوي عدد سطور اللوج (لو كل سطر فيه نوع واحد)، وكل error ظاهر قبله وبعده سطر، وسطر الـ error نفسه أوله [[>]].`, sol: R`**هتشوف إيه:** عدد كل نوع، والمجموع = عدد السطور، وآخر ٣ errors بسياقهم.

~~~powershell log-summary.ps1
$t = @{}
foreach ($k in 'INFO', 'WARN', 'ERROR') {
    $t[$k] = (Select-String $k app.log -CaseSensitive).Count
    '{0,-5} {1}' -f $k, $t[$k]
}
"sum=$(($t.Values | Measure-Object -Sum).Sum) lines=$((Get-Content app.log).Count)"
Select-String 'ERROR' app.log -CaseSensitive -Context 1,1 | Select-Object -Last 3
~~~

~~~text الناتج (لوج ٢٠٠ سطر، 7.7 و 5.1)
INFO  120
WARN  40
ERROR 40
sum=200 lines=200

  app.log:188:2026-01-31 10:03:08 INFO event 188
> app.log:189:2026-01-31 10:03:09 ERROR event 189
  app.log:190:2026-01-31 10:03:10 INFO event 190
  app.log:193:2026-01-31 10:03:13 INFO event 193
> app.log:194:2026-01-31 10:03:14 ERROR event 194
  app.log:195:2026-01-31 10:03:15 INFO event 195
  app.log:198:2026-01-31 10:03:18 INFO event 198
> app.log:199:2026-01-31 10:03:19 ERROR event 199
  app.log:200:2026-01-31 10:03:20 INFO event 200
~~~

**ليه:** [[-CaseSensitive]] عشان كلمة [[error]] جوه رسالة متتحسبش كمستوى. والمجموع = عدد السطور هو الفحص إن مفيش سطر اتحسب مرتين ولا سطر من غير مستوى. [[Select-Object -Last 3]] بياخد آخر ٣ نتايج والسياق بتاعها معاها لأنه جزء من كل نتيجة.

**الغلطة الشائعة:** [[Select-String 'ERROR' app.log | Select-Object -Last 3]] **من غير** [[-Context]] وبعدين تستغرب ليه السياق مش ظاهر: الـ context بيتحسب وقت البحث، مش بعده.` },
        { lvl: 'كبير', t: R`فحص قبل الـ commit`, what: R`سكربت [[precommit.ps1]] بيدوّر في [[src]] على [[console.log]] (بـ [[-SimpleMatch]]) و TODO والأسرار الوهمية، ويكتب [[precommit-report.txt]] فيه الوقت وكل نتيجة. لو لقى سر بيطبع رسالة حمرا ويخرج بـ [[exit 1]]، ولو لقى console.log بس بيحذّر ويخرج بـ [[exit 0]]، ولو [[src]] مش موجود ([[Test-Path]]) بيقول كده ويخرج بـ [[exit 2]]. بيجمع الوحدة دي مع «قراءة وكتابة الملفات» و «ملفات وفولدرات».`, done: R`[[pwsh -File .\precommit.ps1; $LASTEXITCODE]] بيطبع [[1]] وفيه سر وهمي، و [[0]] بعد ما تشيله، و [[2]] لو غيّرت اسم src. والتقرير بيتكتب من جديد كل مرة (مش بيكبر للأبد)، وأول سطر فيه وقت آخر تشغيلة.`, ext: R`اربطه بـ git hook ([[.git\hooks\pre-commit]]) عشان يشتغل لوحده قبل كل commit، وخلّي الأنماط في ملف [[patterns.txt]] بدل ما تبقى في الكود، وزوّد قايمة استثناءات للسطور المقصودة.`, sol: R`**هتشوف إيه:** ٣ أكواد خروج حسب الحالة، وتقرير بيتكتب من جديد كل مرة.

~~~powershell precommit.ps1
# precommit.ps1: فحص قبل الـ commit
param([string]$Src = 'src')
$report = Join-Path (Get-Location) 'precommit-report.txt'
if (-not (Test-Path $Src -PathType Container)) { "مفيش فولدر $Src"; exit 2 }
$files   = Get-ChildItem $Src -Recurse -File
$logs    = $files | Select-String -SimpleMatch 'console.log'
$todos   = $files | Select-String -Pattern 'TODO|FIXME'
$secrets = $files | Select-String -Pattern 'password\s*=', 'api[_-]?key\s*=', 'secret\s*='
$fmt = { '{0}:{1}: {2}' -f (Resolve-Path -Relative $_.Path), $_.LineNumber, $_.Line.Trim() }
@("precommit $(Get-Date -Format s)"
  "[secrets] $(@($secrets).Count)"; $secrets | ForEach-Object $fmt
  "[console.log] $(@($logs).Count)"; $logs | ForEach-Object $fmt
  "[todo] $(@($todos).Count)"; $todos | ForEach-Object $fmt) | Set-Content $report -Encoding utf8
if ($secrets) { Write-Host "STOP: $(@($secrets).Count) secret(s) found, see $report" -ForegroundColor Red; exit 1 }
if ($logs) { Write-Host "warning: $(@($logs).Count) console.log line(s)" -ForegroundColor Yellow }
exit 0
~~~

~~~powershell التجارب
pwsh -NoProfile -File .\precommit.ps1; "exit=$LASTEXITCODE"
# شيل السرين، وشغّل تاني:
pwsh -NoProfile -File .\precommit.ps1; "exit=$LASTEXITCODE"
Rename-Item src src2; pwsh -NoProfile -File .\precommit.ps1; "exit=$LASTEXITCODE"; Rename-Item src2 src
~~~

~~~text الناتج (7.7 و 5.1)
STOP: 2 secret(s) found, see C:\Users\student\lab\proj\precommit-report.txt
exit=1
warning: 1 console.log line(s)
exit=0
مفيش فولدر src
exit=2
~~~

~~~text precommit-report.txt بعد أول تشغيلة (الوقت مكتوب <time>)
precommit <time>
[secrets] 2
.\src\lib\auth.js:2: export const api_key = 'sk_test_FAKE123';
.\src\lib\settings.py:1: password = 'hunter2'
[console.log] 1
.\src\app.js:3: console.log('debug', x);
[todo] 2
.\src\app.js:2: // TODO: validate input
.\src\lib\auth.js:1: // FIXME: race condition
~~~

**كل حتة مهمة:**
- [[-SimpleMatch 'console.log']]: من غيره الـ [[.]] كانت هتطابق أي حرف ([[consoleXlog]]).
- [[$files | Select-String]]: الملفات بتتقرا مرة واحدة كـ objects، وكل فحص بيستخدمها.
- [[$fmt]] scriptblock محفوظ في متغير، و [[ForEach-Object $fmt]] بيستخدمه لكل نتيجة، فالشكل واحد في التلات أقسام.
- [[Set-Content]] (مش Add) فالتقرير فيه آخر تشغيلة بس (٧ سطور في التشغيلة التانية).
- [[exit 1]] بيوقف git لو السكربت متركّب كـ hook (تاب git، درس الـ hooks).

**ليه [[\s*=]] في الأنماط هنا:** في مشروع «دوّر على الأسرار» استخدمنا [[api[_-]?key]] و [[secret]] من غير [[=]] عشان نشوف كل حاجة ونقرا بعينينا. هنا السكربت **بيوقف** الـ commit، فلازم يكون أدق: سطر تعليق زي [[// the password field is hashed]] مش سر، ولو وقف الـ commit عليه الناس هتبطّل تستخدم الفحص.` },
        { lvl: 'فكرة', t: R`محرّك بحث في ملاحظاتك`, what: R`عندك ملاحظات أو كود أو كتب PDF متحوّلة نص في فولدرات كتير. صمّم طريقة تدوّر فيها بكلمة وتطلّع أحسن النتايج الأول (مثلًا الملف اللي الكلمة فيه أكتر). انت اللي بتقرر الترتيب وشكل النتيجة.`, done: R`بتدوّر بكلمة وتلاقي الملف الصح في أول ٣ نتايج، في فولدر فيه ٥٠ ملف على الأقل.`, ext: R`زوّد بحث بأكتر من كلمة، وفلتر بالتاريخ ([[LastWriteTime]])، ولما توصل للـ functions خليها أمر [[find-note]] في الـ profile.`, sol: R`**نسخة نموذجية:** الترتيب بعدد المرات اللي الكلمة ظهرت في الملف.

~~~powershell find-notes.ps1
param([Parameter(Mandatory)][string]$Word, [string]$Root = 'kb', [int]$Top = 3)
Get-ChildItem $Root -Recurse -File -Include *.md, *.txt |
    Select-String -Pattern ([regex]::Escape($Word)) -AllMatches |
    Group-Object Path |
    ForEach-Object {
        [pscustomobject]@{
            Hits  = [int]($_.Group | ForEach-Object { $_.Matches.Count } | Measure-Object -Sum).Sum
            File  = Split-Path $_.Name -Leaf
            First = $_.Group[0].Line.Trim()
        }
    } |
    Sort-Object @{ e = 'Hits'; Descending = $true }, File |
    Select-Object -First $Top
~~~

~~~text الناتج (٥١ ملف تجربة، .\find-notes.ps1 regex، 7.7 و 5.1)
Hits File                First
---- ----                -----
   7 regex-cheatsheet.md regex regex regex lookahead regex
   5 note1.md            notes about regex and more
   5 note43.md           notes about regex and more
~~~

**ليه التصميم ده:**
- [[-AllMatches]]: سطر فيه الكلمة ٤ مرات يتحسب ٤ مش ١، فالـ cheatsheet (الملف «عن» الكلمة دي فعلًا) طلع الأول.
- [[[regex]::Escape($Word)]]: لو دوّرت على [[c++]] أو [[.env]] الرموز متتفهمش regex.
- الترتيب التاني بالاسم: الملفات المتساوية (كتير هنا عندها ٥) بتطلع بترتيب ثابت ومفهوم بدل ما يبقى حسب ترتيب القراية.
- [[[int]]]: [[Measure-Object -Sum]] بيرجّع double، ومن غيره النسخة الأولى في التجربة عرضت [[5.00]] في عمود Hits.

**النسخة الأولى كانت غلط:** كانت بتعدّ ومرتّبة بـ [[Sort-Object Hits -Descending]] بس، وملف الـ cheatsheet كان سطر واحد. الناتج كان [[note1.md]] و [[note43.md]] و [[note6.md]] كلهم [[5.00]]، والـ cheatsheet مش ظاهر. التصليح: [[[int]]]، وترتيب تاني بالاسم، وملف الـ cheatsheet الحقيقي فيه ٣ سطور فيهم الكلمة ٧ مرات.

حدود النسخة دي: بتعدّ الكلمة جوه كلمات أطول كمان ([[regex]] جوه [[myregexes]])، لأن النمط مفيهوش word boundary ([[\b]])، ومبتديش وزن للعنوان. ده مكان «خليه بتاعك».` },
      ],
      items: [
        {
          cmd: "Select-String",
          title: "دوّر على نص (grep)",
          desc: R`[[Select-String]] بيدوّر على نص جوه ملفات أو جوه ناتج أمر، زي [[grep]] في bash و [[findstr]] في CMD، واختصاره [[sls]]. [[-Pattern]] الكلام اللي بتدوّر عليه، و [[-Path *.js]] الملفات اللي هيدوّر فيها. الناتج سطر لكل نتيجة بالشكل [[file.js:12:السطر نفسه]] (اسم الملف ورقم السطر والسطر).

الـ Pattern ده regex مش نص عادي، يعني النقطة معناها «أي حرف». عشان كده السطر التالت فيه [[-SimpleMatch]]: دوّر على [[console.log]] حرفيًا. والسطر ده كمان بيوريك الـ pipeline: [[-Include *.js,*.ts]] امتدادين مفصولين بفاصلة، و [[Where-Object FullName -notmatch 'node_modules']] بيشيل أي ملف مساره فيه node_modules.

اختيارات تانية: [[-CaseSensitive]] يفرّق بين الكابيتال والسمول (الافتراضي مش بيفرّق، عكس grep)، و [[-NotMatch]] السطور اللي مفيهاش الكلمة (زي [[grep -v]])، و [[-List]] أول نتيجة بس من كل ملف. وأي ناتج أمر ينفع: [[Get-Content app.log -Tail 200 | sls error]].`,
          example: R`Select-String -Path *.js -Pattern "TODO"
sls "error" app.log
Get-ChildItem -Recurse -File -Include *.js,*.ts | Where-Object FullName -notmatch 'node_modules' | Select-String "console.log" -SimpleMatch`,
          try: "دوّر على كل console.log في مشروع من غير node_modules.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** في لوج فيه [[ERROR]] و [[Error]] و [[error]]، جرّب [[sls error app.log]] وبعدين نفس الأمر بـ [[-CaseSensitive]].`, done: R`الأول بيجيب التلات أشكال (Select-String مش بيفرّق في الحروف من غير ما تقوله)، والتاني بيجيب [[error]] الصغيرة بس.`, sol: R`~~~powershell
Select-String error mixed.log
Select-String error mixed.log -CaseSensitive
~~~

~~~text الناتج (السطور بس، 7.7 و 5.1)
2026-01-31 10:01 ERROR db down
2026-01-31 10:02 Error retry
2026-01-31 10:04 error last

2026-01-31 10:04 error last
~~~

**ليه:** [[sls]] alias لـ [[Select-String]]، وهو زي معظم PowerShell مش بيفرّق بين الحروف الكبيرة والصغيرة افتراضيًا (عكس [[grep]] في لينكس). [[-CaseSensitive]] بيخليه يطابق بالظبط. في لوج حقيقي غالبًا عايز الكبيرة بس ([[ERROR]] مستوى اللوج)، عشان كلمة error جوه رسالة عادية متتحسبش.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** اعرض كل ERROR ومعاه سطر قبله وسطر بعده: [[Select-String 'ERROR' app.log -Context 1,1]].`, done: R`سطر الـ error أوله [[>]] واسم الملف ورقم السطر، والسطرين اللي حواليه من غير [[>]]، في 7 و 5.1.`, sol: R`~~~powershell
Select-String 'ERROR' mixed.log -Context 1,1
~~~

~~~text الناتج (7.7 و 5.1)
  mixed.log:1:2026-01-31 10:00 INFO start
> mixed.log:2:2026-01-31 10:01 ERROR db down
> mixed.log:3:2026-01-31 10:02 Error retry
  mixed.log:4:2026-01-31 10:03 WARN slow
> mixed.log:5:2026-01-31 10:04 error last
  mixed.log:6:2026-01-31 10:05 INFO end
~~~

**ليه:** [[-Context 1,1]] = سطر قبل وسطر بعد كل تطابق. السطر اللي طابق عليه [[>]]، والسياق من غيرها. والسطور 2 و 3 و 5 كلها طابقت لأن البحث مش case-sensitive، والسياق بتاعهم اتدمج من غير تكرار. الصيغة [[ملف:رقم:سطر]] بتخلّي VS Code يفتح السطر لو ضغطت عليه في الترمنال.` },
            { lvl: 'تحدي', t: R`**مسألة:** في مشروع، اعرف **كام ملف** (مش كام سطر) فيه TODO: [[(Select-String TODO -Path *.js -List).Count]]، وقارنه بالعدد من غير [[-List]].`, done: R`ملف فيه ٣ TODO بيتحسب مرة واحدة مع [[-List]]، فالرقم الأول أصغر من أو بيساوي التاني. في تجربة بـ ٣ ملفات (واحد فيه ٣ TODO وواحد فيه ١ وواحد نضيف) طلع [[2]] و [[4]].`, sol: R`~~~powershell
# a.js فيه 3 TODO، و b.js فيه 1، و c.js مفيهوش
(Select-String TODO -Path *.js -List).Count
(Select-String TODO -Path *.js).Count
~~~

~~~text الناتج (7.7 و 5.1)
2
4
~~~

**ليه:** [[-List]] بيقف عند أول تطابق في كل ملف، فبيرجّع نتيجة واحدة لكل ملف فيه الكلمة = عدد الملفات. ومن غيره نتيجة لكل سطر. و [[-List]] أسرع كمان لأنه مبيكملش قراية الملف بعد أول تطابق. لو عايز أسامي الملفات بس: [[(Select-String TODO *.js -List).Filename]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** ملف [[prices.txt]] فيه سطر [[total price: $5]]. الأمر [[Select-String 'price: $5' prices.txt]] مبيلاقيش حاجة مع إن السطر موجود. اعرف ليه وصلّحه.`, done: R`الـ Pattern بيتقرا regex، و [[$]] فيه معناها «آخر السطر» فمفيش تطابق. [[-SimpleMatch]] (نص عادي) بيلاقي السطر، و [[@(...).Count]] بقى [[1]] بدل [[0]]، في 7 و 5.1.`, sol: R`~~~powershell
'total price: $5' | Set-Content prices.txt
@(Select-String 'price: $5' prices.txt).Count
@(Select-String 'price: $5' prices.txt -SimpleMatch).Count
@(Select-String 'price: \$5' prices.txt).Count
~~~

~~~text الناتج (7.7 و 5.1)
0
1
1
~~~

**ليه:** [[-Pattern]] regex افتراضيًا، و [[$]] في regex «آخر السطر»، فالنمط معناه «price: وبعده آخر السطر وبعده 5»، ومستحيل. [[-SimpleMatch]] بيدوّر على النص حرف بحرف. أو تهرب الرمز بـ [[\$]]. لاحظ كمان إن النمط بين **single** quotes: لو double، PowerShell كان هيعتبر [[$5]] متغير ويبدّله بفاضي قبل ما [[Select-String]] يشوفه. ولما تدوّر على كلام فيه رموز ([[.]] و [[(]] و [[*]] و [[$]]) من غير ما تفكر: [[-SimpleMatch]].` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** لوج وصول فيه سطور زي [[203.0.113.7 - GET /]] (اعمل ٥ سطور بـ ٣ عناوين مختلفة واحد فيهم متكرر ٣ مرات). هات أكتر IP بيزور: طلّع العنوان بـ [[Select-String '(\d+\.){3}\d+']] و [[$_.Matches[0].Value]]، وبعدين جمّع وعدّ.`, done: R`السطر الأخير بيطبع العنوان المتكرر وعدده [[3]] (عندنا [[203.0.113.7]])، والأمر كله pipeline واحد: Select-String وبعده ForEach-Object وبعده [[Group-Object]] و [[Sort-Object Count -Descending]].`, sol: R`~~~powershell
@'
203.0.113.7 - GET /
198.51.100.2 - GET /about
203.0.113.7 - GET /shop
192.0.2.44 - POST /login
203.0.113.7 - GET /cart
'@ | Set-Content access.log

Select-String '(\d+\.){3}\d+' access.log |
    ForEach-Object { $_.Matches[0].Value } |
    Group-Object |
    Sort-Object Count -Descending |
    Select-Object -First 1 Count, Name
~~~

~~~text الناتج (7.7 و 5.1)
Count Name
----- ----
    3 203.0.113.7
~~~

**ليه:** كل نتيجة من [[Select-String]] object فيه [[Matches]]، و [[Matches[0].Value]] الجزء اللي طابق بس (العنوان من غير باقي السطر). [[Group-Object]] بيجمّع القيم المتساوية ويعدّها، و [[Sort-Object Count -Descending]] الأكتر فوق. والـ regex: [[(\d+\.){3}]] = رقم ونقطة ٣ مرات، وبعدها [[\d+]] الرقم الأخير. (العناوين من نطاقات التوثيق [[203.0.113.x]] و [[198.51.100.x]] و [[192.0.2.x]] المحجوزة للأمثلة.)` },
          ],
          deep: {
            why: R`بتدوّر على كل مكان فيه TODO أو اسم متغير في المشروع، أو على كلمة error في لوج من ١٠ آلاف سطر. Select-String هو grep بتاع PowerShell، وكمان بيرجع objects فيها اسم الملف ورقم السطر تقدر تفلترها.`,
            how: R`[[Select-String -Pattern "error" -Path "*.log"]] بيدوّر في كل ملفات .log، وبيرجّع object من نوع MatchInfo لكل سطر لقاه، فيه [[Filename]] و [[LineNumber]] و [[Line]] (السطر نفسه). عشان كده تقدر تكمّل بالـ pipe: [[Select-String "function" *.js | Select-Object Filename, LineNumber]].

الـ Pattern regex افتراضيًا، و [[-SimpleMatch]] يخليه نص حرفي. البحث مش بيفرّق كابيتال من سمول إلا مع [[-CaseSensitive]]. و [[-NotMatch]] يجيب السطور اللي **مش** فيها الكلمة، و [[-List]] يقف عند أول نتيجة في كل ملف (مفيد لو عايز أسامي الملفات بس)، و [[-Context 2]] يوريك سطرين قبل وبعد كل نتيجة.

وتقدر تبعتله نص من أمر تاني بدل ملف: [[Get-Process | Out-String -Stream | Select-String chrome]].`,
            when: "البحث عن كل استخدامات function. إيجاد error في لوجات.",
            mistakes: "الـ Pattern هو regex مش نص عادي. لو عايز نص حرفي بس استخدم [[-SimpleMatch]]."
          },
          teach: R`## الفكرة

[[Select-String]] = grep بتاع PowerShell: بيدوّر على كلمة جوه ملفات ويطلّع السطور اللي فيها. اتجرب في PowerShell 7.6 على مشروع صغير: [[a.js]] فيه TODO، و [[src\server.js]] و [[src\util.ts]] فيهم console.log، و [[node_modules\x\i.js]] فيه console.log كمان، و [[app.log]] آخر سطر فيه ERROR.

---

## ١. [[Select-String -Path *.js -Pattern "TODO"]]

| الحتة | معناها |
|---|---|
| [[-Path *.js]] | دوّر في كل ملفات .js في الفولدر الحالي |
| [[-Pattern "TODO"]] | على الكلمة دي |

~~~text الناتج
a.js:1:console.log("a") // TODO: rename
~~~

### نقرا السطر

~~~text
a.js   :   1   :   console.log("a") // TODO: rename
الملف     رقم السطر   السطر نفسه
~~~

ده شكل الطباعة بس. الحقيقة إن كل نتيجة object، و [[Get-Member]] عليها طلّع خانات منها [[Filename]] و [[LineNumber]] و [[Line]] و [[Path]] و [[Matches]].

---

## ٢. [[sls "error" app.log]]

[[sls]] اختصار Select-String. وأول كلمة من غير اسم هي الـ Pattern، والتانية الـ Path.

~~~text الناتج
app.log:31:2026-10-06 10:01:00 ERROR db timeout
~~~

لاحظ: دوّرنا على [[error]] صغيرة ولقى [[ERROR]] كابيتال. Select-String مش بيفرّق بين الكابيتال والسمول إلا لو ضفت [[-CaseSensitive]] (عكس grep). ولو عايز رقم السطر بس: [[(sls "error" app.log).LineNumber]] طبع [[31]].

---

## ٣. السطر الطويل

~~~powershell
Get-ChildItem -Recurse -File -Include *.js,*.ts | Where-Object FullName -notmatch 'node_modules' | Select-String "console.log" -SimpleMatch
~~~

٣ أوامر في pipeline. نفكهم بالترتيب:

### الأمر الأول: [[Get-ChildItem -Recurse -File -Include *.js,*.ts]]

هات كل الملفات في كل الفولدرات، اللي امتدادها js **أو** ts. [[-Include]] بياخد أكتر من نمط بفاصلة. لو وقفنا هنا وطبعنا الأسامي:

~~~text الناتج
i.js
server.js
util.ts
a.js
b.js
old.js
~~~

[[i.js]] ده من [[node_modules]]، وده مش كودنا.

### الأمر التاني: [[Where-Object FullName -notmatch 'node_modules']]

[[FullName]] المسار الكامل، و [[-notmatch]] «مفيهوش». فأي ملف مساره فيه node_modules بيتشال.

### الأمر التالت: [[Select-String "console.log" -SimpleMatch]]

دوّر في الملفات اللي فضلت. و [[-SimpleMatch]] يعني الكلمة حرفيًا، مش regex.

~~~text الناتج
src\server.js:1:console.log("server")
src\util.ts:1:export const x = 1; console.log(x)
a.js:1:console.log("a") // TODO: rename
~~~

[[i.js]] اختفى.

### ليه [[-SimpleMatch]]؟

النقطة في regex معناها «أي حرف». جربت:

| الأمر | الناتج |
|---|---|
| [['console-log' | Select-String 'console.log']] | [[console-log]] (لقاها! النقطة طابقت الشرطة) |
| [['console-log' | Select-String 'console.log' -SimpleMatch]] | ولا حاجة |

---

## ٤. parameters البحث: الكابيتال، وكل التطابقات، والعكس، وسؤال آه أو لأ

~~~powershell
New-Item -ItemType Directory logs | Out-Null
'INFO start', 'error: disk', 'ERROR: net ERROR again', 'INFO done' | Set-Content logs\app.log
'error: one', 'error: two' | Set-Content logs\web.log
'error in notes' | Set-Content logs\notes.txt
Select-String -Path logs\* -Pattern error -Include *.log | ForEach-Object { "$($_.Filename):$($_.LineNumber)" }
(Select-String -Path logs\app.log -Pattern error -CaseSensitive).Line
(Select-String -Path logs\app.log -Pattern ERROR -AllMatches -CaseSensitive).Matches.Count
(Select-String -Path logs\*.log -Pattern error -List).Filename
(Select-String -Path logs\app.log -Pattern error -NotMatch).Line
Select-String -Path logs\app.log -Pattern panic -Quiet
Select-String -Path logs\app.log -Pattern disk -Raw
Select-String -InputObject 'v1.2.3 build' -Pattern '\d+\.\d+' | ForEach-Object { $_.Matches[0].Value }
(Select-String -Path logs\app.log -Pattern disk -Context 1, 1).Context.PostContext
'سلام error' | Set-Content logs\ar.log -Encoding utf8
(Select-String -Path logs\ar.log -Pattern error -Encoding utf8).Line
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
app.log:2
app.log:3
web.log:1
web.log:2
error: disk
2
app.log
web.log
INFO start
INFO done
False
error: disk
1.2
ERROR: net ERROR again
سلام error
~~~

Windows PowerShell 5.1 نفس السطور ما عدا [[-Raw]]: [[A parameter cannot be found that matches parameter name 'Raw'.]] لأنه اتضاف في PowerShell 7. البديل هناك [[(Select-String ...).Line]].

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Select-String -Include *.log]] | من الملفات اللي طابقت [[-Path]]، دوّر في دول بس. [[notes.txt]] فيه [[error]] ومطلعش | فولدر فيه لوجات وملفات تانية، وعايز اللوجات بس |
| [[Select-String -CaseSensitive]] | الافتراضي إن البحث مش فارق بين [[error]] و [[ERROR]]. ده بيخليه يفرق: [[error: disk]] بس طلع | لوجات بتكتب [[ERROR]] للأخطاء الحقيقية و [[error]] في كلام عادي |
| [[Select-String -AllMatches]] | الافتراضي أول تطابق في كل سطر بس. ده بيجيب كلهم: السطر التالت فيه [[ERROR]] مرتين فـ [[Matches.Count]] بقى 2 | تعدّ كام مرة كلمة اتكررت، مش كام سطر فيه الكلمة |
| [[Select-String -List]] | أول تطابق في كل ملف وبيقف ويروح للملف اللي بعده | «أنهي ملفات فيها الكلمة؟» بسرعة، زي [[grep -l]] |
| [[Select-String -NotMatch]] | العكس: السطور اللي **مفيهاش** الكلمة، زي [[grep -v]] | تشيل السطور المزعجة ([[INFO]]) وتشوف الباقي |
| [[Select-String -Quiet]] | بيرجّع [[True]] أو [[False]] بس بدل السطور، فـ [[panic]] مش موجودة طلعت [[False]] | جوه [[if]]: [[if (Select-String -Path app.log -Pattern panic -Quiet) { ... }]] |
| [[Select-String -Raw]] | بيرجّع نص السطر بس بدل object فيه اسم الملف ورقم السطر. PowerShell 7 بس | لما هتبعت السطور لأمر تاني أو تكتبها في ملف وانت مش محتاج غير الكلام |
| [[Select-String -InputObject 'v1.2.3 build']] | بيدوّر في النص ده بدل ملف أو pipe | تطلّع رقم نسخة أو جزء من نص في متغير |
| [[Select-String -Context 1, 1]] | سطر قبل وسطر بعد كل تطابق. [[PostContext]] هو اللي بعده ([[ERROR: net ERROR again]]) | تشوف الخطأ وسط اللي حصل قبله وبعده |
| [[Select-String -Encoding utf8]] | بيقول للبحث الملف مكتوب بأنهي encoding | ملفات مكتوبة بـ encoding قديم من غير BOM. جربت ملف UTF-8 عربي من غير BOM: [[Select-String]] لقى الكلمة في 7.7 و 5.1 من غير [[-Encoding]]، فمش هتحتاجه مع الملفات العادية |

---

## الخلاصة

| عايز | PowerShell | bash |
|---|---|---|
| كلمة في ملفات | [[sls "x" *.js]] | [[grep -n "x" *.js]] |
| حرفيًا | [[-SimpleMatch]] | [[grep -F]] |
| فرّق الكابيتال | [[-CaseSensitive]] | الافتراضي |
| السطور اللي مفيهاش | [[-NotMatch]] | [[grep -v]] |
| في ناتج أمر | [[أمر | sls "x"]] | [[أمر | grep x]] |`,
          lines: [
            R`[[Select-String]] بيدوّر جوه الملفات (زي grep): [[-Path *.js]] كل ملفات js في الفولدر الحالي، و [[-Pattern "TODO"]] الكلمة اللي بتدوّر عليها. الـ Pattern ده regex، والبحث افتراضيًا مش بيفرّق كابيتال من سمول، فـ todo هتطلع كمان. كل نتيجة بتطلع كده: [[a.js:1:line one TODO]]، يعني اسم الملف ورقم السطر والسطر نفسه.`,
            R`[[sls]] alias لـ Select-String. أول كلمة من غير اسم parameter بتبقى الـ Pattern، والتانية الـ Path، فده يعني «دوّر على error في [[app.log]]». مفيد جدًا مع اللوجات: تطلع السطور اللي فيها مشكلة بس من وسط آلاف السطور.`,
            R`[[Get-ChildItem -Recurse -File -Include *.js,*.ts]] بيجيب ملفات js و ts في كل الفولدرات. [[Where-Object FullName -notmatch 'node_modules']] بيشيل أي ملف مساره فيه node_modules (بس بعد ما الـ Recurse لف عليها، فممكن ياخد وقت). وفي الآخر [[Select-String "console.log" -SimpleMatch]] بيدوّر كنص حرفي: من غير [[-SimpleMatch]] النقطة في regex معناها «أي حرف»، فـ consoleXlog كانت هتطلع كمان.`,
          ],
          sol: R`الأمر التالت في المثال هو الحل. جربته على مشروع فيه [[src\a.js]] و [[src\b.ts]] و [[node_modules\x\i.js]]، فطلع سطرين بس: [[src\a.js:1:console.log("a")]] و [[src\b.ts:1:const b=1; console.log(b)]]، والملف اللي جوه node_modules اتشال. الشكل: مسار الملف : رقم السطر : السطر نفسه.

[[-SimpleMatch]] مهمة لأن من غيرها النقطة في console.log بتبقى regex يعني «أي حرف». ولو عملت [[-Exclude node_modules]] مع [[-Recurse]] هتلاقيه لسه بيدخل جوه، لأن Exclude بيفلتر أسامي الملفات مش الفولدرات، عشان كده الفلترة بـ [[Where-Object FullName -notmatch]].`
        },
        {
          cmd: "Get-Command (which)",
          title: "البرنامج ده فين",
          desc: R`[[Get-Command node]] بيقولك لما تكتب node، أنهي حاجة بالظبط هتشتغل ومنين: نوعها (Application يعني برنامج، أو Cmdlet أو Alias أو Function) والمسار الكامل. ده المقابل لـ [[which]] و [[type]] في bash. و [[(Get-Command node).Source]] بيطلع المسار بس كنص، والأقواس بتنفّذ الأمر الأول وبعدين [[.Source]] تاخد منه الخاصية.

[[-All]] بيوريك كل النسخ لو البرنامج موجود في أكتر من فولدر في الـ PATH. اللي في الأول هو اللي بيشتغل، وده سبب مشاكل زي «انا سطبت node 22 وبيقول 18».

خد بالك من فخ: [[where]] جوه PowerShell اختصار لـ Where-Object (الفلترة)، مش أمر CMD اللي بيدوّر على البرامج. فلو عايز أمر CMD القديم اكتب [[where.exe]] بالامتداد، زي السطر التالت. نفس الحكاية مع [[curl]] و [[sc]] في 5.1.`,
          example: R`Get-Command node
(Get-Command node).Source
where.exe node`,
          try: "اعرف مسار node و git و npm عندك. لو أي واحد طلع أكتر من مسار، يبقى عندك أكتر من نسخة والـ PATH بيقرر أنهي واحدة بتشتغل.",
          practice: [
            { lvl: 'سريع', t: R`[[Get-Command git]] وبعدين [[(Get-Command git).Source]].`, done: R`الأول جدول فيه [[CommandType]] قيمته [[Application]]، والتاني المسار بس كنص بيخلص بـ [[git.exe]].`, sol: R`~~~powershell
Get-Command git
(Get-Command git).Source
~~~

~~~text الناتج (7.7)
CommandType Name    Version  Source
----------- ----    -------  ------
Application git.exe 2.56.1.2 C:\Program Files\Git\cmd\git.exe

C:\Program Files\Git\cmd\git.exe
~~~

**ليه:** [[Get-Command]] بيدوّر بنفس الترتيب اللي PowerShell بيشغّل بيه (alias ثم function ثم cmdlet ثم برامج في الـ PATH)، فبيقولك **بالظبط** إيه اللي هيشتغل لو كتبت [[git]]. [[Application]] = برنامج على الديسك، و [[.Source]] مساره كنص تقدر تستخدمه في سكربت. ده بديل [[which]] في لينكس و [[where]] في CMD.` },
            { lvl: 'تطبيق', t: R`اعرف [[cd]] و [[ls]] و [[where]] إيه بالظبط: [[Get-Command cd, ls, where]].`, done: R`التلاتة نوعهم [[Alias]]، و [[where]] بيشاور على [[Where-Object]] مش برنامج [[where.exe]]، وعشان كده [[where.exe node]] لازم بالـ .exe.`, sol: R`~~~powershell
Get-Command cd, ls, where
(Get-Command where.exe).Source
~~~

~~~text الناتج (7.7 و 5.1)
CommandType Name
----------- ----
      Alias cd
      Alias ls
      Alias where

C:\WINDOWS\system32\where.exe
~~~

**ليه:** التلاتة aliases: [[cd]] لـ [[Set-Location]]، و [[ls]] لـ [[Get-ChildItem]]، و [[where]] لـ [[Where-Object]]. والـ alias أولويته أعلى من البرنامج، فـ [[where node]] في PowerShell مش هيدوّر على node خالص، هيشغّل [[Where-Object]] غلط. لما تكتب الامتداد [[where.exe]]، PowerShell بيدوّر على برنامج بالاسم ده بالظبط. نفس الفخ مع [[sc]] (alias لـ [[Set-Content]] في 5.1، فاكتب [[sc.exe]]).` },
            { lvl: 'تحدي', t: R`سطر بيقول الأداة موجودة ولا لأ من غير error أحمر: [[if (Get-Command docker -ErrorAction SilentlyContinue) { 'yes' } else { 'no' }]]. جرّبه على أداة عندك وعلى اسم مش موجود.`, done: R`الأداة الموجودة بتطبع [[yes]] والاسم الوهمي بيطبع [[no]] من غير أي error. ومن غير [[-ErrorAction SilentlyContinue]] الاسم الوهمي بيطلّع [[CommandNotFoundException]] قبل الـ no.`, sol: R`~~~powershell
if (Get-Command git -ErrorAction SilentlyContinue) { 'yes' } else { 'no' }
if (Get-Command nosuchtool-xyz -ErrorAction SilentlyContinue) { 'yes' } else { 'no' }
if (Get-Command nosuchtool-xyz) { 'yes' } else { 'no' }
~~~

~~~text الناتج (7.7؛ رسالة الـ error بالأحمر، مختصرة)
yes
no
Get-Command: ...
     | The term 'nosuchtool-xyz' is not recognized as a name of a cmdlet, function, script file, or executable program.
no
~~~

**ليه:** [[Get-Command]] بيرجّع object لو لقى (True في الـ if)، ولا حاجة لو ملقاش (False). [[-ErrorAction SilentlyContinue]] بيخفي رسالة الـ error بس النتيجة نفسها فاضية، فالـ if بيشتغل صح. من غيره الرسالة بتطلع (نوعها [[CommandNotFoundException]]) وبعدين [[no]]. استخدمت [[git]] كأداة موجودة لأن [[docker]] مش متسطب على جهاز التجربة، وده نفسه اللي السطر ده بيكشفه.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** في نافذة واحدة شيل فولدرات PowerShell 7 من PATH للجلسة دي بس ([[$env:Path = ($env:Path -split ';' | Where-Object { $_ -notmatch '\\PowerShell\\7' }) -join ';']])، وبعدين اسأل [[Get-Command pwsh]] و [[where.exe pwsh]]. هيلاقوا pwsh ولا لأ؟`, done: R`لسه بيلاقوه، بس في [[%LOCALAPPDATA%\Microsoft\WindowsApps\]]: ده App Execution Alias (ملف حجمه ٠ وهو reparse point)، وفولدره في PATH لوحده فشيل فولدر PowerShell 7 مبيأثرش عليه. عشان تعرف بيشغّل إيه فعلًا، شغّله واطبع [[$PSHOME]] ونسخته، في 7 و 5.1.`, sol: R`~~~powershell
$env:Path = ($env:Path -split ';' | Where-Object { $_ -notmatch '\\PowerShell\\7' }) -join ';'
(Get-Command pwsh).Source
where.exe pwsh
$i = Get-Item (Get-Command pwsh).Source
'length: ' + $i.Length + '; reparse: ' + [bool]($i.Attributes -band [IO.FileAttributes]::ReparsePoint)
pwsh -NoProfile -Command '$PSVersionTable.PSVersion.ToString(); $PSHOME -like ''*WindowsApps*'''
~~~

~~~text الناتج (5.1 على جهاز التجربة؛ التغيير في PATH للنافذة دي بس)
C:\Users\student\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe
C:\Users\student\AppData\Local\Microsoft\WindowsApps\Microsoft.PowerShell_8wekyb3d8bbwe\pwsh.exe
C:\Users\student\AppData\Local\Microsoft\WindowsApps\pwsh.exe
length: 0; reparse: True
7.7.1
True
~~~

(السطر الأخير اتكتب من غير [["]] جوه الـ [[']] عن قصد: أول نسخة كان فيها [["version " + ...]]، واشتغلت في 7.7 ووقعت في 5.1 بـ [[You must provide a value expression following the '-like' operator.]]، لأن 5.1 بيشيل علامات [["]] اللي جوه الكلام اللي بيبعته لبرنامج خارجي. 7.3 وأحدث بيبعتها زي ما هي.)

**ليه:** [[%LOCALAPPDATA%\Microsoft\WindowsApps]] فولدر لوحده في PATH بتاع اليوزر، وفيه «App Execution Aliases»: ملفات حجمها صفر (reparse points) ويندوز بيحوّلها لبرنامج من Microsoft Store. شيل فولدر PowerShell 7 من PATH مبيلمسش الفولدر ده، فـ [[Get-Command]] و [[where.exe]] لسه بيلاقوا [[pwsh.exe]]. على جهاز التجربة PowerShell 7 متسطّب من الـ Store ([[Get-AppxPackage Microsoft.PowerShell]] موجود)، فالـ alias بيشغّل 7.7.1 حقيقي و [[$PSHOME]] جوه WindowsApps.

**مش دايمًا نفس البرنامج:** نفس الشكل موجود لـ [[python.exe]] من غير ما Python يكون متسطّب: الـ alias ساعتها بيفتح صفحة الـ Store بدل ما يشغّل حاجة (درس متغيرات البيئة). فالـ [[Source]] لوحده مش دليل؛ شغّل البرنامج واسأله عن نفسه ([[$PSHOME]] أو [[--version]]).

**إزاي تقفله:** Settings ← Apps ← Advanced app settings ← App execution aliases، وتقفل الـ alias اللي مش عايزه (من التوثيق؛ متجرّبش على جهاز التجربة عشان ده إعداد للجهاز).

**الغلطة الشائعة:** تشيل برنامج من PATH وتتأكد بـ [[Get-Command]] إنه «اختفى»، ويطلع لسه موجود فتفتكر التغيير متطبقش. بص على [[Source]]: لو جوه WindowsApps يبقى ده الـ alias مش النسخة اللي شلتها.` },
          ],
          deep: {
            why: "إيجاد مكان برنامج أو الـ alias اللي بيستخدمه. زي [[which]] أو [[type]] في bash.",
            how: R`[[Get-Command node]] بيقولك الاسم ده هيتنفّذ إزاي: برنامج exe ومساره، أو cmdlet والموديول بتاعه، أو alias والأمر اللي بيشاور عليه. مثلًا [[Get-Command ls]] بيقولك إنه alias لـ Get-ChildItem.

[[-All]] يوريك كل النسخ لو فيه أكتر من واحدة بنفس الاسم، والأولى في القايمة هي اللي بتكسب. ودي مفيدة لما تسطّب نسخة جديدة وتلاقي القديمة لسه هي اللي بتشتغل.

PowerShell بيدوّر على البرامج في الفولدرات اللي في PATH بالترتيب، و [[$env:PATH -split ";"]] بيعرضهم سطر سطر، فتعرف أنهي فولدر بيتقري الأول.`,
            when: "مش عارف ليه نسخة node أو python غير المتوقعة. تتأكد إن برنامج متسطب.",
            mistakes: "على ويندوز PATH بيفصل بـ ; مش : زي لينكس."
          },
          teach: R`## الفكرة

لما تكتب [[node]]، PowerShell بيدوّر على حاجة بالاسم ده بالترتيب: alias، وبعدين function، وبعدين cmdlet، وبعدين برنامج في الـ PATH. [[Get-Command]] بيقولك هو لقى إيه ومنين. اتجرب في PowerShell 7.6 على جهاز عليه Node 24.

---

## ١. [[Get-Command node]]

~~~text الناتج
CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Application     node.exe                                           24.19.0.0  C:\Program Files\nodejs\node.exe
~~~

| العمود | هنا | معناه |
|---|---|---|
| [[CommandType]] | [[Application]] | برنامج .exe حقيقي، مش أمر PowerShell |
| [[Name]] | [[node.exe]] | الاسم الكامل بالامتداد |
| [[Version]] | [[24.19.0.0]] | النسخة المكتوبة جوه الملف |
| [[Source]] | المسار | **ده اللي هيشتغل** لما تكتب node |

---

## ٢. [[(Get-Command node).Source]]

~~~text الناتج
C:\Program Files\nodejs\node.exe
~~~

الأقواس نفّذت الأمر، و [[.Source]] خدت المسار بس كنص. مفيد في سكربت: [[$nodePath = (Get-Command node).Source]].

---

## ٣. [[where.exe node]]

~~~text الناتج
C:\Program Files\nodejs\node.exe
~~~

[[where.exe]] برنامج من CMD بيدوّر في الـ PATH ويطبع **كل** اللي لقاه. ليه [[.exe]]؟

~~~powershell
Get-Command where
~~~

~~~text الناتج
CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Alias           where -> Where-Object
~~~

[[where]] جوه PowerShell alias لـ Where-Object (الفلترة). فـ [[where node]] مش بيدوّر على حاجة. الـ [[.exe]] بيجبر PowerShell ياخد البرنامج نفسه.

---

## مثال بنسختين: npm

~~~text Get-Command npm
CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
ExternalScript  npm.ps1                                                       C:\Program Files\nodejs\npm.ps1
~~~

~~~text where.exe npm
C:\Program Files\nodejs\npm
C:\Program Files\nodejs\npm.cmd
~~~

Node بيحط npm بكذا شكل: [[npm.ps1]] لـ PowerShell، و [[npm.cmd]] لـ CMD، و [[npm]] من غير امتداد لـ Git Bash. PowerShell بيختار [[.ps1]] (نوعه [[ExternalScript]]: سكربت PowerShell من بره)، و [[where.exe]] بيطبع اللي يعرفه هو.

و [[Get-Command node -All]] بيعرض كل النسخ لو فيه أكتر من واحدة في الـ PATH. هنا طلع سطر واحد، يعني نسخة واحدة.

---

## الخلاصة

| عايز | PowerShell | bash |
|---|---|---|
| ده إيه وجاي منين | [[Get-Command node]] | [[type node]] |
| المسار بس | [[(Get-Command node).Source]] | [[which node]] |
| كل النسخ | [[Get-Command node -All]] أو [[where.exe node]] | [[which -a node]] |

وأي alias كمان: [[Get-Command ls]] طبع [[ls -> Get-ChildItem]].`,
          lines: [
            R`لما تكتب [[node]] في الترمنال، [[Get-Command node]] بيقولك PowerShell هيشغّل إيه بالظبط: نوعه في [[CommandType]] (هنا Application، يعني برنامج exe)، ونسخته، ومساره في [[Source]]. ولو مش متسطب أو مش على الـ PATH بيطلع error «is not recognized»، ودي أسرع طريقة تعرف ده.`,
            R`الأقواس بتنفّذ الأمر وتجيب الـ object، والنقطة بتقرا منه خاصية [[Source]] بس: المسار الكامل كنص زي [[C:\Program Files\nodejs\node.exe]]. ولأنه نص عادي تقدر تحطه في متغير أو تستخدمه مع [[&]] أو [[Split-Path]] في سكربت.`,
            R`[[where.exe]] هو أمر where بتاع CMD، وبيطبع **كل** نسخ البرنامج اللي على الـ PATH بالترتيب، مش أول واحدة بس. لازم تكتب [[.exe]] لأن [[where]] لوحدها في PowerShell alias لـ Where-Object، فهتفتكرها فلتر ومش هتطبع حاجة مفيدة.`,
          ],
          sol: R`[[Get-Command node]] بيطبع سطر فيه [[Application]] و [[node.exe]] والمسار زي [[C:\Program Files\nodejs\node.exe]]، و [[(Get-Command node).Source]] بيطبع المسار بس. [[Get-Command npm]] غالبًا هيطلع [[npm.ps1]] من نوع ExternalScript، لأن Node على ويندوز بيحط npm.ps1 و npm.cmd، و [[where.exe npm]] هيطبعلك الاتنين (مع [[npm]] من غير امتداد).

عشان تشوف كل النسخ: [[Get-Command node -All]] أو [[where.exe node]]. لما جربت على لينكس [[Get-Command npm -All]] طلع مسارين، وده بالظبط اللي الدرس بيحذر منه: اللي أول واحد في الـ PATH هو اللي بيشتغل. ولو كتبت [[where node]] من غير [[.exe]] مش هيطبع حاجة لأن where هنا Where-Object.`
        }
      ]
    }
]);
