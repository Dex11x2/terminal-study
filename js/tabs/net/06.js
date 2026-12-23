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
      ]
    }
]);
