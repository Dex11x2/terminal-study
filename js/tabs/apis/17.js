// تكملة تاب apis: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/apis/01.js (شرح حقول الدرس في أوله)
MORE("apis", [
    {
      t: "التكامل مع خدمة مش بتاعتك",
      l: 3,
      n: "شكل الخطأ الحقيقي، و mock متسجّل من الخدمة نفسها، وتحديثات بتوصل بالعكس، وتوقيع متجرّب بمثال رسمي",
      goal: [R`تكتب كود التعامل مع خدمة خارجية على ردودها الحقيقية، مش على تخيّلك للـ docs.`],
      projects: [
        { lvl: 'صغير', t: R`[[probe.mjs]]: أخطاءهم شكلها إيه بجد؟`, what: R`أداة بتاخد عنوان خدمة وكام طلب قراية، وتطلّع لكل واحد: الـ status، ونوع الرد، وسبب الخطأ مستخبي فين جوه الـ body. من غير ما تطبع مفتاحك، ومن غير ما تعمل أي حاجة عندهم. من درس «جرّب خطأ الخدمة الحقيقي».`, done: R`٥ أخطاء من خدمة واحدة طلعوا بـ ٤ أشكال مختلفة، وواحد منهم كان [[200]]، والمفتاح اتبدّل بـ [[<key>]]، وطلب [[POST]] اترفض.`, sol: R`## شكله

~~~text bash demo
$ API_KEY=lab-key node probe.mjs probes.json
it works       HTTP 200  application/json
               status="on_the_way"
no key         HTTP 401  application/json
               message="Missing token"
wrong key      HTTP 401  application/json
               error.code="invalid_token"  error.detail="token wrong is not known"
missing one    HTTP 200  application/json   <- 200, but the body says it failed
               error.code="not_found"  error.detail="asked with <key>"
busy           HTTP 429  application/json
               errors[0].type="rate_limit"
               retry-after: 30
behind them    HTTP 502  text/html (not JSON)
               <html><title>502 Bad Gateway</title></html>
silent         no answer: TimeoutError
new shipment   REFUSED: POST may create something real on their side
exit 1
~~~

بص على مكان السبب: [[message]]، وبعدها [[error.code]]، وبعدها [[errors[0].type]]، وبعدها صفحة HTML. لو كتبت [[body.error.code]] من الـ docs بس، هيشتغل في اتنين من الخمسة.

## الكود

~~~js probe.mjs
// node probe.mjs <probes.json>: what do their errors really look like? read-only requests, the key never printed
import fs from "node:fs";
const { base, probes } = JSON.parse(fs.readFileSync(process.argv[2], "utf8")), key = process.env.API_KEY ?? "";
const mask = (s) => (key ? s.replaceAll(key, "<key>") : s);

// every place in the body whose name sounds like a reason: error.code, message, errors[0].type
function reasons(v, at = "") {
  if (v === null || typeof v !== "object") return [];
  return Object.entries(v).flatMap(([k, x]) => {
    const p = Array.isArray(v) ? $__bt$__{at}[$__{k}]$__bt : at ? $__bt$__{at}.$__{k}$__bt : k;
    return typeof x === "object" ? reasons(x, p) : /code|error|message|reason|status|type|detail/i.test(k) ? [$__bt$__{p}=$__{JSON.stringify(x)}$__bt] : [];
  });
}
for (const p of probes) {
  if ((p.method ?? "GET") !== "GET") { console.log($__bt$__{p.name.padEnd(14)} REFUSED: $__{p.method} may create something real on their side$__bt); process.exitCode = 1; continue; }
  const auth = { good: $__btBearer $__{key}$__bt, wrong: "Bearer wrong" }[p.key];
  let res, text;
  try { res = await fetch(base + p.path, { headers: auth ? { authorization: auth } : {}, signal: AbortSignal.timeout(3000), redirect: "manual" }); text = await res.text(); }
  catch (e) { console.log($__bt$__{p.name.padEnd(14)} no answer: $__{e.cause?.code ?? e.name}$__bt); continue; }
  let body, kind = (res.headers.get("content-type") ?? "no type").split(";")[0];
  try { body = JSON.parse(text); } catch { kind += " (not JSON)"; }
  const lies = res.ok && body && (body.ok === false || body.success === false || body.error) ? "   <- 200, but the body says it failed" : "";
  console.log($__bt$__{p.name.padEnd(14)} HTTP $__{res.status}  $__{kind}$__{lies}\n$__{" ".repeat(15)}$__{mask(body ? reasons(body).slice(0, 4).join("  ") || $__btkeys: $__{Object.keys(body)}$__bt : text.trim().slice(0, 70) || "(empty)")}$__bt);
  const wait = res.headers.get("retry-after"); if (wait) console.log($__bt$__{" ".repeat(15)}retry-after: $__{wait}$__bt);
}
~~~

~~~json probes.json
{
  "base": "http://127.0.0.1:4300",
  "probes": [
    { "name": "it works",     "path": "/v1/shipments/1",   "key": "good" },
    { "name": "no key",       "path": "/v1/shipments/1" },
    { "name": "wrong key",    "path": "/v1/shipments/1",   "key": "wrong" },
    { "name": "missing one",  "path": "/v1/shipments/404", "key": "good" },
    { "name": "busy",         "path": "/v1/busy" },
    { "name": "behind them",  "path": "/v1/down" },
    { "name": "silent",       "path": "/v1/slow" },
    { "name": "new shipment", "path": "/v1/shipments", "method": "POST" }
  ]
}
~~~

والخدمة المخترعة اللي جرّبنا عليها (شغّلها في ترمنال تاني: [[node parcel.mjs]]):

~~~js parcel.mjs
// an invented shipping company that answers the way real ones do: five errors, four shapes
import http from "node:http";
const json = (res, status, body, more = {}) => { res.writeHead(status, { "content-type": "application/json; charset=utf-8", ...more }); res.end(JSON.stringify(body)); };
http.createServer((req, res) => {
  const auth = req.headers.authorization;
  if (req.url === "/v1/slow") return;
  if (req.url === "/v1/busy") return json(res, 429, { errors: [{ type: "rate_limit", title: "Too many requests" }] }, { "retry-after": "30" });
  if (req.url === "/v1/down") { res.writeHead(502, { "content-type": "text/html" }); return res.end("<html><title>502 Bad Gateway</title></html>"); }
  if (!auth) return json(res, 401, { message: "Missing token" });
  if (auth !== "Bearer lab-key") return json(res, 401, { error: { code: "invalid_token", detail: $__bttoken $__{auth.slice(7)} is not known$__bt } });
  if (req.url === "/v1/shipments/1") return json(res, 200, { ok: true, id: 1, status: "on_the_way" });
  json(res, 200, { ok: false, error: { code: "not_found", detail: $__btasked with $__{auth.slice(7)}$__bt } });
}).listen(4300, () => console.log("parcel on 4300"));
~~~

## ليه كده

- **قراية بس:** أي حاجة غير [[GET]] بتترفض في الكود نفسه، مش بالاتفاق. [[POST]] ممكن يعمل شحنة بجد.
- **[[mask]]:** فيه خدمات بترجّع المفتاح جوه رسالة الخطأ (زي [[missing one]] هنا). والناتج ده غالبًا هتلزقه في شات أو issue.
- **المفتاح من البيئة ([[API_KEY]])** مش من [[probes.json]]، عشان الملف ده تقدر تعمله commit.
- **[[reasons]] بتلف جوه الـ body كله:** بتطلّع المسار بالحرف، فتنسخه في الكود.
- **«200 بس بيقول فشل»:** أخطر شكل، لأن [[if (res.ok)]] بتصدّقه.

## غلطة شائعة

تكتب المفتاح الحقيقي في الأمر نفسه ([[API_KEY=… node …]]). الترمنال بيحفظ كل أمر في ملف الـ history، والمفتاح هيفضل هناك. حطه في ملف [[.env]] جوه [[.gitignore]]، وشغّل [[node --env-file=.env probe.mjs probes.json]].

## استخدمها بأدب

طلب واحد لكل حالة كفاية. [[busy]] متستفزّهاش عند خدمة حقيقية (يعني متبعتش ألف طلب عشان تشوف [[429]])، دي خد شكلها من الـ docs.` },
        { lvl: 'صغير', t: R`[[verify.js]]: توقيع webhook، والإجابة مش من عندك`, what: R`موديول بيقول الرسالة دي من الخدمة فعلًا ولا حد بيمثّل: على البايتات زي ما وصلت، ومبيقعش مع أي header غريب، وأول اختبار فيه مثال منشور في docs GitHub بإجابته. من درس «جرّب خطأ الخدمة الحقيقي».`, done: R`المثال الرسمي عدّى، ونفس الداتا لما اتكتبت تاني بـ [[JSON.stringify]] اترفضت، و ٩ اختبارات خضرا.`, sol: R`## شكله

~~~text bash demo
$ node try.js
accepted: e1 سارة
  signed by them → HTTP 200

refused: the signature is wrong
  same data, written again by JSON.stringify → HTTP 401

refused: no signature
  no signature at all → HTTP 401

$ node --test verify.test.js
✔ the official sample is accepted
✔ one extra new line is a different body
✔ another secret is refused
✔ header missing: refused, not a crash
✔ header empty: refused, not a crash
✔ header short: refused, not a crash
✔ header old algorithm: refused, not a crash
✔ an empty secret stops the program
✔ parsed JSON is a mistake of ours, and it says so
ℹ tests 9
ℹ pass 9
ℹ fail 0
ℹ skipped 0
~~~

الحالة التانية هي اللي بتضيّع الأيام: نفس البيانات بالظبط، بس المسافات وآخر سطر راحوا. التوقيع معمول على **بايتات**، مش على معنى.

## الكود

~~~js verify.js
// verify(secret, rawBody, header) → { ok } or { ok: false, why }: the header looks like "sha256=<64 hex letters>"
const crypto = require("node:crypto");
function verify(secret, raw, header) {
  if (!secret) throw new Error("no webhook secret: refusing to run, because an empty secret accepts a signature anyone can make");
  if (!Buffer.isBuffer(raw)) throw new TypeError("give me the raw bytes (a Buffer), not text and not parsed JSON");
  if (typeof header !== "string") return { ok: false, why: "no signature" };
  const m = /^sha256=([0-9a-f]{64})$/i.exec(header);
  if (!m) return { ok: false, why: "the signature has a strange shape" };
  const ours = crypto.createHmac("sha256", secret).update(raw).digest(), theirs = Buffer.from(m[1], "hex");
  return crypto.timingSafeEqual(ours, theirs) ? { ok: true } : { ok: false, why: "the signature is wrong" };
}
module.exports = { verify };
~~~

~~~js server.js
const http = require("node:http"); const { verify } = require("./verify.js");
const LIMIT = 100_000, secret = process.env.WEBHOOK_SECRET;
module.exports = http.createServer((req, res) => {
  const parts = []; let size = 0;
  req.on("data", (d) => { size += d.length; if (size <= LIMIT) parts.push(d); });
  req.on("end", () => {
    const answer = (status, text) => { res.writeHead(status); res.end(text); };
    if (size > LIMIT) return answer(413, "too big");
    const raw = Buffer.concat(parts), check = verify(secret, raw, req.headers["x-signature-256"]);   // before JSON.parse, on the same bytes
    if (!check.ok) { console.log("refused:", check.why); return answer(401, "no"); }
    let event; try { event = JSON.parse(raw); } catch { return answer(400, "not JSON"); }
    console.log("accepted:", event.id, event.name); answer(200, "ok");
  });
});
~~~

~~~js try.js
// the sender signs its own bytes: spaces, Arabic letters and all
process.env.WEBHOOK_SECRET = "lab-secret";
const crypto = require("node:crypto"), server = require("./server.js");
const sign = (b) => "sha256=" + crypto.createHmac("sha256", "lab-secret").update(b).digest("hex");
server.listen(0, async () => {
  const send = async (name, body, header) => { const r = await fetch($__bthttp://127.0.0.1:$__{server.address().port}$__bt, { method: "POST", body, headers: header ? { "x-signature-256": header } : {} }); console.log($__bt  $__{name} → HTTP $__{r.status}\n$__bt); };
  const body = '{ "id": "e1",  "name": "سارة" }\n';
  await send("signed by them", body, sign(body));
  await send("same data, written again by JSON.stringify", JSON.stringify(JSON.parse(body)), sign(body));
  await send("no signature at all", body);
  server.close();
});
~~~

~~~js verify.test.js
const { test } = require("node:test"); const assert = require("node:assert/strict"); const { verify } = require("./verify.js");
// printed in GitHub's docs, "Validating webhook deliveries": the answer does not come from our code
const secret = "It's a Secret to Everybody", body = Buffer.from("Hello, World!");
const sig = "sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17";

test("the official sample is accepted", () => assert.deepEqual(verify(secret, body, sig), { ok: true }));
test("one extra new line is a different body", () => assert.equal(verify(secret, Buffer.from("Hello, World!\n"), sig).why, "the signature is wrong"));
test("another secret is refused", () => assert.equal(verify("not it", body, sig).ok, false));
for (const [name, h, why] of [["missing", undefined, "no signature"], ["empty", "", "the signature has a strange shape"], ["short", "sha256=7571", "the signature has a strange shape"], ["old algorithm", "sha1=" + "a".repeat(40), "the signature has a strange shape"]])
  test($__btheader $__{name}: refused, not a crash$__bt, () => assert.equal(verify(secret, body, h).why, why));
test("an empty secret stops the program", () => assert.throws(() => verify("", body, sig), /refusing to run/));
test("parsed JSON is a mistake of ours, and it says so", () => assert.throws(() => verify(secret, { a: 1 }, sig), /raw bytes/));
~~~

## ليه كده

- **[[verify]] بترفض غير [[Buffer]]:** في Express مثلًا [[express.json()]] بيفك الـ body قبلك. لو بعتّ الـ object، الموديول بيقولك فين الغلطة بدل «التوقيع غلط» اللي هتلف وراها.
- **[[timingSafeEqual]]** بتقارن كل البايتات حتى لو أول واحد غلط، فالوقت مبيقولش للمهاجم قرّب ولا لأ. وبترمي error لو الطولين مختلفين، عشان كده الـ regex قبلها بيضمن ٦٤ حرف.
- **سر فاضي = البرنامج ميشتغلش:** لو [[WEBHOOK_SECRET]] مش متظبط على السيرفر، أي حد يقدر يوقّع بسر فاضي.
- **حد للحجم:** أي حد في الدنيا يقدر يبعت للعنوان ده، قبل ما تتأكد هو مين.

## غلطة شائعة

الاختبار بيوقّع بنفس الدالة اللي بيفحص بيها. لو فهمك لـ HMAC غلط، الاتنين هيغلطوا مع بعض والاختبار أخضر. عشان كده أول اختبار هنا إجابته منسوخة من الـ docs.

## حدوده

توقيع سليم معناه «هم اللي كتبوها»، مش «دي أول مرة». حد سجّل الرسالة ممكن يبعتها تاني زي ما هي. علاجها رقم الحدث، وده المشروع الرابع تحت. وفيه خدمات بتحط الوقت جوه التوقيع نفسه (Stripe مثلًا)، فمتنساش تبص على عمره.` },
        { lvl: 'متوسط', t: R`[[mock-drift.mjs]]: الـ mock لسه شبه الحقيقي؟`, what: R`ردود الخدمة اللي سجّلتها من شهور والاختبارات عايشة عليها: أداة بتبعت نفس طلبات القراية للخدمة الحقيقية، وتقارن **الشكل** (الأسامي والأنواع) مش القيم، وتقول إيه اللي هيكسرك. من درس «جرّب خطأ الخدمة الحقيقي».`, done: R`قبل تحديث الخدمة: صفر فروق مع إن القيم كلها مختلفة. بعده: ٧ حاجات هتكسرنا و ٣ حقول جديدة. ولما الخدمة وقعت الأداة قالت «معرفش».`, sol: R`## شكله

~~~text bash demo
$ API_KEY=lab-key node mock-drift.mjs recorded.json http://127.0.0.1:4301
✓ a shipment
✓ no steps yet
✓ not found
✓ without a key
4 answers compared: 0 changes that break us, 0 new fields
$ API_KEY=lab-key node mock-drift.mjs recorded.json http://127.0.0.1:4302
✗ a shipment
    BREAKS body.cost: number → string
    BREAKS body.steps[].at is gone (was string)
    BREAKS body.steps[].city: string → null or string
    new    body.steps[].time (string)
    new    body.eta (null)
✗ no steps yet
    BREAKS body.cost: number → string
    new    body.eta (null)
✗ not found
    BREAKS status 404 → 200
    BREAKS body.error: object → string
    BREAKS body.error.code is gone (was string)
✓ without a key
4 answers compared: 7 changes that break us, 3 new fields
exit 1
$ API_KEY=lab-key node mock-drift.mjs recorded.json http://127.0.0.1:4309
could not reach http://127.0.0.1:4309/v1/shipments/1 (ECONNREFUSED): this says nothing about the shape
exit 2
~~~

كل سطر [[BREAKS]] هو عطل كان هييجي من زبون:

- [[cost]] بقت نص، و [["50.00" + 10]] في JavaScript بتطلّع [["50.0010"]].
- [[at]] بقى اسمها [[time]]، يعني [[new Date(undefined)]].
- [[404]] بقى [[200]]، فالشحنة اللي مش موجودة هتعدّي من [[if (res.ok)]].

## الكود

~~~js mock-drift.mjs
// node mock-drift.mjs <recorded.json> <base url>: does the real service still answer in the shape our mock learned?
import fs from "node:fs";
const [file, base] = process.argv.slice(2), recorded = JSON.parse(fs.readFileSync(file, "utf8")), key = process.env.API_KEY;
if (!recorded.length) { console.error("the recording is empty: nothing to compare"); process.exit(2); }

// the shape: every path in the body and the kind of value there, never the value. Items of a list share one path
function shape(v, at = "body", out = new Map()) {
  const kind = v === null ? "null" : Array.isArray(v) ? "list" : typeof v;
  out.set(at, new Set([...(out.get(at) ?? []), kind]));
  if (kind === "list") v.forEach((x) => shape(x, $__bt$__{at}[]$__bt, out));
  else if (kind === "object") for (const [k, x] of Object.entries(v)) shape(x, $__bt$__{at}.$__{k}$__bt, out);
  return out;
}
const say = (s) => [...s].sort().join(" or ");

let breaking = 0, news = 0;
for (const r of recorded) {
  let res, text; const lines = [];
  try { res = await fetch(base + r.path, { headers: r.withKey ? { authorization: $__btBearer $__{key}$__bt } : {}, signal: AbortSignal.timeout(5000) }); text = await res.text(); }
  catch (e) { console.error($__btcould not reach $__{base}$__{r.path} ($__{e.cause?.code ?? e.name}): this says nothing about the shape$__bt); process.exit(2); }
  if (res.status >= 500 && r.status < 500) { console.error($__bt$__{r.path} answered $__{res.status}: they are down, try again later$__bt); process.exit(2); }
  let live; try { live = JSON.parse(text); } catch { live = text; }
  const [was, is] = [shape(r.body), shape(live)];
  if (res.status !== r.status) lines.push(["BREAKS", $__btstatus $__{r.status} → $__{res.status}$__bt]);
  for (const [p, k] of was) {
    const emptyList = [...is].some(([q, kk]) => kk.has("list") && p.startsWith($__bt$__{q}[]$__bt) && !is.has($__bt$__{q}[]$__bt));   // no items today: we cannot know
    if (!is.has(p)) { if (!emptyList) lines.push(["BREAKS", $__bt$__{p} is gone (was $__{say(k)})$__bt]); }
    else if ([...is.get(p)].some((x) => !k.has(x))) lines.push(["BREAKS", $__bt$__{p}: $__{say(k)} → $__{say(is.get(p))}$__bt]);
  }
  for (const [p, k] of is) if (!was.has(p)) lines.push(["new", $__bt$__{p} ($__{say(k)})$__bt]);
  console.log($__bt$__{lines.some(([w]) => w === "BREAKS") ? "✗" : "✓"} $__{r.name}$__bt);
  for (const [w, l] of lines) { console.log($__bt    $__{w.padEnd(6)} $__{l}$__bt); w === "BREAKS" ? breaking++ : news++; }
}
console.log($__bt$__{recorded.length} answers compared: $__{breaking} changes that break us, $__{news} new fields$__bt);
process.exitCode = breaking ? 1 : 0;
~~~

~~~json recorded.json
[
  { "name": "a shipment",     "path": "/v1/shipments/1", "withKey": true, "status": 200, "body": { "id": 1, "status": "on_the_way", "cost": 45, "steps": [{ "at": "2027-01-05T09:00:00Z", "city": "Cairo" }] } },
  { "name": "no steps yet",   "path": "/v1/shipments/2", "withKey": true, "status": 200, "body": { "id": 2, "status": "created", "cost": 45, "steps": [] } },
  { "name": "not found",      "path": "/v1/shipments/404", "withKey": true, "status": 404, "body": { "error": { "code": "not_found" } } },
  { "name": "without a key",  "path": "/v1/shipments/1", "withKey": false, "status": 401, "body": { "error": { "code": "invalid_token" } } }
]
~~~

~~~js parcel.mjs (الخدمة قبل التحديث وبعده)
// the invented service, before (4301) and after their update (4302). Nobody told us about the update
import http from "node:http";
const serve = (port, after) => http.createServer((req, res) => {
  const send = (status, body) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  if (!req.headers.authorization) return send(401, { error: { code: "invalid_token" } });
  if (req.url.endsWith("/404")) return after ? send(200, { error: "not_found" }) : send(404, { error: { code: "not_found" } });
  const id = Number(req.url.split("/").pop()), when = after ? "time" : "at";
  const steps = id === 2 ? [] : [{ [when]: "2027-02-01T08:00:00Z", city: "Giza" }, ...(after ? [{ time: "2027-02-01T11:00:00Z", city: null }] : [])];
  send(200, { id, status: "delivered", cost: after ? "50.00" : 50, steps, ...(after ? { eta: null } : {}) });
}).listen(port);
serve(4301, false); serve(4302, true);
~~~

## ليه كده

- **الشكل مش القيمة:** الشحنة كانت [[on_the_way]] وبقت [[delivered]]، ده طبيعي. لو قارنت القيم هتزعق كل يوم.
- **حقل جديد مش كسر:** بس اقراه، غالبًا فيه خبر.
- **[[null]] نوع لوحده:** [[city]] كانت دايمًا نص وبقت ساعات [[null]]، وأول [[city.trim()]] هتقع.
- **واقعين أو مبيردّوش = [[exit 2]]:** ده مش فرق في الشكل. لو خلطتهم، هتفتح issue كل ما النت يقطع.

## الغلطة اللي وقعنا فيها

الأداة بتتجاهل «الحقل اختفى» لو القايمة راجعة فاضية النهارده، لأن مفيش عناصر نبص عليها. أول نسخة كانت بتتجاهله لو فيه قايمة **أصلًا**، فـ [[steps[].at]] اختفى والأداة ساكتة. عشان كده النسخة الجديدة من الخدمة بتغيّر الاسم ده بالذات.

## شغّلها امتى؟

مرة في اليوم في CI، لوحدها، ومتوقّفش الـ deploy: الكسر عند ناس تانية ومش ذنب الـ PR بتاع زميلك. وبمفتاح تجريبي (sandbox)، وعلى شحنة انت عاملها للتجربة.` },
        { lvl: 'متوسط', t: R`صندوق وارد لأحداث الشحن`, what: R`الخدمة بتبعتلك تحديثات مكررة، وبالعكس، وساعات بحالة متعرفهاش. اعمل صندوق في SQLite: كل حدث يتحفظ الأول، وبعدها يتفهم، واللي متعرفوش يستنى لحد ما تتعلّمه. من درس «جرّب خطأ الخدمة الحقيقي».`, done: R`نفس ٤ أحداث بكل ترتيبات الوصول الـ ٢٤، وكل حدث مرتين، وكلهم انتهوا بـ [[delivered]]. وحالة [[customs_hold]] استنت واشتغلت بعد ما اتعلّمناها.`, sol: R`## شكله

~~~text bash demo
$ node day.js
receive e1 kept
receive e4 kept
receive e3 kept
receive e4 we have it
receive e5 kept
receive e6 kept
e1 applied
e4 applied
e3 skipped: already delivered
e5 parked: unknown status "customs_hold"
e6 failed: no shipment or no time
the customer sees: delivered | {"applied":2,"failed":1,"parked":1,"skipped":1}
$ node --test inbox.test.js
✔ all 24 orders of arrival, each event twice, end at delivered
✔ the second copy is kept out by the database
✔ an unknown status waits, and works after we learn it
✔ delivered then returned is a real story
✔ times written in another zone compare as times
ℹ tests 5
ℹ pass 5
ℹ fail 0
ℹ skipped 0
~~~

مفيش ولا حدث ضاع: كل واحد ليه نهاية مكتوبة. اتطبّق، أو قديم ومعاه السبب، أو مستني، أو بايظ.

## الكود

~~~js inbox.js
// first keep the event, answer "got it" at once, and only then try to understand it
const { DatabaseSync } = require("node:sqlite");
const RANK = { created: 0, picked_up: 1, on_the_way: 2, delivered: 3, returned: 4 }, FINAL = ["delivered", "returned"];

function openInbox(file = ":memory:", rank = RANK) {
  const db = new DatabaseSync(file);
  db.exec($__btCREATE TABLE IF NOT EXISTS events (seq INTEGER PRIMARY KEY, id TEXT NOT NULL UNIQUE, body TEXT NOT NULL, state TEXT NOT NULL DEFAULT 'new', note TEXT);
           CREATE TABLE IF NOT EXISTS shipments (id TEXT PRIMARY KEY, status TEXT NOT NULL, at TEXT NOT NULL)$__bt);

  // returns false for an event we already have: the UNIQUE column decides, so two servers cannot both say "new"
  const receive = (event) => {
    if (typeof event?.id !== "string") throw new Error("an event without an id cannot be kept once");
    return db.prepare("INSERT INTO events (id, body) VALUES (?, ?) ON CONFLICT (id) DO NOTHING").run(event.id, JSON.stringify(event)).changes === 1;
  };
  function understand(e) {
    const at = new Date(e.at);
    if (typeof e.shipment !== "string" || Number.isNaN(at.getTime())) return ["failed", "no shipment or no time"];
    if (!Object.hasOwn(rank, e.status)) return ["parked", $__btunknown status "$__{e.status}"$__bt];
    const when = at.toISOString(), s = db.prepare("SELECT * FROM shipments WHERE id = ?").get(e.shipment);   // one time zone, so text compares like time
    if (s && FINAL.includes(s.status) && !(s.status === "delivered" && e.status === "returned")) return ["skipped", $__btalready $__{s.status}$__bt];
    if (s && (when < s.at || (when === s.at && rank[e.status] <= rank[s.status]))) return ["skipped", $__btolder than $__{s.status}$__bt];
    db.prepare("INSERT INTO shipments VALUES (?1, ?2, ?3) ON CONFLICT (id) DO UPDATE SET status = ?2, at = ?3").run(e.shipment, e.status, when);
    return ["applied", null];
  }
  function work(state = "new") {
    const rows = db.prepare("SELECT * FROM events WHERE state = ? ORDER BY seq").all(state), did = [];
    for (const r of rows) {
      db.exec("BEGIN IMMEDIATE");                                 // the shipment and the mark on the event change together or not at all
      try {
        const [now, note] = understand(JSON.parse(r.body));
        db.prepare("UPDATE events SET state = ?, note = ? WHERE seq = ?").run(now, note, r.seq);
        db.exec("COMMIT"); did.push($__bt$__{r.id} $__{now}$__{note ? $__bt: $__{note}$__bt : ""}$__bt);
      } catch (e) { db.exec("ROLLBACK"); throw e; }
    }
    return did;
  }
  return { db, receive, work, retryParked: () => work("parked"), status: (id) => db.prepare("SELECT status FROM shipments WHERE id = ?").get(id)?.status, counts: () => Object.fromEntries(db.prepare("SELECT state, count(*) AS n FROM events GROUP BY state ORDER BY state").all().map((r) => [r.state, r.n])) };
}
module.exports = { openInbox, RANK };
~~~

~~~js day.js
const { openInbox } = require("./inbox.js"), box = openInbox();
const e = (id, status, h) => ({ id, shipment: "s1", status, at: $__bt2027-01-05T$__{h}:00:00Z$__bt });
for (const x of [e("e1", "picked_up", "09"), e("e4", "delivered", "14"), e("e3", "on_the_way", "10"), e("e4", "delivered", "14"), e("e5", "customs_hold", "11"), { id: "e6", hello: true }]) console.log("receive", x.id, box.receive(x) ? "kept" : "we have it");
console.log(box.work().join("\n")); console.log("the customer sees:", box.status("s1"), "|", JSON.stringify(box.counts()));
~~~

~~~js inbox.test.js
const { test } = require("node:test"); const assert = require("node:assert/strict"); const { openInbox } = require("./inbox.js");
const T = (h, zone = "Z") => $__bt2027-01-05T$__{String(h).padStart(2, "0")}:00:00$__{zone}$__bt;
const day = [["e1", "created", T(8)], ["e2", "picked_up", T(9)], ["e3", "on_the_way", T(10)], ["e4", "delivered", T(14)]].map(([id, status, at]) => ({ id, shipment: "s1", status, at }));
const orders = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => orders(l.toSpliced(i, 1)).map((r) => [x, ...r])));

test("all 24 orders of arrival, each event twice, end at delivered", () => {
  const all = orders(day); assert.equal(all.length, 24);
  for (const list of all) { const box = openInbox(); for (const e of [...list, ...list]) { box.receive(e); box.work(); } assert.equal(box.status("s1"), "delivered", list.map((e) => e.id).join()); }
});
test("the second copy is kept out by the database", () => { const box = openInbox(); assert.deepEqual([box.receive(day[0]), box.receive(day[0])], [true, false]); });
test("an unknown status waits, and works after we learn it", () => {
  const file = require("node:path").join(require("node:fs").mkdtempSync(require("node:path").join(require("node:os").tmpdir(), "inbox-")), "x.db");
  const box = openInbox(file); box.receive(day[2]); box.receive({ id: "e9", shipment: "s1", status: "customs_hold", at: T(11) });
  assert.deepEqual(box.work(), ["e3 applied", 'e9 parked: unknown status "customs_hold"']); assert.equal(box.status("s1"), "on_the_way"); box.db.close();
  const next = openInbox(file, { created: 0, picked_up: 1, on_the_way: 2, customs_hold: 2.5, delivered: 3, returned: 4 });
  assert.deepEqual(next.retryParked(), ["e9 applied"]); assert.equal(next.status("s1"), "customs_hold"); next.db.close();
});
test("delivered then returned is a real story", () => { const box = openInbox(); box.receive(day[3]); box.receive({ id: "e5", shipment: "s1", status: "returned", at: T(20) }); box.work(); assert.equal(box.status("s1"), "returned"); });
test("times written in another zone compare as times", () => { const box = openInbox(); box.receive({ ...day[2], at: T(12, "+03:00") }); box.receive({ ...day[1], at: T(10) }); box.work(); assert.equal(box.status("s1"), "picked_up"); });
~~~

## ليه كده

- **احفظ، ورد، وبعدين افهم:** الخدمة بتستنى ردك كام ثانية، ولو اتأخرت هتبعت تاني. فـ [[receive]] مبتعملش غير [[INSERT]]، و [[work]] بتشتغل بعد الرد.
- **التكرار بيمنعه [[UNIQUE]]** مش [[if (seen.has(id))]]: لو عندك سيرفرين ونفس الحدث وصل للاتنين في نفس اللحظة، الاتنين هيقولوا «جديد». الداتابيز هي الوحيدة اللي بتشوف الاتنين.
- **الشحنة وعلامة الحدث في transaction واحدة:** لو الكهربا قطعت في النص، يا الاتنين حصلوا يا محصلش حاجة، والحدث هيتجرّب تاني.
- **[[toISOString()]] قبل المقارنة:** [[12:00+03:00]] أقدم من [[10:00Z]]، ومقارنة النصوص بتقول العكس.
- **[[parked]] غير [[failed]]:** الأول حدث سليم احنا اللي مش فاهمينه، وهيشتغل بعد التحديث بأمر واحد ([[retryParked]]). التاني محتاج بني آدم.
- **[[delivered]] نهاية، إلا للمرتجع:** المرتجع بييجي بعد التسليم في الحقيقة.

## كل الترتيبات مش عيّنة

٤ أحداث ليهم ٢٤ ترتيب، فجرّبناهم كلهم. لما العدد صغير، «الكل» أقوى من عشوائي، ومفيش بذرة تحفظها.

## غلطة شائعة

ترد [[500]] على حالة متعرفهاش. الخدمة هتفهم إنها موصلتش، وهتفضل تبعت نفس الحدث. احنا **استلمناه**، بس لسه مفهمناهوش. فالرد [[200]]، والحدث يستنى في [[parked]].

## حدوده

بيمشي على ساعة الخدمة ([[at]]). لو ساعتهم بتغلط، محتاج رقم مسلسل منهم. ولو نفس الشحنة بتيجي على سيرفرين، [[BEGIN IMMEDIATE]] كفاية في SQLite، وفي Postgres هتحتاج [[SELECT … FOR UPDATE]] على صف الشحنة.` },
        { lvl: 'كبير', t: R`عميل شركة شحن تقدر تنام وهو شغّال`, what: R`ملف واحد هو الوحيد اللي بيكلّم الخدمة: بيترجم أخطاءها لكلام تطبيقك، وله حد للوقت، وبيعيد المحاولة لما ينفع بس، وعمره ما بيعمل الشحنة مرتين. ومعاه خدمة وهمية بردود متسجّلة، واختبارات. من درس «جرّب خطأ الخدمة الحقيقي».`, done: R`الرد ضاع بعد ما الشحنة اتعملت: لفّة عادية عملت شحنتين، والعميل بمفتاح الأوردر عمل واحدة. و ١١ اختبار، منهم «مفتاح غلط بيتسأل مرة واحدة».`, ext: R`زوّد عدّاد: لو آخر ١٠ طلبات فشلوا، بطّل تسأل دقيقة (circuit breaker). واربطه بـ [[mock-drift.mjs]] عشان [[answers.json]] تفضل شبه الحقيقة. وللـ portfolio: سجّل فيديو لـ [[lost.js]]، دي قصة أي حد في شغل الدفع هيفهمها.`, sol: R`## شكله

~~~text bash demo
$ node lost.js
a loop someone wrote around it, no key
   got sh-2
   shipments made: 2

our client, no key
   try_later (no answer) after 1 try: UND_ERR_SOCKET
   shipments made: 1

   log: POST /v1/shipments try 1: no answer UND_ERR_SOCKET; again in 0.21 s
our client, the order's key
   got sh-4
   shipments made: 1

$ node --test delivery.test.js
✔ a shipment is made and read
✔ 200 with ok:false is not a shipment
✔ a wrong key is asked once, not four times
✔ a bad address goes back to the person
✔ reading survives two bad minutes, waiting longer each time
✔ Retry-After beats our own numbers
✔ an hour of waiting is not ours to wait: tell the caller
✔ a silent service ends
✔ the answer got lost: with a key there is one shipment
✔ the answer got lost and there is no key: we do not guess
✔ Retry-After can be a date
ℹ tests 11
ℹ pass 11
ℹ fail 0
ℹ skipped 0
~~~

بص على التجربة الأولى: الشحنة اتعملت، والرد ضاع في السكة. من عندك الصورة واحدة: «مفيش رد». لو بعتّ تاني من غير مفتاح، سارة هيجيلها طردين.

## الملفات

~~~text
delivery.js        العميل: الملف الوحيد اللي بيعرف الشركة
answers.json       ردود الأخطاء المتسجّلة
service.js         خدمة وهمية بترد بيهم، وتقدر تضيّع الرد بالقصد
delivery.test.js   ١١ اختبار
lost.js            قصة الرد اللي ضاع، ٣ مرات
~~~

~~~js delivery.js
// the only file in the app that knows how the shipping company talks
const { randomUUID } = require("node:crypto");
const { setTimeout: sleep } = require("node:timers/promises");

class DeliveryError extends Error {
  constructor(kind, detail, { status = null, tries = 1, retryAfter = null } = {}) {
    super($__bt$__{kind}$__{status ? $__bt (HTTP $__{status})$__bt : " (no answer)"} after $__{tries} $__{tries === 1 ? "try" : "tries"}: $__{detail}$__bt);
    Object.assign(this, { name: "DeliveryError", kind, detail, status, retryAfter });
  }
}
// what each answer means to US. The app decides by kind, never by their words
function kindOf(status, code) {
  if (status === 401 || status === 403) return "auth_failed";
  if (status === 404 || code === "not_found") return "not_found";
  if (status === 429 || status >= 500) return "try_later";
  if (status === 400 || status === 422) return "bad_request";
  return "unexpected";
}
// Retry-After is a number of seconds or a date
function secondsOf(header, now = Date.now()) {
  if (!header) return null;
  const s = /^\d+$/.test(header) ? Number(header) : (Date.parse(header) - now) / 1000;
  return Number.isFinite(s) ? Math.max(0, s) : null;
}

function createClient({ base, key, tries = 4, timeout = 2000, longestWait = 10, wait = (s) => sleep(s * 1000), random = Math.random, log = () => {} }) {
  if (!key) throw new Error("no key for the shipping company");
  async function once(method, path, body, headers) {
    let res, text;
    try {
      res = await fetch(base + path, { method, body: body && JSON.stringify(body), headers: { authorization: $__btBearer $__{key}$__bt, ...(body && { "content-type": "application/json" }), ...headers }, signal: AbortSignal.timeout(timeout) });
      text = await res.text();
    } catch (e) { throw new DeliveryError("try_later", e.cause?.code ?? e.name); }
    let data = null; try { data = JSON.parse(text); } catch { /* a page from a proxy: keep the text */ }
    if (res.ok && data?.ok === true) return data;
    const code = data?.error?.code, detail = (data?.error?.detail ?? code ?? text.slice(0, 60)) || "(empty)";
    throw new DeliveryError(kindOf(res.status, code), detail.replaceAll(key, "<key>"), { status: res.status, retryAfter: secondsOf(res.headers.get("retry-after")) });
  }
  // safe: asking twice cannot do the thing twice
  async function call(method, path, { body, headers, safe }) {
    for (let n = 1; ; n++) {
      try { return await once(method, path, body, headers); }
      catch (e) {
        const again = e.kind === "try_later" && safe && n < tries && (e.retryAfter ?? 0) <= longestWait;
        if (!again) throw new DeliveryError(e.kind, e.detail, { status: e.status, tries: n, retryAfter: e.retryAfter });
        const s = e.retryAfter ?? 0.25 * 2 ** (n - 1) * (0.5 + random() / 2);      // 0.25, 0.5, 1 … a little shorter by chance, so clients do not all come back together
        log($__bt$__{method} $__{path} try $__{n}: $__{e.status ?? "no answer"} $__{e.detail}; again in $__{s.toFixed(2)} s$__bt);
        await wait(s);
      }
    }
  }
  return {
    get: (id) => call("GET", $__bt/v1/shipments/$__{encodeURIComponent(id)}$__bt, { safe: true }),
    // the key belongs to the order, not to the attempt: save it with the order, and use the same one tomorrow
    create: (order, onceKey) => call("POST", "/v1/shipments", { body: order, headers: onceKey ? { "idempotency-key": onceKey } : {}, safe: Boolean(onceKey) }),
  };
}
module.exports = { createClient, DeliveryError, secondsOf, newKey: randomUUID };
~~~

~~~js service.js (الخدمة الوهمية)
// the pretend company. answers.json holds error answers copied from the real one; $__btnext$__bt says how the coming requests go wrong
const http = require("node:http"), answers = require("./answers.json");
module.exports = function service() {
  const made = [], byKey = new Map(), next = []; let hits = 0;
  const server = http.createServer((req, res) => {
    let text = ""; req.on("data", (d) => { text += d; }).on("end", () => {
      hits++;
      const how = next.shift();
      const send = (a) => { res.writeHead(a.status, a.headers); res.end(typeof a.body === "string" ? a.body : JSON.stringify(a.body)); };
      const ok = (body, status = 200) => send({ status, headers: { "content-type": "application/json" }, body: { ok: true, ...body } });
      if (how === "hang") return;
      if (how && how !== "lost") return send(answers[how]);
      if (req.headers.authorization !== "Bearer lab-key") return send(answers.wrong_key);
      if (req.method === "GET") { const s = made.find((m) => m.id === req.url.split("/").pop()); return s ? ok(s) : send(answers.missing); }
      const k = req.headers["idempotency-key"], had = k && byKey.get(k);
      const s = had ?? { id: $__btsh-$__{made.length + 1}$__bt, status: "created", to: JSON.parse(text).to };
      if (!had) { made.push(s); if (k) byKey.set(k, s); }
      if (how === "lost") return req.socket.destroy();                 // the shipment exists, and we never hear about it
      ok(s, 201);
    });
  });
  return new Promise((ready) => server.listen(0, "127.0.0.1", () => ready({ base: $__bthttp://127.0.0.1:$__{server.address().port}$__bt, made, next, hits: () => hits, close: () => { server.close(); server.closeAllConnections(); } })));
};
~~~

~~~json answers.json
{
  "wrong_key": { "status": 401, "headers": { "content-type": "application/json" }, "body": { "ok": false, "error": { "code": "invalid_token", "detail": "token is not known" } } },
  "missing":   { "status": 200, "headers": { "content-type": "application/json" }, "body": { "ok": false, "error": { "code": "not_found" } } },
  "bad":       { "status": 422, "headers": { "content-type": "application/json" }, "body": { "ok": false, "error": { "code": "invalid_address", "detail": "no such area" } } },
  "busy":      { "status": 429, "headers": { "content-type": "application/json", "retry-after": "2" }, "body": { "ok": false, "error": { "code": "rate_limit" } } },
  "busy_long": { "status": 429, "headers": { "content-type": "application/json", "retry-after": "3600" }, "body": { "ok": false, "error": { "code": "rate_limit" } } },
  "down":      { "status": 502, "headers": { "content-type": "text/html" }, "body": "<html><title>502 Bad Gateway</title></html>" }
}
~~~

~~~js lost.js
// the same bad moment three times: the shipment is made, and the answer never arrives
const service = require("./service.js"), { createClient } = require("./delivery.js");
(async () => {
  const s = await service(), c = createClient({ base: s.base, key: "lab-key", log: (l) => console.log("   log:", l) });
  const count = async (name, work) => { const before = s.made.length; s.next.push("lost"); const said = await work().then((r) => $__btgot $__{r.id}$__bt, (e) => e.message); console.log($__bt$__{name}\n   $__{said}\n   shipments made: $__{s.made.length - before}\n$__bt); };
  await count("a loop someone wrote around it, no key", async () => { for (;;) try { return await c.create({ to: "Sara" }); } catch (e) { if (e.kind !== "try_later") throw e; } });
  await count("our client, no key", () => c.create({ to: "Karim" }));
  await count("our client, the order's key", () => c.create({ to: "Nour" }, "order-77"));
  s.close();
})();
~~~

~~~js delivery.test.js
const { test } = require("node:test"); const assert = require("node:assert/strict");
const service = require("./service.js"), { createClient, secondsOf } = require("./delivery.js");
async function lab(t, more) { const s = await service(), waits = []; t.after(s.close); return { s, waits, c: createClient({ base: s.base, key: "lab-key", wait: async (x) => { waits.push(x); }, random: () => 1, ...more }) }; }
const kind = (k, tries) => (e) => { assert.equal(e.kind, k); if (tries) assert.match(e.message, new RegExp($__btafter $__{tries} tr$__bt)); return true; };

test("a shipment is made and read", async (t) => { const { c } = await lab(t); const { id } = await c.create({ to: "Sara" }, "order-1"); assert.equal((await c.get(id)).to, "Sara"); });
test("200 with ok:false is not a shipment", async (t) => { const { c, s } = await lab(t); await assert.rejects(c.get("nope"), kind("not_found", 1)); assert.equal(s.hits(), 1); });
test("a wrong key is asked once, not four times", async (t) => { const { c, s } = await lab(t, { key: "wrong" }); await assert.rejects(c.get("1"), kind("auth_failed", 1)); assert.equal(s.hits(), 1); });
test("a bad address goes back to the person", async (t) => { const { c, s } = await lab(t); s.next.push("bad"); await assert.rejects(c.create({ to: "?" }, "o"), kind("bad_request", 1)); });
test("reading survives two bad minutes, waiting longer each time", async (t) => { const { c, s, waits } = await lab(t); const { id } = await c.create({ to: "Sara" }, "o"); s.next.push("down", "down"); assert.equal((await c.get(id)).id, id); assert.deepEqual(waits, [0.25, 0.5]); });
test("Retry-After beats our own numbers", async (t) => { const { c, s, waits } = await lab(t); s.next.push("busy"); await c.create({ to: "Sara" }, "o"); assert.deepEqual(waits, [2]); });
test("an hour of waiting is not ours to wait: tell the caller", async (t) => { const { c, s, waits } = await lab(t); s.next.push("busy_long"); await assert.rejects(c.get("1"), (e) => e.kind === "try_later" && e.retryAfter === 3600); assert.deepEqual(waits, []); });
test("a silent service ends", async (t) => { const { c, s } = await lab(t, { timeout: 100, tries: 2 }); s.next.push("hang", "hang"); await assert.rejects(c.get("1"), /no answer\) after 2 tries: TimeoutError/); });
test("the answer got lost: with a key there is one shipment", async (t) => { const { c, s } = await lab(t); s.next.push("lost"); assert.equal((await c.create({ to: "Sara" }, "order-1")).id, "sh-1"); assert.equal(s.made.length, 1); });
test("the answer got lost and there is no key: we do not guess", async (t) => { const { c, s } = await lab(t); s.next.push("lost"); await assert.rejects(c.create({ to: "Sara" }), kind("try_later", 1)); assert.equal(s.hits(), 1); });
test("Retry-After can be a date", () => { assert.equal(secondsOf("Tue, 05 Jan 2027 09:00:30 GMT", Date.UTC(2027, 0, 5, 9)), 30); assert.equal(secondsOf("soon"), null); });
~~~

## ترتيب البناء

1. **[[answers.json]] الأول**، من ردود حقيقية (بـ [[probe.mjs]]). لو كتبتها من دماغك، الباقي كله مبني على خيال.
2. [[kindOf]]: ٥ كلمات بس. التطبيق بيقرّر بيهم، ومبيعرفش حاجة عن [[invalid_token]].
3. [[once]]: طلب واحد، وحد للوقت، وأي نهاية ليها [[kind]].
4. [[call]]: الإعادة. ودي آخر حاجة، مش أول حاجة.

## امتى نعيد؟

~~~text
الحالة                          نعيد؟
قراية، والخدمة واقعة أو ساكتة   أيوه
مفتاح غلط، أو عنوان غلط         لأ، الإجابة مش هتتغيّر
إنشاء، ومعاه مفتاح              أيوه، الخدمة هترجّع نفس الشحنة
إنشاء، من غير مفتاح             لأ، نقول «مش عارفين» وحد يراجع
Retry-After بساعة               لأ، نرجّع الرقم للي نادانا
~~~

- **المفتاح (idempotency key) بتاع الأوردر مش بتاع المحاولة:** احفظه مع الأوردر قبل أول طلب. لو عملت واحد جديد كل محاولة، كأنك معملتش.
- **ولازم الخدمة نفسها تكون بتدعمه.** اقرا الـ docs بتاعتهم: اسم الـ header، والمفتاح بيفضل محفوظ قد إيه. خدمة مبتدعمهوش هتتجاهله في صمت، وهتعمل شحنتين.
- **الانتظار بيتضاعف، وفيه شوية عشوائي (jitter):** لو ألف عميل وقعوا في نفس اللحظة ورجعوا كلهم بعد ثانية بالظبط، هيوقّعوها تاني.

## غلطات شائعة

- **[[catch]] حوالين [[fetch]] بس:** قراية الـ body ([[res.text()]]) ممكن تقطع في النص هي كمان، عشان كده هي جوه نفس الـ [[try]].
- **تطبع رسالتهم زي ما هي:** ساعات فيها مفتاحك. [[replaceAll(key, "<key>")]].
- **تعيد في كذا طبقة:** لو العميل بيعيد ٤ مرات، والطابور اللي فوقه بيعيد ٥، يبقى ٢٠ طلب لخدمة واقعة أصلًا.
- **اختبارات بتنام بجد:** [[wait]] جاية من برّه، فالاختبار بيشوف الأرقام ومبيستناهاش.` },
        { lvl: 'فكرة', t: R`عقد واحد لكل شركات الشحن`, what: R`شركتين شحن مختلفين في كل حاجة (واحدة بترد [[200]] دايمًا وبالجنيه، والتانية بـ HTTP codes وبالقرش)، وتطبيقك شايفهم نفس الشكل. وقايمة اختبارات واحدة (contract tests) أي شركة جديدة لازم تعدّيها. ده تصميم واحد، وفيه غيره.`, done: R`الشركتين عدّوا نفس الـ ٦ اختبارات، ونسخة أول يوم من التانية وقعت في اتنين: سعر مضروب في ١٠٠، وشحنة مش موجودة شكلها موجودة.`, ext: R`زوّد شركة تالتة من الـ docs بتاعة شركة حقيقية، من غير ما تلمس [[contract.mjs]]. لو اضطريت تلمسه، اسأل نفسك: العقد كان ناقص، ولا كان مفصّل على أول شركة؟`, sol: R`## شكله

~~~text bash demo
$ node --test companies.test.mjs
▶ parcel
  ✔ a new shipment has an id, our status and a price
  ✔ what we made is what we read
  ✔ delivered is spelled our way
  ✔ a status we never saw is unknown, not a crash
  ✔ a missing shipment is not_found
  ✔ a wrong key is auth_failed
✔ parcel
▶ swift
  ✔ a new shipment has an id, our status and a price
  ✔ what we made is what we read
  ✔ delivered is spelled our way
  ✔ a status we never saw is unknown, not a crash
  ✔ a missing shipment is not_found
  ✔ a wrong key is auth_failed
✔ swift
ℹ tests 14
ℹ pass 14
ℹ fail 0
ℹ skipped 0
$ node --test --test-reporter=tap first-try.test.mjs | grep -E "^ *(not )?ok|  error:"
    not ok 1 - a new shipment has an id, our status and a price
      error: 'piasters is 400000, a shipment costs 10 to 500 pounds'
    ok 2 - what we made is what we read
    ok 3 - delivered is spelled our way
    ok 4 - a status we never saw is unknown, not a crash
    not ok 5 - a missing shipment is not_found
      error: 'Missing expected rejection.'
    ok 6 - a wrong key is auth_failed
not ok 1 - swift, first try
  error: '2 subtests failed'
~~~

[[400000]] قرش يعني ٤ آلاف جنيه على شحنة. ومن غير العقد، ده رقم شكله رقم، ومفيش أي error.

## الكود

~~~js contract.mjs
// what the app expects from ANY shipping company. One list of tests, and every company passes it or is not used
import { test } from "node:test"; import assert from "node:assert/strict";
const STATUS = ["created", "on_the_way", "delivered", "unknown"], KINDS = ["not_found", "auth_failed", "try_later"];

export function contract(name, make, lab) {
  test(name, async (t) => {
    const go = (say, f) => t.test(say, () => { const l = lab(); return f(make({ key: "good", fetch: l.fetch }), l); });
    await go("a new shipment has an id, our status and a price", async (c) => {
      const s = await c.create({ to: "Sara" });
      assert.deepEqual(Object.keys(s).sort(), ["id", "piasters", "status"]); assert.equal(typeof s.id, "string"); assert.equal(s.status, "created");
      assert.ok(Number.isInteger(s.piasters) && s.piasters >= 1000 && s.piasters <= 50000, $__btpiasters is $__{s.piasters}, a shipment costs 10 to 500 pounds$__bt);
    });
    await go("what we made is what we read", async (c) => { const s = await c.create({ to: "Sara" }); assert.deepEqual(await c.get(s.id), s); });
    await go("delivered is spelled our way", async (c, l) => { const s = await c.create({ to: "Sara" }); l.move(s.id, l.states.delivered); assert.equal((await c.get(s.id)).status, "delivered"); });
    await go("a status we never saw is unknown, not a crash", async (c, l) => { const s = await c.create({ to: "Sara" }); l.move(s.id, l.states.strange); const got = (await c.get(s.id)).status; assert.ok(STATUS.includes(got), $__btgot $__{got}$__bt); assert.equal(got, "unknown"); });
    await go("a missing shipment is not_found", async (c) => { await assert.rejects(c.get("nope"), (e) => { assert.ok(KINDS.includes(e.kind), $__btkind is $__{e.kind}$__bt); return assert.equal(e.kind, "not_found") ?? true; }); });
    await t.test("a wrong key is auth_failed", () => assert.rejects(make({ key: "bad", fetch: lab().fetch }).get("1"), { kind: "auth_failed" }));
  });
}
~~~

~~~js parcel.mjs
// "parcel" says 200 for everything and puts the truth in the body; money in pounds, words for the status
const WORDS = { NEW: "created", MOVING: "on_the_way", DONE: "delivered" };
export function parcel({ key, fetch }) {
  async function ask(path, body) {
    const d = await (await fetch($__bthttps://parcel.example/v1$__{path}$__bt, { method: body ? "POST" : "GET", headers: { authorization: $__btBearer $__{key}$__bt }, body: body && JSON.stringify(body) })).json();
    if (d.ok) return d;
    throw Object.assign(new Error(d.error.code), { kind: { not_found: "not_found", invalid_token: "auth_failed" }[d.error.code] ?? "try_later" });
  }
  const ours = (d) => ({ id: d.id, status: WORDS[d.state] ?? "unknown", piasters: Math.round(d.cost * 100) });
  return { create: async (o) => ours(await ask("/shipments", { name: o.to })), get: async (id) => ours(await ask($__bt/shipments/$__{id}$__bt)) };
}
// what we recorded from them, as a pretend fetch
export function parcelLab() {
  const jobs = new Map();
  const fetch = async (url, { method, headers, body }) => {
    const id = url.split("/shipments/")[1], say = (d) => Response.json(d);
    if (headers.authorization !== "Bearer good") return say({ ok: false, error: { code: "invalid_token" } });
    if (method === "POST") { const j = { ok: true, id: $__btp$__{jobs.size + 1}$__bt, state: "NEW", cost: 45.5, name: JSON.parse(body).name }; jobs.set(j.id, j); return say(j); }
    return say(jobs.get(id) ?? { ok: false, error: { code: "not_found" } });
  };
  return { fetch, move: (id, state) => { jobs.get(id).state = state; }, states: { delivered: "DONE", strange: "LOST_IN_SPACE" } };
}
~~~

~~~js swift.mjs
// "swift" uses HTTP codes and plain text errors; money in piasters, numbers for the status
const NUMBERS = { 10: "created", 20: "on_the_way", 30: "delivered" };
export function swift({ key, fetch }) {
  async function ask(path, body) {
    const r = await fetch($__bthttps://swift.example/api$__{path}$__bt, { method: body ? "POST" : "GET", headers: { "x-api-key": key }, body: body && JSON.stringify(body) });
    if (r.ok) return r.json();
    throw Object.assign(new Error(await r.text()), { kind: { 404: "not_found", 401: "auth_failed", 403: "auth_failed" }[r.status] ?? "try_later" });
  }
  const ours = (d) => ({ id: d.job, status: NUMBERS[d.step] ?? "unknown", piasters: d.price });
  return { create: async (o) => ours(await ask("/jobs", { receiver: o.to })), get: async (id) => ours(await ask($__bt/jobs/$__{id}$__bt)) };
}
export function swiftLab() {
  const jobs = new Map();
  const fetch = async (url, { method, headers, body }) => {
    if (headers["x-api-key"] !== "good") return new Response("FORBIDDEN", { status: 403 });
    if (method === "POST") { const j = { job: $__btS-$__{100 + jobs.size}$__bt, step: 10, price: 4000, receiver: JSON.parse(body).receiver }; jobs.set(j.job, j); return Response.json(j, { status: 201 }); }
    const j = jobs.get(url.split("/jobs/")[1]); return j ? Response.json(j) : new Response("NO SUCH JOB", { status: 404 });
  };
  return { fetch, move: (id, step) => { jobs.get(id).step = step; }, states: { delivered: 30, strange: 77 } };
}
~~~

~~~js companies.test.mjs
import { contract } from "./contract.mjs"; import { parcel, parcelLab } from "./parcel.mjs"; import { swift, swiftLab } from "./swift.mjs";
contract("parcel", parcel, parcelLab);
contract("swift", swift, swiftLab);
~~~

~~~js first-try.test.mjs (نسخة أول يوم)
// how the swift file looked on its first day: copied from parcel and not finished
import { contract } from "./contract.mjs"; import { swift, swiftLab } from "./swift.mjs";
const firstTry = (o) => { const c = swift(o), pounds = (s) => ({ ...s, piasters: s.piasters * 100 }), soft = (e) => { if (e.kind === "not_found") return { id: null, status: "created", piasters: 0 }; throw e; }; return { create: async (x) => pounds(await c.create(x)), get: async (id) => c.get(id).then(pounds).catch(soft) }; };
contract("swift, first try", firstTry, swiftLab);
~~~

## ليه التصميم ده

- **العقد مكتوب بلغة التطبيق:** «مش موجودة = [[not_found]]»، ومفيش فيه كلمة عن [[404]]. فالشركة هي اللي بتتشكّل على التطبيق.
- **السعر ليه حدود معقولة:** «رقم صحيح» لوحدها كانت هتعدّي الغلطة. «شحنة من ١٠ لـ ٥٠٠ جنيه» هي اللي مسكتها. حط في كل عقد حد من الدنيا الحقيقية.
- **حالة متعرفهاش = [[unknown]]:** الشركات بتزوّد حالات من غير ما تقولك. التطبيق يعرض «بنتابع»، ومايقعش.
- **كل شركة بتيجي معاها [[lab]]:** الردود المتسجّلة بتاعتها، وازاي تحرّك شحنة لحالة معيّنة. العقد مبيعرفش غير الاسمين دول.

## غلطة شائعة

أول ما شركة متعدّيش اختبار، تحط في العقد [[if (name === "swift")]]. كده بقى عقدين، والتطبيق هيحتاج نفس الـ [[if]] في كل شاشة. صلّح ملف الشركة نفسها.

## امتى متعملش كده

شركة واحدة ومفيش تانية في الأفق؟ المشروع الكبير فوق كفاية. الطبقة دي بتكسب مكانها يوم الشركة التانية، ولو كتبتها قبلها هتطلع متفصّلة على الأولى.` },
      ],
      items: [
        {
          cmd: "جرّب خطأ الخدمة الحقيقي",
          title: R`التكامل نجح على السيرفر الوهمي ووقع على الحقيقي: خد شكل الخطأ من الخدمة نفسها`,
          pre: [{ to: "api/msw و nock", why: R`يعني إيه سيرفر وهمي في الاختبارات. هنا بنشوف امتى بيكدب عليك` }, { to: "apis/4xx صح", why: R`معنى 401 و 404 و 502` }, { to: "apis/توقيع webhooks صادرة", why: R`شكل التوقيع اللي بنختبره في الآخر` }],
          learn: R`تستفز أخطاء الخدمة الخارجية بأمان (مفتاح غلط وطلب قراية)، وتسجّل الردود وتخلّي الـ mock يعيدها، وتستقبل تحديثات متأخرة ومكررة، وتختبر التوقيع بإجابة مش من كودك.`,
          out: R`نفس العميل على ٣ سيرفرات: ناجح على الوهمي المتخيّل، وواقع في ٣ حالات من ٤ على الحقيقي، وبعد التصليح الأربعة مفهومين.`,
          desc: R`متجر «ورق وقلم» ربط شركة شحن. قرينا الـ docs، وعملنا سيرفر وهمي زيها، وكل الاختبارات خضرا. أول يوم شغل المفتاح كان ناقص حرف، والشاشة قالت [[unknown error]]. وأوردر مش موجود اتعرض للعميل فاضي من غير أي رسالة.

السيرفر الوهمي كان بيقول اللي **احنا متخيّلينه**. والعميل متكتب على نفس الخيال، فطبيعي الاتنين يتفقوا.`,
          example: R`# مفتاح غلط + طلب قراية = خطأ حقيقي من غير ما نغيّر أي حاجة عندهم
curl -s -w '\nHTTP %{http_code} %{content_type}\n' -H "Authorization: Bearer wrong" https://api.github.com/user
curl -s -w '\nHTTP %{http_code} %{content_type}\n' https://api.github.com/repos/nodejs/no-such-repo-lab`,
          try: R`خد أي خدمة خارجية في مشروعك، واطلب منها طلب قراية بمفتاح [[wrong]]. قارن الرد بالـ [[if]] المكتوبة عندك في الكود. لو مش نفس الشكل، لقيت عطل قبل العميل ما يلاقيه.`,
          deep: {
            why: R`أغلب كود التعامل مع الأخطاء عمره ما اتشغّل على خطأ حقيقي. بيتكتب من الـ docs، والـ docs بتشرح النجاح كويس والأخطاء باختصار.`,
            how: R`الـ mock والعميل كاتبهم نفس الشخص من نفس الفهم. لو الفهم غلط، الاتنين غلط **بنفس الطريقة**، والاختبار بيقارن غلط بغلط فينجح. لازم حاجة واحدة على الأقل تيجي من برّه: رد حقيقي، أو مثال رسمي بإجابته.`,
            when: R`قبل ما تكتب أول [[if]] على خطأ خدمة خارجية. ولما الخدمة تطلّع version جديد. ولما اللوج يبقى مليان [[unknown]].`,
            mistakes: R`تجرّب بطلب [[POST]] حقيقي: ممكن يعمل شحنة أو يبعت رسالة. قراية بس، أو الـ sandbox بتاعهم. تلفّ بمفتاح غلط مئات المرات: ممكن يحظروا الـ IP بتاعك، وطلب واحد كفاية. تسجّل الرد وفيه المفتاح الحقيقي أو بيانات عميل وترفعه على git. وتقارن نص الرسالة ([[message === "…"]]): الرسايل بتتغيّر، الـ status والـ code لأ.`
          },
          teach: R`## الأول: شكل حقيقي من خدمة حقيقية

أمرين المثال فوق على GitHub:

~~~text 401 من مفتاح غلط
{
  "message": "Bad credentials",
  "documentation_url": "https://docs.github.com/rest",
  "status": "401"
}
HTTP 401 application/json; charset=utf-8
~~~

~~~text 404
{
  "message": "Not Found",
  "documentation_url": "https://docs.github.com/rest/repos/repos#get-a-repository",
  "status": "404"
}

HTTP 404 application/json; charset=utf-8
~~~

[[-w]] بيطبع اللي تحدده بعد الرد: رقم الـ status والـ [[content-type]]. لو كنت بتخمّن، كنت هتكتب [[message === "Unauthorized"]]، والرد الحقيقي [[Bad credentials]].

ليه المفتاح الغلط آمن؟ الخدمة بترفض الطلب على الباب، فمفيش حاجة بتتعمل. ومع [[GET]] كمان، حتى لو المفتاح طلع سليم بالغلط، إنت بتقرا بس.

---

## المعمل: شركة شحن بتخالف الـ docs

مش هنستنى خدمة حقيقية تقع. دي نسخة بتعمل اللي شركات كتير بتعمله:

~~~js provider.js
// stands in for the real delivery company. It does not behave exactly like its docs, and that is the point
const http = require("node:http");

const send = (res, status, body) => {
  const json = typeof body !== "string";
  res.writeHead(status, { "content-type": json ? "application/json" : "text/html" });
  res.end(json ? JSON.stringify(body) : body);
};
module.exports = http.createServer((req, res) => {
  const key = req.headers.authorization?.replace("Bearer ", "");
  if (req.url === "/v1/down") return send(res, 502, "<html><h1>502 Bad Gateway</h1></html>");
  if (key !== "lab-key") return send(res, 401, { error: { code: "bad_key", detail: "API key not recognised" } });
  if (req.url === "/v1/shipments/404") return send(res, 200, { ok: false, error: { code: "not_found" } });
  send(res, 200, { ok: true, id: "SH-1", status: "created" });
});
~~~

بتخالف توقّعنا في تلات حاجات:

- الخطأ جوه [[error.code]] مش [[message]].
- الأوردر الناقص بيرجع **200**، والرفض جوه الـ body: [[ok: false]].
- لما السيرفر بتاعهم يقع، الرد صفحة HTML من البروكسي اللي قدامه، مش JSON.

وده الوهمي اللي كتبناه من خيالنا، والعميل اللي اتكتب عليه:

~~~js mock.js
// what we imagined after reading the docs
const http = require("node:http");

module.exports = http.createServer((req, res) => {
  const json = (status, body) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(body)); };
  if (req.headers.authorization !== "Bearer lab-key") return json(401, { message: "Unauthorized" });
  if (req.url === "/v1/shipments/404") return json(404, { message: "Not found" });
  json(200, { id: "SH-1", status: "created" });
});
~~~

~~~js client-old.js
async function getShipment(base, key, id) {
  const res = await fetch($__bt$__{base}/v1/$__{id}$__bt, { headers: { authorization: $__btBearer $__{key}$__bt } });
  const body = await res.json();
  if (res.status === 401 && body.message === "Unauthorized") throw new Error("auth_failed");
  if (res.status === 404) throw new Error("not_found");
  if (!res.ok) throw new Error("unknown");
  return { id: body.id, status: body.status };
}
module.exports = { getShipment };
~~~

والسكربت اللي بيجرّب أي عميل على أي سيرفر بأربع طلبات:

~~~js try.js
// node try.js <client> <server>: four calls, and what our code makes of each answer
const { getShipment } = require(process.argv[2]);
const server = require(process.argv[3]);

const calls = {
  "good": ["lab-key", "shipments/1"],
  "wrong key": ["wrong", "shipments/1"],
  "missing": ["lab-key", "shipments/404"],
  "their server is down": ["lab-key", "down"],
};
server.listen(0, async () => {
  const base = $__bthttp://127.0.0.1:$__{server.address().port}$__bt;
  for (const [name, [key, id]] of Object.entries(calls)) {
    const said = await getShipment(base, key, id).then((r) => JSON.stringify(r), (e) => $__btERROR $__{e.message}$__bt);
    console.log(name.padEnd(21), said);
  }
  server.close();
});
~~~

[[listen(0)]] معناها «أي بورت فاضي»، و [[server.address().port]] بيقول طلع كام.

~~~text على الوهمي
$ node try.js ./client-old.js ./mock.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR auth_failed
missing               ERROR not_found
their server is down  {"id":"SH-1","status":"created"}
~~~

أول تلاتة زي الفل. بس بص على الرابعة: سألنا «لو سيرفرهم واقع؟» والوهمي رد **بنجاح**، لأنه ميعرفش الحالة دي أصلًا.

~~~text على الحقيقي
$ node try.js ./client-old.js ./provider.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR unknown
missing               {}
their server is down  ERROR Unexpected token '<', "<html><h1>"... is not valid JSON
~~~

- مفتاح غلط ← [[unknown]]: اللي بيصلّح مش هيعرف إن المشكلة في المفتاح.
- أوردر ناقص ← [[{}]] من غير أي خطأ. **دي الأخطر**: الكود كمّل كأنه نجح، والعميل شاف صفحة فاضية.
- سيرفرهم واقع ← [[Unexpected token '<']]. العطل عندهم، والرسالة بتقول إن الـ JSON بتاعنا بايظ.

---

## اسأل قبل ما تكتب

قبل أي [[if]]، تلات أسئلة:

~~~bash probe.sh
# what the service really answers: status, type and body. A wrong key changes nothing on their side
probe() { echo "== $1"; shift; curl -s -w '\nHTTP %{http_code} %{content_type}\n' "$@"; }
probe "wrong key" -H "Authorization: Bearer wrong"   "$BASE/v1/shipments/1"
probe "no key"                                       "$BASE/v1/shipments/1"
probe "missing"   -H "Authorization: Bearer lab-key" "$BASE/v1/shipments/404"
~~~

[[probe()]] دالة صغيرة: أول كلمة عنوان بنطبعه، و [[shift]] بتشيلها، والباقي ([["$@"]]) بيروح لـ [[curl]]. [[$BASE]] عنوان الخدمة، وهنا السيرفر المحلي.

~~~text الناتج
== wrong key
{"error":{"code":"bad_key","detail":"API key not recognised"}}
HTTP 401 application/json
== no key
{"error":{"code":"bad_key","detail":"API key not recognised"}}
HTTP 401 application/json
== missing
{"ok":false,"error":{"code":"not_found"}}
HTTP 200 application/json
~~~

مبقاش فيه تخمين. العميل بيتكتب على ده:

~~~js client.js
class DeliveryError extends Error {
  constructor(kind, { status, detail }) {
    super($__bt$__{kind} ($__{status ? $__btHTTP $__{status}$__bt : "no answer"}): $__{detail}$__bt);
    this.kind = kind;
  }
}

async function getShipment(base, key, id) {
  let res, text;
  try {
    res = await fetch($__bt$__{base}/v1/$__{id}$__bt, { headers: { authorization: $__btBearer $__{key}$__bt }, signal: AbortSignal.timeout(5000) });
    text = await res.text();
  } catch (e) { throw new DeliveryError("try_later", { detail: e.cause?.code ?? e.name }); }
  let body = null;
  try { body = JSON.parse(text); } catch { /* an HTML page from a proxy: the text itself goes into the error */ }

  if (res.ok && body?.ok) return { id: body.id, status: body.status };
  const code = body?.error?.code, detail = body?.error?.detail ?? code ?? text.slice(0, 80);
  if (res.status === 401 || res.status === 403) throw new DeliveryError("auth_failed", { status: res.status, detail });
  if (code === "not_found" || res.status === 404) throw new DeliveryError("not_found", { status: res.status, detail });
  if (res.status >= 500 || res.status === 429) throw new DeliveryError("try_later", { status: res.status, detail });
  throw new DeliveryError("unexpected", { status: res.status, detail });
}
module.exports = { getShipment, DeliveryError };
~~~

بالترتيب:

1. [[res.text()]] مش [[res.json()]]: بناخد النص زي ما هو الأول. لو مش JSON، لسه معانا النص نحطه في الرسالة.
2. النجاح شرطين: الـ HTTP نجح **والـ body** قال [[ok]]. أي حاجة تانية مش نجاح.
3. الحالات اللي نعرفها بيبقى ليها أسامي **من عندنا** ([[auth_failed]] و [[not_found]] و [[try_later]]). باقي المشروع بيتعامل مع الأسامي دي، وميعرفش شكل ردود الشركة. لو غيّرنا الشركة، الملف ده بس اللي بيتغيّر.
4. آخر سطر [[unexpected]] ومعاه الـ status وأول النص. الحالة الجديدة هتقول عن نفسها في اللوج.
5. [[AbortSignal.timeout(5000)]] عشان منستناش للأبد.
6. الـ [[try]] اللي حوالين [[fetch]]: لو مفيش رد أصلًا، [[fetch]] نفسها بترمي، ومفيش status نقراه. ده كمان [[try_later]]، والسبب في [[e.cause.code]] أو اسم الـ error.

~~~text client.js على الحقيقي
$ node try.js ./client.js ./provider.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR auth_failed (HTTP 401): API key not recognised
missing               ERROR not_found (HTTP 200): not_found
their server is down  ERROR try_later (HTTP 502): <html><h1>502 Bad Gateway</h1></html>
~~~

وفاضل حالتين مش في [[try.js]]، لأن السيرفر فيهم **مبيردّش**: مفيش حد على البورت، أو حد بيقبل الاتصال ويسكت.

~~~js silent.js
const net = require("node:net");
const { getShipment } = require(process.argv[2]);
const say = (name, base) => getShipment(base, "lab-key", "shipments/1").then(JSON.stringify, (e) => $__btERROR $__{e.message}$__bt).then((s) => console.log(name.padEnd(21), s));

const server = net.createServer(() => {}).listen(0, async () => {
  await say("nobody is listening", "http://127.0.0.1:59999");
  await say("silent for 5 seconds", $__bthttp://127.0.0.1:$__{server.address().port}$__bt);
  process.exit(0);
});
~~~

~~~text الناتج
$ timeout 12 node silent.js ./client-old.js; echo "exit $?"
nobody is listening   ERROR fetch failed
exit 124
$ node silent.js ./client.js
nobody is listening   ERROR try_later (no answer): ECONNREFUSED
silent for 5 seconds  ERROR try_later (no answer): TimeoutError
~~~

القديم قال [[fetch failed]] من غير سبب، ومع السيرفر الساكت فضل مستني لحد ما [[timeout]] قفله ([[exit 124]]).

---

## الـ mock يعيد كلامهم، مش كلامنا

الوهمي لسه مهم: سريع ومن غير نت. الغلط كان إن محتواه خيال. بنسجّل مرة ونعيد:

~~~js record.js
// node record.js <base>: saves what the service really said, so the mock repeats it instead of guessing
const fs = require("node:fs");

const base = process.argv[2];
const calls = [
  { url: "/v1/shipments/1", key: "wrong" },
  { url: "/v1/shipments/404", key: "lab-key" },
  { url: "/v1/shipments/1", key: "lab-key" },
];
(async () => {
  const saved = [];
  for (const { url, key } of calls) {
    const res = await fetch(base + url, { headers: { authorization: $__btBearer $__{key}$__bt } });
    saved.push({ url, goodKey: key === "lab-key", status: res.status, type: res.headers.get("content-type"), body: await res.text() });
  }
  fs.writeFileSync("recorded.json", JSON.stringify(saved, null, 2));
  console.log(saved.length, "answers saved");
})();
~~~

~~~js mock-recorded.js
const http = require("node:http");
const saved = require("./recorded.json");

module.exports = http.createServer((req, res) => {
  const goodKey = req.headers.authorization === "Bearer lab-key";
  const answer = saved.find((a) => a.goodKey === goodKey && (a.url === req.url || !goodKey))
    ?? { status: 500, type: "text/plain", body: $__btnothing recorded for $__{req.url}$__bt };
  res.writeHead(answer.status, { "content-type": answer.type });
  res.end(answer.body);
});
~~~

- بنسجّل **هل المفتاح سليم** ([[goodKey]]) ومبنسجّلش المفتاح نفسه، لأن الملف ده هيترفع على git. ولو الردود فيها بيانات ناس، بدّلها قبل ما تحفظ.
- طلب متسجّلش ← الوهمي بيرد 500 وبيقول ليه. مش بيرد بنجاح من دماغه زي الأولاني.
- صفحة الـ [[502]] مش هتعرف تستفزها بنفسك. أول مرة تحصل بجد، خد الرد من اللوج وزوّده في [[recorded.json]] بإيدك.

~~~text العميل القديم على الوهمي الجديد
$ node try.js ./client-old.js ./mock-recorded.js
good                  {"id":"SH-1","status":"created"}
wrong key             ERROR unknown
missing               {}
their server is down  ERROR Unexpected token 'o', "nothing rec"... is not valid JSON
~~~

دلوقتي نفس الأعطال اللي كانت هتظهر عند العميل بتظهر على جهازك، في ثانية.

**بدايل مرفوضة:** الاختبارات تكلّم الخدمة الحقيقية كل مرة (بطيئة، وبتقع لما هم يقعوا، وبتاكل من حصتك). أو نصلّح الـ [[if]] ونسيب الـ mock زي ما هو (الاختبار الجاي هيقيس على نفس الخيال).

**يفضل صح إزاي؟** شغّل [[record.js]] كل شهر على الـ sandbox، وبص في [[git diff recorded.json]]. لو فيه فرق، هم اللي غيّروا، وعرفت قبل العميل.`,
          lines: [
            R`طلب قراية بمفتاح غلط: [[-s]] من غير شريط التحميل، و [[-w]] بيطبع الـ status ونوع الرد في الآخر.`,
            R`حاجة مش موجودة، من غير مفتاح خالص. شكل الـ 404 ساعات بيختلف عن شكل الـ 401، فلازم الاتنين.`,
          ],
          sol: R`لو طلعلك الرد [[text/html]] في حالة خطأ، يبقى اللي رد مش التطبيق بتاعهم، ده حاجة قدامه (proxy أو CDN أو حماية). دي حالة لازم كودك يستحملها.

GitHub اتجرّب فعلًا يوم الكتابة. وباقي المعمل على Node 24.`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** قاعدة الرسايل قالت إن الحملة نجحت لـ ٦ ناس، و ٣ منهم إنت عاملهم حظر. المنصة بتقبل الإرسال ليهم وتقول [[ok]]، ومبيوصلش. اكتب سكربت يقرا قايمة المحظورين **كلها** (المنصة بتديك ٢ في الصفحة) ويتخطاهم، وقارن بين: من غير قايمة، وأول صفحة بس، والقايمة كلها.`, done: R`في آخر سطر عدد [[ok]] بيساوي عدد اللي وصل.`, sol: R`~~~js blocked.js
// a fake messaging platform: it takes a message to someone we blocked, and says ok
const people = ["mona", "nour", "omar", "sara", "tarek", "yara"];
const blockedOnPlatform = ["omar", "sara", "yara"];
const inbox = new Set();
const platform = {
  send(to) { if (!blockedOnPlatform.includes(to)) inbox.add(to); return { ok: true }; },
  blocked(offset, limit = 2) { return { count: blockedOnPlatform.length, people: blockedOnPlatform.slice(offset, offset + limit) }; },
};

function readBlocked() {
  const all = [];
  for (;;) {
    const page = platform.blocked(all.length);
    all.push(...page.people);
    if (all.length >= page.count || page.people.length === 0) return new Set(all);
  }
}
function campaign(name, skip) {
  inbox.clear();
  const sent = people.filter((p) => !skip.has(p)).filter((p) => platform.send(p).ok);
  console.log(name.padEnd(17), "platform said ok:", sent.length, "| arrived:", inbox.size, "| skipped:", [...skip].join(", ") || "-");
}
campaign("no list", new Set());
campaign("first page only", new Set(platform.blocked(0).people));
campaign("the whole list", readBlocked());
~~~

~~~text node blocked.js
no list           platform said ok: 6 | arrived: 3 | skipped: -
first page only   platform said ok: 4 | arrived: 3 | skipped: omar, sara
the whole list    platform said ok: 3 | arrived: 3 | skipped: omar, sara, yara
~~~

- [[ok: true]] معناها «استلمت طلبك»، مش «الرسالة وصلت». الفرق ده موجود في الإيميل والـ SMS والـ push برضه.
- أول صفحة بس = لسه واحدة محظورة بتعدّي. الرد كان فيه [[count: 3]] وإحنا أخدنا اتنين، يعني الرد نفسه كان بيقول إن فيه باقي. اقرا **كل** حقول الرد مش أول حقل شكله منطقي.
- شرط [[page.people.length === 0]] مهم: لو حد اتشال من القايمة وإحنا بنقرا، [[count]] ممكن منوصلوش أبدًا، والـ loop تلف للأبد.` },
            { lvl: 'تطبيق', t: R`**تحديثات بالعكس:** شركة الشحن بتبعت webhook لكل حالة، والشبكة بتوصّلهم بأي ترتيب، وساعات مرتين. وساعات حالة إنت متعرفهاش. اكتب [[apply(shipment, event)]] بحيث العميل ميشوفش «في الطريق» بعد «اتسلّم»، وجرّب **كل** الترتيبات.`, done: R`٦ ترتيبات لتلات أحداث، وكل حدث مرتين، والنتيجة دايمًا [[delivered]].`, sol: R`~~~js events.js
const RANK = { created: 0, picked_up: 1, on_the_way: 2, delivered: 3, returned: 4 };
const FINAL = new Set(["delivered", "returned"]);

function applyOld(shipment, event) {
  shipment.status = event.status;
  return "applied";
}
function apply(shipment, event) {
  if (shipment.seen.has(event.id)) return "ignored: seen before";
  shipment.seen.add(event.id);
  if (!Object.hasOwn(RANK, event.status)) return $__btignored: unknown status "$__{event.status}"$__bt;
  const sameTimeButEarlier = event.at === shipment.at && RANK[event.status] < RANK[shipment.status];
  if (event.at < shipment.at || sameTimeButEarlier) return $__btignored: older than what we have ($__{shipment.status})$__bt;
  if (FINAL.has(shipment.status)) return $__btignored: already $__{shipment.status}$__bt;
  Object.assign(shipment, { status: event.status, at: event.at });
  return "applied";
}
module.exports = { apply };

if (require.main === module) {
  const events = [
    { id: "e1", status: "picked_up", at: "2027-01-05T09:00:00Z" },
    { id: "e3", status: "delivered", at: "2027-01-05T14:00:00Z" },
    { id: "e2", status: "on_the_way", at: "2027-01-05T10:00:00Z" },
    { id: "e3", status: "delivered", at: "2027-01-05T14:00:00Z" },
    { id: "e4", status: "customs_hold", at: "2027-01-05T15:00:00Z" },
  ];
  for (const [name, f] of [["old", applyOld], ["new", apply]]) {
    const s = { status: "created", at: "", seen: new Set() };
    console.log(name);
    for (const e of events) console.log(" ", e.id, e.status.padEnd(12), "->", f(s, e));
    console.log("  the customer sees:", s.status);
  }
}
~~~

~~~text node events.js
old
  e1 picked_up    -> applied
  e3 delivered    -> applied
  e2 on_the_way   -> applied
  e3 delivered    -> applied
  e4 customs_hold -> applied
  the customer sees: customs_hold
new
  e1 picked_up    -> applied
  e3 delivered    -> applied
  e2 on_the_way   -> ignored: older than what we have (delivered)
  e3 delivered    -> ignored: seen before
  e4 customs_hold -> ignored: unknown status "customs_hold"
  the customer sees: delivered
~~~

النسخة القديمة خلّت العميل يشوف [[customs_hold]] على شحنة في إيده.

- **الوقت من جوه الحدث** ([[at]]) مش وقت ما وصلنا. وقت الوصول هو بالظبط الحاجة اللي مش موثوق فيها. والمقارنة [[<]] بين نصين شغّالة لأن كل الأوقات بنفس الشكل وكلها UTC (آخرها [[Z]]). لو خدمتك بتبعت [[+02:00]] مرة و [[Z]] مرة، حوّل بـ [[Date.parse]] الأول.
- [[RANK]] ترتيب الحالات، وبنرجعله بس لو حدثين ليهم **نفس الوقت** بالظبط: ساعتها الحالة الأبعد هي اللي تكسب.
- [[seen]] بيرمي المكرر. في الحقيقة ده عمود [[event_id]] عليه [[UNIQUE]] في القاعدة.
- حالة مش معروفة: مبتتطبقش، ومبتوقّعش السيرفر، وبترجّع سبب نكتبه في اللوج.
- [[FINAL]] قرار شغل: هنا اللي اتسلّم مبيتغيّرش. لو عندكم مرتجع بعد التسليم، الشرط ده لازم يسمح بيه.

وبدل ما نختار ترتيب واحد، نجرّبهم كلهم:

~~~js events-check.js
const assert = require("node:assert/strict");
const { apply } = require("./events.js");

const day = (h) => $__bt2027-01-05T$__{String(h).padStart(2, "0")}:00:00Z$__bt;
const events = [
  { id: "a", status: "picked_up", at: day(9) },
  { id: "b", status: "on_the_way", at: day(10) },
  { id: "c", status: "delivered", at: day(14) },
];
const orders = (list) => (list.length < 2 ? [list] : list.flatMap((x, i) => orders(list.filter((_, j) => j !== i)).map((rest) => [x, ...rest])));

let tried = 0;
for (const order of orders(events)) {
  const s = { status: "created", at: "", seen: new Set() };
  for (const e of [...order, ...order]) apply(s, e); // every event arrives twice
  assert.equal(s.status, "delivered", order.map((e) => e.status).join(" > "));
  tried++;
}
console.log(tried, "orders, each event twice: always delivered");
~~~

~~~text node events-check.js
6 orders, each event twice: always delivered
~~~` },
            { lvl: 'تحدي', t: R`**إجابة من برّه:** اختبار التوقيع عندك بيوقّع بدالة، ويتأكد بنفس الدالة. اثبت إنه بينجح حتى لو الدالة غلط، وبعدين اختبره بمثال GitHub الرسمي (السر [[It's a Secret to Everybody]] والـ body [[Hello, World!]]، والإجابة مكتوبة في صفحة الـ docs).`, done: R`دالة غلط بتنجح في اختبارك وتقع في اختبار المثال الرسمي.`, sol: R`~~~js hmac.js
const crypto = require("node:crypto");
const hex = (secret, body) => crypto.createHmac("sha256", secret).update(body).digest("hex");

// signs AND checks with the same helper, and the helper trims the body
const oldSign = (secret, body) => hex(secret, body.trim());
const oldTest = (body) => oldSign("k", body) === oldSign("k", body);
console.log("test with our own signature:", oldTest("Hello, World!\n") ? "PASS" : "FAIL");

// GitHub prints one secret, one body and the answer in its docs. That answer does not come from us
const sample = {
  secret: "It's a Secret to Everybody", body: "Hello, World!",
  expected: "757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17",
};
console.log("test with the docs' sample :", hex(sample.secret, sample.body) === sample.expected ? "PASS" : "FAIL");

const wrong = (secret, body) => crypto.createHash("sha256").update(secret + body).digest("hex");
console.log("a wrong idea of HMAC, ours :", wrong("k", "x") === wrong("k", "x") ? "PASS" : "FAIL");
console.log("a wrong idea of HMAC, docs :", wrong(sample.secret, sample.body) === sample.expected ? "PASS" : "FAIL");

// a real webhook whose body ends with a new line, signed by the sender over the exact bytes
const body = "Hello, World!\n";
console.log("a body ending in a new line:", oldSign("k", body) === hex("k", body) ? "PASS" : "FAIL");
~~~

~~~text node hmac.js
test with our own signature: PASS
test with the docs' sample : PASS
a wrong idea of HMAC, ours : PASS
a wrong idea of HMAC, docs : FAIL
a body ending in a new line: FAIL
~~~

[[wrong]] بيلزق السر في الـ body ويعمل hash عادي. ده مش HMAC (الـ HMAC بيدخّل السر على مرحلتين)، ومع ذلك اختبارنا قال [[PASS]]، لأنه بيسأل الدالة «هل إنتي زي نفسك؟».

و [[oldSign]] فيها غلطة تانية أهدى: [[trim()]] بيشيل سطر فاضي من آخر الـ body. الاختبار بتاعنا ناجح، وآخر سطر في الناتج بيوريك webhook سليم آخره سطر جديد وهو بيترفض. التوقيع بيتحسب على الـ body **زي ما وصل بالبايت**.

القاعدة: في التوقيع والتشفير وحساب الفلوس، لازم اختبار واحد على الأقل إجابته من برّه كودك. لو الخدمة مش كاتبة مثال، سجّل webhook حقيقي من الـ sandbox بتوقيعه واستخدمه.` },
          ],
          ref: [
            { t: "GitHub: Troubleshooting the REST API", url: "https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api" },
            { t: "GitHub: Validating webhook deliveries (المثال الرسمي للتوقيع)", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries" },
            { t: "MDN: Response.text()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Response/text" },
            { t: "curl: --write-out", url: "https://curl.se/docs/manpage.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`import http from "node:http"; import crypto from "node:crypto";
const s = http.createServer((q, r) => { if (q.url === "/down") { r.writeHead(502); return r.end("<html>502</html>"); } r.end(JSON.stringify({ ok: false, error: { code: "not_found" } })); });
const old = async (u) => { const r = await fetch(u); const b = await r.json(); if (!r.ok) throw new Error("unknown"); return JSON.stringify({ id: b.id }); };
const now = async (u) => { const r = await fetch(u); const t = await r.text(); let b = null; try { b = JSON.parse(t); } catch {} if (r.ok && b?.ok) return "ok"; throw new Error(b?.error?.code ?? "HTTP " + r.status); };
const say = (p) => p.catch((e) => "ERROR " + e.message.split(",")[0]);
s.listen(0, async () => { const u = "http://127.0.0.1:" + s.address().port;
  console.log("old:", await say(old(u + "/x")), "|", await say(old(u + "/down")));
  console.log("new:", await say(now(u + "/x")), "|", await say(now(u + "/down")));
  console.log(crypto.createHmac("sha256", "It's a Secret to Everybody").update("Hello, World!").digest("hex").slice(0, 12)); s.close(); });`, expect: [R`old: {} | ERROR Unexpected token '<'`, R`new: ERROR not_found | ERROR HTTP 502`, R`757107ea0eb2`] },
          ],
        },
      ]
    },
]);
