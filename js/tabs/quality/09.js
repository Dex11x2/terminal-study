// تكملة تاب quality: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/quality/01.js (شرح حقول الدرس في أوله)
MORE("quality", [
    {
      t: "قضايا: الأداة بتقول حاجة والصفحة حاجة تانية",
      l: 3,
      n: "حالات من اختبار صفحات بمتصفح أوتوماتيك: ضغطة راحت لعنصر تاني، وتمارين بتقبل أي إجابة، وصورة شاشة مزاحة والصفحة سليمة",
      goal: [R`لما أداة اختبار أو تصوير تقول «شغال» أو «بايظ»، تعرف تثبت في دقيقة الغلطة في الصفحة ولا في الأداة، قبل ما تعدّل سطر.`],
      lab: R`mkdir page-lab && cd page-lab
npm init -y
npm i -D @playwright/test   # الأمثلة بتشغّل Chrome المتسطب عندك، فمش محتاج تنزّل متصفح`,
      projects: [
        { lvl: 'صغير', t: R`كوبون بيتجرّب بالغلط [[wrong.js]]`, what: R`دالة بتقبل كوبونات الخصم في مكتبة، ومعاها ملف بياخد كل كوبون سليم ويولّد منه محاولات غلط (فاضي، ناقص حرف، زيادة حرف، المبلغ ناقص جنيه، بعد الميعاد بيوم). من درس «جرّب الإجابة الغلط الأول».`, done: R`الاختبارات بتقع على النسخة القديمة وبتقول السبب بالاسم، وبتعدّي كلها على المتصلّحة، ومن ضمنها محاولتين سليمتين.`, sol: R`## شكله

~~~text bash demo.sh
not ok 1 - SPRING10: يترفض (فاضي)
not ok 2 - SPRING10: يترفض (مسافات بس)
not ok 3 - SPRING10: يترفض (أول حرف)
not ok 4 - SPRING10: يترفض (ناقص آخر حرف)
ok 5 - SPRING10: يترفض (حرف زيادة)
ok 6 - SPRING10: يترفض (المبلغ ناقص جنيه)
not ok 7 - SPRING10: يترفض (بعد الميعاد بيوم)
ok 8 - SPRING10: يتقبل (آخر يوم وعلى الحد)
ok 9 - SPRING10: يتقبل (حروف صغيرة ومسافة)
not ok 10 - BOOKS25: يترفض (فاضي)
not ok 11 - BOOKS25: يترفض (مسافات بس)
not ok 12 - BOOKS25: يترفض (أول حرف)
not ok 13 - BOOKS25: يترفض (ناقص آخر حرف)
ok 14 - BOOKS25: يترفض (حرف زيادة)
ok 15 - BOOKS25: يترفض (المبلغ ناقص جنيه)
not ok 16 - BOOKS25: يترفض (بعد الميعاد بيوم)
ok 17 - BOOKS25: يتقبل (آخر يوم وعلى الحد)
ok 18 - BOOKS25: يتقبل (حروف صغيرة ومسافة)
# pass 8
# fail 10
---
# pass 18
# fail 0
~~~

## الكود

الملفات دي [[.js]] وفيها [[import]]، فقبلها: [[npm pkg set type=module]] في فولدر المشروع.

~~~js coupon.js
const COUPONS = [
  { code: "SPRING10", percent: 10, minTotal: 200, ends: "2027-03-31" },
  { code: "BOOKS25", percent: 25, minTotal: 500, ends: "2027-01-15" },
];

// يرجّع نسبة الخصم، أو null لو الكوبون مرفوض
export function discount(input, total, today) {
  const code = input.trim().toUpperCase();
  const c = COUPONS.find((c) => c.code.startsWith(code));
  if (!c) return null;
  if (total < c.minTotal) return null;
  return c.percent;
}

export { COUPONS };
~~~

~~~js wrong.js
// من كل كوبون سليم بنولّد محاولات غلط، كل واحدة ليها سبب
export function wrongTries(c) {
  const dayAfter = new Date(c.ends + "T00:00:00Z");
  dayAfter.setUTCDate(dayAfter.getUTCDate() + 1);
  const ok = { input: c.code, total: c.minTotal, today: c.ends };
  return [
    ["فاضي", { ...ok, input: "" }],
    ["مسافات بس", { ...ok, input: "   " }],
    ["أول حرف", { ...ok, input: c.code[0] }],
    ["ناقص آخر حرف", { ...ok, input: c.code.slice(0, -1) }],
    ["حرف زيادة", { ...ok, input: c.code + "0" }],
    ["المبلغ ناقص جنيه", { ...ok, total: c.minTotal - 1 }],
    ["بعد الميعاد بيوم", { ...ok, today: dayAfter.toISOString().slice(0, 10) }],
  ];
}

export function rightTries(c) {
  const ok = { input: c.code, total: c.minTotal, today: c.ends };
  return [
    ["آخر يوم وعلى الحد", ok],
    ["حروف صغيرة ومسافة", { ...ok, input: $__bt $__{c.code.toLowerCase()} $__bt }],
  ];
}
~~~

~~~js coupon.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { wrongTries, rightTries } from "./wrong.js";

const { discount, COUPONS } = await import(process.env.IMPL ?? "./coupon.js");

for (const c of COUPONS) {
  for (const [why, t] of wrongTries(c)) {
    test($__bt$__{c.code}: يترفض ($__{why})$__bt, () => {
      assert.equal(discount(t.input, t.total, t.today), null);
    });
  }
  for (const [why, t] of rightTries(c)) {
    test($__bt$__{c.code}: يتقبل ($__{why})$__bt, () => {
      assert.equal(discount(t.input, t.total, t.today), c.percent);
    });
  }
}
~~~

~~~js coupon-fixed.js
const COUPONS = [
  { code: "SPRING10", percent: 10, minTotal: 200, ends: "2027-03-31" },
  { code: "BOOKS25", percent: 25, minTotal: 500, ends: "2027-01-15" },
];

// يرجّع نسبة الخصم، أو null لو الكوبون مرفوض
export function discount(input, total, today) {
  const code = input.trim().toUpperCase();
  const c = COUPONS.find((c) => c.code === code);
  if (!c) return null;
  if (total < c.minTotal) return null;
  if (today > c.ends) return null;
  return c.percent;
}

export { COUPONS };
~~~

~~~bash demo.sh
node --test --test-reporter=tap coupon.test.js | grep -E "^(not )?ok|^# (pass|fail)"
echo "---"
IMPL=./coupon-fixed.js node --test --test-reporter=tap coupon.test.js | grep -E "^not ok|^# (pass|fail)"
~~~

## الشرح

النسخة القديمة شكلها سليم، ولو جرّبت [[SPRING10]] هتشتغل. اللي اتكشف:

- **كوبون فاضي بياخد خصم.** [["SPRING10".startsWith("")]] بـ [[true]]. يعني أي حد يدوس «طبّق» والخانة فاضية ياخد ١٠٪. و [[trim()]] بتخلّي المسافات زي الفاضي بالظبط.
- **حرف واحد كفاية** لنفس السبب.
- **تاريخ الانتهاء مكتوب في الداتا ومحدش بيبص عليه.** الكود بيقرا كأنه كامل، والسطر الناقص مبيبانش بالقراية. بيبان لما تجرّب اليوم اللي بعده.

ليه المحاولات بتتولّد من الكوبون نفسه مش مكتوبة بالإيد؟ لأن أي كوبون جديد هيتضاف لـ [[COUPONS]] هياخد التسع اختبارات من غير ما حد يفتكر.

**الحد من الناحيتين:** [[minTotal - 1]] لازم يترفض، و [[minTotal]] نفسه لازم يتقبل. و [[ends]] نفسه يتقبل، واليوم اللي بعده لأ. [[>]] بدل [[>=]] غلطة بحرف، ومبتبانش غير على الحد بالظبط.

**المحاولات السليمة مهمة زي الغلط.** من غيرهم، دالة بترفض كل الناس هتعدّي الاختبارات كلها.

**الغلطة الشائعة:** تصلّح بـ [[if (!code) return null]] وبس. الفاضي اتقفل، و [[S]] لسه بيعدّي. السبب [[startsWith]]، مش الفاضي.` },
        { lvl: 'صغير', t: R`مين اللي موسّع الصفحة؟ [[overflow.mjs]]`, what: R`سكربت بيفتح صفحة على كام عرض، ويقول اسم العنصر اللي محتواه طالع برّه الشاشة، وبكام بكسل ومن أنهي ناحية. مش بس «فيه سكرول بالعرض».`, done: R`مسك الاتنين المزروعين على 360، وسكت عن الجدول اللي ليه سكرول لوحده، والنسخة المتصلّحة رجّعت 0.`, sol: R`## شكله

~~~text bash demo.sh
360px
       div#filters طالع 5px من الشمال «رواياتتاريخأطفالعلومشعر»
       p#track طالع 213px من اليمين «https://track.example.co»
768px  سليم
1200px  سليم
exit 1
---
360px  سليم
768px  سليم
1200px  سليم
exit 0
~~~

## الكود

~~~html shop.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>مكتبة الركن</title>
<style>
  body { margin: 0; padding: 16px; font: 16px system-ui; }
  .row { display: flex; gap: 8px; }
  .row button { flex: none; padding: 10px 18px; }
  .code { white-space: nowrap; font-family: monospace; direction: ltr; }
  .table { overflow-x: auto; }
  .table table { min-width: 620px; }
</style>
</head>
<body>
  <h1>مكتبة الركن</h1>
  <div class="row" id="filters">
    <button>روايات</button><button>تاريخ</button><button>أطفال</button><button>علوم</button><button>شعر</button>
  </div>
  <p class="code" id="track">https://track.example.com/orders/2026/12/88120-riwayat-box</p>
  <div class="table"><table><tr><td>كتاب</td><td>السعر</td><td>الكمية</td></tr></table></div>
</body>
</html>
~~~

~~~js overflow.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const [file, ...widths] = process.argv.slice(2);
const url = pathToFileURL(path.resolve(file)).href;

// بيشتغل جوه الصفحة: محتوى مين خارج عن عرض الشاشة؟
function culprits() {
  const width = document.documentElement.clientWidth;
  const scrolls = (el) => getComputedStyle(el).overflowX !== "visible";
  const insideScroller = (el) => {
    for (let p = el; p && p !== document.body; p = p.parentElement) if (scrolls(p)) return true;
    return false;
  };

  const out = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (insideScroller(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(el);
    const r = range.getBoundingClientRect();
    if (r.width === 0) continue;
    const left = Math.round(-(r.left + scrollX));
    const right = Math.round(r.right + scrollX - width);
    if (left > 1 || right > 1) out.push({ el, left, right });
  }

  const deepest = out.filter((a) => !out.some((b) => b !== a && a.el.contains(b.el)));
  return deepest.map(({ el, left, right }) => {
    const name = el.tagName.toLowerCase() + (el.id ? "#" + el.id : "");
    const side = left > 1 ? $__bt$__{left}px من الشمال$__bt : $__bt$__{right}px من اليمين$__bt;
    return $__bt$__{name} طالع $__{side} «$__{el.textContent.trim().slice(0, 24)}»$__bt;
  });
}

const browser = await chromium.launch({ channel: "chrome" });
let bad = 0;
for (const w of widths.map(Number)) {
  const context = await browser.newContext({ viewport: { width: w, height: 800 }, isMobile: w < 600, hasTouch: w < 600 });
  const page = await context.newPage();
  await page.goto(url);
  const who = await page.evaluate(culprits);
  if (who.length) bad++;
  console.log($__bt$__{w}px  $__{who.length ? "" : "سليم"}$__bt);
  for (const line of who) console.log("       " + line);
  await context.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
~~~

~~~bash demo.sh
node overflow.mjs shop.html 360 768 1200
echo "exit $?"
echo "---"
node overflow.mjs shop-fixed.html 360 768 1200
echo "exit $?"
~~~

وفي [[shop-fixed.html]] سطرين بس اتغيّروا:

~~~css
.row { display: flex; flex-wrap: wrap; gap: 8px; }
.code { overflow-wrap: anywhere; font-family: monospace; direction: ltr; }
~~~

## الشرح

- **المفاجأة في الرقم التاني:** اللينك طالع ٢١٣ بكسل، والصفحة نفسها أعرض بـ ٥ بس. في صفحة [[rtl]] السكرول بيروح للشمال، فاللي بيطلع من **اليمين** بيتقص ومحدش يقدر يوصله. لو فحصك [[scrollWidth > clientWidth]] بس، كنت هتصلّح الزراير وتسيب اللينك مقصوص، والفحص أخضر.
- **[[Range]] بدل [[getBoundingClientRect]] على العنصر:** صندوق [[p]] عرضه مظبوط، والكلام جواه هو اللي طالع. [[selectNodeContents]] بيقيس المحتوى نفسه.
- **[[insideScroller]]:** الجدول العريض جوه [[overflow-x: auto]] ده قرار، مش غلطة. من غير الشرط ده الفحص هيزعق في كل مرة، وبعد أسبوع محدش هيقراه.
- **[[deepest]]:** لما زرار يطلع برّه، أبوه وجدّه كمان بيبانوا أعرض. بنقول أعمق واحد بس.
- **[[+ scrollX]]:** مع [[isMobile]] المتصفح بيزحزح الصفحة الأعرض كام بكسل من غير ما حد يلمسها، فالأرقام المقاسة من الشاشة بتغلط. بنرجّعها لإحداثيات الصفحة. من غيرها، الزراير مبتتمسكش خالص.

**الغلطة الشائعة:** [[body { overflow-x: hidden }]]. السكرول بيختفي، وآخر زرار في الصف بيختفي معاه.` },
        { lvl: 'متوسط', t: R`الزراير المتغطّية على ٣ مقاسات [[covered.mjs]]`, what: R`سكربت بياخد كام صفحة، ويفتح كل واحدة على موبايل وتابلت وديسكتوب، وينزل لكل زرار ولينك وخانة، ويقول مين واقف فوقه وفي كام نقطة. من درس «الضغطة راحت لعنصر تاني».`, done: R`على [[app.html]] طلّع الزراير المتغطّية ومين مغطّيها وخرج بـ 1، وعلى المتصلّحة خرج بـ 0 في التلات مقاسات.`, sol: R`## شكله

~~~text bash demo.sh
app.html 360:
   إلغاء طلب ٤٦ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٧ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٨ ← div#cookie-bar (3 من 3)
   إلغاء طلب ٤٩ ← div#cookie-bar (3 من 3)
   محادثة ← div#cookie-bar (3 من 3)
app.html 768:
   إلغاء طلب ٤٦ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٧ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٨ ← button.chat (3 من 3)
   إلغاء طلب ٤٩ ← button.chat (3 من 3)
app.html 1280:
   إلغاء طلب ٤٦ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٧ ← div.chat-area (3 من 3)
   إلغاء طلب ٤٨ ← button.chat (3 من 3)
   إلغاء طلب ٤٩ ← button.chat (3 من 3)
exit 1
---
app-fixed.html 360: سليم
app-fixed.html 768: سليم
app-fixed.html 1280: سليم
exit 0
~~~

## الكود

~~~html app.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلباتي</title>
<style>
  body { margin: 0; padding: 16px; font: 16px system-ui; }
  .order { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #ddd; }
  button { padding: 10px 14px; }
  .chat { position: fixed; left: 12px; bottom: 12px; width: 56px; height: 56px; border-radius: 50%; }
  .chat-area { position: fixed; left: 0; bottom: 0; width: 150px; height: 170px; }
  .bar { position: fixed; inset-inline: 0; bottom: 0; height: 40px; background: #1f2937; }
  @media (min-width: 700px) { .bar { display: none; } }
</style>
</head>
<body>
  <h1>طلباتي</h1>
  <div class="order"><span>طلب ٤١</span><button aria-label="إلغاء طلب ٤١">إلغاء</button></div>
  <div class="order"><span>طلب ٤٢</span><button aria-label="إلغاء طلب ٤٢">إلغاء</button></div>
  <div class="order"><span>طلب ٤٣</span><button aria-label="إلغاء طلب ٤٣">إلغاء</button></div>
  <div class="order"><span>طلب ٤٤</span><button aria-label="إلغاء طلب ٤٤">إلغاء</button></div>
  <div class="order"><span>طلب ٤٥</span><button aria-label="إلغاء طلب ٤٥">إلغاء</button></div>
  <div class="order"><span>طلب ٤٦</span><button aria-label="إلغاء طلب ٤٦">إلغاء</button></div>
  <div class="order"><span>طلب ٤٧</span><button aria-label="إلغاء طلب ٤٧">إلغاء</button></div>
  <div class="order"><span>طلب ٤٨</span><button aria-label="إلغاء طلب ٤٨">إلغاء</button></div>
  <div class="order"><span>طلب ٤٩</span><button aria-label="إلغاء طلب ٤٩">إلغاء</button></div>
  <div class="chat-area"><button class="chat" aria-label="محادثة">؟</button></div>
  <div class="bar" id="cookie-bar"></div>
</body>
</html>
~~~

~~~js covered.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const SIZES = [[360, 640], [768, 640], [1280, 640]];

// بيشتغل جوه الصفحة: أنهي زرار أو لينك متغطّي بعد ما ننزل له؟
function covered() {
  const nameOf = (el) => el.getAttribute("aria-label") || el.textContent.trim() || el.name || el.tagName;
  const label = (el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : el.className ? "." + el.className.split(" ")[0] : "");
  const result = [];
  for (const el of document.querySelectorAll("a[href], button, input, select, textarea, [role=button]")) {
    if (el.disabled || !el.checkVisibility()) continue;
    el.scrollIntoView({ block: "nearest" });
    const r = el.getBoundingClientRect();
    const points = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5]];
    const blockers = points
      .map(([x, y]) => document.elementFromPoint(r.left + r.width * x, r.top + r.height * y))
      .filter((top) => top && top !== el && !el.contains(top) && !top.closest("label")?.contains(el));
    if (blockers.length) result.push($__bt$__{nameOf(el)} ← $__{label(blockers[0])} ($__{blockers.length} من $__{points.length})$__bt);
  }
  return result;
}

const browser = await chromium.launch({ channel: "chrome" });
let bad = 0;
for (const file of process.argv.slice(2)) {
  for (const [width, height] of SIZES) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(pathToFileURL(path.resolve(file)).href);
    const list = await page.evaluate(covered);
    bad += list.length;
    console.log($__bt$__{file} $__{width}: $__{list.length ? "" : "سليم"}$__bt);
    for (const line of list) console.log("   " + line);
    await page.close();
  }
}
await browser.close();
process.exitCode = bad ? 1 : 0;
~~~

~~~html app-fixed.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلباتي</title>
<style>
  html { scroll-padding-bottom: 120px; }
  body { margin: 0; padding: 16px 16px 120px; font: 16px system-ui; }
  .order { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid #ddd; }
  button { padding: 10px 14px; }
  .chat-area { position: fixed; left: 12px; bottom: 12px; width: 56px; height: 56px; }
  .chat { width: 100%; height: 100%; border-radius: 50%; }
  .bar { position: fixed; inset-inline: 0; bottom: 0; height: 40px; background: #1f2937; }
  @media (max-width: 699px) { .chat-area { bottom: 52px; } }
  @media (min-width: 700px) { .bar { display: none; } }
</style>
</head>
<body>
  <h1>طلباتي</h1>
  <div class="order"><span>طلب ٤١</span><button aria-label="إلغاء طلب ٤١">إلغاء</button></div>
  <div class="order"><span>طلب ٤٢</span><button aria-label="إلغاء طلب ٤٢">إلغاء</button></div>
  <div class="order"><span>طلب ٤٣</span><button aria-label="إلغاء طلب ٤٣">إلغاء</button></div>
  <div class="order"><span>طلب ٤٤</span><button aria-label="إلغاء طلب ٤٤">إلغاء</button></div>
  <div class="order"><span>طلب ٤٥</span><button aria-label="إلغاء طلب ٤٥">إلغاء</button></div>
  <div class="order"><span>طلب ٤٦</span><button aria-label="إلغاء طلب ٤٦">إلغاء</button></div>
  <div class="order"><span>طلب ٤٧</span><button aria-label="إلغاء طلب ٤٧">إلغاء</button></div>
  <div class="order"><span>طلب ٤٨</span><button aria-label="إلغاء طلب ٤٨">إلغاء</button></div>
  <div class="order"><span>طلب ٤٩</span><button aria-label="إلغاء طلب ٤٩">إلغاء</button></div>
  <div class="chat-area"><button class="chat" aria-label="محادثة">؟</button></div>
  <div class="bar" id="cookie-bar"></div>
</body>
</html>
~~~

~~~bash demo.sh
node covered.mjs app.html
echo "exit $?"
echo "---"
node covered.mjs app-fixed.html
echo "exit $?"
~~~

## الشرح

تلات أسباب مختلفة، والناتج بيفرّقهم من غير ما تفتح الصفحة:

| الناتج | السبب |
|---|---|
| [[← div#cookie-bar]] | شريط ثابت، وآخر الصفحة مالوش مساحة تحته |
| [[← button.chat]] | زرار عايم فوق آخر صف |
| [[← div.chat-area]] | أخبثهم: صندوق **شفاف** 150×170 حوالين زرار 56×56. في الصورة مفيش حاجة باينة |

- **على 360 زرار المحادثة نفسه تحت الشريط.** الديسكتوب مبيظهرش ده، وعشان كده التلات مقاسات.
- **تلات نقط مش نقطة:** النص، وخُمس من كل ناحية. زرار متغطّي نصّه بيعدّي من فحص النص بس.
- **[[el.contains(top)]]:** أيقونة جوه الزرار مش غطا. و [[closest("label")]]: خانة جوه [[label]] الضغطة على الاسم بتوصل لها.
- **[[block: "nearest"]]** بينزّل أقل حاجة ممكنة، زي ما المتصفح بيعمل لما تتنقّل بـ Tab. فالطلبين ٤٦ و ٤٧ ممكن تنزل كمان وتوصل لهم بالماوس. ٤٨ و ٤٩ لأ: الصفحة خلصت.

**التصليح:** الصندوق بقى على قد الزرار، و [[padding-bottom]] في آخر الصفحة، و [[scroll-padding-bottom]] عشان أي نزول أوتوماتيك يقف فوق الشريط.

**اللي اترفض:** [[z-index]] أعلى للزراير. الزرار هيطلع فوق الشريط ويغطّي كلامه، والمشكلة اتنقلت.` },
        { lvl: 'متوسط', t: R`فورم بيتجرّب من وصفه [[prober.mjs]]`, what: R`سكربت بيقرا خانات الفورم ([[required]] و [[min]] و [[pattern]] و [[type]])، ويولّد منها القيم اللي المفروض تترفض، ويبعت الفورم بكل واحدة، ويقول أنهي اتقبلت.`, done: R`مسك ١٠ قيم غلط اتقبلت في [[booking.html]]، وصفر في المتصلّحة، وبيخرج بـ 2 لو القيم السليمة نفسها اترفضت.`, sol: R`## شكله

~~~text bash demo.sh
اتقبل  name   "   "  (مسافات بس)
اتقبل  name   "من"  (أقصر من الحد بحرف)
اتقبل  phone  "010000000009"  (حرف زيادة في الآخر)
اتقبل  phone  "x01000000000"  (كلام قدّامه)
اتقبل  email  "@example.com"  (من غير الاسم)
اتقبل  email  "mona@"  (من غير الدومين)
اتقبل  seats  ""  (فاضي)
اتقبل  seats  "0"  (أقل من الأدنى)
اتقبل  seats  "-5"  (سالب)
اتقبل  seats  "2.5"  (كسر)
16 محاولة غلط، 10 اتقبلوا
exit 1
---
18 محاولة غلط، 0 اتقبلوا
exit 0
~~~

## الكود

~~~html booking.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>حجز ورشة</title></head>
<body>
  <form id="booking" novalidate>
    <label>الاسم <input name="name" required minlength="3" value="منى علي"></label>
    <label>الموبايل <input name="phone" required pattern="01[0-9]{9}" value="01000000000"></label>
    <label>الإيميل <input name="email" type="email" required value="mona@example.com"></label>
    <label>عدد الكراسي <input name="seats" type="number" min="1" max="6" value="2"></label>
    <button>احجز</button>
  </form>
  <p id="result" role="status"></p>
  <script>
    booking.addEventListener("submit", (event) => {
      event.preventDefault();
      const f = booking.elements;
      const errors = [];
      if (!f.name.value) errors.push("اكتب الاسم");
      if (!/01[0-9]{9}/.test(f.phone.value)) errors.push("رقم الموبايل غلط");
      if (!f.email.value.includes("@")) errors.push("الإيميل غلط");
      if (Number(f.seats.value) > 6) errors.push("أقصى عدد ٦");
      result.textContent = errors.length ? errors.join("، ") : "تم الحجز";
    });
  </script>
</body>
</html>
~~~

~~~js prober.mjs
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const [file, okText] = process.argv.slice(2);
const url = pathToFileURL(path.resolve(file)).href;

// من وصف الحقل نفسه بنطلّع القيم اللي المفروض تترفض
function wrongValues(f) {
  const out = [];
  if (f.required) out.push(["فاضي", ""], ["مسافات بس", "   "]);
  if (f.minLength > 0) out.push(["أقصر من الحد بحرف", f.value.slice(0, f.minLength - 1)]);
  if (f.pattern) out.push(["حرف زيادة في الآخر", f.value + "9"], ["كلام قدّامه", "x" + f.value]);
  if (f.type === "email") out.push(["من غير الاسم", "@example.com"], ["من غير الدومين", "mona@"]);
  if (f.type === "number") {
    out.push(["فاضي", ""]);
    if (f.min !== "") out.push(["أقل من الأدنى", String(Number(f.min) - 1)], ["سالب", "-5"]);
    if (f.max !== "") out.push(["أكبر من الأقصى", String(Number(f.max) + 1)]);
    out.push(["كسر", String(Number(f.value) + 0.5)]);
  }
  return out;
}

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(url);
const fields = await page.$$eval("form input", (els) =>
  els.map((e) => ({
    name: e.name, type: e.type, value: e.value, required: e.required,
    minLength: e.minLength, pattern: e.pattern, min: e.min, max: e.max,
  })));

const accepted = async (name, value) => {
  await page.goto(url);
  if (name) await page.locator($__bt[name="$__{name}"]$__bt).fill(value);
  await page.locator("form button").click();
  return (await page.getByRole("status").textContent()).includes(okText);
};

if (!(await accepted())) {
  console.log("القيم السليمة نفسها اترفضت: الفحص ملوش معنى");
  process.exitCode = 2;
} else {
  let holes = 0, tried = 0;
  for (const f of fields) {
    for (const [why, value] of wrongValues(f)) {
      tried++;
      if (await accepted(f.name, value)) {
        holes++;
        console.log($__btاتقبل  $__{f.name.padEnd(6)} $__{JSON.stringify(value)}  ($__{why})$__bt);
      }
    }
  }
  console.log($__bt$__{tried} محاولة غلط، $__{holes} اتقبلوا$__bt);
  process.exitCode = holes ? 1 : 0;
}
await browser.close();
~~~

~~~html booking-fixed.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>حجز ورشة</title></head>
<body>
  <form id="booking" novalidate>
    <label>الاسم <input name="name" required minlength="3" value="منى علي"></label>
    <label>الموبايل <input name="phone" required pattern="01[0-9]{9}" value="01000000000"></label>
    <label>الإيميل <input name="email" type="email" required value="mona@example.com"></label>
    <label>عدد الكراسي <input name="seats" type="number" required min="1" max="6" value="2"></label>
    <button>احجز</button>
  </form>
  <p id="result" role="status"></p>
  <script>
    booking.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = booking.elements.name;
      name.setCustomValidity(name.value.trim().length < 3 ? "٣ حروف على الأقل" : "");
      const wrong = [...booking.elements].filter((el) => !el.checkValidity());
      result.textContent = wrong.length
        ? wrong.map((el) => $__bt$__{el.labels[0].textContent.trim()}: $__{el.validationMessage}$__bt).join("، ")
        : "تم الحجز";
    });
  </script>
</body>
</html>
~~~

~~~bash demo.sh
node prober.mjs booking.html "تم الحجز"
echo "exit $?"
echo "---"
node prober.mjs booking-fixed.html "تم الحجز"
echo "exit $?"
~~~

## الشرح

الخانات في [[booking.html]] مكتوب عليها القواعد صح. بس [[novalidate]] قفل فحص المتصفح، والـ JavaScript كتب القواعد من الأول بإيده، وناقصة:

- **[[/01[0-9]{9}/]] من غير [[^]] و [[$]]** بتقبل أي كلام **جواه** رقم. الـ attribute اللي اسمه [[pattern]] بيقفل الطرفين لوحده، والـ regex في الكود لأ.
- **[[Number("") > 6]]** بتطلع [[false]]، فالفاضي عدّى. و [[0]] و [[-5]] مفيش حد سأل عنهم.
- **[[includes("@")]]** بتقبل [[@example.com]].

**التصليح:** بدل ما تكتب القواعد مرتين، اسأل الخانة: [[checkValidity()]]. القواعد بقت في مكان واحد. وحاجة واحدة الـ HTML مبيعرفهاش: «٣ مسافات» طولها ٣، فـ [[minlength]] بيقبلها. دي بـ [[setCustomValidity]].

- **أول محاولة بالقيم السليمة.** لو اترفضت، كل «اترفض» بعدها ملوش معنى: يمكن الزرار مش شغال أصلًا. ده exit 2: «معرفتش أفحص»، غير exit 1: «فيه خرم».
- **الصفحة بتتفتح من الأول لكل محاولة،** عشان رسالة المحاولة اللي فاتت متتقريش على إنها رد الجديدة.

**الغلطة الشائعة:** تطمّن لما الفورم يبقى مقفول. ده بيساعد اليوزر بس. السيرفر لازم يفحص لوحده، لأن أي حد يقدر يبعت له من غير الصفحة.` },
        { lvl: 'كبير', t: R`دكتور الصفحات [[page-doctor]]`, what: R`أداة بتاخد فولدر فيه صفحات، تشغّل له سيرفر، وتعدّي على كل صفحة بخمس فحوصات: أخطاء وملفات ناقصة، وزراير متغطّية، وصفحة أعرض من الموبايل، وزراير ميتة، ولينكات مكسورة. ومعاها صفحة مريضة لكل فحص، واختبار بيثبت إن كل فحص بيمسك مرضه **وبس**.`, done: R`خمس صفحات مريضة وكل واحدة اتقال مرضها بالاسم، والسليمة ساكتة، والاختبارات ٦ من ٦، ولو قفلت أي فحص اختبار واحد بيقع.`, ext: R`ضيف فحص سادس للصور من غير [[alt]]، بصفحة مريضة واختبار. أو خلّيه يكتب [[REPORT=report.json]] ويقارنه بتقرير إمبارح: يقول الجديد بس. أو شغّله في GitHub Actions على كل push.`, sol: R`## شكله

~~~text bash demo.sh
✗ covered.html
    covered: 360: «كمّل الشراء» تحت div#bar
    covered: 1280: «كمّل الشراء» تحت div#bar
✗ dead.html
    deadButtons: «رجّع الأصلي» بتدوس ومفيش حاجة بتحصل
✗ errors.html
    errors: error: Cannot set properties of null (setting 'textContent')
    errors: 404 /missing.png
✓ healthy.html
✗ links.html
    links: «الرئيسية» لينك مالوش مكان
    links: «الفصل التاسع» بيشاور على #chapter-9 ومش موجود
    links: لينك لصفحة /about.html بيرجّع 404
✗ overflow.html
    overflow: الصفحة أعرض من الموبايل بـ 348px
6 صفحة، 5 فيها مشاكل
exit 1
---
ok 1 - healthy.html: سليمة
ok 2 - errors.html: errors
ok 3 - covered.html: covered
ok 4 - overflow.html: overflow
ok 5 - dead.html: deadButtons
ok 6 - links.html: links
# pass 6
# fail 0
~~~

## الكود

~~~text الفولدر
page-doctor/
  doctor.mjs        الأمر والتقرير
  checks.mjs        الخمس فحوصات
  serve.mjs         سيرفر صغير للفولدر
  doctor.test.mjs   كل صفحة مريضة ومرضها
  site/             ٦ صفحات تجربة
~~~

~~~js doctor.mjs
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { CHECKS } from "./checks.mjs";
import { serve } from "./serve.mjs";

export async function examine(dir, files) {
  const site = await serve(dir);
  const browser = await chromium.launch({ channel: "chrome" });
  const report = {};
  try {
    for (const file of files) {
      const results = await Promise.all(
        Object.entries(CHECKS).map(async ([name, check]) => [name, await check(browser, site.base + file)]),
      );
      report[file] = Object.fromEntries(results.filter(([, found]) => found.length));
    }
  } finally {
    await browser.close();
    site.close();
  }
  return report;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2];
  const files = fs.readdirSync(dir).filter((f) => path.extname(f) === ".html").sort();
  if (!files.length) {
    console.error($__btمفيش صفحات html في $__{dir}$__bt);
    process.exit(2);
  }
  const report = await examine(dir, files);
  let sick = 0;
  for (const [file, problems] of Object.entries(report)) {
    const names = Object.keys(problems);
    if (names.length) sick++;
    console.log($__bt$__{names.length ? "✗" : "✓"} $__{file}$__bt);
    for (const name of names) for (const line of problems[name]) console.log($__bt    $__{name}: $__{line}$__bt);
  }
  console.log($__bt$__{files.length} صفحة، $__{sick} فيها مشاكل$__bt);
  if (process.env.REPORT) fs.writeFileSync(process.env.REPORT, JSON.stringify(report, null, 2));
  process.exitCode = sick ? 1 : 0;
}
~~~

~~~js checks.mjs
const PHONE = { width: 360, height: 640 };
const DESKTOP = { width: 1280, height: 720 };

async function open(browser, viewport = DESKTOP) {
  const page = await browser.newPage({ viewport });
  await page.route("**/favicon.ico", (route) => route.fulfill({ status: 204 }));
  return page;
}

// كل فحص بعد كده: بياخد browser وعنوان الصفحة، ويرجّع array فيها جملة لكل مشكلة
async function errors(browser, url) {
  const page = await open(browser);
  const found = [];
  page.on("pageerror", (e) => found.push($__bterror: $__{e.message}$__bt));
  page.on("response", (r) => { if (r.status() >= 400) found.push($__bt$__{r.status()} $__{new URL(r.url()).pathname}$__bt); });
  await page.goto(url, { waitUntil: "load" });
  await page.close();
  return found;
}

async function covered(browser, url) {
  const found = new Set();
  for (const viewport of [PHONE, DESKTOP]) {
    const page = await open(browser, viewport);
    await page.goto(url);
    const names = await page.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll("a[href], button, input, select, textarea")) {
        if (el.disabled || !el.checkVisibility()) continue;
        el.scrollIntoView({ block: "nearest" });
        const r = el.getBoundingClientRect();
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (top && top !== el && !el.contains(top) && !top.closest("label")?.contains(el)) {
          out.push($__bt«$__{el.getAttribute("aria-label") || el.textContent.trim() || el.name}» تحت $__{top.tagName.toLowerCase()}$__{top.id ? "#" + top.id : ""}$__bt);
        }
      }
      return out;
    });
    for (const n of names) found.add($__bt$__{viewport.width}: $__{n}$__bt);
    await page.close();
  }
  return [...found];
}

async function overflow(browser, url) {
  const page = await open(browser, PHONE);
  await page.goto(url);
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.close();
  return extra > 0 ? [$__btالصفحة أعرض من الموبايل بـ $__{extra}px$__bt] : [];
}

async function deadButtons(browser, url) {
  const page = await open(browser);
  await page.goto(url);
  const count = await page.locator("button:visible:enabled").count();
  const found = [];
  for (let i = 0; i < count; i++) {
    await page.goto(url);
    const button = page.locator("button:visible:enabled").nth(i);
    const name = (await button.getAttribute("aria-label")) || (await button.textContent()).trim();
    let alive = false;
    const wake = () => { alive = true; };
    page.on("request", wake);
    page.on("dialog", (d) => { wake(); d.dismiss().catch(() => {}); });
    await page.evaluate(() => {
      window.changes = 0;
      const seen = () => { window.changes++; };
      new MutationObserver(seen).observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
      for (const type of ["input", "scroll", "toggle", "copy"]) document.addEventListener(type, seen, true);
    });
    const clicked = await button.click({ timeout: 1500 }).then(() => true, () => false);
    await page.waitForTimeout(300);
    const changes = await page.evaluate(() => window.changes).catch(() => 1);
    page.removeAllListeners("request");
    page.removeAllListeners("dialog");
    if (clicked && !alive && !changes) found.push($__bt«$__{name}» بتدوس ومفيش حاجة بتحصل$__bt);
  }
  await page.close();
  return found;
}

async function links(browser, url) {
  const page = await open(browser);
  await page.goto(url);
  const found = await page.evaluate(() => [...document.querySelectorAll("a")].flatMap((a) => {
    const href = a.getAttribute("href");
    const name = a.textContent.trim();
    if (!href || href === "#") return [$__bt«$__{name}» لينك مالوش مكان$__bt];
    if (href.startsWith("#") && !document.getElementById(decodeURIComponent(href.slice(1)))) return [$__bt«$__{name}» بيشاور على $__{href} ومش موجود$__bt];
    return [];
  }));
  const pages = await page.evaluate(() => [...new Set([...document.querySelectorAll("a[href]")]
    .filter((a) => a.origin === location.origin && a.pathname !== location.pathname)
    .map((a) => a.origin + a.pathname))]);
  for (const target of pages) {
    const res = await page.request.get(target);
    if (!res.ok()) found.push($__btلينك لصفحة $__{new URL(target).pathname} بيرجّع $__{res.status()}$__bt);
  }
  await page.close();
  return found;
}

export const CHECKS = { errors, covered, overflow, deadButtons, links };
~~~

~~~js serve.mjs
import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png" };

export async function serve(dir) {
  const root = path.resolve(dir);
  const server = http.createServer(async (req, res) => {
    const name = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const file = path.join(root, name);
    const inside = file.startsWith(root + path.sep);
    const body = inside ? await fs.readFile(file).catch(() => null) : null;
    res.writeHead(body ? 200 : 404, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" });
    res.end(body ?? "not found");
  });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  return { base: $__bthttp://127.0.0.1:$__{server.address().port}/$__bt, close: () => server.close() };
}
~~~

~~~js doctor.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { examine } from "./doctor.mjs";

// كل صفحة فيها مرض واحد: المفروض فحصها بس هو اللي يتكلم
const EXPECTED = {
  "healthy.html": [],
  "errors.html": ["errors"],
  "covered.html": ["covered"],
  "overflow.html": ["overflow"],
  "dead.html": ["deadButtons"],
  "links.html": ["links"],
};

const report = await examine("site", Object.keys(EXPECTED));

for (const [file, checks] of Object.entries(EXPECTED)) {
  test($__bt$__{file}: $__{checks.join() || "سليمة"}$__bt, () => {
    assert.deepEqual(Object.keys(report[file]), checks);
  });
}
~~~

~~~html site/healthy.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سليمة</title>
</head>
<body>
<h1 id="top">المكتبة</h1>
<button id="more">المزيد</button> <button id="send">ابعت</button>
<p id="box" hidden>كتب جديدة كل أسبوع.</p>
<a href="#top">لفوق</a> <a href="links.html">صفحة تانية</a>
<script>
  more.addEventListener("click", () => { box.hidden = !box.hidden; });
  send.addEventListener("click", () => fetch("healthy.html"));
</script>
</body>
</html>
~~~

~~~html site/errors.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أخطاء</title>
</head>
<body>
<h1>عروض</h1>
<img src="missing.png" alt="عرض الأسبوع">
<script>document.querySelector("#offers").textContent = "خصم";</script>
</body>
</html>
~~~

~~~html site/covered.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متغطّي</title>
<style>#bar { position: fixed; inset: auto 0 0; height: 90px; background: #1f2937; }</style>
</head>
<body>
<h1>الدفع</h1>
<div style="height: 1500px"></div>
<a href="healthy.html">كمّل الشراء</a>
<div id="bar"></div>
</body>
</html>
~~~

~~~html site/overflow.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أعرض</title>
<style>table { width: 700px; }</style>
</head>
<body>
<h1>الأسعار</h1>
<table><tr><td>كتاب</td><td>١٢٠</td></tr></table>
</body>
</html>
~~~

~~~html site/dead.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>زرار ميت</title>
</head>
<body>
<h1>الإعدادات</h1>
<button id="save">احفظ</button> <button id="reset">رجّع الأصلي</button>
<p id="msg"></p>
<script>save.addEventListener("click", () => { msg.textContent = "اتحفظ"; });</script>
</body>
</html>
~~~

~~~html site/links.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لينكات</title>
</head>
<body>
<h1 id="start">الفهرس</h1>
<a href="#">الرئيسية</a>
<a href="#chapter-9">الفصل التاسع</a>
<a href="about.html">عن المكتبة</a>
<a href="healthy.html">الكتب</a>
</body>
</html>
~~~

~~~bash demo.sh
node doctor.mjs site
echo "exit $?"
echo "---"
node --test --test-reporter=tap doctor.test.mjs | grep -E "^(not )?ok|^# (pass|fail)"
~~~

محتاج [[npm i -D @playwright/test]] و Chrome متسطب، و [[package.json]] فيه [["type": "module"]].

## الشرح

**١. ليه سيرفر مش [[file://]]؟** عشان [[fetch]]، والـ modules، ولينك زي [[/about.html]] بيشتغلوا زي الموقع الحقيقي. بورت [[0]] معناه «أي بورت فاضي»، فالأداة مبتتخانقش مع سيرفر شغال عندك.

**٢. [[inside]] في السيرفر:** من غيره عنوان فيه [[..]] يقدر يقرا ملفات برّه الفولدر. حتى أداة على جهازك تستاهل السطر ده.

**٣. الزرار الميت:** بيدوس وبعدها بيسأل: DOM اتغيّر؟ طلب طلع؟ dialog فتح؟ خانة اتغيّرت؟ سكرول؟ لو ولا واحدة خلال ٣٠٠ مللي، يبقى ميت. وبيفتح الصفحة من الأول لكل زرار، لأن زرار ممكن يخفي اللي بعده.

**٤. الأخطاء بتتسمع قبل [[goto]].** لو ركّبت الـ listener بعد ما الصفحة تفتح، هتفوتك أخطاء التحميل كلها.

**٥. الفحوصات الخمسة بتشتغل مع بعض على كل صفحة** ([[Promise.all]])، وكل واحد في تاب لوحده. نزلت من ٤٠ ثانية لـ ٢٢ على ست صفحات، على جهاز كان مشغول.

**٦. الاختبار بيقارن بـ [[deepEqual]] مش [[includes]].** يعني «الفحص مسك مرضه» و «باقي الفحوصات سكتت». فحص بيزعق على كل صفحة هيمسك المرض برضه، ومالوش لازمة.

### اتأكدنا إن الاختبار نفسه بيمسك

قفلنا كل فحص لوحده (خلّيناه يرجّع array فاضية) وشغّلنا الاختبار:

~~~text خمس تجارب
errors off:      not ok 2 - errors.html: errors
covered off:     not ok 3 - covered.html: covered
overflow off:    not ok 4 - overflow.html: overflow
deadButtons off: not ok 5 - dead.html: deadButtons
links off:       not ok 6 - links.html: links
~~~

**حدوده:** زرار بيكتب في [[localStorage]] بس من غير أي أثر على الشاشة هيتقال عليه ميت. وده غالبًا عيب حقيقي: اليوزر داس ومشافش رد. و [[overflow]] هنا بيقيس السكرول بس؛ المقصوص من اليمين في صفحة [[rtl]] عايز أداة [[overflow.mjs]] اللي فوق.

**الغلطة الشائعة:** تشغّله على موقع مش بتاعك. ده بيدوس على **كل** الزراير، ومنها «احذف». شغّله على نسخة تجربة وداتا تجربة.` },
        { lvl: 'فكرة', t: R`أداتين على نفس الصفحة [[compare.mjs]]`, what: R`صفحة بتكتب اللي شايفاه (العرض، شريط السكرول، الـ dark mode…)، وسكربت بيفتحها بـ Chrome لوحده وبـ Playwright، ويحط الإجابتين جنب بعض. عشان لما صورة تطلع غريبة تعرف الأداة قالت للصفحة إيه.`, done: R`جدول فيه عمود لكل أداة وعمود [[same]]، وتقدر تشرح كل [[false]].`, ext: R`ضيف عمود تالت لموبايل Playwright ([[devices]]، وخُد منها «Pixel 7»)، وعمود رابع لمتصفحك انت: افتح الصفحة واقرا [[document.body.dataset.facts]] من الـ Console. وبعدها اكتب config يخلّي Playwright أقرب ما يمكن لمتصفحك.`, sol: R`## شكله

~~~text عرض 390
┌─────────────┬──────────────────────┬────────────┬───────┐
│ (index)     │ chrome --window-size │ playwright │ same  │
├─────────────┼──────────────────────┼────────────┼───────┤
│ innerWidth  │ 504                  │ 390        │ false │
│ clientWidth │ 489                  │ 390        │ false │
│ scrollbar   │ 15                   │ 0          │ false │
│ dpr         │ 1                    │ 1          │ true  │
│ hover       │ true                 │ true       │ true  │
│ touch       │ false                │ false      │ true  │
│ dark        │ true                 │ false      │ false │
│ motion      │ true                 │ true       │ true  │
└─────────────┴──────────────────────┴────────────┴───────┘
~~~

~~~text عرض 1280
┌─────────────┬──────────────────────┬────────────┬───────┐
│ (index)     │ chrome --window-size │ playwright │ same  │
├─────────────┼──────────────────────┼────────────┼───────┤
│ innerWidth  │ 1262                 │ 1280       │ false │
│ clientWidth │ 1247                 │ 1280       │ false │
│ scrollbar   │ 15                   │ 0          │ false │
│ dpr         │ 1                    │ 1          │ true  │
│ hover       │ true                 │ true       │ true  │
│ touch       │ false                │ false      │ true  │
│ dark        │ true                 │ false      │ false │
│ motion      │ true                 │ true       │ true  │
└─────────────┴──────────────────────┴────────────┴───────┘
~~~

## الكود

~~~html widths.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>قياس</title>
<style>body { margin: 0; font: 16px system-ui; } main { height: 2000px; }</style></head>
<body><main></main>
<script>
  const facts = {
    innerWidth, clientWidth: document.documentElement.clientWidth,
    scrollbar: innerWidth - document.documentElement.clientWidth,
    dpr: devicePixelRatio, hover: matchMedia("(hover: hover)").matches,
    touch: navigator.maxTouchPoints > 0, dark: matchMedia("(prefers-color-scheme: dark)").matches,
    motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
  document.body.dataset.facts = JSON.stringify(facts);
</script></body></html>
~~~

~~~js compare.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const url = pathToFileURL(path.resolve(process.argv[2] ?? "widths.html")).href;
const width = Number(process.argv[3] ?? 390);
const height = 800;
const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";

// ١) Chrome لوحده بـ headless ومن غير أي مكتبة
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "compare-"));
const html = execFileSync(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", $__bt--user-data-dir=$__{profile}$__bt,
  $__bt--window-size=$__{width},$__{height}$__bt, "--dump-dom", url,
], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const json = html.match(/data-facts="([^"]*)"/)[1].replaceAll("&quot;", '"');
const plain = JSON.parse(json);

// ٢) نفس الصفحة بمحاكاة Playwright
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(url);
const emulated = await page.evaluate(() => JSON.parse(document.body.dataset.facts));
await browser.close();

console.table(Object.fromEntries(Object.keys(plain).map((k) => [
  k, { "chrome --window-size": plain[k], playwright: emulated[k], same: plain[k] === emulated[k] },
])));
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
~~~

على Linux: [[CHROME=/usr/bin/google-chrome node compare.mjs]]. وعلى Mac المسار جوه [[/Applications/Google Chrome.app/Contents/MacOS/]].

## الشرح

اتجرّب على Windows و Chrome 159. أربع فروق، وكل واحد ممكن يضيّع منك ساعة:

- **390 بقت 504.** شباك Chrome على Windows ليه أقل عرض، حتى وهو headless. يعني صورة «الموبايل» اللي بـ [[--window-size=390]] مش موبايل، ومقصوصة كمان. Playwright بيحدّد عرض الصفحة نفسها، فـ 390 يعني 390.
- **1280 بقت 1262.** [[--window-size]] بيقيس الشباك بحوافه، مش الصفحة.
- **شريط السكرول 15 و 0.** Playwright بيخفيه في الـ headless. فـ [[100vw]] عندك أعرض من الصفحة، وعنده مظبوطة: غلطة بتشوفها انت والاختبار مش شايفها.
- **[[dark]] مختلفة.** Chrome بياخدها من إعدادات ويندوز، و Playwright بيثبّتها على الفاتح لحد ما تكتب [[colorScheme: "dark"]].

مفيش أداة «صح». Playwright ثابت، فالاختبار بيدّي نفس النتيجة عند الكل. ومتصفحك هو اللي الناس شايفاه. الجدول ده بيقولك الفرق فين لما الاتنين يختلفوا.

**الغلطة الشائعة:** تصلّح الصفحة قبل ما تعرف الأداة قالت لها إيه.` },
      ],
      items: [
        {
          cmd: "الضغطة راحت لعنصر تاني",
          title: R`«الزرار مش شغال»، والاختبار هو اللي داس على حاجة تانية`,
          pre: [{ to: "quality/getByRole و expect(page)", why: R`بتلاقي العنصر بالدور والاسم. هنا هنشوف إمتى بيلاقي واحد تاني` }, "quality/playwright.config.ts"],
          learn: R`تعرف الضغطة وقعت على إيه بالظبط، وتفرّق بين غلطة في الاختبار وغلطة في الصفحة نفسها اليوزر هيقابلها.`,
          out: R`تلات اختبارات خضرا وكل واحد داس على عنصر غلط، وبعدها نفس التلاتة متصلّحين: اتنين كانوا غلطة اختبار، وواحد كان باج حقيقي في الصفحة.`,
          desc: R`صفحة إعدادات فيها زرار «حفظ» وسويتش وزرار «إضافة رابط». كتبنا تلات اختبارات، وكلهم أخضر، بس لما طبعنا حالة الصفحة بعد كل ضغطة: اتحفظت الصفحة كلها بدل الكارت، والسويتش متحركش، واتفتح إعلان بدل ما يتضاف رابط.

[[click()]] بيرجع بنجاح لما **الضغطة تتنفّذ**. مبيقولش إنها وقعت على اللي في دماغك، ولا إن حاجة اتغيّرت.`,
          example: R`import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
const file = process.env.PAGE ?? "page.html";
test.beforeEach(({ page }) => page.goto(pathToFileURL(file).href));
const stack = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2)
    .map((e) => e.tagName.toLowerCase() + (e.id && "#" + e.id));
});
test("saves the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("اتحفظ الكارت");
});`,
          try: R`خد أي اختبار عندك فيه [[click()]] وبعده مفيش [[expect]] على حاجة اتغيّرت في الصفحة. زوّد السطر. ولو وقع، اطبع [[stack(locator)]] قبل الضغطة وشوف مين فوق.`,
          flag: "script",
          deep: {
            why: R`الوقت بيضيع في المكان الغلط: بتقرا كود الزرار ساعة وهو سليم. أو العكس وأسوأ: تزوّد [[force: true]] عشان الاختبار يعدّي، والزرار فعلًا متغطّي عند الناس ومحدش قادر يدوسه.`,
            how: R`المتصفح مبيدوسش على «عنصر»، بيدوس على **نقطة**. واللي فوق في النقطة دي هو اللي بياخد الضغطة. عشان كده Playwright بيعمل قبل كل [[click()]] فحوصات: العنصر ظاهر، وثابت، وشغال، وهو (أو حاجة جواه) اللي فوق في نقطة الضغط. لو حد تاني فوق، بيستنى ويعيد لحد ما الوقت يخلص، وبيكتبلك مين: [[intercepts pointer events]].

[[force: true]] بيشيل الفحوصات دي، فالضغطة بتروح للي فوق في سكوت. وأدوات تانية كتير بتدوس بالإحداثيات ومبتفحصش أصلًا.`,
            when: R`أول ما حد (أو أداة) يقول «دوست ومحصلش حاجة». وكل ما تلاقي نفسك هتكتب [[force: true]] أو [[.first()]] أو [[dispatchEvent("click")]].`,
            mistakes: R`تصدّق إن الأمر رجع من غير error. [[force: true]] كحل أول. [[.first()]] عشان تسكّت رسالة [[strict mode]]. تزوّد [[waitForTimeout]] والمشكلة مش توقيت. و [[dispatchEvent("click")]] على زرار متغطّي: بيشغّل الـ handler ويثبت إن الكود شغال، مش إن اليوزر يقدر يوصله.`
          },
          teach: R`## الصفحة

~~~html page.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>إعدادات المتجر</title>
<style>
  body { margin: 0; padding: 24px; font: 16px system-ui; min-height: 600px; }
  .switch { position: relative; display: inline-block; width: 44px; height: 24px; vertical-align: middle; }
  .switch input { position: absolute; inset: 0; margin: 0; opacity: 0; }
  .track { position: absolute; inset: 0; border-radius: 12px; background: #94a3b8; }
  input:checked + .track { background: #0f766e; }
  #add { position: fixed; left: 24px; bottom: 24px; }
  #promo { position: fixed; left: 0; bottom: 0; width: 260px; height: 110px; background: #fde68a; }
</style>
</head>
<body>
  <nav><button id="all">حفظ الكل</button></nav>
  <main id="card">جاري التحميل…</main>
  <p>إشعارات الإيميل
    <span class="switch">
      <input id="mail" type="checkbox" aria-label="إشعارات الإيميل">
      <span class="track"></span>
    </span>
  </p>
  <button id="add">إضافة رابط</button>
  <div id="promo">عرض الأسبوع <button id="close">إخفاء العرض</button></div>
  <p role="status" id="status">مفيش حاجة اتعملت</p>
<script>
  const say = (text) => { document.querySelector("#status").textContent = text; };
  setTimeout(() => {
    document.querySelector("#card").innerHTML = '<button id="save">حفظ</button>';
    document.querySelector("#save").onclick = () => say("اتحفظ الكارت");
  }, 800);
  document.querySelector("#all").onclick = () => say("اتحفظت كل الصفحة");
  document.querySelector("#add").onclick = () => say("اتضاف رابط");
  document.querySelector("#promo").onclick = () => say("فتحت العرض");
  document.querySelector("#close").onclick = (e) => { e.stopPropagation(); document.querySelector("#promo").remove(); };
</script>
</body>
</html>
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  timeout: 5000,
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

- [[channel: "chrome"]] بيشغّل Chrome اللي متسطب عندك، فمش محتاج تنزّل متصفح Playwright.
- [[actionTimeout]] مهم هنا: من غيره الضغطة بتستنى لحد ما وقت الاختبار كله يخلص، والرسالة بتبقى [[Test timeout of 5000ms exceeded.]] وبس. بيه بتشوف **السبب**.

## الاختبارات اللي بتكدب

~~~js tests/wrong.spec.mjs
import { test } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("page.html").href));
const status = async (page) => console.log("   status:", await page.getByRole("status").textContent());

test("save the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ" }).click();
  await status(page);
});

test("turn the switch on", async ({ page }) => {
  await page.locator(".track").click();
  console.log("   checked:", await page.getByRole("checkbox").isChecked());
});

test("add a link", async ({ page }) => {
  await page.getByRole("button", { name: "إضافة رابط" }).click({ force: true });
  await status(page);
});
~~~

~~~text npx playwright test wrong
   status: اتحفظت كل الصفحة
  ok 1 tests\wrong.spec.mjs:7:1 › save the card (695ms)
   checked: false
  ok 2 tests\wrong.spec.mjs:12:1 › turn the switch on (228ms)
   status: فتحت العرض
  ok 3 tests\wrong.spec.mjs:17:1 › add a link (191ms)

  3 passed (2.0s)
~~~

تلاتة أخضر، وتلاتة غلط. ومن غير سطور الطباعة مكناش هنعرف.

---

## ترتيب الفحص

**١. اقرا الصفحة بعد الضغطة، مش رجوع الأمر.** إيه اللي اتغيّر فعلًا؟ لو اتغيّرت حاجة **تانية** (حالتنا الأولى والتالتة)، يبقى الضغطة شغالة وراحت لغيره. ولو متغيّرش أي حاجة، ممكن تكون وقعت على عنصر مالوش handler (التانية).

**٢. مين فوق في النقطة دي؟** ده بيقفل نص الاحتمالات في سطر:

~~~js
const stack = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return document.elementsFromPoint(r.x + r.width / 2, r.y + r.height / 2)
    .map((e) => e.tagName.toLowerCase() + (e.id && "#" + e.id));
});
~~~

- [[getBoundingClientRect()]] مكان العنصر ومقاسه على الشاشة، ومنه بنحسب نقطة النص.
- [[document.elementsFromPoint(x, y)]] كل العناصر اللي في النقطة دي، **اللي فوق الأول**. الأول هو اللي هياخد الضغطة.

~~~text الناتج
السويتش:  span  >  input#mail  >  span  >  p  >  body  >  html
الزرار:   div#promo  >  button#add  >  html
~~~

لو العنصر بتاعك (أو حاجة جواه) مش أول واحد، لقيت السبب.

**٣. واليوزر، هيحصله نفس الكلام؟** ده السؤال اللي بيحدد هتصلّح الاختبار ولا الصفحة. جرّب بإيدك بالماوس في متصفح عادي.

---

## الحالة ١: الاسم بيتطابق كجزء

[[{ name: "حفظ" }]] بتطابق «حفظ الكل» كمان. والغريب إن Playwright عنده حماية من ده (الـ strict mode: لو لقى اتنين يرفض)، فليه عدّت؟

لأن زرار «حفظ» بيظهر بعد 800ms. وقت الضغطة كان فيه **واحد بس** مطابق، وهو الغلط. لو استنينا الزرار يظهر:

~~~text الناتج
Error: locator.click: Error: strict mode violation: getByRole('button', { name: 'حفظ' }) resolved to 2 elements:
    1) <button id="all">حفظ الكل</button> aka getByRole('button', { name: 'حفظ الكل' })
    2) <button id="save">حفظ</button> aka getByRole('button', { name: 'حفظ', exact: true })
~~~

يعني نفس السطر بيدوس على الغلط على جهاز، وبيقع على جهاز أسرع. الحل [[exact: true]]: الاسم كله بالظبط، وساعتها بيستنى الزرار الصح لحد ما يظهر.

**اللي اترفض:** [[.first()]]. بيسكّت الرسالة، وبيدوس «حفظ الكل» كل مرة.

## الحالة ٢: السويتش، وده باج في الصفحة

الـ checkbox الحقيقي [[opacity: 0]] وفوقه [[span.track]] مرسوم. ضغطة الماوس بتقع على الـ span، ومفيش حاجة بتربطه بالـ checkbox. فتحنا الصفحة ودوسنا بالماوس: **مفيش حاجة بتحصل لليوزر كمان**. الكيبورد بس (Tab وبعدين Space) شغال.

| الطريقة | الصفحة القديمة | بعد [[label]] | بعد [[pointer-events: none]] |
|---|---|---|---|
| ضغطة ماوس على السويتش | متحركش | اتحرك | اتحرك |
| [[check()]] | [[intercepts pointer events]] | [[intercepts pointer events]] | اتحرك |
| [[check({ force: true })]] | [[did not change its state]] | اتحرك | اتحرك |

تصليحين للصفحة، والاتنين بيخلّوا الماوس يشتغل:
- [[<label class="switch">]] بدل [[<span class="switch">]]: الضغطة على أي حاجة جوه الـ label بتروح للـ input اللي جواه.
- [[pointer-events: none]] على [[.track]]: الشكل بيبقى شفاف للماوس، والضغطة بتنزل للـ input اللي تحته. ده اللي اخترناه عشان [[check()]] كمان يعدّي من غير [[force]].

**اللي اترفض:** [[click({ force: true })]] في الاختبار. على الصفحة القديمة بيرجع بنجاح والسويتش زي ما هو. ولو مضطر لـ force، استخدم [[check({ force: true })]]: دي على الأقل بتقرا الحالة بعدها، وبتقول:

~~~text الناتج
locator.check: Clicking the checkbox did not change its state
~~~

## الحالة ٣: حاجة واقفة فوق الزرار

من غير [[force]] الرسالة بتقول الاسم صريح:

~~~text الناتج
TimeoutError: locator.click: Timeout 1500ms exceeded.
  - locator resolved to <button id="add">إضافة رابط</button>
    - element is visible, enabled and stable
    - <div id="promo">…</div> intercepts pointer events
~~~

[[visible]] هنا معناها «له مقاس ومش مخفي»، مش «باين للعين». واليوزر عنده نفس الزحمة، بس عنده حل: يقفل الإعلان. فالاختبار يعمل زيه بالظبط: يقفله، وبعدين يدوس. (ولو الإعلان مالوش زرار قفل، ده باج في الصفحة.)

---

## الاختبارات بعد التصليح

~~~js tests/settings.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

const file = process.env.PAGE ?? "page.html";
test.beforeEach(({ page }) => page.goto(pathToFileURL(file).href));

test("saves the card", async ({ page }) => {
  await page.getByRole("button", { name: "حفظ", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("اتحفظ الكارت");
});

test("turns the mail switch on", async ({ page }) => {
  const mail = page.getByRole("checkbox", { name: "إشعارات الإيميل" });
  await mail.check();
  await expect(mail).toBeChecked();
});

test("adds a link", async ({ page }) => {
  await page.getByRole("button", { name: "إخفاء العرض" }).click();
  await page.getByRole("button", { name: "إضافة رابط" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف رابط");
});
~~~

ونسخة الصفحة المتصلّحة [[fixed.html]] فيها فرق واحد:

~~~css
.track { position: absolute; inset: 0; pointer-events: none; border-radius: 12px; background: #94a3b8; }
~~~

~~~text npx playwright test settings   (الصفحة القديمة)
  ok 1 tests\settings.spec.mjs:7:1 › saves the card (1.1s)
  x  2 tests\settings.spec.mjs:12:1 › turns the mail switch on (1.8s)
  ok 3 tests\settings.spec.mjs:18:1 › adds a link (761ms)
~~~

~~~text PAGE=fixed.html npx playwright test settings
  ok 1 tests\settings.spec.mjs:7:1 › saves the card (1.1s)
  ok 2 tests\settings.spec.mjs:12:1 › turns the mail switch on (228ms)
  ok 3 tests\settings.spec.mjs:18:1 › adds a link (245ms)
  3 passed (2.6s)
~~~

الاختبار التاني وقع على الصفحة القديمة، **وده الصح**: هو كده بيمسك الباج بدل ما يداريه.

## ميرجعش تاني

| القاعدة | بتمنع |
|---|---|
| بعد كل [[click()]] فيه [[expect]] على حاجة اتغيّرت | أخضر من غير ما حاجة تحصل |
| [[exact: true]] لأي اسم قصير («حفظ»، «حذف»، «تعديل») | المطابقة بالجزء |
| [[force: true]] ممنوعة من غير comment بيقول ليه | باج متداري |
| [[actionTimeout]] في الإعدادات | رسالة timeout من غير سبب |`,
          lines: [
            R`[[test]] و [[expect]] من Playwright: الـ [[expect]] ده بيستنى الشرط يتحقق.`,
            R`بيحوّل مسار ملف لعنوان [[file:///…]]، عشان نفتح الصفحة من غير سيرفر.`,
            R`الصفحة اللي هنختبرها، وتتغيّر من برّه: [[PAGE=fixed.html]].`,
            R`افتح الصفحة قبل كل اختبار، فكل واحد بيبدأ من حالة نضيفة.`,
            R`[[evaluate]] بتشغّل الدالة **جوه الصفحة** وبتدّيها العنصر نفسه.`,
            R`مكان العنصر ومقاسه على الشاشة دلوقتي.`,
            R`كل اللي موجودين في نقطة النص، اللي فوق الأول.`,
            R`اسم كل عنصر والـ id بتاعه لو ليه واحد، عشان الناتج يتقري.`,
            R`قفلة الدالة. بترجّع array من نصوص.`,
            R`اسم الاختبار بيقول النتيجة اللي اليوزر مستنيها.`,
            R`[[exact: true]]: «حفظ» بالظبط، مش «حفظ الكل». وبيستنى لحد ما يظهر.`,
            R`الدليل: الصفحة نفسها قالت إن **الكارت** هو اللي اتحفظ.`,
            R`قفلة الاختبار.`,
          ],
          sol: R`لو العنصر بتاعك أول واحد في [[stack]] ومع كده مفيش حاجة بتحصل، يبقى الضغطة وصلت والمشكلة في الكود: الـ handler متركّبش لسه، أو فيه error في الـ console. ساعتها بس افتح كود الزرار.

اتشغّل على Playwright 1.66.1 و Chrome المتسطب على ويندوز، بـ headless.`,
          practice: [
            { lvl: 'سريع', t: R`**اختار صح:** صفحة فيها كارتين، «قميص أطفال» وبعده «قميص»، وفي كل واحد زرار «تعديل». عايز تعديل «قميص» بالظبط. جرّب التلاتة: [[.first()]]، و [[filter({ hasText: "قميص" })]]، وفلتر على العنوان بـ [[exact]].

~~~html cards.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>المنتجات</title></head>
<body>
<article><h2>قميص أطفال</h2><button onclick="say('أطفال')">تعديل</button></article>
<article><h2>قميص</h2><button onclick="say('رجالي')">تعديل</button></article>
<p role="status"></p>
<script>const say = (t) => { document.querySelector("[role=status]").textContent = t; };</script>
</body>
</html>
~~~`, done: R`اتنين وقعوا وعارف ليه، والتالت كتب «رجالي».`, sol: R`~~~js tests/cards.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test.beforeEach(({ page }) => page.goto(pathToFileURL("cards.html").href));

test("first", async ({ page }) => {
  await page.getByRole("button", { name: "تعديل" }).first().click();
  await expect(page.getByRole("status")).toHaveText("رجالي");
});

test("filter by text", async ({ page }) => {
  await page.getByRole("article").filter({ hasText: "قميص" }).getByRole("button", { name: "تعديل" }).click();
});

test("filter by the exact heading", async ({ page }) => {
  const title = page.getByRole("heading", { name: "قميص", exact: true });
  await page.getByRole("article").filter({ has: title }).getByRole("button", { name: "تعديل" }).click();
  await expect(page.getByRole("status")).toHaveText("رجالي");
});
~~~

~~~text الناتج (مختصر)
  x  1 first                          Expected: "رجالي"   Received: "أطفال"
  x  2 filter by text                 strict mode violation: … resolved to 2 elements
  ok 3 filter by the exact heading
~~~

- [[.first()]] داس على الكارت الغلط من غير أي اعتراض. اللي مسكه هو سطر [[toHaveText]] بعده.
- [[hasText]] بيطابق جزء من النص هو كمان، و «قميص أطفال» جواها «قميص».
- [[filter({ has: title })]] معناها: «الـ article اللي **جواه** العنوان ده». والعنوان نفسه [[exact]]، فبيفضل كارت واحد.` },
            { lvl: 'تطبيق', t: R`**فحص عام:** اكتب اختبار واحد يلف على كل زراير ولينكات و inputs الصفحة، ويطلّع أي عنصر حاجة تانية واقفة فوق نقطة نصّه. شغّله على [[page.html]]. (انتبه: input جوه [[label]] مش متغطّي، الضغطة على الـ label بتوصله.)`, done: R`على الصفحة القديمة طلّع اتنين بالاسم ومين فوقهم.`, sol: R`~~~js tests/covered.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

const file = process.env.PAGE ?? "page.html";

test("nothing sits on top of a button", async ({ page }) => {
  await page.goto(pathToFileURL(file).href);
  await expect(page.locator("#save")).toBeVisible();
  const covered = await page.locator("button, a[href], input, select, textarea").evaluateAll((els) => els.flatMap((el) => {
    el.scrollIntoView({ block: "center" });
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return [];
    const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    if (el.contains(top) || top?.closest("label")?.control === el) return [];
    return [$__bt$__{el.id} <- $__{top?.tagName.toLowerCase()}.$__{top?.id || top?.className}$__bt];
  }));
  expect(covered).toEqual([]);
});
~~~

~~~text الناتج
    - Array []
    + Array [
    +   "mail <- span.track",
    +   "add <- div.promo",
    + ]
~~~

- [[toBeVisible]] في الأول عشان الزرار اللي بيتأخر يدخل في العدّ. من غيره الفحص بيلف على صفحة ناقصة ويقول تمام.
- [[scrollIntoView]] لازم: [[elementFromPoint]] بيرجّع [[null]] لأي نقطة برّه الشاشة، وكنت هتاخد إنذارات كدابة على كل اللي تحت.
- [[el.contains(top)]]: لو اللي فوق أيقونة **جوه** الزرار، دي تبعه.
- [[label.control]] هو الـ input اللي الـ label بيشغّله. على نسخة الـ [[label]] من الصفحة، [["mail"]] بيختفي من القايمة ويفضل [["add"]] لوحده.

[["add"]] هنا إنذار صحيح: الإعلان فعلًا مغطّي زرار شغل أول ما الصفحة تفتح. يا تنقله، يا تقرر إنه مقبول وتشيله من الفحص بسطر مكتوب فيه ليه.` },
            { lvl: 'تحدي', t: R`**إعلان بيظهر على مزاجه:** ساعات موجود وساعات لأ، فـ «اقفله الأول» بتقع لما ميكونش موجود. خلّي اختبار «إضافة رابط» يعدّي في الحالتين من غير [[if]] ومن غير [[force]]. اعمل [[nopromo.html]] (نفس الصفحة من غير الإعلان) وجرّب على الاتنين.`, done: R`نفس الملف أخضر على الصفحتين، وبيطبع إنه قفل الإعلان مرة في واحدة وصفر في التانية.`, sol: R`~~~js tests/banner.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";

test("adds a link, whatever the banner does", async ({ page }) => {
  const promo = page.getByRole("button", { name: "إخفاء العرض" });
  let closed = 0;
  await page.addLocatorHandler(promo, async () => { closed += 1; await promo.click(); });
  await page.goto(pathToFileURL(process.env.PAGE ?? "page.html").href);
  await page.getByRole("button", { name: "إضافة رابط" }).click();
  await expect(page.getByRole("status")).toHaveText("اتضاف رابط");
  console.log("closed", closed);
});
~~~

~~~text على page.html
closed 1
  ok 1 tests\banner.spec.mjs:4:1 › adds a link, whatever the banner does (719ms)
~~~

~~~text مع PAGE=nopromo.html
closed 0
  ok 1 tests\banner.spec.mjs:4:1 › adds a link, whatever the banner does (645ms)
~~~

[[addLocatorHandler(locator, fn)]]: «قبل أي فعل أو [[expect]]، لو العنصر ده ظاهر، شغّل الدالة دي». ففيه شرط، بس Playwright هو اللي بيفحصه في الوقت الصح.

ليه مش [[if (await promo.isVisible())]]؟ لأنها بتبص مرة واحدة، والإعلان ممكن يظهر بعدها بلحظة. ومتستخدمش الطريقة دي لحاجة اليوزر المفروض يشوفها ويقرر فيها (رسالة تأكيد حذف مثلًا): كده بتخبّي خطوة من الـ flow.` },
          ],
          ref: [
            { t: "Playwright: Auto-waiting and actionability", url: "https://playwright.dev/docs/actionability" },
            { t: "Playwright: Locators, strictness and filtering", url: "https://playwright.dev/docs/locators#strictness" },
            { t: "Playwright: page.addLocatorHandler", url: "https://playwright.dev/docs/api/class-page#page-add-locator-handler" },
            { t: "MDN: Document.elementsFromPoint()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/elementsFromPoint" },
          ],
        },
        {
          cmd: "جرّب الإجابة الغلط الأول",
          title: R`تمارين بتقبل أي إجابة، والاختبار اللي بيجرّب الصح بس مش شايف`,
          pre: [{ to: "quality/401 للسبب الغلط", why: R`اختبار أخضر على كود مفيهوش الفحص أصلًا` }, "node/node --test"],
          learn: R`تكتب اختبار واحد يلف على كل تمارين الصفحة: كام إجابة غلط لازم تترفض، وبعدها كل إجابة صح لازم تتقبل، وتثبت إنه بيمسك مصحّح مكسور.`,
          out: R`مصحّح فيه ٣ باجات: اختبار «الصح بس» ٥ من ٥ أخضر. والاختبار الجديد بيطلّع بالاسم إيه الإجابات الغلط اللي اتقبلت.`,
          desc: R`صفحة تمارين Git: أكمل، واختار، ورتّب. قبل النشر لفّينا على كل تمرين وحطّينا الإجابة الصح، وكله قال «صح». نشرنا، وأول قارئ داس «صحّح» والخانة **فاضية**، والصفحة قالتله «صح».

اختبار الإجابة الصح بيسأل نص السؤال بس: «المصحّح بيقبل الصح؟». دالة سطرها الوحيد [[return true]] بتعدّيه. النص التاني، وهو شغلة المصحّح أصلًا: «بيرفض الغلط؟».`,
          example: R`for (const ex of EXERCISES) {
  test(ex.id, () => {
    const right = rightAnswers(ex);
    const accepted = wrongAnswers(ex).filter((bad) => grade(ex, bad) !== false);
    assert.deepEqual(accepted, [], "wrong answers were accepted");
    for (const good of right) assert.equal(grade(ex, good), true);
  });
}`,
          try: R`عندك أي دالة بترد بآه أو لأ (فحص إيميل، كوبون، صلاحية)؟ خلّيها ترجّع [[true]] على طول وشغّل اختباراتك. لو فضلت خضرا، مفيش اختبار بيجرّب الرفض.`,
          flag: "script",
          deep: {
            why: R`القارئ اللي إجابته الغلط اتقبلت مش هيشتكي: هيفتكر إنه فهم. ودي أسوأ غلطة في صفحة تعليم، ومفيش error ولا بلاغ هيقولك عليها.`,
            how: R`أي مصحّح دالة بترجّع آه أو لأ، فمحتاج الناحيتين. والغلط له أشكال كتير، فبنولّده بالكود حسب نوع التمرين:

- **أكمل:** فاضي، ومسافة، وأول حرف، والكلمة ناقصة حرف وزايدة حرف، وإجابة تمرين تاني.
- **اختار:** كل الاختيارات التانية، و «مختارش حاجة».
- **رتّب:** بالعكس، وأول اتنين متبدّلين، وناقص خطوة.

ولأنه بيلف على **البيانات**، التمرين اللي هتزوّده بكرة داخل في الفحص من غير ما تكتب سطر.`,
            when: R`أي صفحة فيها قايمة حاجات من نفس النوع: أسئلة، وفورم فيها قواعد لكل خانة، وكوبونات، وصلاحيات لكل دور. ولازم في الـ CI، مش مرة قبل النشر.`,
            mistakes: R`إجابة غلط واحدة من نوع [["xxx"]]: دي بيرفضها حتى المصحّح المكسور، والباج في اللي **قريب** من الصح. تجرّب الصح الأول وبس. لفّة على قايمة فاضية: صفر تمارين وكله أخضر. نوع جديد من غير توليد غلط يعدّي في سكوت (خلّيه يرمي error). و «غلط» متولّد طلع صح بالصدفة (آخر تمرين).`
          },
          teach: R`## الصفحة والمصحّح

(فولدر جديد بـ [[npm init -y]]. الملفات هنا بـ [[require]]، فلو [[package.json]] فيه [["type": "module"]] من درس تاني هتقع بـ [[require is not defined]].)

~~~js exercises.js
const EXERCISES = [
  { id: "status", kind: "fill", q: "الأمر اللي بيعرض الملفات المتغيّرة: git ____", answer: ["status"] },
  { id: "branch", kind: "fill", q: "الأمر اللي بينقلك لفرع: git ____ main", answer: ["switch", "checkout"] },
  { id: "undo", kind: "choose", q: "عايز ترجّع commit اتعمله push. تستخدم إيه؟", options: ["git revert", "git reset --hard", "git clean"], answer: 0 },
  { id: "remote", kind: "choose", q: "أنهي أمر بيجيب الجديد من غير ما يدمجه؟", options: ["git pull", "git fetch"] },
  { id: "publish", kind: "order", q: "رتّب خطوات نشر تعديل", parts: ["git add .", "git commit", "git push"], answer: [0, 1, 2] },
];
if (typeof module !== "undefined") module.exports = { EXERCISES };
~~~

~~~js grade.js (القديم)
const clean = (s) => String(s ?? "").trim().toLowerCase();

function grade(ex, given) {
  if (ex.kind === "fill") return ex.answer.some((a) => a.includes(clean(given)));
  if (ex.kind === "choose") return given == ex.answer;
  if (ex.kind === "order") return [...given].sort().join() === [...ex.answer].sort().join();
}
if (typeof module !== "undefined") module.exports = { grade };
~~~

السطر الأخير في الملفين بيخلّي نفس الملف يشتغل في المكانين: في الصفحة بـ [[<script src>]] عادي، وفي Node بـ [[require]]. كده الاختبار بيجرّب **نفس الكود** اللي القارئ بيشغّله، مش نسخة منه.

اقرا [[grade]] تاني قبل ما تكمّل: شايف الباجات؟

## اختبار الصح بس

~~~js test/right.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXERCISES } = require("../exercises.js");
const { grade } = require("../grade.js");

for (const ex of EXERCISES) {
  test($__bt$__{ex.id}: the right answer is accepted$__bt, () => {
    const right = ex.kind === "fill" ? ex.answer[0] : ex.answer;
    assert.equal(grade(ex, right), true);
  });
}
~~~

~~~text node --test test/right.test.js
✔ status: the right answer is accepted
✔ branch: the right answer is accepted
✔ undo: the right answer is accepted
✔ remote: the right answer is accepted
✔ publish: the right answer is accepted
ℹ pass 5
ℹ fail 0
~~~

---

## الخطوة ١: ولّد الغلط

~~~js answers.js
const { EXERCISES } = require("./exercises.js");

function rightAnswers(ex) {
  if (ex.answer === undefined) throw new Error($__bt$__{ex.id}: no answer in the data$__bt);
  return ex.kind === "fill" ? ex.answer : [ex.answer];
}

function wrongAnswers(ex) {
  if (ex.kind === "fill") {
    const word = ex.answer[0];
    const others = EXERCISES.filter((e) => e.kind === "fill" && e.id !== ex.id).flatMap((e) => e.answer);
    return ["", " ", word[0], word.slice(0, -1), word + "x", ...others];
  }
  if (ex.kind === "choose") return [undefined, ...ex.options.keys()].filter((i) => i !== ex.answer);
  if (ex.kind === "order") {
    const [a, b, ...rest] = ex.answer;
    return [[...ex.answer].reverse(), [b, a, ...rest], ex.answer.slice(0, -1), []];
  }
  throw new Error($__bt$__{ex.id}: no wrong answers for kind "$__{ex.kind}"$__bt);
}
module.exports = { rightAnswers, wrongAnswers };
~~~

- [[ex.options.keys()]] أرقام الاختيارات: 0 و 1 و 2.
- [[undefined]] في «اختار» معناها القارئ داس «صحّح» من غير ما يختار.
- آخر [[throw]]: نوع تمرين جديد محدش كتبله إجابات غلط لازم **يوقّع** الفحص، مش يعدّي منه.

## الخطوة ٢: الغلط الأول، وبعده الصح

~~~js test/all.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EXERCISES } = require("../exercises.js");
const { grade } = require("../grade.js");
const { rightAnswers, wrongAnswers } = require("../answers.js");

test("there is something to try", () => assert.ok(EXERCISES.length > 0));

for (const ex of EXERCISES) {
  test(ex.id, () => {
    const right = rightAnswers(ex);
    const accepted = wrongAnswers(ex).filter((bad) => grade(ex, bad) !== false);
    assert.deepEqual(accepted, [], "wrong answers were accepted");
    for (const good of right) assert.equal(grade(ex, good), true, $__btrefused: $__{good}$__bt);
  });
}
~~~

بنجمع كل الغلط اللي اتقبل ونقارنه بقايمة فاضية، بدل [[assert]] جوه اللفّة: كده الرسالة بتعرض **كله** مرة واحدة، مش أول واحد بس.

~~~text node --test test/all.test.js (مختصر)
✔ there is something to try
✖ status    wrong answers were accepted   actual: [ '', ' ', 's', 'statu' ]
✖ branch    wrong answers were accepted   actual: [ '', ' ', 's', 'switc' ]
✔ undo
✖ remote    Error: remote: no answer in the data
✖ publish   wrong answers were accepted   actual: [ [ 2, 1, 0 ], [ 1, 0, 2 ] ]
~~~

| التمرين | اللي حصل | السبب |
|---|---|---|
| [[status]] و [[branch]] | الخانة الفاضية صح | [["status".includes("")]] دايمًا [[true]]: السؤال معكوس |
| [[publish]] | أي ترتيب صح | [[sort()]] على الاتنين قبل المقارنة بتمسح الترتيب نفسه |
| [[remote]] | «مختارتش حاجة» صح | التمرين ناقص [[answer]]، و [[undefined == undefined]] |

[[remote]] أحسن مثال: الباج في **البيانات** مش في الكود. واختبار الصح بس قال عليه أخضر، لأنه خد الإجابة «الصح» [[undefined]] وقارنها بـ [[undefined]].

## الخطوة ٣: التصليح

~~~js grade.js
const clean = (s) => String(s ?? "").trim().toLowerCase();

function grade(ex, given) {
  if (ex.answer === undefined) throw new Error($__bt$__{ex.id}: no answer in the data$__bt);
  if (ex.kind === "fill") return ex.answer.includes(clean(given));
  if (ex.kind === "choose") return given === ex.answer;
  if (ex.kind === "order") return given.join() === ex.answer.join();
  throw new Error($__bt$__{ex.id}: unknown kind "$__{ex.kind}"$__bt);
}
if (typeof module !== "undefined") module.exports = { grade };
~~~

هنا [[ex.answer.includes(…)]] على **array**: «الكلمة دي واحدة من الإجابات؟»، ومطابقة كاملة. القديمة كانت [[includes]] على **نص**: «الكلام ده جزء منها؟». نفس الاسم وسؤالين مختلفين.

وفي [[exercises.js]] زوّدنا [[answer: 1]] لتمرين [[remote]].

~~~text الناتج
✔ there is something to try
✔ status
✔ branch
✔ undo
✔ remote
✔ publish
ℹ pass 6
ℹ fail 0
~~~

---

## الخطوة ٤: مرة على الصفحة نفسها

المصحّح سليم، بس فاضل اللي بينه وبين القارئ: الخانة والزرار والرسالة.

~~~html quiz.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>تمارين Git</title></head>
<body>
<main></main>
<script src="exercises.js"></script>
<script src="grade.js"></script>
<script>
for (const ex of EXERCISES.filter((e) => e.kind === "fill")) {
  const form = document.createElement("form");
  form.dataset.id = ex.id;
  form.innerHTML = $__bt<label>$__{ex.q} <input name="given"></label> <button>صحّح</button> <output></output>$__bt;
  form.onsubmit = (e) => {
    e.preventDefault();
    const ok = grade(ex, form.given.value);
    form.querySelector("output").textContent = ok ? "صح" : "جرّب تاني";
    form.querySelector("button").disabled = true;
  };
  document.querySelector("main").append(form);
}
</script>
</body>
</html>
~~~

~~~js page.spec.mjs
import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import data from "./exercises.js";
import answers from "./answers.js";

const fills = data.EXERCISES.filter((e) => e.kind === "fill");

test("a wrong answer is refused, then the right one is accepted", async ({ page }) => {
  await page.goto(pathToFileURL("quiz.html").href);
  await expect(page.locator("form[data-id]")).toHaveCount(fills.length);
  for (const ex of fills) {
    const form = page.locator($__btform[data-id="$__{ex.id}"]$__bt);
    for (const [given, say] of [[answers.wrongAnswers(ex)[3], "جرّب تاني"], [answers.rightAnswers(ex)[0], "صح"]]) {
      await form.getByRole("textbox").fill(given);
      await form.getByRole("button", { name: "صحّح" }).click();
      await expect(form.locator("output"), $__bt$__{ex.id}: $__{given}$__bt).toHaveText(say);
    }
  }
});
~~~

~~~js playwright.config.mjs
import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: "page.spec.mjs",
  reporter: "list",
  expect: { timeout: 1500 },
  use: { channel: "chrome", actionTimeout: 1500 },
});
~~~

~~~text npx playwright test
  x  1 page.spec.mjs:8:1 › a wrong answer is refused, then the right one is accepted
    TimeoutError: locator.click: Timeout 1500ms exceeded.
      - locator resolved to <button disabled>صحّح</button>
      - element is not enabled
~~~

باج رابع، ومبيبانش غير لما تكمّل بعد الغلط: بعد أي محاولة الزرار بيقفل، فاللي غلط **مش هيعرف يصلّح إجابته**. لو كنا جرّبنا الصح بس، أو كل إجابة في صفحة جديدة، مكانش هيظهر. التصليح سطر:

~~~js
form.querySelector("button").disabled = ok;
~~~

~~~text الناتج
  ok 1 page.spec.mjs:8:1 › a wrong answer is refused, then the right one is accepted (1.1s)
  1 passed (2.0s)
~~~

كل أشكال الغلط بتتجرّب في Node (أجزاء من الثانية)، وعلى الصفحة غلطة واحدة قريبة وإجابة صح لكل تمرين. و [[toHaveCount]] بيتأكد إن الصفحة رسمت كل التمارين، مش اختبرنا اللي ظهر منها.

## ميرجعش تاني

- [[node --test]] في الـ CI: أي تمرين جديد بيتفحص لوحده.
- المصحّح نفسه بيرمي error لو [[answer]] ناقصة أو النوع غريب. الأول كان بيرد من غير صوت.
- كل فترة اكسر المصحّح بالقصد وشوف الفحص بيقع (التمرين التالت).`,
          lines: [
            R`لفّة على البيانات نفسها: تمرين جديد = اختبار جديد من غير كود.`,
            R`اختبار لكل تمرين باسمه، فلما يقع تعرف أنهي واحد.`,
            R`الإجابات الصح. وبترمي error لو التمرين ناقص [[answer]].`,
            R`كل الغلط اللي **اتقبل**. [[!== false]] مش [[=== true]]: حتى [[undefined]] مش رفض.`,
            R`لازم القايمة فاضية. ولو لأ، الرسالة بتعرض الإجابات بنصّها.`,
            R`وبعدها كل صيغة صح، مش أول واحدة بس: [[switch]] و [[checkout]].`,
            R`قفلة الاختبار.`,
            R`قفلة اللفّة.`,
          ],
          sol: R`أكتر مكان هتلاقي فيه الباج ده: فحص اسمه [[isValid…]] أو [[can…]]، واختباراته كلها بتبدأ بـ «accepts». زوّد لكل واحدة أختها «refuses»، بأقرب حاجة غلط للصح.

اتشغّل على Node 24.22 و Playwright 1.66.1 و Chrome على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**نوع جديد:** تمرين «اختار كل الأوامر اللي مبتغيّرش حاجة»، والإجابة أكتر من واحدة. المصحّح: [[ex.answer.every((i) => given.includes(i))]]. اكتب الإجابات الغلط للنوع ده، وشوف أنهي واحدة بتعدّي منه.`, done: R`مسكت اتنين بيتقبلوا غلط، وصلّحت المصحّح.`, sol: R`~~~js multi.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");

const ex = { id: "safe", options: ["git status", "git log", "git clean -f", "git push --force"], answer: [0, 1] };

const gradeOld = (ex, given) => ex.answer.every((i) => given.includes(i));
const grade = (ex, given) => given.length === ex.answer.length && ex.answer.every((i) => given.includes(i));

function wrongAnswers(ex) {
  const all = [...ex.options.keys()];
  return [[], ex.answer.slice(1), all, all.filter((i) => !ex.answer.includes(i)), [...ex.answer, all.find((i) => !ex.answer.includes(i))]];
}

for (const [name, fn] of [["old", gradeOld], ["new", grade]]) {
  test(name, () => {
    assert.equal(fn(ex, [1, 0]), true);
    assert.deepEqual(wrongAnswers(ex).filter((bad) => fn(ex, bad)), []);
  });
}
~~~

~~~text الناتج (مختصر)
✖ old    actual: [ [ 0, 1, 2, 3 ], [ 0, 1, 2 ] ]
✔ new
~~~

القديم بيسأل «الصح موجود؟» ومبيسألش «ومفيش زيادة؟». فاللي يعلّم على **كل** المربعات ياخد صح في أي سؤال، ومنهم [[git push --force]]. مقارنة العدد بتقفلها.

و [[[1, 0]]] في الاختبار: نفس الاختيارات بترتيب تاني لازم تتقبل، لأن الترتيب هنا مالوش معنى.` },
            { lvl: 'تطبيق', t: R`**اكسر المصحّح بالقصد:** اكتب [[mutants.js]] فيه ٥ نسخ مكسورة من [[grade.js]] (بيقبل كله، وجزء من الكلمة، وأول حرف بس، وأي ترتيب، وبيرفض كله). كل نسخة شغّل عليها الاختبارين، واطبع مين مسكها. والملف يرجع زي ما كان حتى لو السكربت وقع.`, done: R`الاختبار الكامل مسك الخمسة، واختبار الصح بس مسك واحد.`, sol: R`~~~js mutants.js
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

const MUTANTS = [
  ["accept everything", /function grade\(ex, given\) \{/, "function grade(ex, given) { return true;"],
  ["part of the word", "ex.answer.includes(clean(given))", "ex.answer.some((a) => a.includes(clean(given)))"],
  ["first letter only", "ex.answer.includes(clean(given))", "ex.answer.some((a) => a[0] === clean(given)[0])"],
  ["any order", "given.join() === ex.answer.join()", "[...given].sort().join() === [...ex.answer].sort().join()"],
  ["refuse everything", /function grade\(ex, given\) \{/, "function grade(ex, given) { return false;"],
];
const file = "grade.js";
const good = fs.readFileSync(file, "utf8");
const passes = (suite) => spawnSync("node", ["--test", suite]).status === 0;

let survived = 0;
try {
  for (const [name, from, to] of MUTANTS) {
    const bad = good.replace(from, to);
    if (bad === good) throw new Error($__bt"$__{name}" changed nothing$__bt);
    fs.writeFileSync(file, bad);
    const right = passes("test/right.test.js"), all = passes("test/all.test.js");
    survived += all;
    console.log(name.padEnd(18), "right only:", right ? "missed" : "caught", "| all:", all ? "missed" : "caught");
  }
} finally {
  fs.writeFileSync(file, good);
}
process.exitCode = survived;
~~~

~~~text node mutants.js
accept everything  right only: missed | all: caught
part of the word   right only: missed | all: caught
first letter only  right only: missed | all: caught
any order          right only: missed | all: caught
refuse everything  right only: caught | all: caught
~~~

الجدول ده هو الدرس كله: اختبار الصح بس مبيمسكش غير المصحّح اللي **بيرفض** زيادة.

- [[finally]] بترجّع الملف الأصلي حتى لو حصل error في النص.
- [["changed nothing"]]: لو النص اللي بتدوّر عليه اتغيّر، [[replace]] مبتعملش حاجة في سكوت، والنسخة «المكسورة» تبقى سليمة.
- [[process.exitCode = survived]]: لو نسخة عدّت، الأمر بيقع في الـ CI.` },
            { lvl: 'تحدي', t: R`**«غلط» طلع صح:** تمرين ترتيب خطواته [[npm test]] ثم [[git add .]] ثم [[npm test]] تاني. ولّد «بالعكس» وشغّله على [[grade]]. المصحّح رفضه، والاختبار أخضر. القارئ شايف إيه؟ مين الغلطان: المولّد ولا المصحّح؟`, done: R`المصحّح بيقارن الكلام اللي القارئ شايفه، والمولّد مبيطلّعش ترتيب شكله صح.`, sol: R`~~~js twins.js
const { grade } = require("./grade.js");
const ex = { id: "retry", kind: "order", parts: ["npm test", "git add .", "npm test"], answer: [0, 1, 2] };

const show = (order) => order.map((i) => ex.parts[i]).join(" > ");
for (const given of [[0, 1, 2], [2, 1, 0], [1, 0, 2]]) {
  const byText = show(given) === show(ex.answer);
  console.log(show(given), "| grade:", grade(ex, given), "| by text:", byText);
}
~~~

~~~text الناتج
npm test > git add . > npm test | grade: true | by text: true
npm test > git add . > npm test | grade: false | by text: true
git add . > npm test > npm test | grade: false | by text: false
~~~

أول سطرين **نفس الكلام على الشاشة**، وواحد صح والتاني غلط: القارئ حط [[npm test]] التانية مكان الأولى، ومستحيل يعرف الفرق.

الغلطان الاتنين. المصحّح بيقارن أرقام القارئ مش شايفها، فالمقارنة لازم تبقى بالنص ([[show(given) === show(ex.answer)]]). والمولّد افترض إن «بالعكس» دايمًا غلط، فلازم يشيل أي ترتيب نصّه زي الصح: [[.filter((o) => show(o) !== show(ex.answer))]].

والفخ الأكبر: الاختبار كان **أخضر** وهو بيحرس الباج. فحص الغلط ممتاز لما الغلط يكون غلط فعلًا؛ أول ما تولّده بالكود، راجع عيّنة منه بعينك.` },
          ],
          ref: [
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "MDN: String.prototype.includes()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes" },
            { t: "MDN: Array.prototype.includes()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes" },
            { t: "Playwright: Assertions", url: "https://playwright.dev/docs/test-assertions" },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`node`, run: R`const word = "status";
const old = (s) => word.includes(s.trim()), now = (s) => ["status"].includes(s.trim());
for (const [name, f] of [["old", old], ["new", now]])
  console.log(name, JSON.stringify(["", "s", "statu", "statusx"].filter(f)), f("status"));
const sorted = (a, b) => [...a].sort().join() === [...b].sort().join();
console.log("order", sorted([2, 1, 0], [0, 1, 2]), [2, 1, 0].join() === [0, 1, 2].join());`, expect: [R`old ["","s","statu"] true`, R`new [] true`, R`order true false`] },
          ],
        },
        {
          cmd: "الصورة بايظة والصفحة سليمة",
          title: R`السكرين شوت الأوتوماتيك طالع مقصوص: قيس قبل ما تلمس الـ CSS`,
          pre: ["quality/الضغطة راحت لعنصر تاني", { to: "css/iframe sandbox و allow", why: R`[[sandbox]] بيمنع إيه، وليه مش هنشيله عشان صورة` }],
          learn: R`تعرف برقمين الصورة المقصوصة سببها الصفحة ولا المتصفح الأوتوماتيك، في حالتين مشهورتين: iframe على شاشة مكبّرة، وصورة موبايل من سطر الأوامر.`,
          out: R`صفحة سليمة، وصورتين غلط ليها: واحدة الكلام مختفي منها، وواحدة مقصوصة من اليمين. وبعدها نفس الصفحة متصوّرة صح، من غير ولا تعديل في الـ CSS.`,
          desc: R`سكربت بيصوّر الصفحات كل ليلة. طلّع صورة فيها كارت الفاتورة فاضي، وصورة تانية المفروض عرض موبايل 400 والكلام فيها مقصوص. أول رد فعل: نزوّد [[padding]] ونظبط العرض لحد ما الصورة تتعدل.

كان هيبوّظ الصفحة عند الناس، لأن الصفحة عندهم سليمة. الغلط في **الظروف اللي الأداة رسمت فيها الصفحة**: عرض تاني غير اللي انت طالبه. وده بيتعرف برقم واحد: [[innerWidth]] من جوه الصفحة.`,
          example: R`SCALE=1.25 node shot.mjs
SCALE=1 node shot.mjs
chrome --headless=new --window-size=400,600 --dump-dom "file:///C:/lab/card.html"
chrome --headless=new --window-size=600,300 --screenshot=C:/lab/wrapped.png "file:///C:/lab/narrow.html"`,
          try: R`في أي سكربت تصوير عندك، اطبع [[innerWidth]] من جوه الصفحة قبل الصورة. هو نفس الرقم اللي انت طالبه؟ ولو فيه iframe، اطبعه من جواه كمان.`,
          deep: {
            why: R`الصورة شكلها دليل قاطع، فمحدش بيشك فيها. وبتعدّل في CSS سليم عشان ترضي الأداة، والناس هي اللي بتدفع.`,
            how: R`الصفحة بتترسم على **عرض**، والصورة بتتاخد بـ **مقاس**. المفروض يبقوا زي بعض، وفيه حالتين بيفترقوا:

- **iframe معزول:** [[sandbox]] من غير [[allow-same-origin]] بيخلّي Chrome يشغّل الـ iframe في process لوحده. الأداة بتقلّد شاشة تكبيرها ١، والتقليد بيوصل للصفحة، والـ process التاني بيفضل حاسب بتكبير الجهاز.
- **شباك ضيق:** Chrome مبيصغّرش الشباك عن حوالي 500. فلما تطلب 400، الصفحة بتترسم على 504 والصورة بتتقص على 400.`,
            when: R`أي مرة الصورة الأوتوماتيك غير اللي في متصفحك. وقبل ما تعتمد على صور كمرجع مقارنة ([[toHaveScreenshot]]).`,
            mistakes: R`تعدّل الـ CSS عشان الصورة. تصدّق مقاس ملف الصورة: 400 بكسل عرض مش معناها إن الصفحة اترسمت على 400. تشيل [[sandbox]] من الـ iframe عشان الصورة تظبط، وده كان بيحميك. وتقيس من برّه الـ iframe بس: المكان والمقاس من برّه سليمين.`
          },
          teach: R`## المعمل

~~~html card.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<style>
  body { margin: 0; font: 20px system-ui; background: #f1f5f9; }
  h1 { margin: 0; padding: 16px; font-size: 20px; color: #fff; background: #0f766e; }
  p { margin: 0; padding: 16px; }
</style>
</head>
<body>
<h1>فاتورة رقم 41</h1>
<p>عرض الصفحة: <b></b></p>
<script>
const show = () => { document.querySelector("b").textContent = innerWidth + "px"; };
addEventListener("resize", show);
show();
</script>
</body>
</html>
~~~

~~~html page.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><style>
  body { margin: 0; padding: 20px; background: #fff; }
  iframe { display: block; width: 1120px; height: 260px; border: 0; }
</style></head>
<body><iframe id="f" sandbox="allow-scripts" src="card.html"></iframe></body>
</html>
~~~

الكارت بيكتب عرضه بنفسه، فالصورة هتقولنا الرقم.

~~~js shot.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const args = process.env.SCALE ? [$__bt--force-device-scale-factor=$__{process.env.SCALE}$__bt] : [];
const browser = await chromium.launch({ channel: "chrome", args });
const page = await browser.newPage({ viewport: { width: 1280, height: 320 } });
await page.goto(pathToFileURL("page.html").href);

const box = await page.locator("iframe").evaluate((el) => el.getBoundingClientRect().toJSON());
const inside = await page.frames()[1].evaluate(() => innerWidth);
console.log("iframe on the page:", box.width, "from x =", box.x);
console.log("width inside it:   ", inside);
console.log("ratio:             ", inside / box.width);

await page.screenshot({ path: $__btshot-$__{process.env.SCALE ?? "auto"}.png$__bt });
await browser.close();
~~~

[[--force-device-scale-factor=1.25]] بيقول للمتصفح «الشاشة دي مكبّرة 125%»، زي إعداد Display scale في ويندوز. كده نعمل الحالة على أي جهاز.

---

## الحالة ١: الكارت فاضي

الصورة على 1.25: الشريط الأخضر موجود، والكلام كله مختفي. وعلى 1 كله ظاهر.

الترتيب ده بيضيّق من برّه لجوه:

**١. مكان الـ iframe نفسه سليم؟** آه: عرضه 1120 وبيبدأ من 140. يبقى CSS الصفحة برّه الموضوع.

**٢. واللي جواه شايف عرض كام؟**

~~~text SCALE=1.25 node shot.mjs
iframe on the page: 1120 from x = 140
width inside it:    1400
ratio:              1.25
~~~

اللي جوه اترسم على 1400 في مكان عرضه 1120. الصفحة عربي، فالكلام بيبدأ من اليمين، يعني من عند بكسل 1400، **برّه** الجزء الباين. صفحة إنجليزي كانت هتبان سليمة تقريبًا، فالغلطة بتستخبى.

**٣. النسبة رقم معروف؟** 1400 ÷ 1120 = **1.25** بالظبط. ده رقم تكبير الشاشة، مش غلطة CSS. غلطات الـ CSS مبتطلعش نسب نضيفة كده.

**٤. أكّد من غير الأداة:** نفس التكبير، بـ Chrome نفسه من غير Playwright:

~~~bash
chrome --headless=new --force-device-scale-factor=1.25 --window-size=1280,320 \
  --screenshot=C:/lab/real.png "file:///C:/lab/page.html"
~~~

الصورة طلعت سليمة، والكارت كاتب [[1120px]]. يبقى اليوزر اللي شاشته 125% مش عنده مشكلة، والعيب في التقليد.

جرّبنا نغيّر حاجة واحدة كل مرة، والنتيجة:

| الـ iframe | تكبير المتصفح | تكبير الصفحة المقلّدة | العرض جواه |
|---|---|---|---|
| [[sandbox="allow-scripts"]] | 1.25 | 1 | **1400** |
| نفسه + [[allow-same-origin]] | 1.25 | 1 | 1120 |
| من غير [[sandbox]] | 1.25 | 1 | 1120 |
| [[sandbox="allow-scripts"]] | 1.25 | 1.25 | 1120 |
| [[sandbox="allow-scripts"]] | 1 | 1 | 1120 |

يعني محتاج الاتنين مع بعض: iframe معزول، وتكبيرين مختلفين.

### التصليح

خلّي الرقمين زي بعض، وثبّتهم بإيدك بدل ما الجهاز يقرر:

~~~js
const browser = await chromium.launch({ channel: "chrome", args: ["--force-device-scale-factor=1"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 320 }, deviceScaleFactor: 1 });
~~~

**اللي اترفض:** تعديل الـ CSS (هيبوّظ الصفحة عند الناس). و [[allow-same-origin]] «عشان الصورة»: مع [[allow-scripts]] الاتنين سوا على صفحة من نفس الموقع، اللي جوه يقدر يوصل لصفحتك ويشيل الـ [[sandbox]] نفسه.

---

## الحالة ٢: موبايل مقصوص

~~~bash
chrome --headless=new --window-size=400,300 --screenshot=C:/lab/narrow.png "file:///C:/lab/card.html"
~~~

الصورة طلعت 400 بكسل فعلًا، ومقصوصة من اليمين. والكارت كاتب جواها: **504px**. القياس على كذا عرض، بـ [[--dump-dom]] (بيطبع الصفحة بعد ما الـ JavaScript يشتغل):

~~~text ويندوز، Chrome 159
--window-size=400   عرض الصفحة: 504px
--window-size=480   عرض الصفحة: 504px
--window-size=520   عرض الصفحة: 504px
--window-size=600   عرض الصفحة: 582px
--window-size=1280  عرض الصفحة: 1262px
~~~

حاجتين هنا: فيه حد أدنى حوالي 500 (بيتغيّر شوية بين الأجهزة)، و [[--window-size]] مقاس **الشباك** مش الصفحة، فحتى 1280 مطلعتش 1280.

### التصليح: iframe بيعمل العرض

~~~html narrow.html
<!doctype html>
<meta charset="utf-8">
<style>body { margin: 0; } iframe { display: block; width: 400px; height: 300px; border: 0; }</style>
<iframe src="card.html"></iframe>
~~~

~~~bash
chrome --headless=new --window-size=600,300 --screenshot=C:/lab/wrapped.png "file:///C:/lab/narrow.html"
~~~

الشباك واسع، والصفحة جوه iframe عرضه 400، فالـ layout والـ media queries شغالين على 400 حقيقي. والكارت كاتب [[400px]].

ولو عندك Playwright أصلًا، مش محتاج اللفة دي: [[newPage({ viewport: { width: 400, height: 300 } })]] طلّعت [[400px]] على طول، لأنه بيقلّد مقاس الصفحة مش الشباك. وكذلك وضع الأجهزة في DevTools.

---

## القاعدة

| السؤال | الأمر | لو الإجابة غلط |
|---|---|---|
| الصفحة اترسمت على العرض اللي طلبته؟ | [[innerWidth]] من جوه | الأداة |
| والـ iframe؟ | [[innerWidth]] من **جواه** قصاد عرضه من برّه | الأداة، وبص على النسبة |
| متصفح حقيقي بنفس العرض بيعمل كده؟ | شوفها بإيدك | آه = الصفحة. لأ = الأداة |

التالت هو الحكم. لو العيب موجود في متصفح حقيقي بنفس العرض، ساعتها بس افتح الـ CSS.`,
          lines: [
            R`المتصفح تكبيره 125% والصفحة مقلّدة على 1: الحالة البايظة. النسبة هتطلع 1.25.`,
            R`الاتنين 1: النسبة 1 والصورة سليمة، من غير أي تعديل في الصفحة.`,
            R`[[--dump-dom]] بيطبع الـ HTML بعد التشغيل، فتقرا العرض الحقيقي اللي الصفحة كتبته: 504 مش 400.`,
            R`الحل من غير Playwright: شباك 600 وجواه iframe عرضه 400.`,
          ],
          sol: R`[[chrome]] هنا اسم مختصر. على ويندوز المسار الكامل [["/c/Program Files/Google/Chrome/Application/chrome.exe"]] في Git Bash، وزوّد [[--user-data-dir]] على فولدر مؤقت عشان ميدخلش في Chrome المفتوح عندك. ومسار الصورة لازم يبقى كامل.

اتشغّل على Chrome 159 headless و Playwright 1.66.1 على ويندوز. على جهازنا (125%) الـ headless بدأ من تكبير 1 لوحده من غير العلم، فلو سكربتك سليم على جهاز وبايظ على جهاز، دوّر على الفرق ده الأول.`,
          practice: [
            { lvl: 'سريع', t: R`**احسبها قبل ما تشغّل:** iframe معزول عرضه 1120. هيشوف كام جواه لو تكبير المتصفح 1.5 والصفحة المقلّدة 1؟ ولو المتصفح 1 والصفحة [[deviceScaleFactor: 1.25]]؟ ولو 1.5 و 1.25؟`, done: R`تلات أرقام، والقاعدة في سطر.`, sol: R`~~~text الناتج من التشغيل
1.5  و 1      1680
1    و 1.25    896
1.5  و 1.25   1344
~~~

القاعدة: العرض جواه = 1120 × (تكبير المتصفح ÷ تكبير الصفحة المقلّدة).

التانية أهمهم: طلع **أصغر** من مكانه (896)، فالكارت بيترسم كأنه على شاشة أضيق، وممكن يقلب على شكل التابلت من غير ما حد يفهم ليه. وبتحصل لما تطلب صور «Retina» بـ [[deviceScaleFactor: 2]] والمتصفح لسه على 1.` },
            { lvl: 'تطبيق', t: R`**حارس قبل الصورة:** دالة [[checkFrames(page)]] تلف على كل الـ iframes، وترمي error لو العرض من جوه غير العرض من برّه، والرسالة تقول النسبة. جرّبها على تكبير 1.25 و 1.`, done: R`وقفت على 1.25 برسالة فيها [[x1.25]]، وعدّت على 1.`, sol: R`~~~js guard.mjs
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

// throws when a frame was laid out at another width than its box on the page
export async function checkFrames(page) {
  for (const frame of page.frames().slice(1)) {
    const el = await frame.frameElement();
    const box = await el.evaluate((e) => e.clientWidth);
    const inside = await frame.evaluate(() => innerWidth);
    if (Math.abs(inside - box) > 1) throw new Error($__bt$__{frame.url().split("/").pop()}: box $__{box}px, inside $__{inside}px (x$__{(inside / box).toFixed(2)}): the picture is wrong, not the page$__bt);
  }
}

for (const scale of [1.25, 1]) {
  const browser = await chromium.launch({ channel: "chrome", args: [$__bt--force-device-scale-factor=$__{scale}$__bt] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 320 } });
  await page.goto(pathToFileURL("page.html").href);
  try { await checkFrames(page); console.log(scale, "ok"); }
  catch (e) { console.log(scale, e.message); }
  await browser.close();
}
~~~

~~~text node guard.mjs
1.25 card.html: box 1120px, inside 1400px (x1.25): the picture is wrong, not the page
1 ok
~~~

- [[page.frames()]] أولها الصفحة نفسها، فبنبدأ من بعدها. و [[frameElement()]] بيرجّع عنصر الـ [[<iframe>]] من برّه.
- [[clientWidth]] من غير الإطار، عشان [[border]] الـ iframe ميعملش إنذار كداب. والسماحية بكسل عشان التقريب.
- نادي عليها قبل كل [[screenshot]]: سكربت بيقف أحسن من مية صورة غلط محدش راجعها.` },
            { lvl: 'تحدي', t: R`**من غير مكتبات:** سكربت Node ياخد مسار Chrome، وملف، وكام عرض ([[320 400 768]])، ويطلّع صورة لكل عرض بـ layout حقيقي. استخدم حيلة الـ iframe، وفولدر profile مؤقت يتمسح في الآخر.`, done: R`٣ صور، وفي كل واحدة الكارت كاتب نفس الرقم اللي في اسمها.`, sol: R`~~~js widths.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const [, , chrome, file, ...widths] = process.argv;
const profile = fs.mkdtempSync(path.resolve("profile-"));
for (const w of widths.map(Number)) {
  const wrapper = path.resolve($__btwrap-$__{w}.html$__bt);
  fs.writeFileSync(wrapper, $__bt<!doctype html><meta charset="utf-8"><style>body{margin:0}iframe{display:block;border:0}</style><iframe src="$__{path.basename(file)}" style="width:$__{w}px;height:600px"></iframe>$__bt);
  const run = (...extra) => execFileSync(chrome, ["--headless=new", $__bt--user-data-dir=$__{profile}$__bt, $__bt--window-size=$__{w + 200},600$__bt, ...extra, pathToFileURL(wrapper).href], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  run($__bt--screenshot=$__{path.resolve($__bt$__{w}.png$__bt)}$__bt);
  console.log(w, "->", $__bt$__{w}.png$__bt);
  fs.unlinkSync(wrapper);
}
fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
~~~

~~~text الناتج
320 -> 320.png
400 -> 400.png
768 -> 768.png
~~~

فتحنا [[320.png]]: الكارت كاتب [[320px]]، والكلام كامل. وعلى يمينه مساحة بيضا، لأن الشباك أعرض من الـ iframe بـ 200.

- [[execFileSync]] بياخد الأمر والـ arguments منفصلين، فمسار فيه مسافات ([[Program Files]]) مبيتكسرش.
- صفحة الغلاف بتتكتب **جنب** الملف وانت واقف في فولدره، عشان [[src]] يوصله.
- [[maxRetries]]: على ويندوز Chrome بيقفل ملفاته بعد لحظة، فالمسح من أول مرة ممكن يقع.` },
          ],
          ref: [
            { t: "MDN: iframe sandbox", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox" },
            { t: "Playwright: Emulation", url: "https://playwright.dev/docs/emulation" },
            { t: "Chrome Headless mode", url: "https://developer.chrome.com/docs/chromium/headless" },
          ],
        },
{
          cmd: "الـ transition واقفة في المتصفح الآلي",
          title: "ضغطت، والكلاس اتغيّر، والـ opacity لسه 0 بعد ثانية ونص: القايمة سليمة، والمتصفح مش بيرسم. إزاي تتأكد إن فيه فريمات قبل ما تحكم إن فيه bug",
          pre: ["quality/الصورة بايظة والصفحة سليمة", { to: "css/transition و @keyframes", why: R`القيمة بتمشي من ٠ لـ ١ على وقت. هنا الوقت نفسه واقف` }],
          learn: R`تفرّق بين تلات حالات شكلهم واحد من بره: الضغطة موصلتش، والـ CSS غلط، والمتصفح مش بيرسم فريمات. وتكتب اختبار بيستنى النتيجة أو الحركة نفسها، مش عدد مللي ثواني.`,
          out: R`نفس الصفحة ونفس الضغطة: والتاب ورا، [[opacity=0 animation=running at 0ms]] بعد ١.٥ ثانية و [[frames in 1s: 0]]. والتاب قدام، [[opacity=1]].`,
          desc: R`أداة بتجرّب الموقع لوحدها: بتدوس زرار القايمة وتقرا هي ظهرت ولا لأ. [[aria-expanded]] بقى [[true]]، والكلاس [[open]] موجود، و [[opacity]] لسه [[0]]. استنت ثانية ونص، ولسه [[0]]. والصورة طالعة من غير قايمة. وعلى متصفحك شغالة.
1. **السؤال الأول:** الضغطة وصلت؟ الكلاس اتغيّر، يبقى آه.
2. **التاني:** الـ CSS صح؟ لو القاعدة مش بتنطبق، مكانش هيبقى فيه حركة أصلًا. [[getAnimations()]] بيقول فيه واحدة شغالة.
3. **التالت:** الحركة دي وصلت لفين؟ [[currentTime]] = 0 من ثانية ونص. الوقت واقف.
4. **السبب:** الـ transition بتتقدم مع كل فريم بيترسم. التاب مش ظاهر، فالمتصفح مبيرسمش، فالحركة واقفة عند أولها.
5. **الحل:** خلّي التاب قدام، أو استنى **الحركة** ([[a.finished]]) أو **النتيجة** ([[toHaveCSS]])، أو شغّل من غير حركة ([[reducedMotion]]).`,
          example: R`node frozen.mjs
document.visibilityState
menu.getAnimations().map(a => a.playState + " at " + a.currentTime)
requestAnimationFrame(() => console.log("a frame"))
npx playwright test --repeat-each=10`,
          lines: [
            R`المعمل: بيفتح الصفحة في Chrome، وبيحط تاب تاني قدامها، ويدوس، ويقيس.`,
            R`[[visible]] ولا [[hidden]]. أول سطر تكتبه في Console لما حركة متتحركش.`,
            R`كل الحركات الشغالة على العنصر ووصلت لفين. [[running at 0]] مرتين ورا بعض = الوقت واقف.`,
            R`لو السطر ده مطبعش حاجة، مفيش فريم اترسم من ساعة ما كتبته.`,
            R`يشغّل كل اختبار ١٠ مرات. الاختبار اللي معتمد على وقت بيبان هنا.`,
          ],
          try: R`من غير أي أداة: افتح [[menu.html]]، وفي الـ Console اكتب السطر اللي في القسم ١، وانقل لتاب تاني بسرعة ٥ ثواني وارجع.`,
          teach: R`## ١. الصفحة، والتجربة بإيدك

~~~html menu.html
<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>menu</title>
<style>
  #menu { opacity: 0; transition: opacity .2s; }
  #menu.open { opacity: 1; }
</style>
<button id="btn" aria-expanded="false" aria-controls="menu">القايمة</button>
<nav id="menu"><a href="#a">الأسعار</a></nav>
<script>
btn.onclick = () => { const on = menu.classList.toggle("open"); btn.setAttribute("aria-expanded", on); };
</script></html>
~~~

قايمة عادية: [[opacity]] من ٠ لـ ١ في ٠.٢ ثانية. افتحها في Chrome، وفي الـ Console:

~~~js
setTimeout(() => { btn.click(); setTimeout(() => console.log(document.visibilityState, menu.className, getComputedStyle(menu).opacity), 1500); }, 2000)
~~~

دوس Enter وانقل لتاب تاني على طول، واستنى ٥ ثواني وارجع. هتلاقي [[hidden open 0]]. الضغطة حصلت، والكلاس اتحط، وعدّت ثانية ونص، والـ [[opacity]] لسه صفر. وأول ما رجعت، القايمة ظهرت.

## ٢. نفس الحكاية بسكربت

الأدوات الصغيرة (وكتير من أدوات الـ AI اللي بتسوق متصفح) بتكلّم Chrome مباشرة. ده أبسط شكل ليها:

~~~js frozen.mjs
// frozen.mjs: talk to Chrome directly (CDP), the way small tools do. No Playwright, no packages. Node 22+
import { spawn } from "node:child_process"; import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { pathToFileURL } from "node:url"; import { setTimeout as sleep } from "node:timers/promises";
const CHROME = process.env.CHROME ?? { win32: "C:/Program Files/Google/Chrome/Application/chrome.exe", darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", linux: "google-chrome" }[process.platform];
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "frozen-"));
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=9333", $__bt--user-data-dir=$__{profile}$__bt, pathToFileURL("menu.html").href], { stdio: "ignore" });

let tab;
for (let i = 0; i < 100 && !tab; i++) { await sleep(100); tab = await fetch("http://127.0.0.1:9333/json").then(r => r.json()).then(l => l.find(t => t.url.endsWith("menu.html"))).catch(() => null); }
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
let id = 0; const waiting = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); waiting.get(m.id)?.(m.result); };
const send = (method, params) => new Promise(r => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async code => (await send("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true })).result.value;

const look = () => run($__bt[document.visibilityState, "class=" + menu.className, "opacity=" + getComputedStyle(menu).opacity,
  "animation=" + (menu.getAnimations().map(a => a.playState + " at " + a.currentTime + "ms").join() || "none")].join("  ")$__bt);
const frames = () => run($__btnew Promise(done => { let n = 0; const tick = () => { n++; requestAnimationFrame(tick); }; requestAnimationFrame(tick); setTimeout(() => done(n), 1000); })$__bt);

await sleep(500);
const other = await send("Target.createTarget", { url: "about:blank" });       // a second tab, opened in front of ours
await send("Target.activateTarget", { targetId: other.targetId });
await sleep(300);
console.log("frames in 1s:   ", await frames());
await run("btn.click()"); await sleep(1500);
console.log("1.5s after click", await look());
await send("Page.bringToFront"); await sleep(500);
console.log("tab in front:   ", await look());
console.log("frames in 1s:   ", await frames() > 20 ? "more than 20" : "few");
await send("Browser.close"); await sleep(500); fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
~~~

~~~text node frozen.mjs
frames in 1s:    0
1.5s after click hidden  class=open  opacity=0  animation=running at 0ms
tab in front:    visible  class=open  opacity=1  animation=none
frames in 1s:    more than 20
~~~

- [[Runtime.evaluate]]: بيشغّل JS جوه الصفحة. ده بيشتغل عادي والتاب مستخبي، وعشان كده الضغطة نجحت.
- [[frames()]]: [[requestAnimationFrame]] بينادي الدالة قبل كل رسمة. بنعدّهم في ثانية. الصفر هو الإجابة.
- [[Page.bringToFront]]: التاب بقى قدام، الرسم رجع، والحركة كملت.
- لو Chrome مش في المكان المعتاد، حط مساره في متغير البيئة [[CHROME]].

## ٣. ليه الـ JS شغال والحركة واقفة؟

حاجتين مختلفتين جوه المتصفح:

| | بيمشي بإيه | والتاب مستخبي |
|---|---|---|
| JavaScript، و [[setTimeout]]، و [[fetch]]، والكلاسات | أحداث | شغال (الـ timers بتتقل شوية) |
| [[transition]]، و [[animation]]، و [[requestAnimationFrame]] | فريم بيترسم | واقف. ليه يرسم حاجة محدش شايفها؟ |

و [[getComputedStyle]] بيرجّع القيمة **عند آخر فريم**. فهو مش بيكدب: عند آخر رسمة القايمة كانت مستخبية فعلًا.

مواقف التاب فيها مش ظاهر: تاب تاني اتفتح قدامه، أو الشباك متصغّر، أو (على بعض الأنظمة) شباك تاني مغطيه بالكامل، أو الأداة فتحت كذا تاب وبتشتغل عليهم مع بعض.

## ٤. ترتيب الفحص

| السؤال | الأمر | لو «لأ» |
|---|---|---|
| الضغطة وصلت؟ | [[menu.className]] و [[aria-expanded]] | المشكلة في الضغطة: درس «الضغطة راحت لعنصر تاني» |
| فيه حركة أصلًا؟ | [[menu.getAnimations().length]] | خلصت، أو القاعدة مش بتنطبق: بص على الـ CSS |
| بتتقدم؟ | [[currentTime]] مرتين بينهم شوية | الفريمات واقفة |
| المتصفح بيرسم؟ | [[visibilityState]]، وعدّ [[requestAnimationFrame]] | خلّي التاب قدام |

الترتيب مهم: أول سؤالين بيقولوا مشكلة في موقعك، والاتنين الأخرانيين مشكلة في التجربة. لو بدأت بـ «الـ CSS مش شغال» هتقعد تعدّل في كود سليم.

## ٥. و Playwright؟

Playwright بيقول لكل صفحة «إنتي اللي قدام» ([[Emulation.setFocusEmulationEnabled]])، فـ [[visibilityState]] عنده دايمًا [[visible]] والحركة بتكمل. بس الفريمات مبتجيش بنفس السرعة كل مرة، فاللي بيستنى «٢٠٠ وشوية» بيقع:

~~~js menu.spec.mjs
import { test, expect } from "@playwright/test"; import { pathToFileURL } from "node:url";
test.beforeEach(({ page }) => page.goto(pathToFileURL("menu.html").href));
test("sleep, then read once", async ({ page }) => {
  await page.locator("#btn").evaluate(b => b.click());
  await page.waitForTimeout(210);                                         // the transition is 200ms
  expect(await page.locator("#menu").evaluate(m => getComputedStyle(m).opacity)).toBe("1");
});
test("toHaveCSS keeps looking until it is true", async ({ page }) => {
  await page.locator("#btn").click();
  await expect(page.locator("#menu")).toHaveCSS("opacity", "1");
});
test("wait for the animation itself", async ({ page }) => {
  await page.locator("#btn").click();
  await page.locator("#menu").evaluate(m => Promise.all(m.getAnimations().map(a => a.finished)));
  expect(await page.locator("#menu").evaluate(m => getComputedStyle(m).opacity)).toBe("1");
});
~~~

~~~js playwright.config.mjs
export default { testDir: ".", testMatch: "*.spec.mjs", use: { channel: "chrome" } };
~~~

~~~bash
npm init -y && npm pkg set type=module
npm install -D @playwright/test
npx playwright test --repeat-each=10
~~~

([[channel: "chrome"]] بيستخدم Chrome اللي على جهازك. من غيره: [[npx playwright install chromium]].)

~~~text الناتج (على ويندوز، مختصر)
  5 failed
    menu.spec.mjs:3:1 › sleep, then read once
  25 passed (11.3s)
~~~

الأول وقع ٥ مرات من ١٠: [[Expected: "1" Received: "0"]]. والاتنين التانيين ٢٠ من ٢٠. العدد عندك هيختلف، وممكن ينجح كله على جهاز سريع. دي بالظبط مشكلته.

| الطريقة | بتستنى إيه |
|---|---|
| [[waitForTimeout(210)]] | ساعة الحيطة، مش المتصفح |
| [[toHaveCSS("opacity", "1")]] | النتيجة: بيقرا كل شوية لحد ما تبقى صح أو الوقت يخلص |
| [[getAnimations()]] و [[a.finished]] | الحركة نفسها. بس لو الفريمات واقفة، عمرها ما هتخلص |

## ٦. اللي اترفض

- **تزوّد الانتظار لـ ٣ ثواني:** والتاب مستخبي، ٣ ثواني زي نص ثانية: واقفة.
- **تشيل الـ transition من الموقع:** الناس هي اللي بتخسر عشان الأداة تنبسط.
- **تختبر الكلاس بس:** بيعدّي حتى لو الـ CSS مش موجود. الكلاس دليل إن الضغطة وصلت، مش إن حد شاف القايمة.`,
          deep: {
            why: R`الأداة بتقول «العنصر مش ظاهر» وده صحيح بالحرف، فبتصدّقها وتدوّر في الكود. ومحدش بيخطر على باله إن الوقت نفسه واقف، لأن كل حاجة تانية في الصفحة شغالة: الضغط، والطلبات، والـ Console.`,
            how: R`حركات CSS مربوطة بـ [[document.timeline]]، والـ timeline بيتقدم مع الفريمات. تاب [[hidden]] = صفر فريمات (في Chrome). عشان كده [[currentTime]] بيفضل ٠، و [[requestAnimationFrame]] مبيتناداش، وأي وعد بيستناهم ([[a.finished]]) بيفضل معلّق.`,
            when: R`أداة أوتوماتيك بتقول «مظهرش» والموقع شغال بإيدك. أو سكرين شوت طالع في نص الحركة. أو اختبار بيقع مرة ويعدّي مرة حوالين قايمة أو modal أو toast.`,
            mistakes: R`- [[waitForTimeout]] على قد مدة الـ transition.
- انتظار بـ [[requestAnimationFrame]] مرتين من غير حد أقصى: والتاب مستخبي، بيعلّق للأبد.
- [[Promise.all(a.finished)]] وفي الصفحة spinner حركته [[infinite]]: عمرها ما بتخلص.
- تصلّح الـ CSS قبل ما تسأل [[visibilityState]].`,
          },
          sol: R`[[frozen.mjs]] اتشغّل بـ Node 24 على Chrome 159 headless على ويندوز، مرتين بنفس الناتج، والاختبارات بـ [[@playwright/test]] على نفس Chrome. مسارات Chrome بتاعة ماك ولينكس في السكربت من غير تجربة. وجزء الشباك المتغطي من وثائق Chrome.`,
          ref: [
            { t: "MDN: Document.visibilityState", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilityState" },
            { t: "MDN: requestAnimationFrame (background tabs)", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame" },
            { t: "MDN: Element.getAnimations", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/getAnimations" },
            { t: "MDN: Animation.finished", url: "https://developer.mozilla.org/en-US/docs/Web/API/Animation/finished" },
            { t: "Playwright: toHaveCSS", url: "https://playwright.dev/docs/api/class-locatorassertions#locator-assertions-to-have-css" },
            { t: "Playwright: emulation (reducedMotion)", url: "https://playwright.dev/docs/api/class-testoptions#test-options-context-options" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**شخّص:** تلات تقارير من تلات أدوات. لكل واحد: المشكلة في الضغطة، ولا الـ CSS، ولا التجربة؟

~~~text
A) visible  class=      opacity=0  animation=none
B) hidden   class=open  opacity=0  animation=running at 0ms
C) visible  class=open  opacity=0  animation=none
~~~`, done: R`تلات إجابات مختلفة، وكل واحدة معاها الخطوة الجاية.`, sol: R`- **A: الضغطة.** الكلاس متحطش. الخطوة الجاية: مين اللي تحت نقطة الضغط؟ أو الـ JS وقع قبل ما يركّب الحدث؟ (الـ Console).
- **B: التجربة.** كل حاجة صح والوقت واقف. [[bringToFront]] وكرّر قبل ما تلمس الكود.
- **C: الـ CSS.** الكلاس موجود والمتصفح بيرسم ومفيش حركة، والقيمة [[0]]: قاعدة [[#menu.open]] مش بتكسب. افتح Styles وشوف مين شاطبها.

الفرق بين B و C كلمتين في آخر السطر. عشان كده اطبع الأربع قيم مع بعض كل مرة، مش [[opacity]] بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** دالة [[settle(page)]] لـ Playwright: توصّل كل حركة لآخرها على طول من غير ما تستنى فريمات، وتستحمل spinner حركته [[infinite]]. جرّبها على [[menu.html]] ومعاها عنصر بيلف.`, done: R`[[opacity]] بعد الضغطة [[0]]، وبعد [[settle]] [[1]]، من غير أي انتظار، ومن غير خطأ من الـ spinner.`, sol: R`~~~js settle.mjs
import { chromium } from "@playwright/test"; import { pathToFileURL } from "node:url";
// put every running animation at its end, whether or not the browser is drawing
export const settle = page => page.evaluate(() => document.getAnimations().forEach(a => { try { a.finish(); } catch { a.cancel(); } }));   // finish() refuses endless ones
const browser = await chromium.launch({ channel: "chrome" });
for (const reducedMotion of ["no-preference", "reduce"]) {
  const page = await (await browser.newContext({ reducedMotion })).newPage();
  await page.goto(pathToFileURL("menu.html").href);
  await page.addStyleTag({ content: "@media (prefers-reduced-motion: reduce) { * { transition: none !important; } } @keyframes spin { to { rotate: 1turn } } h1 { animation: spin 1s infinite }" });
  await page.evaluate(() => document.body.append(Object.assign(document.createElement("h1"), { textContent: "x" })));
  await page.locator("#btn").evaluate(b => b.click());
  const now = () => page.locator("#menu").evaluate(m => getComputedStyle(m).opacity);
  console.log(reducedMotion, "| right after the click:", await now());
  await settle(page); console.log(reducedMotion, "| after settle:", await now());
}
await browser.close();
~~~

~~~text node settle.mjs
no-preference | right after the click: 0
no-preference | after settle: 1
reduce | right after the click: 1
reduce | after settle: 1
~~~

- [[a.finish()]] بينقل الحركة لآخرها فورًا، فمش محتاج فريمات. أحسن من [[a.finished]] هنا.
- حركة [[infinite]] ملهاش آخر، و [[finish()]] عليها بيرمي خطأ، فبنلغيها بـ [[cancel()]].
- السطرين الأخرانيين: لو الموقع نفسه بيحترم [[prefers-reduced-motion]]، تشغيل الاختبارات بـ [[reducedMotion: "reduce"]] بيشيل المشكلة من أصلها. وده مكسب للناس كمان، مش للاختبار بس.
- السكرين شوت في Playwright عنده خيار جاهز: [[page.screenshot({ animations: "disabled" })]].` },
            { lvl: 'تطبيق', t: R`**قيس قبل ما تصدّق:** شغّل [[menu.spec.mjs]] بـ [[--repeat-each=10]]، وسجّل كام مرة وقع الاختبار الأول. وبعدين خلّي الانتظار ٢٠٠٠ بدل ٢١٠ وكرّر. هو كده اتصلّح؟`, done: R`رقمين، وجملة بتقول ليه «نجح ١٠ من ١٠» هنا مش تصليح.`, sol: R`~~~text الناتج
waitForTimeout(210):    8 failed   2 passed
waitForTimeout(2000):  10 passed
~~~

بـ ٢٠٠٠ نجح كله، بس بتمن: كل اختبار فيه قايمة بقى أطول بحوالي ثانيتين، ولو عندك ٥٠ اختبار دي دقيقة ونص انتظار في كل تشغيل. وهو لسه رهان: على جهاز CI مزحوم أو تاب مستخبي، ٢٠٠٠ ممكن متكفيش. [[toHaveCSS]] بيخلص أول ما القيمة تبقى صح (أجزاء من الثانية هنا)، وعنده ٥ ثواني لو احتاج. أسرع في العادي وأصبر في الصعب.` },
          ],
        }]
    },
]);
