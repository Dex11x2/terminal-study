// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("ps", {
  label: "PowerShell",
  prompt: R`PS C:\lab> `,
  lab: R`New-Item -ItemType Directory $HOME\lab -Force
Set-Location $HOME\lab`,
  categories: [
    {
      t: "الأساسيات والمساعدة",
      l: 1,
      n: "افهم منطق PowerShell وانت هتعرف تخمّن أي أمر",
      projects: [
        { lvl: 'صغير', t: R`انت في أنهي PowerShell؟`, what: R`سطر واحد تحفظه في ملف notes وتلزقه في أي نافذة، بيطبع الـ edition والنسخة ومسار البرنامج: [["$($PSVersionTable.PSEdition) $($PSVersionTable.PSVersion) $((Get-Process -Id $PID).Path)"]]. من درس «ثبّت PowerShell 7» و «رموز PowerShell» (الـ [[$( )]] جوه النص).`, done: R`نفس السطر بيشتغل في [[pwsh]] و [[powershell]] من غير تعديل: في 7 بيبدأ بـ [[Core 7]] والمسار بيخلص بـ [[pwsh.exe]]، وفي 5.1 بيبدأ بـ [[Desktop 5.1]] والمسار بيخلص بـ [[powershell.exe]].`, sol: R`**هتشوف إيه:** سطر واحد بيقولك انت في أنهي PowerShell ومنين اتشغّل، بنفس الكلام في النسختين.

~~~powershell notes.txt (السطر اللي بتلزقه)
"$($PSVersionTable.PSEdition) $($PSVersionTable.PSVersion) $((Get-Process -Id $PID).Path)"
~~~

~~~text الناتج في pwsh
Core 7.7.1 C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe
~~~

~~~text الناتج في powershell
Desktop 5.1.26100.10248 C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe
~~~

**كل حتة بتعمل إيه:**
- السطر كله نص بين double quotes، فـ PowerShell بيبدّل اللي جوه [[$( )]] بالناتج.
- [[$($PSVersionTable.PSEdition)]] و [[$($PSVersionTable.PSVersion)]]: العيلة والنسخة. لازم [[$( )]] عشان فيه [[.]] بعد اسم المتغير.
- [[$((Get-Process -Id $PID).Path)]]: قوسين جوه بعض. الداخلي بيشغّل [[Get-Process]]، والخارجي بيحط [[.Path]] في النص.

**الغلطة اللي ممكن تقع فيها:** تكتب [["$PSVersionTable.PSEdition"]] من غير [[$( )]]، فيطلع اسم نوع الـ hashtable وبعده [[.PSEdition]] كلام. لو 7 متسطّب بالـ MSI المسار هيبقى [[C:\Program Files\PowerShell\7\pwsh.exe]].` },
        { lvl: 'صغير', t: R`كارت لكل أمر جديد`, what: R`اختار ٥ أوامر عمرك ما استخدمتها (هاتهم من [[Get-Command -Verb Get]])، ولكل واحد اكتب في ملف نص: الفعل والاسم ومعناهم، والـ aliases بتاعته من [[Get-Alias -Definition]]، ومثال واحد من [[Get-Help -Examples]] أو [[-Online]]. من دروس «اسم الأمر فعل-اسم» و «اقرا الشرح» و «دوّر على أمر».`, done: R`الملف فيه ٥ كروت، كل كارت فيه التلات حاجات، وكل مثال كتبته شغّلته فعلًا واشتغل من غير error (أو كاتب جنبه «مالوش alias» لو Get-Alias رجّع error).`, sol: R`**هتشوف إيه:** ملف [[cards.txt]] فيه كارت لكل أمر من الخمسة، والكروت اتولّدت بسكربت عشان متغلطش في نسخ الأسامي بإيدك.

~~~powershell cards.ps1
$names = 'Get-Uptime', 'Get-TimeZone', 'Get-Culture', 'Get-Random', 'Get-Verb'
$cards = foreach ($n in $names) {
    $cmd = Get-Command $n -ErrorAction SilentlyContinue
    if (-not $cmd) { "## $n$__btnمش موجود في النسخة دي$__btn"; continue }
    $verb, $noun = $n -split '-', 2
    $al = (Get-Alias -Definition $n -ErrorAction SilentlyContinue).Name -join ', '
    if (-not $al) { $al = 'مالوش alias' }
    "## $n$__btnالفعل: $verb | الاسم: $noun | الموديول: $($cmd.Source)$__btnالـ aliases: $al$__btn"
}
$cards | Set-Content cards.txt -Encoding utf8
Get-Content cards.txt -Encoding utf8
~~~

~~~text الناتج في 7.7 (أول ٣ كروت)
## Get-Uptime
الفعل: Get | الاسم: Uptime | الموديول: Microsoft.PowerShell.Utility
الـ aliases: مالوش alias

## Get-TimeZone
الفعل: Get | الاسم: TimeZone | الموديول: Microsoft.PowerShell.Management
الـ aliases: gtz

## Get-Culture
الفعل: Get | الاسم: Culture | الموديول: Microsoft.PowerShell.Utility
الـ aliases: مالوش alias
~~~

وبعد كده تكمّل كل كارت بإيدك بمعنى الفعل والاسم ومثال شغّلته. الأمثلة اللي اتشغّلت هنا: [[Get-Uptime]] بيرجّع [[TimeSpan]] (مدة من آخر تشغيل للجهاز)، و [[Get-TimeZone]] المنطقة الزمنية، و [[Get-Random -Minimum 1 -Maximum 7]] رقم زي زهر الطاولة (الحد الأقصى مش داخل)، و [[(Get-Verb).Count]] عدد الأفعال المعتمدة ([[100]] في 7.7 و [[98]] في 5.1).

**ليه كده:** [[$verb, $noun = $n -split '-', 2]] بيقسم الاسم عند أول شرطة ويحط الجزئين في متغيرين مرة واحدة. و [[-ErrorAction SilentlyContinue]] بيخلّي الأمر اللي مالوش alias يرجّع فاضي بدل error.

**اللي ظهر في 5.1:** [[Get-Uptime]] مش موجود (اتضاف في 6)، فالسكربت كتب «مش موجود في النسخة دي» بدل ما يقع، و [[Get-Verb]] عموده Source فاضي لأنه في 5.1 function مش cmdlet. **وفخ:** لو كتبت [[cards.ps1]] في 7 وحفظته UTF-8 من غير BOM وشغّلته في 5.1، العربي هيطلع حروف غريبة، لأن 5.1 بيقرا الملف بترميز ويندوز القديم. احفظه بـ BOM أو خليه إنجليزي (وحدة قراءة وكتابة الملفات).` },
        { lvl: 'متوسط', t: R`قاموس bash لـ PowerShell`, what: R`جدول بـ ١٠ أوامر bash انت عارفها ([[ls]] و [[cat]] و [[cd]] و [[rm]] و [[cp]] و [[mv]] و [[pwd]] و [[ps]] و [[kill]] و [[grep]])، وقصاد كل واحد الـ cmdlet الحقيقي من [[Get-Alias]]، ونوعه من [[Get-Command]]، وأهم parameter فيه من [[Get-Help -Parameter]]. اعمل الجدول مرة في 7 ومرة في 5.1. من كل دروس الوحدة.`, done: R`الجدول ١٠ سطور، والأمر اللي مالوش alias (زي [[grep]]) مكتوب قصاده «مفيش» مش متخمّن. وكاتب تحته الفرق اللي لقيته بين 7 و 5.1 (مثلًا [[curl]] alias في 5.1 بس).`, sol: R`**هتشوف إيه:** جدول bash ← PowerShell اتولّد من الجهاز نفسه، مش من الذاكرة، ومعاه الفرق بين النسختين.

~~~powershell bash-map.ps1
$map = 'ls','cat','cd','rm','cp','mv','pwd','ps','kill','grep','curl','wget','sort','diff'
foreach ($b in $map) {
    $a = Get-Alias $b -ErrorAction SilentlyContinue
    if ($a) { '{0,-5} -> {1,-16} ({2})' -f $b, $a.Definition, (Get-Command $a.Definition).CommandType }
    else {
        $c = Get-Command $b -ErrorAction SilentlyContinue
        '{0,-5} -> مفيش alias{1}' -f $b, $(if ($c) { " (فيه $($c.CommandType): $($c.Name))" } else { '' })
    }
}
~~~

~~~text الناتج في pwsh (7.7)
ls    -> Get-ChildItem    (Cmdlet)
cat   -> Get-Content      (Cmdlet)
cd    -> Set-Location     (Cmdlet)
rm    -> Remove-Item      (Cmdlet)
cp    -> Copy-Item        (Cmdlet)
mv    -> Move-Item        (Cmdlet)
pwd   -> Get-Location     (Cmdlet)
ps    -> Get-Process      (Cmdlet)
kill  -> Stop-Process     (Cmdlet)
grep  -> مفيش alias
curl  -> مفيش alias (فيه Application: curl.exe)
wget  -> مفيش alias
sort  -> Sort-Object      (Cmdlet)
diff  -> Compare-Object   (Cmdlet)
~~~

~~~text الاختلاف في powershell (5.1)
curl  -> Invoke-WebRequest (Cmdlet)
wget  -> Invoke-WebRequest (Cmdlet)
~~~

وأهم parameter لكل واحد (من [[Get-Help <cmdlet> -Parameter]]): [[ls -Recurse]]، [[cat -Tail]]، [[cd -Path]]، [[rm -Recurse]]، [[cp -Destination]]، [[mv -Destination]]، [[ps -Name]]، [[kill -Id]]، [[sort -Descending]]، و [[grep]] بديله [[Select-String -Pattern]].

**ليه كده:** [['{0,-5} -> {1,-16}' -f]] بيعمل أعمدة: [[{0,-5}]] القيمة الأولى في ٥ خانات من الشمال. ولما مفيش alias السكربت بيسأل [[Get-Command]] يمكن فيه برنامج بالاسم ده: في 7 [[curl]] هو [[curl.exe]] الحقيقي بتاع ويندوز، وفي 5.1 alias لـ [[Invoke-WebRequest]] (فـ [[curl -I]] بتاعة لينكس مبتشتغلش فيه). ده أهم فرق في الجدول.

**الغلطة الشائعة:** تفتكر [[rm -rf]] هتشتغل زي لينكس. [[rm]] هنا [[Remove-Item]] و [[-rf]] مش parameter بتاعه، والصح [[rm -Recurse -Force]]. **ملحوظة تشغيل:** شغّل الجدول من نافذة PowerShell عادية، مش من Git Bash، لأن Git Bash بيحط برامج GNU ([[grep]] و [[sort]]) في الـ PATH فـ [[Get-Command grep]] هيلاقي [[grep.exe]].` },
        { lvl: 'متوسط', t: R`خريطة ٣ objects`, what: R`اختار ٣ حاجات: ملف ([[Get-Item]])، والـ PowerShell اللي انت فيه ([[Get-Process -Id $PID]])، والتاريخ ([[Get-Date]]). لكل واحدة طلّع الـ TypeName بـ [[Get-Member]]، واختار ٥ properties مفيدة، واطبع كل واحدة بالشكل [[(Get-Date).DayOfWeek]]. من دروس «Get-Member» و «رموز PowerShell».`, done: R`عندك ١٥ سطر بيشتغلوا من غير error، وكل سطر جنبه تعليق بيقول القيمة دي معناها إيه بكلامك (مثلًا [[StartTime]] امتى النافذة اتفتحت).`, sol: R`**هتشوف إيه:** ١٥ سطر، ٥ لكل object، وكل واحد بيطبع قيمة حقيقية.

~~~powershell objects-map.ps1
$f = Get-Item .\notes.txt       # ملف
$p = Get-Process -Id $PID       # الـ PowerShell اللي انت فيه
$d = Get-Date '2026-12-23 09:30' # تاريخ ثابت عشان الناتج يتكرر
($f | Get-Member)[0].TypeName; ($p | Get-Member)[0].TypeName; ($d | Get-Member)[0].TypeName
$f.Name            # الاسم بالامتداد
$f.Length          # الحجم بالبايت
$f.Extension       # الامتداد بالنقطة
$f.DirectoryName   # الفولدر اللي فيه
$f.LastWriteTime   # آخر تعديل
$p.ProcessName     # اسم البرنامج من غير .exe
$p.Id              # نفس $PID
$p.StartTime       # النافذة اتفتحت إمتى
$p.WorkingSet64    # الرام اللي واخدها بالبايت
$p.Path            # مسار البرنامج
$d.DayOfWeek       # اليوم في الأسبوع
$d.DayOfYear       # رقم اليوم في السنة
$d.Month           # الشهر
$d.Hour            # الساعة
$d.ToString('yyyy-MM-dd')  # التاريخ بشكل ثابت
~~~

~~~text الناتج (7.7، القيم اللي ثابتة بين التشغيلات)
System.IO.FileInfo
System.Diagnostics.Process
System.DateTime
notes.txt
7
.txt
C:\Users\student\lab
pwsh
Wednesday
357
12
9
2026-12-23
~~~

[[LastWriteTime]] و [[Id]] و [[StartTime]] و [[WorkingSet64]] بيتغيّروا كل مرة فمش مكتوبين هنا، و [[$p.Path]] زي تمرين [[$PID]]. و [[Length]] = 7 لأن [[hello]] خمس حروف + سطر جديد في ويندوز (حرفين [[CRLF]]). في 5.1 [[ProcessName]] بيبقى [[powershell]].

**ليه كده:** [[(... | Get-Member)[0].TypeName]] بياخد أول member ويقرا منه اسم النوع. والتاريخ ثابت عشان تقدر تقارن ناتجك. **الغلطة:** [[$d.DayOfWeek]] بيرجّع enum مش نص: [[$d.DayOfWeek -eq 'Wednesday']] بتشتغل لأن PowerShell بيحوّل، بس [[$d.DayOfWeek.Length]] مش هتديك طول الكلمة.` },
        { lvl: 'كبير', t: R`تقرير بيئة PowerShell`, what: R`سكربت [[env-report.ps1]] تشغّله بـ [[pwsh -File .\env-report.ps1]]، بيطبع: الـ edition والنسخة والمسار، وعدد الـ aliases ([[(Get-Alias).Count]])، وعدد الأوامر المتاحة ([[(Get-Command).Count]])، والموديول اللي جاي منه [[Get-ChildItem]]. ولو النسخة أقل من 7 بـ [[if ($PSVersionTable.PSVersion.Major -lt 7) { ... }]] يطبع تحذير واضح فيه أمر التسطيب بـ winget. وفي الآخر بيحفظ نفس الكلام في [[env-report.txt]] بـ [[>]] (بيكتب فوق النسخة القديمة، فتشغيله تاني آمن). بيجمع كل دروس الوحدة.`, done: R`[[pwsh -File .\env-report.ps1]] و [[powershell -File .\env-report.ps1]] الاتنين بيخلصوا من غير ولا سطر أحمر، والتحذير بيظهر في 5.1 بس. و [[env-report.txt]] فيه آخر تشغيلة بس، مش التشغيلتين ورا بعض. (لو 5.1 رفض يشغّل الملف، ده الـ ExecutionPolicy واتشرح في وحدة «البيئة والإعدادات».)`, ext: R`زوّد في التقرير الموديولات المتسطّبة اللي ليها نسخة أحدث، ومسار [[$PROFILE]]، وبعد وحدة الـ functions خليه دالة [[Get-EnvReport]] بترجّع object بدل نص عشان تقدر تصدّره JSON.`, sol: R`**هتشوف إيه:** سكربت واحد بيشتغل في النسختين، وبيحذّر في 5.1 بس، وملف تقرير فيه آخر تشغيلة.

~~~powershell env-report.ps1
# env-report.ps1: تقرير عن الـ PowerShell اللي انت فيه
$lines = @(
    "Edition : $($PSVersionTable.PSEdition)"
    "Version : $($PSVersionTable.PSVersion)"
    "Path    : $((Get-Process -Id $PID).Path)"
    "Aliases : $((Get-Alias).Count)"
    "Commands: $((Get-Command).Count)"
    "Get-ChildItem comes from: $((Get-Command Get-ChildItem).ModuleName)"
)
if ($PSVersionTable.PSVersion.Major -lt 7) {
    $lines += "WARNING: this is Windows PowerShell $($PSVersionTable.PSVersion). Install 7 with:"
    $lines += "  winget install --id Microsoft.PowerShell --source winget"
}
$lines
$lines > (Join-Path $PSScriptRoot 'env-report.txt')
~~~

~~~powershell
pwsh -NoProfile -File .\env-report.ps1; "exit=$LASTEXITCODE"
powershell -NoProfile -File .\env-report.ps1; "exit=$LASTEXITCODE"
Get-Content .\env-report.txt
~~~

~~~text الناتج
Edition : Core
Version : 7.7.1
Path    : C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe
Aliases : 140
Commands: 1783
Get-ChildItem comes from: Microsoft.PowerShell.Management
exit=0
Edition : Desktop
Version : 5.1.26100.10248
Path    : C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe
Aliases : 158
Commands: 1742
Get-ChildItem comes from: Microsoft.PowerShell.Management
WARNING: this is Windows PowerShell 5.1.26100.10248. Install 7 with:
  winget install --id Microsoft.PowerShell --source winget
exit=0
~~~

و [[env-report.txt]] بعد التشغيلتين فيه ٨ سطور: تشغيلة 5.1 بس (التانية)، لأن [[>]] بيكتب فوق الملف.

**كل حتة بتعمل إيه:**
- [[$lines = @( ... )]]: array، كل سطر جواها عنصر. مفيش فواصل لأن كل سطر جديد جوه [[@( )]] عنصر لوحده.
- [[$lines += ...]]: بيضيف عناصر للآخر (بيعمل array جديدة، وده كويس لعدد صغير زي ده).
- [[$lines]] لوحدها: بتطبع على الشاشة. والسطر الأخير بيحفظ نفس الكلام.
- [[Join-Path $PSScriptRoot 'env-report.txt']]: الملف بيتكتب جنب السكربت مهما كنت فين وانت بتشغّله.

**اللي حصل أثناء البناء:** الأرقام في الناتج مختلفة شوية عن أي تشغيلة تانية (مثلًا [[1783]] بدل [[1782]]) لأن عدد الأوامر بيتغيّر لما موديول بيتحمّل. **وفخ الترميز:** [[>]] في 5.1 بيكتب الملف UTF-16، وفي 7 UTF-8، فلو فتحت الملف في برنامج قديم هتلاقي مسافات بين الحروف بعد تشغيلة 5.1. ولو 5.1 رفض يشغّل الملف خالص، ده الـ ExecutionPolicy (جهاز التجربة عليه [[RemoteSigned]] فالملفات المحلية بتشتغل).` },
        { lvl: 'فكرة', t: R`اتعلّم موديول لوحدك`, what: R`[[Get-Module -ListAvailable]] بيطلّع موديولات على جهازك عمرك ما فتحتها. اختار واحد، وهات أوامره بـ [[Get-Command -Module]]، واختار منهم ٣ تفهمهم بـ [[Get-Help]] و [[Get-Member]] بس، من غير ما تدوّر على النت. انت اللي بتختار الموديول والأوامر.`, done: R`عندك ملف فيه اسم الموديول، والتلات أوامر، ولكل واحد سطر شغّلته فعلًا وناتجه، وجملة بكلامك بتقول الأمر ده ينفعك في إيه.`, ext: R`كرّرها كل أسبوع بموديول جديد، وخلّي الملف ده «مرجعك» الشخصي. ولما توصل لوحدة الـ functions، حوّل كل كارت لدالة صغيرة بتطبع المثال بتاعه.`, sol: R`**هتشوف إيه:** نسخة نموذجية: موديول [[International]] (جاي مع ويندوز) واتفهم من الجهاز بس.

~~~powershell
Get-Module -ListAvailable International
(Get-Command -Module International).Count
(Get-Command -Module International -Verb Get).Name
Get-WinHomeLocation | Get-Member -MemberType Property
Get-TimeZone | Get-Member -MemberType Property | Select-Object -First 5 -ExpandProperty Name
~~~

~~~text الناتج (7.7، الأسامي بس)
19
Get-WinAcceptLanguageFromLanguageListOptOut, Get-WinCultureFromLanguageListOptOut, Get-WinDefaultInputMethodOverride, Get-WinHomeLocation, Get-WinLanguageBarOption, Get-WinSystemLocale, Get-WinUILanguageOverride, Get-WinUserLanguageList
   TypeName: Microsoft.InternationalSettings.Commands.WinGeoId
GeoId, HomeLocation
BaseUtcOffset
DaylightName
DisplayName
HasIanaId
Id
~~~

~~~text الملف (نموذج)
الموديول: International (19 أمر، ٨ منهم Get)
1) Get-WinHomeLocation: البلد المتسجّلة للجهاز. بيرجّع GeoId (رقم) و HomeLocation (اسم). ينفعني أعرف ليه موقع بيوريني محتوى بلد معينة.
2) Get-WinSystemLocale: لغة البرامج القديمة اللي مش Unicode. ينفعني لما برنامج قديم بيطلّع العربي علامات استفهام.
3) Get-WinUserLanguageList: لغات الكيبورد بالترتيب. ينفعني في سكربت بيجهّز جهاز جديد (وحدة «جهاز جديد في أمر واحد»).
~~~

**ليه اخترت ده:** الأوامر كلها [[Get]] فالتجربة آمنة (مش بتغيّر حاجة)، وأساميها بتشرح نفسها بالفعل والاسم، فده تدريب على اللي اتعلمته: الاسم يقولك الأمر بيعمل إيه، و [[Get-Member]] يقولك بيرجّع إيه. أوامر [[Set-Win...]] في نفس الموديول بتغيّر إعدادات الجهاز، فاقراها بـ [[Get-Help]] بس. (الناتج الحقيقي للأوامر دي فيه لغة جهازك وبلدك، فمش مكتوب هنا.)` },
      ],
      items: [
        {
          cmd: "pwsh",
          title: "ثبّت PowerShell 7 الأول",
          desc: R`ويندوز جاي فيه نسختين باسم PowerShell. Windows PowerShell 5.1 (الأيقونة الزرقا، وأمرها [[powershell]]) موجودة دايمًا بس اتوقف تطويرها. و PowerShell 7 (أمرها [[pwsh]]) الجديدة: أسرع، وبتكتب الملفات UTF-8 من غير مشاكل الترميز، وفيها أوامر وإضافات كتير مش في 5.1، وبتشتغل على لينكس والماك كمان. كل دروس التاب ده شغالة على 7، واللي بيختلف في 5.1 مكتوب جنبه.

[[winget]] مدير البرامج بتاع ويندوز (زي apt في لينكس)، و [[--id Microsoft.PowerShell]] اسم الباكدج، و [[-e]] يعني الاسم بالظبط ده مش أي حاجة شبهه. بعد التسطيب افتح نافذة جديدة واكتب [[pwsh]]. و [[$PSVersionTable]] متغير جاهز فيه معلومات النسخة، و [[.PSVersion]] بيطلع رقمها، والمفروض 7 أو أكتر.

وبعدها خليه الافتراضي: في Windows Terminal من Settings، Default profile، و في VS Code من إعداد الترمنال الافتراضي. ومتمسحش 5.1، ويندوز وبرامج كتير محتاجينها.`,
          example: R`winget install --id Microsoft.PowerShell -e
pwsh
$PSVersionTable.PSVersion`,
          try: "سطّبه واتأكد إن النسخة 7 أو أكتر.",
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** افتح [[pwsh]] و [[powershell]] واكتب في كل واحد [[$PSVersionTable.PSEdition]] وبعده [[$PSVersionTable.PSVersion.Major]].`, done: R`7 بيطبع [[Core]] و [[7]]، و 5.1 بيطبع [[Desktop]] و [[5]]. وبقيت تعرف انت في أنهي واحد من غير ما تبص على لون النافذة.`, sol: R`~~~powershell
$PSVersionTable.PSEdition
$PSVersionTable.PSVersion.Major
~~~

~~~text الناتج في pwsh (7.7)
Core
7
~~~

~~~text الناتج في powershell (5.1)
Desktop
5
~~~

**ليه:** [[$PSVersionTable]] hashtable جاهزة في أي نافذة، و [[PSEdition]] بتقول العيلة: [[Core]] يعني PowerShell 7 (مبني على .NET الجديد وبيشتغل على ويندوز ولينكس والماك)، و [[Desktop]] يعني Windows PowerShell 5.1 اللي جاي مع ويندوز. و [[PSVersion.Major]] الرقم الكبير بس من النسخة.

الغلطة الشائعة: تحكم من لون النافذة أو اسمها في Windows Terminal. اللون بيتغيّر من الإعدادات، لكن السطرين دول مبيكدبوش.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** اعرف مسار البرنامج اللي شغّال حاليًا بـ [[(Get-Process -Id $PID).Path]] في النسختين. [[$PID]] رقم العملية بتاعة النافذة اللي انت فيها.`, done: R`في 7 المسار بيخلص بـ [[pwsh.exe]]، وفي 5.1 بيخلص بـ [[System32\WindowsPowerShell\v1.0\powershell.exe]]. يعني فعلًا برنامجين منفصلين على الديسك.`, sol: R`~~~powershell
(Get-Process -Id $PID).Path
~~~

~~~text الناتج في 7.7 (متسطّب من Microsoft Store / winget)
C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe
~~~

~~~text الناتج في 5.1
C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe
~~~

**ليه:** [[$PID]] رقم العملية بتاعة النافذة نفسها، و [[Get-Process -Id]] بيرجّع object العملية دي، والقوسين بيخلّوا PowerShell يشغّل الأمر الأول وبعدين ياخد منه [[.Path]]. المسارين مختلفين، فهما برنامجين مستقلين: تسطيب 7 مبيمسحش ولا بيغيّر 5.1.

لو سطّبت 7 بملف الـ MSI هتلاقي المسار [[C:\Program Files\PowerShell\7\pwsh.exe]] بدل فولدر [[WindowsApps]]. والفولدر [[v1.0]] في مسار 5.1 اسم قديم فضل من أيام النسخة الأولى، مش رقم النسخة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** من جوه نافذة 7، شغّل أمر واحد في 5.1 ورجّع نتيجته من غير ما تفتح نافذة: [[powershell -NoProfile -Command '$PSVersionTable.PSVersion.ToString()']].`, done: R`بيطبع رقم بيبدأ بـ [[5.1.]]، وبعدها [[$PSVersionTable.PSVersion.Major]] في نفس النافذة لسه بيقول [[7]]. وتقدر تشرح ليه الـ single quotes مهمة هنا (من غيرها 7 كان هيبدّل المتغير بقيمته هو قبل ما يبعته).`, sol: R`~~~powershell
# من جوه pwsh (7):
powershell -NoProfile -Command '$PSVersionTable.PSVersion.ToString()'
$PSVersionTable.PSVersion.Major
# نفس الأمر بـ double quotes عشان تشوف الفرق:
powershell -NoProfile -Command "$PSVersionTable.PSVersion.ToString()"
~~~

~~~text الناتج (7.7 بيشغّل 5.1)
5.1.26100.10248
7
At line:1 char:68
+ System.Management.Automation.PSVersionHashTable.PSVersion.ToString()
+                                                                    ~
An expression was expected after '('.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : ExpectedExpression
~~~

**ليه:** [[powershell -Command]] بيفتح 5.1 كعملية جديدة، ينفّذ النص، يطبع الناتج، ويقفل. والنافذة اللي انت فيها لسه 7 (السطر التاني [[7]]).

الـ single quotes بتبعت النص زي ما هو، فـ 5.1 هو اللي بيقرا [[$PSVersionTable]] بتاعه. أما الـ double quotes فـ 7 بيبدّل [[$PSVersionTable]] بقيمته **قبل** ما يبعت، فاللي وصل لـ 5.1 كان كلام زي [[System.Management.Automation.PSVersionHashTable.PSVersion.ToString()]]، و 5.1 مفهمش [[()]] الفاضية في الآخر فطلّع parser error.

القاعدة: لما تبعت كود لـ PowerShell تاني، حطه بين single quotes.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من غير ما تدوّر على النت، اقرا [[pwsh -?]] ولاقي الـ flag اللي بيشغّل من غير ما يحمّل الـ profile، والـ flag اللي بيسيب النافذة مفتوحة بعد ما الأمر يخلص.`, done: R`لقيت [[-NoProfile]] و [[-NoExit]] في الشرح، و [[pwsh -NoProfile -Command 1+1]] بيطبع [[2]] ويرجعك للنافذة اللي انت فيها.`, sol: R`~~~powershell
pwsh -? | Select-String 'NoProfile|NoExit'
pwsh -NoProfile -Command 1+1
~~~

~~~text الناتج (7.7، أول سطور بس)
                  [-Interactive] [-MTA] [-NoExit] [-NoLogo] [-NonInteractive] [-NoProfile]
-NoExit | -noe
    Example: "pwsh -NoExit -Command Get-Date"
2
~~~

**الإجابة:**
- [[-NoProfile]] (اختصاره [[-nop]]): بيشغّل من غير ما يحمّل ملف [[$PROFILE]]، فالتشغيل أسرع والنتيجة مش متأثرة بإعداداتك. ده اللي بتحطه في أي سكربت أو مهمة مجدولة.
- [[-NoExit]] (اختصاره [[-noe]]): بيسيب النافذة مفتوحة بعد ما [[-Command]] يخلص، عشان تكمّل فيها.

[[pwsh -NoProfile -Command 1+1]] فتح 7 جديد، حسب، طبع [[2]]، وقفل ورجّعك للنافذة الأصلية. [[Select-String]] هنا بيفلتر شرح [[pwsh -?]] الطويل للسطور اللي فيها الكلمتين بس (هيتشرح في وحدة البحث).` },
            { lvl: 'تطبيق', t: R`**ابني:** سكربت [[needs7.ps1]] أول سطر فيه [[#Requires -Version 7]] وتاني سطر بيطبع [['ok from ' + $PSVersionTable.PSVersion]]. شغّله بـ [[pwsh -File .\needs7.ps1]] وبعدين بـ [[powershell -ExecutionPolicy Bypass -File .\needs7.ps1]] (الـ Bypass للتشغيلة دي بس، وهتتشرح في درس ExecutionPolicy).`, done: R`7 بيطبع [[ok from 7.]] وبعده رقم النسخة، و 5.1 مبيشغّلش ولا سطر وبيطلع [[cannot be run because it contained a "#requires" statement for Windows PowerShell 7.0]]. يعني السكربت بيحمي نفسه بدل ما يقع في النص.`, sol: R`~~~powershell needs7.ps1
#Requires -Version 7
'ok from ' + $PSVersionTable.PSVersion
~~~

~~~powershell
pwsh -NoProfile -File .\needs7.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\needs7.ps1
~~~

~~~text الناتج
ok from 7.7.1
The script 'needs7.ps1' cannot be run because it contained a "#requires" statement for Windows PowerShell 7.0. The
version of Windows PowerShell that is required by the script does not match the currently running version of Windows
PowerShell 5.1.26100.10248.
    + CategoryInfo          : ResourceUnavailable: (needs7.ps1:String) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : ScriptRequiresUnmatchedPSVersion
~~~

**ليه:** [[#Requires]] مش تعليق عادي رغم إنه بيبدأ بـ [[#]]: PowerShell بيقراه **قبل** ما ينفّذ أي سطر. فـ 5.1 رفض الملف كله، مش وقع في النص بعد ما عمل نص الشغل.

لاحظ إن [[+]] هنا شغالة كدمج نصوص لأن الشمال نص ([['ok from ']])، فالنسخة اتحوّلت لنص لوحدها. الغلطة الشائعة: تحط [[#Requires]] بعد سطر كود، وده مسموح بس مبيغيّرش حاجة. اكتبه في أول الملف عشان اللي يقرا يشوفه.` },
          ],
          deep: {
            why: "PowerShell مش مجرد terminal بديل لـ CMD. هو بيئة برمجة كاملة على ويندوز، وبيشتغل كمان على الماك ولينكس. لما بتشتغل على ويندوز، ده اللي هتستخدمه للأتمتة وإدارة السيرفرات.",
            how: R`ويندوز 10 فيه اتنين: Windows PowerShell 5.1 (القديمة المبنية على .NET Framework، موجودة دايمًا) وPowerShell 7+ (الجديدة متعددة المنصات، محتاج تسطّبها). الجديدة (pwsh.exe) أسرع وعندها features أكتر، وهي اللي ينصح بيها.

في VS Code ممكن تختار أي terminal تشتغل فيه. في ويندوز Terminal برضه.

الفرق الكبير عن bash: PowerShell بيعامل كل شغل بـ Objects مش نص. يعني لما تعمل [[Get-Process]]، مش بيطبع نص، بيرجع قايمة objects كل واحد فيه properties زي Name وId وCPU. ودي الفكرة اللي كل حاجة بعدها مبنية عليها.`,
            when: "على أي ويندوز. ولما بتكتب سكربتات هتشتغل على ويندوز سيرفرات.",
            mistakes: "تفتح CMD وتتساءل ليه PowerShell commands مش شغالة. CMD وPowerShell مختلفين تمامًا."
          },
          teach: R`## الأول: إحنا بنعمل ٣ حاجات

المثال ٣ سطور: نسطّب PowerShell 7، نفتحه، ونسأله «انت نسخة كام؟». كل سطر منهم هنفكّه لوحده.

---

## ١. التسطيب: [[winget install --id Microsoft.PowerShell -e]]

~~~powershell
winget install --id Microsoft.PowerShell -e
~~~

| الحتة | معناها |
|---|---|
| [[winget]] | مدير البرامج اللي جاي مع ويندوز ١٠ و ١١ (Windows Package Manager). بينزّل البرنامج ويسطّبه من غير ما تفتح موقع |
| [[install]] | الأمر الفرعي: «سطّب». فيه غيره زي [[list]] و [[upgrade]] و [[uninstall]] |
| [[--id]] | «اللي جاي بعدي ده الـ ID بتاع الباكدج»، مش اسم تقريبي |
| [[Microsoft.PowerShell]] | الـ ID نفسه: اسم الشركة نقطة اسم البرنامج |
| [[-e]] | اختصار [[--exact]]: الـ ID ده بالظبط. من غيره ممكن يلاقي كذا باكدج اسمها شبهه (زي نسخة Preview) ويسألك تختار |

الجهاز هنا عليه PowerShell 7 متسطب أصلًا، فبدل ما أسطّب تاني سألت winget عنه بـ [[list]] (نفس الـ [[--id]] و [[-e]]):

~~~powershell
winget list --id Microsoft.PowerShell -e
~~~

~~~text الناتج (PowerShell 7.6 على ويندوز ١١)
Name       Id                   Version Source
-----------------------------------------------
PowerShell Microsoft.PowerShell 7.6.6.0 winget
~~~

و [[Source]] بـ [[winget]] معناها إنه متسطب من المصدر الرسمي بتاع winget.

> بعد التسطيب **افتح نافذة ترمنال جديدة**. النافذة المفتوحة قبل التسطيب لسه شايفة الـ PATH القديم، فـ [[pwsh]] فيها هيقولك «is not recognized».

---

## ٢. التشغيل: [[pwsh]]

[[pwsh]] اسم البرنامج بتاع PowerShell 7 (اختصار PowerShell). لما تكتبه بيفتح PowerShell 7 **جوه** النافذة اللي انت فيها، والـ prompt بيفضل شكله [[PS C:\...>]]. عشان تخرج منه وترجع للي كنت فيه: [[exit]].

النسختين ليهم اسمين مختلفين، وده اللي بيفرّق بينهم:

| | Windows PowerShell 5.1 | PowerShell 7 |
|---|---|---|
| الأمر | [[powershell]] | [[pwsh]] |
| مكانه هنا | [[C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe]] | جوه [[C:\Program Files\WindowsApps\...]] (لأنه متسطب كـ app) |
| مبني على | .NET Framework (قديم) | .NET الحديث |
| تطويره | واقف، تصليحات أمان بس | شغال، نسخ جديدة باستمرار |
| لينكس والماك | لأ | أيوه |

المسارين دول طلعوا من [[(Get-Command pwsh).Source]] و [[(Get-Command powershell).Source]] على الجهاز ده. لو سطبته بملف MSI من GitHub هتلاقيه في [[C:\Program Files\PowerShell\7\]] بدل كده.

---

## ٣. اتأكد من النسخة: [[$PSVersionTable.PSVersion]]

~~~powershell
$PSVersionTable.PSVersion
~~~

نفكه:

- [[$]] في أول أي اسم في PowerShell معناها «ده متغير».
- [[PSVersionTable]] متغير جاهز PowerShell بيملاه لوحده لما يفتح، فيه معلومات عن نفسه (النسخة، ونظام التشغيل، والـ edition).
- [[.]] النقطة معناها «هات من جوّاه الخانة اللي اسمها...».
- [[PSVersion]] الخانة اللي فيها رقم النسخة.

~~~text الناتج في pwsh (7.6)
Major  Minor  Patch  PreReleaseLabel BuildLabel
-----  -----  -----  --------------- ----------
7      6      6
~~~

~~~text نفس السطر في powershell (5.1)
Major  Minor  Build  Revision
-----  -----  -----  --------
5      1      26100  9549
~~~

### نقرا الأرقام

الرقم مكتوب بالشكل [[Major.Minor.Patch]]، يعني 7.6.6:

| العمود | معناه |
|---|---|
| [[Major]] | النسخة الكبيرة. ده اللي يهمك: لازم 7 |
| [[Minor]] | تحديث فيه حاجات جديدة |
| [[Patch]] | تصليحات أخطاء بس |

ولو لقيت [[Major]] بـ 5 وعمود اسمه [[Build]] بدل [[Patch]]، يبقى انت لسه في 5.1. شكل الجدول نفسه بيقولك انت فين.

---

## ٤. رسالة «نسخة جديدة متاحة»: [[POWERSHELL_UPDATECHECK]]

> **ممكن تفوّت القسم ده في أول قراية.** هو مهم بس لو الرسالة دي بتضايقك أو بتظهر في لوجات سكربت. كمّل الدرس اللي بعده وارجعله وقت ما تحتاجه.

PowerShell 7 بيفحص لوحده لو فيه نسخة أحدث، ولو لقى بيكتب سطر تحت الـ banner أول ما تفتحه. الفحص بيتحكم فيه متغير بيئة اسمه [[POWERSHELL_UPDATECHECK]]:

~~~powershell
"[$([Environment]::GetEnvironmentVariable('POWERSHELL_UPDATECHECK', 'User'))]"
$env:POWERSHELL_UPDATECHECK = 'Off'
pwsh -NoProfile -Command '"child sees: $env:POWERSHELL_UPDATECHECK"'
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
[]
child sees: Off
~~~

| القيمة (من about_Update_Notifications) | يعني |
|---|---|
| مش موجود أو [[Default]] | يبلّغ عن أي نسخة أحدث (الحالة هنا: [[[]]] فاضي) |
| [[LTS]] | يبلّغ عن نسخ الـ LTS بس |
| [[Off]] | ميفحصش خالص |

السطر التاني غيّر المتغير للجلسة دي واللي بتفتحه منها بس ([[child sees: Off]])، و PowerShell بيقرا المتغير أول ما يفتح، فلازم يبقى متظبط **قبل** تشغيل [[pwsh]]. عشان يبقى دايم: [[[Environment]::SetEnvironmentVariable('POWERSHELL_UPDATECHECK', 'Off', 'User')]] (مااتشغّلش هنا عشان بيغيّر إعدادات اليوزر). Windows PowerShell 5.1 مفيهوش الخاصية دي.

---

## الخلاصة

| الخطوة | الأمر | بيعمل إيه |
|---|---|---|
| ١ | [[winget install --id Microsoft.PowerShell -e]] | سطّب PowerShell 7 |
| ٢ | [[pwsh]] | افتحه (في نافذة جديدة بعد التسطيب) |
| ٣ | [[$PSVersionTable.PSVersion]] | اتأكد إن [[Major]] بـ 7 |

- [[powershell]] = 5.1 القديم، و [[pwsh]] = 7 الجديد. الاتنين بيفضلوا موجودين جنب بعض.
- لينكس والماك: PowerShell 7 بيتسطب من مدير الحزم بتاع النظام والأمر برضه [[pwsh]] (من دليل Microsoft، مش متجرب هنا).`,
          lines: [
            "سطّب PowerShell 7 بـ winget (مدير باكدجات ويندوز). [[-e]] يعني الاسم بالظبط.",
            "شغّل النسخة الجديدة (الأمر بتاع 5.1 القديمة اسمه powershell).",
            "اطبع رقم النسخة. المفروض 7 أو أعلى."
          ],
          sol: R`[[winget]] هيقولك في الآخر [[Successfully installed]]. افتح نافذة terminal جديدة (القديمة مش شايفة الـ PATH الجديد) واكتب [[pwsh]]، وبعدين [[$PSVersionTable.PSVersion]]. المفروض تشوف جدول فيه [[Major]] بـ 7 و [[Minor]] بـ 5 أو أكتر (أنا شغّلته على 7.5.3 فطلع [[7  5  3]] تحت [[Major  Minor  Patch]]).

لو الجدول طلع فيه [[Major 5]] و [[Minor 1]] وعمود اسمه [[Build]] بدل [[Patch]]، يبقى انت لسه في Windows PowerShell 5.1 القديم (الأيقونة الزرقا أو أمر [[powershell]]). ولو [[pwsh]] قالك «is not recognized»، اقفل كل نوافذ الترمنال وافتح واحدة جديدة، أو اعمل Restart لـ VS Code لو بتشتغل من جواه.`
        },
        {
          cmd: "Verb-Noun",
          title: "اسم الأمر فعل-اسم",
          desc: R`كل أوامر PowerShell الأصلية (اسمها cmdlets) اسمها جزئين بينهم شرطة: فعل وبعده اسم. [[Get-Process]] هات العمليات، و [[Stop-Process]] وقّفها، و [[New-Item]] اعمل حاجة جديدة، و [[Remove-Item]] امسحها. فلو عرفت الفعل والحاجة، تقدر تخمّن اسم الأمر غالبًا صح. والأسامي مش بتفرّق بين الكابيتال والسمول: [[get-process]] نفس [[Get-Process]].

ولأن الأسامي طويلة، فيه aliases (اختصارات): [[ls]] و [[dir]] بيشاوروا على Get-ChildItem، و [[cat]] و [[type]] على Get-Content، و [[cd]] على Set-Location. فأوامر bash و CMD اللي متعود عليها شغالة، بس الـ parameters بتاعتها بتاعة PowerShell: [[ls -la]] مثلًا مش هتشتغل.

[[Get-Alias ls]] بيقولك الاختصار ده بيشاور على أنهي أمر. و [[-Definition Get-ChildItem]] العكس: كل الاختصارات اللي بتشاور على الأمر ده. في السكربتات اكتب الأسامي الكاملة عشان اللي يقرا بعدك يفهم.`,
          example: R`Get-Alias ls
Get-Alias -Definition Get-ChildItem`,
          try: "اعرف كل aliases بتاعة Get-Content.",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** اعرف كل الـ aliases بتاعة [[Get-Content]] و [[Get-ChildItem]] بـ [[Get-Alias -Definition]].`, done: R`Get-Content ليه [[cat]] و [[gc]] و [[type]]، و Get-ChildItem ليه [[dir]] و [[gci]] و [[ls]]، ونفس التلاتة في 7 و 5.1.`, sol: R`~~~powershell
Get-Alias -Definition Get-Content, Get-ChildItem
~~~

~~~text الناتج (7.7، و 5.1 نفس الأسامي)
CommandType Name                 Version Source
----------- ----                 ------- ------
Alias       cat -> Get-Content
Alias       gc -> Get-Content
Alias       type -> Get-Content
Alias       dir -> Get-ChildItem
Alias       gci -> Get-ChildItem
Alias       ls -> Get-ChildItem
~~~

**ليه:** [[-Definition]] بيدوّر بالأمر الحقيقي ويرجّع كل الأسامي المختصرة اللي بتشاور عليه، وبياخد أكتر من اسم مفصولين بـ [[,]]. [[Get-Alias cat]] من غير [[-Definition]] بيعمل العكس: بيقولك [[cat]] بيشاور على إيه.

فايدتها: [[cat]] جاية من لينكس، و [[type]] من CMD، و [[gc]] اختصار PowerShell نفسه، والتلاتة نفس الأمر. في السكربتات اكتب الاسم الكامل [[Get-Content]]، والـ aliases للكتابة السريعة في النافذة.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عايز «تمسح» حاجة ومش متأكد الفعل اسمه إيه: جرّب [[Get-Verb Remove]] و [[Get-Verb Delete]].`, done: R`[[Remove]] بيرجّع سطر في جروب [[Common]]، و [[Delete]] مبيرجّعش حاجة لأنه مش فعل معتمد. فتعرف تخمّن إن الأمر [[Remove-Item]] مش Delete-Item.`, sol: R`~~~powershell
Get-Verb Remove
Get-Verb Delete
~~~

~~~text الناتج (7.7)
Verb   AliasPrefix Group  Description
----   ----------- -----  -----------
Remove r           Common Deletes a resource from a container
~~~

**ليه:** [[Get-Verb]] بيرجّع قايمة الأفعال المعتمدة بس. [[Remove]] موجود في جروب [[Common]]، و [[Delete]] مرجّعش ولا سطر ولا error: مش موجود في القايمة أصلًا. فأي أمر بيمسح في PowerShell اسمه [[Remove-...]]: [[Remove-Item]] و [[Remove-Service]] و [[Remove-Variable]].

في 5.1 الجدول عموده [[Verb]] و [[Group]] بس، من غير [[AliasPrefix]] و [[Description]]. نفس الفكرة: [[Delete]] مش هتلاقيه.` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** من غير ما تدوّر، خمّن اسم الأمر اللي بيوقف خدمة، واللي بيعمل متغير جديد، واللي بيجيب التاريخ. وبعدين اتأكد بـ [[Get-Command]] على التلات أسامي (Get-Command بيدوّر بس، مش بيشغّل حاجة).`, done: R`التلات أسامي ([[Stop-Service]] و [[New-Variable]] و [[Get-Date]]) بيرجعوا من Get-Command من غير error، وكاتب جنب كل واحد الفعل والاسم وليه اخترتهم.`, sol: R`~~~powershell
Get-Command Stop-Service, New-Variable, Get-Date
~~~

~~~text الناتج (7.7)
CommandType Name         Version Source
----------- ----         ------- ------
Cmdlet      Stop-Service 7.0.0.0 Microsoft.PowerShell.Management
Cmdlet      New-Variable 7.0.0.0 Microsoft.PowerShell.Utility
Cmdlet      Get-Date     7.0.0.0 Microsoft.PowerShell.Utility
~~~

**التخمين وليه:**
- بيوقف خدمة: [[Stop]] (الفعل المعتمد للإيقاف) + [[Service]] (اسم مفرد) = [[Stop-Service]].
- بيعمل متغير جديد: [[New]] (إنشاء حاجة مش موجودة) + [[Variable]] = [[New-Variable]].
- بيجيب التاريخ: [[Get]] + [[Date]] = [[Get-Date]].

[[Get-Command]] بيدوّر بس ومش بينفّذ، فآمن تجرّبه على [[Stop-Service]]. التلاتة رجعوا من غير error، يعني التخمين صح. في 5.1 نفس الجدول ورقم النسخة [[3.1.0.0]].` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** زميلك كتب [[Delete-Item notes.txt]] و [[Get-Files]]. شغّلهم، واقرا الرسالة، وصلّحهم بالفعل والاسم الصح.`, done: R`الاتنين بيطلعوا [[is not recognized as a name of a cmdlet]] في 7 ([[as the name of a cmdlet]] في 5.1)، والتصليح [[Remove-Item notes.txt]] و [[Get-ChildItem]] اشتغلوا، وكاتب جنب كل واحد ليه الاسم القديم غلط (Delete مش فعل معتمد، و Files مش اسم بصيغة المفرد).`, sol: R`~~~powershell
Delete-Item notes.txt
Get-Files
# التصليح:
Remove-Item notes.txt
Get-ChildItem
~~~

~~~text الناتج (7.7)
Delete-Item: The term 'Delete-Item' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
Get-Files: The term 'Get-Files' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
~~~

~~~text نفس الرسالة في 5.1
The term 'Delete-Item' is not recognized as the name of a cmdlet, function, script file, or operable program. ...
~~~

**ليه غلط:** [[Delete]] مش فعل معتمد (الفعل [[Remove]])، و [[Files]] جمع والأسامي في PowerShell مفرد دايمًا ([[Get-ChildItem]] مش Get-ChildItems، و [[Get-Process]] مش Get-Processes). الرسالة معناها «مفيش أمر بالاسم ده خالص»، مش إن الملف مش موجود.

الغلطة الشائعة: تفتكر إن المشكلة في [[notes.txt]] وتدوّر على الملف. لما الرسالة بتقول [[is not recognized]] يبقى الاسم نفسه غلط، وأسرع طريق تلاقي الصح [[Get-Command -Verb Remove]] أو [[Get-Command *item*]].` },
            { lvl: 'تحدي', t: R`**اشرحها:** شغّل [[New-Module -Name labmod -ScriptBlock { function Delete-Log {} } | Import-Module]] واقرا التحذير، واكتب لزميل في ٣ سطور ليه PowerShell بيهتم إن الفعل يبقى من [[Get-Verb]].`, done: R`ظهر [[WARNING: The names of some imported commands from the module 'labmod' include unapproved verbs]] (نفس النص في 7 و 5.1)، والشرح فيه: الناس بتدوّر بـ [[Get-Command -Verb Remove]] فـ Delete-Log مش هيظهر، وإن الاسم الصح [[Remove-Log]].`, sol: R`~~~powershell
New-Module -Name labmod -ScriptBlock { function Delete-Log {} } | Import-Module
~~~

~~~text الناتج (7.7، ونفس النص في 5.1)
WARNING: The names of some imported commands from the module 'labmod' include unapproved verbs that might make them less discoverable. To find the commands with unapproved verbs, run the Import-Module command again with the Verbose parameter. For a list of approved verbs, type Get-Verb.
~~~

~~~text الشرح لزميل
1) PowerShell بيحذّر لأن Delete مش في Get-Verb. الأمر اشتغل عادي، بس اسمه مش متوقع.
2) الناس بتلاقي الأوامر بالفعل: Get-Command -Verb Remove مش هيطلّع Delete-Log، فمحدش هيلاقيه.
3) الاسم الصح Remove-Log، وكده هيظهر جنب Remove-Item و Remove-Service.
~~~

**ليه:** [[New-Module]] بيعمل موديول في الذاكرة بس (مفيش ملف)، و [[Import-Module]] هو اللي بيفحص الأسامي ويطلّع التحذير. التحذير مش error: [[Get-Command -Module labmod]] بيطلّع [[Delete-Log]] شغال. الموديول بيختفي لما تقفل النافذة.` },
          ],
          deep: {
            why: "PowerShell بيستخدم نظام تسمية ثابت: فعل-اسم. [[Get-Process]] تجيب، و[[Stop-Process]] توقّف، و[[New-Item]] تعمل. لما تعرف الفعل، تقدر تخمّن الأمر بشكل معقول.",
            how: R`الأفعال الأشهر: [[Get]] يجيب/يعرض. [[Set]] يغيّر. [[New]] يعمل جديد. [[Remove]] يمسح. [[Start]] يشغّل. [[Stop]] يوقّف. [[Invoke]] ينفّذ. [[Test]] يختبر.

والأسامي: [[Item]] ملف أو فولدر. [[Content]] محتوى ملف. [[Process]] عملية. [[Service]] خدمة. [[Location]] المكان الحالي. [[Command]] أمر. [[Help]] مساعدة.

فـ [[Set-Location]] تغيير فولدر (زي cd). [[Get-ChildItem]] يعرض المحتوى (زي ls). [[Remove-Item]] يمسح (زي rm).

Aliases موجودة لكل ده: [[cd]] = Set-Location، [[ls]] = Get-ChildItem، [[rm]] = Remove-Item. فتقدر تكتب الاتنين.`,
            when: "لما مش فاكر الأمر بالظبط: فكّر في الفعل والاسم. وبعدين Get-Command لتأكيد.",
            mistakes: "تكتب aliases في سكربتات. الأحسن الاسم الكامل في السكربتات عشان واضح ومش هيتغير."
          },
          teach: R`## الفكرة: الاسم نفسه بيشرح الأمر

كل cmdlet (الأوامر الأصلية في PowerShell، بتتنطق «كوماندلت») اسمه حتتين بينهم شرطة: **فعل** وبعده **اسم**.

~~~text شكل الاسم
Get     -  Process
فعل        الحاجة اللي بنتعامل معاها
"هات"      "العمليات"
~~~

فلو حفظت شوية أفعال وشوية أسامي، تقدر تركّب الأمر من دماغك:

| الفعل | معناه | | الاسم | معناه |
|---|---|---|---|---|
| [[Get]] | هات / اعرض | | [[Item]] | ملف أو فولدر |
| [[Set]] | غيّر | | [[Content]] | محتوى ملف |
| [[New]] | اعمل جديد | | [[Process]] | برنامج شغال |
| [[Remove]] | امسح | | [[Location]] | الفولدر اللي انت فيه |
| [[Start]] / [[Stop]] | شغّل / وقّف | | [[Service]] | خدمة ويندوز |

يعني «امسح ملف» = [[Remove-Item]]، و «وقّف خدمة» = [[Stop-Service]].

والكابيتال مش فارق: جربت [[get-process -Id $PID]] بحروف صغيرة واشتغل عادي وطلع [[pwsh]] ([[$PID]] متغير جاهز فيه رقم عملية PowerShell نفسه).

---

## ١. [[Get-Alias ls]]: الاختصار ده بيشاور على إيه؟

alias يعني «اسم تاني» لنفس الأمر. PowerShell جاي بأسامي قصيرة عشان اللي جاي من bash أو CMD يلاقي أوامره.

~~~powershell
Get-Alias ls
~~~

~~~text الناتج (PowerShell 7.6)
CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Alias           ls -> Get-ChildItem
~~~

- [[CommandType]] بـ [[Alias]]: ده مش أمر حقيقي، ده اسم تاني.
- [[ls -> Get-ChildItem]]: السهم معناه «لما تكتب ls، اللي بيشتغل فعلًا Get-ChildItem».

---

## ٢. [[Get-Alias -Definition Get-ChildItem]]: العكس

~~~powershell
Get-Alias -Definition Get-ChildItem
~~~

[[-Definition]] اسمه parameter: كلمة بشرطة قبلها بتقول للأمر «القيمة اللي بعدي دي معناها كذا». هنا معناها «دوّر على الـ aliases اللي **تعريفها** Get-ChildItem».

~~~text الناتج (نفس الشكل في 7.6 و 5.1)
CommandType     Name                                               Version    Source
-----------     ----                                               -------    ------
Alias           dir -> Get-ChildItem
Alias           gci -> Get-ChildItem
Alias           ls -> Get-ChildItem
~~~

٣ أسامي لنفس الأمر: [[dir]] من CMD، و [[ls]] من لينكس، و [[gci]] من أول حروف **G**et-**C**hild**I**tem.

> من غير [[-Definition]]، [[Get-Alias Get-ChildItem]] بيدوّر على alias **اسمه** Get-ChildItem، ومفيش، فبيطلع: [[This command cannot find a matching alias because an alias with the name 'Get-ChildItem' does not exist.]] (جربتها بـ Get-Content وطلعت نفس الجملة).

---

## ليه الـ alias مش بيخلي [[ls -la]] تشتغل؟

الـ alias بيغيّر **الاسم** بس. الـ parameters بتفضل بتاعة Get-ChildItem، و [[-la]] مش واحد منهم. المقابل في PowerShell: [[ls -Force]].

---

## ٣. اعمل alias بنفسك وامسحه: [[New-Alias]] و [[Remove-Alias]]

> **ممكن تفوّت القسم ده في أول قراية.** فيه [[try]] و [[catch]]، ودول بيتشرحوا بالتفصيل في وحدة «سكربتات زي المحترفين» (درس [[try / catch]]). اللي محتاجه دلوقتي هو القسمين اللي فوق: إزاي تعرف الـ alias بيشاور على إيه.

~~~powershell
New-Alias -Name gh2 -Value Get-Help -Description 'lab alias'
(Get-Alias gh2).Definition
try { New-Alias -Name gh2 -Value Get-Date -ErrorAction Stop } catch { $_.Exception.Message }
Set-Alias -Name gh2 -Value Get-Date
(Get-Alias gh2).Definition
Remove-Alias gh2
Test-Path alias:gh2
$h = Get-Host
"$($h.Name) $($h.Version.Major)"
(Get-Command Clear-Host).CommandType
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Get-Help
The alias is not allowed, because an alias with the name 'gh2' already exists.
Get-Date
False
ConsoleHost 7
Function
~~~

في Windows PowerShell 5.1 [[Remove-Alias]] مش موجود ([[The term 'Remove-Alias' is not recognized]]) فـ [[Test-Path]] فضل [[True]]، و [[Get-Host]] قال [[ConsoleHost 5]]. البديل في 5.1: [[Remove-Item alias:gh2]].

| الأمر | الفرق |
|---|---|
| [[New-Alias]] | يعمل alias **جديد** بس، ولو الاسم موجود يرفض (السطر التالت) |
| [[Set-Alias]] | يعمل أو يغيّر، من غير ما يسأل |
| [[Remove-Alias]] | يمسحه (PowerShell 6 وما بعده) |
| [[Get-Host]] | البرنامج اللي شايل PowerShell ونسخته: هنا [[ConsoleHost]] (الترمنال العادي)، والـ editors اللي فيها PowerShell بيبقى ليها host باسم تاني |
| [[Clear-Host]] | يمسح الشاشة، و [[cls]] و [[clear]] الاتنين alias ليه (جربناها في 7.7 و 5.1). دالة مش cmdlet |

الـ alias بيعيش في الجلسة بس: عشان يفضل، حط [[Set-Alias]] في الـ [[$PROFILE]].

---

## الخلاصة

- اسم أي cmdlet = فعل-اسم، والكابيتال مش مهم.
- [[Get-Alias اسم]]: الاختصار ده بيشاور على إيه. [[Get-Alias -Definition أمر]]: الأمر ده ليه اختصارات إيه.
- الاختصار للترمنال، والاسم الكامل للسكربت. وعلى لينكس والماك PowerShell بيشيل aliases زي [[ls]] و [[cat]] عشان ميغطّوش على أوامر النظام الحقيقية (مكتوب في الـ sol).`,
          lines: [
            "[[ls]] اختصار لإيه؟ هيقولك Get-ChildItem.",
            "العكس: إيه الاختصارات اللي بتشاور على Get-ChildItem؟"
          ],
          sol: R`[[Get-Alias -Definition Get-Content]] على ويندوز بيطلع 3 سطور: [[cat -> Get-Content]] و [[gc -> Get-Content]] و [[type -> Get-Content]] (جربتها في PowerShell 7.6 و 5.1 ونفس الناتج). [[type]] جاية من أيام CMD، و [[cat]] عشان اللي جاي من لينكس، و [[gc]] الاختصار الرسمي من أول حروف الفعل والاسم.

جربتها على PowerShell 7 على لينكس فطلع [[gc]] و [[type]] بس، لأن على لينكس والماك PowerShell بيشيل الـ aliases اللي ليها نفس اسم أمر حقيقي في النظام زي [[cat]] و [[ls]]. عشان كده في سكربت هيشتغل على أكتر من نظام اكتب الاسم الكامل [[Get-Content]]. ولو كتبت [[Get-Alias Get-Content]] من غير [[-Definition]] هيطلعلك error، لأنه بيدوّر على alias اسمه Get-Content مش على aliases بتشاور عليه.`
        },
        {
          cmd: "Get-Help",
          title: "اقرا الشرح والأمثلة",
          desc: R`[[Get-Help]] هو الـ [[man]] بتاع PowerShell: بتديله اسم أي أمر فيطبعلك بيعمل إيه والـ parameters بتاعته وشكل كتابته. أهم إضافة ليه [[-Examples]]: بتعرض أمثلة جاهزة مترقمة، كل مثال الأمر وتحته شرحه، من غير باقي الكلام الطويل، ودي أسرع طريقة تتعلم بيها أمر جديد. و [[-Online]] بتفتح صفحة الأمر على موقع Microsoft Learn في المتصفح، ودي دايمًا أحدث وأشمل نسخة.

فيه كمان [[-Full]] للشرح كامل، و [[-Parameter Recurse]] لشرح parameter واحد بس. واختصارات سريعة: [[help Copy-Item]] (بيعرض صفحة صفحة) أو [[Copy-Item -?]].

أول مرة غالبًا هتلاقي الاسم والـ aliases بس، وتحتهم تحت [[REMARKS]] جملة «It is displaying only partial help» (في 7.6 و 5.1)، لأن ملفات المساعدة الكاملة مش بتيجي مع ويندوز. شغّل [[Update-Help]] مرة واحدة (في PowerShell 7 مش محتاج أدمن، في 5.1 محتاج PowerShell كأدمن). ولو مستعجل، [[-Online]] شغالة من غير أي تحميل.`,
          example: R`Get-Help Copy-Item -Examples
Get-Help Get-ChildItem -Online`,
          try: "اقرا أمثلة [[Remove-Item]] قبل ما تستخدمه.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اقرا شرح parameter واحد بس: [[Get-Help Remove-Item -Parameter Recurse]].`, done: R`بيطبع الـ parameter ده لوحده من غير باقي الصفحة، وفيه سطر [[Required?]] قيمته [[false]] (يعني اختياري) وسطر [[Position?]] قيمته [[Named]] (لازم تكتب اسمه).`, sol: R`~~~powershell
Get-Help Remove-Item -Parameter Recurse
~~~

~~~text الناتج (7.7)
-Recurse

    Required?                    false
    Position?                    Named
    Accept pipeline input?       false
    Parameter set name           (All)
    Aliases                      None
    Dynamic?                     false
    Accept wildcard characters?  false
~~~

**اقرا السطور:**
- [[Required? false]]: اختياري، الأمر بيشتغل من غيره.
- [[Position? Named]]: لازم تكتب اسمه [[-Recurse]]. لو كان رقم (زي [[0]]) كان ينفع تكتب القيمة من غير الاسم.
- [[Accept pipeline input? false]]: مينفعش تبعتله قيمة بالـ pipe.

ده switch (مفيش قيمة بعده). الجهاز هنا مفيهوش help متحدّث، فالشرح نفسه مش ظاهر بس الخصائص دي PowerShell بيطلّعها من الأمر نفسه. بعد [[Update-Help]] هيظهر تحت [[-Recurse]] سطر شرح بالإنجليزي. في 5.1 نفس الجدول من غير السطر الأخير.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** قبل ما تستخدم [[Stop-Process]] لأول مرة: اعرف من [[Get-Help Stop-Process]] الفرق بين [[-Name]] و [[-Id]]، واتأكد إن فيه [[-WhatIf]] بـ [[(Get-Command Stop-Process).Parameters.ContainsKey('WhatIf')]].`, done: R`كاتب سطرين بالشكل الكامل للأمر (واحد بالاسم وواحد بالرقم)، والسطر التاني بيرجّع [[True]] في 7 و 5.1.`, sol: R`~~~powershell
Get-Help Stop-Process
(Get-Command Stop-Process).Parameters.ContainsKey('WhatIf')
~~~

~~~text الناتج (السطر التاني، 7.7 و 5.1)
True
~~~

~~~powershell السطرين بالشكل الكامل
Stop-Process -Name notepad -WhatIf
Stop-Process -Id 4242 -WhatIf
~~~

**الفرق:** [[-Name]] بياخد اسم العملية (من غير [[.exe]]) وبيوقف **كل** العمليات اللي بالاسم ده، و [[-Id]] بياخد رقم عملية واحدة بعينها (اللي بتشوفه في [[Get-Process]]). الاتنين في parameter set مختلف، فمتكتبهمش مع بعض.

[[Parameters]] على object الأمر dictionary فيها كل الـ parameters، و [[ContainsKey('WhatIf')]] بيرجّع [[True]]، يعني تقدر تجرّب أي سطر بـ [[-WhatIf]] الأول فيطبع اللي **كان** هيحصل من غير ما يوقف حاجة. (رقم [[4242]] مثال: هات الرقم الحقيقي من [[Get-Process notepad]].)` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** على جهاز جديد [[Get-Help about_Comparison_Operators]] مش هيلاقي حاجة لحد ما تعمل Update-Help. افتحه بـ [[-Online]]، واقرا منه الفرق بين [[-like]] و [[-match]].`, done: R`كاتب ومشغّل ٤ سطور: [['report.txt' -like '*.txt']] و [['report.txt' -match '\.txt$']] بيرجعوا True، ومثال لكل واحد بيرجّع False، وتقدر تقول مين فيهم بيستخدم wildcard ومين regex.`, sol: R`~~~powershell
Get-Help about_Comparison_Operators -Online   # بيفتح الصفحة في المتصفح
'report.txt' -like '*.txt'
'report.txt' -match '\.txt$'
'report.txt.bak' -like '*.txt'
'report.txt.bak' -match '\.txt$'
~~~

~~~text الناتج (السطور الأربعة، 7.7 و 5.1)
True
True
False
False
~~~

~~~text من غير -Online على جهاز مفيهوش help متحدّث
Get-Help could not find about_Comparison_Operators in a help file in this session. To download updated help topics type: "Update-Help". ...
~~~

**الفرق (من صفحة about_Comparison_Operators):** [[-like]] بيقارن بـ wildcard: [[*]] أي عدد حروف و [[?]] حرف واحد، والنمط لازم يطابق **النص كله**. و [[-match]] بيقارن بـ regex: النمط ممكن يطابق جزء من النص، و [[\.]] نقطة حقيقية، و [[$]] آخر النص.

عشان كده [['report.txt.bak' -like '*.txt']] رجّع False (النص مش بيخلص بـ [[.txt]])، و [[-match '\.txt$']] رجّع False لنفس السبب. لو شلت [[$]] من الـ regex هيرجّع True لأن [[.txt]] موجودة في النص. الغلطة الشائعة: [[-match '*.txt']] بنمط wildcard، ده regex غلط وبيطلّع [[Invalid pattern '*.txt' at offset 1. Quantifier '*' following nothing.]] (الـ [[*]] في regex معناها «كرّر اللي قبلي»، وهنا مفيش حاجة قبلها).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Copy-Item -Recursive src src_backup]] بيقع. من غير ما تخمّن، هات أسامي الـ parameters بتاعة الأمر بـ [[(Get-Help Copy-Item).parameters.parameter.name]] وصلّحه.`, done: R`الـ error [[A parameter cannot be found that matches parameter name 'Recursive'.]]، واللستة فيها [[Recurse]] (و [[UseTransaction]] زيادة في 5.1 بس)، والأمر المتصلّح نسخ الفولدر.`, sol: R`~~~powershell
Copy-Item -Recursive src src_backup
(Get-Help Copy-Item).parameters.parameter.name
Copy-Item -Recurse src src_backup
~~~

~~~text الناتج (7.7)
Copy-Item: A parameter cannot be found that matches parameter name 'Recursive'.
Confirm Container Credential Destination Exclude Filter Force FromSession Include LiteralPath PassThru Path Recurse ToSession WhatIf
~~~

**ليه:** الـ error بيقولك بالظبط الاسم اللي مش موجود ([[Recursive]])، واللستة فيها [[Recurse]] من غير [[-ive]]. بعد التصليح الفولدر اتنسخ بكل اللي فيه ([[Get-ChildItem src_backup]] بيطلّع [[a.txt]]). في 5.1 اللستة فيها [[UseTransaction]] زيادة (اتشال من 7).

تقدر تكتب أول كام حرف بس: [[-Rec]] بتشتغل لأنها مفيهاش غير parameter واحد بيبدأ بيها. بس في السكربتات اكتب الاسم كامل عشان أي نسخة جاية تضيف parameter بنفس البداية متكسرش سكربتك.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لزميل جديد ٤ سطور: إمتى يستخدم [[Get-Help -Examples]]، وإمتى [[-Parameter]]، وإمتى [[-Full]]، وإمتى [[-Online]]. لكل سطر حالة حقيقية من أوامر الوحدة دي.`, done: R`الأربع سطور كل واحد فيهم أمر شغّلته فعلًا (مثلًا [[Get-Help Remove-Item -Parameter Recurse]]) وجنبه ليه ده الأنسب، وواحد منهم بيقول إن [[-Online]] هو الحل لما [[Update-Help]] متعملش.`, sol: R`~~~text الأربع سطور
1) -Examples: أول مرة تستخدم أمر وعايز تشوف شكله. مثال: Get-Help Copy-Item -Examples قبل ما تنسخ فولدر.
2) -Parameter: عارف الأمر وعايز تتأكد من parameter واحد. مثال: Get-Help Remove-Item -Parameter Recurse (اختياري؟ لازم اسمه؟).
3) -Full: محتاج كل حاجة: كل الـ parameters والأنواع والـ inputs والـ outputs والملاحظات. مثال: Get-Help Stop-Process -Full قبل ما تكتبه في سكربت.
4) -Online: الجهاز مفيهوش help متحدّث (Get-Help about_Comparison_Operators بيقول could not find) أو مش هتعمل Update-Help دلوقتي: Get-Help about_Comparison_Operators -Online بيفتح الصفحة الرسمية.
~~~

**ليه التقسيمة دي:** [[-Examples]] أسرع طريق للشكل الصح، و [[-Parameter]] بيوفّر قراية صفحة كاملة، و [[-Full]] للتفاصيل، و [[-Online]] دايمًا محدّثة ومش محتاجة صلاحيات. على جهاز التجربة (من غير Update-Help) [[-Examples]] و [[-Full]] بيطلّعوا الـ syntax بس، وده نفسه سبب تستخدم [[-Online]].` },
          ],
          deep: {
            why: "أي أمر محتاج تعرف parameters بتاعه أو مثال عليه. Get-Help هو man في PowerShell.",
            how: R`[[Get-Help Get-ChildItem]] بيعرض المساعدة. [[-Examples]] بيوريك أمثلة فقط. [[-Online]] بيفتح الصفحة الرسمية في المتصفح، وده دايمًا الأشمل.

على جهاز جديد ملفات المساعدة مش متحمّلة، فـ [[-Examples]] مش هيطلع أي أمثلة لحد ما تشغّل [[Update-Help]] مرة. في PowerShell 7 بيحمّلها لليوزر الحالي ومش محتاج أدمن، وفي 5.1 محتاج PowerShell كأدمن.

واختصار سريع: اسم الأمر وبعده [[-?]] (شرطة وعلامة استفهام)، زي [[Copy-Item -?]]، بيعرض نفس المساعدة المختصرة.`,
            when: "مش فاكر الـ parameter الصح. أو عايز مثال على استخدام معين.",
            mistakes: "إنك تدوّر في جوجل وتنسى إن المساعدة موجودة جوه PowerShell نفسه."
          },
          teach: R`## الفكرة

[[Get-Help]] بيطبع دليل استخدام أي أمر جوه الترمنال. هنفك السطرين، ونشوف الناتج الحقيقي على جهاز لسه متحمّلش عليه ملفات المساعدة.

---

## ١. [[Get-Help Copy-Item -Examples]]

| الحتة | معناها |
|---|---|
| [[Get-Help]] | الأمر: «هات المساعدة» |
| [[Copy-Item]] | الأمر اللي عايز تعرف عنه |
| [[-Examples]] | parameter: «الأمثلة بس»، من غير باقي الصفحة الطويلة |

~~~powershell
Get-Help Copy-Item -Examples
~~~

~~~text الناتج على PowerShell 7.6 من غير Update-Help
NAME
    Copy-Item

ALIASES
    cpi
    cp
    copy

REMARKS
    Get-Help cannot find the Help files for this cmdlet on this computer. It is displaying only partial help.
        -- To download and install Help files for the module that includes this cmdlet, use Update-Help.
        -- To view the Help topic for this cmdlet online, type: "Get-Help Copy-Item -Online" or
           go to https://go.microsoft.com/fwlink/?LinkID=2096990.
~~~

### نقرا الناتج

- [[NAME]]: اسم الأمر.
- [[ALIASES]]: اختصاراته ([[cpi]] و [[cp]] و [[copy]]).
- [[REMARKS]]: هنا المشكلة. الجملة بتقول «ملفات المساعدة مش موجودة على الجهاز ده، فأنا بعرض جزء بس». يعني **مفيش أمثلة لسه**.

والجملة نفسها بتديك الحلّين:

1. [[Update-Help]]: ينزّل ملفات المساعدة مرة واحدة. في PowerShell 7 بينزّلها لليوزر بتاعك ومش محتاج أدمن، وفي 5.1 محتاج تفتح PowerShell كأدمن. (متشغّلش هنا لأنه بيعدّل ملفات على الجهاز؛ الكلام ده من دليل Microsoft.)
2. [[-Online]]: السطر التاني في المثال.

بعد [[Update-Help]]، [[-Examples]] بيطلع أمثلة مترقمة بالشكل ده (من صفحة Copy-Item على Microsoft Learn): عنوان زي [[Example 1: Copy a file to the specified directory]]، وتحته الأمر، وتحته شرحه.

---

## ٢. [[Get-Help Get-ChildItem -Online]]

[[-Online]] مش بيطبع حاجة في الترمنال: بيفتح المتصفح على صفحة الأمر في Microsoft Learn، ودي أحدث نسخة وفيها كل الأمثلة. شغال من غير أي تحميل. (مفتحتش متصفح هنا، ده من الـ docs.)

---

## الاختصار [[-?]]: شكل الكتابة على طول

~~~powershell
Copy-Item -?
~~~

~~~text أول الناتج (PowerShell 7.6)
NAME
    Copy-Item

SYNTAX
    Copy-Item [-Path] <string[]> [[-Destination] <string>] [-Container] [-Force] [-Filter <string>] [-Include <string[]>]
    [-Exclude <string[]>] [-Recurse] [-PassThru] [-Credential <pscredential>] [-WhatIf] [-Confirm] ...
~~~

حتى من غير ملفات المساعدة، [[SYNTAX]] بيظهر لأنه بيتحسب من الأمر نفسه. ودي طريقة قرايته:

| الشكل | معناه |
|---|---|
| [[-Force]] | parameter من غير قيمة (switch): يا تكتبه يا لأ |
| [[-Filter <string>]] | parameter محتاج قيمة، ونوعها نص |
| [[<string[]>]] | الأقواس [[[]]] بعد النوع: ينفع أكتر من قيمة بفاصلة |
| [[[-Path]]] | الاسم نفسه بين [[[ ]]] يعني اختياري تكتبه: [[Copy-Item a.txt]] زي [[Copy-Item -Path a.txt]] |
| [[[ ]]] حوالين الاسم والقيمة مع بعض | الـ parameter كله اختياري، زي Destination هنا |

---

## ٣. باقي الـ parameters اللي هتحتاجها

~~~powershell
$a = (Get-Help Rename-Item | Out-String).Split("$__btn").Count
$b = (Get-Help Rename-Item -Detailed | Out-String).Split("$__btn").Count
"$a -> $b"
(Get-Help Rename-Item | Out-String) -cmatch '(?m)^PARAMETERS'
(Get-Help Rename-Item -Detailed | Out-String) -cmatch '(?m)^PARAMETERS'
(Get-Help -Name Rename-Item -Parameter *Path*).name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 (من غير Update-Help)
23 -> 47
False
True
LiteralPath
Path
~~~

في Windows PowerShell 5.1 الأرقام [[26 -> 52]] وباقي السطور زي ما هي. يعني [[-Detailed]] ضاعف الناتج تقريبًا، والزيادة أغلبها قسم [[PARAMETERS]] اللي مكانش موجود في العرض العادي: [[-cmatch '(?m)^PARAMETERS']] بيدوّر على الكلمة دي في أول سطر وبالكابيتال بالظبط، عشان كلمة [[CommonParameters]] اللي في SYNTAX متتحسبش.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Help -Name Rename-Item]] | اسم الأمر اللي عايز مساعدته. ده الـ parameter الافتراضي، فـ [[Get-Help Rename-Item]] هو نفسه من غير ما تكتب [[-Name]]. وبيقبل wildcard: [[Get-Help *-Item]] بيطلع لستة بالأوامر اللي بتخلص بـ Item بدل صفحة واحدة | دايمًا تقريبًا، بس من غير ما تكتب الاسم. اكتبه صريح جوه سكربت عشان اللي يقرا يفهم |
| [[Get-Help -Detailed]] | العرض العادي + شرح كل parameter + الأمثلة (لو الـ help متحمّل). أقل من [[-Full]] اللي بيزوّد تفاصيل تقنية زي نوع الـ input والـ output | لما تكون عارف الأمر وعايز تشوف كل الـ parameters بتاعته مرة واحدة من غير الكلام التقني بتاع [[-Full]] |
| [[Get-Help -Parameter *Path*]] | بيطلع parameter واحد بس بتفاصيله: Required ولا لأ، الـ Position، وبيقبل pipeline ولا لأ. والـ wildcard بيجيب كل اللي اسمه فيه الكلمة، زي [[LiteralPath]] و [[Path]] هنا | لما تشوف parameter في سكربت حد ومش فاهمه، أو عايز تعرف تقدر تبعتله من الـ pipe ولا لأ |

سطر [[Accept pipeline input?       true (ByPropertyName)]] اللي بيطلع مع [[-Parameter NewName]] معناه إن أي object جاي في الـ pipe وفيه خاصية اسمها [[NewName]] هيتربط بالـ parameter ده لوحده، ودي فكرة هتقابلها في درس الـ pipeline.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أمثلة | [[Get-Help أمر -Examples]] |
| كل حاجة | [[Get-Help أمر -Full]] |
| parameter واحد | [[Get-Help أمر -Parameter Recurse]] |
| الصفحة الرسمية | [[Get-Help أمر -Online]] |
| شكل الكتابة بسرعة | [[أمر -?]] |

لو شفت «displaying only partial help»، يبقى محتاج [[Update-Help]] مرة، أو استخدم [[-Online]].`,
          lines: [
            "أمثلة استخدام Copy-Item بس، من غير باقي الشرح.",
            "افتح الصفحة الرسمية في المتصفح، ودي دايمًا أحدث وأشمل."
          ],
          sol: R`على جهاز جديد (جربته على PowerShell 7.6 من غير ما أشغّل [[Update-Help]]) [[Get-Help Remove-Item -Examples]] مش بيطلع أي أمثلة. بيطلع الاسم والـ aliases بس ([[ri]] و [[rm]] و [[rmdir]] و [[del]] و [[erase]] و [[rd]])، وتحت [[REMARKS]] الجملة دي: [[Get-Help cannot find the Help files for this cmdlet on this computer. It is displaying only partial help.]]

يبقى الـ help مش متحمّل. عندك حلّين:
1. شغّل [[Update-Help]] مرة واحدة (في PowerShell 7 بيتحمّل لليوزر الحالي ومش محتاج أدمن، وفي 5.1 محتاج PowerShell كأدمن)، وبعدها [[-Examples]] هيطلع أمثلة مترقمة زي [[Example 1: Delete files that have any file name extension]]، وتحت كل مثال الأمر وشرحه، ومنها أمثلة فيها [[-Include]] و [[-Exclude]] و [[-Recurse]] و [[-Force]].
2. أو [[Get-Help Remove-Item -Online]] بيفتحلك نفس الأمثلة على Microsoft Learn من غير تحميل.

ولاحظ إن أي أمثلة مسح تقدر تجربها الأول بـ [[-WhatIf]]: بيقولك هيمسح إيه من غير ما يمسح.`
        },
        {
          cmd: "Get-Command",
          title: "دوّر على أمر",
          desc: R`لما تبقى عارف انت عايز تعمل إيه بس مش فاكر اسم الأمر، [[Get-Command]] بيدوّر في كل حاجة ممكن تتشغّل: cmdlets و functions و aliases والبرامج اللي في الـ PATH. النجمة [[*]] اسمها wildcard ومعناها «أي حروف بأي عدد»، فـ [[*process*]] يعني أي أمر اسمه فيه كلمة process في أي حتة.

وبما إن كل الأوامر بنظام Verb-Noun (الدرس اللي فات)، تقدر تدوّر بالجزئين: [[-Verb Get]] الأوامر اللي فعلها Get بس، و [[-Noun *Item*]] اللي الجزء التاني من اسمها فيه Item. فالسطر التاني بيجيب حاجات زي Get-Item و Get-ChildItem و Get-ItemProperty.

أقرب حاجة في bash هي [[compgen -c]] أو [[apropos]]. ونفس الأمر بيقولك برنامج زي node جاي منين على الجهاز (درس «البرنامج ده فين» في المستوى التاني). بس متشغّلهوش لوحده من غير أي كلمة، هيطبعلك آلاف الأوامر.`,
          example: R`Get-Command *process*
Get-Command -Verb Get -Noun *Item*`,
          try: "لاقي كل الأوامر اللي ليها علاقة بـ service.",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** هات كل أوامر الخدمات بـ [[Get-Command -Noun Service]].`, done: R`لستة كلها بتخلص بـ [[-Service]] (Get و Start و Stop و Restart وغيرهم). [[Remove-Service]] موجود في 7 بس، ومش هتلاقيه في 5.1.`, sol: R`~~~powershell
Get-Command -Noun Service
~~~

~~~text الناتج (7.7)
CommandType Name            Version Source
----------- ----            ------- ------
     Cmdlet Get-Service     7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet New-Service     7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Remove-Service  7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Restart-Service 7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Resume-Service  7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Set-Service     7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Start-Service   7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Stop-Service    7.0.0.0 Microsoft.PowerShell.Management
     Cmdlet Suspend-Service 7.0.0.0 Microsoft.PowerShell.Management
~~~

**ليه:** [[-Noun]] بيدوّر على الجزء اللي بعد الشرطة بالظبط، فبيجيب كل الأفعال اللي ممكن تعملها على خدمة. في 5.1 نفس اللستة من غير [[Remove-Service]] (٨ أوامر بدل ٩)، لأنه اتضاف في PowerShell 6. مش محتاج تحفظ: لو عايز تمسح خدمة من 5.1 هتعرف من هنا إن مفيش أمر، وتستخدم [[sc.exe delete]] بدل ما تتوه.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** اعرف [[Get-ChildItem]] جاي من أنهي موديول بـ [[(Get-Command Get-ChildItem).ModuleName]]، وبعدين هات كل أوامر الموديول ده بـ [[Get-Command -Module]].`, done: R`الموديول [[Microsoft.PowerShell.Management]]، ولستة أوامره فيها [[Copy-Item]] و [[Remove-Item]] و [[Get-Process]]. يعني أوامر الملفات والعمليات كلها في مكان واحد.`, sol: R`~~~powershell
(Get-Command Get-ChildItem).ModuleName
(Get-Command -Module Microsoft.PowerShell.Management).Count
(Get-Command -Module Microsoft.PowerShell.Management | Select-Object -First 12).Name -join ', '
~~~

~~~text الناتج (7.7)
Microsoft.PowerShell.Management
61
Add-Content, Clear-Content, Clear-Item, Clear-ItemProperty, Clear-RecycleBin, Convert-Path, Copy-Item, Copy-ItemProperty, Debug-Process, Get-ChildItem, Get-Clipboard, Get-ComputerInfo
~~~

**ليه:** [[ModuleName]] property على object الأمر بتقول هو جاي منين. والموديول ده فيه أوامر الملفات ([[Copy-Item]] و [[Remove-Item]]) والعمليات ([[Get-Process]]) والخدمات. في 5.1 العدد [[89]] لأن فيه أوامر قديمة اتشالت من 7 (زي [[Checkpoint-Computer]] و [[Clear-EventLog]] و [[Add-Computer]]). [[-join ', ']] بيحط الأسامي في سطر واحد بدل عمود طويل.` },
            { lvl: 'تحدي', t: R`**مسألة:** عايز تضغط فولدر zip ومش عارف اسم الأمر: لاقيه بـ Get-Command بكلمة واحدة وwildcard، واقرا أمثلته بـ Get-Help، واضغط فولدر تجريبي في [[lab]].`, done: R`[[Get-Command *archive*]] بيطلّع [[Compress-Archive]] و [[Expand-Archive]]، وملف الـ zip اتعمل وبيظهر في [[Get-ChildItem *.zip]]، وفكّيته في فولدر تاني ولقيت الملفات زي ما هي.`, sol: R`~~~powershell
Get-Command *archive*
Get-Help Compress-Archive -Examples
New-Item -ItemType Directory src -Force | Out-Null; 'x' | Set-Content src\a.txt
Compress-Archive -Path src -DestinationPath src.zip
Get-ChildItem *.zip
Expand-Archive src.zip -DestinationPath unz
Get-ChildItem unz -Recurse
~~~

~~~text الناتج (7.7)
CommandType Name             Version Source
----------- ----             ------- ------
   Function Compress-Archive 1.2.7   Microsoft.PowerShell.Archive
   Function Compress-Archive 1.0.1.0 Microsoft.PowerShell.Archive
   Function Expand-Archive   1.2.7   Microsoft.PowerShell.Archive
   Function Expand-Archive   1.0.1.0 Microsoft.PowerShell.Archive

src.zip
.\unz\src
.\unz\src\a.txt
~~~

**ليه:** [[*archive*]] wildcard بيدوّر في الأسامي كلها، والكلمة «archive» هي الاسم اللي PowerShell بيستخدمه للضغط (مش zip). والموديول ظاهر مرتين في 7: نسخة [[1.2.7]] بتاعة 7، ونسخة [[1.0.1.0]] بتاعة 5.1 اللي 7 شايف فولدرها كمان، والأحدث هو اللي بيتحمّل. في 5.1 بيظهر [[1.0.1.0]] بس.

الـ zip فيه فولدر [[src]] نفسه، فبعد الفك الملف في [[unz\src\a.txt]]. لو عايز اللي جوه الفولدر بس من غير الفولدر: [[-Path src\*]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[Get-Command -Name *process* -Verb Stop]] بيقع. اقرا الرسالة واكتبه صح.`, done: R`الرسالة [[Parameter set cannot be resolved using the specified named parameters.]] (في 7 و 5.1): [[-Name]] و [[-Verb]] مينفعوش مع بعض. والصح [[Get-Command -Verb Stop -Noun *Process*]] وبيرجّع [[Stop-Process]].`, sol: R`~~~powershell
Get-Command -Name *process* -Verb Stop
Get-Command -Verb Stop -Noun *Process*
~~~

~~~text الناتج (7.7)
Get-Command: Parameter set cannot be resolved using the specified named parameters. One or more parameters issued cannot be used together or an insufficient number of parameters were provided.

CommandType Name         Source
----------- ----         ------
     Cmdlet Stop-Process Microsoft.PowerShell.Management
~~~

**ليه:** [[Get-Command]] ليه طريقتين (parameter sets): بالاسم كله ([[-Name]]) أو بالأجزاء ([[-Verb]] و [[-Noun]]). لما تخلط الاتنين PowerShell مش عارف يختار أنهي طريقة، فبيطلّع الرسالة دي. في 5.1 الرسالة أقصر (الجملة الأولى بس). [[Get-Command -Syntax]] أو [[Get-Help Get-Command]] بيوريك الـ sets، وكل سطر syntax فيهم طريقة لوحدها.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اعرف عدد الأوامر المتاحة في النسختين بـ [[(Get-Command).Count]] في [[pwsh]] وفي [[powershell]]، وبعدين عدد الـ cmdlets بس بـ [[-CommandType Cmdlet]].`, done: R`كاتب ٤ أرقام من جهازك (الأرقام بتختلف من جهاز لجهاز حسب الموديولات)، وكاتب جملة بتقول أنهي نسخة فيها أكتر، وأمر واحد موجود في واحدة بس (زي [[Remove-Service]]).`, sol: R`~~~powershell
(Get-Command).Count
(Get-Command -CommandType Cmdlet).Count
[bool](Get-Command Remove-Service -ErrorAction SilentlyContinue)
~~~

~~~text الناتج (جهاز التجربة)
pwsh (7.7):        1782 أمر، 649 cmdlet، Remove-Service: True
powershell (5.1):  1743 أمر، 642 cmdlet، Remove-Service: False
~~~

**ليه:** [[Get-Command]] من غير حاجة بيعد كل الأوامر اللي ممكن يلاقيها: cmdlets و functions و aliases من كل الموديولات المتسطّبة. والأرقام دي بتاعة جهاز التجربة: كل موديول ويندوز (الشبكة والديسكات...) بيزوّدها، فأرقامك هتختلف. 7 فيه أكتر هنا لأنه شايف موديولات 5.1 كمان. و [[[bool]]] بيحوّل النتيجة لـ True/False: لو الأمر موجود الـ object بيبقى True، ولو مش موجود [[-ErrorAction SilentlyContinue]] بيخلّي النتيجة فاضية فتبقى False من غير error أحمر.` },
          ],
          deep: {
            why: R`بتدوّر على أوامر من غير ما تعرف اسمها بالظبط. زي [[which]] و [[apropos]] في لينكس مع بعض، بس بيفهم نظام Verb-Noun فبيخليك تخمّن صح.`,
            how: R`[[Get-Command]] لوحده بيعرض كل الأوامر المتاحة، وهي بالآلاف، فاستخدمه دايمًا مع فلتر. [[Get-Command *نص*]] بيدوّر بالـ wildcard في الاسم كله، و [[Get-Command Get-*]] بيجيب الأوامر اللي بتبدأ بـ Get.

[[-Verb]] و [[-Noun]] بيدوّروا في حتة واحدة من الاسم، فالنتيجة أدق من الـ wildcard. و [[-CommandType]] بيحصر النوع: [[Cmdlet]] جاي مع موديول، و [[Function]] مكتوبة بـ PowerShell، و [[Application]] برنامج exe لاقاه على الـ PATH، و [[Alias]] اختصار.

ولو كتبت اسم بالظبط زي [[Get-Command node]] بيقولك هو إيه وجاي منين، ولو مش موجود بيطلع error «is not recognized» بدل ما يرجع فاضي. وبعد ما تلاقي الأمر، [[Get-Help اسمه -Examples]] يوريك إزاي تستخدمه.`,
            when: "مش فاكر الاسم الكامل. أو عايز تعرف كل الأوامر اللي بتتعامل مع خدمة معينة.",
            mistakes: "تكتب [[Get-Command]] بدون parameters وتغرق في آلاف الأوامر."
          },
          teach: R`## الفكرة

[[Get-Command]] بيدوّر على **أسامي أوامر**، مش جوه ملفات. بتديله جزء من الاسم، وهو يرجعلك كل حاجة تتشغّل اسمها بيطابق.

---

## ١. [[Get-Command *process*]]

النجمة [[*]] اسمها wildcard، ومعناها «أي حروف، بأي عدد، حتى صفر». فـ [[*process*]] يعني: أي حاجة قبل، و process، وأي حاجة بعد.

~~~powershell
Get-Command *process*
~~~

~~~text الناتج (PowerShell 7.6 على ويندوز ١١)
CommandType Name                              Version   Source
----------- ----                              -------   ------
Cmdlet      ConvertTo-ProcessMitigationPolicy 1.0.12    ProcessMitigations
Cmdlet      Debug-Process                     7.0.0.0   Microsoft.PowerShell.Management
Cmdlet      Enter-PSHostProcess               7.6.0.500 Microsoft.PowerShell.Core
Cmdlet      Exit-PSHostProcess                7.6.0.500 Microsoft.PowerShell.Core
Cmdlet      Get-Process                       7.0.0.0   Microsoft.PowerShell.Management
Cmdlet      Get-ProcessMitigation             1.0.12    ProcessMitigations
Cmdlet      Get-PSHostProcessInfo             7.6.0.500 Microsoft.PowerShell.Core
Cmdlet      Invoke-LapsPolicyProcessing       1.0.0.0   LAPS
Cmdlet      Set-ProcessMitigation             1.0.12    ProcessMitigations
Cmdlet      Start-Process                     7.0.0.0   Microsoft.PowerShell.Management
Cmdlet      Stop-Process                      7.0.0.0   Microsoft.PowerShell.Management
Cmdlet      Wait-Process                      7.0.0.0   Microsoft.PowerShell.Management
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[CommandType]] | نوع الحاجة: [[Cmdlet]] أمر أصلي، [[Function]] دالة مكتوبة بـ PowerShell، [[Alias]] اسم تاني، [[Application]] برنامج ([[.exe]]) من الـ PATH |
| [[Name]] | الاسم اللي تكتبه |
| [[Version]] | نسخة الـ module اللي جاي منه |
| [[Source]] | الـ module: مجموعة أوامر جاية مع بعض. [[Microsoft.PowerShell.Management]] مثلًا فيه أوامر الملفات والعمليات |

لاحظ إن [[Invoke-LapsPolicyProcessing]] طلع لأن كلمة [[Processing]] فيها [[process]]. الـ wildcard بيطابق الحروف، مش المعنى. والقايمة بتختلف من جهاز لجهاز حسب الـ modules المتسطبة.

---

## ٢. [[Get-Command -Verb Get -Noun *Item*]]

هنا بنستغل نظام Verb-Noun: [[-Verb Get]] الفعل لازم يكون Get بالظبط، و [[-Noun *Item*]] الاسم (اللي بعد الشرطة) فيه Item.

~~~powershell
Get-Command -Verb Get -Noun *Item*
~~~

~~~text الناتج (PowerShell 7.6)
CommandType Name                      Version Source
----------- ----                      ------- ------
Function    Get-DAEntryPointTableItem 1.0.0.0 DirectAccessClientComponents
Function    Get-TestDriveItem         3.4.0   Pester
Cmdlet      Get-ChildItem             7.0.0.0 Microsoft.PowerShell.Management
Cmdlet      Get-Item                  7.0.0.0 Microsoft.PowerShell.Management
Cmdlet      Get-ItemProperty          7.0.0.0 Microsoft.PowerShell.Management
Cmdlet      Get-ItemPropertyValue     7.0.0.0 Microsoft.PowerShell.Management
~~~

ده أدق من [[*Item*]] لوحدها، لأنه بيدوّر في الجزء الصح من الاسم وبس.

---

## ٣. parameters تانية بتضيّق البحث

~~~powershell
(Get-Command -Name Get-Ch*).Name
"{0} of {1}" -f (Get-Command -ListImported | Measure-Object).Count, (Get-Command | Measure-Object).Count
(Get-Command -ParameterType System.Diagnostics.Process -Module Microsoft.PowerShell.Management).Name
(Get-Command Get-ChildItem -ArgumentList 'Cert:').Parameters.ContainsKey('CodeSigningCert')
(Get-Command Get-ChildItem).Parameters.ContainsKey('CodeSigningCert')
(Get-Command -Name *-Item -ExcludeModule Microsoft.PowerShell.Management | Measure-Object).Count
(Get-Command -Name Get-Chlditem -UseFuzzyMatching | Select-Object -First 3).Name
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
Get-ChildItem
215 of 1811
Debug-Process
Get-Process
Stop-Process
Wait-Process
True
False
0
Get-ChildItem
Get-Item
Get-Culture
~~~

في Windows PowerShell 5.1 أول سطور طلعت زيها (العدد [[207 of 1741]])، والسطرين الأخيرين طلعوا error لأن الـ parameter-ين دول مش موجودين في 5.1. [[-ExcludeModule]] طلّع الرسالة المتوقعة [[A parameter cannot be found that matches parameter name 'ExcludeModule'.]]، بس [[-UseFuzzyMatching]] طلّع رسالة تانية خالص: [[The term 'Get-Chlditem' is not recognized]]. جربت تاني: [[Get-Command -Name Get-ChildItem -UseFuzzyMatching]] (اسم صح) في 5.1 طلّع [[A parameter cannot be found that matches parameter name 'UseFuzzyMatching'.]] عادي. يعني مع اسم غلط، [[Get-Command]] اشتكى إنه مش لاقي الأمر قبل ما يوصل للـ parameter الغلط. الرسالة اللي بتشوفها مش دايمًا أول غلطة في السطر: لو parameter مش شغال معاك، اتأكد إنه موجود في نسختك بـ [[(Get-Command Get-Command).Parameters.Keys]].

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Command -Name Get-Ch*]] | بيدوّر بالاسم، وبيقبل wildcard. ده الافتراضي: [[Get-Command Get-Ch*]] هو هو | لما تكون فاكر أول الاسم أو جزء منه |
| [[Get-Command -ListImported]] | بيعرض الأوامر اللي **متحمّلة دلوقتي** في الجلسة بس (215 هنا) بدل كل اللي على الجهاز (1811). الموديول بيتحمّل أول ما تستخدم أمر منه | لما تبقى عايز تعرف الجلسة دي فيها إيه فعلًا، أو تتأكد إن موديول اتحمّل بعد [[Import-Module]] |
| [[Get-Command -ParameterType System.Diagnostics.Process]] | بيلاقي الأوامر اللي عندها parameter بياخد النوع ده. هنا طلّع الأوامر اللي تقدر تبعتلها عملية من [[Get-Process]] في الـ pipe | لما يكون في إيدك object ومش عارف تعمل بيه إيه: «إيه الأوامر اللي بتقبل ده؟» |
| [[Get-Command Get-ChildItem -ArgumentList 'Cert:']] | بيوريك الأمر زي ما هيكون لو اديته المسار ده، ومعاه الـ parameters اللي بتظهر في الدرايف ده بس (dynamic parameters). [[CodeSigningCert]] بيظهر مع [[Cert:]] بس | لما parameter من الـ docs ميظهرش معاك في Tab: غالبًا بيظهر في provider معيّن بس |
| [[Get-Command -ExcludeModule Microsoft.PowerShell.Management]] | بيشيل أوامر موديول معيّن من النتيجة. الـ 0 هنا معناها إن كل أوامر [[*-Item]] على الجهاز ده جاية من الموديول ده. PowerShell 7 بس | لما اسم أمر يتكرر في أكتر من موديول وانت عايز تشوف التاني |
| [[Get-Command -UseFuzzyMatching]] | بيدوّر بالتقريب: [[Get-Chlditem]] (غلط في حرف) جاب [[Get-ChildItem]] الأول. PowerShell 7 بس | لما تكون فاكر الاسم غلط ومش عارف فين الحرف الغلط |

العدد [[215]] و [[1811]] هيختلف عندك، وهيختلف كمان على نفس الجهاز حسب اللي اتنفّذ قبله: نفس السطر في سكربت تاني فيه أوامر [[Get-Help]] قبله طلّع [[277 of 1783]]، لأن كل أمر بتشغّله بيحمّل الموديول بتاعه.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| أي أمر فيه كلمة | [[Get-Command *كلمة*]] |
| أوامر فعل معين | [[Get-Command -Verb Get]] |
| أوامر على حاجة معينة | [[Get-Command -Noun Service]] |
| البرنامج ده جاي منين | [[Get-Command node]] (درس «البرنامج ده فين») |

- [[*]] = أي حروف. ومتشغّلش [[Get-Command]] من غير أي كلمة: هيطبع آلاف السطور.
- لو مش عارف الأمر ده بيعمل إيه بعد ما لقيته، الخطوة اللي بعدها [[Get-Help]].`,
          lines: [
            R`النجوم [[*]] wildcard معناها «أي حروف هنا»، فـ [[*process*]] بيجيب أي أمر اسمه فيه كلمة process في أي حتة: [[Get-Process]] و [[Stop-Process]] و [[Start-Process]] و [[Debug-Process]]. البحث مش بيفرّق بين الكابيتال والسمول، ومفيد لما تبقى عارف الموضوع ومش فاكر اسم الأمر بالظبط.`,
            R`بدل ما تدوّر في الاسم كله، بتدوّر في كل حتة لوحدها: [[-Verb Get]] الفعل لازم يبقى Get بالظبط، و [[-Noun *Item*]] الاسم اللي بعد الشرطة فيه Item. فيطلع [[Get-Item]] و [[Get-ChildItem]] و [[Get-ItemProperty]]، ومش هيطلع [[Set-Item]] ولا [[Remove-Item]]. ده بيشتغل لأن أوامر PowerShell كلها متسمّية Verb-Noun.`,
          ],
          sol: R`[[Get-Command *service*]] على ويندوز هيطلع جدول [[CommandType  Name]] فيه الـ cmdlets: [[Get-Service]] و [[New-Service]] و [[Remove-Service]] و [[Restart-Service]] و [[Resume-Service]] و [[Set-Service]] و [[Start-Service]] و [[Stop-Service]] و [[Suspend-Service]] (ده في PowerShell 7.6؛ في 5.1 مفيش [[Remove-Service]] وبداله [[New-WebServiceProxy]])، ومعاهم functions زي [[Get-NetFirewallServiceFilter]]، وبرامج (Application) من الـ PATH اسمها فيه service زي [[services.msc]].

الأدق [[Get-Command -Noun Service]] لأنه بيجيب الأوامر اللي الاسم بتاعها Service بالظبط من غير البرامج الخارجية. لاحظ إن كل الأسامي بنفس نمط Verb-Noun، فلو عرفت [[Get-Service]] تقدر تخمّن [[Stop-Service]] من غير ما تدوّر. ولو [[*service*]] رجع حاجات غريبة من برامج متسطبة، دي مش cmdlets، بص على عمود CommandType.`
        },
        {
          cmd: "Get-Member",
          title: "اعرف الـ object ده جواه إيه",
          desc: R`أهم فكرة في PowerShell كله: الأوامر مش بترجع نص زي bash، بترجع objects. الـ object حاجة ليها خصائص (properties) زي [[Name]] و [[Length]] و [[LastWriteTime]]، وأفعال (methods) زي [[Kill()]] أو [[ToUpper()]]. [[Get-Member]] (اختصاره [[gm]]) بيوريك كل ده لأي object يوصله.

الخط الرأسي [[|]] اسمه pipe: بياخد ناتج الأمر اللي على الشمال ويدّيه للي على اليمين. فـ [[Get-Process | Get-Member]] معناها «هات العمليات الشغالة، واعرضلي جوّاها إيه». أول سطر في الناتج [[TypeName]] بيقولك نوع الـ object، وتحته جدول فيه Name و MemberType (Property أو Method).

في السطر التاني [[.\notes.txt]] يعني «ملف notes.txt في الفولدر اللي انا فيه» (النقطة هي الفولدر الحالي و [[\]] الفاصل)، و [[-MemberType Property]] بيعرض الخصائص بس من غير الـ methods. القاعدة: كل ما تحتاج تفلتر أو ترتب أو تطبع حاجة ومش عارف اسمها، اسأل Get-Member الأول بدل ما تخمّن.`,
          example: R`Get-Process | Get-Member
Get-Item .\notes.txt | Get-Member -MemberType Property`,
          try: R`اعرف الـ properties بتاعة أي ملف، وبعدين اطبع [[(Get-Item .\notes.txt).LastWriteTime]].`,
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** قارن [[Get-Item . | Get-Member]] بـ [[Get-Item .\notes.txt | Get-Member]]: بص على أول سطر بس.`, done: R`الفولدر الـ TypeName بتاعه [[System.IO.DirectoryInfo]] والملف [[System.IO.FileInfo]]، والملف عنده [[Length]] والفولدر لأ.`, sol: R`~~~powershell
Get-Item . | Get-Member
Get-Item .\notes.txt | Get-Member
(Get-Item . | Get-Member -Name Length) -ne $null
(Get-Item .\notes.txt | Get-Member -Name Length) -ne $null
~~~

~~~text الناتج (أول سطر من كل واحد، والسطرين الأخيرين)
   TypeName: System.IO.DirectoryInfo
   TypeName: System.IO.FileInfo
False
True
~~~

**ليه:** [[Get-Item]] بيرجّع object نوعه حسب الحاجة: فولدر [[DirectoryInfo]] وملف [[FileInfo]]. و [[Length]] (الحجم بالبايت) موجودة في [[FileInfo]] بس، لأن الفولدر ملوش حجم واحد (حجمه مجموع اللي جواه، وده بيتحسب بـ [[Measure-Object]] في وحدة الـ pipeline). عشان كده [[Where-Object Length -gt 1KB]] على فولدرات مش بيرجّع حاجة. نفس الناتج في 7 و 5.1.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** [[Get-Date | Get-Member -MemberType Property]] ولاقي الخاصية اللي بتقول النهارده يوم إيه في الأسبوع، واطبعها لوحدها.`, done: R`[[(Get-Date).DayOfWeek]] بيطبع اسم اليوم بالإنجليزي وهو نفس اليوم اللي في الساعة عندك، و [[(Get-Date).Year]] بيطبع السنة كرقم.`, sol: R`~~~powershell
Get-Date | Get-Member -MemberType Property
(Get-Date).DayOfWeek
(Get-Date).Year
~~~

~~~text الناتج (7.7، أسامي الـ properties في سطر واحد، والتشغيل يوم ٢٣ ديسمبر ٢٠٢٦)
Date, Day, DayOfWeek, DayOfYear, Hour, Kind, Microsecond, Millisecond, Minute, Month, Nanosecond, Second, Ticks, TimeOfDay, Year
Wednesday
2026
~~~

**ليه:** [[-MemberType Property]] بيخبّي الـ methods ويسيب البيانات بس، فاللستة قصيرة. [[DayOfWeek]] بترجع اسم اليوم بالإنجليزي، و [[Year]] رقم (تقدر تحسب بيه: [[(Get-Date).Year - 2000]]). في 5.1 مفيش [[Microsecond]] و [[Nanosecond]] (اتضافوا في .NET 7).` },
            { lvl: 'تحدي', t: R`**اشرحها:** قارن [[@(1, 'a') | Get-Member]] بـ [[Get-Member -InputObject @(1, 'a')]]، واشرح ليه الناتج مختلف.`, done: R`الأول بيطبع نوعين ([[System.Int32]] و [[System.String]]) لأن الـ pipe بيفكّ الـ array ويبعت كل عنصر لوحده. والتاني بيطبع نوع واحد بس هو الـ array نفسها (اسمه [[System.Object]] وبعده قوسين مربعين).`, sol: R`~~~powershell
@(1, 'a') | Get-Member
Get-Member -InputObject @(1, 'a')
~~~

~~~text الناتج (سطور TypeName بس، 7.7 و 5.1)
   TypeName: System.Int32
   TypeName: System.String
   TypeName: System.Object[]
~~~

**ليه:** الـ pipe بيفكّ أي array ويبعت العناصر واحد واحد، فـ [[Get-Member]] شاف رقم ونص وطلّع جدول لكل نوع. لكن [[-InputObject]] بياخد الـ array كحاجة واحدة، فطلّع نوعها هي: [[System.Object[]]] (array من أي حاجة)، وفيها [[Count]] و [[Length]] و methods زي [[Contains]].

الدرس: لو عايز تعرف الـ array نفسها فيها إيه من properties، استخدم [[-InputObject]] أو [[,$arr | Get-Member]] (الـ comma بتلف الـ array جوه array تانية فالـ pipe يفكّ الغلاف بس).` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** قبل ما تشغّل، اكتب الـ TypeName اللي هيطلع لـ [[42 | Get-Member]] و [['42' | Get-Member]] و [[42.0 | Get-Member]] و [[@() | Get-Member]]. وبعدين شغّلهم.`, done: R`التلاتة الأولانيين [[System.Int32]] و [[System.String]] و [[System.Double]]، والرابع مبيطلّعش نوع: بيطلع error [[You must specify an object for the Get-Member cmdlet.]] لأن الـ array الفاضية مبتبعتش ولا عنصر في الـ pipe (نفس الناتج في 7 و 5.1).`, sol: R`~~~powershell
42 | Get-Member
'42' | Get-Member
42.0 | Get-Member
@() | Get-Member
~~~

~~~text الناتج (TypeName بس، 7.7 و 5.1)
System.Int32
System.String
System.Double
Get-Member: You must specify an object for the Get-Member cmdlet.
~~~

**ليه:** [[42]] رقم صحيح (Int32)، و [['42']] بين علامات تنصيص يبقى نص حتى لو شكله رقم، و [[42.0]] فيه علامة عشرية فـ Double. والـ array الفاضية مبتبعتش ولا عنصر في الـ pipe، فـ [[Get-Member]] ملقاش حاجة يوصفها وطلّع error. ده نفس السبب اللي بيخلّي pipeline بعد [[Get-ChildItem]] على فولدر فاضي ميعملش حاجة: مفيش objects تعدّي.` },
            { lvl: 'تطبيق', t: R`**مسألة:** عايز اسم الملف من غير الامتداد، والامتداد لوحده. لاقي الاتنين من [[Get-Item .\notes.txt | Get-Member -MemberType Property]] من غير ما تقطّع النص بإيدك.`, done: R`[[(Get-Item .\notes.txt).BaseName]] بيطبع [[notes]] و [[.Extension]] بيطبع [[.txt]] (بالنقطة)، وده في 7 و 5.1.`, sol: R`~~~powershell
Get-Item .\notes.txt | Get-Member -MemberType Property
(Get-Item .\notes.txt).BaseName
(Get-Item .\notes.txt).Extension
~~~

~~~text الناتج (السطرين الأخيرين، 7.7 و 5.1)
notes
.txt
~~~

**ليه:** [[FileInfo]] فيه الاسم مقسوم جاهز: [[Name]] الاسم كامل، و [[BaseName]] من غير الامتداد، و [[Extension]] الامتداد بالنقطة. ده أحسن من [[-split '\.']] لأن ملف زي [[report.v2.txt]] فيه نقطتين: [[BaseName]] بيرجّع [[report.v2]] صح، والتقطيع بإيدك هيقطع غلط. [[BaseName]] نفسها مش property حقيقية في .NET: PowerShell بيضيفها ([[ScriptProperty]] في ناتج [[Get-Member]]).` },
          ],
          deep: {
            why: "في PowerShell كل حاجة object، وأي object ليه properties وmethods. [[Get-Member]] بيقولك إيه المتاح.",
            how: R`[[Get-Process | Get-Member]] يوريك كل property وmethod لـ Process objects. الـ Properties هي المعلومات (Name، وId، وCPU). الـ Methods هي الأفعال (Kill()، وWaitForExit()).

ودي من أهم أوامر PowerShell: لو مش عارف ايه اللي تعمله بـ object، عمل [[| Get-Member]] وشوف. مثلًا [[Get-Date | Get-Member]] بيوريك كل حاجة تقدر تعملها بالتاريخ.`,
            when: "لما بتتعلم أمر جديد. أو لما مش عارف إزاي توصل لمعلومة معينة من object.",
            mistakes: R`تفضل تخمّن أسامي الخصائص ([[Size]] بدل [[Length]]، أو [[Date]] بدل [[LastWriteTime]])، و PowerShell مش بيطلع error على اسم غلط، بيرجع فاضي. وتنسى إن ناتج نفس الأمر ممكن يبقى أكتر من نوع: [[Get-ChildItem | Get-Member]] بيطلع جدولين، واحد لـ DirectoryInfo وواحد لـ FileInfo.`
          },
          teach: R`## الفكرة: كل ناتج في PowerShell «حاجة» ليها خانات

في bash الأمر بيطلّع **نص**، وانت بتقصّه. في PowerShell الأمر بيطلّع **objects**: كل object زي كارت فيه خانات بأسامي. [[Get-Member]] بيقلب الكارت ويوريك الخانات دي إيه.

| المصطلح | معناه | مثال |
|---|---|---|
| object | حاجة واحدة: عملية، ملف، تاريخ | ملف [[notes.txt]] |
| property | معلومة جوّاه، بتقراها | [[Length]] الحجم |
| method | فعل تقدر تعمله بيه، بيتكتب بأقواس | [[Kill()]] يقفل العملية |
| type | نوع الـ object، وبيحدد عنده خانات إيه | [[System.IO.FileInfo]] |

---

## ١. [[Get-Process | Get-Member]]

### الحتة الأولى: [[Get-Process]]

بيرجّع object لكل برنامج شغال.

### الحتة التانية: [[|]]

الـ pipe: ياخد اللي طلع من الشمال ويسلّمه لليمين. هنا بيسلّم الـ objects، مش نص مطبوع.

### الحتة التالتة: [[Get-Member]]

بيبص على الـ objects اللي وصلتله ويطبع **نوعهم** والخانات اللي فيهم. ولو كلهم من نفس النوع بيطبع الجدول مرة واحدة بس (مش مرة لكل عملية).

~~~powershell
Get-Process | Get-Member
~~~

~~~text أول الناتج (PowerShell 7.6)
   TypeName: System.Diagnostics.Process

Name               MemberType    Definition
----               ----------    ----------
Handles            AliasProperty Handles = Handlecount
Name               AliasProperty Name = ProcessName
NPM                AliasProperty NPM = NonpagedSystemMemorySize64
PM                 AliasProperty PM = PagedMemorySize64
SI                 AliasProperty SI = SessionId
VM                 AliasProperty VM = VirtualMemorySize64
WS                 AliasProperty WS = WorkingSet64
Parent             CodeProperty  System.Object Parent{get=GetParentProcess;}
Disposed           Event         System.EventHandler Disposed(System.Object, System.EventArgs)
...
~~~

القايمة كلها ٩٤ سطر في 7.6 و ٩٢ في 5.1 (عدّيتهم بـ [[(Get-Process | Get-Member).Count]]).

### نقرا الناتج

- [[TypeName: System.Diagnostics.Process]]: نوع الـ object. الاسم بالكامل مكتوب بنقط، وآخر كلمة هي النوع: Process.
- [[Name]]: اسم الخانة.
- [[MemberType]]: نوعها:

| MemberType | يعني |
|---|---|
| [[Property]] | معلومة متخزّنة جوه الـ object، بتقراها بالنقطة زي [[.Name]] |
| [[AliasProperty]] | اسم قصير لـ property تانية. [[WS = WorkingSet64]] يعني [[WS]] هي نفسها [[WorkingSet64]] |
| [[Method]] | فعل، بيتنادى بأقواس |
| [[Event]] | حدث بيحصل (زي [[Exited]] لما العملية تقفل). مش هتحتاجه دلوقتي |

- [[Definition]]: نوع القيمة. لو فيها [[{get;}]] يبقى تقراها بس، ولو [[{get;set;}]] تقدر تغيّرها كمان.

---

## ٢. [[Get-Item .\notes.txt | Get-Member -MemberType Property]]

| الحتة | معناها |
|---|---|
| [[Get-Item]] | هات object الملف ده (من غير محتواه) |
| [[.\notes.txt]] | [[.]] الفولدر اللي انت فيه، و [[\]] فاصل، و [[notes.txt]] اسم الملف |
| [[-MemberType Property]] | اعرض الخصائص بس، من غير methods و events |

~~~text الناتج (PowerShell 7.6)
   TypeName: System.IO.FileInfo

Name              MemberType Definition
----              ---------- ----------
Attributes        Property   System.IO.FileAttributes Attributes {get;set;}
CreationTime      Property   datetime CreationTime {get;set;}
CreationTimeUtc   Property   datetime CreationTimeUtc {get;set;}
Directory         Property   System.IO.DirectoryInfo Directory {get;}
DirectoryName     Property   string DirectoryName {get;}
Exists            Property   bool Exists {get;}
Extension         Property   string Extension {get;}
FullName          Property   string FullName {get;}
IsReadOnly        Property   bool IsReadOnly {get;set;}
LastAccessTime    Property   datetime LastAccessTime {get;set;}
LastAccessTimeUtc Property   datetime LastAccessTimeUtc {get;set;}
LastWriteTime     Property   datetime LastWriteTime {get;set;}
LastWriteTimeUtc  Property   datetime LastWriteTimeUtc {get;set;}
Length            Property   long Length {get;}
LinkTarget        Property   string LinkTarget {get;}
Name              Property   string Name {get;}
UnixFileMode      Property   System.IO.UnixFileMode UnixFileMode {get;set;}
~~~

النوع هنا [[FileInfo]] (ملف). أنواع القيم اللي في [[Definition]]:

| النوع | يعني |
|---|---|
| [[string]] | نص، زي اسم الملف أو امتداده |
| [[long]] | رقم صحيح كبير (الحجم بالبايت) |
| [[bool]] | إجابة نعم أو لا: [[True]] أو [[False]]، زي [[Exists]] |
| [[datetime]] | تاريخ ووقت مع بعض، وتقدر تقرا منه [[.Year]] أو [[.Hour]] |

و [[Utc]] في آخر اسم معناها نفس الوقت بس بتوقيت جرينتش، مش توقيتك المحلي.

---

## ٣. استخدم اللي عرفته

دلوقتي عرفنا إن فيه خانة اسمها [[LastWriteTime]]، فنقراها:

~~~powershell
(Get-Item .\notes.txt).LastWriteTime
~~~

~~~text الناتج
Tuesday, October 6, 2026 9:36:39 AM
~~~

الأقواس [[( )]] معناها «نفّذ الأمر الأول»، والنقطة بعدها «هات الخانة دي من الناتج».

---

## ٤. parameters بتفلتر الناتج

~~~powershell
Get-Item . | Get-Member -Name Name, Parent | Format-Table Name, MemberType -AutoSize
(Get-Member -InputObject @(1,2,3) | Select-Object -First 1).TypeName
(@(1,2,3) | Get-Member | Select-Object -First 1).TypeName
('x' | Get-Member -Name pstypenames, psobject -Force).Name
@('x' | Get-Member -Name psobject).Count
$p = Get-Process -Id $PID
(($p | Get-Member -View Extended -MemberType ScriptProperty, AliasProperty).Name | Select-Object -First 4) -join ', '
"{0} {1} {2}" -f @($p | Get-Member -View Base).Count, @($p | Get-Member -View Extended).Count, @($p | Get-Member).Count
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7

Name   MemberType
----   ----------
Name     Property
Parent   Property

System.Object[]
System.Int32
pstypenames
psobject
0
Handles, Name, NPM, PM
85 19 104
~~~

في Windows PowerShell 5.1 كل السطور زي ما هي ما عدا الأخير: [[75 17 92]]، لأن عملية 5.1 عندها خصائص أقل.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-Member -Name Name, Parent]] | بيعرض الأعضاء اللي بالأسماء دي بس بدل اللستة الطويلة كلها، وبيقبل wildcard زي [[-Name *Time*]] | لما تكون عايز تتأكد إن خاصية معيّنة موجودة أو تعرف نوعها بسرعة |
| [[Get-Member -InputObject @(1,2,3)]] | بيوصف الـ object نفسه زي ما هو: هنا الـ array كلها ([[System.Object[]]]). لكن لما تبعت نفس الـ array في الـ pipe، الـ pipe بيفكّها عنصر عنصر فـ [[Get-Member]] بيوصف العنصر ([[System.Int32]]) | لما تكون عايز methods الـ array نفسها ([[Count]] و [[Contains]]) مش methods العناصر اللي جواها |
| [[Get-Member -Force]] | بيظهر أعضاء مخفية بيضيفها PowerShell لكل object، زي [[psobject]] و [[pstypenames]]. من غيره [[-Name psobject]] رجّع 0 | نادر: لما تشوف كود فيه [[.psobject.Properties]] وعايز تعرف جاية منين |
| [[Get-Member -View Extended]] | بيفصل الأعضاء حسب مصدرها: [[Base]] اللي في الـ .NET class نفسه، و [[Extended]] اللي PowerShell زوّدها (زي [[Name]] و [[Handles]] على العملية، ودي اختصارات لخصائص .NET أطول)، و [[Adapted]] اللي جاية من مصادر زي WMI و XML | لما خاصية تشتغل في PowerShell ومتلاقيهاش في docs الـ .NET: غالبًا هي Extended |

الأرقام في آخر سطر بتقول إن عملية PowerShell 7 فيها 85 عضو من .NET و 19 زوّدهم PowerShell، والمجموع 104 هو اللي بيطلع من [[Get-Member]] العادي.

---

## الخلاصة

1. مش عارف اسم الخاصية؟ [[أمر | Get-Member]].
2. اقرا [[TypeName]] عشان تعرف النوع، وبعدين الأسامي تحته.
3. استخدمها بـ [[(أمر).الاسم]].

واسم خاصية غلط ([[.Size]] بدل [[.Length]]) مش بيطلع error، بيرجع فاضي. عشان كده [[Get-Member]] الأول.`,
          lines: ["إيه الـ properties والـ methods اللي في object العملية.", "الـ properties بس لـ object ملف."],
          sol: R`[[Get-Item .\notes.txt | Get-Member -MemberType Property]] بيطلع [[TypeName: System.IO.FileInfo]] وتحته properties زي [[Attributes]] و [[CreationTime]] و [[DirectoryName]] و [[Extension]] و [[FullName]] و [[IsReadOnly]] و [[LastWriteTime]] و [[Length]] و [[Name]]. و [[(Get-Item .\notes.txt).LastWriteTime]] بيطبع تاريخ ووقت زي [[Wednesday, September 30, 2026 5:11:17 AM]] (الشكل بيختلف حسب لغة ويندوز).

الـ TypeName هو المفتاح: FileInfo للملف و DirectoryInfo للفولدر، فالفولدر مفيهوش [[Length]] مثلًا. ولو ظهرلك [[Cannot find path]]، الملف مش موجود في الفولدر اللي انت واقف فيه: اعمله الأول بـ [[New-Item notes.txt]]. ولو كتبت [[Get-Item .\notes.txt.LastWriteTime]] من غير أقواس هيدوّر على ملف بالاسم ده كله، الأقواس هي اللي بتقول «نفّذ الأول وبعدين هات الـ property».`
        },
        {
          cmd: "رموز PowerShell",
          title: "كل رمز في PowerShell معناه إيه",
          desc: R`أغلب اللي بيخوّف في أكواد PowerShell رموز. دي كلها في مكان واحد (والرموز العامة اللي مشتركة مع bash و CMD في تاب «الرموز»):

[[$]] قبل أي اسم يبقى متغير ([[$name]]). [[|]] الـ pipe: ناتج الشمال يروح لليمين كـ objects. [[$_]] (أو [[$PSItem]]) جوه أي [[{ }]] في pipeline معناه «العنصر الحالي». [[{ }]] اسمها script block: كود بيتنفذ بعدين أو لكل عنصر. [[( )]] نفّذ الجوّاني الأول وخد ناتجه، زي [[(Get-Date).Year]]، وكمان حوالين الشرط في [[if]].

[[@( )]] array، و [[@{ }]] hashtable (مفاتيح وقيم). [[[ ]]] ليها معنيين: رقم عنصر [[$list[0]]]، أو اسم نوع [[[int]"41"]] (حوّل لرقم). و [[::]] بعد نوع بتنادي حاجة جاهزة جواه زي [[[math]::Round()]]. و [[..]] بين رقمين range ([[1..5]]).

[[?]] اختصار Where-Object و [[%]] اختصار ForEach-Object، فـ [[? Length -gt 1KB | % Name]] معناها «الملفات اللي أكبر من كيلو، واطبع أساميها». [[;]] بتفصل أمرين على نفس السطر. [[#]] تعليق لآخر السطر، و [[<# ... #>]] تعليق على كذا سطر. و [[.\]] الفولدر الحالي، ولازمة قبل اسم سكربت عشان يشتغل. و [[&]] شغّل اللي بعدي (درس & في المستوى التاني).

وأهمهم الـ backtick (الحرف اللي تحت Esc): ده الـ escape بتاع PowerShell مش [[\]]، وفي آخر السطر معناه «الأمر مكمّل تحت»، ولازم يبقى آخر حرف بالظبط من غير مسافة بعده. والمقارنة بكلمات زي [[-gt]] و [[-eq]] مش [[>]] و [[==]]، لأن [[>]] و [[>>]] للكتابة في ملف زي bash.`,
          example: R`$name = "Ali"
Get-ChildItem | Where-Object { $_.Length -gt 1KB }
Get-ChildItem | ? Length -gt 1KB | % Name
$list = @("web", "api")
$user = @{ name = "Ali"; role = "dev" }
[int]"41" + 1
(Get-Date).Year
"a"; "b"
Get-ChildItem -Path . $__bt
    -Filter *.json`,
          try: R`اكتب [[Get-ChildItem | ? Length -gt 1KB | % Name]] وبعدين نفس الأمر بالأسامي الكاملة من غير أي اختصار. وجرّب [["5" + 1]] و [[[int]"5" + 1]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب [["5" + 1]] وبعدين [[1 + "5"]].`, done: R`الأول [[51]] (نص، لأن الشمال نص) والتاني [[6]] (رقم، لأن الشمال رقم). اللي على الشمال هو اللي بيحدد نوع العملية.`, sol: R`~~~powershell
"5" + 1
1 + "5"
~~~

~~~text الناتج (7.7 و 5.1)
51
6
~~~

**ليه:** PowerShell بيبص على اللي على **الشمال** ويحوّل اليمين لنوعه. الشمال نص، فـ [[1]] اتحوّل لنص واتلزقوا: [[51]]. الشمال رقم، فـ [["5"]] اتحوّل لرقم واتجمعوا: [[6]]. الغلطة الشائعة: تقرا رقم من ملف أو من [[Read-Host]] (نص دايمًا) وتجمع عليه، فيطلع لزق بدل جمع. الحل [[[int]$x + 1]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل hashtable [[$srv = @{ name = 'web'; port = 8080 }]]، واطبع منه جملة بـ double quotes: [["$($srv.name) on $($srv.port)"]]، وبعدين نفس الجملة بـ single quotes.`, done: R`الـ double بيطبع [[web on 8080]]، والـ single بيطبع الكلام زي ما هو بالـ [[$]] والأقواس. وفهمت إن [[$( )]] لازمة عشان [[$srv.name]] لوحدها جوه النص بتطبع [[System.Collections.Hashtable.name]]: بيحط الـ hashtable كنص وبعده [[.name]] كلام عادي.`, sol: R`~~~powershell
$srv = @{ name = 'web'; port = 8080 }
"$($srv.name) on $($srv.port)"
'$($srv.name) on $($srv.port)'
"$srv.name"
~~~

~~~text الناتج (7.7 و 5.1)
web on 8080
$($srv.name) on $($srv.port)
System.Collections.Hashtable.name
~~~

**ليه:** جوه الـ double quotes PowerShell بيبدّل المتغيرات، و [[$( )]] بيشغّل اللي جواه ويحط الناتج. الـ single quotes مبتبدّلش أي حاجة. والسطر الأخير بيوضح ليه [[$( )]] لازمة: PowerShell بدّل [[$srv]] لوحده (اسم النوع [[System.Collections.Hashtable]]) وساب [[.name]] كلام عادي، لأن جوه النص بيقرا اسم المتغير بس من غير أي [[.]] بعده.` },
            { lvl: 'تحدي', t: R`**refactor:** خد [[Get-ChildItem | ? Length -gt 1KB | % Name]] واكتبه بالأسامي الكاملة على ٣ سطور من غير backtick: كل سطر بيخلص بـ [[|]].`, done: R`الـ ٣ سطور بيشتغلوا كأمر واحد (PowerShell بيستنى السطر الجاي لما السطر بيخلص بـ pipe) وبيطلّعوا نفس الأسامي اللي طلعت من السطر المختصر، في 7 و 5.1.`, sol: R`~~~powershell
Get-ChildItem | ? Length -gt 1KB | % Name
# نفس الأمر بالأسامي الكاملة:
Get-ChildItem |
    Where-Object Length -gt 1KB |
    ForEach-Object Name
~~~

~~~text الناتج (فولدر فيه big.txt حجمه ٢٠٠٠ بايت و s.txt صغير، 7.7 و 5.1)
big.txt
big.txt
~~~

**ليه:** [[?]] هو [[Where-Object]] و [[%]] هو [[ForEach-Object]]. والسطر اللي بيخلص بـ [[|]] ناقص، فـ PowerShell بيكمّل في السطر اللي بعده من غير backtick. ده أحسن من الـ backtick لأن مسافة واحدة بعد الـ backtick بتبوّظ السطر ومش بتبان. [[1KB]] رقم جاهز = 1024. وفي 7 بس تقدر تحط الـ [[|]] في **أول** السطر الجاي بدل آخر السطر.` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[Get-Alias %]] بيقولك [[%]] ده إيه. جرّب [[Get-Alias ?]]، وفسّر ليه رجع أكتر من سطر، ولاقي طريقة تجيب الـ aliases بتاعة [[Where-Object]] بس.`, done: R`[[Get-Alias ?]] رجّع كل alias اسمه حرف واحد ([[?]] و [[%]] و [[h]] و [[r]]) لأن [[?]] wildcard معناها «أي حرف». و [[Get-Alias -Definition Where-Object]] رجّع [[?]] و [[where]] بس.`, sol: R`~~~powershell
Get-Alias ?
Get-Alias -Definition Where-Object
~~~

~~~text الناتج (7.7)
CommandType Name                Version Source
----------- ----                ------- ------
Alias       ? -> Where-Object
Alias       % -> ForEach-Object
Alias       h -> Get-History
Alias       r -> Invoke-History

CommandType Name                  Version Source
----------- ----                  ------- ------
Alias       ? -> Where-Object
Alias       where -> Where-Object
~~~

**ليه:** [[Get-Alias]] بياخد wildcard، و [[?]] في الـ wildcard معناها «أي حرف واحد»، فرجّع كل alias اسمه حرف واحد بس. [[-Definition]] بيدوّر بالعكس (الأمر الحقيقي)، فطلّع [[?]] و [[where]] بس. الـ [[h]] ده فخ حقيقي: لو كتبت دالة اسمها [[h]] في سكربت، الـ alias بيكسبها لأن الـ alias أولويته أعلى من الدالة (about_Command_Precedence)، وده حصل وأنا بكتب سكربت التجربة نفسه.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[$name = 'web'; "Folder: $name_backup"]] بيطبع [[Folder: ]] وبس. ليه؟ وصلّحه من غير ما تغيّر اسم المتغير.`, done: R`فهمت إن PowerShell قرا [[$name_backup]] كاسم متغير واحد (الـ [[_]] جزء من الاسم) ومفيش متغير بالاسم ده. والتصليح [["Folder: $($name)_backup"]] بيطبع [[Folder: web_backup]] في 7 و 5.1.`, sol: R`~~~powershell
$name = 'web'
"Folder: $name_backup"
"Folder: $($name)_backup"
"Folder: $__{name}_backup"
~~~

~~~text الناتج (7.7 و 5.1)
Folder:
Folder: web_backup
Folder: web_backup
~~~

**ليه:** الـ [[_]] حرف مسموح في أسامي المتغيرات، فـ PowerShell قرا [[$name_backup]] كمتغير واحد، ومفيش متغير بالاسم ده، فطلع فاضي من غير ولا error. [[$($name)]] بيقفل اسم المتغير بالأقواس. والشكل التالت [[$__{name}]] بيعمل نفس الحاجة وأقصر. الغلطة دي أخطر من error لأنها ساكتة: [[Set-StrictMode -Version Latest]] (وحدة السكربتات) بيحوّلها لـ error واضح.` },
          ],
          flag: "script",
          deep: {
            why: R`هتنسخ أكواد من Stack Overflow ومن الـ docs فيها [[% {$_}]] و [[@{}]] و [[[math]::]] و backtick في آخر السطر. لو مش عارف كل رمز معناه إيه، الكود هيبان سحر، وأي تعديل صغير هيبوّظه.`,
            how: R`الفرق بين الأقواس هو أكتر حاجة بتلخبط:
[[( )]] قوسين عاديين: «نفّذ ده الأول». [[(Get-Item x).Length]] من غير الأقواس هيدوّر على ملف اسمه x.Length.
[[$( )]] نفس الفكرة بس جوه نص بين double quotes: [["Total: $($list.Count)"]] (درس النصوص).
[[@( )]] «خلّي الناتج array دايمًا» حتى لو عنصر واحد أو مفيش.
[[{ }]] كود مش بيتنفذ دلوقتي، بيتنفذ لما الأمر اللي واخده يقرر (لكل عنصر في Where-Object، أو جوه if لو الشرط صح).
[[@{ }]] hashtable: [[@{ key = value; key2 = value2 }]].
[[[ ]]] على متغير: index. لوحدها قبل حاجة: نوع ([[[string]]] و [[[int]]] و [[[datetime]]] و [[[xml]]]).

[[$_]] موجودة بس جوه [[{ }]] في الـ pipeline (ForEach-Object و Where-Object و Sort-Object { } و Rename-Item -NewName { }) وفي catch و switch. بره ده فاضية.

الـ backtick: في آخر سطر بيكمّل الأمر، وجوه نص بين double quotes بيعمل حروف خاصة: [[$__btn]] سطر جديد و [[$__btt]] tab و [[$__bt"]] علامة تنصيص. ومش محتاجه بعد [[|]] في آخر السطر، الـ pipe بيكمّل لوحده.

[[%]] و [[?]] كمان ليهم معنى تاني: [[%]] باقي القسمة ([[10 % 3]] بيطلع 1) لما يبقى بين رقمين، و [[?]] wildcard لحرف واحد جوه مسار ([[file?.txt]]). PowerShell بيعرف من المكان.

وفيه رموز مقارنة ملهاش رمز خالص: كلها كلمات بشرطة ([[-eq]] [[-like]] [[-match]] [[-and]] [[-not]])، ودرس «عوامل المقارنة» في المستوى التالت بيشرحهم.`,
            when: "كل ما تقرا كود حد تاني أو مثال من النت. والاختصارات زي [[%]] و [[?]] كويسة في الترمنال، لكن في السكربتات اكتب الأسامي الكاملة عشان اللي بعدك يفهم.",
            mistakes: R`مسافة بعد الـ backtick في آخر السطر فالأمر يتقطع والسطر اللي تحته يتنفذ لوحده. أو [[\n]] جوه نص زي bash بدل backtick n. أو [[$_]] بره الـ [[{ }]]. أو [[@{}]] مكان [[@()]]. أو [[if ($a > 5)]] اللي بتعمل ملف اسمه 5 (درس if / switch).`
          },
          teach: R`## الفكرة

كل سطر في المثال بيعرض رمز أو اتنين. هنمشي عليهم سطر سطر، ومع كل سطر الناتج الحقيقي (PowerShell 7.6، ونفس الناتج في 5.1). الفولدر اللي اتجرب فيه فيه ملفات صغيرة، و [[app.log]] (1139 بايت) و [[big.bin]] (2000000 بايت).

---

## ١. [[$name = "Ali"]]: الدولار والـ =

~~~powershell
$name = "Ali"
$name
~~~

~~~text الناتج
Ali
~~~

- [[$]] قبل الاسم: «ده متغير». المتغير صندوق ليه اسم بتحط فيه قيمة.
- [[=]] هنا «حط في»، مش «يساوي». المقارنة كلمة تانية ([[-eq]]).
- [["Ali"]] نص بين علامات تنصيص.
- السطر الأول مش بيطبع حاجة. لما تكتب [[$name]] لوحده PowerShell بيطبع قيمته.

---

## ٢. [[Get-ChildItem | Where-Object { $_.Length -gt 1KB }]]: الـ pipe والأقواس المعقوفة و [[$_]]

نفكه بترتيب التنفيذ:

### [[Get-ChildItem]]

بيرجّع object لكل ملف وفولدر في المكان اللي انت فيه.

### [[|]]

بيبعتهم واحد واحد للي بعده.

### [[Where-Object { ... }]]

بيعدّي العنصر لو الشرط اللي جوه [[{ }]] طلع True. الـ [[{ }]] اسمها **script block**: كود مش بيتنفذ دلوقتي، بيتنفذ مرة لكل عنصر.

### [[$_]]

جوه الـ script block، [[$_]] هو العنصر اللي عليه الدور دلوقتي. و [[$_.Length]] حجمه.

### [[-gt 1KB]]

[[-gt]] من greater than: «أكبر من». و [[1KB]] رقم جاهز في PowerShell قيمته 1024.

~~~text الناتج (المسار اتختصر)
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:36 AM           1139 app.log
-a---           10/6/2026  9:36 AM        2000000 big.bin
~~~

---

## ٣. [[Get-ChildItem | ? Length -gt 1KB | % Name]]: نفس الكلام مختصر

| الرمز | هو |
|---|---|
| [[?]] | اختصار [[Where-Object]]: سيب العناصر اللي الشرط عليها صح بس |
| [[Length -gt 1KB]] | الشكل المختصر للشرط: اسم الخاصية على طول من غير [[{ }]] ولا [[$_]] |
| [[%]] | اختصار [[ForEach-Object]]: اعمل حاجة لكل عنصر |
| [[% Name]] | هات خاصية [[Name]] من كل عنصر |

~~~text الناتج
app.log
big.bin
~~~

نفس الملفين، بس المرة دي أسامي بس (نص) بدل جدول.

---

## ٤. [[$list = @("web", "api")]]: الـ array

[[@( )]] بيعمل **array**: لستة عناصر بالترتيب، مفصولين بفاصلة.

~~~powershell
$list = @("web", "api")
$list[0]
$list.Count
~~~

~~~text الناتج
web
2
~~~

[[[0]]] بعد المتغير رقم العنصر، والعدّ بيبدأ من صفر. و [[.Count]] عدد العناصر.

---

## ٥. [[$user = @{ name = "Ali"; role = "dev" }]]: الـ hashtable

[[@{ }]] بيعمل **hashtable**: أزواج «مفتاح = قيمة»، و [[;]] بتفصل بينهم.

~~~powershell
$user
$user.role
~~~

~~~text الناتج
Name                           Value
----                           -----
name                           Ali
role                           dev

dev
~~~

الفرق في سطر: [[@( )]] لستة بأرقام، [[@{ }]] قاموس بأسامي.

---

## ٦. [[[int]"41" + 1]]: القوسين المربعين كنوع

[[[int]]] قبل قيمة معناها «حوّلها للنوع ده». [[int]] اختصار integer: رقم صحيح.

~~~text الناتج
42
~~~

ومن غير التحويل؟ جربت [["41" + 1]] فطلع [[411]]: الشمال نص، فالـ [[+]] لزق بدل ما يجمع.

---

## ٧. [[(Get-Date).Year]]: القوسين العاديين

[[( )]] «نفّذ اللي جوّا الأول». [[Get-Date]] بيرجّع object للتاريخ والوقت دلوقتي، و [[.Year]] خانة السنة منه.

~~~text الناتج
2026
~~~

---

## ٨. [["a"; "b"]]: الفاصلة المنقوطة

[[;]] بتفصل أمرين على نفس السطر، كأنك كتبتهم في سطرين.

~~~text الناتج
a
b
~~~

---

## ٩. الـ backtick في آخر السطر

~~~powershell
Get-ChildItem -Path . $__bt
    -Filter *.json
~~~

الـ backtick (الحرف اللي تحت Esc) في **آخر** السطر معناه «الأمر لسه مخلصش، كمّل من السطر اللي تحت». فالسطرين أمر واحد: [[Get-ChildItem -Path . -Filter *.json]]. [[-Path .]] يعني الفولدر الحالي، و [[-Filter *.json]] الملفات اللي بتخلص بـ .json بس.

~~~text الناتج (شغّلته كسكربت .ps1)
    Directory: C:\...\lab

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a---           10/6/2026  9:36 AM            151 package.json
~~~

> لو فيه **مسافة** بعد الـ backtick، الـ backtick بيعمل escape للمسافة بدل السطر الجديد، فالأمر بيتقطع والسطر التاني يتنفذ لوحده.

---

## الخلاصة: الرموز في جدول واحد

| الرمز | معناه |
|---|---|
| [[$name]] | متغير: اسم شايل قيمة عشان تستخدمها بعدين |
| [[=]] | حط القيمة اللي على اليمين في المتغير اللي على الشمال |
| [[|]] | ابعت الناتج للي بعدي |
| [[{ }]] | كود يتنفذ بعدين أو لكل عنصر |
| [[$_]] | العنصر الحالي جوه [[{ }]] |
| [[?]] / [[%]] | Where-Object / ForEach-Object |
| [[@( )]] | array: لستة عناصر بالترتيب، وأول عنصر رقمه 0 |
| [[@{ }]] | hashtable: مفاتيح وقيم، وبتقرا القيمة بالاسم |
| [[[int]]] | حوّل للنوع ده |
| [[$list[0]]] | هات العنصر اللي رقمه 0، يعني أول واحد |
| [[( )]] | نفّذ اللي جوه الأول، وبعدين استخدم الناتج |
| [[;]] | أمرين في سطر |
| backtick | كمّل في السطر اللي تحت |
| [[1KB]] [[1MB]] [[1GB]] | أرقام جاهزة: 1024 و 1048576 و 1073741824 |`,
          lines: [
            R`أي اسم بيبدأ بـ [[$]] هو متغير، و [[=]] بتحط القيمة اللي على اليمين جواه. هنا [[$name]] شايل النص Ali، وبعد كده تكتب [[$name]] في أي حتة بدل النص. لو كتبت [[name]] من غير [[$]]، PowerShell هيفتكره اسم أمر ويطلع error «is not recognized».`,
            R`[[Get-ChildItem]] بيطلّع object لكل ملف وفولدر، و [[|]] بيبعتهم واحد واحد لـ [[Where-Object]]. الـ [[{ }]] كود بيتنفّذ لكل object، و [[$_]] جوّاه هو الـ object اللي واصل دلوقتي. [[-gt]] يعني «أكبر من»، و [[1KB]] رقم جاهز = 1024، فيفضل بس اللي حجمه ([[Length]] بالبايت) أكبر من كيلو. الفولدرات مالهاش Length، فبتتشال هي كمان.`,
            R`نفس الفلتر بالاختصارات: [[?]] هي Where-Object، و [[Length -gt 1KB]] الشكل المختصر للشرط من غير [[{ }]] ولا [[$_]]. وبعدين [[%]] هي ForEach-Object، و [[% Name]] بتطلّع خاصية Name بس من كل ملف، فالناتج نصوص (أسامي) مش objects. الاختصارات مريحة في الترمنال، بس في سكربت هيقراه حد تاني اكتب الأسامي كاملة.`,
            R`[[@( )]] بتعمل array: لستة عناصر بالترتيب، والفاصلة بين كل عنصر والتاني. هنا [[$list]] فيه عنصرين، وتقرا الأول بـ [[$list[0]]] (العد بيبدأ من صفر) وتعرف عددهم بـ [[$list.Count]]. ميزة [[@( )]] إن الناتج array حتى لو جواها عنصر واحد أو ولا حاجة.`,
            R`[[@{ }]] بتعمل hashtable: أزواج مفتاح = قيمة، وبينهم [[;]] لو على سطر واحد (أو سطر جديد لكل زوج). بتقرا القيمة بالمفتاح: [[$user.name]] أو [[$user["role"]]]. الفرق عن الـ array إن مفيش ترتيب برقم، الوصول بالاسم. والمفاتيح مش بتفرّق كابيتال من سمول، فـ [[$user.NAME]] بترجّع Ali برضه.`,
            R`النوع بين قوسين مربعين قبل القيمة اسمه cast: هنا الـ cast لـ int بيحوّل النص "41" لرقم 41 قبل الجمع، فالناتج 42. من غيره [["41" + 1]] بيطلع 411، لأن لما اللي على الشمال نص، [[+]] بتلزق نصوص. وده بيحصل كتير مع قيم جاية من ملف أو من [[Read-Host]]، لأنها بتوصل نص دايمًا.`,
            R`[[( )]] معناها «نفّذ اللي جوايا الأول وهات الناتج». [[Get-Date]] بيرجّع object تاريخ، والنقطة بعد القوس بتقرا منه خاصية [[Year]]، فيطبع السنة بس كرقم. من غير الأقواس، [[Get-Date.Year]] بيتفهم كاسم أمر واحد ويطلع error «is not recognized».`,
            R`[[;]] بتفصل بين أمرين على نفس السطر، فده زي ما تكتبهم على سطرين: يطبع a وبعدين b. الأمر التاني بيتنفّذ حتى لو الأول فشل، على عكس [[&&]] في PowerShell 7 اللي بيكمّل بس لو اللي قبله نجح.`,
            R`الـ backtick (العلامة اللي على زرار ~) في آخر السطر معناها «الأمر لسه مخلصش، كمّل في السطر اللي تحت». هنا [[-Path .]] يعني الفولدر الحالي، وباقي الأمر جاي تحت. لازم الـ backtick يبقى **آخر حرف** في السطر: لو بعده مسافة واحدة، الكسر بيبوظ والسطر ده بيتنفّذ لوحده.`,
            R`ده تكملة نفس الأمر، فـ PowerShell بيقرا السطرين كأنهم [[Get-ChildItem -Path . -Filter *.json]]: ملفات json بس. المسافات في أول السطر للشكل بس. ولو الكسر اللي فوق باظ (مسافة بعد الـ backtick)، السطر ده بيتنفّذ لوحده ويطلع error «The term '-Filter' is not recognized».`,
          ],
          sol: R`[[Get-ChildItem | ? Length -gt 1KB | % Name]] طبع أسامي الملفات اللي أكبر من 1024 بايت، كل اسم في سطر (عندي طبع [[big.bin]] بس). والنسخة الكاملة [[Get-ChildItem | Where-Object Length -gt 1KB | ForEach-Object Name]] طبعت نفس الحاجة بالظبط. وفي المثال نفسه [[[int]"41" + 1]] طبع [[42]] و [[(Get-Date).Year]] طبع السنة.

[["5" + 1]] طبع [[51]]: الشمال نص فالـ [[+]] لزق. و [[[int]"5" + 1]] طبع [[6]]. القاعدة دي (نوع الشمال هو اللي بيحدد) مشروحة في «عوامل المقارنة». جربت كل ده على PowerShell 7.6 و 5.1 والناتج واحد.`
        }
      ]
    }
  ]
});
