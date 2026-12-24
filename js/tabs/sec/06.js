// تكملة تاب sec: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/sec/01.js (شرح حقول الدرس في أوله)
MORE("sec", [
    {
      t: "قضايا: الحماية موجودة ومش شغالة",
      l: 3,
      n: "خمس حالات من شغل حقيقي، متعادة في متجر ومنصة معمل: الكود فيه فحص توقيع، وفحص توكن، وسياسات صلاحيات، ومع كده الباب مفتوح ومفيش ولا error",
      goal: [R`تعرف تسأل عن أي حماية سؤالين: «لو الفحص نفسه مقدرش يشتغل، بيرفض ولا بيعدّي؟» و «إيه الاختبار اللي هيقع لو شلت الفحص ده؟». وتكتب الاختبار ده.`],
      items: [
        {
          cmd: "إشعار دفع مزوّر بيعدّي",
          title: R`التوقيع بيتفحص، والإشعار المزوّر عدّى: NODE_ENV اسمه production1`,
          pre: [{ to: "node/التحقق من التوقيع", why: R`الـ HMAC بيتحسب ويتقارن إزاي. هنا هنشوف الفحص ده وهو مكتوب صح ومش بيتنفّذ` }],
          learn: R`تلاقي أي حماية معلّقة على مقارنة نص بيتكتب بإيد، وتقلبها من «بتعدّي لو مش متأكد» لـ «بترفض لو مش متأكد»، وتثبت ده باختبار.`,
          out: R`نفس الـ POST المزوّر: قبل، [[HTTP 200]] والطلب بقى [[completed]]. بعد، [[HTTP 401]] ولسه [[pending]]، وأربع اختبارات بيقعوا لو رجّعت الكود القديم.`,
          desc: R`متجر معمل شغال: الناس بتدفع والطلبات بتكتمل، ومفيش ولا error. وفي مراجعة الكود طلع سطر: «لو [[NODE_ENV === "production"]] ارفض التوقيع الغلط، غير كده حذّر وكمّل». والسيرفر الحقيقي متسجّل عليه [[NODE_ENV=production1]].

يعني من يوم ما السيرفر اتعمل، أي حد يبعت POST يقدر يخلّي أي طلب «مدفوع». الدرس عن السبب ([[fail-open]]: الفحص بيعدّي لما يبقى مش متأكد)، وعن باب تاني لنفس الغرفة: صفحة الرجوع من الدفع.`,
          example: R`curl -s http://127.0.0.1:3000/health
curl -s http://127.0.0.1:3000/orders/A-2
curl -s -w 'HTTP %{http_code}\n' -X POST http://127.0.0.1:3000/webhooks/pay -H 'x-signature: abababab' -d '{"orderId":"A-2","success":true}'
curl -s http://127.0.0.1:3000/orders/A-2
grep -c 'signature BAD' server.log
node --test`,
          try: R`اعمل [[pay.js]] القديم و [[server.js]] في فولدر، وشغّله مرة بـ [[NODE_ENV=production1]] ومرة بـ [[NODE_ENV=production]]، وابعت نفس الـ POST المزوّر في المرتين. وبعدها حط [[pay.js]] الجديد وكرّر. **على جهازك بس**: متبعتش إشعار مزوّر لسيرفر شغال، حتى لو بتاعك.`,
          deep: {
            why: R`الثغرة دي ملهاش أي عَرَض. الدفع الحقيقي شغال، والاختبارات على جهاز المطوّر شغالة، والموقع سريع. اللي بيلاقيها واحد من اتنين: مراجعة كود، أو حد خد منتج ببلاش. عشان كده لازم اختبار يفضل يسأل السؤال ده كل يوم.`,
            how: R`أي فحص أمان ليه تلات إجابات مش اتنين: «سليم»، و «مزوّر»، و «معرفتش أفحص» (السر ناقص، البيئة غريبة، الخدمة واقعة). السؤال كله: التالتة بتروح فين؟

**fail-open:** بتروح مع «سليم». أي غلطة إعداد بتفتح الباب في صمت.
**fail-closed:** بتروح مع «مزوّر»، أو السيرفر ميقومش أصلًا. نفس الغلطة بتطلع error من أول دقيقة.

المقارنة [[=== "production"]] جوه شرط أمان دايمًا fail-open: فيه قيمة واحدة بتقفل، وكل القيم التانية في الدنيا بتفتح.`,
            when: R`دوّر على النمط ده في أي مشروع بتستلمه: [[grep -rn "NODE_ENV" src]]، وبص على كل سطر جنبه [[return]] أو [[next()]]. وقبل ما تفرض توقيع على نظام شغال، عدّ من اللوج الأول.`,
            mistakes: R`تصلّح الاسم لـ [[production]] وتقفل: هيتكرر مع [[staging]] ومع أول سيرفر جديد. تفرض التوقيع من غير ما تعدّ اللوج: لو التحقق نفسه كان بيغلط، هتوقف كل الدفع الحقيقي. تعمل المتغير اللي بيتخطّى الفحص مسموح في أي بيئة. وتختبر رقم الرد بس ([[401]]) من غير ما تتأكد إن الطلب نفسه متغيّرش.`
          },
          teach: R`## المتجر

طلبين في الذاكرة ([[A-1]] بـ ٥٠ و [[A-2]] بـ ٤٠٠٠)، وبوابة دفع مخترعة بتبعت إشعار على [[/webhooks/pay]] وتوقيع في header اسمه [[x-signature]].

~~~js pay.js (القديم)
const crypto = require("node:crypto");

const sign = (raw, secret) => crypto.createHmac("sha256", secret).update(raw).digest("hex");

function handleNotice(raw, signature, orders, env) {
  const ok = signature === sign(raw, env.PAY_SECRET);
  const notice = JSON.parse(raw);
  console.log($__bt[pay] signature $__{ok ? "ok" : "BAD"} order=$__{notice.orderId}$__bt);
  if (!ok && env.NODE_ENV === "production") return { status: 401, body: { error: "Invalid signature" } };
  const order = orders.get(notice.orderId);
  if (order && notice.success) order.status = "completed";
  return { status: 200, body: { received: true } };
}

function handleReturn(query, orders) {
  const order = orders.get(query.get("order"));
  if (order && query.get("success") === "true") order.status = "completed";
  return { status: 200, body: { order: query.get("order"), status: order?.status } };
}

module.exports = { sign, handleNotice, handleReturn };
~~~

~~~js server.js (القديم)
const http = require("node:http");
const { handleNotice, handleReturn } = require("./pay.js");

const orders = new Map([
  ["A-1", { price: 50, status: "pending" }],
  ["A-2", { price: 4000, status: "pending" }],
]);

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://lab-shop.test");
  let raw = "";
  for await (const chunk of req) raw += chunk;
  let out = { status: 404, body: { error: "Not found" } };
  if (url.pathname === "/health") out = { status: 200, body: { ok: true, env: process.env.NODE_ENV } };
  if (url.pathname === "/webhooks/pay") out = handleNotice(raw, req.headers["x-signature"], orders, process.env);
  if (url.pathname === "/pay/return") out = handleReturn(url.searchParams, orders);
  if (url.pathname.startsWith("/orders/")) out = { status: 200, body: orders.get(url.pathname.slice(8)) };
  res.writeHead(out.status, { "content-type": "application/json" }).end(JSON.stringify(out.body) + "\n");
}).listen(3000, () => console.log($__btlab-shop on 3000, env=$__{process.env.NODE_ENV}$__bt));
~~~

الـ HMAC نفسه محسوب صح. المشكلة في السطر اللي بعده: [[!ok && env.NODE_ENV === "production"]]. الرفض محتاج **الشرطين** مع بعض.

---

## التضييق: من الكود لاسم البيئة

١. اقرا الكود واسأل: «إمتى التوقيع الغلط ميترفضش؟» الإجابة: لما [[NODE_ENV]] ميبقاش بالظبط [[production]].
٢. يبقى السؤال الجاي: السيرفر الحقيقي متسمّي إيه؟ لو عندك endpoint زي [[/health]] بيقول البيئة، طلب قراية واحد كفاية:

~~~bash
NODE_ENV=production1 PAY_SECRET=lab-secret node server.js > server.log &
curl -s http://127.0.0.1:3000/health
~~~

~~~text الناتج
{"ok":true,"env":"production1"}
~~~

حد سمّاها كده عشان يفرّق بين سيرفرين. بالنسبة للكود، [[production1]] زي [[development]] بالظبط.

٣. الإثبات، **على جهازك بس**:

~~~bash
curl -s http://127.0.0.1:3000/orders/A-2
curl -s -w 'HTTP %{http_code}\n' -X POST http://127.0.0.1:3000/webhooks/pay \
  -H 'x-signature: abababab' -d '{"orderId":"A-2","success":true}'
curl -s http://127.0.0.1:3000/orders/A-2
~~~

~~~text الناتج (NODE_ENV=production1)
{"price":4000,"status":"pending"}
{"received":true}
HTTP 200
{"price":4000,"status":"completed"}
~~~

طلب بـ ٤٠٠٠ بقى مدفوع بتوقيع [[abababab]]. ونفس الطلب بالظبط و [[NODE_ENV=production]]:

~~~text الناتج
{"error":"Invalid signature"}
HTTP 401
{"price":4000,"status":"pending"}
~~~

ليه متجرّبهاش على السيرفر الحقيقي؟ لأن لو نجحت، غيّرت طلب حقيقي عند عميل حقيقي. الكود واسم البيئة كفاية كدليل، والتجربة مكانها المعمل.

---

## الباب التاني: صفحة الرجوع

بعد الدفع البوابة بترجّع متصفح العميل على [[/pay/return?order=A-1&success=true]]. و [[handleReturn]] القديمة بتصدّق الكلمة اللي في اللينك:

~~~bash
curl -s "http://127.0.0.1:3000/pay/return?order=A-1&success=true"
~~~

~~~text الناتج
{"order":"A-1","status":"completed"}
~~~

هنا مفيش توقيع خالص، واللينك بيتكتب في شريط العنوان. القاعدة: **الرجوع للعرض، والإشعار الموقّع هو اللي بيغيّر الحالة.** العميل أصلًا ممكن يقفل المتصفح قبل ما يرجع، فالاعتماد على الصفحة دي غلط حتى من غير تزوير.

---

## قبل التصليح: عدّ من اللوج

لو فرضت التوقيع دلوقتي على سيرفر شغال من شهور، هيحصل إيه للإشعارات الحقيقية؟ مش عارف لحد ما تعدّ:

~~~bash
grep -c 'signature ok' server.log
grep -c 'signature BAD' server.log
~~~

- كله [[ok]]: افرض التوقيع وانت مطمن.
- فيه [[BAD]] كتير وهي دفعات حقيقية: التحقق نفسه مكتوب غلط (سر قديم، ترتيب حقول) ومحدش شافه لأن الكود كان بيكمّل. صلّحه الأول، وإلا التصليح الأمني هيوقف الدفع كله.

---

## الحل

~~~js pay.js (الجديد)
const crypto = require("node:crypto");

const sign = (raw, secret) => crypto.createHmac("sha256", secret).update(raw).digest("hex");

function loadConfig(env) {
  if (!env.PAY_SECRET) throw new Error("PAY_SECRET is missing, refusing to start");
  const skipSignature = env.PAY_SKIP_SIGNATURE === "1";
  if (skipSignature && env.NODE_ENV !== "development") {
    throw new Error($__btPAY_SKIP_SIGNATURE is for development only (NODE_ENV=$__{env.NODE_ENV}), refusing to start$__bt);
  }
  return { secret: env.PAY_SECRET, skipSignature };
}

function signatureOk(raw, signature, secret) {
  if (typeof signature !== "string" || !/^[0-9a-f]{64}$/.test(signature)) return false;
  return crypto.timingSafeEqual(Buffer.from(sign(raw, secret)), Buffer.from(signature));
}

function handleNotice(raw, signature, orders, config) {
  if (!config.skipSignature && !signatureOk(raw, signature, config.secret)) {
    console.warn("[pay] signature BAD, rejected");
    return { status: 401, body: { error: "Invalid signature" } };
  }
  const notice = JSON.parse(raw);
  const order = orders.get(notice.orderId);
  if (!order) return { status: 404, body: { error: "Unknown order" } };
  if (notice.success) order.status = "completed";
  return { status: 200, body: { received: true } };
}

// the browser comes back here after paying: show the status, never change it
function handleReturn(query, orders) {
  const order = orders.get(query.get("order"));
  return { status: 200, body: { order: query.get("order"), status: order?.status ?? "unknown" } };
}

module.exports = { sign, loadConfig, handleNotice, handleReturn };
~~~

وفي [[server.js]] سطرين: [[const config = loadConfig(process.env);]] قبل [[orders]]، و [[handleNotice(..., orders, config)]] بدل [[process.env]].

| القرار | ليه |
|---|---|
| الرفض مبقاش فيه [[NODE_ENV]] | مفيش اسم بيئة في الدنيا يفتح الباب |
| التخطّي بمتغير لوحده [[PAY_SKIP_SIGNATURE=1]] | حاجة خطر لازم حد يكتبها بالقصد، مش تحصل لأن كلمة ناقصة |
| والمتغير ده بيتقبل في [[development]] بس | هنا المقارنة بنص آمنة: القيمة الغريبة بتوقف السيرفر مش بتفتحه |
| الفحص وقت التشغيل ([[loadConfig]]) | سر ناقص = السيرفر ميقومش، وتعرف وقت الـ deploy مش بعد شهر |
| [[JSON.parse]] بعد التوقيع | مفيش سبب تفك كلام حد لسه متعرفوش |

~~~text الناتج (السيرفر الجديد، NODE_ENV=production1، نفس الـ POST المزوّر)
{"error":"Invalid signature"}
HTTP 401
{"price":4000,"status":"pending"}
~~~

~~~text الناتج (تشغيل بإعداد ناقص، أو بالتخطّي برّه التطوير)
Error: PAY_SECRET is missing, refusing to start
Error: PAY_SKIP_SIGNATURE is for development only (NODE_ENV=production1), refusing to start
~~~

---

## الاختبار اللي يمنع رجوعها

~~~js pay.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { sign, loadConfig, handleNotice, handleReturn } = require("./pay.js");

const env = { NODE_ENV: "production1", PAY_SECRET: "lab-secret" };
const freshOrders = () => new Map([["A-2", { price: 4000, status: "pending" }]]);
const raw = JSON.stringify({ orderId: "A-2", success: true });

test("a forged notice changes nothing, whatever NODE_ENV is called", () => {
  const orders = freshOrders();
  const res = handleNotice(raw, "ab".repeat(32), orders, loadConfig(env));
  assert.equal(orders.get("A-2").status, "pending");
  assert.deepEqual(res, { status: 401, body: { error: "Invalid signature" } });
});

test("a notice with no signature changes nothing", () => {
  const orders = freshOrders();
  assert.equal(handleNotice(raw, undefined, orders, loadConfig(env)).status, 401);
  assert.equal(orders.get("A-2").status, "pending");
});

test("a signed notice completes the order", () => {
  const orders = freshOrders();
  assert.equal(handleNotice(raw, sign(raw, "lab-secret"), orders, loadConfig(env)).status, 200);
  assert.equal(orders.get("A-2").status, "completed");
});

test("the return page shows the status and never changes it", () => {
  const orders = freshOrders();
  handleReturn(new URLSearchParams("order=A-2&success=true"), orders);
  assert.equal(orders.get("A-2").status, "pending");
});

test("the server refuses to start without a secret or with skip outside development", () => {
  assert.throws(() => loadConfig({ NODE_ENV: "production" }), /PAY_SECRET is missing/);
  assert.throws(() => loadConfig({ ...env, PAY_SKIP_SIGNATURE: "1" }), /development only/);
  assert.equal(loadConfig({ NODE_ENV: "development", PAY_SECRET: "x", PAY_SKIP_SIGNATURE: "1" }).skipSignature, true);
});
~~~

الاختبار الأول بيبص على **الطلب نفسه** قبل رقم الرد: المهم إن مفيش حاجة اتغيرت. و [[NODE_ENV]] فيه هي القيمة اللي وقّعتنا.

~~~text الناتج (الكود الجديد)
✔ a forged notice changes nothing, whatever NODE_ENV is called
✔ a notice with no signature changes nothing
✔ a signed notice completes the order
✔ the return page shows the status and never changes it
✔ the server refuses to start without a secret or with skip outside development
~~~

~~~text نفس الاختبارات على الكود القديم (بعد ما زوّدناله loadConfig فاضية عشان الملف يتحمّل)
✖ a forged notice changes nothing, whatever NODE_ENV is called
✖ a notice with no signature changes nothing
✔ a signed notice completes the order
✖ the return page shows the status and never changes it
✖ the server refuses to start without a secret or with skip outside development
~~~

التشغيل التاني هو الدليل إن الاختبارات بتمسك الثغرة فعلًا. واللي نجح في الاتنين هو الدفع الطبيعي: عشان كده محدش كان واخد باله.

---

## الخلاصة

| اللي ميتلخبطش | |
|---|---|
| [[if (bad && env === "production") reject]] | fail-open: أي قيمة تانية بتعدّي |
| [[if (bad) reject]] | fail-closed: مفيش استثناء بالغلط |
| صفحة الرجوع | للعرض بس |
| قبل ما تفرض فحص | عدّ في اللوج كام حقيقي هيقع |
| الدليل | اختبار بيقع على الكود القديم |`,
          lines: [
            R`اسأل السيرفر هو شايف البيئة إيه. ده طلب قراية، آمن على أي سيرفر.`,
            R`حالة الطلب قبل أي تجربة. من غير السطر ده مش هتعرف مين اللي غيّره.`,
            R`إشعار بتوقيع أي كلام، على المعمل بس. [[-w 'HTTP %{http_code}\n']] بيطبع رقم الرد بعد الـ body، و [[-d]] هي البيانات.`,
            R`نفس القراية تاني. ده السطر المهم: [[pending]] يعني الحماية شغالة، مهما كان رقم الرد.`,
            R`[[grep -c]] بيعدّ السطور بدل ما يطبعها. كام إشعار توقيعه غلط لحد دلوقتي؟`,
            R`شغّل كل ملفات [[*.test.js]] في الفولدر بـ test runner اللي جوه Node.`,
          ],
          sol: R`بـ [[production1]] الطلب بيبقى [[completed]] ورد [[HTTP 200]]، وبـ [[production]] بيفضل [[pending]] ورد [[HTTP 401]]. نفس الكود ونفس الـ POST، والفرق حرف في متغير بيئة. بعد [[pay.js]] الجديد: [[401]] و [[pending]] في الحالتين.

اتشغّل كله في [[node:24-alpine]] بـ [[curl]]، والاختبارات بـ [[node --test]] على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الكود القديم، والقيم دي لـ [[NODE_ENV]]: [["production"]]، و [["Production"]]، و [["prod"]]، و [["production "]] (بمسافة في الآخر)، و [["staging"]]، ومش متسجّل خالص. أنهي واحدة بترفض التوقيع المزوّر؟ اكتب توقعك وبعدين شغّلها في loop.`, done: R`واحدة بس من الستة بترفض، والسكربت طبع ده.`, sol: R`~~~js names.js
const { handleNotice } = require("./pay.js");
console.log = () => {};
const raw = JSON.stringify({ orderId: "A-2", success: true });
for (const NODE_ENV of ["production", "Production", "prod", "production ", "staging", undefined]) {
  const orders = new Map([["A-2", { status: "pending" }]]);
  const res = handleNotice(raw, "forged", orders, { NODE_ENV, PAY_SECRET: "lab-secret" });
  process.stdout.write($__bt$__{JSON.stringify(NODE_ENV) ?? "undefined"} -> $__{res.status} $__{orders.get("A-2").status}\n$__bt);
}
~~~

~~~text الناتج
"production" -> 401 pending
"Production" -> 200 completed
"prod" -> 200 completed
"production " -> 200 completed
"staging" -> 200 completed
undefined -> 200 completed
~~~

أخطرهم [["production "]]: المسافة اللي في آخر السطر في ملف إعدادات مبتبانش بالعين. وآخر واحدة بتحصل لما حد ينسى المتغير خالص. مقارنة بنص بتقفل على قيمة واحدة وبتفتح على كل الباقي.

عطّلنا [[console.log]] عشان لوج الدالة ميدخلش في الجدول، وطبعنا بـ [[process.stdout.write]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ده لوج المتجر قبل فرض التوقيع. كام سليم وكام غلط؟ وإيه أرقام الطلبات اللي توقيعها غلط؟ وإيه اللي تعمله قبل الـ deploy؟

~~~text pay.log
2026-08-01T09:12:03Z [pay] signature ok order=A-101
2026-08-01T11:40:19Z [pay] signature ok order=A-102
2026-08-02T08:05:44Z [pay] signature BAD order=A-103
2026-08-02T15:22:10Z [pay] signature ok order=A-104
2026-08-03T02:31:55Z [pay] signature BAD order=A-250
2026-08-03T10:00:07Z [pay] signature BAD order=A-105
~~~`, done: R`٣ و ٣، ومعاك التلات أرقام، وقرار مكتوب بيقول هتدوّر على إيه في لوحة البوابة.`, sol: R`~~~bash
grep -c "signature ok" pay.log
grep -c "signature BAD" pay.log
grep "signature BAD" pay.log | sed 's/.*order=//'
~~~

~~~text الناتج
3
3
A-103
A-250
A-105
~~~

[[sed 's/.*order=//']] بيمسح كل اللي قبل رقم الطلب.

النص غلط، فمتفرضش التوقيع لسه. افتح لوحة البوابة ودوّر على التلات طلبات: اللي موجود هناك كدفعة حقيقية معناه إن **حسبتك** للتوقيع بتغلط في حالات (صلّحها الأول)، واللي مش موجود هناك إشعار مزوّر، والطلب ده لازم يتراجع بإيدك. الغلطة الشائعة إنك تعتبر كل الـ [[BAD]] هجوم وتفرض الفحص، فالدفع الحقيقي يقف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نفس النمط في مكان تاني: [[if (env.NODE_ENV !== "production") return true; return user.role === "admin";]] جوه [[canRefund(user, env)]]. خلّيها fail-closed، وسيب للمطوّر طريقة صريحة يتخطّى بيها على جهازه. واكتب الفحوص.`, done: R`عضو عادي بيترفض في الخمس بيئات، والتخطّي بيرمي error برّه [[development]].`, sol: R`~~~js refund.js
const assert = require("node:assert/strict");

function canRefund(user, env) {
  if (env.SKIP_ROLE_CHECK === "1") {
    if (env.NODE_ENV !== "development") throw new Error("SKIP_ROLE_CHECK is for development only");
    return true;
  }
  return user?.role === "admin";
}

const member = { role: "member" }, admin = { role: "admin" };
for (const NODE_ENV of ["production", "prod", "staging", undefined, "development"]) {
  assert.equal(canRefund(member, { NODE_ENV }), false, NODE_ENV);
  assert.equal(canRefund(undefined, { NODE_ENV }), false, NODE_ENV);
  assert.equal(canRefund(admin, { NODE_ENV }), true, NODE_ENV);
}
assert.throws(() => canRefund(member, { NODE_ENV: "staging", SKIP_ROLE_CHECK: "1" }), /development only/);
assert.equal(canRefund(member, { NODE_ENV: "development", SKIP_ROLE_CHECK: "1" }), true);
console.log("ok");
~~~

~~~text الناتج
ok
~~~

[[user?.role]] مهمة: لو مفيش مستخدم خالص الإجابة [[false]] مش error. والكود القديم كان أسوأ من بتاع التوقيع، لأنه بيفتح على **أي** قيمة غير [[production]] ومن غير حتى تحذير في اللوج.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك شايف إن الحل «نصلّح الاسم لـ production وخلاص، دقيقة شغل». اكتبله رد في ٤ سطور يقنعه، فيه حالة واحدة محددة الثغرة هترجع فيها، والتصليح بتاعك بياخد قد إيه.`, done: R`الرد فيه سيناريو محدد (مين هيعمل إيه)، ومفيهوش «best practice».`, sol: R`رد نموذجي:

«صلّح الاسم دلوقتي فعلًا، ده بيقفل الباب النهارده. بس الشهر الجاي هنعمل سيرفر [[staging]] متوصل بنفس البوابة، والكود هيرجع يقبل أي توقيع هناك من غير ولا error، زي ما حصل المرة دي. التصليح سطر واحد: نشيل [[NODE_ENV]] من شرط الرفض، والتخطّي يبقى بمتغير لوحده مسموح في [[development]] بس. ومعاه اختبار بـ [[NODE_ENV=production1]] عشان لو حد رجّع الشرط، الـ CI يقع قبل العميل.»

الحلوة في الرد إنه بيوافق على الخطوة السريعة وبيقول ليه مش كفاية. والغلطة الشائعة إنك ترفض اقتراحه كله، فالباب يفضل مفتوح لحد ما تتفقوا.` },
          ],
          ref: [
            { t: "OWASP Top 10 2025: A10 Mishandling of Exceptional Conditions", url: "https://owasp.org/Top10/2025/A10_2025-Mishandling_of_Exceptional_Conditions/" },
            { t: "OWASP: Fail securely", url: "https://owasp.org/www-community/Fail_securely" },
            { t: "Node.js: crypto.timingSafeEqual", url: "https://nodejs.org/api/crypto.html#cryptotimingsafeequala-b" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const sign = (raw, s) => crypto.createHmac("sha256", s).update(raw).digest("hex");
const raw = '{"orderId":"A-2","success":true}';
const oldAccepts = (sig, env) => sig === sign(raw, "lab-secret") || env !== "production";
const newAccepts = (sig) => /^[0-9a-f]{64}$/.test(sig) && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(raw, "lab-secret")));
const envs = ["production", "Production", "prod", "production ", "staging", undefined];
console.log("old lets a forged notice in for", envs.filter((e) => oldAccepts("forged", e)).length, "of", envs.length);
console.log("new:", newAccepts("ab".repeat(32)), newAccepts("forged"), newAccepts(sign(raw, "lab-secret")));`, expect: [R`old lets a forged notice in for 5 of 6`, R`new: false false true`] },
          ],
        }
      ]
    }
]);
