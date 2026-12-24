// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "تحكّم في الشبكة",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`بروفايلين للشبكة`, what: R`اعمل بـ [[nmcli con add]] أو [[con clone]] connection تاني لنفس الكارت فيه IP ثابت، وسيب الأصلي DHCP، وبدّل بينهم بـ [[nmcli con up]]. من درس «nmcli».`, done: R`[[nmcli con show]] فيه الاتنين، و [[nmcli -g ipv4.method con show]] بيطبع [[manual]] لواحد و [[auto]] للتاني، والتبديل مش محتاج ريستارت.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (معمل ubuntu:24.04 بـ systemd و NetworkManager، الكارت lab0 متوصل براوتر تجربة 10.0.1.1 بيدّي DHCP)
ali@lab:~$ nmcli con show
NAME                UUID                                  TYPE      DEVICE 
Wired connection 1  bb093c6c-944c-34f1-ad26-20ea3c85d995  ethernet  eth0   
Wired connection 2  ebd4f353-c3c6-3f1e-97ce-6c346e24ed76  ethernet  lab0   
lo                  8be5db42-05ca-4125-a83d-71f2d7e5aca1  loopback  lo     
ali@lab:~$ sudo nmcli con clone "Wired connection 2" lab0-static
Wired connection 2 (ebd4f353-c3c6-3f1e-97ce-6c346e24ed76) cloned as lab0-static (80536f36-3eaa-40f1-a988-0e559e90cd36).
ali@lab:~$ sudo nmcli con mod lab0-static ipv4.method manual ipv4.addresses 10.0.1.50/24 ipv4.gateway 10.0.1.1 ipv4.dns 10.0.1.1 connection.autoconnect no
ali@lab:~$ nmcli con show | grep -E "NAME|lab0|Wired connection 2"
NAME                UUID                                  TYPE      DEVICE 
Wired connection 2  ebd4f353-c3c6-3f1e-97ce-6c346e24ed76  ethernet  lab0   
lab0-static         80536f36-3eaa-40f1-a988-0e559e90cd36  ethernet  --     
ali@lab:~$ for c in "Wired connection 2" lab0-static; do printf "%-20s %s\n" "$c" "$(nmcli -g ipv4.method con show "$c")"; done
Wired connection 2   auto
lab0-static          manual
ali@lab:~$ sudo nmcli con up lab0-static; ip -br a show lab0
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/13)
lab0@if2         UP             10.0.1.50/24 fe80::5f35:758a:a0ce:42a6/64 
ali@lab:~$ sudo nmcli con up "Wired connection 2" >/dev/null; sleep 4; ip -br a show lab0; nmcli -t -f NAME,DEVICE con show --active | grep lab0
lab0@if2         UP             10.0.1.122/24 fe80::9b7b:add6:2f6b:954e/64 
Wired connection 2:lab0
~~~

**هتشوف إيه:** [[nmcli con show]] فيه البروفايلين لنفس الكارت، و [[-g ipv4.method]] بيقول [[auto]] للأصلي و [[manual]] للجديد، و [[con up lab0-static]] نقل الكارت لـ [[10.0.1.50]] في ثانية، و [[con up "Wired connection 2"]] رجّعه لعنوان DHCP [[10.0.1.122]]، من غير ريستارت.

**كل جزء بيعمل إيه:**
- **[[con clone]]:** نسخة من البروفايل بكل إعداداته (نفس الكارت ونفس الإعدادات التانية) باسم جديد، فبتغيّر اللي يفرق بس.
- **[[con mod lab0-static ipv4.method manual ipv4.addresses ... ipv4.gateway ... ipv4.dns ...]]:** العنوان الثابت والراوتر والـ DNS في البروفايل الجديد بس.
- **[[connection.autoconnect no]]:** عشان لما الجهاز يقوم NetworkManager ميختارش الثابت لوحده؛ الأصلي (DHCP) هو اللي بيشتغل تلقائي، والثابت بتشغّله بإيدك.
- **[[nmcli con up NAME]]:** بيفعّل البروفايل على الكارت بتاعه، وبيقفل اللي كان شغال عليه.
- **[[nmcli -t -f NAME,DEVICE con show --active]]:** البروفايلات الشغالة دلوقتي، بشكل ينفع لـ grep.

**الغلطة الشائعة:** تنسى [[autoconnect no]]: البروفايلين autoconnect على نفس الكارت، ولما الجهاز يقوم NetworkManager بيختار واحد منهم على حسب الأولوية وآخر استخدام، فمرة تقوم على الثابت ومرة على DHCP من غير ما تفهم ليه.` },
        { lvl: 'صغير', t: R`مين أسرع DNS عندك`, what: R`سكربت بيسأل نفس ٥ دومينات من [[1.1.1.1]] و [[8.8.8.8]] و DNS الراوتر (من [[resolvectl dns]]) بـ [[dig]]، ويطلّع [[Query time]] بـ [[awk]] ويحسب المتوسط لكل واحد. من درسين «resolvectl» و «dig».`, done: R`٣ سطور، كل سطر IP الـ DNS ومتوسط الوقت بالـ ms، ومترتبين من الأسرع. ولو شغّلته مرتين ورا بعض الراوتر غالبًا هيبان أسرع في التانية عشان الكاش.`, sol: R`~~~bash dns-race.sh
#!/usr/bin/env bash
# dns-race.sh: نفس ٥ دومينات من 3 DNS servers، ومتوسط وقت الرد لكل واحد من الأسرع
set -euo pipefail
DOMAINS=(example.com example.org wikipedia.org github.com debian.org)
ROUTER=$(resolvectl dns | awk -F': ' '/^Link/ && $2 != "" {split($2, a, " "); print a[1]; exit}')
SERVERS=(1.1.1.1 8.8.8.8 "$__{ROUTER:?no DNS found in resolvectl dns}")

for s in "$__{SERVERS[@]}"; do
  total=0; n=0
  for d in "$__{DOMAINS[@]}"; do
    ms=$(dig @"$s" "$d" +tries=1 +time=5 | awk '/Query time:/ {print $4}' || true)
    if [ -n "$ms" ]; then total=$((total + ms)); n=$((n + 1)); fi
  done
  if [ "$n" -gt 0 ]; then
    printf '%-10s %4d ms  (%d/%d answered)\n' "$s" $((total / n)) "$n" "$__{#DOMAINS[@]}"
  else
    printf '%-10s  --- ms  (0/%d answered)\n' "$s" "$__{#DOMAINS[@]}"
  fi
done | sort -k2,2n
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل. الراوتر 10.0.0.53 عليه dnsmasq بكاش ومتعمله ريستارت قبل التجربة عشان الكاش يبقى فاضي، والإنترنت في المعمل بطيء فالأرقام كبيرة)
ali@lab:~$ cp /labs/u18/dns-race.sh . && shellcheck dns-race.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@lab:~$ resolvectl dns
Global:
Link 2 (eth0): 10.0.0.53
Link 3 (lab0):
ali@lab:~$ time bash dns-race.sh
10.0.0.53  1757 ms  (5/5 answered)
8.8.8.8    2185 ms  (5/5 answered)
1.1.1.1    3041 ms  (5/5 answered)

real	0m35.176s
user	0m0.088s
sys	0m0.110s
ali@lab:~$ time bash dns-race.sh
10.0.0.53     0 ms  (5/5 answered)
1.1.1.1    2214 ms  (5/5 answered)
8.8.8.8    2832 ms  (5/5 answered)

real	0m25.462s
user	0m0.082s
sys	0m0.108s
~~~

**هتشوف إيه:** ٣ سطور مترتبين من الأسرع. أول تشغيلة: الراوتر 1757 ms و 8.8.8.8 و 1.1.1.1 أبطأ (الراوتر نفسه بيسأل 1.1.1.1 في الأول، والفرق بين الأرقام في أول تشغيلة على نت بطيء زي ده مش ثابت). التانية: الراوتر [[0 ms]] لأن الدومينات الخمسة بقت في الكاش بتاعه، والاتنين التانيين زي ما هم (كل سؤال ليهم بيروح للإنترنت). كل واحد رد على ٥ من ٥.

**كل جزء بيعمل إيه:**
- **[[DOMAINS=(...)]] و [[SERVERS=(...)]]:** arrays (بالتفصيل في وحدة «اللوب والفانكشنز»)، و [[$__{SERVERS[@]}]] بيلف عليهم واحد واحد.
- **[[ROUTER=$(resolvectl dns | awk ...)]]:** أول IP جنب أول كارت ليه DNS. [[-F': ']] بيقسم السطر عند [[: ]]، و [[split]] بياخد أول IP لو فيه أكتر من واحد. و [[$__{ROUTER:?...}]] بيوقف السكربت لو مالقاش.
- **[[dig @"$s" "$d" +tries=1 +time=5]]:** سؤال واحد للـ server ده بالظبط (مش عن طريق كاش الجهاز)، ومحاولة واحدة، ومستني ٥ ثواني بالكتير.
- **[[awk '/Query time:/ {print $4}']]:** سطر [[;; Query time: 1757 msec]]، والكلمة الرابعة هي الرقم.
- **[[|| true]]:** لو dig فشل (timeout كوده 9)، الـ pipeline بيفشل، ومع [[set -e]] و [[pipefail]] السكربت كله كان هيقف. كده [[ms]] بيبقى فاضي والسؤال ده مبيتحسبش.
- **[[printf ... | sort -k2,2n]]:** كل server في سطر، و sort رقمي على العمود التاني (الوقت).

**الغلطة اللي حصلت:** النسخة الأولى كانت [[+time=2]] ومن غير [[|| true]]. على نت المعمل البطيء كل الأسئلة خدت أكتر من ثانيتين، فأول dig فشل، و [[set -e]] مع [[pipefail]] قفل اللوب من غير ولا كلمة: السكربت خلص في ثانيتين ومطبعش حاجة (تحت). الدرس: أي أمر جوه [[$( )]] ممكن يفشل لازم تقرر هتعمل إيه لو فشل، وإلا [[set -e]] هيقفل السكربت ساكت.

~~~text النسخة الأولى (+time=2 ومن غير || true): اتشغّلت فعلًا، تشغيلة واحدة
ali@lab:~$ cp /labs/u18/dns-race.sh . && shellcheck dns-race.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@lab:~$ resolvectl dns
Global:
Link 2 (eth0): 10.0.0.53
Link 3 (lab0):
ali@lab:~$ time bash dns-race.sh

real	0m2.045s
user	0m0.010s
sys	0m0.027s
ali@lab:~$ time bash dns-race.sh

real	0m8.539s
user	0m0.028s
sys	0m0.045s
~~~` },
        { lvl: 'متوسط', t: R`IP مؤقت للتجربة`, what: R`سكربت [[tmp-ip.sh add|del IFACE ADDR]] بيزوّد أو يشيل عنوان بـ [[ip addr]]، ويتأكد قبلها إن الكارت موجود ([[ip link show]]) وإن العنوان مش موجود قبل كده، ويطبع [[ip -br a show]] بعدها. من درس «ip link و ip addr add».`, done: R`[[add]] مرتين ورا بعض التانية بتقول «موجود» ومش بتطلع error من ip، و [[del]] على عنوان مش موجود بيقول كده وكوده 1، واسم كارت غلط بيتمسك قبل ما يحصل حاجة.`, sol: R`~~~bash tmp-ip.sh
#!/usr/bin/env bash
# tmp-ip.sh add|del IFACE ADDR/PREFIX: عنوان مؤقت على كارت، بفحص قبل أي تغيير
set -euo pipefail
usage() { echo "usage: $0 add|del IFACE ADDR/PREFIX   (e.g. $0 add eth0 10.0.0.5/24)" >&2; exit 2; }
[ $# -eq 3 ] || usage
ACTION=$1 IFACE=$2 ADDR=$3
case "$ACTION" in add|del) ;; *) usage ;; esac
case "$ADDR" in */*) ;; *) echo "ADDR needs a prefix like /24: $ADDR" >&2; exit 2 ;; esac

if ! ip link show dev "$IFACE" > /dev/null 2>&1; then
  echo "no such interface: $IFACE (have: $(ip -br link | awk '{print $1}' | cut -d@ -f1 | paste -sd' '))" >&2
  exit 1
fi

if ip -br addr show dev "$IFACE" | grep -qw -- "$ADDR"; then present=1; else present=0; fi

if [ "$ACTION" = add ]; then
  if [ "$present" -eq 1 ]; then echo "already there: $ADDR on $IFACE"; exit 0; fi
  sudo ip addr add "$ADDR" dev "$IFACE"
else
  if [ "$present" -eq 0 ]; then echo "not there: $ADDR on $IFACE" >&2; exit 1; fi
  sudo ip addr del "$ADDR" dev "$IFACE"
fi
ip -br addr show dev "$IFACE"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (كونتينر ubuntu:24.04 لوحده، eth0 عليه 172.17.0.2 من Docker)
ali@box:~$ cp /labs/u18/tmp-ip.sh . && shellcheck tmp-ip.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@box:~$ bash tmp-ip.sh; echo "exit=$?"
usage: tmp-ip.sh add|del IFACE ADDR/PREFIX   (e.g. tmp-ip.sh add eth0 10.0.0.5/24)
exit=2
ali@box:~$ bash tmp-ip.sh add eth0 10.0.0.5/24; echo "exit=$?"
eth0@if125       UP             172.17.0.2/16 10.0.0.5/24 
exit=0
ali@box:~$ bash tmp-ip.sh add eth0 10.0.0.5/24; echo "exit=$?"
already there: 10.0.0.5/24 on eth0
exit=0
ali@box:~$ bash tmp-ip.sh add eht0 10.0.0.6/24; echo "exit=$?"
no such interface: eht0 (have: lo eth0)
exit=1
ali@box:~$ bash tmp-ip.sh add eth0 10.0.0.6; echo "exit=$?"
ADDR needs a prefix like /24: 10.0.0.6
exit=2
ali@box:~$ bash tmp-ip.sh del eth0 10.0.0.5/24; echo "exit=$?"
eth0@if125       UP             172.17.0.2/16 
exit=0
ali@box:~$ bash tmp-ip.sh del eth0 10.0.0.5/24; echo "exit=$?"
not there: 10.0.0.5/24 on eth0
exit=1
~~~

**هتشوف إيه:** من غير arguments: usage والكود 2. أول [[add]] زوّد العنوان وطبع الكارت، والتاني قال [[already there]] والكود 0 من غير ما ip يشتكي. اسم كارت غلط [[eht0]] اتمسك قبل أي تغيير ومعاه أسامي الكروت الموجودة. عنوان من غير [[/24]] اترفض. [[del]] شاله، والتانية قالت [[not there]] والكود 1.

**كل جزء بيعمل إيه:**
- **[[ACTION=$1 IFACE=$2 ADDR=$3]]:** الـ arguments بأسامي واضحة. ومع [[set -u]] لازم نتأكد الأول إنهم ٣ ([[$# -eq 3]])، وإلا [[$3]] هيوقف السكربت بـ unbound variable.
- **[[case "$ADDR" in */*)]]:** pattern بيتأكد إن فيه [[/]]. من غير prefix، ip بيعتبره [[/32]] ومفيش route للشبكة (درس «ip link و ip addr add»).
- **[[ip link show dev "$IFACE"]]:** كوده غير صفر لو الكارت مش موجود. والرسالة بتطبع الموجود: [[ip -br link]] و [[cut -d@ -f1]] بيشيل [[@if125]] و [[paste -sd' ']] بيلزق الأسامي في سطر.
- **[[grep -qw -- "$ADDR"]]:** [[-w]] كلمة كاملة عشان [[10.0.0.5/24]] متتطابقش مع [[10.0.0.55/24]]، و [[--]] عشان العنوان مايتفهمش option.
- **[[already there]] بكود 0 و [[not there]] بكود 1:** إضافة حاجة موجودة = النتيجة اللي انت عايزها حصلت (مش غلط)، أما مسح حاجة مش موجودة فغالبًا معناه انت فاكر حاجة غلط عن الجهاز، فكود 1 بينبّهك.

**الغلطة الشائعة:** تسيب [[ip addr add]] نفسه يمسك التكرار: بيطبع [[Error: ipv4: Address already assigned.]] وكوده 2، وسكربت أوله [[set -e]] هيقف في نص الشغل. الفحص قبل التغيير بيخلّي السكربت ينفع يتشغّل كذا مرة بنفس النتيجة.

~~~text اتشغّل فعلًا (نفس الكونتينر: ip addr add على عنوان موجود)
ali@box:~$ sudo ip addr add 10.0.0.5/24 dev eth0; sudo ip addr add 10.0.0.5/24 dev eth0; echo "exit=$?"; sudo ip addr del 10.0.0.5/24 dev eth0
Error: ipv4: Address already assigned.
exit=2
~~~` },
        { lvl: 'متوسط', t: R`لقطة فايروول`, what: R`سكربت بيحفظ [[sudo nft list ruleset]] في [[fw/$(date +%F-%H%M).nft]]، ويقارنه بآخر لقطة بـ [[diff -u]]، ويطبع «اتغيّر» أو «زي ما هو». من دروس «nft و iptables -L» و «diff».`, done: R`أول مرة بيحفظ بس، والتانية من غير تغيير بتطبع «زي ما هو»، ولو زوّدت قاعدة في كونتينر التجربة الـ diff بيوريها بـ [[+]].`, sol: R`~~~bash fw-snap.sh
#!/usr/bin/env bash
# fw-snap.sh: لقطة من الفايروول في fw/ ومقارنة بآخر لقطة
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p fw
new=$(mktemp)
trap 'rm -f "$new"' EXIT
# shellcheck disable=SC2024  # الملف المؤقت بتاعنا، فالتحويل بصلاحيتنا هو المطلوب؛ sudo لـ nft بس
sudo nft list ruleset > "$new"

shopt -s nullglob
snaps=(fw/*.nft)
last=""
if [ $__{#snaps[@]} -gt 0 ]; then last=$__{snaps[-1]}; fi
name="fw/$(date +%F-%H%M%S).nft"

if [ -z "$last" ]; then
  cp "$new" "$name"
  echo "أول لقطة: $name"
elif diff -u "$last" "$new"; then
  echo "زي ما هو (آخر لقطة $last)"
else
  cp "$new" "$name"
  echo "اتغيّر: اللقطة الجديدة $name"
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (سيرفر srv في المعمل، ubuntu:24.04 جوه Docker، والقاعدة الجديدة جدول تجربة بيمنع 9000)
root@srv:~# mkdir -p fwsnap && cp /labs/u18/fw-snap.sh fwsnap/ && shellcheck fwsnap/fw-snap.sh; echo "shellcheck exit=$?"
shellcheck exit=0
root@srv:~# bash fwsnap/fw-snap.sh; ls fwsnap/fw
أول لقطة: fw/2026-12-23-210801.nft
2026-12-23-210801.nft
root@srv:~# bash fwsnap/fw-snap.sh
زي ما هو (آخر لقطة fw/2026-12-23-210801.nft)
root@srv:~# nft add table inet lab; nft add chain inet lab input "{ type filter hook input priority 10; }"; nft add rule inet lab input tcp dport 9000 drop
root@srv:~# bash fwsnap/fw-snap.sh; ls fwsnap/fw
--- fw/2026-12-23-210801.nft	2026-12-23 21:08:01.749013217 +0000
+++ /tmp/tmp.1RPRKIe35n	2026-12-23 21:08:02.589873744 +0000
@@ -19,3 +19,9 @@
 		ip daddr 127.0.0.11 counter packets 0 bytes 0 jump DOCKER_POSTROUTING
 	}
 }
+table inet lab {
+	chain input {
+		type filter hook input priority filter + 10; policy accept;
+		tcp dport 9000 drop
+	}
+}
اتغيّر: اللقطة الجديدة fw/2026-12-23-210802.nft
2026-12-23-210801.nft
2026-12-23-210802.nft
root@srv:~# nft delete table inet lab
~~~

**هتشوف إيه:** أول مرة [[أول لقطة]] وملف واحد. التانية من غير تغيير [[زي ما هو]] ومفيش ملف جديد. بعد ما زوّدنا جدول [[inet lab]]: الـ diff بيوريه بـ [[+]] كله، و [[اتغيّر]]، وملفين في [[fw/]]. (الجدول [[ip nat]] اللي فوق في الـ diff بتاع Docker.)

**كل جزء بيعمل إيه:**
- **[[cd "$(dirname "$0")"]]:** السكربت بيشتغل جنب نفسه، فـ [[fw/]] دايمًا في نفس المكان مهما كنت فين.
- **[[mktemp]] و [[trap 'rm -f "$new"' EXIT]]:** اللقطة الجديدة في ملف مؤقت، والـ trap بيمسحه في الآخر في كل الحالات (الـ trap بالتفصيل في وحدة «سكربت بيتكلم مع اليوزر»).
- **[[# shellcheck disable=SC2024]]:** shellcheck بينبّه إن [[sudo cmd > file]] التحويل بيتعمل بصلاحيتك انت مش root. هنا ده المطلوب: الملف المؤقت بتاعك، و sudo لـ nft بس.
- **[[snaps=(fw/*.nft)]] مع [[nullglob]]:** لستة اللقطات مترتبة بالاسم (والاسم تاريخ، فالترتيب زمني)، و [[$__{snaps[-1]}]] آخر واحدة. [[nullglob]] بيخلّي اللستة فاضية لو مفيش ملفات بدل ما تبقى الكلمة [[fw/*.nft]] نفسها.
- **[[elif diff -u "$last" "$new"]]:** diff كوده 0 لو زي بعض (فـ «زي ما هو»)، و 1 لو فيه فرق وبيطبعه.

**الغلطة اللي حصلت:** النسخة الأولى كانت بتسمّي الملف [[%F-%H%M]] (بالدقيقة) زي ما التمرين قال، وبتجيب آخر لقطة بـ [[ls]]. التشغيلات التلاتة جم في نفس الدقيقة، فاللقطة الجديدة اتكتبت بنفس اسم الأولى ومسحتها: [[ls fw]] في الآخر طلّع ملف واحد، والقديم راح (تحت). الحل الثواني في الاسم ([[%H%M%S]]). (shellcheck برضه نبّه على [[ls]]، فبقت array.)

~~~text النسخة الأولى (الاسم بالدقيقة): اتشغّلت فعلًا، تشغيلة واحدة
root@srv:~# mkdir -p fwsnap && cp /labs/u18/fw-snap.sh fwsnap/ && shellcheck fwsnap/fw-snap.sh; echo "shellcheck exit=$?"

In fwsnap/fw-snap.sh line 8:
sudo nft list ruleset > "$new"
                      ^-- SC2024 (warning): sudo doesn't affect redirects. Use ..| sudo tee file


In fwsnap/fw-snap.sh line 10:
last=$(ls -1 fw/*.nft 2>/dev/null | tail -n 1 || true)
       ^------------------------^ SC2012 (info): Use find instead of ls to better handle non-alphanumeric filenames.

For more information:
  https://www.shellcheck.net/wiki/SC2024 -- sudo doesn't affect redirects. Us...
  https://www.shellcheck.net/wiki/SC2012 -- Use find instead of ls to better ...
shellcheck exit=1
root@srv:~# bash fwsnap/fw-snap.sh; ls fwsnap/fw
# Warning: table ip nat is managed by iptables-nft, do not touch!
أول لقطة: fw/2026-12-23-2102.nft
2026-12-23-2102.nft
root@srv:~# bash fwsnap/fw-snap.sh
# Warning: table ip nat is managed by iptables-nft, do not touch!
زي ما هو (آخر لقطة fw/2026-12-23-2102.nft)
root@srv:~# nft add table inet lab; nft add chain inet lab input "{ type filter hook input priority 10; }"; nft add rule inet lab input tcp dport 9000 drop
root@srv:~# bash fwsnap/fw-snap.sh; ls fwsnap/fw
# Warning: table ip nat is managed by iptables-nft, do not touch!
--- fw/2026-12-23-2102.nft	2026-12-23 21:02:38.542767377 +0000
+++ /tmp/tmp.jFxF1OPhSW	2026-12-23 21:02:39.304552601 +0000
@@ -19,3 +19,9 @@
 		ip daddr 127.0.0.11 counter packets 0 bytes 0 jump DOCKER_POSTROUTING
 	}
 }
+table inet lab {
+	chain input {
+		type filter hook input priority filter + 10; policy accept;
+		tcp dport 9000 drop
+	}
+}
اتغيّر: اللقطة الجديدة fw/2026-12-23-2102.nft
2026-12-23-2102.nft
root@srv:~# nft delete table inet lab
~~~` },
        { lvl: 'كبير', t: R`فايروول بزرار رجوع`, what: R`سكربت [[apply-fw.sh FILE]] أوله [[set -euo pipefail]]: بيرفض لو مش root، ويفحص الملف بـ [[nft -c -f]] قبل أي حاجة، ويحفظ الـ ruleset الحالي، ويشغّل رجوع تلقائي في الخلفية بعد ٦٠ ثانية، ويطبّق، ويسأل «لسه شايفني؟» بـ [[read -t 50]]. لو جاوبت [[y]] يلغي الرجوع، ولو لأ أو مفيش رد الرجوع بيحصل لوحده. وكل خطوة في [[/var/log/apply-fw.log]]. جرّبه في كونتينر [[--privileged]] بس.`, done: R`ملف فيه غلطة syntax بيترفض والـ ruleset ما اتلمسش. ملف سليم مع [[y]] بيفضل مطبّق بعد دقيقتين، ومن غير رد بيرجع للقديم ([[nft list ruleset]] زي اللقطة)، وتطبيقه مرتين ورا بعض مبيكررش القواعد (الملف أوله [[delete table]] زي الدرس).`, ext: R`خلّيه يحفظ آخر ٥ نسخ ويرجع لأي واحدة بالاسم، ويطبع [[diff]] بين الحالي والجديد قبل التطبيق ويسألك.`, sol: R`~~~bash apply-fw.sh
#!/usr/bin/env bash
# apply-fw.sh FILE: يطبّق ruleset بزرار رجوع: لو مردّتش في 50 ثانية بيرجع للقديم لوحده بعد 60
# الرجوع بيلمس الجداول اللي في الملف بس، عشان جداول Docker أو أي برنامج تاني متتلمسش
set -euo pipefail
LOG=/var/log/apply-fw.log
STATE=/var/lib/apply-fw
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

[ "$(id -u)" -eq 0 ] || { echo "لازم root: sudo $0 $*" >&2; exit 1; }
if [ $# -ne 1 ] || [ ! -f "$1" ]; then echo "usage: $0 RULES.nft" >&2; exit 2; fi
NEW=$1

if ! nft -c -f "$NEW"; then
  log "rejected $NEW: syntax check failed, nothing changed"
  exit 1
fi

mkdir -p "$STATE"
BACKUP=$(mktemp "$STATE/before-$(date +%Y%m%d-%H%M%S)-XXXX.nft")

# كل جدول الملف بيعرّفه: نرجّعه زي ما كان، أو نمسحه لو مكانش موجود
while read -r family name; do
  printf 'table %s %s\ndelete table %s %s\n' "$family" "$name" "$family" "$name" >> "$BACKUP"
  if nft list table "$family" "$name" > /dev/null 2>&1; then
    nft list table "$family" "$name" >> "$BACKUP"
  fi
done < <(grep -oE '^table [a-z0-9]+ [A-Za-z0-9_-]+' "$NEW" | awk '{print $2, $3}' | sort -u)
log "saved the tables in $NEW to $BACKUP"

setsid bash -c "sleep 60; nft -f '$BACKUP' && echo \"\$(date '+%F %T') rolled back to $BACKUP\" >> $LOG" < /dev/null > /dev/null 2>&1 &
ROLLBACK=$!
log "rollback armed (pid $ROLLBACK, 60s)"

nft -f "$NEW"
log "applied $NEW"

ANS=""
read -r -t 50 -p "لسه شايفني؟ اكتب y خلال 50 ثانية: " ANS || true
echo
if [ "$ANS" = y ]; then
  kill "$ROLLBACK"
  log "confirmed: keeping $NEW (rollback cancelled)"
else
  log "no confirmation: rollback will run by itself"
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (سيرفر srv في المعمل: ubuntu:24.04 جوه Docker بـ --privileged، و good.nft هو myfw.nft بتاع الدرس و broken.nft نفس الملف بغلطة dprt. «من غير رد» معمول بـ sleep 55 | عشان الـ stdin يفضل مفتوح ومحدش يكتب، زي حد اتقفل برا وماقدرش يرد)
root@srv:~# iptables -t nat -S | head -2; nft list tables
-P PREROUTING ACCEPT
-P INPUT ACCEPT
table ip nat
root@srv:~# cp /labs/u18/apply-fw.sh /labs/u18/good.nft . && shellcheck apply-fw.sh; echo "shellcheck exit=$?"
shellcheck exit=0
root@srv:~# sed "s/tcp dport 22/tcp dprt 22/" good.nft > broken.nft; cp apply-fw.sh good.nft /tmp/; su ali -c "bash /tmp/apply-fw.sh /tmp/good.nft"; echo "exit=$?"
لازم root: sudo /tmp/apply-fw.sh /tmp/good.nft
exit=1
root@srv:~# bash apply-fw.sh broken.nft; echo "exit=$?"; nft list tables
broken.nft:10:9-12: Error: syntax error, unexpected string
    tcp dprt 22 counter accept
        ^^^^
2026-12-23 21:15:53 rejected broken.nft: syntax check failed, nothing changed
exit=1
table ip nat
root@srv:~# echo y | bash apply-fw.sh good.nft; echo "exit=$?"; nft list tables
2026-12-23 21:15:54 saved the tables in good.nft to /var/lib/apply-fw/before-20261223-211554-ZwLL.nft
2026-12-23 21:15:54 rollback armed (pid 67, 60s)
2026-12-23 21:15:54 applied good.nft

2026-12-23 21:15:54 confirmed: keeping good.nft (rollback cancelled)
exit=0
table ip nat
table inet myfw
root@srv:~# ls /var/lib/apply-fw/; cat /var/lib/apply-fw/*.nft
before-20261223-211554-ZwLL.nft
table inet myfw
delete table inet myfw
--- بعد 70 ثانية
root@srv:~# nft list tables; pgrep -fa "^sleep 60$" || echo "no rollback timer"
table ip nat
table inet myfw
no rollback timer
root@srv:~# echo y | bash apply-fw.sh good.nft > /dev/null; nft list ruleset | grep -c "tcp dport 22"
# Warning: table ip nat is managed by iptables-nft, do not touch!
1
--- نفس الملف من غير رد: الـ stdin مفتوح ومحدش بيكتب (والجدول myfw موجود قبلها، فالرجوع لازم يرجّعه مش يمسحه)
root@srv:~# sed -i "s/tcp dport { 80, 443 }/tcp dport { 80, 443, 8443 }/" good.nft; nft list ruleset > /tmp/before.nft
# Warning: table ip nat is managed by iptables-nft, do not touch!
root@srv:~# sleep 55 | bash apply-fw.sh good.nft; echo "exit=$?"; nft list ruleset | grep "dport {"
2026-12-23 21:17:06 saved the tables in good.nft to /var/lib/apply-fw/before-20261223-211706-HMwM.nft
2026-12-23 21:17:06 rollback armed (pid 160, 60s)
2026-12-23 21:17:06 applied good.nft

2026-12-23 21:17:56 no confirmation: rollback will run by itself
exit=0
# Warning: table ip nat is managed by iptables-nft, do not touch!
		tcp dport { 80, 443, 8443 } counter packets 0 bytes 0 accept
--- بعد 15 ثانية كمان (الرجوع بيحصل عند الثانية 60)
root@srv:~# nft list ruleset | diff /tmp/before.nft - && echo "ruleset = before"; iptables -t nat -S | head -2
# Warning: table ip nat is managed by iptables-nft, do not touch!
ruleset = before
-P PREROUTING ACCEPT
-P INPUT ACCEPT
root@srv:~# cat /var/log/apply-fw.log
2026-12-23 21:15:53 rejected broken.nft: syntax check failed, nothing changed
2026-12-23 21:15:54 saved the tables in good.nft to /var/lib/apply-fw/before-20261223-211554-ZwLL.nft
2026-12-23 21:15:54 rollback armed (pid 67, 60s)
2026-12-23 21:15:54 applied good.nft
2026-12-23 21:15:54 confirmed: keeping good.nft (rollback cancelled)
2026-12-23 21:17:05 saved the tables in good.nft to /var/lib/apply-fw/before-20261223-211705-IPuY.nft
2026-12-23 21:17:05 rollback armed (pid 116, 60s)
2026-12-23 21:17:05 applied good.nft
2026-12-23 21:17:05 confirmed: keeping good.nft (rollback cancelled)
2026-12-23 21:17:06 saved the tables in good.nft to /var/lib/apply-fw/before-20261223-211706-HMwM.nft
2026-12-23 21:17:06 rollback armed (pid 160, 60s)
2026-12-23 21:17:06 applied good.nft
2026-12-23 21:17:56 no confirmation: rollback will run by itself
2026-12-23 21:18:06 rolled back to /var/lib/apply-fw/before-20261223-211706-HMwM.nft
~~~

**هتشوف إيه:** يوزر عادي اترفض برسالة. الملف الغلط اترفض في الفحص والجداول زي ما هي. مع [[y]] الجدول اتطبّق، وبعد ٧٠ ثانية لسه موجود ومفيش مؤقت. تطبيقه تاني مكررش ([[grep -c]] = 1). من غير رد: الجدول الجديد (فيه 8443) اتطبّق، وبعد الثانية ٦٠ رجع للي كان قبله بالظبط ([[ruleset = before]])، وجداول Docker سليمة ([[iptables -t nat -S]] شغال). واللوج فيه كل خطوة بالوقت.

**كل جزء بيعمل إيه:**
- **[[id -u]] لازم 0:** nft محتاج root، والرسالة بتقولك تشغّله إزاي.
- **[[nft -c -f]] الأول:** فحص من غير تطبيق، فالملف الغلط مبيلمسش حاجة.
- **النسخة الاحتياطية للجداول اللي في الملف بس:** [[grep -oE '^table ...']] بيطلّع كل جدول الملف بيعرّفه، ولكل واحد بنكتب [[table X]] و [[delete table X]] (عشان الرجوع يمسح الجديد حتى لو مكانش موجود قبل كده)، وبعدهم [[nft list table]] لو كان موجود. فالرجوع بيرجّع الجدول ده زي ما كان أو بيشيله، ومبيلمسش أي جدول تاني.
- **[[mktemp "...-XXXX.nft"]]:** اسم فريد لكل نسخة حتى لو اتشغّل مرتين في نفس الثانية.
- **[[setsid bash -c "sleep 60; nft -f BACKUP ..." &]]:** الرجوع شغال لوحده في الخلفية في session جديدة، فلو الـ ssh اتقطع والسكربت مات، الرجوع لسه هيحصل. و [[$!]] رقمه عشان نلغيه.
- **[[read -r -t 50]] و [[|| true]]:** بيستنى الرد ٥٠ ثانية. لو مفيش رد [[read]] بيفشل، و [[|| true]] عشان [[set -e]] ميوقفش السكربت قبل ما يكتب في اللوج.
- **[[kill "$ROLLBACK"]] لما الرد [[y]]:** بيلغي الرجوع، والقواعد الجديدة بتفضل.
- **[[delete table]] في أول good.nft:** زي الدرس، فتطبيقه مرتين بيبدّل الجدول مش بيكرر القواعد.

**الغلطة اللي حصلت:** النسخة الأولى كانت بتحفظ الـ ruleset كله وترجعه بـ [[flush ruleset]]. على سيرفر عليه Docker ده بوّظ جدول [[ip nat]] بتاع Docker: بعد الرجوع [[iptables -t nat -S]] بقى يقول [[table 'nat' is incompatible, use 'nft' tool.]] (تحت). الجدول اترجع بنفس القواعد بس من غير المعلومات اللي iptables-nft بيحطها فيه، فـ Docker (اللي بيكتب قواعده بـ iptables) مش هيقدر يعدّل فيه لما تشغّل كونتينر جديد بـ port. اتصلحت بإن النسخة والرجوع بقوا للجداول اللي في الملف بس. واتشاف كمان إن تشغيلتين في نفس الثانية كانوا بيكتبوا نفس اسم النسخة، فبقى [[mktemp]].

~~~text النسخة الأولى (نسخة ورجوع للـ ruleset كله): اتشغّلت فعلًا، تشغيلة واحدة على سيرفر جديد
root@srv:~# iptables -t nat -S | head -2; nft list tables
-P PREROUTING ACCEPT
-P INPUT ACCEPT
table ip nat
root@srv:~# cp /labs/u18/apply-fw.v1.sh /labs/u18/good.nft .; sleep 55 | bash apply-fw.v1.sh good.nft; echo "exit=$?"
# Warning: table ip nat is managed by iptables-nft, do not touch!
2026-12-23 21:11:14 saved current ruleset to /var/lib/apply-fw/before-20261223-211114.nft
2026-12-23 21:11:14 rollback armed (pid 32, 60s)
2026-12-23 21:11:14 applied good.nft

2026-12-23 21:12:04 no confirmation: rollback will run by itself
exit=0
root@srv:~# nft list tables; iptables -t nat -S | head -2
table ip nat
iptables v1.8.10 (nf_tables): table $__btnat' is incompatible, use 'nft' tool.
~~~` },
        { lvl: 'فكرة', t: R`شبكة الكونتينرات بتاعتك`, what: R`ابني بـ docker شبكة صغيرة فيها ٣ كونتينرات: «سيرفر» عليه فايروول بـ nft، و «عميل» مسموحله، و «غريب» مش مسموحله (بالـ IP). انت اللي بتقرر القواعد، والهدف تثبت بالتجربة إن كل قاعدة بتعمل اللي انت فاكره.`, done: R`فيه سكربت بيبني كل حاجة وسكربت بيمسحها (الكونتينرات والشبكة اللي عملتها بس)، وجدول بيقول كل محاولة اتصال المفروض تنجح ولا لأ، والنتيجة الفعلية من [[nc -zw 3]] مطابقة.`, ext: R`زوّد [[tcpdump]] على السيرفر يثبت إن الـ packets المرفوضة وصلت الكارت واتشالت، وجرّب [[reject]] و [[drop]] وقارن الوقت.`, sol: R`~~~bash fwlab-up.sh
#!/usr/bin/env bash
# fwlab-up.sh: شبكة fwlab فيها سيرفر عليه nft وعميل مسموحله وغريب مش مسموحله
set -euo pipefail
IMG=$__{IMG:-ubuntu-nft}
NET=fwlab
docker network create --subnet 198.51.100.0/24 "$NET" > /dev/null
docker run -d --name fwlab-srv --network "$NET" --ip 198.51.100.10 --cap-add NET_ADMIN "$IMG" sleep infinity > /dev/null
docker run -d --name fwlab-ok  --network "$NET" --ip 198.51.100.20 "$IMG" sleep infinity > /dev/null
docker run -d --name fwlab-bad --network "$NET" --ip 198.51.100.30 "$IMG" sleep infinity > /dev/null
docker exec -d -w /tmp fwlab-srv python3 -m http.server 80
docker exec -d -w /tmp fwlab-srv python3 -m http.server 8080
docker exec -i fwlab-srv nft -f - <<'RULES'
table inet fwlab
delete table inet fwlab
table inet fwlab {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    iif "lo" accept
    ip saddr 198.51.100.20 tcp dport 8080 accept
    tcp dport 80 accept
    tcp dport 8081 reject with tcp reset
  }
}
RULES
echo "fwlab up: srv 198.51.100.10, ok 198.51.100.20, bad 198.51.100.30"
~~~

~~~bash fwlab-test.sh
#!/usr/bin/env bash
# fwlab-test.sh: كل محاولة اتصال، المتوقع، والنتيجة الفعلية من nc -zw 3
set -uo pipefail
SRV=198.51.100.10
fail=0
printf '%-10s %-6s %-9s %-9s %s\n' FROM PORT EXPECTED ACTUAL TIME
while read -r from port expected; do
  start=$(date +%s.%N)
  if docker exec "fwlab-$from" nc -zw 3 "$SRV" "$port" 2> /dev/null; then actual=open; else actual=closed; fi
  t=$(awk -v s="$start" -v e="$(date +%s.%N)" 'BEGIN {printf "%.1fs", e - s}')
  mark=""; [ "$actual" = "$expected" ] || { mark="  <-- MISMATCH"; fail=1; }
  printf '%-10s %-6s %-9s %-9s %s%s\n' "$from" "$port" "$expected" "$actual" "$t" "$mark"
done <<'TABLE'
ok 80 open
bad 80 open
ok 8080 open
bad 8080 closed
ok 22 closed
ok 8081 closed
TABLE
exit "$fail"
~~~

~~~bash fwlab-down.sh
#!/usr/bin/env bash
# fwlab-down.sh: بيمسح الكونتينرات والشبكة اللي fwlab-up عملها بس (بالاسم)
docker rm -f fwlab-srv fwlab-ok fwlab-bad > /dev/null 2>&1
docker network rm fwlab > /dev/null 2>&1
docker ps -a --filter name=fwlab --format '{{.Names}}'; docker network ls --filter name=fwlab --format '{{.Name}}'
echo "fwlab removed"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (على الجهاز اللي عليه Docker، من Git Bash. الـ image اسمه ubuntu-nft: ubuntu:24.04 فيه nftables و python3 و netcat-openbsd؛ في المعمل كان image تجربة فيه الباكدجات دي وأكتر)
you@pc:~/fwlab$ ls
apply-fw.sh
dns-race.sh
fw-snap.sh
fwlab-down.sh
fwlab-test.sh
fwlab-up.sh
good.nft
tmp-ip.sh
you@pc:~/fwlab$ ./fwlab-up.sh
fwlab up: srv 198.51.100.10, ok 198.51.100.20, bad 198.51.100.30
you@pc:~/fwlab$ ./fwlab-test.sh; echo "exit=$?"
FROM       PORT   EXPECTED  ACTUAL    TIME
ok         80     open      open      0.3s
bad        80     open      open      0.3s
ok         8080   open      open      0.3s
bad        8080   closed    closed    3.2s
ok         22     closed    closed    3.3s
ok         8081   closed    closed    0.3s
exit=0
you@pc:~/fwlab$ docker exec fwlab-srv nft list table inet fwlab
table inet fwlab {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		iif "lo" accept
		ip saddr 198.51.100.20 tcp dport 8080 accept
		tcp dport 80 accept
		tcp dport 8081 reject with tcp reset
	}
}
you@pc:~/fwlab$ ./fwlab-down.sh
fwlab removed
~~~

**التصميم وليه:**
- **العناوين ثابتة من شبكة توثيق [[198.51.100.0/24]]:** الفايروول بيسمح بالـ IP، فلازم كل كونتينر ياخد نفس العنوان كل مرة ([[--ip]])، والشبكة دي محجوزة للأمثلة فمش هتتعارض مع شبكة بيتك.
- **السيرفر بس عليه [[--cap-add NET_ADMIN]]:** ده اللي محتاج يعدّل الفايروول. العميل والغريب مش محتاجينها.
- **القواعد بتغطي كل حالة:** 80 مفتوح للكل، 8080 للعميل بس ([[ip saddr 198.51.100.20]])، 8081 [[reject]]، وأي حاجة تانية [[policy drop]].
- **جدول الاختبار جوه السكربت ([[<<'TABLE']]):** كل سطر «مين، بورت، المتوقع». السكربت بيقارن ويكتب [[MISMATCH]] ويرجع كود 1 لو أي سطر اختلف، فينفع يتشغّل بعد أي تعديل في القواعد.
- **عمود الوقت:** المرفوض بـ [[drop]] خد ٣.٢ ثانية (nc فضل مستني الـ timeout)، و [[reject]] على 8081 رجع في ٠.٣ ثانية. ده الـ EXT متقاس.
- **[[fwlab-down.sh]] بيمسح بالاسم بس:** الكونتينرات التلاتة والشبكة اللي اتعملت، ومفيش أي [[prune]]، وبيطبع اللي فاضل بالاسم ده (ولا حاجة) عشان تتأكد.

**الغلطة الشائعة:** تختبر بالـ ping بس: الفايروول ممكن يسمح بـ ICMP ويقفل كل البورتات أو العكس، فالـ ping بيقول «شغال» والخدمة مقفولة. الاختبار لازم يبقى على البورت نفسه زي [[nc -zw 3]].` },
      ],
      n: "الواي فاي و IP ثابت، والـ DNS اللي جهازك بيستخدمه فعلًا، وتشغيل الكارت وإطفاؤه، وقراية الفايروول وكتابته",
      items: [
        {
          cmd: "nmcli",
          title: "الواي فاي و IP ثابت من الترمنال",
          desc: R`[[nmcli]] هو الترمنال بتاع NetworkManager، البرنامج اللي بيدير الشبكة في أوبونتو Desktop وفيدورا ومعظم توزيعات الـ desktop (وهو اللي ورا أيقونة الواي فاي فوق). أي حاجة بتعملها من الإعدادات بالماوس تقدر تعملها بيه: تشوف الشبكات حواليك، وتدخل واي فاي، وتحط IP ثابت، وترجع لـ DHCP.

مصطلحين: الـ device هو الكارت نفسه ([[wlp2s0]] واي فاي، و [[enp3s0]] أو [[eth0]] سلك)، والـ connection (أو profile) إعدادات محفوظة باسم: الواي فاي بيتسمّى باسم الشبكة، والسلك غالبًا [[Wired connection 1]]. والـ IP الثابت بيتحط على الـ connection مش على الـ device، فممكن يبقى عندك IP ثابت في شبكة البيت و DHCP في الشغل على نفس الكارت.

• [[nmcli device status]]: كل كارت، ونوعه، وحالته ([[connected]] أو [[disconnected]] أو [[unmanaged]] يعني NetworkManager مش ماسكه)، ومتوصل بأنهي connection.
• [[nmcli dev wifi list]]: الشبكات اللي حواليك: [[SSID]] الاسم، و [[CHAN]] القناة، و [[SIGNAL]] قوة الإشارة من 100، و [[BARS]] نفس الكلام كأعمدة، و [[SECURITY]] (WPA2 أو WPA3 أو [[--]] مفتوحة)، و [[*]] في أول السطر جنب اللي انت عليها. و [[--rescan yes]] يعمل scan جديد دلوقتي.
• [[nmcli --ask dev wifi connect "HomeWiFi"]]: يدخل الشبكة ويسألك الباسورد. [[--ask]] option عام لـ nmcli، فمكانه قبل [[dev]]. وفيه شكل تاني [[password "..."]] في آخر الأمر، بس كده الباسورد هيتسجّل في الـ history.
• [[nmcli con show]]: الـ connections المحفوظة، و [[--active]] اللي شغالة بس.

IP ثابت: [[nmcli con mod "Wired connection 1"]] (modify) وبعده الإعدادات:
• [[ipv4.method manual]] يعني من غير DHCP.
• [[ipv4.addresses 192.168.1.50/24]]: الـ [[/24]] معناها أول ٢٤ bit (أول ٣ أرقام) هما الشبكة، يعني الجهاز ده بيكلّم من 192.168.1.1 لـ 192.168.1.254 مباشرة، وده نفس الـ subnet mask القديم [[255.255.255.0]].
• [[ipv4.gateway 192.168.1.1]] الراوتر، و [[ipv4.dns "1.1.1.1 8.8.8.8"]] الـ DNS.
والإعدادات مبتتطبّقش غير لما تعمل [[nmcli con up "الاسم"]]، وبتتحفظ وتفضل بعد الريستارت. والرجوع: [[ipv4.method auto]] وتفضّي الباقي بـ [[""]]. واختار IP برّه مدى الـ DHCP بتاع الراوتر (من صفحة إعداداته) عشان جهاز تاني مياخدش نفس الرقم. وعلى Desktop وانت قاعد قدام الجهاز nmcli بيشتغل من غير sudo، أما بـ ssh فمحتاجه.

أوبونتو Server غالبًا مفيهوش NetworkManager: الشبكة مكتوبة YAML في [[/etc/netplan/*.yaml]]، و netplan بيحوّلها لإعدادات systemd-networkd. و [[sudo netplan try]] بيطبّق ويستناك ١٢٠ ثانية تدوس Enter، ولو اتقطعت ومعرفتش تأكّد بيرجّع القديم لوحده، وده بالظبط اللي محتاجه على سيرفر بعيد. و [[sudo netplan apply]] يطبّق على طول. و [[gateway4:]] اللي في شروحات قديمة بقت deprecated، والصح [[routes:]] زي الحل تحت. ومن أوبونتو 23.10 حتى NetworkManager على الـ desktop بيحفظ الـ connections كـ YAML في [[/etc/netplan/90-NM-*.yaml]] (جربتها: [[nmcli con mod]] عمل الملف ده). وعلى فيدورا وديبيان الملفات في [[/etc/NetworkManager/system-connections/]].`,
          example: R`nmcli device status
nmcli dev wifi list
nmcli --ask dev wifi connect "HomeWiFi"
nmcli con show
sudo nmcli con mod "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns "1.1.1.1 8.8.8.8"
sudo nmcli con up "Wired connection 1"
ip -br a
sudo nmcli con mod "Wired connection 1" ipv4.method auto ipv4.addresses "" ipv4.gateway "" ipv4.dns ""
sudo nmcli con up "Wired connection 1"`,
          try: R`على جهازك (مش سيرفر بتدخله بـ ssh): اعرض الكروت والشبكات اللي حواليك. اعرف اسم الـ connection اللي انت عليه، وحط IP ثابت في نفس شبكتك (برّه مدى الـ DHCP)، واتأكد بـ [[ip -br a]] و [[ping 1.1.1.1]]، ورجّعه DHCP.`,
          practice: [
            { lvl: 'سريع', t: R`[[nmcli device status]]، وبعدين نفس الحاجة بشكل ينفع لسكربت: [[nmcli -t -f DEVICE,TYPE,STATE device]].`, done: R`الأول جدول بعناوين، والتاني من غير عناوين والحقول مفصولة بـ [[:]] من غير مسافات، فـ [[nmcli -t -f DEVICE,STATE device | cut -d: -f1]] بيطبع أسامي الكروت بس.`, sol: R`~~~text اتشغّل فعلًا (معمل: ubuntu:24.04 بـ systemd و NetworkManager 1.46، الكارت eth0 عليه البروفايل الأساسي، وكارت تاني lab0 متوصل براوتر تجربة بيدّي DHCP)
ali@lab:~$ nmcli device status
DEVICE  TYPE      STATE                   CONNECTION         
eth0    ethernet  connected               Wired connection 1 
lab0    ethernet  connected               Wired connection 2 
lo      loopback  connected (externally)  lo                 
ali@lab:~$ nmcli -t -f DEVICE,TYPE,STATE device
eth0:ethernet:connected
lab0:ethernet:connected
lo:loopback:connected (externally)
ali@lab:~$ nmcli -t -f DEVICE,STATE device | cut -d: -f1
eth0
lab0
lo
~~~

**ليه كده:** الجدول العادي معمول للعين: عناوين، ومسافات علشان الأعمدة تتظبط، وكلمة [[connected (externally)]] فيها مسافات. [[-t]] (terse) بيشيل العناوين والمسافات ويفصل الحقول بـ [[:]]، و [[-f]] بيختار الحقول بالترتيب اللي انت عايزه. كده كل سطر بقى شكله ثابت، و [[cut -d: -f1]] بياخد أول حقل بس: أسامي الكروت.

**الغلطة الشائعة:** تقطّع الجدول العادي بـ awk على المسافات: [[connected (externally)]] اتقسمت، فعمود الحالة بقى [[connected]] بس، وعمود الـ CONNECTION بقى [[Wired]] بدل [[Wired connection 1]]، وفي سطر [[lo]] بقى [[(externally)]] (تحت). في السكربتات استخدم [[-t -f]] دايمًا.

~~~text اتشغّل فعلًا (نفس المعمل)
ali@lab:~$ nmcli device status | awk '{print $3, "|", $4}'
STATE | CONNECTION
connected | Wired
connected | Wired
connected | (externally)
~~~` },
            { lvl: 'تطبيق', t: R`على لابتوب: [[nmcli -f IN-USE,SSID,SIGNAL,SECURITY dev wifi list]]، واعرف الشبكة اللي انت عليها وأقوى شبكة حواليك.`, done: R`الشبكة اللي انت عليها قدامها [[*]] في عمود [[IN-USE]]، وتقدر تقول رقم الإشارة بتاعها، وأنهي شبكة رقمها أعلى ونوع التأمين بتاعها (WPA2 أو WPA3).`, sol: R`~~~text اتشغّل فعلًا (نفس المعمل: مفيهوش كارت واي فاي، فاللستة فاضية)
ali@lab:~$ nmcli -f IN-USE,SSID,SIGNAL,SECURITY dev wifi list; echo "exit=$?"
exit=0
ali@lab:~$ nmcli radio wifi; echo "exit=$?"
enabled
exit=0
~~~

**ليه كده:** المعمل كونتينر مفيهوش كارت واي فاي، فالأمر رجع ولا سطر (حتى من غير العناوين) والكود 0، يعني «مفيش شبكات» مش error. لاحظ إن [[nmcli radio wifi]] قال [[enabled]]: ده إعداد في NetworkManager (الراديو مش مقفول)، مش دليل إن فيه كارت. على لابتوب حقيقي (من [[man nmcli]] وصفحة nmcli-examples): كل سطر شبكة، وعمود [[IN-USE]] فيه [[*]] قدام الشبكة اللي انت عليها، و [[SIGNAL]] رقم من 0 لـ 100 (أعلى = أقوى)، و [[SECURITY]] زي [[WPA2]] أو [[WPA2 WPA3]] أو [[--]] للشبكة المفتوحة. اللستة دي متاخدة من آخر scan، ولو عايز scan جديد [[nmcli dev wifi rescan]].

**الغلطة الشائعة:** تستنتج من لستة فاضية إن الواي فاي بايظ. اتأكد الأول إن فيه كارت أصلًا: [[nmcli device status]] لازم يبقى فيه سطر TYPE بتاعه [[wifi]]. لو مفيش، المشكلة driver أو كارت مقفول من BIOS، مش شبكة.` },
            { lvl: 'تحدي', t: R`على جهازك (مش جهاز داخله بـ ssh): حط IP ثابت زي الدرس، واقرا الطريقة بـ [[nmcli -g ipv4.method con show "اسم-الـ-connection"]]، واتأكد بـ [[ping -c 2 1.1.1.1]]، ورجّعه DHCP واقرا الطريقة تاني.`, done: R`[[-g]] بيطبع [[manual]] وانت على الثابت و [[auto]] بعد الرجوع، و [[ip -br a]] بيوري العنوان اللي اخترته وبعدين عنوان DHCP لوحده، والـ ping شغال في الحالتين. لو بعد الرجوع لقيت العنوانين مع بعض، يبقى [[ipv4.addresses]] لسه في البروفايل: فضّيه بـ [[ipv4.addresses ""]] واعمل [[con up]] تاني.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل. التجربة على الكارت التاني lab0 وبروفايله «Wired connection 2» عشان eth0 هو اللي المعمل داخل منه، والـ ping على الراوتر 10.0.1.1 بدل 1.1.1.1 لأن الإنترنت في المعمل جاي من eth0)
ali@lab:~$ nmcli con show
NAME                UUID                                  TYPE      DEVICE 
Wired connection 1  bb093c6c-944c-34f1-ad26-20ea3c85d995  ethernet  eth0   
Wired connection 2  ebd4f353-c3c6-3f1e-97ce-6c346e24ed76  ethernet  lab0   
lo                  8be5db42-05ca-4125-a83d-71f2d7e5aca1  loopback  lo     
ali@lab:~$ nmcli -g ipv4.method con show "Wired connection 2"; ip -br a show lab0
auto
lab0@if2         UP             10.0.1.122/24 fe80::9b7b:add6:2f6b:954e/64 
ali@lab:~$ sudo nmcli con mod "Wired connection 2" ipv4.method manual ipv4.addresses 10.0.1.50/24 ipv4.gateway 10.0.1.1 ipv4.dns "1.1.1.1 8.8.8.8"
ali@lab:~$ nmcli -g ipv4.method con show "Wired connection 2"; ip -br a show lab0
manual
lab0@if2         UP             10.0.1.122/24 fe80::9b7b:add6:2f6b:954e/64 
ali@lab:~$ sudo nmcli con up "Wired connection 2"
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/9)
ali@lab:~$ ip -br a show lab0; ping -c 2 10.0.1.1
lab0@if2         UP             10.0.1.50/24 fe80::9b7b:add6:2f6b:954e/64 
PING 10.0.1.1 (10.0.1.1) 56(84) bytes of data.
64 bytes from 10.0.1.1: icmp_seq=1 ttl=64 time=0.096 ms
64 bytes from 10.0.1.1: icmp_seq=2 ttl=64 time=0.074 ms

--- 10.0.1.1 ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1005ms
rtt min/avg/max/mdev = 0.074/0.085/0.096/0.011 ms
ali@lab:~$ sudo nmcli con mod "Wired connection 2" ipv4.method auto
ali@lab:~$ sudo nmcli con up "Wired connection 2" >/dev/null; sleep 4; nmcli -g ipv4.method,ipv4.addresses con show "Wired connection 2"; ip -br a show lab0
auto
10.0.1.50/24
lab0@if2         UP             10.0.1.50/24 10.0.1.122/24 fe80::9b7b:add6:2f6b:954e/64 
ali@lab:~$ sudo nmcli con mod "Wired connection 2" ipv4.addresses "" ipv4.gateway "" ipv4.dns ""
ali@lab:~$ sudo nmcli con up "Wired connection 2" >/dev/null; sleep 4; nmcli -g ipv4.method con show "Wired connection 2"; ip -br a show lab0; ping -c 2 10.0.1.1
auto
lab0@if2         UP             10.0.1.122/24 fe80::9b7b:add6:2f6b:954e/64 
PING 10.0.1.1 (10.0.1.1) 56(84) bytes of data.
64 bytes from 10.0.1.1: icmp_seq=1 ttl=64 time=0.131 ms
64 bytes from 10.0.1.1: icmp_seq=2 ttl=64 time=0.054 ms

--- 10.0.1.1 ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1026ms
rtt min/avg/max/mdev = 0.054/0.092/0.131/0.038 ms
~~~

**ليه كده:** [[con mod]] بيعدّل البروفايل المحفوظ بس: بعده مباشرة [[-g ipv4.method]] قال [[manual]] بس الكارت لسه على العنوان القديم [[10.0.1.122]]. التغيير اتطبّق لما عملنا [[con up]]، وبقى [[10.0.1.50]] والـ ping على الراوتر شغال. والرجوع: [[ipv4.method auto]] لوحده خلّى الكارت عليه العنوانين مع بعض ([[10.0.1.50]] و [[10.0.1.122]] من DHCP)، لأن [[ipv4.addresses]] لسه في البروفايل، و NetworkManager بيضيفها كعناوين زيادة فوق DHCP. لما فضّينا [[ipv4.addresses]] و [[ipv4.gateway]] و [[ipv4.dns]] بـ [[""]] ورجعنا [[con up]]، فضل عنوان DHCP بس.

**الغلطة اللي حصلت:** [[ipv4.method auto]] لوحده من غير ما تفضّي العنوان. الكارت يفضل ماسك العنوان الثابت، ولو جهاز تاني خده من الراوتر بعدين هيحصل تعارض عناوين. الرجوع الصح سطر واحد: [[sudo nmcli con mod "اسم" ipv4.method auto ipv4.addresses "" ipv4.gateway "" ipv4.dns ""]] وبعده [[con up]].` },
          ],
          mac: ["diff", R`مفيش nmcli على الماك: [[networksetup -listallhardwareports]] الكروت، و [[networksetup -setmanual "Wi-Fi" 192.168.1.50 255.255.255.0 192.168.1.1]] IP ثابت، و [[networksetup -setdhcp "Wi-Fi"]] رجوع، و [[networksetup -setdnsservers "Wi-Fi" 1.1.1.1]] الـ DNS، و [[networksetup -setairportnetwork en0 HomeWiFi]] يدخل واي فاي.`],
          deep: {
            why: R`سيرفر في البيت أو المكتب (Raspberry Pi، NAS، جهاز Home Assistant) لازم IP بتاعه ميتغيّرش عشان تعمله ssh أو port forwarding. وجهاز من غير واجهة أو بتدخله بـ ssh مفيهوش أيقونة واي فاي تدوس عليها. ولما الشبكة «مش شغالة»، [[nmcli device status]] أسرع تشخيص: الكارت شايف السلك؟ متوصل بأنهي profile؟`,
            how: R`NetworkManager خدمة شغالة طول الوقت، وهي اللي بتكلّم الـ kernel: تشغّل الكارت، وتطلب IP بـ DHCP أو تحط الثابت، وتضيف الـ route، وتقول لـ systemd-resolved على الـ DNS (الدرس الجاي). و nmcli بيكلّمها على D-Bus، فلو الخدمة مش شغالة nmcli مش هيعمل حاجة.

والـ profile ملف محفوظ، و [[con mod]] بيعدّل الملف بس، و [[con up]] بيطبّقه على الكارت. ولما الجهاز يقوم، NetworkManager بيدوّر على أنسب profile لكل كارت ويشغّله لوحده.

وعلى أوبونتو 24.04 بالتحديد، NetworkManager بيكتب الـ profile لـ netplan، و netplan بيولّد ملف [[.nmconnection]] في [[/run]] اللي NetworkManager بيقراه. ودي تفصيلة مهمة لو دوّرت على الملف ومش لاقيه في المكان القديم.`,
            when: R`IP ثابت لجهاز في البيت أو المعمل. تبديل واي فاي من ترمنال ssh على جهاز من غير شاشة (بحذر: لو الواي فاي هو اللي انت داخل منه، هتتقطع). سكربت بيجهّز laptop جديد. وتشخيص «النت مش شغال» قبل ما تدخل في [[ip]] و [[dig]].`,
            mistakes: R`IP ثابت جوه مدى الـ DHCP، فيوم ما الراوتر يدّيه لجهاز تاني يحصل تعارض والاتنين يقطعوا. ونسيان [[/24]]. ونسيان [[con up]] وتفتكر التغيير متطبقش. وتعديل الـ IP على جهاز داخله بـ ssh من غير ما تكون حافظ العنوان الجديد. وعلى سيرفر: [[netplan apply]] بدل [[netplan try]]، أو ملف YAML بمسافات غلط (لازم مسافات مش Tab).`
          },
          teach: R`## [[nmcli]] بيكلّم NetworkManager: يقرا حالة الكروت، ويعدّل الـ profiles، ويطبّقها

[[nmcli]] من NetworkManager command line. المعمل: container أوبونتو 24.04 اسمه [[lab]] شغال فيه systemd و NetworkManager 1.46، وفيه كارتين: [[eth0]] على شبكة [[10.0.0.0/24]] (الـ profile بتاعه [[Wired connection 1]] بـ IP ثابت [[10.0.0.10]])، و [[lab0]] متوصل بـ «راوتر» صغير [[10.0.1.1]] بيوزّع IPs بالـ DHCP من [[10.0.1.100]] لـ [[10.0.1.150]] (الـ profile بتاعه [[Wired connection 2]]). يعني [[lab0]] هنا بيلعب دور كارت البيت اللي بياخد IP من الراوتر. وانا [[ali]] بـ [[sudo]]. ومفيش واي فاي في container، فسطور الواي فاي من الـ man page.

---

## ١. [[nmcli device status]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (معمل lab: أوبونتو 24.04 + NetworkManager 1.46، كارت eth0 بـ IP ثابت وكارت lab0 من DHCP راوتر 10.0.1.1)
ali@lab:~$ nmcli device status
DEVICE  TYPE      STATE                   CONNECTION
eth0    ethernet  connected               Wired connection 1
lab0    ethernet  connected               Wired connection 2
lo      loopback  connected (externally)  lo
~~~

| العمود | معناه |
|---|---|
| [[DEVICE]] | اسم كارت الشبكة نفسه، زي [[eth0]] أو [[wlan0]] |
| [[TYPE]] | سلك ([[ethernet]]) ولا واي فاي ([[wifi]]) ولا loopback |
| [[STATE]] | [[connected]] متوصل، و [[disconnected]] لأ، و [[unmanaged]] NetworkManager سايبه |
| [[CONNECTION]] | اسم الـ profile اللي شغال عليه |

و [[(externally)]] جنب [[lo]] يعني الكارت متظبط من حاجة تانية (الـ kernel نفسه) و NetworkManager بيتفرج عليه بس. وقبل ما أظبط المعمل كان [[eth0]] نفسه [[connected (externally)]] (Docker هو اللي حاطط عنوانه) و [[lab0]] كان [[unmanaged]]، لأن أوبونتو بيسيب كروت السلك لـ netplan إلا لو متظبط غير كده.

## ٢. [[nmcli dev wifi list]]

[[dev]] اختصار [[device]] (nmcli بيقبل أي بداية مميزة للكلمة). بيعرض الشبكات حواليك بأعمدة [[IN-USE]] (عليها [[*]] لو انت عليها) و [[SSID]] و [[CHAN]] و [[SIGNAL]] و [[BARS]] و [[SECURITY]] (من الـ man page). في المعمل مطلعش ولا سطر وخرج بـ 0، لأن مفيش كارت واي فاي أصلًا:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nmcli dev wifi list; echo "exit=$?"
exit=0
~~~

## ٣. [[nmcli --ask dev wifi connect "HomeWiFi"]]

[[connect]] وبعده اسم الشبكة، و [[--ask]] يسألك الباسورد بدل ما تكتبه في الأمر (فميتسجّلش في الـ history). من غير كارت واي فاي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nmcli --ask dev wifi connect "HomeWiFi"; echo "exit=$?"
Error: No Wi-Fi device found.
exit=1
~~~

## ٤. [[nmcli con show]]

[[con]] = [[connection]]: الـ profiles المحفوظة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nmcli con show
NAME                UUID                                  TYPE      DEVICE
Wired connection 1  bb093c6c-944c-34f1-ad26-20ea3c85d995  ethernet  eth0
Wired connection 2  ebd4f353-c3c6-3f1e-97ce-6c346e24ed76  ethernet  lab0
lo                  ea3f5973-8239-4455-94cc-c090e6d2e9c1  loopback  lo
~~~

[[UUID]] رقم مميز للـ profile، و [[DEVICE]] الكارت اللي شغال عليه دلوقتي ([[--]] لو مش شغال على أي كارت). و [[Wired connection 2]] دلوقتي واخد IP من الراوتر:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nmcli -g ipv4.method con show "Wired connection 2"; ip -br a show lab0; ip route
auto
lab0@if2         UP             10.0.1.122/24 fe80::59e1:afb:6455:4a2f/64
default via 10.0.0.1 dev eth0 proto static metric 50
default via 10.0.1.1 dev lab0 proto dhcp src 10.0.1.122 metric 101
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.10 metric 50
10.0.1.0/24 dev lab0 proto kernel scope link src 10.0.1.122 metric 101
~~~

[[auto]] = DHCP، والراوتر ادّاه [[10.0.1.122]]، و [[proto dhcp]] في الـ route يعني جه من الـ DHCP. (فيه default route على كل كارت، والأصغر في [[metric]] هو اللي بيكسب.)

---

## ٥. الـ IP الثابت: [[nmcli con mod]]

في الأمثلة بكتب [[Wired connection 1]] وعنوان [[192.168.1.50]] زي بيت عادي. في المعمل عملت نفس الأمر بالظبط على [[Wired connection 2]] بعنوان من شبكة الراوتر بتاعه:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo nmcli con mod "Wired connection 2" ipv4.method manual ipv4.addresses 10.0.1.50/24 ipv4.gateway 10.0.1.1 ipv4.dns "1.1.1.1 8.8.8.8"; echo "exit=$?"
exit=0
ali@lab:~$ ip -br a show lab0
lab0@if2         UP             10.0.1.122/24 fe80::59e1:afb:6455:4a2f/64
~~~

[[mod]] = modify، وبعد اسم الـ profile أزواج «إعداد قيمة»:

| الإعداد | القيمة | معناها |
|---|---|---|
| [[ipv4.method]] | [[manual]] | من غير DHCP، انا هحدد |
| [[ipv4.addresses]] | [[10.0.1.50/24]] | العنوان، و [[/24]] حجم الشبكة |
| [[ipv4.gateway]] | [[10.0.1.1]] | الراوتر |
| [[ipv4.dns]] | [["1.1.1.1 8.8.8.8"]] | سيرفرات DNS، بين علامات تنصيص عشان فيها مسافة |

الأمر مطبعش حاجة، والكارت لسه على [[10.0.1.122]]: [[mod]] بيعدّل الـ profile المحفوظ بس.

## ٦. [[sudo nmcli con up "Wired connection 1"]]

[[up]] طبّق الـ profile على الكارت:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo nmcli con up "Wired connection 2"
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/5)
~~~

و [[D-Bus active path]] ده اسم داخلي، متشغلش بالك بيه.

## ٧. [[ip -br a]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ip -br a show lab0; ip route
lab0@if2         UP             10.0.1.50/24 fe80::59e1:afb:6455:4a2f/64
default via 10.0.0.1 dev eth0 proto static metric 50
default via 10.0.1.1 dev lab0 proto static metric 101
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.10 metric 50
10.0.1.0/24 dev lab0 proto kernel scope link src 10.0.1.50 metric 101
ali@lab:~$ ping -c 1 10.0.1.1 | head -2
PING 10.0.1.1 (10.0.1.1) 56(84) bytes of data.
64 bytes from 10.0.1.1: icmp_seq=1 ttl=64 time=0.561 ms
~~~

العنوان بقى [[10.0.1.50]]، والـ route بقى [[proto static]] بدل [[proto dhcp]]: متحط يدوي. والراوتر بيرد. وتقدر تقرا القيم المحفوظة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nmcli -g ipv4.method,ipv4.addresses,ipv4.gateway,ipv4.dns con show "Wired connection 2"
manual
10.0.1.50/24
10.0.1.1
1.1.1.1,8.8.8.8
~~~

[[-g]] (get-values) القيم بس من غير أسامي.

## ٨ و ٩. الرجوع لـ DHCP

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo nmcli con mod "Wired connection 2" ipv4.method auto ipv4.addresses "" ipv4.gateway "" ipv4.dns ""; echo "exit=$?"
exit=0
ali@lab:~$ sudo nmcli con up "Wired connection 2"
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/6)
ali@lab:~$ nmcli -g ipv4.method,ipv4.addresses con show "Wired connection 2"; ip -br a show lab0
auto

lab0@if2         UP             10.0.1.122/24 fe80::59e1:afb:6455:4a2f/64
~~~

[[auto]] = DHCP، و [[""]] قيمة فاضية تمسح اللي كان (السطر الفاضي في الناتج ده [[ipv4.addresses]] الفاضي). والراوتر رجّعله نفس [[10.0.1.122]] لأنه فاكر الجهاز ده بالـ MAC بتاعه.

### ولو الراوتر مبيردش على الـ DHCP؟

قفلت الـ DHCP بتاع الراوتر (كـ root، بره الدرس) وعملت [[up]] تاني. [[--wait 8]] يعني متستناش أكتر من ٨ ثواني:

~~~text اتشغّل فعلًا: تشغيلة تانية على نفس المعمل (الـ DHCP بتاع الراوتر مقفول، وبعدين اتشغّل تاني)
ali@lab:~$ sudo nmcli --wait 8 con up "Wired connection 2"; echo "exit=$?"
Error: Timeout expired (8 seconds)
exit=3
ali@lab:~$ nmcli device status
DEVICE  TYPE      STATE                                  CONNECTION
eth0    ethernet  connected                              Wired connection 1
lab0    ethernet  connecting (getting IP configuration)  Wired connection 2
lo      loopback  connected (externally)                 lo
ali@lab:~$ ip -br a show lab0
lab0@if2         UP             fe80::59e1:afb:6455:4a2f/64
(root: router DHCP back)
started
ali@lab:~$ sleep 20; nmcli device status; ip -br a show lab0
DEVICE  TYPE      STATE                   CONNECTION
eth0    ethernet  connected               Wired connection 1
lab0    ethernet  connected               Wired connection 2
lo      loopback  connected (externally)  lo
lab0@if2         UP             10.0.1.122/24 fe80::59e1:afb:6455:4a2f/64
~~~

[[getting IP configuration]] يعني بيطلب IP من DHCP ومحدش رد، والكارت فاضل من غير IPv4 خالص (بس عنوان [[fe80::]] المحلي). و nmcli خرج بـ 3 بعد الـ ٨ ثواني، بس NetworkManager نفسه **مبطّلش يحاول**: أول ما الـ DHCP رجع، الكارت خد IP لوحده من غير ما أكتب حاجة.

---

## الـ profile اتحفظ فين؟

قبل [[con mod]] كان فيه ملف واحد بس، اللي كتبته بإيدي لـ [[Wired connection 1]]. و [[Wired connection 2]] كان profile اتعمل أوتوماتيك في الذاكرة. بعد [[con mod]] على أوبونتو 24.04، اتكتب ملف netplan:

~~~text اتشغّل فعلًا (نفس التشغيلة، بعد الـ con mod والـ up بتوع الـ IP الثابت)
ali@lab:~$ ls /etc/netplan/ /etc/NetworkManager/system-connections/
/etc/NetworkManager/system-connections/:
Wired connection 1.nmconnection

/etc/netplan/:
90-NM-ebd4f353-c3c6-3f1e-97ce-6c346e24ed76.yaml
ali@lab:~$ sudo cat /etc/netplan/90-NM-*.yaml 2>/dev/null | head -30
network:
  version: 2
  ethernets:
    NM-ebd4f353-c3c6-3f1e-97ce-6c346e24ed76:
      renderer: NetworkManager
      match:
        name: "lab0"
      addresses:
      - "10.0.1.50/24"
      nameservers:
        addresses:
        - 1.1.1.1
        - 8.8.8.8
      dhcp6: true
      wakeonlan: true
      networkmanager:
        uuid: "ebd4f353-c3c6-3f1e-97ce-6c346e24ed76"
        name: "Wired connection 2"
        passthrough:
          connection.autoconnect-priority: "-999"
          connection.timestamp: "1798086258"
          ethernet._: ""
          ipv4.address1: "10.0.1.50/24,10.0.1.1"
          ipv4.method: "manual"
          ipv6.addr-gen-mode: "default"
          ipv6.ip6-privacy: "-1"
          proxy._: ""
~~~

اسم الملف فيه الـ UUID بتاع الـ profile، و [[renderer: NetworkManager]] يعني netplan سايب الكارت ده لـ NetworkManager. و [[sudo]] لازم عشان الملف [[600]] (صاحبه بس يقراه).

## netplan على أوبونتو Server (الحل)

الملف اللي في الحل: [[network:]] ثم [[version: 2]] ثم [[ethernets:]] ثم اسم الكارت، وتحته [[dhcp4: false]] و [[addresses]] و [[routes]] ([[to: default]] و [[via]] الراوتر) و [[nameservers]]. والمسافات لازم مسافات مش Tab. جربته في container أوبونتو تاني (رميته بعدها) بـ [[netplan generate]]، اللي بيحوّل الـ YAML لملفات systemd-networkd من غير ما يطبّق حاجة:

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04 فيه netplan بس من غير systemd شغال، كـ root، وملف الحل في /etc/netplan/50-static.yaml)
# ls -l /etc/netplan/50-static.yaml
-rw-r--r-- 1 root root 219 Dec 24 04:25 /etc/netplan/50-static.yaml
# netplan generate; echo "exit=$?"

** (generate:16): WARNING **: 04:25:06.706: Permissions for /etc/netplan/50-static.yaml are too open. Netplan configuration should NOT be accessible by others.
Failed to send reload request: No such file or directory
Failed to connect to bus: No such file or directory
Command '['systemctl', 'daemon-reload', '--no-ask-password']' returned non-zero exit status 1.
exit=0
# chmod 600 /etc/netplan/50-static.yaml
# netplan generate; echo "exit=$?"
Failed to send reload request: No such file or directory
Failed to connect to bus: No such file or directory
Command '['systemctl', 'daemon-reload', '--no-ask-password']' returned non-zero exit status 1.
exit=0
# cat /run/systemd/network/10-netplan-eth0.network
[Match]
Name=eth0

[Network]
LinkLocalAddressing=ipv6
Address=192.168.1.50/24
DNS=1.1.1.1
DNS=8.8.8.8

[Route]
Destination=0.0.0.0/0
Gateway=192.168.1.1
~~~

- أول مرة: [[WARNING]] إن الملف بيتقري من الكل ([[-rw-r--r--]])، وده سبب [[chmod 600]] في الحل. وبعد الـ chmod التحذير اختفى.
- سطور [[Failed to connect to bus]] من الـ container نفسه: [[netplan generate]] بيحاول يعمل [[systemctl daemon-reload]] في الآخر، ومفيش systemd شغال هنا. على سيرفر حقيقي السطور دي مبتظهرش.
- الملف اللي اتولّد: [[Address=]] و [[DNS=]] وقسم Route بالـ [[Gateway=]]، يعني الـ YAML اتفهم صح.

ولما جربت [[gateway4: 192.168.1.1]] بدل [[routes]] (الطريقة القديمة اللي لسه في شروحات كتير):

~~~text اتشغّل فعلًا (نفس التشغيلة)
# cat /etc/netplan/50-static.yaml
network:
  version: 2
  ethernets:
    eth0:
      dhcp4: false
      addresses: [192.168.1.50/24]
      gateway4: 192.168.1.1
      nameservers:
        addresses: [1.1.1.1, 8.8.8.8]
# netplan generate; echo "exit=$?"

** (generate:36): WARNING **: 04:25:06.906: $__btgateway4$__bt has been deprecated, use default routes instead.
See the 'Default routes' section of the documentation for more details.
Failed to send reload request: No such file or directory
Failed to connect to bus: No such file or directory
Command '['systemctl', 'daemon-reload', '--no-ask-password']' returned non-zero exit status 1.
exit=0
~~~

لسه شغال، بس [[deprecated]] يعني هيتشال في نسخة جاية، فاكتب [[routes]]. و [[sudo netplan try]] بيطبّق ويستنى تأكيد ١٢٠ ثانية، ومن غير تأكيد يرجّع القديم (من الـ man page، لأن ده محتاج systemd شغال).

| الأمر | بيعمل إيه |
|---|---|
| [[nmcli device status]] | كل الكروت وحالتها والـ connection اللي شغال عليها |
| [[nmcli dev wifi list]] | شبكات الواي فاي اللي حواليك وقوة إشارتها |
| [[nmcli --ask dev wifi connect اسم]] | ادخل الشبكة دي والباسورد يتسأل ومايتكتبش في الأمر |
| [[nmcli con show]] | الـ profiles المحفوظة، سلك وواي فاي |
| [[nmcli con mod اسم إعداد قيمة]] | عدّل الـ profile |
| [[nmcli con up اسم]] | شغّل الـ profile فتتطبق التعديلات اللي عملتها |

## على الماك

مفيش nmcli: [[networksetup]] بيعمل نفس الحاجات ([[-setmanual]] و [[-setdhcp]] و [[-setdnsservers]])، والأوامر في ملاحظة الماك من الـ man page.

## الخلاصة

[[con mod]] يكتب، و [[con up]] يطبّق. والـ IP الثابت = [[manual]] + عنوان بـ [[/24]] + gateway + dns، والرجوع = [[auto]] وتفضّي الباقي. ولو الـ DHCP مبيردش هتشوف [[getting IP configuration]]، والمشكلة ساعتها في الراوتر مش في جهازك.`,
          lines: [
            R`بيعرض كل كارت شبكة في سطر: اسمه ([[DEVICE]])، ونوعه، وحالته ([[connected]] أو [[disconnected]] أو [[unmanaged]])، والـ connection (الـ profile) اللي شغال عليه. ابدأ بيه دايمًا: لو الكارت [[unmanaged]] يبقى NetworkManager مش ماسكه، وأي أمر [[nmcli]] عليه مش هيأثر.`,
            R`[[dev]] اختصار [[device]] (nmcli بيقبل أول حروف الكلمة). بيعرض شبكات الواي فاي اللي الكارت شايفها: الاسم (SSID)، وقوة الإشارة، ونوع الحماية، و [[*]] جنب الشبكة اللي انت عليها دلوقتي.`,
            R`بيدخل شبكة [[HomeWiFi]] (علامات التنصيص عشان لو الاسم فيه مسافات). [[--ask]] بيخلي nmcli يسألك الباسورد وانت بتكتب، فمش هيتكتب في الأمر ولا يتحفظ في الـ history ولا يبان لحد شايف البرامج الشغالة. ولما يتصل بيحفظ profile بالاسم ده فيدخل لوحده المرة الجاية.`,
            R`[[con]] اختصار [[connection]]: بيعرض الـ profiles المحفوظة، وكل واحد مجموعة إعدادات (IP و DNS وباسورد الواي فاي) باسم زي [[Wired connection 1]]، ومعاه نوعه والكارت اللي شغال عليه دلوقتي لو فيه.`,
            R`[[con mod]] بيعدّل الـ profile المحفوظ (مش الكارت مباشرة)، والاسم بين علامات تنصيص لأن فيه مسافات. [[ipv4.method manual]] يعني متطلبش عنوان من الراوتر بالـ DHCP، و [[ipv4.addresses 192.168.1.50/24]] العنوان والـ [[/24]] يعني الشبكة [[192.168.1.x]]، و [[ipv4.gateway]] الراوتر اللي بيوصلك للنت، و [[ipv4.dns]] سيرفرين في نص واحد بينهم مسافة. اختار عنوان برّه الرينج اللي الراوتر بيوزّعه عشان جهاز تاني مياخدش نفس العنوان.`,
            R`التعديل اللي فات اتحفظ بس ومش شغال لسه. [[con up]] بيشغّل الـ profile من جديد فالإعدادات تتطبق على الكارت. لو انت داخل بـ SSH على نفس الكارت وكتبت عنوان غلط، الاتصال هيقع.`,
            R`اتأكد إن الكارت بقى عليه [[192.168.1.50/24]] فعلًا. لو لسه شايف العنوان القديم، يبقى نسيت [[con up]] أو عدّلت profile غير اللي شغال على الكارت.`,
            R`بيرجّع الـ profile للـ DHCP: [[ipv4.method auto]] خد العنوان من الراوتر. و [[""]] الفاضية بتمسح العنوان والراوتر والـ DNS اليدويين؛ لو سبتهم، NetworkManager هيحط العنوان الثابت كعنوان زيادة جنب اللي جاي من الـ DHCP.`,
            R`تاني [[con up]] عشان الرجوع للـ DHCP يتطبق فعلًا، بنفس الفكرة: [[con mod]] بيحفظ و [[con up]] بيطبّق.`
          ],
          sol: R`ده ناتج حقيقي من NetworkManager 1.46 شغال جوه container أوبونتو 24.04 (مع D-Bus و udev) على شبكة Docker [[172.30.0.0/24]] بدل [[192.168.1.0/24]]. [[nmcli device status]] قبل وبعد:
[[DEVICE  TYPE      STATE                   CONNECTION]]
[[eth0    ethernet  connected (externally)  eth0]]
و [[con mod]] لـ [[172.30.0.50/24]] وبعدين [[con up]] طبع [[Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)]]، و [[ip -br a show eth0]] بقى [[172.30.0.50/24]]، و [[ip route]] بقى [[default via 172.30.0.1 dev eth0 proto static metric 100]]. و [[nmcli -g ipv4.method,ipv4.addresses con show "Wired connection 1"]] طبع [[manual]] و [[172.30.0.50/24]]، واتعمل ملف [[/etc/netplan/90-NM-2fa0a0de-....yaml]] فيه العنوان والـ DNS.

والرجوع لـ [[auto]] على شبكة مفيهاش DHCP (زي شبكة Docker) فضل [[connecting (getting IP configuration)]] و [[--wait 12]] خلص بـ [[Error: Timeout expired (12 seconds)]]؛ على شبكة بيت عادية بياخد IP في ثانية. والواي فاي مش موجود في container: [[nmcli dev wifi connect]] رد [[Error: No Wi-Fi device found.]]، فشكل [[wifi list]] و [[--ask]] من الـ man page بتاعة nmcli. ولو جهاز ظهر [[unmanaged]]: على أوبونتو Server ده متعمّد (netplan ماسكه).

وعلى أوبونتو Server نفس الـ IP الثابت بـ netplan (الملف ده عدّى [[netplan generate]] عندي):`,
          solCode: R`sudo tee /etc/netplan/50-static.yaml >/dev/null <<'EOF'
network:
  version: 2
  ethernets:
    eth0:
      dhcp4: false
      addresses: [192.168.1.50/24]
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses: [1.1.1.1, 8.8.8.8]
EOF
sudo chmod 600 /etc/netplan/50-static.yaml
sudo netplan try`,
          ref: [
            { t: R`nmcli(1)`, url: "https://networkmanager.dev/docs/api/latest/nmcli.html" },
            { t: R`nm-settings-nmcli(5): ipv4.method و ipv4.addresses`, url: "https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html" },
            { t: R`nmcli-examples(7)`, url: "https://networkmanager.dev/docs/api/latest/nmcli-examples.html" },
          ],
          pre: [
            "bash/ip a / ip route",
            "bash/ping",
            "bash/sudo",
          ],
        },
        {
          cmd: "resolvectl",
          title: "الـ DNS اللي جهازك بيستخدمه فعلًا",
          desc: R`[[resolvectl]] بيكلّم systemd-resolved، الخدمة اللي بتحوّل الأسماء لـ IPs على أوبونتو وفيدورا وأغلب التوزيعات الحديثة. بيقولك انت بتسأل أنهي DNS على كل كارت، ويسأل عن اسم زي ما البرامج بتسأل، ويمسح الكاش، ويغيّر الـ DNS مؤقتًا.

ليه [[cat /etc/resolv.conf]] مش كفاية: على أوبونتو هتلاقي فيه [[nameserver 127.0.0.53]]، وده مش الـ DNS بتاعك، ده systemd-resolved نفسه سامع على الجهاز (اسمه stub). كل البرامج بتسأله، وهو بيسأل السيرفرات الحقيقية ويحفظ الردود. و [[/etc/resolv.conf]] هناك symlink لـ [[/run/systemd/resolve/stub-resolv.conf]]، والسيرفرات الحقيقية في [[resolvectl status]]. ومتعدّلش [[/etc/resolv.conf]] بإيدك: بيتكتب فوقه.

• [[resolvectl status]]: جزء [[Global]] وجزء لكل [[Link]] (كارت): [[Current DNS Server]] اللي بيسأله دلوقتي، و [[DNS Servers]] كلهم، و [[DNS Domain]] (في الـ VPN بيحدد أنهي أسماء تروح لـ DNS الشركة)، و [[resolv.conf mode: stub]]. و [[resolvectl dns]] الملخص بس.
• [[resolvectl query example.com]]: الـ IPs، ومن أنهي كارت، و [[Data from: network]] أو [[cache]]، والوقت. و [[-t MX]] نوع سجل تاني (سيرفرات الإيميل). وفرقه عن [[dig]] (درس dig): dig بيسأل سيرفر DNS مباشرة وبيتخطّى اللي النظام بيعمله، و resolvectl بيوريك اللي البرامج بتشوفه فعلًا.
• [[resolvectl flush-caches]]: يمسح الكاش، بعد ما تغيّر سجل DNS ومستعجل تشوف الجديد.
• [[sudo resolvectl statistics]]: أرقام الكاش (من غير sudo على أوبونتو 24.04 بيرفض بـ [[Permission denied]]): [[Current Cache Size]] و [[Cache Hits]] و [[Cache Misses]].
• [[resolvectl dns eth0 9.9.9.9]]: يحط DNS للكارت ده لحد الريستارت أو لحد ما NetworkManager يعيد ضبطه. و [[resolvectl revert eth0]] يشيل كل إعدادات الكارت ده، حتى اللي NetworkManager حاطها، لحد ما الاتصال يقوم تاني.

ولتغيير دايم: [[ipv4.dns]] في nmcli (الدرس اللي فات)، أو [[nameservers]] في netplan، أو [[DNS=]] في [[/etc/systemd/resolved.conf]] للجهاز كله.

فروق التوزيعات: ديبيان مش بيستخدم systemd-resolved افتراضيًا، و [[/etc/resolv.conf]] هناك ملف حقيقي فيه السيرفرات. وعلى أوبونتو 24.04 الخدمة باكدج لوحدها اسمها [[systemd-resolved]]. والأمر القديم [[systemd-resolve --status]] اللي في شروحات كتير مش موجود في أوبونتو 22.04 ولا 24.04 (اتأكدت من الباكدجات)، استخدم resolvectl.`,
          example: R`cat /etc/resolv.conf
resolvectl status
resolvectl dns
resolvectl query example.com
resolvectl query -t MX gmail.com
sudo resolvectl statistics
sudo resolvectl flush-caches
sudo resolvectl dns eth0 9.9.9.9
sudo resolvectl revert eth0`,
          try: R`اعرف جهازك بيسأل أنهي DNS على الواي فاي. اسأل عن [[example.com]] مرتين ورا بعض وقارن [[Data from]] والوقت. امسح الكاش واتأكد من [[resolvectl statistics]] إن [[Current Cache Size]] بقى صفر. (استبدل [[eth0]] باسم كارتك من [[ip -br a]].)`,
          practice: [
            { lvl: 'سريع', t: R`[[resolvectl dns]] و [[cat /etc/resolv.conf | grep nameserver]].`, done: R`[[resolvectl dns]] بيطبع سطر لكل كارت ومعاه الـ DNS بتاعه (غالبًا IP الراوتر على الواي فاي)، و [[resolv.conf]] فيه [[nameserver 127.0.0.53]]: البرامج بتسأل systemd-resolved المحلي، وهو اللي بيسأل الراوتر.`, sol: R`~~~text اتشغّل فعلًا (نفس المعمل: الـ DNS بتاع eth0 جاي من بروفايل NetworkManager، زي ما الراوتر بيديه بالـ DHCP في البيت)
ali@lab:~$ resolvectl dns
Global:
Link 2 (eth0): 10.0.0.53
Link 3 (lab0):
ali@lab:~$ cat /etc/resolv.conf | grep nameserver
nameserver 127.0.0.53
~~~

**ليه كده:** [[resolvectl dns]] بيطبع الـ DNS لكل كارت: [[eth0]] عليه [[10.0.0.53]] (الراوتر بتاع المعمل)، و [[lab0]] فاضي (راوتر التجربة مبيديش DNS)، و [[Global]] فاضي. و [[resolv.conf]] فيه [[127.0.0.53]] بس: كل البرامج بتسأل systemd-resolved اللي على الجهاز نفسه، وهو اللي بيختار يسأل مين على حسب الكارت.

**الغلطة الشائعة:** تعدّل [[/etc/resolv.conf]] بإيدك وتحط [[nameserver 1.1.1.1]]: على أوبونتو الملف ده link بيتكتب من systemd-resolved، فتعديلك هيتمسح، والطريقة الصح [[resolvectl dns]] (مؤقت) أو [[nmcli con mod ... ipv4.dns]] (دايم).` },
            { lvl: 'تطبيق', t: R`اقرا [[Cache Hits]] من [[sudo resolvectl statistics]] (من غير sudo أوبونتو 24.04 بيقول [[Permission denied]])، واسأل عن دومين جديد بـ [[resolvectl query]] مرتين، واقرا الإحصائيات تاني.`, done: R`[[Current Cache Size]] زاد بعد أول سؤال، و [[Cache Hits]] زاد واحد على الأقل بعد التاني، والسؤال التاني آخره [[Data from: cache]].`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل، والكاش متفضّي في الأول بـ flush-caches)
ali@lab:~$ sudo resolvectl flush-caches
ali@lab:~$ resolvectl statistics | grep -E "Cache|Transactions:"
Failed to connect to query monitoring service /run/systemd/resolve/io.systemd.Resolve.Monitor: Permission denied
ali@lab:~$ sudo resolvectl statistics | grep -E "Cache|Transactions:"
                       Current Transactions: 0
                         Total Transactions: 7
Cache                                        
                         Current Cache Size: 0
                                 Cache Hits: 0
                               Cache Misses: 0
ali@lab:~$ resolvectl query example.org
example.org: 172.66.157.237                                 -- link: eth0
             104.20.26.136                                  -- link: eth0
             2606:4700:10::6814:1a88                        -- link: eth0
             2606:4700:10::ac42:9ded                        -- link: eth0

-- Information acquired via protocol DNS in 3.2654s.
-- Data is authenticated: no; Data was acquired via local or encrypted transport: no
-- Data from: network
ali@lab:~$ resolvectl query example.org
example.org: 2606:4700:10::6814:1a88                        -- link: eth0
             2606:4700:10::ac42:9ded                        -- link: eth0
             172.66.157.237                                 -- link: eth0
             104.20.26.136                                  -- link: eth0

-- Information acquired via protocol DNS in 707us.
-- Data is authenticated: no; Data was acquired via local or encrypted transport: no
-- Data from: cache
ali@lab:~$ sudo resolvectl statistics | grep -E "Cache|Transactions:"
                       Current Transactions:  0
                         Total Transactions: 11
Cache                                        
                         Current Cache Size:  2
                                 Cache Hits:  2
                               Cache Misses:  2
~~~

**ليه كده:** [[resolvectl statistics]] من يوزر عادي رفض بـ [[Permission denied]] (systemd 255 على أوبونتو 24.04 بيقرا الإحصائيات من خدمة مقفولة على root)، فبنشغّله بـ [[sudo]]. بعد الـ flush الكاش [[0]]. أول [[query]] راح للشبكة ([[Data from: network]] وخد ٣ ثواني)، والتاني رجع من الكاش ([[Data from: cache]] في أقل من ملّي ثانية). وفي الإحصائيات بعدها [[Current Cache Size: 2]] (سجل A وسجل AAAA) و [[Cache Hits: 2]] (السؤال التاني جاب الاتنين من الكاش).

**الغلطة الشائعة:** تقيس سرعة DNS بـ [[resolvectl query]] أو أي برنامج مرتين ورا بعض وتفتكر الرقم التاني هو سرعة الـ server: التاني جاي من الكاش اللي على جهازك. للقياس الحقيقي اسأل الـ server مباشرة بـ [[dig @IP]] (مشروع «مين أسرع DNS») أو اعمل [[flush-caches]] قبل كل مرة.` },
            { lvl: 'تحدي', t: R`غيّر الـ DNS مؤقتًا على كارتك لـ [[9.9.9.9]] بـ [[sudo resolvectl dns IFACE 9.9.9.9]]، واتأكد بـ [[resolvectl dns IFACE]]، واسأل عن [[example.com]]، وبعدين [[sudo resolvectl revert IFACE]] واقرا [[resolvectl dns IFACE]] تاني، ورجّع الإعداد بـ [[sudo nmcli con up "اسم-الـ-connection"]].`, done: R`بعد التغيير الكارت جنبه [[9.9.9.9]] بس، والسؤال شغال. بعد الـ revert الكارت بيبقى من غير DNS خالص (الـ revert بيمسح كمان اللي NetworkManager كان حاطه)، و [[resolvectl query]] بيفشل. وبعد [[nmcli con up]] الـ DNS القديم اللي شفته في التمرين الأول بيرجع بالظبط (قارنه بعينك).`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل، الكارت eth0 عليه 10.0.0.53 من بروفايل NetworkManager)
ali@lab:~$ sudo resolvectl dns eth0 9.9.9.9; resolvectl dns eth0
Link 2 (eth0): 9.9.9.9
ali@lab:~$ resolvectl query example.com | head -3
example.com: 172.66.147.243                                 -- link: eth0
             104.20.23.154                                  -- link: eth0
             2606:4700:10::ac42:93f3                        -- link: eth0
ali@lab:~$ sudo resolvectl revert eth0; resolvectl dns eth0
Link 2 (eth0):
ali@lab:~$ resolvectl query example.net; echo "exit=$?"
example.net: resolve call failed: No appropriate name servers or networks for name found
exit=1
ali@lab:~$ sudo nmcli device reapply eth0; resolvectl dns eth0
Connection successfully reapplied to device 'eth0'.
Link 2 (eth0):
ali@lab:~$ sudo nmcli con up "Wired connection 1"; resolvectl dns eth0; resolvectl query example.net | head -2
Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/12)
Link 2 (eth0): 10.0.0.53
example.net: 2606:4700:10::6814:1508                        -- link: eth0
             2606:4700:10::ac42:af3b                        -- link: eth0
~~~

**ليه كده:** [[resolvectl dns eth0 9.9.9.9]] بدّل الـ DNS بتاع الكارت ده بس، ومؤقتًا (لحد ريستارت أو لحد ما NetworkManager يعيد ضبط الكارت)، والسؤال اشتغل. بس [[revert]] مرجّعش الـ DNS القديم: مسح كل إعدادات الـ DNS بتاعة الكارت، ومن ضمنها اللي NetworkManager كان حاطه، فالكارت بقى من غير DNS خالص، و [[resolvectl query]] فشل بـ [[No appropriate name servers]] والكود 1. و [[nmcli device reapply]] مرجّعهوش (مفيش تغيير في البروفايل فمبيبعتش حاجة جديدة). اللي رجّعه [[nmcli con up]]: البروفايل اتفعّل تاني فبعت الـ DNS بتاعه لـ systemd-resolved.

**الغلطة اللي حصلت:** التمرين كان مكتوب إن الـ revert «بيرجّع الـ DNS القديم». في المعمل مرجعش، والـ done اتصلّح. الترتيب الآمن لتجربة DNS مؤقتة على جهاز عليه NetworkManager: [[resolvectl dns IFACE ...]]، جرّب، وبعدين [[sudo nmcli con up "اسم البروفايل"]] (مش [[revert]] لوحده).` },
          ],
          mac: ["diff", R`مفيش resolvectl على الماك: [[scutil --dns]] بيعرض الـ DNS لكل كارت، و [[dscacheutil -q host -a name example.com]] بيسأل زي البرامج، والكاش: [[sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder]].`],
          deep: {
            why: R`«الموقع بيفتح من الموبايل ومش من اللابتوب»، «غيّرت الـ DNS ولسه الدومين بيروح للسيرفر القديم»، «شغّلت VPN وبطّلت أوصل للمواقع الداخلية». كل دول أسئلة: جهازي بيسأل مين؟ والرد جاي من كاش ولا لأ؟ resolvectl بيجاوبهم من غير تخمين.`,
            how: R`أي برنامج عايز يحوّل اسم لـ IP بيسأل مكتبة النظام، وهي بتشوف [[/etc/nsswitch.conf]]: [[/etc/hosts]] الأول، وبعدين (على أوبونتو) [[resolve]] أو [[dns]]، واللي بيروح لـ [[127.0.0.53]]. و systemd-resolved عنده لستة سيرفرات لكل كارت (NetworkManager أو netplan بيبعتهاله)، فبيسأل أنسب واحد، ويحفظ الرد مدة الـ TTL اللي في السجل.

عشان كده ممكن يبقى عندك DNS مختلف على الواي فاي وعلى الـ VPN في نفس الوقت، وكل اسم يروح للصح حسب [[DNS Domain]]. و [[flush-caches]] بيمسح الكاش ده بس؛ المتصفح عنده كاش لوحده.`,
            when: R`بعد ما تغيّر سجل DNS لدومينك: [[flush-caches]] وبعدين [[query]]. VPN وأسماء داخلية مش بتتحل: [[resolvectl status]] وبص على DNS Domain بتاع كارت الـ VPN. شبكة عامة الـ DNS بتاعها بطيء أو بيحجب: [[resolvectl dns wlan0 1.1.1.1]] مؤقتًا. وتأكيد إن [[/etc/hosts]] شغال: [[resolvectl query]] بيرد منه كمان.`,
            mistakes: R`تعدّل [[/etc/resolv.conf]] بإيدك وتلاقيه رجع. وتفتكر [[127.0.0.53]] هو الـ DNS بتاعك. و [[dig]] يرد صح والمتصفح لأ، فتفتكر الـ DNS سليم وهو الكاش أو hosts. و [[resolvectl revert]] على سيرفر بعيد بيعتمد على DNS، فيفقد الـ DNS لحد ما الشبكة تتعمل up.`
          },
          teach: R`## [[resolvectl]] بيوريك الـ DNS اللي جهازك بيسأله فعلًا، ويسأل بنفس طريقة البرامج

المعمل نفسه بتاع درس nmcli: container أوبونتو 24.04 اسمه [[lab]] شغال فيه systemd 255 و systemd-resolved، و NetworkManager حاطط على [[eth0]] سيرفر DNS واحد: الراوتر [[10.0.0.53]] (dnsmasq بيسأل [[1.1.1.1]] ويحفظ الإجابات). وانا [[ali]] بـ [[sudo]].

---

## ١. [[cat /etc/resolv.conf]]

على أوبونتو Desktop أو Server الملف ده لينك لـ [[/run/systemd/resolve/stub-resolv.conf]]. في المعمل هو ملف عادي بنفس المحتوى (لأن Docker بيكتب الملف ده بنفسه، فبدّلته):

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (معمل lab: أوبونتو 24.04، systemd 255، DNS الكارت eth0 هو 10.0.0.53)
ali@lab:~$ resolvectl --version | head -1
systemd 255 (255.4-1ubuntu8.19)
ali@lab:~$ ls -l /etc/resolv.conf
-rw-r--r-- 1 root root 54 Dec 24 04:24 /etc/resolv.conf
ali@lab:~$ grep -v "^#" /etc/resolv.conf
nameserver 127.0.0.53
options edns0 trust-ad
search .
ali@lab:~$ grep -v "^#" /run/systemd/resolve/stub-resolv.conf

nameserver 127.0.0.53
options edns0 trust-ad
search .
~~~

[[grep -v "^#"]] شال سطور التعليقات. و [[nameserver 127.0.0.53]] مش سيرفر DNS حقيقي: ده systemd-resolved نفسه سامع على الجهاز. كل البرامج بتسأله، وهو بيسأل السيرفرات الحقيقية. و [[edns0]] امتداد بيسمح بردود أكبر، و [[trust-ad]] يعني صدّق علامة «اتأكد بـ DNSSEC» لو جت.

## ٢. [[resolvectl status]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ resolvectl status
Global
         Protocols: -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
  resolv.conf mode: foreign
        DNS Domain: ~.

Link 2 (eth0)
    Current Scopes: DNS
         Protocols: +DefaultRoute -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
       DNS Servers: 10.0.0.53

Link 3 (lab0)
    Current Scopes: none
         Protocols: -DefaultRoute -LLMNR -mDNS -DNSOverTLS DNSSEC=no/unsupported
~~~

| السطر | معناه |
|---|---|
| [[Global]] | إعدادات للجهاز كله |
| [[Link 2 (eth0)]] | إعدادات الكارت رقم 2 |
| [[Protocols]] | [[+]] شغال و [[-]] مقفول. [[LLMNR]] و [[mDNS]] طرق تانية لأسماء الشبكة المحلية، و [[DNSOverTLS]] DNS متشفّر |
| [[+DefaultRoute]] | أي اسم ملوش كارت مخصوص يتسأل هنا |
| [[Current Scopes: none]] | الكارت ده ([[lab0]]) مش بيسأل DNS خالص، لأن الـ DHCP بتاعه مادّاهوش سيرفر |
| [[resolv.conf mode]] | [[stub]] لما الملف لينك للـ stub، و [[foreign]] هنا لأن الملف عادي مش لينك |
| [[DNS Servers]] | كل اللي ممكن يسألهم على الكارت ده |

## ٣. [[resolvectl dns]]

الملخص، سطر لكل كارت:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ resolvectl dns
Global:
Link 2 (eth0): 10.0.0.53
Link 3 (lab0):
~~~

## ٤. [[resolvectl query example.com]]

مسحت الكاش الأول ([[flush-caches]]، تحت) وسألت مرتين ورا بعض:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo resolvectl flush-caches
ali@lab:~$ resolvectl query example.com
example.com: 2606:4700:10::ac42:93f3                        -- link: eth0
             2606:4700:10::6814:179a                        -- link: eth0
             172.66.147.243                                 -- link: eth0
             104.20.23.154                                  -- link: eth0

-- Information acquired via protocol DNS in 1.0ms.
-- Data is authenticated: no; Data was acquired via local or encrypted transport: no
-- Data from: network
ali@lab:~$ resolvectl query example.com
example.com: 2606:4700:10::6814:179a                        -- link: eth0
             2606:4700:10::ac42:93f3                        -- link: eth0
             104.20.23.154                                  -- link: eth0
             172.66.147.243                                 -- link: eth0

-- Information acquired via protocol DNS in 719us.
-- Data is authenticated: no; Data was acquired via local or encrypted transport: no
-- Data from: cache
~~~

| السطر | معناه |
|---|---|
| العناوين | ٢ IPv6 و ٢ IPv4، و [[link: eth0]] السؤال راح من أنهي كارت. وترتيبهم بيتغيّر من مرة للتانية، عادي |
| [[in 1.0ms]] | السؤال خد قد إيه |
| [[authenticated: no]] | مش متأكد بـ DNSSEC |
| [[Data from: network]] | سأل سيرفر فعلًا (الراوتر) |
| [[Data from: cache]] | من الكاش بتاع systemd-resolved نفسه، فـ [[719us]] (ميكروثانية) |

ليه أول مرة [[network]] خدت 1ms بس؟ لأن الراوتر نفسه (dnsmasq) كان سأل عن [[example.com]] قبل كده وحافظ الإجابة: الكاش ممكن يبقى في أكتر من مكان على الطريق. ولما الراوتر نفسه بيسأل بره بتبقى بالثواني، زي ده:

## ٥. [[resolvectl query -t MX gmail.com]]

[[-t]] (type) نوع السجل، و [[MX]] سيرفرات الإيميل بتاعة الدومين والرقم أولويتها (الأصغر الأول):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ resolvectl query -t MX gmail.com
gmail.com IN MX 40 alt4.gmail-smtp-in.l.google.com          -- link: eth0
gmail.com IN MX 30 alt3.gmail-smtp-in.l.google.com          -- link: eth0
gmail.com IN MX 20 alt2.gmail-smtp-in.l.google.com          -- link: eth0
gmail.com IN MX 5 gmail-smtp-in.l.google.com                -- link: eth0
gmail.com IN MX 10 alt1.gmail-smtp-in.l.google.com          -- link: eth0

-- Information acquired via protocol DNS in 2.3283s.
-- Data is authenticated: no; Data was acquired via local or encrypted transport: no
-- Data from: network
~~~

## ٦. [[resolvectl statistics]]

كيوزر عادي رفض، فلازم [[sudo]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ resolvectl statistics; echo "exit=$?"
Failed to connect to query monitoring service /run/systemd/resolve/io.systemd.Resolve.Monitor: Permission denied
exit=1
ali@lab:~$ sudo resolvectl statistics
Transactions
                       Current Transactions:  0
                         Total Transactions: 10

Cache
                         Current Cache Size:  3
                                 Cache Hits:  2
                               Cache Misses:  3

Failure Transactions
                             Total Timeouts:  1
         Total Timeouts (Stale Data Served):  0
                    Total Failure Responses:  0
Total Failure Responses (Stale Data Served):  0

DNSSEC Verdicts
                                     Secure:  0
                                   Insecure:  0
                                      Bogus:  0
                              Indeterminate:  0
~~~

[[Cache Size]] كام إجابة محفوظة دلوقتي، و [[Hits]] كام مرة جاوب من الكاش، و [[Misses]] كام مرة اضطر يسأل بره. و [[Total Transactions]] و [[Timeouts]] متعدّين من ساعة ما systemd-resolved اشتغل، مش من الـ flush: الـ flush بيمسح الإجابات بس.

## ٧. [[sudo resolvectl flush-caches]]

مبيطبعش حاجة. وبعده:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo resolvectl flush-caches; sudo resolvectl statistics | grep "Cache Size"
                         Current Cache Size:  0
~~~

## ٨ و ٩. [[resolvectl dns eth0 9.9.9.9]] و [[resolvectl revert eth0]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo resolvectl dns eth0 9.9.9.9; resolvectl dns
Global:
Link 2 (eth0): 9.9.9.9
Link 3 (lab0):
ali@lab:~$ sudo resolvectl revert eth0; resolvectl dns
Global:
Link 2 (eth0):
Link 3 (lab0):
ali@lab:~$ resolvectl query example.net; echo "exit=$?"
example.net: resolve call failed: No appropriate name servers or networks for name found
exit=1
ali@lab:~$ sudo nmcli con up "Wired connection 1" >/dev/null; resolvectl dns
Global:
Link 2 (eth0): 10.0.0.53
Link 3 (lab0):
~~~

- [[dns eth0 9.9.9.9]] بدّل السيرفر على الكارت ده بس، ومن غير ما يلمس إعدادات NetworkManager.
- [[revert]] شال كل حاجة على eth0، حتى [[10.0.0.53]] اللي NetworkManager كان حاطه. فالجهاز بقى من غير أي DNS، وأي سؤال فشل بـ [[No appropriate name servers]].
- [[nmcli con up]] رجّع السيرفر، لأن NetworkManager بيبعت إعداداته تاني لما الاتصال يقوم.

---

| الأمر | بيجاوب على |
|---|---|
| [[resolvectl status]] | بسأل مين على كل كارت؟ |
| [[resolvectl dns]] | نفس السؤال، بس السيرفرات بس سطر لكل كارت |
| [[resolvectl query اسم]] | العنوان إيه، ومن الكاش ولا لأ؟ |
| [[sudo resolvectl statistics]] | الكاش فيه كام؟ |
| [[resolvectl flush-caches]] | امسح الإجابات المحفوظة عشان يسأل من جديد |
| [[resolvectl dns كارت سيرفر]] | غيّر الـ DNS بتاع الكارت ده مؤقتًا لحد ما الشبكة تتظبط تاني |
| [[resolvectl revert كارت]] | شيل إعدادات الكارت |

والأمر القديم [[systemd-resolve]] مش موجود على 24.04:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ which systemd-resolve; echo "exit=$?"
exit=1
~~~

## على الماك

مفيش resolvectl. [[scutil --dns]] بيعرض السيرفرات لكل كارت، و [[dscacheutil -q host -a name example.com]] بيسأل زي البرامج (من دليل Apple).

## الخلاصة

[[127.0.0.53]] في resolv.conf هو الوسيط، والسيرفرات الحقيقية في [[resolvectl status]]. و [[Data from: cache]] بتقولك الرد قديم ولا جديد.`,
          lines: [
            R`البرامج بتعرف تسأل أنهي DNS من الملف ده. على أوبونتو هتلاقي [[nameserver 127.0.0.53]]، وده مش سيرفر DNS حقيقي: ده systemd-resolved سامع على جهازك وبيسأل هو السيرفرات الحقيقية، فالملف ده مش هيقولك انت بتسأل مين فعلًا.`,
            R`بيعرض السيرفرات الحقيقية: جزء [[Global]] للجهاز كله وجزء لكل كارت ([[Link]])، وفيه [[Current DNS Server]] اللي بيسأله دلوقتي، و [[DNS Servers]] كلهم، و [[DNS Domain]] اللي بيحدد أنهي أسماء تروح للكارت ده (مهم مع الـ VPN).`,
            R`نفس المعلومة الأهم من [[status]] باختصار: سطر لكل كارت فيه سيرفرات الـ DNS بتاعته بس. مفيد لما عايز إجابة سريعة أو تستخدمها في سكربت.`,
            R`بيحل الاسم بنفس الطريق اللي البرامج بتستخدمه (بما فيه [[/etc/hosts]] والكاش)، ويطبع العناوين، والكارت اللي السؤال راح منه، و [[Data from: network]] أو [[cache]]، والوقت. ده الفرق عن [[dig]]: dig بيسأل سيرفر DNS مباشرة، و resolvectl بيوريك اللي المتصفح والبرامج بيشوفوه فعلًا.`,
            R`[[-t MX]] (type) بيسأل عن نوع سجل تاني بدل [[A]] الافتراضي: هنا [[MX]]، سيرفرات الإيميل بتاعة [[gmail.com]] وأولوية كل واحد.`,
            R`أرقام الكاش: [[Current Cache Size]] كام إجابة محفوظة، و [[Cache Hits]] كام مرة رد من الكاش من غير ما يسأل، و [[Cache Misses]] كام مرة اضطر يسأل الشبكة. مفيد تتأكد إن الكاش اتمسح فعلًا بعد الأمر اللي جاي.`,
            R`بيمسح كل الإجابات المحفوظة، فأول سؤال بعدها يروح للشبكة ويجيب السجل الجديد. محتاج [[sudo]]. استخدمه بعد ما تغيّر سجل DNS لدومينك ومستعجل تشوف التغيير، وخلي بالك إن المتصفح عنده كاش لوحده مش بيتمسح بالأمر ده.`,
            R`بيخلي كارت [[eth0]] يسأل [[9.9.9.9]] (Quad9) بدل السيرفرات اللي جت من الشبكة. التغيير مؤقت: بيروح مع الريستارت أو لما NetworkManager يظبط الكارت تاني، فللتغيير الدايم استخدم [[ipv4.dns]] في nmcli. بدّل [[eth0]] باسم كارتك من [[ip -br a]].`,
            R`بيشيل كل إعدادات الـ DNS اللي على [[eth0]]، حتى اللي NetworkManager حاطها، لحد ما الاتصال يقوم تاني. على سيرفر بعيد خلي بالك: ممكن يفضل من غير DNS خالص لحد ما الشبكة تتعمل up.`
          ],
          sol: R`ناتج حقيقي من systemd-resolved شغال جوه container أوبونتو 24.04، والـ DNS الأساسي جاي من Docker ([[127.0.0.11]]) و NetworkManager حاطط [[1.1.1.1 8.8.8.8]] على eth0. [[resolvectl dns]] طبع:
[[Global: 127.0.0.11]]
[[Link 2 (eth0): 1.1.1.1 8.8.8.8]]
و [[resolvectl query example.com]] أول مرة: ٤ عناوين ([[104.20.23.154]] و [[172.66.147.243]] واتنين IPv6) كل واحد جنبه [[-- link: eth0]]، وتحتهم [[-- Information acquired via protocol DNS in 45.2ms.]] و [[-- Data from: network]]. وتاني مرة: [[in 1.0ms]] و [[Data from: cache]]. و [[-t MX gmail.com]] طبع [[gmail.com IN MX 5 gmail-smtp-in.l.google.com]] وأربعة تانيين.

[[sudo resolvectl statistics]] طبع [[Current Cache Size: 3]] و [[Cache Hits: 2]] و [[Cache Misses: 9]]، وبعد [[flush-caches]] الحجم بقى [[0]]. و [[resolvectl dns eth0 9.9.9.9 149.112.112.112]] غيّر سطر eth0، و [[revert]] فضّاه خالص. وملف الـ stub ([[/run/systemd/resolve/stub-resolv.conf]]) فيه [[nameserver 127.0.0.53]] و [[options edns0 trust-ad]]. وفي الـ container [[resolv.conf mode]] طلع [[foreign]] لأن Docker ماسك [[/etc/resolv.conf]]؛ على أوبونتو Desktop بيبقى [[stub]].`,
          ref: [
            { t: R`resolvectl(1)`, url: "https://man7.org/linux/man-pages/man1/resolvectl.1.html" },
            { t: R`systemd-resolved.service(8)`, url: "https://man7.org/linux/man-pages/man8/systemd-resolved.service.8.html" },
          ],
          pre: [
            "bash/dig",
            "bash/nmcli",
          ],
        },
        {
          cmd: "ip link و ip addr add",
          title: "شغّل وطفّي كارت وزوّد IP مؤقت",
          desc: R`[[ip link]] بيتحكم في الكارت نفسه (شغال ولا مطفي، والـ MTU، والعدّادات)، و [[ip addr]] في العناوين اللي عليه. درس «ip a / ip route» كان للقراية، وده للتغيير، وكل التغييرات دي مؤقتة: بتروح مع الريستارت أو لما NetworkManager أو netplan يعيد ضبط الكارت.

[[ip -br a]] (brief) سطر لكل كارت: الاسم، و [[UP]] أو [[DOWN]]، والعناوين. و [[ip -br link]] نفس الكلام بالـ MAC والـ flags: [[UP]] الكارت متشغّل، و [[LOWER_UP]] السلك متوصل فعلًا (أو الواي فاي مربوط). ولو [[UP]] من غير [[LOWER_UP]]، الكارت شغال بس مفيش كابل. و [[eth0@if76]] جوه Docker معناها إن الطرف التاني للكارت ده هو الكارت رقم 76 عند الـ host.

[[sudo ip link set dev eth0 down]] يطفي الكارت و [[up]] يشغّله. خطر: لو داخل بـ ssh على نفس الكارت، الاتصال هيتقطع ومش هتعرف تكتب [[up]]. وحاجة اكتشفتها وانا بجرّب: بعد down و up، الـ default route اتمسح ومرجعش لوحده ([[ip route]] بقى فيه سطر الشبكة المحلية بس)، فالجهاز بيكلّم اللي جنبه بس ومفيش نت، لحد ما NetworkManager يرجّعه أو تكتبه انت: [[sudo ip route add default via 192.168.1.1]]. فعلى سيرفر بعيد متطفيش الكارت اللي داخل منه؛ ولو محتاج تعيد ضبطه، [[sudo netplan apply]] أو [[sudo nmcli con up "الاسم"]].

[[sudo ip addr add 10.0.0.5/24 dev eth0]] يضيف عنوان تاني على نفس الكارت من غير ما يشيل الأول. و [[/24]] لازم: من غيره بيتحسب [[/32]] (عنوان لوحده من غير شبكة)، فالجهاز ميعرفش إن 10.0.0.x جنبه. و [[label eth0:lab]] اسم للعنوان (شكل قديم من أيام ifconfig). و [[ip addr del]] بنفس الكتابة بالظبط يشيله، ولو العنوان موجود قبل كده: [[Error: ipv4: Address already assigned.]] الاستخدام: توصل لجهاز إعداداته الافتراضية على شبكة تانية (راوتر أو كاميرا جديدة على [[192.168.0.1]] وانت على [[192.168.1.x]])، أو تجرّب سيرفر بيسمع على IP معين.

[[ip -s link show eth0]] (statistics): [[RX]] اللي استقبله و [[TX]] اللي بعته: bytes و packets، و [[errors]] و [[dropped]]. لو بيزيدوا باستمرار فيه مشكلة في السلك أو الكارت أو الـ driver. و [[-h]] (human) الأرقام بـ k و M. و [[ip link set eth0 mtu 1400]] يغيّر أكبر packet الكارت بيبعته (بيحتاجه أحيانًا مع VPN)، و [[ip -c]] بالألوان، و [[ip -j]] بـ JSON للسكربتات.

وعشان أي حاجة من دول تبقى دايمة: nmcli أو netplan (درس nmcli).`,
          example: R`ip -br a
ip -br link
sudo ip addr add 10.0.0.5/24 dev eth0
ip -br a show eth0
sudo ip addr del 10.0.0.5/24 dev eth0
ip -s -h link show eth0
# متعملش السطور دي على جهاز داخله بـ ssh على نفس الكارت
sudo ip link set dev eth0 down
sudo ip link set dev eth0 up
ip route`,
          try: R`على جهازك (استبدل eth0 باسم كارتك من [[ip -br a]]): زوّد عنوان [[10.0.0.5/24]] واتأكد إنه ظهر جنب الأصلي، وشيله. واقرا عدّادات الكارت مرتين بينهم [[curl]] لملف كبير وقارن RX.`,
          practice: [
            { lvl: 'سريع', t: R`[[ip -br link]] و [[ip -s -h link show lo]].`, done: R`[[lo]] حالته [[UNKNOWN]] (عادي لـ loopback)، والكارت الحقيقي [[UP]] وجنبه الـ MAC. و [[-s -h]] بيطبع سطر RX وسطر TX، والأرقام مختصرة بحرف زي [[1.28M]] بدل عدد البايتات الطويل.`, sol: R`~~~text اتشغّل فعلًا (كونتينر ubuntu:24.04 لوحده، الكارت eth0 بـ MAC من عندنا 02:00:00:00:00:02، وطلب صغير قبل القراية عشان الأرقام متبقاش صفر)
ali@box:~$ ip -br link
lo               UNKNOWN        00:00:00:00:00:00 <LOOPBACK,UP,LOWER_UP> 
eth0@if125       UP             02:00:00:00:00:02 <BROADCAST,MULTICAST,UP,LOWER_UP> 
ali@box:~$ ip -s -h link show lo
1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN mode DEFAULT group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    RX:  bytes packets errors dropped  missed   mcast           
             0       0      0       0       0       0 
    TX:  bytes packets errors dropped carrier collsns           
             0       0      0       0       0       0 
ali@box:~$ curl -so /dev/null http://example.com; ip -s link show eth0 | sed -n "3,6p"
    RX:  bytes packets errors dropped  missed   mcast           
          2658      20      0       0       0       0 
    TX:  bytes packets errors dropped carrier collsns           
           722      11      0       0       0       0 
ali@box:~$ ip -s -h link show eth0 | sed -n "3,6p"
    RX:  bytes packets errors dropped  missed   mcast           
         2.66k      20      0       0       0       0 
    TX:  bytes packets errors dropped carrier collsns           
           722      11      0       0       0       0 
~~~

**ليه كده:** [[ip -br link]] سطر لكل كارت: الاسم، والحالة، والـ MAC، والـ flags. [[lo]] حالته [[UNKNOWN]] لأن loopback ملوش كابل يتعرف موجود ولا لأ، و [[eth0]] [[UP]]. [[-s]] بيزوّد سطرين RX (استلام) و TX (إرسال) بالبايت والـ packets والأخطاء. [[lo]] هنا كله صفر لأن محدش في الكونتينر كلّم نفسه. وعلى [[eth0]]: من غير [[-h]] الرقم [[2658]]، وبـ [[-h]] بقى [[2.66k]].

**الغلطة الشائعة:** تقرا [[UNKNOWN]] على كارت حقيقي وتفتكرها عادي زي [[lo]]. على كارت سلك أو واي فاي الحالة لازم [[UP]]، و [[DOWN]] أو [[NO-CARRIER]] في الـ flags معناها الكابل مش متوصل أو الكارت مقفول.` },
            { lvl: 'تطبيق', t: R`زوّد [[10.0.0.5/24]] على كارتك، وبعدين [[ip route | grep 10.0.0]] و [[ping -c 1 10.0.0.5]]، وبعدين [[ip addr del]] واقرا [[ip route]] تاني.`, done: R`وهو موجود فيه سطر route [[10.0.0.0/24 dev ... proto kernel scope link src 10.0.0.5]] اتعمل لوحده، والـ ping بيرد. وبعد المسح العنوان والـ route الاتنين اختفوا.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس الكونتينر، eth0 عليه 172.17.0.2 من Docker)
ali@box:~$ sudo ip addr add 10.0.0.5/24 dev eth0; ip -br a show eth0
eth0@if102       UP             172.17.0.2/16 10.0.0.5/24 
ali@box:~$ ip route | grep 10.0.0
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.5 
ali@box:~$ ping -c 1 10.0.0.5
PING 10.0.0.5 (10.0.0.5) 56(84) bytes of data.
64 bytes from 10.0.0.5: icmp_seq=1 ttl=64 time=0.072 ms

--- 10.0.0.5 ping statistics ---
1 packets transmitted, 1 received, 0% packet loss, time 0ms
rtt min/avg/max/mdev = 0.072/0.072/0.072/0.000 ms
ali@box:~$ sudo ip addr del 10.0.0.5/24 dev eth0; ip -br a show eth0; ip route
eth0@if102       UP             172.17.0.2/16 
default via 172.17.0.1 dev eth0 
172.17.0.0/16 dev eth0 proto kernel scope link src 172.17.0.2 
~~~

**ليه كده:** [[ip addr add 10.0.0.5/24]] زوّد عنوان تاني على نفس الكارت (الأول فضل). و [[/24]] خلّت الكيرنل يعمل route لوحده للشبكة كلها [[10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.5]]: [[proto kernel]] يعني محدش كتبه بإيده. والـ ping على العنوان رد لأنه عنوان الجهاز نفسه. ولما مسحناه الـ route اختفى معاه.

**الغلطة الشائعة:** تنسى الـ [[/24]]: [[ip addr add 10.0.0.5 dev eth0]] بيبقى [[/32]] (عنوان لوحده)، فمفيش route للشبكة، والأجهزة اللي على [[10.0.0.x]] مش هتتشاف. والعنوان ده مؤقت: بيروح مع الريستارت أو لما NetworkManager يعيد ضبط الكارت. الدايم بـ [[nmcli con mod]].

~~~text اتشغّل فعلًا (نفس الكونتينر: العنوان من غير /24)
ali@box:~$ sudo ip addr add 10.0.0.5 dev eth0; ip -br a show eth0; ip route | grep 10.0.0 || echo "no route for 10.0.0.0/24"
eth0@if125       UP             172.17.0.2/16 10.0.0.5/32 
no route for 10.0.0.0/24
ali@box:~$ sudo ip addr del 10.0.0.5/32 dev eth0; ip -br a show eth0
eth0@if125       UP             172.17.0.2/16 
~~~` },
            { lvl: 'تحدي', t: R`قيس الاستلام بالبايت: اقرا [[cat /sys/class/net/IFACE/statistics/rx_bytes]]، وحمّل [[curl -so /dev/null https://proof.ovh.net/files/10Mb.dat]]، واقرا تاني، واطرح بـ [[awk]].`, done: R`الفرق أكبر من [[10485760]] (حجم الملف) بشوية، والزيادة دي headers و TCP و TLS. نفس الرقم بيطلع في [[ip -s link]] بس من غير ما تحتاج تقرا جدول.`, sol: R`~~~text اتشغّل فعلًا (نفس الكونتينر، وملف 10Mb.dat من proof.ovh.net)
ali@box:~$ A=$(cat /sys/class/net/eth0/statistics/rx_bytes); echo "before: $A"; curl -so /dev/null https://proof.ovh.net/files/10Mb.dat; echo "curl exit=$?"; B=$(cat /sys/class/net/eth0/statistics/rx_bytes); echo "after:  $B"; awk -v a="$A" -v b="$B" "BEGIN {print b - a, \"bytes received\"; print b - a - 10485760, \"more than the file\"}"
before: 1172
curl exit=0
after:  11793330
11792158 bytes received
1306398 more than the file
ali@box:~$ ip -s link show eth0 | sed -n "3,4p"
    RX:  bytes packets errors dropped  missed   mcast           
      11793330    8305      0       0       0       0 
~~~

**ليه كده:** [[rx_bytes]] عداد بيزيد مع كل بايت بيدخل الكارت. قرينا قبل وبعد، والفرق [[11623306]] بايت، والملف [[10485760]] (10 MiB)، فالزيادة [[1137546]] بايت تقريبًا ١١٪: headers بتاعة Ethernet و IP و TCP على كل packet (حوالي ٨ آلاف packet)، ومصافحة TLS والشهادة، وأي حاجة تانية الكونتينر استلمها في نفس الوقت. ونفس الرقم في [[ip -s link]] تحت.

**الغلطة الشائعة:** تحسب سرعة النت من الفرق ده على كارت عليه حاجات تانية شغالة (تحديثات، مزامنة، برامج في الخلفية): العداد بيعد كل حاجة داخلة الكارت مش البرنامج بتاعك بس. لقياس برنامج واحد استخدم [[curl -w '%{size_download}']] أو [[nethogs]].` },
          ],
          mac: ["diff", R`مفيش ip على الماك: [[sudo ifconfig en0 alias 10.0.0.5 255.255.255.0]] يضيف عنوان، و [[sudo ifconfig en0 -alias 10.0.0.5]] يشيله، و [[sudo ifconfig en0 down]] و [[up]]، والعدّادات [[netstat -ibn]].`],
          deep: {
            why: R`ساعات محتاج تغيير سريع للتجربة من غير ما تلمس الإعدادات المحفوظة: توصل لجهاز جديد على شبكة تانية، أو تعيد تشغيل كارت معلّق، أو تتأكد إن السلك نفسه فيه errors. و [[ip]] بيعمل ده فورًا، والريستارت بيرجّع كل حاجة زي ما كانت، وده أمان في التجارب.`,
            how: R`[[ip]] بيكلّم الـ kernel مباشرة (عن طريق netlink)، فالتغيير بيحصل لحظتها، بس مفيش حاجة بتتكتب على الديسك. وعشان كده NetworkManager أو systemd-networkd (اللي بيمسكوا الكارت) ممكن يرجّعوا إعداداتهم فوق تغييرك في أي لحظة (لما الـ DHCP يتجدّد مثلًا).

ولما الكارت يقع (down)، الـ kernel بيمسح كل الـ routes اللي بتعدّي عليه، ولما يقوم (up) بيرجّع بس الـ route للشبكة المحلية اللي محسوبة من العنوان، أما الـ default route فكان حد حطه (DHCP أو NetworkManager)، فلازم حد يحطه تاني.

والعنوان التاني على نفس الشبكة بيتعلّم [[secondary]]، ولو مسحت العنوان الأساسي الـ kernel ممكن يمسح الـ secondary معاه.`,
            when: R`جهاز جديد على شبكة تانية: [[ip addr add 192.168.0.50/24 dev eth0]] وتفتح صفحته وتغيّر إعداداته وتشيل العنوان. كارت معلّق: down و up (من console مش ssh). مشكلة سرعة أو انقطاع: [[ip -s link]] مرتين وتشوف errors بتزيد. واختبار تطبيق بيسمع على IP معين في جهاز عليه أكتر من عنوان.`,
            mistakes: R`[[ip link set eth0 down]] على السيرفر من ssh. والعنوان من غير [[/24]] فيبقى [[/32]] ومحدش يوصله. وإنك تعتمد على تغيير بـ [[ip]] وتنساه، وبعد الريستارت تستغرب. وإنك تمسح العنوان الأساسي بالغلط بدل التاني (اكتب العنوان كامل في [[del]]).`
          },
          teach: R`## [[ip link]] للكارت نفسه، و [[ip addr]] للعناوين اللي عليه، والتغيير فوري ومؤقت

المعمل: container أوبونتو 24.04 اسمه [[box]] بـ [[--cap-add NET_ADMIN]] (صلاحية تعديل الشبكة جوه الـ container بس)، على شبكة [[10.0.0.0/24]] الراوتر فيها [[10.0.0.1]]، وعنوان الجهاز [[10.0.0.5]]، وفيه جهاز تاني [[10.0.0.20]] على نفس الشبكة. وانا [[ali]] بـ [[sudo]].

---

## ١. [[ip -br a]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container box على 10.0.0.0/24، الراوتر 10.0.0.1، والـ MAC من عندنا 02:00:00:00:00:05)
ali@box:~$ ip -br a
lo               UNKNOWN        127.0.0.1/8 ::1/128
eth0@if717       UP             10.0.0.5/24
~~~

سطر لكل كارت: الاسم، والحالة، والعناوين. ([[@if717]] رقم الطرف التاني من الكابل الوهمي بتاع Docker، على جهاز عادي هتلاقي [[eth0]] أو [[enp3s0]] بس.)

## ٢. [[ip -br link]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ ip -br link
lo               UNKNOWN        00:00:00:00:00:00 <LOOPBACK,UP,LOWER_UP>
eth0@if717       UP             02:00:00:00:00:05 <BROADCAST,MULTICAST,UP,LOWER_UP>
~~~

[[link]] = الكارت نفسه مش العناوين. العمود التالت الـ MAC، والأخير الـ flags:

| الـ flag | معناه |
|---|---|
| [[UP]] | الكارت متشغّل (انت أو النظام شغّلته) |
| [[LOWER_UP]] | فيه وصلة فعلًا: سلك متوصل أو واي فاي مربوط |
| [[BROADCAST]] و [[MULTICAST]] | الكارت بيدعم يبعت للكل أو لمجموعة |
| [[LOOPBACK]] | ده الـ loopback |

## ٣. [[sudo ip addr add 10.0.0.5/24 dev eth0]]

[[add]] ضيف، والعنوان بالـ [[/24]]، و [[dev eth0]] على أنهي كارت. في المعمل الجهاز أصلًا [[10.0.0.5]]، فضفت عنوان من شبكة تانية [[10.0.5.5]]. مبيطبعش حاجة لو نجح:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip addr add 10.0.5.5/24 dev eth0; echo "exit=$?"
exit=0
~~~

## ٤. [[ip -br a show eth0]]

[[show eth0]] الكارت ده بس:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ ip -br a show eth0
eth0@if717       UP             10.0.0.5/24 10.0.5.5/24
ali@box:~$ ip a show eth0 | grep inet
    inet 10.0.0.5/24 brd 10.0.0.255 scope global eth0
    inet 10.0.5.5/24 scope global eth0
~~~

العنوانين جنب بعض. ولما زوّدت عنوان تالت **من نفس الشبكة** بتاعة الجهاز ([[10.0.0.25/24]])، وبعدين حاولت أضيفه تاني:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip addr add 10.0.0.25/24 dev eth0; ip a show eth0 | grep inet
    inet 10.0.0.5/24 brd 10.0.0.255 scope global eth0
    inet 10.0.5.5/24 scope global eth0
    inet 10.0.0.25/24 scope global secondary eth0
ali@box:~$ sudo ip addr add 10.0.0.25/24 dev eth0; echo "exit=$?"
Error: ipv4: Address already assigned.
exit=2
~~~

[[secondary]] يعني تاني عنوان في **نفس** الشبكة ([[10.0.5.5]] ماخدهاش لأنه من شبكة تانية فهو primary في شبكته).

### من غير [[/24]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip addr add 10.9.9.9 dev eth0; ip a show eth0 | grep 10.9.9.9
    inet 10.9.9.9/32 scope global eth0
ali@box:~$ ip route
default via 10.0.0.1 dev eth0
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.5
10.0.5.0/24 dev eth0 proto kernel scope link src 10.0.5.5
~~~

[[/32]] = العنوان ده لوحده، شبكة فيها جهاز واحد. وبص على [[ip route]]: [[10.0.5.5/24]] عمل سطر لشبكة [[10.0.5.0/24]] لوحده، أما [[10.9.9.9/32]] معملش ولا سطر، فالجهاز ميعرفش إن [[10.9.9.x]] جنبه.

## ٥. [[sudo ip addr del 10.0.0.5/24 dev eth0]]

[[del]] بنفس الكتابة بالظبط (و [[10.9.9.9]] اتشالت بـ [[/32]] لأنها كده اتضافت):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip addr del 10.0.5.5/24 dev eth0; sudo ip addr del 10.0.0.25/24 dev eth0; sudo ip addr del 10.9.9.9/32 dev eth0; ip -br a show eth0
eth0@if717       UP             10.0.0.5/24
~~~

## ٦. [[ip -s -h link show eth0]]

[[-s]] (statistics) العدّادات، و [[-h]] (human) بـ k و M. نزّلت صفحة بـ curl الأول عشان العدّادات تتحرك:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ curl -so /dev/null https://example.com; echo "curl exit=$?"; ip -s -h link show eth0
curl exit=0
2: eth0@if717: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc noqueue state UP mode DEFAULT group default
    link/ether 02:00:00:00:00:05 brd ff:ff:ff:ff:ff:ff link-netnsid 0
    RX:  bytes packets errors dropped  missed   mcast
         7.13k      24      0       0       0       0
    TX:  bytes packets errors dropped carrier collsns
         1.76k      16      0       0       0       0
~~~

| العمود | معناه |
|---|---|
| [[RX]] | اللي استقبله الكارت، و [[TX]] اللي بعته |
| [[bytes]] و [[packets]] | الحجم والعدد من ساعة ما الكارت قام |
| [[errors]] | packets وصلت بايظة (كابل أو كارت فيه مشكلة لو العدد بيزيد) |
| [[dropped]] | اتعمل لها drop (مفيش مكان، أو نوع مش مدعوم) |
| [[missed]] و [[carrier]] و [[collsns]] | مشاكل على مستوى السلك نفسه |

الـ container لسه جديد، فالأرقام صغيرة: 7.13k استقبال (الصفحة والـ DNS والـ TLS) مقابل 1.76k إرسال. و errors صفر: تمام. وفي أول سطر [[mtu 1500]]: أكبر packet يعدّي من غير تقسيم.

---

## ٧ و ٨. [[ip link set dev eth0 down]] ثم [[up]]

[[set]] غيّر، و [[down]] اطفي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip link set dev eth0 down; ip -br link show eth0
eth0@if717       DOWN           02:00:00:00:00:05 <BROADCAST,MULTICAST>
ali@box:~$ ping -c1 10.0.0.20; echo "exit=$?"
ping: connect: Network is unreachable
exit=2
ali@box:~$ ip route; echo "lines=$(ip route | wc -l)"
lines=0
~~~

[[UP]] و [[LOWER_UP]] اختفوا، والجهاز اللي جنبي بقى «unreachable»، و [[ip route]] مطبعش ولا سطر: الـ kernel مسح كل الـ routes اللي على الكارت. وبعد [[up]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip link set dev eth0 up; ip -br link show eth0
eth0@if717       UP             02:00:00:00:00:05 <BROADCAST,MULTICAST,UP,LOWER_UP>
~~~

## ٩. [[ip route]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ ip route
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.5
ali@box:~$ ping -c1 -W2 1.1.1.1; echo "exit=$?"
ping: connect: Network is unreachable
exit=2
~~~

سطر الشبكة المحلية رجع لوحده (الـ kernel بيحسبه من العنوان، و [[proto kernel]] بتقول كده)، بس [[default via]] **مرجعش**، فأي حاجة بره الشبكة unreachable. رجّعته بإيدي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@box:~$ sudo ip route add default via 10.0.0.1; ip route
default via 10.0.0.1 dev eth0
10.0.0.0/24 dev eth0 proto kernel scope link src 10.0.0.5
ali@box:~$ ping -c1 -W2 1.1.1.1 | head -2
PING 1.1.1.1 (1.1.1.1) 56(84) bytes of data.
64 bytes from 1.1.1.1: icmp_seq=1 ttl=63 time=1.15 ms
~~~

على جهاز عادي NetworkManager أو netplan بيرجّعه لوحده غالبًا، لكن هنا مفيش حد ماسك الكارت غيري.

| الأمر | بيعمل إيه |
|---|---|
| [[ip -br link]] | الكروت والـ MAC والـ flags |
| [[ip addr add IP/24 dev كارت]] | عنوان إضافي مؤقت |
| [[ip addr del IP/24 dev كارت]] | شيل العنوان الإضافي بنفس الكتابة |
| [[ip -s -h link show كارت]] | عدّادات الكارت: اتبعت واتستقبل كام والأخطاء |
| [[ip link set dev كارت down/up]] | اطفي الكارت أو شغّله تاني |
| [[ip route add default via راوتر]] | رجّع الطريق للنت |

## على الماك

مفيش [[ip]]: [[ifconfig en0 alias]] و [[-alias]] و [[down]] و [[up]]، والعدّادات [[netstat -ibn]] (من الـ man page، والأوامر في ملاحظة الماك).

## الخلاصة

كل ده بيتمسح مع الريستارت. و down/up بيمسح الـ default route، فمتعملهاش على الكارت اللي داخل منه بـ ssh.`,
          lines: [
            R`بيعرض عناوين كل كارت في سطر ([[-br]] brief). ابدأ بيه عشان تسجّل الكارت عليه إيه قبل ما تغيّر حاجة، وتقارن بعدين.`,
            R`[[link]] بيعرض الكروت نفسها من غير العناوين: اسم الكارت، وحالته ([[UP]] أو [[DOWN]])، والـ MAC address، والـ flags بين [[<>]]. [[LOWER_UP]] في الـ flags معناها إن الكابل متوصل فعلًا، ولو مش موجودة والكارت [[UP]] يبقى السلك مفصول.`,
            R`[[addr add]] بيضيف عنوان تاني على [[eth0]] جنب اللي عليه، مش بدله. [[/24]] بتحدد الشبكة ([[10.0.0.x]])، فالكيرنل يعرف إن الأجهزة دي يكلّمها مباشرة من الكارت ده. العنوان مؤقت وبيروح مع الريستارت. مفيد لما توصل لجهاز على شبكة تانية، زي راوتر جديد عنوانه الافتراضي برّه شبكتك.`,
            R`[[show eth0]] بيحصر الناتج في الكارت ده، فتشوف العنوان الأصلي و [[10.0.0.5/24]] جنب بعض وتتأكد إن الإضافة اشتغلت.`,
            R`[[addr del]] بيشيل العنوان، واكتبه بنفس الشكل اللي ضفته بيه بالظبط (العنوان و [[/24]] والكارت)، عشان ميشيلش حاجة تانية بالغلط. العنوان الأصلي بيفضل زي ما هو.`,
            R`[[-s]] (statistics) بيضيف العدّادات، و [[-h]] (human) بيكتبها بـ K و M بدل أرقام طويلة. [[RX]] اللي الكارت استقبله و [[TX]] اللي بعته، ولو [[errors]] أو [[dropped]] بتزيد كل ما تشغّل الأمر، يبقى فيه مشكلة في الكابل أو الكارت أو الدرايفر.`,
            R`[[set dev eth0 down]] بيطفي الكارت: مفيش حاجة هتدخل أو تطلع منه، والـ routes اللي عليه بتتشال. عشان كده التعليق اللي فوق: لو داخل بـ SSH من الكارت ده، الاتصال هيقع ومش هتقدر تكتب الأمر اللي بعده، وهتحتاج تقعد قدام الجهاز.`,
            R`[[up]] بيشغّل الكارت تاني والعناوين اللي عليه بترجع. بس الـ default route ممكن ميرجعش لوحده لو مفيش NetworkManager أو netplan بيظبطه، فالأمر اللي جاي بيتأكد.`,
            R`بيعرض جدول الطرق بعد الـ down والـ up. لو سطر [[default via]] اختفى يبقى الجهاز مش هيوصل للنت، ورجّعه بـ [[ip route add default via]] وعنوان الراوتر، أو بـ [[nmcli con up]] لو NetworkManager ماسك الكارت.`
          ],
          sol: R`ناتج حقيقي من container أوبونتو 24.04 بـ [[--cap-add NET_ADMIN]] على شبكة Docker. [[ip -br link]]: [[eth0@if76 UP da:58:98:f5:39:3f <BROADCAST,MULTICAST,UP,LOWER_UP>]]. بعد [[ip addr add 172.30.0.25/24 dev eth0]]، [[ip -br a show eth0]] بقى [[eth0@if76 UP 172.30.0.20/24 172.30.0.25/24]]، و [[ip a]] كتب جنب التاني [[scope global secondary eth0]]. وإضافة نفس العنوان تاني: [[Error: ipv4: Address already assigned.]].

[[ip -s -h link show eth0]]:
[[RX:  bytes packets errors dropped  missed   mcast]]
[[41.8M   29.7k      0       0       0       0]]
[[TX:  bytes packets errors dropped carrier collsns]]
[[1.37M   19.9k      0       0       0       0]]

وبعد [[down]]: [[eth0@if76 DOWN ... <BROADCAST,MULTICAST>]] و [[ping]] قال [[ping: connect: Network is unreachable]]. وبعد [[up]] الكارت رجع [[LOWER_UP]]، بس [[ip route]] كان فيه سطر واحد [[172.30.0.0/24 dev eth0 proto kernel scope link src 172.30.0.20]] من غير default، ورجع لما كتبت [[ip route add default via 172.30.0.1]].`,
          ref: [
            { t: R`ip-link(8)`, url: "https://man7.org/linux/man-pages/man8/ip-link.8.html" },
            { t: R`ip-address(8)`, url: "https://man7.org/linux/man-pages/man8/ip-address.8.html" },
            { t: R`Linux kernel: /sys/class/net statistics`, url: "https://www.kernel.org/doc/Documentation/ABI/testing/sysfs-class-net-statistics" },
          ],
          pre: [
            "bash/ip a / ip route",
            "bash/awk",
          ],
        },
        {
          cmd: "nft و iptables -L",
          title: "اقرا الفايروول وابني واحد بسيط",
          desc: R`الفايروول في لينكس جوه الـ kernel نفسه (اسمه netfilter)، و [[nft]] (nftables) هي الأداة الحالية اللي بتقراه وتكتبه، و [[iptables]] الأداة القديمة اللي لسه موجودة. و [[ufw]] (شوف درس «ufw» في تاب «VPS») و firewalld في فيدورا واجهات أسهل بتكتب نفس القواعد من تحت. الدرس ده عشان «تقرا» اللي موجود فعلًا، وتعمل فايروول صغير بإيدك لو محتاج.

القراية: [[sudo nft list ruleset]] بيطبع كل حاجة:
• [[table]] مجموعة قواعد ليها عيلة: [[ip]] لـ IPv4، و [[ip6]]، و [[inet]] للاتنين مع بعض.
• جوه الجدول [[chain]] وفيها [[hook]] بيقول إمتى تشتغل: [[input]] اللي داخل للجهاز، و [[output]] اللي خارج منه، و [[forward]] اللي معدّي (Docker والراوتر).
• [[policy drop]] يعني اللي ميطابقش أي قاعدة يترمي، و [[policy accept]] يعدّي.
• كل قاعدة شرط وبعده [[accept]] أو [[drop]]، و [[counter]] بيعد الـ packets اللي طابقتها.
و [[sudo nft list tables]] أسامي الجداول بس.

[[sudo iptables -L -n -v]]: [[-L]] (list) و [[-n]] أرقام من غير أسامي (أسرع) و [[-v]] العدّادات والكارت. على أوبونتو 22.04 و 24.04 وديبيان 11+ وفيدورا، [[iptables]] نفسه بقى [[iptables-nft]]: بيكتب في nftables بشكل iptables، و [[iptables -V]] بيقول [[(nf_tables)]]. عشان كده جداول ufw و Docker بتظهر في [[nft list ruleset]] مع سطر [[# Warning: table ip nat is managed by iptables-nft, do not touch!]] (يعني عدّلها بـ iptables مش nft). والعكس مش صحيح: قواعد اتكتبت بـ [[nft]] مباشرة مبتظهرش في [[iptables -L]] خالص، فـ [[iptables -L]] فاضي مش معناه مفيش فايروول (جربتها). ولو شفت [[# Warning: iptables-legacy tables present]]، فيه برنامج بيستخدم الطريقة القديمة، و [[sudo iptables-legacy -L]] يوريهم.

الفايروول الصغير اللي في المثال: جدول باسمنا [[myfw]] فيه chain على [[input]] بـ [[policy drop]]، و:
• [[ct state established,related accept]]: اقبل الردود على اتصالات الجهاز بدأها. من غيرها هتقطع النت عن نفسك ([[apt]] و [[curl]] مش هيوصلهم رد).
• [[ct state invalid drop]]: ارمي الـ packets اللي ملهاش معنى.
• [[iif "lo" accept]]: الجهاز يكلّم نفسه (127.0.0.1).
• [[icmp]] و [[ipv6-icmp]]: الـ ping، و IPv6 مبيشتغلش من غير icmpv6.
• [[tcp dport 22 accept]] الـ SSH، و [[{ 80, 443 }]] لستة بورتات.
وأول سطرين [[table inet myfw]] و [[delete table inet myfw]] بيمسحوا نسختنا القديمة بس، عشان تعيد التحميل كذا مرة من غير ما تلمس جداول Docker و ufw. أما [[flush ruleset]] اللي في [[/etc/nftables.conf]] الافتراضي فبيمسح كل حاجة، بما فيها قواعد Docker، فالـ containers تفقد النت لحد ما Docker يعمل ريستارت.

متقفلش على نفسك: [[sudo nft -c -f]] (check) يفحص الملف من غير ما يطبّقه. وقبل ما تطبّق على سيرفر بعيد، شغّل «زرار رجوع» في الخلفية: [[sudo sh -c 'sleep 120; nft delete table inet myfw' &]]، وطبّق، وجرّب تفتح ssh جديد من جهازك. لو نجح الغي الرجوع بـ [[kill %1]]، ولو اتقفلت برّه هيترجع لوحده بعد دقيقتين. وعشان يفضل بعد الريستارت: حط الملف في [[/etc/nftables.conf]] (أو [[include]] منه) و [[sudo systemctl enable nftables]]. ومتشغّلش ufw و nftables.conf بتاعك مع بعض على نفس الجهاز: اختار واحد.`,
          example: R`sudo nft list ruleset
sudo nft list tables
iptables -V
sudo iptables -L -n -v
# فايروول صغير: SSH و 80 و 443 بس
cat > myfw.nft <<'EOF'
table inet myfw
delete table inet myfw
table inet myfw {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    ct state invalid drop
    iif "lo" accept
    meta l4proto { icmp, ipv6-icmp } accept
    tcp dport 22 counter accept
    tcp dport { 80, 443 } counter accept
  }
}
EOF
sudo nft -c -f myfw.nft
sudo sh -c 'sleep 120; nft delete table inet myfw' &
sudo nft -f myfw.nft
sudo nft list table inet myfw
kill %1`,
          try: R`في VM أو container بـ [[--privileged]] (مش السيرفر الحقيقي ولا جهازك): اقرا الجداول الموجودة. اعمل الملف وطبّقه، وشغّل برنامج بيسمع على بورت مش في اللستة ([[nc -lk -p 8080]]) وجرّب توصله من جهاز تاني، وقارن بـ 22. واقرا الـ counters بعدها.`,
          practice: [
            { lvl: 'سريع', t: R`[[iptables -V]] و [[sudo nft list tables]].`, done: R`[[iptables -V]] بيطبع رقم النسخة وبعده [[(nf_tables)]] أو [[(legacy)]]: لو nf_tables، أي قاعدة بتكتبها بـ iptables هتظهر في [[nft list ruleset]] كمان. و [[nft list tables]] بيطبع جدول في كل سطر، أو مفيش ولا سطر لو مفيش فايروول خالص.`, sol: R`~~~text اتشغّل فعلًا (الجهازين في المعمل: lab وسيرفر srv، الاتنين ubuntu:24.04 جوه Docker)
ali@lab:~$ iptables -V
iptables v1.8.10 (nf_tables)
ali@lab:~$ sudo nft list tables; echo "exit=$?"
table ip nat
exit=0
root@srv:~# nft list tables
table ip nat
~~~

**ليه كده:** [[iptables v1.8.10 (nf_tables)]]: أمر iptables على أوبونتو 24.04 واجهة قديمة فوق nftables، فأي قاعدة iptables بتتكتب جوه nftables. عشان كده [[nft list tables]] بيطبع [[table ip nat]]: ده جدول عمله Docker بـ iptables عشان الـ DNS الداخلي بتاعه (عنوان [[127.0.0.11]])، وبيظهر في nft. على جهاز أوبونتو جديد من غير Docker ولا فايروول، [[nft list tables]] مبيطبعش ولا سطر.

**الغلطة الشائعة:** تمسح كل حاجة بـ [[nft flush ruleset]] عشان «تبدأ من الأول» على جهاز عليه Docker: هتمسح جداول Docker، والـ DNS الداخلي بتاع الكونتينر بيقع: [[getent hosts]] على اسم كونتينر تاني بيفشل بكود 2 (تحت). امسح الجدول بتاعك بالاسم بس ([[nft delete table inet myfw]]). (nft نفسه بيحذّر: [[table ip nat is managed by iptables-nft, do not touch!]].)

~~~text اتشغّل فعلًا (كونتينر تجربة على نفس شبكة Docker في المعمل)
--- كونتينر تجربة على نفس شبكة Docker
root@tmp:~# getent hosts bl-dns
10.0.0.53       bl-dns
root@tmp:~# nft flush ruleset; nft list tables
root@tmp:~# getent hosts bl-dns; echo "exit=$?"
exit=2
~~~` },
            { lvl: 'تطبيق', t: R`في كونتينر بـ [[--privileged]] على شبكة docker انت عاملها: شغّل سيرفر على 80 وسيرفر على 8080، وطبّق [[myfw.nft]] بتاع الدرس، ومن كونتينر تاني [[nc -zv -w 3 الأول 80]] و [[nc -zv -w 3 الأول 8080]].`, done: R`80 بيقول [[succeeded!]] على طول، و 8080 بيستنى ٣ ثواني ويقول [[timed out]]: الـ [[policy drop]] بيرمي الـ packet ساكت، فاللي بره مبيعرفش إن فيه حد.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (srv عليه سيرفرين python على 80 و 8080، وطبّقنا myfw.nft بتاع الدرس بعد فحص -c وقبله مؤقت يمسح الجدول بعد 300 ثانية؛ lab بيجرّب بـ nc)
root@srv:~# cat > myfw.nft <<"EOF"
table inet myfw
delete table inet myfw
table inet myfw {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    ct state invalid drop
    iif "lo" accept
    meta l4proto { icmp, ipv6-icmp } accept
    tcp dport 22 counter accept
    tcp dport { 80, 443 } counter accept
  }
}
EOF
ss -ltn | grep -E ":(80|8080) "
LISTEN 0      5            0.0.0.0:8080       0.0.0.0:*          
LISTEN 0      5            0.0.0.0:80         0.0.0.0:*          
ali@lab:~$ nc -zv -w 3 10.0.0.20 80; nc -zv -w 3 10.0.0.20 8080
Connection to 10.0.0.20 80 port [tcp/http] succeeded!
Connection to 10.0.0.20 8080 port [tcp/http-alt] succeeded!
root@srv:~# nft -c -f myfw.nft; echo "check exit=$?"
check exit=0
root@srv:~# (sleep 300; nft delete table inet myfw) > /dev/null 2>&1 & echo "rollback in 300s: pid $!"
rollback in 300s: pid 129
root@srv:~# nft -f myfw.nft; nft list table inet myfw
table inet myfw {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		ct state invalid drop
		iif "lo" accept
		meta l4proto { icmp, ipv6-icmp } accept
		tcp dport 22 counter packets 0 bytes 0 accept
		tcp dport { 80, 443 } counter packets 0 bytes 0 accept
	}
}
ali@lab:~$ time nc -zv -w 3 10.0.0.20 80
Connection to 10.0.0.20 80 port [tcp/http] succeeded!

real	0m0.005s
user	0m0.000s
sys	0m0.004s
ali@lab:~$ time nc -zv -w 3 10.0.0.20 8080
nc: connect to 10.0.0.20 port 8080 (tcp) timed out: Operation now in progress

real	0m3.005s
user	0m0.002s
sys	0m0.000s
~~~

**ليه كده:** قبل الفايروول البورتين ردوا. [[nft -c -f]] فحص الملف من غير ما يطبّقه (كود 0 = سليم). وبعد التطبيق: 80 في القايمة المسموحة فرد في ٣ ملّي ثانية، و 8080 مش فيها فوقع في [[policy drop]]: الـ packet اترمت ساكتة، فـ nc فضل مستني لحد الـ timeout ([[-w 3]]) وطلع [[timed out]] بعد ٣ ثواني بالظبط. ولاحظ [[counter packets 0]] قبل التجربة.

**الغلطة الشائعة:** تطبّق فايروول [[policy drop]] على سيرفر داخله بـ ssh من غير ما تتأكد إن [[tcp dport 22]] موجود، ومن غير مؤقت رجوع: لو نسيت السطر هتتقفل برا. عشان كده الدرس بيشغّل [[sleep ...; nft delete table]] في الخلفية قبل التطبيق، وبيلغيه بعد ما تتأكد إنك لسه جوه (مشروع «فايروول بزرار رجوع»).` },
            { lvl: 'تحدي', t: R`زوّد في الـ chain سطر [[tcp dport 8080 counter reject with tcp reset]] قبل آخر القواعد، وطبّق، وجرّب الـ nc على 8080 تاني، وبعدين [[sudo nft list table inet myfw]].`, done: R`8080 بقى بيرد على طول بـ [[Connection refused]] بدل ما يستنى. وقدام قاعدة 8080 [[counter packets]] برقم أكبر من صفر، وقاعدة 80 كمان عدّت.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس الجهازين، وفي الآخر لغينا المؤقت ومسحنا الجدول)
root@srv:~# sed -i "s/    tcp dport 22 counter accept/    tcp dport 8080 counter reject with tcp reset\n&/" myfw.nft; grep -n dport myfw.nft
10:    tcp dport 8080 counter reject with tcp reset
11:    tcp dport 22 counter accept
12:    tcp dport { 80, 443 } counter accept
root@srv:~# nft -c -f myfw.nft && nft -f myfw.nft; echo "exit=$?"
exit=0
ali@lab:~$ time nc -zv -w 3 10.0.0.20 8080
nc: connect to 10.0.0.20 port 8080 (tcp) failed: Connection refused

real	0m0.002s
user	0m0.000s
sys	0m0.000s
ali@lab:~$ nc -zv -w 3 10.0.0.20 80
Connection to 10.0.0.20 80 port [tcp/http] succeeded!
root@srv:~# nft list table inet myfw
table inet myfw {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		ct state invalid drop
		iif "lo" accept
		meta l4proto { icmp, ipv6-icmp } accept
		tcp dport 8080 counter packets 1 bytes 60 reject with tcp reset
		tcp dport 22 counter packets 0 bytes 0 accept
		tcp dport { 80, 443 } counter packets 1 bytes 60 accept
	}
}
root@srv:~# pkill -f "^sleep 300$"; nft delete table inet myfw; nft list tables
table ip nat
~~~

**ليه كده:** القواعد بتتقري من فوق لتحت وأول قاعدة تنطبق بتكسب، فسطر [[reject]] اتحط قبل باقي البورتات. [[reject with tcp reset]] بيرد على الطرف التاني بـ RST فوري، فـ nc قال [[Connection refused]] في ٣ ملّي ثانية بدل ما يستنى ٣ ثواني. والـ counters: قاعدة 8080 عدّت packet واحدة (الـ SYN)، وقاعدة 80 كمان واحدة. وخطوة التطبيق اتكتبت [[nft -c -f ... && nft -f ...]]: لو الفحص فشل، التطبيق مبيحصلش.

**الغلطة الشائعة:** تحط سطر الـ reject في آخر الـ chain بعد قاعدة بتسمح بنفس البورت (أو بعد [[accept]] عام): القاعدة اللي قبلها بتكسب، والـ reject عمره ما يتنفّذ، والـ counter بتاعه يفضل صفر. الـ counter هو اللي بيقولك القاعدة اشتغلت فعلًا ولا لأ.` },
          ],
          flag: "script danger",
          mac: ["diff", R`الماك فايروول تاني اسمه pf: [[sudo pfctl -s rules]] القواعد و [[sudo pfctl -s info]] الحالة. وفايروول الإعدادات (Application Firewall): [[/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate]].`],
          deep: {
            why: R`ufw كفاية في أغلب الوقت، بس هتقابل سيرفرات فيها قواعد من Docker و fail2ban و ufw و حاجات حد كتبها زمان، ومحتاج تعرف «إيه اللي بيرمي الـ packet بتاعتي؟». ده مش هيبان غير من [[nft list ruleset]]. وأحيانًا محتاج قاعدة ufw مبيعرفهاش، أو جهاز من غير ufw خالص.`,
            how: R`كل packet داخلة للجهاز بتعدّي على كل الـ chains اللي متعلّقة على hook [[input]]، بالترتيب حسب الـ [[priority]]، وجوه كل chain القواعد من فوق لتحت. أول قاعدة تقول accept أو drop بتحسم الـ chain دي. ولو packet اتعمل لها drop في أي chain، خلاص. عشان كده جدولنا وجدول ufw لو الاتنين شغالين، الـ packet لازم تعدّي من الاتنين.

و [[ct state]] بييجي من connection tracking: الـ kernel فاكر كل اتصال بدأ، فالرد عليه بيتعلّم [[established]]، وده اللي بيخلي [[policy drop]] على input متقطعش اتصالاتك الخارجة.

و [[nft -f]] بيطبّق الملف كله كعملية واحدة (atomic): يا كله يتطبّق يا ولا حاجة، فمفيش لحظة الفايروول فيها نصه متطبّق.`,
            when: R`تشخيص: البورت فاتح في البرنامج ([[ss -tlnp]]) بس مش واصل من بره: [[nft list ruleset]] وبص على الـ counters. جهاز من غير ufw (فيدورا أو ديبيان minimal) ومحتاج فايروول بسيط. ومراجعة إيه اللي Docker فاتحه فعلًا.`,
            mistakes: R`[[policy drop]] من غير [[established,related]]، فتقطع ردود كل حاجة. ومن غير قاعدة 22 على سيرفر بعيد، فتقفل على نفسك (ومن غير زرار الرجوع). و [[flush ruleset]] على جهاز عليه Docker. وإنك تتطمّن لأن [[iptables -L]] فاضي. وتعديل جداول ufw أو Docker بـ nft مباشرة: هيترجعوا لوحدهم أو يبوّظوا.`
          },
          teach: R`## [[nft]] بيقرا ويكتب قواعد الفايروول اللي جوه الـ kernel، و [[iptables]] الأداة القديمة لنفس الحاجة

المعمل: container أوبونتو 24.04 اسمه [[srv]] عنوانه [[10.0.0.20]]، شغّال فيه برامج سامعة على 22 و 80 و 8080، وانا عليه [[ali]] بـ [[sudo]]. والقواعد بتتطبّق على شبكة الـ container بس مش على الجهاز اللي شايله. وفيه جهاز تاني [[lab]] ([[10.0.0.10]]) بيجرّب يوصله.

---

## ١. [[sudo nft list ruleset]]

[[list ruleset]] اطبع كل الجداول والقواعد:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (srv على 10.0.0.20 بيسمع على 22 و 80 و 8080، و lab على 10.0.0.10 بيجرّب يوصله)
ali@srv:~$ sudo nft list ruleset
# Warning: table ip nat is managed by iptables-nft, do not touch!
table ip nat {
	chain DOCKER_OUTPUT {
		ip daddr 127.0.0.11 tcp dport 53 counter packets 0 bytes 0 dnat to 127.0.0.11:41833
		ip daddr 127.0.0.11 udp dport 53 counter packets 0 bytes 0 dnat to 127.0.0.11:46977
	}

	chain OUTPUT {
		type nat hook output priority dstnat; policy accept;
		ip daddr 127.0.0.11 counter packets 0 bytes 0 jump DOCKER_OUTPUT
	}

	chain DOCKER_POSTROUTING {
		ip saddr 127.0.0.11 tcp sport 41833 counter packets 0 bytes 0 snat to :53
		ip saddr 127.0.0.11 udp sport 46977 counter packets 0 bytes 0 snat to :53
	}

	chain POSTROUTING {
		type nat hook postrouting priority srcnat; policy accept;
		ip daddr 127.0.0.11 counter packets 0 bytes 0 jump DOCKER_POSTROUTING
	}
}
~~~

ده جدول Docker بيحوّل أسئلة الـ DNS لسيرفر Docker الداخلي. نقرا الكلمات:

| الكلمة | معناها |
|---|---|
| [[table ip nat]] | جدول اسمه nat، لـ IPv4 ([[ip]]) |
| [[chain]] | مجموعة قواعد بتتقري بالترتيب على كل packet |
| [[type nat hook output]] | الـ chain دي متعلّقة على الـ packets الخارجة |
| [[policy accept]] | اللي ميطابقش يعدّي |
| [[ip daddr 127.0.0.11 udp dport 53]] | شرط: رايح لـ [[127.0.0.11]] على UDP بورت 53 |
| [[counter packets 0 bytes 0]] | عدّاد: طابقت كام مرة (لسه صفر، الـ container جديد) |
| [[dnat to]] و [[jump]] | الفعل: غيّر العنوان، أو روح لـ chain تانية |

والتحذير فوق: الجدول ده اتكتب بـ [[iptables]]، فمتعدّلوش بـ nft.

## ٢. [[sudo nft list tables]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ sudo nft list tables
table ip nat
~~~

## ٣. [[iptables -V]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ iptables -V
iptables v1.8.10 (nf_tables)
~~~

[[(nf_tables)]] = الأمر اسمه iptables بس بيكتب في nftables من تحت.

## ٤. [[sudo iptables -L -n -v]]

[[-L]] list، و [[-n]] أرقام، و [[-v]] العدّادات:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ sudo iptables -L -n -v
Chain INPUT (policy ACCEPT 0 packets, 0 bytes)
 pkts bytes target     prot opt in     out     source               destination

Chain FORWARD (policy ACCEPT 0 packets, 0 bytes)
 pkts bytes target     prot opt in     out     source               destination

Chain OUTPUT (policy ACCEPT 0 packets, 0 bytes)
 pkts bytes target     prot opt in     out     source               destination
~~~

فاضي، لأن [[-L]] من غير [[-t]] بيعرض جدول [[filter]] بس، وجدول Docker اسمه [[nat]].

---

## ٥ لـ ١٩. ملف الفايروول

[[cat > myfw.nft <<'EOF']] بيكتب السطور اللي بعده في الملف لحد سطر [[EOF]] (الـ heredoc). و [['EOF']] بين علامات تنصيص عشان الشيل ميغيّرش أي حاجة جوه. في المعمل كتبت الملف ده بالظبط (وقفلت الـ heredoc بكلمة [[X]] بدل [[EOF]]، نفس الفكرة)، ومعاه ملف غلط [[bad.nft]] فيه سطر [[1.2]] بس عشان نشوف الفحص بيقول إيه:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ cat > myfw.nft <<'X'
table inet myfw
delete table inet myfw
table inet myfw {
  chain input {
    type filter hook input priority 0; policy drop;
    ct state established,related accept
    ct state invalid drop
    iif "lo" accept
    meta l4proto { icmp, ipv6-icmp } accept
    tcp dport 22 counter accept
    tcp dport { 80, 443 } counter accept
  }
}
X
printf '1.2\n' > bad.nft; ls
bad.nft
lab
myfw.nft
~~~

### أول ٣ سطور: امسح نسختنا القديمة بس

- [[table inet myfw]] من غير أقواس: اعمل الجدول لو مش موجود (ولو موجود متعملش حاجة).
- [[delete table inet myfw]]: امسحه. الاتنين مع بعض = «امسحه لو موجود» من غير error.
- [[table inet myfw {]]: اعمله من جديد. [[inet]] = IPv4 و IPv6 مع بعض.

### الـ chain

| الحتة | معناها |
|---|---|
| [[chain input]] | اسمها input (أي اسم) |
| [[type filter]] | نوعها فلترة (قبول ورفض) |
| [[hook input]] | على الـ packets الداخلة للجهاز |
| [[priority 0]] | ترتيبها بين الـ chains التانية على نفس الـ hook |
| [[policy drop]] | اللي ميطابقش أي قاعدة يترمي |

### القواعد، من فوق لتحت، وأول واحدة تطابق تحسم

| القاعدة | معناها |
|---|---|
| [[ct state established,related accept]] | ردود على اتصالات الجهاز بدأها: اقبل. [[ct]] = connection tracking |
| [[ct state invalid drop]] | packets ملهاش اتصال معروف: ارمي |
| [[iif "lo" accept]] | جاية من الـ loopback ([[iif]] = input interface): اقبل |
| [[meta l4proto { icmp, ipv6-icmp } accept]] | الـ ping بنوعيه. [[{ }]] لستة |
| [[tcp dport 22 counter accept]] | رايح لبورت 22: عِد واقبل. [[dport]] = destination port |
| [[tcp dport { 80, 443 } counter accept]] | 80 أو 443 |

وبعدها [[}]] قفلة الـ chain، و [[}]] قفلة الجدول، وسطر الـ heredoc آخر الملف.

---

## ٢٠. [[sudo nft -c -f myfw.nft]]

[[-f]] (file) اقرا من الملف، و [[-c]] (check) افحص بس من غير ما تطبّق:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ sudo nft -c -f myfw.nft; echo "exit=$?"
exit=0
ali@srv:~$ sudo nft -c -f bad.nft; echo "exit=$?"
bad.nft:1:1-1: Error: syntax error, unexpected number
1.2
^
exit=1
~~~

الملف السليم: ولا كلمة و exit 0. والغلط: الملف والسطر والعمود ([[1:1-1]])، وبيشاور على الغلط، و exit 1، فتقدر تستخدمه في سكريبت قبل التطبيق.

## ٢١ لـ ٢٤. زرار الرجوع، والتطبيق، والإلغاء

[[sudo sh -c 'sleep 120; nft delete table inet myfw' &]] هو زرار الرجوع: [[sh -c]] يشغّل الأمرين ورا بعض: استنى ١٢٠ ثانية، وبعدين امسح الجدول. و [[&]] في الآخر يخليه في الخلفية ويرجّعلك الترمنال، و [[jobs]] بيوريه. ولو التطبيق قفل عليك الباب، الجدول هيتمسح لوحده وترجع تدخل. ولو كله تمام، [[kill %1]] بيلغيه.

جربت الحالتين في نفس الشيل، بـ ٤ و ٥ ثواني بدل ١٢٠:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ كل حالة في شيل واحد عشان jobs و %1 يشوفوا نفس الـ job)
########## A: no kill (4 s timer)
ali@srv:~$ sudo sh -c 'sleep 4; nft delete table inet myfw' &
sudo nft -f myfw.nft; sudo nft list tables
jobs
sleep 6; sudo nft list tables
table ip nat
table inet myfw
[1]+  Running                 sudo sh -c 'sleep 4; nft delete table inet myfw' &
table ip nat
########## B: kill %1 (5 s timer)
ali@srv:~$ sudo sh -c 'sleep 5; nft delete table inet myfw' &
sudo nft -f myfw.nft
jobs
kill %1; sleep 7; sudo nft list tables
[1]+  Running                 sudo sh -c 'sleep 5; nft delete table inet myfw' &
table ip nat
table inet myfw
~~~

- **A** من غير [[kill]]: بعد التطبيق [[table inet myfw]] ظهر، وبعد ٦ ثواني اختفى ورجع [[table ip nat]] لوحده: زرار الرجوع اشتغل.
- **B** مع [[kill %1]]: بعد ٧ ثواني الجدول لسه موجود، يعني الـ [[nft delete]] متنفّذش. و [[1]] بين القوسين رقم الـ job، ودي اللي [[%1]] بتشاور عليها. واشتغلت مع [[sudo]] كيوزر عادي، لأن [[sudo]] بيوصّل الـ signal للأمر اللي تحته.

ومن الجهاز التاني، والجدول مطبّق:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ nc -zv -w 3 10.0.0.20 22
Connection to 10.0.0.20 22 port [tcp/ssh] succeeded!
ali@lab:~$ nc -zv -w 3 10.0.0.20 8080
nc: connect to 10.0.0.20 port 8080 (tcp) timed out: Operation now in progress
ali@lab:~$ nc -zv -w 3 10.0.0.20 80
Connection to 10.0.0.20 80 port [tcp/http] succeeded!
ali@srv:~$ curl -so /dev/null -w "%{http_code}\n" https://example.com
200
~~~

22 و 80 عدّوا. و 8080 [[timed out]] مش refused، مع إن فيه برنامج سامع عليه: [[drop]] بيرمي من غير رد، فاللي بيتصل مبيعرفش حاجة. وفي نفس الوقت [[curl]] من [[srv]] نفسه رجع [[200]]: الرد دخل بسبب [[established,related]] رغم [[policy drop]].

## [[sudo nft list table inet myfw]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@srv:~$ sudo nft list table inet myfw
table inet myfw {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		ct state invalid drop
		iif "lo" accept
		meta l4proto { icmp, ipv6-icmp } accept
		tcp dport 22 counter packets 1 bytes 60 accept
		tcp dport { 80, 443 } counter packets 1 bytes 60 accept
	}
}
ali@srv:~$ sudo iptables -L INPUT -n
Chain INPUT (policy ACCEPT)
target     prot opt source               destination
ali@srv:~$ sudo nft delete table inet myfw; sudo nft list tables
table ip nat
~~~

- [[priority 0]] اتكتبت [[priority filter]] (ده اسم الصفر).
- [[packets 1 bytes 60]] على 22 وعلى 80: ده أول packet (الـ SYN) بتاع كل [[nc]]، والباقي عدّى من قاعدة [[established]] فوق.
- [[iptables -L INPUT]] لسه [[policy ACCEPT]] وفاضي: قواعد nft المباشرة مبتظهرش فيه، فلو بتدوّر على فايروول بـ iptables بس، ممكن متشوفوش.
- وفي الآخر [[nft delete table]] شال الجدول ورجّعنا زي الأول.

| الخطوة | الأمر |
|---|---|
| تقرا | [[nft list ruleset]] |
| تكتب | ملف [[.nft]] |
| تفحص | [[nft -c -f]] |
| زرار رجوع | [[sh -c 'sleep 120; nft delete table ...' &]] |
| تطبّق | [[nft -f]] |
| تشوف العدّادات | [[nft list table inet myfw]] |
| تلغي الرجوع | [[kill %1]] |

## على الماك

فايروول تاني خالص اسمه pf: [[sudo pfctl -s rules]] للقواعد (من الـ man page).

## الخلاصة

القواعد من فوق لتحت، و [[policy drop]] محتاجة [[established,related]] و 22. وافحص بـ [[-c]] وشغّل زرار الرجوع قبل أي تطبيق على سيرفر بعيد.`,
          lines: [
            R`بيطبع كل الجداول والـ chains والقواعد اللي في الكيرنل دلوقتي، بما فيها اللي Docker أو ufw حاطّينها. لو طلع فاضي، يبقى مفيش firewall خالص على الجهاز.`,
            R`نفس الكلام بس أسامي الجداول من غير القواعد، زي [[table ip nat]] أو [[table inet filter]]. مفيد كنظرة سريعة تعرف مين حاطط قواعد قبل ما تفتح الناتج الطويل بتاع [[list ruleset]].`,
            R`[[-V]] بيطبع نسخة [[iptables]]. لو جنبها [[(nf_tables)]] يبقى أمر [[iptables]] مجرد واجهة بتكتب قواعدها جوه nftables، ولو [[(legacy)]] يبقى النظام القديم المنفصل. ده بيفرق لأن النوعين مش بيشوفوا قواعد بعض بنفس الطريقة.`,
            R`[[-L]] (list) يعرض القواعد، و [[-n]] (numeric) بالأرقام من غير ما يدوّر على أسامي الأجهزة (أسرع)، و [[-v]] (verbose) يضيف عدّادات الـ packets والبايتات والكروت. القواعد اللي اتكتبت بـ [[nft]] مباشرة في جداول تانية مش هتظهر هنا، فمتعتمدش عليه لوحده.`,
            R`[[cat > myfw.nft]] بيكتب في الملف ده (ويمسح القديم)، و [[<<'EOF']] بداية heredoc: كل السطور اللي بعده لحد سطر [[EOF]] هي اللي هتتكتب. علامات التنصيص حوالين [[EOF]] بتمنع الشيل يغيّر أي [[$]] جوه الكلام، فالملف يتكتب زي ما هو بالظبط.`,
            R`[[table inet myfw]] لوحده بيعمل الجدول لو مش موجود، ومبيعملش error لو موجود. ده تمهيد للسطر اللي جاي.`,
            R`بيمسح الجدول بتاعنا بكل قواعده. السطرين مع بعض حيلة: [[delete]] لوحده كان هيعمل error أول مرة لأن الجدول مش موجود، والإنشاء قبله بيمنع ده. والنتيجة إن كل مرة تطبّق الملف بيبدأ من الصفر بدل ما القواعد تتكرر فوق بعض، ومن غير ما نلمس جداول Docker أو غيره.`,
            R`بداية تعريف الجدول. [[inet]] يعني الجدول ده بيمسك IPv4 و IPv6 مع بعض بدل ما تكتب القواعد مرتين، و [[myfw]] اسم احنا اخترناه.`,
            R`بداية chain اسمها [[input]]. الاسم ده من عندنا؛ اللي بيخليها فعلًا للـ packets الداخلة هو السطر اللي بعده.`,
            R`[[type filter]] يعني الـ chain دي بتقبل أو ترمي، و [[hook input]] بيعلّقها على الـ packets الداخلة للجهاز نفسه، و [[priority 0]] ترتيبها وسط أي chains تانية على نفس الـ hook. و [[policy drop]] أهم حتة: أي packet مطابقتش قاعدة من اللي تحت هتترمي، عشان كده القواعد اللي جاية لازم تكون صح وإلا هتقفل على نفسك.`,
            R`[[ct]] (conntrack) بيعرف كل packet تبع أنهي اتصال. القاعدة دي بتقبل الردود على اتصالات الجهاز هو اللي بدأها ([[established]]) واللي مرتبطة بيها ([[related]]). من غيرها، [[policy drop]] هيرمي ردود [[apt]] و [[curl]] والسيرفر مش هيعرف ينزّل حاجة.`,
            R`[[invalid]] packets الـ conntrack مش قادر يربطها بأي اتصال صحيح (بايظة أو جاية في وقت غلط)، فبنرميها بدري قبل ما توصل لأي قاعدة قبول.`,
            R`[[iif]] (input interface) [[lo]] يعني اللي الجهاز بيبعته لنفسه، زي تطبيق بيكلّم داتابيز على [[127.0.0.1]]. من غيرها الخدمات اللي على نفس الجهاز هتبطّل تكلّم بعض.`,
            R`[[meta l4proto]] نوع البروتوكول، و [[{ }]] مجموعة فيها الاتنين: [[icmp]] (الـ ping بتاع IPv4) و [[ipv6-icmp]]. التانية مهمة جدًا لأن IPv6 مبيشتغلش من غيرها أصلًا (الأجهزة بتلاقي بعض بيها).`,
            R`[[tcp dport 22]] الـ packets اللي رايحة لبورت 22 (SSH) على الجهاز، و [[counter]] بيعدّها فتشوف في [[list]] إن القاعدة بتشتغل، و [[accept]] اقبلها. لو نسيت السطر ده، أول ما تطبّق هتتقفل برّه السيرفر.`,
            R`نفس الفكرة لـ 80 (HTTP) و 443 (HTTPS)، و [[{ 80, 443 }]] مجموعة بورتات في قاعدة واحدة بدل قاعدتين. أي بورت تاني (زي داتابيز) هيترمي بالـ policy.`,
            R`بيقفل الـ chain [[input]].`,
            R`بيقفل الجدول [[myfw]].`,
            R`نهاية الـ heredoc: [[cat]] بيبطّل يكتب هنا. لازم تكون لوحدها في أول السطر من غير مسافات، وإلا الشيل هيفضل مستني ويعتبر كل اللي بعدها جزء من الملف.`,
            R`[[-f]] (file) بيقرا القواعد من الملف، و [[-c]] (check) بيفحصها بس من غير ما يطبّقها. لو فيه غلطة كتابة هيقولك على السطر، والـ firewall الشغال مش بيتلمس.`,
            R`زرار الرجوع: [[sudo sh -c]] بيشغّل الكلام اللي بين علامات التنصيص كـ root، فيستنى ١٢٠ ثانية وبعدين يمسح جدولنا ويرجّع الجهاز زي ما كان. و [[&]] بيشغّله في الخلفية فترجعلك الترمنال. لو القواعد قفلت عليك SSH، استنى دقيقتين وهتدخل تاني.`,
            R`[[-f]] بيطبّق الملف كله مرة واحدة (atomic): يا كله يتطبق يا مفيش حاجة تتغير لو فيه سطر غلط، فمفيش لحظة يبقى فيها الـ firewall نص متطبق.`,
            R`بيعرض جدولنا زي ما الكيرنل شايفه دلوقتي، ومعاه أرقام الـ [[counter]] جنب قواعد 22 و 80 و 443، فتشوف إن الـ packets بتعدي فعلًا.`,
            R`[[%1]] يعني أول job في الخلفية في الشيل ده، وهو زرار الرجوع، و [[kill]] بيلغيه فالجدول يفضل. اعملها بس بعد ما تفتح اتصال SSH جديد وتتأكد إنه دخل؛ الاتصال القديم مش دليل لأنه بيعدّي بقاعدة [[established]].`
          ],
          sol: R`ناتج حقيقي من container أوبونتو 24.04 بـ [[--privileged]] على شبكة Docker: [[iptables -V]] طبع [[iptables v1.8.10 (nf_tables)]]. و [[nft list ruleset]] قبل أي حاجة كان فيه جدول Docker للـ DNS الداخلي: [[table ip nat {]] وجواه [[chain DOCKER_OUTPUT]] و [[dnat to 127.0.0.11:54652]]، ومعاه [[# Warning: table ip nat is managed by iptables-nft, do not touch!]].

[[nft -c -f]] مطبعش حاجة (سليم). وبعد التطبيق، من container تاني على نفس الشبكة: [[nc -zv 172.30.0.30 22]] طبع [[Connection to 172.30.0.30 22 port [tcp/ssh] succeeded!]]، و 8080: [[nc: connect to 172.30.0.30 port 8080 (tcp) timed out: Operation now in progress]] (drop يعني مفيش رد خالص، مش رفض). والـ counter بقى [[tcp dport 22 counter packets 1 bytes 60 accept]]، و [[curl https://example.com]] من نفس الجهاز اشتغل بسبب [[established,related]]. وفي نفس الوقت [[iptables -L]] كان فاضي: [[Chain INPUT (policy ACCEPT 0 packets, 0 bytes)]].

وجربت زرار الرجوع: الجدول اتمسح لوحده بعد المدة، ومع [[kill %1]] فضل. ولما شغّلت ufw، [[nft list tables]] بقى فيه [[table ip filter]] و [[table ip6 filter]]، و [[iptables -L INPUT]] بقى [[policy DROP]] وفيه chains زي [[ufw-before-input]]، وقاعدة [[ufw allow 22/tcp]] ظهرت في [[chain ufw-user-input]] كـ [[tcp dport 22 counter packets 0 bytes 0 accept]].`,
          ref: [
            { t: R`nft(8)`, url: "https://www.netfilter.org/projects/nftables/manpage.html" },
            { t: R`nftables wiki: Simple ruleset for a server`, url: "https://wiki.nftables.org/wiki-nftables/index.php/Simple_ruleset_for_a_server" },
            { t: R`iptables(8)`, url: "https://man7.org/linux/man-pages/man8/iptables.8.html" },
          ],
          pre: [
            "bash/nc",
            "bash/ss / lsof",
            "bash/sudo",
          ],
        }
      ]
    }
]);
