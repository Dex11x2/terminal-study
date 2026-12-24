// تكملة تاب sec: قضايا السيرفر اللي بيصدّق الطلب (شرح حقول الدرس في js/tabs/sec/01.js)
MORE("sec", [
    {
      t: "قضايا: السيرفر بيصدّق اللي جاي له",
      l: 3,
      n: "قضيتين من شغل حقيقي متعادين في معمل Node: مبلغ الدفع جاي من التطبيق، وتقرير مالي بيفتح لأي حد داخل. ومع كل واحدة اختبار متشغّل على الكود القديم عشان تتأكد إنه بيمسك",
      goal: [R`لكل قيمة داخلة السيرفر بتعرف تقول: دي اختيار من المستخدم ولا حقيقة لازم أجيبها من عندي؟ ولكل اختبار أمان عندك دليل إنه بيقع على الكود المصاب.`],
      items: [
        {
          cmd: "المبلغ جه من التطبيق",
          title: R`باقة بـ ١٥٠٠ جنيه اتباعت بجنيه: السيرفر صدّق المبلغ اللي التطبيق بعته`,
          pre: ["sec/1. Broken Access Control", { to: "node", why: R`سيرفر HTTP صغير بـ Node` }, { to: "data/السعر من القاعدة", why: R`نفس الفكرة لما المتصفح بيكلّم القاعدة على طول` }],
          learn: R`تخلّي السيرفر هو اللي يحدد المبلغ، وتستخدم رقم العميل لسؤال واحد بس: «ده السعر اللي شفته؟». وتثبت إن اختباراتك بتمسك الثغرة بتشغيلها على الكود القديم.`,
          out: R`على الكود القديم: ٧ اختبارات من ١٠ بتقع. على الجديد: العشرة بينجحوا، والدفع العادي شغال زي ما هو.`,
          desc: R`تطبيق اشتراكات معمل. شاشة الباقات بتبعت للسيرفر رقم الباقة **والمبلغ**، والسيرفر بيمرّر المبلغ لبوابة الدفع زي ما هو. أي حد يبعت الطلب بنفسه ([[curl]] أو أداة بتعدّل الطلبات) يكتب المبلغ اللي يعجبه، والبوابة هتقول «مدفوع» وهي صادقة: جنيه واحد اتدفع فعلًا.

الحل مش «امسح [[amount]] من الطلب» وخلاص: التطبيق بيعرض كذا عملة، وعايزين اللي العميل شافه هو اللي يتخصم.`,
          example: R`const price = serverPrice(plan, currency);
if (!price) return { status: 400, body: { error: "CURRENCY_NOT_SUPPORTED" } };
if (amount !== price.amount) return { status: 409, body: { error: "PRICE_CHANGED", price: price.amount } };
gateway.charge(price.amount, currency);`,
          flag: "script",
          try: R`افتح أي مشروع فيه دفع أو نقط أو رصيد، ودوّر على كل حاجة بتتاخد من [[req.body]] في مسار الدفع. لكل واحدة: لو المستخدم كتبها بإيده، يكسب إيه؟`,
          deep: {
            why: R`الكود ده بيتكتب بنية سليمة: التطبيق عارف السعر خلاص، فليه السيرفر يحسبه تاني؟ لأن التطبيق شغال على جهاز العميل، وكل بايت خارج منه العميل يقدر يغيّره. الـ HTTPS بيحمي الطلب من الناس اللي في السكة، مش من صاحبه.`,
            how: R`السيرفر بيحمّل الباقة من عنده ويطلّع سعرها بالعملة المطلوبة. رقم العميل بيتقارن بيه: لو زي بعض، تمام. لو لأ، يبقى يا إما حد بيلعب، يا إما السعر اتغير والصفحة قديمة. في الحالتين الرد واحد: [[409]] ومعاه السعر الصح، والتطبيق يعرضه ويسأل تاني.

واللي بيروح لبوابة الدفع **دايمًا رقم السيرفر**، حتى لو الرقمين متطابقين.`,
            when: R`أي مبلغ، أو كمية، أو رقم باقة، أو نقط، أو شحن. ومعاهم إشعار البوابة نفسه: قارن المدفوع بالمطلوب قبل ما تفتح الخدمة (تمرين ١).`,
            mistakes: R`تقارن بسماحية ٣٪ وبعدها تخصم رقم العميل: عملت خصم ٣٪ لكل اللي يعرف. تعيد حساب عملة العميل من الـ IP وقت الدفع، فترفض ناس حقيقيين غيّروا الشبكة. تقفل على رقم التطبيق من غير ما تشوف مين تاني بينادي نفس المسار (لوحة الأدمن مثلًا). وتقارن فلوس بكسور عشرية بدل قروش.`
          },
          teach: R`## المعمل

أربع ملفات في فولدر واحد، ومفيش مكتبات. الأسعار بأصغر وحدة (قرش أو سنت):

~~~js shop.mjs
// what the database holds: prices in the smallest unit (piasters, halalas, cents)
export const plans = {
  p30: { title: "One month", active: true, prices: { EGP: 60000, SAR: 7500, USD: 2000 } },
  p90: { title: "Three months", active: true, prices: { EGP: 150000, SAR: 19000, USD: 5000 } },
  old: { title: "Old offer", active: false, prices: { EGP: 100 } },
};
export const rates = { AED: 3.67 };                 // shown in the app as USD x rate
// a stand-in for the payment company: it charges whatever it is told
export const gateway = { calls: [], charge(amount, currency) { this.calls.push({ amount, currency }); return "https://pay.lab.test/s/" + this.calls.length; } };
~~~

[[gateway]] مكان شركة الدفع: بتخصم اللي يتقالها، زي الحقيقية.

الكود القديم:

~~~js pay-old.mjs
import { plans, gateway } from "./shop.mjs";
export function pay({ planId, amount, currency }) {
  if (!plans[planId]) return { status: 404, body: { error: "PLAN_NOT_FOUND" } };
  return { status: 200, body: { url: gateway.charge(amount, currency), charged: amount, currency } };
}
~~~

~~~js server.mjs
import http from "node:http";
const { pay } = await import(process.argv[2] ?? "./pay.mjs");
http.createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const out = pay(JSON.parse(raw || "{}"));
  res.writeHead(out.status, { "content-type": "application/json" }).end(JSON.stringify(out.body) + "\n");
}).listen(8787, "127.0.0.1", () => console.log("shop on 8787"));
~~~

[[process.argv[2]]] = أول كلمة بعد اسم الملف، فنقدر نشغّل نفس السيرفر بالقديم أو الجديد.

---

## العَرَض

~~~bash
node server.mjs ./pay-old.mjs     # terminal 1
bash attack.sh                    # terminal 2
~~~

~~~bash attack.sh
buy() { curl -s -w "  -> %{http_code}\n" -H "content-type: application/json" -d "$1" http://127.0.0.1:8787/pay; }
buy '{"planId":"p90","amount":150000,"currency":"EGP"}'
buy '{"planId":"p90","amount":100,"currency":"EGP"}'
buy '{"planId":"p90","amount":5000,"currency":"EGP"}'
~~~

~~~text الناتج
{"url":"https://pay.lab.test/s/1","charged":150000,"currency":"EGP"}
  -> 200
{"url":"https://pay.lab.test/s/2","charged":100,"currency":"EGP"}
  -> 200
{"url":"https://pay.lab.test/s/3","charged":5000,"currency":"EGP"}
  -> 200
~~~

التاني: باقة ٣ شهور بجنيه. التالت أخبث لأنه بيحصل **من غير قصد**: ٥٠ دولار ([[5000]] سنت) اتبعتت ومكتوب جنبها جنيه، فبقت ٥٠ جنيه. لوحة تحكم بتقرا سعر عملة وتبعت اسم عملة تانية بتعمل كده كل يوم.

---

## التضييق

~~~bash find.sh
grep -rnE "req\.body|request\.json\(\)" src            # what do we take from outside?
grep -rln "/pay" app dashboard src                     # who calls it?
~~~

١. **بناخد إيه من بره؟** كل [[req.body]] في مسار الدفع. طلع المبلغ والعملة ورقم الباقة.

٢. **مين بينادي المسار ده؟** لو التطبيق ولوحة الأدمن الاتنين، لازم التعديل ميوقّعش واحد فيهم. اقرا الكود اللي **بيبني** الطلب، مش سطر النداء بس.

٣. **السعر اللي العميل بيشوفه بيتحسب إزاي؟** هنا: ٣ عملات ليها سعر مكتوب، والدرهم بيتحوّل من الدولار بسعر صرف بيتغير. فحصك لازم يقبل الرقم اللي الصفحة عرضته بصدق، وإلا هترفض الزبون السليم.

---

## الحل

~~~js pay.mjs
import { plans, rates, gateway } from "./shop.mjs";

export function serverPrice(plan, currency) {
  if (Object.hasOwn(plan.prices, currency)) return { amount: plan.prices[currency], exact: true };
  if (Object.hasOwn(rates, currency)) return { amount: Math.round(plan.prices.USD * rates[currency]), exact: false };
  return null;
}

export function pay({ planId, amount, currency }) {
  const plan = Object.hasOwn(plans, planId) ? plans[planId] : undefined;
  if (!plan?.active) return { status: 404, body: { error: "PLAN_NOT_FOUND" } };
  const price = serverPrice(plan, currency);
  if (!price) return { status: 400, body: { error: "CURRENCY_NOT_SUPPORTED" } };

  // the client's number only answers "is this the price you saw?"
  const allowed = price.exact ? 0 : Math.round(price.amount * 0.03);
  if (!Number.isInteger(amount) || Math.abs(amount - price.amount) > allowed)
    return { status: 409, body: { error: "PRICE_CHANGED", price: price.amount, currency } };

  return { status: 200, body: { url: gateway.charge(price.amount, currency), charged: price.amount, currency } };
}
~~~

- [[Object.hasOwn(plan.prices, currency)]]: العملة دي مكتوبة فعلًا في الأسعار؟ [[plan.prices[currency]]] لوحدها بتلاقي حاجات زي [[constructor]] موجودة في كل object.
- [[exact]]: السعر المكتوب لازم يطابق بالقرش. المحوّل بس مسموحله فرق ٣٪، لأن سعر الصرف ممكن يتحرك بين ما الصفحة فتحت والعميل داس.
- [[Number.isInteger(amount)]]: بترفض النص، والـ [[NaN]]، والناقص، في سطر.
- [[409 PRICE_CHANGED]] ومعاه [[price]]: التطبيق يعرض «السعر اتحدّث لـ ...» بدل «حصل خطأ».
- [[gateway.charge(price.amount, ...)]]: رقم السيرفر. رقم العميل خلص دوره عند المقارنة.

~~~text الناتج
{"url":"https://pay.lab.test/s/1","charged":150000,"currency":"EGP"}
  -> 200
{"error":"PRICE_CHANGED","price":150000,"currency":"EGP"}
  -> 409
{"error":"PRICE_CHANGED","price":150000,"currency":"EGP"}
  -> 409
~~~

---

## التأكيد: الاختبار، وبعدين اختبار الاختبار

~~~js pay.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { gateway } from "./shop.mjs";
const { pay } = await import(process.env.PAY ?? "./pay.mjs");
const buy = (planId, amount, currency) => { gateway.calls.length = 0; return { ...pay({ planId, amount, currency }), sent: gateway.calls[0] }; };

test("listed price goes through", () => assert.deepEqual(buy("p90", 150000, "EGP").sent, { amount: 150000, currency: "EGP" }));
test("another listed currency goes through", () => assert.equal(buy("p30", 7500, "SAR").status, 200));
test("converted price goes through", () => assert.equal(buy("p30", 7340, "AED").status, 200));

test("one pound is refused and nothing is sent", () => { const r = buy("p90", 100, "EGP"); assert.equal(r.status, 409); assert.equal(r.sent, undefined); });
test("the price of a cheaper plan is refused", () => assert.equal(buy("p90", 60000, "EGP").status, 409));
test("a dollar number called pounds is refused", () => assert.equal(buy("p90", 5000, "EGP").status, 409));
test("a rate that moved 1%: the server's number is charged", () => assert.equal(buy("p30", 7270, "AED").sent?.amount, 7340));
test("zero, negative, text, missing", () => { for (const a of [0, -150000, "150000", undefined, NaN]) assert.equal(buy("p90", a, "EGP").status, 409, String(a)); });
test("a closed offer is refused", () => assert.equal(buy("old", 100, "EGP").status, 404));
test("a currency we don't sell in is refused", () => assert.equal(buy("p90", 150000, "XXX").status, 400));
~~~

[[process.env.PAY]] بتحدد أنهي نسخة تتجرّب. شغّلهم على الجديد:

~~~bash
node --test pay.test.mjs
~~~

~~~text الناتج
✔ listed price goes through
✔ another listed currency goes through
✔ converted price goes through
✔ one pound is refused and nothing is sent
✔ the price of a cheaper plan is refused
✔ a dollar number called pounds is refused
✔ a rate that moved 1%: the server's number is charged
✔ zero, negative, text, missing
✔ a closed offer is refused
✔ a currency we don't sell in is refused
ℹ tests 10
ℹ pass 10
ℹ fail 0
~~~

عشرة أخضر. بس هل كانوا هيمسكوا الثغرة؟ اسأل الكود القديم. في مشروع حقيقي هاته من Git: [[git show origin/main:src/pay.mjs > pay-old.mjs]].

~~~bash
PAY=./pay-old.mjs node --test pay.test.mjs        # PowerShell: $env:PAY="./pay-old.mjs"; node --test pay.test.mjs
~~~

~~~text الناتج
✔ listed price goes through
✔ another listed currency goes through
✔ converted price goes through
✖ one pound is refused and nothing is sent
✖ the price of a cheaper plan is refused
✖ a dollar number called pounds is refused
✖ a rate that moved 1%: the server's number is charged
✖ zero, negative, text, missing
✖ a closed offer is refused
✖ a currency we don't sell in is refused
ℹ tests 10
ℹ pass 3
ℹ fail 7
~~~

- **السبعة الحمر** اختبارات الأمان: كل واحد فيهم بيقع من غير الإصلاح. ده الدليل إنه بيختبر حاجة.
- **التلاتة الخضر** اختبارات الشغل العادي: شغالين قبل وبعد، يعني مكسرناش حاجة.

لو اختبار أمان نجح على القديم، هو مش بيختبر الثغرة، حتى لو اسمه بيقول كده.

---

## البدايل

~~~js loose.mjs
// the tempting shortcut: accept anything within 3%, and charge what the client sent
const real = 150000;
const loose = (amount) => (Math.abs(amount - real) <= real * 0.03 ? amount : null);
const sent = Math.ceil(real * 0.97);
console.log("client sends", sent, "-> charged", loose(sent), "| lost per sale:", (real - loose(sent)) / 100, "pounds");
~~~

~~~text الناتج
client sends 145500 -> charged 145500 | lost per sale: 45 pounds
~~~

| البديل | ليه لأ |
|---|---|
| سماحية ٣٪ على كل حاجة، وخصم رقم العميل | الناتج اللي فوق: ٤٥ جنيه خسارة في كل بيعة |
| نشيل [[amount]] من الطلب ونخصم سعرنا في سكوت | آمن. بس اللي فاتح الصفحة من امبارح يتخصم منه رقم غير اللي شافه |
| نحدد العملة من الـ IP وقت الدفع | واحد فتح الصفحة على الواي فاي ودفع على الموبايل يترفض |
| توقيع المبلغ في الصفحة | شغال، وأعقد، ولسه محتاج السيرفر يعرف السعر |

---

## الخلاصة

- اللي بييجي من العميل: **أنهي** باقة، و**أنهي** عملة. مش كام.
- رقم العميل سؤال: «ده اللي شفته؟».
- للبوابة: رقم السيرفر.
- الاختبار اللي مبيقعش على الكود القديم مبيثبتش حاجة.`,
          lines: [
            R`السعر من عندنا: مكتوب للعملة دي، أو محوّل من الدولار.`,
            R`عملة مش بنبيع بيها: وقف هنا.`,
            R`العميل شاف رقم تاني: ارفض ومعاك السعر الصح، ومتخصمش حاجة.`,
            R`المبلغ اللي بيروح للبوابة رقم السيرفر.`,
          ],
          sol: R`دوّر على [[amount]] و [[price]] و [[total]] و [[discount]] و [[quantity]] و [[role]] و [[userId]] و [[isFree]]. لو حاجة منهم بتوصل من بره وبتتخزن أو بتتبعت لبوابة، هي مرشّحة. وأكتر واحدة بتتنسي: الكمية بالسالب (تمرين ٢).

اتشغّل على Node 24. مفيش بوابة دفع حقيقية في المعمل.`,
          practice: [
            { lvl: 'سريع', t: R`**ابني:** إشعار البوابة وصل وتوقيعه سليم وبيقول «الطلب ٢ مدفوع: ١٠٠ قرش». اكتب [[onPaid]] بتقارن بالمطلوب قبل ما تفتح الباقة. ولو مش مطابق: ترفض وخلاص؟`, done: R`الطلب السليم اتفتح مرة واحدة، والناقص راح لمراجعة، ومفيش فلوس ضاعت.`, sol: R`~~~js paid.mjs
const orders = new Map([[1, { amount: 150000, currency: "EGP", status: "pending" }], [2, { amount: 150000, currency: "EGP", status: "pending" }]]);
function onPaid({ orderId, amount, currency }) {                // called after the signature check
  const o = orders.get(orderId);
  if (!o) return "unknown order";
  if (o.status === "paid") return "already paid";
  if (amount !== o.amount || currency !== o.currency) { o.status = "needs_review"; return $__btasked $__{o.amount} $__{o.currency}, got $__{amount} $__{currency}: a person looks at it$__bt; }
  o.status = "paid";
  return "opened";
}
console.log(onPaid({ orderId: 1, amount: 150000, currency: "EGP" }));
console.log(onPaid({ orderId: 1, amount: 150000, currency: "EGP" }));
console.log(onPaid({ orderId: 2, amount: 100, currency: "EGP" }));
~~~

~~~text الناتج
opened
already paid
asked 150000 EGP, got 100 EGP: a person looks at it
~~~

- التوقيع بيثبت **مين** بعت الإشعار. ومش بيقول المبلغ ده هو المطلوب.
- المبلغ المختلف مش «ارفض»: فلوس وصلت فعلًا. علّم الطلب للمراجعة، وحد يرجّع الفلوس أو يكمّلها.
- الإشعار المكرر بيرجّع [[already paid]] من غير ما يفتح تاني: البوابات بتعيد الإرسال عادي.` },
            { lvl: 'تطبيق', t: R`**حلّها:** سلة فيها كذا منتج بكميات. الأسعار من عندك، والكمية من العميل. إزاي حد يدفع أقل برضه؟ اكتب [[total(cart)]] بتقفل ده، وقارنها بالنسخة الساذجة على ٥ سلات.`, done: R`السلة اللي فيها كمية سالبة وكسر واسم غريب كلهم اترفضوا بأسامي أخطاء واضحة.`, sol: R`~~~js cart.mjs
const prices = { pen: 1500, notebook: 4000 };
const naive = (cart) => cart.reduce((sum, i) => sum + prices[i.id] * i.qty, 0);
function total(cart) {
  if (!Array.isArray(cart) || cart.length === 0 || cart.length > 50) throw new Error("BAD_CART");
  let sum = 0;
  for (const { id, qty } of cart) {
    if (!Object.hasOwn(prices, id)) throw new Error("UNKNOWN_ITEM");
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) throw new Error("BAD_QUANTITY");
    sum += prices[id] * qty;
  }
  return sum;
}
const carts = {
  normal: [{ id: "notebook", qty: 2 }, { id: "pen", qty: 1 }],
  negative: [{ id: "notebook", qty: 2 }, { id: "pen", qty: -5 }],
  half: [{ id: "notebook", qty: 0.01 }],
  strange: [{ id: "constructor", qty: 1 }],
  empty: [],
};
for (const [name, cart] of Object.entries(carts)) {
  let safe; try { safe = total(cart); } catch (e) { safe = e.message; }
  console.log(name.padEnd(9), "naive:", String(naive(cart)).padEnd(6), "checked:", safe);
}
~~~

~~~text الناتج
normal    naive: 9500   checked: 9500
negative  naive: 500    checked: BAD_QUANTITY
half      naive: 40     checked: BAD_QUANTITY
strange   naive: NaN    checked: UNKNOWN_ITEM
empty     naive: 0      checked: BAD_CART
~~~

- **الكمية بالسالب** هي الحيلة القديمة: خمس أقلام «مرتجعة» نزّلت الكشكولين من ٨٠ جنيه لخمسة.
- [[0.01]]: كشكول بـ ٤٠ جنيه اتحسب بـ ٤٠ قرش. لازم عدد صحيح.
- [[constructor]]: موجود في كل object، فالنسخة الساذجة طلّعت [[NaN]]. و [[NaN]] في مقارنة بالمبلغ بتعمل حاجات غريبة.
- الحد الأعلى ٩٩: رقم ضخم ممكن يعدّي حدود البوابة أو يفضّي المخزون. حط الرقم اللي يناسب شغلك.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار يثبت الاختبار:** زميلك كتب اختبار اسمه «refuses a cheaper amount»، بيبعت باقة مقفولة ومبلغ غلط، ويتأكد إن الـ status مش 200. بينجح على الجديد **وعلى القديم المتصلّح نصّه**. فسّر ليه، واكتبه صح.`, done: R`عرفت السبب الغلط اللي بينجّحه، والنسخة الجديدة بتقع على الكود القديم.`, sol: R`~~~js reason.mjs
// half-fixed: it learned about closed offers, and still trusts the amount
const plans = { p90: { active: true, price: 150000 }, old: { active: false, price: 100 } };
const halfFixed = ({ planId, amount }) => (!plans[planId]?.active ? { status: 404, error: "PLAN_NOT_FOUND" } : { status: 200, charged: amount });
const fixed = ({ planId, amount }) => {
  if (!plans[planId]?.active) return { status: 404, error: "PLAN_NOT_FOUND" };
  return amount === plans[planId].price ? { status: 200, charged: amount } : { status: 409, error: "PRICE_CHANGED" };
};
const weak = (pay) => pay({ planId: "old", amount: 1 }).status !== 200;
const strong = (pay) => pay({ planId: "p90", amount: 1 }).error === "PRICE_CHANGED";
for (const [name, pay] of [["half-fixed", halfFixed], ["fixed", fixed]])
  console.log(name.padEnd(10), "| weak test:", weak(pay) ? "pass" : "FAIL", "| strong test:", strong(pay) ? "pass" : "FAIL");
~~~

~~~text الناتج
half-fixed | weak test: pass | strong test: FAIL
fixed      | weak test: pass | strong test: pass
~~~

القديم المتصلّح نصّه بيرفض الباقة المقفولة، فـ status طلع 404، و «مش 200» اتحققت. المبلغ محدش بصّ عليه أصلًا. اختبار نجح **لسبب تاني**.

القاعدة: اختبار الرفض بيغيّر حاجة **واحدة** غلط (باقة مفتوحة، ومبلغ غلط)، وبيتأكد من **كود الخطأ بالظبط** ([[PRICE_CHANGED]])، ومن إن البوابة متنادتش. «مش 200» كلمة واسعة: 404 و 500 وسيرفر واقع كلهم مش 200.` },
          ],
          ref: [
            { t: "OWASP Top 10: A06 Insecure Design", url: "https://owasp.org/Top10/2025/A06_2025-Insecure_Design/" },
            { t: "OWASP WSTG: Test Business Logic Data Validation", url: "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/10-Business_Logic_Testing/01-Test_Business_Logic_Data_Validation" },
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const prices = { EGP: 150000, SAR: 19000 };
const old = (amount) => amount;
const now = (amount, currency) => (Object.hasOwn(prices, currency) && Number.isInteger(amount) && amount === prices[currency] ? prices[currency] : null);
const tries = [[150000, "EGP"], [19000, "SAR"], [100, "EGP"], [5000, "EGP"], [-150000, "EGP"], ["150000", "EGP"], [150000, "constructor"]];
console.log("old charges what it is told:", tries.filter(([a, c]) => old(a, c) !== null).length, "of", tries.length);
console.log("new charges:", tries.filter(([a, c]) => now(a, c) !== null).map(([a, c]) => a + " " + c).join(", "));`, expect: [R`old charges what it is told: 7 of 7`, R`new charges: 150000 EGP, 19000 SAR`] },
          ],
        },
        {
          cmd: "تقرير من غير where",
          title: R`الطالب شايف إيرادات المدرّس: تسريب بين المستأجرين في التقارير، واختبار بيمسك كل ثغرة مش أول واحدة`,
          pre: ["sec/1. Broken Access Control", { to: "arch/tenant_id ولا schema", why: R`يعني إيه tenant` }],
          learn: R`تكتب دالة واحدة بتجاوب «الطلب ده مسموحله يلمس فلوس مين؟» وكل مسار مالي يعدّي عليها، وتكتب اختبار بأربع أدوار بيطبع كل الثغرات اللي في الكود القديم مرة واحدة.`,
          out: R`الكود القديم: [[7 holes]]، منهم طالب بيقرا الإيرادات ومدرّسة رجّعت فلوس فاتورة زميلها. الجديد: [[all 13 checks passed]].`,
          desc: R`منصة مدرّسين معمل: كل مدرّس ليه طلاب وفواتير، ومعاه مساعدين. تقرير الإيرادات بيفلتر بـ [[teacherId]] من الجلسة، واتجرّب بحساب مدرّسة وطلع أرقامها بس. تمام.

بس جلسة **الطالب** شايلة رقم مدرّسه هي كمان. فالطالب اللي يفتح نفس اللينك بيشوف إيرادات مدرّسه. والحساب اللي ملوش رقم مدرّس أصلًا بيشوف فلوس **كل** المدرّسين.`,
          example: R`const teacherId = financeScope(user);
db.prepare("select sum(cents) from invoices where teacher_id = ?").get(teacherId);
db.prepare("select * from invoices where id = ? and teacher_id = ?").get(id, teacherId);
if (!inv) throw new Refuse(404, "NOT_FOUND");`,
          flag: "script",
          try: R`دوّر في مشروعك على السطر ده: [[if (userId) { query += ... }]] أو [[where: id ? { id } : {}]]. واسأل: لو القيمة طلعت فاضية، المستخدم بياخد إيه: ولا حاجة، ولا كل حاجة؟`,
          deep: {
            why: R`التسريب ده مبيبانش في الاستخدام: كل واحد بيفتح شاشته وبيشوف أرقامه. وبيتكتشف يوم ما حد يغيّر رقم في اللينك، أو يوم ما عميل يقول «أنا شايف أسماء ناس معرفهمش».`,
            how: R`تلات غلطات مختلفة بتدّي نفس النتيجة:

**فلتر اختياري:** [[if (teacherId) where...]]. لو القيمة ناقصة، الشرط بيختفي والاستعلام بيرجّع الكل. الأمان لازم يبقى العكس: ناقصة = ارفض.

**هوية من غير دور:** الكود سأل «رقم مدرّسك كام؟» ومسألش «انت المدرّس أصلًا؟».

**قراية بالـ id بس** (IDOR): الفاتورة بتيجي من غير ما حد يسأل بتاعة مين.`,
            when: R`أي منصة فيها أكتر من صاحب شغل على نفس القاعدة: مدارس، عيادات، متاجر. وأول حاجة تتراجع: التقارير، والـ export، والـ PDF، والاسترجاع. دي اللي بتتكتب في الآخر وبسرعة.`,
            mistakes: R`تصلّح مسار وتنسى أخوه: الفاتورة اتقفلت والـ PDF بتاعها لأ. ترجّع 403 على فاتورة غيرك و 404 على اللي مش موجودة: كده اللي بيخمّن عرف أنهي أرقام حقيقية. تدّي الأدمن «شوف الكل» من نفس المسار بالصدفة: خليه مسار لوحده وبقصد. وتختبر الـ status بس، من غير نص الخطأ (404 ممكن تيجي لأن المسار نفسه مش موجود).`
          },
          teach: R`## المعمل

Node 24 لوحده، والقاعدة [[node:sqlite]] في الذاكرة (جاهزة مع Node). ده جدول الفواتير والناس:

~~~js data.mjs
import { DatabaseSync } from "node:sqlite";
export const db = new DatabaseSync(":memory:");
db.exec($__bt
  create table invoices (id integer primary key, teacher_id int not null, student text not null, email text, cents int not null, status text not null);
  insert into invoices values
    (1, 10, 'Huda', 'huda@lab.test', 40000, 'paid'), (2, 10, 'Omar', 'omar@lab.test', 25000, 'due'),
    (3, 20, 'Mai',  'mai@lab.test',  90000, 'paid'), (4, 20, 'Ali',  'ali@lab.test',  15000, 'due');
$__bt);
// who the session cookie says you are. A student's session carries the teacher's id too.
export const sessions = {
  lina:  { role: "teacher", teacherId: 10 },
  karim: { role: "teacher", teacherId: 20 },
  sara:  { role: "assistant", teacherId: 10, can: ["finance.view"] },
  adel:  { role: "assistant", teacherId: 10, can: [] },
  huda:  { role: "student", teacherId: 10 },
  noha:  { role: "admin", teacherId: null },
};
~~~

لينا مدرّسة ١٠، وكريم مدرّس ٢٠. سارة مساعدة معاها صلاحية المالية، وعادل مساعد من غيرها. هدى طالبة عند لينا، **وجلستها فيها [[teacherId: 10]]** عشان صفحات تانية محتاجاه. ونهى أدمن.

~~~js app-old.mjs
import { db } from "./data.mjs";
export function handle(user, method, path, query = {}) {
  if (!user) return { status: 401, body: { error: "LOGIN" } };
  if (path === "/finance/summary") {
    let sql = "select count(*) as invoices, sum(cents) as cents from invoices where status = 'paid'";
    const args = [];
    if (user.teacherId) { sql += " and teacher_id = ?"; args.push(user.teacherId); }
    return { status: 200, body: { ...db.prepare(sql).get(...args) } };
  }
  const m = path.match(/^\/invoices\/(\d+)(\/refund)?$/);
  if (m) {
    const inv = db.prepare("select * from invoices where id = ?").get(m[1]);
    if (!inv) return { status: 404, body: { error: "NOT_FOUND" } };
    if (m[2] && method === "POST") { db.prepare("update invoices set status = 'refunded' where id = ?").run(m[1]); return { status: 200, body: { ok: true } }; }
    return { status: 200, body: { ...inv } };
  }
  return { status: 404, body: { error: "NOT_FOUND" } };
}
~~~

---

## العَرَض

~~~js leak.mjs
import { sessions } from "./data.mjs";
const { handle } = await import(process.argv[2]);
const show = (who, ...req) => { const r = handle(sessions[who], ...req); console.log(who.padEnd(5), req.join(" ").padEnd(20), r.status, JSON.stringify(r.body)); };
show("lina", "GET", "/finance/summary");
show("noha", "GET", "/finance/summary");
show("huda", "GET", "/finance/summary");
show("adel", "GET", "/finance/summary");
show("lina", "GET", "/invoices/3");
~~~

~~~text node leak.mjs ./app-old.mjs
lina  GET /finance/summary 200 {"invoices":1,"cents":40000}
noha  GET /finance/summary 200 {"invoices":2,"cents":130000}
huda  GET /finance/summary 200 {"invoices":1,"cents":40000}
adel  GET /finance/summary 200 {"invoices":1,"cents":40000}
lina  GET /invoices/3      200 {"id":3,"teacher_id":20,"student":"Mai","email":"mai@lab.test","cents":90000,"status":"paid"}
~~~

- لينا: ٤٠٠ جنيه، صح. لو جرّبت بحسابها بس كنت هتقول شغال.
- نهى مالهاش [[teacherId]]، فالشرط اختفى، وطلع مجموع المنصة كلها. هنا هي أدمن فمحدش لاحظ. أي حساب جديد لسه متربطش بمدرّس هيشوف نفس الرقم.
- هدى **الطالبة** شافت الإيرادات.
- عادل من غير صلاحية وشافها.
- لينا غيّرت الرقم في اللينك وشافت اسم وإيميل طالبة عند كريم.

---

## الحل: سؤال واحد، في مكان واحد

~~~js app.mjs
import { db } from "./data.mjs";

class Refuse extends Error { constructor(status, code) { super(code); this.status = status; } }

// the only way to learn whose money this request may touch
export function financeScope(user, need = "finance.view") {
  if (!user) throw new Refuse(401, "LOGIN");
  const allowed = user.role === "teacher" || (user.role === "assistant" && user.can?.includes(need));
  if (!allowed || !Number.isInteger(user.teacherId)) throw new Refuse(403, "FORBIDDEN");
  return user.teacherId;
}
function ownInvoice(id, teacherId) {
  const inv = db.prepare("select * from invoices where id = ? and teacher_id = ?").get(id, teacherId);
  if (!inv) throw new Refuse(404, "NOT_FOUND");
  return inv;
}

const routes = [
  ["GET", /^\/finance\/summary$/, (user) => {
    const teacherId = financeScope(user);
    return { ...db.prepare("select count(*) as invoices, coalesce(sum(cents), 0) as cents from invoices where status = 'paid' and teacher_id = ?").get(teacherId) };
  }],
  ["GET", /^\/invoices\/(\d+)$/, (user, id) => ({ ...ownInvoice(id, financeScope(user)) })],
  ["POST", /^\/invoices\/(\d+)\/refund$/, (user, id) => {
    const teacherId = financeScope(user, "finance.refund");
    const r = db.prepare("update invoices set status = 'refunded' where id = ? and teacher_id = ? and status = 'paid'").run(ownInvoice(id, teacherId).id, teacherId);
    if (r.changes !== 1) throw new Refuse(409, "NOT_PAID");
    return { ok: true };
  }],
];

export function handle(user, method, path) {
  try {
    for (const [verb, re, run] of routes) { const m = path.match(re); if (m && verb === method) return { status: 200, body: run(user, ...m.slice(1)) }; }
    throw new Refuse(404, "NO_ROUTE");
  } catch (e) {
    if (e instanceof Refuse) return { status: e.status, body: { error: e.message } };
    throw e;
  }
}
~~~

- [[financeScope]] بترجّع رقم المدرّس أو **بترمي**. مفيش حالة تالتة، فمفيش كود بعدها يقدر ينسى يفحص [[null]].
- بتسأل عن الدور الأول، وبعدين الصلاحية، وبعدين الرقم. وجود الرقم في الجلسة مش صلاحية.
- [[need]]: القراية [[finance.view]] والاسترجاع [[finance.refund]]. سارة بتشوف ومبترجّعش فلوس.
- [[and teacher_id = ?]] **جوه الاستعلام**. مش بنجيب الفاتورة وبعدين نقارن: كده مفيش لحظة بيانات غيرك فيها في إيدك، ومفيش سطر [[if]] يتنسي.
- فاتورة غيرك بترجّع [[404 NOT_FOUND]]، بالظبط زي رقم مش موجود.
- [[coalesce(sum(cents), 0)]]: مدرّس جديد من غير فواتير ياخد صفر مش [[null]].
- [[class Refuse extends Error]]: خطأ معاه الـ status. و [[handle]] بيمسكه ويحوّله لرد، وأي خطأ تاني يفضل خطأ حقيقي.

~~~text node leak.mjs ./app.mjs
lina  GET /finance/summary 200 {"invoices":1,"cents":40000}
noha  GET /finance/summary 403 {"error":"FORBIDDEN"}
huda  GET /finance/summary 403 {"error":"FORBIDDEN"}
adel  GET /finance/summary 403 {"error":"FORBIDDEN"}
lina  GET /invoices/3      404 {"error":"NOT_FOUND"}
~~~

الأدمن اترفضت هنا بالقصد: تقرير المنصة كلها مسار تاني، ليه اسم وصلاحية لوحده.

---

## التأكيد: اختبار بيكمّل بعد أول ثغرة

~~~js tenant.check.mjs
// SOFT=1 prints every hole instead of stopping at the first one
import { sessions, db } from "./data.mjs";
const { handle } = await import(process.env.APP ?? "./app.mjs");
let bad = 0;
const check = (name, got, want) => {
  if (got === want) return;
  bad++;
  const line = $__bt$__{name}: got $__{got}, want $__{want}$__bt;
  if (!process.env.SOFT) { console.log("FAILED", line); process.exit(1); }
  console.log("HOLE", line);
};
const call = (who, method, path) => { const r = handle(sessions[who], method, path); return r.status + (r.body.error ? " " + r.body.error : ""); };

check("teacher reads her summary", call("lina", "GET", "/finance/summary"), "200");
check("her numbers are hers", handle(sessions.lina, "GET", "/finance/summary").body.cents, 40000);
check("assistant with finance.view", call("sara", "GET", "/finance/summary"), "200");
check("teacher opens her invoice", call("lina", "GET", "/invoices/1"), "200");

check("student reads finance", call("huda", "GET", "/finance/summary"), "403 FORBIDDEN");
check("assistant without finance.view", call("adel", "GET", "/finance/summary"), "403 FORBIDDEN");
check("someone with no teacher id", call("noha", "GET", "/finance/summary"), "403 FORBIDDEN");
check("teacher opens another's invoice", call("lina", "GET", "/invoices/3"), "404 NOT_FOUND");
check("same answer as a missing one", call("lina", "GET", "/invoices/999"), "404 NOT_FOUND");
check("assistant with view only refunds", call("sara", "POST", "/invoices/1/refund"), "403 FORBIDDEN");
check("teacher refunds another's invoice", call("lina", "POST", "/invoices/3/refund"), "404 NOT_FOUND");
check("and it is still paid", db.prepare("select status from invoices where id = 3").get().status, "paid");
check("visitor", call("nobody", "GET", "/finance/summary"), "401 LOGIN");
console.log(bad ? $__bt$__{bad} holes$__bt : "all 13 checks passed");
process.exitCode = bad ? 1 : 0;
~~~

- أول أربع فحوص: الناس اللي **ليها** حق لسه شغالة.
- الباقي: كل دور ومعاه اللي مينفعوش. ومع كل رفض نص الخطأ، مش الرقم بس.
- «نفس رد اللي مش موجود» و «ولسه [[paid]]»: بنتأكد من **الأثر** في القاعدة، مش من الرد بس.

جرّبه على الكود القديم. من Git: [[git show origin/main:src/app.mjs > app-old.mjs]].

~~~bash
APP=./app-old.mjs node tenant.check.mjs
~~~

~~~text الناتج
FAILED student reads finance: got 200, want 403 FORBIDDEN
~~~

الاختبار العادي بيقف عند أول غلطة. هل الباقي بيمسك حاجة؟ مش عارفين. [[SOFT=1]] بيخلّيه يطبع ويكمّل:

~~~bash
APP=./app-old.mjs SOFT=1 node tenant.check.mjs      # PowerShell: $env:APP="./app-old.mjs"; $env:SOFT="1"
~~~

~~~text الناتج
HOLE student reads finance: got 200, want 403 FORBIDDEN
HOLE assistant without finance.view: got 200, want 403 FORBIDDEN
HOLE someone with no teacher id: got 200, want 403 FORBIDDEN
HOLE teacher opens another's invoice: got 200, want 404 NOT_FOUND
HOLE assistant with view only refunds: got 200, want 403 FORBIDDEN
HOLE teacher refunds another's invoice: got 200, want 404 NOT_FOUND
HOLE and it is still paid: got refunded, want paid
7 holes
~~~

٧ ثغرات، وكل سطر هنا أثبت إن الفحص بتاعه حقيقي. وأخطرهم الأخيرتين: لينا رجّعت فلوس فاتورة كريم فعلًا، و [[refunded]] في القاعدة. وعلى الجديد:

~~~text node tenant.check.mjs
all 13 checks passed
~~~

---

## البدايل

| البديل | رأينا |
|---|---|
| نصلّح كل مسار بـ [[if]] | هيتنسي في المسار الجاي |
| نشيل [[teacherId]] من جلسة الطالب | تنضيف كويس، ومبيحلش [[/invoices/3]] |
| RLS أو tenant extension | سور تاني قوي (وحدة «multi-tenant SaaS» في تاب «بناء مشروع كامل»). القاعدة هترفض حتى لو نسيت |
| UUID بدل أرقام | بيصعّب التخمين، ومبيمنعش حد معاه اللينك |

---

## الخلاصة

1. الفلتر الناقص = ارفض، مش «هات الكل».
2. الدور قبل الرقم.
3. صاحب الصف جوه الـ [[where]].
4. فاتورة غيرك زي فاتورة مش موجودة.
5. الاختبار يتشغّل على القديم ويطبع **كل** الثغرات.`,
          lines: [
            R`رقم المدرّس بعد فحص الدور والصلاحية، أو خطأ. أول سطر في كل مسار مالي.`,
            R`التقرير: الشرط مكتوب دايمًا، مش «لو موجود».`,
            R`الفاتورة برقمها **وبصاحبها** في نفس الاستعلام.`,
            R`مش بتاعتك أو مش موجودة: نفس الرد.`,
          ],
          sol: R`لو القيمة الفاضية بتشيل الشرط، المستخدم بياخد كل حاجة. الشكل ده اسمه fail open (بيفتح لما يتلخبط). اقلبه: القيمة ناقصة = [[403]].

في Prisma خد بالك: [[where: { teacherId: undefined }]] معناها «من غير شرط» مش «اللي قيمته فاضية» (من وثائقهم). نفس الفخ من غير [[if]] ظاهر.

اتشغّل على Node 24 و SQLite. الفكرة هي هي مع Express و MySQL أو Postgres.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من الـ ١٣ فحص، ٦ بينجحوا على الكود القديم. أربعة منهم «الشغل العادي». إيه الاتنين التانيين، وليه مبيمسكوش حاجة هنا؟ وهل تشيلهم؟`, done: R`سمّيت الاتنين وقررت.`, sol: R`[["same answer as a missing one"]] و [["visitor"]]. القديم كان بيرجّع 404 لرقم مش موجود، و 401 لزائر، وده صح.

متشيلهمش: الأول هو **نص** القاعدة (النص التاني: فاتورة غيرك بترجّع نفس الرد)، والاتنين مع بعض هما اللي بيثبتوا إن مفيش فرق يتخمّن. والتاني بيحرس من حد يشيل فحص الدخول بكرة. بس اعرف إنهم مش دليل على الإصلاح ده.

قاعدة عامة: كل فحص يا إما بيقع على القديم، يا إما عندك جملة بتقول ليه موجود.` },
            { lvl: 'تطبيق', t: R`**ابني:** إنشاء فاتورة: [[{ studentId, cents }]]. القديمة بتجيب الطالب بالرقم وترجّع اسمه وإيميله. اكتب اللي بترفض طالب مدرّس تاني، ومبترجّعش غير اللي الشاشة محتاجاه.`, done: R`طالبة كريم بترجّع 404 من غير اسمها، وطالبة لينا بترجّع 201.`, sol: R`~~~js create.mjs
import { db, sessions } from "./data.mjs";
import { financeScope } from "./app.mjs";
db.exec($__btcreate table students (id integer primary key, teacher_id int not null, name text, email text);
  insert into students values (7, 10, 'Huda', 'huda@lab.test'), (8, 20, 'Mai', 'mai@lab.test');$__bt);

function createOld(user, { studentId, cents }) {
  const s = db.prepare("select * from students where id = ?").get(studentId);
  const r = db.prepare("insert into invoices (teacher_id, student, email, cents, status) values (?, ?, ?, ?, 'due')").run(user.teacherId, s.name, s.email, cents);
  return { status: 201, body: { id: Number(r.lastInsertRowid), student: s.name, email: s.email } };
}
function create(user, { studentId, cents }) {
  const teacherId = financeScope(user, "finance.create");
  if (!Number.isInteger(cents) || cents <= 0) return { status: 400, body: { error: "BAD_AMOUNT" } };
  const s = db.prepare("select id, name from students where id = ? and teacher_id = ?").get(studentId, teacherId);
  if (!s) return { status: 404, body: { error: "STUDENT_NOT_FOUND" } };
  const r = db.prepare("insert into invoices (teacher_id, student, cents, status) values (?, ?, ?, 'due')").run(teacherId, s.name, cents);
  return { status: 201, body: { id: Number(r.lastInsertRowid), student: s.name } };
}
console.log("old, someone else's student:", createOld(sessions.lina, { studentId: 8, cents: 5000 }));
console.log("new, someone else's student:", create(sessions.lina, { studentId: 8, cents: 5000 }));
console.log("new, her own student       :", create(sessions.lina, { studentId: 7, cents: 5000 }));
~~~

~~~text الناتج
old, someone else's student: { status: 201, body: { id: 5, student: 'Mai', email: 'mai@lab.test' } }
new, someone else's student: { status: 404, body: { error: 'STUDENT_NOT_FOUND' } }
new, her own student       : { status: 201, body: { id: 6, student: 'Huda' } }
~~~

- في القديمة، لينا مش بس عملت فاتورة لطالبة كريم: **الرد نفسه** سلّمها الاسم والإيميل. تجرّب الأرقام من ١ لـ ١٠٠٠ وتاخد قايمة طلاب المنصة.
- الجديدة بتدوّر على الطالب بصاحبه، والرد فيه الاسم بس.
- أي رقم جاي في الـ body ([[studentId]]، [[courseId]]، [[planId]]) محتاج نفس السؤال. الناس بتفتكر رقم اللينك وتنسى رقم الـ body.` },
            { lvl: 'تحدي', t: R`**ابني أداة:** سكربت بيقرا ملفات الكود ويطلّع كل جملة SQL بتلمس جدول ليه صاحب ومش مذكور فيها [[teacher_id]]. شغّله على القديم والجديد.`, done: R`٣ سطور من القديم وصفر من الجديد، وعارف نقطة ضعفه.`, sol: R`~~~js scan.mjs
// every SQL string that touches a tenant table and never mentions the tenant
import fs from "node:fs";
const TABLES = /\b(?:from|join|update|into)\s+(invoices|students)\b/i;
let found = 0;
for (const file of process.argv.slice(2)) {
  fs.readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    for (const [, , sql] of line.matchAll(/(["'$__bt])((?:select|insert|update|delete).*?)\1/gi))
      if (TABLES.test(sql) && !/teacher_id/.test(sql)) { found++; console.log($__bt$__{file}:$__{i + 1}  $__{sql.slice(0, 70)}$__bt); }
  });
}
console.log(found, "to look at");
process.exitCode = found ? 1 : 0;
~~~

~~~text الناتج
app-old.mjs:5  select count(*) as invoices, sum(cents) as cents from invoices where s
app-old.mjs:12  select * from invoices where id = ?
app-old.mjs:14  update invoices set status = 'refunded' where id = ?
3 to look at
~~~

- الـ regex الأولى بتلاقي النصوص اللي بتبدأ بكلمة SQL، و [[\1]] معناها «اقفل بنفس علامة التنصيص اللي فتحت».
- أول استعلام في التقرير طلع مع إنه «متصلّح» في سطر تاني بـ [[if]]. ده صح: شرط الصاحب مش مكتوب جواه، وده كان أصل المشكلة.
- **ضعفه:** جملة مقسومة على كذا سطر، أو استعلام بـ ORM، مش هيشوفهم. و [[teacher_id]] في الـ [[select]] بس هتخدعه. ده جرس بيقولك تبص فين، مش إثبات. الإثبات هو [[tenant.check.mjs]].

حطه في الـ CI: exit code 1 لو لقى حاجة، والاستثناء المقصود (تقرير الأدمن) في ملف لوحده مش داخل الفحص.` },
          ],
          ref: [
            { t: "OWASP Top 10: A01 Broken Access Control", url: "https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/" },
            { t: "OWASP: Authorization Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" },
            { t: "Node.js: SQLite", url: "https://nodejs.org/api/sqlite.html" },
            { t: "Prisma Docs: Null and undefined", url: "https://www.prisma.io/docs/orm/prisma-client/special-fields-and-types/null-and-undefined" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const rows = [{ t: 10, cents: 40000 }, { t: 20, cents: 90000 }];
const sum = (list) => list.reduce((a, r) => a + r.cents, 0);
const old = (u) => sum(rows.filter((r) => !u.teacherId || r.t === u.teacherId));
const now = (u) => {
  const ok = u.role === "teacher" || (u.role === "assistant" && u.can?.includes("finance.view"));
  return ok && Number.isInteger(u.teacherId) ? sum(rows.filter((r) => r.t === u.teacherId)) : "FORBIDDEN";
};
const people = { teacher: { role: "teacher", teacherId: 10 }, student: { role: "student", teacherId: 10 }, unlinked: { role: "teacher", teacherId: null }, helper: { role: "assistant", teacherId: 10, can: [] } };
for (const [who, u] of Object.entries(people)) console.log(who, "old", old(u), "new", now(u));`, expect: [R`teacher old 40000 new 40000`, R`student old 40000 new FORBIDDEN`, R`unlinked old 130000 new FORBIDDEN`, R`helper old 40000 new FORBIDDEN`] },
          ],
        },
      ]
    }
]);
