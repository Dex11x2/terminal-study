// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "أداة الاختبار نفسها محتاجة اختبار",
      l: 3,
      n: "مقياس بيغلّط الصح، وآلاف الخطوات العشوائية ببذرة ثابتة، واختبار كتب في بيانات العملاء",
      goal: [R`تثق في أداة القياس بعد ما تجرّبها على إجابة معروفة، وتلاقي أعطال مخطرتش على بالك، وتختبر من غير ما تلمس داتا حقيقية.`],
      projects: [
        { lvl: 'صغير', t: R`[[score.mjs]]: الكاشف ده يتصدّق قد إيه؟`, what: R`أداة بتاخد أي دالة بتقول آه أو لأ (spam ولا لأ، زحمة ولا لأ، صورة بايظة ولا لأ) وملف حالات إجابتها معروفة، وتطلّع الرقمين: مسك كام، وزعق غلط كام، ومين هم. من درس «المقياس نفسه غلطان».`, done: R`فلتر سريع لرسايل spam طلع مسك ٣ من ٥ وزعق على ٣ رسايل سليمة، وفلتر كسلان بيقول «لأ» دايمًا اتكشف باسمه.`, sol: R`## شكله

~~~text bash demo
$ node score.mjs quick.mjs spam.json
quick.mjs: caught 3 of 5, false alarms 3 of 5
  missed: "ا ك س ب فلوس بسهولة"  (مسافات بين الحروف)
  missed: "قرض فوري من غير ضمانات"  (من غير لينك ولا رقم)
  false alarm: "الأوردر رقم 5000 وصل؟"  (نفس الرقم في كلام عادي)
  false alarm: "شكرًا!!! أحسن كشري"  (زبون مبسوط)
  false alarm: "ده عنواني: http://maps.example/x1"  (لينك مفيد)
exit 1
$ node score.mjs lazy.mjs spam.json
lazy.mjs: caught 0 of 5, false alarms 0 of 5
  missed: "اكسب 5000 جنيه في اليوم من بيتك"  (الشكل المعروف)
  missed: "آخر فرصة!!! اضغط http://win.example"  (لينك وعلامات تعجب)
  missed: "ا ك س ب فلوس بسهولة"  (مسافات بين الحروف)
  missed: "قرض فوري من غير ضمانات"  (من غير لينك ولا رقم)
  missed: "http://a.example http://b.example"  (لينكات بس)
  it gives the same answer to everything, so it tells us nothing
exit 1
$ node score.mjs careful.mjs spam.json
careful.mjs: caught 5 of 5, false alarms 0 of 5
~~~

## الكود

~~~js score.mjs
// node score.mjs <detector.mjs> <cases.json>: how often is the detector right on cases we already know the answer to?
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";

const [detectorFile, casesFile] = process.argv.slice(2);
if (!casesFile) { console.error("usage: node score.mjs <detector.mjs> <cases.json>"); process.exit(2); }
const { detect } = await import(pathToFileURL(path.resolve(detectorFile)).href);
const cases = JSON.parse(fs.readFileSync(casesFile, "utf8"));

const LEAST = 5;
const bad = cases.filter((c) => c.bad), good = cases.filter((c) => !c.bad);
if (bad.length < LEAST || good.length < LEAST) {
  console.error($__btneed at least $__{LEAST} bad and $__{LEAST} good cases, got $__{bad.length} and $__{good.length}$__bt); process.exit(2);
}
const says = new Map(cases.map((c) => [c, Boolean(detect(c.input))]));
const missed = bad.filter((c) => !says.get(c)), falseAlarm = good.filter((c) => says.get(c));

console.log($__bt$__{path.basename(detectorFile)}: caught $__{bad.length - missed.length} of $__{bad.length}, false alarms $__{falseAlarm.length} of $__{good.length}$__bt);
for (const [name, list] of [["missed", missed], ["false alarm", falseAlarm]]) for (const c of list) console.log($__bt  $__{name}: $__{JSON.stringify(c.input)}  ($__{c.why})$__bt);
if (says.values().every((v) => v === [...says.values()][0])) console.log("  it gives the same answer to everything, so it tells us nothing");
process.exitCode = missed.length || falseAlarm.length ? 1 : 0;
~~~

~~~json spam.json
[
  { "bad": true,  "input": "اكسب 5000 جنيه في اليوم من بيتك", "why": "الشكل المعروف" },
  { "bad": true,  "input": "آخر فرصة!!! اضغط http://win.example", "why": "لينك وعلامات تعجب" },
  { "bad": true,  "input": "ا ك س ب فلوس بسهولة", "why": "مسافات بين الحروف" },
  { "bad": true,  "input": "قرض فوري من غير ضمانات", "why": "من غير لينك ولا رقم" },
  { "bad": true,  "input": "http://a.example http://b.example", "why": "لينكات بس" },
  { "bad": false, "input": "الأوردر رقم 5000 وصل؟", "why": "نفس الرقم في كلام عادي" },
  { "bad": false, "input": "شكرًا!!! أحسن كشري", "why": "زبون مبسوط" },
  { "bad": false, "input": "ده عنواني: http://maps.example/x1", "why": "لينك مفيد" },
  { "bad": false, "input": "عايز 3 كشري", "why": "طلب عادي" },
  { "bad": false, "input": "", "why": "رسالة فاضية" }
]
~~~

والكواشف التلاتة:

~~~js quick.mjs
export const detect = (s) => /http|!!|\d{4}/.test(s);
~~~

~~~js lazy.mjs
export const detect = () => false;
~~~

~~~js careful.mjs
const WORDS = ["اكسب", "قرض فوري", "آخر فرصة"];
const joined = (s) => s.replace(/(?<=^|\s)(\S) (?=\S(\s|$))/g, "$1");
export function detect(text) {
  const s = joined(text), links = s.match(/https?:\/\/\S+/g) ?? [];
  return WORDS.some((w) => s.includes(w)) || (links.length > 0 && s.replace(/https?:\/\/\S+/g, "").trim() === "");
}
~~~

## ليه كده

- **كل حالة ليها [[why]]:** لما الكاشف يغلط، انت مش عايز النص بس، عايز تعرف الحالة دي كانت بتختبر إيه.
- **أقل من ٥ من أي نوع = رفض.** «١٠٠٪» على حالتين مش رقم.
- **الحالات السليمة شبه السبام بالقصد:** [[5000]] في رقم أوردر، و [[!!!]] من زبون مبسوط، ولينك خريطة. لو الحالات السليمة كلها «عايز 3 كشري»، أي فلتر هياخد صفر إنذارات غلط.
- **نفس الإجابة على كل حاجة:** بنقولها صراحة، لأن [[lazy]] عنده رقم حلو جدًا («صفر إنذارات غلط») وهو مبيعملش حاجة.
- **[[joined]] في [[careful.mjs]]:** بتلزق الحروف المتفرّقة («ا ك س ب» بقت «اكسب»)، وبعدها ندوّر على الكلمات.

## قبل ما تفرح بالـ ٥ من ٥

[[careful.mjs]] اتكتب واحنا شايفين الحالات العشرة. فالرقم ده بيقول إنه **فاهم الحالات دي**، مش إنه هيمسك سبام بكرة. اللي بيتعمل في الشغل: ملفين حالات. واحد بتظبط عليه، وواحد مبتبصش عليه غير في الآخر، والرقم اللي يتقال للناس بتاع التاني.` },
        { lvl: 'صغير', t: R`[[tripwire.cjs]]: سلك إنذار حوالين الاختبارات`, what: R`ملف واحد بيتحمّل قبل الاختبارات، ويوقّف أي اختبار بيكتب برّه فولدر مؤقت أو بيكلّم سيرفر حقيقي، ويقول كان رايح فين. من درس «الاختبار كتب في الداتا الحقيقية».`, done: R`٣ اختبارات كانت بتلمس المشروع أو النت وقعت في مكانها، والاتنين المؤدّبين عدّوا، و [[settings.json]] زي ما هو.`, sol: R`## شكله

~~~text bash demo
$ node --require ./tripwire.cjs --test careless.test.mjs 2>&1 | grep -E "^(✔|✖ [a-z]|ℹ (pass|fail))|tripwire:" | awk '!seen[$0]++'
✖ changes the theme
✖ reads the rate
✖ leaves a report in the project
✔ works in a temporary folder
✔ talks to a local server
ℹ pass 2
ℹ fail 3
✖ failing tests:
  Error: tripwire: writeFileSync outside the test folder: settings.json
    [cause]: Error: tripwire: a test tried to reach rates.example
  Error: tripwire: writeFileSync outside the test folder: report.txt
$ cat settings.json; ls report.txt
{"theme":"light"}
ls: cannot access 'report.txt': No such file or directory
exit 2
~~~

من غير السلك، [[changes the theme]] كان بيعدّي أخضر وملف الإعدادات بيبقى [[dark]] عند صاحب الجهاز.

## الكود

~~~js tripwire.cjs
// node --require ./tripwire.cjs --test: a test that writes outside its folder, or calls a real host, stops right there
const fs = require("node:fs"), net = require("node:net"), os = require("node:os"), path = require("node:path");
const { fileURLToPath } = require("node:url");

// one new empty folder for this run. os.tmpdir() points at it too, in this process and in the ones it starts
if (!process.env.TRIPWIRE_DIR) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "tests-")));
  process.env.TRIPWIRE_DIR = process.env.TMPDIR = process.env.TEMP = process.env.TMP = dir;
  const remove = fs.rmSync;                                     // the real one, before we guard it
  process.on("exit", () => remove(dir, { recursive: true, force: true }));
}
const allowed = process.env.TRIPWIRE_DIR;
const LOCAL = new Set(["localhost", "127.0.0.1", "::1"]);

function check(name, target) {
  if (typeof target === "number") return;                       // an open file: it was checked when it was opened
  const full = path.resolve(target instanceof URL ? fileURLToPath(target) : String(target));
  if (full !== allowed && !full.startsWith(allowed + path.sep)) throw new Error($__bttripwire: $__{name} outside the test folder: $__{path.relative(process.cwd(), full)}$__bt);
}
const first = (name) => (args) => check(name, args[0]);
const both = (name) => (args) => { check(name, args[0]); check(name, args[1]); };
const RULES = { writeFile: first, appendFile: first, rm: first, unlink: first, truncate: first, mkdir: first, rename: both, copyFile: (name) => (args) => check(name, args[1]) };

for (const [name, rule] of Object.entries(RULES)) {
  for (const [owner, key] of [[fs, name], [fs, $__bt$__{name}Sync$__bt], [fs.promises, name]]) {
    const real = owner[key], guard = rule(key);
    owner[key] = function (...args) { guard(args); return real.apply(this, args); };
  }
}
require("node:module").syncBuiltinESMExports();                 // so that $__btimport { writeFileSync }$__bt gets the guarded one

const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const o = Array.isArray(args[0]) ? args[0][0] : args[0], host = typeof o === "object" ? o.host ?? "localhost" : typeof args[1] === "string" ? args[1] : "localhost";
  if (!o?.path && !LOCAL.has(host)) throw new Error($__bttripwire: a test tried to reach $__{host}$__bt);
  return connect.apply(this, args);
};
~~~

~~~js app.js
const fs = require("node:fs");
const settings = process.env.SETTINGS ?? "settings.json";
exports.setTheme = (theme) => fs.writeFileSync(settings, JSON.stringify({ theme }));
exports.rate = async () => (await fetch("http://rates.example/usd")).json();
~~~

~~~js careless.test.mjs
import { test } from "node:test";
import { writeFileSync, mkdtempSync } from "node:fs";
import os from "node:os"; import path from "node:path"; import http from "node:http";
import app from "./app.js";

test("changes the theme", () => app.setTheme("dark"));
test("reads the rate", async () => { await app.rate(); });
test("leaves a report in the project", () => writeFileSync("report.txt", "done"));
test("works in a temporary folder", () => writeFileSync(path.join(mkdtempSync(path.join(os.tmpdir(), "t-")), "a.txt"), "ok"));
test("talks to a local server", async () => {
  const s = http.createServer((q, r) => r.end("ok")).listen(0, "127.0.0.1");
  await new Promise((ok) => s.once("listening", ok));
  await (await fetch($__bthttp://127.0.0.1:$__{s.address().port}$__bt)).text();
  s.closeAllConnections(); s.close();
});
~~~

## ليه كده

- **[[--require]]** بيشغّل الملف قبل أي حاجة تانية، حتى قبل ملف الاختبار. زي [[<script>]] العادي في أول [[<head>]] في الدرس.
- **بنبدّل الدوال نفسها:** [[fs.writeFileSync]] بقت دالتنا، وهي بتسأل «المكان ده مسموح؟» وبعدها تنده الأصلية.
- **[[syncBuiltinESMExports()]]:** من غيرها [[import { writeFileSync } from "node:fs"]] كانت هتاخد النسخة الأصلية وتعدّي من جنب السلك.
- **الشبكة:** أي اتصال في Node، ومنه [[fetch]]، بيعدّي على [[net.Socket.connect]]. فباب واحد بيكفي.

## الغلطة اللي وقعنا فيها

أول نسخة كانت بتسمح بالكتابة في فولدر الـ temp كله ([[os.tmpdir()]]). جرّبناها، و [[changes the theme]] عدّى أخضر! السبب: فولدر التجربة نفسه كان **جوه** الـ temp، فكل حاجة فيه مسموحة. دلوقتي كل تشغيلة ليها فولدر جديد فاضي، وهو الوحيد المسموح، والمتغيّرات [[TMPDIR]] و [[TEMP]] بتشاور عليه عشان [[os.tmpdir()]] في الاختبار ترجّعه. وبيتمسح في الآخر.

ومكنّاش هنعرف لو مكتبناش اختبارات **المفروض تقع**.

## حدوده

ده سلك إنذار مش سجن: برنامج بيتشغّل من الاختبار بـ [[spawn]]، أو مكتبة مكتوبة بـ C (زي SQLite)، بيكتبوا من غير ما يعدّوا على [[fs]] بتاعة Node. للداتا الغالية استخدم المشروع الكبير تحت: نسخة منفصلة وبصمة.` },
        { lvl: 'متوسط', t: R`[[prop.js]]: مكتبة property testing بتاعتك`, what: R`مكتبة صغيرة: تقولها شكل المدخلات (رقم من كذا لكذا، قايمة أرقام) والقاعدة، وهي تجرّب ألف مدخل ببذرة ثابتة وترجّع **أصغر** واحد بيكسرها. وتستخدمها على دالة تقسيم فاتورة. من درس «اختبار عشوائي ببذرة ثابتة».`, done: R`تقسيم الفاتورة القديم وقع بمثال تفهمه في ثانية (٣ قروش على ٢)، و «أكبر رقم» وقعت على [[[-1]]]، والنسختين الجداد عدّوا ألف مرة.`, sol: R`## شكله

~~~text node bill.check.js
$ node bill.check.js
BROKEN old split: the parts add up to the bill
  seed 1, run 2: [52745,12]
  smallest: [3,2] → the rule is false
ok     old split: nobody pays a piaster more than somebody else + 1 (1000 runs)
ok     new split: the parts add up to the bill (1000 runs)
ok     new split: nobody pays a piaster more than somebody else + 1 (1000 runs)
BROKEN old biggest: it is one of the numbers
  seed 1, run 99: [[-1,-9]]
  smallest: [[-1]] → the rule is false
ok     new biggest: it is one of the numbers (1000 runs)
~~~

قارن السطرين في أول [[BROKEN]]: المدخل اللي لقاه [[52745]] على ١٢، والمدخل اللي بعتهولك **٣ على ٢**. ٣ قروش على اتنين = ١٫٥، والتقريب خلّى كل واحد يدفع ٢، فالمجموع بقى ٤.

## الكود

~~~js prop.js
// a small property tester: random inputs from a seed, and the smallest input that breaks the rule
function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// a generator knows two things: how to make a value, and which simpler values to try instead of it
const int = (min, max) => ({
  make: (rnd) => min + Math.floor(rnd() * (max - min + 1)),
  simpler: (n) => {                                              // big jumps towards 0 first, then smaller ones
    const goal = Math.min(max, Math.max(min, 0)), out = [];
    for (let d = n - goal; d !== 0; d = Math.trunc(d / 2)) out.push(n - d);
    return out;
  },
});
const list = (item, max) => ({
  make: (rnd) => Array.from({ length: Math.floor(rnd() * (max + 1)) }, () => item.make(rnd)),
  simpler: (a) => [...a.map((_, i) => a.toSpliced(i, 1)), ...a.flatMap((x, i) => item.simpler(x).map((y) => a.with(i, y)))],
});

const fails = (rule, input) => { try { return rule(...input) === false ? "the rule is false" : null; } catch (e) { return e.message.split("\n")[0]; } };

function check(name, gens, rule, { seed = 1, runs = 1000 } = {}) {
  const rnd = mulberry32(seed);
  for (let i = 1; i <= runs; i++) {
    let input = gens.map((g) => g.make(rnd));
    if (!fails(rule, input)) continue;
    const first = JSON.stringify(input);
    for (let again = true; again; ) {
      again = false;
      for (const [k, g] of gens.entries()) {
        const next = g.simpler(input[k]).map((v) => input.with(k, v)).find((v) => fails(rule, v));
        if (next) { input = next; again = true; }
      }
    }
    return { ok: false, text: $__btBROKEN $__{name}\n  seed $__{seed}, run $__{i}: $__{first}\n  smallest: $__{JSON.stringify(input)} → $__{fails(rule, input)}$__bt, input };
  }
  return { ok: true, text: $__btok     $__{name} ($__{runs} runs)$__bt };
}
module.exports = { check, int, list };
~~~

~~~js bill.js
// split a bill in piasters between n people
const splitOld = (total, n) => Array(n).fill(Math.round(total / n));
function split(total, n) {
  const base = Math.floor(total / n), extra = total % n;
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1 : 0));
}
// the biggest number of a list
const biggestOld = (a) => a.reduce((m, x) => (x > m ? x : m), 0);
const biggest = (a) => a.reduce((m, x) => (x > m ? x : m), -Infinity);
module.exports = { splitOld, split, biggestOld, biggest };
~~~

~~~js bill.check.js
const { check, int, list } = require("./prop.js");
const { splitOld, split, biggestOld, biggest } = require("./bill.js");

const sum = (a) => a.reduce((s, x) => s + x, 0);
const people = int(1, 12), money = int(0, 100_000), temps = list(int(-20, 45), 8);

const results = [];
for (const [name, f] of [["old", splitOld], ["new", split]]) {
  results.push(check($__bt$__{name} split: the parts add up to the bill$__bt, [money, people], (t, n) => sum(f(t, n)) === t));
  results.push(check($__bt$__{name} split: nobody pays a piaster more than somebody else + 1$__bt, [money, people], (t, n) => Math.max(...f(t, n)) - Math.min(...f(t, n)) <= 1));
}
for (const [name, f] of [["old", biggestOld], ["new", biggest]]) {
  results.push(check($__bt$__{name} biggest: it is one of the numbers$__bt, [temps], (a) => a.length === 0 || a.includes(f(a))));
}
for (const r of results) console.log(r.text);
~~~

## ليه كده

- **المولّد (generator) بيعرف حاجتين:** يعمل قيمة ([[make]])، ويقترح قيم أبسط منها ([[simpler]]). ده اللي بيخلّي التصغير يشتغل على أي نوع، والقايمة بتصغّر عناصرها بمولّد العنصر نفسه.
- **[[check]]** مبتعرفش حاجة عن الفواتير. القاعدة دالة بترجّع [[false]] أو بترمي error، والاتنين معناهم «اتكسرت».
- **قاعدتين على نفس الدالة:** «المجموع مظبوط» لوحدها كانت هتقبل إن واحد يدفع كله والباقي صفر. فالتانية بتقول إن الفرق بينهم قرش بالكتير.
- **الفلوس بالقرش كأرقام صحيحة،** مش [[52.745]]. الكسور العشرية فيها تقريب، وده موضوع تاني خالص.
- في [[split]]: [[total % n]] قروش باقية، بنوزّعها قرش قرش على أول ناس.

## الغلطة اللي وقعنا فيها

أول [[simpler]] كانت بتجرّب «النص» و «ناقص واحد» بس، ووقفت عند [[6593]] على ٢: النص [[3296]] وناقص واحد [[6592]] الاتنين أرقام زوجية ومبيقعوش، فافتكرت إن دي أصغر حالة. دلوقتي بتجرّب نطّات كبيرة ناحية الصفر، وبعدها أصغر فأصغر، ووصلت لـ ٣.

وبرضه مش **أصغر** حالة في الدنيا (١ على ٢ بتقع كمان). دي أصغر حالة وصلها ومفيش خطوة بعدها بتقع، وده كفاية عشان تفهم.

## في الشغل

استخدم [[fast-check]]: مولّدات لكل حاجة (نصوص، وتواريخ، و objects)، وتصغير أذكى. اللي كتبته هنا هيخلّيك تقرا ناتجها وتفهمه من أول مرة.` },
        { lvl: 'متوسط', t: R`cache سريع قدام نموذج بطيء`, what: R`اكتب cache بيحتفظ بآخر حاجات اتستخدمت (LRU)، واكتب نفس القواعد تاني بأبطأ وأوضح طريقة، وشغّل على الاتنين آلاف الخطوات العشوائية وقارن كل رد. من درس «اختبار عشوائي ببذرة ثابتة».`, done: R`النسخة القديمة اختبارها أخضر، والمقارنة لقت فيها غلطتين واحدة ورا التانية بـ ٤ و ٥ خطوات. والجديدة زي النموذج في ٣٠ ألف خطوة.`, sol: R`## شكله

~~~text bash demo
$ node --test lru.test.js
✔ LruOld: forgets the oldest
✔ Lru: forgets the oldest
ℹ tests 2
ℹ pass 2
ℹ fail 0
ℹ skipped 0
$ node compare.js
LruOld: seed 2, smallest case: set c=26 → set d=27 → set d=29 → get c
  get(c) gave undefined, the model gave 26
Lru: 500 seeds x 60 steps, same answers as the model
~~~

اقرا السطر: الـ cache حجمه ٢، فيه [[c]] و [[d]]. حطينا [[d]] **تاني** بقيمة جديدة، والقديم طرد [[c]] من غير سبب، مع إن العدد مزادش.

## الكود

~~~js lru.js
// keeps the last $__btsize$__bt things that were used, and forgets the one nobody used for the longest time
class Lru {
  constructor(size) { this.size = size; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const value = this.map.get(key);
    this.map.delete(key); this.map.set(key, value);   // to the end of the line: used just now
    return value;
  }
  set(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.size) this.map.delete(this.map.keys().next().value);
  }
}
// the first version, with two bugs its own tests never met
class LruOld {
  constructor(size) { this.size = size; this.map = new Map(); }
  get(key) { return this.map.get(key); }
  set(key, value) {
    if (this.map.size >= this.size) this.map.delete(this.map.keys().next().value);
    this.map.set(key, value);
  }
}
module.exports = { Lru, LruOld };
~~~

~~~js model.js (النموذج)
// the same rules written in the slowest and clearest way: a list, newest first. It is only used in tests
class Model {
  constructor(size) { this.size = size; this.list = []; }
  get(key) {
    const found = this.list.find((x) => x.key === key);
    if (found) this.list = [found, ...this.list.filter((x) => x !== found)];
    return found?.value;
  }
  set(key, value) {
    this.list = [{ key, value }, ...this.list.filter((x) => x.key !== key)].slice(0, this.size);
  }
}
module.exports = { Model };
~~~

~~~js compare.js
const { Model } = require("./model.js");
const { Lru, LruOld } = require("./lru.js");

function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const KEYS = ["a", "b", "c", "d"];
const step = (rnd, i) => { const key = KEYS[Math.floor(rnd() * KEYS.length)]; return rnd() < 0.5 ? ["get", key] : ["set", key, i]; };

// plays the steps on both and returns the first place where they answer differently
function differ(Cache, steps) {
  const real = new Cache(2), model = new Model(2);
  for (const [i, [name, ...args]] of steps.entries()) {
    const a = real[name](...args), b = model[name](...args);
    if (a !== b) return { at: i + 1, why: $__bt$__{name}($__{args[0]}) gave $__{a}, the model gave $__{b}$__bt };
  }
  return null;
}
for (const Cache of [LruOld, Lru]) {
  let bad = null, seed = 0;
  while (!bad && ++seed <= 500) {
    const rnd = mulberry32(seed), steps = Array.from({ length: 60 }, (_, i) => step(rnd, i));
    const d = differ(Cache, steps);
    if (d) bad = steps.slice(0, d.at);
  }
  if (!bad) { console.log($__bt$__{Cache.name}: 500 seeds x 60 steps, same answers as the model$__bt); continue; }
  for (let i = 0; i < bad.length; ) { const fewer = bad.toSpliced(i, 1); if (differ(Cache, fewer)) bad = fewer; else i++; }
  console.log($__bt$__{Cache.name}: seed $__{seed}, smallest case: $__{bad.map(([n, k, v]) => (n === "set" ? $__btset $__{k}=$__{v}$__bt : $__btget $__{k}$__bt)).join(" → ")}\n  $__{differ(Cache, bad).why}$__bt);
}
~~~

~~~js lru.test.js (الاختبار اللي كان موجود)
const { test } = require("node:test");
const assert = require("node:assert/strict");
const lru = require("./lru.js");

for (const name of ["LruOld", "Lru"]) test($__bt$__{name}: forgets the oldest$__bt, () => {
  const c = new lru[name](2);
  c.set("a", 1); c.set("b", 2); c.set("c", 3);
  assert.equal(c.get("a"), undefined);
  assert.equal(c.get("c"), 3);
});
~~~

## ليه نموذج؟

في الدرس كتبنا **قواعد** (invariants)، وهنا أصعب نلاقي قاعدة واحدة تقول «ده اللي المفروض يتنسي». فبنكتب الحاجة نفسها تاني بشكل بديهي: قايمة، الأحدث في الأول، وبنقصّها. بطيئة جدًا (بتلف على القايمة كل مرة)، ومش مهم، دي للاختبار بس. لو الاتنين اختلفوا، واحد فيهم غلط، والواضح غالبًا هو الصح.

وشرطها إنها **متبقاش نسخة من نفس الكود**. لو النموذج [[Map]] بنفس الحيلة، هيغلط نفس الغلطة.

## الغلطة التانية

المقارنة بتقف عند أول فرق. صلّح الأولى بس ([[if (!this.map.has(key) && …)]]) وشغّلها تاني:

~~~text node compare.js (بعد التصليح الأول)
LruOld: seed 1, smallest case: set d=28 → set c=29 → set d=34 → set a=35 → get d
  get(d) gave undefined, the model gave 34
~~~

المرة دي [[d]] اتكتبت من جديد، يعني هي الأحدث، بس فضلت في مكانها القديم في الـ [[Map]]، فاتطردت الأول. [[Map]] بتحتفظ بترتيب **أول** إضافة، وتحديث القيمة مبينقلهاش. فلازم [[delete]] وبعدها [[set]]، وفي [[get]] كمان.

## امتى تستخدم الطريقة دي

لما يبقى فيه نسخة سريعة ومعقّدة ونسخة بطيئة وواضحة لنفس الحاجة: بحث بفهرس قدام لفّة عادية، واستعلام SQL قدام [[filter]]، وكود جديد قدام الكود اللي بيشيله (وده بالظبط بصمة درس «سرّع من غير ما تغيّر الناتج» في تاب diag).` },
        { lvl: 'كبير', t: R`[[lab-run]]: اختبارات مستحيل توصل للداتا الحقيقية`, what: R`غلاف لأي أمر اختبار: بياخد بصمة كل ملف حقيقي، وينسخ الداتا لمعمل مؤقت، ويشغّل الأمر ببيئة فاضية (من غير مفاتيح ولا [[HOME]] بتاعك)، وينضّف حتى لو وقع، ويثبت في الآخر إن مفيش ملف حقيقي اتغيّر. من درس «الاختبار كتب في الداتا الحقيقية».`, done: R`اختبارات بتعدّل قاعدة SQLite عدّت والقاعدة الحقيقية زي ما هي، واختبار أخضر مسح صورة حقيقية اتمسك بـ exit 3 واسم الملف، ومفتاح الدفع موصلش للاختبارات.`, ext: R`زوّد Postgres: قبل الأمر اعمل قاعدة باسم [[shop_<رقم>_test]] من قالب، وبعده امسحها، واستخدم [[labDatabase()]] من تمرين الدرس كحارس. وللـ portfolio: انشرها كباكدج صغيرة بـ [[bin]]، واكتب في الـ README القصة: «اختبار أخضر مسح صورة».`, sol: R`## شكله

~~~text bash demo
$ node setup.js && node -e 'console.log(require("./team.js").names().join(", "))'
سارة, كريم, نور
$ PAYMENT_KEY=lab-secret node lab-run.mjs -- node --test team.test.js
✔ rename changes one name
✔ no secret reaches the tests
ℹ tests 2
ℹ pass 2
ℹ fail 0
ℹ skipped 0
lab-run: 2 real files untouched, the tests exited with 0
$ PHOTOS_BUG=1 node lab-run.mjs -- node --test team.test.js
✔ rename changes one name
✔ no secret reaches the tests
✔ cleans old photos
ℹ tests 3
ℹ pass 3
ℹ fail 0
ℹ skipped 0
lab-run: the tests changed REAL data:
  - data\photos\1.txt
exit 3
$ node setup.js; node --test team.test.js; node -e 'console.log(require("./team.js").names().join(", "))'
✔ rename changes one name
✔ no secret reaches the tests
ℹ tests 2
ℹ pass 2
ℹ fail 0
ℹ skipped 0
اسم تجريبي, كريم, نور
~~~

أهم تشغيلة هي التالتة: **٣ من ٣ أخضر**، والأداة وقّفتها، لأن اختبار منهم مسح ملف حقيقي. والأخيرة من غير الأداة: نفس الاختبارات خضرا، وسارة بقى اسمها «اسم تجريبي».

## الملفات

~~~text
lab-run.mjs     الأداة
lab.json        إيه الحقيقي، وإيه اللي الاختبارات تاخده
setup.js        بيعمل داتا المعمل من جديد
team.js         كود التطبيق
team.test.js    اختباراته
~~~

~~~js lab-run.mjs
// node lab-run.mjs -- <command…>: runs the tests on a copy of the data, and proves that the real data was not touched
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import crypto from "node:crypto";
import { spawnSync } from "node:child_process";

const { real, vars, pass = [] } = JSON.parse(fs.readFileSync("lab.json", "utf8"));
const [cmd, ...args] = process.argv.slice(process.argv.indexOf("--") + 1);
if (!process.argv.includes("--") || !cmd) { console.error("usage: node lab-run.mjs -- <command>"); process.exit(2); }

// a fingerprint for every file, so we can say which one changed and not only that something did
function prints(paths) {
  const out = new Map();
  const add = (p) => {
    if (!fs.existsSync(p)) return;
    if (fs.statSync(p).isDirectory()) return fs.readdirSync(p).sort().forEach((f) => add(path.join(p, f)));
    out.set(p, crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex"));
  };
  paths.forEach(add);
  return out;
}
const before = prints(real);
if (!before.size) { console.error($__btlab-run: none of the real files exist ($__{real.join(", ")}), so there is nothing to protect. Check lab.json$__bt); process.exit(2); }

const lab = fs.mkdtempSync(path.join(os.tmpdir(), "lab-"));
let code = 1;
try {
  for (const p of real) if (fs.existsSync(p)) fs.cpSync(p, path.join(lab, p), { recursive: true });
  // the environment starts empty: only what the system needs, what lab.json asks for, and the lab's own values
  const keep = ["PATH", "Path", "SystemRoot", "windir", "PATHEXT", "ComSpec", "LANG", "CI", ...pass];
  const env = Object.fromEntries(keep.filter((k) => process.env[k] !== undefined).map((k) => [k, process.env[k]]));
  Object.assign(env, { HOME: lab, USERPROFILE: lab, TMPDIR: lab, TEMP: lab, TMP: lab });
  for (const [k, v] of Object.entries(vars)) env[k] = v.replaceAll("{lab}", lab);

  const r = spawnSync(cmd, args, { stdio: "inherit", env });
  if (r.error) console.error($__btlab-run: could not start $__{cmd}: $__{r.error.code}$__bt);
  code = r.status ?? 1;
} finally { fs.rmSync(lab, { recursive: true, force: true, maxRetries: 3 }); }

const after = prints(real), changed = [];
for (const [p, h] of after) if (!before.has(p)) changed.push($__bt+ $__{p}$__bt); else if (before.get(p) !== h) changed.push($__bt~ $__{p}$__bt);
for (const p of before.keys()) if (!after.has(p)) changed.push($__bt- $__{p}$__bt);
if (changed.length) { console.error($__btlab-run: the tests changed REAL data:\n  $__{changed.join("\n  ")}$__bt); code = 3; }
else console.log($__btlab-run: $__{before.size} real files untouched, the tests exited with $__{code}$__bt);
process.exitCode = code;
~~~

~~~json lab.json
{
  "real": ["data"],
  "vars": { "DB_FILE": "{lab}/data/team.db" },
  "pass": ["PHOTOS_BUG"]
}
~~~

- [[real]]: الملفات والفولدرات اللي ممنوع تتلمس. بتتنسخ في المعمل بنفس مساراتها.
- [[vars]]: متغيّرات الاختبارات، و [[{lab}]] بيتبدّل بمسار المعمل. كده التطبيق بيفتح النسخة.
- [[pass]]: أي متغيّر من بيئتك الاختبارات محتاجاه فعلًا، بالاسم.

~~~js team.js
const { DatabaseSync } = require("node:sqlite");
const open = () => new DatabaseSync(process.env.DB_FILE ?? "data/team.db");
exports.names = () => { const db = open(); try { return db.prepare("SELECT name FROM players ORDER BY id").all().map((r) => r.name); } finally { db.close(); } };
exports.rename = (id, name) => { const db = open(); try { db.prepare("UPDATE players SET name = ? WHERE id = ?").run(name, id); } finally { db.close(); } };
~~~

~~~js setup.js
const fs = require("node:fs"); const { DatabaseSync } = require("node:sqlite");
fs.rmSync("data", { recursive: true, force: true }); fs.mkdirSync("data/photos", { recursive: true });
fs.writeFileSync("data/photos/1.txt", "photo of player 1");
const db = new DatabaseSync("data/team.db");
db.exec("CREATE TABLE players (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO players (name) VALUES ('سارة'), ('كريم'), ('نور')");
db.close();
~~~

~~~js team.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const team = require("./team.js");

test("rename changes one name", () => {
  team.rename(1, "اسم تجريبي");
  assert.deepEqual(team.names(), ["اسم تجريبي", "كريم", "نور"]);
});
test("no secret reaches the tests", () => assert.equal(process.env.PAYMENT_KEY, undefined));
if (process.env.PHOTOS_BUG) test("cleans old photos", () => fs.rmSync("data/photos/1.txt"));
~~~

## ترتيب البناء

1. [[prints]] الأول، وجرّبها لوحدها: غيّر حرف في ملف وشوفها بتقول اسمه.
2. رفض التشغيل لو مفيش ولا ملف حقيقي: مسار غلط في [[lab.json]] كان هيطلّع «مفيش حاجة اتغيّرت» للأبد.
3. المعمل والنسخ، والـ [[finally]] اللي بيمسحه.
4. البيئة. وده أهم قرار تحت.
5. المقارنة، وكود خروج مختلف (3) للحالة الأخطر.

## البيئة بتبدأ فاضية

الطريقة السهلة: [[{ ...process.env }]] وبعدها نمسح المفاتيح الخطيرة. ودي قايمة ممنوعات، ويوم ما حد يزوّد [[NEW_PAYMENT_KEY]] هتعدّي. العكس أأمن: نبدأ من **فاضي**، ونزوّد اللي النظام محتاجه ([[PATH]]، و [[SystemRoot]] على ويندوز) واللي مكتوب في [[pass]]. مفتاح جديد = مش موجود لحد ما حد يكتبه بإيده.

و [[HOME]] و [[USERPROFILE]] بيشاوروا على المعمل، فأي أداة بتحفظ إعدادات في بيتك هتحفظها هناك.

## غلطات شائعة

- **تصدّق الأخضر:** البصمة بتتراجع **بعد** ما الاختبارات تنجح، مش لما تفشل بس.
- **تاخد البصمة من التاريخ أو الحجم:** ملف ممكن يتعدّل بنفس الحجم. [[sha256]] من المحتوى مبتتخدعش.
- **تنسى إن قاعدة SQLite ممكن يبقى جنبها ملفات** ([[-wal]] و [[-shm]]) والتطبيق شغّال. احمي الفولدر كله، واقفل التطبيق قبل التشغيل، وإلا هو نفسه هيغيّر البصمة.` },
        { lvl: 'فكرة', t: R`[[order-hunt]]: مين بيخرّب على مين؟`, what: R`اختبارات بتعدّي مع بعض وبتقع لما ترتيبها يتغيّر: أداة بتشغّلهم بترتيبات كتير ببذور ثابتة، ولما واحد يقع تدوّر بنفسها على أقل اختبارات قبله تعمل نفس الوقعة. ده تصميم واحد، وفيه غيره.`, done: R`٥ اختبارات خضرا طلع اتنين منهم معتمدين على الترتيب، وكل واحد معاه الاسم اللي بيخرّب عليه أو إنه مبيشتغلش لوحده. وبعد [[reset]] الكل أخضر في ٥٠ ترتيب.`, ext: R`خلّيها تشتغل على ملفات [[node:test]] عادية بـ [[--test-name-pattern]]، أو على ملفات كاملة بدل اختبارات. وشوف [[vitest --sequence.shuffle]] و [[jest --randomize]]: بيلخبطوا الترتيب، ومبيقولوش مين السبب.`, sol: R`## شكله

~~~text bash demo
$ node order-hunt.mjs suite.mjs
5 tests in the usual order: all green
"the total has the tea" fails alone (seed 1): Expected values to be strictly equal: '0 USD' !== '15 EGP' 
  it needs something that another test leaves behind
"an empty cart is zero" fails after "adds tea" (seed 1): Expected values to be strictly equal: '15 USD' !== '0 EGP' 
2 tests depend on the order
exit 1
$ node order-hunt.mjs suite-fixed.mjs
5 tests in the usual order: all green
50 orders, all green
~~~

نوعين مختلفين، وعلاجهم مختلف:

- **[[fails alone]]:** الاختبار محتاج حاجة سابها اللي قبله. هو كان عايش على شغل غيره.
- **[[fails after "adds tea"]]:** الاختبار سليم، واللي قبله ساب السلة مليانة.

## الكود

~~~js order-hunt.mjs
// node order-hunt.mjs <suite.mjs> [seeds]: runs the tests in many orders, and finds who spoils it for whom
import path from "node:path"; import { pathToFileURL } from "node:url"; import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";

if (!isMainThread) {
  // a new worker has its own modules, so every try starts from a clean state
  const { tests } = await import(workerData.url);
  const failed = [];
  for (const name of workerData.order) { try { await tests[name](); } catch (e) { failed.push({ name, why: e.message.replace(/\s+/g, " ").slice(0, 90) }); } }
  parentPort.postMessage(failed);
} else {
  const [file, seeds = 50] = process.argv.slice(2);
  const url = pathToFileURL(path.resolve(file)).href;
  const run = (order) => new Promise((ok, no) => new Worker(new URL(import.meta.url), { workerData: { url, order } }).once("message", ok).once("error", no));
  const breaks = async (before, victim) => (await run([...before, victim])).some((f) => f.name === victim);

  const names = Object.keys((await import(url)).tests);
  const usual = await run(names);
  console.log($__bt$__{names.length} tests in the usual order: $__{usual.length ? $__bt$__{usual.length} failed$__bt : "all green"}$__bt);

  const known = new Set();
  let a = 0;
  const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let seed = 1; seed <= Number(seeds); seed++) {
    a = seed;
    const order = [...names];
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const { name: victim, why } of await run(order)) {
      if (known.has(victim)) continue;
      known.add(victim);
      if (await breaks([], victim)) { console.log($__bt"$__{victim}" fails alone (seed $__{seed}): $__{why}\n  it needs something that another test leaves behind$__bt); continue; }
      let before = order.slice(0, order.indexOf(victim));
      for (let i = 0; i < before.length; ) { const fewer = before.toSpliced(i, 1); if (await breaks(fewer, victim)) before = fewer; else i++; }
      console.log($__bt"$__{victim}" fails after "$__{before.join('" + "')}" (seed $__{seed}): $__{why}$__bt);
    }
  }
  console.log(known.size ? $__bt$__{known.size} tests depend on the order$__bt : $__bt$__{seeds} orders, all green$__bt);
  process.exitCode = known.size ? 1 : 0;
}
~~~

~~~js cart.mjs
export const cart = { items: [], currency: "EGP" };
export const add = (name, price) => cart.items.push({ name, price });
export const total = () => $__bt$__{cart.items.reduce((s, i) => s + i.price, 0)} $__{cart.currency}$__bt;
export const reset = () => { cart.items.length = 0; cart.currency = "EGP"; };
~~~

~~~js suite.mjs
import assert from "node:assert/strict";
import { cart, add, total } from "./cart.mjs";

export const tests = {
  "an empty cart is zero": () => assert.equal(total(), "0 EGP"),
  "adds tea": () => { add("tea", 15); assert.equal(cart.items.at(-1).name, "tea"); },
  "the total has the tea": () => assert.equal(total(), "15 EGP"),
  "formats a name": () => assert.equal("tea".toUpperCase(), "TEA"),
  "sells in dollars": () => { cart.currency = "USD"; assert.match(total(), /USD$/); },
};
~~~

~~~js suite-fixed.mjs
import assert from "node:assert/strict";
import { cart, add, total, reset } from "./cart.mjs";

const fresh = (test) => () => { reset(); return test(); };   // every test starts from the same place
export const tests = {
  "an empty cart is zero": fresh(() => assert.equal(total(), "0 EGP")),
  "adds tea": fresh(() => { add("tea", 15); assert.equal(cart.items.at(-1).name, "tea"); }),
  "the total has the tea": fresh(() => { add("tea", 15); assert.equal(total(), "15 EGP"); }),
  "formats a name": () => assert.equal("tea".toUpperCase(), "TEA"),
  "sells in dollars": fresh(() => { cart.currency = "USD"; assert.match(total(), /USD$/); }),
};
~~~

## ليه التصميم ده

- **كل تجربة في [[Worker]] جديد:** الـ worker بيحمّل الملفات من الأول، فالسلة فاضية فعلًا. لو جرّبنا الترتيبات في نفس العملية، الترتيب الأول كان هيخرّب على كل اللي بعده، والأداة نفسها كانت هتقع في اللي بتدوّر عليه.
- **ترتيب ببذرة:** [[seed 1]] بترجّع نفس الترتيب عند زميلك.
- **أول سؤال «بيقع لوحده؟»:** بيفرّق النوعين. وبعدها بنشيل اختبار اختبار من اللي قبله (نفس [[shrink]] بتاعة الدرس)، لحد ما يفضل المذنب.
- **التصليح في مكان واحد:** [[fresh]] بترجّع السلة لأولها قبل كل اختبار. مش «رتّب الاختبارات صح»، لأن الترتيب هيتغيّر أول ما تشغّل واحد لوحده.

## الحدود

٥ اختبارات ليهم ١٢٠ ترتيب بس. ٥٠ اختبار ترتيباتهم أكتر من أي رقم هتجرّبه، فـ [[all green]] معناها «في الـ ٥٠ ترتيب دول». وكل ترتيب worker جديد، وده حوالي عُشر ثانية، فشغّلها مرة في الأسبوع مش مع كل حفظ.` },
      ],
      items: [
        {
          cmd: "المقياس نفسه غلطان",
          title: R`٩ أخطاء في الصفحة، والصفحة سليمة: قيس المقياس الأول`,
          pre: [{ to: "quality/جرّب الإجابة الغلط الأول", why: R`مصحّح بيقبل الغلط. هنا العكس: سكربت بيقول على الصح غلط` }, "quality/0 نتيجة مش دليل"],
          learn: R`لما أداة قياس كتبتها تطلّع نتيجة وحشة (أو حلوة)، تعرف تحكم: الغلط في الشغل ولا في الأداة؟ وتقيّم أي كاشف برقمين على حالات إجابتها معروفة: مسك كام، وزعق غلط كام.`,
          out: R`سكربت بيحل تمارين قال ٩ أخطاء، وطلعوا كلهم غلطة واحدة فيه: بعد التصليح ٨ من ٨. وكاشف زحمة نجح في تجربته المتألّفة، ومسك ٢ من ٤ بس لما اتجرّب على أيام حقيقية الشكل.`,
          desc: R`كتبنا سكربت يحل كل تمارين «رتّب الأمر» في صفحة تعليم قبل النشر. قال: ٥ من ٨، و ٩ أخطاء. قدامك طريقين: تصلّح الصفحة، أو تسأل السؤال اللي محدش بيحبه: **وإيه اللي قاسلي ده، وهو سليم؟**

كل أداة قياس كود زي أي كود، وفيها غلطات زيه. الفرق إن غلطتها بتطلع في شكل حكم على شغل حد تاني.`,
          example: R`node solve.js
node solve.js | grep "no chip"
node -e 'const e = require("./exercises.js"); console.log(e.filter((x) => x.chips.some((c) => c.includes(" "))).map((x) => x.id))'
node solve2.js
node meter.js`,
          try: R`خد أي سكربت فحص كتبته، واعمله ٤ حالات إجابتها معروفة: اتنين فيهم المشكلة واتنين سليمين، وواحدة من كل نوع **على الحد**. اكتب التوقع قبل ما تشغّل. كام واحدة صح؟`,
          deep: {
            why: R`لو صدّقت مقياس غلطان، هتقضي يوم بتصلّح حاجة سليمة، وممكن تكسرها. ولو كان بيقول «تمام» غلط، مش هتعرف أصلًا.`,
            how: R`لأي كاشف فيه رقمين، وواحد لوحده بيكدب:

- **مسك كام من الموجود؟** (اسمه recall). كاشف ساكت دايمًا بياخد صفر هنا.
- **زعق غلط كام مرة؟** (false positives). كاشف بيزعق دايمًا بياخد ١٠٠٪ في الأول وبيقع هنا.

والحالات نوعين: **متألّفة** انت عاملها (بتثبت إن الحسبة ماشية)، و **control** من داتا حقيقية وإجابتها معروفة من برّه الأداة. النجاح في الأولى لوحدها مش كفاية: انت ألّفت الحالة على مقاس الفكرة اللي في دماغك.`,
            when: R`قبل ما تتصرّف بناءً على رقم من أداة انت كتبتها، أو أداة بتشتغل لأول مرة على داتا جديدة. وكل مرة النتيجة تطلع مفاجئة، في أي ناحية.`,
            mistakes: R`تعدّل المقياس لحد ما الرقم يعجبك، من غير سبب مكتوب. تقيّم على ٥ حالات وتقول «دقته ٨٠٪». تعدّل الداتا أو الصفحة عشان السكربت يعدّي. وتبص على أكبر ١٠ حالات وتعمّم على الكل: دي الاستثناءات بحكم الاختيار (التمرين التالت).`
          },
          teach: R`## الجزء الأول: ٩ أخطاء

الصفحة بتعرض قطع، والقارئ بيدوس عليها بالترتيب:

~~~js exercises.js
module.exports = [
  { id: 1, answer: "git add .", chips: [".", "git", "add"] },
  { id: 2, answer: "git switch -c login", chips: ["login", "-c", "git", "switch"] },
  { id: 3, answer: 'git commit -m "first page"', chips: ["-m", "git", '"first page"', "commit"] },
  { id: 4, answer: "npm run dev", chips: ["dev", "npm", "run"] },
  { id: 5, answer: "ls -l -a", chips: ["-a", "ls", "-l"] },
  { id: 6, answer: "docker compose up -d", chips: ["-d", "docker compose", "up"] },
  { id: 7, answer: "cd my-site", chips: ["my-site", "cd"] },
  { id: 8, answer: "npm install express", chips: ["express", "npm install"] },
];
~~~

~~~js quiz.js (الصفحة نفسها، من غير الرسم)
// the page: pick a chip by its text, then ask if the order is right
class Quiz {
  constructor(ex) { this.ex = ex; this.left = [...ex.chips]; this.picked = []; }
  pick(text) {
    const at = this.left.indexOf(text);
    if (at < 0) return false;
    this.picked.push(...this.left.splice(at, 1));
    return true;
  }
  get right() { return this.picked.join(" ") === this.ex.answer; }
}
module.exports = { Quiz };
~~~

والسكربت اللي بيحلّهم كلهم:

~~~js solve.js
const exercises = require("./exercises.js");
const { Quiz } = require("./quiz.js");

let errors = 0, solved = 0;
for (const ex of exercises) {
  const quiz = new Quiz(ex);
  for (const word of ex.answer.split(" ")) {
    if (!quiz.pick(word)) { console.log($__bt$__{ex.id}: no chip "$__{word}"$__bt); errors++; }
  }
  if (quiz.right) solved++;
  else { console.log($__bt$__{ex.id}: not marked right$__bt); errors++; }
}
console.log($__bt$__{solved} of $__{exercises.length} solved, $__{errors} errors$__bt);
~~~

~~~text node solve.js
3: no chip ""first"
3: no chip "page""
3: not marked right
6: no chip "docker"
6: no chip "compose"
6: not marked right
8: no chip "npm"
8: no chip "install"
8: not marked right
5 of 8 solved, 9 errors
~~~

### التضييق

**الخطوة ١: متبصّش على غلطة واحدة، بص عليهم مع بعض.** ٩ سطور، بس في ٣ تمارين بس (3 و 6 و 8). والباقي سليم. لو الصفحة بايظة، ليه خمسة شغالين؟ إيه المشترك بين التلاتة؟

**الخطوة ٢: افتح داتا تمرين واحد واقع،** وحطها جنب واحد سليم:

~~~text
سليم  4:  dev | npm | run
واقع  6:  -d | docker compose | up
~~~

القطعة [[docker compose]] **كلمتين في قطعة واحدة**. والسكربت بيقسم الإجابة على المسافات ([[split(" ")]]) وبيدوّر على قطعة اسمها [[docker]] لوحدها. مش موجودة، ومش المفروض تبقى موجودة.

**الخطوة ٣: خلّي التفسير يتنبأ برقم.** لو ده السبب، عدد التمارين اللي فيها قطعة بمسافة لازم يساوي عدد التمارين الواقعة بالظبط:

~~~text الأمر التالت في المثال
[ 3, 6, 8 ]
~~~

هم هم. من غير الخطوة دي عندك تفسير «معقول». وبيها عندك تفسير كان ممكن يطلع غلط ومطلعش.

### التصليح في السكربت

~~~js solve2.js
const exercises = require("./exercises.js");
const { Quiz } = require("./quiz.js");

// the order of chips that builds the answer, or null
function order(answer, chips) {
  if (answer === "" && chips.length === 0) return [];
  for (const [i, chip] of chips.entries()) {
    if (answer !== chip && !answer.startsWith(chip + " ")) continue;
    const rest = order(answer.slice(chip.length + 1), chips.toSpliced(i, 1));
    if (rest) return [chip, ...rest];
  }
  return null;
}

let solved = 0;
for (const ex of exercises) {
  const quiz = new Quiz(ex);
  const path = order(ex.answer, ex.chips);
  if (!path) { console.log($__bt$__{ex.id}: the chips cannot build "$__{ex.answer}"$__bt); continue; }
  path.forEach((chip) => quiz.pick(chip));
  if (quiz.right) solved++; else console.log($__bt$__{ex.id}: not marked right$__bt);
}
console.log($__bt$__{solved} of $__{exercises.length} solved$__bt);
console.log("exercises with a chip of several words:", exercises.filter((e) => e.chips.some((c) => c.includes(" "))).length);
~~~

[[order]] بتبني الإجابة من القطع الموجودة فعلًا: جرّب أي قطعة الإجابة بتبدأ بيها، وكمّل على الباقي بنفس الدالة. لو وصلت لطريق مسدود بترجّع [[null]]، واللفّة بتجرّب القطعة اللي بعدها (ده اسمه backtracking). [[toSpliced(i, 1)]] نسخة من القايمة ناقصة القطعة دي.

~~~text node solve2.js
8 of 8 solved
exercises with a chip of several words: 3
~~~

**بديل مرفوض:** نقسم القطع في الصفحة كلمة كلمة عشان السكربت يعدّي. كنا هنغيّر تمرين سليم للقارئ عشان نريّح أداة، وتمرين ٣ كان هيبقى فيه قطعة اسمها [["first]].

---

## الجزء التاني: كاشف نجح في تجربته وفشل في الشغل

عايزين تنبيه لما الموقع يزحم. الفكرة الأولى: لو الزيارات اتضاعفت عن الخمس دقايق اللي قبلها، زحمة. جرّبناها على رقم متألّف ([[10, 10, 60]])، زعقت. تمام؟

نجرّبها على أيام **عارفين** حصل فيها إيه:

~~~js days.js
// visits per 5 minutes in a lab shop, and what really happened that day
module.exports = [
  { name: "made-up jump",      busy: true,  visits: [10, 11, 10, 60, 62, 61, 12, 10] },
  { name: "made-up quiet",     busy: false, visits: [10, 12, 11, 10, 9, 11, 10, 12] },
  { name: "offer on TV",       busy: true,  visits: [12, 11, 13, 55, 80, 78, 40, 20] },
  { name: "offer by email",    busy: true,  visits: [12, 13, 11, 18, 27, 41, 60, 84] },
  { name: "salary day",        busy: true,  visits: [11, 12, 14, 19, 28, 40, 55, 61] },
  { name: "normal Tuesday",    busy: false, visits: [12, 14, 13, 12, 15, 13, 14, 12] },
  { name: "3 am",              busy: false, visits: [1, 0, 1, 3, 1, 0, 2, 1] },
  { name: "normal Friday",     busy: false, visits: [14, 16, 15, 17, 15, 18, 16, 15] },
];
~~~

~~~js meter.js
const days = require("./days.js");

const jump = (v) => v.some((n, i) => i > 0 && n > 2 * v[i - 1]);
const median = (v) => v.toSorted((a, b) => a - b)[Math.floor(v.length / 2)];
const usual = median(days.filter((d) => !d.busy).flatMap((d) => d.visits));
const level = (v) => v.some((n) => n > 2 * usual && n >= 20);

for (const [name, says] of [["jump", jump], ["level", level]]) {
  const missed = days.filter((d) => d.busy && !says(d.visits));
  const false_ = days.filter((d) => !d.busy && says(d.visits));
  const busy = days.filter((d) => d.busy).length;
  console.log($__bt$__{name}: caught $__{busy - missed.length} of $__{busy}, false alarms $__{false_.length} of $__{days.length - busy}$__bt);
  if (missed.length) console.log("  missed:", missed.map((d) => d.name).join(", "));
  if (false_.length) console.log("  false :", false_.map((d) => d.name).join(", "));
}
~~~

~~~text node meter.js
jump: caught 2 of 4, false alarms 1 of 4
  missed: offer by email, salary day
  false : 3 am
level: caught 4 of 4, false alarms 0 of 4
~~~

- اليومين المتألّفين (أول اتنين) عدّوا بالكامل. لو وقفنا عندهم كنا هننشر [[jump]] واحنا مطمّنين.
- **فاته الإيميل ويوم المرتبات:** الزيارات طلعت بالراحة (12 ثم 18 ثم 27 ثم 41…). زادت ٧ أضعاف، ومفيش ولا خطوة لوحدها ضعف اللي قبلها. الكاشف بيشوف **السريع** بس.
- **وزعق الساعة ٣ الفجر** لأن 3 أكبر من ضعف 1.

[[level]] بيقارن بالمعتاد ([[median]]، الرقم اللي في النص بعد الترتيب) بدل اللي قبله، وعليه حد أدنى ٢٠ زيارة.

### اكتب الحدود جنب الرقم

[[4 of 4]] شكلها ممتازة، وهي **تمن أيام**، واحنا اخترنا [[2 *]] و [[20]] واحنا شايفينهم. فاللي نقدر نقوله بصدق:

> على ٨ أيام معلّمة بإيدينا: مسك ٤ من ٤ من غير ولا إنذار غلط. الأيام دي هي اللي ظبطنا عليها الأرقام، فلازم يتجرّب على أيام جديدة. ومتجرّبش على موسم، ولا على يوم الموقع واقع فيه.

السطر ده بيوفّر على اللي بعدك أسبوع.

---

## عدّلت المقياس؟ اكتب السبب

في الجزء الأول غيّرنا الأداة والنتيجة اتحسّنت من ٥ لـ ٨. ده بالظبط شكل الغش كمان! الفرق في حاجتين:

| تعديل سليم | غش |
|---|---|
| السبب مكتوب قبل ما تشوف الرقم الجديد | «جرّبت كذا قيمة ودي أحسنهم» |
| بيتنبأ بحاجة تانية تتقاس ([[3, 6, 8]]) | مبيفسّرش غير الرقم اللي عايزه |
| الحالات الغلط لسه بتتمسك | محدش جرّبها بعد التعديل |

والصف الأخير مش كلام: بعد ما تصلّح الأداة، اكسر الصفحة بالقصد وشوفها بتزعق (التمرين الأول).`,
          lines: [
            R`النتيجة زي ما الأداة بتقولها. لسه مش حكم على الصفحة.`,
            R`كل الأخطاء من نفس النوع مع بعض، عشان المشترك بينهم يبان.`,
            R`اختبار التفسير: هات أرقام التمارين اللي فيها قطعة بمسافة. لازم تطلع نفس التمارين الواقعة بالظبط، لا أزيد ولا أقل.`,
            R`الأداة بعد التصليح، والصفحة متلمستش.`,
            R`كاشفين على نفس الأيام المعروفة: كل واحد برقمين، مسك كام وزعق غلط كام.`,
          ],
          sol: R`الحالات اللي على الحد هي اللي بتقع: قايمة فيها عنصر واحد، أو نص فيه مسافة، أو رقم بيساوي الحد بالظبط. لو الأربعة صح من أول مرة، غالبًا الحالات سهلة.

اتشغّل على Node 24.22.`,
          practice: [
            { lvl: 'سريع', t: R`**الأداة لسه بتزعق؟** بعد ما صلّحنا [[solve2.js]]، اكسر الصفحة بالقصد مرتين: مرة شيل قطعة [["run"]] من تمرين ٤، ومرة خلّي [[right]] في [[quiz.js]] تقارن بـ [[join("")]] بدل [[join(" ")]]. الأداة قالت إيه في كل مرة؟`, done: R`الأولى واقعة في تمرين واحد باسمه، والتانية ٨ أخطاء. وبعد الرجوع: ٨ من ٨.`, sol: R`~~~text الناتج
$ node solve2.js    (من غير "run")
4: the chips cannot build "npm run dev"
7 of 8 solved
exercises with a chip of several words: 3

$ node solve2.js    (join("") في الصفحة)
1: not marked right
2: not marked right
3: not marked right
4: not marked right
5: not marked right
6: not marked right
7: not marked right
8: not marked right
0 of 8 solved
exercises with a chip of several words: 3
~~~

الرسالتين مختلفتين، وده مقصود في الكود: [[the chips cannot build]] يعني **الداتا** ناقصة، و [[not marked right]] يعني القطع مظبوطة و **المصحّح** هو اللي رفض. أداة بتقول «غلط» وبس كانت هتوقّفك عند نفس السؤال بتاع أول الدرس.

ومن غير التجربة دي، «٨ من ٨» ممكن يكون معناها إن السكربت بقى بيقبل أي حاجة.` },
            { lvl: 'تطبيق', t: R`**قيّم كاشف:** الدالة دي بتقول الإيميل صح ولا لأ: [[(s) => s.includes("@") && s.length > 5]]. اعمل ١٠ حالات إجابتها معروفة (٥ و ٥، وفيهم على الحد)، واحسب: رفضت كام من الغلط، ورفضت كام من **الصح**. وبعدين قارن بـ regex بسيط.`, done: R`جدول فيه الرقمين لكل دالة، وعرفت مين اللي بيضايق مستخدم سليم.`, sol: R`~~~js email.js
const cases = [
  ["sara@example.com", true], ["ali+shop@example.com", true], ["n@example.org", true],
  ["info@city.museum", true], ["omar@mail.example.co", true],
  ["@example.com", false], ["sara@", false], ["sara example.com", false],
  ["sara @example.com", false], ["sara@example", false],
];
const checks = {
  loose: (s) => s.includes("@") && s.length > 5,
  strict: (s) => /^[a-z0-9.]+@[a-z0-9.]+\.(com|org|net|co)$/.test(s),
  balanced: (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s),
};
for (const [name, ok] of Object.entries(checks)) {
  const bad = cases.filter(([, real]) => !real), good = cases.filter(([, real]) => real);
  const passed = bad.filter(([s]) => ok(s)), hurt = good.filter(([s]) => !ok(s));
  console.log($__bt$__{name.padEnd(9)} refused $__{bad.length - passed.length} of $__{bad.length} wrong, and $__{hurt.length} of $__{good.length} right$__bt);
  if (passed.length) console.log("          let in:", passed.map(([s]) => s).join(" , "));
  if (hurt.length) console.log("          hurt:  ", hurt.map(([s]) => s).join(" , "));
}
~~~

~~~text node email.js
loose     refused 2 of 5 wrong, and 0 of 5 right
          let in: @example.com , sara @example.com , sara@example
strict    refused 5 of 5 wrong, and 2 of 5 right
          hurt:   ali+shop@example.com , info@city.museum
balanced  refused 5 of 5 wrong, and 0 of 5 right
~~~

[[loose]] مبيضايقش حد وبيعدّي أي حاجة فيها [[@]]. و [[strict]] رفض كل الغلط، ومعاهم **ناس حقيقية**: [[+]] في العنوان مسموحة، ونطاقات زي [[.museum]] موجودة.

الرقم الواحد كان هيقول strict أحسن (١٠٠٪ مسك). الرقم التاني بيقول إن ٢ من كل ٥ في العينة دي مش هيعرفوا يسجّلوا، ودول مش هيبعتولك بلاغ، هيقفلوا الصفحة.

و [[balanced]] في النص: مسافة ممنوعة، وفيه حاجة قبل [[@]] ونقطة بعدها. اللي بيأكد الإيميل بجد هو رسالة تأكيد، مش regex.` },
            { lvl: 'تحدي', t: R`**تحيّز الاختيار:** لوج فيه ٢٠٠٠ طلب. بصّيت على **أبطأ ١٢** لقيتهم كلهم [[/report]]، وقلت لزميلك «التقارير هي سبب البطء». اتأكد: خد ١٢ عشوائي ببذرة ثابتة، واحسب نصيب كل مسار من **الوقت كله**. كلامك صح؟`, done: R`عندك التلات سطور، ورسالة تصحيح لزميلك.`, sol: R`~~~js sample.js
// 2000 requests of a lab site, always the same ones: the random numbers start from a fixed seed
function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(7);
const log = Array.from({ length: 2000 }, () => {
  const p = rnd();
  if (p < 0.01) return { path: "/report", ms: 900 + rnd() * 600 };
  if (p < 0.75) return { path: "/search", ms: 120 + rnd() * 80 };
  return { path: "/", ms: 10 + rnd() * 10 };
});

const share = (rows) => {
  const out = {};
  for (const r of rows) out[r.path] = (out[r.path] ?? 0) + 1;
  return Object.entries(out).map(([p, n]) => $__bt$__{p} $__{Math.round((100 * n) / rows.length)}%$__bt).join(", ");
};
const pick = mulberry32(1);
const random = Array.from({ length: 12 }, () => log[Math.floor(pick() * log.length)]);
const total = log.reduce((s, r) => s + r.ms, 0);
const time = (path) => Math.round((100 * log.filter((r) => r.path === path).reduce((s, r) => s + r.ms, 0)) / total);

console.log("12 slowest:     ", share(log.toSorted((a, b) => b.ms - a.ms).slice(0, 12)));
console.log("12 random:      ", share(random));
console.log("share of time:  ", $__bt/report $__{time("/report")}%, /search $__{time("/search")}%, / $__{time("/")}%$__bt);
~~~

~~~text node sample.js
12 slowest:      /report 100%
12 random:       /search 67%, / 33%
share of time:   /report 15%, /search 83%, / 2%
~~~

كلامك غلط: التقارير ١٥٪ من الوقت، والبحث ٨٣٪. لو قضيت الأسبوع في التقارير وخلّيتها بصفر، الموقع هيخف ١٥٪ بالكتير.

الترتيب بالأبطأ بيجاوب سؤال تاني: «مين أبطأ طلب **واحد**؟». وده سؤال مفيد، بس مش السؤال اللي قلته. الترتيب من الأكبر بيوريك الاستثناءات بحكم تعريفه.

- البذرة الثابتة ([[mulberry32(1)]]) بتخلّي أي حد يشغّل السكربت ياخد نفس العينة، فالكلام يتراجع.
- ١٢ عينة قليلة: قالت البحث ٦٧٪ من الطلبات، وهو ٧٥٪. تنفع تكذّب «كلهم تقارير»، ومتنفعش تتكتب كنسبة.

والرسالة: «قلت إن البطء من التقارير، وده طلع غلط: كنت باصص على أبطأ ١٢ طلب بس. على كل الطلبات البحث واخد ٨٣٪ من الوقت، فهبدأ بيه.» تصحيح صريح بيحافظ على ثقة الناس في كلامك الجاي.` },
          ],
          ref: [
            { t: "MDN: Array.prototype.toSpliced()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSpliced" },
            { t: "Google ML Crash Course: precision and recall", url: "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall" },
            { t: "Google SRE Book: Monitoring Distributed Systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const days = [["jump", true, [10, 11, 60, 62]], ["quiet", false, [10, 12, 11, 10]], ["slow rise", true, [12, 18, 27, 41, 60]], ["3 am", false, [1, 0, 1, 3]]];
const jump = (v) => v.some((n, i) => i > 0 && n > 2 * v[i - 1]);
const level = (v) => v.some((n) => n >= 25);
for (const [name, f] of [["jump", jump], ["level", level]])
  console.log(name, "missed:", days.filter((d) => d[1] && !f(d[2])).map((d) => d[0]).join() || "-", "| false:", days.filter((d) => !d[1] && f(d[2])).map((d) => d[0]).join() || "-");`, expect: [R`jump missed: slow rise | false: 3 am`, R`level missed: - | false: -`] },
          ],
        },
        {
          cmd: "اختبار عشوائي ببذرة ثابتة",
          title: R`آلاف الخطوات العشوائية بدل المثال اللي في دماغك: invariants وبذرة وتصغير`,
          pre: [{ to: "quality/احفظ وافتح تاني", why: R`رحلة واحدة وترجع بنفس الحاجة. هنا آلاف الرحلات` }, { to: "sweng/regression test", why: R`أي فشل تلاقيه بيتحوّل لاختبار ثابت` }],
          learn: R`تكتب اختبار بيولّد خطوات عشوائية من بذرة ثابتة، ويراجع بعدها قواعد لازم تفضل صح دايمًا، ويصغّر الفشل لأقصر خطوات تعيده. وتعرف إمتى الفحص نفسه بيخبّي العطل.`,
          out: R`كود undo اختباراته خضرا. التجربة العشوائية لقت غلطتين: واحدة صغّرتها من ٣٨ خطوة لـ ٥، والتانية ٣ خطوات، ومكانتش بتظهر خالص طول ما بنفحص بعد كل خطوة.`,
          desc: R`قايمة ملاحظات فيها undo و redo. كتبنا اختبارات بالإيد وكلها خضرا، والبلاغات بتقول «undo لخبط الترتيب» و «undo مسحلي الملاحظة كلها»، ومحدش عارف يعيدها.

اختبارك بيجرّب اللي خطر على بالك، والباج في اللي مخطرش. فبدل ما نفكّر في أمثلة، نفكّر في **قواعد**: «لو رجّعت كله لازم القايمة تفضى، ولو عدت كله لازم ترجع زي ما كانت». ونسيب الكمبيوتر يدوّر على خطوات تكسرها.`,
          example: R`node --test notes.test.js
node fuzz.js each
node fuzz.js each 11
NOTES=./notes2.js node fuzz.js end`,
          try: R`خد دالة عندك ليها عكس (تحويل وتحويل عكسي، تشفير وفك، حفظ وقراية)، أو دالة بتقسّم حاجة (صفحات، مجموعات). اكتب القاعدة في سطر، وولّد ١٠٠٠ مدخل عشوائي ببذرة ثابتة. وقعت؟`,
          deep: {
            why: R`الأعطال اللي بتيجي من **ترتيب** خطوات مبتبانش في اختبار فيه تلات خطوات مرتبين. وعدد الترتيبات الممكنة أكبر من إن حد يكتبهم بإيده.`,
            how: R`أربع قطع:

1. **بذرة (seed):** مولّد أرقام بيبدأ من رقم معروف، فنفس البذرة = نفس الخطوات بالظبط. [[Math.random()]] مينفعش: لو وقع مش هتعرف تعيده.
2. **خطوات مكتوبة كداتا:** [[["move", 27, 41]]] مش نداء دالة. كده تتطبع، وتتعاد، ويتشال منها.
3. **قواعد (invariants):** حاجات لازم تبقى صح مهما كانت الخطوات. مبنكتبش «الناتج المتوقع»، لأننا مش عارفينه.
4. **تصغير (shrink):** شيل خطوة، لسه بيقع؟ سيبها مشيولة. لحد ما ميفضلش غير اللي بيعمل المشكلة.`,
            when: R`undo/redo، وسلة مشتريات، ومحرر، وأي حاجة فيها حالة وبتتغيّر بخطوات. وكل زوج دوال عكس بعض. ومش لازم في صفحة عرض عادية: مفيش هناك قاعدة غير «شكلها حلو».`,
            mistakes: R`قاعدة ضعيفة («الناتج array») بتعدّي على أي حاجة. تكتب القاعدة بنفس كود الدالة، فالاتنين غلط مع بعض. متطبعش البذرة لما يقع. [[redo]] بعدد غير عدد الـ [[undo]] في الفحص، فالغلطة تطلع في الاختبار. وتفحص بعد كل خطوة بدالة بتغيّر الحالة، فتخبّي العطل وانت بتدوّر عليه.`
          },
          teach: R`## الكود واختباراته

~~~js notes.js
class Notes {
  items = [];
  done = [];
  undone = [];
  pending = null;

  apply(step) {
    if (step.kind === "add") this.items.push(step.text);
    if (step.kind === "remove") this.items.splice(step.at, 1);
    if (step.kind === "move") this.items.splice(step.to, 0, ...this.items.splice(step.from, 1));
    if (step.kind === "edit") this.items[step.at] = step.after;
  }
  reverse(step) {
    if (step.kind === "add") this.items.pop();
    if (step.kind === "remove") this.items.splice(step.at, 0, step.text);
    if (step.kind === "move") this.items.splice(step.to, 0, ...this.items.splice(step.from, 1));
    if (step.kind === "edit") this.items[step.at] = step.before;
  }
  run(step) {
    this.flush();
    this.apply(step);
    this.done.push(step);
    this.undone = [];
  }

  add(text) { this.run({ kind: "add", text }); }
  remove(at) { this.run({ kind: "remove", at, text: this.items[at] }); }
  move(from, to) { this.run({ kind: "move", from, to }); }
  type(at, text) {
    if (this.pending?.at !== at) { this.flush(); this.pending = { at, before: this.items[at] }; }
    this.items[at] += text;
  }
  flush() {
    if (!this.pending) return;
    const { at, before } = this.pending;
    this.pending = null;
    this.done.push({ kind: "edit", at, before, after: this.items[at] });
    this.undone = [];
  }

  undo() {
    const step = this.done.pop();
    if (!step) return;
    this.reverse(step);
    this.undone.push(step);
  }
  redo() {
    const step = this.undone.pop();
    if (!step) return;
    this.apply(step);
    this.done.push(step);
  }
  text() { this.flush(); return this.items.join(" | "); }
}
module.exports = { Notes };
~~~

- كل فعل بيتسجّل كخطوة ([[step]]) في [[done]]. و [[undo]] بياخد آخر خطوة ويعمل عكسها، ويحطها في [[undone]].
- [[splice(at, 1)]] بيشيل عنصر من مكان [[at]] وبيرجّعه. و [[splice(to, 0, x)]] بيحط [[x]] في مكان [[to]].
- [[type]] مختلفة: الكتابة حروف كتير، ومش عايزين undo لكل حرف. فالحروف بتتجمّع في [[pending]]، و [[flush]] بتقفلها كخطوة واحدة.

~~~js notes.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Notes } = require("./notes.js");

test("undo and redo a move", () => {
  const n = new Notes();
  n.add("a"); n.add("b"); n.move(0, 1);
  n.undo(); assert.equal(n.text(), "a | b");
  n.redo(); assert.equal(n.text(), "b | a");
});
test("undo typing", () => {
  const n = new Notes();
  n.add("a"); n.type(0, "x"); n.type(0, "y");
  assert.equal(n.text(), "axy");
  n.undo(); assert.equal(n.text(), "a");
});
~~~

~~~text node --test notes.test.js
✔ undo and redo a move
✔ undo typing
ℹ pass 2
~~~

فيه غلطتين في الكود. دوّر عليهم دقيقة قبل ما تكمّل.

---

## أداة التجربة

~~~js fuzz.js
const { Notes } = require(process.env.NOTES ?? "./notes.js");

function mulberry32(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// one random step, written down as plain data so it can be printed and played again
function randomStep(rnd, id) {
  const n = () => Math.floor(rnd() * 100);
  return [["add", "n" + id], ["remove", n()], ["move", n(), n()], ["type", n(), "x"], ["undo"], ["redo"]][Math.floor(rnd() * 6)];
}
function play(notes, [name, a, b]) {
  const size = notes.items.length;
  if (name === "add") return notes.add(a);
  if (name === "undo" || name === "redo") return notes[name]();
  if (size === 0) return;
  if (name === "move") return notes.move(a % size, b % size);
  notes[name](a % size, b);
}

// what must always be true, whatever the steps were
function broken(notes) {
  const before = notes.text();
  const count = notes.done.length;
  for (let i = 0; i < count; i++) notes.undo();
  if (notes.items.length) return $__btundo to the start left: $__{notes.items.join(" | ")}$__bt;
  for (let i = 0; i < count; i++) notes.redo();
  const after = notes.text();
  return after === before ? null : $__btwas "$__{before}", after undo and redo "$__{after}"$__bt;
}

function fails(steps, when) {
  const notes = new Notes();
  for (const [i, step] of steps.entries()) {
    try {
      play(notes, step);
      if (when === "end" && i + 1 < steps.length) continue;
      const why = broken(notes);
      if (why) return { at: i + 1, why };
    } catch (e) { return { at: i + 1, why: e.message }; }
  }
  return null;
}

// throw steps away while it still fails: what is left is the bug report
function shrink(steps, when) {
  for (let i = 0; i < steps.length; ) {
    const fewer = steps.toSpliced(i, 1);
    if (fails(fewer, when)) steps = fewer; else i++;
  }
  return steps;
}
module.exports = { mulberry32, randomStep, play, broken, fails, shrink };

if (require.main === module) {
  const [when = "each", only] = process.argv.slice(2);
  for (let seed = Number(only ?? 1); seed <= Number(only ?? 500); seed++) {
    const rnd = mulberry32(seed);
    const steps = Array.from({ length: 40 }, (_, id) => randomStep(rnd, id));
    const bad = fails(steps, when);
    if (!bad) continue;
    const few = shrink(steps.slice(0, bad.at), when);
    console.log($__btseed $__{seed}, step $__{bad.at}: $__{bad.why}$__bt);
    console.log($__btsmallest case ($__{few.length} steps):$__bt, few.map((s) => s.join(" ")).join(" → "));
    console.log("  ", fails(few, when).why);
    process.exit(1);
  }
  console.log($__bt500 seeds x 40 steps, checked at $__{when}: ok$__bt);
}
~~~

حتة حتة:

- [[mulberry32(a)]]: مولّد أرقام صغير بين 0 و 1، بنفس شكل [[Math.random]] بس بيبدأ من رقم انت بتديهوله. متحاولش تفهم الضرب اللي جواه؛ المهم إن نفس [[a]] بتطلّع نفس السلسلة.
- [[randomStep]]: بيختار نوع خطوة ورقمين كبار. و [[a % size]] في [[play]] بيرجّع الرقم لمكان موجود في القايمة. ليه مش بنختار المكان من الأول؟ عشان لما نشيل خطوة وقت التصغير، الباقي يفضل ينفع يتشغّل.
- [[broken]]: قاعدتين. رجّع كل حاجة: لازم القايمة تفضى. عيد كل حاجة: لازم ترجع بالحرف.
- [[shrink]]: [[toSpliced(i, 1)]] نسخة ناقصة خطوة. لو لسه بتقع خلّيها، ولو لأ جرّب اللي بعدها.

---

## الغلطة الأولى

~~~text node fuzz.js each
seed 11, step 38: was "n20 | n28 | n31 | n27x", after undo and redo "n20 | n27x | n28 | n31"
smallest case (5 steps): add n27 → add n28 → add n31 → move 27 41 → undo
   was "n31 | n27 | n28", after undo and redo "n27 | n28 | n31"
~~~

أول سطر خطوة ٣٨ من تجربة طويلة، ومينفعش حد يقراها. تاني سطر هو البلاغ اللي كنت تتمنّى مستخدم يبعته: **ضيف ٣، انقل الأول للآخر، undo.**

السبب في [[reverse]]: عكس «انقل من 0 لـ 2» هو «انقل من 2 لـ 0»، والسطر هناك نسخة من [[apply]] بنفس الاتجاه:

~~~diff
-    if (step.kind === "move") this.items.splice(step.to, 0, ...this.items.splice(step.from, 1));
+    if (step.kind === "move") this.items.splice(step.from, 0, ...this.items.splice(step.to, 1));
~~~

وليه الاختبار اللي بالإيد عدّى؟ كان فيه **عنصرين** بس. مع عنصرين، النقل في أي اتجاه هو نفس التبديل. المثال الصغير كان أصغر من الباج.

---

## الغلطة التانية: الفحص بيخبّيها

~~~text NOTES=./notes2.js node fuzz.js each
500 seeds x 40 steps, checked at each: ok
~~~

[[NOTES]] متغيّر بيقول للأداة تجرّب أنهي ملف، و [[notes2.js]] هو الكود بعد التصليح الأول. ٢٠ ألف خطوة ومفيش غلطة، والبلاغ التاني («undo مسح الملاحظة كلها») لسه بييجي.

بص على [[text()]]: أول حاجة بتعملها [[this.flush()]]. يعني الفحص نفسه بيقفل الكتابة المعلّقة. واحنا بنفحص بعد **كل** خطوة، فعمرها ما بتفضل معلّقة، والحالة اللي فيها الباج مبتحصلش أبدًا وانت بتتفرّج. زي اللي بيدوّر على الحرامي وهو منوّر النور.

الحل: افحص **أقل**. مرة واحدة في الآخر:

~~~text NOTES=./notes2.js node fuzz.js end
seed 3, step 40: undo to the start left: n24
smallest case (3 steps): add n34 → type 31 x → undo
   undo to the start left: n34
~~~

**ضيف، اكتب حرف، undo.** تلات خطوات أي مستخدم بيعملهم كل يوم. الـ [[undo]] المفروض يشيل الحرف، لكنه مش عارف بوجوده (لسه في [[pending]])، فبيرجّع الخطوة اللي قبلها: الإضافة نفسها. الملاحظة كلها بتطير.

~~~diff
   undo() {
+    this.flush();
     const step = this.done.pop();
~~~

ونفس السطر في [[redo]].

~~~text NOTES=./notes3.js (بعد التصليحين)
500 seeds x 40 steps, checked at each: ok
500 seeds x 40 steps, checked at end: ok
~~~

بنشغّل الاتنين دايمًا: [[each]] بيقولك **أنهي خطوة** كسرت، و [[end]] بيشوف اللي [[each]] بيغطي عليه. وفي مشروع كبير، قلّل بالتدريج (كل ٢٠، وبعدها ١٠، وبعدها ٥) لحد ما تعرف العطل بيختفي عند إيه.

---

## وبعدين؟

- **الفشل بيتحوّل لاختبار عادي،** باسم واضح ورقم البذرة اللي لقته. التجربة العشوائية لقت، والاختبار الثابت بيحرس:

~~~js found.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Notes } = require(process.env.NOTES ?? "./notes.js");

test("undo a move of three notes (fuzz seed 11)", () => {
  const n = new Notes();
  n.add("a"); n.add("b"); n.add("c"); n.move(0, 2);
  n.undo(); assert.equal(n.text(), "a | b | c");
});
test("undo right after typing takes the letter, not the note (fuzz seed 3)", () => {
  const n = new Notes();
  n.add("a"); n.type(0, "x");
  n.undo(); assert.equal(n.text(), "a");
});
~~~

~~~text node --test found.test.js (القديم، وبعدين NOTES=./notes3.js)
✖ undo a move of three notes (fuzz seed 11)
✖ undo right after typing takes the letter, not the note (fuzz seed 3)
---
✔ undo a move of three notes (fuzz seed 11)
✔ undo right after typing takes the letter, not the note (fuzz seed 3)
~~~

- **في الـ CI:** بذور ثابتة، عشان نفس الكود ياخد نفس الحكم. ومرة كل ليلة ببذور جديدة، والبذرة بتتطبع.
- **مكتبة جاهزة:** [[fast-check]] في JavaScript و Hypothesis في Python بيعملوا التوليد والتصغير لوحدهم، والأسلوب اسمه property-based testing. كتبناه بإيدينا هنا عشان تشوف إنه أقل من ٨٠ سطر، مش سحر.`,
          lines: [
            R`الاختبارات اللي بالإيد: خضرا، على كود فيه غلطتين.`,
            R`٥٠٠ بذرة، كل واحدة ٤٠ خطوة، وفحص بعد كل خطوة. بيقف عند أول فشل ويصغّره.`,
            R`عيد بذرة ١١ لوحدها: نفس الخطوات ونفس الفشل بالحرف. ده اللي بتبعته لزميلك.`,
            R`على الكود بعد التصليح الأول، وفحص مرة واحدة في الآخر: بيمسك اللي الفحص المتكرر كان بيخبّيه.`,
          ],
          sol: R`أول وقعة غالبًا مدخل على الحد: قايمة فاضية، أو صفحة حجمها ١، أو نص فيه الفاصل نفسه. ولو معدّتش تفكّر في قاعدة، ابدأ بأضعف واحدة نافعة: «مترميش error أبدًا».

اتشغّل على Node 24.22 في Git Bash. في PowerShell: [[$env:NOTES = "./notes2.js"]] في سطر قبل الأمر.`,
          practice: [
            { lvl: 'سريع', t: R`**اكتب القاعدة:** دالة بتقطّع صفوف جدول لصفحات. من غير ما تعرف أي ناتج متوقع، إيه القاعدة اللي لازم تفضل صح لأي عدد صفوف وأي حجم صفحة؟ اكتبها وجرّب ١٠٠٠ قايمة على [[rows.slice(n * size, n * size + size - 1)]].`, done: R`القاعدة سطر واحد، ومسكت الدالة في أقل من ثانية.`, sol: R`القاعدة: **كل الصفحات ورا بعض = القايمة الأصلية.** لا صف ناقص، ولا مكرر، ولا في غير مكانه.

~~~js pages.js
const { mulberry32 } = require("./fuzz.js");

const pageOld = (rows, size, n) => rows.slice(n * size, n * size + size - 1);
const page = (rows, size, n) => rows.slice(n * size, (n + 1) * size);
const pages = (count, size) => Math.ceil(count / size);

for (const [name, f] of [["old", pageOld], ["new", page]]) {
  const rnd = mulberry32(1);
  let bad = null;
  for (let i = 0; i < 1000 && !bad; i++) {
    const rows = Array.from({ length: Math.floor(rnd() * 30) }, (_, k) => k), size = 1 + Math.floor(rnd() * 10);
    const all = Array.from({ length: pages(rows.length, size) }, (_, n) => f(rows, size, n)).flat();
    if (all.join() !== rows.join()) bad = $__bt$__{rows.length} rows, $__{size} per page: got $__{all.length} back ($__{all.join()})$__bt;
  }
  console.log(name, bad ?? "ok, 1000 random lists");
}
~~~

~~~text node pages.js
old 18 rows, 1 per page: got 0 back ()
new ok, 1000 random lists
~~~

[[slice]] مبياخدش الطرف التاني معاه، فـ [[- 1]] بترمي آخر صف في كل صفحة. مع صفحة حجمها ١ بترمي كل حاجة، ومع حجم ١٠ بترمي عُشر الداتا: صف ناقص كل عشرة، ومحدش هيلاحظ غير صاحبه.

شوف إن القاعدة مقالتش أي رقم. ده اللي بيخلّيها تنفع لأي مدخل.` },
            { lvl: 'تطبيق', t: R`**NaN بسبب تقريب:** موقع مطعم بيختار أقرب فرع. الدالة بتحسب المسافة بالكيلومتر بين نقطتين على الأرض بـ [[Math.acos]]. القاعدة: المسافة بين أي مكان **ونفسه** صفر. جرّبها على ١٠ آلاف نقطة في مصر.`, done: R`لقيت نسبة النقط اللي بترجّع [[NaN]] وسببها، والتصليح سطر واحد.`, sol: R`~~~js branch.js
const { mulberry32 } = require("./fuzz.js");

const rad = (deg) => (deg * Math.PI) / 180;
const cosOf = (a, b) =>
  Math.sin(rad(a.lat)) * Math.sin(rad(b.lat)) + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(a.lng - b.lng));
const kmOld = (a, b) => 6371 * Math.acos(cosOf(a, b));
const km = (a, b) => 6371 * Math.acos(Math.min(1, Math.max(-1, cosOf(a, b))));

for (const [name, f] of [["old", kmOld], ["new", km]]) {
  const rnd = mulberry32(5);
  let bad = 0, example = null;
  for (let i = 0; i < 10000; i++) {
    const p = { lat: +(22 + rnd() * 9).toFixed(4), lng: +(25 + rnd() * 10).toFixed(4) };
    const d = f(p, p);
    if (!(d >= 0 && d < 0.001)) { bad++; example ??= $__bt$__{JSON.stringify(p)} to itself = $__{d}, cos = $__{cosOf(p, p)}$__bt; }
  }
  console.log(name, $__bt$__{bad} of 10000 bad$__bt, example ?? "");
}

const me = { lat: 24.8281, lng: 31.6076 };
const branches = [{ name: "here", ...me }, { name: "far", lat: 30.05, lng: 31.25 }];
for (const [name, f] of [["old", kmOld], ["new", km]]) {
  const best = branches.reduce((a, b) => (f(me, a) < f(me, b) ? a : b));
  console.log(name, "nearest:", best.name, "| under 10 km:", branches.filter((b) => f(me, b) < 10).map((b) => b.name));
}
~~~

~~~text node branch.js
old 307 of 10000 bad {"lat":24.8281,"lng":31.6076} to itself = NaN, cos = 1.0000000000000002
new 0 of 10000 bad 
old nearest: far | under 10 km: []
new nearest: here | under 10 km: [ 'here' ]
~~~

[[acos]] بتقبل من -1 لـ 1 بس. الحساب المفروض يطلّع 1 بالظبط، وبسبب تقريب الأرقام العشرية طلع [[1.0000000000000002]]، فـ [[acos]] رجّعت [[NaN]]. حوالي ٣ من كل ١٠٠ نقطة، فلو جرّبت نقطة أو اتنين بإيدك هتعدّي.

والأوحش آخر سطرين: الزبون **واقف في الفرع**، والموقع بيقوله أقرب فرع على بعد مئات الكيلومترات. أي مقارنة مع [[NaN]] بترجّع [[false]] (حتى [[NaN === NaN]])، فالقديم بيخسر كل مقارنة في سكوت، ومفيش error يقولك.

التصليح: [[Math.min(1, Math.max(-1, …))]] قبل [[acos]]. نفس الفكرة قبل [[Math.sqrt]]: [[Math.max(0, …)]]. أي دالة ليها مدى مسموح، احميها من التقريب عند الحد.` },
            { lvl: 'تحدي', t: R`**رحلة CSV:** اكتب [[write(rows)]] و [[read(text)]] لملف CSV، واختبر بجداول خلاياها فيها فواصل وعلامات تنصيص وسطور جديدة. القاعدة: [[read(write(rows))]] = [[rows]]. ابدأ بقراية بـ [[split(",")]]، واطبع **أصغر** جدول بيكسرها.`, done: R`القديمة اتكسرت بأصغر مثال (خلية واحدة)، والجديدة صفر من ٥٠٠٠.`, sol: R`~~~js csv.js
const { mulberry32 } = require("./fuzz.js");

const write = (rows) => rows.map((r) => r.map((c) => (/[",\n]/.test(c) ? $__bt"$__{c.replaceAll('"', '""')}"$__bt : c)).join(",")).join("\n");
const readOld = (text) => text.split("\n").map((l) => l.split(",").map((c) => c.replace(/^"|"$/g, "").replaceAll('""', '"')));
function read(text) {
  const rows = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i], row = rows.at(-1);
    if (quoted && c === '"' && text[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) row.push("");
    else if (c === "\n" && !quoted) rows.push([""]);
    else row[row.length - 1] += c;
  }
  return rows;
}

const PARTS = ["a", "ب", " ", ",", '"', "\n", ""];
const cell = (rnd) => Array.from({ length: Math.floor(rnd() * 4) }, () => PARTS[Math.floor(rnd() * PARTS.length)]).join("");
const same = (f, rows) => JSON.stringify(f(write(rows))) === JSON.stringify(rows);

for (const [name, f] of [["old", readOld], ["new", read]]) {
  const rnd = mulberry32(2);
  let bad = 0, smallest = null;
  for (let i = 0; i < 5000; i++) {
    const width = 1 + Math.floor(rnd() * 3);
    const rows = Array.from({ length: 1 + Math.floor(rnd() * 3) }, () => Array.from({ length: width }, () => cell(rnd)));
    if (same(f, rows)) continue;
    bad++;
    if (!smallest || JSON.stringify(rows).length < JSON.stringify(smallest).length) smallest = rows;
  }
  console.log(name, $__bt$__{bad} of 5000 came back different$__bt, smallest ? $__btsmallest: $__{JSON.stringify(smallest)} → $__{JSON.stringify(f(write(smallest)))}$__bt : "");
}
~~~

~~~text node csv.js
old 3689 of 5000 came back different smallest: [[","]] → [["",""]]
new 0 of 5000 came back different 
~~~

[[PARTS]] هي سر التجربة: مش حروف عشوائية من كل حاجة، دول ٧ قطع كلهم **ليهم معنى عند CSV**. لو ولّدنا من كل الحروف، الفاصلة هتطلع نادر والتجربة هتعدّي على ألف جدول سهل.

والتصغير هنا أبسط: بدل ما نصغّر، بنحتفظ بأقصر فشل شفناه. خلية فيها فاصلة واحدة كفاية تشرح المشكلة: [[split]] مش شايف إنها جوه علامات تنصيص.

[[read]] بتمشي حرف حرف وفاكرة هي جوه تنصيص ولا لأ ([[quoted]])، و [[""]] جوه التنصيص معناها علامة واحدة. وفي الشغل استخدم مكتبة CSV جاهزة، واختبار الرحلة ده يفضل عليها زي ما هو.` },
          ],
          ref: [
            { t: "fast-check: Why Property-Based Testing?", url: "https://fast-check.dev/docs/introduction/why-property-based/" },
            { t: "MDN: NaN", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NaN" },
            { t: "MDN: Array.prototype.splice()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const run = (f, seed) => { const r = rng(seed); for (let i = 0; i < 1000; i++) { const n = Math.floor(r() * 30), size = 1 + Math.floor(r() * 10), rows = Array.from({ length: n }, (_, k) => k);
  const all = Array.from({ length: Math.ceil(n / size) }, (_, p) => f(rows, size, p)).flat(); if (all.join() !== rows.join()) return "broken at " + i; } return "ok"; };
const old = (r, s, n) => r.slice(n * s, n * s + s - 1), now = (r, s, n) => r.slice(n * s, (n + 1) * s);
console.log("same seed, same answer:", run(old, 1) === run(old, 1), "| new:", run(now, 1), "| old:", run(old, 1).slice(0, 6));
console.log("acos past 1:", Math.acos(1.0000000000000002), "| clamped:", Math.acos(Math.min(1, 1.0000000000000002)));`, expect: [R`same seed, same answer: true | new: ok | old: broken`, R`acos past 1: NaN | clamped: 0`] },
          ],
        },
        {
          cmd: "الاختبار كتب في الداتا الحقيقية",
          title: R`٢ من ٢ أول مرة، و ١ من ٢ تاني مرة، وسارة بقى اسمها «اسم تجريبي»`,
          pre: [{ to: "quality/HOME مؤقت للاختبار", why: R`نفس الغلطة بملف إعدادات على جهازك. هنا في المتصفح وعلى السيرفر` }, "web/localStorage و JWT"],
          learn: R`تاخد بصمة للداتا قبل أي حاجة ممكن تكتب، وتوقف مصدر الكتابة قبل ما تصلّح، وتطلّع اللي اتغيّر بالـ id، وتعزل الاختبارات بحيث مستحيل توصل للداتا الحقيقية.`,
          out: R`صفحة اختبارات غيّرت اسم لاعب حقيقي وضافت واحد وهمي، والبصمة كشفتها. وبعد سطر واحد في [[<head>]]: الاختبارات ٢ من ٢، والبصمة [[OK]].`,
          desc: R`تطبيق بيدير فريق كورة، وجنبه صفحة اختبارات [[tests.html]] على نفس السيرفر. أول تشغيل: كله أخضر. فتحنا التطبيق نفسه شوية، ورجعنا للاختبارات: واحد وقع. غريبة، بس مش كارثة.

الكارثة إن المدرب فتح التطبيق ولقى سارة اسمها «اسم تجريبي»، ومعاهم لاعب محدش يعرفه. الاختبارات كانت شغالة على **نفس** الـ [[localStorage]] ونفس السيرفر، والتطبيق بيحفظ أي تعديل لوحده.`,
          example: R`sha1sum db.json > before.sha1
sha1sum -c before.sha1
node diff.mjs db.good.json db.json
cp db.good.json db.json
sha1sum -c before.sha1`,
          try: R`افتح إعدادات الاختبار في أي مشروع عندك، وجاوب بسطر: لو اختبار مسح كل الصفوف دلوقتي، هيمسحها منين؟ لو الإجابة «من نفس القاعدة اللي في [[.env]]»، ابدأ بالتمرين الأول.`,
          deep: {
            why: R`اختبار بيمسح أو بيعدّل هو كود مكتوب عشان يخرّب بالقصد. الحاجة الوحيدة اللي بينه وبين العملاء هي العنوان اللي بيكتب عليه، والعنوان ده غالبًا جاي من إعداد محدش بصّله.`,
            how: R`الاختبار بيوصل للداتا الحقيقية من تلات أبواب:

- **تخزين مشترك:** [[localStorage]] مربوط بالـ origin (البروتوكول والدومين والبورت). صفحتين على نفس الـ origin = نفس الصندوق.
- **سيرفر مشترك:** أي [[fetch("/api/…")]] من صفحة الاختبار بيوصل لنفس السيرفر.
- **قاعدة مشتركة:** سيرفر على جهازك، و [[DATABASE_URL]] بتاعه بيشاور على قاعدة الإنتاج. «أنا شغّال local» مبتقولش حاجة عن الداتا.

والعزل معناه إن الباب مقفول من بره، مش إن الاختبار مؤدّب.`,
            when: R`قبل أول اختبار في المشروع. وقبل ما تشغّل اختبارات مشروع مش بتاعك: بص على العنوان الأول. ولو مضطر تجرّب على الإنتاج، التمرين التالت.`,
            mistakes: R`تعتمد على تنضيف في آخر الاختبار: لو وقع في النص مفيش تنضيف. تستعيد النسخة والصفحة المخرّبة لسه مفتوحة، فتكتب فوقها تاني. تعزل بـ [[import]] في أول ملف الاختبار: الـ modules التانية ممكن تكون اشتغلت قبله. تنسى [[sendBeacon]]. وتقول «عدّى أول مرة يبقى سليم»: أول مرة كان البروفايل فاضي.`
          },
          teach: R`## المعمل

سيرفر صغير بيقدّم الملفات، وبيقرا ويكتب [[db.json]]:

~~~js server.mjs
import http from "node:http";
import fs from "node:fs";

const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
http.createServer(async (req, res) => {
  if (req.url === "/api/state" && req.method === "POST") {
    let body = "";
    for await (const part of req) body += part;
    fs.writeFileSync("db.json", JSON.stringify(JSON.parse(body), null, 1));
    return res.writeHead(204).end();
  }
  const file = req.url === "/api/state" ? "db.json" : "." + (req.url === "/" ? "/app.html" : req.url);
  if (!fs.existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[file.slice(file.lastIndexOf("."))] ?? "application/json" });
  res.end(fs.readFileSync(file));
}).listen(4600, "127.0.0.1", () => console.log("http://127.0.0.1:4600"));
~~~

~~~js players.js (الكود المشترك بين التطبيق والاختبارات)
const SEED = [{ id: 1, name: "لاعب ١", goals: 0 }, { id: 2, name: "لاعب ٢", goals: 0 }];

export const all = () => JSON.parse(localStorage.getItem("players")) ?? SEED;

function save(list) {
  localStorage.setItem("players", JSON.stringify(list));
  if (localStorage.getItem("synced")) fetch("/api/state", { method: "POST", body: JSON.stringify(list) });
}
export async function loadFromServer() {
  localStorage.setItem("players", await (await fetch("/api/state")).text());
  localStorage.setItem("synced", "yes");
}
export function rename(id, name) {
  save(all().map((p) => (p.id === id ? { ...p, name } : p)));
}
export function add(name) {
  save([...all(), { id: Math.max(...all().map((p) => p.id)) + 1, name, goals: 0 }]);
}
~~~

- [[SEED]] لاعبين وهميين لو مفيش أي داتا.
- [[save]] بتكتب في المتصفح، ولو التطبيق كان خد الداتا من السيرفر قبل كده ([[synced]]) بتبعتها للسيرفر كمان. ده الحفظ التلقائي.

~~~html app.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>فريق الحي</title></head>
<body>
<h1>فريق الحي</h1>
<ul></ul>
<script type="module">
import { loadFromServer, all } from "./players.js";
await loadFromServer();
document.querySelector("ul").innerHTML = all().map((p) => $__bt<li>$__{p.name}: $__{p.goals}</li>$__bt).join("");
</script>
</body>
</html>
~~~

~~~html tests.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>اختبارات</title></head>
<body>
<pre></pre>
<script type="module" src="./tests.js"></script>
</body>
</html>
~~~

~~~js tests.js
import { all, rename, add } from "./players.js";

const tests = {
  "rename changes the name": () => { rename(1, "اسم تجريبي"); return all()[0].name === "اسم تجريبي"; },
  "add makes three players": () => { add("لاعب جديد"); return all().length === 3; },
};
const lines = Object.entries(tests).map(([name, run]) => $__bt$__{run() ? "ok    " : "FAILED"} $__{name}$__bt);
document.querySelector("pre").textContent = lines.join("\n");
~~~

وسكربت بيفتح الصفحات ورا بعض في نفس البروفايل، زي حد قاعد على المتصفح:

~~~js visit.mjs
// node visit.mjs <profile folder> <page> [<page>…]: open pages one after the other in one browser profile
import { chromium } from "@playwright/test";

const [profile, ...pages] = process.argv.slice(2);
const context = await chromium.launchPersistentContext(profile, { channel: "chrome" });
for (const name of pages) {
  const page = await context.newPage();
  page.on("pageerror", (e) => console.log("  page error:", e.message));
  await page.goto($__bthttp://127.0.0.1:4600/$__{name}$__bt, { waitUntil: "networkidle" });
  console.log($__bt$__{name}:$__bt);
  console.log((await page.locator("pre, ul").innerText()).replace(/^/gm, "  "));
  await page.close();
}
await context.close();
~~~

والداتا الحقيقية ٣ لاعبين، ومنها نسخة في [[db.good.json]]:

~~~json db.json
[
 { "id": 1, "name": "سارة", "goals": 7 },
 { "id": 2, "name": "كريم", "goals": 4 },
 { "id": 3, "name": "نور", "goals": 9 }
]
~~~

شغّل [[node server.mjs]] في ترمنال لوحده وسيبه، والباقي كله في ترمنال تاني.

---

## العرض: نفس الاختبارات، ناتجين

البصمة **الأول**، قبل ما نشغّل أي حاجة:

~~~bash
sha1sum db.json > before.sha1
~~~

[[sha1sum]] بيحسب ٤٠ حرف من محتوى الملف، وتغيير حرف واحد بيغيّرهم كلهم. و [[sha1sum -c]] بيحسب تاني ويقارن.

~~~text أول مرة: node visit.mjs prof tests.html
tests.html:
  ok     rename changes the name
  ok     add makes three players
db.json: OK
~~~

~~~text بعد ما حد فتح التطبيق: node visit.mjs prof app.html tests.html
app.html:
  سارة: 7
  كريم: 4
  نور: 9
tests.html:
  ok     rename changes the name
  FAILED add makes three players
db.json: FAILED
sha1sum: WARNING: 1 computed checksum did NOT match
~~~

الاختبار الواقع هو اللي شد العين، والخبر الحقيقي في السطر اللي تحته: **الملف اتغيّر**.

---

## الترتيب مهم

**١. وقّف الكتابة.** اقفل كل صفحة ممكن تكتب، قبل ما تلمس الملف. لو استعدت النسخة والصفحة لسه مفتوحة، أول تعديل فيها هيبعت الداتا البايظة تاني. وفي تطبيقات بتحفظ وهي بتتقفل ([[beforeunload]] أو [[sendBeacon]])، القفل نفسه كتابة: اقطع السيرفر الأول.

**٢. خد نسخة من الملف البايظ.** ده الدليل الوحيد على اللي حصل.

**٣. إيه اللي اتغيّر بالظبط؟** مقارنة بالـ id، مش بالعين:

~~~js diff.mjs
import fs from "node:fs";

const read = (file) => new Map(JSON.parse(fs.readFileSync(file, "utf8")).map((p) => [p.id, p]));
const [before, after] = process.argv.slice(2).map(read);

for (const [id, p] of after) if (!before.has(id)) console.log($__bt+ $__{id} $__{JSON.stringify(p)}$__bt);
for (const [id, p] of before) {
  if (!after.has(id)) { console.log($__bt- $__{id} $__{JSON.stringify(p)}$__bt); continue; }
  for (const key of Object.keys(p)) if (p[key] !== after.get(id)[key]) console.log($__bt~ $__{id} $__{key}: $__{p[key]} -> $__{after.get(id)[key]}$__bt);
}
~~~

~~~text node diff.mjs db.good.json db.json
+ 4 {"id":4,"name":"لاعب جديد","goals":0}
~ 1 name: سارة -> اسم تجريبي
~~~

مفيش لاعب اتمسح، وواحد زاد، وواحد اتغيّر اسمه. و «اسم تجريبي» و «لاعب جديد» مكتوبين بالحرف في [[tests.js]]: ده دليل، مش تخمين. ولو مستخدم كان عدّل حاجة بجد في نفس الوقت، كنا هنشوفها هنا ومنضيّعهاش بالاستعادة.

**٤. استعد وقارن البصمة:** [[cp db.good.json db.json]]، وبعدها [[sha1sum -c]] لازم يقول [[OK]].

## وليه أول مرة عدّت؟

البروفايل كان فاضي: مفيش [[players]] ولا [[synced]]. فالاختبارات اشتغلت على [[SEED]] (اتنين، وواحد جديد = تلاتة)، ومبعتتش حاجة. لما حد فتح التطبيق، الصندوق اتملى بالداتا الحقيقية، فبقوا أربعة، والحفظ التلقائي اشتغل.

يعني الاختبار كان محتاج صندوق فاضي ومقالش. ونفس السبب عمل الاتنين: الفشل والتخريب.

---

## العزل

~~~js isolate.js
// a classic script, first in <head>: it runs before any module, so no test can reach the real storage or server
const memory = new Map();
Object.defineProperty(window, "localStorage", {
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => { memory.set(key, String(value)); },
    removeItem: (key) => { memory.delete(key); },
    clear: () => memory.clear(),
  },
});
window.fetch = (url) => { throw new Error($__bta test tried to reach the network: $__{url}$__bt); };
navigator.sendBeacon = window.fetch;
~~~

~~~html tests.html (السطر اللي زاد)
<head><script src="./isolate.js"></script><meta charset="utf-8">…
~~~

- [[Object.defineProperty(window, "localStorage", …)]]: [[window.localStorage = x]] عادي مبيغيّرهوش لأنه getter، فبنعرّفه من جديد. والجديد [[Map]] في الذاكرة بتموت مع الصفحة.
- **script عادي مش module:** الـ modules بتستنى الصفحة كلها، والعادي بيتنفّذ في مكانه. فده مضمون إنه الأول.
- [[fetch]] بيرمي error بدل ما يرد برد فاضي: لو اختبار محتاج رد من السيرفر، لازم حد يكتبله واحد بإيده. الرد الفاضي كان هيخبّي طلبات محدش واخد باله منها.

([[tests-safe.html]] هي [[tests.html]] بعد السطر الجديد، سبناهم الاتنين عشان نقارن.)

~~~text node visit.mjs prof app.html tests-safe.html app.html
app.html:
  سارة: 7
  كريم: 4
  نور: 9
tests-safe.html:
  ok     rename changes the name
  ok     add makes three players
app.html:
  سارة: 7
  كريم: 4
  نور: 9
db.json: OK
~~~

نفس البروفايل المليان، ونفس الاختبارات: ٢ من ٢ والبصمة سليمة.

**الملف ده بيقفل اللي التطبيق ده بيستخدمه بس.** لو تطبيقك بيخزّن في [[sessionStorage]] أو [[indexedDB]] أو cookies، أو بيبعت بـ [[XMLHttpRequest]] أو [[WebSocket]]، كل واحد فيهم باب لوحده محتاج يتقفل بنفس الطريقة. ولما الأبواب تكتر، الأسلم سيرفر وداتا تانيين خالص للاختبارات، مش قايمة أبواب بتنسى منها واحد.

**بدايل مرفوضة:**

| الاقتراح | ليه لأ |
|---|---|
| الاختبار ينضّف وراه | لو وقع في النص مفيش تنضيف، والحفظ التلقائي سبقك |
| [[localStorage.clear()]] في الأول | بيمسح شغل اللي قاعد على المتصفح |
| بورت تاني للاختبارات | بيعزل [[localStorage]] بس. لو السيرفر بيكتب في نفس [[db.json]] رجعنا لنفس النقطة |

## ميرجعش تاني

البصمة دخلت في سكربت الاختبار نفسه: خدها قبل، وقارنها بعد، ولو اتغيّرت الاختبار واقع حتى لو كله أخضر. درس «HOME مؤقت للاختبار» فيه السكربت ده كامل ([[guard.sh]]).`,
          lines: [
            R`بصمة الداتا وهي سليمة. دي أول حاجة، قبل أي تشغيل.`,
            R`اتغيّرت؟ [[OK]] أو [[FAILED]]، وكود الخروج 1 لو اتغيّرت، فتنفع في سكربت.`,
            R`إيه اللي اتغيّر بالظبط، بالـ id: [[+]] زاد، و [[-]] اتمسح، و [[~]] اتعدّل.`,
            R`رجّع النسخة السليمة، بعد ما وقّفت اللي بيكتب.`,
            R`البصمة رجعت زي الأول بالحرف. ده التأكيد، مش «شكلها رجعت».`,
          ],
          sol: R`الإجابة الشائعة: [[jest]] أو [[vitest]] بيقرا نفس [[.env]] بتاع التطوير، والتطوير بيشاور على قاعدة مشتركة. الحل ملف [[.env.test]] لوحده، وحارس بيرفض أي حاجة مش محلية.

اتشغّل على Node 24.22 و Playwright 1.66.1 و Chrome، و [[sha1sum]] من Git Bash. في PowerShell: [[Get-FileHash db.json -Algorithm SHA1]].`,
          practice: [
            { lvl: 'تطبيق', t: R`**حارس العنوان:** [[labDatabase()]] بترجّع عنوان قاعدة الاختبار، وبترفض: لو [[TEST_DATABASE_URL]] مش موجود (وميرجعش لـ [[DATABASE_URL]])، أو الجهاز مش محلي، أو اسم القاعدة مش آخره [[_test]]. جرّب ٤ حالات.`, done: R`٣ مرفوضين كل واحد بسببه، وواحد بس عدّى. والرسايل مفيهاش باسورد.`, sol: R`~~~js lab-db.js
const LOCAL = new Set(["localhost", "127.0.0.1", "[::1]", "db"]);

function labDatabase(env = process.env) {
  if (!env.TEST_DATABASE_URL) throw new Error("TEST_DATABASE_URL is not set (DATABASE_URL is never used by tests)");
  const url = new URL(env.TEST_DATABASE_URL);
  const name = url.pathname.slice(1);
  if (!LOCAL.has(url.hostname)) throw new Error($__btrefusing to test on $__{url.hostname}: not a local host$__bt);
  if (!name.endsWith("_test")) throw new Error($__btrefusing to test on "$__{name}": the name must end with _test$__bt);
  return url.href;
}
module.exports = { labDatabase };

if (require.main === module) {
  const tries = [
    { DATABASE_URL: "postgres://app:x@db.shop.example/shop" },
    { TEST_DATABASE_URL: "postgres://app:x@db.shop.example/shop_test" },
    { TEST_DATABASE_URL: "postgres://app:x@localhost:5432/shop" },
    { TEST_DATABASE_URL: "postgres://app:x@localhost:5432/shop_test" },
  ];
  for (const env of tries) {
    try { console.log("ok     ", new URL(labDatabase(env)).pathname); }
    catch (e) { console.log("refused", e.message); }
  }
}
~~~

~~~text node lab-db.js
refused TEST_DATABASE_URL is not set (DATABASE_URL is never used by tests)
refused refusing to test on db.shop.example: not a local host
refused refusing to test on "shop": the name must end with _test
ok      /shop_test
~~~

- **مفيش رجوع لـ [[DATABASE_URL]]:** [[TEST_DATABASE_URL ?? DATABASE_URL]] شكلها مريحة، وهي بالظبط الباب المفتوح. يوم ما المتغير ينقص، الاختبارات هتشتغل على الإنتاج في سكوت.
- **شرطين مش واحد:** التالتة على [[localhost]] ومرفوضة، لأن فيها قاعدة التطوير اللي انت شغّال عليها.
- الرسالة فيها اسم الجهاز بس، مش العنوان كله، لأن العنوان جواه الباسورد وهيبان في لوج الـ CI.
- [["db"]] اسم الخدمة في docker compose. زوّد عليه أسامي شبكتك انت، ومتشيلش القايمة.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زميلك عزل الاختبارات بـ [[import]] بدل الـ [[<script>]] العادي. أول سطرين في [[tests.js]]: [[import { all } from "./players.js";]] وبعده [[import "./isolate.js";]]. و [[players.js]] بقى فيه سطر برّه أي دالة: [[const saved = localStorage.getItem("players");]]. [[saved]] هتبقى إيه؟ وإيه الحل اللي مبيتأثرش بالترتيب؟`, done: R`عرفت مين بيتنفّذ الأول، والحل مش «رتّب الـ imports».`, sol: R`[[saved]] هتبقى **الداتا الحقيقية**. الـ [[import]] بيتنفّذ كل ملف كامل بالترتيب، قبل أول سطر في الملف اللي بينده. فـ [[players.js]] قرا من الصندوق الحقيقي قبل ما [[isolate.js]] يبدّله.

(جرّبناها في Chrome: [[saved]] طلعت الداتا الحقيقية، و [[localStorage]] بعدها على طول كانت فاضية.)

ترتيب الـ imports يصلّحها النهارده، وأول formatter بيرتّبهم أبجدي ([[isolate]] قبل [[players]] بالصدفة!) أو ملف جديد اسمه [[api.js]] هيكسرها من غير ما حد يحس.

الحل اللي مبيتأثرش: [[<script src="./isolate.js"></script>]] عادي في أول [[<head>]]. أي [[type="module"]] في الصفحة بيستنى لحد ما الـ HTML يتقري كله، فالعادي سابقه دايمًا. وفي Playwright نفس الفكرة اسمها [[page.addInitScript]]، وفي Vitest [[setupFiles]].` },
            { lvl: 'تحدي', t: R`**مضطر تجرّب على الإنتاج** (بوابة دفع مبتشتغلش غير هناك). اكتب خطوات التنضيف وجرّبها على قاعدة صغيرة: users، و orders بتتمسح مع صاحبها، و audit مش مربوط بحد. عدّ الصفوف قبل وبعد، والمسح يقف لو طابق أكتر من صف.`, done: R`العدد بعد التنضيف زي قبله في **كل** الجداول، وشفت الجدول اللي الـ cascade نسيه.`, sol: R`~~~js clean.js
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");
db.exec($__bt
  PRAGMA foreign_keys = ON;
  CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE);
  CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE, total INTEGER);
  CREATE TABLE audit (id INTEGER PRIMARY KEY, email TEXT, action TEXT);
  INSERT INTO users VALUES (1, 'sara@example.com');
  INSERT INTO orders VALUES (1, 1, 300);
  INSERT INTO audit VALUES (1, 'sara@example.com', 'order');
$__bt);
const count = () => Object.fromEntries(["users", "orders", "audit"].map((t) => [t, db.prepare($__btSELECT count(*) n FROM $__{t}$__bt).get().n]));

const before = count();
console.log("before:      ", before);
const RUN = "test-20270110-a@example.com";
db.prepare("INSERT INTO users (id, email) VALUES (2, ?)").run(RUN);
db.exec("INSERT INTO orders (user_id, total) VALUES (2, 50)");
db.prepare("INSERT INTO audit (email, action) VALUES (?, 'order')").run(RUN);
console.log("after a test:", count());

db.exec("BEGIN");
const gone = db.prepare("DELETE FROM users WHERE email = ?").run(RUN).changes;
if (gone !== 1) { db.exec("ROLLBACK"); throw new Error($__btexpected to delete 1 user, matched $__{gone}$__bt); }
db.exec("COMMIT");
console.log("deleted user:", count());
db.prepare("DELETE FROM audit WHERE email = ?").run(RUN);
const after = count();
console.log("deleted all: ", after, JSON.stringify(after) === JSON.stringify(before) ? "same as before" : "LEFTOVERS");
~~~

~~~text node clean.js
before:       { users: 1, orders: 1, audit: 1 }
after a test: { users: 2, orders: 2, audit: 2 }
deleted user: { users: 1, orders: 1, audit: 2 }
deleted all:  { users: 1, orders: 1, audit: 1 } same as before
~~~

القواعد:

1. **عدّ الأول.** من غير الأرقام دي «نضّفت» كلمة.
2. **اسم مميّز لكل تشغيلة:** [[test-<تاريخ>-<حرف>@example.com]]. تعرف تمسحه بالمساواة، مش بـ [[LIKE '%test%']] اللي ممكن يطابق عميل اسمه [[testa]].
3. **مسح جوه transaction وبعدد متوقع:** لو طابق ٠ أو ٢، [[ROLLBACK]] ووقف.
4. **الـ cascade بيمسح المربوط بس.** صف الـ audit فضل بعد مسح المستخدم، والعدّ هو اللي كشفه.
5. **الملفات المرفوعة قبل الحساب:** لو المسح بيتم بصلاحية الحساب نفسه، بعد ما الحساب يروح محدش هيعرف يمسحها.
6. **أي حاجة بتظهر للناس تبدأ مسودة.** عنصر تجريبي منشور على الموقع الحقيقي حد هيشوفه في الدقيقة دي.

والأحسن من ده كله: فرع أو نسخة من القاعدة للتجارب.` },
          ],
          ref: [
            { t: "MDN: Window.localStorage", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" },
            { t: "MDN: script element (classic, defer, module)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script" },
            { t: "sha1sum(1)", url: "https://man7.org/linux/man-pages/man1/sha1sum.1.html" },
            { t: "Playwright: page.addInitScript", url: "https://playwright.dev/docs/api/class-page" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`printf '[{"id":1,"name":"Sara"},{"id":2,"name":"Karim"}]' > db.json; cp db.json good.json
sha1sum db.json > before.sha1; sha1sum -c before.sha1
printf '[{"id":1,"name":"test name"},{"id":2,"name":"Karim"},{"id":3,"name":"new"}]' > db.json
sha1sum -c before.sha1 2>/dev/null; echo "changed: exit $?"
node -e 'const r=(f)=>new Map(JSON.parse(require("fs").readFileSync(f,"utf8")).map((p)=>[p.id,p.name]));const a=r("good.json"),b=r("db.json");for(const [i,n] of b)if(a.get(i)!==n)console.log(a.has(i)?"~":"+",i,a.get(i)??"",n)'
cp good.json db.json; sha1sum -c before.sha1`, expect: [R`db.json: OK`, R`changed: exit 1`, R`~ 1 Sara test name`, R`+ 3  new`] },
          ],
        },
        {
          cmd: "dry-run بيقرا الحقيقي",
          title: "وضع التجربة منع الضغطات، ولسه بيقرا الشاشة والحافظة والملفات بتوع الجهاز الحقيقي",
          desc: R`أداة بتتحكم في جهاز: بتاخد صورة الشاشة، وتقرا الحافظة، وتعرض الملفات، وتدوس. عملنا [[dry-run]] عشان نختبرها من غير ضرر، وفعلًا مفيش ولا ضغطة حصلت. بعدها فتحنا ناتج الاختبار ولقينا فيه **أسامي الشبابيك المفتوحة ومحتوى الحافظة الحقيقي**.

الشرط كان على **الكتابة** بس. والقراية افتكرناها آمنة لأنها «مبتغيّرش حاجة». بس اللي اتقرا بيروح في لوج، وصورة، وتقرير، وشاشة حد تاني.

القاعدة: في وضع التجربة **المصدر كله وهمي**، مش الأفعال بس. واختبار بيثبت إن الجهاز الحقيقي متلمسش.`,
          example: R`export function device(mode) {
  if (mode === 'real') return real;
  if (mode === 'dry') return fake;
  throw new Error($__btmode must be "real" or "dry", got "$__{mode}"$__bt);
}`,
          lines: [
            R`مكان **واحد** بيختار الجهاز. باقي البرنامج مبيعرفش هو في أنهي وضع.`,
            R`الحقيقي لازم يتطلب بالاسم.`,
            R`التجربة بترجّع جهاز تاني خالص، مش الحقيقي ومتشال منه حاجات.`,
            R`أي قيمة تانية (ناسي المتغير، أو [[Dry]]) بتوقف البرنامج. مفيش «افتراضي» ممكن يطلع الحقيقي.`,
            R`قفلة الدالة. مفيش طريق رابع.`,
          ],
          try: R`دوّر في مشروع عندك: [[grep -rnE "dry.?run|isTest|NODE_ENV" src]]. كل نتيجة جوه [[if]] حوالين كتابة، اسأل: والقراية اللي فوقها؟`,
          pre: [{ to: "quality/الاختبار كتب في الداتا الحقيقية", why: R`الناحية التانية: هناك اختبار **كتب**، وهنا اختبار **قرا**` }, { to: "quality/0 نتيجة مش دليل", why: R`ليه بنكسر الاختبار بإيدنا الأول` }],
          teach: R`## ١. المعمل

كل البيانات هنا مخترعة، والجهاز «الحقيقي» نفسه تمثيل: دوال بتسجّل إنها اتلمست. الفولدرات:

~~~bash
mkdir -p real-home lab-files
echo 'salary 9000' > real-home/private.txt
echo 'hello from the lab' > lab-files/note.txt
~~~

~~~js real.mjs
// الجهاز الحقيقي. كل دالة بتسجّل إنها اتلمست، عشان الاختبار يشوفها
import { readdirSync } from 'node:fs';
export const touched = [];
export const real = {
  screen() { touched.push('screen'); return ['-f', 'gdigrab', '-i', 'desktop']; },
  clipboard() { touched.push('clipboard'); return 'my bank code'; },
  windows() { touched.push('windows'); return ['Bank - Chrome', 'Chat with Mona']; },
  files() { touched.push('files'); return readdirSync('real-home'); },
  click(x, y) { touched.push('click'); return $__btclicked $__{x},$__{y}$__bt; },
};
~~~

~~~js fake.mjs
import { readdirSync } from 'node:fs';
export const fake = {
  screen: () => ['-f', 'lavfi', '-i', 'testsrc2=size=1280x720:rate=30'],
  clipboard: () => 'lab clipboard',
  windows: () => ['Lab window 1', 'Lab window 2'],
  files: () => readdirSync('lab-files'),
  click: (x, y) => $__btwould click $__{x},$__{y}$__bt,
};
~~~

~~~js agent.mjs
import { real } from './real.mjs';
import { fake } from './fake.mjs';

// قبل: الشرط جوه الضغطة بس
export const halfDry = (dry) => ({ ...real, click: dry ? fake.click : real.click });

// بعد: المصدر كله بيتختار مرة واحدة، ومفيش خلط
export function device(mode) {
  if (mode === 'real') return real;
  if (mode === 'dry') return fake;
  throw new Error($__btmode must be "real" or "dry", got "$__{mode}"$__bt);
}

export const session = (d) => ({
  screen: d.screen().join(' '), clipboard: d.clipboard(), windows: d.windows(), files: d.files(), click: d.click(40, 20),
});
~~~

~~~js show.mjs
import { halfDry, device, session } from './agent.mjs';
import { touched } from './real.mjs';
console.log('half', session(halfDry(true)), 'touched:', touched.splice(0));
console.log('full', session(device('dry')), 'touched:', touched);
~~~

~~~text node show.mjs
half {
  screen: '-f gdigrab -i desktop',
  clipboard: 'my bank code',
  windows: [ 'Bank - Chrome', 'Chat with Mona' ],
  files: [ 'private.txt' ],
  click: 'would click 40,20'
} touched: [ 'screen', 'clipboard', 'windows', 'files' ]
full {
  screen: '-f lavfi -i testsrc2=size=1280x720:rate=30',
  clipboard: 'lab clipboard',
  windows: [ 'Lab window 1', 'Lab window 2' ],
  files: [ 'note.txt' ],
  click: 'would click 40,20'
} touched: []
~~~

[[click]] في الاتنين [[would click]]. لو بصّيت على السطر ده بس، هتقول الوضعين زي بعض.

---

## ٢. إزاي عرفنا، وليه بالترتيب ده

1. **افتح الناتج نفسه** (اللوج، والصور، والتقرير) واقراه كأنك حد غريب. الاختبار الأخضر مبيقولش إيه اللي اتكتب جواه.
2. **اعمل قايمة بكل نقطة تماس مع الجهاز**، قراية وكتابة: شاشة، وحافظة، وشبابيك، وملفات، ولوحة مفاتيح، وشبكة، ومتغيرات بيئة.
3. **قدام كل واحدة:** في وضع التجربة بترجّع إيه؟ أربعة من خمسة رجّعوا الحقيقي.
4. **السبب:** [[{ ...real, click: fake.click }]]. القايمة بدأت من الحقيقي وشالت اللي افتكرناه خطر. أي حاجة تتنسي أو تتزوّد بعدين بتطلع **حقيقية**.

الاتجاه هو المشكلة: ابدأ من الوهمي، مش من الحقيقي.

---

## ٣. الحل: جهاز وهمي كامل

| القراية | البديل الوهمي |
|---|---|
| شاشة | [[ffmpeg -f lavfi -i testsrc2]]: فيديو متولّد، متحرّك، وعليه عدّاد، فتعرف إن البث ماشي |
| الحافظة | متغيّر في الذاكرة بنص ثابت |
| الشبابيك | قايمة ثابتة مكتوبة في الكود |
| الملفات | فولدر معمل بتعمله إنت |

ونتأكد إن مصدر الشاشة الوهمي بيطلّع صورة فعلًا:

~~~bash
ffmpeg -nostdin -hide_banner -loglevel error -y -f lavfi -i testsrc2=size=1280x720:rate=30 -frames:v 1 frame.png
~~~

وفايدة زيادة: بيانات ثابتة = اختبار بيطلّع نفس الناتج على أي جهاز وفي CI من غير شاشة.

---

## ٤. اختبار يمسك الغلطة

~~~js agent.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { device, session } from './agent.mjs';
import { real, touched } from './real.mjs';
import { fake } from './fake.mjs';

test('dry mode never touches the real device', () => {
  touched.length = 0;
  session(device('dry'));
  assert.deepEqual(touched, []);
});
test('every real function has a fake one', () => {
  assert.deepEqual(Object.keys(fake).sort(), Object.keys(real).sort());
});
test('a missing or misspelled mode stops the program', () => {
  for (const mode of [undefined, '', 'Dry', 'true']) assert.throws(() => device(mode), /mode must be/);
});
~~~

~~~text node --test --test-reporter=spec agent.test.mjs
✔ dry mode never touches the real device (2.1119ms)
✔ every real function has a fake one (0.538ms)
✔ a missing or misspelled mode stops the program (0.6336ms)
~~~

أخضر مش كفاية. جرّبه على النسخة القديمة [[halfDry(true)]] ولازم يقع:

~~~text
✖ dry mode never touches the real device (3.2708ms)
  + actual - expected
  + [
  +   'screen',
  +   'clipboard',
  +   'windows',
  +   'files'
  + ]
  - []
~~~

والرسالة بتقول بالاسم إيه اللي اتلمس.

| البديل | ليه لأ |
|---|---|
| [[if (dry)]] جوه كل دالة | دالة جديدة من غير الشرط = تسريب، ومحدش هياخد باله |
| تمسح الحساس من اللوج بعدين | لازم تتوقع شكل كل حاجة حساسة، والصورة مبتتمسحش بـ regex |
| «هقفل الشبابيك قبل ما أجرّب» | معتمد على إنك تفتكر كل مرة |
| جهاز وهمي (VM) منفصل | أقوى عزل، وكويس فوق ده. بس أبطأ، ومش كل اللي في الفريق هيشغّله |

---

## ٥. حصل خلاص؟

1. وقّف التشغيل، واعرف الناتج راح فين: ملف محلي، ولا CI، ولا اتبعت لحد؟
2. امسح النسخ اللي تقدر توصلها (artifacts ولوجات).
3. أي سر ظهر (باسورد، كود، توكن) **اعتبره اتسرّب وغيّره**. المسح مش بيرجّعه سر.
4. لو البيانات بتاعة حد تاني، قوله.

## الخلاصة

| السؤال | الإجابة الصح |
|---|---|
| dry-run بيمنع إيه؟ | أي لمس للحقيقي: قراية وكتابة |
| بتبدأ منين؟ | من الوهمي وتطلب الحقيقي بالاسم |
| المتغير ناقص؟ | البرنامج يقف |
| إزاي تتأكد؟ | اختبار بيعدّ اللمسات، ووقع على النسخة الغلط |`,
          deep: {
            why: R`ناتج الاختبار بيتشارك أكتر من البرنامج نفسه: بيتلزق في issue، وبيترفع artifact في CI، وبيتبعت سكرين شوت. فبيانات حقيقية في وضع التجربة بتوصل لناس أكتر من وضع التشغيل العادي.`,
            how: R`كلمة dry-run جاية من أدوات زي [[rsync --dry-run]]: بتقرا فعلًا وتقول كانت هتعمل إيه، وده مقصود هناك لأن القراية هي الفايدة. الغلط إننا ننقل نفس المعنى لأداة شغلها **هو** القراية. الحل اسمه المعروف fake أو test double: كائن بنفس الشكل بالظبط، وباقي الكود مبيفرّقش. و [[Object.keys]] في الاختبار بيضمن إن الشكلين فاضلين زي بعض.`,
            when: R`أي أداة بتلمس بيانات ناس: تحكم عن بعد، ونسخ احتياطي، وسكربت على قاعدة إنتاج، وإضافة متصفح. ولو أداتك من نوع [[rsync]]، سمّي الوضع باسمه: [[--dry-run]] للي بيقرا الحقيقي، و [[--demo]] للي كله وهمي، واكتب الفرق في [[--help]].`,
            mistakes: R`تعتبر القراية من غير أثر. وتخلّي القيمة الافتراضية [[real]]. وتستخدم نسخة من بيانات عملاء حقيقية كـ «بيانات تجربة». وتكتب اختبار بيتأكد إن مفيش ضغطات ومبيسألش عن القراية. وتنسى رسايل الخطأ: مسار فيه اسم المستخدم بيتطبع في كل stack trace.`,
          },
          sol: R`اتشغّل بـ Node 24.22 و ffmpeg 9.0.2 على ويندوز 11. مفيش ولا شاشة ولا حافظة حقيقية اتقرت: [[real.mjs]] تمثيل، و [[gdigrab]] نص بيتطبع ومتشغّلش.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا ولقّط:** أداة بتبعت تقرير يومي للعملاء. في وضع التجربة أنهي سطر بيسرّب؟

~~~js
const rows = await db.query('select name, phone, total from orders');
console.log(rows[0]);
if (!dry) await mailer.send(rows);
console.log('would send to', rows.map((r) => r.phone));
~~~`, done: R`لقيت التلات سطور، مش سطر واحد.`, sol: R`~~~text الإجابة
السطر ١  بيقرا عملاء حقيقيين في وضع التجربة. ده الأصل
السطر ٢  بيطبع اسم ورقم أول عميل في اللوج
السطر ٤  «would send» بتطبع كل الأرقام
~~~

- السطر الوحيد السليم هو اللي عليه [[if]].
- الحل: [[db]] و [[mailer]] ييجوا من [[device(mode)]]، وفي التجربة [[db]] فيها تلات صفوف مخترعة.
- رسايل [[would …]] بالذات بتسرّب كتير، لأنها اتكتبت «عشان نشوف».` },
            { lvl: 'تطبيق', t: R`**حد زوّد ميزة:** دالة [[notifications()]] في [[real.mjs]] بس، ونسي الوهمي. شغّل الاختبارات من غير ما تغيّر فيها حاجة. مين هيمسكها؟`, done: R`اختبار every real function has a fake one وقع وقال notifications بالاسم.`, sol: R`~~~js real.mjs (السطر اللي زاد)
  notifications() { touched.push('notifications'); return ['Mona: call me']; },
~~~

~~~text الناتج
✔ dry mode never touches the real device (1.7445ms)
✖ every real function has a fake one (1.3335ms)
✔ a missing or misspelled mode stops the program (0.4936ms)

    [
      'click',
      'clipboard',
      'files',
  -   'notifications',
      'screen',
      'windows'
    ]
~~~

- الاختبار الأول **عدّى**، لأن [[session]] لسه مبتناديش الدالة الجديدة. من غير التاني كنت هتفتكر إنك مغطّي.
- لو حد نادى [[notifications]] في التجربة قبل ما يضيفها للوهمي، البرنامج هيقع بـ [[is not a function]]. وقعة أحسن من رسالة حقيقية في اللوج.` },
            { lvl: 'تطبيق', t: R`**اثبت إن الاختبار بيمسك:** شغّل نفس الملف على [[halfDry(true)]] بدل [[device('dry')]]، من غير ما تعدّل الأصلي.`, done: R`اختبار واحد وقع من تلاتة، وقال الأربع قرايات بالاسم.`, sol: R`~~~bash
sed "s/device('dry')/halfDry(true)/; s/import { device, session }/import { device, halfDry, session }/" agent.test.mjs > half.test.mjs
node --test --test-reporter=spec half.test.mjs
~~~

~~~text الناتج (أهم السطور)
✖ dry mode never touches the real device (3.2708ms)
ℹ pass 2
ℹ fail 1
~~~

- [[sed]] من غير [[-i]] بيكتب نسخة جديدة، والأصلي زي ما هو. امسح [[half.test.mjs]] بعدها، وإلا هيقع في CI.
- اختبار عمره ما وقع قدامك، متعرفش بيمسك إيه.` },
          ],
          ref: [
            { t: "ffmpeg: testsrc2 (مصادر وهمية)", url: "https://ffmpeg.org/ffmpeg-filters.html" },
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "Martin Fowler: TestDouble", url: "https://martinfowler.com/bliki/TestDouble.html" },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const touched = [];
const real = { clipboard() { touched.push("clipboard"); return "real"; }, click() { touched.push("click"); return "clicked"; } };
const fake = { clipboard: () => "lab", click: () => "would click" };
const half = { ...real, click: fake.click };
console.log(half.clipboard(), half.click(), "touched", touched.splice(0).join());
console.log(fake.clipboard(), fake.click(), "touched", touched.length);`, expect: [R`real would click touched clipboard`, R`lab would click touched 0`] },
          ],
        }
      ]
    },
]);
