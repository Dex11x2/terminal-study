// تكملة تاب net: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/net/01.js (شرح حقول الدرس في أوله)
MORE("net", [
    {
      t: "توصل للإجابة بنفسك في الشبكات",
      l: 2,
      time: R`حوالي ساعة`,
      goal: [
        R`تقرا رسالة الفشل وتعرف منها حصل إيه في الشبكة، من غير تخمين.`,
        R`تفرّق بين «refused» و«timeout» و«unreachable»، وتعرف إن refused مش دايمًا «مفيش حاجة بتسمع».`,
        R`تختار الأداة الصح لكل سؤال، وتبدأ من الطبقة الصح.`,
      ],
      use: {
        net: R`أول دقيقة في أي «مش بيوصل» بتحدد هتقضي عشر دقايق ولا ساعة. والرسالة نفسها بتقولك نص الإجابة.`,
        prog: R`[[ECONNREFUSED]] و [[ETIMEDOUT]] و [[EHOSTUNREACH]] اللي بتشوفهم في Node و Python هما نفس الحاجات دي بالظبط.`,
        work: R`«مش شغال» مش معلومة. «Connection refused بعد 0ms» معلومة.`,
      },
      lab: R`# المعمل من القسم اللي فات: up.sh`,
      projects: [
        { t: R`جدول الفشل بتاعك`, what: R`على المعمل، اعمل الخمس حالات (شغّال، مفيش حاجة بتسمع، DROP، REJECT، host-unreachable)، وسجّل لكل واحدة: رسالة [[curl]]، ورسالة [[nc]]، والـ errno من Python، والوقت، وشكلها في [[tcpdump]]. ده جدول هترجع له.` },
        { t: R`سكربت تشخيص`, what: R`سكربت بياخد عنوان وبورت، ويعمل بالترتيب: [[ip route get]]، و [[getent hosts]] لو اسم، و [[nc -zv]]، و [[curl -v]]. ويطبع في الآخر: الطبقة اللي وقف عندها.` },
      ],
      n: R`الرسايل والأوقات هنا كلها من المعمل اللي فات، اتشغّلت فعلًا`,
      items: [
        {
          cmd: "اقرا الفشل: refused و timeout و unreachable",
          title: "الرسالة والوقت بيقولوا حصل إيه",
          learn: R`تعرف كل نوع فشل شكله إيه في الرسالة والوقت و tcpdump.`,
          out: R`من رسالة واحدة تعرف المشكلة في الجهاز ولا في السكة ولا في الطرف التاني.`,
          use: {
            net: R`[[RST]] جه بسرعة = حد رد (البرنامج أو firewall). مفيش رد خالص = حاجة بترمي في صمت. و ICMP = حد في السكة قال «مش هعدّي».`,
            prog: R`في Node: [[ECONNREFUSED]] و [[ETIMEDOUT]] و [[EHOSTUNREACH]]. في Python: [[ConnectionRefusedError]] و [[TimeoutError]] و [[OSError: [Errno 113]]]. نفس الكيرنل، نفس الأسباب.`,
          },
          desc: R`على المعمل، الراوتر عليه قواعد مختلفة لكل بورت، وجرّبت من [[pc-a]] بـ Python (عشان الـ errno يبان):

| البورت | اللي عملته | النتيجة | الوقت |
|---|---|---|---|
| 80 | سيرفر شغّال | اتوصل | 5ms |
| 81 | **مفيش حاجة بتسمع** | [[ConnectionRefusedError: [Errno 111] Connection refused]] | **0ms** |
| 82 | الراوتر [[DROP]] | [[TimeoutError: timed out]] | **5005ms** |
| 83 | الراوتر [[REJECT]] (الافتراضي) | **[[ConnectionRefusedError: [Errno 111]]]** | 0ms |
| 84 | [[REJECT --reject-with icmp-host-unreachable]] | [[OSError: [Errno 113] Host is unreachable]] | 0ms |
| 85 | [[REJECT --reject-with tcp-reset]] | [[ConnectionRefusedError: [Errno 111]]] | 0ms |

**تلات حاجات من الجدول ده:**

**١. الوقت بيفرّق.** refused في 0ms — حد رد فورًا. timeout بعد المهلة كلها — محدش رد خالص.

**٢. «Connection refused» مش دليل إن مفيش برنامج.** بورت 81 (فاضي) وبورت 83 (firewall) طلّعوا **نفس الرسالة بالظبط**. فلما تشوف refused، لسه لازم تتأكد إن البرنامج شغّال على الجهاز نفسه ([[ss -tlnp]]).

**٣. [[curl]] الحديث بيخبّي الفرق.** [[curl 8.14]] طلّع للأربع حالات (81 و 83 و 84 و 85) نفس الرسالة:

[[curl: (7) Failed to connect to 10.10.2.20 port 81 after 0 ms: Could not connect to server]]

بس [[nc]] بيفرّق:

[[nc: connect to 10.10.2.20 port 81 (tcp) failed: Connection refused]]

[[nc: connect to 10.10.2.20 port 82 (tcp) timed out: Operation in progress]]

[[nc: connect to 10.10.2.20 port 84 (tcp) failed: Host is unreachable]]

**و [[tcpdump]] بيوريك ليه:**

[[10.10.1.10.44250 > 10.10.2.20.81: Flags [S]]] ← [[10.10.2.20.81 > 10.10.1.10.44250: Flags [R.]]]

[[10.10.1.10.58624 > 10.10.2.20.82: Flags [S]]] ×٣ — ومفيش رد

الـ [[SYN]] على 82 اتبعت **تلات مرات**: الكيرنل بيعيد المحاولة لأنه مش عارف الباكت ضاعت ولا اتأخرت.`,
          example: R`# probe.py — بيجرّب كل بورت ويطبع الـ errno والوقت
import socket, sys, time
for target in sys.argv[1:]:
    host, port = target.rsplit(":", 1)
    t = time.monotonic()
    try:
        socket.create_connection((host, int(port)), timeout=5).close()
        r = "اتوصل"
    except Exception as e:
        r = f"{type(e).__name__}: {e}"
    print(f"{target:<18} {round((time.monotonic()-t)*1000):>5}ms  {r}")`,
          lines: [
            R`[[socket]] مباشرة، من غير مكتبة — عشان الـ errno يبان زي ما الكيرنل رجّعه.`,
            R`لكل عنوان:بورت.`,
            R`[[rsplit(":", 1)]] بيقسم من الآخر.`,
            R`بداية الوقت. [[monotonic]] مش بتتأثر بتغيير الساعة.`,
            R`محاولة.`,
            R`[[create_connection]] بيعمل TCP handshake بس، ومهلة ٥ ثواني.`,
            R`اتوصل.`,
            R`أي فشل.`,
            R`اسم الخطأ ورسالته — هنا الـ errno.`,
            R`العنوان، والوقت بالمللي، والنتيجة.`,
          ],
          try: R`[[docker exec -i pc-a sh -c 'cat > /probe.py' < probe.py]] وبعدين [[docker exec pc-a python3 /probe.py 10.10.2.20:80 10.10.2.20:81 10.10.2.20:82]]. وبعدين على جهازك انت: [[python probe.py localhost:1 example.com:81]] — وقارن.`,
          flag: "script",
          deep: {
            why: R`الكيرنل بيعرف بالظبط حصل إيه، وبيرجّعه كرقم. وكل أداة بتترجم الرقم ده لرسالة — بعضها بتفصّل، وبعضها بتجمّع.`,
            how: R`**الجدول اللي بتحفظه:**

| الرسالة | errno | حصل إيه | السبب الغالب |
|---|---|---|---|
| Connection refused | [[ECONNREFUSED]] 111 | [[RST]] رجع، أو ICMP port-unreachable | مفيش برنامج، **أو** firewall [[REJECT]] |
| timed out | [[ETIMEDOUT]] | مفيش أي رد | firewall [[DROP]]، أو الجهاز مش موجود، أو الرد بيرجع من طريق تاني |
| Host is unreachable | [[EHOSTUNREACH]] 113 | ICMP host-unreachable | راوتر في السكة رافض، أو ARP فشل على نفس الشبكة |
| Network is unreachable | [[ENETUNREACH]] 101 | **من جهازك**، مفيش طريق | جدول التوجيه عندك |
| Name or service not known / Could not resolve | — | DNS | الاسم أو الـ resolver |
| Connection reset by peer | [[ECONNRESET]] 104 | [[RST]] **بعد** ما الاتصال اتفتح | البرنامج وقع، أو proxy قطع |

(الأرقام دي من لينكس. ويندوز ليه أرقام تانية — [[WSAECONNREFUSED]] = 10061 مثلًا — بس نفس المعنى.)

**والوقت بيكمّل الصورة:**

| | |
|---|---|
| 0ms | حد رد — الطرف التاني أو firewall قريب |
| بالظبط المهلة | محدش رد — اتأكد من المهلة اللي انت حاططها |
| ٢١ ثانية تقريبًا على لينكس | المهلة الافتراضية للـ SYN (٦ إعادات) — لو مفيش timeout في الكود |

(رقم الـ ٢١ ثانية من [[tcp_syn_retries]] الافتراضي في لينكس، ومااتقاسش هنا.)

**إزاي تفرّق refused البرنامج من refused الـ firewall؟** من الجهاز نفسه:

~~~bash
docker exec web-b ss -tlnp
~~~

~~~text اتشغّل فعلًا
LISTEN 0  5   0.0.0.0:80   0.0.0.0:*   users:(("python3",pid=1,fd=3))
~~~

لو البورت مش في القايمة: البرنامج. لو في القايمة والـ refused لسه: فيه حاجة في السكة بترفض.

**وفي الكود:**

~~~js
// Node
try { await fetch(url); }
catch (e) { console.log(e.cause?.code); }   // ECONNREFUSED | ETIMEDOUT | EHOSTUNREACH | ENOTFOUND
~~~`,
            when: R`أول ما أي اتصال يفشل. قبل ما تغيّر أي حاجة.`,
            mistakes: R`«refused» = «البرنامج واقف» من غير ما تبص على [[ss]]. أو تعتمد على [[curl]] الحديث في التفرقة. أو متبصش على الوقت. أو timeout بـ ٢١ ثانية لأن الكود مفيهوش مهلة.`
          },
          teach: R`## تجربة واحدة، ست نتايج

الراوتر عليه قاعدة مختلفة لكل بورت:

~~~bash
docker exec router sh -c '
  iptables -A FORWARD -p tcp --dport 82 -j DROP
  iptables -A FORWARD -p tcp --dport 83 -j REJECT
  iptables -A FORWARD -p tcp --dport 84 -j REJECT --reject-with icmp-host-unreachable
  iptables -A FORWARD -p tcp --dport 85 -j REJECT --reject-with tcp-reset'
~~~

~~~bash
docker exec pc-a python3 /probe.py 10.10.2.20:80 10.10.2.20:81 10.10.2.20:82 10.10.2.20:83 10.10.2.20:84 10.10.2.20:85
~~~

~~~text اتشغّل فعلًا · Docker 29.6، Python 3.12
10.10.2.20:80          5ms  اتوصل
10.10.2.20:81          0ms  ConnectionRefusedError: [Errno 111] Connection refused
10.10.2.20:82       5005ms  TimeoutError: timed out
10.10.2.20:83          0ms  ConnectionRefusedError: [Errno 111] Connection refused
10.10.2.20:84          0ms  OSError: [Errno 113] Host is unreachable
10.10.2.20:85          0ms  ConnectionRefusedError: [Errno 111] Connection refused
~~~

---

## ١. الوقت بيفرّق

| | |
|---|---|
| **0ms** | حد رد فورًا |
| **5005ms** | محدش رد — المهلة خلصت |

---

## ٢. refused مش دليل

بورت **81** (مفيش حاجة بتسمع) وبورت **83** (firewall [[REJECT]]) — **نفس الرسالة بالظبط**.

~~~bash فالتأكيد من الجهاز نفسه
docker exec web-b ss -tlnp
~~~

~~~text اتشغّل فعلًا
LISTEN 0  5   0.0.0.0:80   0.0.0.0:*   users:(("python3",pid=1,fd=3))
~~~

81 مش في القايمة. 83 مش في القايمة برضه — بس لو كان فيها، الـ refused يبقى من حاجة في السكة.

---

## ٣. [[curl]] الحديث بيخبّي الفرق

~~~text curl 8.14 · اتشغّل فعلًا
81:  curl: (7) Failed to connect to 10.10.2.20 port 81 after 0 ms: Could not connect to server
83:  curl: (7) Failed to connect to 10.10.2.20 port 83 after 0 ms: Could not connect to server
84:  curl: (7) Failed to connect to 10.10.2.20 port 84 after 0 ms: Could not connect to server
82:  curl: (28) Connection timed out after 5002 milliseconds
~~~

~~~text nc · اتشغّل فعلًا
nc: connect to 10.10.2.20 port 81 (tcp) failed: Connection refused
nc: connect to 10.10.2.20 port 82 (tcp) timed out: Operation in progress
nc: connect to 10.10.2.20 port 84 (tcp) failed: Host is unreachable
~~~

**[[nc]] أو Python لما تحتاج التفصيل.**

---

## ٤. و tcpdump بيوريك ليه

~~~text اتشغّل فعلًا
IP 10.10.1.10.44250 > 10.10.2.20.81: Flags [S]
IP 10.10.2.20.81 > 10.10.1.10.44250: Flags [R.]          <-- refused: RST فورًا
IP 10.10.1.10.58624 > 10.10.2.20.82: Flags [S]
IP 10.10.1.10.58624 > 10.10.2.20.82: Flags [S]
IP 10.10.1.10.58624 > 10.10.2.20.82: Flags [S]           <-- DROP: الكيرنل بيعيد، ومفيش رد
~~~

---

## ٥. الجدول اللي بتحفظه

| الرسالة | errno | حصل إيه |
|---|---|---|
| Connection refused | 111 | [[RST]] — برنامج مش موجود **أو** [[REJECT]] |
| timed out | — | مفيش رد — [[DROP]]، أو مفيش جهاز، أو الرد بيرجع من طريق تاني |
| Host is unreachable | 113 | ICMP من راوتر في السكة |
| Network is unreachable | 101 | **جهازك** مفيهوش طريق |
| Could not resolve | — | DNS |
| Connection reset by peer | 104 | [[RST]] بعد ما الاتصال اتفتح |

> ويندوز ليه أرقام تانية ([[10061]] = refused) بنفس المعنى.

---

## ٦. وفي الكود

~~~js
try { await fetch(url); }
catch (e) { console.log(e.cause?.code); }   // ECONNREFUSED | ETIMEDOUT | EHOSTUNREACH | ENOTFOUND
~~~

---

## الخلاصة

- الوقت + الرسالة = نص التشخيص.
- refused = حد رد بـ RST. **مش** بالضرورة البرنامج.
- timeout = محدش رد.
- [[ss -tlnp]] على الجهاز نفسه بيقفل الشك.
- [[curl]] الحديث بيجمّع، و [[nc]] بيفصّل.`,
          sol: R`الست حالات اتشغّلت على المعمل بـ Python 3.12 و [[nc]] و [[curl]] 8.14 و [[tcpdump]]. أرقام ويندوز ومهلة الـ ٢١ ثانية من الوثائق.`,
          solCode: R`docker exec pc-a python3 /probe.py 10.10.2.20:80 10.10.2.20:81 10.10.2.20:82 10.10.2.20:83 10.10.2.20:84 10.10.2.20:85
#   10.10.2.20:80          5ms  اتوصل
#   10.10.2.20:81          0ms  ConnectionRefusedError: [Errno 111] Connection refused
#   10.10.2.20:82       5005ms  TimeoutError: timed out
#   10.10.2.20:83          0ms  ConnectionRefusedError: [Errno 111] Connection refused
#   10.10.2.20:84          0ms  OSError: [Errno 113] Host is unreachable
#   10.10.2.20:85          0ms  ConnectionRefusedError: [Errno 111] Connection refused

# tcpdump: 81 -> [S] ثم [R.]   |   82 -> [S] ×3 ومفيش رد`
        },

        {
          cmd: "السؤال ← الأداة",
          title: "كل سؤال ليه أداة، وكل أداة بتجاوب على حاجة واحدة",
          learn: R`تعرف أنهي أمر يجاوب أنهي سؤال، وتمشي من الأسفل للأعلى أو العكس بترتيب.`,
          out: R`تشخيص بخطوات ثابتة بدل ما تجرّب أوامر عشوائي.`,
          use: {
            net: R`كل أداة بتشوف طبقة واحدة. ولما تعرف أنهي أداة بتشوف إيه، بتعرف تسأل السؤال الصح.`,
            work: R`«اعمل ping» مش تشخيص. «[[ip route get]] بيقول هيطلع من الكارت الغلط» تشخيص.`,
          },
          desc: R`**سبع أسئلة، وسبع أدوات**، وكلهم اتشغّلوا على المعمل:

| السؤال | الأداة | الناتج الحقيقي |
|---|---|---|
| أنا مين على الشبكة؟ | [[ip -4 -br addr]] | [[eth0@if223  UP  10.10.1.254/24]] |
| الباكت هتطلع منين؟ | [[ip route get 10.10.2.20]] | [[10.10.2.20 via 10.10.1.254 dev eth0 src 10.10.1.10]] |
| الاسم بيتحل؟ | [[getent hosts router]] | [[10.10.1.254  router  router]] |
| فيه حاجة بتسمع؟ | [[ss -tlnp]] | [[LISTEN 0 5 0.0.0.0:80 ... users:(("python3",pid=1,fd=3))]] |
| البورت بيرد؟ | [[nc -zv host port]] | [[Connection refused]] أو [[timed out]] |
| الخدمة بترد صح؟ | [[curl -v]] | [[* Connected to 10.10.2.20 port 80]] و [[> GET / HTTP/1.1]] |
| الباكت عدّت فعلًا؟ | [[tcpdump -n -i any]] | [[eth0 In ... eth1 Out ...]] |

**وفيه سؤال تامن بيفوت الناس:** **الطريق فيه كام خطوة؟** — [[traceroute -n]].

**ومفاجأة من نفس المعمل:** [[getent hosts router]] من [[pc-a]] **رد**، و [[getent hosts web-b]] **مردش** ([[exit=2]]) — مع إن [[pc-a]] بيوصل لـ IP بتاع [[web-b]] عادي. لأن الـ DNS الداخلي بتاع Docker بيرد بأسماء الكونتينرات **اللي على نفس الشبكة بس**. الـ routing بيوصل، والأسماء لأ. فـ «بيوصل بالـ IP ومش بالاسم» = مشكلة DNS، مش شبكة.

**والترتيب:** من الأسهل للأعمق، والأهم إنك **تبدأ من الطلب الحقيقي** لو تقدر (درس «ping نجح ومفيش جهاز» في تاب cmd):

١. [[curl -v]] — الطلب الحقيقي. نجح؟ خلاص.

٢. فشل؟ اقرا الرسالة والوقت (الدرس اللي فات).

٣. DNS؟ [[getent hosts]] (بيستخدم نفس الـ resolver اللي برنامجك بيستخدمه) قبل [[dig]] (بيسأل DNS مباشرة).

٤. الطريق؟ [[ip route get]] و [[traceroute]].

٥. الطرف التاني؟ [[ss -tlnp]] عليه.

٦. لسه مش واضح؟ [[tcpdump]] على الناحيتين.`,
          example: R`docker exec router ip -4 -br addr
docker exec pc-a ip route get 10.10.2.20
docker exec pc-a getent hosts router
docker exec pc-a getent hosts web-b; echo "exit=$?"
docker exec web-b ss -tlnp
docker exec pc-a nc -zv -w 2 10.10.2.20 80
docker exec pc-a curl -sv -m 3 -o /dev/null http://10.10.2.20/
docker exec pc-a traceroute -n -w 1 -q 1 10.10.2.20`,
          lines: [
            R`**أنا مين؟** كل كارت وعنوانه في سطر.`,
            R`**هتطلع منين؟** الكيرنل بيقولك بالظبط: عن طريق مين، ومن أنهي كارت، وبأنهي مصدر.`,
            R`**الاسم؟** [[getent]] بيستخدم نفس طريقة البرامج (ملف hosts و DNS).`,
            R`و [[web-b]] على شبكة تانية: **مفيش**. و [[exit=2]] = ملقاش.`,
            R`**مين بيسمع؟** على الجهاز نفسه، ومعاه اسم البرنامج.`,
            R`**البورت بيرد؟** من غير ما تبعت أي بيانات.`,
            R`**الخدمة بترد صح؟** [[-v]] بيوريك الاتصال والطلب والرد.`,
            R`**كام خطوة؟**`,
          ],
          try: R`اكسر حاجة واحدة في المعمل من غير ما تبص (خلي حد يكسرها، أو اكتب أمر عشوائي من دول: اشيل الطريق، أو [[DROP]] على 80، أو اقفل السيرفر، أو اقفل [[ip_forward]]). وبعدين امشي على الستة خطوات بالترتيب ووقف عند أول واحدة بتقول حاجة غلط.`,
          deep: {
            why: R`كل أداة بتشوف طبقة واحدة. فلو استخدمت أداة غلط للسؤال، هتاخد إجابة صح على سؤال تاني. وده أكتر سبب للتشخيص اللي بيلف في دواير.`,
            how: R`**[[getent]] مقابل [[dig]]:**

| | بيسأل | بيقرا [[/etc/hosts]]؟ |
|---|---|---|
| [[getent hosts name]] | نفس طريقة البرامج ([[nsswitch]]) | **أيوه** |
| [[dig name]] | سيرفر DNS مباشرة | لأ |
| [[nslookup name]] | سيرفر DNS مباشرة | لأ |

فلو [[dig]] بيرد و البرنامج مش لاقي الاسم (أو العكس)، الفرق غالبًا في [[/etc/hosts]] أو في ترتيب [[nsswitch.conf]].

**[[ss]] مقابل [[netstat]]:** [[ss]] الأحدث على لينكس وأسرع. و [[netstat -ano]] على ويندوز. والاتنين بيجاوبوا «مين بيسمع على إيه». و [[0.0.0.0:80]] = كل الكروت، و [[127.0.0.1:80]] = الجهاز نفسه بس (درس «البورت المفتوح للدنيا» في تاب docker).

ولاحظ في ناتج [[ss]] على [[web-b]]: فيه سطر [[127.0.0.11:40489]] — ده الـ DNS الداخلي بتاع Docker، شغّال جوه كل كونتينر.

**[[curl -v]] بيقرا كده:**

~~~text
*   Trying 10.10.2.20:80...                  <-- بيحاول
* Connected to 10.10.2.20 (10.10.2.20) port 80   <-- TCP اتفتح
> GET / HTTP/1.1                              <-- اللي اتبعت
> Host: 10.10.2.20
< HTTP/1.0 200 OK                             <-- اللي رجع
~~~

[[*]] = curl بيحكي، و [[>]] = اللي اتبعت، و [[<]] = اللي رجع. ولو وقف عند [[Trying]]، المشكلة قبل TCP. ولو وقف بعد [[Connected]]، الخدمة نفسها.

**وعلى ويندوز:**

| السؤال | PowerShell |
|---|---|
| أنا مين؟ | [[Get-NetIPAddress -AddressFamily IPv4]] |
| هتطلع منين؟ | [[Find-NetRoute -RemoteIPAddress 10.10.2.20]] |
| الاسم؟ | [[Resolve-DnsName name]] |
| مين بيسمع؟ | [[Get-NetTCPConnection -State Listen]] |
| البورت؟ | [[Test-NetConnection host -Port 80]] |

(الأوامر دي موجودة في Windows PowerShell 5.1 و 7، ومااتشغّلتش على المعمل لأنه لينكس.)`,
            when: R`كل مرة حاجة «مش بتوصل». بالترتيب، من غير ما تقفز.`,
            mistakes: R`تبدأ بـ ping. أو تستخدم [[dig]] وتفتكر البرنامج شايف نفس الحاجة. أو [[ss]] على جهازك بدل الجهاز التاني. أو تقفز لـ [[tcpdump]] قبل ما تقرا الرسالة.`
          },
          teach: R`## سبع أسئلة، سبع أدوات

كلهم اتشغّلوا على المعمل.

---

## ١. أنا مين على الشبكة؟

~~~bash
docker exec router ip -4 -br addr
~~~

~~~text اتشغّل فعلًا · Docker 29.6
lo               UNKNOWN        127.0.0.1/8
eth0@if223       UP             10.10.1.254/24
eth1@if224       UP             10.10.2.254/24
~~~

---

## ٢. الباكت هتطلع منين؟

~~~bash
docker exec pc-a ip route get 10.10.2.20
~~~

~~~text اتشغّل فعلًا
10.10.2.20 via 10.10.1.254 dev eth0 src 10.10.1.10 uid 0
~~~

عن طريق مين، ومن أنهي كارت، وبأنهي مصدر. **الكيرنل نفسه بيقولك.**

---

## ٣. الاسم بيتحل؟

~~~bash
docker exec pc-a getent hosts router
docker exec pc-a getent hosts web-b; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا
10.10.1.254       router  router
exit=2
~~~

**مفاجأة:** [[web-b]] مالوش اسم عند [[pc-a]] — مع إنه بيوصل لـ IP بتاعه عادي.

> الـ DNS بتاع Docker بيرد بأسماء الكونتينرات **على نفس الشبكة بس**. الـ routing بيوصل، والأسماء لأ.
> فـ «بيوصل بالـ IP ومش بالاسم» = **DNS**، مش شبكة.

---

## ٤. فيه حاجة بتسمع؟

~~~bash
docker exec web-b ss -tlnp
~~~

~~~text اتشغّل فعلًا
State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
LISTEN 0      4096      127.0.0.11:40489      0.0.0.0:*
LISTEN 0      5            0.0.0.0:80         0.0.0.0:*    users:(("python3",pid=1,fd=3))
~~~

> [[127.0.0.11]] = الـ DNS الداخلي بتاع Docker، شغّال جوه كل كونتينر.

---

## ٥. الخدمة بترد صح؟

~~~bash
docker exec pc-a curl -sv -m 3 -o /dev/null http://10.10.2.20/
~~~

~~~text اتشغّل فعلًا
*   Trying 10.10.2.20:80...
* Connected to 10.10.2.20 (10.10.2.20) port 80
* using HTTP/1.x
> GET / HTTP/1.1
> Host: 10.10.2.20
> User-Agent: curl/8.14.1
> Accept: */*
~~~

| | |
|---|---|
| [[*]] | curl بيحكي |
| [[>]] | اللي اتبعت |
| [[<]] | اللي رجع |

وقف عند [[Trying]]؟ المشكلة قبل TCP. بعد [[Connected]]؟ الخدمة.

---

## ٦. الترتيب

~~~text
١. curl -v           الطلب الحقيقي — نجح؟ خلاص
٢. الرسالة والوقت    الدرس اللي فات
٣. getent hosts      DNS — بنفس طريقة البرامج
٤. ip route get      الطريق
   traceroute -n     كام خطوة
٥. ss -tlnp          على الطرف التاني
٦. tcpdump           على الناحيتين — آخر حاجة
~~~

---

## ٧. [[getent]] مقابل [[dig]]

| | بيسأل | [[/etc/hosts]]؟ |
|---|---|---|
| [[getent hosts]] | زي البرامج | **أيوه** |
| [[dig]] / [[nslookup]] | DNS مباشرة | لأ |

---

## ٨. وعلى ويندوز

| السؤال | PowerShell |
|---|---|
| أنا مين؟ | [[Get-NetIPAddress -AddressFamily IPv4]] |
| هتطلع منين؟ | [[Find-NetRoute -RemoteIPAddress X]] |
| الاسم؟ | [[Resolve-DnsName X]] |
| مين بيسمع؟ | [[Get-NetTCPConnection -State Listen]] |
| البورت؟ | [[Test-NetConnection X -Port 80]] |

> مااتشغّلتش على المعمل لأنه لينكس.

---

## الخلاصة

- كل أداة بتجاوب على طبقة واحدة.
- ابدأ بالطلب الحقيقي.
- [[ip route get]] بيقولك قرار الكيرنل.
- «IP شغال، الاسم لأ» = DNS.
- [[ss]] على الطرف **التاني**.
- [[tcpdump]] آخر حاجة.`,
          sol: R`الأدوات السبعة اتشغّلت على المعمل (Docker 29.6.1، Alpine 3.21). أوامر ويندوز من الوثائق.`,
          solCode: R`docker exec router ip -4 -br addr
#   eth0@if223  UP  10.10.1.254/24
#   eth1@if224  UP  10.10.2.254/24
docker exec pc-a ip route get 10.10.2.20
#   10.10.2.20 via 10.10.1.254 dev eth0 src 10.10.1.10 uid 0
docker exec pc-a getent hosts router
#   10.10.1.254  router  router
docker exec pc-a getent hosts web-b; echo "exit=$?"
#   exit=2                                     <-- شبكة تانية، مفيش اسم
docker exec web-b ss -tlnp
#   LISTEN 0 5 0.0.0.0:80 0.0.0.0:* users:(("python3",pid=1,fd=3))
docker exec pc-a curl -sv -m 3 -o /dev/null http://10.10.2.20/
#   * Connected to 10.10.2.20 (10.10.2.20) port 80
#   > GET / HTTP/1.1`
        },
        {
          cmd: "سجلات DNS لخدمة إيميل: كل سجل بنوعه ومن سيرفر الدومين نفسه",
          title: "قبل ما تكتب إيميل على دومين اتأكد إن ليه MX، ولما خدمة إيميل تطلب ٤–٥ سجلات والحالة فاضلة pending: اسأل عن كل اسم بنوعه، من سيرفر الدومين نفسه ومن resolver عام، عشان تفرق بين «ماتضافش» و«اتضاف غلط» و«لسه بيتنشر». و ANY مبيرجّعش حاجة مفيدة، و grep فاضي مش دليل",
          learn: R`تعرف الدومين بيستقبل إيميل ولا لأ ([[nslookup -type=MX]]: [[mail exchanger]] ولا SOA بس)، ومين ماسك الـ DNS ([[-type=NS]]). تتأكد من كل سجل طلبته خدمة الإيميل **بالاسم والنوع** (DKIM [[TXT]]، و [[MX]] و SPF [[TXT]] على [[send]]، و [[CNAME]] للتتبع، و [[_dmarc]])، وتقرا الفرق بين [[Non-existent domain]] (الاسم مش موجود) وSOA بس (الاسم موجود والنوع ده لأ). تلاقي غلطتين حقيقيتين: حرف زيادة في الاسم، والاسم الكامل في خانة بتزوّد الدومين لوحدها ([[send.shop.test.shop.test]]). وتشوف بعينك الـ negative cache: السيرفر نفسه بيرد صح والـ resolver لسه بيقول NXDOMAIN لـ ٤٥ ثانية. وتعرف إن [[-type=ANY]] بيرجّع [[HINFO "RFC8482"]] أو [[Not implemented]].`,
          out: R`قبل: [[nslookup -type=MX shop.test]] → SOA بس ([[primary name server = ns1.shop.test]]) ومفيش [[mail exchanger]]. بعد ما السجلات اتضافت: [[can't find rsend.shop.test: Non-existent domain]] و [[MX send.shop.test]] → SOA بس، والـ MX لقيناه على [[send.shop.test.shop.test]]. السكربت: [[MISSING MX send.shop.test]] و [[MISSING CNAME rsend.shop.test]] و [[2 problem(s)]]. بعد التصليح: السيرفر [[canonical name = track.mail-lab.test]] فورًا، والـ resolver [[status: NXDOMAIN]] و [[45 IN SOA … 2]] لحد ما الـ ٤٥ ثانية خلصت. و ANY: [[HINFO "RFC8482" ""]] من [[8.8.8.8]] و [[Not implemented]] من [[1.1.1.1]].`,
          desc: R`موقع [[shop.test]] (متجر معمل). حاجتين حصلوا في الحالة الأصلية:
1. **قبل ما تكتب [[support@shop.test]] في صفحة التواصل:** الدومين ده بيستقبل إيميل أصلًا؟ [[nslookup -type=MX shop.test 8.8.8.8]] رجّع SOA بس من غير [[mail exchanger]]: مفيش إيميل على الدومين، وأي رسالة هترجع.
2. **خدمة إرسال الإيميل طلبت سجلات**، واتضافوا من لوحة الاستضافة، والحالة فضلت [[pending]] ثم [[partially_verified]]. «باينين في اللوحة» مكانش دليل.
- **الترتيب:** مين ماسك الـ DNS ([[-type=NS]]) ← كل سجل بالاسم والنوع على **سيرفر الدومين نفسه** ← نفس السؤال على [[8.8.8.8]].
- **اللي طلع:** [[resend]] بدل [[rsend]] (حرف زيادة)، والـ MX اتكتب في خانة الاسم بالدومين كامل فبقى [[send.shop.test.shop.test]].
- **بعد التصليح:** السيرفر بيرد صح فورًا، والـ resolver العام بيكمّل يقول «مش موجود» لحد ما الـ negative cache يخلص. ده «لسه بيتنشر» مش «لسه غلط».`,
          example: R`nslookup -type=NS shop.test 127.0.0.1
nslookup -type=MX shop.test 127.0.0.1
nslookup -type=CNAME rsend.shop.test 127.0.0.1
nslookup -type=MX send.shop.test.shop.test 127.0.0.1
docker exec resolver-lab dig @127.0.0.1 rsend.shop.test CNAME +noall +comments +authority +answer
docker run -i --rm --network dnslab -v "$PWD:/w" lab-bind sh /w/check-records.sh ns-lab < records.txt
# Windows (PowerShell):
Resolve-DnsName -Name send.shop.test -Type MX -Server 127.0.0.1 -DnsOnly`,
          lines: [
            R`مين السيرفر المسؤول عن الدومين؟ [[nameserver = ns1.shop.test]]. في الحقيقة الاسم بيقولك اللوحة اللي هتعدّل فيها (شركة الاستضافة، أو Cloudflare، أو المسجّل).`,
            R`الدومين ليه MX؟ لو الرد فيه [[mail exchanger = …]] يبقى أيوه. لو فيه [[primary name server]] و [[serial]] بس (سجل SOA) يبقى الاسم موجود ومفيش MX.`,
            R`سجل واحد بنوعه. [[Non-existent domain]] = الاسم ده مش موجود خالص في الـ zone.`,
            R`الاسم المضاعف: لو رجّع [[mail exchanger]] هنا يبقى السجل اتكتب بالدومين كامل في خانة الاسم.`,
            R`نفس السؤال على الـ resolver (اللي بيسأل بالنيابة عن الناس ويحفظ الإجابات): [[status]] و [[SOA]] بالـ TTL الفاضل.`,
            R`كل السجلات المطلوبة من ملف، وكل سطر يطلع [[OK]] أو [[MISSING]] أو [[WRONG]]. [[-i]] ضروري عشان [[< records.txt]] يوصل جوه الكونتينر.`,
            R`نفس السؤال من PowerShell. خلي بالك من عمود [[Type]]: سؤال MX على اسم ملوش MX بيرجع صف [[SOA]] مش غلط.`,
          ],
          try: R`ابني المعمل (القسم ٢)، وضيف السجلات بالغلطتين، واسأل عن كل اسم بنوعه. وبعدين صلّح وشوف السيرفر والـ resolver كل ١٥ ثانية: إمتى الـ resolver اتعدّل؟ وطابق الرقم مع الـ TTL اللي كان في الـ SOA.`,
          pre: ["net/dns", "diag/الإيميلات مش بتوصل", "cmd/nslookup", "bash/dig"],
          teach: R`## ١. قبل ما تكتب إيميل على دومين

~~~text
PS> nslookup -type=MX shop.test 127.0.0.1
Server:  UnKnown
Address:  127.0.0.1

shop.test
	primary name server = ns1.shop.test
	responsible mail addr = admin.shop.test
	serial  = 1
	refresh = 3600 (1 hour)
	retry   = 600 (10 mins)
	expire  = 86400 (1 day)
	default TTL = 60 (1 min)
~~~

- مفيش ولا سطر [[mail exchanger]]. السيرفر رد بسجل **SOA** (بيانات الـ zone نفسها): «الاسم موجود، بس مفيش سجل من النوع اللي طلبته». يعني مفيش سيرفر بيستقبل إيميل لـ [[@shop.test]]، وأي رسالة لـ [[support@shop.test]] هترجع لصاحبها.
- [[Server: UnKnown]]: [[nslookup]] حاول يعرف اسم السيرفر ([[127.0.0.1]] هنا) وملقاش. مش مشكلة.
- [[default TTL = 60]]: ده آخر رقم في الـ SOA، والـ resolvers بيستخدموه كمدة يحفظوا فيها «مش موجود» (القسم ٧).

وقبل ما تضيف أي حاجة: مين ماسك الـ DNS؟

~~~text
PS> nslookup -type=NS shop.test 127.0.0.1
shop.test	nameserver = ns1.shop.test
ns1.shop.test	internet address = 10.0.0.53
~~~

في الحقيقة الأسامي دي بتقولك اللوحة: لو [[*.ns.cloudflare.com]] تبقى Cloudflare، ولو اسم شركة الاستضافة يبقى لوحتها. السجلات بتتضاف **هناك** بس، حتى لو الدومين مشتري من مكان تاني.

## ٢. المعمل: سيرفر DNS حقيقي بدومين مخترع

~~~dockerfile Dockerfile
FROM alpine:3.20
RUN apk add --no-cache bind bind-tools
~~~

~~~text zones/named.conf
options { directory "/zones"; listen-on { any; }; listen-on-v6 { none; }; recursion no; allow-query { any; }; };
zone "shop.test" { type master; file "/zones/shop.test.zone"; };
~~~

~~~text zones/shop.test.zone
$TTL 300
@        IN SOA ns1.shop.test. admin.shop.test. ( 1 3600 600 86400 60 )
         IN NS  ns1.shop.test.
ns1      IN A   10.0.0.53
@        IN A   10.0.0.10
www      IN CNAME shop.test.
~~~

~~~bash
docker build -q -t lab-bind .
docker network create dnslab
MSYS_NO_PATHCONV=1 docker run -d --name ns-lab --network dnslab -p 127.0.0.1:53:53/udp -p 127.0.0.1:53:53/tcp -v "$(cygpath -w $PWD/zones):/zones" lab-bind named -g -c /zones/named.conf
~~~

- BIND هو السيرفر اللي أغلب شركات الاستضافة بتشغّله أو حاجة شبهه. [[recursion no]]: سيرفر الدومين بس، مبيسألش حد.
- [[.test]] محجوز للتجارب، فمستحيل يتعارض مع دومين حقيقي.
- [[-p 127.0.0.1:53:53/udp]]: [[nslookup]] بتاع ويندوز مبيشتغلش كويس على بورت غير ٥٣. أول تجربة على ٥٣٥٣ قالت [[ports are not available … 127.0.0.1:5353]] (البورت ده بتاع mDNS على ويندوز)، وعلى ٥٣٠٠ [[nslookup -port=5300]] قال [[No response from server]]. على ٥٣ اشتغل.
- [[MSYS_NO_PATHCONV=1]] و [[cygpath -w]]: من Git Bash عشان [[/zones]] ميتحولش لمسار ويندوز.
- كل تعديل في الـ zone: زوّد رقم الـ serial، و [[docker exec ns-lab kill -HUP 1]] يخلّي [[named]] يقرا الملف تاني ([[zone shop.test/IN: loaded serial 2]] في [[docker logs]]).

## ٣. السجلات اللي الخدمة طلبتها، واللي اتكتب في اللوحة

| السجل | الاسم | ليه |
|---|---|---|
| [[TXT]] (DKIM) | [[resend._domainkey]] | المفتاح العام اللي الخدمة بتوقّع بيه الرسايل |
| [[MX]] | [[send]] | عنوان الرجوع (bounces) على subdomain مخصوص |
| [[TXT]] (SPF) | [[send]] | مين مسموح له يبعت باسم [[send.shop.test]] |
| [[CNAME]] | [[rsend]] | تتبع الفتح والضغط على اللينكات |
| [[TXT]] (DMARC) | [[_dmarc]] | المستقبل يعمل إيه لو SPF و DKIM فشلوا. ابدأ بـ [[p=none]] (راقب بس) |

اللي اتكتب في الـ zone (زي ما لوحة الاستضافة كتبته):

~~~text
resend._domainkey IN TXT "p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDlab"
send.shop.test    IN MX 10 feedback-smtp.mail-lab.test.
send              IN TXT "v=spf1 include:spf.mail-lab.test ~all"
resend            IN CNAME track.mail-lab.test.
_dmarc            IN TXT "v=DMARC1; p=none;"
~~~

اللوحة باينة فيها ٥ سجلات. فيه غلطتين؛ متدورش بعينك، اسأل السيرفر.

## ٤. كل اسم بنوعه، على سيرفر الدومين نفسه

~~~text
=== TXT resend._domainkey.shop.test
resend._domainkey.shop.test	text =
	"p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDlab"
=== MX send.shop.test
shop.test
	primary name server = ns1.shop.test
	responsible mail addr = admin.shop.test
	serial  = 2
	...
=== TXT send.shop.test
send.shop.test	text =
	"v=spf1 include:spf.mail-lab.test ~all"
=== CNAME rsend.shop.test
*** UnKnown can't find rsend.shop.test: Non-existent domain
=== TXT _dmarc.shop.test
_dmarc.shop.test	text =
	"v=DMARC1; p=none;"
~~~

(كل سطر [[===]] هو [[nslookup -type=<النوع> <الاسم> 127.0.0.1]].)

نوعين مختلفين من «مش لاقي»:

| الرد | معناه | هنا |
|---|---|---|
| [[Non-existent domain]] (NXDOMAIN) | الاسم ده مش موجود خالص | [[rsend]]: محدش أضاف الاسم ده |
| SOA بس ([[primary name server]]…) | الاسم موجود، والنوع ده لأ | [[send]]: فيه [[TXT]]، مفيش [[MX]] |

## ٥. الغلطتين

**[[rsend]]:** في الـ zone مكتوب [[resend]]. حرف زيادة، وشكله «صح» لأن اسم الخدمة نفسه شبهه. في اللوحة كان باين فاتفتكر إنه مضاف.

**[[MX send]]:** خانة الاسم في اللوحة بتاخد **الجزء الأول بس** وبتزوّد الدومين لوحدها. اللي اتكتب [[send.shop.test]] بقى:

~~~text
PS> nslookup -type=MX send.shop.test.shop.test 127.0.0.1
send.shop.test.shop.test	MX preference = 10, mail exchanger = feedback-smtp.mail-lab.test
~~~

ونفس القاعدة في ملف الـ zone نفسه: أي اسم **من غير نقطة في الآخر** بيتزوّد عليه اسم الدومين. [[named-checkzone -D]] بيوريك الأسامي الكاملة:

~~~text
$ named-checkzone -D -o - shop.test try.zone
bounce.shop.test.            300 IN CNAME  track.mail-lab.test.shop.test.
send.shop.test.              300 IN A      10.0.0.25
send.shop.test.              300 IN TXT    "full name with dot"
send.shop.test.shop.test.    300 IN MX     10 mx.mail-lab.test.
~~~

- [[send.shop.test IN MX]] (من غير نقطة) → [[send.shop.test.shop.test.]].
- [[send.shop.test. IN TXT]] (بنقطة) → زي ما هو.
- [[send IN A]] → [[send.shop.test.]] صح.
- وحتى **القيمة**: [[CNAME track.mail-lab.test]] من غير نقطة بقت [[track.mail-lab.test.shop.test.]].

في المعمل تقدر تشوف كل الأسامي مرة واحدة بـ [[dig @ns-lab shop.test AXFR]] (نقل الـ zone كلها)، وده اللي بيّن [[resend.shop.test.]] و [[send.shop.test.shop.test.]] جنب بعض. السيرفرات الحقيقية بترفضه غالبًا؛ هناك اسأل عن الأسامي اللي ممكن تكون اتكتبت غلط (الاسم بحرف زيادة، والاسم المضاعف).

## ٦. سكربت: كل السجلات المطلوبة مرة واحدة

~~~sh check-records.sh
#!/bin/sh
# check-records.sh SERVER < records.txt   (each line: NAME TYPE EXPECTED-PART)
server=$__{1:?usage: check-records.sh SERVER < records.txt}
bad=0
while read -r name type want; do
  [ -z "$name" ] && continue
  got=$(dig +short +time=3 +tries=1 @"$server" "$name" "$type" | tr '\n' ' ')
  if [ -z "$got" ]; then echo "MISSING  $type $name"; bad=$((bad+1))
  elif printf '%s' "$got" | grep -qF -- "$want"; then echo "OK       $type $name"
  else echo "WRONG    $type $name -> $got"; bad=$((bad+1)); fi
done
echo "$bad problem(s)"; [ "$bad" -eq 0 ]
~~~

~~~text records.txt
resend._domainkey.shop.test TXT p=MIGf
send.shop.test MX feedback-smtp.mail-lab.test
send.shop.test TXT v=spf1 include:spf.mail-lab.test
rsend.shop.test CNAME track.mail-lab.test
_dmarc.shop.test TXT v=DMARC1
~~~

~~~text
$ docker run -i --rm --network dnslab -v "$PWD:/w" lab-bind sh /w/check-records.sh ns-lab < records.txt; echo "exit=$?"
OK       TXT resend._domainkey.shop.test
MISSING  MX send.shop.test
OK       TXT send.shop.test
MISSING  CNAME rsend.shop.test
OK       TXT _dmarc.shop.test
2 problem(s)
exit=1
~~~

- [[dig +short]] بيطبع القيمة بس، وفاضي لو مفيش. ([[dig]] مش موجود على ويندوز، فالسكربت جوه كونتينر فيه [[bind-tools]]، أو على السيرفر.) ([[RRSIG]] = توقيع DNSSEC على نفس الرد.)
- [[grep -qF -- "$want"]]: نص ثابت مش regex (النقط في الأسامي)، و [[--]] عشان قيمة بتبدأ بـ [[-]] متتفهمش option.
- exit [[1]] لو فيه مشكلة، فينفع في سكربت نشر.
- **فخ حصل:** أول تشغيل من غير [[-i]] قال [[0 problem(s)]] و exit [[0]] على zone فيها غلطتين. من غير [[-i]] الكونتينر مبيستلمش الـ stdin، فـ [[read]] مقراش ولا سطر. سكربت فحص بيقول «تمام» لأنه مشافش حاجة أخطر من مفيش سكربت.

## ٧. التصليح، و «لسه بيتنشر»

صلّحنا الاسمين ([[rsend]] و [[send]] من غير الدومين) وزوّدنا الـ serial. وفي معمل تاني resolver (زي [[8.8.8.8]] بالظبط: بيسأل بالنيابة عن الناس ويحفظ الإجابات)، وكان اتسأل عن [[rsend]] قبل التصليح:

~~~text
05:10:46
== auth (Windows nslookup):
rsend.shop.test	canonical name = track.mail-lab.test
send.shop.test	MX preference = 10, mail exchanger = feedback-smtp.mail-lab.test
== resolver:
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 39866
shop.test.		45	IN	SOA	ns1.shop.test. admin.shop.test. 2 3600 600 86400 60
05:11:32
== resolver after 45s:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 12250
rsend.shop.test.	300	IN	CNAME	track.mail-lab.test.
~~~

- السيرفر نفسه: صح من أول ثانية.
- الـ resolver: لسه [[NXDOMAIN]]، ومعاه SOA بالـ serial **القديم** ([[2]]) و [[45]] = الثواني الفاضلة من حفظ «مش موجود». الرقم ده جه من آخر خانة في الـ SOA ([[60]]).
- بعد ٤٥ ثانية سأل تاني ولقاه.

| السيرفر نفسه | الـ resolver العام | يعني |
|---|---|---|
| مش موجود | مش موجود | **ماتضافش** (أو اتضاف غلط): صلّح في اللوحة |
| موجود | مش موجود | **لسه بيتنشر**: استنى الـ TTL اللي في رده |
| موجود | موجود | تمام: اطلب من الخدمة تعيد التحقق |

الـ resolver بتاع المعمل اتعمل كده:

~~~text res/named.conf
options { directory "/var/bind"; listen-on { any; }; listen-on-v6 { none; }; recursion yes; allow-query { any; }; dnssec-validation no; };
zone "shop.test" { type forward; forward only; forwarders { 172.18.0.2; }; };
~~~

([[172.18.0.2]] = عنوان [[ns-lab]] على شبكة [[dnslab]]، من [[docker inspect]].)

## ٨. [[-type=ANY]] مبيجاوبش

~~~text
$ dig +time=5 +tries=2 @8.8.8.8 example.com ANY +noall +comments +answer | grep -E "status|HINFO"
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 33700
example.com.		3600	IN	HINFO	"RFC8482" ""
example.com.		3600	IN	RRSIG	HINFO 13 2 3600 20261224041633 ...
$ dig +time=5 +tries=2 @elliott.ns.cloudflare.com example.com ANY +noall +comments +answer | grep -E "status|HINFO"
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 64674
example.com.		3600	IN	HINFO	"RFC8482" ""
PS> nslookup -timeout=6 -type=ANY example.com 1.1.1.1
*** one.one.one.one can't find example.com: Not implemented
~~~

RFC 8482 سمح للسيرفرات ترد على [[ANY]] بسجل [[HINFO]] واحد بدل كل السجلات (عشان [[ANY]] كان بيتستخدم في هجمات تضخيم). [[1.1.1.1]] بيرفضه خالص. يعني [[ANY]] مبيقولش «إيه الموجود على الاسم ده». اسأل كل نوع لوحده.

## ٩. grep فاضي مش دليل

~~~text
$ nslookup -type=MX shop.test 127.0.0.1 | grep -c "mail exchanger"
0
$ nslookup -timeout=1 -type=MX send.shop.test 127.0.0.9 2>&1 | grep -c "mail exchanger"
0
$ nslookup -timeout=1 -type=MX send.shop.test 127.0.0.9 2>&1 | head -1
*** UnKnown can't find send.shop.test: No response from server
~~~

نفس الـ [[0]] مرة لأن مفيش MX، ومرة لأن السيرفر مردش خالص. في الحالة الأصلية أول [[nslookup | grep]] طلع فاضي، والرد الكامل هو اللي بيّن السبب. اقرا الرد كله مرة على الأقل قبل ما تختصره بـ [[grep]].

ونفس الفخ في PowerShell:

~~~text
PS> Resolve-DnsName -Name shop.test -Type MX -Server 127.0.0.1 -DnsOnly | Format-Table Name, Type, PrimaryServer
Name      Type PrimaryServer
----      ---- -------------
shop.test  SOA ns1.shop.test
PS> Resolve-DnsName -Name send.shop.test -Type MX -Server 127.0.0.1 -DnsOnly | Format-Table Name, Type, NameExchange, Preference
Name           Type NameExchange                Preference
----           ---- ------------                ----------
send.shop.test   MX feedback-smtp.mail-lab.test         10
PS> Resolve-DnsName -Name resend.shop.test -Type CNAME -Server 127.0.0.1 -DnsOnly
Resolve-DnsName: resend.shop.test : DNS name does not exist.
~~~

السؤال الأول **مرجعش غلط**: رجّع صف [[SOA]]. سكربت بيشيك «رجع نتيجة؟» بس هيقول إن فيه MX.

## ١٠. بعد ما الـ DNS يبقى صح (من الحالة الأصلية)

- اطلب من الخدمة تعيد التحقق (من اللوحة، أو الـ API: [[POST /domains/{id}/verify]]) وتابع لحد [[verified]].
- ابعت إيميل تجربة **من الموقع نفسه** (مش من لوحة الخدمة)، وتأكد إن حالته [[delivered]].
- DMARC: ابدأ [[p=none]] وراقب التقارير، وبعدين [[quarantine]] ثم [[reject]].

| البديل | ليه لأ |
|---|---|
| «باين في اللوحة» | [[resend]] كان باين. اللوحة بتعرض اللي اتكتب، مش اللي الاسم بقى عليه |
| تسأل [[8.8.8.8]] بس | مش هتعرف «ماتضافش» من «لسه بيتنشر» |
| [[-type=ANY]] | [[HINFO "RFC8482"]] أو [[Not implemented]] |
| تستنى ٤٨ ساعة «عشان الـ DNS بيتنشر» | الغلط في الاسم عمره ما هيتنشر صح؛ والانتشار الحقيقي مدته في الـ TTL اللي في الرد |`,
          deep: {
            why: R`الـ DNS مبيقولش «السجل ده غلط»، بيقول «الاسم ده مش موجود» أو «النوع ده مش موجود»، والفرق بين الاتنين هو اللي بيوصلك للغلطة. والكاش بيخلّي سؤال واحد من مكان واحد يكدب عليك: لازم تسأل المصدر (سيرفر الدومين) وتقارن بالـ resolver.`,
            how: R`(١) [[-type=NS]]: مين ماسك الـ DNS. (٢) لكل سجل مطلوب: [[nslookup -type=<T> <name> <ns>]] على سيرفر الدومين. (٣) [[Non-existent domain]] = الاسم غلط أو مش موجود؛ SOA بس = النوع ناقص على الاسم ده. (٤) دوّر على الأسامي المحتملة للغلطة (حرف زيادة، الاسم مضاعف). (٥) بعد التصليح: السيرفر الأول، وبعدين [[8.8.8.8]]، والـ TTL في رده بيقولك هتستنى قد إيه. (٦) سكربت بقايمة السجلات، بـ exit code.`,
            when: R`قبل ما تحط إيميل على دومين في موقعك، أو تضيف سجلات لخدمة إيميل أو تحقق ملكية دومين (Google، Resend، SES)، أو حالة «pending» فضلت ساعات، أو بعد نقل الـ DNS لمكان تاني.`,
            mistakes: R`- تحط إيميل على دومين ملوش MX.
- تصدّق اللوحة بدل ما تسأل السيرفر.
- تكتب الاسم كامل في خانة الاسم.
- في ملف zone: اسم أو قيمة من غير نقطة في الآخر.
- [[-type=ANY]] وتفتكر إن مفيش سجلات.
- [[nslookup | grep]] فاضي وتعتبره «مفيش».
- [[docker run]] من غير [[-i]] مع [[<]].
- تستنى «انتشار» لسجل اسمه غلط.`,
          },
          sol: R`اتجرّب على ويندوز 11: BIND 9 من [[alpine:3.20]] ([[apk add bind bind-tools]]) في Docker، و [[nslookup]] و [[Resolve-DnsName]] بتوعين ويندوز على [[127.0.0.1:53]]، و [[dig]] من نفس الكونتينر. [[example.com]] و [[8.8.8.8]] و [[1.1.1.1]] و [[elliott.ns.cloudflare.com]] اتسألوا فعلًا (أسامي عامة للتجارب). الدومين والسجلات مخترعة. التحقق من الـ API و [[delivered]] من الحالة الأصلية ومن وثائق الخدمة.`,
          ref: [
            { t: "RFC 8482: Providing Minimal-Sized Responses to DNS Queries That Have QTYPE=ANY", url: "https://www.rfc-editor.org/rfc/rfc8482" },
            { t: "RFC 2308: Negative Caching of DNS Queries (SOA minimum)", url: "https://www.rfc-editor.org/rfc/rfc2308" },
            { t: "RFC 1035: zone file format (names without a trailing dot)", url: "https://www.rfc-editor.org/rfc/rfc1035#section-5.1" },
            { t: "nslookup (Windows)", url: "https://learn.microsoft.com/windows-server/administration/windows-commands/nslookup" },
            { t: "Resolve-DnsName", url: "https://learn.microsoft.com/powershell/module/dnsclient/resolve-dnsname" },
            { t: "BIND 9 documentation (named-checkzone)", url: "https://bind9.readthedocs.io/en/latest/manpages.html#named-checkzone-zone-file-validation-tool" },
            { t: "RFC 7489: DMARC (p=none / quarantine / reject)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الرد:** لكل رد قول معناه وتعمل إيه: (أ) [[Non-existent domain]] على [[-type=CNAME track.shop.test]]. (ب) SOA بس ([[primary name server = …]]) على [[-type=MX shop.test]]. (ج) [[No response from server]].`, done: R`(أ) الاسم مش موجود: اتضاف باسم تاني أو ماتضافش. (ب) الاسم موجود ومفيش MX: مفيش إيميل على الدومين. (ج) السيرفر مردش: مفيش أي استنتاج عن السجل.`, sol: R`إجابة نموذجية:

~~~text
(a) NXDOMAIN        the name itself is not in the zone -> look for a typo / doubled name, or add it
(b) SOA only        the name exists, no record of this type -> no MX = no mail for @shop.test
(c) No response     the server did not answer -> says nothing about the record; check the server/port/network
~~~

~~~text من المعمل
*** UnKnown can't find rsend.shop.test: Non-existent domain
shop.test
	primary name server = ns1.shop.test
*** UnKnown can't find send.shop.test: No response from server
~~~

- الغلطة الشائعة: (ج) و (أ) الاتنين «مش لاقي»، فتصلّح سجل سليم والمشكلة إن السيرفر مش بيرد.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** في ملف zone لـ [[shop.test]] السطور دي. اكتب الاسم الكامل لكل سجل والقيمة الكاملة، وبعدين اتأكد بـ [[named-checkzone -D]].
~~~text
send.shop.test IN MX 10 mx.mail-lab.test.
send.shop.test. IN TXT "full name with dot"
send IN A 10.0.0.25
bounce IN CNAME track.mail-lab.test
~~~`, done: R`توقّعت [[send.shop.test.shop.test.]] للـ MX، و [[send.shop.test.]] للتانيين، وقيمة الـ CNAME [[track.mail-lab.test.shop.test.]]، وطابقت الناتج.`, sol: R`~~~bash
docker run --rm -v "$PWD:/w" lab-bind named-checkzone -D -o - shop.test /w/try.zone
~~~

~~~text الناتج (من غير سطور SOA و NS)
bounce.shop.test.            300 IN CNAME  track.mail-lab.test.shop.test.
send.shop.test.              300 IN A      10.0.0.25
send.shop.test.              300 IN TXT    "full name with dot"
send.shop.test.shop.test.    300 IN MX     10 mx.mail-lab.test.
~~~

(وطبع قبلها [[getaddrinfo(mx.mail-lab.test) failed: Try again]]: بيحاول يتأكد إن سيرفر الـ MX موجود، والاسم مخترع.)

- أي اسم أو قيمة من غير نقطة في الآخر = «نسبةً للدومين»، فبيتزوّد عليه [[shop.test.]].
- لوحات الاستضافة بتعمل نفس الحاجة في خانة الاسم، فاكتب [[send]] بس.
- قيمة الـ CNAME الغلط أخطر: الاسم موجود والسجل موجود، بس بيشاور على حاجة مش موجودة.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[check-records.sh]] (القسم ٦) وشغّله بسطرين: [[send.shop.test TXT include:spf.other-mail.test]] و [[shop.test MX mail]]. وبعدين نفس الأمر من غير [[-i]]. اشرح الفرق.`, done: R`[[WRONG TXT send.shop.test -> "v=spf1 include:spf.mail-lab.test ~all"]] و [[MISSING MX shop.test]] و exit [[1]]؛ ومن غير [[-i]]: [[0 problem(s)]] و exit [[0]].`, sol: R`~~~bash
printf 'send.shop.test TXT include:spf.other-mail.test\nshop.test MX mail\n' | docker run -i --rm --network dnslab -v "$PWD:/w" lab-bind sh /w/check-records.sh ns-lab; echo "exit=$?"
printf 'shop.test MX mail\n' | docker run --rm --network dnslab -v "$PWD:/w" lab-bind sh /w/check-records.sh ns-lab; echo "exit=$?"
~~~

~~~text الناتج
WRONG    TXT send.shop.test -> "v=spf1 include:spf.mail-lab.test ~all"
MISSING  MX shop.test
2 problem(s)
exit=1
0 problem(s)
exit=0
~~~

- [[WRONG]]: فيه سجل، بس مش القيمة اللي الخدمة طلبتها (مثلًا SPF قديم لخدمة تانية). ده بيحصل لما تبدّل مزوّد إيميل وتنسى القديم.
- من غير [[-i]]، [[docker run]] بيقفل الـ stdin، فـ [[while read]] بيخلص فورًا و [[bad]] يفضل [[0]].
- علاج دايم: خلّي السكربت يقع لو مقراش ولا سطر: [[n=0]] قبل الحلقة و [[n=$((n+1))]] جواها، وبعدها [[[ "$n" -gt 0 ] || { echo "no records read"; exit 2; }]]. اتجرّب بـ stdin فاضي: [[no records read]] و exit [[2]].` },
            { lvl: 'تحدي', t: R`**احسب وجرّب:** الـ SOA بتاع الدومين آخر رقم فيه [[60]]. الـ resolver سأل عن [[rsend]] الساعة ٠٥:١٠:٣١ واتقاله NXDOMAIN، وانت صلّحت الساعة ٠٥:١٠:٤٤. إمتى الـ resolver هيشوف التصليح؟ وإيه الرقم اللي هتشوفه في الـ SOA لو سألته ٠٥:١٠:٤٦؟ جرّب في المعمل.`, done: R`قلت: بعد ٠٥:١١:٣١ تقريبًا، والرقم حوالي [[45]]؛ وفي المعمل طلع [[45]] و NOERROR بعد ٤٥ ثانية.`, sol: R`~~~bash
docker exec resolver-lab dig @127.0.0.1 rsend.shop.test CNAME +noall +comments +authority | grep -E "status|SOA"   # before the fix
# fix the zone, bump the serial, docker exec ns-lab kill -HUP 1
docker exec resolver-lab dig @127.0.0.1 rsend.shop.test CNAME +noall +comments +authority +answer | grep -E "status|SOA|CNAME"
sleep 45
docker exec resolver-lab dig @127.0.0.1 rsend.shop.test CNAME +noall +comments +answer | grep -E "status|CNAME"
~~~

~~~text الناتج
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 62584
shop.test.		60	IN	SOA	ns1.shop.test. admin.shop.test. 2 3600 600 86400 60
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 39866
shop.test.		45	IN	SOA	ns1.shop.test. admin.shop.test. 2 3600 600 86400 60
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 12250
rsend.shop.test.	300	IN	CNAME	track.mail-lab.test.
~~~

- الـ resolver حفظ «مش موجود» لمدة = الأصغر بين TTL سجل الـ SOA وآخر خانة فيه (RFC 2308)، والاتنين [[60]] هنا.
- الرقم في الـ SOA اللي جاي من الـ resolver **بيعدّ تنازلي**: ده الوقت الفاضل.
- الـ serial [[2]] في رده = لسه بيكلّمك من الكاش القديم؛ السيرفر نفسه عند [[3]].
- في الحقيقة الرقم ده ممكن يكون ساعة أو أكتر، وده سبب إنك متسألش [[8.8.8.8]] عن اسم قبل ما تضيفه.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من RFC 7489 أو وثائق خدمة إيميل: إيه الفرق بين [[p=none]] و [[p=quarantine]] و [[p=reject]]؟ وإيه [[rua=]]؟ وليه نبدأ بـ [[none]]؟`, done: R`كتبت المعنى التلاتة و [[rua]] كعنوان التقارير، وإن [[none]] بتراقب من غير ما تأذي إيميلات حقيقية لسه مش متوثقة.`, sol: R`إجابة نموذجية:

~~~text
p=none        receivers deliver as usual, but send reports: watch who sends as your domain
p=quarantine  messages failing SPF+DKIM alignment go to spam
p=reject      they are refused
rua=mailto:dmarc@shop.test   where the daily aggregate reports go
~~~

~~~text مثال سجل في المعمل
_dmarc.shop.test	text =
	"v=DMARC1; p=none;"
~~~

- لو بدأت بـ [[reject]] وفيه خدمة تانية بتبعت باسم دومينك (فواتير، نشرة) ومش متوثقة، إيميلاتها هتترفض من أول يوم.
- [[none]] + [[rua]] أسبوعين، تشوف كل اللي بيبعت، توثّقهم، وبعدين [[quarantine]] ثم [[reject]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > chk.sh <<'EOF'
bad=0
while read -r name type want; do
  [ -z "$name" ] && continue
  got=$(grep -F "$name $type " db.txt | cut -d' ' -f3-)
  if [ -z "$got" ]; then echo "MISSING  $type $name"; bad=$((bad+1))
  elif printf '%s' "$got" | grep -qF -- "$want"; then echo "OK       $type $name"
  else echo "WRONG    $type $name"; bad=$((bad+1)); fi
done
echo "$bad problem(s)"; [ "$bad" -eq 0 ]
EOF
printf 'send.shop.test TXT v=spf1 include:spf.mail-lab.test ~all\nresend.shop.test CNAME track.mail-lab.test.\n' > db.txt
printf 'send.shop.test TXT include:spf.mail-lab.test\nrsend.shop.test CNAME track\nsend.shop.test MX feedback\n' | sh chk.sh; echo "exit=$?"
printf 'x y z\n' | sh chk.sh < /dev/null; echo "exit=$?"`, expect: [R`OK       TXT send.shop.test`, R`MISSING  CNAME rsend.shop.test`, R`MISSING  MX send.shop.test`, R`2 problem(s)`, R`exit=1`, R`0 problem(s)`, R`exit=0`] },
          ],
        },
        {
          cmd: "انقل لـ subdomain والقديم شغال",
          title: "الموقع على الدومين الأساسي، والجديد على استضافة في حساب تاني: اقرا جدول الـ DNS سجل سجل، وضيف من غير ما تلمس، وجرّب الجديد قبل الناس، واعرف إيه اللي مبيتنقلش مع التحويل 301",
          learn: R`تقرا جدول الـ DNS وتقول كل سجل بيخدم مين قبل ما تلمسه، وتاخد نسخة منه بسكربت، وتضيف subdomain جديد وتثبت بـ [[diff]] إن القديم متلمسش، وتجرّب الموقع الجديد بـ [[curl --resolve]] قبل ما يبقى ليه اسم، وتعرف ليه 301 بيضيّع اللي الزوار حافظينه في المتصفح وتنقله بصفحة كوبري.`,
          out: R`[[only-added.sh before.txt after.txt]] بيقول [[nothing old was touched]]، و [[curl http://menu.bakery.example/]] بيطلّع الموقع الجديد و [[http://bakery.example/]] لسه القديم. ومع التحويل بـ 301: [[cart=null]]، ومع الكوبري: [[cart=["rye x2"] theme=dark]].`,
          desc: R`مخبز عنده موقع شغال على [[bakery.example]]، على استضافة قديمة. النسخة الجديدة هتروح استضافة تانية في **حساب تاني**. القرار: الجديد ينزل الأول على [[menu.bakery.example]]، والقديم يفضل مكانه لحد ما الجديد يتجرّب.
الترتيب:
1. اقرا جدول الـ DNS كله، وقول كل سجل بيخدم مين. مفيش سجل اسمه «زيادة».
2. خد نسخة منه في ملف ([[snap.sh]]).
3. إثبات الملكية: القيمة بتطلع من حساب الاستضافة، وبتتكتب [[TXT]] في حساب الدومين.
4. جرّب الموقع الجديد **قبل** ما يبقى ليه سجل، بـ [[curl --resolve]].
5. ضيف سجل الـ subdomain، وقارن بالنسخة: المفروض سطور زيادة بس.
6. بعد ما الجديد يتجرّب: حوّل الناس. وخد بالك إن السلة والإعدادات المحفوظة في المتصفح مربوطة بالعنوان القديم.`,
          example: R`dig @127.0.0.1 bakery.example A +noall +answer
sh snap.sh < names.txt > before.txt
sh zone.sh add bakery.example TXT '"new-host-verify=5b20e9"'
dig @127.0.0.1 +short TXT bakery.example
curl -s --resolve menu.bakery.example:80:198.51.100.40 http://menu.bakery.example/
sh zone.sh add menu.bakery.example CNAME sites.new-host.example.
sh snap.sh < names.txt > after.txt; sh only-added.sh before.txt after.txt`,
          lines: [
            R`اسأل سيرفر الدومين نفسه ([[@127.0.0.1]] في المعمل) عن عناوين الجذر. [[+noall +answer]] = سطور الإجابة بس.`,
            R`نسخة من كل السجلات في ملف، مترتبة ومن غير TTL، عشان تتقارن بعدين.`,
            R`سجل إثبات الملكية، بيتكتب في حساب **الدومين**. [[zone.sh]] هو مكان لوحة الـ DNS في المعمل.`,
            R`كل سجلات TXT على الجذر: لازم تلاقي الجديد **جنب** القديم.`,
            R`افتح الموقع الجديد باسمه مع إن الاسم لسه مش في الـ DNS: [[--resolve اسم:بورت:عنوان]] بيقول لـ curl «متسألش، العنوان ده».`,
            R`الـ subdomain نفسه: اسم بيشاور على اسم الاستضافة الجديدة. النقطة في الآخر = الاسم كامل.`,
            R`نسخة تانية بعد التعديل، ومقارنة: اللي زاد مسموح، واللي اتشال أو اتغيّر لأ.`,
          ],
          try: R`شغّل المعمل، وقبل ما تضيف [[menu]] اسأل عنه من [[127.0.0.2]]: هيقول [[NXDOMAIN]]. ضيفه واسأل تاني على طول. ليه [[127.0.0.1]] شايفه و [[127.0.0.2]] لأ؟ واستنى دقيقة وجرّب.`,
          pre: ["net/dns", { to: "vps/الدومين في حساب تاني: TXT", why: R`إثبات الملكية بالتفصيل، ورسالة اللوحة لما الدومين يبقى في حساب تاني` }],
          teach: R`## المعمل: إنترنت صغير جوه container

عايزين نغلط براحتنا، فالدومين مخترع ([[.example]] محجوز للأمثلة ومينفعش يتشترى)، والـ container من غير شبكة خالص ([[--network none]]). جواه: سيرفر الـ DNS بتاع الدومين، واتنين **resolver** (السيرفر اللي بيسأل بالنيابة عنك ويحفظ الإجابة، زي بتاع شركة النت)، والموقعين القديم والجديد.

حط الملفات دي في فولدر واحد:

~~~dockerfile Dockerfile
FROM alpine:3.20
RUN apk add --no-cache bind bind-tools nginx curl
WORKDIR /lab
~~~

~~~text bakery.zone
$TTL 120
@       IN SOA  ns1.dns-shop.example. admin.dns-shop.example. ( 1 3600 600 86400 60 )
@       IN NS   ns1.dns-shop.example.
@       IN A    203.0.113.11
@       IN A    203.0.113.12
@       IN A    203.0.113.13
www     IN CNAME bakery.old-host.example.
@       IN MX   0 .
@       IN TXT  "v=spf1 -all"
_dmarc  IN TXT  "v=DMARC1; p=reject"
_oldhost-challenge IN TXT "c41d-77ab"
~~~

~~~text hosts.zone
$TTL 120
@                 IN SOA ns1.dns-shop.example. admin.dns-shop.example. ( 1 3600 600 86400 60 )
@                 IN NS  ns1.dns-shop.example.
bakery.old-host   IN A   203.0.113.11
bakery.old-host   IN A   203.0.113.12
bakery.old-host   IN A   203.0.113.13
sites.new-host    IN A   198.51.100.40
ns1.dns-shop      IN A   127.0.0.1
~~~

~~~text auth.conf
options { directory "/run/lab"; listen-on { 127.0.0.1; }; listen-on-v6 { none; }; pid-file "/run/lab/auth.pid"; session-keyfile "/run/lab/auth.key"; recursion no; };
controls { };
zone "bakery.example" { type master; file "/run/lab/bakery.zone"; allow-update { 127.0.0.1; }; };
zone "example"        { type master; file "/run/lab/hosts.zone"; };
~~~

~~~text res2.conf
options { directory "/run/lab"; listen-on { 127.0.0.2; }; listen-on-v6 { none; }; pid-file "/run/lab/res2.pid"; session-keyfile "/run/lab/res2.key"; recursion yes; allow-query { any; }; dnssec-validation no; forward only; forwarders { 127.0.0.1; }; };
controls { };
~~~

[[res3.conf]] نفس الملف، والعنوان والاسم بس بيتغيّروا. اعمله بالأمر ده:

~~~bash
sed 's/127\.0\.0\.2/127.0.0.3/; s/res2/res3/g' res2.conf > res3.conf
~~~

~~~text sites.conf
events {}
http {
  access_log off;
  server { listen 203.0.113.11:80; listen 203.0.113.12:80; listen 203.0.113.13:80;
           default_type text/html; location / { return 200 "<h1>Bakery: today's bread</h1>\n"; } }
  server { listen 198.51.100.40:80;
           default_type text/html; location / { return 200 "<h1>Coming soon</h1>\n"; } }
  server { listen 198.51.100.40:80; server_name menu.bakery.example;
           default_type text/html; location / { return 200 "<h1>Bakery menu (new)</h1>\n"; } }
}
~~~

~~~sh up.sh
#!/bin/sh
# عناوين مخترعة على lo، وسيرفر DNS الدومين (127.0.0.1)، واتنين resolver (127.0.0.2 و 127.0.0.3)، والموقعين
for ip in 127.0.0.2 127.0.0.3 203.0.113.11 203.0.113.12 203.0.113.13 198.51.100.40; do ip addr add $ip/32 dev lo; done
mkdir -p /run/lab && cp bakery.zone hosts.zone /run/lab/
for c in auth res2 res3; do named -c /lab/$c.conf; done
nginx -c /lab/sites.conf
echo "nameserver 127.0.0.2" > /etc/resolv.conf
until dig @127.0.0.1 +short bakery.example SOA | grep -q dns-shop; do sleep 1; done
until dig @127.0.0.2 . SOA >/dev/null && dig @127.0.0.3 . SOA >/dev/null; do sleep 1; done
echo "lab is up"
exec sleep infinity
~~~

~~~bash
docker build -q -t dns-lab .
docker run -d --rm --name dns-lab --network none --cap-add NET_ADMIN -v "$PWD:/lab" dns-lab sh up.sh
docker logs dns-lab          # lab is up
docker exec -it dns-lab sh   # كل الأوامر الجاية جوه هنا
~~~

- [[--cap-add NET_ADMIN]]: مسموح للـ container يضيف عناوين على كارت [[lo]] بتاعه **هو**. جهازك ميتغيّرش فيه حاجة.
- من Git Bash زوّد [[MSYS_NO_PATHCONV=1]] قبل [[docker run]]، واكتب [[$(pwd -W)]] بدل [[$PWD]].
- [[controls { };]] في ملفات BIND: من غير قناة التحكم، عشان التلات نسخ ميتخانقوش على بورت واحد.

ومكان لوحة الـ DNS، سكربت بيضيف أو بيمسح سجل واحد:

~~~sh zone.sh
#!/bin/sh
# zone.sh add|del <name> <type> [value] : مكان لوحة الـ DNS (سجل واحد في كل مرة)
op=$1; name=$2; type=$3; shift 3
case $op in
  add) cmd="update add $name 120 $type $*";;
  del) cmd="update delete $name $type $*";;
  *) echo "usage: zone.sh add|del <name> <type> [value]" >&2; exit 2;;
esac
printf 'server 127.0.0.1\nzone bakery.example\n%s\nsend\n' "$cmd" | nsupdate && echo "$op: $name $type $*"
~~~

---

## ١. اقرا الجدول: كل سجل بيخدم مين؟

افتح لوحة الـ DNS وخد الجدول كله. في المعمل:

| السجل | بيخدم إيه | لو مسحته |
|---|---|---|
| [[@ A]] × ٣ | الموقع الحالي: تلات عناوين لنفس الاستضافة القديمة | الموقع بيقع |
| [[www CNAME bakery.old-host.example.]] | اللي بيكتب [[www]] | [[www]] بس بيقع، ومحدش بيلاحظ لحد ما عميل يشتكي |
| [[_oldhost-challenge TXT]] | الاستضافة القديمة بتتأكد بيه إن الدومين بتاعك | الموقع شغال دلوقتي، وبعد فترة الاستضافة تفصل الدومين |
| [[@ TXT "v=spf1 -all"]] | «محدش مسموحله يبعت إيميل باسمي» | أي حد يزوّر إيميل من الدومين |
| [[_dmarc TXT p=reject]] | «ارفض أي رسالة مزوّرة باسمي» | نفس الحكاية |
| [[@ MX 0 .]] | «أنا مبستقبلش إيميل» (اسمه null MX) | المرسل يفضل يحاول أيام بدل ما يعرف على طول |

التلاتة الأخرانيين شكلهم «زيادة» لأن الدومين مفيهوش إيميل أصلًا. هما موجودين **عشان** مفيهوش إيميل. القاعدة: سجل مش عارف بيخدم مين = سجل متلمسوش.

---

## ٢. خد نسخة قبل أول تعديل

اللوحة غالبًا فيها زرار Export، خده. ومعاه سكربت يقرا اللي السيرفر بيقوله فعلًا:

~~~text names.txt
bakery.example A
bakery.example AAAA
bakery.example NS
bakery.example MX
bakery.example TXT
bakery.example CAA
www.bakery.example CNAME
_dmarc.bakery.example TXT
_oldhost-challenge.bakery.example TXT
~~~

~~~sh snap.sh
#!/bin/sh
# snap.sh [server] < names.txt : يطبع كل سجل من القايمة، مترتب ومن غير TTL
server=$__{1:-127.0.0.1}
while read -r name type; do
  [ -n "$name" ] || continue
  reply=$(dig @"$server" +noall +comments +answer +time=3 +tries=1 "$name" "$type" </dev/null)
  case $reply in
    *"status: NOERROR"*|*"status: NXDOMAIN"*) ;;
    *) echo "NO REPLY for $name $type: this snapshot is incomplete" >&2; continue;;
  esac
  printf '%s\n' "$reply" | awk -v t="$type" '$4==t { $2=""; print }'
done | tr -s ' ' | LC_ALL=C sort
~~~

| الحتة | ليه |
|---|---|
| [[while read -r name type]] | كل سطر في [[names.txt]] = اسم ونوع |
| [[</dev/null]] | عشان [[dig]] ميسحبش باقي القايمة من الـ stdin |
| [[case $reply in]] | سؤال محدش رد عليه غير سؤال إجابته «مفيش». لو السكربت سكت هنا هتبقى معاك نسخة ناقصة وانت فاكرها كاملة، فبيقول [[NO REPLY]] على الـ stderr |
| [[$4==t]] | خد السطور اللي نوعها هو اللي طلبته بس |
| [[$2=""]] | شيل الـ TTL: بيتغيّر كل ثانية وهيبوّظ المقارنة |
| [[LC_ALL=C sort]] | السيرفر بيلف ترتيب العناوين كل مرة، فلازم نرتّب |

~~~text sh snap.sh < names.txt
_dmarc.bakery.example. IN TXT "v=DMARC1; p=reject"
_oldhost-challenge.bakery.example. IN TXT "c41d-77ab"
bakery.example. IN A 203.0.113.11
bakery.example. IN A 203.0.113.12
bakery.example. IN A 203.0.113.13
bakery.example. IN MX 0 .
bakery.example. IN NS ns1.dns-shop.example.
bakery.example. IN TXT "v=spf1 -all"
www.bakery.example. IN CNAME bakery.old-host.example.
~~~

**حدود السكربت:** بيسأل عن الأسامي اللي **انت** كتبتها. subdomain نسيته مش هيبان. عشان كده الـ Export من اللوحة هو الأصل، وده للمقارنة.

---

## ٣. إثبات الملكية بين حسابين

الاستضافة الجديدة بتطلّع قيمة، والقيمة بتتكتب في الحساب اللي ماسك الـ DNS:

~~~text
/lab # sh zone.sh add bakery.example TXT '"new-host-verify=5b20e9"'
add: bakery.example TXT "new-host-verify=5b20e9"
/lab # dig @127.0.0.1 +short TXT bakery.example
"new-host-verify=5b20e9"
"v=spf1 -all"
~~~

سجلين TXT على نفس الاسم عادي جدًا. الغلط إنك **تعدّل** الموجود بدل ما تضيف. وقبل ما تدوس Verify اسأل من مكانين: سيرفر الدومين (اتكتب صح؟)، و resolver عام (وصل؟). على ويندوز: [[nslookup -type=TXT bakery.example 1.1.1.1]]. تفاصيل الخطوة دي في درس «الدومين في حساب تاني: TXT» في تاب VPS.

---

## ٤. جرّب الجديد قبل ما يبقى ليه اسم

~~~text
/lab # curl -s http://menu.bakery.example/ ; echo "curl exit=$?"
curl exit=6
/lab # curl -s --resolve menu.bakery.example:80:198.51.100.40 http://menu.bakery.example/
<h1>Bakery menu (new)</h1>
~~~

- [[exit=6]] = curl ملقاش الاسم. طبيعي، لسه متضافش.
- [[--resolve]] بيدّي العنوان بإيدك، والاسم بيتبعت في الطلب زي ما هو، فالاستضافة بتفتح الموقع الصح. في الحقيقة هتكتب [[:443:]] و [[https://]].

لو هنا طلع غلط، صلّحه دلوقتي: مفيش زائر واحد شافه.

---

## ٥. ضيف الـ subdomain، واثبت إن القديم متلمسش

سألت عن [[menu]] من [[127.0.0.2]] قبل الإضافة (وده بيحصل فعلًا: بتفتح الرابط «تشوف اشتغل ولا لأ»)، وبعدين ضفته:

~~~text
/lab # sh zone.sh add menu.bakery.example CNAME sites.new-host.example.
/lab # dig @127.0.0.2 +noall +comments +authority menu.bakery.example | grep -E 'status|SOA'
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 4467
bakery.example.		59	IN	SOA	ns1.dns-shop.example. admin.dns-shop.example. 2 3600 600 86400 60
/lab # dig @127.0.0.3 +short menu.bakery.example
sites.new-host.example.
198.51.100.40
~~~

[[127.0.0.2]] حافظ «الاسم ده مش موجود» وفاضله ٥٩ ثانية. المدة جاية من آخر رقم في سجل SOA (هنا [[60]]). [[127.0.0.3]] محدش سأله قبل كده فشافه على طول. **الدرس: متفتحش العنوان الجديد قبل ما تضيف السجل.**

بعد دقيقة:

~~~text
/lab # curl -s http://menu.bakery.example/
<h1>Bakery menu (new)</h1>
/lab # curl -s http://bakery.example/
<h1>Bakery: today's bread</h1>
~~~

ضيف سطر [[menu.bakery.example CNAME]] في [[names.txt]]، وخد نسخة تانية، وقارن:

~~~sh only-added.sh
#!/bin/sh
# only-added.sh <before> <after> : ينجح لو كل سجل قديم لسه موجود زي ما هو
export LC_ALL=C
[ -s "$1" ] && [ -s "$2" ] || { echo "empty or missing snapshot" >&2; exit 2; }
echo "added:";   comm -13 "$1" "$2" | sed 's/^/  + /'
gone=$(comm -23 "$1" "$2")
[ -z "$gone" ] && { echo "nothing old was touched"; exit 0; }
echo "REMOVED OR CHANGED:"; printf '%s\n' "$gone" | sed 's/^/  - /'; exit 1
~~~

~~~text sh only-added.sh before.txt after.txt
added:
  + bakery.example. IN TXT "new-host-verify=5b20e9"
  + menu.bakery.example. IN CNAME sites.new-host.example.
nothing old was touched
~~~

---

## ٦. تحوّل الناس: 301 مبينقلش اللي في المتصفح

الجديد اتجرّب، وعايز القديم يحوّل عليه. الطريقة المعتادة 301. بس الموقع بيحفظ السلة والوضع الغامق في [[localStorage]]، وده مربوط بالـ **origin**: البروتوكول والاسم والبورت مع بعض. [[bakery.example]] و [[menu.bakery.example]] اتنين origin.

سيرفر صغير بيلعب دور الموقعين حسب الاسم، وعلى جهازك مش جوه الـ container (عايزين متصفح):

~~~js server.mjs
import { createServer } from 'node:http';

const mode = process.argv[2] ?? 'bridge';          // 301 | 302 | bridge
const OLD = 'bakery.example', NEW = 'http://menu.bakery.example:8096/';

const seed = $__bt<script>localStorage.setItem('cart', '["rye x2"]'); localStorage.setItem('theme', 'dark')</script><p id="r">saved</p>$__bt;

const bridge = $__bt<script>
const KEYS = ['cart', 'theme'], data = {};
for (const k of KEYS) { const v = localStorage.getItem(k); if (v !== null) data[k] = v; }
location.replace('$__{NEW}#move=' + encodeURIComponent(JSON.stringify(data)));
</script>$__bt;

const app = $__bt<p id="r"></p><script>
const KEYS = ['cart', 'theme'], m = location.hash.match(/^#move=(.*)$/);
if (m) {
  try {
    const data = JSON.parse(decodeURIComponent(m[1]));
    for (const k of KEYS) if (typeof data[k] === 'string' && localStorage.getItem(k) === null) localStorage.setItem(k, data[k]);
  } catch { /* رابط بايظ: كمّل من غير نقل */ }
  history.replaceState(null, '', location.pathname);
}
document.getElementById('r').textContent = location.host + ' cart=' + localStorage.getItem('cart') + ' theme=' + localStorage.getItem('theme') + ' admin=' + localStorage.getItem('admin');
</script>$__bt;

createServer((req, res) => {
  const host = req.headers.host.split(':')[0];
  const html = body => { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(body); };
  if (host !== OLD) return html(app);
  if (req.url === '/seed') return html(seed);       // الموقع القديم أيام ما كان شغال
  if (mode !== 'bridge') { res.writeHead(+mode, { location: NEW }); return res.end(); }
  html(bridge);
}).listen(8096, '127.0.0.1', () => console.log('mode', mode));
~~~

~~~bash open.sh
#!/usr/bin/env bash
# open.sh <profile> <url> : يفتح الصفحة في Chrome من غير شاشة، ويطبع اللي في <p id="r">
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --user-data-dir="$(cygpath -w "$PWD/$1")" \
  --host-resolver-rules="MAP *.example 127.0.0.1, MAP bakery.example 127.0.0.1" --virtual-time-budget=3000 --dump-dom "$2" 2>/dev/null | grep -o '<p id="r">[^<]*'
~~~

[[--host-resolver-rules]] بيقول لـ Chrome إن الاسمين دول على جهازك، من غير ما تلمس ملف [[hosts]]. (المسار ده لـ Chrome على ويندوز من Git Bash. على لينكس: [[google-chrome]] ومن غير [[cygpath]].)

زائر قديم فتح الموقع وحفظ سلة ([[/seed]])، وبعدين رجع بعد التحويل:

~~~text node server.mjs 301
bash open.sh prof-301 http://bakery.example:8096/seed    saved
bash open.sh prof-301 http://bakery.example:8096/        menu.bakery.example:8096 cart=null theme=null admin=null
~~~

~~~text node server.mjs bridge
bash open.sh prof-bridge http://bakery.example:8096/seed    saved
bash open.sh prof-bridge http://bakery.example:8096/        menu.bakery.example:8096 cart=["rye x2"] theme=dark admin=null
~~~

مع 301 المتصفح بيمشي على الجديد من غير ما يشغّل ولا سطر JavaScript من القديم، فمفيش فرصة تقرا السلة. **الكوبري** صفحة صغيرة على العنوان القديم بتقرا المفاتيح المعروفة، وتبعتهم في الرابط بعد [[#]] (الجزء ده مبيتبعتش للسيرفر)، والجديد بيستلمهم مرة واحدة ويمسحهم من شريط العنوان.

**حاول تكسره:** أي حد يقدر يعمل رابط فيه [[#move=]] ويبعته لزائر. جرّبت:

~~~text
زائر عنده سلة، ورابط مزوّر     cart=["rye x2"] theme=dark admin=null
زائر جديد، ورابط مزوّر         cart=hacked theme=null admin=null
رابط مقطوع                     cart=null theme=null admin=null
~~~

- مفتاح برّه القايمة ([[admin]]) اترفض، وسلة موجودة متتكتبش فوقها.
- بس الزائر الجديد خد [[hacked]]. يعني اللي جاي من الرابط **مدخلات من غريب**: افحص شكله قبل ما تحفظه (التمرين الرابع)، واعرضه بـ [[textContent]]، وعمرك ما تنقل بالطريقة دي توكن دخول ولا صلاحية.
- الكوبري مؤقت. بعد شهرين تلاتة، لما أغلب الناس تكون عدّت، اقلبه 301. ومتعملش العكس: المتصفح **بيحفظ** الـ 301، فلو بدأت بيه وندمت، الزائر ده مش هيوصل للكوبري من نفس العنوان (التمرين التالت بيوريك).

**ولو القديم كان بيشتغل أوفلاين** (service worker): هو كمان مربوط بالـ origin القديم، وممكن يفضل يعرض النسخة المحفوظة من غير ما يسأل السيرفر، فالزائر ميشوفش لا كوبري ولا 301. قبل التحويل انشر نسخة من [[sw.js]] بتشيل نفسها ([[registration.unregister()]]). الحتة دي من وثائق MDN، مش متجرّبة هنا.

---

## الخلاصة

| الخطوة | الدليل إنها تمت |
|---|---|
| قريت الجدول | تعرف تقول كل سجل بيخدم مين |
| خدت نسخة | [[before.txt]] مش فاضي، ومعاه Export |
| إثبات الملكية | [[dig +short TXT]] فيه القديم والجديد |
| الجديد شغال | [[curl --resolve]] قبل السجل |
| القديم متلمسش | [[only-added.sh]] = [[nothing old was touched]] |
| تحويل الناس | كوبري الأول، و 301 بعدين |`,
          deep: {
            why: R`أغلب وقعات النقل مش من الموقع الجديد، من سجل اتمسح في السكة لأن شكله «زيادة»، أو من إن محدش جرّب الجديد قبل ما الناس توصله. الـ subdomain بيخليك تعمل الاتنين براحتك: القديم شغال وانت بتجرّب.`,
            how: R`سجل على [[menu]] وسجلات الجذر حاجتين منفصلتين في الـ zone، فإضافة واحد مبتلمسش التاني. و [[curl --resolve]] بيتخطى الـ DNS ويسيب الاسم في الطلب ([[Host]] و SNI)، فالاستضافة بترد كأن الاسم شغال. والمتصفح بيخزّن [[localStorage]] لكل origin لوحده، والـ 301 رد من غير صفحة، فمفيش كود من القديم بيشتغل.`,
            when: R`نقل موقع لاستضافة تانية، أو نسخة جديدة جنب القديمة، أو متجر على [[shop.]] والمدونة على الجذر. ولو النقل للجذر نفسه على طول، شوف «نقل الدومين لسيرفر جديد» في تاب التشخيص.`,
            mistakes: R`- تمسح SPF و null MX «عشان مفيش إيميل».
- تعدّل سجل TXT الموجود بدل ما تضيف جنبه.
- تكتب الدومين الأساسي في لوحة الاستضافة الجديدة بدل الـ subdomain (الدرس الجاي: اللوحة بتغيّر سجلات الموقع الشغال).
- تفتح العنوان الجديد قبل ما تضيف السجل، فالـ resolver يحفظ «مش موجود».
- تعمل 301 من أول يوم والموقع بيحفظ حاجة في المتصفح.
- تصدّق اللي جاي في الرابط من غير فحص.`,
          },
          sol: R`سيرفر الدومين شاف [[menu]] على طول. [[127.0.0.2]] كان اتسأل قبل الإضافة فحفظ [[NXDOMAIN]] لـ ٦٠ ثانية (آخر رقم في SOA)، وفي المعمل كان فاضله ٥٩. بعد دقيقة طلّع الموقع الجديد. [[127.0.0.3]] محدش سأله قبلها فشافه من أول مرة.

اتجرّب كله: BIND 9.18 و nginx و curl في [[alpine:3.20]] بـ [[--network none]]، وجزء المتصفح في Chrome من غير شاشة على ويندوز 11 (Node 24). شيل الـ service worker من الوثائق بس. الدومينات والعناوين مخترعة.`,
          ref: [
            { t: "RFC 7505: null MX", url: "https://www.rfc-editor.org/rfc/rfc7505" },
            { t: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
            { t: "RFC 2308: Negative Caching of DNS Queries", url: "https://www.rfc-editor.org/rfc/rfc2308" },
            { t: "curl manual: --resolve", url: "https://curl.se/docs/manpage.html" },
            { t: "MDN: localStorage (one store per origin)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
            { t: "MDN: ServiceWorkerRegistration.unregister()", url: "https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/unregister" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا واحكم:** زميلك فتح الجدول وقال: «الدومين مفيهوش إيميل، فهمسح [[MX 0 .]] و [[v=spf1 -all]] و [[_dmarc]]. و [[_oldhost-challenge]] خلاص الدومين متأكد من زمان». رد عليه في كل سجل بسطر.`, done: R`أربع ردود، وكل رد بيقول إيه اللي هيحصل بعد المسح، ومفيش سجل اتمسح.`, sol: R`إجابة نموذجية:

~~~text
MX 0 .              معناه «مبستقبلش إيميل». من غيره المرسل يجرّب يوصّل لعناوين A بتاعة الموقع، ويفضل يعيد
v=spf1 -all         معناه «محدش يبعت باسمي». من غيره التزوير باسم المخبز أسهل
_dmarc p=reject     بيقول للمستقبل يعمل إيه في المزوّر. من غيره كل واحد وتقديره
_oldhost-challenge  الاستضافة القديمة ممكن تعيد التحقق في أي وقت، والموقع لسه شغال عليها
~~~

الغلطة الشائعة إنك تربط السجل بـ «بستخدمه ولا لأ». التلاتة الأوائل شغلهم إنهم يقولوا **لأ**. سجل الاستضافة القديمة بيتمسح آخر حاجة، بعد ما الموقع القديم نفسه يتقفل.` },
            { lvl: 'تطبيق', t: R`**ابني وجرّب الفشل:** شغّل [[only-added.sh]] على نسختين تعملهم بإيدك: واحدة فيها إضافة بس، وواحدة عناوين الجذر التلاتة فيها اتبدلت بعنوان واحد. وجرّبه كمان على ملف فاضي. ليه الملف الفاضي لازم يبقى خطأ مش «تمام»؟`, done: R`تلات أكواد خروج مختلفة: 0 للإضافة، و 1 للتغيير، و 2 للملف الفاضي.`, sol: R`~~~bash
{ grep -v ' A ' before.txt; echo 'bakery.example. IN A 198.51.100.40'; } | LC_ALL=C sort > broken.txt
: > empty.txt
for f in after.txt broken.txt empty.txt; do sh only-added.sh before.txt $f; echo "exit=$?"; done
~~~

~~~text الناتج
added:
  + bakery.example. IN TXT "new-host-verify=5b20e9"
  + menu.bakery.example. IN CNAME sites.new-host.example.
nothing old was touched
exit=0
added:
  + bakery.example. IN A 198.51.100.40
REMOVED OR CHANGED:
  - bakery.example. IN A 203.0.113.11
  - bakery.example. IN A 203.0.113.12
  - bakery.example. IN A 203.0.113.13
exit=1
empty or missing snapshot
exit=2
~~~

- [[comm -23]] = سطور في القديم ومش في الجديد: دي اللي ضاعت. و [[comm -13]] العكس: اللي زاد.
- سجل قيمته اتغيّرت بيبان مرتين: القديم في «اتشال» والجديد في «زاد». مفيش حالة اسمها «اتعدّل» في الـ DNS.
- الملف الفاضي معناه إن [[dig]] ملقاش السيرفر، مش إن السجلات سليمة. لو الفحص قال «تمام» على ملف فاضي يبقى أخطر من مفيش فحص. و [[[ -s ]]] بتتأكد إن الملف موجود وفيه حاجة.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** صاحب المخبز بيقول «من ساعة ما نقلنا، الناس بتشتكي إن السلة فضيت». الإعداد: [[node server.mjs 301]]. اعمل الشكوى عندك بـ [[open.sh]]، وصلّحها، واثبت إنها اتصلحت **بنفس الزائر** (نفس الـ profile).`, done: R`سطر فيه [[cart=null]] قبل، وسطر فيه [[cart=["rye x2"]]] بعد، بخطوة [[/seed]] قبل كل واحد.`, sol: R`أول محاولة: وقّف سيرفر الـ 301 وشغّل الكوبري، والزائر نفسه يفتح نفس العنوان:

~~~bash
node server.mjs 301                                  # ترمنال تاني، وبعد أول أمرين وقّفه (Ctrl+C) وشغّل bridge
bash open.sh v1 http://bakery.example:8096/seed
bash open.sh v1 http://bakery.example:8096/
# هنا السيرفر بقى node server.mjs bridge
bash open.sh v1 http://bakery.example:8096/
bash open.sh v1 "http://bakery.example:8096/?moved"
~~~

~~~text الناتج
<p id="r">saved
<p id="r">menu.bakery.example:8096 cart=null theme=null admin=null
<p id="r">menu.bakery.example:8096 cart=null theme=null admin=null
<p id="r">menu.bakery.example:8096 cart=["rye x2"] theme=dark admin=null
~~~

السطر التالت هو المفاجأة: الكوبري شغال والزائر لسه [[null]]. الـ 301 معناه «نقل **دايم**»، فالمتصفح **حفظه** ومبقاش يسأل العنوان القديم خالص. السطر الرابع عنوان مختلف على نفس الموقع القديم ([[?moved]])، مش محفوظ، فوصل للكوبري والسلة رجعت: هي متمسحتش، الطريق ليها هو اللي كان مقفول.

- **للي اشتكى:** ابعتله رابط على الموقع القديم بعنوان متفتحش قبل كده.
- **للي جاي:** نفس التجربة بـ [[node server.mjs 302]] (نقل **مؤقت**) الزائر وصل للكوبري من نفس العنوان عادي. يبقى جرّب بـ 302 أو بالكوبري، و 301 آخر خطوة لما تبقى متأكد.
- الغلطة الشائعة: تصلّح السيرفر وتجرّب من متصفح جديد، يشتغل، وتقول «اتحلت».` },
            { lvl: 'تحدي', t: R`**اقفل الثغرة:** زائر جديد فتح رابط مزوّر فسلته بقت [[hacked]]. اكتب [[importMoved(hash, store)]] في [[import.js]]: بتقبل [[theme]] لو [[dark]] أو [[light]] بس، و [[cart]] لو JSON فيه list نصوص (٥٠ عنصر بالكتير، و ٨٠ حرف للعنصر)، ومتكتبش فوق الموجود، ومتقعش على رابط مقطوع ولا [[#move=null]]. وقول: إيه اللي **لسه** ممكن يعدّي؟`, done: R`٨ حالات متجرّبة، ومفيش واحدة وقّعت الدالة، وكتبت الحالة اللي لسه بتعدّي.`, sol: R`~~~js import.js
const RULES = {
  theme: v => v === 'dark' || v === 'light',
  cart: v => {
    try { const a = JSON.parse(v); return Array.isArray(a) && a.length <= 50 && a.every(x => typeof x === 'string' && x.length <= 80); }
    catch { return false; }
  }
};
function importMoved(hash, store) {
  const m = /^#move=(.*)$/.exec(hash);
  if (!m) return [];
  let data;
  try { data = JSON.parse(decodeURIComponent(m[1])); } catch { return []; }
  if (data === null || typeof data !== 'object') return [];
  const taken = [];
  for (const k of Object.keys(RULES)) {
    if (typeof data[k] === 'string' && RULES[k](data[k]) && store.getItem(k) === null) { store.setItem(k, data[k]); taken.push(k); }
  }
  return taken;
}
~~~

~~~js import-test.mjs
import { readFileSync } from 'node:fs';
const importMoved = new Function(readFileSync('import.js', 'utf8') + '; return importMoved')();
const store = (init = {}) => { const m = new Map(Object.entries(init)); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, v), all: () => JSON.stringify([...m]) }; };
const link = d => '#move=' + encodeURIComponent(JSON.stringify(d));
const cases = [
  ['real visitor', link({ cart: '["rye x2"]', theme: 'dark' }), {}],
  ['cart is not a list', link({ cart: 'hacked', theme: 'pink' }), {}],
  ['unknown key', link({ admin: 'yes' }), {}],
  ['already has a cart', link({ cart: '["other"]' }), { cart: '["mine"]' }],
  ['null body', '#move=null', {}],
  ['broken link', '#move=%7Bbro', {}],
  ['bad percent', '#move=%', {}],
  ['forged but well formed', link({ cart: '["100 cakes"]' }), {}],
];
for (const [name, hash, init] of cases) { const s = store(init); console.log(name.padEnd(24), JSON.stringify(importMoved(hash, s)).padEnd(18), s.all()); }
~~~

~~~text node import-test.mjs
real visitor             ["theme","cart"]   [["theme","dark"],["cart","[\"rye x2\"]"]]
cart is not a list       []                 []
unknown key              []                 []
already has a cart       []                 [["cart","[\"mine\"]"]]
null body                []                 []
broken link              []                 []
bad percent              []                 []
forged but well formed   ["cart"]           [["cart","[\"100 cakes\"]"]]
~~~

- [[data === null]]: [[JSON.parse('null')]] بينجح ويرجّع [[null]]، والسطر اللي بعده كان هيقع.
- [[decodeURIComponent('%')]] بيرمي خطأ، فهو جوه الـ [[try]].
- **اللي لسه بيعدّي:** سلة مزوّرة شكلها سليم. الفحص بيقول «الشكل صح» مش «من مين». عشان كده مبننقلش بالطريقة دي غير حاجة الزائر يشوفها ويقدر يغيّرها، والسعر والطلب بيتحسبوا على السيرفر.
- لو جاوبت «كده آمن تمامًا» يبقى فوّت السؤال.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > only-added.sh <<'EOF'
#!/bin/sh
# only-added.sh <before> <after> : ينجح لو كل سجل قديم لسه موجود زي ما هو
export LC_ALL=C
[ -s "$1" ] && [ -s "$2" ] || { echo "empty or missing snapshot" >&2; exit 2; }
echo "added:";   comm -13 "$1" "$2" | sed 's/^/  + /'
gone=$(comm -23 "$1" "$2")
[ -z "$gone" ] && { echo "nothing old was touched"; exit 0; }
echo "REMOVED OR CHANGED:"; printf '%s\n' "$gone" | sed 's/^/  - /'; exit 1
EOF
cat > before.txt <<'EOF'
bakery.example. IN A 203.0.113.11
bakery.example. IN TXT "v=spf1 -all"
EOF
{ cat before.txt; echo 'menu.bakery.example. IN CNAME sites.new-host.example.'; } | LC_ALL=C sort > after.txt
sed 's/203.0.113.11/198.51.100.40/' before.txt > broken.txt
: > empty.txt
for f in after broken empty; do sh only-added.sh before.txt $f.txt 2>&1; echo "$f exit=$?"; done`, expect: [R`+ menu.bakery.example. IN CNAME sites.new-host.example.`, R`nothing old was touched`, R`after exit=0`, R`- bakery.example. IN A 203.0.113.11`, R`broken exit=1`, R`empty exit=2`] },
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const RULES = {
  theme: v => v === 'dark' || v === 'light',
  cart: v => {
    try { const a = JSON.parse(v); return Array.isArray(a) && a.length <= 50 && a.every(x => typeof x === 'string' && x.length <= 80); }
    catch { return false; }
  }
};
function importMoved(hash, store) {
  const m = /^#move=(.*)$/.exec(hash);
  if (!m) return [];
  let data;
  try { data = JSON.parse(decodeURIComponent(m[1])); } catch { return []; }
  if (data === null || typeof data !== 'object') return [];
  const taken = [];
  for (const k of Object.keys(RULES)) {
    if (typeof data[k] === 'string' && RULES[k](data[k]) && store.getItem(k) === null) { store.setItem(k, data[k]); taken.push(k); }
  }
  return taken;
}
const store = o => ({ getItem: k => o[k] ?? null, setItem: (k, v) => { o[k] = v; } });
const link = d => '#move=' + encodeURIComponent(JSON.stringify(d));
const a = {}; importMoved(link({ cart: '["rye x2"]', theme: 'dark', admin: 'yes' }), store(a)); console.log('real', JSON.stringify(a));
const b = {}; importMoved(link({ cart: 'hacked' }), store(b)); importMoved('#move=null', store(b)); importMoved('#move=%', store(b)); console.log('bad', JSON.stringify(b));`, expect: [R`real {"theme":"dark","cart":"[\"rye x2\"]"}`, R`bad {}`] },
          ],
        },
        {
          cmd: "اللوحة غيّرت الـ DNS لوحدها",
          title: "ضفت الدومين الأساسي في لوحة استضافة جديدة، فالموقع الشغال بقى «قريبًا» عند ناس وناس لأ: اثبت إن المشكلة DNS مش ملفات، وارجع بترتيب، وراقب بشرط صح",
          learn: R`تفسّر «شغال عندي ومش شغال عندك» من الـ TTL، وتقارن الـ DNS دلوقتي بنسخة محفوظة، وتجرّب العنوان القديم والجديد كل واحد لوحده بـ [[curl --resolve]]، وترجع السجلات بخطة مكتوبة وبالترتيب، وتكتب مراقبة مبتنذرش على الفاضي ومبتسكتش وهي عامية.`,
          out: R`العناوين القديمة بترد [[200]] بالموقع، والجديد بيرد [[200]] بـ [[Coming soon]]: الملفات سليمة. وبعد [[plan.sh]]: [[same as before.txt]]. والمراقبة: [[ok 2 address(es)]] على نص القايمة، و [[ALERT]] على عنوان غريب، و [[exit=2]] لما متشوفش حاجة.`,
          desc: R`المخبز اللي في الدرس اللي فات: [[menu.bakery.example]] شغال على الاستضافة الجديدة. حد دخل لوحتها وضاف **الدومين الأساسي** كمان «عشان يبقى موجود». اللوحة قالت [[Domain connected successfully]]. بعد شوية: عميل بيقول الموقع مكتوب عليه «قريبًا»، وصاحب المحل فاتحه قدامه وشغال.
الفحص بالترتيب:
1. اسأل كذا سيرفر: سيرفر الدومين نفسه، وكذا resolver. الإجابات مختلفة = سجل اتغيّر من قريب.
2. قارن السجلات دلوقتي بالنسخة اللي خدتها قبل أي تعديل.
3. جرّب كل عنوان لوحده بـ [[curl --resolve]]: القديم سليم = المشكلة DNS بس.
**السبب:** اللوحة أول ما تتأكد إن الدومين بتاعك بتبدّل سجلات الموقع بسجلاتها هي.
**الرجوع:** امسح بتاعها، ورجّع القديم واحد واحد، وبعده [[www]]، وراقب لحد ما الكل يشوفه.`,
          example: R`for s in 127.0.0.1 127.0.0.2 127.0.0.3; do echo "== $s"; dig @$s +noall +answer bakery.example A; done
sh snap.sh < names.txt > now.txt; diff before.txt now.txt
curl -s --resolve bakery.example:80:203.0.113.11 http://bakery.example/
curl -s --resolve bakery.example:80:198.51.100.40 http://bakery.example/
sh plan.sh before.txt now.txt
sh plan.sh before.txt now.txt | sh
sh watch.sh bakery.example "203.0.113.11 203.0.113.12 203.0.113.13" 127.0.0.3 3 5`,
          lines: [
            R`نفس السؤال لسيرفر الدومين ([[127.0.0.1]]) واتنين resolver. الرقم اللي قبل [[IN]] هو الـ TTL: كام ثانية فاضلة والإجابة محفوظة.`,
            R`نسخة من السجلات دلوقتي، والفرق بينها وبين نسخة ما قبل المشكلة.`,
            R`افتح الموقع على العنوان **القديم** غصب عن الـ DNS.`,
            R`ونفس الطلب على العنوان **الجديد**.`,
            R`خطة الرجوع: أوامر مطبوعة، لسه متنفذتش. اقراها.`,
            R`نفس الخطة، والمرة دي بتتنفّذ.`,
            R`راقب من resolver: أي عنوان برّه القايمة ٣ مرات ورا بعض = إنذار. كل ٥ ثواني.`,
          ],
          try: R`في المعمل شغّل [[sh panel-attach.sh]]، وعلى طول اسأل التلات سيرفرات. مين لسه بيقول القديم، وفاضله كام ثانية؟ استنى المدة دي بالظبط واسأل تاني.`,
          pre: ["net/انقل لـ subdomain والقديم شغال", { to: "diag/نقل الدومين لسيرفر جديد", why: R`الـ TTL والكاش بالأرقام` }],
          teach: R`المعمل هو نفس container الدرس اللي فات ([[Dockerfile]] و [[up.sh]] و [[zone.sh]] و [[snap.sh]] و [[names.txt]]). شغّله، وضيف سجل [[menu]] وسجل [[new-host-verify]] زي هناك، وخد النسخة: [[sh snap.sh < names.txt > before.txt]].

ودي اللوحة اللي «بتساعد»:

~~~sh panel-attach.sh
#!/bin/sh
# اللي لوحة الاستضافة الجديدة عملته لوحدها أول ما اتأكدت إن bakery.example بتاعك
{ sh zone.sh del bakery.example A
  sh zone.sh add bakery.example A 198.51.100.40
  sh zone.sh del www.bakery.example CNAME
  sh zone.sh add www.bakery.example CNAME sites.new-host.example.
} > /dev/null
echo "Domain connected successfully"
~~~

---

## ١. ليه ناس شايفة وناس لأ؟

~~~text for s in 127.0.0.1 127.0.0.2 127.0.0.3; do ...; done
== 127.0.0.1
bakery.example.		120	IN	A	198.51.100.40
== 127.0.0.2
bakery.example.		20	IN	A	203.0.113.13
bakery.example.		20	IN	A	203.0.113.12
bakery.example.		20	IN	A	203.0.113.11
== 127.0.0.3
bakery.example.		120	IN	A	198.51.100.40
~~~

- [[127.0.0.1]] سيرفر الدومين: دي **الحقيقة** دلوقتي، وهي عنوان غريب.
- [[127.0.0.2]] حد سأله قبل التغيير، فحافظ القديم وفاضله ٢٠ ثانية. اللي بيسأله شايف الموقع سليم، **لسه**.
- [[127.0.0.3]] سأل بعد التغيير، فخد الجديد.

يعني «شغال عندي» مش دليل على حاجة. وبعد ما الـ ٢٠ ثانية خلصوا، [[127.0.0.2]] كمان بقى على [[198.51.100.40]]: المشكلة بتوسع لوحدها وانت بتفكر.

---

## ٢. إيه اللي اتغيّر بالظبط؟

~~~text diff before.txt now.txt
-bakery.example. IN A 203.0.113.11
-bakery.example. IN A 203.0.113.12
-bakery.example. IN A 203.0.113.13
+bakery.example. IN A 198.51.100.40
-www.bakery.example. IN CNAME bakery.old-host.example.
+www.bakery.example. IN CNAME sites.new-host.example.
~~~

([[diff]] بتاع Alpine بيطبع معاهم كام سطر زي ما هما حواليهم، شلتهم هنا.) من غير النسخة كنت هتعرف إن فيه عنوان غريب، ومتعرفش القديم كان إيه، ولا إن [[www]] اتغيّر هو كمان.

---

## ٣. الملفات ولا الـ DNS؟ جرّب كل عنوان لوحده

~~~sh
for ip in 203.0.113.11 203.0.113.12 203.0.113.13 198.51.100.40; do
  printf '%s  ' $ip
  curl -s --resolve bakery.example:80:$ip -w '%{http_code}\n' http://bakery.example/ | tr '\n' ' '; echo
done
~~~

~~~text
203.0.113.11  <h1>Bakery: today's bread</h1> 200
203.0.113.12  <h1>Bakery: today's bread</h1> 200
203.0.113.13  <h1>Bakery: today's bread</h1> 200
198.51.100.40  <h1>Coming soon</h1> 200
~~~

القديم سليم على التلات عناوين. متلمسش الملفات، ومتعملش deploy، ومترجّعش باك أب. ولاحظ إن الاتنين [[200]]: مراقبة بتبص على الكود بس كانت هتقول «تمام».

في الحقيقة هتكتب [[:443:]] و [[https://]]. والاستضافة الجديدة غالبًا هتقول غلط في الشهادة، وده برضه دليل إنك على المكان الغلط.

---

## ٤. السبب: A و CNAME و ALIAS

اللوحة عايزة الجذر يشاور على **اسم** (الـ CDN بتاعها) مش على رقم. الطريقة المعتادة [[CNAME]]، بس الجذر مينفعش عليه:

~~~text named-checkzone (zone فيها CNAME على @)
dns_master_load: /tmp/z:11: bakery.example: CNAME and other data
zone bakery.example/IN: loading from master file /tmp/z failed: CNAME and other data
zone bakery.example/IN: not loaded due to errors.
~~~

الـ [[CNAME]] معناه «الاسم ده مجرد اسم تاني لـ …»، فمينفعش يبقى جنبه أي سجل، والجذر لازم عليه [[SOA]] و [[NS]].

| السجل | بيقول | على الجذر؟ |
|---|---|---|
| [[A]] | العنوان ده | أيوه، وممكن كذا واحد |
| [[CNAME]] | شوف الاسم ده | لأ، ممنوع |
| [[ALIAS]] / [[ANAME]] / flattening | السيرفر نفسه بيروح يشوف الاسم ويرد بـ [[A]] | أيوه، بس دي ميزة عند شركة الـ DNS مش نوع سجل حقيقي |

عشان كده من برّه مش هتشوف كلمة ALIAS خالص: هتشوف [[A]] بعنوان متعرفوش. في المعمل BIND مفيهوش ALIAS، فقلّدنا **نتيجته** بسجل A. وشرح flattening من وثائق Cloudflare.

---

## ٥. الرجوع: خطة مطبوعة قبل أي مسح

~~~sh plan.sh
#!/bin/sh
# plan.sh <before> <now> : يطبع أوامر الرجوع (ومينفّذش): لكل اسم ونوع، المسح الأول وبعده الإضافة
export LC_ALL=C
[ -s "$1" ] && [ -s "$2" ] || { echo "empty or missing snapshot" >&2; exit 2; }
{ comm -13 "$1" "$2" | sed 's/^/1 del /'; comm -23 "$1" "$2" | sed 's/^/2 add /'; } |
awk '{ order=$1; op=$2; name=$3; type=$5; $1=$2=$3=$4=$5=""; sub(/^ +/, "")
       gsub(/\047/, "\047\"\047\"\047")
       print name, type, order "\t" "sh zone.sh " op " " name " " type " \047" $0 "\047" }' |
sort | cut -f2
~~~

~~~text sh plan.sh before.txt now.txt
sh zone.sh del bakery.example. A '198.51.100.40'
sh zone.sh add bakery.example. A '203.0.113.11'
sh zone.sh add bakery.example. A '203.0.113.12'
sh zone.sh add bakery.example. A '203.0.113.13'
sh zone.sh del www.bakery.example. CNAME 'sites.new-host.example.'
sh zone.sh add www.bakery.example. CNAME 'bakery.old-host.example.'
~~~

- [[comm -13]] = الموجود دلوقتي ومكانش موجود: يتمسح. و [[comm -23]] = كان موجود وراح: يرجع.
- [[awk]] بيرتّب عشان كل اسم مسحه ييجي قبل إضافته، و [[\047]] هي علامة [[']]. وسطر [[gsub]] بيأمّن القيمة اللي جواها [[']] (سجل TXT زي [[it's ours]])، لأن الناتج ده هيتنفّذ في shell: من غيره العلامة بتقفل النص بدري والباقي بيتقري كأنه أمر.
- السكربت **بيطبع بس**. اقرا الخطة: لو حد ضاف سجل سليم بعد النسخة، هيبان هنا كـ [[del]]، وانت اللي تقرر.

وفي لوحة حقيقية هتعمل نفس السطور بإيدك. تلات حاجات تاخد بالك منها:

1. **سجل ALIAS بتاع اللوحة يتمسح الأول.** أغلب اللوحات مبتقبلش [[A]] جنبه.
2. **وانت بتضيف العنوان التاني اللوحة ممكن تسأل: «استبدل الموجود» ولا «ضيف جنبه»؟** الصح **جنبه**. جرّبت «استبدل» في المعمل (مسح قبل كل إضافة):

~~~text
add: bakery.example A 203.0.113.11
add: bakery.example A 203.0.113.12
add: bakery.example A 203.0.113.13
/lab # dig @127.0.0.1 +short bakery.example A
203.0.113.13
~~~

   تلات رسايل نجاح، وعنوان واحد بس في الآخر.
3. **خلّي القيم جاهزة قبل ما تمسح.** بين المسح وأول إضافة الاسم فاضي، وأي resolver يسأل في اللحظة دي بيحفظ «مفيش عنوان». في المعمل [[127.0.0.3]] سأل في الفجوة، وبعد ما ضفت عنوانين كان لسه بيقول مفيش، وفاضله ٥٨ ثانية (آخر رقم في SOA).

بعد التنفيذ: [[sh snap.sh < names.txt | diff before.txt - && echo "same as before.txt"]] طبعت [[same as before.txt]].

---

## ٦. راقب، بس بشرط صح

عايز حاجة تقولك «رجع» و «اتغيّر تاني». أول محاولتين بيطلعوا دايمًا غلط:

**أ) [[grep]] على ناتج [[nslookup]]:**

~~~text nslookup bakery.example 127.0.0.2   (والموقع سليم)
Server:		127.0.0.2
Address:	127.0.0.2#53

Non-authoritative answer:
Name:	bakery.example
Address: 203.0.113.11
...
$ nslookup bakery.example 127.0.0.2 | grep Address | grep -vc '203\.0\.113\.1[123]'
1
~~~

«فيه عنوان غريب»! ده عنوان **السيرفر اللي بتسأله**، مكتوب في أول الناتج. لازم مصدر فيه الإجابة بس: [[dig +noall +answer]]، أو على ويندوز [[Resolve-DnsName]] (بيرجّع objects)، أو DNS على HTTPS اللي بيرد JSON (من وثائق جوجل: [[https://dns.google/resolve?name=...&type=A]]، والعناوين في [[Answer[].data]]).

**ب) «لازم القايمة تساوي القديمة بالظبط»:**

~~~text
got: 203.0.113.11 203.0.113.12
ALERT not equal
~~~

إنذار كداب: [[127.0.0.3]] سأل وانا لسه مضيف اتنين من التلاتة، فحفظ القايمة الناقصة لحد ما الـ TTL يخلص. الاتنين سليمين. السؤال الصح مش «هل هي هي؟»، السؤال «هل فيها **غريب**؟».

~~~sh watch.sh
#!/bin/sh
# watch.sh <name> "<ip> <ip> ..." [server] [strikes] [seconds]
# يقف بكود 1 لو ظهر عنوان مش من القايمة (أو الاسم فضي) كذا مرة ورا بعض
name=$1; good=" $2 "; server=$__{3:-1.1.1.1}; strikes=$__{4:-3}; every=$__{5:-5}; bad=0; blind=0
while :; do
  reply=$(dig @"$server" +time=2 +tries=1 +noall +comments +answer "$name" A)
  status=$(printf '%s\n' "$reply" | sed -n 's/.*status: \([A-Z]*\),.*/\1/p')
  ips=$(printf '%s\n' "$reply" | awk '$4 == "A" { print $5 }')
  strange=
  for ip in $ips; do case $good in *" $ip "*) ;; *) strange="$strange $ip";; esac; done
  case $status in
    NOERROR|NXDOMAIN)
      blind=0
      if [ -n "$strange" ]; then bad=$((bad + 1)); say="STRANGE$strange ($bad/$strikes)"
      elif [ -z "$ips" ]; then bad=$((bad + 1)); say="EMPTY $status ($bad/$strikes)"
      else bad=0; say="ok $(($(echo $ips | wc -w))) address(es)"; fi ;;
    *) blind=$((blind + 1)); say="BLIND no usable reply: $__{status:-timeout} ($blind)" ;;
  esac
  echo "$(date +%T) $say"
  [ "$bad" -ge "$strikes" ] && { echo "ALERT $name changed"; exit 1; }
  [ "$blind" -ge "$strikes" ] && { echo "ALERT cannot see $name"; exit 2; }
  sleep "$every"
done
~~~

| الحالة | السكربت بيقول | ليه |
|---|---|---|
| كل العناوين من القايمة، حتى لو ناقصة | [[ok]] | قايمة متخزنة نصها |
| فيها عنوان برّه القايمة | [[STRANGE]] | ولو جنبه عناوين سليمة: جزء من الزوار بيروح غلط |
| رد سليم من غير عناوين، أو [[NXDOMAIN]] | [[EMPTY]] | الموقع واقع عند الناس |
| السيرفر مردش، أو [[SERVFAIL]] | [[BLIND]] وفي الآخر [[exit 2]] | مش عارف مش زي تمام |
| ٣ مرات ورا بعض | [[ALERT]] | مرة واحدة ممكن تبقى لخبطة شبكة |

و [[$((...))]] حوالين [[wc -w]] مش زيادة: [[wc]] على الماك بيحط مسافات قبل الرقم ([[ok        3]])، والحساب بيشيلها فالسطر يطلع زي بعضه على كل الأنظمة.

~~~text
/lab # sh watch.sh bakery.example "203.0.113.11 203.0.113.12 203.0.113.13" 127.0.0.3 3 2     (بعد الرجوع)
14:49:54 ok 2 address(es)
14:49:56 ok 2 address(es)
/lab # sh watch.sh ... 127.0.0.1 2 1      (عنوان غريب جنب التلاتة)
14:51:57 STRANGE 198.51.100.40 (1/2)
14:51:58 STRANGE 198.51.100.40 (2/2)
ALERT bakery.example changed
/lab # sh watch.sh ... 127.0.0.9 2 1      (مفيش سيرفر هنا أصلًا)
14:51:56 BLIND no usable reply: timeout (1)
14:51:57 BLIND no usable reply: timeout (2)
ALERT cannot see bakery.example
~~~

**لسه فيها إيه؟** لو سألت resolver بيرد مرة قديم ومرة جديد، عدّاد «ورا بعض» بيتصفّر كل مرة ومش هينذر. عشان كده شغّل نسختين: واحدة على سيرفر الدومين (بيقول الحقيقة فورًا)، وواحدة على resolver عام (بيقول الناس شايفة إيه).

---

## ٧. متتكررش

- في لوحة الاستضافة اكتب **الـ subdomain** ([[menu.bakery.example]])، مش الدومين الأساسي، إلا لو ناوي تنقله فعلًا.
- قبل ما تدّي أي لوحة صلاحية على الـ DNS، أو تدوس Connect domain: [[snap.sh]] و Export.
- قبلها بيوم نزّل الـ TTL (مثلًا [[300]])، فأي غلطة عمرها خمس دقايق مش يوم.
- شغّل [[watch.sh]] **قبل** ما تدوس الزرار، مش بعد ما عميل يتصل.

| البديل اللي اترفض | ليه |
|---|---|
| ترفع ملفات الموقع على الاستضافة الجديدة بسرعة | بيخبّي المشكلة، وبيخليك على نسختين |
| ترجّع باك أب للموقع | الملفات متلمستش أصلًا |
| تقول للناس «امسحوا الكاش» | الكاش عند الـ resolver مش في جهازهم |
| تشيل الدومين من اللوحة الجديدة وبس | مش مضمون إنها ترجّع سجلاتك، هي متعرفش كانت إيه |`,
          deep: {
            why: R`لوحات الاستضافة بتفترض إنك لما بتضيف دومين عايزه يشتغل عندها **دلوقتي**، فبتعدّل الـ DNS لوحدها لو ليها صلاحية. وده بيحصل في ثانية ومن غير سؤال واضح، والرجوع محتاج معلومة مش عند حد غيرك: كانت إيه قبلها.`,
            how: R`سيرفر الدومين بيتغيّر فورًا، والـ resolvers كل واحد ماسك آخر إجابة لحد ما الـ TTL بتاعه يخلص. فالعطل بيظهر عند الناس بالتدريج، والإصلاح كمان. و «القايمة» في الـ DNS بتتحفظ كلها مع بعض (RRset)، فاللي سأل في نص الإصلاح بيحفظ نص قايمة.`,
            when: R`«الموقع اتغيّر لوحده»، أو «شغال عندي»، أو صفحة parking أو «قريبًا» ظهرت فجأة، أو بعد ربط دومين بأي خدمة (متجر جاهز، صفحة هبوط، بريد).`,
            mistakes: R`- تصدّق متصفحك: هو بيسأل resolver واحد.
- تبدأ بالملفات والـ deploy.
- ترجع من الذاكرة من غير نسخة، فتنسى [[www]].
- «استبدل» بدل «ضيف جنبه».
- مراقبة بـ [[grep]] على ناتج فيه كلام تاني.
- مراقبة بتعتبر «مفيش رد» يبقى تمام.`,
          },
          sol: R`على طول بعد [[panel-attach.sh]]: سيرفر الدومين و [[127.0.0.3]] على [[198.51.100.40]]، و [[127.0.0.2]] لسه على القديم وفاضله ٢٠ ثانية (كان اتسأل قبلها بشوية والـ TTL ١٢٠). بعد ما خلصوا بقى على الجديد هو كمان.

اتجرّب: BIND 9.18 و nginx و curl في [[alpine:3.20]] من غير شبكة. الـ ALIAS متقلّد بسجل A، والـ JSON بتاع جوجل و flattening من الوثائق. الدومينات والعناوين والرسالة بتاعة اللوحة مخترعة.`,
          ref: [
            { t: "RFC 1912, 2.4: CNAME records (no other data beside them)", url: "https://www.rfc-editor.org/rfc/rfc1912#section-2.4" },
            { t: "Cloudflare: CNAME flattening", url: "https://developers.cloudflare.com/dns/cname-flattening/" },
            { t: "RFC 2308: Negative Caching of DNS Queries", url: "https://www.rfc-editor.org/rfc/rfc2308" },
            { t: "Google Public DNS: JSON API for DNS over HTTPS", url: "https://developers.google.com/speed/public-dns/docs/doh/json" },
            { t: "curl manual: --resolve", url: "https://curl.se/docs/manpage.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا واحكم:** السجل اتصلّح الساعة 3:00، والـ TTL ساعتين (7200). عند 3:10 عميل بيقول «لسه قريبًا»، وانت شايف الموقع سليم. (أ) الإصلاح فشل؟ (ب) إمتى تبدأ تقلق؟ (ج) إيه الأمر الواحد اللي بيفرّق بين «لسه محفوظ» و «السجل نفسه غلط»؟`, done: R`جاوبت على التلاتة، والأمر بيسأل سيرفر الدومين نفسه مش resolver.`, sol: R`~~~text
(أ) لأ. الـ resolver بتاعه سأل قبل 3:00، وحافظ الإجابة الغلط لحد ما الـ TTL يخلص
(ب) بعد 5:00. لو سأل 2:59 هيفضل محتفظ بيها لحد 4:59
(ج) dig @<سيرفر الدومين> +short bakery.example A
~~~

لو سيرفر الدومين بيقول العناوين الصح، مفيش حاجة تتعمل غير الانتظار. لو بيقول الغريب، يبقى السجل نفسه غلط والانتظار مش هيصلّحه. الغلطة الشائعة: تعدّل السجل تاني «يمكن يتحرك»، فتخلّي اللي كان هيتصلّح لوحده يحفظ حاجة جديدة.` },
            { lvl: 'تطبيق', t: R`**اختبر المراقبة من غير DNS:** اعمل [[dig]] مزيّف بيرد من ملف، بحيث تجرّب ٩ ردود في ثانيتين: قايمة كاملة، ونصها، وعنوان غريب مرة واحدة، و timeout، وغريب جنب سليم، و [[NXDOMAIN]]. توقّع كل سطر قبل ما تشغّل.`, done: R`التوقع مكتوب، والناتج فيه [[ALERT]] مرة واحدة بس، بعد ٣ ورا بعض، مش قبلها.`, sol: R`~~~sh dig
#!/bin/sh
# dig مزيّف: كل نداء بيطبع السطر اللي عليه الدور من replies.txt (كل رد: status وبعده العناوين)
n=$(($(cat n 2>/dev/null || echo 0) + 1)); echo $n > n
set -- $(sed -n "$__{n}p" replies.txt)
[ "$1" = TIMEOUT ] && { echo ";; no servers could be reached"; exit 9; }
echo ";; ->>HEADER<<- opcode: QUERY, status: $1, id: 1"; shift
for ip in "$@"; do echo "bakery.example. 120 IN A $ip"; done
~~~

~~~text replies.txt
NOERROR 203.0.113.11 203.0.113.12 203.0.113.13
NOERROR 203.0.113.12 203.0.113.11
NOERROR 198.51.100.40
NOERROR 203.0.113.11 203.0.113.12 203.0.113.13
TIMEOUT
NOERROR 203.0.113.13
NOERROR 203.0.113.11 198.51.100.40
NOERROR 198.51.100.40
NXDOMAIN
~~~

~~~bash
chmod +x dig; rm -f n
PATH="$PWD:$PATH" sh watch.sh bakery.example "203.0.113.11 203.0.113.12 203.0.113.13" fake 3 0; echo "exit=$?"
~~~

~~~text الناتج
16:59:13 ok 3 address(es)
16:59:13 ok 2 address(es)
16:59:14 STRANGE 198.51.100.40 (1/3)
16:59:14 ok 3 address(es)
16:59:15 BLIND no usable reply: timeout (1)
16:59:15 ok 1 address(es)
16:59:15 STRANGE 198.51.100.40 (1/3)
16:59:16 STRANGE 198.51.100.40 (2/3)
16:59:16 EMPTY NXDOMAIN (3/3)
ALERT bakery.example changed
exit=1
~~~

- [[PATH="$PWD:$PATH"]] للأمر ده بس: الـ shell بيلاقي [[dig]] بتاعك قبل الحقيقي. نفس الحيلة تنفع لأي أداة خارجية في أي سكربت.
- السطر التالت غريب **مرة واحدة** ورجع: مفيش إنذار. و [[EMPTY]] بيكمّل على عدّاد [[STRANGE]] لأن الاتنين «الناس مش واصلة للموقع».
- الغلطة الشائعة: تختبر المراقبة على الحالة السليمة بس، وتعرف إنها مبتنذرش يوم ما تحتاجها.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** المراقبة دي بتنذر كل ٥ ثواني والموقع سليم: [[nslookup bakery.example 127.0.0.2 | grep Address | grep -v 203.0.113 && echo ALERT]]. قول مين السطر اللي بيشغّلها، وصلّحها بأمر واحد بـ [[dig]]، وجرّبها على حالة سليمة وحالة بايظة.`, done: R`على السليم مفيش [[ALERT]]، وبعد [[panel-attach.sh]] فيه.`, sol: R`اللي بيشغّلها [[Address: 127.0.0.2#53]]، عنوان السيرفر اللي بتسأله، مش عنوان الموقع.

~~~sh
dig @127.0.0.2 +noall +answer bakery.example A | awk '$4=="A"{print $5}' | grep -vxE '203\.0\.113\.1[123]' && echo ALERT
~~~

~~~text على الناتجين المحفوظين من المعمل
سليم:                    (ولا سطر)
بعد panel-attach.sh:     198.51.100.40
                         ALERT
~~~

- [[+noall +answer]] = الإجابة لوحدها، و [[awk]] ياخد عمود العنوان من سطور النوع [[A]].
- [[grep -x]] السطر كله، و [[\.]] نقطة فعلية: من غيرهم [[203.0.113.111]] يعدّي على إنه سليم.
- **حد باقي:** لو [[dig]] مردش خالص مفيش سطور، فمفيش [[ALERT]]. السكوت هنا مش «تمام». ده اللي [[watch.sh]] بيحلّه بحالة [[BLIND]].` },
            { lvl: 'تحدي', t: R`**اكسر الخطة:** خد نسخة [[before.txt]]، وبعدها ضيف سجل سليم جديد ([[bakery.example TXT "newsletter-verify=77aa"]])، وبعدها شغّل [[panel-attach.sh]]. نفّذ [[plan.sh | sh]] على طول من غير قراية. إيه اللي ضاع؟ واقترح تعديل واحد يمنع ده.`, done: R`شفت سطر [[del]] للسجل السليم في الخطة، وعندك طريقة بتخلّي المسح محتاج موافقة.`, sol: R`الخطة هيبقى فيها سطر زيادة: [[sh zone.sh del bakery.example. TXT '"newsletter-verify=77aa"']]. السكربت بيرجّع «زي النسخة بالظبط»، والسجل ده مش في النسخة، فبالنسباله غريب زي بتاع اللوحة.

التعديل: نفّذ الإضافات لوحدها، والمسح بعد ما تقراه.

~~~sh
sh plan.sh before.txt now.txt > plan.txt
grep ' del ' plan.txt                      # اقرا دول واحد واحد
grep -v 'newsletter-verify' plan.txt | sh  # نفّذ من غير السطر السليم
~~~

~~~text grep ' del ' plan.txt
sh zone.sh del bakery.example. A '198.51.100.40'
sh zone.sh del bakery.example. TXT '"newsletter-verify=77aa"'
sh zone.sh del www.bakery.example. CNAME 'sites.new-host.example.'
~~~

والأحسن من ده كله: نسخة **جديدة** بعد كل تعديل سليم، فالنسخة دايمًا آخر حالة كويسة. الغلطة الشائعة إنك تكتب سكربت رجوع بيطبّق لوحده: السكربت اللي بيمسح لازم يقف ويستنى عين.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > watch.sh <<'EOF'
#!/bin/sh
# watch.sh <name> "<ip> <ip> ..." [server] [strikes] [seconds]
# يقف بكود 1 لو ظهر عنوان مش من القايمة (أو الاسم فضي) كذا مرة ورا بعض
name=$1; good=" $2 "; server=$__{3:-1.1.1.1}; strikes=$__{4:-3}; every=$__{5:-5}; bad=0; blind=0
while :; do
  reply=$(dig @"$server" +time=2 +tries=1 +noall +comments +answer "$name" A)
  status=$(printf '%s\n' "$reply" | sed -n 's/.*status: \([A-Z]*\),.*/\1/p')
  ips=$(printf '%s\n' "$reply" | awk '$4 == "A" { print $5 }')
  strange=
  for ip in $ips; do case $good in *" $ip "*) ;; *) strange="$strange $ip";; esac; done
  case $status in
    NOERROR|NXDOMAIN)
      blind=0
      if [ -n "$strange" ]; then bad=$((bad + 1)); say="STRANGE$strange ($bad/$strikes)"
      elif [ -z "$ips" ]; then bad=$((bad + 1)); say="EMPTY $status ($bad/$strikes)"
      else bad=0; say="ok $(($(echo $ips | wc -w))) address(es)"; fi ;;
    *) blind=$((blind + 1)); say="BLIND no usable reply: $__{status:-timeout} ($blind)" ;;
  esac
  echo "$(date +%T) $say"
  [ "$bad" -ge "$strikes" ] && { echo "ALERT $name changed"; exit 1; }
  [ "$blind" -ge "$strikes" ] && { echo "ALERT cannot see $name"; exit 2; }
  sleep "$every"
done
EOF
cat > dig <<'EOF'
#!/bin/sh
# dig مزيّف: كل نداء بيطبع السطر اللي عليه الدور من replies.txt (كل رد: status وبعده العناوين)
n=$(($(cat n 2>/dev/null || echo 0) + 1)); echo $n > n
set -- $(sed -n "$__{n}p" replies.txt)
[ "$1" = TIMEOUT ] && { echo ";; no servers could be reached"; exit 9; }
echo ";; ->>HEADER<<- opcode: QUERY, status: $1, id: 1"; shift
for ip in "$@"; do echo "bakery.example. 120 IN A $ip"; done
EOF
cat > replies.txt <<'EOF'
NOERROR 203.0.113.11 203.0.113.12 203.0.113.13
NOERROR 203.0.113.12 203.0.113.11
NOERROR 198.51.100.40
NOERROR 203.0.113.11 203.0.113.12 203.0.113.13
TIMEOUT
NOERROR 203.0.113.13
NOERROR 203.0.113.11 198.51.100.40
NOERROR 198.51.100.40
NXDOMAIN
EOF
chmod +x dig
good="203.0.113.11 203.0.113.12 203.0.113.13"
PATH="$PWD:$PATH" sh watch.sh bakery.example "$good" fake 3 0; echo "changed exit=$?"
rm -f n; printf 'TIMEOUT\nSERVFAIL\n' > replies.txt
PATH="$PWD:$PATH" sh watch.sh bakery.example "$good" fake 2 0; echo "blind exit=$?"`, expect: [R`ok 2 address(es)`, R`STRANGE 198.51.100.40 (2/3)`, R`EMPTY NXDOMAIN (3/3)`, R`changed exit=1`, R`ALERT cannot see bakery.example`, R`blind exit=2`] },
          ],
        },
      ]
    }
]);
