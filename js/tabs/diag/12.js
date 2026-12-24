// تكملة تاب diag: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/diag/01.js (شرح حقول الدرس في أوله)
MORE("diag", [
    {
      t: "أعطال من غير ولا error",
      l: 3,
      n: "داتا وهمية غطّت على استعلام بايظ، وخدمة واقعة من شهور والموقع شغّال، وشرط أمان قفل على نفسه ٦ أسابيع",
      goal: [R`تلاقي العطل اللي مبيقولش إنه عطل: الشاشة شكلها سليم، واللوج مفيهوش error، والأرقام غلط.`],
      items: [
        {
          cmd: "fallback ساكت بيخبّي العطل",
          title: R`لوحة التحكم عارضة طلب من عميلة مش موجودة، والطلبات الحقيقية مش باينة`,
          pre: [{ to: "sweng/catch {}", why: R`بلع الـ error في الكود. هنا نفس الغلطة بس بتبان على الشاشة كأنها داتا` }, "diag/الدفع مش بيتم: اللوج والداتابيز قبل الكود"],
          learn: R`تفرّق بين «مفيش داتا» و «معرفناش نجيب الداتا» و «الداتا أهي»، وتكشف رقم وهمي على الشاشة بأمرين، وتكتب fallback بيشتغل وبيزعق في نفس الوقت.`,
          out: R`لوحة قديمة بتقول [[Orders: 1]] في ٣ حالات مختلفة تمامًا. والجديدة بتقول الحالة بالاسم، وخدمة واقعة من شهور بقت سطر واحد في اللوج و [["status":"degraded"]] في [[/health]].`,
          desc: R`صاحب المتجر بيسأل: «مين Mona Demo دي؟ عندها طلب بـ ١٢٥٠ ومش لاقيها في التليفون». ولا ليها وجود. الطلبات الحقيقية تلاتة، ومش ظاهرين خالص.

حد كتب داتا تجريبية وقت التصميم، وسابها «لو الاستعلام رجع فاضي أو وقع». يوم ما الاستعلام وقع بجد، الشاشة عرضت كذبة شكلها ممتاز. ومفيش error في أي حتة، لأن الكود عمل بالظبط اللي اتقاله.`,
          example: R`grep -rnE "FALLBACK|Demo|example\.com|[+-][0-9.]+%" src
node old/dashboard.js
BROKEN=1 node old/dashboard.js
BROKEN=1 node new/dashboard.js
node new/currency.js`,
          try: R`افتح لوحة تحكم في مشروعك، وغيّر اسم الجدول في استعلام واحد (على جهازك) وشوف الشاشة. لو لسه شكلها طبيعي، فأنت لقيته. وشغّل سطر الـ [[grep]] اللي في المثال على فولدر الكود.`,
          deep: {
            why: R`الموقع الواقع حد بيبلّغ عنه في دقيقة. الموقع اللي بيعرض رقم غلط بثقة ممكن يفضل شهور، والناس بتاخد عليه قرارات.`,
            how: R`أي مكان بيجيب داتا ليه ٤ حالات: لسه بيحمّل، ووقع، ورجع فاضي، ورجع بداتا. الـ [[if (error || data.length === 0)]] بيخبط حالتين مختلفتين في بعض، وبعدها [[FALLBACK]] بيخبطهم في التالتة.

والـ fallback نفسه مش غلط. الغلط إنه **ساكت**. القاعدة: القيمة البديلة مسموحة لو (١) متنفعش تتفهم إنها حقيقية، و (٢) حد هيعرف إنها اشتغلت.`,
            when: R`fallback بيرجّع «أول عملة» أو صورة افتراضية: مقبول، ومعاه سطر لوج. fallback بيرجّع أرقام مبيعات، أو أسامي، أو صلاحيات: ممنوع.`,
            mistakes: R`[["trend: +17.5%"]] مكتوبة في الكود «لحد ما نربطها». لوج بيقول [[error: 403]] من غير نص الرد، والنص فيه السبب بالحرف. سطر error لكل طلب: ١٠ آلاف سطر زي بعض محدش بيقراهم. زرار بيقول «اتقبل» من غير ما يبص كام صف اتغيّر. وتصلّح الاستعلام وتسيب الـ [[FALLBACK]] مكانه للمرة الجاية.`
          },
          teach: R`## الحالة الأولى: لوحة الطلبات

المعمل قاعدة SQLite صغيرة جوه Node، فيها ٣ طلبات. ومتغيّرين بيعملوا العطل: [[BROKEN]] بيغيّر اسم عمود (زي migration حد نزّله)، و [[EMPTY]] بيسيب الجدول فاضي.

~~~js lab.js
const { DatabaseSync } = require("node:sqlite");
const http = require("node:http");

// the real orders. BROKEN=1: the column was renamed by a migration and the dashboard still asks for the old name
function openDb() {
  const db = new DatabaseSync(":memory:");
  db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT, total INTEGER)");
  if (!process.env.EMPTY) db.exec("INSERT INTO orders (customer, total) VALUES ('Sara', 300), ('Karim', 120), ('Nour', 90)");
  if (process.env.BROKEN) db.exec("ALTER TABLE orders RENAME COLUMN customer TO customer_name");
  return db;
}
const query = (db, sql) => { try { return { data: db.prepare(sql).all(), error: null }; } catch (error) { return { data: null, error }; } };

// a geo service whose account was suspended
const geo = () => new Promise((ok) => {
  const s = http.createServer((req, res) => { res.writeHead(403, { "content-type": "application/json" }); res.end('{"error":"account_not_verified"}'); });
  s.listen(0, "127.0.0.1", () => ok({ url: $__bthttp://127.0.0.1:$__{s.address().port}$__bt, close: () => { s.close(); s.closeAllConnections(); } }));
});
module.exports = { openDb, query, geo };
~~~

~~~js old/dashboard.js
const { openDb, query } = require("../lab.js");

const FALLBACK = [{ id: 1042, customer: "Mona Demo", total: 1250 }];
const stats = { trend: "+17.5%" };

function orders(db) {
  const { data, error } = query(db, "SELECT id, customer, total FROM orders");
  if (error || data.length === 0) return FALLBACK;
  return data;
}

const rows = orders(openDb());
console.log($__btOrders: $__{rows.length}   sales trend $__{stats.trend}$__bt);
for (const r of rows) console.log($__bt  #$__{r.id} $__{r.customer} $__{r.total}$__bt);
~~~

~~~text الناتج
$ node old/dashboard.js
Orders: 3   sales trend +17.5%
  #1 Sara 300
  #2 Karim 120
  #3 Nour 90
$ BROKEN=1 node old/dashboard.js
Orders: 1   sales trend +17.5%
  #1042 Mona Demo 1250
$ EMPTY=1 node old/dashboard.js
Orders: 1   sales trend +17.5%
  #1042 Mona Demo 1250
~~~

حالتين مختلفتين تمامًا (الاستعلام بايظ، والمتجر لسه جديد) شكلهم **واحد بالحرف**. وفي الاتنين فيه عميلة وهمية ونسبة مبيعات وهمية.

### التضييق: الشاشة بتقول إيه، والداتا بتقول إيه؟

1. **عدّ من المصدر:** [[SELECT count(*) FROM orders]] من برّه التطبيق. قال ٣، والشاشة قالت ١. اتأكدنا إن المشكلة بين القاعدة والشاشة، مش في الداتا.
2. **دوّر على القيمة نفسها في الكود:** لو اسم العميلة مش في القاعدة، يبقى جاي من ملف.

~~~text grep -rnE "FALLBACK|Demo|example\.com|[+-][0-9.]+%" old
old/dashboard.js:3:const FALLBACK = [{ id: 1042, customer: "Mona Demo", total: 1250 }];
old/dashboard.js:4:const stats = { trend: "+17.5%" };
old/dashboard.js:8:  if (error || data.length === 0) return FALLBACK;
~~~

سطرين كشفوا الاتنين: الطلب، و [[+17.5%]] اللي كان واقف على الرقم ده من يوم ما الموقع اتعمل. [[-E]] بتفهم [[|]] كـ «أو»، و [[[+-][0-9.]+%]] = علامة وبعدها رقم وبعده ٪.

3. **السبب الأصلي:** لسه محتاجين نعرف الاستعلام وقع ليه، والكود رمى الـ [[error]]. وده أول حاجة التصليح بيرجّعها.

### التصليح: كل حالة باسمها

~~~js new/dashboard.js
const { openDb, query } = require("../lab.js");

function orders(db) {
  const { data, error } = query(db, "SELECT id, customer, total FROM orders");
  if (error) return { state: "error", message: error.message };
  if (data.length === 0) return { state: "empty" };
  return { state: "ready", rows: data };
}

function show(result) {
  if (result.state === "error") return $__btOrders could not be loaded: $__{result.message}  [try again]$__bt;
  if (result.state === "empty") return "No orders yet";
  return result.rows.map((r) => $__bt#$__{r.id} $__{r.customer} $__{r.total}$__bt).join("\n");
}
console.log(show(orders(openDb())));
~~~

~~~text الناتج
$ node new/dashboard.js
#1 Sara 300
#2 Karim 120
#3 Nour 90
$ BROKEN=1 node new/dashboard.js
Orders could not be loaded: no such column: customer  [try again]
$ EMPTY=1 node new/dashboard.js
No orders yet
~~~

في السطر التاني السبب اتقال لوحده: العمود اتغيّر اسمه. (في تطبيق للزباين الرسالة دي تروح للوج، والشاشة تقول «حصلت مشكلة، جرّب تاني». دي لوحة لصاحب الشغل فبنعرضها.)

**بديل مرفوض:** نحط علامة «تجريبي» على الطلب الوهمي. هيفضل بيغطي على الخطأ، والعلامة هتقع في أول تصميم جديد. الداتا التجريبية مكانها seed في قاعدة التطوير.

---

## الحالة التانية: خدمة واقعة من شهور ومحدش لاحظ

الموقع بيعرف بلد الزائر من خدمة خارجية، ويختار العملة. الحساب بتاعنا في الخدمة اتقفل:

~~~js old/currency.js
const { geo } = require("../lab.js");

const CURRENCY = { EG: "EGP", SA: "SAR", AE: "AED" };
async function countryOf(url, ip) {
  const res = await fetch($__bt$__{url}/$__{ip}$__bt);
  if (!res.ok) { console.error("Geo API error:", res.status); return null; }
  return (await res.json()).country;
}
(async () => {
  const api = await geo();
  for (const ip of ["192.0.2.10", "198.51.100.7", "203.0.113.5"]) {
    const country = await countryOf(api.url, ip);
    console.log(ip, "->", CURRENCY[country] ?? "EGP");
  }
  api.close();
})();
~~~

~~~text node old/currency.js
Geo API error: 403
192.0.2.10 -> EGP
Geo API error: 403
198.51.100.7 -> EGP
Geo API error: 403
203.0.113.5 -> EGP
~~~

الموقع شغّال. كل الناس في الخليج شايفة أسعار بالجنيه، ومحدش اشتكى لأن محدش عارف إن المفروض غير كده. واللوج بيقول [[403]]: مفتاح غلط؟ حظر؟ الـ IP؟

اللي كان لازم يتعمل من الأول إننا نشوف **نص** الرد:

~~~text curl -s -w "\nHTTP %{http_code}\n" "<url>/198.51.100.7"
{"error":"account_not_verified"}
HTTP 403
~~~

السبب مكتوب: الحساب عندهم محتاج تأكيد. مفيش سطر كود محتاج يتغيّر.

### fallback بيزعق

~~~js new/currency.js
const { geo } = require("../lab.js");

const CURRENCY = { EG: "EGP", SA: "SAR", AE: "AED" };
const health = { geo: { ok: 0, failed: 0, since: null, last: null } };

function failed(name, why) {
  const h = health[name];
  if (h.failed++ === 0) { h.since = new Date().toISOString(); console.error($__bt$__{name} started failing: $__{why}$__bt); }
  h.last = why;
}
function worked(name) {
  const h = health[name];
  if (h.failed) console.error($__bt$__{name} is back after $__{h.failed} failures$__bt);
  h.ok++; h.failed = 0; h.since = h.last = null;
}

async function countryOf(url, ip) {
  try {
    const res = await fetch($__bt$__{url}/$__{ip}$__bt, { signal: AbortSignal.timeout(1500) });
    const body = await res.text();
    if (!res.ok) throw new Error($__btHTTP $__{res.status} $__{body.slice(0, 200)}$__bt);
    worked("geo");
    return JSON.parse(body).country;
  } catch (e) { failed("geo", e.message); return null; }
}
(async () => {
  const api = await geo();
  for (const ip of ["192.0.2.10", "198.51.100.7", "203.0.113.5"]) {
    const country = await countryOf(api.url, ip);
    console.log(ip, "->", CURRENCY[country] ?? "EGP", country ? "" : "(guessed)");
  }
  const { since, ...rest } = health.geo;
  console.log("/health:", JSON.stringify({ status: rest.failed ? "degraded" : "ok", geo: rest }));
  api.close();
})();
~~~

~~~text node new/currency.js
geo started failing: HTTP 403 {"error":"account_not_verified"}
192.0.2.10 -> EGP (guessed)
198.51.100.7 -> EGP (guessed)
203.0.113.5 -> EGP (guessed)
/health: {"status":"degraded","geo":{"ok":0,"failed":3,"last":"HTTP 403 {\"error\":\"account_not_verified\"}"}}
~~~

- القيمة البديلة لسه موجودة: الموقع ميقعش عشان خدمة عملة. بس بقت [[(guessed)]]، فالصفحة تقدر تعرض زرار «غيّر العملة».
- **سطر عند أول فشل وسطر عند الرجوع**، مش سطر لكل طلب. والسطر فيه نص الرد.
- [[/health]] بقى فيه [[degraded]] (شغّال ناقص). والمراقبة بتبعت رسالة لو فضل كده ساعة.
- [[AbortSignal.timeout(1500)]]: من غيره خدمة بطيئة كانت هتعلّق الصفحة كلها.

### وبعدين: نجدّد الحساب ولا نشيل الخدمة؟

| | خدمة خارجية | قاعدة عناوين على السيرفر |
|---|---|---|
| الشغل دلوقتي | تأكيد الحساب | ملف وتحديث شهري ومكتبة |
| ممكن تقف فجأة؟ | آه، زي ما حصل | لأ، بس بتقدم لو التحديث وقف |
| عناوين الزوار | بتروح لطرف تالت | بتفضل عندك |
| الدقة | قيسها | قيسها (التمرين التالت) |

ومفيش إجابة واحدة. بس القرار بيتاخد بالجدول ده، مش بـ «الخدمة دي وحشة». ولو اخترت ملف جاهز، اقرا الـ README والـ LICENSE **بعد** ما ينزل: ملفات كتير منها وقف تحديثها أو ليها شرط نسبة للمصدر.`,
          lines: [
            R`دوّر على أي داتا وهمية في الكود: ثوابت باسم [[FALLBACK]]، وإيميلات [[example.com]]، ونسب مكتوبة بإيد.`,
            R`اللوحة والاستعلام سليم: ٣ طلبات.`,
            R`نفس اللوحة والاستعلام بايظ: طلب واحد وهمي، ومفيش أي error. ده العطل كله.`,
            R`الجديدة في نفس الموقف: بتقول معرفتش تجيب الطلبات، وليه.`,
            R`الخدمة الخارجية واقعة: الموقع شغّال، والوقعة باينة في سطر واحد وفي [[/health]].`,
          ],
          sol: R`المكان اللي بيتنسى: الكروت اللي فوق (إجمالي، نسبة، نمو). الجدول بيتربط بالقاعدة لأن الناس بتدوس عليه، والنسبة بتفضل من التصميم.

اتشغّل على Node 24.22 ([[node:sqlite]] جواه).`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** تقييم مطعم ممكن يكون [[4.5]]، أو [[0]] بجد، أو لسه ماجاش ([[undefined]])، أو متسجّل فاضي ([[null]]). املا الجدول لـ [[v || 5]] و [[v ?? 5]] و [[v ?? "no rating"]]. وأنهي واحدة تنزّلها على الموقع؟`, done: R`عرفت مين بيحوّل صفر لخمس نجوم، وليه التانية لسه كذبة.`, sol: R`~~~js ways.js
const rating = { "real 4.5": 4.5, "real 0": 0, "not loaded": undefined, "saved empty": null };
const ways = {
  "v || 5": (v) => v || 5,
  "v ?? 5": (v) => v ?? 5,
  "v ?? \"no rating\"": (v) => v ?? "no rating",
};
console.log("".padEnd(18), Object.keys(rating).map((k) => k.padEnd(12)).join(""));
for (const [name, f] of Object.entries(ways)) console.log(name.padEnd(18), Object.values(rating).map((v) => String(f(v)).padEnd(12)).join(""));
~~~

~~~text node ways.js
                   real 4.5    real 0      not loaded  saved empty 
v || 5             4.5         5           5           5           
v ?? 5             4.5         0           5           5           
v ?? "no rating"   4.5         0           no rating   no rating   
~~~

[[||]] بتبدّل أي حاجة «فاضية» ومنها الصفر: أسوأ مطعم في المدينة خد خمس نجوم. و [[??]] بتبدّل [[null]] و [[undefined]] بس.

بس التانية لسه غلط: مطعم محدش قيّمه عليه ٥ نجوم. المشكلة مش في العلامة، المشكلة إن القيمة البديلة **شكلها حقيقي**. التالتة بترجّع كلام مستحيل يتفهم إنه تقييم.` },
            { lvl: 'تطبيق', t: R`**«اتقبل» لطلب مش موجود:** الأدمن داس «اقبل» على الطلب الوهمي #1042 والشاشة قالت تمام. اكتب [[accept(id)]] ترمي error لو متغيّرش صف واحد بالظبط، وقارنها بالقديمة.`, done: R`القديمة قالت [[accepted]] على حاجة مش موجودة، والجديدة قالت كام صف اتغيّر.`, sol: R`~~~js accept.js
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE orders (id INTEGER PRIMARY KEY, status TEXT); INSERT INTO orders VALUES (1, 'new'), (2, 'new')");

const update = db.prepare("UPDATE orders SET status = 'accepted' WHERE id = ?");
function acceptOld(id) {
  update.run(id);
  return "accepted";
}
function accept(id) {
  const { changes } = update.run(id);
  if (changes !== 1) throw new Error($__btorder $__{id}: expected to change 1 row, changed $__{changes}$__bt);
  return "accepted";
}
console.log("old #1042:", acceptOld(1042));
for (const id of [1, 1042]) {
  try { console.log($__btnew #$__{id}:$__bt, accept(id)); } catch (e) { console.log($__btnew #$__{id}: ERROR$__bt, e.message); }
}
console.log(db.prepare("SELECT id, status FROM orders").all().map((r) => $__bt$__{r.id}=$__{r.status}$__bt).join(", "));
~~~

~~~text node accept.js
old #1042: accepted
new #1: accepted
new #1042: ERROR order 1042: expected to change 1 row, changed 0
1=accepted, 2=new
~~~

[[UPDATE]] مطابقش أي صف = نجاح عند قاعدة البيانات. هي عملت اللي اتطلب: غيّرت كل الصفوف اللي بالشرط ده، وهم صفر. فالسؤال بتاعك انت، والإجابة في [[changes]] (وفي Postgres [[rowCount]]، وفي Prisma [[count]] مع [[updateMany]]).

ولو بتستخدم Supabase أو أي API: نفس الحاجة، وفوقها إن سياسة صلاحيات ممكن تخلّي العدد صفر من غير error. اطلب الصفوف اللي اتغيّرت وعدّها.` },
            { lvl: 'تحدي', t: R`**قيس البديل بنفسك:** عندك جدولين بيحوّلوا العنوان لبلد، والبائع بيقول «متطابقين تقريبًا». خد ١٠٠ ألف عنوان عشوائي وقارن: الاتفاق الكلي كام؟ و**لكل بلد** كام؟ والاختلافات رايحة فين؟`, done: R`رقم كلي شكله كويس، وتحته بلد نص عناوينها مختلف عليها.`, sol: R`~~~js compare.js
// two made-up tables that turn an address (0..65535) into a country; every range is [from, country]
const A = [[0, "EG"], [20000, "SA"], [32000, "AE"], [40000, "KW"], [44000, "US"]];
const B = [[0, "EG"], [19900, "SA"], [30500, "AE"], [34000, "US"], [38000, "AE"], [40000, "KW"], [42500, "US"]];
const of = (table, ip) => table.findLast(([from]) => ip >= from)[1];

let a = 9;
const next = () => (a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff) >>> 8 & 0xffff;

const seen = {};
for (let i = 0; i < 100000; i++) {
  const ip = next(), one = of(A, ip), two = of(B, ip);
  const s = (seen[one] ??= { all: 0, same: 0, other: {} });
  s.all++;
  if (one === two) s.same++; else s.other[two] = (s.other[two] ?? 0) + 1;
}
const all = Object.values(seen).reduce((s, x) => s + x.all, 0), same = Object.values(seen).reduce((s, x) => s + x.same, 0);
console.log($__bttogether: $__{((100 * same) / all).toFixed(1)}% agree on $__{all} addresses$__bt);
for (const [country, s] of Object.entries(seen).sort()) console.log($__bt $__{country}: $__{((100 * s.same) / s.all).toFixed(1)}%$__bt, Object.entries(s.other).map(([c, n]) => $__bt$__{n} say $__{c}$__bt).join(", "));
~~~

~~~text node compare.js
together: 89.1% agree on 100000 addresses
 AE: 49.8% 6206 say US
 EG: 99.5% 159 say SA
 KW: 62.0% 2339 say US
 SA: 87.9% 2205 say AE
 US: 100.0% 
~~~

٨٩٪ مع بعض، وده الرقم اللي كان هيتكتب في الإيميل. لو جمهورك في الإمارات، الرقم بتاعك ٤٩٫٨٪: رمي عملة معدنية.

والعمود الأخير بيقول تسأل على إيه: الاختلاف رايح لـ [[US]]، وفي الجداول الحقيقية دي غالبًا عناوين شركات استضافة كبيرة (سيرفرات) مش بيوت ناس. فالخطوة الجاية تاخد عيّنة من عناوين زوارك الحقيقيين من اللوج، مش عناوين عشوائية، وتشوف الرقم.

الجدولين هنا مخترعين وصغيرين. الطريقة نفسها بتشتغل على ملفين حقيقيين بملايين العناوين.` },
          ],
          ref: [
            { t: "MDN: Nullish coalescing operator (??)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing" },
            { t: "Node.js: node:sqlite", url: "https://nodejs.org/api/sqlite.html" },
            { t: "MDN: Response.ok", url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/ok" },
            { t: "grep(1)", url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const FALLBACK = [{ customer: "Demo" }];
const old = ({ data, error }) => (error || data.length === 0 ? FALLBACK : data).map((r) => r.customer).join();
const now = ({ data, error }) => (error ? "error: " + error : data.length ? data.map((r) => r.customer).join() : "empty");
for (const [name, r] of Object.entries({ ok: { data: [{ customer: "Sara" }] }, broken: { data: null, error: "no column" }, empty: { data: [] } }))
  console.log(name, "| old:", old(r), "| new:", now(r));
console.log(0 || 5, 0 ?? 5, null ?? "no rating");`, expect: [R`broken | old: Demo | new: error: no column`, R`empty | old: Demo | new: empty`, R`5 0 no rating`] },
          ],
        },
        {
          cmd: "الحماية علّقت للأبد",
          title: R`«لو أكتر من ٣٠ اختفوا متقفلش حد»: شرط أمان وقّف الشغل ٦ أسابيع`,
          pre: [{ to: "diag/fallback ساكت بيخبّي العطل", why: R`عطل من غير error. هنا اللوج بيقول الحقيقة ومحدش قراها` }, { to: "data/UPDATE", why: R`التصليح كله في SQL` }],
          learn: R`تكتشف حماية اتقفلت على نفسها، وتعرف ليه شرط على رقم **متراكم** ممكن ميفكّش أبدًا، وتبدّله بختم وقت ومهلة، وتشخّص قاعدة شغّالة من غير ما تكتب فيها حرف.`,
          out: R`محاكاة ٥ تشغيلات على Postgres: القديمة قفلت **صفر** وسابت ٤٨ عضو نشط بالغلط، والجديدة قفلت الـ ٤٨ ومقفلتش حد يوم ما القايمة رجعت فاضية.`,
          desc: R`نادي عنده سكربت جرد أسبوعي: أي عضو مبقاش في قايمة المشتركين يتقفل حسابه. عضو كلّمهم متضايق: «اشتراكي خلص من شهر ونص ولسه بتبعتولي رسايل». دوّرنا: لسه [[active]].

الجرد شغّال كل أسبوع، ومبيقعش، ومفيش ولا error في اللوج. والسبب سطر أمان حد حطّه بنية ممتازة: «لو أكتر من ٣٠ اختفوا مرة واحدة، يبقى القايمة بايظة، متقفلش حد».`,
          example: R`SELECT status, count(*) FROM members GROUP BY status;
SELECT count(*) FROM members WHERE status = 'active' AND id NOT IN (SELECT id FROM seen);
UPDATE members SET missing_since = NULL WHERE missing_since IS NOT NULL AND id IN (SELECT id FROM seen);
UPDATE members SET missing_since = now()
WHERE status = 'active' AND missing_since IS NULL AND id NOT IN (SELECT id FROM seen);
UPDATE members SET status = 'closed'
WHERE status = 'active' AND missing_since <= now() - interval '3 hours';`,
          try: R`دوّر في مشروعك على شرط بيوقّف شغل: [[if (count > LIMIT) return]] أو «skip». واسأل: لو الشرط ده اتحقق النهارده، **إيه اللي هيخلّيه يفك بكرة؟** لو الإجابة «حد ياخد باله»، انت في نفس القصة.`,
          deep: {
            why: R`شروط الأمان بتتكتب بعد كارثة، ومحدش بيراجعها تاني لأنها «أمان». ولما بتقفل، بتقفل في سكوت، لأن شغلتها إن مفيش حاجة تحصل.`,
            how: R`الشرط بيقيس «كام واحد مختفي»، والرقم ده فيه الجداد **واللي اتأجّلوا من المرات اللي فاتت**. أول مرة ٤٥ عدّوا الحد فاتأجّلوا. المرة الجاية الـ ٤٥ لسه موجودين، ومعاهم ٣ جداد. الرقم بيزيد بس، والحد ثابت، فالشرط عمره ما هيفك.

القاعدة: أي حماية بتقول «كله أو ولا حاجة» على حالة بتتراكم، لازم يبقى ليها مخرج مكتوب.`,
            when: R`جرد، ومزامنة بين نظامين، ومسح قديم، وإرسال جماعي، و circuit breaker. أي شغل دوري فيه «لو العدد غريب، وقّف».`,
            mistakes: R`ترفع الحد لـ ٢٠٠: نفس القصة بعد كام شهر. تشيل الحماية خالص: أول يوم القايمة ترجع فاضية هتقفل النادي كله. لوج بيقول [[0 closed]] بنفس شكل السطر الناجح. تشخّص بـ [[SELECT *]] على جدول ناس: الأعداد كفاية، والأسامي والتليفونات مش محتاجها. وتشغّل نسخة تصليح والجرد شغّال في نفس اللحظة.`
          },
          teach: R`## التضييق

**١. عضو واحد، وأعمدة الحالة بس.** الشكوى من عضو محدد، فشفنا صفّه: [[active]]، ومش في القايمة. يبقى الغلط في اللي المفروض **يقفله**، مش في اللي بيبعت الرسايل.

**٢. الجرد بيشتغل؟ وبيقع؟**

~~~text inventory.log
[2026-11-02 09:00] inventory: 74 closed, 0 postponed
[2026-11-09 09:00] inventory: 0 closed, 45 postponed
[2026-11-16 09:00] inventory: 0 closed, 51 postponed
[2026-11-23 09:00] inventory: 0 closed, 63 postponed
[2026-11-30 09:00] inventory: 0 closed, 90 postponed
[2026-12-07 09:00] inventory: 0 closed, 118 postponed
[2026-12-14 09:00] inventory: 0 closed, 143 postponed
~~~

~~~bash log.sh
grep -c "Traceback\|ERROR" inventory.log
grep -c " closed" inventory.log
grep -v " 0 closed" inventory.log
tail -1 inventory.log
~~~

~~~text bash log.sh
0
7
[2026-11-02 09:00] inventory: 74 closed, 0 postponed
[2026-12-14 09:00] inventory: 0 closed, 143 postponed
~~~

- صفر أخطاء، و ٧ تشغيلات. لو وقفنا هنا كنا هنقول «الجرد سليم».
- [[grep -v " 0 closed"]] = هات السطور اللي **مفيهاش** الجملة دي. يعني: امتى آخر مرة قفل حد بجد؟ مرة واحدة، من ٦ أسابيع. وده اليوم اللي بعده اتضاف شرط الأمان.
- و [[postponed]] من ٤٥ لـ ١٤٣، وعمره ما نزل. رقم بيزيد بس = حاجة بتتراكم ومحدش بيفضّيها.

**٣. الكود:**

~~~sql old.sql
-- close every active member that is not in the list, but never more than 30 at once
WITH gone AS (
  SELECT id FROM members WHERE status = 'active' AND id NOT IN (SELECT id FROM seen)
), closed AS (
  UPDATE members SET status = 'closed'
  WHERE id IN (SELECT id FROM gone) AND (SELECT count(*) FROM gone) <= 30
  RETURNING id
)
SELECT (SELECT count(*) FROM closed) AS closed,
       (SELECT count(*) FROM gone) - (SELECT count(*) FROM closed) AS postponed;
~~~

[[gone]] كل نشط مش في القايمة. و [[closed]] بتقفلهم **لو** عددهم ٣٠ أو أقل. [[WITH]] بتسمّي نتيجة وتستخدمها تحت، و [[RETURNING]] بيرجّع الصفوف اللي اتغيّرت عشان نعدّها.

([[NOT IN]] هنا آمنة لأن [[seen.id]] مفتاح أساسي، ومستحيل يبقى فيه [[NULL]]. لو العمود بتاعك ممكن يبقى فيه [[NULL]] واحد بس، [[NOT IN]] بترجّع **صفر صفوف** من غير أي خطأ، والجرد هيقف بنفس الهدوء ده. ساعتها اكتب [[NOT EXISTS (SELECT 1 FROM seen s WHERE s.id = members.id)]].)

---

## المعمل: نفس الأسابيع على النسختين

~~~bash
docker run -d --rm --name lab-pg -e POSTGRES_PASSWORD=lab postgres:18
docker exec lab-pg mkdir -p /lab
docker cp . lab-pg:/lab
docker exec -w /lab lab-pg bash weeks.sh old.sql
~~~

(استنى كام ثانية بعد أول سطر لحد ما القاعدة تقوم. ومن Git Bash على ويندوز حط [[MSYS_NO_PATHCONV=1]] قدام الأوامر اللي فيها [[/lab]].)

~~~sql setup.sql
SET client_min_messages = warning;
DROP TABLE IF EXISTS members, seen;
CREATE TABLE members (id int PRIMARY KEY, status text NOT NULL DEFAULT 'active', missing_since timestamptz);
CREATE TABLE seen (id int PRIMARY KEY);
INSERT INTO members (id) SELECT generate_series(1, 300);
~~~

~~~bash weeks.sh
# weeks.sh <old.sql|new.sql>: five runs. "list" is what the folder shows on that day
sql() { psql -U postgres -qAt -F ' | ' "$@"; }
run() { # run <when> <what happened> <condition for who is in the list>
  sql -c "TRUNCATE seen; INSERT INTO seen SELECT id FROM generate_series(1, 300) id WHERE $3"
  echo "$1  $2  ->  $(sql -v now="$1" -f "$script")"
}
script=$1
sql -f setup.sql
echo "when              what happened               closed | left open"
run "2027-01-04 09:00" "45 left in one week       " "id > 45"
run "2027-01-11 09:00" "3 more left               " "id > 48"
run "2027-01-18 09:00" "nobody left               " "id > 48"
run "2027-01-25 09:00" "the list came back empty  " "false"
run "2027-01-25 13:00" "the list is fine again    " "id > 48"
echo "active now: $(sql -c "SELECT count(*) FROM members WHERE status = 'active'") (252 people are really here)"
~~~

كل [[run]] بيكتب مين في القايمة في اليوم ده، ويشغّل الجرد بتاريخ متحدد ([[-v now=…]])، فمش محتاجين نستنى أسابيع. و [[-qAt]] بيطبع القيم من غير جدول.

~~~text bash weeks.sh old.sql
when              what happened               closed | left open
2027-01-04 09:00  45 left in one week         ->  0 | 45
2027-01-11 09:00  3 more left                 ->  0 | 48
2027-01-18 09:00  nobody left                 ->  0 | 48
2027-01-25 09:00  the list came back empty    ->  0 | 300
2027-01-25 13:00  the list is fine again      ->  0 | 48
active now: 300 (252 people are really here)
~~~

صفر في كل التشغيلات. وبص على الأسبوع التالت: **محدش مشي**، والحماية لسه قافلة على ناس الأسبوع الأول.

---

## التصليح: ختم ومهلة

الحماية كانت بتحاول تجاوب سؤال سليم: «ده غياب حقيقي ولا القايمة رجعت بايظة المرة دي؟». العدد مبيجاوبش السؤال ده. **الوقت** بيجاوبه: العطل بيروح في التشغيلة اللي بعدها، واللي مشي بيفضل ماشي.

~~~sql new.sql
BEGIN;
-- back in the list: forget that it was missing
UPDATE members SET missing_since = NULL
WHERE missing_since IS NOT NULL AND id IN (SELECT id FROM seen);

-- missing for the first time: write when, close nobody
UPDATE members SET missing_since = :'now'
WHERE status = 'active' AND missing_since IS NULL AND id NOT IN (SELECT id FROM seen);

-- still missing in a later run, at least 3 hours after the first time: close
WITH closed AS (
  UPDATE members SET status = 'closed'
  WHERE status = 'active' AND missing_since <= :'now'::timestamptz - interval '3 hours'
  RETURNING id
)
SELECT (SELECT count(*) FROM closed) AS closed,
       (SELECT count(*) FROM members m WHERE status = 'active' AND missing_since IS NOT NULL
          AND NOT EXISTS (SELECT 1 FROM closed c WHERE c.id = m.id)) AS waiting;
COMMIT;
~~~

تلات خطوات بالترتيب، جوه transaction واحدة:

1. اللي ظهر تاني، ختمه يتمسح. ده بيصلّح أي عطل لوحده.
2. اللي اختفى أول مرة، ياخد ختم بالوقت ومبيتقفلش. (ومن اللحظة دي نقدر نوقّف الرسايل عنه، قبل القفل.)
3. اللي لسه مختفي وختمه بقاله ٣ ساعات، يتقفل. يعني اتأكد غيابه في تشغيلتين.

[[:'now']] متغيّر psql بيدخل كنص بين علامتين. في الشغل الحقيقي مكانها [[now()]].

~~~text bash weeks.sh new.sql
when              what happened               closed | left open
2027-01-04 09:00  45 left in one week         ->  0 | 45
2027-01-11 09:00  3 more left                 ->  45 | 3
2027-01-18 09:00  nobody left                 ->  3 | 0
2027-01-25 09:00  the list came back empty    ->  0 | 252
2027-01-25 13:00  the list is fine again      ->  0 | 0
active now: 252 (252 people are really here)
~~~

- أول أسبوع: ٤٥ اتختموا. تاني أسبوع: اتقفلوا، والتلاتة الجداد اتختموا. **مهما كان العدد** بيمشي.
- يوم ٢٥ القايمة رجعت فاضية: ٢٥٢ اتختموا، ومحدش اتقفل. وبعد ٤ ساعات رجعت، والأختام كلها اتمسحت.
- الأرقام في الآخر بتساوي الحقيقة.

**بدايل مرفوضة:**

| الاقتراح | ليه لأ |
|---|---|
| الحد يبقى ٢٠٠ | نفس القفل، بعد كام شهر |
| عدّ الجداد بس | أحسن، بس يوم موسم يخلص فيه ٥٠ اشتراك هيقفل برضه |
| شيل الحماية | قايمة فاضية مرة واحدة = كل الناس اتقفلت |

ولسه فيه ثغرة: لو القايمة فضلت فاضية **تشغيلتين**؟ التمرين التالت.

## ميرجعش تاني

- سطر اللوج بقى فيه [[left open]]، وتنبيه لو أقدم ختم عدّى أسبوع: [[min(missing_since)]].
- اختبارين دايمين: عطل مرة ورجوع (محدش يتقفل)، واختفاء كبير حقيقي (يتقفل بعد المهلة). التاني هو اللي كان ناقص.`,
          lines: [
            R`الأعداد بس، من غير أي بيانات شخصية.`,
            R`كام نشط والمفروض ميبقاش نشط؟ لو الرقم ده بيكبر كل أسبوع، فيه قفل واقف.`,
            R`اللي رجع يظهر، ختمه بيتمسح. لازم تبقى **قبل** القفل، وإلا هتقفل حد غاب ساعة ورجع.`,
            R`الختم: أول مرة نلاحظ إنه اختفى.`,
            R`[[missing_since IS NULL]] مهمة: من غيرها كل تشغيلة هتجدّد الختم، والمهلة عمرها ما هتخلص.`,
            R`القفل نفسه…`,
            R`…بس للي عدّى على ختمه ٣ ساعات. الشرط على وقت كل واحد، مش على عددهم.`,
          ],
          sol: R`أماكن تانية هتلاقي فيها نفس الشكل: «لو الـ queue أكبر من ١٠٠٠ متستقبلش» ومفيش حد بيفضّيها، و «بعد ٥ محاولات غلط اقفل الحساب» من غير مدة، و lock file فضل من عملية ماتت.

اتشغّل على Postgres 18 في Docker.`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** من [[inventory.log]] اللي فوق، اكتب أمر واحد بيرجّع exit 1 لو آخر ٣ تشغيلات كلهم [[0 closed]] وعدد الـ [[postponed]] في الأخيرة مش صفر. ده التنبيه اللي كان هيوفّر ٦ أسابيع.`, done: R`على اللوج ده بيقول [[stuck]] ويخرج بـ 1، ولو زوّدت سطر فيه [[143 closed, 0 postponed]] بيخرج بـ 0.`, sol: R`~~~bash stuck.sh
awk '{ zero = ($4 == 0) ? zero + 1 : 0; waiting = $6 }
     END { if (NR == 0) { print "the log is empty"; exit 2 }
           if (zero >= 3 && waiting > 0) { print "stuck: " zero " runs closed nobody, " waiting " waiting"; exit 1 } print "ok" }' "$1"
echo "exit $?"
~~~

~~~text الناتج
stuck: 6 runs closed nobody, 143 waiting
exit 1
--- + 143 closed, 0 postponed
ok
exit 0
--- لوج فاضي
the log is empty
exit 2
~~~

[[awk]] بتقسم السطر على المسافات: [[$4]] عدد المقفولين و [[$6]] المتأجّلين. [[zero]] بتعدّ كام سطر صفر ورا بعض، وأي قفل حقيقي بيصفّرها.

الشرطين مع بعض: صفر مقفولين لوحده ممكن يكون أسبوع هادي. صفر مقفولين **وناس مستنية** ٣ مرات ورا بعض ملوش تفسير غير إن فيه حاجة قافلة.

و [[NR]] عدد السطور اللي [[awk]] قراها. لو صفر، الجرد نفسه مبيشتغلش أو المسار غلط، فالتنبيه لازم يقول كده بدل ما يقول [[ok]] على لوج مقراهوش (درس «0 نتيجة مش دليل» في تاب quality).` },
            { lvl: 'تطبيق', t: R`**شخّص من غير ما تلمس:** اكتب [[diagnose.sql]] يتشغّل على القاعدة الحقيقية بأمان: يتأكد إن الجرد مش شغّال دلوقتي (نفس الـ advisory lock رقم 4711)، ويقفل الكتابة على نفسه، ويطبع أعداد بس. واثبت إنه مش هيعرف يكتب.`, done: R`آخر سطر محاولة [[UPDATE]] مقصودة، و Postgres رفضها.`, sol: R`~~~sql diagnose.sql
SELECT pg_try_advisory_lock(4711) AS free \gset
\if :free
  \echo 'lock: free, nobody is running the inventory'
\else
  \echo 'lock: an inventory is running now, try again later'
  \quit
\endif
SET default_transaction_read_only = on;
SELECT status, count(*), count(missing_since) AS stamped, min(missing_since)::date AS oldest FROM members GROUP BY status ORDER BY status;
SELECT count(*) AS active_but_not_in_the_list FROM members WHERE status = 'active' AND id NOT IN (SELECT id FROM seen);
UPDATE members SET status = 'closed' WHERE id = 1;
~~~

~~~text psql -U postgres -f diagnose.sql (بعد أسابيع النسخة القديمة)
lock: free, nobody is running the inventory
SET
 status | count | stamped | oldest 
--------+-------+---------+--------
 active |   300 |       0 | 
(1 row)

 active_but_not_in_the_list 
----------------------------
                         48
(1 row)

psql:diagnose.sql:11: ERROR:  cannot execute UPDATE in a read-only transaction
~~~

- [[pg_try_advisory_lock]] قفل بالاتفاق: رقم الجرد بياخده وهو شغّال. [[try]] = متستناش، قول آه أو لأ. ولازم الجرد نفسه ياخد **نفس الرقم**، وإلا القفل ده مبيحميش حاجة. والقفل بيفضل معاك لحد ما الجلسة تقفل، يعني لو سيبت [[psql]] مفتوح الجرد مش هيعرف يبدأ: شخّص واقفل.
- [[\gset]] بتحط النتيجة في متغيّر، و [[\if]] بتختار بيها. دي أوامر [[psql]] مش SQL.
- [[default_transaction_read_only]] بتخلّي أي كتابة بعدها تترفض، حتى لو لصقت سطر غلط من مكان تاني. (حماية من نفسك، مش حماية أمنية: أي حد يقدر يرجّعها. للأمان الحقيقي يوزر صلاحياته قراية بس.)

السطر الأخير موجود هنا عشان نثبت إن الحماية شغّالة. شيله من النسخة اللي هتستخدمها.` },
            { lvl: 'تحدي', t: R`**عطل يوم كامل:** القايمة فاضية في تشغيلتين بينهم ٤ ساعات. النسخة الجديدة هتعمل إيه؟ جرّب، وبعدين زوّد شرط يوقف لو القايمة أصغر من نص النشطين، **ومعاه مخرج** عشان متعملش نفس الغلطة تاني.`, done: R`من غير الشرط: صفر نشط. وبيه: ٣٠٠. والمخرج شغّال لما تطلبه بالاسم.`, sol: R`~~~bash outage.sh
# the source is down for a whole day: the list is empty in two runs, 4 hours apart
sql() { psql -U postgres -qAt -F ' | ' "$@"; }
sql -f setup.sql
for when in "2027-02-01 09:00" "2027-02-01 13:00"; do
  sql -c "TRUNCATE seen"
  echo "$when  empty list  ->  $(sql -v now="$when" -f "$1" 2>&1 | tail -1)"
done
echo "active: $(sql -c "SELECT count(*) FROM members WHERE status = 'active'")"
~~~

~~~text bash outage.sh new.sql
2027-02-01 09:00  empty list  ->  0 | 300
2027-02-01 13:00  empty list  ->  300 | 0
active: 0
~~~

كل النادي اتقفل. المهلة بتحمي من عطل قصير، ومش من عطل أطول منها.

~~~sql new2.sql (اللي زاد في الأول، وبعده new.sql زي ما هو)
\set ON_ERROR_STOP on
-- a reading this small is a broken source, not 150 people leaving: stop, change nothing, and say so
SELECT (SELECT count(*) FROM seen) < 0.5 * (SELECT count(*) FROM members WHERE status = 'active') AND :'accept' <> 'yes' AS suspicious,
       (SELECT count(*) FROM seen) AS got, (SELECT count(*) FROM members WHERE status = 'active') AS expected \gset
\if :suspicious
  \echo 'STOPPED: the list has' :got 'people and we have' :expected 'active. If it is real, run again with accept=yes'
  \quit
\endif
~~~

وفي السكربت بنبعت [[-v accept=no]] (أو [[yes]]) جنب [[now]].

~~~text بـ accept=no
2027-02-01 09:00  empty list  ->  STOPPED: the list has 0 people and we have 300 active. If it is real, run again with accept=yes
2027-02-01 13:00  empty list  ->  STOPPED: the list has 0 people and we have 300 active. If it is real, run again with accept=yes
active: 300
~~~

~~~text بـ accept=yes
2027-02-01 09:00  empty list  ->  0 | 300
2027-02-01 13:00  empty list  ->  300 | 0
active: 0
~~~

ليه دي مش نفس الغلطة القديمة؟ تلات فروق:

1. بتقيس **القراية** (القايمة اللي وصلت)، مش الرصيد المتراكم. أول ما القايمة ترجع سليمة، الشرط بيفك لوحده.
2. بتقول [[STOPPED]] بصوت عالي وفيها الرقمين، مش [[0 closed]].
3. ليها مخرج مكتوب جوه الرسالة: إنسان بص وقال «آه ده حقيقي».

وبص على الناتج الأخير: [[accept=yes]] من غير ما حد يبص بجد = نفس الكارثة. المخرج لازم يبقى قرار، مش حاجة بتتكتب في cron.` },
          ],
          ref: [
            { t: "PostgreSQL: UPDATE", url: "https://www.postgresql.org/docs/current/sql-update.html" },
            { t: "PostgreSQL: Data-Modifying Statements in WITH", url: "https://www.postgresql.org/docs/current/queries-with.html" },
            { t: "PostgreSQL: Advisory Locks", url: "https://www.postgresql.org/docs/current/explicit-locking.html" },
            { t: "PostgreSQL: psql", url: "https://www.postgresql.org/docs/current/app-psql.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const weeks = [255, 252, 252, 0, 252];   // how many people the list shows each run
const run = (step) => { const m = Array.from({ length: 300 }, () => ({ active: true, since: null })); weeks.forEach((n, w) => step(m, (i) => i >= 300 - n, w * 10)); return m.filter((x) => x.active).length; };
const old = (m, here) => { const gone = m.filter((x, i) => x.active && !here(i)); if (gone.length <= 30) gone.forEach((x) => { x.active = false; }); };
const now = (m, here, t) => m.forEach((x, i) => { if (here(i)) x.since = null; else if (x.since === null) x.since = t; else if (x.active && t - x.since >= 3) x.active = false; });
console.log("old leaves active:", run(old), "| new leaves active:", run(now), "| really here: 252");`, expect: [R`old leaves active: 300 | new leaves active: 252`] },
          ],
        },
      ]
    },
]);
