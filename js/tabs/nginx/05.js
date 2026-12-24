// تكملة تاب nginx: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/nginx/01.js (شرح حقول الدرس في أوله)
MORE("nginx", [
    {
      t: "كاش الـ proxy وتوزيع الحمل",
      l: 3,
      n: "Nginx يحفظ ردود التطبيق ويرجّعها من غير ما يسأله، ويوزّع الطلبات على كذا نسخة، ويلف حوالين النسخة الواقعة",
      items: [
        {
          cmd: "proxy_cache",
          title: "كاش لردود التطبيق نفسه",
          desc: R`[[proxy_cache]] بيخلي Nginx يحفظ رد التطبيق على الديسك ويرجّعه للطلبات الجاية من غير ما يسأل التطبيق. endpoint بياخد ثانية بقى بياخد أقل من ملّي ثانية، والتطبيق مش بيشوف الطلبات دي أصلًا.

ده غير درس «كاش الملفات الثابتة»: هناك بنقول للمتصفح يحفظ الملف عنده، هنا Nginx نفسه اللي بيحفظ رد الباك إند.`,
          example: R`proxy_cache_path /var/cache/nginx/api levels=1:2 keys_zone=api:10m max_size=1g inactive=60m use_temp_path=off;

server {
    listen 80;
    location /api/ {
        proxy_cache api;
        proxy_cache_valid 200 10s;
        proxy_cache_key $scheme$host$request_uri;
        add_header X-Cache-Status $upstream_cache_status always;
        proxy_pass http://app:3000;
    }
}`,
          flag: "script",
          try: R`ابعت نفس الطلب ٣ مرات ورا بعض واطبع الوقت والـ header: [[curl -s -o /dev/null -w "%{time_total} %header{x-cache-status}\n" http://127.0.0.1/api/products]]. استنى ١١ ثانية وابعته تاني. وبعدين ابعت [[/api/products?page=2]].`,
          deep: {
            why: R`صفحة المنتجات أو الـ homepage بتتطلب آلاف المرات، والرد هو هو لكل الناس لمدة دقايق. كل طلب منهم بيصحّي التطبيق ويسأل القاعدة. الكاش في Nginx بيخلي التطبيق يتعب مرة واحدة كل فترة، والباقي يتخدم من الديسك (والـ page cache بتاع لينكس، يعني من الرام عمليًا).`,
            how: R`[[proxy_cache_path]] (جوه http) بيعرّف مكان الكاش على الديسك ومنطقة في الرام اسمها [[keys_zone]] فيها المفاتيح. وفي الـ location: [[proxy_cache api]] شغّل الكاش ده، و [[proxy_cache_valid 200 10s]] الردود اللي status بتاعها 200 تفضل صالحة ١٠ ثواني.

كل رد بيتحفظ تحت «مفتاح» ([[proxy_cache_key]])، والطلب اللي ليه نفس المفتاح بياخد نفس الرد. [[$upstream_cache_status]] بيقولك حصل إيه: MISS (مش موجود، اتسأل التطبيق) و HIT (من الكاش) و EXPIRED (كان موجود وخلص وقته، فاتسأل التطبيق تاني).

Nginx بيحترم headers التطبيق: لو الرد فيه [[Set-Cookie]] أو [[Cache-Control: private]] أو [[no-store]] مش بيتحفظ (درس proxy_cache_bypass).`,
            when: R`endpoints للقراية بس والرد واحد لكل الزوار: قايمة منتجات، مقالات، إعدادات عامة، sitemap. حتى ١٠ ثواني بتفرق جامد تحت الضغط (اسمها microcaching).`,
            mistakes: R`تكاش صفحات فيها بيانات يوزر (درس proxy_cache_bypass). وتنسى [[X-Cache-Status]] فمتعرفش الكاش شغال ولا لأ. وتحط [[proxy_cache_valid]] طويلة من غير طريقة تمسح بيها (Nginx المجاني مفيهوش purge جاهز).`
          },
          teach: R`## الفكرة: Nginx يفتكر الرد بدل ما يسأل كل مرة

جربت المثال ده بـ [[nginx:alpine]] (nginx/1.31.6) جوه Docker، والتطبيق container تاني من [[node:24-alpine]] اسمه [[app]] على نفس الـ network. التطبيق بيستنى **ثانية كاملة** قبل ما يرد (عشان الفرق يبان)، وبيرجّع JSON فيه عدّاد [[n]] بيزيد مع كل طلب **وصله فعلًا**.

---

## ١. [[proxy_cache_path ...]]

السطر ده بيتكتب بره [[server]] (ملفات [[conf.d/*.conf]] بتتقرا جوه [[http]] أصلًا، فحطه أول الملف).

| الحتة | معناها |
|---|---|
| [[/var/cache/nginx/api]] | الفولدر اللي الردود هتتحفظ فيه كملفات |
| [[levels=1:2]] | قسّم الملفات على فولدرات فرعية: مستوى بحرف واحد وتحته مستوى بحرفين، عشان ميبقاش فيه مليون ملف في فولدر واحد |
| [[keys_zone=api:10m]] | منطقة في الرام اسمها [[api]] حجمها ١٠ ميجا فيها المفاتيح وبياناتها. الميجا بتشيل حوالي ٨ آلاف مفتاح |
| [[max_size=1g]] | لو الكاش عدّى ١ جيجا على الديسك، Nginx يمسح الأقدم استخدامًا |
| [[inactive=60m]] | أي رد محدش طلبه ٦٠ دقيقة يتمسح، حتى لو لسه صالح |
| [[use_temp_path=off]] | اكتب الملف في مكانه على طول بدل ما يتكتب في فولدر مؤقت ويتنقل |

## ٢. جوه [[location /api/]]

- [[proxy_cache api;]]: استخدم الكاش اللي اسمه api.
- [[proxy_cache_valid 200 10s;]]: الردود الـ 200 صالحة ١٠ ثواني. أي status مش مكتوب هنا (زي 500) **مش بيتحفظ**.
- [[proxy_cache_key $scheme$host$request_uri;]]: المفتاح = البروتوكول + الدومين + المسار بالـ query string. يعني [[/api/products]] و [[/api/products?page=2]] مفتاحين مختلفين.
- [[add_header X-Cache-Status $upstream_cache_status always;]]: رجّع في كل رد header بيقول الكاش عمل إيه. [[always]] يعني حتى مع ردود الأخطاء.

---

## ٣. التجربة

٣ طلبات ورا بعض، بطبع الـ status والوقت والـ header والـ body:

~~~text الناتج
200 1.015373s X-Cache-Status: MISS
{"path":"/api/products","n":1,"at":"18:38:58"}
200 0.000492s X-Cache-Status: HIT
{"path":"/api/products","n":1,"at":"18:38:58"}
200 0.000413s X-Cache-Status: HIT
{"path":"/api/products","n":1,"at":"18:38:58"}
~~~

- الأول **MISS**: Nginx ملقاش حاجة، سأل التطبيق، واستنى ثانية.
- التاني والتالت **HIT**: نص ملّي ثانية، و [[n]] لسه 1 و [[at]] نفس الوقت. يعني التطبيق ماشافهمش خالص.

استنيت ١١ ثانية وبعت تاني، وبعدين جربت [[?page=2]]:

~~~text الناتج
X-Cache-Status: EXPIRED
{"path":"/api/products","n":2,"at":"18:39:10"}
1.003390
X-Cache-Status: MISS        (لـ /api/products?page=2)
~~~

[[EXPIRED]] = كان موجود بس الـ ١٠ ثواني خلصوا، فسأل التطبيق تاني ([[n]] بقى 2) وأخد ثانية. و [[page=2]] مفتاح جديد فـ MISS.

---

## ٤. الكاش على الديسك شكله إيه

~~~text find /var/cache/nginx/api -type f
/var/cache/nginx/api/5/6d/be85adb656c14f3c86e8639ec6b496d5
/var/cache/nginx/api/8/8a/579767315462aab5457c04136516c8a8
~~~

اسم الملف هو **MD5** للمفتاح. اتأكدت:

~~~text الناتج
$ grep -a "^KEY" /var/cache/nginx/api/8/8a/5797...c8a8
KEY: http127.0.0.1/api/products
$ echo -n "http127.0.0.1/api/products" | md5sum
579767315462aab5457c04136516c8a8  -
~~~

والفولدرات من آخر الاسم: آخر حرف [[8]] هو المستوى الأول، والحرفين اللي قبله [[8a]] هو التاني. ده [[levels=1:2]].

> Nginx المجاني مفيهوش أمر يمسح رد واحد من الكاش (الـ purge في النسخة المدفوعة). عشان كده الكاش القصير (ثواني لدقايق) هو الآمن. ولو لازم تمسح كله: امسح محتوى الفولدر ([[rm -rf /var/cache/nginx/api/*]]) وNginx بيكمل عادي.

---

## الخلاصة

| القيمة | معناها |
|---|---|
| [[MISS]] | مش في الكاش، اتسأل التطبيق |
| [[HIT]] | من الكاش، التطبيق مشافوش |
| [[EXPIRED]] | كان موجود ووقته خلص، اتسأل التطبيق تاني |
| [[BYPASS]] | الكاش اتخطّى عمدًا (درس proxy_cache_bypass) |
| [[STALE]] و [[UPDATING]] | رد قديم اتبعت عن قصد (درس proxy_cache_use_stale) |

- [[proxy_cache_path]] بره، و [[proxy_cache]] + [[proxy_cache_valid]] جوه الـ location.
- المفتاح بيحدد مين ياخد نفس الرد. فكّر فيه كويس.
- حط [[X-Cache-Status]] دايمًا، وإلا مش هتعرف الكاش شغال.`,
          lines: [
            "مكان الكاش على الديسك ومنطقة المفاتيح في الرام (api، ١٠ ميجا)، وأقصى حجم ١ جيجا، واللي محدش طلبه ساعة يتمسح. بيتكتب في http.",
            "بلوك الموقع.",
            "بيسمع على بورت 80.",
            "كل اللي تحت /api/.",
            "شغّل الكاش اللي اسمه api.",
            "ردود الـ 200 صالحة ١٠ ثواني.",
            "المفتاح: البروتوكول والدومين والمسار بالـ query string.",
            "header بيقول HIT أو MISS أو EXPIRED، حتى في ردود الأخطاء.",
            "التطبيق اللي بنكاش ردوده.",
            "قفلة الـ location.",
            "قفلة الـ server."
          ],
          sol: R`أول طلب [[MISS]] وأخد حوالي ثانية (وقت التطبيق). التاني والتالت [[HIT]] في أقل من ملّي ثانية، والـ body فيه نفس [[n]] ونفس [[at]]: يعني التطبيق مشافهمش. بعد ١١ ثانية [[EXPIRED]] وثانية تاني، و [[n]] زاد. و [[?page=2]] أول مرة [[MISS]] لأن الـ query string جزء من المفتاح.

لو كله MISS دايمًا: يا إما التطبيق بيرجّع [[Set-Cookie]] أو [[Cache-Control: private]] أو [[no-store]] (Nginx بيحترمهم ومش بيحفظ)، يا إما الـ status مش 200 ومش مكتوب في [[proxy_cache_valid]]. شوف الـ headers بـ [[curl -sI]].`
        },
        {
          cmd: "proxy_cache_use_stale",
          title: "الكاش يشيل الموقع لما التطبيق يقع أو يزحم",
          desc: R`[[proxy_cache_use_stale]] بيخلي Nginx يرجّع آخر رد كان عنده (حتى لو وقته خلص) لما التطبيق واقع أو بيتحدّث. و [[proxy_cache_lock]] بيخلي طلب واحد بس يروح للتطبيق لما المفتاح مش موجود، والباقي يستنوه، بدل ما ١٠٠ طلب يضربوا التطبيق في نفس اللحظة.`,
          example: R`location /api/ {
    proxy_cache api;
    proxy_cache_valid 200 10s;
    proxy_cache_lock on;
    proxy_cache_use_stale error timeout updating http_500 http_502 http_503 http_504;
    proxy_cache_background_update on;
    add_header X-Cache-Status $upstream_cache_status always;
    proxy_pass http://app:3000;
}`,
          flag: "script",
          try: R`ابعت ١٠ طلبات في نفس اللحظة لمفتاح جديد ([[for i in $(seq 10); do curl -s -o /dev/null -w "%header{x-cache-status}\n" http://127.0.0.1/api/stats & done; wait]]) وعدّ كام طلب وصل التطبيق في لوجه، مرة من غير [[proxy_cache_lock]] ومرة بيه. وبعدين وقّف التطبيق واستنى الكاش يخلص واطلب تاني.`,
          deep: {
            why: R`مشكلتين بيحصلوا للكاش تحت الضغط. الأولى: الكاش يخلص وقته، وفي نفس الثانية ٥٠٠ طلب يلاقوه منتهي فيروحوا كلهم للتطبيق (اسمها cache stampede أو thundering herd)، والتطبيق يقع. التانية: التطبيق يقع ٣٠ ثانية في deploy، والزوار يشوفوا 502 مع إن عندك رد كويس من دقيقة.`,
            how: R`[[proxy_cache_lock on]]: لو المفتاح مش في الكاش، أول طلب بس يروح للتطبيق، والباقي يستنوه. Nginx بيبص كل نص ثانية هل الرد وصل، فالمستنيين بياخدوا لحد نص ثانية زيادة. (والانتظار حده [[proxy_cache_lock_timeout]]، افتراضيًا ٥ ثواني، وبعدها بيروحوا للتطبيق.)

[[proxy_cache_use_stale]]: امتى مسموح ترجع رد قديم. [[error]] و [[timeout]] و [[http_502]]... لما التطبيق مش بيرد أو بيرد بخطأ. و [[updating]] لما فيه طلب تاني بيجيب النسخة الجديدة دلوقتي.

[[proxy_cache_background_update on]]: أول طلب بعد ما الوقت يخلص ياخد القديم فورًا، و Nginx يجيب الجديد في الخلفية (subrequest). محدش بيستنى.`,
            when: R`أي كاش على endpoint عليه ضغط. و [[use_stale error timeout]] حماية رخيصة وقت الـ deploy أو لما القاعدة تقع لحظة.`,
            mistakes: R`تفتكر إن [[use_stale]] بيرجّع حاجة لو الكاش فاضي: لأ، لو المفتاح عمره ما اتحفظ هتاخد 502 عادي. وتنسى إن [[inactive]] في [[proxy_cache_path]] بيمسح الرد القديم خالص، فالـ stale بيفضل متاح بس لحد ما يعدّي الوقت ده من غير طلبات.`
          },
          teach: R`## الفكرة: رد قديم أحسن من 502، وطلب واحد أحسن من ١٠٠

نفس المعمل بتاع درس [[proxy_cache]] (nginx/1.31.6 والتطبيق اللي بيستنى ثانية وبيعد الطلبات في [[n]]). عملت location تاني بالإعدادات بتاعة المثال، عشان أقارن نفس الطلب مع وبدون.

---

## ١. [[proxy_cache_lock on;]]: الزحمة على مفتاح جديد

### من غيره

١٠ طلبات في نفس اللحظة لمفتاح جديد. [[&]] في آخر الأمر بيشغّله في الخلفية فالعشرة بيطلعوا مع بعض، و [[wait]] بيستناهم:

~~~bash
for i in $(seq 10); do curl -s -o /dev/null -w "%{http_code} %header{x-cache-status}\n" http://127.0.0.1/api/stats & done; wait
docker logs app 2>&1 | grep -c "GET /api/stats"
~~~

~~~text الناتج
200 MISS   (x10)
10
~~~

العشرة MISS، والتطبيق استقبل **١٠ طلبات**. تخيل ده ٥٠٠ طلب على endpoint تقيل.

### معاه

~~~text الناتج
200 MISS 1.002875
200 HIT 1.501492
200 HIT 1.501750
... (8 كمان HIT حوالي 1.50)
1
~~~

التطبيق استقبل **طلب واحد**. الباقيين HIT بس كل واحد أخد ١.٥ ثانية مش ١: Nginx بيبص على القفل كل ٥٠٠ ملّي ثانية، فبيلاحظ إن الرد وصل في أول بصّة بعد الثانية، يعني عند ١.٥. ده التمن، وهو أرخص بكتير من إن التطبيق يقع.

---

## ٢. [[updating]] و [[proxy_cache_background_update on;]]: محدش يستنى التحديث

استنيت الكاش يخلص (١١ ثانية) وبعت ٣ طلبات ورا بعض، وبعد ثانية واحد كمان:

~~~text الناتج
{"path":"/api/stats2","n":11,"at":"18:39:56"}  STALE 0.000334
{"path":"/api/stats2","n":11,"at":"18:39:56"}  UPDATING 0.000312
{"path":"/api/stats2","n":11,"at":"18:39:56"}  UPDATING 0.000300
{"path":"/api/stats2","n":12,"at":"18:40:16"}  HIT 0.000426
~~~

| الطلب | حصل إيه |
|---|---|
| الأول [[STALE]] | الرد القديم في ثلث ملّي ثانية، و Nginx بعت طلب للتطبيق **في الخلفية** |
| التاني والتالت [[UPDATING]] | التحديث لسه شغال، فخدوا القديم برضه |
| الرابع [[HIT]] | التحديث خلص: [[n]] بقى 12 و [[at]] جديد |

من غير [[background_update]] كان أول طلب هيستنى الثانية بتاعة التطبيق.

---

## ٣. [[error timeout http_5xx]]: التطبيق واقع

خزّنت مفتاحين، واحد في location عادي وواحد في location المثال، ووقفت التطبيق (البورت بقى مقفول)، واستنيت ١١ ثانية:

~~~text الناتج
/api/     502 EXPIRED 0.000504
{"path":"/api/news","n":2,"at":"18:44:36"}
/locked/  200 STALE   0.000406
~~~

العادي رجّع **502** مع إن عنده الرد. والتاني رجّع آخر رد بـ **200** و [[STALE]]. وفي error.log:

~~~text error.log
connect() failed (111: Connection refused) while connecting to upstream, ... subrequest: "/locked/news", upstream: "http://172.18.0.2:3000/api/news"
~~~

[[subrequest]] ده التحديث اللي في الخلفية بيحاول ويفشل. الزائر ماحسش بحاجة.

> لو المفتاح عمره ما اتحفظ قبل كده، مفيش حاجة قديمة يرجّعها، فهتاخد 502 عادي. الـ stale بيحمي الصفحات اللي اتطلبت قبل كده بس.

---

## الخلاصة

| الإعداد | بيحل إيه |
|---|---|
| [[proxy_cache_lock on]] | ١٠٠ طلب على مفتاح جديد = طلب واحد للتطبيق (والباقي يستنوا لحد نص ثانية زيادة) |
| [[use_stale updating]] + [[background_update on]] | محدش يستنى التحديث، كله ياخد القديم لحد ما الجديد يوصل |
| [[use_stale error timeout http_502 ...]] | التطبيق واقع؟ رجّع آخر رد بدل 502 |`,
          lines: [
            "كل اللي تحت /api/.",
            "استخدم الكاش اللي اسمه api (متعرّف بـ proxy_cache_path في http).",
            "ردود الـ 200 صالحة ١٠ ثواني.",
            "لو المفتاح مش موجود، طلب واحد بس يروح للتطبيق والباقي يستنوه.",
            "رجّع الرد القديم لو التطبيق فشل أو اتأخر أو رجّع 5xx، أو لو فيه تحديث شغال.",
            "أول طلب بعد انتهاء الوقت ياخد القديم فورًا، والتحديث في الخلفية.",
            "header بيقول HIT أو STALE أو UPDATING.",
            "التطبيق.",
            "قفلة."
          ],
          sol: R`من غير [[proxy_cache_lock]]: العشر طلبات MISS والتطبيق سجّل ١٠ طلبات. بيه: واحد MISS وتسعة HIT، والتطبيق سجّل طلب واحد، بس الـ HIT أخدوا حوالي ١.٥ ثانية (Nginx بيبص على القفل كل نص ثانية).

ولما وقفت التطبيق واستنيت الكاش يخلص: الـ location اللي فيه [[proxy_cache_use_stale]] رجّع 200 و [[X-Cache-Status: STALE]] بآخر body، واللي من غيره رجّع 502. ولو طلبت مسار عمره ما اتطلب قبل كده هتاخد 502 في الاتنين، لأن مفيش نسخة قديمة.`
        },
        {
          cmd: "proxy_cache_bypass",
          title: "متكاش صفحة يوزر وتديها لغيره",
          desc: R`Nginx افتراضيًا بيتجاهل الـ cookie بتاعة الطلب: لو التطبيق رجّع صفحة فيها بيانات يوزر من غير header يمنع الكاش، اليوزر اللي بعده هياخدها. [[proxy_cache_bypass]] و [[proxy_no_cache]] بيخلوا أي طلب فيه session أو Authorization يعدّي على التطبيق ومايتحفظش.`,
          example: R`location /api/ {
    proxy_cache api;
    proxy_cache_valid 200 10m;
    proxy_cache_key $scheme$host$request_uri;
    proxy_cache_bypass $cookie_sid $http_authorization;
    proxy_no_cache     $cookie_sid $http_authorization;
    add_header X-Cache-Status $upstream_cache_status always;
    proxy_pass http://app:3000;
}`,
          flag: "script",
          try: R`من غير سطري bypass و no_cache: اطلب [[/api/dashboard]] بـ [[-H "Cookie: sid=ali"]] وبعدين بـ [[-H "Cookie: sid=mona"]]، وبص على اسم اليوزر في الرد. وبعدين ضيف السطرين وكرر.`,
          deep: {
            why: R`أخطر غلطة في الكاش: صفحة «حسابي» بتاعة يوزر تتحفظ وتتبعت للي بعده. ده تسريب بيانات حقيقي حصل لمواقع كبيرة. والسبب إن المفتاح الافتراضي مفيهوش الـ cookie، فالطلبين ليهم نفس المفتاح.`,
            how: R`Nginx **مش بيحفظ** الرد لو التطبيق قال كده: [[Set-Cookie]] في الرد، أو [[Cache-Control: private]] أو [[no-cache]] أو [[no-store]]. بس لو التطبيق نسي الـ header، Nginx مايعرفش إن الصفحة شخصية.

[[proxy_cache_bypass]]: لو أي متغير من اللي بعده مش فاضي ومش 0، متقراش من الكاش (روح للتطبيق). [[proxy_no_cache]]: نفس الشرط، ومتحفظش الرد. محتاج الاتنين: الأول لوحده بيخلي رد اليوزر يتحفظ ويتبعت للزوار، والتاني لوحده بيخلي اليوزر ياخد نسخة الزوار.

[[$cookie_sid]]: قيمة الـ cookie اللي اسمها sid (غيّر الاسم لاسم الـ session cookie عندك). [[$http_authorization]]: الـ header اللي فيه الـ token.`,
            when: R`أي كاش قدام تطبيق فيه تسجيل دخول. والأحسن كمان إن التطبيق يرجّع [[Cache-Control: private]] على كل رد شخصي، كحماية تانية.`,
            mistakes: R`[[proxy_ignore_headers Set-Cookie Cache-Control]] عشان «الكاش مش شغال»: كده بتلغي الحماية الوحيدة. وتحط [[$cookie_sid]] في المفتاح بدل الـ bypass: هيشتغل، بس كل يوزر هيبقى ليه نسخة على الديسك، والكاش هيتملي على الفاضي.`
          },
          teach: R`## الفكرة: المفتاح مفيهوش مين اللي طالب

عدّلت التطبيق في المعمل (nginx/1.31.6) يرجّع اسم اليوزر من الـ cookie اللي اسمها [[sid]] في حقل [[user]]، من غير أي header يمنع الكاش. وعملت location «ساذج» فيه كاش من غير السطرين، وجنبه location المثال.

---

## ١. المشكلة

~~~text الناتج (الكاش الساذج)
$ curl -s -H "Cookie: sid=ali"  http://127.0.0.1/naive/dashboard
{"path":"/api/dashboard","user":"ali","n":1,"at":"18:46:21"}  MISS
$ curl -s -H "Cookie: sid=mona" http://127.0.0.1/naive/dashboard
{"path":"/api/dashboard","user":"ali","n":1,"at":"18:46:21"}  HIT
$ curl -s http://127.0.0.1/naive/dashboard
{"path":"/api/dashboard","user":"ali","n":1,"at":"18:46:21"}  HIT
~~~

**mona شافت dashboard بتاع ali**، والزائر من غير تسجيل شافه كمان. Nginx شايف ٣ طلبات لنفس المفتاح.

وجربت كمان إن الطلب نفسه مالوش كلمة: [[curl -H "Cache-Control: no-cache"]] رجع **HIT**. Nginx بيتجاهل headers الكاش اللي جاية من الزائر.

---

## ٢. اللي Nginx بيعمله لوحده صح

~~~text الناتج
/api/me      (التطبيق بيرجّع Cache-Control: private)     MISS  MISS
/api/login   (التطبيق بيرجّع Set-Cookie: sid=abc123)     MISS  MISS
~~~

الاتنين MISS في كل مرة: Nginx مش بيحفظ رد فيه [[Set-Cookie]] أو [[private]]. يعني لو التطبيق بيقول، Nginx بيسمع. المشكلة في الصفحات اللي التطبيق نسي يقول عليها.

---

## ٣. السطرين

### [[proxy_cache_bypass $cookie_sid $http_authorization;]]

- [[$cookie_sid]]: Nginx بيعمل متغير لكل cookie: [[$cookie_]] + اسمها.
- [[$http_authorization]]: وبيعمل متغير لكل header: [[$http_]] + اسمه بحروف صغيرة و [[_]] مكان [[-]].
- المعنى: لو أي واحد فيهم ليه قيمة، **متقراش من الكاش**.

### [[proxy_no_cache $cookie_sid $http_authorization;]]

نفس الشرط، والمعنى: **متحفظش الرد** اللي جاي.

~~~text الناتج (بالسطرين)
Cookie: sid=ali    {"user":"ali","n":2}   BYPASS
Cookie: sid=mona   {"user":"mona","n":3}  BYPASS
(من غير cookie)     {"user":null,"n":4}    MISS
(من غير cookie)     {"user":null,"n":4}    HIT
Authorization: Bearer abc                 BYPASS
Cookie: theme=dark                        HIT
~~~

كل يوزر داخل شاف بياناته ([[BYPASS]] = الكاش اتخطّى عمدًا)، والزوار بس اللي اتكاشوا. والـ cookie التانية ([[theme]]) مش فارقة، لأن الشرط على [[sid]] بس.

### ليه الاتنين مع بعض؟

| اللي موجود | بيحصل إيه |
|---|---|
| [[bypass]] بس | ali بيعدّي على التطبيق، بس رده بيتحفظ، فالزائر اللي بعده ياخد صفحة ali |
| [[no_cache]] بس | رد ali مش بيتحفظ، بس ali نفسه ممكن ياخد نسخة الزوار من الكاش |
| الاتنين | ali دايمًا من التطبيق ومش بيتحفظ |

---

## ٤. تفريغ الكاش

الكاش بتاع المعمل فضل موجود بعد ريستارت Nginx (هو ملفات على الديسك)، فالتجربة الأولى ادتني ردود قديمة. اتأكد تفضيه وانت بتجرب: [[rm -rf /var/cache/nginx/api/*]].

---

## الخلاصة

- Nginx بيحترم [[Set-Cookie]] و [[Cache-Control: private/no-store]] اللي **من التطبيق**، وبيتجاهل الـ cookie و headers الكاش اللي **من الزائر**.
- [[proxy_cache_bypass]] = متقراش من الكاش، [[proxy_no_cache]] = متحفظش. استخدمهم مع بعض.
- الحماية التانية في الكود: [[Cache-Control: private]] على أي رد فيه بيانات يوزر.`,
          lines: [
            "كل اللي تحت /api/.",
            "استخدم الكاش اللي اسمه api.",
            "ردود الـ 200 صالحة ١٠ دقايق.",
            "المفتاح: البروتوكول والدومين والمسار بالـ query string. مفيهوش الـ cookie.",
            "لو الطلب فيه cookie اسمها sid أو header Authorization: روح للتطبيق ومتقراش من الكاش.",
            "ونفس الشرط: متحفظش الرد.",
            "header بيقول HIT أو MISS أو BYPASS.",
            "التطبيق.",
            "قفلة."
          ],
          sol: R`من غير السطرين: ali أخد [[MISS]] و [[user: ali]]، و mona أخدت [[HIT]] و [[user: ali]]، يعني شافت بيانات ali. بالسطرين: ali و mona [[BYPASS]] وكل واحد شاف اسمه، والطلب من غير cookie أخد [[MISS]] أول مرة و [[HIT]] بعدها.

لو حطيت [[proxy_cache_bypass]] من غير [[proxy_no_cache]]: رد ali بيتحفظ، والطلب الجاي من غير cookie هياخد صفحة ali. جربها وشوف [[user]] في الرد.`
        },
        {
          cmd: "least_conn",
          title: "توزيع الطلبات على كذا نسخة",
          desc: R`لما يبقى عندك كذا نسخة من التطبيق في [[upstream]]، Nginx بيوزّع بالدور (round robin) افتراضيًا. [[least_conn]] بيبعت للنسخة اللي عندها أقل طلبات شغالة، و [[weight]] بيدي نسخة نصيب أكبر، و [[ip_hash]] و [[hash]] بيثبتوا الزائر على نسخة واحدة. و [[zone]] لازم عشان الـ workers يشوفوا نفس العدّاد.`,
          example: R`upstream api {
    zone api 64k;
    least_conn;
    server app-a:3000;
    server app-b:3000;
    server app-c:3000;
}
# Other methods (one per upstream):
#   nothing                       round robin (default)
#   server app-a:3000 weight=3;   app-a gets 3x the requests
#   ip_hash;                      same client IP -> same server
#   hash $cookie_sid consistent;  same session -> same server
server {
    listen 80;
    location /api/ { proxy_pass http://api; }
}`,
          flag: "script",
          try: R`شغّل ٣ نسخ بترجّع اسمها، وابعت ١٠ طلبات ورا بعض بكل طريقة واكتب مين رد. وبعدين خلي نسخة منهم بطيئة (٣ ثواني) وابعت ١٢ طلب متداخلين مرة بـ round robin ومرة بـ least_conn، وقارن متوسط الوقت.`,
          deep: {
            why: R`نسخة واحدة من التطبيق بتشتغل على نواة واحدة (Node مثلًا)، أو بتقع فالموقع كله يقع. كذا نسخة ورا Nginx = استخدام كل الأنوية، و deploy من غير توقف. والسؤال: الطلب يروح لمين؟`,
            how: R`round robin (من غير ما تكتب حاجة): بالدور a ثم b ثم c. مناسب لو كل الطلبات شبه بعض.

[[least_conn]]: للنسخة اللي عندها أقل اتصالات مفتوحة دلوقتي. لو فيه طلبات تقيلة (تقرير، رفع ملف)، النسخة المشغولة متاخدش أكتر.

[[weight=3]]: نصيب أكبر لسيرفر أقوى. [[ip_hash]]: نفس الـ IP دايمًا لنفس النسخة (لو الـ session متخزنة في رام التطبيق). [[hash $cookie_sid consistent]]: نفس الفكرة بالـ session بدل الـ IP، و [[consistent]] معناها لو نسخة اتشالت، أغلب الزوار يفضلوا على نسختهم.

[[zone api 64k]]: Nginx فيه worker لكل نواة، وكل worker من غير zone ليه عدّاد لوحده. بالـ zone العدّاد في ذاكرة مشتركة.`,
            when: R`أي تطبيق بأكتر من نسخة (pm2 cluster، أو كذا container، أو كذا سيرفر). [[least_conn]] اختيار كويس افتراضي للـ APIs.`,
            mistakes: R`[[ip_hash]] وكل الزوار ورا Cloudflare: كلهم جايين من كام IP فيروحوا لنسخة واحدة. ونسيان [[zone]]، فالتوزيع يطلع غريب بعد كل reload (الكل على أول سيرفر). والحل الحقيقي للـ sessions: خزّنها في Redis أو القاعدة بدل التثبيت.`
          },
          teach: R`## الفكرة: مين ياخد الطلب الجاي؟

المعمل: nginx/1.31.6 و ٣ containers من نفس التطبيق اسمهم [[app-a]] و [[app-b]] و [[app-c]] على نفس الـ network، وكل واحد بيرجّع اسمه في الرد. وعملت upstream لكل طريقة، وطلبت ١٠ مرات ورا بعض.

---

## ١. التوزيع بكل طريقة

~~~text الناتج (مين رد على كل طلب)
round robin:  a b c a b c a b c a
weight=3 (a): a b a c a a b a c a
ip_hash:      c c c c c c c c c c
hash sid:     ali=a mona=c sara=c ali=a mona=c sara=c
~~~

| الطريقة | اللي حصل |
|---|---|
| round robin | بالدور بالظبط |
| [[weight=3]] على a | a أخد ٦ من ١٠ (٣ من كل ٥)، و b و c اتنين اتنين |
| [[ip_hash]] | كل الطلبات من نفس الـ IP (127.0.0.1) راحت لـ c |
| [[hash $cookie_sid consistent]] | كل اسم ثابت على نسخة: ali دايمًا a، و mona دايمًا c |

لاحظ إن الـ hash مش «عادل»: mona و sara وقعوا على نفس النسخة. مع آلاف الزوار بيتوزعوا قريب من التساوي.

---

## ٢. [[least_conn]]: لما نسخة تبقى بطيئة

خليت [[app-a]] يرد في ٣ ثواني والتانيين في ٥٠ ملّي ثانية (زي نسخة واقعة في GC أو شغالة على تقرير تقيل). بعت ١٢ طلب، كل واحد بعد اللي قبله بعُشر ثانية من غير ما أستنى الرد:

~~~text الناتج
rr: b c a b c a b c a b c a   avg 1.03s, slow 4
lc: c b c a b c b c b c b c   avg 0.30s, slow 1
~~~

- **round robin** بعت لـ a كل تالت طلب مهما كان مشغول: ٤ طلبات خدوا ٣ ثواني.
- **least_conn** بعت لـ a مرة، ولما لقاه لسه شغال (عنده اتصال مفتوح) بقى يبعت للتانيين. طلب واحد بس بطيء، والمتوسط نزل من ١ ثانية لـ ٠.٣.

---

## ٣. [[zone api 64k;]]: الفخ اللي محدش بيقولك عليه

قبل ما أضيف zone، عملت ريستارت لـ Nginx وطلبت ٩ مرات ورا بعض:

~~~text الناتج
a a a a a a a a a
~~~

كله راح لـ a! السبب: [[worker_processes auto]] في nginx.conf، والجهاز فيه ١٦ نواة، فيه ١٦ worker، وكل طلب جديد بيمسكه worker مختلف، وكل worker ليه عدّاد round robin لوحده بيبدأ من a. ضفت [[zone rr 64k;]] (ذاكرة مشتركة بين الـ workers ٦٤ كيلو) وريستارت:

~~~text الناتج
a b c a b c a b c
~~~

نفس المشكلة بتبوّظ [[least_conn]] (كل worker شايف اتصالاته هو بس) و [[max_fails]]. حط [[zone]] في أي upstream فيه أكتر من سيرفر.

---

## ٤. [[location /api/ { proxy_pass http://api; }]]

[[http://api]] هنا اسم الـ upstream مش دومين. Nginx بيدوّر الأول على upstream بالاسم ده.

---

## الخلاصة

| الطريقة | امتى |
|---|---|
| round robin | النسخ زي بعض والطلبات خفيفة |
| [[least_conn]] | فيه طلبات تقيلة أو نسخة ممكن تتزحم. اختيار كويس للـ API |
| [[weight]] | سيرفرات مختلفة القوة |
| [[ip_hash]] و [[hash ... consistent]] | محتاج الزائر يفضل على نفس النسخة (websocket، أو session في الرام) |
| [[zone]] | دايمًا، عشان العدّاد يبقى واحد لكل الـ workers |`,
          lines: [
            "مجموعة سيرفرات اسمها api.",
            "ذاكرة مشتركة ٦٤ كيلو عشان كل الـ workers يشوفوا نفس العدّادات.",
            "ابعت للنسخة اللي عندها أقل اتصالات مفتوحة.",
            "النسخة الأولى.",
            "التانية.",
            "التالتة.",
            "قفلة الـ upstream.",
            "بلوك الموقع.",
            "بيسمع على 80.",
            "كل اللي تحت /api/ يروح لمجموعة api (اسم الـ upstream مش دومين).",
            "قفلة."
          ],
          sol: R`ورا بعض: round robin [[a b c a b c...]]، و [[weight=3]] على a بيدّيه حوالي ٦ من ١٠، و [[ip_hash]] كله على نسخة واحدة لأن الـ IP واحد، و [[hash $cookie_sid]] كل اسم ثابت على نسخة.

ومع نسخة بطيئة (٣ ثواني): round robin طلّع ٤ طلبات بطيئة من ١٢ ومتوسط ١.٠٣ ثانية، و least_conn طلّع واحد بس ومتوسط ٠.٣٠.

ولو لقيت كل الطلبات رايحة لأول سيرفر بعد reload: ناقصك [[zone]]، وكل worker بيبدأ العد من الأول لوحده.`
        },
        {
          cmd: "proxy_next_upstream",
          title: "نسخة واقعة؟ جرّب اللي بعدها",
          desc: R`لو النسخة اللي اتبعتلها الطلب فشلت أو اتأخرت، [[proxy_next_upstream]] بيخلي Nginx يجرّب النسخة اللي بعدها والزائر مايحسش. و [[max_fails]] و [[fail_timeout]] بيشيلوا النسخة الواقعة من الدور شوية. بس Nginx مش بيعيد POST اتبعت فعلًا، عشان ميتنفذش مرتين.`,
          example: R`log_format up '$request -> $status upstream=[$upstream_addr] statuses=[$upstream_status] t=$request_time';

upstream api {
    zone api 64k;
    server app-a:3000 max_fails=2 fail_timeout=30s;
    server app-b:3000 max_fails=2 fail_timeout=30s;
    server app-c:3000 max_fails=2 fail_timeout=30s;
}

server {
    listen 80;
    access_log /var/log/nginx/up.log up;
    location /api/ {
        proxy_pass http://api;
        proxy_connect_timeout 2s;
        proxy_read_timeout 2s;
        proxy_next_upstream error timeout http_502 http_503;
        proxy_next_upstream_tries 2;
        add_header X-Upstream $upstream_addr always;
    }
}`,
          flag: "script",
          try: R`خلي نسخة من التلاتة متعلقة (بترد بعد ١٠ ثواني) وابعت ٣ GET و ٣ POST، وبص على الـ status والوقت و [[up.log]]. وبعدين ابعت ٦ GET كمان وشوف [[X-Upstream]].`,
          deep: {
            why: R`نسخة من التلاتة وقعت أو علّقت. من غير إعادة محاولة، كل تالت زائر هياخد 502 أو 504. Nginx يقدر يغطي ده لوحده: يجرب نسخة تانية، ويبطّل يبعت للواقعة شوية.`,
            how: R`[[proxy_next_upstream error timeout http_502 http_503]]: امتى تجرب اللي بعدها. الافتراضي [[error timeout]] بس. [[http_502]] و [[http_503]] لو التطبيق نفسه رجّعهم (زي نسخة بتقفل).

[[proxy_next_upstream_tries 2]]: أقصى عدد محاولات للطلب الواحد. من غيره Nginx ممكن يلف على كل النسخ، والطلب ياخد timeout × عدد النسخ.

[[max_fails=2 fail_timeout=30s]]: لو النسخة فشلت مرتين جوه ٣٠ ثانية، متتبعتلهاش طلبات ٣٠ ثانية. ده «passive health check»: بيتعلم من الطلبات الحقيقية. (الـ health check اللي بيسأل لوحده كل شوية في Nginx Plus المدفوع بس.)

الطلبات اللي مش idempotent (POST و PATCH و LOCK) مش بتتعاد لو كانت اتبعتت للتطبيق فعلًا، لأن ممكن تكون اتنفذت (طلب دفع اتعمل مرتين!). لو مفيش اتصال أصلًا (connection refused) بتتعاد عادي لأن التطبيق مشافهاش.`,
            when: R`أي upstream فيه أكتر من نسخة. ومع blue-green: درس «blue-green» في تاب Nginx بيستخدم [[backup]] للنسخة الاحتياطية.`,
            mistakes: R`[[proxy_read_timeout]] قصير على endpoint بطبيعته طويل (تقرير): Nginx يحسبه فشل ويعيد الطلب على نسخة تانية، والتقرير يتعمل مرتين. وإضافة [[non_idempotent]] لـ [[proxy_next_upstream]] من غير ما تكون متأكد إن الـ POST آمن يتكرر.`
          },
          teach: R`## الفكرة: الزائر مايحسش إن نسخة واقعة

المعمل: nginx/1.31.6 و ٣ نسخ من التطبيق. [[app-a]] و [[app-c]] بيردوا في ٥٠ ملّي ثانية، و [[app-b]] **متعلق**: بيستنى ١٠ ثواني قبل ما يرد (زي نسخة قافلة على القاعدة). و IPs النسخ: a = 172.18.0.4، و b = 172.18.0.5، و c = 172.18.0.6.

---

## ١. [[log_format up '...']]: لوج يوريك المحاولات

[[$upstream_addr]] فيه كل نسخة اتجربت للطلب، مفصولين بفاصلة. و [[$upstream_status]] الرد من كل واحدة. و [[$request_time]] الوقت الكلي. و [[access_log /var/log/nginx/up.log up;]] جوه الـ server بيستخدم الشكل ده.

## ٢. الـ timeouts

- [[proxy_connect_timeout 2s;]]: لو النسخة مش بترد على الاتصال نفسه في ثانيتين، فشل.
- [[proxy_read_timeout 2s;]]: لو اتصلنا ومفيش رد في ثانيتين، فشل. ده اللي هيمسك b.

## ٣. ٣ GET و ٣ POST

~~~text الناتج
GET 200 0.057086s
GET 200 2.059787s
GET 200 0.052154s
POST 200 0.052504s
POST 504 2.002785s
POST 200 0.051791s
~~~

~~~text up.log
GET /api/orders -> 200 upstream=[172.18.0.4:3000] statuses=[200] t=0.057
GET /api/orders -> 200 upstream=[172.18.0.5:3000, 172.18.0.6:3000] statuses=[504, 200] t=2.060
GET /api/orders -> 200 upstream=[172.18.0.6:3000] statuses=[200] t=0.052
POST /api/orders -> 200 upstream=[172.18.0.4:3000] statuses=[200] t=0.053
POST /api/orders -> 504 upstream=[172.18.0.5:3000] statuses=[504] t=2.002
POST /api/orders -> 200 upstream=[172.18.0.6:3000] statuses=[200] t=0.051
~~~

نقرا السطر التاني: الطلب راح لـ b (‎.5)، واستنى ثانيتين ([[proxy_read_timeout]])، ونسخة b اتحسبت [[504]]. Nginx راح لـ c (‎.6) وأخد 200. الزائر أخد **200** بعد ٢.٠٦ ثانية بدل 504.

والـ POST اللي وقع على b رجّع **504** ومتعادش: الطلب **اتبعت** لـ b، ويمكن b نفذه وهو بس بطيء في الرد. لو Nginx بعته لـ c كمان، الأوردر ممكن يتعمل مرتين.

> لو b كان قافل خالص (connection refused)، حتى الـ POST كان هيتعاد، لأن الطلب ماوصلش لحد.

## ٤. [[max_fails=2 fail_timeout=30s]]: شيلها من الدور

b فشلت مرتين (GET و POST) في أقل من ٣٠ ثانية. في error.log:

~~~text error.log
[warn] upstream server temporarily disabled while reading response header from upstream, ... request: "POST /api/orders HTTP/1.1"
~~~

وبعدها ٦ طلبات:

~~~text الناتج
200 0.051810s 172.18.0.4:3000
200 0.051802s 172.18.0.6:3000
200 0.051749s 172.18.0.4:3000
200 0.051871s 172.18.0.6:3000
200 0.051596s 172.18.0.4:3000
200 0.051570s 172.18.0.6:3000
~~~

b مش في الدور خالص، وكل طلب ٥٠ ملّي ثانية. بعد الـ ٣٠ ثانية Nginx هيجرب b بطلب واحد، لو نجح ترجع، لو فشل تتشال تاني.

## ٥. [[proxy_next_upstream_tries 2;]]

أقصى محاولتين للطلب. من غيره، لو نسختين متعلقين، الطلب كان هياخد ٢ + ٢ + ثانية تالتة. خلي الرقم صغير.

---

## الخلاصة

| الإعداد | بيعمل إيه |
|---|---|
| [[proxy_next_upstream error timeout http_502 http_503]] | امتى نجرب النسخة اللي بعدها |
| [[proxy_next_upstream_tries 2]] | أقصى محاولات للطلب |
| [[max_fails=2 fail_timeout=30s]] | فشلتين في ٣٠ ثانية = برّه الدور ٣٠ ثانية |
| [[$upstream_addr]] في اللوج | تشوف كل محاولة |
| POST اتبعت فعلًا | **مش بيتعاد**، والزائر ياخد الخطأ |`,
          lines: [
            "شكل لوج فيه كل النسخ اللي اتجربت وردودها والوقت (في http).",
            "مجموعة سيرفرات api.",
            "ذاكرة مشتركة عشان عدّاد الفشل يبقى واحد لكل الـ workers.",
            "نسخة a: فشلتين في ٣٠ ثانية = برّه الدور ٣٠ ثانية.",
            "نسخة b بنفس الشرط.",
            "نسخة c بنفس الشرط.",
            "قفلة الـ upstream.",
            "بلوك الموقع.",
            "بيسمع على 80.",
            "اللوج بالشكل اللي فوق.",
            "كل اللي تحت /api/.",
            "ابعت للمجموعة.",
            "ثانيتين للاتصال وإلا فشل.",
            "ثانيتين للرد وإلا فشل.",
            "لو فشل أو timeout أو 502/503 جرّب النسخة اللي بعدها.",
            "أقصى محاولتين للطلب الواحد.",
            "header بيقول مين رد (للتجربة).",
            "قفلة الـ location.",
            "قفلة الـ server."
          ],
          sol: R`الـ GET اللي وقع على النسخة المتعلقة أخد حوالي ثانيتين ورجع 200، وفي اللوج النسختين في [[$upstream_addr]] (‎.5 ثم ‎.6) والردود 504 ثم 200: اتجربت b وفشلت، ونجح على c. والـ POST اللي وقع على b رجّع 504 بعد ثانيتين ومتعادش، لأنه اتبعت لـ b فعلًا.

بعد الفشلتين: الـ ٦ طلبات راحوا لـ a و c بس (‎.4 و ‎.6) في ٥٠ ملّي ثانية، و error.log فيه [[upstream server temporarily disabled]].`
        },
        {
          cmd: "CDN بيقدّم js قديم جنب صفحة جديدة",
          title: "نشرت نسخة جديدة والصفحة بيضا عند الناس: الـ index.html جديد والـ js قديم. اعرف النسخة القديمة واقفة فين (الهارد، الاستضافة، الـ CDN، المتصفح)، وصلّح الهيدر، واعرف ليه الـ purge لوحده مش كفاية",
          learn: R`تلاقي مين بيقدّم النسخة القديمة بمقارنة نفس الملف في تلات أماكن، وتقرا [[X-Cache]] و [[ETag]] صح، وتفرّق بالقياس بين [[max-age]] و [[no-cache]] و [[no-store]]، وتصلّح بالطريقتين: اسم ثابت بـ [[no-cache]]، أو بصمة في الاسم بـ [[immutable]].`,
          out: R`[[who.sh]] بيقول [[the cdn still serves an old copy]]. وبعد البصمة في الاسم، حتى الزائر اللي الـ purge منفعش معاه بقى يشوف [[<li>lentil soup (40 min)</li>]].`,
          desc: R`موقع وصفات صغير على استضافة وقدامها CDN. نشرت v2: الصفحة بتنادي دالة جديدة [[renderRecipes]] موجودة في [[js/app.js]] الجديد. عندك شغال. عند الناس: صفحة فاضية، وفي الـ Console [[ReferenceError: renderRecipes is not defined]].
الملفات على الاستضافة سليمة. اللي حصل إن الصفحة عدّت من الـ CDN من غير حفظ، والـ [[js]] كان محفوظ من امبارح بـ [[max-age=14400]]: صفحة v2 مع كود v1.
الفحص بالترتيب:
1. الـ Console: دالة ناقصة = نسختين مختلطين، مش باج في الكود.
2. نفس الملف من الهارد، ومن الاستضافة مباشرة، ومن الـ CDN: قارن البصمة.
3. [[curl -I]] مرتين على الـ CDN: [[HIT]] و [[ETag]] قديم.
4. الهيدر اللي الاستضافة بتبعته: مين قال للـ CDN «احفظ»؟
**الحل:** ملف اسمه ثابت = [[no-cache]] (اسأل كل مرة). ملف اسمه فيه بصمة = احفظ سنة. ومسح نسخة الـ CDN (purge) للي اتحفظ خلاص.`,
          example: R`curl -sI http://127.0.0.1:8097/js/app.js
curl -s http://127.0.0.1:8097/js/app.js | head -1
curl -s http://127.0.0.1:8098/js/app.js | head -1
bash who.sh site/js/app.js http://127.0.0.1:8098/js/app.js http://127.0.0.1:8097/js/app.js
docker exec cdn-lab find /tmp/edge -type f -delete
node stamp.mjs site`,
          lines: [
            R`الهيدرات من ناحية الـ CDN (بورت 8097). شغّله مرتين: [[X-Cache: HIT]] في التانية = الرد من المخزن، محدش سأل الاستضافة.`,
            R`أول سطر من الملف اللي الزوار بياخدوه: [[// app v1]].`,
            R`نفس الملف من الاستضافة على طول (8098): [[// app v2]].`,
            R`المقارنة في سطر: بصمة الملف على الهارد، وعند الاستضافة، وعند الـ CDN، وحكم.`,
            R`الـ purge في المعمل: امسح المخزن. في الحقيقة زرار Purge cache في لوحة الـ CDN.`,
            R`الحل الدايم: اسم الملف بقى فيه بصمة محتواه، والصفحة بتشاور على الاسم الجديد.`,
          ],
          try: R`في المعمل: صلّح الهيدر على الاستضافة لـ [[no-cache]] من غير purge، واطلب الملف من الـ CDN. القديم لسه بيطلع؟ ليه؟`,
          pre: ["nginx/proxy_cache", { to: "nginx/كاش الملفات الثابتة", why: R`[[expires]] و [[immutable]] و الـ 304` }],
          teach: R`## المعمل: الاستضافة والـ CDN في nginx واحد

الـ CDN في الآخر سيرفر بيسأل استضافتك مرة ويحفظ الرد. nginx بـ [[proxy_cache]] بيعمل نفس الشغلانة. بلوكين في ملف واحد: [[8081]] الاستضافة، و [[8080]] الـ CDN. اعمل فولدر فاضي وجواه [[mkdir -p site/js]]، وحط الملفات دي فيه بأساميها.

~~~text default.conf
proxy_cache_path /tmp/edge keys_zone=edge:1m max_size=20m inactive=60m;
log_format origin '$status $request_uri inm=$http_if_none_match';

# الاستضافة: الملفات نفسها
server {
    listen 8081;
    root /site;
    access_log /tmp/origin.log origin;
    include /lab/headers.conf;
}

# الـ CDN: بيسأل الاستضافة مرة، ويحفظ الرد
server {
    listen 8080;
    access_log off;
    location / {
        proxy_pass http://127.0.0.1:8081;
        proxy_cache edge;
        add_header X-Cache $upstream_cache_status always;
    }
}
~~~

~~~text headers.conf (زي ما كان يوم المشكلة)
location / {
    add_header Cache-Control "no-cache";
}
location ~ \.js$ {
    add_header Cache-Control "max-age=14400";
}
~~~

النسخة الأولى من الموقع:

~~~html site/index.html (v1)
<!doctype html>
<title>Recipes v1</title>
<ul id="list"></ul>
<script src="js/app.js"></script>
<script>showList(["lentil soup"]);</script>
~~~

~~~js site/js/app.js (v1)
// app v1
function showList(items) { document.getElementById("list").textContent = items.join(", "); }
~~~

~~~bash
docker run -d --rm --name cdn-lab -p 127.0.0.1:8097:8080 -p 127.0.0.1:8098:8081 -v "$PWD:/lab" -v "$PWD/site:/site" -v "$PWD/default.conf:/etc/nginx/conf.d/default.conf:ro" nginx:1.27-alpine
~~~

(من Git Bash: [[MSYS_NO_PATHCONV=1]] في الأول و [[$(pwd -W)]] بدل [[$PWD]].)

وعشان نشوف زي الزائر، Chrome من غير شاشة، ولكل زائر [[profile]] (فولدر كاش لوحده):

~~~bash look.sh
#!/usr/bin/env bash
# look.sh <url> <chrome profile> : الصفحة زي ما زائر بالـ profile ده شايفها، والأخطاء اللي في الـ Console
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --user-data-dir="$(cygpath -w "$PWD/$2")" \
  --enable-logging=stderr --v=0 --dump-dom "$1" 2>&1 | grep -oE 'Uncaught [^"]*|<ul.*'
~~~

~~~text bash look.sh http://127.0.0.1:8097/ sara
<ul id="list">lentil soup</ul>
~~~

سارة فتحت الموقع يوم v1. ودلوقتي v2 اتنشر على الاستضافة:

~~~html site/index.html (v2)
<!doctype html>
<title>Recipes v2</title>
<ul id="list"></ul>
<script src="js/app.js"></script>
<script>renderRecipes([{ name: "lentil soup", minutes: 40 }]);</script>
~~~

~~~js site/js/app.js (v2)
// app v2
function renderRecipes(items) {
  document.getElementById("list").innerHTML = items.map(r => "<li>" + r.name + " (" + r.minutes + " min)</li>").join("");
}
~~~

---

## ١. العَرَض

~~~text
bash look.sh http://127.0.0.1:8097/ sara      (زارت قبل كده)
Uncaught ReferenceError: renderRecipes is not defined
<ul id="list"></ul>
bash look.sh http://127.0.0.1:8097/ omar      (أول مرة في حياته)
Uncaught ReferenceError: renderRecipes is not defined
<ul id="list"></ul>
~~~

عمر معندوش أي كاش وبرضه واقع. يبقى «امسح الكاش عندك» مش الحل: القديم واقف **قبل** المتصفح.

---

## ٢. القديم واقف فين؟

الملف بيعدّي على أربع محطات: الهارد عندك ← الاستضافة ← الـ CDN ← المتصفح. اسأل كل واحدة لوحدها:

~~~bash who.sh
#!/usr/bin/env bash
# who.sh <file on disk> <origin url> <cdn url> : النسخة القديمة واقفة فين؟
set -o pipefail
sum() { md5sum | cut -c1-8; }
disk=$(sum < "$1") || { echo "no such file on disk"; exit 2; }
origin=$(curl -fsS "$2" | sum) || { echo "origin did not answer"; exit 2; }
edge=$(curl -fsS "$3" | sum) || { echo "cdn did not answer"; exit 2; }
echo "disk $disk   origin $origin   cdn $edge"
if   [ "$disk" != "$origin" ]; then echo "the upload did not reach the host"; exit 1
elif [ "$origin" != "$edge" ]; then echo "the cdn still serves an old copy"; exit 1
else echo "same everywhere: if a visitor sees old code, it is in the visitor's browser"; fi
~~~

~~~text
disk 45b80ebd   origin 45b80ebd   cdn 1722f835
the cdn still serves an old copy
~~~

- **عنوان الاستضافة مباشرة:** في المعمل بورت تاني. في الحقيقة [[curl --resolve shop.example:443:<عنوان الاستضافة> …]] بيتخطى الـ CDN ويفضل بنفس الاسم.
- [[-f]] في curl: صفحة 404 تبقى خطأ مش «ملف مختلف». و [[pipefail]] لازم معاها: من غيره الـ pipe بيرجّع نجاح [[md5sum]]، وجرّبتها فطلّعت [[origin d41d8cd9]]، ودي بصمة **ملف فاضي**. لو شفت الرقم ده في أي مقارنة، انت بصمت على ولا حاجة.

والهيدرات بتقول ليه (الطلب التاني على كل بورت):

~~~text curl -sI, الـ CDN وبعده الاستضافة
HTTP/1.1 200 OK | ETag: "6b2d31d3-67" | Cache-Control: max-age=14400 | X-Cache: HIT
HTTP/1.1 200 OK | ETag: "6b2d31d4-a6" | Cache-Control: max-age=14400
~~~

- [[HIT]]: الرد من المخزن.
- [[ETag]] مختلف = محتوى مختلف. (في nginx: وقت التعديل والحجم بالـ hex.)
- [[max-age=14400]]: **احنا** اللي قلنا للـ CDN «احفظه ٤ ساعات من غير ما تسأل». الـ CDN بيعمل المطلوب بالظبط.

والصفحة نفسها عليها [[no-cache]] فعدّت جديدة. من هنا جه الخليط: لو الاتنين كانوا قدام، الموقع كان هيفضل v1 سليم أربع ساعات.

---

## ٣. تصليح الهيدر مبيصلّحش اللي اتحفظ

~~~text headers.conf (بعد التصليح)
location / {
    add_header Cache-Control "no-cache";
}
location ~ "\.[0-9a-f]{8}\.js$" {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
~~~

~~~bash
docker exec cdn-lab sh -c 'nginx -t && nginx -s reload'
~~~

~~~text
الاستضافة:  ETag: "6b2d31d4-a6" | Cache-Control: no-cache
الـ CDN:    ETag: "6b2d31d3-67" | Cache-Control: max-age=14400 | X-Cache: HIT
~~~

الاستضافة بقت تقول الكلام الصح، والـ CDN لسه ماسك النسخة القديمة **بالهيدر القديم**، ومش هيسأل غير لما الأربع ساعات يخلصوا. لازم purge:

~~~text
docker exec cdn-lab find /tmp/edge -type f -delete
HTTP/1.1 200 OK | ETag: "6b2d31d4-a6" | Cache-Control: no-cache | X-Cache: MISS
~~~

~~~text
bash look.sh … omar      Uncaught ReferenceError: renderRecipes is not defined
bash look.sh … mona      <li>lentil soup (40 min)</li>      (زائرة جديدة)
~~~

**عمر لسه واقع بعد الـ purge!** لما فتح أول مرة، متصفحه حفظ [[app.js]] القديم بـ [[max-age=14400]]، وهو كمان مش هيسأل لأربع ساعات. الـ purge بيمسح مخزن الـ CDN، ومفيش زرار بيمسح متصفحات الناس.

> فخ اتقابل وانا بكتب الـ regex: [[{8}]] في [[location]] من غير علامتين تنصيص بتوقّع nginx بـ [[unknown directive "8}\.js$"]]، لأن [[{]] عنده بداية بلوك. حط النمط كله بين [[" "]].

---

## ٤. الحل اللي بيوصل للكل: اسم جديد

المتصفح والـ CDN الاتنين بيحفظوا **بالعنوان**. عنوان جديد = محدش عنده نسخة قديمة منه.

~~~js stamp.mjs
// stamp.mjs <site> : ينسخ js/app.js باسم فيه بصمة محتواه، ويخلّي index.html يشاور عليه
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const site = process.argv[2];
const hash = createHash('sha256').update(readFileSync(site + '/js/app.js')).digest('hex').slice(0, 8);
const name = 'js/app.' + hash + '.js';
copyFileSync(site + '/js/app.js', site + '/' + name);
const page = readFileSync(site + '/index.html', 'utf8');
const next = page.replace(/js\/app(\.[0-9a-f]{8})?\.js/, name);
if (!next.includes(name)) throw new Error('index.html has no js/app.js');
writeFileSync(site + '/index.html', next);
console.log(name);
~~~

~~~text node stamp.mjs site
js/app.ee6b6269.js
bash look.sh … omar      <li>lentil soup (40 min)</li>
~~~

عمر اتصلح من غير ما يعمل حاجة. والهيدر للاسم ده [[immutable]] سنة، وده آمن لأن أي تعديل في الكود هيطلّع بصمة تانية يعني اسم تاني. شغّل السكربت مرتين على نفس الكود بيدّي نفس الاسم.

ترتيب الرفع مهم: **الملف الجديد الأول، و [[index.html]] آخر واحد.** لو الصفحة وصلت قبل الملف، أول زائر هياخد 404 وممكن الـ CDN يحفظه. ومتمسحش ملفات البصمة القديمة على طول: حد فاتح الصفحة من ساعة ممكن يطلبها.

لو عندك أداة build (Vite وغيره) هي بتعمل ده لوحدها. السكربت ده للمواقع اللي من غير build.

| بديل | بيحل إيه | ناقصه إيه |
|---|---|---|
| purge بس | الـ CDN | المتصفحات، وهيتكرر مع كل نشر |
| [[app.js?v=2]] | الاتنين، لو الـ CDN بيعتبر الـ query جزء من العنوان | لازم حد يفتكر يغيّر الرقم. وبعض الـ CDN بتتظبط تتجاهل الـ query |
| [[no-cache]] على كل حاجة | الاتنين، من النشرة **الجاية** | سؤال لكل ملف في كل زيارة |
| [[max-age]] صغير (دقيقة) | العطل يبقى دقيقة | لسه فيه خليط |
| بصمة في الاسم | الاتنين، ومعاها أسرع كاش | محتاج خطوة قبل الرفع |

---

## ٥. الكلمات التلاتة بالقياس

ملف لكل كلمة، وصفحة بتنادي التلاتة، ونفس الزائر فتحها مرتين (الصفحة والملفات بالأوامر كاملة في التمرين التاني). ده لوج الاستضافة:

~~~text headers.conf (للتجربة دي)
location / {
    add_header Cache-Control "no-cache";
}
location = /js/keep.js  { add_header Cache-Control "max-age=600"; }
location = /js/ask.js   { add_header Cache-Control "no-cache"; }
location = /js/never.js { add_header Cache-Control "no-store"; }
~~~

~~~text /tmp/origin.log
200 /cmp.html inm=-
200 /js/keep.js inm=-
200 /js/ask.js inm=-
200 /js/never.js inm=-
--- second visit
304 /cmp.html inm=\x226b2d31b9-72\x22
304 /js/ask.js inm=\x226b2d31b9-7\x22
200 /js/never.js inm=-
~~~

(شلت سطور [[favicon.ico]].) [[inm]] هو [[If-None-Match]]: المتصفح بيقول «عندي النسخة دي، لسه صح؟».

| الهيدر | معناه | الزيارة التانية |
|---|---|---|
| [[max-age=600]] | احفظ، ومتسألش ١٠ دقايق | مفيش طلب خالص ([[keep.js]] مش في اللوج) |
| [[no-cache]] | احفظ، بس **اسأل** قبل كل استخدام | [[304]]: سؤال صغير من غير جسم |
| [[no-store]] | متحفظش أصلًا | [[200]]: الملف كله من الأول |

[[no-cache]] اسمها بيخدع: هي **بتحفظ**. للكود اللي اسمه ثابت عايز [[no-cache]]. و [[no-store]] لصفحة فيها بيانات شخص (كشف حساب).

**فرق عن CDN حقيقي:** nginx مبيحفظش رد عليه [[no-cache]] خالص، فكل طلب بيروح للاستضافة ([[MISS]] كل مرة). المواصفة (RFC 9111) بتسمح للـ CDN يحفظه ويسأل الاستضافة بـ 304 كل مرة. في الحالتين الزائر بياخد الجديد. واسم الهيدر بيختلف: [[X-Cache]] ده احنا اللي سميناه، وفيه [[Cache-Status]] (RFC 9211) واسم خاص عند كل شركة.

---

## ٦. متتكررش

بعد كل نشر شغّل [[who.sh]] على ملف الكود. ولو الاستضافة Apache، نفس القواعد بتتكتب في [[.htaccess]] (درس «موقع ثابت كبير: tar على ssh» في تاب VPS فيه الملف كامل).`,
          deep: {
            why: R`النشر شكله لحظة واحدة، وهو في الحقيقة كذا ملف كل واحد ليه عمر كاش لوحده. أول ما ملفين بيعتمدوا على بعض ياخدوا عمرين مختلفين، فيه وقت حد هيشوف نص جديد ونص قديم. والعطل ده مبيظهرش عندك، لأنك أول واحد بيعمل refresh.`,
            how: R`الـ CDN والمتصفح مخزنين منفصلين، مفتاحهم العنوان، وكل نسخة محفوظة معاها الهيدر بتاعها وقت ما اتحفظت. فتغيير الهيدر على الاستضافة بيأثر على اللي **هيتحفظ** بس. والبصمة في الاسم بتتخطى الاتنين لأنها بتغيّر المفتاح.`,
            when: R`«شغال عندي وصفحة بيضا عند الناس» بعد نشر، أو [[X is not defined]] في دالة موجودة قدامك، أو تعديل CSS «مش بيظهر». ولو الكود القديم طالع من سيرفرك مش من كاش، شوف «نشرت والقديم لسه شغّال» في تاب التشخيص.`,
            mistakes: R`- «امسح الكاش عندك» والقديم في الـ CDN.
- تصلّح الهيدر وتستغرب إن مفيش حاجة اتغيّرت.
- purge وتقفل الموضوع، وزوار امبارح لسه واقعين.
- [[immutable]] على ملف اسمه ثابت: كده قفلت على نفسك سنة.
- [[index.html]] عليه [[max-age]]: هو اللي بيشاور على الباقي.
- تجرّب بـ curl بس: curl معندوش كاش متصفح.`,
          },
          sol: R`أيوه، لسه [[X-Cache: HIT]] و [[max-age=14400]]. النسخة اتحفظت **ومعاها هيدرها**، والـ CDN مش هيسأل الاستضافة غير لما الأربع ساعات يخلصوا، فمشافش الهيدر الجديد أصلًا. بعد الـ purge أول طلب [[MISS]] وفيه [[no-cache]].

اتجرّب: nginx 1.27.5 ([[nginx:1.27-alpine]])، و Chrome من غير شاشة على ويندوز 11، و Node 24. سلوك الـ CDN الحقيقي مع [[no-cache]] من RFC 9111. الموقع مخترع.`,
          ref: [
            { t: "MDN: Cache-Control", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control" },
            { t: "RFC 9111: HTTP Caching", url: "https://www.rfc-editor.org/rfc/rfc9111" },
            { t: "RFC 9211: The Cache-Status header", url: "https://www.rfc-editor.org/rfc/rfc9211" },
            { t: "nginx: ngx_http_proxy_module (proxy_cache)", url: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**احكم من سطر:** (أ) [[disk aa11 origin aa11 cdn aa11]] والعميل شايف القديم. (ب) [[disk aa11 origin bb22 cdn bb22]]. (ج) [[disk aa11 origin aa11 cdn bb22]]. (د) [[disk aa11 origin d41d8cd9 cdn aa11]]. القديم فين، والخطوة الجاية إيه؟`, done: R`أربع إجابات، و (د) متفسّرة على إنها مش «نسخة قديمة».`, sol: R`~~~text
(أ) في متصفح العميل. اسم جديد للملف (بصمة) بيوصله من غير ما يعمل حاجة
(ب) الرفع موصلش الاستضافة. ارفع تاني وقارن
(ج) في الـ CDN. purge، وبعده صلّح الهيدر عشان متتكررش
(د) d41d8cd9 بصمة ملف فاضي: الاستضافة مردتش بالملف (404 أو عنوان غلط). صلّح الأمر الأول
~~~

الغلطة الشائعة في (أ): purge للـ CDN. هو أصلًا سليم، ومش هيغيّر حاجة عند العميل.` },
            { lvl: 'تطبيق', t: R`**توقّع وشغّل:** صفحة بتنادي [[keep.js]] ([[max-age=600]]) و [[ask.js]] ([[no-cache]]) و [[never.js]] ([[no-store]]). نفس الزائر فتحها مرتين. (الـ [[headers.conf]] بتاع التجربة دي في القسم ٥: حطه مكان القديم واعمل reload.) اكتب سطور لوج الاستضافة للزيارة التانية قبل ما تشغّل. وبعدين غيّر محتوى التلات ملفات وافتح مرة تالتة: مين هيبان جديد؟`, done: R`التوقع مكتوب، والتالتة: اتنين جداد وواحد قديم.`, sol: R`~~~bash
for f in keep ask never; do echo "document.title += ' $f:1'" > site/js/$f.js; done
echo '<script src="js/keep.js"></script><script src="js/ask.js"></script><script src="js/never.js"></script><ul id="t"></ul><script>t.textContent = document.title</script>' > site/cmp.html
bash look.sh http://127.0.0.1:8098/cmp.html ali; bash look.sh http://127.0.0.1:8098/cmp.html ali
for f in keep ask never; do echo "document.title += ' $f:two'" > site/js/$f.js; done
bash look.sh http://127.0.0.1:8098/cmp.html ali
docker exec cdn-lab cat /tmp/origin.log
~~~

~~~text الناتج
<ul id="t">keep:1 ask:1 never:1</ul><script>t.textContent = document.title</script>
<ul id="t">keep:1 ask:1 never:1</ul><script>t.textContent = document.title</script>
<ul id="t">keep:1 ask:two never:two</ul><script>t.textContent = document.title</script>
200 /cmp.html inm=-
200 /js/never.js inm=-
200 /js/ask.js inm=-
200 /js/keep.js inm=-
404 /favicon.ico inm=-
304 /cmp.html inm=\x226b2d351a-a6\x22
200 /js/never.js inm=-
304 /js/ask.js inm=\x226b2d351a-1b\x22
404 /favicon.ico inm=-
304 /cmp.html inm=\x226b2d351a-a6\x22
200 /js/ask.js inm=\x226b2d351a-1b\x22
200 /js/never.js inm=-
404 /favicon.ico inm=-
~~~

- الزيارة التانية: [[keep.js]] مش موجود في اللوج، و [[ask.js]] بـ 304، و [[never.js]] بـ 200.
- بعد التعديل [[keep]] لسه [[1]]: المتصفح مسألش. ده بالظبط اللي حصل لعمر. و [[ask]] سأل فخد 200 بالجديد.
- الغلطة الشائعة: تفتكر [[no-cache]] يعني «متحفظش»، فتستغرب من الـ 304.` },
            { lvl: 'تطبيق', t: R`**راجع زميلك:** كتب الهيدر ده «عشان السرعة»: [[location ~ \.(js|css|html)$ { add_header Cache-Control "public, max-age=31536000, immutable"; }]] لموقع ملفاته [[index.html]] و [[js/app.js]]. قول هيحصل إيه في النشرة الجاية، واكتب الصح.`, done: R`شرحت ليه مفيش purge هينقذه، والبديل فيه قاعدتين مش واحدة.`, sol: R`النشرة الجاية: أي حد زار الموقع قبل كده هيفضل على النسخة القديمة **سنة**، صفحة وكود. ومفيش اسم جديد ينقذه، لأن الاسم الجديد مكتوب في [[index.html]]، و [[index.html]] نفسه محفوظ. الـ purge بيمسح الـ CDN بس.

~~~text
location / {
    add_header Cache-Control "no-cache";
}
location ~ "\.[0-9a-f]{8}\.js$" {
    add_header Cache-Control "public, max-age=31536000, immutable";
}
~~~

~~~text اتجرّب
/                      Cache-Control: no-cache
/js/app.js             Cache-Control: no-cache
/js/app.ee6b6269.js    Cache-Control: public, max-age=31536000, immutable
~~~

القاعدة: **في السلسلة لازم حلقة واحدة على الأقل بتتسأل كل مرة**، وهي الصفحة. الباقي يتحفظ براحته طالما اسمه بيتغيّر مع محتواه. الشبكة مبتزعلش من سؤال واحد صغير بيرجع 304.` },
            { lvl: 'تحدي', t: R`**قفل على النشر:** اكتب [[check-stamp.mjs <site>]]: بيقرا [[index.html]] ويقع بكود 1 لو فيه ملف [[js]] محلي من غير بصمة، أو بصمة مش مطابقة لمحتوى الملف، أو الملف مش موجود. جرّبه على الأربع حالات.`, done: R`كود 0 للسليم، و 1 مع اسم المشكلة للتلاتة التانيين.`, sol: R`~~~js check-stamp.mjs
// check-stamp.mjs <site> : كل سكربت محلي في الصفحة لازم اسمه فيه بصمة محتواه
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const site = process.argv[2];
const page = readFileSync(site + '/index.html', 'utf8');
const local = [...page.matchAll(/<script[^>]*\ssrc=["']([^"']+)["']/g)].map(m => m[1]).filter(s => !/^(https?:)?\/\//.test(s));
const bad = [];
if (local.length === 0) bad.push('no local script found in index.html');
for (const src of local) {
  const file = site + '/' + src.replace(/[?#].*$/, '');
  const stamp = src.match(/\.([0-9a-f]{8})\.js$/)?.[1];
  if (!existsSync(file)) { bad.push(src + ': file is missing'); continue; }
  if (!stamp) { bad.push(src + ': no hash in the name'); continue; }
  const real = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8);
  if (real !== stamp) bad.push(src + ': content changed, name did not (now ' + real + ')');
}
console.log(bad.length ? bad.join('\n') : 'ok ' + local.length + ' script(s)');
process.exit(bad.length ? 1 : 0);
~~~

~~~text الناتج
$ node check-stamp.mjs site        (قبل stamp.mjs)
js/app.js: no hash in the name
exit=1
(بعد stamp.mjs)
ok 1 script(s)
exit=0
(حد عدّل الملف بإيده)
js/app.ee6b6269.js: content changed, name did not (now ba5b3b7c)
exit=1
(الملف مترفعش)
js/app.ee6b6269.js: file is missing
exit=1
~~~

- مقارنة البصمة بالمحتوى هي أهم سطر: حد عدّل [[app.ee6b6269.js]] بإيده من غير ما يغيّر اسمه، وده عليه [[immutable]] سنة، فالتعديل مش هيوصل لحد.
- [[http]] و [[//]] بيتسابوا: سكربت من موقع تاني مش بتاعنا نبصمه.
- صفحة مفيهاش ولا سكربت بتقع كمان: فحص مشافش حاجة ميقولش «تمام».
- **حدوده:** regex مش محلل HTML، وبيبص على [[<script src>]] بس، مش الـ CSS ولا [[import]] جوه الكود.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
mkdirSync('site/js', { recursive: true });
writeFileSync('stamp.mjs', String.raw$__bt// stamp.mjs <site> : ينسخ js/app.js باسم فيه بصمة محتواه، ويخلّي index.html يشاور عليه
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const site = process.argv[2];
const hash = createHash('sha256').update(readFileSync(site + '/js/app.js')).digest('hex').slice(0, 8);
const name = 'js/app.' + hash + '.js';
copyFileSync(site + '/js/app.js', site + '/' + name);
const page = readFileSync(site + '/index.html', 'utf8');
const next = page.replace(/js\/app(\.[0-9a-f]{8})?\.js/, name);
if (!next.includes(name)) throw new Error('index.html has no js/app.js');
writeFileSync(site + '/index.html', next);
console.log(name);$__bt);
const page = '<script src="js/app.js"></script>';
writeFileSync('site/index.html', page); writeFileSync('site/js/app.js', '// app v1\n');
const run = () => execFileSync(process.execPath, ['stamp.mjs', 'site'], { encoding: 'utf8' }).trim();
const a = run(), again = run();
writeFileSync('site/js/app.js', '// app v2\n');
const b = run();
console.log('same code same name:', a === again);
console.log('new code new name:', a !== b);
console.log('page points to it:', readFileSync('site/index.html', 'utf8').includes(b));`, expect: [R`same code same name: true`, R`new code new name: true`, R`page points to it: true`] },
          ],
        },
      ]
    }
]);
