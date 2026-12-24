// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "التنقل",
      l: 1,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`جرد مشروع`, what: R`في فولدر مشروع عندك، [[Get-ChildItem -Recurse -File -Name]] بيطلّع كل ملف بمساره النسبي. احفظه في [[inventory.txt]] بـ [[>]]، وبعدين اعمل نفس الحاجة بـ [[-Force]] في ملف تاني وقارن. من درس «اعرض الملفات».`, done: R`كل سطر في الملف مسار نسبي زي [[src\app.js]] مش مسار كامل، والملف التاني فيه سطور زيادة لملفات مخفية (زي اللي جوه [[.git]] لو المشروع git).`, sol: R`**هتشوف إيه:** ملفين نص، كل سطر فيهم مسار نسبي، والفرق بينهم هو المخفي.

~~~powershell
Set-Location .\projects\myapp
Get-ChildItem -Recurse -File -Name > ..\..\inventory.txt
Get-ChildItem -Recurse -File -Name -Force > ..\..\inventory-all.txt
Set-Location ..\..
(Get-Content inventory.txt).Count
(Get-Content inventory-all.txt).Count
Get-Content inventory.txt | Select-Object -First 4
Compare-Object (Get-Content inventory.txt) (Get-Content inventory-all.txt) | Select-Object -First 5 -ExpandProperty InputObject
~~~

~~~text الناتج (مشروع تجربة فيه git و node_modules، 7.7 و 5.1)
43
62
package.json
node_modules\lib\f1.js
node_modules\lib\f10.js
node_modules\lib\f11.js
.env
.git\config
.git\description
.git\HEAD
.git\hooks\applypatch-msg.sample
~~~

**ليه كده:** [[-Name]] بيرجّع نص (المسار نسبي للفولدر اللي بدأت منه) بدل objects، فالملف مقروء ومفيهوش أعمدة. والملف بيتحفظ **برّه** المشروع ([[..\..\]]) عشان ميدخلش في الجرد نفسه. [[-Force]] زوّد ١٩ سطر: ملفات [[.git]] (فولدر مخفي) و [[.env]] اللي متخبّي. [[Compare-Object]] بيطلّع اللي في ملف واحد بس (هيتشرح في وحدة «أوامر قوية»).

الغلطة الشائعة: تحفظ [[inventory.txt]] جوه المشروع، فالتشغيلة التانية تلاقيه وتعدّه، والرقم يزيد كل مرة.` },
        { lvl: 'صغير', t: R`مين المخفي هنا`, what: R`[[Get-ChildItem -Hidden]] بيعرض المخفي بس. شغّله في ٣ فولدرات (مشروع، و [[~]]، و [[C:\]]) واكتب كل حاجة مخفية لقيتها وبتاعة مين. من درس «اعرض الملفات» و «اتنقل».`, done: R`عندك لستة لكل فولدر، وكل اسم فيها عمود Mode بتاعه فيه حرف [[h]]، ومفيش ولا اسم منهم ظهر في [[Get-ChildItem]] العادي.`, sol: R`**هتشوف إيه:** المخفي في ٣ أماكن، وكله فيه [[h]] في الـ Mode.

~~~powershell
Get-ChildItem .\projects\myapp -Hidden
Get-ChildItem ~ -Hidden
Get-ChildItem C:\ -Hidden
~~~

~~~text الناتج (7.7، الأسامي القياسية بس)
مشروع:
d--h- .git
-a-h- .env

~:
d--h- AppData
-a-h- NTUSER.DAT
l--hs Application Data
l--hs My Documents
l--hs Start Menu

C:\:
d--hs $Recycle.Bin
d--h- ProgramData
-a-hs pagefile.sys
-a-hs swapfile.sys
d--hs System Volume Information
l--hs Documents and Settings
~~~

**بتاعة مين:**
- [[.git]]: git (تاريخ المشروع كله). و [[.env]] انت خبّيته.
- [[AppData]]: إعدادات وكاش كل البرامج بتاعتك. و [[NTUSER.DAT]]: جزء الـ registry بتاعك (HKCU) كملف.
- اللي الـ Mode بتاعه بيبدأ بـ [[l]]: links قديمة (junctions) موجودة عشان برامج ويندوز XP تلاقي الأسامي القديمة ([[My Documents]] بيشاور على [[Documents]]).
- [[$Recycle.Bin]]: سلة المحذوفات، و [[pagefile.sys]] و [[swapfile.sys]]: الذاكرة الافتراضية، و [[System Volume Information]]: نقط الاستعادة، و [[ProgramData]]: بيانات البرامج لكل اليوزرز.

حرف [[s]] = System. في 5.1 الـ links بتظهر [[d--hsl]] (الـ l في الآخر). ومحدش من دول بيظهر في [[Get-ChildItem]] العادي ([[Get-ChildItem C:\ | Where-Object Name -eq ProgramData]] رجّع ولا حاجة). **متمسحش منهم حاجة**: دي ملفات النظام نفسه.` },
        { lvl: 'متوسط', t: R`لاقي كل مشاريع git عندك`, what: R`من فولدر المشاريع بتاعك، [[Get-ChildItem -Recurse -Directory -Force -Filter .git -Depth 2]] بيلاقي كل فولدر [[.git]]. بعدها ادخل كل مشروع بـ [[Push-Location]] واتأكد إنه فيه [[package.json]] أو لأ بـ [[Get-ChildItem -Filter]]، وارجع بـ [[Pop-Location]]. من كل دروس الوحدة.`, done: R`لستة مسارات مشاريع git، وجنب كل واحد «فيه package.json» أو «مفيش»، وبعد ما خلصت [[Get-Location]] بيطبع نفس الفولدر اللي بدأت منه بالظبط.`, sol: R`**هتشوف إيه:** كل مشروع git، وجنبه فيه [[package.json]] ولا لأ، وانت رجعت مكانك.

~~~powershell find-repos.ps1
$start = (Get-Location).Path
Push-Location .\projects
Get-ChildItem -Recurse -Directory -Force -Filter .git -Depth 2 | ForEach-Object {
    $proj = $_.Parent.FullName
    Push-Location $proj
    $has = if (Get-ChildItem -Filter package.json -File) { 'فيه package.json' } else { 'مفيش' }
    Pop-Location
    '{0,-8} {1}' -f (Split-Path $proj -Leaf), $has
}
Pop-Location
"back: $((Get-Location).Path -eq $start)"
~~~

~~~text الناتج (فولدر فيه myapp و api مشاريع git، و notes مش git، 7.7 و 5.1)
api      مفيش
myapp    فيه package.json
back: True
~~~

**كل حتة بتعمل إيه:**
- [[-Directory -Force -Filter .git]]: فولدر [[.git]] مخفي، فمن غير [[-Force]] مش هيلاقيه خالص.
- [[-Depth 2]]: مش هيدخل جوه [[node_modules]] لآخره (أبطأ حاجة في أي بحث).
- [[$_.Parent.FullName]]: الـ object بتاع فولدر [[.git]] عارف مين أبوه، وده المشروع.
- [[if (Get-ChildItem ...)]]: لو رجّع ملف يبقى True، ولو فاضي False.

الغلطة الشائعة: تنسى [[Pop-Location]] جوه الـ loop، فكل مشروع بيتدوّر عليه من جوه اللي قبله.` },
        { lvl: 'متوسط', t: R`أكبر الفولدرات اللي فوق`, what: R`في فولدر فيه مشاريع كتير، اعرض الفولدرات بس ([[-Directory]])، وادخل كل واحد بـ [[Push-Location]] واعدّ ملفاته بـ [[(Get-ChildItem -Recurse -File).Count]] واكتب الرقم، و [[Pop-Location]]. من دروس الوحدة و «Get-Member» (الـ [[.Count]]).`, done: R`جدول بإيدك فيه اسم كل فولدر وعدد ملفاته، والفولدر اللي فيه [[node_modules]] باين إنه الأكبر بفرق كبير، وانت لسه واقف مكانك.`, sol: R`**هتشوف إيه:** عدد ملفات كل فولدر، والفولدر اللي فيه [[node_modules]] باين.

~~~powershell
Push-Location .\projects
foreach ($d in Get-ChildItem -Directory) {
    Push-Location $d.FullName
    '{0,-6} {1,4}' -f $d.Name, (Get-ChildItem -Recurse -File).Count
    Pop-Location
}
Pop-Location
~~~

~~~text الناتج (7.7 و 5.1)
api       1
myapp    43
notes     1
~~~

**ليه:** [[myapp]] فيه ٣ ملفات بتوعك و ٤٠ في [[node_modules\lib]]، وده نفس اللي بيحصل في المشاريع الحقيقية بأرقام أكبر بكتير (آلاف). [[{1,4}]] بيحط الرقم في ٤ خانات من اليمين فالأعمدة متساوية. و [[(...).Count]] بيعد العناصر اللي رجعت. لو الفولدر فاضي [[.Count]] بيرجّع [[0]] في 7 و 5.1 (من PowerShell 3 فيه [[Count]] على أي حاجة حتى [[$null]]).

الملفات المخفية مش متعدّة هنا (مفيش [[-Force]])، فـ [[.git]] مش داخل في العدد. لو عايزه زوّد [[-Force]].` },
        { lvl: 'كبير', t: R`خريطة مشروع بتتشغّل من أي مكان`, what: R`سكربت [[map.ps1]] أوله [[Push-Location D:\projects\myapp -ErrorAction Stop]] (لو المسار غلط يقف بدل ما يكمّل في الفولدر الغلط)، وبعدها بيكتب ٣ ملفات في فولدر [[map]]: الملفات بـ [[-File -Recurse -Name]]، والفولدرات بـ [[-Directory -Recurse -Name]]، والمخفي بـ [[-Hidden -Recurse -Name]]، وفي الآخر [[Pop-Location]]. وفي أوله سطر بيطبع الوقت ومكانك ([[Get-Date]] و [[Get-Location]]). بيجمع الوحدة دي مع اللي قبلها.`, done: R`تشغّله من [[C:\]] ومن [[~]] ومن جوه المشروع نفسه: في التلات حالات بيكتب نفس الملفات، وبعده [[Get-Location]] بيرجع المكان اللي بدأت منه. ولو غيّرت المسار لحاجة مش موجودة، بيطلع error أحمر واحد ومفيش ولا ملف في [[map]] اتغيّر.`, ext: R`خلّي المسار parameter بدل ما يبقى مكتوب جوه السكربت (درس [[param()]] بعدين)، وزوّد ملف رابع بالملفات اللي اتعدّلت النهارده، وقارن خريطة النهارده بخريطة امبارح.`, sol: R`**هتشوف إيه:** ٣ ملفات خريطة جوه [[map]]، بنفس العدد من أي مكان شغّلت منه، و error واحد لو المسار غلط.

~~~powershell map.ps1
# map.ps1: خريطة مشروع، بتتشغّل من أي مكان
param([string]$Project = "$PSScriptRoot\projects\myapp")
"[{0:yyyy-MM-dd HH:mm}] from {1}" -f (Get-Date), (Get-Location).Path
Push-Location $Project -ErrorAction Stop
try {
    # اقرا الأول، واكتب بعدين: كده ملفات map نفسها مبتدخلش في الخريطة
    $files  = Get-ChildItem -File -Recurse -Name | Where-Object { $_ -notlike 'map\*' }
    $dirs   = Get-ChildItem -Directory -Recurse -Name | Where-Object { $_ -ne 'map' }
    $hidden = Get-ChildItem -Hidden -Recurse -Name
    New-Item -ItemType Directory map -Force | Out-Null
    $files  > map\files.txt
    $dirs   > map\dirs.txt
    $hidden > map\hidden.txt
    foreach ($f in Get-ChildItem map) { '{0,-11} {1,3} lines' -f $f.Name, (Get-Content $f.FullName).Count }
}
finally { Pop-Location }
~~~

~~~powershell التشغيل من ٣ أماكن
foreach ($from in 'C:\', $HOME, "$HOME\lab\projects\myapp") {
    Push-Location $from; & "$HOME\lab\map.ps1"; "back=$((Get-Location).Path -eq $from)"; Pop-Location
}
& "$HOME\lab\map.ps1" -Project C:\no-such-project
~~~

~~~text الناتج (7.7 و 5.1، من غير سطر الوقت)
dirs.txt      3 lines
files.txt    43 lines
hidden.txt    2 lines
back=True
dirs.txt      3 lines
files.txt    43 lines
hidden.txt    2 lines
back=True
dirs.txt      3 lines
files.txt    43 lines
hidden.txt    2 lines
back=True
Push-Location: Cannot find path 'C:\no-such-project' because it does not exist.
~~~

**كل حتة بتعمل إيه:**
- [[param(...)]]: المسار بيتغيّر من برّه ([[-Project]])، والافتراضي جنب السكربت بـ [[$PSScriptRoot]]. في مشروعك حط [[D:\projects\myapp]].
- [[-ErrorAction Stop]]: لو المسار غلط السكربت يقف هنا، قبل أي كتابة. ومفيش ملف في [[map]] اتغيّر (اتأكدت بمقارنة [[LastWriteTime]] قبل وبعد).
- [[try]] و [[finally]]: [[Pop-Location]] بيتنفذ حتى لو حصل error في النص.

**غلطة حصلت وانا ببنيه:** النسخة الأولى كانت بتعمل [[Get-ChildItem ... > map\files.txt]] على طول. أول تشغيلة طلّعت ٤٤ سطر (الـ [[>]] بيعمل الملف **قبل** ما [[Get-ChildItem]] يخلص، فـ [[files.txt]] نفسه اتعد)، والتانية ٤٦ (الملفات التلاتة اتعدّت). الحل: اقرا كل حاجة في متغيرات الأول، واستبعد [[map\*]]، وبعدين اكتب. كده التشغيل مرة ولا عشرة نفس الناتج.` },
        { lvl: 'فكرة', t: R`محطات شغلك اليومية`, what: R`فكّر في الفولدرات اللي بتروحلها كل يوم (مشروع الشغل، والتحميلات، وفولدر الملاحظات...) وصمّم طريقة توصلك لكل واحد بأقل كتابة: aliases في ملف، أو [[Push-Location]] بأسامي stacks ([[-StackName]])، أو متغيرات بالمسارات. انت اللي بتقرر الشكل.`, done: R`تقدر تروح لكل محطة من محطاتك بأمر واحد قصير وترجع للي قبلها، ومكتوب عندك ليه اخترت الطريقة دي.`, ext: R`لما توصل لدرس [[$PROFILE]]، حط الطريقة دي فيه عشان تبقى موجودة في كل نافذة جديدة، وزوّد أمر بيطبعلك لستة المحطات نفسها.`, sol: R`**نسخة نموذجية:** «محطات» بأسامي قصيرة، والرجوع بـ stack لوحده عشان ميتلخبطش مع أي [[Push-Location]] تاني.

~~~powershell stations.ps1
$Stations = [ordered]@{
    work  = "$HOME\lab\projects\myapp"
    notes = "$HOME\lab\projects\notes"
    api   = "$HOME\lab\projects\api"
}
function go([string]$Name) {
    if (-not $Stations.Contains($Name)) { "stations: $($Stations.Keys -join ', ')"; return }
    Push-Location $Stations[$Name] -StackName stations
}
function back { Pop-Location -StackName stations }
~~~

~~~powershell
. .\stations.ps1
go work;  Split-Path (Get-Location) -Leaf
go notes; Split-Path (Get-Location) -Leaf
(Get-Location -StackName stations).Count
back;     Split-Path (Get-Location) -Leaf
back
go nope
~~~

~~~text الناتج (7.7 و 5.1)
myapp
notes
2
myapp
stations: work, notes, api
~~~

**ليه التصميم ده:**
- كل المحطات في مكان واحد (hashtable)، فإضافة محطة سطر واحد. ولما الاسم غلط بيطبع المتاح بدل error.
- [[-StackName stations]]: stack باسم لوحده، فسكربتات تانية بتستخدم [[Push-Location]] العادي مبتلخبطش رجوعك.
- [[. .\stations.ps1]] (dot-sourcing): بيحمّل الدوال في النافذة الحالية. عشان تبقى موجودة كل مرة، السطر ده بيتحط في الـ [[$PROFILE]] (وحدة البيئة والإعدادات).
- [[[ordered]]] عشان الأسامي تطلع بنفس الترتيب: مع [[@{}]] العادي 7 طبع [[work, notes, api]] و 5.1 طبع [[work, api, notes]].

البديل: aliases مينفعش، لأن الـ alias بيشاور على أمر بس ومينفعش ياخد arguments ثابتة زي [[Set-Location D:\work]].` },
      ],
      items: [
        {
          cmd: "Set-Location",
          title: "اتنقل (cd)",
          desc: R`[[Set-Location]] بيغيّر الفولدر اللي انت واقف فيه، وكل المسارات النسبية بعد كده بتتحسب منه. اختصاره [[cd]] (و [[sl]] و [[chdir]])، فاللي متعود عليه من bash أو CMD هيشتغل. و [[Get-Location]] (اختصاره [[pwd]]) بيطبع انت فين.

الرموز: [[..]] الفولدر اللي فوق، و [[~]] فولدرك الشخصي ([[C:\Users\اسمك]])، و [[\]] لوحدها جذر الدرايف ([[C:\]]). وPowerShell بيقبل [[/]] كمان، فـ [[cd C:/Users]] شغالة. وعكس CMD، [[cd D:\projects]] بتنقلك للدرايف التاني والفولدر في خطوة واحدة من غير [[/d]].

المسار اللي فيه مسافات لازم بين علامات تنصيص: [[cd "C:\Program Files"]]. وفي PowerShell 7 [[cd -]] بترجعك للفولدر اللي كنت فيه زي bash، لكن في 5.1 مش موجودة، والبديل Push-Location في الدرس اللي بعد الجاي.`,
          example: R`Set-Location C:\Users
cd D:\projects
cd ~
Get-Location`,
          try: "روح لأي درايف تاني وارجع الـ home.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب [[cd ~]] وبعدين [[cd ..]] وبعدين [[cd \]]، وبعد كل واحد [[Get-Location]].`, done: R`التلات مسارات بالترتيب: فولدرك الشخصي، وبعده [[C:\Users]]، وبعده [[C:\]].`, sol: R`~~~powershell
cd ~;  Get-Location
cd ..; Get-Location
cd \;  Get-Location
~~~

~~~text الناتج (7.7 و 5.1)
C:\Users\student
C:\Users
C:\
~~~

**ليه:** [[~]] اختصار فولدرك الشخصي (نفس [[$HOME]])، و [[..]] الفولدر اللي فوقك بمستوى واحد، و [[\]] في الأول معناها جذر الدرايف اللي انت عليه. [[cd]] alias لـ [[Set-Location]]، و [[Get-Location]] (alias [[pwd]]) بيرجّع object فيه [[Path]]. لو انت على درايف [[D:]] السطر التالت هيوديك [[D:\]] مش [[C:\]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** ادخل [[C:\Program Files]] مرة من غير علامات تنصيص ومرة بيها.`, done: R`من غيرها بيطلع [[A positional parameter cannot be found that accepts argument 'Files'.]] (فهم Files إنها argument تاني)، وبيها بتدخل عادي، في 7 و 5.1.`, sol: R`~~~powershell
Set-Location C:\Program Files
Set-Location 'C:\Program Files'
Get-Location
~~~

~~~text الناتج (7.7 و 5.1)
Set-Location: A positional parameter cannot be found that accepts argument 'Files'.

Path
----
C:\Program Files
~~~

**ليه:** المسافة بتفصل الـ arguments، فـ PowerShell شاف حاجتين: [[C:\Program]] و [[Files]]. [[Set-Location]] بياخد مسار واحد بالمكان، فملقاش parameter ياخد [[Files]]. علامات التنصيص بتخلّي المسار كله قيمة واحدة. ولو كتبت أول حروف وضغطت Tab، PowerShell بيحط علامات التنصيص لوحده.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** ادخل فولدر، وبعدين فولدر تاني، واكتب [[cd -]]. جرّبها في 7 وفي 5.1.`, done: R`في 7 بترجعك للفولدر اللي كنت فيه قبلها (و [[cd +]] بترجعك تاني لقدّام)، وفي 5.1 بتطلع [[Cannot find path ... because it does not exist]] لأنه فاكر [[-]] اسم فولدر.`, sol: R`~~~powershell
New-Item -ItemType Directory one, two -Force | Out-Null
Set-Location one
Set-Location ..\two
cd -
Get-Location
cd +        # في 7 بس
Get-Location
~~~

~~~text الناتج في 7.7
...\lab\one
...\lab\two
~~~

~~~text الناتج في 5.1
Set-Location : Cannot find path 'C:\Users\student\lab\two\-' because it does not exist.
~~~

**ليه:** من PowerShell 6.2، [[Set-Location]] بيفتكر آخر أماكن روحتها: [[cd -]] يرجّعك خطوة لورا و [[cd +]] يقدّمك تاني. 5.1 مفيهوش الخاصية دي، فاعتبر [[-]] اسم فولدر جوه المكان الحالي ودوّر عليه. لو محتاج حاجة تشتغل في الاتنين استخدم [[Push-Location]] و [[Pop-Location]] (الدرس الجاي).` },
            { lvl: 'تطبيق', t: R`**مسألة:** انت في [[$HOME\lab\a\b\c]] (اعملها الأول بـ [[New-Item -ItemType Directory a\b\c -Force]]). ارجع لـ [[lab]] بأمر واحد بطريقتين مختلفتين: مرة بمسار نسبي ومرة بمسار كامل.`, done: R`[[cd ..\..\..]] و [[cd $HOME\lab]] الاتنين بيخلّوا [[Get-Location]] يطبع نفس المسار اللي آخره [[\lab]]، وتقدر تقول إمتى النسبي أحسن (جوه المشروع) وإمتى الكامل (في سكربت مش عارف هيتشغّل منين).`, sol: R`~~~powershell
New-Item -ItemType Directory a\b\c -Force | Out-Null
Set-Location a\b\c
cd ..\..\..      # نسبي: ٣ مستويات لفوق
Get-Location
Set-Location a\b\c
cd $HOME\lab     # كامل: من الجذر
Get-Location
~~~

~~~text الناتج (السطرين، 7.7 و 5.1)
C:\Users\student\lab
C:\Users\student\lab
~~~

**إمتى ده وإمتى ده:** النسبي أقصر ومش مربوط باسم اليوزر أو مكان المشروع، فأحسن جوه المشروع ([[cd ..\src]]). الكامل بيوصل لنفس المكان مهما كنت فين، فأحسن في سكربت مش عارف هيتشغّل منين، والأحسن منه في السكربتات [[$PSScriptRoot]] (فولدر السكربت نفسه، في وحدة السكربتات). الغلطة الشائعة: تكتب [[C:\Users\student\lab]] بالاسم في سكربت، فيقع على جهاز زميلك. [[$HOME]] بيحل ده.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** [[cd]] مش للفولدرات بس. شغّل [[Get-PSDrive]] ولاقي «درايفات» مش ديسك، وادخل [[cd Env:]] واعمل [[Get-ChildItem]]، وارجع بـ [[cd C:]].`, done: R`اللستة فيها [[Env]] و [[HKCU]] و [[Variable]] و [[Function]] جنب [[C]] (و [[Temp]] في 7 بس)، و [[Get-ChildItem]] جوه [[Env:]] طلّع متغيرات البيئة بدل ملفات، و [[cd C:]] رجّعك لنفس الفولدر اللي كنت فيه على C مش لجذر الدرايف.`, sol: R`~~~powershell
Get-PSDrive
cd Env:
Get-ChildItem          # متغيرات البيئة
cd C:
Get-Location
~~~

~~~text الناتج (7.7، الدرايفات اللي مش ديسك بس، بالـ provider بتاعها)
Alias (Alias), Cert (Certificate), Env (Environment), Function (Function), HKCU (Registry), HKLM (Registry), Temp (FileSystem), Variable (Variable), WSMan (WSMan)
~~~

~~~text جوه Env: (تلات سطور من اللستة)
Env:\
OS=Windows_NT
PROCESSOR_ARCHITECTURE=AMD64
~~~

**ليه:** PowerShell بيعرض حاجات كتير كأنها درايفات بفولدرات، عن طريق «providers»: الـ registry ([[HKCU:]] و [[HKLM:]])، ومتغيرات البيئة ([[Env:]])، والـ aliases، والدوال، والشهادات. فنفس الأوامر ([[cd]] و [[Get-ChildItem]] و [[Get-Item]]) بتشتغل عليهم كلهم. جوه [[Env:]] كل عنصر نوعه [[DictionaryEntry]] (اسم وقيمة) مش ملف. في 5.1 مفيش درايف [[Temp:]] (اتضاف في 7).

و [[cd C:]] من غير [[\]] بيرجّعك لآخر فولدر كنت فيه على درايف C، مش للجذر: PowerShell بيفتكر مكانك على كل درايف لوحده.` },
          ],
          deep: {
            why: R`كل أمر بتكتبه بيشتغل «من» فولدر معين، والملفات اللي بتكتب اسمها من غير مسار كامل بيدوّر عليها هناك. فأول حاجة في أي شغل إنك تقف في المكان الصح. نفس [[cd]] و [[pwd]] في bash.`,
            how: R`[[Set-Location C:\]] و [[cd C:\]] نفس الحاجة. PowerShell بيفهم الـ backslash ([[C:\Users]]) والـ forward slash ([[C:/Users]]) الاتنين.

الرموز: [[~]] بيشاور على فولدرك الشخصي ([[C:\Users\YourName]])، و [[..]] الفولدر اللي فوق، و [[.]] الفولدر الحالي نفسه. في PowerShell 7 فيه [[cd -]] ترجعك للمكان اللي قبله و [[cd +]] تقدّمك تاني. في 5.1 مش موجودين، فاستخدم [[Push-Location]] و [[Pop-Location]].

PowerShell بيشوف أماكن تانية كأنها درايفات: مش بس [[C:]]، فيه [[Env:]] لمتغيرات البيئة و [[HKCU:]] للـ registry. فـ [[cd Env:]] وبعدها [[ls]] بيعرضلك المتغيرات كأنها ملفات. شوفهم كلهم بـ [[Get-PSDrive]].`,
            when: "التنقل بين فولدرات المشروع. والانتقال لفولدر مؤقت وبعدين الرجوع.",
            mistakes: R`المسارات اللي فيها مسافات لازم تتحط بين علامات تنصيص. والـ backslash مش escape في PowerShell (الـ escape هو الـ backtick)، فـ [["C:\new\test"]] سليمة.`
          },
          teach: R`## الفكرة

[[Set-Location]] بيغيّر «انت واقف فين». كل أمر بعدها بيدوّر على الملفات من المكان ده. هنمشي على المثال سطر سطر، وبعد كل خطوة [[Get-Location]] يقولنا احنا فين (اتجرب في PowerShell 7.6 على جهاز فيه درايف C و D).

---

## ١. [[Set-Location C:\Users]]

~~~powershell
Set-Location C:\Users
Get-Location
~~~

~~~text الناتج
Path
----
C:\Users
~~~

- [[C:]] اسم الدرايف، و [[\]] الفاصل بين الفولدرات على ويندوز. فـ [[C:\Users]] = فولدر Users اللي على أول الدرايف C.
- [[Get-Location]] بيرجّع object فيه خانة اسمها [[Path]]، عشان كده بيطبع جدول بعنوان مش سطر عادي.

---

## ٢. [[cd D:\projects]]: درايف تاني في خطوة

[[cd]] اختصار [[Set-Location]] (من change directory). جربتها بـ [[cd D:\]]:

~~~text الناتج بعد Get-Location
Path
----
D:\
~~~

اتنقلنا للدرايف D على طول. في CMD نفس الأمر محتاج [[cd /d D:\projects]]، من غير [[/d]] الـ CMD مش بيغيّر الدرايف.

---

## ٣. [[cd ~]]: البيت

[[~]] (اسمها tilde) معناها فولدرك الشخصي:

~~~text الناتج بعد Get-Location
Path
----
C:\Users\ali
~~~

[[ali]] اسم اليوزر على الجهاز اللي اتجرب عليه. عندك هيطلع اسمك.

---

## ٤. رموز تانية جربتها

| اكتب | راح فين | ملاحظة |
|---|---|---|
| [[cd ..]] | من [[C:\Users\ali]] لـ [[C:\Users]] | [[..]] الفولدر اللي فوق |
| [[cd -]] | رجعني لـ [[C:\Users\ali]] بعد ما كنت في [[D:\]] | PowerShell 7 بس. في 5.1 طلع [[Cannot find path 'C:\Windows\-' because it does not exist.]] لأنه فهم [[-]] اسم فولدر |
| [[cd \]] | جذر الدرايف اللي انت فيه | [[\]] لوحدها |

---

## ٥. الدرايفات الموجودة

لو مش عارف عندك درايفات إيه:

~~~powershell
Get-PSDrive -PSProvider FileSystem
~~~

~~~text الناتج (الأعمدة اتشال منها CurrentLocation)
Name           Used (GB)     Free (GB) Provider      Root
----           ---------     --------- --------      ----
C                 255.76         45.55 FileSystem    C:\
D                 569.92         59.31 FileSystem    D:\
E                 904.70         48.90 FileSystem    E:\
Temp              255.76         45.55 FileSystem    C:\Users\ali\AppData\Local\Temp\
~~~

[[-PSProvider FileSystem]] يعني الدرايفات اللي فيها ملفات بس. و [[Temp]] مش ديسك حقيقي: ده اختصار PowerShell 7 بيعمله لفولدر الـ TEMP، عشان كده أرقامه نفس C.

---

## ٦. الريجستري درايف: [[cd HKCU:\]] (registry provider)

> **ممكن تفوّت القسم ده في أول قراية.** التنقل في الفولدرات (الأقسام اللي فوق) هو اللي هتستخدمه كل يوم. الريجستري بتحتاجه لما توصل لوحدة «تحكّم في جهازك من الترمنال»، وساعتها ارجع هنا.

[[Get-PSDrive]] طلّع درايفات مش ديسكات، منها [[HKCU]] و [[HKLM]]: دول الريجستري، وبتتنقل فيه بنفس أوامر الفولدرات. الـ **key** زي الفولدر، والـ **value** (اسم وقيمة) زي خاصية جوه الفولدر. الأمثلة دي قراية بس:

~~~powershell
Get-PSDrive -PSProvider Registry | ForEach-Object Name
Set-Location HKCU:\
(Get-Location).Path
Set-Location 'HKCU:\Control Panel\Desktop'
(Get-ChildItem | Measure-Object).Count -gt 0
Get-ItemPropertyValue . -Name WheelScrollLines
Test-Path 'HKCU:\Software\LabDoesNotExist'
(Get-Item .).GetType().Name
Set-Location C:\
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
HKCU
HKLM
HKCU:\
True
3
False
RegistryKey
~~~

| الأمر | في الريجستري معناه |
|---|---|
| [[Set-Location HKCU:\]] | ادخل فرع اليوزر الحالي ([[HKEY_CURRENT_USER]]). [[HKLM:]] فرع الجهاز كله، والكتابة فيه محتاجة أدمن |
| [[Get-ChildItem]] | الـ keys اللي جوه (زي الفولدرات الفرعية) |
| [[Get-ItemPropertyValue . -Name X]] | قيمة value واحدة. [[3]] هنا = عدد سطور سكرول الماوس |
| [[Get-ItemProperty .]] | كل الـ values في الـ key كـ object واحد |
| [[Test-Path]] | الـ key موجود؟ قبل ما تقرا منه |
| [[Registry::HKEY_CLASSES_ROOT\...]] | أي فرع مالوش درايف ([[HKCR]] مثلًا) بتوصله بالمسار الكامل بالشكل ده |

**الكتابة** (من التوثيق about_Registry_Provider، مش متشغّلة على الجهاز ده عشان متغيّرش إعداداته):

~~~powershell
New-Item -Path HKCU:\Software\LabTool                                  # key جديد
New-ItemProperty -Path HKCU:\Software\LabTool -Name Level -Value 3 -PropertyType DWord
Set-ItemProperty -Path HKCU:\Software\LabTool -Name Level -Value 5     # غيّر القيمة
Remove-ItemProperty -Path HKCU:\Software\LabTool -Name Level           # امسح value
Remove-Item -Path HKCU:\Software\LabTool -Recurse                      # امسح الـ key باللي فيه
~~~

| الأمر | بيعمل إيه في الريجستري |
|---|---|
| [[New-ItemProperty]] | يضيف value جديدة جوه key، بنوعها في [[-PropertyType]] (التوثيق بيكتبه [[-Type]] كمان) |
| [[Set-ItemProperty]] | يغيّر قيمة value موجودة، ومثال التوثيق بيغيّر بيه [[Start]] بتاع خدمة |
| [[Remove-ItemProperty]] | يمسح value واحدة ويسيب الـ key |
| [[Remove-Item -Recurse]] | يمسح الـ key وكل اللي تحته. من غير [[-Recurse]] بيسأل تأكيد لو الـ key فيه keys تانية |

[[-PropertyType]] بيحدد نوع القيمة: [[String]] و [[DWord]] (رقم 32 بت) و [[QWord]] و [[MultiString]] و [[ExpandString]] و [[Binary]]. وقبل أي تعديل في [[HKLM:]] خد نسخة بـ [[reg export]].

---

## ٧. الـ parameters بالاسم: [[-Path]] و [[-LiteralPath]] و [[-PassThru]] و [[-StackName]]

لحد دلوقتي كتبت المسار على طول بعد [[cd]]. ده نفسه [[-Path]]، بس فيه حالات محتاج تكتب الـ parameter بالاسم أو تستخدم واحد تاني:

~~~powershell
New-Item -ItemType Directory -Path 'nav\[draft]', 'nav\src' -Force | Out-Null
Set-Location -Path nav
try { Set-Location -Path '[draft]' -ErrorAction Stop } catch { $_.Exception.Message }
Set-Location -LiteralPath '[draft]'; (Get-Location).Path | Split-Path -Leaf
Set-Location ..
(Set-Location src -PassThru).Path | Split-Path -Leaf
Set-Location ..
Push-Location src -StackName work
Push-Location ..\.. -StackName work
(Get-Location -StackName work).Path | Split-Path -Leaf
Pop-Location -StackName work; Pop-Location -StackName work
(Get-Location).Path | Split-Path -Leaf
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Cannot find path '[draft]' because it does not exist.
[draft]
src
src
nav
nav
~~~

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Set-Location -Path src]] | المسار اللي رايحله، وهو الافتراضي فـ [[cd src]] هو هو. بيفهم الـ wildcards: [[*]] و [[?]] و [[[abc]]] | كل يوم، من غير ما تكتب الاسم |
| [[Set-Location -LiteralPath '[draft]']] | نفس الحكاية بس من غير wildcards: الاسم زي ما هو حرف حرف. مع [[-Path]] الـ [[[draft]]] اتفهم كـ «حرف واحد من d r a f t» فملقاش فولدر وطلع error | أي فولدر أو ملف اسمه فيه [[[ ]]]، زي فولدرات التحميل [[[2024]]] أو [[[draft]]] |
| [[Set-Location src -PassThru]] | [[cd]] عادةً مبيطبعش حاجة. [[-PassThru]] بيخليه يرجّع المكان الجديد كـ object، فتقدر تقرا [[.Path]] منه | في سكربت عايز يتأكد هو فين بعد ما اتنقل، أو يطبعه في اللوج |
| [[Push-Location src -StackName work]] | بيحفظ المكان في stack باسم بدل الـ stack الافتراضي. [[Get-Location -StackName work]] بيعرض اللي فيه (الأحدث فوق: [[src]] ثم [[nav]])، و [[Pop-Location -StackName work]] بيرجع منه | سكربت كبير فيه أكتر من رحلة تنقل، كل واحدة بـ stack باسم، عشان [[Pop-Location]] من رحلة ميرجّعكش لمكان رحلة تانية |

الـ stack بيتعمل أول ما تعمل [[Push-Location -StackName]] بالاسم ده. لو استخدمت الاسم قبلها، [[Set-Location -StackName work]] بيقول [[Cannot find path 'work' because it does not exist.]] (جربته في 7.7 و 5.1). وكل أمر بياخد مسار في الدرس الجاي ([[Get-ChildItem]] و [[Copy-Item]] و [[Remove-Item]]) عنده نفس الاتنين [[-Path]] و [[-LiteralPath]] بنفس الفرق.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| روح فولدر | [[cd C:\Users]] |
| درايف تاني | [[cd D:\]] أو [[D:]] |
| فولدرك | [[cd ~]] |
| فوق | [[cd ..]] |
| ارجع للي قبله | [[cd -]] (7 بس) |
| انا فين | [[Get-Location]] أو [[pwd]] |

ومسار فيه مسافة بين علامات تنصيص: [[cd "C:\Program Files"]].

على لينكس والماك نفس الأوامر بالظبط في bash و zsh ([[cd]] و [[pwd]] و [[cd -]] و [[~]])، بس الفاصل [[/]] ومفيش درايفات: كله تحت [[/]].`,
          lines: [
            R`[[Set-Location]] بيغيّر الفولدر اللي انت واقف فيه، وكل الأوامر بعده بتشتغل نسبةً للمكان الجديد. [[C:\Users]] مسار كامل (absolute) بيبدأ بالدرايف، فبيوصلك هناك من أي مكان. ولو المسار فيه مسافة، حطه بين علامات تنصيص: [[Set-Location "C:\Program Files"]].`,
            R`[[cd]] alias لـ [[Set-Location]]، يعني نفس الأمر بالظبط. وعلى عكس CMD اللي محتاج [[cd /d]] عشان يغيّر الدرايف، PowerShell بينقلك للدرايف التاني على طول. لو [[D:\projects]] مش موجود بيطلع error «Cannot find path» ومكانك مبيتغيّرش.`,
            R`[[~]] اختصار لفولدرك الشخصي، اللي مساره متخزّن في [[$HOME]] (زي [[C:\Users\اسمك]]). أسرع طريقة ترجع للبيت من أي مكان، ومنه توصل لـ Downloads وباقي فولدراتك.`,
            R`بيطبع انت واقف فين دلوقتي، زي [[pwd]] في bash (و [[pwd]] نفسها شغالة هنا كـ alias). الناتج object من نوع PathInfo مش نص، فلو محتاج المسار كنص في سكربت اكتب [[(Get-Location).Path]] أو استخدم [[$PWD]].`,
          ],
          sol: R`[[cd D:\]] (أو [[D:]] لوحدها) الـ prompt هيبقى [[PS D:\>]]، و [[cd ~]] يرجعك [[C:\Users\ali]]، و [[Get-Location]] بيطبع جدول فيه [[Path]] وتحته المسار. ومش محتاج [[/d]] زي CMD، PowerShell بيغيّر الدرايف والفولدر مع بعض.

لو ظهر [[Cannot find drive. A drive with the name 'D' does not exist.]] يبقى الجهاز مفيهوش D، شوف الدرايفات الموجودة بـ [[Get-PSDrive -PSProvider FileSystem]]. ولو المسار فيه مسافات حطه بين علامات تنصيص: [[cd "C:\Program Files"]].`
        },
        {
          cmd: "Get-ChildItem",
          title: "اعرض الملفات (ls / dir)",
          desc: R`[[Get-ChildItem]] بيعرض اللي جوه فولدر، زي [[ls]] في bash و [[dir]] في CMD، والاتنين شغالين كاختصار له (ومعاهم [[gci]]). من غير أي إضافة بيعرض الفولدر الحالي، وكل سطر فيه Mode (حروف زي [[d]] للفولدر و [[a]] للملف) و LastWriteTime و Length (الحجم بالبايت) و Name.

الإضافات اللي في المثال: [[-Force]] يعرض الملفات المخفية كمان (زي [[ls -a]])، و [[-Recurse]] يدخل جوه كل الفولدرات الفرعية، و [[-Filter *.js]] ياخد الأسامي اللي بتخلص بـ .js بس (النجمة يعني أي حروف)، و [[-Directory]] الفولدرات بس، وعكسه [[-File]] الملفات بس.

خلي بالك إن الناتج objects مش نص، فتقدر تبعته بـ [[|]] لأوامر زي Sort-Object و Where-Object (المستوى التاني). وأوعى تعمل [[-Recurse]] على فولدر كبير زي node_modules أو [[C:\]] من غير [[-Filter]]، هيطبع آلاف السطور ويعلّق شوية.`,
          example: R`Get-ChildItem
Get-ChildItem -Force
Get-ChildItem -Recurse -Filter *.js
Get-ChildItem -Directory`,
          try: "اعرض كل ملفات .json في مشروع عندك من غير فولدرات.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** في فولدر فيه ملف مخفي، قارن [[Get-ChildItem]] بـ [[Get-ChildItem -Force]].`, done: R`مع [[-Force]] بتظهر أسامي زيادة، وعمود Mode بتاعها فيه حرف [[h]] (Hidden)، وتقدر تشوف المخفي لوحده بـ [[Get-ChildItem -Hidden]].`, sol: R`~~~powershell
'a' | Set-Content vis.txt
'b' | Set-Content .secret
attrib +h .secret
Get-ChildItem -File
Get-ChildItem -Force -File
Get-ChildItem -Hidden
~~~

~~~text الناتج (7.7، الـ Mode والاسم بس)
-a--- vis.txt

-a-h- .secret
-a--- vis.txt

.secret
~~~

**ليه:** [[Get-ChildItem]] مبيعرضش اللي عليه attribute [[Hidden]]، والاسم اللي بيبدأ بنقطة مش مخفي في ويندوز لوحده (عكس لينكس): خبّيناه بـ [[attrib +h]]. [[-Force]] بيعرض الكل، و [[-Hidden]] المخفي بس. وفي عمود [[Mode]] الحرف [[h]] هو المخفي و [[a]] هو Archive (اتعدّل من آخر backup). في 5.1 الـ Mode فيه خانة زيادة: [[-a-h--]].` },
            { lvl: 'تطبيق', t: R`**مسألة:** في مشروع Node، هات ملفات [[.json]] اللي في أول مستويين بس: [[Get-ChildItem -Recurse -Depth 1 -Filter *.json -File]].`, done: R`[[package.json]] اللي في الجذر بيظهر، والـ json اللي جوه فولدر واحد بيظهر، واللي جوه [[node_modules\x\]] (مستوى تالت) مبيظهرش. [[-Depth 0]] بيجيب الجذر بس.`, sol: R`~~~powershell
# proj\package.json و proj\config\app.json و proj\node_modules\top.json و proj\node_modules\x\package.json
Set-Location proj
Get-ChildItem -Recurse -Depth 1 -Filter *.json -File | Resolve-Path -Relative
Get-ChildItem -Recurse -Depth 0 -Filter *.json -File | Resolve-Path -Relative
~~~

~~~text الناتج (7.7 و 5.1)
.\package.json
.\config\app.json
.\node_modules\top.json
.\package.json
~~~

**ليه:** [[-Depth 1]] = الفولدر نفسه + مستوى واحد تحته، فاللي جوه [[node_modules\x\]] (مستوى تاني تحت الجذر) مظهرش. و [[-Depth]] بيشغّل [[-Recurse]] لوحده حتى لو مكتبتهوش. [[Resolve-Path -Relative]] بيطبع المسار نسبي عشان تشوف كل ملف جاي منين. لاحظ إن [[node_modules\top.json]] ظهر: [[-Depth]] بيقفل العمق بس، مبيستثنيش فولدرات. استثناء [[node_modules]] محتاج [[Where-Object FullName -notmatch 'node_modules']] (وحدة الـ pipeline).` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** جرّب [[Get-ChildItem . -Include *.json]] من غير [[-Recurse]] في فولدر فيه json، وبعدين [[Get-ChildItem .\* -Include *.json]].`, done: R`الأول مبيرجّعش ولا حاجة (في 7 و 5.1)، والتاني بيرجّع الملفات. [[-Include]] بيشتغل بس مع [[-Recurse]] أو مسار فيه [[*]]، وعشان كده [[-Filter]] أضمن لامتداد واحد.`, sol: R`~~~powershell
Get-ChildItem . -Include *.json
Get-ChildItem .\* -Include *.json
~~~

~~~text الناتج (7.7 و 5.1)
(الأول: ولا حاجة)
package.json
~~~

**ليه:** [[-Include]] بيفلتر **العناصر اللي جوه المسار**، و [[.]] لوحده هو الفولدر نفسه: Include بيبص على اسم الفولدر ([[proj]]) ويرفضه. لما المسار ينتهي بـ [[*]] أو تضيف [[-Recurse]]، العناصر بقت اللي جوه، فالفلتر بيشتغل عليها. القاعدة: امتداد واحد استخدم [[-Filter]] (أسرع لأن ويندوز نفسه بيفلتر)، وأكتر من امتداد استخدم [[-Include]] مع [[-Recurse]] أو [[\*]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Get-ChildItem -Filter *.js, *.css]] بيقع. اقرا الرسالة وهات الملفين بأمر واحد صح.`, done: R`الرسالة [[Cannot convert 'System.Object[]' to the type 'System.String' required by parameter 'Filter'.]] لأن [[-Filter]] بياخد قيمة واحدة بس. والتصليح [[Get-ChildItem *.js, *.css]] (الـ Path بياخد لستة) بيرجّع الملفين، في 7 و 5.1.`, sol: R`~~~powershell
Get-ChildItem -Filter *.js, *.css
Get-ChildItem *.js, *.css
~~~

~~~text الناتج (7.7)
Get-ChildItem: Cannot convert 'System.Object[]' to the type 'System.String' required by parameter 'Filter'. Specified method is not supported.
app.js
site.css
~~~

**ليه:** [[-Filter]] نوعه [[string]] (قيمة واحدة)، والـ [[,]] عملت array، فـ PowerShell مقدرش يحوّلها. أما [[-Path]] (المكان الأول من غير اسم) نوعه [[string[]]]، فبياخد لستة. تقدر تعرف ده من [[Get-Help Get-ChildItem -Parameter Filter]] (السطر الأول بيقول [[<string>]]) مقابل [[-Path <string[]>]]. في 5.1 الرسالة من غير الجملة الأخيرة.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** اعرض البرامج اللي في فولدر ويندوز نفسه من غير فولدرات ومن غير ما تدخل جوه: [[Get-ChildItem $env:windir -File -Filter *.exe]]، وعدّهم بـ [[.Count]].`, done: R`الأسامي فيها [[explorer.exe]] و [[notepad.exe]] و [[regedit.exe]]، والعدد رقم صغير (على ويندوز 11 عندنا [[8]] في 7 و 5.1)، ومن غير [[-File]] كانت الفولدرات هتتعد معاهم.`, sol: R`~~~powershell
$e = Get-ChildItem $env:windir -File -Filter *.exe
$e.Name
$e.Count
~~~

~~~text الناتج (ويندوز 11، 7.7 و 5.1)
bfsvc.exe
explorer.exe
HelpPane.exe
hh.exe
notepad.exe
regedit.exe
splwow64.exe
winhlp32.exe
8
~~~

**ليه:** [[$env:windir]] متغير بيئة فيه [[C:\WINDOWS]]، و [[-File]] بيستبعد الفولدرات. معظم برامج ويندوز في [[System32]] مش هنا، فالعدد صغير. وهنا الفلتر [[*.exe]] أصلًا مش بيطابق فولدرات، فمن غير [[-File]] نفس العدد على الجهاز ده. بس لو عملت [[Get-ChildItem $env:windir]] من غير فلتر، الفولدرات (System32 و Fonts...) كانت هتتعد. [[$e.Name]] بيطلّع الأسامي من كل العناصر مرة واحدة (member enumeration).` },
          ],
          deep: {
            why: R`قبل ما تعمل أي حاجة في فولدر لازم تعرف فيه إيه: ملفات إيه، حجمها قد إيه، اتعدلت إمتى. وده أكتر أمر هتكتبه، زي ls في bash.`,
            how: R`[[Get-ChildItem]] أو [[ls]] أو [[dir]] كلهم شغالين. بيرجع objects مش نص، فتقدر تفلتر عليها بعدين.

[[-Recurse]] (أو [[-r]]) بيدخل جوه كل الفولدرات الفرعية. [[-Filter *.js]] أسرع من Where-Object لأنه بيستخدم Windows file filtering. [[-Force]] بيوري الملفات المخبّية. [[-Name]] بيرجع الأسامي بس بدل objects كاملة.

ومفيد جدًا: [[ls | Sort-Object Length -Descending | Select-Object -First 10]] أكبر ١٠ ملفات.`,
            when: "عرض الملفات. إيجاد ملفات بامتداد معين. ترتيب الملفات بالحجم.",
            mistakes: "استخدام [[-Recurse]] من غير [[-Filter]] على فولدر كبير فيعلق."
          },
          teach: R`## الفكرة

[[Get-ChildItem]] = «هات اللي جوه». المثال ٤ سطور، كل سطر بيضيف parameter واحد. اتجربوا في فولدر فيه ١٣ ملف، وفولدرين [[src]] و [[node_modules]]، وملف مخفي [[secret.txt]] (PowerShell 7.6؛ المسار اتختصر).

---

## ١. [[Get-ChildItem]] لوحده

~~~text الناتج
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----           10/6/2026  9:36 AM                node_modules
d----           10/6/2026  9:36 AM                src
-a---           10/6/2026  9:36 AM             11 .env.example
-a---           10/6/2026  9:36 AM             34 a.js
-a---           10/6/2026  9:36 AM           1139 app.log
-a---           10/6/2026  9:36 AM        2000000 big.bin
...
-a---           10/6/2026  9:36 AM            151 package.json
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[Directory:]] | الفولدر اللي بنعرضه |
| [[Mode]] | حروف الخصائص (تحت) |
| [[LastWriteTime]] | تاريخ ووقت آخر مرة الملف اتعدّل فيها |
| [[Length]] | الحجم بالبايت. فاضي للفولدرات |
| [[Name]] | اسم الملف أو الفولدر، من غير المسار |

### حروف [[Mode]]

كل خانة حرف، والشرطة يعني «لأ»:

| الحرف | معناه |
|---|---|
| [[d]] | directory: ده فولدر مش ملف |
| [[a]] | archive: ملف عادي اتعدل (ويندوز بيحطها على أغلب الملفات) |
| [[r]] | read-only: للقراية بس |
| [[h]] | hidden: مخفي، ومش بيظهر غير مع [[-Force]] |
| [[s]] | system: ملف نظام |
| [[l]] | link: اختصار لمكان تاني |

في 5.1 العمود ٦ خانات ([[d-----]] و [[-a----]]) بدل ٥، نفس المعنى.

---

## ٢. [[Get-ChildItem -Force]]: المخفي كمان

نفس القايمة، وزيادة سطر واحد:

~~~text السطر الزيادة
---h-           10/6/2026  9:36 AM              1 secret.txt
~~~

الـ [[h]] في Mode: مخفي. من غير [[-Force]] مش بيظهر خالص.

---

## ٣. [[Get-ChildItem -Recurse -Filter *.js]]

- [[-Recurse]]: ادخل كل فولدر جوّا كل فولدر.
- [[-Filter *.js]]: الأسامي اللي بتخلص بـ [[.js]] بس. [[*]] = أي حروف.

~~~text الناتج
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:36 AM             34 a.js
-a---           10/6/2026  9:36 AM             13 b.js
-a---           10/6/2026  9:36 AM              7 old.js

    Directory: C:\...\lab\node_modules\x

-a---           10/6/2026  9:36 AM             20 i.js

    Directory: C:\...\lab\src

-a---           10/6/2026  9:36 AM             23 server.js
~~~

كل فولدر ليه عنوان [[Directory:]] لوحده. ولاحظ إنه دخل [[node_modules]]: في مشروع حقيقي ده آلاف الملفات.

---

## ٤. [[Get-ChildItem -Directory]]

~~~text الناتج
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
d----           10/6/2026  9:36 AM                node_modules
d----           10/6/2026  9:36 AM                src
~~~

الفولدرات بس. وعكسه [[-File]]: الملفات بس.

---

## ٥. باقي الـ parameters: فلترة بالخصائص والأسماء والعمق

فولدر تجربة فيه ملفات عادية، وملف مخفي، وفولدر اسمه فيه أقواس مربعة:

~~~powershell
New-Item -ItemType Directory -Path 'shop\src\lib', 'shop\[old]' -Force | Out-Null
New-Item -ItemType File -Path shop\app.js, shop\app.test.js, shop\src\main.js, shop\src\lib\util.js, 'shop\[old]\v1.js', shop\.env -Value 'a' -Force | Out-Null
(Get-Item shop\.env -Force).Attributes = 'Hidden'
Set-Location shop
Get-ChildItem -Path . -Name
Get-ChildItem -Hidden -Name
Get-ChildItem -Attributes Hidden, Directory -Name
Get-ChildItem -Attributes !Directory -Name
Get-ChildItem -Path *.js -Exclude *.test.js -Name
Get-ChildItem -Recurse -Depth 1 -Name
Get-ChildItem -Path '[old]' -Name
Get-ChildItem -LiteralPath '[old]' -Name
(Get-ChildItem Cert:\CurrentUser\My -CodeSigningCert | Measure-Object).Count -ge 0
try { Get-ChildItem . -CodeSigningCert -ErrorAction Stop } catch { $_.FullyQualifiedErrorId }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
[old]
src
app.js
app.test.js
.env
[old]
src
.env
app.js
app.test.js
app.js
[old]
src
app.js
app.test.js
[old]\v1.js
src\lib
src\main.js
v1.js
True
NamedParameterNotFound,Microsoft.PowerShell.Commands.GetChildItemCommand
~~~

في Windows PowerShell 5.1 نفس الناتج، بس الترتيب بيحط [[src]] قبل [[[old]]] (قواعد الترتيب بتاعة النصوص مختلفة بين النسختين)، فمتعتمدش على ترتيب [[Get-ChildItem]] في سكربت: رتّب بـ [[Sort-Object]] لو الترتيب مهم.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-ChildItem -Path .]] | الفولدر (أو الـ pattern) اللي هتعرض محتواه. الافتراضي هو المكان الحالي، وبيقبل wildcard زي [[*.js]] | دايمًا تقريبًا، من غير ما تكتب الاسم |
| [[Get-ChildItem -Name]] | بيرجّع الأسماء كنصوص بدل objects فيها حجم وتاريخ. مع [[-Recurse]] الاسم بيبقى نسبي ([[src\main.js]]) | لما تكون محتاج لستة أسماء بس، تطبعها أو تحطها في ملف |
| [[Get-ChildItem -Hidden]] | المخفي **بس** ([[.env]] هنا). ده غير [[-Force]] اللي بيعرض المخفي مع العادي | لما تدوّر على ملفات مخفية بالذات، زي إعدادات أو ملفات اتخبّت بالغلط |
| [[Get-ChildItem -Attributes Hidden, Directory]] | فلتر بالـ attributes بتاعة الملف. الفاصلة معناها «أو» فطلّع المخفي والفولدرات، و [[!Directory]] معناها «مش فولدر»، و [[+]] معناها «و» زي [[Directory+Hidden]] | لما [[-File]] و [[-Directory]] و [[-Hidden]] مش كفاية، زي «الملفات الـ ReadOnly» ([[-Attributes ReadOnly]]) |
| [[Get-ChildItem -Exclude *.test.js]] | بيشيل الأسماء اللي بتطابق الـ pattern. بيقارن باسم الملف أو الفولدر نفسه مش المسار كله. جربته كمان من غير [[-Path]] وفي 5.1: شال [[app.test.js]] برضه | تشيل ملفات الاختبار أو [[node_modules]] من النتيجة |
| [[Get-ChildItem -Recurse -Depth 1]] | ينزل مستوى واحد بس تحت الفولدر. [[util.js]] جوه [[src\lib]] مطلعش لأنه في المستوى التاني | فولدر كبير وعايز نظرة عامة من غير ما تستنى لفة على كل حاجة |
| [[Get-ChildItem -LiteralPath '[old]']] | الاسم حرف حرف من غير wildcards. مع [[-Path '[old]']] رجّع ولا حاجة لأن [[[old]]] اتفهمت «حرف من o أو l أو d» | أي فولدر اسمه فيه [[[ ]]] |
| [[Get-ChildItem Cert:\CurrentUser\My -CodeSigningCert]] | بيعرض الشهادات اللي تنفع لتوقيع السكربتات بس. موجود في درايف [[Cert:]] بس، وفي الفولدرات العادية بيطلع [[NamedParameterNotFound]] | لما تختار شهادة لـ [[Set-AuthenticodeSignature]] (درس ExecutionPolicy) |

السطر قبل الأخير بيطبع [[True]] بس عشان ميطلعش شهادات الجهاز. على جهازك شيل [[| Measure-Object).Count -ge 0]] وهتشوف الشهادات نفسها لو عندك.

---

## الخلاصة

| الإضافة | بتعمل إيه | في bash |
|---|---|---|
| (ولا حاجة) | اللي في الفولدر الحالي | [[ls -l]] |
| [[-Force]] | والمخفي | [[ls -a]] |
| [[-Recurse]] | وكل اللي تحت | [[ls -R]] |
| [[-Filter *.js]] | بالاسم | [[ls *.js]] |
| [[-Directory]] / [[-File]] | فولدرات بس / ملفات بس | [[find -type d]] / [[find -type f]] |

والإضافات بتتجمّع: [[Get-ChildItem -Recurse -File -Filter *.json]].`,
          lines: [
            R`من غير أي إضافات بيعرض محتوى الفولدر اللي انت واقف فيه: الفولدرات والملفات، ولكل واحد Mode وآخر تعديل والحجم والاسم. اختصاراته [[ls]] و [[dir]] و [[gci]]. الملفات المخفية مش بتظهر هنا.`,
            R`[[-Force]] بيضيف الحاجات المخفية وملفات النظام اللي بتتشال من العرض العادي، زي فولدر [[.git]]، فهو زي [[ls -a]] في bash. هتعرفها من حرف [[h]] في عمود Mode.`,
            R`[[-Recurse]] بيدخل في كل الفولدرات اللي جوه واللي جواها، و [[-Filter *.js]] بيسيب الملفات اللي امتدادها js بس. [[-Filter]] أسرع من [[Where-Object]] لأن الفلترة بتحصل وهو بيقرا من الديسك، بدل ما يعمل object لكل ملف ويرميه بعدين. خلي بالك: في مشروع فيه node_modules ده هيلف على آلاف الملفات.`,
            R`[[-Directory]] بيرجّع الفولدرات بس من غير ملفات، و [[-File]] العكس. مفيد لما عايز تلف على المشاريع اللي في فولدر، أو تعدّ الفولدرات من غير ما الملفات تلخبط العدد.`,
          ],
          sol: R`الحل: [[Get-ChildItem -File -Filter *.json]] في فولدر المشروع. هتلاقي حاجات زي [[package.json]] و [[package-lock.json]] و [[tsconfig.json]]، كل واحد في سطر فيه Mode (زي [[-a---]]) و LastWriteTime و Length و Name، ومفيش ولا فولدر لأن [[-File]] شالهم.

لو زودت [[-Recurse]] هيدخل node_modules ويطلعلك آلاف الملفات، فلو عايز الفولدرات الفرعية فلتر بعدها: [[Get-ChildItem -Recurse -File -Filter *.json | Where-Object FullName -notmatch 'node_modules']]. ولو استخدمت [[-Include *.json]] من غير [[-Recurse]] ممكن ميرجعش حاجة خالص، [[-Filter]] هو الأسرع والأبسط هنا.`
        },
        {
          cmd: "Push-Location",
          title: "احفظ مكانك وارجعله",
          desc: R`[[Push-Location]] (اختصاره [[pushd]]) بيحفظ الفولدر اللي انت فيه في «stack» وبعدين ينقلك للمكان الجديد. و [[Pop-Location]] (اختصاره [[popd]]) بيرجعك لآخر مكان اتحفظ. الـ stack زي رصّة أطباق: آخر حاجة حطيتها هي أول حاجة بتشيلها، فلو عملت push مرتين، أول pop يرجعك للمكان التاني مش الأول.

الفايدة الحقيقية في السكربتات: السكربت يدخل فولدر، يعمل شغله، ويرجّع الترمنال مكان ما كان. ده مهم لأن [[cd]] جوه سكربت PowerShell بيغيّر مكان الترمنال نفسه حتى بعد ما السكربت يخلص (عكس bash). نفس الأوامر موجودة في bash و CMD بنفس الاسم [[pushd]] و [[popd]].

و [[Get-Location -Stack]] بيوريك الأماكن المحفوظة. ولو السكربت ممكن يقع في النص، حط الـ Pop جوه [[finally]] (درس try / catch) عشان يرجع في كل الأحوال.`,
          example: R`Push-Location C:\Windows
Pop-Location`,
          try: "اعمل pushd لفولدرين ورا بعض وبعدين popd مرتين.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[pushd C:\Windows]] وبعدها [[pushd $env:TEMP]]، واكتب [[Get-Location -Stack]]، وبعدين [[popd]] مرتين.`, done: R`الـ stack فيه مكانين قبل الـ pop، وبعد أول [[popd]] بقيت في [[C:\Windows]]، وبعد التاني رجعت للفولدر اللي بدأت منه.`, sol: R`~~~powershell
$start = (Get-Location).Path
pushd C:\Windows
pushd $env:TEMP
Get-Location -Stack
popd; Get-Location
popd; (Get-Location).Path -eq $start
~~~

~~~text الناتج (7.7 و 5.1)
Path
----
C:\Windows
C:\Users\student\lab

Path
----
C:\Windows
True
~~~

**ليه:** [[pushd]] (alias [[Push-Location]]) بيحط المكان **الحالي** في الـ stack وبعدين يروح للجديد. فبعد الاتنين، الـ stack فيه [[C:\Windows]] (فوق) و [[lab]] (تحت)، وانت في [[TEMP]] (مش في الـ stack). وكل [[popd]] بيشيل اللي فوق ويوديك له: آخر داخل أول خارج.` },
            { lvl: 'تطبيق', t: R`**ابني:** في سطر واحد بـ [[;]]: [[Push-Location]] لفولدر مشروع، و [[Get-ChildItem -File]]، و [[Pop-Location]].`, done: R`الناتج ملفات المشروع، وبعد السطر [[Get-Location]] بيطبع نفس المكان اللي كنت فيه قبله، كأنك ماتحركتش.`, sol: R`~~~powershell
Push-Location proj; Get-ChildItem -File; Pop-Location
Get-Location
~~~

~~~text الناتج (7.7 و 5.1)
    Directory: C:\Users\student\lab\proj

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---          12/23/2026  6:30 AM              4 package.json

Path
----
C:\Users\student\lab
~~~

**ليه:** [[;]] بيفصل أوامر في سطر واحد، فالتلاتة بيتنفذوا ورا بعض: تروح، تعرض، ترجع. ده النمط اللي هتستخدمه في السكربتات كتير. بس خد بالك: لو الأمر اللي في النص فشل بـ error يوقف السكربت، [[Pop-Location]] مش هيتنفذ (تمرين 4).` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** اعمل [[Pop-Location]] والـ stack فاضي، وبعدين اعرف إزاي تتأكد إنه فاضي قبلها.`, done: R`[[Pop-Location]] على stack فاضي مبيطلّعش error ومبيحرّكش مكانك (اتجرّب في 7 و 5.1)، فالغلطة دي مش هتبان. و [[(Get-Location -Stack).Count]] بيرجّع [[0]] لما يبقى فاضي.`, sol: R`~~~powershell
while ((Get-Location -Stack).Count) { Pop-Location }   # فضّي الـ stack
$here = (Get-Location).Path
Pop-Location
(Get-Location).Path -eq $here
(Get-Location -Stack).Count
~~~

~~~text الناتج (7.7 و 5.1)
True
0
~~~

**ليه:** [[Pop-Location]] على stack فاضي مبيعملش حاجة ومبيقولش حاجة: مفيش error ومكانك متغيّرش. فلو سكربتك عمل [[Pop-Location]] زيادة، مش هتعرف. [[(Get-Location -Stack).Count]] بيقولك فيه كام مكان، فتقدر تتأكد قبلها: [[if ((Get-Location -Stack).Count) { Pop-Location }]]. والـ [[while]] اللي فوق بيفضّي الـ stack كله لو عايز تبدأ من الصفر.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** السطر ده بيسيبك في فولدر غلط لما يحصل error: [[try { Push-Location sub; throw 'boom'; Pop-Location } catch { }]]. شغّله واعرف انت فين، وبعدين صلّحه بـ [[finally]].`, done: R`بعد النسخة البايظة [[Get-Location]] بيقول إنك جوه [[sub]] لأن [[Pop-Location]] متنفذش. والنسخة [[try { Push-Location sub; throw 'boom' } catch { } finally { Pop-Location }]] بترجّعك لنفس المكان كل مرة، في 7 و 5.1.`, sol: R`~~~powershell
New-Item -ItemType Directory sub -Force | Out-Null
try { Push-Location sub; throw 'boom'; Pop-Location } catch { }
Get-Location            # لسه جوه sub
Set-Location ..
try { Push-Location sub; throw 'boom' } catch { } finally { Pop-Location }
Get-Location            # رجعت
~~~

~~~text الناتج (Path بس، 7.7 و 5.1)
C:\Users\student\lab\sub
C:\Users\student\lab
~~~

**ليه:** [[throw]] بيقفز على طول لـ [[catch]] ويسيب باقي سطور [[try]]، فـ [[Pop-Location]] متنفذش. [[finally]] بيتنفذ **دايمًا**: نجح [[try]] أو وقع أو حتى لو [[catch]] نفسه رمى error. عشان كده أي حاجة لازم ترجع زي ما كانت (المكان، ملف مفتوح، اتصال) مكانها [[finally]]. ([[try]] و [[catch]] بالتفصيل في وحدة السكربتات.)` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** stack فاضي، وبعدين [[Push-Location C:\nope-xyz]] (فولدر مش موجود). توقّع: [[(Get-Location -Stack).Count]] هيبقى كام؟ وانت فين؟ وبعدين شغّل واعرف [[Pop-Location]] هيوديك فين.`, done: R`الأمر طلّع [[Cannot find path 'C:\nope-xyz' because it does not exist.]] ومع ذلك العدد بقى [[1]] (المكان القديم اتحط في الـ stack قبل ما الانتقال يفشل)، وانت لسه في فولدرك، و [[Pop-Location]] رجّعك لنفس الفولدر. في 7 و 5.1.`, sol: R`~~~powershell
while ((Get-Location -Stack).Count) { Pop-Location }
Push-Location C:\nope-xyz
(Get-Location -Stack).Count
Get-Location
Pop-Location
Get-Location
~~~

~~~text الناتج (7.7 و 5.1)
Push-Location: Cannot find path 'C:\nope-xyz' because it does not exist.
1
C:\Users\student\lab
C:\Users\student\lab
~~~

**ليه:** [[Push-Location]] بيحط مكانك في الـ stack **الأول** وبعدين يحاول يروح، فلما الانتقال فشل الـ stack فضل فيه مكان زيادة. [[Pop-Location]] رجّعك لنفس المكان اللي انت فيه أصلًا، فمحسّتش بحاجة. الخطر في السكربت: الـ stack بقى فيه عنصر زيادة، فـ [[Pop-Location]] تاني بعدين ممكن يرجّعك لمكان قديم مش متوقع. الحل في السكربتات: [[Push-Location $p -ErrorAction Stop]] جوه [[try]] (المشروع الكبير تحت).` },
          ],
          deep: {
            why: R`محتاج تروح فولدر تعمل فيه حاجة وترجع مكانك بالظبط، من غير ما تفتكر كنت فين. مفيد جدًا في السكربتات اللي بتلف على كذا مشروع.`,
            how: R`[[Push-Location]] (أو [[pushd]]) بيحط المكان الحالي فوق stack وبعدين يروح للمكان الجديد. [[Pop-Location]] (أو [[popd]]) بيشيل آخر مكان من فوق ويرجعك له.

لو عملت Push تلات مرات، أول Pop بيرجعك لآخر مكان اتحفظ، والتاني للي قبله، وهكذا: آخر واحد دخل هو أول واحد يطلع. و [[Get-Location -Stack]] بيوريك الكومة نفسها.

في السكربتات حط الـ Pop جوه [[finally]] عشان ترجع مكانك حتى لو حصل error في النص: [[Push-Location .\app; try { npm run build } finally { Pop-Location }]]. من غير كده، سكربت فشل في النص هيسيبك في فولدر تاني من غير ما تاخد بالك.`,
            when: "سكربت محتاج يدخل فولدر، يعمل حاجة، ويرجع. أو بتشتغل على مشاريع متعددة وبترجع لمشروعك الأصلي.",
            mistakes: R`تعمل Push في سكربت والسكربت يقع في النص قبل الـ Pop، فالترمنال يفضل واقف في فولدر غريب. حط الـ Pop جوه [[finally]]: [[Push-Location app; try { npm run build } finally { Pop-Location }]]. أو تعمل pop أكتر من الـ push وتستغرب إن مفيش حاجة حصلت.`
          },
          teach: R`## الفكرة

[[Push-Location]] = «افتكر انا فين، وبعدين روح هناك». [[Pop-Location]] = «رجّعني لآخر مكان افتكرته». جربتها في PowerShell 7.6، وبدأت من فولدر [[lab]].

### الـ stack

الأماكن اللي بتتحفظ بتترص فوق بعض زي رصة أطباق: آخر طبق اتحط هو أول طبق يتشال. ده اسمه stack.

---

## ١. [[Push-Location C:\Windows]]

~~~powershell
Push-Location C:\Windows
Get-Location
~~~

~~~text الناتج
Path
----
C:\Windows
~~~

[[Push-Location]] نفسه مش بيطبع حاجة. حصل حاجتين: [[lab]] اتحط في الـ stack، واحنا اتنقلنا لـ [[C:\Windows]].

---

## ٢. push تاني، ونبص على الـ stack

~~~powershell
Push-Location C:\Users
Get-Location -Stack
~~~

~~~text الناتج (المسار اتختصر)
Path
----
C:\Windows
C:\...\lab
~~~

[[-Stack]] بيعرض المحفوظ، وأول سطر هو اللي فوق (آخر واحد اتحفظ). احنا دلوقتي في [[C:\Users]]، وده مش في القايمة لأنه المكان الحالي مش محفوظ.

---

## ٣. [[Pop-Location]] مرتين

| الأمر | رجعنا لـ | ليه |
|---|---|---|
| [[Pop-Location]] الأولى | [[C:\Windows]] | ده اللي فوق الرصة |
| [[Pop-Location]] التانية | [[C:\...\lab]] | المكان اللي بدأنا منه |
| [[Pop-Location]] التالتة | مفضلناش مكانّا، ومفيش error | الـ stack فاضي |

---

## ليه ده مهم في السكربتات

سكربت PowerShell لو عمل [[cd]] جوّاه، الترمنال بتاعك بيفضل في المكان الجديد بعد ما السكربت يخلص. فالسكربت المحترم:

~~~powershell
Push-Location C:\Windows
try {
    Get-ChildItem -Filter *.log
} finally {
    Pop-Location
}
~~~

[[try]] و [[finally]]: الكود اللي في [[finally]] بيتنفذ في كل الأحوال، حتى لو حصل error في النص (درس try / catch في المستوى التالت).

---

## ٤. درايف بنفسك: [[New-PSDrive]] و [[Get-PSProvider]] و [[Resolve-Path]]

> **ممكن تفوّت القسم ده في أول قراية.** [[Push-Location]] و [[Pop-Location]] (الأقسام اللي فوق) كفاية للدرس ده. فكرة الـ providers بتفيدك بعدين لما تشتغل على الريجستري والمتغيرات كأنها فولدرات.

كل درايف في PowerShell وراه **provider**: البرنامج اللي بيفهم نوع البيانات (ملفات، ريجستري، متغيرات...). وتقدر تعمل درايف باسم قصير لفولدر بتستخدمه كتير.

~~~powershell
Get-PSProvider | ForEach-Object Name
New-Item -ItemType Directory projects\site -Force | Out-Null
New-PSDrive -Name Lab -PSProvider FileSystem -Root (Resolve-Path projects).Path | Out-Null
Set-Location Lab:\site
(Get-Location).Path
Convert-Path .
Set-Location Lab:\
Resolve-Path .\site | ForEach-Object { $_.GetType().Name }
(Resolve-Path .\site -Relative)
try { Resolve-Path .\nope -ErrorAction Stop } catch { $_.Exception.Message }
Set-Location C:\
Remove-PSDrive Lab
Test-Path Lab:\
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور)
Registry
Alias
Environment
FileSystem
Function
Variable
Lab:\site
C:\Users\student\lab\projects\site
PathInfo
.\site
Cannot find path 'Lab:\nope' because it does not exist.
False
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Get-PSProvider]] | الـ providers المتحمّلة. كل واحد ليه درايفات: [[Registry]] ليه [[HKCU:]] و [[HKLM:]]، و [[Environment]] ليه [[env:]] |
| [[New-PSDrive -Name Lab -Root ...]] | درايف [[Lab:]] بيشاور على الفولدر. بيعيش في الجلسة بس |
| [[Convert-Path .]] | يحوّل مسار PowerShell ([[Lab:\site]]) للمسار الحقيقي اللي أي برنامج خارجي يفهمه |
| [[Resolve-Path]] | يتأكد إن المسار موجود ويرجّعه كامل ([[PathInfo]])، وبـ [[-Relative]] نسبي. لو مش موجود يرمي خطأ، فبيتستخدم كفحص |
| [[Remove-PSDrive Lab]] | يشيل الدرايف (الفولدر نفسه بيفضل) |

ليه [[Convert-Path]] مهم: برنامج زي [[git]] أو [[notepad]] ميعرفش [[Lab:]]، فلو هتبعتله مسار من جوه درايف PowerShell ابعت [[(Convert-Path .)]].

---

## الخلاصة

| الأمر | اختصاره | بيعمل إيه |
|---|---|---|
| [[Push-Location مكان]] | [[pushd]] | احفظ مكانك وروح |
| [[Pop-Location]] | [[popd]] | ارجع لآخر محفوظ |
| [[Get-Location -Stack]] | | اعرض المحفوظ |

نفس [[pushd]] و [[popd]] موجودين في bash على لينكس والماك وفي CMD، بنفس الفكرة.`,
          lines: [
            R`[[Push-Location]] بيعمل حاجتين: يحفظ المكان اللي انت فيه دلوقتي فوق stack (كومة أماكن محفوظة)، وبعدين ينقلك لـ [[C:\Windows]]. اختصاره [[pushd]]. مفيد في سكربت محتاج يشتغل شوية في فولدر تاني ويرجع مكانه.`,
            R`[[Pop-Location]] بياخد آخر مكان اتحفظ فوق الـ stack، يرجّعك له، ويشيله من الكومة. اختصاره [[popd]]. لو الكومة فاضية مبيعملش حاجة ومبيطلعش error، فمش هينبّهك لو نسيت تعمل Push الأول.`,
          ],
          sol: R`جربتها في PowerShell 7.6 و 5.1: [[Push-Location C:\Windows]] وبعدين [[Push-Location C:\Users]]. [[Get-Location -Stack]] وراني المكانين المحفوظين ([[C:\Windows]] وتحته الفولدر اللي بدأت منه)، وأول [[Pop-Location]] رجعني [[C:\Windows]] (المكان اللي كنت فيه قبل آخر push)، والتاني رجعني للفولدر اللي بدأت منه.

يعني الـ stack بيرجعك بالعكس: آخر حاجة اتحفظت أول حاجة ترجعلها. [[pushd]] نفسه مش بيطبع حاجة، وده طبيعي. ولو عملت [[popd]] زيادة مرة تالتة مش هيحصل حاجة (مفيش error، مفيش مكان يرجعله)، ففي السكربت اعمل pop بعدد الـ push بالظبط.`
        }
      ]
    }
]);
