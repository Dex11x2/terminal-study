// تكملة تاب diag: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/diag/01.js (شرح حقول الدرس في أوله)
MORE("diag", [
    {
      t: "قضايا ويندوز والشبكة",
      l: 3,
      time: R`حوالي ٥ ساعات (كل قضية ساعة بالمعمل)`,
      goal: [
        R`تفرّق بين «اشتغلت مرة» و «شغّالة»: الكاش ممكن يخبّي ديدلوك، والفحص ممكن يختبر طريق غير اللي الترافيك ماشي فيه.`,
        R`تكتشف ديدلوك DNS (النفق محتاج يحل اسم السيرفر عن طريق النفق نفسه) وتصلّحه بترتيب الخطوات مش بملف hosts.`,
        R`تكتب فحص صحة بيختبر الطريق الحقيقي، ومبيقطعش اتصال البيانات بتعدّي فيه.`,
        R`تمنع بروسس ابن يفضل عايش بعد ما الأب يموت، و routes تفضل بعد restart، بـ ٣ طبقات (الابن يموت مع الأب، وتنظيف عند القفل، وملف تراجع).`,
        R`لما سكربت يقع على سطر متأخر ([[Invalid URL]] عند WebSocket)، ترجع لأول قيمة غلط وتفحص كل خطوة لوحدها، وتقرا كود خروج البرنامج اللي شغّلته، وتدّيه مسارات كاملة.`,
        R`تمسك نسختين من نفس البرنامج شغّالين فوق بعض (بعد صحيان الجهاز) من اللوج وأحداث ويندوز، وتمنعها بـ mutex أو lock.`,
        R`تعرف ليه سقف ذاكرة أقل من الاستهلاك الحقيقي بيحوّل الرام لـ CPU، وتدوّر على مصدر الاستهلاك بدل السقف.`,
      ],
      use: {
        net: R`القضايا دي بتستخدم دروس [[routing]] و [[dns]] و [[tun]] من تاب net، ووحدة «حالات النفق على ويندوز» هناك (حلقة التضخيم، و SNI واسم الشهادة).`,
        work: R`أي برنامج بيغيّر حاجة في النظام (routes، أو جدار، أو خدمة) هيقابل نفس الأسئلة: ترتيب الخطوات، والتنظيف لو اتقفل غصب، ونسخة واحدة بس، وفحص صحة صادق.`,
        prog: R`الحلول هنا كود: ترتيب init، و Job Object أو pdeathsig، و trap، و mutex، وفحص بيقرا عدّادات. مش «إعادة تشغيل الجهاز».`,
      },
      lab: R`docker run -d --name diagcases --privileged ubuntu:24.04 sleep 7200
docker exec diagcases bash -c "apt-get update -qq && apt-get install -y -qq python3 curl iproute2 iptables dnsmasq-base dnsutils openssl procps >/dev/null"
docker exec -it diagcases bash`,
      projects: [
        { lvl: 'صغير', t: R`[[resolve-first.sh]]: حل الاسم قبل ما تلمس الجدول`, what: R`سكربت بياخد اسم سيرفر، ويحلّه (IPv4) **قبل** أي تغيير، ويرفض لو الحل فشل أو رجّع IP من [[10.66.0.0/24]] أو [[127.0.0.0/8]]، ويطبع الـ IP وسطر [[ip route add <ip>/32 via <gw>]] جاهز. من قضية «ديدلوك الـ DNS».`, done: R`على معمل الدرس بيطبع [[203.0.113.9]] والسطر صح قبل الـ routes، وبعد [[/1+/1]] والكاش فاضي بيرفض في أقل من ٥ ثواني برسالة واضحة (مش بيستنى ٢٠ ثانية)، واسم مش موجود كود خروج 2.` },
        { lvl: 'صغير', t: R`[[who-owns.ps1]]: البروسس ده ابن مين؟`, what: R`سكربت قراية بس بياخد اسم برنامج، ولكل نسخة شغّالة يطبع: الـ PID، والـ [[ParentProcessId]]، وهل الأب لسه عايش، و [[StartTime]]، و [[CommandLine]]. ويعلّم [[ORPHAN]] لو الأب مات. من قضية «عملية يتيمة و routes».`, done: R`مع معمل [[ping -t]] اللي في الدرس بيطلع [[ORPHAN]] بعد ما الأب يتقفل، ومن غيره بيطلع سطر سليم، واسم برنامج مش شغّال بيقول [[not running]] من غير خطأ أحمر.` },
        { lvl: 'متوسط', t: R`[[tunnel-check.sh]] بتقرير`, what: R`فحص النفق اللي في القضية، بس بيكتب كل جولة في لوج بالوقت، ويطلع في الآخر سطر [[tunnel checks: N, answered A, vouched by traffic V, failed F]]، ويقبل [[--expect]] و [[--if]] و [[--rounds]]، ونسخة PowerShell بتقرا [[Get-NetAdapterStatistics]].`, done: R`على المعمل: سليم = كله answered، ومع قفل سيرفر الفحص وتنزيل شغّال = vouched، ومع قطع النفق = ٣ failed وسطر [[reconnect]]، والأرقام في السطر الأخير بتطابق اللوج.` },
        { lvl: 'متوسط', t: R`[[single.ps1]]: نسخة واحدة لأي سكربت`, what: R`دالة [[Use-SingleInstance -Name <x> -DataDir <dir>]] بتعمل mutex اسمه مشتق من hash فولدر البيانات، وترجع false لو فيه نسخة تانية وتكتب رقمها في لوج، و [[Remove-SingleInstance]] في [[finally]]. من قضية «نسختين بعد الصحيان».`, done: R`تشغيل سكربتين بنفس الفولدر ورا بعض بـ ٥ ملي ثانية: واحد بس بيكمّل والتاني كود 3، وبفولدرين مختلفين الاتنين بيكمّلوا، ولو النسخة الأولى اتقفلت غصب (Stop-Process) التانية بتاخد الـ mutex (AbandonedMutex) من غير ما تعلّق.` },
        { lvl: 'كبير', t: R`[[netsession]]: جلسة شبكة بتنضّف وراها مهما حصل`, what: R`أداة (bash على لينكس بالـ namespaces، والتصميم مكتوب لويندوز) بتعمل: lock لنسخة واحدة، وحل اسم السيرفر الأول، وكل تغيير (route أو عنوان أو قاعدة جدار) يتكتب أمر تراجعه في ملف حالة **قبل** ما يتنفّذ، والابن بيموت مع الأب ([[setpriv --pdeathsig]])، و [[trap]] على EXIT و HUP و INT و TERM، وأمر [[cleanup]] بيقرا ملف الحالة ويتراجع بالعكس، وفحص صحة بيختبر الطريق الحقيقي. ولوج فيه رقم البروسس في كل سطر. بيجمع كل قضايا الوحدة.`, done: R`في المعمل: [[kill -9]] للأب ← الابن يموت والـ routes تختفي في أقل من ثانية. [[kill -HUP]] ← سطور [[undo:]] بالعكس. تشغيل نسختين ← التانية كود 3. تشغيل بعد قفل غصب ← بينضّف البقايا الأول. و [[ip route]] و [[ip netns list]] بعد كل سيناريو زي ما كانوا قبل.`, ext: R`زوّد على ويندوز: Job Object بـ [[JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE]] و [[SetConsoleCtrlHandler]] (من الوثائق)، و routes بـ [[store=active]] بس، وتقرير تشخيص فيه سطر [[processes:]] بكل نسخة شغّالة.` },
        { lvl: 'كبير', t: R`[[mem-probe]]: الرام راحت فين؟`, what: R`أداة بتشغّل برنامج Go (أو بتتوصل ببرنامج شغّال فيه [[net/http/pprof]]) وتقيس كل ثانية: الـ heap الحي، وعدد مرات الـ GC، والـ CPU%، والشغل المنجز، مرة من غير سقف ومرة بـ [[GOMEMLIMIT]] بقيم مختلفة، وتطلع جدول بيوري النقطة اللي السقف بيبدأ يحوّل فيها الرام لـ CPU. من قضية «GOMEMLIMIT والـ CPU».`, done: R`على برنامج المعمل: الجدول بيوري إن أي سقف أقل من الـ live heap (400MB) بيضرب الـ GC في أكتر من ١٠٠ والشغل بيقع أكتر من ١٠ مرات، وسقف أعلى منه مبيغيّرش حاجة تقريبًا، والقياس بيتعاد بنفس النتيجة ±١٠٪.`, ext: R`زوّد profile للـ heap ([[go tool pprof -top]]) يطلع أكبر ٥ أماكن بتحجز، وجرّبه على برنامج فيه جدول كبير زي [[geoip.dat]] وشوف الفرق لما تحمّل الجزء اللي محتاجه بس.` },
        { lvl: 'فكرة', t: R`كتالوج «اشتغلت مرة»`, what: R`كل مرة حاجة تشتغل مرة وتقع بعدها (أو العكس)، اكتبها: الكاش اللي كان مخبّيها (DNS، أو build cache، أو session، أو browser cache)، وإزاي اتأكدت إنه الكاش (أمر يفضّيه)، وإزاي تعيد الحالة «من الصفر» في المعمل. انت اللي بتختار الشكل.`, done: R`فيه ٣ حالات على الأقل، كل واحدة فيها أمر بيفضّي الكاش وأمر بيثبت إن المشكلة رجعت بعده، وحد غيرك قدر يعيد واحدة منهم.`, ext: R`حوّلها لاختبار «cold start» بيتشغّل قبل أي release: كل الكاشات فاضية، وأول تشغيل لازم ينجح.` },
      ],
      n: R`خمس قضايا من أداة VPN على ويندوز، وقضية سكربت سكرين شوت بـ Chrome headless، كل واحدة: العَرَض، والفحوصات بالترتيب وليه، والسبب بدليل، والحل، والبدايل اللي اترفضت، والتأكيد، والمنع. اتعادت في كونتينر [[--privileged]] بـ network namespaces، وأوامر ويندوز اللي بتقرا بس اتشغّلت فعلًا، واللي بتغيّر شبكة ويندوز مكتوبة من وثائق Microsoft ومتعلّمة كده`,
      items: [
        {
          cmd: "ديدلوك الـ DNS",
          title: R`النفق «متصل» وصفر بيانات: الـ proxy محتاج يحل اسم السيرفر، والـ DNS بقى رايح للنفق اللي لسه مقامش`,
          learn: R`تعرف ليه أول جلسة اشتغلت والباقي لأ (الاسم كان في الكاش)، وتثبت الديدلوك بـ [[ip route get]] لعنوان الـ DNS، وتصلّحه بإنك تحل الاسم **قبل** أي route وتدّي الـ proxy الـ IP، مع إبقاء اسم الـ SNI والشهادة.`,
          out: R`[[by IP, SNI+cert=vpn.example: 200]] حتى والكاش فاضي، و [[ip route get 203.0.113.9]] من الكارت الحقيقي.`,
          desc: R`أول جلسة بالأداة اشتغلت (9 Mbps). آخر ٣ جلسات: الـ routes اتركّبت (كل أمر رجّع [[-> 0]])، والأداة كتبت [[connected]]، وصفر بيانات.

الفحوصات بالترتيب: الـ routes سليمة؟ آه. الكروت؟ سليمة. IPv6؟ مش السبب. DNS: [[nslookup vpn.example]] والنفق شغّال مبيردش، و [[nslookup vpn.example 8.8.8.8]] نفس الحكاية، وبعد الفصل [[Resolve-DnsName vpn.example]] بيرد على طول.

التفسير: الـ proxy بيحتاج يحل [[vpn.example]] عشان يتصل بالسيرفر. بعد [[/1+/1]] أي سؤال DNS (لـ DNS المزوّد) بيروح **للنفق**، والنفق مستني الـ proxy يتصل، والـ proxy مستني الـ DNS. ديدلوك. وأول جلسة اشتغلت لأن الاسم كان في **DNS cache** فماحتاجش يسأل. (وجلسات تانية كانت مخبّية تحت حلقة الـ multicast في تاب net، ولما اتصلّحت ظهر ده.)

الحل: **حل الاسم قبل ما تغيّر أي route**، وركّب [[/32]] للـ IP ده من الكارت الحقيقي، وادّي الـ proxy الـ IP مباشرة (في الأداة: [[ServerAddressOverride]])، مع إبقاء الـ SNI واسم الشهادة [[vpn.example]]. الدرس العام: «اشتغلت مرة» ممكن يكون كاش.`,
          example: R`nslookup vpn.example
Resolve-DnsName vpn.example -Server 192.0.2.1 -QuickTimeout
ip route get 198.51.100.53
getent hosts vpn.example
IP=$(getent ahostsv4 vpn.example | awk 'NR==1{print $1}')
ip route add $IP/32 via 192.168.1.1 dev wifi0
curl -sS -m 8 --cacert ca.pem --resolve vpn.example:443:$IP https://vpn.example/ -o /dev/null -w "%{http_code}\n"`,
          lines: [
            R`على ويندوز: اسأل الـ DNS الافتراضي عن اسم السيرفر. والنفق شغّال بيعلّق ويقول [[DNS request timed out.]] و [[timeout was 2 seconds.]] (جرّبناها على DNS مش واصل: [[nslookup example.com 192.0.2.1]])، ومن غيره بيرد. (على اسم مش موجود أصلًا بيرد بسرعة: [[*** UnKnown can't find vpn.example: Non-existent domain]]، وده فرق مهم: «مش موجود» غير «مفيش رد».)`,
            R`على ويندوز: نفس السؤال لسيرفر DNS مش بيرد ([[192.0.2.1]] عنوان توثيق مفيش وراه حاجة)، و [[-QuickTimeout]] ميستناش كتير. ده شكل الرسالة لما الـ DNS مش واصل: [[This operation returned because the timeout period expired.]].`,
            R`في المعمل: سؤال DNS لـ [[198.51.100.53]] (DNS المزوّد) هيطلع منين؟ قبل النفق [[dev wifi0]]، وبعد [[/1+/1]] [[dev vpnlab0]]. ده الديدلوك في سطر.`,
            R`[[getent hosts]] بيحل الاسم بنفس طريقة البرامج (ملف hosts ثم DNS حسب [[nsswitch.conf]]). لو الاسم في الكاش المحلي بيرد فورًا حتى والـ DNS مقطوع.`,
            R`الحل الأول: احفظ الـ IP في متغير **قبل** أي route. [[ahostsv4]] IPv4 بس، و [[awk 'NR==1{print $1}']] أول عمود من أول سطر.`,
            R`ثبّت طريق السيرفر من الكارت الحقيقي بـ [[/32]]، فلما [[/1+/1]] تتركّب، الاتصال بالسيرفر نفسه ميدخلش النفق.`,
            R`اتصل بالـ IP واحتفظ بالاسم: [[--resolve vpn.example:443:$IP]] بيقول لـ curl «الاسم ده = الـ IP ده» من غير DNS، فالـ SNI والتحقق من الشهادة بيفضلوا [[vpn.example]]. ده نفس اللي [[ServerAddressOverride]] بيعمله في الأداة.`,
          ],
          try: R`ابني المعمل: namespace [[dl]] (الجهاز) و [[isp]] (المزوّد، عليه dnsmasq بيعرف [[vpn.example]] وسيرفر TLS على [[203.0.113.9:443]])، وكاش محلي dnsmasq على [[127.0.0.1]]. حل الاسم، وركّب [[/1+/1]] لكارت [[vpnlab0]] مفيش حد بيرد وراه، وحل تاني (هيرد من الكاش)، وبعدين اعمل restart للكاش وحل تالت مرة. وبعدين طبّق الحل بالترتيب الصح.`,
          teach: R`## العَرَض

- الجلسة الأولى بالأداة: اشتغلت، 9 Mbps.
- آخر ٣ جلسات: كل أوامر الـ routes رجّعت [[-> 0]] (نجحت)، والأداة كتبت [[connected]]، والكارت موجود، و **صفر بيانات**.
- ومحدش غيّر حاجة في الإعداد بين الأولى والباقي.

---

## الفحوصات بالترتيب، وليه

| الترتيب | السؤال | الأمر | النتيجة |
|---|---|---|---|
| ١ | الـ routes اتركّبت؟ | [[route print -4]] | [[0.0.0.0/1]] و [[128.0.0.0/1]] على [[vpnlab0]]، و [[/32]] للسيرفر... **لأ، مفيش [[/32]]** |
| ٢ | الكروت سليمة؟ | [[Get-NetAdapter]] و [[ipconfig]] | [[vpnlab0]] Up وعليه عنوان |
| ٣ | IPv6 بيلخبط؟ | [[curl -6]] | مفيش IPv6، مش السبب |
| ٤ | DNS؟ | [[nslookup vpn.example]] والنفق شغّال | بيعلّق |
| ٥ | DNS تاني؟ | [[nslookup vpn.example 8.8.8.8]] | بيعلّق برضه |
| ٦ | ومن غير النفق؟ | [[Resolve-DnsName vpn.example]] بعد الفصل | بيرد على طول |

ليه الترتيب ده؟ ١ و ٢ ثانية وبيغطّوا أشهر سبب. ٣ عشان IPv6 كان مشكلة في جلسة قبلها. ٤ و ٥ و ٦ مع بعض بيقولوا: الـ DNS شغّال، بس **مش من جوه النفق**. وغياب [[/32]] في ١ كان أول خيط: الأداة مكانتش لاقية IP تحطه.

---

## المعمل

كونتينر [[ubuntu:24.04]] بـ [[--privileged]] (dnsmasq 2.91 و curl 8.5.0 و OpenSSL 3.0.13):

~~~text
   dl (الجهاز)                          isp (المزوّد)
   127.0.0.1  كاش DNS (dnsmasq)         198.51.100.53  DNS المزوّد: vpn.example = 203.0.113.9
   wifi0 192.168.1.20 ─────────────── lan0 192.168.1.1
   vpnlab0 10.66.0.2 (برنامج بيقرا ومبيردش)   203.0.113.9:443  سيرفر TLS بشهادة vpn.example
~~~

~~~bash
ip netns add dl; ip netns add isp
C(){ ip netns exec dl "$@"; }; S(){ ip netns exec isp "$@"; }
ip link add wifi0 netns dl type veth peer name lan0 netns isp
C ip addr add 192.168.1.20/24 dev wifi0; S ip addr add 192.168.1.1/24 dev lan0
S ip addr add 198.51.100.53/32 dev lo
C ip route add default via 192.168.1.1
S dnsmasq --no-resolv --no-hosts --listen-address=198.51.100.53 --bind-interfaces --address=/vpn.example/203.0.113.9 --local-ttl=300
mkdir -p /etc/netns/dl; echo "nameserver 127.0.0.1" > /etc/netns/dl/resolv.conf
C dnsmasq --no-resolv --no-hosts --listen-address=127.0.0.1 --bind-interfaces --server=198.51.100.53 --cache-size=100
C ip tuntap add dev vpnlab0 mode tun; C ip addr add 10.66.0.2/24 dev vpnlab0; C ip link set vpnlab0 up
~~~

(وكمان [[ip link set ... up]] للكروت و [[lo]]، وبرنامج Python صغير بيفتح [[vpnlab0]] ويقرا ويرمي: يعني الكارت «متصل» بس مفيش حد بيوصّل للسيرفر.)

| الحتة | ليه |
|---|---|
| [[--address=/vpn.example/203.0.113.9]] | DNS المزوّد بيعرف اسم السيرفر |
| [[--local-ttl=300]] | الإجابة صالحة ٥ دقايق، فالكاش يحتفظ بيها |
| [[/etc/netns/dl/resolv.conf]] | [[ip netns exec dl]] بيعمل bind للملف ده مكان [[/etc/resolv.conf]]: الجهاز بيسأل الكاش المحلي (زي خدمة DNS Client في ويندوز) |
| [[--server=198.51.100.53]] | الكاش لما ميلاقيش، بيسأل المزوّد |

---

## ١. الجلسة الأولى، والتانية، و «الكاش راح»

~~~bash
C getent hosts vpn.example
C ip route add 0.0.0.0/1 via 10.66.0.1 dev vpnlab0
C ip route add 128.0.0.0/1 via 10.66.0.1 dev vpnlab0
C getent hosts vpn.example
kill $(cat /run/dns-cache.pid); cache_start
C getent hosts vpn.example; echo "getent exit=$? after ...s"
~~~

~~~text الناتج
== session 1: name not cached yet, resolve, then routes
203.0.113.9     vpn.example
== session 2: routes up, name still in cache
203.0.113.9     vpn.example
== cache gone (restart / TTL / reboot)
getent exit=2 after 20s
;; communications error to 198.51.100.53#53: timed out
;; no servers could be reached
198.51.100.53 via 10.66.0.1 dev vpnlab0 src 10.66.0.2 uid 0
    cache
~~~

- الجلسة الأولى: الاسم اتحل **قبل** الـ routes (أو كان في الكاش)، فاشتغلت.
- التانية: الـ routes راكبة، بس الاسم في الكاش: اشتغلت برضه. ده «اشتغلت مرة».
- بعد ما الكاش يروح (restart، أو الـ TTL خلص، أو الجهاز اتقفل): [[getent]] استنى ٢٠ ثانية وفشل ([[exit=2]] = مش لاقي)، و [[dig]] قال [[no servers could be reached]].
- السطر الأخير هو الدليل: سؤال DNS لـ [[198.51.100.53]] بيطلع **[[dev vpnlab0]]**. الـ DNS بقى محتاج النفق، والنفق محتاج الـ DNS.

وعلى ويندوز: [[ipconfig /displaydns]] بيعرض الكاش، بس على ويندوز ١١ الحديث من نافذة عادية رد [[The requested operation requires elevation.]] (محتاج أدمن). و [[Resolve-DnsName]] على DNS مش واصل:

~~~text Resolve-DnsName example.com -Server 192.0.2.1 -QuickTimeout
Resolve-DnsName: example.com : This operation returned because the timeout period expired.
~~~

وده مختلف عن اسم مش موجود:

~~~text Resolve-DnsName vpn.example / nslookup vpn.example
Resolve-DnsName: vpn.example : DNS name does not exist.
*** UnKnown can't find vpn.example: Non-existent domain
~~~

**timeout** = محدش رد (طريق مقطوع، زي الديدلوك). **does not exist** = رد وقال مفيش. لو بتشوف الأولى للسيرفر بتاعك والنفق شغّال، شك في الديدلوك على طول.

---

## ٢. الحل: حل الأول، وثبّت، وبعدين النفق

~~~bash
C ip route del 0.0.0.0/1; C ip route del 128.0.0.0/1
IP=$(C getent ahostsv4 vpn.example | awk 'NR==1{print $1}'); echo "resolved before routes: $IP"
C ip route add $IP/32 via 192.168.1.1 dev wifi0
C ip route add 0.0.0.0/1 via 10.66.0.1 dev vpnlab0; C ip route add 128.0.0.0/1 via 10.66.0.1 dev vpnlab0
C ip route get $IP
kill $(cat /run/dns-cache.pid)
C curl -sS -m 8 --cacert ca.pem --resolve vpn.example:443:$IP https://vpn.example/ -o /dev/null -w "by IP, SNI+cert=vpn.example: %{http_code}\n"
~~~

~~~text الناتج
resolved before routes: 203.0.113.9
203.0.113.9 via 192.168.1.1 dev wifi0 src 192.168.1.20 uid 0
by IP, SNI+cert=vpn.example: 200
~~~

حتى بعد ما قتلنا الكاش خالص، الاتصال نجح: مبقاش فيه سؤال DNS في الطريق.

### ليه نحتفظ بالاسم في الـ SNI والشهادة؟

~~~text C curl -sS -m 8 --cacert ca.pem https://203.0.113.9/
curl: (60) SSL: no alternative certificate subject name matches target host name '203.0.113.9'
~~~

لو بدّلت الاسم بالـ IP **في كل حتة**، التحقق من الشهادة بيفشل (الشهادة لـ [[vpn.example]] مش للـ IP). فالـ IP للاتصال بس، والاسم للـ SNI والتحقق (درس «SNI واسم الشهادة» في تاب net). في الأداة ده حقل [[ServerAddressOverride]]: العنوان اللي هيتصل بيه، والباقي زي ما هو.

### الترتيب في الأداة

1. حل [[vpn.example]] (DNS عادي، والنفق لسه مقامش).
2. لو فشل: وقّف، ومتلمسش الـ routes.
3. [[/32]] للـ IP من الكارت الحقيقي ([[route add]] بـ [[store=active]] على ويندوز: قضية «عملية يتيمة و routes»).
4. ابدأ الـ proxy بالـ IP ([[ServerAddressOverride]]) والـ SNI بالاسم.
5. وبعدين [[/1+/1]].

---

## ٣. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تحط [[vpn.example]] في ملف [[hosts]] | بيتنسى، ولما السيرفر يغيّر IP الأداة تتصل بعنوان قديم من غير ما تعرف، والملف ده محتاج أدمن ومشترك مع كل البرامج |
| route لـ DNS المزوّد من برّه النفق | كل أسئلة DNS بتاعة الجهاز تطلع برّه النفق = تسريب (درس [[leak_protection]]) |
| تكتب IP السيرفر ثابت في الإعداد | بيشتغل لحد ما السيرفر يتنقل. الحل الأول بيحل الاسم كل مرة قبل النفق |
| تزوّد timeout الـ DNS | الديدلوك مش بطء: مفيش رد هييجي مهما استنيت |
| «مسح الكاش» كعلاج | ده اللي **بيكشف** المشكلة، مش اللي بيعالجها |

---

## ٤. اتأكد، ومتتكررش

- **اختبار cold start:** فضّي الكاش ([[ipconfig /flushdns]] على ويندوز، بيغيّر حالة الكاش فشغّله بإيدك وانت فاهم، أو restart الكاش في المعمل) وبعدين وصّل. لازم يشتغل من أول مرة.
- **اختبار على الإعداد اللي الـ proxy بيبدأ بيه:** العنوان فيه IP مش اسم ([[grep -E '"address": "[0-9.]+"']])، والـ SNI فيه الاسم.
- **سطر في اللوج:** [[resolved vpn.example -> 203.0.113.9 before routes]]. لو مش موجود، الترتيب باظ.
- **الدرس العام:** أي «اشتغلت مرة وبعدين لأ» اسأل: إيه الكاش اللي كان مخبّيها؟ (DNS، و build cache، و session، و ARP).`,
          deep: {
            why: R`الـ VPN بيغيّر الطريق لكل حاجة، والـ DNS «حاجة». فلو الأداة محتاجة DNS عشان تقوم، وطريق الـ DNS بيعدّي منها، يبقى فيه حلقة اعتماد. وأي كاش (DNS Client في ويندوز، أو dnsmasq، أو الكاش جوه البرنامج نفسه) بيكسر الحلقة مؤقتًا، فبتظهر بعد ساعات أو بعد restart، وده اللي بيخليها صعبة: «كانت شغّالة».`,
            how: R`البرنامج بيحل الاسم بـ getaddrinfo، اللي بيسأل الـ resolver المحلي (DNS Client على ويندوز، أو [[127.0.0.53]] أو dnsmasq على لينكس)، واللي لو مالقاش في الكاش بيبعت UDP لـ DNS المزوّد. الباكت دي بتمشي على جدول التوجيه زي أي باكت: بعد [[/1+/1]] بتروح [[vpnlab0]]. والكارت متصل ببرنامج مستني يتصل بالسيرفر، فالباكت بتترمي. و [[getent]] بيحاول كذا مرة على كل nameserver (timeout × attempts) فطلعت ٢٠ ثانية. و [[--resolve host:port:ip]] في curl بيحط إجابة في كاش curl الداخلي، فمبيسألش DNS خالص بس بيستخدم الاسم في الـ SNI و Host والتحقق.`,
            when: R`أي أداة نفق أو VPN أو proxy بيركّب routes وبيتصل بسيرفر **باسم**. وأي «VPN متصل وصفر بيانات». وأي سيستم فيه خدمة محتاجة DNS عشان تقوم والـ DNS نفسه وراها (DNS على VM والـ VM محتاج DNS يقوم، أو service mesh). وأي «اشتغل أول مرة بس».`,
            mistakes: R`تفتكر إن «اشتغلت مرة» يعني الإعداد سليم. وتمسح الكاش وتعتبر ده الحل لأنه «أحيانًا بيصلّح» (هو بيأجّل). وتحط الاسم في hosts وتنسى. وتبدّل الاسم بالـ IP في كل حتة فالشهادة تفشل وتقفل التحقق. وتعمل route للـ DNS برّه النفق فتسرّب كل الأسامي. وتخلط [[timed out]] بـ [[does not exist]]. وفي المعمل: تسأل الـ DNS بـ [[dig]] بدل [[getent]] وتنسى إن [[dig]] مبيعدّيش على الكاش المحلي لو اديته سيرفر.`
          },
          sol: R`المعمل: قبل الـ routes [[getent hosts vpn.example]] = [[203.0.113.9]]. بعد [[/1+/1]] والاسم في الكاش: نفس الإجابة. بعد restart الكاش: [[getent exit=2 after 20s]]، و [[dig +time=2 +tries=1 @198.51.100.53]] طبع [[;; communications error to 198.51.100.53#53: timed out]] و [[;; no servers could be reached]]، و [[ip route get 198.51.100.53]] = [[via 10.66.0.1 dev vpnlab0]]، و [[curl https://vpn.example/]] = [[curl: (28) Resolving timed out after 8000 milliseconds]]. بعد الترتيب الصح: [[resolved before routes: 203.0.113.9]] و [[203.0.113.9 via 192.168.1.1 dev wifi0]] و [[by IP, SNI+cert=vpn.example: 200]] والكاش ميت، و [[curl https://203.0.113.9/]] = [[(60) SSL: no alternative certificate subject name matches target host name '203.0.113.9']].

ويندوز 11 (قراية بس): [[Resolve-DnsName vpn.example]] = [[DNS name does not exist.]]، و [[-Server 192.0.2.1 -QuickTimeout]] = [[This operation returned because the timeout period expired.]]، و [[nslookup]] = [[*** UnKnown can't find vpn.example: Non-existent domain]]، و [[ipconfig /displaydns]] = [[The requested operation requires elevation.]]. [[ServerAddressOverride]] حقل في الأداة الأصلية، و [[ipconfig /flushdns]] من وثائق Microsoft ومتشغّلش.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: إيه الفرق بين [[timed out]] و [[DNS name does not exist]]؟ ولو شفت الأولى لاسم السيرفر بتاعك والنفق شغّال، أول أمر تكتبه إيه؟`, done: R`الأولى محدش رد (طريق مقطوع)، والتانية رد وقال مفيش. وأول أمر [[ip route get <عنوان DNS>]] (أو [[Find-NetRoute -RemoteIPAddress]] على ويندوز) عشان تشوف سؤال الـ DNS طالع من أنهي كارت.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في المعمل وانت جوه الديدلوك، توقّع ناتج: [[getent hosts vpn.example]] و [[getent hosts localhost]] و [[curl -sS -m 5 --resolve vpn.example:443:203.0.113.9 --cacert ca.pem https://vpn.example/ -o /dev/null -w '%{http_code}']] (من غير [[/32]]). وبعدين جرّب.`, done: R`الأول يعلّق ويفشل، والتاني يرد فورًا من [[/etc/hosts]] (مبيسألش DNS)، والتالت يفشل بـ timeout لأن من غير [[/32]] الاتصال بالسيرفر نفسه دخل النفق. والناتج طابق، وكاتب إن الـ [[/32]] جزء من الحل مش زيادة.` },
            { lvl: 'تطبيق', t: R`ابني [[resolve-first.sh]]: بياخد اسم وبوابة، ويحل الاسم بـ [[timeout 5 getent ahostsv4]]، ويرفض لو فاضي أو IP خاص، ويطبع أمر [[/32]] جاهز. جرّبه قبل الـ routes وبعدها (والكاش فاضي).`, done: R`قبل: بيطبع [[203.0.113.9]] والأمر. بعد: بيرفض في ٥ ثواني بالظبط برسالة فيها [[no answer in 5s: are the tunnel routes already up?]] وكود 1، ومش بيستنى ٢٠ ثانية.` },
            { lvl: 'تطبيق', t: R`صلّح الترتيب: سكربت تشغيل الأداة بيعمل: (١) [[ip route add 0.0.0.0/1 ...]] (٢) [[ip route add 128.0.0.0/1 ...]] (٣) [[proxy --server vpn.example]] (٤) [[ip route add $(dig +short vpn.example)/32 ...]]. اكتب ٣ مشاكل والنسخة الصح.`, done: R`المشاكل: الحل بعد النفق (ديدلوك)، والـ [[/32]] بعد ما الـ proxy حاول يتصل، و [[dig +short]] ممكن يرجّع أكتر من سطر أو CNAME. والنسخة: حل أول بـ [[getent ahostsv4]] وفحص، ثم [[/32]]، ثم الـ proxy بالـ IP والـ SNI بالاسم، ثم [[/1+/1]].` },
            { lvl: 'تحدي', t: R`محاكاة الـ TTL: شغّل كاش المعمل بـ [[--local-ttl=20]] على DNS المزوّد، ووصّل بالترتيب الغلط بعد ما تحل الاسم مرة. كل ٥ ثواني جرّب [[getent hosts vpn.example]] واكتب الوقت. إمتى بالظبط بيبدأ الفشل؟ وليه ده بيخلي المستخدم يقول «بيقع بعد شوية»؟`, done: R`الفشل بدأ بعد ~٢٠ ثانية من أول حل (مش من تركيب الـ routes)، وعندك جدول بالأوقات، وجملة: الكاش بيأجّل الديدلوك لحد ما الـ TTL يخلص.` },
            { lvl: 'تحدي', t: R`اشرحها: ارسم في ٦ سطور (text) حلقة الاعتماد: proxy ← DNS ← route ← نفق ← proxy، وبعدين ارسم الترتيب الصح اللي بيكسرها، وفين الكاش بيخبّيها.`, done: R`الرسمة فيها الأسهم الأربعة وعلامة إن السهم الأخير هو اللي بيقفل الحلقة، والترتيب الصح بيشيل السهم proxy ← DNS (الحل قبلها)، وزميل فهمها من غير شرح.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`cat > lab.sh <<'SH'
ip link add wifi0 type veth peer name isp0
ip addr add 192.168.1.20/24 dev wifi0 && ip link set wifi0 up && ip link set isp0 up
ip route add default via 192.168.1.1 dev wifi0
ip tuntap add dev vpnlab0 mode tun
ip addr add 10.66.0.2/24 dev vpnlab0 && ip link set vpnlab0 up
echo "dns before tunnel: $(ip route get 198.51.100.53 | grep -o 'dev [a-z0-9]*')"
ip route add 0.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
ip route add 128.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
echo "dns after tunnel:  $(ip route get 198.51.100.53 | grep -o 'dev [a-z0-9]*')"
ip route add 203.0.113.9/32 via 192.168.1.1 dev wifi0
echo "server pinned:     $(ip route get 203.0.113.9 | grep -o 'dev [a-z0-9]*')"
SH
sudo unshare -n bash lab.sh`, expect: [R`dns before tunnel: dev wifi0`, R`dns after tunnel:  dev vpnlab0`, R`server pinned:     dev wifi0`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`try { Resolve-DnsName vpn.example -ErrorAction Stop } catch { $_.Exception.Message }
try { Resolve-DnsName example.com -Server 192.0.2.1 -QuickTimeout -ErrorAction Stop } catch { $_.Exception.Message }`, expect: [R`DNS name does not exist`, R`timeout period expired`] },
          ],
        },
        {
          cmd: "فحص النفق بيختبر الطريق الغلط",
          title: R`الأداة بتقول Tunnel check failed والترافيك ماشي: الفحص كان بيعدّي على بورت SOCKS مش على الكارت`,
          learn: R`تكتب فحص صحة بيختبر **نفس الطريق** اللي الترافيك ماشي فيه ويطبع IP الخروج، ومبيقطعش الاتصال لو البيانات الحقيقية بتعدّي (vouched by traffic)، ويطلع سطر إحصائيات في تقرير التشخيص.`,
          out: R`[[tunnel checks: 3, answered 0, vouched by traffic 3, failed 0]] والتنزيل شغّال، و [[3 real failures in a row -> reconnect]] لما النفق يقع فعلًا.`,
          desc: R`الأداة بتكتب [[Tunnel check failed]] كل شوية وبتعيد الاتصال، واللوج بيقول الترافيك ماشي [[tun-in >> proxy]] والمستخدم بيتصفح عادي. السبب: الفحص كان بيعدّي على بورت الـ SOCKS المحلي ([[127.0.0.1:10808]])، مش على الكارت. والبورت ده ممكن يكون مقفول أو مشغول أو متغيّر، والنفق نفسه سليم.

الحل جزئين: (١) الفحص يعدّي **من خلال النفق نفسه** (طلب عادي من غير proxy، فيمشي على الـ routes زي أي برنامج) ويطبع IP الخروج ويقارنه بالسيرفر. (٢) ٣ فحوص فاشلة ورا بعض ما تقطعش الاتصال لو **البيانات الفعلية بتعدّي** (عدّاد الكارت زاد): ده «vouched by traffic». وكل ده يتسجّل في تقرير التشخيص: [[tunnel checks: 112, answered 3, vouched by traffic 74, failed 35]] (رقم حقيقي من الحالة: الفحص كان بيفشل ٣٢ مرة من ٣٥ والنفق شغّال).

الأوامر اللي الفحص اتبنى عليها: [[curl -4 -s -m 10 https://api.ipify.org]] (IP الخروج)، و [[curl -6 -s -m 5 https://api6.ipify.org || echo none]] (لازم فاضي أو السيرفر)، و [[-w "connect %{time_connect}s tls %{time_appconnect}s total %{time_total}s"]] (فين الوقت). وده نفس درس «/health بيقول 200 والدخول بايظ»: الفحص لازم يختبر اللي المستخدم بيعمله.`,
          example: R`curl -sS -m 3 -x socks5h://127.0.0.1:10808 http://198.51.100.80/
curl -4 -s -m 10 http://198.51.100.80/
curl -6 -s -m 5 http://198.51.100.80/ || echo none
curl -s -o /dev/null -w "connect %{time_connect}s tls %{time_appconnect}s total %{time_total}s\n" https://example.org
cat /sys/class/net/vpnlab0/statistics/rx_bytes
ROUNDS=3 bash tunnel-check.sh`,
          lines: [
            R`الفحص القديم: من خلال بورت الـ SOCKS المحلي. لو البورت مقفول: [[curl: (7) Failed to connect to 127.0.0.1 port 10808 after 0 ms]] والنفق نفسه ممكن يكون شغّال. ده بيختبر «الـ SOCKS شغّال؟» مش «النفق شغّال؟».`,
            R`الفحص الصح: طلب عادي من غير [[-x]]، فبيمشي على جدول التوجيه زي المتصفح بالظبط ([[/1+/1]] ← الكارت ← السيرفر). [[-4]] IPv4 بس، والناتج IP الخروج (في الحقيقة [[https://api.ipify.org]]، وفي المعمل سيرفر «IP بتاعي» على [[198.51.100.80]]).`,
            R`نفس الفحص على IPv6. الصح: يطلع IP السيرفر أو [[none]] (مفيش IPv6 خالص). لو طلع IPv6 بتاع مزوّد النت، الترافيك ده برّه النفق: تسريب.`,
            R`فين الوقت؟ [[time_connect]] لحد ما TCP اتوصل، و [[time_appconnect]] لحد ما TLS خلص، و [[time_total]] الكل. لو connect كبير المشكلة في الطريق، ولو الفرق بعده كبير المشكلة في السيرفر.`,
            R`عدّاد البايتات اللي **دخلت** الجهاز من الكارت (ردود من السيرفر للبرامج). لو بيزيد، فيه بيانات حقيقية بتعدّي من النفق دلوقتي، مهما قال الفحص.`,
            R`سكربت الفحص الجديد ٣ جولات: لكل جولة IP الخروج، ولو فشل يبص على العدّاد، وفي الآخر سطر الإحصائيات.`,
          ],
          try: R`ابني معمل الـ namespaces (لابتوب بنفق [[vpnlab0]] لسيرفر «IP بتاعي»)، وشغّل الفحص القديم (SOCKS مقفول) والجديد. وبعدين اقفل سيرفر الفحص بـ iptables وشغّل تنزيل مستمر وشوف «vouched by traffic»، وبعدين اقطع النفق ([[ip link set srv0 down]]) وشوف ٣ فشل ورا بعض.`,
          teach: R`## العَرَض

- الأداة: [[Tunnel check failed]] كل كام دقيقة، وبعد ٣ مرات بتفصل وتوصل تاني.
- المستخدم: «النت بيقطع كل شوية».
- لوج الـ proxy في نفس الوقت: [[tun-in >> proxy]] سطور كتير. الترافيك ماشي.

يعني الفحص هو اللي بيقطع النت، مش النفق.

---

## الفحص كان بيختبر إيه؟

الفحص القديم: طلب عن طريق بورت الـ SOCKS المحلي اللي الأداة بتفتحه.

~~~text ip netns exec laptop curl -sS -m 3 -x socks5h://127.0.0.1:10808 http://198.51.100.80/
curl: (7) Failed to connect to 127.0.0.1 port 10808 after 0 ms: Couldn't connect to server
~~~

~~~text ip netns exec laptop curl -sS -m 3 http://198.51.100.80/
203.0.113.9
~~~

| الطريق | بيختبر إيه |
|---|---|
| [[-x socks5h://127.0.0.1:10808]] | inbound الـ SOCKS في الـ proxy: شغّال؟ على البورت ده؟ مش مشغول؟ |
| من غير [[-x]] | الـ routes ← الكارت ← الـ proxy ← السيرفر ← الإنترنت: **نفس طريق المتصفح** |

الـ SOCKS ممكن يقع أو يتقفل في الإعداد (أو البورت مشغول من برنامج تاني) والنفق سليم. والعكس: الـ SOCKS يرد والـ routes بايظة. **الفحص لازم يمشي على نفس طريق المستخدم.**

---

## المعمل

نفس معمل «هوت سبوت من النفق» في تاب net: namespace [[laptop]] فيه [[wifi0]] و [[vpnlab0]] (veth لـ [[inet]] اللي بيعمل نفسه السيرفر: أي حاجة جاية منه تبان [[203.0.113.9]])، و [[/1+/1]] على [[vpnlab0]]، وسيرفر «IP بتاعي» على [[198.51.100.80]]، وسيرفر ملفات على [[198.51.100.81:8000]] فيه ملف 5 MB.

~~~bash tunnel-check.sh
#!/usr/bin/env bash
# tunnel-check.sh: افحص الطريق اللي الترافيك ماشي فيه فعلًا، مش بورت جنبه
EXPECT=203.0.113.9 IF=vpnlab0 URL=http://198.51.100.80/
rx(){ cat /sys/class/net/$IF/statistics/rx_bytes; }
fails=0 checks=0 answered=0 vouched=0 failed=0
for i in $(seq 1 $__{ROUNDS:-5}); do
  before=$(rx); checks=$((checks+1))
  ip=$(curl -4 -s -m 3 "$URL")
  if [ "$ip" = "$EXPECT" ]; then answered=$((answered+1)); fails=0; echo "check $i: ok exit-ip=$ip"
  else
    sleep 1; moved=$(( $(rx) - before ))
    if [ "$moved" -gt 10000 ]; then vouched=$((vouched+1)); fails=0; echo "check $i: probe failed but $moved bytes came in on $IF -> vouched by traffic"
    else failed=$((failed+1)); fails=$((fails+1)); echo "check $i: FAILED (exit-ip='$ip', $moved bytes in)"; fi
  fi
  [ $fails -ge 3 ] && { echo "3 real failures in a row -> reconnect"; break; }
  sleep 1
done
echo "tunnel checks: $checks, answered $answered, vouched by traffic $vouched, failed $failed"
~~~

| الحتة | ليه |
|---|---|
| [[EXPECT=203.0.113.9]] | مش كفاية «رد». لازم الرد يقول إن الخروج من السيرفر، وإلا يبقى الطلب طلع من برّه النفق ونجح |
| [[rx()]] | عدّاد البايتات الداخلة من الكارت (على ويندوز [[ReceivedBytes]] من [[Get-NetAdapterStatistics]]) |
| [[before=$(rx)]] ... [[moved]] | البايتات اللي دخلت **أثناء** الفحص. أكتر من 10000 في ٤ ثواني = بيانات حقيقية بتعدّي |
| [[fails=0]] في الـ vouched | الفحص اللي اتبرّر بالترافيك بيصفّر عدّاد الفشل المتتالي |
| [[fails -ge 3]] | ٣ فشل **حقيقي** ورا بعض (مفيش رد ومفيش بيانات) هو بس اللي يستاهل إعادة اتصال |

---

## ٣ سيناريوهات

### (أ) كله سليم

~~~text ROUNDS=2 bash tunnel-check.sh
check 1: ok exit-ip=203.0.113.9
check 2: ok exit-ip=203.0.113.9
tunnel checks: 2, answered 2, vouched by traffic 0, failed 0
~~~

### (ب) سيرفر الفحص مش بيرد، والمستخدم بينزّل

~~~bash
ip netns exec inet tc qdisc add dev srv0 root tbf rate 4mbit burst 32kbit latency 400ms
ip netns exec inet iptables -A INPUT -p tcp --dport 80 -j DROP
ip netns exec laptop curl -s -o /dev/null http://198.51.100.81:8000/file.bin &
ROUNDS=3 ip netns exec laptop bash tunnel-check.sh
~~~

~~~text الناتج
check 1: probe failed but 2007179 bytes came in on vpnlab0 -> vouched by traffic
check 2: probe failed but 2006050 bytes came in on vpnlab0 -> vouched by traffic
check 3: probe failed but 212148 bytes came in on vpnlab0 -> vouched by traffic
tunnel checks: 3, answered 0, vouched by traffic 3, failed 0
~~~

[[tc ... tbf rate 4mbit]] بيبطّأ النفق عشان التنزيل ياخد وقت (من غيره الملف بيخلص في ثانية، وده حصل في أول تجربة: أول جولة vouched والباقي FAILED لأن التنزيل خلص). الفحص فشل ٣ مرات، والقديم كان هيقطع، والجديد شاف ٢ ميجا داخلين كل جولة فساب الاتصال.

### (ج) النفق وقع فعلًا

~~~text ip netns exec inet ip link set srv0 down
check 1: FAILED (exit-ip='', 0 bytes in)
check 2: FAILED (exit-ip='', 0 bytes in)
check 3: FAILED (exit-ip='', 0 bytes in)
3 real failures in a row -> reconnect
tunnel checks: 3, answered 0, vouched by traffic 0, failed 3
~~~

---

## سطر التقرير بيحكي القصة

في الحالة الحقيقية تقرير التشخيص بعد يوم:

~~~text
tunnel checks: 112, answered 3, vouched by traffic 74, failed 35
~~~

٣ بس ردّوا (سيرفر الفحص كان بيتحجب أو بطيء)، و ٧٤ اتبرّروا بالترافيك (كان هيبقوا ٧٤ إعادة اتصال على الفاضي بالطريقة القديمة، أو حوالي ٢٤ قطع بقاعدة الـ ٣)، و ٣٥ فشل حقيقي متفرقين. الرقم ده لوحده بيقولك «غيّر سيرفر الفحص».

---

## فين الوقت؟

~~~text curl -s -o /dev/null -w "connect %{time_connect}s total %{time_total}s\n" http://198.51.100.80/  (المعمل)
connect 0.000158s total 0.000572s
~~~

على HTTPS ضيف [[tls %{time_appconnect}s]]. [[connect]] كبير = الطريق (النفق أو الشبكة)، و [[tls - connect]] كبير = السيرفر بطيء في الـ handshake، و [[total - tls]] كبير = التطبيق نفسه بطيء.

و IPv6:

~~~text ip netns exec laptop curl -6 -s -m 3 http://198.51.100.80/ || echo "ipv6: none"
ipv6: none
~~~

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تخلّي الفحص على SOCKS وتصلّح البورت | بيفضل بيختبر حاجة غير اللي المستخدم بيستخدمها |
| [[ping]] للسيرفر | ICMP غالبًا بيطلع برّه النفق (الـ [[/32]] للسيرفر!) وبيقولك السيرفر عايش، مش النفق |
| تزوّد عدد الفشل المسموح لـ ١٠ | الانقطاع الحقيقي هياخد ١٠ دقايق عشان يتكشف |
| تشيل الفحص خالص | النفق يقع والأداة تفضل تقول [[connected]] |
| الفحص يكتفي بأي رد | لو الـ routes وقعت والطلب طلع من الـ Wi-Fi، الفحص هينجح والمستخدم برّه النفق |

## اتأكد، ومتتكررش

- الفحص بيطبع IP الخروج ويقارنه، مش «نجح/فشل» بس.
- التقرير فيه سطر [[tunnel checks:]] بالأربع أرقام، وأي release جديد يتقارن بيه.
- عدد إعادات الاتصال في اليوم بيتسجّل. لو زاد من غير ما الـ [[failed]] الحقيقي يزيد، الفحص اتكسر تاني.`,
          deep: {
            why: R`الفحص بيقرر حاجة مكلفة (يقطع ويوصل)، فلازم يختبر نفس اللي المستخدم محتاجه. أي فحص على حاجة جنب الطريق (بورت، أو بروسس، أو endpoint [[/health]]) بيقول «الحاجة دي شغّالة» مش «المستخدم شغّال». والفحص الخارجي نفسه ممكن يفشل (السيرفر بتاعه بيتحجب، أو بطيء)، فالدليل الأقوى هو الترافيك الحقيقي: لو بايتات بتدخل، النفق عايش.`,
            how: R`طلب HTTP عادي من غير proxy بيعمل [[connect()]] لـ IP الوجهة، والكيرنل بيختار الكارت بجدول التوجيه، فبيدخل [[vpnlab0]] زي أي برنامج. عدّادات الكارت ([[rx_bytes]] على لينكس، و [[ReceivedBytes]] على ويندوز) بتزيد مع كل باكت داخلة من النفق للبرامج. وعلى TUN [[rx]] = اللي الـ proxy كتبه للكارت، يعني ردود السيرفر. و [[tc qdisc ... tbf]] (token bucket) بيحدد معدّل الإرسال على كارت، ومفيد في المعمل عشان تخلّي التنزيل ياخد وقت.`,
            when: R`أي watchdog أو health check بيقرر إعادة تشغيل أو قطع: VPN، و load balancer، و Kubernetes liveness probe، و systemd [[WatchdogSec]]. والسؤال دايمًا: الفحص بيمشي على نفس طريق المستخدم؟ وفيه دليل تاني (ترافيك، أو لوج) يبرّر فشل الفحص؟`,
            mistakes: R`تفحص بورت أو بروسس وتسمّيه «الخدمة شغّالة». وتقطع بعد فشل واحد. وتعتبر أي رد نجاح من غير ما تقارن IP الخروج. وتستخدم [[ping]] للسيرفر وهو طالع برّه النفق. وتقيس الترافيك على الكارت الغلط (الـ Wi-Fi بيزيد دايمًا لأن النفق نفسه بيعدّي منه). وتنسى IPv6. وفي المعمل: تجرّب تنزيل سريع فيخلص قبل الفحص وتفتكر الـ vouched مش شغّال.`
          },
          sol: R`المعمل: الفحص القديم [[curl: (7) Failed to connect to 127.0.0.1 port 10808 after 0 ms: Couldn't connect to server]] والطلب العادي [[203.0.113.9]]. (أ) [[tunnel checks: 2, answered 2, vouched by traffic 0, failed 0]]. (ب) مع [[tbf rate 4mbit]] و DROP على بورت 80 وتنزيل: [[vouched by traffic 3]] (٢٠٠٧١٧٩ و ٢٠٠٦٠٥٠ و ٢١٢١٤٨ بايت). من غير [[tc]] أول تجربة طلعت [[vouched by traffic 1, failed 2]] لأن التنزيل خلص. (ج) [[ip link set srv0 down]]: ٣ [[FAILED]] و [[3 real failures in a row -> reconnect]]. و [[connect 0.000158s total 0.000572s]] و [[ipv6: none]].

اتجرّب في [[ubuntu:24.04]] بـ [[--privileged]] و [[ip netns]]. رقم [[tunnel checks: 112, answered 3, vouched by traffic 74, failed 35]] من تقرير الحالة الأصلية، و [[api.ipify.org]] و [[api6.ipify.org]] مكان سيرفر «IP بتاعي» في الحقيقة.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: ليه [[curl -x socks5h://127.0.0.1:10808 ...]] فحص غلط للنفق؟ وليه [[ping 203.0.113.9]] فحص غلط كمان؟`, done: R`الأول بيختبر الـ SOCKS مش الـ routes والكارت، والتاني بيطلع برّه النفق من الـ [[/32]] بتاع السيرفر فبيقول السيرفر عايش مش النفق.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: لو الـ routes بتاعة النفق اتمسحت (مفيش [[/1+/1]]) والـ Wi-Fi شغّال، [[tunnel-check.sh]] هيطبع إيه؟ وفحص من غير [[EXPECT]] (أي رد = نجاح) هيطبع إيه؟ جرّب بـ [[ip route del]] في المعمل.`, done: R`الجديد: [[FAILED (exit-ip='198.51.100.7' ...)]] لأن الـ IP مش السيرفر، والقديم بدون EXPECT: [[ok]]. وكاتب إن ده تسريب الفحص الضعيف كان هيخبّيه.` },
            { lvl: 'تطبيق', t: R`ابني نسخة PowerShell من [[tunnel-check.sh]]: [[curl.exe -4 -s -m 3]] للـ IP، و [[(Get-NetAdapterStatistics -Name vpnlab0).ReceivedBytes]] قبل وبعد، ونفس القواعد ونفس سطر الإحصائيات.`, done: R`السكربت بيشتغل في pwsh 7 و 5.1، وعلى كارت مش موجود بيطبع رسالة واضحة بدل سيل أحمر، ونفس منطق الـ ٣ فشل، وجرّبته على كارت الـ Wi-Fi بـ [[EXPECT]] = الـ IP العام بتاعك فطلع [[answered]].` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: اعمل لوج فيه ٢٠٠ سطر من [[tunnel-check.sh]] (شغّله بـ [[ROUNDS=200]] وانت بتقفل سيرفر الفحص وتفتحه وتنزّل حاجات). لخّصه بـ [[awk]]: كام answered وكام vouched وكام failed، وأطول سلسلة failed ورا بعض.`, done: R`الملخص طلع نفس السطر الأخير بتاع السكربت، وأطول سلسلة failed رقم صحيح بيطابق اللي حصل (مثلًا ٣ وقت ما قطعت النفق).` },
            { lvl: 'تحدي', t: R`محاكاة: ضيف للفحص «سيرفرين احتياطي» (لو الأول مارد، جرّب التاني قبل ما تبص على العدّاد)، وخلّي كل سيرفر ليه عدّاد نجاح في التقرير. اقفل الأول وشوف التقرير بعد ٢٠ جولة.`, done: R`التقرير فيه سطر لكل سيرفر بعدد مرات الرد، والأول ٠ والتاني ٢٠، ومفيش ولا [[failed]] ولا vouched لأن التاني رد، والوقت الكلي للجولة مزادش عن ٧ ثواني.` },
            { lvl: 'تحدي', t: R`اكتب اختبار: [[test-verdict.sh]] بيختبر دالة القرار لوحدها (من غير شبكة) بجدول حالات: (IP صح، أي بايتات) و (IP غلط، ٥٠٠٠٠) و (فاضي، ٠) و (فاضي، ١٠٠٠٠) بالظبط على الحد. وصلّح الحد لو الحالة الأخيرة مش زي ما انت عايز.`, done: R`الاختبار بيطبع ٤ سطور [[PASS]]، والحالة اللي على الحد بالظبط متقررة صراحة في الكود (أكبر من ولا أكبر من أو يساوي) ومكتوب ليه.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`curl -sS -m 3 -x socks5h://127.0.0.1:10808 http://198.51.100.80/ >/dev/null 2>&1 || echo "proxy unreachable"
verdict(){ # $1 = exit-ip from probe, $2 = bytes that came in on the tunnel meanwhile
  if [ "$1" = 203.0.113.9 ]; then echo answered
  elif [ "$2" -gt 10000 ]; then echo "vouched by traffic"
  else echo failed; fi
}
verdict 203.0.113.9 0
verdict "" 2007179
verdict "" 70`, expect: [R`proxy unreachable`, R`answered`, R`vouched by traffic`, R`failed`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`curl.exe -s -m 3 -x socks5h://127.0.0.1:10808 http://198.51.100.80/
"socks probe exit=$LASTEXITCODE"
(curl.exe -s -o NUL -w "connect %{time_connect}s total %{time_total}s" -m 3 http://127.0.0.1:1/) -replace '[0-9.]+s', 'Ns'`, expect: [R`socks probe exit=7`, R`connect Ns total Ns`] },
          ],
        },
        {
          cmd: "عملية يتيمة و routes",
          title: R`النت بطيء بعد ما قفلت نافذة الأدمن: الأب مات، والابن والـ routes فضلوا، والتشغيل التاني بيقول connected وهو فاشل`,
          learn: R`تلاقي بروسس ابن أبوه مات ([[ParentProcessId]] لرقم مش موجود، أو PPID 1 على لينكس)، و routes لكارت شغّال على الفاضي، و Persistent Routes بعد restart، وتحمي الجلسة بـ ٣ طبقات: الابن يموت مع الأب، وتنظيف عند القفل، وملف بأوامر التراجع.`,
          out: R`[[kill -9]] للأب ← الابن مات والكارت والـ routes اختفوا. قفل عادي ← سطور [[undo:]] بالعكس. و [[route print]] على ويندوز: [[Persistent Routes: None]].`,
          desc: R`شغّلت الأداة من نافذة PowerShell أدمن، وبعدين قفلت النافذة بالـ X (مش [[Ctrl+C]]). النت بقى بطيء، والأداة لما حاولت تشغّلها تاني رفضت برسالة مضللة.

اللي حصل: النافذة (الأب) ماتت فجأة، والبرنامج اللي هي شغّلته ([[xray.exe]]، الابن) **فضل شغّال** لوحده، والـ routes ([[/1+/1]]) فضلت راكبة على كارته. والتشغيل التاني فشل لأن الكارت والـ routes «already exists» والبورت مشغول، بس السكربت كمّل وكتب [[connected]].

الفحص: [[tasklist | findstr /i "xray vpnlab"]] (لسه شغّال؟)، و [[route print -4 | findstr "128.0.0.0 203.0.113.9"]] (الـ routes لسه موجودة؟)، و [[Get-CimInstance Win32_Process -Filter "Name='xray.exe'"]] بـ [[ParentProcessId]] (الأب لسه عايش؟). الحماية ٣ طبقات: **Job Object** بـ kill-on-close (موت الأب يقتل الابن، والكارت والـ routes بيختفوا معاه)، و**معالج قفل الكونسول** يشغّل التنظيف قبل الخروج، و**ملف حالة** بأوامر التراجع يتكتب أول ما الاتصال يبدأ وأمر [[cleanup]] يقراه. وفخ تاني: [[netsh interface ipv4 add route]] بيعمل route **دائم** افتراضيًا (Persistent Routes) فبعد restart النت يفضل رايح لكارت مش موجود؛ الحل [[store=active]].`,
          example: R`# Windows (PowerShell):
tasklist | findstr /i "xray vpnlab"
route print -4 | findstr "128.0.0.0 203.0.113.9 Persistent"
Get-CimInstance Win32_Process -Filter "Name='xray.exe'" | Select-Object ProcessId, ParentProcessId, CommandLine
Get-Process -Id 42116 -ErrorAction SilentlyContinue
netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1
# Linux (and WSL): المعمل
ps -o pid,ppid,stat,cmd -p $(pgrep -f miniproxy.py)
setpriv --pdeathsig KILL python3 miniproxy.py &
trap 'cleanup; exit' EXIT INT TERM HUP`,
          lines: [
            R`البرنامج لسه شغّال؟ [[tasklist]] كل البروسس، و [[findstr /i]] يطلّع اللي فيهم الاسم من غير ما يفرق capital و small. وعلى Git Bash بالذات الشكل ده أأمن من [[tasklist /FI ...]] (درس Git Bash والسويتشات في تاب bash).`,
            R`الـ routes لسه موجودة؟ والجزء الأخير من [[route print]] فيه قسم [[Persistent Routes:]]، لو فيه غير [[None]] يبقى routes هتفضل بعد الـ restart.`,
            R`الابن ده أبوه مين؟ [[Win32_Process]] فيه [[ParentProcessId]]. على ويندوز الرقم ده **مبيتغيّرش** لما الأب يموت، فبيشاور على رقم مش موجود.`,
            R`الأب ده عايش؟ [[Get-Process -Id]] برقم الأب، و [[-ErrorAction SilentlyContinue]] يرجّع ولا حاجة لو مش موجود بدل سطر أحمر. ولا حاجة = يتيم.`,
            R`أمر الطوارئ (من وثائق netsh، أدمن): يشيل نص الـ [[/1]] من كارت النفق. ونفس الأمر بـ [[prefix=128.0.0.0/1]] للنص التاني. ده بيرجّع النت لو الأداة مش موجودة تنضّف.`,
            R`في المعمل: [[ps -o pid,ppid,stat,cmd]] بيطبع الـ PPID. بعد موت الأب على لينكس بيبقى [[1]] (أو رقم subreaper زي systemd --user)، مش رقم الأب القديم.`,
            R`الطبقة ١ على لينكس: [[setpriv --pdeathsig KILL]] بيقول للكيرنل «لو الأب مات، ابعتلي SIGKILL». ده المقابل لـ Job Object بـ kill-on-close في ويندوز.`,
            R`الطبقة ٢: [[trap]] بيشغّل [[cleanup]] على خروج عادي ([[EXIT]]) وعلى [[Ctrl+C]] ([[INT]]) وعلى [[kill]] العادي ([[TERM]]) وعلى قفل الترمنال ([[HUP]]). [[kill -9]] مبيتمسكش، وعشان كده فيه طبقة ١ و ٣.`,
          ],
          try: R`في كونتينر [[--privileged]] اعمل namespace [[orph]]، وشغّل [[session-v1.sh]] (بيشغّل [[miniproxy.py]] ويركّب [[/1+/1]] ويستنى)، واقتله بـ [[kill -9]]. شوف [[ps]] و [[ip route]]، وشغّله تاني واقرا اللوج. وبعدين نفس الحكاية بـ [[session-v2.sh]] و [[kill -9]] ثم [[kill -HUP]]. وعلى ويندوز جرّب حالة الـ [[ping -t]] اليتيم اللي في الشرح.`,
          teach: R`## العَرَض

- الأداة اتشغّلت من نافذة PowerShell أدمن، وكانت شغّالة.
- النافذة اتقفلت بالـ X.
- بعدها: النت بطيء أو بيقف، والمواقع بتاخد وقت.
- تشغيل الأداة تاني: بيقول حاجة مالهاش علاقة، أو بيقول [[connected]] ومفيش حاجة شغّالة.

---

## المعمل: نفس الحكاية بالظبط

كونتينر [[ubuntu:24.04]] بـ [[--privileged]]، و namespace لوحده [[orph]] عشان مانلمسش شبكة الكونتينر. و [[miniproxy.py]] من درس «حلقة التضخيم» في تاب net بيفتح كارت [[vpnlab0]] (مش persistent: الكارت عايش طول ما البرنامج ماسكه).

~~~bash session-v1.sh
#!/usr/bin/env bash
# session-v1.sh: «نافذة الأدمن» زي ما كانت: بتشغّل البرنامج وتركّب الـ routes وتستنى
cd /root
python3 miniproxy.py > xray.log 2>&1 &
sleep 1
ip addr add 10.66.0.2/24 dev vpnlab0; ip link set vpnlab0 up
ip route add 0.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
ip route add 128.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
echo "connected: session pid $$, xray pid $!"
wait
~~~

~~~text قبل القفل، وبعد kill -9 للجلسة
before close:
    PID    PPID CMD
   4472    4470 bash /root/session-v1.sh
   4473    4472 python3 miniproxy.py
after closing the window (kill -9 session):
    PID    PPID STAT CMD
   4473       1 S    python3 miniproxy.py
0.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
10.66.0.0/24 dev vpnlab0 proto kernel scope link src 10.66.0.2
128.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink
vpnlab0          UNKNOWN        <POINTOPOINT,MULTICAST,NOARP,UP,LOWER_UP>
~~~

- الجلسة ([[4472]]) ماتت، والـ proxy ([[4473]]) لسه عايش وأبوه بقى [[1]].
- الكارت والـ routes لسه موجودين: أي ترافيك بيروح لبرنامج **محدش بيتحكم فيه**.

[[kill -9]] هنا هو أقرب حاجة لقفل نافذة ويندوز بالـ X: الكونسول بيموت، والبرامج اللي اتشغّلت في الخلفية منه مش بتموت معاه.

### التشغيل التاني: «connected» وهو فاشل

~~~text bash session-v1.sh (والقديم لسه شغّال)
Error: ipv4: Address already assigned.
RTNETLINK answers: File exists
RTNETLINK answers: File exists
connected: session pid 4490, xray pid 4491
OSError: [Errno 16] Device or resource busy
~~~

الـ proxy الجديد ملقاش يفتح الكارت ([[Device or resource busy]]: القديم ماسكه)، والعنوان والـ routes [[already]]، والسكربت **كمّل وكتب [[connected]]**. ده بالظبط «الرسالة المضللة». السكربت مش بيبص على كود خروج أي أمر.

### لما اليتيم يموت

~~~text kill <xray pid>
no vpnlab0 routes
Device "vpnlab0" does not exist.
~~~

الكارت مش persistent، فلما البرنامج اللي ماسكه مات، الكيرنل شاله، وكل الـ routes اللي عليه اتشالت معاه. وده نفس سلوك wintun: الكارت بيعيش مع الـ handle. يعني **لو ضمنّا إن الابن يموت مع الأب، نص التنظيف بيحصل لوحده.**

---

## على ويندوز: يتيم حقيقي (من غير ما نلمس الشبكة)

~~~powershell
Set-Content "$env:TEMP\claude\wincase-orphan\parent.ps1" 'Start-Process ping.exe -ArgumentList "-t","127.0.0.1" -WindowStyle Hidden; Start-Sleep 120'
$parent = Start-Process pwsh -ArgumentList '-NoProfile','-File',"$env:TEMP\claude\wincase-orphan\parent.ps1" -WindowStyle Hidden -PassThru
$kid = Get-CimInstance Win32_Process -Filter "Name='PING.EXE' AND ParentProcessId=$($parent.Id)"
Stop-Process -Id $parent.Id -Force
Get-CimInstance Win32_Process -Filter "ProcessId=$($kid.ProcessId)" | Select-Object ProcessId, ParentProcessId, CommandLine
~~~

~~~text الناتج (ويندوز ١١، pwsh 7.6)
parent=42116 child=42168 child.ParentProcessId=42116
parent alive? False

ProcessId       : 42168
ParentProcessId : 42116
CommandLine     : "C:\WINDOWS\system32\PING.EXE" -t 127.0.0.1

"PING.EXE","42168","Console","4","5,500 K"
~~~

([[Stop-Process -Id 42168]] في الآخر عشان منسيبش [[ping]] شغّال.)

الفرق المهم عن لينكس: **[[ParentProcessId]] لسه [[42116]]** رغم إن [[42116]] مات. ويندوز مش بيعدّله. فعشان تعرف إنه يتيم: [[Get-Process -Id 42116]] لازم يرجّع ولا حاجة. وخلي بالك: ويندوز بيعيد استخدام الأرقام، فممكن بعد شوية رقم الأب يتدّى لبروسس تاني خالص؛ قارن [[StartTime]] بتاع «الأب» بـ [[StartTime]] بتاع الابن (الأب لازم يكون أقدم).

---

## الحماية: ٣ طبقات

~~~bash session-v2.sh
#!/usr/bin/env bash
# session-v2.sh: نفس الشغل بـ ٣ طبقات حماية
cd /root; STATE=/root/session.state
cleanup(){
  [ -f "$STATE" ] || return 0
  tac "$STATE" | while read -r cmd; do echo "undo: $cmd"; $cmd 2>/dev/null; done
  rm -f "$STATE"
}
trap 'cleanup; exit' EXIT INT TERM HUP          # (٢) أي قفل عادي يشغّل التنظيف
cleanup                                          # بقايا جلسة قديمة؟ نضّف الأول
setpriv --pdeathsig KILL python3 miniproxy.py > xray.log 2>&1 &   # (١) الابن يموت مع الأب
echo "kill $!" >> "$STATE"                       # (٣) أمر التراجع يتكتب قبل التغيير
sleep 1
ip addr add 10.66.0.2/24 dev vpnlab0; ip link set vpnlab0 up
for half in 0.0.0.0/1 128.0.0.0/1; do
  echo "ip route del $half dev vpnlab0" >> "$STATE"
  ip route add $half via 10.66.0.1 dev vpnlab0 onlink
done
echo "connected: session pid $$, xray pid $!"
wait
~~~

| الطبقة | على لينكس | على ويندوز (من الوثائق) | بتغطي إيه |
|---|---|---|---|
| ١ | [[setpriv --pdeathsig KILL]] | Job Object بـ [[JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE]]، والابن جوّاه | موت الأب بأي طريقة (حتى [[kill -9]] أو الـ X) يقتل الابن |
| ٢ | [[trap ... EXIT INT TERM HUP]] | [[SetConsoleCtrlHandler]] (بيستلم [[CTRL_CLOSE_EVENT]] لما النافذة تتقفل، وعنده ثواني قليلة) | قفل عادي: يشيل الـ routes والقواعد بالترتيب |
| ٣ | ملف [[session.state]] و [[cleanup]] | نفس الفكرة: ملف JSON بأوامر التراجع، وأمر [[labvpn cleanup]] | أي حاجة فاتت الطبقتين (الجهاز اتقفل، أو الأداة اتقتلت من Task Manager) |

[[tac]] بيقرا الملف من الآخر للأول: التراجع **بالعكس** (آخر حاجة اتعملت أول حاجة تتشال).

### (أ) [[kill -9]] للجلسة

~~~text الناتج
connected: session pid 4514, xray pid 4515
kill 4515
ip route del 0.0.0.0/1 dev vpnlab0
ip route del 128.0.0.0/1 dev vpnlab0
    PID    PPID CMD
   4515       1 [python3] <defunct>
0
Device "vpnlab0" does not exist.
state file left: 3 lines
~~~

الـ [[trap]] ماشتغلش (مفيش حاجة بتمسك [[kill -9]])، بس الطبقة ١ اشتغلت: الـ proxy مات ([[<defunct>]] = خلص، ومستني حد يقرا كود خروجه؛ في الكونتينر PID 1 هو [[sleep]] فمبيقراش، وعلى جهاز عادي init بيشيله)، والكارت اختفى، و **صفر** routes. وملف الحالة فاضل فيه ٣ سطور.

### (ب) التشغيل اللي بعده بينضّف البقايا

~~~text الناتج
undo: ip route del 128.0.0.0/1 dev vpnlab0
undo: ip route del 0.0.0.0/1 dev vpnlab0
undo: kill 4515
connected: session pid 4534, xray pid 4540
~~~

### (ج) قفل عادي (SIGHUP، زي قفل الترمنال)

~~~text kill -HUP <session>
undo: ip route del 128.0.0.0/1 dev vpnlab0
undo: ip route del 0.0.0.0/1 dev vpnlab0
undo: kill 4540
no xray
no vpnlab0 routes
ls: cannot access '/root/session.state': No such file or directory
~~~

---

## الفخ التاني: route «دائم» بيعيش بعد restart

من وثائق [[netsh interface ipv4 add route]]: الـ parameter [[store]] قيمته الافتراضية [[persistent]]. يعني route الأداة بيتكتب في الريجستري ويرجع مع كل boot، والكارت مش موجود (لسه الأداة مااشتغلتش)، فالنت رايح لمكان مش موجود.

~~~text route print -4 (آخره، ويندوز ١١ سليم)
Persistent Routes:
  None
~~~

لو شفت تحت [[Persistent Routes:]] سطر فيه [[0.0.0.0]] بـ mask [[128.0.0.0]]، ده بقايا أداة. والصح في الأداة (من الوثائق، أدمن، ومتشغّلش هنا):

~~~powershell
netsh interface ipv4 add route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1 store=active
netsh interface ipv4 delete route prefix=0.0.0.0/1 interface=vpnlab0 nexthop=10.66.0.1
~~~

[[store=active]] = الـ route يعيش لحد الـ restart بس. والسطر التاني أمر الطوارئ لو فيه بقايا. (و [[New-NetRoute]] في PowerShell عنده [[-PolicyStore ActiveStore]] لنفس المعنى.) والأوامر دي ودرس [[netsh]] المتكرر بأمان في تاب cmd.

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| «متقفلش النافذة، اعمل Ctrl+C» | المستخدمين بيقفلوا بالـ X، والجهاز بيتقفل، والبرامج بتتقتل. لازم يشتغل في كل الحالات |
| سكربت تنظيف يمسح كل الـ [[/1]] routes | ممكن يمسح routes أداة تانية. ملف الحالة بيمسح اللي احنا عملناه بس |
| [[taskkill /IM xray.exe /F]] في أول التشغيل | بيقتل نسخ تانية مش بتاعتك (أداة تانية بتستخدم Xray) |
| تتجاهل [[already exists]] وتكمّل | ده اللي عمل الرسالة المضللة. لازم تعرف ليه موجود (بقايا ولا نسخة تانية شغّالة: قضية «نسختين بعد الصحيان») |

## اتأكد، ومتتكررش

- بعد أي جلسة (عادية أو مقتولة): [[tasklist | findstr xray]] فاضي، و [[route print]] مفيهوش [[128.0.0.0]]، و [[Persistent Routes: None]].
- اختبار في المعمل: [[kill -9]] للأب ← خلال ثانية مفيش ابن ولا routes. ده اختبار يتشغّل مع كل تعديل في كود التشغيل.
- كل أمر بيغيّر النظام: كود خروجه يتقري، وأمر تراجعه يتكتب **قبل** ما يتنفّذ.`,
          deep: {
            why: R`البرنامج اللي بيغيّر حالة النظام (routes، أو كارت، أو جدار) لازم يرجّعها، بس الخروج مش دايمًا بإيده: نافذة بتتقفل، و Task Manager، وانقطاع كهربا. فالتنظيف لازم يتصمم على كذا مستوى: الكيرنل نفسه يضمن الأساسي (موت الابن مع الأب، والكارت يختفي مع الـ handle)، والبرنامج ينضّف لو لحق، وملف يفتكر اللي اتعمل لو مالحقش.`,
            how: R`على لينكس، الابن اللي أبوه مات بيتبنّاه PID 1 أو أقرب subreaper، و [[PR_SET_PDEATHSIG]] (اللي [[setpriv --pdeathsig]] بيظبطه) بيخلي الكيرنل يبعت إشارة للابن لما الـ thread اللي عمله يموت. وكارت TUN مش persistent بيتشال لما آخر file descriptor عليه يتقفل، والـ routes اللي على كارت اتشال بتتشال معاه. على ويندوز، مفيش تبني: [[ParentProcessId]] بيفضل زي ما هو. والـ Job Object بيجمع بروسسات، ولو اتعمل بـ [[KILL_ON_JOB_CLOSE]] وآخر handle عليه اتقفل (الأب مات)، ويندوز بيقتل كل اللي جوّاه. و [[SetConsoleCtrlHandler]] بيستلم [[CTRL_CLOSE_EVENT]] لما النافذة تتقفل، وويندوز بيدّيه حوالي ٥ ثواني قبل ما يقتل البروسس. و [[trap ... HUP]] في bash بيمسك SIGHUP اللي بيتبعت لما الترمنال يتقفل.`,
            when: R`أي برنامج بيشغّل برنامج تاني وبيغيّر حاجة في النظام: أداة VPN، و dev server بيشغّل watcher، و سكربت نشر بيشغّل migration، و test runner بيشغّل قاعدة بيانات. وأي «بعد ما قفلت X حاجة فضلت شغّالة» أو «بعد restart النت/البورت/الملف لسه متأثر».`,
            mistakes: R`تعتمد على [[trap]] بس (مبيمسكش [[kill -9]] ولا الـ X في ويندوز). وتمسح «كل اللي شبه بتاعك» بدل اللي اتسجّل. وتكتب أمر التراجع **بعد** التنفيذ فلو البرنامج مات بينهم مش هتعرف. وتخزّن [[kill <pid>]] في ملف الحالة وتنفّذه بعد أيام: الرقم ممكن يكون اتدّى لبروسس تاني (خزّن معاه الاسم أو وقت البداية واتأكد قبل القتل). وتسيب [[netsh add route]] من غير [[store=active]]. وتفتكر إن [[ParentProcessId]] على ويندوز بيقولك الأب عايش.`
          },
          sol: R`المعمل ([[ubuntu:24.04]] بـ [[--privileged]] و namespace [[orph]]): v1 بعد [[kill -9]]: الـ proxy [[PPID 1]] والـ routes الاتنين موجودين، والتشغيل التاني: [[Error: ipv4: Address already assigned.]] و [[RTNETLINK answers: File exists]] مرتين و [[connected: ...]] و [[OSError: [Errno 16] Device or resource busy]]. بعد قتل اليتيم: [[no vpnlab0 routes]] و [[Device "vpnlab0" does not exist.]]. v2 بعد [[kill -9]]: [[<defunct>]] وصفر routes والكارت مش موجود وملف حالة ٣ سطور، والتشغيل اللي بعده [[undo:]] ٣ مرات بالعكس، و [[kill -HUP]]: [[undo:]] ٣ مرات و [[no xray]] و [[no vpnlab0 routes]] والملف اتمسح.

ويندوز 11: حالة [[ping -t]] اتجرّبت فعلًا ([[ParentProcessId : 42116]] والأب [[alive? False]]) واتقفل الـ ping بعدها، و [[route print -4]] طلع [[Persistent Routes: None]]. Job Object و [[SetConsoleCtrlHandler]] و [[store=persistent]] الافتراضي و [[netsh ... add/delete route]] و [[-PolicyStore ActiveStore]] من وثائق Microsoft ومتشغّلوش (بيغيّروا routes).`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: الـ ٣ طبقات إيه، وكل واحدة بتغطي أنهي طريقة موت (Ctrl+C، والـ X، و Task Manager، وانقطاع الكهربا)؟`, done: R`جدول ٣×٤: الطبقة ١ (Job Object / pdeathsig) بتغطي الـ X و Task Manager و kill -9، والطبقة ٢ (trap / Ctrl handler) Ctrl+C والـ X، والطبقة ٣ (ملف الحالة) الكهربا وأي حاجة فاتت، وكلهم Ctrl+C.` },
            { lvl: 'تطبيق', t: R`على ويندوز: أعد تجربة [[ping -t]] اليتيم، واكتب سطر PowerShell واحد بيطبع كل [[PING.EXE]] أبوه مش عايش، وبعدين اقفله.`, done: R`السطر بيطبع [[ORPHAN 42168 (parent 42116 gone)]] أو شبهه، ومبيطبعش ولا حاجة لـ [[ping]] أبوه عايش، و [[tasklist | findstr /i ping]] فاضي في الآخر.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في [[session-v2.sh]]، لو شلت [[setpriv --pdeathsig KILL]] بس، و [[kill -9]] للجلسة: الابن هيعيش؟ الـ routes؟ وإيه اللي هيحصل في التشغيل اللي بعده؟ جرّب.`, done: R`توقعت إن الابن يعيش والـ routes تفضل، والتشغيل اللي بعده [[cleanup]] بيقتله بـ [[kill <pid>]] من الملف والكارت يختفي فالـ routes تختفي، وده حصل. وكاتب إن الطبقة ٣ لحقت بس متأخر (لحد التشغيل الجاي النت كان رايح لبرنامج يتيم).` },
            { lvl: 'تطبيق', t: R`صلّح الكود: [[ip route add 0.0.0.0/1 dev vpnlab0 && echo "ip route del 0.0.0.0/1 dev vpnlab0" >> state]]. ليه الترتيب ده غلط؟ وفيه مشكلة تانية في سطر [[kill $!]] اللي في نفس الملف بعد أيام.`, done: R`أمر التراجع لازم يتكتب **قبل** التنفيذ (لو البرنامج مات بينهم الـ route يفضل من غير سجل)، والتراجع نفسه لازم يتحمل إن الحاجة مش موجودة ([[2>/dev/null]] أو فحص). و [[kill <pid>]] بعد أيام ممكن يقتل بروسس تاني أخد نفس الرقم، فبتخزّن معاه الاسم ([[/proc/<pid>/cmdline]]) وتتأكد قبل القتل.` },
            { lvl: 'تحدي', t: R`ابني [[cleanup]] أمتن: ملف الحالة JSON فيه لكل خطوة: الأمر، وأمر التراجع، و [[pid]] و [[starttime]] لو بروسس. و [[cleanup]] بيتراجع بالعكس، وبيتخطى البروسس اللي [[starttime]] بتاعه مختلف (اتعاد استخدام الرقم)، وبيكتب لكل خطوة [[undone]] أو [[skipped (why)]].`, done: R`في المعمل: بعد [[kill -9]] و [[cleanup]] كل الخطوات [[undone]]، ولو غيّرت الـ pid في الملف لرقم بروسس تاني شغّال بيطلع [[skipped (pid reused)]] ومبيقتلوش، وتشغيل [[cleanup]] مرتين ورا بعض التانية بتقول [[nothing to undo]].` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من وثائق Microsoft عن [[SetConsoleCtrlHandler]]، معالج [[CTRL_CLOSE_EVENT]] عنده قد إيه قبل ما ويندوز يقتل البروسس؟ وإيه اللي بيحصل لو البروسس مالوش نافذة كونسول أصلًا (اتشغّل بـ [[-WindowStyle Hidden]] أو كخدمة)؟`, done: R`كاتب المدة (حوالي ٥ ثواني) ومعاك الرابط، وكاتب إن البروسس من غير كونسول مش هيستلم الحدث ده، فالطبقة ١ (Job Object) هي اللي بتحميه، وده سبب إنها الأساس مش الطبقة ٢.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`cat > parent.sh <<'SH'
sleep 300 &
echo $! > child.pid
wait
SH
cat > parent2.sh <<'SH'
setpriv --pdeathsig KILL sleep 300 &
echo $! > child.pid
wait
SH
bash parent.sh & P=$!; sleep 1; C=$(cat child.pid)
kill -9 $P; sleep 0.5
[ "$(ps -o ppid= -p $C | tr -d ' ')" != "$P" ] && kill -0 $C 2>/dev/null && echo "orphan alive, new parent: not $P"
kill $C
bash parent2.sh & P=$!; sleep 1; C=$(cat child.pid)
kill -9 $P; sleep 0.5
case "$(ps -o stat= -p $C)" in ""|Z*) echo "child died with parent";; *) echo "child still alive";; esac`, expect: [R`orphan alive, new parent: not`, R`child died with parent`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`Set-Content parent.ps1 'Start-Process ping.exe -ArgumentList "-t","127.0.0.1" -WindowStyle Hidden; Start-Sleep 120'
$parent = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\parent.ps1" -WindowStyle Hidden -PassThru
Start-Sleep 4
$kid = Get-CimInstance Win32_Process -Filter "Name='PING.EXE' AND ParentProcessId=$($parent.Id)"
Stop-Process -Id $parent.Id -Force; Start-Sleep 1
$k = Get-CimInstance Win32_Process -Filter "ProcessId=$($kid.ProcessId)"
if ($k.ParentProcessId -eq $parent.Id -and -not (Get-Process -Id $parent.Id -ErrorAction SilentlyContinue)) { 'orphan: ParentProcessId still points to a dead parent' }
Stop-Process -Id $kid.ProcessId
(route print -4 | Select-String 'Persistent Routes') -replace '\s+', ' '`, expect: [R`orphan: ParentProcessId still points to a dead parent`, R`Persistent Routes:`] },
          ],
        },
        {
          cmd: "Chrome headless و --user-data-dir نسبي",
          title: R`سكربت السكرين شوت بيقع بـ Invalid URL عند new WebSocket: الغلط الحقيقي قبلها بـ ٤ خطوات، في مسار نسبي Chrome بيحسبه من فولدره هو`,
          learn: R`ترجع من السطر اللي وقع لأول قيمة غلط، وتفحص كل خطوة قبلها لوحدها (البورت، و Chrome لوحده، والفرق بين التشغيلتين)، وتقرا كود خروج Chrome (21 = [[PROFILE_IN_USE]])، وتعرف إن Chrome على ويندوز بيحسب [[--user-data-dir]] النسبي من فولدر [[chrome.exe]] مش من الفولدر الحالي.`,
          out: R`[[TypeError: Invalid URL]] ← [[wsUrl = ""]] ← مفيش حد على 9333 ← Chrome بإيدك شغّال ← بالمسار النسبي [[exit code: 21]] ← [[path.resolve]] و [[saved ... 6348 bytes]].`,
          desc: R`سكربت Node بيشغّل Chrome بـ [[--headless=new]] و [[--remote-debugging-port=9333]] و [[--user-data-dir]] جنب ملف الصورة، ويستنى [[/json]] يرجّع صفحة، ويتكلم معاها بالـ DevTools Protocol ويصوّرها. لما اسم الصورة اتدّى من غير فولدر ([[shot.png]])، بقى يقع على طول بـ [[DOMException [SyntaxError]: TypeError: Invalid URL]] عند [[new WebSocket(wsUrl)]].

الخطأ على سطر الـ WebSocket، بس الـ WebSocket بريء: [[wsUrl]] كان فاضي لأن اللوب خلص من غير ما يلاقي صفحة، ومفيش حد سامع على البورت أصلًا، لأن Chrome **خرج بعد أقل من ثانية** بكود [[21]] ومن غير ولا سطر. والسبب: [[path.dirname('shot.png')]] = [[.]]، فالبروفايل بقى [[./cdp-prof]]، و Chrome على ويندوز بيحسب المسار النسبي ده من فولدره هو ([[C:\Program Files\Google\Chrome\Application]]) اللي اليوزر العادي ميقدرش يكتب فيه، فمبيقدرش يقفل البروفايل لنفسه ويخرج.

الحل: [[path.resolve()]] قبل ما تدّي أي مسار لبرنامج تاني، والسكربت يقرا كود خروج Chrome ويقول السبب بدل ما يبلع الأخطاء في [[catch {}]]. وعلى لينكس نفس المسار النسبي بيشتغل عادي (بيتحسب من الفولدر الحالي)، فالسكربت ده «شغّال عندي» على لينكس وبايظ على ويندوز.`,
          example: R`# Windows (PowerShell):
node shot.js page.html
Get-NetTCPConnection -LocalPort 9333 -State Listen
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$p = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9333','--user-data-dir=C:\lab\shot\hand-prof','about:blank' -RedirectStandardError hand.err -PassThru
curl.exe -s http://127.0.0.1:9333/json/version
taskkill /PID $p.Id /T /F
$r = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9333','--user-data-dir=cdp-prof','about:blank' -PassThru -Wait
$r.ExitCode
# Linux (and WSL): المعمل
chromium --headless=new --no-sandbox --remote-debugging-port=9333 --user-data-dir=prof about:blank &
ls -d "$PWD/prof"`,
          lines: [
            R`العَرَض: السكربت بيقع بـ [[TypeError: Invalid URL]] على سطر [[new WebSocket]]. ده آخر سطر في السلسلة، مش أولها.`,
            R`الخطوة ٢: فيه حد سامع على البورت وقت ما السكربت شغّال؟ [[-State Listen]] = اللي مستني اتصالات بس. ولا حاجة = Chrome مافتحش البورت أصلًا (درس [[Get-NetTCPConnection]] في تاب ps).`,
            R`مسار Chrome في متغير عشان السطرين اللي بعده. الـ quotes الفردية لأن المسار فيه مسافة.`,
            R`الخطوة ٣: شغّل Chrome **لوحده** بنفس الفلاجات وبمسار كامل. [[-RedirectStandardError hand.err]] يحفظ اللي Chrome بيكتبه (فيه سطر [[DevTools listening on ws://...]])، و [[-PassThru]] يرجّع البروسس عشان نعرف الـ PID.`,
            R`بيرد؟ [[/json/version]] بيرجّع اسم المتصفح ونسخة البروتوكول و [[webSocketDebuggerUrl]]. رد = Chrome نفسه سليم، والمشكلة في طريقة السكربت. و [[curl.exe]] مش [[curl]] لأن [[curl]] في Windows PowerShell 5.1 اسم تاني لـ [[Invoke-WebRequest]].`,
            R`الخطوة ٥: اقفل الـ Chrome ده **بالـ PID بتاعه** و [[/T]] (هو وكل العمليات اللي فتحها: renderer و GPU و utility). مش [[taskkill /IM chrome.exe]]: ده بيقفل متصفحك الحقيقي بكل تابّاته.`,
            R`الخطوة ٤: الفرق الوحيد بين التشغيلتين: المسار النسبي. [[-Wait]] يستنى Chrome يخلص، عشان نقرا كود خروجه.`,
            R`كود الخروج: [[21]]. ومعناه من سورس Chromium ([[chrome_result_codes.h]]): [[CHROME_RESULT_CODE_PROFILE_IN_USE]].`,
            R`المعمل على لينكس (Chromium في كونتينر Debian): نفس المسار النسبي، و [[--no-sandbox]] لأن الكونتينر بيشغّل كـ root. هنا بيشتغل.`,
            R`والفولدر اتعمل في الفولدر الحالي ([[/work/app/prof]])، يعني لينكس بيحسب النسبي من الـ cwd زي أي برنامج عادي.`,
          ],
          try: R`في فولدر [[C:\lab\shot]] اعمل [[page.html]] و [[shot.js]] اللي في الشرح، وشغّل [[node shot.js page.html]] وشوف الخطأ. وبعدين [[node shot.js page.html C:\lab\shot\out\report.png]] (بمسار كامل) وشوفه بيشتغل. امشي خطوات الفحص الخمسة بنفسك، وبعدين شغّل [[shot2.js]] في الـ ٣ حالات: عادي، ونسخة تانية ماسكة البروفايل، والبورت مع برنامج تاني مبيردّش.`,
          teach: R`## العَرَض

- سكربت [[shot.js]] بيصوّر صفحة HTML بـ Chrome headless. كان شغّال لما ناخد اسم الصورة بمسار كامل.
- لما اتشغّل بـ [[node shot.js page.html]] (الصورة الافتراضية [[shot.png]] في الفولدر الحالي) بقى يقع على طول:

~~~text node shot.js page.html (Node 24، Chrome 158، ويندوز 11)
node:internal/per_context/domexception:76
    const self = new Error();
                 ^

DOMException [SyntaxError]: TypeError: Invalid URL
    at new DOMException (node:internal/per_context/domexception:76:18)
    at getURLRecord (node:internal/deps/undici/undici:14597:15)
    at new WebSocket (node:internal/deps/undici/undici:15596:27)
    at C:\lab\shot\shot.js:22:14
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)

Node.js v24.22.1
~~~

أول رد فعل: «الـ WebSocket بايظ» أو «Node اتحدّث وكسر حاجة». الاتنين غلط، والسطر الأخير في الـ stack هو اللي يوديك للحقيقة: [[shot.js:22]].

---

## المعمل: السكربت زي ما هو

فولدر [[C:\lab\shot]] فيه صفحة صغيرة وسكربت:

~~~html page.html
<!doctype html><meta charset="utf-8"><title>تقرير</title><h1 style="font:48px sans-serif">تقرير المبيعات</h1>
~~~

~~~js shot.js
// shot.js: يصوّر صفحة بـ Chrome headless عن طريق DevTools Protocol
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const page = process.argv[2];
const out = process.argv[3] || 'shot.png';
const prof = $__bt$__{path.dirname(out)}/cdp-prof$__bt;          // فولدر البروفايل جنب الصورة
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333', $__bt--user-data-dir=$__{prof}$__bt, 'about:blank']);

(async () => {
  let wsUrl = '';
  for (let i = 0; i < 25; i++) {                        // ٥ ثواني: كل 200ms
    await new Promise(r => setTimeout(r, 200));
    try {
      const list = await (await fetch('http://127.0.0.1:9333/json')).json();
      const t = list.find(t => t.type === 'page');
      if (t) { wsUrl = t.webSocketDebuggerUrl; break; }
    } catch {}                                          // لسه بيقوم؟ جرّب تاني
  }
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const send = (method, params = {}) => new Promise(res => {
    const my = ++id;
    ws.addEventListener('message', function h(e) {
      const m = JSON.parse(e.data);
      if (m.id === my) { ws.removeEventListener('message', h); res(m.result); }
    });
    ws.send(JSON.stringify({ id: my, method, params }));
  });
  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable');
  await send('Page.navigate', { url: pathToFileURL(path.resolve(page)).href });
  await new Promise(r => setTimeout(r, 800));
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log('saved', out, fs.statSync(out).size, 'bytes');
  ws.close(); chrome.kill();
})();
~~~

السكربت ماشي في ٤ مراحل: يشغّل Chrome، ويسأل [[/json]] كل 200ms لحد ما يلاقي target نوعه [[page]]، ويفتح WebSocket على [[webSocketDebuggerUrl]] بتاعه، ويبعت أوامر الـ DevTools Protocol ([[Page.navigate]] و [[Page.captureScreenshot]]). وكل مرحلة معتمدة على اللي قبلها. خلي بالك من ٣ حاجات فيه، هنرجعلهم:

- [[path.dirname(out)]]: لو [[out]] = [[shot.png]]، الناتج [[.]]، فالبروفايل [[./cdp-prof]] (نسبي).
- [[catch {}]]: أي خطأ في الـ fetch بيتبلع، فلو Chrome مات مش هنعرف.
- بعد اللوب، السكربت بيكمّل حتى لو [[wsUrl]] لسه فاضي ([['']]).

---

## الفحص بالترتيب، وليه الترتيب ده

القاعدة: **لما أداة تقع على سطر متأخر، ارجع لأول قيمة غلط، وافحص كل خطوة قبلها لوحدها.** كل خطوة هنا بتشيل نص الاحتمالات.

### (١) القيمة اللي وصلت للسطر اللي وقع

سطر مؤقت قبل [[new WebSocket]]:

~~~js
console.log("wsUrl =", JSON.stringify(wsUrl), "chrome exitCode =", chrome.exitCode);
~~~

~~~text الناتج
wsUrl = "" chrome exitCode = 21
~~~

[[JSON.stringify]] عشان القيمة الفاضية تبان [[""]] بدل سطر فاضي. يعني [[new WebSocket('')]] هو اللي بيقول [[Invalid URL]]: الـ WebSocket بريء، اللوب خلص من غير صفحة. وكمان Chrome **خرج** بكود [[21]] (رقم لسه منعرفش معناه، هنرجعله في (٤)). يعني المشكلة قبل الـ WebSocket بكتير.

### (٢) فيه حد سامع على البورت؟

وقت ما السكربت شغّال (عنده ٥ ثواني):

~~~powershell
Get-NetTCPConnection -LocalPort 9333 -State Listen
~~~

~~~text الناتج
No matching MSFT_NetTCPConnection objects found by CIM query for instances of the ROOT/StandardCimv2/MSFT_NetTCPConnection class on the  CIM server: SELECT * FROM MSFT_NetTCPConnection  WHERE ((LocalPort = 9333)) AND ((State = 2)). Verify query parameters and retry.
~~~

ولا حاجة سامعة. يعني مش «Chrome بطيء ومحتاج وقت أكتر»، ومش «برنامج تاني واخد البورت». Chrome مافتحش البورت خالص. (على لينكس: [[ss -ltnp 'sport = :9333']].)

### (٣) Chrome لوحده، بنفس الفلاجات

نشيل السكربت من المعادلة، ونشغّل Chrome بإيدينا بمسار كامل:

~~~powershell
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$p = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9333','--user-data-dir=C:\lab\shot\hand-prof','about:blank' -RedirectStandardError hand.err -PassThru
Get-Content hand.err | Select-String DevTools
curl.exe -s http://127.0.0.1:9333/json/version
~~~

~~~text الناتج
DevTools listening on ws://127.0.0.1:9333/devtools/browser/6738f070-afd4-490d-af0e-86468f1143a3
{
   "Browser": "Chrome/158.0.8127.108",
   "File-Path-Style": "windows",
   "Protocol-Version": "1.3",
~~~

Chrome سليم، والبورت بيرد. يعني الفرق في **طريقة** السكربت.

### (٥) نضّف وراك، بالـ PID بس

قبل ما نكمّل: الـ Chrome ده لسه شغّال وماسك 9333. ومتصفحك الحقيقي شغّال برضه بتابّاتك.

~~~powershell
taskkill /PID $p.Id /T /F
~~~

~~~text الناتج (الأرقام بتتغيّر كل مرة)
SUCCESS: The process with PID 41536 (child process of PID 30512) has been terminated.
SUCCESS: The process with PID 33344 (child process of PID 30512) has been terminated.
...
SUCCESS: The process with PID 30512 (child process of PID 14128) has been terminated.
~~~

١١ سطر: Chrome واحد = بروسس رئيسي و ١٠ عمليات فتحها. [[/T]] بيقفل الشجرة كلها (من غيرها الأولاد ممكن يفضلوا يتامى، درس «عملية يتيمة و routes»)، و [[/F]] من غير ما يستأذن. و [[taskkill /IM chrome.exe /F]] **لأ**: ده بيقفل كل Chrome على الجهاز.

### (٤) الفرق الوحيد: المسار

السكربت اداله [[./cdp-prof]]، وإحنا اديناه [[C:\lab\shot\hand-prof]]. نجرّب النسبي بإيدنا من نفس الفولدر:

~~~powershell
$r = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9333','--user-data-dir=cdp-prof','about:blank' -RedirectStandardError rel.err -PassThru -Wait
"exit code: $($r.ExitCode)"
"stderr bytes: $((Get-Item rel.err).Length)"
Test-Path C:\lab\shot\cdp-prof
Test-Path 'C:\Program Files\Google\Chrome\Application\cdp-prof'
~~~

~~~text الناتج
exit code: 21
stderr bytes: 0
False
False
~~~

اتمسك: Chrome بيخرج بـ [[21]] من غير **ولا حرف** في الـ stderr، ومن غير ما يعمل فولدر. وفي كل التجارب خرج بعد أقل من ٢٥٠ms، فلو كبّرت مهلة السكربت لدقيقة مش هتفرق.

---

## السبب: [[21]] معناه إيه، والمسار راح فين

### الرقم من المصدر

كود الخروج مش رقم عشوائي. في سورس Chromium، ملف [[chrome/common/chrome_result_codes.h]] بيبدأ أكواد Chrome من 5 (بعد أكواد [[content]]) ويعدّ:

| الكود | الثابت | تعليقه في السورس |
|---|---|---|
| 20 | [[CHROME_RESULT_CODE_NORMAL_EXIT_CANCEL]] | |
| 21 | [[CHROME_RESULT_CODE_PROFILE_IN_USE]] | The profile was in use on another host. |
| 22 | [[CHROME_RESULT_CODE_PACK_EXTENSION_ERROR]] | Failed to pack an extension via the cmd line. |
| 24 | [[CHROME_RESULT_CODE_NORMAL_EXIT_PROCESS_NOTIFIED]] | The browser process exited early by passing the command line to another running browser. |

يعني Chrome **مقدرش يمسك البروفايل لنفسه**. (و 24 مختلف: ده لما الأمر يتبعت لمتصفح شغّال بنفس البروفايل ويفتح فيه تاب.)

ونتأكد إن 21 فعلًا «البروفايل مش بتاعي»: نشغّل Chrome headless ماسك بروفايل بمسار **كامل**، ونشغّل التاني على نفس البروفايل بسكربت قياس صغير ([[probe.js]]: بيشغّل Chrome، ويطبع كود خروجه، ويسأل [[/json]] كل 200ms):

~~~text الناتج (نسخة ماسكة C:\lab\shot\cdp-prof، والتانية بنفس المسار)
chrome exited: code 21 after 97ms
no answer: ECONNREFUSED
~~~

نفس البصمة بالظبط. يعني مع المسار النسبي Chrome فاكر إن البروفايل مش متاح.

### المسار النسبي بيتحسب من فين؟

وثيقة Chromium ([[docs/user_data_dir.md]]) بتقول إن [[--user-data-dir]] بيغيّر فولدر البروفايل، وأمثلتها كلها مسارات كاملة ([[c:\foo]] و [[/path/to/foo]])، ومش بتقول حاجة عن النسبي. فنقيس: لو Chrome بيحسب من فولدر [[chrome.exe]] ([[C:\Program Files\Google\Chrome\Application]])، يبقى ٤ خطوات لفوق توصّل لـ [[C:\]]:

~~~powershell
$r = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9336','--user-data-dir=..\..\..\..\lab\shot\from-exe-dir','about:blank' -PassThru
Start-Sleep 3
"HasExited: $($r.HasExited)"; Test-Path C:\lab\shot\from-exe-dir
taskkill /PID $r.Id /T /F
~~~

~~~text الناتج
HasExited: False
True
SUCCESS: The process with PID 8232 (child process of PID 31356) has been terminated.
~~~

اشتغل، والفولدر اتعمل في [[C:\lab\shot\from-exe-dir]]. ولو كان بيحسب من الفولدر الحالي ([[C:\lab\shot]])، الـ ٤ خطوات كانوا هيطلعوا برّه [[C:\]] خالص. يعني:

| مين | [[cdp-prof]] النسبي بيبقى |
|---|---|
| Node ([[path.resolve]]) والـ shell | [[C:\lab\shot\cdp-prof]] (من الفولدر الحالي) |
| Chrome على ويندوز | [[C:\Program Files\Google\Chrome\Application\cdp-prof]] (من فولدر [[chrome.exe]]) |
| Chromium على لينكس | من الفولدر الحالي: في كونتينر [[debian:bookworm-slim]] بـ Chromium 156، [[--user-data-dir=prof]] و [[./prof2]] اشتغلوا الاتنين، واتعملوا في [[/work/app/prof]] و [[/work/app/prof2]] |

و [[Program Files]] اليوزر العادي ميقدرش يكتب فيه، فـ Chrome مقدرش يعمل البروفايل ولا يقفله، فطلع بـ [[PROFILE_IN_USE]]. (لو الجهاز بيشغّل كأدمن، زي سيرفرات CI على ويندوز، المتوقع إنه يعمل الفولدر **جوه** Program Files ويشتغل، وده أسوأ: بروفايلات مستخبية جنب البرنامج. متجرّبش هنا لأن الجهاز مش أدمن، والـ ci بتاع الدرس بيقبل الحالتين.)

وده بيفسّر «كان شغّال»: مع [[C:\lab\shot\out\report.png]]، [[path.dirname]] رجّع مسار كامل، فالبروفايل كامل.

---

## الحل: مسار كامل، وكل خطوة تقول لو فشلت

~~~js shot2.js
// shot2.js: نفس الشغل، بمسار كامل، وكل خطوة بتقول لو فشلت
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333;
const page = process.argv[2];
const out = path.resolve(process.argv[3] || 'shot.png');   // (١) كامل من أول سطر
const prof = path.join(path.dirname(out), 'cdp-prof');      // فطلع كامل هو كمان
console.log('profile:', prof);

const chrome = spawn(CHROME, ['--headless=new', $__bt--remote-debugging-port=$__{PORT}$__bt, $__bt--user-data-dir=$__{prof}$__bt, 'about:blank']);
let exitCode = null;
chrome.on('exit', code => { exitCode = code; });             // (٢) Chrome خرج بدري؟

async function pageTarget() {
  let last = 'no answer yet';
  const deadline = Date.now() + 5000;                         // ٥ ثواني بالساعة، مش بعدد اللفّات
  while (Date.now() < deadline) {
    await new Promise(r => setTimeout(r, 200));
    if (exitCode !== null) {
      const why = exitCode === 21 ? ' (21 = PROFILE_IN_USE: البروفايل مع نسخة تانية، أو المسار مش اللي فاكره)' : '';
      throw new Error($__btchrome exited early with code $__{exitCode}$__{why}$__bt);
    }
    try {
      const res = await fetch($__bthttp://127.0.0.1:$__{PORT}/json$__bt, { signal: AbortSignal.timeout(1000) }); // (٣) متستناش للأبد
      const list = await res.json();
      const t = list.find(t => t.type === 'page');
      if (t) return t.webSocketDebuggerUrl;
      last = $__bt$__{list.length} targets, none is a page$__bt;
    } catch (e) { last = e.cause?.code || e.name; }          // احتفظ بآخر سبب
  }
  throw new Error($__btno page target on port $__{PORT} after 5s (last: $__{last})$__bt);
}

(async () => {
  const wsUrl = await pageTarget();
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const send = (method, params = {}) => new Promise(res => {
    const my = ++id;
    ws.addEventListener('message', function h(e) {
      const m = JSON.parse(e.data);
      if (m.id === my) { ws.removeEventListener('message', h); res(m.result); }
    });
    ws.send(JSON.stringify({ id: my, method, params }));
  });
  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable');
  await send('Page.navigate', { url: pathToFileURL(path.resolve(page)).href });
  await new Promise(r => setTimeout(r, 800));
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log('saved', out, fs.statSync(out).size, 'bytes');
  ws.close();
})().catch(e => { console.error('shot failed:', e.message); process.exitCode = 1; })
   .finally(() => chrome.kill());                           // (٤) متسيبش Chrome يتيم
~~~

| رقم | التغيير | بيصلّح إيه |
|---|---|---|
| (١) | [[path.resolve]] على الصورة، فالبروفايل كامل | المسار النسبي اللي Chrome بيحسبه من مكان تاني |
| (٢) | [[chrome.on('exit')]] واللوب بيبص عليه | Chrome مات بعد 200ms والسكربت مستني ٥ ثواني على الفاضي |
| (٣) | [[AbortSignal.timeout(1000)]] لكل طلب، ومهلة بالساعة ([[deadline]]) | برنامج تاني واخد البورت ومبيردّش: [[fetch]] من غير timeout بيستنى للأبد |
| (٤) | [[finally]] بيقفل Chrome حتى لو فشلنا | Chrome يتيم ماسك البورت والبروفايل للمرة الجاية |

والسكربت بقى بيطبع آخر سبب شافه بدل [[catch {}]].

~~~text الناتج: ٣ حالات
== node shot2.js page.html
profile: C:\lab\shot\cdp-prof
saved C:\lab\shot\shot.png 6348 bytes

== نسخة Chrome تانية ماسكة C:\lab\shot\cdp-prof
profile: C:\lab\shot\cdp-prof
shot failed: chrome exited early with code 21 (21 = PROFILE_IN_USE: البروفايل مع نسخة تانية، أو المسار مش اللي فاكره)

== برنامج تاني سامع على 9333 ومبيردّش (TcpListener)
profile: C:\lab\shot\out\cdp-prof
shot failed: no page target on port 9333 after 5s (last: TimeoutError)
~~~

الحالة التالتة خدت ١٠ ثواني للأمر كله (Node و Chrome يقوموا، والمهلة، وقفل Chrome). ونفس الحالة في أول نسخة من [[shot2.js]] (قبل [[AbortSignal.timeout]]) **مخلصتش أصلًا** ووقفناها بإيدنا بعد ٩٠ ثانية.

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تكبّر مهلة اللوب من ٥ لـ ٣٠ ثانية | Chrome خرج بعد أقل من ربع ثانية. هتستنى أكتر على حاجة ميتة |
| [[spawn(CHROME, args, { cwd })]] | الفولدر الحالي كان [[C:\lab\shot]] فعلًا في الخطوة (٤) وفشل. Chrome على ويندوز مش بيحسب من الـ cwd |
| تشغّل كأدمن | المتوقع إن البروفايل يتعمل جوه [[Program Files]] (متجرّبش هنا). خبّيت المشكلة ونقلتها لمكان أسوأ |
| تشيل [[--user-data-dir]] خالص | Chrome يستخدم البروفايل الافتراضي (وثيقة [[user_data_dir.md]]: بروفايلك الحقيقي بالكوكيز والإضافات)، وده مش مكان سكربت |
| [[taskkill /IM chrome.exe /F]] قبل كل تشغيل | بيقفل متصفح صاحب الجهاز بكل تابّاته، ومش هو السبب أصلًا |
| [[try { new WebSocket } catch]] وتطبع «Chrome مش جاهز» | بتغطّي الأعراض. الرسالة الصح جاية من كود خروج Chrome |

## اتأكد، ومتتكررش

- [[node shot2.js page.html]] من أي فولدر: سطر [[profile:]] لازم يكون مسار كامل، والصورة اتحفظت.
- بعد أي تشغيل (ناجح أو فاشل): [[Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" | Where-Object CommandLine -like '*lab\shot*']] فاضي.
- **أي مسار بتدّيه لبرنامج تاني**: [[path.resolve]] الأول (في PowerShell: [[Join-Path $PWD x]]، مش [[[IO.Path]::GetFullPath]]: التمرين التالت بيوريك ليه). البرنامج اللي بتشغّله ممكن يكون عنده «فولدر حالي» غير اللي في دماغك: خدمة، أو مهمة مجدولة، أو برنامج زي Chrome بيحسب من فولدره.
- **أي برنامج بتشغّله**: اقرا كود خروجه. [[21]] قالت الحكاية كلها، والسكربت الأصلي كان رميها.
- **أي استنى**: مهلة بالساعة، و timeout لكل طلب، ورسالة فيها آخر سبب.
- لو هتشغّل أكتر من نسخة مع بعض: بروفايل مؤقت لكل نسخة ([[fs.mkdtempSync]]) وبورت [[0]] (التمرين الأخير).`,
          deep: {
            why: R`الأخطاء بتبان متأخر: القيمة الغلط بتتعمل في سطر، وتتنقل في ٣ خطوات، وتنفجر في سطر رابع مالوش ذنب. اللي بيصلّح السطر اللي انفجر (يحط [[try/catch]] حوالين [[new WebSocket]]) بيخبّي المشكلة. والمسارات النسبية بالذات خطيرة لأن «نسبي لإيه» مش مكتوب في المسار نفسه: كل برنامج بيقرر، و Chrome على ويندوز قرر غير Node.`,
            how: R`[[path.resolve('cdp-prof')]] في Node بيلزق المسار على [[process.cwd()]]. لما Node يعمل [[spawn]] لـ Chrome، الـ cwd بيتورث، بس Chrome على ويندوز مش بيستخدمه للمسار ده: قاس الدرس إن [[..\..\..\..\lab\shot\from-exe-dir]] اتحسب من [[C:\Program Files\Google\Chrome\Application]]. وفي الكود ([[chrome/app/chrome_main_delegate.cc]]) Chrome بيقرا [[--user-data-dir]] ويستخدمه كفولدر البروفايل، والوثيقة مش بتقول حاجة عن النسبي. أول ما Chrome يقوم بيحاول ياخد «process singleton» على الفولدر ده (lock يضمن إن نسخة واحدة بس ماسكة البروفايل)؛ لو مقدرش، يخرج بـ [[CHROME_RESULT_CODE_PROFILE_IN_USE]] = 21. و [[/json]] على بورت الـ debugging بيرجّع لستة targets (تابّات و service workers وغيرها)، واللي نوعه [[page]] فيه [[webSocketDebuggerUrl]] اللي بيتكلم معاه الـ DevTools Protocol برسايل JSON فيها [[id]] و [[method]] و [[params]]، والرد بنفس الـ [[id]].`,
            when: R`أي سكربت بيشغّل برنامج تاني بمسار (Chrome، و ffmpeg، و git، و docker، و مهمة مجدولة، و خدمة ويندوز فولدرها الحالي [[C:\Windows\System32]]). وأي خطأ بيقول «قيمة غلط» ([[Invalid URL]]، و [[undefined]]، و [[ENOENT]]) في سطر بعيد عن المكان اللي القيمة اتعملت فيه. وأي «شغّال على لينكس وبايظ على ويندوز».`,
            mistakes: R`تصلّح السطر اللي وقع بدل أول قيمة غلط. و [[catch {}]] فاضي في لوب استنى (بيحوّل «Chrome مات» لـ «لسه بيقوم»). ومهلة بعدد اللفّات من غير timeout لكل طلب (٢٥ لفّة بقوا ٣٠ ثانية في التمرين الخامس). وتفتكر إن [[spawn]] بـ [[cwd]] بيحل مشكلة المسار النسبي. و [[[IO.Path]::GetFullPath]] في PowerShell (بيحسب من فولدر البروسس مش [[$PWD]]). و [[taskkill /IM chrome.exe]] بدل الـ PID. وتشغّل نسختين بنفس البروفايل أو نفس البورت.`
          },
          sol: R`ويندوز 11، Chrome 158.0.8127.108، Node 24.22.1، pwsh 7: [[node shot.js page.html]] ← [[DOMException [SyntaxError]: TypeError: Invalid URL]] عند [[shot.js:22:14]]، وبمسار كامل [[saved C:/lab/shot/out/report.png 6348 bytes]]. سطر الفحص: [[wsUrl = "" chrome exitCode = 21]]. [[Get-NetTCPConnection -LocalPort 9333 -State Listen]] ← [[No matching MSFT_NetTCPConnection objects found ...]]. Chrome بإيدنا بمسار كامل ← [[DevTools listening on ws://127.0.0.1:9333/devtools/browser/...]] و [[/json/version]] رد بـ [[Chrome/158.0.8127.108]]، و [[taskkill /PID ... /T /F]] قفل ١١ بروسس. بالمسار النسبي ← [[exit code: 21]] و [[stderr bytes: 0]] ومفيش فولدر. نسختين على نفس البروفايل الكامل ← [[code 21 after 97ms]]. [[..\..\..\..\lab\shot\from-exe-dir]] اشتغل واتعمل في [[C:\lab\shot]]. [[shot2.js]]: عادي [[saved ... 6348 bytes]]، وبروفايل مشغول [[chrome exited early with code 21]]، وبورت مع [[TcpListener]] [[no page target on port 9333 after 5s (last: TimeoutError)]] في ١٠ ثواني. لينكس: [[debian:bookworm-slim]] بـ Chromium 156.0.8078.129: [[prof]] و [[./prof2]] اشتغلوا واتعملوا في الفولدر الحالي. معنى 21 و 24 من [[chrome_result_codes.h]] في سورس Chromium، وكلام [[--user-data-dir]] من [[docs/user_data_dir.md]].`,
          ref: [
            { t: "Chromium: chrome/common/chrome_result_codes.h (أكواد خروج Chrome)", url: "https://chromium.googlesource.com/chromium/src/+/main/chrome/common/chrome_result_codes.h" },
            { t: "Chromium: User Data Directory (--user-data-dir)", url: "https://chromium.googlesource.com/chromium/src/+/main/docs/user_data_dir.md" },
            { t: "Chrome DevTools Protocol", url: "https://chromedevtools.github.io/devtools-protocol/" },
            { t: "Node.js: path.resolve", url: "https://nodejs.org/api/path.html#pathresolvepaths" },
            { t: "Node.js: fs.mkdtempSync", url: "https://nodejs.org/api/fs.html#fsmkdtempsyncprefix-options" },
            { t: "MDN: AbortSignal.timeout()", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static" },
            { t: "Microsoft: Get-NetTCPConnection", url: "https://learn.microsoft.com/en-us/powershell/module/nettcpip/get-nettcpconnection" },
            { t: "Microsoft: taskkill", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill" },
          ],
          pre: [
            { to: "diag/عملية يتيمة و routes", why: R`فكرة الابن اللي بيعيش بعد الأب، وليه بنقفل بالـ PID و /T` },
            { to: "ps/Get-NetTCPConnection", why: R`مين سامع على بورت` },
            { to: "node/execFile و spawn", why: R`تشغيل برنامج من Node وقراية كود خروجه` },
            { to: "node/path و import.meta.dirname", why: R`path.resolve والفولدر الحالي` },
          ],
          practice: [
            { lvl: 'سريع', t: R`دوّر بنفسك: من [[chrome_result_codes.h]] في سورس Chromium، إيه الفرق بين كود خروج Chrome [[21]] و [[24]]؟ وإزاي تقرا كود خروج Chrome من PowerShell، وإزاي من Node؟`, done: R`كاتب اسم الثابتين ومعناهم بكلامك، وسطر PowerShell وسطر Node بيطبعوا الكود، وشغّلت سطر PowerShell بمسار نسبي وطلع [[21]].`, sol: R`~~~powershell
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$r = Start-Process $chrome -ArgumentList '--headless=new','--remote-debugging-port=9333','--user-data-dir=cdp-prof','about:blank' -PassThru -Wait
"exit code: $($r.ExitCode)"
~~~

~~~js
chrome.on('exit', code => console.log('chrome exited with', code));
~~~

~~~text الناتج (سطر PowerShell)
exit code: 21
~~~

- **21 = [[CHROME_RESULT_CODE_PROFILE_IN_USE]]** («The profile was in use on another host»): Chrome مقدرش ياخد البروفايل لنفسه. يا إما نسخة تانية ماسكاه، يا إما الفولدر مش اللي إنت فاكره (حالة الدرس).
- **24 = [[CHROME_RESULT_CODE_NORMAL_EXIT_PROCESS_NOTIFIED]]**: فيه متصفح شغّال بنفس البروفايل، و Chrome بعتله الأمر (فتح فيه تاب) وخرج. مش فشل.
- الأرقام بتتعد: أكواد Chrome بتبدأ من 5 بعد أكواد [[content]] (0 عادي، 1 اتقتل، 2 علّق، 3 رسالة غلط، 4 الـ GPU).
- [[-Wait]] مهم: من غيره [[ExitCode]] فاضي لأن البروسس لسه شغّال. وفي Node، [[chrome.exitCode]] بيفضل [[null]] لحد ما يخرج.` },
            { lvl: 'سريع', t: R`اقرا وتوقّع: [[where.js]] بيطبع ٣ سطور. شغّلته من [[C:\lab\shot]]. اكتب الـ ٣ سطور قبل ما تشغّله، وبعدين قول: لو نفس السكربت على لينكس، Chromium هيحط [[prof]] فين؟
~~~js where.js
const path = require('node:path');
const exeDir = path.dirname('C:/Program Files/Google/Chrome/Application/chrome.exe');
console.log('cwd          :', process.cwd());
console.log('node resolve :', path.resolve('prof'));
console.log('chrome sees  :', path.win32.resolve(exeDir, 'prof'));
~~~`, done: R`توقعك طابق الناتج، وكاتب إن على لينكس Chromium بيحطه في الفولدر الحالي (زي Node)، وده سبب إن السكربت «شغّال على لينكس».`, sol: R`~~~text node where.js (من C:\lab\shot)
cwd          : C:\lab\shot
node resolve : C:\lab\shot\prof
chrome sees  : C:\Program Files\Google\Chrome\Application\prof
~~~

- [[path.resolve('prof')]] بيبدأ من [[process.cwd()]]، فطلع جوه [[C:\lab\shot]].
- السطر التالت مش Chrome بيتكلم، ده **حسابنا** للي Chrome بيعمله: [[path.win32.resolve(exeDir, 'prof')]] = لزق [[prof]] على فولدر [[chrome.exe]]. والدرس قاس إن ده اللي بيحصل (تجربة [[..\..\..\..\lab\shot\from-exe-dir]]).
- على لينكس: Chromium بيحسب من الفولدر الحالي. اتقاس في كونتينر [[debian:bookworm-slim]] (Chromium 156) من [[/work/app]]:

~~~text الناتج
[prof] 1 page target(s)
[./prof2] 1 page target(s)
/work/app/prof
/work/app/prof2
~~~

الغلطة الشائعة: تفتكر إن «المسار النسبي» ليه معنى واحد. معناه بيعتمد على مين بيقراه.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع (PowerShell): [[paths.ps1]] اتشغّل بـ [[pwsh -NoProfile -File paths.ps1]] من [[C:\lab]]. إيه اللي هيطلع في السطر التالت؟ وأنهي طريقة تستخدمها قبل ما تدّي مسار لـ Chrome من PowerShell؟
~~~powershell paths.ps1
Set-Location C:\lab\shot
"PWD                            : $PWD"
"[Environment]::CurrentDirectory: $([Environment]::CurrentDirectory)"
"[IO.Path]::GetFullPath         : $([IO.Path]::GetFullPath('cdp-prof'))"
"Join-Path $__bt$PWD                 : $(Join-Path $PWD 'cdp-prof')"
~~~`, done: R`توقعت إن [[GetFullPath]] هيطلع [[C:\lab\cdp-prof]] (مش [[C:\lab\shot]])، وعارف ليه، وكاتب الطريقة الصح.`, sol: R`~~~text الناتج (pwsh 7، اتشغّل من C:\lab)
PWD                            : C:\lab\shot
[Environment]::CurrentDirectory: C:\lab
[IO.Path]::GetFullPath         : C:\lab\cdp-prof
Join-Path $PWD                 : C:\lab\shot\cdp-prof
~~~

(الـ backtick قبل [[$PWD]] في السطر الأخير بيخليه يتطبع كنص بدل ما يتفك.)

- [[Set-Location]] بيغيّر فولدر **PowerShell** ([[$PWD]])، مش فولدر **البروسس** اللي ويندوز شايفه ([[[Environment]::CurrentDirectory]]). الاتنين بيبدأوا واحد ويفترقوا بعد أول [[cd]].
- [[[IO.Path]::GetFullPath]] دالة .NET، بتحسب من فولدر البروسس، فطلّعت [[C:\lab\cdp-prof]]: فولدر غلط من غير أي خطأ.
- الصح: [[Join-Path $PWD 'cdp-prof']]، أو [[$ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath('cdp-prof')]] (نفس النتيجة، وبيتعامل مع [[..]]). و [[Resolve-Path]] بيشتغل بس لو الفولدر موجود؛ لو مش موجود: [[Cannot find path 'C:\lab\shot\cdp-prof-x' because it does not exist.]]
- ونفس الفخ في أي برنامج .NET أو سكربت بتدّيه مسار نسبي من PowerShell.` },
            { lvl: 'تطبيق', t: R`صلّح الكود البايظ: في [[shot.js]] اللي في الشرح ٣ مشاكل مش مشكلة واحدة: المسار، والـ [[catch {}]]، وطريقة الاستنى. صلّحهم من غير ما تبص على [[shot2.js]]، واختبر ٣ حالات: عادي، ونسخة Chrome تانية ماسكة البروفايل، وبرنامج تاني سامع على 9333 ومبيردّش.`, done: R`الحالات التلاتة بتخلص في أقل من ١٥ ثانية، وكل واحدة برسالة بتقول السبب ([[saved]]، و [[code 21]]، و [[TimeoutError]])، ومفيش Chrome متساب بعدها.`, sol: R`الحل الكامل هو [[shot2.js]] اللي في الشرح. التغييرات بالترتيب:

~~~js
const out = path.resolve(process.argv[3] || 'shot.png');       // (١)
const prof = path.join(path.dirname(out), 'cdp-prof');
chrome.on('exit', code => { exitCode = code; });              // (٢)
const res = await fetch($__bthttp://127.0.0.1:$__{PORT}/json$__bt, { signal: AbortSignal.timeout(1000) }); // (٣)
const deadline = Date.now() + 5000;
.finally(() => chrome.kill());                                 // (٤)
~~~

ولتجربة الحالة التالتة، برنامج «واخد البورت ومبيردّش» في PowerShell:

~~~powershell
$l = [System.Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, 9333); $l.Start()
node shot2.js page.html C:\lab\shot\out\x.png
$l.Stop()
~~~

~~~text الناتج
profile: C:\lab\shot\cdp-prof
saved C:\lab\shot\shot.png 6348 bytes

profile: C:\lab\shot\cdp-prof
shot failed: chrome exited early with code 21 (21 = PROFILE_IN_USE: البروفايل مع نسخة تانية، أو المسار مش اللي فاكره)

profile: C:\lab\shot\out\cdp-prof
shot failed: no page target on port 9333 after 5s (last: TimeoutError)
~~~

- [[TcpListener]] بيقبل الاتصال ومبيبعتش رد، فـ [[fetch]] من غير timeout بيفضل مستني. أول نسخة من الحل كانت كده، ووقفناها بعد ٩٠ ثانية.
- [[path.join]] على مسار كامل بيرجّع مسار كامل؛ المهم إن [[out]] نفسه اتعمله [[resolve]].
- الغلطة الشائعة: تصلّح المسار بس. السكربت هيشتغل النهارده، وأول مرة Chrome يقع لأي سبب تاني هترجع لـ [[Invalid URL]] من غير أي فكرة.` },
            { lvl: 'تحدي', t: R`قارن وقيس: برنامج سامع على 9333 ومبيردّش. استنى بطريقتين: (أ) ٢٥ لفّة كل 200ms، و (ب) لحد ما ٥ ثواني بالساعة يخلصوا. الاتنين بـ [[AbortSignal.timeout(1000)]] لكل طلب. كل واحدة هتستسلم بعد قد إيه؟ توقّع وبعدين قيس.`, done: R`رقمين متقاسين، وجملة بتقول ليه (أ) أطول بكتير من «٥ ثواني» اللي كاتبها اللي عمل اللوب.`, sol: R`~~~js waitcmp.js
// waitcmp.js: مهلة بعدد اللفّات ولا بالساعة؟ والبورت مع برنامج مبيردّش
const net = require('node:net');
const srv = net.createServer(() => {}).listen(9333, '127.0.0.1');   // بيقبل ومبيردّش
const ask = () => fetch('http://127.0.0.1:9333/json', { signal: AbortSignal.timeout(1000) });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function byCount() { for (let i = 0; i < 25; i++) { await sleep(200); try { await ask(); } catch {} } }
async function byClock() { const end = Date.now() + 5000; while (Date.now() < end) { await sleep(200); try { await ask(); } catch {} } }
(async () => {
  for (const [name, fn] of [['by count (25 x 200ms)', byCount], ['by clock (5s)', byClock]]) {
    const t = Date.now(); await fn(); console.log($__bt$__{name}: gave up after $__{((Date.now() - t) / 1000).toFixed(1)}s$__bt);
  }
  srv.close(); process.exit(0);
})();
~~~

~~~text node waitcmp.js
by count (25 x 200ms): gave up after 30.3s
by clock (5s): gave up after 6.1s
~~~

- (أ) كل لفّة = 200ms نوم + لحد 1000ms مستني الطلب = 1.2 ثانية، × ٢٥ = ٣٠ ثانية. اللي كتب «٢٥ لفّة = ٥ ثواني» كان حاسب النوم بس.
- (ب) بيبص على الساعة، فأقصى زيادة = آخر طلب (ثانية) + نومة: ٦.١.
- [[net.createServer(() => {})]] بيقبل ومبيعملش حاجة: أسهل طريقة تقلّد «سيرفر علّق».
- في الشغل الحقيقي: مهلة بالساعة للعملية كلها، و timeout أصغر لكل طلب، والرسالة فيها آخر سبب.` },
            { lvl: 'تحدي', t: R`ابني: نسخة من السكربت تتشغّل منها نسختين **في نفس الوقت** من غير ما يضربوا في بعض. [[shot2.js]] مش هينفع: نفس البروفايل ونفس البورت. استخدم [[fs.mkdtempSync]] لبروفايل جديد كل مرة، و [[--remote-debugging-port=0]] (Chrome يختار بورت فاضي) واقرا البورت من ملف [[DevToolsActivePort]] اللي Chrome بيكتبه جوه البروفايل، وامسح البروفايل في الآخر.`, done: R`نسختين من [[shot2.js]] مع بعض: واحدة تقع بـ [[21]]. نسختين من سكربتك مع بعض: الاتنين [[saved]] على بورتين مختلفين، وبعدها مفيش فولدرات [[shot-*]] في الـ temp ولا Chrome متساب.`, sol: R`~~~js shot3.js
// shot3.js: بروفايل جديد لكل تشغيلة، وبورت يختاره Chrome، فنسختين يشتغلوا مع بعض
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const page = process.argv[2];
const out = path.resolve(process.argv[3] || 'shot.png');
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'shot-'));   // مسار كامل وفريد
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', $__bt--user-data-dir=$__{prof}$__bt, 'about:blank']);
let exitCode = null;
chrome.on('exit', code => { exitCode = code; });

async function devtoolsPort() {                       // Chrome بيكتب البورت اللي اختاره في الملف ده
  const file = path.join(prof, 'DevToolsActivePort');
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    await new Promise(r => setTimeout(r, 100));
    if (exitCode !== null) throw new Error($__btchrome exited early with code $__{exitCode}$__bt);
    if (fs.existsSync(file)) {
      const [port] = fs.readFileSync(file, 'utf8').split('\n');
      if (port) return Number(port);
    }
  }
  throw new Error('no DevToolsActivePort after 5s');
}

(async () => {
  const port = await devtoolsPort();
  const list = await (await fetch($__bthttp://127.0.0.1:$__{port}/json$__bt, { signal: AbortSignal.timeout(2000) })).json();
  const target = list.find(t => t.type === 'page');
  if (!target) throw new Error($__btport $__{port}: no page target$__bt);
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  let id = 0;
  const send = (method, params = {}) => new Promise(res => {
    const my = ++id;
    ws.addEventListener('message', function h(e) {
      const m = JSON.parse(e.data);
      if (m.id === my) { ws.removeEventListener('message', h); res(m.result); }
    });
    ws.send(JSON.stringify({ id: my, method, params }));
  });
  await new Promise(r => ws.addEventListener('open', r));
  await send('Page.enable');
  await send('Page.navigate', { url: pathToFileURL(path.resolve(page)).href });
  await new Promise(r => setTimeout(r, 800));
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log($__btport $__{port}: saved $__{path.basename(out)} $__{fs.statSync(out).size} bytes$__bt);
  ws.close();
})().catch(e => { console.error('shot failed:', e.message); process.exitCode = 1; })
   .finally(() => {
     chrome.kill();
     chrome.once('exit', () => fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }));  // امسح البروفايل المؤقت بعد ما Chrome يقفل
   });
~~~

~~~powershell
$a = Start-Job { Set-Location C:\lab\shot; node shot3.js page.html a.png 2>&1 }
$b = Start-Job { Set-Location C:\lab\shot; node shot3.js page.html b.png 2>&1 }
Receive-Job $a, $b -Wait -AutoRemoveJob
"temp profiles left: " + @(Get-ChildItem $env:TEMP -Directory -Filter 'shot-*').Count
~~~

~~~text الناتج (shot2 مرتين مع بعض، وبعدين shot3 مرتين)
profile: C:\lab\shot\out\cdp-prof
profile: C:\lab\shot\out\cdp-prof
shot failed: chrome exited early with code 21 (21 = PROFILE_IN_USE: البروفايل مع نسخة تانية، أو المسار مش اللي فاكره)
saved C:\lab\shot\out\a.png 6348 bytes

port 54036: saved a.png 6348 bytes
port 57667: saved b.png 6348 bytes
temp profiles left: 0
lab chrome left: 0
~~~

- [[fs.mkdtempSync(path.join(os.tmpdir(), 'shot-'))]] بيعمل فولدر باسم فريد ([[shot-]] + حروف عشوائية) ويرجّع **مسار كامل**، فمشكلة الدرس مش هتحصل أصلًا.
- البورت [[0]] = «النظام يختار». Chrome بيكتب البورت اللي خده في أول سطر من [[DevToolsActivePort]] (اتقاس هنا: [[54036]] و [[57667]]).
- المسح بعد [[exit]] مش قبله: Chrome لسه فاتح ملفات في البروفايل، والمسح وهو شغّال بيفشل على ويندوز. و [[maxRetries]] لأن ويندوز ساعات بيقفل الملفات متأخر شوية.
- الغلطة الشائعة: [[mkdtempSync('shot-')]] من غير [[os.tmpdir()]]: بيعمل الفولدر في الفولدر الحالي وبيرجّع اسمه **نسبي** زي ما هو (اتقاس: [[shot-fdvem6]])، فلو اديته لـ Chrome ترجع لمشكلة الدرس بالظبط.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`C=$(command -v google-chrome || command -v chromium)
mkdir -p app && cd app
"$C" --headless=new --no-sandbox --remote-debugging-port=9335 --user-data-dir=relprof about:blank >/dev/null 2>&1 & P=$!
for i in $(seq 1 150); do sleep 0.2; curl -s http://127.0.0.1:9335/json | grep -q '"type": "page"' && break; done
curl -s http://127.0.0.1:9335/json | grep -q '"type": "page"' && echo "linux: page target up"
[ -d "$PWD/relprof" ] && echo "linux: relative --user-data-dir resolved from the current folder"
kill $P; wait $P 2>/dev/null; true`, expect: [R`linux: page target up`, R`linux: relative --user-data-dir resolved from the current folder`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`$c = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
New-Item -ItemType Directory app -Force | Out-Null; Set-Location app
$p = Start-Process $c -ArgumentList '--headless=new', '--remote-debugging-port=9335', '--user-data-dir=relprof-ci', 'about:blank' -PassThru
Start-Sleep 5
$inCwd = Test-Path .\relprof-ci
$besideExe = Join-Path (Split-Path $c) 'relprof-ci'
$inExe = Test-Path $besideExe
if ($p.HasExited) { "exit code $($p.ExitCode)" } else { taskkill /PID $p.Id /T /F | Out-Null; Start-Sleep 1 }
if ($inExe) { Remove-Item $besideExe -Recurse -Force }
if (-not $inCwd -and ($inExe -or $p.ExitCode -eq 21)) { 'windows: relative --user-data-dir is not resolved from the current folder' }
$abs = Join-Path $PWD 'absprof'
$q = Start-Process $c -ArgumentList '--headless=new', '--remote-debugging-port=9335', "--user-data-dir=$abs", 'about:blank' -PassThru
Start-Sleep 4
$v = curl.exe -s http://127.0.0.1:9335/json/version | ConvertFrom-Json
if ($v.webSocketDebuggerUrl -like 'ws://127.0.0.1:9335/*' -and (Test-Path $abs)) { 'absolute path: DevTools up and profile created where asked' }
taskkill /PID $q.Id /T /F | Out-Null`, expect: [R`windows: relative --user-data-dir is not resolved from the current folder`, R`absolute path: DevTools up and profile created where asked`], timeout: 120 },
          ],
        },
        {
          cmd: "نسختين بعد الصحيان",
          title: R`الاتصال بيقع كل شوية والنفق سليم: مهمة logon اشتغلت تاني بعد صحيان الجهاز، ونسختين بيكتبوا فوق بعض`,
          learn: R`تلاقي نسختين من نفس البرنامج من سطرين [[connected]] بفرق ملي ثواني ومن أحداث ويندوز (صحيان Modern Standby و Winlogon 7001 في نفس الثانية)، وتمنعها بـ mutex اسمه مشتق من فولدر البيانات، ورقم البروسس في كل سطر لوج.`,
          out: R`النسخة التانية بتطبع [[another instance owns Local\vpnlab-... -> exiting]] وكود 3، واللوج كل سطر فيه [[[gui 46764]]].`,
          desc: R`الاتصال بيقع كل شوية والنفق نفسه سليم. اللوج فيه سطرين [[connected]] **بفرق ٥ ملي ثانية**، وخطأ [[FwpmSubLayerAdd0: already exists]] (قاعدة جدار ويندوز اتعملت مرتين)، و [[No such host is known]] وقت تحديث عنوان السيرفر.

التضييق: [[Get-ScheduledTaskInfo]] بتاع مهمة التشغيل التلقائي قال [[LastRunTime]] 18:01 والجهاز مقلعش الساعة دي. [[Get-WinEvent]] على System log: الجهاز **خرج من Modern Standby** (Kernel-Power 507) و **Winlogon 7001** (logon) في نفس الثانية. و [[Get-Process]] بـ [[StartTime]]، وعدد النسخ من [[Win32_Process]]: نسختين.

السبب: مهمة Task Scheduler عندها [[LogonTrigger]] بتأخير ٢٠ ثانية، وويندوز بيرفع حدث logon لما الجهاز يصحى من Modern Standby (حتى من غير ما تكتب باسورد أحيانًا)، فاشتغلت نسخة أدمن تانية جنب نسخة الـ tray، والاتنين كتبوا قواعد جدار و routes فوق بعض.

الحل: **mutex** اسمه مشتق من فولدر البيانات (النسخة اللي تتأخر تقفل نفسها)، وطلب إظهار نافذة النسخة الشغّالة بدل نسخة جديدة ([[ChangeWindowMessageFilterEx]] عشان UIPI يسمح لنسخة مش أدمن تكلّم نسخة أدمن)، ورقم العملية في كل سطر لوج ([[[gui 8940]]]) وسطر [[processes:]] في تقرير التشخيص. البديل المرفوض: النسخة الجديدة تقتل القديمة (ممكن تكون متصلة وشغّالة).`,
          example: R`# Windows (PowerShell): قراية بس
Get-ScheduledTaskInfo -TaskPath '\' -TaskName LabVPN | Select-Object LastRunTime, LastTaskResult
Get-WinEvent -FilterHashtable @{LogName='System'; ProviderName='Microsoft-Windows-Kernel-Power'; Id=506, 507} -MaxEvents 4 | Select-Object TimeCreated, Id
Get-WinEvent -FilterHashtable @{LogName='System'; Id=7001} -MaxEvents 4 | Select-Object TimeCreated, ProviderName
Get-CimInstance Win32_Process -Filter "Name='labvpn.exe'" | Select-Object ProcessId, ParentProcessId, CreationDate, CommandLine
$m = [Threading.Mutex]::new($false, 'Local\vpnlab-15def59f1ad147c0'); $m.WaitOne(0)
# Linux (and WSL): نفس الفكرة
flock -n 9 || exit 3`,
          lines: [
            R`مهمة التشغيل التلقائي اشتغلت إمتى آخر مرة؟ [[-TaskPath '\']] فولدر المهام الرئيسي، و [[LastRunTime]] لو وقت مش وقت إقلاع الجهاز، يبقى حاجة تانية شغّلتها (هنا: logon بعد الصحيان). [[LastTaskResult]] 0 = خلصت من غير خطأ.`,
            R`أحداث النوم والصحيان: Kernel-Power [[506]] = «داخل Modern Standby» و [[507]] = «خارج». [[-MaxEvents 4]] آخر ٤ بس.`,
            R`أحداث الـ logon: Winlogon [[7001]] = «User Logon Notification». لو وقته بالثانية زي وقت [[507]]، يبقى الصحيان عمل logon، وأي مهمة بـ [[LogonTrigger]] هتشتغل.`,
            R`كام نسخة شغّالة دلوقتي، وكل واحدة ابن مين واتعملت إمتى؟ نسختين = المشكلة. و [[ParentProcessId]] بيفرّق نسخة الـ tray (أبوها explorer) عن نسخة المهمة (أبوها svchost بتاع Task Scheduler).`,
            R`الحل: mutex بالاسم. [[Local\]] = جوه جلسة اليوزر ده (ويندوز بيفصل بين الجلسات)، والباقي hash لفولدر البيانات. [[WaitOne(0)]] «خده لو فاضي من غير ما تستنى»: [[True]] انت الأولى، [[False]] فيه نسخة.`,
            R`نفس الفكرة في لينكس: [[flock -n]] على ملف lock مفتوح على file descriptor 9. [[-n]] = متستناش، لو مقفول اخرج.`,
          ],
          try: R`على ويندوز (من غير أدمن): شغّل [[app.ps1]] اللي في الشرح في الخلفية بفولدر بيانات، وبعد ثانيتين شغّله تاني بنفس الفولدر، وتالت مرة بفولدر تاني. واقرا أحداث 506 و 507 و 7001 على جهازك وقارن الأوقات. وفي كونتينر لينكس جرّب [[app.sh]] بدون lock وبيه بفرق ٥ ملي ثانية.`,
          teach: R`## العَرَض

- الاتصال بيقع كل شوية، والنفق نفسه (السيرفر والـ routes) سليم.
- اللوج فيه:

~~~text اللوج (من الحالة الأصلية)
18:01:23.412 connected
18:01:23.417 connected
... FwpmSubLayerAdd0: already exists
... No such host is known
~~~

سطرين [[connected]] بفرق **٥ ملي ثانية**: مفيش برنامج بيتصل مرتين في ٥ ملي ثانية. ده برنامجين. و [[FwpmSubLayerAdd0: already exists]] (WFP: طبقة قواعد جدار ويندوز) = حد عمل نفس القاعدة قبله. و [[No such host is known]] وقت ما نسخة بتحدّث عنوان السيرفر والتانية غيّرت الـ DNS.

---

## التضييق

### ١. اللوج: مين كتب السطر ده؟

اللوج مكانش فيه رقم البروسس، فمكانش ينفع تعرف. أول إصلاح (قبل أي تشخيص): كل سطر فيه [[[gui 8940]]] أو [[[task 9120]]]. بعدها اتأكد: رقمين مختلفين.

### ٢. حاجة شغّلت نسخة تانية إمتى؟

~~~text Get-ScheduledTaskInfo (مهمة الأداة، الحالة الأصلية)
LastRunTime : 18:01:03
~~~

والجهاز مقلعش 18:01. المهمة عندها [[LogonTrigger]] بتأخير [[PT20S]]: يعني logon حصل 18:00:43 تقريبًا. إزاي logon من غير ما حد يدخل؟

### ٣. أحداث ويندوز

على الجهاز ده (ويندوز ١١، قراية بس):

~~~text Get-WinEvent ... Kernel-Power Id=506,507
TimeCreated           Id Msg
-----------           -- ---
11/3/2026 9:15:16 AM 507 The system is exiting Modern Standby …
11/3/2026 9:15:14 AM 506 The system is entering Modern Standby …
~~~

~~~text Get-WinEvent ... Id=7001
TimeCreated          ProviderName                 Id Msg
-----------          ------------                 -- ---
11/3/2026 9:15:16 AM Microsoft-Windows-Winlogon 7001 User Logon Notification for Customer Experience Improvement Program
~~~

**نفس الثانية**: الجهاز خرج من Modern Standby (9:15:16) وويندوز سجّل logon (9:15:16). Modern Standby (S0 low power) مش shutdown، والبرامج كلها لسه شغّالة، فنسخة الـ tray لسه موجودة. والـ logon الجديد شغّل المهمة: **نسخة تانية**.

### ٤. كام نسخة؟

~~~powershell
Get-CimInstance Win32_Process -Filter "Name='labvpn.exe'" | Select-Object ProcessId, ParentProcessId, CreationDate
Get-Process labvpn | Select-Object Id, StartTime
~~~

نسختين: واحدة [[StartTime]] بتاعها من الصبح (الـ tray)، وواحدة من 18:01 (المهمة، أبوها svchost بتاع Task Scheduler، وشغّالة أدمن لأن المهمة [[RunLevel Highest]]).

---

## المعمل ١: سباق نسختين (لينكس)

~~~bash app.sh
#!/usr/bin/env bash
# app.sh: نسخة من الأداة. LOCK=1 = قفل نسخة واحدة
log(){ echo "$(date +%T.%3N) [$1 $$] $2"; }
if [ "$LOCK" = 1 ]; then
  exec 9>/run/vpnlab.lock
  flock -n 9 || { log "$2" "another instance holds /run/vpnlab.lock -> exiting"; exit 3; }
fi
log "$2" "connected"
ip route add 0.0.0.0/1 via 10.66.0.1 dev vpnlab0 onlink 2>&1 | sed "s/^/$(date +%T.%3N) [$2 $$] /"
sleep 2
~~~

~~~text من غير lock: O bash app.sh x tray & sleep 0.005; O bash app.sh x task
10:22:18.267 [tray 4568] connected
10:22:18.273 [task 4574] connected
10:22:18.274 [task 4574] RTNETLINK answers: File exists
~~~

~~~text بـ lock
10:22:20.285 [tray 4583] connected
10:22:20.290 [task 4589] another instance holds /run/vpnlab.lock -> exiting
exit=3
~~~

نفس شكل الحالة الحقيقية: سطرين [[connected]] بفرق ٦ ملي ثانية، والتانية بتلاقي حاجة [[File exists]] (هنا route، وهناك [[FwpmSubLayerAdd0: already exists]]).

| الحتة | معناها |
|---|---|
| [[exec 9>/run/vpnlab.lock]] | افتح الملف على file descriptor رقم 9 طول عمر السكربت |
| [[flock -n 9]] | خد قفل على الـ fd ده، و [[-n]] متستناش: لو حد ماسكه ارجع فشل على طول |
| [[exit 3]] | كود مميّز: «فيه نسخة تانية»، غير أي خطأ تاني |
| قفل بيتساب لوحده | لما البروسس يموت (حتى [[kill -9]]) الـ fd بيتقفل والقفل بيروح. مفيش ملف «قديم» يعلّقك |

---

## المعمل ٢: mutex على ويندوز (من غير أدمن)

~~~powershell app.ps1
param($DataDir)
$sha  = [Security.Cryptography.SHA256]::Create()
$hash = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($DataDir.ToLowerInvariant()))[0..7] | ForEach-Object { $_.ToString('x2') })
$name = "Local\vpnlab-$hash"
$m = [Threading.Mutex]::new($false, $name)
$got = try { $m.WaitOne(0) } catch [Threading.AbandonedMutexException] { $true }
$tag = "[gui $PID]"
if (-not $got) { "$(Get-Date -f HH:mm:ss.fff) $tag another instance owns $name -> exiting"; exit 3 }
"$(Get-Date -f HH:mm:ss.fff) $tag owns $name, connecting"
Start-Sleep 6
$m.ReleaseMutex(); "$(Get-Date -f HH:mm:ss.fff) $tag released"
~~~

~~~text الناتج (ويندوز ١١، pwsh 7.6): نسخة في الخلفية بـ C:\Lab\Data، وبعدها بثانيتين نسخة بنفس الفولدر، وبعدها نسخة بفولدر تاني
12:21:56.300 [gui 42612] another instance owns Local\vpnlab-15def59f1ad147c0 -> exiting
exit=3
12:21:56.706 [gui 46248] owns Local\vpnlab-a59a03e822d3422e, connecting
12:22:02.720 [gui 46248] released
exit=0
12:21:54.333 [gui 46764] owns Local\vpnlab-15def59f1ad147c0, connecting
12:22:00.349 [gui 46764] released
~~~

| الحتة | ليه |
|---|---|
| hash لفولدر البيانات | نسختين **بفولدرين مختلفين** (نسخة portable للتجربة مثلًا) مش بيمنعوا بعض، ونسختين بنفس البيانات بيمنعوا |
| [[ToLowerInvariant()]] | [[C:\Lab\Data]] و [[c:\lab\data]] نفس الفولدر في ويندوز، فلازم نفس الاسم |
| [[Local\]] | الـ mutex جوه جلسة اليوزر. [[Global\]] بيعدّي الجلسات (محتاج صلاحيات وغالبًا مش اللي انت عايزه) |
| [[AbandonedMutexException]] | لو النسخة اللي كانت ماسكاه ماتت من غير ما تسيبه **وانت كنت فاتحه ومستني**، [[WaitOne]] بيرمي [[The wait completed due to an abandoned mutex.]]، بس انت **خدته**. فبنعتبره نجاح. (ولو محدش كان فاتحه، الـ mutex بيختفي مع آخر handle والجديد بياخد [[True]] عادي: اتجرّبوا الاتنين) |
| [[$PID]] في كل سطر | عشان أي لوج بعد كده يقولك مين قال إيه |

### النسخة التانية تعمل إيه بدل ما تقفل وخلاص؟

تبعت للنسخة الشغّالة «اظهر» (رسالة لنافذتها)، عشان المستخدم اللي داس على الأيقونة يشوف حاجة. والمشكلة: نسخة المهمة أدمن ونسخة الـ tray مش أدمن (أو العكس)، و UIPI بيمنع برنامج مستوى أقل يبعت رسايل لنافذة مستوى أعلى. الحل (من الوثائق): النسخة الأعلى تنادي [[ChangeWindowMessageFilterEx]] على نافذتها بالرسالة دي بالذات عشان تسمح بيها.

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| النسخة الجديدة تقتل القديمة | القديمة ممكن تكون متصلة وشغّالة، والقتل بيسيب routes وقواعد (قضية «عملية يتيمة و routes») |
| تشيل [[LogonTrigger]] | التشغيل التلقائي بعد الإقلاع هو المطلوب أصلًا |
| [[tasklist]] في الأول «لو فيه نسخة اخرج» | سباق: النسختين بيبصّوا في نفس الملي ثانية ومحدش شايف التاني. الـ mutex ذرّي (atomic) |
| ملف [[app.pid]] | لو البرنامج مات غصب الملف بيفضل، والتشغيل الجاي يفتكر فيه نسخة. والـ mutex والـ flock بيتسابوا لوحدهم |
| تخلّي المهمة تشتغل مرة واحدة في اليوم | الصحيان ممكن يحصل ١٠ مرات في اليوم والمشكلة في أي واحدة |

## اتأكد، ومتتكررش

- اقفل غطا اللابتوب دقيقة وافتحه، وبعد ٣٠ ثانية: [[(Get-Process labvpn).Count]] = 1، واللوج فيه سطر [[another instance ... -> exiting]] من رقم تاني.
- تقرير التشخيص فيه سطر [[processes: labvpn 8940 (started 09:02, parent explorer)]] لكل نسخة.
- كل سطر لوج فيه [[[role PID]]] من أول يوم، مش بعد ما المشكلة تحصل.
- يربط بدرس Modern Standby في تاب cmd ([[powercfg /a]] بيقولك الجهاز بيدعم [[S0 Low Power Idle]]).`,
          deep: {
            why: R`أي برنامج بيغيّر حالة مشتركة (routes، أو جدار، أو ملف إعدادات) لازم يضمن إنه الوحيد. ومصادر التشغيل كتير: اختصار، و startup، و مهمة مجدولة، و «فتح ملف مربوط بالبرنامج»، والمستخدم بيدوس مرتين. والصحيان من Modern Standby بيضيف مصدر مش متوقع لأن الجهاز «مقفلش» من وجهة نظرك.`,
            how: R`الـ mutex الـ named في ويندوز object في الكيرنل باسم في namespace الجلسة ([[Local\]]) أو العام ([[Global\]])، وأول [[WaitOne]] بيمسكه بشكل ذرّي، وبيتساب لما الـ handle يتقفل (حتى لو البروسس مات، ووقتها التالي بياخد [[AbandonedMutexException]]). و [[flock]] في لينكس قفل على الـ open file description، وبيروح لما آخر fd عليه يتقفل. و Modern Standby (S0ix) الجهاز فيه شغّال بطاقة قليلة، والخروج منه بيعمل unlock/logon notification يسجّلها Winlogon (7001)، والمهام بـ [[LogonTrigger]] بتتعامل معاه كـ logon. و UIPI (User Interface Privilege Isolation) بيمنع رسايل النوافذ من integrity أقل لأعلى إلا اللي اتسمح بيها بـ [[ChangeWindowMessageFilterEx]].`,
            when: R`أي tray app، أو أداة بتغيّر الشبكة، أو agent، أو سكربت cron/timer ممكن يتداخل مع نفسه (لو التشغيل خد أطول من الفترة). وأي لوج فيه نفس الحدث مرتين بفرق ملي ثواني، أو [[already exists]] من أمر انت متأكد إنه بيتعمل مرة واحدة.`,
            mistakes: R`تفحص بـ [[tasklist]] وتفتكر إنه قفل. وتستخدم ملف pid من غير ما تتأكد إن البروسس اللي فيه لسه هو. وتعمل الـ mutex باسم ثابت فنسخة التجربة تمنع النسخة الأساسية. وتنسى [[ToLowerInvariant]] فـ [[C:\Lab]] و [[c:\lab]] يبقوا نسختين. وتعمل [[Global\]] من غير داعي. وتقتل النسخة القديمة. وتكتب لوج من غير رقم البروسس فمتعرفش إن فيه اتنين أصلًا. وتنسى [[ReleaseMutex]] في [[finally]] (مش كارثة لأنه بيتساب مع الموت، بس أي نسخة كانت مستنياه هتاخد [[AbandonedMutexException]] ولو مش ماسكاه بـ catch هتقع).`
          },
          sol: R`ويندوز 11 (من غير أدمن): [[app.ps1]] بـ [[C:\Lab\Data]] في الخلفية ([[46764]] أخد [[Local\vpnlab-15def59f1ad147c0]])، والتانية بنفس الفولدر [[42612 ... -> exiting]] و [[exit=3]]، والتالتة بـ [[C:\Lab\Other]] أخدت [[Local\vpnlab-a59a03e822d3422e]] و [[exit=0]]. أحداث 506 و 507 و 7001 اتقريت فعلًا (507 و 7001 في نفس الثانية 9:15:16). [[Get-ScheduledTaskInfo]] اتجرّب على مهمة ويندوز مدمجة (قراية بس). المعمل ([[ubuntu:24.04]]): من غير lock سطرين [[connected]] بفرق ٦ ملي ثانية و [[RTNETLINK answers: File exists]]، وبالـ lock [[another instance holds /run/vpnlab.lock -> exiting]] و [[exit=3]].

نصوص [[FwpmSubLayerAdd0: already exists]] و [[No such host is known]] ووقت 18:01 والتأخير ٢٠ ثانية من لوج الحالة الأصلية. [[ChangeWindowMessageFilterEx]] و UIPI و [[LogonTrigger]] من وثائق Microsoft.`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: ليه سطرين [[connected]] بفرق ٥ ملي ثانية دليل على نسختين؟ وإيه الحدثين في System log اللي بيثبتوا إن الصحيان هو اللي شغّل النسخة التانية؟`, done: R`برنامج واحد مبيتصلش مرتين في ٥ ملي ثانية، والحدثين Kernel-Power [[507]] و Winlogon [[7001]] في نفس الثانية ومعاهم [[LastRunTime]] للمهمة بعدهم بـ ٢٠ ثانية.` },
            { lvl: 'تطبيق', t: R`دوّر بنفسك على جهازك (قراية بس): آخر ٥ مرات الجهاز صحي من Modern Standby، ولكل واحدة هل فيه 7001 في نفس الدقيقة. اعمل جدول بالأوقات.`, done: R`عندك جدول فيه ٥ صفوف (507 و 7001 جنب بعض)، أو كاتب إن جهازك مبيدعمش Modern Standby ومعاك سطر [[powercfg /a]] اللي بيقول كده.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: (أ) النسخة الأولى ماسكة الـ mutex واتقفلت بـ [[Stop-Process -Force]]، وبعدها نسخة جديدة عملت [[WaitOne(0)]]. (ب) نسخة تانية كانت **مستنية** بـ [[WaitOne(15000)]] من غير catch وقت ما الأولى اتقتلت. كل واحدة هتطبع إيه؟ جرّب الاتنين.`, done: R`(أ) [[True]] من غير أي خطأ: محدش كان فاتح الـ mutex غير الأولى، فلما ماتت الـ object نفسه اتشال، والجديدة عملت واحد جديد. (ب) [[MethodInvocationException: The wait completed due to an abandoned mutex.]]، ومع [[catch [Threading.AbandonedMutexException]]] بيتمسك ويعتبر نفسه خده. وكاتب إن Abandoned بيحصل بس لو حد تاني كان ماسك handle وقت الموت.` },
            { lvl: 'تطبيق', t: R`صلّح الكود: [[if (Get-Process labvpn -ErrorAction SilentlyContinue) { exit 3 }; Start-Connection]]. اكتب السيناريو اللي بيعدّي فيه نسختين، والنسخة الصح بالـ mutex.`, done: R`السيناريو: النسختين بيعملوا [[Get-Process]] في نفس الوقت والاتنين شايفين نفسهم بس (أو التانية شايفة الأولى وهي نفسها كمان [[labvpn]] فبتخرج حتى لو لوحدها!). والنسخة الصح بـ [[Threading.Mutex]] و [[WaitOne(0)]]، واتجرّبت بتشغيلين بفرق ثانية.` },
            { lvl: 'تحدي', t: R`ابني [[Use-SingleInstance]] كدالة: بترجع object فيه [[Owned]] و [[Name]]، وبتكتب في لوج مشترك [[instance PID started/blocked/released]]، و [[Remove-SingleInstance]] في [[finally]]. واختبرها بـ ٥ نسخ بتتشغّل مع بعض بـ [[Start-Process]].`, done: R`من الـ ٥ واحدة بس [[Owned=True]] والـ ٤ [[blocked]] في اللوج بأرقامهم، وبعد ما الأولى تخلص تشغيل جديد بياخده، ومفيش ولا [[AbandonedMutexException]] من غير catch.` },
            { lvl: 'تحدي', t: R`اشرحها: اكتب لزميل في ٥ سطور ليه «اقتل النسخة القديمة» حل وحش، مستخدم قضية «عملية يتيمة و routes».`, done: R`فيه: القديمة ممكن تكون متصلة (المستخدم بيقطع)، والقتل بيسيب routes وقواعد جدار ورا، والجديدة هتلاقي [[already exists]]، والصح النسخة الجديدة هي اللي تمشي وتطلب من القديمة تظهر.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`cat > app.sh <<'SH'
exec 9>"$PWD/app.lock"
flock -n 9 || { echo "[$1 $$] another instance holds the lock -> exiting"; exit 3; }
echo "[$1 $$] owns the lock"
sleep 2
SH
bash app.sh tray & sleep 0.3
bash app.sh task; echo "task exit=$?"
wait
bash app.sh later`, expect: [R`[tray`, R`owns the lock`, R`another instance holds the lock -> exiting`, R`task exit=3`, R`[later`] },
            { os: [R`windows`], sh: R`pwsh`, run: R`@'
param($DataDir)
$sha  = [Security.Cryptography.SHA256]::Create()
$hash = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($DataDir.ToLowerInvariant()))[0..7] | ForEach-Object { $_.ToString('x2') })
$m = [Threading.Mutex]::new($false, "Local\vpnlab-$hash")
$got = try { $m.WaitOne(0) } catch [Threading.AbandonedMutexException] { $true }
if (-not $got) { "blocked: another instance owns vpnlab-$hash"; exit 3 }
"owner: vpnlab-$hash"; Start-Sleep 5; $m.ReleaseMutex()
'@ | Set-Content app.ps1
$a = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PWD\app.ps1", 'C:\Lab\Data' -WindowStyle Hidden -PassThru
Start-Sleep 2
pwsh -NoProfile -File .\app.ps1 'c:\lab\DATA'; "second exit=$LASTEXITCODE"
pwsh -NoProfile -File .\app.ps1 'C:\Lab\Other'; "other exit=$LASTEXITCODE"
$a.WaitForExit()`, expect: [R`blocked: another instance owns vpnlab-15def59f1ad147c0`, R`second exit=3`, R`owner: vpnlab-a59a03e822d3422e`, R`other exit=0`], timeout: 90 },
          ],
        },
        {
          cmd: "GOMEMLIMIT والـ CPU",
          title: R`رام الـ proxy 717 MB فحطّينا GOMEMLIMIT=256MiB: الـ CPU طلع 1250% والتنزيل 68 KB/s`,
          learn: R`تقيس CPU% ورام بروسس من غير Task Manager، وتفهم ليه سقف ذاكرة أقل من الـ live heap بيخلي الـ GC يشتغل طول الوقت، وتدوّر على **مصدر** الرام (هنا جدول بيتحمّل كله) بدل السقف.`,
          out: R`جدول من برنامج Go: من غير سقف [[gc_runs=104]] و [[8287 MB/s]]، وبسقف أقل من الـ heap [[gc_runs=15381]] و [[461 MB/s]]، وبعد ما الجدول صغر [[10117 MB/s]] من غير سقف خالص.`,
          desc: R`رام Xray كانت 717 MB، فحطّينا [[GOMEMLIMIT=256MiB]] عشان «نحدّها». النتيجة: CPU **1,252%** (يعني ١٢ core تقريبًا) والتنزيل نزل لـ 68 KB/s. السقف خلّى الـ garbage collector يشتغل طول الوقت: كل ما الـ heap يقرب من 256 يجمع، والـ heap الحي (البيانات اللي لسه مستخدمة) أصلًا أكبر من كده، فمفيش حاجة يرميها، فيرجع يجمع تاني.

القياس: [[$p = Get-Process xray; $a = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $p.Refresh(); (($p.TotalProcessorTime.TotalSeconds - $a) / 5) * 100]] = CPU% (١٠٠ = core واحد كامل)، و [[$p.WorkingSet64 / 1MB]] = الرام.

السبب الحقيقي للرام: قاعدة توجيه [[geoip:private]] كانت بتحمّل ملف [[geoip.dat]] كله (كل دول العالم) في الرام عشان تطلع منه كام شبكة خاصة. الحل: قايمة CIDR صريحة ([[10.0.0.0/8]] و [[172.16.0.0/12]] و [[192.168.0.0/16]] ...) بدل [[geoip:private]]. الدرس: سقف أقل من الاستهلاك الفعلي بيحوّل الرام لـ CPU، فعالج مصدر الاستهلاك مش السقف.`,
          example: R`# Windows (PowerShell):
$p = Get-Process xray; $a = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $p.Refresh()
"{0:N0}% CPU, {1:N0} MB" -f ((($p.TotalProcessorTime.TotalSeconds - $a) / 5) * 100), ($p.WorkingSet64 / 1MB)
# Linux (and WSL): المعمل
./gclab
GOMEMLIMIT=256MiB ./gclab
GOMEMLIMIT=256MiB TABLE_MB=20 ./gclab
GODEBUG=gctrace=1 GOMEMLIMIT=256MiB ./gclab 2>&1 | head -3`,
          lines: [
            R`[[TotalProcessorTime]] مجموع وقت المعالج اللي البروسس خده من أول ما بدأ (كل الـ cores مع بعض). نصوّره، ونستنى ٥ ثواني، و [[Refresh()]] يحدّث نفس الـ object بالقيم الجديدة.`,
            R`الفرق ÷ ٥ ثواني × ١٠٠ = CPU%. ١٠٠ = core واحد مشغول طول الوقت، و ١٢٥٠ = حوالي ١٢ core ونص. ([[Task Manager]] بيقسم على عدد الـ cores فبيطلع رقم أصغر.) و [[WorkingSet64]] الرام اللي البروسس ماسكها فعلًا بالبايت، و [[/ 1MB]] ميجا.`,
            R`في المعمل: البرنامج من غير سقف. بيمسك جدول 400 MB في الرام (زي [[geoip.dat]] كله) وبيعمل «شغل» ٥ ثواني (يحجز buffer مؤقت 32KB لكل باكت)، وبيطبع عدد مرات الـ GC والشغل المنجز.`,
            R`نفس البرنامج بسقف 256MiB، أقل من الجدول اللي لازم يفضل في الرام.`,
            R`نفس السقف، بس الجدول بقى 20 MB (اللي محتاجينه بس، زي قايمة CIDR بدل الملف كله).`,
            R`[[GODEBUG=gctrace=1]] بيخلي Go يطبع سطر على stderr مع كل GC: رقمه، والوقت، والـ heap قبل وبعد، والهدف. أول ٣ سطور كفاية تشوف قد إيه بيتكرر.`,
          ],
          try: R`في كونتينر [[golang:1.23-alpine]] ابني [[gclab]] اللي في الشرح، وشغّله ٤ مرات: من غير سقف، و [[GOMEMLIMIT=256MiB]]، و [[GOMEMLIMIT=512MiB]]، و [[TABLE_MB=20]] مع [[256MiB]]. حط [[gc_runs]] و [[cpu]] و [[throughput]] في جدول. وبعدين امسح الـ image.`,
          teach: R`## العَرَض

- رام Xray: **717 MB**. كتير لأداة proxy.
- «الحل»: [[GOMEMLIMIT=256MiB]] (متغير بيئة بيقول لـ Go: حاول متعدّيش الرقم ده).
- بعدها: CPU **1,252%** والتنزيل **68 KB/s** (قبلها كان ميجات).

السقف «نجح» في الرام وكسر كل حاجة تانية.

---

## القياس الأول، من غير Task Manager

~~~powershell
$p = Get-Process xray; $a = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 5; $p.Refresh()
"{0:N0}% CPU, {1:N0} MB" -f ((($p.TotalProcessorTime.TotalSeconds - $a) / 5) * 100), ($p.WorkingSet64 / 1MB)
~~~

اتجرّب على بروسس pwsh مشغول بـ loop فاضي:

~~~text الناتج (ويندوز ١١)
cpu%=124
ws=112 MB
~~~

(١٢٤% = core وربع: الـ loop على core، و .NET نفسه شغّال على thread تاني.) وفي الحالة الحقيقية نفس السطر طلع **1,252%** بعد السقف.

| الرقم | إيه هو | مش إيه |
|---|---|---|
| [[TotalProcessorTime]] | وقت المعالج اللي اتصرف على البروسس، كل الـ threads وكل الـ cores | مش وقت ساعة |
| الفرق ÷ ثواني × ١٠٠ | ١٠٠ لكل core مشغول | مش نسبة من الجهاز كله (Task Manager بيقسم على عدد الـ cores) |
| [[WorkingSet64]] | الصفحات اللي في الرام دلوقتي | مش كل اللي البروسس حجزه (فيه حاجات في الـ page file) |

وعلى لينكس: [[ps -o %cpu,rss -p <pid>]] (متوسط من أول البروسس، مش لحظي)، أو فرق [[/proc/<pid>/stat]] (العمودين 14 و 15) زي ما عملنا في درس «حلقة التضخيم».

---

## المعمل: برنامج Go بجدول كبير

كونتينر [[golang:1.23-alpine]] (اتشال بعد التجربة) على جهاز فيه ١٦ core:

~~~go main.go
// gclab: برنامج بيمسك جدول كبير في الرام (زي geoip.dat كله) وبيعالج "باكتس" طول الوقت
package main

import (
	"fmt"
	"os"
	"runtime"
	"syscall"
	"time"
)

var table [][]byte // البيانات اللي فاضلة في الرام طول الوقت (live heap)
var sink []byte

func cpuSeconds() float64 {
	var ru syscall.Rusage
	syscall.Getrusage(syscall.RUSAGE_SELF, &ru)
	return float64(ru.Utime.Sec+ru.Stime.Sec) + float64(ru.Utime.Usec+ru.Stime.Usec)/1e6
}

func main() {
	mb := 400
	if os.Getenv("TABLE_MB") != "" {
		fmt.Sscan(os.Getenv("TABLE_MB"), &mb)
	}
	for i := 0; i < mb; i++ {
		b := make([]byte, 1<<20)
		b[0] = byte(i)
		table = append(table, b)
	}
	start, c0 := time.Now(), cpuSeconds()
	var m0 runtime.MemStats
	runtime.ReadMemStats(&m0)
	done := 0
	for time.Since(start) < 5*time.Second { // "ترافيك": كل باكت buffer مؤقت 32KB
		sink = make([]byte, 32<<10)
		sink[0] = table[done%len(table)][0]
		done++
	}
	var m runtime.MemStats
	runtime.ReadMemStats(&m)
	wall := time.Since(start).Seconds()
	fmt.Printf("table=%dMB GOMEMLIMIT=%s heap=%dMB gc_runs=%d cpu=%.0f%% throughput=%.0f MB/s\n",
		mb, os.Getenv("GOMEMLIMIT"), m.HeapAlloc>>20, m.NumGC-m0.NumGC,
		(cpuSeconds()-c0)/wall*100, float64(done)*32/1024/wall)
}
~~~

| الحتة | بتمثّل إيه |
|---|---|
| [[table]] | الـ live heap: بيانات لازم تفضل (جدول [[geoip.dat]]). الـ GC مش هيقدر يرميها مهما اشتغل |
| [[sink = make(...)]] | الترافيك: buffer مؤقت لكل باكت بيتساب على طول. ده الزبالة اللي الـ GC بيجمعها |
| [[m.NumGC - m0.NumGC]] | كام مرة الـ GC اشتغل في الخمس ثواني |
| [[Getrusage]] | وقت المعالج للبروسس كله (كل الـ threads، ومنهم الـ GC)، زي [[TotalProcessorTime]] |

~~~bash
docker run --rm -v "$PWD:/src" -w /src golang:1.23-alpine sh -c 'go mod init gclab >/dev/null 2>&1; go build -o gclab . && ./gclab && GOMEMLIMIT=256MiB ./gclab && GOMEMLIMIT=256MiB TABLE_MB=20 ./gclab && TABLE_MB=20 ./gclab'
docker rmi golang:1.23-alpine
~~~

~~~text الناتج
table=400MB GOMEMLIMIT= heap=532MB gc_runs=104 cpu=111% throughput=8287 MB/s
table=400MB GOMEMLIMIT=256MiB heap=400MB gc_runs=15381 cpu=187% throughput=461 MB/s
table=20MB GOMEMLIMIT=256MiB heap=40MB gc_runs=2459 cpu=124% throughput=10117 MB/s
table=20MB GOMEMLIMIT= heap=23MB gc_runs=2437 cpu=123% throughput=10020 MB/s
~~~

| الحالة | الـ GC | الشغل | الرام |
|---|---|---|---|
| جدول 400، من غير سقف | 104 مرة | 8287 MB/s | 532 MB |
| جدول 400، سقف 256 | **15,381 مرة** (×148) | **461 MB/s** (÷18) | 400 MB |
| جدول 20، سقف 256 | 2,459 | 10,117 MB/s | 40 MB |
| جدول 20، من غير سقف | 2,437 | 10,020 MB/s | 23 MB |

- السقف «وفّر» 132 MB بس (532 ← 400)، لأن الـ 400 دول لازم يفضلوا. ودفع تمنهم الشغل **÷18**.
- لما الجدول صغر، السقف بقى مالوش أثر (الـ heap أصلًا تحته)، والشغل أحسن من الأصل.
- الـ CPU في المعمل طلع 187% مش 1250% لأن البرنامج ده فيه thread شغل واحد، والـ GC في Go بياخد لحد ٥٠% تقريبًا من الـ CPU لما يكون محصور بالسقف. Xray فيه threads كتير بتعمل allocation، فكل الـ cores اتشغلت.

---

## ليه السقف عمل كده؟

[[GOMEMLIMIT]] مش «ممنوع تعدّي». ده «لما تقرب منه، اجمع زبالة أكتر». الـ GC بيشتغل لما الـ heap يوصل لهدف، والهدف عادةً ضعف الـ live heap ([[GOGC=100]]). مع السقف، الهدف بيبقى **السقف** لو أقل. فلو الـ live heap (400) أكبر من السقف (256)، الهدف اتعدّى من الأول، فالـ GC بيشتغل على طول، ويخلص من غير ما يلاقي حاجة كبيرة يرميها (الجدول لازم يفضل)، وأول buffer جديد يعدّي الهدف تاني. ده اسمه **GC death spiral**، و Go بيحد الـ GC بحوالي ٥٠% من الـ CPU عشان البرنامج ميقفش خالص، بس حتى كده الشغل بيقع.

---

## السبب الحقيقي للـ 717 MB

قاعدة في إعداد التوجيه:

~~~json
{ "type": "field", "outboundTag": "direct", "ip": ["geoip:private"] }
~~~

[[geoip:private]] معناها «الشبكات الخاصة من ملف [[geoip.dat]]». و Xray لما يشوف [[geoip:]] بيحمّل الملف (فيه كل دول العالم) ويطلع منه الجزء ده. والحل: القايمة نفسها صريحة:

~~~json
{ "type": "field", "outboundTag": "direct",
  "ip": ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16", "169.254.0.0/16", "fc00::/7"] }
~~~

(وخلي بالك: [[10.66.0.0/24]] بتاع الكارت و multicast لازم يتمسكوا قبلها بقاعدة [[block]]: درس «حلقة التضخيم» في تاب net. القضيتين حصلوا في نفس الأسبوع على نفس الأداة.)

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[GOMEMLIMIT]] أقل من الاستهلاك | ده اللي عمل المشكلة |
| [[GOMEMLIMIT]] أعلى من الـ live heap بهامش | مقبول كشبكة أمان، بس مبيصغّرش الـ 717 |
| [[GOGC=50]] | الـ GC أكتر والرام أقل شوية، والجدول لسه موجود |
| Job Object بسقف رام على ويندوز | البرنامج يقع لما يوصل للسقف بدل ما يبطّأ |
| Restart كل ساعة | بيخبّي المشكلة ويقطع المستخدمين |

## اتأكد، ومتتكررش

- بعد ما شلت [[geoip:private]]: [[WorkingSet64]] نزل لعشرات الميجات، والـ CPU في الراحة قريب من صفر، والتنزيل رجع.
- قيس الـ live heap الأول (في Go: [[runtime.ReadMemStats]] و [[HeapAlloc]] بعد GC، أو [[pprof]]) قبل ما تفكر في أي سقف.
- السقف لو موجود: فوق الـ live heap بهامش (مثلًا ×1.5)، ومعاه مراقبة لـ [[gc_runs]] أو CPU في الراحة.
- يربط بدرس [[GOMEMLIMIT]] في تاب go.`,
          deep: {
            why: R`السقف بيعالج الرقم اللي في Task Manager، مش السبب. ولو السبب بيانات لازم تفضل في الرام، السقف بيحوّل «رام كتير» لـ «CPU كتير وشغل قليل»، وده أسوأ بكتير للمستخدم. والسؤال الصح: الرام دي **فيها إيه**، ومحتاجينها كلها؟`,
            how: R`GC في Go concurrent: بيبدأ دورة لما الـ heap يوصل لهدف، والهدف = live heap × (1 + GOGC/100)، أو [[GOMEMLIMIT]] لو أقل. مع سقف تحت الـ live heap، كل allocation صغيرة بتعدّي الهدف فبتبدأ دورة. و Go بيحط حد (حوالي ٥٠% من وقت الـ CPU في نافذة زمنية) للـ GC تحت السقف عشان البرنامج ميتجمدش، والباقي بيتقسم على threads البرنامج اللي هي كمان بتساعد في الـ GC (mark assist) لما تعمل allocation، وده اللي بيبطّأ الشغل. و [[runtime.MemStats.NumGC]] عدّاد الدورات، و [[GODEBUG=gctrace=1]] سطر لكل دورة.`,
            when: R`أي برنامج Go (أو Java بـ [[-Xmx]]، أو Node بـ [[--max-old-space-size]]) الرام بتاعه كبيرة وحد عايز «يحدّها». وأي CPU عالي ظهر فجأة بعد تغيير إعدادات ذاكرة. وكل ما حد يقول «حط limit في الـ container» على برنامج مش عارف هو شايل إيه.`,
            mistakes: R`تحط السقف من غير ما تعرف الـ live heap. وتقيس CPU من Task Manager وتقارنه بأرقام [[TotalProcessorTime]] (واحد مقسوم على الـ cores والتاني لأ). وتفتكر [[GOMEMLIMIT]] حد صارم (مش بيمنع، بيجري ورا). وتنسى إن [[geoip:]] و [[geosite:]] بيحمّلوا ملفات كاملة. وتقيس الرام لحظة واحدة (الـ GC بيخليها تطلع وتنزل)، بدل متوسط أو بعد GC.`
          },
          sol: R`المعمل ([[golang:1.23-alpine]] على ١٦ core، واتشال بعدها): [[table=400MB GOMEMLIMIT= heap=532MB gc_runs=104 cpu=111% throughput=8287 MB/s]]، و [[GOMEMLIMIT=256MiB]]: [[gc_runs=15381 cpu=187% throughput=461 MB/s]]، و [[TABLE_MB=20]] بالسقف: [[gc_runs=2459 cpu=124% throughput=10117 MB/s]]، ومن غيره [[10020 MB/s]]. وفي نسخة الـ ci (جدول 300 MB وثانيتين): [[gc_runs=53]] من غير سقف و [[gc_runs=6715]] بسقف 200MiB والشغل من [[504607]] لـ [[27349]].

قياس [[TotalProcessorTime]] اتجرّب على ويندوز 11 على بروسس pwsh مشغول ([[cpu%=124]] و [[ws=112 MB]]). أرقام 717 MB و 1,252% و 68 KB/s من الحالة الأصلية، وسلوك [[geoip:private]] من وثائق Xray وسلوك [[GOMEMLIMIT]] من وثائق Go (A Guide to the Go Garbage Collector).`,
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: [[GOMEMLIMIT]] بيعمل إيه بالظبط؟ وليه سقف تحت الـ live heap بيرفع الـ CPU؟ جملتين.`, done: R`بيخلّي الـ GC يجمع أكتر لما الـ heap يقرب منه (مش حد صارم)، وتحت الـ live heap الـ GC بيشتغل طول الوقت ومبيلاقيش حاجة يرميها فالـ CPU بيروح عليه.` },
            { lvl: 'تطبيق', t: R`قيس على جهازك: اختار بروسس شغّال (المتصفح مثلًا) واحسب CPU% بفرق [[TotalProcessorTime]] على ١٠ ثواني، وقارنه بعمود CPU في Task Manager في نفس الوقت. اشرح الفرق برقم.`, done: R`عندك الرقمين، والفرق قريب من عدد الـ cores (مثلًا ٢٤٠% عندك = ١٥% في Task Manager على ١٦ core)، وكاتب المعادلة.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في [[gclab]] بجدول 400، توقّع [[gc_runs]] والشغل لـ [[GOMEMLIMIT]] = 384MiB و 512MiB و 1GiB. اكتب التوقع وبعدين شغّل وحط جدول.`, done: R`توقعت إن 384 لسه وحش (أقل من 400)، و 512 قريب من بدون سقف، و 1GiB زي بدون سقف، والجدول طابق تقريبًا، وكاتب النقطة اللي الأداء بيقع عندها.` },
            { lvl: 'تطبيق', t: R`صلّح الإعداد ده من غير ما تحمّل ملفات geo: [[{"outboundTag": "direct", "ip": ["geoip:private", "geoip:eg"]}]] و [[{"outboundTag": "block", "domain": ["geosite:category-ads"]}]]. إيه اللي ينفع يتكتب صريح وإيه اللي محتاج الملف فعلًا؟`, done: R`[[geoip:private]] اتبدّل بقايمة CIDR صريحة، و [[geoip:eg]] و [[geosite:category-ads]] كاتب إنهم محتاجين الملف فعلًا (لستة طويلة بتتحدّث)، فالقرار: محتاجهم؟ ولو آه يتقاس الرام بيهم ومن غيرهم.` },
            { lvl: 'تحدي', t: R`زوّد [[gclab]]: thread بيطبع كل ثانية [[heap]] و [[gc_runs]] في الثانية دي و [[cpu%]] لحظي، وشغّله بسقف 256 وارسم (بالنص) الأرقام ١٠ ثواني. فين الـ death spiral باين؟`, done: R`عندك ١٠ سطور، و [[gc_runs]] في الثانية بالآلاف مع السقف والعشرات من غيره، والـ heap واقف عند ~400 مع السقف، وكاتب إن ده الشكل اللي تدوّر عليه في أي برنامج.` },
            { lvl: 'تحدي', t: R`اكتب اختبار: [[mem_test.go]] بيتأكد إن البرنامج بتاعك (gclab بقايمة صغيرة) الـ live heap بتاعه بعد التحميل أقل من 50 MB ([[runtime.GC()]] ثم [[ReadMemStats]] ثم [[HeapAlloc]]). وخليه يفشل لو حد رجّع الجدول الكبير.`, done: R`[[go test]] بيعدّي بـ [[TABLE_MB=20]] ويفشل بـ [[TABLE_MB=400]] برسالة فيها الرقم، وبيخلص في أقل من ثانيتين.` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, run: R`cat > main.go <<'GO'
package main

import (
	"fmt"
	"os"
	"runtime"
	"time"
)

var table [][]byte
var sink []byte

func main() {
	for i := 0; i < 300; i++ {
		table = append(table, make([]byte, 1<<20))
	}
	var m0, m runtime.MemStats
	runtime.ReadMemStats(&m0)
	start, done := time.Now(), 0
	for time.Since(start) < 2*time.Second {
		sink = make([]byte, 32<<10)
		done++
	}
	runtime.ReadMemStats(&m)
	fmt.Printf("limit=%s gc_runs=%d work=%d\n", os.Getenv("GOMEMLIMIT"), m.NumGC-m0.NumGC, done)
}
GO
go build -o gclab main.go
TIMEFORMAT='%U %S'
{ time ./gclab | tee a.txt; } 2> ta.txt
{ time GOMEMLIMIT=200MiB ./gclab | tee b.txt; } 2> tb.txt
a=$(grep -o 'gc_runs=[0-9]*' a.txt | cut -d= -f2); b=$(grep -o 'gc_runs=[0-9]*' b.txt | cut -d= -f2)
[ "$b" -gt $((a * 10)) ] && echo "limit below live heap: gc runs x10 or more"
echo "CPU seconds (user sys), without then with the limit:"; cat ta.txt tb.txt`, expect: [R`limit=200MiB gc_runs=`, R`limit below live heap: gc runs x10 or more`], timeout: 180 },
            { os: [R`windows`], sh: R`pwsh`, run: R`$p = Start-Process pwsh -ArgumentList '-NoProfile', '-Command', '$e = (Get-Date).AddSeconds(5); while ((Get-Date) -lt $e) {}' -PassThru -WindowStyle Hidden
Start-Sleep 1
$a = $p.TotalProcessorTime.TotalSeconds; Start-Sleep 2; $p.Refresh()
$cpu = (($p.TotalProcessorTime.TotalSeconds - $a) / 2) * 100
if ($cpu -ge 50) { 'busy loop uses at least half a core' } else { "cpu=$cpu" }
'{0:N0} MB' -f ($p.WorkingSet64 / 1MB) -replace '^\d[\d,]*', 'N'
$p.WaitForExit()`, expect: [R`busy loop uses at least half a core`, R`N MB`] },
          ],
        },
        {
          cmd: "npm run build وقع بـ exit 134: heap out of memory",
          title: "npm run build بيقف بـ exit 134 و «JavaScript heap out of memory» ومفيش غلط في الكود: اقرا أول سطر في الخطأ عشان تعرف هو حد Node ولا ذاكرة الجهاز كلها، قبل ما ترفع --max-old-space-size",
          learn: R`تفرّق بين نوعين من «heap out of memory»: [[Reached heap limit]] (Node وصل للحد اللي اتحددله، فرفع [[--max-old-space-size]] أو تقليل الاستهلاك هو الحل) وأخطاء الـ allocation التانية لما الجهاز نفسه مش لاقي ذاكرة (رفع الحد بيطلب ذاكرة مش موجودة). تقيس الذاكرة الفاضية بجد على ويندوز ([[FreeVirtualMemory]] مش بس الـ RAM)، وتعرف ليه نفس المشكلة بتطلع [[134]] من Node و [[137]] من container اتقتل.`,
          out: R`[[FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory]] و [[exit=134]] من [[npm run build]]. وفي container بحد ٣٠٠ ميجا والـ heap مسموحله ٢ جيجا: مفيش ولا رسالة، و [[exit=137]] و [[OOMKilled=true]].`,
          desc: R`[[npm run build]] بيقف بعد شوية بـ [[exit 134]]، وفوق في اللوج سطور [[Last few GCs]] و [[FATAL ERROR … JavaScript heap out of memory]]. الكود متغيرش.
1. **العَرَض:** [[134]] = البرنامج عمل abort (128 + 6). و [[FATAL ERROR]] من V8 (المحرك جوه Node).
2. **التضييق الأول: اقرا الجملة اللي بعد [[FATAL ERROR:]].** [[Reached heap limit]] = Node وصل لحده. جملة تانية زي [[NewSpace::EnsureCurrentCapacity Allocation failed]] = الطلب من النظام نفسه فشل.
3. **التضييق التاني: الجهاز فيه كام فاضي؟** [[FreeVirtualMemory]] على ويندوز (الـ RAM + الـ pagefile اللي لسه متحجزش)، وأكبر البرامج استهلاكًا.
4. **السبب في الحالة الأولى:** البناء محتاج أكتر من الحد. **في التانية:** برامج تانية (container، WSL، متصفح) واخدة ذاكرة الجهاز.
5. **الحل:** الأولى: [[NODE_OPTIONS=--max-old-space-size=4096]]. التانية: فضّي ذاكرة (اقفل اللي مش محتاجه) وبعدين ابني. رفع الحد في التانية ملوش لازمة.
6. **التأكيد:** البناء خلص بـ [[exit=0]]، وقيس الفاضي قبل وبعد.`,
          example: R`npm run build; echo "exit=$?"
node --max-old-space-size=200 build2.js; echo "exit=$?"
NODE_OPTIONS=--max-old-space-size=4096 npm run build
docker run --name lab-oom --memory=300m --memory-swap=300m -v "$(pwd -W)":/app -w /app node:22-alpine node --max-old-space-size=2048 build2.js
docker inspect lab-oom --format 'OOMKilled={{.State.OOMKilled}} ExitCode={{.State.ExitCode}}'
(Get-CimInstance Win32_OperatingSystem).FreeVirtualMemory / 1MB`,
          lines: [
            R`البناء بيقع، و [[$?]] = [[134]] (npm بيرجّع نفس كود البرنامج اللي جواه).`,
            R`نفس البناء مباشرة بحد ٢٠٠ ميجا للـ heap: [[Reached heap limit]] و [[134]]. ده المعمل اللي بيعيد الخطأ في ثانية.`,
            R`[[NODE_OPTIONS]] بيوصل لكل [[node]] بيتشغّل من الأمر ده، حتى اللي npm أو أداة البناء بيشغّلوه. [[4096]] = ٤ جيجا للـ heap.`,
            R`container محدود بـ ٣٠٠ ميجا ([[--memory]]، ومن غير swap زيادة) وجواه Node مسموحله ٢ جيجا: Node بيطلب، والنظام بيقتله قبل ما يوصل لحده.`,
            R`بيسأل Docker الـ container ده خلص إزاي: [[OOMKilled=true]] و [[ExitCode=137]] (128 + 9، SIGKILL).`,
            R`PowerShell: الذاكرة الافتراضية الفاضية بالجيجا (القيمة بالـ KB، فالقسمة على [[1MB]] = جيجا). دي اللي بتقرر إذا طلب ذاكرة جديد هيتقبل.`,
          ],
          try: R`اعمل [[build2.js]] اللي في الشرح وشغّله بـ [[--max-old-space-size=200]] ثم [[400]]. الوقوع اتأخر قد إيه؟ وبعدين شغّله جوه [[docker run --memory=300m]] بحد [[2048]]: نفس الرسالة؟`,
          teach: R`## ١. المعمل: بناء بيكبر في الذاكرة

~~~js build2.js
// lab "build": keeps every page it renders in memory (real, non-shared strings)
const pages = [];
for (let i = 0; ; i++) {
  pages.push(Buffer.alloc(1e6, i % 256).toString('latin1'));
  if (i % 100 === 0) console.log('pages', i, Math.round(process.memoryUsage().rss / 1048576) + ' MB rss');
}
~~~

كل لفة بتعمل نص حجمه ميجا وبتحتفظ بيه، زي أداة بناء بتحفظ كل صفحة لحد الآخر. [[rss]] = الذاكرة اللي البرنامج واخدها فعلًا من الجهاز.

~~~json package.json
{"name":"lab-site","version":"1.0.0","scripts":{"build":"node --max-old-space-size=200 build2.js"}}
~~~

## ٢. العَرَض

~~~bash
npm run build; echo "exit=$?"
~~~

~~~text Git Bash على ويندوز (Node 24)
pages 0 58 MB rss
pages 100 178 MB rss
pages 200 304 MB rss

<--- Last few GCs --->
[7816:00000244C3EB2000]      181 ms: Mark-Compact 147.4 (276.9) -> 147.3 (276.6) MB, …

FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory
----- Native stack trace -----
 1: 00007FF7BC656536 node::SetAbortHandler+54
 2: 00007FF7BC656A74 node::OnFatalError+1284
 …
exit=134
~~~

اقراه من تحت لفوق:

- **[[exit=134]]:** ١٢٨ + ٦. الـ ٦ هي إشارة [[SIGABRT]]: البرنامج قفل نفسه عن قصد. نفس الرقم على لينكس ([[node:22-alpine]] طلّع [[134]] برضه).
- **[[Native stack trace]]:** أماكن جوه Node نفسه. مش هتلاقي فيها ملف من مشروعك، ومتضيعش وقت فيها.
- **[[FATAL ERROR: Reached heap limit]]:** **دي** الجملة المهمة. V8 جرّب ينضّف (الـ GC) ومالقاش مكان، والـ heap وصل للحد المسموح.
- **[[Last few GCs]]:** [[147.4 -> 147.3]] = التنضيف رجّع ٠.١ ميجا بس. يعني الذاكرة مش «زبالة»، دي حاجات البرنامج لسه ماسكها.

## ٣. نوعين، وحلّين مختلفين

| أول جملة بعد [[FATAL ERROR:]] | معناها | الحل |
|---|---|---|
| [[Reached heap limit Allocation failed]] | Node وصل للحد اللي اتحددله (افتراضي أو من [[--max-old-space-size]]) | ارفع الحد لو الجهاز فيه مكان، أو قلّل اللي البناء ماسكه |
| [[NewSpace::EnsureCurrentCapacity Allocation failed]] أو غيرها من غير «heap limit» | V8 طلب ذاكرة من النظام **قبل** ما يوصل للحد، والنظام رفض | فضّي ذاكرة الجهاز. رفع الحد مش هيفرق |

النوع التاني اتشاف في الحالة الحقيقية: [[--max-old-space-size=2048]] ماحلّش، لأن المشكلة مكانتش في الحد. (النوع ده مش متعاد في المعمل: محتاج تملا ذاكرة الجهاز كله، وده مش أمان على جهاز شغال.)

## ٤. الجهاز فيه كام فعلًا؟ (ويندوز)

~~~powershell
$os = Get-CimInstance Win32_OperatingSystem
"{0:N1} GB free RAM of {1:N1} GB; {2:N1} GB free virtual (commit)" -f ($os.FreePhysicalMemory/1MB), ($os.TotalVisibleMemorySize/1MB), ($os.FreeVirtualMemory/1MB)
~~~

~~~text
13.0 GB free RAM of 31.4 GB; 8.6 GB free virtual (commit)
~~~

- **[[FreePhysicalMemory]]:** الـ RAM الفاضية دلوقتي.
- **[[FreeVirtualMemory]]:** «الـ commit» الفاضي: الـ RAM + الـ pagefile، ناقص اللي البرامج **حجزته** (حتى لو مستخدمتهوش). ويندوز بيرفض أي طلب ذاكرة لما ده يخلص، حتى لو Task Manager بيقول فيه RAM فاضية. عشان كده الرقم ده أقل من الـ RAM الفاضية هنا (٨.٦ مقابل ١٣).
- القيم بالـ KB، فالقسمة على [[1MB]] (= ١٠٤٨٥٧٦) بتدي جيجا.

في الحالة الحقيقية [[FreeVirtualMemory]] كان ٣.٧ جيجا بس، والبناء محتاج أكتر.

**مين واخد الذاكرة؟**

~~~powershell
Get-Process | Sort-Object PrivateMemorySize64 -Descending | Select-Object -First 5 Name, Id, @{n='MB';e={[math]::Round($_.PrivateMemorySize64/1MB)}}
~~~

[[PrivateMemorySize64]] = الذاكرة اللي البرنامج حاجزها لنفسه (اللي بتتحسب من الـ commit). في الحالة الحقيقية أكبرهم كان [[vmmemWSL]] (الآلة الافتراضية بتاعة WSL و Docker Desktop) بـ ٢.٢ جيجا. الحل كان إيقاف الـ containers و Docker Desktop وقت البناء، وبعدها البناء نجح والفاضي بقى ٥.٩ جيجا. (لو بتجرّب: اقفل بس اللي انت شغّلته ومش محتاجه.)

## ٥. الحل للنوع الأول: ارفع الحد صح

~~~bash
NODE_OPTIONS=--max-old-space-size=4096 npm run build
~~~

- [[NODE_OPTIONS]] بيوصل لكل عملية [[node]] بيبدأها الأمر، حتى لو أداة البناء بتشغّل node جوه node. [[node --max-old-space-size=4096 …]] مباشرة بيأثر على العملية دي بس.
- الرقم بالميجا. متحطش رقم أكبر من الـ commit الفاضي: الحد مش ذاكرة، ده «مسموح تطلب لحد هنا».
- المشروع ده نفسه (الموقع اللي بتقرا فيه) بيبني فحوصاته بـ [[NODE_OPTIONS=--max-old-space-size=4096 npm run check]] لنفس السبب.
- في PowerShell: [[$env:NODE_OPTIONS = '--max-old-space-size=4096'; npm run build]].

## ٦. لما الجهاز (أو الـ container) يخلص قبل الحد

~~~bash
docker run --name lab-oom --memory=300m --memory-swap=300m -v "$(pwd -W)":/app -w /app node:22-alpine node --max-old-space-size=2048 build2.js > /dev/null 2>&1; echo "exit=$?"
docker inspect lab-oom --format 'OOMKilled={{.State.OOMKilled}} ExitCode={{.State.ExitCode}}'
docker rm lab-oom
~~~

~~~text
exit=137
OOMKilled=true ExitCode=137
~~~

Node مسموحله ٢ جيجا، بس الـ container كله ٣٠٠ ميجا. النظام قتله ([[137]] = ١٢٨ + ٩، [[SIGKILL]]) **من غير ولا رسالة** من Node، لأنه مالحقش. ده شكل «رفع الحد فوق المتاح»: بدل [[FATAL ERROR]] واضح، البرنامج بيختفي. على سيرفر لينكس من غير Docker بتشوف ده في [[dmesg]] كـ [[Out of memory: Killed process]].

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| ترفع [[--max-old-space-size]] كل ما يقع | لو المشكلة ذاكرة الجهاز، بتطلب أكتر من اللي مش موجود. |
| تدوّر في الـ Native stack trace | أماكن جوه V8، مفيهاش كودك. |
| تعيد التشغيل لحد ما يعدّي | ممكن يعدّي لو برنامج تاني قفل بالصدفة، والمرة الجاية يقع تاني. قيس الأول. |`,
          deep: {
            why: R`Node بيحدد للـ heap حد (بيعتمد على ذاكرة الجهاز والنسخة)، والحد ده بيحميك من برنامج ياكل الجهاز. لما البناء يكبر، بيوصل للحد فيقف بـ [[Reached heap limit]]. بس ممكن يقف قبلها لو النظام نفسه رفض يديله ذاكرة، والرسالة ساعتها مختلفة. نفس الكلمات «heap out of memory» في الاتنين، فاللي بيقرا آخر السطر بس بيعمل الحل الغلط.`,
            how: R`(١) اقرا الجملة اللي بعد [[FATAL ERROR:]] مباشرة. (٢) لو [[Reached heap limit]]: ارفع الحد بـ [[NODE_OPTIONS]] بقيمة أقل من الذاكرة الفاضية، أو قسّم البناء. (٣) لو غيرها، أو رفع الحد ماغيّرش حاجة: قيس [[FreeVirtualMemory]] و [[Get-Process]] مترتب بـ [[PrivateMemorySize64]]، وفضّي ذاكرة. (٤) في container: [[docker inspect … OOMKilled]] و [[docker stats]]. (٥) بعد الحل: قيس تاني وسجّل الرقم، عشان المرة الجاية تعرف البناء محتاج قد إيه.`,
            when: R`بناء Next.js أو Vite أو webpack لمشروع كبير، و TypeScript على مشروع كبير ([[tsc]])، وأي أداة بتحمّل ملفات كتير في الذاكرة، خصوصًا على لابتوب شغال عليه Docker Desktop أو WSL أو متصفح بتابات كتير، أو CI runner ذاكرته صغيرة.`,
            mistakes: R`- تفتكر [[134]] معناها غلط في الكود.
- [[--max-old-space-size=16384]] على جهاز ٨ جيجا.
- تحط الخيار في [[package.json]] بعد اسم السكربت ([[node build.js --max-old-space-size=…]]): كده بيوصل للسكربت كـ argument مش لـ Node. لازم قبل اسم الملف.
- تبص على الـ RAM الفاضية في Task Manager وتنسى الـ commit.`,
          },
          sol: R`اتجرّب على ويندوز (Node 24.22.1، npm 11) من Git Bash و PowerShell 7، وفي Docker بـ [[node:22-alpine]] (Node 22.24.0) لكود [[134]] على لينكس وللـ container المحدود. الحالة الأصلية (الجهاز كله قرّب يخلّص، و [[NewSpace::EnsureCurrentCapacity]]) متعادتش لأنها محتاجة تملا ذاكرة الجهاز؛ رسالتها وأرقامها من الحالة الحقيقية، والجدول من وثائق Node عن [[--max-old-space-size]]. سطر [[dmesg]] من وثائق لينكس.`,
          ref: [
            { t: "Node.js CLI: --max-old-space-size", url: "https://nodejs.org/api/cli.html#--max-old-space-sizesize-in-mib" },
            { t: "Node.js CLI: NODE_OPTIONS", url: "https://nodejs.org/api/cli.html#node_optionsoptions" },
            { t: "Docker: runtime memory constraints (--memory, OOM)", url: "https://docs.docker.com/engine/containers/resource_constraints/" },
            { t: "Win32_OperatingSystem (FreeVirtualMemory)", url: "https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-operatingsystem" },
          ],
          pre: [{ to: "node/الذاكرة", why: R`الـ heap والـ GC في Node من الأساس` }],
          practice: [
            { lvl: 'سريع', t: R`اقرا وقول: النوع الأول ولا التاني؟ وإيه أول حاجة تعملها؟ (أ) [[FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory]]. (ب) [[FATAL ERROR: NewSpace::EnsureCurrentCapacity Allocation failed - JavaScript heap out of memory]]. (ج) البناء اختفى و [[exit=137]] من غير ولا رسالة، جوه container.`, done: R`(أ) حد Node، (ب) ذاكرة الجهاز، (ج) النظام قتله.`, sol: R`- **(أ)** النوع الأول: [[Reached heap limit]]. ارفع [[--max-old-space-size]] (بـ [[NODE_OPTIONS]]) لرقم أقل من الذاكرة الفاضية، أو قلّل اللي البناء ماسكه.
- **(ب)** النوع التاني: مفيش «heap limit» في الجملة. V8 طلب من النظام واترفض. قيس [[FreeVirtualMemory]] وشوف مين واخد الذاكرة قبل أي حاجة. رفع الحد مش هيفرق.
- **(ج)** مش Node اللي وقف: [[137]] = [[SIGKILL]] من بره. اسأل [[docker inspect NAME --format '{{.State.OOMKilled}}']]: لو [[true]] يبقى حد الـ container (أو ذاكرة السيرفر) أقل من اللي Node بيحاول ياخده. الحل: كبّر حد الـ container أو صغّر [[--max-old-space-size]] بحيث Node يقف هو برسالة واضحة قبل ما يتقتل.
- الغلطة الشائعة: تشوف «heap out of memory» في الاتنين (أ) و (ب) وتعمل نفس الحل.` },
            { lvl: 'تطبيق', t: R`شغّل [[build2.js]] بحدود [[100]] و [[200]] و [[400]]، واطبع آخر سطر [[pages]] قبل الوقوع والـ exit code لكل واحد. الأرقام بتكبر بنفس النسبة؟`, done: R`آخر [[pages]] بيكبر مع الحد (٠ ثم ٢٠٠ ثم ٤٠٠)، والكود [[134]] في التلاتة.`, sol: R`~~~bash
for m in 100 200 400; do
  last=$(node --max-old-space-size=$m build2.js 2>/dev/null | tail -1)
  echo "limit=$m last: $last exit=$?"
done
~~~

~~~text
limit=100 last: pages 0 58 MB rss exit=0
limit=200 last: pages 200 303 MB rss exit=0
limit=400 last: pages 400 470 MB rss exit=0
~~~

- [[exit=0]] هنا غلط مقصود في الحل عشان تاخد بالك: [[$?]] بعد [[last=$(… | tail -1)]] هو كود [[tail]] مش [[node]]. الصح: [[set -o pipefail]] قبل الحلقة، أو تشغّل node لوحده وتخزّن [[$?]].
- آخر سطر بيتطبع كل ١٠٠ صفحة، فالرقم تقريبي. الـ [[rss]] أكبر من الحد لأن الحد بيخص الـ heap القديم بس، و Node عنده ذاكرة تانية (الكود، والـ buffers، والـ heap الجديد).
- بحد ١٠٠ وقع قبل الصفحة ١٠٠ (آخر سطر [[pages 0]])، وبـ ٢٠٠ بعد ٢٠٠، وبـ ٤٠٠ بعد ٤٠٠: الحد بيتضاعف وعدد الصفحات بيتضاعف تقريبًا. يعني البناء ده بيكبر خطي مع حجمه، ولو المشروع اتضاعف هيحتاج ضعف الحد.

~~~bash
set -o pipefail
for m in 100 200 400; do node --max-old-space-size=$m build2.js 2>/dev/null | tail -1; echo "exit=$?"; done
~~~

~~~text
pages 0 58 MB rss
exit=134
pages 200 303 MB rss
exit=134
pages 400 470 MB rss
exit=134
~~~` },
            { lvl: 'تطبيق', t: R`اكتب [[mem-check.ps1 NEEDED_GB]]: بيطبع الـ RAM الفاضية والـ commit الفاضي، وبيرجّع [[exit 1]] ورسالة واضحة لو الـ commit الفاضي أقل من اللي البناء محتاجه. شغّله قبل البناء بـ [[2]] وبـ [[50]].`, done: R`بـ [[2]]: [[ok]] و [[exit=0]]. بـ [[50]]: [[not enough]] و [[exit=1]].`, sol: R`~~~powershell mem-check.ps1
param([double]$NeededGB = 4)
$os = Get-CimInstance Win32_OperatingSystem
$freeRam = $os.FreePhysicalMemory / 1MB
$freeCommit = $os.FreeVirtualMemory / 1MB
"free RAM {0:N1} GB, free commit {1:N1} GB, build needs {2} GB" -f $freeRam, $freeCommit, $NeededGB
if ($freeCommit -lt $NeededGB) {
  "not enough: close something first (Get-Process | Sort-Object PrivateMemorySize64 -Descending | Select -First 5)"
  exit 1
}
"ok"
~~~

~~~text pwsh -NoProfile -File mem-check.ps1 2 ثم 50
free RAM 9.0 GB, free commit 3.9 GB, build needs 2 GB
ok
exit=0
free RAM 9.0 GB, free commit 4.0 GB, build needs 50 GB
not enough: close something first (Get-Process | Sort-Object PrivateMemorySize64 -Descending | Select -First 5)
exit=1
~~~

- المقارنة على الـ commit مش الـ RAM، لأن ده اللي ويندوز بيرفض على أساسه.
- لاحظ إن الـ commit الفاضي هنا (٣.٩) أقل من نص الـ RAM الفاضية (٩): برامج حاجزة ذاكرة ومش مستخدماها. ولو البناء محتاج ٤، المرة دي كان هيقع.
- الرسالة فيها **الخطوة الجاية** مش «فيه مشكلة» وخلاص.
- في [[package.json]]: [[\"prebuild\": \"pwsh -NoProfile -File mem-check.ps1 4\"]] بيشغّله لوحده قبل كل [[npm run build]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`printf '%s\n' "const p=[];for(let i=0;;i++){p.push(Buffer.alloc(1e6,i%256).toString('latin1'));}" > b.js
node --max-old-space-size=64 b.js 2>&1 | grep -o "Reached heap limit"
node --max-old-space-size=64 b.js >/dev/null 2>&1; echo "exit=$?"`, expect: [R`Reached heap limit`, R`exit=134`] },
          ],
        },
        {
          cmd: "وقفت التاسك والسيرفر القديم لسه ماسك البورت",
          title: "وقفت الـ shell اللي كان شغّال فيه السيرفر، بس node فضل ماسك البورت: البناء الجديد وقع بـ EADDRINUSE والمتصفح جاله السيرفر القديم. تلاقي صاحب البورت (netstat -ano و Get-NetTCPConnection)، وتقفله بـ taskkill //PID من Git Bash، وتتأكد إن أول رد جاي من النسخة الجديدة",
          learn: R`تعرف إن قفل الـ shell أو التاسك على ويندوز مبيقفلش البرامج اللي شغّلها، فتتأكد بعد أي إيقاف إن البورت فضي فعلًا ([[netstat -ano | grep :3101]] أو [[Get-NetTCPConnection -LocalPort 3101 -State Listen]]). تقفل صاحبه بالـ PID ([[taskkill //PID … //F]] من Git Bash، وليه [[//]])، أو بسكربت بيتأكد من اسم البرنامج قبل ما يقفله. وبعد ما تشغّل النسخة الجديدة، أول طلب يتأكد إنها هي اللي بترد، مش القديمة.`,
          out: R`بعد [[Stop-Process]] للـ cmd: [[shell alive: False]] و [[port 3101 owner: pid 36744 node]] و [[build v1]]. والجديد: [[Error: listen EADDRINUSE: address already in use :::3101]]. و [[taskkill /PID … /F]] من Git Bash: [[ERROR: Invalid argument/option - 'C:/Program Files/Git/PID']]، وبـ [[//]]: [[SUCCESS: The process with PID 36744 has been terminated.]] وبعدها [[build v2]].`,
          desc: R`شغّلت [[npx next start -p 3101]] في تاسك (أو تاب ترمنال)، وبعدين وقفت التاسك عشان تبني نسخة جديدة. البناء الجديد قال [[EADDRINUSE]]، وفتحت المتصفح لقيت الصفحة القديمة، وطلبت صورة اتمسحت، وظهر [[ChunkLoadError]].
1. **العَرَض:** السيرفر الجديد وقع بـ [[listen EADDRINUSE: address already in use :::3101]]، والمتصفح بيرد عليه سيرفر.
2. **التضييق:** مين ماسك البورت؟ [[netstat -ano | grep :3101]] بيطلّع الـ PID، و [[Get-CimInstance Win32_Process]] بيقول ده أنهي برنامج وبأنهي أمر.
3. **السبب:** على ويندوز، قفل الـ shell (cmd، bash، التاسك) مبيقفلش البرامج اللي هو شغّلها. [[node]] فضل لوحده ماسك البورت، والمتصفح بيكلّمه، وهو بيقدّم ملفات build قديم بيطلب chunks مبقتش موجودة.
4. **الحل:** اقفل صاحب البورت بالـ PID. من Git Bash: [[taskkill //PID 36744 //F]] (الـ [[//]] عشان Git Bash ميحوّلش [[/F]] لمسار).
5. **التأكيد:** البورت فضي، والنسخة الجديدة اشتغلت، **وأول رد منها** فيه رقم النسخة الجديدة.`,
          example: R`netstat -ano | grep ':3101 ' | grep LISTENING
taskkill //PID 36744 //F
Get-NetTCPConnection -LocalPort 3101 -State Listen | Select-Object OwningProcess
Get-CimInstance Win32_Process -Filter "ProcessId=36744" | Select-Object Name, CommandLine
Stop-Process -Id 36744 -Force
curl -s 127.0.0.1:3101/`,
          lines: [
            R`[[-a]] كل الاتصالات، [[-n]] أرقام من غير أسامي، [[-o]] رقم البروسس (آخر عمود). [[grep ':3101 ']] بالمسافة عشان [[:31010]] ميطلعش، و [[LISTENING]] = اللي ماسك البورت مستني اتصالات.`,
            R`[[taskkill]] بتاع ويندوز. من Git Bash الخيارات بتتكتب [[//PID]] و [[//F]]: Git Bash بيحوّل أي argument بيبدأ بـ [[/]] لمسار ويندوز، والـ [[//]] بيقوله «سيبه». [[/F]] = بالقوة.`,
            R`نفس السؤال من PowerShell: [[OwningProcess]] = رقم البروسس اللي ماسك البورت.`,
            R`قبل ما تقفل حاجة، اعرف هي إيه: الاسم والأمر الكامل. ممكن يكون برنامج تاني خالص على نفس البورت.`,
            R`القفل من PowerShell بالـ PID. [[-Force]] من غير ما يسأل. بيعمل نفس [[taskkill /F]]: البرنامج بيتقفل فورًا من غير ما يلحق ينضّف، فاستخدمه بعد ما تتأكد من الاسم والأمر.`,
            R`أول طلب بعد التشغيل: لازم يقول النسخة الجديدة.`,
          ],
          try: R`شغّل [[srv.js]] من [[cmd /c]] بـ [[Start-Process]]، واقفل الـ cmd، وشوف مين لسه ماسك البورت. وبعدين اقفله بـ [[taskkill]] من Git Bash مرة بـ [[/]] ومرة بـ [[//]].`,
          pre: [{ to: "node/البورت مشغول", why: R`[[EADDRINUSE]] وأدوات لينكس ([[lsof]]) و [[kill-port]]` }, { to: "diag/عملية يتيمة و routes", why: R`نفس الفكرة: الأب مات والابن فضل` }, "bash/ss / lsof"],
          teach: R`## ١. المعمل: سيرفر بيقول نسخته

~~~js srv.js
const v = process.argv[3] || 'v1';
require('http').createServer((q, s) => s.end($__btbuild $__{v}\n$__bt))
  .listen(+process.argv[2], () => console.log($__btbuild $__{v} listening on $__{process.argv[2]} (pid $__{process.pid})$__bt));
~~~

كل رد فيه رقم النسخة. ده اللي هيخلينا نعرف مين بيرد.

## ٢. اقفل الـ shell، والسيرفر يفضل

~~~powershell demo.ps1
$sh = Start-Process cmd.exe -ArgumentList '/c', 'node srv.js 3101 v1' -PassThru -WindowStyle Hidden
Start-Sleep 1
"shell (cmd) pid: $($sh.Id)"
Stop-Process -Id $sh.Id -Force          # like stopping the task / closing the terminal tab
Start-Sleep 1
"shell alive: $((Get-Process -Id $sh.Id -ErrorAction SilentlyContinue) -ne $null)"
$c = Get-NetTCPConnection -LocalPort 3101 -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
"port 3101 owner: pid $($c.OwningProcess) $((Get-Process -Id $c.OwningProcess).ProcessName)"
~~~

~~~text pwsh -NoProfile -File demo.ps1
shell (cmd) pid: 31356
shell alive: False
port 3101 owner: pid 18188 node
~~~

(الـ PID بيتغيّر كل تشغيلة. في باقي الدرس السيرفر القديم كان [[36744]].)

~~~text curl -s 127.0.0.1:3101/
build v1
~~~

- [[cmd.exe]] هو الأب (زي التاسك أو تاب الترمنال)، و [[node]] الابن.
- [[Stop-Process]] قفل الأب. ويندوز مبيقفلش الأبناء معاه (مفيش «شجرة» بتتقفل لوحدها، إلا لو البرنامج اللي فاتحهم عامل كده)، فـ [[node]] لسه ماسك البورت وبيرد بـ [[v1]].

## ٣. العَرَض: النسخة الجديدة مش قادرة تقوم

~~~text node srv.js 3101 v2
node:events:505
    throw er; // Unhandled 'error' event
    ^

Error: listen EADDRINUSE: address already in use :::3101
    at Server.setupListenHandle [as _listen2] (node:net:2390:16)
~~~

وفي الحالة الحقيقية الأسوأ إن البناء ممكن يكمّل والسيرفر الجديد يقع في الخلفية من غير ما تاخد بالك، والمتصفح يفضل يكلّم القديم: صفحة HTML قديمة بتطلب ملفات JS (chunks) أساميها فيها hash، والبناء الجديد مسحها، فـ [[ChunkLoadError]] أو صورة [[404]].

## ٤. مين ماسك البورت، واقفله

~~~text Git Bash
$ netstat -ano | grep ':3101 ' | grep LISTENING
  TCP    0.0.0.0:3101           0.0.0.0:0              LISTENING       36744
  TCP    [::]:3101              [::]:0                 LISTENING       36744
~~~

سطرين لنفس البروسس: IPv4 و IPv6. الرقم الأخير هو الـ PID.

~~~text
$ taskkill /PID 36744 /F
ERROR: Invalid argument/option - 'C:/Program Files/Git/PID'.
Type "TASKKILL /?" for usage.
$ taskkill //PID 36744 //F
SUCCESS: The process with PID 36744 has been terminated.
~~~

Git Bash شاف [[/PID]] وافتكره مسار (يبدأ بـ [[/]] زي [[/usr]])، وحوّله لـ [[C:/Program Files/Git/PID]] قبل ما يبعته لـ [[taskkill]]. الـ [[//]] بيقوله إن ده مش مسار. (أو [[MSYS_NO_PATHCONV=1 taskkill /PID 36744 /F]]. وفي PowerShell و cmd اكتبها [[/PID]] عادي.)

~~~text
$ netstat -ano | grep -q ':3101 .*LISTENING' && echo busy || echo "3101 free"
3101 free
$ node srv.js 3101 v2 &
$ curl -s 127.0.0.1:3101/
build v2
~~~

**أول رد** فيه [[v2]]. ده التأكيد الوحيد اللي يهم: مش «السيرفر قام»، لكن «اللي بيرد هو الجديد». في موقع حقيقي: رقم النسخة أو الـ commit في صفحة [[/health]] أو [[/version]]، أو في الـ HTML.

## ٥. من PowerShell، ومن غير ما تقفل حاجة غلط

~~~powershell free-port.ps1
param([Parameter(Mandatory)][int]$Port, [string]$OnlyName = 'node')
$c = @(Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
if (-not $c) { "port $Port is free"; exit 0 }
$procId = $c[0].OwningProcess
$p = Get-CimInstance Win32_Process -Filter "ProcessId=$procId"
"port $Port -> pid $procId $($p.Name): $($p.CommandLine)"
if ($p.Name -ne "$OnlyName.exe") { "not $OnlyName, leaving it alone"; exit 1 }
Stop-Process -Id $procId -Force
Start-Sleep -Milliseconds 500
if (Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue) { "still busy"; exit 1 } else { "port $Port is free now" }
~~~

~~~text pwsh -NoProfile -File free-port.ps1 -Port 3101   (مرتين)
port 3101 -> pid 27972 node.exe: "C:\Program Files\nodejs\node.exe" srv.js 3101 v2
port 3101 is free now
port 3101 is free
~~~

- [[CommandLine]] بيقولك ده أنهي node بالظبط ([[srv.js 3101 v2]])، مش أي node. على جهاز مطوّر فيه node كتير شغالين (محرر، أدوات، سيرفرات تانية).
- [[$OnlyName]]: لو البورت ماسكه برنامج تاني (قاعدة بيانات، برنامج نظام)، السكربت بيرفض.
- [[$procId]] مش [[$pid]]: [[$PID]] متغير محجوز في PowerShell (رقم الـ PowerShell نفسه)، والأسامي مش حساسة لحالة الحروف، فـ [[$pid = …]] هيفشل.
- تشغيله مرتين آمن: التانية [[port 3101 is free]].

## ٦. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[taskkill /IM node.exe /F]] | بيقفل **كل** node على الجهاز: المحرر، وأدوات تانية، وسيرفرات مالهاش دعوة |
| تغيّر البورت للنسخة الجديدة (3102) | القديم لسه شغال، والمتصفح والروابط على 3101 لسه بتكلّمه |
| restart للجهاز | بيحل، بس مبيعلّمكش مين كان ماسك البورت، وهيحصل تاني |
| تصدّق إن «وقفت التاسك» = السيرفر وقف | ده بالظبط اللي حصل |

## ٧. المنع

- اقفل السيرفر بـ [[Ctrl+C]] في نفس الترمنال (بيوصل للبرنامج نفسه)، مش بقفل التاب.
- بعد أي إيقاف: [[netstat -ano | grep :PORT]] لازم يطلع فاضي.
- بعد أي تشغيل: أول طلب يتأكد من النسخة (التمرين التالت).`,
          deep: {
            why: R`على ويندوز كل بروسس مستقل بعد ما يتولد: الأب لو مات، الابن بيكمّل عادي، ومحدش بيقفله. والبورت بيفضل محجوز لحد ما البروسس اللي فاتحه يقفل. فـ «وقفت التاسك» معناها إنك قفلت الـ shell بس. وعلى لينكس الوضع شبه ده لو البرنامج اتشغّل في الخلفية أو بـ [[nohup]]، والأدوات [[ss -ltnp]] و [[lsof -i :PORT]].`,
            how: R`(١) [[netstat -ano | grep ':PORT ']] أو [[Get-NetTCPConnection -LocalPort PORT -State Listen]] = الـ PID. (٢) [[Get-CimInstance Win32_Process -Filter "ProcessId=PID"]] = الاسم والأمر. (٣) [[taskkill //PID PID //F]] من Git Bash، أو [[Stop-Process -Id PID]]. (٤) البورت فضي. (٥) شغّل الجديد، وأول طلب بيرجّع رقم النسخة الجديدة. ولو رجّع القديمة، يبقى السيرفر الجديد مقامش: اقرا لوجه (غالبًا [[EADDRINUSE]]) وارجع للخطوة ١.`,
            when: R`بعد ما تقفل تاسك في VS Code أو تاب ترمنال كان فيه سيرفر، أو أداة شغّلت سيرفر وقفلت، أو [[EADDRINUSE]]، أو المتصفح بيعرض نسخة قديمة بعد build جديد، أو [[ChunkLoadError]] بعد نشر.`,
            mistakes: R`- تفتكر قفل التاسك قفل السيرفر.
- [[taskkill /F]] من Git Bash.
- [[taskkill /IM node.exe /F]] لكل node.
- تقفل الـ PID من غير ما تعرف هو أنهي برنامج.
- تصدّق إن السيرفر الجديد قام من غير ما تسأله عن نسخته.
- [[$pid]] كاسم متغير في PowerShell.`,
          },
          sol: R`اتجرّب على ويندوز 11: [[Start-Process]]/[[Stop-Process]] و [[Get-NetTCPConnection]] في pwsh 7.7.1، و [[netstat]] و [[taskkill]] من Git Bash، و Node 24، والسيرفر بتاعنا على 3101 بس. [[ChunkLoadError]] من الحالة الأصلية (Next.js) ومتعادتش في المعمل. أوامر لينكس ([[ss]] و [[lsof]]) في دروسها.`,
          ref: [
            { t: "taskkill", url: "https://learn.microsoft.com/windows-server/administration/windows-commands/taskkill" },
            { t: "netstat", url: "https://learn.microsoft.com/windows-server/administration/windows-commands/netstat" },
            { t: "Get-NetTCPConnection", url: "https://learn.microsoft.com/powershell/module/nettcpip/get-nettcpconnection" },
            { t: "Git for Windows: path conversion (MSYS_NO_PATHCONV)", url: "https://www.msys2.org/docs/filesystem-paths/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**صلّح:** من Git Bash كتبت [[taskkill /PID 36744 /F]] وطلع [[ERROR: Invalid argument/option - 'C:/Program Files/Git/PID'.]]. ليه؟ واكتب طريقتين صح.`, done: R`قلت إن Git Bash حوّل [[/PID]] لمسار، وكتبت [[//PID … //F]] و [[MSYS_NO_PATHCONV=1]].`, sol: R`**السبب:** Git Bash (MSYS) بيحوّل أي argument بيبدأ بـ [[/]] لمسار ويندوز قبل ما يشغّل برنامج ويندوز، عشان أوامر زي [[notepad /c/file.txt]] تشتغل. [[/PID]] اتحوّل لـ [[C:/Program Files/Git/PID]] (فولدر Git هو الـ [[/]] بتاعه).

~~~bash
taskkill //PID 36744 //F
MSYS_NO_PATHCONV=1 taskkill /PID 36744 /F
~~~

~~~text
SUCCESS: The process with PID 36744 has been terminated.
~~~

- [[//]] = «ده مش مسار، ابعت [[/PID]]».
- [[MSYS_NO_PATHCONV=1]] قبل الأمر بيوقف التحويل للأمر ده بس.
- نفس الفخ مع [[schtasks /create]] و [[robocopy /MIR]] و [[ipconfig /all]] من Git Bash.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[free-port.ps1 -Port N]] اللي في الشرح: يطبع مين ماسك البورت (الـ PID والاسم والأمر)، ويقفله بس لو اسمه [[node.exe]]، ويتأكد إن البورت فضي بعدها، وتشغيله على بورت فاضي يقول كده ويخرج بـ 0.`, done: R`أول مرة: [[port 3101 -> pid … node.exe: … srv.js 3101 v2]] و [[port 3101 is free now]]. تاني مرة: [[port 3101 is free]].`, sol: R`الكود في القسم ٥ من الشرح، والناتج:

~~~text
port 3101 -> pid 27972 node.exe: "C:\Program Files\nodejs\node.exe" srv.js 3101 v2
port 3101 is free now
port 3101 is free
~~~

- [[@(…)]] حوالين [[Get-NetTCPConnection]]: البورت ممكن يرجّع سطرين (IPv4 و IPv6)، أو ولا حاجة. الـ array بيخلي [[$c[0]]] و [[-not $c]] يشتغلوا في الحالتين.
- [[Win32_Process]] مش [[Get-Process]]: [[Get-Process]] مبيرجّعش [[CommandLine]] في Windows PowerShell 5.1، و [[Win32_Process]] بيرجّعه في الاتنين.
- الغلطة الشائعة: [[$pid = $c[0].OwningProcess]] → [[Cannot overwrite variable PID because it is read-only or constant.]]` },
            { lvl: 'تحدي', t: R`**ابني:** [[start-check.sh PORT VERSION]] بيشغّل [[srv.js]] بالنسخة دي في الخلفية، ويستنى لحد ما البورت يرد (لحد ١٠ ثواني)، ويتأكد إن الرد [[build VERSION]] بالظبط. لو رد نسخة تانية يقول [[WRONG]] ويطبع سطر الخطأ من لوج السيرفر الجديد. جرّبه بـ [[v3]] وبعدين [[v4]] من غير ما تقفل [[v3]].`, done: R`[[OK: port 3101 answers with build v3]]، وبعدين [[WRONG: port 3101 answers 'build v3', expected build v4]] و [[EADDRINUSE]].`, sol: R`~~~bash start-check.sh
port=$1 want=$2
node srv.js "$port" "$want" > "srv-$want.log" 2>&1 &
for i in $(seq 1 20); do
  got=$(curl -s "127.0.0.1:$port/") && break
  sleep 0.5
done
if [ "$got" = "build $want" ]; then echo "OK: port $port answers with build $want"; else echo "WRONG: port $port answers '$__{got:-nothing}', expected build $want"; cat "srv-$want.log" | grep -m1 EADDRINUSE; exit 1; fi
~~~

~~~text
$ bash start-check.sh 3101 v3
OK: port 3101 answers with build v3
$ bash start-check.sh 3101 v4; echo "exit=$?"
WRONG: port 3101 answers 'build v3', expected build v4
Error: listen EADDRINUSE: address already in use :::3101
exit=1
~~~

- ده بالظبط الفخ: «السيرفر بيرد» ✓، بس بيرد **القديم**. سكربت بيسأل «فيه رد؟» بس كان هيقول تمام.
- [[curl -s … && break]]: [[curl]] بيرجع غير صفر لما مفيش حد بيرد (exit 7)، فالحلقة بتستنى.
- لوج السيرفر الجديد بيقول ليه مقامش: [[EADDRINUSE]].` },
          ],
        },
        {
          cmd: "البرنامج معلّق ورا رسالة مخفية",
          title: "البرنامج فتح وواقف ومفيش أي رسالة على الشاشة: Responding بيقول True، والسبب سؤال (MessageBox) مستخبي لأن الواجهة بترسم نفسها من غير ما تقف. تلاقي كل نوافذ البروسس بما فيها المخفية، وتقرا السؤال، وتعرف ليه مبيظهرش",
          learn: R`تفرّق بين برنامج **واقف** ([[Responding = False]]) وبرنامج **مستني** حاجة ([[True]] والنافذة [[en=False]]). تعمل لستة بكل نوافذ البروسس بما فيها المخفية من PowerShell ([[EnumWindows]] و [[IsWindowVisible]] و [[IsWindowEnabled]] و [[GW_OWNER]] بـ [[Add-Type]])، وتعرف إن [[#32770]] هو class أي dialog في ويندوز، وتقرا نص السؤال من النوافذ اللي جواه. وتفهم السبب: ويندوز بيظهّر الـ dialog لما طابور رسايل البرنامج يفضى، وواجهة بتطلب رسم جديد في كل فريم عمرها ما بتفضى. والحل: السؤال جوه الواجهة نفسها.`,
          out: R`[[responding: True]] و [[class=#32770 'Sketch Lab' vis=False en=True … [Button:&Yes | Button:&No | Static:Recover unsaved work?]] والنافذة الأساسية [[vis=True en=False]]، و [[CloseMainWindow: False]]، و [[cpu seconds in 2s: 1.27]]. ومن غير الرسم المستمر: [[vis=True]] و [[0.00]]، والسؤال جوه الواجهة: مفيش [[#32770]] و [[HasExited after 2s: True]].`,
          desc: R`برنامج ديسكتوب (بتاعك أو بتختبره) فتح، والنافذة باينة بس ناقصة ومش بتستجيب للضغط، ومفيش أي رسالة على أي شاشة. في الحالة الأصلية كان برنامج رسم، ووقت الفتح بيسأل «ترجّع الشغل اللي متحفظش؟».
1. **العَرَض:** النافذة باينة ومش بتقبل ضغط، ومفيش رسالة.
2. **التضييق:** [[(Get-Process -Id N).Responding]] = [[True]]: البرنامج بيلف رسايله، مش واقف. [[CloseMainWindow()]] = [[False]] والبرنامج مقفلش: النافذة الأساسية disabled، وده شكل modal. لستة كل نوافذ البروسس **بما فيها المخفية**: [[class=#32770 … vis=False]] وجواها [[Recover unsaved work?]].
3. **السبب:** الـ MessageBox بيتعمل مخفي، وويندوز بيظهّره أول ما طابور الرسايل يفضى. الواجهة بتطلب رسم جديد من جوه الرسم نفسه، فدايمًا فيه [[WM_PAINT]] مستني، والطابور عمره ما بيفضى، والسؤال مستخبي للأبد والبرنامج مستنيه.
4. **الحل:** السؤال يبقى جوه الواجهة (panel أو modal بتاع مكتبة الواجهة) مش MessageBox، أو وقّف الرسم المستمر وانت بتسأل.
5. **التأكيد:** نفس الـ probe: مفيش [[#32770]] مخفي، و [[CloseMainWindow]] بيقفل البرنامج.`,
          example: R`# Windows (PowerShell):
$p = Start-Process pwsh -ArgumentList '-NoProfile', '-File', '.\app.ps1', '-Mode', 'shown-busy' -PassThru
(Get-Process -Id $p.Id).Responding
$p.CloseMainWindow()
Add-Type -TypeDefinition (Get-Content -Raw .\win32probe.cs)
[WinProbe]::List($p.Id)
$c1 = (Get-Process -Id $p.Id).CPU; Start-Sleep 2; (Get-Process -Id $p.Id).CPU - $c1
Stop-Process -Id $p.Id`,
          lines: [
            R`شغّل البرنامج التجريبي في بروسس لوحده، و [[-PassThru]] يرجّع object البروسس عشان نعرف الـ [[Id]]. ([[-Mode shown-busy]] = بيسأل بعد ما النافذة تظهر، والواجهة بترسم من غير توقف.)`,
            R`[[Responding]]: ويندوز بيبعت رسالة للنافذة الأساسية ويشوف ردت ولا لأ. [[True]] = البرنامج بيلف رسايله (ممكن جوه loop بتاع dialog)، [[False]] = واقف فعلًا (حسبة تقيلة أو deadlock).`,
            R`[[CloseMainWindow()]] = زي ما تدوس X. لو رجّع [[False]] أو البرنامج مقفلش، النافذة الأساسية مش بتقبل أوامر: غالبًا فيه modal مفتوح.`,
            R`[[Add-Type]] بيعمل compile لكود C# فيه دوال من [[user32.dll]]، والنوع [[WinProbe]] بيفضل موجود في الجلسة دي بس.`,
            R`[[[WinProbe]::List($p.Id)]] = كل النوافذ اللي ليها عنوان وتبع البروسس ده: الـ class والعنوان و [[vis]] (باينة) و [[en]] (بتقبل input) والـ owner، ونص الأزرار والرسالة لو هي dialog.`,
            R`[[CPU]] = ثواني المعالج اللي البروسس استهلكها لحد دلوقتي. الفرق في ثانيتين: [[1.27]] يعني بيرسم من غير توقف وهو «مستني»، و [[0.00]] يعني هادي.`,
            R`اقفله بالـ PID بعد ما تخلّص (البرنامج التجريبي مفيهوش شغل يتحفظ).`,
          ],
          try: R`شغّل [[app.ps1]] بالأربع modes ([[load]] و [[shown]] و [[shown-busy]] و [[in-ui]]) وفي كل مرة [[probe.ps1]]. في أنهي واحدة السؤال اتخبى؟ وفي أنهي واحدة مفيش [[#32770]] خالص؟`,
          pre: [{ to: "ps/PostMessage و PrintWindow", why: R`[[Add-Type]] لدوال [[user32]]، وصورة نافذة، و [[SetProcessDPIAware]] لصورة الشاشة كاملة` }, { to: "ps/UI Automation", why: R`تقرا وتدوس على عناصر نافذة من سكربت` }, "ps/Get-Process / Stop-Process"],
          teach: R`## ١. المعمل: برنامج رسم صغير بيسأل وقت الفتح

~~~powershell app.ps1
# app.ps1: a tiny WinForms "sketch" app that asks a question at startup
param([ValidateSet('load','shown','shown-busy','busy-paused','in-ui')][string]$Mode = 'load')
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
$form = New-Object System.Windows.Forms.Form
$form.Text = 'Sketch Lab'
$form.Size = New-Object System.Drawing.Size(420, 260)
$script:frames = 0
$ask = { [void][System.Windows.Forms.MessageBox]::Show('Recover unsaved work?', 'Sketch Lab', 'YesNo') }
$form.Add_Paint({
  param($s, $e)
  $script:frames++
  $e.Graphics.DrawString("frame $script:frames", $form.Font, [System.Drawing.Brushes]::Black, 10, 10)
  if ($Mode -in 'shown-busy','in-ui' -or ($Mode -eq 'busy-paused' -and -not $script:asking)) { $form.Invalidate() }   # ask for the next frame right away, like a UI that repaints every frame
})
if ($Mode -eq 'load') { $form.Add_Load($ask) }
elseif ($Mode -eq 'busy-paused') {
  $form.Add_Shown({ $form.BeginInvoke([Action]{ $script:asking = $true; & $ask; $script:asking = $false; $form.Invalidate() }) | Out-Null })
}
elseif ($Mode -eq 'in-ui') {
  # the question lives inside the window: no native dialog, the app keeps drawing
  $panel = New-Object System.Windows.Forms.Panel -Property @{ Dock = 'Bottom'; Height = 60; BackColor = 'LightYellow' }
  $label = New-Object System.Windows.Forms.Label -Property @{ Text = 'Recover unsaved work?'; AutoSize = $true; Left = 10; Top = 20 }
  $yes = New-Object System.Windows.Forms.Button -Property @{ Text = 'Yes'; Left = 220; Top = 15 }
  $no = New-Object System.Windows.Forms.Button -Property @{ Text = 'No'; Left = 310; Top = 15 }
  $yes.Add_Click({ $panel.Visible = $false }); $no.Add_Click({ $panel.Visible = $false })
  $panel.Controls.AddRange(@($label, $yes, $no)); $form.Controls.Add($panel)
}
else { $form.Add_Shown({ $form.BeginInvoke([Action]{ & $ask }) | Out-Null }) }
[System.Windows.Forms.Application]::Run($form)
~~~

- [[Add_Paint]]: كل مرة النافذة بترسم، بنكتب رقم الفريم. و [[$form.Invalidate()]] **جوه** الرسم = «ارسمني تاني على طول». ده بالظبط اللي بتعمله واجهات بترسم كل فريم (ألعاب، برامج رسم، مكتبات immediate-mode زي egui لما بتطلب repaint دايمًا).
- [[load]]: السؤال قبل ما النافذة تظهر. [[shown]]: بعد ما تظهر، من غير رسم مستمر. [[shown-busy]]: بعد ما تظهر، والرسم مستمر (الحالة الأصلية). [[busy-paused]] و [[in-ui]]: الحلّين.
- [[BeginInvoke]] في [[Shown]]: السؤال بيتعمل بعد ما الحدث يخلص، والنافذة باينة.

## ٢. أداة الفحص: كل نوافذ البروسس، المخفية كمان

~~~csharp win32probe.cs
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class WinProbe {
  delegate bool EnumProc(IntPtr h, IntPtr l);
  [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder sb, int n);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder sb, int n);
  [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
  [DllImport("user32.dll")] static extern bool IsWindowEnabled(IntPtr h);
  [DllImport("user32.dll")] static extern IntPtr GetWindow(IntPtr h, uint cmd);
  [DllImport("user32.dll")] static extern bool EnumChildWindows(IntPtr p, EnumProc cb, IntPtr l);
  public static string Texts(IntPtr parent) {
    var parts = new System.Collections.Generic.List<string>();
    EnumChildWindows(parent, (h, l) => {
      var c = new StringBuilder(64); GetClassName(h, c, 64);
      var t = new StringBuilder(512); GetWindowText(h, t, 512);
      if (t.Length > 0) parts.Add(c + ":" + t);
      return true;
    }, IntPtr.Zero);
    return string.Join(" | ", parts);
  }
  public static string[] List(uint want) {
    var rows = new System.Collections.Generic.List<string>();
    EnumWindows((h, l) => {
      uint pid; GetWindowThreadProcessId(h, out pid);
      if (pid != want) return true;
      var c = new StringBuilder(256); GetClassName(h, c, 256);
      var t = new StringBuilder(256); GetWindowText(h, t, 256);
      if (t.Length == 0 || c.ToString() == "IME" || c.ToString() == "MSCTFIME UI" || c.ToString().StartsWith("GDI+")) return true;   // skip helper windows
      IntPtr owner = GetWindow(h, 4);                      // GW_OWNER
      rows.Add(string.Format("0x{0:X} class={1} '{2}' vis={3} en={4} owner=0x{5:X}",
        h.ToInt64(), c, t, IsWindowVisible(h), IsWindowEnabled(h), owner.ToInt64())
        + (c.ToString() == "#32770" ? "  [" + Texts(h) + "]" : ""));
      return true;
    }, IntPtr.Zero);
    return rows.ToArray();
  }
}
~~~

~~~powershell probe.ps1
# probe.ps1 -Id PID: is it alive, and what windows does it own (hidden ones too)?
param([Parameter(Mandatory)][int]$Id)
Add-Type -TypeDefinition (Get-Content -Raw "$PSScriptRoot\win32probe.cs")
$p = Get-Process -Id $Id
"responding: $($p.Responding)  main window: '$($p.MainWindowTitle)'"
[WinProbe]::List($Id)
~~~

- [[EnumWindows]] بيلف على **كل** النوافذ الرئيسية في الجلسة، الباينة والمخفية. [[GetWindowThreadProcessId]] بيقول كل نافذة تبع أنهي بروسس، فبناخد بتاعة البروسس ده بس.
- [[GetClassName]]: نوع النافذة. [[#32770]] = class الـ dialog في ويندوز (أي MessageBox أو «Save As» أو «Are you sure?»).
- [[IsWindowVisible]] و [[IsWindowEnabled]]: باينة؟ بتقبل كيبورد وماوس؟ نافذة عليها modal بتبقى [[en=False]].
- [[GetWindow(h, 4)]]: [[4]] = [[GW_OWNER]]، النافذة اللي الـ dialog تبعها.
- [[EnumChildWindows]] على الـ dialog: الأزرار والنص اللي جواه، فتعرف السؤال من غير ما تشوفه.
- بنشيل نوافذ مساعدة بتعملها ويندوز و .NET لكل بروسس ([[IME]] وغيرها) عشان اللستة تبقى مقروءة.

## ٣. شغّل الحالات وقارن

~~~powershell run.ps1
param([string]$Mode = 'load', [string]$Exe = 'pwsh')
$p = Start-Process $Exe -ArgumentList '-NoProfile', '-File', "$PSScriptRoot\app.ps1", '-Mode', $Mode -PassThru
Start-Sleep 4
"mode=$Mode ($Exe)"
& "$PSScriptRoot\probe.ps1" -Id $p.Id
"CloseMainWindow: $($p.CloseMainWindow())"; Start-Sleep 2; $p.Refresh()
"HasExited after 2s: $($p.HasExited)"
if (-not $p.HasExited) { Stop-Process -Id $p.Id }
~~~

بيشغّل البرنامج، ويستنى ٤ ثواني، ويفحص، ويجرّب يقفله بلطف، ولو مقفلش يقفله بالـ PID.

~~~text pwsh -NoProfile -File run.ps1 -Mode load
responding: True  main window: 'Sketch Lab'
0x8600BE class=#32770 'Sketch Lab' vis=True en=True owner=0x0
0x660A1C class=WindowsForms10.Window.8.app.0.3fcdd41_r3_ad1 'Sketch Lab' vis=False en=True owner=0x0
~~~

السؤال **باين** (النافذة نفسها لسه متعملهاش show). يعني «السؤال قبل ما النافذة تظهر» مش هو السبب لوحده.

~~~text -Mode shown
0x508C2 class=#32770 'Sketch Lab' vis=True en=True owner=0x10409E8
0x10409E8 class=WindowsForms10.Window.8.app.0.3fcdd41_r3_ad1 'Sketch Lab' vis=True en=False owner=0x0
~~~

باين برضه. والنافذة الأساسية [[en=False]]: ده شكل الـ modal الطبيعي.

~~~text -Mode shown-busy   (الحالة الأصلية)
responding: True  main window: 'Sketch Lab'
0x7E089C class=#32770 'Sketch Lab' vis=False en=True owner=0x8C0272  [Button:&Yes | Button:&No | Static:Recover unsaved work?]
0x8C0272 class=WindowsForms10.Window.8.app.0.1090351_r3_ad1 'Sketch Lab' vis=True en=False owner=0x0
CloseMainWindow: False
HasExited after 2s: False
~~~

- الـ dialog موجود، و **[[vis=False]]**، وجواه السؤال.
- النافذة الأساسية [[en=False]]: مش هتقبل ضغط لحد ما حد يجاوب سؤال مش باين.
- [[owner]] مظبوط (الـ dialog تبع النافذة الأساسية)، ومع ذلك مخفي. يعني «ادّيله owner» مش الحل.
- [[Responding: True]]: لو كنت وقفت عند [[Responding]] كنت هتقول «البرنامج شغال».
- نفس النتيجة في powershell 5.1.

## ٤. ليه مخفي؟ اقيس

~~~powershell rescue.ps1
param([string]$Mode = 'shown-busy')
Add-Type -TypeDefinition (Get-Content -Raw "$PSScriptRoot\win32probe.cs")
Add-Type -Namespace W -Name U -MemberDefinition '[DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int cmd);'
$p = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PSScriptRoot\app.ps1", '-Mode', $Mode -PassThru
Start-Sleep 4
$c1 = (Get-Process -Id $p.Id).CPU; Start-Sleep 2; $c2 = (Get-Process -Id $p.Id).CPU
"mode=$Mode  cpu seconds in 2s: {0:N2}" -f ($c2 - $c1)
$row = [WinProbe]::List($p.Id) | Where-Object { $_ -match 'class=#32770' -and $_ -match 'vis=False' }
if ($row) {
  $h = [IntPtr][Convert]::ToInt64(($row -split ' ')[0].Substring(2), 16)
  "hidden dialog: $row"
  "ShowWindow: $([W.U]::ShowWindow($h, 5))"     # 5 = SW_SHOW
  Start-Sleep 1
  [WinProbe]::List($p.Id) | Where-Object { $_ -match 'class=#32770' }
}
Stop-Process -Id $p.Id
~~~

~~~text rescue.ps1 (الفرق في CPU في ثانيتين، وبعدين ShowWindow)
mode=shown-busy  cpu seconds in 2s: 1.27
hidden dialog: 0x13B0F12 class=#32770 'Sketch Lab' vis=False ...
ShowWindow: False
0x13B0F12 class=#32770 'Sketch Lab' vis=True en=True ...  [Button:&Yes | Button:&No | Static:Recover unsaved work?]
mode=busy-paused  cpu seconds in 2s: 0.00
~~~

- البرنامج «المستني» بياكل ثانية وربع معالج كل ثانيتين: بيرسم فريمات محدش شايفها.
- MessageBox بيتعمل **مخفي**، وويندوز بيظهّره أول ما طابور رسايل البرنامج يفضى (أول لحظة idle). [[Invalidate()]] جوه الرسم بيحط [[WM_PAINT]] جديد كل مرة، فالطابور عمره ما بيفضى، واللحظة دي مبتجيش.
- [[ShowWindow(h, 5)]] ([[SW_SHOW]]) من بره ظهّره ([[vis=True]]). بيرجّع [[False]] = «كانت مخفية قبل كده». ده إنقاذ وقت التشخيص، مش حل.
- [[busy-paused]]: الرسم بيقف وانت بتسأل، والـ CPU [[0.00]]، والسؤال باين.

## ٥. الحل: السؤال جوه الواجهة

~~~text -Mode in-ui
responding: True  main window: 'Sketch Lab'
0xB08EA class=WindowsForms10.Window.8.app.0.1090351_r3_ad1 'Sketch Lab' vis=True en=True owner=0x0
CloseMainWindow: True
HasExited after 2s: True
~~~

مفيش [[#32770]] خالص، والنافذة [[en=True]]، والرسم شغال، و [[CloseMainWindow]] قفلها. في الحالة الأصلية الحل النهائي كان modal بتاع مكتبة الواجهة نفسها (مش MessageBox): السؤال جزء من الفريم، فمفيش حاجة تستنى الطابور يفضى. والمرة الأولى «اتحلّت» بتأجيل السؤال لبعد أول فريم، ورجعت لما الواجهة بقت بترسم على طول: علامة إن التأجيل كان صدفة مش حل.

## ٦. فخاخ في الطريق

~~~text
PS> [WinProbe]::List(1)      # pwsh جديد
InvalidOperation: Unable to find type [WinProbe].
PS> Add-Type -TypeDefinition "public static class WinProbe { public static int V = 1; }"
PS> Add-Type -TypeDefinition "public static class WinProbe { public static int V = 2; }"
Add-Type: Cannot add type. The type name 'WinProbe' already exists.
~~~

- النوع اللي [[Add-Type]] عمله عايش في الجلسة اللي عملته بس. كل [[pwsh -c "…"]] جديد مبيشوفهوش. احفظ الكود في [[.ps1]] و [[.cs]] وشغّلهم مع بعض.
- ونفس الجلسة مبتقبلش نفس الاسم مرتين: لو عدّلت الـ C#، افتح جلسة جديدة (أو غيّر الاسم).
- صورة الشاشة عشان تتأكد بعينك: لو فيه شاشتين أو scaling 125٪، [[Screen.PrimaryScreen]] لوحده بيدّي صورة ناقصة؛ الطريقة في درس «PostMessage و PrintWindow» ([[SetProcessDPIAware]] قبل ما تحمّل WinForms).
- **من الحالة الأصلية، مش من المعمل:** [[SendKeys]] و [[BM_CLICK]] بـ [[SendMessage]] ما وصلوش للـ dialog، لأن البرنامج كان شغّال بصلاحيات أعلى من السكربت (UIPI: ويندوز بيمنع بروسس أقل يبعت رسايل لبروسس أعلى). ده محتاج تشغيل كأدمن فمتجرّبش هنا؛ اربطه بدرس [[Start-Process -Verb RunAs]].

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| «[[Start-Process]] بيشغّله مخفي» | النافذة الأساسية [[vis=True]] في المعمل أصلًا، والمخفي الـ dialog بس. (وفي الحالة الأصلية [[-WindowStyle Normal]] اتجرّب ونفس النتيجة.) |
| تدّي الـ dialog owner | الـ owner موجود في [[shown-busy]] ولسه مخفي |
| تأجّل السؤال لبعد أول فريم | اشتغل مرة بالصدفة (الواجهة كانت هادية)، ورجع لما الرسم بقى مستمر |
| [[Stop-Process]] وتفتح تاني | نفس السؤال هيتسأل تاني ويتخبى تاني |`,
          deep: {
            why: R`الـ dialog في ويندوز بيتعمل مخفي عشان يتجهّز (أزراره ومكانه) من غير ما يرمش، وبيتعرض لما الـ loop بتاعه يلاقي الطابور فاضي لأول مرة. [[WM_PAINT]] رسالة «واطية الأولوية» بتتولد طول ما فيه جزء من النافذة محتاج رسم، فلو كل رسم بيطلب رسم جديد، الطابور دايمًا فيه حاجة. والبرنامج مش «واقف» بالمعنى اللي [[Responding]] بيقيسه: بيرد على الرسايل، بس جوه loop بتاع dialog محدش شايفه.`,
            how: R`(١) [[Responding]]: [[False]] = واقف (روح لـ dump أو profiler)، [[True]] = كمّل. (٢) [[CloseMainWindow()]]: لو مقفلش، فيه modal. (٣) [[EnumWindows]] لكل نوافذ البروسس: دوّر على [[#32770]] و [[vis=False]] والنافذة الأساسية [[en=False]]، واقرا نص الأزرار والرسالة بـ [[EnumChildWindows]]. (٤) CPU في ثانيتين: لو عالي وهو «مستني»، فيه رسم مستمر. (٥) الحل في الكود: السؤال جوه الواجهة، أو وقّف الرسم المستمر طول ما الـ dialog مفتوح. (٦) التأكيد بنفس الـ probe.`,
            when: R`برنامج ديسكتوب فتح وواقف من غير رسالة، أو اختبار واجهة آلي معلّق، أو برنامج بيتشغّل من سكربت ومبيخلصش، أو بعد ما ضفت واجهة بترسم كل فريم (لعبة، canvas، egui أو imgui) لبرنامج كان بيستخدم MessageBox.`,
            mistakes: R`- تصدّق [[Responding: True]] = البرنامج تمام.
- تدوّر بعينك على رسالة مخفية مبتتشافش.
- [[Stop-Process]] وتعيد من غير ما تعرف السؤال كان إيه (ممكن يكون «ترجّع الشغل؟» وتخسره).
- تعتبر التأجيل اللي اشتغل مرة حل.
- [[Add-Type]] في [[pwsh -c]] وبعدين تستخدم النوع في أمر تاني.
- MessageBox من جوه برنامج بيرسم كل فريم.`,
          },
          sol: R`اتجرّب على ويندوز 11 في pwsh 7.7.1 و powershell 5.1، والبرنامج [[app.ps1]] (WinForms) مخترع. كل الناتج اللي فوق من التشغيل ده (الـ handles بتتغيّر كل مرة). UIPI ([[SendKeys]] من بروسس أقل) والـ egui من الحالة الأصلية ومتعادوش في المعمل. وطريقة صورة الشاشة كاملة في ps/29.`,
          ref: [
            { t: "EnumWindows", url: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-enumwindows" },
            { t: "Dialog Boxes: modal dialog box (shown when the queue is empty)", url: "https://learn.microsoft.com/windows/win32/dlgbox/about-dialog-boxes" },
            { t: "WM_PAINT", url: "https://learn.microsoft.com/windows/win32/gdi/wm-paint" },
            { t: "Process.Responding", url: "https://learn.microsoft.com/dotnet/api/system.diagnostics.process.responding" },
            { t: "Add-Type", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/add-type" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الناتج:** [[probe.ps1]] طلّع [[responding: True]]، وسطر [[class=#32770 … vis=False en=True]]، والنافذة الأساسية [[vis=True en=False]]. اكتب في ٣ سطور: البرنامج واقف؟ مستني إيه؟ وليه مش بيقبل ضغط؟`, done: R`قلت: مش واقف (بيرد على الرسايل)، مستني إجابة dialog مخفي، والنافذة الأساسية disabled عشان الـ dialog modal.`, sol: R`إجابة نموذجية:

~~~text
1) مش واقف: Responding = True يعني البرنامج بيلف رسايله.
2) مستني إجابة dialog (#32770) موجود بس مخفي (vis=False)، والسؤال نصه جواه.
3) النافذة الأساسية en=False: أي modal بيعطّل صاحبه لحد ما يتقفل، فالضغط مش بيوصل.
~~~

- [[#32770]] = class الـ dialog، فده سؤال أو رسالة، مش نافذة عادية.
- الغلطة الشائعة: تقول «البرنامج hang» وتروح لـ debugger، والبرنامج في الحقيقة شغال ومستني حد يدوس [[Yes]].` },
            { lvl: 'تطبيق', t: R`**ابني:** [[Find-HiddenDialog -Id N]]: بترجّع object لكل dialog مخفي في البروسس فيه [[Handle]] و [[Text]] (نص السؤال والأزرار)، وبتطبع [[no hidden dialog]] لو مفيش. جرّبها على [[shown-busy]] وعلى [[in-ui]].`, done: R`على [[shown-busy]]: [[Handle]] و [[Text = Button:&Yes | Button:&No | Static:Recover unsaved work?]]. على [[in-ui]]: [[no hidden dialog]].`, sol: R`~~~powershell find-hidden.ps1
param([Parameter(Mandatory)][int]$Id)
Add-Type -TypeDefinition (Get-Content -Raw "$PSScriptRoot\win32probe.cs")
$rows = [WinProbe]::List($Id) | Where-Object { $_ -match 'class=#32770' -and $_ -match 'vis=False' }
if (-not $rows) { 'no hidden dialog'; return }
foreach ($r in $rows) {
  [pscustomobject]@{
    Handle = ($r -split ' ')[0]
    Text   = if ($r -match '\[(.*)\]$') { $Matches[1] } else { '' }
  }
}
~~~

~~~text الناتج
PS> .\find-hidden.ps1 -Id 36036      # shown-busy
Handle   Text
------   ----
0x6D0A14 Button:&Yes | Button:&No | Static:Recover unsaved work?
PS> .\find-hidden.ps1 -Id 35496      # in-ui
no hidden dialog
~~~

- بنعيد استخدام [[WinProbe.List]] ونفلتر النص: [[class=#32770]] و [[vis=False]] مع بعض.
- [[\[(.*)\]$]]: آخر جزء بين القوسين المربعين في السطر هو نصوص الـ dialog.
- [[return]] بعد [[no hidden dialog]] عشان السكربت ميكمّلش.
- الغلطة الشائعة: تفلتر على [[vis=False]] بس، فتطلعلك نوافذ مساعدة مخفية طبيعي (لو شلت فلتر [[IME]] من الـ C#).` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قيس CPU البروسس في ثانيتين في [[shown-busy]] و [[busy-paused]] و [[in-ui]]، واكتب جدول، وفسّر ليه [[in-ui]] برضه عالي ومع ذلك مفيش مشكلة.`, done: R`جدول بـ ٣ أرقام: [[shown-busy]] حوالي ثانية، و [[busy-paused]] [[0.00]]، و [[in-ui]] عالي، والتفسير إن [[in-ui]] مفيهوش dialog مستني الطابور يفضى.`, sol: R`~~~powershell cpu.ps1
foreach ($m in 'shown-busy', 'busy-paused', 'in-ui') {
  $p = Start-Process pwsh -ArgumentList '-NoProfile', '-File', "$PSScriptRoot\app.ps1", '-Mode', $m -PassThru
  Start-Sleep 4
  $c1 = (Get-Process -Id $p.Id).CPU; Start-Sleep 2; $c2 = (Get-Process -Id $p.Id).CPU
  '{0,-12} {1:N2}' -f $m, ($c2 - $c1)
  Stop-Process -Id $p.Id
}
~~~

~~~text الناتج
shown-busy   1.09
busy-paused  0.00
in-ui        1.25
~~~

- [[shown-busy]] و [[in-ui]] الاتنين بيرسموا كل فريم، فالمعالج شغال في الاتنين. الفرق إن [[in-ui]] مفيهوش MessageBox مستني لحظة idle، فالسؤال باين جوه الفريم.
- [[busy-paused]]: الرسم واقف طول ما السؤال مفتوح، فالطابور فضي والـ dialog ظهر.
- الدرس الجانبي: واجهة بترسم من غير ما حاجة تتغيّر بتاكل معالج وبطارية؛ في برنامج حقيقي اطلب رسم لما حاجة تتغيّر بس.
- (الأرقام بتختلف حسب الجهاز ومن تشغيلة لتشغيلة: أول مرة [[shown-busy]] كانت [[1.27]]. المهم الفرق بين صفر وغير صفر.)` },
            { lvl: 'تحدي', t: R`**صلّح:** [[app.ps1]] في [[shown-busy]]. عدّله بحيث السؤال وقت الفتح يظهر دايمًا من غير ما تشيل الرسم المستمر من باقي البرنامج، وأثبت بالـ probe ([[vis=True]] أو مفيش [[#32770]]) وبـ [[CloseMainWindow]] بعد ما تجاوب.`, done: R`الـ probe مبيطلّعش [[#32770]] مخفي، وبعد الإجابة [[CloseMainWindow: True]] و [[HasExited after 2s: True]].`, sol: R`فيه حلّين في [[app.ps1]] نفسه:

~~~powershell
# (1) pause the continuous repaint while the native dialog is open  (mode busy-paused)
$form.Add_Shown({ $form.BeginInvoke([Action]{ $script:asking = $true; & $ask; $script:asking = $false; $form.Invalidate() }) | Out-Null })
# and in Paint: if (-not $script:asking) { $form.Invalidate() }

# (2) better: no native dialog at all, the question is a panel inside the window  (mode in-ui)
~~~

~~~text الناتج
mode=busy-paused (pwsh)
0x610A14 class=#32770 'Sketch Lab' vis=True en=True owner=0xE0726  [Button:&Yes | Button:&No | Static:Recover unsaved work?]
mode=in-ui (pwsh)
0xB08EA class=WindowsForms10.Window.8.app.0.1090351_r3_ad1 'Sketch Lab' vis=True en=True owner=0x0
CloseMainWindow: True
HasExited after 2s: True
~~~

- (١) بيصلّح العَرَض بس: أي MessageBox تاني في أي حتة في البرنامج هيقع في نفس الفخ لو حد نسي يوقف الرسم.
- (٢) هو الحل اللي اتاخد في الحالة الأصلية: السؤال جزء من الواجهة، والبرنامج مبيقفش، و [[CloseMainWindow]] بيوصل.
- [[busy-paused]] لسه [[CloseMainWindow: False]] طول ما السؤال مفتوح: ده طبيعي لأي modal باين، الفرق إن اليوزر شايفه.` },
          ],
        },
        {
          cmd: "المتصفح الآلي معلّق مش الموقع واقع",
          title: "سكربت الأتمتة بيقول Timeout على كل صفحة بعد أمر اتوقف في النص: قبل ما تقول «الموقع واقع» اسأل السيرفر بأداة تانية مالهاش علاقة بالعميل (curl -w)، ولو رد في ثانية يبقى العيب في العميل: افتحه من جديد",
          learn: R`تفرّق بين «السيرفر مبيردش» و «العميل بتاعي مش قادر يبعت». تسأل السيرفر بأداة مستقلة مبتشاركش العميل في أي حاجة ([[curl -s -o /dev/null -w "%{http_code} %{time_total}s"]] أو [[Invoke-WebRequest]])، وتقرا الرقمين. وتشوف في معمل عميل عنده اتصال واحد، وخطوة اتقطعت سابت stream مفتوح ماسكه، فكل طلب بعده بيستنى في الطابور لحد الـ timeout، وعميل جديد بيفتح نفس الصفحة في ملّي ثانية. وتعرف ليه timeout الـ socket مبيشتغلش على طلب لسه مستني socket.`,
          out: R`[[1) 200 in 10ms]]، وبعد الخطوة اللي اتقطعت [[2) goto /: Timeout 3000ms exceeded]]، وفي نفس الوقت [[curl while the robot waits: 200 0.001283s]]، وعميل جديد [[3) 200 in 2ms]]. و [[probe.sh]]: [[server OK: 200 in 0.008245s -> the problem is in the client]]، ولما السيرفر يقف: [[curl exit 7 (no answer)]].`,
          desc: R`سكربت أتمتة (Playwright أو Puppeteer أو أي «متصفح آلي») بيفتح صفحات الموقع ويختبرها. أمر اتوقف في النص (Ctrl+C، أو خطوة علّقت)، ومن ساعتها كل [[page.goto]] بيقع: [[Timeout 60000ms exceeded]]، حتى مع [[waitUntil: 'domcontentloaded']]. أول فكرة: «الموقع وقع».
1. **العَرَض:** كل فتح صفحة من السكربت بيقع بـ timeout.
2. **التضييق:** اسأل السيرفر **بأداة تانية**: [[curl -s -o /dev/null -w "%{http_code} %{time_total}s" URL]] → [[200]] في ثانية. السيرفر سليم.
3. **السبب:** العيب في العميل: المتصفح الآلي فضل في حالة بايظة من الأمر اللي اتقطع (اتصالات مفتوحة، صفحة معلّقة، profile مقفول). في المعمل: عميل عنده اتصال واحد، والخطوة اللي اتقطعت سابت stream مفتوح ماسكه، فأي طلب جديد بيستنى في الطابور.
4. **الحل:** اقفل المتصفح الآلي وافتح واحد جديد. في الحالة الأصلية الصفحة فتحت في ٠٫٩ ثانية.
5. **التأكيد:** نفس الصفحة من العميل الجديد بترجع، و [[curl]] لسه سريع.`,
          example: R`curl -s -o /dev/null -w "%{http_code} %{time_total}s\n" http://127.0.0.1:3207/
curl -s -o /dev/null -w "%{http_code} connect=%{time_connect}s first-byte=%{time_starttransfer}s total=%{time_total}s\n" http://127.0.0.1:3207/
node robot.js
sh probe.sh http://127.0.0.1:3207/
# Windows (PowerShell):
(Invoke-WebRequest http://127.0.0.1:3207/ -TimeoutSec 5).StatusCode`,
          lines: [
            R`[[-s]] من غير progress، [[-o /dev/null]] ارمي الصفحة نفسها، [[-w]] اطبع بس اللي يهمني: [[%{http_code}]] كود الرد و [[%{time_total}]] الوقت كله بالثواني.`,
            R`نفس السؤال مفصّل: [[time_connect]] لحد ما الاتصال اتفتح، و [[time_starttransfer]] لحد أول بايت من الرد (ده وقت السيرفر وهو بيفكر). لو الاتصال بطيء يبقى شبكة، ولو أول بايت بطيء يبقى التطبيق.`,
            R`العميل التجريبي: صفحة، وبعدين خطوة «اتقطعت» وسابت stream مفتوح، وبعدين صفحة تانية، وبعدين عميل جديد.`,
            R`سكربت بيسأل السيرفر ويقول العيب فين: السيرفر، ولا التطبيق، ولا العميل.`,
            R`من PowerShell: [[Invoke-WebRequest]] أداة مستقلة برضه. [[-TimeoutSec 5]] عشان متستناش للأبد. [[.StatusCode]] = [[200]].`,
          ],
          try: R`شغّل [[server.js]]، وبعدين [[robot.js]]، وفي ترمنال تاني وانت مستني [[2)]] اعمل [[curl -w]]. وبعدين اقفل [[server.js]] وشغّل [[probe.sh]]: إيه اللي اتغيّر في الرسالة وكود الخروج؟`,
          pre: [{ to: "diag/السيرفر ولا جهازي؟", why: R`نفس السؤال على مستوى الشبكة: العيب عندي ولا عنده` }, { to: "diag/Chrome headless و --user-data-dir نسبي", why: R`مشاكل المتصفح الآلي والـ profile` }, "bash/curl -w '%{http_code}'"],
          teach: R`## ١. المعمل: موقع سليم، وعميل عنده اتصال واحد

~~~js server.js
// server.js: a lab site. "/" answers fast, "/live" is a stream that never ends (like a live-updates page)
const http = require('http');
http.createServer((req, res) => {
  if (req.url === '/live') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    const t = setInterval(() => res.write('data: tick\n\n'), 1000);
    req.on('close', () => clearInterval(t));
    return;
  }
  if (req.url !== '/') { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('not found\n'); }
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>shop lab</h1>\n');
}).listen(3207, () => console.log('lab site on 3207, pid', process.pid));
~~~

~~~js robot.js
// robot.js: an automation client with ONE connection, like a browser profile that is still busy
const http = require('http');
const agent = new http.Agent({ keepAlive: true, maxSockets: 1 });
function goto(path, ms, a = agent) {
  const t0 = Date.now();
  return new Promise((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port: 3207, path, agent: a }, res => {
      res.resume(); res.on('end', () => { clearTimeout(timer); resolve($__bt$__{res.statusCode} in $__{Date.now() - t0}ms$__bt); });
    });
    const timer = setTimeout(() => { req.destroy(); reject(new Error($__btgoto $__{path}: Timeout $__{ms}ms exceeded$__bt)); }, ms);
  });
}
(async () => {
  console.log('1)', await goto('/', 5000));
  http.get({ host: '127.0.0.1', port: 3207, path: '/live', agent }, res => res.resume()); // the interrupted step: a stream left open
  try { console.log('2)', await goto('/', 3000)); } catch (e) { console.log('2)', e.message); }
  const fresh = new http.Agent({ keepAlive: true, maxSockets: 1 });              // a fresh browser
  console.log('3)', await goto('/', 5000, fresh));
  process.exit(0);
})();
~~~

- [[maxSockets: 1]]: العميل بيفتح اتصال واحد بس، وأي طلب تاني بيستنى لحد ما يفضى. المتصفحات الحقيقية عندها حد للاتصالات لكل موقع، وأدوات الأتمتة عندها حالة (صفحات مفتوحة، طلبات معلّقة) بتفضل بعد ما أمر يتقطع.
- [[/live]] بيبعت كل ثانية ومبيخلصش، زي صفحة تحديثات لايف. الخطوة ٢ فتحته ومستنتش، فالاتصال الوحيد بقى مشغول للأبد.
- [[fresh]] = عميل جديد، زي ما تقفل المتصفح الآلي وتفتح واحد.

## ٢. العَرَض، والسؤال المستقل في نفس اللحظة

~~~text node robot.js   (وفي ترمنال تاني curl أثناء ما هو مستني)
1) 200 in 10ms
curl while the robot waits: 200 0.001283s
2) goto /: Timeout 3000ms exceeded
3) 200 in 2ms
~~~

- [[2)]]: نفس الصفحة اللي فتحت في 10ms، دلوقتي timeout.
- [[curl]] في **نفس اللحظة**: [[200]] في ملّي ثانية ونص. السيرفر بيرد عادي.
- [[3)]]: عميل جديد، نفس الصفحة، 2ms.

السيرفر كان سليم طول الوقت. لو كنت صدّقت الـ timeout، كنت هتعمل restart للسيرفر (ومش هيفرق، لأن العميل لسه بايظ) أو تدوّر في لوجات الموقع على حاجة مش موجودة.

**[[curl]] مستقل بجد:** بروسس تاني، واتصال جديد، ومفيش cookies ولا cache ولا profile مشترك مع العميل. ده اللي بيخلّي إجابته شهادة عن السيرفر لوحده.

## ٣. اقرا أرقام [[curl -w]]

~~~text
$ curl -s -o /dev/null -w "%{http_code} connect=%{time_connect}s first-byte=%{time_starttransfer}s total=%{time_total}s\n" http://127.0.0.1:3207/
200 connect=0.000683s first-byte=0.001283s total=0.001326s
~~~

| الرقم | معناه | لو كبير |
|---|---|---|
| [[time_connect]] | لحد ما الاتصال اتفتح | شبكة، أو firewall، أو السيرفر مش بيقبل اتصالات |
| [[time_starttransfer]] | لحد أول بايت من الرد | التطبيق بطيء (قاعدة بيانات، حسبة) |
| [[time_total]] | لحد آخر بايت | الصفحة كبيرة أو الشبكة بطيئة |
| [[http_code]] [[000]] | مفيش رد خالص | السيرفر واقف أو مش واصل |

## ٤. فخ في الكود: timeout مبيشتغلش

أول نسخة من [[robot.js]] كانت بـ [[req.setTimeout(ms, …)]]، والخطوة ٢ **علّقت للأبد** من غير ما تقول timeout. [[req.setTimeout]] بيتحسب على الـ socket، والطلب ده لسه مستني socket في الطابور، فالعدّاد مبدأش أصلًا. الحل اللي فوق: [[setTimeout]] عادي على العملية كلها بيعمل [[req.destroy()]]. (وده نفس اللي أدوات الأتمتة بتعمله: [[page.goto]] ليه timeout على العملية كلها.)

## ٥. سكربت بيقول العيب فين

~~~sh probe.sh
#!/bin/sh
# probe.sh URL: ask the server directly, with a tool that shares nothing with the stuck client
url=$__{1:?usage: probe.sh URL}
out=$(curl -s -o /dev/null --max-time 10 -w "%{http_code} %{time_total}" "$url"); code=$?
set -- $out
if [ "$code" -ne 0 ]; then echo "SERVER? curl exit $code (no answer) -> look at the server"; exit 1; fi
case $1 in
  2*|3*) echo "server OK: $1 in $__{2}s -> the problem is in the client (restart the browser/profile)";;
  *)     echo "server answers but with $1 in $__{2}s -> look at the app"; exit 2;;
esac
~~~

~~~text
$ sh probe.sh http://127.0.0.1:3207/; echo "exit=$?"
server OK: 200 in 0.008245s -> the problem is in the client (restart the browser/profile)
exit=0
$ sh probe.sh http://127.0.0.1:3207/missing-page; echo "exit=$?"
server answers but with 404 in 0.002332s -> look at the app
exit=2
$ taskkill //PID 26124 //F        # stop the lab server
$ sh probe.sh http://127.0.0.1:3207/; echo "exit=$?"
SERVER? curl exit 7 (no answer) -> look at the server
exit=1
~~~

- [[--max-time 10]]: الـ probe نفسه مبيعلّقش.
- [[code=$?]] كود [[curl]] نفسه: [[0]] = جاله رد (أي رد)، [[7]] = مقدرش يتصل، [[28]] = timeout.
- [[set -- $out]] بيقسّم [["200 0.008"]] لـ [[$1]] و [[$2]].
- تلات إجابات بتلات أكواد خروج، فينفع يتحط في سكربت قبل ما يعيد تشغيل أي حاجة.

ومن PowerShell:

~~~text pwsh
PS> $r = Invoke-WebRequest http://127.0.0.1:3207/ -TimeoutSec 5; "$($r.StatusCode) $($r.Content.Trim())"
200 <h1>shop lab</h1>
~~~

(لو السيرفر مبعتش [[Content-Type]] نصي، [[Content]] بيرجع بايتات و [[.Trim()]] بيقع بـ [[Method invocation failed because [System.Byte] does not contain a method named 'Trim'.]]. ده حصل في أول نسخة من المعمل قبل ما نضيف [[text/html]].)

## ٦. اللي اترفض

| البديل | ليه لأ |
|---|---|
| restart للسيرفر | السيرفر سليم، والعميل لسه بايظ، فالـ timeout هيفضل |
| تزوّد الـ timeout لـ ١٢٠ ثانية | الطلب مستني اتصال مش هيفضى، فهيستنى أطول ويقع برضه |
| [[waitUntil: 'domcontentloaded']] بدل [[load]] | جربناها في الحالة الأصلية: نفس الـ timeout، لأن الطلب مبيوصلش للسيرفر أصلًا |
| تسأل السيرفر من نفس العميل | العميل هو المشكوك فيه، ومش هيشهد على نفسه |`,
          deep: {
            why: R`أي عَرَض شايفه من خلال أداة هو عَرَض للأداة **و** للسيرفر مع بعض. الـ timeout معناه «العميل مستلمش رد في الوقت ده»، ومبيقولش السبب في أنهي ناحية. الأداة المستقلة بتشيل نص المعادلة: لو هي جالها رد، العيب في النص التاني.`,
            how: R`(١) [[curl -s -o /dev/null -w "%{http_code} %{time_total}s"]] على نفس الرابط. (٢) [[200]] سريع = السيرفر تمام، العيب في العميل: اقفله وافتح واحد جديد (أو profile جديد). (٣) [[4xx]] أو [[5xx]] = السيرفر بيرد بغلط: لوجات التطبيق. (٤) مفيش رد ([[000]]، exit [[7]] أو [[28]]) = السيرفر أو الشبكة. (٥) بعد الحل: نفس الصفحة من العميل، و [[curl]] تاني.`,
            when: R`سكربت أتمتة أو اختبار E2E بقى يقع بـ timeout فجأة، خصوصًا بعد أمر اتقطع أو خطوة علّقت، أو تطبيق (موبايل، ديسكتوب) بيقول «مفيش اتصال» والموقع فاتح عندك، أو أي مرة هتقول فيها «الموقع واقع».`,
            mistakes: R`- تحكم إن السيرفر واقع من رسالة العميل.
- تعيد تشغيل السيرفر قبل ما تسأله.
- تزوّد الـ timeout.
- تختبر السيرفر من نفس العميل البايظ.
- [[req.setTimeout]] وتفتكره timeout على الطلب كله.
- [[curl]] من غير [[--max-time]] في سكربت.`,
          },
          sol: R`اتجرّب على ويندوز 11: Node 24 للسيرفر والعميل، و [[curl]] من Git Bash، و pwsh 7.7.1. العميل التجريبي ([[robot.js]]) بيقلّد العَرَض باتصال واحد مشغول، مش متصفح حقيقي. رسالة [[Timeout 60000ms exceeded]] و [[waitUntil]] والـ ٠٫٩ ثانية من الحالة الأصلية (Playwright)، ومتعادتش هنا.`,
          ref: [
            { t: "curl --write-out variables", url: "https://everything.curl.dev/usingcurl/verbose/writeout.html" },
            { t: "curl exit codes", url: "https://everything.curl.dev/cmdline/exitcode.html" },
            { t: "Node.js http.Agent (maxSockets, keepAlive)", url: "https://nodejs.org/api/http.html#class-httpagent" },
            { t: "Playwright page.goto (timeout, waitUntil)", url: "https://playwright.dev/docs/api/class-page#page-goto" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الناتج:** [[curl -w]] طلّع [[200 connect=0.000683s first-byte=0.001283s total=0.001326s]] والسكربت الآلي بيقول timeout. العيب فين؟ ولو كان [[000]] و exit [[7]]؟ ولو [[first-byte=8.9s]]؟`, done: R`قلت: الأولى العميل، والتانية السيرفر واقف أو مش واصل، والتالتة التطبيق بطيء (السيرفر بيقبل الاتصال بس بيتأخر في الرد).`, sol: R`إجابة نموذجية:

~~~text
200 بسرعة         -> السيرفر تمام. العيب في العميل (افتحه من جديد).
000 و exit 7       -> مفيش حد بيسمع على البورت: السيرفر واقف، أو العنوان/البورت غلط.
first-byte 8.9s   -> الاتصال اتفتح بسرعة، بس التطبيق اتأخر في أول بايت: قاعدة بيانات أو حسبة.
~~~

~~~text الناتج الحقيقي لما السيرفر واقف
$ curl -sS -o /dev/null http://127.0.0.1:3207/; echo "curl exit=$?"
curl: (7) Failed to connect to 127.0.0.1:3207 after 0 ms: Could not connect to server
curl exit=7
~~~

- [[-sS]]: ساكت بس بيطبع الغلط لو فيه.
- الغلطة الشائعة: تشوف [[time_total]] بس. الرقمين اللي قبله بيقولوا الوقت راح فين.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في [[robot.js]] استبدل الـ [[setTimeout]] بـ [[req.setTimeout(ms, …)]] وشغّله. الخطوة ٢ هتعمل إيه؟ وليه؟ وصلّحه.`, done: R`شفت إن الخطوة ٢ علّقت من غير ما تطبع timeout (وقفتها بـ [[taskkill //PID … //F]])، وشرحت إن [[req.setTimeout]] مستني socket، ورجّعت الـ [[setTimeout]] العادي فطبع [[Timeout 3000ms exceeded]].`, sol: R`~~~js النسخة البايظة (جوه goto)
const req = http.get({ host: '127.0.0.1', port: 3207, path, agent: a }, res => {
  res.resume(); res.on('end', () => resolve($__bt$__{res.statusCode} in $__{Date.now() - t0}ms$__bt));
});
req.setTimeout(ms, () => { req.destroy(); reject(new Error($__btgoto $__{path}: Timeout $__{ms}ms exceeded$__bt)); });
~~~

~~~text الناتج
1) 200 in 14ms
   (... nothing more, the robot hangs; stopped it by PID after checking its command line)
SUCCESS: The process with PID 24632 has been terminated.
~~~

- [[req.setTimeout]] = «لو الـ socket سكت المدة دي». الطلب في الطابور ملوش socket لسه، فالعدّاد عمره ما بدأ، والطلب بيستنى للأبد.
- [[setTimeout]] عادي بيتحسب من لحظة ما طلبت، مهما كان الطلب فين. وفي الرد الناجح [[clearTimeout(timer)]] عشان ميقعش بعدين.
- والدرس الأكبر: عميل «معلّق من غير أي رسالة» ممكن يكون طلب مستني في طابور جوه العميل نفسه.` },
            { lvl: 'تحدي', t: R`**ابني:** [[probe.sh URL]] (القسم ٥): تلات إجابات بتلات أكواد خروج: [[0]] السيرفر تمام والعيب في العميل، [[2]] السيرفر بيرد بغلط، [[1]] مفيش رد. وبـ [[--max-time]] عشان ميعلّقش هو كمان. جرّبه على [[/]] و [[/missing-page]] وبعد ما تقفل السيرفر.`, done: R`[[server OK: 200 …]] و [[exit=0]]، [[server answers but with 404 …]] و [[exit=2]]، [[SERVER? curl exit 7 (no answer)]] و [[exit=1]].`, sol: R`الكود في القسم ٥ من الشرح، والناتج:

~~~text
server OK: 200 in 0.008245s -> the problem is in the client (restart the browser/profile)
exit=0
server answers but with 404 in 0.002332s -> look at the app
exit=2
SERVER? curl exit 7 (no answer) -> look at the server
exit=1
~~~

- [[curl]] بيخرج بـ [[0]] حتى مع [[404]] (جاله رد). الفرق بين «رد بغلط» و «مفيش رد» بيجي من [[http_code]] مش من كود [[curl]]. (لو عايز [[curl]] نفسه يفشل على 4xx/5xx: [[--fail]]، بس ساعتها تخسر التفرقة.)
- [[case $1 in 2*|3*)]]: [[2xx]] و [[3xx]] (redirect) يعتبروا رد سليم.
- استخدمه قبل أي restart: [[sh probe.sh URL || echo "don't restart the browser, look at the server"]].` },
          ],
        },
        {
          cmd: "الموقع مش بيفتح على جهاز واحد بس",
          title: "«This site can't be reached» على الموبايل واللابتوب فاتح: السيرفر، ولا الطريق، ولا الـ DNS بتاع الجهاز؟",
          learn: R`تمشي على أربع أسئلة بالترتيب: الخدمة شغالة عندها؟ الطريق ليها شغال بالعنوان؟ الاسم معروف عند الـ DNS الصح؟ والجهاز ده بيسأل مين؟ وتستخدم [[curl --resolve]] عشان تفصل الاسم عن الطريق، وتقرا كود خروج curl. وتعيد القياس قبل ما تتهم الـ VPN، وتفرّق بين «مسموح ينفتح للنت» و «مفتوح للنت فعلًا».`,
          out: R`على اللابتوب [[panel ok]]، وعلى الموبايل [[curl: (6) Could not resolve host: panel.mesh.test]]، ومن نفس الموبايل بالعنوان ([[--resolve]]) [[panel ok]]. و [[dig]] من الموبايل: [[status: NXDOMAIN]] من [[10.20.0.54]]، ومن DNS الشبكة: [[10.20.0.10]]. وبعد تغيير الـ DNS: [[panel ok]].`,
          desc: R`لوحة تحكم على جهازك، بتوصلها من أي مكان عن طريق شبكة خاصة (overlay زي Tailscale أو WireGuard)، وليها اسم خاص جوه الشبكة. اللابتوب بيفتحها، والموبايل على نفس الشبكة بيقول **This site can't be reached**.
1. **العَرَض:** جهاز واحد بس مبيفتحش، والباقي تمام.
2. **التضييق:** الخدمة بترد محليًا، ومن الموبايل **بالعنوان** بترد، وبالاسم لأ. يبقى الاسم هو المشكلة، مش السيرفر ولا النفق.
3. **السبب:** الموبايل متظبط على Private DNS بيمنع الإعلانات، وده سيرفر عام عمره ما سمع عن الاسم الخاص، فبيرد «مفيش اسم كده».
4. **الحل:** الجهاز يسأل DNS الشبكة الخاصة (تقفل Private DNS)، ومنع الإعلانات يتحط جوه DNS الشبكة نفسها.
5. **التأكيد:** نفس الأمر بالاسم من نفس الجهاز.`,
          example: R`curl -sS --cacert /certs/cert.pem https://panel.mesh.test/
curl -sS --cacert /certs/cert.pem --resolve panel.mesh.test:443:10.20.0.10 https://panel.mesh.test/
dig panel.mesh.test | grep -E 'status|SERVER'
dig panel.mesh.test @10.20.0.53 +short
sh reach.sh panel.mesh.test 10.20.0.10 10.20.0.53`,
          lines: [
            R`العَرَض زي ما الجهاز شايفه. [[-sS]] ساكت بس بيطبع الغلط، و [[--cacert]] عشان الشهادة بتاعة المعمل عاملينها بنفسنا. كود الخروج هو أهم حاجة هنا.`,
            R`نفس الطلب بنفس الاسم والشهادة، بس بنقول لـ curl العنوان بإيدنا ([[اسم:بورت:عنوان]]) فمبيسألش DNS خالص. لو اشتغل، السيرفر والطريق والشهادة كلهم سلام.`,
            R`بيسأل الـ DNS **بتاع الجهاز ده**. [[status]] نتيجة السؤال، و [[SERVER]] مين اللي رد. السطر التاني ده هو اللي بيكشف القصة.`,
            R`نفس السؤال لـ DNS الشبكة الخاصة بالتحديد ([[@عنوان]]). [[+short]] يطبع الإجابة بس.`,
            R`السكربت من التمرين الأخير: بيمشي على الطبقات ويقف عند أول واحدة بايظة.`,
          ],
          try: R`شغّل المعمل، وقبل ما تصلّح حاجة خمّن: لو كتبت [[10.20.0.53]] في [[laptop.conf]] و [[10.20.0.54]] في [[phone.conf]]، مين هيفتح [[shop.example.test]]؟ جرّبها بـ [[dig +short]]. كل DNS عارف نص الدنيا بس.`,
          pre: [{ to: "net/dns", why: R`الاسم بيتحوّل لعنوان إزاي` }, { to: "diag/السيرفر ولا جهازي؟", why: R`السؤال الأول في أي عطل شبكة` }, { to: "diag/فحص النفق بيختبر الطريق الغلط", why: R`لما الفحص نفسه يبص على مكان غلط` }],
          teach: R`## ١. المعمل: جهازين و اتنين DNS

~~~dockerfile Dockerfile
FROM alpine:3.20
RUN apk add --no-cache dnsmasq curl bind-tools openssl nginx iptables
~~~

~~~bash server.sh
mkdir -p /certs
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes -days 30 -subj /CN=panel.mesh.test \
  -addext subjectAltName=DNS:panel.mesh.test -keyout /certs/key.pem -out /certs/cert.pem 2>/dev/null
cat > /etc/nginx/http.d/default.conf <<'N'
server {
  listen 443 ssl;
  server_name panel.mesh.test;
  ssl_certificate /certs/cert.pem;
  ssl_certificate_key /certs/key.pem;
  location / { return 200 "panel ok\n"; }
}
N
exec nginx -g 'daemon off;'
~~~

~~~yaml compose.yaml
name: dns-lab

services:
  server:
    build: .
    image: lab-dns
    init: true
    command: sh /server.sh
    cap_add: [NET_ADMIN]
    volumes: [certs:/certs, ./server.sh:/server.sh:ro]
    networks: { mesh: { ipv4_address: 10.20.0.10 } }
  mesh-dns:
    image: lab-dns
    init: true
    command: dnsmasq -k --no-resolv --no-hosts --address=/panel.mesh.test/10.20.0.10 --log-queries --log-facility=-
    networks: { mesh: { ipv4_address: 10.20.0.53 } }
  adblock-dns:
    image: lab-dns
    init: true
    command: dnsmasq -k --no-resolv --no-hosts --address=/shop.example.test/10.20.0.80 --address=/ads.example.test/0.0.0.0 --local=/test/ --log-queries --log-facility=-
    networks: { mesh: { ipv4_address: 10.20.0.54 } }
  laptop:
    image: lab-dns
    init: true
    command: sleep infinity
    volumes: [certs:/certs:ro, ./laptop.conf:/etc/resolv.conf:ro]
    networks: { mesh: { ipv4_address: 10.20.0.20 } }
  phone:
    image: lab-dns
    init: true
    command: sleep infinity
    volumes: [certs:/certs:ro, ./phone.conf:/etc/resolv.conf:ro]
    networks: { mesh: { ipv4_address: 10.20.0.30 } }

networks:
  mesh: { ipam: { config: [{ subnet: 10.20.0.0/24 }] } }
volumes:
  certs:
~~~

~~~bash
echo "nameserver 10.20.0.53" > laptop.conf
echo "nameserver 10.20.0.54" > phone.conf
docker compose up -d
~~~

- **[[mesh-dns]]** = DNS الشبكة الخاصة. الوحيد اللي عارف [[panel.mesh.test]].
- **[[adblock-dns]]** = DNS عام بيمنع الإعلانات: عارف [[shop.example.test]]، وبيرد على [[ads.example.test]] بـ [[0.0.0.0]]، وأي اسم تاني [[NXDOMAIN]].
- الفرق الوحيد بين اللابتوب والموبايل: **سطر واحد** في [[/etc/resolv.conf]].

> على ويندوز من Git Bash اكتب الأول [[export MSYS_NO_PATHCONV=1]]، وإلا [[/certs/cert.pem]] هيتحوّل لمسار ويندوز.

---

## ٢. ترتيب الفحص، وليه كده

| # | السؤال | الأمر | النتيجة | استبعدنا إيه |
|---|---|---|---|---|
| ١ | الخدمة شغالة عندها؟ | على السيرفر: [[curl … --resolve panel.mesh.test:443:127.0.0.1]] | [[panel ok]] | البرنامج، والبورت، والشهادة |
| ٢ | جهاز تاني بيفتح؟ | من اللابتوب | [[panel ok]] | السيرفر والنفق من ناحيته |
| ٣ | الطريق من **الجهاز ده** شغال؟ | من الموبايل بـ [[--resolve]] | [[panel ok]] | النفق والـ firewall |
| ٤ | الجهاز ده بيسأل مين؟ | من الموبايل: [[dig]] | [[NXDOMAIN]] من [[10.20.0.54]] | فضل ده بس |

بنبدأ من السيرفر ونطلع لبره: لو الخدمة نفسها واقفة، أي كلام عن DNS تضييع وقت. والخطوة ٣ هي اللي بتقسم المشكلة نصين: **بالعنوان شغال وبالاسم لأ = الاسم**.

~~~text من الموبايل
$ curl -sS --cacert /certs/cert.pem https://panel.mesh.test/
curl: (6) Could not resolve host: panel.mesh.test

$ curl -sS --cacert /certs/cert.pem --resolve panel.mesh.test:443:10.20.0.10 https://panel.mesh.test/
panel ok

$ dig panel.mesh.test
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 52779
;; SERVER: 10.20.0.54#53(10.20.0.54) (UDP)

$ dig panel.mesh.test @10.20.0.53 +short
10.20.0.10
~~~

[[NXDOMAIN]] معناها «الاسم ده مش موجود»، وده رد واثق مش عطل. الـ DNS شغال سليم، هو بس مش السيرفر الصح للاسم ده.

### وعلى موبايل حقيقي من غير ترمنال؟

- بص على الكود الصغير تحت الرسالة: الأسماء اللي فيها [[DNS]] أو [[NAME_NOT_RESOLVED]] = الاسم، و [[CONNECTION_REFUSED]] = وصلت ومفيش حد بيسمع، و [[TIMED_OUT]] = الطريق.
- افتح العنوان بالرقم في المتصفح: لو طلعلك **تحذير شهادة** يبقى وصلت. التحذير هنا خبر حلو.
- **Private DNS** (من صفحة مساعدة Android): Settings، وبعدين Network & internet، وبعدين Private DNS. الاختيارات: [[Off]] و [[Automatic]] و [[Private DNS provider hostname]]. لو الأخير متحدد، كل أسئلة الموبايل رايحة للسيرفر ده.

---

## ٣. الحل

~~~bash
echo "nameserver 10.20.0.53" > phone.conf
docker compose exec phone curl -sS --cacert /certs/cert.pem https://panel.mesh.test/
~~~

~~~text
panel ok
~~~

في الموبايل الحقيقي: Private DNS على Off وجرّب الاسم. في الحالة الأصلية ده اللي فتحها. ولو عايز ترجّعه Automatic، جرّب بعدها تاني: السلوك بيختلف من شبكة لشبكة.

| البديل | ليه لأ |
|---|---|
| تفتح بالعنوان دايمًا | الشهادة باسم مش برقم، فهتتعوّد تعدّي التحذير. وده أخطر من العطل |
| تكتب الاسم في DNS عام بعنوان داخلي | بيشتغل، بس أسامي أجهزتك وعناوينها بقت مكشوفة، وبعض الراوترات بترفض عنوان خاص جاي من DNS عام |
| تفتح اللوحة للإنترنت كله | حلّيت اسم بباب مفتوح |
| **منع الإعلانات جوه DNS الشبكة نفسها** | ده الأحسن على المدى الطويل: الميزتين مع بعض |

---

## ٤. قبل ما تقول «الـ VPN هو السبب»: قيس تاني

في الحالة الأصلية كان فيه VPN تاني شغال على اللابتوب. أول [[ping]] في النفق ضاع، فالاستنتاج السهل: الـ VPN بيبلع الترافيك، اقفله. بعد دقايق نفس الـ ping عدّى والـ VPN **لسه شغال**. يعني كان بريء، والأول كان نفق لسه بيتفتح.

مرة واحدة مش قياس. ده شكلها في المعمل، والعطل المؤقت معمول بإيدينا أول ٥ ثواني:

~~~bash probe.sh
for i in 1 2 3 4 5 6; do
  printf '%s ' "$(date +%T)"
  ping -c1 -W1 10.20.0.10 >/dev/null && echo ok || echo lost
  sleep 1
done
~~~

~~~bash
docker compose exec -T server iptables -A INPUT -p icmp -j DROP      # العطل
(sleep 5; docker compose exec -T server iptables -D INPUT -p icmp -j DROP) &   # ويروح بعد 5 ثواني
docker compose exec -T phone sh -s < probe.sh
~~~

~~~text
14:26:50 lost
14:26:52 lost
14:26:54 lost
14:26:56 ok
14:26:57 ok
14:26:58 ok
~~~

- لو كنت قست مرة واحدة في أول ٥ ثواني كنت هتقول «الطريق مقطوع»، وتقفل حاجة ملهاش ذنب.
- **الوقت جنب كل نتيجة:** عشان تعرف العطل بدأ وخلص إمتى، وتقارنه بحاجة غيّرتها.
- **عشان تتهم حاجة لازم تتغيّر معاها:** شغالة = بايظ، مقفولة = تمام، ورجّعتها = بايظ تاني. غير كده صدفة.

---

## ٥. فخ: مسموح مش معناها مفتوح

وانت بتدوّر هتلاقي زرار «انشر على الإنترنت» متفعّل، وتفتكر إن اللوحة مكشوفة (أو إن ده المفروض يخلّيها تفتح من بره). الإذن حاجة والنشر حاجة. المثال في Docker:

~~~dockerfile Dockerfile.expose
FROM nginx:1.27-alpine
EXPOSE 80
~~~

~~~bash
docker build -t lab-expose -f Dockerfile.expose .
docker run -d --rm --name exp1 lab-expose
docker run -d --rm --name exp2 -p 127.0.0.1:18080:80 lab-expose
docker ps --filter name=exp --format 'table {{.Names}}\t{{.Ports}}'
docker stop exp1 exp2
~~~

~~~text الناتج
NAMES     PORTS
exp2      127.0.0.1:18080->80/tcp
exp1      80/tcp
~~~

الاتنين فيهم [[EXPOSE 80]]. [[exp1]] محدش بيوصله من جهازك، لأن [[EXPOSE]] كلام مكتوب. اللي فتح هو [[-p]].

نفس الفكرة في Tailscale (**من الوثائق الرسمية، متشغّلتش هنا**):

| الخطوة | بتعمل إيه |
|---|---|
| الـ attribute [[funnel]] في الـ policy | بتقول **مين مسموحله** يستخدم Funnel. مبتنشرش حاجة |
| [[tailscale serve localhost:3000]] | بيوصّل الخدمة لأجهزة شبكتك بس |
| [[tailscale funnel 3000]] | **ده اللي بينشر** على الإنترنت، على بورت 443 أو 8443 أو 10000 |
| [[tailscale funnel status]] | الحقيقة: إيه المفتوح دلوقتي |
| نفس الأمر وفي آخره [[off]] | يقفل |

القاعدة: متسألش الإعدادات «مفتوح؟»، اسأل الحالة ([[status]] أو [[docker ps]] أو [[ss -tlnp]])، وجرّب من جهاز بره الشبكة.

---

## ٦. تمنعها إزاي

- في صفحة تشغيل الأداة: «لو جهاز واحد مبيفتحش، شوف Private DNS» قبل أي حاجة تانية.
- سكربت [[reach.sh]] (آخر تمرين) جنب المشروع.
- في اللوحة: اعرض اللينك بالاسم، ومتعرضش العنوان إلا للتشخيص.

## الخلاصة

| اللي شفته | يعني | روح فين |
|---|---|---|
| ولا جهاز بيفتح | السيرفر أو النشر | البرنامج واللوج |
| جهاز واحد لأ، وبالعنوان بيفتح | DNS الجهاز ده | Private DNS أو تطبيق منع إعلانات |
| جهاز واحد لأ، وبالعنوان لأ | الطريق | النفق والـ firewall على الجهاز ده |
| بيشتغل ويقف | مؤقت | قيس بوقت كذا مرة |`,
          deep: {
            why: R`الرسالة واحدة لأربع أعطال مختلفة، وأول رد فعل بيبقى إعادة تشغيل السيرفر أو قفل الـ VPN. الاتنين بيضيّعوا وقت، والتاني ممكن يقطع النت عن صاحب الجهاز.`,
            how: R`المتصفح بيعمل خطوتين: يسأل عن الاسم، وبعدين يتصل بالعنوان. الشبكة الخاصة بتحط سيرفر DNS بتاعها عند كل جهاز، بس لما تحدد اسم سيرفر في Private DNS، الموبايل بيسأل السيرفر ده بدل اللي الشبكة عرضته (ده اللي شفناه في الحالة الأصلية: قفله حل المشكلة). اسم زي [[panel.mesh.test]] مالوش وجود بره الشبكة، فالسيرفر العام بيرد NXDOMAIN بكل ثقة.`,
            when: R`أي مرة «شغال عندي ومش شغال عنده» على اسم داخلي: لوحة في الشغل، سيرفر بيت، بيئة staging ورا VPN. ونفس الترتيب بينفع لموقع عام نقل من استضافة لاستضافة.`,
            mistakes: R`تجرّب بـ [[ping]] الاسم بس (بيخلط الاسم بالطريق). وتفحص من السيرفر وتقول «شغال». وتقيس مرة واحدة. وتقفل كل حاجة مرة واحدة فمتعرفش مين كان السبب. وتتخطى تحذير الشهادة عشان «يفتح». وتفتكر [[NXDOMAIN]] معناها الـ DNS واقع: الواقع بيدّي [[timed out]].`,
          },
          sol: R`اتجرّب في Docker على ويندوز 11: Alpine 3.20 بـ dnsmasq و nginx و curl و dig. الأسامي كلها مخترعة ([[.test]] محجوز للتجارب). خطوات Android و Tailscale من صفحات المساعدة الرسمية. لما تخلص: [[docker compose down]].`,
          practice: [
            { lvl: 'سريع', t: R`**وصّل:** أربع تشغيلات لـ curl طلعت أكواد خروج [[6]] و [[7]] و [[28]] و [[60]]. كل واحد بيقول إيه عن مكان العطل؟ وهات كل واحد بإيدك من المعمل.`, done: R`طلّعت الأربعة، ولكل واحد جملة: الاسم، ولا البورت، ولا الطريق، ولا الشهادة.`, sol: R`~~~bash من الموبايل بعد ما الـ DNS اتصلّح
curl -sS --max-time 3 http://10.20.0.10:8081/
curl -sS --max-time 3 http://10.20.0.99/
curl -sS https://panel.mesh.test/
~~~

~~~text الناتج، ومعاه رقم 6 من القسم ٢
curl: (6) Could not resolve host: panel.mesh.test
curl: (7) Failed to connect to 10.20.0.10 port 8081 after 0 ms: Could not connect to server
curl: (28) Connection timed out after 3002 milliseconds
curl: (60) SSL certificate problem: self-signed certificate
~~~

| الكود | وصلت لحد فين |
|---|---|
| [[6]] | ولا خطوة: الاسم متعرفش |
| [[7]] | وصلت للجهاز، ومفيش برنامج على البورت |
| [[28]] | مفيش رد: عنوان غلط، أو firewall بيرمي، أو النفق واقف |
| [[60]] | وصلت للبرنامج نفسه! الشهادة بس اللي مش موثوقة |

- [[7]] سريعة (0 ms) و [[28]] بتاخد المهلة كلها. الفرق في الوقت لوحده تشخيص.
- من غير [[--max-time]] الـ [[28]] ممكن تعلّق أكتر من دقيقتين.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** تلات أشكال رد من [[dig]]: [[status: NXDOMAIN]]، و [[status: REFUSED]]، و [[timed out]]. أنهي واحد فيهم السيرفر مش موجود أصلًا؟ وأنهي واحد السيرفر بيقول «مش شغلي»؟`, done: R`فرّقت بين «مفيش اسم» و «مش هجاوبك» و «مفيش حد هنا».`, sol: R`~~~bash
dig unknown.example.test @10.20.0.53 | grep status
dig +time=2 +tries=1 panel.mesh.test @10.20.0.99
~~~

~~~text الناتج
;; ->>HEADER<<- opcode: QUERY, status: REFUSED, id: 18368
;; communications error to 10.20.0.99#53: timed out
;; no servers could be reached
~~~

- **[[NXDOMAIN]]:** السيرفر شغال وبيقول الاسم مش موجود. اسأل: ده السيرفر الصح؟
- **[[REFUSED]]:** شغال بس مش هيدوّرلك على الاسم ده (الـ DNS بتاع المعمل ملوش سيرفر أعلى يسأله).
- **[[timed out]]:** مفيش حد رد. هنا بس تقول «الـ DNS واقع» أو البورت 53 مقفول.` },
            { lvl: 'تحدي', t: R`**ابني أداة:** [[reach.sh NAME IP DNS]] بتتشغّل على الجهاز اللي مش فاتح، وتقف عند أول طبقة بايظة: الخدمة بالعنوان، وبعدين DNS الشبكة، وبعدين DNS الجهاز. وكود خروج [[1]] لو فيه عطل.`, done: R`طلّعت رسالة مختلفة في الأربع حالات: DNS الجهاز غلط، وكله تمام، وعنوان مبيردش، وبورت مفيش عليه حد.`, sol: R`~~~sh reach.sh
name=$1 ip=$2 dns=$3
step() { printf '%-22s %s\n' "$1" "$2"; }

curl -s -o /dev/null --max-time 3 --cacert /certs/cert.pem --resolve "$name:443:$ip" "https://$name/"
code=$?
case $code in
  0) step 'service by address' ok ;;
  7) step 'service by address' 'refused: nothing listens there'; exit 1 ;;
  28) step 'service by address' 'timeout: route or firewall'; exit 1 ;;
  60) step 'service by address' 'certificate not trusted'; exit 1 ;;
  *) step 'service by address' "curl exit $code"; exit 1 ;;
esac

right=$(dig +short +time=2 +tries=1 "$name" @"$dns" | tail -1)
[ "$right" = "$ip" ] || { step 'private dns' "says '$right'"; exit 1; }
step 'private dns' ok

mine=$(dig +short +time=2 +tries=1 "$name" | tail -1)
[ "$mine" = "$ip" ] || { step 'this device dns' "says '$mine': fix the device resolver"; exit 1; }
step 'this device dns' ok
~~~

~~~bash
docker compose exec -T phone sh -s -- panel.mesh.test 10.20.0.10 10.20.0.53 < reach.sh
~~~

~~~text الناتج في الأربع حالات
service by address     ok
private dns            ok
this device dns        says '': fix the device resolver
exit 1

service by address     ok
private dns            ok
this device dns        ok
exit 0

service by address     timeout: route or firewall
exit 1

service by address     refused: nothing listens there
exit 1
~~~

- **بالعنوان الأول:** لو الطريق مقطوع، سؤال الـ DNS مش هيفيد.
- [[code=$?]] على طول بعد curl: أي أمر في النص بيغيّر [[$?]].
- [[tail -1]] عشان لو الاسم CNAME، [[dig +short]] بيطبع كذا سطر والعنوان آخرهم.
- [[sh -s -- …]] بيقرا السكربت من الـ stdin ويديله الـ arguments، فمش محتاج تنسخه جوه الكونتينر.` },
          ],
          ref: [
            { t: "curl: exit codes", url: "https://curl.se/docs/manpage.html#EXIT" },
            { t: "Android Help: Private DNS", url: "https://support.google.com/android/answer/9654714" },
            { t: "Tailscale Docs: Funnel", url: "https://tailscale.com/kb/1223/funnel" },
            { t: "Tailscale Docs: MagicDNS", url: "https://tailscale.com/kb/1081/magicdns" },
            { t: "Docker Docs: EXPOSE", url: "https://docs.docker.com/reference/dockerfile/#expose" },
          ],
        }
      ],
    }
]);
