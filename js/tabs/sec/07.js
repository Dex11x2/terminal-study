// تكملة تاب sec: قضايا السيرفر اللي بيصدّق الطلب (شرح حقول الدرس في js/tabs/sec/01.js)
MORE("sec", [
    {
      t: "قضايا: السيرفر بيصدّق اللي جاي له",
      l: 3,
      n: "قضيتين من شغل حقيقي متعادين في معمل Node: مبلغ الدفع جاي من التطبيق، وتقرير مالي بيفتح لأي حد داخل. ومع كل واحدة اختبار متشغّل على الكود القديم عشان تتأكد إنه بيمسك",
      goal: [R`لكل قيمة داخلة السيرفر بتعرف تقول: دي اختيار من المستخدم ولا حقيقة لازم أجيبها من عندي؟ ولكل اختبار أمان عندك دليل إنه بيقع على الكود المصاب.`],
      projects: [
        { lvl: 'صغير', t: R`استلمت مشروع: إيه المفاتيح اللي الكود محتاجها؟`, what: R`سكريبت Node يلف على كود مشروع ويطلّع كل متغيّر بيئة بيتقرا، وأنهي ملف بيقراه، وهل مكتوب في [[.env.example]] ولا لأ. أول حاجة تعملها لما تستلم مشروع من مطوّر تاني.`, done: R`لقى التلات طرق اللي الكود بيقرا بيهم المتغيّر، وطلّع ٣ ناقصين من الملف، وواحد مكتوب ومحدش بيقراه.`, sol: R`## شكله وهو شغال

~~~text node envs.mjs shop
DATABASE_URL         src/db.js, src/pay.js
DB_POOL              src/db.js                NOT in .env.example
MAIL_KEY             src/pay.js               NOT in .env.example
PAY_SECRET           src/pay.js
PAY_WEBHOOK_SECRET   src/pay.js               NOT in .env.example
SMS_TOKEN            -                        written down, nobody reads it

5 keys read, 3 not written down
~~~

## الكود

~~~bash make.sh
mkdir -p shop/src
cat > shop/src/db.js <<'X'
const url = process.env.DATABASE_URL;
const pool = Number(process.env.DB_POOL ?? 10);
X
cat > shop/src/pay.js <<'X'
const key = process.env.PAY_SECRET;
const { PAY_WEBHOOK_SECRET, MAIL_KEY } = process.env;
const url = process.env["DATABASE_URL"];
X
cat > shop/.env.example <<'X'
DATABASE_URL=
PAY_SECRET=
SMS_TOKEN=
X
~~~

([[make.sh]] بيعمل مشروع تجربة صغير تجرّب عليه.)

~~~js envs.mjs
// node envs.mjs <project folder> : every key the code reads, who reads it, and is it written down
import fs from "node:fs";
import path from "node:path";
const root = process.argv[2] ?? ".";
const files = fs.readdirSync(root, { recursive: true }).map(String)
  .filter((f) => /\.(m|c)?[jt]sx?$/.test(f) && !/(^|[\\/])(node_modules|dist|\.next)[\\/]/.test(f));

const readBy = new Map();
const add = (name, file) => readBy.set(name, (readBy.get(name) ?? new Set()).add(file.replaceAll("\\", "/")));
for (const file of files) {
  const code = fs.readFileSync(path.join(root, file), "utf8");
  for (const [, name] of code.matchAll(/process\.env\.(\w+)/g)) add(name, file);
  for (const [, name] of code.matchAll(/process\.env\[["'$__bt](\w+)["'$__bt]\]/g)) add(name, file);
  for (const [, list] of code.matchAll(/\{([^{}]*)\}\s*=\s*process\.env\b/g))
    for (const part of list.split(",")) { const name = part.trim().match(/^\w+/)?.[0]; if (name) add(name, file); }
}

const example = path.join(root, ".env.example");
const written = new Set(fs.existsSync(example) ? [...fs.readFileSync(example, "utf8").matchAll(/^\s*(\w+)\s*=/gm)].map((m) => m[1]) : []);
let missing = 0;
for (const name of [...new Set([...readBy.keys(), ...written])].sort()) {
  const where = [...(readBy.get(name) ?? [])].join(", ");
  const note = !where ? "written down, nobody reads it" : written.has(name) ? "" : (missing++, "NOT in .env.example");
  console.log($__bt$__{name.padEnd(20)} $__{(where || "-").padEnd(24)} $__{note}$__bt.trimEnd());
}
console.log($__bt\n$__{readBy.size} keys read, $__{missing} not written down$__bt);
process.exitCode = missing ? 1 : 0;
~~~

## الشرح

فيه نسخة سريعة من غير سكريبت، سطر Bash بيتكتب جوه المشروع:

~~~bash
for v in $(grep -rhoE "process\.env\.[A-Z_]+" src | sort -u | sed 's/process.env.//'); do echo "$v :: $(grep -rlE "process\.env\.$v" src | tr '\n' ' ')"; done
~~~

~~~text الناتج
DATABASE_URL :: src/db.js
DB_POOL :: src/db.js
PAY_SECRET :: src/pay.js
~~~

قارن: السطر لقى ٣ من ٥. فاتته [[const { MAIL_KEY } = process.env]] و [[process.env["..."] ]]، وعشان كده السكريبت فيه تلات أنماط. كـ نظرة أولى السطر كويس، ولقرار تسليم لأ.

بعد القايمة، لكل مفتاح اسأل المطوّر القديم تلات أسئلة:

1. الحساب ده **باسم مين**؟ (بوابة الدفع، والإيميل، والدومين، والاستضافة.) انقله لصاحب الشغل.
2. المفتاح ده لسه مع مين؟ **غيّره** بعد الاستلام، حتى لو بينكم ثقة: المفتاح عدّى على شات وأجهزة.
3. مكتوب ومحدش بيقراه ([[SMS_TOKEN]])؟ خدمة قديمة ممكن تكون لسه بتتدفع. اقفلها.

**الغلطة الشائعة:** تطبع **القيم** في التقرير. الأسامي بس، والقيم متتحطش في ملف ولا شات. ومتغيّر اسمه متكوّن وقت التشغيل ([[process.env[prefix + "_KEY"] ]]) السكريبت مش هيشوفه.` },
        { lvl: 'صغير', t: R`جرّب كل باب بحساب مش صاحبه`, what: R`سكريبت معاه حسابين، بيطلب كل رابط تلات مرات: بصاحبه، وبعضو تاني، ومن غير دخول. ويطبع جدول. من درس «تقرير من غير where».`, done: R`على السيرفر القديم لقى بابين من تلاتة مفتوحين (IDOR)، وعلى المتصلّح صفر، والـ exit code بيفرّق.`, sol: R`## شكله وهو شغال

~~~text الناتج
$ node server.mjs old    # terminal 1
$ node probe.mjs
door                     mai       adel      nobody
GET /orders/1            200       404       401
GET /files/a1.pdf        200       200 HOLE  401
DELETE /orders/1         200       200 HOLE  401
not mine and not there look the same: true
2 holes
exit code: 1

$ node server.mjs fixed    # terminal 1
$ node probe.mjs
door                     mai       adel      nobody
GET /orders/1            200       404       401
GET /files/a1.pdf        200       404       401
DELETE /orders/1         200       404       401
not mine and not there look the same: true
0 holes
exit code: 0
~~~

## الكود

~~~js server.mjs
import http from "node:http";
const FIXED = process.argv[2] === "fixed";
const users = new Map([["tok-mai", "mai"], ["tok-adel", "adel"]]);       // a Map: "constructor" is not a token here
const orders = { 1: { owner: "mai", item: "atlas" }, 2: { owner: "adel", item: "globe" } };
const files = { "a1.pdf": { owner: "mai" }, "b2.pdf": { owner: "adel" } };
http.createServer((req, res) => {
  const send = (code, body) => res.writeHead(code, { "content-type": "application/json" }).end(JSON.stringify(body));
  const user = users.get(req.headers.authorization?.replace("Bearer ", ""));
  if (!user) return send(401, { error: "LOGIN" });
  const [, kind, id] = req.url.split("/");
  const thing = { orders, files }[kind]?.[id];
  const checked = FIXED || kind === "orders" && req.method === "GET";       // the old code checked one door of three
  if (!thing || (checked && thing.owner !== user)) return send(404, { error: "NOT_FOUND" });
  send(200, req.method === "DELETE" ? { deleted: id } : thing);
}).listen(8788, "127.0.0.1", () => console.log("up"));
~~~

~~~js probe.mjs
// every door, tried by its owner, by another member, and by nobody
const base = "http://127.0.0.1:8788";
const tokens = { mai: "tok-mai", adel: "tok-adel", nobody: null };
const doors = [
  { method: "GET", path: "/orders/1", owner: "mai" },
  { method: "GET", path: "/files/a1.pdf", owner: "mai" },
  { method: "DELETE", path: "/orders/1", owner: "mai" },
];
let holes = 0;
console.log("door".padEnd(24), Object.keys(tokens).map((t) => t.padEnd(10)).join(""));
for (const d of doors) {
  const cells = [];
  for (const [who, token] of Object.entries(tokens)) {
    const res = await fetch(base + d.path, { method: d.method, headers: token ? { authorization: $__btBearer $__{token}$__bt } : {} });
    await res.text();
    const want = who === d.owner ? 200 : token ? 404 : 401;
    if (res.status !== want) holes++;
    cells.push((res.status + (res.status === want ? "" : " HOLE")).padEnd(10));
  }
  console.log($__bt$__{d.method} $__{d.path}$__bt.padEnd(24), cells.join("").trimEnd());
}
const missing = await fetch(base + "/orders/999", { headers: { authorization: "Bearer tok-adel" } });
const notMine = await fetch(base + "/orders/1", { headers: { authorization: "Bearer tok-adel" } });
const same = missing.status === notMine.status && (await missing.text()) === (await notMine.text());
console.log("not mine and not there look the same:", same);
console.log(holes, "holes");
process.exitCode = holes || !same ? 1 : 0;
~~~

## الشرح

- IDOR يعني: عندك حق تدخل، بس السيرفر بيديك أي رقم تطلبه من غير ما يسأل «ده بتاعك؟».
- المستني مكتوب بقاعدة: صاحبه [[200]]، وعضو تاني [[404]]، ومن غير دخول [[401]].
- ليه [[404]] مش [[403]]؟ [[403]] بتقول «موجود بس مش ليك»، فحد يقدر يعدّ أرقام الطلبات. والسطر الأخير بيتأكد إن الردين **بالحرف** زي بعض.
- الكود القديم كان بيفحص [[GET]] على الطلبات بس. الملفات والمسح باب تاني لنفس البيانات، وده أكتر شكل بيتنسي.
- السيرفر المتصلّح بيفحص **بعد ما يجيب الحاجة وقبل أي method**، فالباب الجديد بيتقفل لوحده.

شغّله على جهازك أو نسخة تجربة بس، وبحسابات بتاعتك: [[DELETE]] في القايمة على موقع شغال بيمسح.

**الغلطة الشائعة:** تجرّب بحساب واحد. من غير حساب تاني كل الأبواب شكلها سليم.` },
        { lvl: 'متوسط', t: R`عدّاد زوار من غير كوكيز ومن غير تخزين IP`, what: R`دالة [[hit]] بتتنادى مع كل صفحة، وتعدّ الزوار والمشاهدات في اليوم. مفيش كوكي، والـ IP مبيتكتبش في أي مكان، ومحدش يقدر يربط زائر النهارده بزائر امبارح.`, done: R`تلات أجهزة = ٣ زوار و ٥ مشاهدات، والبوت متعدّش، ونفس الموبايل تاني يوم طلع برقم مختلف.`, sol: R`## شكله وهو شغال

~~~text node demo.mjs
┌─────────┬──────────────┬──────────┬───────┐
│ (index) │ day          │ visitors │ views │
├─────────┼──────────────┼──────────┼───────┤
│ 0       │ '2026-12-07' │ 3        │ 5     │
│ 1       │ '2026-12-08' │ 1        │ 1     │
└─────────┴──────────────┴──────────┴───────┘
same phone, same code on both days: false
salts still stored: 2026-12-08
plain sha256: address 203.0.113.7 found after 28936 guesses
~~~

## الكود

~~~js visits.mjs
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";

export function openCounter(file = ":memory:") {
  const db = new DatabaseSync(file);
  db.exec($__bt
    create table if not exists salts (day text primary key, salt text not null);
    create table if not exists visits (day text, visitor text, path text, views int not null default 1, primary key (day, visitor, path));
  $__bt);
  const day = (now) => now.toISOString().slice(0, 10);
  const saltOf = (d) => {
    db.prepare("insert into salts values (?, ?) on conflict do nothing").run(d, crypto.randomBytes(32).toString("hex"));
    db.prepare("delete from salts where day < ?").run(d);        // yesterday's salt is gone: nobody can link the two days
    return db.prepare("select salt from salts where day = ?").get(d).salt;
  };
  return {
    db,
    hit({ ip, ua = "", path }, now = new Date()) {
      if (/bot|crawl|spider|curl/i.test(ua)) return;
      const d = day(now);
      const visitor = crypto.createHmac("sha256", saltOf(d)).update($__bt$__{ip}|$__{ua}$__bt).digest("hex").slice(0, 16);
      db.prepare($__btinsert into visits (day, visitor, path) values (?, ?, ?)
                  on conflict (day, visitor, path) do update set views = views + 1$__bt).run(d, visitor, path.split("?")[0].slice(0, 200));
    },
    report: () => db.prepare("select day, count(distinct visitor) as visitors, sum(views) as views from visits group by day order by day").all().map((r) => ({ ...r })),
  };
}
~~~

~~~js demo.mjs
import crypto from "node:crypto";
import { openCounter } from "./visits.mjs";
const c = openCounter();
const phone = { ip: "203.0.113.7", ua: "Phone Safari" }, laptop = { ip: "203.0.113.7", ua: "Laptop Chrome" }, other = { ip: "198.51.100.20", ua: "Phone Safari" };
const mon = new Date("2026-12-07T09:00:00Z"), tue = new Date("2026-12-08T09:00:00Z");
c.hit({ ...phone, path: "/" }, mon); c.hit({ ...phone, path: "/?utm=x" }, mon); c.hit({ ...phone, path: "/prices" }, mon);
c.hit({ ...laptop, path: "/" }, mon); c.hit({ ...other, path: "/" }, mon);
c.hit({ ip: "192.0.2.1", ua: "SomeBot/1.0", path: "/" }, mon);
const monday = c.db.prepare("select visitor from visits limit 1").get().visitor;
c.hit({ ...phone, path: "/" }, tue);
console.table(c.report());
console.log("same phone, same code on both days:", c.db.prepare("select count(*) as n from visits where day = '2026-12-08' and visitor = ?").get(monday).n > 0);
console.log("salts still stored:", c.db.prepare("select day from salts").all().map((r) => r.day).join(", "));

// why a plain hash is not enough: the network 203.0.x.x is only 65536 addresses
const plain = (ip) => crypto.createHash("sha256").update($__bt$__{ip}|Phone Safari$__bt).digest("hex");
const stored = plain(phone.ip);
let tries = 0, found;
for (let a = 0; a < 256 && !found; a++) for (let b = 0; b < 256; b++) { tries++; if (plain($__bt203.0.$__{a}.$__{b}$__bt) === stored) { found = $__bt203.0.$__{a}.$__{b}$__bt; break; } }
console.log($__btplain sha256: address $__{found} found after $__{tries} guesses$__bt);
~~~

## الشرح

- الرقم المتخزّن بصمة من [[IP + المتصفح]] بمفتاح سري عشوائي ([[salt]]). نفس الجهاز في نفس اليوم بيطلع نفس الرقم، فبيتعد مرة.
- **ليه مش [[sha256]] عادي؟** آخر سطر في الناتج: عناوين الـ IP عددها محدود، فاللي معاه الجدول بيجرّبهم كلهم. لقينا العنوان بعد ٢٨٩٣٦ تخمينة، يعني في لحظة. مع مفتاح سري ميقدرش يبدأ.
- **المفتاح بيتمسح كل يوم.** بعدها إحنا نفسنا منقدرش نرجّع الرقم لصاحبه ولا نربط يومين.
- [[on conflict ... do update set views = views + 1]]: أمر واحد بيضيف أو يزوّد. لو قريت الرقم وبعدين كتبته، طلبين مع بعض بيضيّعوا واحد.
- [[path.split("?")[0] ]]: اللي بعد علامة الاستفهام ممكن يبقى فيه إيميل أو كود دخول.

**اقرا الرقم صح:** ده «زوار في اليوم»، مش «ناس». موبايل ولابتوب لنفس الشخص = ٢، ومكتب كله ورا IP واحد وبنفس المتصفح = ١. ومينفعش تجمع زوار الأيام وتقول «زوار الشهر»: اللي جه كل يوم بيتعد ٣٠ مرة.

**الغلطة الشائعة:** ورا nginx أو Cloudflare كل الناس ليهم IP واحد (بتاع الـ proxy)، فالعدّاد يقف عند ١. خد العنوان من الـ header اللي الـ proxy **بتاعك** بيكتبه، مش من أي [[X-Forwarded-For]] الزائر يقدر يبعته بنفسه.

القانون في بلدك ممكن يعتبر البصمة بيانات شخصية حتى كده، فاكتبها في صفحة الخصوصية.` },
        { lvl: 'متوسط', t: R`ربط متجر بشركة شحن`, what: R`الناحيتين: تطلب شحنة من الشركة، وتستقبل تحديثاتها الموقّعة. من غير شحنة مكررة لو الرد ضاع، ومن غير تحديث قديم يرجّع طلب اتسلّم.`, done: R`التمن اختبارات خضرا، وفيهم: رد ضايع، وتوقيع بصيغة غلط، وتحديث وصل متأخر، وطلب ملغي.`, sol: R`## شكله وهو شغال

~~~text node --test ship.test.mjs
✔ a lost answer does not make a second shipment
✔ a real update
✔ the same signature written in hex is refused
✔ no signature, short signature
✔ delivered, then a late in_transit
✔ the same instant in another time zone is not newer
✔ a cancelled order stays cancelled
✔ unknown order and unknown word get 200
ℹ tests 8
ℹ suites 0
ℹ pass 8
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms ...
~~~

## الكود

~~~js ship.mjs
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
const SECRET = process.env.SHIP_WEBHOOK_SECRET;
if (!SECRET) throw new Error("SHIP_WEBHOOK_SECRET is missing");

export const db = new DatabaseSync(":memory:");
db.exec($__btcreate table orders (number text primary key, status text not null, tracking text unique, ship_at text);
  insert into orders values ('1201', 'paid', null, null), ('1202', 'cancelled', 'TRK-9', null);$__bt);

// their words -> ours. A word that is not here never changes an order
const WORDS = { picked_up: "shipped", in_transit: "shipped", delivered: "delivered", returned: "returned" };

export function validSignature(raw, header) {
  const want = crypto.createHmac("sha256", SECRET).update(raw).digest();        // bytes, not text
  const got = Buffer.from(String(header ?? ""), "base64");                      // this company sends base64
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}

export function shippingWebhook(raw, header) {
  if (!validSignature(raw, header)) return { status: 401, note: "bad signature" };
  let e;
  try { e = Object(JSON.parse(raw)); } catch { return { status: 400, note: "not json" }; }
  const at = new Date(e.at);
  if (typeof e.tracking !== "string" || Number.isNaN(at.getTime())) return { status: 400, note: "bad body" };
  if (!Object.hasOwn(WORDS, e.state)) return { status: 200, note: $__btignored: $__{e.state}$__bt };

  // one statement decides: newer than what we have, and never a cancelled order
  const r = db.prepare("update orders set status = ?, ship_at = ? where tracking = ? and status <> 'cancelled' and (ship_at is null or ship_at < ?)")
    .run(WORDS[e.state], at.toISOString(), e.tracking, at.toISOString());
  return { status: 200, note: r.changes ? "updated" : "nothing to update" };     // 200, or they send it again for days
}

// ask the company for a shipment. If we asked before and lost the answer, take the one that exists
export async function createShipment(number, api) {
  const mine = db.prepare("select tracking, status from orders where number = ?").get(number);
  if (!mine || mine.status !== "paid") throw new Error("not ready to ship");
  if (mine.tracking) return mine.tracking;
  let res = await api.create({ reference: number });
  if (res.status === 409) res = await api.find(number);
  if (!res.tracking) throw new Error($__btshipping company said $__{res.status}$__bt);
  db.prepare("update orders set tracking = ? where number = ?").run(res.tracking, number);
  return res.tracking;
}
~~~

~~~js ship.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
process.env.SHIP_WEBHOOK_SECRET = "lab-secret";
const { db, shippingWebhook, createShipment } = await import("./ship.mjs");

const mac = (raw, enc) => crypto.createHmac("sha256", "lab-secret").update(raw).digest(enc);
const send = (body, header) => { const raw = JSON.stringify(body); return shippingWebhook(raw, header ?? mac(raw, "base64")); };
const status = (n) => db.prepare("select status from orders where number = ?").get(n).status;

// a stand-in for the company: the first request arrives, but its answer is lost
const made = new Map();
let lose = true;
const api = {
  async create({ reference }) {
    if (made.has(reference)) return { status: 409 };
    made.set(reference, "TRK-1");
    if (lose) { lose = false; throw new Error("timeout"); }
    return { status: 201, tracking: "TRK-1" };
  },
  async find(reference) { return { status: 200, tracking: made.get(reference) }; },
};

test("a lost answer does not make a second shipment", async () => {
  await assert.rejects(createShipment("1201", api), /timeout/);
  assert.equal(await createShipment("1201", api), "TRK-1");
  assert.equal(made.size, 1);
});
test("a real update", () => { assert.equal(send({ tracking: "TRK-1", state: "in_transit", at: "2026-12-10T10:00:00Z" }).note, "updated"); assert.equal(status("1201"), "shipped"); });
test("the same signature written in hex is refused", () => { const b = { tracking: "TRK-1", state: "delivered", at: "2026-12-11T10:00:00Z" }; assert.equal(send(b, mac(JSON.stringify(b), "hex")).status, 401); });
test("no signature, short signature", () => { for (const h of ["", "abc"]) assert.equal(send({ tracking: "TRK-1" }, h).status, 401); });
test("delivered, then a late in_transit", () => {
  send({ tracking: "TRK-1", state: "delivered", at: "2026-12-11T10:00:00Z" });
  assert.equal(send({ tracking: "TRK-1", state: "in_transit", at: "2026-12-10T22:00:00Z" }).note, "nothing to update");
  assert.equal(status("1201"), "delivered");
});
test("the same instant in another time zone is not newer", () => assert.equal(send({ tracking: "TRK-1", state: "in_transit", at: "2026-12-11T12:00:00+02:00" }).note, "nothing to update"));
test("a cancelled order stays cancelled", () => { send({ tracking: "TRK-9", state: "in_transit", at: "2026-12-12T10:00:00Z" }); assert.equal(status("1202"), "cancelled"); });
test("unknown order and unknown word get 200", () => {
  assert.deepEqual(send({ tracking: "TRK-77", state: "delivered", at: "2026-12-12T10:00:00Z" }), { status: 200, note: "nothing to update" });
  assert.deepEqual(send({ tracking: "TRK-1", state: "constructor", at: "2026-12-12T10:00:00Z" }), { status: 200, note: "ignored: constructor" });
});
~~~

## الشرح

- **التوقيع بايتات، والنص شكل ليها.** نفس التوقيع ممكن يتكتب hex أو Base64. الشركة دي بتبعت Base64، فلو قارنت بـ [[digest("hex")]] كل الإشعارات الحقيقية هتترفض، وتفتكر إن السر غلط. رجّع اللي وصل لبايتات وقارن بايتات.
- [[timingSafeEqual]] بترمي خطأ لو الطولين مختلفين، فالطول بيتفحص قبلها.
- **الترتيب مش مضمون.** «في الطريق» ممكن توصل بعد «اتسلّم». بنخزّن وقت آخر تحديث، والشرط [[ship_at < ?]] **جوه** الـ [[update]]، فمفيش لحظة بين القراية والكتابة.
- [[toISOString()]] قبل المقارنة: [[12:00+02:00]] و [[10:00Z]] نفس اللحظة ونصين مختلفين. من غير التوحيد المقارنة بتبقى على الحروف.
- **[[200]] على طلب مش معروف:** أي رد تاني معناه «ابعت تاني»، والشركة هتفضل تعيد نفس الإشعار. سجّله عندك (الرقم والحالة والوقت) ومتسكتش عليه: ممكن يكون تحديث لشحنة ردّها ضاع عندك ولسه مسجّلتش رقمها. لما [[createShipment]] تجيب الرقم في المحاولة التانية، اسأل الشركة عن آخر حالة ليه.
- [[Object.hasOwn]]: كلمة زي [[constructor]] موجودة في أي object في JavaScript، ومن غيرها كانت هتعدّي.
- **الرد الضايع:** الطلب وصل للشركة والـ timeout حصل عندك. بنبعت رقم طلبنا كـ [[reference]]، ولما تقول «موجود قبل كده» ([[409]]) بنجيب الموجود بدل ما نقول للأدمن «فشل».

الشركة هنا وهمية جوه ملف الاختبار. قبل الحقيقية اقرا من وثائقها: صيغة التوقيع، وبتوقّع إيه بالظبط، وشكل رسالة الخطأ. وابعت طلب غلط قصدًا وشوف الرد الحقيقي، لأنه ساعات غير اللي في الوثائق.

**الغلطة الشائعة:** تعمل [[JSON.parse]] وبعدين توقّع الناتج. التوقيع على النص **زي ما وصل**، بمسافاته.` },
        { lvl: 'كبير', t: R`فواتير منصة فيها مدرسين كتير، وكل حارس ليه اختبار`, what: R`سيرفر بـ Node من غير مكتبات: الطالب بيشترك، والبوابة بتأكّد بإشعار موقّع، والمدرس يشوف فلوسه ويسترجع. وبعدين ملف بيشيل حارس حارس ويسأل الاختبارات: خدتوا بالكم؟`, done: R`١١ اختبار أخضر على HTTP حقيقي، و [[12 of 12 caught]] في ملف الكسر.`, ext: R`زوّد: أدمن للمنصة بتقرير لوحده، وصفحة HTML للمدرس، وحد لمحاولات الدخول، وتوكنات متخزّنة كبصمة مش كنص.`, sol: R`## شكله وهو شغال

~~~text node --test school.test.mjs
✔ buying: the server's price is what gets charged
✔ buying: a made-up price, a closed plan, another teacher's plan
✔ gateway: a signature made with another secret
✔ gateway: failed is not paid
✔ gateway: paid once, then the same notice again
✔ gateway: a smaller amount goes to review
✔ finance: each teacher sees their own money
✔ finance: a student, an assistant without the right, nobody
✔ invoice: mine, not mine, not there
✔ refund: only with the right, only their own, only once
✔ a body that is not json
ℹ tests 11
ℹ suites 0
ℹ pass 11
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms ...
~~~

~~~text node mutate.mjs
without the price check            caught, 1 failed
without closed plans               caught, 3 failed
without the plan's teacher         caught, 1 failed
without the signature              caught, 3 failed
without paid or failed             caught, 3 failed
without the paid amount            caught, 2 failed
without paid only from due         caught, 2 failed
without the teacher in the report  caught, 1 failed
without the teacher on an invoice  caught, 2 failed
without the student on an invoice  caught, 1 failed
without the assistant's right      caught, 2 failed
without refund once                caught, 1 failed
12 of 12 caught
~~~

## الملفات

~~~text
school/
  db.mjs            الجداول وبيانات التجربة
  app.mjs           القواعد كلها، من غير HTTP
  server.mjs        بيستقبل الطلب ويسلّمه لـ app
  school.test.mjs   بيفتح السيرفر ويكلّمه بـ fetch
  mutate.mjs        بيكسر نسخة ويشغّل الاختبارات عليها
~~~

~~~js db.mjs
import { DatabaseSync } from "node:sqlite";
export function openDb(file = ":memory:") {
  const db = new DatabaseSync(file);
  db.exec($__bt
    pragma foreign_keys = on;
    create table teachers (id integer primary key, name text not null);
    create table people (id integer primary key, token text unique not null, name text not null, role text not null check (role in ('teacher', 'assistant', 'student')),
                         teacher_id int not null references teachers, can text not null default '');
    create table plans (id text primary key, teacher_id int not null references teachers, title text not null, cents int not null check (cents > 0), active int not null default 1);
    create table invoices (id integer primary key, teacher_id int not null references teachers, student_id int not null references people, plan_id text not null references plans,
                           cents int not null check (cents > 0), status text not null default 'due' check (status in ('due', 'paid', 'refunded', 'review')), gateway_ref text unique);
  $__bt);
  return db;
}
export function seed(db) {
  db.exec($__bt
    insert into teachers values (10, 'Lina'), (20, 'Karim');
    insert into people (id, token, name, role, teacher_id, can) values
      (1, 'tok-lina', 'Lina', 'teacher', 10, ''), (2, 'tok-karim', 'Karim', 'teacher', 20, ''),
      (3, 'tok-sara', 'Sara', 'assistant', 10, 'finance.view'), (4, 'tok-omar', 'Omar', 'assistant', 10, ''),
      (5, 'tok-huda', 'Huda', 'student', 10, ''), (6, 'tok-mai', 'Mai', 'student', 20, '');
    insert into plans values ('piano', 10, 'Piano, one month', 40000, 1), ('trial', 10, 'Old trial', 100, 0), ('oud', 20, 'Oud, one month', 90000, 1);
  $__bt);
}
~~~

~~~js app.mjs
import crypto from "node:crypto";

export class Refuse extends Error { constructor(status, code) { super(code); this.status = status; } }
const whole = (v) => Number.isSafeInteger(v);

export function createApp({ db, secret, gateway }) {
  if (!secret) throw new Error("GATEWAY_SECRET is missing");
  const one = (sql, ...a) => db.prepare(sql).get(...a);
  const run = (sql, ...a) => db.prepare(sql).run(...a).changes;

  const login = (req) => {
    const user = one("select * from people where token = ?", String(req.headers.authorization ?? "").replace(/^Bearer /, ""));
    if (!user) throw new Refuse(401, "LOGIN");
    return user;
  };
  // whose money may this person touch? The answer comes from the session, never from the request
  const financeScope = (user, need) => {
    if (user.role !== "teacher" && !(user.role === "assistant" && user.can.split(",").includes(need))) throw new Refuse(403, "FORBIDDEN");
    return user.teacher_id;
  };
  const ownInvoice = (id, teacherId) => {
    const inv = one("select * from invoices where id = ? and teacher_id = ?", Number(id), teacherId);
    if (!inv) throw new Refuse(404, "NOT_FOUND");
    return inv;
  };

  const routes = [
    // a student buys. The body says which plan, and the price they saw
    ["POST", /^\/checkout$/, (req) => {
      const user = login(req);
      if (user.role !== "student") throw new Refuse(403, "FORBIDDEN");
      const { plan: planId, shown } = req.json();
      const plan = one("select * from plans where id = ? and teacher_id = ? and active = 1", String(planId), user.teacher_id);
      if (!plan) throw new Refuse(404, "PLAN_NOT_FOUND");
      if (shown !== plan.cents) throw new Refuse(409, "PRICE_CHANGED");
      const id = Number(db.prepare("insert into invoices (teacher_id, student_id, plan_id, cents) values (?, ?, ?, ?)").run(plan.teacher_id, user.id, plan.id, plan.cents).lastInsertRowid);
      return { invoice: id, url: gateway.charge(id, plan.cents) };
    }],
    // the payment company calls. The signature is the login
    ["POST", /^\/gateway$/, (req) => {
      const want = crypto.createHmac("sha256", secret).update(req.raw).digest();
      const got = Buffer.from(String(req.headers["x-signature"] ?? ""), "hex");
      if (got.length !== want.length || !crypto.timingSafeEqual(got, want)) throw new Refuse(401, "BAD_SIGNATURE");
      const e = req.json();
      if (!whole(e.invoice) || !whole(e.cents) || typeof e.ref !== "string") throw new Refuse(400, "BAD_BODY");
      if (e.state !== "paid") return { result: "ignored" };
      const inv = one("select * from invoices where id = ?", e.invoice);
      if (!inv) return { result: "unknown_invoice" };
      if (inv.cents !== e.cents) { run("update invoices set status = 'review', gateway_ref = ? where id = ? and status = 'due'", e.ref, inv.id); return { result: "review" }; }
      return { result: run("update invoices set status = 'paid', gateway_ref = ? where id = ? and status = 'due'", e.ref, inv.id) ? "paid" : "seen_before" };
    }],
    ["GET", /^\/finance$/, (req) => {
      const teacherId = financeScope(login(req), "finance.view");
      return { ...one("select count(*) as paid, coalesce(sum(cents), 0) as cents from invoices where status = 'paid' and teacher_id = ?", teacherId) };
    }],
    ["GET", /^\/invoices\/(\d+)$/, (req, id) => {
      const user = login(req);
      if (user.role !== "student") return { ...ownInvoice(id, financeScope(user, "finance.view")) };
      const mine = one("select id, plan_id, cents, status from invoices where id = ? and student_id = ?", Number(id), user.id);
      if (!mine) throw new Refuse(404, "NOT_FOUND");
      return { ...mine };
    }],
    ["POST", /^\/invoices\/(\d+)\/refund$/, (req, id) => {
      const inv = ownInvoice(id, financeScope(login(req), "finance.refund"));
      if (run("update invoices set status = 'refunded' where id = ? and status = 'paid'", inv.id) !== 1) throw new Refuse(409, "NOT_PAID");
      gateway.refund(inv.gateway_ref, inv.cents);
      return { refunded: inv.cents };
    }],
  ];

  return (req) => {
    try {
      for (const [method, re, handler] of routes) { const m = req.path.match(re); if (m && method === req.method) return { status: 200, body: handler(req, ...m.slice(1)) }; }
      throw new Refuse(404, "NO_ROUTE");
    } catch (e) {
      if (e instanceof Refuse) return { status: e.status, body: { error: e.message } };
      console.error(e);
      return { status: 500, body: { error: "SERVER" } };
    }
  };
}
~~~

~~~js server.mjs
import http from "node:http";
import { createApp, Refuse } from "./app.mjs";

export function createServer(deps) {
  const app = createApp(deps);
  return http.createServer(async (req, res) => {
    const chunks = [];
    let size = 0;
    for await (const c of req) { size += c.length; if (size > 100_000) return res.writeHead(413).end(); chunks.push(c); }
    const raw = Buffer.concat(chunks);                       // the signature is over these exact bytes
    const json = () => { try { return Object(JSON.parse(raw.toString("utf8"))); } catch { throw new Refuse(400, "NOT_JSON"); } };
    const out = app({ method: req.method, path: new URL(req.url, "http://x").pathname, headers: req.headers, raw, json });
    res.writeHead(out.status, { "content-type": "application/json", "cache-control": "no-store" }).end(JSON.stringify(out.body));
  });
}
~~~

~~~js school.test.mjs
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { openDb, seed } from "./db.mjs";
import { createServer } from "./server.mjs";

const db = openDb(); seed(db);
const gateway = { charged: [], refunds: [], charge(id, cents) { this.charged.push(cents); return $__bthttps://pay.lab.test/$__{id}$__bt; }, refund(ref, cents) { this.refunds.push([ref, cents]); } };
const server = createServer({ db, secret: "lab-secret", gateway });
let base;
before(() => new Promise((ok) => server.listen(0, "127.0.0.1", () => { base = $__bthttp://127.0.0.1:$__{server.address().port}$__bt; ok(); })));
after(() => server.close());

const call = async (who, method, path, body, headers = {}) => {
  const res = await fetch(base + path, { method, headers: { ...(who && { authorization: $__btBearer tok-$__{who}$__bt }), ...headers }, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) });
  const out = await res.json();
  return out.error ? $__bt$__{res.status} $__{out.error}$__bt : out;
};
const notice = (e, secret = "lab-secret") => { const raw = JSON.stringify(e); return call(null, "POST", "/gateway", raw, { "x-signature": crypto.createHmac("sha256", secret).update(raw).digest("hex") }); };
const status = (id) => db.prepare("select status from invoices where id = ?").get(id).status;

test("buying: the server's price is what gets charged", async () => {
  assert.equal((await call("huda", "POST", "/checkout", { plan: "piano", shown: 40000 })).invoice, 1);
  assert.deepEqual(gateway.charged, [40000]);
});
test("buying: a made-up price, a closed plan, another teacher's plan", async () => {
  assert.equal(await call("huda", "POST", "/checkout", { plan: "piano", shown: 100 }), "409 PRICE_CHANGED");
  assert.equal(await call("huda", "POST", "/checkout", { plan: "trial", shown: 100 }), "404 PLAN_NOT_FOUND");
  assert.equal(await call("huda", "POST", "/checkout", { plan: "oud", shown: 90000 }), "404 PLAN_NOT_FOUND");
  assert.equal(gateway.charged.length, 1);
});
test("gateway: a signature made with another secret", async () => { assert.equal(await notice({ invoice: 1, cents: 40000, ref: "G-1", state: "paid" }, "guess"), "401 BAD_SIGNATURE"); assert.equal(status(1), "due"); });
test("gateway: failed is not paid", async () => { assert.equal((await notice({ invoice: 1, cents: 40000, ref: "G-0", state: "failed" })).result, "ignored"); assert.equal(status(1), "due"); });
test("gateway: paid once, then the same notice again", async () => {
  assert.equal((await notice({ invoice: 1, cents: 40000, ref: "G-1", state: "paid" })).result, "paid");
  assert.equal((await notice({ invoice: 1, cents: 40000, ref: "G-1", state: "paid" })).result, "seen_before");
});
test("gateway: a smaller amount goes to review", async () => {
  await call("mai", "POST", "/checkout", { plan: "oud", shown: 90000 });
  assert.equal((await notice({ invoice: 2, cents: 100, ref: "G-2", state: "paid" })).result, "review");
  assert.equal(status(2), "review");
});
test("finance: each teacher sees their own money", async () => {
  await call("mai", "POST", "/checkout", { plan: "oud", shown: 90000 });
  await notice({ invoice: 3, cents: 90000, ref: "G-3", state: "paid" });
  assert.deepEqual(await call("lina", "GET", "/finance"), { paid: 1, cents: 40000 });
  assert.deepEqual(await call("karim", "GET", "/finance"), { paid: 1, cents: 90000 });
  assert.deepEqual(await call("sara", "GET", "/finance"), { paid: 1, cents: 40000 });
});
test("finance: a student, an assistant without the right, nobody", async () => {
  assert.equal(await call("huda", "GET", "/finance"), "403 FORBIDDEN");
  assert.equal(await call("omar", "GET", "/finance"), "403 FORBIDDEN");
  assert.equal(await call(null, "GET", "/finance"), "401 LOGIN");
});
test("invoice: mine, not mine, not there", async () => {
  assert.equal((await call("huda", "GET", "/invoices/1")).status, "paid");
  for (const who of ["lina", "huda"]) for (const id of [3, 999]) assert.equal(await call(who, "GET", $__bt/invoices/$__{id}$__bt), "404 NOT_FOUND", $__bt$__{who} $__{id}$__bt);
});
test("refund: only with the right, only their own, only once", async () => {
  assert.equal(await call("sara", "POST", "/invoices/1/refund"), "403 FORBIDDEN");
  assert.equal(await call("lina", "POST", "/invoices/3/refund"), "404 NOT_FOUND");
  assert.deepEqual(await call("lina", "POST", "/invoices/1/refund"), { refunded: 40000 });
  assert.equal(await call("lina", "POST", "/invoices/1/refund"), "409 NOT_PAID");
  assert.deepEqual(gateway.refunds, [["G-1", 40000]]);
  assert.equal((await notice({ invoice: 1, cents: 40000, ref: "G-1", state: "paid" })).result, "seen_before");
});
test("a body that is not json", async () => assert.equal(await call("huda", "POST", "/checkout", "{"), "400 NOT_JSON"));
~~~

~~~js mutate.mjs
// break one guard at a time in a copy, and ask the tests if they noticed
import fs from "node:fs";
import { spawnSync } from "node:child_process";
const breaks = [
  ["the price check", $__btif (shown !== plan.cents) throw new Refuse(409, "PRICE_CHANGED");$__bt, ""],
  ["closed plans", $__bt and active = 1", String(planId)$__bt, $__bt", String(planId)$__bt],
  ["the plan's teacher", $__btwhere id = ? and teacher_id = ? and active = 1", String(planId), user.teacher_id$__bt, $__btwhere id = ? and active = 1", String(planId)$__bt],
  ["the signature", $__btif (got.length !== want.length || !crypto.timingSafeEqual(got, want)) throw new Refuse(401, "BAD_SIGNATURE");$__bt, ""],
  ["paid or failed", $__btif (e.state !== "paid") return { result: "ignored" };$__bt, ""],
  ["the paid amount", $__btinv.cents !== e.cents$__bt, "false"],
  ["paid only from due", $__btstatus = 'paid', gateway_ref = ? where id = ? and status = 'due'$__bt, $__btstatus = 'paid', gateway_ref = ? where id = ?$__bt],
  ["the teacher in the report", $__btwhere status = 'paid' and teacher_id = ?", teacherId$__bt, $__btwhere status = 'paid'"$__bt],
  ["the teacher on an invoice", $__btwhere id = ? and teacher_id = ?", Number(id), teacherId$__bt, $__btwhere id = ?", Number(id)$__bt],
  ["the student on an invoice", $__btwhere id = ? and student_id = ?", Number(id), user.id$__bt, $__btwhere id = ?", Number(id)$__bt],
  ["the assistant's right", $__bt!(user.role === "assistant" && user.can.split(",").includes(need))$__bt, $__btuser.role !== "assistant"$__bt],
  ["refund once", $__btwhere id = ? and status = 'paid'", inv.id$__bt, $__btwhere id = ?", inv.id$__bt],
];
const source = fs.readFileSync("app.mjs", "utf8");
fs.mkdirSync("broken", { recursive: true });
for (const f of ["db.mjs", "server.mjs", "school.test.mjs"]) fs.copyFileSync(f, $__btbroken/$__{f}$__bt);
let missed = 0;
for (const [name, from, to] of breaks) {
  if (source.split(from).length !== 2) throw new Error($__bt"$__{name}": the line is not there exactly once$__bt);
  fs.writeFileSync("broken/app.mjs", source.replace(from, () => to));
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "school.test.mjs"], { cwd: "broken", encoding: "utf8" });
  const failed = Number(r.stdout.match(/^# fail (\d+)/m)?.[1]);
  if (!failed) missed++;
  console.log($__btwithout $__{name.padEnd(26)} $__{failed ? $__btcaught, $__{failed} failed$__bt : "NOT CAUGHT"}$__bt);
}
fs.rmSync("broken", { recursive: true });
console.log($__bt$__{breaks.length - missed} of $__{breaks.length} caught$__bt);
process.exitCode = missed ? 1 : 0;
~~~

محتاج Node 24 ([[node:sqlite]] جواه). مفيش [[npm install]].

## الشرح بترتيب البناء

1. **[[login]]** بترجّع الشخص من التوكن. كل اللي بعدها بيعتمد على الصف ده، ومفيش ولا مكان بيقرا [[teacher_id]] من الطلب.
2. **[[financeScope]]** بتجاوب على سؤال واحد: فلوس مين؟ الطالب عنده [[teacher_id]] هو كمان، فوجود الرقم مش دليل على حق. الدور بيتفحص الأول.
3. **[[/checkout]]**: العميل بيقول «أنهي باقة» و «شفت سعر كام». السعر اللي بيروح للبوابة من الجدول.
4. **[[/gateway]]**: التوقيع على البايتات زي ما وصلت، والمبلغ بيتقارن، والتعديل بشرط [[status = 'due']]. ولو المبلغ مختلف بنحفظ رقم العملية ([[gateway_ref]]) مع حالة المراجعة، عشان اللي هيراجع يلاقي الفلوس ويرجّعها. فالإشعار المتكرر بعد الاسترجاع مبيفتحش الفاتورة تاني (آخر سطر في اختبار الـ refund).
5. **[[ownInvoice]]**: فاتورة غيرك زي فاتورة مش موجودة.
6. **[[/refund]]**: بنغيّر الحالة الأول بشرط، وبعدين نكلّم البوابة. ضغطتين مع بعض، واحدة بس بتكسب.

**[[mutate.mjs]]** هو اللي بيخليك تصدّق الأخضر. ساعات كسر واحد بيوقّع تلات اختبارات، لأن الاختبارات بتكمّل على بعض (الفاتورة رقم ١ من أول اختبار). ده بيسهّل القراية، وتمنه إن أول اختبار أحمر هو اللي تبدأ بيه، والباقي غالبًا نتيجته.

**اللي ناقص قبل الحقيقي:** لو البوابة رفضت الاسترجاع بعد ما غيّرنا الحالة، الفاتورة هتقول [[refunded]] والفلوس مرجعتش. الحل حالة وسط ([[refunding]]) تتقفل لما البوابة تأكّد. والمشروع الأخير بيمسك الحالات اللي زي دي.

**الغلطة الشائعة:** تكتب [[if (user.teacher_id) sql += " and teacher_id = ..."]]. لو القيمة فاضية، الشرط بيختفي والتقرير بيرجّع فلوس الكل.` },
        { lvl: 'فكرة', t: R`مطابقة آخر اليوم: فلوس البوابة قصاد الطلبات`, what: R`سكريبت بياخد ملف CSV من لوحة بوابة الدفع وملف من قاعدتك، ويقول فين الفلوس والطلبات مش متفقين. الشبكة اللي بتمسك أي إشعار ضاع.`, done: R`لقى ٦ حالات، كل واحدة من نوع، والطلب السليم والطلب اللي دفعه فشل مظهروش.`, ext: R`شغّله كل ليلة على آخر يومين، وابعت رسالة لو [[exit code]] مش صفر، وصلّح حالة «دفع ولسه مستني» لوحدها بعد ما تسأل البوابة عن المعاملة.`, sol: R`## شكله وهو شغال

~~~text node reconcile.mjs gateway.csv orders.csv
1202 PAID, STILL PENDING    G-2: the customer is waiting
1203 WRONG AMOUNT           got 100.00, the order is 350.00
1204 PAID TWICE             1800.00 in G-4 + G-5, the order is 900.00
1205 REFUNDED, STILL OPEN   150.00
1206 OPENED, NO PAYMENT     200.00
1299 PAID, NO SUCH ORDER    300.00 in G-6

gateway 2850.00 | orders 2000.00 | 6 to look at
~~~

## الكود

~~~text gateway.csv
ref,order,amount,state
G-1,1201,40000,paid
G-2,1202,25000,paid
G-3,1203,10000,paid
G-4,1204,90000,paid
G-5,1204,90000,paid
G-6,1299,30000,paid
G-7,1205,15000,refunded
G-8,1207,12000,failed
~~~

~~~text orders.csv
order,amount,status
1201,40000,paid
1202,25000,pending
1203,35000,paid
1204,90000,paid
1205,15000,paid
1206,20000,paid
1207,12000,pending
~~~

~~~js reconcile.mjs
// node reconcile.mjs gateway.csv orders.csv : where the money and the orders disagree
import fs from "node:fs";
const read = (file) => {
  const [head, ...rows] = fs.readFileSync(file, "utf8").trim().split(/\r?\n/).map((l) => l.split(","));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const [gateway, orders] = [read(process.argv[2]), read(process.argv[3])];
const money = (c) => (c / 100).toFixed(2);
const say = [];

const paid = Map.groupBy(gateway.filter((g) => g.state === "paid"), (g) => g.order);
const refunded = new Set(gateway.filter((g) => g.state === "refunded").map((g) => g.order));
const known = new Map(orders.map((o) => [o.order, o]));

for (const [number, list] of paid) {
  const o = known.get(number);
  const got = list.reduce((s, g) => s + Number(g.amount), 0);
  const refs = list.map((g) => g.ref).join(" + ");
  if (!o) say.push([number, "PAID, NO SUCH ORDER", $__bt$__{money(got)} in $__{refs}$__bt]);
  else if (list.length > 1) say.push([number, "PAID TWICE", $__bt$__{money(got)} in $__{refs}, the order is $__{money(o.amount)}$__bt]);
  else if (got !== Number(o.amount)) say.push([number, "WRONG AMOUNT", $__btgot $__{money(got)}, the order is $__{money(o.amount)}$__bt]);
  else if (o.status !== "paid") say.push([number, "PAID, STILL " + o.status.toUpperCase(), $__bt$__{refs}: the customer is waiting$__bt]);
}
for (const o of orders) if (o.status === "paid" && !paid.has(o.order))
  say.push([o.order, refunded.has(o.order) ? "REFUNDED, STILL OPEN" : "OPENED, NO PAYMENT", money(o.amount)]);

for (const [n, what, more] of say.sort((a, b) => a[0].localeCompare(b[0]))) console.log(n, what.padEnd(22), more);
const sum = (list) => list.reduce((s, x) => s + Number(x.amount), 0);
console.log($__bt\ngateway $__{money(sum(gateway.filter((g) => g.state === "paid")))} | orders $__{money(sum(orders.filter((o) => o.status === "paid")))} | $__{say.length} to look at$__bt);
process.exitCode = say.length ? 1 : 0;
~~~

## الشرح

- [[Map.groupBy]] بتجمّع معاملات كل طلب (Node 21 وانت طالع)، فالطلب اللي اتدفع مرتين بيبان.
- بنلف في الاتجاهين: من البوابة للطلبات (دفع ومخدش)، ومن الطلبات للبوابة (خد ومدفعش). اتجاه واحد بيسيب نص المشاكل.
- المبالغ أرقام صحيحة بالقرش، والقسمة على ١٠٠ في الطباعة بس.
- الترتيب حسب مين مستعجل: «دفع ولسه مستني» عميل واقف دلوقتي، و «فتح من غير دفع» ممكن يكون ثغرة أو تفعيل يدوي من الأدمن. اسأل قبل ما تقفل.

**الغلطة الشائعة:** تقارن الإجماليين بس. هنا الفرق ٨٥٠، وده مجموع ست حاجات بعضها بالزايد وبعضها بالناقص. ولو طلعوا متساويين ممكن يكون غلطتين لغوا بعض.

الـ [[split(",")]] كفاية لملف أرقام. لو فيه أسامي أو نص بين علامات تنصيص، استخدم مكتبة CSV.` },
      ],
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
  if (Object.hasOwn(rates, currency) && Object.hasOwn(plan.prices, "USD")) return { amount: Math.round(plan.prices.USD * rates[currency]), exact: false };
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
- [[exact]]: السعر المكتوب لازم يطابق بالقرش. المحوّل بس مسموحله فرق ٣٪، لأن سعر الصرف ممكن يتحرك بين ما الصفحة فتحت والعميل داس. والرد فيه [[charged]]: اعرضه قبل الدفع، عشان العميل يشوف الرقم اللي هيتخصم فعلًا.
- [[Object.hasOwn(plan.prices, "USD")]]: باقة مالهاش سعر بالدولار متتحوّلش. من غير الشرط ده السعر بيطلع [[NaN]]، و [[NaN]] في أي مقارنة بترجّع [[false]]، يعني «الفرق أكبر من المسموح؟» جوابها لأ، والطلب بيعدّي. جرّبناها: البوابة استلمت [[NaN]].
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
        {
          cmd: "ربط جهاز بـ QR وتوقيع",
          title: "الموبايل يصوّر QR فيبقى موثوق: سر في الـ fragment، و HMAC، ومفتاح ECDSA متثبّت، و nonce ضد الإعادة",
          desc: R`برنامج على اللابتوب، وموبايل عايز يتحكم فيه، وبينهم سيرفر بيوصّل الرسايل (relay). السؤال: إزاي اللابتوب يتأكد إن ده موبايل صاحبه، والموبايل يتأكد إن ده اللابتوب الصح، **من غير ما نثق في السيرفر اللي في النص؟**

الفكرة: شاشة اللابتوب بتعرض QR فيه سر بيستخدم مرة واحدة. اللي صوّر الشاشة عنده السر، والسيرفر معندوش. أول مرة بنثبت بالسر، وبعدها كل طرف بيحفظ مفتاح التاني ويثبت بالتوقيع. وفي آخر الدرس بنشغّل سيرفر مؤذي بيعدّل الرسايل، ولازم يفشل.`,
          example: R`import crypto from 'node:crypto';
const secret = crypto.randomBytes(16).toString('base64url');
const link = new URL($__bthttps://link.example.test/#p=room7.$__{secret}$__bt);
console.log('server sees', link.origin + link.pathname);
const mac = (text) => crypto.createHmac('sha256', secret).update(text).digest('hex');
const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
const nonce = crypto.randomBytes(16).toString('base64url');
const text = JSON.stringify(['offer', 'room7', nonce, 'phone sdp']);
const sig = crypto.sign('sha256', text, privateKey);
const changed = text.replace('phone', 'relay');
console.log('real', crypto.verify('sha256', text, publicKey, sig), mac(text) === mac(text));
console.log('changed', crypto.verify('sha256', changed, publicKey, sig), mac(changed) === mac(text));`,
          lines: [
            R`مكتبة التشفير اللي جوه Node.`,
            R`السر: ١٦ بايت عشوائي (١٢٨ بت، محدش يخمّنه)، مكتوب [[base64url]] عشان ينفع جوه لينك.`,
            R`اللينك اللي بيتحط في الـ QR. السر بعد الـ [[#]] (الـ fragment).`,
            R`اللي السيرفر بيشوفه: [[https://link.example.test/]] بس. المتصفح مبيبعتش اللي بعد [[#]] في الطلب.`,
            R`HMAC: بصمة للنص محدش يقدر يعملها غير اللي معاه السر.`,
            R`مفتاحين للموبايل: خاص بيوقّع بيه ومبيخرجش منه، وعام بيديه للابتوب. [[P-256]] منحنى موجود في كل المتصفحات.`,
            R`رقم عشوائي جديد لكل محاولة (nonce)، اللابتوب هو اللي بيختاره.`,
            R`النص اللي بيتوقّع: نوع الرسالة، والغرفة، والـ nonce، والـ SDP، بترتيب ثابت.`,
            R`بنوقّع النص بالمفتاح الخاص. أي حد معاه العام يقدر يتأكد، ومحدش غيرنا يقدر يعمل التوقيع.`,
            R`سيرفر مؤذي بدّل كلمة واحدة.`,
            R`على النص الأصلي: التوقيع سليم والـ HMAC مطابق.`,
            R`على النص المتعدّل: الاتنين [[false]].`,
          ],
          try: R`في [[attack.mjs]] خلّي السيرفر المؤذي يبدّل [[phoneNonce]] بدل [[sdp]]. هيتمسك برضه؟ وبعدين شيل [[m.phoneNonce]] من دالة [[transcript]] وجرّب تاني: أي حقل بره النص اللي بيتوقّع، السيرفر يقدر يلعب فيه.`,
          pre: [{ to: "node/WebRTC بين جهازين من Node", why: R`الـ offer والـ answer اللي بنحميهم هنا، والـ signaling اللي في النص` }],
          teach: R`## ١. مين بيهاجم؟

قبل أي كود، اكتب الناس اللي خايف منها:

| المهاجم | عنده إيه | لازم |
|---|---|---|
| السيرفر اللي في النص | بيقرا ويعدّل ويعيد أي رسالة | ميقدرش يبقى طرف |
| حد عرف اسم الغرفة | يقدر يبعت للابتوب | يترفض |
| حد سجّل محاولة قديمة | رسالة صحيحة بتوقيع صحيح | متنفعش تاني |
| موبايل اتسرق أو اتباع | مفتاح كان موثوق | يتشال بضغطة |

وليه ده مهم في WebRTC بالذات: الـ SDP جواه بصمة شهادة التشفير ([[a=fingerprint:sha-256 …]]). اللي يقدر يبدّل الـ SDP يحط بصمته هو، ويقعد في النص، والتشفير نفسه يشتغل معاه عادي. فحماية الـ SDP = حماية الوصلة كلها.

---

## ٢. ليه السر بعد الـ [[#]]

~~~text
https://link.example.test/#p=f-cnA6XIb0M.6ga5pDN8qjWO5WWI-dGm9Q
└──────── بيروح للسيرفر ──┘ └─ الغرفة ─┘ └──── السر: بيفضل في المتصفح ────┘
~~~

لو السر كان في [[?p=…]] كان هيتسجّل في لوج السيرفر والـ proxy. الـ fragment مبيتبعتش في طلب HTTP أصلًا. بس فيه مكان بيفضل فيه: شريط العنوان والـ history، فالصفحة بتمسحه أول ما تقراه:

~~~js
const secret = location.hash;
history.replaceState(null, '', location.pathname);   // من غير ما يعمل صفحة جديدة في الـ history
~~~

> الكلام ده بيحمي من سيرفر الـ signaling. لو **الصفحة نفسها** جاية من سيرفر مخترَق، الكود بتاعها يقدر يقرا الـ [[#]] ويبعته. عشان كده الصفحة وحدها بتتحط على استضافة تثق فيها.

---

## ٣. الرحلة

~~~text
لابتوب                        السيرفر (مش موثوق)                موبايل
يعرض QR: غرفة + سر  ─────────── بالكاميرا، مش بالشبكة ───────────▶ يقرا السر
                     ◀──────────────  hello  ──────────────────
hostNonce جديد      ───────────────────────────────────────────▶
                     ◀── offer: sdp + pub + phoneNonce + sig + mac ──
يتأكد، ويحفظ pub
answer: sdp + pub + sig + mac ──────────────────────────────────▶ يتأكد، ويحفظ pub
~~~

- **[[mac]]** بيثبت «أنا شفت الشاشة». أول مرة بس.
- **[[sig]]** بيثبت «أنا صاحب المفتاح ده». كل مرة.
- **[[hostNonce]] و [[phoneNonce]]:** كل طرف بيحط رقم جديد، والتوقيع بيغطي الاتنين، فمفيش رسالة قديمة تنفع.

---

## ٤. الكود

~~~js pair.mjs
import crypto from 'node:crypto';

const rand = (n) => crypto.randomBytes(n).toString('base64url');
const newKeys = () => {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  return { privateKey, pub: publicKey.export({ type: 'spki', format: 'der' }).toString('base64url') };
};

// One string both sides build in the same order; change any field and it no longer matches.
const transcript = (kind, m) => JSON.stringify([kind, m.room, m.hostNonce, m.phoneNonce, m.sdp, m.pub]);

const mac = (secret, text) =>
  crypto.createHmac('sha256', Buffer.from(secret, 'base64url')).update(text).digest('base64url');
const sameMac = (a, b) => {
  const [x, y] = [Buffer.from(String(a)), Buffer.from(b)];
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
const sign = (privateKey, text) =>
  crypto.sign('sha256', Buffer.from(text), { key: privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url');
const verify = (pub, text, sig) => {
  try {
    const key = crypto.createPublicKey({ key: Buffer.from(pub, 'base64url'), type: 'spki', format: 'der' });
    return crypto.verify('sha256', Buffer.from(text), { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(sig, 'base64url'));
  } catch {
    return false;
  }
};

export class Laptop {
  keys = newKeys();
  room = rand(8);
  phones = new Set();
  nonces = new Map();
  qr = null;

  showQr(ttl = 10 * 60_000) {
    this.qr = { secret: rand(16), expires: Date.now() + ttl };
    return $__bthttps://link.example.test/#p=$__{this.room}.$__{this.qr.secret}$__bt;
  }

  challenge(from) {
    const nonce = rand(16);
    this.nonces.set(from, nonce);
    return nonce;
  }

  answer(from, offer) {
    const hostNonce = this.nonces.get(from);
    this.nonces.delete(from);
    if (!hostNonce) return { denied: 'no nonce' };

    const text = transcript('offer', { ...offer, room: this.room, hostNonce });
    if (!verify(offer.pub, text, offer.sig)) return { denied: 'bad signature' };

    let secret;
    if (offer.mac === undefined) {
      if (!this.phones.has(offer.pub)) return { denied: 'unknown phone' };
    } else {
      if (!this.qr || Date.now() > this.qr.expires) return { denied: 'no active qr' };
      if (!sameMac(offer.mac, mac(this.qr.secret, text))) return { denied: 'bad mac' };
      secret = this.qr.secret;
      this.qr = null;
      this.phones.add(offer.pub);
    }

    const reply = { sdp: 'laptop sdp', pub: this.keys.pub };
    const out = transcript('answer', { ...reply, room: this.room, hostNonce, phoneNonce: offer.phoneNonce });
    return { ...reply, sig: sign(this.keys.privateKey, out), ...(secret && { mac: mac(secret, out) }) };
  }
}

export class Phone {
  keys = newKeys();
  pinned = null;

  scan(link) {
    [this.room, this.secret] = new URL(link).hash.replace('#p=', '').split('.');
  }

  offer(hostNonce) {
    this.sent = { room: this.room, hostNonce, phoneNonce: rand(16) };
    const body = { sdp: 'phone sdp', pub: this.keys.pub, phoneNonce: this.sent.phoneNonce };
    const text = transcript('offer', { ...this.sent, ...body });
    return { ...body, sig: sign(this.keys.privateKey, text), ...(this.secret && { mac: mac(this.secret, text) }) };
  }

  accept(answer) {
    if (answer.denied) return $__btdenied: $__{answer.denied}$__bt;
    const text = transcript('answer', { ...this.sent, sdp: answer.sdp, pub: answer.pub });
    if (!verify(answer.pub, text, answer.sig)) return 'fake: bad signature';
    if (this.secret) {
      if (!sameMac(answer.mac, mac(this.secret, text))) return 'fake: bad mac';
      this.pinned = answer.pub;
      this.secret = null;
    } else if (answer.pub !== this.pinned) return 'fake: another key';
    return 'connected';
  }
}
~~~

- **[[transcript]]:** أهم سطر. الطرفين بيبنوا **نفس النص** من القيم اللي عندهم هم. و [[JSON.stringify]] لـ array مش لزق نصوص: لو لزقت [["ab" + "c"]] و [["a" + "bc"]] النص واحد والمعنى مختلف.
- **[[kind]]** أول عنصر ([[offer]] أو [[answer]]): من غيره السيرفر ممكن يرجّع للموبايل الـ offer بتاعه على إنه answer.
- **[[timingSafeEqual]]:** [[===]] بتقف عند أول حرف مختلف، ووقتها بيسرّب كام حرف صح. دي بتاخد نفس الوقت، ومحتاجة الطولين متساويين، فبنشوف الطول الأول.
- **[[ieee-p1363]]:** شكل التوقيع اللي المتصفح بيطلّعه (٦٤ بايت). Node الافتراضي عنده [[der]]، ومن غير السطر ده كل توقيع من موبايل حقيقي بيترفض (تمرين ٣).
- **[[this.nonces.delete(from)]] قبل أي فحص:** الـ nonce بيتحرق حتى لو المحاولة فشلت.
- **[[this.qr = null]] بعد النجاح بس:** لو محاولة غلط كانت بتحرق الـ QR، أي حد عارف الغرفة يقدر يعطّل الربط على صاحبه للأبد.
- **[[this.phones.add(offer.pub)]]:** ده الـ pinning. من هنا السر ملوش لازمة، والموبايل بيثبت بمفتاحه.

---

## ٥. السيرفر المؤذي

~~~js attack.mjs
import { Laptop, Phone } from './pair.mjs';

const same = (m) => m;
let peer = 0;
function connect(laptop, phone, { onOffer = same, onAnswer = same } = {}) {
  const from = $__btp$__{++peer}$__bt;
  const offer = onOffer(phone.offer(laptop.challenge(from)));
  return phone.accept(onAnswer(laptop.answer(from, offer)));
}
const show = (name, result) => console.log(name.padEnd(28), result);

const laptop = new Laptop();
const phone = new Phone();
const link = laptop.showQr();
const { origin, pathname } = new URL(link);
show('server sees', origin + pathname);

phone.scan(link);
show('tampered offer', connect(laptop, phone, { onOffer: (o) => ({ ...o, sdp: 'relay sdp' }) }));

const thief = new Phone();
thief.scan(link.replace(/\.[^.]*$/, '.AAAAAAAAAAAAAAAAAAAAAA'));
show('own key, no secret', connect(laptop, thief));

let recorded;
show('same qr after the attacks', connect(laptop, phone, { onOffer: (o) => (recorded = o) }));

const second = new Phone();
second.scan(link);
show('second phone, same qr', connect(laptop, second));

show('known phone again', connect(laptop, phone));
show('tampered answer', connect(laptop, phone, { onAnswer: (a) => ({ ...a, sdp: 'relay sdp' }) }));

const fake = new Laptop();
fake.room = laptop.room;
fake.phones.add(phone.keys.pub);
show('another laptop answers', connect(fake, phone));

laptop.challenge('replay');
show('replayed offer', JSON.stringify(laptop.answer('replay', recorded)));

laptop.phones.delete(phone.keys.pub);
show('removed phone', connect(laptop, phone));

const late = new Phone();
late.scan(laptop.showQr(-1));
show('expired qr', connect(laptop, late));
~~~

~~~text node attack.mjs
server sees                  https://link.example.test/
tampered offer               denied: bad signature
own key, no secret           denied: bad mac
same qr after the attacks    connected
second phone, same qr        denied: no active qr
known phone again            connected
tampered answer              fake: bad signature
another laptop answers       fake: another key
replayed offer               {"denied":"bad signature"}
removed phone                denied: unknown phone
expired qr                   denied: no active qr
~~~

| الهجوم | اتمسك بإيه |
|---|---|
| بدّل الـ SDP وساب التوقيع | التوقيع |
| بدّل كل حاجة ووقّع **بمفتاحه هو** | الـ HMAC: التوقيع سليم بس مفيش سر |
| لابتوب مزيّف بيرد على موبايل مربوط | المفتاح المتثبّت |
| أعاد offer حقيقي متسجّل | الـ nonce الجديد مش جوه التوقيع القديم |

الصف التاني هو اللي ناس كتير بتنساه: **التوقيع لوحده مبيثبتش مين**، بيثبت إن صاحب المفتاح ده هو اللي كتب. المهاجم عنده مفتاح برضه.

### الاختبار نفسه بيمسك؟

اختبار بينجح مش دليل لحد ما تشوفه بيفشل. فبنعمل نسخة في فولدر تاني من غير سطر الـ HMAC، ونشغّل نفس الهجوم على الاتنين:

~~~js mitm.mjs
import { Laptop, Phone } from './pair.mjs';
// same attack against the same code with the HMAC check removed
const laptop = new Laptop();
laptop.showQr();
const thief = new Phone();
thief.scan($__bthttps://link.example.test/#p=$__{laptop.room}.AAAAAAAAAAAAAAAAAAAAAA$__bt);
const offer = thief.offer(laptop.challenge('x'));
const r = laptop.answer('x', offer);
console.log(r.denied ? $__btdenied: $__{r.denied}$__bt : 'laptop accepted the thief');
~~~

~~~bash
mkdir nomac
grep -v "sameMac(offer.mac" pair.mjs > nomac/pair.mjs
cp mitm.mjs nomac/
node mitm.mjs
node nomac/mitm.mjs
~~~

~~~text الناتج
denied: bad mac
laptop accepted the thief
~~~

---

## ٦. في المتصفح

~~~js
const keys = await crypto.subtle.generateKey(
  { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
~~~

[[false]] = المفتاح الخاص **مينفعش يتصدّر**. بيتحفظ في IndexedDB كـ object، والكود بيقدر يوقّع بيه بس ميقدرش يقراه. لو حصل XSS، المهاجم يقدر يستخدمه طول ما الصفحة مفتوحة، بس مياخدوش معاه.

---

## الخلاصة

| القطعة | بتمنع |
|---|---|
| السر في الـ fragment | السيرفر واللوجات يشوفوه |
| ينتهي بعد ١٠ دقايق ولموبايل واحد | صورة قديمة للشاشة تنفع |
| HMAC بالسر على كل الحقول | حد يربط من غير ما يشوف الشاشة، أو يعدّل |
| ECDSA والمفتاح متثبّت | انتحال أي طرف بعد أول مرة |
| nonce من الطرفين | إعادة رسالة متسجّلة |
| قايمة أجهزة وزرار شيل | موبايل ضاع |`,
          deep: {
            why: R`HTTPS بيحميك من اللي على السلك، مش من السيرفر نفسه. لما السيرفر مجرد ساعي بريد، منطقي إنه ميقدرش يفتح الجوابات ولا يزوّرها. وكمان مفيش كلمة سر يفتكرها حد أو تتسرّب.`,
            how: R`الكاميرا قناة تانية غير الشبكة: السر عدّى من شاشة لعدسة، فالسيرفر مشافهوش. HMAC بيربط السر بالمفتاح العام مرة واحدة، وبعدها المفتاح العام المحفوظ بقى هو الهوية. نفس فكرة SSH: أول مرة بتقبل البصمة، وبعدها أي تغيير بيترفض. الفرق إن أول مرة هنا متأكَّد منها بالسر مش «قول yes».`,
            when: R`ربط موبايل بلابتوب أو تليفزيون أو طابعة، و «ادخل على الويب بالموبايل». ولو عايز تسجيل دخول لموقع عادي، passkeys (WebAuthn) جاهزة ومتراجعة، متبنيش بنفسك. والكود هنا للتعلّم ولأدواتك: قبل منتج فيه فلوس، خلّي متخصص يراجعه.`,
            mistakes: R`السر في [[?query]]. وتوقيع الـ SDP من غير المفتاح العام أو الـ nonce. ومقارنة HMAC بـ [[===]]. و QR مبينتهيش. وتحرق الـ QR مع أول محاولة غلط. وتكتفي بالتوقيع في أول ربط. وتنسى تتأكد من **رد اللابتوب** (نص الهجمات من الناحية دي). ومفيش طريقة تشيل موبايل.`,
          },
          sol: R`اتشغّل على ويندوز 11 و Node 24.22، من غير أي مكتبة. القيم العشوائية بتتغيّر كل مرة، والنتايج ثابتة. الـ SDP هنا نص بسيط عشان التركيز على الإثبات؛ مكانه في الحقيقي [[pc.localDescription().sdp]].`,
          practice: [
            { lvl: 'سريع', t: R`**فكّر وجاوب:** حد صوّر شاشتك والـ QR ظاهر، وفتح اللينك **قبلك**. الكود هيرفضه؟ وإنت هتعرف إزاي؟ وإيه اللي تزوّده؟`, done: R`عرفت إن الكود هيقبله، وعندك طريقتين على الأقل تخلي صاحب الجهاز ياخد باله.`, sol: R`~~~text الإجابة
هيتقبل: هو عنده السر فعلًا، والكود بيثق في اللي عنده السر.
هتعرف لأن الموبايل بتاعك هيترفض: denied: no active qr
~~~

- **زوّد تأكيد على اللابتوب:** «موبايل اسمه كذا عايز يتربط، توافق؟» قبل [[phones.add]].
- **أو رقم من ٤ أرقام** محسوب من الـ transcript ويظهر على الشاشتين، ولازم يبقوا زي بعض.
- **إشعار** بعد كل ربط، وقايمة أجهزة فيها زرار شيل.
- الـ ١٠ دقايق ومرة واحدة بيصغّروا الشباك، مبيقفلوهوش. كل تصميم ليه افتراض، والافتراض هنا: «اللي شايف الشاشة هو صاحبها».` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** اثبت إن الـ nonce هو اللي بيمنع الإعادة. سجّل offer حقيقي من موبايل مربوط وابعته تاني، على الكود السليم، وعلى نسخة فيها الـ nonce ثابت.`, done: R`السليم رفض، والنسخة البايظة قبلت.`, sol: R`~~~js replay.mjs
import { Laptop, Phone } from './pair.mjs';

const laptop = new Laptop();
const phone = new Phone();
phone.scan(laptop.showQr());
phone.accept(laptop.answer('first', phone.offer(laptop.challenge('first'))));

const offer = phone.offer(laptop.challenge('second'));
phone.accept(laptop.answer('second', offer));

laptop.challenge('attacker');
const r = laptop.answer('attacker', offer);
console.log(r.denied ? $__btreplay denied: $__{r.denied}$__bt : 'replay accepted');
~~~

~~~text الناتج: الكود السليم، وبعده نسخة فيها nonce = 'fixed'
replay denied: bad signature
replay accepted
~~~

- النسخة البايظة: [[challenge]] بترجّع [['fixed']]، و [[answer]] بتستخدم نفس القيمة. كل التوقيعات فيها سليمة، والمهاجم دخل من غير ما يعرف أي سر.
- الرسالة طلعت [[bad signature]] مش «replay»: اللابتوب بنى النص بالـ nonce الجديد، والتوقيع القديم على نص تاني. الـ nonce مبيتقارنش، هو **جوه** اللي بيتوقّع.
- لو بتستخدم وقت بدل الـ nonce («التوقيع صالح دقيقة»)، الإعادة بتنفع جوه الدقيقة دي.` },
            { lvl: 'تطبيق', t: R`**صلّح:** زميلك بيقول: «كل توقيعات الموبايل بتترفض في Node مع إن المفتاح صح». اعمل مفتاح بـ WebCrypto زي المتصفح، ووقّع، واتأكد منه في Node بالشكلين. واتأكد كمان إن المفتاح الخاص مبيتصدّرش.`, done: R`طلع [[false]] بالافتراضي و [[true]] بـ [[ieee-p1363]]، والتصدير رمى [[InvalidAccessError]].`, sol: R`~~~js browser.mjs
import crypto from 'node:crypto';

const { subtle } = globalThis.crypto;
const algo = { name: 'ECDSA', namedCurve: 'P-256' };
const pair = await subtle.generateKey(algo, false, ['sign', 'verify']);
const pub = Buffer.from(await subtle.exportKey('spki', pair.publicKey));
await subtle.exportKey('pkcs8', pair.privateKey).catch((e) => console.log('export private key:', e.name));

const text = Buffer.from('offer');
const sig = Buffer.from(await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, pair.privateKey, text));
const key = crypto.createPublicKey({ key: pub, type: 'spki', format: 'der' });
console.log('signature bytes', sig.length);
console.log('default (der)', crypto.verify('sha256', text, key, sig));
console.log('ieee-p1363   ', crypto.verify('sha256', text, { key, dsaEncoding: 'ieee-p1363' }, sig));
~~~

~~~text الناتج
export private key: InvalidAccessError
signature bytes 64
default (der) false
ieee-p1363    true
~~~

- توقيع ECDSA رقمين ([[r]] و [[s]]). WebCrypto بيحطهم ورا بعض: ٣٢ + ٣٢ = ٦٤ بايت. OpenSSL بيلفّهم في DER، وطوله بيتغيّر (حوالي ٧٠).
- [[crypto.verify]] **مبيرميش error** على الشكل الغلط، بيرجّع [[false]] زي توقيع مزوّر بالظبط. فلو كله بيترفض، شك في الشكل قبل ما تشك في المفتاح.` },
          ],
          ref: [
            { t: "Node.js: crypto.verify و dsaEncoding", url: "https://nodejs.org/api/crypto.html#cryptoverifyalgorithm-data-key-signature-callback" },
            { t: "MDN: URI fragment", url: "https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment" },
            { t: "MDN: SubtleCrypto.generateKey (extractable)", url: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/generateKey" },
            { t: "RFC 8827: WebRTC Security Architecture", url: "https://www.rfc-editor.org/rfc/rfc8827" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const secret = crypto.randomBytes(16);
const mac = (t) => crypto.createHmac("sha256", secret).update(t).digest();
const { privateKey, publicKey } = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
const enc = { dsaEncoding: "ieee-p1363" };
const text = (nonce, sdp) => JSON.stringify(["offer", "room7", nonce, sdp]);
const sig = crypto.sign("sha256", text("n1", "phone sdp"), { key: privateKey, ...enc });
const ok = (t) => crypto.verify("sha256", t, { key: publicKey, ...enc }, sig);
console.log("signature bytes", sig.length);
console.log("real", ok(text("n1", "phone sdp")));
console.log("tampered", ok(text("n1", "relay sdp")));
console.log("replayed", ok(text("n2", "phone sdp")));
console.log("same mac", crypto.timingSafeEqual(mac("a"), mac("a")), crypto.timingSafeEqual(mac("a"), mac("b")));
const u = new URL("https://link.example.test/#p=room7.secret");
console.log("server sees", u.pathname + u.search);`, expect: [R`signature bytes 64`, R`real true`, R`tampered false`, R`replayed false`, R`same mac true false`, R`server sees /`] },
          ],
        },
        {
          cmd: "توقيع صح بيترفض بين لغتين",
          title: "Android بيوقّع و Node بيرفض، والمفتاح سليم: بايتات JSON مختلفة، و DER قصاد raw",
          desc: R`موبايل (Kotlin) بيوقّع رسالة، والسيرفر (Node) بيتأكد. نفس المفتاح ونفس المحتوى، و [[crypto.verify]] بترجّع [[false]] كل مرة. مفيش error ومفيش سبب.

السبب كان **اتنين مع بعض**، وتصليح واحد بس مبيبانش:
1. كل طرف بيبني النص بنفسه بـ JSON، و Android كاتب [[k\/9]] و JavaScript كاتبة [[k/9]]. نفس المعنى وبايتات مختلفة، والتوقيع على البايتات.
2. Java بتطلّع توقيع ECDSA بشكل اسمه DER، والتاني مستني الشكل الخام (٦٤ بايت).

القاعدة: ابعت البايتات اللي وقّعتها زي ما هي، واتأكد منها **قبل** ما تفكّها.`,
          example: R`import crypto from 'node:crypto';
const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
const phone = '["offer","k\\/9"]';
const laptop = JSON.stringify(JSON.parse(phone));
const sig = crypto.sign('sha256', phone, privateKey);
const check = (text, dsaEncoding) => crypto.verify('sha256', text, { key: publicKey, dsaEncoding }, sig);
console.log(phone, laptop, sig.length);
console.log(check(laptop, 'ieee-p1363'), check(laptop, 'der'));
console.log(check(phone, 'ieee-p1363'), check(phone, 'der'));`,
          lines: [
            R`مكتبة التشفير اللي جوه Node.`,
            R`مفتاح للموبايل: خاص بيوقّع وعام بنتأكد بيه.`,
            R`النص زي ما [[org.json]] في Android بيكتبه: قبل كل [[/]] فيه [[\]]. (في الكود [[\\]] عشان نكتب [[\]] واحدة جوه نص.)`,
            R`اللابتوب فكّ الـ JSON وبناه تاني. القيمة هي هي، بس الكتابة بقت [[k/9]].`,
            R`التوقيع على بايتات **الموبايل**. الافتراضي في Node هو DER، زي Java.`,
            R`فحص بنجرّب بيه أي نص بأي شكل توقيع.`,
            R`بيطبع النصين جنب بعض، وطول التوقيع (من ٦٩ لـ ٧٢، بيتغيّر كل مرة).`,
            R`نص اللابتوب: [[false false]]. مهما غيّرت الشكل، البايتات غلط.`,
            R`نص الموبايل: [[false true]]. لازم الاتنين يبقوا صح مع بعض.`,
          ],
          try: R`شيل الـ [[/]] من القيمة وخليها [[k9]]، وشغّل تاني. نص اللابتوب هيتقبل بـ [[der]]! يعني العطل بيظهر ويختفي حسب **محتوى** الرسالة، وده اللي بيخليه يعدّي من اختبارات بقيم بسيطة.`,
          pre: [{ to: "sec/ربط جهاز بـ QR وتوقيع", why: R`التوقيع بيتستخدم في إيه، و [[ieee-p1363]] من ناحية المتصفح` }],
          teach: R`## ١. المعمل: الموبايل الحقيقي بيوقّع

تطبيق Android صغير بيعمل مفتاح ويوقّع ويطبع الرسالة في اللوج. الجزء المهم:

~~~kotlin MainActivity.kt
package lab.desklink

import android.app.Activity
import android.os.Bundle
import android.util.Base64
import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import java.security.KeyPairGenerator
import java.security.Signature
import java.security.spec.ECGenParameterSpec

class MainActivity : Activity() {
    private fun b64(b: ByteArray) = Base64.encodeToString(b, Base64.NO_WRAP)

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        val keys = KeyPairGenerator.getInstance("EC").apply { initialize(ECGenParameterSpec("secp256r1")) }.generateKeyPair()
        val text = JSONArray(listOf("offer", "room7", "a=ice-pwd:k/9+x")).toString()
        val sig = Signature.getInstance("SHA256withECDSA").run {
            initSign(keys.private)
            update(text.toByteArray())
            sign()
        }
        val message = JSONObject()
            .put("room", "room7").put("sdp", "a=ice-pwd:k/9+x")
            .put("pub", b64(keys.public.encoded)).put("sig", b64(sig)).put("debugText", text)
        Log.i("desklink", b64(message.toString().toByteArray()))
    }
}
~~~

[[debugText]] مؤقت للتشخيص: النص اللي اتوقّع بالظبط. وعلى اللابتوب:

~~~js verify.mjs
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const m = JSON.parse(readFileSync('sign-msg.json', 'utf8'));
const key = crypto.createPublicKey({ key: Buffer.from(m.pub, 'base64'), type: 'spki', format: 'der' });
const sig = Buffer.from(m.sig, 'base64');
const mine = JSON.stringify(['offer', m.room, m.sdp]);

console.log('phone signed ', m.debugText);
console.log('laptop builds', mine);
console.log('signature bytes', sig.length, 'first byte', sig[0].toString(16));
for (const [name, text] of [['laptop text', mine], ['phone text ', m.debugText]])
  for (const dsaEncoding of ['ieee-p1363', 'der'])
    console.log(name, dsaEncoding.padEnd(10), crypto.verify('sha256', Buffer.from(text), { key, dsaEncoding }, sig));
~~~

~~~text الناتج (الرسالة من فون وهمي Android 14)
phone signed  ["offer","room7","a=ice-pwd:k\/9+x"]
laptop builds ["offer","room7","a=ice-pwd:k/9+x"]
signature bytes 71 first byte 30
laptop text ieee-p1363 false
laptop text der        false
phone text  ieee-p1363 false
phone text  der        true
~~~

---

## ٢. التضييق: جدول ٢ × ٢

[[verify]] بترجّع [[false]] بس، من غير ما تقول ليه. فبنفصل السببين:

| | توقيع خام | توقيع DER |
|---|---|---|
| **النص اللي اللابتوب بناه** | ✗ | ✗ |
| **النص اللي الموبايل وقّعه** | ✗ | ✓ |

خانة واحدة بس صح. لو جرّبت كل سبب لوحده كنت هتشوف ✗ في الحالتين، وتقول «مش ده السبب» وتلغي تصليح سليم. **لما يبقى فيه مشتبهين مستقلين، جرّب كل التركيبات.**

وعشان تلاقي المشتبهين أصلًا:

1. **اطبع النص من الطرفين** جنب بعض. متقولش «هو نفس الـ JSON»: قارن البايتات (hash أو [[===]]).
2. **بص على أول بايت في التوقيع وطوله:** [[30]] وطول حوالي ٧٠ = DER. و ٦٤ بالظبط = خام.
3. المفتاح نفسه: لو أي خانة طلعت ✓، المفتاح بريء.

---

## ٣. السبب الأول: JSON مش بايتات

الـ JSON بيسمح بكذا كتابة لنفس القيمة، وكل مكتبة بتختار. من نفس المعمل:

| المكتبة | [["نص"]] | [["a/b"]] | [[1.0]] |
|---|---|---|---|
| [[JSON.stringify]] | [["نص"]] | [["a/b"]] | [[1]] |
| Python [[json.dumps]] | [["\u0646\u0635"]] | [["a/b"]] | [[1.0]] |
| Android [[org.json]] | | [["a\/b"]] | |

(الخانات الفاضية متقاستش.) وترتيب المفاتيح والمسافات كمان بيختلفوا. فأي توقيع على «JSON هبنيه عندي» هيقع مع أول لغة تانية.

### الحل: وقّع بايتات وابعتها

~~~js bytes.mjs
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const m = JSON.parse(readFileSync('sign-msg.json', 'utf8'));
const key = crypto.createPublicKey({ key: Buffer.from(m.pub, 'base64'), type: 'spki', format: 'der' });

function open(payload, sig) {
  if (!crypto.verify('sha256', Buffer.from(payload), { key, dsaEncoding: 'der' }, Buffer.from(sig, 'base64'))) return 'refused';
  const [kind, room, sdp] = JSON.parse(payload);
  return { kind, room, sdp };
}
console.log(open(m.debugText, m.sig));
console.log(open(m.debugText.replace('room7', 'room8'), m.sig));
~~~

~~~text الناتج
{ kind: 'offer', room: 'room7', sdp: 'a=ice-pwd:k/9+x' }
refused
~~~

- الرسالة بقت [[{ payload: "نص", sig: "…" }]]. الـ [[payload]] **نص** جواه JSON، واللي اتوقّع هو اللي وصل.
- **الترتيب:** تأكد الأول، وبعدين [[JSON.parse]]. وخد القيم من الـ [[payload]] بس؛ أي حقل بره التوقيع مش موثوق.
- JWT بيعمل نفس الفكرة: التوقيع على النص اللي بين النقط، مش على الـ JSON بعد الفك.

| البديل | ليه لأ |
|---|---|
| تشيل الـ [[\]] بـ [[replace]] | حليت حرف واحد. المسافات والعربي والأرقام لسه |
| شكل JSON موحّد (RFC 8785) | سليم، بس محتاج مكتبة صح في كل لغة |
| تبني نص بفاصل: [[room + "\|" + sdp]] | لو قيمة فيها الفاصل، رسالتين مختلفتين بيبقوا نفس النص |

---

## ٤. السبب التاني: DER ولا خام

توقيع ECDSA رقمين، [[r]] و [[s]]، كل واحد ٣٢ بايت في P-256:

~~~text
خام (ieee-p1363):  [ r: 32 بايت ][ s: 32 بايت ]                     = 64 دايمًا
DER:               30 len | 02 len r… | 02 len s…                  = 69 لـ 72 تقريبًا
~~~

| مين بيطلّع إيه | الشكل |
|---|---|
| Java و Kotlin بـ [[SHA256withECDSA]] | DER، وده اللي طلع من الموبايل فوق |
| Node بـ [[crypto.sign]] | DER، إلا لو كتبت [[dsaEncoding: 'ieee-p1363']] |
| المتصفح بـ [[crypto.subtle.sign]] | خام، ٦٤ بايت لـ P-256 |

اختار واحد في الاتفاق بين الطرفين واكتبه. لو السيرفر Node، أسهل حاجة [[dsaEncoding: 'der']]. ولو الطرف التاني متصفح، لازم تحويل (تمرين ٣).

---

## ٥. تمنعها

- **اختبار بيشغّل الطرفين الحقيقيين.** اختبار Node بيوقّع بـ Node وبيتأكد بـ Node أخضر دايمًا، والعطل ده عمره ما هيظهر فيه.
- لو ده صعب في كل مرة، سجّل رسالة حقيقية من الموبايل في ملف واختبر عليها ([[sign-msg.json]] هنا).
- حط في قيم الاختبار [[/]] وعربي و [["]] وسطر جديد. قيم زي [[abc]] بتخبّي كل ده.
- في الـ log بتاع الرفض اطبع **طول** التوقيع و hash النص، ومتطبعش مفاتيح ولا أسرار.

## الخلاصة

| شفت | يعني |
|---|---|
| [[false]] دايمًا | شكل التوقيع أو طريقة بناء النص |
| [[false]] ساعات | محتوى معيّن: [[/]] أو عربي أو رقم عشري |
| أول بايت في التوقيع [[30]] | شكله DER، فاتأكد بـ [[dsaEncoding: 'der']] |
| طول التوقيع ٦٤ بايت بالظبط | شكله خام، فاتأكد بـ [[ieee-p1363]] |`,
          deep: {
            why: R`مكتبات التشفير بترجّع [[false]] من غير سبب عن قصد: الشرح بيساعد المهاجم. فانت اللي لازم تعمل التشخيص بالمقارنة.`,
            how: R`التوقيع بيتحسب على hash البايتات، فبايت واحد زيادة بيغيّر كل حاجة. والتوقيع نفسه مش نص له شكل واحد: رقمين كبار، والاتفاق على كتابتهم جه من معيارين مختلفين (ASN.1 بتاع الشهادات، و IEEE P1363). ٣ لغات شغالة صح لوحدها ممكن متفهمش بعض.`,
            when: R`أي رسالة موقّعة بتعدّي بين لغتين: webhook، و API بتوقيع، وتطبيق موبايل وسيرفر، وتحديثات موقّعة. ولو نفس اللغة في الطرفين، برضه وقّع البايتات: نسخة جديدة من المكتبة ممكن تغيّر الكتابة.`,
            mistakes: R`تفكّ الـ body وتبنيه تاني قبل ما تتأكد من توقيع webhook (نفس العطل بالظبط: خد الـ raw body). وتقفل التحقق «مؤقتًا» عشان تكمّل. وتجرّب كل سبب لوحده. وتاخد [[room]] من بره الـ payload الموقّع.`,
          },
          sol: R`الرسالة اتوقّعت على فون وهمي Android 14 (API 34)، واتفحصت في Node 24.22 على ويندوز 11. Python من [[python:3-alpine]]. المفاتيح اتعملت للمعمل ومتستخدمتش تاني.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اللابتوب بيبني النص بـ [[JSON.stringify]] من الحقول، ومتظبط على [[der]]. الموبايل بعت تلات رسايل قيمتها: [["abc"]]، و [["a/b"]]، و [["نص"]]. أنهي واحدة هتتقبل؟`, done: R`عرفت إن abc بس مضمونة، وإن a/b أكيد مرفوضة، وليه لازم تقيس التالتة.`, sol: R`~~~text الإجابة
"abc"   مقبولة: مفيش حرف ليه كتابتين
"a/b"   مرفوضة: org.json بيكتبها a\/b (شفناها في الناتج)
"نص"    متخمّنش: Python بتكتبها \u0646\u0635 و JavaScript زي ما هي. org.json لازم تتقاس.
~~~

- عشان كده العطل ده بيتبلّغ عنه إنه «عشوائي»: مفاتيح ICE وعناوين URL فيها [[/]] ساعات وساعات لأ.
- «لازم أقيس» إجابة صح. اللي بيكتب «أكيد زي JavaScript» هو اللي بيقع.` },
            { lvl: 'تطبيق', t: R`**صلّح السيرفر:** [[open(payload, sig)]] تتأكد من البايتات زي ما وصلت وبعدين تفكّ. جرّبها على رسالة سليمة، وعلى نفس الرسالة واسم الغرفة متغيّر.`, done: R`الأولى رجّعت الحقول، والتانية [[refused]].`, sol: R`~~~js bytes.mjs
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const m = JSON.parse(readFileSync('sign-msg.json', 'utf8'));
const key = crypto.createPublicKey({ key: Buffer.from(m.pub, 'base64'), type: 'spki', format: 'der' });

function open(payload, sig) {
  if (!crypto.verify('sha256', Buffer.from(payload), { key, dsaEncoding: 'der' }, Buffer.from(sig, 'base64'))) return 'refused';
  const [kind, room, sdp] = JSON.parse(payload);
  return { kind, room, sdp };
}
console.log(open(m.debugText, m.sig));
console.log(open(m.debugText.replace('room7', 'room8'), m.sig));
~~~

~~~text الناتج
{ kind: 'offer', room: 'room7', sdp: 'a=ice-pwd:k/9+x' }
refused
~~~

- مفيش [[JSON.stringify]] في السيرفر خالص، فمفيش طريقة يختلف بيها عن الموبايل.
- [[JSON.parse]] بعد التحقق: نص مش موقّع ميوصلش للـ parser ولا للكود بتاعك.` },
            { lvl: 'تحدي', t: R`**ابني:** [[derToRaw(der)]] تحوّل DER لـ ٦٤ بايت، عشان سيرفر أو متصفح مستني الخام. واختبرها على ٢٠٠٠ توقيع، مش واحد.`, done: R`٢٠٠٠ من ٢٠٠٠ اتقبلوا بـ [[ieee-p1363]]، وشفت إن طول الـ DER بيتغيّر.`, sol: R`~~~js der.mjs
import crypto from 'node:crypto';

export function derToRaw(der, size = 32) {
  let at = 2;
  const number = () => {
    if (der[at] !== 0x02) throw new Error('not a DER signature');
    const bytes = der.subarray(at + 2, at + 2 + der[at + 1]);
    at += 2 + der[at + 1];
    const trimmed = bytes[0] === 0 ? bytes.subarray(1) : bytes;
    return Buffer.concat([Buffer.alloc(size - trimmed.length), trimmed]);
  };
  if (der[0] !== 0x30) throw new Error('not a DER signature');
  return Buffer.concat([number(), number()]);
}

const { privateKey, publicKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
const lengths = {};
let good = 0;
for (let i = 0; i < 2000; i++) {
  const text = Buffer.from($__btmessage $__{i}$__bt);
  const der = crypto.sign('sha256', text, privateKey);
  lengths[der.length] = (lengths[der.length] ?? 0) + 1;
  if (crypto.verify('sha256', text, { key: publicKey, dsaEncoding: 'ieee-p1363' }, derToRaw(der))) good++;
}
console.log('DER lengths', lengths);
console.log('converted and verified', good, 'of 2000');
~~~

~~~text الناتج
DER lengths { '69': 4, '70': 512, '71': 1028, '72': 456 }
converted and verified 2000 of 2000
~~~

- في DER الرقم بيتكتب بأقل عدد بايتات، ولو أول بت فيه ١ بيتحط قبله [[00]] عشان ميتفهمش سالب. فـ **٣٣ بايت** نشيل الصفر، و **٣١** نزوّد صفر من الشمال.
- اللي بينسى الزيادة من الشمال كوده بيقع كل كام مية توقيع. تجربة واحدة هتعدّي، و ٢٠٠٠ بتكشفه.
- ده لـ P-256: كل الأطوال أقل من ١٢٨ فبايت الطول واحد. لـ P-521 محتاج تتعامل مع طول أكبر، أو مكتبة.` },
          ],
          ref: [
            { t: "Node.js: crypto.verify و dsaEncoding", url: "https://nodejs.org/api/crypto.html#cryptoverifyalgorithm-data-key-signature-callback" },
            { t: "Android: Signature", url: "https://developer.android.com/reference/java/security/Signature" },
            { t: "RFC 8785: JSON Canonicalization Scheme", url: "https://www.rfc-editor.org/rfc/rfc8785" },
            { t: "MDN: SubtleCrypto.sign (ECDSA)", url: "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/sign" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import crypto from "node:crypto";
const { privateKey, publicKey } = crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
const phone = '["offer","k\\/9"]';
const laptop = JSON.stringify(JSON.parse(phone));
const sig = crypto.sign("sha256", phone, privateKey);
const check = (text, dsaEncoding) => crypto.verify("sha256", text, { key: publicKey, dsaEncoding }, sig);
console.log(phone, laptop);
console.log("laptop text", check(laptop, "ieee-p1363"), check(laptop, "der"));
console.log("phone text", check(phone, "ieee-p1363"), check(phone, "der"));`, expect: [R`["offer","k\/9"] ["offer","k/9"]`, R`laptop text false false`, R`phone text false true`] },
          ],
        }
      ]
    }
]);
