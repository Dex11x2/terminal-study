// تكملة تاب ps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/ps/01.js (شرح حقول الدرس في أوله)
MORE("ps", [
    {
      t: "تحكّم في الشبكة من PowerShell",
      l: 2,
      n: R`كروت الشبكة، والـ IP الثابت، والـ DNS، والفايروول، ونوع الشبكة Public ولا Private: اللي بتغيّره من Settings و Control Panel بأمر واحد. العرض من غير أدمن، والتغيير محتاج Terminal أدمن، وكله ويندوز بس`,
      projects: [
        { lvl: 'صغير', t: R`حالة الشبكة في شاشة واحدة`, what: R`سكربت [[net-status.ps1]] بيطبع: الكارت الشغال وسرعته، والـ IP وجاي منين ([[PrefixOrigin]])، والـ DNS، ونوع الشبكة، والفايروول شغال على البروفايل ده ولا لأ. من دروس Get-NetAdapter والـ IP الثابت والـ DNS و Public ولا Private.`, done: R`بيشتغل من نافذة عادية، وبيطبع ٥ سطور بأسامي ثابتة، والقيم نفس اللي في Settings ← Network & internet.`, sol: R`**هتشوف إيه:** ٥ سطور بأسامي ثابتة على الشمال، من نافذة عادية، وكود خروج 0.

~~~powershell net-status.ps1
# net-status.ps1: حالة الشبكة في ٥ سطور
$cfg = Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1
if (-not $cfg) { 'مفيش كارت متوصل عليه gateway'; exit 1 }
$alias = $cfg.InterfaceAlias
$nic   = Get-NetAdapter -Name $alias
$ip    = Get-NetIPAddress -InterfaceAlias $alias -AddressFamily IPv4 | Select-Object -First 1
$dns   = (Get-DnsClientServerAddress -InterfaceAlias $alias -AddressFamily IPv4).ServerAddresses
$prof  = Get-NetConnectionProfile -InterfaceAlias $alias
$fw    = Get-NetFirewallProfile -Name $prof.NetworkCategory
"Adapter:  $alias ($($nic.LinkSpeed))"
"IP:       $($ip.IPAddress)/$($ip.PrefixLength) ($($ip.PrefixOrigin))"
"DNS:      $($dns -join ', ')"
"Network:  $($prof.Name) ($($prof.NetworkCategory))"
"Firewall: $($fw.Name) = $(if ($fw.Enabled -eq 'True') { 'On' } else { "OFF ($($fw.Enabled))" })"
~~~

~~~text الناتج (7.7 و 5.1؛ الأسامي والعناوين اتغيّرت)
Adapter:  Wi-Fi (130 Mbps)
IP:       192.168.1.65/24 (Dhcp)
DNS:      192.168.1.1, 192.168.1.1
Network:  HomeNet (Public)
Firewall: Public = On
~~~

وفي Settings ← Network & internet ← Wi-Fi ← خصائص الشبكة: نفس العنوان والـ DNS، و «Network profile type: Public».

**كل حتة مهمة:**
- **الكارت من الـ gateway:** [[Where-Object IPv4DefaultGateway]] بيختار الكارت اللي النت طالع منه، مش أول كارت في اللستة (جهاز التجربة عليه ٧). وكل الأوامر بعدها بتاخد [[-InterfaceAlias $alias]] فكلها بتتكلم عن نفس الكارت.
- **البروفايل من الكارت:** [[Get-NetConnectionProfile -InterfaceAlias]] بدل الأول في اللستة، لأن الـ VPN عامل بروفايل لوحده.
- **الفايروول من نوع الشبكة:** [[Get-NetFirewallProfile -Name $prof.NetworkCategory]] بيجيب البروفايل اللي بيتطبّق فعلًا، مش التلاتة.
- **[[$fw.Enabled -eq 'True']] مش [[if ($fw.Enabled)]]:** [[Enabled]] هنا نوعه [[GpoBoolean]]، وده enum فيه ٣ قيم: [[False]] و [[True]] و [[NotConfigured]] (اتشافوا بـ [[[enum]::GetNames($fw.Enabled.GetType())]]). [[NotConfigured]] رقمها 2، و [[if]] كان هيعتبرها True ويطبع On غلط. المقارنة بالاسم بتقول الحقيقة.
- **[[exit 1]] لو مفيش gateway:** من غير السطر ده باقي السكربت كان هيطبع errors حمرا كتير على [[$alias]] الفاضي.

**ملحوظة 5.1:** الملف فيه عربي، فاحفظه **UTF-8 with BOM** (في VS Code: Save with Encoding)، وإلا 5.1 هيقرا الحروف غلط ويطلع parse error. 7.x بيقرا الاتنين.` },
        { lvl: 'صغير', t: R`عداد الاستهلاك`, what: R`سكربت بيحفظ [[ReceivedBytes]] و [[SentBytes]] والوقت في [[usage.json]] أول مرة، وكل مرة بعد كده يطبع نزلت ورفعت كام جيجا من ساعة اللقطة ([[1GB]]). ولو الرقم الجديد أصغر من القديم (الجهاز اتعمله restart فالعداد اتصفّر) يقول كده ويبدأ لقطة جديدة. من درس Get-NetAdapter.`, done: R`التشغيلة التانية بعد ما تتفرج على فيديو بتطبع رقم أكبر من الصفر بالجيجا، والملف فيه تاريخ اللقطة، وبعد restart بيطبع رسالة إن العداد اتصفّر بدل رقم سالب.`, sol: R`**هتشوف إيه:** أول تشغيلة بتقول إن اللقطة اتحفظت، وكل تشغيلة بعدها بتقول نزلت ورفعت كام جيجا من وقتها، ولو العداد اتصفّر بيقول كده ويبدأ من جديد.

~~~powershell usage.ps1
# usage.ps1: نزلت ورفعت كام من ساعة اللقطة
param([string]$Alias = 'Wi-Fi', [string]$File = 'usage.json')
$st = Get-NetAdapterStatistics -Name $Alias
$now = [pscustomobject]@{ Received = [double]$st.ReceivedBytes; Sent = [double]$st.SentBytes; At = (Get-Date).ToString('s') }
function Save-Snap { $now | ConvertTo-Json | Set-Content $File -Encoding utf8 }
if (-not (Test-Path $File)) { Save-Snap; "أول لقطة اتحفظت $($now.At)"; return }
$old = Get-Content $File -Raw | ConvertFrom-Json
$since = ([datetime]$old.At).ToString('yyyy-MM-dd HH:mm')   # 7.x بيحوّل التاريخ لـ DateTime لوحده و 5.1 بيسيبه نص
if ($now.Received -lt $old.Received -or $now.Sent -lt $old.Sent) {
    "العداد اتصفّر (الجهاز اتعمله restart أو الكارت اتقفل وفتح بعد $since). لقطة جديدة."
    Save-Snap; return
}
'من {0}: نزلت {1:N2} GB ورفعت {2:N2} GB' -f $since, (($now.Received - $old.Received) / 1GB), (($now.Sent - $old.Sent) / 1GB)
~~~

~~~text الناتج (7.7؛ 5.1 نفس الكلام)
> .\usage.ps1
أول لقطة اتحفظت 2026-12-23T08:29:30
> .\usage.ps1          # بعد ٣ ثواني بس
من 2026-12-23 08:29: نزلت 0.00 GB ورفعت 0.00 GB
> Get-Content usage.json
{
  "Received": 1690042422.0,
  "Sent": 1187465100.0,
  "At": "2026-12-23T08:29:30"
}
~~~

بعد ٣ ثواني الرقم [[0.00]] طبيعي (أقل من 5 ميجا). جرّبه بعد ما تتفرج على فيديو ربع ساعة وهتلاقي رقم زي [[0.35 GB]].

**حالة الـ restart اتجرّبت من غير restart:** كتبت في الملف رقم أكبر من العداد الحالي ([[$j.Received = 9e15]])، وده نفس اللي بيحصل بعد restart (العداد بيبدأ من الصفر فبيبقى أصغر من المحفوظ):

~~~text الناتج
العداد اتصفّر (الجهاز اتعمله restart أو الكارت اتقفل وفتح بعد 2026-12-23 08:29). لقطة جديدة.
> .\usage.ps1
من 2026-12-23 08:29: نزلت 0.00 GB ورفعت 0.00 GB
~~~

**كل حتة مهمة:**
- **[[[double]]]:** العداد [[UInt64]] (موجب بس). PowerShell لوحده بيحوّل الطرح لـ Double لو الناتج سالب (اتجرّب: [[[uint64]5 - [uint64]10]] طلّع [[-5]] نوعه Double)، فالـ cast هنا بيخلي النوع واضح من الأول، وده اللي خلّى الـ JSON يكتب [[1690042422.0]].
- **التاريخ نص في الملف ([[ToString('s')]] = [[2026-12-23T08:29:30]]):** صيغة واحدة كل الأجهزة تقراها. والفخ اللي ظهر في التشغيل: 7.7 بيحوّل النص ده لـ DateTime لوحده وهو بيقرا الـ JSON، فطبع أول مرة [[12/23/2026 8:14:23 AM]] بصيغة مختلفة عن 5.1. [[[datetime]$old.At]] بيوحّد الاتنين، و [[ToString('yyyy-MM-dd HH:mm')]] بيطبعه بنفس الشكل.
- **[[-lt]] على الاتنين:** لو أي عداد قلّ يبقى اتصفّر، واللقطة القديمة ملهاش معنى.
- **[[return]] مش [[exit]]:** السكربت ده بيتشغّل بـ [[.\usage.ps1]] من نفس النافذة، و [[return]] بيخرج من السكربت بس.

**الغلطة الشائعة:** تحسب بـ [[/ 1000000000]] وتقارن بعداد شركة النت. الشركات بتحسب بالـ 1000، و [[1GB]] في PowerShell = 1024³، فالفرق حوالي ٧٪. اختار واحد واكتبه جنب الرقم.` },
        { lvl: 'متوسط', t: R`باك أب واسترجاع إعدادات الشبكة`, what: R`[[save-net.ps1]] بيحفظ لكل كارت شغال: الـ IP والـ prefix والـ gateway والـ DNS والـ DHCP (كنص مش رقم). و [[restore-net.ps1]] بيقرا الملف ويبني نفس أوامر درس الـ IP الثابت ودرس الـ DNS، ومن غير [[-Apply]] بيطبعهم بس، ومع [[-Apply]] بيشغّلهم (أدمن). ولو الكارت كان DHCP بيرجّعه DHCP مش IP ثابت.`, done: R`[[save-net.ps1]] بيعمل JSON تقدر تقراه بعينك ([["Dhcp": "Enabled"]] مش 1)، و [[restore-net.ps1]] من غير [[-Apply]] بيطبع الأوامر بالأسامي والأرقام الحقيقية ومبيغيّرش حاجة، والأوامر نفسها لو زوّدت عليها [[-WhatIf]] بتطبع [[What if:]] من غير error.`, sol: R`**هتشوف إيه:** [[save-net.ps1]] بيعمل JSON مقروء لكل كارت شغال، و [[restore-net.ps1]] بيطبع أوامر الرجوع بالأسامي والأرقام الحقيقية ومبيغيّرش حاجة، والأوامر دي نفسها مع [[-WhatIf]] بتطبع [[What if:]].

~~~powershell save-net.ps1
# save-net.ps1: إعدادات كل كارت شغال عليه IPv4 حقيقي
param([string]$File = 'net-backup.json')
$rows = foreach ($n in Get-NetAdapter | Where-Object Status -eq 'Up') {
    $ip = Get-NetIPAddress -InterfaceAlias $n.Name -AddressFamily IPv4 -ErrorAction SilentlyContinue |
          Where-Object { $_.IPAddress -notlike '169.254.*' } | Select-Object -First 1
    if (-not $ip) { continue }
    $gw = (Get-NetRoute -InterfaceAlias $n.Name -DestinationPrefix 0.0.0.0/0 -ErrorAction SilentlyContinue | Select-Object -First 1).NextHop
    [pscustomobject]@{
        Alias        = $n.Name
        IPAddress    = $ip.IPAddress
        PrefixLength = $ip.PrefixLength
        Gateway      = $gw
        Dns          = @((Get-DnsClientServerAddress -InterfaceAlias $n.Name -AddressFamily IPv4).ServerAddresses)
        Dhcp         = (Get-NetIPInterface -InterfaceAlias $n.Name -AddressFamily IPv4).Dhcp.ToString()
    }
}
ConvertTo-Json @($rows) -Depth 3 | Set-Content $File -Encoding utf8
"اتحفظ $(@($rows).Count) كارت في $File"
~~~

~~~powershell restore-net.ps1
# restore-net.ps1: يبني أوامر الرجوع؛ يطبعهم بس، ومع -Apply يشغّلهم (أدمن)
param([string]$File = 'net-backup.json', [switch]$Apply)
$cmds = foreach ($c in @(Get-Content $File -Raw | ConvertFrom-Json | ForEach-Object { $_ })) {
    $a = "-InterfaceAlias '$($c.Alias)'"
    "Remove-NetIPAddress $a -AddressFamily IPv4 -Confirm:$__bt$false -ErrorAction SilentlyContinue"
    "Remove-NetRoute $a -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$__bt$false -ErrorAction SilentlyContinue"
    if ($c.Dhcp -eq 'Enabled') {
        "Set-NetIPInterface $a -Dhcp Enabled"
    } else {
        "Set-NetIPInterface $a -Dhcp Disabled"
        $gw = if ($c.Gateway) { " -DefaultGateway $($c.Gateway)" } else { '' }
        "New-NetIPAddress $a -IPAddress $($c.IPAddress) -PrefixLength $($c.PrefixLength)$gw"
    }
    if ($c.Dhcp -eq 'Enabled' -or -not $c.Dns) { "Set-DnsClientServerAddress $a -ResetServerAddresses" }
    else { "Set-DnsClientServerAddress $a -ServerAddresses $(($c.Dns | Sort-Object -Unique) -join ',')" }
}
if (-not $Apply) { $cmds; return }
foreach ($line in $cmds) { "> $line"; Invoke-Expression $line }
~~~

~~~text الناتج: .\save-net.ps1 ثم الـ JSON (7.7؛ الأسامي والعناوين اتغيّرت، ومعروض كارتين من الأربعة)
اتحفظ 4 كارت في net-backup.json
[
  {
    "Alias": "vEthernet (WSL)",
    "IPAddress": "172.20.48.1",
    "PrefixLength": 20,
    "Gateway": null,
    "Dns": [],
    "Dhcp": "Disabled"
  },
  {
    "Alias": "Wi-Fi",
    "IPAddress": "192.168.1.65",
    "PrefixLength": 24,
    "Gateway": "192.168.1.1",
    "Dns": [
      "192.168.1.1",
      "192.168.1.1"
    ],
    "Dhcp": "Enabled"
  }
]
~~~

~~~text الناتج: .\restore-net.ps1 (بيطبع بس؛ سطور الكارتين دول)
Remove-NetIPAddress -InterfaceAlias 'vEthernet (WSL)' -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
Remove-NetRoute -InterfaceAlias 'vEthernet (WSL)' -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false -ErrorAction SilentlyContinue
Set-NetIPInterface -InterfaceAlias 'vEthernet (WSL)' -Dhcp Disabled
New-NetIPAddress -InterfaceAlias 'vEthernet (WSL)' -IPAddress 172.20.48.1 -PrefixLength 20
Set-DnsClientServerAddress -InterfaceAlias 'vEthernet (WSL)' -ResetServerAddresses
Remove-NetIPAddress -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
Remove-NetRoute -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false -ErrorAction SilentlyContinue
Set-NetIPInterface -InterfaceAlias 'Wi-Fi' -Dhcp Enabled
Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ResetServerAddresses
~~~

~~~text الناتج: ملف لكارت ثابت (Ethernet بـ 192.168.1.50 و DNS 1.1.1.1 و 8.8.8.8 و Dhcp Disabled)
Remove-NetIPAddress -InterfaceAlias 'Ethernet' -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
Remove-NetRoute -InterfaceAlias 'Ethernet' -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false -ErrorAction SilentlyContinue
Set-NetIPInterface -InterfaceAlias 'Ethernet' -Dhcp Disabled
New-NetIPAddress -InterfaceAlias 'Ethernet' -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1
Set-DnsClientServerAddress -InterfaceAlias 'Ethernet' -ServerAddresses 1.1.1.1,8.8.8.8
~~~

**الأوامر المطبوعة مع [[-WhatIf]]** (سطور Wi-Fi، كل واحد اتشغّل بـ [[Invoke-Expression "$line -WhatIf"]] من نافذة عادية):

~~~text الناتج (7.7 و 5.1)
What if: Performing operation "Remove" on Target "NetIPAddress -IPv4Address 192.168.1.65 -InterfaceIndex 13 -Store Active"
What if: Performing operation "Remove" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 13 -NextHop 192.168.1.1 -Store Active"
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 13 -AddressFamily IPv6 -Store Active"
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 13 -AddressFamily IPv4 -Store Active"
What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".
~~~

وبعدها [[PrefixOrigin]] لسه [[Dhcp]]. أما [[-Apply]] الحقيقي فمحتاج أدمن ومتجرّبش: ده من توثيق الأوامر ومن درس الـ IP الثابت.

**كل حتة مهمة:**
- **[[169.254.*]] بيتشال، والكارت اللي ملوش IP بيتعدّى بـ [[continue]]:** دي عناوين ويندوز بيعملها لنفسه، ورجوعها ملوش معنى.
- **[[ConvertTo-Json @($rows)]] مش [[$rows | ConvertTo-Json]]:** لو فيه كارت واحد بس، الـ pipe كان هيكتب object مش لستة، والاسترجاع يتلخبط.
- **الكارت اللي كان DHCP بيرجع DHCP:** [[restore-net]] مبيحطش عليه الـ IP اللي اتحفظ، لأن ده عنوان مؤقت الراوتر كان مدّيه. بيرجّع الـ DHCP والـ DNS التلقائي بس.
- **الطباعة هي الافتراضي:** تقرا الأوامر بعينك قبل ما تشغّلها. و [[$__bt$false]] في النص عشان الـ [[$]] يتطبع زي ما هو بدل ما PowerShell يعوّضه.
- **[[Sort-Object -Unique]] على الـ DNS:** الراوتر بيبعت نفس العنوان مرتين، والتكرار في [[-ServerAddresses]] ملوش لازمة.

**قرار تصميم يستاهل تعرفه:** كروت WSL و Hyper-V اتحفظت هي كمان (عليها IP ثابت). رجوعها بالأوامر دي ممكن يبوّظها، لأن ويندوز بيعملها من جديد كل boot. لو هتستخدم [[-Apply]] فعلًا، اختار الكارت بـ parameter زي [[-Alias Wi-Fi]].` },
        { lvl: 'متوسط', t: R`افتح موقعك للموبايل`, what: R`سكربت [[dev-share.ps1 -Port 5173]] بيفحص التلات حاجات اللي لازم يبقوا صح عشان الموبايل يفتح سيرفر التطوير: الشبكة Private، وفيه rule فايروول شغالة بتسمح بالبورت ده على Private، والسيرفر سامع على [[0.0.0.0]] أو [[::]] مش 127.0.0.1 بس. لو كله تمام يطبع [[http://IP:5173]] بالـ IP المحلي، ولو لأ يقول أنهي فحص فشل والأمر اللي يصلّحه. من كل دروس الوحدة ودرس «مين بيسمع على أنهي بورت».`, done: R`مع سيرفر سامع على 127.0.0.1 بس بيقول إن السيرفر مش مكشوف (ومبيقولش إن الفايروول هو المشكلة)، وعلى شبكة Public بيقول كده ويطبع أمر [[Set-NetConnectionProfile]] بالاسم، ولما التلاتة يبقوا صح اللينك اللي بيطبعه بيفتح من الموبايل.`, sol: R`**هتشوف إيه:** ٣ سطور فحص (السيرفر، والشبكة، والفايروول)، كل واحد OK أو FAIL ومعاه الأمر اللي يصلّحه، ولو التلاتة OK لينك [[http://IP:PORT]] تفتحه من الموبايل.

~~~powershell dev-share.ps1
# dev-share.ps1: هل الموبايل يقدر يفتح سيرفر التطوير؟
param([Parameter(Mandatory)][int]$Port, [object[]]$Listeners, [object]$NetProfile)
$cfg = Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1
$ip  = $cfg.IPv4Address.IPAddress
if (-not $NetProfile) { $NetProfile = Get-NetConnectionProfile -InterfaceAlias $cfg.InterfaceAlias }
if (-not $PSBoundParameters.ContainsKey('Listeners')) { $Listeners = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) }
$ok = $true

# 1) السيرفر سامع على كل الكروت؟
if (-not $Listeners) { "FAIL server:   محدش سامع على $Port. شغّل السيرفر الأول (npm run dev)"; $ok = $false }
elseif (-not ($Listeners | Where-Object LocalAddress -in '0.0.0.0', '::')) {
    "FAIL server:   سامع على $(($Listeners.LocalAddress | Sort-Object -Unique) -join ', ') بس، يعني الجهاز ده بس. شغّله بـ --host (Vite: npm run dev -- --host)"; $ok = $false
} else { "OK   server:   سامع على كل الكروت" }

# 2) الشبكة Private؟
if ($NetProfile.NetworkCategory -ne 'Private') {
    "FAIL network:  '$($NetProfile.Name)' نوعها $($NetProfile.NetworkCategory). لو دي شبكة بيتك (أدمن): Set-NetConnectionProfile -Name '$($NetProfile.Name)' -NetworkCategory Private"; $ok = $false
} else { "OK   network:  '$($NetProfile.Name)' Private" }

# 3) فيه rule شغالة بتسمح بالبورت على Private؟
# من غير أدمن: الأمر بيرجّع كل الفلاتر ومعاها error واحد Access is denied، فبنسكّته ونفلتر بعدها
$pf = Get-NetFirewallPortFilter -ErrorAction SilentlyContinue | Where-Object { $_.Protocol -eq 'TCP' -and $_.LocalPort -eq "$Port" }
$rules = @($pf | Get-NetFirewallRule -ErrorAction SilentlyContinue | Where-Object {
    $_.Enabled -eq 'True' -and $_.Direction -eq 'Inbound' -and $_.Action -eq 'Allow' -and ($_.Profile.ToString() -eq 'Any' -or $_.Profile.ToString() -match 'Private') })
if (-not $rules) {
    "FAIL firewall: مفيش rule بتسمح بـ TCP $Port على Private. (أدمن): New-NetFirewallRule -DisplayName 'Dev $Port' -Direction Inbound -Protocol TCP -LocalPort $Port -Action Allow -Profile Private"; $ok = $false
} else { "OK   firewall: $($rules[0].DisplayName)" }

if ($ok) { "افتح من الموبايل: http://$__{ip}:$Port"; exit 0 } else { exit 1 }
~~~

**التجربة 1: سيرفر حقيقي سامع على 127.0.0.1 بس** (listener جوه نفس النافذة، اتقفل بـ [[Stop()]] في [[finally]]):

~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([ipaddress]::Loopback, 5173)
try { $l.Start(); .\dev-share.ps1 -Port 5173; "exit $LASTEXITCODE" } finally { $l.Stop() }
~~~

~~~text الناتج (7.7 و 5.1؛ اسم الشبكة اتغيّر)
FAIL server:   سامع على 127.0.0.1 بس، يعني الجهاز ده بس. شغّله بـ --host (Vite: npm run dev -- --host)
FAIL network:  'HomeNet' نوعها Public. لو دي شبكة بيتك (أدمن): Set-NetConnectionProfile -Name 'HomeNet' -NetworkCategory Private
FAIL firewall: مفيش rule بتسمح بـ TCP 5173 على Private. (أدمن): New-NetFirewallRule -DisplayName 'Dev 5173' -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow -Profile Private
exit 1
~~~

السطر الأول بيقول بوضوح إن المشكلة في السيرفر نفسه، فمتروحش تفتح الفايروول وتفتكره هو السبب. و [[.\dev-share.ps1 -Port 5199]] (محدش سامع) طلّع [[FAIL server:   محدش سامع على 5199]].

**التجربة 2: فرع «كله تمام»** اتجرّب بـ listener و profile مزيّفين (عشان متفتحش بورت للشبكة ومتغيّرش نوعها)، على بورت 5357 اللي عليه rule ويندوز جاهزة على Private:

~~~powershell
$fakeL = [pscustomobject]@{ LocalAddress = '0.0.0.0'; LocalPort = 5357 }
$fakeP = [pscustomobject]@{ Name = 'HomeNet'; NetworkCategory = 'Private' }
.\dev-share.ps1 -Port 5357 -Listeners $fakeL -NetProfile $fakeP
~~~

~~~text الناتج (7.7 و 5.1)
OK   server:   سامع على كل الكروت
OK   network:  'HomeNet' Private
OK   firewall: Network Discovery (WSD Events-In)
افتح من الموبايل: http://192.168.1.65:5357
~~~

ونفس الحاجة على 5173 طلّعت [[FAIL firewall]] بس، لأن مفيش rule ليه.

**كل حتة مهمة:**
- **الترتيب:** السيرفر الأول، لأنه أكتر سبب شائع (Vite و Next بيسمعوا على localhost بس افتراضيًا)، ومن غيره الفحصين التانيين ملهمش لازمة.
- **[[$PSBoundParameters.ContainsKey('Listeners')]]:** بيفرّق بين «محدش بعت Listeners» و «بعت لستة فاضية»، فالاختبار يقدر يجرّب حالة «محدش سامع» كمان.
- **فلتر الفايروول:** اتعلّمنا في تمرين الفايروول إن [[Get-NetFirewallPortFilter]] من غير أدمن بيرجّع الصفوف ومعاها error واحد، فـ [[SilentlyContinue]] هنا مقصودة. وجرّبت الأول [[Get-NetFirewallPortFilter -Protocol TCP]]: رجّع ولا صف، فالفلترة بقت بـ [[Where-Object]].
- **الـ rule لازم تتحقق فيها ٤ حاجات:** شغالة، وداخلة، و Allow، وعلى Private أو Any. rule مقفولة أو على Public بس مش هتفيدك.
- **[[$__{ip}:$Port]]:** من غير الأقواس PowerShell بيفهم [[$ip:5173]] كمتغير بـ scope زي [[$env:PATH]]، ومفيش متغير بالاسم ده فبيطلع فاضي. اتجرّب: [["http://$ip:5173"]] طبع [[http://]] بس.

**الغلطة الشائعة:** تخلي الشبكة Public وتعمل rule على [[-Profile Any]] عشان «يشتغل وخلاص». كده سيرفر التطوير بقى مفتوح لكل اللي معاك في الكافيه.` },
        { lvl: 'كبير', t: R`مبدّل إعدادات الشبكة`, what: R`[[net-switch.ps1 -Profile home]] بيقرا إعدادات مسمّاة من [[profiles.json]] (مثلًا: home بـ IP ثابت و DNS معين، و auto بـ DHCP، و cloudflare بتغيير الـ DNS بس). قبل أي حاجة: بيتأكد إنه أدمن (سطر [[$IsAdmin]] الجاهز في أول مثال درس «function prompt» في الوحدة الجاية) وإلا يقف برسالة، ويحفظ الإعدادات الحالية (المشروع المتوسط)، وبعدين يطبّق، ويتأكد إن الـ gateway بيرد و [[Resolve-DnsName example.com]] بيرجّع IP، ولو فشل يرجّع الباك أب لوحده. كل خطوة في لوج بالوقت، و [[-WhatIf]] بيعدّيه لكل أمر تغيير.`, done: R`من نافذة عادية بيقف برسالة واضحة وكود غير صفر. ومع [[-WhatIf]] بيطبع كل الأوامر ومبيغيّرش حاجة. ومن أدمن [[-Profile auto]] مرتين ورا بعض الشبكة شغالة بعد الاتنين، واللوج فيه نفس الخطوات مرتين. ولو حطيت gateway غلط في الملف بيرجع للإعدادات القديمة لوحده والنت يرجع.`, sol: R`**هتشوف إيه:** من نافذة عادية بيقف برسالة وكود 2. مع [[-WhatIf]] بيكتب في اللوج كل خطوة ويطبع [[What if:]] لكل أمر، ومبيغيّرش حاجة. والتشغيل الحقيقي (أدمن) بيطبّق، ويتأكد، ويرجّع الباك أب لوحده لو الشبكة وقعت.

**الملفات:**

~~~text
net-switch\
  net-switch.ps1     السكربت
  profiles.json      الإعدادات المسمّاة
  net-switch.log     بيتعمل لوحده: سطر لكل خطوة بالوقت
  backup-*.json      بيتعمل لوحده: نسخة من الإعدادات قبل كل تشغيلة
~~~

~~~json profiles.json
{
  "home":       { "Mode": "static", "IPAddress": "192.168.1.50", "PrefixLength": 24, "Gateway": "192.168.1.1", "Dns": ["1.1.1.1", "8.8.8.8"] },
  "auto":       { "Mode": "dhcp" },
  "cloudflare": { "Mode": "dns", "Dns": ["1.1.1.1", "1.0.0.1"] }
}
~~~

~~~powershell net-switch.ps1
# net-switch.ps1: يبدّل إعدادات الشبكة من profiles.json، بباك أب ولوج ورجوع لوحده
[CmdletBinding(SupportsShouldProcess)]
param(
    [Parameter(Mandatory)][Alias('Profile')][string]$Name,   # مش $Profile: ده متغير تلقائي فيه مسار ملف البروفايل
    [string]$Config = 'profiles.json',
    [string]$Alias  = 'Wi-Fi',
    [string]$Log    = 'net-switch.log'
)
function Write-Log($m) { $line = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m"; Add-Content $Log $line -WhatIf:$false; $line }
$IsAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $IsAdmin -and -not $WhatIfPreference) { Write-Log 'STOP: التغيير محتاج Terminal أدمن (أو جرّب -WhatIf)'; exit 2 }

$all = Get-Content $Config -Raw | ConvertFrom-Json
$want = $all.$Name
if (-not $want) { Write-Log "STOP: مفيش بروفايل اسمه '$Name' (الموجود: $(($all.PSObject.Properties.Name) -join ', '))"; exit 3 }
Write-Log "=== $Name على $Alias$(if ($WhatIfPreference) { ' (WhatIf)' })"

# 1) باك أب للحالي
$ip = Get-NetIPAddress -InterfaceAlias $Alias -AddressFamily IPv4 | Select-Object -First 1
$backup = [pscustomobject]@{
    Mode = if ((Get-NetIPInterface -InterfaceAlias $Alias -AddressFamily IPv4).Dhcp -eq 'Enabled') { 'dhcp' } else { 'static' }
    IPAddress = $ip.IPAddress; PrefixLength = $ip.PrefixLength
    Gateway = (Get-NetRoute -InterfaceAlias $Alias -DestinationPrefix 0.0.0.0/0 -ErrorAction SilentlyContinue | Select-Object -First 1).NextHop
    Dns = @((Get-DnsClientServerAddress -InterfaceAlias $Alias -AddressFamily IPv4).ServerAddresses)
}
$bfile = "backup-$(Get-Date -Format 'yyyyMMdd-HHmmss').json"
$backup | ConvertTo-Json | Set-Content $bfile -Encoding utf8 -WhatIf:$false
Write-Log "backup: $($backup.Mode) $($backup.IPAddress) -> $bfile"

# 2) التطبيق: كل خطوة بتتكتب في اللوج وبتاخد -WhatIf
function Invoke-Step([string]$Text, [scriptblock]$Do) {
    Write-Log "step: $Text"
    try { & $Do }
    catch {
        if ($WhatIfPreference) { Write-Log "  (WhatIf) $($_.Exception.Message.Trim())" }
        else { throw }
    }
}
function Set-NetState($s) {
    $w = @{ WhatIf = [bool]$WhatIfPreference; Confirm = $false; ErrorAction = 'Stop' }
    $a = @{ InterfaceAlias = $Alias }
    if ($s.Mode -in 'static', 'dhcp') {
        Invoke-Step 'remove IPv4 address' { Remove-NetIPAddress @a -AddressFamily IPv4 @w }
        Invoke-Step 'remove default route' { Remove-NetRoute @a -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 @w }
    }
    if ($s.Mode -eq 'static') {
        Invoke-Step 'DHCP off' { Set-NetIPInterface @a -AddressFamily IPv4 -Dhcp Disabled @w }
        Invoke-Step "IP $($s.IPAddress)/$($s.PrefixLength) gw $($s.Gateway)" { New-NetIPAddress @a -IPAddress $s.IPAddress -PrefixLength $s.PrefixLength -DefaultGateway $s.Gateway @w | Out-Null }
    }
    if ($s.Mode -eq 'dhcp') { Invoke-Step 'DHCP on' { Set-NetIPInterface @a -AddressFamily IPv4 -Dhcp Enabled @w } }
    if ($s.Mode -eq 'dhcp' -or -not $s.Dns) { Invoke-Step 'DNS reset' { Set-DnsClientServerAddress @a -ResetServerAddresses @w } }
    else { Invoke-Step "DNS $($s.Dns -join ',')" { Set-DnsClientServerAddress @a -ServerAddresses $s.Dns @w } }
}
Set-NetState $want
if ($WhatIfPreference) { Write-Log 'WhatIf: متغيّرش حاجة'; exit 0 }

# 3) التأكد، والرجوع لو فشل
Start-Sleep 5
$gw = (Get-NetRoute -InterfaceAlias $Alias -DestinationPrefix 0.0.0.0/0 -ErrorAction SilentlyContinue | Select-Object -First 1).NextHop
$gwOk  = $gw -and (Test-Connection $gw -Count 2 -Quiet)
$dnsOk = [bool](Resolve-DnsName example.com -DnsOnly -QuickTimeout -ErrorAction SilentlyContinue)
Write-Log "check: gateway=$gw ok=$gwOk dns=$dnsOk"
if ($gwOk -and $dnsOk) { Write-Log "OK: $Name"; exit 0 }
Write-Log "FAIL: برجّع الباك أب $bfile"
Set-NetState $backup
exit 1
~~~

~~~text الناتج من نافذة عادية (7.7 و 5.1 نفس الشكل؛ العناوين اتغيّرت)
> pwsh -File .\net-switch.ps1 -Profile home; $LASTEXITCODE
2026-12-23 08:30:02 STOP: التغيير محتاج Terminal أدمن (أو جرّب -WhatIf)
2

> pwsh -File .\net-switch.ps1 -Profile home -WhatIf; $LASTEXITCODE
2026-12-23 08:30:03 === home على Wi-Fi (WhatIf)
What if: Performing the operation "New Alias" on target "Name: gip Value: Get-NetIPConfiguration".
What if: Performing the operation "New Alias" on target "Name: TNC Value: Test-NetConnection".
2026-12-23 08:30:04 backup: dhcp 192.168.1.65 -> backup-20261223-083004.json
2026-12-23 08:30:04 step: remove IPv4 address
What if: Performing operation "Remove" on Target "NetIPAddress -IPv4Address 192.168.1.65 -InterfaceIndex 13 -Store Active"
2026-12-23 08:30:04 step: remove default route
What if: Performing operation "Remove" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 13 -NextHop 192.168.1.1 -Store Active"
2026-12-23 08:30:04 step: DHCP off
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 13 -AddressFamily IPv4 -Store Active"
2026-12-23 08:30:04 step: IP 192.168.1.50/24 gw 192.168.1.1
What if: Performing operation "New" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 13 -Store Active"
What if: Performing operation "Remove" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 13 -Store Active"
2026-12-23 08:30:04   (WhatIf) Instance DefaultGateway already exists
2026-12-23 08:30:04 step: DNS 1.1.1.1,8.8.8.8
What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".
2026-12-23 08:30:04 WhatIf: متغيّرش حاجة
0

> pwsh -File .\net-switch.ps1 -Profile office -WhatIf; $LASTEXITCODE
2026-12-23 08:30:10 STOP: مفيش بروفايل اسمه 'office' (الموجود: home, auto, cloudflare)
3
~~~

و [[-Profile auto -WhatIf]] مرتين ورا بعض: نفس خطوات الـ DHCP (remove IP، remove route، DHCP on، DNS reset) في المرتين وكود 0، و [[-Profile cloudflare -WhatIf]] خطوة DNS بس. بعد ٦ تشغيلات: اللوج 29 سطر، و ٤ ملفات باك أب (التشغيلات اللي وقفت قبل الباك أب معملتش ملف)، و [[PrefixOrigin]] لسه [[Dhcp]] والـ DNS زي ما هو.

**اللي التشغيل علّمه:**
- **سطرين [[New Alias]] غريبين:** أول ما السكربت لمس [[Get-NetIPAddress]]، PowerShell حمّل موديول NetTCPIP لوحده، والموديول بيعمل aliases ([[gip]] و [[TNC]]). ولأن [[$WhatIfPreference]] بـ true، حتى إنشاء الـ alias اتعمل «على الناشف». مش ضار، بس يوريك إن [[-WhatIf]] بيوصل لحاجات انت مكنتش قاصدها.
- **[[Instance DefaultGateway already exists]] في الـ WhatIf:** نفس فخ تمرين الـ IP الثابت (المسح اللي قبله كان تجربة). عشان كده [[Invoke-Step]] بيكتبه في اللوج كـ «(WhatIf)» ويكمّل، أما في التشغيل الحقيقي [[throw]] بيوقف السكربت.

**التشغيل الحقيقي (أدمن) متجرّبش هنا** عشان هيغيّر شبكة الجهاز: الرجوع لوحده لما الـ gateway ميردش مكتوب من توثيق الأوامر ومن منطق السكربت. جرّبه انت على جهاز تجربة أو VM: حط gateway غلط في [[home]] (مثلًا [[192.168.1.254]])، والمتوقع إن اللوج يكتب [[check: ... ok=False]] وبعدين [[FAIL: برجّع الباك أب]]، والنت يرجع.

**كل حتة مهمة وليه:**
- **[[Alias('Profile')]]:** المطلوب [[-Profile home]]، بس [[$Profile]] متغير تلقائي في PowerShell (مسار ملف البروفايل). الـ parameter اسمه [[$Name]] والـ alias بيخلي [[-Profile]] يشتغل.
- **الأدمن أو [[-WhatIf]]:** الـ WhatIf مسموح من نافذة عادية لأنه مبيغيّرش حاجة، فتقدر تراجع الخطة قبل ما تفتح Terminal أدمن.
- **[[Write-Log]] بـ [[-WhatIf:$false]]:** اللوج والباك أب لازم يتكتبوا حتى في الـ WhatIf، وإلا [[SupportsShouldProcess]] كان هيمنعهم زي ما حصل في تمرين [[switch-dns]].
- **[[$w]] و [[$a]] (splatting):** نفس الـ parameters على كل أمر، و [[WhatIf = [bool]$WhatIfPreference]] صريحة لأن أوامر الشبكة في موديول ليه scope لوحده.
- **[[Set-NetState]] واحدة للتطبيق والرجوع:** الباك أب ليه نفس شكل البروفايل ([[Mode]] و [[IPAddress]] ...)، فالرجوع هو نفس الكود بقيم تانية، مش كود تاني ممكن يبقى فيه باج.
- **التأكد مرتين:** الـ gateway بيرد (الكارت والعنوان سليمين) و [[Resolve-DnsName]] بيرجّع (الـ DNS سليم). واحد من غير التاني مش كفاية.
- **أكواد الخروج:** 0 تمام، 1 فشل ورجع، 2 مش أدمن، 3 بروفايل مش موجود. سكربت تاني أو Task Scheduler يقدر يفرّق بينهم.` },
        { lvl: 'فكرة', t: R`الجهاز اللي بيعرف هو فين`, what: R`صمّم انت: الجهاز يعرف هو على أنهي شبكة (بالاسم من [[Get-NetConnectionProfile]] أو الـ gateway) ويظبط نفسه عليها: نوع الشبكة، والـ DNS، وrules سيرفر التطوير، وأي حاجة تانية بتغيّرها بإيدك كل ما تنقل من البيت للشغل للكافيه.`, done: R`على شبكتين مختلفين على الأقل، تشغيلة واحدة بتخلي الجهاز على الإعدادات اللي انت كاتبها للشبكة دي، وتشغيلها تاني على نفس الشبكة مبيغيّرش حاجة.`, ext: R`شغّلها لوحدها كل ما الشبكة تتغير (Task Scheduler بـ event)، وزوّد إشعار بالتغييرات، وخلّي الإعدادات في ملف واحد تشاركه بين أجهزتك.`, sol: R`**هتشوف إيه:** السكربت بيعرف انت فين من اسم الشبكة والـ gateway، ويقارن الحالة بإعدادات المكان، ويطبع **الفرق بس**. التشغيلة التانية على نفس الشبكة بتقول «كله مظبوط»، والشبكة المش معروفة مبيلمسهاش.

**التصميم اللي اخترته وليه:**
- **ملف [[locations.json]] واحد** فيه كل مكان: اسم الشبكة، والـ gateway، والنوع، والـ DNS، وrules سيرفر التطوير (مجموعة rules اسمها [[LabDev]] بتعملها مرة بـ [[New-NetFirewallRule -Group LabDev]]).
- **التعرف بالاسم والـ gateway مع بعض:** اسم الشبكة لوحده ممكن يتكرر (أي حد يسمّي شبكته زي شبكتك)، و [[192.168.1.1]] gateway نص البيوت. الاتنين مع بعض أصعب يتكرروا.
- **«خطة» قبل التنفيذ:** السكربت بيبني لستة أوامر للحاجات المختلفة بس. ده اللي بيخليه يتشغّل ١٠٠ مرة من غير ما يغيّر حاجة لو كله مظبوط (idempotent)، وبيخليك تشوف هيعمل إيه قبل [[-Apply]].
- **الشبكة المش معروفة = متلمسش:** الافتراضي الآمن إنها تفضل Public.

~~~powershell where-am-i.ps1
# where-am-i.ps1: اعرف انت على أنهي شبكة، وقارن بإعداداتها، وغيّر الفرق بس
param([string]$File = 'locations.json', [switch]$Apply)
$cfg   = Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1
$alias = $cfg.InterfaceAlias
$prof  = Get-NetConnectionProfile -InterfaceAlias $alias
$gw    = $cfg.IPv4DefaultGateway.NextHop
$locs  = @(Get-Content $File -Raw | ConvertFrom-Json | ForEach-Object { $_ })
# التعرف بالاسم والـ gateway مع بعض: اسم زي "Home-WiFi" ممكن يتكرر في مكان تاني، و 192.168.1.1 gateway نص البيوت
$loc = $locs | Where-Object { $_.Network -eq $prof.Name -and (-not $_.Gateway -or $_.Gateway -eq $gw) } | Select-Object -First 1
if (-not $loc) { "شبكة مش معروفة: '$($prof.Name)' gateway $gw. مش هغيّر حاجة (الأأمن تفضل Public)."; exit 0 }
"المكان: $($loc.Place) ('$($prof.Name)' على $alias)"

$plan = @()
if ($prof.NetworkCategory -ne $loc.Category) {
    $plan += "Set-NetConnectionProfile -InterfaceAlias '$alias' -NetworkCategory $($loc.Category)"
}
$dnsNow = @((Get-DnsClientServerAddress -InterfaceAlias $alias -AddressFamily IPv4).ServerAddresses | Sort-Object -Unique)
if ($loc.Dns -and (Compare-Object $dnsNow @($loc.Dns | Sort-Object -Unique))) {
    $plan += "Set-DnsClientServerAddress -InterfaceAlias '$alias' -ServerAddresses $($loc.Dns -join ',')"
}
foreach ($r in @(Get-NetFirewallRule -Group 'LabDev' -ErrorAction SilentlyContinue)) {
    $want = if ($loc.DevRules) { 'True' } else { 'False' }
    if ($r.Enabled.ToString() -ne $want) { $plan += "Set-NetFirewallRule -Name '$($r.Name)' -Enabled $want" }
}
if (-not $plan) { 'كله مظبوط على إعدادات المكان ده. مفيش تغيير.'; exit 0 }
'التغييرات المطلوبة:'; $plan | ForEach-Object { "  $_" }
if (-not $Apply) { '(ده عرض بس. شغّله بـ -Apply من Terminal أدمن)'; exit 0 }
foreach ($c in $plan) { "> $c"; Invoke-Expression $c }
~~~

~~~json locations.json
[
  { "Place": "البيت", "Network": "HomeNet",   "Gateway": "192.168.1.1", "Category": "Private", "Dns": ["1.1.1.1", "1.0.0.1"], "DevRules": true },
  { "Place": "الشغل", "Network": "Office-5G", "Gateway": "10.0.0.1",    "Category": "Private", "Dns": ["10.0.0.53"],          "DevRules": false }
]
~~~

**التجارب (نافذة عادية، 7.7 و 5.1 نفس الناتج؛ اسم الشبكة اتغيّر):**

~~~text 1) ملف البيت مطابق للحالة الحالية (Public، والـ DNS بتاع الراوتر): تشغيلتين ورا بعض
المكان: البيت ('HomeNet' على Wi-Fi)
كله مظبوط على إعدادات المكان ده. مفيش تغيير.
المكان: البيت ('HomeNet' على Wi-Fi)
كله مظبوط على إعدادات المكان ده. مفيش تغيير.
~~~

~~~text 2) ملف البيت عايز Private و Cloudflare (زي الملف اللي فوق)
المكان: البيت ('HomeNet' على Wi-Fi)
التغييرات المطلوبة:
  Set-NetConnectionProfile -InterfaceAlias 'Wi-Fi' -NetworkCategory Private
  Set-DnsClientServerAddress -InterfaceAlias 'Wi-Fi' -ServerAddresses 1.1.1.1,1.0.0.1
(ده عرض بس. شغّله بـ -Apply من Terminal أدمن)
~~~

~~~text 3) الملف فيه الشغل بس
شبكة مش معروفة: 'HomeNet' gateway 192.168.1.1. مش هغيّر حاجة (الأأمن تفضل Public).
~~~

**اللي متجرّبش:** [[-Apply]] (محتاج أدمن وهيغيّر شبكة الجهاز)، وحتة rules الـ [[LabDev]] (عمل rules محتاج أدمن، فـ [[Get-NetFirewallRule -Group LabDev]] رجّع فاضي ومفيش خطة ليها). ده من توثيق [[Set-NetConnectionProfile]] و [[Set-NetFirewallRule]]. والمتوقع بعد [[-Apply]] إن تشغيلة تانية تطبع «كله مظبوط»، وده الشرط اللي التمرين طالبه.

**كل حتة مهمة:**
- **[[Compare-Object]] على لستتين مترتبين ومن غير تكرار:** بيرجّع حاجة بس لو فيه فرق حقيقي، فـ [[192.168.1.1, 192.168.1.1]] و [[192.168.1.1]] بيتحسبوا زي بعض.
- **[[ForEach-Object { $_ }]]** بعد [[ConvertFrom-Json]]: نفس فخ 5.1 في تمرين [[net-guard]].
- **الخطة نصوص:** نفس السطر اللي بيتطبع هو اللي بيتنفّذ بـ [[Invoke-Expression]]، فاللي شفته هو اللي هيحصل.

**خليه بتاعك:** شغّله من Task Scheduler على حدث «اتوصلت بشبكة» (Event ID 10000 في [[Microsoft-Windows-NetworkProfile/Operational]]) فيظبط نفسه لوحده كل ما تنقل.` },
      ],
      items: [
        {
          cmd: "Get-NetAdapter",
          title: "كروت الشبكة: اعرضها ووقّفها وشغّلها",
          desc: R`[[Get-NetAdapter]] بيعرض كروت الشبكة اللي في جهازك (Wi-Fi و Ethernet والكروت الافتراضية)، وحالة كل واحد وسرعته والـ MAC بتاعه. و [[Restart-NetAdapter]] بيطفي الكارت ويشغّله تاني، ودي أسرع حاجة تجربها لما النت واقف والواي فاي مكتوب Connected.

الأعمدة: [[Name]] اسم الكارت اللي هتستخدمه في باقي الأوامر (زي [[Wi-Fi]] و [[Ethernet]])، و [[Status]] الحالة ([[Up]] شغال ومتوصل، و [[Disconnected]] مفيش كابل أو مش متوصل بشبكة، و [[Disabled]] متقفل)، و [[LinkSpeed]] السرعة بينك وبين الراوتر (مش سرعة النت)، و [[MacAddress]] العنوان الفيزيائي للكارت. و [[-Physical]] بيعرض الكروت الحقيقية بس، من غير الافتراضية بتاعة WSL و VPN و Hyper-V.

[[Get-NetAdapterStatistics]] بيعرض البايتات اللي اتبعتت واتستقبلت من ساعة ما الكارت اشتغل، و [[-Name "Wi-Fi"]] الكارت ده بس (علامات التنصيص لازمة لو الاسم فيه مسافة زي [["Ethernet 2"]]). [[Disable-NetAdapter]] بيقفل الكارت و [[Enable-NetAdapter]] بيرجّعه، والاتنين بيسألوك «Are you sure» افتراضيًا، و [[-Confirm:$false]] بيلغي السؤال.

العرض شغال من غير أدمن، لكن Disable و Enable و Restart محتاجين Terminal أدمن (Win+X وبعدين Terminal (Admin)). وتحذير: لو انت داخل على الجهاز من بعيد (Remote Desktop أو SSH أو PowerShell remoting)، قفل الكارت اللي انت داخل منه بيقطعك، ومش هيرجع غير لو حد قدام الجهاز. الموديول [[NetAdapter]] جاي مع ويندوز في فولدر موديولات 5.1، و PowerShell 7 بيحمّله عادي (جربته على 7.6).`,
          example: R`Get-NetAdapter
Get-NetAdapter -Physical | Select-Object Name, Status, LinkSpeed, MacAddress
Get-NetAdapterStatistics -Name "Wi-Fi" | Select-Object Name, ReceivedBytes, SentBytes
Restart-NetAdapter -Name "Wi-Fi"
Disable-NetAdapter -Name "Ethernet" -Confirm:$false
Enable-NetAdapter -Name "Ethernet"`,
          try: R`اعرف الكارت اللي انت متوصل بيه فعلًا وسرعته، وكام جيجا نزلت عليه من ساعة ما الجهاز فتح (اقسم [[ReceivedBytes]] على [[1GB]]).`,
          practice: [
            { lvl: 'سريع', t: R`اعرض الكروت الحقيقية اللي شغالة بس: [[Get-NetAdapter -Physical | Where-Object Status -eq 'Up' | Select-Object Name, LinkSpeed, MacAddress]].`, done: R`غالبًا سطر واحد: الكارت اللي انت متوصل بيه، و [[LinkSpeed]] رقم زي [[65 Mbps]] أو [[1 Gbps]]. والكارت اللي مفيهوش كابل مش ظاهر لأن حالته [[Disconnected]].`, sol: R`~~~powershell
Get-NetAdapter -Physical | Where-Object Status -eq 'Up' | Select-Object Name, LinkSpeed, MacAddress
~~~

~~~text الناتج (جهاز التجربة، 7.7 و 5.1؛ الـ MAC اتغيّر)
Name  LinkSpeed MacAddress
----  --------- ----------
Wi-Fi 130 Mbps  00-15-5D-AA-BB-01
~~~

**ليه سطر واحد بس؟** جهاز التجربة عليه كارتين حقيقيين، و [[Get-NetAdapter -Physical | Select-Object Name, Status, LinkSpeed]] بيبيّنهم:

~~~text الناتج
Name     Status       LinkSpeed
----     ------       ---------
Ethernet Disconnected 0 bps
Wi-Fi    Up           130 Mbps
~~~

كارت الـ Ethernet مفيهوش كابل، فحالته [[Disconnected]] وسرعته [[0 bps]]، والفلتر [[Status -eq 'Up']] شاله.

**كل حتة:**
- [[-Physical]]: الكروت اللي ليها هاردوير بس، من غير الكروت الافتراضية بتاعة WSL و Hyper-V و VPN (التمرين التالت بيوريك هما مين).
- [[LinkSpeed]]: السرعة اللي الكارت اتفق عليها مع الراوتر، **مش** سرعة النت. واي فاي 130 Mbps ممكن يبقى وراه نت 30 Mbps بس. سرعة النت الفعلية بتتقاس زي التمرين اللي جاي.
- [[MacAddress]]: العنوان الثابت بتاع الكارت. ده بيانات بتعرّف جهازك، فمتنشرهوش في سكرين شوت.

**الغلطة الشائعة:** [[Where-Object Status -eq Up]] بيشتغل، بس [[Where-Object Status -eq 'up ']] (بمسافة) مش هيلاقي حاجة. المقارنة في PowerShell مش حساسة لحالة الحروف، بس حساسة للمسافات.` },
            { lvl: 'تطبيق', t: R`قيس سرعة النزول دلوقتي: خد [[ReceivedBytes]] من [[Get-NetAdapterStatistics -Name "Wi-Fi"]]، واستنى بـ [[Start-Sleep 5]]، وخده تاني، واقسم الفرق على 5 وعلى [[1KB]] واطبعه بـ [[{0:N0} KB/s]].`, done: R`بيطبع رقم KB/s: قريب من الصفر والجهاز فاضي، وبيعلى بوضوح لو شغّلت فيديو أو تحميل في نفس الوقت.`, sol: R`~~~powershell
$a = (Get-NetAdapterStatistics -Name "Wi-Fi").ReceivedBytes
Start-Sleep 5
$b = (Get-NetAdapterStatistics -Name "Wi-Fi").ReceivedBytes
'{0:N0} KB/s' -f (($b - $a) / 5 / 1KB)
~~~

~~~text الناتج (الجهاز فاضي: 7.7 ثم 5.1)
3 KB/s
8 KB/s
~~~

**ليه كده:** [[ReceivedBytes]] عداد بيزيد من ساعة ما الكارت اشتغل (نوعه [[UInt64]]، يعني رقم موجب كبير). العداد نفسه مش سرعة؛ السرعة هي **الفرق** بين قراءتين مقسوم على الوقت بينهم. [[1KB]] في PowerShell = 1024، و [[{0:N0}]] بيقرّب لأقرب رقم صحيح ويحط فاصلة الآلاف.

**وانت شغّال فيديو:** الرقم بيطلع مئات أو آلاف KB/s. ولو عايزه بالـ Mbps زي مواقع قياس السرعة: [[($b - $a) * 8 / 5 / 1e6]] (الـ 8 عشان byte = 8 bit، والمواقع بتستخدم 1,000,000 مش 1MB).

**الغلطة الشائعة:** تقسم [[$b]] نفسه على 5 بدل الفرق، فيطلعلك رقم بالجيجات في الثانية. أو تكتب [[-Name "WiFi"]] من غير الشرطة، فيطلع error [[No MSFT_NetAdapterStatisticsSettingData objects found with property 'Name' equal to 'WiFi']]؛ خد الاسم بالظبط من [[Get-NetAdapter]].` },
            { lvl: 'تحدي', t: R`اعرف الكروت الافتراضية تبع إيه: [[$phys = Get-NetAdapter -Physical]]، وبعدين [[Get-NetAdapter | Where-Object Name -notin $phys.Name | Select-Object Name, InterfaceDescription, Status]]. وبعدين جرّب [[Restart-NetAdapter -Name "Wi-Fi" -WhatIf]] من نافذة عادية.`, done: R`[[(Get-NetAdapter).Count]] بيساوي عدد الحقيقية + عدد اللي طلعوا في الجدول، و [[InterfaceDescription]] بيقولك كل واحد تبع إيه (WSL أو Hyper-V أو VPN مثلًا). و [[-WhatIf]] بيطبع [[What if: Restart-NetAdapter 'Wi-Fi']] والنت مبيقطعش.`, sol: R`~~~powershell
$phys = Get-NetAdapter -Physical
Get-NetAdapter | Where-Object Name -notin $phys.Name | Select-Object Name, InterfaceDescription, Status
"all=$((Get-NetAdapter).Count) phys=$(@($phys).Count)"
Restart-NetAdapter -Name "Wi-Fi" -WhatIf
~~~

~~~text الناتج (7.7 و 5.1 نفس الكلام؛ الأسامي اتغيّرت)
Name                         InterfaceDescription                   Status
----                         --------------------                   ------
vEthernet (WSL)              Hyper-V Virtual Ethernet Adapter       Up
VPN                          Lab VPN Virtual Adapter                Up
vEthernet (Default Switch)   Hyper-V Virtual Ethernet Adapter #2    Up
Local Area Connection* 12    Microsoft Wi-Fi Direct Virtual Adapter Disconnected
Bluetooth Network Connection Bluetooth Device (Personal Area Network) Disconnected
all=7 phys=2
What if: Restart-NetAdapter 'Wi-Fi'
~~~

**اقرا الحساب:** ٧ كروت = ٢ حقيقيين + ٥ افتراضيين، يعني الشرط اتحقق. [[InterfaceDescription]] هو اللي بيقولك الكارت تبع إيه: [[Hyper-V Virtual Ethernet Adapter]] = كروت WSL و Hyper-V، و [[Wi-Fi Direct Virtual Adapter]] = الـ Mobile hotspot، والـ VPN بيعمل كارت بالاسم بتاعه.

**[[-WhatIf]] من نافذة عادية:** طبع السطر واشتغل من غير أدمن ومن غير error، لأنه مبيغيّرش حاجة أصلًا، والنت مقطعش. التشغيل الحقيقي (من غير [[-WhatIf]]) محتاج أدمن وبيقطع النت ثواني، وده من التوثيق مش من التجربة.

**الغلطة الشائعة:** [[Where-Object Name -notin $phys]] (من غير [[.Name]]) بيقارن اسم بـ object كامل، فكل الكروت تطلع «افتراضية». [[-in]] و [[-notin]] محتاجين لستة قيم من نفس النوع: [[$phys.Name]] بيطلّع لستة أسامي.` },
          ],
          flag: "danger",
          deep: {
            why: R`النت واقف والواي فاي مكتوب Connected، أو كارت الـ Ethernet مش شايف الكابل، أو محتاج الـ MAC بتاع جهازك عشان تحطه في الراوتر (حجز IP أو فلترة أجهزة). بدل ما تلف في Control Panel ← Network Connections، الأمر بيوريك كل الكروت في جدول، و [[Restart-NetAdapter]] بيعمل نفس «Disable وبعدين Enable» اللي بتعمله بالماوس.`,
            how: R`الكروت الافتراضية كتير: [[vEthernet (WSL)]] و TAP بتاع الـ VPN و Bluetooth Network Connection، وكل واحد ليه IP خاص بيه، وده سبب إن [[Get-NetIPAddress]] (درس «Get-NetIPAddress») بيطلع زحمة. [[-Physical]] أو [[Where-Object Status -eq Up]] بيوصلك للحقيقي بسرعة.

[[LinkSpeed]] في الواي فاي بيتغير كل شوية حسب الإشارة (ابعد عن الراوتر وشغّل الأمر تاني)، وفي الكابل غالبًا 1 Gbps. لو كابل بيقول 100 Mbps وانت متوقع 1 Gbps، غالبًا الكابل أو بورت الراوتر قديم.

[[Get-NetAdapterAdvancedProperty -Name "Wi-Fi"]] بيعرض إعدادات الدرايفر المتقدمة (نفس اللي في Device Manager ← Advanced)، زي Wake on Magic Packet (درس Wake-on-LAN). و [[Get-NetAdapter -Name "Wi-Fi" | Format-List *]] بيعرض كل الخصائص، منها [[InterfaceDescription]] (اسم الكارت الحقيقي، زي Intel Wi-Fi 6 AX200) و [[DriverVersion]].

[[Restart-NetAdapter]] بيقطع النت ثواني ويرجع لوحده، ولو المشكلة في الراوتر نفسه مش هيحل حاجة. الخطوة الأقوى «Network reset» من Settings، اللي بتمسح إعدادات كل الكروت وترجّعها، والمقابل من CMD في درس «netsh winsock reset» في تاب «CMD».`,
            when: R`النت مقطوع والكارت شكله متوصل، أو بعد ما الجهاز يصحى من sleep والواي فاي مش راجع، أو محتاج الـ MAC والسرعة، أو سكربت بيقفل الواي فاي لما الكابل يتوصل.`,
            mistakes: R`تقفل الكارت الوحيد وانت داخل على الجهاز من بعيد. أو تكتب اسم الكارت غلط ([[Wi-Fi]] غير [[WiFi]]، و [[Ethernet 2]] غير [[Ethernet]]، وفي ويندوز بلغة تانية الأسامي ممكن تبقى مترجمة)، فانسخ الاسم من عمود Name. أو تفتكر [[LinkSpeed]] هي سرعة النت. أو تشوف [[Disconnected]] على الـ Ethernet وانت شغال واي فاي وتفتكرها مشكلة.`
          },
          teach: R`## الأول: نصّين

أول ٣ سطور **عرض** بس، شغالين من غير أدمن ومش بيغيّروا حاجة. وآخر ٣ **تحكّم**: بيقفلوا ويشغّلوا كروت، ومحتاجين أدمن، وبيقطعوا النت. العرض اتشغّل على لابتوب ويندوز 11 في PowerShell 7.6. والتحكّم مشغّلتوش (كان هيقطع النت)، فشكله من توثيق Microsoft، ومعاه الـ error اللي بيطلع من نافذة مش أدمن.

---

## ١. [[Get-NetAdapter]]

~~~text الناتج (الـ MAC مخبّي آخره)
Name                      InterfaceDescription                 ifIndex Status       MacAddress        LinkSpeed
----                      --------------------                 ------- ------       ----------        ---------
vEthernet (WSL (Hyper-V … Hyper-V Virtual Ethernet Adapter          53 Up           00-15-5D-XX-XX-XX   10 Gbps
Ethernet                  Realtek PCIe GbE Family Controller        17 Disconnected F0-2F-74-XX-XX-XX     0 bps
Wi-Fi                     Intel(R) Wi-Fi 6 AX200 160MHz             13 Up           84-1B-77-XX-XX-XX  150 Mbps
HotspotShield Network Ad… HotspotShield TAP-Windows Adapter V9      10 Disconnected 00-FF-66-XX-XX-XX    1 Gbps
Ethernet 2                TAP-Windows Adapter V9                     9 Disconnected 00-FF-57-XX-XX-XX  100 Mbps
Bluetooth Network Connec… Bluetooth Device (Personal Area Netw…      3 Disconnected 84-1B-77-XX-XX-XX    3 Mbps
~~~

| العمود | معناه |
|---|---|
| [[Name]] | الاسم اللي بتكتبه في باقي الأوامر |
| [[InterfaceDescription]] | الكارت الحقيقي: Realtek للكابل، و Intel AX200 للواي فاي |
| [[ifIndex]] | رقم الكارت (Interface Index) |
| [[Status]] | [[Up]] شغال ومتوصل، و [[Disconnected]] مفيش كابل أو شبكة، و [[Disabled]] متقفل |
| [[MacAddress]] | العنوان الفيزيائي، ٦ بايتات بالـ hex، ثابت على الكارت |
| [[LinkSpeed]] | السرعة **بينك وبين الراوتر**، مش سرعة النت |

لاحظ الحاجات اللي بتلخبط:

- [[Ethernet]] بـ [[Disconnected]] و [[0 bps]]: مفيش كابل متوصل، وده طبيعي وانت على الواي فاي.
- [[vEthernet (WSL ...)]] بـ [[10 Gbps]]: كارت وهمي جوه الجهاز بين ويندوز و WSL، فالسرعة رقم نظري.
- الواي فاي [[150 Mbps]]: ده اتفاق الكارت مع الراوتر دلوقتي، وبيتغير لو بعدت أو قربت (في الدرس ده من قبل طلع 130).
- الأسامي الطويلة مقصوصة بـ [[…]] لأن الجدول ملوش مكان.

---

## ٢. [[Get-NetAdapter -Physical | Select-Object Name, Status, LinkSpeed, MacAddress]]

[[-Physical]] الكروت اللي ليها هاردوير حقيقي بس، و [[Select-Object]] ٤ أعمدة:

~~~text الناتج
Name     Status       LinkSpeed MacAddress
----     ------       --------- ----------
Ethernet Disconnected 0 bps     F0-2F-74-XX-XX-XX
Wi-Fi    Up           150 Mbps  84-1B-77-XX-XX-XX
~~~

٦ كروت بقوا ٢: الكابل والواي فاي.

---

## ٣. [[Get-NetAdapterStatistics -Name "Wi-Fi" | Select-Object Name, ReceivedBytes, SentBytes]]

[[-Name "Wi-Fi"]] الكارت ده بس، وعلامات التنصيص هنا مش لازمة بس بتحمي لو الاسم فيه مسافة زي [["Ethernet 2"]].

~~~text الناتج
Name  ReceivedBytes SentBytes
----  ------------- ---------
Wi-Fi     351470055  64953528
~~~

[[ReceivedBytes]] اللي نزل و [[SentBytes]] اللي اترفع، **بالبايت**، من ساعة ما الكارت اشتغل آخر مرة. ولو قسمت على [[1GB]] (PowerShell فاهمها رقم = 1073741824):

~~~powershell
[math]::Round((Get-NetAdapterStatistics -Name "Wi-Fi").ReceivedBytes / 1GB, 2)
~~~

~~~text الناتج
0.33
~~~

يعني حوالي ثلث جيجا نزل. [[[math]::Round(..., 2)]] قرّب لرقمين بعد العلامة.

---

## ٤. التحكّم (أدمن)

| السطر | بيعمل إيه |
|---|---|
| [[Restart-NetAdapter -Name "Wi-Fi"]] | يطفي الكارت ويشغّله. النت بيقطع ثواني |
| [[Disable-NetAdapter -Name "Ethernet" -Confirm:$false]] | يقفل الكارت |
| [[Enable-NetAdapter -Name "Ethernet"]] | يرجّعه |

### [[-Confirm:$false]]

Disable و Enable افتراضيًا بيسألوك «Are you sure you want to perform this action?» وتكتب Y. و [[-Confirm:$false]] معناها «متسألش». النقطتين [[:]] بتلزق القيمة [[$false]] في الـ switch (زي ما تقول -Confirm = لأ).

### [[-WhatIf]]: جرّب من غير ما تعمل

أي أمر بيغيّر حاجة تقدر تزوّد عليه [[-WhatIf]] فيقولك هيعمل إيه من غير ما يعمله:

~~~powershell
Restart-NetAdapter -Name "Wi-Fi" -WhatIf
~~~

~~~text الناتج
What if: Restart-NetAdapter 'Wi-Fi'
~~~

ومن نافذة مش أدمن، [[Restart-NetAdapter -Name "Ethernet"]] طلع:

~~~text الناتج
Access is denied.
~~~

يعني لازم Terminal (Admin): Win+X وبعدين Terminal (Admin).

---

## الحل (solCode)

~~~powershell
Get-NetAdapter | Where-Object Status -eq Up | Select-Object Name, LinkSpeed
~~~

[[Where-Object Status -eq Up]]: سيب الكروت اللي [[Status]] بتاعها [[Up]] بس ([[-eq]] = يساوي).

~~~text الناتج
Name                               LinkSpeed
----                               ---------
vEthernet (WSL (Hyper-V firewall)) 10 Gbps
Wi-Fi                              150 Mbps
~~~

الأول وهمي، فاللي انت متوصل بيه فعلًا الواي فاي. والسطر التاني في الـ solCode هو قسمة الـ [[1GB]] اللي فوق.

---

## على الأنظمة التانية

| | ويندوز | لينكس | الماك |
|---|---|---|---|
| الكروت | [[Get-NetAdapter]] | [[ip link]] | [[ifconfig]] |
| اقفل وشغّل | [[Disable-NetAdapter]] / [[Enable-NetAdapter]] | [[sudo ip link set wlan0 down]] / [[up]] | [[sudo ifconfig en0 down]] / [[up]] |

(لينكس والماك من الـ docs.)

## الخلاصة

~~~text
Name         الاسم اللي هتكتبه في كل الأوامر
Status Up    متوصل
LinkSpeed    للراوتر بس، مش سرعة النت
-Physical    من غير الكروت الوهمية
-WhatIf      شوف هيحصل إيه قبل ما يحصل
~~~`,
          lines: [
            R`[[Get-NetAdapter]] بيعرض كل كروت الشبكة: [[Name]] الاسم اللي هتستخدمه في باقي الأوامر (زي Wi-Fi أو Ethernet)، و [[InterfaceDescription]] اسم الكارت الحقيقي، و [[Status]] (Up متوصل، Disconnected مفيش كابل أو شبكة، Disabled متقفل)، و [[LinkSpeed]] و [[MacAddress]]. القراية مش محتاجة أدمن.`,
            R`[[-Physical]] بيشيل الكروت الوهمية (زي vEthernet بتاع WSL و Docker، وكروت الـ VPN) ويسيب الحقيقية بس، و [[Select-Object]] بيختار ٤ أعمدة: الاسم والحالة والسرعة والـ MAC. ده أسرع رد على «الواي فاي متوصل ولا لأ، وبسرعة كام؟».`,
            R`[[Get-NetAdapterStatistics]] بيعدّ البايتات من ساعة ما الكارت اشتغل: [[ReceivedBytes]] اللي نزل و [[SentBytes]] اللي اترفع. و [[-Name "Wi-Fi"]] لازم يطابق Name من أول سطر بالظبط، وإلا بيطلع error إنه ملقاش الكارت.`,
            R`[[Restart-NetAdapter]] بيطفي الكارت ويشغّله تاني، زي ما تقفل الواي فاي وترجّعه من الإعدادات، وده بيحل مشاكل كتير لما النت يعلّق. محتاج نافذة أدمن، والنت هيقطع ثواني، فمتعملهوش على جهاز انت متوصل بيه عن بعد.`,
            R`[[Disable-NetAdapter]] بيقفل الكارت لحد ما تشغّله تاني بنفسك. [[-Confirm:$false]] بيلغي سؤال التأكيد اللي بيطلع افتراضيًا، فمفيد في سكربت. محتاج أدمن، ولو ده الكارت الوحيد اللي انت متوصل بيه هتفصل نفسك عن النت.`,
            R`[[Enable-NetAdapter]] بيرجّع الكارت يشتغل، وده عكس السطر اللي قبله. محتاج أدمن برضه، وبعدها الكارت بياخد ثواني لحد ما يتوصل ويجيب IP، فلو [[Get-NetAdapter]] لسه بيقول Disconnected استنى شوية.`,
          ],
          sol: R`جربت أوامر العرض على لابتوب ويندوز 11 Home من غير أدمن. [[Get-NetAdapter]] طلع 6 كروت: [[Ethernet]] حالته [[Disconnected]] و [[0 bps]]، و [[Wi-Fi]] حالته [[Up]] و [[130 Mbps]]، وكروت افتراضية زي [[vEthernet (WSL (Hyper-V firewall))]] بـ [[10 Gbps]] واتنين TAP بتوع VPN و [[Bluetooth Network Connection]]. و [[-Physical]] قصّرهم لاتنين بس: Ethernet و Wi-Fi. والـ MAC بيظهر بالشكل [[84-1B-77-XX-XX-XX]] (خبّيت آخر 3 بايتات).

والحل في الـ solCode: [[Where-Object Status -eq Up]] طلع [[Wi-Fi]] و [[vEthernet (WSL (Hyper-V firewall))]]، والتاني ده افتراضي فالحقيقي هو الواي فاي. والقسمة طلعت [[4.96]] يعني حوالي 5 جيجا نزلت من ساعة ما الكارت اشتغل. (مقفلتش ولا عملت restart لأي كارت وأنا بكتب الدرس، عشان كان هيقطع النت.)`,
          solCode: R`Get-NetAdapter | Where-Object Status -eq Up | Select-Object Name, LinkSpeed
[math]::Round((Get-NetAdapterStatistics -Name "Wi-Fi").ReceivedBytes / 1GB, 2)`
        },
        {
          cmd: "New-NetIPAddress (static IP)",
          title: "IP ثابت لجهازك (والرجوع لـ DHCP)",
          desc: R`الراوتر بيدّي كل جهاز IP أوتوماتيك بالـ DHCP، والـ IP ده ممكن يتغير. [[New-NetIPAddress]] بيحط IP ثابت على كارت معين، فجهاز زي سيرفر في البيت أو جهاز بتوصل له من بعيد يفضل على نفس العنوان. والجزء التاني من المثال بيرجّع الكارت لـ DHCP.

[[$if = "Ethernet"]] اسم الكارت (من درس Get-NetAdapter). [[Set-NetIPInterface -Dhcp Disabled]] بيقفل الـ DHCP على الكارت ده. وبعدين [[Remove-NetIPAddress]] و [[Remove-NetRoute]] بيشيلوا أي عنوان و gateway قديم فاضلين من الـ DHCP، عشان New-NetIPAddress ميرفضش ويقولك إنهم موجودين: [[-AddressFamily IPv4]] عشان ميلمسش IPv6، و [[-DestinationPrefix 0.0.0.0/0]] الـ default route (الطريق لأي حاجة بره الشبكة)، و [[-Confirm:$false]] من غير أسئلة، و [[-ErrorAction SilentlyContinue]] متطلّعش error لو مفيش حاجة تتمسح.

[[-IPAddress 192.168.1.50]] العنوان الجديد، و [[-PrefixLength 24]] حجم الشبكة: 24 يعني الـ subnet mask هو 255.255.255.0، يعني أول 3 أرقام للشبكة والرقم الأخير للجهاز. و [[-DefaultGateway 192.168.1.1]] الراوتر، ولازم يبقى في نفس الشبكة. و [[Set-DnsClientServerAddress]] بيحدد الـ DNS (الدرس الجاي)، لأن من غير DHCP محدش هيدّيك DNS. وفي الرجوع: نفس المسح، وبعدين [[-Dhcp Enabled]] و [[-ResetServerAddresses]] يرجّعوا العنوان والـ DNS من الراوتر.

اختار العنوان صح: في نفس الشبكة (لو الراوتر 192.168.1.1 يبقى 192.168.1.x)، وبره المدى اللي الراوتر بيوزّع منه (بتلاقيه في صفحة الراوتر تحت DHCP، زي 192.168.1.100 لـ 192.168.1.199)، وإلا الراوتر ممكن يدّي نفس العنوان لموبايل ويحصل «IP conflict». والأحسن من ده كله غالبًا «DHCP reservation» من صفحة الراوتر: بتربط الـ MAC بتاع الجهاز بعنوان ثابت، والجهاز نفسه يفضل DHCP.

كله محتاج Terminal أدمن، والأوامر ويندوز بس (5.1 و 7). وتحذير: لو بتغيّر الكارت اللي انت داخل منه من بعيد، الاتصال هيتقطع، ولو العنوان غلط مش هتعرف ترجع. والمقابل من CMD في درس «netsh interface ip set address» في تاب «CMD».`,
          example: R`$if = "Ethernet"
Set-NetIPInterface -InterfaceAlias $if -Dhcp Disabled
Remove-NetIPAddress -InterfaceAlias $if -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
Remove-NetRoute -InterfaceAlias $if -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false -ErrorAction SilentlyContinue
New-NetIPAddress -InterfaceAlias $if -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1
Set-DnsClientServerAddress -InterfaceAlias $if -ServerAddresses 1.1.1.1, 8.8.8.8
Get-NetIPConfiguration -InterfaceAlias $if
# الرجوع لـ DHCP:
Remove-NetIPAddress -InterfaceAlias $if -AddressFamily IPv4 -Confirm:$false
Remove-NetRoute -InterfaceAlias $if -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false
Set-NetIPInterface -InterfaceAlias $if -Dhcp Enabled
Set-DnsClientServerAddress -InterfaceAlias $if -ResetServerAddresses`,
          try: R`قبل ما تغيّر أي حاجة: اعرف عنوانك الحالي جاي منين ([[Get-NetIPAddress -InterfaceAlias "Wi-Fi" -AddressFamily IPv4]] وبص على [[PrefixOrigin]])، والـ DHCP شغال ولا لأ، واتأكد إن العنوان اللي ناوي عليه محدش واخده بـ [[Test-Connection 192.168.1.50 -Count 1 -Quiet]].`,
          practice: [
            { lvl: 'سريع', t: R`اعرف كل عنوان جاي منين: [[Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength, PrefixOrigin]].`, done: R`الكارت اللي انت متوصل بيه [[PrefixOrigin]] بتاعه [[Dhcp]]، و [[Loopback Pseudo-Interface 1]] بيبقى [[WellKnown]] بـ PrefixLength 8، والكروت اللي مش متوصلة غالبًا عنوانها 169.254.x.x بـ 16. ولو حطيت IP ثابت بعد كده هيتكتب [[Manual]].`, sol: R`~~~powershell
Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress, PrefixLength, PrefixOrigin
~~~

~~~text الناتج (7.7 و 5.1؛ الأسامي والعناوين اتغيّرت)
InterfaceAlias               IPAddress       PrefixLength PrefixOrigin
--------------               ---------       ------------ ------------
Bluetooth Network Connection 169.254.67.179            16    WellKnown
vEthernet (WSL)              172.20.48.1               20       Manual
vEthernet (Default Switch)   172.22.16.1               24       Manual
Local Area Connection* 2     169.254.188.78            16    WellKnown
VPN                          10.8.0.2                  24       Manual
Ethernet                     169.254.116.191           16    WellKnown
Wi-Fi                        192.168.1.65              24         Dhcp
Local Area Connection* 12    169.254.174.20            16    WellKnown
Loopback Pseudo-Interface 1  127.0.0.1                  8    WellKnown
~~~

**اقرا الأعمدة:**
- [[Dhcp]]: الراوتر هو اللي ادّى العنوان. ده الواي فاي، الكارت الوحيد المتوصل فعلًا.
- [[Manual]]: العنوان اتكتب ثابت. هنا مش انت اللي كتبته؛ برامج WSL و Hyper-V والـ VPN هي اللي حطّته على كروتها الافتراضية. فـ Manual معناها «ثابت مش من DHCP»، مش «حد كتبه بإيده النهارده».
- [[WellKnown]] على [[127.0.0.1]] بـ 8: الـ loopback، معروف من غير ما حد يدّيه.
- [[WellKnown]] على [[169.254.x.x]] بـ 16: كارت مش متوصل أو DHCP مردش عليه، فويندوز ادّى نفسه عنوان عشوائي من المدى ده (اسمه APIPA). لو الواي فاي نفسه طلع 169.254 يبقى الراوتر مش بيدّيك عنوان، ودي أول علامة في أي مشكلة نت.

**الغلطة الشائعة:** تفتكر إن [[Manual]] على كارت WSL مشكلة وتحاول تخليه DHCP. سيبه؛ ده طبيعي.` },
            { lvl: 'تطبيق', t: R`قبل أي تغيير خد باك أب: سكربت [[save-net.ps1]] بيكتب في [[net-backup.json]] اسم الكارت والـ IP والـ PrefixLength والـ gateway والـ DNS، وحالة الـ DHCP من [[(Get-NetIPInterface -InterfaceAlias "Wi-Fi" -AddressFamily IPv4).Dhcp]]، بـ [[ConvertTo-Json]].`, done: R`[[Get-Content net-backup.json -Raw | ConvertFrom-Json]] بيرجّع الست قيم. ولو كتبت [[Dhcp]] زي ما هو هتلاقيه في الملف رقم ([[1]]) مش [[Enabled]]، لأن [[ConvertTo-Json]] بيحوّل الـ enum لرقم (اتجرّب في 7.7 و 5.1)، فاكتبه [[.Dhcp.ToString()]] عشان الملف يتقري.`, sol: R`~~~powershell save-net.ps1
# save-net.ps1
$if = 'Wi-Fi'
$cfg = Get-NetIPConfiguration -InterfaceAlias $if
$ip  = Get-NetIPAddress -InterfaceAlias $if -AddressFamily IPv4 | Select-Object -First 1
[pscustomobject]@{
    Alias        = $if
    IPAddress    = $ip.IPAddress
    PrefixLength = $ip.PrefixLength
    Gateway      = $cfg.IPv4DefaultGateway.NextHop
    Dns          = @((Get-DnsClientServerAddress -InterfaceAlias $if -AddressFamily IPv4).ServerAddresses)
    Dhcp         = (Get-NetIPInterface -InterfaceAlias $if -AddressFamily IPv4).Dhcp.ToString()
} | ConvertTo-Json | Set-Content net-backup.json -Encoding utf8
~~~

~~~text الناتج: Get-Content net-backup.json -Raw ثم | ConvertFrom-Json (7.7؛ العناوين اتغيّرت)
{
  "Alias": "Wi-Fi",
  "IPAddress": "192.168.1.65",
  "PrefixLength": 24,
  "Gateway": "192.168.1.1",
  "Dns": [
    "192.168.1.1",
    "192.168.1.1"
  ],
  "Dhcp": "Enabled"
}

Alias        : Wi-Fi
IPAddress    : 192.168.1.65
PrefixLength : 24
Gateway      : 192.168.1.1
Dns          : {192.168.1.1, 192.168.1.1}
Dhcp         : Enabled
~~~

في 5.1 نفس القيم، بس الـ JSON بمسافات أوسع ([["Alias":  "Wi-Fi"]]): ده شكل [[ConvertTo-Json]] القديم، والقراية بترجّع نفس الحاجة.

**الفخ اللي التمرين بيقصده (اتجرّب في 7.7 و 5.1):**

~~~powershell
[pscustomobject]@{ Dhcp = (Get-NetIPInterface -InterfaceAlias 'Wi-Fi' -AddressFamily IPv4).Dhcp } | ConvertTo-Json -Compress
~~~

~~~text الناتج
{"Dhcp":1}
~~~

[[Dhcp]] نوعه enum (اختيارات بأسامي، وجواها أرقام: Disabled = 0 و Enabled = 1)، و [[ConvertTo-Json]] بيكتب الرقم. [[.ToString()]] بيحوّله للاسم قبل الحفظ، فالملف يتقري بالعين وسكربت الاسترجاع يقارن بـ [[-eq 'Enabled']].

**ليه [[@( )]] حوالين الـ DNS:** لو فيه سيرفر واحد بس، من غيرها يتحفظ نص مش لستة، والسكربت اللي بيقرا بعدين يتلخبط.

**ملحوظة على الناتج:** نفس عنوان الـ DNS متكرر مرتين، لأن الراوتر بيبعته كأساسي واحتياطي. مش غلط في السكربت.` },
            { lvl: 'تحدي', t: R`جرّب كود الدرس «على الناشف» من نافذة عادية (مش أدمن): حط اسم كارتك وزوّد [[-WhatIf]] على كل سطر بيغيّر ([[Set-NetIPInterface]] و [[Remove-NetIPAddress]] و [[Remove-NetRoute]] و [[New-NetIPAddress]] و [[Set-DnsClientServerAddress]])، واقرا كل سطر [[What if:]].`, done: R`كل أمر بيطبع [[What if:]] بالعملية اللي كان هيعملها (مثلًا [[Performing operation "Remove" on Target "NetIPAddress -IPv4Address ..."]])، و [[Set-NetIPInterface]] من غير [[-AddressFamily]] بيطبع سطرين (IPv4 و IPv6). و [[New-NetIPAddress]] ممكن يقول [[Instance DefaultGateway already exists]] لأن [[-WhatIf]] ممسحش الـ gateway القديم فعلًا. وبعدها [[PrefixOrigin]] لسه [[Dhcp]] والنت شغال.`, sol: R`~~~powershell
$if = 'Wi-Fi'
Set-NetIPInterface -InterfaceAlias $if -Dhcp Disabled -WhatIf
Remove-NetIPAddress -InterfaceAlias $if -AddressFamily IPv4 -Confirm:$false -WhatIf
Remove-NetRoute -InterfaceAlias $if -AddressFamily IPv4 -DestinationPrefix 0.0.0.0/0 -Confirm:$false -WhatIf
New-NetIPAddress -InterfaceAlias $if -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1 -WhatIf
Set-DnsClientServerAddress -InterfaceAlias $if -ServerAddresses 1.1.1.1, 8.8.8.8 -WhatIf
Get-NetIPAddress -InterfaceAlias $if -AddressFamily IPv4 | Select-Object IPAddress, PrefixOrigin
~~~

~~~text الناتج (7.7 من نافذة عادية؛ العناوين اتغيّرت)
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 13 -AddressFamily IPv6 -Store Active"
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 13 -AddressFamily IPv4 -Store Active"
What if: Performing operation "Remove" on Target "NetIPAddress -IPv4Address 192.168.1.65 -InterfaceIndex 13 -Store Active"
What if: Performing operation "Remove" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 13 -NextHop 192.168.1.1 -Store Active"
What if: Performing operation "New" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 13 -Store Active"
What if: Performing operation "Remove" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 13 -Store Active"
New-NetIPAddress: Instance DefaultGateway already exists
What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".

What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".

IPAddress    PrefixOrigin
---------    ------------
192.168.1.65         Dhcp
~~~

5.1 طلّع نفس السطور (IPv4 قبل IPv6 في أول أمر)، والـ error بشكله القديم [[New-NetIPAddress : Instance DefaultGateway already exists]] ومعاه [[Windows System Error 87]].

**اقرا كل سطر:**
- [[Set-NetIPInterface]] سطرين: من غير [[-AddressFamily IPv4]] الأمر بيمسك الكارت على IPv4 و IPv6 مع بعض. في السكربت الحقيقي حط [[-AddressFamily IPv4]] عشان متلمسش IPv6.
- [[Remove-NetIPAddress]] بيقولك العنوان اللي كان هيمسحه بالظبط ورقم الكارت ([[InterfaceIndex 13]]).
- [[New-NetIPAddress]]: سطر New وبعده سطر Remove (ده الأمر بيجرّب ويرجّع)، وبعدين error. السبب إن المسح اللي قبله كان «على الناشف»، فالـ gateway القديم لسه موجود فعلًا. يعني الـ error ده **متوقع في الـ WhatIf** ومش هيحصل في التشغيل الحقيقي لو اتمسح الأول، وده بالظبط ليه الدرس بيمسح قبل ما يضيف.
- [[Set-DnsClientServerAddress]] بيطبع رسالته مرتين (مرة لكل اختيار جوّاه).
- السطر الأخير: [[PrefixOrigin]] لسه [[Dhcp]]، يعني ولا حاجة اتغيّرت والنت شغال.

**الغلطة الشائعة:** تنسى [[-WhatIf]] على سطر واحد من الخمسة وانت أدمن، فالجهاز يتقطع من النت في النص. من نافذة عادية مفيش خطر، لأن أي تغيير حقيقي بيقع بـ [[Access is denied]].` },
          ],
          flag: "danger",
          deep: {
            why: R`جهاز في البيت شغال سيرفر (ملفات، أو Home Assistant، أو جهاز بتعمله Remote)، أو طابعة، أو جهاز بتحطه في port forwarding: لازم عنوانه ميتغيرش، وإلا كل حاجة بتشاور عليه تقع لما الراوتر يدّيه عنوان جديد بعد restart.`,
            how: R`[[New-NetIPAddress]] بيكتب العنوان في مكانين: الإعدادات اللي شغالة دلوقتي، والإعدادات المحفوظة اللي بترجع بعد الـ restart. والتوثيق بيقول إنه لو الكارت عليه DHCP بيقفله لوحده، بس لو فيه gateway قديم موجود بيطلع error إن الـ gateway موجود، وعشان كده المسح الأول.

الإعداد ده على الكارت نفسه مش على شبكة واي فاي معينة. فلو حطيت IP ثابت على الواي فاي في لابتوب، وروحت الشغل أو كافيه شبكته 10.0.0.x، النت مش هيشتغل لحد ما ترجّع DHCP. عشان كده الـ IP الثابت مناسب لجهاز ثابت على الكابل، واللابتوب الأحسن له DHCP reservation.

[[-PrefixLength]] أرقام تانية: 16 يعني 255.255.0.0 (أول رقمين للشبكة)، و 8 يعني 255.0.0.0. شوف رقم شبكتك الحالي من [[Get-NetIPAddress]] (عمود PrefixLength) وحط زيه.

[[Get-NetIPInterface]] بيعرض حالة الـ DHCP لكل كارت ([[Dhcp Enabled]] أو [[Disabled]])، و [[PrefixOrigin]] في Get-NetIPAddress بيقولك العنوان جاي منين: [[Dhcp]] أو [[Manual]]. ولو العنوان بيبدأ بـ 169.254 يبقى الجهاز مخدش عنوان من DHCP ولا عنده ثابت.`,
            when: R`جهاز ثابت في البيت أو المكتب لازم عنوانه ميتغيرش ومينفعش تعمله reservation في الراوتر، أو شبكة صغيرة من غير راوتر (جهازين متوصلين بكابل مباشرة)، أو بتجرب حاجة في lab.`,
            mistakes: R`تختار عنوان جوه مدى الـ DHCP فيحصل conflict بعد أيام. أو تنسى الـ DNS فالـ ping على IP شغال والمواقع مش بتفتح. أو تكتب gateway في شبكة تانية فيطلع error. أو تحط IP ثابت على واي فاي لابتوب وتنساه. أو تشغّله من SSH على الكارت اللي انت داخل منه. أو في الرجوع تعمل [[-Dhcp Enabled]] بس من غير ما تمسح العنوان والـ gateway الثابتين، فيفضلوا جنب اللي جاي من الـ DHCP.`
          },
          teach: R`## الأول: الخطة

المثال جزئين: **تحط IP ثابت** (٧ سطور)، و**ترجع لـ DHCP** (٤ سطور). الـ DHCP هو اللي الراوتر بيدّي بيه كل جهاز عنوان أوتوماتيك، فعشان تحط عنوان بنفسك لازم: تقفل الـ DHCP، وتشيل العنوان القديم، وتحط الجديد، وتحط DNS.

مغيّرتش عنوان الجهاز وأنا بكتب الدرس (كان هيقطع النت). اللي تحت: أوامر عرض اتشغّلت فعلًا، وأوامر التغيير اتشغّلت بـ [[-WhatIf]] (بيقولك هيعمل إيه من غير ما يعمله)، والباقي من توثيق Microsoft لموديول NetTCPIP. كله ويندوز 11، PowerShell 7.6.

---

## قبل أي حاجة: الحالة دلوقتي

~~~powershell
Get-NetIPAddress -InterfaceAlias "Wi-Fi" -AddressFamily IPv4 | Select-Object IPAddress, PrefixLength, PrefixOrigin
~~~

~~~text الناتج
IPAddress    : 192.168.1.65
PrefixLength : 24
PrefixOrigin : Dhcp
~~~

[[PrefixOrigin : Dhcp]] يعني العنوان جاي من الراوتر. وبعد الـ IP الثابت المفروض تبقى [[Manual]].

---

## ١. [[$if = "Ethernet"]]

اسم الكارت في متغير، عشان تكتبه مرة واحدة. ونسميه [[$if]] (اختصار interface). الاسم لازم يبقى زي عمود [[Name]] في [[Get-NetAdapter]] بالظبط.

## ٢. [[Set-NetIPInterface -InterfaceAlias $if -Dhcp Disabled]]

بيقفل الـ DHCP على الكارت. وبـ [[-WhatIf]] على كارت Ethernet:

~~~text الناتج
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 17 -AddressFamily IPv4 -Store Active"
What if: Performing operation "Set" on Target "NetIPInterface -InterfaceIndex 17 -AddressFamily IPv6 -Store Active"
~~~

لاحظ إنه هيغيّر **IPv4 و IPv6 الاتنين** لأننا مكتبناش [[-AddressFamily]]. ولو عايز IPv4 بس زوّد [[-AddressFamily IPv4]].

## ٣. [[Remove-NetIPAddress ... -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue]]

بيمسح أي عنوان IPv4 قديم على الكارت.

| الحتة | ليه |
|---|---|
| [[-AddressFamily IPv4]] | متلمسش عناوين IPv6 |
| [[-Confirm:$false]] | متسألنيش «Are you sure» |
| [[-ErrorAction SilentlyContinue]] | لو مفيش عنوان، متطلّعش error |

من غير السطر ده، لو فيه عنوان قديم متساب، [[New-NetIPAddress]] ممكن يرفض. ولما مفيش حاجة تتمسح بيطلع error زي ده (جبته بـ [[Get-NetIPAddress]] على عنوان مش موجود، و Remove بيدوّر بنفس الطريقة)، و [[SilentlyContinue]] بيخفيه:

~~~text الناتج
No matching MSFT_NetIPAddress objects found by CIM query ...
~~~

## ٤. [[Remove-NetRoute ... -DestinationPrefix 0.0.0.0/0 ...]]

بيمسح الـ **gateway القديم**. الـ gateway متخزن كـ route لـ [[0.0.0.0/0]] (أي عنوان، يعني النت). بـ [[-WhatIf]] على الواي فاي:

~~~text الناتج
What if: Performing operation "Remove" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 13 -NextHop 192.168.1.1 -Store Active"
~~~

## ٥. [[New-NetIPAddress -InterfaceAlias $if -IPAddress 192.168.1.50 -PrefixLength 24 -DefaultGateway 192.168.1.1]]

القلب:

| الحتة | معناها |
|---|---|
| [[-IPAddress 192.168.1.50]] | العنوان الجديد |
| [[-PrefixLength 24]] | حجم الشبكة (تحت) |
| [[-DefaultGateway 192.168.1.1]] | الراوتر |

### [[-PrefixLength 24]] يعني إيه؟

العنوان ٤ أرقام، كل رقم ٨ bits، يعني ٣٢ bit. و 24 معناها «أول 24 bit للشبكة، والباقي (8) للجهاز»:

~~~text PrefixLength 24
192 . 168 . 1   .   50
 شبكة (24 bit)      جهاز (8 bit)
subnet mask:  255.255.255.0
~~~

فكل الأجهزة في الشبكة دي بتبدأ بـ 192.168.1، وفيه مكان لحوالي 254 جهاز (1 لـ 254). وعشان كده الـ gateway لازم يبدأ بنفس الـ 3 أرقام.

### بـ [[-WhatIf]]

~~~text الناتج
What if: Performing operation "New" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 17 -Store Active"
What if: Performing operation "New" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 17 -NextHop 192.168.1.1 -Store Active"
What if: Performing operation "New" on Target "NetIPAddress -IPv4Address 192.168.1.50 -InterfaceIndex 17 -Store Persistent"
What if: Performing operation "New" on Target "NetRoute -DestinationPrefix 0.0.0.0/0 -InterfaceIndex 17 -NextHop 192.168.1.1 -Store Persistent"
~~~

أمر واحد = ٤ حاجات: العنوان والـ route، وكل واحد في مكانين: [[Active]] (الشغال دلوقتي) و [[Persistent]] (المحفوظ اللي بيرجع بعد restart). و [[-DefaultGateway]] هو اللي عمل الـ route لـ [[0.0.0.0/0]].

## ٦. [[Set-DnsClientServerAddress -InterfaceAlias $if -ServerAddresses 1.1.1.1, 8.8.8.8]]

من غير DHCP محدش هيدّيك DNS، فبتحدده بنفسك (الدرس الجاي): Cloudflare و Google، والفاصلة بتعمل لستة.

## ٧. [[Get-NetIPConfiguration -InterfaceAlias $if]]

اتأكد: [[IPv4Address]] المفروض 192.168.1.50، و [[IPv4DefaultGateway]] 192.168.1.1، و [[DNSServer]] العنوانين.

---

## الرجوع لـ DHCP

| السطر | بيعمل إيه |
|---|---|
| [[Remove-NetIPAddress ...]] | امسح العنوان الثابت (من غير SilentlyContinue: لازم يبقى موجود) |
| [[Remove-NetRoute ...]] | امسح الـ gateway الثابت |
| [[Set-NetIPInterface ... -Dhcp Enabled]] | شغّل الـ DHCP |
| [[Set-DnsClientServerAddress ... -ResetServerAddresses]] | ارجع للـ DNS اللي جاي من الراوتر |

ليه تمسح الأول؟ لأن [[-Dhcp Enabled]] لوحده مش بيشيل العنوان والـ gateway الثابتين، فيفضلوا جنب اللي جاي من الراوتر.

---

## ملخص الخطوات

| الخطوة | الأمر | ليه |
|---|---|---|
| ١ | [[Set-NetIPInterface -Dhcp Disabled]] | اقفل الأوتوماتيك |
| ٢ | [[Remove-NetIPAddress]] | شيل العنوان القديم |
| ٣ | [[Remove-NetRoute]] | شيل الـ gateway القديم |
| ٤ | [[New-NetIPAddress]] | العنوان + الشبكة + الـ gateway |
| ٥ | [[Set-DnsClientServerAddress]] | DNS بإيدك |
| ٦ | [[Get-NetIPConfiguration]] | اتأكد |

> كل ده محتاج Terminal أدمن. ومن غير أدمن أي أمر تغيير بيطلع [[Access is denied.]]

## على الأنظمة التانية

على أوبونتو السيرفر الإعداد في ملف YAML جوه [[/etc/netplan/]] وبعدين [[sudo netplan apply]]، وعلى الماك [[networksetup -setmanual]]، ومن CMD في ويندوز [[netsh interface ip set address]] (درس في تاب «CMD»). (لينكس والماك من الـ docs.)

## الخلاصة

~~~text
PrefixLength 24   =  255.255.255.0   أول 3 أرقام للشبكة
اختار عنوان        في نفس الشبكة، وبره مدى الـ DHCP بتاع الراوتر
الثابت             Active + Persistent، يعني بيفضل بعد restart
الرجوع             امسح، وبعدين -Dhcp Enabled و -ResetServerAddresses
~~~`,
          lines: [
            "اسم الكارت في متغير.",
            "اقفل الـ DHCP على الكارت ده.",
            "امسح أي عنوان IPv4 قديم عليه، ومن غير error لو مفيش.",
            "امسح الـ gateway القديم (الـ default route).",
            "حط العنوان الثابت، و 24 يعني 255.255.255.0، والراوتر gateway.",
            "حدد الـ DNS بنفسك، لأن مفيش DHCP يدّيه.",
            "اتأكد: العنوان والـ gateway والـ DNS.",
            "الرجوع: امسح العنوان الثابت.",
            "وامسح الـ gateway الثابت.",
            "شغّل الـ DHCP تاني.",
            "ورجّع الـ DNS اللي جاي من الراوتر."
          ],
          sol: R`جربت أوامر العرض بس. [[Get-NetIPAddress -InterfaceAlias "Wi-Fi" -AddressFamily IPv4]] طلع [[IPAddress 192.168.1.2]] و [[PrefixLength 24]] و [[PrefixOrigin Dhcp]]، يعني العنوان جاي من الراوتر. و [[Get-NetIPInterface -InterfaceAlias "Wi-Fi" -AddressFamily IPv4]] طلع [[Dhcp Enabled]]. و [[Test-Connection 192.168.1.50 -Count 1 -Quiet]] رجع [[False]]، يعني محدش رد على العنوان ده (بس ممكن جهاز موجود ومقفول أو بيتجاهل الـ ping، فبص كمان على قايمة الأجهزة في صفحة الراوتر).

مغيّرتش العنوان على الجهاز وأنا بكتب الدرس، عشان ده كان هيقطع النت. شكل الأوامر من توثيق Microsoft لموديول NetTCPIP، وبعد New-NetIPAddress المفروض [[Get-NetIPConfiguration]] يطلع العنوان الجديد و [[IPv4DefaultGateway]] بالراوتر، و [[Get-NetIPAddress]] يطلع [[PrefixOrigin Manual]].`
        },
        {
          cmd: "Set-DnsClientServerAddress",
          title: "غيّر الـ DNS لـ 1.1.1.1 أو 8.8.8.8",
          desc: R`الـ DNS هو اللي بيحوّل أسامي المواقع لعناوين (درس Resolve-DnsName)، وجهازك بياخده من الراوتر، وغالبًا ده DNS مزوّد النت. [[Set-DnsClientServerAddress]] بيغيّره لسيرفرات انت تختارها على كارت معين، زي 1.1.1.1 (Cloudflare) أو 8.8.8.8 (Google)، و [[-ResetServerAddresses]] بيرجّعه للي جاي من الراوتر.

[[Get-DnsClientServerAddress]] بيعرض الـ DNS الحالي لكل كارت، و [[-AddressFamily IPv4]] من غير IPv6. و [[-InterfaceAlias "Wi-Fi"]] الكارت اللي هتغيّره. و [[-ServerAddresses]] لستة عناوين مفصولة بفاصلة: الأول الأساسي واللي بعده احتياطي، وينفع تحط IPv4 و IPv6 في نفس اللستة: [[2606:4700:4700::1111]] هو 1.1.1.1 بتاع IPv6، و [[2001:4860:4860::8888]] بتاع Google. لو شبكتك فيها IPv6 ومحطتلوش DNS، الجهاز ممكن يكمّل يسأل الراوتر عن طريق IPv6.

[[Clear-DnsClientCache]] بيمسح الردود القديمة المحفوظة عشان التغيير يبان على طول، و [[Resolve-DnsName example.com -Type A]] بيتأكد إن الأسامي لسه بتتحل. و [[Get-DnsClientDohServerAddress -ServerAddress 1.1.1.1]] بيوريك إن ويندوز يعرف عنوان DNS over HTTPS للسيرفر ده (تحت).

DNS over HTTPS (DoH): الـ DNS العادي بيمشي على الشبكة مكشوف، فأي حد في السكة (زي مزوّد النت) يشوف انت بتسأل عن أنهي مواقع. DoH بيشفّر السؤال، وويندوز 11 بيدعمه للسيرفرات المعروفة زي 1.1.1.1 و 8.8.8.8 و 9.9.9.9. أسهل تفعيل من Settings ← Network & internet ← الكارت ← DNS server assignment ← Edit ← DNS over HTTPS. والمتصفحات زي Chrome و Firefox فيها DoH خاص بيها كمان.

التغيير محتاج Terminal أدمن والعرض لأ، والأوامر ويندوز بس (5.1 و 7). ولو حطيت IP ثابت (الدرس اللي فات) لازم تحدد DNS بنفسك.`,
          example: R`Get-DnsClientServerAddress -AddressFamily IPv4
Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses 1.1.1.1, 8.8.8.8, 2606:4700:4700::1111, 2001:4860:4860::8888
Clear-DnsClientCache
Resolve-DnsName example.com -Type A
Get-DnsClientDohServerAddress -ServerAddress 1.1.1.1
Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ResetServerAddresses`,
          try: R`اعرف الـ DNS اللي جهازك بيستخدمه دلوقتي على IPv4 و IPv6 ([[Get-DnsClientServerAddress -InterfaceAlias "Wi-Fi"]])، وهل هو عنوان الراوتر ولا سيرفر عام.`,
          practice: [
            { lvl: 'سريع', t: R`قيس السيرفر بتاعك مقابل 1.1.1.1: [[(Measure-Command { Resolve-DnsName example.com -DnsOnly }).TotalMilliseconds]] وبعدين نفس السطر بـ [[-Server 1.1.1.1]]، وكرّر كل واحد ٣ مرات.`, done: R`عندك ٦ أرقام بالملي ثانية، وتقدر تقول أنهي سيرفر أسرع عندك بالأرقام مش بالإحساس. ولو الأرقام كلها حوالين ١٠–١٢ ألف، دي مش سرعة: ده timeout، والسؤال مرجعش أصلًا (شيل [[-ErrorAction]] وهتشوف الرسالة).`, sol: R`~~~powershell
foreach ($k in 1..3) { 'mine    ' + [int](Measure-Command { Resolve-DnsName example.com -DnsOnly -ErrorAction SilentlyContinue }).TotalMilliseconds }
foreach ($k in 1..3) { '1.1.1.1 ' + [int](Measure-Command { Resolve-DnsName example.com -DnsOnly -Server 1.1.1.1 -ErrorAction SilentlyContinue }).TotalMilliseconds }
~~~

~~~text الناتج على جهاز التجربة (7.7؛ في 5.1 بين 7000 و 11000)
mine    12413
mine    12032
mine    12034
1.1.1.1 12062
1.1.1.1 12043
1.1.1.1 12053
~~~

**اقرا الأرقام قبل ما تقارن:** ٦ أرقام كلهم حوالين ١٢ ثانية ومن غير [[-ErrorAction SilentlyContinue]] كل سطر كان بيطبع [[This operation returned because the timeout period expired]]. يعني ده مش «سيرفر أسرع من التاني»: ده **timeout**، والسؤال مرجعش أصلًا. جهاز التجربة كان عليه VPN بيمسك ترافيك الـ DNS، فالقياس كشف مشكلة بدل ما يقيس سرعة. وده فايدة القياس بالأرقام: الإحساس كان هيقول «النت بطيء شوية».

**على شبكة سليمة** الأرقام بتبقى عشرات الملي ثانية، وتقارن كده: لو المتوسط بتاع واحد أقل بوضوح في التلات مرات يبقى هو الأسرع عندك. أول مرة لسيرفرك ممكن تبقى أبطأ لأن السيرفر نفسه (الراوتر غالبًا) لسه بيسأل اللي فوقه ويخزّن. و [[-Server]] بيسأل السيرفر ده مباشرة من غير كاش ويندوز.

**ليه [[Measure-Command]]:** بيشغّل البلوك ويرجّع الوقت بس (مش الناتج)، و [[[int]]] بيشيل الكسور.

**الغلطة الشائعة:** تقيس مرة واحدة وتحكم. رقم واحد ممكن يبقى صدفة (الشبكة كانت مشغولة)، فالتلات مرات بتوريك لو الرقم ثابت.` },
            { lvl: 'تطبيق', t: R`سكربت [[dns-check.ps1]] بيعدّي على كل سيرفر DNS في [[(Get-DnsClientServerAddress -AddressFamily IPv4).ServerAddresses]] ويسأله مباشرة: [[$r = Resolve-DnsName example.com -Server $s -DnsOnly -QuickTimeout -ErrorAction SilentlyContinue]]، ويطبع OK لو [[$r]] فيه حاجة و FAIL لو فاضي. وزوّد 127.0.0.1 للستة كسيرفر غلط.`, done: R`كل سيرفر ليه سطر، والسيرفرات الشغالة OK، و 127.0.0.1 (مفيش DNS عليه) بيطلع FAIL في أقل من ثانية، والسكربت بيكمّل للآخر من غير ولا سطر أحمر.`, sol: R`~~~powershell dns-check.ps1
# dns-check.ps1
$servers = @((Get-DnsClientServerAddress -AddressFamily IPv4).ServerAddresses | Sort-Object -Unique) + '127.0.0.1'
foreach ($s in $servers) {
    $t = Measure-Command { $r = Resolve-DnsName example.com -Server $s -DnsOnly -QuickTimeout -ErrorAction SilentlyContinue }
    $state = if ($r) { 'OK  ' } else { 'FAIL' }
    '{0} {1,-16} {2,5} ms' -f $state, $s, [int]$t.TotalMilliseconds
}
~~~

~~~text الناتج (5.1 على جهاز التجربة؛ العناوين اتغيّرت)
FAIL 192.168.1.1       7031 ms
OK   8.8.8.8           6006 ms
FAIL 127.0.0.1            1 ms
~~~

في 7.7 في نفس الدقيقة [[8.8.8.8]] كمان طلع FAIL بعد 7 ثواني. ده نفس الـ VPN بتاع التمرين اللي فات، والسكربت عمل شغله: عرّفك إن الراوتر مبيردش، وإن 8.8.8.8 بيرد ساعات.

**كل حتة:**
- [[Sort-Object -Unique]]: نفس السيرفر بيتكرر (أساسي واحتياطي، وعلى أكتر من كارت)، فبنسأله مرة واحدة.
- [[+ '127.0.0.1']]: سيرفر غلط عمدًا عشان تشوف شكل الـ FAIL. مفيش DNS على جهازك، فالرد «مفيش حد هنا» بيرجع فورًا (1 ms) مش بعد timeout.
- [[-QuickTimeout]]: بيقصّر الانتظار بدل ما كل سيرفر واقف ياخد ١٢ ثانية.
- [[-ErrorAction SilentlyContinue]] + [[if ($r)]]: الفشل بيبقى «مفيش ناتج» بدل سطر أحمر، فالسكربت بيكمّل للآخر.
- [[{1,-16}]] في [[-f]]: عرض ١٦ حرف من الشمال، فالأعمدة متراصّة.

**الغلطة الشائعة:** تحط [[$r = ...]] برّه [[Measure-Command]] وتشغّل الأمر مرتين (مرة للوقت ومرة للناتج). جوّه البلوك المتغير بيتحط في نفس الـ scope، فمرة واحدة كفاية.` },
            { lvl: 'تحدي', t: R`سكربت [[switch-dns.ps1]] بياخد [[-To]] قيمته Cloudflare أو Google أو Auto: بيحفظ الـ DNS الحالي في JSON الأول، وبعدين يغيّر ([[-ResetServerAddresses]] لـ Auto)، ويمسح الكاش، ويتأكد بـ [[Resolve-DnsName example.com]]، ولو فشل يرجّع القديم من الـ JSON لوحده. وكل أمر تغيير بياخد [[-WhatIf]] لو السكربت اتشغّل بيه.`, done: R`من نافذة عادية [[-WhatIf]] بيطبع [[What if: Microsoft DNS Client settings will be changed as requested.]] ومفيش حاجة اتغيرت. ومن Terminal أدمن بعد [[-To Cloudflare]] [[Get-DnsClientServerAddress]] بيبين 1.1.1.1، وبعد [[-To Auto]] بيرجع اللي كان، وملف الباك أب موجود. (التغيير الحقيقي محتاج أدمن ومتجرّبش هنا، فده من الدرس والـ docs.)`, sol: R`~~~powershell switch-dns.ps1
# switch-dns.ps1
[CmdletBinding(SupportsShouldProcess)]
param([Parameter(Mandatory)][ValidateSet('Cloudflare', 'Google', 'Auto')][string]$To, [string]$Alias = 'Wi-Fi', [string]$Backup = 'dns-backup.json')
$servers = @{ Cloudflare = '1.1.1.1', '1.0.0.1'; Google = '8.8.8.8', '8.8.4.4' }
$old = @((Get-DnsClientServerAddress -InterfaceAlias $Alias -AddressFamily IPv4).ServerAddresses)
[pscustomobject]@{ Alias = $Alias; Servers = $old; Saved = (Get-Date).ToString('s') } | ConvertTo-Json | Set-Content $Backup -Encoding utf8
"Backup: $($old -join ', ') -> $Backup"
if ($To -eq 'Auto') { Set-DnsClientServerAddress -InterfaceAlias $Alias -ResetServerAddresses -WhatIf:$WhatIfPreference }
else { Set-DnsClientServerAddress -InterfaceAlias $Alias -ServerAddresses $servers[$To] -WhatIf:$WhatIfPreference }
if ($WhatIfPreference) { 'WhatIf: nothing changed'; return }
Clear-DnsClientCache
if (Resolve-DnsName example.com -DnsOnly -QuickTimeout -ErrorAction SilentlyContinue) { "OK: $To" }
else {
    Write-Warning "DNS failed after switching to $To, restoring backup"
    $b = Get-Content $Backup -Raw | ConvertFrom-Json
    if ($b.Servers) { Set-DnsClientServerAddress -InterfaceAlias $Alias -ServerAddresses $b.Servers } else { Set-DnsClientServerAddress -InterfaceAlias $Alias -ResetServerAddresses }
    exit 1
}
~~~

~~~text الناتج: .\switch-dns.ps1 -To Cloudflare -WhatIf (نافذة عادية، 7.7 و 5.1)
What if: Performing the operation "Set Content" on target "Path: C:\Users\student\lab\dns-backup.json".
What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".

What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".

Backup: 192.168.1.1, 192.168.1.1 -> dns-backup.json
WhatIf: nothing changed
~~~

و [[-To Auto -WhatIf]] طلّع نفس الشكل، وبعدها [[Get-DnsClientServerAddress]] لسه بيبين نفس السيرفرات.

**حاجتين اتعلّمتهم من التشغيل:**
- **[[Set-Content]] كمان اتعمل WhatIf:** [[SupportsShouldProcess]] بيخلي [[$WhatIfPreference]] بـ true جوه السكربت كله، فحتى ملف الباك أب ماتكتبش. لو عايز الباك أب يتكتب دايمًا زوّد [[-WhatIf:$false]] على سطر [[Set-Content]] (المشروع الكبير بيعمل كده).
- **[[-WhatIf:$WhatIfPreference]] صريح على أوامر الشبكة:** أوامر [[Set-DnsClientServerAddress]] وأخواتها functions جوه موديول ليه scope لوحده، فمتعتمدش إن التفضيل هيوصلها لوحده. السطر الصريح بيضمن.

**التشغيل الحقيقي** (من غير [[-WhatIf]]) محتاج Terminal أدمن، ومتجرّبش هنا: ده من الدرس ومن توثيق [[Set-DnsClientServerAddress]]. المتوقع بعد [[-To Cloudflare]] إن [[Get-DnsClientServerAddress -InterfaceAlias Wi-Fi]] يبين [[1.1.1.1, 1.0.0.1]]، وبعد [[-To Auto]] يرجع اللي الراوتر بيدّيه.

**ليه الترتيب ده:** باك أب ← تغيير ← مسح الكاش ([[Clear-DnsClientCache]]، عشان الاختبار ميجاوبش من الكاش القديم) ← اختبار ← رجوع لوحده لو فشل. والسطر [[if ($b.Servers)]]: لو الباك أب فاضي يبقى الكارت كان على Auto، فالرجوع يبقى [[-ResetServerAddresses]] مش لستة فاضية.` },
          ],
          flag: "danger",
          deep: {
            why: R`DNS مزوّد النت ممكن يبقى بطيء أو بيقع، أو بيحجب مواقع، أو عايز DNS بيفلتر الإعلانات أو المواقع المؤذية لجهاز في البيت (Cloudflare فيه 1.1.1.3 بيمنع المحتوى اللي مش للأطفال). وأحيانًا بتشخّص «الموقع مش بيفتح» وعايز تشيل الراوتر من الحسبة.`,
            how: R`الـ DNS اللي بتحطه بالأمر ده ثابت (static): بيكسب على اللي جاي من الـ DHCP لحد ما تعمل Reset. ومحفوظ على الكارت، فاللابتوب هيفضل بنفس الـ DNS في أي شبكة يتوصل بيها. ده غالبًا كويس، بس شبكات الفنادق والمطارات اللي بتطلب «صفحة تسجيل دخول» ساعات بتعتمد على الـ DNS بتاعها، فالصفحة دي ممكن متظهرش.

ويندوز بيسأل أول سيرفر في اللستة، ولو مردش في وقت معين بيروح للي بعده. و [[-Validate]] بيتأكد إن العناوين بترد كـ DNS قبل ما يحطها. و [[Get-DnsClientCache]] بيعرض الردود اللي ويندوز حافظها.

التغيير بيأثر على كل البرامج، ما عدا اللي عاملة DNS خاص بيها: متصفح فيه DoH مفعّل، أو VPN بيحط DNS بتاعه وهو شغال.`,
            when: R`المواقع بطيئة في الفتح أو بتفشل أحيانًا والنت نفسه شغال، أو عايز فلترة على جهاز واحد، أو بتشخّص مشكلة DNS، أو حطيت IP ثابت.`,
            mistakes: R`تحط DNS لـ IPv4 بس وتنسى IPv6، فالجهاز يكمّل يسأل الراوتر. أو تختبر من غير [[Clear-DnsClientCache]] فتشوف الرد القديم وتفتكر التغيير مشتغلش. أو تحط DNS داخلي بتاع شغل أو VPN وتنساه، فلما تتنقل شبكة المواقع تقف. أو تغيّر الكارت الغلط (الـ DNS بيتحط لكل كارت لوحده).`
          },
          teach: R`## الأول: الـ DNS متظبط على كل كارت لوحده

كل كارت شبكة عنده لستة سيرفرات DNS يسألهم. المثال: اعرض اللستة، غيّرها، امسح الكاش، اتأكد إن الأسامي بتتحل، وشوف ويندوز يعرف DoH ولا لأ، وبعدين رجّع. العرض اتشغّل فعلًا على ويندوز 11 في PowerShell 7.6، والتغيير اتشغّل بـ [[-WhatIf]] بس.

---

## ١. [[Get-DnsClientServerAddress -AddressFamily IPv4]]

~~~text الناتج
InterfaceAlias               Interface Address ServerAddresses
                             Index     Family
--------------               --------- ------- ---------------
Ethernet 2                           9 IPv4    {8.8.8.8, 8.8.4.4}
Ethernet                            17 IPv4    {}
Wi-Fi                               13 IPv4    {8.8.8.8, 8.8.4.4, 192.168.1.1}
Loopback Pseudo-Interface 1          1 IPv4    {}
...
~~~

[[ServerAddresses]] اللستة بين [[{ }]]، بالترتيب. على الواي فاي: [[8.8.8.8]] الأول (Google)، وبعده [[8.8.4.4]] (Google التاني)، وبعده [[192.168.1.1]] الراوتر. و [[{}]] فاضية يعني الكارت ده ملوش DNS (مش متوصل).

ومن غير [[-AddressFamily]] بيطلع IPv6 كمان:

~~~powershell
Get-DnsClientServerAddress -InterfaceAlias "Wi-Fi"
~~~

~~~text الناتج
InterfaceAlias  Interface Address ServerAddresses
                Index     Family
--------------  --------- ------- ---------------
Wi-Fi                  13 IPv4    {8.8.8.8, 8.8.4.4, 192.168.1.1}
Wi-Fi                  13 IPv6    {fe80::1, fe80::1}
~~~

سطر IPv6 فيه [[fe80::1]] = الراوتر. يعني أي سؤال بيطلع على IPv6 بيروح للراوتر مش لـ Google. وده سبب إن المثال بيحط عناوين IPv6 كمان.

---

## ٢. [[Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses ...]]

| الحتة | معناها |
|---|---|
| [[-InterfaceAlias "Wi-Fi"]] | الكارت اللي هتغيّره |
| [[-ServerAddresses]] | اللستة الجديدة، مفصولة بفاصلة، والترتيب هو الأولوية |
| [[1.1.1.1]] | Cloudflare على IPv4 |
| [[8.8.8.8]] | Google على IPv4 |
| [[2606:4700:4700::1111]] | Cloudflare على IPv6 |
| [[2001:4860:4860::8888]] | Google على IPv6 |

### [[::]] في عناوين IPv6

عنوان IPv6 ٨ مجموعات hex بينهم [[:]]. و [[::]] اختصار لـ «كذا مجموعة كلها صفر». فـ [[2606:4700:4700::1111]] هو [[2606:4700:4700:0:0:0:0:1111]].

بـ [[-WhatIf]]:

~~~text الناتج
What if: Microsoft DNS Client settings will be changed as requested.
This will affect name resolutions on the adapter "Wi-Fi".
~~~

---

## ٣. [[Clear-DnsClientCache]]

الردود القديمة متخزنة لحد ما الـ TTL بتاعها يخلص (درس Resolve-DnsName). المسح بيخلي التغيير يبان على طول. مبيطبعش حاجة لما ينجح.

## ٤. [[Resolve-DnsName example.com -Type A]]

اتأكد إن الأسامي لسه بتتحل بعد التغيير:

~~~text الناتج
Name          Type   TTL   Section    IPAddress
----          ----   ---   -------    ---------
example.com   A      239   Answer     172.66.147.243
example.com   A      239   Answer     104.20.23.154
~~~

لو رجع [[DNS name does not exist]] أو timeout على موقع أكيد موجود، يبقى العناوين اللي حطيتها غلط.

## ٥. [[Get-DnsClientDohServerAddress -ServerAddress 1.1.1.1]]

**DoH** = DNS over HTTPS: السؤال بيتبعت مشفّر جوه HTTPS بدل ما يمشي مكشوف. الأمر بيسأل: ويندوز يعرف عنوان DoH لـ 1.1.1.1؟

~~~text الناتج
ServerAddress      : 1.1.1.1
AllowFallbackToUdp : False
AutoUpgrade        : False
DohTemplate        : https://cloudflare-dns.com/dns-query
~~~

| الخانة | معناها |
|---|---|
| [[DohTemplate]] | اللينك اللي هيتكلم معاه بالـ HTTPS |
| [[AutoUpgrade]] | False: لسه مش بيستخدم DoH لوحده، لازم تفعّله (من Settings) |
| [[AllowFallbackToUdp]] | False: لو DoH فشل، ميرجعش للـ DNS العادي المكشوف |

## ٦. [[-ResetServerAddresses]]

يرجّع اللستة للي جاي من الراوتر بالـ DHCP، ويمسح اللي انت حطيته.

---

## ملخص

| الأمر | أدمن؟ |
|---|---|
| [[Get-DnsClientServerAddress]] | لأ، القراية متاحة لأي يوزر |
| [[Set-DnsClientServerAddress -ServerAddresses]] | أيوه، لأنه بيغيّر إعدادات الكارت |
| [[Clear-DnsClientCache]] | لأ (جربته من نافذة عادية) |
| [[Resolve-DnsName]] | لأ، ده سؤال للـ DNS بس |
| [[Get-DnsClientDohServerAddress]] | لأ، بيقرا الإعداد بس |
| [[-ResetServerAddresses]] | أيوه، لأنه بيغيّر الإعداد برضه |

## على الأنظمة التانية

على أوبونتو [[resolvectl status]] بيعرض الـ DNS لكل كارت، والتغيير في netplan. وعلى الماك [[networksetup -getdnsservers Wi-Fi]] و [[-setdnsservers]]. (من الـ docs.)

## الخلاصة

~~~text
كل كارت ليه DNS لوحده، ولكل كارت IPv4 و IPv6
الترتيب = الأولوية
حط IPv6 كمان، وإلا الأسئلة على IPv6 تروح للراوتر
Clear-DnsClientCache بعد أي تغيير
~~~`,
          lines: [
            "الـ DNS الحالي لكل كارت (IPv4 بس).",
            "حط Cloudflare و Google، بعناوين IPv4 و IPv6 (أدمن).",
            "امسح الردود القديمة المحفوظة (أدمن).",
            "اتأكد إن الأسامي بتتحل.",
            "ويندوز يعرف عنوان DoH للسيرفر ده؟",
            "رجّع الـ DNS اللي جاي من الراوتر."
          ],
          sol: R`جربت العرض: [[Get-DnsClientServerAddress -InterfaceAlias "Wi-Fi"]] طلع سطرين: [[IPv4 {94.140.14.15, 94.140.15.16}]] ودي مش الراوتر، دي سيرفرات AdGuard DNS متحطوطة يدوي على الكارت، و [[IPv6 {fe80::1}]] وده عنوان الراوتر على IPv6. يعني بالظبط الغلطة اللي في «غلطات شائعة»: IPv4 بيروح لـ AdGuard، بس أي سؤال بيطلع على IPv6 بيروح للراوتر. وكارت [[Ethernet 2]] (VPN) كان عليه [[{8.8.8.8, 8.8.4.4}]].

و [[Resolve-DnsName example.com -Type A]] طلع سطرين [[A 300 Answer]] بعنوانين، و [[Get-DnsClientDohServerAddress -ServerAddress 1.1.1.1]] طلع [[DohTemplate : https://cloudflare-dns.com/dns-query]]، يعني ويندوز جاهز يكلّم 1.1.1.1 بالـ DoH لو فعّلته. (مغيّرتش الـ DNS على الجهاز وأنا بكتب الدرس.)`
        },
        {
          cmd: "New-NetFirewallRule",
          title: "افتح بورت في الفايروول (أو امنع برنامج من النت)",
          desc: R`فايروول ويندوز بيقفل أي اتصال جاي من بره لجهازك، إلا اللي ليه rule بتسمح بيه. [[New-NetFirewallRule]] بيعمل rule جديدة: تفتح بورت عشان موبايلك يفتح سيرفر التطوير (Vite على 5173 أو Next على 3000)، أو تمنع برنامج إنه يكلّم النت خالص.

[[-DisplayName]] اسم يظهر في القايمة، فاختار اسم واضح عشان تلاقيه وتمسحه بعدين. [[-Direction Inbound]] اتصالات داخلة لجهازك و [[Outbound]] خارجة منه. [[-Protocol TCP]] والبورتات على جهازك في [[-LocalPort 5173, 3000]] (فاصلة بين أكتر من واحد). [[-Action Allow]] اسمح و [[Block]] امنع. و [[-Profile Private]] الـ rule تشتغل بس لما الشبكة متعلّمة Private (البيت)، مش Public (الكافيه)، ودي أهم حتة. و [[-Program]] بدل البورت: الـ rule تمسك البرنامج ده بمساره الكامل.

[[Get-NetFirewallProfile]] بيعرض البروفايلات التلاتة (Domain و Private و Public) والفايروول شغال في كل واحد ولا لأ. و [[Get-NetFirewallRule -DisplayName "dev*"]] الـ rules اللي اسمها بيبدأ بـ dev (النجمة wildcard)، و [[Get-NetFirewallPortFilter]] بيطلّع البورتات اللي فيها. [[Disable-NetFirewallRule]] بيوقفها من غير ما يمسحها، و [[Remove-NetFirewallRule]] بيمسحها.

الإنشاء والتعديل محتاج Terminal أدمن والعرض لأ. الموديول [[NetSecurity]] جاي مع ويندوز وشغال في 5.1 و 7 (جربت العرض على 7.6). الشكل بالماوس في درس «wf.msc» في تاب «اختصارات النظام»، ومن CMD في درس «netsh advfirewall firewall» في تاب «CMD». وقبل الفايروول، السيرفر نفسه لازم يسمع على الشبكة مش على localhost بس (درس «--host و Network URL» في تاب «Node»).`,
          example: R`Get-NetFirewallProfile | Select-Object Name, Enabled
New-NetFirewallRule -DisplayName "dev server" -Direction Inbound -Protocol TCP -LocalPort 5173, 3000 -Action Allow -Profile Private
New-NetFirewallRule -DisplayName "block someapp" -Direction Outbound -Program "C:\Program Files\SomeApp\app.exe" -Action Block
Get-NetFirewallRule -DisplayName "dev*" | Get-NetFirewallPortFilter | Select-Object Protocol, LocalPort
Disable-NetFirewallRule -DisplayName "dev server"
Remove-NetFirewallRule -DisplayName "dev server"`,
          try: R`اعرف كام rule بتسمح بالدخول لجهازك وانت على شبكة عامة ([[Public]] أو [[Any]])، ودوّر فيهم على node و python.`,
          practice: [
            { lvl: 'سريع', t: R`من نافذة عادية: [[Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction]].`, done: R`٣ سطور: Domain و Private و Public، و [[Enabled]] بـ True في التلاتة على جهاز سليم، و [[DefaultInboundAction]] غالبًا [[NotConfigured]] (يعني ماشي على الافتراضي بتاع ويندوز: امنع الداخل).`, sol: R`~~~powershell
Get-NetFirewallProfile | Select-Object Name, Enabled, DefaultInboundAction
~~~

~~~text الناتج (7.7 و 5.1)
Name    Enabled DefaultInboundAction
----    ------- --------------------
Domain     True        NotConfigured
Private    True        NotConfigured
Public     True        NotConfigured
~~~

**المعنى:** الفايروول شغال على التلات بروفايلات، و [[NotConfigured]] معناها «محدش غيّر الافتراضي»، والافتراضي في ويندوز امنع أي اتصال داخل ملوش rule. فلو شفت [[Allow]] هنا من غير ما تكون انت اللي حطيته، ده يستاهل تسأل عنه.

**كل بروفايل إمتى:** Domain لما الجهاز في شبكة شركة عليها domain، و Private لشبكة البيت اللي انت معلّمها موثوقة، و Public لأي شبكة تانية (والجهاز ده كان على Public). التمرين بتاع [[Set-NetConnectionProfile]] بيربط ده بشبكتك.

**الغلطة الشائعة:** تقرا [[Enabled : True]] على Domain بس وتفتكر إنك محمي، وانت أصلًا على Public. البروفايل اللي يفرق هو بتاع شبكتك دلوقتي.` },
            { lvl: 'تطبيق', t: R`وزّع الـ rules اللي بتسمح بالدخول وشغالة على البروفايلات: [[Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True | Group-Object { $_.Profile.ToString() } | Sort-Object Count -Descending | Select-Object Count, Name]].`, done: R`جدول فيه أسامي زي [[Any]] و [[Public]] و [[Domain, Private]] وعدد كل واحد، ومجموع العمود [[Count]] بيساوي [[(Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True).Count]]. وكله اشتغل من غير أدمن.`, sol: R`~~~powershell
$rules = Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True
$rules | Group-Object { $_.Profile.ToString() } | Sort-Object Count -Descending | Select-Object Count, Name
"total $(@($rules).Count)"
~~~

~~~text الناتج (نافذة عادية، 7.7 و 5.1 نفس الأرقام)
Count Name
----- ----
  134 Any
   74 Public
   28 Domain, Private
   21 Private
   11 Domain, Private, Public
    9 Domain
    4 Private, Public
total 281
~~~

134 + 74 + 28 + 21 + 11 + 9 + 4 = 281، نفس الإجمالي. والأرقام عندك هتختلف حسب البرامج المتسطّبة.

**ليه [[{ $_.Profile.ToString() }]] مش [[Group-Object Profile]]:** [[Profile]] نوعه enum من نوع flags (أكتر من اختيار في قيمة واحدة)، و [[.ToString()]] بيطلّع الأسامي مفصولة بفاصلة زي [[Domain, Private]]، فكل تركيبة بتبقى مجموعة واضحة. و [[Any]] معناها التلاتة.

**اللي تستفيده:** [[Public]] لوحده 74 rule بتسمح بالدخول؛ كتير منهم برامج سألتك «Allow access?» مرة ودوست Allow. ده سبب كويس تراجعهم بـ [[Select-Object DisplayName]].

**الغلطة الشائعة:** تنسى [[-Enabled True]] فتعدّ rules مقفولة مبتعملش حاجة، أو تنسى [[-Action Allow]] فتخلط rules المنع بالسماح.` },
            { lvl: 'تحدي', t: R`اعرف مين فاتح بورت معين (22 مثلًا). جرّب الأول [[Get-NetFirewallPortFilter]] لوحده من نافذة عادية، وبعدين الطريقة اللي بتشتغل: [[$pf = Get-NetFirewallRule -Direction Inbound -Enabled True | Get-NetFirewallPortFilter | Where-Object LocalPort -eq '22']] وبعدين [[$pf | Get-NetFirewallRule | Select-Object DisplayName, Profile]]، وقيس الوقت بـ [[Measure-Command]].`, done: R`[[Get-NetFirewallPortFilter]] لوحده بيرجّع صفوف كتير (لكل الـ rules) ومعاها error واحد [[Access is denied]] على الجزء المش مسموحلك تشوفه (ومع [[-ErrorAction Stop]] مبترجعش ولا صف)، والطريقة التانية بتشتغل من غير أدمن وبترجّع اسم الـ rule (أو مفيش ناتج لو محدش فاتح البورت). وهتلاقيها بطيئة (ثواني كتير، لأنها بتسأل عن كل rule لوحدها)، فلو هتسأل كذا سؤال خزّن ناتج [[Get-NetFirewallPortFilter]] في متغير مرة واحدة.`, sol: R`~~~powershell
# 1) لوحده
$all = Get-NetFirewallPortFilter -ErrorVariable ev -ErrorAction SilentlyContinue
"rows $(@($all).Count), errors $(@($ev).Count): $($ev[0].Exception.Message)"

# 2) الطريقة اللي التمرين بيطلبها، بالوقت
$t = Measure-Command {
    $pf = Get-NetFirewallRule -Direction Inbound -Enabled True | Get-NetFirewallPortFilter | Where-Object LocalPort -eq '22'
}
"seconds: $([int]$t.TotalSeconds), matches: $(@($pf).Count)"
$pf | Get-NetFirewallRule | Select-Object DisplayName, Profile
~~~

~~~text الناتج (نافذة عادية، 7.7 و 5.1 تقريبًا نفس الأرقام)
rows 592, errors 1: Access is denied.
seconds: 33, matches: 0
~~~

**اللي التجربة طلّعته (مختلف عن اللي كنا متوقعينه):** [[Get-NetFirewallPortFilter]] لوحده من غير أدمن **مش بيفشل كله**: بيرجّع 592 فلتر (لكل الـ rules، داخل وخارج) ومعاهم error واحد [[Access is denied]] على جزء مش مسموحلك تشوفه. و [[-ErrorAction Stop]] كان هيخليه يرمي exception ومتاخدش ولا صف. الطريقة التانية (من الـ rules للفلاتر) اشتغلت من غير أي error، بس خدت 33 ثانية لأنها بتسأل عن كل rule لوحدها.

**النتيجة 0:** محدش فاتح بورت 22 على الجهاز ده (مفيش OpenSSH Server). لو متسطّب هتلاقي [[OpenSSH SSH Server (sshd)]] بـ [[Profile Any]].

**لو هتسأل عن كذا بورت:** خزّن مرة واحدة وفلتر من الذاكرة:

~~~powershell
$cache = Get-NetFirewallRule -Direction Inbound -Enabled True | ForEach-Object { $r = $_; $_ | Get-NetFirewallPortFilter | Select-Object @{n='Rule';e={$r.DisplayName}}, Protocol, LocalPort }
($cache | Where-Object LocalPort -eq '5173')
~~~

~~~text الوقت على جهاز التجربة
التخزين: 39 ثانية (283 صف)، وكل سؤال بعدها: 5 لـ 17 ملي ثانية
~~~

**الغلطة الشائعة:** تقارن [[LocalPort -eq 22]] كرقم وتفتكر إنه مش هيلاقي. هنا اشتغلت عشان PowerShell بيحوّل الطرف اليمين لنوع الشمال، بس [[LocalPort]] ممكن يبقى [[Any]] أو مدى زي [[5000-5010]] أو لستة، فالمقارنة بالنص أوضح.` },
          ],
          flag: "danger",
          deep: {
            why: R`الموبايل على نفس الواي فاي ومش بيفتح [[http://192.168.1.2:5173]]، أو بتشغّل API أو سيرفر لعبة على جهازك وعايز جهاز تاني يوصله، أو برنامج بيبعت بيانات وانت عايز تمنعه. بالماوس دي 7 شاشات في wf.msc، وبالأمر سطر تقدر تحطه في سكربت تجهيز الجهاز.`,
            how: R`الفايروول بيبص على كل اتصال: لو فيه rule [[Block]] بتنطبق عليه بيتمنع (الـ Block بتكسب على الـ Allow)، ولو فيه [[Allow]] بيعدّي، ولو مفيش بيطبّق الافتراضي: Block للداخل و Allow للخارج ([[Get-NetFirewallProfile -PolicyStore ActiveStore]] بيوريك [[DefaultInboundAction Block]] و [[DefaultOutboundAction Allow]]). عشان كده منع برنامج من النت محتاج rule [[Outbound]] Block صريحة.

أول مرة برنامج يسمع على بورت، ويندوز بيطلّع نافذة «Allow access» وبيعمل rule باسم البرنامج على نوع الشبكة اللي وافقت عليه. عندي لقيت rules اسمها [[Node.js JavaScript Runtime]] و [[python.exe]] بـ [[Allow]] على [[Public]]، يعني أي سيرفر node أو python بيسمع على 0.0.0.0 مفتوح لأي حد معاك في الكافيه. [[Set-NetFirewallRule -DisplayName "Node.js JavaScript Runtime" -Profile Private]] بيقصرها على البيت.

[[-RemoteAddress LocalSubnet]] بيخلي الـ rule للأجهزة اللي في نفس الشبكة بس، ودي طبقة أمان زيادة. و [[-Protocol UDP]] للبورتات اللي بتستخدم UDP (ألعاب، أو DNS). والـ rule بالـ [[-Program]] بتمسك المسار ده بالظبط، فلو البرنامج اتحدّث واتسطب في فولدر جديد فيه رقم النسخة، الـ rule مبقتش بتمسكه.`,
            when: R`تجرب موقعك من الموبايل، أو تفتح بورت لـ SSH أو مشاركة ملفات على جهاز في البيت، أو تمنع برنامج من النت، أو تراجع إيه المفتوح على الشبكات العامة.`,
            mistakes: R`تفتح البورت من غير [[-Profile Private]] فيفضل مفتوح على أي واي فاي عام. أو تعمل rule لـ Private والشبكة نفسها متعلّمة Public (الدرس الجاي) فمتشتغلش. أو تقفل الفايروول كله ([[Set-NetFirewallProfile -Enabled False]]) «للتجربة» وتنسى. أو تعمل كذا rule بنفس الـ DisplayName، فـ Remove بالاسم بيمسحهم كلهم. أو تفتكر rule الـ Outbound بتمنع البرنامج لو بيكلّم النت عن طريق برنامج تاني (updater منفصل بمسار تاني مثلًا).`
          },
          teach: R`## الأول: الفايروول بيسأل سؤال لكل اتصال

لكل اتصال داخل أو خارج، الفايروول بيدوّر على **rule** تنطبق عليه: لو لقى Block يمنعه، لو لقى Allow يعدّيه، ولو ملقاش حاجة يطبّق الافتراضي. المثال ٦ سطور: اعرض الحالة، اعمل rule تفتح بورت، rule تمنع برنامج، اعرض، وقّف، امسح.

العرض اتشغّل على ويندوز 11 في PowerShell 7.6 من غير أدمن. الإنشاء والتعديل مشغّلتهمش على الجهاز، فاتشغّلوا بـ [[-WhatIf]] أو من نافذة مش أدمن عشان تشوف الـ error.

---

## ١. [[Get-NetFirewallProfile | Select-Object Name, Enabled]]

~~~text الناتج
Name    Enabled
----    -------
Domain     True
Private    True
Public     True
~~~

الفايروول عنده **٣ بروفايلات**، وكل شبكة بتتوصل بيها متعلّمة واحد منهم (الدرس الجاي):

| البروفايل | إمتى |
|---|---|
| [[Domain]] | جهاز شركة متوصل بشبكة الشركة |
| [[Private]] | البيت أو مكان بتثق فيه |
| [[Public]] | كافيه، مطار، أي مكان عام |

و [[Enabled True]] يعني الفايروول شغال في التلاتة. والافتراضي لكل بروفايل:

~~~powershell
Get-NetFirewallProfile -PolicyStore ActiveStore | Select-Object Name, DefaultInboundAction, DefaultOutboundAction
~~~

~~~text الناتج
Name    DefaultInboundAction DefaultOutboundAction
----    -------------------- ---------------------
Domain                 Block                 Allow
Private                Block                 Allow
Public                 Block                 Allow
~~~

يعني: **الداخل ممنوع والخارج مسموح** إلا لو فيه rule. عشان كده فتح بورت محتاج rule [[Allow]] داخلة، ومنع برنامج محتاج rule [[Block]] خارجة.

---

## ٢. rule تفتح بورتات

~~~powershell
New-NetFirewallRule -DisplayName "dev server" -Direction Inbound -Protocol TCP -LocalPort 5173, 3000 -Action Allow -Profile Private
~~~

| الحتة | معناها |
|---|---|
| [[-DisplayName "dev server"]] | الاسم اللي هتلاقيها بيه وتمسحها بيه |
| [[-Direction Inbound]] | اتصالات **داخلة** لجهازك |
| [[-Protocol TCP]] | البروتوكول (المواقع و APIs كلها TCP) |
| [[-LocalPort 5173, 3000]] | البورتات على جهازك: 5173 بتاع Vite و 3000 بتاع Next/Express، والفاصلة لستة |
| [[-Action Allow]] | اسمح |
| [[-Profile Private]] | **على الشبكات الـ Private بس** |

[[-Profile Private]] أهم حتة: من غيرها البورت هيبقى مفتوح كمان وانت في الكافيه.

من نافذة مش أدمن (بإسم تجربة وبورت تاني):

~~~text الناتج
Access is denied.
~~~

---

## ٣. rule تمنع برنامج

~~~powershell
New-NetFirewallRule -DisplayName "block someapp" -Direction Outbound -Program "C:\Program Files\SomeApp\app.exe" -Action Block
~~~

الفرق: [[-Direction Outbound]] (خارج من جهازك)، و [[-Program]] بدل البورت: المسار **الكامل** لملف البرنامج، و [[-Action Block]]. ومن غير [[-Profile]] الـ rule بتشتغل على التلاتة. و [[SomeApp]] اسم وهمي، حط مسار برنامج حقيقي.

---

## ٤. [[Get-NetFirewallRule -DisplayName "dev*" | Get-NetFirewallPortFilter | Select-Object Protocol, LocalPort]]

ليه أمرين؟ لأن الـ rule نفسها مفيهاش البورتات؛ البورتات في حاجة منفصلة اسمها **port filter** مربوطة بيها.

1. [[Get-NetFirewallRule -DisplayName "dev*"]]: الـ rules اللي اسمها بيبدأ بـ dev. النجمة [[*]] wildcard يعني «أي حاجة بعدها».
2. [[| Get-NetFirewallPortFilter]]: لكل rule هات الـ port filter بتاعها.
3. [[| Select-Object Protocol, LocalPort]]: عمودين.

معنديش rule اسمها dev (مشغّلتش سطر ٢)، فجربت نفس السلسلة على rules الـ node اللي ويندوز عاملها:

~~~powershell
Get-NetFirewallRule -DisplayName "Node.js*" | Get-NetFirewallPortFilter | Select-Object Protocol, LocalPort
~~~

~~~text الناتج
Protocol LocalPort
-------- ---------
TCP      Any
UDP      Any
~~~

[[Any]] يعني أي بورت: الـ rules دي ماسكة البرنامج كله مش بورت معيّن. وبعد سطر ٢ المفروض يطلع [[TCP]] و [[{5173, 3000}]].

---

## ٥ و ٦. وقّف وامسح

| السطر | الفرق |
|---|---|
| [[Disable-NetFirewallRule -DisplayName "dev server"]] | الـ rule موجودة بس مش شغالة، ترجّعها بـ [[Enable-NetFirewallRule]] |
| [[Remove-NetFirewallRule -DisplayName "dev server"]] | راحت خالص |

---

## الحل (solCode)

~~~powershell
(Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True | Where-Object { $_.Profile -match "Public|Any" }).Count
~~~

من جوه لبرة:

1. [[Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True]]: الـ rules الداخلة اللي بتسمح وشغالة.
2. [[Where-Object { $_.Profile -match "Public|Any" }]]: [[$_]] الـ rule الحالية، و [[-match]] بيدوّر بـ regex، و [[|]] جوه الـ regex معناها «أو». فبيمسك [[Public]] و [[Any]] و [[Private, Public]].
3. [[( ).Count]]: عددهم.

~~~text الناتج
161
~~~

والسطر التاني:

~~~text الناتج
DisplayName                Direction Profile Action
-----------                --------- ------- ------
Node.js JavaScript Runtime   Inbound  Public  Allow
Node.js JavaScript Runtime   Inbound  Public  Allow
python.exe                   Inbound  Public  Allow
python.exe                   Inbound  Public  Allow
~~~

مرتين لكل واحد: واحدة TCP وواحدة UDP (زي ما شفنا في الـ port filter). و [[Public]] معناها إن node و python مسموحلهم يستقبلوا اتصالات حتى في الكافيه.

---

## ملخص

| عايز | الأمر |
|---|---|
| الفايروول شغال؟ | [[Get-NetFirewallProfile]] |
| افتح بورت | [[New-NetFirewallRule -Direction Inbound -LocalPort ... -Action Allow -Profile Private]] |
| امنع برنامج | [[New-NetFirewallRule -Direction Outbound -Program ... -Action Block]] |
| البورتات | [[Get-NetFirewallRule ...]] ثم [[Get-NetFirewallPortFilter]] |
| وقّف / امسح | [[Disable-NetFirewallRule]] / [[Remove-NetFirewallRule]] |

## على الأنظمة التانية

على أوبونتو [[sudo ufw allow 3000/tcp]] و [[sudo ufw status]]. والماك فايروول التطبيقات بتاعه من System Settings أو [[socketfilterfw]]. (من الـ docs.)

## الخلاصة

~~~text
الافتراضي      الداخل Block، والخارج Allow
فتح بورت       Inbound + Allow + -Profile Private
منع برنامج     Outbound + -Program + Block
Block بتكسب على Allow
~~~`,
          lines: [
            R`[[Get-NetFirewallProfile]] بيرجّع البروفايلات التلاتة: Domain (شبكة شركة)، و Private (البيت)، و Public (كافيه أو مطار)، و [[Enabled]] بيقولك الفايروول شغال في كل واحد ولا لأ. الـ rules بتتربط ببروفايل، فلازم تعرف شبكتك نوعها إيه.`,
            R`[[New-NetFirewallRule]] بيعمل rule جديدة: [[-DisplayName]] اسم تعرفها بيه، و [[-Direction Inbound]] للاتصالات الداخلة لجهازك، و [[-Protocol TCP -LocalPort 5173, 3000]] البورتين دول، و [[-Action Allow]] اسمح، و [[-Profile Private]] على شبكات البيت بس. كده موبايلك على نفس الواي فاي يفتح سيرفر الـ dev، وفي الكافيه يفضل مقفول. محتاج أدمن.`,
            R`[[-Direction Outbound]] للاتصالات الخارجة من جهازك، و [[-Program]] المسار الكامل للبرنامج، و [[-Action Block]] امنع، فالبرنامج ده مش هيقدر يكلّم النت خالص. المسار لازم يبقى صح بالظبط، وإلا الـ rule هتتعمل عادي بس مش هتمسك حاجة. محتاج أدمن.`,
            R`[[Get-NetFirewallRule -DisplayName "dev*"]] بيجيب الـ rules اللي اسمها بيبدأ بـ dev، بس الـ rule نفسها مفيهاش البورتات: [[Get-NetFirewallPortFilter]] بيجيب الجزء الخاص بالبورتات لكل rule جاية من الـ pipe، و [[Select-Object]] بيعرض البروتوكول والبورتات. القراية دي مش محتاجة أدمن.`,
            R`[[Disable-NetFirewallRule]] بيوقّف الـ rule من غير ما يمسحها، فتقدر ترجّعها بـ [[Enable-NetFirewallRule]] بنفس الاسم وكل إعداداتها زي ما هي. مفيد وانت بتجرّب: هل المشكلة من الـ rule دي؟ محتاج أدمن.`,
            R`[[Remove-NetFirewallRule]] بيمسح الـ rule نهائي. خلي بالك إن [[DisplayName]] مش فريد (ويندوز نفسه فيه rules متكررة الاسم)، فلو فيه كذا rule بالاسم ده هيمسحهم كلهم. جرّب الأول بـ [[-WhatIf]] يوريك هيمسح إيه. محتاج أدمن.`,
          ],
          sol: R`الحل في الـ solCode، وجربته من غير أدمن (العرض مش محتاج). [[Get-NetFirewallProfile]] طلع التلاتة [[Enabled True]]. والعد طلع [[158]] rule بتسمح بالدخول وهي شغالة على Public أو Any، وأغلبها بتاعة ويندوز نفسه (Core Networking و Cast to Device). والسطر التاني طلع [[Node.js JavaScript Runtime  Inbound  Public  Allow]] مرتين (واحدة TCP وواحدة UDP)، و [[python.exe  Inbound  Public  Allow]] مرتين، ودول اتعملوا من نافذة «Allow access» أول مرة شغّلت سيرفر.

[[-match "Public|Any"]] بيمسك القيم زي [[Public]] و [[Any]] و [[Private, Public]]، لأن Profile ممكن يبقى أكتر من نوع. ولو عايز تقصر rule node على البيت: [[Set-NetFirewallRule -DisplayName "Node.js JavaScript Runtime" -Profile Private]] من Terminal أدمن (معملتهاش هنا).`,
          solCode: R`(Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True | Where-Object { $_.Profile -match "Public|Any" }).Count
Get-NetFirewallRule -DisplayName "Node.js*", "Python*" | Select-Object DisplayName, Direction, Profile, Action`
        },
        {
          cmd: "Set-NetConnectionProfile",
          title: "الشبكة Public ولا Private؟",
          desc: R`ويندوز بيعلّم كل شبكة بتتوصل بيها يا [[Public]] (مكان عام: الجهاز مستخبّي ومش بيشارك حاجة) يا [[Private]] (البيت أو الشغل: الجهاز بيظهر للأجهزة التانية وينفع يشارك ملفات وطابعات لو فعّلت ده). [[Get-NetConnectionProfile]] بيقولك الشبكة الحالية نوعها إيه، و [[Set-NetConnectionProfile]] بيغيّره.

أعمدة Get-NetConnectionProfile: [[Name]] اسم الشبكة (غالبًا اسم الواي فاي)، و [[InterfaceAlias]] الكارت، و [[NetworkCategory]] النوع، و [[IPv4Connectivity]] ([[Internet]] فيه نت، و [[LocalNetwork]] شبكة من غير نت). في Set: [[-InterfaceAlias "Wi-Fi"]] الشبكة اللي على الكارت ده، و [[-NetworkCategory Private]] النوع الجديد، أو [[-Name]] اسم الشبكة بدل الكارت. والنوع التالت [[DomainAuthenticated]] بيتحط لوحده لما الجهاز يبقى في domain شركة، ومينفعش تحطه بالأمر ده.

ليه مهم: الفايروول ليه 3 بروفايلات بنفس الأسامي، وكل rule بتشتغل على بروفايل (الدرس اللي فات). فلو شبكة البيت متعلّمة Public: الموبايل مش هيوصل لسيرفر التطوير حتى لو عملت rule بـ [[-Profile Private]]، ومشاركة الملفات (درس New-SmbShare) مش هتشتغل، و [[Enable-PSRemoting]] هيرفض. والعكس أخطر: شبكة كافيه متعلّمة Private يعني جهازك بيعلن عن نفسه لأي حد قاعد هناك.

التغيير محتاج Terminal أدمن، وبيتحفظ للشبكة دي بالاسم، فالمرة الجاية لما تتوصل بيها هتبقى Private. وبالماوس: Settings ← Network & internet ← Wi-Fi ← اسم الشبكة ← Network profile type. والأوامر ويندوز بس (5.1 و 7).`,
          example: R`Get-NetConnectionProfile
Get-NetConnectionProfile | Select-Object Name, InterfaceAlias, NetworkCategory
Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private
Set-NetConnectionProfile -Name "Cafe WiFi" -NetworkCategory Public`,
          try: R`اعرف شبكتك الحالية Public ولا Private. ولو دي شبكة بيتك وعايز تفتح موقعك من الموبايل، غيّرها لـ Private من Terminal أدمن.`,
          practice: [
            { lvl: 'سريع', t: R`اربط نوع الشبكة ببروفايل الفايروول اللي شغال عليك: [[$cat = (Get-NetConnectionProfile | Select-Object -First 1).NetworkCategory]] وبعدين [[Get-NetFirewallProfile -Name $cat | Select-Object Name, Enabled]].`, done: R`بيطلع سطر واحد [[Name]] بتاعه نفس نوع شبكتك بالظبط (Public أو Private)، وده البروفايل اللي الـ rules بتاعته بتتطبق عليك دلوقتي.`, sol: R`~~~powershell
$cat = (Get-NetConnectionProfile | Select-Object -First 1).NetworkCategory
"cat=$cat"
Get-NetFirewallProfile -Name $cat | Select-Object Name, Enabled
~~~

~~~text الناتج (7.7 و 5.1)
cat=Public

Name   Enabled
----   -------
Public    True
~~~

**ليه ده بيشتغل:** أسامي أنواع الشبكة ([[Public]] و [[Private]] و [[DomainAuthenticated]]) هي تقريبًا نفس أسامي بروفايلات الفايروول، فبنمرّر النوع مباشرة لـ [[-Name]]. الجهاز ده على Public، فالـ rules اللي بتتطبّق عليه دلوقتي هي بتاعة Public و Any.

**فخ:** [[Get-NetConnectionProfile]] على جهاز التجربة رجّع **اتنين** (الواي فاي والـ VPN)، و [[Select-Object -First 1]] أخد أول واحد بالصدفة. الأدق تختار بروفايل الكارت اللي عليه gateway:

~~~powershell
$alias = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).InterfaceAlias
(Get-NetConnectionProfile -InterfaceAlias $alias).NetworkCategory
~~~

وعلى شبكة domain النوع اسمه [[DomainAuthenticated]] والبروفايل اسمه [[Domain]]، فـ [[-Name $cat]] هيفشل؛ وقتها حوّل الاسم بـ [[if ($cat -eq 'DomainAuthenticated') { 'Domain' }]].` },
            { lvl: 'تطبيق', t: R`عدّ الـ rules اللي بتسمح بالدخول وبتنطبق على نوع شبكتك الحالي: الـ rule بتنطبق لو [[Profile]] بتاعها [[Any]] أو فيه اسم النوع: [[Where-Object { $_.Profile.ToString() -eq 'Any' -or $_.Profile.ToString() -match $cat }]].`, done: R`بيطلع رقم واحد، وهو بالظبط مجموع سطر [[Any]] وكل السطور اللي فيها اسم نوعك في جدول [[Group-Object]] بتاع تمرين الفايروول. ولو اتغير نوع الشبكة الرقم بيتغير.`, sol: R`~~~powershell
$cat = (Get-NetConnectionProfile | Select-Object -First 1).NetworkCategory.ToString()
$rules = Get-NetFirewallRule -Direction Inbound -Action Allow -Enabled True
@($rules | Where-Object { $_.Profile.ToString() -eq 'Any' -or $_.Profile.ToString() -match $cat }).Count
~~~

~~~text الناتج (الشبكة Public، 7.7 و 5.1)
223
~~~

**اتأكد بجدول التمرين بتاع الفايروول:** السطور اللي فيها Public أو Any: [[Any]] 134 + [[Public]] 74 + [[Domain, Private, Public]] 11 + [[Private, Public]] 4 = 223. نفس الرقم.

**ليه [[-match]] مش [[-eq]]:** الـ rule ممكن تبقى على أكتر من بروفايل ([[Private, Public]])، فإحنا بندوّر على اسم نوعك جوه النص. و [[-eq 'Any']] لوحدها عشان [[Any]] مش بيحتوي الكلمة.

**فخ صغير:** [[-match]] بياخد regex، و [[Private]] و [[Public]] مفيهمش رموز خاصة فمفيش مشكلة. بس لو هتطابق نص جاي من برّه، استخدم [[[regex]::Escape($x)]] أو [[-like "*$x*"]].` },
            { lvl: 'تحدي', t: R`«حارس الشبكات»: ملف [[trusted.json]] فيه أسامي شبكات بيتك وشغلك. سكربت بيقارن [[Name]] بتاع الشبكة الحالية باللستة: لو الشبكة مش في اللستة ونوعها Private، يطبع تحذير بـ [[Write-Warning]] ومعاه أمر [[Set-NetConnectionProfile -Name '...' -NetworkCategory Public]] بالاسم الحقيقي (من غير ما ينفّذه)، ويخرج بـ [[exit 1]].`, done: R`وانت على شبكة بيتك واسمها في اللستة بيخرج بـ 0. لو شلت اسمها من الملف وهي Private بيطبع الأمر باسم شبكتك بالظبط وبيخرج بـ 1، ولو هي Public أصلًا بيخرج بـ 0 من غير تحذير. والسكربت كله قراية، فمش محتاج أدمن.`, sol: R`~~~powershell net-guard.ps1
# net-guard.ps1: الشبكة دي من شبكاتي؟ ولو لأ ومتعلّمة Private، نبّه
param([string]$Trusted = 'trusted.json', [object]$Current)
# ForEach-Object { $_ }: في 5.1 ConvertFrom-Json بيطلّع المصفوفة كقطعة واحدة، فـ @() لوحدها كانت هتعمل مصفوفة جوه مصفوفة
$list = @(Get-Content $Trusted -Raw | ConvertFrom-Json | ForEach-Object { $_ })
if (-not $Current) {
    $alias   = (Get-NetIPConfiguration | Where-Object IPv4DefaultGateway | Select-Object -First 1).InterfaceAlias
    $Current = Get-NetConnectionProfile -InterfaceAlias $alias
}
if ($Current.Name -in $list) { "OK: '$($Current.Name)' من شبكاتك ($($Current.NetworkCategory))"; exit 0 }
if ($Current.NetworkCategory -eq 'Private') {
    Write-Warning "'$($Current.Name)' مش في $Trusted وهي Private. من Terminal أدمن:"
    "Set-NetConnectionProfile -Name '$($Current.Name)' -NetworkCategory Public"
    exit 1
}
"OK: '$($Current.Name)' مش من شبكاتك بس هي $($Current.NetworkCategory) أصلًا"
exit 0
~~~

~~~text الناتج (7.7 و 5.1 نفس الكلام؛ اسم الشبكة اتغيّر)
> '["HomeNet","Office-5G"]' | Set-Content trusted.json; pwsh -File .\net-guard.ps1; $LASTEXITCODE
OK: 'HomeNet' من شبكاتك (Public)
0
> '["Office-5G"]' | Set-Content trusted.json; pwsh -File .\net-guard.ps1; $LASTEXITCODE
OK: 'HomeNet' مش من شبكاتك بس هي Public أصلًا
0
> .\net-guard.ps1 -Current ([pscustomobject]@{ Name = 'Cafe-Free'; NetworkCategory = 'Private' }); $LASTEXITCODE
WARNING: 'Cafe-Free' مش في trusted.json وهي Private. من Terminal أدمن:
Set-NetConnectionProfile -Name 'Cafe-Free' -NetworkCategory Public
1
~~~

**الحالة التالتة اتجرّبت بـ object مزيّف:** شبكة جهاز التجربة Public ومينفعش أغيّرها من غير أدمن، فـ [[-Current]] بيخليك تجرّب فرع التحذير بـ object فيه نفس الخاصيتين اللي السكربت بيقراهم. ده أسلوب مفيد لأي سكربت بيقرا حالة الجهاز: خلّي الحالة تيجي من parameter وقت الاختبار.

**الباج اللي التشغيل في 5.1 كشفه:** أول نسخة كانت [[$list = @(Get-Content $Trusted -Raw | ConvertFrom-Json)]]. في 7.7 اشتغلت، وفي 5.1 قالت إن شبكة البيت «مش من شبكاتك» وهي في الملف. الاختبار ده بيبيّن السبب:

~~~text الناتج: $bad = @(Get-Content t2.json -Raw | ConvertFrom-Json) على ملف فيه ["A","B"]
7.7:  count 2  'A' -in: True
5.1:  count 1  'A' -in: False
~~~

5.1 بيطلّع المصفوفة كلها كقطعة واحدة في الـ pipeline، فـ [[@( )]] بتعمل مصفوفة فيها عنصر واحد هو المصفوفة. [[ForEach-Object { $_ }]] بيفرط العناصر في النسختين.

**ليه [[exit 1]]:** عشان تقدر تشغّله من Task Scheduler أو سكربت تاني وتعرف من الكود إن فيه مشكلة. والسكربت مبينفّذش التغيير بنفسه؛ بيطبع الأمر بالاسم بالظبط وانت تقرر.` },
          ],
          flag: "danger",
          deep: {
            why: R`من أشهر أسباب «الموبايل مش بيفتح سيرفر التطوير» و «مش شايف الجهاز التاني على الشبكة»: ويندوز معلّم شبكة البيت Public، لأن أول مرة اتوصلت بيها اخترت (أو اتختار لك) إن الجهاز ميبانش. والأمر ده بيصلّحها في سطر.`,
            how: R`كل شبكة بتتوصل بيها ويندوز بيعملها profile محفوظ باسمها. [[Get-NetConnectionProfile]] بيعرض الشبكات المتوصلة دلوقتي بس، مش القديمة. وويندوز 11 بيخلي أي شبكة جديدة Public افتراضيًا، وده الأأمن.

لما النوع يتغير، الفايروول بيبدأ يطبّق بروفايل النوع الجديد على الكارت ده على طول، فالـ rules بتاعة Private تبدأ تشتغل. وظهور جهازك في Network في Explorer (Network discovery) ليه rules في الفايروول في جروب اسمه [[Network Discovery]]، وبيتفعّل للـ Private من Settings ← Network & internet ← Advanced network settings ← Advanced sharing settings.

لو الشبكة مش راضية تتغير، ممكن تكون Group Policy (جهاز شغل) أو برنامج VPN أو antivirus بيتحكم فيها.`,
            when: R`أول ما تتوصل بشبكة البيت أو الشغل وعايز تشارك ملفات أو توصل لجهازك من جهاز تاني، وكل ما تقعد على شبكة عامة اتأكد إنها Public.`,
            mistakes: R`تخلي كل الشبكات Private عشان «الحاجات تشتغل»، فجهازك يبقى مكشوف في أي مكان عام. أو تغيّر الكارت الغلط لو عندك Ethernet و Wi-Fi متوصلين. أو تفتكر Private معناها إن الشبكة آمنة أو متشفّرة: دي بس بتقول للفايروول يسمح بحاجات أكتر. أو تستغرب إن الإعداد «رجع»: شبكة الـ 5GHz من نفس الراوتر اسمها مختلف، فليها profile لوحدها.`
          },
          teach: R`## الأول: كل شبكة ليها نوع

ويندوز بيدّي كل شبكة متوصل بيها نوع: [[Public]] أو [[Private]] (أو [[DomainAuthenticated]] في الشركات). والنوع ده هو اللي بيقرر أنهي بروفايل فايروول يشتغل (الدرس اللي فات). المثال: اعرض النوع، اعرضه مختصر، غيّره بالكارت، وغيّره بالاسم. العرض اتشغّل على ويندوز 11 في PowerShell 7.6، والتغيير جربته من نافذة مش أدمن عشان تشوف الـ error.

---

## ١. [[Get-NetConnectionProfile]]

~~~text الناتج
Name                     : HomeWiFi
InterfaceAlias           : Wi-Fi
InterfaceIndex           : 13
NetworkCategory          : Public
DomainAuthenticationKind : None
IPv4Connectivity         : Internet
IPv6Connectivity         : NoTraffic
~~~

(غيّرت اسم الشبكة لـ HomeWiFi.)

| الخانة | معناها |
|---|---|
| [[Name]] | اسم الشبكة، غالبًا اسم الواي فاي |
| [[InterfaceAlias]] | الكارت المتوصل بيها |
| [[NetworkCategory]] | **النوع**. هنا [[Public]] رغم إنها شبكة البيت |
| [[DomainAuthenticationKind]] | [[None]] يعني مش domain شركة |
| [[IPv4Connectivity]] | [[Internet]] فيه نت. و [[LocalNetwork]] شبكة من غير نت |
| [[IPv6Connectivity]] | [[NoTraffic]] الشبكة مش بتستخدم IPv6 |

بيعرض الشبكات المتوصلة **دلوقتي** بس، مش كل اللي اتوصلت بيها قبل كده.

## ٢. [[Get-NetConnectionProfile | Select-Object Name, InterfaceAlias, NetworkCategory]]

~~~text الناتج
Name      InterfaceAlias NetworkCategory
----      -------------- ---------------
HomeWiFi  Wi-Fi                   Public
~~~

نفس الكلام في سطر. ولو كابل وواي فاي متوصلين هتلاقي سطرين، كل شبكة بنوعها.

---

## ٣. [[Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private]]

- [[-InterfaceAlias "Wi-Fi"]]: الشبكة اللي على الكارت ده.
- [[-NetworkCategory Private]]: النوع الجديد.

من نافذة مش أدمن طلع:

~~~text الناتج
Unable to set the NetworkCategory due to one of the following possible reasons: not running PowerShell elevated; the NetworkCategory cannot be changed from 'DomainAuthenticated'; user initiated changes to NetworkCategory are being prevented due to the Group Policy setting 'Network List Manager Policies'.
~~~

الرسالة نفسها بتقولك الأسباب التلاتة: مش أدمن (ده سببنا)، أو الشبكة domain، أو Group Policy (جهاز شغل) مانعة. ومن Terminal أدمن المفروض يرجع من غير ناتج، و [[Get-NetConnectionProfile]] يطلع [[Private]] على طول (من توثيق Microsoft، مغيّرتش النوع هنا).

## ٤. [[Set-NetConnectionProfile -Name "Cafe WiFi" -NetworkCategory Public]]

نفس الأمر بس بـ [[-Name]]: اسم الشبكة بدل الكارت. [["Cafe WiFi"]] اسم مثال، والشبكة لازم تكون متوصلة دلوقتي.

---

## النوع بيغيّر إيه بالظبط

| | Public | Private |
|---|---|---|
| بروفايل الفايروول | Public | Private |
| rule معمولة بـ [[-Profile Private]] | **مش شغالة** | شغالة |
| جهازك بيظهر للأجهزة التانية | لأ | لو فعّلت Network discovery |
| مشاركة ملفات وطابعات | لأ | ممكن |

وعشان كده الشبكة هنا [[Public]] معناها: أي rule عملتها بـ [[-Profile Private]] عشان الموبايل يفتح سيرفر التطوير مش هتشتغل لحد ما تغيّر النوع.

## على الأنظمة التانية

مفيش مقابل مباشر: لينكس والماك مفيهمش «نوع شبكة» بالشكل ده. أقرب حاجة على لينكس [[firewalld]] و «zones» (زي public و home) بتربط كل كارت بـ zone. (من الـ docs.)

## الخلاصة

~~~text
NetworkCategory   Public أو Private
Public            الأأمن، والافتراضي لأي شبكة جديدة في ويندوز 11
Private           للبيت بس، والـ rules بتاعة Private بتشتغل
التغيير            أدمن، وبيتحفظ للشبكة دي بالاسم
~~~`,
          lines: [
            "الشبكة المتوصلة دلوقتي وكل تفاصيلها.",
            "الاسم والكارت والنوع بس.",
            "خلي شبكة الواي فاي الحالية Private (أدمن).",
            "خلي شبكة باسمها Public (أدمن)."
          ],
          sol: R`جربت العرض: [[Get-NetConnectionProfile]] طلع [[InterfaceAlias : Wi-Fi]] و [[NetworkCategory : Public]] و [[IPv4Connectivity : Internet]] و [[IPv6Connectivity : NoTraffic]] (والـ Name اسم الواي فاي). يعني رغم إنها شبكة البيت، ويندوز معتبرها Public، فأي rule معمولة بـ [[-Profile Private]] مش بتشتغل عليها لحد ما تتغير. وغالبًا ده كمان سبب إن rules زي node اللي في الدرس اللي فات اتعملت على Public: نافذة «Allow access» بتعمل الـ rule لنوع الشبكة اللي انت عليه.

مغيّرتش النوع وأنا بكتب الدرس. بعد [[Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Private]] من Terminal أدمن، [[Get-NetConnectionProfile]] المفروض يطلع [[NetworkCategory : Private]] على طول من غير restart.`
        }
      ]
    }
]);
