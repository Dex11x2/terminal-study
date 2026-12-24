// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "الشبكات بعمق",
      l: 2,
      n: "",
      projects: [
        { lvl: 'صغير', t: R`بطاقة شبكتك في سكربت`, what: R`سكربت [[netinfo.ps1]] بيطبع ٥ سطور بأسامي ثابتة: الكارت، والـ IP المحلي، والـ gateway، والـ DNS ([[DNSServer]] جوه [[Get-NetIPConfiguration]])، والـ IP العام. من درس «عناوينك وإعدادات الشبكة». ولو مفيش نت، سطر العام يكتب «مفيش نت» بدل الـ error ([[-ErrorAction SilentlyContinue]] وبعدين افحص النتيجة).`, done: R`التلات سطور الأولانيين نفس اللي [[ipconfig]] بيقوله، ولو قفلت الواي فاي وشغّلته السكربت بيكمّل للآخر وسطر العام بيقول «مفيش نت» من غير ولا سطر أحمر.`, sol: R`**هتشوف إيه:** ٥ سطور بأسامي ثابتة، ومن غير ولا سطر أحمر حتى لو مفيش نت.

~~~powershell netinfo.ps1
# netinfo.ps1: بطاقة الشبكة في ٥ سطور
param([string[]]$IpServices = @('https://ifconfig.me/ip', 'https://api.ipify.org'))
$cfg = Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1
if (-not $cfg) { 'Adapter: مفيش كارت عليه gateway (مش متوصل؟)'; exit 1 }
$public = $null
foreach ($u in $IpServices) {
    $public = try { (Invoke-RestMethod $u -TimeoutSec 15 -ErrorAction Stop).Trim() } catch { $null }
    if ($public) { break }
}
"Adapter: $($cfg.InterfaceAlias)"
"Local:   $($cfg.IPv4Address.IPAddress)"
"Gateway: $($cfg.IPv4DefaultGateway.NextHop)"
"DNS:     $(($cfg.DNSServer | Where-Object AddressFamily -eq 2).ServerAddresses -join ', ')"
"Public:  $(if ($public) { $public } else { 'مفيش نت' })"
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ الأسامي والعناوين اتغيّرت)
Adapter: Wi-Fi
Local:   192.168.1.65
Gateway: 192.168.1.1
DNS:     192.168.1.1, 192.168.1.1
Public:  203.0.113.50
~~~

و [[ipconfig]] فيه نفس الـ Local (اتأكدت بـ [[Select-String 'IPv4 Address']] على ناتجه).

**حالة «مفيش نت» (اتجرّبت من غير ما أقفل الواي فاي):** [[.\netinfo.ps1 -IpServices 'http://127.0.0.1:45999/', 'http://127.0.0.1:45998/']] (خدمتين مبيردوش) طلّع آخر سطر [[Public:  مفيش نت]] والسكربت كمّل عادي.

**كل حتة مهمة:**
- [[Where-Object IPv4DefaultGateway]]: الكارت الحقيقي هو اللي عليه gateway، مش أول كارت (جهاز التجربة عليه ٤ كروت IPv4).
- [[AddressFamily -eq 2]]: الـ DNS servers فيها IPv4 (2) و IPv6 (23)؛ هنا IPv4 بس عشان السطر يبقى مقروء.
- خدمتين للـ IP العام: في 7.7 في نفس اليوم [[ifconfig.me]] مردش في الوقت وفضل «مفيش نت» والنت شغال، فالسكربت بيجرّب التانية قبل ما يحكم. و [[-TimeoutSec 15]] لأن الشبكة اللي عليها VPN كانت بطيئة على الخدمات دي.` },
        { lvl: 'صغير', t: R`مين ماسك البورت؟`, what: R`سكربت [[port.ps1 3000]] بياخد رقم بورت ([[$args[0] ]]) ويطبع اسم البرنامج والـ PID وسامع على أنهي عنوان، ويقولك «مكشوف للشبكة» لو العنوان [[0.0.0.0]] أو [[::]]. من درس «مين بيسمع على أنهي بورت».`, done: R`مع listener على 127.0.0.1 بيطبع اسمه ومش بيقول مكشوف، ولو البورت فاضي بيطبع رسالة واضحة من غير error، و [[$LASTEXITCODE]] بيبقى 0 لو لقى حد و 1 لو ملقاش.`, sol: R`**هتشوف إيه:** اسم البرنامج والـ PID والعنوان، و «مكشوف للشبكة» لو [[0.0.0.0]]، وكود خروج 0 أو 1.

~~~powershell port.ps1
# port.ps1: مين ماسك البورت؟
$port = [int]$args[0]
$c = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $c) { "محدش سامع على $port"; exit 1 }
foreach ($x in $c) {
    $p = Get-Process -Id $x.OwningProcess -ErrorAction SilentlyContinue
    $exposed = if ($x.LocalAddress -in '0.0.0.0', '::') { 'مكشوف للشبكة' } else { 'الجهاز ده بس' }
    '{0} (PID {1}) سامع على {2}:{3}  {4}' -f $p.ProcessName, $x.OwningProcess, $x.LocalAddress, $port, $exposed
}
exit 0
~~~

~~~text الناتج (7.7؛ في 5.1 الاسم powershell)
> $l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 8765); $l.Start()
> pwsh -File .\port.ps1 8765; $LASTEXITCODE
pwsh (PID <رقم النافذة>) سامع على 127.0.0.1:8765  الجهاز ده بس
0
> (listener تاني على [ipaddress]::Any بورت 8766) pwsh -File .\port.ps1 8766
pwsh (PID <رقم النافذة>) سامع على 0.0.0.0:8766  مكشوف للشبكة
> pwsh -File .\port.ps1 8799; $LASTEXITCODE
محدش سامع على 8799
1
~~~

**كل حتة مهمة:**
- [[$args[0]]]: أول كلمة بعد اسم السكربت، من غير [[param()]]. سهل لسكربت صغير، بس [[param([int]$Port)]] أوضح لو كبر.
- [[foreach ($x in $c)]]: البورت ممكن يبقى مفتوح على IPv4 و IPv6 مع بعض، فسطر لكل واحد.
- [[exit 1]] لو مفيش حد: سكربت تاني (زي dev-up) يقدر يسأل «البورت فاضي؟» من الكود.

**ملحوظة:** أول مرة برنامج يسمع على [[0.0.0.0]]، ويندوز ممكن يطلّع نافذة Firewall تسألك تسمحله. ده نفسه دليل إن البورت «مكشوف للشبكة»: 127.0.0.1 مبيسألش.` },
        { lvl: 'متوسط', t: R`تقرير دومين`, what: R`سكربت [[domain-report.ps1 example.com]] بيطلّع A و AAAA و MX و سطر SPF من الـ DNS بتاعك ومن [[-Server 1.1.1.1]]، ويعلّم أي سجل الردين مختلفين فيه، وفي الآخر يجرب بورت 443 بـ [[-InformationLevel Quiet]]. من دروس DNS و «الطريق لحد السيرفر».`, done: R`على example.com بيطلع جدول فيه كل سجل والقيمة من كل سيرفر، و MX بيبان على إنه «مبيستقبلش إيميل»، والـ 443 بـ True. وعلى [[nosuch-zzq.example.com]] بيقول إن مفيش A (مش بيعدّيه عشان مفيش error).`, sol: R`**هتشوف إيه:** جدول لكل سجل من سيرفرين وعمود Same، وسطر MX، وفحص 443.

~~~powershell domain-report.ps1
# domain-report.ps1: سجلات دومين من الـ DNS بتاعك ومن 1.1.1.1
param([Parameter(Mandatory)][string]$Domain, [string]$Other = '1.1.1.1')
function Get-Rec($type, $server) {
    $p = @{ Name = $Domain; Type = $type; ErrorAction = 'SilentlyContinue'; DnsOnly = $true }
    if ($server) { $p.Server = $server }
    $r = Resolve-DnsName @p | Where-Object Type -eq $type
    $v = switch ($type) {
        'A'    { $r.IPAddress }
        'AAAA' { $r.IPAddress }
        'MX'   { $r | ForEach-Object { "$($_.Preference) $($_.NameExchange)" } }
        'TXT'  { $r.Strings | Where-Object { $_ -like 'v=spf1*' } }
    }
    (@($v) | Sort-Object) -join ' | '
}
$rows = foreach ($t in 'A', 'AAAA', 'MX', 'TXT') {
    $mine = Get-Rec $t $null; $theirs = Get-Rec $t $Other
    [pscustomobject]@{ Type = if ($t -eq 'TXT') { 'SPF' } else { $t }; Mine = if ($mine) { $mine } else { '(مفيش)' }; Other = if ($theirs) { $theirs } else { '(مفيش)' }; Same = $mine -eq $theirs }
}
$rows | Format-Table -AutoSize -Wrap
if (($rows | Where-Object Type -eq 'MX').Mine -eq '0 .') { 'MX: الدومين ده مبيستقبلش إيميل (null MX)' }
if (($rows | Where-Object Type -eq 'A').Mine -eq '(مفيش)') { "مفيش عنوان A لـ $Domain" }
"443: $(Test-NetConnection $Domain -Port 443 -InformationLevel Quiet -WarningAction SilentlyContinue)"
~~~

~~~text الناتج: .\domain-report.ps1 example.com (7.7 و 5.1)
Type Mine                                              Other                                             Same
---- ----                                              -----                                             ----
A    104.20.23.154 | 172.66.147.243                    104.20.23.154 | 172.66.147.243                    True
AAAA 2606:4700:10::6814:179a | 2606:4700:10::ac42:93f3 2606:4700:10::6814:179a | 2606:4700:10::ac42:93f3 True
MX   0 .                                               0 .                                               True
SPF  v=spf1 -all                                       v=spf1 -all                                       True

MX: الدومين ده مبيستقبلش إيميل (null MX)
443: True
~~~

~~~text الناتج: .\domain-report.ps1 nosuch-zzq.example.com
(كل السجلات (مفيش) في العمودين)
مفيش عنوان A لـ nosuch-zzq.example.com
443: False
~~~

**كل حتة مهمة:**
- [[Get-Rec]] فانكشن واحدة لكل نوع، و [[@{ } ]] + [[Resolve-DnsName @p]] (splatting) عشان [[-Server]] يتضاف بس لو اتطلب.
- [[-DnsOnly]]: من غيره [[Resolve-DnsName]] بيقرا hosts وكاش ويندوز كمان، فالمقارنة بين السيرفرين ممكن تكذب.
- [[Where-Object Type -eq $type]]: سؤال MX أو TXT ممكن يرجّع سجلات تانية معاه (زي SOA للاسم المش موجود)، فبناخد النوع المطلوب بس.
- [[Sort-Object]] قبل [[-join]]: الـ DNS بيرجّع العناوين بترتيب متغيّر، ومن غير ترتيب عمود Same كان هيقول False على نفس القيم.` },
        { lvl: 'متوسط', t: R`لقطة البورتات وإيه اللي اتغيّر`, what: R`سكربت بيحفظ كل البورتات اللي سامعة (البورت، والعنوان، واسم البرنامج، ومكشوف ولا لأ) في [[ports.json]] بـ [[ConvertTo-Json]]. ولو فيه لقطة قديمة، يقراها بـ [[ConvertFrom-Json]] ويطبع «جديد» و «اتقفل» بـ [[Where-Object]] و [[-notin]] قبل ما يحفظ الجديدة. من درس «مين بيسمع على أنهي بورت» ودروس الـ Pipeline.`, done: R`تشغّله، وتفتح الـ TcpListener على 8765، وتشغّله تاني: بيطبع «جديد: 8765» بس. تقفله وتشغّله تالت مرة: بيطبع «اتقفل: 8765». ولو مفيش تغيير مبيطبعش غير «مفيش جديد».`, sol: R`**هتشوف إيه:** أول لقطة بتحفظ، والتغييرات بس بتتطبع.

~~~powershell ports-diff.ps1
# ports-diff.ps1: لقطة البورتات اللي سامعة، وإيه اللي اتغيّر من آخر لقطة
param([string]$Snap = 'ports.json')
$now = @(Get-NetTCPConnection -State Listen | Sort-Object LocalPort, LocalAddress -Unique | ForEach-Object {
    [pscustomobject]@{ Port = $_.LocalPort; Address = $_.LocalAddress; Name = (Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue).ProcessName; Exposed = $_.LocalAddress -in '0.0.0.0', '::' }
})
if (Test-Path $Snap) {
    $old = @(Get-Content $Snap -Raw | ConvertFrom-Json)
    $new = @($now | Where-Object { $_.Port -notin $old.Port })
    $gone = @($old | Where-Object { $_.Port -notin $now.Port })
    $new | ForEach-Object { "جديد: $($_.Port) ($($_.Name) على $($_.Address))" }
    $gone | ForEach-Object { "اتقفل: $($_.Port) ($($_.Name))" }
    if (-not $new -and -not $gone) { 'مفيش جديد' }
} else { "أول لقطة: $($now.Count) بورت" }
ConvertTo-Json -InputObject $now | Set-Content $Snap
~~~

~~~text الناتج (7.7)
> .\ports-diff.ps1
أول لقطة: <n> بورت
> .\ports-diff.ps1
مفيش جديد
> (TcpListener على 8765) .\ports-diff.ps1
جديد: 8765 (pwsh على 127.0.0.1)
> ($l.Stop()) .\ports-diff.ps1
اتقفل: 8765 (pwsh)
~~~

**كل حتة مهمة:**
- [[ConvertTo-Json -InputObject $now]]: لو جهاز عليه بورت واحد بس، الـ pipe كان هيكتب object مش array، والقراية الجاية تتلخبط (تمرين [[ConvertTo-Json @(1)]] في وحدة الـ Pipeline).
- [[@(... | ConvertFrom-Json)]]: نفس الحماية وقت القراية.
- [[-notin]]: «البورت ده مش في لستة البورتات القديمة»، وبالعكس للي اتقفل.
- المقارنة بالبورت بس: برنامج غيّر عنوانه من 127.0.0.1 لـ 0.0.0.0 على نفس البورت مش هيبان. لو ده يهمك قارن بـ [["$($_.Port)|$($_.Address)"]].` },
        { lvl: 'كبير', t: R`دكتور النت`, what: R`سكربت [[net-doctor.ps1]] بيجاوب على «النت واقف ليه؟» خطوة خطوة، ويقف عند أول خطوة فشلت ومعاها نصيحة: (١) فيه كارت Up وعليه IP مش 169.254، (٢) فيه default route و [[Test-Connection]] للـ gateway بيرد، (٣) [[Resolve-DnsName example.com]] بيرجّع IP من الـ DNS بتاعك، ولو فشل يجرب [[-Server 1.1.1.1]] عشان يعرف المشكلة في الـ DNS ولا في النت، (٤) ملف hosts مفيهوش سطر لـ example.com، (٥) [[Test-NetConnection example.com -Port 443]]. كل خطوة بتتكتب في [[net-doctor.log]] بالوقت ونتيجتها. من كل دروس الوحدة.`, done: R`والنت شغال كل الخطوات PASS والسكربت بيخرج بـ 0. لو قفلت الواي فاي بيقف عند خطوة ١ أو ٢ ويخرج برقم الخطوة دي ([[$LASTEXITCODE]])، واللوج فيه سطر بالوقت لكل خطوة اتجرّبت. وكله قراية بس، فتشغّله ١٠ مرات ورا بعض من غير ما يغيّر حاجة على الجهاز.`, sol: R`**هتشوف إيه:** ٥ خطوات PASS لما كله تمام، ووقوف عند أول FAIL بنصيحة ورقم الخطوة كـ exit code.

~~~powershell net-doctor.ps1
# net-doctor.ps1: النت واقف ليه؟ خطوة خطوة، ويقف عند أول خطوة تفشل
param([string]$Target = 'example.com', [string]$Log = 'net-doctor.log')
function Step($n, $name, $ok, $advice) {
    $state = if ($ok) { 'PASS' } else { 'FAIL' }
    Add-Content $Log ('{0:s} step{1} {2} {3}' -f (Get-Date), $n, $state, $name) -Encoding utf8
    if ($ok) { Write-Host "[$n] PASS  $name" -ForegroundColor Green }
    else { Write-Host "[$n] FAIL  $name" -ForegroundColor Red; Write-Host "    نصيحة: $advice"; exit $n }
}
$cfg = Get-NetIPConfiguration | Where-Object { $_.NetAdapter.Status -eq 'Up' -and $_.IPv4Address.IPAddress -notlike '169.254.*' -and $_.IPv4DefaultGateway } | Select-Object -First 1
Step 1 'كارت Up وعليه IP' ([bool]$cfg) 'اتأكد إن الواي فاي أو الكابل متوصل، ولو الـ IP بيبدأ بـ 169.254 الراوتر مدّاكش عنوان: افصل ووصّل.'
$gw = $cfg.IPv4DefaultGateway.NextHop
Step 2 "الـ gateway $gw بيرد" ([bool](Test-Connection $gw -Count 2 -Quiet)) 'الراوتر مش بيرد: جرّب تعيد تشغيله، أو اتأكد إنك على الشبكة الصح.'
$dns = Resolve-DnsName $Target -Type A -DnsOnly -ErrorAction SilentlyContinue | Where-Object IPAddress
if (-not $dns) {
    # هل الـ DNS نفسه بيرد؟ اسأل عن اسم مضمون من الـ DNS بتاعك ومن 1.1.1.1
    $mineOk = [bool](Resolve-DnsName example.com -Type A -DnsOnly -ErrorAction SilentlyContinue | Where-Object IPAddress)
    $cfOk   = [bool](Resolve-DnsName example.com -Type A -DnsOnly -Server 1.1.1.1 -ErrorAction SilentlyContinue | Where-Object IPAddress)
    $advice = if ($mineOk) { "الـ DNS شغال، بس $Target نفسه ملوش عنوان: اتأكد من الاسم." }
              elseif ($cfOk) { "الـ DNS بتاعك بس اللي واقع (1.1.1.1 رد): غيّر الـ DNS أو اعمل restart للراوتر." }
              else { "ولا DNS رد حتى على example.com: المشكلة في النت نفسه." }
    Step 3 "DNS بيحوّل $Target" $false $advice
}
Step 3 "DNS بيحوّل $Target" $true ''
$hostsHit = Get-Content "$env:SystemRoot\System32\drivers\etc\hosts" | Where-Object { $_.Trim() -notlike '#*' -and (($_ -split '#')[0] -split '\s+') -contains $Target }
Step 4 "hosts مفيهوش سطر لـ $Target" (-not $hostsHit) "فيه سطر في hosts بيغيّر عنوان $Target : شيله (محتاج أدمن)."
Step 5 "$Target بيرد على 443" (Test-NetConnection $Target -Port 443 -InformationLevel Quiet -WarningAction SilentlyContinue) 'الشبكة سليمة لحد الـ DNS بس البورت مش بيرد: firewall أو proxy أو السيرفر نفسه.'
Write-Host 'كل الخطوات PASS: الشبكة سليمة، المشكلة غالبًا في البرنامج نفسه.'
exit 0
~~~

~~~text الناتج والنت شغال (7.7 و 5.1)
[1] PASS  كارت Up وعليه IP
[2] PASS  الـ gateway 192.168.1.1 بيرد
[3] PASS  DNS بيحوّل example.com
[4] PASS  hosts مفيهوش سطر لـ example.com
[5] PASS  example.com بيرد على 443
كل الخطوات PASS: الشبكة سليمة، المشكلة غالبًا في البرنامج نفسه.
~~~

و [[$LASTEXITCODE]] = 0.

~~~text .\net-doctor.ps1 -Target nosuch-zzq.invalid
[1] PASS  كارت Up وعليه IP
[2] PASS  الـ gateway 192.168.1.1 بيرد
[3] FAIL  DNS بيحوّل nosuch-zzq.invalid
    نصيحة: الـ DNS شغال، بس nosuch-zzq.invalid نفسه ملوش عنوان: اتأكد من الاسم.
~~~

و [[$LASTEXITCODE]] = 3، و [[net-doctor.log]] فيه سطر بالوقت لكل خطوة اتجرّبت (٥ + ٣ = ٨ في التشغيلتين).

**غلطة اتمسكت في التشغيل:** أول نسخة كانت لو الاسم فشل تسأل [[1.1.1.1]] عن **نفس الاسم**، ولو فشل كمان تقول «حتى 1.1.1.1 مردش: المشكلة في النت نفسه». مع اسم مش موجود ده كدب: 1.1.1.1 رد فعلًا وقال «مفيش اسم كده». التصليح: نسأل الاتنين عن اسم **مضمون** (example.com)، فنعرف الـ DNS نفسه شغال ولا لأ، ونفصل بين ٣ حالات.

**اللي من التوثيق:** خطوة ١ و ٢ بيفشلوا لو قفلت الواي فاي أو فصلت الراوتر (ماعملتهاش عشان جهاز التجربة كان شغال عليه شغل تاني). المنطق: من غير كارت عليه gateway [[$cfg]] بيبقى فاضي وخطوة ١ تقف بـ exit 1، ولو الراوتر مش بيرد [[Test-Connection -Quiet]] بيرجّع False وتقف بـ exit 2.

**كل حتة مهمة:**
- [[exit $n]] جوه [[Step]]: رقم الخطوة اللي وقعت هو كود الخروج، فسكربت تاني يعرف فين المشكلة من غير ما يقرا الكلام.
- كله قراية: [[Get-NetIPConfiguration]] و [[Test-Connection]] و [[Resolve-DnsName]] و [[Get-Content hosts]] و [[Test-NetConnection]]، فتشغّله قد ما تحب.` },
        { lvl: 'فكرة', t: R`مراقب الاتصال بتاعك`, what: R`انت اللي بتقرر: أداة بتراقب حاجة في شبكتك بتهمك (النت بيقطع إمتى؟ السيرفر بتاعك بيرد؟ حد فتح بورت جديد؟ الـ DNS بيتغير؟) بأوامر الوحدة دي، وتسجّل كل تغيير بالوقت في ملف تقدر تقراه بعدين.`, done: R`الأداة اشتغلت ساعة على الأقل وفي اللوج سطر لكل تغيير حصل بالوقت، وتقدر تجاوب منه على سؤال حقيقي (زي «النت قطع كام مرة النهارده وكل مرة قد إيه»).`, ext: R`زوّد ملخص يومي بيتحسب من اللوج، وشغّلها كمهمة مجدولة (درس Register-ScheduledTask)، وخلّيها تبعتلك إشعار لما حاجة تتغيّر.`, sol: R`**نسخة نموذجية:** بتسجّل سطر بس لما الحالة **تتغيّر**، ومعاه المدة اللي فاتت في الحالة القديمة.

~~~powershell conn-watch.ps1
# conn-watch.ps1: سجّل كل مرة حالة الاتصال تتغيّر، بالوقت
param([string]$Target = '1.1.1.1', [int]$Port = 443, [int]$Every = 5, [int]$Minutes = 60, [string]$Log = 'conn.log')
$last = $null; $since = Get-Date; $end = (Get-Date).AddMinutes($Minutes)
while ((Get-Date) -lt $end) {
    $up = Test-NetConnection $Target -Port $Port -InformationLevel Quiet -WarningAction SilentlyContinue
    if ($up -ne $last) {
        $now = Get-Date
        $was = if ($null -eq $last) { 'start' } else { '{0} for {1:N0}s' -f $(if ($last) { 'UP' } else { 'DOWN' }), ($now - $since).TotalSeconds }
        Add-Content $Log ('{0:s} {1} {2}:{3} (before: {4})' -f $now, $(if ($up) { 'UP  ' } else { 'DOWN' }), $Target, $Port, $was) -Encoding utf8
        $last = $up; $since = $now
    }
    Start-Sleep $Every
}
~~~

**اتجرّب إزاي:** [[-Target 127.0.0.1 -Port 8765 -Every 2 -Minutes 0.6]]، و [[Start-Job]] في الخلفية فتح listener على 8765 بعد ٨ ثواني وقفله بعد ١٢:

~~~text conn.log (7.7)
<time> DOWN 127.0.0.1:8765 (before: start)
<time> UP   127.0.0.1:8765 (before: DOWN for 6s)
<time> DOWN 127.0.0.1:8765 (before: UP for 14s)
~~~

**ليه التصميم ده:**
- سطر عند التغيير بس: ساعة كاملة من غير قطع = سطر واحد، فاللوج بيتقرا.
- [[before: DOWN for 6s]]: الإجابة على «قطع قد إيه» موجودة في السطر نفسه، و [[Select-String 'before: DOWN' conn.log]] يطلّع كل مرات القطع.
- [[1.1.1.1:443]] افتراضيًا: سيرفر بيرد دايمًا تقريبًا، فلو وقع غالبًا النت هو اللي وقع.

«خليه بتاعك»: راقب أكتر من هدف (الراوتر ونت برّه)، عشان تفرق «الواي فاي فصل» من «النت نفسه قطع».` },
      ],
      items: [
        {
          cmd: "Get-NetIPAddress",
          title: "عناوينك وإعدادات الشبكة",
          desc: R`عشان تعرف عنوانك على الشبكة: [[Get-NetIPConfiguration]] بيعرض لكل كارت شبكة (Wi-Fi أو Ethernet) الـ IP بتاعه، والـ gateway (الراوتر)، والـ DNS، في مكان واحد، وده المقابل لـ [[ipconfig]] في CMD و [[ip a]] في لينكس.

[[Get-NetIPAddress -AddressFamily IPv4]] العناوين بس من نوع IPv4 (من غير IPv6 الطويلة)، و [[Select-Object InterfaceAlias, IPAddress]] بيعرض اسم الكارت والعنوان بس. و [[Get-NetRoute -DestinationPrefix 0.0.0.0/0]] بيجيب الـ default route، يعني «أي حاجة رايحة للنت بتعدّي منين»، وعمود NextHop فيه IP الراوتر.

السطر الأخير بيسأل موقع خارجي «انا جايلك من أنهي IP؟» فيرجعلك الـ IP العام، و [[.Trim()]] احتياط بيشيل أي مسافة أو سطر جديد في الأول أو الآخر (ifconfig.me دلوقتي مش بيحط سطر جديد، بس مواقع تانية من النوع ده بتحط). المحلي (زي 192.168.1.15) والعام مختلفين لأن الراوتر بيخبّي كل أجهزة البيت ورا IP واحد. والأوامر دي ويندوز بس، وهتلاقي كروت افتراضية كتير زي [[vEthernet (WSL (Hyper-V firewall))]] و [[Loopback Pseudo-Interface 1]] وكروت VPN، دي مش اتصالك الحقيقي.`,
          example: R`Get-NetIPConfiguration
Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress
Get-NetRoute -DestinationPrefix 0.0.0.0/0
(Invoke-RestMethod https://ifconfig.me/ip).Trim()`,
          try: "اعرف الـ IP المحلي والعام والـ gateway.",
          practice: [
            { lvl: 'سريع', t: R`اطبع عناوين IPv4 بتاعتك من غير [[127.0.0.1]] ومن غير عناوين [[169.254.*]] (دي معناها إن الكارت مخدش عنوان من الـ DHCP): [[Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Select-Object InterfaceAlias, IPAddress, PrefixLength]].`, done: R`الجدول فيه سطر للكارت اللي انت متوصل بيه (غالبًا Wi-Fi أو Ethernet) بعنوان زي 192.168.x.x أو 10.x.x.x، ومفيهوش ولا سطر بيبدأ بـ 127 أو 169.254.`, sol: R`~~~powershell
Get-NetIPAddress -AddressFamily IPv4 |
    Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } |
    Select-Object InterfaceAlias, IPAddress, PrefixLength
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ الأسامي والعناوين اتغيّرت)
InterfaceAlias             IPAddress     PrefixLength
--------------             ---------     ------------
vEthernet (WSL)            172.20.48.1             20
Local Area Connection* 10  192.168.137.1           24
VPN                        10.8.0.2                24
Wi-Fi                      192.168.1.65            24
~~~

**اقرا الناتج:** جهاز التجربة طلع عليه ٤ كروت IPv4، وواحد بس فيهم حقيقي: [[Wi-Fi]] (الكارت الوحيد اللي عليه default gateway). الباقي كروت virtual: [[vEthernet]] بتاع WSL و Hyper-V، و [[Local Area Connection*]] بتاع الـ Mobile hotspot، وكارت الـ VPN. [[PrefixLength 24]] = قناع [[255.255.255.0]]، يعني الشبكة [[192.168.1.x]]. والفلتر شال [[127.0.0.1]] (الجهاز نفسه) وأي [[169.254.x.x]] (عنوان بيعمله ويندوز لنفسه لما الـ DHCP ميردش).

**عشان تعرف أنهي كارت الحقيقي:** [[Get-NetIPConfiguration | Where-Object IPv4DefaultGateway]]، وده اللي التمرين اللي جاي بيستخدمه.` },
            { lvl: 'تطبيق', t: R`سكربت [[myip.ps1]] بيطبع ٣ سطور بس: [[Local: ...]] و [[Gateway: ...]] و [[Public: ...]]. المحلي من السطر التاني في الدرس، والـ gateway من [[NextHop]] بتاع [[Get-NetRoute -DestinationPrefix 0.0.0.0/0]]، والعام من ifconfig.me زي آخر سطر.`, done: R`التلات سطور طالعين بالأسامي دي بالظبط، والـ Gateway نفس الرقم اللي [[Get-NetIPConfiguration]] كاتبه تحت [[IPv4DefaultGateway]]، والـ Local والـ Public مختلفين (لو انت ورا راوتر عادي).`, sol: R`~~~powershell myip.ps1
# myip.ps1
$local = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).IPv4Address.IPAddress
$gw = (Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Sort-Object RouteMetric | Select-Object -First 1).NextHop
$public = try { (Invoke-RestMethod https://ifconfig.me/ip -TimeoutSec 10).Trim() } catch { 'مفيش نت' }
"Local: $local"
"Gateway: $gw"
"Public: $public"
~~~

~~~text الناتج (5.1 على جهاز التجربة؛ العناوين اتغيّرت)
Local: 192.168.1.65
Gateway: 192.168.1.1
Public: 203.0.113.50
~~~

و [[(Get-NetIPConfiguration | Where-Object IPv4DefaultGateway).IPv4DefaultGateway.NextHop]] طلّع نفس الـ Gateway.

**ليه كل سطر:**
- المحلي من الكارت اللي عليه gateway، مش أول IP وخلاص (التمرين اللي فات ورّاك إن فيه كروت virtual كتير).
- [[0.0.0.0/0]] هو الـ default route: «أي عنوان مش معروف ابعته هنا»، و [[NextHop]] بتاعه هو الراوتر. [[Sort-Object RouteMetric]] عشان لو فيه أكتر من واحد، الأقل metric هو المفضّل.
- العام: الراوتر بيعمل NAT، فالمواقع بتشوف عنوانه هو مش عنوانك، والطريقة الوحيدة تعرفه إنك تسأل موقع برّه.

**اللي حصل في 7.7 في نفس التجربة:** [[ifconfig.me]] مردش في ١٠ ثواني فالسطر طبع [[Public: مفيش نت]] والنت شغال. فالرسالة دي بتكذب: الأدق «مقدرتش أعرف»، وتجرّب خدمة تانية زي [[https://api.ipify.org]] (مشروع «بطاقة شبكتك» بيعمل كده).` },
            { lvl: 'تحدي', t: R`اعرف النت بيخرج فعلًا من أنهي كارت لعنوان معين: [[$ip = (Resolve-DnsName example.com -Type A)[0].IPAddress]] وبعدين [[Find-NetRoute -RemoteIPAddress $ip | Select-Object -Last 1 InterfaceAlias, DestinationPrefix, NextHop]]، وقارنه بجدول [[Get-NetRoute -AddressFamily IPv4 | Where-Object DestinationPrefix -in '0.0.0.0/0', '0.0.0.0/1', '128.0.0.0/1']].`, done: R`من غير VPN الاتنين بيقولوا نفس الكارت و [[DestinationPrefix]] بيبقى [[0.0.0.0/0]]. ولو فيه VPN شغال هتلاقي غالبًا سطرين [[0.0.0.0/1]] و [[128.0.0.0/1]] على كارت الـ VPN، و [[Find-NetRoute]] بيختار واحد منهم: الـ route الأدق (prefix أطول) بيكسب على الـ default route، وعشان كده [[Test-NetConnection]] بيقولك [[InterfaceAlias]] بتاع الـ VPN مش الواي فاي.`, sol: R`~~~powershell
$ip = (Resolve-DnsName example.com -Type A)[0].IPAddress
Find-NetRoute -RemoteIPAddress $ip | Select-Object -Last 1 InterfaceAlias, DestinationPrefix, NextHop
Get-NetRoute -AddressFamily IPv4 | Where-Object DestinationPrefix -in '0.0.0.0/0', '0.0.0.0/1', '128.0.0.0/1'
~~~

~~~text الناتج (جهاز التجربة عليه VPN، 7.7 و 5.1؛ الأسامي والعناوين اتغيّرت)
InterfaceAlias DestinationPrefix NextHop
-------------- ----------------- -------
VPN            128.0.0.0/1       10.8.0.1

InterfaceAlias DestinationPrefix NextHop      RouteMetric
-------------- ----------------- -------      -----------
VPN            128.0.0.0/1       10.8.0.1               1
VPN            0.0.0.0/1         10.8.0.1               1
Wi-Fi          0.0.0.0/0         192.168.1.1            0
~~~

**ليه الـ VPN كسب مع إن الـ Wi-Fi metric بتاعه أقل؟** اختيار الـ route بيبدأ بـ **أطول prefix بيطابق**، والـ metric بيفصل بس بين المتساويين. [[0.0.0.0/1]] (النص الأول من كل العناوين) و [[128.0.0.0/1]] (النص التاني) مع بعض بيغطّوا كل العناوين زي [[0.0.0.0/0]] بالظبط، بس كل واحد prefix طوله 1 مش 0، فبيكسبوا دايمًا. ده الحيلة اللي برامج الـ VPN بتستخدمها عشان تاخد كل الترافيك من غير ما تمسح الـ default route بتاع الواي فاي. وعنوان example.com هنا [[172.66.x]] (بيبدأ بأكبر من 128)، فطابق [[128.0.0.0/1]].

من غير VPN هتلاقي سطر [[0.0.0.0/0]] بس، و [[Find-NetRoute]] بيرجّعه.` },
          ],
          deep: {
            why: R`عايز تفتح موقعك من الموبايل على نفس الواي فاي (محتاج IP جهازك)، أو تتأكد إن الجهاز واخد IP من الراوتر، أو تعرف الـ IP العام عشان تحطه في firewall سيرفر. زي [[ip a]] و [[ip route]] في لينكس.`,
            how: R`[[Get-NetIPAddress]] بيعرض كل العناوين على كل الكروت، IPv4 و IPv6، ومعاهم كروت وهمية كتير (Loopback و vEthernet بتاع WSL و Docker). [[-AddressFamily IPv4]] بيسيب IPv4 بس، و [[-InterfaceAlias "Wi-Fi"]] كارت واحد. وكل عنوان معاه [[PrefixLength]]: 24 يعني الماسك 255.255.255.0.

[[Get-NetIPConfiguration]] أسهل للقراية لأنه بيجمع العنوان والـ gateway والـ DNS لكل كارت في مكان واحد. و [[Get-NetAdapter]] بيعرض الكروت نفسها: حالتها وسرعتها والـ MAC (درس Get-NetAdapter في «تحكّم في الشبكة من PowerShell»).

وعشان تلاقي عنوانك على شبكة البيت بس: [[Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -like "192.168.*" }]].`,
            when: "تعرف عنوانك على الشبكة. تتأكد إن كارت معين شغال.",
            mistakes: "إنك تنسى إن ويندوز بييجي بـ Loopback وTunneling adapters كتير، فيه زحمة في النتايج. فلتر بـ -InterfaceAlias."
          },
          teach: R`## الأول: ٤ أسئلة عن عنوانك

المثال ٤ سطور، كل سطر بيجاوب سؤال: إيه إعدادات الشبكة عندي؟ العناوين بس؟ الراوتر فين؟ وأنا باين للنت بأنهي IP؟ الأوامر دي ويندوز بس، واتشغّلت على لابتوب ويندوز 11 متوصل واي فاي، في PowerShell 7.6.

---

## ١. [[Get-NetIPConfiguration]]: الصورة كاملة

من غير أي حاجة بيعرض كل الكروت، فهنا هعرض الواي فاي بس بـ [[-InterfaceAlias Wi-Fi]] (اسم الكارت):

~~~powershell
Get-NetIPConfiguration -InterfaceAlias Wi-Fi
~~~

~~~text الناتج
InterfaceAlias       : Wi-Fi
InterfaceIndex       : 13
InterfaceDescription : Intel(R) Wi-Fi 6 AX200 160MHz
NetProfile.Name      : HomeWiFi
IPv4Address          : 192.168.1.65
IPv6DefaultGateway   :
IPv4DefaultGateway   : 192.168.1.1
DNSServer            : fe80::1
                       fe80::1
                       8.8.8.8
                       8.8.4.4
                       192.168.1.1
~~~

(غيّرت اسم الشبكة لـ HomeWiFi.)

| الخانة | معناها |
|---|---|
| [[InterfaceAlias]] | اسم الكارت اللي بتكتبه في الأوامر |
| [[InterfaceIndex]] | رقم الكارت، نفس الكارت بس برقم |
| [[InterfaceDescription]] | الكارت الحقيقي (الهاردوير) |
| [[NetProfile.Name]] | اسم الشبكة المتوصل بيها |
| [[IPv4Address]] | **عنوانك على الشبكة المحلية** |
| [[IPv4DefaultGateway]] | **الراوتر**: الباب اللي أي حاجة رايحة للنت بتعدّي منه |
| [[DNSServer]] | السيرفرات اللي بتحوّل الأسامي لعناوين (درس Resolve-DnsName) |

[[fe80::1]] ده عنوان الراوتر على IPv6 (أي عنوان بيبدأ بـ fe80 معناه «جوه الشبكة دي بس»).

---

## ٢. [[Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress]]

### [[Get-NetIPAddress -AddressFamily IPv4]]

[[Get-NetIPAddress]] بيجيب كل العناوين على كل الكروت. و [[-AddressFamily IPv4]] يعني العناوين القصيرة بتاعة IPv4 بس (اللي بالشكل 192.168.1.65)، من غير IPv6 الطويلة.

### [[| Select-Object InterfaceAlias, IPAddress]]

الـ [[|]] (pipe) بيدّي الناتج للأمر اللي بعده، و [[Select-Object]] بيختار عمودين بس من خانات كتير.

~~~text الناتج
InterfaceAlias                     IPAddress
--------------                     ---------
Ethernet 2                         169.254.67.179
Ethernet 2                         10.4.2.1
vEthernet (WSL (Hyper-V firewall)) 172.24.160.1
Local Area Connection* 2           169.254.168.76
Bluetooth Network Connection       169.254.103.71
Local Area Connection* 1           169.254.188.78
Ethernet                           169.254.116.191
Wi-Fi                              192.168.1.65
HotspotShield Network Adapter      169.254.174.20
Loopback Pseudo-Interface 1        127.0.0.1
~~~

١٠ سطور، وواحد بس فيهم هو اتصالك الحقيقي. نقراهم:

| العنوان بيبدأ بـ | معناه |
|---|---|
| [[192.168.]] أو [[10.]] أو [[172.16]] لحد [[172.31]] | عنوان خاص (private): جوه شبكة، مش على النت مباشرة |
| [[169.254.]] | الكارت **مخدش** عنوان من حد (مفيش DHCP)، فاخترع لنفسه واحد. كروت مش متوصلة |
| [[127.0.0.1]] | جهازك نفسه (localhost) |

يعني: [[Wi-Fi 192.168.1.65]] هو العنوان اللي موبايلك يوصل بيه لجهازك. و [[vEthernet (WSL ...)]] شبكة وهمية بين ويندوز و WSL، و [[Ethernet 2]] و HotspotShield كروت VPN.

---

## ٣. [[Get-NetRoute -DestinationPrefix 0.0.0.0/0]]

### يعني إيه route؟

جدول الـ routing بيقول لويندوز «الطلب الرايح لعنوان كذا يطلع من أنهي كارت ولمين». و [[0.0.0.0/0]] معناها «أي عنوان» (الـ [[/0]] يعني ولا رقم من العنوان لازم يطابق)، فده الـ **default route**: الطريق لأي حاجة مش في الشبكة المحلية، يعني النت.

~~~text الناتج
ifIndex DestinationPrefix NextHop      RouteMetric ifMetric
------- ----------------- -------      ----------- --------
13      0.0.0.0/0         192.168.1.1            0 45
~~~

(قصّرت المسافات وشلت عمود PolicyStore عشان يتقري.)

| العمود | معناه |
|---|---|
| [[ifIndex]] | رقم الكارت: 13 = الواي فاي (نفس InterfaceIndex فوق) |
| [[NextHop]] | الطلب بيروح لمين: **192.168.1.1 الراوتر** |
| [[RouteMetric]] و [[ifMetric]] | التكلفة. لو فيه أكتر من طريق، الأقل مجموعه بيكسب |

لو عندك كابل وواي فاي متوصلين، هتلاقي سطرين، والـ metric هو اللي بيقرر مين يُستخدم.

---

## ٤. [[(Invoke-RestMethod https://ifconfig.me/ip).Trim()]]

من جوه لبرة:

1. [[Invoke-RestMethod https://ifconfig.me/ip]] بيبعت طلب لموقع بيرد عليك بالـ IP اللي الطلب جاله منه (درس Invoke-RestMethod).
2. الأقواس [[( )]] يعني «نفّذ ده الأول»، والنتيجة نص.
3. [[.Trim()]] method بتشيل أي مسافات أو سطر جديد في أول النص وآخره.

~~~text الناتج
203.0.113.x
~~~

(خبّيت آخر رقم.) جربت أعد حروف الرد: 13 حرف قبل [[.Trim()]] و 13 بعده، يعني ifconfig.me دلوقتي مش بيحط سطر جديد. فالـ [[.Trim()]] هنا **احتياط**: مواقع تانية من النوع ده بترجّع الـ IP وبعده سطر جديد، وده بيبوّظ المقارنة لو حطيته في متغير.

### ليه 192.168.1.65 غير 203.0.113.x؟

الأول عنوانك **جوه البيت**، والتاني عنوان **الراوتر على النت**. الراوتر بيعمل حاجة اسمها NAT: كل أجهزة البيت بتطلع للنت بعنوانه هو، وهو بيفتكر مين طلب إيه ويرجّع الرد للجهاز الصح.

---

## على لينكس والماك

| السؤال | ويندوز | لينكس | الماك |
|---|---|---|---|
| عناويني | [[Get-NetIPAddress]] | [[ip a]] | [[ifconfig]] |
| الراوتر | [[Get-NetRoute -DestinationPrefix 0.0.0.0/0]] | [[ip route]] | [[netstat -rn]] |
| IP العام | [[irm ifconfig.me/ip]] | [[curl ifconfig.me]] | [[curl ifconfig.me]] |

(أوامر الماك من الـ docs، مفيش ماك هنا.)

## الخلاصة

~~~text
192.168.x.x   عنوانك جوه البيت (اللي الموبايل يوصل بيه)
169.254.x.x   كارت مخدش عنوان
NextHop       الراوتر
ifconfig.me   عنوانك على النت، واحد لكل البيت
~~~`,
          lines: [
            "ملخص الشبكة: الـ IP والـ gateway والـ DNS لكل كارت (زي ip a).",
            "عناوين IPv4 بس مع اسم الكارت.",
            "الراوت الافتراضي، يعني الـ gateway (زي ip route).",
            "عنوانك العام على النت. [[.Trim()]] احتياط يشيل أي مسافة أو سطر جديد حوالين الرد."
          ],
          sol: R`[[Get-NetIPConfiguration]] هيطلع لكل كارت [[InterfaceAlias]] (زي Wi-Fi أو Ethernet)، و [[IPv4Address]] زي [[192.168.1.15]] (المحلي)، و [[IPv4DefaultGateway]] زي [[192.168.1.1]] (الراوتر)، و [[DNSServer]]. و [[(Invoke-RestMethod https://ifconfig.me/ip).Trim()]] بيطبع IP عام مختلف تمامًا.

الاتنين مختلفين لأن الراوتر بيعمل NAT: كل أجهزة البيت ليها IP محلي، وكلهم بيطلعوا للنت بنفس الـ IP العام. هتلاقي كمان كروت زي [[vEthernet (WSL)]] بـ IP زي 172.x، دي شبكات افتراضية مش هي اللي انت عايزها. ولو الـ IPv4 بيبدأ بـ [[169.254]] يبقى الجهاز مخدش IP من الراوتر أصلًا.`
        },
        {
          cmd: "Resolve-DnsName",
          title: "DNS",
          desc: R`DNS هو اللي بيحوّل اسم زي example.com لـ IP. [[Resolve-DnsName]] بيسأل الـ DNS ويوريك الرد، زي [[dig]] في لينكس و [[nslookup]] في CMD. من غير إضافات بيجيب سجلات [[A]] (عناوين IPv4) و [[AAAA]] (IPv6).

[[-Server 1.1.1.1]] بيسأل سيرفر DNS معين (1.1.1.1 بتاع Cloudflare و 8.8.8.8 بتاع Google) بدل اللي جهازك بيستخدمه، فتعرف المشكلة عندك ولا في الدومين نفسه. و [[-Type MX]] بيجيب نوع سجل تاني: MX سيرفرات الإيميل، و TXT للتحقق (SPF وغيره)، و CNAME للاسم البديل.

[[Clear-DnsClientCache]] بيمسح الردود اللي ويندوز حافظها، زي [[ipconfig /flushdns]]، ودي أول حاجة لو غيّرت الـ DNS بتاع دومين ولسه بيفتح القديم. ومش محتاج أدمن (جربته من PowerShell عادي في 7.6 و 5.1 واشتغل)، والأوامر دي ويندوز بس.`,
          example: R`Resolve-DnsName example.com
Resolve-DnsName example.com -Server 1.1.1.1
Resolve-DnsName example.com -Type MX
Clear-DnsClientCache`,
          try: "قارن رد 1.1.1.1 و 8.8.8.8 لدومين عندك.",
          practice: [
            { lvl: 'سريع', t: R`طلّع العناوين بس من غير جدول: [[(Resolve-DnsName example.com -Type A).IPAddress]]، وبعدين نفس السطر بـ [[-Type AAAA]].`, done: R`كل عنوان في سطر لوحده من غير عناوين أعمدة: أرقام بنقط في A، وعناوين فيها [[:]] في AAAA.`, sol: R`~~~powershell
(Resolve-DnsName example.com -Type A).IPAddress
(Resolve-DnsName example.com -Type AAAA).IPAddress
~~~

~~~text الناتج (7.7 و 5.1؛ العناوين بتتغيّر)
172.66.147.243
104.20.23.154
2606:4700:10::6814:179a
2606:4700:10::ac42:93f3
~~~

**ليه:** [[Resolve-DnsName]] بيرجّع object لكل سجل، و [[.IPAddress]] على اللستة بيطلّع القيمة من كل واحد (member enumeration)، فمن غير جدول. [[A]] = IPv4 و [[AAAA]] = IPv6. وexample.com ليه عنوانين من كل نوع (موزّع على أكتر من سيرفر)، والترتيب ممكن يتبدّل بين سؤال والتاني.` },
            { lvl: 'تطبيق', t: R`اعرف دومين بيستقبل إيميله فين وبيحمي اسمه إزاي: [[Resolve-DnsName example.com -Type MX]] و [[(Resolve-DnsName example.com -Type TXT).Strings]]، ودوّر في الـ TXT على السطر اللي بيبدأ بـ [[v=spf1]].`, done: R`في example.com هتلاقي MX واحد [[NameExchange]] بتاعه نقطة لوحدها و [[Preference]] صفر (معناها «الدومين ده مبيستقبلش إيميل» عن قصد)، وسطر TXT فيه [[v=spf1 -all]] (محدش مسموحله يبعت إيميل باسمه).`, sol: R`~~~powershell
Resolve-DnsName example.com -Type MX | Select-Object Name, Type, NameExchange, Preference
(Resolve-DnsName example.com -Type TXT).Strings
~~~

~~~text الناتج (7.7 و 5.1)
Name        Type NameExchange Preference
----        ---- ------------ ----------
example.com   MX .                     0

v=spf1 -all
_k2n1y4vw3qtb4skdx9e7dxt97qrmmq9
~~~

**ليه:** [[MX]] بيقول الإيميل بتاع الدومين يروح على أنهي سيرفر، و [[Preference]] الأولوية (الأقل الأول). MX قيمته [[.]] (نقطة لوحدها) اسمه «null MX» (RFC 7505): الدومين بيقول صراحةً إنه مبيستقبلش إيميل. و [[v=spf1 -all]] سجل SPF: [[-all]] = مفيش ولا سيرفر مسموحله يبعت إيميل باسم الدومين ده، فأي إيميل جاي «من» example.com مزوّر. السطر التاني توكن تأكيد ملكية لخدمة ما، وده شكل شائع في TXT.` },
            { lvl: 'تحدي', t: R`فانكشن [[Test-Dns]] بتاخد اسم وبترجع [[$true]] لو ليه عنوان A فعلًا. جرّبها على [[example.com]] و [[nosuch-zzq.example.com]] و [[nosuch-zzq.invalid]]. خلي بالك إن مش كل اسم مش موجود بيطلّع error.`, done: R`example.com بترجع True والاتنين التانيين False من غير ولا سطر أحمر. ولاحظت إن [[nosuch-zzq.invalid]] بيرمي [[DNS name does not exist]]، أما [[nosuch-zzq.example.com]] فمبيرميش error خالص وبيرجّع سجل [[SOA]] من غير [[IPAddress]] (اتجرّب في 7.6 و 5.1). فالفحص الصح إن [[.IPAddress]] مش فاضي، مش إن الأمر معملش error.`, sol: R`~~~powershell
function Test-Dns([string]$Name) {
    $r = Resolve-DnsName $Name -Type A -ErrorAction SilentlyContinue
    [bool]($r | Where-Object IPAddress)
}
foreach ($n in 'example.com', 'nosuch-zzq.example.com', 'nosuch-zzq.invalid') { "$n -> $(Test-Dns $n)" }
~~~

~~~text الناتج (7.7 و 5.1)
example.com -> True
nosuch-zzq.example.com -> False
nosuch-zzq.invalid -> False
~~~

**الحالتين الفاشلتين مختلفين (اتجرّب):**
- [[Resolve-DnsName nosuch-zzq.invalid]] بيرمي error: [[nosuch-zzq.invalid : DNS name does not exist.]] (الـ TLD [[.invalid]] محجوز إنه ميبقاش موجود).
- [[Resolve-DnsName nosuch-zzq.example.com -Type A]] **مبيرميش** error: بيرجّع سجل واحد نوعه [[SOA]] و [[IPAddress]] فاضي. ده الـ DNS بيقول «الدومين الأب موجود، والاسم ده ملوش سجل A».

فلو الفانكشن كانت بتسأل «حصل error؟» كانت هتقول True للتاني. السؤال الصح «فيه سجل عنده [[IPAddress]]؟»، و [[-ErrorAction SilentlyContinue]] بيخفي الأحمر بتاع الحالة الأولى.` },
          ],
          deep: {
            why: R`غيّرت الـ DNS بتاع دومين ولسه بيفتح السيرفر القديم، أو الإيميل مش واصل، أو عايز تتأكد إن الدومين بيشاور على السيرفر الصح قبل ما تعمل شهادة SSL. Resolve-DnsName بيوريك الرد بالظبط ومن أنهي DNS، زي [[dig]] في لينكس.`,
            how: R`[[Resolve-DnsName example.com]] بيسأل الـ DNS اللي جهازك متظبط عليه وبيرجّع الـ A و AAAA records. [[-Type]] بيحدد النوع: [[MX]] لسيرفرات الإيميل، و [[TXT]] للنصوص (SPF وتأكيد ملكية الدومين)، و [[CNAME]] لو الاسم بيشاور على اسم تاني، و [[NS]] للسيرفرات المسؤولة عن الدومين.

[[-Server 8.8.8.8]] بيسأل سيرفر معين مباشرة، فتقارن رده برد الـ DNS بتاعك. ولو الاسم مش موجود بيطلع error «DNS name does not exist».

[[-DnsOnly]] بيسأل الـ DNS بس من غير ما يبص في ملف hosts أو الأسامي المحلية، مفيد لو بتشك إن hosts هو اللي مغيّر الرد. والأمر ده على ويندوز بس؛ في لينكس والماك [[dig]] بيعمل نفس الشغل.`,
            when: "نفس استخدامات dig في bash. DNS لسه مش منتشر. تتأكد من MX records.",
            mistakes: "nslookup كمان موجود في PowerShell وأسهل بس أقل تفصيل."
          },
          teach: R`## الأول: DNS بيعمل إيه

الأجهزة بتكلّم بعض بأرقام (IP)، والناس بتكتب أسامي (example.com). الـ DNS هو اللي بيحوّل الاسم لرقم. [[Resolve-DnsName]] بيسأل الـ DNS سؤال ويوريك الرد كامل. الأوامر دي ويندوز بس، واتشغّلت في PowerShell 7.6.

---

## ١. [[Resolve-DnsName example.com]]

~~~text الناتج
Name          Type   TTL   Section    IPAddress
----          ----   ---   -------    ---------
example.com   AAAA   300   Answer     2606:4700:10::6814:179a
example.com   AAAA   300   Answer     2606:4700:10::ac42:93f3
example.com   A      300   Answer     104.20.23.154
example.com   A      300   Answer     172.66.147.243
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[Name]] | الاسم اللي سألت عليه |
| [[Type]] | نوع السجل (record): [[A]] عنوان IPv4، و [[AAAA]] عنوان IPv6 |
| [[TTL]] | Time To Live: الرد ده يتحفظ قد إيه بالثواني قبل ما يتسأل تاني. 300 = ٥ دقايق |
| [[Section]] | [[Answer]] يعني ده رد مباشر على سؤالك |
| [[IPAddress]] | العنوان نفسه اللي المتصفح هيكلّمه |

ليه عنوانين IPv4؟ الموقع على أكتر من سيرفر، والمتصفح بياخد أي واحد. وده شائع مع الـ CDN (شبكة سيرفرات بتوزّع الموقع على أماكن كتير).

---

## ٢. [[-Server 1.1.1.1]]: اسأل حد تاني

من غير [[-Server]] السؤال بيروح للـ DNS اللي جهازك متظبط عليه (غالبًا الراوتر). و [[-Server 1.1.1.1]] بيبعته لسيرفر Cloudflare مباشرة:

~~~text الناتج
Name          Type   TTL   Section    IPAddress
----          ----   ---   -------    ---------
example.com   AAAA   120   Answer     2606:4700:10::6814:179a
example.com   AAAA   120   Answer     2606:4700:10::ac42:93f3
example.com   A      244   Answer     172.66.147.243
example.com   A      244   Answer     104.20.23.154
~~~

نفس العناوين، بس الـ **TTL مختلف** (244 بدل 300). ليه؟ لأن 1.1.1.1 كان حافظ الرد من شوية، فبيقولك «فاضل له 244 ثانية عندي». نفس العناوين = الدومين متظبط صح، والمشكلة (لو فيه) مش في الـ DNS.

---

## ٣. [[-Type MX]]: سيرفرات الإيميل

[[-Type]] بيختار نوع السجل. و **MX** = Mail Exchange: مين بيستلم الإيميل للدومين ده. example.com مفيهوش إيميل، فجربت gmail.com:

~~~powershell
Resolve-DnsName gmail.com -Type MX
~~~

~~~text الناتج
Name        Type   TTL    Section    NameExchange                       Preference
----        ----   ---    -------    ------------                       ----------
gmail.com   MX     3095   Answer     alt4.gmail-smtp-in.l.google.com    40
gmail.com   MX     3095   Answer     alt1.gmail-smtp-in.l.google.com    10
gmail.com   MX     3095   Answer     gmail-smtp-in.l.google.com         5
gmail.com   MX     3095   Answer     alt2.gmail-smtp-in.l.google.com    20
gmail.com   MX     3095   Answer     alt3.gmail-smtp-in.l.google.com    30
~~~

الأعمدة اتغيرت حسب النوع: [[NameExchange]] اسم سيرفر الإيميل، و [[Preference]] الأولوية: **الأصغر الأول**، فالإيميل بيروح لـ [[gmail-smtp-in]] (5) ولو مردش يروح لـ alt1 (10) وهكذا.

وعلى example.com نفسه رجع سطر واحد [[NameExchange]] فيه [[.]] بس و Preference 0، ودي طريقة الدومين يقول «أنا مش بستقبل إيميل خالص».

ولو الاسم مش موجود أصلًا:

~~~text الناتج
nosuch-domain-xyz-91827.com : DNS name does not exist.
~~~

---

## ٤. [[Clear-DnsClientCache]]

ويندوز بيحفظ كل رد لحد ما الـ TTL بتاعه يخلص، عشان ميسألش كل مرة. [[Clear-DnsClientCache]] بيمسح المحفوظ ده، فالسؤال الجاي يروح للـ DNS من جديد. جربته في 7.6 و 5.1 من غير أدمن: مطبعش حاجة، وده معناه إنه نجح.

---

## أنواع السجلات اللي هتقابلها

| [[-Type]] | بيجيب أنهي نوع سجل |
|---|---|
| [[A]] / [[AAAA]] | عنوان IPv4 / IPv6 (الافتراضي الاتنين) |
| [[MX]] | سيرفرات الإيميل اللي بتستقبل للدومين |
| [[TXT]] | نصوص للتحقق (SPF، تأكيد ملكية الدومين) |
| [[CNAME]] | الاسم ده اسم تاني لاسم تاني |

## على لينكس والماك

| | ويندوز | لينكس والماك |
|---|---|---|
| اسأل | [[Resolve-DnsName example.com]] | [[dig example.com]] |
| سيرفر معين | [[-Server 1.1.1.1]] | [[dig @1.1.1.1 example.com]] |
| نوع | [[-Type MX]] | [[dig example.com MX]] |

## ٥. اللي الجهاز فاكره: [[Get-DnsClientCache]]

ويندوز بيحتفظ بإجابات DNS شوية عشان ميسألش تاني. [[Get-DnsClientCache]] بيعرض الكاش ده:

~~~powershell
$c = Get-DnsClientCache
($c | Measure-Object).Count -gt 0
~~~

~~~text اتشغّل فعلًا · PowerShell 7.7 و Windows PowerShell 5.1
False
~~~

على الجهاز ده الكاش رجع **فاضي** حتى بعد [[Resolve-DnsName]]، فالأعمدة دي من التوثيق: [[Entry]] (الاسم اللي اتسأل عنه)، و [[Type]] (A أو AAAA أو CNAME)، و [[TimeToLive]] (ثواني فاضلة قبل ما يتنسي)، و [[Data]] (الإجابة). [[Get-DnsClientCache -Entry site.example]] بيجيب اسم واحد. ولو موقع غيّر الـ IP بتاعه والجهاز لسه بيروح للقديم، [[Clear-DnsClientCache]] بيفضّي الكاش (مااتشغّلش هنا عشان بيغيّر حالة الجهاز).

## الخلاصة

~~~text
A / AAAA   الاسم بيشاور على أنهي IP
TTL        الرد يتحفظ قد إيه (بالثواني)
-Server    اسأل DNS تاني عشان تقارن
MX         مين بيستلم الإيميل، والـ Preference الأصغر الأول
~~~`,
          lines: [
            R`[[Resolve-DnsName]] بيسأل الـ DNS: الاسم ده عنوانه إيه؟ وبيرجّع سجل لكل عنوان: [[A]] لـ IPv4 و [[AAAA]] لـ IPv6، ومعاه TTL (الرد ده يتحفظ قد إيه). ممكن يرجع أكتر من IP لنفس الدومين، وده طبيعي مع المواقع الكبيرة.`,
            R`[[-Server 1.1.1.1]] بيسأل Cloudflare مباشرة بدل الـ DNS اللي جهازك متظبط عليه (غالبًا الراوتر). لو الإجابتين مختلفين، يبقى الـ DNS بتاعك عنده نسخة قديمة، أو تغيير DNS عملته لسه موصلش لكل السيرفرات.`,
            R`[[-Type MX]] بيجيب سجلات الإيميل: [[NameExchange]] اسم السيرفر اللي بيستقبل إيميلات الدومين، و [[Preference]] الأولوية (الأصغر بيتجرّب الأول). example.com بيرجّع [[.]] يعني الدومين ده مش بيستقبل إيميل أصلًا؛ جرّب [[gmail.com]] تشوف سيرفرات حقيقية.`,
            R`[[Clear-DnsClientCache]] بيمسح الردود اللي ويندوز حافظها، فالسؤال الجاي يروح للسيرفر من جديد. مفيد بعد ما تغيّر DNS دومين أو ملف hosts وجهازك لسه بيستخدم الرد القديم.`,
          ],
          sol: R`[[Resolve-DnsName yourdomain.com -Server 1.1.1.1]] و [[-Server 8.8.8.8]] المفروض الاتنين يطلعوا جدول [[Name  Type  TTL  Section  IPAddress]] بنفس الـ IPAddress. الـ TTL ممكن يختلف لأن كل واحد عنده الكاش بتاعه وفاضله وقت مختلف.

لو الـ IP مختلف: إما غيرت الـ DNS قريب والتغيير لسه بينتشر (استنى الـ TTL القديم)، أو الدومين ورا CDN بيدي IPs مختلفة حسب المكان. ولو طلعلك [[DNS name does not exist]] يبقى الـ record مش موجود فعلًا. ولو timeout مع السيرفرين العامين بس، شبكتك غالبًا بتقفل DNS الخارجي. والأمر ده ويندوز بس، المقابل على لينكس والماك [[dig @1.1.1.1 yourdomain.com]].`
        },
        {
          cmd: "hosts",
          title: "ملف hosts في ويندوز",
          desc: R`ملف [[hosts]] بيخلّي جهازك يربط اسم دومين بـ IP بنفسه قبل ما يسأل أي DNS، زي [[/etc/hosts]] في لينكس بالظبط. مكانه على ويندوز [[C:\Windows\System32\drivers\etc\hosts]] (من غير امتداد). كل سطر فيه IP وبعده مسافة والاسم، والسطور اللي بتبدأ بـ [[#]] تعليقات.

[[Get-Content]] بيعرضه عادي من غير صلاحيات. لكن التعديل محتاج أدمن، عشان كده السطر التاني [[Start-Process notepad ... -Verb RunAs]]: بيفتح Notepad كأدمن (هيطلع سؤال UAC) والملف جواه، فتقدر تحفظ.

استخدامات: [[127.0.0.1 myapp.local]] دومين محلي للتطوير، أو تجرّب موقعك على سيرفر جديد قبل ما تنقل الـ DNS. وخلي بالك: Notepad ممكن يحفظه [[hosts.txt]] لو مختارتش All Files، وساعتها مش هيشتغل. وبعد التعديل لو المتصفح لسه فاكر القديم: [[Clear-DnsClientCache]].`,
          example: R`Get-Content C:\Windows\System32\drivers\etc\hosts
Start-Process notepad C:\Windows\System32\drivers\etc\hosts -Verb RunAs`,
          try: "ضيف [[127.0.0.1 myapp.local]] وافتح http://myapp.local:3000 وانت مشغّل سيرفر محلي.",
          practice: [
            { lvl: 'سريع', t: R`اعرض السطور الشغالة بس في ملف hosts، من غير التعليقات والسطور الفاضية: [[Get-Content C:\Windows\System32\drivers\etc\hosts | Where-Object { $_.Trim() -and $_.Trim() -notlike '#*' }]].`, done: R`الأمر اشتغل من نافذة عادية من غير أدمن. ولو الملف لسه زي ما ويندوز عمله مش هيطلع ولا سطر (كله تعليقات)، ولو برنامج زي Docker Desktop زوّد حاجة هتشوف سطوره هو بس.`, sol: R`~~~powershell
Get-Content C:\Windows\System32\drivers\etc\hosts | Where-Object { $_.Trim() -and $_.Trim() -notlike '#*' }
(Get-Item C:\Windows\System32\drivers\etc\hosts -Force).Attributes
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ السطور نفسها مش معروضة لأنها برامج الجهاز)
15 سطر شغال (سطور زوّدتها برامج متسطبة على جهاز التجربة)
ReadOnly, Hidden, System, Archive
~~~

**ليه:** القراية مش محتاجة أدمن، الكتابة بس. و [[$_.Trim()]] الأول بيشيل السطور الفاضية (نص فاضي = False)، والتاني بيشيل التعليقات حتى لو قبلها مسافات. ملف hosts جديد من ويندوز كله تعليقات فمش هيطلع ولا سطر. لاحظ الـ attributes: على جهاز التجربة الملف ReadOnly و Hidden و System (برنامج حماية أو تنظيف بيعمل كده عشان محدش يعدّله)، والتمرين اللي جاي هيتخبط في ده.` },
            { lvl: 'تطبيق', t: R`انسخ hosts لفولدر تجارب: [[Copy-Item C:\Windows\System32\drivers\etc\hosts .\hosts.test]]، وزوّد عليه [[127.0.0.1 myapp.local]] و [[10.0.0.5 db.local api.local]] بـ [[Add-Content]]، وحوّل السطور الشغالة لجدول IP و Name: شيل التعليق اللي في آخر السطر بـ [[($_ -split '#')[0].Trim()]]، وقسّم الباقي بـ [[-split '\s+']]، واعمل [[[pscustomobject]]] لكل اسم.`, done: R`الجدول فيه عمود IP وعمود Name، والسطر اللي فيه اسمين بيطلع صفين بنفس الـ IP. ولو [[Add-Content]] قالك Access denied أو النسخة مش باينة في [[ls]]، الأصل كان عليه attributes زي ReadOnly أو Hidden والنسخة خدتها: [[(Get-Item .\hosts.test -Force).Attributes = 'Normal']] وجرّب تاني.`, sol: R`~~~powershell
Copy-Item C:\Windows\System32\drivers\etc\hosts .\hosts.test
(Get-Item .\hosts.test -Force).Attributes
Add-Content .\hosts.test '127.0.0.1 myapp.local'
~~~

~~~text الناتج (7.7)
ReadOnly, Hidden, System, Archive
Add-Content: Access to the path 'C:\Users\student\lab\hosts.test' is denied.
~~~

النسخة خدت الـ attributes من الأصل، فالكتابة اترفضت (وكمان مش باينة في [[ls]] العادي لأنها Hidden). التصليح:

~~~powershell
(Get-Item .\hosts.test -Force).Attributes = 'Normal'
Add-Content .\hosts.test '127.0.0.1 myapp.local'
Add-Content .\hosts.test '10.0.0.5 db.local api.local   # dev db'
Get-Content .\hosts.test | Where-Object { $_.Trim() -and $_.Trim() -notlike '#*' } | ForEach-Object {
    $parts = ($_ -split '#')[0].Trim() -split '\s+'
    foreach ($name in $parts[1..($parts.Count - 1)]) { [pscustomobject]@{ IP = $parts[0]; Name = $name } }
}
~~~

~~~text الناتج (السطرين اللي زوّدتهم، 7.7 و 5.1)
IP        Name
--        ----
127.0.0.1 myapp.local
10.0.0.5  db.local
10.0.0.5  api.local
~~~

**ليه:** [[($_ -split '#')[0]]] بياخد اللي قبل [[#]] بس (يشيل التعليق في آخر السطر)، و [[-split '\s+']] بيقسّم على أي عدد مسافات أو tabs. أول جزء IP، والباقي أسامي ([[$parts[1..($parts.Count - 1)]]])، فالسطر اللي فيه اسمين بيطلع صفين.

**فخ تاني اتمسك في التجربة:** [[Get-Content .\hosts.test | Where-Object {...} | Set-Content .\hosts.test]] (تقرا وتكتب نفس الملف في نفس الـ pipeline) وقع بـ [[The process cannot access the file ... because it is being used by another process.]]: [[Get-Content]] لسه فاتح الملف للقراية. الحل: قوسين حوالين القراية [[(Get-Content .\hosts.test) | ... | Set-Content .\hosts.test]] عشان تخلص قراية الأول.` },
            { lvl: 'تحدي', t: R`سكربت [[add-host.ps1]] بياخد [[-Name]] و [[-IP]] و [[-Path]]: بيزوّد السطر بس لو الاسم مش موجود، وقبل أي تعديل بياخد نسخة [[.bak]] جنب الملف. جرّبه على [[hosts.test]] الأول، وبعد ما تتأكد شغّله على الملف الحقيقي من Terminal أدمن.`, done: R`لو شغّلته مرتين ورا بعض [[(Select-String -Path .\hosts.test -Pattern 'myapp.local' -SimpleMatch).Count]] بيفضل 1، وملف [[hosts.test.bak]] موجود. وعلى الملف الحقيقي، [[Resolve-DnsName myapp.local]] بيرجّع 127.0.0.1 (ده من الـ docs: [[Resolve-DnsName]] بيقرا hosts إلا لو كتبت [[-NoHostsFile]]).`, sol: R`~~~powershell add-host.ps1
# add-host.ps1: زوّد سطر في hosts لو الاسم مش موجود، بعد نسخة احتياطية
param([Parameter(Mandatory)][string]$Name, [Parameter(Mandatory)][string]$IP, [string]$Path = "$env:SystemRoot\System32\drivers\etc\hosts")
$exists = Get-Content $Path | Where-Object { $_.Trim() -notlike '#*' } | Where-Object { (($_ -split '#')[0].Trim() -split '\s+') -contains $Name }
if ($exists) { "موجود بالفعل: $Name"; return }
Copy-Item $Path "$Path.bak" -Force
try { Add-Content $Path "$IP $Name" -ErrorAction Stop }
catch { Write-Host "مقدرتش أكتب في $__{Path}: $($_.Exception.Message)" -ForegroundColor Red; exit 1 }
"اتضاف: $IP $Name (النسخة في $Path.bak)"
~~~

~~~text الناتج على hosts.test (7.7 و 5.1)
> .\add-host.ps1 -Name myapp2.local -IP 127.0.0.1 -Path .\hosts.test
اتضاف: 127.0.0.1 myapp2.local (النسخة في .\hosts.test.bak)
> (نفس الأمر تاني)
موجود بالفعل: myapp2.local
> .\add-host.ps1 -Name api.local -IP 127.0.0.1 -Path .\hosts.test
موجود بالفعل: api.local
~~~

و [[(Select-String -Path .\hosts.test -Pattern 'myapp2.local' -SimpleMatch).Count]] = 1، و [[hosts.test.bak]] موجود.

**ليه:**
- الفحص بيقسّم كل سطر لأجزاء ويسأل [[-contains $Name]]، فـ [[api.local]] اتلقى حتى وهو الاسم التاني في السطر، و [[myapp.local]] مش هيطابق [[myapp.local.old]] بالغلط (عكس [[-match]]).
- [[-SimpleMatch]] في العدّ لأن [[.]] في regex = أي حرف.

**غلطة حصلت في أول نسخة:** من غير [[-ErrorAction Stop]] والـ try، الملف كان ReadOnly فـ [[Add-Content]] طلّع أحمر **وبعده** السكربت طبع «اتضاف» (الـ error مش بيوقف السكربت لوحده). الرسالة الكدابة أخطر من الـ error.

**على الملف الحقيقي (من التوثيق، محتاج Terminal أدمن ومشغّلناهوش):** [[.\add-host.ps1 -Name myapp.local -IP 127.0.0.1]]، وبعدها [[Resolve-DnsName myapp.local]] بيرجّع 127.0.0.1 لأن [[Resolve-DnsName]] بيقرا hosts إلا لو كتبت [[-NoHostsFile]] أو [[-DnsOnly]]. ولو الملف ReadOnly زي جهاز التجربة، الأدمن نفسه هيتقابل بنفس الـ Access denied لحد ما تشيل الـ attribute.` },
          ],
          deep: {
            why: "تغيير DNS لدومين على جهازك بس، من غير ما تغيّر الـ DNS الحقيقي.",
            how: R`ملف الـ hosts في ويندوز: [[C:\Windows\System32\drivers\etc\hosts]]. نفس الفكرة زي [[/etc/hosts]] في لينكس.

بس تعديله محتاج صلاحيات Admin. في VS Code: افتحه بـ «Open with Code as Administrator». أو PowerShell كمدير ثم:

[[Add-Content C:\Windows\System32\drivers\etc\hosts "203.0.113.10 example.com"]]

ويندوز بيقرا التعديل فورًا، بس لو المتصفح لسه فاكر القديم اعمل [[ipconfig /flushdns]] وافتح المتصفح تاني.`,
            when: "تجرّب موقع على سيرفر جديد قبل نقل الـ DNS. تعمل دومين محلي للتطوير.",
            mistakes: "تحاول تعدّله بدون صلاحيات فيطلع Access Denied. وكتابة غلط في الملف تسبب مشاكل في الشبكة."
          },
          teach: R`## الأول: الملف ده بيتسأل قبل الـ DNS

لما تكتب اسم في المتصفح، ويندوز بيبص الأول في ملف نصي صغير اسمه [[hosts]]، ولو لقى الاسم فيه بياخد العنوان اللي جنبه ومش بيسأل أي DNS. المثال سطرين: اعرض الملف، وافتحه للتعديل.

---

## ١. [[Get-Content C:\Windows\System32\drivers\etc\hosts]]

[[Get-Content]] بيقرا ملف ويطبعه سطر سطر (درس Get-Content). والمسار طويل لأنه فولدر جوه ويندوز نفسه، والملف اسمه [[hosts]] **من غير امتداد** (جربت [[Get-Item]] وطلع [[Extension]] فاضي).

أول جزء من الملف على ويندوز 11 (وده الافتراضي في أي جهاز):

~~~text الناتج
# Copyright (c) 1993-2009 Microsoft Corp.
#
# This is a sample HOSTS file used by Microsoft TCP/IP for Windows.
...
# For example:
#
#      102.54.94.97     rhino.acme.com          # source server
#       38.25.63.10     x.acme.com              # x client host

# localhost name resolution is handled within DNS itself.
#	127.0.0.1       localhost
~~~

كل سطر بيبدأ بـ [[#]] تعليق، يعني ويندوز بيتجاهله. حتى [[127.0.0.1 localhost]] متعلّق عليه، لأن ويندوز بيعرف localhost لوحده.

وعلى الجهاز ده، آخر الملف فيه سطور حقيقية:

~~~text الناتج
# Added by Docker Desktop
192.168.1.4 host.docker.internal
192.168.1.4 gateway.docker.internal
127.0.0.1 kubernetes.docker.internal
~~~

ده الشكل: **IP، وبعده مسافة، وبعده الاسم**. Docker Desktop زوّد السطور دي عشان اسم [[host.docker.internal]] يشاور على جهازك من جوه الـ containers.

---

## ٢. [[Start-Process notepad ... -Verb RunAs]]

### ليه مش تعدّله وخلاص؟

لأن الملف محمي. بصيت على صلاحياته بـ [[Get-Acl]]:

~~~text الناتج
IdentityReference        FileSystemRights
-----------------        ----------------
NT AUTHORITY\SYSTEM      FullControl
BUILTIN\Administrators   FullControl
BUILTIN\Users            ReadAndExecute, Synchronize
~~~

[[Users]] (اليوزرز العاديين) ليهم **قراية بس**، والكتابة لـ [[Administrators]] و [[SYSTEM]]. وجربت أفتحه للكتابة من نافذة عادية فطلع:

~~~text الناتج
Access to the path 'C:\Windows\System32\drivers\etc\hosts' is denied.
~~~

### الأمر

| الحتة | معناها |
|---|---|
| [[Start-Process]] | شغّل برنامج (درس Start-Process) |
| [[notepad]] | البرنامج |
| [[C:\Windows\...\hosts]] | الملف اللي يفتحه |
| [[-Verb RunAs]] | شغّله **كأدمن**، فويندوز هيطلّع سؤال UAC «تسمح للبرنامج ده يعمل تغييرات؟» |

Notepad اللي اتفتح كأدمن يقدر يحفظ. (مفتحتوش وعدّلت على الجهاز ده.)

### بتكتب إيه

~~~text سطر جديد في آخر الملف
127.0.0.1 myapp.local
~~~

ده معناه «myapp.local هو جهازي». وبعد الحفظ ويندوز بيقرا الملف على طول. ولو المتصفح لسه فاكر الرد القديم: [[Clear-DnsClientCache]].

---

## على لينكس والماك

| | ويندوز | لينكس والماك |
|---|---|---|
| المكان | [[C:\Windows\System32\drivers\etc\hosts]] | [[/etc/hosts]] |
| العرض | [[Get-Content ...]] | [[cat /etc/hosts]] |
| التعديل | Notepad بـ [[-Verb RunAs]] | [[sudo nano /etc/hosts]] |

## الخلاصة

~~~text
hosts     بيتقري قبل الـ DNS
السطر     IP  مسافة  الاسم
#         تعليق
القراية   أي حد      الكتابة   أدمن بس
~~~`,
          lines: [
            R`[[Get-Content]] بيطبع ملف [[hosts]]: ملف نصي ويندوز بيبص فيه **قبل** ما يسأل الـ DNS. كل سطر فيه IP وبعده اسم، والسطور اللي بتبدأ بـ [[#]] تعليقات. القراية مش محتاجة أدمن، والملف ملوش امتداد.`,
            R`[[Start-Process notepad]] بيفتح الملف في Notepad، و [[-Verb RunAs]] بيفتحه كمدير (هيطلع UAC)، لأن الكتابة في System32 محتاجة أدمن. من غيرها هتعدّل عادي، بس لما تيجي تحفظ هيرفض. واحذر Notepad يحفظه [[hosts.txt]]، ساعتها ويندوز مش هيقراه.`,
          ],
          sol: R`افتح notepad كأدمن بالأمر التاني، ضيف في الآخر سطر [[127.0.0.1 myapp.local]] واحفظ. بعدها [[ping myapp.local]] المفروض يرد من 127.0.0.1، و http://myapp.local:3000 يفتح نفس اللي بيفتحه localhost:3000.

لو notepad رفض الحفظ، يبقى مفتحتوش كأدمن. ولو حفظته واتسمّى [[hosts.txt]] يبقى notepad زوّد الامتداد، اختار All Files. ولو ping شغال والمتصفح لأ، امسح الكاش بـ [[Clear-DnsClientCache]] أو جرب نافذة Incognito. ولو Vite رد بـ [[Blocked request. This host ("myapp.local") is not allowed.]]، ده حماية في Vite، ضيف الاسم في [[server.allowedHosts]] في vite.config.`
        },
        {
          cmd: "Test-NetConnection -TraceRoute",
          title: "الطريق لحد السيرفر",
          desc: R`[[-TraceRoute]] بيوريك الطريق اللي الباكت بيمشيه من جهازك لحد السيرفر: كل راوتر في السكة (اسمه hop) في سطر. ده نفس [[tracert]] في CMD و [[traceroute]] في لينكس. لو الموقع بطيء أو مش بيفتح، بتعرف الطريق بيقف عند أنهي نقطة: عندك، عند مزوّد النت، ولا قريب من السيرفر.

السطر التاني للسكربتات: [[-Port 443]] يجرّب البورت، و [[-InformationLevel Quiet]] بيخلّي الناتج [[True]] أو [[False]] بس بدل تقرير كامل. فتقدر تحطه جوه [[if]] على طول.

الناتج بيبقى [[TraceRoute : {192.168.1.1, 10.45.18.141, ...}]]: لستة IPs، أولها الراوتر بتاعك. والـ hop اللي مردش بيظهر هنا [[0.0.0.0]] (وفي [[tracert]] نجوم [[*]]). ومش معناه مشكلة: جربت trace لـ 1.1.1.1 والـ hop العاشر طلع 0.0.0.0 واللي بعده وصل عادي، لأن راوترات كتير مبترودش على الـ trace وبتعدّي الترافيك. المشكلة الحقيقية لما كل اللي بعده يفشل، وساعتها بيطلع [[WARNING: Trace route to destination ... did not complete]]. و [[-Hops 12]] بيحدد أقصى عدد hops. والأمر ده ويندوز بس.`,
          example: R`Test-NetConnection google.com -TraceRoute
Test-NetConnection 203.0.113.10 -Port 443 -InformationLevel Quiet`,
          try: "اعمل سكربت بيجرب 3 بورتات على سيرفرك ويطبع المقفول بس.",
          practice: [
            { lvl: 'سريع', t: R`جرّب بورت مفتوح وبورت مقفول: [[Test-NetConnection example.com -Port 443 -InformationLevel Quiet]] وبعدين [[Test-NetConnection 127.0.0.1 -Port 65000 -InformationLevel Quiet]].`, done: R`الأول بيطبع [[True]]. والتاني بيطبع [[False]] ومعاه سطر WARNING أصفر [[TCP connect to (127.0.0.1 : 65000) failed]]، وبياخد حوالي ثانيتين قبل ما يرد.`, sol: R`~~~powershell
Test-NetConnection example.com -Port 443 -InformationLevel Quiet
Test-NetConnection 127.0.0.1 -Port 65000 -InformationLevel Quiet
~~~

~~~text الناتج (7.7 و 5.1؛ التاني خد 2.1 ثانية)
True
WARNING: TCP connect to (127.0.0.1 : 65000) failed
False
~~~

**ليه:** على الجهاز نفسه البورت المقفول بيرفض فورًا، بس [[Test-NetConnection]] بيعمل كمان ping قبل ما يقول النتيجة، فبياخد حوالي ثانيتين. الـ WARNING على stream التحذيرات، فـ [[-WarningAction SilentlyContinue]] بيشيله لو هتستخدم النتيجة في if.` },
            { lvl: 'تطبيق', t: R`اعمل trace لـ example.com واحفظه في متغير: [[$t = Test-NetConnection example.com -TraceRoute]]، واطبع [[$t.TraceRoute.Count]] وأول hop بـ [[$t.TraceRoute[0] ]]، وعدّ الـ hops اللي مردتش بـ [[($t.TraceRoute -eq '0.0.0.0').Count]].`, done: R`بيطلع عدد الـ hops، وأول hop غالبًا هو الـ gateway بتاعك من أول درس (لو مفيش VPN شغال: مع VPN ممكن الطريق كله يبان hop أو اتنين)، وعندك رقم بعدد الـ hops الساكتة اللي مش معناها مشكلة.`, sol: R`~~~powershell
$t = Test-NetConnection example.com -TraceRoute
$t.TraceRoute.Count
$t.TraceRoute[0]
($t.TraceRoute -eq '0.0.0.0').Count
~~~

~~~text الناتج (جهاز التجربة عليه VPN، 7.7 و 5.1)
1
172.66.147.243
0
~~~

**اقرا الناتج:** hop واحد بس، وهو السيرفر نفسه: الـ VPN بيلفّ الترافيك في tunnel، فكل الراوترات اللي في النص مستخبية جواه وبتبان كأنها خطوة واحدة. من غير VPN هتلاقي غالبًا ٨ لـ ١٥ hop، أولهم الـ gateway ([[192.168.1.1]] مثلًا)، وكام واحد [[0.0.0.0]]: دول راوترات مبتردش على رسايل الـ trace (TTL exceeded) عن قصد، ومش معناها إن الطريق مقطوع طالما الـ hops اللي بعدها ردت. [[$t.TraceRoute -eq '0.0.0.0']] على array بيرجّع العناصر اللي بتساوي، و [[.Count]] عددهم.` },
            { lvl: 'تحدي', t: R`سكربت [[port-watch.ps1]] بيقرا ملف [[targets.txt]] فيه سطور زي [[example.com:443]] و [[127.0.0.1:65000]]، ولكل سطر بيطبع UP أو DOWN، ولو DOWN بيعمل trace ويطبع آخر hop رد (آخر عنوان في اللستة مش [[0.0.0.0]]). والسطر الغلط (من غير [[:]]) بيطلع بـ [[Write-Warning]] والسكربت يكمّل.`, done: R`[[example.com:443]] بيطلع UP و [[127.0.0.1:65000]] بيطلع DOWN، وسطر زي [[example.com]] لوحده بيطلع WARNING ومبيوقّفش باقي السطور، والسكربت بيخلص من غير ولا سطر أحمر.`, sol: R`~~~powershell port-watch.ps1
# port-watch.ps1: UP أو DOWN لكل host:port في targets.txt
param([string]$File = 'targets.txt')
foreach ($line in Get-Content $File | Where-Object { $_.Trim() }) {
    $h, $p = $line.Trim() -split ':', 2
    if (-not $p -or $p -notmatch '^\d+$') { Write-Warning "سطر غلط (لازم host:port): $line"; continue }
    if (Test-NetConnection $h -Port $p -InformationLevel Quiet -WarningAction SilentlyContinue) { "UP    $h$__bt:$p" }
    else {
        $hops = @((Test-NetConnection $h -TraceRoute -WarningAction SilentlyContinue).TraceRoute | Where-Object { $_ -ne '0.0.0.0' })
        "DOWN  $h$__bt:$p  (آخر hop رد: $(if ($hops) { $hops[-1] } else { 'ولا واحد' }))"
    }
}
~~~

~~~text targets.txt
example.com:443
127.0.0.1:65000
example.com
~~~

~~~text الناتج (7.7 و 5.1)
UP    example.com:443
DOWN  127.0.0.1:65000  (آخر hop رد: 127.0.0.1)
WARNING: سطر غلط (لازم host:port): example.com
~~~

**ليه:** [[$h, $p = ... -split ':', 2]] بيوزّع الجزأين على متغيرين في سطر واحد، و [[2]] عشان ميقسّمش أكتر من مرة. السطر من غير [[:]] بيخلّي [[$p]] فاضي، فـ [[Write-Warning]] و [[continue]] (اللي بيروح للسطر الجاي من غير ما يقف). [[$__bt:]] جوه النص عشان [[$h:]] متتقريش كـ scope (زي [[$env:]]). و 127.0.0.1 «آخر hop» بتاعه هو نفسه لأنه الجهاز ده.

**غلطة اتمسكت في أول تشغيل:** من غير [[@( )]] حوالين الـ hops، السطر طبع [[(آخر hop رد: 1)]]. الـ trace لـ 127.0.0.1 رجّع عنوان **واحد**، فـ [[$hops]] بقى نص مش array، و [[$hops[-1]]] على النص = آخر حرف ([[1]]). نفس فخ «سطر واحد = نص» من وحدة قراءة الملفات. [[@( )]] بيضمن array دايمًا.` },
          ],
          deep: {
            why: "تعرف الطريق اللي البيانات بتمر بيه لوصل سيرفر. زي traceroute في لينكس.",
            how: R`[[Test-NetConnection google.com -TraceRoute]] بيبعت رسايل لحد السيرفر، وكل راوتر في السكة بيرد، فبيطلعلك لستة IPs بالترتيب: أول واحد غالبًا راوتر البيت، وبعده سيرفرات مزود النت، لحد السيرفر نفسه. لو الطريق وقف عند hop معين، المشكلة غالبًا من عنده.

[[-Hops 15]] بيحدد أقصى عدد راوترات يجرّبه، فالأمر يخلص أسرع. وبعض الراوترات في السكة مش بترد على الرسايل دي أصلًا، فوقوف الرد عند hop مش معناه دايمًا إن الطريق مقطوع: بص هل السيرفر نفسه بيرد في الآخر.

[[-InformationLevel Quiet]] بيرجّع True أو False بس، مناسب جوه [[if]]. والأمر القديم [[tracert google.com]] لسه شغال في PowerShell وبيطبع وقت كل hop كمان.`,
            when: "الموقع بطيء من مكان معين وعايز تعرف فين المشكلة.",
            mistakes: "النجوم في نص المسار مش معناها مشكلة بالضرورة، بعض الـ routers مش بتردش."
          },
          teach: R`## الأول: الباكت بيعدّي على كام راوتر؟

الطلب اللي بيطلع من جهازك مش بيروح للسيرفر على طول: بيعدّي على راوتر البيت، وبعدين راوترات مزوّد النت، وبعدين راوترات تانية لحد ما يوصل. كل راوتر في السكة اسمه **hop**. السطر الأول بيوريك الـ hops دي، والتاني سؤال «البورت مفتوح؟» بإجابة True أو False بس. اتشغّلوا على ويندوز 11 في PowerShell 7.6.

---

## ١. [[Test-NetConnection google.com -TraceRoute]]

~~~text الناتج
ComputerName           : google.com
RemoteAddress          : 172.217.17.46
InterfaceAlias         : Wi-Fi
SourceAddress          : 192.168.1.65
PingSucceeded          : True
PingReplyDetails (RTT) : 54 ms
TraceRoute             : 192.168.1.1
                         198.51.100.1
                         10.35.33.141
                         10.35.33.142
                         10.45.28.77
                         72.14.205.115
                         72.14.205.114
                         172.217.17.46
~~~

أول ٦ خانات زي درس Test-NetConnection. الجديد [[TraceRoute]]: لستة عناوين بالترتيب، نقراها:

| الـ hop | العنوان | ده إيه |
|---|---|---|
| ١ | [[192.168.1.1]] | راوتر البيت (الـ gateway) |
| ٢ | [[198.51.100.1]] | أول راوتر عند مزوّد النت (عنوان عام) |
| ٣ لـ ٥ | [[10.x.x.x]] | راوترات جوه شبكة المزوّد (عناوين خاصة) |
| ٦ و ٧ | [[72.14.205.x]] | راوترات جوجل |
| ٨ | [[172.217.17.46]] | السيرفر نفسه، نفس الـ RemoteAddress |

٨ hops لحد جوجل. ولو الطريق اتقطع عند hop معيّن، بتعرف المشكلة عندك (hop ١)، ولا عند المزوّد (٢ لـ ٥)، ولا بعده.

### إزاي بيعرف الطريق؟

كل باكت فيه رقم اسمه **TTL** (Time To Live)، وكل راوتر بينقّصه ١، ولو وصل صفر الراوتر بيرمي الباكت ويرد «مات عندي». الأمر بيبعت باكت بـ TTL = 1 فيرد الراوتر الأول، وبعدين TTL = 2 فيرد التاني، وهكذا لحد ما يوصل. و [[-Hops 15]] بيحدد أقصى عدد يجرّبه (الافتراضي 30).

> راوترات كتير مبترودش على الحكاية دي، فبيظهر مكانها [[0.0.0.0]]. ده مش مشكلة طول ما الـ hops اللي بعده بترد.

---

## ٢. [[Test-NetConnection 203.0.113.10 -Port 443 -InformationLevel Quiet]]

### [[-Port 443]]

443 بورت HTTPS (المواقع بالقفل). [[203.0.113.10]] عنوان للأمثلة، حط عنوان سيرفرك.

### [[-InformationLevel Quiet]]

[[-InformationLevel]] بيحدد الناتج قد إيه. [[Detailed]] تفاصيل أكتر، والافتراضي اللي شفناه، و **[[Quiet]]** بيرجع True أو False بس:

~~~powershell
Test-NetConnection 127.0.0.1 -Port 5432 -InformationLevel Quiet
Test-NetConnection 127.0.0.1 -Port 1 -InformationLevel Quiet -WarningAction SilentlyContinue
~~~

~~~text الناتج
True
False
~~~

ليه ده مهم؟ لأن True و False قيمة **[[bool]]** تحطها في [[if]] على طول. أما الناتج الكامل object فيه ٧ خانات.

---

## ٣. الحل (solCode) سطر سطر

~~~powershell
$server = "203.0.113.10"
foreach ($port in 22, 80, 443) {
    $open = Test-NetConnection $server -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    if (-not $open) { "CLOSED $port" }
}
~~~

| السطر | بيعمل إيه |
|---|---|
| [[$server = "..."]] | العنوان في متغير، عشان تغيّره في مكان واحد |
| [[foreach ($port in 22, 80, 443)]] | لف على ٣ أرقام، وكل لفة الرقم في [[$port]] |
| [[$open = Test-NetConnection ... -InformationLevel Quiet]] | True أو False في [[$open]] |
| [[-WarningAction SilentlyContinue]] | اخفي سطر [[WARNING: TCP connect ... failed]] الأصفر |
| [[if (-not $open)]] | [[-not]] بيقلب: لو مش مفتوح |
| [[{ "CLOSED $port" }]] | نص لوحده في سطر = بيتطبع. و [[$port]] جوه الـ double quotes بتتحط قيمتها |

جربته على [[127.0.0.1]] (جهازي) مع 22 و 80 و 443 و 5432:

~~~text الناتج
CLOSED 22
CLOSED 80
CLOSED 443
~~~

5432 مطلعش لأن Postgres شغال عليه. والسطر المتعلّق عليه في الـ solCode بـ [[Test-Connection -TcpPort -Quiet]] نفس الفكرة في PowerShell 7 على أي نظام، وجربته فطلع [[22 False]] و [[5432 True]].

---

## على الأنظمة التانية

| | ويندوز PowerShell | CMD | لينكس والماك |
|---|---|---|---|
| الطريق | [[Test-NetConnection host -TraceRoute]] | [[tracert host]] | [[traceroute host]] |
| البورت True/False | [[-InformationLevel Quiet]] | | [[nc -z host 443]] والـ exit code |

## الخلاصة

~~~text
-TraceRoute               لستة الراوترات بالترتيب، أولها راوتر البيت
0.0.0.0 في النص           راوتر مش بيرد، عادي لو اللي بعده كمّل
-InformationLevel Quiet   True أو False بس، للسكربتات و if
~~~`,
          lines: [
            "الطريق لحد جوجل، راوتر راوتر (زي traceroute).",
            "البورت مفتوح ولا لأ، الإجابة True أو False بس ([[-InformationLevel Quiet]])، مناسب للسكربتات."
          ],
          sol: R`الحل في الـ solCode. [[-InformationLevel Quiet]] بيرجع True أو False بس، فالسكربت بيطبع سطر زي [[CLOSED 443]] للبورتات المقفولة بس، ولو كله مفتوح مش هيطبع حاجة. [[-WarningAction SilentlyContinue]] عشان التحذير الأصفر ميظهرش مع كل بورت مقفول.

ولو عايزه يشتغل في PowerShell 7 على أي نظام، استخدم [[Test-Connection $server -TcpPort $port -Quiet]] (السطر المتعلق عليه). جربت النسخة دي على 127.0.0.1 مع 22 و 5432 و 3917 فطبع [[CLOSED 22]] و [[CLOSED 3917]] بس، لأن Postgres بس اللي كان شغال على 5432. البورت المقفول بياخد وقت لحد ما يستسلم، فمتستغربش لو السكربت بطيء شوية.`,
          solCode: R`$server = "203.0.113.10"
foreach ($port in 22, 80, 443) {
    $open = Test-NetConnection $server -Port $port -InformationLevel Quiet -WarningAction SilentlyContinue
    # PowerShell 7 على أي نظام: $open = Test-Connection $server -TcpPort $port -Quiet -TimeoutSeconds 3
    if (-not $open) { "CLOSED $port" }
}`
        },
        {
          cmd: "Get-NetTCPConnection -State Listen",
          title: "مين بيسمع على أنهي بورت",
          desc: R`[[-State Listen]] من غير رقم بورت بيعرض كل البرامج اللي «سامعة» على بورتات عندك، زي [[ss -tlnp]] في لينكس و [[netstat -ano | findstr LISTENING]] في CMD. أهم عمودين: [[LocalPort]] البورت، و [[LocalAddress]] بيقولك مين يقدر يوصله: [[0.0.0.0]] أو [[::]] معناها أي حد على الشبكة (مكشوف)، و [[127.0.0.1]] أو [[::1]] جوه جهازك بس.

السطر التاني فيه حاجتين جداد: [[[pscustomobject]@{ ... }]] بيعمل object جديد بالأعمدة اللي انت عايزها (هنا Port و App)، والأقواس [[(Get-Process -Id ...).Name]] بتحوّل رقم العملية لاسمها. و [[Sort-Object Port -Unique]] يرتب ويشيل المكرر، لأن البرنامج الواحد غالبًا بيسمع على IPv4 و IPv6.

رقم العملية 4 ده [[System]] (ويندوز نفسه) و 0 ده Idle، عاديين. ولو لقيت قاعدة بيانات زي Postgres سامعة على 0.0.0.0 وانت مش محتاج حد من بره يوصلها، دي ثغرة على أي شبكة عامة.`,
          example: R`Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess | Sort-Object LocalPort
Get-NetTCPConnection -State Listen | ForEach-Object { [pscustomobject]@{ Port = $_.LocalPort; App = (Get-Process -Id $_.OwningProcess).Name } } | Sort-Object Port -Unique`,
          try: "اعرف أسامي البرامج اللي فاتحة بورتات عندك.",
          practice: [
            { lvl: 'سريع', t: R`اطبع البورتات المكشوفة للشبكة بس (اللي [[LocalAddress]] بتاعها [[0.0.0.0]] أو [[::]]) من غير تكرار: [[Get-NetTCPConnection -State Listen | Where-Object LocalAddress -in '0.0.0.0', '::' | Sort-Object LocalPort -Unique | Select-Object LocalPort, OwningProcess]].`, done: R`لستة بورتات، وغالبًا فيها 135 و 445 (خدمات ويندوز نفسه)، ومفيهاش ولا بورت سامع على 127.0.0.1 بس.`, sol: R`~~~powershell
Get-NetTCPConnection -State Listen | Where-Object LocalAddress -in '0.0.0.0', '::' | Sort-Object LocalPort -Unique | Select-Object LocalPort, OwningProcess
~~~

~~~text الناتج (أول ٣ سطور على جهاز التجربة، 7.7 و 5.1؛ أرقام العمليات بتتغيّر من جهاز لجهاز)
LocalPort OwningProcess
--------- -------------
      135         <pid>
      445             4
     5040         <pid>
~~~

وبعمود اسم بدل الرقم ([[@{n='Name';e={(Get-Process -Id $_.OwningProcess).ProcessName}}]]):

~~~text
LocalPort Name
--------- ----
      135 svchost
      445 System
     5040 svchost
~~~

**ليه:** [[0.0.0.0]] (IPv4) و [[::]] (IPv6) = «اسمع على كل الكروت»، يعني أي جهاز على الشبكة يقدر يوصل لو الـ firewall سامح. [[-in]] بيسأل «القيمة دي في اللستة؟». و [[Sort-Object LocalPort -Unique]] عشان البورت اللي مفتوح على الاتنين ميظهرش مرتين. 135 (RPC) و 445 (SMB، والـ OwningProcess بتاعه 4 = [[System]]) خدمات ويندوز. أي بورت هنا من برنامج انت مش عارفه يستاهل سؤال.` },
            { lvl: 'تطبيق', t: R`افتح بورت بنفسك واتفرّج عليه: [[$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 8765); $l.Start()]]، وبعدين [[Get-NetTCPConnection -LocalPort 8765 -State Listen]]، وبعدين [[$l.Stop()]] واسأل تاني.`, done: R`وهو شغال [[LocalAddress]] بيبقى 127.0.0.1 و [[OwningProcess]] هو نفس [[$PID]] بتاع نافذتك، و [[Test-NetConnection 127.0.0.1 -Port 8765 -InformationLevel Quiet]] بيقول True. وبعد [[Stop()]] نفس السؤال بيطلع error فيه [[No matching MSFT_NetTCPConnection objects found]].`, sol: R`~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 8765); $l.Start()
Get-NetTCPConnection -LocalPort 8765 -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess
(Get-NetTCPConnection -LocalPort 8765 -State Listen).OwningProcess -eq $PID
Test-NetConnection 127.0.0.1 -Port 8765 -InformationLevel Quiet
$l.Stop()
Get-NetTCPConnection -LocalPort 8765 -State Listen
~~~

~~~text الناتج (7.7 و 5.1)
LocalAddress LocalPort OwningProcess
------------ --------- -------------
127.0.0.1         8765         26968
True
True
Get-NetTCPConnection: No matching MSFT_NetTCPConnection objects found by CIM query for instances of the ROOT/StandardCimv2/MSFT_NetTCPConnection class on the  CIM server: SELECT * FROM MSFT_NetTCPConnection  WHERE ((LocalPort = 8765)) AND ((State = 2)). Verify query parameters and retry.
~~~

**ليه:** نفس فكرة وحدة العمليات بس على بورت تاني: [[[ipaddress]::Loopback]] اختصار لـ [[[System.Net.IPAddress]::Loopback]] (PowerShell عنده type accelerator اسمه [[ipaddress]]). والـ [[Test-NetConnection]] بيتصل فعلًا، فالـ listener قبل الاتصال (ومقفلهوش، الاتصال بيتقفل لوحده). بعد [[Stop()]] الـ error فيه [[State = 2]]: ده رقم Listen في كلاس CIM.` },
            { lvl: 'تحدي', t: R`فانكشن [[Get-PortOwner]] بتاخد رقم بورت وبترجع object فيه Port و Address و PID و Name و Path بتاع البرنامج ([[(Get-Process -Id ...).Path]])، ولو محدش سامع بتطبع «محدش سامع على البورت ده» بدل الـ error الأحمر ([[-ErrorAction SilentlyContinue]] وبعدين [[if (-not $c)]]).`, done: R`والـ listener بتاع التمرين اللي فات شغال، [[Get-PortOwner 8765]] بترجع اسم [[pwsh]] ورقم [[$PID]] بتاعك ومسار pwsh.exe. ومن غيره بتطبع الرسالة بس، من غير ولا سطر أحمر.`, sol: R`~~~powershell
function Get-PortOwner([int]$Port) {
    $c = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    if (-not $c) { "محدش سامع على البورت ده ($Port)"; return }
    foreach ($x in $c) {
        $p = Get-Process -Id $x.OwningProcess -ErrorAction SilentlyContinue
        [pscustomobject]@{ Port = $Port; Address = $x.LocalAddress; PID = $x.OwningProcess; Name = $p.ProcessName; Path = $p.Path }
    }
}
$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 8765); $l.Start()
Get-PortOwner 8765
$l.Stop()
Get-PortOwner 8765
~~~

~~~text الناتج (7.7)
Port    : 8765
Address : 127.0.0.1
PID     : 32444
Name    : pwsh
Path    : C:\Program Files\WindowsApps\Microsoft.PowerShell_7.7.1.0_x64__8wekyb3d8bbwe\pwsh.exe

محدش سامع على البورت ده (8765)
~~~

في 5.1 الاسم [[powershell]] والمسار [[C:\WINDOWS\System32\WindowsPowerShell\v1.0\powershell.exe]]. ومسار pwsh هنا جوه [[WindowsApps]] لأن 7 على جهاز التجربة متسطب من Microsoft Store؛ لو متسطب بالـ MSI هتلاقيه [[C:\Program Files\PowerShell\7\pwsh.exe]].

**ليه:** [[-ErrorAction SilentlyContinue]] بيحوّل «مش لاقي» من أحمر لـ [[$null]]، و [[if (-not $c)]] بيمسكه. والـ foreach عشان البورت ممكن يكون مفتوح على أكتر من عنوان (IPv4 و IPv6) فيرجع object لكل واحد. [[Path]] مفيد جدًا: اسم زي [[node]] ممكن يكون عشر برامج، بس المسار بيقولك أنهي واحد بالظبط. (عمليات النظام زي PID 4 الـ Path بتاعها فاضي لو مش أدمن.)` },
          ],
          deep: {
            why: R`تعرف كل البرامج اللي فاتحة بورتات على جهازك، ومين فيهم مكشوف لأي حد على نفس الشبكة (مهم على واي فاي كافيه أو شغل). زي [[ss -tlnp]] في لينكس.`,
            how: R`[[-State Listen]] بيسيب البورتات اللي فيها برنامج مستني اتصالات، يعني السيرفرات اللي على جهازك. كل object فيه [[LocalAddress]] (بيسمع على أنهي عنوان)، و [[LocalPort]] (البورت)، و [[OwningProcess]] (رقم العملية اللي ماسكاه).

الرقم لوحده مش بيقولك حاجة، فبنحوّله لاسم بـ [[Get-Process -Id]]. ونفس البورت ممكن يظهر مرتين (مرة لـ IPv4 ومرة لـ IPv6)، وعشان كده المثال بيستخدم [[Sort-Object Port -Unique]].

ولو عملية قفلت بين الأمرين [[Get-Process]] بيطلع error، فضيف [[-ErrorAction SilentlyContinue]]: [[Get-NetTCPConnection -State Listen | ForEach-Object { $p = Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue; [PSCustomObject]@{ Port = $_.LocalPort; Process = $p.Name } }]].`,
            when: "EADDRINUSE. تشوف مين ماسك أي بورت.",
            mistakes: "OwningProcess = 4 ده System، و0 ده Idle. عاديين."
          },
          teach: R`## الأول: يعني إيه «بيسمع»؟

أي سيرفر (Postgres، أو Vite، أو Node) بيفتح بورت ويقعد **يستنى** حد يتصل بيه، وده اسمه Listen. [[Get-NetTCPConnection]] بيعرض اتصالات TCP على الجهاز، و [[-State Listen]] بيخليها اللي مستنيين بس. السطر الأول بيعرض رقم العملية، والتاني بيحوّله لاسم برنامج. اتشغّلوا على ويندوز 11 في PowerShell 7.6 من غير أدمن.

---

## ١. السطر الأول، ٣ حتت

~~~powershell
Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess | Sort-Object LocalPort
~~~

1. [[Get-NetTCPConnection -State Listen]]: كل البورتات اللي فيها حد بيسمع.
2. [[| Select-Object LocalAddress, LocalPort, OwningProcess]]: خد ٣ أعمدة بس.
3. [[| Sort-Object LocalPort]]: رتّبهم بالبورت من الصغير للكبير.

~~~text الناتج (أول 14 سطر من 54)
LocalAddress LocalPort OwningProcess
------------ --------- -------------
0.0.0.0            135          1864
::                 135          1864
192.168.1.65       139             4
172.24.160.1       139             4
::                 445             4
127.0.0.1         1001             4
127.0.0.1         1042         23080
127.0.0.1         2222          6424
0.0.0.0           5040         13084
::1               5432         38420
::                5432          6424
::                5746         21380
::                5747         27384
127.0.0.1         5939          6940
~~~

### نقرا الأعمدة

| العمود | معناه |
|---|---|
| [[LocalAddress]] | **مين يقدر يوصل** |
| [[LocalPort]] | رقم البورت |
| [[OwningProcess]] | رقم العملية (PID = Process ID) اللي فاتحة البورت |

و [[LocalAddress]] أهم عمود:

| القيمة | معناها |
|---|---|
| [[0.0.0.0]] (IPv4) أو [[::]] (IPv6) | بيسمع على **كل** الكروت: أي حد على الشبكة يوصله |
| [[127.0.0.1]] أو [[::1]] | جهازك بس |
| عنوان معيّن زي [[192.168.1.65]] | الكارت ده بس |

ليه 135 مكررة مرتين؟ واحدة على IPv4 ([[0.0.0.0]]) وواحدة على IPv6 ([[::]])، نفس البرنامج. و [[OwningProcess 4]] ده ويندوز نفسه (عملية اسمها System).

---

## ٢. السطر التاني: الرقم يبقى اسم

~~~powershell
Get-NetTCPConnection -State Listen | ForEach-Object { [pscustomobject]@{ Port = $_.LocalPort; App = (Get-Process -Id $_.OwningProcess).Name } } | Sort-Object Port -Unique
~~~

نفكه من جوه لبرة:

### [[Get-Process -Id $_.OwningProcess]]

[[$_]] معناها «الحاجة اللي جاية في الـ pipeline دلوقتي»، هنا اتصال واحد. و [[$_.OwningProcess]] رقم العملية بتاعته. و [[Get-Process -Id 1864]] بيجيب العملية بالرقم ده.

### [[(...).Name]]

الأقواس تنفّذ الأول، و [[.Name]] تاخد اسم العملية بس، زي [[svchost]].

### [[@{ Port = ...; App = ... }]]

[[@{ }]] hashtable: مفاتيح وقيم، و [[;]] بين كل واحد والتاني. هنا مفتاحين: [[Port]] و [[App]].

### [[[pscustomobject]]]

بيحوّل الـ hashtable لـ object حقيقي، فـ PowerShell يعرضه جدول بعمودين [[Port]] و [[App]]، ويقدر [[Sort-Object]] يرتّب بيه.

### [[ForEach-Object { ... }]]

اعمل الكلام ده لكل اتصال (درس ForEach-Object).

### [[Sort-Object Port -Unique]]

رتّب بالبورت، و [[-Unique]] يشيل أي سطر البورت بتاعه اتكرر.

~~~text الناتج (أول 14 من 43)
Port App
---- ---
 135 svchost
 139 System
 445 System
1001 System
1042 asus_framework
2222 com.docker.backend
5040 svchost
5432 wslrelay
5746 Code
5747 Code
5939 TeamViewer_Service
7070 AnyDesk
7680 svchost
7778 ArmouryCrateControlInterface
~~~

54 سطر بقوا 43 بعد [[-Unique]]. و [[Code]] ده VS Code، و [[com.docker.backend]] Docker Desktop.

> خلي بالك: [[-Unique]] بيبص على البورت بس. هنا 5432 كان عليه برنامجين مختلفين (في السطر الأول: [[::1]] بالعملية 38420 و [[::]] بالعملية 6424)، و [[-Unique]] سابت واحد بس ([[wslrelay]]). فلو عايز تشوف الكل، شيل [[-Unique]].

---

## ملخص السطر التاني

| الخطوة | الحتة | بيعمل إيه |
|---|---|---|
| ١ | [[Get-NetTCPConnection -State Listen]] | كل اللي بيسمع |
| ٢ | [[ForEach-Object { }]] | لكل واحد |
| ٣ | [[(Get-Process -Id $_.OwningProcess).Name]] | رقم العملية يبقى اسم |
| ٤ | [[[pscustomobject]@{ Port; App }]] | سطر جديد بعمودين |
| ٥ | [[Sort-Object Port -Unique]] | رتّب وشيل تكرار البورت |

## على الأنظمة التانية

| | ويندوز PowerShell | CMD | لينكس |
|---|---|---|---|
| مين بيسمع | [[Get-NetTCPConnection -State Listen]] | [[netstat -ano]] وابحث عن LISTENING | [[ss -tlnp]] |

[[ss -tlnp]]: t = TCP، و l = listening، و n = أرقام مش أسامي، و p = اسم البرنامج.

## الخلاصة

~~~text
0.0.0.0 أو ::      مكشوف للشبكة
127.0.0.1 أو ::1   جهازك بس
PID 4              ويندوز نفسه (System)
-Unique            بيشيل تكرار البورت، حتى لو البرنامج مختلف
~~~`,
          lines: [
            "كل البورتات اللي بتسمع، مع رقم العملية، مرتبة بالبورت.",
            "نفس الحاجة بس بدل رقم العملية اسمها: لكل اتصال اعمل object جديد فيه البورت واسم البرنامج."
          ],
          sol: R`التاني في المثال هو الحل. هيطلع جدول [[Port  App]] مترتب، زي [[135 svchost]] و [[445 System]] و [[5432 postgres]] و [[3000 node]]. [[-Unique]] بيشيل التكرار لأن البرنامج الواحد ممكن يسمع على IPv4 و IPv6.

البورتات الصغيرة زي 135 و 445 تبع ويندوز نفسه، سيبهم. رقم العملية 4 اسمه [[System]]، و 0 اسمه [[Idle]]. ولو ظهر error [[Cannot find a process with the process identifier]]، البرنامج اتقفل بين الأمرين، شغّل تاني. ولو عايز تعرف مين مكشوف للشبكة ضيف عمود [[LocalAddress]] وشوف مين عليه [[0.0.0.0]] أو [[::]].`
        },
        {
          cmd: "ssh -L",
          title: "SSH tunnel من ويندوز",
          desc: R`الـ tunnel بيخليك توصل لخدمة جوه السيرفر (زي Postgres على 5432) كأنها على جهازك، من غير ما تفتح البورت بتاعها للنت. نفس أمر لينكس بالظبط، شغال من PowerShell.

[[-L 5433:127.0.0.1:5432]] معناها: افتح بورت 5433 على جهازي، وأي حاجة توصله ابعتها جوه اتصال SSH للسيرفر، والسيرفر يوصّلها لـ 127.0.0.1:5432 عنده (يعني Postgres اللي على السيرفر نفسه). و [[-N]] يعني متفتحليش shell على السيرفر، أنا عايز الـ tunnel بس. و [[deploy@203.0.113.10]] اليوزر والسيرفر.

استخدمنا 5433 مش 5432 عشان لو عندك Postgres محلي ميحصلش تعارض. النافذة هتفضل واقفة من غير ما تطبع حاجة وده معناه إنه شغال، وتقفل الـ tunnel بـ Ctrl+C. وصّل DBeaver أو pgAdmin على [[localhost:5433]].`,
          example: "ssh -N -L 5433:127.0.0.1:5432 deploy@203.0.113.10",
          try: "افتح tunnel ووصّل بيه DBeaver على localhost:5433.",
          practice: [
            { lvl: 'سريع', t: R`اعرف أنهي ssh بيشتغل لما تكتب [[ssh]]: [[Get-Command ssh -All | Select-Object Source]] وبعدين [[ssh -V]].`, done: R`بتشوف مسار أو أكتر، وأول واحد هو اللي بيشتغل: اللي جاي مع ويندوز في [[C:\Windows\System32\OpenSSH\ssh.exe]]، ولو Git متسطب وفولدره في PATH ممكن تلاقي كمان ssh بتاع Git. و [[ssh -V]] بيطبع اسم النسخة ورقمها.`, sol: R`~~~powershell
Get-Command ssh -All | Select-Object Source
ssh -V
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1)
Source
------
C:\WINDOWS\System32\OpenSSH\ssh.exe

OpenSSH_for_Windows_9.5p2, LibreSSL 3.8.2
~~~

**ليه:** [[-All]] بيرجّع كل نسخة بالاسم ده على الـ PATH بالترتيب، والأولى هي اللي بتشتغل. هنا واحدة بس لأن Git متسطب من غير ما يضيف [[usr\bin]] للـ PATH (الإعداد الافتراضي). لو لقيت اتنين، خد بالك إن ssh بتاع Git مبيشوفش ssh-agent بتاع ويندوز، وده سبب «المفتاح شغال في نافذة ومش شغال في التانية».` },
            { lvl: 'تطبيق', t: R`حط الـ tunnel في [[~/.ssh/config]] بدل ما تكتبه كل مرة: [[Host db-tunnel]] وتحته [[HostName]] و [[User]] و [[LocalForward 5433 127.0.0.1:5432]]. واتأكد من غير ما تتصل بـ [[ssh -G db-tunnel | Select-String '^(user|hostname|localforward) ']].`, done: R`[[ssh -G]] بيطبع [[localforward 5433 [127.0.0.1]:5432]] والـ user والـ hostname اللي كتبتهم ([[-G]] بيقرا الـ config ويطبعه بس، مش بيتصل)، وبعدها [[ssh -N db-tunnel]] بيعمل نفس tunnel الدرس.`, sol: R`**جرّبته على ملف config في فولدر التجربة** ([[-F]]) بدل [[~/.ssh/config]] الحقيقي:

~~~text lab_config
Host db-tunnel
    HostName 203.0.113.10
    User deploy
    LocalForward 5433 127.0.0.1:5432
~~~

~~~powershell
ssh -F .\lab_config -G db-tunnel | Select-String '^(user|hostname|localforward) '
~~~

~~~text الناتج (7.7 و 5.1)
user deploy
hostname 203.0.113.10
localforward 5433 [127.0.0.1]:5432
~~~

**ليه:** [[Host db-tunnel]] اسم مختصر انت بتختاره، والسطور تحته بتتطبق لما تكتب [[ssh db-tunnel]]. [[LocalForward 5433 127.0.0.1:5432]] = نفس [[-L 5433:127.0.0.1:5432]]: بورت 5433 على جهازك بيوصل لـ 5432 على السيرفر **من ناحية السيرفر** (فـ 127.0.0.1 هنا هو السيرفر نفسه). [[-G]] بيطبع الإعدادات النهائية من غير اتصال، فده أسرع تأكيد إن الـ config اتقرا صح. وفي ملفك الحقيقي نفس السطور في [[$HOME\.ssh\config]] وبعدها [[ssh -N db-tunnel]] (الـ [[-N]] = متفتحش shell، tunnel بس). ([[203.0.113.10]] عنوان توثيق.)` },
            { lvl: 'تحدي', t: R`سكربت بيفتح الـ tunnel في الخلفية: [[$p = Start-Process ssh -ArgumentList '-N', 'db-tunnel' -PassThru -WindowStyle Hidden]]، ويستنى لحد ما بورت 5433 يبقى Listen ([[Get-NetTCPConnection -LocalPort 5433 -State Listen -ErrorAction SilentlyContinue]] في لوب، بحد أقصى ١٠ ثواني)، ولو مفتحش يقفل البروسيس بـ [[Stop-Process]] ويخرج بـ [[exit 1]].`, done: R`مع سيرفر شغال البورت بيظهر Listen وتقدر توصّل عليه. ولو اسم الـ host غلط السكربت بيخرج بكود 1 قبل ما الـ ١٠ ثواني يخلصوا، و [[Get-Process -Id $p.Id -ErrorAction SilentlyContinue]] بعدها مبيلاقيش حاجة. (محتاج سيرفر SSH حقيقي، فمتجرّبش هنا: ده من الدرس والـ docs.)`, sol: R`~~~powershell tunnel-up.ps1
# tunnel-up.ps1: افتح الـ tunnel في الخلفية واستنى البورت
param([string]$HostAlias = 'db-tunnel', [int]$Port = 5433, [string]$Config = "$HOME\.ssh\config")
$p = Start-Process ssh -ArgumentList '-F', "$__bt"$Config$__bt"", '-N', '-o', 'BatchMode=yes', '-o', 'ExitOnForwardFailure=yes', $HostAlias -PassThru -WindowStyle Hidden
for ($i = 0; $i -lt 20; $i++) {
    Start-Sleep -Milliseconds 500
    if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) { "الـ tunnel شغال على $Port (PID $($p.Id))"; exit 0 }
    if ($p.HasExited) { break }
}
Stop-Process -Id $p.Id -ErrorAction SilentlyContinue
Write-Host "الـ tunnel مفتحش (ssh خرج بـ $(if ($p.HasExited) { $p.ExitCode } else { 'timeout' }))" -ForegroundColor Red
exit 1
~~~

**اللي اتجرّب: حالة الفشل** (host اسمه غلط في config تجربة: [[HostName no-such-host-zz9q8.invalid]]):

~~~text الناتج (7.7 و 5.1)
> pwsh -File .\tunnel-up.ps1 -HostAlias bad-tunnel -Config .\bad_config; $LASTEXITCODE
الـ tunnel مفتحش (ssh خرج بـ 255)
1
~~~

وبعدها مفيش ولا عملية [[ssh.exe]] فاضلة بالـ alias ده.

**حالة النجاح من التوثيق** (محتاجة سيرفر SSH حقيقي): البورت بيظهر Listen في أول ثانية أو اتنين، والسكربت بيطبع الـ PID ويخرج بـ 0، وتقفل الـ tunnel بعدين بـ [[Stop-Process -Id]] بالرقم ده.

**كل حتة مهمة:**
- [[BatchMode=yes]]: لو ssh احتاج يسأل باسورد أو «are you sure» في الخلفية مفيش حد يجاوب، فبيفشل على طول بدل ما يعلّق.
- [[ExitOnForwardFailure=yes]]: لو البورت 5433 مشغول عندك، ssh بيخرج بدل ما يفضل متصل من غير tunnel.
- [[HasExited]] جوه اللوب: الفشل بيبان بدري بدل ما تستنى الـ ١٠ ثواني كلها.` },
          ],
          deep: {
            why: "SSH tunnel من ويندوز. نفس الفكرة بالظبط زي bash: بتتصل بسيرفر وبيفتح بورت محلي بيوصلك لخدمة داخلية.",
            how: R`[[ssh -N -L 5433:127.0.0.1:5432 deploy@203.0.113.10]] نفس الأمر بالظبط زي لينكس، لأن ويندوز جاي معاه OpenSSH. [[-L]] شكله [[بورت_عندك:العنوان:بورت_هناك]]: أي اتصال على 5433 عندك بيتبعت جوه SSH، والسيرفر بيوصّله لـ 127.0.0.1:5432، و 127.0.0.1 هنا معناها السيرفر نفسه مش جهازك.

[[-N]] يعني متفتحش ترمنال على السيرفر، اعمل الممر بس، فالنافذة هتفضل واقفة من غير prompt وده طبيعي. سيبها مفتوحة، وافتح الـ DB client على [[localhost:5433]]. ولما تخلص، Ctrl+C بيقفل الممر.

ولو 5433 مستخدم عندك، ssh مش هيقدر يفتح الممر عليه وهيطبع تحذير فيه كلمة bind، فاختار رقم تاني فاضي (اتأكد بـ [[Get-NetTCPConnection -LocalPort 5433]]).`,
            when: "تفتح قاعدة بيانات سيرفر من pgAdmin أو DBeaver على ويندوز.",
            mistakes: "نفس غلطات bash: تنسى -N فيفتح terminal على السيرفر. وتنسى إنه شغال في الخلفية."
          },
          teach: R`## الأول: الـ tunnel بيعمل إيه

Postgres على السيرفر سامع على [[127.0.0.1:5432]]، يعني جوه السيرفر بس، ومحدش من بره يوصله. و [[ssh -L]] بيفتح بورت على **جهازك**، وأي حاجة توصله بتتبعت جوه اتصال SSH المشفّر للسيرفر، والسيرفر يوصّلها لـ Postgres عنده.

---

## الأمر حتة حتة

~~~powershell
ssh -N -L 5433:127.0.0.1:5432 deploy@203.0.113.10
~~~

| الحتة | معناها |
|---|---|
| [[ssh]] | نفس OpenSSH اللي جاي مع ويندوز (درس ssh / scp) |
| [[-N]] | No command: متفتحليش shell على السيرفر، أنا عايز الـ tunnel بس |
| [[-L]] | Local forward: بورت **محلي** على جهازي بيتحوّل للسيرفر |
| [[5433]] | البورت اللي هيتفتح على جهازك |
| [[127.0.0.1:5432]] | يوصّل لفين، **من وجهة نظر السيرفر**: 127.0.0.1 هنا هو السيرفر نفسه |
| [[deploy@203.0.113.10]] | اليوزر والسيرفر |

### أصعب حتة: [[5433:127.0.0.1:5432]]

اقراها كده: «**البورت 5433 عندي** ← يروح للسيرفر ← اللي يوصّله لـ **127.0.0.1:5432** عنده». الـ [[127.0.0.1]] مش جهازك، لأن السيرفر هو اللي بيفتح الاتصال ده.

وليه 5433 مش 5432؟ لو عندك Postgres على جهازك ماسك 5432، الـ tunnel مش هيعرف يفتحه.

---

## جربته بجد

مكانش عندي سيرفر فيه Postgres، فعملت نفس الفكرة على سيرفر SSH جوه container أوبونتو 24.04 (بورت 2222 على جهازي)، ووجّهت الـ tunnel لبورت 22 جوه الـ container بدل 5432:

~~~powershell
ssh -N -L 5433:127.0.0.1:22 -p 2222 root@127.0.0.1
~~~

النافذة فضلت واقفة ومطبعتش حاجة: ده معناه إنه **شغال**. ومن نافذة تانية:

~~~powershell
Get-NetTCPConnection -LocalPort 5433 -State Listen
~~~

~~~text الناتج
LocalAddress LocalPort OwningProcess App
------------ --------- ------------- ---
::1               5433         14292 ssh
127.0.0.1         5433         14292 ssh
~~~

(عمود App زوّدته من درس «Get-NetTCPConnection -State Listen».) يعني [[ssh]] نفسه هو اللي فاتح 5433، وعلى [[127.0.0.1]] و [[::1]] بس، فمحدش على الشبكة بتاعتك يقدر يستخدمه. ولما اتصلت بـ 5433 وقريت أول سطر:

~~~text الناتج
SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.19
~~~

ده رد الخدمة اللي **جوه** الـ container، يعني الطلب عدّى من الـ tunnel فعلًا. وبعد ما قفلت الـ ssh، [[Test-NetConnection 127.0.0.1 -Port 5433]] رجع [[TcpTestSucceeded : False]]: الـ tunnel بيعيش طول ما النافذة مفتوحة بس.

مع Postgres بقى: افتح DBeaver أو pgAdmin على [[localhost]] بورت [[5433]]، باليوزر والباسورد بتوع Postgres اللي على السيرفر.

---

## نفس الأمر في كل مكان

| | ويندوز (PowerShell أو CMD) | لينكس والماك |
|---|---|---|
| الأمر | [[ssh -N -L 5433:127.0.0.1:5432 user@host]] | نفسه بالظبط |
| القفل | Ctrl+C في النافذة | نفسه |

## الخلاصة

~~~text
-L  جهازي:5433  →  SSH  →  السيرفر يوصّل لـ 127.0.0.1:5432 عنده
-N  من غير shell
النافذة واقفة = شغال      اقفلها = الـ tunnel وقع
~~~`,
          lines: ["نفس الممر زي لينكس بالظبط: بورت 5433 عندك يوصل لـ 5432 على السيرفر."],
          sol: R`الأمر مش بيطبع حاجة بعد ما تدخل، والنافذة بتفضل واقفة، وده معناه إن الـ tunnel شغال ([[-N]] يعني من غير shell). في DBeaver اعمل connection جديد: Host [[localhost]] و Port [[5433]] واسم الداتابيز واليوزر والباسورد بتوع Postgres اللي على السيرفر، و Test Connection هيقول Connected.

لو قفلت نافذة الـ ssh الاتصال هيقع. لو ظهر [[bind [127.0.0.1]:5433: Address already in use]] يبقى 5433 مستخدم عندك، غيّر الرقم. ولو DBeaver قال connection refused والـ ssh طبع [[channel ... open failed: connect failed: Connection refused]]، يبقى Postgres على السيرفر مش بيسمع على 127.0.0.1:5432 (مثلًا شغال في Docker على بورت تاني).`
        }
      ]
    }
]);
