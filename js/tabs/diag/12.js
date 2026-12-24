// تكملة تاب diag: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/diag/01.js (شرح حقول الدرس في أوله)
MORE("diag", [
    {
      t: "أعطال من غير ولا error",
      l: 3,
      n: "داتا وهمية غطّت على استعلام بايظ، وخدمة واقعة من شهور والموقع شغّال، وشرط أمان قفل على نفسه ٦ أسابيع، ورسالة «فيه تعديلات» ومحدش عدّل",
      goal: [R`تلاقي العطل اللي مبيقولش إنه عطل: الشاشة شكلها سليم، واللوج مفيهوش error، والأرقام غلط.`],
      projects: [
        { lvl: 'صغير', t: R`[[demo-scan.mjs]]: بيدوّر على ناس مش موجودة`, what: R`سكربت بيقرا فولدر الكود ويطلّع أي اسم أو إيميل أو تليفون أو نسبة مكتوبين بالإيد في كود بيشوفه الزبون، ومعاه قايمة استثناءات كل واحد فيها ليه سبب. من درس «fallback ساكت بيخبّي العطل».`, done: R`مسك [[Mona Demo]] والنسبة المكتوبة بالإيد والتليفون الوهمي، وساب ملفات الاختبار، وطلّع استثناء مبقاش له لازمة، ورفض يقول «نضيف» على فولدر مفيهوش كود.`, sol: R`## شكله

~~~text bash demo
$ node demo-scan.mjs shop
src/contact.html:2  placeholder address: +201000000000
src/dashboard.js:1  invented person: Mona Demo
src/dashboard.js:1  a fallback list with data in it: FALLBACK = [{
src/dashboard.js:2  a percentage written by hand: "+17.5%"
demo-scan.json  the exception for src/about.html ("lorem") matches nothing any more, delete it
3 files read, 5 to look at
exit 1
$ node demo-scan.mjs fixed
nothing invented
3 files read, 0 to look at
$ node demo-scan.mjs moved
no code files in moved\css: nothing was checked
exit 2
~~~

## الكود

~~~js demo-scan.mjs
// node demo-scan.mjs [folder]: invented people, addresses and numbers inside the code that customers see
import fs from "node:fs"; import path from "node:path";
const root = process.argv[2] ?? ".", cfg = JSON.parse(fs.readFileSync(path.join(root, "demo-scan.json"), "utf8"));
const rules = [
  ["invented person", /\b(?:Mona|John|Jane|Test|Foo)\s+(?:Demo|Doe|User|Bar)\b|اسم تجريبي|عميل تجريبي/],
  ["placeholder address", /[\w.]+@(?:example|test)\.(?:com|org|net)|\+?\d*(?:0{6,}|1234567)\d*/],
  ["a percentage written by hand", /["'$__bt][+-]\d+(?:\.\d+)?%["'$__bt]/],
  ["a fallback list with data in it", /\b\w*(?:FALLBACK|MOCK|DUMMY|SAMPLE)\w*\s*=\s*\[\s*[^\]\s]/i],
  ["filler text", /lorem ipsum/i],
];
const all = fs.readdirSync(path.join(root, cfg.folder), { recursive: true }).map((f) => path.join(cfg.folder, f).replaceAll("\\", "/"));
const files = all.filter((f) => /\.(?:[cm]?[jt]sx?|html|vue|json)$/.test(f) && !cfg.skip.some((s) => f.includes(s)));
if (files.length === 0) { console.error($__btno code files in $__{path.join(root, cfg.folder)}: nothing was checked$__bt); process.exit(2); }

const found = [], used = new Set();
for (const f of files) fs.readFileSync(path.join(root, f), "utf8").split("\n").forEach((line, i) => {
  for (const [say, re] of rules) {
    const m = line.match(re);
    if (!m) continue;
    const ok = cfg.allow.find((a) => a.file === f && a.text?.length >= 4 && line.includes(a.text));
    if (ok) { used.add(ok); continue; }
    found.push($__bt$__{f}:$__{i + 1}  $__{say}: $__{m[0].trim().slice(0, 50)}$__bt);
  }
});
for (const a of cfg.allow) {
  if (!(a.text?.length >= 4)) { found.push($__btdemo-scan.json  the exception for $__{a.file} is too short ("$__{a.text ?? ""}"), it would silence the whole file$__bt); continue; }
  if (!a.why) found.push($__btdemo-scan.json  the exception for $__{a.file} has no "why"$__bt);
  if (!used.has(a)) found.push($__btdemo-scan.json  the exception for $__{a.file} ("$__{a.text}") matches nothing any more, delete it$__bt);
}
console.log(found.join("\n") || "nothing invented");
console.log($__bt$__{files.length} files read, $__{found.length} to look at$__bt);
process.exitCode = found.length ? 1 : 0;
~~~

~~~json shop/demo-scan.json
{
  "folder": "src",
  "skip": [".test.", "/seed/"],
  "allow": [
    { "file": "src/contact.html", "text": "placeholder=", "why": "grey hint inside the empty box, the visitor sees that it is a hint" },
    { "file": "src/about.html", "text": "lorem", "why": "page not written yet" }
  ]
}
~~~

والملفات اللي اتجرّب عليها:

~~~js shop/src/dashboard.js
const FALLBACK = [{ id: 1042, customer: "Mona Demo", total: 1250 }];
export const stats = { orders: 0, trend: "+17.5%" };
export const orders = (rows) => (rows?.length ? rows : FALLBACK);
~~~

~~~html shop/src/contact.html
<input type="email" placeholder="you@example.com">
<a href="tel:+201000000000">كلمنا</a>
~~~

~~~js shop/src/cart.js
const EMPTY = [];
export const total = (lines = EMPTY) => lines.reduce((s, l) => s + l.price * l.qty, 0);
export const vat = "14%";
~~~

~~~js shop/src/cart.test.js
export const user = { name: "Test User", email: "a@example.com" };
~~~

وده [[dashboard.js]] بعد التصليح (في فولدر [[fixed]]):

~~~js fixed/src/dashboard.js
export const stats = (now, before) => ({ orders: now, trend: before ? $__bt$__{(((now - before) / before) * 100).toFixed(1)}%$__bt : "no earlier month" });
export const orders = ({ rows, error }) => (error ? { state: "error" } : rows.length ? { state: "ready", rows } : { state: "empty" });
~~~

## ليه كده

- **القاعدة على الشكل:** [["+17.5%"]] بين علامتين تنصيص ومعاها إشارة = حد كتبها بإيده، لأن النسبة الحقيقية بتتحسب. و [["14%"]] في [[cart.js]] عدّت لأنها من غير إشارة، وهي فعلًا نسبة ثابتة.
- **[[const EMPTY = []]] عدّت:** قايمة فاضية مش كذبة. القاعدة بتدوّر على قايمة فيها حاجة.
- **كل استثناء معاه [[why]]:** بعد سنة، «ليه السطر ده مسموح؟» ليها إجابة مكتوبة.
- **الاستثناء اللي مبقاش بيطابق حاجة بيتبلّغ عنه:** لو سيبته، هيسكّت أول سطر وهمي ييجي في نفس الملف بعدين.
- **صفر ملفات = [[exit 2]]:** الفولدر اتنقل؟ الفحص يقول «مقريتش حاجة»، مش «مفيش حاجة».

## الغلطة اللي وقعنا فيها

أول نسخة كانت بتقبل استثناء [["text": ""]]. وأي سطر في الدنيا «فيه» نص فاضي، فالملف كله سكت، والأداة قالت [[nothing invented]] وهي شايفة Mona. دلوقتي أي استثناء أقصر من ٤ حروف بيتبلّغ عنه وميتاخدش بيه.

## حدوده

بيمسك اللي شكله معروف. رقم زي [[orders: 214]] مكتوب بالإيد شكله زي أي رقم، ومفيش قاعدة هتعرفه. عشان كده الفحص ده بيكمّل المشروع الأخير تحت (كسّر الخدمة وشوف الشاشة) ومبيغنيش عنه.` },
        { lvl: 'صغير', t: R`[[once.js]]: عطل واحد = سطر واحد`, what: R`أداة لوج للأعطال اللي بتتكرر: أول مرة تكتب سطر، وبعدها تسكت وتعدّ، وكل ساعة تفكّرك، ولما الخدمة ترجع تقول رجعت بعد قد إيه. من درس «fallback ساكت بيخبّي العطل».`, done: R`٢٥٠ فشل في يوم اتكتبوا في ٦ سطور تحكي القصة كلها، و ٥ اختبارات بساعة وهمية.`, sol: R`## شكله

~~~text bash demo
$ node day.js
09:00 geo DOWN: 403 account suspended
10:00 geo still down for 1.0 h, 61 failures: 403 account suspended
11:00 geo still down for 2.0 h, 121 failures: 403 account suspended
12:00 geo still down for 3.0 h, 181 failures: 403 account suspended
13:00 geo still down for 4.0 h, 241 failures: 403 account suspended
13:10 geo BACK after 4.2 h, 250 failures
250 failures that day
$ node --test once.test.js
✔ a thousand failures in a minute are one line
✔ still down after an hour: one reminder with the count
✔ a different reason is news
✔ it says when it is back, and forgets
✔ health can say since when
ℹ tests 5
ℹ pass 5
ℹ fail 0
ℹ skipped 0
~~~

من غيرها كانوا ٢٥٠ سطر زي بعض. ومن غير لوج خالص كان محدش هيعرف.

## الكود

~~~js once.js
// const seen = once("geo", log); … seen.failed("403: account suspended") on every failure, seen.worked() on every success
function once(name, log, { every = 3_600_000, now = Date.now } = {}) {
  let first = null, count = 0, lastSaid = 0, reason = "";
  const lasted = () => { const m = Math.round((now() - first) / 60_000); return m < 60 ? $__bt$__{m} min$__bt : $__bt$__{(m / 60).toFixed(1)} h$__bt; };
  return {
    failed(why) {
      count++;
      if (first === null) { first = now(); lastSaid = now(); reason = why; log($__bt$__{name} DOWN: $__{why}$__bt); return; }
      if (why !== reason) { reason = why; lastSaid = now(); log($__bt$__{name} still down, new reason: $__{why}$__bt); return; }
      if (now() - lastSaid >= every) { lastSaid = now(); log($__bt$__{name} still down for $__{lasted()}, $__{count} failures: $__{why}$__bt); }
    },
    worked() {
      if (first === null) return;
      log($__bt$__{name} BACK after $__{lasted()}, $__{count} failures$__bt);
      first = null; count = 0;
    },
    state: () => (first === null ? { status: "ok" } : { status: "down", since: new Date(first).toISOString(), failures: count, reason }),
  };
}
module.exports = { once };
~~~

~~~js day.js (يوم كامل في لحظة)
// one day of a shop: a visitor every minute, and the geo service is down from 09:00 to 13:10
const { once } = require("./once.js");
let clock = Date.UTC(2026, 0, 5, 8);
const hour = () => new Date(clock).toISOString().slice(11, 16);
const seen = once("geo", (l) => console.log(hour(), l), { now: () => clock });
let failures = 0;
for (let minute = 0; minute < 600; minute++, clock += 60_000) {
  const down = minute >= 60 && minute < 310;
  if (down) { failures++; seen.failed("403 account suspended"); } else seen.worked();
}
console.log($__bt$__{failures} failures that day$__bt);
~~~

~~~js once.test.js
const { test } = require("node:test"); const assert = require("node:assert/strict"); const { once } = require("./once.js");
const MIN = 60_000;
function lab() { let t = Date.UTC(2026, 0, 5, 9); const lines = []; return { lines, wait: (m) => { t += m * MIN; }, seen: once("geo", (l) => lines.push(l), { now: () => t }) }; }

test("a thousand failures in a minute are one line", () => {
  const { lines, seen } = lab(); for (let i = 0; i < 1000; i++) seen.failed("403"); assert.deepEqual(lines, ["geo DOWN: 403"]);
});
test("still down after an hour: one reminder with the count", () => {
  const { lines, seen, wait } = lab(); for (let i = 0; i < 90; i++) { seen.failed("403"); wait(1); } assert.deepEqual(lines, ["geo DOWN: 403", "geo still down for 1.0 h, 61 failures: 403"]);
});
test("a different reason is news", () => {
  const { lines, seen } = lab(); seen.failed("403"); seen.failed("timeout"); seen.failed("timeout"); assert.equal(lines.length, 2); assert.match(lines[1], /new reason: timeout/);
});
test("it says when it is back, and forgets", () => {
  const { lines, seen, wait } = lab(); seen.failed("403"); wait(25); seen.worked(); seen.worked();
  assert.deepEqual(lines, ["geo DOWN: 403", "geo BACK after 25 min, 1 failures"]); assert.deepEqual(seen.state(), { status: "ok" });
});
test("health can say since when", () => { const { seen } = lab(); seen.failed("403"); assert.deepEqual(seen.state(), { status: "down", since: "2026-01-05T09:00:00.000Z", failures: 1, reason: "403" }); });
~~~

## ليه كده

- **سطر كل ساعة مش كل فشل:** الـ «لسه واقع من ٤ ساعات» خبر. تكرار نفس السطر ألف مرة دوشة.
- **سبب جديد = سطر جديد:** لو كان [[403]] وبقى [[timeout]]، ده عطل تاني ولازم يبان.
- **[[worked()]] بتتنده مع كل نجاح:** وهي ساكتة لو مكانش فيه عطل. من غيرها مش هتعرف امتى رجعت.
- **[[state()]] جاهزة لـ [[/health]]:** «واقع من امتى وليه» في مكان واحد، من غير ما حد يدوّر في اللوج.
- **[[now]] من برّه:** يوم كامل بيتجرّب في جزء من الثانية.

## غلطة شائعة

تكتب [[once("geo", log)]] **جوه** الدالة اللي بتخدم الزيارة. كل زيارة هتعمل عدّاد جديد أول مرة ليه، وهترجع لسطر [[geo DOWN]] لكل زيارة (جرّبناها بـ ٣ زيارات: ٣ سطور). اعمله مرة واحدة فوق، جنب الـ [[require]].

## حدوده

العدّاد في ذاكرة البرنامج. لو عندك ٤ نسخ من السيرفر هتشوف ٤ سطور، ولو اترستر هيبدأ من الأول. لشركة كبيرة ده شغل Sentry أو Grafana، والفكرة هي هي (بيسمّوها grouping).` },
        { lvl: 'متوسط', dir: 'four-states', t: R`شاشة طلبات بأربع حالات مبتكدبش`, what: R`صفحة HTML واحدة بتعرض طلبات النهارده، وليها ٤ أشكال واضحة: بتحمّل، ومفيش طلبات، وفيه طلبات، ومعرفناش نجيبهم. وزراير تخلّي «السيرفر» يرد بكل طريقة عشان تشوفهم بعينك. من درس «fallback ساكت بيخبّي العطل».`, done: R`«مفيش طلبات» و «معرفناش نجيب الطلبات» مستحيل تتلخبط في بعض، وسيرفر ساكت بيتحوّل لرسالة بعد ٣ ثواني، و ٥ اختبارات في Chrome خضرا.`, sol: R`## شكله

دوس على الزراير الأربعة:

~~~live 430 520 index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلبات النهارده</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 20px; background: #f4f5f7; color: #1d2430; font: 16px/1.6 system-ui, sans-serif; }
  main { max-width: 560px; margin: auto; }
  h1 { margin: 0 0 12px; font-size: 22px; }
  .try { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
  button { min-height: 40px; padding: 0 14px; border: 1px solid #b9c0cc; border-radius: 8px; background: #fff; color: inherit; font: inherit; cursor: pointer; }
  button:focus-visible { outline: 3px solid #1f6feb; outline-offset: 2px; }
  .panel { min-height: 190px; padding: 18px; border-radius: 12px; background: #fff; border: 1px solid #dde1e8; }
  .panel[data-state="error"] { border-color: #b3261e; background: #fdf3f2; }
  .count { margin: 0; font-size: 34px; font-weight: 700; }
  .title { margin: 0; font-size: 20px; font-weight: 700; }
  ul { margin: 8px 0 0; padding: 0; list-style: none; }
  li { display: flex; justify-content: space-between; padding: 6px 0; border-top: 1px solid #edf0f4; }
  .bar { height: 16px; margin: 12px 0; border-radius: 6px; background: #e4e8ee; animation: breathe 1.2s infinite alternate; }
  .bar:nth-child(2) { width: 60%; }
  @keyframes breathe { to { opacity: .45; } }
  @media (prefers-reduced-motion: reduce) { .bar { animation: none; } }
  small { color: #566073; }
</style>
</head>
<body>
<main>
  <h1>طلبات النهارده</h1>
  <div class="try" role="group" aria-label="السيرفر هيرد بإيه؟">
    <button data-server="ready">فيه طلبات</button>
    <button data-server="empty">مفيش طلبات</button>
    <button data-server="error">السيرفر وقع</button>
    <button data-server="slow">بطيء جدًا</button>
  </div>
  <section class="panel" id="panel" aria-live="polite"></section>
</main>
<script>
  // a pretend server; a real page asks its own API here
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const servers = {
    async ready() { await wait(500); return [{ customer: "سارة", total: 300 }, { customer: "كريم", total: 120 }, { customer: "نور", total: 90 }]; },
    async empty() { await wait(500); return []; },
    async error() { await wait(500); throw new Error("500: no such column: customer"); },
    async slow() { await wait(60000); return []; },
  };

  const panel = document.getElementById("panel");
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };

  // one function for each state, and nothing else is allowed to write in the panel
  const views = {
    loading: () => [el("small", "بنجيب الطلبات…"), el("div", "", "bar"), el("div", "", "bar")],
    empty: () => [el("p", "0", "count"), el("p", "لسه مفيش طلبات النهارده. أول طلب هيظهر هنا.")],
    ready: ({ rows }) => {
      const list = el("ul");
      for (const r of rows) { const li = el("li"); li.append(el("span", r.customer), el("b", r.total + " جنيه")); list.append(li); }
      return [el("p", String(rows.length), "count"), list];
    },
    error: ({ reason, again }) => {
      const b = el("button", "جرّب تاني"); b.onclick = again;
      return [el("p", "معرفناش نجيب الطلبات", "title"), el("p", "ده مش معناه إن مفيش طلبات. " + reason), b];
    },
  };
  function show(state, data = {}) { panel.dataset.state = state; panel.replaceChildren(...views[state](data)); }

  let turn = 0;                                              // the newest press wins
  async function load(server) {
    const mine = ++turn, again = () => load(server);
    show("loading");
    try {
      const rows = await Promise.race([servers[server](), wait(3000).then(() => { throw new Error("timeout"); })]);
      if (mine !== turn) return;
      if (!Array.isArray(rows)) throw new Error("not a list");
      show(rows.length ? "ready" : "empty", { rows });
    } catch (e) {
      if (mine !== turn) return;
      console.error("orders:", e.message);                   // the real reason goes to the log, not to the visitor
      show("error", { again, reason: e.message === "timeout" ? "السيرفر مردّش في ٣ ثواني." : "فيه مشكلة عندنا واتسجّلت." });
    }
  }
  document.querySelector(".try").onclick = (e) => { const s = e.target.dataset.server; if (s) load(s); };
  load("ready");
</script>
</body>
</html>
~~~

## اللي تاخد بالك منه في الكود

- **[[views]] فيها دالة لكل حالة، و [[show]] هي الوحيدة اللي بتكتب في اللوحة.** فمستحيل يفضل رقم قديم ورا رسالة خطأ.
- **القرار في سطر واحد:** [[rows.length ? "ready" : "empty"]]، وده بيتنفّذ بس لو الطلب نجح. الفشل له طريق تاني خالص ([[catch]]).
- **[[data-state]] على العنصر:** الـ CSS بيلوّن بيه، والاختبار بيسأل عليه، وانت بتشوفه في DevTools.
- **السبب الحقيقي في الـ console، والزبون بيشوف كلام يفهمه.** [[no such column]] مش رسالة لزبون.
- **[[Promise.race]] مع ٣ ثواني:** من غيرها «بطيء جدًا» هيفضل يحمّل دقيقة.
- **[[turn]]:** لو دست على زرارين ورا بعض، رد القديم ممكن ييجي بعد الجديد ويغطّي عليه. كل طلب بياخد رقم، واللي رقمه مش الأخير بيتجاهل نفسه.
- **[[textContent]] مش [[innerHTML]]:** اسم العميلة داتا جاية من برّه.
- **[[aria-live="polite"]]:** قارئ الشاشة بيقرا الحالة الجديدة لما تتغيّر.

## الاختبارات

~~~js states.spec.mjs
import { test, expect } from "@playwright/test"; import { pathToFileURL } from "node:url";
const panel = (page) => page.locator("#panel");
test.beforeEach(({ page }) => page.goto(pathToFileURL("index.html").href));

test("three real orders", async ({ page }) => { await expect(panel(page)).toHaveAttribute("data-state", "ready"); await expect(panel(page).getByRole("listitem")).toHaveCount(3); });
test("an empty day says so", async ({ page }) => { await page.getByRole("button", { name: "مفيش طلبات" }).click(); await expect(panel(page)).toHaveAttribute("data-state", "empty"); await expect(panel(page)).toContainText("لسه مفيش طلبات"); });
test("a failure never shows a number, and the log has the reason", async ({ page }) => {
  const said = []; page.on("console", (m) => said.push(m.text()));
  await page.getByRole("button", { name: "السيرفر وقع" }).click();
  await expect(panel(page)).toHaveAttribute("data-state", "error");
  await expect(panel(page)).not.toContainText(/\d/); await expect(panel(page)).not.toContainText("column");
  expect(said).toContain("orders: 500: no such column: customer");
});
test("a silent server becomes an error after three seconds", async ({ page }) => { await page.getByRole("button", { name: "بطيء جدًا" }).click(); await expect(panel(page)).toHaveAttribute("data-state", "loading"); await expect(panel(page)).toContainText("مردّش", { timeout: 5000 }); });
test("a late answer does not cover a newer one", async ({ page }) => {
  await page.getByRole("button", { name: "السيرفر وقع" }).click(); await page.getByRole("button", { name: "فيه طلبات" }).click();
  await expect(panel(page)).toHaveAttribute("data-state", "ready"); await page.waitForTimeout(700); await expect(panel(page)).toHaveAttribute("data-state", "ready");
});
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: "list",
  workers: 1,
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

~~~text bash demo
$ npx playwright test
Running 5 tests using 1 worker
  ok 1 states.spec.mjs:5:1 › three real orders
  ok 2 states.spec.mjs:6:1 › an empty day says so
  ok 3 states.spec.mjs:7:1 › a failure never shows a number, and the log has the reason
  ok 4 states.spec.mjs:14:1 › a silent server becomes an error after three seconds
  ok 5 states.spec.mjs:15:1 › a late answer does not cover a newer one
  5 passed
~~~

(التشغيل محتاج [[npm i -D @playwright/test]]. و [[channel: "chrome"]] معناها استخدم Chrome اللي على جهازك، من غير تنزيل متصفح تاني.)

أهم سطر: [[not.toContainText(/\d/)]] في حالة الخطأ. **ولا رقم واحد** على الشاشة، لأن أي رقم هناك هيتقري على إنه حقيقي.

## الغلطة الشائعة في صفحة حقيقية

شيل [[servers]] والزراير، وحط [[fetch("/api/orders")]]، ومعاها [[if (!res.ok) throw new Error(res.status)]]. من غير السطر ده [[fetch]] بتعتبر رد [[500]] نجاح.` },
        { lvl: 'متوسط', t: R`[[stuck.mjs]]: المهمة شغّالة، بس بتشتغل؟`, what: R`سكربت بيقرا لوج كل مهمة دورية (باك أب، وفواتير، وقفل القديم، وإيميلات) ويقول مين مبطّل، ومين بيرفض كل يوم لنفس السبب، ومين بيصحى في ميعاده ومبيعملش حاجة. من درس «الحماية علّقت للأبد».`, done: R`٤ أعطال في ٤ مهام اتمسكوا بأساميهم، ولوجاتهم كلها مفيهاش كلمة [[error]]. والمهمة السليمة اللي عندها ساعات هادية محدش زعق عليها.`, sol: R`## شكله

~~~text bash demo
$ node lab.mjs && grep -ci error logs/*.log
logs/backup.log:0
logs/close-old.log:0
logs/emails.log:0
logs/invoices.log:0
exit 1
$ tail -n 2 logs/close-old.log
2026-01-04T09:00:00.000Z done=0 waiting=58 skipped="more than 30 disappeared"
2026-01-05T09:00:00.000Z done=0 waiting=59 skipped="more than 30 disappeared"
$ node stuck.mjs 2026-01-05T09:30:00Z
✗ backup     no run for 9 days, it should run every 24 h
✓ invoices   ok
✗ close-old  refused 21 times in a row, for 20 days: "more than 30 disappeared"
             the queue grew in every one of the last 5 runs: 55 → 56 → 57 → 58 → 59
✗ emails     7 runs in a row did nothing while 45 were waiting
             the queue grew in every one of the last 5 runs: 21 → 27 → 33 → 39 → 45
✗ reports    the log is missing or empty: it may never have run
5 jobs, 4 need someone
exit 1
~~~

([[grep -c]] بيرجّع [[exit 1]] لما ميلاقيش حاجة. وده اللي كان بيحصل: كل اللي بيدوّر على [[error]] شايف كله تمام.)

## شكل اللوج

الأداة محتاجة من كل مهمة سطر واحد كل مرة: الوقت، و [[done]] (خلّص كام)، و [[waiting]] (فاضل كام)، و [[skipped]] لو رفضت تشتغل ومعاها السبب. **سطر حتى لو معملتش حاجة**، لأن السكوت مالوش معنى واحد.

## الكود

~~~js stuck.mjs
// node stuck.mjs [now]: reads the log of every periodic job and says which one stopped doing its work, even with no error in it
import fs from "node:fs";
const jobs = JSON.parse(fs.readFileSync("jobs.json", "utf8")), now = process.argv[2] ? Date.parse(process.argv[2]) : Date.now();
const H = 3_600_000, ago = (ms) => (ms < 48 * H ? $__bt$__{Math.round(ms / H)} h$__bt : $__bt$__{Math.round(ms / H / 24)} days$__bt);
let bad = 0;

// one line for each run: 2026-01-05T03:00:00Z done=12 waiting=0 [skipped="the reason"]
function runs(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, "utf8").split("\n").filter(Boolean).map((l) => {
    const pick = (k) => l.match(new RegExp($__bt\\b$__{k}=(?:"([^"]*)"|(\\S+))$__bt))?.slice(1).find((x) => x !== undefined);
    return { at: Date.parse(l.split(" ")[0]), done: Number(pick("done")), waiting: Number(pick("waiting")), skipped: pick("skipped") };
  });
}
const tail = (list, ok) => { let i = list.length; while (i > 0 && ok(list[i - 1])) i--; return list.slice(i); };   // the runs at the end that are all like this

for (const [name, j] of Object.entries(jobs)) {
  const all = runs(j.log), says = [];
  if (all.length === 0) says.push("the log is missing or empty: it may never have run");
  else {
    const last = all.at(-1), silent = now - last.at;
    if (Number.isNaN(last.at) || Number.isNaN(last.done) || Number.isNaN(last.waiting)) says.push("the last line cannot be read: did someone change the log format?");
    if (silent > j.everyHours * 2 * H) says.push($__btno run for $__{ago(silent)}, it should run every $__{j.everyHours} h$__bt);
    const skips = tail(all, (r) => r.skipped);
    if (skips.length >= j.maxSkips) says.push($__btrefused $__{skips.length} times in a row, for $__{ago(last.at - skips[0].at)}: "$__{last.skipped}"$__bt);
    const idle = tail(all, (r) => r.done === 0 && r.waiting > 0 && !r.skipped);
    if (idle.length >= j.maxSkips) says.push($__bt$__{idle.length} runs in a row did nothing while $__{last.waiting} were waiting$__bt);
    const recent = all.slice(-5);
    if (recent.length === 5 && recent.every((r, i) => i === 0 || r.waiting > recent[i - 1].waiting)) says.push($__btthe queue grew in every one of the last 5 runs: $__{recent.map((r) => r.waiting).join(" → ")}$__bt);
  }
  console.log($__bt$__{says.length ? "✗" : "✓"} $__{name.padEnd(10)} $__{says.join("\n             ") || "ok"}$__bt);
  bad += says.length > 0;
}
console.log($__bt$__{Object.keys(jobs).length} jobs, $__{bad} need someone$__bt);
process.exitCode = bad ? 1 : 0;
~~~

~~~json jobs.json
{
  "backup":    { "log": "logs/backup.log",    "everyHours": 24, "maxSkips": 2 },
  "invoices":  { "log": "logs/invoices.log",  "everyHours": 1,  "maxSkips": 4 },
  "close-old": { "log": "logs/close-old.log", "everyHours": 24, "maxSkips": 3 },
  "emails":    { "log": "logs/emails.log",    "everyHours": 1,  "maxSkips": 4 },
  "reports":   { "log": "logs/reports.log",   "everyHours": 24, "maxSkips": 2 }
}
~~~

~~~js lab.mjs (لوجات مخترعة)
// invented logs up to 5 January 2026, 09:00; none of them contains the word "error"
import fs from "node:fs";
const end = Date.parse("2026-01-05T09:00:00Z"), H = 3_600_000;
const log = (name, n, every, line, late = 0) => fs.writeFileSync($__btlogs/$__{name}.log$__bt, Array.from({ length: n }, (_, i) => $__bt$__{new Date(end - late - (n - 1 - i) * every * H).toISOString()} $__{line(i)}$__bt).join("\n") + "\n");
fs.rmSync("logs", { recursive: true, force: true }); fs.mkdirSync("logs");
log("backup", 10, 24, () => "done=1 waiting=0", 9 * 24 * H);                                        // stopped 9 days ago
log("invoices", 24, 1, (i) => $__btdone=$__{i % 3} waiting=0$__bt);                                           // healthy, with quiet hours
log("close-old", 30, 24, (i) => (i < 9 ? "done=4 waiting=0" : $__btdone=0 waiting=$__{30 + i} skipped="more than 30 disappeared"$__bt));
log("emails", 24, 1, (i) => (i < 17 ? "done=5 waiting=2" : $__btdone=0 waiting=$__{3 + 6 * (i - 16)}$__bt));   // runs on time and sends nothing
~~~

## القواعد الخمسة

1. **مفيش لوج خالص** ([[reports]]): حد كتبها في [[jobs.json]] ومركّبهاش. لو القايمة كانت بتتعمل من الفولدر نفسه، المهمة دي عمرها ما كانت هتظهر.
2. **آخر تشغيلة قديمة** ([[backup]]): بنستنى ضعف الميعاد، عشان ساعة تأخير متبقاش إنذار.
3. **رفضت كذا مرة ورا بعض** ([[close-old]]): الرفض مرة حماية، و ٢١ مرة عطل.
4. **صحيت وفيه شغل ومعملتش** ([[emails]]): أصعب واحدة، لأن المهمة بتشتغل في ميعادها بالظبط.
5. **الطابور بيكبر كل مرة:** بتمسك المهمة اللي بتشتغل فعلًا بس مش ملاحقة.

و [[invoices]] فيها ساعات [[done=0]] وعدّت، لأن [[waiting=0]]: مفيش شغل أصلًا.

## شغّلها

كل ساعة من [[cron]] أو Task Scheduler، والخروج بـ [[1]] يبعتلك رسالة. ومين يراقب المراقب؟ خلّيه يبعت «أنا شغّال» كل يوم لخدمة برّه السيرفر، وهي اللي تنبّهك لو سكت (بيسمّوها dead man's switch).

## الغلطة اللي هتقع فيها

مهمة عندها فترة سماح ١٤ يوم (زي المشروع اللي بعده) طبيعي تقول [[done=0 waiting=74]] أسبوعين. خلّي [[maxSkips]] بتاعها أكبر من فترة السماح، وإلا هتزعق كل يوم والناس هتقفلها.` },
        { lvl: 'كبير', t: R`جرد آمن: يقفل الصح، ومبيعلّقش`, what: R`برنامج بيقارن فروعك بقايمة شريك كل يوم، ويقفل الفرع اللي اختفى فعلًا. قايمة بايظة متقفلش حد، واختفاء كبير حقيقي يتنفّذ في الآخر من غير ما حد يدخل بإيده. بقاعدة SQLite، وتجربة من غير كتابة، وقفل، واختبارات. من درس «الحماية علّقت للأبد».`, done: R`٧٤ فرع مشيوا مرة واحدة: حذّر كل يوم وقفلهم بعد ١٤ يوم لوحده. و ٥ أشكال لقايمة بايظة ولا واحد فيهم لمس الداتا. و ١٢ اختبار.`, ext: R`ركّب عليه [[stuck.mjs]] من المشروع اللي قبله (سطر اللوج نفس الشكل). وابعت التحذير على تيليجرام أول مرة بس، بـ [[once.js]]. وللـ portfolio: ارسم الـ ٢٠ يوم كخط زمني، واكتب ليه «لو أكتر من ٣٠ متقفلش حد» كانت فكرة غلط.`, sol: R`## شكله

~~~text bash demo
$ node months.js
2026-01-01T03:00:00.000Z done=0 waiting=0
2026-01-04T03:00:00.000Z done=0 waiting=74 warning="74 of 300 open branches are missing from the list, the first will close in 14 days"
2026-01-10T03:00:00.000Z done=0 waiting=74 skipped="the list is empty"
2026-01-17T03:00:00.000Z done=0 waiting=74 warning="74 of 300 open branches are missing from the list, the first will close in 1 days"
2026-01-18T03:00:00.000Z done=74 waiting=0
2026-01-19T03:00:00.000Z done=0 waiting=0
$ node seed.js
$ NOW=2026-01-20T03:00:00Z node run.js shop.db list.json
2026-01-20T03:00:00.000Z done=1 waiting=0
dry run, nothing was written; with --apply these close: 2
$ NOW=2026-01-20T03:00:00Z node run.js shop.db busy.json --apply
2026-01-20T03:00:00.000Z done=0 waiting=1 skipped="the list has no ids"
exit 1
$ NOW=2026-01-20T03:00:00Z node run.js shop.db list.json --apply
2026-01-20T03:00:00.000Z done=1 waiting=0
$ node --test inventory.test.js
✔ one branch gone for good closes after the grace, not before
✔ 40 gone together: it warns every day and still finishes the work
✔ back on day 13 and gone again: the count starts over
✔ two readings far apart are not proof
✔ a closed branch that shows up again is opened
✔ a broken list touches nothing: empty
✔ a broken list touches nothing: half a page
✔ a broken list touches nothing: yesterday's yesterday
✔ a broken list touches nothing: not a list
✔ a broken list touches nothing: double
✔ a dry run writes nothing
✔ two runs at the same time: the second one stops
ℹ tests 12
ℹ pass 12
ℹ fail 0
ℹ skipped 0
~~~

في [[months.js]] يوم ١٠ يناير القايمة جت فاضية: اتكتب [[skipped]]، والـ ٧٤ فضلوا مستنيين، ومحدش اتقفل ومحدش اتنسى.

## الفكرة في جملتين

- **السؤال «هل القايمة دي تتصدّق؟» بيتسأل عن القايمة نفسها:** فاضية؟ ناقصة صفحات؟ قديمة؟ عمره ما بيتسأل عن «كام واحد من عندي ناقص»، لأن الرقم ده بيكبر لوحده ويقفل الباب للأبد.
- **الشك بيتحل بالوقت:** اللي اختفى بياخد ختم بتاريخ النهارده، وبيتقفل لما يعدّي ١٤ يوم **و** ٥ قرايات سليمة وهو لسه مختفي.

## الملفات

~~~text
inventory.js        القواعد كلها: القايمة سليمة؟ مين يتختم؟ مين يتقفل؟
run.js              الأمر اللي بيتشغّل كل يوم
inventory.test.js   ١٢ اختبار
months.js           ٢٠ يوم في لحظة
seed.js             بيعمل shop.db و list.json و busy.json للتجربة
~~~

~~~js inventory.js
// compares our branches with the partner's list, and closes only what has really been gone for a while
const { DatabaseSync } = require("node:sqlite");
const DAY = 86_400_000, rules = { graceDays: 14, minReads: 5, maxAgeHours: 24, warnShare: 0.2 };

function open(file) {
  const db = new DatabaseSync(file, { timeout: 0 });
  db.exec($__btCREATE TABLE IF NOT EXISTS branches (id INTEGER PRIMARY KEY, name TEXT NOT NULL, closed_at INTEGER, missing_since INTEGER, missing_reads INTEGER NOT NULL DEFAULT 0);
           CREATE TABLE IF NOT EXISTS runs (at INTEGER NOT NULL, done INTEGER NOT NULL, waiting INTEGER NOT NULL, skipped TEXT, warning TEXT)$__bt);
  return db;
}

// is this list worth believing? every reason here is about the LIST, never about how many of ours are missing from it
function broken(list, now) {
  if (!Array.isArray(list?.ids)) return "the list has no ids";
  if (list.ids.length === 0) return "the list is empty";
  if (list.ids.length !== list.total) return $__btthe list says total $__{list.total} and holds $__{list.ids.length}$__bt;
  if (new Set(list.ids).size !== list.ids.length) return "the list has the same id twice";
  const hours = (now - Date.parse(list.takenAt)) / 3_600_000;
  if (!(hours >= 0 && hours <= rules.maxAgeHours)) return $__btthe list was taken at $__{list.takenAt}, not in the last $__{rules.maxAgeHours} hours$__bt;
  return null;
}

function sync(db, list, { now = Date.now(), apply = false } = {}) {
  db.exec("BEGIN IMMEDIATE");                                   // only one run can hold this; a second one fails at once
  try {
    const count = (where) => db.prepare($__btSELECT count(*) AS n FROM branches WHERE closed_at IS NULL AND $__{where}$__bt).get().n;
    const skipped = broken(list, now);
    let closed = [], back = 0, reopened = [];
    if (!skipped) {
      db.exec("CREATE TEMP TABLE IF NOT EXISTS seen (id INTEGER PRIMARY KEY); DELETE FROM seen");
      const add = db.prepare("INSERT INTO seen VALUES (?)"); for (const id of list.ids) add.run(id);
      back = db.prepare("UPDATE branches SET missing_since = NULL, missing_reads = 0 WHERE missing_since IS NOT NULL AND closed_at IS NULL AND id IN (SELECT id FROM seen)").run().changes;
      reopened = db.prepare("UPDATE branches SET closed_at = NULL, missing_since = NULL, missing_reads = 0 WHERE closed_at IS NOT NULL AND id IN (SELECT id FROM seen) RETURNING id").all().map((r) => r.id);
      db.prepare("UPDATE branches SET missing_since = coalesce(missing_since, ?), missing_reads = missing_reads + 1 WHERE closed_at IS NULL AND id NOT IN (SELECT id FROM seen)").run(now);
      closed = db.prepare("UPDATE branches SET closed_at = ?1 WHERE closed_at IS NULL AND missing_since <= ?2 AND missing_reads >= ?3 RETURNING id").all(now, now - rules.graceDays * DAY, rules.minReads).map((r) => r.id);
    }
    const waiting = count("missing_since IS NOT NULL"), open = count("1");
    const warning = !skipped && waiting > open * rules.warnShare ? $__bt$__{waiting} of $__{open} open branches are missing from the list, the first will close in $__{Math.max(0, Math.ceil((db.prepare("SELECT min(missing_since) AS m FROM branches WHERE closed_at IS NULL").get().m + rules.graceDays * DAY - now) / DAY))} days$__bt : null;
    if (apply) db.prepare("INSERT INTO runs VALUES (?, ?, ?, ?, ?)").run(now, closed.length, waiting, skipped, warning);
    db.exec(apply ? "COMMIT" : "ROLLBACK");
    return { closed, reopened, back, waiting, skipped, warning };
  } catch (e) { db.exec("ROLLBACK"); throw e; }
}
const line = (now, r) => $__bt$__{new Date(now).toISOString()} done=$__{r.closed.length} waiting=$__{r.waiting}$__{r.skipped ? $__bt skipped="$__{r.skipped}"$__bt : ""}$__{r.reopened.length ? $__bt reopened=$__{r.reopened}$__bt : ""}$__{r.warning ? $__bt warning="$__{r.warning}"$__bt : ""}$__bt;
module.exports = { open, sync, line, rules, DAY };
~~~

~~~js run.js
// node run.js <shop.db> <list.json> [--apply]
const fs = require("node:fs"), { open, sync, line } = require("./inventory.js");
const [file, from] = process.argv.slice(2), apply = process.argv.includes("--apply"), now = process.env.NOW ? Date.parse(process.env.NOW) : Date.now();
if (!from || !fs.existsSync(file)) { console.error("usage: node run.js <existing database> <list.json> [--apply]"); process.exit(2); }
let list = null;
try { list = JSON.parse(fs.readFileSync(from, "utf8")); } catch (e) { console.error($__btcannot read $__{from}: $__{e.message}$__bt); }
try {
  const r = sync(open(file), list, { now, apply });
  console.log(line(now, r));
  if (!apply) console.log($__btdry run, nothing was written$__{r.closed.length ? $__bt; with --apply these close: $__{r.closed.join(", ")}$__bt : ""}$__bt);
  process.exitCode = r.skipped ? 1 : 0;
} catch (e) {
  if (e.errcode !== 5) throw e;                                 // 5 is SQLITE_BUSY
  console.error("another run is working right now"); process.exitCode = 3;
}
~~~

~~~js months.js (٢٠ يوم في لحظة)
// the story of the lesson again: 74 branches leave the partner on day 3, for good
const { open, sync, line, DAY } = require("./inventory.js");
const db = open(":memory:"), start = Date.UTC(2026, 0, 1, 3), all = Array.from({ length: 300 }, (_, i) => i + 1);
const add = db.prepare("INSERT INTO branches (id, name) VALUES (?, ?)"); for (const id of all) add.run(id, $__btbranch $__{id}$__bt);
for (let day = 0; day < 20; day++) {
  const now = start + day * DAY, ids = day < 3 ? all : all.slice(74);
  const list = day === 9 ? { ids: [], total: 0, takenAt: new Date(now).toISOString() } : { ids, total: ids.length, takenAt: new Date(now).toISOString() };
  const said = line(now, sync(db, list, { now, apply: true }));
  if ([0, 3, 9, 16, 17, 18].includes(day)) console.log(said);
}
~~~

~~~js seed.js (داتا صغيرة لتجربة run.js)
const fs = require("node:fs"), { open } = require("./inventory.js");
fs.rmSync("shop.db", { force: true });
const db = open("shop.db"), add = db.prepare("INSERT INTO branches (id, name, missing_since, missing_reads) VALUES (?, ?, ?, ?)");
for (let id = 1; id <= 6; id++) add.run(id, $__btbranch $__{id}$__bt, id === 2 ? Date.UTC(2026, 0, 1) : null, id === 2 ? 14 : 0);
fs.writeFileSync("list.json", JSON.stringify({ takenAt: "2026-01-20T02:00:00Z", total: 5, ids: [1, 3, 4, 5, 6] }));
fs.writeFileSync("busy.json", '{"message":"try later"}');
~~~

~~~js inventory.test.js
const { test } = require("node:test"); const assert = require("node:assert/strict");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { open, sync, rules, DAY } = require("./inventory.js");
const start = Date.UTC(2026, 0, 1, 3), all = Array.from({ length: 100 }, (_, i) => i + 1);
const lab = (file = ":memory:") => { const db = open(file); const add = db.prepare("INSERT INTO branches (id, name) VALUES (?, ?)"); for (const id of all) add.run(id, $__btbranch $__{id}$__bt); return db; };
const list = (ids, day) => ({ takenAt: new Date(start + day * DAY - 3_600_000).toISOString(), total: ids.length, ids });
const run = (db, ids, day, more) => sync(db, { ...list(ids, day), ...more }, { now: start + day * DAY, apply: true });
const closed = (db) => db.prepare("SELECT count(*) AS n FROM branches WHERE closed_at IS NOT NULL").get().n;
const without = (n) => all.slice(n);

test("one branch gone for good closes after the grace, not before", () => {
  const db = lab(); for (let d = 0; d < 14; d++) run(db, without(1), d);
  assert.equal(closed(db), 0); assert.deepEqual(run(db, without(1), 14).closed, [1]);
});
test("40 gone together: it warns every day and still finishes the work", () => {
  const db = lab(); assert.match(run(db, without(40), 0).warning, /40 of 100 .* close in 14 days/);
  for (let d = 1; d < 15; d++) run(db, without(40), d);
  assert.equal(closed(db), 40);
});
test("back on day 13 and gone again: the count starts over", () => {
  const db = lab(); for (let d = 0; d < 13; d++) run(db, without(1), d);
  assert.equal(run(db, all, 13).back, 1); for (let d = 14; d < 28; d++) run(db, without(1), d);
  assert.equal(closed(db), 0); assert.deepEqual(run(db, without(1), 28).closed, [1]);
});
test("two readings far apart are not proof", () => { const db = lab(); run(db, without(3), 0); run(db, without(3), 30); assert.equal(closed(db), 0); });
test("a closed branch that shows up again is opened", () => { const db = lab(); for (let d = 0; d < 15; d++) run(db, without(1), d); assert.deepEqual(run(db, all, 16).reopened, [1]); assert.equal(closed(db), 0); });
for (const [name, bad, why] of [["empty", { ids: [], total: 0 }, /empty/], ["half a page", { total: 500 }, /total 500 and holds 100/], ["yesterday's yesterday", { takenAt: "2025-12-20T00:00:00Z" }, /not in the last/], ["not a list", { ids: { message: "busy" } }, /no ids/], ["double", { ids: [1, 1], total: 2 }, /twice/]])
  test($__bta broken list touches nothing: $__{name}$__bt, () => { const db = lab(), r = run(db, all, 0, bad); assert.match(r.skipped, why); assert.equal(r.waiting, 0); assert.equal(closed(db), 0); });
test("a dry run writes nothing", () => { const db = lab(); assert.equal(sync(db, list(without(5), 0), { now: start }).waiting, 5); assert.equal(db.prepare("SELECT count(*) AS n FROM branches WHERE missing_since IS NOT NULL").get().n, 0); });
test("two runs at the same time: the second one stops", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "inv-")), a = lab(path.join(dir, "x.db")), b = open(path.join(dir, "x.db"));
  a.exec("BEGIN IMMEDIATE"); assert.throws(() => sync(b, list(all, 0), { now: start }), { errcode: 5 }); a.exec("ROLLBACK");
  a.close(); b.close(); fs.rmSync(dir, { recursive: true });
});
~~~

## ترتيب البناء

1. الجدولين. [[missing_since]] و [[missing_reads]] في جدول الفروع نفسه، و [[runs]] سجل لكل تشغيلة.
2. [[broken]] لوحدها، واختبارها بقوايم بايظة.
3. الأربع [[UPDATE]] **بالترتيب ده**: اللي رجع يتمسح ختمه، واللي كان مقفول ورجع يتفتح، واللي مختفي يتختم، واللي كمّل المدة يتقفل. لو قفلت قبل ما تمسح ختم اللي رجع، هتقفل فرع موجود قدامك في القايمة.
4. [[apply]]: التجربة بتعمل كل حاجة بجد جوه transaction وبعدها [[ROLLBACK]]. فالكلام اللي بتقوله هو بالظبط اللي هيحصل، مش كود تاني شبهه.
5. القفل: [[BEGIN IMMEDIATE]] بتاخد حق الكتابة من أول سطر، والتشغيلة التانية بتقف فورًا بـ [[exit 3]] و [[another run is working right now]] (جرّبناها وواحدة تانية ماسكة القفل).

## قرارات تستاهل تقف عندها

- **ليه ٥ قرايات مع الـ ١٤ يوم؟** لو البرنامج نفسه وقف شهر، وشاف الفرع مختفي أول يوم وآخر يوم، يبقى معاه نظرتين بس.
- **التحذير غير الرفض:** «٧٤ من ٣٠٠ مختفيين، وأول واحد هيتقفل بعد ١٤ يوم» بيدّي للبني آدم أسبوعين يدخل، ولو مدخلش الشغل بيكمل.
- **[[total]] جنب [[ids]]:** أشهر قايمة بايظة هي أول صفحة من ٥. اطلب من المصدر العدد، وقارن.

## الغلطة اللي وقعنا فيها

اختبار «رجع يوم ١٣ واختفى تاني» كان أخضر حتى لما شيلنا مسح الختم من الكود! السبب: كان بيجرّب قرايتين بس بعد الرجوع، وشرط الـ ٥ قرايات هو اللي كان مانع القفل، مش الختم. خلّيناه يكمّل كل يوم لحد يوم ٢٨، وبقى بيقع لما نبوّظ السطر. **خرّب الكود وشوف مين بيقع** قبل ما تصدّق اختباراتك.` },
        { lvl: 'فكرة', t: R`يوم الأعطال: كسّر كل خدمة وشوف الناس هتشوف إيه`, what: R`سكربت بيوقّع كل خدمة تطبيقك معتمد عليها، واحدة واحدة وبـ ٣ طرق (بترفض، ومبتردّش، وبترد بكلام غريب)، ويحكم: الصفحة ردّت؟ قالت الحقيقة؟ [[/health]] سمّى المشكلة؟ واللوج فيه سطر واحد؟ ده تصميم واحد، وفيه غيره.`, done: R`التطبيق القديم وقع في ٩ من ٩، والجديد عدّى التسعة، ورجع سليم لوحده لما الخدمة رجعت.`, ext: R`اعملها على تطبيق شغّال بجد: حط قدام كل خدمة proxy صغير تقدر توقفه بأمر (فيه أداة جاهزة اسمها [[toxiproxy]])، وشغّل نفس الأسئلة على الصفحة الحقيقية. وابدأ بنسخة تجريبية، مش السيرفر اللي عليه زباين.`, sol: R`## شكله

~~~text bash demo
$ node drill-day.mjs app-old.mjs
with everything working: {"orders":1,"last":"Sara","currency":"EGP","rate":1}

✗ orders refuses    health does not name it; nothing in the log
✗ orders hangs      no page at all; health does not name it; nothing in the log
✗ orders nonsense   health does not name it; nothing in the log
✗ country refuses   the page looks exactly as usual; health does not name it; nothing in the log
✗ country hangs     no page at all; health does not name it; nothing in the log
✗ country nonsense  the page looks exactly as usual; health does not name it; nothing in the log
✗ rate refuses      the page looks exactly as usual; health does not name it; 6 lines in the log for 6 visits
✗ rate hangs        no page at all; health does not name it; nothing in the log
✗ rate nonsense     health does not name it; nothing in the log

9 ways to break it, 9 would go unnoticed or hurt
exit 1
$ node drill-day.mjs app-new.mjs
with everything working: {"orders":1,"last":"Sara","currency":"EGP","rate":1}

✓ orders refuses    {"orders":"could not load","last":"could not load","currency":"EGP","rate":1}
✓ orders hangs      {"orders":"could not load","last":"could not load","currency":"EGP","rate":1}
✓ orders nonsense   {"orders":"could not load","last":"could not load","currency":"EGP","rate":1}
✓ country refuses   {"orders":1,"last":"Sara","currency":"EGP","note":"we could not tell your country, prices are in EGP","rate":1}
✓ country hangs     {"orders":1,"last":"Sara","currency":"EGP","note":"we could not tell your country, prices are in EGP","rate":1}
✓ country nonsense  {"orders":1,"last":"Sara","currency":"EGP","note":"we could not tell your country, prices are in EGP","rate":1}
✓ rate refuses      {"orders":1,"last":"Sara","currency":"EGP","rate":"today's rate is not available"}
✓ rate hangs        {"orders":1,"last":"Sara","currency":"EGP","rate":"today's rate is not available"}
✓ rate nonsense     {"orders":1,"last":"Sara","currency":"EGP","rate":"today's rate is not available"}

9 ways to break it, 0 would go unnoticed or hurt
~~~

## اقرا جدول القديم

- **[[country refuses]]: الصفحة زي كل يوم بالظبط.** ده العطل اللي بيعيش شهور.
- **[[hangs]]:** ولا [[try/catch]] بيمسكها، لأن مفيش error. لازم حد للوقت.
- **[[orders nonsense]]:** الخدمة ردّت بصفحة HTML، والتطبيق قال [[orders: 32]]. عدّ **حروف** الصفحة وقدّمهم على إنهم طلبات!
- **[[rate refuses]]:** ده الوحيد اللي فيه لوج، وبيكتب سطر لكل زيارة.

## الكود

~~~js drill-day.mjs
// node drill-day.mjs <app.mjs>: break every service the app leans on, one at a time and in every way, and look at what people would see
import path from "node:path"; import { pathToFileURL } from "node:url";
const { createApp } = await import(pathToFileURL(path.resolve(process.argv[2])));

const good = { orders: async () => [{ customer: "Sara", total: 300 }], country: async () => "EG", rate: async () => ({ EGP: 1, SAR: 12.5 }) };
const ways = {
  refuses: async () => { throw new Error("403 account suspended"); },
  hangs: () => new Promise(() => {}),
  nonsense: async () => "<html>Service Unavailable</html>",
};
const LIMIT = 1500;
const limited = async (p) => { let timer; try { return await Promise.race([p, new Promise((_, no) => { timer = setTimeout(() => no(new Error("no page")), LIMIT); })]); } finally { clearTimeout(timer); } };
const text = (v) => (typeof v === "string" ? v : JSON.stringify(v));

const healthy = createApp({ ...good, log: () => {} }), usual = text(await healthy.page());
if (healthy.health().status !== "ok") { console.error("the app is not healthy even with everything working: fix that first"); process.exit(2); }
console.log($__btwith everything working: $__{usual}\n$__bt);

const rows = []; let bad = 0;
for (const dep of Object.keys(good)) for (const [way, how] of Object.entries(ways)) {
  const log = []; let broken = true;
  const app = createApp({ ...good, [dep]: (...a) => (broken ? how() : good[dep](...a)), log: (l) => log.push(l) });
  let page; try { page = text(await limited(app.page())); } catch (e) { page = $__btFAILED: $__{e.message}$__bt; }
  const h = app.health(), lines = log.length;
  for (let i = 0; i < 5; i++) await limited(app.page()).catch(() => {});
  const many = log.length;
  broken = false; await limited(app.page()).catch(() => {}); await limited(app.page()).catch(() => {});
  const wrong = [
    page.startsWith("FAILED") && "no page at all",
    page === usual && "the page looks exactly as usual",
    !(h.status !== "ok" && text(h).includes(dep)) && "health does not name it",
    lines === 0 && "nothing in the log",
    many > lines + 1 && $__bt$__{many} lines in the log for 6 visits$__bt,
    app.health().status !== "ok" && "still sick after the service came back",
  ].filter(Boolean);
  bad += wrong.length > 0;
  rows.push($__bt$__{wrong.length ? "✗" : "✓"} $__{$__bt$__{dep} $__{way}$__bt.padEnd(17)} $__{wrong.join("; ") || page}$__bt);
}
console.log(rows.join("\n")); console.log($__bt\n$__{rows.length} ways to break it, $__{bad} would go unnoticed or hurt$__bt);
process.exit(bad ? 1 : 0);
~~~

~~~js app-old.mjs
const FALLBACK = [{ customer: "Mona Demo", total: 1250 }];
export function createApp({ orders, country, rate, log }) {
  return {
    async page() {
      let rows, from = "EG", rates = { EGP: 1 };
      try { rows = await orders(); } catch { rows = FALLBACK; }
      try { from = await country(); } catch {}
      try { rates = await rate(); } catch (e) { log($__bterror: $__{e.message}$__bt); }
      const currency = from === "SA" ? "SAR" : "EGP";
      return { orders: rows.length, last: rows[0].customer, currency, rate: rates[currency] };
    },
    health: () => ({ status: "ok" }),
  };
}
~~~

~~~js app-new.mjs
// every service goes through ask(): it has a time limit, its answer is checked, and its trouble has a name
export function createApp({ log, ...services }) {
  const down = new Map();
  async function ask(name, valid) {
    let timer;
    try {
      const v = await Promise.race([services[name](), new Promise((_, no) => { timer = setTimeout(() => no(new Error("no answer in 300 ms")), 300); })]);
      if (!valid(v)) throw new Error($__btstrange answer: $__{JSON.stringify(v)?.slice(0, 40)}$__bt);
      if (down.delete(name)) log($__bt$__{name} BACK$__bt);
      return { ok: true, value: v };
    } catch (e) {
      if (!down.has(name)) log($__bt$__{name} DOWN: $__{e.message}$__bt);
      down.set(name, e.message);
      return { ok: false };
    } finally { clearTimeout(timer); }
  }
  return {
    async page() {
      const [orders, country, rate] = await Promise.all([ask("orders", Array.isArray), ask("country", (v) => /^[A-Z]{2}$/.test(v)), ask("rate", (v) => typeof v?.EGP === "number")]);
      return {
        orders: orders.ok ? orders.value.length : "could not load",
        last: orders.ok ? orders.value[0]?.customer ?? "none yet" : "could not load",
        currency: country.ok && country.value === "SA" && rate.ok ? "SAR" : "EGP",
        ...(country.ok ? {} : { note: "we could not tell your country, prices are in EGP" }),
        rate: rate.ok ? rate.value.EGP : "today's rate is not available",
      };
    },
    health: () => (down.size ? { status: "degraded", down: Object.fromEntries(down) } : { status: "ok" }),
  };
}
~~~

## ليه التصميم ده

- **التطبيق بياخد خدماته من برّه** ([[createApp({ orders, country, rate, log })]]). ده اللي مخلّي التكسير سطر واحد من غير سيرفرات.
- **الصفحة السليمة بتتحفظ الأول:** لو الصفحة وقت العطل طلعت نسخة منها، يبقى محدش هيعرف.
- **٦ زيارات مش واحدة:** عشان نمسك «سطر لكل زيارة».
- **وبعدها الخدمة بترجع:** تطبيق فضل يقول «واقع» بعد ما كله اشتغل عطل برضه.
- **في الجديد كل خدمة بتعدّي على [[ask]]:** حد للوقت، وفحص لشكل الرد، واسم في [[/health]]، وسطر واحد. زوّد خدمة رابعة وهتاخد الأربعة دول ببلاش.

## غلطة شائعة

تسأل سؤال واحد: «الصفحة فتحت؟». في التطبيق القديم فتحت في ٦ من ٩، ومنهم اتنين عارضين طلبات مش حقيقية. السؤال اللي بيمسك هو «قالت الحقيقة؟»، وعشان كده بنقارنها بالصفحة السليمة ونبص على [[/health]] واللوج.

## حدوده

بيكسّر خدمة واحدة كل مرة. الأعطال الكبيرة غالبًا اتنين مع بعض. زوّد لفّة على كل زوج: ٣ أزواج في ٩ طرق، ولسه بيخلص في ثواني.` },
      ],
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
        {
          cmd: "الرسالة ظهرت من غير تعديل",
          title: R`«فيه تعديلات متحفظتش» ومحدش عدّل حاجة: كرّرها قبل ما تصلّحها`,
          pre: [{ to: "sweng/debugging method", why: R`كرّر، ضيّق، افهم، صلّح` }, { to: "web/أوامر Console المفيدة", why: R`سطور الـ log بتطلع هناك` }],
          learn: R`تعمل repro يفرّق بين «حصلت» و «بتحصل»، وتكتب سطر log بيسجّل **اللي حصل** مش رأيك فيه، وتعرف إمتى نفس الرسالة ليها سببين، وتقفل الشكوى من غير ما تصلّح حاجة مش بايظة.`,
          out: R`نفس الرسالة على ملفين: واحد طلع حد ساند على الكيبورد (٤ مسافات)، والتاني عيب حقيقي في نهايات السطور بيحصل كل مرة. و ٥ اختبارات بعد التصليح.`,
          desc: R`محرر ملاحظات. زميلك فتح ملاحظة «طلبات الأسبوع»، قراها، وداس اقفل: «فيه تعديلات متحفظتش». بيحلف إنه ملمسش حاجة.

أول فكرة: فيه bug في المقارنة، هبدّلها. استنى. انت لسه متعرفش هي حصلت إزاي، وأي تعديل دلوقتي مش هتعرف تقول هو صلّح إيه.`,
          example: R`node repro.mjs shopping 3
node repro.mjs recipe 3
grep -c "\[debug\]" editor.html`,
          lines: [
            R`نفس الخطوات بالظبط ٣ مرات على الملف اللي اشتكوا منه: افتح، متلمسش، اقفل.`,
            R`ونفسها على ملف تاني. ملف واحد مش عيّنة.`,
            R`عدد سطور الـ log المؤقتة اللي لسه في الكود. لازم صفر قبل الـ commit.`,
          ],
          try: R`افتح آخر شكوى «بتحصل ساعات» عندك، واكتب خطواتها كسكربت أو كقايمة مرقّمة، ونفّذها ٣ مرات من غير ما تلمس حاجة زيادة. كام من تلاتة؟`,
          sol: R`- **٣ من ٣:** عندك repro، وده نص الحل.
- **٠ من ٣:** الخطوات ناقصة، أو فيه مدخل مش مكتوب فيها. زوّد log في المكان اللي الحالة بتتغيّر فيه، واستنى المرة الجاية.
- **١ من ٣:** فيه حاجة بتتغيّر بين المرات. درس «المتذبذب معلومة» في تاب sweng.

اتشغّل على Node 24.22 و Playwright 1.66 و Chrome 159 على ويندوز.`,
          flag: "script",
          deep: {
            why: R`تصليح من غير repro ليه نهايتين: يا تصلّح حاجة سليمة وتبوّظها، يا تصلّح حاجة تانية وتقول «خلصت» والشكوى ترجع. وفي الحالتين ضيّعت الدليل، لأن الكود اتغيّر.`,
            how: R`افصل سؤالين: **إيه اللي حصل؟** (حدث، بوقت وقيمة) و **ليه؟**. الـ log بيجاوب الأول بس، وده كفاية إنه يقفل نص الاحتمالات.

«فيه تعديلات» معناها إن قيمتين مش زي بعض. فيه ٣ طرق لده: المستخدم غيّر، أو الكود غيّر، أو **المقارنة نفسها** بتقارن حاجتين اتقروا بطريقتين.`,
            when: R`أي رسالة «مستحيلة»: تعديلات متحفظتش، جلستك انتهت، حد تاني بيعدّل. وأي شكوى حصلت مرة.`,
            mistakes: R`سطر log بيقول [["something changed"]]: رأي من غير قيمة. تنسى سطور الـ log في الكود. تكرّر على ملفك انت اللي عمره ما اشتكى. تقول «المستخدم غلطان» من غير دليل. وتقفل برنامج أو تمسح ملف حد لسه شغال عليه عشان «تجرّب من نضيف».`
          },
          teach: R`## المحرر

فولدر جديد، و [[npm init -y]] و [[npm i -D @playwright/test]] (بيستخدم Chrome اللي على جهازك).

~~~html editor.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>ملاحظاتي</title></head>
<body>
<textarea aria-label="الملاحظة" rows="6"></textarea>
<button id="close">اقفل</button>
<p role="status">بتتفتح…</p>
<script type="module">
  const box = document.querySelector("textarea"), status = document.querySelector("[role=status]");
  const saved = await (await fetch("/notes/" + location.search.slice(1) + ".txt")).text();
  box.value = saved;
  status.textContent = "مفتوحة";

  const dirty = () => box.value !== saved;
  document.querySelector("#close").onclick = () => {
    status.textContent = dirty() ? "فيه تعديلات متحفظتش" : "اتقفلت";
  };
</script>
</body>
</html>
~~~

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const { PAGE = "editor.html", NOTES = "notes", SLOW = "0" } = process.env;
http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://x");
  const file = pathname === "/" ? PAGE : path.join(NOTES, path.basename(pathname));
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  if (req.method === "PUT" && pathname !== "/") {
    const parts = [];
    for await (const part of req) parts.push(part);
    await new Promise((r) => setTimeout(r, Number(SLOW)));
    fs.writeFileSync(file, Buffer.concat(parts));
    return res.writeHead(204).end();
  }
  res.writeHead(200, { "content-type": file.endsWith(".html") ? "text/html; charset=utf-8" : "text/plain; charset=utf-8" }).end(fs.readFileSync(file));
}).listen(4380, "127.0.0.1", () => console.log("http://127.0.0.1:4380/?shopping"));
~~~

السيرفر بيبعت الصفحة على [[/]]، والملاحظات من فولدر [[notes]]، و [[PUT]] بيحفظ (هنحتاجه بعدين). وده اللي بيعمل ملاحظتين، التانية مكتوبة على ويندوز:

~~~js make-notes.mjs
import fs from "node:fs";
fs.mkdirSync("notes", { recursive: true });
fs.writeFileSync("notes/shopping.txt", "طلبات الأسبوع\nلبن\nعيش\n");
fs.writeFileSync("notes/recipe.txt", "وصفة البسبوسة\r\nسميد\r\nسمنة\r\n");   // written on Windows
~~~

كل اللي يخصّنا سطر واحد: [[dirty = () => box.value !== saved]]. اللي في الصندوق مش هو اللي جه من السيرفر.

---

## ١. حصلت، ولا بتحصل؟

السكربت بيعمل الخطوات اللي في الشكوى **بالحرف**: افتح، متلمسش، اقفل.

~~~js repro.mjs
// node repro.mjs <note> [times]: open the note, touch nothing, close it
import { chromium } from "@playwright/test";

const [note, times = "3"] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "chrome" });
for (let i = 1; i <= Number(times); i++) {
  const page = await browser.newPage();
  page.on("console", (m) => m.text().startsWith("[debug]") && console.log("   ", m.text()));
  await page.goto("http://127.0.0.1:4380/?" + note);
  await page.getByText("مفتوحة").waitFor();
  await page.getByRole("button", { name: "اقفل" }).click();
  console.log($__bt$__{note} $__{i}:$__bt, await page.getByRole("status").textContent());
  await page.close();
}
await browser.close();
~~~

~~~text node make-notes.mjs ، و node server.mjs في ترمنال، وفي التاني: node repro.mjs shopping 3
shopping 1: اتقفلت
shopping 2: اتقفلت
shopping 3: اتقفلت
~~~

الملاحظة اللي اشتكى منها: **٠ من ٣**. مغري نقفل الموضوع. بس قبلها، ملف تاني:

~~~text node repro.mjs recipe 3
recipe 1: فيه تعديلات متحفظتش
recipe 2: فيه تعديلات متحفظتش
recipe 3: فيه تعديلات متحفظتش
~~~

٣ من ٣، ومن غير ما حد يلمسها. يعني عندنا **حكايتين** بنفس الرسالة. متدمجهمش.

## ٢. log بيقول إيه اللي حصل

انسخ [[editor.html]] باسم [[editor-debug.html]]، وزوّد السطور دي قبل [[const dirty]]:

~~~js editor-debug.html (السطور الجديدة)
  const t0 = performance.now(), log = (...a) => console.log("[debug]", Math.round((performance.now() - t0) / 1000) + "s", ...a);
  box.addEventListener("input", (e) => log("input", e.inputType, JSON.stringify(e.data), "real:", e.isTrusted));
  const firstDifference = () => { let i = 0; while (box.value[i] === saved[i]) i++; return { at: i, saved: saved.charCodeAt(i), box: box.value.charCodeAt(i) }; };
~~~

وده أول سطر جوه [[onclick]]:

~~~js editor-debug.html (جوه onclick)
    log("dirty:", dirty(), dirty() ? JSON.stringify(firstDifference()) : "");
~~~

| اللي بيتسجّل | ليه |
|---|---|
| الوقت بالثانية | تقارنه باللي المستخدم فاكره |
| [[inputType]] و [[data]] | كتابة ([[insertText]])، ولا لصق ([[insertFromPaste]])، ولا مسح؟ وبأي حرف؟ |
| [[isTrusted]] | [[true]]: المتصفح هو اللي عمل الحدث (كيبورد، ماوس، أو أداة زي Playwright). [[false]]: كود في الصفحة نادى [[dispatchEvent]] |
| [[firstDifference]] | مكان أول حرف مختلف، ورقمه في الناحيتين. بنناديها بعد [[dirty()]] بس: على نصين متساويين اللوب ده مبيخلصش |

[["[debug]"]] في أول كل سطر عشان نلاقيهم ونشيلهم.

## ٣. الحكاية الأولى: حد كتب

شغّلنا نسخة الـ debug ([[PAGE=editor-debug.html node server.mjs]]، وفي PowerShell [[$env:PAGE="editor-debug.html"; node server.mjs]])، وسبناها عند زميلنا. رجعت الرسالة، وده اللي في الـ Console:

~~~text
[debug] 3s input insertText " " real: true
[debug] 3s input insertText " " real: true
[debug] 5s input insertText " " real: true
[debug] 8s input insertText " " real: true
[debug] 8s dirty: true {"at":22,"saved":null,"box":32}
~~~

(في المعمل عملناها بسكربت بيدوس على المسطرة. هو في آخر تمرين.) ٤ مسافات، بأوقات مش منتظمة، ومش من كود الصفحة. و [[saved: null]] يعني الأصل خلص عند الحرف ٢٢، و [[32]] هو رقم المسافة: كله في آخر الملاحظة، ومش باين على الشاشة. كتاب ساند على المسطرة.

**مفيش bug هنا.** المحرر قال الحقيقة. اللي ناقص إنه يقول **إيه** اللي اتغيّر، وده تمرين «تطبيق».

ولاحظ الـ log قال إيه ومقالش إيه: قال «٤ مسافات، والمتصفح هو اللي كتبهم». «كتاب ساند» عرفناها لما بصّينا على المكتب.

## ٤. الحكاية التانية: المقارنة غلط

~~~text node repro.mjs recipe 1 (نسخة الـ debug)
    [debug] 0s dirty: true {"at":13,"saved":13,"box":10}
recipe 1: فيه تعديلات متحفظتش
~~~

مفيش ولا سطر [[input]]. محدش كتب، ومع كده الحرف رقم ١٣ مختلف: في الأصل رقمه [[13]]، وفي الصندوق [[10]].

[[13]] هو [[\r]]، و [[10]] هو [[\n]]. ويندوز بينهي السطر بالاتنين، و [[textarea]] بيحوّل أي نهاية سطر لـ [[\n]] لوحدها أول ما تحط فيه القيمة. فإحنا بنقارن اللي **بعتناه** باللي الصندوق **عمله منه**.

---

## التصليح

~~~html editor-new.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>ملاحظاتي</title></head>
<body>
<textarea aria-label="الملاحظة" rows="6"></textarea>
<button id="save">احفظ</button>
<button id="close">اقفل</button>
<p role="status">بتتفتح…</p>
<script type="module">
  const box = document.querySelector("textarea"), status = document.querySelector("[role=status]");
  const url = "/notes/" + location.search.slice(1) + ".txt";

  const file = await (await fetch(url)).text();
  const newline = file.includes("\r\n") ? "\r\n" : "\n";   // the file goes back the way it came
  box.value = file;
  let saved = box.value;                                    // what the box shows, not what the server sent
  status.textContent = "مفتوحة";

  const dirty = () => box.value !== saved;
  const save = document.querySelector("#save");
  save.onclick = async () => {
    const sent = box.value;                                 // he may keep typing while it travels
    save.disabled = true;                                   // one at a time: an old slow save must not land on a new one
    const r = await fetch(url, { method: "PUT", body: sent.replaceAll("\n", newline) }).catch(() => null);
    save.disabled = false;
    if (r?.ok) saved = sent;
    status.textContent = r?.ok ? "اتحفظت" : "متحفظتش، جرّب تاني";
  };
  document.querySelector("#close").onclick = () => {
    status.textContent = dirty() ? "فيه تعديلات متحفظتش" : "اتقفلت";
  };
  window.addEventListener("beforeunload", (e) => { if (dirty()) e.preventDefault(); });
</script>
</body>
</html>
~~~

- [[let saved = box.value]] **بعد** [[box.value = file]]: الاتنين عدّوا من نفس الباب، فالمقارنة عادلة.
- [[newline]]: الملف يرجع بنفس نهاياته. من غيرها، أول حفظ كان هيغيّر كل سطور ملف ويندوز، والـ [[git diff]] يبقى أحمر كله. (ملف نهاياته مخلوطة، شوية كده وشوية كده، هيتوحّد على [[\r\n]] مع أول حفظ. لو ده يفرق معاك، قوله للمستخدم قبلها.)
- [[saved = sent]] مش [[box.value]]: لو كمّل كتابة والحفظ لسه في السكة، الجديد لسه متحفظش.
- [[save.disabled]]: من غيرها حفظتين ورا بعض، والأولى اتأخرت في السكة، فوصلت بعد التانية. جرّبناها: الشاشة كاتبة «اتحفظت»، واللي في الملف الكلام **القديم**.
- [[beforeunload]]: نفس السؤال وهو بيقفل التاب كله.

**البديل المرفوض:** [[let touched = false]] وتبقى [[true]] مع أول [[input]]. بيسكّت الرسالة على [[recipe]]، بس كتب حرف ومسحه = «فيه تعديلات»، وأي كود بيغيّر الصندوق من غير حدث بيضيع في سكوت.

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 10_000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", baseURL: "http://127.0.0.1:4380" },
  webServer: { command: "node server.mjs", url: "http://127.0.0.1:4380", env: { PAGE: process.env.PAGE ?? "editor-new.html", NOTES: "test-notes", SLOW: "300" } },
});
~~~

~~~js tests/dirty.spec.mjs
import fs from "node:fs";
import { test, expect } from "@playwright/test";

const files = { shopping: "لبن\nعيش\n", recipe: "سميد\r\nسمنة\r\n" };
test.beforeEach(() => {
  fs.mkdirSync("test-notes", { recursive: true });
  for (const [name, text] of Object.entries(files)) fs.writeFileSync($__bttest-notes/$__{name}.txt$__bt, text);
});
const open = async (page, note) => {
  await page.goto("/?" + note);
  await expect(page.getByRole("status")).toHaveText("مفتوحة");
  return { box: page.getByLabel("الملاحظة"), status: page.getByRole("status"), press: (name) => page.getByRole("button", { name }).click() };
};

for (const note of Object.keys(files)) {
  test($__bt$__{note}: opened and closed, nothing to save$__bt, async ({ page }) => {
    const { status, press } = await open(page, note);
    await press("اقفل");
    await expect(status).toHaveText("اتقفلت");
  });
}
test("typed, then undone: nothing to save", async ({ page }) => {
  const { box, status, press } = await open(page, "recipe");
  await box.press("x");
  await press("اقفل");
  await expect(status).toHaveText("فيه تعديلات متحفظتش");
  await box.press("ControlOrMeta+z");
  await press("اقفل");
  await expect(status).toHaveText("اتقفلت");
});
test("saving keeps the line endings of the file", async ({ page }) => {
  const { box, status, press } = await open(page, "recipe");
  await box.fill("سميد\nسمنة\nسكر\n");
  await press("احفظ");
  await expect(status).toHaveText("اتحفظت");
  expect(fs.readFileSync("test-notes/recipe.txt", "utf8")).toBe("سميد\r\nسمنة\r\nسكر\r\n");
});
test("typed while it was saving: still something to save", async ({ page }) => {
  const { box, status, press } = await open(page, "shopping");
  await box.fill("جبنة");
  await press("احفظ");
  await box.fill("جبنة رومي");
  await expect(status).toHaveText("اتحفظت");
  await press("اقفل");
  await expect(status).toHaveText("فيه تعديلات متحفظتش");
});
~~~

الاختبارات بتكتب ملفاتها في [[test-notes]]، مش في ملاحظات حد. واقفل [[node server.mjs]] اللي شغال من فوق ([[Ctrl+C]]) قبلها: [[webServer]] بيشغّل سيرفره على نفس البورت.

~~~text npx playwright test (بـ editor-new.html)
  ok 1 tests\dirty.spec.mjs:16:3 › shopping: opened and closed, nothing to save (1.5s)
  ok 2 tests\dirty.spec.mjs:16:3 › recipe: opened and closed, nothing to save (1.2s)
  ok 3 tests\dirty.spec.mjs:22:1 › typed, then undone: nothing to save (1.4s)
  ok 4 tests\dirty.spec.mjs:31:1 › saving keeps the line endings of the file (1.6s)
  ok 5 tests\dirty.spec.mjs:38:1 › typed while it was saving: still something to save (1.5s)
~~~

ونفسهم بـ [[PAGE=editor.html]] (القديمة): الأول بس أخضر، و ٤ وقعوا. (آخر اتنين لأن القديمة مفيهاش زرار حفظ أصلًا.)

## قبل الـ commit

~~~text grep -c "\[debug\]" editor-debug.html editor-new.html
editor-debug.html:1
editor-new.html:0
~~~

صفر في اللي هيتنشر.

---

## الخلاصة

- كرّر الخطوات بالحرف، ٣ مرات، وعلى أكتر من ملف.
- الـ log يسجّل حدث وقيمة ووقت. «ليه» بتيجي بعد «إيه».
- نفس الرسالة ممكن يبقى ليها سببين. صلّح اللي بيتكرر، واقفل التاني بدليل مكتوب.
- في المقارنة، الناحيتين لازم يعدّوا من نفس الباب.
- شيل سطور الـ log، وعدّها.`,
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** ناس كتير بتعرف «فيه تعديل؟» بـ [[JSON.stringify(a) === JSON.stringify(b)]]. الـ ٥ أزواج دي، كل واحد هيطلع clean ولا dirty؟ وهل [[isDeepStrictEqual]] هيقول نفس الكلام؟

~~~js same.mjs
import { isDeepStrictEqual } from "node:util";

const pairs = {
  "keys in another order": [{ a: 1, b: 2 }, { b: 2, a: 1 }],
  "a number became text": [{ price: 5 }, { price: "5" }],
  "empty text or nothing": [{ note: "" }, { note: null }],
  "an undefined field": [{ a: 1, b: undefined }, { a: 1 }],
  "é in one letter or two": [{ name: "caf\u00e9" }, { name: "cafe\u0301" }],
};
console.log("".padEnd(24), "JSON".padEnd(8), "deep");
for (const [name, pair] of Object.entries(pairs)) {
  const [saved, now] = pair;
  const dirty = (same) => (same ? "clean" : "dirty");
  console.log(name.padEnd(24), dirty(JSON.stringify(saved) === JSON.stringify(now)).padEnd(8), dirty(isDeepStrictEqual(saved, now)));
}
~~~`, done: R`كتبت ١٠ توقعات قبل التشغيل، وعرفت أنهي سطر فيهم تحذير كدب وأنهي سطر سكوت غلط.`, sol: R`~~~text node same.mjs
                         JSON     deep
keys in another order    dirty    clean
a number became text     dirty    dirty
empty text or nothing    dirty    dirty
an undefined field       clean    dirty
é in one letter or two   dirty    dirty
~~~

- **ترتيب المفاتيح:** [[JSON]] بيزعق على الفاضي. لو السيرفر رجّع نفس الحاجة بترتيب تاني، المستخدم هيشوف «فيه تعديلات».
- **رقم بقى نص:** أي [[<input>]] قيمته نص. حوّل لرقم قبل ما تقارن: ده بالظبط «عدّوا من نفس الباب».
- **فاضي ولا [[null]]:** نفس القصة، القاعدة فيها [[null]] والخانة [[""]].
- **[[undefined]]:** [[JSON]] بيرميها، فبيقول clean. غالبًا ده اللي عايزه.
- **é:** بتتكتب بحرف أو بحرفين، وشكلها واحد. [[normalize("NFC")]] على الناحيتين.

مفيش دالة مقارنة تنقذك من مدخلات مش من نفس الشكل. وحّد الشكل الأول.` },
            { lvl: 'تطبيق', t: R`**ابني:** بدل «فيه تعديلات متحفظتش»، الرسالة تقول **إيه**: «سطر ٢: «عيش» بقى «عيش بلدي»»، أو «اتزوّد سطر فيه ٤ مسافة». اكتب [[whatChanged(saved, now)]] واختباراتها.`, done: R`٦ اختبارات خُضر، ومنهم الحالة اللي زميلك وقع فيها: مسافات مش باينة.`, sol: R`~~~js changed.mjs
// what will be lost if he closes now? in words he can check
export function whatChanged(saved, now) {
  if (saved === now) return null;
  const a = saved.split("\n"), b = now.split("\n");
  let top = 0, end = 0;
  while (top < a.length && top < b.length && a[top] === b[top]) top++;
  while (end < a.length - top && end < b.length - top && a.at(-1 - end) === b.at(-1 - end)) end++;
  const gone = a.slice(top, a.length - end), come = b.slice(top, b.length - end);
  const show = (s) => (s.trim() ? $__bt«$__{s.length > 20 ? s.slice(0, 20) + "…" : s}»$__bt : $__btسطر فيه $__{s.length} مسافة$__bt);
  if (gone.length === 1 && come.length === 1) return $__btسطر $__{top + 1}: $__{show(gone[0])} بقى $__{show(come[0])}$__bt;
  return [gone.length && $__btاتشال $__{gone.map(show).join(" و ")}$__bt, come.length && $__btاتزوّد $__{come.map(show).join(" و ")}$__bt].filter(Boolean).join("، ") + $__bt عند سطر $__{top + 1}$__bt;
}
~~~

~~~js changed.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { whatChanged } from "./changed.mjs";

const saved = "لبن\nعيش\nجبنة";
for (const [name, now, says] of [
  ["nothing", saved, null],
  ["one line", "لبن\nعيش بلدي\nجبنة", "سطر 2: «عيش» بقى «عيش بلدي»"],
  ["a new line", "لبن\nعيش\nبيض\nجبنة", "اتزوّد «بيض» عند سطر 3"],
  ["a line gone", "لبن\nجبنة", "اتشال «عيش» عند سطر 2"],
  ["only spaces", "لبن\nعيش\nجبنة\n    ", "اتزوّد سطر فيه 4 مسافة عند سطر 4"],
  ["repeated lines", "لبن\nلبن\nعيش\nجبنة", "اتزوّد «لبن» عند سطر 2"],
]) test(name, () => assert.equal(whatChanged(saved, now), says));
~~~

~~~text node --test changed.test.mjs
✔ nothing (1.8821ms)
✔ one line (1.9202ms)
✔ a new line (0.3109ms)
✔ a line gone (0.2276ms)
✔ only spaces (0.2394ms)
✔ repeated lines (0.2207ms)
~~~

بنعدّ السطور المتطابقة من فوق ([[top]]) ومن تحت ([[end]])، واللي فاضل في النص هو اللي اتغيّر. [[at(-1 - end)]] بتعدّ من الآخر.

شرط [[a.length - top]] مهم في «سطور مكررة»: من غيره نفس السطر ممكن يتعدّ من فوق ومن تحت.

الحدود: تعديلين بعيد عن بعض هيطلعوا كتلة واحدة كبيرة. لرسالة تحذير ده كفاية، وللعرض الكامل فيه مكتبات diff.` },
            { lvl: 'تحدي', t: R`**شكوى من سطر واحد:** «آخر صفحة في الطلبات بتطلع فاضية ساعات». ده الكود. اكتب repro بيحوّل «ساعات» لقاعدة، وبعدين صلّح.

~~~js pages.mjs
export const SIZE = 20;

export function pageOf(items, asked) {
  const last = Math.floor(items.length / SIZE) + 1;
  const page = Math.min(asked, last);
  return { page, rows: items.slice((page - 1) * SIZE, page * SIZE) };
}
~~~`, done: R`قلت بالظبط أنهي أعداد بتكسرها، وليه أغلب الناس عمرهم ما شافوها، والتصليح بيعدّي على صفر طلبات وصفحة ‎-1.`, sol: R`الـ repro بيجرّب أعداد حوالين الحد، ويطلب صفحة بعيدة:

~~~js ask-pages.mjs
import { pageOf } from "./pages.mjs";

for (const total of [40, 41, 55, 60]) {
  const items = Array.from({ length: total }, (_, i) => i + 1);
  const { page, rows } = pageOf(items, 9);
  console.log($__bt$__{total} items, asked for 9 -> page $__{page}, $__{rows.length} rows$__bt);
}
~~~

~~~text node ask-pages.mjs (القديم)
40 items, asked for 9 -> page 3, 0 rows
41 items, asked for 9 -> page 3, 1 rows
55 items, asked for 9 -> page 3, 15 rows
60 items, asked for 9 -> page 4, 0 rows
~~~

«ساعات» بقت قاعدة: **لما العدد يقبل القسمة على ٢٠**. واحد من كل عشرين عدد، فاللي بيجرّب على ٥٥ طلب هيقول «شغالة عندي».

~~~js pages.mjs
export const SIZE = 20;

export function pageOf(items, asked) {
  const last = Math.max(1, Math.ceil(items.length / SIZE));
  const page = Math.min(Math.max(1, asked), last);
  return { page, rows: items.slice((page - 1) * SIZE, page * SIZE) };
}
~~~

~~~text node ask-pages.mjs (بعد التصليح)
40 items, asked for 9 -> page 2, 20 rows
41 items, asked for 9 -> page 3, 1 rows
55 items, asked for 9 -> page 3, 15 rows
60 items, asked for 9 -> page 3, 20 rows
~~~

[[Math.ceil]] بتقرّب لفوق: 40 / 20 = 2 بالظبط. و [[Math.max(1, …)]] مرتين: صفر طلبات لسه ليهم صفحة ١، وصفحة سالبة بقت ١.

الغلطة المغرية: [[if (!rows.length) page--]]. بتخبّي العرض، والعدد نفسه لسه غلط، وأزرار الصفحات هتعرض «٤».

والسكربت اللي عمل المسافات في الدرس، لو عايز تعيد الحكاية الأولى:

~~~js hand.mjs
// something is resting on the space bar while nobody looks at the screen
import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("console", (m) => m.text().startsWith("[debug]") && console.log("   ", m.text()));
await page.goto("http://127.0.0.1:4380/?shopping");
await page.getByText("مفتوحة").waitFor();
await page.locator("textarea").click();
for (const ms of [2100, 900, 1200, 3000]) { await page.waitForTimeout(ms); await page.keyboard.press("Space"); }
await page.getByRole("button", { name: "اقفل" }).click();
console.log(await page.getByRole("status").textContent());
await browser.close();
~~~` },
          ],
          ref: [
            { t: "MDN: input event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event" },
            { t: "MDN: Event.isTrusted", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/isTrusted" },
            { t: "MDN: beforeunload", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event" },
            { t: "HTML Standard: textarea (API value)", url: "https://html.spec.whatwg.org/multipage/form-elements.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`, R`macos`], sh: R`node`, run: R`const file = "a\r\nb\r\n", box = file.replace(/\r\n?/g, "\n");
const first = (x, y) => { let i = 0; while (x[i] === y[i]) i++; return [i, x.charCodeAt(i), y.charCodeAt(i)]; };
const SIZE = 20, old = (n) => Math.floor(n / SIZE) + 1, now = (n) => Math.max(1, Math.ceil(n / SIZE));
console.log("differs at", first(file, box).join(" "), "| pages:", [0, 40, 41, 60].map((n) => old(n) + "/" + now(n)).join(" "));`, expect: [R`differs at 1 13 10 | pages: 1/1 3/2 3/3 4/3`] },
          ],
        },
      ]
    },
]);
