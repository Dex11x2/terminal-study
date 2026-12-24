// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "تحكّم في جهازك من الترمنال",
      l: 3,
      n: R`مواصفات الجهاز، والحافظة، والتحميل، وتحديث البرامج، والشغل في الخلفية، ومراقبة الفولدرات، والتنبيهات، والقفل والإطفاء في معاد: حاجات بتعملها بالماوس كل يوم وتقدر تعملها بسطر أو تحطها في سكربت`,
      projects: [
        { lvl: 'صغير', t: R`بطاقة جهازك في الحافظة`, what: R`سكربت بيجمع بـ [[Get-CimInstance]] اسم الويندوز والبروسيسور والرام والـ uptime ونسبة الفاضي في كل درايف في جدول، ويحطه في الحافظة بـ [[Out-String | Set-Clipboard]] عشان تبعته لحد بيساعدك. من درسين Get-CimInstance و Set-Clipboard.`, done: R`لما تلصق في شات أو إيميل بيظهر جدول مقروء بالعناوين، مش سطور زي [[@{Name=...}]]، والأرقام مطابقة لـ Settings ← About.`, sol: R`**هتشوف إيه:** بطاقة فيها ٤ سطور عن الجهاز وجدول للديسكات، ولما تلصقها في شات بتفضل جدول بعناوين.

~~~powershell pc-card.ps1
param([switch]$NoClipboard)
$os = Get-CimInstance Win32_OperatingSystem
$cpu = (Get-CimInstance Win32_Processor | Select-Object -First 1).Name.Trim()
$up = (Get-Date) - $os.LastBootUpTime
$card = [ordered]@{
    Windows = "$($os.Caption) ($($os.Version))"
    CPU     = $cpu
    RAM     = '{0:N1} GB' -f ($os.TotalVisibleMemorySize / 1MB)
    Uptime  = '{0}d {1}h' -f $up.Days, $up.Hours
}
$drives = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object {
    [pscustomobject]@{ Drive = $_.DeviceID; SizeGB = [math]::Round($_.Size / 1GB); FreeGB = [math]::Round($_.FreeSpace / 1GB); FreePct = '{0}%' -f [math]::Round($_.FreeSpace / $_.Size * 100) }
}
$text = ([pscustomobject]$card | Format-List | Out-String).Trim() + "$__btr$__btn$__btr$__btn" + ($drives | Format-Table -AutoSize | Out-String).Trim()
if (-not $NoClipboard) { $text | Set-Clipboard; 'اتنسخ للحافظة' }
$text
~~~

~~~text الناتج (7.7؛ اسم البروسيسور متغيّر، و -NoClipboard عشان التجربة)
> .\pc-card.ps1 -NoClipboard
Windows : Microsoft Windows 11 Home Single Language (10.0.26300)
CPU     : LabCPU 8-Core Processor
RAM     : 31.4 GB
Uptime  : 0d 1h

Drive SizeGB FreeGB FreePct
----- ------ ------ -------
C:    301.00  58.00 19%
D:    629.00 133.00 21%
E:    954.00  10.00 1%
~~~

في 5.1 نفس البطاقة، بس الأرقام بتطلع [[301]] مش [[301.00]]: الاتنين نفس القيمة، والفرق في طريقة عرض الـ double في الجدول.

**كل جزء بيعمل إيه:**
- [[Win32_OperatingSystem]] فيه اسم الويندوز ونسخته والرام ([[TotalVisibleMemorySize]] بالكيلوبايت، فـ [[/ 1MB]] بيحوّله لجيجا) ووقت آخر تشغيل.
- [[Win32_Processor | Select-Object -First 1]] لأن الأجهزة اللي فيها أكتر من بروسيسور بترجّع أكتر من object. و [[.Trim()]] لأن الاسم ساعات فيه مسافات في الآخر.
- [[(Get-Date) - $os.LastBootUpTime]] بيدّي TimeSpan، ومنه [[.Days]] و [[.Hours]].
- [[[ordered]@{}]] بيحافظ على ترتيب السطور، و [[[pscustomobject]]] بيخلّي [[Format-List]] يطبعه «اسم : قيمة».
- [[Out-String]] بيحوّل الجدول لنص زي اللي بيظهر على الشاشة بالظبط. ده المهم: [[Set-Clipboard]] بيكتب نص.

**ليه [[Out-String]] لازم:** ده اللي بيحصل لما تحوّل object لنص من غيره (اتشغّل في 7.7 و 5.1):

~~~text الناتج
@{Drive=C:; FreePct=19%}
~~~

وده بالظبط شكل [[@{Name=...}]] اللي الـ done بيقول مش عايزينه.

**الحافظة:** [[Set-Clipboard]] مشغّلتوش في التجربة (عشان مكتبش فوق حافظة الجهاز)، فالسكربت فيه [[-NoClipboard]] بيطبع بس. من غيره بيكتب في الحافظة ويطبع [[اتنسخ للحافظة]]، والصق في شات بـ Ctrl+V (من التوثيق). والأرقام قارنها بـ Settings ← System ← About و Settings ← System ← Storage.

**الغلطة الشائعة:** [[Format-Table]] من غير [[Out-String]] ثم [[Set-Clipboard]]. [[Set-Clipboard]] بيحوّل اللي جاله لنصوص، وده اللي [[Format-Table]] بيطلّعه لما يتحوّل لنص (اتشغّل في 7.7 و 5.1 من غير حافظة):

~~~text الناتج
Microsoft.PowerShell.Commands.Internal.Format.FormatStartData
Microsoft.PowerShell.Commands.Internal.Format.GroupStartData
Microsoft.PowerShell.Commands.Internal.Format.FormatEntryData
Microsoft.PowerShell.Commands.Internal.Format.GroupEndData
Microsoft.PowerShell.Commands.Internal.Format.FormatEndData
~~~

يعني أسامي objects التنسيق الداخلية مش الجدول. وخلّي بالك إن الشات بخط مش ثابت العرض ممكن يلخبط محاذاة الأعمدة؛ حطّه في بلوك كود لو الشات بيدعمه.` },
        { lvl: 'صغير', t: R`تايمر بيكلمك`, what: R`[[timer.ps1]] بتاع درس Write-Progress، ولما يخلص يقول [[Break time]] بـ SAPI ويعمل Beep، ومعاه [[-Silent]] يلغي الصوت. من درسين Write-Progress و SAPI.SpVoice.`, done: R`[[.\timer.ps1 -Minutes 0.1]] بيخلص في حوالي ٦ ثواني وبتسمع الجملة، و [[-Silent]] مفيهوش صوت، والشريط بيختفي في الحالتين.`, sol: R`**هتشوف إيه:** شريط تقدّم بالوقت الفاضل، وفي الآخر سطر [[Break done at 13:40]]، ومعاه صوت وجملة إلا لو [[-Silent]].

~~~powershell timer.ps1
param([double]$Minutes = 25, [string]$Label = 'Focus', [switch]$Silent)
$total = $Minutes * 60
$end = (Get-Date).AddSeconds($total)
while ((Get-Date) -lt $end) {
    $left = ($end - (Get-Date)).TotalSeconds
    $pct = [math]::Min(100, 100 - [math]::Round($left / $total * 100))
    Write-Progress -Activity $Label -Status ('{0:mm\:ss} left' -f [timespan]::FromSeconds($left)) -PercentComplete $pct
    Start-Sleep -Milliseconds 500
}
Write-Progress -Activity $Label -Completed
if (-not $Silent) {
    [console]::Beep(880, 300)
    $voice = New-Object -ComObject SAPI.SpVoice
    $voice.Speak('Break time') | Out-Null
}
"$Label done at $(Get-Date -Format HH:mm)"
~~~

~~~text الناتج (7.7 و 5.1؛ 0.05 دقيقة = 3 ثواني)
> Measure-Command { .\timer.ps1 -Minutes 0.05 -Label Test -Silent }
Test done at HH:mm | seconds: 3.4      (5.1: 3.5)
~~~

الـ 3.4 = الـ 3 ثواني بتوع التايمر + وقت فتح PowerShell جديد (التجربة شغّلته بـ [[pwsh -File]]). يعني [[-Minutes 0.1]] هيبقى حوالي ٦ ثواني زي ما الـ done بيقول.

**كل جزء بيعمل إيه:**
- [[$end]] وقت النهاية بيتحسب مرة واحدة. كل لفة بتحسب الفاضل من الساعة الحقيقية، فلو الجهاز اتأخر في لفة، التايمر مبيتأخرش معاه.
- [[[math]::Min(100, ...)]] بيمنع [[-PercentComplete]] يعدّي 100 في آخر لفة (وده بيوقف الأمر، شفناه في drill الشريط).
- [[{0:mm\:ss}]] تنسيق TimeSpan: [[\:]] لأن النقطتين جوه تنسيق TimeSpan لازم تتهرّب.
- [[-Completed]] بيشيل الشريط قبل السطر الأخير.
- [[if (-not $Silent)]]: [[[console]::Beep(880, 300)]] نغمة 880 هرتز لمدة 300 مللي، وبعدها SAPI بيقول الجملة.

**الصوت من التوثيق:** شغّلت [[-Silent]] بس، لأن الـ Beep والكلام بيطلعوا من سمّاعات الجهاز. نطق SAPI نفسه اتجرّب في drill الـ SAPI على ملف WAV.

**الغلطة الشائعة:** [[Start-Sleep -Seconds ($Minutes * 60)]] واحدة بدل اللوب: مفيش شريط، ومتقدرش توقّفه بنظافة. ونسيان [[| Out-Null]] بعد [[Speak]] بيطبع [[1]] تحت السطر الأخير.` },
        { lvl: 'متوسط', t: R`downloader مضمون`, what: R`[[downloads.csv]] فيه Url و Sha256 و Name، وسكربت بينزّلهم واحد واحد ([[Invoke-WebRequest]] أو [[Start-BitsTransfer]])، ومعاه [[Write-Progress]] بعدد الملفات، ويقارن الهاش، واللي هاشه غلط يتمسح ويتكتب في تقرير. من دروس Invoke-WebRequest و Start-BitsTransfer و Write-Progress.`, done: R`لينك 404 بيتكتب فشل في التقرير والباقي بيكمّل، وملف هاشه غلط مش موجود في الآخر، والتشغيل التاني مبينزّلش اللي نزل صح قبل كده (بيشيك الهاش الأول)، والكود في الآخر ١ لو فيه أي فشل.`, sol: R`**هتشوف إيه:** جدول فيه كل ملف ونتيجته، وملف [[report.csv]] بنفس الجدول، وكود خروج 1 لو فيه فشل.

~~~text downloads.csv (السطر التاني هاشه غلط عن قصد، والتالت لينك مش موجود)
Url,Sha256,Name
https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe,a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627,jq.exe
https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe,06fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627,jq-copy.exe
https://github.com/jqlang/jq/releases/download/jq-1.8.2/nope.exe,a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627,nope.exe
~~~

~~~powershell get-files.ps1
param(
    [string]$List = (Join-Path $PSScriptRoot 'downloads.csv'),
    [string]$OutDir = (Join-Path $PSScriptRoot 'files')
)
New-Item -ItemType Directory $OutDir -Force | Out-Null
$rows = @(Import-Csv $List)
$report = foreach ($r in $rows) {
    $i = [array]::IndexOf($rows, $r) + 1
    Write-Progress -Activity 'Downloading' -Status "$i of $($rows.Count): $($r.Name)" -PercentComplete ($i / $rows.Count * 100)
    $dest = Join-Path $OutDir $r.Name
    $result = ''
    if ((Test-Path $dest) -and (Get-FileHash $dest).Hash -eq $r.Sha256) { $result = 'already ok' }
    else {
        $part = "$dest.part"
        try {
            $old = $ProgressPreference; $ProgressPreference = 'SilentlyContinue'
            try { Invoke-WebRequest $r.Url -OutFile $part -UseBasicParsing -ErrorAction Stop } finally { $ProgressPreference = $old }
            $hash = (Get-FileHash $part).Hash
            if ($hash -eq $r.Sha256) { Move-Item $part $dest -Force; $result = 'downloaded' }
            else { Remove-Item $part; $result = "FAILED: hash $($hash.Substring(0, 12))..." }
        } catch {
            Remove-Item $part -ErrorAction SilentlyContinue
            $result = "FAILED: $($_.Exception.Message)"
        }
    }
    [pscustomobject]@{ Name = $r.Name; Result = $result }
}
Write-Progress -Activity 'Downloading' -Completed
$csvArgs = @{ Path = (Join-Path $PSScriptRoot 'report.csv'); Encoding = 'utf8' }
if ($PSVersionTable.PSEdition -eq 'Desktop') { $csvArgs.NoTypeInformation = $true }
$report | Export-Csv @csvArgs
$report | Format-Table -AutoSize | Out-String -Width 160
if ($report.Result -like 'FAILED*') { exit 1 } else { exit 0 }
~~~

~~~text الناتج (7.7)
> .\get-files.ps1; "exit $LASTEXITCODE"

Name        Result
----        ------
jq.exe      downloaded
jq-copy.exe FAILED: hash A6FC67FEDAF9...
nope.exe    FAILED: Response status code does not indicate success: 404 (Not Found).
exit 1
> Get-ChildItem files -Name
jq.exe
> .\get-files.ps1; "exit $LASTEXITCODE"

Name        Result
----        ------
jq.exe      already ok
jq-copy.exe FAILED: hash A6FC67FEDAF9...
nope.exe    FAILED: Response status code does not indicate success: 404 (Not Found).
exit 1
~~~

في 5.1 نفس النتايج، والفرق رسالة الـ 404 بس: [[The remote server returned an error: (404) Not Found.]]

**كل جزء بيعمل إيه:**
- أول [[if]]: لو الملف موجود وهاشه صح، [[already ok]] ومفيش تنزيل. ده اللي خلّى التشغيل التاني مينزّلش [[jq.exe]] تاني.
- التنزيل بيروح لـ [[.part]] الأول، ومبيتنقلش للاسم الحقيقي غير لما الهاش يطابق. فملف هاشه غلط مبيظهرش أبدًا باسمه ([[files]] فيه [[jq.exe]] بس).
- [[$ProgressPreference = 'SilentlyContinue']] حوالين [[Invoke-WebRequest]] بس: شريط التنزيل بتاعه بيبطّأ 5.1 جدًا (شفناه في درسه)، وشريطنا احنا بعدد الملفات فاضل شغال. و [[finally]] بيرجّع القيمة حتى لو التنزيل فشل.
- [[catch]] بيمسك الـ 404 أو أي مشكلة نت، بيمسح الـ [[.part]] ويكتب السبب، واللوب بيكمّل للملف اللي بعده.
- [[$report.Result -like 'FAILED*']] على array بيرجّع العناصر اللي بتطابق؛ لو فيه ولو واحد الـ [[if]] بيبقى true و [[exit 1]].
- [[Export-Csv]] بالـ splat ومعاه [[-NoTypeInformation]] في 5.1 بس (في 7.7 بيطلّع تحذير إنه obsolete، فاكره من وحدة ملفات البيانات).

**ليه [[[array]::IndexOf]] للعدّاد:** عشان [[Write-Progress]] يكتب «2 of 3». عدّاد [[$i++]] عادي كان هيشتغل برضه.

**[[Start-BitsTransfer]] بدل [[Invoke-WebRequest]]:** ينفع في السطر ده بالظبط ([[Start-BitsTransfer -Source $r.Url -Destination $part]])، وهيكمّل لوحده لو النت قطع. الهاش والتقرير زي ما هم. (التجربة هنا كانت بـ [[Invoke-WebRequest]]؛ [[Start-BitsTransfer]] اتجرّب في درسه بنفس الملف.)

**الغلطة الشائعة:** تنزّل على الاسم النهائي على طول وتمسحه لو الهاش غلط: لو السكربت وقع في النص، فاضل ملف ناقص باسم صحيح، والتشغيل الجاي ممكن يفتكره خلاص اتنزّل لو مكنتش بتشيك الهاش.` },
        { lvl: 'متوسط', t: R`مرتّب Downloads`, what: R`[[FileSystemWatcher]] على فولدر تجربة (بعدين Downloads)، وكل ملف جديد بيتنقل لفولدر حسب امتداده (pdf و images و zips و others)، والملفات اللي أكبر من 100 ميجا تطلّع إشعار أو MessageBox. من دروس FileSystemWatcher و MessageBox / BurntToast.`, done: R`١٠ ملفات بامتدادات مختلفة بيروحوا كلهم للفولدر الصح، وملف [[.crdownload]] مبيتنقلش غير بعد ما اسمه يتغيّر، وملف اسمه موجود قبل كده مبيتكتبش فوقه (بيزوّد رقم).`, sol: R`**هتشوف إيه:** كل ملف بيوصل الفولدر بيختفي ويظهر في فولدر نوعه، وسطر بيقول راح فين.

~~~powershell organize.ps1
param([string]$Watch, [int]$Seconds = 8, [int]$BigMB = 100, [switch]$NoPopup)
$map = @{ '.pdf' = 'pdf'; '.jpg' = 'images'; '.jpeg' = 'images'; '.png' = 'images'; '.gif' = 'images'; '.zip' = 'zips'; '.7z' = 'zips'; '.rar' = 'zips' }
$skip = '.crdownload', '.part', '.tmp'
function Get-FreeName([string]$dir, [string]$name) {
    $base = [IO.Path]::GetFileNameWithoutExtension($name); $ext = [IO.Path]::GetExtension($name)
    $dest = Join-Path $dir $name; $n = 2
    while (Test-Path $dest) { $dest = Join-Path $dir "$base ($n)$ext"; $n++ }
    $dest
}
function Move-One([string]$path) {
    $ext = [IO.Path]::GetExtension($path).ToLower()
    if ($ext -in $skip -or -not (Test-Path $path -PathType Leaf)) { return }
    $folder = if ($map.ContainsKey($ext)) { $map[$ext] } else { 'others' }
    $dir = Join-Path $Watch $folder
    New-Item -ItemType Directory $dir -Force | Out-Null
    for ($i = 0; $i -lt 20; $i++) {
        try {
            $size = (Get-Item -LiteralPath $path).Length
            $dest = Get-FreeName $dir (Split-Path -Leaf $path)
            Move-Item -LiteralPath $path -Destination $dest -ErrorAction Stop
            "$(Split-Path -Leaf $path) -> $folder\$(Split-Path -Leaf $dest)"
            if ($size -gt $BigMB * 1MB) {
                $msg = "ملف كبير: $(Split-Path -Leaf $dest) ($([math]::Round($size / 1MB)) MB)"
                if ($NoPopup) { Write-Warning $msg } else { Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show($msg, 'Downloads') | Out-Null }
            }
            return
        } catch { Start-Sleep -Milliseconds 150 }
    }
    Write-Warning "مقدرتش أنقل $path"
}
$w = [System.IO.FileSystemWatcher]::new($Watch)
$w.EnableRaisingEvents = $true
Register-ObjectEvent $w Created -SourceIdentifier orgCreated | Out-Null
Register-ObjectEvent $w Renamed -SourceIdentifier orgRenamed | Out-Null
$end = (Get-Date).AddSeconds($Seconds)
try {
    while ((Get-Date) -lt $end) {
        $e = Wait-Event -Timeout 1
        if (-not $e) { continue }
        Move-One $e.SourceEventArgs.FullPath
        Remove-Event -EventIdentifier $e.EventIdentifier
    }
} finally {
    Unregister-Event orgCreated; Unregister-Event orgRenamed; $w.Dispose()
}
~~~

**التجربة:** فولدر [[drop]] فاضي، و [[Start-Job]] بيحط فيه بعد ثانيتين: ٨ ملفات بامتدادات مختلفة، و [[big.zip]] ٢ ميجا، و [[movie.mp4.crdownload]] اللي بيتغيّر اسمه لـ [[movie.mp4]] بعد ثانية، وبعدين [[a.pdf]] تاني بنفس الاسم. والسكربت شغال بـ [[-BigMB 1]] عشان الـ ٢ ميجا تتحسب «كبير» و [[-NoPopup]] عشان التحذير يطلع كسطر بدل نافذة.

~~~text الناتج (7.7 و 5.1؛ السطور مترتبة أبجدي)
> .\organize.ps1 -Watch .\drop -Seconds 9 -BigMB 1 -NoPopup
a.pdf -> pdf\a (2).pdf
a.pdf -> pdf\a.pdf
b.jpg -> images\b.jpg
big.zip -> zips\big.zip
c.png -> images\c.png
d.zip -> zips\d.zip
e.txt -> others\e.txt
f.docx -> others\f.docx
g.gif -> images\g.gif
h.7z -> zips\h.7z
movie.mp4 -> others\movie.mp4
WARNING: ملف كبير: big.zip (2 MB)
> (Get-ChildItem .\drop -File).Count
0
~~~

**قراءة الناتج:**
- ١٠ ملفات بامتدادات مختلفة (+ [[a.pdf]] التاني) راحوا كلهم لفولدرهم، والفولدر الأصلي فاضي.
- [[movie.mp4.crdownload]] مفيش له سطر: [[Move-One]] تجاهله لأن امتداده في [[$skip]]. لما اسمه اتغيّر، حدث [[Renamed]] جاب الاسم الجديد [[movie.mp4]] فاتنقل.
- [[a.pdf]] التانية لقت [[pdf\a.pdf]] موجود، فـ [[Get-FreeName]] زوّد [[(2)]] بدل ما يكتب فوقه.

**كل جزء بيعمل إيه:**
- [[$map]] hashtable من الامتداد للفولدر. أي امتداد مش فيه بيروح [[others]].
- [[Register-ObjectEvent]] على [[Created]] و [[Renamed]] من غير [[-Action]]، و [[Wait-Event -Timeout 1]] بياخد الأحداث واحد واحد (نفس طريقة drill صندوق الوارد: مفيش حدث بيضيع).
- [[for ($i = 0; $i -lt 20; $i++)]] مع [[try]]: لو المتصفح لسه ماسك الملف، [[Move-Item]] بيفشل ونستنى 150 مللي ونحاول تاني.
- [[-LiteralPath]] لأن أسامي التحميلات ساعات فيها [[[ ]]] واللي هي wildcards في [[-Path]].
- [[finally]] بيلغي الاشتراكين ويقفل الـ watcher حتى مع Ctrl+C.

**الإشعار من التوثيق:** من غير [[-NoPopup]] بيفتح MessageBox. مفتحتهاش في التجربة لأنها بتستنى حد يدوس. ولو عايز toast بدلها استخدم [[Send-Done]] بتاع drill الـ BurntToast.

**على Downloads الحقيقي:** [[-Watch "$HOME\Downloads" -Seconds 86400]]، وجرّبه الأول على فولدر تجربة زي هنا. Chrome بيكتب [[.crdownload]] و Firefox بيكتب [[.part]]، والاتنين في [[$skip]].

**الغلطة الشائعة:** تراقب [[Created]] بس: الملف اللي بينزل من المتصفح بيتعمل باسم مؤقت ويتغيّر اسمه في الآخر، فمش هتشوفه أبدًا باسمه الحقيقي. و [[Move-Item]] من غير فحص الاسم بيكتب فوق ملف قديم أو بيرمي error.` },
        { lvl: 'كبير', t: R`صيانة بالليل`, what: R`[[nightly.ps1]] بيشتغل كمهمة مجدولة: ياخد نسخة من [[winget export]] بالتاريخ، ويكتب لستة التحديثات المتاحة في اللوج، وينضّف ملفات TEMP الأقدم من ٧ أيام (بـ [[SupportsShouldProcess]] عشان [[-WhatIf]])، ويقيس وقت كل خطوة بـ [[Measure-Command]]، ويشغّل الخطوات المستقلة بـ [[Start-Job]]، وكله جوه [[Start-Transcript]] و [[try / catch]]، ويبعت إشعار بالنتيجة، ومعاه [[-ShutdownAfter]] بيجدول قفل بعد ١٠ دقايق برسالة. من الوحدة دي و «سكربتات زي المحترفين» و «ملفات البيانات والجدولة».`, done: R`اللوج فيه كل خطوة ووقتها، وخطوة بتفشل مبتوقّفش الباقي بس الكود في الآخر ١، و [[-WhatIf]] مبيمسحش ولا ملف، و [[shutdown /a]] بيلغي القفل، والتشغيل مرتين ورا بعض مبيعملش مشاكل (نسخة export جديدة باسم مختلف ومفيش job معلّق في [[Get-Job]]).`, ext: R`زوّد تقرير صباحي في الحافظة أو إشعار بأهم ٣ حاجات، وخلّي التنضيف ياخد الفولدرات من config.json، وقارن export النهارده باللي قبله وقولك برنامج جديد اتسطّب.`, sol: R`**هتشوف إيه:** سطر لكل خطوة [[[OK]]] أو [[[FAIL]]] ووقتها، وسطر نتيجة في الآخر، وملف transcript لكل تشغيل، ونسخة [[winget export]] باسم فيه التاريخ والوقت.

~~~powershell nightly.ps1
<#
.SYNOPSIS
صيانة بالليل: نسخة winget export، لستة التحديثات، تنضيف TEMP القديم، وتقرير.
#>
[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$TempPath = $env:TEMP,
    [int]$Days = 7,
    [string]$ExportDir,
    [switch]$ShutdownAfter,
    [string]$ShutdownCommand = 'shutdown.exe',
    [switch]$NoPopup
)
$ErrorActionPreference = 'Stop'
if (-not $ExportDir) { $ExportDir = Join-Path $PSScriptRoot 'exports' }
$logDir = Join-Path $PSScriptRoot 'logs'
New-Item -ItemType Directory $logDir -Force -WhatIf:$false | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
Start-Transcript -Path (Join-Path $logDir "nightly_$stamp.log") -WhatIf:$false | Out-Null
$failed = @()
function Invoke-Step([string]$Name, [scriptblock]$Body) {
    $ok = $true
    $t = Measure-Command { try { & $Body } catch { $script:stepError = $_.Exception.Message; $ok = $false } }
    if ($ok) { Write-Host ('[OK]   {0} ({1:N1}s)' -f $Name, $t.TotalSeconds) }
    else { Write-Host ('[FAIL] {0} ({1:N1}s): {2}' -f $Name, $t.TotalSeconds, $script:stepError); $script:failed += $Name }
}
try {
    Invoke-Step 'winget export + upgrades (2 jobs)' {
        $exportFile = Join-Path $ExportDir "apps_$stamp.json"
        $doExport = $PSCmdlet.ShouldProcess($exportFile, 'winget export')
        $jobs = @(
            if ($doExport) { Start-Job -Name export { param($f) New-Item -ItemType Directory (Split-Path $f) -Force -ErrorAction Stop | Out-Null; winget export -o $f --accept-source-agreements --disable-interactivity *> $null; if ($LASTEXITCODE -ne 0) { throw "winget export exit $LASTEXITCODE" }; "export ok" } -ArgumentList $exportFile }
            Start-Job -Name upgrades { winget list --upgrade-available --accept-source-agreements --disable-interactivity 2>&1 | ForEach-Object { "$_" } }
        )
        $jobs | Wait-Job | Out-Null
        $errs = foreach ($j in $jobs) { if ($j.State -eq 'Failed') { "$($j.Name): $($j.ChildJobs[0].JobStateInfo.Reason.Message)" } }
        $up = Receive-Job -Name upgrades
        Add-Content (Join-Path $logDir "upgrades_$stamp.txt") $up -WhatIf:$false
        Write-Host ("       upgrades line: " + (($up | Where-Object { $_ -match 'upgrades available' }) -join ''))
        $jobs | Remove-Job -Force -WhatIf:$false
        if ($errs) { throw ($errs -join '; ') }
    }
    Invoke-Step "clean $TempPath (older than $Days days)" {
        $limit = (Get-Date).AddDays(-$Days)
        $old = Get-ChildItem $TempPath -File -ErrorAction SilentlyContinue | Where-Object LastWriteTime -lt $limit
        $n = 0
        foreach ($f in $old) {
            if ($PSCmdlet.ShouldProcess($f.FullName, 'Delete old temp file')) {
                try { Remove-Item -LiteralPath $f.FullName -ErrorAction Stop; $n++ } catch { Write-Host "       skip $($f.Name): in use" }
            }
        }
        Write-Host "       deleted $n of $(@($old).Count)"
    }
} finally {
    $msg = if ($failed) { "nightly: $($failed.Count) step(s) failed: $($failed -join ', ')" } else { 'nightly: all steps ok' }
    Write-Host $msg
    if (-not $NoPopup -and -not $WhatIfPreference) { Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show($msg, 'Nightly') | Out-Null }
    if ($ShutdownAfter -and $PSCmdlet.ShouldProcess('this PC', 'Shutdown in 10 minutes')) {
        & $ShutdownCommand /s /t 600 /c "Nightly maintenance finished. shutdown /a to cancel."
    }
    $WhatIfPreference = $false
    Stop-Transcript | Out-Null
}
if ($failed) { exit 1 } else { exit 0 }
~~~

**التجربة:** [[-TempPath]] بيشاور على فولدر تجربة فيه ٣ ملفات، اتنين منهم [[LastWriteTime]] بتاعهم من ١٠ أيام. و [[-ShutdownCommand Fake-Shutdown]] function بتطبع بس، عشان الجهاز ميتجدولّهوش قفل. و [[-NoPopup]] عشان مفيش نافذة.

~~~text الناتج 1: -WhatIf مع -ShutdownAfter (7.7؛ المسارات مختصرة)
What if: Performing the operation "winget export" on target "...\nightly\exports\apps_20261223-125615-121.json".
       upgrades line: 23 upgrades available.
[OK]   winget export + upgrades (2 jobs) (5.2s)
What if: Performing the operation "Delete old temp file" on target "...\faketemp\old1.tmp".
What if: Performing the operation "Delete old temp file" on target "...\faketemp\old2.log".
       deleted 0 of 2
[OK]   clean ...\faketemp (older than 7 days) (0.0s)
nightly: all steps ok
What if: Performing the operation "Shutdown in 10 minutes" on target "this PC".
exit 0
> (Get-ChildItem faketemp -File).Count
3
~~~

~~~text الناتج 2: تشغيل حقيقي (القفل بالأمر البديل)
       upgrades line: 23 upgrades available.
[OK]   winget export + upgrades (2 jobs) (4.0s)
       deleted 2 of 2
[OK]   clean ...\faketemp (older than 7 days) (0.0s)
nightly: all steps ok
FAKE shutdown /s /t 600 /c Nightly maintenance finished. shutdown /a to cancel.
exit 0
> Get-ChildItem faketemp -Name
new.tmp
~~~

~~~text الناتج 3: خطوة بتفشل (-ExportDir على درايف مش موجود) وخطوة جوه job بتفشل (-ExportDir تحت ملف)
[FAIL] winget export + upgrades (2 jobs) (0.0s): Cannot find drive. A drive with the name 'Q' does not exist.
       deleted 0 of 0
[OK]   clean ...\faketemp (older than 7 days) (0.0s)
nightly: 1 step(s) failed: winget export + upgrades (2 jobs)
exit 1

       upgrades line: 23 upgrades available.
[FAIL] winget export + upgrades (2 jobs) (6.0s): export: winget export exit -2147024893
       deleted 0 of 0
[OK]   clean ...\faketemp (older than 7 days) (0.0s)
nightly: 1 step(s) failed: winget export + upgrades (2 jobs)
exit 1
~~~

وبعد التشغيلات الأربعة: نسخة export واحدة بس (من التشغيل الحقيقي)، و ٤ ملفات transcript بأسامي مختلفة، و [[Get-Job]] مفيهوش ولا job. في 5.1 نفس السطور بالظبط (الأوقات بس اختلفت).

**قراءة الناتج:**
- الخطوة اللي فشلت مكمّلتش لوحدها، بس خطوة التنضيف اللي بعدها اشتغلت، والكود في الآخر 1. ده اللي [[Invoke-Step]] عامله: [[try/catch]] لكل خطوة لوحدها.
- [[-WhatIf]] مسحش ولا ملف (3 لسه موجودين) ومعملش export، وقال إنه كان هيجدول القفل.
- [[-2147024893]] هو [[0x80070003]] («المسار مش موجود») اللي winget رجّعه، والـ job رماه كـ error فحالته بقت Failed.

**كل جزء بيعمل إيه:**
- [[[CmdletBinding(SupportsShouldProcess)]]] بيدّي السكربت [[-WhatIf]] و [[-Confirm]]، و [[$PSCmdlet.ShouldProcess(...)]] قبل كل حاجة بتغيّر: المسح، الـ export، القفل.
- [[$stamp]] فيه المللي ثانية، فتشغيلين ورا بعض مبيكتبوش على نفس الملف.
- [[Start-Job]] لـ export ولستة التحديثات مع بعض، لأنهم مستقلين وكل واحد بياخد ثواني. [[Wait-Job]] بيستنى الاتنين، وبعدين بنشوف لو فيه job حالته Failed، و [[Remove-Job -Force]] بينضّف (مفيش job فاضل).
- [[Measure-Command]] جوه [[Invoke-Step]] بيقيس كل خطوة، و [[Write-Host]] بيكتب السطر فيروح للشاشة وللـ transcript.
- [[finally]] بيكتب النتيجة ويجدول القفل ويقفل الـ transcript مهما حصل.
- [[-ShutdownCommand]] بيخليك تختبر [[-ShutdownAfter]] بأمر بديل. الافتراضي [[shutdown.exe]] و [[/t 600]] = ١٠ دقايق، و [[shutdown /a]] بيلغيه (من التوثيق: مشغّلتش shutdown الحقيقي).

**فخين ظهروا في أول تشغيل واتصلّحوا في الكود فوق:**
1. **[[-WhatIf]] بيتسرّب لكل cmdlet:** في أول نسخة، [[-WhatIf]] خلّى [[New-Item]] بتاع فولدر اللوج و [[Add-Content]] و [[Remove-Job]] كمان يطبعوا What if ومايعملوش حاجة، والـ jobs مامسحتش. وفي نفس الوقت الـ export اشتغل فعلًا، لأن الـ job شلّ جديد مبيورثش [[-WhatIf]]. الحل: [[-WhatIf:$false]] على الحاجات اللي لازم تحصل (اللوج والتنضيف)، و [[ShouldProcess]] صريح قبل [[Start-Job]] بتاع الـ export.
2. **error مش بيوصل للـ catch:** [[Join-Path]] على درايف مش موجود بيرمي error «non-terminating»، فطلع أحمر والخطوة اتكتبت [[[OK]]]. الحل [[$ErrorActionPreference = 'Stop']] في أول السكربت، فأي error بيوقف الخطوة ويروح للـ [[catch]]. ده الفرق اللي في الناتج 3.

**كمهمة مجدولة:** سجّله بـ [[Register-ScheduledTask]] زي وحدة الجدولة، والـ action [[pwsh -NoProfile -File C:\Users\student\nightly\nightly.ps1 -NoPopup]]. التسجيل نفسه من التوثيق (مسجّلتش مهام على جهاز التجربة). و [[-NoPopup]] مهم هناك: نافذة في مهمة من غير حد قاعد هتوقف السكربت.

**الغلطة الشائعة:** تمسح TEMP بـ [[Remove-Item -Recurse -Force]] من غير شرط العمر ومن غير [[try]]: ملفات برامج شغالة دلوقتي بتطلّع errors، وممكن تمسح حاجة برنامج محتاجها.` },
        { lvl: 'فكرة', t: R`لوحة تحكم جهازك`, what: R`منيو ([[Out-GridView -OutputMode Single]] أو أرقام في الترمنال) فيه أوامر انت بتختارها من الوحدة: مواصفات الجهاز، تحميل ملف مضمون، تحديث البرامج، تايمر، قفل الشاشة، قفل الجهاز في معاد. انت اللي بتقرر الأوامر وشكل المنيو.`, done: R`كل اختيار بيشتغل لوحده ويرجعك للمنيو، و Cancel أو 0 بيخرج، والأوامر اللي بتقفل أو بتمسح بتسأل قبلها (MessageBox أو [[-Confirm]]).`, ext: R`خلّي المنيو يتبني من ملف JSON بدل ما يبقى مكتوب في الكود، وزوّد أمر بيعرض آخر ١٠ عمليات من لوج، واعمله اختصار على الـ Desktop بيفتحه في Terminal.`, sol: R`**هتشوف إيه:** منيو بالأرقام، كل اختيار بيشتغل ويرجعك له، و 0 أو Enter فاضي بيخرج، وقفل الشاشة بيسأل قبلها.

ده حل واحد ممكن (الفكرة مفتوحة، انت اللي بتختار الأوامر):

~~~powershell pc-menu.ps1
param([string[]]$Choices)   # للتجربة الأوتوماتيك: لستة اختيارات بدل الكتابة
$items = [ordered]@{
    '1' = @{ Name = 'مواصفات الجهاز'; Run = { Get-CimInstance Win32_OperatingSystem | ForEach-Object { "$($_.Caption) $($_.Version)" } } }
    '2' = @{ Name = 'مساحة الديسكات'; Run = { Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=3' | ForEach-Object { '{0} {1}% free' -f $_.DeviceID, [math]::Round($_.FreeSpace / $_.Size * 100) } } }
    '3' = @{ Name = 'تايمر دقيقة'; Run = { & (Join-Path $PSScriptRoot '..\timer.ps1') -Minutes 1 -Label Break } }
    '4' = @{ Name = 'قفل الشاشة'; Danger = $true; Run = { rundll32.exe user32.dll,LockWorkStation } }
}
$queue = [System.Collections.Queue]::new()
foreach ($c in $Choices) { $queue.Enqueue($c) }
function Read-Choice([string]$prompt) { if ($queue.Count) { $c = $queue.Dequeue(); "$prompt$c" | Write-Host; $c } else { Read-Host $prompt } }
while ($true) {
    Write-Host ''
    foreach ($k in $items.Keys) { Write-Host "  $k) $($items[$k].Name)" }
    Write-Host '  0) خروج'
    $c = Read-Choice 'اختار: '
    if ($c -eq '0' -or [string]::IsNullOrWhiteSpace($c)) { Write-Host 'باي'; break }
    if (-not $items.Contains($c)) { Write-Host "مفيش اختيار '$c'"; continue }
    $it = $items[$c]
    if ($it.Danger) {
        $ans = Read-Choice "متأكد ($($it.Name))؟ y/n: "
        if ($ans -ne 'y') { Write-Host 'اتلغى'; continue }
    }
    try { & $it.Run | Write-Host } catch { Write-Host "فشل: $($_.Exception.Message)" }
}
~~~

**التجربة:** بدل ما أكتب بإيدي، [[-Choices]] بيدّي السكربت الإجابات بالترتيب: [[2]] (الديسكات)، [[9]] (مش موجود)، [[4]] (القفل) ثم [[n]] (لأ)، ثم [[0]].

~~~text الناتج (7.7 و 5.1؛ المنيو بيتكرر قبل كل سؤال، وهنا مكتوب أول مرة بس)

  1) مواصفات الجهاز
  2) مساحة الديسكات
  3) تايمر دقيقة
  4) قفل الشاشة
  0) خروج
اختار: 2
C: 19% free
D: 21% free
E: 1% free
اختار: 9
مفيش اختيار '9'
اختار: 4
متأكد (قفل الشاشة)؟ y/n: n
اتلغى
اختار: 0
باي
~~~

**كل جزء بيعمل إيه:**
- [[$items]] hashtable مرتّب: كل رقم ليه اسم و scriptblock، و [[Danger]] للأوامر اللي محتاجة تأكيد. تزوّد أمر = سطر واحد.
- [[Read-Choice]] بياخد من [[$Choices]] لو فيه، وإلا [[Read-Host]]. ده اللي بيخلّي المنيو يتختبر من غير ما حد يكتب.
- [[$items.Contains($c)]] بيمسك الأرقام الغلط من غير error. و [[try/catch]] حوالين كل أمر بيخلّي أمر فاشل يرجعك للمنيو بدل ما يقفل السكربت.
- قفل الشاشة في التجربة اتسأل عليه واتقال [[n]]، فمتقفلتش. لو قلت [[y]] بيشغّل [[rundll32.exe user32.dll,LockWorkStation]] (من التوثيق).

**فخ تمرير array لسكربت (ظهر في التجربة):** بـ [[pwsh -File .\pc-menu.ps1 -Choices 2,9,4,n,0]] الـ array وصل نص واحد:

~~~text الناتج
اختار: 2,9,4,n,0
مفيش اختيار '2,9,4,n,0'
~~~

مع [[-File]] كل argument بيوصل نص زي ما هو ومبيتفهمش كـ PowerShell. الحل [[-Command "& '.\pc-menu.ps1' -Choices 2, 9, 4, n, 0"]] (ده اللي طلع الناتج الكبير فوق)، أو تشغّله من جوه PowerShell على طول. ولما الـ queue خلص وكان الشل [[-NonInteractive]]، [[Read-Host]] رمى «PowerShell is in NonInteractive mode. Read and Prompt functionality is not available.».

**نسخة النافذة:** بدل اللوب بالأرقام: [[$pick = $items.Values | ForEach-Object { [pscustomobject]$_ } | Out-GridView -OutputMode Single]] وبعدين [[& $pick.Run]]، و Cancel = [[$null]] = خروج (زي drill منيو السكربتات). النافذة من التوثيق.

**الغلطة الشائعة:** أوامر الخطر من غير سؤال، أو سؤال بيقبل أي حاجة غير [[n]] كموافقة. هنا [[y]] بس هي الموافقة، وأي حاجة تانية (حتى Enter) = اتلغى.` },
      ],
      items: [
        {
          cmd: "Get-CimInstance",
          title: "مواصفات جهازك وحالته",
          desc: R`[[Get-CimInstance]] بيسأل ويندوز عن أي معلومة عن الجهاز: نسخة الويندوز، وآخر مرة اشتغل، والبروسيسور، والرام، والبطارية، وكارت الشاشة. ويندوز بيعرض المعلومات دي في «classes» أساميها بتبدأ بـ [[Win32_]]، وكل class بيرجع object بخصائص تختار منها بـ [[Select-Object]].

[[Win32_OperatingSystem]] فيه [[Caption]] اسم الويندوز، و [[Version]]، و [[LastBootUpTime]] آخر تشغيل، و [[TotalVisibleMemorySize]] و [[FreePhysicalMemory]] الرام الكلية والفاضية بالكيلوبايت. الجيجا = 1048576 كيلوبايت، وده نفس رقم [[1MB]] في PowerShell، فالقسمة على [[1MB]] بتطلّعهم جيجا. والطرح [[(Get-Date) - ...]] بين تاريخين بيرجع مدة (TimeSpan)، فده الـ uptime: الجهاز شغال بقاله قد إيه. و [[Win32_Processor]] البروسيسور وعدد الـ cores، و [[Win32_Battery]] نسبة الشحن وحالة البطارية.

[[@{ n = "RAM_GB"; e = { ... } }]] اسمها calculated property: عمود جديد [[n]] اسمه و [[e]] كود بيحسب قيمته، و [[$_]] جواه هو الـ object الحالي. و [[[math]::Round(x, 1)]] تقريب لرقم واحد بعد العلامة. وآخر سطرين: [[powercfg /batteryreport]] بيعمل تقرير HTML عن البطارية (السعة الأصلية والسعة دلوقتي وتاريخ الاستخدام)، و [[/output]] مكان الملف، و [[ii]] بيفتحه في المتصفح.

ده ويندوز بس، وشغال في 5.1 و 7. ولو شفت في شرح قديم [[Get-WmiObject]]، ده الأمر القديم اللي مش جزء من PowerShell 7 (لو ناديته هناك بيتحمّل من 5.1 بالـ compatibility، §١٠)، و [[Get-CimInstance]] بديله في الاتنين.`,
          example: R`Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, LastBootUpTime
(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-CimInstance Win32_OperatingSystem | Select-Object @{ n = "RAM_GB"; e = { [math]::Round($_.TotalVisibleMemorySize / 1MB, 1) } }, @{ n = "FreeGB"; e = { [math]::Round($_.FreePhysicalMemory / 1MB, 1) } }
Get-CimInstance Win32_Battery | Select-Object EstimatedChargeRemaining, BatteryStatus
powercfg /batteryreport /output "$env:TEMP\battery.html"
ii "$env:TEMP\battery.html"`,
          try: R`اعرف الجهاز شغال بقاله كام يوم من غير restart، وطلّع تقرير البطارية وقارن DESIGN CAPACITY بـ FULL CHARGE CAPACITY.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-CimInstance Win32_ComputerSystem | Select-Object Manufacturer, Model, @{ n = "RAM_GB"; e = { [math]::Round($_.TotalPhysicalMemory / 1GB, 1) } }]]`, done: R`الشركة والموديل هما نفس اللي في Settings ← System ← About، والرام قريب من الرقم اللي هناك (أقل شوية، لأن جزء منه محجوز لكارت الشاشة أو الـ BIOS).`, sol: R`~~~powershell
Get-CimInstance Win32_ComputerSystem |
    Select-Object Manufacturer, Model, @{ n = "RAM_GB"; e = { [math]::Round($_.TotalPhysicalMemory / 1GB, 1) } }
~~~

~~~text الناتج (7.7 و 5.1؛ اسم الشركة والموديل متغيّرين)
Manufacturer Model      RAM_GB
------------ -----      ------
LabVendor    LabBook 14   31.4
~~~

ولمقارنة الرام بالرقم اللي في Settings:

~~~powershell
[math]::Round(((Get-CimInstance Win32_PhysicalMemory | Measure-Object Capacity -Sum).Sum / 1GB), 1)
~~~

~~~text الناتج
32
~~~

**ليه 31.4 مش 32:** [[TotalPhysicalMemory]] هو الرام اللي ويندوز يقدر يستخدمه، و [[Win32_PhysicalMemory]] بيعدّ شرايح الرام نفسها (٣٢). الفرق محجوز لكارت الشاشة المدمج والـ firmware، وده نفس الفرق اللي بتشوفه في Settings ← System ← About (المكتوب جنب الرام «usable»).

**[[@{ n = ...; e = { ... } }]]:** عمود محسوب: [[n]] اسمه و [[e]] scriptblock بيتحسب لكل صف. [[/ 1GB]] بيحوّل البايتات لجيجا (1GB في PowerShell = 1073741824).

**الغلطة الشائعة:** [[Get-WmiObject]] من شروحات قديمة: مش جزء من PowerShell 7، وفيه بيشتغل بس عن طريق جلسة 5.1 في الخلفية وبيرجّع نسخ من غير methods (§١٠). [[Get-CimInstance]] شغال في الاتنين.` },
            { lvl: 'تطبيق', t: R`نسبة الفاضي في كل درايف ثابت: [[Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"]] وحسبة [[FreeSpace / Size * 100]]، واطبع بالأصفر أي درايف أقل من 15٪.`, done: R`سطر لكل درايف بالحرف والنسبة، والأرقام قريبة من اللي في This PC. ولو غيّرت الحد مؤقتًا لـ 99 كل الدرايفات بتطلع بالأصفر، فتعرف إن الشرط شغال.`, sol: R`~~~powershell
$limit = 15
foreach ($d in Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3") {
    $pct = [math]::Round($d.FreeSpace / $d.Size * 100, 1)
    $line = '{0} {1}% free' -f $d.DeviceID, $pct
    if ($pct -lt $limit) { Write-Host $line -ForegroundColor Yellow } else { Write-Host $line }
}
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ E: هو اللي بالأصفر)
C: 19.5% free
D: 21.1% free
E: 1% free
~~~

ولما غيّرت [[$limit = 99]] التلاتة طلعوا بالأصفر (في التجربة اتطبعت علامة [[YELLOW]] جنب كل سطر بدل اللون عشان الناتج اتحفظ في ملف).

**ليه:** [[-Filter "DriveType=3"]] بيجيب الديسكات الثابتة بس (٢ فلاشة، ٤ شبكة، ٥ CD). الفلتر بيتنفّذ جوه WMI نفسه، فأسرع من [[Where-Object]] بعدين. [[FreeSpace / Size * 100]] النسبة، و [[[math]::Round(..., 1)]] رقم عشري واحد.

**ليه تجرّب بـ 99:** شرط مبيتحققش أبدًا على جهازك شكله زي شرط بايظ. تغيير الحد مؤقتًا بيثبت إن فرع الأصفر شغال فعلًا.

**الغلطة الشائعة:** [[Write-Host]] بالألوان وانت عايز الناتج يتحفظ في ملف أو يروح لأمر تاني: Write-Host للشاشة بس. لو محتاج الاتنين، رجّع objects وخلّي اللون في سكربت العرض.` },
            { lvl: 'تحدي', t: R`[[sysinfo.ps1]] بيجمع في object واحد: اسم الويندوز ونسخته، والأيام من آخر boot، والبروسيسور، والرام، والدرايفات (array من objects)، والبطارية، ويحفظه [[sysinfo.json]] بـ [[ConvertTo-Json -Depth 3]].`, done: R`[[Get-Content sysinfo.json -Raw | ConvertFrom-Json]] بيرجّعه من غير error، والدرايفات array حتى لو عندك درايف واحد، وعلى ديسكتوب من غير بطارية الخانة [[null]] مش error ولا السكربت وقف.`, sol: R`~~~powershell sysinfo.ps1
$os = Get-CimInstance Win32_OperatingSystem
$cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
$bat = Get-CimInstance Win32_Battery -ErrorAction SilentlyContinue | Select-Object -First 1
$info = [pscustomobject]@{
    OS         = $os.Caption
    Version    = $os.Version
    UptimeDays = [math]::Round(((Get-Date) - $os.LastBootUpTime).TotalDays, 1)
    CPU        = $cpu.Name.Trim()
    RAM_GB     = [math]::Round($os.TotalVisibleMemorySize / 1MB, 1)
    Drives     = @(Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3" | ForEach-Object {
        [pscustomobject]@{ Drive = $_.DeviceID; SizeGB = [math]::Round($_.Size / 1GB); FreePct = [math]::Round($_.FreeSpace / $_.Size * 100) }
    })
    Battery    = if ($bat) { [pscustomobject]@{ Charge = $bat.EstimatedChargeRemaining; Status = $bat.BatteryStatus } } else { $null }
}
$info | ConvertTo-Json -Depth 3 | Set-Content (Join-Path $PSScriptRoot 'sysinfo.json') -Encoding utf8
~~~

~~~text الناتج (7.7 و 5.1)
> .\sysinfo.ps1
> $j = Get-Content sysinfo.json -Raw | ConvertFrom-Json
> $j.PSObject.Properties.Name -join ','
OS,Version,UptimeDays,CPU,RAM_GB,Drives,Battery
> $j.Drives -is [array]; @($j.Drives).Count
True
3
~~~

جهاز التجربة لابتوب فالبطارية object. حالة الديسكتوب اتجرّبت بـ object فيه [[Battery = $null]] ودرايف واحد:

~~~text الناتج
> [pscustomobject]@{ Battery = $null; Drives = @([pscustomobject]@{ Drive = 'C:' }) } | ConvertTo-Json -Depth 3 -Compress
{"Battery":null,"Drives":[{"Drive":"C:"}]}
~~~

**ليه:** [[-ErrorAction SilentlyContinue]] على [[Win32_Battery]] و [[if ($bat) ... else { $null }]] بيخلّوا الديسكتوب يكتب [[null]] بدل ما السكربت يقع. [[@(...)]] حوالين الدرايفات بيضمن array حتى لو درايف واحد. [[TotalVisibleMemorySize]] بالكيلوبايت، فـ [[/ 1MB]] بيدّي جيجا. و [[-Depth 3]] عشان الدرايفات (عمق ٢) وخصايصها تتكتب.

**الغلطة الشائعة:** [[Drives = Get-CimInstance ... | ForEach-Object {...}]] من غير [[@()]]: على جهاز فيه درايف واحد هيبقى object مش array، وأي حد بيعمل loop على [[Drives]] في JSON هيتلخبط.` },
          ],
          deep: {
            why: R`«الجهاز ده فيه رام كام؟ البروسيسور إيه؟ البطارية حالتها إيه؟ آخر restart إمتى؟» أسئلة بتتسأل في الدعم الفني، وقبل ما تسطّب برنامج تقيل، ولما تشتري لابتوب مستعمل. بدل ما تلف في Settings و Task Manager و Device Manager، كله من مكان واحد وتقدر تحفظه في ملف أو تبعته.`,
            how: R`CIM (و WMI قبله) نظام في ويندوز بيعرض كل حاجة عن الجهاز كـ classes. [[Get-CimClass Win32_*]] بيعرض الأسامي (مئات)، وأشهرها: [[Win32_ComputerSystem]] (الشركة والموديل والرام الكلية بالبايت)، و [[Win32_LogicalDisk]] (الديسكات، شوف disk-report.ps1)، و [[Win32_VideoController]] (كارت الشاشة ونسخة الدرايفر)، و [[Win32_BIOS]] (نسخة الـ BIOS والـ serial number).

[[Get-CimInstance Win32_Processor | Select-Object *]] بيعرض كل الخصائص لو مش عارف اسم اللي عايزه. و [[-Filter "DriveType=3"]] بيفلتر عند ويندوز نفسه قبل ما الناتج يوصلك، وده أسرع من [[Where-Object]] بعدها.

الوحدات بتختلف من class للتاني، وده أكتر حاجة بتلخبط: [[Win32_OperatingSystem]] الرام فيه بالكيلوبايت، و [[TotalPhysicalMemory]] في [[Win32_ComputerSystem]] بالبايت (فتقسم على [[1GB]]). والرقمين ممكن يختلفوا شوية، لأن الأول الرام اللي ويندوز شايفها بعد ما كارت الشاشة المدمج ياخد نصيبه.

[[BatteryStatus]] أرقام: [[1]] شغال على البطارية، و [[2]] على الكهربا (مش لازم بيشحن)، و [[6]] بيشحن. و [[Get-ComputerInfo]] بيرجع حاجات كتير مرة واحدة بس بياخد ثواني، فاستخدمه لما تحتاج صورة كاملة.`,
            when: R`لما تحتاج مواصفات الجهاز بسرعة أو تحطها في تقرير، أو قبل ما تشتري لابتوب مستعمل (تقرير البطارية بيقولك فاضل فيها كام في المية من سعتها)، أو في سكربت بيقرر حاجة حسب الرام أو نوع الجهاز.`,
            mistakes: R`تقسم [[TotalVisibleMemorySize]] على [[1GB]] فيطلع رقم صغير جدًا، لأنه أصلًا بالكيلوبايت. أو تستخدم [[Get-WmiObject]] من شرح قديم في PowerShell 7 فيشتغل من جلسة 5.1 في الخلفية ويرجّع objects من غير methods، و [[.Terminate()]] تفشل. أو تصدّق [[EstimatedRunTime]] والجهاز على الشاحن (بيطلع رقم ضخم معناه «مش معروف»). أو تبعت ناتج [[Win32_BIOS]] لحد وفيه الـ serial number بتاع جهازك.`
          },
          teach: R`## الفكرة: نسأل ويندوز عن الجهاز

ويندوز شايل كل معلومة عن الجهاز في «classes» أساميها بتبدأ بـ [[Win32_]]: واحد للويندوز نفسه، وواحد للبروسيسور، وواحد للبطارية. و [[Get-CimInstance]] بيجيب الـ object بتاع الـ class، و [[Select-Object]] بيختار منه الخانات اللي عايزها. كل الأوامر اتشغّلت على لابتوب ويندوز 11 في PowerShell 7.6 (و 5.1 نفس الناتج).

---

## ١. نسخة الويندوز وآخر تشغيل

~~~powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, LastBootUpTime
~~~

~~~text الناتج
Caption        : Microsoft Windows 11 Home Single Language
Version        : 10.0.26300
LastBootUpTime : 10/6/2026 9:23:44 AM
~~~

- [[Win32_OperatingSystem]] الـ class بتاع نظام التشغيل.
- [[Caption]] الاسم، و [[Version]] رقم النسخة (ويندوز 11 لسه بيقول 10.0، والرقم التالت هو الـ build)، و [[LastBootUpTime]] آخر مرة الجهاز اشتغل.

---

## ٢. الجهاز شغال بقاله قد إيه (uptime)

~~~powershell
(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime
~~~

من جوه لبرة:

1. [[(Get-CimInstance Win32_OperatingSystem)]] الأقواس بتنفّذ الأمر الأول، و [[.LastBootUpTime]] بتاخد منه خانة واحدة: تاريخ.
2. [[(Get-Date)]] التاريخ والساعة دلوقتي.
3. [[-]] بين تاريخين بيرجّع **مدة** مش تاريخ، ونوعها [[TimeSpan]] (جربت [[.GetType().Name]]).

~~~text الناتج (مختصر)
Days       : 0
Hours      : 0
Minutes    : 44
TotalHours : 0.733608503777778
~~~

[[Days]] و [[Hours]] و [[Minutes]] أجزاء المدة، و [[TotalHours]] المدة كلها بالساعات. يعني الجهاز ده اشتغل من 44 دقيقة.

---

## ٣. البروسيسور

~~~powershell
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
~~~

~~~text الناتج
Name                      : AMD Ryzen 9 5900HX with Radeon Graphics
NumberOfCores             : 8
NumberOfLogicalProcessors : 16
~~~

[[NumberOfCores]] الـ cores الحقيقية، و [[NumberOfLogicalProcessors]] اللي ويندوز شايفها: كل core بيشغّل two threads (SMT في AMD و Hyper-Threading في Intel)، فـ 8 بقوا 16.

---

## ٤. الرام بالجيجا: calculated properties

~~~powershell
Get-CimInstance Win32_OperatingSystem | Select-Object @{ n = "RAM_GB"; e = { [math]::Round($_.TotalVisibleMemorySize / 1MB, 1) } }, @{ n = "FreeGB"; e = { [math]::Round($_.FreePhysicalMemory / 1MB, 1) } }
~~~

### الأرقام الخام

~~~text TotalVisibleMemorySize و FreePhysicalMemory و 1MB
32947100
9156848
1048576
~~~

الخانتين دول **بالكيلوبايت**. والجيجا = 1024 × 1024 كيلوبايت = 1048576، وده بالظبط الرقم اللي PowerShell شايله في [[1MB]]. فالقسمة على [[1MB]] بتحوّل الكيلوبايت لجيجا (مش ميجا، خلي بالك).

### الـ calculated property

[[@{ n = "RAM_GB"; e = { ... } }]] hashtable بيعرّف عمود جديد:

| الحتة | معناها |
|---|---|
| [[n]] | name: اسم العمود |
| [[e]] | expression: كود بيحسب القيمة |
| [[$_]] | جوه الكود: الـ object الحالي (نظام التشغيل) |
| [[[math]::Round(x, 1)]] | قرّب لرقم واحد بعد العلامة |

والعمودين مفصولين بفاصلة.

~~~text الناتج
RAM_GB FreeGB
------ ------
  31.40   8.70
~~~

القيمة نفسها 31.4، والجدول في PowerShell 7 بيعرضها بخانتين بعد العلامة لما العمود كله كسور (في 5.1 بتظهر 31.4). و 31.4 جيجا مش 32، لأن كارت الشاشة المدمج في البروسيسور واخد نصيبه من الرام.

---

## ٥. البطارية

~~~powershell
Get-CimInstance Win32_Battery | Select-Object EstimatedChargeRemaining, BatteryStatus
~~~

~~~text الناتج
EstimatedChargeRemaining : 65
BatteryStatus            : 2
~~~

[[EstimatedChargeRemaining]] نسبة الشحن (65٪)، و [[BatteryStatus]] رقم: [[1]] على البطارية، و [[2]] على الكهربا، و [[6]] بيشحن. على ديسكتوب مفيش بطارية فالأمر مش بيطبع حاجة.

---

## ٦. تقرير البطارية

~~~powershell
powercfg /batteryreport /output "$env:TEMP\battery.html"
ii "$env:TEMP\battery.html"
~~~

- [[powercfg]] برنامج ويندوز لإعدادات الطاقة، و [[/batteryreport]] اعمل تقرير، و [[/output]] فين.
- [[$env:TEMP]] فولدر الملفات المؤقتة (متغير بيئة).
- [[ii]] اختصار [[Invoke-Item]]: افتح الملف بالبرنامج الافتراضي (المتصفح).

~~~text الناتج (من غير أدمن)
Battery life report saved to file path C:\...\battery.html.
~~~

جوه التقرير قارن [[DESIGN CAPACITY]] (السعة وهي جديدة) بـ [[FULL CHARGE CAPACITY]] (السعة دلوقتي).

---

## ٧. اسأل بلغة الاستعلام: WQL و [[-Filter]]

[[Get-CimInstance]] بيقبل سؤال بلغة شبه SQL اسمها **WQL**، والفلترة بتحصل جوه ويندوز قبل ما النتايج توصلك، فأسرع من [[Where-Object]] بعدين.

~~~powershell
(Get-CimInstance -Query "SELECT * FROM Win32_Process WHERE Name = 'pwsh.exe' OR Name = 'powershell.exe'" | Measure-Object).Count -ge 1
Get-CimInstance -Query "SELECT Name, ProcessId FROM Win32_Process WHERE ProcessId = $PID" | ForEach-Object Name
Get-CimInstance Win32_Process -Filter "ProcessId = $PID" | ForEach-Object Name
Get-CimInstance Win32_Service -Filter "Name LIKE 'Win%' AND State = 'Running'" | Select-Object -First 1 -ExpandProperty Name
try { Get-CimInstance -Query "SELECT * FROM Win32_Process WHERE Name == 'x'" -ErrorAction Stop } catch { $_.Exception.Message.Trim() }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True
pwsh.exe
pwsh.exe
WinDefend
The query is not valid for the specified query language.
~~~

في Windows PowerShell 5.1 السطرين التاني والتالت [[powershell.exe]]، وآخر سطر [[Invalid query]].

| الجزء | WQL بيقول |
|---|---|
| [[SELECT * FROM Win32_Process]] | هات كل الخصايص من الـ class ده. [[SELECT Name, ProcessId]] يجيب الخصايص دي بس |
| [[WHERE Name = 'pwsh.exe']] | المساواة بـ [[=]] واحدة، والنص بين [[' ']] |
| [[LIKE 'Win%']] | [[%]] أي حروف (زي [[*]] في PowerShell) و [[_]] حرف واحد |
| [[AND]] و [[OR]] | زي [[-and]] و [[-or]] |
| [[-Filter "..."]] | جزء الـ [[WHERE]] بس، والـ class في parameter لوحده: الأسهل في الاستعمال اليومي |
| [[==]] | مش WQL: الخطأ اللي في آخر سطر |

الفخ اللي بيوقع ناس كتير: [[-Filter "Name = pwsh.exe"]] من غير [[' ']] غلط، و [[-eq]] جوه الـ filter غلط. الـ filter بيتبعت لويندوز زي ما هو، فلازم يبقى WQL مش PowerShell.

---

## ٨. الوقت: [[Get-Uptime]] و [[New-TimeSpan]] و [[Get-TimeZone]] و [[Get-Culture]] و [[Get-Random]]

~~~powershell
(Get-Uptime).GetType().Name
(Get-Uptime -Since) -lt (Get-Date)
(Get-TimeZone -ListAvailable).Count -gt 100
$utc = Get-TimeZone -Id 'UTC'
"$($utc.Id) offset=$($utc.BaseUtcOffset)"
$d = [datetime]'2026-12-24 18:30'
$d.ToString('D', (Get-Culture -Name ar-EG))
$d.ToString('D', (Get-Culture -Name en-US))
$span = New-TimeSpan -Start '2026-12-24 08:00' -End '2026-12-24 17:45'
"$($span.Hours)h $($span.Minutes)m total=$($span.TotalMinutes)"
(New-TimeSpan -Days 1 -Hours 2).TotalHours
$r = Get-Random -Minimum 1 -Maximum 7
$r -ge 1 -and $r -le 6
(Get-Random -InputObject 'a', 'b', 'c' -Count 3 | Sort-Object) -join ','
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
TimeSpan
True
True
UTC offset=00:00:00
الخميس، 24 ديسمبر 2026
Thursday, December 24, 2026
9h 45m total=585
26
True
a,b,c
~~~

| الأمر | بيرجّع | ملاحظة |
|---|---|---|
| [[Get-Uptime]] | [[TimeSpan]]: الجهاز شغّال بقاله قد إيه. و [[-Since]] وقت آخر تشغيل كـ [[DateTime]] | 7 بس. في 5.1: [[(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime]] (§٢) |
| [[New-TimeSpan -Start -End]] | المدة بين وقتين | [[Hours]] و [[Minutes]] أجزاء، و [[TotalMinutes]] المدة كلها بالدقايق ([[585]]) |
| [[New-TimeSpan -Days 1 -Hours 2]] | مدة تبنيها بنفسك | [[TotalHours]] = [[26]] |
| [[Get-TimeZone]] | المنطقة الزمنية للجهاز، و [[-ListAvailable]] كل المناطق، و [[-Id]] واحدة بالاسم | تغييرها بـ [[Set-TimeZone]] بيغيّر إعداد الجهاز كله، فمااتشغّلش هنا |
| [[Get-Culture]] | لغة وتنسيق اليوزر (التاريخ والأرقام) | [[-Name ar-EG]] يجيب أي ثقافة (7 بس)، فنفس التاريخ اتكتب بالعربي وبالإنجليزي |
| [[Get-Random]] | رقم عشوائي، و [[-Maximum]] **مش داخل** في الرينج | [[1..6]] زي زهر الطاولة. و [[-InputObject -Count]] يختار من لستة من غير تكرار |

في Windows PowerShell 5.1 السطرين الأولانين بيقولوا [[The term 'Get-Uptime' is not recognized]]، و [[Get-Culture -Name]] بيقول [[A parameter cannot be found that matches parameter name 'Name'.]]؛ البديل هناك [[[cultureinfo]'ar-EG']]، وطلّع [[24 ديسمبر, 2026]] (بيانات اللغات في .NET Framework أقدم من 7). والباقي زي ما هو.

---

## ٩. أبعد من القراية: [[Get-CimClass]] و [[Invoke-CimMethod]] و [[Get-HotFix]] و [[Get-ComputerInfo]]

~~~powershell
(Get-HotFix | Measure-Object).Count -gt 0
(Get-HotFix | Select-Object -First 1).PSObject.Properties.Name -contains 'HotFixID'
$ci = Get-ComputerInfo -Property OsArchitecture, OsType, CsNumberOfLogicalProcessors
"$($ci.OsArchitecture) $($ci.OsType) cpus>0=$($ci.CsNumberOfLogicalProcessors -gt 0)"
(Get-CimClass -ClassName Win32_Process).CimClassMethods.Name -join ', '
(Get-CimClass -ClassName Win32_Process).CimClassMethods['Create'].Parameters.Name -join ', '
(Get-CimClass -ClassName Win32_Bat*).CimClassName -join ', '
$res = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = 'cmd.exe /c exit 0' }
"ReturnValue=$($res.ReturnValue) pid>0=$($res.ProcessId -gt 0)"
Stop-Computer -WhatIf
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1 (نفس السطور، واسم الجهاز في آخر سطر اتغيّر)
True
True
64-bit WINNT cpus>0=True
Create, Terminate, GetOwner, GetOwnerSid, SetPriority, AttachDebugger, GetAvailableVirtualSize
CommandLine, CurrentDirectory, ProcessStartupInformation, ProcessId
Win32_Battery
ReturnValue=0 pid>0=True
What if: Performing the operation "Stop-Computer" on target "localhost (LAB-PC)".
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Get-HotFix]] | تحديثات ويندوز المتسطّبة: [[HotFixID]] (رقم KB) و [[InstalledOn]]. مفيد تسأل «التحديث الفلاني نزل؟»: [[Get-HotFix -Id KB5000000]] |
| [[Get-ComputerInfo]] | تقرير كبير عن الجهاز والويندوز بخصايص كتير. [[-Property]] بيجيب اللي انت عايزه بس |
| [[Get-CimClass]] | يوصف الـ class نفسه: خصايصه و **methods** بتاعته وكل method بتاخد إيه. وبيقبل [[*]] |
| [[Invoke-CimMethod]] | ينادي method من دول. [[Create]] شغّلت [[cmd.exe /c exit 0]] (بيقفل لوحده)، و [[ReturnValue=0]] معناها نجح |
| [[Stop-Computer -WhatIf]] | بيقفل الجهاز. [[-WhatIf]] قال بس هيعمل إيه ومقفلش حاجة. و [[Restart-Computer]] أخوه للـ restart |

**[[ReturnValue]] مش استثناء:** لو [[Create]] فشلت [[Invoke-CimMethod]] مش بيرمي خطأ، بيرجّع رقم غير الصفر. جربنا [[CommandLine = 'C:\nope\missing.exe']] ورجع [[9]] (يعني المسار مش موجود) في 7.7 و 5.1 من غير ولا رسالة. افحصه دايمًا.

---

## ١٠. الأمر القديم: [[Get-WmiObject]]

هتلاقي [[Get-WmiObject]] في سكربتات قديمة كتير. هو اللي كان قبل [[Get-CimInstance]]، وجزء من Windows PowerShell 5.1 بس:

~~~powershell
(Get-WmiObject -Class Win32_OperatingSystem).GetType().Name
(Get-WmiObject -Class Win32_OperatingSystem).OSArchitecture
(Get-WmiObject -Query "SELECT * FROM Win32_Process WHERE ProcessId = $PID").Name
(Get-Command Get-WmiObject).Source
~~~

~~~text اتشغّل فعلًا · Windows PowerShell 5.1
ManagementObject
64-bit
powershell.exe
Microsoft.PowerShell.Management
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
PSObject
64-bit
pwsh.exe
Microsoft.PowerShell.Management
~~~

المفاجأة إنه اشتغل في 7.7 كمان، بس النوع [[PSObject]] مش [[ManagementObject]]. تشغيل تاني في 7.7 وضّح السبب: [[(Get-PSSession).Count]] كان [[0]] قبل النداء، وبعده [[Get-PSSession]] طلّع [[WinPSCompatSession Opened]]، و [[(Get-Command Get-WmiObject).CommandType]] بقى [[Function]]. يعني PowerShell 7 مالقاش الأمر، فحمّل [[Microsoft.PowerShell.Management]] بتاع 5.1 في جلسة في الخلفية (زي [[-UseWindowsPowerShell]] في درس «Import-Module»)، والنتيجة رجعت **نسخة** من غير methods.

| القديم ([[Get-WmiObject]]) | الجديد ([[Get-CimInstance]]) |
|---|---|
| [[-Class Win32_OperatingSystem]]: اسم الـ parameter القديم | [[-ClassName Win32_OperatingSystem]]: نفس الـ class بالظبط، الاسم بس اتغيّر |
| بيرجّع objects حية فيها methods تناديها على طول: [[$o.Terminate()]] | بيرجّع بيانات بس، والـ methods بتتنادى بـ [[Invoke-CimMethod]] (§٩) |
| DCOM للأجهزة التانية (بيتقفل في الـ firewall كتير) | WS-Man، أو DCOM بـ [[New-CimSessionOption -Protocol Dcom]] |
| موجود في Windows PowerShell 5.1 بس (وفي 7 عن طريق الـ compatibility زي ما شفنا) | موجود في 5.1 و 7 من غير أي لفّة |

في كود جديد استخدم [[Get-CimInstance]] دايمًا. ولو بتحوّل سكربت قديم: [[Get-WmiObject Win32_X -Filter ...]] تبقى [[Get-CimInstance Win32_X -Filter ...]] بنفس الـ WQL.

---

## ١١. parameters الـ CIM: الخصائص اللي تجيبها، والـ namespace، وجهاز تاني

~~~powershell
(Get-CimInstance -ClassName Win32_OperatingSystem).Caption -like 'Microsoft Windows*'
$p = Get-CimInstance -ClassName Win32_Process -Filter "ProcessId = $PID" -Property Name, ProcessId
"$($p.Name) $($null -eq $p.CommandLine)"
$k = Get-CimInstance -ClassName Win32_Service -KeyOnly | Select-Object -First 1
"$($null -ne $k.Name) $($null -eq $k.State)"
@(Get-CimInstance -Query "SELECT Name FROM Win32_Service WHERE StartMode = 'Disabled'").Count -ge 0
@(Get-CimInstance -Namespace root/StandardCimv2 -ClassName MSFT_NetAdapter).Count -ge 1
try { Get-CimInstance -ClassName Win32_BIOS -ComputerName localhost -ErrorAction Stop | Out-Null; 'ok' } catch { $_.Exception.Message.Split("$__btn")[0] }
$s = New-CimSession -ComputerName localhost -SessionOption (New-CimSessionOption -Protocol Dcom) -ErrorAction SilentlyContinue
if ($s) { (Get-CimInstance -CimSession $s -ClassName Win32_OperatingSystem).CSName -ne $null; Remove-CimSession $s } else { 'no session' }
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
True
pwsh.exe True
True True
True
True
The client cannot connect to the destination specified in the request. Verify that the service on the destination is running and is accepting requests. Consult the logs and documentation for the WS-Management service running on the destination, most commonly IIS or WinRM. If the destination is the WinRM service, run the following command on the destination to analyze and configure the WinRM service: "winrm quickconfig".
True
~~~

Windows PowerShell 5.1 نفس السطور (بس [[powershell.exe]] بدل [[pwsh.exe]]).

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Get-CimInstance -ClassName Win32_OperatingSystem]] | الـ class اللي هتقرا منه. ده اللي بيتملي في [[Get-CimInstance Win32_OperatingSystem]] | كل مرة تستخدم الأمر. اكتب الاسم صريح في السكربتات عشان اللي يقرا يفهم كل قيمة رايحة فين |
| [[Get-CimInstance -Property Name, ProcessId]] | بيجيب الخصائص دي بس من WMI، والباقي بيرجع فاضي ([[CommandLine]] طلع [[$null]]). أسرع مع classes تقيلة | لما محتاج خاصيتين من class فيه 50، خصوصًا على جهاز بعيد |
| [[Get-CimInstance -KeyOnly]] | المفاتيح بس (الخصائص اللي بتعرّف كل عنصر، زي [[Name]] في الخدمات)، والباقي فاضي ([[State]] طلع [[$null]]) | تجيب لستة أسماء بسرعة وبعدين تقرا التفاصيل لعنصر واحد |
| [[Get-CimInstance -Query "SELECT ..."]] | استعلام WQL كامل بدل [[-ClassName]] و [[-Filter]] (شوف قسم WQL فوق) | شروط معقدة أو استعلام جاهز من مقال أو سكربت قديم |
| [[Get-CimInstance -Namespace root/StandardCimv2]] | الـ namespace اللي فيه الـ class. الافتراضي [[root/cimv2]]، وكروت الشبكة الحديثة ([[MSFT_NetAdapter]]) في [[root/StandardCimv2]] | class مش لاقيه: [[Get-CimInstance -ClassName MSFT_NetAdapter]] من غير namespace طلع [[The specified Class does not exist.]] في 7.7 و [[Invalid class]] في 5.1، والسبب إنه في namespace تاني |
| [[Get-CimInstance -ComputerName localhost]] | بيقرا من جهاز تاني عن طريق WinRM. حتى مع [[localhost]] الاسم ده بيعدّي على WinRM، وهو واقف على الجهاز ده، فطلع الخطأ اللي فوق | أجهزة شركة عليها WinRM شغال |
| [[Get-CimInstance -CimSession $s]] | بيستخدم جلسة جاهزة. الجلسة هنا اتعملت بـ [[New-CimSession -SessionOption (New-CimSessionOption -Protocol Dcom)]]، و DCOM اشتغل مع إن WinRM واقف | استعلامات كتير على نفس الجهاز البعيد (جلسة واحدة أسرع من اتصال لكل أمر)، أو أجهزة قديمة مفيهاش WinRM |

[[Remove-CimSession $s]] في الآخر بيقفل الجلسة. الجلسات المفتوحة بتفضل ماسكة اتصال لحد ما تقفلها أو تقفل PowerShell.

---

## الخلاصة

| عايز | الـ class | الخانات |
|---|---|---|
| الويندوز وآخر تشغيل | [[Win32_OperatingSystem]] | [[Caption]] و [[Version]] و [[LastBootUpTime]] |
| الرام (بالكيلوبايت) | [[Win32_OperatingSystem]] | [[TotalVisibleMemorySize]] و [[FreePhysicalMemory]] |
| البروسيسور | [[Win32_Processor]] | [[Name]] و [[NumberOfCores]] و [[NumberOfLogicalProcessors]] |
| البطارية | [[Win32_Battery]] | [[EstimatedChargeRemaining]] و [[BatteryStatus]] |

والـ uptime = [[(Get-Date) - LastBootUpTime]]، وكيلوبايت ÷ [[1MB]] = جيجا.`,
          lines: [
            "اسم الويندوز ونسخته وآخر مرة اشتغل.",
            "الـ uptime: دلوقتي ناقص وقت التشغيل = مدة (TimeSpan).",
            "اسم البروسيسور، وعدد الـ cores الحقيقية، وعدد الـ threads.",
            "الرام الكلية والفاضية بالجيجا في عمودين محسوبين (الأصل بالكيلوبايت).",
            "نسبة شحن البطارية وحالتها (2 = على الكهربا).",
            "اعمل تقرير HTML عن البطارية في فولدر TEMP.",
            "افتح التقرير في المتصفح."
          ],
          sol: R`[[(Get-Date) - (Get-CimInstance Win32_OperatingSystem).LastBootUpTime]] بيطلع TimeSpan: جربتها فطلع [[Days : 1]] و [[Hours : 16]] و [[Minutes : 47]] وتحتهم خصائص Total كتير. ولو عايزه سطر واحد: [[((Get-Date) - $os.LastBootUpTime).ToString("d\.hh\:mm")]] طلع [[1.16:47]] (يوم و 16 ساعة و 47 دقيقة). ولو الرقم أيام كتير والجهاز تقيل، restart ساعات بيحل.

و [[Win32_Battery]] طلع [[EstimatedChargeRemaining : 61]] و [[BatteryStatus : 2]] (على الكهربا)، و [[EstimatedRunTime]] طلع [[71582788]] وده معناه «مش معروف» مش دقايق بجد. على جهاز ديسكتوب مفيش بطارية فمش هيطلع حاجة خالص. وتقرير البطارية اتعمل من غير أدمن وطبع [[Battery life report saved to file path ...battery.html.]]، وجواه [[DESIGN CAPACITY 90,005 mWh]] و [[FULL CHARGE CAPACITY 51,291 mWh]]، يعني البطارية دي بتشيل حوالي 57% من سعتها الأصلية.`,
          solCode: R`$os = Get-CimInstance Win32_OperatingSystem
((Get-Date) - $os.LastBootUpTime).ToString("d\.hh\:mm")
powercfg /batteryreport /output "$env:TEMP\battery.html"
ii "$env:TEMP\battery.html"`
        },
        {
          cmd: "Set-Clipboard / Get-Clipboard",
          title: "انسخ ناتج أي أمر للحافظة",
          desc: R`[[Set-Clipboard]] بيحط أي نص في الحافظة (clipboard) كأنك عملت Ctrl+C، و [[Get-Clipboard]] بيقرا اللي فيها كأنك عملت Ctrl+V، فتنقل ناتج أمر لإيميل أو شات أو ملف من غير ما تحدده بالماوس. زي [[pbcopy]] و [[pbpaste]] في الماك و [[clip]] في CMD، واختصاراتهم في PowerShell 7 [[scb]] و [[gcb]].

[[(Get-Location).Path]] مسار الفولدر الحالي كنص. و [[Get-Content $HOME\.ssh\id_ed25519.pub]] بيقرا الـ SSH public key بتاعك عشان تلزقه في GitHub. ولما تبعت objects (جدول) لازم [[Out-String]] الأول: بيحوّل الجدول لنفس النص اللي بتشوفه على الشاشة، ومن غيره الحافظة هيتحط فيها حاجة زي [[@{Name=chrome; Id=1234}]]. و [[WS]] اختصار [[WorkingSet]] (الرام اللي العملية ماسكاها).

[[Get-Clipboard]] بيرجع كل سطر لوحده (array)، و [[-Raw]] بيرجع النص كله حتة واحدة، وده اللي محتاجه مع [[Measure-Object -Line -Word -Character]] (عدد السطور والكلمات والحروف). وآخر سطر بيقرا اللي في الحافظة، ويرتبه ويشيل المكرر بـ [[Sort-Object -Unique]]، ويرجّعه الحافظة: انسخ لستة إيميلات أو أسامي من أي مكان، شغّل السطر، والصق.

في PowerShell 7 الأوامر دي نص بس، و [[-Append]] بيزوّد سطر على اللي موجود بدل ما يمسحه. و Windows PowerShell 5.1 فيه [[Get-Clipboard -Format Image]] و [[FileDropList]] (صور وملفات منسوخة)، ودول اتشالوا في 7.`,
          example: R`(Get-Location).Path | Set-Clipboard
Get-Content $HOME\.ssh\id_ed25519.pub | Set-Clipboard
Get-Process | Sort-Object WS -Descending | Select-Object -First 5 Name, Id | Out-String | Set-Clipboard
Get-Clipboard
Get-Clipboard -Raw | Measure-Object -Line -Word -Character
Get-Clipboard | Sort-Object -Unique | Set-Clipboard`,
          try: R`انسخ من أي مكان كذا سطر فيهم تكرار (مثلًا banana و apple و banana و cherry و apple كل واحد في سطر)، وشغّل آخر سطر، والصق في Notepad.`,
          practice: [
            { lvl: 'سريع', t: R`[[(Get-Location).Path | Set-Clipboard]] والصقه في خانة العنوان فوق في Explorer.`, done: R`Explorer بيفتح نفس الفولدر اللي الترمنال واقف فيه.`, sol: R`~~~powershell
(Get-Location).Path | Set-Clipboard
~~~

وبعدين في Explorer: اضغط على خانة العنوان (أو Alt+D) والصق بـ Ctrl+V و Enter. Explorer بيفتح نفس الفولدر.

**من التوثيق:** الخطوة دي متجرّبتش على جهاز التجربة عشان منكتبش فوق حافظة صاحب الجهاز ومنفتحش نوافذ. [[Set-Clipboard]] بيحط النص اللي جاله في الحافظة (موجود في 7 و 5.1).

**ليه [[.Path]]:** [[Get-Location]] بيرجّع object من نوع PathInfo؛ [[.Path]] بيدّي النص بس، وده اللي عايزه في الحافظة.

**الغلطة الشائعة:** [[Set-Clipboard]] جوه سكربت بيتشغّل من Task Scheduler: الحافظة تبع جلسة اليوزر اللي قدام الشاشة، والمهمة اللي شغالة في الخلفية ممكن متوصلهاش.` },
            { lvl: 'تطبيق', t: R`في فولدر فيه ملفات: [[Get-ChildItem -Name | Set-Clipboard]] والصق في Notepad.`, done: R`كل اسم في سطر لوحده، وعدد السطور في Notepad بيساوي [[(Get-ChildItem).Count]].`, sol: R`~~~powershell
Get-ChildItem -Name | Set-Clipboard
(Get-ChildItem).Count
~~~

**من التوثيق (نفس السبب):** [[Set-Clipboard]] لما يستلم أكتر من عنصر بيحطهم سطر لكل عنصر، فالـ paste في Notepad بيدّي سطر لكل اسم وعدد السطور = [[(Get-ChildItem).Count]].

اللي اتجرّب: [[Get-ChildItem -Name]] بيرجّع نصوص (أسامي بس)، وده اللي بيروح للحافظة. من غير [[-Name]] هيروح [[FileInfo]] objects، و Set-Clipboard بيحوّل كل واحد لنص.

**الغلطة الشائعة:** [[Get-ChildItem | Set-Clipboard]] وانت عايز الجدول بالأعمدة: لازم [[Get-ChildItem | Out-String | Set-Clipboard]] عشان يتنسخ شكل الجدول زي ما بتشوفه.` },
            { lvl: 'تحدي', t: R`«منضّف الحافظة»: انسخ من أي مكان نص فيه مسافات زيادة في أول وآخر السطور وسطور فاضية وتكرار، واكتب سكربت بيقرا [[Get-Clipboard]] ويعمل [[.Trim()]] لكل سطر ويشيل الفاضي والمتكرر ويرجّعه للحافظة.`, done: R`بعد السكربت [[(Get-Clipboard) -eq '']] مبيرجّعش حاجة (مفيش سطر فاضي)، ومفيش سطر بيبدأ بمسافة، وعدد السطور بقى عدد الحاجات المختلفة بس. والـ paste في أي برنامج بيطلع نفس النتيجة.`, sol: R`~~~powershell clean-clip.ps1
$lines = Get-Clipboard
$clean = $lines | ForEach-Object { $_.Trim() } | Where-Object { $_ } | Select-Object -Unique
$clean | Set-Clipboard
"اتنضّف: $(@($lines).Count) سطر بقوا $(@($clean).Count)"
~~~

الحتة اللي بتنضّف اتجرّبت على array بنفس شكل اللي [[Get-Clipboard]] بيرجّعه (سطر لكل عنصر):

~~~powershell
$lines = @('  milk  ', '', 'bread', 'milk', '   ', '  eggs', 'bread  ')
$clean = $lines | ForEach-Object { $_.Trim() } | Where-Object { $_ } | Select-Object -Unique
$clean -join '|'
'empty: ' + @($clean | Where-Object { $_ -eq '' }).Count + '; leading space: ' + @($clean | Where-Object { $_ -match '^\s' }).Count
~~~

~~~text الناتج (7.7 و 5.1)
milk|bread|eggs
empty: 0; leading space: 0
~~~

**من التوثيق:** القراية من الحافظة الحقيقية والرجوع ليها ([[Get-Clipboard]] و [[Set-Clipboard]]) عشان منلمسش حافظة جهاز التجربة.

**ليه:** [[.Trim()]] بيشيل المسافات من الأول والآخر، و [[Where-Object { $_ }]] بيشيل السطور الفاضية (النص الفاضي = False)، و [[Select-Object -Unique]] بيشيل التكرار وبيحافظ على ترتيب أول ظهور.

**فرق اتشاف في التجربة:** [[Select-Object -Unique]] حساس للحروف: [[@('Milk', 'milk')]] بيفضلوا الاتنين. لو عايز تعتبرهم واحد استخدم [[Sort-Object -Unique]] (بيرتّب كمان): طلّع [[Milk]] في 7.7 و [[milk]] في 5.1، يعني أنهي نسخة بتفضل مش مضمون.

**الغلطة الشائعة:** [[Get-Clipboard -Raw]] هنا: بيرجّع النص كله حتة واحدة، فـ [[.Trim()]] هيشيل من أول وآخر النص كله بس، والتكرار مش هيتشال.` },
          ],
          deep: {
            why: R`شغل كتير في الترمنال بيخلص بإنك تنقل حاجة لمكان تاني: مسار تبعته لزميل، أو هاش ملف، أو الـ public key لـ GitHub، أو جدول في issue. التحديد بالماوس في الترمنال بيلخبط السطور الطويلة وبيزوّد مسافات، و [[Set-Clipboard]] بينقل النص بالظبط.`,
            how: R`[[Set-Clipboard]] بياخد من الـ pipeline أو من [[-Value]]، ولو جاله كذا عنصر بيحط كل واحد في سطر. وأي object مش نص بيتحوّل بالـ ToString بتاعه، وده سبب [[@{Name=...}]] الغريبة، فـ [[Out-String]] أو [[ConvertTo-Csv]] (لو هتلزقه في Excel) أو [[ConvertTo-Json]] قبله. و [[Out-String]] بيحط سطر فاضي فوق وتحت، فلو مضايقك: [[(... | Out-String).Trim() | Set-Clipboard]].

[[clip.exe]] القديم (من CMD) شغال برضه: [[Get-Content file.txt | clip]]، بس بيزوّد سطر جديد في آخر النص (جربتها)، و [[Set-Clipboard]] لأ.

في PowerShell 7.4 وأحدث فيه [[Set-Clipboard -AsOSC52]]: لو انت داخل على سيرفر بـ SSH، بيبعت النص للترمنال اللي على جهازك (Windows Terminal بيدعمه)، فيتنسخ في حافظة جهازك انت مش حافظة السيرفر.

وحافظة ويندوز بتحفظ تاريخ لو مفعّل (Win+V)، فأي باسورد أو توكن نسخته بـ Set-Clipboard هيفضل في التاريخ ده.`,
            when: R`كل ما تحتاج تنقل ناتج من الترمنال لأي مكان، أو العكس (تنسخ لستة من صفحة وتعالجها في PowerShell وترجعها). وفي السكربتات: سكربت يعمل باسورد عشوائي أو لينك ويحطه في الحافظة على طول.`,
            mistakes: R`تبعت جدول من غير [[Out-String]] فتلزق [[@{Name=...}]]. أو تنسى الفرق بين [[(Get-Clipboard).Count]] (عدد السطور) و [[(Get-Clipboard -Raw).Length]] (عدد الحروف). أو تنسى إن Set-Clipboard بيمسح اللي كان في الحافظة. أو تنسخ توكن وتنسى إنه في تاريخ Win+V.`
          },
          teach: R`## الفكرة: Ctrl+C و Ctrl+V من الترمنال

الحافظة (clipboard) هي المكان اللي Ctrl+C بيحط فيه و Ctrl+V بياخد منه. [[Set-Clipboard]] بيكتب فيها، و [[Get-Clipboard]] بيقرا منها. اتشغّل كله في PowerShell 7.6 (ورجّعت اللي كان في الحافظة بعد التجربة).

---

## ١. انسخ المسار اللي انت فيه

~~~powershell
(Get-Location).Path | Set-Clipboard
~~~

- [[Get-Location]] الفولدر الحالي، بيرجع object، و [[.Path]] المسار كنص.
- [[|]] بيبعته لـ [[Set-Clipboard]].

ولما قريت الحافظة بعدها وأنا واقف في TEMP:

~~~text الناتج من Get-Clipboard
C:\Users\ali\AppData\Local\Temp
~~~

---

## ٢. انسخ محتوى ملف

~~~powershell
Get-Content $HOME\.ssh\id_ed25519.pub | Set-Clipboard
~~~

[[$HOME]] فولدر اليوزر، و [[.ssh\id_ed25519.pub]] الـ public key بتاع SSH (لو عامل مفتاح). [[Get-Content]] بيقراه و Set-Clipboard بيحطه، فتلزقه في GitHub مرة واحدة من غير ما تحدد بالماوس.

---

## ٣. جدول للحافظة: ليه [[Out-String]]؟

~~~powershell
Get-Process | Sort-Object WS -Descending | Select-Object -First 5 Name, Id | Out-String | Set-Clipboard
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[Get-Process]] | كل العمليات الشغالة |
| [[Sort-Object WS -Descending]] | رتّب بالرام ([[WS]] = WorkingSet) من الأكبر للأصغر |
| [[Select-Object -First 5 Name, Id]] | أول 5، بعمودين بس |
| [[Out-String]] | حوّل الجدول لنص زي اللي بيظهر على الشاشة |
| [[Set-Clipboard]] | حطه في الحافظة |

جربت **من غير** [[Out-String]] (بـ 3 عمليات):

~~~text اللي اتحط في الحافظة
@{Name=Memory Compression; Id=5344}
@{Name=vmmemWSL; Id=30620}
@{Name=msedgewebview2; Id=39896}
~~~

Set-Clipboard بيحوّل كل object لنص بطريقته، فطلع الشكل الغريب ده. ومع [[Out-String]]:

~~~text اللي اتحط في الحافظة
Name                  Id
----                  --
Memory Compression  5344
vmmemWSL           30620
msedgewebview2     39896
~~~

نفس الجدول، بس معاه سطر فاضي فوق وسطرين تحت (Out-String بيزوّدهم).

---

## ٤. القراية: [[Get-Clipboard]] و [[-Raw]]

حطيت في الحافظة 5 سطور ([[banana]] و [[apple]] و [[banana]] و [[cherry]] و [[apple]]):

~~~powershell
Get-Clipboard
Get-Clipboard -Raw | Measure-Object -Line -Word -Character
~~~

- [[Get-Clipboard]] لوحده بيرجّع **array**، كل سطر عنصر: [[(Get-Clipboard).Count]] طلعت [[5]].
- [[-Raw]] بيرجّع النص كله حتة واحدة: [[(Get-Clipboard -Raw).Length]] طلعت [[36]] حرف.
- [[Measure-Object -Line -Word -Character]] بيعدّ السطور والكلمات والحروف (زي [[wc]] في لينكس):

~~~text الناتج
Lines Words Characters Property
----- ----- ---------- --------
    5     5         36
~~~

(عمود [[Property]] فاضي لأننا مقسناش خاصية معينة.)

الكلمات الخمسة فيهم 28 حرف بس. الـ 8 الزيادة هما الفواصل بين السطور: بين 5 سطور فيه 4 نهايات سطر، وكل نهاية سطر في ويندوز حرفين ([[\r\n]]).

---

## ٥. رتّب واشيل المكرر في الحافظة نفسها

~~~powershell
Get-Clipboard | Sort-Object -Unique | Set-Clipboard
~~~

اقرا السطور، و [[Sort-Object -Unique]] رتّب أبجديًا واشيل التكرار، واكتب النتيجة في الحافظة تاني:

~~~text الناتج من Get-Clipboard بعدها
apple
banana
cherry
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تنسخ نص | [[... | Set-Clipboard]] (اختصاره [[scb]]) |
| تنسخ جدول | [[... | Out-String | Set-Clipboard]] |
| تقرا سطر سطر | [[Get-Clipboard]] (اختصاره [[gcb]]) |
| تقرا كله نص واحد | [[Get-Clipboard -Raw]] |

و Set-Clipboard بيمسح اللي كان في الحافظة قبله.`,
          lines: [
            "انسخ مسار الفولدر الحالي.",
            "انسخ الـ SSH public key عشان تلزقه في GitHub.",
            "أكبر ٥ عمليات في الرام كجدول نصي ([[Out-String]] قبل الحافظة).",
            "اقرا اللي في الحافظة، سطر سطر.",
            "عدّ السطور والكلمات والحروف في النص كله ([[-Raw]]).",
            "رتّب اللي في الحافظة واشيل المكرر ورجّعه الحافظة."
          ],
          sol: R`جربتها: حطيت في الحافظة [[banana]] و [[apple]] و [[banana]] و [[cherry]] و [[apple]]، و [[Get-Clipboard -Raw | Measure-Object -Line -Word -Character]] طلع [[Lines 5]] و [[Words 5]] و [[Characters 36]] (الحروف بتعدّ نهاية كل سطر كمان). وبعد آخر سطر، [[Get-Clipboard]] رجّع [[apple]] و [[banana]] و [[cherry]] بس، مترتبين، والـ paste في Notepad طلع نفس التلات سطور.

وجربت الغلطة المشهورة: [[Get-Process | Sort-Object WS -Descending | Select-Object -First 3 Name, Id | Set-Clipboard]] من غير Out-String حط في الحافظة سطور زي [[@{Name=vmmemWSL; Id=18940}]]، ومع [[| Out-String]] اتحط الجدول بالعناوين زي ما بيظهر، بس معاه سطر فاضي فوق وتحت. والعربي اتنقل سليم ([[Set-Clipboard "مرحبا يا عالم"]] ورجع زي ما هو). (رجّعت اللي كان في الحافظة بعد كل تجربة.)`,
          solCode: R`Set-Clipboard -Value "banana", "apple", "banana", "cherry", "apple"
Get-Clipboard -Raw | Measure-Object -Line -Word -Character
Get-Clipboard | Sort-Object -Unique | Set-Clipboard
Get-Clipboard`
        },
        {
          cmd: "Invoke-WebRequest -OutFile",
          title: "نزّل ملف واتأكد إنه سليم",
          desc: R`[[Invoke-WebRequest]] (اختصاره [[iwr]]) بيطلب لينك، و [[-OutFile]] بيحفظ الرد في ملف بدل ما يعرضه، فده المقابل لـ [[wget]] و [[curl -o]]. والمثال بينزّل [[jq]] (أداة JSON صغيرة، حوالي ميجا) من GitHub ويتأكد إن الملف هو هو اللي المشروع نشره.

[[$ProgressPreference = 'SilentlyContinue']] بيقفل شريط التقدم: في Windows PowerShell 5.1 الشريط ده بيبطّأ تحميل الملفات الكبيرة جدًا، فلازم السطر ده هناك، وفي 7 مش بيضر. و [[Join-Path $env:TEMP "jq.exe"]] بيبني المسار في فولدر الـ TEMP.

التحقق: مشاريع كتير بتنشر ملف فيه الـ SHA256 لكل ملف (هنا [[sha256sum.txt]]). [[Invoke-RestMethod]] بيجيبه كنص، و [[-split '\n']] بيقطّعه سطور، و [[Where-Object { $_ -like '*jq-windows-amd64.exe' }]] بيختار سطر الملف بتاعنا، و [[($line -split '\s+')[0]]] أول كلمة فيه (الهاش)، و [[\s+]] يعني «مسافة أو أكتر»، و [[[0]]] أول عنصر. وبعدين [[Get-FileHash]] (درس Get-FileHash) بيحسب هاش الملف اللي نزل، و [[-eq]] بيقارن من غير ما يفرّق بين الكابيتال والسمول. لو [[True]] الملف سليم ومحدش عدّل فيه.

[[-Resume]] (PowerShell 7 بس) بيكمّل تحميل اتقطع من مكان ما وقف بدل ما يبدأ من الأول. و [[curl.exe]] موجود في ويندوز 10 و 11: [[-L]] يمشي ورا الـ redirects (GitHub بيعمل redirect لكل تحميل)، و [[-o]] اسم الملف. اكتب [[curl.exe]] مش [[curl]]، لأن [[curl]] في 5.1 اختصار لـ Invoke-WebRequest.`,
          example: R`$ProgressPreference = 'SilentlyContinue'
$url = "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe"
$out = Join-Path $env:TEMP "jq.exe"
Invoke-WebRequest $url -OutFile $out
$sums = Invoke-RestMethod "https://github.com/jqlang/jq/releases/download/jq-1.8.2/sha256sum.txt"
$line = $sums -split '\n' | Where-Object { $_ -like '*jq-windows-amd64.exe' }
(Get-FileHash $out).Hash -eq ($line -split '\s+')[0]
Invoke-WebRequest $url -OutFile $out -Resume
curl.exe -L -o jq.exe $url`,
          try: R`نزّل الملف وقارن الهاش، وبعدين غيّر حرف في الهاش المتوقع وشوف False. وجرّب [[curl.exe -o test.exe $url]] من غير [[-L]] وشوف حجم الملف.`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** [[Invoke-WebRequest https://example.com -OutFile $env:TEMP\ex.html]] وبعدين [[Select-String -Path $env:TEMP\ex.html -Pattern '<title>']].`, done: R`الملف موجود وحجمه أكبر من صفر، والسطر اللي اتلقط فيه [[Example Domain]].`, sol: R`~~~powershell
Invoke-WebRequest https://example.com -OutFile $env:TEMP\ex.html
(Get-Item $env:TEMP\ex.html).Length -gt 0
(Get-Content $env:TEMP\ex.html -Raw) -match '<title>(.*?)</title>' | Out-Null; $Matches[1]
~~~

~~~text الناتج (7.7 و 5.1)
True
Example Domain
~~~

و [[Select-String -Path $env:TEMP\ex.html -Pattern '<title>']] لقى السطر اللي فيه [[<title>Example Domain</title>]]، بس الصفحة كلها سطر واحد طويل (الـ HTML متضغط)، فالسطر اللي اتطبع هو الصفحة كلها تقريبًا. عشان كده السطر التالت بيطلّع العنوان بس بـ regex.

**ليه:** [[-OutFile]] بيكتب الرد في ملف بدل ما يرجّعه object. [[Select-String]] بيدوّر سطر سطر، فلو الملف سطر واحد بيرجّعه كله. [[(.*?)]] بياخد أقل نص بين العلامتين، و [[$Matches[1]]] هو اللي جوه القوسين.

**الغلطة الشائعة:** في 5.1 على أجهزة قديمة، من غير [[-UseBasicParsing]] الأمر ممكن يحتاج محرك Internet Explorer ويقع. في 7 الـ parameter موجود ومالوش تأثير.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اطلب لينك مش موجود ([[https://github.com/jqlang/jq/releases/download/jq-1.8.2/nope.exe]]) جوه try / catch واطبع نوع الـ error و [[[int]$_.Exception.Response.StatusCode]]. وفي 7 جرّب كمان [[-SkipHttpErrorCheck]] من غير try.`, done: R`الكود [[404]] في الاتنين، بس النوع [[HttpResponseException]] في 7 و [[WebException]] في 5.1 (لو بتمسك نوع معيّن خلي بالك). و [[-SkipHttpErrorCheck]] في 7 بيرجّع الرد من غير error و [[.StatusCode]] = [[404]]، وفي 5.1 بيطلع [[A parameter cannot be found that matches parameter name 'SkipHttpErrorCheck']].`, sol: R`~~~powershell
$bad = 'https://github.com/jqlang/jq/releases/download/jq-1.8.2/nope.exe'
try { Invoke-WebRequest $bad | Out-Null }
catch { 'type: ' + $_.Exception.GetType().Name + '; status: ' + [int]$_.Exception.Response.StatusCode }
$r = Invoke-WebRequest $bad -SkipHttpErrorCheck     # 7 بس
'SkipHttpErrorCheck StatusCode: ' + $r.StatusCode
~~~

~~~text الناتج (7.7)
type: HttpResponseException; status: 404
SkipHttpErrorCheck StatusCode: 404
~~~

~~~text الناتج (5.1)
type: WebException; status: 404
SkipHttpErrorCheck: A parameter cannot be found that matches parameter name 'SkipHttpErrorCheck'.
~~~

**ليه:** أي رد 4xx أو 5xx بيتحوّل error بيوقف. نوعه مختلف بين النسختين لأن 7 مبني على [[HttpClient]] و 5.1 على [[WebRequest]] القديم، بس الاتنين فيهم [[.Response.StatusCode]]. [[-SkipHttpErrorCheck]] (7 بس) بيرجّع الرد عادي وانت اللي تفحص الكود.

**الغلطة الشائعة:** [[catch [System.Net.WebException] { ... }]] في سكربت لازم يشتغل في الاتنين: في 7 الـ catch ده مش هيمسك. استخدم catch عام واقرا [[StatusCode]].` },
            { lvl: 'تحدي', t: R`**ابني:** function [[Save-Verified -Url -Sha256 -Path]]: بتنزّل لملف [[.part]]، وتقارن [[Get-FileHash]] بالهاش اللي اتبعت، ولو مطابق تغيّر الاسم للاسم النهائي، ولو لأ تمسح الـ part وتعمل [[throw]] برسالة فيها الهاشين. جرّبها على jq بالهاش الصح وبعدين بهاش غيّرت فيه حرف.`, done: R`بالهاش الصح الملف النهائي موجود و [[& $out --version]] بيطبع [[jq-1.8.2]]. وبالغلط مفيش لا ملف نهائي ولا [[.part]] فاضل، والرسالة فيها الهاش المتوقع واللي طلع فعلًا.`, sol: R`~~~powershell
function Save-Verified {
    param([Parameter(Mandatory)][string]$Url, [Parameter(Mandatory)][string]$Sha256, [Parameter(Mandatory)][string]$Path)
    $part = "$Path.part"
    $old = $ProgressPreference; $ProgressPreference = 'SilentlyContinue'
    try { Invoke-WebRequest $Url -OutFile $part -UseBasicParsing } finally { $ProgressPreference = $old }
    $actual = (Get-FileHash $part -Algorithm SHA256).Hash
    if ($actual -ne $Sha256) {
        Remove-Item $part
        throw "hash mismatch for $(Split-Path -Leaf $Path): expected $($Sha256.ToLower()) got $($actual.ToLower())"
    }
    Move-Item $part $Path -Force
    Get-Item $Path
}
$url  = 'https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe'
$good = 'a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627'
$out  = Join-Path $PWD 'jq.exe'
$f = Save-Verified -Url $url -Sha256 $good -Path $out
'saved: ' + $f.Name + ' ' + $f.Length
& $out --version
$bad = 'b' + $good.Substring(1)
try { Save-Verified -Url $url -Sha256 $bad -Path (Join-Path $PWD 'jq2.exe') | Out-Null } catch { 'ERR: ' + $_.Exception.Message }
'jq2.exe exists: ' + (Test-Path .\jq2.exe) + '; part exists: ' + (Test-Path .\jq2.exe.part)
~~~

~~~text الناتج (7.7 و 5.1)
saved: jq.exe 1035264
jq-1.8.2
ERR: hash mismatch for jq2.exe: expected b6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627 got a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627
jq2.exe exists: False; part exists: False
~~~

**ليه:** التنزيل في [[.part]] الأول، فلو اتقطع أو الهاش غلط، الاسم النهائي عمره ما بيتكتب بملف بايظ. [[-ne]] على النصوص مش حساس للحروف، فهاش بحروف صغيرة أو كبيرة الاتنين ماشيين. [[Move-Item]] بعد التأكد بس. و [[$ProgressPreference]] بيرجع لقيمته في [[finally]] حتى لو التنزيل وقع.

**الغلطة الشائعة:** تنزّل على الاسم النهائي وبعدين تفحص: لو الهاش غلط ونسيت تمسح، أو السكربت وقع قبل المسح، الملف البايظ هيفضل مكانه بالاسم الصح.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[Invoke-WebRequest https://example.com -OutFile .\downloads\ex.html]] وفولدر [[downloads]] مش موجود. اقرا الرسالة وصلّحه بحيث يشتغل أول مرة وتاني مرة.`, done: R`الرسالة [[Could not find a part of the path '...\downloads\ex.html'.]] (في 7 و 5.1): [[-OutFile]] مبيعملش فولدرات. والتصليح سطر قبله [[New-Item -ItemType Directory downloads -Force | Out-Null]]، وبعده الملف موجود والتشغيلة التانية بتكتب فوقه من غير error.`, sol: R`~~~powershell
try { Invoke-WebRequest https://example.com -OutFile .\downloads\ex.html -ErrorAction Stop } catch { 'ERR: ' + $_.Exception.Message }
~~~

~~~text الناتج (7.7 و 5.1)
ERR: Could not find a part of the path 'C:\Users\student\lab\downloads\ex.html'.
~~~

التصليح:

~~~powershell
New-Item -ItemType Directory downloads -Force | Out-Null
Invoke-WebRequest https://example.com -OutFile .\downloads\ex.html
Test-Path .\downloads\ex.html
~~~

~~~text الناتج (مرتين ورا بعض، كل مرة)
True
~~~

**ليه:** [[-OutFile]] بيكتب ملف، ومبيعملش فولدرات. [[New-Item -Force]] بيعمل الفولدر لو مش موجود، ولو موجود مبيعملش error ومبيمسحش اللي جواه، فالسطر آمن يتكرر. والتنزيل التاني بيكتب فوق الملف عادي.

**الغلطة الشائعة:** [[if (-not (Test-Path downloads)) { mkdir downloads }]]: بيشتغل، بس [[-Force]] أقصر وبيعمل كل الفولدرات اللي في النص كمان ([[a\b\c]]).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** شريط التقدّم اللي بيظهر وقت التنزيل بيتحكّم فيه متغير. لاقيه من [[Get-Help about_Preference_Variables]] (أو [[-Online]])، واعرف القيم المسموحة من غير ما تخمّن: [[[enum]::GetNames([System.Management.Automation.ActionPreference])]].`, done: R`لقيت [[$ProgressPreference]] وقيمته الافتراضية [[Continue]]، و [[SilentlyContinue]] بتخفي الشريط (ده الشائع في السكربتات، وفي 5.1 بيخلي التنزيل أسرع بشكل ملحوظ). واللستة فيها [[Break]] في 7 بس.`, sol: R`~~~powershell
$ProgressPreference
[enum]::GetNames([System.Management.Automation.ActionPreference]) -join ','
~~~

~~~text الناتج (7.7)
Continue
SilentlyContinue,Stop,Continue,Inquire,Ignore,Suspend,Break
~~~

~~~text الناتج (5.1)
Continue
SilentlyContinue,Stop,Continue,Inquire,Ignore,Suspend
~~~

على جهاز التجربة [[Get-Help about_Preference_Variables]] طلّع [[Get-Help could not find about_Preference_Variables in a help file in this session. To download updated help topics type: "Update-Help".]]: ملفات الـ help مش متنزّلة. يا إما [[Update-Help -Scope CurrentUser]] مرة، يا إما [[Get-Help about_Preference_Variables -Online]] بيفتح نفس الصفحة في المتصفح. (الصفحة على Microsoft Learn بتقول إن [[$ProgressPreference]] افتراضه [[Continue]].)

وقياس تنزيل jq (حوالي ١ ميجا) بالشريط ومن غيره:

~~~text الناتج (مللي ثانية، مرة واحدة لكل واحد)
7.7: with progress 1323; silent 1078
5.1: with progress 4311; silent 1712
~~~

**ليه:** [[$ProgressPreference]] بيتحكم في كل [[Write-Progress]]، ومنهم الشريط بتاع [[Invoke-WebRequest]]. في 5.1 رسم الشريط بطيء فالفرق كبير (أكتر من الضعف هنا)، وفي 7 الفرق صغير. [[[enum]::GetNames]] بيطلّع القيم المسموحة من النوع نفسه، و [[Break]] موجودة في 7 بس.

**الغلطة الشائعة:** [[$ProgressPreference = 'SilentlyContinue']] في أول سكربت ومن غير ما ترجّعه: لو السكربت اتعمله dot-source، الجلسة كلها هتفضل من غير شرايط.` },
          ],
          deep: {
            why: R`تسطيب أداة على سيرفر أو جهاز جديد من غير متصفح، أو سكربت setup بينزّل اللي محتاجه، أو تحميل backup من رابط. والتحقق بالهاش مش رفاهية: لو التحميل اتقطع، أو حد عدّل الملف في السكة، أو نزلت من mirror مضروب، الهاش بيكشفه قبل ما تشغّل حاجة.`,
            how: R`[[Invoke-WebRequest]] من غير [[-OutFile]] بيرجع object فيه [[StatusCode]] و [[Headers]] و [[Content]]. ولو عايز حجم الملف قبل ما تنزّله: [[(Invoke-WebRequest $url -Method Head).Headers['Content-Length']]] (طلع [[1035264]] للملف ده). ومع [[-OutFile]] مش بيرجع حاجة إلا لو زوّدت [[-PassThru]]. وبيمشي ورا الـ redirects لوحده، على عكس curl.

[[-Resume]] بيقول للسيرفر «ابعتلي من البايت رقم كذا» (Range request)، فلازم السيرفر يدعمها، و GitHub بيدعمها.

الهاش لازم يبقى من مصدر رسمي (صفحة الـ release نفسها)، لأن لو حد قدر يغيّر الملف ممكن يغيّر ملف الهاش اللي جنبه. ومشاريع كتير بتنشر توقيع (signature) كمان، وده أقوى.

في 5.1 ضيف [[-UseBasicParsing]] لـ Invoke-WebRequest (من غيره ممكن يحاول يستخدم Internet Explorer ويطلع error)، وعلى ويندوز قديم ممكن تحتاج تفعّل TLS 1.2 (شوف check-site.ps1). ولو ملف كبير والنت بيقطع كتير، [[Start-BitsTransfer]] (الدرس الجاي) بيكمّل لوحده.`,
            when: R`أي تحميل من سكربت أو من سيرفر مفيهوش متصفح، وأي ملف تنفيذي (exe أو msi أو zip فيه برامج) نزّلته من النت قبل ما تشغّله.`,
            mistakes: R`تنسى [[$ProgressPreference]] في 5.1 فملف كبير ياخد أضعاف وقته. أو تكتب [[curl -o]] في 5.1 فيطلع error غريب لأنه Invoke-WebRequest مش curl. أو [[curl.exe]] من غير [[-L]] مع GitHub فتلاقي ملف 0 بايت. أو تقارن الهاش بـ [[-ceq]] (بيفرّق بين الكابيتال والسمول) فيطلع False والملف سليم. أو تحفظ في فولدر مش موجود: [[-OutFile]] مش بيعمل الفولدرات، وبيطلع [[Could not find a part of the path]].`
          },
          teach: R`## الفكرة: نزّل، وبعدين اتأكد إن اللي نزل هو الأصلي

المثال بينزّل [[jq.exe]] من صفحة الـ releases في GitHub، وبعدين يقارن «بصمة» الملف (الهاش) بالبصمة اللي المشروع نشرها. لو متطابقين، الملف سليم. اتشغّل كله في PowerShell 7.6.

---

## ١. التجهيز

~~~powershell
$ProgressPreference = 'SilentlyContinue'
$url = "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe"
$out = Join-Path $env:TEMP "jq.exe"
~~~

- [[$ProgressPreference]] متغير جاهز بيتحكم في شرايط التقدم. [['SilentlyContinue']] يعني «متعرضهاش». في 5.1 الشريط ده بيبطّأ التحميل جدًا، فالسطر ده لازم هناك.
- [[$url]] لينك الملف، و [[$out]] هيتحفظ فين: [[Join-Path]] بيلزق فولدر TEMP واسم الملف.

---

## ٢. التحميل

~~~powershell
Invoke-WebRequest $url -OutFile $out
~~~

[[Invoke-WebRequest]] بيطلب اللينك، و [[-OutFile]] بيكتب الرد في ملف بدل ما يعرضه. مش بيطبع حاجة. [[(Get-Item $out).Length]] بعدها:

~~~text الناتج
1035264
~~~

يعني حوالي ميجا (بالبايت). و GitHub بيعمل redirect لكل تحميل لسيرفر تاني، و Invoke-WebRequest بيمشي وراه لوحده.

---

## ٣. ملف الهاشات

~~~powershell
$sums = Invoke-RestMethod "https://github.com/jqlang/jq/releases/download/jq-1.8.2/sha256sum.txt"
~~~

[[Invoke-RestMethod]] بيجيب الرد نفسه على طول. هنا الرد ملف نص، فـ [[$sums]] بقى [[String]] واحد فيه سطر لكل ملف في الـ release:

~~~text أول 3 سطور
71b8d6e8f5fe81f6c6d0d110e3892251f6ce76ed095abd315e26e6e1193af3af  jq-1.8.2.tar.gz
332dd9ae07c19fb47f6e8c4dd973a141064c0d35363c254235ee84d2d9e0167c  jq-1.8.2.zip
01e9619236573939473c0f2eb2c5c38dc0f066fbdc89a5357a6f3f2954e00eed  jq-attestation.json
~~~

كل سطر: الهاش، ومسافتين، واسم الملف. والهاش هنا **SHA256**: رقم طوله 64 حرف بيتحسب من كل بايت في الملف. أي تغيير ولو بايت واحد بيطلّع هاش مختلف تمامًا.

---

## ٤. سطر الملف بتاعنا

~~~powershell
$line = $sums -split '\n' | Where-Object { $_ -like '*jq-windows-amd64.exe' }
~~~

- [[-split '\n']] قطّع النص عند كل نهاية سطر ([[\n]])، فبقى array سطور.
- [[Where-Object { $_ -like '*jq-windows-amd64.exe' }]] خلّي السطر اللي **بيخلص** بالاسم ده. [[-like]] مقارنة بنمط، و [[*]] أي حروف قبله.

~~~text الناتج
a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627  jq-windows-amd64.exe
~~~

---

## ٥. المقارنة

~~~powershell
(Get-FileHash $out).Hash -eq ($line -split '\s+')[0]
~~~

نفكّها نصين:

### الشمال: [[(Get-FileHash $out).Hash]]

[[Get-FileHash]] بيحسب الهاش (SHA256 افتراضيًا) للملف اللي نزل:

~~~text الناتج
A6FC67FEDAF9128A3309A1E2EBB8B986AECCF70122EE46D2CB4849E423F0C627
~~~

نفس الرقم بس بحروف كابيتال.

### اليمين: [[($line -split '\s+')[0]]]

[[\s+]] يعني «مسافة واحدة أو أكتر» ([[\s]] أي مسافة، و [[+]] مرة أو أكتر). القطع عندها بيدّي عنصرين: الهاش واسم الملف، و [[[0]]] أولهم.

### [[-eq]]

بيقارن النصين من غير ما يفرّق بين الكابيتال والسمول، فالفرق في شكل الحروف مش مشكلة:

~~~text الناتج
True
~~~

و [[& $out --version]] (تشغيل الملف) طبع [[jq-1.8.2]].

---

## ٦. تكملة تحميل اتقطع: [[-Resume]]

~~~powershell
Invoke-WebRequest $url -OutFile $out -Resume
~~~

[[-Resume]] (PowerShell 7 بس) بيبص على حجم الملف اللي عندك ويطلب من السيرفر الباقي بس. على ملف كامل السيرفر رد إن مفيش حاجة فاضلة:

~~~text الناتج (مختصر)
StatusCode        : 416
StatusDescription : RequestedRangeNotSatisfiable
~~~

416 مش error في الملف: معناها «الحتة اللي طلبتها مش موجودة»، لأن الملف كامل أصلًا.

---

## ٧. نفس التحميل بـ [[curl.exe]]

~~~powershell
curl.exe -L -o jq.exe $url
~~~

[[curl.exe]] جاي مع ويندوز 10 و 11. [[-o]] اسم الملف، و [[-L]] امشي ورا الـ redirect. جربت الاتنين:

| الأمر | حجم الملف |
|---|---|
| [[curl.exe -o test.exe $url]] | [[0]] بايت، من غير أي error |
| [[curl.exe -L -o jq2.exe $url]] | [[1035264]] بايت |

من غير [[-L]] curl حفظ رد الـ redirect نفسه (فاضي). واكتب [[curl.exe]] بالـ [[.exe]]: في 5.1 كلمة [[curl]] لوحدها اختصار لـ [[Invoke-WebRequest]] (جربت [[(Get-Alias curl).Definition]]).

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| نزّل | [[Invoke-WebRequest $url -OutFile $out]] |
| هات الهاش الرسمي | [[Invoke-RestMethod]] على ملف الهاشات، و [[-split]] و [[-like]] |
| احسب هاش الملف | [[(Get-FileHash $out).Hash]] |
| قارن | [[-eq]]: [[True]] يعني سليم |
| كمّل تحميل | [[-Resume]] (7 بس) |
| بـ curl | [[curl.exe -L -o file $url]] |`,
          lines: [
            "اقفل شريط التقدم (في 5.1 بيبطّأ التحميل جدًا).",
            "لينك الملف من صفحة الـ releases.",
            "المكان اللي هيتحفظ فيه، في TEMP.",
            "نزّل واحفظ في الملف (زي wget).",
            "هات ملف الهاشات اللي المشروع نشره، كنص.",
            "قطّعه سطور وخد سطر الملف بتاعنا.",
            "احسب هاش الملف اللي نزل وقارنه بأول كلمة في السطر: True يعني سليم.",
            "كمّل تحميل اتقطع من مكان ما وقف (7 بس).",
            "نفس التحميل بـ curl الحقيقي: [[-L]] يمشي ورا الـ redirect و [[-o]] اسم الملف."
          ],
          sol: R`جربت المثال على PowerShell 7.6: التحميل خد حوالي ثانيتين، و [[jq.exe]] حجمه [[1035264]] بايت، والسطر اللي اتلقط من sha256sum.txt كان [[a6fc67fedaf9128a3309a1e2ebb8b986aeccf70122ee46d2cb4849e423f0c627  jq-windows-amd64.exe]]، و [[Get-FileHash]] طلع نفس الرقم بحروف كابيتال، والمقارنة رجعت [[True]]. و [[& $out --version]] طبع [[jq-1.8.2]]. ولو غيّرت حرف في الهاش المتوقع بترجع [[False]].

[[-Resume]] على ملف كامل مش بيغيّر فيه حاجة، بس بيطبع رد السيرفر: [[StatusCode : 416]] و [[StatusDescription : RequestedRangeNotSatisfiable]]، يعني «مفيش حاجة فاضلة تتنزل». وعلى ملف ناقص (قصّيته لـ 500000 بايت) كمّل الباقي بـ [[206]] (Partial Content) والهاش طلع مطابق. و [[curl.exe -o test.exe $url]] من غير [[-L]] عمل ملف حجمه [[0]] بايت من غير أي error، لأن GitHub رد بـ redirect و curl حفظ الرد ده بس؛ ومع [[-L]] نزل الملف كامل [[1035264]] بايت. الأرقام دي لنسخة 1.8.2، ولو نزّلت نسخة تانية هات لينكها وهاشها من صفحة الـ releases.`,
          solCode: R`(Get-Item $out).Length
& $out --version
curl.exe -o test.exe $url
(Get-Item test.exe).Length`
        },
        {
          cmd: "Start-BitsTransfer",
          title: "تحميل في الخلفية بيكمّل لوحده",
          desc: R`[[Start-BitsTransfer]] بينزّل ملفات عن طريق BITS: خدمة في ويندوز (هي اللي Windows Update بيستخدمها) بتنزّل في الخلفية، وتكمّل لوحدها لو النت قطع أو الجهاز اتعمله restart. شغال في PowerShell 7 على ويندوز كمان (جربته على 7.6)، بس مش موجود على لينكس والماك.

[[-Source]] اللينك و [[-Destination]] مكان الحفظ. من غير حاجة زيادة الأمر بيستنى لحد ما يخلص (وبيعرض شريط تقدم). و [[-Asynchronous]] بيرجعلك على طول ويسيب التحميل شغال، ويرجّع «job» تحفظه في متغير، و [[-DisplayName]] اسم يبان في الليستة.

[[Get-BitsTransfer]] بيعرض تحميلاتك: [[JobState]] الحالة ([[Connecting]] بيتصل و [[Transferring]] بينزّل و [[Transferred]] خلص و [[Error]] فشل و [[TransientError]] مشكلة مؤقتة وهيحاول تاني لوحده)، و [[BytesTransferred]] و [[BytesTotal]]. والمهم: مع [[-Asynchronous]] الملف مش بيظهر في مكانه غير بعد [[Complete-BitsTransfer]]، لحد كده بيبقى ملف مؤقت مخفي. و [[Suspend-BitsTransfer]] و [[Resume-BitsTransfer]] وقّف وكمّل، و [[Remove-BitsTransfer]] إلغاء.

الـ [[while]] في المثال بيستنى طول ما الحالة لسه في التحميل ([[-in]] بيشوف القيمة موجودة في اللستة ولا لأ)، و [[Start-Sleep -Seconds 1]] بين كل فحص والتاني.`,
          example: R`$url = "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe"
Start-BitsTransfer -Source $url -Destination "$env:TEMP\jq-bits.exe"
$job = Start-BitsTransfer -Source $url -Destination "$env:TEMP\jq-async.exe" -Asynchronous -DisplayName "jq"
Get-BitsTransfer | Select-Object DisplayName, JobState, BytesTransferred, BytesTotal
while ($job.JobState -in "Queued", "Connecting", "Transferring") { Start-Sleep -Seconds 1 }
Complete-BitsTransfer $job
Get-Item "$env:TEMP\jq-async.exe"`,
          try: R`ابدأ تحميل ملف كبير (installer أو ISO) بـ [[-Asynchronous]]، واقفل PowerShell، وافتح نافذة جديدة واكتب [[Get-BitsTransfer]].`,
          practice: [
            { lvl: 'سريع', t: R`نزّل jq بـ [[Start-BitsTransfer -Source $url -Destination $env:TEMP\jq-b.exe -DisplayName jq]] (نفس [[$url]] بتاع الدرس)، وبعدين [[(Get-Item $env:TEMP\jq-b.exe).Length]].`, done: R`[[1035264]] بايت، نفس الحجم اللي نزل بـ Invoke-WebRequest، والترمنال كان واقف لحد ما التحميل خلص (من غير [[-Asynchronous]]).`, sol: R`~~~powershell
$url = 'https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe'
Start-BitsTransfer -Source $url -Destination $env:TEMP\jq-b.exe -DisplayName jq
(Get-Item $env:TEMP\jq-b.exe).Length
~~~

~~~text الناتج (7.7 و 5.1)
1035264
~~~

**ليه:** من غير [[-Asynchronous]] الأمر بيستنى لحد ما التحميل يخلص (وبيطلّع شريط تقدّم)، والحجم نفس اللي نزل بـ [[Invoke-WebRequest]]. BITS خدمة ويندوز بتنزّل في الخلفية وبتكمّل بعد انقطاع النت، والـ jobs بتاعتها تبع اليوزر فمحتاجتش أدمن.

**الغلطة الشائعة:** [[-Destination]] جوه فولدر مش موجود: اعمله الأول بـ [[New-Item -ItemType Directory -Force]] زي [[-OutFile]].` },
            { lvl: 'تطبيق', t: R`ابدأ تحميل [[-Asynchronous]] واعمل loop بيطبع النسبة كل ثانية من [[BytesTransferred]] و [[BytesTotal]]، وبعده [[Complete-BitsTransfer]]. خلّي بالك إن [[BytesTotal]] في الأول ممكن يبقى [[18446744073709551615]] (يعني «لسه مش معروف»).`, done: R`النسبة بتتطبع من غير رقم غريب ولا قسمة بايظة في الأول (لما الحجم مش معروف بتطبع «unknown»)، وبتوصل 100، والملف موجود بعد [[Complete-BitsTransfer]] بس.`, sol: R`~~~powershell
$job = Start-BitsTransfer -Source $url -Destination "$PWD\jq-async.exe" -Asynchronous -DisplayName jqasync
while ($job.JobState -in 'Queued', 'Connecting', 'Transferring', 'TransientError') {
    if ($job.BytesTotal -eq [uint64]::MaxValue) { 'unknown' }
    else { '{0}%' -f [math]::Round($job.BytesTransferred / $job.BytesTotal * 100) }
    Start-Sleep -Seconds 1
}
"state: $($job.JobState)"
Test-Path .\jq-async.exe
Complete-BitsTransfer $job
Test-Path .\jq-async.exe
~~~

~~~text الناتج (7.7؛ العينات كانت كل 200 مللي في التجربة عشان التنزيل سريع)
unknown
0%
7%
26%
51%
83%
state: Transferred
False
True
~~~

(في 5.1: [[unknown]] و [[0%]] و [[25%]] وبعدين [[Transferred]]، ونفس False ثم True.)

**ليه:** [[BytesTotal]] قبل ما BITS يعرف الحجم بيبقى أكبر رقم في [[uint64]] ([[18446744073709551615]] = [[[uint64]::MaxValue]])، فالقسمة عليه بتدّي ٠ مضلل؛ الشرط بيطبع unknown بدلها. الـ loop بيقف لما الحالة تبقى حاجة غير الحالات «لسه شغال». والملف مبيظهرش باسمه لحد [[Complete-BitsTransfer]]، عشان كده [[Test-Path]] الأول False.

**الغلطة الشائعة:** تنسى [[Complete-BitsTransfer]]: الـ job بيفضل [[Transferred]] في القايمة والملف عمره ما بيظهر.` },
            { lvl: 'تحدي', t: R`ابدأ تحميل [[-Asynchronous]] من لينك 404 (زي اللي في درس Invoke-WebRequest)، واعمل سكربت بيستنى لحد ما الحالة تبقى مش Queued ولا Connecting ولا Transferring، ولو [[Error]] يطبع [[ErrorDescription]] ويشيله بـ [[Remove-BitsTransfer]].`, done: R`الحالة بتوصل [[Error]] في ثواني، والوصف فيه [[HTTP status 404]]، وبعد [[Remove-BitsTransfer]] الأمر [[Get-BitsTransfer]] مفيهوش الـ job ده. من غير الشيل كان هيفضل معلّق في القايمة حتى بعد ما تقفل PowerShell.`, sol: R`~~~powershell
$job = Start-BitsTransfer -Source 'https://github.com/jqlang/jq/releases/download/jq-1.8.2/nope.exe' -Destination "$PWD\nope.exe" -Asynchronous -DisplayName jq404
while ($job.JobState -in 'Queued', 'Connecting', 'Transferring') { Start-Sleep -Milliseconds 300 }
"state: $($job.JobState)"
if ($job.JobState -eq 'Error') {
    'desc: ' + ($job.ErrorDescription -replace '\s+', ' ').Trim()
    $id = $job.JobId
    Remove-BitsTransfer $job
    'still listed: ' + @(Get-BitsTransfer | Where-Object JobId -eq $id).Count
}
~~~

~~~text الناتج (7.7 و 5.1)
state: Error
desc: HTTP status 404: The requested URL does not exist on the server.
still listed: 0
~~~

**ليه:** BITS مبيرميش error في الـ async؛ الـ job بيقلب [[Error]] (هنا في أقل من ثانيتين) والسبب في [[ErrorDescription]]. [[-replace '\s+', ' ']] بيلم الرسالة في سطر لأنها جاية بسطور. [[Remove-BitsTransfer]] بيشيله، و [[Get-BitsTransfer]] بعدها مفيهوش الـ [[JobId]] ده.

**الغلطة الشائعة:** تسيب الـ job: الـ jobs اللي في [[Error]] بتفضل في قايمة BITS بتاعتك بعد ما تقفل PowerShell، لحد ما تشيلها.` },
          ],
          deep: {
            why: R`ملف كبير على نت بيقطع: Invoke-WebRequest لو اتقطع بيفشل (إلا لو انت على 7 واستخدمت [[-Resume]] بنفسك). BITS بيكمّل لوحده من مكان ما وقف، حتى بعد restart، وتقدر تخليه يستخدم النت الفاضي بس عشان ميبطّأش شغلك.`,
            how: R`BITS (Background Intelligent Transfer Service) خدمة في ويندوز، والتحميلات محفوظة فيها مش في PowerShell، وكل يوزر بيشوف تحميلاته بس ([[-AllUsers]] للأدمن). و [[-Priority]] فيه [[Foreground]] (الافتراضي، الأسرع) و [[High]] و [[Normal]] و [[Low]] (بيستخدم النت الفاضي بس).

[[Complete-BitsTransfer]] خطوة لازمة مع [[-Asynchronous]]، لأن BITS بيكتب في ملف مؤقت ويستنى تأكيدك، عشان محدش يستخدم ملف لسه نازل نصه. والـ jobs اللي ملهاش Complete بتفضل في الليستة لحد ما BITS يلغيها لوحده بعد مدة. ولو حصل Error، [[$job.ErrorDescription]] فيها السبب.

BITS محتاج السيرفر يقول حجم الملف ويقبل يبعته حتت (Range requests)، فمش كل لينك هينفع (لينكات بتتولد وقت الطلب ممكن تفشل). و [[Start-BitsTransfer]] بيقبل كذا ملف مرة واحدة: [[-Source]] و [[-Destination]] كل واحد array بنفس الترتيب.

الموديول [[BitsTransfer]] جاي مع ويندوز في فولدر موديولات 5.1، و PowerShell 7 بيحمّله عادي من هناك (جربتها).`,
            when: R`ملفات كبيرة، أو نت ضعيف، أو تحميل عايزه يكمّل وانت قافل الترمنال، أو سكربت على جهاز بيدخل sleep. للملفات الصغيرة والسريعة Invoke-WebRequest أبسط.`,
            mistakes: R`تنسى [[Complete-BitsTransfer]] وتدوّر على الملف ومتلاقيهوش. أو تعمل Complete والحالة [[Error]] فيطلع error، اقرا [[$job.ErrorDescription]] الأول. أو تشغّله من SSH أو جلسة remote فممكن يفشل لأن BITS محتاج يوزر داخل على الجهاز. أو تفتكره شغال على لينكس: الموديول ويندوز بس.`
          },
          teach: R`## الفكرة: ويندوز هو اللي بينزّل، مش PowerShell

BITS خدمة في ويندوز بتنزّل في الخلفية وتكمّل لوحدها لو النت قطع. [[Start-BitsTransfer]] بيدّيها الشغلانة. المثال بينزّل نفس الملف مرتين: مرة والأمر مستني، ومرة في الخلفية. اتشغّل في PowerShell 7.6 (لتجربتي غيّرت الـ DisplayName ومكان الحفظ لفولدر خاص بيا).

---

## ١. تحميل عادي

~~~powershell
$url = "https://github.com/jqlang/jq/releases/download/jq-1.8.2/jq-windows-amd64.exe"
Start-BitsTransfer -Source $url -Destination "$env:TEMP\jq-bits.exe"
~~~

[[-Source]] منين، و [[-Destination]] فين. من غير حاجة زيادة الأمر بيستنى لحد ما التحميل يخلص (وبيعرض شريط تقدم). بعدها الملف طلع [[1035264]] بايت.

---

## ٢. تحميل في الخلفية: [[-Asynchronous]]

~~~powershell
$job = Start-BitsTransfer -Source $url -Destination "$env:TEMP\jq-async.exe" -Asynchronous -DisplayName "jq"
~~~

- [[-Asynchronous]] ارجع على طول وسيب التحميل شغال.
- [[-DisplayName "jq"]] اسم يبان في الليستة وتنادي بيه بعدين.
- الأمر بيرجّع object نوعه [[BitsJob]]، بنحفظه في [[$job]].

---

## ٣. الحالة: [[Get-BitsTransfer]]

~~~powershell
Get-BitsTransfer | Select-Object DisplayName, JobState, BytesTransferred, BytesTotal
~~~

على طول بعد البداية:

~~~text الناتج
DisplayName   JobState BytesTransferred           BytesTotal
-----------   -------- ----------------           ----------
jq          Connecting                0 18446744073709551615
~~~

- [[JobState]] الحالة: [[Connecting]] لسه بيتصل.
- [[BytesTransferred]] نزل قد إيه.
- [[BytesTotal]] الرقم الضخم ده أكبر رقم ممكن يتشال في 64 bit، و BITS بيستخدمه بمعنى «الحجم لسه مش معروف».

---

## ٤. نستنى: الـ [[while]]

~~~powershell
while ($job.JobState -in "Queued", "Connecting", "Transferring") { Start-Sleep -Seconds 1 }
~~~

- [[while (شرط) { ... }]] كرر الكود طول ما الشرط True.
- [[-in]] بيشوف القيمة اللي على الشمال موجودة في اللستة اللي على اليمين ولا لأ: [["Connecting" -in "Queued", "Connecting", "Transferring"]] طلعت [[True]].
- يعني: طول ما التحميل في الطابور أو بيتصل أو بينزّل، استنى ثانية وافحص تاني.
- [[$job.JobState]] بيتحدّث لوحده كل مرة تقراه، لأنه بيسأل BITS.

عندي خلص في ثانيتين:

~~~text الناتج
DisplayName    JobState BytesTransferred BytesTotal
-----------    -------- ---------------- ----------
jq          Transferred          1035264    1035264
~~~

[[Transferred]] يعني كل البايتات نزلت.

---

## ٥. [[Complete-BitsTransfer]]: الخطوة اللي الناس بتنساها

~~~powershell
Complete-BitsTransfer $job
Get-Item "$env:TEMP\jq-async.exe"
~~~

BITS بيكتب في ملف مؤقت مخفي، ومش بيحط الملف باسمه غير لما تأكّد. جربت [[Test-Path]] على الملف **قبل** Complete:

~~~text الناتج
False
~~~

وبعده [[Get-Item]] لقاه:

~~~text الناتج
Name          Length
----          ------
jq-async.exe 1035264
~~~

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[Start-BitsTransfer -Source -Destination]] | نزّل الملف من اللينك للمسار ده، والترمنال مستني لحد ما التحميل يخلص |
| زوّد [[-Asynchronous]] | نزّل في الخلفية ورجّع job |
| [[Get-BitsTransfer]] | يعرض تحميلات BITS بتاعة يوزرك وحالة كل واحد منهم ووصل كام بايت |
| [[Complete-BitsTransfer $job]] | خلّص: الملف يظهر في مكانه |
| [[Suspend-BitsTransfer]] و [[Resume-BitsTransfer]] | وقّف التحميل مؤقتًا، وبعدين كمّله من مكان ما وقف مش من الأول |
| [[Remove-BitsTransfer]] | الغي التحميل خالص وامسح الجزء اللي نزل منه |

| [[JobState]] | معناها وإمتى بتشوفها |
|---|---|
| [[Queued]] و [[Connecting]] | التحميل لسه مبدأش: مستني دوره في الطابور أو بيتصل بالسيرفر |
| [[Transferring]] | بينزّل دلوقتي، و [[BytesTransferred]] بيزيد |
| [[Transferred]] | نزل كله، مستني Complete |
| [[TransientError]] | مشكلة مؤقتة، وهيحاول تاني لوحده |
| [[Error]] | فشل، والسبب في [[$job.ErrorDescription]] |`,
          lines: [
            R`لينك ملف jq (أداة JSON صغيرة) من صفحة الـ releases في GitHub، متحط في متغير عشان السطرين اللي بعده يستخدموه من غير ما تكرر اللينك الطويل.`,
            R`تحميل عادي بـ BITS: [[-Source]] اللينك و [[-Destination]] المكان اللي الملف هيتحفظ فيه ([[$env:TEMP]] فولدر الملفات المؤقتة). الأمر بيستنى ومعاه شريط تقدّم لحد ما التحميل يخلص، وبعدها الملف يبقى موجود على طول.`,
            R`[[-Asynchronous]] بيخلي التحميل في الخلفية: الأمر بيرجع على طول بـ job object يتحفظ في [[$job]]، والتحميل بيكمّل حتى لو عملت حاجة تانية. [[-DisplayName]] اسم يسهّل تعرفه في [[Get-BitsTransfer]]. الملف مش هيبقى في مكانه غير بعد [[Complete-BitsTransfer]].`,
            R`بيعرض تحميلات BITS بتاعة يوزرك: اسمها، و [[JobState]] حالتها، و [[BytesTransferred]] نزل كام بايت من [[BytesTotal]] (الحجم الكامل). كده تتابع التحميل وهو شغال.`,
            R`بيستنى طول ما الحالة لسه واحدة من التلاتة: في الطابور أو بيتصل أو بينزّل، وبيفحص كل ثانية بـ [[Start-Sleep]]. لما يخرج من اللوب الحالة بتبقى Transferred (نجح) أو Error أو TransientError، فلو عايز تتأكد اطبع [[$job.JobState]] قبل السطر اللي بعده.`,
            R`بيقفل الـ job ويحوّل الملف المؤقت لملف حقيقي في الـ Destination. ده خطوة لازمة في التحميل الـ async: من غيرها الملف مش هيظهر، والـ job هيفضل في القايمة.`,
            R`بيجيب الملف عشان تتأكد إنه موجود وتشوف حجمه في عمود Length. لو مش موجود هيطلع error «Cannot find path»، يعني الـ Complete مااتعملش أو التحميل فشل.`
          ],
          sol: R`جربت المثال على PowerShell 7.6.6: التحميل العادي خلص والملف [[1035264]] بايت. ومع [[-Asynchronous]]، أول ما رجع كان [[JobState : Connecting]] و [[BytesTotal : 18446744073709551615]] (ده أكبر رقم ممكن، ومعناه «الحجم لسه مش معروف»)، وبعد ثواني [[Get-BitsTransfer]] طلع [[jq  Transferred  1035264  1035264]]. و [[Test-Path]] على الملف قبل [[Complete-BitsTransfer]] رجع [[False]]، وبعده الملف ظهر بحجمه، و [[Get-BitsTransfer]] بقى فاضي.

في تجربتك: التحميل بيفضل في [[Get-BitsTransfer]] حتى بعد ما تقفل النافذة، لأن BITS خدمة في ويندوز مش جزء من PowerShell. امسكه تاني بالـ DisplayName بتاعه: [[$job = Get-BitsTransfer -Name "later"]] (الـ solCode)، ولما يبقى [[Transferred]] اعمل [[Complete-BitsTransfer $job]].`,
          solCode: R`$job = Start-BitsTransfer -Source $url -Destination "$env:TEMP\jq-later.exe" -Asynchronous -DisplayName "later"
# اقفل النافذة وافتح واحدة جديدة
$job = Get-BitsTransfer -Name "later"
$job | Select-Object JobState, BytesTransferred, BytesTotal
Complete-BitsTransfer $job`
        },
        {
          cmd: "winget upgrade / export / import",
          title: "حدّث كل برامجك وانقلها لجهاز جديد",
          desc: R`[[winget]] (مدير البرامج اللي سطّبت بيه PowerShell 7 في أول درس) بيعمل حاجتين بيوفروا ساعات: يحدّث كل البرامج المتسطبة بأمر واحد، ويكتب لستة برامجك في ملف JSON تسطّبها كلها على جهاز جديد بأمر واحد.

[[winget upgrade]] لوحده بيعرض البرامج اللي ليها نسخة أحدث من غير ما يحدّث حاجة: الاسم، و [[Id]] (الاسم الفريد للباكدج)، و [[Version]] اللي عندك، و [[Available]] الجديدة، و [[Source]] جاية منين ([[winget]] أو [[msstore]]). و [[--id Git.Git -e]] برنامج واحد بالـ Id بتاعه بالظبط. و [[--all]] بيحدّثهم كلهم، و [[--silent]] من غير نوافذ تسطيب (لو البرنامج بيدعم)، و [[--accept-package-agreements]] و [[--accept-source-agreements]] يوافقوا على الشروط من غير ما يسألوك.

[[winget pin add]] بيثبّت برنامج على نسخته فـ [[--all]] ميلمسوش (مفيد لبرنامج نسخته الجديدة فيها مشكلة، أو SDK شغلك محتاج نسخة معينة منه). و [[winget export -o]] بيكتب البرامج اللي winget يعرفها في ملف، و [[winget import -i]] على الجهاز الجديد بيسطّبهم كلهم، و [[--ignore-unavailable]] يكمّل لو برنامج مش موجود.

التحديث والتسطيب بيحتاجوا أدمن لبرامج كتير (هيطلع سؤال UAC لكل واحد، أو شغّل الترمنال كأدمن مرة). وبعض البرامج لازم تبقى مقفولة وانت بتحدّثها، وإلا التسطيب يفشل أو يطلب restart.`,
          example: R`winget upgrade
winget upgrade --id Git.Git -e
winget upgrade --all --silent --accept-package-agreements --accept-source-agreements
winget pin add --id Microsoft.DotNet.Runtime.8
winget export -o "$HOME\apps.json"
winget import -i "$HOME\apps.json" --accept-package-agreements --ignore-unavailable`,
          try: R`اعرض البرامج اللي محتاجة تحديث، وطلّع لستة برامجك في ملف وافتحه. (متشغّلش [[--all]] غير وانت فاضي ومقفّل برامجك.)`,
          practice: [
            { lvl: 'سريع', t: R`[[winget list --upgrade-available]] (نفس فكرة [[winget upgrade]] من غير حاجة).`, done: R`جدول بالبرامج اللي ليها نسخة أحدث بس، وفيه عمود Id وعمود Available بالنسخة الجديدة. اختار Id واحد منهم عشان الـ [[--id]] في التمرين الجاي.`, sol: R`~~~powershell
winget list --upgrade-available --accept-source-agreements
~~~

~~~text شكل الناتج (winget v1.30؛ الأسامي متغيّرة، العدد من جهاز التجربة)
Name            Id                   Version  Available  Source
-----------------------------------------------------------------
LabNotes        Lab.Notes            2.1.0    2.3.1      winget
LabZip          Lab.Zip              24.07    25.01      winget
...
23 upgrades available.
~~~

**ليه:** [[--upgrade-available]] بيفلتر [[winget list]] على البرامج اللي ليها نسخة أحدث في مصدر من المصادر. عمود [[Available]] النسخة الجديدة، و [[Id]] هو اللي بتستخدمه في [[winget upgrade --id <Id>]]. [[--accept-source-agreements]] بيوافق على شروط المصادر من غير سؤال (مهم في السكربتات).

**الغلطة الشائعة:** تعتمد على عمود [[Name]] في سكربت: ممكن يتقص لو الشاشة ضيقة. الـ [[Id]] ثابت.` },
            { lvl: 'تطبيق', t: R`[[winget export -o $env:TEMP\apps.json]]، وعدّ البرامج اللي اتكتبت: [[(Get-Content $env:TEMP\apps.json -Raw | ConvertFrom-Json).Sources.Packages.Count]]، واطبع المصادر من [[.Sources.SourceDetails.Name]].`, done: R`الرقم أقل من عدد سطور [[winget list]]، لأن البرامج اللي مش في أي مصدر بتتطبع [[Installed package is not available from any source]] ومبتدخلش الملف. والمصادر [[winget]] وغالبًا [[msstore]]، وكل عنصر جوه Packages فيه [[PackageIdentifier]].`, sol: R`~~~powershell
winget export -o $env:TEMP\apps.json --accept-source-agreements
$j = Get-Content $env:TEMP\apps.json -Raw | ConvertFrom-Json
$j.Sources.Packages.Count
$j.Sources.SourceDetails.Name
($j.Sources.Packages | Select-Object -First 1).PSObject.Properties.Name
~~~

~~~text الناتج (جهاز التجربة)
65
msstore
winget
PackageIdentifier
~~~

وأثناء الـ export اتطبع [[Installed package is not available from any source]] ١٣٥ مرة (مع اسم كل برنامج)، و [[winget list]] كان ٢٢٦ سطر.

**ليه الرقم أقل:** الملف فيه البرامج اللي winget يقدر يسطّبها تاني من مصدر بس. البرامج اللي اتسطّبت من برا (installer من موقع، أو جزء من ويندوز) بتظهر في [[list]] ومبتدخلش الـ export. [[.Sources.Packages]] بيلم الـ Packages من المصدرين في لستة واحدة (member enumeration).

**الغلطة الشائعة:** تفتكر إن [[winget import]] على الجهاز الجديد هيرجّع كل البرامج: هيرجّع اللي في الملف بس، فراجع البرامج اللي اتطبع عليها «not available» وسطّبها بإيدك.` },
            { lvl: 'تحدي', t: R`سكربت بيشيل من ملف الـ export برامج مش عايزها على الجهاز الجديد (لستة IDs في أول السكربت)، ويكتب [[apps-clean.json]] بـ [[-Depth 10]].`, done: R`[[.Sources.Packages.Count]] في الجديد أقل بعدد اللي شلتهم بالظبط، و [[Select-String]] على أي ID منهم مبيلاقيش حاجة، والملف لسه فيه [[$schema]] و [[SourceDetails]] (لو [[-Depth]] صغير كانوا هيبقوا نص).`, sol: R`~~~powershell clean-export.ps1
param(
    [string]$In = (Join-Path $PSScriptRoot 'apps.json'),
    [string]$Out = (Join-Path $PSScriptRoot 'apps-clean.json'),
    [string[]]$Drop = @('Lab.GameLauncher', 'Lab.OldEditor')
)
$data = Get-Content $In -Raw | ConvertFrom-Json
foreach ($src in $data.Sources) {
    $src.Packages = @($src.Packages | Where-Object { $_.PackageIdentifier -notin $Drop })
}
$data | ConvertTo-Json -Depth 10 | Set-Content $Out -Encoding utf8
~~~

~~~text الناتج (جهاز التجربة بـ ID-ين حقيقيين مكان الأمثلة؛ 7.7 و 5.1)
> .\clean-export.ps1
> $c = Get-Content apps-clean.json -Raw | ConvertFrom-Json
> "$($j.Sources.Packages.Count) -> $($c.Sources.Packages.Count)"
65 -> 63
> @(Select-String -Path apps-clean.json -Pattern 'Lab.GameLauncher', 'Lab.OldEditor').Count
0
> [bool]$c.'$schema'; $c.Sources[0].SourceDetails.GetType().Name
True
PSCustomObject
~~~

**ليه:** الفلتر على كل مصدر لوحده لأن الـ Packages جوه كل source. [[@(...)]] بيخلّي Packages تفضل array حتى لو فضل برنامج واحد. [[$c.'$schema']] بتنصيص لأن الاسم فيه [[$]].

**ليه [[-Depth 10]] (اتجرّب):** نفس الملف بـ [[ConvertTo-Json]] من غير [[-Depth]] وقراية تانية: [[SourceDetails]] بقت نص [[@{Argument=https://...; Id...]] و [[Packages]] بقت نص برضه، والملف كده مينفعش لـ [[winget import]].

**الغلطة الشائعة:** تعمل [[-replace]] على النص عشان تشيل الـ ID: هيسيب [[{ }]] فاضية أو فاصلة زيادة، والـ JSON يبوظ.` },
          ],
          flag: "danger",
          deep: {
            why: R`كل برنامج بيحدّث نفسه بطريقته (أو مبيحدّثش)، فبتلاقي نسخ قديمة فيها ثغرات. وجهاز جديد أو فورمات معناه يوم كامل تنزّل برامجك واحد واحد وتنسى نصهم. winget بيخلي الاتنين أمر واحد، وملف الـ JSON تحطه في OneDrive أو في repo الـ dotfiles بتاعك.`,
            how: R`winget بيعرف البرامج اللي عندك من «Installed apps» في ويندوز ويطابقها مع مخازنه. اللي متسطب من خارج winget (من موقع البرنامج) بيظهر برضه لو winget لقاه في المخزن، فتقدر تحدّثه من هنا.

[[winget upgrade --all]] بيسطّب النسخ الجديدة واحد ورا التاني، كل برنامج بالـ installer بتاعه، فممكن واحد يطلب restart أو يفتح نافذة رغم [[--silent]]. و [[--include-unknown]] بيضيف البرامج اللي winget مش عارف نسختها.

[[winget pin add --id X]] بيمنع X من [[--all]] بس، ولسه تقدر تحدّثه بإيدك بذكر اسمه ([[--blocking]] بيمنعه خالص). و [[winget pin list]] بيعرض المثبّتين، و [[winget pin remove --id X]] بيشيل.

الـ export بيكتب البرامج اللي ليها مصدر بس، ومن غير [[--include-versions]] مفيهوش أرقام نسخ فالـ import بيسطّب الأحدث. وبرامج msstore محتاجة تبقى داخل بحساب Microsoft. وفيه [[winget list]] كل المتسطب، و [[winget search name]] تدوّر على برنامج، و [[winget show --id X]] تفاصيله.

ولو عايز التحديث يحصل لوحده كل أسبوع: سكربت فيه [[winget upgrade --all ...]] و Register-ScheduledTask (درس لوحده)، بس الأحسن تشوف اللي هيتحدّث الأول.`,
            when: R`مرة كل أسبوع أو اتنين للتحديث، ومرة بعد ما تظبط جهازك للـ export (وكل ما تسطّب حاجة مهمة جديدة). والـ import أول حاجة على أي جهاز جديد.`,
            mistakes: R`تشغّل [[upgrade --all]] وانت في نص شغل فبرنامج مفتوح يتقفل أو يطلب restart. أو تفتكر الـ export بينقل الإعدادات والملفات: هو بينقل أسامي البرامج بس. أو تنسى [[--accept-source-agreements]] في سكربت فيقف مستني «Y». أو تحدّث Node أو Python أو SDK مشروعك محتاج نسخة معينة منه فالمشروع يقع؛ ثبّته بـ [[winget pin add]].`
          },
          teach: R`## الفكرة: أمر واحد يحدّث كله، وملف واحد ينقل كله

[[winget]] مش أمر PowerShell، ده برنامج ويندوز (مدير الباكدجات)، فبيتكتب زي أي برنامج: اسمه، وبعده أمر فرعي ([[upgrade]] أو [[export]] أو [[import]] أو [[pin]])، وبعده options بتبدأ بـ [[--]]. على جهازي شغّلت [[winget upgrade]] و [[winget export]] بس (winget v1.29)، لأن الباقي بيسطّب أو بيغيّر برامج فعلًا، وده من توثيق winget.

---

## ١. مين محتاج تحديث: [[winget upgrade]]

~~~powershell
winget upgrade
~~~

من غير أي حاجة بعده بيعرض بس، ومش بيحدّث حاجة:

~~~text الناتج (أول سطرين وآخر سطرين، والمسافات متقصّرة)
Name            Id                Version    Available  Source
--------------------------------------------------------------
AnyDesk         AnyDesk.AnyDesk   ad 9.7.16  9.8.0      winget
Docker Desktop  XP8CBJ40XLBWKX    4.82.0     4.93.0     msstore
...
17 upgrades available.
2 package(s) have version numbers that cannot be determined. Use --include-unknown to see all results.
~~~

| العمود | معناه |
|---|---|
| [[Name]] | اسم البرنامج زي ما بيظهر في ويندوز |
| [[Id]] | الاسم الفريد للباكدج، وده اللي بتستخدمه في الأوامر |
| [[Version]] | النسخة اللي عندك |
| [[Available]] | النسخة الجديدة |
| [[Source]] | جاية منين: [[winget]] (مخزن winget) أو [[msstore]] (Microsoft Store، والـ Id بتاعها كود زي [[XP8CBJ40XLBWKX]]) |

وآخر سطر: برنامجين winget مش عارف نسختهم، فمش بيعرضهم إلا مع [[--include-unknown]].

---

## ٢. برنامج واحد

~~~powershell
winget upgrade --id Git.Git -e
~~~

- [[--id Git.Git]] البرنامج بالـ Id بتاعه.
- [[-e]] اختصار [[--exact]]: الـ Id لازم يطابق بالظبط. من غيره winget بيدوّر بجزء من الاسم وممكن يمسك برنامج تاني.

---

## ٣. كله مرة واحدة

~~~powershell
winget upgrade --all --silent --accept-package-agreements --accept-source-agreements
~~~

| الـ option | معناه |
|---|---|
| [[--all]] | حدّث كل اللي في اللستة اللي فوق |
| [[--silent]] | من غير نوافذ تسطيب (لو البرنامج بيدعم ده) |
| [[--accept-package-agreements]] | وافق على رخصة كل برنامج من غير ما تسألني |
| [[--accept-source-agreements]] | وافق على شروط المخزن نفسه من غير ما تسألني |

من غير آخر اتنين، winget ممكن يقف ويستنى تكتب Y، وده بيعلّق أي سكربت.

---

## ٤. ثبّت برنامج على نسخته: [[winget pin add]]

~~~powershell
winget pin add --id Microsoft.DotNet.Runtime.8
~~~

بعدها [[--all]] بيعدّي البرنامج ده. و [[winget pin list]] بيعرض المثبّتين، وعندي طبع [[There are no pins configured.]] لأني مثبّتش حاجة.

---

## ٥. لستة برامجك في ملف: [[winget export]]

~~~powershell
winget export -o "$HOME\apps.json"
~~~

[[-o]] اختصار [[--output]]: الملف اللي هيتكتب. وهو بيكتب، بيطبع سطر لكل برنامج مش هيقدر ينقله:

~~~text الناتج (سطرين من كتير)
Installed package is not available from any source: AMD Software
Installed package is not available from any source: Armoury Crate Service
~~~

دي برامج ودرايفرات متسطبة من برّه أي مخزن، فـ winget مش هيعرف يسطّبها على جهاز تاني.

والملف نفسه JSON:

~~~text أول الملف
{
	"$schema" : "https://aka.ms/winget-packages.schema.2.0.json",
	"CreationDate" : "2026-10-06T10:11:39.765-00:00",
	"Sources" :
	[
		{
			"Packages" :
			[
				{
					"PackageIdentifier" : "XP8K0J757HHRDW"
				},
~~~

[[Sources]] لستة مخازن، وتحت كل مخزن [[Packages]]، وكل باكدج [[PackageIdentifier]] بس (الـ Id). عندي طلع 7 من [[msstore]] و 46 من [[winget]]. ومفيش أرقام نسخ، فالـ import بيسطّب الأحدث.

---

## ٦. على الجهاز الجديد: [[winget import]]

~~~powershell
winget import -i "$HOME\apps.json" --accept-package-agreements --ignore-unavailable
~~~

- [[-i]] اختصار [[--import-file]]: الملف اللي هيقرا منه.
- [[--ignore-unavailable]] لو برنامج مش لاقيه، كمّل الباقي بدل ما تقف.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تشوف التحديثات | [[winget upgrade]] |
| تحدّث برنامج | [[winget upgrade --id X -e]] |
| تحدّث كله | [[winget upgrade --all --silent]] + الموافقات |
| تمنع برنامج من التحديث | [[winget pin add --id X]] |
| تحفظ لستة برامجك | [[winget export -o file.json]] |
| تسطّبها على جهاز جديد | [[winget import -i file.json]] |

والـ export بينقل **أسامي** البرامج بس، مش إعداداتها ولا ملفاتك.`,
          lines: [
            "اعرض البرامج اللي ليها تحديث، من غير ما يحدّث حاجة.",
            "حدّث برنامج واحد بالـ Id بتاعه بالظبط.",
            "حدّث كله من غير نوافذ ومن غير أسئلة الموافقة.",
            "ثبّت برنامج على نسخته عشان [[--all]] ميلمسوش.",
            "اكتب لستة برامجك في ملف JSON.",
            "على الجهاز الجديد: سطّب كل اللي في الملف، وكمّل لو حاجة مش موجودة."
          ],
          sol: R`جربت [[winget upgrade]] (winget v1.29) على جهازي فطلع جدول فيه سطور زي [[GitHub CLI  GitHub.cli  2.97.0  2.102.0  winget]] و [[Windows Subsystem for Linux  Microsoft.WSL  2.6.3.0  2.7.13  winget]]، وفي الآخر [[16 upgrades available.]] و [[2 package(s) have version numbers that cannot be determined. Use --include-unknown to see all results.]]

و [[winget export -o apps.json]] طبع سطور كتير زي [[Installed package is not available from any source: ...]] للبرامج اللي مش في أي مخزن (درايفرات وبرامج متسطبة يدوي)، ودي مش هتتنقل. والملف طلع JSON فيه [["Sources"]]، وتحت كل مصدر لستة [["PackageIdentifier"]]: عندي 46 من [[winget]] (زي [[Git.Git]] و [[VideoLAN.VLC]]) و 7 من [[msstore]] بأكواد زي [[XP89DCGQ3K6VLD]]. (مشغّلتش [[upgrade --all]] ولا [[import]] ولا [[pin add]] عشان مغيّرش حاجة على الجهاز.)`,
          solCode: R`winget upgrade
winget export -o "$HOME\apps.json"
Get-Content "$HOME\apps.json" -TotalCount 20`
        },
        {
          cmd: "Measure-Command",
          title: "الأمر ده بياخد قد إيه؟",
          desc: R`[[Measure-Command]] بيشغّل الكود اللي بين [[{ }]] ويرجّع خد وقت قد إيه، زي [[time]] في bash.

الناتج object نوعه TimeSpan، فيه [[TotalSeconds]] و [[TotalMilliseconds]] (الوقت كله بالثواني أو بالملّي)، و [[Seconds]] و [[Milliseconds]] (جزء من الوقت بس: 1.5 ثانية الـ [[Seconds]] بتاعتها 1 والـ [[Milliseconds]] 500). استخدم الـ Total دايمًا.

خلي بالك: Measure-Command بيرمي الـ output بتاع الكود، فمش هتشوف ناتج الأمر اللي بتقيسه، إلا لو حطيت [[| Out-Default]] جواه (بيبعته للشاشة مباشرة). والأقواس [[( ).TotalMilliseconds]] بتشغّل الأمر وتاخد خاصية من الناتج.

السطر التاني بيقيس وقت فتح PowerShell من غير profile، والتالت بالـ profile بتاعك: الفرق هو اللي الإضافات (oh-my-posh و Terminal-Icons ...) بتضيفه على كل نافذة. وآخر 3 سطور بيقارنوا طريقتين بيعملوا نفس الحاجة: array بـ [[+=]] (بتعمل array جديدة وتنسخ اللي فات مع كل عنصر) قصاد إنك تخزّن ناتج الـ [[foreach]] كله مرة واحدة. و [[1..20000]] الأرقام من 1 لـ 20000، و [[-f]] بيحط القيم مكان [[{0}]] و [[{1}]] في النص (درس النصوص)، و [[:N2]] يعني رقم برقمين بعد العلامة.`,
          example: R`Measure-Command { Start-Sleep -Milliseconds 300 }
(Measure-Command { pwsh -NoProfile -c exit }).TotalMilliseconds
(Measure-Command { pwsh -c exit }).TotalMilliseconds
$a = Measure-Command { $arr = @(); foreach ($i in 1..20000) { $arr += $i } }
$b = Measure-Command { $arr = foreach ($i in 1..20000) { $i } }
"+= : {0:N2}s   foreach = : {1:N2}s" -f $a.TotalSeconds, $b.TotalSeconds`,
          try: R`قارن [[1..100000 | ForEach-Object { $_ * 2 }]] بـ [[foreach ($n in 1..100000) { $n * 2 }]] بـ Measure-Command، وشغّل كل واحد مرتين.`,
          practice: [
            { lvl: 'سريع', t: R`قيس [[Get-ChildItem C:\Windows\System32 -File]] ٣ مرات ورا بعض واطبع [[.TotalMilliseconds]]، وبعدين جرّب [[Measure-Command { $x = 5 }; $x]].`, done: R`٣ أرقام، والأولى غالبًا أبطأ (ويندوز بيحفظ الفولدر في الذاكرة بعد أول قراية)، فتعرف ليه بنقيس أكتر من مرة. وآخر سطر بيطبع [[5]]: المتغيرات اللي بتتعمل جوه Measure-Command بتفضل بعده.`, sol: R`~~~powershell
1..3 | ForEach-Object { [int](Measure-Command { Get-ChildItem C:\Windows\System32 -File }).TotalMilliseconds }
Measure-Command { $x = 5 } | Out-Null; $x
~~~

~~~text الناتج (7.7)
55
44
47
5
~~~

(5.1: [[92]] و [[95]] و [[86]] ثم [[5]].)

**ليه:** هنا الأولى كانت أبطأ في 7 بس بفرق صغير، لأن الفولدر كان اتقري قبلها (ويندوز حافظه في الذاكرة). على جهاز لسه فاتح، أول قراية غالبًا أبطأ بوضوح. عشان كده القياس مرة واحدة مش كفاية. و [[$x]] طبع [[5]]: الـ scriptblock بتاع [[Measure-Command]] بيشتغل في نفس الـ scope بتاعك، فأي متغير جواه بيفضل.

**الغلطة الشائعة:** [[Measure-Command { Get-ChildItem ... }]] وتستنى تشوف الملفات: [[Measure-Command]] بيرمي الناتج وبيرجّع الوقت بس.` },
            { lvl: 'تطبيق', t: R`اعمل ملف ١٠٠ ألف سطر في TEMP ([[1..100000 | ForEach-Object { "line $_" } | Set-Content big.txt]])، وقارن [[Get-Content big.txt]] و [[Get-Content big.txt -Raw]] و [[[IO.File]::ReadAllLines("$PWD\big.txt")]].`, done: R`[[-Raw]] و ReadAllLines أسرع من Get-Content العادي بفرق كبير. على جهاز التجربة في 7.7: حوالي 181 مللي للعادي، و 11 لـ [[-Raw]]، و 20 لـ ReadAllLines. أرقامك هتختلف بس الترتيب نفسه.`, sol: R`~~~powershell
1..100000 | ForEach-Object { "line $_" } | Set-Content big.txt
'Get-Content:  ' + [int](Measure-Command { Get-Content big.txt }).TotalMilliseconds
'-Raw:         ' + [int](Measure-Command { Get-Content big.txt -Raw }).TotalMilliseconds
'ReadAllLines: ' + [int](Measure-Command { [IO.File]::ReadAllLines("$PWD\big.txt") }).TotalMilliseconds
~~~

~~~text الناتج (7.7)
Get-Content:  181
-Raw:         11
ReadAllLines: 20
~~~

(5.1: [[369]] و [[7]] و [[9]].)

**ليه:** [[Get-Content]] العادي بيعمل object لكل سطر وبيلزق فيه معلومات زيادة (اسم الملف ورقم السطر)، وده تمنه ١٠٠ ألف مرة. [[-Raw]] بيقرا الملف نص واحد، و [[ReadAllLines]] بيرجّع array نصوص عادية من غير الزيادات. و [[$PWD\big.txt]] مسار كامل لأن .NET بيحسب المسار النسبي من مكان تاني.

**الغلطة الشائعة:** تستخدم [[-Raw]] وانت محتاج سطور: هتاخد نص واحد، و [[.Count]] هيبقى ١. لو محتاج سطور بسرعة: [[ReadAllLines]].` },
            { lvl: 'تحدي', t: R`function [[Measure-Average]] بتاخد scriptblock و [[-Times]] وترجّع object فيه Min و Avg و Max بالمللي ثانية، وجرّبها على [[{ Start-Sleep -Milliseconds 100 }]] خمس مرات.`, done: R`Min أصغر من أو بيساوي Avg، و Avg أصغر من أو بيساوي Max في كل تشغيلة، والـ Avg بتاع الـ sleep أكبر شوية من 100 (مش أقل أبدًا).`, sol: R`~~~powershell
function Measure-Average {
    param([Parameter(Mandatory)][scriptblock]$ScriptBlock, [int]$Times = 5)
    $ms = 1..$Times | ForEach-Object { (Measure-Command $ScriptBlock).TotalMilliseconds }
    $m = $ms | Measure-Object -Minimum -Average -Maximum
    [pscustomobject]@{ Min = [math]::Round($m.Minimum, 1); Avg = [math]::Round($m.Average, 1); Max = [math]::Round($m.Maximum, 1) }
}
Measure-Average { Start-Sleep -Milliseconds 100 } -Times 5
~~~

~~~text الناتج (7.7)
   Min    Avg    Max
   ---    ---    ---
107.00 109.80 118.40
~~~

(5.1: [[105.2]] و [[111.1]] و [[123.1]].)

**ليه:** [[Measure-Object -Minimum -Average -Maximum]] بيحسب التلاتة مرة واحدة. Min ≤ Avg ≤ Max دايمًا، والمتوسط أكبر من 100 لأن [[Start-Sleep]] بيستنى **على الأقل** الوقت ده، وفوقه وقت تشغيل الأمر نفسه.

**الغلطة الشائعة:** تقيس بـ [[Get-Date]] قبل وبعد: دقته أقل من الـ Stopwatch اللي [[Measure-Command]] بيستخدمه.` },
          ],
          deep: {
            why: R`«ده بطيء» إحساس، و Measure-Command بيحوّله رقم. قبل ما تعدّل سكربت عشان تسرّعه، قيس: يمكن البطء في حتة تانية خالص. وبعد التعديل قيس تاني عشان تتأكد إنه اتحسّن فعلًا. ونفس الحكاية للـ profile: كل إضافة شكلها حلو بس بتاخد من وقت فتح كل نافذة.`,
            how: R`[[Measure-Command]] بيشغّل الكود في نفس الـ scope بتاعك، فأي متغير اتعمل جواه ([[$arr]] مثلًا) بيفضل موجود بعدها (جربتها في 5.1 و 7). والـ output بيترمي، لكن [[Write-Host]] بيبان لأنه مش output (درس «Write-Host والـ output»).

القياس مرة واحدة مش دقيق: أول تشغيل بيبقى أبطأ (تحميل موديولات وتجهيز الكود)، والجهاز بيعمل حاجات تانية في نفس الوقت. اعمله كذا مرة وخد المتوسط: [[1..5 | ForEach-Object { (Measure-Command { ... }).TotalMilliseconds } | Measure-Object -Average]].

للأوامر الخارجية نفس الفكرة: [[(Measure-Command { npm run build | Out-Default }).TotalSeconds]] بيوريك ناتج الـ build وبيقيسه. وفي PowerShell 7، [[Get-History]] فيه [[Duration]] لكل أمر شغّلته، فـ [[Get-History | Select-Object -Last 1 CommandLine, Duration]] بيقولك آخر أمر خد قد إيه من غير ما تعيده (في 5.1 الخاصية دي مش موجودة).

ولو عايز تقيس حتت جوه سكربت: [[$sw = [System.Diagnostics.Stopwatch]::StartNew()]] في الأول و [[$sw.Elapsed]] عند أي نقطة (زي check-site.ps1).`,
            when: R`لما سكربت أو build حاسس إنه بطيء، أو بتختار بين طريقتين، أو بعد ما تزوّد حاجة في الـ profile، أو عايز تثبت لحد إن التعديل سرّع فعلًا.`,
            mistakes: R`تقرا [[.Seconds]] أو [[.Milliseconds]] بدل [[.TotalSeconds]]، فـ 2.4 ثانية تطلع «400 ملّي». أو تقيس مرة واحدة وتحكم. أو تستغرب إن الأمر «مطبعش حاجة» (Measure-Command بيرمي الـ output). أو تقارن حاجة نزلت من النت أول مرة بنفس الحاجة وهي جاية من الكاش.`
          },
          teach: R`## الفكرة: شغّل الكود وقيس وقته

[[Measure-Command { كود }]] بيشغّل الكود اللي بين [[{ }]] ويرجّعلك خد قد إيه. كل الأرقام تحت من تشغيل المثال كسكربت في PowerShell 7.6 و 5.1 على لابتوب Ryzen 9، وأرقامك هتختلف حسب جهازك.

---

## ١. أبسط قياس

~~~powershell
Measure-Command { Start-Sleep -Milliseconds 300 }
~~~

[[Start-Sleep -Milliseconds 300]] بيستنى 300 ملّي ثانية (يعني 0.3 ثانية). والناتج object نوعه [[TimeSpan]] (مدة)، وفيه خانات كتير، أهمها:

~~~text الناتج (مختصر)
Seconds           : 0
Milliseconds      : 313
TotalSeconds      : 0.3134424
TotalMilliseconds : 313.4424
~~~

313 مش 300: الـ 13 الزيادة وقت تشغيل الأمر نفسه.

### [[Seconds]] ولا [[TotalSeconds]]؟

- [[TotalSeconds]] المدة **كلها** بالثواني.
- [[Seconds]] **جزء** الثواني بس من المدة، من غير الدقايق والملّي.

جربت مدة 2.4 ثانية: [[Seconds]] طلعت [[2]] و [[Milliseconds]] طلعت [[400]] و [[TotalSeconds]] طلعت [[2.4]]. فلو قريت [[.Milliseconds]] لوحدها هتفتكر الأمر خد 400 ملّي. استخدم الـ Total دايمًا.

---

## ٢. وقت فتح PowerShell

~~~powershell
(Measure-Command { pwsh -NoProfile -c exit }).TotalMilliseconds
(Measure-Command { pwsh -c exit }).TotalMilliseconds
~~~

- [[pwsh -c exit]] افتح PowerShell جديد، ونفّذ أمر [[exit]] (اقفل). يعني بنقيس الفتح والقفل بس.
- [[-NoProfile]] من غير ملف الـ profile بتاعك.
- الأقواس بتشغّل [[Measure-Command]] الأول، و [[.TotalMilliseconds]] بتاخد الرقم بس.

~~~text الناتج
383.3063
345.3054
~~~

على الجهاز ده الـ profile تقريبًا فاضي، فالفرق مجرد تذبذب (التاني طلع أسرع بالصدفة). لو عندك oh-my-posh وموديولات في الـ profile، السطر التاني هيطلع أبطأ بفرق واضح، والفرق ده هو تمنهم في كل نافذة.

---

## ٣. مقارنة طريقتين

### الطريقة الأولى: [[+=]]

~~~powershell
$a = Measure-Command { $arr = @(); foreach ($i in 1..20000) { $arr += $i } }
~~~

- [[@()]] array فاضية.
- [[1..20000]] الأرقام من 1 لـ 20000، و [[foreach ($i in ...)]] لف عليهم واحد واحد.
- [[$arr += $i]] زوّد الرقم. المشكلة إن الـ array في .NET حجمها ثابت، فكل [[+=]] بيعمل array جديدة وينسخ فيها كل اللي فات. 20000 مرة نسخ.
- [[$a =]] بنحفظ الـ TimeSpan عشان نطبعه بعدين.

### الطريقة التانية: خزّن ناتج اللوب

~~~powershell
$b = Measure-Command { $arr = foreach ($i in 1..20000) { $i } }
~~~

كل لفة بتطلّع [[$i]] كـ output، و PowerShell بيجمع الـ output كله ويحطه في [[$arr]] مرة واحدة في الآخر. نفس النتيجة ([[$arr.Count]] طلعت [[20000]] في الحالتين).

### الطباعة

~~~powershell
"+= : {0:N2}s   foreach = : {1:N2}s" -f $a.TotalSeconds, $b.TotalSeconds
~~~

[[-f]] بيحط أول قيمة مكان [[{0}]] والتانية مكان [[{1}]]. و [[:N2]] بعد الرقم معناها «رقم بخانتين بعد العلامة» (1.23456 بقت 1.23).

~~~text الناتج في PowerShell 7.6
+= : 0.83s   foreach = : 0.03s
~~~

~~~text الناتج في Windows PowerShell 5.1
+= : 10.70s   foreach = : 0.02s
~~~

في 5.1 الفرق أكتر من 500 مرة. PowerShell 7.5 حسّن [[+=]] كتير، بس لسه أبطأ بمراحل.

---

## ٤. حاجة لازم تعرفها: الـ output بيختفي

[[Measure-Command { "hello" }]] مش بيطبع [[hello]]: الأمر بيرمي أي output للكود اللي بيقيسه، وبيرجّع الـ TimeSpan بس. لو عايز تشوف الناتج وانت بتقيس، حط [[| Out-Default]] جوه الـ [[{ }]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تقيس كود | [[Measure-Command { ... }]] |
| الرقم بالثواني | [[(Measure-Command { ... }).TotalSeconds]] |
| تشوف الناتج كمان | [[{ ... | Out-Default }]] |
| تطبع برقمين عشريين | [["{0:N2}" -f $x]] |

وقيس أكتر من مرة قبل ما تحكم، واقرا [[Total...]] مش [[Seconds]].`,
          lines: [
            "قيس أمر بسيط: الناتج TimeSpan بكل الوحدات.",
            "وقت فتح PowerShell من غير profile بالملّي ثانية.",
            "وقت فتحه بالـ profile بتاعك: الفرق هو تمن إضافاتك.",
            "الطريقة الأولى: array و [[+=]] لعشرين ألف رقم.",
            "الطريقة التانية: خزّن ناتج اللوب كله مرة واحدة.",
            "اطبع الوقتين برقمين بعد العلامة ([[-f]] و [[:N2]])."
          ],
          sol: R`جربتها على PowerShell 7.6.6: [[ForEach-Object]] (الـ pipeline) خد [[0.49]] ثانية، و [[foreach]] (اللوب) خد [[0.10]]، يعني اللوب أسرع حوالي 5 مرات، لأن الـ pipeline بيعدّي كل عنصر على أمر لوحده. وعلى 5.1 كانوا [[0.44]] و [[0.06]]. أرقامك هتختلف حسب الجهاز، المهم النسبة. والمرة التانية غالبًا أسرع شوية من الأولى، فقيس أكتر من مرة.

ومثال الـ array: على PowerShell 7.6 الـ [[+=]] لـ 20000 عنصر خد حوالي ثانية، وتخزين ناتج الـ foreach مرة واحدة خد حوالي [[0.01]] ثانية. وعلى Windows PowerShell 5.1 الـ [[+=]] خد [[11.7]] ثانية (PowerShell 7.5 حسّن [[+=]] كتير، بس لسه أبطأ بفرق كبير). و [[Measure-Command { Start-Sleep -Milliseconds 300 }]] رجّع [[TotalMilliseconds : 325.0354]]: الـ 25 الزيادة وقت تشغيل الأمر نفسه. وفتح PowerShell 7 من غير profile خد حوالي 300 ملّي ثانية.`,
          solCode: R`(Measure-Command { 1..100000 | ForEach-Object { $_ * 2 } }).TotalSeconds
(Measure-Command { foreach ($n in 1..100000) { $n * 2 } }).TotalSeconds`
        },
        {
          cmd: "Start-Job",
          title: "شغّل حاجة في الخلفية وكمّل شغلك",
          desc: R`[[Start-Job]] بيشغّل كود في الخلفية في PowerShell تاني مستقل، والترمنال يرجعلك على طول تكمّل شغلك، وبعدين تجيب الناتج لما يخلص. زي [[&]] في آخر الأمر في bash و [[jobs]] هناك.

كل شغلانة اسمها job ليها رقم واسم وحالة. و [[-Name size]] اسم تنادي بيه الـ job بدل الرقم. والكود بين [[{ }]] بيشتغل في عملية تانية مش شايفة متغيراتك، فـ [[$using:folder]] بتبعتله قيمة المتغير [[$folder]] من عندك. و [[Get-Job]] بيعرض كل الـ jobs: [[State]] ([[Running]] شغالة و [[Completed]] خلصت و [[Failed]] فشلت) و [[HasMoreData]] (فيه ناتج لسه مقريتهوش).

[[Receive-Job]] بيجيب الناتج: [[-Wait]] يستنى لو لسه شغالة، و [[-AutoRemoveJob]] يمسحها من الليستة بعد ما يجيب ناتجها (من غيره بتفضل في [[Get-Job]]). و [[Remove-Job]] بيمسح job (ولو لسه شغالة محتاج [[-Force]]).

في PowerShell 7 فيه اختصار: [[&]] في آخر أي أمر بيعمله job على طول زي bash، فـ [[$j = ping -n 4 github.com &]] بيحط الـ job في [[$j]]. و [[Start-ThreadJob]] (موجود في 7 من غير تسطيب) نفس الفكرة بس في thread جوه نفس العملية، فبيبدأ أسرع بكتير وأخف على الرام.`,
          example: R`$folder = "$HOME\Downloads"
Start-Job -Name size { [math]::Round((Get-ChildItem $using:folder -Recurse -File | Measure-Object Length -Sum).Sum / 1GB, 2) }
Get-Job
Receive-Job -Name size -Wait -AutoRemoveJob
$j = ping -n 4 github.com &
$j | Receive-Job -Wait -AutoRemoveJob
Start-ThreadJob { Invoke-RestMethod https://api.github.com/zen } | Receive-Job -Wait -AutoRemoveJob`,
          try: R`ابدأ job بيحسب حجم فولدر كبير (زي [[C:\Windows]] مع [[-ErrorAction SilentlyContinue]])، وفي نفس الوقت اشتغل عادي في الترمنال، وبعدين هات الناتج.`,
          practice: [
            { lvl: 'سريع', t: R`[[$j = Start-Job { Start-Sleep 3; 'done' }]]، واكتب [[$j.State]] على طول، وبعد ٥ ثواني تاني، وبعدين [[Receive-Job $j]].`, done: R`الأول [[Running]] والتاني [[Completed]]، و [[Receive-Job]] بيطبع [[done]]، والترمنال كان فاضي ليك طول الوقت.`, sol: R`~~~powershell
$j = Start-Job { Start-Sleep 3; 'done' }
$j.State
Start-Sleep 5
$j.State
Receive-Job $j
Remove-Job $j
~~~

~~~text الناتج (7.7 و 5.1)
Running
Completed
done
~~~

**ليه:** [[Start-Job]] بيشغّل الـ scriptblock في PowerShell تاني في الخلفية وبيرجّع على طول، فأول [[State]] [[Running]]. بعد ٥ ثواني الـ ٣ ثواني بتوع الـ job خلصوا. [[Receive-Job]] بيجيب الناتج، و [[Remove-Job]] بيشيله من [[Get-Job]].

**الغلطة الشائعة:** [[Receive-Job]] مرتين: التانية فاضية، لأن الناتج بيتشال بعد ما بيتقري (إلا لو [[-Keep]]).` },
            { lvl: 'تطبيق', t: R`٣ jobs كل واحد بيعدّ ملفات فولدر مختلف (المسار بيوصل بـ [[$using:]])، وبعدين [[Wait-Job]] و [[Receive-Job]]، وقيس الكل بـ [[Measure-Command]] قدّام نفس العدّ ورا بعض من غير jobs.`, done: R`الأرقام هي هي في الطريقتين. ولو الفولدرات صغيرة الـ jobs أبطأ، لأن كل [[Start-Job]] بيفتح PowerShell جديد وده لوحده بياخد وقت. التوازي بيكسب بس لما الشغل نفسه تقيل.`, sol: R`~~~powershell
$dirs = "$PWD\f1", "$PWD\f2", "$PWD\f3"     # فيهم 30 و 20 و 10 ملفات
$tj = Measure-Command {
    $jobs = foreach ($d in $dirs) { Start-Job { '{0}={1}' -f (Split-Path -Leaf $using:d), @(Get-ChildItem $using:d -File).Count } }
    $script:res = $jobs | Wait-Job | Receive-Job
    $jobs | Remove-Job
}
$ts = Measure-Command { $script:res2 = foreach ($d in $dirs) { '{0}={1}' -f (Split-Path -Leaf $d), @(Get-ChildItem $d -File).Count } }
'jobs:   ' + ($res -join ' ') + '  ms=' + [int]$tj.TotalMilliseconds
'serial: ' + ($res2 -join ' ') + '  ms=' + [int]$ts.TotalMilliseconds
~~~

~~~text الناتج (7.7)
jobs:   f1=30 f2=20 f3=10  ms=700
serial: f1=30 f2=20 f3=10  ms=18
~~~

(5.1: [[441]] مقابل [[5]]، ونفس الأرقام.)

**ليه:** [[$using:d]] بيبعت قيمة المتغير للـ job، لأن الـ job عملية تانية متشوفش متغيراتك. الأرقام هي هي، بس الـ jobs أبطأ بكتير: كل [[Start-Job]] بيفتح [[pwsh]] أو [[powershell]] جديد (مئات المللي)، والعدّ نفسه مللي ثواني. التوازي بيكسب لما كل حتة شغل تاخد ثواني (تنزيل، ضغط، اختبارات).

**بديل أخف في 7:** [[Start-ThreadJob]] أو [[ForEach-Object -Parallel]] بيشتغلوا في نفس العملية، فالبداية أسرع بكتير.

**الغلطة الشائعة:** [[Start-Job { Get-ChildItem $d }]] من غير [[$using:]]: [[$d]] جوه الـ job فاضي، فـ [[Get-ChildItem]] هيعدّ الفولدر الافتراضي للـ job.` },
            { lvl: 'تحدي', t: R`[[$a = Start-Job { throw 'boom' }]] و [[$b = Start-Job { Get-Item C:\nope }]]، و [[Wait-Job $a, $b]]، وقارن [[.State]] بتاع الاتنين، وبعدين [[Receive-Job $b]].`, done: R`الأول [[Failed]] والتاني [[Completed]] رغم إن فيه error، لأن error بتاع Get-Item مش بيوقف. و [[Receive-Job $b]] بيطلّع الـ error الأحمر. يعني [[State]] لوحده مش كفاية تعرف الشغل نجح: افحص الـ errors كمان (اتجرب على 7.7 و 5.1).`, sol: R`~~~powershell
$a = Start-Job { throw 'boom' }
$b = Start-Job { Get-Item C:\nope }
Wait-Job $a, $b | Out-Null
'a: ' + $a.State + '; b: ' + $b.State
$b.ChildJobs[0].Error.Count
Receive-Job $b 2>&1 | ForEach-Object { "$_" }
Remove-Job $a, $b
~~~

~~~text الناتج (7.7 و 5.1)
a: Failed; b: Completed
1
Cannot find path 'C:\nope' because it does not exist.
~~~

**ليه:** [[throw]] بيوقف الـ job فالحالة [[Failed]]. أما [[Get-Item]] على ملف مش موجود error مش بيوقف، فالـ job كمّل للآخر وبقى [[Completed]] رغم إن فيه error. [[ChildJobs[0].Error]] فيها الأخطاء، فعددها هو اللي يقولك. و [[Receive-Job $b]] بيطلّع الخطأ (هنا اتحوّل نص بـ [[2>&1]] عشان يبان في سطر).

**فحص كامل:** [[if ($j.State -eq 'Failed' -or $j.ChildJobs[0].Error.Count) { 'problem' }]]، أو جوه الـ job استخدم [[-ErrorAction Stop]] فأي خطأ يخلّيه Failed.

**الغلطة الشائعة:** [[if ($b.State -eq 'Completed') { 'ok' }]]: هيقول ok والملف مش موجود.` },
          ],
          deep: {
            why: R`حاجات بتاخد وقت ومش محتاج تتفرج عليها: حساب حجم فولدرات، أو ping طويل، أو تحميل، أو build. بدل ما تفتح تاب تاني وتنسى فيه إيه، Start-Job بيشغّلها في الخلفية وتجيب النتيجة لما تحتاجها. وفي سكربت تقدر تشغّل كذا حاجة مع بعض وتستناهم كلهم بـ [[Wait-Job]].`,
            how: R`[[Start-Job]] بيفتح عملية [[pwsh]] جديدة لكل job، وده بياخد وقت ورام، والناتج بيرجعلك نسخة من البيانات (serialized) مش الـ object الأصلي بالـ methods بتاعته. [[Start-ThreadJob]] بيشتغل في thread جوه نفس العملية، فأسرع وأخف، و [[-ThrottleLimit]] بيحدد كام واحد يشتغل مع بعض. ودا نفس اللي [[ForEach-Object -Parallel]] بيستخدمه.

الفولدر اللي الـ job بيبدأ فيه: في PowerShell 7 الفولدر الحالي بتاعك، وفي 5.1 فولدر Documents (جربتها في الاتنين)، فاستخدم مسارات كاملة أو [[$using:PWD]]. و [[&]] في آخر الأمر مش موجود في 5.1 (بيطلع [[The ampersand (&) character is not allowed]]).

الـ jobs عايشة طول ما النافذة مفتوحة: لو قفلت PowerShell كل الـ jobs بتتقفل. لو عايز حاجة تكمّل بعد ما تقفل، ده Start-Process (برنامج منفصل) أو Task Scheduler أو BITS للتحميل.

[[Wait-Job -Timeout 60]] بيستنى لحد 60 ثانية بس، و [[Stop-Job]] بيوقف واحدة شغالة. ولو job فشلت، [[Receive-Job]] بيطبع الـ error بتاعها.`,
            when: R`أي أمر بياخد أكتر من كام ثانية ومش محتاج تتفرج عليه، أو سكربت عايز يعمل كذا حاجة مستقلة مع بعض (يكلّم كذا API أو يفحص كذا سيرفر) بدل واحدة ورا التانية.`,
            mistakes: R`تستخدم متغير من بره جوه الـ job من غير [[$using:]] فيبقى فاضي. أو تعمل [[Start-Job]] لـ 100 حاجة صغيرة فكل واحدة تفتح pwsh جديد وتبقى أبطأ من إنك تعملهم ورا بعض ([[Start-ThreadJob]] أو [[-Parallel]] أحسن). أو تنسى [[Receive-Job]] وتسيب jobs خلصت مالية [[Get-Job]]. أو تشغّل في job حاجة بتسأل سؤال (Read-Host أو تأكيد) فتفضل مستنية للأبد. أو تقفل النافذة وتفتكر الـ job كمّل.`
          },
          teach: R`## الفكرة: ابدأ الشغلانة، وكمّل، وهات النتيجة بعدين

[[Start-Job]] بيشغّل كود في PowerShell تاني في الخلفية، والترمنال يرجعلك على طول. والشغلانة دي اسمها **job**، ليها رقم واسم وحالة. المثال اتشغّل كسكربت في PowerShell 7.6.

---

## ١. ابدأ job

~~~powershell
$folder = "$HOME\Downloads"
Start-Job -Name size { [math]::Round((Get-ChildItem $using:folder -Recurse -File | Measure-Object Length -Sum).Sum / 1GB, 2) }
~~~

### الكود اللي جوه، من جوه لبرة

| الحتة | بتعمل إيه |
|---|---|
| [[Get-ChildItem $using:folder -Recurse -File]] | كل الملفات في الفولدر وكل اللي جواه |
| [[Measure-Object Length -Sum]] | اجمع خانة [[Length]] (الحجم بالبايت) |
| [[( ).Sum]] | خد المجموع |
| [[/ 1GB]] | حوّله جيجا |
| [[[math]::Round(..., 2)]] | قرّبه لرقمين بعد العلامة |

### ليه [[$using:]]؟

الـ job بيشتغل في **عملية تانية** (pwsh جديد)، ومش شايف المتغيرات اللي عندك. [[$using:folder]] معناها «ابعت للـ job قيمة [[$folder]] من عندي». جربت:

~~~text الناتج
Start-Job { "[$outer]" }        →  []
Start-Job { "[$using:outer]" }  →  [hello]
~~~

([[$outer]] كان [["hello"]] بره.) من غير [[$using:]] المتغير فاضي، ومن غير أي error.

### اللي بيطبعه Start-Job

~~~text الناتج
Id Name PSJobTypeName State   HasMoreData
-- ---- ------------- -----   -----------
 1 size BackgroundJob Running        True
~~~

[[-Name size]] الاسم اللي هننادي بيه. و [[State Running]] لسه شغال، والترمنال رجعلك من غير ما يستنى.

---

## ٢. الحالة: [[Get-Job]]

~~~powershell
Get-Job
~~~

نفس الجدول: كل الـ jobs بتاعة النافذة دي.

| العمود | معناه |
|---|---|
| [[State]] | [[Running]] شغال، [[Completed]] خلص، [[Failed]] فشل |
| [[HasMoreData]] | فيه ناتج لسه مقريتهوش |
| [[PSJobTypeName]] | نوعه: [[BackgroundJob]] (عملية منفصلة) أو [[ThreadJob]] |

---

## ٣. هات الناتج: [[Receive-Job]]

~~~powershell
Receive-Job -Name size -Wait -AutoRemoveJob
~~~

- [[-Wait]] لو لسه شغال استنى لحد ما يخلص.
- [[-AutoRemoveJob]] بعد ما تجيب الناتج امسح الـ job من الليستة.

~~~text الناتج
5.36
~~~

حجم Downloads بالجيجا. وبعدها [[Get-Job]] بقى فاضي (العدد [[0]]).

---

## ٤. اختصار PowerShell 7: [[&]] في الآخر

~~~powershell
$j = ping -n 4 github.com &
$j | Receive-Job -Wait -AutoRemoveJob
~~~

[[&]] في **آخر** الأمر (زي bash) بيحوّله job على طول. و [[ping -n 4]] يبعت 4 طلبات. [[$j]] طلع job نوعه [[PSRemotingJob]] وحالته [[Running]]، وبعد Receive-Job آخر الناتج:

~~~text الناتج (آخر 3 سطور)
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 65ms, Maximum = 95ms, Average = 73ms
~~~

في Windows PowerShell 5.1 ده مش موجود:

~~~text الناتج في 5.1
The ampersand (&) character is not allowed. The & operator is reserved for future use; ...
~~~

---

## ٥. [[Start-ThreadJob]]: أخف وأسرع

~~~powershell
Start-ThreadJob { Invoke-RestMethod https://api.github.com/zen } | Receive-Job -Wait -AutoRemoveJob
~~~

نفس الفكرة، بس الكود بيشتغل في **thread** جوه نفس العملية بدل pwsh جديد. و [[https://api.github.com/zen]] بيرجّع جملة عشوائية:

~~~text الناتج (بيتغير كل مرة)
Half measures are as bad as nothing at all.
~~~

والفرق في السرعة، قست job بيرجّع [[1]] بس:

| النوع | الوقت |
|---|---|
| [[Start-Job]] | حوالي 531 ملّي ثانية (بيفتح pwsh جديد) |
| [[Start-ThreadJob]] | حوالي 44 ملّي ثانية |

---

## ٦. parameters الـ jobs: تبعت قيم، تشغّل ملف، تجهّز الجلسة، وتقرا من غير ما تمسح

كل job بيشتغل في عملية PowerShell منفصلة، فمبيشوفش متغيراتك ولا دوالك ولا فولدرك. الـ parameters دي هي الطريقة اللي بتديله بيها اللي محتاجه:

~~~powershell
New-Item -ItemType Directory jobs | Out-Null
'param($n) "file job got $n"' | Set-Content jobs\task.ps1
$j1 = Start-Job -Name sq -ScriptBlock { param($a, $b) $a * $b } -ArgumentList 6, 7
$j2 = Start-Job -FilePath jobs\task.ps1 -ArgumentList 5
$j3 = Start-Job -ScriptBlock { "got: $input" } -InputObject 'report.csv'
$j4 = Start-Job -InitializationScript { function Get-Greeting { 'hi from init' } } -ScriptBlock { Get-Greeting }
$j5 = Start-Job -ScriptBlock { (Get-Location).Path | Split-Path -Leaf } -WorkingDirectory (Resolve-Path jobs).Path
$j6 = Start-Job -ScriptBlock { $PSVersionTable.PSEdition } -PSVersion 5.1
Wait-Job $j1, $j2, $j3, $j4, $j5, $j6 | Out-Null
Receive-Job -Name sq -Keep
Receive-Job -Job $j1
@(Receive-Job -Job $j1).Count
Receive-Job -Job $j2, $j3, $j4, $j5, $j6
$j7 = Start-Job { Start-Sleep 1; 'done late' }
Receive-Job -Job $j7 -Wait -AutoRemoveJob
@(Get-Job -Id $j7.Id -ErrorAction SilentlyContinue).Count
Get-Job | Remove-Job
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7
42
42
0
file job got 5
got: report.csv
hi from init
jobs
Desktop
done late
0
~~~

في Windows PowerShell 5.1 [[-WorkingDirectory]] مش موجود ([[A parameter cannot be found that matches parameter name 'WorkingDirectory'.]]) فالسطور اللي بعده وقعت. في 5.1 ابعت الفولدر كـ argument واعمل [[Set-Location]] كأول سطر جوه الـ scriptblock: [[$j5 = Start-Job -ScriptBlock { param($d) Set-Location $d; (Get-Location).Path | Split-Path -Leaf } -ArgumentList (Resolve-Path jobs).Path]]. شغّلت البلوك كله في 5.1 بالسطر ده بدل [[-WorkingDirectory]]، وطلّع نفس العشر سطور اللي فوق بالظبط، ومنهم [[jobs]] و [[Desktop]]. يعني [[-PSVersion 5.1]] موجود في 5.1 كمان واشتغل.

| الـ parameter | بيعمل إيه | إمتى بتستخدمه |
|---|---|---|
| [[Start-Job -Name sq]] | اسم للـ job بدل رقم، فتقدر تقول [[Receive-Job -Name sq]] | أكتر من job شغالين وعايز تعرف مين مين |
| [[Start-Job -ArgumentList 6, 7]] | قيم بتتبعت للـ [[param()]] اللي جوه الـ scriptblock بالترتيب. ده الطريق الوحيد تقريبًا تدي الـ job قيمة من متغيراتك (أو [[$using:]]) | دايمًا لما الـ job محتاج قيمة من برّه |
| [[Start-Job -FilePath jobs\task.ps1]] | بيشغّل سكربت من ملف كـ job بدل scriptblock، ومعاه [[-ArgumentList]] للـ [[param()]] بتاعه | سكربت جاهز عايزه يشتغل في الخلفية |
| [[Start-Job -InputObject 'report.csv']] | قيمة بتوصل للـ job في [[$input]] كأنها جاية من pipe | الـ scriptblock مكتوب يقرا من الـ pipe |
| [[Start-Job -InitializationScript { ... }]] | كود بيتنفّذ في عملية الـ job **قبل** الـ scriptblock، زي تعريف دوال أو [[Import-Module]] | الـ job محتاج دالة أو موديول عندك، لأنه مش بيشوف دوال جلستك |
| [[Start-Job -WorkingDirectory (Resolve-Path jobs).Path]] | الفولدر اللي الـ job هيبدأ فيه. اديله مسار كامل: لما اديته [[jobs]] نسبي وقع بـ [[Cannot find path 'jobs' because it does not exist.]] لأن الـ job بيبدأ في مكان تاني ويحسب منه. PowerShell 7 بس | الـ job هيقرا أو يكتب ملفات بمسارات نسبية |
| [[Start-Job -PSVersion 5.1]] | في PowerShell 7 على ويندوز: بيشغّل الـ job في Windows PowerShell 5.1، فـ [[PSEdition]] طلع [[Desktop]] (7 بيقول [[Core]]) | أمر أو موديول شغال في 5.1 بس، وانت شغال في 7 |
| [[Start-Job -Credential $cred]] | بيشغّل الـ job بيوزر تاني. من غيره الـ job بيشتغل باليوزر الحالي، ولو كتبت اسم يوزر بس بيسألك على الباسورد (من صفحة Start-Job في دليل Microsoft، متجربتش هنا لأنها محتاجة يوزر تاني على الجهاز) | مهمة لازم تشتغل بصلاحيات حساب خدمة أو أدمن |
| [[Receive-Job -Keep]] | بيقرا النتيجة ويسيبها في الـ job. من غيره النتيجة بتتمسح بعد أول قراية: [[Receive-Job -Job $j1]] التانية لسه رجّعت [[42]] لأن الأولى كانت [[-Keep]]، والتالتة رجّعت ولا حاجة ([[0]]) | تبص على نتيجة job شغال وترجعله تاني |
| [[Receive-Job -Job $j2, $j3]] | الـ job نفسه كـ object (أو أكتر من واحد). ده اللي بيحصل لما تعمل [[$j \| Receive-Job]] | معاك الـ object من [[Start-Job]] |
| [[Receive-Job -Name sq]] | بيقرا نتيجة الـ job بالاسم اللي اديته في [[Start-Job -Name]] بدل الرقم أو الـ object | سكربت بيشغّل كذا job متسمية ([[backup]] و [[report]]) وبيقرا كل واحد باسمه |
| [[Receive-Job -Wait]] | يستنى الـ job يخلص الأول وبعدين يقرا. من غيره بيرجّع اللي خلص لحد دلوقتي بس | سكربت محتاج النتيجة قبل ما يكمل |
| [[Receive-Job -AutoRemoveJob]] | مع [[-Wait]]: يمسح الـ job بعد ما يقراه، فـ [[Get-Job -Id]] مبقاش لاقيه ([[0]]) | متسيبش jobs خلصانة متكومة في الجلسة |

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تبدأ في الخلفية | [[Start-Job -Name x { ... }]] أو [[أمر &]] (7 بس) |
| متغير من بره | [[$using:name]] |
| تشوف الحالة | [[Get-Job]] |
| تجيب الناتج وتمسحه | [[Receive-Job -Name x -Wait -AutoRemoveJob]] |
| أخف وأسرع | [[Start-ThreadJob { ... }]] |

والـ jobs بتموت لما تقفل النافذة.`,
          lines: [
            "الفولدر اللي هنحسب حجمه.",
            "ابدأ job اسمها size في الخلفية، و [[$using:folder]] بيبعتلها قيمة المتغير.",
            "اعرض الـ jobs وحالتها.",
            "استنى لحد ما تخلص، وهات الناتج، وامسحها من الليستة.",
            "PowerShell 7: [[&]] في آخر أي أمر بيشغّله job.",
            "هات ناتج الـ ping لما يخلص.",
            "thread job (أخف وأسرع) بيكلّم API، وهات الناتج على طول."
          ],
          sol: R`جربت المثال على PowerShell 7.6: [[Start-Job]] طبع سطر الـ job على طول ([[1  size  BackgroundJob  Running]]) والترمنال رجعلي، و [[Get-Job]] طلع نفس السطر و [[HasMoreData True]]، و [[Receive-Job -Wait]] استنى ثواني وطلع [[5.32]] (حجم Downloads عندي بالجيجا). و [[ping ... &]] رجّع job، و [[Receive-Job]] طبع ناتج ping كامل، و [[Start-ThreadJob]] رجّع جملة من GitHub زي [[Accessible for all.]] (بتتغير كل مرة). وفي الآخر [[Get-Job]] بقى فاضي بسبب [[-AutoRemoveJob]].

في تجربتك: الـ job بتاع [[C:\Windows]] بياخد دقيقة أو أكتر وانت شغال عادي، و [[Get-Job win]] هتلاقيه Running، ولما يبقى Completed هات الناتج. ولو نسيت [[$using:]] مع متغير من بره، الـ job هيشوفه فاضي: جربت [[$outer = "hello"]] وجوه الـ job [[$outer]] طلع فاضي و [[$using:outer]] طلع [[hello]].`,
          solCode: R`Start-Job -Name win { (Get-ChildItem C:\Windows -Recurse -File -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum / 1GB }
Get-Job win
Receive-Job -Name win -Wait -AutoRemoveJob`
        },
        {
          cmd: "Out-GridView",
          title: "جدول تفاعلي تفلتر وتختار منه",
          desc: R`[[Out-GridView]] (اختصاره [[ogv]]) بيعرض أي ناتج في نافذة جدول: ترتب بالضغط على العمود، وتكتب في خانة Filter اللي فوق تفلتر الصفوف، وتضيف شروط بـ «Add criteria». ومع [[-PassThru]] بيبقى أداة اختيار: تحدد صفوف (Ctrl أو Shift مع الكليك) وتدوس OK فيرجعوا للـ pipeline ويكمّلوا للأمر اللي بعده.

[[-Title]] عنوان النافذة. والسطر التاني بيعرض العمليات بعمود محسوب [[@{ n = "RAM_MB"; e = { ... } }]] (زي درس Get-CimInstance) فيه الرام بالميجا، وبعد ما تختار وتدوس OK بيروحوا لـ [[Stop-Process]] بـ [[-WhatIf]] (يقولك هيقفل إيه من غير ما يقفل). و Stop-Process بيعرف يقرا الـ [[Id]] من أي object جاله. و [[-OutputMode Single]] بيسمح باختيار صف واحد بس، و [[Invoke-Item]] بيفتح الملف المختار. و [[-Wait]] بيخلي الأمر يستنى لحد ما تقفل النافذة، وده لازم لو بتشغّله من سكربت بـ [[pwsh -File]]، وإلا السكربت يخلص والنافذة تتقفل معاه.

ويندوز بس، ومحتاج واجهة رسومية (مش هيشتغل في SSH ولا على Windows Server Core). كان موجود في 5.1، واختفى في PowerShell 6، ورجع في PowerShell 7 على ويندوز.`,
          example: R`Get-Service | Out-GridView
Get-Process | Select-Object Name, Id, @{ n = "RAM_MB"; e = { [math]::Round($_.WorkingSet64 / 1MB) } } | Out-GridView -Title "Pick processes to stop" -PassThru | Stop-Process -WhatIf
Get-ChildItem $HOME\Downloads -File | Sort-Object LastWriteTime -Descending | Out-GridView -Title "Open a file" -OutputMode Single | Invoke-Item
Import-Csv .\disk-report.csv | Out-GridView -Title "Disk report" -Wait`,
          try: R`اعرض العمليات، وفلتر بكلمة [[chrome]] أو [[code]]، ورتّب بـ RAM_MB، واختار اتنين ودوس OK، وشوف سطور What if.`,
          practice: [
            { lvl: 'سريع', t: R`[[Get-Service | Out-GridView]]، واكتب [[Running]] في خانة Filter.`, done: R`الصفوف اللي فاضلة كلها Status بتاعها Running، والعدد اللي تحت بيقل وانت بتكتب.`, sol: R`~~~powershell
Get-Service | Out-GridView
~~~

بتفتح نافذة فيها كل الخدمات. اكتب [[Running]] في خانة Filter اللي فوق: الجدول بيخبّي أي صف مفيهوش الكلمة دي في أي عمود، والعدد اللي تحت بيقل مع كل حرف.

**ده من التوثيق مش من تشغيلي:** النافذة بتفتح على الشاشة فمفتحتهاش وأنا بكتب الحل. اللي اتأكدت منه بالتشغيل في 7.7 و 5.1:

~~~powershell
[bool](Get-Command Out-GridView -ErrorAction SilentlyContinue)
(Get-Command Out-GridView).Parameters.ContainsKey('PassThru')
~~~

~~~text الناتج (7.7 و 5.1)
True
True
~~~

**ليه الكلمة في أي عمود:** خانة Filter بتدوّر في كل الأعمدة مرة واحدة. لو عايز عمود واحد بس، دوس **Add criteria** واختار [[Status]]، أو فلتر قبل النافذة: [[Get-Service | Where-Object Status -eq Running | Out-GridView]].

**الغلطة الشائعة:** تشغيله على PowerShell 7 على Linux أو Mac، أو على Windows Server Core: مفيش نافذة هناك (من التوثيق). على ويندوز موجود في الاتنين، زي ما الناتج فوق بيقول.` },
            { lvl: 'تطبيق', t: R`اعمل فولدر [[ogv-lab]] في TEMP فيه ٥ ملفات، وبعدين [[Get-ChildItem $env:TEMP\ogv-lab -File | Out-GridView -PassThru | Remove-Item -WhatIf]] واختار ٢ بـ Ctrl.`, done: R`سطرين [[What if:]] بالظبط بأسامي الملفين اللي اخترتهم، والـ ٥ ملفات لسه موجودين.`, sol: R`~~~powershell
$dir = New-Item -ItemType Directory "$env:TEMP\ogv-lab" -Force
1..5 | ForEach-Object { Set-Content "$dir\file$_.txt" x }
Get-ChildItem $env:TEMP\ogv-lab -File | Out-GridView -PassThru | Remove-Item -WhatIf
(Get-ChildItem $env:TEMP\ogv-lab -File).Count
~~~

النافذة بتطلع بالـ ٥ ملفات. دوس على [[file2.txt]] وبعدين Ctrl+Click على [[file3.txt]] ودوس **OK**: الصفين دول بس بيكمّلوا في الـ pipeline لـ [[Remove-Item]].

~~~text الناتج (7.7 و 5.1؛ النافذة اتبدّلت بـ Select-Object -Skip 1 -First 2 في التجربة، شرحه تحت)
What if: Performing the operation "Remove File" on target "C:\Users\student\AppData\Local\Temp\ogv-lab\file2.txt".
What if: Performing the operation "Remove File" on target "C:\Users\student\AppData\Local\Temp\ogv-lab\file3.txt".
5
~~~

**ليه:** من غير [[-PassThru]] النافذة بتعرض وبس ومبترجّعش حاجة. معاه، اللي بتختاره بيرجع objects حقيقية (FileInfo) فـ [[Remove-Item]] بياخدها زي ما تكون جاية من [[Get-ChildItem]] على طول. و [[-WhatIf]] بيقول هيمسح إيه من غير ما يمسح، فالعدد لسه ٥.

**إزاي جربته من غير نافذة:** حطيت [[Select-Object -Skip 1 -First 2]] مكان [[Out-GridView -PassThru]]: نفس الشغلانة (صفين من الخمسة يكمّلوا). ده كمان أسلوب كويس تختبر بيه سكربت فيه اختيار من نافذة.

**الغلطة الشائعة:** تنسى [[-WhatIf]] في أول تجربة، أو تدوس OK من غير ما تختار حاجة: ساعتها مفيش ولا سطر بيطلع (مفيش objects عدّت)، ودي مش مشكلة.

نضّف بعدها: [[Remove-Item $env:TEMP\ogv-lab -Recurse]].` },
            { lvl: 'تحدي', t: R`«منيو سكربتات»: اعرض ملفات [[.ps1]] في فولدر سكربتاتك بـ [[Out-GridView -OutputMode Single]]، وشغّل اللي تختاره بـ [[&]]، ولو دوست Cancel يطبع [[cancelled]] ومايشغّلش حاجة.`, done: R`اختيار سكربت بيشغّله، و Cancel أو قفل النافذة بيخلي المتغير [[$null]] فبيطبع [[cancelled]] بس، ومفيش error أحمر في الحالتين.`, sol: R`~~~powershell menu.ps1
param([string]$Folder = (Join-Path $HOME 'scripts'))
$pick = Get-ChildItem $Folder -Filter *.ps1 -File |
    Select-Object Name, LastWriteTime, FullName |
    Out-GridView -Title 'اختار سكربت' -OutputMode Single
if ($null -eq $pick) { 'cancelled'; return }
& $pick.FullName
~~~

جرّبه بفولدر فيه سكربت صغير:

~~~powershell
New-Item -ItemType Directory "$HOME\scripts" -Force | Out-Null
Set-Content "$HOME\scripts\hello.ps1" '"hello from menu"'
.\menu.ps1
~~~

~~~text الناتج لما تختار hello.ps1 ولما تدوس Cancel (7.7 و 5.1؛ النافذة اتبدّلت في التجربة بـ $pick = أول سكربت أو $null)
hello from menu
cancelled
~~~

**ليه:** [[-OutputMode Single]] بيخلّي النافذة تسمح بصف واحد بس، ويرجّعه. Cancel أو قفل النافذة بـ X بيرجّع ولا حاجة، والمتغير بيبقى [[$null]]. [[if ($null -eq $pick)]] بيمسك الحالة دي قبل ما [[&]] يحاول يشغّل [[$null.FullName]]. و [[return]] بيخرج من السكربت من غير error.

**ليه [[$null]] على الشمال:** [[$pick -eq $null]] لو [[$pick]] array بيبقى فلتر مش مقارنة. العادة في PowerShell إن [[$null]] يتحط شمال.

**ليه [[& $pick.FullName]] مش [[& $pick.Name]]:** الاسم لوحده بيدوّر في الفولدر الحالي، ومع [[NoDefaultCurrentDirectoryInExePath]] أو لو انت في فولدر تاني مش هيلاقيه. المسار الكامل بيشتغل من أي مكان.

**الغلطة الشائعة:** من غير الـ [[if]]، Cancel بيخلّي [[& $pick.FullName]] يشتغل على [[$null]]، وده الـ error اللي طلع لما جربته في 7.7 و 5.1:

~~~text الناتج
The expression after '&' in a pipeline element produced an object that was not valid. It must result in a command name, a script block, or a CommandInfo object.
~~~` },
          ],
          deep: {
            why: R`ساعات عايز تبص على بيانات كتير وتدوّر فيها بإيدك: مئات العمليات أو الخدمات أو صفوف CSV. الجدول في الترمنال بيتقطع وصعب تفلتره، و Excel كتير عليه. و [[-PassThru]] بيحل مشكلة «عايز أختار كام حاجة من لستة وأعمل فيهم حاجة» من غير ما تكتب [[Where-Object]] بشروط.`,
            how: R`[[Out-GridView]] بيعرض الخصائص اللي الـ object بيعرضها افتراضيًا، فاعمل [[Select-Object]] قبله بالأعمدة اللي عايزها بالظبط. والفلتر والترتيب جوه النافذة عرض بس؛ اللي بيرجع مع [[-PassThru]] هو الـ objects اللي اخترتها بكل خصائصها.

[[-OutputMode]] ليه 3 قيم: [[None]] (الافتراضي، عرض بس)، و [[Single]] (صف واحد)، و [[Multiple]] (أكتر من صف، وده نفس [[-PassThru]]).

في PowerShell 7 الأمر جاي في موديول Microsoft.PowerShell.Utility على ويندوز بس. على لينكس والماك أو في SSH فيه بديل جوه الترمنال نفسه: موديول [[Microsoft.PowerShell.ConsoleGuiTools]] وأمره [[Out-ConsoleGridView]] (اختصاره [[ocgv]])، بنفس الفكرة ونفس [[-OutputMode]].

مع [[-PassThru]] أو [[-OutputMode]] أو [[-Wait]] الترمنال بيستنى لحد ما تقفل النافذة، ومن غيرهم بيرجعلك على طول والنافذة فاضلة مفتوحة.`,
            when: R`استكشاف بيانات بسرعة، أو أداة صغيرة لنفسك («اختار الخدمات اللي تتقفل»، «اختار الفولدرات اللي تتضغط»)، أو تعرض نتيجة سكربت لحد مش بيحب الترمنال.`,
            mistakes: R`تشغّله في SSH أو على Server Core فيطلع error لأن مفيش شاشة. أو تحطه في سكربت بيشتغل لوحده (Task Scheduler) فيفضل مستني حد يدوس OK. أو تنسى [[-PassThru]] وتستغرب إن OK مش بيعمل حاجة. أو تبعت الاختيار لأمر خطير (Stop-Process أو Remove-Item) من غير [[-WhatIf]] الأول.`
          },
          teach: R`## الفكرة: الناتج يطلع في نافذة جدول، وتختار منه بالماوس

[[Out-GridView]] بيفتح نافذة فيها جدول بالناتج، تفلتر وترتب فيه. ومع [[-PassThru]] أو [[-OutputMode]] بيبقى «أداة اختيار»: الصفوف اللي تختارها وتدوس OK ترجع للـ pipeline وتكمّل للأمر اللي بعده. النافذة نفسها مفتحتهاش وأنا بكتب الدرس (بتستنى حد يدوس عليها)، فشكلها وسلوكها من توثيق Microsoft، وكل الحتت اللي حواليها اتجربت في PowerShell 7.6.

---

## ١. عرض بس

~~~powershell
Get-Service | Out-GridView
~~~

كل الخدمات في نافذة. فوق فيه خانة **Filter**: اللي تكتبه فيها بيفلتر الصفوف وانت بتكتب، في كل الأعمدة. والضغط على اسم عمود بيرتب بيه. و **Add criteria** بيضيف شرط على عمود معين. والترمنال بيرجعلك على طول، والنافذة فاضلة مفتوحة.

---

## ٢. اختار عمليات وابعتها لأمر تاني

~~~powershell
Get-Process | Select-Object Name, Id, @{ n = "RAM_MB"; e = { [math]::Round($_.WorkingSet64 / 1MB) } } | Out-GridView -Title "Pick processes to stop" -PassThru | Stop-Process -WhatIf
~~~

نمشي على الـ pipeline من الشمال:

### [[Select-Object Name, Id, @{ ... }]]

اختار عمودين، وزوّد عمود محسوب (calculated property): [[n]] اسمه [[RAM_MB]]، و [[e]] الكود اللي بيحسبه: [[$_.WorkingSet64]] الرام اللي العملية ماسكاها بالبايت، [[/ 1MB]] بالميجا، و [[[math]::Round]] من غير كسور. ده اللي النافذة هتعرضه. جربته من غير النافذة على أكبر 3 عمليات:

~~~text الناتج
Name                  Id  RAM_MB
----                  --  ------
Memory Compression  5344 1652.00
vmmemWSL           30620  937.00
msedgewebview2     39896  631.00
~~~

### [[Out-GridView -Title "..." -PassThru]]

- [[-Title]] عنوان النافذة.
- [[-PassThru]]: النافذة بيبقى تحتها زرارين OK و Cancel. تحدد صف أو أكتر (Ctrl أو Shift مع الكليك) وتدوس OK، فالصفوف دي بس تكمّل في الـ pipeline. الترمنال واقف لحد ما تقفل النافذة.

### [[Stop-Process -WhatIf]]

[[Stop-Process]] بيقفل عمليات، وبيعرف ياخد الـ [[Id]] من أي object جاله فيه خانة اسمها Id. و [[-WhatIf]] بيقولك «كنت هعمل إيه» من غير ما يعمله. جربت نفس السطر بس بعملية ping أنا اللي شغّلتها بدل النافذة:

~~~text الناتج
What if: Performing the operation "Stop-Process" on target "PING (10480)".
~~~

يعني الـ object اللي طالع من Select-Object وصل لـ Stop-Process صح. (وقفلت الـ ping بتاعي بعدها.)

---

## ٣. اختار ملف واحد وافتحه

~~~powershell
Get-ChildItem $HOME\Downloads -File | Sort-Object LastWriteTime -Descending | Out-GridView -Title "Open a file" -OutputMode Single | Invoke-Item
~~~

- [[Get-ChildItem ... -File]] ملفات Downloads من غير الفولدرات.
- [[Sort-Object LastWriteTime -Descending]] الأحدث الأول.
- [[-OutputMode Single]] مسموح تختار صف **واحد** بس.
- [[Invoke-Item]] بيفتح الملف المختار بالبرنامج الافتراضي بتاعه.

[[-OutputMode]] ليه 3 قيم بس (طبعتهم من الـ enum بتاعه):

| القيمة | معناها |
|---|---|
| [[None]] | عرض بس (الافتراضي) |
| [[Single]] | اختيار صف واحد |
| [[Multiple]] | أكتر من صف، زي [[-PassThru]] |

---

## ٤. اعرض واستنى: [[-Wait]]

~~~powershell
Import-Csv .\disk-report.csv | Out-GridView -Title "Disk report" -Wait
~~~

[[Import-Csv]] يقرا CSV (درس Import-Csv). و [[-Wait]] بيخلي الأمر يستنى لحد ما تقفل النافذة. ده مهم لو بتشغّل السكربت بـ [[pwsh -File]]: من غيره السكربت يخلص، و PowerShell يقفل، والنافذة تتقفل معاه قبل ما تشوفها.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تعرض بس | [[... | Out-GridView]] |
| تختار كذا صف ويكمّلوا | [[-PassThru]] أو [[-OutputMode Multiple]] |
| تختار صف واحد | [[-OutputMode Single]] |
| السكربت يستنى النافذة | [[-Wait]] |
| عنوان | [[-Title "..."]] |

ويندوز بس، ومحتاج شاشة: مش هيشتغل في SSH. وقبل ما تبعت الاختيار لأمر خطير، جرّب بـ [[-WhatIf]].`,
          lines: [
            "اعرض الخدمات في جدول تفاعلي تفلتر وترتب فيه.",
            "العمليات بعمود رام بالميجا: اختار منهم ودوس OK فيروحوا لـ Stop-Process (بـ [[-WhatIf]] للتجربة).",
            "أحدث ملفات Downloads: اختار ملف واحد ([[-OutputMode Single]]) ويتفتح.",
            "اعرض CSV في جدول، واستنى لحد ما النافذة تتقفل ([[-Wait]])."
          ],
          sol: R`(مشغّلتهوش وأنا بكتب الدرس لأنه بيفتح نافذة بتستنى إيدك؛ اللي تحت من تجربة نفس الأوامر من غير النافذة ومن توثيق Microsoft.) النافذة بتفتح بأعمدة Name و Id و RAM_MB، والكتابة في Filter بتفلتر وانت بتكتب في كل الأعمدة. وبعد OK، [[Stop-Process -WhatIf]] بيطبع سطر لكل اختيار ومش بيقفل حاجة. جربت إن الـ object اللي طالع من [[Select-Object]] بالأعمدة دي بيوصل لـ Stop-Process صح على عملية ping شغّلتها للتجربة: طلع [[What if: Performing the operation "Stop-Process" on target "PING (36240)".]]، ولما شلت [[-WhatIf]] العملية اتقفلت فعلًا.

لو دوست Cancel أو قفلت النافذة، مفيش حاجة بتعدّي للأمر اللي بعده. ولو نسيت [[-PassThru]]، OK مش هيرجع حاجة. وشيل [[-WhatIf]] بس لما تبقى متأكد من اختيارك.`
        },
        {
          cmd: "FileSystemWatcher",
          title: "راقب فولدر واعمل حاجة لما ملف يوصل",
          desc: R`[[System.IO.FileSystemWatcher]] class من .NET بيراقب فولدر ويقولك لما ملف يتعمل أو يتعدّل أو يتمسح أو يتغير اسمه. المثال بيراقب Downloads، وكل ما PDF جديد يوصل يطبع اسمه ويعمل صوت، لحد ما تدوس Ctrl+C.

[[::new($folder, "*.pdf")]] بيعمل watcher على الفولدر ده، والـ filter التاني بيحدد أنهي ملفات ([[*]] أي حروف). و [[[System.IO.WatcherChangeTypes]'Created, Renamed']] الأحداث اللي تهمنا: النص اللي فيه أسامي مفصولة بفاصلة بيتحوّل لقيمة واحدة فيها الاتنين. و Renamed مهمة هنا: المتصفح بينزّل الملف باسم مؤقت زي [[report.pdf.crdownload]] وفي الآخر بيغيّر اسمه، فلو راقبت Created بس مش هتشوفه.

[[while ($true)]] لوب مالوش نهاية. جواه [[WaitForChanged($events, 1000)]] بيستنى حدث لحد ثانية (1000 ملّي)، وبيرجع object فيه [[TimedOut]] (True لو الثانية عدّت من غير حاجة) و [[Name]] اسم الملف و [[ChangeType]] نوع الحدث. لو مفيش حاجة، [[continue]] ترجع لأول اللوب. والثانية دي مهمة: من غيرها الأمر بيستنى للأبد و Ctrl+C مش هيوقفه غير لما ملف يوصل. و [[[console]::Beep(1000, 150)]] صوت 1000 هرتز لمدة 150 ملّي ثانية.`,
          example: R`$folder = Join-Path $HOME "Downloads"
$watcher = [System.IO.FileSystemWatcher]::new($folder, "*.pdf")
$events = [System.IO.WatcherChangeTypes]'Created, Renamed'
Write-Host "Watching $folder for PDFs... Ctrl+C to stop"
while ($true) {
    $c = $watcher.WaitForChanged($events, 1000)
    if ($c.TimedOut) { continue }
    Write-Host "$(Get-Date -Format HH:mm:ss) $($c.ChangeType): $($c.Name)" -ForegroundColor Green
    [console]::Beep(1000, 150)
}`,
          try: R`شغّله، ومن نافذة تانية اعمل [[New-Item "$HOME\Downloads\test.pdf"]]، وبعدين نزّل أي PDF من المتصفح. وبعدين خليه ينقل كل PDF جديد لفولدر [[Documents\PDFs]].`,
          practice: [
            { lvl: 'سريع', t: R`[[$w = [System.IO.FileSystemWatcher]::new("$env:TEMP\fsw", "*.txt")]] (اعمل الفولدر الأول)، وبعدين [[$w.WaitForChanged('Created', 5000)]] من غير ما تعمل أي ملف، وبعدين تاني وانت بتعمل [[a.txt]] من نافذة تانية.`, done: R`الأولى بعد ٥ ثواني بترجّع [[TimedOut]] = [[True]]. والتانية بترجّع على طول [[Name]] = [[a.txt]] و [[ChangeType]] = [[Created]] و [[TimedOut]] = [[False]].`, sol: R`~~~powershell
New-Item -ItemType Directory "$env:TEMP\fsw" -Force | Out-Null
$w = [System.IO.FileSystemWatcher]::new("$env:TEMP\fsw", "*.txt")
$w.WaitForChanged('Created', 5000)
# دلوقتي شغّلها تاني، وفي نافذة تانية: Set-Content $env:TEMP\fsw\a.txt x
$w.WaitForChanged('Created', 5000)
$w.Dispose()
~~~

~~~text الناتج (7.7 و 5.1؛ في التجربة الملف اتعمل من Start-Job بعد 0.8 ثانية بدل نافذة تانية)
ChangeType : 0
Name       :
OldName    :
TimedOut   : True

ChangeType : Created
Name       : a.txt
OldName    :
TimedOut   : False
~~~

(التجربة طبعت الخصائص في سطر: [[TimedOut=True after ~5s]] للأولى و [[Name=a.txt ChangeType=Created TimedOut=False]] للتانية.)

**ليه:** [[WaitForChanged]] بيوقف السكربت لحد ما حدث من النوع ده يحصل أو المهلة تخلص (5000 مللي = ٥ ثواني). لو المهلة خلصت [[TimedOut]] بيبقى [[True]] والاسم فاضي. لو حصل حدث بيرجع على طول باسم الملف ونوع التغيير. و [[*.txt]] هو الفلتر: ملف [[a.csv]] مكانش هيصحّيه.

**[[Dispose()]]:** بيقفل المراقبة ويرجّع الموارد لويندوز. في الترمنال التفاعلي ممكن تنساه، في سكربت طويل لأ.

**الغلطة الشائعة:** الفولدر مش موجود. [[::new()]] بيرمي error، ونصّه مختلف بين الشلّين:

~~~text الناتج
7.7: The directory name 'C:\Users\student\AppData\Local\Temp\fsw' does not exist. (Parameter 'path')
5.1: The directory name C:\Users\student\AppData\Local\Temp\fsw is invalid.
~~~

عشان كده [[New-Item -Force]] الأول.` },
            { lvl: 'تطبيق', t: R`«صندوق وارد»: راقب فولدر [[inbox]]، وأي [[.csv]] يوصل انقله لـ [[processed]] وقبل اسمه الوقت ([[14-05-09_data.csv]] مثلًا).`, done: R`٣ ملفات تحطهم ورا بعض بسرعة بيتنقلوا التلاتة، و inbox بيفضل فاضي، والأسامي في processed فيها الوقت. (لو ملف ضاع، ارجع لملاحظة النقل في شرح الدرس.)`, sol: R`~~~powershell inbox.ps1
param([string]$Inbox = "$env:TEMP\inbox", [string]$Done = "$env:TEMP\processed", [int]$Seconds = 60)
New-Item -ItemType Directory $Inbox, $Done -Force | Out-Null
$w = [System.IO.FileSystemWatcher]::new($Inbox, '*.csv')
$w.EnableRaisingEvents = $true
Register-ObjectEvent $w Created -SourceIdentifier inboxCsv | Out-Null
function Move-Arrived([string]$path) {
    for ($i = 0; $i -lt 20; $i++) {
        try {
            $name = '{0}_{1}' -f (Get-Date -Format 'HH-mm-ss'), (Split-Path -Leaf $path)
            Move-Item -LiteralPath $path -Destination (Join-Path $Done $name) -ErrorAction Stop
            "moved $(Split-Path -Leaf $path)"; return
        } catch { Start-Sleep -Milliseconds 100 }
    }
    Write-Warning "could not move $path"
}
$end = (Get-Date).AddSeconds($Seconds)
try {
    while ((Get-Date) -lt $end) {
        $e = Wait-Event -SourceIdentifier inboxCsv -Timeout 1
        if ($e) { Move-Arrived $e.SourceEventArgs.FullPath; Remove-Event -EventIdentifier $e.EventIdentifier }
    }
    Get-ChildItem $Inbox -Filter *.csv -File | ForEach-Object { Move-Arrived $_.FullName }
} finally { Unregister-Event inboxCsv; $w.Dispose() }
~~~

جرّبه: شغّل [[.\inbox.ps1 -Seconds 6]]، وفي نافذة تانية (أو [[Start-Job]] زي التجربة) حط ٣ ملفات ورا بعض على طول: [[1..3 | ForEach-Object { Set-Content "$env:TEMP\inbox\data$_.csv" 'a,b' }]].

~~~text الناتج (7.7 و 5.1)
moved data1.csv
moved data2.csv
moved data3.csv
> (Get-ChildItem $env:TEMP\inbox -File).Count
0
> Get-ChildItem $env:TEMP\processed -Name
13-05-09_data1.csv
13-05-09_data2.csv
13-05-09_data3.csv
~~~

(الوقت في الأسامي هو وقت التشغيل؛ التجربة اتأكدت إن التلاتة على شكل [[^\d\d-\d\d-\d\d_data\d\.csv$]].)

**ليه بالأحداث مش [[WaitForChanged]]:** [[WaitForChanged]] بيشوف الأحداث وهو مستني بس. لو ملف وصل وانت مشغول بنقل اللي قبله بيضيع. [[Register-ObjectEvent]] من غير [[-Action]] بيحط كل حدث في طابور، و [[Wait-Event]] بياخد منه واحد واحد، فمفيش حاجة بتضيع. [[Remove-Event]] بيشيل الحدث بعد ما تخلص منه، وإلا [[Wait-Event]] هيرجّع نفس الحدث تاني.

**ليه الإعادة ٢٠ مرة:** حدث [[Created]] بيوصل أول ما الملف اتعمل، والبرنامج اللي بيكتبه ممكن يكون لسه فاتحه. [[Move-Item]] ساعتها بيفشل بـ «being used by another process»، فبنستنى 100 مللي ونحاول تاني.

**ليه السطر اللي بعد اللوب:** أي ملف وصل في آخر لحظة أو قبل التسجيل بيتنقل برضه. و [[finally]] بيضمن إن الاشتراك بيتشال حتى لو دوست Ctrl+C.

**الغلطة الشائعة:** نفس الوقت لملفين بنفس الاسم في نفس الثانية بيعمل تعارض. لو ده ممكن يحصل عندك زوّد [[fff]] (المللي ثانية) في الفورمات.` },
            { lvl: 'تحدي', t: R`نفس المراقبة بالأحداث بدل الـ loop: [[$w.EnableRaisingEvents = $true]] و [[Register-ObjectEvent $w Created -SourceIdentifier inbox -Action { ... }]]، والـ action بيزوّد الاسم في لستة global. وفي الآخر [[Unregister-Event inbox]].`, done: R`في الترمنال التفاعلي الملفات بتتسجّل وانت بتكتب أوامر تانية، وبعد [[Unregister-Event]] الأمر [[Get-EventSubscriber]] مبيطلّعش حاجة والملفات الجديدة مبتتسجّلش. وجوه سكربت (7.7 و 5.1 الاتنين): [[Start-Sleep]] واحد طويل (جرّبت ١.٥ و ٤ ثواني) الملف ماتسجّلش، لأن الـ action بيستنى لحظة فاضية بين الأوامر. ولما خليتها sleep قصير في loop أو [[Wait-Event -Timeout 1]] اتسجّل.`, sol: R`~~~powershell
New-Item -ItemType Directory "$env:TEMP\ev" -Force | Out-Null
$global:seen = [System.Collections.Generic.List[string]]::new()
$w = [System.IO.FileSystemWatcher]::new("$env:TEMP\ev")
$w.EnableRaisingEvents = $true
Register-ObjectEvent $w Created -SourceIdentifier inbox -Action { $global:seen.Add($Event.SourceEventArgs.Name) } | Out-Null
# اعمل ملفات من نافذة تانية، وبعدين:
$global:seen
Unregister-Event inbox
Get-EventSubscriber
~~~

في الترمنال التفاعلي: كل ملف بتعمله بيتضاف لـ [[$global:seen]] وانت بتكتب أوامر تانية، لأن PowerShell بيشغّل الـ action بين كل أمر والتاني. بعد [[Unregister-Event]]، [[Get-EventSubscriber]] مبيطلّعش حاجة، والملفات الجديدة مبتتضافش.

**جوه سكربت (اللي الـ done بيسأل عنه):** شغّلت نفس الكود كسكربت بـ [[-File]] بتلات طرق للاستنى، والملف اتعمل من [[Start-Job]] بعد 300 مللي:

~~~powershell
if ($Mode -eq 'sleep') { Start-Sleep -Milliseconds 1500 }
elseif ($Mode -eq 'loop') { for ($i = 0; $i -lt 15; $i++) { Start-Sleep -Milliseconds 100 } }
else { Wait-Event -Timeout 1 | Out-Null; Start-Sleep -Milliseconds 300; Wait-Event -Timeout 1 | Out-Null }
"$Mode -> seen: [$($global:seen -join ',')]"
~~~

~~~text الناتج (7.7 و 5.1 نفس الحاجة)
sleep -> seen: []
subscribers left: 0
loop -> seen: [f-loop.txt]
subscribers left: 0
waitevent -> seen: [f-waitevent.txt]
subscribers left: 0
~~~

**ليه [[Start-Sleep]] الواحد مسجّلش حاجة:** الـ action مبيشتغلش في thread لوحده، بيستنى لحظة «فاضية» بين الأوامر. [[Start-Sleep]] واحد طويل أمر واحد، فالـ action مالقاش فرصة لحد ما السكربت عدّى السطر اللي بيطبع. جربتها بثانية ونص وبأربع ثواني، والنتيجة فاضية في 7.7 و 5.1 الاتنين، والملف [[f-sleep.txt]] كان موجود فعلًا في الفولدر. sleep قصير في loop بيدّي فرصة بين كل لفة، و [[Wait-Event]] بيشغّل الأحداث وهو مستني.

**الغلطة الشائعة:** تفتكر إن الـ action «بيشتغل في الخلفية» زي job، فتحط [[Start-Sleep -Seconds 3600]] في آخر السكربت تستنى. استخدم [[while ($true) { Wait-Event -Timeout 1 | Out-Null }]] بدلها. وانسى [[Unregister-Event]] = الاشتراك فاضل لحد ما الترمنال يتقفل.` },
          ],
          flag: "script",
          deep: {
            why: R`حاجات كتير بتستنى «لما ملف يوصل»: فاتورة نزلت تتنقل لفولدرها، صورة اتحفظت تتصغّر، CSV وصل من نظام تاني يتعالج، أو build يتعمل لما ملف يتغير. بدل ما تفحص الفولدر كل شوية، ويندوز نفسه بيبلّغ الـ watcher أول ما حاجة تحصل.`,
            how: R`فيه طريقتين. [[WaitForChanged]] (المثال) بسيطة: بتستنى حدث واحد وترجع. عيبها إن الأحداث اللي بتحصل وانت بتعالج الحدث اللي فات (بتنقل ملف مثلًا) بتضيع، لأنها مش بتسمع غير وهي مستنية. [[Register-ObjectEvent]] (الـ solCode) بيسجّل الأحداث في طابور: [[-SourceIdentifier]] اسم للتسجيل، و [[$watcher.EnableRaisingEvents = $true]] يبدأ الإرسال، و [[Wait-Event -Timeout 1]] ياخد أقدم حدث في الطابور، و [[Remove-Event]] يشيله منه، و [[$e.SourceEventArgs.Name]] اسم الملف، و [[Unregister-Event]] في الآخر يلغي التسجيل.

الأحداث: [[Created]] و [[Changed]] و [[Deleted]] و [[Renamed]]. و [[Changed]] بيتكرر: كتابة واحدة في ملف ممكن تطلّع أكتر من حدث (جربت كتابة 100 ألف حرف وطلعت حدثين)، فلو بتعالج Changed استنى شوية واتجاهل التكرار. و [[$watcher.IncludeSubdirectories = $true]] يراقب الفولدرات اللي جوه كمان.

الـ Created بيوصلك أول ما الملف يتعمل، مش لما يخلص كتابة. ملف كبير بيتنسخ هيفضل مقفول ثواني، و [[Move-Item]] هيفشل بـ «being used by another process». عشان كده [[Start-Sleep]] قبل النقل و [[try/catch]] حواليه.

الـ watcher عايش طول ما النافذة مفتوحة. عشان يشتغل دايمًا: سكربت + Register-ScheduledTask بـ [[-AtLogOn]] (درس Register-ScheduledTask).`,
            when: R`أتمتة فولدر Downloads أو فولدر «inbox» بيوصلّه ملفات من برنامج تاني، أو تشغيل أمر لما ملف config يتغير، أو تسجيل مين بيعدّل في فولدر مشترك.`,
            mistakes: R`تراقب [[Created]] بس وتستغرب إن تحميلات المتصفح مش بتظهر (هي Renamed). أو [[WaitForChanged]] من غير timeout فـ Ctrl+C ميوقفوش. أو تعالج الملف قبل ما البرنامج اللي بيكتبه يخلص. أو تعمل حاجة بطيئة جوه لوب [[WaitForChanged]] فملفات توصل وانت مشغول وتضيع. أو تنقل الملفات لفولدر جوه نفس الفولدر اللي بتراقبه مع [[IncludeSubdirectories]] فتعمل أحداث جديدة من نفسك.`
          },
          teach: R`## الفكرة: ويندوز يبلّغك أول ما ملف يوصل

بدل ما تفحص الفولدر كل شوية، [[FileSystemWatcher]] بيطلب من ويندوز يبلّغه بأي تغيير. المثال بيستنى في لوب، وكل ما PDF يوصل Downloads يطبع اسمه. جربته في PowerShell 7.6 على فولدر تجربة بدل Downloads، و thread job بيعمل الملفات بعد ثانيتين (وشلت الـ Beep من التجربة عشان الصوت).

---

## ١. الفولدر والـ watcher

~~~powershell
$folder = Join-Path $HOME "Downloads"
$watcher = [System.IO.FileSystemWatcher]::new($folder, "*.pdf")
~~~

- [[[System.IO.FileSystemWatcher]]] class من .NET، و [[::new(...)]] بيعمل object جديد منه.
- أول قيمة الفولدر، والتانية **filter**: أنهي ملفات تهمنا. [[*]] يعني أي حروف، فـ [[*.pdf]] أي اسم بيخلص بـ [[.pdf]].

~~~text الناتج من $watcher | Format-List Path, Filter, IncludeSubdirectories
Path                  : C:\...\fsw
Filter                : *.pdf
IncludeSubdirectories : False
~~~

[[IncludeSubdirectories : False]] يعني الفولدرات اللي جوه مش متراقبة.

---

## ٢. الأحداث اللي تهمنا

~~~powershell
$events = [System.IO.WatcherChangeTypes]'Created, Renamed'
~~~

[[WatcherChangeTypes]] لستة أنواع الأحداث: [[Created]] و [[Deleted]] و [[Changed]] و [[Renamed]]. والنص [['Created, Renamed']] بأسامي مفصولة بفاصلة بيتحوّل لقيمة **واحدة** فيها الاتنين. جوه، كل نوع رقم: Created = 1 و Renamed = 8، والقيمة دي = 9 (الاتنين مع بعض). طبعتها:

~~~text الناتج
Created, Renamed
~~~

### ليه Renamed؟

المتصفح بينزّل الملف باسم مؤقت زي [[report.pdf.crdownload]]، وفي الآخر بيغيّر اسمه لـ [[report.pdf]]. الاسم المؤقت مش بيخلص بـ [[.pdf]] فمش بيعدّي الـ filter، واللي بيحصل للاسم الحقيقي هو **Renamed** مش Created.

---

## ٣. اللوب

~~~powershell
Write-Host "Watching $folder for PDFs... Ctrl+C to stop"
while ($true) {
    $c = $watcher.WaitForChanged($events, 1000)
    if ($c.TimedOut) { continue }
    Write-Host "$(Get-Date -Format HH:mm:ss) $($c.ChangeType): $($c.Name)" -ForegroundColor Green
    [console]::Beep(1000, 150)
}
~~~

### [[while ($true)]]

لوب الشرط بتاعه دايمًا True، فمالوش نهاية. بيقف بـ Ctrl+C.

### [[$watcher.WaitForChanged($events, 1000)]]

استنى لحد ما حدث من النوعين دول يحصل، **أو** لحد 1000 ملّي ثانية (ثانية) تعدّي، أيهم الأول. وبيرجّع object فيه:

| الخانة | معناها |
|---|---|
| [[TimedOut]] | True لو الثانية عدّت من غير حاجة |
| [[Name]] | اسم الملف |
| [[OldName]] | الاسم القديم (في Renamed بس) |
| [[ChangeType]] | نوع الحدث |

ليه الثانية؟ من غيرها الأمر بيستنى للأبد، و Ctrl+C مش بيوصل غير لما ملف يوصل.

### [[if ($c.TimedOut) { continue }]]

لو مفيش حاجة حصلت، [[continue]] يرجع لأول اللوب ويستنى تاني.

### الطباعة

جوه النص [[$( )]] بيشغّل كود ويحط ناتجه: [[Get-Date -Format HH:mm:ss]] الساعة، و [[$c.ChangeType]] و [[$c.Name]]. و [[-ForegroundColor Green]] باللون الأخضر.

### [[[console]::Beep(1000, 150)]]

صوت تردده 1000 هرتز لمدة 150 ملّي ثانية. التردد لازم بين 37 و 32767 (جربت 20 فطلع [[The frequency must be between 37 and 32767.]]).

---

## ٤. اللي حصل في التجربة

الـ thread job عمل [[test.pdf]]، وبعدين [[x.log]]، وبعدين [[report.pdf.crdownload]] وغيّر اسمه لـ [[report.pdf]]:

~~~text الناتج
10:14:43 Created: test.pdf
10:14:46 Renamed: report.pdf
~~~

- [[x.log]] متطبعش: مش PDF.
- [[report.pdf.crdownload]] متطبعش لما اتعمل: مش بيخلص بـ [[.pdf]].
- [[report.pdf]] ظهر كـ Renamed، و [[OldName]] كان [[report.pdf.crdownload]]. يعني لو كنا مراقبين Created بس، كان التحميل ده هيعدّي من غير ما نشوفه.

وبين الأحداث كانت كل لفة بترجع [[TimedOut]] وترجع لأول اللوب.

---

## الخلاصة

| الحتة | دورها |
|---|---|
| [[FileSystemWatcher]]::new(folder, "*.pdf") | راقب الفولدر ده، الملفات دي بس |
| [[WatcherChangeTypes]]'Created, Renamed' | الأحداث اللي تهمنا |
| [[WaitForChanged($events, 1000)]] | استنى حدث أو ثانية |
| [[TimedOut]] + [[continue]] | مفيش حاجة؟ لف تاني |
| [[$c.Name]] و [[$c.ChangeType]] | اسم الملف ونوع الحدث |

وتحميلات المتصفح بتيجي **Renamed**. ولو هتعمل حاجة بطيئة مع كل ملف (زي النقل)، الـ solCode بيستخدم [[Register-ObjectEvent]] عشان الأحداث متضيعش وانت مشغول.`,
          lines: [
            R`مسار فولدر التحميلات بتاعك: [[Join-Path]] بيلزق [[$HOME]] (فولدرك الشخصي) مع Downloads بالـ [[\]] الصح، من غير ما تكتب المسار بإيدك.`,
            R`بيعمل FileSystemWatcher من .NET: object بيراقب الفولدر ده ويبلّغ لما يحصل فيه تغيير. [[::new(فولدر, فلتر)]] بيعمله، والفلتر [[*.pdf]] يعني يهتم بملفات PDF بس.`,
            R`نوع الأحداث اللي تهمنا: Created (ملف جديد اتعمل) و Renamed (اسمه اتغيّر). الـ cast للنص [['Created, Renamed']] بيحوّله لقيمة enum فيها الاتنين مع بعض. Renamed مهم لأن المتصفح بينزّل باسم مؤقت وبعدين يغيّره لـ .pdf في الآخر.`,
            R`رسالة إن المراقبة بدأت وإزاي توقفها، عشان اللي شغّل يعرف إن السكربت شغال ومش واقف.`,
            R`لوب مالوش نهاية ([[$true]] دايمًا صح)، فالسكربت بيفضل يراقب لحد ما تدوس Ctrl+C.`,
            R`[[WaitForChanged]] بيستنى لحد ما حدث من النوعين دول يحصل، بس بحد أقصى 1000 ملّي ثانية (ثانية). بيرجّع نتيجة فيها [[TimedOut]] و [[ChangeType]] و [[Name]]. الحد ده مهم: من غيره الأمر بيستنى للأبد و Ctrl+C ممكن متشتغلش لحد ما ملف يتغيّر.`,
            R`لو الثانية عدّت من غير أي تغيير ([[TimedOut]] بـ True)، [[continue]] بترجع لأول اللوب وتستنى تاني من غير ما تطبع حاجة.`,
            R`بيطبع بالأخضر الوقت ([[HH:mm:ss]]) ونوع الحدث (Created أو Renamed) واسم الملف. [[$c.Name]] الاسم جوه الفولدر المراقب مش المسار الكامل، فلو عايز تنقل الملف ابني المسار بـ [[Join-Path $folder $c.Name]].`,
            R`بيعمل صوت قصير: [[Beep(تردد, مدة)]] بتاعة كلاس console بتردد 1000 هرتز لمدة 150 ملّي ثانية، عشان تاخد بالك من غير ما تبص على الشاشة.`,
            R`بيقفل الـ [[while]].`
          ],
          sol: R`جربت نفس الـ watcher على فولدر في TEMP مع thread job بيعمل ملفات: [[a.txt]] و [[b.txt]] اتطبعوا [[13:09:38 new file: a.txt (Created)]] و [[13:09:39 new file: b.txt (Created)]]، و [[ignored.log]] متطبعش عشان الـ filter كان [[*.txt]]. وقلّدت المتصفح: [[report.pdf.crdownload]] واتغير اسمه لـ [[report.pdf]]: مع [[Created, Renamed]] طلع [[Renamed: report.pdf (old: report.pdf.crdownload)]]، ومع [[Created]] بس فضل [[TimedOut]] ومشافهوش.

النقل: أول ما جربت [[Move-Item]] جوه نفس لوب [[WaitForChanged]] مع [[Start-Sleep -Seconds 1]]، ملف [[test.pdf]] اتعمل وأنا في الثانية دي فضاع، لأن [[WaitForChanged]] بيشوف الأحداث وهو مستني بس. الحل في الـ solCode: [[Register-ObjectEvent]] بيحط كل حدث في طابور، و [[Wait-Event -Timeout 1]] بياخدهم واحد واحد، فمفيش حاجة بتضيع وانت مشغول. جربته على فولدر في TEMP ونقل الملفين ([[Moved doc...pdf]] و [[Moved test.pdf]]) والفولدر فضي. و [[finally]] بيلغي التسجيل ويقفل الـ watcher حتى لو وقفته بـ Ctrl+C.`,
          solCode: R`$folder = Join-Path $HOME "Downloads"
$dest = Join-Path $HOME "Documents\PDFs"
New-Item -ItemType Directory -Force $dest | Out-Null
$watcher = [System.IO.FileSystemWatcher]::new($folder, "*.pdf")
Register-ObjectEvent $watcher Created -SourceIdentifier PdfNew | Out-Null
Register-ObjectEvent $watcher Renamed -SourceIdentifier PdfRenamed | Out-Null
$watcher.EnableRaisingEvents = $true
try {
    while ($true) {
        $e = Wait-Event -Timeout 1
        if (-not $e) { continue }
        $e | Remove-Event
        Start-Sleep -Seconds 1
        $name = $e.SourceEventArgs.Name
        try {
            Move-Item (Join-Path $folder $name) $dest -ErrorAction Stop
            Write-Host "Moved $name" -ForegroundColor Green
        } catch {
            Write-Warning "Could not move $name - $($_.Exception.Message)"
        }
    }
} finally {
    Unregister-Event PdfNew
    Unregister-Event PdfRenamed
    $watcher.Dispose()
}`
        },
        {
          cmd: "Write-Progress",
          title: "عداد تنازلي وبومودورو بشريط تقدم",
          desc: R`[[Write-Progress]] بيرسم شريط تقدم في الترمنال (زي اللي بيظهر وانت بتنزّل حاجة)، و [[Start-Sleep]] بيوقف السكربت مدة معينة. مع بعض بيعملوا عداد تنازلي: السكربت ده بومودورو (25 دقيقة شغل) بيوريك الوقت الفاضل ويعمل صوت في الآخر.

[[param( )]] بتعرّف الـ parameters (درس «param()»): [[[double]$Minutes = 25]] رقم ممكن يبقى فيه كسور (فـ [[-Minutes 0.1]] تبقى 6 ثواني للتجربة)، و [[$Label]] اسم الجلسة. و [[$end]] وقت النهاية: دلوقتي + عدد الثواني بـ [[.AddSeconds()]]. واللوب بيلف طول ما الساعة لسه موصلتش [[$end]]، وكل لفة بيحسب الفاضل: [[$end - (Get-Date)]] مدة، و [[.TotalSeconds]] بالثواني.

[[-Activity]] العنوان الكبير للشريط، و [[-Status]] السطر اللي تحته، و [[-PercentComplete]] النسبة من 0 لـ 100. و [[[timespan]::FromSeconds($left)]] بيحوّل الثواني لمدة، و [["{0:mm\:ss}" -f ...]] بيكتبها دقايق:ثواني، والـ [[\]] قبل النقطتين لازم لأن النقطتين في تنسيق المدة لازم يتعملهم escape. و [[-Completed]] بيشيل الشريط في الآخر. و [[[console]::Beep(880, 300)]] صوت تردده 880 هرتز لمدة 300 ملّي ثانية.

في PowerShell 7.2 وأحدث الشريط سطر واحد بسيط ([[$PSStyle.Progress.View]] بـ [[Minimal]])، وفي 5.1 أو مع [[Classic]] بيبقى مربع فوق النافذة.`,
          example: R`param(
    [double]$Minutes = 25,
    [string]$Label = "Focus"
)

$total = $Minutes * 60
$end = (Get-Date).AddSeconds($total)
while ((Get-Date) -lt $end) {
    $left = ($end - (Get-Date)).TotalSeconds
    $pct = 100 - [math]::Round($left / $total * 100)
    $status = "{0:mm\:ss} left" -f [timespan]::FromSeconds($left)
    Write-Progress -Activity $Label -Status $status -PercentComplete $pct
    Start-Sleep -Seconds 1
}
Write-Progress -Activity $Label -Completed
[console]::Beep(880, 300)
[console]::Beep(660, 300)
Write-Host "$Label done at $(Get-Date -Format HH:mm)" -ForegroundColor Green`,
          try: R`احفظه [[timer.ps1]] وشغّله بـ [[-Minutes 0.1 -Label Test]]، وبعدين اعمل سكربت جنبه بيشغّل 4 جلسات 25 دقيقة وبينهم راحة 5 دقايق.`,
          practice: [
            { lvl: 'سريع', t: R`[[1..20 | ForEach-Object { Write-Progress -Activity Test -PercentComplete ($_ * 5); Start-Sleep -Milliseconds 100 }]]، وبعدها [[Write-Progress -Activity Test -Completed]].`, done: R`الشريط بيتملي لحد 100 في حوالي ثانيتين، وبعد [[-Completed]] بيختفي.`, sol: R`~~~powershell
1..20 | ForEach-Object { Write-Progress -Activity Test -PercentComplete ($_ * 5); Start-Sleep -Milliseconds 100 }
Write-Progress -Activity Test -Completed
~~~

الشريط بيتملي ٥٪ كل 100 مللي لحد 100٪، وبعد [[-Completed]] بيختفي. قِسته بـ [[Measure-Command]]:

~~~text الناتج (الوقت بالثواني)
7.7: 2.2
5.1: 2.4
~~~

**ليه حوالي ثانيتين:** ٢٠ لفة × 100 مللي = ٢ ثانية، والزيادة وقت رسم الشريط نفسه (5.1 أبطأ شوية في الرسم).

**ليه [[$_ * 5]]:** [[-PercentComplete]] رقم من 0 لـ 100، و ٢٠ × ٥ = 100.

**الغلطة الشائعة:** تنسى سطر [[-Completed]]، فالشريط ممكن يفضل ظاهر فوق الناتج. أو [[-PercentComplete]] يعدّي 100 (لو حسبت [[$_ * 6]] مثلًا)، وده بيوقف الأمر في 7.7 و 5.1:

~~~text الناتج
Cannot validate argument on parameter 'PercentComplete'. The 105 argument is greater than the maximum allowed range of 100. Supply an argument that is less than or equal to 100 and then try the command again.
~~~` },
            { lvl: 'تطبيق', t: R`انسخ ملفات فولدر تجربة (١٠ ملفات) لفولدر تاني واحد واحد، ومعاك [[Write-Progress]] بـ [[-Status "3 of 10"]] و [[-CurrentOperation]] باسم الملف.`, done: R`الشريط بيكتب الرقم واسم الملف اللي بيتنسخ دلوقتي، وفي الآخر عدد الملفات في الفولدرين واحد والشريط اختفى.`, sol: R`~~~powershell
New-Item -ItemType Directory src10, dst10 -Force | Out-Null
1..10 | ForEach-Object { Set-Content "src10\f$_.txt" x }
$files = Get-ChildItem src10 -File; $n = $files.Count; $i = 0
foreach ($f in $files) {
    $i++
    Write-Progress -Activity 'Copying' -Status "$i of $n" -CurrentOperation $f.Name -PercentComplete ($i / $n * 100)
    Copy-Item $f.FullName dst10
}
Write-Progress -Activity 'Copying' -Completed
'src=' + (Get-ChildItem src10 -File).Count + ' dst=' + (Get-ChildItem dst10 -File).Count
~~~

~~~text الناتج (7.7 و 5.1)
src=10 dst=10
~~~

وانت شغال الشريط بيبان كده (في 5.1 في البلوك اللي فوق، و [[-CurrentOperation]] سطر لوحده تحته؛ في 7 سطر واحد ملوّن):

~~~text شكل الشريط في 5.1 وقت الملف التالت (من التوثيق: بيتشال قبل ما الناتج يتحفظ)
Copying
    3 of 10
    [ooooooooooooooooooooo                                      ]
    f3.txt
~~~

**ليه:** [[-Status]] بيقول انت فين، و [[-CurrentOperation]] بيقول بتعمل إيه دلوقتي. [[$i / $n * 100]] النسبة. والعدّاد [[$i]] بيزيد قبل [[Write-Progress]] عشان أول ملف يبقى «1 of 10» مش «0 of 10».

**ترتيب الأسامي:** [[f10.txt]] بييجي بعد [[f1.txt]] مش في الآخر، لأن الترتيب أبجدي. ده مش بيأثر على العدد.

**الغلطة الشائعة:** تزوّد [[$i++]] بعد [[Write-Progress]] مش قبله: أول ملف بيطلع «0 of 10» وآخر ملف «9 of 10» والشريط بيوقف عند 90٪.` },
            { lvl: 'تحدي', t: R`شريطين: برّاني بالفولدرات ([[-Id 1]]) وجوّاني بالملفات اللي جوه كل فولدر ([[-Id 2 -ParentId 1]]). وبعدين نفس السكربت بعد [[$ProgressPreference = 'SilentlyContinue']].`, done: R`الجوّاني ظاهر تحت البرّاني ومتزحزح لجوه، وبيتصفّر مع كل فولدر جديد. ومع SilentlyContinue مفيش ولا شريط والسكربت بيخلص في نفس الوقت أو أسرع.`, sol: R`~~~powershell
New-Item -ItemType Directory tree\a, tree\b, tree\c -Force | Out-Null
foreach ($d in 'a', 'b', 'c') { 1..15 | ForEach-Object { Set-Content "tree\$d\$_.txt" x } }
$work = {
    $dirs = Get-ChildItem tree -Directory; $di = 0
    foreach ($d in $dirs) {
        $di++
        Write-Progress -Id 1 -Activity 'Folders' -Status $d.Name -PercentComplete ($di / $dirs.Count * 100)
        $fs = Get-ChildItem $d.FullName -File; $fi = 0
        foreach ($f in $fs) {
            $fi++
            Write-Progress -Id 2 -ParentId 1 -Activity 'Files' -Status $f.Name -PercentComplete ($fi / $fs.Count * 100)
            Start-Sleep -Milliseconds 5
        }
    }
    Write-Progress -Id 2 -Activity 'Files' -Completed
    Write-Progress -Id 1 -Activity 'Folders' -Completed
}
'with bars ms: ' + [int](Measure-Command $work).TotalMilliseconds
$ProgressPreference = 'SilentlyContinue'
'silent ms:    ' + [int](Measure-Command $work).TotalMilliseconds
$ProgressPreference = 'Continue'
~~~

~~~text الناتج (٣ فولدرات × ١٥ ملف)
7.7: with bars ms: 725   silent ms: 745
5.1: with bars ms: 880   silent ms: 729
~~~

**اللي هتشوفه:** شريط [[Files]] تحت [[Folders]] ومتزحزح لجوه، وبيرجع من الأول مع كل فولدر لأن [[$fi]] بيتصفّر. ومع [[SilentlyContinue]] مفيش ولا شريط.

**قراءة الأرقام:** في 7.7 الفرق صغير جدًا (ده تذبذب عادي، مش إن الصامت أبطأ)، لأن 7 بيرسم الشريط كل فترة مش مع كل نداء. في 5.1 الشريط كلّف حوالي 150 مللي زيادة، لأنه بيرسم كل مرة. وده نفس اللي شفناه في درس Invoke-WebRequest: شريط 5.1 بيبطّأ التنزيل.

**ليه [[-ParentId 1]]:** بيقول إن ده شريط ابن للي [[-Id]] بتاعه 1، فبيترسم تحته. من غير [[-Id]] مختلفة، الاتنين بيكتبوا على نفس الشريط ويمسحوا بعض.

**الغلطة الشائعة:** تقفل الأب قبل الابن، أو تنسى تقفل الابن: في 5.1 الشريط الجوّاني بيفضل ظاهر. اقفل الابن الأول. ورجّع [[$ProgressPreference = 'Continue']] في الآخر وإلا كل الشرايط في الجلسة هتختفي.` },
          ],
          flag: "script",
          deep: {
            why: R`عداد في الترمنال اللي انت فاتحه أصلًا: بومودورو، أو «فكّرني بعد 40 دقيقة»، أو تستنى قبل ما تعيد محاولة. ونفس [[Write-Progress]] ده هو اللي بتحطه في أي سكربت طويل (نسخ ملفات كتير، معالجة صور) عشان اللي بيشغّله يعرف فاضل قد إيه بدل ما يفتكر إنه علّق.`,
            how: R`الحساب من وقت النهاية ([[$end]]) مش بعدّ الثواني: لو كتبت لوب بيعمل [[Start-Sleep 1]] 1500 مرة، كل لفة بتاخد ثانية + وقت الكود نفسه، فالـ 25 دقيقة تبقى أكتر. لما تحسب من الساعة كل مرة، الغلط مش بيتجمّع.

في سكربت حقيقي بتعدّ عناصر: [[Write-Progress -Activity "Copying" -Status "$i of $($files.Count)" -PercentComplete ($i / $files.Count * 100)]]. و [[-Id]] و [[-ParentId]] بيعملوا شريط جوه شريط (فولدرات وجواها ملفات). و [[-SecondsRemaining]] بيعرض الوقت الفاضل جاهز.

[[$ProgressPreference = 'SilentlyContinue']] بيخفي كل الشرايط (بتاعة السكربت وبتاعة أوامر زي Invoke-WebRequest). والشريط مش بيبان لو الناتج رايح لملف أو السكربت شغال من Task Scheduler، فمش بيضر.

[[[console]::Beep(freq, ms)]] بيطلع الصوت من كارت الصوت في ويندوز 10 و 11، والتردد لازم بين 37 و 32767 وإلا بيطلع [[The frequency must be between 37 and 32767.]] (جربتها بـ 20). والسكربت بيقف لحد ما الصوت يخلص.`,
            when: R`بومودورو وتنبيهات بسيطة، وأي سكربت بيلف على أكتر من كام عنصر وبياخد أكتر من كام ثانية.`,
            mistakes: R`تحسب الوقت بعدّ لفات [[Start-Sleep]] فيتأخر. أو تنسى [[-Completed]] فالشريط يفضل معلّق. أو [[-PercentComplete]] يعدّي 100 فيطلع [[The 150 argument is greater than the maximum allowed range of 100.]] (جربتها). أو تحدّث الشريط آلاف المرات في لوب سريع فالسكربت يبطأ جدًا؛ حدّثه كل 100 عنصر مثلًا. أو تكتب [[{0:mm:ss}]] من غير [[\]] فيطلع [[Error formatting a string: Input string was not in a correct format.]]`
          },
          teach: R`## الفكرة: احسب وقت النهاية، وارسم الفاضل كل ثانية

السكربت بيحسب الساعة اللي الجلسة هتخلص فيها، وكل ثانية بيحسب فاضل قد إيه ويرسمه شريط تقدم، وفي الآخر بيعمل صوت. احفظه [[timer.ps1]]. جربته في PowerShell 7.6 بـ [[-Minutes 0.05]] (3 ثواني)، وزوّدت سطر يطبع كل لفة عشان نشوف الأرقام.

---

## ١. الـ parameters

~~~powershell
param(
    [double]$Minutes = 25,
    [string]$Label = "Focus"
)
~~~

- [[param( )]] أول حاجة في السكربت: اللي بيتبعت وانت بتشغّله (درس «param()»).
- [[[double]]] رقم ممكن فيه كسور، فـ [[-Minutes 0.05]] تنفع. والافتراضي 25.
- [[[string]$Label]] اسم الجلسة، والافتراضي [["Focus"]].

---

## ٢. وقت النهاية

~~~powershell
$total = $Minutes * 60
$end = (Get-Date).AddSeconds($total)
~~~

- [[$total]] المدة بالثواني: 0.05 × 60 = [[3]].
- [[(Get-Date)]] دلوقتي، و [[.AddSeconds($total)]] زوّد عليه الثواني دي، فـ [[$end]] تاريخ وساعة النهاية. (مثال: 10:00 + 1500 ثانية = 10:25:00.)

---

## ٣. اللوب

~~~powershell
while ((Get-Date) -lt $end) {
~~~

[[-lt]] أقل من (less than): كرر طول ما الساعة دلوقتي لسه قبل النهاية.

### الثواني الفاضلة

~~~powershell
    $left = ($end - (Get-Date)).TotalSeconds
~~~

تاريخ ناقص تاريخ = مدة ([[TimeSpan]])، و [[.TotalSeconds]] المدة كلها بالثواني (بكسور، زي 2.99).

### النسبة

~~~powershell
    $pct = 100 - [math]::Round($left / $total * 100)
~~~

[[$left / $total * 100]] نسبة **الفاضل**، و [[100 -]] بيقلبها لنسبة **اللي خلص**، و [[[math]::Round]] من غير كسور. جربتها على 1500 ثانية: فاضل 1500 = [[0]]، فاضل 750 = [[50]]، فاضل 1.2 = [[100]].

### النص

~~~powershell
    $status = "{0:mm\:ss} left" -f [timespan]::FromSeconds($left)
~~~

- [[[timespan]::FromSeconds($left)]] حوّل الثواني لمدة.
- [[-f]] حطها مكان [[{0}]]، و [[:mm\:ss]] بعد الـ 0 هو التنسيق: [[mm]] دقايق و [[ss]] ثواني.
- [[\:]]: النقطتين في تنسيق المدة لازم قبلها [[\]]، وإلا:

~~~text الناتج من "{0:mm:ss}" -f ... (في 7.6 و 5.1)
Error formatting a string: Input string was not in a correct format..
~~~

~~~text أمثلة جربتها
1499.6 ثانية  →  24:59 left
59.2 ثانية    →  00:59 left
~~~

الكسور بتتشال مش بتتقرّب (59.2 بقت 59 مش 60).

### الشريط والانتظار

~~~powershell
    Write-Progress -Activity $Label -Status $status -PercentComplete $pct
    Start-Sleep -Seconds 1
}
~~~

| الـ parameter | مكانه في الشريط |
|---|---|
| [[-Activity]] | العنوان (اسم الجلسة) |
| [[-Status]] | السطر اللي جنبه أو تحته ([[24:59 left]]) |
| [[-PercentComplete]] | النسبة من 0 لـ 100، ولو أكبر من 100 بيطلع error |

وبعدين [[Start-Sleep -Seconds 1]] استنى ثانية ولف تاني. الوقت بيتحسب من الساعة كل لفة، فلو لفة اتأخرت شوية الغلط مش بيتجمّع.

### اللي طبعته اللفات (3 ثواني)

~~~text الناتج
  tick: 00:02 left  0%
  tick: 00:01 left  34%
  tick: 00:00 left  68%
Test done at 10:15
~~~

أول لفة [[00:02]] مش [[00:03]] لأن الفاضل كان 2.99 والكسر اتشال. وبعد 3 لفات الساعة عدّت [[$end]] فاللوب وقف.

---

## ٤. النهاية

~~~powershell
Write-Progress -Activity $Label -Completed
[console]::Beep(880, 300)
[console]::Beep(660, 300)
Write-Host "$Label done at $(Get-Date -Format HH:mm)" -ForegroundColor Green
~~~

- [[-Completed]] شيل الشريط من الشاشة.
- [[[console]::Beep(880, 300)]] صوت 880 هرتز لمدة 300 ملّي ثانية، وبعده صوت أوطى (660).
- [[Write-Host]] بالأخضر، و [[$( )]] جوه النص بيحط الساعة.

وشكل الشريط: في PowerShell 7.2 وأحدث سطر واحد بسيط ([[$PSStyle.Progress.View]] طلعت [[Minimal]] عندي)، وفي 5.1 مربع فوق النافذة.

---

## الخلاصة

| الخطوة | الكود |
|---|---|
| النهاية | [[(Get-Date).AddSeconds($total)]] |
| الفاضل | [[($end - (Get-Date)).TotalSeconds]] |
| النسبة | [[100 - [math]::Round($left / $total * 100)]] |
| دقايق:ثواني | [["{0:mm\:ss}" -f [timespan]::FromSeconds($left)]] |
| الشريط | [[Write-Progress -Activity -Status -PercentComplete]] |
| شيله | [[Write-Progress -Activity $Label -Completed]] |

وللمدد اللي فيها ساعات: [["{0:hh\:mm\:ss}"]] (3725 ثانية طلعت [[01:02:05]]).`,
          lines: [
            R`بداية بلوك الـ parameters: القيم اللي السكربت بياخدها لما تشغّله، زي [[.\timer.ps1 -Minutes 50 -Label Study]].`,
            R`عدد الدقايق، ونوعه double (رقم ممكن يبقى فيه كسر)، فـ [[-Minutes 0.1]] تنفع للتجربة (6 ثواني). والافتراضي 25 دقيقة لو مبعتهاش.`,
            R`اسم الجلسة اللي هيظهر عنوان على شريط التقدّم وفي رسالة النهاية، والافتراضي Focus.`,
            R`بيقفل بلوك الـ parameters.`,
            R`بيحوّل المدة لثواني (الدقايق في 60)، لأن الحسابات اللي جوه اللوب كلها بالثواني.`,
            R`وقت النهاية بالظبط: [[(Get-Date)]] الوقت دلوقتي، و [[.AddSeconds($total)]] بيزوّد عليه المدة. بنحسبه مرة واحدة هنا، فاللوب بيقارن بوقت ثابت ومش بيتأثر لو لفة اتأخرت.`,
            R`اللوب بيلف طول ما الوقت الحالي لسه أقل من وقت النهاية ([[-lt]] أصغر من). المقارنة بين تاريخين بتشتغل عادي.`,
            R`الثواني الفاضلة: طرح تاريخ من تاريخ بيدّي TimeSpan (مدة)، و [[.TotalSeconds]] المدة كلها بالثواني كرقم بكسور.`,
            R`النسبة اللي خلصت: [[$left / $total * 100]] نسبة الفاضل، و [[Round]] بتاعة كلاس math بيقرّبها لرقم صحيح، والطرح من 100 بيقلبها لنسبة اللي خلص. لازم تفضل بين 0 و 100، لأن [[Write-Progress]] بيرفض أي رقم أكبر من 100 بـ error.`,
            R`بيحوّل الثواني لـ TimeSpan بـ [[FromSeconds]] بتاعة كلاس timespan وبيكتبه بشكل [[mm:ss]]، والـ [[\:]] لازمة لأن النقطتين في format الـ TimeSpan لازم تتعمل لها escape. خلي بالك إن [[mm]] الدقايق من غير الساعات، فجلسة 90 دقيقة هتبدأ بـ 30:00.`,
            R`بيرسم شريط التقدّم أعلى الترمنال: [[-Activity]] العنوان (اسم الجلسة)، و [[-Status]] السطر اللي تحته (الوقت الفاضل)، و [[-PercentComplete]] طول الشريط. الشريط بيتحدّث في نفس المكان كل مرة مش بيطبع سطر جديد.`,
            R`بيستنى ثانية قبل اللفة الجاية، عشان الشريط يتحدّث كل ثانية والسكربت ميستهلكش المعالج في لوب سريع على الفاضي.`,
            R`بيقفل الـ [[while]].`,
            R`[[-Completed]] بيشيل الشريط من الشاشة. من غيره الشريط ممكن يفضل ظاهر لحد ما السكربت يخلص خالص.`,
            R`صوت بتردد 880 هرتز لمدة 300 ملّي ثانية، عشان تعرف إن الجلسة خلصت حتى لو مش باصص على الشاشة.`,
            R`صوت تاني أوطى (660 هرتز)، فالاتنين ورا بعض بيعملوا نغمة واضحة تفرّقها عن أي صوت تاني.`,
            R`رسالة النهاية بالأخضر: اسم الجلسة والساعة دلوقتي ([[HH:mm]] ساعات ودقايق بنظام 24 ساعة).`
          ],
          sol: R`[[.\timer.ps1 -Minutes 0.05 -Label Test]] اشتغل حوالي 4 ثواني (3 ثواني العداد + الصوتين)، وفي الآخر سطر أخضر [[Test done at 13:17]]. وجربت التنسيق لوحده: 1499.6 ثانية طلعت [[24:59 left]]، و 59.2 طلعت [[00:59 left]] (الكسور بتتشال مش بتتقرّب).

الـ 4 جلسات في الـ solCode: احفظه [[pomodoro.ps1]] جنب [[timer.ps1]]. [[1..4]] الأرقام من 1 لـ 4، و [[&]] بيشغّل ملف السكربت (درس «& (call operator)»)، و [[$PSScriptRoot]] فولدر السكربت (درس $PSScriptRoot)، والراحة بتتعمل بعد كل جلسة ماعدا الأخيرة. جربته بمدد صغيرة وطلع [[Focus 1/4 done]] ثم [[Break done]] ... لحد [[Focus 4/4 done]]. ولو المدة ساعة أو أكتر غيّر التنسيق لـ [["{0:hh\:mm\:ss}"]] وإلا الساعات مش هتبان: 3725 ثانية طلعت بيه [[01:02:05]].`,
          solCode: R`foreach ($round in 1..4) {
    & "$PSScriptRoot\timer.ps1" -Minutes 25 -Label "Focus $round/4"
    if ($round -lt 4) { & "$PSScriptRoot\timer.ps1" -Minutes 5 -Label "Break" }
}`
        },
        {
          cmd: "SAPI.SpVoice",
          title: "خلّي الجهاز يتكلم ويعمل صوت",
          desc: R`ويندوز فيه محرك نطق (text-to-speech)، و [[New-Object -ComObject SAPI.SpVoice]] بيوصلك له: [[.Speak("...")]] بيقرا النص بصوت. ومعاه [[[console]::Beep(تردد, مدة)]] صوت تنبيه. الفكرة العملية: تشغّل build أو تست طويل وتروح تعمل حاجة، والجهاز يقولك «Build passed» أو يعمل صوت فشل.

[[-ComObject]] بيعمل object من COM (طريقة قديمة في ويندوز البرامج بتعرض بيها خدماتها، و SAPI يعني Speech API). و [[.Speak()]] بترجع رقم ([[1]]) فبنرميه بـ [[| Out-Null]] عشان ميتطبعش. و [[.GetVoices()]] الأصوات المتسطبة، و [[.GetDescription()]] اسم كل صوت. و [[.Rate]] السرعة من -10 لـ 10 (الافتراضي 0)، و [[.Volume]] من 0 لـ 100.

آخر سطر: [[npm run build]] وبعدين [[;]] (أمر تاني على نفس السطر)، و [[$LASTEXITCODE]] الـ exit code بتاع npm (درس $LASTEXITCODE): صفر يعني نجح فيقول «Build passed»، وغير كده صوت واطي طويل و «Build failed».

العربي: SAPI.SpVoice بيشوف الأصوات القديمة بس (على ويندوز إنجليزي: David و Zira). لو ضفت صوت عربي من Settings ثم Time & language ثم Speech ثم Add voices، هتلاقي صوت زي «Microsoft Hoda» (عربي مصري)، و PowerShell 7 بيقدر يستخدمه عن طريق [[System.Speech]] (الـ solCode). جربتها على PowerShell 7.6 واتكلم عربي، أما 5.1 فمشافش غير David و Zira.`,
          example: R`$voice = New-Object -ComObject SAPI.SpVoice
$voice.Speak("Build finished") | Out-Null
foreach ($v in $voice.GetVoices()) { $v.GetDescription() }
$voice.Rate = 2
[console]::Beep(880, 300)
npm run build; if ($LASTEXITCODE -eq 0) { $voice.Speak("Build passed") | Out-Null } else { [console]::Beep(300, 800); $voice.Speak("Build failed") | Out-Null }`,
          try: R`اعرض الأصوات اللي عندك، وخلّي الجهاز يقول جملة عربي لو عندك صوت عربي.`,
          practice: [
            { lvl: 'سريع', t: R`خلّي الجهاز يقول الساعة: [[$voice.Speak("It is $(Get-Date -Format 'h:mm tt')") | Out-Null]].`, done: R`بتسمع نفس الساعة اللي في الـ taskbar. ومن غير [[| Out-Null]] بيتطبع رقم بعد الكلام، ده رقم بيرجّعه [[Speak]] مش جزء من الكلام.`, sol: R`~~~powershell
$voice = New-Object -ComObject SAPI.SpVoice
$voice.Speak("It is $(Get-Date -Format 'h:mm tt')") | Out-Null
$voice.Speak("Test")
~~~

~~~text الناتج (السطر الأول مبيطبعش حاجة؛ التاني بيطبع رقم بعد الكلام)
1
~~~

**ليه الرقم:** [[Speak]] بيرجّع رقم تسلسلي للجملة دي في الطابور (stream number)، ومش جزء من الكلام. [[| Out-Null]] بيرميه. في التجربة الرقم كان [[1]] في 7.7 و 5.1.

**إزاي اتأكدت من غير سمّاعات:** وجّهت الصوت لملف WAV بدل السمّاعة ([[SAPI.SpFileStream]] و [[$voice.AudioOutputStream]])، والملف اتعمل وحجمه أكبر من صفر في الشلّين. السماع نفسه وإنه نفس ساعة الـ taskbar من التوثيق، لأني مشغّلتش صوت على الجهاز.

**[[h:mm tt]]:** ساعة من 1 لـ 12 من غير صفر قدامها، ودقايق برقمين، و [[tt]] = AM أو PM. الصوت الإنجليزي بيقراها «It is three forty PM».

**الغلطة الشائعة:** [[Get-Date -Format 'HH:mm']] بيطلع «15:40» بنظام ٢٤ ساعة، ومش هتعرف من الصوت إن ده الضهر. [[h:mm tt]] هو اللي بيطابق ساعة الـ taskbar لو الـ taskbar بنظام ١٢ ساعة.` },
            { lvl: 'تطبيق', t: R`function [[Invoke-AndSay]] بتاخد scriptblock وتشغّله، وتقول [[passed]] لو [[$LASTEXITCODE]] صفر و [[failed]] لو لأ، وتطبع الكود. جرّبها بـ [[{ cmd /c exit 0 }]] و [[{ cmd /c exit 1 }]].`, done: R`بتسمع passed للأولى و failed للتانية، والترمنال بيطبع [[0]] و [[1]]. ودي اللي تلفّ بيها أي build أو test طويل.`, sol: R`~~~powershell
$voice = New-Object -ComObject SAPI.SpVoice
function Invoke-AndSay([scriptblock]$Block) {
    & $Block
    $code = $LASTEXITCODE
    $word = if ($code -eq 0) { 'passed' } else { 'failed' }
    $voice.Speak($word) | Out-Null
    "$code ($word)"
}
Invoke-AndSay { cmd /c exit 0 }
Invoke-AndSay { cmd /c exit 1 }
~~~

~~~text الناتج (7.7 و 5.1)
0 (passed)
1 (failed)
~~~

**ليه [[$code = $LASTEXITCODE]] على طول:** [[$LASTEXITCODE]] بيتغيّر مع أي برنامج خارجي بعده. لو استنيت لحد بعد [[Speak]] أو أي أمر تاني ممكن تقرا رقم غلط. احفظه في متغير أول سطر بعد البلوك.

**ليه [[& $Block]]:** [[&]] بيشغّل الـ scriptblock، والناتج بتاعه (لو فيه) بيطلع عادي. [[cmd /c exit 1]] برنامج خارجي بيخرج بكود 1، فـ [[$LASTEXITCODE]] = 1.

**الصوت:** في التجربة الكلمتين اتسجّلوا في ملف WAV (SpFileStream) بدل السمّاعة. السماع نفسه من التوثيق.

**الغلطة الشائعة:** تستخدم [[$?]] بدل [[$LASTEXITCODE]]: [[$?]] بيقول آخر أمر PowerShell نجح ولا لأ، ولو آخر حاجة في البلوك cmdlet مش برنامج مش هيعكس كود الخروج. ولو البلوك كله cmdlets من غير برنامج خارجي، [[$LASTEXITCODE]] بيفضل بقيمته القديمة؛ صفّره الأول بـ [[$global:LASTEXITCODE = 0]] لو ده ممكن.` },
            { lvl: 'تحدي', t: R`[[$voice.Speak("This is a long sentence to test async speech", 1)]] (الـ 1 معناه async) جوه [[Measure-Command]]، قدّام نفس الجملة من غير الـ 1، وبعدين [[$voice.WaitUntilDone(-1)]].`, done: R`العادي بياخد ثواني (طول الجملة)، والـ async بيرجع في مللي ثواني والكلام لسه شغال، و [[WaitUntilDone(-1)]] بيوقف السكربت لحد ما الكلام يخلص. (الـ flag ده [[SVSFlagsAsync]] من توثيق SAPI.)`, sol: R`~~~powershell
$voice = New-Object -ComObject SAPI.SpVoice
$s = 'This is a long sentence to test async speech'
(Measure-Command { $voice.Speak($s) | Out-Null }).TotalMilliseconds
(Measure-Command { $voice.Speak($s, 1) | Out-Null }).TotalMilliseconds
(Measure-Command { $voice.WaitUntilDone(-1) | Out-Null }).TotalMilliseconds
~~~

على السمّاعات (من التوثيق): الأول بياخد قد طول الجملة (حوالي ٣ ثواني)، والتاني بيرجع في مللي ثواني والكلام لسه شغال، والتالت بيوقف لحد ما الكلام يخلص.

**اللي اتشغّل فعلًا:** مشغّلتش صوت على الجهاز، فوجّهت الصوت لملف WAV. الكتابة لملف أسرع بكتير من الكلام الحقيقي، فالأرقام صغيرة:

~~~text الناتج مع ملف WAV بدل السمّاعة (مللي)
7.7: sync 23   async 15   wait 11
5.1: sync 9    async 6    wait 7
wav: 149938 بايت للاتنين
~~~

الملفين نفس الحجم بالظبط، يعني الـ async قال الجملة كلها برضه، بس من غير ما يوقّف السكربت. الفرق في الوقت هيبان على السمّاعة بس، لأن الكلام هناك بياخد وقته الحقيقي.

**ليه الـ 1:** ده [[SVSFlagsAsync]] في توثيق SAPI: «ارجع على طول وكمّل في الخلفية». و [[WaitUntilDone(-1)]] = استنى من غير حد أقصى (رقم موجب = مللي ثانية).

**الغلطة الشائعة:** async في آخر سكربت من غير [[WaitUntilDone]]: السكربت بيخلص، الـ object بيتمسح، والكلام بيتقطع في النص أو مبيتسمعش خالص.` },
          ],
          deep: {
            why: R`build أو تست أو تحميل بياخد 10 دقايق، فبتروح تعمل حاجة وترجع كل شوية تبص، أو تنساه خالص. صوت أو جملة مسموعة بتقولك النتيجة وانت بعيد عن الشاشة. ونفس الفكرة في آخر أي سكربت طويل: «Backup done».`,
            how: R`[[SAPI.SpVoice]] بيستخدم أصوات «SAPI 5» القديمة المسجلة في ويندوز (اللي في اسمها Desktop). ويندوز 10 و 11 فيهم أصوات أحدث (OneCore)، وأي لغة بتضيف صوتها من Settings بتيجي من النوع ده. [[System.Speech.Synthesis.SpeechSynthesizer]] في PowerShell 7 شاف النوعين لما جربت، و [[GetInstalledVoices().VoiceInfo]] بيرجع الاسم واللغة ([[Culture]]) والنوع.

[[.Speak()]] بيستنى لحد ما الكلام يخلص قبل ما السكربت يكمّل. ولو عايز السكربت يكمّل والكلام شغال: في System.Speech [[$tts.SpeakAsync("text")]]، بس لو السكربت خلص قبل الكلام، الكلام بيتقطع.

[[[console]::Beep]] من .NET، والتردد بين 37 و 32767 هرتز. وأصوات ويندوز الجاهزة: [[[System.Media.SystemSounds]::Asterisk.Play()]] (وفيه [[Exclamation]] و [[Hand]] و [[Question]] و [[Beep]]) بتشغّل صوت التنبيه اللي في إعدادات الصوت.

تقدر تعمل فانكشن في الـ [[$PROFILE]]: [[function done { if ($?) { [console]::Beep(880, 200) } else { [console]::Beep(300, 600) } }]] وتكتب [[npm test; done]]. [[$?]] جوه الفانكشن لسه شايلة نتيجة الأمر اللي قبلها (جربتها: بعد [[cmd /c exit 1]] طلعت fail وبعد [[cmd /c exit 0]] طلعت ok).`,
            when: R`أي حاجة بتاخد أكتر من دقيقة وانت مش هتتفرج عليها: build، tests، تحميل، باك أب.`,
            mistakes: R`تنسى [[| Out-Null]] فيتطبع [[1]] في نص الناتج. أو تكتب اسم الصوت ناقص في [[SelectVoice]]. أو تحط الكلام في سكربت بيشتغل من Task Scheduler والجهاز مقفول، فمحدش هيسمع. أو تستغرب إن الكلام العربي طالع بنطق غريب أو مش طالع: الصوت المختار إنجليزي، ولازم صوت لغته [[ar-EG]] أو [[ar-SA]].`
          },
          teach: R`## الفكرة: محرك النطق اللي في ويندوز، من PowerShell

ويندوز فيه محرك بيقرا النص بصوت (text-to-speech). المثال بيعمل object بيكلّمه، ويخليه يقول جملة، ويعرض الأصوات، وفي الآخر يقولك نتيجة الـ build بصوت. جربت السطور في PowerShell 7.6 و 5.1 والصوت على [[Volume = 0]] (عشان ميزعجش حد)، والـ Beep مشغّلتهوش لنفس السبب، و npm build جربت بداله برنامج بيخرج بـ exit code معروف.

---

## ١. object النطق

~~~powershell
$voice = New-Object -ComObject SAPI.SpVoice
~~~

- [[New-Object]] بيعمل object جديد.
- [[-ComObject]] من **COM**: طريقة قديمة في ويندوز البرامج والخدمات بتعرض بيها نفسها للبرامج التانية.
- [[SAPI.SpVoice]] اسم الخدمة: [[SAPI]] = Speech API، و [[SpVoice]] = الصوت اللي بيتكلم.

---

## ٢. اتكلم

~~~powershell
$voice.Speak("Build finished") | Out-Null
~~~

[[.Speak("...")]] بيقرا النص وبيستنى لحد ما يخلص. والـ method دي بترجّع رقم ([[int Speak (string Text, ...)]] من [[Get-Member]])، ولما جربتها من غير [[Out-Null]] طبعت:

~~~text الناتج
1
~~~

[[| Out-Null]] بيرمي الرقم ده عشان ميتطبعش في نص ناتجك.

---

## ٣. الأصوات المتسطبة

~~~powershell
foreach ($v in $voice.GetVoices()) { $v.GetDescription() }
~~~

- [[.GetVoices()]] لستة الأصوات.
- [[foreach ($v in ...)]] لف عليهم، و [[.GetDescription()]] اسم كل صوت.

~~~text الناتج (7.6 و 5.1 نفس الحاجة)
Microsoft David Desktop - English (United States)
Microsoft Zira Desktop - English (United States)
~~~

اتنين بس، رغم إن الجهاز ده عليه صوت عربي. السبب إن SAPI.SpVoice بيشوف الأصوات القديمة (اللي في اسمها Desktop)، والأصوات اللي بتضيفها من Settings نوع أحدث. الـ solCode بيحل ده (تحت).

---

## ٤. السرعة والصوت

~~~powershell
$voice.Rate = 2
[console]::Beep(880, 300)
~~~

- [[.Rate]] السرعة من -10 (أبطأ) لـ 10 (أسرع)، والافتراضي [[0]]. و [[.Volume]] من 0 لـ 100.
- [[[console]::Beep(880, 300)]] صوت تنبيه: 880 هرتز لمدة 300 ملّي ثانية. [[[console]]] class من .NET، و [[::]] بتنادي method جاهزة فيه من غير ما تعمل object.

---

## ٥. قولّي نتيجة الـ build

~~~powershell
npm run build; if ($LASTEXITCODE -eq 0) { $voice.Speak("Build passed") | Out-Null } else { [console]::Beep(300, 800); $voice.Speak("Build failed") | Out-Null }
~~~

| الحتة | معناها |
|---|---|
| [[npm run build]] | شغّل الـ build |
| [[;]] | وبعده، على نفس السطر |
| [[$LASTEXITCODE]] | الـ exit code بتاع آخر برنامج خارجي (npm) |
| [[-eq 0]] | صفر يعني نجح |
| [[{ ... } else { ... }]] | لو نجح قول «Build passed»، غير كده صوت واطي طويل (300 هرتز لمدة 800 ملّي) و «Build failed» |

جربت [[$LASTEXITCODE]] بـ [[cmd /c exit 0]] فطلع [[0]]، وبـ [[cmd /c exit 2]] طلع [[2]].

---

## ٦. الحل (solCode): صوت عربي بـ System.Speech

~~~powershell
Add-Type -AssemblyName System.Speech
$tts = New-Object System.Speech.Synthesis.SpeechSynthesizer
$tts.GetInstalledVoices().VoiceInfo | Select-Object Name, Culture, Gender
~~~

[[Add-Type -AssemblyName System.Speech]] بيحمّل مكتبة النطق بتاعة .NET، و [[SpeechSynthesizer]] الـ class اللي بيتكلم. وفي PowerShell 7.6 شاف الأصوات الجديدة كمان:

~~~text الناتج
Name                    Culture Gender
----                    ------- ------
Microsoft David Desktop en-US     Male
Microsoft Zira Desktop  en-US   Female
Microsoft David         en-US     Male
Microsoft Hoda          ar-EG   Female
Microsoft Mark          en-US     Male
Microsoft Zira          en-US   Female
~~~

[[Culture]] اللغة والبلد: [[ar-EG]] عربي مصر. و [[SelectVoice("Microsoft Hoda")]] اختار الصوت ده. والاسم لازم كامل: [[SelectVoice("Hoda")]] طلع:

~~~text الناتج
Cannot set voice. No matching voice is installed or the voice was disabled.
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| object نطق | [[New-Object -ComObject SAPI.SpVoice]] |
| يتكلم | [[$voice.Speak("...") | Out-Null]] |
| الأصوات | [[$voice.GetVoices()]] و [[.GetDescription()]] |
| سرعة / صوت | [[.Rate]] من -10 لـ 10، [[.Volume]] من 0 لـ 100 |
| تنبيه | [[[console]::Beep(تردد, ملّي)]] |
| صوت عربي | [[System.Speech]] و [[SelectVoice("Microsoft Hoda")]] (PowerShell 7) |`,
          lines: [
            "اعمل object للنطق من COM.",
            "قول الجملة، وارمي الرقم اللي بيرجع.",
            "اطبع اسم كل صوت متسطب.",
            "سرّع الكلام شوية (من -10 لـ 10).",
            "صوت 880 هرتز لمدة 300 ملّي ثانية.",
            "شغّل الـ build: لو نجح قول كده، ولو فشل صوت واطي طويل وقول إنه فشل."
          ],
          sol: R`[[foreach ($v in $voice.GetVoices()) { $v.GetDescription() }]] على جهازي طلع: [[Microsoft David Desktop - English (United States)]] و [[Microsoft Zira Desktop - English (United States)]]. وفي PowerShell 7.6، [[System.Speech]] (الـ solCode) شاف أكتر: [[Microsoft David Desktop  en-US]] و [[Microsoft Zira Desktop  en-US]] و [[Microsoft David  en-US]] و [[Microsoft Hoda  ar-EG]] و [[Microsoft Mark  en-US]] و [[Microsoft Zira  en-US]]، و [[SelectVoice("Microsoft Hoda")]] اشتغل وقال «البيلد خلص». وفي Windows PowerShell 5.1 نفس الكود شاف David و Zira Desktop بس.

لو [[SelectVoice]] طلع [[Cannot set voice. No matching voice is installed or the voice was disabled.]] يبقى الاسم غلط أو الصوت مش متسطب: انسخ الاسم بالظبط من عمود Name. و [[.Speak()]] بتاعة SAPI لو مرميتش ناتجها هتلاقي [[1]] متطبع بعد الكلام. (جربت الكلام بـ Volume على 0 عشان مزعجش حد، و Beep بصوت عادي.)`,
          solCode: R`Add-Type -AssemblyName System.Speech
$tts = New-Object System.Speech.Synthesis.SpeechSynthesizer
$tts.GetInstalledVoices().VoiceInfo | Select-Object Name, Culture, Gender
$tts.SelectVoice("Microsoft Hoda")
$tts.Speak("البيلد خلص")`
        },
        {
          cmd: "MessageBox / BurntToast",
          title: "رسالة تأكيد أو إشعار ويندوز",
          desc: R`سكربت شغال ومحتاج يسألك «أكمّل؟» أو يقولك «خلصت» حتى لو الترمنال مش قدامك: [[[System.Windows.MessageBox]::Show()]] بيطلع نافذة رسالة بأزرار ويرجّع الزرار اللي دوسته، و [[New-BurntToastNotification]] من موديول BurntToast بيطلع إشعار ويندوز (toast) في ركن الشاشة زي إشعارات البرامج.

[[Add-Type -AssemblyName PresentationFramework]] بيحمّل مكتبة WPF من .NET اللي فيها MessageBox (لازم في 5.1، و PowerShell 7 بيلاقيها لوحده بس السطر مش بيضر). و [[Show]] بتاخد: النص، والعنوان، والأزرار ([[OK]] و [[OKCancel]] و [[YesNo]] و [[YesNoCancel]])، والأيقونة ([[Information]] و [[Question]] و [[Warning]] و [[Error]]). وبترجع اختيارك ([[Yes]] أو [[No]] أو [[OK]] أو [[Cancel]])، فتقارنه بـ [[-eq "Yes"]]. والسكربت بيقف لحد ما تدوس زرار.

[[Install-Module BurntToast -Scope CurrentUser]] بيسطّب الموديول ليك (مرة واحدة)، و [[-Text]] بياخد لحد 3 نصوص: أولهم العنوان والباقي تحته. الإشعار مش بيوقف السكربت، ولو مشفتوش بيفضل في Notification Center.

الاتنين ويندوز بس وشغالين في 5.1 و 7. و BurntToast محتاج ويندوز 10 أو أحدث، وآخر نسخة 1.1.0 (أغسطس 2025)، والـ repo بتاعه على GitHub اتعمله archive في سبتمبر 2026، يعني شغال بس مفيش تحديثات جاية.`,
          example: R`Add-Type -AssemblyName PresentationFramework
$answer = [System.Windows.MessageBox]::Show("Delete logs older than 30 days?", "Cleanup", "YesNo", "Question")
if ($answer -eq "Yes") { Get-ChildItem .\logs -Filter *.log | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) | Remove-Item -WhatIf }
[System.Windows.MessageBox]::Show("Backup finished", "Backup", "OK", "Information") | Out-Null
Install-Module BurntToast -Scope CurrentUser
New-BurntToastNotification -Text "Build finished", "All tests passed"`,
          try: R`اعمل سؤال YesNo: لو دوست Yes اطبع [[OK]] بالأخضر، ولو No اطبع [[Cancelled]] بالأصفر. وبعدين ابعت إشعار بعد [[Start-Sleep 5]] وانت في برنامج تاني.`,
          practice: [
            { lvl: 'سريع', t: R`[[[System.Windows.MessageBox]::Show("Continue?", "Test", "OKCancel")]] (بعد [[Add-Type -AssemblyName PresentationFramework]]) ودوس كل زرار مرة.`, done: R`بيطبع [[OK]] أو [[Cancel]] حسب الزرار، فتقدر تحطه في [[if]] زي مثال الدرس.`, sol: R`~~~powershell
Add-Type -AssemblyName PresentationFramework
$r = [System.Windows.MessageBox]::Show("Continue?", "Test", "OKCancel")
$r
if ($r -eq 'OK') { 'going on' } else { 'stopped' }
~~~

~~~text الناتج لما تدوس OK، ولما تدوس Cancel (من التوثيق: النافذة بتستنى حد يدوس فمفتحتهاش)
OK
going on

Cancel
stopped
~~~

**اللي اتشغّل فعلًا:** [[Add-Type]] اتحمّل في 7.7 و 5.1، والقيم اللي ممكن [[Show]] يرجّعها:

~~~powershell
[enum]::GetNames([System.Windows.MessageBoxResult]) -join ','
~~~

~~~text الناتج
7.7: None,OK,Cancel,Abort,Retry,Ignore,Yes,No,TryAgain,Continue
5.1: None,OK,Cancel,Yes,No
~~~

يعني [[OK]] و [[Cancel]] و [[Yes]] و [[No]] موجودين في الاتنين. الباقي جديد في .NET بتاع 7 بس.

**ليه [[-eq 'OK']] شغال:** الناتج enum، و PowerShell بيحوّل النص [['OK']] لنفس الـ enum وهو بيقارن. و [[X]] بتاع النافذة بيرجّع [[Cancel]] في OKCancel.

**الغلطة الشائعة:** تنسى [[Add-Type -AssemblyName PresentationFramework]]. في ترمنال جديد ده اللي طلع في 7.7 و 5.1:

~~~text الناتج
Unable to find type [System.Windows.MessageBox].
~~~
 وفي سكربت شغال كمهمة مجدولة من غير يوزر logged in، النافذة مش هتظهر لحد والسكربت هيفضل مستني.` },
            { lvl: 'تطبيق', t: R`في فولدر تجربة فيه ٤ ملفات: لكل ملف سؤال [[YesNoCancel]] فيه اسمه: Yes يمسحه، و No يسيبه، و Cancel يوقّف اللوب كله.`, done: R`الملفات اللي قلت عليها Yes بس اتمسحت، وبعد Cancel مفيش ولا سؤال تاني ظهر، والباقيين موجودين.`, sol: R`~~~powershell
Add-Type -AssemblyName PresentationFramework
$dir = New-Item -ItemType Directory "$env:TEMP\mb-lab" -Force
'a', 'b', 'c', 'd' | ForEach-Object { Set-Content "$dir\$_.txt" x }
foreach ($f in Get-ChildItem $dir -File) {
    $ans = [System.Windows.MessageBox]::Show("Delete $($f.Name)?", 'Cleanup', 'YesNoCancel')
    if ($ans -eq 'Cancel') { break }
    if ($ans -eq 'Yes') { Remove-Item $f.FullName }
}
Get-ChildItem $dir -Name
~~~

جرّبت المنطق بإجابات متجهّزة بدل النافذة (function بترجّع Yes ثم No ثم Cancel ثم Yes بنفس الترتيب):

~~~text الناتج (7.7 و 5.1)
asked: 3; left: b.txt,c.txt,d.txt
~~~

**قراءة الناتج:** [[a.txt]] اتقال عليه Yes فاتمسح. [[b.txt]] No فاتساب. [[c.txt]] Cancel فاللوب وقف، و [[d.txt]] ماتسألش عليه خالص (الأسئلة ٣ مش ٤) رغم إن الإجابة الجاية كانت Yes.

**ليه [[Cancel]] قبل [[Yes]] في الكود:** [[break]] لازم يحصل قبل أي مسح. والترتيب ده بيوضّح إن Cancel = «وقّف كل حاجة» مش «سيب الملف ده».

**النافذة نفسها من التوثيق** (مفتحتهاش وأنا بكتب الحل). عشان تختبر سكربت فيه أسئلة من غير ما تدوس كل مرة، خلّي السؤال في function واحدة وبدّلها في التجربة، زي ما عملت هنا.

**الغلطة الشائعة:** [[Get-ChildItem]] جوه شرط الـ [[foreach]] بيتحسب مرة واحدة في الأول، فالمسح في النص مش بيلخبط اللوب. لكن لو كنت بتعمل [[while]] وبتقرا الفولدر كل لفة، هتسأل على نفس الملف مرتين لما تقول No.` },
            { lvl: 'تحدي', t: R`function [[Send-Done -Text]]: لو [[Get-Module -ListAvailable BurntToast]] لاقي الموديول تبعت toast، ولو لأ تطلع MessageBox، وفي الحالتين تكتب سطر في لوج بالوقت والطريقة اللي اتبعت بيها.`, done: R`على جهاز من غير BurntToast بيطلع MessageBox من غير أي error واللوج بيقول MessageBox، وبعد ما تسطّبه بنفس الأمر بيطلع toast واللوج بيقول toast.`, sol: R`~~~powershell
function Send-Done {
    param([Parameter(Mandatory)][string]$Text, [string]$Log = (Join-Path $PWD 'notify.log'), [switch]$DryRun)
    if (Get-Module -ListAvailable BurntToast) {
        $how = 'toast'
        if (-not $DryRun) { New-BurntToastNotification -Text 'Done', $Text }
    } else {
        $how = 'MessageBox'
        if (-not $DryRun) { Add-Type -AssemblyName PresentationFramework; [System.Windows.MessageBox]::Show($Text, 'Done') | Out-Null }
    }
    Add-Content $Log ('{0} {1} {2}' -f (Get-Date -Format 'HH:mm:ss'), $how, $Text)
    $how
}
Send-Done -Text 'backup finished' -DryRun
Get-Content notify.log
~~~

~~~text الناتج (7.7 و 5.1؛ الجهاز مفيهوش BurntToast)
MessageBox
13:15:02 MessageBox backup finished
~~~

**ليه [[Get-Module -ListAvailable]]:** بيدوّر على الموديول في كل فولدرات [[$env:PSModulePath]] من غير ما يحمّله. لو موجود بيرجّع object (يعني true في [[if]])، ولو لأ مبيرجّعش حاجة ومن غير error.

**ليه [[-DryRun]]:** عشان تختبر الاختيار واللوج من غير ما نافذة تفتح وتوقّف السكربت. التشغيل من غير [[-DryRun]] بيفتح MessageBox فعلًا، وده من التوثيق (مفتحتهاش).

**النص التاني من الـ done:** بعد [[Install-Module BurntToast -Scope CurrentUser]] نفس الأمر بيبعت toast واللوج بيقول toast. مسطّبتش الموديول على جهاز التجربة، فالجزء ده من توثيق BurntToast.

**الغلطة الشائعة:** تحط [[Import-Module BurntToast]] من غير ما تشيك: على جهاز تاني مفيهوش الموديول السكربت بيقع، وده بالظبط اللي الـ fallback بيمنعه.` },
          ],
          deep: {
            why: R`السكربت ساعات بيشتغل والترمنال متصغّر أو ورا برامج تانية، فمحدش بيشوف سؤال [[Read-Host]] ولا رسالة «خلصت». النافذة بتطلع قدام كل حاجة، والإشعار بيوصلك وانت في المتصفح. ومفيد كمان لسكربت بتعمله لحد مش بيستخدم الترمنال (يدبل كليك على shortcut فيطلعله سؤال بسيط).`,
            how: R`[[MessageBox]] نافذة «modal»: الكود اللي بعدها مش بيتنفّذ لحد ما تتقفل، وده المطلوب في سؤال تأكيد. والبديل من WinForms: [[Add-Type -AssemblyName System.Windows.Forms]] وبعدين [[[System.Windows.Forms.MessageBox]::Show(...)]] بنفس الفكرة. و PowerShell بيحوّل النص [["YesNo"]] للنوع المطلوب لوحده، فمش محتاج تكتب [[[System.Windows.MessageBoxButton]::YesNo]].

مع [[YesNo]] مفيش زرار X شغال، لازم تختار؛ مع [[YesNoCancel]] الـ X بترجع [[Cancel]].

BurntToast بيستخدم نظام الإشعارات بتاع ويندوز، فالإشعار بيتبع إعداداتك (Do not disturb و Notification Center). وفيه [[New-BTButton]] زرار في الإشعار يفتح لينك، و [[-AppLogo]] صورة، و [[-Silent]] من غير صوت، و [[-Urgent]] بيعدّي الـ Focus Assist. وفي PowerShell 7.4 وأحدث تقدر تسطّبه كمان بـ [[Install-PSResource BurntToast]].

الاتنين محتاجين يوزر داخل على الجهاز وشايف الشاشة: لو السكربت شغال من Task Scheduler بـ «Run whether user is logged on or not» أو كـ SYSTEM، النافذة مش هتظهر لحد، و MessageBox هيفضل مستني للأبد.`,
            when: R`سؤال تأكيد قبل حاجة مهمة في سكربت بتشغّله بدبل كليك، وإشعار في آخر أي سكربت طويل (باك أب، build، تحميل). وللسكربتات اللي بتشتغل لوحدها من غير حد قدام الجهاز، استخدم لوج أو إيميل بدلهم.`,
            mistakes: R`تحط MessageBox في سكربت مجدول فيعلّق ومحدش يشوفه. أو تنسى [[Add-Type]] في 5.1 فيطلع [[Unable to find type [System.Windows.MessageBox].]] (جربتها). أو تنسى [[| Out-Null]] مع رسالة OK فيتطبع [[OK]] في الناتج. أو تكتب [[Install-Module]] جوه السكربت نفسه فكل تشغيلة تحاول تسطّب. أو تبعت حاجة خطيرة بعد Yes من غير ما تجرّبها بـ [[-WhatIf]] الأول.`
          },
          teach: R`## الفكرة: سؤال في نافذة، وإشعار في ركن الشاشة

[[MessageBox]] نافذة صغيرة بأزرار، والسكربت بيقف لحد ما تدوس واحد ويعرف دوست إيه. والـ toast (إشعار ويندوز) رسالة في ركن الشاشة مش بتوقف حاجة. مفتحتش النوافذ وأنا بكتب الدرس (بتستنى حد يدوس) ومسطّبتش BurntToast، فشكلهم من توثيق Microsoft وصفحة الموديول. اللي اتجرب في PowerShell 7.6 و 5.1: تحميل المكتبة، والقيم المسموحة، والمقارنة.

---

## ١. حمّل المكتبة

~~~powershell
Add-Type -AssemblyName PresentationFramework
~~~

[[Add-Type]] بيحمّل مكتبة .NET جوه الجلسة، و [[PresentationFramework]] مكتبة WPF (واجهات ويندوز) اللي فيها MessageBox. في 5.1 من غير السطر ده:

~~~text الناتج في 5.1
Unable to find type [System.Windows.MessageBox].
~~~

PowerShell 7 بيلاقيها لوحده، بس السطر مش بيضر فاكتبه دايمًا.

---

## ٢. سؤال Yes / No

~~~powershell
$answer = [System.Windows.MessageBox]::Show("Delete logs older than 30 days?", "Cleanup", "YesNo", "Question")
~~~

[[[System.Windows.MessageBox]::Show(...)]] بتاخد 4 حاجات بالترتيب:

| الترتيب | القيمة | معناها |
|---|---|---|
| 1 | [["Delete logs..."]] | النص |
| 2 | [["Cleanup"]] | عنوان النافذة |
| 3 | [["YesNo"]] | الأزرار |
| 4 | [["Question"]] | الأيقونة |

القيم المسموحة (طبعتها من الـ enums بتاعتها):

~~~text الأزرار
OK, OKCancel, AbortRetryIgnore, YesNoCancel, YesNo, RetryCancel, CancelTryContinue
~~~

~~~text الأيقونات
None, Hand, Stop, Error, Question, Exclamation, Warning, Asterisk, Information
~~~

PowerShell بيحوّل النص [["YesNo"]] للنوع المطلوب لوحده. والنافذة **modal**: السطر ده مش بيخلص لحد ما تدوس زرار، و [[$answer]] بياخد اسم الزرار.

---

## ٣. نقرا الإجابة

~~~powershell
if ($answer -eq "Yes") { Get-ChildItem .\logs -Filter *.log | Where-Object LastWriteTime -lt (Get-Date).AddDays(-30) | Remove-Item -WhatIf }
~~~

[[$answer]] نوعه [[MessageBoxResult]]، والقيم الممكنة:

~~~text الناتج
None, OK, Cancel, Abort, Retry, Ignore, Yes, No, TryAgain, Continue
~~~

وجربت [[[System.Windows.MessageBoxResult]::Yes -eq "Yes"]] فطلعت [[True]]، يعني تقدر تقارنه بالنص على طول.

ولو Yes: [[Get-ChildItem .\logs -Filter *.log]] ملفات اللوج، و [[Where-Object LastWriteTime -lt (Get-Date).AddDays(-30)]] اللي آخر تعديل ليها قبل 30 يوم ([[AddDays(-30)]] النهارده ناقص 30 يوم، و [[-lt]] أقدم من)، و [[Remove-Item -WhatIf]] يقول هيمسح إيه من غير ما يمسح.

---

## ٤. رسالة بزرار OK

~~~powershell
[System.Windows.MessageBox]::Show("Backup finished", "Backup", "OK", "Information") | Out-Null
~~~

نفس الحكاية بزرار واحد. [[Show]] برضه بترجّع اسم الزرار ([[OK]])، و [[| Out-Null]] بيرميه عشان ميتطبعش.

---

## ٥. إشعار ويندوز: BurntToast

~~~powershell
Install-Module BurntToast -Scope CurrentUser
New-BurntToastNotification -Text "Build finished", "All tests passed"
~~~

- [[Install-Module]] بيسطّب موديول من PowerShell Gallery، و [[-Scope CurrentUser]] ليك انت بس (من غير أدمن). مرة واحدة بس، مش في كل تشغيل.
- [[New-BurntToastNotification]] الأمر اللي الموديول بيضيفه. و [[-Text]] لحد 3 نصوص مفصولين بفاصلة: الأول عنوان بخط تقيل، والباقي تحته.

الإشعار بيظهر في ركن الشاشة زي إشعارات البرامج، والسكربت بيكمّل على طول. ولو Do not disturb شغال، بيروح Notification Center من غير ما يظهر.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تحمّل MessageBox | [[Add-Type -AssemblyName PresentationFramework]] |
| تسأل وتستنى | [[$a = [System.Windows.MessageBox]::Show(نص, عنوان, "YesNo", "Question")]] |
| تقرا الإجابة | [[if ($a -eq "Yes")]] |
| رسالة بس | [[::Show(..., "OK", "Information") | Out-Null]] |
| إشعار مش بيوقف السكربت | [[New-BurntToastNotification -Text "عنوان", "سطر"]] |

والاتنين محتاجين حد قدام الشاشة: في سكربت مجدول بيشتغل لوحده، MessageBox هيفضل مستني للأبد.`,
          lines: [
            "حمّل مكتبة WPF اللي فيها MessageBox (لازمة في 5.1).",
            "اسأل سؤال بزرارين Yes و No وأيقونة استفهام، والسكربت يستنى الإجابة.",
            "لو Yes امسح اللوجات الأقدم من 30 يوم (بـ [[-WhatIf]] للتجربة).",
            "رسالة بزرار OK بس، و [[Out-Null]] يرمي النتيجة.",
            "سطّب موديول BurntToast ليك (مرة واحدة).",
            "إشعار ويندوز بعنوان وسطر تحته."
          ],
          sol: R`(مشغّلتش النوافذ دي وأنا بكتب الدرس لأنها بتستنى حد يدوس عليها، ومسطّبتش BurntToast؛ جربت الأجزاء اللي مش بتفتح نوافذ، والباقي من صفحة الموديول.) [[Add-Type -AssemblyName PresentationFramework]] اشتغل في PowerShell 7.6 و 5.1، والأزرار المتاحة فعلًا [[OK, OKCancel, AbortRetryIgnore, YesNoCancel, YesNo, RetryCancel, CancelTryContinue]]، والنتايج الممكنة [[None, OK, Cancel, Abort, Retry, Ignore, Yes, No, TryAgain, Continue]]. والمقارنة [[[System.Windows.MessageBoxResult]::Yes -eq "Yes"]] رجعت [[True]]، فـ [[$answer -eq "Yes"]] شغالة.

لما تشغّل الحل: النافذة بتظهر بعلامة استفهام وزرارين Yes و No، والسكربت واقف لحد ما تدوس، وبعدها يطبع السطر المناسب باللون. والإشعار بيظهر في ركن الشاشة بعنوان «Done» وتحته السطر التاني، ولو Do not disturb شغال مش هيظهر قدامك بس هيتحفظ في Notification Center.`,
          solCode: R`Add-Type -AssemblyName PresentationFramework
$answer = [System.Windows.MessageBox]::Show("Continue?", "Question", "YesNo", "Question")
if ($answer -eq "Yes") { Write-Host "OK" -ForegroundColor Green } else { Write-Host "Cancelled" -ForegroundColor Yellow }
Start-Sleep 5; New-BurntToastNotification -Text "Done", "Your script finished"`
        },
        {
          cmd: "shutdown /s /t",
          title: "اقفل الجهاز أو اعمله restart في ساعة معينة",
          desc: R`[[shutdown]] برنامج في ويندوز بيقفل الجهاز أو يعمله restart بعد عدد ثواني تحدده، و [[shutdown /a]] بيلغي ده طول ما الوقت لسه معدّاش. المثال بيحسب الثواني لحد ساعة معينة (11:30 بالليل)، عشان تسيب تحميل أو build شغال وتنام والجهاز يقفل لوحده.

[[Get-Date "23:30"]] بيعمل تاريخ النهارده الساعة 11:30 بالليل. ولو الساعة دي عدّت النهارده (بتشغّله 11:45 مثلًا)، [[.AddDays(1)]] بيخليها بكرة، وإلا الحساب هيطلع بالسالب. و [[New-TimeSpan -End $target]] المدة من دلوقتي لحد الوقت ده، و [[.TotalSeconds]] بالثواني، و [[[int]]] بيحوّلها لرقم صحيح.

[[/s]] اقفل (shutdown)، و [[/r]] restart، و [[/t]] بعد كام ثانية (من 0 لـ 10 سنين، والافتراضي 30)، و [[/c "..."]] رسالة بتظهر في التنبيه (لحد 512 حرف). و [[/f]] يقفل البرامج غصب من غير ما يسألها تحفظ، وخلي بالك: لو [[/t]] أكبر من صفر، [[/f]] بتتحط لوحدها، يعني أي شغل مش محفوظ وقت المعاد هيضيع.

ومن PowerShell نفسه: [[Stop-Computer]] بيقفل و [[Restart-Computer]] بيعمل restart، على طول من غير مهلة (و [[-Force]] يجبره حتى لو فيه برامج مانعة). مفيهمش معاد، فللمعاد استخدم [[shutdown /t]].`,
          example: R`$target = Get-Date "23:30"
if ($target -lt (Get-Date)) { $target = $target.AddDays(1) }
$seconds = [int](New-TimeSpan -End $target).TotalSeconds
shutdown /s /t $seconds /c "The PC will shut down at 23:30. Save your work."
shutdown /a
shutdown /r /t 600 /c "Restarting in 10 minutes for updates"
shutdown /a`,
          try: R`اعمل shutdown بعد ساعة بـ [[/t 3600]]، وشوف التنبيه اللي بيظهر، وبعدين الغيه بـ [[shutdown /a]] (واتأكد إنك لغيته!).`,
          practice: [
            { lvl: 'سريع', t: R`[[Stop-Computer -WhatIf]] و [[Restart-Computer -WhatIf]] على جهازك.`, done: R`كل واحد بيطبع سطر أوله [[What if:]] ومفيش حاجة حصلت، والجهاز لسه شغال والبرامج مفتوحة. ده أأمن طريقة تتأكد إن سكربتك هيقفل الجهاز الصح قبل ما تشيل [[-WhatIf]].`, sol: R`~~~powershell
Stop-Computer -WhatIf
Restart-Computer -WhatIf
~~~

كل أمر بيطبع سطر واحد أوله [[What if: Performing the operation]] وفيه اسم العملية واسم جهازك، ومفيش حاجة بتحصل.

**ده من التوثيق مش من تشغيلي:** القاعدة في الكورس إن أي أمر بيقفل الجهاز مبيتشغّلش على جهاز التجربة، حتى بـ [[-WhatIf]]. اللي اتشغّل فعلًا إن الاتنين عندهم [[-WhatIf]]:

~~~powershell
(Get-Command Stop-Computer).Parameters.ContainsKey('WhatIf')
(Get-Command Restart-Computer).Parameters.ContainsKey('WhatIf')
~~~

~~~text الناتج (7.7 و 5.1)
True
True
~~~

**ليه [[-WhatIf]] آمن:** الأمر بيبني الوصف («هعمل كذا على كذا») ويطبعه بدل ما ينفّذ. ده جزء من [[SupportsShouldProcess]] اللي اتعلمناه في «سكربتات زي المحترفين».

**الغلطة الشائعة:** تعتمد على [[-WhatIf]] مع [[shutdown.exe]]: ده برنامج مش cmdlet، معندوش [[-WhatIf]] وهيقفل الجهاز. وكمان متتكلش على [[$WhatIfPreference = $true]] مع برامج خارجية؛ بيأثر على cmdlets بس.` },
            { lvl: 'تطبيق', t: R`function [[Get-SecondsUntil "23:30"]] بترجّع الثواني لحد الساعة دي (ولو الساعة عدّت النهارده تحسب لبكرة)، وسكربت بيطبع أمر الـ shutdown اللي هيتشغّل بالرقم من غير ما يشغّله.`, done: R`لأي ساعة (جاية أو عدّت) الرقم أكبر من صفر وأقل من [[86400]]، والساعة اللي عدّت من دقيقة بتطلع قريب من [[86400]]، والسطر المطبوع زي [[shutdown /s /t 36988]].`, sol: R`~~~powershell
function Get-SecondsUntil([string]$Time, [datetime]$Now = (Get-Date)) {
    $target = [datetime]::ParseExact($Time, 'HH:mm', [cultureinfo]::InvariantCulture)
    $target = $Now.Date.Add($target.TimeOfDay)
    if ($target -le $Now) { $target = $target.AddDays(1) }
    [int][math]::Ceiling(($target - $Now).TotalSeconds)
}
$now = Get-Date '2026-12-23 13:15:00'
foreach ($t in '23:30', '13:14', '13:16', '00:00') {
    '{0} -> {1}  shutdown /s /t {1}' -f $t, (Get-SecondsUntil $t -Now $now)
}
~~~

~~~text الناتج (7.7 و 5.1؛ الساعة متثبتة 13:15 عشان الأرقام تتكرر)
23:30 -> 36900  shutdown /s /t 36900
13:14 -> 86340  shutdown /s /t 86340
13:16 -> 60  shutdown /s /t 60
00:00 -> 38700  shutdown /s /t 38700
~~~

ومن غير [[-Now]] (الساعة الحقيقية) [[Get-SecondsUntil '23:30']] طلع رقم أكبر من صفر وأقل من 86400.

**ليه:** [[ParseExact]] بيحوّل [[23:30]] لوقت، و [[$Now.Date.Add(...TimeOfDay)]] بيركّبه على تاريخ النهارده. لو الوقت ده عدّى ([[-le $Now]]) نزوّد يوم. و [[Ceiling]] بيقرّب لفوق عشان منقفلش قبل المعاد بكسر ثانية.

**قراءة الأرقام:** [[13:14]] عدّت من دقيقة، فالرقم 86400 − 60 = 86340 (بكرة). [[00:00]] بتاعة بالليل = 10 ساعات و 45 دقيقة = 38700.

**ليه [[-Now]] parameter:** عشان تختبر الـ function على أي ساعة تحبها، من غير ما تستنى الوقت الحقيقي. ده نفس أسلوب «حقن» القيم اللي بيخلّي الكود قابل للاختبار.

**الغلطة الشائعة:** تحسب [[([datetime]'23:30' - (Get-Date)).TotalSeconds]] على طول: [[[datetime]'23:30']] بيركّب الساعة على النهارده، فلو الساعة عدّت الرقم بيطلع سالب، و [[/t]] محتاج رقم من 0 لفوق (من توثيق shutdown).` },
            { lvl: 'تحدي', t: R`[[sleep-after.ps1 -Minutes 60]] بيجدول shutdown ويكتب في لوج إمتى، وفيه [[-Cancel]] بيعمل [[shutdown /a]] ويقولك اتلغى فعلًا ولا مكانش فيه حاجة متجدولة، من [[$LASTEXITCODE]].`, done: R`[[-Cancel]] بعد الجدولة بيقول «اتلغى» والكود [[0]]، و [[-Cancel]] تاني بيقول «مفيش حاجة متجدولة» (الكود [[1116]]) من غير ما الرسالة الحمرا تبان، واللوج فيه سطر لكل عملية.`, sol: R`~~~powershell sleep-after.ps1
param([int]$Minutes = 60, [switch]$Cancel,
      [string]$Log = (Join-Path $PSScriptRoot 'sleep-after.log'),
      [string]$ShutdownCommand = 'shutdown.exe')
function Write-Line($t) { Add-Content $Log ('{0} {1}' -f (Get-Date -Format 's'), $t) }
if ($Cancel) {
    & $ShutdownCommand /a 2>$null
    switch ($LASTEXITCODE) {
        0       { 'اتلغى'; Write-Line 'cancelled' }
        1116    { 'مفيش حاجة متجدولة'; Write-Line 'nothing to cancel' }
        default { "shutdown /a رجّع $LASTEXITCODE"; Write-Line "cancel failed $LASTEXITCODE" }
    }
    exit 0
}
$at = (Get-Date).AddMinutes($Minutes)
& $ShutdownCommand /s /t ($Minutes * 60) /c "The PC will shut down at $($at.ToString('HH:mm'))"
if ($LASTEXITCODE -eq 0) { "متجدول الساعة $($at.ToString('HH:mm'))"; Write-Line "scheduled for $($at.ToString('HH:mm'))" }
else { "الجدولة فشلت ($LASTEXITCODE)"; exit 1 }
~~~

**إزاي جربته من غير ما الجهاز يتجدول له قفل:** [[-ShutdownCommand]] بيخليك تدّي السكربت أمر بديل. عملت function اسمها [[Fake-Shutdown]] بتتصرف زي [[shutdown.exe]]: [[/s]] بيحط «فيه قفل متجدول» ويرجّع 0، و [[/a]] بيرجّع 0 لو فيه حاجة ويمسحها، أو 1116 لو مفيش. وشغّلت: جدولة ثم [[-Cancel]] ثم [[-Cancel]] تاني.

~~~text الناتج (7.7؛ الأوقات اتبدّلت بـ HH:mm)
FAKE: shutdown /s /t 3600 /c The PC will shut down at HH:mm
متجدول الساعة HH:mm
اتلغى
مفيش حاجة متجدولة
> Get-Content sleep-after.log
TIME scheduled for HH:mm
TIME cancelled
TIME nothing to cancel
~~~

**الجزء اللي من التوثيق:** [[shutdown /s]] و [[shutdown /a]] الحقيقيين مشغّلتهمش. الكود 1116 والرسالة «Unable to abort the system shutdown because no shutdown was in progress.(1116)» من توثيق أكواد أخطاء ويندوز ([[ERROR_NO_SHUTDOWN_IN_PROGRESS]]). [[2>$null]] بيخبّي الرسالة دي (بتطلع على stderr)، والسكربت بيقرا الكود بس.

**ليه [[switch ($LASTEXITCODE)]]:** فيه ٣ حالات مش اتنين: اتلغى، مكانش فيه حاجة، أو حاجة تانية غلط (صلاحيات مثلًا). [[default]] بيمنع إنك تقول «اتلغى» وهو ماتلغاش.

**فخ 5.1 اللي ظهر في التجربة:** لما مرّرت الـ function البديلة لـ [[powershell -Command "..."]] من جوه 5.1، علامات [[" "]] اللي جوه النص اتشالت (نفس فخ تمرير الـ quotes للبرامج الخارجية في 5.1)، فالسطر [[FAKE:]] طلع error. منطق الجدولة والإلغاء واللوج اشتغل زي 7.7 بالظبط.

**الغلطة الشائعة:** تجرّب سكربت قفل الجهاز بالأمر الحقيقي «بس مرة». خلّي الأمر parameter من الأول، وجرّب بالبديل.` },
          ],
          flag: "danger",
          deep: {
            why: R`تحميل كبير أو build أو render هيخلص بعد ساعتين وانت عايز تنام، أو عايز الجهاز يعمل restart بالليل بعد التحديثات مش وانت شغال، أو بتحدد لنفسك «الجهاز يقفل الساعة 12». وقايمة Start مفيهاش «اقفل الساعة كذا».`,
            how: R`[[shutdown /t]] بيسجّل المعاد في ويندوز نفسه، فمش محتاج الترمنال يفضل مفتوح. وفيه معاد واحد بس في نفس الوقت: لو فيه واحد متجدول، أي [[shutdown /s /t]] تاني بيرفض بـ error رقم 1190 («A system shutdown has already been scheduled.»)، فالغي بـ [[/a]] الأول.

ولو عايز «بعد ساعة ونص» مش ساعة معينة: [[shutdown /s /t (90 * 60)]]، والأقواس بتحسب الرقم قبل ما يتبعت. ولو عايز «لما البرنامج يخلص»: [[Wait-Process -Name ...]] بيستنى البرنامج يقفل، وبعده [[Stop-Computer]].

[[/h]] hibernate (الدرس الجاي)، و [[/l]] تسجيل خروج، و [[/sg]] و [[/g]] زي [[/s]] و [[/r]] بس بيفتحوا البرامج المسجلة تاني بعد الدخول. و [[/r /o]] restart على قايمة Advanced startup (للـ Safe Mode). و [[shutdown /?]] بيعرض كل ده.

[[Stop-Computer]] و [[Restart-Computer]] بيدعموا [[-WhatIf]] (يقولك هيعمل إيه من غير ما يعمله) و [[-ComputerName]] لأجهزة تانية على الشبكة لو عندك صلاحية.`,
            when: R`لما تسيب الجهاز يكمّل شغل وتمشي، أو تجدول restart بعد تحديثات في وقت مش بتشتغل فيه، أو في آخر سكربت بيخلص شغلانة طويلة.`,
            mistakes: R`تجدول shutdown وتنسى، فالجهاز يقفل وانت في نص شغل والبرامج تتقفل غصب ([[/f]] بتتحط لوحدها مع [[/t]]). أو تكتب [[/t]] بالدقايق بدل الثواني. أو تحسب ساعة عدّت النهارده فيطلع رقم سالب. أو تفتكر [[shutdown /a]] بيلغي [[Stop-Computer]]: Stop-Computer بيقفل على طول ومفيش مهلة تلغي فيها.`
          },
          teach: R`## الفكرة: [[shutdown]] بياخد ثواني، فنحسب الثواني لحد الساعة اللي عايزينها

[[shutdown /s /t 3600]] يعني «اقفل بعد 3600 ثانية». بس احنا عايزين «اقفل الساعة 11:30»، فأول 3 سطور بيحسبوا كام ثانية فاضلة لحد الساعة دي. الحساب و [[shutdown /a]] اتجربوا في PowerShell 7.6 الساعة 10 الصبح؛ الإطفاء والـ restart نفسهم متجربوش (بيقفلوا الجهاز)، وشكلهم من [[shutdown /?]] وتوثيق Microsoft.

---

## ١. الساعة المطلوبة

~~~powershell
$target = Get-Date "23:30"
~~~

[[Get-Date "23:30"]] لما تديله ساعة من غير تاريخ، بيكمّلها بتاريخ النهارده:

~~~text الناتج ($target.ToString("yyyy-MM-dd HH:mm"))
2026-10-06 23:30
~~~

---

## ٢. لو الساعة عدّت، خليها بكرة

~~~powershell
if ($target -lt (Get-Date)) { $target = $target.AddDays(1) }
~~~

- [[-lt]] أقل من: «الساعة دي قبل دلوقتي؟»
- [[.AddDays(1)]] زوّد يوم.

الساعة 23:30 لسه مجتش فمتغيرتش. لكن جربت نفس السطر بـ [["08:00"]] الساعة 10 الصبح: الشرط طلع [[True]]، و [[$target]] بقى [[2026-10-07 08:00]] (بكرة). من غير السطر ده الحساب كان هيطلع بالسالب.

---

## ٣. الثواني الفاضلة

~~~powershell
$seconds = [int](New-TimeSpan -End $target).TotalSeconds
~~~

من جوه لبرة:

1. [[New-TimeSpan -End $target]] المدة من دلوقتي (البداية الافتراضية) لحد [[$target]]، ونوعها [[TimeSpan]].
2. [[.TotalSeconds]] المدة كلها بالثواني: طلعت [[47540.1651818]].
3. [[[int]]] حوّلها رقم صحيح: [[47540]]. خلي بالك إن [[[int]]] **بيقرّب** مش بيشيل الكسر (جربت [[[int]36988.7]] طلعت [[36989]])، والفرق ثانية مش فارق هنا.

---

## ٤. الإطفاء

~~~powershell
shutdown /s /t $seconds /c "The PC will shut down at 23:30. Save your work."
~~~

[[shutdown]] برنامج ويندوز (مش أمر PowerShell)، والـ options بتاعته بتبدأ بـ [[/]]:

| الـ option | معناه |
|---|---|
| [[/s]] | shutdown: اقفل الجهاز |
| [[/t $seconds]] | بعد العدد ده من الثواني (من 0 لحد 10 سنين) |
| [[/c "..."]] | رسالة تظهر في التنبيه (لحد 512 حرف) |

الأمر مش بيطبع حاجة، وويندوز بيعرض تنبيه إن الجهاز هيتقفل. والمعاد بيتحفظ في ويندوز نفسه، فتقدر تقفل الترمنال.

> لما [[/t]] أكبر من صفر، ويندوز بيحط [[/f]] لوحده: وقت المعاد البرامج بتتقفل غصب، وأي حاجة مش محفوظة بتضيع.

---

## ٥. الإلغاء

~~~powershell
shutdown /a
~~~

[[/a]] abort: الغي المعاد طول ما الوقت لسه معدّاش. ولو مفيش معاد أصلًا (ده اللي حصل عندي):

~~~text الناتج
Unable to abort the system shutdown because no shutdown was in progress.(1116)
~~~

و [[$LASTEXITCODE]] طلع [[1116]]. فلو عايز تتأكد إنك لغيت، شغّل [[shutdown /a]] مرة كمان: لو طلعت الرسالة دي يبقى مفيش حاجة متجدولة.

---

## ٦. restart بعد 10 دقايق

~~~powershell
shutdown /r /t 600 /c "Restarting in 10 minutes for updates"
shutdown /a
~~~

[[/r]] restart بدل [[/s]]، و 600 ثانية = 10 دقايق، وبعدها إلغاء برضه.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تقفل بعد ساعة | [[shutdown /s /t 3600]] |
| restart بعد 10 دقايق | [[shutdown /r /t 600]] |
| رسالة | [[/c "..."]] |
| تلغي | [[shutdown /a]] |
| ثواني لحد ساعة معينة | [[[int](New-TimeSpan -End $target).TotalSeconds]] |
| تقفل حالًا من PowerShell | [[Stop-Computer]] (ومفيش إلغاء) |

و [[/t]] بالثواني مش بالدقايق.`,
          lines: [
            R`[[Get-Date "23:30"]] بيرجّع تاريخ النهارده والساعة 11:30 بالليل، ده الوقت اللي عايز الجهاز يقفل فيه.`,
            R`لو الساعة دي عدّت النهارده (الوقت دلوقتي بعدها)، [[.AddDays(1)]] بيخليها بكرة في نفس المعاد. من غير السطر ده، الحساب اللي بعده هيطلع رقم سالب.`,
            R`[[New-TimeSpan -End $target]] بيحسب المدة من دلوقتي لحد الوقت ده، و [[.TotalSeconds]] بيحوّلها ثواني بكسور، والـ cast لـ int بيشيل الكسور لأن [[shutdown /t]] بياخد رقم صحيح بس.`,
            R`[[shutdown.exe]] برنامج من ويندوز: [[/s]] يقفل الجهاز، و [[/t]] بعد كام ثانية، و [[/c]] رسالة بتظهر لليوزر في التنبيه. حسب docs مايكروسوفت، لما [[/t]] أكبر من صفر [[/f]] بتبقى شغالة لوحدها، يعني البرامج المفتوحة بتتقفل غصب من غير ما تسألك تحفظ، فالرسالة دي مهمة.`,
            R`[[/a]] (abort) بيلغي القفل المتجدول. بيشتغل بس طول ما العد التنازلي لسه شغال؛ بعد ما الوقت يخلص والقفل يبدأ مفيش رجوع.`,
            R`[[/r]] بدل [[/s]] يعني restart مش قفل، بعد 600 ثانية (10 دقايق)، وبرسالة توضّح السبب لأي حد شغال على الجهاز.`,
            R`[[/a]] تاني بيلغي الـ restart ده كمان. ويندوز بيسمح بمعاد واحد بس متجدول في نفس الوقت، فـ [[/a]] بيلغي اللي موجود أيًا كان.`
          ],
          sol: R`(مشغّلتش shutdown ولا restart فعلًا وأنا بكتب الدرس؛ جربت الحساب و [[shutdown /a]] و [[shutdown /?]].) الحساب: شغّلته الساعة 13:13، فـ [["23:30"]] فضلت النهارده بـ [[36988]] ثانية (10 ساعات و 16 دقيقة)، و [["08:00"]] اتنقلت لبكرة بـ [[67588]] ثانية.

[[shutdown /s /t 3600]] مش بيطبع حاجة في الترمنال، وويندوز بيعرض تنبيه إن الجهاز هيتقفل ومعاه رسالة [[/c]] لو كتبتها. و [[shutdown /a]] بيلغيه. ولو شغّلت [[shutdown /a]] ومفيش حاجة متجدولة بيطلع [[Unable to abort the system shutdown because no shutdown was in progress.(1116)]] والـ exit code [[1116]]، وده اللي حصل عندي. فلو عايز تتأكد إنك لغيته، شغّل [[shutdown /a]] تاني: لو طلعت الرسالة دي يبقى مفيش حاجة متجدولة.`
        },
        {
          cmd: "LockWorkStation",
          title: "اقفل الشاشة أو نيّم الجهاز",
          desc: R`[[rundll32.exe user32.dll,LockWorkStation]] بيقفل الشاشة زي Win+L بالظبط: البرامج شغالة وكل حاجة زي ما هي، بس لازم الباسورد أو الـ PIN عشان ترجع. و [[rundll32.exe]] برنامج في ويندوز بيشغّل function من جوه ملف DLL، و [[user32.dll,LockWorkStation]] اسم الملف والـ function وبينهم فاصلة من غير مسافة.

[[shutdown /h]] بيعمل hibernate: بيحفظ كل اللي في الرام على الديسك ويطفي الجهاز خالص، ولما تفتحه ترجع لنفس المكان. لازم الـ hibernate يكون متفعّل ([[powercfg /hibernate on]] من PowerShell أدمن).

[[powercfg /a]] بيقولك جهازك بيدعم أنهي أنواع نوم. والنوم (sleep) أصعب واحد من الترمنال: الأمر المشهور [[rundll32.exe powrprof.dll,SetSuspendState 0,1,0]] بيعمل hibernate مش sleep لو الـ hibernate متفعّل، لأن rundll32 مش بيبعت الأرقام دي للـ function صح. ولو جهازك لابتوب حديث و [[powercfg /a]] بيقول [[Standby (S0 Low Power Idle)]] (اسمها Modern Standby)، الأمر ده مش هيديك sleep خالص. في الحالة دي الأضمن تقفل الشاشة وتسيب الجهاز ينام لوحده حسب إعدادات الـ Power، أو زرار الـ power.

في المثال: [[powercfg /a]] الأول تعرف جهازك، وبعدين القفل، وبعدين [[Start-Sleep -Seconds 300]] يستنى 5 دقايق ويقفل (و [[;]] بتشغّل أمرين ورا بعض على نفس السطر). وأمرين الـ hibernate والـ sleep متعلّق عليهم بـ [[#]] عشان لو نسخت المثال كله ميطفّيش الجهاز؛ شيل الـ [[#]] من قدام اللي عايزه بس.`,
          example: R`powercfg /a
rundll32.exe user32.dll,LockWorkStation
Start-Sleep -Seconds 300; rundll32.exe user32.dll,LockWorkStation
# السطرين دول بيطفّوا الجهاز، شيل الـ # من قدام واحد بس لما تكون عايزه فعلًا:
# shutdown /h
# rundll32.exe powrprof.dll,SetSuspendState 0,1,0`,
          try: R`شغّل [[powercfg /a]] واعرف جهازك بيدعم إيه، وبعدين جرّب القفل بعد 10 ثواني: [[Start-Sleep 10; rundll32.exe user32.dll,LockWorkStation]].`,
          practice: [
            { lvl: 'سريع', t: R`[[powercfg /a]] واكتب الحالات المتاحة عندك.`, done: R`تقدر تقول جهازك Modern Standby ([[Standby (S0 Low Power Idle)]]) ولا [[S3]]، و Hibernate متاح ولا لأ، وده بيحدد أنهي سطر في المثال هيشتغل عندك.`, sol: R`~~~powershell
powercfg /a
~~~

~~~text الناتج على جهاز التجربة (7.7 و 5.1 نفس الحاجة، لأنه برنامج مش cmdlet)
The following sleep states are available on this system:
    Standby (S0 Low Power Idle) Network Connected
The following sleep states are not available on this system:
    Standby (S1)
	The system firmware does not support this standby state.
	This standby state is disabled when S0 low power idle is supported.
    Standby (S2)
	...
    Standby (S3)
	The system firmware does not support this standby state.
	This standby state is disabled when S0 low power idle is supported.
    Hibernate
	Hibernation has not been enabled.
    Hybrid Sleep
	Standby (S3) is not available.
	Hibernation is not available.
	The hypervisor does not support this standby state.
    Fast Startup
	Hibernation is not available.
~~~

**قراءة الناتج:** الجهاز ده **Modern Standby** ([[S0 Low Power Idle]]): الـ sleep بيفضل متصل بالنت زي الموبايل، و S3 (السليب القديم) مش متاح. و Hibernate مش مفعّل.

**ده بيحدد إيه في المثال:** سطر الـ sleep بيدخّل الجهاز S0. وسطر الـ hibernate مش هيشتغل هنا غير لو اتفعّل بـ [[powercfg /hibernate on]]، وده أمر بيغيّر الجهاز ومحتاج Administrator، فمشغّلتوش (من التوثيق).

**ليه [[powercfg /a]] آمن:** بيقرا بس. مبيغيّرش أي إعداد ومش محتاج Administrator.

**الغلطة الشائعة:** تفتكر إن «Sleep» واحد على كل الأجهزة. على Modern Standby الجهاز ممكن يصحى ويحمّل تحديثات وهو «نايم»، فلو سكربتك بيستنى إن الجهاز يكون واقف، اعمل hibernate أو shutdown.` },
            { lvl: 'تطبيق', t: R`بعد تايمر درس Write-Progress ما يخلص، اقفل الشاشة لوحدها: [[.\timer.ps1 -Minutes 0.1 -Label Break; rundll32.exe user32.dll,LockWorkStation]].`, done: R`الشاشة بتقفل بعد حوالي ٦ ثواني والصوت، ولما تدخل الترمنال مفتوح والسطر الأخضر بتاع التايمر موجود.`, sol: R`~~~powershell
.\timer.ps1 -Minutes 0.1 -Label Break; rundll32.exe user32.dll,LockWorkStation
~~~

**التايمر اتجرّب، القفل لأ:** [[timer.ps1]] بتاع درس Write-Progress اتشغّل بـ [[-Minutes 0.05 -Silent]] وخلص في حوالي 3.4 ثانية (الـ 3 ثواني + وقت فتح PowerShell) وطبع [[Test done at HH:mm]]. يعني [[-Minutes 0.1]] = ٦ ثواني.

قفل الشاشة نفسه من التوثيق: مشغّلتوش لأنه بيقفل شاشة الجهاز اللي شغال عليه. اللي بيحصل: بعد التايمر والصوت الشاشة بتروح لشاشة الدخول، ولما تدخل بالباسورد أو PIN الترمنال لسه مفتوح والسطر الأخضر موجود، لأن القفل مش بيقفل البرامج.

**ليه [[;]] مش [[&&]]:** [[;]] بيشغّل التاني بعد الأول مهما حصل. [[&&]] (موجود في 7 بس) بيشغّله لو الأول نجح. هنا الاتنين ينفعوا في 7، بس [[;]] شغال في 5.1 كمان.

**ليه [[user32.dll,LockWorkStation]] كتلة واحدة:** [[rundll32]] بياخد «الملف,الدالة» كـ argument واحد، فاكتبه زي ما هو من غير مسافة (من توثيق rundll32).

**الغلطة الشائعة:** تحط القفل في سكربت شغال كمهمة مجدولة «whether user is logged on or not»: الجلسة دي مش جلسة الشاشة، فالقفل مش هيأثر على شاشتك.` },
            { lvl: 'تحدي', t: R`اعرف الجهاز «فاضي» بقاله قد إيه بـ [[GetLastInputInfo]] من [[user32.dll]] عن طريق [[Add-Type]]، واكتب سكربت بيقفل الشاشة لو مفيش لمس للكيبورد والماوس ١٠ دقايق، وفيه [[-WhatIf]] بيطبع «would lock» بس.`, done: R`وانت بتحرّك الماوس الرقم أقل من ثانية، ولو سبته دقيقة بيبقى حوالي 60000 مللي، و [[-WhatIf]] بيطبع ومبيقفلش. و [[Add-Type]] نفسه شغال في 7.7 و 5.1.`, sol: R`~~~powershell idle-lock.ps1
[CmdletBinding(SupportsShouldProcess)]
param([int]$Minutes = 10)
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public static class LabIdle {
    [StructLayout(LayoutKind.Sequential)] struct LASTINPUTINFO { public uint cbSize; public uint dwTime; }
    [DllImport("user32.dll")] static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);
    public static uint IdleMs() {
        var i = new LASTINPUTINFO(); i.cbSize = (uint)Marshal.SizeOf(i);
        GetLastInputInfo(ref i);
        return (uint)Environment.TickCount - i.dwTime;
    }
}
'@
$idle = [LabIdle]::IdleMs()
"idle ms: $idle"
if ($idle -ge $Minutes * 60 * 1000) {
    if ($PSCmdlet.ShouldProcess('this session', 'Lock workstation')) { rundll32.exe user32.dll,LockWorkStation }
} else { 'stay' }
~~~

~~~text اللي اتشغّل (7.7 و 5.1)
idle ms is number: True; >= 0: True
idle 5000 ms -> stay
idle 700000 ms -> would lock
~~~

[[Add-Type]] اتعمل في 7.7 و 5.1، و [[IdleMs()]] رجّع رقم [[uint32]] حقيقي. السطرين التانيين من نفس الشرط بأرقام «فاضي» متحطّة باليد (٥ ثواني و ١١ دقيقة ونص)، عشان أشوف الفرعين من غير ما أستنى ١٠ دقايق.

وبعدين شغّلت السكربت نفسه بعد ما بدّلت سطر [[rundll32]] بسطر بيطبع [[LOCK CALLED]] (عشان الشاشة متتقفلش وأنا بجرّب):

~~~text الناتج (7.7 و 5.1؛ الرقم N متغيّر)
> .\idle-lock.ps1 -Minutes 0 -WhatIf
idle ms: N
What if: Performing the operation "Lock workstation" on target "this session".
> .\idle-lock.ps1 -Minutes 0
idle ms: N
LOCK CALLED
> .\idle-lock.ps1 -Minutes 600 -WhatIf
idle ms: N
stay
~~~

[[-Minutes 0]] يعني «أي فراغ كفاية»، فالشرط بيتحقق على طول، وده بيخليك تختبر الفرع بتاع القفل في ثانية.

**وانت بتجرّب بنفسك:** شغّل [[.\idle-lock.ps1 -WhatIf]] وانت بتحرّك الماوس: الرقم أقل من ثانية. شغّله بـ [[Start-Sleep 60; .\idle-lock.ps1 -Minutes 1 -WhatIf]] ومتلمسش حاجة: الرقم حوالي 60000 والسطر What if بيطلع.

**ليه C#:** [[GetLastInputInfo]] دالة في [[user32.dll]] مش cmdlet. [[Add-Type]] بيكومبايل كود C# صغير بيعرّف الـ struct اللي الدالة محتاجاه ويناديها. [[Environment.TickCount]] الوقت من ساعة ما الجهاز اشتغل، والفرق بينه وبين آخر لمسة = مدة الفراغ.

**الغلطة الشائعة:** تعدّل الـ C# وتشغّل [[Add-Type]] تاني في نفس الجلسة. ده اللي طلع لما جربت نفس اسم الـ class بكود مختلف (7.7 و 5.1):

~~~text الناتج
Cannot add type. The type name 'LabDup' already exists.
~~~

الـ type اللي اتحمّل مبيتشالش غير لما الجلسة تتقفل. قفل وافتح الترمنال، أو غيّر اسم الـ class.` },
          ],
          flag: "danger",
          deep: {
            why: R`القفل قبل ما تقوم من على الجهاز عادة أمان أساسية في أي مكتب، والأمر ده بيخليك تقفل من سكربت أو بعد وقت أو من shortcut. والـ hibernate مفيد لو هتشيل اللابتوب ساعات ومش عايز البطارية تخلص في الـ sleep، وترجع لنفس الشغل.`,
            how: R`القفل مش بيوقف أي حاجة: التحميلات والـ builds والسيرفرات المحلية بتكمّل. الـ sleep بيوقف الشغل والجهاز بيفضل بأقل طاقة والرام شغالة، والـ hibernate بيكتب الرام في ملف [[hiberfil.sys]] على الديسك ويطفي خالص.

Modern Standby (S0) معناه إن الجهاز وهو «نايم» بيفضل صاحي جزئيًا زي الموبايل، وده اللي في أغلب اللابتوبات الجديدة بدل S3 القديم. والـ API القديم [[SetSuspendState]] معمول لـ S3، فمش بيعرف ينوّم جهاز S0.

ليه rundll32 مع SetSuspendState بيعمل hibernate؟ rundll32 بيبعت للـ function parameters بشكل معمول لنوع تاني من الـ functions، فالأرقام [[0,1,0]] مش بتوصل زي ما انت فاكر، والـ function بتفهم أول قيمة على إنها «hibernate = نعم». عشان كده لو الـ hibernate متفعّل بيعمل hibernate.

[[powercfg]] فيه حاجات تانية مفيدة: [[powercfg /batteryreport]] (درس Get-CimInstance)، و [[powercfg /requests]] (مين مانع الجهاز ينام، محتاج أدمن)، و [[powercfg /change standby-timeout-ac 30]] (ينام بعد 30 دقيقة على الشاحن).`,
            when: R`القفل: كل ما تقوم، أو في آخر سكربت بتسيبه شغال. الـ hibernate: قبل ما تشيل اللابتوب مدة طويلة. والـ sleep من الترمنال: نادرًا، والأسهل من Start أو زرار الـ power.`,
            mistakes: R`تستخدم [[SetSuspendState]] وتستغرب إن الجهاز عمل hibernate أو معملش حاجة. أو تعمل [[shutdown /h]] والـ hibernate مقفول. أو تفتكر القفل بيوفّر بطارية زي الـ sleep: البرامج لسه شغالة. أو تقفل جلسة Remote Desktop على جهاز تاني وانت محتاجها.`
          },
          teach: R`## الفكرة: القفل غير النوم غير الإطفاء

| الحالة | البرامج | الرام | ترجع إزاي |
|---|---|---|---|
| قفل (lock) | شغالة عادي | شغالة | باسورد أو PIN |
| sleep | واقفة | شغالة بأقل طاقة | بتصحى في ثانية |
| hibernate | واقفة | اتكتبت على الديسك والجهاز طفى خالص | بيفتح ويرجع لنفس المكان |

[[powercfg /a]] اتشغّل على اللابتوب ده. القفل والـ hibernate والـ sleep متجربوش وأنا بكتب الدرس (بيقفلوا الشاشة أو الجهاز)، فسلوكهم من توثيق Microsoft.

---

## ١. جهازك بيدعم إيه: [[powercfg /a]]

~~~powershell
powercfg /a
~~~

[[powercfg]] برنامج إعدادات الطاقة في ويندوز، و [[/a]] (available) اعرض أنواع النوم المتاحة:

~~~text الناتج (مختصر)
The following sleep states are available on this system:
    Standby (S0 Low Power Idle) Network Connected
    Hibernate
    Fast Startup

The following sleep states are not available on this system:
    Standby (S3)
	The system firmware does not support this standby state.
	This standby state is disabled when S0 low power idle is supported.
~~~

نقرا:

- [[Standby (S0 Low Power Idle)]] ده **Modern Standby**: الجهاز وهو نايم بيفضل صاحي جزئيًا زي الموبايل. و [[Network Connected]] يعني النت بيفضل شغال.
- [[Hibernate]] متاح.
- [[Standby (S3)]] النوم القديم مش متاح، لأن S0 موجود.

ده مهم لأمر الـ sleep اللي تحت.

---

## ٢. قفل الشاشة

~~~powershell
rundll32.exe user32.dll,LockWorkStation
~~~

- [[rundll32.exe]] برنامج في ويندوز بيشغّل function من جوه ملف DLL (مكتبة).
- [[user32.dll]] المكتبة، و [[LockWorkStation]] الـ function اللي بتقفل الشاشة.
- بينهم **فاصلة من غير مسافة**: rundll32 بيقرا ده على إنه «الملف، الـ function».

النتيجة زي Win+L بالظبط، ومش بيطبع حاجة.

---

## ٣. اقفل بعد 5 دقايق

~~~powershell
Start-Sleep -Seconds 300; rundll32.exe user32.dll,LockWorkStation
~~~

- [[Start-Sleep -Seconds 300]] استنى 300 ثانية (5 دقايق). الترمنال بيفضل مستني.
- [[;]] بعدها نفّذ الأمر التاني، على نفس السطر.

---

## ٤. السطرين المتعلّق عليهم

~~~powershell
# shutdown /h
# rundll32.exe powrprof.dll,SetSuspendState 0,1,0
~~~

[[#]] في أول السطر بيخليه تعليق مش بيتنفّذ، عشان لو نسخت المثال كله ميطفّيش الجهاز. شيل الـ [[#]] من قدام واحد بس لما تكون عايزه.

- [[shutdown /h]]: hibernate. لازم يكون ظاهر في [[powercfg /a]] (هنا ظاهر).
- [[SetSuspendState 0,1,0]] من [[powrprof.dll]]: الأمر المشهور للـ sleep. بس rundll32 مش بيبعت الأرقام دي للـ function صح، فلو الـ hibernate متفعّل بيعمل **hibernate** مش sleep. وعلى جهاز زي ده (S0 بس) مش هيديك sleep خالص. الأضمن هنا: اقفل الشاشة وسيب الجهاز ينام لوحده، أو زرار الـ power.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تعرف أنواع النوم | [[powercfg /a]] |
| تقفل الشاشة | [[rundll32.exe user32.dll,LockWorkStation]] |
| تقفل بعد وقت | [[Start-Sleep -Seconds N; rundll32.exe user32.dll,LockWorkStation]] |
| hibernate | [[shutdown /h]] |
| sleep | من Start أو زرار الـ power، مش من الترمنال |

والقفل مش بيوقف أي حاجة: التحميلات والـ builds بتكمّل.`,
          lines: [
            "أنواع النوم اللي جهازك بيدعمها.",
            "اقفل الشاشة زي Win+L.",
            "استنى 5 دقايق وبعدين اقفل الشاشة ([[;]] أمرين ورا بعض على نفس السطر)."
          ],
          sol: R`(مقفلتش الجهاز ولا نيّمته وأنا بكتب الدرس؛ شغّلت [[powercfg /a]] بس.) على لابتوب حديث طلع [[The following sleep states are available on this system:]] وتحته [[Standby (S0 Low Power Idle) Network Connected]] و [[Hibernate]] و [[Fast Startup]]، وتحت «not available» لقيت [[Standby (S3)]] وجنبه [[This standby state is disabled when S0 low power idle is supported.]]. يعني الجهاز ده Modern Standby، فـ SetSuspendState مش هيديك sleep.

القفل بعد 10 ثواني: الترمنال هيستنى، وبعدين الشاشة تقفل على شاشة الدخول، ولما تدخل تلاقي كل حاجة زي ما هي والأمر خلص من غير ما يطبع حاجة. ولو [[shutdown /h]] مشتغلش، اتأكد إن [[Hibernate]] موجود في [[powercfg /a]]، ولو مش موجود فعّله من PowerShell أدمن بـ [[powercfg /hibernate on]].`
        }
      ]
    }
]);
