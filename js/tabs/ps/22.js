// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "أوامر ورا بعض",
      l: 2,
      time: R`حوالي ساعة`,
      goal: [
        R`توصّل كذا أمر في سطر واحد وتتحكّم في اللي يحصل لو واحد فيهم فشل.`,
        R`تعرف إمتى الأمر «نجح» فعلًا، وإمتى [[$?]] بيكدب عليك.`,
        R`تحط ناتج أمر جوه أمر تاني بـ [[$( )]].`,
        R`تتجنب فخ [[&&]] جوه [[if]] اللي بيدّي نتيجة غلط من غير أي تنبيه.`,
      ],
      use: {
        prog: R`كل سطر في ملف CI هو سلسلة أوامر: [[npm ci && npm test && npm run build]]. لو مش فاهم إمتى السلسلة بتقف، هتكتب pipeline بيكمّل بعد الفشل ويطلّع لك deploy من كود مكسور.`,
        net: R`على سيرفر بعيد كل اتصال غالي، فبتبعت سلسلة واحدة: اعمل backup، وبعدها بس غيّر الإعداد، وبعدها بس اعمل reload. الـ [[&&]] هي اللي بتضمن الترتيب ده.`,
        cs: R`كود الخروج هو الطريقة الرسمية اللي العمليات بتتكلم بيها مع بعض: صفر يعني نجاح، وأي رقم تاني يعني نوع الفشل. ده عقد موجود في كل نظام تشغيل.`,
      },
      lab: R`New-Item -ItemType Directory "$HOME\lab\ps-chain" -Force
Set-Location "$HOME\lab\ps-chain"`,
      projects: [
        { lvl: 'صغير', t: R`اسم ملف من الناتج`, what: R`سطر واحد بيعمل فولدر اسمه فيه اسم الجهاز والتاريخ، كله من [[$( )]] جوه نص واحد، وبينسخ فيه ملفات الإعدادات. من درس ٣.`, done: R`الفولدر اسمه زي [[backup_PC-NAME_2026-10-29]] (اسم الجهاز ظاهر، مش [[backup_]] على طول التاريخ)، والملفات اتنسخت جواه، والنسخ مبيحصلش لو عمل الفولدر فشل ([[&&]]).`, sol: R`**هتشوف إيه:** فولدر اسمه [[backup_<اسم الجهاز>_<التاريخ>]] وجواه ملفات الإعدادات. ولو الفولدر موجود من النهارده، النسخ مبيحصلش.

~~~powershell backup-config.ps1 (PowerShell 7)
($d = "backup_$($env:COMPUTERNAME)_$(Get-Date -Format yyyy-MM-dd)") && New-Item -ItemType Directory $d | Out-Null && Copy-Item config\*.json $d && "اتنسخ في $d"
Get-ChildItem $d -Name
'--- تاني مرة (الفولدر موجود):'
New-Item -ItemType Directory $d && Copy-Item config\*.json $d && 'مش هتتطبع'
~~~

~~~text الناتج (PowerShell 7.7، فولدر config فيه app.json و server.json)
backup_LAB-PC_2026-12-23
اتنسخ في backup_LAB-PC_2026-12-23
app.json
server.json
--- تاني مرة (الفولدر موجود):
New-Item: An item with the specified name C:\Users\student\lab\backup_LAB-PC_2026-12-23 already exists.
~~~

**كل حتة بتعمل إيه:**
- [[($d = ...)]]: الإسناد جوه قوسين بيحفظ في [[$d]] **وكمان** بيطبع القيمة، فالسطر الأول في الناتج هو الاسم نفسه. ومن غير القوسين الإسناد مبيتحطش في سلسلة.
- [[$($env:COMPUTERNAME)]]: عشان [[_]] اللي بعده ميتقراش جزء من اسم المتغير (التمرين التاني في درس [[( )]]).
- [[New-Item ... | Out-Null]]: الـ pipeline كله بيفشل لو [[New-Item]] فشل، فـ [[&&]] اللي بعده بيقف.
- تاني مرة: [[New-Item]] فشل، فلا نسخ ولا رسالة نجاح.

**نفس الفكرة في 5.1** (مفيش [[&&]]، فبـ [[$?]]):

~~~powershell backup-config.ps1 (5.1 و 7)
$d = "backup_$($env:COMPUTERNAME)_$(Get-Date -Format yyyy-MM-dd)"
New-Item -ItemType Directory $d -ErrorAction SilentlyContinue | Out-Null
if ($?) { Copy-Item config\*.json $d; "اتنسخ في $d" } else { "الفولدر $d موجود، مش هنسخ فوقه" }
~~~

~~~text الناتج (مرتين ورا بعض، 7.7 و 5.1)
اتنسخ في backup_LAB-PC_2026-12-23
الفولدر backup_LAB-PC_2026-12-23 موجود، مش هنسخ فوقه
~~~

**الغلطة الشائعة:** [[New-Item -Force]] عشان «ميقعش»: كده تاني مرة هينسخ فوق باك أب الصبح من غير ما يقولك.` },
        { lvl: 'صغير', t: R`سطر قبل الـ push`, what: R`في مشروع Node عندك، اعمل دالة [[ship]] في الجلسة بتشغّل [[npm run lint && npm test && git push]]، ولو أي خطوة وقعت تطبع بالأحمر «اتوقف قبل الـ push» بـ [[||]]. من درس ١.`, done: R`لو كتبت تست بيقع عن قصد الـ push مبيحصلش ([[git status]] لسه بيقول [[ahead]]) والرسالة الحمرا طلعت. ولو كله نجح الـ push بيحصل ومفيش رسالة حمرا.`, sol: R`**هتشوف إيه:** [[ship]] بيشغّل lint وبعدين الـ tests وبعدين الـ push، ولو أي خطوة وقعت بيطبع بالأحمر «اتوقف قبل الـ push» والـ push محصلش.

**المعمل:** مشروع Node صغير فيه [[sum.js]] وتست، وريموت محلي ([[remote.git]]) بدل GitHub، وإعدادات git معزولة في ملف جوه الفولدر عشان متلمسش إعداداتك الحقيقية:

~~~powershell
$env:GIT_CONFIG_GLOBAL = "$PWD\lab.gitconfig"; $env:GIT_CONFIG_NOSYSTEM = '1'
git config --global user.name student; git config --global user.email student@example.test; git config --global init.defaultBranch main
git init -q --bare remote.git
git init -q app; Set-Location app
git remote add origin ..\remote.git
'{ "name": "app", "version": "1.0.0", "scripts": { "lint": "node lint.js", "test": "node test.js" } }' | Set-Content package.json
"console.log('lint ok')" | Set-Content lint.js
"const ok = require('./sum')(2, 3) === 5; console.log(ok ? 'test ok' : 'test FAILED'); process.exit(ok ? 0 : 1)" | Set-Content test.js
"module.exports = (a, b) => a + b" | Set-Content sum.js
git add .; git commit -qm 'first'; git push -q -u origin main 2>&1 | Out-Null
~~~

~~~powershell ship (PowerShell 7)
function ship {
    npm run lint --silent && npm test --silent && git push -q ||
        Write-Host 'اتوقف قبل الـ push' -ForegroundColor Red
}
~~~

~~~powershell
'--- تست بيقع عن قصد:'
"module.exports = (a, b) => a - b" | Set-Content sum.js
git commit -qam 'broken sum'
ship
git status -sb | Select-Object -First 1
'--- بعد التصليح:'
"module.exports = (a, b) => a + b" | Set-Content sum.js
git commit -qam 'fix sum'
ship
git status -sb | Select-Object -First 1
~~~

~~~text الناتج (PowerShell 7.7، Node 24 و npm 11)
--- تست بيقع عن قصد:
lint ok
test FAILED
اتوقف قبل الـ push
## main...origin/main [ahead 1]
--- بعد التصليح:
lint ok
test ok
## main...origin/main
~~~

**كل حتة بتعمل إيه:**
- [[npm test]] بيخرج بالكود اللي [[process.exit]] رجّعه ([[1]] لما التست وقع)، فـ [[&&]] وقف قبل [[git push]]، و [[||]] شغّل الرسالة. و [[git status -sb]] قال [[ahead 1]]: الـ commit لسه عندك بس.
- بعد التصليح كله نجح، والـ push حصل ([[git status]] من غير ahead)، ومفيش رسالة حمرا.
- [[||]] في آخر السطر بعده سطر جديد: PowerShell 7 بيكمّل السلسلة في السطر اللي بعده لو السطر خلص بعامل.
- [[--silent]] بيخفي سطور npm الزيادة، و [[-q]] بيخفي progress بتاع git.

**في 5.1:** [[&&]] مش موجود، فنفس الفكرة بلفة على الخطوات و [[$LASTEXITCODE]]:

~~~powershell ship (5.1 و 7)
function ship {
    foreach ($step in { npm run lint --silent }, { npm test --silent }, { git push -q }) {
        & $step
        if ($LASTEXITCODE -ne 0) { Write-Host 'اتوقف قبل الـ push' -ForegroundColor Red; return }
    }
}
~~~

ودي اتشغّلت على نفس التست البايظ في 7.7 و 5.1: [[test FAILED]] ثم [[اتوقف قبل الـ push]] ثم [[ahead 1]].

**الغلطة الشائعة:** تكتب [[npm test; git push]] بـ [[;]]: الـ push بيحصل حتى لو التست وقع.` },
        { lvl: 'متوسط', t: R`شغّال ولا لأ؟`, what: R`سكربت بيفحص تلات حاجات ورا بعض (الملف موجود؟ الخدمة شغالة؟ البورت بيرد؟)، يقف عند أول فشل، ويرجّع كود خروج مختلف لكل حالة عشان اللي مناديه يعرف فشل فين. من دروس ١ و ٢.`, done: R`كسّر كل حاجة لوحدها (اسم ملف غلط، خدمة مش موجودة، بورت مقفول): [[.\check.ps1; $LASTEXITCODE]] بيطبع ١ و ٢ و ٣ بالترتيب، و ٠ لما كله سليم. و [[.\check.ps1 && 'all good']] مبيطبعش [[all good]] غير في الحالة السليمة.`, sol: R`**هتشوف إيه:** [[check.ps1]] بيفحص ٣ حاجات بالترتيب ويقف عند أول فشل، وكود الخروج بيقول فشل فين: ١ الملف، ٢ الخدمة، ٣ البورت، ٠ كله سليم.

~~~powershell check.ps1
param(
    [string]$File = '.\app.config',
    [string]$Service = 'Winmgmt',
    [int]$Port = 45930
)
if (-not (Test-Path $File)) { Write-Host "FAIL: الملف $File مش موجود"; exit 1 }
$svc = Get-Service -Name $Service -ErrorAction SilentlyContinue
if (-not $svc -or $svc.Status -ne 'Running') { Write-Host "FAIL: الخدمة $Service مش شغالة"; exit 2 }
$tcp = New-Object System.Net.Sockets.TcpClient
try {
    $ok = $tcp.ConnectAsync('127.0.0.1', $Port).Wait(500)
} catch { $ok = $false } finally { $tcp.Dispose() }
if (-not $ok) { Write-Host "FAIL: البورت $Port مبيردش"; exit 3 }
Write-Host 'OK: الملف والخدمة والبورت'
exit 0
~~~

**التجربة:** بورت تجربة فاتحه بنفسي بـ [[TcpListener]] على 127.0.0.1، وكسرت كل حاجة لوحدها:

~~~powershell
'x' | Set-Content app.config
$sh = (Get-Process -Id $PID).Path
$l = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, 45930); $l.Start()
& $sh -NoProfile -File .\check.ps1 -File .\nope.config; "exit=$LASTEXITCODE"
& $sh -NoProfile -File .\check.ps1 -Service NoSuchSvc; "exit=$LASTEXITCODE"
& $sh -NoProfile -File .\check.ps1 -Port 45931; "exit=$LASTEXITCODE"
& $sh -NoProfile -File .\check.ps1; "exit=$LASTEXITCODE"
& $sh -NoProfile -File .\check.ps1 -Port 45931 && 'all good'
& $sh -NoProfile -File .\check.ps1 && 'all good'
$l.Stop()
~~~

~~~text الناتج (PowerShell 7.7؛ 5.1 نفس أول ٨ سطور، والسطرين بتوع && بيترفضوا هناك)
FAIL: الملف .\nope.config مش موجود
exit=1
FAIL: الخدمة NoSuchSvc مش شغالة
exit=2
FAIL: البورت 45931 مبيردش
exit=3
OK: الملف والخدمة والبورت
exit=0
FAIL: البورت 45931 مبيردش
OK: الملف والخدمة والبورت
all good
~~~

**كل حتة بتعمل إيه:**
- كل فحص بيعمل [[exit]] برقمه على طول، فاللي بعده مبيتشغّلش (الوقوف عند أول فشل). و [[$LASTEXITCODE]] عند اللي نادى السكربت بيقرا الرقم ده.
- [[Winmgmt]] خدمة ويندوز شغالة دايمًا (WMI)، فمناسبة كافتراضي للتجربة. و [[-ErrorAction SilentlyContinue]] عشان الخدمة المش موجودة تبقى «مش شغالة» مش error أحمر.
- [[ConnectAsync(...).Wait(500)]]: بيستنى نص ثانية بس. [[Test-NetConnection]] على بورت مقفول ممكن ياخد ثواني (درس الشبكة)، وده سكربت فحص بيتشغّل كتير.
- [[&&]] بعد السكربت بيقرا كود الخروج، فـ [[all good]] طلعت في الحالة السليمة بس.

**الغلطة الشائعة:** تخرج بـ [[exit 1]] لكل الحالات: اللي بينادي السكربت (CI أو مهمة مجدولة) يعرف إنه وقع بس مش يعرف فين.` },
        { lvl: 'متوسط', t: R`تعديل config من غير ما تبوّظه`, what: R`سكربت بيعمل نسخة [[.bak]] من ملف JSON، ويكتب النسخة الجديدة، ويتأكد إنها JSON سليم بـ [[ConvertFrom-Json]]، ولو مش سليمة يرجّع الـ [[.bak]]. كل خطوة مربوطة باللي قبلها بشرط (من درس ١)، والكود الطالع بيعتمد على [[$?]] و [[$LASTEXITCODE]] (درس ٢).`, done: R`لو النسخة الجديدة بايظة (شيل قوس) الملف بيرجع زي الأول بالظبط ([[Get-FileHash]] قبل وبعد زي بعض) والكود غير صفر. ولو سليمة بتتطبّق ويفضل جنبها [[.bak]] بالقديمة.`, sol: R`**هتشوف إيه:** [[safe-edit.ps1]] بياخد ملف الإعدادات وملف فيه النسخة الجديدة: يعمل [[.bak]]، يحط الجديد، يتأكد إنه JSON سليم، ولو مش سليم يرجّع القديم ويخرج بـ [[4]].

~~~powershell safe-edit.ps1
param([Parameter(Mandatory)][string]$Path, [Parameter(Mandatory)][string]$NewFile)
Copy-Item $Path "$Path.bak" -ErrorAction Stop
Copy-Item $NewFile $Path -Force
$text = Get-Content $Path -Raw
# Test-Json (7 بس) صارم؛ ConvertFrom-Json بيعدّي مفاتيح من غير علامات تنصيص
$valid = if (Get-Command Test-Json -ErrorAction SilentlyContinue) { $text | Test-Json -ErrorAction SilentlyContinue }
         else { try { $null = $text | ConvertFrom-Json -ErrorAction Stop; $true } catch { $false } }
if ($valid) { Write-Host "اتطبّق، والقديم في $Path.bak"; exit 0 }
Copy-Item "$Path.bak" $Path -Force
Write-Host 'JSON بايظ، رجّعت النسخة القديمة'
exit 4
~~~

~~~powershell
'{ "port": 8080, "debug": false }' | Set-Content settings.json
'{ "port": 9090, "debug": true' | Set-Content broken.json
'{ port: 9090, debug: true }' | Set-Content loose.json
'{ "port": 9090, "debug": true }' | Set-Content good.json
$sh = (Get-Process -Id $PID).Path
$before = (Get-FileHash settings.json).Hash
& $sh -NoProfile -File .\safe-edit.ps1 settings.json broken.json
"exit=$LASTEXITCODE  same as before: " + ($before -eq (Get-FileHash settings.json).Hash)
& $sh -NoProfile -File .\safe-edit.ps1 settings.json loose.json
"exit=$LASTEXITCODE  same as before: " + ($before -eq (Get-FileHash settings.json).Hash)
Copy-Item settings.json.bak settings.json -Force
& $sh -NoProfile -File .\safe-edit.ps1 settings.json good.json
"exit=$LASTEXITCODE"
Get-Content settings.json
Get-Content settings.json.bak
~~~

~~~text الناتج (PowerShell 7.7)
JSON بايظ، رجّعت النسخة القديمة
exit=4  same as before: True
JSON بايظ، رجّعت النسخة القديمة
exit=4  same as before: True
اتطبّق، والقديم في settings.json.bak
exit=0
{ "port": 9090, "debug": true }
{ "port": 8080, "debug": false }
~~~

~~~text الناتج (PowerShell 5.1: الفرق في loose.json بس)
JSON بايظ، رجّعت النسخة القديمة
exit=4  same as before: True
اتطبّق، والقديم في settings.json.bak
exit=0  same as before: False
...
~~~

**كل حتة بتعمل إيه:**
- [[Copy-Item ... -ErrorAction Stop]] الأول: لو الباك أب نفسه فشل، السكربت يقف قبل ما يلمس الأصل.
- [[Get-FileHash]] قبل وبعد: [[same as before: True]] معناها الملف رجع بايت ببايت زي ما كان، مش «شكله زي ما كان».
- الكود الطالع [[4]] للفشل و [[0]] للنجاح، فتقدر تكتب [[.\safe-edit.ps1 ... && Restart-Service ...]] في 7.

**مشكلتين اتكشفوا وأنا ببنيه:**

١. **أول نسخة كانت بتاخد المحتوى الجديد كـ argument** مش كملف. في 7 اشتغلت، وفي 5.1 علامات التنصيص اختفت من الـ JSON في الطريق:

~~~powershell
'param($j) "وصل: $j"' | Set-Content show.ps1 -Encoding utf8
& $sh -NoProfile -File .\show.ps1 '{ "port": 9090 }'
~~~

~~~text الناتج
7.7:  وصل: { "port": 9090 }
5.1:  وصل: { port: 9090 }
~~~

5.1 بيبني سطر الأوامر للبرنامج الخارجي بالطريقة القديمة (Legacy)، و [["]] اللي جوه النص بتضيع. عشان كده السكربت بياخد **مسار ملف**.

٢. **[[ConvertFrom-Json]] متساهل:** [[{ port: 9090 }]] (مفاتيح من غير تنصيص، ده مش JSON صح) عدّى من [[ConvertFrom-Json]] في 7 و 5.1 الاتنين، وفي 7 كمان بيعدّي الفاصلة الزيادة في الآخر. فـ 7 بيستخدم [[Test-Json]] الصارم (رفض [[loose.json]] ورجّع القديم)، و 5.1 معندوش [[Test-Json]] فقبله. لو ملف الإعدادات هيتقري ببرنامج تاني (Node مثلًا)، الفحص في 5.1 مش كفاية.

**الغلطة الشائعة:** تكتب النسخة الجديدة فوق الأصل الأول وبعدين تعمل الباك أب: الباك أب بقى فيه البايظ.` },
        { lvl: 'كبير', t: R`مشغّل خطوات بلوج`, what: R`سكربت [[run-steps.ps1]] بياخد قايمة خطوات (كل خطوة اسم و script block، في ملف [[steps.ps1]] لوحده)، ويشغّلهم بالترتيب. بعد كل خطوة بيقرا [[$?]] و [[$LASTEXITCODE]] (وبيتعامل مع فخ stderr بتاع 5.1)، ويكتب سطر في لوج بالوقت والمدة والنتيجة، ويقف عند أول فشل إلا لو [[-ContinueOnError]]، وفي الآخر جدول ملخص. وكود الخروج رقم أول خطوة فشلت. بيجمع دروس الوحدة كلها مع [[try / catch]] و [[Measure-Command]].`, done: R`٤ خطوات والتالتة بتقع: الرابعة مبتتشغّلش، والجدول فيه OK و OK و FAIL و SKIPPED، و [[$LASTEXITCODE]] بـ ٣. ومع [[-ContinueOnError]] الرابعة بتتشغّل. بيشتغل في 7 و 5.1 بنفس النتيجة، واللوج فيه سطر لكل خطوة اتشغّلت في كل تشغيلة.`, ext: R`زوّد [[-WhatIf]] بيطبع الخطوات من غير ما يشغّلها، وخطوة «تنضيف» بتتشغّل دايمًا في الآخر حتى لو حاجة وقعت (زي [[finally]])، واستخدمه كـ mini CI لمشروعك قبل كل push.`, sol: R`**هتشوف إيه:** جدول ملخص فيه كل خطوة ونتيجتها ([[OK]] و [[FAIL]] و [[SKIPPED]])، ولوج بسطر لكل خطوة اتشغّلت، وكود خروج = رقم أول خطوة فشلت. ومع [[-ContinueOnError]] الخطوات اللي بعد الفشل بتتشغّل برضه.

**شجرة الملفات:**

~~~text
run-steps\
├── run-steps.ps1   المشغّل: يحمّل الخطوات، يشغّل، يحكم، يكتب لوج، يطلّع جدول وكود
├── steps.ps1       الخطوات نفسها (اسم + script block)، تتغيّر من غير ما تلمس المشغّل
└── steps.log       بيتعمل لوحده
~~~

**ترتيب البناء:** (١) [[steps.ps1]] بيرجّع لستة، (٢) لفّة بتشغّل وتطبع، (٣) الحكم على النجاح، (٤) الوقوف و SKIPPED، (٥) اللوج و [[Measure-Command]]، (٦) الجدول وكود الخروج، (٧) [[-ContinueOnError]].

~~~powershell steps.ps1
# steps.ps1 — كل خطوة: اسم + script block. الملف ده بيرجّع لستة
@(
    @{ Name = 'prepare';   Run = { New-Item -ItemType Directory out -Force | Out-Null; 'v1' | Set-Content out\version.txt } }
    @{ Name = 'warn-only'; Run = { cmd /c "echo just a warning 1>&2 & exit 0" } }
    @{ Name = 'build';     Run = { cmd /c "echo compiling... & exit 7" } }
    @{ Name = 'package';   Run = { Compress-Archive -Path out\* -DestinationPath out.zip -Force } }
)
~~~

~~~powershell run-steps.ps1
# run-steps.ps1 — بيشغّل خطوات steps.ps1 بالترتيب، ويكتب لوج، ويطلع بكود أول خطوة فشلت
param(
    [string]$Steps = '.\steps.ps1',
    [string]$Log = '.\steps.log',
    [switch]$ContinueOnError
)
$list = @(& $Steps)
$results = @()
$firstFail = 0
for ($i = 0; $i -lt $list.Count; $i++) {
    $s = $list[$i]; $n = $i + 1
    if ($firstFail -and -not $ContinueOnError) {
        $results += [pscustomobject]@{ Step = $n; Name = $s.Name; Result = 'SKIPPED'; Ms = 0; Note = '' }
        continue
    }
    $global:LASTEXITCODE = 0
    $script:out = @(); $script:err = $null
    $t = Measure-Command {
        try { $script:out = @(& $s.Run 2>&1) } catch { $script:err = $_ }
    }
    # stderr بتاع البرامج الخارجية بييجي ErrorRecord في 2>&1 (وفي 5.1 بيخلي $? = False): مش فشل لوحده
    $native = { $_ -is [System.Management.Automation.ErrorRecord] -and $_.FullyQualifiedErrorId -like 'NativeCommandError*' }
    $real = @($script:out | Where-Object { $_ -is [System.Management.Automation.ErrorRecord] } | Where-Object { -not (& $native) })
    $code = $global:LASTEXITCODE
    $note = ''
    if ($script:err) { $ok = $false; $note = $script:err.Exception.Message }
    elseif ($real.Count) { $ok = $false; $note = $real[0].Exception.Message }
    elseif ($code -ne 0) { $ok = $false; $note = "exit code $code" }
    else { $ok = $true; $w = @($script:out | Where-Object $native); if ($w) { $note = "stderr: $($w[0])" } }
    $res = if ($ok) { 'OK' } else { 'FAIL' }
    if (-not $ok -and -not $firstFail) { $firstFail = $n }
    $ms = [int]$t.TotalMilliseconds
    '{0:yyyy-MM-dd HH:mm:ss}  {1}  {2,-10} {3,-4} {4,6} ms  {5}' -f (Get-Date), $n, $s.Name, $res, $ms, $note | Add-Content $Log -Encoding utf8
    $results += [pscustomobject]@{ Step = $n; Name = $s.Name; Result = $res; Ms = $ms; Note = $note }
}
$results | Format-Table Step, Name, Result, Note -AutoSize | Out-Host
exit $firstFail
~~~

~~~powershell
$sh = (Get-Process -Id $PID).Path
& $sh -NoProfile -File .\run-steps.ps1
"exit=$LASTEXITCODE  out.zip موجود: $(Test-Path out.zip)"
& $sh -NoProfile -File .\run-steps.ps1 -ContinueOnError
"exit=$LASTEXITCODE  out.zip موجود: $(Test-Path out.zip)"
"log lines: " + @(Get-Content .\steps.log).Count
(Get-Content .\steps.log) -replace '^\S+ \S+', 'TIME' -replace '\s+\d+ ms', ' N ms'
~~~

~~~text الناتج (7.7 و 5.1 نفس النتيجة)
Step Name      Result  Note
---- ----      ------  ----
   1 prepare   OK
   2 warn-only OK      stderr: just a warning
   3 build     FAIL    exit code 7
   4 package   SKIPPED

exit=3  out.zip موجود: False

Step Name      Result Note
---- ----      ------ ----
   1 prepare   OK
   2 warn-only OK     stderr: just a warning
   3 build     FAIL   exit code 7
   4 package   OK

exit=3  out.zip موجود: True
log lines: 7
TIME  1  prepare    OK N ms
TIME  2  warn-only  OK N ms  stderr: just a warning
TIME  3  build      FAIL N ms  exit code 7
TIME  1  prepare    OK N ms
TIME  2  warn-only  OK N ms  stderr: just a warning
TIME  3  build      FAIL N ms  exit code 7
TIME  4  package    OK N ms
~~~

(الوقت والمدة في اللوج اتبدّلوا بـ TIME و N عشان بيتغيّروا كل تشغيلة.)

**الحكم على النجاح، وده أهم حتة:** الخطوة بتفشل لو: رمت exception (اتمسك بـ catch)، أو طلّعت ErrorRecord حقيقي (cmdlet فشل)، أو برنامج خارجي خرج بكود غير صفر. ومش بنسأل [[$?]] خالص، لأن خطوة [[warn-only]] بتكتب على stderr وتخرج بصفر: في 5.1 ده بيخلي [[$?]] = False ويطلع [[NativeCommandError]]، فكان المشغّل هيقول FAIL على خطوة سليمة. بنتعرّف على سطور stderr بالـ [[FullyQualifiedErrorId]] اللي بيبدأ بـ [[NativeCommandError]] (في 7 اسمها [[NativeCommandErrorMessage]] وفي 5.1 [[NativeCommandError]]، و [[-like 'NativeCommandError*']] بيمسك الاتنين)، ونكتبها ملاحظة بس.

**تفاصيل تانية:**
- [[$global:LASTEXITCODE = 0]] قبل كل خطوة: عشان خطوة cmdlets بس متتحاسبش بكود برنامج قديم (تمرين [[$?]] التاني).
- [[$script:out]] و [[$script:err]]: [[Measure-Command]] بيشغّل الـ scriptblock في scope جديد، فالمتغير العادي اللي بيتكتب جواه بيختفي بعده.
- [[@(& $Steps)]]: تشغيل ملف الخطوات بيرجّع اللستة، و [[@( )]] عشان لو خطوة واحدة.
- [[exit $firstFail]]: صفر لو مفيش فشل، وإلا رقم أول خطوة فشلت (٣ هنا) حتى مع [[-ContinueOnError]].

**الغلطة الشائعة:** تحط [[$ErrorActionPreference = 'Stop']] في المشغّل عشان «أي error يوقف»: في 5.1 سطر stderr بتاع [[warn-only]] هيتحوّل لـ exception والخطوة السليمة هتفشل.` },
        { lvl: 'فكرة', t: R`سلسلة صباحك`, what: R`اكتب السلسلة اللي بتعملها كل يوم أول ما تقعد على الجهاز (تسحب آخر كود، تشغّل الـ stack، تفتح المحرر، تشوف الإيميل أو التذاكر...) كسطر واحد أو سكربت قصير، وانت اللي تقرر إيه اللي لازم يوقف السلسلة لو فشل وإيه اللي يكمّل عادي.`, done: R`أمر واحد بيعمل روتينك كله، والخطوة اللي بتفشل (جرّب تقطع النت) بتوقف اللي محتاجها بس، وبتطبع رسالة واضحة، والكود الطالع غير صفر.`, ext: R`حطها دالة في [[$PROFILE]] بـ parameters ([[-Project]] مثلًا)، وزوّد لوج بالوقت اللي كل خطوة بتاخده عشان تعرف إيه اللي بيعطّلك الصبح.`, sol: R`**نسخة نموذجية:** [[morning.ps1]]، والقاعدة اللي قررتها: **الكود لازم يتسحب قبل ما الـ stack يقوم** (مش هشغّل نسخة قديمة وأفتكرها الجديدة)، والباقي (المحرر والتذاكر) يكمّل حتى لو حاجة وقعت. ولو أي حاجة فشلت، الكود الطالع ١.

~~~powershell morning.ps1
# morning.ps1 — روتين الصبح. القاعدة: الكود لازم يتسحب قبل ما الـ stack يقوم، والباقي يكمّل حتى لو حاجة وقعت
param([string]$Repo = '.\work')
$failed = @()
function Step($name, [scriptblock]$run) {
    $global:LASTEXITCODE = 0
    try { & $run 2>&1 | ForEach-Object { "    $_" } | Out-Host; $ok = ($LASTEXITCODE -eq 0) } catch { Write-Host "    $($_.Exception.Message)"; $ok = $false }
    if ($ok) { Write-Host "[OK]   $name" -ForegroundColor Green } else { Write-Host "[FAIL] $name" -ForegroundColor Red; $script:failed += $name }
    $ok
}
$pulled = Step 'git pull' { git -C $Repo pull -q --ff-only }
if ($pulled) { Step 'docker compose up -d' { docker compose up -d } | Out-Null }
else { Write-Host '[SKIP] docker compose up -d  (الكود ماتسحبش، مش هقوّم stack قديم)' -ForegroundColor Yellow; $failed += 'stack skipped' }
Step 'افتح المحرر' { code $Repo } | Out-Null
Step 'افتح التذاكر' { Start-Process 'https://tickets.example.test/my' } | Out-Null
if ($failed) { Write-Host "خلص بمشاكل: $($failed -join ', ')"; exit 1 }
Write-Host 'صباح الفل، كله جاهز'
~~~

**التجربة:** ريپو [[work]] متربوط بريموت محلي، وبدائل لـ docker و VS Code والمتصفح (مقوّمتش docker بجد ولا فتحت برامج). «قطع النت» = الريموت اتشال:

~~~powershell
function global:docker { "(stand-in) docker $args"; $global:LASTEXITCODE = 0 }
function global:code { "(stand-in) code $args" }
function global:Start-Process { param($FilePath) "(stand-in) open $FilePath" }
& .\morning.ps1; "exit=$LASTEXITCODE"
Rename-Item remote.git remote-gone.git
& .\morning.ps1; "exit=$LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
[OK]   git pull
    (stand-in) docker compose up -d
[OK]   docker compose up -d
    (stand-in) code .\work
[OK]   افتح المحرر
    (stand-in) open https://tickets.example.test/my
[OK]   افتح التذاكر
صباح الفل، كله جاهز
exit=0
    fatal: 'C:/Users/student/lab/remote.git' does not appear to be a git repository
    fatal: Could not read from remote repository.

    Please make sure you have the correct access rights
    and the repository exists.
[FAIL] git pull
[SKIP] docker compose up -d  (الكود ماتسحبش، مش هقوّم stack قديم)
    (stand-in) code .\work
[OK]   افتح المحرر
    (stand-in) open https://tickets.example.test/my
[OK]   افتح التذاكر
خلص بمشاكل: git pull, stack skipped
exit=1
~~~

**في 5.1:** نفس النتيجة، وسطر stderr الفاضي بتاع git بيطلع [[System.Management.Automation.RemoteException]] بدل سطر فاضي.

**ليه التصميم ده:**
- كل خطوة بتمر على [[Step]] واحدة: بتطبع الناتج متزحزح، وتحكم بالـ exit code مش بـ [[$?]] (عشان stderr في 5.1)، وتسجّل الفشل.
- الاعتماد صريح: [[docker]] جوه [[if ($pulled)]]، والباقي ملوش شرط. لو عايز تغيّر القاعدة، بتغيّر سطر واحد.
- [[| Out-Host]] جوه [[Step]]: من غيره، سطور الناتج كانت هتطلع جزء من القيمة اللي الدالة بترجّعها، و [[$pulled]] كان هيبقى array فيها نص (يعني True) حتى لو الـ pull فشل. ده حصل فعلًا في أول نسخة.
- [[& .\morning.ps1]] مش [[. .\morning.ps1]]: الـ [[exit]] جوه سكربت متنادي بـ [[&]] بيخرج من السكربت بس، أما بالـ dot-source بيقفل الجلسة كلها.

**الغلطة الشائعة:** سطر واحد [[git pull && docker compose up -d && code .]]: لو الـ pull وقع، المحرر كمان مش هيفتح، مع إنه ملوش دعوة.` },
      ],
      n: R`تشغّل أمرين مع بعض، وتخلي التاني يشتغل بس لو الأول نجح، وتحشر ناتج أمر جوه أمر تاني. دي الحتة اللي بتحوّل أوامر متفرقة لشغل حقيقي`,
      items: [
        {
          cmd: "; و && و ||",
          pre: ["ps/$LASTEXITCODE", "ps/-ErrorAction و $Error"],
          ref: [
            { t: "Microsoft Learn: about_Pipeline_Chain_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipeline_chain_operators" },
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: about_Parsing", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parsing" },
          ],
          title: "أمرين ورا بعض، وبشرط",
          learn: R`تلات طرق توصّل بيهم الأوامر: نفّذ على طول، نفّذ لو نجح، نفّذ لو فشل.`,
          out: R`تكتب سلسلة بتقف لوحدها عند أول فشل.`,
          use: {
            prog: R`ده بالظبط سطر الـ CI: [[npm ci && npm test && npm run build]]. الفاصلة المنقوطة مكانها كانت هتخلي الـ deploy يطلع من كود مكسور.`,
            net: R`أمر واحد على سيرفر بعيد: اعمل نسخة، وبعدها بس غيّر، وبعدها بس اعمل reload.`,
            cs: R`ده الـ short-circuit evaluation اللي في كل اللغات، بس على مستوى العمليات مش القيم.`,
          },
          desc: R`تلات طرق تحط أكتر من أمر في سطر واحد، والفرق بينهم هو **امتى التاني يشتغل**:

[[;]] فاصلة منقوطة: شغّل الاتنين، كل واحد لوحده، مهما حصل في الأول.
[[&&]] شغّل التاني **بس لو الأول نجح**.
[[||]] شغّل التاني **بس لو الأول فشل**.

[[&&]] و [[||]] اسمهم [[pipeline chain operators]]، وده بيخليك تكتب «نزّل وبعدين فك الضغط، ولو فشل قولي» في سطر واحد بدل [[if]] من تلات سطور.

**مهم:** الاتنين دول اتضافوا في **PowerShell 7**. في Windows PowerShell 5.1 بيدّوك error في السطر نفسه: [[The token '&&' is not a valid statement separator in this version]]. فلو السكربت هيشتغل على 5.1 استخدم [[if]] أو [[try/catch]].

ومتخلطش بينهم وبين [[-and]] و [[-or]]: دول للشروط جوه [[if]]، مش لربط أوامر (الدرس الأخير في القسم).

والمعيار اللي بيحكم «نجح ولا فشل» هو [[$?]]، والدرس اللي بعده عنه.`,
          example: R`Write-Output "one"; Write-Output "two"
cmd /c exit 0 && Write-Output "success chain ran"
cmd /c exit 1 && Write-Output "this will NOT print"
cmd /c exit 1 || Write-Output "fallback ran"
Get-Item "C:\nope.txt" && Write-Output "also will NOT print"`,
          try: R`جرّب [[Test-Path .\lab && Write-Output "موجود"]] في مكان فيه فولدر [[lab]] وفي مكان مفيهوش، وشوف الفرق. وبعدين جرّب نفس السطر في [[powershell -NoProfile]] (5.1) وشوف الرسالة.`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** شغّل [[cmd /c exit 0 && 'A'; cmd /c exit 1 || 'B']] في [[pwsh]]، وبعدين نفس السطر في [[powershell -NoProfile]].`, done: R`7 بيطبع [[A]] وبعدها [[B]]. و 5.1 بيرفض السطر كله قبل ما يشغّل أي حاجة، برسالة [[The token '&&' is not a valid statement separator in this version.]]`, sol: R`~~~powershell
"PS $($PSVersionTable.PSVersion.Major):"
cmd /c exit 0 && 'A'; cmd /c exit 1 || 'B'
~~~

~~~text الناتج (PowerShell 7.7)
PS 7:
A
B
~~~

~~~text الناتج (PowerShell 5.1)
At C:\Users\student\scripts\c0.ps1:2 char:15
+ cmd /c exit 0 && 'A'; cmd /c exit 1 || 'B'
+               ~~
The token '&&' is not a valid statement separator in this version.
...
The token '||' is not a valid statement separator in this version.
    + CategoryInfo          : ParserError: (:) [], ParseException
    + FullyQualifiedErrorId : InvalidEndOfLine
~~~

**ليه كده:** في 7، [[cmd /c exit 0]] خرج بصفر (نجح) فـ [[&&]] شغّل [[A]]، و [[cmd /c exit 1]] خرج بواحد (فشل) فـ [[||]] شغّل [[B]]. و [[;]] بينهم بيفصل السلسلتين، فالتانية بتشتغل مهما حصل في الأولى.

**في 5.1:** الغلط **parse error**، يعني PowerShell قرا الملف كله الأول ورفضه قبل ما يشغّل ولا سطر، حتى سطر [["PS ..."]] اللي ملوش دعوة مطبعش. [[&&]] و [[||]] اتضافوا في PowerShell 7.0.

**الغلطة الشائعة:** تفتكر إن 5.1 هيشغّل لحد السطر الغلط ويقف. الـ parse error بيوقف الملف كله، فسكربت فيه [[&&]] في آخر سطر مش هيعمل حاجة خالص في 5.1.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[New-Item -ItemType Directory build && Set-Location build]]، وبعدين [[Set-Location ..]] وشغّل نفس السطر تاني.`, done: R`أول مرة الفولدر بيتعمل وانت جواه. تاني مرة [[New-Item]] بيطلّع error إن الفولدر موجود، و [[Set-Location]] مبيشتغلش، فـ [[Get-Location]] لسه الفولدر اللي انت فيه.`, sol: R`~~~powershell
New-Item -ItemType Directory build && Set-Location build
"at: " + (Split-Path -Leaf (Get-Location))
Set-Location ..
New-Item -ItemType Directory build && Set-Location build
"at: " + (Split-Path -Leaf (Get-Location))
~~~

~~~text الناتج (PowerShell 7.7، الفولدر اللي بدأنا منه اسمه c1)
    Directory: C:\Users\student\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----          12/23/2026  4:27 PM                build
at: build
New-Item: An item with the specified name C:\Users\student\lab\build already exists.
at: c1
~~~

**ليه كده:** أول مرة [[New-Item]] نجح فـ [[Set-Location build]] اشتغل، وبقيت جوه [[build]]. تاني مرة الفولدر موجود، فـ [[New-Item]] طلّع error ونجاحه بقى False ([[$?]] = False)، فـ [[&&]] مشغّلش [[Set-Location]]، وفضلت في [[c1]].

**ده بالظبط اللي انت عايزه:** لو الفولدر موجود من تشغيلة قديمة فيها ملفات، مش هتدخله وتكمّل شغلك فوقها من غير ما تاخد بالك.

**الغلطة الشائعة:** تحط [[-Force]] على [[New-Item]] عشان «الـ error يختفي»: مع [[-Force]] الأمر بينجح حتى لو الفولدر موجود، فـ [[&&]] بيكمّل. ده مقبول لو انت عايز «اعمله لو مش موجود»، بس ساعتها الحماية دي راحت.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** قبل ما تشغّل، اكتب في ورقة هيطبع إيه: [[cmd /c exit 1 || 'B' && 'C']] و [[cmd /c exit 0 || 'B' && 'C']]. وبعدين شغّلهم.`, done: R`الأول بيطبع [[B]] و [[C]]، والتاني بيطبع [[C]] بس. السلسلة بتتقري من الشمال لليمين، و [[&&]] بتبص على نتيجة كل اللي قبلها، فلو توقّعك طلع غير كده تقدر تقول غلطت فين.`, sol: R`~~~powershell
'--- exit 1:'
cmd /c exit 1 || 'B' && 'C'
'--- exit 0:'
cmd /c exit 0 || 'B' && 'C'
~~~

~~~text الناتج (PowerShell 7.7)
--- exit 1:
B
C
--- exit 0:
C
~~~

**ليه كده:** السلسلة بتتقري من الشمال لليمين، وكل عامل بيبص على نتيجة **آخر حاجة اتشغّلت** قبله:
- [[exit 1]]: فشل، فـ [[||]] شغّل [[B]]، و [[B]] (طباعة نص) نجح، فـ [[&&]] شغّل [[C]].
- [[exit 0]]: نجح، فـ [[||]] اتخطّى [[B]]، والنجاح لسه هو آخر نتيجة، فـ [[&&]] شغّل [[C]].

يعني [[C]] بيشتغل في الحالتين، وده مش زي [[if ... else]]. لو عايز «B لو فشل، و C لو نجح بس» اكتبها [[cmd /c exit 0 && 'C' || 'B']]، أو [[if]] صريح.

**الغلطة الشائعة:** تقرا [[a || b && c]] كأنها [[a || (b && c)]] زي الرياضة. في PowerShell (وفي bash) العاملين ليهم نفس الأولوية ومن الشمال.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت مكتوب في 7 فيه [[cmd /c exit 1 && 'deploy']]، والسيرفر عليه 5.1 بس. اكتبه بحيث يشتغل في الاتنين ويعمل نفس الحاجة.`, done: R`النسخة [[cmd /c exit 1; if ($LASTEXITCODE -eq 0) { 'deploy' } else { 'no deploy' }]] بتطبع [[no deploy]] في 7 و 5.1، ولو غيّرت الكود لـ [[exit 0]] بتطبع [[deploy]] في الاتنين، و 5.1 مبقاش بيرفض السطر.`, sol: R`~~~powershell
"PS $($PSVersionTable.PSVersion.Major):"
cmd /c exit 1; if ($LASTEXITCODE -eq 0) { 'deploy' } else { 'no deploy' }
cmd /c exit 0; if ($LASTEXITCODE -eq 0) { 'deploy' } else { 'no deploy' }
~~~

~~~text الناتج
PS 7:
no deploy
deploy

PS 5:
no deploy
deploy
~~~

**ليه كده:** [[&&]] بعد برنامج خارجي معناها «لو الـ exit code صفر». وده بالظبط [[if ($LASTEXITCODE -eq 0)]]، والمتغير ده موجود في كل النسخ. فبدل العامل بشرط صريح، و [[;]] بدل [[&&]] عشان الشرط نفسه هو اللي بيقرر.

**ليه [[$LASTEXITCODE]] مش [[$?]]:** مع البرامج الخارجية [[$?]] في 5.1 ممكن يبقى False والبرنامج نجح، لو البرنامج كتب على stderr وانت حوّلته (تمرين [[$?]] التالت بيوري ده). الرقم أضمن.

**الغلطة الشائعة:** تكتب [[if ($?) { 'deploy' }]] بعد [[cmd /c exit 1;]] على نفس السطر: هيشتغل صح هنا، بس لو حطيت أي cmdlet بينهم (حتى [[Write-Host]]) [[$?]] بيتكلم عنه هو.` },
            { lvl: 'سريع', t: R`**اشرحها:** اكتب لزميل جاي من bash ٣ سطور: [[;]] و [[&&]] و [[||]] كل واحد بيشغّل التاني إمتى، ومع كل واحد مثال شغّلته في 7، وسطر رابع: إيه اللي بيحصل لو نفس السطر اتشغّل في 5.1.`, done: R`الأربع سطور فيهم: [[;]] دايمًا، و [[&&]] لو اللي قبله نجح، و [[||]] لو فشل، والنجاح للبرامج الخارجية من الـ exit code وللـ cmdlets من [[$?]]. والسطر الرابع إن 5.1 بيرفض السطر كله بـ [[is not a valid statement separator]].`, sol: R`**الأمثلة اللي اتشغّلت:**

~~~powershell
'a' > a.txt
'x' ; 'y'
Get-Item a.txt && 'found a.txt'
Get-Item nope.txt -ErrorAction SilentlyContinue || 'nope.txt is missing'
cmd /c exit 2 || "exit code was $LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
x
y

    Directory: C:\Users\student\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---          12/23/2026  4:27 PM              3 a.txt
found a.txt
nope.txt is missing
exit code was 2
~~~

**الأربع سطور لزميلك (إجابة نموذجية):**

1. [[;]] = زي السطر الجديد: التاني بيشتغل دايمًا مهما حصل للأول ([['x' ; 'y']]).
2. [[&&]] = التاني بيشتغل لو الأول نجح: cmdlet من غير error، أو برنامج خرج بصفر ([[Get-Item a.txt && 'found a.txt']]).
3. [[||]] = التاني بيشتغل لو الأول فشل ([[cmd /c exit 2 || ...]]، و [[$LASTEXITCODE]] لسه فيه الرقم جوه التاني).
4. نفس السطر في 5.1 مش بيشتغل خالص: الملف كله بيترفض بـ [[The token '&&' is not a valid statement separator in this version.]]

**الغلطة الشائعة:** تفتكر إن [[Get-Item nope.txt -ErrorAction SilentlyContinue]] «نجح» لأنه ماطبعش أحمر. الإسكات بيخبّي الرسالة بس، فـ [[||]] لسه شايفه فشل.` },
          ],
          sol: R`[[Test-Path]] بيرجّع [[True]] أو [[False]] **ومبيفشلش**، فـ [[&&]] هتشتغل في الحالتين — ودي أول فخ.

~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Test-Path .\lab && Write-Output "موجود"
False
موجود
~~~

طبع [[False]] وبرضه كمّل! لأن [[Test-Path]] **نجح** في شغله (رد عليك بـ False)، مفشلش.

**الصح** إنك تستخدم القيمة نفسها:

~~~powershell
if (Test-Path .\lab) { Write-Output "موجود" }
~~~

وفي 5.1:

~~~text
PS> powershell -NoProfile -Command "Write-Output 'a' && Write-Output 'b'"
At line:1 char:18
+ Write-Output 'a' && Write-Output 'b'
+                  ~~
The token '&&' is not a valid statement separator in this version.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : InvalidEndOfLine
~~~

النسخة اللي اتجرّب عليها: 5.1.26100.10248.`,
          deep: {
            why: R`أغلب الشغل الحقيقي مش أمر واحد: اعمل الفولدر **وبعدين** انقل فيه، نزّل **وبعدين** فك الضغط، ابني **وبعدين** ارفع. ولو الخطوة الأولى فشلت، الباقي لازم يقف — غير كده هترفع حاجة نص مبنية.

[[;]] لوحدها خطر هنا: هي بتشغّل التاني مهما حصل.`,
            how: R`الفرق في جملة: [[;]] «وبعدين»، [[&&]] «وبعدين لو نجح»، [[||]] «وإلا».

| تكتب | التاني بيشتغل امتى |
|---|---|
| [[a; b]] | دايمًا، سواء [[a]] نجح أو فشل |
| [[a && b]] | لو [[a]] نجح ([[$?]] = True) |
| [[a \|\| b]] | لو [[a]] فشل ([[$?]] = False) |

**وتقدر تسلسلهم:**

~~~powershell
New-Item -ItemType Directory build && Copy-Item src\* build || Write-Warning "فشل"
~~~

التقييم من الشمال لليمين، ومفيش أولوية بين [[&&]] و [[||]] في PowerShell: بيتقرو بالترتيب.

**بيشتغلوا مع إيه:**

| النوع | «نجح» معناها |
|---|---|
| برنامج خارجي ([[.exe]]) | exit code = 0 |
| cmdlet | مطلّعش error |
| [[Write-Output]] وأي أمر عادي | نجح طول ما مطلّعش error، حتى لو طبع False |

وده السبب إن [[Test-Path x && ...]] بتشتغل حتى لو الملف مش موجود: [[Test-Path]] **نجح** في إنه يرد عليك بـ False.

**في 5.1 بدايل:**

~~~powershell
# بدل: a && b
if (a) { b }

# بدل: a && b || c
try { a -ErrorAction Stop; b } catch { c }
~~~

**و [[&]] الواحدة حاجة تانية خالص:** في PowerShell دي [[call operator]] (شغّل اللي في المتغير ده كأمر)، مش «شغّل في الخلفية» زي bash. للخلفية استخدم [[Start-Job]] أو [[&]] في آخر السطر (PowerShell 7 بيدعمها كـ background operator، وبترجّع job).`,
            when: "في الترمنال لما تبقى عايز خطوتين مربوطين. وفي السكربتات، [[if]] و [[try/catch]] أوضح لما الكلام يطول.",
            mistakes: R`تستخدمهم على 5.1. الرسالة [[The token '&&' is not a valid statement separator in this version]] واضحة بس بتفاجئ الناس.

وتفتكر إن [[&&]] بتشوف **القيمة** اللي رجعت. لأ، بتشوف **نجح ولا فشل**. [[Test-Path]] اللي رجع [[False]] نجح.

وتسلسل كتير في سطر واحد لحد ما السطر يبقى مش مقروء. بعد تلات أوامر، اكتب سكربت.`
          },
          teach: R`## الفكرة

تلات فواصل، والفرق بينهم هو شرط تشغيل التاني. هنجرّب التلاتة بناتج حقيقي من PowerShell 7.7 / ويندوز 11.

وعشان نتحكم في «نجح ولا فشل» بالظبط، هنستخدم [[cmd /c exit N]]: ده بيشغّل CMD ويخليه يخرج بالكود [[N]]. الكود [[0]] معناه نجاح، وأي رقم تاني فشل.

---

## ١. [[;]]: شغّل الاتنين مهما حصل

~~~powershell
Write-Output "one"; Write-Output "two"
~~~

~~~text الناتج (اتشغّل فعلًا)
one
two
~~~

[[;]] مش بتربط، هي بس بتفصل. زي ما تكون كاتبهم في سطرين. حتى لو الأول وقع، التاني بيشتغل.

---

## ٢. [[&&]]: التاني لو الأول نجح

### الحالة اللي بتنجح

~~~powershell
cmd /c exit 0 && Write-Output "success chain ran"
~~~

~~~text الناتج (اتشغّل فعلًا)
success chain ran
~~~

[[exit 0]] = نجاح، فـ [[&&]] عدّت.

### الحالة اللي بتفشل

~~~powershell
cmd /c exit 1 && Write-Output "this will NOT print"
Write-Output "--- after ---"
~~~

~~~text الناتج (اتشغّل فعلًا)
--- after ---
~~~

مطبعش الجملة. [[exit 1]] = فشل، فـ [[&&]] وقفت السلسلة.

> لاحظ إن السطر اللي بعده اشتغل عادي. [[&&]] بتوقف **السلسلة** بتاعتها بس، مش السكربت كله.

---

## ٣. [[||]]: التاني لو الأول فشل

~~~powershell
cmd /c exit 1 || Write-Output "fallback ran"
~~~

~~~text الناتج (اتشغّل فعلًا)
fallback ran
~~~

دي الـ «وإلا». مفيدة في: «جرّب كده، ولو مظبطش قولي» أو «ولو مظبطش جرّب الطريقة التانية».

---

## ٤. شغالين مع الـ cmdlets كمان

[[&&]] مش للبرامج الخارجية بس:

~~~powershell
Get-Item "C:\nope.txt" && Write-Output "also will NOT print"
~~~

~~~text الناتج (اتشغّل فعلًا)
Get-Item:
Line |
   1 |  Get-Item "C:\nope.txt" && Write-Output "also will NOT print"
     |  ~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path 'C:\nope.txt' because it does not exist.
~~~

الخطأ ظهر، والجملة التانية **متطبعتش**.

### وحتى لو خبّيت الخطأ

~~~powershell
Get-ChildItem C:\nope2 -ErrorAction SilentlyContinue && Write-Output "SECOND RAN"
~~~

~~~text الناتج (اتشغّل فعلًا)
~~~

فاضي تمامًا. الرسالة اتخبّت، بس الأمر **فشل** برضه، فـ [[&&]] وقفت.

ونفس الحاجة مع [[-ErrorAction Ignore]]. التفاصيل في الدرس اللي بعده ([[$?]]).

---

## ٥. الفخ: [[Test-Path]]

~~~powershell
Test-Path .\nothing-here && Write-Output "موجود"
~~~

~~~text الناتج (اتشغّل فعلًا)
False
موجود
~~~

### ليه طبع «موجود» والملف مش موجود؟

لأن [[&&]] بتسأل **«الأمر نجح؟»** مش **«الأمر رجّع True؟»**.

| | |
|---|---|
| [[Test-Path]] عمل شغله؟ | أيوه، بص ورد عليك |
| رد بإيه؟ | [[False]] |
| يبقى نجح؟ | **أيوه** |
| [[&&]] هتعدّي؟ | أيوه، والأمر اللي بعدها هيتنفذ |

**الصح لما القيمة هي اللي تهمك:**

~~~powershell
if (Test-Path .\nothing-here) { Write-Output "موجود" }
~~~

~~~text الناتج (اتشغّل فعلًا)
~~~

مطبعش حاجة، وده المطلوب.

**القاعدة:** [[&&]] للنجاح والفشل، و [[if]] للقيم.

---

## ٦. السلسلة الطويلة

~~~powershell
New-Item -ItemType Directory out -Force && Copy-Item a.txt out\ && Write-Output "تمام" || Write-Warning "فشل"
~~~

- التقييم من الشمال لليمين، أمر أمر.
- لو أي واحدة فشلت، اللي بعد [[&&]] بيتسكّب، و [[||]] في الآخر بتمسك.
- مفيش أولوية بين [[&&]] و [[||]] في PowerShell: بالترتيب.

> بعد تلات أوامر في سطر واحد، السطر بيبقى صعب القراية. ساعتها اكتبه سكربت بـ [[if]] و [[try/catch]].

---

## ٧. على Windows PowerShell 5.1

~~~powershell
powershell -NoProfile -Command "Write-Output 'a' && Write-Output 'b'"
~~~

~~~text الناتج (اتشغّل فعلًا: 5.1.26100.10248)
At line:1 char:18
+ Write-Output 'a' && Write-Output 'b'
+                  ~~
The token '&&' is not a valid statement separator in this version.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : InvalidEndOfLine
~~~

### نقرا الرسالة

- [[ParserError]]: الغلط في **قراية** الكود، يعني الأمر محاولش يشتغل أصلًا.
- [[not a valid statement separator in this version]]: الرمز ده مش موجود في النسخة دي.
- [[char:18]]: مكان الرمز في السطر.

**البديل في 5.1:**

~~~powershell
if (a) { b }
~~~

أو:

~~~powershell
try { a -ErrorAction Stop; b } catch { c }
~~~

---

## مقارنة مع bash و CMD

| | PowerShell 7 | bash | CMD |
|---|---|---|---|
| وبعدين | [[;]] | [[;]] | [[&]] |
| لو نجح | [[&&]] | [[&&]] | [[&&]] |
| لو فشل | [[\|\|]] | [[\|\|]] | [[\|\|]] |
| «نجح» معناها | [[$?]] = True | exit code 0 | errorlevel 0 |
| في الخلفية | [[Start-Job]] أو [[&]] في الآخر | [[&]] في الآخر | [[start]] |

خد بالك من سطر «وبعدين»: في CMD [[&]] الواحدة معناها «وبعدين»، وفي PowerShell [[&]] الواحدة معناها «شغّل ده كأمر» (call operator). مختلفين تمامًا.

---

## الخلاصة

- [[;]] = وبعدين (دايمًا). [[&&]] = وبعدين لو نجح. [[||]] = وإلا.
- [[&&]] و [[||]] من **PowerShell 7 بس**؛ في 5.1 هتاخد [[ParserError]].
- بيشتغلوا مع الـ cmdlets والبرامج الخارجية، والمعيار هو نجح/فشل مش القيمة اللي رجعت.
- [[-ErrorAction SilentlyContinue]] بيخبّي الرسالة بس برضه بيوقّف [[&&]].
- [[Test-Path x && y]] فخ: [[Test-Path]] بينجح حتى لما يرد [[False]]. استخدم [[if]].
- لو السلسلة طولت، اكتبها سكربت.`,
          lines: [
            R`[[;]] بتفصل أمرين على نفس السطر، والتاني بيشتغل بعد الأول مهما حصل، نجح أو فشل. ده بيشتغل في 5.1 و 7، وهو نفس كأنك كتبت كل أمر في سطر لوحده.`,
            R`[[cmd /c exit 0]] بيشغّل cmd يخرج على طول بكود 0 (نجاح)، فده طريقة سهلة نعمل بيها برنامج خارجي «نجح». [[&&]] (PowerShell 7 بس؛ في 5.1 بيطلع parse error «The token '&&' is not a valid statement separator») بتشغّل اللي بعدها بس لو اللي قبلها نجح، فالرسالة بتتطبع.`,
            R`نفس الكلام بس بكود 1، وأي كود غير صفر معناه فشل. [[&&]] بتشوف الفشل ده (من [[$?]] اللي بيبقى [[False]]) فمبتشغّلش اللي بعدها، والسطر مش بيطبع حاجة. وده الاستخدام الطبيعي: «ابني، ولو نجح شغّل».`,
            R`[[||]] عكس [[&&]]: بتشغّل اللي بعدها بس لو اللي قبلها فشل. فهنا الرسالة بتتطبع، وده مفيد لخطة بديلة أو رسالة واضحة لما حاجة تقع، زي [[npm ci || npm install]].`,
            R`[[&&]] مش للبرامج الخارجية بس: [[Get-Item]] على ملف مش موجود بيطلع error أحمر (non-terminating) و [[$?]] يبقى [[False]]، فـ [[Write-Output]] اللي بعد [[&&]] مبيتنفذش. والسكربت نفسه بيكمّل للسطر اللي بعده عادي.`
          ]
        },

        {
          cmd: "$?",
          pre: ["ps/$LASTEXITCODE", "ps/-ErrorAction و $Error"],
          ref: [
            { t: "Microsoft Learn: about_Automatic_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_automatic_variables" },
            { t: "Microsoft Learn: about_CommonParameters", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_commonparameters" },
            { t: "Microsoft Learn: about_Preference_Variables", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables" },
            { t: "Microsoft Learn: about_Redirection", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_redirection" },
          ],
          title: "الأمر اللي فات نجح ولا لأ؟",
          learn: R`المتغير اللي بيقولك الأمر اللي فات نجح ولا لأ، وإمتى بيكدب عليك.`,
          out: R`تعرف تفحص نجاح أي أمر قبل ما تكمّل.`,
          use: {
            prog: R`[[$?]] في PowerShell مش زي [[$?]] في bash: هنا بيتأثر بالـ ErrorAction، وهناك بيرجّع كود الخروج.`,
            net: R`سكربت بيعمل deploy لازم يعرف الخطوة اللي فاتت نجحت، وإلا هيكمّل على حاجة مش موجودة.`,
          },
          desc: R`[[$?]] متغير جاهز فيه [[True]] أو [[False]]: نجح الأمر **اللي قبله على طول** ولا فشل. وده اللي [[&&]] و [[||]] بيعتمدوا عليه.

وفيه فرق مهم بينه وبين [[$LASTEXITCODE]]:
[[$?]] بيشتغل على **كل** حاجة: cmdlets وبرامج خارجية.
[[$LASTEXITCODE]] رقم، وبيتملى من **البرامج الخارجية بس** ([[.exe]])، وبيفضل بقيمته القديمة لحد ما برنامج خارجي تاني يشتغل.

وأهم حاجة فيه: **بيتغير بعد كل أمر**. حتى [[Write-Host]] بيصفّره لـ True. فلو عايز تستخدمه، استخدمه في السطر اللي بعد الأمر على طول، أو خزّنه في متغير:

[[$ok = $?]]

وفخ تاني: [[-ErrorAction SilentlyContinue]] و [[Ignore]] بيخبّوا رسالة الخطأ، بس [[$?]] بتفضل [[False]]، والسلسلة بـ [[&&]] بتقف. الفرق بينهم إن [[SilentlyContinue]] بيحط الخطأ في [[$Error]] و [[Ignore]] لأ.

وفخ تالت: الأوامر اللي بترجّع [[False]] كقيمة (زي [[Test-Path]]) **نجحت**. [[$?]] بيقيس «اشتغل من غير مشاكل» مش «رد بأيوه».`,
          example: R`Get-ChildItem C:\Windows | Out-Null; "success -> $?"
Get-ChildItem C:\nopeA -ErrorAction SilentlyContinue; "SilentlyContinue -> $?"
Get-ChildItem C:\nopeB -ErrorAction Ignore; "Ignore -> $?"
cmd /c exit 3; "LASTEXITCODE=$LASTEXITCODE  Qmark=$?"
$ok = $?; "saved: $ok"`,
          try: R`شغّل [[Test-Path C:\nope]] وبعده على طول [[$?]]. إيه اللي طلع؟ وليه؟ وبعدين شغّل [[Get-Item C:\nope]] وبعده [[$?]] وقارن.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اسكت الخطأ واسأل: [[Get-ChildItem C:\nope -ErrorAction SilentlyContinue; $?]]، وبعدين نفس الحاجة بـ [[-ErrorAction Ignore]].`, done: R`مفيش أحمر في الحالتين، بس [[$?]] بيطبع False في الاتنين: الإسكات بيخبّي الرسالة، مش الفشل.`, sol: R`~~~powershell
Get-ChildItem C:\nope -ErrorAction SilentlyContinue; $?
Get-ChildItem C:\nope -ErrorAction Ignore; $?
~~~

~~~text الناتج (7.7 و 5.1)
False
False
~~~

**ليه كده:** [[-ErrorAction]] بيتحكم في **عرض** الخطأ وتسجيله، مش في إن الأمر فشل. الأمر ملقاش الفولدر في الحالتين، فـ [[$?]] = False. الفرق بين الاتنين: [[SilentlyContinue]] بيسجّل الخطأ في [[$Error]]، و [[Ignore]] مبيسجّلوش خالص (الشرح فيه تجربة بتعدّ [[$Error.Count]]).

**الغلطة الشائعة:** تستخدم [[SilentlyContinue]] عشان «الأمر ميفشلش». هو بيفشل برضه بس في صمت، فأي حاجة بعده بتعتمد على نتيجته لازم تسأل [[$?]] أو تتأكد من الناتج.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[cmd /c exit 5]]، وبعده [[Get-ChildItem | Out-Null]]، وبعدين اطبع [[$LASTEXITCODE]] و [[$?]].`, done: R`[[$LASTEXITCODE]] لسه ٥ و [[$?]] True. الرقم مبيتغيّرش غير لما برنامج خارجي تاني يشتغل، فلو قريته بعد cmdlet ممكن تقرا رقم قديم.`, sol: R`~~~powershell
cmd /c exit 5
Get-ChildItem | Out-Null
"LASTEXITCODE=$LASTEXITCODE  Qmark=$?"
~~~

~~~text الناتج (7.7 و 5.1)
LASTEXITCODE=5  Qmark=True
~~~

**ليه كده:** [[$LASTEXITCODE]] بيتكتب لما برنامج خارجي يخلص بس (أو سكربت بـ [[exit]])، والـ cmdlets مبتلمسهوش. فلسه فيه [[5]] من [[cmd]]. أما [[$?]] بيتحدّث بعد **كل** أمر، فهو بيتكلم عن [[Out-Null]] اللي نجح.

**الغلطة الشائعة:** سكربت بيشغّل برنامج، وبعده شوية cmdlets، وبعدين [[if ($LASTEXITCODE -ne 0)]]: بيقرا رقم البرنامج القديم، وده ساعات صح بالصدفة. احفظ الرقم في متغير بعد البرنامج على طول: [[$code = $LASTEXITCODE]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** برنامج بيكتب على stderr وبيخرج بصفر: [[cmd /c "echo err 1>&2 & exit 0" 2>&1]]، وبعده [[$?]] و [[$LASTEXITCODE]]، في 7 وفي 5.1.`, done: R`في 7 [[$?]] True والكود ٠. في 5.1 [[$?]] False رغم إن الكود ٠، لأن 5.1 بيعتبر أي سطر stderr اتحوّل بـ [[2>&1]] خطأ. فمع البرامج الخارجية اعتمد على [[$LASTEXITCODE]]، وتقدر تقول ليه سكربت بيعدّي في 7 وبيقع في 5.1.`, sol: R`~~~powershell
"PS $($PSVersionTable.PSVersion.Major):"
cmd /c "echo err 1>&2 & exit 0" 2>&1
"Qmark=$?  LASTEXITCODE=$LASTEXITCODE"
~~~

~~~text الناتج (PowerShell 7.7)
PS 7:
err
Qmark=True  LASTEXITCODE=0
~~~

~~~text الناتج (PowerShell 5.1)
PS 5:
cmd : err
At C:\Users\student\scripts\q2.ps1:2 char:1
+ cmd /c "echo err 1>&2 & exit 0" 2>&1
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (err  :String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
Qmark=False  LASTEXITCODE=0
~~~

**ليه الفرق:** البرنامج كتب [[err]] على stderr وخرج بصفر، يعني نجح. 5.1 لما تحوّل stderr بـ [[2>&1]] بيلف كل سطر فيه في ErrorRecord ([[NativeCommandError]]) ويطبعه بالأحمر، ويعتبر الأمر فشل فـ [[$?]] = False. 7 (من 7.2) بطّل يعمل كده: السطر بيطلع نص عادي و [[$?]] بيمشي ورا الـ exit code.

**ليه سكربت بيعدّي في 7 ويقع في 5.1:** برامج كتير بتكتب تحذيرات أو progress على stderr (git و npm و docker). سكربت فيه [[$ErrorActionPreference = 'Stop']] و [[2>&1]] في 5.1 بيقع عند أول تحذير، وفي 7 بيعدّي.

**الحل في الاتنين:** مع البرامج الخارجية احكم بـ [[$LASTEXITCODE]] بس، زي ما الرقم قال [[0]] في النسختين.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Get-Item nope -ErrorAction SilentlyContinue; Write-Host 'checking'; if (-not $?) { 'failed' }]]. الأمر فشل بس [[failed]] مبتطبعش. ليه؟ وصلّحه.`, done: R`[[$?]] بقى بيتكلم عن [[Write-Host]] اللي نجح، مش عن Get-Item. والتصليح تحفظه على طول: [[Get-Item nope -ErrorAction SilentlyContinue; $ok = $?; Write-Host 'checking'; if (-not $ok) { 'failed' }]] وبتطبع [[failed]]. في 7 و 5.1.`, sol: R`~~~powershell
Get-Item nope -ErrorAction SilentlyContinue; Write-Host 'checking'; if (-not $?) { 'failed' }
'--- fixed:'
Get-Item nope -ErrorAction SilentlyContinue; $ok = $?; Write-Host 'checking'; if (-not $ok) { 'failed' }
~~~

~~~text الناتج (7.7 و 5.1)
checking
--- fixed:
checking
failed
~~~

**ليه:** [[$?]] بيتكتب من جديد بعد كل أمر. فلما وصلنا للـ [[if]]، آخر أمر كان [[Write-Host 'checking']] وده نجح، فـ [[-not $?]] = False و [[failed]] متطبعتش. التصليح: [[$ok = $?]] على طول بعد الأمر اللي يهمك، قبل أي حاجة تانية، وبعدها اسأل [[$ok]] براحتك.

**الغلطة الشائعة:** تحط سطر لوج أو [[Write-Host]] «للتوضيح» بين الأمر والـ if بعد ما السكربت كان شغال: من غير ما تلمس الأمر نفسه، الشرط بيبوظ.` },
            { lvl: 'تحدي', t: R`**ابني:** ٣ خطوات ورا بعض ([[Get-Item C:\Windows]] و [[Get-Item C:\nope]] و [[Get-Item $HOME]])، وبعد كل خطوة على طول عدّاد بيزيد لو [[$?]] False، وفي الآخر سطر [[N ok, M failed]].`, done: R`بيطبع [[2 ok, 1 failed]] في 7 و 5.1، ومفيش ولا أحمر (الخطوة الفاشلة بـ [[-ErrorAction SilentlyContinue]])، ولو بدّلت ترتيب الخطوات الأرقام زي ما هي.`, sol: R`~~~powershell
$ok = 0; $failed = 0
Get-Item C:\Windows -ErrorAction SilentlyContinue | Out-Null
if ($?) { $ok++ } else { $failed++ }
Get-Item C:\nope -ErrorAction SilentlyContinue | Out-Null
if ($?) { $ok++ } else { $failed++ }
Get-Item $HOME -ErrorAction SilentlyContinue | Out-Null
if ($?) { $ok++ } else { $failed++ }
"$ok ok, $failed failed"
~~~

~~~text الناتج (7.7 و 5.1)
2 ok, 1 failed
~~~

**ليه كده:** كل خطوة وراها [[if ($?)]] على طول من غير أي أمر في النص، فـ [[$?]] بيتكلم عنها هي. و [[| Out-Null]] بيرمي الناتج بس، والـ pipeline كله بيحسب فشل لو [[Get-Item]] فشل، فـ [[$?]] صح حتى مع [[Out-Null]] في الآخر. ولو بدّلت ترتيب الخطوات العدّاد بيطلع نفس الرقم لأن كل خطوة بتتحسب لوحدها.

**نسخة أنضف لو الخطوات كتير:** [[foreach ($p in 'C:\Windows', 'C:\nope', $HOME) { Get-Item $p -ErrorAction SilentlyContinue | Out-Null; if ($?) { $ok++ } else { $failed++ } }]].

**الغلطة الشائعة:** تسأل [[$?]] مرة واحدة في الآخر: بتعرف حال آخر خطوة بس.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> Test-Path C:\nope
False
PS> $?
True

PS> Get-Item C:\nope
Get-Item: Cannot find path 'C:\nope' because it does not exist.
PS> $?
False
~~~

**الفرق:**

| الأمر | رد بإيه | [[$?]] | ليه |
|---|---|---|---|
| [[Test-Path C:\nope]] | [[False]] | [[True]] | شغله إنه يبص ويرد؛ ورد. نجح. |
| [[Get-Item C:\nope]] | error | [[False]] | شغله إنه يجيب الملف؛ مجابوش. فشل. |

[[Test-Path]] متصمّم يرد بـ True/False، فـ [[False]] عنده **إجابة** مش فشل. [[Get-Item]] متصمّم يجيب حاجة، فلما ميلاقيهاش ده فشل.

**والنتيجة العملية:** [[Test-Path x && ...]] هتشتغل دايمًا. استخدم [[if (Test-Path x) { ... }]].`,
          deep: {
            why: R`أي سكربت محترم لازم يعرف الخطوة اللي فاتت نجحت ولا لأ قبل ما يكمّل. وده هو المفتاح: [[&&]] و [[||]] و [[if]] كلهم بيبنوا عليه.`,
            how: R`**الفرق بين التلاتة:**

| المتغير | نوعه | بيتملى من | بيتصفّر امتى |
|---|---|---|---|
| [[$?]] | [[True]]/[[False]] | أي أمر | بعد كل أمر |
| [[$LASTEXITCODE]] | رقم | برامج خارجية بس | لما برنامج خارجي تاني يشتغل |
| [[$Error[0]]] | ErrorRecord | أي خطأ | بيتراكم، مبيتصفرش لوحده |

**[[$?]] بيتحدد إزاي:**

- **cmdlet**: [[False]] لو طلّع أي error (حتى لو غير منهي، وحتى لو مخبّي).
- **برنامج خارجي**: [[False]] لو الـ exit code مش صفر.
- **تعبير عادي** زي [[2 + 2]] أو [[Write-Output]]: [[True]].

**الفخ الكبير: بيتغير بسرعة.**

~~~powershell
Get-Item C:\nope
Write-Host "checking..."
if ($?) { "نجح" }     # دي بتقيس Write-Host مش Get-Item
~~~

الحل: خزّنه على طول.

~~~powershell
Get-Item C:\nope -ErrorAction SilentlyContinue
$ok = $?
# ... أي كلام
if (-not $ok) { "فشل" }
~~~

**[[SilentlyContinue]] مقابل [[Ignore]]:**

| | الرسالة بتظهر | [[$?]] | بيتسجل في [[$Error]] |
|---|---|---|---|
| (الافتراضي) [[Continue]] | أيوه | [[False]] | أيوه |
| [[SilentlyContinue]] | لأ | [[False]] | **أيوه** |
| [[Ignore]] | لأ | [[False]] | لأ |
| [[Stop]] | أيوه، وبيوقف | — | أيوه |

يعني الاتنين بيخبّوا الرسالة بس **مش** بيخلّوا الأمر «ناجح». لو عايز تكمّل مهما حصل، استخدم [[try/catch]] أو اتجاهل [[$?]] صراحة.

**البرامج الخارجية:**

~~~powershell
cmd /c exit 3
$LASTEXITCODE   # 3
$?              # False
~~~

و [[$LASTEXITCODE]] **بيفضل 3** لحد ما تشغّل برنامج خارجي تاني. فلو كتبت cmdlets بعده وسألت عنه، هتاخد رقم قديم.`,
            when: "في أي سكربت بينادي برنامج خارجي أو أمر ممكن يفشل. وقبل أي خطوة بتعتمد على اللي قبلها.",
            mistakes: R`تسأل [[$?]] بعد سطرين من الأمر. هو بيقيس آخر أمر، وده بقى [[Write-Host]].

وتستخدم [[$LASTEXITCODE]] بعد cmdlet. هو مش بيتغير من الـ cmdlets خالص، فهتقرا رقم قديم.

وتفتكر إن [[-ErrorAction SilentlyContinue]] بتخلي الأمر «ناجح». لأ، بتخبّي الرسالة بس.`
          },
          teach: R`## الفكرة

[[$?]] سؤال واحد: «الأمر اللي لسه خلص دلوقتي، نجح؟». هنجرّبه في كل الحالات اللي بتلخبط، بناتج حقيقي من PowerShell 7.7 / ويندوز 11.

---

## ١. بعد نجاح

~~~powershell
Get-ChildItem C:\Windows | Out-Null
"success -> $?"
~~~

| الحتة | معناها |
|---|---|
| [[Out-Null]] | ارمي الناتج، مش عايزين نطبع ٢٩ ملف |
| [["success -> $?"]] | نص فيه قيمة المتغير |

~~~text الناتج (اتشغّل فعلًا)
success -> True
~~~

---

## ٢. بعد فشل مخبّي بـ [[SilentlyContinue]]

~~~powershell
Get-ChildItem C:\nopeA -ErrorAction SilentlyContinue
"SilentlyContinue -> $?"
~~~

~~~text الناتج (اتشغّل فعلًا)
SilentlyContinue -> False
~~~

**الشاشة مفيهاش أي أحمر، و [[$?]] برضه [[False]].**

ودي أهم معلومة في الدرس: [[-ErrorAction SilentlyContinue]] بيخبّي **الرسالة**، مش بيخلّي الأمر ناجح.

---

## ٣. بعد فشل مخبّي بـ [[Ignore]]

~~~powershell
Get-ChildItem C:\nopeB -ErrorAction Ignore
"Ignore -> $?"
~~~

~~~text الناتج (اتشغّل فعلًا)
Ignore -> False
~~~

نفس الحاجة. يبقى الفرق بينهم إيه؟ في [[$Error]]:

~~~powershell
$Error.Clear()
Get-ChildItem C:\nopeC -ErrorAction Ignore | Out-Null
"Ignore -> $__bt$Error.Count = $($Error.Count)"

$Error.Clear()
Get-ChildItem C:\nopeD -ErrorAction SilentlyContinue | Out-Null
"SilentlyContinue -> $__bt$Error.Count = $($Error.Count)"
~~~

~~~text الناتج (اتشغّل فعلًا)
Ignore -> $Error.Count = 0
SilentlyContinue -> $Error.Count = 1
~~~

### الخلاصة في جدول

| [[-ErrorAction]] | الرسالة تظهر | [[$?]] | يتسجل في [[$Error]] |
|---|---|---|---|
| [[Continue]] (الافتراضي) | أيوه | [[False]] | أيوه |
| [[SilentlyContinue]] | لأ | [[False]] | أيوه |
| [[Ignore]] | لأ | [[False]] | لأ |

> الـ backtick قبل [[$Error]] جوه النص معناه «اطبع الدولار نفسه متفسرهاش». و [[$( )]] بتحسب اللي جواها جوه النص.

---

## ٤. [[$?]] مقابل [[$LASTEXITCODE]]

~~~powershell
cmd /c exit 3
"LASTEXITCODE=$LASTEXITCODE  Qmark=$?"
~~~

~~~text الناتج (اتشغّل فعلًا)
LASTEXITCODE=3  Qmark=False
~~~

| المتغير | القيمة | معناها |
|---|---|---|
| [[$LASTEXITCODE]] | [[3]] | البرنامج خرج بالكود ٣ |
| [[$?]] | [[False]] | يعني فشل (أي كود غير صفر = فشل) |

### الفرق المهم

[[$LASTEXITCODE]] بيتملى من **البرامج الخارجية بس**. جرّب:

~~~powershell
cmd /c exit 3
Get-ChildItem C:\does-not-exist-xyz -ErrorAction SilentlyContinue
"after failed cmdlet: Qmark=$?  LASTEXITCODE=$LASTEXITCODE"
~~~

~~~text الناتج (اتشغّل فعلًا)
after failed cmdlet: Qmark=False  LASTEXITCODE=3
~~~

[[$LASTEXITCODE]] **لسه ٣** من [[cmd /c exit 3]] اللي فات! الـ cmdlet اللي فشل بعده مغيّرهوش.

**يعني:** استخدم [[$LASTEXITCODE]] بعد برنامج خارجي بس، و [[$?]] مع أي حاجة.

---

## ٥. الفخ الأساسي: بيتغير بعد كل سطر

~~~powershell
Get-Item C:\nope -ErrorAction SilentlyContinue
Write-Host "checking..."
if ($?) { "نجح" } else { "فشل" }
~~~

~~~text الناتج (اتشغّل فعلًا)
checking...
نجح
~~~

**«نجح»؟!** الملف مش موجود أصلًا. السبب إن [[$?]] دلوقتي بيقيس [[Write-Host]] مش [[Get-Item]]، و [[Write-Host]] نجح.

### الحل: خزّنه على طول

~~~powershell
Get-Item C:\nope -ErrorAction SilentlyContinue
$ok = $?
Write-Host "checking..."
if ($ok) { "نجح" } else { "فشل" }
~~~

~~~text الناتج (اتشغّل فعلًا)
checking...
فشل
~~~

**قاعدة:** [[$?]] يا تستخدمه في السطر اللي بعد الأمر على طول، يا تخزّنه.

---

## ٦. الفخ التاني: [[Test-Path]] وإخواته

~~~powershell
Test-Path C:\nope
$?
~~~

~~~text الناتج (اتشغّل فعلًا)
False
True
~~~

- [[Test-Path]] **رد** بـ [[False]].
- و [[$?]] [[True]] لأنه **نجح في إنه يرد**.

### ليه مش غلط؟

~~~text الفرق
Test-Path   شغله: «بص وقولي موجود ولا لأ»   →  رد False  →  نجح ✔
Get-Item    شغله: «هات الملف ده»             →  ملقاهوش  →  فشل ✘
~~~

الأمر بيفشل لما **ميعرفش يعمل شغله**، مش لما الإجابة تبقى «لأ».

### القاعدة

| عايز إيه | استخدم |
|---|---|
| الأمر نجح؟ | [[$?]] أو [[&&]] |
| القيمة اللي رجعت | [[if (Test-Path x)]] |

---

## ٧. استخدام عملي: سكربت بيوقف عند أول فشل

~~~powershell
npm ci
if (-not $?) { Write-Error "npm ci فشل"; exit 1 }

npm run build
if (-not $?) { Write-Error "البناء فشل"; exit 1 }

Write-Host "تمام" -ForegroundColor Green
~~~

ولو السكربت كله لازم يقف عند أول خطأ، فيه طريقة أقصر:

~~~powershell
$ErrorActionPreference = "Stop"
~~~

بس دي بتشتغل على الـ cmdlets. للبرامج الخارجية في PowerShell 7.4 وأحدث فيه:

~~~powershell
$PSNativeCommandUseErrorActionPreference = $true
~~~

ودي بتخلي exit code غير صفر من [[.exe]] يطلّع error زي الـ cmdlets.

---

## الخلاصة

- [[$?]] = «الأمر اللي قبلي على طول نجح؟»، [[True]] أو [[False]].
- بيشتغل مع كل حاجة؛ [[$LASTEXITCODE]] للبرامج الخارجية بس وبيفضل بقيمته القديمة.
- بيتغير **بعد كل أمر**، حتى بعد [[Write-Host]]. خزّنه في [[$ok = $?]].
- [[-ErrorAction SilentlyContinue]] و [[Ignore]] بيخبّوا الرسالة بس [[$?]] تفضل [[False]].
- الفرق بينهم: [[SilentlyContinue]] بيسجّل في [[$Error]]، و [[Ignore]] لأ.
- الأمر «بيفشل» لما ميعرفش يعمل شغله، مش لما الإجابة تبقى «لأ». عشان كده [[Test-Path]] اللي رد [[False]] ناجح.`,
          lines: [
            R`[[Get-ChildItem C:\Windows]] بينجح، و [[Out-Null]] بيرمي الناتج الطويل عشان ميتطبعش. بعد [[;]] النص بين [[" "]] بيتحسب، و [[$?]] جواه لسه شايل نتيجة الأمر اللي قبله: [[True]] يعني نجح.`,
            R`[[C:\nopeA]] مش موجود، و [[-ErrorAction SilentlyContinue]] بيخبي الرسالة الحمرا بس، الأمر برضه فشل و [[$?]] بيبقى [[False]]، والـ error بيتسجل في [[$Error]] كمان. يعني إخفاء الرسالة مش معناه إن الحاجة نجحت.`,
            R`[[-ErrorAction Ignore]] نفس النتيجة في [[$?]] ([[False]])، والفرق إنه مبيسجّلش الـ error في [[$Error]] خالص (اتجرب: [[$Error.Count]] مزادش). استخدمه لما الفشل متوقع ومش عايز يزحم [[$Error]]، زي مسح ملف ممكن ميكونش موجود.`,
            R`برنامج خارجي خرج بكود 3: [[$LASTEXITCODE]] فيه الرقم نفسه (3)، و [[$?]] فيه الحكم بس ([[False]] لأن الكود مش صفر). محتاج الرقم لما البرنامج بيستخدم أكواد مختلفة لأسباب مختلفة، و [[$?]] كفاية لو كل اللي يهمك نجح ولا لأ.`,
            R`[[$?]] بيتغيّر بعد كل أمر، حتى بعد سطر نص بيتطبع. هنا [[$ok]] بيطلع [[True]] مش [[False]]، لأن آخر حاجة اتنفذت قبله كانت النص اللي في السطر اللي فات ونجح. عشان كده احفظ [[$?]] في متغير مباشرة بعد الأمر اللي عايز تحكم عليه، قبل أي حاجة تانية.`
          ]
        },

        {
          cmd: "( ) و $( )",
          pre: ["ps/النصوص (strings)", "ps/array و hashtable"],
          ref: [
            { t: "Microsoft Learn: about_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_operators" },
            { t: "Microsoft Learn: about_Quoting_Rules", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_quoting_rules" },
            { t: "Microsoft Learn: about_Arrays", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_arrays" },
          ],
          title: "حُط ناتج أمر جوه أمر تاني",
          learn: R`الفرق بين تجميع أوامر، وبين حقن ناتج أمر جوه أمر أو جوه نص.`,
          out: R`تكتب سطر واحد بياخد ناتج أمر ويستخدمه على طول.`,
          use: {
            prog: R`ده الـ command substitution. أشهر غلطة: [[Get-Date.Year]] بترمي error، والصح [[$(Get-Date).Year]].`,
            work: R`اسم ملف فيه التاريخ، أو مسار فيه اسم الجهاز، كله بيتكتب كده في سطر واحد.`,
          },
          desc: R`لما تحتاج ناتج أمر **كقيمة** جوه أمر تاني، بتلفّه بأقواس. وفيه شكلين:

[[( )]] قوسين عاديين: «نفّذ اللي جوايا الأول، وخد الناتج». بتستخدمها في أي مكان بتاخد قيمة: [[(Get-Date).Year]] و [[Remove-Item (Get-ChildItem *.tmp)]].

[[$( )]] (دولار وقوسين): نفس الفكرة بالظبط، بس **جوه نص بين علامتين تنصيص مزدوجة**. [["النهارده $(Get-Date -Format 'yyyy-MM-dd')"]].

القاعدة البسيطة: جوه النص استخدم [[$( )]]، وبره النص [[( )]].

و [[( )]] كمان ضرورية قبل النقطة: [[(Get-Date).Year]] شغالة، لكن [[Get-Date.Year]] هتدوّر على أمر اسمه [[Get-Date.Year]].

وفيه شكل تالت بتقابله: [[@( )]] معناها «خلي الناتج قايمة دايمًا»، حتى لو عنصر واحد أو مفيش. مفيدة قبل [[.Count]].

وخد بالك: ده **مش** الـ pipeline. الـ pipeline ([[|]]) بيمرّر العناصر واحد واحد لأمر تاني؛ الأقواس بتاخد **الناتج كله كقيمة** وتحطه مكانها. لما الأمر التاني بياخد الحاجة كـ parameter، استخدم الأقواس؛ لما بياخدها من الـ pipeline، استخدم [[|]].`,
          example: R`(Get-Date).Year
$count = (Get-ChildItem C:\Windows -File).Count
"files in C:\Windows = $count"
"Today is $(Get-Date -Format 'yyyy-MM-dd') and there are $count files"
@(Get-ChildItem *.nothing).Count`,
          try: R`اطبع اسم أطول ملف في [[C:\Windows]] في جملة واحدة. تلميح: [[(Get-ChildItem C:\Windows -File | Sort-Object Length -Descending)[0].Name]]، وحطها جوه نص بـ [[$( )]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اطبع [["v $PSVersionTable.PSVersion"]] وبعدين [["v $($PSVersionTable.PSVersion)"]].`, done: R`الأول بيطبع اسم نوع وبعده [[.PSVersion]] كنص ([[System.Management.Automation.PSVersionHashTable.PSVersion]] في 7، و [[System.Collections.Hashtable.PSVersion]] في 5.1). والتاني بيطبع رقم النسخة نفسه.`, sol: R`~~~powershell
"v $PSVersionTable.PSVersion"
"v $($PSVersionTable.PSVersion)"
~~~

~~~text الناتج (PowerShell 7.7)
v System.Management.Automation.PSVersionHashTable.PSVersion
v 7.7.1
~~~

~~~text الناتج (PowerShell 5.1)
v System.Collections.Hashtable.PSVersion
v 5.1.26100.10248
~~~

**ليه:** جوه [[" "]]، PowerShell بيفك **اسم المتغير بس** ([[$PSVersionTable]]) ويقف عند أول حرف مش من الاسم. فحوّل الـ hashtable لنص (اسم نوعه)، و [[.PSVersion]] فضلت كلام عادي. [[$( )]] بيقوله «شغّل اللي جوه كله وحط الناتج»، فالخاصية اتقرت فعلًا.

**الغلطة الشائعة:** تفتكر إن السطر الأول «اشتغل» لأنه طبع حاجة طويلة. أي نص فيه اسم نوع ([[System.]]...) جوه رسالة = خاصية اتقرت غلط.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** اعمل اسم فولدر باك أب: [["backup_$env:COMPUTERNAME_$(Get-Date -Format yyyy-MM-dd)"]]. اسم الجهاز فين؟`, done: R`الناتج [[backup_]] وبعده التاريخ على طول، واسم الجهاز اختفى، لأن [[_]] جزء من اسم المتغير فـ PowerShell قرا [[$env:COMPUTERNAME_]] (متغير مش موجود). والتصليح [[$__{env:COMPUTERNAME}]] أو [[$($env:COMPUTERNAME)]]، وبعده اسم الجهاز بيظهر.`, sol: R`~~~powershell
"backup_$env:COMPUTERNAME_$(Get-Date -Format yyyy-MM-dd)"
"backup_$__{env:COMPUTERNAME}_$(Get-Date -Format yyyy-MM-dd)"
"backup_$($env:COMPUTERNAME)_$(Get-Date -Format yyyy-MM-dd)"
~~~

~~~text الناتج (7.7 و 5.1، جهاز اسمه LAB-PC)
backup_2026-12-23
backup_LAB-PC_2026-12-23
backup_LAB-PC_2026-12-23
~~~

**ليه اختفى:** [[_]] حرف مسموح في أسماء المتغيرات، فـ PowerShell قرا الاسم لحد آخر حرف ينفع: [[$env:COMPUTERNAME_]]. متغير بالاسم ده مش موجود، فاتحط مكانه نص فاضي من غير ولا error.

**التصليحين:** [[$__{env:COMPUTERNAME}]] (القوسين المعووجين بيحددوا الاسم بالظبط)، أو [[$($env:COMPUTERNAME)]] (شغّل وحط الناتج). الاتنين طلّعوا اسم الجهاز.

**الغلطة الشائعة:** متاخدش بالك لأن الاسم «شكله» صح ([[backup_2026-12-23]])، وتلاقي بعد أسبوع إن كل الأجهزة بتكتب في نفس الفولدر.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** سطر واحد بيطبع: «فيه N ملف أكبر من 1MB في C:\Windows\System32، وأكبرهم X». كل الأرقام من [[$( )]] جوه نص واحد.`, done: R`الرقم بيساوي [[(Get-ChildItem C:\Windows\System32 -File | Where-Object Length -gt 1MB).Count]] لو شغّلته لوحده، والاسم هو أول واحد بعد [[Sort-Object Length -Descending]]. ولو غيّرت الحد لـ [[10GB]] السطر بيطبع ٠ ومبيقعش.`, sol: R`~~~powershell
$dir = 'C:\Windows\System32'
"فيه $(@(Get-ChildItem $dir -File | Where-Object Length -gt 1MB).Count) ملف أكبر من 1MB في $dir، وأكبرهم $((Get-ChildItem $dir -File | Sort-Object Length -Descending | Select-Object -First 1).Name)"
"check: " + (Get-ChildItem $dir -File | Where-Object Length -gt 1MB).Count
"فيه $(@(Get-ChildItem $dir -File | Where-Object Length -gt 10GB).Count) ملف أكبر من 10GB"
~~~

~~~text الناتج (7.7 و 5.1، الأرقام بتختلف من جهاز لجهاز)
فيه 461 ملف أكبر من 1MB في C:\Windows\System32، وأكبرهم MRT.exe
check: 461
فيه 0 ملف أكبر من 10GB
~~~

**ليه كده:** كل [[$( )]] جوه النص بيشغّل pipeline كامل ويحط ناتجه. و [[@( )]] حوالين العدّ عشان لو مفيش ولا ملف ([[10GB]]) [[.Count]] يرجّع [[0]] مش لا شيء، فالسطر طبع «فيه 0» ومقعش. وسطر [[check]] بيعدّ لوحده نفس العدد، فالرقمين [[461]] = [[461]].

**الغلطة الشائعة:** تحط الأسطر الطويلة دي في سكربت تقرا منه بعدين. لو الـ pipeline تقيل (هنا بيلف على System32 مرتين)، احسبه مرة في متغير وحط المتغير في النص.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** في فولدر فيه ملف txt واحد بس: [[$a = (Get-ChildItem *.txt)]] و [[$b = @(Get-ChildItem *.txt)]]. اطبع [[.GetType().Name]] لكل واحد، وبعدين نفس الحاجة على [[*.nope]] اللي مفيهوش ولا ملف.`, done: R`[[$a]] نوعه [[FileInfo]] (object واحد مش لستة) و [[$b]] نوعه [[Object[]]]، والـ Count في الاتنين [[1]]. وعلى [[*.nope]] الأقواس العادية رجّعت [[$null]] و [[@( )]] رجّعت لستة فاضية Count بتاعها [[0]]. فلما تحتاج لستة دايمًا (عشان [[foreach]] أو [[[0] ]])، استخدم [[@( )]].`, sol: R`~~~powershell
'x' | Set-Content one.txt
$a = (Get-ChildItem *.txt)
$b = @(Get-ChildItem *.txt)
'a: ' + $a.GetType().Name + ' count=' + $a.Count
'b: ' + $b.GetType().Name + ' count=' + $b.Count
$a = (Get-ChildItem *.nope)
$b = @(Get-ChildItem *.nope)
'a null: ' + ($null -eq $a)
'b: ' + $b.GetType().Name + ' count=' + $b.Count
~~~

~~~text الناتج (7.7 و 5.1)
a: FileInfo count=1
b: Object[] count=1
a null: True
b: Object[] count=0
~~~

**ليه كده:** [[( )]] بترجّع اللي طلع زي ما هو: ملف واحد = object واحد ([[FileInfo]])، ومفيش = [[$null]]. [[@( )]] بتلف أي ناتج في array دايمًا: واحد = array فيها عنصر، ومفيش = array فاضية. و [[.Count]] على [[FileInfo]] رجّع [[1]] لأن PowerShell بيدّي أي object خاصية [[Count]] بـ ١ عشان السكربتات متقعش.

**ليه يفرق:** [[$a[0]]] على ملف واحد شغال صدفة، لكن [[$a.GetType().Name]] بيقولك إنه مش لستة، ولو عملت [[$a += $x]] هتلاقي سلوك مختلف. ومع [[$null]]: [[foreach ($f in $a)]] بيلف صفر مرات صح، لكن [[$a.Count]] في 5.1 القديمة كان بيرجّع لا شيء.

**الغلطة الشائعة:** [[if ($files.Count -gt 1)]] بعد [[$files = (Get-ChildItem ...)]]: اكتبها [[@( )]] وانت مرتاح.` },
            { lvl: 'سريع', t: R`**مسألة:** سطر واحد بيطبع «فيه N ملف txt، حجمهم M bytes» والرقمين من [[$( )]] جوه نفس النص.`, done: R`السطر زي [["فيه $(@(Get-ChildItem *.txt).Count) ملف txt، حجمهم $((Get-ChildItem *.txt | Measure-Object Length -Sum).Sum) bytes"]]، والرقمين بيساووا ناتج كل أمر لو شغّلته لوحده، ولو مفيش ملفات بيطبع ٠ ومبيقعش.`, sol: R`~~~powershell
'hello' | Set-Content a.txt; 'world!!' | Set-Content b.txt
"فيه $(@(Get-ChildItem *.txt).Count) ملف txt، حجمهم $((Get-ChildItem *.txt | Measure-Object Length -Sum).Sum) bytes"
Remove-Item *.txt
"فيه $(@(Get-ChildItem *.txt).Count) ملف txt، حجمهم $([int](Get-ChildItem *.txt | Measure-Object Length -Sum).Sum) bytes"
~~~

~~~text الناتج (7.7 و 5.1)
فيه 2 ملف txt، حجمهم 16 bytes
فيه 0 ملف txt، حجمهم 0 bytes
~~~

**ليه كده:** [[hello]] = ٥ حروف + سطر جديد (CR LF) = ٧، و [[world!!]] = ٧ + ٢ = ٩، فالمجموع [[16]]. و [[Measure-Object Length -Sum]] بيجمع خاصية [[Length]].

**حالة مفيش ملفات:** [[Measure-Object]] على لا شيء بيرجّع [[Sum]] فاضية، والنص كان هيطبع «حجمهم  bytes» بمسافتين. [[[int]]] حوّل الفاضي لـ [[0]]. والعدّ [[@( ).Count]] = [[0]] من غير error.

**الغلطة الشائعة:** تنسى إن الحجم فيه السطر الجديد، فتحسب [[hello]] ٥ bytes وتستغرب الرقم.` },
          ],
          sol: R`~~~powershell
"أكبر ملف: $((Get-ChildItem C:\Windows -File | Sort-Object Length -Descending)[0].Name)"
~~~

~~~text الناتج (اتشغّل فعلًا: ويندوز 11، PowerShell 7.7)
أكبر ملف: explorer.exe
~~~

**نفكها من جوه لبرة:**

1. [[Get-ChildItem C:\Windows -File]] هات الملفات.
2. [[| Sort-Object Length -Descending]] رتّبهم بالحجم من الأكبر.
3. [[( ... )]] الأقواس عشان ناخد الناتج كله كقايمة.
4. [[[0]]] أول عنصر = الأكبر.
5. [[.Name]] اسمه.
6. [[$( ... )]] عشان كل ده يتحسب جوه النص.

لاحظ قوسين مع بعض في الأول: [[$((]]. الأولاني بتاع [[$( )]] والتاني بتاع [[( )]] اللي حوالين الـ pipeline.`,
          deep: {
            why: R`عمر ما هتكتب أمر لوحده. هتحتاج تحط اسم ملف طلع من أمر جوه أمر تاني، أو تحط رقم في رسالة، أو تاخد خاصية من ناتج. الأقواس هي اللي بتوصّل.`,
            how: R`**الفرق بين التلاتة:**

| الشكل | فين | بيعمل إيه |
|---|---|---|
| [[( )]] | بره النص | نفّذ وخد الناتج كقيمة |
| [[$( )]] | جوه [[" "]] | نفّذ وحط الناتج في النص |
| [[@( )]] | الاتنين | نفّذ وخد الناتج **كقايمة دايمًا** |

**ليه [[$( )]] مش [[( )]] جوه النص؟**

جوه [[" "]]، PowerShell بيفسّر [[$name]] بس (متغير بسيط). لو كتبت [["$(Get-Date)"]] من غير الدولار، هيطبع الكلام زي ما هو. والدولار هو اللي بيقول «اللي جوه الأقواس دي كود، نفّذه».

~~~powershell
"السنة $(Get-Date).Year"      # غلط: بيطبع التاريخ كامل وبعده .Year
"السنة $((Get-Date).Year)"    # صح
~~~

**و [[' ']] (تنصيص مفرد) مش بتفسّر أي حاجة:**

~~~powershell
'السنة $(Get-Date)'   # بيطبع الكلام حرفيًا
~~~

**[[@( )]] امتى بتلزم:**

~~~powershell
(Get-ChildItem *.nothing).Count     # فاضي، مش 0
@(Get-ChildItem *.nothing).Count    # 0
~~~

لو الأمر مرجّعش حاجة، [[( )]] بترجّع [[$null]] و [[$null.Count]] مش بيدّي ٠ في 5.1. و [[@( )]] بتضمن إن الناتج قايمة، فـ [[.Count]] شغالة دايمًا. (في PowerShell 7 الاتنين بيدّوا ٠، بس [[@( )]] أأمن لو الكود هيشتغل على 5.1 كمان.)

**الأقواس مقابل الـ pipeline:**

~~~powershell
Remove-Item (Get-ChildItem *.tmp)       # الأقواس: الناتج كله كـ parameter
Get-ChildItem *.tmp | Remove-Item       # الـ pipeline: واحد واحد
~~~

الاتنين شغالين، بس التاني أحسن على الكتير: بيمشي عنصر عنصر من غير ما يستنى القايمة كلها تتجمّع في الذاكرة.

**والقاعدة العملية:** لو الأمر التاني بياخد الحاجة في [[-Parameter]]، استخدم الأقواس. لو بياخدها من الـ pipeline، استخدم [[|]].`,
            when: "كل ما تحتاج قيمة من أمر داخل أمر تاني، أو خاصية من ناتج، أو رقم في رسالة.",
            mistakes: R`[[Get-Date.Year]] من غير أقواس: PowerShell هيدوّر على أمر بالاسم ده.

و [["$(Get-Date).Year"]] بالأقواس في المكان الغلط: هتطبع التاريخ كامل وبعده النص [[.Year]].

و [[' ']] بدل [[" "]] فمفيش أي تفسير.

وتفتكر إن [[( )]] و [[|]] نفس الحاجة. الأقواس بتجمّع الناتج كله في الذاكرة الأول؛ على ١٠٠ ألف ملف ده فرق حقيقي.`
          },
          teach: R`## الفكرة

الأقواس بتقول لـ PowerShell: «نفّذ ده الأول، وحط ناتجه مكانه». هنشوف التلات أشكال وفين كل واحد.

الناتج كله من PowerShell 7.7 على ويندوز 11.

---

## ١. [[( )]]: خد الناتج كقيمة

~~~powershell
(Get-Date).Year
~~~

~~~text الناتج (اتشغّل فعلًا)
2026
~~~

### ليه الأقواس لازمة؟

~~~powershell
Get-Date.Year
~~~

~~~text الناتج (اتشغّل فعلًا)
Get-Date.Year: The term 'Get-Date.Year' is not recognized as a name of a cmdlet, function,
script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

من غير الأقواس، PowerShell قرا [[Get-Date.Year]] كـ **اسم أمر واحد**. الأقواس بتفصل: «نفّذ [[Get-Date]]، وبعدين خد [[.Year]] من الناتج».

| الترتيب | اللي بيحصل |
|---|---|
| ١ | [[Get-Date]] بيتنفذ، بيرجّع object تاريخ |
| ٢ | [[.Year]] بتاخد خاصية السنة منه |

---

## ٢. [[( )]] عشان تاخد رقم في متغير

~~~powershell
$count = (Get-ChildItem C:\Windows -File).Count
"files in C:\Windows = $count"
~~~

~~~text الناتج (اتشغّل فعلًا)
files in C:\Windows = 30
~~~

| الحتة | معناها |
|---|---|
| [[Get-ChildItem C:\Windows -File]] | الملفات بس، من غير الفولدرات |
| [[( )]] | خد الناتج كله كقايمة |
| [[.Count]] | عددهم |
| [[$count = ]] | خزّنه |
| [["... $count"]] | جوه النص، [[$count]] متغير بسيط فبيتفسّر لوحده |

> لاحظ إن [[$count]] جوه النص اشتغلت **من غير** [[$( )]]. المتغير البسيط بيتفسّر لوحده؛ الـ [[$( )]] بتلزم للكود.

---

## ٣. [[$( )]]: جوه النص

~~~powershell
"Today is $(Get-Date -Format 'yyyy-MM-dd') and there are $count files"
~~~

~~~text الناتج (اتشغّل فعلًا)
Today is 2026-12-23 and there are 30 files
~~~

### ليه [[$( )]] مش [[( )]]؟

جوه [[" "]]، PowerShell بيفسّر **المتغيرات البسيطة بس**. عشان يفسّر **كود**، لازم تقوله بـ [[$( )]].

~~~powershell
"بدون دولار: (Get-Date -Format 'yyyy-MM-dd')"
~~~

~~~text الناتج (اتشغّل فعلًا)
بدون دولار: (Get-Date -Format 'yyyy-MM-dd')
~~~

طبعها كلام عادي.

### الفخ الشهير

~~~powershell
"السنة $(Get-Date).Year"
~~~

~~~text الناتج (اتشغّل فعلًا)
السنة 12/23/2026 16:27:32.Year
~~~

**إيه اللي حصل؟** [[$( )]] قفلت بعد [[Get-Date]]، فاتحسب التاريخ كله، و [[.Year]] فضلت نص عادي.

**الصح:**

~~~powershell
"السنة $((Get-Date).Year)"
~~~

~~~text الناتج (اتشغّل فعلًا)
السنة 2026
~~~

القوسين الجوّانيين للأمر والنقطة، والدولار + القوسين البرّانيين عشان النص.

---

## ٤. التنصيص المفرد مبيفسّرش

~~~powershell
'النهارده $(Get-Date -Format yyyy-MM-dd)'
~~~

~~~text الناتج (اتشغّل فعلًا)
النهارده $(Get-Date -Format yyyy-MM-dd)
~~~

| علامة التنصيص | بتفسّر |
|---|---|
| [[" "]] | المتغيرات و [[$( )]] والـ backtick |
| [[' ']] | **ولا حاجة**، كل حرف زي ما هو |

ودي مفيدة لما يكون في النص دولارات حقيقية (زي باسورد أو regex).

---

## ٥. [[@( )]]: اضمن إنها قايمة

~~~powershell
@(Get-ChildItem *.nothing).Count
~~~

~~~text الناتج (اتشغّل فعلًا)
0
~~~

مفيش ملفات بالاسم ده، و [[@( )]] خلّت الناتج **قايمة فاضية**، فـ [[.Count]] طلعت ٠.

من غير [[@( )]] في PowerShell 5.1 الناتج بيبقى [[$null]] و [[.Count]] مش بترد ٠، فالشرط [[if ($x.Count -eq 0)]] بيفشل. في PowerShell 7 الاتنين بيدّوا ٠، بس [[@( )]] أأمن لو الكود هيشتغل على الاتنين.

**نفس المشكلة في الاتجاه التاني:**

~~~powershell
$files = Get-ChildItem C:\Windows\win.ini
$files.Count
~~~

لو رجع ملف **واحد**، [[$files]] مش قايمة، هو الملف نفسه. و [[foreach]] عليه بتشتغل مرة واحدة (كويس)، لكن [[.Count]] ممكن تلخبط. [[@( )]] بتحسم الموضوع.

---

## ٦. الأقواس مقابل الـ pipeline

الاتنين بيوصّلوا ناتج لأمر، بس بطريقتين:

~~~powershell
Remove-Item (Get-ChildItem *.tmp) -WhatIf
~~~

~~~powershell
Get-ChildItem *.tmp | Remove-Item -WhatIf
~~~

| | الأقواس | الـ pipeline |
|---|---|---|
| إزاي بيوصّل | الناتج كله **كقيمة** في parameter | عنصر عنصر |
| الذاكرة | بيجمّع الكل الأول | بيمشي واحد واحد |
| على ١٠٠ ألف ملف | بطيء وبياكل ذاكرة | يبدأ على طول |
| امتى تستخدمه | الأمر عايز قيمة في [[-Parameter]] | الأمر بياخد من الـ pipeline |

**القاعدة:** لو الأمر التاني بيدعم الـ pipeline، استخدم [[|]].

---

## ٧. مثال مركّب: نفكه من جوه لبرة

~~~powershell
"أكبر ملف: $((Get-ChildItem C:\Windows -File | Sort-Object Length -Descending)[0].Name)"
~~~

~~~text الناتج (اتشغّل فعلًا)
أكبر ملف: explorer.exe
~~~

~~~text نفكها طبقة طبقة
Get-ChildItem C:\Windows -File                               ← ١. هات الملفات
... | Sort-Object Length -Descending                         ← ٢. رتّب بالحجم، الأكبر الأول
( ... )                                                       ← ٣. خد الناتج كقايمة
( ... )[0]                                                    ← ٤. أول واحد
( ... )[0].Name                                               ← ٥. اسمه
"أكبر ملف: $( ... )"                                          ← ٦. حطه في نص
~~~

القوسين المتلاصقين في [[$((]] مش غلطة: الأول بتاع [[$( )]] والتاني بتاع [[( )]].

---

## الخلاصة

| الشكل | فين | ليه |
|---|---|---|
| [[( )]] | بره النص | نفّذ وخد الناتج كقيمة، ولازمة قبل النقطة |
| [[$( )]] | جوه [[" "]] | عشان الكود يتنفّذ جوه النص |
| [[@( )]] | الاتنين | يضمن إن الناتج قايمة، فـ [[.Count]] و [[foreach]] يشتغلوا |
| [[" "]] | — | بتفسّر المتغيرات و [[$( )]] |
| [[' ']] | — | مبتفسّرش حاجة |

- [[Get-Date.Year]] غلط؛ [[(Get-Date).Year]] صح.
- [["$(Get-Date).Year"]] فخ؛ [["$((Get-Date).Year)"]] صح.
- الأقواس بتجمّع الناتج كله، و [[|]] بيمشي عنصر عنصر. على الكتير استخدم الـ pipeline.`,
          lines: [
            R`[[Get-Date]] بيرجّع object تاريخ، والأقواس بتخلي الأمر يتنفذ الأول وبعدين [[.Year]] تاخد الخاصية من النتيجة، فيطلع رقم السنة. من غير الأقواس، [[Get-Date.Year]] هيتفهم كاسم أمر غريب مش موجود.`,
            R`[[Get-ChildItem C:\Windows -File]] بيرجّع ملفات الفولدر ده بس (من غير الفولدرات اللي جواه)، والأقواس بتخلي النتيجة كلها تبقى قايمة نسأل عليها [[.Count]]، والرقم بيتحفظ في [[$count]] عشان نستخدمه في السطور الجاية.`,
            R`جوه [[" "]] المتغير البسيط زي [[$count]] بيتبدّل بقيمته لوحده. ده بيشتغل للمتغير بس؛ لو عايز خاصية زي [[$x.Count]] أو أمر لازم [[$( )]] زي السطر اللي بعده. وبين [[' ']] مفيش أي تبديل خالص.`,
            R`[[$( )]] جوه النص بيشغّل الكود اللي جواه ويحط ناتجه مكانه: هنا [[Get-Date -Format 'yyyy-MM-dd']] بيرجّع تاريخ النهارده كنص. التنصيص المفرد جواه عشان ميقفلش النص المزدوج اللي بره، و [[$count]] في نفس النص بيتبدّل عادي.`,
            R`[[*.nothing]] مش هيلاقي ولا ملف، و [[@( )]] بتضمن إن الناتج array دايمًا (فاضية هنا) فـ [[.Count]] بترد 0. من غيرها النتيجة [[$null]]، وده برضه بيدّي 0 في العادي، بس تحت [[Set-StrictMode -Version Latest]] بيرمي error إن [[Count]] مش موجودة (اتجرب)، ومع ملف واحد بيرجّع object مش array.`
          ]
        },

        {
          cmd: "-and و -or مقابل && و ||",
          pre: ["ps/عوامل المقارنة", "ps/if / switch"],
          ref: [
            { t: "Microsoft Learn: about_Logical_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_logical_operators" },
            { t: "Microsoft Learn: about_Pipeline_Chain_Operators", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipeline_chain_operators" },
            { t: "Microsoft Learn: about_Operator_Precedence", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_operator_precedence" },
            { t: "Microsoft Learn: about_Redirection", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_redirection" },
          ],
          title: "اتنين شبه بعض وبيعملوا حاجتين مختلفتين",
          learn: R`الفرق اللي بيوقّع الناس: [[-and]] بتقارن قيم، و [[&&]] بتوصّل أوامر.`,
          out: R`متكتبش شرط بيدّي نتيجة غلط من غير ما يحذّرك.`,
          use: {
            prog: R`[[if (($a -gt 50) && ($b -lt 3))]] **بتشتغل** في PowerShell 7 وبتدخل الشرط غلط، لأن الناتج قايمة من عنصرين و [[if]] بيعتبر أي قايمة فيها عناصر True. ده أخطر من error.`,
            cs: R`الدرس العام: نوع القيمة اللي بترجع من تعبير مش دايمًا اللي متوقعه، والـ truthiness هي أكبر مصدر للباگات الصامتة.`,
          },
          desc: R`دي أكتر حاجة بتلخبط اللي جاي من bash: [[&&]] و [[-and]] **مش** نفس الحاجة في PowerShell.

[[&&]] و [[||]] بيربطوا **أوامر**: «شغّل ده، وبعدين شغّل ده لو الأول نجح».
[[-and]] و [[-or]] بيجمّعوا **شروط**: «لو الاتنين صح» — وبيرجّعوا [[True]] أو [[False]]، مش بيشغّلوا حاجة.

يعني:
[[cmd1 && cmd2]] = نفّذ، وبعدين نفّذ.
[[($a -gt 5) -and ($b -lt 3)]] = قيمة واحدة: True أو False.

ومعاهم [[-not]] (أو [[!]]) للعكس، و [[-xor]] لـ «واحد بس منهم صح».

وفيه نسخ bitwise للأرقام: [[-band]] و [[-bor]] و [[-bxor]] و [[-bnot]]، دي بتشتغل على البِتّات مش على صح/غلط.

وفي PowerShell المقارنات كلها كلمات بشرطة مش رموز: [[-eq]] بدل [[==]] و [[-gt]] بدل [[>]] و [[-ne]] بدل [[!=]]. السبب إن [[>]] و [[<]] محجوزين للكتابة في ملف (redirection) زي bash.

**وأخطر غلطة:** [[if ($a > 5)]] مش بتقارن — دي بتكتب قيمة [[$a]] في ملف اسمه [[5]]!`,
          example: R`$a = 10; $b = 2
($a -gt 5) -and ($b -lt 3)
($a -gt 50) -or ($b -lt 3)
-not ($a -eq 10)
if (($a -gt 5) -and ($b -lt 3)) { "الاتنين صح" }`,
          flag: "danger",
          try: R`احسب: [[(5 -gt 3) -and (2 -gt 7)]] هتطلّع إيه؟ وبعدين جرّب [[1 -eq 1 -and 2 -eq 2]] من غير أقواس وشوف هل بتشتغل.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[$true -or (Get-Item C:\nope)]]، وبعدين بدّل الترتيب: [[(Get-Item C:\nope) -or $true]].`, done: R`الأولى بتطبع True من غير ولا error، لأن [[-or]] لقى الأول True فمبصّش على التاني. التانية بتطبع error أحمر الأول وبعده True، لأن [[Get-Item]] اتنفّذ.`, sol: R`~~~powershell
$true -or (Get-Item C:\nope)
'---'
(Get-Item C:\nope) -or $true
~~~

~~~text الناتج (PowerShell 7.7)
True
---
Get-Item: Cannot find path 'C:\nope' because it does not exist.
True
~~~

**في 5.1:** نفس الكلام، والخطأ بالشكل الطويل.

**ليه كده:** [[-or]] بيقيّم من الشمال، ولو لقى أول طرف True خلاص النتيجة True، فمبيشغّلش التاني أصلًا (short-circuit). في الأولى [[Get-Item]] عمره ما اتشغّل. في التانية [[Get-Item]] هو الأول، فاتشغّل وطلّع error، وناتجه فاضي (False)، فراح للتاني [[$true]].

**الغلطة الشائعة:** تحط أمر ليه أثر (بيمسح أو بيكتب) في الطرف التاني من [[-or]] وتفتكر إنه دايمًا بيتنفّذ.` },
            { lvl: 'تطبيق', t: R`**مسألة:** شرط «الملف موجود وحجمه أكبر من 1KB»: [[(Test-Path $f) -and ((Get-Item $f).Length -gt 1KB)]]. جرّبه على ملف مش موجود، وملف صغير، وملف 2KB.`, done: R`التلات حالات: False من غير ولا error (الـ [[-and]] وقف عند أول False)، و False، و True.`, sol: R`~~~powershell
'x' | Set-Content small.txt
Set-Content big.txt ('x' * 2048) -NoNewline
foreach ($f in 'missing.txt', 'small.txt', 'big.txt') {
    "{0,-12} {1}" -f $f, ((Test-Path $f) -and ((Get-Item $f).Length -gt 1KB))
}
~~~

~~~text الناتج (7.7 و 5.1)
missing.txt  False
small.txt    False
big.txt      True
~~~

**ليه مفيش error:** في [[missing.txt]]، [[Test-Path]] رجّع False، و [[-and]] وقف عند أول False من غير ما يشغّل [[Get-Item]]. لو كتبتها بالعكس ([[((Get-Item $f).Length -gt 1KB) -and (Test-Path $f)]]) هيطلع error أحمر للملف المش موجود. فالترتيب هنا هو الحماية: الشرط الرخيص اللي بيحمي الأول.

**[[-NoNewline]]:** عشان الحجم يبقى 2048 بالظبط من غير سطر جديد. و [[small.txt]] حرف واحد (٣ bytes بالسطر الجديد).

**الغلطة الشائعة:** تنسى الأقواس حوالين كل أمر جوه الشرط: [[Test-Path $f -and ...]] بيقع (التمرين التالت).` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** سطر bash بيقول «لو a.txt و b.txt موجودين اطبع both». اكتبه في PowerShell بـ [[-and]] جوه [[if]]، وقارنه بـ [[Test-Path a.txt && Test-Path b.txt && 'both']].`, done: R`جرّب الأربع حالات (الاتنين موجودين، واحد بس، التاني بس، ولا واحد): نسخة [[-and]] بتطبع both مرة واحدة بس. ونسخة [[&&]] بتطبع both في الأربعة، لأن [[Test-Path]] عمره ما بيفشل، بيرد True أو False وخلاص.`, sol: R`~~~powershell
$cases = @(@('a.txt', 'b.txt'), @('a.txt'), @('b.txt'), @())
foreach ($c in $cases) {
    Remove-Item a.txt, b.txt -ErrorAction SilentlyContinue
    foreach ($n in $c) { 'x' | Set-Content $n }
    $label = if ($c.Count) { $c -join '+' } else { 'none' }
    $and = if ((Test-Path a.txt) -and (Test-Path b.txt)) { 'both' } else { '-' }
    $chain = Test-Path a.txt && Test-Path b.txt && 'both'
    "{0,-12} -and: {1,-5} &&: {2}" -f $label, $and, ($chain -join ',')
}
~~~

~~~text الناتج (PowerShell 7.7)
a.txt+b.txt  -and: both  &&: True,True,both
a.txt        -and: -     &&: True,False,both
b.txt        -and: -     &&: False,True,both
none         -and: -     &&: False,False,both
~~~

**ليه [[&&]] غلط هنا:** [[&&]] بيسأل «الأمر نجح؟» مش «رجّع True؟». و [[Test-Path]] **بينجح دايمًا**: شغلته يرد بآه أو لأ، وده نجاح في الحالتين. فالسلسلة كملت للآخر في الأربع حالات وطبعت [[both]]، ومعاها كمان ناتج كل [[Test-Path]] ([[True,False]]...). أما [[-and]] بيقارن القيم نفسها، فـ [[both]] طلعت مرة واحدة بس.

**القاعدة:** سؤال «صح ولا غلط» = [[-and]] و [[-or]] جوه [[if]]. سؤال «الأمر اشتغل ولا وقع» = [[&&]] و [[||]].

**في 5.1:** الملف كله بيترفض بسبب [[&&]]، ونسخة [[-and]] لوحدها بتطلّع نفس العمود الأول.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[if (Test-Path a.txt -and Test-Path b.txt) { 'both' }]] بيقع. اقرا الرسالة وصلّحه.`, done: R`الرسالة [[A parameter cannot be found that matches parameter name 'and'.]]: من غير أقواس [[-and]] اتقرت parameter لـ Test-Path. والتصليح [[if ((Test-Path a.txt) -and (Test-Path b.txt)) { 'both' }]]، كل أمر جوه قوسين. في 7 و 5.1.`, sol: R`~~~powershell
'x' | Set-Content a.txt; 'y' | Set-Content b.txt
if (Test-Path a.txt -and Test-Path b.txt) { 'both' }
if ((Test-Path a.txt) -and (Test-Path b.txt)) { 'both' }
~~~

~~~text الناتج (PowerShell 7.7)
Test-Path: A parameter cannot be found that matches parameter name 'and'.
both
~~~

**في 5.1:** نفس الرسالة بالشكل الطويل ([[NamedParameterNotFound]]) وبعدها [[both]].

**ليه:** من غير أقواس، كل اللي بعد [[Test-Path]] arguments ليه: [[a.txt]] و [[-and]] و [[Test-Path]] و [[b.txt]]. و [[-and]] شكلها زي parameter (بتبدأ بشرطة)، فـ [[Test-Path]] دوّر على parameter اسمه [[and]] وملقاش. القوسين بيقفلوا كل أمر لوحده ويخلّوا ناتجه قيمة، وبعدها [[-and]] بيبقى عامل بين قيمتين.

**الغلطة الشائعة:** تحط قوس واحد حوالين الشرط كله ([[(Test-Path a.txt -and Test-Path b.txt)]]): نفس المشكلة، لأن الأمر لسه شايف [[-and]] جوه arguments بتاعته.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** اكتب لزميل ٣ سطور تفرّق بين [[-and]]/[[-or]] و [[&&]]/[[||]]: بيشتغلوا على إيه (قيم ولا أوامر)، وبيحكموا بإيه (True/False ولا نجح/فشل)، وفي أنهي نسخة. ومع كل سطر مثال من التمارين اللي فوق.`, done: R`الشرح فيه إن [[-and]] و [[-or]] عوامل على قيم جوه expression وموجودين في كل النسخ، و [[&&]] و [[||]] بين أوامر وبيبصّوا على نجاح الأمر و 7 بس، وإن الاتنين بيقفوا بدري (short-circuit)، ومثال [[Test-Path]] اللي بيرجّع False من غير ما يفشل.`, sol: R`~~~powershell
$a = 10; $b = 2
($a -gt 5) -and ($b -lt 3)
cmd /c exit 0 && 'cmd succeeded'
Test-Path C:\nope && 'Test-Path "succeeded" even with False'
~~~

~~~text الناتج (PowerShell 7.7)
True
cmd succeeded
False
Test-Path "succeeded" even with False
~~~

**الشرح لزميلك (إجابة نموذجية):**

1. [[-and]] و [[-or]] **عوامل على قيم** جوه expression: بيحسبوا True/False من القيم ([[($a -gt 5) -and ($b -lt 3)]] = True). موجودين في كل النسخ.
2. [[&&]] و [[||]] **بين أوامر**: بيبصّوا على الأمر نجح ولا فشل (exit code صفر، أو cmdlet من غير error)، مش على اللي طبعه. 7 بس، و 5.1 بيرفض الملف.
3. الاتنين بيقفوا بدري (short-circuit)، بس على حاجات مختلفة. ومثال الفرق: [[Test-Path C:\nope]] طبع False ومع ذلك [[&&]] كمّل، لأن [[Test-Path]] نجح في إنه يرد.

**الغلطة الشائعة:** تنقل سطر bash فيه [[test -f a && echo yes]] حرف بحرف لـ [[Test-Path a && 'yes']]: في bash [[test]] بيفشل فعلًا لما الملف مش موجود، في PowerShell [[Test-Path]] مبيفشلش.` },
          ],
          sol: R`~~~text الناتج (اتشغّل فعلًا: PowerShell 7.7)
PS> (5 -gt 3) -and (2 -gt 7)
False

PS> 1 -eq 1 -and 2 -eq 2
True
~~~

**الأولى:** [[5 -gt 3]] صح، و [[2 -gt 7]] غلط، و [[-and]] محتاجة الاتنين صح → [[False]].

**التانية اشتغلت من غير أقواس** لأن [[-eq]] أولويتها أعلى من [[-and]]، فـ PowerShell قراها [[(1 -eq 1) -and (2 -eq 2)]].

**بس اكتب الأقواس برضه.** مش كل الحالات بتطلع زي ما تتوقع، وده بيبوّظ في حالات زي:

~~~powershell
$x = 5
-not $x -eq 5
~~~

~~~text الناتج
False
~~~

ليه؟ لأن [[-not]] أولويتها أعلى، فاتقرت [[(-not $x) -eq 5]] يعني [[$false -eq 5]] = [[False]]. المقصود كان [[-not ($x -eq 5)]] اللي برضه [[False]] هنا، بس بالصدفة. غيّر [[$x]] لـ ٧ وهتشوف الفرق: الأولى [[False]] والتانية [[True]].`,
          deep: {
            why: R`لو جاي من bash أو C، دماغك هتكتب [[&&]] في مكان [[-and]] و [[==]] في مكان [[-eq]]. الأول هيدّيك سلوك غريب، والتاني ممكن **يكتب ملف** من غير ما تاخد بالك.`,
            how: R`**الفرق الجوهري:**

| | بيربط | بيرجّع | بيستخدم فين |
|---|---|---|---|
| [[&&]] [[\|\|]] | أوامر | ناتج الأمر | بين أمرين |
| [[-and]] [[-or]] | قيم True/False | [[True]]/[[False]] | جوه [[if]] و [[Where-Object]] |

**كل عوامل المنطق:**

| العامل | معناه |
|---|---|
| [[-and]] | [[True]] بس لو الاتنين صح |
| [[-or]] | واحد على الأقل صح |
| [[-not]] أو [[!]] | بيقلب القيمة: [[True]] تبقى [[False]] والعكس |
| [[-xor]] | واحد بس صح (مش الاتنين) |

**وكل عوامل المقارنة:**

| العامل | معناه | البديل الغلط |
|---|---|---|
| [[-eq]] | يساوي | [[==]] |
| [[-ne]] | لا يساوي | [[!=]] |
| [[-gt]] [[-ge]] | أكبر / أكبر أو يساوي | [[>]] [[>=]] |
| [[-lt]] [[-le]] | أصغر / أصغر أو يساوي | [[<]] [[<=]] |
| [[-like]] | مطابقة بالنجمة | — |
| [[-match]] | مطابقة regex | — |
| [[-contains]] | القايمة فيها القيمة دي | — |
| [[-in]] | القيمة دي في القايمة | — |

**ليه مش رموز؟** لأن [[>]] و [[>>]] و [[<]] في PowerShell (زي bash) للكتابة في ملف. فـ [[if ($a > 5)]] مبتقارنش: بتكتب [[$a]] في ملف اسمه [[5]] في الفولدر اللي انت فيه، والشرط بيبقى على ناتج الكتابة.

**الـ short-circuit:** [[-and]] مبتحسبش الطرف التاني لو الأول [[False]]، و [[-or]] مبتحسبوش لو الأول [[True]]. فده آمن:

~~~powershell
if ($path -and (Test-Path $path)) { ... }
~~~

لو [[$path]] فاضي، [[Test-Path]] مش هيتنفّذ أصلًا.

**الأولوية:** المقارنة ([[-eq]]) أعلى من [[-and]]، و [[-not]] أعلى من الاتنين. **اكتب الأقواس دايمًا** بدل ما تحفظ الترتيب.`,
            when: "[[-and]] و [[-or]] جوه [[if]] و [[while]] و [[Where-Object]]. و [[&&]] بين أمرين في الترمنال.",
            mistakes: R`[[if ($a > 5)]]: بتعمل ملف اسمه [[5]]. دي أخطر غلطة في الدرس.

و [[if ($a && $b)]]: في PowerShell 7 دي **بتشتغل** وبتدّي نتيجة غلط من غير أي تنبيه (شوف «الشرح خطوة بخطوة»)، وفي 5.1 رمز مش معروف. جوه [[if]] اكتب [[-and]].

و [[-not $x -eq 5]] من غير أقواس: بتتقري [[(-not $x) -eq 5]].

و [[$null -ne $x]] مقابل [[$x -ne $null]]: الترتيب بيفرق لما [[$x]] تبقى قايمة. الصح تحط [[$null]] على الشمال.`
          },
          teach: R`## الفكرة

[[&&]] بتربط **أوامر**، و [[-and]] بتجمّع **شروط**. الاتنين بيترجموا «و» بالعربي، وده سبب اللخبطة. هنفرّق بينهم بالناتج الحقيقي.

PowerShell 7.7 على ويندوز 11.

---

## ١. التعريف في سطرين

~~~powershell
cmd /c exit 0 && Write-Output "اتنفّذ"
~~~

~~~text الناتج (اتشغّل فعلًا)
اتنفّذ
~~~

ده **شغّل أمر، وبعدين شغّل أمر تاني**.

~~~powershell
$a = 10; $b = 2
($a -gt 5) -and ($b -lt 3)
~~~

~~~text الناتج (اتشغّل فعلًا)
True
~~~

ده **حَسَب قيمة**. مشغّلش أي أمر، طلّع [[True]].

| | [[&&]] | [[-and]] |
|---|---|---|
| على الشمال والـيمين | أوامر | قيم True/False |
| بيرجّع | ناتج الأمر التاني | [[True]] أو [[False]] |
| مكانه | بين أمرين | جوه [[if]] و [[Where-Object]] |

---

## ٢. [[-and]]: الاتنين لازم صح

~~~powershell
$a = 10; $b = 2
($a -gt 5) -and ($b -lt 3)
~~~

~~~text الناتج (اتشغّل فعلًا)
True
~~~

| الطرف | الحساب | الناتج |
|---|---|---|
| [[$a -gt 5]] | 10 أكبر من 5؟ | [[True]] |
| [[$b -lt 3]] | 2 أصغر من 3؟ | [[True]] |
| [[-and]] | الاتنين True؟ | **[[True]]** |

---

## ٣. [[-or]]: واحد يكفي

~~~powershell
($a -gt 50) -or ($b -lt 3)
~~~

~~~text الناتج (اتشغّل فعلًا)
True
~~~

| الطرف | الناتج |
|---|---|
| [[$a -gt 50]] | [[False]] (10 مش أكبر من 50) |
| [[$b -lt 3]] | [[True]] (2 أصغر من 3) |
| [[-or]] | **[[True]]**، لأن طرف واحد صح كفاية |

---

## ٤. [[-not]]: اعكس

~~~powershell
-not ($a -eq 10)
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

[[$a -eq 10]] = [[True]]، و [[-not]] قلبتها.

و [[!]] نفس الحاجة بالظبط:

~~~powershell
!($a -eq 10)
~~~

~~~text الناتج (اتشغّل فعلًا)
False
~~~

---

## ٥. في [[if]]

~~~powershell
if (($a -gt 5) -and ($b -lt 3)) { "الاتنين صح" }
~~~

~~~text الناتج (اتشغّل فعلًا)
الاتنين صح
~~~

ودي مكان [[-and]] الطبيعي.

### ولو كتبت [[&&]] هنا؟ (الفخ الحقيقي)

هنا الخطر: PowerShell 7 **مش** هيرمي error. هيشتغل، ويدّيك إجابة **غلط**.

~~~powershell
$a = 10; $b = 2
if (($a -gt 50) -and ($b -lt 3)) { "ENTERED" } else { "not entered" }
if (($a -gt 50) && ($b -lt 3))   { "ENTERED" } else { "not entered" }
~~~

~~~text الناتج (اتشغّل فعلًا)
not entered
ENTERED
~~~

**نفس الشرط، ونتيجتين مختلفتين.** و [[-and]] هي الصح.

### ليه؟

~~~powershell
($a -gt 50) -and ($b -lt 3)
($a -gt 50) && ($b -lt 3)
~~~

~~~text الناتج (اتشغّل فعلًا)
False
False
True
~~~

- [[-and]] طلّعت **قيمة واحدة**: [[False]]. وده الصح.
- [[&&]] طلّعت **سطرين**: [[False]] وبعدها [[True]].

السبب إن [[($a -gt 50)]] **نجح** كأمر (طبع [[False]])، فـ [[&&]] شغّلت الطرف التاني اللي طبع [[True]]. فالناتج النهائي قايمة من عنصرين، و [[if]] بيعتبر أي قايمة فيها عناصر = [[True]].

~~~text المقارنة
-and  →  False                    →  if شاف False   →  مدخلش ✔
&&    →  @(False, True)           →  if شاف قايمة   →  دخل    ✘
~~~

**الخلاصة: جوه [[if]] استخدم [[-and]] دايمًا.** [[&&]] جواه مش غلط نحوي، وده اللي بيخليها خطر: مفيش رسالة تنبهك.

---

## ٦. أخطر غلطة في PowerShell كله

~~~powershell
$a = 10
if ($a > 5) { "أكبر" }
~~~

~~~text الناتج (اتشغّل فعلًا)
~~~

**مطبعش حاجة، ومفيش أي رسالة خطأ.** والأسوأ: حصل حاجة تانية خالص.

~~~text
$a > 5
 │   └── اسم ملف
 └────── اكتب قيمة $a فيه
~~~

[[>]] في PowerShell **مش مقارنة**، دي كتابة في ملف. فالسطر ده:

1. عمل ملف اسمه [[5]] (من غير امتداد) في الفولدر اللي انت فيه.
2. كتب فيه [[10]].
3. الكتابة مبترجّعش حاجة، فالشرط بقى فاضي يعني [[False]]، وعشان كده [[{ "أكبر" }]] متنفّذش.

يعني السطر فشل **في صمت** وساب وراه ملف.

### نتأكد

~~~powershell
Get-ChildItem 5
Get-Content 5
~~~

~~~text الناتج (اتشغّل فعلًا)
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---          10/28/2026 12:14 AM              4 5

10
~~~

**ملف اسمه [[5]] فعلًا، وجواه [[10]].**

| تكتب | اللي بيحصل |
|---|---|
| [[if ($a > 5)]] | **بيعمل ملف اسمه 5** وجواه قيمة [[$a]]، والشرط مبيقارنش حاجة |
| [[if ($a -gt 5)]] | بيقارن فعلًا: هل [[$a]] أكبر من 5 |

عشان كده كل المقارنات في PowerShell كلمات بشرطة: الرموز [[>]] و [[<]] محجوزة للملفات.

---

## ٧. Short-circuit: الطرف التاني مش دايمًا بيتحسب

~~~powershell
$path = ""
if ($path -and (Test-Path $path)) { "موجود" } else { "مفيش مسار" }
~~~

~~~text الناتج (اتشغّل فعلًا)
مفيش مسار
~~~

[[$path]] فاضي ([[False]])، فـ [[-and]] مكمّلتش و [[Test-Path]] **متنفّذش أصلًا**. ودي حماية مجانية: بتحط الشرط الرخيص الأول والغالي بعده.

نفس الفكرة مع [[-or]]: لو الأول [[True]]، التاني مش بيتحسب.

---

## ٨. الأولوية: ليه تكتب الأقواس

~~~powershell
1 -eq 1 -and 2 -eq 2
~~~

~~~text الناتج (اتشغّل فعلًا)
True
~~~

اشتغلت من غير أقواس لأن [[-eq]] أولويتها أعلى من [[-and]].

**بس:**

~~~powershell
$x = 7
-not $x -eq 5
-not ($x -eq 5)
~~~

~~~text الناتج (اتشغّل فعلًا)
False
True
~~~

**سطرين مختلفين في النتيجة!**

- الأول: [[-not]] أولويتها أعلى، فاتقرى [[(-not $x) -eq 5]] = [[$false -eq 5]] = [[False]].
- التاني: اللي انت قاصده فعلًا = [[True]] (لأن 7 مش 5).

**القاعدة: اكتب الأقواس حوالين كل مقارنة.** أرخص من إنك تحفظ جدول الأولويات.

---

## ٩. جدول: من bash لـ PowerShell

| في bash / C | في PowerShell | ملاحظة |
|---|---|---|
| [[&&]] بين أوامر | [[&&]] | نفس الحاجة (PowerShell 7+) |
| [[&&]] جوه شرط | [[-and]] | **مختلف** |
| [[\|\|]] جوه شرط | [[-or]] | **مختلف** |
| [[!]] | [[-not]] أو [[!]] | الاتنين شغالين |
| [[==]] | [[-eq]] | |
| [[!=]] | [[-ne]] | |
| [[>]] | [[-gt]] | [[>]] **بتكتب ملف** |
| [[<]] | [[-lt]] | |
| [[>=]] [[<=]] | [[-ge]] [[-le]] | |

---

## الخلاصة

- [[&&]] / [[||]] بيربطوا **أوامر**. [[-and]] / [[-or]] بيجمّعوا **شروط** ويرجّعوا True/False.
- جوه [[if]] استخدم [[-and]]؛ [[&&]] هناك ParserError.
- كل المقارنات كلمات بشرطة: [[-eq]] و [[-gt]] و [[-ne]].
- [[if ($a > 5)]] **بتعمل ملف اسمه 5**. دي الغلطة اللي لازم تفتكرها.
- [[-and]] و [[-or]] بيعملوا short-circuit، فحط الشرط الرخيص الأول.
- اكتب الأقواس حوالين كل مقارنة بدل ما تعتمد على الأولوية.`,
          lines: [
            R`بيعمل متغيرين على نفس السطر ([[;]] بتفصل الأمرين): [[$a]] بـ 10 و [[$b]] بـ 2، عشان نجرّب عليهم كل العوامل اللي جاية ونعرف الناتج المفروض يطلع إيه قبل ما نشغّل.`,
            R`[[-gt]] يعني أكبر من و [[-lt]] أصغر من، وكل مقارنة بين قوسين بتطلع [[True]] أو [[False]]. [[-and]] بترجّع [[True]] بس لو الاتنين [[True]]، وهنا 10 أكبر من 5 و 2 أصغر من 3 فالناتج [[True]]. الأقواس بتخلي كل مقارنة تتحسب لوحدها الأول فالكلام يبقى واضح.`,
            R`[[-or]] بترجّع [[True]] لو واحد على الأقل [[True]]: 10 مش أكبر من 50 ([[False]]) بس 2 أصغر من 3 ([[True]])، فالناتج [[True]]. ولو الأول طلع [[True]] PowerShell مش بيحسب التاني أصلًا.`,
            R`[[-not]] بتقلب الناتج: [[$a -eq 10]] [[True]] فالناتج [[False]]. الأقواس لازمة: من غيرها [[-not]] بتتطبق على [[$a]] لوحده الأول وبعدين المقارنة، فتاخد نتيجة مش اللي قصدك. و [[!]] اختصار لـ [[-not]].`,
            R`جوه [[if]] ده المكان الطبيعي لـ [[-and]]: الشرط كله بين قوسين الـ [[if]]، وجواه كل مقارنة في قوسين، ولو الاتنين صح النص بيتطبع. أما [[&&]] فمكانها بين أوامر كاملة بتحكم على نجاحها، مش جوه شرط بيقارن قيم.`
          ]
        }
      ]
    }
]);
