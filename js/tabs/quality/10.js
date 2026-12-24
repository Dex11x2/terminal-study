// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "أخضر مش معناه شغّال",
      l: 3,
      n: "أداة قالت صفر وهي مشافتش الداتا، وحفظ نجح والشغل ضاع، وضغطة من الكود بتعدّي وضغطة الإيد بتقع",
      goal: [R`لما كل حاجة تبقى خضرا، تعرف تثبت إن الأخضر ده معناه إيه: اتنفّذ؟ وسأل السؤال اللي المستخدم بيسأله؟ وبالطريقة اللي المستخدم بيعملها؟`],
      projects: [
        { lvl: 'صغير', t: R`[[atleast.mjs]]: أي أمر فحص لازم يقول شاف كام`, what: R`غلاف تحطه قدام أي أمر فحص في المشروع (lint، أو اختبارات، أو سكربت بتاعك). بيشغّل الأمر، ويدوّر في ناتجه على عدد اللي اتفحص، ويقع لو العدد ناقص أو مش موجود. من درس «0 نتيجة مش دليل».`, done: R`٥ من ٥ عدّى بـ 0، وفحص على نص الملفات وقع بـ 3، وأداة مبتقولش عددها وقعت بـ 3، و [[node --test]] على فولدر غلط وقع بعد ما كان أخضر.`, sol: R`## شكله

~~~text bash demo (كل أمر وبعده كود خروجه لو مش صفر)
$ node atleast.mjs 5 "in (\d+) items" -- node check-menu2.js
0 problems in 5 items, 2 files
atleast: ok, checked 5
$ node atleast.mjs 5 "in (\d+) items" -- node check-menu2.js --files meals.json
0 problems in 2 items, 1 files
atleast: checked 2, expected at least 5
exit 3
$ node atleast.mjs 5 "in (\d+) items" -- node check-menu.js --files data/meals.json
0 problems
atleast: nothing in the output matches /in (\d+) items/, so nobody knows how much was checked
exit 3
$ node atleast.mjs 1 "tests (\d+)" -- node --test "test/*.test.js"
✔ tax
ℹ tests 1
ℹ pass 1
ℹ fail 0
ℹ skipped 0
atleast: ok, checked 1
$ node atleast.mjs 1 "tests (\d+)" -- node --test "tests/*.test.js"
ℹ tests 0
ℹ pass 0
ℹ fail 0
ℹ skipped 0
atleast: checked 0, expected at least 1
exit 3
$ node atleast.mjs 0 "x" -- node -v
atleast: usage: atleast <least, 1 or more> "(\d+) items" -- <command>
exit 2
~~~

الأداة اللي بنجرّب عليها [[check-menu2.js]] من الدرس، والمنيو المرة دي سليم: [[0 problems]] في كل السطور. الفرق كله في **المقام**: 5، وبعدين 2، وبعدين محدش عارف.

## الكود

~~~js atleast.mjs
// node atleast.mjs <least> "<pattern with one (number)>" -- <command…>: the command must say how much it checked
import { spawnSync } from "node:child_process";

const stop = (code, why) => { console.error($__btatleast: $__{why}$__bt); process.exit(code); };
const cut = process.argv.indexOf("--");
const [least, pattern] = process.argv.slice(2, cut);
const [cmd, ...args] = process.argv.slice(cut + 1);
if (cut < 0 || !cmd || !(Number(least) >= 1) || !pattern?.includes("(")) stop(2, 'usage: atleast <least, 1 or more> "(\\d+) items" -- <command>');

const r = spawnSync(cmd, args, { encoding: "utf8" });
if (r.error) stop(2, $__btcould not run $__{cmd}: $__{r.error.code}$__bt);
process.stdout.write(r.stdout); process.stderr.write(r.stderr);

const text = (r.stdout + r.stderr).replace(/\x1b\[[0-9;]*m/g, "");
const found = [...text.matchAll(new RegExp(pattern, "g"))].at(-1);
if (r.status !== 0) stop(r.status ?? 1, $__btthe command itself failed with $__{r.status}$__bt);
if (!found) stop(3, $__btnothing in the output matches /$__{pattern}/, so nobody knows how much was checked$__bt);
if (Number(found[1]) < Number(least)) stop(3, $__btchecked $__{found[1]}, expected at least $__{least}$__bt);
console.log($__btatleast: ok, checked $__{found[1]}$__bt);
~~~

## ليه كده

- **[[--]] بتقسم السطر نصين:** اللي قبلها كلام للغلاف، واللي بعدها الأمر زي ما هو. نفس العادة في [[npm run x -- …]].
- **الـ pattern فيه قوس واحد [[(\d+)]]:** الرقم اللي جوه القوس هو العدد. كل أداة بتكتب جملتها بطريقتها، فبدل ما الغلاف يعرف كل الأدوات، انت بتقوله شكل الجملة.
- **[[.at(-1)]]:** آخر مرة الجملة ظهرت، لأن الملخص بييجي في الآخر.
- **تلات أكواد خروج:** كود الأمر نفسه لو وقع، و 3 لو العدد ناقص، و 2 لو انت كتبت الغلاف غلط. لما تلاقي 3 في لوج الـ CI تعرف إن مفيش غلطة في الكود، فيه غلطة في الفحص.
- **السطر اللي فيه [[\x1b]]:** ألوان الترمنال حروف مستخبية جوه النص، بنشيلها قبل ما ندوّر.

## الغلطة اللي وقعنا فيها

أول نسخة كانت بتقبل [[0]] كحد أدنى. يعني [[atleast 0 …]] بيعدّي دايمًا، وده بالظبط اللي الأداة معمولة عشان تمنعه. دلوقتي أقل رقم مسموح ١، وآخر سطر في الناتج بيوريك الرفض.

## حطها فين

في [[package.json]]: [[ "test:ci": "node atleast.mjs 40 \"tests (\\d+)\" -- node --test" ]]. وزوّد الـ 40 مع كل دفعة اختبارات.` },
        { lvl: 'صغير', t: R`[[lossy.mjs]]: إيه اللي هيضيع قبل ما تحفظ`, what: R`دالة بتاخد أي object في تطبيقك، وترجّع قايمة بكل حتة فيه JSON هيغيّرها أو يرميها أو يرفضها، ومكانها بالظبط. من درس «احفظ وافتح تاني».`, done: R`سلة فيها ١٠ مشاكل متخبية طلّعت ١٠ سطور بمسار كل واحدة، وسلة عادية طلّعت صفر.`, sol: R`## شكله

~~~text node demo.mjs
$ node demo.mjs
$.opened: Date becomes "2027-01-10T00:00:00.000Z" (text)
$.items: Map becomes {}
$.coupons: Set becomes {}
$.prices[1]: undefined becomes null
$.prices[2]: NaN becomes null
$.total: Money becomes {"amount":45}
$.note: undefined disappears
$.onPay: a function disappears
$.points: BigInt throws, nothing is saved
$.self: points back to something above it, JSON throws
---
plain cart: 0 problems
~~~

[[$]] هي الـ object نفسه، و [[$.prices[1]]] تاني عنصر في [[prices]] جواه.

## الكود

~~~js lossy.mjs
// lossy(value): every place in the value that JSON would change, drop or refuse, with its path
const short = (v) => { try { return JSON.stringify(v).slice(0, 40); } catch { return "nothing, JSON refuses it"; } };

export function lossy(value, path = "$", above = []) {
  if (value === undefined) return [$__bt$__{path}: undefined $__{path.endsWith("]") ? "becomes null" : "disappears"}$__bt];
  if (typeof value === "number" && !Number.isFinite(value)) return [$__bt$__{path}: $__{value} becomes null$__bt];
  if (typeof value === "bigint") return [$__bt$__{path}: BigInt throws, nothing is saved$__bt];
  if (typeof value === "function" || typeof value === "symbol") return [$__bt$__{path}: a $__{typeof value} disappears$__bt];
  if (value === null || typeof value !== "object") return [];
  if (above.includes(value)) return [$__bt$__{path}: points back to something above it, JSON throws$__bt];
  if (typeof value.toJSON === "function") return [$__bt$__{path}: $__{value.constructor.name} becomes $__{short(value)} (text)$__bt];

  const next = [...above, value];
  if (Array.isArray(value)) return value.flatMap((v, i) => lossy(v, $__bt$__{path}[$__{i}]$__bt, next));
  const type = Object.getPrototypeOf(value)?.constructor?.name ?? "Object";
  const inside = Object.entries(value).flatMap(([k, v]) => lossy(v, $__bt$__{path}.$__{k}$__bt, next));
  return type === "Object" ? inside : [$__bt$__{path}: $__{type} becomes $__{short(value)}$__bt, ...inside];
}
~~~

~~~js demo.mjs
import { lossy } from "./lossy.mjs";

class Money { constructor(amount) { this.amount = amount; } }
const cart = {
  owner: "سارة",
  opened: new Date("2027-01-10T00:00:00Z"),
  items: new Map([["tea", 2]]),
  coupons: new Set(["SPRING"]),
  prices: [15, undefined, 40 / undefined],
  total: new Money(45),
  note: undefined,
  onPay: () => {},
  points: 10n,
};
cart.self = cart;
for (const line of lossy(cart)) console.log(line);
console.log("---\nplain cart:", lossy({ owner: "سارة", items: [["tea", 2]], total: 45, note: null }).length, "problems");
~~~

## ليه كده

الدالة بتنده نفسها على كل حتة جوه القيمة (recursion)، والترتيب جواها مقصود:

1. الأول القيم البسيطة اللي ليها رد واحد: [[undefined]]، و [[NaN]]، و [[BigInt]]، والدوال.
2. بعدها [[above]]: كل اللي فوقنا في الطريق. لو القيمة موجودة فيها، يبقى الـ object بيشاور على نفسه. من غير السطر ده الدالة كانت هتلف للأبد، زي درس «واقف من غير رسالة خطأ».
3. بعدها [[toJSON]]: أي حاجة عندها الدالة دي (زي [[Date]]) بتقول لـ JSON يكتبها إزاي، فمش بندخل جواها.
4. وفي الآخر [[Object.getPrototypeOf(value)?.constructor?.name]] بيقول نوعها. [[Object]] عادي = ندخل جواه. أي حاجة تانية ([[Map]] أو class بتاعك) هترجع من JSON من غير نوعها، فبنقول كده **وندخل جواها كمان**.

[[undefined]] ليها جملتين، لأنها بتختفي من object وبتبقى [[null]] في قايمة. القايمة مينفعش يبقى فيها مكان ناقص.

## غلطة شائعة

تناديها على الداتا **بعد** ما اتفتحت من الملف. اللي ضاع ضاع خلاص، واللي باقي كله JSON سليم، فهترجّع قايمة فاضية دايمًا. ناديها على اللي في الذاكرة قبل الحفظ.

## استخدمها إزاي

سطر واحد في اختبار: [[assert.deepEqual(lossy(fullBoard()), [])]]. أول ما حد يزوّد حقل [[Date]] في اللوحة من غير ما يعدّل الحفظ، الاختبار بيقع وبيقول اسم الحقل. وده أسرع من إنك تعرف من [[deepEqual]] طوله صفحة.

ومتستخدمهاش مكان اختبار الرحلة: هي بتقول JSON هيعمل إيه، ومتعرفش الكود بتاعك بيحوّل الـ [[Date]] ويرجّعه ولا لأ.` },
        { lvl: 'متوسط', t: R`[[safe-save.js]]: حفظ بيتأكد قبل ما يكتب فوق شغلك`, what: R`مكتبة صغيرة لأي تطبيق بيحفظ في ملف: تكتب في ملف جنبه، وتفتحه وتقارنه بالأصل، ولو طلع زيه تبدّله، وتحتفظ بآخر نسخة سليمة. ومعاها فتح بيرجع للنسخة لو الملف اتقطع. من درس «احفظ وافتح تاني».`, done: R`كود حفظ بايظ اترفض وملف امبارح لسه سليم، وملف مقطوع في النص اتفتح من النسخة ومعاه السبب.`, sol: R`## شكله

~~~text bash demo
$ node --test safe-save.test.js
✔ save, open: the same diary
✔ a broken write is refused and yesterday's file is still there
✔ a file cut in half opens from the last good copy, and says so
✔ no file and no copy: an error, not an empty diary
ℹ tests 4
ℹ pass 4
ℹ fail 0
ℹ skipped 0
$ node -e 'const { safeSave } = require("./safe-save.js"), { broken } = require("./diary.js"); try { safeSave("diary.json", new Map([["2027-01-10", { text: "x" }]]), broken); } catch (e) { console.log(e.message); }'
not saved, diary.json was not touched: object is not iterable (cannot read property Symbol(Symbol.iterator))
~~~

آخر أمر بيجرّب كود حفظ بايظ بالقصد. الرسالة بتقول أهم حاجة للمستخدم: **الملف القديم متلمسش**.

## الكود

~~~js safe-save.js
const fs = require("node:fs");
const assert = require("node:assert/strict");

// saves only after proving that what we wrote opens as the same thing, and keeps the last good copy
function safeSave(file, value, { write, read }) {
  const text = write(value), temp = $__bt$__{file}.new$__bt;
  fs.writeFileSync(temp, text);
  try { assert.deepEqual(read(fs.readFileSync(temp, "utf8")), value); }
  catch (e) {
    fs.rmSync(temp);
    throw new Error($__btnot saved, $__{file} was not touched: $__{e.code === "ERR_ASSERTION" ? "it would open as something else" : e.message}$__bt);
  }
  if (fs.existsSync(file)) fs.copyFileSync(file, $__bt$__{file}.bak$__bt);
  fs.renameSync(temp, file);
}

// opens the file, or the last good copy if the file is damaged, and says which one it was
function safeOpen(file, { read }) {
  const problems = [];
  for (const from of [file, $__bt$__{file}.bak$__bt]) {
    try { return { value: read(fs.readFileSync(from, "utf8")), from, problems }; }
    catch (e) { problems.push($__bt$__{from}: $__{e.code === "ENOENT" ? "not there" : e.message}$__bt); }
  }
  throw new Error(problems.join(" | "));
}
module.exports = { safeSave, safeOpen };
~~~

~~~js diary.js (مفكرة بنجرّب عليها)
// a diary is a Map: day → { text, mood }
const good = {
  write: (d) => JSON.stringify({ version: 1, days: [...d] }),
  read: (t) => new Map(JSON.parse(t).days),
};
// somebody "simplified" write one day: a Map turns into {}
const broken = { ...good, write: (d) => JSON.stringify({ version: 1, days: d }) };
module.exports = { good, broken };
~~~

~~~js safe-save.test.js
const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { safeSave, safeOpen } = require("./safe-save.js");
const { good, broken } = require("./diary.js");

let file;
beforeEach(() => { file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "diary-")), "diary.json"); });
const one = new Map([["2027-01-10", { text: "أول يوم", mood: 4 }]]);
const two = new Map([...one, ["2027-01-11", { text: "تاني يوم", mood: 5 }]]);

test("save, open: the same diary", () => {
  safeSave(file, one, good);
  assert.deepEqual(safeOpen(file, good), { value: one, from: file, problems: [] });
});
test("a broken write is refused and yesterday's file is still there", () => {
  safeSave(file, one, good);
  assert.throws(() => safeSave(file, two, broken), /not saved, .* was not touched/);
  assert.deepEqual(safeOpen(file, good).value, one);
  assert.deepEqual(fs.readdirSync(path.dirname(file)), ["diary.json"]);
});
test("a file cut in half opens from the last good copy, and says so", () => {
  safeSave(file, one, good); safeSave(file, two, good);
  fs.truncateSync(file, 30);
  const back = safeOpen(file, good);
  assert.deepEqual(back.value, one);
  assert.equal(back.from, $__bt$__{file}.bak$__bt);
  assert.match(back.problems[0], /Unterminated|Expected|Unexpected/);
});
test("no file and no copy: an error, not an empty diary", () => {
  assert.throws(() => safeOpen(file, good), /diary\.json: not there \| .*\.bak: not there/);
});
~~~

## ليه الترتيب ده

1. **اكتب في [[diary.json.new]]** مش في الملف نفسه. لو الكهربا قطعت في النص، اللي اتقطع هو الملف الجديد.
2. **اقراه من الديسك وقارنه بالأصل** بـ [[deepEqual]]. دي رحلة «احفظ وافتح» كاملة، بس بتحصل عند المستخدم كل مرة، مش في الاختبارات بس.
3. **انسخ الحالي لـ [[.bak]]،** وبعدين
4. **[[renameSync]]:** بيبدّل الاسم في خطوة واحدة. يا الملف القديم يا الجديد، ومفيش لحظة فيها نص ملف.

و [[write]] و [[read]] بييجوا من برّه، فالمكتبة متعرفش حاجة عن المفكرة. نفس الملف ينفع لأي تطبيق.

## الفتح

بيجرّب الملف، ولو فشل يجرّب [[.bak]]، وبيرجّع [[from]] و [[problems]]. **مش بيرجّع مفكرة فاضية أبدًا:** لو الاتنين مش موجودين بيرمي error، واللي بينده هو اللي يقرر إن ده أول تشغيل. لو رجّع فاضي في سكوت، أول حفظ بعدها هيمسح اللي كان ممكن يتصلّح.

## غلطة شائعة

تاخد [[value]] من [[safeOpen]] وتنسى [[problems]] و [[from]]. المستخدم هيلاقي شغل امبارح ومش هيعرف ليه، وأول حفظ هيكتب فوق الدليل. لو [[from]] آخرها [[.bak]]، قوله.

## الحدود

المقارنة بتقرا الملف كله مرة كمان، فلو ملفك مئات الميجات قيس الوقت الأول. و [[.bak]] نسخة واحدة: لو حفظت مرتين بعد الغلطة، النسخة السليمة راحت. لو الداتا غالية، احتفظ بنسخة كل يوم باسم التاريخ.` },
        { lvl: 'متوسط', t: R`[[fake-events.mjs]]: سطور في اختباراتك مفيش مستخدم بيعملها`, what: R`أداة بتلف على ملفات الاختبار وتطلّع كل سطر بيعدّي من فوق المستخدم: [[dispatchEvent]]، و [[el.value =]]، و [[force: true]]، و [[waitForTimeout]]. ومعاها طريقة تسمح بسطر بسبب مكتوب. من درس «dispatchEvent ولا ضغطة حقيقية».`, done: R`طلّعت ٥ سطور من ملفين بمكانهم والبديل، وسابت سطر مكتوب جنبه السبب، وفولدر مفيهوش اختبارات وقع بـ 2 مش بصفر غلطات.`, sol: R`## شكله

~~~text bash demo
$ node fake-events.mjs tests
admin/menu.spec.js:4  await page.evaluate(() => document.querySelector("#close").click());
    clicks things that are covered or off the screen → locator.click()
cart.spec.js:2  await page.locator("#add").dispatchEvent("click");
    one event with nothing around it → locator.click() / press()
cart.spec.js:3  await page.locator("#code").evaluate((el) => { el.value = "SPRING10"; 
    skips maxlength and the input event → fill() / pressSequentially()
cart.spec.js:4  await page.locator("#pay").click({ force: true });
    turns off the check that saw the problem → find what covers the element
cart.spec.js:5  await page.waitForTimeout(2000);
    hopes the time is enough → expect(locator).toBeVisible()
5 fake actions in 2 test files (1 allowed with a reason)
exit 1
$ node fake-events.mjs clean
0 fake actions in 1 test files (0 allowed with a reason)
$ node fake-events.mjs empty
no test files in empty: nothing was checked
exit 2
~~~

## الكود

~~~js fake-events.mjs
// node fake-events.mjs <folder>: lines in the tests where no user could have done it that way
import fs from "node:fs"; import path from "node:path";

const RULES = [
  [/\.dispatchEvent\(/, "one event with nothing around it", "locator.click() / press()"],
  [/fireEvent\.\w+\(/, "one event with nothing around it", "userEvent"],
  [/\.value\s*=(?!=)/, "skips maxlength and the input event", "fill() / pressSequentially()"],
  [/evaluate\(.*=>.*\.click\(\)/, "clicks things that are covered or off the screen", "locator.click()"],
  [/force:\s*true/, "turns off the check that saw the problem", "find what covers the element"],
  [/waitForTimeout\(/, "hopes the time is enough", "expect(locator).toBeVisible()"],
];
const root = process.argv[2];
if (!root || !fs.existsSync(root)) { console.error("usage: node fake-events.mjs <folder with tests>"); process.exit(2); }

const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(spec|test)\.[cm]?[jt]sx?$/.test(f) && !f.includes("node_modules")).sort();
if (!files.length) { console.error($__btno test files in $__{root}: nothing was checked$__bt); process.exit(2); }

let found = 0, allowed = 0;
for (const f of files) {
  fs.readFileSync(path.join(root, f), "utf8").split("\n").forEach((line, i) => {
    if (line.trim().startsWith("//")) return;
    for (const [pattern, why, instead] of RULES) {
      if (!pattern.test(line)) continue;
      const reason = line.match(/fake-ok:\s*(\S.*)/)?.[1];
      if (reason) { allowed++; continue; }
      found++;
      console.log($__bt$__{f.replaceAll("\\", "/")}:$__{i + 1}  $__{line.trim().slice(0, 70)}\n    $__{why} → $__{instead}$__bt);
    }
  });
}
console.log($__bt$__{found} fake actions in $__{files.length} test files ($__{allowed} allowed with a reason)$__bt);
process.exitCode = found ? 1 : 0;
~~~

وملفين بنجرّب عليهم:

~~~js tests/cart.spec.js
test("adds an item", async ({ page }) => {
  await page.locator("#add").dispatchEvent("click");
  await page.locator("#code").evaluate((el) => { el.value = "SPRING10"; });
  await page.locator("#pay").click({ force: true });
  await page.waitForTimeout(2000);
});
~~~

~~~js tests/admin/menu.spec.js
test("closes when the window loses focus", async ({ page }) => {
  // dispatchEvent is fine in a comment
  await page.evaluate(() => window.dispatchEvent(new Event("blur"))); // fake-ok: a test cannot leave the window
  await page.evaluate(() => document.querySelector("#close").click());
  if ((await page.locator("#n").inputValue()) === "") return;
});
~~~

## ليه كده

- **كل قاعدة تلات حاجات:** النمط، وليه مشكلة، وتكتب إيه بداله. أداة بتقول «غلط» وبس، الناس بتقفلها في أسبوع.
- **[[// fake-ok: السبب]]:** فيه حالات سليمة فعلًا، زي نافذة بتفقد الـ focus، ومفيش زرار بيعمل كده. السماح لازم يبقى **على السطر نفسه** وبسبب. والملخص بيعدّ المسموح، فلو الرقم كبر هيبان.
- **صفر ملفات = خروج بـ 2.** دي أداة فحص، ولازم تمشي على قاعدة أول درس في القسم.

## الغلطة اللي وقعنا فيها

أول نسخة طلّعت **٤** سطور، وشكلها كان تمام. بس احنا اللي كاتبين ملفات التجربة، وعارفين إنهم ٥. الناقص كان [[evaluate(() => document.querySelector("#close").click())]]: النمط كان بيقف عند أول قوس [[)]]، وهو موجود من أول [[()]].

لو كنا شغّلناها على مشروع حقيقي على طول، كنا هنقول «عندنا ٤» ونمشي. **جرّب أي أداة على ملف انت عارف إجابته الأول.**

## حدودها

بتقرا سطر سطر، ومش فاهمة JavaScript. أمر متقسّم على سطرين هيعدّي منها. لو محتاج دقة أعلى، [[eslint-plugin-playwright]] فيها قواعد جاهزة لنفس الحاجات دي ([[no-force-option]] و [[no-wait-for-timeout]])، والأداة دي بتوريك الفكرة وتكفي مشروع صغير.` },
        { lvl: 'كبير', t: R`[[green-check]]: الأخضر ده معناه إيه؟`, what: R`أداة بتاخد مشروع اختباراته خضرا وبتسأله ٣ أسئلة: اتنفّذ كام اختبار؟ واللي اتخطّى اتخطّى ليه؟ ولو كسرنا الكود بالقصد في نسخة، حد هيلاحظ؟ (اسمها mutation testing). من دروس القسم كلها.`, done: R`مشروع أخضر ٣ من ٣ طلع فيه ٣ أسباب متثقش فيه، وبعد تصليح الاختبارات الكود نفسه عدّى كل الأسئلة. والمشروع الأصلي متلمسش فيه حرف.`, ext: R`خلّيها تولّد الكسر لوحدها: كل [[>=]] تبقى [[>]]، وكل [[+]] تبقى [[-]]، ورقم يزيد واحد. وبعدها شوف مكتبة [[Stryker]]، دي شغلتها. وللـ portfolio: شغّلها على مشروع قديم عندك، وحط في الـ README جدول «قبل وبعد».`, sol: R`## شكله

~~~text bash demo
$ node --test "shop/test/*.test.js"
✔ adds up and delivers
✔ the coupon takes 10%
✔ free delivery for big orders
﹣ prices from the real menu # SKIP
ℹ tests 4
ℹ pass 3
ℹ fail 0
ℹ skipped 1
$ node green-check.mjs shop
ok   the tests pass (3 passed, 0 failed)
ok   at least 3 tests really ran and passed
BAD  skipped with a reason: prices from the real menu # SKIP
ok   2 test noticed: the count of an item is ignored
BAD  nobody noticed: the coupon at exactly 200
BAD  nobody noticed: free delivery never happens

3 reasons not to trust this green
exit 1
$ node green-check.mjs shop-fixed
ok   the tests pass (4 passed, 0 failed)
ok   at least 4 tests really ran and passed
ok   skipped with a reason: prices from the real menu # SKIP the menu file is not in the repo
ok   3 test noticed: the count of an item is ignored
ok   1 test noticed: the coupon at exactly 200
ok   1 test noticed: free delivery never happens

this green means something
~~~

أول أمر هو اللي كل الناس بتشوفه: أخضر. والتاني بيقول إن حد يقدر يلغي التوصيل المجاني كله ومحدش هيعرف.

## الملفات

~~~text
green-check.mjs        الأداة
shop/
  price.js             الكود اللي بنختبره
  green.json           أقل عدد، والحاجات اللي هنكسرها
  test/price.test.js   اختبارات خضرا
shop-fixed/            نفس price.js، واختبارات أحسن
~~~

~~~js shop/price.js
function total(items, { coupon, delivery = 20 } = {}) {
  const sum = items.reduce((s, i) => s + i.price * i.count, 0);
  const off = coupon === "SPRING10" && sum >= 200 ? sum * 0.1 : 0;
  return Math.round(sum - off + (sum >= 500 ? 0 : delivery));
}
module.exports = { total };
~~~

~~~js shop/test/price.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { total } = require("../price.js");

const tea = { price: 15, count: 2 }, book = { price: 200, count: 1 };

test("adds up and delivers", () => assert.equal(total([tea]), 50));
test("the coupon takes 10%", () => assert.equal(total([book, tea], { coupon: "SPRING10" }), 227));
test("free delivery for big orders", () => {
  for (const order of []) assert.equal(total(order), 500);
});
test("prices from the real menu", (t) => t.skip());
~~~

~~~json shop/green.json
{
  "tests": "test/*.test.js",
  "least": 3,
  "breaks": [
    { "file": "price.js", "find": "i.price * i.count", "put": "i.price", "why": "the count of an item is ignored" },
    { "file": "price.js", "find": "sum >= 200", "put": "sum > 200", "why": "the coupon at exactly 200" },
    { "file": "price.js", "find": "sum >= 500 ? 0 : delivery", "put": "delivery", "why": "free delivery never happens" }
  ]
}
~~~

[[breaks]] قايمة كسور: النص اللي هنبدّله، وهيبقى إيه، والسبب بالكلام. كل واحد فيهم غلطة ممكن حد يعملها بجد في refactor.

~~~js green-check.mjs
// node green-check.mjs <project>: the tests are green. Do they mean it?
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { spawnSync } from "node:child_process";

const project = path.resolve(process.argv[2] ?? ".");
const configFile = path.join(project, "green.json");
if (!fs.existsSync(configFile)) { console.error($__btno green.json in $__{project}$__bt); process.exit(2); }
const { tests, least, breaks } = JSON.parse(fs.readFileSync(configFile, "utf8"));

// runs the tests of a folder and counts the lines of the TAP report
function run(dir) {
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", tests], { cwd: dir, encoding: "utf8", timeout: 60_000, env: { ...process.env, NODE_TEST_CONTEXT: undefined } });
  const n = (name) => Number(r.stdout.match(new RegExp($__bt^# $__{name} (\\d+)$__bt, "m"))?.[1] ?? 0);
  return { ok: r.status === 0, pass: n("pass"), fail: n("fail"), skipped: r.stdout.split("\n").filter((l) => /# SKIP/.test(l)) };
}
const problems = [];
const say = (ok, text) => { console.log($__bt$__{ok ? "ok  " : "BAD "} $__{text}$__bt); if (!ok) problems.push(text); };

// 1. green, and enough of it
const now = run(project);
say(now.ok, $__btthe tests pass ($__{now.pass} passed, $__{now.fail} failed)$__bt);
if (!now.ok) process.exit(1);
say(now.pass >= least, $__btat least $__{least} tests really ran and passed$__bt);
for (const line of now.skipped) say(/# SKIP \S/.test(line), $__btskipped with a reason: $__{line.trim().replace(/^ok \d+ - /, "")}$__bt);

// 2. break the code on purpose, in a copy: somebody has to notice
const copy = fs.mkdtempSync(path.join(os.tmpdir(), "green-"));
try {
  fs.cpSync(project, copy, { recursive: true, filter: (f) => !/node_modules|\.git$/.test(f) });
  for (const b of breaks) {
    const file = path.join(copy, b.file), good = fs.readFileSync(file, "utf8");
    if (good.split(b.find).length !== 2) { say(false, $__bt"$__{b.why}": the text to break must be in $__{b.file} exactly once$__bt); continue; }
    fs.writeFileSync(file, good.replace(b.find, () => b.put));
    const after = run(copy);
    say(!after.ok, $__bt$__{after.ok ? "nobody noticed" : $__bt$__{after.fail} test noticed$__bt}: $__{b.why}$__bt);
    fs.writeFileSync(file, good);
  }
} finally { fs.rmSync(copy, { recursive: true, force: true }); }

console.log(problems.length ? $__bt\n$__{problems.length} reasons not to trust this green$__bt : "\nthis green means something");
process.exitCode = problems.length ? 1 : 0;
~~~

## ليه كده

- **النسخة في [[mkdtempSync]]:** بنكسر نسخة في فولدر مؤقت، مش المشروع. و [[finally]] بتمسحها حتى لو الأداة وقعت. لو كنا بنكسر الملف الأصلي ونرجّعه، أول Ctrl+C كان هيسيب مشروعك مكسور.
- **[[--test-reporter=tap]]:** شكل ناتج ثابت معمول للبرامج، بدل ✔ و ℹ اللي معمولين للعين وممكن يتغيّروا.
- **[[good.split(b.find).length !== 2]]:** النص لازم يبقى موجود مرة واحدة. لو الكود اتغيّر والكسر مبقاش بيكسر حاجة، الأداة كانت هتقول «محدش لاحظ» وهي أصلًا مكسرتش.
- **[[NODE_TEST_CONTEXT: undefined]]:** Node بيسيب المتغيّر ده لما اختبار يشغّل اختبار، وساعتها الناتج بيتغيّر. بنشيله عشان الأداة تشتغل حتى من جوه [[node --test]].
- **لو الاختبارات حمرا أصلًا بتقف على طول.** ملوش معنى نسأل «مين لاحظ الكسر» وهم كلهم واقعين.

## تصليح الاختبارات

~~~js shop-fixed/test/price.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { total } = require("../price.js");

const tea = { price: 15, count: 2 }, book = { price: 200, count: 1 };

test("adds up and delivers", () => assert.equal(total([tea]), 50));
test("the coupon takes 10%", () => assert.equal(total([book, tea], { coupon: "SPRING10" }), 227));
test("the coupon starts at exactly 200", () => {
  assert.equal(total([book], { coupon: "SPRING10" }), 200);
  assert.equal(total([{ price: 199, count: 1 }], { coupon: "SPRING10" }), 219);
});
test("free delivery starts at exactly 500", () => {
  assert.equal(total([{ price: 250, count: 2 }]), 500);
  assert.equal(total([{ price: 499, count: 1 }]), 519);
});
test("prices from the real menu", (t) => t.skip("the menu file is not in the repo"));
~~~

الاختبار القديم للتوصيل كان [[for (const order of [])]]: لفّة على قايمة فاضية، زي أول درس. والكوبون كان متجرّب على ٢٣٠ بس، والحد عند ٢٠٠. في الجديد كل حد ليه **اتنين**: عليه بالظبط، وتحته بواحد.

## غلطة شائعة

كسر بيخلّي الملف ميتقريش أصلًا (قوس ناقص مثلًا). كل الاختبارات هتقع، والأداة هتقول إن الكسر اتمسك، وده مبيثبتش أي حاجة. الكسر لازم يسيب الكود شغّال **وغلطان**: [[>=]] بقت [[>]]، أو رقم اتغيّر.

## الناتج معناه إيه، ومعناه إيه لأ

[[this green means something]] يعني الكسور اللي **انت كتبتها** اتمسكت. مش إن مفيش غلطات. وكل كسر بيشغّل الاختبارات كلها من الأول، فلو اختباراتك بتاخد دقيقة وعندك ٢٠ كسر، شغّلها مرة كل ليلة مش مع كل push.` },
        { lvl: 'فكرة', t: R`[[twice.mjs]]: نفس الرحلة مرتين، من الكود ومن الإيد`, what: R`اكتب رحلة المستخدم كداتا (دوس هنا، اكتب كده)، وشغّلها مرتين: مرة بأحداث متألّفة ومرة بماوس وكيبورد حقيقيين، وقارن شكل الصفحة بعد كل خطوة. التصميم مفتوح، وده نموذج واحد.`, done: R`صفحة بسيطة طلعت متطابقة، ومشغّل الفيديو من الدرس بان فيه الفرق في الخطوة اللي فيها الباج بالظبط.`, ext: R`سجّل الرحلة من المتصفح بدل ما تكتبها بإيدك ([[npx playwright codegen]] بيطلّع خطوات)، أو زوّد طريقة تالتة: الكيبورد لوحده من غير ماوس.`, sol: R`## شكله

~~~text bash demo
$ node twice.mjs counter.json
same 1. زوّد
       count=1
same 2. زوّد تاني
       count=2
code and hand agree
$ node twice.mjs pause.json
same 1. شغّل
       button=إيقاف, note=(none)
DIFF 2. وقّف
       code: button=تشغيل, note=(none)
       hand: button=إيقاف, note=(none)
1 of 2 steps differ: a test made of events would miss this
exit 1
$ node twice.mjs pause-fixed.json
same 1. شغّل
       button=إيقاف, note=(none)
same 2. وقّف
       button=تشغيل, note=(none)
code and hand agree
$ node twice.mjs note.json
same 1. ملاحظة جديدة
       note=(none)
DIFF 2. دوس على الصورة
       code: note=(none)
       hand: note=
DIFF 3. اكتب
       code: note=(none) (could not: locator.evaluate: Timeout 1000ms exceeded.)
       hand: note=مشهد حلو
2 of 3 steps differ: a test made of events would miss this
exit 1
~~~

- [[counter.json]]: عدّاد بسيط. الطريقتين زي بعض، يعني اختبار بالأحداث كفاية هنا.
- [[pause.json]]: المشغّل القديم. الخطوة التانية فيها الباج: الكود بيقول وقف، والإيد بتقول لسه شغّال.
- [[pause-fixed.json]]: بعد التصليح، اتفقوا.
- [[note.json]] العكس: الصفحة **سليمة**، والأحداث المتألّفة هي اللي فشلت لأن [[click]] لوحده مبيفتحش خانة مربوطة بـ [[mousedown]]. فالاختلاف معناه «دوّر هنا»، مش «الصفحة بايظة».

## الكود

~~~js twice.mjs
// node twice.mjs <journey.json>: the same steps by events from code and by a real mouse and keyboard. Do they end the same?
import { chromium } from "@playwright/test";
import fs from "node:fs"; import path from "node:path"; import { pathToFileURL } from "node:url";

const file = process.argv[2], { page: html, steps, look } = JSON.parse(fs.readFileSync(file, "utf8"));
const url = pathToFileURL(path.resolve(path.dirname(file), html)).href;

const byCode = {
  press: (page, s) => page.locator(s.press).dispatchEvent("click"),
  type: (page, s) => page.locator(s.into).evaluate((el, text) => { el.value = text; }, s.type, { timeout: 1000 }),
};
const byHand = {
  press: (page, s) => page.locator(s.press).click({ position: s.at, timeout: 1000 }),
  type: (page, s) => page.keyboard.type(s.type),
};
async function walk(browser, hands) {
  const page = await browser.newPage(), seen = [];
  page.setDefaultTimeout(1000);
  await page.goto(url);
  for (const s of steps) {
    const kind = "press" in s ? "press" : "type";
    const failed = await hands[kind](page, s).then(() => "", (e) => $__bt (could not: $__{e.message.split("\n")[0]})$__bt);
    const state = await page.evaluate((look) => Object.fromEntries(Object.entries(look).map(([name, css]) => {
      const el = document.querySelector(css);
      return [name, el ? el.value || el.textContent.trim() : "(none)"];
    })), look);
    seen.push(Object.entries(state).map(([k, v]) => $__bt$__{k}=$__{v}$__bt).join(", ") + failed);
  }
  await page.close();
  return seen;
}
const browser = await chromium.launch({ channel: "chrome" });
const code = await walk(browser, byCode), hand = await walk(browser, byHand);
await browser.close();

let different = 0;
steps.forEach((s, i) => {
  const same = code[i] === hand[i];
  if (!same) different++;
  console.log($__bt$__{same ? "same" : "DIFF"} $__{i + 1}. $__{s.say}$__bt);
  if (same) console.log($__bt       $__{hand[i]}$__bt); else console.log($__bt       code: $__{code[i]}\n       hand: $__{hand[i]}$__bt);
});
console.log(different ? $__bt$__{different} of $__{steps.length} steps differ: a test made of events would miss this$__bt : "code and hand agree");
process.exitCode = different ? 1 : 0;
~~~

~~~json pause.json
{
  "page": "player.html",
  "look": { "button": "#toggle", "note": ".note" },
  "steps": [
    { "say": "شغّل", "press": "#toggle" },
    { "say": "وقّف", "press": "#toggle" }
  ]
}
~~~

~~~json note.json
{
  "page": "player-fixed.html",
  "look": { "note": ".note" },
  "steps": [
    { "say": "ملاحظة جديدة", "press": "#add" },
    { "say": "دوس على الصورة", "press": "#stage", "at": { "x": 100, "y": 80 } },
    { "say": "اكتب", "type": "مشهد حلو", "into": ".note" }
  ]
}
~~~

و [[pause-fixed.json]] نفس [[pause.json]] على [[player-fixed.html]]. والعدّاد:

~~~json counter.json
{
  "page": "counter.html",
  "look": { "count": "output" },
  "steps": [
    { "say": "زوّد", "press": "button" },
    { "say": "زوّد تاني", "press": "button" }
  ]
}
~~~

~~~html counter.html
<!doctype html>
<meta charset="utf-8">
<button onclick="document.querySelector('output').textContent++">+</button> <output>0</output>
~~~

الصفحات ([[player.html]] و [[player-fixed.html]]) من درس «dispatchEvent ولا ضغطة حقيقية»، والتشغيل محتاج [[npm i -D @playwright/test]] و Chrome.

## ليه التصميم ده

- **الخطوات داتا مش كود:** لو كتبنا كل رحلة مرتين بإيدينا، ممكن النسختين يختلفوا في حاجة غير الأحداث. هنا نفس الملف بيتمشي بطريقتين، فأي فرق سببه الطريقة.
- **[[look]]:** أسامي وأماكن الحاجات اللي بنبص عليها. بنقارن اللي المستخدم **شايفه** بعد كل خطوة، مش متغيّرات جوه الصفحة.
- **كل خطوة ليها ناتج،** مش آخر الرحلة بس، فالفرق بيبان في مكانه.
- **الفشل بيتكتب وميوقّفش:** [[(could not: …)]]، عشان نشوف باقي الرحلة.

## غلطة شائعة

تشوف [[DIFF]] فتصلّح الصفحة على طول. في [[note.json]] الصفحة سليمة والأحداث هي الناقصة. الحكم هو عمود [[hand]]: لو هو صح، سيب الصفحة.

## امتى متستخدمهاش

دي أداة تشخيص، مش مكان الاختبارات. لما تعرف الفرق، اكتب اختبار عادي بضغطة حقيقية (زي [[real.spec.mjs]]) وسيب ده.` },
      ],
      items: [
        {
          cmd: "0 نتيجة مش دليل",
          title: R`«صفر غلطات» من أداة مشافتش حاجة أصلًا`,
          pre: [{ to: "quality/اختبار كويس", why: R`شكل الاختبار الواضح. هنا الاختبار اللي بيعدّي من غير ما يتنفّذ` }, { to: "node/process.argv و parseArgs", why: R`الأداة بتقرا اختياراتها من هناك` }, "node/exit codes و process.exitCode"],
          learn: R`تفرّق بين «فحصت ولقيت صفر» و «مفحصتش حاجة»، وتخلّي أدواتك واختباراتك تقول شافت كام حاجة، وتقع لو العدد صفر.`,
          out: R`نفس الداتا: الأداة القديمة بتقول [[0 problems]] وبتخرج بـ 0، والجديدة بتقول [[3 problems in 5 items, 2 files]]. واختبار «أخضر» طلع متنفّذش منه سطر.`,
          desc: R`سكربت بيفحص أسعار المنيو قبل النشر. شغّلناه على ملف المشروبات: [[0 problems]]، والأمر خرج بـ 0. نشرنا، والقهوة ظاهرة للزباين بـ [[-20]] جنيه.

الأداة مكانتش بتكذب: هي **مفحصتش ولا ملف**، وصفر حاجة فيها صفر غلطات. نفس الفخ في اختبار بيخرج بدري، ولفّة على قايمة فاضية، وفحص بيقرا نص الداتا. الأربعة لونهم أخضر.`,
          example: R`node check-menu.js --files data/drinks.json
node check-menu.js --files drinks.json
grep -n "files" check-menu.js
node check-menu2.js --files data/drinks.json
node --test "tests/*.test.js"`,
          try: R`خد أي أمر فحص عندك في المشروع (lint، أو اختبارات، أو سكربت) وشغّله على مسار **مش موجود**. لو خرج بـ 0 وقال «تمام»، فأنت مش عارف هو كان بيقول «تمام» على إيه الشهر اللي فات.`,
          deep: {
            why: R`الأخضر بيقفل الموضوع، ومحدش بيراجع حاجة نجحت. فأداة بتقول صفر وهي مشافتش الداتا أخطر من أداة بتقع: اللي بتقع حد بيصلّحها في ساعتها.`,
            how: R`أي فحص شكله كده: هات القايمة، صفّيها، لف عليها، عدّ الغلط. لو القايمة طلعت فاضية من أول خطوتين، اللفّة مبتشتغلش ولا مرة، والعدّاد بيفضل على صفر، وده بالظبط شكل النجاح.

فالصفر محتاج رقم تاني جنبه: **صفر من كام؟** [[0 of 5]] خبر كويس، و [[0 of 0]] عطل.`,
            when: R`أول ما أداة ترجّع نتيجة فاضية من غير خطأ. وأول مرة تشغّل أداة جديدة. ولما تكتب انت سكربت فيه فلتر أو لفّة. وفي الـ CI بالذات، لأن محدش بيقرا الناتج طول ما هو أخضر.`,
            mistakes: R`[[if (!tool) return;]] في أول الاختبار: بيتسجّل نجاح. [[2>/dev/null]] مع أداة بتشتكي إن الملف مش موجود. [[| wc -l]] و [[| head]]: كود الخروج بيبقى بتاع آخر أمر، فغلطة [[grep]] بتضيع. تعتبر [[exit 0]] معناها «اتفحص». وتقرا أول حقل اسمه مناسب من object وتسيب اللي جنبه.`
          },
          teach: R`## المعمل

مطعم معمل اسمه «السفرة»، ومنيو في ملفين:

~~~json data/drinks.json
{
  "featured": [{ "name": "عصير مانجو", "price": 0 }],
  "items": [{ "name": "شاي", "price": 15 }, { "name": "قهوة", "price": -20 }]
}
~~~

~~~json data/meals.json
{
  "featured": [],
  "items": [{ "name": "كشري", "price": 45 }, { "name": "", "price": 60 }]
}
~~~

بالعين كده: المانجو بصفر، والقهوة بالسالب، ووجبة من غير اسم. **٣ غلطات.** افتكر الرقم.

~~~js check-menu.js (القديم)
const fs = require("node:fs");
const path = require("node:path");

const args = process.argv.slice(2);
const only = args[args.indexOf("--files") + 1];
const wanted = (file) => !args.includes("--files") || path.basename(file) === only;

let bad = 0;
for (const file of fs.readdirSync("data").map((f) => path.join("data", f)).filter(wanted)) {
  const menu = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const item of menu.items) {
    if (!item.name || item.price <= 0) { console.log($__bt$__{file}: $__{item.name || "(no name)"} $__{item.price}$__bt); bad++; }
  }
}
console.log($__bt$__{bad} problems$__bt);
process.exitCode = bad ? 1 : 0;
~~~

- [[args.indexOf("--files") + 1]]: مكان الكلمة اللي بعد [[--files]].
- [[path.basename(file)]]: اسم الملف لوحده من غير الفولدر ([[drinks.json]]).
- [[wanted]]: لو مفيش [[--files]] هات الكل، ولو فيه هات اللي اسمه زيه.

---

## العرض

~~~text node check-menu.js --files data/drinks.json
0 problems
exit 0
~~~

والقهوة بـ [[-20]] في الملف ده بالظبط. سطر [[exit]] ده من [[echo "exit $?"]] بعد الأمر.

## التضييق: أبسط قيمة ممكنة

لما أداة ترجّع فاضي، متبدأش من الداتا. ابدأ من السؤال: **هي شافت الداتا؟** وأسرع تجربة إنك تبسّط الفلتر لحد ما يرجّع حاجة:

~~~text node check-menu.js --files drinks.json
data\drinks.json: قهوة -20
1 problems
exit 1
~~~

نفس الملف، بالاسم من غير الفولدر، ولقى الغلطة. يبقى المشكلة في **المقارنة**. نشوفها:

~~~text grep -n "files" check-menu.js
5:const only = args[args.indexOf("--files") + 1];
6:const wanted = (file) => !args.includes("--files") || path.basename(file) === only;
~~~

السبب: السطر ٦ بيقارن [["drinks.json"]] بـ [["data/drinks.json"]]. مش متساويين، فالقايمة فضيت، واللفّة ملفّتش.

## وفيه غلطة تانية لسه مستخبية

من غير فلتر خالص الأداة قالت [[2 problems]]، واحنا عدّينا ٣. المانجو فين؟ في [[featured]]، والكود بيقرا [[menu.items]] بس. نفس الفكرة بشكل أصعب: الأداة شافت **نص** الداتا، وقالت رقم شكله معقول.

الاتنين اتكشفوا بنفس الطريقة: عندنا رقم من **بره الأداة** (عدّينا بإيدينا) وقارنّاه.

---

## التصليح

~~~js check-menu2.js
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");

const USAGE = "usage: node check-menu2.js [--files name.json]";
const stop = (why) => { console.error($__bt$__{why}\n$__{USAGE}$__bt); process.exit(2); };

let only;
try { only = parseArgs({ options: { files: { type: "string" }, help: { type: "boolean" } } }).values; }
catch (e) { stop(e.message); }
if (only.help) { console.log(USAGE); process.exit(0); }

const all = fs.readdirSync("data").filter((f) => f.endsWith(".json"));
const files = only.files ? all.filter((f) => f === path.basename(only.files)) : all;
if (files.length === 0) stop($__btno file matches "$__{only.files ?? "data/*.json"}" ($__{all.length} files: $__{all.join(", ")})$__bt);

let seen = 0, bad = 0;
for (const file of files) {
  const menu = JSON.parse(fs.readFileSync(path.join("data", file), "utf8"));
  for (const [section, list] of Object.entries(menu)) {
    for (const item of list) {
      seen++;
      if (!item.name || item.price <= 0) { console.log($__bt$__{file} $__{section}: $__{item.name || "(no name)"} $__{item.price}$__bt); bad++; }
    }
  }
}
console.log($__bt$__{bad} problems in $__{seen} items, $__{files.length} files$__bt);
process.exitCode = bad ? 1 : 0;
~~~

أربع حاجات اتغيّرت:

1. **الفلتر بيتطبّع:** [[path.basename(only.files)]] بيقبل الاسم والمسار الاتنين.
2. **فلتر مش مطابق = خطأ:** رسالة بتقول الموجود إيه، وخروج بـ 2. الرقم 2 متعارف عليه لـ «استخدمتني غلط»، و 1 لـ «لقيت مشاكل».
3. **بيقرا كل الأقسام:** [[Object.entries(menu)]] بيلف على [[featured]] و [[items]] وأي قسم يتزوّد بكرة.
4. **الملخص فيه المقام:** «كام غلطة **في كام صنف**».

~~~text الناتج
$ node check-menu2.js
drinks.json featured: عصير مانجو 0
drinks.json items: قهوة -20
meals.json items: (no name) 60
3 problems in 5 items, 2 files
exit 1

$ node check-menu2.js --files drink.json
no file matches "drink.json" (2 files: drinks.json, meals.json)
usage: node check-menu2.js [--files name.json]
exit 2

$ node check-menu2.js --hepl
Unknown option '--hepl'
usage: node check-menu2.js [--files name.json]
exit 2
~~~

الأخيرة هدية من [[parseArgs]]: أي اختيار غريب بيرمي error. النسخة القديمة مع [[--help]] كانت بتشغّل الفحص كله وكأنك مكتبتش حاجة. في أداة فحص ده مضحك، وفي أداة بتمسح أو بتبعت ده كارثة. فأي أداة متعرفهاش: اقرا أولها قبل ما تجرّب [[--help]] عليها.

**حل مرفوض:** تكتب في الـ README «استخدم الاسم من غير الفولدر». هتنسى بعد شهر، والأداة هتقولك «تمام».

---

## نفس الفخ في الاختبارات

~~~js test/quiet.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");

const has = (tool) => spawnSync(tool, ["-version"]).status === 0;
const videos = [];

test("the ad video is 10 seconds", () => {
  if (!has("ffprobe-lab")) return;
  assert.equal(1, 2);
});
test("every video has a title", () => {
  for (const v of videos) assert.ok(v.title);
});
~~~

~~~text node --test test/quiet.test.js
✔ the ad video is 10 seconds
✔ every video has a title
ℹ pass 2
ℹ skipped 0
~~~

جوه الأول [[assert.equal(1, 2)]]، ومستحيل يعدّي لو وصلناله! الأداة [[ffprobe-lab]] مش متسطبة، فـ [[return]] خرج من الاختبار، واختبار خلص من غير error = نجاح. والتاني لفّ على [[videos]] الفاضية صفر مرة.

~~~js test/loud.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");

const has = (tool) => spawnSync(tool, ["-version"]).status === 0;
const videos = [];

test("the ad video is 10 seconds", (t) => {
  if (!has("ffprobe-lab")) {
    assert.ok(!process.env.CI, "ffprobe-lab must be installed in CI");
    return t.skip("ffprobe-lab is not installed");
  }
  assert.equal(1, 2);
});
test("every video has a title", () => {
  assert.ok(videos.length > 0, "no videos to check");
  for (const v of videos) assert.ok(v.title);
});
~~~

~~~text node --test test/loud.test.js
﹣ the ad video is 10 seconds # ffprobe-lab is not installed
✖ every video has a title
  AssertionError [ERR_ASSERTION]: no videos to check
ℹ pass 0
ℹ fail 1
ℹ skipped 1
~~~

- [[t.skip("السبب")]]: متعدّش نجاح، بتتعدّ لوحدها في [[skipped]] ومعاها السبب.
- [[!process.env.CI]]: على جهازك مقبول إن الأداة ناقصة. على الـ CI لأ، فبيقع. GitHub Actions بيحط [[CI=true]] لوحده.
- [[videos.length > 0]] **قبل** اللفّة: سطر واحد بيقفل فخ القايمة الفاضية.

وأداة الاختبار نفسها عندها نفس الفخ. الفولدر هنا اسمه [[test]]، وكتبنا [[tests]]:

~~~text node --test "tests/*.test.js"
ℹ tests 0
ℹ pass 0
ℹ fail 0
exit 0
~~~

صفر اختبار، وخروج بـ 0. لو السطر ده في الـ CI، العلامة خضرا للأبد. (اتشغّل على Node 24.22. وغيرها بيتصرّف غير كده، من الوثائق ومجرّبناهوش هنا: Vitest و Jest بيقعوا لو ملقوش ولا ملف، إلا لو كتبت [[--passWithNoTests]].)

---

## الخلاصة

| اللي شفته | اسأل | اكتب في الأداة |
|---|---|---|
| [[0 problems]] | من كام؟ | العدد اللي اتفحص في آخر سطر |
| فلتر رجّع فاضي | جرّب أبسط قيمة | فلتر مش مطابق = خطأ و exit 2 |
| اختبار أخضر جديد | لو كسرته بيقع؟ | [[t.skip]] بسبب، مش [[return]] |
| لفّة على قايمة | القايمة فيها حاجة؟ | [[length > 0]] قبلها |
| اختيار مكتوب غلط | الأداة اشتكت؟ | [[parseArgs]] |`,
          lines: [
            R`العرض: صفر غلطات، على ملف فيه غلطة باينة بالعين.`,
            R`نفس الملف بأبسط قيمة للفلتر. لقى الغلطة، يبقى الفلتر هو اللي كان بيفضّي القايمة.`,
            R`اقرا سطر المقارنة نفسه. [[-n]] بيطبع رقم السطر.`,
            R`الأداة المتصلّحة بتقبل المسار الكامل، وبتقول فحصت كام صنف في كام ملف.`,
            R`نفس الفخ في [[node --test]]: نمط مش مطابق لأي ملف بيطلّع صفر اختبار ويخرج بـ 0.`,
          ],
          sol: R`أكتر تلات نتايج هتقابلهم: أداة خرجت بـ 0 على مسار غلط (زوّد شرط العدد)، وأداة قالت «No files matching» وخرجت بغير صفر (كده تمام)، وسكربت فيه [[| wc -l]] ضيّع الغلطة ([[set -o pipefail]] في أوله).

اتشغّل على Node 24.22 في Git Bash على ويندوز، فالمسارات طالعة بـ [[\]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[src/cart.js]] فيه [[TODO]] واحدة ومفيهوش [[FIXME]]. والفولدر اسمه [[src]] مش [[scr]]. إيه الناتج وكود الخروج لكل سطر؟

~~~bash zero.sh
grep -c "TODO" src/cart.js;  echo "exit $?"
grep -c "FIXME" src/cart.js; echo "exit $?"
grep -c "TODO" scr/cart.js;  echo "exit $?"
grep -r "TODO" scr 2>/dev/null | wc -l;  echo "exit $?"
~~~`, done: R`عرفت أنهي سطرين بيطبعوا [[0]]، وأنهي واحد فيهم «صفر بجد».`, sol: R`~~~text bash zero.sh
1
exit 0
0
exit 1
grep: scr/cart.js: No such file or directory
exit 2
0
exit 0
~~~

| السطر | طبع | خرج بـ | معناه |
|---|---|---|---|
| ١ | [[1]] | 0 | لقى |
| ٢ | [[0]] | 1 | دوّر وملقاش: صفر بجد |
| ٣ | خطأ | 2 | معرفش يدوّر |
| ٤ | [[0]] | 0 | **نفس الغلطة اللي في ٣، ومتغطية مرتين** |

[[grep]] مؤدّب: عنده كود لكل حالة من التلاتة. السطر الرابع رمى الأدب ده: [[2>/dev/null]] رمى الرسالة، و [[| wc -l]] رمى الكود، لأن كود خروج الأنبوبة هو كود آخر أمر فيها، و [[wc]] نجح في إنه يعدّ صفر سطر.

وخد بالك من ٢: [[exit 1]] هنا مش فشل. لو السكربت فيه [[set -e]] هيقف عنده، فاكتب [[grep -c "FIXME" src/cart.js || true]] لو الصفر هو اللي انت عايزه.` },
            { lvl: 'تطبيق', t: R`**ابني بوابة:** [[gate.mjs <أقل عدد> <ملفات…>]] يشغّل الاختبارات ويقع لو العدد اللي **نجح** أقل من الرقم، حتى لو مفيش ولا فشل. جرّبها على [[quiet]] و [[loud]]، ومن غير أي ملف.`, done: R`من غير ملفات خرجت بـ 1 بدل 0. وعرفت ليه [[quiet]] لسه بيعدّي منها.`, sol: R`~~~js gate.mjs
import { run } from "node:test";

const least = Number(process.argv[2] ?? 1);
const files = process.argv.slice(3);
const count = { pass: 0, fail: 0, skip: 0 };

const stream = run({ files, concurrency: 1 });
stream.on("test:pass", (t) => { if (t.details.type !== "suite") count[t.skip !== undefined ? "skip" : "pass"]++; });
stream.on("test:fail", (t) => { count.fail++; console.log("failed:", t.name); });
for await (const _ of stream);

console.log(count);
if (count.pass < least) console.log($__btonly $__{count.pass} tests passed, expected at least $__{least}$__bt);
process.exitCode = count.fail || count.pass < least ? 1 : 0;
~~~

~~~text الناتج
$ node gate.mjs 2 test/quiet.test.js
{ pass: 2, fail: 0, skip: 0 }
exit 0
$ node gate.mjs 2 test/loud.test.js
failed: every video has a title
{ pass: 0, fail: 1, skip: 1 }
only 0 tests passed, expected at least 2
exit 1
$ node gate.mjs 1
{ pass: 0, fail: 0, skip: 0 }
only 0 tests passed, expected at least 1
exit 1
~~~

- [[run]] من [[node:test]] بيشغّل ملفات الاختبار من الكود، وبيرجّع stream من الأحداث. [[test:pass]] بيطلع للمتخطّى كمان، وساعتها [[t.skip]] متعرّفة، فبنعدّه لوحده.
- [[for await (const _ of stream);]] لفّة فاضية بتستنى لحد ما الأحداث تخلص.
- البوابة مسكت «مفيش اختبارات» و «اتخطّى»، ومسكتش [[quiet]]: من بره مفيش أي فرق بين اختبار نجح واختبار خرج بدري. ده لازم يتصلّح **جوه** الاختبار.

الرقم بتكتبه بإيدك وتزوّده مع الوقت. لو قلّ فجأة، يبقى فيه ملف مبقاش بيتشغّل.` },
            { lvl: 'تحدي', t: R`**صلّح:** API شات بيرجّع الفولدر كده: [[{ pinned: […], include: […], exclude: […] }]]، والمتثبّتين موجودين في [[pinned]] **بس**. الكود بيقرا [[include]] لوحدها، وبيقول إن نور بره كل الفولدرات. صلّحه، وخلّيه يقع بنفسه لو الـ API زوّدت بكرة قايمة رابعة.`, done: R`الجديد بيقول هنا بس. ولو زوّدت [[archived]] بيرمي error فيه اسم القايمة.`, sol: R`~~~js folders.js
const folder = { id: 7, title: "عملاء", pinned: ["نور"], include: ["سارة", "كريم"], exclude: [] };
const active = ["نور", "سارة", "كريم", "هنا"];

const outside = (members) => active.filter((name) => !members.includes(name));
console.log("old:", outside(folder.include));

const KNOWN = { pinned: true, include: true, exclude: false };
function membersOf(folder) {
  const out = [];
  for (const [key, value] of Object.entries(folder)) {
    if (!Array.isArray(value)) continue;
    if (!(key in KNOWN)) throw new Error($__btfolder $__{folder.id}: unknown list "$__{key}" ($__{value.length})$__bt);
    if (KNOWN[key]) out.push(...value);
  }
  return out;
}
console.log("new:", outside(membersOf(folder)));
try { membersOf({ ...folder, archived: ["هنا"] }); } catch (e) { console.log(e.message); }
~~~

~~~text الناتج
old: [ 'نور', 'هنا' ]
new: [ 'هنا' ]
folder 7: unknown list "archived" (1)
~~~

التصليح القريب سطر: [[[...folder.pinned, ...folder.include]]]. بيحل النهارده ويرجّع نفس الفخ مع أول حقل جديد.

[[KNOWN]] بيسجّل قرار عن كل قايمة: دي أعضاء ولا لأ. و [[exclude: false]] معناها «شفتها وعارف إنها مش أعضاء»، وده غير «معرفش عنها حاجة». أي array مش في الجدول بيوقّف البرنامج باسمها وعددها.

ومش كل برنامج يستاهل الصرامة دي: تطبيق للزباين الأحسن فيه إنه يسجّل تحذير ويكمّل. الصرامة مكانها الجرد والتقارير، اللي نتيجتها الغلط هتتصدّق.` },
          ],
          ref: [
            { t: "Node.js: Test runner, skipping tests", url: "https://nodejs.org/api/test.html" },
            { t: "Node.js: util.parseArgs()", url: "https://nodejs.org/api/util.html" },
            { t: "grep(1): EXIT STATUS", url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
            { t: "GitHub Docs: Default environment variables", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/variables" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`mkdir src test; echo '// TODO: tax' > src/cart.js
grep -c FIXME src/cart.js; echo "really zero: exit $?"
grep -c TODO scr/cart.js 2>/dev/null; echo "wrong path: exit $?"
grep -r TODO scr 2>/dev/null | wc -l | tr -d ' '; echo "hidden: exit $?"
printf 'const { test } = require("node:test");\ntest("quiet", () => { if (!process.env.NOPE) return; throw new Error("no"); });\ntest("loud", (t) => t.skip("no tool"));\n' > test/a.test.js
node --test --test-reporter=tap test/a.test.js | grep -E "^(ok|# (pass|skipped))"`, expect: [R`really zero: exit 1`, R`wrong path: exit 2`, R`hidden: exit 0`, R`ok 1 - quiet`, R`# pass 1`, R`# skipped 1`] },
          ],
        },
        {
          cmd: "احفظ وافتح تاني",
          title: R`الحفظ نجح والشغل ضاع: اختبر الرحلة كلها، مش كل محطة لوحدها`,
          pre: [{ to: "quality/toEqual و toThrow و rejects", why: R`المقارنة العميقة اللي هنقارن بيها قبل وبعد` }, "node/fs/promises"],
          learn: R`تكتب اختبار رحلة كاملة (احفظ، افتح، عدّل، احفظ، افتح)، وتصمّم ملف بيانات بيستحمل نسخة قديمة، ونسخة أجدد، وعنصر تالف.`,
          out: R`تطبيق اختباراته ٢ من ٢ خضرا وبيرجّع اللوحة **فاضية**. والرحلة كشفته في سطر، ونسخة جديدة بتعدّي ٥ اختبارات رحلة.`,
          desc: R`تطبيق كروت بسيط. اختبار الكارت أخضر، واختبار الحفظ أخضر، والرسالة بتقول «اتحفظ». بعد يومين المستخدم فتح اللوحة: العنوان موجود، ومفيش ولا كارت.

كل محطة اتسألت لوحدها «شغلك تمام؟» وقالت آه. محدش سأل السؤال اللي المستخدم بيسأله: **لو قفلت وفتحت، هلاقي شغلي؟**`,
          example: R`test("save, open: the same board", () => {
  const before = full();
  save(file, before);
  assert.deepEqual(open(file), { board: before, skipped: [] });
});`,
          try: R`خد أي حاجة تطبيقك بيحفظها ([[localStorage]] أو ملف أو صف في جدول)، واعمل عنصر فيه **كل** الحقول مليانة. احفظه، واقراه، وقارنهم بـ [[deepEqual]]. الحقل اللي هيقع غالبًا تاريخ أو حاجة قيمتها [[undefined]].`,
          flag: "script",
          deep: {
            why: R`غلطات الحفظ مبتبانش يوم ما بتحصل. بتبان بعد أسبوع، لما المستخدم يفتح ملف، والنسخة السليمة بقالها أسبوع مش موجودة. ودي من الغلطات القليلة اللي مبتتصلّحش بتحديث.`,
            how: R`الحفظ ترجمة: من شكل الداتا في الذاكرة لنص، والفتح ترجمة عكسية. أي معلومة وقعت في أول ترجمة، التانية مش هتعرف ترجّعها، ومحدش فيهم هيشتكي. فالدليل الوحيد إنك تعمل الاتنين ورا بعض وتقارن بالأصل.

وفيه سؤال تاني: إيه **المصدر** وإيه **المحسوب** منه؟ النص اللي المستخدم كتبه مصدر، والـ HTML محسوب. احفظ المصدر، واحسب الباقي كل مرة. لو حفظت المحسوب بس، المستخدم هيشوف شغله ومش هيعرف يعدّله.`,
            when: R`أي حاجة بتتكتب وتتقري: ملفات، و [[localStorage]]، و export/import، و API فيه [[POST]] وبعده [[GET]]. وأول ما تزوّد حقل جديد: زوّده في عنصر الاختبار الأول، وشوف الرحلة بتقع.`,
            mistakes: R`اختبار الحفظ بيسأل «الملف موجود؟». عنصر اختبار نص حقوله فاضية، فاللي ضاع مبيبانش. تقارن بـ [[JSON.stringify]] على الناحيتين (الاتنين بيضيّعوا نفس الحاجة). تقرا نسخة أجدد «على قد ما تقدر» وتحفظ فوقها، فتمسح حقول متعرفهاش. و [[try { … } catch { return empty }]] حوالين الفتح: الملف التالف بيبان لوحة فاضية، وأول حفظ بيمسح الأصل.`
          },
          teach: R`## التطبيق القديم

~~~js board.js (القديم)
const fs = require("node:fs");

const toHtml = (md) => md.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function newBoard(title) {
  return { title, cards: new Map() };
}
function addCard(board, id, { text, due }) {
  board.cards.set(id, { html: toHtml(text), due });
}
function save(file, board) {
  fs.writeFileSync(file, JSON.stringify(board));
  return true;
}
function open(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
module.exports = { newBoard, addCard, save, open };
~~~

- [[Map]] قاموس: مفتاح (رقم الكارت) وقيمة (الكارت).
- [[toHtml]] بتحوّل [[**كلمة**]] لخط تقيل. و [[(.+?)]] = أي كلام، أقصر حتة ممكنة، و [[$1]] = اللي اتمسك.

واختباراته:

~~~js board.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { newBoard, addCard, save } = require("./board.js");

test("a card shows bold text", () => {
  const b = newBoard("شغل البيت");
  addCard(b, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  assert.equal(b.cards.get("c1").html, "كلّم <b>السباك</b>");
});
test("a board is saved", () => {
  assert.equal(save("tmp-board.json", newBoard("شغل البيت")), true);
  assert.ok(fs.existsSync("tmp-board.json"));
});
~~~

~~~text node --test board.test.js
✔ a card shows bold text
✔ a board is saved
ℹ pass 2
ℹ fail 0
~~~

---

## العرض

احفظ لوحة فيها كارت، وافتحها:

~~~text الناتج
{
  title: 'شغل البيت',
  cards: Map(1) {
    'c1' => { html: 'كلّم <b>السباك</b>', due: 2027-01-10T00:00:00.000Z }
  }
}
{ title: 'شغل البيت', cards: {} }
~~~

الأول قبل الحفظ، والتاني بعد الفتح. الكارت راح، ومفيش error واحد.

## التضييق: في الحفظ ولا في الفتح؟

ملف واحد بيفصل بينهم. افتحه بعينك:

~~~text cat tmp-board.json
{"title":"شغل البيت","cards":{}}
~~~

الكارت مش في الملف أصلًا، يبقى **الحفظ** هو اللي ضيّعه، والفتح بريء. السبب: [[JSON.stringify]] مبيعرفش [[Map]]، فبيكتبها [[{}]] في سكوت. JSON فيه ٦ أنواع بس: نص، ورقم، و true/false، و null، و array، و object. أي حاجة تانية بتتحوّل أو بتقع (أول تمرين فيه القايمة).

## الاختبار اللي كان ناقص

~~~js trip.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { newBoard, addCard, save, open } = require("./board.js");

test("save, open, and it is the same board", () => {
  const before = newBoard("شغل البيت");
  addCard(before, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  save("tmp-board.json", before);
  assert.deepEqual(open("tmp-board.json"), before);
});
~~~

~~~text node --test trip.test.js (مختصر)
✖ save, open, and it is the same board
  + actual - expected
    {
  +   cards: {},
  -   cards: Map(1) {
  -     'c1' => {
  -       due: 2027-01-10T00:00:00.000Z,
  -       html: 'كلّم <b>السباك</b>'
  -     }
  -   },
      title: 'شغل البيت'
    }
~~~

سطور [[-]] هي اللي كان المفروض يرجع، و [[+]] اللي رجع.

---

## غلطة تانية الاختبار ده مش هيشوفها

بص على الكارت: متخزّن فيه [[html]] بس. النص اللي المستخدم كتبه [[كلّم **السباك**]] اترمى وقت الإضافة. حتى لو صلّحنا الـ [[Map]]، زرار «عدّل» هيفتحله [[<b>]] بدل كلامه.

الرحلة الأولى بتسأل «رجع زي ما كان؟»، والإجابة آه: رجع ناقص زي ما كان ناقص. محتاجين رحلة أطول، زي اللي المستخدم بيعملها: **افتح، عدّل، احفظ، افتح تاني.**

---

## التصميم الجديد

~~~js board.js
const fs = require("node:fs");

const VERSION = 2;
const toHtml = (md) => md.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

function newBoard(title) {
  return { title, cards: new Map() };
}
function addCard(board, id, { text, due = null }) {
  board.cards.set(id, { text, due });
}
const view = (card) => toHtml(card.text);

function save(file, board) {
  const cards = [...board.cards].map(([id, c]) => ({ id, text: c.text, due: c.due?.toISOString() ?? null }));
  fs.writeFileSync(file, JSON.stringify({ version: VERSION, title: board.title, cards }, null, 2));
}

function readCard(c) {
  if (typeof c?.id !== "string" || typeof c.text !== "string") throw new Error("no id or text");
  const due = c.due == null ? null : new Date(c.due);
  if (due && Number.isNaN(due.getTime())) throw new Error($__btbad date "$__{c.due}"$__bt);
  return [c.id, { text: c.text, due }];
}

function open(file) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const version = data.version ?? 1;
  if (version > VERSION) throw new Error($__btmade by a newer version (file version $__{version}, this app reads up to $__{VERSION})$__bt);
  const board = newBoard(data.title), skipped = [];
  const list = version === 1 ? [] : data.cards;   // version 1 wrote its cards as {}: they were never in the file
  for (const c of list) {
    try { board.cards.set(...readCard(c)); }
    catch (e) { skipped.push({ id: c?.id, why: e.message }); }
  }
  return { board, skipped };
}
module.exports = { newBoard, addCard, view, save, open };
~~~

| القرار | السطر | ليه |
|---|---|---|
| المصدر بس بيتحفظ | [[{ text, due }]] | الـ HTML بيتحسب في [[view]] كل مرة |
| ترجمة صريحة | [[[...board.cards].map(…)]] | قايمة عادية JSON بيعرفها، بدل [[Map]] |
| التاريخ نص ثابت | [[toISOString()]] | وبيرجع [[Date]] في [[readCard]] |
| رقم نسخة | [[version: 2]] | عشان الفتح يعرف بيقرا إيه |
| ملف من غير رقم = نسخة ١ | [[data.version ?? 1]] | ملفات زمان لسه بتتفتح، بعنوانها ومن غير كروت |
| ملف أجدد = رفض | [[throw new Error("made by a newer version…")]] | أحسن من إنه يفتحه ناقص ويحفظ فوقه |
| كارت تالف | [[skipped.push(…)]] | عنصر واحد ميضيّعش اللوحة كلها |

[[c.due?.toISOString() ?? null]]: لو فيه تاريخ حوّله، ولو مفيش اكتب [[null]]. من غيرها كان هيبقى [[undefined]]، و JSON بيشيل الحقل كله.

وليه الرفض مع الملف الأجدد، والتساهل مع الكارت التالف؟ التالف احنا **عارفين** إنه تالف وبنقول للمستخدم مين. أما الملف الأجدد فيه حاجات احنا مش عارفين بوجودها أصلًا، فمش هنعرف نقول إيه اللي ضاع.

## الخمس رحلات

~~~js trip.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { newBoard, addCard, view, save, open } = require("./board.js");

const file = "tmp-board.json";
const full = () => {
  const b = newBoard("شغل البيت");
  addCard(b, "c1", { text: "كلّم **السباك**", due: new Date("2027-01-10T00:00:00Z") });
  addCard(b, "c2", { text: "من غير ميعاد" });
  return b;
};

test("save, open: the same board", () => {
  const before = full();
  save(file, before);
  assert.deepEqual(open(file), { board: before, skipped: [] });
});
test("open, edit, save, open: the source is still there", () => {
  save(file, full());
  const { board } = open(file);
  board.cards.get("c1").text += " **النهارده**";
  save(file, board);
  assert.equal(view(open(file).board.cards.get("c1")), "كلّم <b>السباك</b> <b>النهارده</b>");
});
test("a version 1 file still opens", () => {
  fs.writeFileSync(file, '{"title":"شغل البيت","cards":{}}');
  assert.deepEqual(open(file), { board: newBoard("شغل البيت"), skipped: [] });
});
test("a file from a newer app is refused, with the reason", () => {
  fs.writeFileSync(file, '{"version":3,"title":"جديد","cards":[]}');
  assert.throws(() => open(file), { message: "made by a newer version (file version 3, this app reads up to 2)" });
});
test("one bad card does not lose the board", () => {
  fs.writeFileSync(file, '{"version":2,"title":"x","cards":[{"id":"a","text":"سليم","due":null},{"id":"b","text":"تالف","due":"بكرة"}]}');
  const { board, skipped } = open(file);
  assert.equal(board.cards.size, 1);
  assert.deepEqual(skipped, [{ id: "b", why: 'bad date "بكرة"' }]);
});
~~~

~~~text node --test trip.test.js
✔ save, open: the same board
✔ open, edit, save, open: the source is still there
✔ a version 1 file still opens
✔ a file from a newer app is refused, with the reason
✔ one bad card does not lose the board
ℹ pass 5
ℹ fail 0
~~~

[[full()]] بترجّع لوحة فيها كل الاحتمالات: كارت بميعاد وكارت من غير. ملف النسخة الأولى مكتوب **بالنص** جوه الاختبار، مش متولّد من [[save]]، لأن [[save]] الجديدة عمرها ما هتطلّع نسخة ١. والنص ده منسوخ بالحرف من [[cat]] اللي فوق، مش من دماغنا. وده فرق بيوجع: لو كنا ألّفنا «ملف قديم» شكله معقول ([["cards":[…]]])، الاختبار كان هيبقى أخضر من غير سطر [[version === 1]]، وأول مستخدم عنده ملف قديم بجد كان هيشوف:

~~~text
TypeError: data.cards is not iterable
~~~

[[{}]] مش قايمة، فـ [[for…of]] مبتعرفش تلف عليها.

وخد بالك من حدود التصليح: كروت النسخة الأولى **مش هترجع**، لأنها عمرها ما دخلت الملف. احنا وقّفنا الخسارة، ومرجّعناش اللي ضاع، ولازم المستخدم يتقاله كده بصراحة.

**بديل مرفوض:** نصلّح الـ [[Map]] ونسيب الباقي. كان هيقفل البلاغ ده، والبلاغ اللي بعده كان هيبقى «مش عارف أعدّل الكارت».

## ميرجعش تاني

كل ملف مستخدم حقيقي وقع مرة (بعد ما تشيل منه أي بيانات شخصية) يدخل فولدر [[fixtures]]، واختبار واحد يلف عليهم ويفتحهم. بعد سنة ده بيبقى أغلى فولدر في المشروع.`,
          lines: [
            R`الاسم بيقول الرحلة، مش الدالة.`,
            R`لوحة كل حقولها مليانة: ميعاد، وكارت من غير ميعاد، ونص فيه تنسيق.`,
            R`أول نص الرحلة: من الذاكرة لملف.`,
            R`النص التاني، والمقارنة بالأصل. [[deepEqual]] من [[node:assert/strict]] بتقارن الأنواع كمان: [[Map]] غير [[{}]]، و [[Date]] غير النص بتاعه.`,
            R`قفلة الاختبار.`,
          ],
          sol: R`لو كله رجع زي ما هو، زوّد في العنصر: [[Date]]، وحقل [[undefined]]، ورقم جاي من قسمة على حاجة ناقصة ([[NaN]]). غالبًا واحد منهم موجود في تطبيقك ومحدش جرّبه.

اتشغّل على Node 24.22.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كل قيمة هتعدّي على [[JSON.stringify]] وبعدها [[JSON.parse]]. اكتب هترجع إيه قبل ما تشغّل.

~~~js json.js
const values = {
  date: new Date("2027-01-10T00:00:00Z"),
  map: new Map([["a", 1]]),
  set: new Set([1, 2]),
  undef: undefined,
  nan: 5 / undefined,
  infinity: 1 / 0,
  hole: [1, undefined, 3],
};
const back = JSON.parse(JSON.stringify(values));
for (const key of Object.keys(values)) console.log(key.padEnd(9), values[key], "->", key in back ? back[key] : "(gone)");
try { JSON.stringify({ big: 10n }); } catch (e) { console.log("bigint   ", e.message); }
~~~`, done: R`عرفت أنهي قيمة بتختفي خالص، وأنهي واحدة بس بتقول إنها مش نافعة.`, sol: R`~~~text node json.js
date      2027-01-10T00:00:00.000Z -> 2027-01-10T00:00:00.000Z
map       Map(1) { 'a' => 1 } -> {}
set       Set(2) { 1, 2 } -> {}
undef     undefined -> (gone)
nan       NaN -> null
infinity  Infinity -> null
hole      [ 1, undefined, 3 ] -> [ 1, null, 3 ]
bigint    Do not know how to serialize a BigInt
~~~

أخطر واحد هو الأول، لأنه شكله رجع سليم. اللي على الشمال [[Date]] واللي على اليمين **نص**: أول ما تنده [[back.date.getTime()]] هتقع بـ [[is not a function]]، في صفحة تانية خالص.

و [[NaN]] و [[Infinity]] بيبقوا [[null]]: يعني حسبة غلط في الإجمالي بتتحفظ «مفيش إجمالي». و [[BigInt]] بس هو اللي بيرمي error، وده أحسنهم.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[loadSettings(file)]] بترجّع إعدادات سليمة **دايمًا**: ملف مش موجود، أو مقطوع في النص، أو قيمة من نوع غلط، أو [[null]]. وترجّع كمان سبب المشكلة لو الملف كان تالف. الإعدادات: [[theme]] و [[fontSize]] و [[sound]].`, done: R`الخمس حالات رجّعوا إعدادات كاملة، والملف المقطوع بس هو اللي معاه سبب.`, sol: R`~~~js settings.js
const fs = require("node:fs");

const DEFAULTS = { theme: "light", fontSize: 16, sound: true };

function loadSettings(file) {
  let saved = {}, problem = null;
  try { saved = JSON.parse(fs.readFileSync(file, "utf8")) ?? {}; }
  catch (e) { if (e.code !== "ENOENT") problem = e.message; }
  const out = { ...DEFAULTS };
  for (const key of Object.keys(DEFAULTS)) {
    if (typeof saved[key] === typeof DEFAULTS[key]) out[key] = saved[key];
  }
  return { settings: out, problem };
}
module.exports = { loadSettings };

if (require.main === module) {
  const tries = { "good": '{"theme":"dark","fontSize":18}', "wrong type": '{"theme":"dark","fontSize":"big"}', "cut in half": '{"theme":"da', "null": "null" };
  for (const [name, text] of Object.entries(tries)) {
    fs.writeFileSync("s.json", text);
    console.log(name.padEnd(12), JSON.stringify(loadSettings("s.json")));
  }
  fs.rmSync("s.json");
  console.log("no file".padEnd(12), JSON.stringify(loadSettings("s.json")));
}
~~~

~~~text node settings.js
good         {"settings":{"theme":"dark","fontSize":18,"sound":true},"problem":null}
wrong type   {"settings":{"theme":"dark","fontSize":16,"sound":true},"problem":null}
cut in half  {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":"Unterminated string in JSON at position 12 (line 1 column 13)"}
null         {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":null}
no file      {"settings":{"theme":"light","fontSize":16,"sound":true},"problem":null}
~~~

مفيش إعداد يستاهل إن التطبيق ميفتحش. بنبدأ من الافتراضي، ونقبل من الملف القيم اللي نوعها مظبوط بس، وحقل غلط مبيرميش الباقي معاه ([[theme]] فضلت [[dark]]).

[[ENOENT]] = الملف مش موجود، وده أول تشغيل عادي، مش مشكلة. و [[?? {}]] عشان ملف مكتوب فيه [[null]] بيعدّي من [[JSON.parse]] وبعدها [[saved[key]]] كانت هترمي.

الغلطة الشائعة: [[{ ...DEFAULTS, ...saved }]] وبس. سطر جميل، وبيدخّل [["fontSize": "big"]] للتطبيق.` },
            { lvl: 'تحدي', t: R`**الفخ اللي في التصليح نفسه:** [[open]] الجديدة بتتخطى الكارت التالف. طيب المستخدم فتح، وعدّل حاجة، وحفظ. الكارت التالف راح فين؟ أثبت المشكلة برقم، وبعدين اكتب [[openSafely]] تحلها.`, done: R`عندك رقمين: كام كارت في الملف بعد الحفظ، وكام في النسخة اللي اتشالت على جنب.`, sol: R`~~~js keep.js
const fs = require("node:fs");
const { save, open } = require("./board.js");

function openSafely(file) {
  const { board, skipped } = open(file);
  if (skipped.length) {
    const copy = $__bt$__{file}.before-repair$__bt;
    if (!fs.existsSync(copy)) fs.copyFileSync(file, copy);
    console.log($__bt$__{skipped.length} card could not be read: $__{skipped.map((s) => $__bt$__{s.id} ($__{s.why})$__bt).join(", ")}. The original is in $__{copy}$__bt);
  }
  return board;
}

const file = "tmp-bad.json";
const bad = '{"version":2,"title":"x","cards":[{"id":"a","text":"سليم","due":null},{"id":"b","text":"تالف","due":"بكرة"}]}';
const count = (f) => JSON.parse(fs.readFileSync(f, "utf8")).cards.length;

fs.writeFileSync(file, bad);
save(file, open(file).board);
console.log("open + save:       cards in the file:", count(file));

fs.writeFileSync(file, bad);
save(file, openSafely(file));
console.log("openSafely + save: cards in the file:", count(file), "| in the copy:", count($__bt$__{file}.before-repair$__bt));
fs.rmSync(file); fs.rmSync($__bt$__{file}.before-repair$__bt);
~~~

~~~text node keep.js
open + save:       cards in the file: 1
1 card could not be read: b (bad date "بكرة"). The original is in tmp-bad.json.before-repair
openSafely + save: cards in the file: 1 | in the copy: 2
~~~

[[skipped]] في الذاكرة بس، فأول حفظ بيمسح الكارت من الملف للأبد. التساهل في الفتح اتحوّل لمسح داتا، ومن غير ولا رسالة.

الحل: قبل ما نكتب فوق ملف مقريناهوش كله، ناخد نسخة، ونقول للمستخدم مكانها ومين الناقص. و [[existsSync]] قبل النسخ عشان الفتحة التانية (بعد الحفظ) متكتبش النسخة الناقصة فوق الكاملة.

حل تاني كويس: تسيب الكارت التالف في اللوحة زي ما هو ([[raw]])، وتكتبه في الحفظ من غير ما تلمسه. ده أحسن للمستخدم وأصعب في الكود.` },
          ],
          ref: [
            { t: "MDN: JSON.stringify()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify" },
            { t: "Node.js: assert.deepStrictEqual()", url: "https://nodejs.org/api/assert.html" },
            { t: "MDN: Map", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`import assert from "node:assert/strict";
const trip = (x) => JSON.parse(JSON.stringify(x));
const same = (x) => { try { assert.deepEqual(trip(x), x); return "same"; } catch { return "lost"; } };
console.log("map", same({ a: new Map([[1, 2]]) }), JSON.stringify(trip({ a: new Map([[1, 2]]) })));
console.log("date", same({ a: new Date(0) }), typeof trip({ a: new Date(0) }).a);
console.log("nan", same({ a: NaN }), "plain", same({ a: [1, "x", null, true] }));`, expect: [R`map lost {"a":{}}`, R`date lost string`, R`nan lost plain same`] },
          ],
        },
        {
          cmd: "dispatchEvent ولا ضغطة حقيقية",
          title: R`٢ من ٢ أخضر، والزرار مش بيشتغل بالماوس`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`بنكتب اختبارات Playwright بنفس الشكل` }, { to: "quality/الضغطة راحت لعنصر تاني", why: R`هناك الضغطة وصلت لعنصر غلط، وهنا وصلت للصح والترتيب هو اللي بايظ` }],
          learn: R`تعرف الأحداث اللي بتطلع من ضغطة ماوس واحدة بالترتيب، وليه [[dispatchEvent]] و [[el.click()]] بيعدّوا على كود بيقع مع إيد المستخدم، وتطبع الترتيب ده بنفسك لما حاجة تتصرّف بغرابة.`,
          out: R`مشغّل فيديو: اختبارين بأحداث متألّفة خضر، ونفس الاختبارين بماوس حقيقي حمر. وسكربت من ٢٥ سطر بيطبع كل حدث والحالة ساعتها، والسبب باين فيه من غير تخمين.`,
          desc: R`مشغّل فيديو في صفحة: زرار «إيقاف»، وزرار «ملاحظة» بتدوس بعده على الصورة وتكتب. الاختبارات خضرا. صاحب الموقع جرّب بإيده: الإيقاف **مش بيوقّف**، وخانة الملاحظة بتظهر وتختفي قبل ما يكتب حرف.

الاختبار كان بيبعت حدث [[click]] لوحده. إيد المستخدم بتبعت [[mousedown]] وبعده [[mouseup]] وبعده [[click]]، والمتصفح نفسه بينقل الـ focus في النص. الباج كان عايش في الحتة اللي الاختبار بيعدّي من فوقها.`,
          example: R`await page.locator("#toggle").dispatchEvent("click");
await page.locator("#toggle").click();
await page.keyboard.type("مشهد حلو");
await page.keyboard.press("Tab");`,
          try: R`دوّر في اختباراتك: [[grep -rnE "dispatchEvent|\.click\(\)\)|\.value = |force: true" tests]]. كل سطر يطلع، اسأل: المستخدم بيعمل ده إزاي بإيده؟ وبدّله بـ [[locator.click()]] أو [[fill]] أو [[keyboard]]، وشوف مين هيقع.`,
          flag: "script",
          deep: {
            why: R`الأحداث المتألّفة أسرع وأسهل، ومبتقعش عشان عنصر متغطّي أو بيتحرّك، وده بالظبط سبب إنها بتعدّي على أعطال المستخدم بيشوفها.`,
            how: R`حدث متألّف = نداء للـ handler بتاعك. ضغطة حقيقية = المتصفح بيعمل شغله هو كمان: بيحسب مين تحت الماوس، وبيبعت [[mousedown]]، وبينقل الـ focus (ده اسمه default action)، وبيبعت [[mouseup]]، وبعدها [[click]].

[[locator.click()]] في Playwright بيحرّك ماوس حقيقي جوه المتصفح، فكل ده بيحصل. و [[dispatchEvent("click")]] بيبعت آخر حدث بس، ومن غير أي default action. ونفس الكلام على [[fireEvent.click]] في Testing Library، وعندهم [[user-event]] للأقرب للحقيقي.`,
            when: R`كل حاجة فيها focus، أو سحب، أو قايمة بتقفل لما تدوس بره، أو كيبورد، تتجرّب مرة بضغط حقيقي. واختبارات الدوال والحسابات تفضل زي ما هي: مش محتاجة متصفح أصلًا.`,
            mistakes: R`نفس الفعل على [[mousedown]] في الأب وعلى [[click]] في الابن: بيتنفّذ مرتين وبيلغي نفسه. تحل سباق focus بـ [[setTimeout]]. تكتب [[force: true]] لما الضغطة تقع، وتقفل العين الوحيدة اللي كانت شايفة. [[div]] بـ [[onclick]] مكان زرار. واختبار بيتأكد إن حاجة **محصلتش**، من غير ما يتأكد الأول إن الصفحة شغالة.`
          },
          teach: R`## الصفحة

فولدر جديد فيه [[npm init -y]] و [[npm i -D @playwright/test]]. الإعدادات بتشغّل Chrome المتسطب عندك، وكل الملفات اللي بعدها في فولدر جواه اسمه [[click]]:

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  reporter: "list",
  workers: 1,
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

~~~html player.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>مشغّل</title>
<style>
  #stage { position: relative; width: 480px; height: 270px; background: #1f2937; color: #fff; }
  #bar { position: absolute; inset: auto 0 0 0; padding: 8px; background: #111827; }
  .note { position: absolute; }
</style>
</head>
<body>
<div id="stage">
  <div id="bar"><button id="toggle">تشغيل</button> <button id="add">ملاحظة</button></div>
</div>
<script src="player.js"></script>
</body>
</html>
~~~

~~~js player.js (القديم)
const stage = document.querySelector("#stage"), button = document.querySelector("#toggle");
let playing = false, adding = false;

function setPlaying(on) {
  playing = on;
  button.textContent = on ? "إيقاف" : "تشغيل";
}

button.addEventListener("click", () => setPlaying(!playing));
document.querySelector("#add").addEventListener("click", () => { adding = true; });

stage.addEventListener("mousedown", (e) => {
  if (playing) setPlaying(false);
  if (adding && e.target === stage) openNote(e.offsetX, e.offsetY);
});

function openNote(x, y) {
  adding = false;
  const input = document.createElement("input");
  input.className = "note";
  input.setAttribute("aria-label", "نص الملاحظة");
  input.style.cssText = $__btleft:$__{x}px;top:$__{y}px$__bt;
  input.addEventListener("blur", () => { if (!input.value) input.remove(); });
  stage.append(input);
  input.focus();
}
~~~

- [[stage]] الصورة كلها، والشريط اللي فيه الزراير **جواها**.
- دوسة على الصورة وهو شغّال بتوقّفه، زي أي مشغّل.
- زرار «ملاحظة» بيخلّي أول دوسة بعده على الصورة تفتح خانة كتابة مكانها.
- [[blur]] = الخانة فقدت الـ focus. لو فاضية بتتشال، عشان متفضلش خانات فاضية على الصورة.

كل سطر لوحده منطقي. دي بالظبط الأعطال اللي بتعدّي من مراجعة الكود.

---

## الاختبارات الخضرا

~~~js fake.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("click/player.html").href));

test("pause stops the player", async ({ page }) => {
  const button = page.locator("#toggle");
  await button.dispatchEvent("click");
  await expect(button).toHaveText("إيقاف");
  await button.dispatchEvent("click");
  await expect(button).toHaveText("تشغيل");
});

test("a note opens where I press", async ({ page }) => {
  await page.locator("#add").dispatchEvent("click");
  await page.locator("#stage").dispatchEvent("mousedown", { bubbles: true });
  await expect(page.getByLabel("نص الملاحظة")).toBeFocused();
});
~~~

~~~text npx playwright test click/fake.spec.mjs
  ok 1 › pause stops the player
  ok 2 › a note opens where I press
  2 passed
~~~

## نفس الاختبارين بإيد حقيقية

~~~js real.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("click/player.html").href));

test("pause stops the player", async ({ page }) => {
  await page.getByRole("button", { name: "تشغيل" }).click();
  await page.getByRole("button", { name: "إيقاف" }).click();
  await expect(page.locator("#toggle")).toHaveText("تشغيل");
});

test("a note opens where I press, and takes what I type", async ({ page }) => {
  await page.getByRole("button", { name: "ملاحظة" }).click();
  await page.locator("#stage").click({ position: { x: 100, y: 80 } });
  await page.keyboard.type("مشهد حلو");
  await expect(page.getByLabel("نص الملاحظة")).toHaveValue("مشهد حلو");
});
~~~

~~~text npx playwright test click/real.spec.mjs (مختصر)
  x  1 › pause stops the player
     Expected: "تشغيل"
     Received: "إيقاف"
  x  2 › a note opens where I press, and takes what I type
     Expected: "مشهد حلو"
     Error: element(s) not found
  2 failed
~~~

البلاغين اتعادوا بالحرف. دلوقتي نعرف ليه.

---

## التضييق: اطبع كل حدث والحالة ساعتها

مينفعش نحط [[debugger]] هنا: الوقوف في النص بينقل الـ focus لوحده وبيغيّر الناتج. فنتفرّج من بره:

~~~js trace.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
page.on("console", (m) => console.log(m.text()));
await page.goto(pathToFileURL(process.argv[2]).href);
await page.evaluate(() => {
  const name = (el) => el?.id || el?.className || el?.tagName?.toLowerCase();
  for (const type of ["mousedown", "focusin", "focusout", "mouseup", "click"]) {
    window.addEventListener(type, (e) => console.log($__bt  $__{type.padEnd(9)} on $__{name(e.target)}  [$__{document.querySelector("#toggle").textContent}]$__bt), true);
  }
});

console.log("real click on the button, while playing:");
await page.locator("#toggle").dispatchEvent("click");
console.log("  ---- playing, now the real one");
await page.locator("#toggle").click();
console.log("after:", await page.locator("#toggle").textContent());

console.log("real click on the stage, adding a note:");
await page.locator("#add").dispatchEvent("click");
await page.locator("#stage").click({ position: { x: 100, y: 80 } });
console.log("after: notes =", await page.locator(".note").count());
await browser.close();
~~~

- [[page.on("console")]] بينقل أي [[console.log]] من الصفحة للترمنال.
- آخر [[true]] في [[addEventListener]] = capture: بنشوف الحدث وهو **نازل**، قبل ما أي handler في الصفحة يشتغل. فاللي بين القوسين هو الحالة **قبل** الحدث ده.
- [[focusin]] و [[focusout]] زي [[focus]] و [[blur]]، بس بيطلعوا لفوق فنقدر نسمعهم من [[window]].

~~~text node click/trace.mjs click/player.html
real click on the button, while playing:
  click     on toggle  [تشغيل]
  ---- playing, now the real one
  mousedown on toggle  [إيقاف]
  focusin   on toggle  [تشغيل]
  mouseup   on toggle  [تشغيل]
  click     on toggle  [تشغيل]
after: إيقاف
real click on the stage, adding a note:
  click     on add  [إيقاف]
  mousedown on stage  [إيقاف]
  focusout  on toggle  [تشغيل]
  focusin   on note  [تشغيل]
  mouseup   on stage  [تشغيل]
  click     on stage  [تشغيل]
after: notes = 0
~~~

**الأول، الإيقاف:** اقرا العمود الأخير. عند [[mousedown]] المشغّل شغّال (مكتوب «إيقاف»). الحدث طلع من الزرار للصورة اللي حواليه، والصورة وقّفت الفيديو: السطر اللي بعده بقى «تشغيل». وبعدين [[click]] وصل للزرار، فعكس الحالة تاني وشغّله. الاتنين اشتغلوا، وكل واحد لغى التاني.

**التاني، الملاحظة:** [[mousedown]] على الصورة فتح الخانة وحط فيها الـ focus ([[focusin on note]]). وبعد ما الـ handler خلص، المتصفح عمل شغله هو: دوست على مكان مش بيتكتب فيه، يبقى الـ focus يتشال من الخانة. [[blur]] اشتغل والخانة فاضية، فاتشالت. [[notes = 0]].

ليه مفيش سطر [[focusout on note]] في الناتج؟ لأن [[blur]] بييجي قبل [[focusout]]، والـ handler بتاعنا شال الخانة من الصفحة في [[blur]]، فالحدث اللي بعده حصل لعنصر مبقاش في الصفحة ومطلعش لـ [[window]]. زوّد [["blur"]] في قايمة الأحداث في [[trace.mjs]] وهتشوف السطر الناقص: [[blur on note]]، قبل [[mouseup]] على طول.

الاختبار المتألّف مشافش أي واحدة، لأن [[dispatchEvent("click")]] مفيش قبله [[mousedown]]، و [[dispatchEvent("mousedown")]] مفيش بعده default action.

---

## التصليح

~~~js player-fixed.js (الجزء اللي اتغيّر)
stage.addEventListener("mousedown", (e) => {
  if (e.target.closest("#bar")) return;
  if (playing) return setPlaying(false);
  if (adding) {
    e.preventDefault();
    openNote(e.offsetX, e.offsetY);
  }
});
~~~

- [[e.target.closest("#bar")]]: الدوسة جت من الشريط؟ الشريط صاحبها، والصورة ملهاش دعوة. **كل حدث ليه صاحب واحد.**
- [[return setPlaying(false)]]: الدوسة اللي وقّفت الفيديو متعملش حاجة تانية.
- [[e.preventDefault()]] على [[mousedown]] بيقول للمتصفح «متنقلش الـ focus». فالخانة بتفضل ماسكاه.

زوّدنا اختبار للقاعدة التانية:

~~~js
test("a press on the picture while playing only pauses", async ({ page }) => {
  await page.getByRole("button", { name: "ملاحظة" }).click();
  await page.getByRole("button", { name: "تشغيل" }).click();
  await expect(page.locator("#toggle")).toHaveText("إيقاف");
  await page.locator("#stage").click({ position: { x: 100, y: 80 } });
  await expect(page.locator("#toggle")).toHaveText("تشغيل");
  await expect(page.locator(".note")).toHaveCount(0);
});
~~~

~~~text الناتج
  ok 1 › pause stops the player
  ok 2 › a note opens where I press, and takes what I type
  ok 3 › a press on the picture while playing only pauses
  3 passed
~~~

(الأول والتاني من [[real.spec.mjs]] زي ما هم. غيّر سطر الـ [[script]] في [[player.html]] لـ [[player-fixed.js]] وشغّلهم.)

### الفخ اللي وقعنا فيه واحنا بنكتبه

الاختبار التالت كان من غير السطر اللي فيه [["إيقاف"]]. وفي أول تشغيلة، اسم ملف الـ [[script]] كان غلط، والصفحة اشتغلت **من غير JavaScript خالص**: الاتنين الأولانيين وقعوا، والتالت طلع أخضر! الزرار مكتوب عليه «تشغيل» من الـ HTML، ومفيش ملاحظات، فكل شروطه متحققة على صفحة ميتة. أي اختبار بيثبت إن حاجة **محصلتش** محتاج قبلها سطر يثبت إن الحاجة كانت ممكن تحصل.

### الحل اللي رفضناه

[[setTimeout(() => input.focus(), 50)]] بدل [[preventDefault]]. جرّبناه، والاختبار التاني فضل واقع: الخانة اتشالت في الـ [[blur]] قبل الخمسين مللي ما يخلصوا. ولو كانت لحقت، أول حرفين هيضيعوا مع أي حد بيكتب بسرعة. التأخير بيخبّي الترتيب الغلط، مبيصلّحوش.

---

## الخلاصة

| بدل | اكتب | عشان |
|---|---|---|
| [[dispatchEvent("click")]] | [[locator.click()]] | الأحداث كلها بترتيبها |
| [[el.value = "x"]] | [[fill]] أو [[pressSequentially]] | القواعد والـ handlers بتشتغل |
| [[debugger]] في مشكلة focus | سكربت بيطبع الأحداث | الوقوف بيغيّر الناتج |
| نفس الفعل في مكانين | صاحب واحد للحدث | مرتين = صفر |
| «محصلش» لوحدها | «كان شغّال» وبعدها «محصلش» | صفحة ميتة بتعدّي |`,
          lines: [
            R`متألّف: بينده على الـ handlers بـ [[click]] بس. الماوس متحركش، ومفيش focus.`,
            R`حقيقي: بيستنى العنصر يبقى ظاهر وثابت ومش متغطّي، وبعدها [[mousedown]] و [[mouseup]] و [[click]].`,
            R`كيبورد حقيقي: الحروف بتروح للي معاه الـ focus **دلوقتي**، مش للخانة اللي في دماغك. ده اللي كشف الباج التاني.`,
            R`تتنقل زي مستخدم من غير ماوس. لو الـ focus راح على حاجة غلط، هتبان.`,
          ],
          sol: R`أكتر حاجة هتطلع: [[el.click()]] جوه [[page.evaluate]]، اتكتبت يوم ما الضغطة العادية وقعت بـ [[intercepts pointer events]]. الرسالة دي كانت البلاغ نفسه: فيه حاجة فوق الزرار.

اتشغّل على Playwright 1.66.1 و Chrome على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اكتب الأحداث اللي هتتسجّل لكل حركة، وقيمة خانة الكود اللي حدها ٤ حروف في الآخر.

~~~html keys.html
<!doctype html>
<meta charset="utf-8">
<button id="b">زرار</button>
<div id="d" onclick="log.push('div clicked')">شكله زرار</div>
<input id="code" maxlength="4" aria-label="الكود">
<script>
const log = [];
for (const type of ["mousedown", "mouseup", "click", "dblclick", "keydown"]) {
  document.querySelector("#b").addEventListener(type, () => log.push(type));
}
</script>
~~~

الحركات: [[click()]]، و [[dispatchEvent("click")]]، و [[dblclick()]]، و Enter على الزرار، و Tab بعد الزرار. وبعدها «123456» في الخانة بـ [[el.value =]]، وبمفاتيح حقيقية، وبـ [[fill()]].`, done: R`عرفت أنهي طريقة بتعدّي من [[maxlength]]، وإن Enter بيطلّع [[click]].`, sol: R`~~~js keys.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(pathToFileURL("click/keys.html").href);
const show = async (what) => console.log(what.padEnd(22), JSON.stringify(await page.evaluate("log.splice(0)")));

await page.locator("#b").click(); await show("click()");
await page.locator("#b").dispatchEvent("click"); await show("dispatchEvent(click)");
await page.locator("#b").dblclick(); await show("dblclick()");
await page.locator("#b").press("Enter"); await show("Enter");
await page.locator("#d").click(); await show("div click()");
await page.locator("#b").focus(); await page.keyboard.press("Tab");
console.log("Tab after the button goes to:", await page.evaluate("document.activeElement.id"));

const code = page.locator("#code");
await code.evaluate((el) => { el.value = "123456"; }); console.log("el.value = …         ", await code.inputValue());
await code.fill(""); await code.pressSequentially("123456"); console.log("real keys             ", await code.inputValue());
await code.fill("123456"); console.log("fill()                ", await code.inputValue());
await browser.close();
~~~

~~~text node click/keys.mjs
click()                ["mousedown","mouseup","click"]
dispatchEvent(click)   ["click"]
dblclick()             ["mousedown","mouseup","click","mousedown","mouseup","click","dblclick"]
Enter                  ["keydown","click"]
div click()            ["div clicked"]
Tab after the button goes to: code
el.value = …          123456
real keys              1234
fill()                 1234
~~~

- [[dblclick]] فيه **اتنين** [[click]] كاملين قبله. لو عندك فعل على [[click]] وفعل على [[dblclick]]، الأول هيتنفّذ مرتين.
- Enter على زرار بيطلّع [[click]] من غير أي [[mousedown]]. فلو كل شغلك على [[mousedown]]، مستخدم الكيبورد مش هيعرف يدوس.
- Tab عدّى من على الـ [[div]] وراح للخانة: شكله زرار، والكيبورد مش شايفه.
- [[el.value = "123456"]] دخّلت ٦ أرقام في خانة حدها ٤، يعني الاختبار بيجرّب حالة مستحيلة المستخدم يوصلها.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** زرار «ضيف للسلة» معمول بـ [[<div onclick>]]. اكتب اختبارين: واحد بينده من الكود، وواحد بالكيبورد ([[Tab]] وبعده [[Enter]]). شغّلهم على الـ [[div]]، وبعدين على [[<button>]] حقيقي.`, done: R`الـ [[div]] وقع في الكيبورد بس، والزرار عدّى الاتنين.`, sol: R`~~~html menu.html
<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<title>السلة</title>
<div class="btn" onclick="add()">ضيف للسلة</div>
<p>في السلة: <output>0</output></p>
<script>
function add() { document.querySelector("output").textContent++; }
</script>
</html>
~~~

وفي [[menu-fixed.html]] السطر ده بس: [[<button onclick="add()">ضيف للسلة</button>]].

~~~js menu.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

for (const file of ["menu.html", "menu-fixed.html"]) {
  test.describe(file, () => {
    test.beforeEach(({ page }) => page.goto(pathToFileURL($__btclick/$__{file}$__bt).href));

    test("from code", async ({ page }) => {
      await page.getByText("ضيف للسلة").evaluate((el) => el.click());
      await expect(page.locator("output")).toHaveText("1");
    });
    test("from the keyboard", async ({ page }) => {
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await expect(page.locator("output")).toHaveText("1");
    });
  });
}
~~~

~~~text npx playwright test click/menu.spec.mjs
  ok 1 › menu.html › from code
  x  2 › menu.html › from the keyboard
       Expected: "1"
       Received: "0"
  ok 3 › menu-fixed.html › from code
  ok 4 › menu-fixed.html › from the keyboard
~~~

[[<button>]] بيديك ببلاش: بياخد focus بـ Tab، وبيشتغل بـ Enter و Space، وقارئ الشاشة بيقول عليه «زرار». عشان تعمل ده بـ [[div]] محتاج [[tabindex]] و [[role]] و handler للكيبورد، ولسه هتنسى حاجة.

والاختبار الأول أخضر على النسختين، يعني مبيفرّقش بين صفحة ناس بتعرف تستخدمها وصفحة لأ.` },
            { lvl: 'تحدي', t: R`**قارن بالدليل:** زميلك اقترح يحل باج الملاحظة بـ [[setTimeout(() => document.querySelector(".note")?.focus(), 50)]] مكان [[e.preventDefault()]]. شغّل عليه نفس الاختبارات التلاتة، واكتبله رد في ٣ سطور.`, done: R`عندك ناتج الاختبارات على نسخته، والرد فيه السبب مش «مبحبش الـ setTimeout».`, sol: R`النسخة بتاعته، والباقي زي [[player-fixed.js]] بالظبط:

~~~js late.js (الجزء اللي اتغيّر)
  if (adding) {
    openNote(e.offsetX, e.offsetY);
    setTimeout(() => document.querySelector(".note")?.focus(), 50);
  }
~~~

و [[late.html]] نسخة من الصفحة بتنده [[late.js]]، و [[late.spec.mjs]] نفس الاختبارات التلاتة على [[late.html]].

~~~text npx playwright test click/late.spec.mjs
  ok 1 › pause stops the player
  x  2 › a note opens where I press, and takes what I type
  ok 3 › a press on the picture while playing only pauses
  1 failed
  2 passed
~~~

الرد:

> جرّبته، والاختبار التاني لسه بيقع: الخانة بتتشال في الـ blur قبل الـ 50ms، فمبقاش فيه حاجة ناخدلها focus.
> ولو شلنا الـ blur هنخسر تنضيف الخانات الفاضية، والحروف اللي بتتكتب في أول 50ms هتروح لمكان تاني.
> preventDefault على mousedown بيمنع نقل الـ focus من الأول، فمفيش سباق نكسبه أصلًا.

[[?.]] في اقتراحه علامة لوحدها: كاتبها عارف إن الخانة ممكن متبقاش موجودة. لما تلاقي نفسك بتكتبها، اسأل ليه ممكن تكون راحت.` },
          ],
          ref: [
            { t: "Playwright: Actions (click, dispatching events)", url: "https://playwright.dev/docs/input" },
            { t: "MDN: Element: mousedown event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/mousedown_event" },
            { t: "MDN: Event.preventDefault()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault" },
            { t: "Testing Library: user-event", url: "https://testing-library.com/docs/user-event/intro/" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`// the same order without a browser: a press reaches the parent's handler, then the button's
const button = new EventTarget(), stage = new EventTarget();
let playing = true;
stage.addEventListener("mousedown", () => { if (playing) playing = false; });
button.addEventListener("click", () => { playing = !playing; });
button.dispatchEvent(new Event("click"));
console.log("click only: playing =", playing);
playing = true;
stage.dispatchEvent(new Event("mousedown")); button.dispatchEvent(new Event("click"));
console.log("press then click: playing =", playing);`, expect: [R`click only: playing = false`, R`press then click: playing = true`] },
          ],
        },
      ]
    },
]);
