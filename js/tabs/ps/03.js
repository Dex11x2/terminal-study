// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "ملفات وفولدرات",
      l: 1,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`هيكل مشروع في ٣ سطور`, what: R`[[New-Item -ItemType Directory src, public, tests -Force]]، وبعدين ملفات [[README.md]] و [[.env]] و [[src\index.js]]، بس كل ملف يتعمل بس لو [[Test-Path]] قال False (عشان [[New-Item -Force]] على ملف موجود بيفضّيه). من دروس «اعمل ملف أو فولدر» و «الملف ده موجود؟».`, done: R`تكتب حاجة في [[README.md]]، وتشغّل السطور تاني: مفيش ولا error، و [[(Get-Item README.md).Length]] لسه زي ما هو مش صفر.`, sol: R`**هتشوف إيه:** هيكل مشروع بيتعمل مرة، والتشغيل التاني مبيلمسش الملفات اللي فيها كلام.

~~~powershell scaffold.ps1
New-Item -ItemType Directory src, public, tests -Force | Out-Null
foreach ($f in 'README.md', '.env', 'src\index.js') {
    if (-not (Test-Path $f)) { New-Item $f | Out-Null }
}
~~~

~~~powershell التجربة
.\scaffold.ps1
'# my app' | Set-Content README.md
.\scaffold.ps1
(Get-Item README.md).Length
Get-ChildItem -Recurse -Name -Force
~~~

~~~text الناتج (7.7 و 5.1)
10
public
src
tests
.env
README.md
src\index.js
~~~

**ليه كده:** الفولدرات آمنة مع [[-Force]] (مبيمسحش اللي جواها)، بس الملفات لأ، فكل ملف بيعدّي على [[Test-Path]] الأول. طول [[README.md]] فضل [[10]] (‏[[# my app]] + سطر جديد) بعد التشغيل التاني. والـ [[| Out-Null]] بيخفي جدول [[New-Item]] عشان الناتج يبقى نضيف.

الغلطة الشائعة: [[New-Item README.md, .env, src\index.js -Force]] في سطر واحد: شكله أنضف، بس بيفضّي README كل مرة.` },
        { lvl: 'صغير', t: R`باك أب للـ config قبل ما تلعب فيه`, what: R`قبل أي تعديل في [[.env]] انسخه لاسم فيه التاريخ: [[Copy-Item .env ".env.bak-$(Get-Date -Format yyyyMMdd)"]]. من درس «انسخ» و «بيانات ملف واحد».`, done: R`فيه ملف اسمه بيخلص بتاريخ النهارده، و [[(Get-Item .env).Length]] بيساوي [[Length]] بتاع النسخة بالظبط.`, sol: R`**هتشوف إيه:** نسخة من [[.env]] باسم فيه التاريخ، وبنفس الحجم بالظبط.

~~~powershell
Copy-Item .env ".env.bak-$(Get-Date -Format yyyyMMdd)"
Get-ChildItem .env* -Force -Name
(Get-Item .env -Force).Length
(Get-Item ".env.bak-$(Get-Date -Format yyyyMMdd)" -Force).Length
~~~

~~~text الناتج (يوم ٢٣ ديسمبر، 7.7 و 5.1)
.env
.env.bak-20261223
20
20
~~~

**ليه:** نفس فكرة تمرين النسخة بالتاريخ. والمقارنة بالحجم أسرع تأكيد إن النسخة كاملة. الأقوى منها مقارنة البصمة: [[(Get-FileHash .env).Hash -eq (Get-FileHash .env.bak-20261223).Hash]] (وحدة «ضغط وهاش»). و [[-Force]] مع [[Get-Item]] عشان لو [[.env]] متخبّي في مشروعك.

**فخ:** النسخة دي فيها أسرارك زي [[.env]] بالظبط. لو المشروع git، اتأكد إن [[.gitignore]] فيه [[.env*]] مش [[.env]] بس، وإلا النسخة هتترفع.` },
        { lvl: 'متوسط', t: R`منظّف فولدر التحميلات`, what: R`فولدر تجريبي فيه ١٠ ملفات بامتدادات مختلفة (pdf و png و zip و txt). اعمل فولدر لكل نوع، وانقل كل نوع بـ [[Move-Item *.pdf docs\]] وهكذا، وكل أمر نقل جرّبه بـ [[-WhatIf]] الأول. من دروس «اعمل» و «انقل» و «امسح» (الـ WhatIf).`, done: R`[[Get-ChildItem -File]] في الجذر مبيرجّعش حاجة، و [[(Get-ChildItem -Recurse -File).Count]] لسه ١٠ زي ما كان (مفيش ملف ضاع).`, sol: R`**هتشوف إيه:** ١٠ ملفات اتوزعوا على ٤ فولدرات، والعدد قبل وبعد ١٠.

~~~powershell organize.ps1
$map = @{ pdf = 'docs'; png = 'images'; zip = 'archives'; txt = 'text' }
foreach ($ext in $map.Keys) { New-Item -ItemType Directory $map[$ext] -Force | Out-Null }
foreach ($ext in $map.Keys) { Move-Item "*.$ext" "$($map[$ext])\" -WhatIf }   # الأول
foreach ($ext in $map.Keys) { Move-Item "*.$ext" "$($map[$ext])\" }           # بجد
"root: $((Get-ChildItem -File).Count)  all: $((Get-ChildItem -Recurse -File).Count)"
~~~

~~~text الناتج (سطور الـ WhatIf بتاعة pdf، والنتيجة، 7.7 و 5.1)
What if: Performing the operation "Move File" on target "Item: C:\Users\student\lab\q2\bill.pdf Destination: C:\Users\student\lab\q2\docs\bill.pdf".
What if: Performing the operation "Move File" on target "Item: C:\Users\student\lab\q2\cv.pdf Destination: C:\Users\student\lab\q2\docs\cv.pdf".
What if: Performing the operation "Move File" on target "Item: C:\Users\student\lab\q2\scan.pdf Destination: C:\Users\student\lab\q2\docs\scan.pdf".
root: 0  all: 10
archives old.zip,tools.zip
docs     bill.pdf,cv.pdf,scan.pdf
images   logo.png,shot.png
text     list.txt,notes.txt,todo.txt
~~~

**ليه كده:** الـ hashtable بيربط كل امتداد بفولدره، فإضافة نوع جديد سطر واحد بدل أمر نقل جديد. سطر الـ What if بيوريك المصدر والهدف الاتنين، فتتأكد إن الهدف فولدر مش اسم ملف. والعدّ في الآخر هو الدليل إن مفيش ملف ضاع.

**فخ حقيقي:** لو مفيش ولا ملف بالامتداد ده، [[Move-Item *.zip archives\]] مبيعملش حاجة ومبيطلّعش error (اتجرّب في 7 و 5.1). يعني لو كتبت الامتداد غلط ([[pfd]] بدل [[pdf]]) السكربت هيعدّي ساكت والملفات هتفضل مكانها. عشان كده العدّ في الآخر ([[root: 0]]) هو اللي بيكشف ده.` },
        { lvl: 'متوسط', t: R`سلّة محذوفات بتاعتك`, what: R`بدل [[Remove-Item]]، انقل اللي عايز تمسحه لفولدر جوه [[.trash]] اسمه تاريخ النهارده بـ [[Move-Item]]. وبعدين أمر تاني بيمسح بس فولدرات [[.trash]] اللي [[LastWriteTime]] بتاعها أقدم من ٧ أيام، بـ [[-WhatIf]] الأول. من دروس «انقل» و «امسح» و «بيانات ملف واحد».`, done: R`بعد «المسح» [[Test-Path]] على المكان القديم False وعلى [[.trash]] True، وتقدر ترجّع الملف بـ Move-Item. ولو غيّرت [[LastWriteTime]] لفولدر لتاريخ قديم، أمر التنضيف بيمسحه هو بس.`, sol: R`**هتشوف إيه:** «امسح» بينقل لـ [[.trash\<تاريخ>]]، و «نضّف» بيمسح الأيام القديمة بس، وتقدر ترجّع أي ملف.

~~~powershell trash.ps1
function Remove-ToTrash([Parameter(Mandatory)][string]$Path) {
    $day = Join-Path $PSScriptRoot ('.trash\' + (Get-Date -Format yyyy-MM-dd))
    New-Item -ItemType Directory $day -Force | Out-Null
    Move-Item -LiteralPath $Path -Destination $day -ErrorAction Stop
    "moved $Path -> .trash\$(Split-Path $day -Leaf)"
}
function Clear-Trash([int]$Days = 7, [switch]$WhatIf) {
    $cut = (Get-Date).AddDays(-$Days)
    Get-ChildItem (Join-Path $PSScriptRoot '.trash') -Directory -ErrorAction SilentlyContinue |
        Where-Object LastWriteTime -lt $cut |
        Remove-Item -Recurse -Force -WhatIf:$WhatIf
}
~~~

~~~powershell التجربة
. .\trash.ps1
'draft' | Set-Content draft.txt
Remove-ToTrash draft.txt
New-Item -ItemType Directory .trash\2026-01-01 -Force | Out-Null
(Get-Item .trash\2026-01-01).LastWriteTime = '2026-01-01'   # فولدر قديم للتجربة
Clear-Trash -WhatIf
Clear-Trash
(Get-ChildItem .trash -Directory).Name
Move-Item ".trash\$(Get-Date -Format yyyy-MM-dd)\draft.txt" .   # ترجيع
~~~

~~~text الناتج (7.7 و 5.1)
moved draft.txt -> .trash\2026-12-23
What if: Performing the operation "Remove Directory" on target "C:\Users\student\lab\q3\.trash\2026-01-01".
2026-12-23
~~~

**كل حتة بتعمل إيه:**
- [[-LiteralPath]] في النقل: اسم فيه [[[1]]] ميتلخبطش.
- [[Clear-Trash]] بيفلتر بـ [[LastWriteTime]] أقدم من [[$cut]]، فبيمسح الفولدر القديم بس، وفولدر النهارده فضل.
- [[-WhatIf:$WhatIf]]: بيعدّي الـ switch بتاع الدالة للـ [[Remove-Item]] نفسه.
- [[. .\trash.ps1]] بيحمّل الدالتين في النافذة (dot-sourcing).

**غلطة ممكن تقع فيها:** تاريخ الفولدر بيتغيّر لما تحط فيه ملف جديد. فلو «مسحت» ملف النهارده في فولدر قديم، هيبقى جديد تاني. هنا مفيش مشكلة لأن كل يوم ليه فولدر باسمه. وأسامي الملفات المكررة في نفس اليوم: [[Move-Item]] هيرفض التاني بـ error، وده أحسن من إنه يكتب فوق الأول.` },
        { lvl: 'كبير', t: R`سكربت تجهيز مشروع جديد`, what: R`سكربت [[new-project.ps1]] بيعمل الهيكل كله (src و public و tests)، وبيعمل [[.env]] من [[.env.example]] بس لو [[.env]] مش موجود، و [[README.md]] فيه اسم المشروع بس لو مش موجود. كل خطوة بتكتب سطر في [[setup.log]] بـ [[>>]] فيه الوقت وعملت إيه أو «موجود قبل كده». والسكربت بيبدأ بـ [[Push-Location]] وبيخلص بـ [[Pop-Location]]. بيجمع الوحدة دي مع «التنقل».`, done: R`تشغّله مرتين ورا بعض: التانية مفيهاش ولا error، ومفيش ملف اتكتب فوقه (عدّلت حاجة في [[.env]] بعد الأولى ولقيتها لسه موجودة)، و [[setup.log]] فيه سطور التشغيلتين والتانية كلها «موجود»، وانت رجعت للفولدر اللي بدأت منه.`, ext: R`خليه ياخد اسم المشروع ونوعه (node أو python) ويعمل هيكل مختلف لكل نوع، ويعمل [[git init]] و [[.gitignore]] لو مش موجودين، وزوّد [[-WhatIf]] بيطبع اللي هيتعمل من غير ما يعمله.`, sol: R`**هتشوف إيه:** سكربت بيجهّز مشروع، والتشغيل التاني بيقول «موجود قبل كده» لكل حاجة ومبيلمسش تعديلاتك.

~~~powershell new-project.ps1
# new-project.ps1: بيجهّز مشروع، وتشغيله مرتين آمن
param([string]$Path = '.', [string]$Name = (Split-Path (Resolve-Path $Path) -Leaf))
Push-Location $Path -ErrorAction Stop
try {
    function Log($msg) { '{0:yyyy-MM-dd HH:mm:ss} {1}' -f (Get-Date), $msg >> setup.log; $msg }
    foreach ($d in 'src', 'public', 'tests') {
        if (Test-Path $d -PathType Container) { Log "$d\ موجود قبل كده" }
        else { New-Item -ItemType Directory $d | Out-Null; Log "$d\ اتعمل" }
    }
    if (Test-Path .env) { Log '.env موجود قبل كده' }
    elseif (Test-Path .env.example) { Copy-Item .env.example .env; Log '.env اتعمل من .env.example' }
    else { Log '.env.example مش موجود، اتخطّيت .env' }
    if (Test-Path README.md) { Log 'README.md موجود قبل كده' }
    else { "# $Name" | Set-Content README.md -Encoding utf8; Log 'README.md اتعمل' }
}
finally { Pop-Location }
~~~

~~~powershell التجربة
.\new-project.ps1 -Path myapp
'PORT=4000' | Set-Content myapp\.env      # تعديل بين التشغيلتين
.\new-project.ps1 -Path myapp
Get-Content myapp\.env
(Get-Content myapp\setup.log -Encoding utf8).Count
~~~

~~~text الناتج (7.7 و 5.1)
src\ اتعمل
public\ اتعمل
tests\ اتعمل
.env اتعمل من .env.example
README.md اتعمل
src\ موجود قبل كده
public\ موجود قبل كده
tests\ موجود قبل كده
.env موجود قبل كده
README.md موجود قبل كده
PORT=4000
10
~~~

**ترتيب البناء:**
1. الهيكل الأول من غير لوج، وجرّبته مرتين.
2. بعدين دالة [[Log]] بتكتب السطر في [[setup.log]] بـ [[>>]] (إضافة للآخر) وكمان بترجّعه للشاشة.
3. بعدين [[Push-Location]] في الأول و [[Pop-Location]] في [[finally]]، و [[-ErrorAction Stop]] عشان مسار غلط يوقف كل حاجة.

**كل حتة مهمة:** [[Split-Path (Resolve-Path $Path) -Leaf]] بيطلّع اسم الفولدر كاسم افتراضي للمشروع ([[myapp]])، و [[Test-Path -PathType Container]] بيتأكد إنه فولدر فعلًا، و [[elseif]] بيفرّق بين «.env موجود» و «مفيش example نعمل منه». **غلطة حصلت:** لو حطيت [[setup.log]] جوه [[Log]] بمسار نسبي **قبل** [[Push-Location]]، اللوج كان هيتكتب في الفولدر اللي شغّلت منه مش في المشروع. **وفخ الترميز:** [[>>]] في 5.1 بيكتب UTF-16 لو الملف جديد، والعربي بيتقرا صح بـ [[Get-Content]]، بس [[notepad]] القديم أو أدوات تانية ممكن تعرضه غلط. لو هتقراه برّه PowerShell استخدم [[Add-Content -Encoding utf8]] بدل [[>>]].` },
        { lvl: 'فكرة', t: R`نظام الفولدرات بتاعك`, what: R`صمّم نظام ترتيب لملفاتك انت (مشاريع، وكورسات، وفواتير، وصور...) بقواعد واضحة: كل نوع يروح فين واسمه شكله إيه. وبعدين أوامر بتطبّق النظام ده على فولدر حقيقي من غير ما تمسح ولا ملف. انت اللي بتقرر القواعد.`, done: R`عندك ملف فيه القواعد، والأوامر اتجربت بـ [[-WhatIf]] الأول وبعدين بجد، وعدد الملفات قبل وبعد واحد.`, ext: R`لما توصل لوحدة الـ Pipeline، خلّي القواعد تتطبّق لوحدها بـ [[ForEach-Object]]، وبعد كده اعملها مهمة مجدولة كل أسبوع.`, sol: R`**نسخة نموذجية:** القواعد في hashtable مرتبة، والملف اللي مالوش قاعدة بيفضل مكانه.

~~~powershell sort-inbox.ps1
$rules = [ordered]@{
    'invoice-*' = 'finance\invoices'   # فواتير: invoice-<سنة>-<شهر>-<الجهة>.pdf
    'course-*'  = 'learning'           # كورسات
    'IMG_*'     = 'photos'             # صور الموبايل
    '*.docx'    = 'docs'
}
$before = (Get-ChildItem inbox -File -Recurse).Count
foreach ($pat in $rules.Keys) {
    $files = Get-ChildItem inbox -File -Filter $pat
    if ($files) {
        New-Item -ItemType Directory $rules[$pat] -Force | Out-Null
        $files | Move-Item -Destination $rules[$pat] -WhatIf   # شيل -WhatIf بعد ما تراجع
    }
}
"before=$before after=$((Get-ChildItem -File -Recurse).Count)"
~~~

~~~text الناتج بعد التشغيل بجد (٥ ملفات تجربة، 7.7 و 5.1)
before=5 after=5
.\docs\project-plan.docx
.\finance\invoices\invoice-2026-11-acme.pdf
.\inbox\random.bin
.\learning\course-ps-unit1.mp4
.\photos\IMG_20261201_101500.jpg
~~~

**ليه التصميم ده:** القواعد بيانات مش كود، فتعدّلها من غير ما تلمس الـ loop. [[[ordered]]] مهم: الترتيب بيحدد مين يكسب لو ملف بيطابق قاعدتين (أول قاعدة بتنقله والتانية مبتلاقيهوش). والملف المجهول ([[random.bin]]) فضل في [[inbox]] بدل ما يروح فولدر «متنوع» وتنساه. والعدّ قبل وبعد هو الضمان إن مفيش مسح، لأن السكربت مفيهوش ولا [[Remove-Item]] أصلًا.` },
      ],
      items: [
        {
          cmd: "New-Item",
          title: "اعمل ملف أو فولدر",
          desc: R`[[New-Item]] بيعمل ملف أو فولدر جديد، زي [[touch]] و [[mkdir]] في bash. الافتراضي ملف فاضي، ولو عايز فولدر لازم [[-ItemType Directory]]. واختصاراته [[ni]]، و [[mkdir]] (وده بيعمل فولدر على طول من غير ItemType).

[[lab\app\src]] مسار فيه فولدرات جوه بعض، و New-Item بيعمل كل الفولدرات اللي في السكة لوحده لو مش موجودة (زي [[mkdir -p]])، و [[-Force]] هنا بس بتمنع الـ error لو الفولدر موجود أصلًا (اتجرّب في 5.1 و 7). مع **ملف** الحكاية مختلفة: الفولدرات الناقصة مبتتعملش إلا بـ [[-Force]]. و [[-Value "PORT=3000"]] بيحط محتوى في الملف وهو بيتعمل. والأسامي اللي بتبدأ بنقطة زي [[.env]] عادية على ويندوز ومش مخفية.

تحذير: [[-Force]] مع ملف (مش فولدر) موجود بتفضّيه وتكتب فوقه من غير سؤال. ومن غير [[-Force]]، لو الملف موجود هيطلع error «already exists»، وده في صالحك. وكل New-Item بيطبع سطر بالحاجة اللي اتعملت، ففي السكربتات بيتكتب بعده [[| Out-Null]] عشان يخفيه.`,
          example: R`New-Item -ItemType Directory lab\app\src -Force
New-Item index.js
New-Item .env -Value "PORT=3000"
mkdir logs`,
          try: R`اعمل [[app\src]] و [[app\public]] وملف [[app\src\server.js]].`,
          practice: [
            { lvl: 'سريع', t: R`**ابني:** [[New-Item -ItemType Directory app\src, app\public -Force]] وبعدين [[New-Item app\src\server.js]]، وبعدين [[Get-ChildItem app -Recurse -Name]].`, done: R`بيطبع ٣ سطور: [[public]] و [[src]] و [[src\server.js]]. ولو شغّلت أول سطر تاني مبيطلعش error بسبب [[-Force]].`, sol: R`~~~powershell
New-Item -ItemType Directory app\src, app\public -Force
New-Item app\src\server.js
Get-ChildItem app -Recurse -Name
New-Item -ItemType Directory app\src, app\public -Force   # تاني: من غير error
~~~

~~~text الناتج (Get-ChildItem بس، 7.7 و 5.1)
public
src
src\server.js
~~~

**ليه:** [[New-Item]] بياخد لستة مسارات مفصولة بـ [[,]] فعمل الفولدرين في سطر، وعمل [[app]] نفسه لوحده لأنه مش موجود. [[-Force]] مع الفولدرات معناه «لو موجود سيبه وكمّل» من غير error ومن غير ما يمسح اللي جواه. [[New-Item]] من غير [[-ItemType]] بيعمل ملف فاضي. و [[-Name]] بيطبع المسارات نسبية ومترتبة أبجديًا.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[New-Item notes.txt]] مرتين ورا بعض، وبعدين [[New-Item logs\today.txt]] وفولدر [[logs]] مش موجود.`, done: R`التانية بتطلع [[The file '...\notes.txt' already exists.]]، والتالتة [[Could not find a part of the path]]. ومع [[-Force]] التالتة بتعمل الفولدر والملف.`, sol: R`~~~powershell
New-Item notes.txt
New-Item notes.txt
New-Item logs\today.txt
New-Item logs\today.txt -Force
Test-Path logs\today.txt
~~~

~~~text الناتج (الأخطاء، 7.7 و 5.1)
New-Item: The file 'C:\Users\student\lab\notes.txt' already exists.
New-Item: Could not find a part of the path 'C:\Users\student\lab\logs\today.txt'.
True
~~~

**ليه:** [[New-Item]] على ملف موجود بيرفض عشان ميكتبش فوقه بالغلط. ومن غير [[-Force]] مبيعملش فولدرات ناقصة في الطريق ([[logs]] مش موجود)، فالرسالة «جزء من المسار مش موجود». [[-Force]] عمل [[logs]] والملف مع بعض. بس خد بالك: نفس الـ [[-Force]] على ملف **موجود** بيفضّيه (التمرين الجاي).` },
            { lvl: 'تحدي', t: R`**مسألة:** [[New-Item keep.txt -Value 'important']]، وبعدين [[New-Item keep.txt -Force]]. بص على حجم الملف قبل وبعد. وبعدين اكتب سطر بيعمل الملف بس لو مش موجود.`, done: R`بعد [[-Force]] الملف بقى فاضي ([[(Get-Item keep.txt).Length]] بقى [[0]] في 7 و 5.1): الـ Force على ملف موجود بيكتب فوقه. والسطر الآمن [[if (-not (Test-Path keep.txt)) { New-Item keep.txt }]] مبيلمسش الملف لو موجود.`, sol: R`~~~powershell
New-Item keep.txt -Value 'important'
(Get-Item keep.txt).Length
New-Item keep.txt -Force
(Get-Item keep.txt).Length
# السطر الآمن:
if (-not (Test-Path keep.txt)) { New-Item keep.txt }
~~~

~~~text الناتج (الطول قبل وبعد، 7.7 و 5.1)
9
0
~~~

**ليه:** [[-Value]] بيكتب النص من غير سطر جديد في الآخر، فالطول [[9]] = حروف [[important]]. و [[-Force]] على ملف موجود عمل ملف جديد فاضي مكانه: الـ ٩ بايت راحوا من غير أي تحذير. السطر الآمن بيسأل [[Test-Path]] الأول، فلو الملف موجود مبيلمسوش (جرّبته بعد ما رجّعت المحتوى، والطول فضل [[9]]).` },
            { lvl: 'تطبيق', t: R`**أشكال:** اعمل هيكل موقع صغير بأقل عدد أوامر: [[site\css]] و [[site\js]] و [[site\img]]، وجواهم [[index.html]] في الجذر و [[css\style.css]] و [[js\app.js]]. واعرض الشكل بـ [[tree /f site]].`, done: R`[[(Get-ChildItem site -Recurse -File).Count]] بيرجّع [[3]] و [[(Get-ChildItem site -Recurse -Directory).Count]] بيرجّع [[3]]، والأوامر كلها سطرين: سطر للفولدرات بـ [[-Force]] وسطر للملفات (New-Item بياخد لستة مسارات).`, sol: R`~~~powershell
New-Item -ItemType Directory site\css, site\js, site\img -Force
New-Item site\index.html, site\css\style.css, site\js\app.js
(Get-ChildItem site -Recurse -File).Count
(Get-ChildItem site -Recurse -Directory).Count
tree /f site
~~~

~~~text الناتج (7.7 و 5.1)
3
3
C:\USERS\STUDENT\LAB\SITE
│   index.html
│
├───css
│       style.css
│
├───img
└───js
        app.js
~~~

**ليه:** سطرين بس: الفولدرات بـ [[-Force]] (و [[site]] نفسه اتعمل لوحده)، والملفات في لستة. لازم الفولدرات قبل الملفات، لأن [[New-Item]] من غير [[-Force]] مبيعملش فولدر ناقص. [[tree]] برنامج من CMD ([[tree.com]]) بيشتغل جوه PowerShell عادي، و [[/f]] بيعرض الملفات. وهو بيطبع المسار بحروف كبيرة، وده عادي.` },
            { lvl: 'سريع', t: R`**قارن وقيس:** [[mkdir]] و [[md]] و [[New-Item -ItemType Directory]]: اعرف كل واحد نوعه إيه بـ [[(Get-Command mkdir).CommandType]]، وجرّب كل واحد على مسار متداخل [[a\b\c]] مش موجود.`, done: R`[[mkdir]] نوعه [[Function]] و [[md]] نوعه [[Alias]]، والاتنين ومعاهم New-Item عملوا الفولدرات الوسطانية لوحدهم ([[Test-Path a\b\c]] بقى True) في 7 و 5.1، فمش محتاج تعمل كل مستوى لوحده.`, sol: R`~~~powershell
(Get-Command mkdir).CommandType
(Get-Command md).CommandType
(Get-Alias md).Definition
mkdir x1\b\c
md x2\b\c
New-Item -ItemType Directory x3\b\c
Test-Path x1\b\c, x2\b\c, x3\b\c
~~~

~~~text الناتج (7.7 و 5.1، من غير جداول الإنشاء)
Function
Alias
mkdir
True
True
True
~~~

**ليه:** [[mkdir]] في ويندوز function جاهزة جوه PowerShell بتنادي [[New-Item -ItemType Directory]]، و [[md]] alias بيشاور على [[mkdir]]. فالتلاتة في الآخر نفس الأمر، وكلهم بيعملوا المستويات الوسطانية ([[b]]) لوحدهم. (على لينكس [[mkdir]] هو البرنامج الأصلي، ومحتاج [[-p]] للمستويات.)` },
          ],
          deep: {
            why: R`أي مشروع أو سكربت بيبدأ بهيكل: فولدرات src و logs، وملفات .env و README. New-Item بيعمل الاتنين، ومع [[-Force]] بيعمل المسار كله مرة واحدة حتى لو جزء منه موجود، ومن غير ما يقع لو شغّلت السكربت تاني.`,
            how: R`[[-ItemType File]] لملف (وده الافتراضي) و [[-ItemType Directory]] لفولدر. ومع الفولدرات، New-Item بيعمل الفولدرات اللي في السكة لوحده حتى من غير [[-Force]] (جربتها في 5.1 و 7.6)، و [[-Force]] بس بيمنع الـ error لو الفولدر موجود.

مع الملفات الحكاية مختلفة: [[New-Item C:\projects\new\file.txt]] والـ new مش موجود بيفشل بـ «Could not find a part of the path»، و [[-Force]] هنا بيعمل الفولدرات الناقصة. بس [[-Force]] مع ملف موجود بيفضّيه ويكتب فوقه من غير سؤال، فاستخدمه بحذر.

[[-Value]] بيحط محتوى في الملف وهو بيتعمل. وكل New-Item بيطبع سطر بالحاجة اللي اتعملت، فلو مش عايزه في سكربت: [[| Out-Null]].`,
            when: "إعداد هيكل مشروع جديد. سكربتات بتعمل ملفات إعدادات.",
            mistakes: R`تنسى [[-ItemType Directory]] فيتعمل ملف فاضي اسمه src بدل فولدر، وبعدها أي حاجة تحاول تكتب جواه تفشل. أو تستخدم [[-Force]] على ملف فيه بيانات فتفضّيه. أو تعمل ملف في فولدر مش موجود من غير [[-Force]] فيطلع [[Could not find a part of the path]].`
          },
          teach: R`## الفكرة

[[New-Item]] بيعمل حاجة جديدة: ملف أو فولدر. المثال ٤ سطور، وكلهم اتجربوا في PowerShell 7.6 جوه فولدر تجارب (المسار اتختصر لـ [[C:\...\lab]]).

---

## ١. [[New-Item -ItemType Directory lab\app\src -Force]]

| الحتة | معناها |
|---|---|
| [[-ItemType Directory]] | النوع: فولدر. من غيره [[New-Item]] بيعمل ملف |
| [[lab\app\src]] | مسار نسبي: [[src]] جوه [[app]] جوه [[lab]]، محسوب من المكان اللي انت فيه |
| [[-Force]] | متطلعش error لو الفولدر موجود، فالسكربت يتشغّل كذا مرة. (الفولدرات اللي في السكة بتتعمل لوحدها مع [[-ItemType Directory]]؛ مع ملف، [[-Force]] هي اللي بتعملها) |

~~~text الناتج
    Directory: C:\...\lab\lab\app

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----           10/6/2026  9:37 AM                src
~~~

لاحظ [[lab\lab\app]]: أنا كنت واقف في [[lab]] أصلًا، فالمسار النسبي اتحسب من هناك وعمل [[lab]] تاني جوّاه. المسار النسبي دايمًا من مكانك الحالي.

والناتج بيعرض الحاجة **الأخيرة** اللي اتعملت ([[src]])، وفوقها [[Directory:]] الفولدر اللي هي فيه. وشغّلت نفس السطر تاني فطلع نفس الجدول من غير error، ودي فايدة [[-Force]] مع الفولدرات.

---

## ٢. [[New-Item index.js]]

من غير [[-ItemType]] الافتراضي ملف فاضي:

~~~text الناتج
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:37 AM              0 index.js
~~~

[[Length]] بـ 0: ملف فاضي. وتاني مرة نفس الأمر:

~~~text error
The file 'C:\...\lab\index.js' already exists.
~~~

وده كويس: مش بيكتب فوق ملفك.

---

## ٣. [[New-Item .env -Value "PORT=3000"]]

[[-Value]] المحتوى اللي يتكتب في الملف وهو بيتعمل.

~~~text الناتج
-a---           10/6/2026  9:37 AM              9 .env
~~~

[[Length]] بـ 9: عدد حروف [[PORT=3000]] بالظبط (كل حرف إنجليزي بايت واحد). و [[Get-Content .env]] طبع [[PORT=3000]].

### خطر [[-Force]] مع الملفات

جربت [[New-Item .env -Value "PORT=1" -Force]] على الملف الموجود: اتكتب فوقه وبقى [[PORT=1]] من غير أي سؤال. ولما عملت [[New-Item]] بـ [[-Force]] من غير [[-Value]] على ملف فيه كلام، الحجم بقى 0. يعني [[-Force]] مع الفولدر أمان، ومع الملف مسح.

---

## ٤. [[mkdir logs]]

[[mkdir]] في PowerShell function جاهزة بتنادي [[New-Item -ItemType Directory]]، فمش محتاج تكتب النوع:

~~~text الناتج
d----           10/6/2026  9:37 AM                logs
~~~

---

## غلطة شائعة: ملف في فولدر مش موجود

~~~powershell
New-Item x\y\z.txt
~~~

~~~text error
Could not find a part of the path 'C:\...\lab\x\y\z.txt'.
~~~

الفولدرات [[x]] و [[y]] مش موجودة. الحل: [[-Force]] (بيعمل الفولدرات اللي في السكة للملف كمان)، أو تعمل الفولدر الأول.

---

## ٥. ملف مؤقت باسم مضمون: [[New-TemporaryFile]]

~~~powershell
$tmp = New-TemporaryFile
$tmp.GetType().Name
$tmp.Extension
$tmp.DirectoryName -eq [IO.Path]::GetTempPath().TrimEnd('\')
$tmp.Length
Remove-Item $tmp
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
FileInfo
.tmp
True
0
~~~

[[New-TemporaryFile]] بيعمل ملف **فاضي** ([[Length]] = [[0]]) باسم عشوائي امتداده [[.tmp]] في فولدر الـ temp بتاع اليوزر، ويرجّعه كـ [[FileInfo]]. أحسن من إنك تختار اسم بنفسك ([[$env:TEMP\out.txt]]) لأن مفيش سكربتين هيكتبوا في نفس الملف. وامسحه بنفسك في الآخر ([[Remove-Item $tmp]]، والأحسن جوه [[finally]])، وإلا هيفضل في الـ temp.

---

## ٦. الفولدر لوحده والاسم لوحده: [[-Path]] مع [[-Name]]

~~~powershell
New-Item -Path . -Name 'reports' -ItemType Directory | Select-Object -ExpandProperty Name
New-Item -Path reports -Name 'jan.txt' -ItemType File -Value 'total: 5' | Select-Object -ExpandProperty FullName
Get-Content reports\jan.txt
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
reports
C:\Users\student\lab\reports\jan.txt
total: 5
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[New-Item -Path reports -Name 'jan.txt']] | [[-Path]] هنا الفولدر اللي هيتعمل جواه، و [[-Name]] اسم العنصر الجديد. النتيجة زي [[New-Item reports\jan.txt]] بالظبط | في سكربت الفولدر جاي من متغير والاسم من متغير تاني: [[New-Item -Path $outDir -Name "$day.txt"]] من غير ما تركّب المسار بإيدك |
| [[New-Item -Value 'total: 5']] | بيكتب المحتوى في الملف وهو بيتعمل | ملف إعدادات صغير في سطر واحد بدل [[New-Item]] وبعده [[Set-Content]] |

---

## الخلاصة

| عايز | اكتب | في bash |
|---|---|---|
| فولدر | [[New-Item -ItemType Directory اسم]] أو [[mkdir اسم]] | [[mkdir]] |
| فولدرات جوه بعض | [[... -Force]] | [[mkdir -p]] |
| ملف فاضي | [[New-Item اسم]] | [[touch]] |
| ملف بمحتوى | [[New-Item اسم -Value "..."]] | [[echo "..." > اسم]] |

- [[-Force]] على فولدر: آمن. على ملف موجود: بيفضّيه.
- في السكربت ضيف [[| Out-Null]] عشان الجدول ميتطبعش.`,
          lines: [
            R`[[-ItemType Directory]] يعني اعمل فولدر مش ملف، والمسار [[lab\app\src]] فيه ٣ مستويات، و New-Item بيعمل اللي ناقص منهم كله. [[-Force]] هنا فايدته إنه مبيطلعش error لو الفولدر موجود أصلًا، فتقدر تشغّل السطر كذا مرة بأمان (زي [[mkdir -p]]). من غيره، المرة التانية بتفشل بـ «already exists».`,
            R`من غير [[-ItemType]] الافتراضي ملف، فده بيعمل [[index.js]] فاضي في الفولدر الحالي، زي [[touch]]. بس على عكس touch: لو الملف موجود بيطلع error «already exists» ومبيلمسوش، ولو ضفت [[-Force]] بيفضّي محتواه من غير سؤال.`,
            R`[[-Value]] بيكتب المحتوى في الملف وهو بيتعمل، فـ [[.env]] بيتولد وجواه [[PORT=3000]] على طول من غير ما تحتاج [[Set-Content]]. المحتوى بيتكتب زي ما هو من غير سطر جديد في الآخر (الملف حجمه 9 بايت بالظبط).`,
            R`[[mkdir]] في PowerShell على ويندوز function جاهزة بتنادي [[New-Item -ItemType Directory]]، فبتعمل فولدر [[logs]] وبتطبع سطر بيه. ولو الفولدر موجود بتطلع error «already exists»، فضيف [[-Force]] لو عايز السطر يعدّي في الحالتين.`,
          ],
          sol: R`[[New-Item -ItemType Directory app\src, app\public -Force]] بيعمل الفولدرين (ويعمل [[app]] نفسه في السكة)، وبعدين [[New-Item app\src\server.js]]. كل أمر بيطبع جدول تحت [[Directory: C:\...\app\src]] فيه Mode و LastWriteTime و Length (صفر للملف الجديد) و Name.

لو عملت الملف قبل الفولدر هتشوف [[Could not find a part of the path '...\app\src\server.js']]، لأن New-Item مش بيعمل الفولدرات الناقصة للملف إلا بـ [[-Force]]. ولو شغّلت نفس الأمر مرتين: [[The file '...\server.js' already exists.]] وده في صالحك، أما لو ضفت [[-Force]] على ملف موجود فهيفضّيه من غير ما يسأل.`,
          solCode: R`New-Item -ItemType Directory app\src, app\public -Force
New-Item app\src\server.js
Get-ChildItem app -Recurse | Select-Object FullName`
        },
        {
          cmd: "Copy-Item",
          title: "انسخ",
          desc: R`[[Copy-Item]] بينسخ ملفات وفولدرات، زي [[cp]] في bash و [[copy]] في CMD، واختصاراته [[cp]] و [[copy]] و [[cpi]]. الشكل: المصدر الأول وبعدين الهدف. لو الهدف اسم ملف جديد بيتعمل بالاسم ده (زي [[.env.example]] لـ [[.env]])، ولو الهدف فولدر موجود، النسخة بتتحط جوّاه.

في السطر التاني [[*.js]] يعني كل الملفات اللي بتخلص بـ .js، و [[backup\]] بالـ [[\]] في الآخر بتوضح إن ده فولدر (ولازم يكون موجود قبلها). وفي السطر التالت [[-Recurse]] لازمة مع الفولدرات: بتنسخ الفولدر بكل اللي جواه، زي [[cp -r]].

تحذيرين: من غير [[-Recurse]] PowerShell بيعمل فولدر فاضي ومن غير أي error، فتفتكر النسخ نجح. ولو الملف الهدف موجود، Copy-Item بيكتب فوقه من غير ما يسأل. جرّب الأول بـ [[-WhatIf]]: بيطبعلك هيعمل إيه من غير ما يعمله.`,
          example: R`Copy-Item .env.example .env
Copy-Item *.js backup\
Copy-Item src src_backup -Recurse`,
          try: "انسخ فولدر app كله لـ [[app_copy]].",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Copy-Item .env.example .env]] وبعدين [[Get-ChildItem .env*]].`, done: R`فيه ملفين، و [[Get-Content .env]] بيطبع نفس سطور [[.env.example]] بالظبط.`, sol: R`~~~powershell
"PORT=3000$__btnDEBUG=false" | Set-Content .env.example
Copy-Item .env.example .env
Get-ChildItem .env* -Force
Get-Content .env
~~~

~~~text الناتج (الأسامي والمحتوى، 7.7 و 5.1)
.env
.env.example
PORT=3000
DEBUG=false
~~~

**ليه:** [[Copy-Item source destination]]: المصدر الأول والهدف تاني، زي [[copy]] في CMD و [[cp]] في لينكس. ولو الهدف اسم ملف مش فولدر، النسخة بتاخد الاسم ده. [[.env*]] wildcard بيطابق أي اسم بيبدأ بـ [[.env]]. ده النمط اللي هتلاقيه في أي مشروع Node: [[.env.example]] في git، و [[.env]] نسختك انت اللي فيها أسرارك وبره git.` },
            { lvl: 'تطبيق', t: R`**مسألة:** في فولدر فيه ملفات js و css، اعمل [[backup]] وانسخ ملفات js بس فيه بـ [[Copy-Item *.js backup\]].`, done: R`[[Get-ChildItem backup]] فيه ملفات js بس ونفس عددها في الأصل، ومفيش ولا css.`, sol: R`~~~powershell
New-Item -ItemType Directory backup
Copy-Item *.js backup\
(Get-ChildItem backup).Name
(Get-ChildItem *.js).Count -eq (Get-ChildItem backup).Count
~~~

~~~text الناتج (فولدر فيه a.js و b.js و c.css، 7.7 و 5.1)
a.js
b.js
True
~~~

**ليه:** الـ wildcard [[*.js]] بيتوسّع لكل ملفات js، و [[backup\]] بالـ [[\]] في الآخر بيوضح إنه فولدر. لازم الفولدر يبقى موجود: لو مش موجود، [[Copy-Item *.js backup]] بيعمل **ملف** اسمه [[backup]] ومن غير ولا error، وكل ملف js بيكتب فوق اللي قبله، فبيفضل فيه آخر واحد بس (جرّبتها: الملف [[backup]] طلع فيه محتوى [[b.js]]). الـ [[\]] في الآخر مبتحميش من ده، الحماية إنك تعمل الفولدر الأول.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** [[Copy-Item app app_copy -Recurse]] مرتين ورا بعض، وبعدين [[Get-ChildItem app_copy -Recurse -Name]]. وبعدين لاقي طريقة تنسخ تاني من غير المشكلة.`, done: R`بعد المرة التانية فيه [[app_copy\app\...]] جوه النسخة (اتجرّب في 7 و 5.1): لما الهدف موجود، الفولدر بيتنسخ **جوّاه**. والحل [[Copy-Item app\* app_copy -Recurse -Force]] (المحتوى مش الفولدر)، وتشغيلها مرتين بيسيب نفس الشكل.`, sol: R`~~~powershell
Copy-Item app app_copy -Recurse
Copy-Item app app_copy -Recurse
Get-ChildItem app_copy -Recurse -Name
# الحل: انسخ المحتوى مش الفولدر
Remove-Item app_copy -Recurse -Force
Copy-Item app app_copy -Recurse
Copy-Item app\* app_copy -Recurse -Force
Copy-Item app\* app_copy -Recurse -Force
Get-ChildItem app_copy -Recurse -Name
~~~

~~~text الناتج (7.7 و 5.1)
app
public
src
app\public
app\src
app\src\server.js
src\server.js

public
src
src\server.js
~~~

**ليه:** أول مرة [[app_copy]] مش موجود، فـ [[app]] اتنسخ **باسم** [[app_copy]]. تاني مرة [[app_copy]] موجود كفولدر، فـ [[app]] اتنسخ **جوّاه** كـ [[app_copy\app]]. ده نفس سلوك [[cp -r]] في لينكس. [[app\*]] معناها «اللي جوه app»، فبتتنسخ في [[app_copy]] نفسه، و [[-Force]] بيكتب فوق الملفات الموجودة. فالتشغيل مرة ولا اتنين نفس الشكل.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** عايز تنسخ [[app]] كله من غير ملفات اللوج. لاقي الـ parameter المناسب من [[Get-Help Copy-Item -Parameter *]] من غير ما حد يقولك اسمه، وانسخ لـ [[app_nolog]].`, done: R`لقيت [[-Exclude]]، و [[Copy-Item app app_nolog -Recurse -Exclude *.log]] نسخ كل حاجة إلا ملفات [[.log]] حتى اللي جوه فولدرات فرعية، و [[(Get-ChildItem app_nolog -Recurse -Filter *.log).Count]] بيرجّع [[0]] في 7 و 5.1.`, sol: R`~~~powershell
Get-Help Copy-Item -Parameter *    # لاقيت -Exclude
Copy-Item app app_nolog -Recurse -Exclude *.log
Get-ChildItem app_nolog -Recurse -Name
(Get-ChildItem app_nolog -Recurse -Filter *.log).Count
~~~

~~~text الناتج (app فيه run.log و src\debug.log، 7.7 و 5.1)
public
src
src\server.js
0
~~~

**ليه:** [[-Exclude]] بيستبعد أي عنصر اسمه بيطابق الـ wildcard، ومع [[-Recurse]] بيشتغل في كل المستويات، فـ [[src\debug.log]] متنسخش برضه. [[Get-Help ... -Parameter *]] بيطبع كل الـ parameters ورا بعض، وأسرع طريق تلاقي فيه: [[(Get-Help Copy-Item).parameters.parameter.name]] (اسم كل واحد في سطر). خد بالك: [[-Exclude]] بيطابق الاسم بس، فـ [[-Exclude logs]] بيستبعد الفولدر [[logs]] نفسه بس لو اسمه كده بالظبط.` },
            { lvl: 'سريع', t: R`**ابني:** نسخة احتياطي من [[notes.txt]] اسمها فيه تاريخ النهارده: [[Copy-Item notes.txt "notes-$(Get-Date -Format yyyyMMdd).txt"]]. شغّله مرتين.`, done: R`فيه ملف اسمه زي [[notes-20260131.txt]] بتاريخ النهارده، والتشغيلة التانية كتبت فوقه من غير error (Copy-Item بيكتب فوق الملف لو موجود)، فعدد الملفات زي ما هو.`, sol: R`~~~powershell
Copy-Item notes.txt "notes-$(Get-Date -Format yyyyMMdd).txt"
Copy-Item notes.txt "notes-$(Get-Date -Format yyyyMMdd).txt"
(Get-ChildItem notes*).Name
~~~

~~~text الناتج (يوم ٢٣ ديسمبر ٢٠٢٦، 7.7 و 5.1)
notes-20261223.txt
notes.txt
~~~

**ليه:** [[$( )]] جوه الـ double quotes بيشغّل [[Get-Date -Format yyyyMMdd]] ويحط الناتج في الاسم. والتنسيق [[yyyyMMdd]] بيخلّي الأسامي تترتب صح أبجديًا = بالتاريخ ([[MM]] شهر، و [[mm]] الصغيرة دقايق: غلطة مشهورة). التشغيلة التانية كتبت فوق نسخة النهارده من غير ما تسأل، لأن [[Copy-Item]] بيكتب فوق الملف لو موجود (عكس [[New-Item]]). لو عايز نسخة لكل مرة زوّد الوقت: [[yyyyMMdd-HHmmss]].` },
          ],
          deep: {
            why: R`نسخ ملفات وفولدرات: [[.env.example]] لـ [[.env]]، أو نسخة من فولدر قبل ما تجرّب فيه حاجة خطيرة. نفس cp في bash.`,
            how: R`[[Copy-Item source dest]]. [[-Recurse]] لازم مع الفولدرات. [[-Force]] يكتب فوق لو موجود.

والفرق عن bash cp: الهدف لو فولدر موجود، الملف بيتحط جواه. لو الهدف اسم ملف جديد، بينشئه باسمه. وده نفس السلوك العادي.

[[-WhatIf]] في PowerShell عمومًا بيقولك هيعمل إيه من غير ما يعمله فعلًا. مفيد جدًا للأوامر الخطيرة.`,
            when: "نسخ .env.example لـ .env. نسخ فولدر مشروع للتجربة.",
            mistakes: R`نسيان [[-Recurse]] مع الفولدرات: بيعمل الفولدر فاضي ومن غير error. وتشغيل نفس النسخ مرتين على فولدر: التانية بتتحط جوه الأولى ([[app_copy\app]]). وكمان Copy-Item بيكتب فوق الملفات الموجودة من غير سؤال، فجرّب بـ [[-WhatIf]] لو الهدف فيه حاجات مهمة.`
          },
          teach: R`## الفكرة

[[Copy-Item المصدر الهدف]]. المصدر الأول، والهدف تاني. هنجرب الـ ٣ سطور، ونشوف الغلطتين اللي بيوقعوا ناس كتير (PowerShell 7.6، فولدر تجارب).

---

## ١. [[Copy-Item .env.example .env]]

نسخ ملف باسم جديد في نفس المكان. الأمر مش بيطبع حاجة لو نجح. نتأكد:

~~~powershell
Get-Content .env
~~~

~~~text الناتج
PORT=3000
~~~

نفس محتوى [[.env.example]]. ده أشهر استخدام: المشاريع بتيجي بـ [[.env.example]] فيه شكل الإعدادات، وانت تنسخه [[.env]] وتملاه.

---

## ٢. [[Copy-Item *.js backup\]]

- [[*.js]]: كل الملفات اللي بتخلص بـ .js في الفولدر الحالي.
- [[backup\]]: الهدف فولدر. الـ [[\]] في الآخر بتوضّح ده لللي بيقرا.

الفولدر لازم يكون موجود. عملته الأول بـ [[New-Item -ItemType Directory backup]]، وبعد النسخ:

~~~powershell
Get-ChildItem backup -Name
~~~

~~~text الناتج
a.js
b.js
index.js
old.js
~~~

[[-Name]] بيطبع الأسامي بس من غير جدول.

---

## ٣. [[Copy-Item src src_backup -Recurse]]

[[-Recurse]] = انسخ الفولدر **وكل اللي جوّاه**.

~~~text Get-ChildItem src_backup -Recurse -Name
server.js
util.ts
~~~

### الغلطة الأولى: من غير [[-Recurse]]

~~~powershell
Copy-Item src src_empty
Get-ChildItem src_empty -Force
~~~

مطلعش ولا سطر: الفولدر اتعمل **فاضي**، ومفيش ولا error. تفتكر النسخ نجح وهو منسخش حاجة.

### الغلطة التانية: نفس الأمر مرتين

شغّلت [[Copy-Item src src_backup -Recurse]] تاني و [[src_backup]] موجود:

~~~text Get-ChildItem src_backup -Recurse -Name
src
server.js
util.ts
src\server.js
src\util.ts
~~~

لما الهدف فولدر موجود، النسخة بتتحط **جوّاه**، فبقى عندنا [[src_backup\src]].

---

## جرّب قبل ما تنسخ: [[-WhatIf]]

~~~powershell
Copy-Item .env.example .env -WhatIf
~~~

~~~text الناتج
What if: Performing the operation "Copy File" on target "Item: C:\...\lab\.env.example Destination: C:\...\lab\.env".
~~~

بيقولك هيعمل إيه ومش بيعمله. مهم هنا لأن [[.env]] موجود، و Copy-Item كان هيكتب فوقه من غير ما يسأل.

---

## ٤. الفلترة والتسطيح والنسخ لجهاز تاني

~~~powershell
New-Item -ItemType File -Path site\index.html, site\app.js, site\app.test.js, site\css\main.css, 'site\[old].html' -Value 'x' -Force | Out-Null
New-Item -ItemType Directory out1, out2, out3, out4 | Out-Null
Copy-Item -Path site\* -Destination out1 -Filter *.js
(Get-ChildItem out1 -Recurse -Name) -join ', '
Copy-Item -Path site\* -Destination out2 -Include *.js, *.css -Exclude *.test.js -Recurse
(Get-ChildItem out2 -Recurse -Name) -join ', '
Copy-Item -Path site\* -Destination out3 -Recurse -Container:$false
(Get-ChildItem out3 -Recurse -Name) -join ', '
Copy-Item -LiteralPath 'site\[old].html' -Destination out4 -PassThru | Select-Object -ExpandProperty Name
Copy-Item site\index.html -Destination out4 -Force -PassThru | Select-Object -ExpandProperty Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
app.js, app.test.js
app.js
[old].html, app.js, app.test.js, index.html, main.css
[old].html
index.html
~~~

Windows PowerShell 5.1 طلّع نفس الملفات (الترتيب بس في السطر التالت مختلف).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Copy-Item -Path site\* -Destination out1]] | [[-Path]] المصدر وبيقبل wildcard، و [[-Destination]] المكان الجديد. دول الأول والتاني لو كتبتهم من غير أسماء | كل مرة. اكتبهم بالاسم في السكربتات عشان الأمر يتقري من غير لخبطة |
| [[Copy-Item -Filter *.js]] | فلتر بيطبّقه نظام الملفات نفسه وهو بيجيب الملفات، فأسرع من [[-Include]]. بياخد pattern واحد بس | تنسخ نوع واحد من الملفات، زي كل [[*.js]] |
| [[Copy-Item -Include *.js, *.css]] | بيقبل أكتر من pattern. **فخ:** بيفلتر أول مستوى من [[-Path]] بس. الفولدر [[css]] اسمه مش [[*.css]] فاتشال كله، و [[main.css]] اللي جواه متنسخش | لما تكون الملفات كلها في نفس الفولدر. لو جوه فولدرات فرعية: [[Get-ChildItem -Recurse -Include ... \| Copy-Item]] بدل كده |
| [[Copy-Item -Exclude *.test.js]] | بيشيل اللي بيطابق، وبنفس الفخ: أول مستوى بس | تنسخ كل حاجة ما عدا ملفات الاختبار |
| [[Copy-Item -Recurse -Container:$false]] | [[-Container]] شغال افتراضيًا وبيحافظ على شكل الفولدرات. لما تقفله، الملفات كلها بتتحط في فولدر الهدف مباشرة: [[main.css]] بقى جنب [[app.js]] من غير [[css\]] | تلم ملفات متفرقة في فولدر واحد. خد بالك: لو ملفين بنفس الاسم في فولدرين، التاني بيكتب فوق الأول |
| [[Copy-Item -LiteralPath 'site\[old].html']] | الاسم حرف حرف من غير wildcards | أسماء فيها [[[ ]]] |
| [[Copy-Item -PassThru]] | [[Copy-Item]] عادةً مبيطبعش حاجة. ده بيرجّع النسخة الجديدة كـ object | تطبع اللي اتنسخ في لوج، أو تبعته لأمر بعده |
| [[Copy-Item -Force]] | بيكتب فوق ملف read-only في الهدف، وبينسخ ملفات مخفية. النسخ فوق ملف عادي بيحصل من غيره أصلًا | سكربت نشر بيبدّل ملفات ممكن تكون read-only |
| [[Copy-Item -ToSession $s]] | بينسخ من جهازك لجهاز تاني عن طريق جلسة remoting ([[$s = New-PSSession -ComputerName X]])، و [[-Destination]] هنا مسار على الجهاز التاني | توصّل سكربت أو ملف إعدادات لسيرفر من غير مشاركة فولدرات |
| [[Copy-Item -FromSession $s]] | العكس: [[-Path]] مسار على الجهاز التاني، والنسخة بتنزل عندك | تجيب لوج من سيرفر |

[[-ToSession]] و [[-FromSession]] من دليل Microsoft (صفحة Copy-Item، أمثلة 5 و 9: [[Copy-Item "D:\Folder001\test.log" -Destination "C:\Folder001_Copy\" -ToSession $Session]])، ومتجربوش هنا لأن الـ remoting محتاج WinRM شغال ومش شغال على الجهاز ده. شوف درس [[Enter-PSSession]] لإزاي تعمل الجلسة.

---

## الخلاصة

| الحالة | النتيجة |
|---|---|
| الهدف اسم جديد | نسخة بالاسم ده |
| الهدف فولدر موجود | النسخة جوّاه |
| الهدف ملف موجود | بيتكتب فوقه، من غير سؤال |
| فولدر من غير [[-Recurse]] | فولدر فاضي، من غير error |

| في bash | في PowerShell |
|---|---|
| [[cp a b]] | [[Copy-Item a b]]، و [[cp]] نفسه شغال كـ alias |
| [[cp -r src dst]] | [[Copy-Item src dst -Recurse]]: الفولدر بكل اللي جواه |
| [[cp -i]] (يسأل) | مفيش سؤال افتراضي: جرّب بـ [[-WhatIf]] الأول، أو [[-Confirm]] يسألك قبل كل ملف |`,
          lines: [
            R`[[Copy-Item]] (اختصاره [[cp]] و [[copy]]) بياخد المصدر وبعدين الهدف. هنا بيعمل نسخة من [[.env.example]] اسمها [[.env]]، وده المعتاد في المشاريع: القالب في git، والنسخة فيها قيمك الحقيقية. لو [[.env]] موجود بيتكتب فوقه من غير سؤال، فاتأكد الأول بـ [[Test-Path .env]].`,
            R`[[*.js]] wildcard بيجيب كل ملفات js في الفولدر الحالي بس (مش اللي في الفولدرات الفرعية)، وبينسخهم جوه [[backup]]. لازم [[backup]] يبقى موجود قبلها: لو مش موجود الأمر بيطلع error «The directory name is invalid» ومبينسخش حاجة.`,
            R`[[-Recurse]] بينسخ الفولدر بكل اللي جواه، ومن غيره بيعمل فولدر [[src_backup]] فاضي بس ومن غير error. وخلي بالك: لو [[src_backup]] موجود قبل كده، النسخة بتتحط **جوّاه** باسم [[src_backup\src]] بدل ما تحل محله.`,
          ],
          sol: R`[[Copy-Item app app_copy -Recurse]] مش بيطبع حاجة. اتأكد بـ [[Get-ChildItem app_copy -Recurse -Name]]، هتلاقي [[public]] و [[src]] و [[src\server.js]] زي الأصل بالظبط.

غلطتين شفتهم بعيني وأنا بجرب: من غير [[-Recurse]] PowerShell بيعمل [[app_copy]] فولدر فاضي ومن غير أي error، فتفتكر النسخ اشتغل. والتانية: لو شغّلت نفس الأمر مرة تانية و [[app_copy]] موجود، النسخة بتتحط جواه كـ [[app_copy\app]]. فامسح النسخة القديمة الأول أو انسخ المحتوى بـ [[Copy-Item app\* app_copy -Recurse]].`
        },
        {
          cmd: "Move-Item / Rename-Item",
          title: "انقل وغيّر الاسم",
          desc: R`[[Move-Item]] (اختصاره [[mv]] و [[move]]) بينقل ملف أو فولدر لمكان تاني، و [[Rename-Item]] (اختصاره [[ren]]) بيغيّر الاسم بس في نفس المكان. الفرق المهم: Rename-Item بياخد الاسم الجديد لوحده من غير مسار، و Move-Item بياخد مسار كامل. في bash الاتنين أمر واحد [[mv]].

وفي السطر الأول فولدر [[logs]] لازم يكون موجود قبلها: جربتها من غيره في 7 و 5.1، فأول ملف log اتنقل وبقى ملف اسمه [[logs]] (مش فولدر)، والتاني طلع [[Cannot create a file when that file already exists.]]. فاعمله الأول بـ [[New-Item -ItemType Directory logs -Force]].

السطر التالت هو القوة الحقيقية: [[Get-ChildItem *.txt]] بيجيب كل ملفات txt، والـ [[|]] بيبعتهم واحد واحد لـ Rename-Item. الأقواس المعقوفة [[{ }]] بعد [[-NewName]] اسمها script block، ودي كود صغير بيتنفذ لكل ملف لوحده. وجوّاه [[$_]] معناها «العنصر الحالي اللي جاي في الـ pipe»، يعني الملف ده بالذات، و [[$_.Name]] اسمه.

و [[-replace '\.txt$', '.md']] بيدوّر بـ regex ويبدّل: [[\.]] نقطة حقيقية (لأن النقطة لوحدها في regex معناها أي حرف)، و [[$]] يعني آخر الاسم. ولو الاسم الجديد موجود قبل كده هيطلع error للملف ده بس، فجرّب الأول بـ [[-WhatIf]].`,
          example: R`Move-Item *.log logs\
Rename-Item old.js new.js
Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '\.txt$', '.md' }`,
          try: "اعمل 3 ملفات txt وحوّلهم كلهم لـ md بالأمر الأخير.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Rename-Item old.js new.js]]، وبعدين جرّب [[Rename-Item new.js src\new.js]].`, done: R`الأولى نجحت، والتانية طلعت [[Cannot rename the specified target, because it represents a path or device name.]]: Rename الاسم بس، والنقل شغل Move-Item.`, sol: R`~~~powershell
Rename-Item old.js new.js
Rename-Item new.js src\new.js
~~~

~~~text الناتج (7.7 و 5.1)
Rename-Item: Cannot rename the specified target, because it represents a path or device name.
~~~

**ليه:** [[Rename-Item]] بيغيّر الاسم بس وهو في مكانه، فالـ [[-NewName]] لازم يبقى اسم من غير مسار. لو عايز تنقله وتغيّر اسمه في خطوة: [[Move-Item new.js src\new.js]]. القاعدة: Rename للاسم، و Move للمكان (والاسم معاه لو حبيت).` },
            { lvl: 'تطبيق', t: R`**ابني:** فولدر فيه ملفات log و png مخلوطة: اعمل [[logs]] و [[images]] الأول، وبعدين انقل كل نوع لفولدره.`, done: R`[[Get-ChildItem -File]] في الجذر مبيطلّعش ولا log ولا png، وكل فولدر فيه النوع بتاعه بس.`, sol: R`~~~powershell
New-Item -ItemType Directory logs, images
Move-Item *.log logs\
Move-Item *.png images\
(Get-ChildItem -File).Count
(Get-ChildItem logs).Name; (Get-ChildItem images).Name
~~~

~~~text الناتج (a.log و b.log و a.png و b.png، 7.7 و 5.1)
0
a.log
b.log
a.png
b.png
~~~

**ليه:** [[Move-Item]] بياخد wildcard زي [[Copy-Item]]، والهدف فولدر موجود فالملفات بتدخل جوّاه بنفس أساميها. الفولدرات اتعملت الأول عشان [[Move-Item *.log logs]] مع ملفين ولا فولدر كان هيطلع error. [[(...).Count]] على لا شيء بيرجّع [[0]].` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** فيه [[a.txt]] و [[b.txt]]: جرّب [[Move-Item a.txt b.txt]]، وبعدين نفس الأمر بـ [[-Force]]، واعرف حصل إيه لمحتوى b.`, done: R`من غير Force بيطلع [[Cannot create a file when that file already exists.]]، وبـ Force [[a.txt]] اختفى و [[b.txt]] بقى فيه كلام a، والكلام القديم بتاع b راح خالص.`, sol: R`~~~powershell
'AAA' | Set-Content a.txt; 'BBB' | Set-Content b.txt
Move-Item a.txt b.txt
Move-Item a.txt b.txt -Force
Get-ChildItem -Name
Get-Content b.txt
~~~

~~~text الناتج (7.7 و 5.1)
Move-Item: Cannot create a file when that file already exists.
b.txt
AAA
~~~

**ليه:** [[Move-Item]] بيرفض يكتب فوق ملف موجود (عكس [[Copy-Item]]). [[-Force]] بيكتب فوقه: [[a.txt]] اتنقل واتسمّى [[b.txt]]، و [[BBB]] راح خالص من غير سلة محذوفات. لو مش متأكد، شغّل [[-WhatIf]] الأول أو اسأل [[Test-Path b.txt]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** فيه [[notes_txt.txt]] و [[plan.txt]]. السطر ده المفروض يحوّلهم md: [[Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '.txt', '.md' }]]. شغّله واعرف الغلط فين وصلّحه.`, done: R`النسخة البايظة عملت [[notes.md.md]] و [[plan.md]]: الـ [[.]] في [[-replace]] معناها «أي حرف» فـ [[_txt]] اتبدّلت هي كمان. والتصليح [['\.txt$']] (نقطة حقيقية وآخر الاسم بس) بيعمل [[notes_txt.md]]. نفس الناتج في 7 و 5.1.`, sol: R`~~~powershell
Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '.txt', '.md' }
Get-ChildItem -Name
# التصليح (بعد ما رجّعت الملفين):
Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '\.txt$', '.md' }
Get-ChildItem -Name
~~~

~~~text الناتج (7.7 و 5.1)
notes.md.md
plan.md
notes_txt.md
plan.md
~~~

**ليه:** [[-replace]] بياخد regex، والـ [[.]] في regex معناها «أي حرف»، فـ [['.txt']] طابقت [[_txt]] و [[.txt]] الاتنين في [[notes_txt.txt]] واتبدّلوا. [[\.]] نقطة حقيقية، و [[$]] آخر الاسم، فبيتبدّل الامتداد بس. والـ [[{ }]] بعد [[-NewName]] scriptblock بيتحسب لكل ملف، و [[$_]] الملف اللي عليه الدور. جرّب أي rename بالجملة بـ [[-WhatIf]] الأول.` },
            { lvl: 'تحدي', t: R`**مسألة:** ٣ صور [[p1.jpg]] و [[p2.jpg]] و [[p3.jpg]]: زوّد [[2026-]] قبل اسم كل واحدة بـ [[Rename-Item -NewName { '2026-' + $_.Name }]]، وشغّله مرتين. وبعدين اكتب نسخة تتشغّل مرتين من غير ما تبوّظ الأسامي.`, done: R`النسخة الأولى بعد مرتين عملت [[2026-2026-p1.jpg]]. والنسخة الآمنة بتفلتر الأول [[Get-ChildItem *.jpg | Where-Object Name -notlike '2026-*' | Rename-Item ...]] وبعد أي عدد تشغيلات الأسامي [[2026-p1.jpg]] بس.`, sol: R`~~~powershell
Get-ChildItem *.jpg | Rename-Item -NewName { '2026-' + $_.Name }
Get-ChildItem *.jpg | Rename-Item -NewName { '2026-' + $_.Name }
Get-ChildItem -Name
# النسخة الآمنة (على صور جديدة):
Get-ChildItem *.jpg | Where-Object Name -notlike '2026-*' | Rename-Item -NewName { '2026-' + $_.Name }
~~~

~~~text الناتج (مرتين بالنسخة الأولى، و ٣ مرات بالآمنة، 7.7 و 5.1)
2026-2026-p1.jpg
2026-2026-p2.jpg
2026-2026-p3.jpg

2026-p1.jpg
2026-p2.jpg
2026-p3.jpg
~~~

**ليه:** النسخة الأولى مبتسألش الملف اتعمله rename قبل كده ولا لأ، فكل تشغيلة بتزوّد البادئة تاني. النسخة الآمنة بتفلتر اللي اسمه بيبدأ بـ [[2026-]] الأول، فبعد أول مرة مفيش حاجة تعدّي للـ [[Rename-Item]]. ده اسمه idempotent: تشغيله مرة زي مية مرة، وهتتكلم عنه كتير في مشروع ٥.` },
          ],
          deep: {
            why: R`تنظيم الملفات في فولدرات، وتغيير أسامي ملفات كتير مرة واحدة (امتداد، أو بادئة، أو مسافات). نفس mv في bash، بس مع الـ pipe بتعمل rename جماعي من غير لوب.`,
            how: R`[[Move-Item المصدر الهدف]] بينقل ملف أو فولدر. لو الهدف فولدر موجود، الحاجة بتتحط جوّاه باسمها. لو الهدف مش موجود، بتتنقل **وتاخد الاسم ده**، وده اللي بيخلي [[Move-Item *.log logs]] يعمل ملف اسمه logs لو الفولدر مش موجود. وبنفس الفكرة تقدر تغيّر الاسم بيه: [[Move-Item a.txt b.txt]].

[[Rename-Item القديم الجديد]] بيغيّر الاسم بس، والتاني لازم يبقى اسم من غير مسار. والاتنين بيرفضوا يكتبوا فوق ملف موجود؛ Move-Item بيكتب فوقه مع [[-Force]].

والاتنين بيقبلوا [[-WhatIf]] عشان تشوف هيعملوا إيه قبل ما يعملوه، وده مهم جدًا في الـ rename الجماعي بالـ pipe.`,
            when: R`لما تنظّم ملفات في فولدرات (اللوجات في logs والصور في فولدر لوحدها)، أو تغيّر اسم ملف واحد، أو تغيّر امتداد أو بادئة لعشرات الملفات مرة واحدة بالـ pipe بدل ما تعملهم واحد واحد من Explorer.`,
            mistakes: "Rename-Item بتاخد الاسم الجديد بس مش المسار كامل. Move-Item بتاخد المسار كامل."
          },
          teach: R`## الفكرة

[[Move-Item]] بيغيّر **المكان**، و [[Rename-Item]] بيغيّر **الاسم** بس. السطر الأخير في المثال أطول سطر لحد دلوقتي، فهنفكه حتة حتة. كله اتجرب في PowerShell 7.6 في فولدر فيه [[app.log]] و [[error.log]] و [[web.log]] و [[a.log]] و [[b.log]] و [[n1.txt]] لـ [[n3.txt]] و [[notes.txt]].

---

## ١. [[Move-Item *.log logs\]]

- [[*.log]]: كل ملفات اللوج.
- [[logs\]]: الفولدر الهدف، ولازم يكون موجود (عملته بـ [[mkdir logs]]).

~~~text Get-ChildItem logs -Name
a.log
app.log
b.log
error.log
web.log
~~~

الملفات اتشالت من مكانها واتحطت في [[logs]]. لو [[logs]] مكانش موجود، أول ملف كان هيتنقل ويبقى **ملف** اسمه [[logs]]، والباقي يطلع error (مكتوب في الـ desc).

---

## ٢. [[Rename-Item old.js new.js]]

الاسم القديم وبعده الاسم الجديد:

~~~text Get-ChildItem *.js -Name
a.js
b.js
index.js
new.js
~~~

[[old.js]] بقى [[new.js]]. والاسم الجديد لازم يبقى **اسم بس**. جربت [[Rename-Item new.js src\x.js]] فطلع:

~~~text error
Cannot rename the specified target, because it represents a path or device name.
~~~

عايز تنقل وتغيّر الاسم مع بعض؟ ده شغل [[Move-Item new.js src\x.js]].

---

## ٣. تغيير امتداد كل الملفات مرة واحدة

~~~powershell
Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '\.txt$', '.md' }
~~~

### الحتة الأولى: [[Get-ChildItem *.txt]]

بيرجّع ٤ objects: [[n1.txt]] و [[n2.txt]] و [[n3.txt]] و [[notes.txt]].

### الحتة التانية: [[| Rename-Item]]

الـ pipe بيسلّم كل ملف لـ Rename-Item، فـ Rename-Item عارف هيغيّر اسم **مين** من غير ما تكتبه.

### الحتة التالتة: [[-NewName { ... }]]

الاسم الجديد مش نص ثابت: ده script block بيتنفذ مرة لكل ملف، واللي يطلع منه هو الاسم الجديد بتاع الملف ده.

### الحتة الرابعة: [[$_.Name]]

[[$_]] الملف اللي عليه الدور، و [[.Name]] اسمه، زي [[n1.txt]].

### الحتة الخامسة: [[-replace '\.txt$', '.md']]

[[-replace]] بياخد حاجتين بينهم فاصلة: «دوّر على ده» و «حط ده مكانه». الأولى **regex**: لغة صغيرة لوصف شكل النص.

| جوه الـ regex | معناه |
|---|---|
| [[\.]] | نقطة حقيقية. النقطة لوحدها في regex معناها «أي حرف» |
| [[txt]] | الحروف دي |
| [[$]] | آخر النص |

يعني «.txt في **آخر** الاسم بس». جربتها على نص لوحدها:

~~~text الناتج
'notes.md' -replace '\.md$', '.txt'      →  notes.txt
'my.txt.bak' -replace '\.txt$', '.md'    →  my.txt.bak
~~~

التانية متغيرتش، لأن [[.txt]] مش في آخرها. والعلامات المفردة [[' ']] حوالين الـ regex عشان PowerShell ميفتكرش [[$]] بداية متغير.

### النتيجة

~~~text Get-ChildItem *.md -Name
n1.md
n2.md
n3.md
notes.md
~~~

الأمر نفسه مش بيطبع حاجة.

---

## ٤. [[-Path]] بالاسم و [[-PassThru]]: اعرف الملف راح فين

~~~powershell
New-Item -ItemType File -Path draft.txt, old.log -Value 'x' | Out-Null
New-Item -ItemType Directory archive | Out-Null
(Move-Item -Path old.log -Destination archive -PassThru).FullName
(Rename-Item -Path draft.txt -NewName final.txt -PassThru).Name
Move-Item -Path draft.txt -Destination archive
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
C:\Users\student\lab\archive\old.log
final.txt
Move-Item: C:\Users\student\lab\b-mv.ps1:5
Line |
   5 |  Move-Item -Path draft.txt -Destination archive
     |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Cannot find path 'C:\Users\student\lab\draft.txt'
     | because it does not exist.
~~~

Windows PowerShell 5.1 نفس الكلام، والخطأ بشكله القديم ([[Move-Item : Cannot find path ...]] ومعاه [[PathNotFound]]).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Move-Item -Path old.log]] | الملف أو الفولدر اللي هيتنقل، وبيقبل wildcard ([[*.log]]). ده أول حاجة بتكتبها من غير اسم | دايمًا. ولأسماء فيها [[[ ]]] استخدم [[-LiteralPath]] |
| [[Move-Item -PassThru]] | بيرجّع الملف في مكانه الجديد، فـ [[.FullName]] بيقولك المسار الكامل بعد النقل | سكربت بيرتّب ملفات وعايز يكتب في اللوج كل ملف راح فين |
| [[Rename-Item -Path draft.txt]] | الملف اللي هيتغيّر اسمه. [[-NewName]] اسم بس، مش مسار | كل مرة. لو عايز تغيّر الاسم وتنقل في نفس الوقت استخدم [[Move-Item]] |
| [[Rename-Item -PassThru]] | بيرجّع الملف باسمه الجديد | لما تكمّل شغل على الملف بعد ما تسمّيه، من غير ما تكتب الاسم الجديد تاني |

السطر الأخير بيوريك حاجة مهمة: بعد [[Rename-Item]]، الاسم القديم [[draft.txt]] مبقاش موجود، فأي أمر بعده بيستخدم الاسم القديم بيقع. ودي فايدة [[-PassThru]]: تشيل الـ object الجديد في متغير وتكمّل بيه.

---

## الخلاصة

| الخطوة | الحتة | بتعمل إيه |
|---|---|---|
| ١ | [[Get-ChildItem *.txt]] | هات ملفات txt |
| ٢ | [[|]] | ابعتهم واحد واحد |
| ٣ | [[Rename-Item -NewName { }]] | لكل واحد، احسب اسم جديد |
| ٤ | [[$_.Name]] | اسمه الحالي |
| ٥ | [[-replace '\.txt$', '.md']] | بدّل الامتداد في الآخر |

- [[Rename-Item]]: اسم جديد بس. [[Move-Item]]: مكان (وممكن اسم كمان).
- في bash الاتنين [[mv]]، والتغيير الجماعي محتاج لوب.
- قبل أي rename جماعي: نفس السطر بـ [[-WhatIf]] في الآخر.`,
          lines: [
            R`[[Move-Item]] (اختصاره [[mv]] و [[move]]) بينقل كل ملفات [[.log]] لفولدر [[logs]]. الفولدر لازم يكون موجود: لو مش موجود، أول ملف بيتنقل ويتسمّى [[logs]] (ملف مش فولدر)، والباقي يفشل بـ «file already exists». جربتها حتى مع [[\]] في آخر الاسم ونفس النتيجة، فاعمل الفولدر الأول بـ [[New-Item -ItemType Directory logs -Force]].`,
            R`[[Rename-Item]] (اختصاره [[ren]]) بيغيّر الاسم بس والملف فاضل في مكانه. التاني لازم يبقى اسم بس: لو كتبت مسار زي [[sub\new.js]] بيطلع error، ولو فيه ملف اسمه [[new.js]] أصلًا بيرفض ومبيكتبش فوقه.`,
            R`[[Get-ChildItem *.txt]] بيبعت objects الملفات واحد واحد لـ [[Rename-Item]]. [[-NewName { }]] بيتحسب لكل ملف لوحده، و [[$_]] جوّاه هو الملف الحالي، فـ [[$_.Name]] اسمه زي notes.txt. و [[-replace '\.txt$', '.md']] بيستبدل بـ regex: [[\.]] نقطة حقيقية (من غير الشرطة كانت هتبقى أي حرف)، و [[$]] نهاية الاسم، فبيتغيّر الامتداد بس حتى لو txt موجودة في نص الاسم.`,
          ],
          sol: R`بعد [[1..3 | ForEach-Object { New-Item "n$_.txt" }]] والأمر الأخير، [[Get-ChildItem]] هيعرض [[n1.md]] و [[n2.md]] و [[n3.md]] ومفيش ولا txt. جربته فعلًا والأمر مبيطبعش حاجة، بيغيّر وبس.

الـ [[{ }]] بعد [[-NewName]] بيتنفذ لكل ملف لوحده و [[$_]] هو الملف الحالي. أشهر غلطة إنك تكتب [[-NewName "$_.Name -replace ..."]] بعلامات تنصيص بدل الأقواس: جربتها فطلع error لكل ملف ومفيش ولا ملف اتغير، لأن [[$_]] بره الـ [[{ }]] فاضي، فالاسم الجديد بقى نص غريب بيبدأ بـ [[.Name -replace]]. وخلي بالك إن [[-replace]] بياخد regex، عشان كده النقطة مكتوبة [[\.]] و [[$]] معناها آخر الاسم، فـ [[my.txt.bak]] مش هيتغير.`,
          solCode: R`1..3 | ForEach-Object { New-Item "n$_.txt" }
Get-ChildItem *.txt | Rename-Item -NewName { $_.Name -replace '\.txt$', '.md' }
Get-ChildItem *.md`
        },
        {
          cmd: "Remove-Item",
          title: "امسح",
          desc: R`[[Remove-Item]] بيمسح ملفات وفولدرات، زي [[rm]] في bash و [[del]] و [[rd]] في CMD، واختصاراته [[rm]] و [[del]] و [[ri]]. المسح نهائي: مفيش سلة محذوفات، ومفيش undo.

[[-Recurse]] لازمة مع فولدر فيه حاجات: بتمسح كل اللي جواه. من غيرها PowerShell بيسألك «The item has children... Are you sure?» وده في السكربت ممكن يوقفه مستنيك. و [[-Force]] بيمسح كمان الملفات المخفية والـ read-only اللي كان هيرفضها. فـ [[-Recurse -Force]] مع بعض هي [[rm -rf]].

أهم parameter هنا [[-WhatIf]]: بيطبع سطر «What if: Performing the operation...» لكل حاجة كان هيمسحها، ومش بيمسح أي حاجة. عادة مفيدة جدًا: اكتب الأمر بـ [[-WhatIf]]، اقرا القايمة، وبعدين شيلها وشغّله. والـ wildcards شغالة ([[Remove-Item *.log]])، فاتأكد إنك في الفولدر الصح بـ [[Get-Location]] قبل أي مسح بنجمة.`,
          example: R`Remove-Item notes.txt
Remove-Item node_modules -Recurse -Force -WhatIf
Remove-Item node_modules -Recurse -Force`,
          try: "امسح [[app_copy]] بـ [[-WhatIf]] الأول واقرا الناتج، وبعدين من غيرها.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Remove-Item app_copy -Recurse -WhatIf]].`, done: R`بيطبع سطر [[What if: Performing the operation "Remove Directory" on target ...]] بالمسار الكامل، و [[Test-Path app_copy]] بعدها لسه True.`, sol: R`~~~powershell
Remove-Item app_copy -Recurse -WhatIf
Test-Path app_copy
~~~

~~~text الناتج (7.7 و 5.1)
What if: Performing the operation "Remove Directory" on target "C:\Users\student\lab\app_copy".
True
~~~

**ليه:** [[-WhatIf]] بيطبع اللي **كان** هيحصل بالمسار الكامل ومبينفّذش، و [[Test-Path]] بيأكد إن الفولدر لسه موجود. اقرا المسار في سطر الـ What if كويس قبل ما تشيل الـ [[-WhatIf]]: لو فيه حاجة غريبة (زي [[C:\]] بس) يبقى فيه متغير فاضي.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل ملف read-only: [[Set-ItemProperty ro.txt IsReadOnly $true]]، وامسحه من غير [[-Force]] وبعدين بيها.`, done: R`من غير Force بيطلع error فيه [[sufficient access rights]] (في 7 و 5.1)، وبـ Force اتمسح و [[Test-Path ro.txt]] بقى False.`, sol: R`~~~powershell
'x' | Set-Content ro.txt
Set-ItemProperty ro.txt IsReadOnly $true
Remove-Item ro.txt
Remove-Item ro.txt -Force
Test-Path ro.txt
~~~

~~~text الناتج (7.7)
Remove-Item: You do not have sufficient access rights to perform this operation or the item is hidden, system, or read only.
False
~~~

~~~text الرسالة في 5.1
Remove-Item : You do not have sufficient access rights to perform this operation.
~~~

**ليه:** [[IsReadOnly]] property على الملف بتشغّل الـ attribute [[ReadOnly]] (زي [[attrib +r]]). [[Remove-Item]] بيحترمه، و [[-Force]] بيشيله ويمسح. 7 بيوضح السبب في الرسالة، و 5.1 بيقول «مالكش صلاحية» بس، فممكن تفتكر إنها صلاحيات أدمن وهي مجرد read-only. أول حاجة تبص عليها: [[(Get-Item ro.txt).Attributes]].` },
            { lvl: 'تحدي', t: R`**مسألة:** في شجرة فولدرات فيها ملفات [[.tmp]] وملفات تانية، امسح الـ tmp بس: [[Get-ChildItem -Recurse -Filter *.tmp -File | Remove-Item -WhatIf]] الأول، وبعدين من غير WhatIf.`, done: R`عدد سطور الـ What if بيساوي عدد ملفات tmp، وبعد المسح [[(Get-ChildItem -Recurse -Filter *.tmp).Count]] بيرجّع [[0]]، وعدد باقي الملفات زي ما كان.`, sol: R`~~~powershell
Get-ChildItem -Recurse -Filter *.tmp -File | Remove-Item -WhatIf
Get-ChildItem -Recurse -Filter *.tmp -File | Remove-Item
(Get-ChildItem -Recurse -Filter *.tmp).Count
(Get-ChildItem -Recurse -File).Name
~~~

~~~text الناتج (شجرة فيها ٣ ملفات tmp وملفين تانيين، 7.7 و 5.1)
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\t\t1.tmp".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\t\a\t2.tmp".
What if: Performing the operation "Remove File" on target "C:\Users\student\lab\t\a\b\t3.tmp".
0
keep.txt
keep2.md
~~~

**ليه:** [[Get-ChildItem]] بيختار الملفات بالظبط، والـ pipe بيبعتها لـ [[Remove-Item]] واحد واحد. ده أأمن من [[Remove-Item -Recurse -Include *.tmp]] لأنك بتشوف القايمة الأول، وتقدر تشغّل الجزء الأول لوحده وتعدّ. [[-File]] بيضمن إن فولدر اسمه [[x.tmp]] (لو موجود) ميتمسحش بكل اللي جواه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت تنضيف فيه [[$dir = $env:CLEAN_DIR; Remove-Item "$dir\*" -Recurse]]. **متشغّلوش.** بدّل [[Remove-Item]] بـ [[Get-ChildItem]] واعرف هيلمس إيه لو المتغير فاضي، وبعدين صلّحه.`, done: R`لما [[CLEAN_DIR]] مش متعرّف، المسار بقى [[\*]] و Get-ChildItem طلّع جذر الدرايف كله ([[C:\Windows]] و [[C:\Program Files]]). والتصليح سطر قبله [[if (-not $dir) { throw 'CLEAN_DIR is empty' }]] بيوقف السكربت قبل أي مسح.`, sol: R`~~~powershell
$dir = $env:CLEAN_DIR          # مش متعرّف
"path = '$dir\*'"
Get-ChildItem "$dir\*"          # بدل Remove-Item: شوف هيلمس إيه
# التصليح:
if (-not $dir) { throw 'CLEAN_DIR is empty' }
Remove-Item "$dir\*" -Recurse
~~~

~~~text الناتج (7.7 و 5.1)
path = '\*'
(Get-ChildItem طلّع محتوى C:\ كله: Windows و Program Files و Users ...)
Exception: CLEAN_DIR is empty
~~~

**ليه:** المتغير الفاضي خلّى المسار [[\*]]، و [[\]] في الأول = جذر الدرايف الحالي. فالسكربت الأصلي كان هيحاول يمسح [[C:\]] كله (أغلبه هيفشل بالصلاحيات، بس اللي يقدر عليه هيروح). [[throw]] بيوقف السكربت قبل أي سطر بعده. ومن غير [[Get-ChildItem]] بدل [[Remove-Item]] مكنتش هتعرف. (السكربت الأصلي متشغّلش، والتجربة كانت بـ [[Get-ChildItem]] بس.)

كمان حل: [[Set-StrictMode -Version Latest]] مبيمسكش ده (المتغير متعرّف، بس قيمته فاضية)، فالفحص بإيدك لازم.` },
            { lvl: 'سريع', t: R`**اشرحها:** اكتب لزميل ٣ سطور: Remove-Item بيودّي الملف فين؟ وليه [[-WhatIf]] الأول؟ وإيه الفرق بين [[-Recurse]] و [[-Force]]؟`, done: R`الشرح فيه إن الملف بيتمسح على طول ومش بيروح سلة المحذوفات، وإن WhatIf بيوريك القايمة من غير ما يلمس حاجة، وإن Recurse للي جوه الفولدر و Force للمخفي والـ read-only، ومثال من التمارين اللي فوق على كل واحدة.`, sol: R`~~~text الشرح لزميل
1) Remove-Item بيمسح على طول: الملف مبيروحش سلة المحذوفات ومفيش Ctrl+Z (تمرين move: b.txt الأصلي راح خالص).
2) -WhatIf الأول: بيطبع كل ملف كان هيتمسح بمساره الكامل ومبيلمسش حاجة، فتكتشف المتغير الفاضي قبل الكارثة (تمرين CLEAN_DIR: المسار كان \*).
3) -Recurse = ادخل جوه الفولدر وامسح اللي فيه (من غيره بيسألك لو الفولدر مش فاضي)، و -Force = امسح المخفي والـ read-only كمان (تمرين ro.txt رفض من غيره).
~~~

**ليه مهم:** [[-Recurse]] و [[-Force]] حاجتين مختلفتين، وكتير بيكتبوهم مع بعض على طول من غير ما يفكروا. [[-Force]] لوحده على فولدر فيه حاجات بيسأل برضه، و [[-Recurse]] لوحده بيقف عند أول ملف read-only. ولو عايز سلة محذوفات بجد: مشروع «سلّة محذوفات بتاعتك» تحت.` },
          ],
          flag: "danger",
          deep: {
            why: R`مسح node_modules وملفات مؤقتة ولوجات قديمة. وده أخطر أمر في التاب، لأن الغلطة فيه مبتترجعش.`,
            how: R`[[Remove-Item]] بيمسح ملفات وفولدرات نهائي، من غير Recycle Bin. [[-Recurse]] بيمسح الفولدر واللي جواه، ومن غيره الفولدر اللي فيه حاجات بيطلّع سؤال تأكيد (وفي سكربت شغال من غير يوزر، السؤال ده بيعلّق السكربت).

[[-Force]] بيعدّي على الملفات المخفية والـ read-only اللي من غيره بيرفض يمسحها بـ «sufficient access rights». و [[-WhatIf]] بيطبع اللي هيتمسح من غير ما يمسح، و [[-Confirm]] بيسألك قبل كل حاجة.

الـ wildcard شغال: [[Remove-Item *.log]] بيمسح كل ملفات .log في الفولدر الحالي. ولو مش متأكد الـ wildcard هيمسك إيه، شغّل [[Get-ChildItem *.log]] الأول بنفس النمط وبص على القايمة.`,
            when: "حذف node_modules. تنضيف ملفات مؤقتة.",
            mistakes: R`[[Remove-Item C:\Windows -Recurse -Force]] ده يمسح كل شئ، مفيش undo. استخدم -WhatIf الأول.`
          },
          teach: R`## الفكرة

[[Remove-Item]] بيمسح. ومفيش Recycle Bin: اللي بيتمسح من الترمنال بيروح. عشان كده الدرس ده كله عن «اتأكد قبل ما تمسح». اتجرب في PowerShell 7.6 على فولدرات عملتها للتجربة بس.

---

## ١. [[Remove-Item notes.txt]]

مسح ملف. الأمر مش بيطبع حاجة. نتأكد:

~~~powershell
Test-Path notes.txt
~~~

~~~text الناتج
False
~~~

[[Test-Path]] بيقول الحاجة دي موجودة ولا لأ (الدرس اللي بعده).

---

## ٢. [[Remove-Item node_modules -Recurse -Force -WhatIf]]

| الحتة | معناها |
|---|---|
| [[-Recurse]] | امسح الفولدر بكل اللي جوّاه |
| [[-Force]] | وامسح المخفي والـ read-only كمان |
| [[-WhatIf]] | **متمسحش**، قولّي بس هتمسح إيه |

جربتها على فولدر اسمه [[src_backup]]:

~~~text الناتج
What if: Performing the operation "Remove Directory" on target "C:\...\lab\src_backup".
~~~

و [[Test-Path src_backup]] بعدها رجّع [[True]]: لسه موجود.

اقرا السطر ده كويس: [[target]] هو المسار الكامل اللي هيتمسح. لو المسار مش اللي انت متخيله (واقف في فولدر غلط مثلًا)، دي فرصتك.

---

## ٣. [[Remove-Item node_modules -Recurse -Force]]

نفس السطر من غير [[-WhatIf]]: المسح الحقيقي. مش بيطبع حاجة، و [[Test-Path src_backup]] رجّع [[False]].

ولو شغلته تاني:

~~~text error
Cannot find path 'C:\...\lab\src_backup' because it does not exist.
~~~

ده مش مشكلة، ده معناه إنه اتمسح خلاص.

---

## من غير [[-Recurse]] على فولدر فيه حاجات

في ترمنال عادي PowerShell بيوقف ويسألك «The item at ... has children and the Recurse parameter was not specified... Are you sure you want to continue?» ومستنيك تكتب Y أو N. جربت الحالة دي من سكربت مش تفاعلي فطلع بدل السؤال:

~~~text error
PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.
~~~

ومتمسحش حاجة. يعني في سكربت متشغّل لوحده (Task Scheduler مثلًا)، نسيان [[-Recurse]] يا يوقفه يا يفشّله.

---

## ٤. سلة المحذوفات: [[Clear-RecycleBin]]

[[Remove-Item]] بيمسح **على طول** من غير ما يعدّي على سلة المحذوفات. السلة بتتملي من الحذف بالماوس في File Explorer، وده الأمر اللي بيفضّيها:

~~~powershell
Clear-RecycleBin -DriveLetter C -WhatIf
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطر)
What if: Performing the operation "Clear-RecycleBin" on target "All of the contents of the Recycle Bin for the 'C:\' drive".
~~~

[[-WhatIf]] قال هيعمل إيه ومسحش حاجة. من غيره بيسأل تأكيد، و [[-Force]] (حسب التوثيق) بيمسح من غير سؤال. و [[-DriveLetter]] لسلة درايف واحد؛ من غيره كل الدرايفات. اللي بيتمسح من السلة مبيرجعش، فشغّله بـ [[-WhatIf]] الأول.

---

## ٥. فلترة المسح، والأسماء الغريبة، والـ streams، والتأكيد

~~~powershell
New-Item -ItemType File -Path logs\a.log, logs\b.log, logs\keep.log, logs\notes.txt -Value 'x' -Force | Out-Null
Remove-Item -Path logs\* -Include *.log -Exclude keep.log
(Get-ChildItem logs -Name) -join ', '
New-Item -ItemType File -Path 'logs\[x].log' -Value 'x' | Out-Null
Remove-Item -Path 'logs\[x].log'
Test-Path -LiteralPath 'logs\[x].log'
Remove-Item -LiteralPath 'logs\[x].log'
Test-Path -LiteralPath 'logs\[x].log'
Set-Content logs\notes.txt -Stream Zone.Identifier -Value '[ZoneTransfer]', 'ZoneId=3'
(Get-Item logs\notes.txt -Stream *).Stream -join ', '
Remove-Item -Path logs\notes.txt -Stream Zone.Identifier
(Get-Item logs\notes.txt -Stream *).Stream -join ', '
Remove-Item -Path logs\keep.log -Confirm
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (و 5.1 نفس السطور)
keep.log, notes.txt
True
False
:$DATA, Zone.Identifier
:$DATA
Remove-Item: C:\Users\student\lab\b-rm.ps1:13
Line |
  13 |  Remove-Item -Path logs\keep.log -Confirm
     |  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
     | Object reference not set to an instance of an object.
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Remove-Item -Path logs\*]] | اللي هيتمسح، وبيقبل wildcard. ده الافتراضي فـ [[rm logs\*]] هو هو | دايمًا. شغّله بـ [[-WhatIf]] الأول لو فيه wildcard |
| [[Remove-Item -Include *.log]] | من اللي طابق [[-Path]]، امسح اللي بيطابق ده بس. محتاج wildcard في [[-Path]] ([[logs\*]]) عشان يشتغل | تمسح نوع ملفات معيّن من فولدر فيه أنواع كتير |
| [[Remove-Item -Exclude keep.log]] | سيب اللي بيطابق ده. هنا [[keep.log]] فضل و [[notes.txt]] فضل لأنه مش [[*.log]] | تنضّف لوجات وتسيب ملف واحد مهم |
| [[Remove-Item -LiteralPath 'logs\[x].log']] | الاسم حرف حرف. مع [[-Path]] الأمر عدّى **من غير error ومن غير ما يمسح حاجة** ([[Test-Path]] لسه [[True]])، وده أخطر من الـ error: السكربت فاكر إنه مسح | أي اسم فيه [[[ ]]] |
| [[Remove-Item -Stream Zone.Identifier]] | بيمسح stream واحد من الملف والملف نفسه بيفضل. ده اللي [[Unblock-File]] بيعمله بالظبط | تشيل علامة «نازل من النت» من ملف، أو stream زوّده برنامج |
| [[Remove-Item -Confirm]] | بيسألك قبل كل عنصر. جربته ببعت الرد من برّه ([[N]] فضل الملف موجود، و [[Y]] مسحه) في الاتنين. ولو مفيش حد يرد، زي سكربت شغال بـ [[-File]] في الخلفية، بيقع بالخطأ اللي فوق | في الترمنال لما تمسح بـ wildcard ومش متأكد. في السكربتات استخدم [[-WhatIf]] بدله |

---

## الخلاصة

| الخطوة | الأمر |
|---|---|
| ١. اتأكد انت فين | [[Get-Location]] |
| ٢. جرّب | [[Remove-Item اسم -Recurse -Force -WhatIf]] |
| ٣. اقرا سطور What if | المسار صح؟ |
| ٤. امسح | نفس السطر من غير [[-WhatIf]] |

| في bash | في PowerShell |
|---|---|
| [[rm file]] | [[Remove-Item file]] |
| [[rm -rf dir]] | [[Remove-Item dir -Recurse -Force]] |
| مفيش | [[-WhatIf]] |`,
          lines: [
            R`[[Remove-Item]] (اختصاره [[rm]] و [[del]]) بيمسح الملف [[notes.txt]]. المسح ده نهائي: مبيروحش الـ Recycle Bin، فمفيش رجوع. لو الملف مش موجود بيطلع error «Cannot find path»، ولو read-only بيرفض لحد ما تضيف [[-Force]].`,
            R`[[-WhatIf]] بيطبع سطر «What if: Performing the operation "Remove Directory"» للحاجة اللي كان هيمسحها، ومن غير ما يمسح أي حاجة. [[-Recurse]] و [[-Force]] موجودين عشان التجربة تبقى بنفس شكل الأمر الحقيقي بالظبط. ابدأ بيها دايمًا لما المسح فيه wildcard أو فولدر كبير.`,
            R`نفس السطر من غير [[-WhatIf]]، فبيمسح بجد. [[-Recurse]] بيمسح الفولدر بكل اللي جواه، ومن غيره PowerShell بيوقف ويسألك لأن الفولدر «has children». و [[-Force]] بيمسح كمان الملفات المخفية والـ read-only اللي من غيره بيفشل عندها. node_modules فيه آلاف الملفات، فممكن ياخد وقت.`,
          ],
          sol: R`مع [[-WhatIf]] هتشوف سطر زي [[What if: Performing the operation "Remove Directory" on target "C:\lab\app_copy".]] والفولدر لسه موجود ([[Test-Path app_copy]] يرجع True). من غير [[-WhatIf]] الأمر مش بيطبع حاجة، و [[Test-Path app_copy]] يرجع False.

لو شغلته تاني بعد ما اتمسح هيقولك [[Cannot find path '...\app_copy' because it does not exist.]] وده معناه إنه اتمسح فعلًا مش إن فيه مشكلة. ولو نسيت [[-Recurse]] على فولدر فيه ملفات، PowerShell هيسألك «The item has children... Are you sure?» في الترمنال، وفي السكربت ده ممكن يوقفه مستنيك. ومفيش Recycle Bin هنا، اللي اتمسح راح.`
        },
        {
          cmd: "Test-Path",
          title: "الملف ده موجود؟",
          desc: R`[[Test-Path]] بيسأل سؤال واحد: المسار ده موجود ولا لأ؟ وبيرجع [[True]] أو [[False]] بس، من غير أي error لو مش موجود. عشان كده هو الأساس في أي سكربت قبل ما يقرا ملف أو يمسح فولدر. في bash المقابل [[[ -e .env ]]] وفي CMD [[if exist .env]].

السطر التاني فيه أول [[if]] هتشوفه: الشرط بين أقواس هلالية [[( )]]، والكود اللي هيتنفذ بين أقواس معقوفة [[{ }]]، و [[else]] اللي يتنفذ لو الشرط False. والنص لوحده بين علامات تنصيص ([["found"]]) بيتطبع على طول، من غير echo.

وتقدر تحدد النوع: [[-PathType Leaf]] يعني ملف بس، و [[-PathType Container]] يعني فولدر بس. والمسار اللي فيه مسافات حطه بين علامات تنصيص. وللعكس استخدم [[-not]]: [[if (-not (Test-Path logs)) { mkdir logs }]].`,
          example: R`Test-Path .env
if (Test-Path .env) { "found" } else { "missing" }`,
          try: "اختبر ملف موجود وملف مش موجود.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[Test-Path .env]] على ملف موجود، و [[Test-Path .\nope.txt]] على ملف مش موجود.`, done: R`True و False، ومفيش ولا error أحمر في الحالتين.`, sol: R`~~~powershell
Test-Path .env
Test-Path .\nope.txt
~~~

~~~text الناتج (7.7 و 5.1)
True
False
~~~

**ليه:** [[Test-Path]] مصمم للسؤال: بيرجّع [[$true]] أو [[$false]] ومبيطلّعش error لما الحاجة مش موجودة، عشان كده مكانه الطبيعي جوه [[if]]. لو استخدمت [[Get-Item]] للسؤال ده، هتاخد error أحمر في حالة «مش موجود».` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** على فولدر، جرّب [[Test-Path app -PathType Leaf]] و [[Test-Path app -PathType Container]].`, done: R`[[Leaf]] (ملف) بيرجّع False و [[Container]] (فولدر) بيرجّع True، فتقدر تفرّق «موجود كملف» عن «موجود كفولدر».`, sol: R`~~~powershell
Test-Path app -PathType Leaf
Test-Path app -PathType Container
~~~

~~~text الناتج (7.7 و 5.1)
False
True
~~~

**ليه:** [[Leaf]] = آخر الشجرة (ملف)، و [[Container]] = حاجة فيها حاجات (فولدر، أو مفتاح registry). من غير [[-PathType]] الاتنين بيرجّعوا True. مهم في سكربت مستني فولدر: لو حد عمل **ملف** اسمه [[app]] بالغلط، [[Test-Path app]] لوحده هيقول True والسكربت هيقع بعدين.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** اعمل ملف اسمه فيه قوسين مربعين: [[Set-Content -LiteralPath 'report[1].txt' x]]، وبعدين [[Test-Path 'report[1].txt']] و [[Test-Path -LiteralPath 'report[1].txt']].`, done: R`العادي بيرجّع False مع إن الملف موجود (لأن القوسين wildcard)، و [[-LiteralPath]] بيرجّع True. وخد بالك: [[Test-Path '']] في 7 بيرجّع False، وفي 5.1 بيطلع error [[because it is an empty string]].`, sol: R`~~~powershell
Set-Content -LiteralPath 'report[1].txt' x
Test-Path 'report[1].txt'
Test-Path -LiteralPath 'report[1].txt'
Test-Path ''
~~~

~~~text الناتج (7.7)
False
True
False
~~~

~~~text السطر الأخير في 5.1
Test-Path : Cannot bind argument to parameter 'Path' because it is an empty string.
~~~

**ليه:** في الـ [[-Path]] العادي [[[1]]] wildcard معناها «حرف من اللي جوه القوسين»، فـ PowerShell دوّر على [[report1.txt]] ومش لاقيه. [[-LiteralPath]] بياخد الاسم حرف بحرف. أي سكربت بيلف على ملفات حقيقية (صور وتحميلات فيها [[[1]]] كتير) لازم يستخدم [[-LiteralPath]]. ونص فاضي في 5.1 error بيوقف السكربت لو [[ErrorAction]] Stop، وفي 7 False.` },
            { lvl: 'تطبيق', t: R`**ابني:** سطر بيعمل [[.env]] من [[.env.example]] بس لو مش موجود، ويطبع [[created]] أو [[exists]]: [[if (-not (Test-Path .env)) { Copy-Item .env.example .env; 'created' } else { 'exists' }]]. شغّله مرتين.`, done: R`أول مرة طبع [[created]] والتانية [[exists]]، ولو عدّلت [[.env]] بين المرتين التعديل لسه موجود (السطر مبيكتبش فوقه).`, sol: R`~~~powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env; 'created' } else { 'exists' }
if (-not (Test-Path .env)) { Copy-Item .env.example .env; 'created' } else { 'exists' }
~~~

~~~text الناتج (7.7 و 5.1)
created
exists
~~~

**ليه:** [[-not]] بيعكس النتيجة، والقوسين حوالين [[Test-Path .env]] لازمين عشان يتنفذ الأول. التشغيلة التانية لقت الملف فمعملتش حاجة، فأي تعديل في [[.env]] بين المرتين بيفضل. ده نفس منطق «اعمل لو مش موجود» اللي هيتكرر في كل سكربت تجهيز.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فيه [[a.txt]] بس. توقّع ناتج [[Test-Path a.txt, nope.txt]] و [[Test-Path *.txt]] و [[Test-Path *.zzz]] قبل ما تشغّل.`, done: R`الأول بيرجّع سطرين [[True]] و [[False]] (واحد لكل مسار)، و [[*.txt]] بيرجّع [[True]] لأن فيه ملف واحد على الأقل بيطابق، و [[*.zzz]] بيرجّع [[False]]. نفس الناتج في 7 و 5.1.`, sol: R`~~~powershell
Test-Path a.txt, nope.txt
Test-Path *.txt
Test-Path *.zzz
~~~

~~~text الناتج (فولدر فيه a.txt بس، 7.7 و 5.1)
True
False
True
False
~~~

**ليه:** [[-Path]] بياخد لستة فبيرجّع نتيجة لكل مسار بالترتيب. والـ wildcard بيرجّع True لو فيه حاجة **واحدة** على الأقل بتطابق. فـ [[Test-Path *.log]] طريقة سريعة تسأل «فيه أي لوج هنا؟» من غير ما تعدّ.` },
          ],
          deep: {
            why: "تتأكد إن ملف أو فولدر موجود قبل ما تعمل حاجة. مش هيطلع error، هيرجع True أو False.",
            how: R`[[Test-Path "C:\file.txt"]] بيرجّع [[True]] أو [[False]] ومبيطلعش error لو الحاجة مش موجودة. و [[-PathType Container]] بيرجّع True بس لو المسار فولدر، و [[-PathType Leaf]] بس لو ملف، فتفرّق بين الاتنين لو ليهم نفس الاسم.

الـ wildcard شغال: [[Test-Path *.log]] بيقولك فيه ولو ملف log واحد ولا لأ.

في السكربتات: [[if (Test-Path $file) { ... }]] قبل ما تتعامل مع الملف، و [[if (-not (Test-Path $dir)) { New-Item -ItemType Directory $dir }]] عشان تعمل فولدر لو مش موجود. وافتكر إن Test-Path بيقول «موجود» بس، مش إن الملف سليم أو إنك تقدر تقراه.`,
            when: "في أي سكربت قبل ما يتعامل مع ملف. تتأكد إن .env موجود قبل التشغيل.",
            mistakes: R`تنسى علامات التنصيص حوالين مسار فيه مسافات. أو تفتكر [[Test-Path]] بيقولك إن الملف «سليم» أو «تقدر تقراه»: هو بيقول موجود بس. أو تكتب [[if (Test-Path $file -eq $false)]] بدل [[if (-not (Test-Path $file))]]، فـ [[-eq]] تتبعت لـ Test-Path كأنها parameter وتطلع error.`
          },
          teach: R`## الفكرة

[[Test-Path]] بيرجّع [[True]] أو [[False]]: المسار ده موجود ولا لأ. مش بيطلع error أبدًا لو مش موجود، وده اللي مخليه ينفع جوه [[if]]. اتجرب في PowerShell 7.6 في فولدر فيه [[.env.example]] ومفيهوش [[.env]].

---

## ١. [[Test-Path .env]]

~~~text الناتج
False
~~~

[[False]] = مش موجود. [[True]] و [[False]] اسمهم boolean: نوع قيمته واحدة من الاتنين دول بس. وجربت [[Test-Path .env.example]] فرجّع [[True]].

---

## ٢. [[if (Test-Path .env) { "found" } else { "missing" }]]

ده أول [[if]] في التاب، فنفكه:

~~~text شكل الـ if
if  ( الشرط )  { لو True }  else  { لو False }
~~~

| الحتة | معناها |
|---|---|
| [[if]] | «لو» |
| [[(Test-Path .env)]] | الشرط بين أقواس عادية. بيتنفذ ويطلع True أو False |
| [[{ "found" }]] | الكود اللي يتنفذ لو True |
| [[else]] | «وإلا» |
| [[{ "missing" }]] | الكود اللي يتنفذ لو False |

و [["found"]] لوحدها: نص بين علامات تنصيص في PowerShell بيتطبع على طول، من غير echo.

~~~text الناتج (مفيش .env)
missing
~~~

ونفس السطر بـ [[.env.example]] طبع [[found]].

---

## ٣. ملف ولا فولدر؟ [[-PathType]]

| الأمر | الناتج | ليه |
|---|---|---|
| [[Test-Path src -PathType Container]] | [[True]] | [[src]] فولدر، والفولدر اسمه Container (حاوية) |
| [[Test-Path src -PathType Leaf]] | [[False]] | Leaf (ورقة شجر) يعني ملف، و src مش ملف |
| [[Test-Path src\server.js -PathType Leaf]] | [[True]] | ده ملف |

---

## ٤. العكس: [[-not]]

~~~powershell
if (-not (Test-Path logs)) { "no logs" }
~~~

~~~text الناتج
no logs
~~~

[[-not]] بيقلب: True تبقى False والعكس. والأقواس حوالين [[(Test-Path logs)]] لازمة عشان [[-not]] تتطبق على الناتج.

---

## ٥. اسأل أسئلة أدق: بالتاريخ، وبالاستبعاد، وهل الاسم نفسه ينفع

~~~powershell
New-Item -ItemType File -Path backup\db.bak, backup\db.log, 'backup\[1].bak' -Value 'x' -Force | Out-Null
(Get-Item backup\db.bak).LastWriteTime = (Get-Date).AddDays(-10)
Test-Path -Path backup\*.bak
Test-Path -Path backup\*.log -Exclude *.log
Test-Path -Path backup\db.bak -OlderThan (Get-Date).AddDays(-7)
Test-Path -Path backup\db.log -NewerThan (Get-Date).AddHours(-1)
Test-Path -Path 'backup\[1].bak'
Test-Path -LiteralPath 'backup\[1].bak'
Test-Path -Path 'C:\nothing\report.txt' -IsValid
Test-Path -Path 'Z:\nothing\report.txt' -IsValid
Test-Path -Path 'C:\bad|name.txt' -IsValid
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
True
False
True
True
False
True
True
False
False
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Test-Path -Path backup\*.bak]] | المسار اللي بتسأل عليه، وبيقبل wildcard: [[True]] لو أي حاجة طابقت | «فيه أي backup في الفولدر؟» قبل ما سكربت يكمّل |
| [[Test-Path -Exclude *.log]] | بيشيل اللي بيطابق من النتيجة قبل ما يجاوب. كل اللي طابق [[*.log]] اتشال فبقى [[False]] | «فيه ملفات غير اللوجات؟» |
| [[Test-Path -OlderThan (Get-Date).AddDays(-7)]] | [[True]] لو الملف موجود **و** آخر تعديل فيه أقدم من التاريخ ده. خليت [[db.bak]] عمره 10 أيام بـ [[LastWriteTime]] | سكربت تنضيف: الـ backup ده قديم ولازم يتعمل تاني؟ |
| [[Test-Path -NewerThan (Get-Date).AddHours(-1)]] | العكس: موجود واتعدّل بعد التاريخ ده | تتأكد إن مهمة الليل عملت ملف جديد فعلًا، مش إن الملف القديم لسه موجود وخلاص |
| [[Test-Path -LiteralPath 'backup\[1].bak']] | الاسم حرف حرف. مع [[-Path]] قال [[False]] والملف موجود، لأن [[[1]]] اتفهمت wildcard | أي اسم فيه [[[ ]]]. ودي أخطر حالة: [[False]] غلط ممكن يخلي سكربت يعمل الملف تاني أو يكتب فوقه |
| [[Test-Path -IsValid]] | مبيدوّرش على الملف خالص: بيسأل «الاسم ده مكتوب صح كمسار؟». [[C:\nothing\report.txt]] مش موجود بس [[True]]، و [[\|]] ممنوع في أسماء ويندوز فـ [[False]]، و [[Z:]] قال [[False]] لأن الدرايف ده مش موجود على الجهاز | تتأكد من اسم ملف كتبه اليوزر أو جاي من ملف إعدادات قبل ما تحاول تعمله |

---

## ٦. ركّب المسار وفكّه: [[Join-Path]] و [[Split-Path]] و [[Resolve-Path]]

قبل ما تسأل [[Test-Path]] لازم يبقى معاك المسار نفسه. التلات أوامر دول بيركّبوه ويفكّوه من غير ما تلزق نصوص بإيدك وتنسى [[\]]:

~~~powershell
New-Item -ItemType File -Path app\src\main.js, 'app\[v1]\old.js', app\.cache\x.tmp -Value 'x' -Force | Out-Null
(Get-Item app\.cache -Force).Attributes = 'Directory, Hidden'
Join-Path -Path app -ChildPath src
Join-Path app src main.js
Join-Path -Path app -ChildPath src -AdditionalChildPath lib, util.js
Join-Path -Path app\src -ChildPath *.js -Resolve | Split-Path -Leaf
Join-Path -Path report -ChildPath jan -Extension .csv
$f = 'C:\work\app\src\main.test.js'
Split-Path -Path $f -Parent
Split-Path -Path $f -Leaf
Split-Path -Path $f -LeafBase
Split-Path -Path $f -Extension
Split-Path -Path $f -Qualifier
Split-Path -Path $f -IsAbsolute
Split-Path -Path 'src\main.js' -IsAbsolute
Split-Path -Path app\src\*.js -Resolve | Split-Path -Leaf
Resolve-Path -Path app\src | Split-Path -Leaf
Resolve-Path -LiteralPath 'app\[v1]' | Split-Path -Leaf
Resolve-Path -Path app\src\main.js -Relative
(Resolve-Path -Path src\main.js -RelativeBasePath app).Path
Resolve-Path -Path src\main.js -RelativeBasePath app -Relative
@(Resolve-Path -Path app\* | Split-Path -Leaf) -join ', '
@(Resolve-Path -Path app\* -Force | Split-Path -Leaf) -join ', '
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
app\src
app\src\main.js
app\src\lib\util.js
main.js
report\jan.csv
C:\work\app\src
main.test.js
main.test
.js
C:
True
False
src
src
[v1]
.\app\src\main.js
C:\Users\student\lab\app\src\main.js
.\src\main.js
[v1], src
.cache, [v1], src
~~~

في Windows PowerShell 5.1 السطور العادية طلعت زيها، وكل parameter من دول طلّع [[A parameter cannot be found that matches parameter name ...]] لأنه مش موجود هناك: [[-AdditionalChildPath]] و [[-Extension]] (في الاتنين) و [[-LeafBase]] و [[-RelativeBasePath]] و [[-Force]] بتاع [[Resolve-Path]]. و [[Join-Path app src main.js]] (تلات أجزاء من غير أسماء) طلّع [[A positional parameter cannot be found that accepts argument 'main.js'.]]، لأن 5.1 بياخد جزئين بس.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Join-Path -Path app -ChildPath src]] | بيلزق الجزئين بالفاصل الصح ([[\]] على ويندوز و [[/]] على لينكس)، وبيشيل الفاصل الزيادة لو الجزء الأول خلصان بـ [[\]] | أي مسار بتركّبه في سكربت: [[Join-Path $PSScriptRoot logs]] بدل [["$PSScriptRoot\logs"]] |
| [[Join-Path -AdditionalChildPath lib, util.js]] | أجزاء زيادة بعد [[-ChildPath]]. في PowerShell 7 تقدر تكتبهم ورا بعض من غير أسماء: [[Join-Path app src main.js]] | مسار عميق في سطر واحد بدل [[Join-Path (Join-Path a b) c]] اللي لازم في 5.1 |
| [[Join-Path -Resolve]] | بعد ما يركّب، بيحوّل المسار لملفات موجودة فعلًا، وبيفهم wildcard: [[app\src\*.js]] رجّع [[main.js]]. لو اسم صريح مش موجود بيطلع [[Cannot find path ... because it does not exist.]]، لكن wildcard ملهاش تطابق بترجّع ولا حاجة من غير error (جربتها: [[0]] عناصر) | تتأكد إن المسار اللي ركّبته موجود، أو تجيب الملفات اللي بتطابق في خطوة واحدة |
| [[Join-Path -Extension .csv]] | بيحط امتداد في آخر المسار (أو بيبدّل الامتداد اللي موجود). PowerShell 7 بس | تعمل اسم ملف تقرير من اسم واحد: [[jan]] → [[jan.csv]] |
| [[Split-Path -Path $f -Parent]] | الفولدر اللي فيه الملف. ده الافتراضي لو مكتبتش حاجة | تعرف فولدر الملف عشان تحط جنبه ملف تاني |
| [[Split-Path -LeafBase]] | اسم الملف من غير الامتداد الأخير: [[main.test.js]] → [[main.test]]. PowerShell 7 بس | تعمل اسم جديد من اسم قديم: [[report.csv]] → [[report.json]] |
| [[Split-Path -Extension]] | الامتداد الأخير بس بالنقطة: [[.js]]. PowerShell 7 بس. في 5.1 استخدم [[(Get-Item $f).Extension]] أو [[[IO.Path]::GetExtension($f)]] | تفرز ملفات حسب نوعها |
| [[Split-Path -Qualifier]] | الدرايف بس من أول المسار: [[C:]] | تعرف الملف على أنهي ديسك قبل ما تحسب المساحة |
| [[Split-Path -IsAbsolute]] | [[True]] لو المسار كامل من الدرايف، و [[False]] لو نسبي زي [[src\main.js]] | سكربت بياخد مسار من اليوزر: لو نسبي، ركّبه على [[$PSScriptRoot]] أو المكان الحالي |
| [[Split-Path -Resolve]] | بيفك المسار بعد ما يحوّله لملفات موجودة، فبيقبل wildcard | نادر: لستة ملفات بتطابق pattern، بس [[Get-ChildItem]] بيعمل نفس الحكاية وأوضح |
| [[Resolve-Path -Path app\src]] | بيحوّل مسار نسبي أو فيه wildcard لمسار كامل موجود فعلًا، وبيطلع error لو مش موجود | قبل ما تبعت مسار لبرنامج برّه PowerShell (البرامج دي مبتفهمش [[~]] ولا المسارات النسبية بتاعة PowerShell) |
| [[Resolve-Path -LiteralPath 'app\[v1]']] | الاسم حرف حرف من غير wildcards | أسماء فيها [[[ ]]] |
| [[Resolve-Path -Relative]] | بيرجّع المسار نسبي للمكان الحالي ([[.\app\src\main.js]]) بدل الكامل | تطبع مسارات قصيرة في تقرير، أو تحطها في ملف إعدادات ينفع ينتقل لجهاز تاني |
| [[Resolve-Path -RelativeBasePath app]] | بيحسب المسار النسبي من الفولدر ده بدل المكان الحالي، ومع [[-Relative]] الناتج بيبقى نسبي ليه ([[.\src\main.js]]). PowerShell 7 بس | سكربت بيلف على مشروع ومحتاج مسارات نسبية لجذر المشروع، مش للمكان اللي اتشغّل منه |
| [[Resolve-Path -Force]] | بيشوف العناصر المخفية كمان مع الـ wildcard: [[.cache]] ظهرت. PowerShell 7 بس | تلف على كل محتوى فولدر بما فيه المخفي |

---

## الخلاصة

| عايز | اكتب | في bash |
|---|---|---|
| موجود؟ | [[Test-Path x]] | [[[ -e x ]]] |
| ملف؟ | [[Test-Path x -PathType Leaf]] | [[[ -f x ]]] |
| فولدر؟ | [[Test-Path x -PathType Container]] | [[[ -d x ]]] |
| مش موجود؟ | [[-not (Test-Path x)]] | [[[ ! -e x ]]] |

[[Test-Path]] بيقول «موجود» بس، مش «سليم» ولا «تقدر تقراه».`,
          lines: [
            R`[[Test-Path]] بيسأل: المسار ده موجود؟ ويرجّع [[True]] أو [[False]] بس، من غير error لو مش موجود. شغال مع الملفات والفولدرات، والمسار نسبي للفولدر الحالي، والملفات المخفية بتتحسب موجودة عادي.`,
            R`نفس السؤال جوه [[if]]: لو الناتج True يطبع found، غير كده يطبع missing. ده النمط اللي هتستخدمه في السكربتات قبل ما تقرا ملف أو تنسخه، بدل ما تسيب الأمر يفشل وبعدين تمسك الـ error.`,
          ],
          sol: R`[[Test-Path app]] (موجود) رجّع [[True]] و [[Test-Path nope.txt]] رجّع [[False]]، والسطر التاني في المثال طبع [[missing]] عشان مكانش عندي .env.

خد بالك إن [[Test-Path]] مش بيطلع error أبدًا لو الملف مش موجود، بيرجع False وبس، وده اللي مخليه مناسب لـ [[if]]. ولو عايز تفرق بين ملف وفولدر استخدم [[-PathType Leaf]] للملف و [[-PathType Container]] للفولدر: [[Test-Path app -PathType Leaf]] هترجع False لأن app فولدر.`
        },
        {
          cmd: "Get-Item",
          title: "بيانات ملف واحد",
          desc: R`[[Get-Item]] بيجيب object واحد لملف أو فولدر بكل بياناته (من غير محتواه، المحتوى ده شغل Get-Content). أهم الخصائص: [[Length]] الحجم بالبايت، و [[LastWriteTime]] آخر تعديل، و [[CreationTime]] وقت الإنشاء، و [[Extension]] الامتداد، و [[FullName]] المسار الكامل.

الأقواس الهلالية في [[(Get-Item .\app.log).Length]] معناها «نفّذ الأمر ده الأول، وبعدين خد من الناتج الخاصية دي». من غير الأقواس PowerShell هيعتبر [[.Length]] جزء من اسم الملف. وفي السطر التالت [[Format-List *]] بيعرض كل الخصائص في قايمة، كل خاصية في سطر، والنجمة يعني «كلهم» بدل الكام عمود اللي بيظهروا افتراضيًا.

في bash أقرب حاجة [[stat app.log]]. والحجم تقدر تحوّله على طول: [[(Get-Item .\app.log).Length / 1KB]] بالكيلو، لأن [[1KB]] و [[1MB]] أرقام جاهزة في PowerShell. وخلي بالك: الفولدر مفيهوش Length، حجمه بيتحسب بـ Measure-Object (المستوى التاني).`,
          example: R`(Get-Item .\app.log).Length
(Get-Item .\app.log).LastWriteTime
Get-Item .\app.log | Format-List *`,
          try: "اعرف حجم وتاريخ آخر تعديل لأي ملف.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** اعرف حجم ملف بالكيلو: [[(Get-Item .\app.log).Length / 1KB]].`, done: R`رقم بكسور، ولو قسمت [[Length]] على 1024 بإيدك بيطلع نفس الرقم.`, sol: R`~~~powershell
('x' * 3000) | Set-Content app.log
(Get-Item .\app.log).Length
(Get-Item .\app.log).Length / 1KB
[math]::Round((Get-Item .\app.log).Length / 1KB, 2)
~~~

~~~text الناتج (7.7 و 5.1)
3002
2.931640625
2.93
~~~

**ليه:** [[Length]] بالبايت: ٣٠٠٠ حرف + سطر جديد ([[CRLF]] = ٢ بايت). و [[1KB]] رقم جاهز في PowerShell = 1024 (وفيه [[1MB]] و [[1GB]])، فالقسمة بتدّي كيلوبايت. [[3002 / 1024]] بإيدك نفس الرقم. و [[[math]::Round(x, 2)]] بيقرّب لرقمين بعد العلامة للعرض.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** جرّب [[(Get-Item .).Length]] على فولدر فيه ملفات كبيرة.`, done: R`بيرجّع [[1]] مش حجم الفولدر (اتجرّب في 7 و 5.1): الفولدر مالوش Length، و PowerShell بيدّي أي object لوحده Length و Count بـ 1. حجم الفولدر محتاج Measure-Object (درس جاي).`, sol: R`~~~powershell
(Get-Item .).Length
(Get-Item .).Count
~~~

~~~text الناتج (7.7 و 5.1)
1
1
~~~

**ليه:** [[DirectoryInfo]] مفيهاش property اسمها [[Length]] (افتكر تمرين Get-Member). بس PowerShell بيدّي أي object لوحده [[Count]] و [[Length]] قيمتهم [[1]] عشان الكود اللي بيعدّ يشتغل على عنصر واحد زي array. فالـ [[1]] ده «object واحد»، مش حجم. حجم الفولدر: [[(Get-ChildItem . -Recurse -File | Measure-Object Length -Sum).Sum]] (وحدة الـ pipeline).` },
            { lvl: 'تحدي', t: R`**مسألة:** احسب الملف ده اتعدّل من كام يوم: [[((Get-Date) - (Get-Item f.txt).LastWriteTime).Days]]. وبعدين غيّر التاريخ بـ [[(Get-Item f.txt).LastWriteTime = '2020-01-01']] واحسب تاني.`, done: R`أول مرة [[0]] لملف لسه معمول، وبعد تغيير التاريخ الرقم أكتر من ١٠٠٠، و [[(Get-Item f.txt).LastWriteTime.Year]] بيقول [[2020]].`, sol: R`~~~powershell
'f' | Set-Content f.txt
((Get-Date) - (Get-Item f.txt).LastWriteTime).Days
(Get-Item f.txt).LastWriteTime = '2020-01-01'
((Get-Date) - (Get-Item f.txt).LastWriteTime).Days
(Get-Item f.txt).LastWriteTime.Year
~~~

~~~text الناتج (التشغيل يوم ٢٣ ديسمبر ٢٠٢٦، 7.7 و 5.1)
0
2548
2020
~~~

**ليه:** طرح تاريخين بيدّي [[TimeSpan]] (مدة)، و [[.Days]] عدد الأيام الكاملة فيها. و [[LastWriteTime]] property بتتكتب: لما حطيت فيها نص PowerShell حوّله لتاريخ وغيّر تاريخ الملف على الديسك فعلًا. دي الطريقة اللي هتختبر بيها أي سكربت تنضيف «أقدم من ٧ أيام» من غير ما تستنى أسبوع (مشروع سلّة المحذوفات).` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[(Get-Item .\nope.log).Length]] على ملف مش موجود بيطلع أحمر. اقرا الرسالة، واكتب سطر بيطبع الحجم لو الملف موجود و [[missing]] لو لأ.`, done: R`الرسالة [[Cannot find path '...\nope.log' because it does not exist.]]، والسطر [[if (Test-Path .\nope.log) { (Get-Item .\nope.log).Length } else { 'missing' }]] بيطبع [[missing]] من غير ولا أحمر.`, sol: R`~~~powershell
(Get-Item .\nope.log).Length
if (Test-Path .\nope.log) { (Get-Item .\nope.log).Length } else { 'missing' }
~~~

~~~text الناتج (7.7 و 5.1)
Get-Item: Cannot find path 'C:\Users\student\lab\nope.log' because it does not exist.
missing
~~~

**ليه:** [[Get-Item]] بيجيب حاجة **لازم** تكون موجودة، فلما مش موجودة بيطلّع error. [[Test-Path]] بيسأل الأول. وفيه طريقة تانية: [[Get-Item .\nope.log -ErrorAction SilentlyContinue]] بترجّع لا شيء من غير أحمر، بس الـ [[if]] أوضح للي بيقرا.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** اعمل [[hid.txt]] وخبّيه بـ [[attrib +h hid.txt]]. جرّب [[Get-Item .\hid.txt]]، ولاقي من [[Get-Help Get-Item -Parameter *]] الـ parameter اللي يخليه يشوفه.`, done: R`من غيره بيطلع [[Could not find item ...\hid.txt.]] مع إن الملف موجود، وبـ [[-Force]] بيرجعه و [[.Attributes]] فيها [[Hidden]]. نفس الكلام في 7 و 5.1.`, sol: R`~~~powershell
'h' | Set-Content hid.txt
attrib +h hid.txt
Get-Item .\hid.txt
Get-Item .\hid.txt -Force
(Get-Item .\hid.txt -Force).Attributes
~~~

~~~text الناتج (7.7 و 5.1)
Get-Item: Could not find item C:\Users\student\lab\hid.txt.
Hidden, Archive
~~~

**ليه:** [[Get-Item]] زي [[Get-ChildItem]] مبيشوفش المخفي من غير [[-Force]]، حتى لو كتبت اسمه بالظبط، والرسالة بتقول «مش لاقيه» مش «مخفي»، فده فخ. [[-Force]] لقيته في [[(Get-Help Get-Item).parameters.parameter.name]]. و [[Attributes]] بترجّع كل الـ flags: [[Hidden]] اللي حطيناه و [[Archive]] (الملف اتعدّل).` },
          ],
          deep: {
            why: "جلب object يمثّل ملف أو فولدر بكل properties بتاعته: الحجم، وتاريخ الإنشاء، والامتداد.",
            how: R`[[Get-Item "file.txt"]] بيرجّع object واحد للملف، فيه [[Length]] (الحجم بالبايت)، و [[CreationTime]]، و [[LastWriteTime]]، و [[Extension]]، و [[FullName]] (المسار الكامل)، وغيرهم. ولو المسار فولدر بيرجّع object الفولدر نفسه، مش اللي جواه زي [[Get-ChildItem]].

بعد ما تجيب الـ object تقرا منه بالنقطة: [[(Get-Item "file.txt").Length]]. ولو مش عارف اسم الخاصية، [[Get-Item file.txt | Get-Member -MemberType Property]] أو [[Format-List *]] يوريك الكل.

ولو الملف مش موجود بيطلع error «Cannot find path»، فلو مش متأكد ابدأ بـ [[Test-Path]]. و [[Get-ItemProperty]] قريب منه، بس بيرجّع الخصائص كـ key-value، وده اللي بيتستخدم مع الـ registry.`,
            when: "تعرف آخر تعديل على ملف. تجيب الحجم. تستخدم metadata في سكربت.",
            mistakes: "الخلط بينه وبين Get-Content. Get-Item بيجيب معلومات الملف، Get-Content بيجيب محتواه."
          },
          teach: R`## الفكرة

[[Get-Item]] بيرجّع object **واحد** للملف: بياناته (الحجم والتواريخ والمسار)، من غير المحتوى. الأمثلة اتجربت على [[app.log]] حجمه 1139 بايت، في PowerShell 7.6.

---

## ١. [[(Get-Item .\app.log).Length]]

بترتيب التنفيذ:

1. [[Get-Item .\app.log]] جوه الأقواس بيتنفذ الأول ويرجّع object الملف.
2. [[.Length]] بتاخد من الـ object خانة الحجم.

~~~text الناتج
1139
~~~

الرقم بالبايت. عايزه بالكيلو؟

~~~powershell
(Get-Item .\app.log).Length / 1KB
~~~

~~~text الناتج
1.1123046875
~~~

لأن 1139 ÷ 1024 = 1.112... و [[1KB]] رقم جاهز = 1024.

---

## ٢. [[(Get-Item .\app.log).LastWriteTime]]

~~~text الناتج
Tuesday, October 6, 2026 9:37:42 AM
~~~

ده object تاريخ مش نص، فتقدر تاخد منه كمان: [[.Year]] أو [[.Hour]]، أو تقارنه بتاريخ تاني. وشكل الطباعة بيتبع لغة ويندوز.

---

## ٣. [[Get-Item .\app.log | Format-List *]]

[[Get-Item .\app.log]] لوحده بيطبع سطر واحد زي Get-ChildItem (Mode و LastWriteTime و Length و Name). الخانات التانية موجودة بس مستخبية. [[Format-List]] بيعرض الخانات كقايمة، كل خانة في سطر، و [[*]] يعني «كلها».

~~~text جزء من الناتج (المسارات اتختصرت)
PSChildName         : app.log
PSIsContainer       : False
Mode                : -a---
BaseName            : app
Name                : app.log
Length              : 1139
DirectoryName       : C:\...\lab
IsReadOnly          : False
Exists              : True
FullName            : C:\...\lab\app.log
Extension           : .log
CreationTime        : 10/6/2026 9:37:42 AM
CreationTimeUtc     : 10/6/2026 6:37:42 AM
LastAccessTime      : 10/6/2026 9:37:42 AM
LastWriteTime       : 10/6/2026 9:37:42 AM
Attributes          : Archive
~~~

### أهم الخانات

| الخانة | معناها |
|---|---|
| [[Name]] / [[BaseName]] / [[Extension]] | الاسم كامل / من غير امتداد / الامتداد بس |
| [[FullName]] | المسار الكامل |
| [[DirectoryName]] | الفولدر اللي هو فيه |
| [[PSIsContainer]] | فولدر؟ هنا [[False]] |
| [[CreationTime]] / [[LastWriteTime]] | اتعمل إمتى / اتعدل إمتى |
| [[...Utc]] | نفس الوقت بتوقيت جرينتش: الفرق ٣ ساعات هنا لأن ساعة الجهاز على UTC+3 |
| [[Attributes]] | [[Archive]] = ملف عادي |

---

## فخ: [[.Length]] على فولدر

جربت [[(Get-Item .\src).Length]] على فولدر فطلع [[1]] (في 7.6 و 5.1). الفولدر معندوش خاصية Length أصلًا، فـ PowerShell بيرجّع «عدد الحاجات» اللي في إيدك: object واحد = 1. يعني الرقم ده **مش** حجم. و [[Get-Item .\src | Select-Object Name, Length]] بيوريها صح: عمود Length فاضي. حجم الفولدر بيتحسب بـ Measure-Object.

---

## ٤. [[Set-Item]] و [[Invoke-Item]]

[[Set-Item]] بيغيّر **قيمة** العنصر نفسه، وده معناه حاجة مختلفة حسب الدرايف. على [[C:]] الملفات ملهاش «قيمة» فبيرفض ([[Set-Item notes.txt -Value 'y']] طلّع [[Provider operation stopped because the provider does not support this operation.]] في 7.7 و 5.1)، لكن على [[env:]] و [[variable:]] و [[function:]] بيشتغل:

~~~powershell
Set-Item -Path env:LAB_MODE -Value 'test'
$env:LAB_MODE
Set-Item -Path variable:count -Value 5
$count
Set-Item -Path function:Get-Lab -Value { 'lab function' }
Get-Lab
'x' | Set-Content notes.txt
Invoke-Item notes.txt -WhatIf
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
test
5
lab function
What if: Performing the operation "Invoke Item" on target "Item: C:\Users\student\lab\notes.txt".
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Set-Item env:LAB_MODE]] | يعمل متغير بيئة أو يغيّره للجلسة دي، بالظبط زي [[$env:LAB_MODE = 'test']]، وطبعناه بعدها فطلع [[test]] |
| [[Set-Item variable:count]] | يعمل متغير PowerShell عادي أو يغيّره، بالظبط زي [[$count = 5]]، وطبعناه فطلع [[5]] |
| [[Set-Item function:Get-Lab]] | يعمل دالة من script block، ونديناها فرجّعت [[lab function]]. مفيد لما اسم الدالة جاي في متغير ومش مكتوب في السكربت |
| [[Invoke-Item]] | يفتح الملف بالبرنامج المربوط بامتداده، زي الدبل كليك ([[ii]] اختصاره). [[Invoke-Item .]] بيفتح الفولدر في File Explorer. هنا [[-WhatIf]] عشان ميفتحش حاجة |

---

## ٥. parameters الـ [[Get-Item]]: المخفي، والاستبعاد، والأسماء الغريبة، والـ streams

~~~powershell
New-Item -ItemType File -Path 'docs\[v2] notes.txt', docs\a.log, docs\b.txt, docs\.secret -Value 'x' -Force | Out-Null
(Get-Item docs\.secret).Attributes = 'Hidden'
Set-Content docs\b.txt -Value 'source: web' -Stream origin
Set-Location docs
try { Get-Item .secret -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
(Get-Item .secret -Force).Name
(Get-Item -Path *.* -Exclude *.log).Name
(Get-Item -LiteralPath '[v2] notes.txt').Name
@(Get-Item -Path '[v2] notes.txt').Count
Get-Item b.txt -Stream * | Select-Object Stream, Length
Get-Content b.txt -Stream origin
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
ItemNotFound,Microsoft.PowerShell.Commands.GetItemCommand
.secret
[v2] notes.txt
b.txt
[v2] notes.txt
0

Stream Length
------ ------
:$DATA      1
origin     13
source: web
~~~

Windows PowerShell 5.1 طلّع نفس السطور، بس [[b.txt]] قبل [[[v2] notes.txt]] في السطر التالت والرابع (فرق في الترتيب بس).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Item .secret -Force]] | من غيره [[Get-Item]] مبيشوفش الملفات المخفية خالص وبيقول [[ItemNotFound]] كأنها مش موجودة. [[-Force]] بيجيبها | ملفات مخفية زي [[.env]] أو [[desktop.ini]]، أو لما سكربت يقول «مش موجود» وانت شايف الملف بـ [[ls -Force]] |
| [[Get-Item -Path *.* -Exclude *.log]] | مع wildcard، بيشيل الأسماء اللي بتطابق الـ pattern. هنا جاب كل حاجة فيها نقطة ما عدا [[a.log]] (والمخفي مطلعش لأن مفيش [[-Force]]) | تجيب «كل الملفات ما عدا نوع معيّن» عشان تعدّل خصائصها |
| [[Get-Item -LiteralPath '[v2] notes.txt']] | الاسم حرف حرف. مع [[-Path]] رجّع [[0]] عناصر من غير error، لأن [[[v2]]] اتفهمت wildcard ملهاش تطابق | أي اسم فيه [[[ ]]]: ملفات متحمّلة من النت، نسخ [[[1]]]، فولدرات مشاريع |
| [[Get-Item b.txt -Stream *]] | على NTFS الملف ممكن يبقى فيه أكتر من «stream». المحتوى العادي اسمه [[:$DATA]]، وأي برنامج يقدر يضيف streams تانية جنبه. [[*]] بيعرضهم كلهم بأحجامهم | ويندوز بيحط stream اسمه [[Zone.Identifier]] على الملفات اللي اتحمّلت من النت، وده اللي بيخلي SmartScreen يسألك. [[Get-Item ملف -Stream *]] بيوريك هو موجود ولا لأ |

[[Set-Content -Stream origin]] كتب stream تاني جنب المحتوى العادي، و [[Get-Content -Stream origin]] قراه. الـ [[Length]] بتاع الملف في [[ls]] بيعدّ [[:$DATA]] بس (1 بايت)، فالـ streams مبتظهرش في الحجم. وده سبب إن [[Unblock-File]] (بيمسح [[Zone.Identifier]]) بيشتغل من غير ما الملف يتغيّر.

---

## الخلاصة

| عايز | اكتب | في bash |
|---|---|---|
| الحجم | [[(Get-Item f).Length]] | [[stat -c %s f]] |
| آخر تعديل | [[(Get-Item f).LastWriteTime]] | [[stat -c %y f]] |
| كل حاجة | [[Get-Item f | Format-List *]] | [[stat f]] |

[[Get-Item]] = بيانات الملف. [[Get-Content]] = اللي مكتوب جوّاه.`,
          lines: [
            R`[[Get-Item]] بيرجّع object الملف نفسه (مش محتواه)، والأقواس بتنفّذه الأول وبعدين النقطة بتقرا منه [[Length]]: الحجم بالبايت. القسمة على [[1KB]] أو [[1MB]] بتحوّله كيلو أو ميجا: [[(Get-Item .\app.log).Length / 1KB]].`,
            R`[[LastWriteTime]] تاريخ ووقت آخر مرة الملف اتكتب فيه، بتوقيت جهازك. القيمة object من نوع DateTime مش نص، فتقدر تقارنها: [[(Get-Item .\app.log).LastWriteTime -lt (Get-Date).AddDays(-7)]] بيقولك الملف أقدم من أسبوع ولا لأ.`,
            R`[[Format-List *]] بيعرض **كل** الـ properties سطر سطر، لأن العرض العادي بيختار كام عمود بس. استخدمه عشان تكتشف إيه المتاح، بس ناتجه للشاشة بس: متبعتوش لأمر تاني ولا لملف بيانات.`,
          ],
          sol: R`[[(Get-Item .\app.log).Length]] بيرجع رقم بالبايت زي [[1532]]، و [[.LastWriteTime]] بيرجع التاريخ والوقت. ولو عايز الحجم بالكيلو: [[(Get-Item .\app.log).Length / 1KB]].

لو جربتها على فولدر هتلاقي [[.Length]] بيرجع [[1]] (جربتها في 7.6 و 5.1)، وده مش حجم: الفولدر (DirectoryInfo) مفيهوش Length، فـ PowerShell بيرجع عدد الحاجات اللي في إيدك (object واحد). حجمه لازم يتحسب بـ Measure-Object (درس Measure-Object). ولو الملف بيبدأ بنقطة زي [[.env]] على لينكس أو الماك، [[Get-Item]] مش هيلاقيه إلا بـ [[-Force]] لأنه مخفي هناك، أما على ويندوز النقطة مش بتخفي حاجة.`
        }
      ]
    }
]);
