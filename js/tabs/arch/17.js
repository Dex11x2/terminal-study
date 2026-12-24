// تكملة تاب arch: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/arch/01.js (شرح حقول الدرس في أوله)
MORE("arch", [
    {
      t: "تصميم حالة التطبيق",
      l: 2,
      n: "undo صح، والقيمة المحسوبة والكاش، وإصدارات صيغة الملف",
      projects: [
        { lvl: 'صغير', t: R`سلة محذوفات بترجّع، وبتفضى بعد ٣٠ يوم`, what: R`[[createList(now)]] بتدير ملاحظات: حذف، وترجيع، وقايمة السلة وفاضل كام يوم لكل واحدة، و [[purge()]] بتمسح اللي عدّى عليه ٣٠ يوم. والساعة بتيجي من برّه عشان تختبر ٣٠ يوم في جزء من الثانية. من درس «المصدر والنتيجة المحسوبة».`, done: R`الحذف بيخفي ومبيمسحش، وحذف الملاحظة مرتين مبيبدأش العدّ من الأول، والمسح بيحصل عند ٣٠ يوم بالظبط مش قبلها بمللي ثانية، وترجيع ملاحظة اتمسحت بيطلّع رسالة.`, sol: R`**هتشوف إيه:** تلات ملاحظات، واحدة اتحذفت يوم صفر، وساعة وهمية بنزقّها لحد يوم ٣٠.

~~~js trash.mjs
import assert from "node:assert/strict";
const DAY = 24 * 60 * 60 * 1000;

export function createList(now = Date.now) {
  const items = new Map();                       // id -> { text, deletedAt }
  const get = id => { if (!items.has(id)) throw new Error("no note with id " + id); return items.get(id); };
  return {
    add: (id, text) => void items.set(id, { text, deletedAt: null }),
    remove: id => { get(id).deletedAt ??= now(); },
    restore: id => { get(id).deletedAt = null; },
    visible: () => [...items].filter(([, n]) => n.deletedAt === null).map(([id]) => id),
    trash: () => [...items].filter(([, n]) => n.deletedAt !== null)
      .map(([id, n]) => ({ id, daysLeft: Math.max(0, Math.ceil((n.deletedAt + 30 * DAY - now()) / DAY)) })),
    purge() {
      const gone = [...items].filter(([, n]) => n.deletedAt !== null && now() - n.deletedAt >= 30 * DAY).map(([id]) => id);
      for (const id of gone) items.delete(id);
      return gone;
    },
  };
}

let today = Date.UTC(2030, 0, 1);                // our clock: the test moves it by hand
const list = createList(() => today);
for (const id of ["shop", "trip", "books"]) list.add(id, "note about " + id);
list.remove("trip");
console.log("day  0  visible:", list.visible().join(" "), "| trash:", JSON.stringify(list.trash()));
today += 10 * DAY;
list.remove("books"); list.remove("trip");       // trip is already in the trash: its date must not start again
console.log("day 10  trash:", JSON.stringify(list.trash()));
list.restore("books");
today += 20 * DAY - 1;
console.log("one ms before day 30, purged:", JSON.stringify(list.purge()));
today += 1;
console.log("day 30, purged:", JSON.stringify(list.purge()), "| visible:", list.visible().join(" "));
assert.throws(() => list.restore("trip"), /no note with id trip/);
assert.deepEqual(list.purge(), []);
console.log("restoring a purged note is refused, a second purge does nothing");
~~~

~~~text الناتج: node trash.mjs
day  0  visible: shop books | trash: [{"id":"trip","daysLeft":30}]
day 10  trash: [{"id":"trip","daysLeft":20},{"id":"books","daysLeft":30}]
one ms before day 30, purged: []
day 30, purged: ["trip"] | visible: shop books
restoring a purged note is refused, a second purge does nothing
~~~

**كل حتة بتعمل إيه:**

- **مصدر واحد:** [[deletedAt]]. «محذوفة ولا لأ» و «فاضل كام يوم» و «تتمسح ولا لأ» كلهم بيتحسبوا منه. لو خزّنت كمان [[isDeleted]] و [[daysLeft]]، الأول هينسى يتحدّث مع الترجيع، والتاني بيبقى غلط تاني يوم من غير ما حد يلمسه.
- [[now = Date.now]]: الساعة parameter. البرنامج الحقيقي بيسيبها، والاختبار بيدّيها دالة بترجّع [[today]] بتاعته. من غير كده اختبار الـ ٣٠ يوم محتاج ٣٠ يوم.
- [[deletedAt ??= now()]]: بتكتب لو القيمة [[null]] بس. لو كتبت [[=]]، الحذف التاني (ضغطة مكررة، أو جهاز تاني بعت نفس الأمر) هيبدأ العدّ من الأول.
- [[Math.ceil]]: فاضل نص يوم = بنقول «يوم»، مش «صفر» والملاحظة لسه موجودة.
- [[purge]] بترجّع اللي مسحته، فتقدر تكتبه في اللوج. ولو اتشغلت مرتين ورا بعض، التانية مبتعملش حاجة، فينفع تتحط في cron.

**في قاعدة بيانات** نفس الفكرة عمود [[deleted_at]]. والخطر إن كل استعلام لازم يفتكر [[WHERE deleted_at IS NULL]]، فاعملها view واحدة يقرا منها الكل.` },
        { lvl: 'صغير', t: R`كاش بيفتّش على نفسه`, what: R`[[memo(name, compute, options)]] بتلف أي دالة وتفتكر نتايجها: ليها حجم أقصى، وبتعدّ كام مرة نفعت، وكل كذا نداء بتحسب من جديد وتقارن وتصرّخ لو الكاش كداب. من درس «المصدر والنتيجة المحسوبة».`, done: R`الكاش مبيعدّيش الحجم الأقصى، وبيرمي **الأقدم استخدامًا** مش الأقدم دخولًا، والتفتيش مسك دالة بتقرا متغيّر من برّه، وبعد ما المتغيّر بقى argument مفيش غلط.`, sol: R`**هتشوف إيه:** تلات استخدامات: واحد سليم، وواحد فيه الغلطة المشهورة والكاش بيمسكها، والإصلاح.

~~~js memo.mjs
import { isDeepStrictEqual } from "node:util";

export function memo(name, compute, { size = 100, checkEvery = 0 } = {}) {
  const box = new Map();
  let calls = 0;
  const stats = { hits: 0, misses: 0, wrong: 0 };
  const get = (...args) => {
    calls++;
    const key = JSON.stringify(args);
    if (!box.has(key)) {
      stats.misses++;
      const value = compute(...args);
      box.set(key, value);
      if (box.size > size) box.delete(box.keys().next().value);
      return value;
    }
    stats.hits++;
    const value = box.get(key);
    box.delete(key); box.set(key, value);              // used now, so it is the last one to be dropped
    if (checkEvery && calls % checkEvery === 0) {
      const fresh = compute(...args);
      if (!isDeepStrictEqual(fresh, value)) {
        stats.wrong++;
        console.log("CACHE WRONG:", name + key, "kept", JSON.stringify(value), "but fresh is", JSON.stringify(fresh));
        box.set(key, fresh);
        return fresh;
      }
    }
    return value;
  };
  return Object.assign(get, { stats });
}

// a good use: the answer depends on the arguments only
const shipping = memo("shipping", (city, kilos) => ({ city, price: (city === "Asyut" ? 60 : 40) + kilos * 5 }), { size: 2, checkEvery: 1 });
shipping("Cairo", 2); shipping("Asyut", 1); shipping("Cairo", 2); shipping("Tanta", 3); shipping("Cairo", 2); shipping("Asyut", 1);
console.log("shipping:", JSON.stringify(shipping.stats));

// a bad use: the answer also reads something that is not an argument
let tax = 0.14;
const withTax = memo("withTax", price => Math.round(price * (1 + tax) * 100) / 100, { checkEvery: 2 });
withTax(100); withTax(100);
tax = 0.1;
console.log("after the tax changed:", withTax(100), withTax(100), withTax(100));
console.log("withTax: ", JSON.stringify(withTax.stats));

// the fix: everything the answer reads is an argument
const fixed = memo("fixed", (price, tax) => Math.round(price * (1 + tax) * 100) / 100, { checkEvery: 1 });
console.log("fixed:", fixed(100, 0.14), fixed(100, 0.14), fixed(100, 0.1), JSON.stringify(fixed.stats));
~~~

~~~text الناتج: node memo.mjs
shipping: {"hits":2,"misses":4,"wrong":0}
CACHE WRONG: withTax[100] kept 114 but fresh is 110
after the tax changed: 114 110 110
withTax:  {"hits":4,"misses":1,"wrong":1}
fixed: 114 114 110 {"hits":1,"misses":2,"wrong":0}
~~~

**اقرا السطور بالترتيب:**

- [[shipping]]: ست نداءات والحجم ٢. «القاهرة» نفعت مرتين لأنها كل ما تتسأل بترجع لآخر الصف. و «أسيوط» اترمت لما «طنطا» دخلت، فاتحسبت تاني: ٤ حسابات.
- [[withTax]]: الضريبة اتغيّرت من 0.14 لـ 0.1. أول نداء بعد التغيير رجّع **114 القديمة** من غير أي صوت، والتاني كان دوره في التفتيش فمسكها وصلّحها.
- [[fixed]]: الضريبة بقت argument، فسعر بضريبة تانية بقى مفتاح تاني، والتفتيش على كل نداء ملقاش حاجة.

**كل حتة بتعمل إيه:**

- [[JSON.stringify(args)]] هو المفتاح. كفاية للنصوص والأرقام والـ objects البسيطة. ومينفعش لـ [[Map]] (بتبقى [[{}]]) ولا لدوال، و [[{a, b}]] غير [[{b, a}]].
- الـ [[Map]] بتحافظ على ترتيب الدخول. فامسح وضيف تاني = «روح لآخر الصف»، وأول مفتاح ([[keys().next().value]]) هو الأقدم استخدامًا. ده LRU في سطرين.
- [[checkEvery]]: في التطوير خليها 1 (كل نداء)، وعلى السيرفر رقم كبير أو صفر. التفتيش بيحسب من جديد، فـ 1 معناها إنك دفعت تمن الحساب **والكاش**.
- [[isDeepStrictEqual]] مش [[===]]، لأن كل حساب بيرجّع object جديد حتى لو نفس القيم.

**متنساش:** القيمة اللي راجعة هي نفس الـ object اللي في الكاش. لو اللي نادى عدّل فيها، بوّظها للي بعده. جمّدها بـ [[Object.freeze]] لو مش واثق.` },
        { lvl: 'متوسط', t: R`سلة شرا: كوبون بشرط، وشحن، وتراجع`, what: R`صفحة سلة: زوّد وقلل، وكوبون محتاج مبلغ معيّن، وشحن مجاني فوق ٤٠٠ جنيه، وتراجع وإعادة. الـ state فيها **اختيارات الزبون بس**، وكل رقم على الشاشة محسوب. من درسين «المصدر والنتيجة المحسوبة» و «undo و redo».`, done: R`الكوبون بيشتغل لوحده لما المبلغ يكمل ويقف لو قلّ، وتراجع واحد بيلغي مجموعة ضغطات «+» ورا بعض على نفس المنتج، وكوبون غلط مبيلمسش السلة، و [[node --test]] ناجح.`, sol: R`**هتشوف إيه:** حط شنطة وكوبون [[BIG20]]: هيقولك فاضل كام. زوّد شنطة: الخصم اشتغل والشحن بقى صفر من غير ما تعمل حاجة. واضغط تراجع وبص على الكلام اللي على الزرار.

~~~view 560 السلة الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سلة الشرا</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; max-width: 460px; color: #0f172a }
h1 { font-size: 22px; margin: 0 0 8px }
button, input { font: inherit; padding: 4px 12px }
input { width: 9em }
ul { list-style: none; padding: 0 }
li { display: flex; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid #e2e8f0 }
li span:first-child { flex: 1 }
b { min-width: 2ch; text-align: center }
dl { display: grid; grid-template-columns: 1fr auto; gap: 2px 20px; background: #f1f5f9; border-radius: 12px; padding: 12px }
dd { margin: 0; text-align: end }
.total { font-weight: 700; font-size: 19px }
</style>
</head>
<body>
<h1>سلة الشرا</h1>
<ul id="shelf"></ul>
<form id="couponForm"><label>كوبون <input id="code" dir="ltr" placeholder="TEN أو BIG20" autocomplete="off"></label> <button>طبّق</button> <button type="button" id="noCoupon">شيله</button></form>
<dl id="sums"></dl>
<p><button id="undo"></button> <button id="redo"></button></p>
<p id="say" role="status"></p>
<script>
// the lesson's History, without preview: every change here is one step
class History {
  constructor(state) { this.state = state; this.past = []; this.future = []; }
  change(name, next, { merge = false } = {}) {
    if (next === this.state) return;
    const last = this.past.at(-1);
    if (merge && last?.name === name && this.future.length === 0) last.after = next;
    else this.past.push({ name, before: this.state, after: next });
    this.state = next; this.future = [];
  }
  undo() { const s = this.past.pop(); if (s) { this.future.push(s); this.state = s.before; } return s?.name; }
  redo() { const s = this.future.pop(); if (s) { this.past.push(s); this.state = s.after; } return s?.name; }
}
if (typeof module !== "undefined") module.exports = { History };
</script>
<script>
// the source: what the customer chose. Prices are in piastres (whole numbers), so 0.1 + 0.2 never happens
const PRODUCTS = { mug: { name: "كوباية", price: 8550 }, bag: { name: "شنطة", price: 32000 }, pen: { name: "قلم", price: 1525 } };
const COUPONS = { TEN: { percent: 10, from: 0 }, BIG20: { percent: 20, from: 50000 } };
const EMPTY = { counts: {}, coupon: null };

const setCount = (cart, id, count) => {
  if (!PRODUCTS[id]) throw new Error("no product " + id);
  const { [id]: old = 0, ...rest } = cart.counts, wanted = Math.max(0, Math.min(99, count));
  if (wanted === old) return cart;
  return { ...cart, counts: wanted === 0 ? rest : { ...cart.counts, [id]: wanted } };
};
const setCoupon = (cart, code) => {
  if (code !== null && !COUPONS[code]) throw new Error("no coupon " + code);
  return code === cart.coupon ? cart : { ...cart, coupon: code };
};
// everything on the screen: always computed, never stored
function summary({ counts, coupon }) {
  const lines = Object.entries(counts).map(([id, count]) => ({ id, name: PRODUCTS[id].name, count, total: PRODUCTS[id].price * count }));
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0), rule = COUPONS[coupon];
  const missing = rule ? Math.max(0, rule.from - subtotal) : 0;
  const discount = rule && missing === 0 ? Math.round(subtotal * rule.percent / 100) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 40000 ? 0 : 5000;
  return { lines, subtotal, discount, missing, shipping, total: subtotal - discount + shipping };
}
if (typeof module !== "undefined") module.exports = { PRODUCTS, COUPONS, EMPTY, setCount, setCoupon, summary };
</script>
<script>
const $ = id => document.getElementById(id), history_ = new History(EMPTY);
const money = piastres => "\u2066" + (piastres / 100).toFixed(2) + "\u2069 جنيه";   // the two marks keep the minus on the left of the number
const names = { coupon: "الكوبون" };
for (const [id, p] of Object.entries(PRODUCTS)) names["count " + id] = "عدد " + p.name;

function draw() {
  const cart = history_.state, s = summary(cart);
  $("shelf").innerHTML = Object.entries(PRODUCTS).map(([id, p]) =>
    '<li><span>' + p.name + " (" + money(p.price) + ')</span><button data-id="' + id + '" data-by="-1" aria-label="قلل ' + p.name + '">−</button><b>' + (cart.counts[id] ?? 0) + '</b><button data-id="' + id + '" data-by="1" aria-label="زوّد ' + p.name + '">+</button></li>').join("");
  const rows = [["المجموع", s.subtotal], ["الخصم" + (cart.coupon ? " (" + cart.coupon + ")" : ""), -s.discount], ["الشحن", s.shipping], ["الإجمالي", s.total]];
  $("sums").innerHTML = rows.map(([name, value], i) => "<dt" + (i === 3 ? ' class="total"' : "") + ">" + name + "</dt><dd" + (i === 3 ? ' class="total"' : "") + ">" + money(value || 0) + "</dd>").join("");
  $("say").textContent = s.missing ? "زوّد بـ " + money(s.missing) + " والكوبون يشتغل." : "";
  for (const [id, word, list] of [["undo", "تراجع", history_.past], ["redo", "إعادة", history_.future]]) {
    $(id).disabled = !list.length;
    $(id).textContent = word + (list.length ? ": " + names[list.at(-1).name] : "");
  }
}
$("shelf").onclick = e => {
  const { id, by } = e.target.dataset;
  if (!id) return;
  history_.change("count " + id, setCount(history_.state, id, (history_.state.counts[id] ?? 0) + Number(by)), { merge: true });
  draw();
  $("shelf").querySelector('[data-id="' + id + '"][data-by="' + by + '"]').focus();
};
$("couponForm").onsubmit = e => {
  e.preventDefault();
  try { history_.change("coupon", setCoupon(history_.state, $("code").value.trim().toUpperCase())); draw(); }
  catch { $("say").textContent = "الكوبون ده مش موجود."; }
};
$("noCoupon").onclick = () => { history_.change("coupon", setCoupon(history_.state, null)); draw(); };
$("undo").onclick = () => { history_.undo(); draw(); };
$("redo").onclick = () => { history_.redo(); draw(); };
draw();
</script>
</body>
</html>
~~~

~~~js history.js
// the lesson's History, without preview: every change here is one step
class History {
  constructor(state) { this.state = state; this.past = []; this.future = []; }
  change(name, next, { merge = false } = {}) {
    if (next === this.state) return;
    const last = this.past.at(-1);
    if (merge && last?.name === name && this.future.length === 0) last.after = next;
    else this.past.push({ name, before: this.state, after: next });
    this.state = next; this.future = [];
  }
  undo() { const s = this.past.pop(); if (s) { this.future.push(s); this.state = s.before; } return s?.name; }
  redo() { const s = this.future.pop(); if (s) { this.past.push(s); this.state = s.after; } return s?.name; }
}
if (typeof module !== "undefined") module.exports = { History };
~~~

~~~js cart.js
// the source: what the customer chose. Prices are in piastres (whole numbers), so 0.1 + 0.2 never happens
const PRODUCTS = { mug: { name: "كوباية", price: 8550 }, bag: { name: "شنطة", price: 32000 }, pen: { name: "قلم", price: 1525 } };
const COUPONS = { TEN: { percent: 10, from: 0 }, BIG20: { percent: 20, from: 50000 } };
const EMPTY = { counts: {}, coupon: null };

const setCount = (cart, id, count) => {
  if (!PRODUCTS[id]) throw new Error("no product " + id);
  const { [id]: old = 0, ...rest } = cart.counts, wanted = Math.max(0, Math.min(99, count));
  if (wanted === old) return cart;
  return { ...cart, counts: wanted === 0 ? rest : { ...cart.counts, [id]: wanted } };
};
const setCoupon = (cart, code) => {
  if (code !== null && !COUPONS[code]) throw new Error("no coupon " + code);
  return code === cart.coupon ? cart : { ...cart, coupon: code };
};
// everything on the screen: always computed, never stored
function summary({ counts, coupon }) {
  const lines = Object.entries(counts).map(([id, count]) => ({ id, name: PRODUCTS[id].name, count, total: PRODUCTS[id].price * count }));
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0), rule = COUPONS[coupon];
  const missing = rule ? Math.max(0, rule.from - subtotal) : 0;
  const discount = rule && missing === 0 ? Math.round(subtotal * rule.percent / 100) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 40000 ? 0 : 5000;
  return { lines, subtotal, discount, missing, shipping, total: subtotal - discount + shipping };
}
if (typeof module !== "undefined") module.exports = { PRODUCTS, COUPONS, EMPTY, setCount, setCoupon, summary };
~~~

~~~js cart.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { PRODUCTS, EMPTY, setCount, setCoupon, summary } = require("./cart.js");
const { History } = require("./history.js");
const pick = ({ subtotal, discount, missing, shipping, total }) => ({ subtotal, discount, missing, shipping, total });

test("a coupon that needs 500 pounds waits, works, then waits again", () => {
  let cart = setCoupon(setCount(EMPTY, "bag", 1), "BIG20");
  assert.deepEqual(pick(summary(cart)), { subtotal: 32000, discount: 0, missing: 18000, shipping: 5000, total: 37000 });
  cart = setCount(cart, "bag", 2);
  assert.deepEqual(pick(summary(cart)), { subtotal: 64000, discount: 12800, missing: 0, shipping: 0, total: 51200 });
  cart = setCount(cart, "bag", 1);
  assert.equal(summary(cart).discount, 0);
});
test("the discount can bring the shipping back", () => {
  const cart = setCount(setCount(EMPTY, "bag", 1), "mug", 1);
  assert.equal(summary(cart).shipping, 0);
  assert.equal(summary(setCoupon(cart, "TEN")).shipping, 5000);
});
test("wrong input does not touch the cart, and count 0 removes the line", () => {
  const cart = setCount(EMPTY, "pen", 3);
  assert.throws(() => setCoupon(cart, "FREE"), /no coupon FREE/);
  assert.throws(() => setCount(cart, "car", 1), /no product car/);
  assert.deepEqual(setCount(cart, "pen", 0), EMPTY);
  assert.equal(setCount(cart, "pen", 3), cart);
});
test("300 random changes: undo all gives the empty cart, redo all gives the same summary", () => {
  let seed = 2;
  const random = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % 9973 % n;
  const history = new History(EMPTY), ids = Object.keys(PRODUCTS);
  for (let i = 0; i < 300; i++) {
    const id = ids[random(3)];
    if (random(4) === 0) history.change("coupon", setCoupon(history.state, [null, "TEN", "BIG20"][random(3)]));
    else history.change("count " + id, setCount(history.state, id, random(6)), { merge: true });
  }
  const end = summary(history.state);
  while (history.undo()); assert.deepEqual(history.state, EMPTY);
  while (history.redo()); assert.deepEqual(summary(history.state), end);
});
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سلة الشرا</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<h1>سلة الشرا</h1>
<ul id="shelf"></ul>
<form id="couponForm"><label>كوبون <input id="code" dir="ltr" placeholder="TEN أو BIG20" autocomplete="off"></label> <button>طبّق</button> <button type="button" id="noCoupon">شيله</button></form>
<dl id="sums"></dl>
<p><button id="undo"></button> <button id="redo"></button></p>
<p id="say" role="status"></p>
<script src="history.js"></script>
<script src="cart.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 16px; max-width: 460px; color: #0f172a }
h1 { font-size: 22px; margin: 0 0 8px }
button, input { font: inherit; padding: 4px 12px }
input { width: 9em }
ul { list-style: none; padding: 0 }
li { display: flex; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid #e2e8f0 }
li span:first-child { flex: 1 }
b { min-width: 2ch; text-align: center }
dl { display: grid; grid-template-columns: 1fr auto; gap: 2px 20px; background: #f1f5f9; border-radius: 12px; padding: 12px }
dd { margin: 0; text-align: end }
.total { font-weight: 700; font-size: 19px }
~~~

~~~js app.js
const $ = id => document.getElementById(id), history_ = new History(EMPTY);
const money = piastres => "\u2066" + (piastres / 100).toFixed(2) + "\u2069 جنيه";   // the two marks keep the minus on the left of the number
const names = { coupon: "الكوبون" };
for (const [id, p] of Object.entries(PRODUCTS)) names["count " + id] = "عدد " + p.name;

function draw() {
  const cart = history_.state, s = summary(cart);
  $("shelf").innerHTML = Object.entries(PRODUCTS).map(([id, p]) =>
    '<li><span>' + p.name + " (" + money(p.price) + ')</span><button data-id="' + id + '" data-by="-1" aria-label="قلل ' + p.name + '">−</button><b>' + (cart.counts[id] ?? 0) + '</b><button data-id="' + id + '" data-by="1" aria-label="زوّد ' + p.name + '">+</button></li>').join("");
  const rows = [["المجموع", s.subtotal], ["الخصم" + (cart.coupon ? " (" + cart.coupon + ")" : ""), -s.discount], ["الشحن", s.shipping], ["الإجمالي", s.total]];
  $("sums").innerHTML = rows.map(([name, value], i) => "<dt" + (i === 3 ? ' class="total"' : "") + ">" + name + "</dt><dd" + (i === 3 ? ' class="total"' : "") + ">" + money(value || 0) + "</dd>").join("");
  $("say").textContent = s.missing ? "زوّد بـ " + money(s.missing) + " والكوبون يشتغل." : "";
  for (const [id, word, list] of [["undo", "تراجع", history_.past], ["redo", "إعادة", history_.future]]) {
    $(id).disabled = !list.length;
    $(id).textContent = word + (list.length ? ": " + names[list.at(-1).name] : "");
  }
}
$("shelf").onclick = e => {
  const { id, by } = e.target.dataset;
  if (!id) return;
  history_.change("count " + id, setCount(history_.state, id, (history_.state.counts[id] ?? 0) + Number(by)), { merge: true });
  draw();
  $("shelf").querySelector('[data-id="' + id + '"][data-by="' + by + '"]').focus();
};
$("couponForm").onsubmit = e => {
  e.preventDefault();
  try { history_.change("coupon", setCoupon(history_.state, $("code").value.trim().toUpperCase())); draw(); }
  catch { $("say").textContent = "الكوبون ده مش موجود."; }
};
$("noCoupon").onclick = () => { history_.change("coupon", setCoupon(history_.state, null)); draw(); };
$("undo").onclick = () => { history_.undo(); draw(); };
$("redo").onclick = () => { history_.redo(); draw(); };
draw();
~~~

~~~text الناتج: node --test cart.test.js (شيلنا الأوقات)
✔ a coupon that needs 500 pounds waits, works, then waits again
✔ the discount can bring the shipping back
✔ wrong input does not touch the cart, and count 0 removes the line
✔ 300 random changes: undo all gives the empty cart, redo all gives the same summary
ℹ tests 4
ℹ pass 4
ℹ fail 0
~~~

**كل حتة بتعمل إيه:**

- **المصدر حاجتين:** [[counts]] و [[coupon]]. الخصم والشحن والإجمالي مش متخزنين، فالكوبون اللي «لسه مش كامل» بيشتغل لوحده مع أول ضغطة تكمّل المبلغ. لو كنت خزّنت [[discount]]، كنت هتفتكر تحدّثه في الزيادة، وتنساه في النقصان أو في التراجع.
- **التراجع بيخزّن المصدر بس**، والباقي بيتحسب بعده. مفيش حالة اسمها «رجّعت العدد والإجمالي فضل قديم».
- **الأسعار بالقرش**: أرقام صحيحة، والتقريب في مكان واحد ([[Math.round]] في الخصم)، والقسمة على ١٠٠ للعرض بس.
- [[setCount]] و [[setCoupon]] بيرجّعوا **نفس الـ object** لو مفيش تغيير، و [[change]] بتقارن بـ [[===]]. فالضغط على «−» والعدد صفر مبيعملش خطوة تراجع فاضية.
- [[{ merge: true }]] على العدد: خمس ضغطات «+» على نفس المنتج خطوة واحدة. والكوبون من غير دمج، لأن كل كوبون قرار لوحده.
- التقليل بيمسح السطر خالص عند الصفر ([[rest]])، فالسلة الفاضية بعد التراجع **تساوي** [[EMPTY]]، وده اللي الاختبار الأخير بيتأكد منه بعد ٣٠٠ تغيير.
- الاختبار التاني بيوريك حالة مش واضحة: كوبون ١٠٪ نزّل المبلغ تحت ٤٠٠، فالشحن رجع. ده قرار شغل، واسأل صاحب المتجر فيه، بس المهم إنه مكتوب في سطر واحد.
- [[\u2066]] و [[\u2069]] في [[money]]: علامتين مش باينين بيقولوا للمتصفح «اللي جوه شمال ليمين». من غيرهم علامة السالب بتظهر بعد الرقم في صفحة عربي.

**على السيرفر:** اعمل نفس الحسبة هناك من [[counts]] و [[coupon]] بس. لو السيرفر صدّق [[total]] جاي من الصفحة، أي حد يقدر يدفع جنيه.

**اتجرّب في Chrome:** شنطة و [[BIG20]]: خصم صفر و «زوّد بـ 180.00 جنيه». شنطة تانية: خصم 128 وشحن صفر وإجمالي 512. تراجع: رجعت لـ 370 والرسالة رجعت. وكوبون [[NOPE]] ظهرت رسالته والأرقام متغيّرتش. وخمس ضغطات على القلم زوّدوا خطوة واحدة.` },
        { lvl: 'متوسط', t: R`أداة بترقّي فولدر ملاحظات لآخر إصدار`, what: R`[[node migrate.mjs notes]] بتعدّي على كل ملف JSON وترقّيه من أي إصدار قديم للحالي، وبتاخد نسخة احتياطي، ومبتوقفش عند ملف بايظ. ومعاها [[--dry]] تقول هتعمل إيه من غير ما تلمس حاجة. من درس «إصدارات صيغة الملف».`, done: R`الملف البايظ والملف الأجدد من البرنامج بيفضلوا زي ما هم بالحرف وبيظهروا في الناتج، وكود الخروج 1 لو فيه ملف اتساب، والتشغيل التاني مبيغيّرش حاجة ومبيكتبش فوق النسخة الاحتياطي، والحقول اللي البرنامج ميعرفهاش مبتضيعش.`, sol: R`**هتشوف إيه:** خمس ملفات: واحد من غير رقم إصدار، وواحد إصدار ٢، وواحد جاهز، وواحد من المستقبل، وواحد مقطوع في نصه. الأداة بتشتغل تجربة، وبعدين بجد، وبعدين مرة تانية.

~~~js make-old.mjs
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("notes", { recursive: true });
const write = (name, data) => writeFileSync("notes/" + name, typeof data === "string" ? data : JSON.stringify(data));
write("shopping.json", { title: "shopping", text: "milk\nbread", tags: "home,food" });                       // version 1 had no version field
write("trip.json", { version: 2, title: "trip", text: "book the train", tags: ["travel"], extra: { color: "blue" } });
write("done.json", { version: 3, title: "done", blocks: [{ type: "text", text: "nothing to do" }], tags: [] });
write("future.json", { version: 7, title: "from a newer program" });
write("cut.json", '{"title":"cut in the mid');
~~~

~~~js migrate.mjs
import { readdirSync, readFileSync, writeFileSync, renameSync, mkdirSync, copyFileSync, constants } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const CURRENT = 3;
const upgrades = {
  1: note => ({ ...note, version: 2, tags: (note.tags ?? "").split(",").filter(Boolean) }),
  2: ({ text, ...note }) => ({ ...note, version: 3, blocks: text ? [{ type: "text", text }] : [] }),
};
export function upgrade(note) {
  if (note === null || typeof note !== "object" || Array.isArray(note)) throw new Error("not a note");
  let version = note.version ?? 1;
  if (!Number.isInteger(version) || version < 1) throw new Error("bad version: " + JSON.stringify(version));
  if (version > CURRENT) throw new Error("version " + version + " is newer than this program (" + CURRENT + ")");
  while (version < CURRENT) { note = upgrades[version](note); version = note.version; }
  return note;
}

function run(folder, dry) {
  const backup = join(folder, "backup");
  const count = { same: 0, upgraded: 0, failed: 0 };
  for (const name of readdirSync(folder).filter(n => n.endsWith(".json")).sort()) {
    const path = join(folder, name);
    try {
      const old = JSON.parse(readFileSync(path, "utf8")), next = upgrade(old);
      if (next === old) { count.same++; continue; }
      if (!dry) {
        mkdirSync(backup, { recursive: true });
        try { copyFileSync(path, join(backup, name), constants.COPYFILE_EXCL); }   // never write over an older backup
        catch (error) { if (error.code !== "EEXIST") throw error; }
        writeFileSync(path + ".tmp", JSON.stringify(next, null, 2));
        renameSync(path + ".tmp", path);
      }
      count.upgraded++;
      console.log((dry ? "would upgrade " : "upgraded ") + name + ": " + (old.version ?? 1) + " -> " + CURRENT);
    } catch (error) {
      count.failed++;
      console.log("SKIPPED " + name + ": " + error.message);
    }
  }
  console.log(JSON.stringify(count));
  return count.failed ? 1 : 0;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [folder, flag] = process.argv.slice(2);
  if (!folder || (flag && flag !== "--dry")) { console.error("usage: node migrate.mjs <folder> [--dry]"); process.exitCode = 2; }
  else process.exitCode = run(folder, flag === "--dry");
}
~~~

~~~js migrate.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { upgrade, CURRENT } from "./migrate.mjs";

test("one saved example of every old version still opens", () => {
  assert.deepEqual(upgrade({ title: "a", text: "x", tags: "p,q" }), { title: "a", version: 3, tags: ["p", "q"], blocks: [{ type: "text", text: "x" }] });
  assert.deepEqual(upgrade({ version: 2, title: "a", text: "", tags: [] }), { version: 3, title: "a", tags: [], blocks: [] });
});
test("fields we do not know are kept", () => assert.equal(upgrade({ version: 2, text: "x", extra: 5 }).extra, 5));
test("the newest version comes back as the same object", () => {
  const note = { version: CURRENT, title: "a" };
  assert.equal(upgrade(note), note);
});
test("newer, broken and strange files are refused", () => {
  assert.throws(() => upgrade({ version: 4 }), /newer/);
  assert.throws(() => upgrade({ version: "two" }), /bad version/);
  assert.throws(() => upgrade([]), /not a note/);
});
~~~

~~~text الناتج: node make-old.mjs، وبعدين التجربة
$ node make-old.mjs
$ node migrate.mjs notes --dry; echo "exit $?"
SKIPPED cut.json: Unterminated string in JSON at position 24 (line 1 column 25)
SKIPPED future.json: version 7 is newer than this program (3)
would upgrade shopping.json: 1 -> 3
would upgrade trip.json: 2 -> 3
{"same":1,"upgraded":2,"failed":2}
exit 1
$ ls notes
cut.json
done.json
future.json
shopping.json
trip.json
~~~

~~~text الناتج: التشغيل بجد
$ node migrate.mjs notes; echo "exit $?"
SKIPPED cut.json: Unterminated string in JSON at position 24 (line 1 column 25)
SKIPPED future.json: version 7 is newer than this program (3)
upgraded shopping.json: 1 -> 3
upgraded trip.json: 2 -> 3
{"same":1,"upgraded":2,"failed":2}
exit 1
$ ls notes notes/backup
notes:
backup
cut.json
done.json
future.json
shopping.json
trip.json

notes/backup:
shopping.json
trip.json
$ cat notes/trip.json; echo
{
  "version": 3,
  "title": "trip",
  "tags": [
    "travel"
  ],
  "extra": {
    "color": "blue"
  },
  "blocks": [
    {
      "type": "text",
      "text": "book the train"
    }
  ]
}
$ cat notes/backup/trip.json; echo
{"version":2,"title":"trip","text":"book the train","tags":["travel"],"extra":{"color":"blue"}}
$ cat notes/cut.json
{"title":"cut in the mid
~~~

~~~text الناتج: مرة تانية، ومن غير فولدر
$ node migrate.mjs notes; echo "exit $?"
SKIPPED cut.json: Unterminated string in JSON at position 24 (line 1 column 25)
SKIPPED future.json: version 7 is newer than this program (3)
{"same":3,"upgraded":0,"failed":2}
exit 1
$ node migrate.mjs; echo "exit $?"
usage: node migrate.mjs <folder> [--dry]
exit 2
~~~

~~~text الناتج: node --test migrate.test.mjs (شيلنا الأوقات)
✔ one saved example of every old version still opens
✔ fields we do not know are kept
✔ the newest version comes back as the same object
✔ newer, broken and strange files are refused
ℹ tests 4
ℹ pass 4
ℹ fail 0
~~~

**كل حتة بتعمل إيه:**

- [[upgrade]] دالة صافية: object داخل و object خارج، من غير ملفات. عشان كده تتختبر بسطر، والأداة نفسها بقت غلاف حواليها.
- [[{ ...note }]] في كل ترقية بينقل كل الحقول، حتى [[extra]] اللي البرنامج ميعرفهاش. لو كتبت [[{ title: note.title, … }]] بإيدك، أي حقل زيادة بيختفي من غير رسالة.
- [[if (next === old)]]: الملف الجاهز بيرجع **نفس الـ object**، فمبنكتبش عليه خالص. وده اللي بيخلي التشغيل التاني مبيعملش حاجة.
- **ملف مؤقت وبعدين [[renameSync]]**: لو الكهربا قطعت في نص الكتابة، اللي بيتبهدل هو [[.tmp]]، والملف الأصلي لسه سليم.
- [[COPYFILE_EXCL]]: «انسخ، ولو موجودة متنسخش». لو بعد شهر رقّيت لإصدار ٤، النسخة الاحتياطي الأقدم متتمسحش. وبنبلع [[EEXIST]] بس، وأي غلط تاني (ديسك مليان، صلاحيات) بيوقّف الملف ده **قبل** ما نكتب عليه.
- الـ [[try]] حوالين **كل ملف** لوحده. ملف واحد مقطوع مش سبب إن الباقي ميترقّاش. وكود الخروج 1 بيقول للـ script اللي شغّلك إن فيه حاجة محتاجة عين.

**في PowerShell** أوامر [[node]] زي ما هي، وكود الخروج اسمه [[$LASTEXITCODE]] بدل [[$?]]، وفولدرين مع [[ls]] بينهم فاصلة: [[ls notes, notes/backup]]. من غير الفاصلة التاني بيتفهم كفلتر أسماء، وبيطلع [[Could not find a part of the path]].

**اختيار تاني:** ترقّي الملف ساعة ما يتفتح بس (زي الدرس)، من غير أداة. ده كفاية لبرنامج على جهاز المستخدم. الأداة لما الملفات عندك إنت، أو لما برنامج تاني بيقراها وميعرفش غير الشكل الجديد.` },
        { lvl: 'كبير', t: R`لوحة ملاحظات: سحب، وتراجع، وحفظ مبيكدبش`, what: R`صفحة عليها ورق ملاحظات: تضيف، وتسحب، وتكتب، وتمسح، وتتراجع في كل ده، وتتحفظ لوحدها، وتصدّر ملف JSON وتفتحه تاني حتى لو من إصدار قديم. المشروع ده بيجمع التلات دروس بتوع القسم.`, done: R`السحبة كلها خطوة، والكتابة المتواصلة خطوة، و Esc في نص السحب بيلغيها، وكلمة «محفوظ» مبتظهرش إلا بعد كتابة نجحت، وبترجع لو تراجعت لآخر حاجة اتحفظت، وملف بايظ بيترفض واللوحة زي ما هي، و [[node --test]] ناجح.`, ext: R`زوّد تكبير وسحب للوحة من مشروع «خريطة بزوم وسحب»، وتحديد كذا ورقة مرة واحدة، وتنبيه لو اللوحة مفتوحة في تابين (حدث [[storage]]) عشان واحد ميمسحش شغل التاني.`, sol: R`**هتشوف إيه:** ورقتين. اسحب واحدة من شريطها اللي فوق، واكتب في التانية، واضغط تراجع مرتين. (المعاينة هنا مقفولة عن [[localStorage]] والتنزيل، فهتلاقي مكتوب إن الحفظ التلقائي مقفول. ودي مش مشكلة، دي الحالة اللي الكود بيتعامل معاها. افتح الملف عندك وهتلاقيها «محفوظ»، وبتفضل بعد ما تقفل الصفحة.)

~~~view 520 لوحة الملاحظات الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة ملاحظات</title>
<style>
body { font: 16px/1.5 system-ui, sans-serif; margin: 12px; color: #0f172a }
.bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 0 0 8px }
button, .file { font: inherit; padding: 4px 12px; border: 1px solid #64748b; border-radius: 8px; background: #fff; cursor: pointer }
button:disabled { opacity: .45; cursor: default }
.file:focus-within { outline: 2px solid #2563eb }
.file input { position: absolute; width: 1px; opacity: 0 }
#board { position: relative; direction: ltr; width: 640px; max-width: 100%; height: 380px; overflow: hidden; border-radius: 12px; background: #f1f5f9 radial-gradient(#cbd5e1 1.5px, transparent 1.6px) 0 0 / 22px 22px }
.note { position: absolute; left: 0; top: 0; width: 130px; height: 130px; border-radius: 8px; box-shadow: 0 2px 6px rgb(15 23 42 / .25); display: flex; flex-direction: column }
.grip { height: 26px; cursor: grab; touch-action: none; display: flex; justify-content: flex-end }
.grip button { border: 0; background: none; padding: 0 8px; line-height: 1 }
.note textarea { flex: 1; font: inherit; border: 0; background: none; resize: none; padding: 0 8px; direction: rtl; border-radius: 0 0 8px 8px }
#say { color: #b91c1c; min-height: 1.5em }
</style>
</head>
<body>
<p class="bar">
  <button id="add">ملاحظة</button> <button id="undo">تراجع</button> <button id="redo">إعادة</button>
  <button id="export">صدّر</button> <label class="file">افتح<input id="import" type="file" accept=".json,application/json"></label>
  <span id="state" role="status"></span>
</p>
<div id="board"></div>
<p id="say" role="alert"></p>
<script>
class History {
  constructor(state) { this.state = this.saved = state; this.start = null; this.past = []; this.future = []; }
  preview(next) { this.start ??= this.state; this.state = next; }
  commit(name) {
    const before = this.start;
    this.start = null;
    if (before === null || before === this.state) return;
    this.past.push({ name, before, after: this.state });
    if (this.past.length > 200) this.past.shift();
    this.future = [];
  }
  cancel() { if (this.start !== null) { this.state = this.start; this.start = null; } }
  change(name, next) { this.preview(next); this.commit(name); }
  undo() { const s = this.past.pop(); if (s) { this.future.push(s); this.state = s.before; } }
  redo() { const s = this.future.pop(); if (s) { this.past.push(s); this.state = s.after; } }
  save() { this.saved = this.state; }
  get dirty() { return this.state !== this.saved; }
}
if (typeof module !== "undefined") module.exports = { History };
</script>
<script>
// the board is { notes: [{ id, x, y, color, text }] }. Every function returns a new board and never edits the old one
const CURRENT = 2, COLORS = ["#fde68a", "#bbf7d0", "#bfdbfe", "#fecdd3"], AREA = { width: 640, height: 380, note: 130 };
const inside = (v, most) => Math.min(most - AREA.note, Math.max(0, Math.round(v)));

const addNote = board => {
  const id = Math.max(0, ...board.notes.map(n => n.id)) + 1, step = (id * 34) % 220;
  return { ...board, notes: [...board.notes, { id, x: 20 + step, y: 20 + step, color: COLORS[id % COLORS.length], text: "" }] };
};
const editNote = (board, id, changes) => {
  const old = board.notes.find(n => n.id === id);
  if (!old) throw new Error("no note " + id);
  const next = { ...old, ...changes };
  next.x = inside(next.x, AREA.width); next.y = inside(next.y, AREA.height);
  if (Object.keys(next).every(k => next[k] === old[k])) return board;         // nothing changed: same object, no undo step
  return { ...board, notes: board.notes.map(n => (n === old ? next : n)) };
};
const removeNote = (board, id) => ({ ...board, notes: board.notes.filter(n => n.id !== id) });
const toFront = (board, id) => {
  if (board.notes.at(-1)?.id === id) return board;
  return { ...board, notes: [...board.notes.filter(n => n.id !== id), board.notes.find(n => n.id === id)] };
};

const upgrades = {
  // version 1 was a bare list: [{ left, top, text }]
  1: list => ({ version: 2, notes: list.map((n, i) => ({ id: i + 1, x: n.left, y: n.top, color: COLORS[0], text: n.text })) }),
};
function openBoard(text) {
  let file = JSON.parse(text), version = Array.isArray(file) ? 1 : file?.version;
  if (!Number.isInteger(version) || version < 1) throw new Error("this is not a board file");
  if (version > CURRENT) throw new Error("this board is from a newer version (" + version + ")");
  while (version < CURRENT) { file = upgrades[version](file); version = file.version; }
  if (!Array.isArray(file.notes)) throw new Error("this is not a board file");
  const seen = new Set();
  for (const n of file.notes) {
    if (!Number.isInteger(n?.id) || seen.has(n.id) || !Number.isFinite(n.x) || !Number.isFinite(n.y) || typeof n.text !== "string" || !COLORS.includes(n.color))
      throw new Error("a note in the file is broken: " + JSON.stringify(n));
    seen.add(n.id);
  }
  return { notes: file.notes.map(n => ({ id: n.id, x: inside(n.x, AREA.width), y: inside(n.y, AREA.height), color: n.color, text: n.text })) };
}
const saveBoard = board => JSON.stringify({ version: CURRENT, ...board });
if (typeof module !== "undefined") module.exports = { addNote, editNote, removeNote, toFront, openBoard, saveBoard, COLORS };
</script>
<script>
const $ = id => document.getElementById(id), KEY = "notes-board";
const START = '[{"left":30,"top":40,"text":"اسحبني من فوق"},{"left":230,"top":130,"text":"اكتب هنا"}]';   // a version 1 file, on purpose
const store = {                                                     // some pages are not allowed to use localStorage: it throws
  read() { try { return localStorage.getItem(KEY); } catch { return null; } },
  write(text) { try { localStorage.setItem(KEY, text); return true; } catch { return false; } },
};
function firstBoard() {
  try { return openBoard(store.read() ?? START); }
  catch (error) { store.write = () => false; $("say").textContent = "المحفوظ مش مفهوم، ومش هنكتب فوقه: " + error.message; return { notes: [] }; }
}
let h = new History(firstBoard()), drag = null, typing = 0, saving = 0, blocked = false;
const cards = new Map();                                            // id -> its element. We reuse it, or typing would lose the focus

function card(id) {
  const box = document.createElement("div"), text = document.createElement("textarea");
  box.className = "note"; box.dataset.id = id;
  box.innerHTML = '<div class="grip"><button aria-label="امسح الملاحظة">×</button></div>';
  text.setAttribute("aria-label", "نص الملاحظة"); box.append(text);
  $("board").append(box); cards.set(id, box);
  return box;
}
function draw() {
  const ids = new Set(h.state.notes.map(n => n.id));
  for (const [id, box] of cards) if (!ids.has(id)) { box.remove(); cards.delete(id); }
  h.state.notes.forEach((n, i) => {
    const box = cards.get(n.id) ?? card(n.id), text = box.querySelector("textarea");
    box.style.cssText = "transform: translate(" + n.x + "px, " + n.y + "px); background: " + n.color + "; z-index: " + i;
    if (text.value !== n.text) text.value = n.text;
  });
  $("undo").disabled = !h.past.length && h.start === null; $("redo").disabled = !h.future.length;
  $("state").textContent = blocked ? "الحفظ التلقائي مقفول هنا، استخدم «صدّر»" : h.dirty ? "فيه تغييرات متحفظتش…" : "محفوظ";
}
function endTyping() { clearTimeout(typing); if (!drag) h.commit("type"); }
function changed() {
  draw();
  clearTimeout(saving);
  saving = setTimeout(saveNow, 600);
}
function saveNow() {
  clearTimeout(saving);
  if (!h.dirty || drag) return;
  blocked = !store.write(saveBoard(h.state));
  if (!blocked) h.save();
  draw();
}
function back() { if (drag) { h.cancel(); drag = null; } else { endTyping(); h.undo(); } changed(); }
function forward() { if (drag) return; endTyping(); h.redo(); changed(); }

$("board").addEventListener("pointerdown", e => {
  const box = e.target.closest(".note");
  if (!box || !e.target.classList.contains("grip") || drag) return;
  endTyping();
  const id = +box.dataset.id, note = h.state.notes.find(n => n.id === id);
  drag = { id, dx: note.x - e.clientX, dy: note.y - e.clientY };
  e.target.setPointerCapture(e.pointerId);
});
$("board").addEventListener("pointermove", e => {
  if (!drag) return;
  h.preview(editNote(toFront(h.state, drag.id), drag.id, { x: e.clientX + drag.dx, y: e.clientY + drag.dy })); draw();
});
$("board").addEventListener("pointerup", () => { if (drag) { drag = null; h.commit("move"); changed(); } });
$("board").addEventListener("pointercancel", () => { if (drag) { drag = null; h.cancel(); changed(); } });
$("board").addEventListener("input", e => {
  if (drag) return;
  h.preview(editNote(h.state, +e.target.closest(".note").dataset.id, { text: e.target.value }));
  clearTimeout(typing); typing = setTimeout(() => { endTyping(); draw(); }, 700);
  changed();
});
$("board").addEventListener("focusout", endTyping);
$("board").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  endTyping(); h.change("remove", removeNote(h.state, +e.target.closest(".note").dataset.id)); changed();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && drag) back();
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
  const again = e.code === "KeyY" || (e.code === "KeyZ" && e.shiftKey);
  if (e.code === "KeyZ" || again) { e.preventDefault(); again ? forward() : back(); }
});
$("add").onclick = () => { endTyping(); h.change("add", addNote(h.state)); changed(); cards.get(h.state.notes.at(-1).id).querySelector("textarea").focus(); };
$("undo").onclick = back; $("redo").onclick = forward;
$("export").onclick = () => {
  endTyping();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([saveBoard(h.state)], { type: "application/json" }));
  link.download = "board.json"; link.click(); URL.revokeObjectURL(link.href);
};
$("import").onchange = async e => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  try { const next = openBoard(await file.text()); endTyping(); h.change("open file", next); $("say").textContent = ""; changed(); }
  catch (error) { $("say").textContent = "الملف متفتحش: " + error.message; }
};
addEventListener("pagehide", () => { endTyping(); saveNow(); });
h.saved = null;                       // nothing is "saved" until this page has written it once
saveNow();
draw();
</script>
</body>
</html>
~~~

**شجرة الملفات:**

~~~text notes-board/
history.js      التراجع والإعادة و «محفوظ ولا لأ». مش فارق معاها إيه جواها
board.js        شكل اللوحة، وكل تعديل عليها، وفتح الملف وحفظه
board.test.js   اختبار الاتنين في Node
index.html
style.css
app.js          الماوس والكيبورد والعرض والحفظ التلقائي
~~~

ترتيب البناء: [[history.js]] من الدرس، وبعدين [[board.js]] واختبارها، وبعدين [[draw]]، وبعدين السحب، وبعدين الكتابة، وبعدين الحفظ، وآخر حاجة الملفات. بعد كل خطوة الصفحة شغالة.

~~~js history.js
class History {
  constructor(state) { this.state = this.saved = state; this.start = null; this.past = []; this.future = []; }
  preview(next) { this.start ??= this.state; this.state = next; }
  commit(name) {
    const before = this.start;
    this.start = null;
    if (before === null || before === this.state) return;
    this.past.push({ name, before, after: this.state });
    if (this.past.length > 200) this.past.shift();
    this.future = [];
  }
  cancel() { if (this.start !== null) { this.state = this.start; this.start = null; } }
  change(name, next) { this.preview(next); this.commit(name); }
  undo() { const s = this.past.pop(); if (s) { this.future.push(s); this.state = s.before; } }
  redo() { const s = this.future.pop(); if (s) { this.past.push(s); this.state = s.after; } }
  save() { this.saved = this.state; }
  get dirty() { return this.state !== this.saved; }
}
if (typeof module !== "undefined") module.exports = { History };
~~~

~~~js board.js
// the board is { notes: [{ id, x, y, color, text }] }. Every function returns a new board and never edits the old one
const CURRENT = 2, COLORS = ["#fde68a", "#bbf7d0", "#bfdbfe", "#fecdd3"], AREA = { width: 640, height: 380, note: 130 };
const inside = (v, most) => Math.min(most - AREA.note, Math.max(0, Math.round(v)));

const addNote = board => {
  const id = Math.max(0, ...board.notes.map(n => n.id)) + 1, step = (id * 34) % 220;
  return { ...board, notes: [...board.notes, { id, x: 20 + step, y: 20 + step, color: COLORS[id % COLORS.length], text: "" }] };
};
const editNote = (board, id, changes) => {
  const old = board.notes.find(n => n.id === id);
  if (!old) throw new Error("no note " + id);
  const next = { ...old, ...changes };
  next.x = inside(next.x, AREA.width); next.y = inside(next.y, AREA.height);
  if (Object.keys(next).every(k => next[k] === old[k])) return board;         // nothing changed: same object, no undo step
  return { ...board, notes: board.notes.map(n => (n === old ? next : n)) };
};
const removeNote = (board, id) => ({ ...board, notes: board.notes.filter(n => n.id !== id) });
const toFront = (board, id) => {
  if (board.notes.at(-1)?.id === id) return board;
  return { ...board, notes: [...board.notes.filter(n => n.id !== id), board.notes.find(n => n.id === id)] };
};

const upgrades = {
  // version 1 was a bare list: [{ left, top, text }]
  1: list => ({ version: 2, notes: list.map((n, i) => ({ id: i + 1, x: n.left, y: n.top, color: COLORS[0], text: n.text })) }),
};
function openBoard(text) {
  let file = JSON.parse(text), version = Array.isArray(file) ? 1 : file?.version;
  if (!Number.isInteger(version) || version < 1) throw new Error("this is not a board file");
  if (version > CURRENT) throw new Error("this board is from a newer version (" + version + ")");
  while (version < CURRENT) { file = upgrades[version](file); version = file.version; }
  if (!Array.isArray(file.notes)) throw new Error("this is not a board file");
  const seen = new Set();
  for (const n of file.notes) {
    if (!Number.isInteger(n?.id) || seen.has(n.id) || !Number.isFinite(n.x) || !Number.isFinite(n.y) || typeof n.text !== "string" || !COLORS.includes(n.color))
      throw new Error("a note in the file is broken: " + JSON.stringify(n));
    seen.add(n.id);
  }
  return { notes: file.notes.map(n => ({ id: n.id, x: inside(n.x, AREA.width), y: inside(n.y, AREA.height), color: n.color, text: n.text })) };
}
const saveBoard = board => JSON.stringify({ version: CURRENT, ...board });
if (typeof module !== "undefined") module.exports = { addNote, editNote, removeNote, toFront, openBoard, saveBoard, COLORS };
~~~

~~~js board.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { addNote, editNote, removeNote, toFront, openBoard, saveBoard } = require("./board.js");
const { History } = require("./history.js");
const EMPTY = { notes: [] };

test("a whole drag is one step, a click is none, and cancel leaves nothing behind", () => {
  const h = new History(addNote(EMPTY)), first = h.state;
  for (const x of [60, 90, 200]) h.preview(editNote(h.state, 1, { x }));
  h.commit("move");
  assert.equal(h.past.length, 1);
  h.preview(editNote(h.state, 1, { x: 200 })); h.commit("move");
  assert.equal(h.past.length, 1);
  h.preview(editNote(h.state, 1, { x: 300 })); h.cancel();
  assert.equal(h.state.notes[0].x, 200);
  h.undo();
  assert.equal(h.state, first);
});
test("undo back to the saved board says saved again", () => {
  const h = new History(addNote(EMPTY));
  h.save(); h.change("type", editNote(h.state, 1, { text: "hi" }));
  assert.equal(h.dirty, true); h.undo(); assert.equal(h.dirty, false);
});
test("a note can not leave the board", () => {
  const board = editNote(addNote(EMPTY), 1, { x: -500, y: 9999 });
  assert.deepEqual([board.notes[0].x, board.notes[0].y], [0, 250]);
});
test("version 1 opens, saving is a round trip, bad files are refused", () => {
  const board = openBoard('[{"left":10,"top":20,"text":"old"}]');
  assert.deepEqual(board.notes, [{ id: 1, x: 10, y: 20, color: "#fde68a", text: "old" }]);
  assert.deepEqual(openBoard(saveBoard(board)), board);
  assert.throws(() => openBoard('{"version":3,"notes":[]}'), /newer version \(3\)/);
  assert.throws(() => openBoard('{"name":"x"}'), /not a board/);
  assert.throws(() => openBoard("null"), /not a board/);
  assert.throws(() => openBoard('{"version":2,"notes":[{"id":1,"x":"5","y":1,"color":"#fde68a","text":""}]}'), /broken/);
});
test("400 random actions: undo all and redo all, and no old board was edited", () => {
  let seed = 3;
  const random = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % 9973 % n;
  const h = new History(EMPTY), copies = [];
  for (let i = 0; i < 400; i++) {
    const ids = h.state.notes.map(n => n.id), id = ids[random(ids.length || 1)], what = random(5);
    copies.push([h.state, JSON.stringify(h.state)]);
    if (what === 0 || !ids.length) h.change("add", addNote(h.state));
    else if (what === 1) h.change("move", editNote(h.state, id, { x: random(700), y: random(500) }));
    else if (what === 2) h.change("type", editNote(h.state, id, { text: "t" + random(5) }));
    else if (what === 3) h.change("front", toFront(h.state, id));
    else h.change("remove", removeNote(h.state, id));
  }
  const end = saveBoard(h.state), steps = h.past.length;
  while (h.past.length) h.undo();
  while (h.future.length) h.redo();
  assert.equal(saveBoard(h.state), end); assert.equal(h.past.length, steps); assert.equal(steps, 200);
  for (const [board, text] of copies) assert.equal(JSON.stringify(board), text);
});
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة ملاحظات</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<p class="bar">
  <button id="add">ملاحظة</button> <button id="undo">تراجع</button> <button id="redo">إعادة</button>
  <button id="export">صدّر</button> <label class="file">افتح<input id="import" type="file" accept=".json,application/json"></label>
  <span id="state" role="status"></span>
</p>
<div id="board"></div>
<p id="say" role="alert"></p>
<script src="history.js"></script>
<script src="board.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.5 system-ui, sans-serif; margin: 12px; color: #0f172a }
.bar { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 0 0 8px }
button, .file { font: inherit; padding: 4px 12px; border: 1px solid #64748b; border-radius: 8px; background: #fff; cursor: pointer }
button:disabled { opacity: .45; cursor: default }
.file:focus-within { outline: 2px solid #2563eb }
.file input { position: absolute; width: 1px; opacity: 0 }
#board { position: relative; direction: ltr; width: 640px; max-width: 100%; height: 380px; overflow: hidden; border-radius: 12px; background: #f1f5f9 radial-gradient(#cbd5e1 1.5px, transparent 1.6px) 0 0 / 22px 22px }
.note { position: absolute; left: 0; top: 0; width: 130px; height: 130px; border-radius: 8px; box-shadow: 0 2px 6px rgb(15 23 42 / .25); display: flex; flex-direction: column }
.grip { height: 26px; cursor: grab; touch-action: none; display: flex; justify-content: flex-end }
.grip button { border: 0; background: none; padding: 0 8px; line-height: 1 }
.note textarea { flex: 1; font: inherit; border: 0; background: none; resize: none; padding: 0 8px; direction: rtl; border-radius: 0 0 8px 8px }
#say { color: #b91c1c; min-height: 1.5em }
~~~

~~~js app.js
const $ = id => document.getElementById(id), KEY = "notes-board";
const START = '[{"left":30,"top":40,"text":"اسحبني من فوق"},{"left":230,"top":130,"text":"اكتب هنا"}]';   // a version 1 file, on purpose
const store = {                                                     // some pages are not allowed to use localStorage: it throws
  read() { try { return localStorage.getItem(KEY); } catch { return null; } },
  write(text) { try { localStorage.setItem(KEY, text); return true; } catch { return false; } },
};
function firstBoard() {
  try { return openBoard(store.read() ?? START); }
  catch (error) { store.write = () => false; $("say").textContent = "المحفوظ مش مفهوم، ومش هنكتب فوقه: " + error.message; return { notes: [] }; }
}
let h = new History(firstBoard()), drag = null, typing = 0, saving = 0, blocked = false;
const cards = new Map();                                            // id -> its element. We reuse it, or typing would lose the focus

function card(id) {
  const box = document.createElement("div"), text = document.createElement("textarea");
  box.className = "note"; box.dataset.id = id;
  box.innerHTML = '<div class="grip"><button aria-label="امسح الملاحظة">×</button></div>';
  text.setAttribute("aria-label", "نص الملاحظة"); box.append(text);
  $("board").append(box); cards.set(id, box);
  return box;
}
function draw() {
  const ids = new Set(h.state.notes.map(n => n.id));
  for (const [id, box] of cards) if (!ids.has(id)) { box.remove(); cards.delete(id); }
  h.state.notes.forEach((n, i) => {
    const box = cards.get(n.id) ?? card(n.id), text = box.querySelector("textarea");
    box.style.cssText = "transform: translate(" + n.x + "px, " + n.y + "px); background: " + n.color + "; z-index: " + i;
    if (text.value !== n.text) text.value = n.text;
  });
  $("undo").disabled = !h.past.length && h.start === null; $("redo").disabled = !h.future.length;
  $("state").textContent = blocked ? "الحفظ التلقائي مقفول هنا، استخدم «صدّر»" : h.dirty ? "فيه تغييرات متحفظتش…" : "محفوظ";
}
function endTyping() { clearTimeout(typing); if (!drag) h.commit("type"); }
function changed() {
  draw();
  clearTimeout(saving);
  saving = setTimeout(saveNow, 600);
}
function saveNow() {
  clearTimeout(saving);
  if (!h.dirty || drag) return;
  blocked = !store.write(saveBoard(h.state));
  if (!blocked) h.save();
  draw();
}
function back() { if (drag) { h.cancel(); drag = null; } else { endTyping(); h.undo(); } changed(); }
function forward() { if (drag) return; endTyping(); h.redo(); changed(); }

$("board").addEventListener("pointerdown", e => {
  const box = e.target.closest(".note");
  if (!box || !e.target.classList.contains("grip") || drag) return;
  endTyping();
  const id = +box.dataset.id, note = h.state.notes.find(n => n.id === id);
  drag = { id, dx: note.x - e.clientX, dy: note.y - e.clientY };
  e.target.setPointerCapture(e.pointerId);
});
$("board").addEventListener("pointermove", e => {
  if (!drag) return;
  h.preview(editNote(toFront(h.state, drag.id), drag.id, { x: e.clientX + drag.dx, y: e.clientY + drag.dy })); draw();
});
$("board").addEventListener("pointerup", () => { if (drag) { drag = null; h.commit("move"); changed(); } });
$("board").addEventListener("pointercancel", () => { if (drag) { drag = null; h.cancel(); changed(); } });
$("board").addEventListener("input", e => {
  if (drag) return;
  h.preview(editNote(h.state, +e.target.closest(".note").dataset.id, { text: e.target.value }));
  clearTimeout(typing); typing = setTimeout(() => { endTyping(); draw(); }, 700);
  changed();
});
$("board").addEventListener("focusout", endTyping);
$("board").addEventListener("click", e => {
  if (e.target.tagName !== "BUTTON") return;
  endTyping(); h.change("remove", removeNote(h.state, +e.target.closest(".note").dataset.id)); changed();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && drag) back();
  if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
  const again = e.code === "KeyY" || (e.code === "KeyZ" && e.shiftKey);
  if (e.code === "KeyZ" || again) { e.preventDefault(); again ? forward() : back(); }
});
$("add").onclick = () => { endTyping(); h.change("add", addNote(h.state)); changed(); cards.get(h.state.notes.at(-1).id).querySelector("textarea").focus(); };
$("undo").onclick = back; $("redo").onclick = forward;
$("export").onclick = () => {
  endTyping();
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([saveBoard(h.state)], { type: "application/json" }));
  link.download = "board.json"; link.click(); URL.revokeObjectURL(link.href);
};
$("import").onchange = async e => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  try { const next = openBoard(await file.text()); endTyping(); h.change("open file", next); $("say").textContent = ""; changed(); }
  catch (error) { $("say").textContent = "الملف متفتحش: " + error.message; }
};
addEventListener("pagehide", () => { endTyping(); saveNow(); });
h.saved = null;                       // nothing is "saved" until this page has written it once
saveNow();
draw();
~~~

~~~text الناتج: node --test board.test.js (شيلنا الأوقات)
✔ a whole drag is one step, a click is none, and cancel leaves nothing behind
✔ undo back to the saved board says saved again
✔ a note can not leave the board
✔ version 1 opens, saving is a round trip, bad files are refused
✔ 400 random actions: undo all and redo all, and no old board was edited
ℹ tests 5
ℹ pass 5
ℹ fail 0
~~~

**القرارات المهمة:**

- **اتجاه واحد:** أي حدث ← دالة في [[board.js]] بترجّع لوحة جديدة ← [[history]] ← [[draw]]. مفيش كود بيقرا مكان الورقة من الصفحة ولا بيحرّك عنصر بإيده. فالتراجع مش محتاج يعرف يعكس أي حاجة: بيحط اللوحة القديمة ويرسم.
- **الكتابة بنفس فكرة السحب:** كل حرف [[preview]]، والخطوة بتتقفل لما تسكت ٧٠٠ مللي ثانية أو تخرج من الورقة. وأي فعل تاني بينادي [[endTyping]] الأول، عشان الكلام المفتوح ميدخلش في خطوة السحب.
- **Ctrl+Z ليه معنيين:** في نص السحب = إلغاء السحبة. وفي نص الكتابة = اقفل خطوة الكتابة وارجع فيها، فالإعادة بترجّع الكلام.
- **[[e.code]] مش [[e.key]]:** والكيبورد عربي، الزرار بتاع Z بيدّي حرف [[ئ]]، فاختصار على [[key]] مش هيشتغل. [[code]] هو مكان الزرار نفسه.
- **[[draw]] بتعيد استخدام نفس العناصر** ([[cards]]). لو عملت [[innerHTML]] للوحة كلها مع كل حرف، المؤشر هيطلع من الورقة بعد أول حرف.
- **«محفوظ» = آخر لوحة اتكتبت فعلًا.** [[h.save()]] بتتنادى بعد ما [[setItem]] تنجح بس. و [[localStorage]] ممكن ترمي error: مقفولة، أو مليانة. وعشان كده أول سطرين في الآخر بيبدأوا بـ «مفيش حاجة محفوظة» وبيجرّبوا يكتبوا. لو الكتابة وقعت بنقول الحقيقة ونوجّه لـ «صدّر».
- **المحفوظ لو بايظ مبنكتبش فوقه.** [[firstBoard]] بتقفل الحفظ التلقائي في الحالة دي. من غير السطر ده البرنامج هيفتح لوحة فاضية، وبعد أول حركة يحفظها فوق شغل المستخدم، ومفيش رجوع.
- **الملف جاي من برّه، فكل ورقة بتتفحص**: أرقام بجد، وid مش مكرر، ولون من القايمة. اللون بالذات بيتكتب في [[style.cssText]]، فلو سبناه من غير فحص، الملف يقدر يحط أي CSS في صفحتك. والنص بيروح لـ [[textarea.value]]، فمفيش HTML بيتنفّذ.
- **البداية نفسها ملف إصدار ١**، فالترقية بتتجرّب كل مرة تفتح الصفحة أول مرة، مش في الاختبار بس.

**اتجرّب في Chrome:** سحبة بحركتين زوّدت خطوة واحدة، وتلات حروف زوّدوا خطوة واحدة والمؤشر فضل في الورقة، وضغطة من غير حركة مزوّدتش حاجة. و Ctrl+Z والكيبورد عربي اشتغل، وفي نص السحب رجّع الورقة من غير ما ياكل خطوة. وملف فيه لون [[red;x]] اترفض. وبعد إعادة تحميل الصفحة اللوحة رجعت زي ما هي. وجوه [[iframe]] مقفول ظهرت رسالة الحفظ المقفول بدل ما الصفحة تقع.` },
        { lvl: 'فكرة', t: R`مخزن بيفتكر كل حاجة حصلت (event log)`, what: R`بدل ما تحفظ «عندنا ٧ كوبايات»، احفظ **اللي حصل**: دخل ١٠، خرج ٢، جردنا لقينا ٧. والعدد الحالي بيتحسب من الأحداث. جرّبها على مخزن، أو حساب مصاريف، أو لعبة. الفكرة مفتوحة، والدرس اللي وراها «المصدر والنتيجة المحسوبة»: السجل هو المصدر، والرصيد نتيجة.`, done: R`تقدر تقول «كان عندنا كام بعد الحدث رقم كذا؟» و «ليه الرقم ده؟»، ولو الكهربا قطعت في نص كتابة سطر السجل بيكمّل، ولو سطر قديم اتمسح بتعرف، واللقطة ([[snapshot]]) بتسرّع التحميل ومبتغيّرش النتيجة.`, ext: R`زوّد حدث «إلغاء حدث رقم كذا» (من غير ما تمسح القديم)، وقفل يمنع برنامجين يكتبوا مع بعض، و hash في كل سطر بيدخل فيه الـ hash بتاع اللي قبله عشان تمسك أي تعديل، وصفحة بمؤشر بيرجع بالزمن.`, sol: R`**هتشوف إيه:** نسخة نموذجية لمخزن في سطر الأوامر. هنسجّل أحداث، ونرجع بالزمن، ونسأل «ليه»، ونقطع آخر سطر بإيدينا، ونبوّظ اللقطة عن قصد.

~~~js ledger.mjs
import { appendFileSync, readFileSync, writeFileSync, renameSync, existsSync, truncateSync } from "node:fs";
import { fileURLToPath } from "node:url";
const LOG = "log.jsonl", SNAP = "snapshot.json";

// the only place that knows what an event means. No clock, no random, no files: same events, same state
export function apply(state, e) {
  const has = state[e.item] ?? 0;
  if (e.type === "in") return { ...state, [e.item]: has + e.count };
  if (e.type === "out") return { ...state, [e.item]: has - e.count };
  if (e.type === "counted") return { ...state, [e.item]: e.count };
  throw new Error("unknown event type: " + e.type);
}
export function readLog() {
  if (!existsSync(LOG)) return [];
  const bytes = readFileSync(LOG), end = bytes.lastIndexOf(10) + 1;          // 10 is "\n": a full line always ends with it
  if (end < bytes.length) {
    console.log("the last line was cut (" + (bytes.length - end) + " bytes), dropped");
    truncateSync(LOG, end);
  }
  return bytes.subarray(0, end).toString("utf8").split("\n").slice(0, -1).map((line, i) => {
    const e = JSON.parse(line);
    if (e.seq !== i + 1) throw new Error("line " + (i + 1) + " says seq " + e.seq + ": the log was edited");
    return e;
  });
}
export function load({ upTo = Infinity, useSnapshot = true } = {}) {
  const events = readLog();
  let snap = { seq: 0, state: {} };
  if (useSnapshot && existsSync(SNAP)) {
    const saved = JSON.parse(readFileSync(SNAP, "utf8"));
    if (saved.seq <= Math.min(upTo, events.length)) snap = saved;
  }
  const rest = events.slice(snap.seq).filter(e => e.seq <= upTo);
  return { state: rest.reduce(apply, snap.state), last: events.length, replayed: rest.length };
}
export function add(type, item, count) {
  if (!item || !Number.isInteger(count) || count < 0) throw new Error("need an item and a whole number");
  const { state, last } = load(), event = { seq: last + 1, at: new Date().toISOString(), type, item, count };
  const next = apply(state, event);
  if (next[item] < 0) throw new Error("only " + (state[item] ?? 0) + " " + item + " in the store");
  appendFileSync(LOG, JSON.stringify(event) + "\n");
  return next;
}
export function snapshot() {
  const { state, last } = load();
  writeFileSync(SNAP + ".tmp", JSON.stringify({ seq: last, state })); renameSync(SNAP + ".tmp", SNAP);
  return last;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, a, b] = process.argv.slice(2);
  try {
    if (["in", "out", "counted"].includes(command)) console.log(JSON.stringify(add(command, a, Number(b))));
    else if (command === "show") { const { state, last, replayed } = load({ upTo: a ? Number(a) : Infinity }); console.log(JSON.stringify(state), "| events:", last, "| replayed:", replayed); }
    else if (command === "why") for (const e of readLog().filter(e => e.item === a)) console.log("#" + e.seq, e.type, e.count);
    else if (command === "snapshot") console.log("snapshot at event", snapshot());
    else if (command === "check") {
      const same = JSON.stringify(Object.entries(load().state).sort()) === JSON.stringify(Object.entries(load({ useSnapshot: false }).state).sort());
      console.log(same ? "snapshot + rest = full replay" : "THE SNAPSHOT IS WRONG, delete it"); process.exitCode = same ? 0 : 1;
    } else { console.error("usage: node ledger.mjs in|out|counted <item> <count> | show [upTo] | why <item> | snapshot | check"); process.exitCode = 2; }
  } catch (error) { console.error("refused:", error.message); process.exitCode = 1; }
}
~~~

~~~text الناتج: أحداث، ورفض، ورجوع بالزمن
$ rm -f log.jsonl snapshot.json
$ node ledger.mjs in mug 10
{"mug":10}
$ node ledger.mjs out mug 2
{"mug":8}
$ node ledger.mjs in bag 5
{"mug":8,"bag":5}
$ node ledger.mjs counted mug 7
{"mug":7,"bag":5}
$ node ledger.mjs out mug 9
refused: only 7 mug in the store
$ node ledger.mjs show
{"mug":7,"bag":5} | events: 4 | replayed: 4
$ node ledger.mjs show 2
{"mug":8} | events: 4 | replayed: 2
$ node ledger.mjs why mug
#1 in 10
#2 out 2
#4 counted 7
~~~

~~~text الناتج: لقطة، وسطر مقطوع، ولقطة كدابة
$ node ledger.mjs snapshot
snapshot at event 4
$ node ledger.mjs out bag 1
{"mug":7,"bag":4}
$ node ledger.mjs show
{"mug":7,"bag":4} | events: 5 | replayed: 1
$ printf '{"seq":6,"type":"in","it' >> log.jsonl
$ node ledger.mjs show
the last line was cut (24 bytes), dropped
{"mug":7,"bag":4} | events: 5 | replayed: 1
$ node ledger.mjs check
snapshot + rest = full replay
$ sed -i 's/"mug":7/"mug":70/' snapshot.json
$ node ledger.mjs check; echo "exit $?"
THE SNAPSHOT IS WRONG, delete it
exit 1
$ rm snapshot.json
$ node ledger.mjs show
{"mug":7,"bag":4} | events: 5 | replayed: 5
~~~

~~~text الناتج: حد مسح سطر من السجل
$ sed -i 2d log.jsonl
$ node ledger.mjs show
refused: line 2 says seq 3: the log was edited
~~~

**كل حتة بتعمل إيه:**

- [[apply]] دالة صافية: حالة وحدث داخلين، وحالة جديدة خارجة. مفيهاش ساعة ولا أرقام عشوائية، وإلا إعادة نفس الأحداث هتدّي ناتج تاني كل مرة. الوقت بيتسجّل **في الحدث** ساعة ما حصل.
- **الرفض قبل الكتابة.** «خرج ٩» والموجود ٧ مدخلش السجل أصلًا. السجل فيه اللي حصل فعلًا بس.
- [[counted]] هو الجرد: لقينا ٧ والسجل بيقول ٨. مبنعدّلش القديم، بنضيف حقيقة جديدة. وبعد شهر [[why mug]] هتوريك الفرق ظهر إمتى.
- **السطر المقطوع:** كل سطر سليم آخره [[\n]]. فاللي بعد آخر [[\n]] كتابة ماكملتش، وبنقصّه من الملف. لو سبناه، الحدث الجاي هيتلزق فيه ويبوّظ الاتنين. وبنقصّ **آخر سطر بس**: سطر بايظ في النص معناه مشكلة تانية، و [[JSON.parse]] هترمي error وده المطلوب.
- [[seq]]: رقم متسلسل. لو سطر اتمسح أو اتكرر، الترقيم بيبوظ والأداة بترفض تحسب بدل ما تدّيك رقم غلط بثقة.
- **[[snapshot]] كاش مش مصدر**: فيها الحالة ورقم آخر حدث دخلها، فالتحميل بيعيد اللي بعدها بس (بص على [[replayed]]). تقدر تمسحها في أي وقت، و [[check]] بيقارنها بالحساب من الأول.

**التمن:** الملف بيكبر على طول، وأي سؤال محتاج حساب، ولو غيّرت معنى حدث قديم لازم تفضل تفهم القديم (درس «إصدارات صيغة الملف»). استخدمها لما «ليه وإمتى» مهمين زي الفلوس والمخزون، مش لإعدادات الواجهة.

**حدود النسخة دي:** كل أمر بيقرا السجل كله من الديسك (اللقطة بتوفّر الحساب مش القراية)، وبرنامجين في نفس اللحظة ممكن ياخدوا نفس [[seq]]. التكرار هيتمسك في أول قراية، بس الصح قفل أو قاعدة بيانات. والترقيم بيمسك المسح والتكرار، ومبيمسكش حد غيّر العدد جوه سطر. و [[sed -i]] و [[printf]] هنا من bash، وعلى Windows شغّلهم من Git Bash.` },
      ],
      items: [
        {
          cmd: "undo و redo",
          title: "تراجع بيرجّع اللي المستخدم يقصده: سحبة كاملة خطوة واحدة، و «محفوظ» مبتكدبش",
          learn: R`تبني تاريخ تعديلات (undo و redo) على state مبيتعدّلش في مكانه، وتخلي السحبة الطويلة خطوة واحدة، وتدمج التغييرات المتتالية من غير ما تكسر علامة «محفوظ»، وتختبره بمئات الخطوات العشوائية.`,
          out: R`class صغير [[History]] بيشتغل مع أي state، وصندوق بتسحبه وترجّعه بضغطة واحدة.`,
          ref: [
            { t: "Redux: Implementing Undo History", url: "https://redux.js.org/usage/implementing-undo-history" },
            { t: "MDN: structuredClone()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone" },
            { t: "MDN: Array.prototype.with()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/with" },
          ],
          pre: [
            { to: "dsa/stack (matching brackets)", why: R`الـ undo والـ redo هم اتنين stack` },
            { to: "js/immutability", why: R`كل تغيير بيطلّع object جديد، وده اللي بيخلي التراجع سهل` },
          ],
          desc: R`أبسط undo: قبل أي تغيير حط الحالة القديمة في stack، ولما المستخدم يضغط تراجع اسحب آخر واحدة. عشر سطور، وبتشتغل في الـ demo.

وبعدين المستخدمين يجرّبوه: سحب صندوق ورجّعه، فاحتاج يضغط ٤٠ مرة لأن كل حركة ماوس اتحسبت خطوة. وغيّر لون من عجلة الألوان فالتاريخ اتملى. والبرنامج قال «محفوظ» وهو مش محفوظ.

الدرس بيبني نسخة فيها الحالات دي محلولة، بفكرة واحدة: الخطوة = **قبل** و **بعد**، و «قبل» بتتاخد أول الحركة و «بعد» بتتاخد آخرها.`,
          example: R`class History {
  constructor(state) {
    this.state = state;
    this.saved = state;
    this.start = null;
    this.past = [];
    this.future = [];
  }
  preview(next) {
    this.start ??= this.state;
    this.state = next;
  }
  commit(name, { merge = false } = {}) {
    const before = this.start;
    this.start = null;
    if (before === null || before === this.state) return;
    const last = this.past.at(-1);
    if (merge && last?.name === name && this.future.length === 0 && last.after !== this.saved) last.after = this.state;
    else this.past.push({ name, before, after: this.state });
    this.future = [];
  }
  undo() {
    const step = this.past.pop();
    if (!step) return;
    this.future.push(step);
    this.state = step.before;
  }
  redo() {
    const step = this.future.pop();
    if (!step) return;
    this.past.push(step);
    this.state = step.after;
  }
  save() { this.saved = this.state; }
  get dirty() { return this.state !== this.saved; }
}
const history = new History({ x: 0, color: "red" });
for (const x of [10, 25, 40, 70, 95]) history.preview({ ...history.state, x });
history.commit("move");
console.log("after the drag:", history.state.x, "| steps:", history.past.length);
history.undo();
console.log("after one undo:", history.state.x);
history.redo();
history.preview(history.state);
history.commit("move");
console.log("a click without a move | steps:", history.past.length);`,
          lines: [
            R`الـ class بيمسك الحالة الحالية وتاريخها، ومش فارق معاه الحالة شكلها إيه.`,
            R`البداية: بتاخد أول حالة للمستند.`,
            R`الحالة اللي على الشاشة دلوقتي.`,
            R`آخر حالة اتحفظت في الملف، عشان نعرف «فيه تغييرات متحفظتش؟».`,
            R`الحالة قبل الحركة اللي شغالة دلوقتي. [[null]] يعني مفيش حركة.`,
            R`خطوات التراجع، وآخر واحدة هي الأحدث.`,
            R`الخطوات اللي اتراجعنا عنها، للإعادة.`,
            R`نهاية الـ constructor.`,
            R`كل حركة ماوس بتنادي دي: بتغيّر الشاشة بس، ومبتكتبش في التاريخ.`,
            R`[[??=]]: لو مفيش «قبل» متسجّلة، سجّل الحالة دلوقتي. يعني أول حركة بس.`,
            R`الحالة الجديدة بتظهر على طول.`,
            R`نهاية [[preview]].`,
            R`لما الحركة تخلص (رفع الزرار). [[merge]] اختيارية وبتبدأ [[false]].`,
            R`خد «قبل» اللي اتسجلت أول الحركة...`,
            R`...وفضّيها عشان الحركة الجاية تبدأ من جديد.`,
            R`مفيش حركة، أو رجعت لنفس الحالة: متكتبش خطوة فاضية.`,
            R`آخر خطوة في التاريخ، لو فيه.`,
            R`ندمج لو: طلبنا دمج، ونفس الاسم، ومفيش redo مستني، وآخر خطوة **مش** هي المحفوظة. ساعتها نمد آخر خطوة لحد هنا.`,
            R`غير كده: خطوة جديدة فيها الاسم وقبل وبعد.`,
            R`أي تعديل جديد بيلغي الـ redo القديم، لأنه كان مبني على حالة اتغيّرت.`,
            R`نهاية [[commit]].`,
            R`التراجع خطوة واحدة لورا.`,
            R`اسحب آخر خطوة من التاريخ.`,
            R`التاريخ فاضي: متعملش حاجة.`,
            R`حطها في قايمة الإعادة.`,
            R`وارجع للحالة اللي قبلها.`,
            R`نهاية [[undo]].`,
            R`الإعادة: نفس الكلام بالعكس.`,
            R`اسحب آخر خطوة اتراجعنا عنها.`,
            R`مفيش حاجة تتعاد: متعملش حاجة.`,
            R`رجّعها لقايمة التراجع تاني.`,
            R`وروح للحالة اللي بعدها.`,
            R`نهاية [[redo]].`,
            R`الحفظ: افتكر أنهي حالة اللي في الملف.`,
            R`فيه تغييرات لو الحالة الحالية مش **هي** المحفوظة. مقارنة عنوان، مش محتوى.`,
            R`نهاية الـ class.`,
            R`تاريخ لشكل ليه مكان ولون.`,
            R`٥ حركات ماوس، وكل واحدة بتعمل object جديد فيه [[x]] جديدة.`,
            R`رفع الزرار: خطوة واحدة اسمها move.`,
            R`المكان بعد السحبة، وعدد الخطوات.`,
            R`ضغطة تراجع واحدة بس.`,
            R`رجعنا لأول مكان، مش للحركة اللي قبل الأخيرة.`,
            R`وإعادة، فالمكان يرجع ٩٥.`,
            R`ضغطة من غير سحب: الحالة الجديدة هي نفسها القديمة...`,
            R`...فالـ commit مبيكتبش حاجة.`,
            R`وعدد الخطوات لسه واحد.`,
          ],
          try: R`شغّل المثال. وبعدين زوّد حاجتين: حد أقصى لعدد الخطوات (٣ في التجربة)، و [[cancel()]] لما المستخدم يدوس Escape في نص السحبة: كل حاجة ترجع زي ما كانت ومن غير خطوة.`,
          sol: R`~~~text الناتج
after the drag: 95 | steps: 1
after one undo: 0
a click without a move | steps: 1
~~~

والإضافتين ([[undo-lib.mjs]] فيه الـ class بتاع المثال، وأول الشرح بيقول تعمله إزاي):

~~~text الناتج
5 edits, limit 3, undo as far as it goes: 2
Escape in the middle of a drag: 2 | steps: 0
~~~

مع حد ٣ خطوات، ٥ تعديلات بيرجعوا لحد [[2]] مش [[0]]: أقدم خطوتين اترموا بـ [[shift()]]. و [[cancel]] سهلة لأن «قبل» متسجّلة أصلًا: رجّعها وانسى الحركة. لو كنا بنكتب خطوة مع كل حركة، كان لازم نمسح من التاريخ.`,
          solCode: R`import { History } from "./undo-lib.mjs";
class LimitedHistory extends History {
  constructor(state, most) { super(state); this.most = most; }
  commit(name, options) {
    super.commit(name, options);
    if (this.past.length > this.most) this.past.shift();
  }
  cancel() {
    if (this.start === null) return;
    this.state = this.start;
    this.start = null;
  }
}
const h = new LimitedHistory(0, 3);
for (let i = 1; i <= 5; i++) { h.preview(i); h.commit("set " + i); }
for (let i = 0; i < 10; i++) h.undo();
console.log("5 edits, limit 3, undo as far as it goes:", h.state);
h.preview(50); h.preview(60);
h.cancel();
console.log("Escape in the middle of a drag:", h.state, "| steps:", h.past.length);`,
          flag: "script",
          deep: {
            why: R`الـ undo هو اللي بيخلي المستخدم يجرّب من غير خوف، ولو غلط مرة واحدة بيبطّل يثق فيه. وتصميمه بيأثر على شكل الـ state كله: لو الحالة بتتعدّل في مكانها، الـ undo صعب جدًا. ولو كل تغيير بيطلّع حالة جديدة، الـ undo مجرد قايمة.`,
            how: R`stack للتراجع و stack للإعادة. التراجع بينقل خطوة من الأول للتاني، والإعادة بالعكس. كل خطوة فيها مؤشرين على حالتين، مش نسختين: الأجزاء اللي متغيّرتش مشتركة بين كل الحالات (structural sharing)، فميت خطوة مش ميت نسخة.

والطريقة التانية المشهورة: بدل الحالة خزّن **الأمر وعكسه** (زوّد ٥ / نقّص ٥). أوفر في الذاكرة، بس كل أمر محتاج عكس مكتوب صح، والأوامر اللي بتمسح معلومات ملهاش عكس من غير ما تخزّن اللي اتمسح.`,
            when: R`محرر من أي نوع، وفورم طويلة، ولوحة أدمن فيها ترتيب بالسحب. للأفعال اللي بتروح السيرفر (مسح طلب، إرسال رسالة) ده مش كفاية: يا تأخّر التنفيذ ٥ ثواني مع زرار تراجع، يا تعمل soft delete.`,
            mistakes: R`خطوة لكل حركة ماوس. وخطوة فاضية لضغطة من غير سحب. وتعديل الـ state في مكانه، فالقديم والجديد نفس الـ object. وعدّ الخطوات بدل ما تقارن الحالة عشان «محفوظ». ودمج تغيير جديد في خطوة محفوظة. ونسيان تفضية الـ redo بعد تعديل جديد. وتسجيل مكان السكرول والزوم في التاريخ، فالتراجع يحرّك الشاشة بدل ما يرجّع الشغل.`,
          },
          teach: R`> **عشان تشغّل بلوكات الدرس:** انقل الـ class من المثال لملف اسمه [[undo-lib.mjs]] (من غير سطور التجربة والطباعة اللي في الآخر)، وآخر سطر فيه [[export { History };]]. أي بلوك بيبدأ بـ [[import]] من الملف ده، احفظه جنبه بأي اسم آخره [[.mjs]] وشغّله بـ [[node]].

## ١. حالة: ٤٠ ضغطة عشان أرجّع سحبة

الكود الأول بيكتب خطوة مع كل تغيير:

~~~js
let state = { x: 0 };
const past = [];
function change(next) { past.push(state); state = next; }
for (const x of [10, 25, 40, 70, 95]) change({ x });
console.log("steps for one drag:", past.length);
state = past.pop();
console.log("after one undo:", state.x);
~~~

~~~text الناتج
steps for one drag: 5
after one undo: 70
~~~

٥ حركات ماوس = ٥ خطوات، والتراجع رجّع حتة صغيرة. والسحبة الحقيقية فيها عشرات.

السبب إننا خلطنا حاجتين: **اللي الشاشة محتاجاه** (كل حركة) و **اللي المستخدم يعتبره فعل** (السحبة كلها). فنفصلهم:

| اللحظة | الحدث في المتصفح | بننادي | بتكتب في التاريخ؟ |
|---|---|---|---|
| بداية ووسط السحب | [[pointermove]] | [[preview(next)]] | لأ، بس بتحفظ «قبل» أول مرة |
| رفع الزرار | [[pointerup]] | [[commit("move")]] | خطوة واحدة فيها قبل وبعد |
| Escape أو [[pointercancel]] | | [[cancel()]] | لأ، وبترجّع «قبل» |

والسطر [[this.start ??= this.state]] هو اللي بيمسك «قبل» في أول حركة بس: [[??=]] بتكتب لو القيمة [[null]] أو [[undefined]].

### والمستخدم داس Ctrl+Z وهو لسه ساحب

~~~js
import { History } from "./undo-lib.mjs";
const h = new History("a");
h.preview("b"); h.commit("1");
h.preview("c");
h.undo();
console.log("undo in the middle of a drag:", h.state, "| waiting start:", h.start);
h.commit("drag");
console.log("after the button is released:", h.state, "|", h.past.map(s => s.name + ": " + s.before + " -> " + s.after).join(", "), "| redo:", h.future.length);
~~~

~~~text الناتج
undo in the middle of a drag: a | waiting start: b
after the button is released: a | drag: b -> a | redo: 0
~~~

التراجع شال خطوة قديمة والسحبة لسه مفتوحة، فلما الزرار اترفع اتكتبت خطوة غريبة من [[b]] لـ [[a]]، والـ redo ضاع. القاعدة: لو فيه حركة شغالة، Ctrl+Z معناها **إلغاء الحركة دي** ([[cancel()]] من حل «جرّب»)، مش تراجع عن اللي قبلها. فالاختصار يبقى: [[if (h.start !== null) h.cancel(); else h.undo();]].

جرّبه (اسحب الصندوق، وبعدين تراجع):

~~~live 290 اسحب، وتراجع، وأعد
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>
  body { font: 16px sans-serif; margin: 12px }
  #room { position: relative; height: 170px; background: #eef2f7; border-radius: 12px; direction: ltr; touch-action: none }
  #box { position: absolute; width: 60px; height: 60px; border-radius: 12px; background: #0f766e; cursor: grab }
  button { font: inherit; padding: 6px 14px }
</style>
<p><button id="back">تراجع</button> <button id="again">إعادة</button> <span id="say"></span></p>
<div id="room"><div id="box"></div></div>
<script>
let state = { x: 20, y: 50 }, start = null;
const past = [], future = [];
function show() {
  box.style.left = state.x + 'px';
  box.style.top = state.y + 'px';
  say.textContent = 'خطوات: ' + past.length;
  back.disabled = past.length === 0;
  again.disabled = future.length === 0;
}
box.onpointerdown = e => { box.setPointerCapture(e.pointerId); start = { state, x: e.clientX, y: e.clientY }; };
box.onpointermove = e => {
  if (!start) return;
  state = { x: start.state.x + e.clientX - start.x, y: start.state.y + e.clientY - start.y };
  show();
};
box.onpointerup = () => {
  if (start && (state.x !== start.state.x || state.y !== start.state.y)) { past.push({ before: start.state, after: state }); future.length = 0; }
  start = null;
  show();
};
box.onpointercancel = () => { if (start) state = start.state; start = null; show(); };
back.onclick = () => { const step = past.pop(); future.push(step); state = step.before; show(); };
again.onclick = () => { const step = future.pop(); past.push(step); state = step.after; show(); };
show();
</script>
</html>
~~~

---

## ٢. حالة: التراجع مش بيعمل حاجة

~~~js
import { History } from "./undo-lib.mjs";
const history = new History({ items: ["a"] });
history.state.items.push("b");
history.commit("add b");
console.log("edited in place, steps:", history.past.length);
history.preview({ ...history.state, items: [...history.state.items, "c"] });
history.commit("add c");
history.undo();
console.log("copied first, after undo:", history.state.items.join(" "));
~~~

~~~text الناتج
edited in place, steps: 0
copied first, after undo: a b
~~~

[[push]] عدّلت الـ array اللي جوه الحالة. مفيش «قبل» و «بعد»: فيه object واحد اتغيّر، فالتاريخ مشافش أي حاجة. والأخطر لو كان فيه خطوات قديمة بتشاور على نفس الـ array، كانت هتتغيّر هي كمان.

القاعدة: كل تغيير بيطلّع object جديد: [[{ ...state, items: [...state.items, "c"] }]]. الحرف [[c]] اتشال بالتراجع، والـ [[b]] فضل لأنه عمره ما كان خطوة.

### النسخ مش غالي؟

ده أول اعتراض دايمًا. قيسناه على ٢٠٠ صورة فيها ٢٠٠٠ رقم، و ٥٠ تعديل:

~~~js
const page = { title: "plan", pictures: Array.from({ length: 200 }, (_, i) => ({ id: i, pixels: Array(2000).fill(i % 256) })) };
function measure(name, copy) {
  globalThis.gc();
  const before = process.memoryUsage().heapUsed, start = performance.now(), kept = [];
  let state = page;
  for (let i = 0; i < 50; i++) { state = copy(state, i); kept.push(state); }
  const ms = performance.now() - start;
  globalThis.gc();
  console.log(name.padEnd(20), ms.toFixed(1).padStart(7), "ms,", ((process.memoryUsage().heapUsed - before) / 1024 / 1024).toFixed(1).padStart(6), "MB for", kept.length, "steps");
}
const change = (state, i) => ({ ...state, pictures: state.pictures.with(i, { ...state.pictures[i], pixels: state.pictures[i].pixels.with(0, 255) }) });
measure("structuredClone", (state, i) => { const next = structuredClone(state); next.pictures[i].pixels[0] = 255; return next; });
measure("copy what changed", change);
const next = change(page, 0);
console.log("picture 0 is shared:", next.pictures[0] === page.pictures[0], "| picture 1 is shared:", next.pictures[1] === page.pictures[1]);
~~~

~~~text الناتج (node --expose-gc، Node 24 على ويندوز)
structuredClone       4208.3 ms,  153.8 MB for 50 steps
copy what changed        0.3 ms,    0.8 MB for 50 steps
picture 0 is shared: false | picture 1 is shared: true
~~~

[[structuredClone]] بينسخ كل حاجة كل مرة. و «انسخ اللي اتغيّر» بيعمل object جديد للصورة رقم [[i]] وللقايمة، والـ ١٩٩ صورة الباقية **نفس العناوين** في الحالتين. ده معنى structural sharing.

---

## ٣. عجلة الألوان: دمج الخطوات

عجلة الألوان بتبعت تغييرات ورا بعض ومفيش «رفع زرار» واضح. الحل: لو آخر خطوة ليها نفس الاسم، مدّها بدل ما تضيف واحدة.

~~~js
import { History } from "./undo-lib.mjs";
const history = new History({ color: "#000000" });
function pick(color) { history.preview({ ...history.state, color }); history.commit("color", { merge: true }); }
for (const color of ["#200000", "#500000", "#900000"]) pick(color);
console.log("three colours from the wheel, steps:", history.past.length);
history.save();
console.log("saved, dirty:", history.dirty);
pick("#c00000");
console.log("one more colour, steps:", history.past.length, "dirty:", history.dirty);
history.undo();
console.log("undo:", history.state.color, "dirty:", history.dirty);
~~~

~~~text الناتج
three colours from the wheel, steps: 1
saved, dirty: false
one more colour, steps: 2 dirty: true
undo: #900000 dirty: false
~~~

تلات ألوان بقوا خطوة واحدة. وبعد الحفظ، اللون الرابع **مادمجش**: عمل خطوة جديدة. ده مقصود، والشرط [[last.after !== this.saved]] هو السبب. لو كان دمج، الحالة المحفوظة كانت هتختفي من التاريخ: المستخدم يتراجع مرة فيعدّي عليها ويروح للي قبلها، وميقدرش يرجع للي في الملف.

> الاسم لوحده مش كفاية لو فيه كذا عنصر: خليه [["color:" + id]]، وإلا لون عنصر تاني هيتدمج مع الأول.

---

## ٤. حالة: «محفوظ» وهو مش محفوظ

ناس كتير بتحسبها بعدد الخطوات: عند الحفظ سجّل العدد، ولو العدد نفسه يبقى محفوظ.

~~~js
const past = [];
let text = "", savedSteps = 0;
const dirty = () => past.length !== savedSteps;
const type = next => { past.push(text); text = next; };
const undo = () => { text = past.pop(); };
type("first");
type("first draft");
savedSteps = past.length;
console.log("saved", JSON.stringify(text), "| dirty:", dirty());
undo();
type("another text");
console.log("now  ", JSON.stringify(text), "| dirty:", dirty());
~~~

~~~text الناتج
saved "first draft" | dirty: false
now   "another text" | dirty: false
~~~

احفظ، تراجع خطوة، واكتب حاجة تانية: العدد رجع ٢ زي وقت الحفظ، والمحتوى مختلف. المستخدم هيقفل البرنامج من غير تحذير وشغله يضيع. [[this.state !== this.saved]] بتقارن **الحالة نفسها**، فمبتتخدعش. وكمان بترجع «محفوظ» صح لو تراجعت لحد الحالة المحفوظة.

---

## ٥. حالة: redo بيشاور على صورة مش موجودة

محرر فيه مخزن صور ([[store]]) وقايمة المعروض ([[shown]]). عشان الذاكرة، عملوا نوعين خطوات: **خفيفة** بترجّع القايمة بس (وبتفترض إن المخزن بيكبر بس)، و **كاملة** بترجّع كل حاجة (لتغيير مقاس الصفحة).

~~~js
function createEditor(keepStore) {
  let doc = { store: { p1: "cat" }, shown: ["p1"] };
  const past = [], future = [];
  function change(kind, next) {
    past.push({ kind, before: doc, after: next });
    future.length = 0;
    doc = next;
  }
  function show(step, side) {
    if (step.kind === "light") doc = { ...doc, shown: side.shown };
    else doc = keepStore ? { ...side, store: { ...doc.store, ...side.store } } : side;
  }
  return {
    resize: () => change("full", { ...doc, width: 800 }),
    add: (id, picture) => change("light", { ...doc, store: { ...doc.store, [id]: picture }, shown: [...doc.shown, id] }),
    undo() { const step = past.pop(); future.push(step); show(step, step.before); },
    redo() { const step = future.pop(); past.push(step); show(step, step.after); },
    read: () => doc.shown.map(id => doc.store[id] ?? "MISSING").join(" "),
  };
}
for (const keepStore of [false, true]) {
  const editor = createEditor(keepStore);
  editor.resize();
  editor.add("p2", "dog");
  const before = editor.read();
  editor.undo(); editor.undo(); editor.redo(); editor.redo();
  console.log(keepStore ? "merge the store:  " : "replace the store:", before, "->", editor.read());
}
~~~

~~~text الناتج
replace the store: cat dog -> cat MISSING
merge the store:   cat dog -> cat dog
~~~

كل نوع لوحده سليم ومختبَر. المشكلة في الترتيب: غيّر المقاس، ضيف صورة، تراجع مرتين، وأعد مرتين. إعادة الخطوة الكاملة رجّعت مخزن **أقدم** مفيهوش [[p2]]، والخطوة الخفيفة اللي بعدها كانت معتمدة إنه لسه موجود.

الإصلاح هنا: الكاملة بتدمج المخزن بدل ما تستبدله، فالافتراض يفضل صح. والدرس: لو عندك نوعين خطوات، اكتب افتراض كل نوع، واسأل «النوع التاني بيكسره؟». والأسهل من الأول: نوع واحد فيه قبل وبعد، زي [[History]].

---

## ٦. الاختبار

~~~js
import { History } from "./undo-lib.mjs";
import test from "node:test";
import assert from "node:assert/strict";
test("500 random actions: undo everything, redo everything", () => {
  let seed = 9;
  const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
  const history = new History({ value: 0 });
  const first = history.state;
  for (let i = 1; i <= 500; i++) {
    const kind = random(4);
    if (kind === 0) history.undo();
    else if (kind === 1) history.redo();
    else { history.preview({ value: i }); if (kind === 3) history.preview({ value: -i }); history.commit("edit " + i); }
  }
  const last = history.state, steps = history.past.length;
  for (let i = 0; i < steps; i++) history.undo();
  assert.equal(history.state, first);
  for (let i = 0; i < steps; i++) history.redo();
  assert.equal(history.state, last);
});
test("undo and redo on an empty history do nothing", () => {
  const history = new History("a");
  history.undo(); history.redo();
  assert.equal(history.state, "a");
});
~~~

~~~text الناتج
✔ 500 random actions: undo everything, redo everything (5.8958ms)
✔ undo and redo on an empty history do nothing (0.3463ms)
~~~

٥٠٠ فعل عشوائي، وبعدين تراجع للآخر: لازم نوصل لنفس **الـ object** الأول. وأعد للآخر: لازم نوصل للأخير. القاعدتين دول بيمسكوا أغلب أخطاء التاريخ، ومنهم الحالة ٥.

---

## الخلاصة

| الحالة | القاعدة |
|---|---|
| سحبة | «قبل» عند أول حركة، و «بعد» عند الرفع |
| ضغطة من غير حركة | مفيش خطوة |
| تغييرات متتالية | ادمج بنفس الاسم، ومش في خطوة محفوظة |
| محفوظ؟ | قارن الحالة، مش العدد |
| الذاكرة | object جديد للمتغيّر، والباقي مشترك |
| الاختبار | أفعال عشوائية، تراجع للآخر، وأعد للآخر |`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الحالة بتبدأ [["a"]]، وبعدين تعديلين ([["b"]] اسمه 1، و [["c"]] اسمه 2)، وتراجع مرتين، وإعادة مرة، وتعديل [["d"]] اسمه 3، وإعادة. الحالة إيه؟ والتاريخ فيه مين؟`, done: R`كتبت الحالة والأسماء وعدد خطوات الإعادة قبل التشغيل، وطلعوا صح.`, sol: R`~~~js
import { History } from "./undo-lib.mjs";
const h = new History("a");
h.preview("b"); h.commit("1");
h.preview("c"); h.commit("2");
h.undo();
h.undo();
h.redo();
h.preview("d"); h.commit("3");
h.redo();
console.log(h.state, h.past.map(s => s.name).join(","), h.future.length);
~~~

~~~text الناتج
d 1,3 0
~~~

بعد التراجعين إحنا عند [[a]]، والإعادة ودّتنا [[b]]. التعديل [[d]] مسح الإعادة (كان فيها 2)، فآخر [[redo]] مبتعملش حاجة. التاريخ: 1 و 3. الخطوة 2 ضاعت، وده سلوك أغلب البرامج (وفيه محررات زي vim بتحتفظ بالفرعين، بس ده تاريخ شكله شجرة مش قايمة).` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** تطبيق مهام بيعمل [[history.state.tasks.push(task)]] وبعدين [[history.commit("add task")]]، والتراجع مش شغال. صلّحه، واشرح لزميلك في سطرين ليه [[push]] هي المشكلة.`, done: R`إضافة مهمة بقت خطوة، والتراجع بيشيلها.`, sol: R`~~~js
import { History } from "./undo-lib.mjs";
const history = new History({ tasks: ["call the bank"] });
function addTask(task) {
  history.preview({ ...history.state, tasks: [...history.state.tasks, task] });
  history.commit("add task");
}
addTask("send the invoice");
console.log(history.state.tasks.length, "tasks, steps:", history.past.length);
history.undo();
console.log(history.state.tasks.length, "task:", history.state.tasks[0]);
Object.freeze(history.state.tasks);
try { history.state.tasks.push("sneaky"); } catch (error) { console.log(error.name + ":", error.message); }
~~~

~~~text الناتج
2 tasks, steps: 1
1 task: call the bank
TypeError: Cannot add property 1, object is not extensible
~~~

«[[push]] بتغيّر نفس الـ array، فالحالة قبل وبعد نفس الـ object والتاريخ شايف إن مفيش حاجة حصلت. [[[...tasks, task]]] بيعمل array جديدة، والقديمة بتفضل زي ما هي في الخطوة.» وعشان تمسكها بدري في التطوير: [[Object.freeze(state.tasks)]] بتخلي [[push]] تقع بـ TypeError فورًا.` },
            { lvl: 'تطبيق', t: R`**قارن طريقتين:** نفّذ undo بـ «الأمر وعكسه» لأمرين: إضافة رقم لقايمة، وضرب كل الأرقام في ٢. وبعدين زوّد أمر «امسح الكل». إيه اللي اختلف؟`, done: R`الأمرين الأولانيين بيرجعوا بعكسهم، و «امسح الكل» احتاج الحالة القديمة.`, sol: R`~~~js
const commands = {
  add: { run: (list, id) => [...list, id], back: list => list.slice(0, -1) },
  double: { run: list => list.map(n => n * 2), back: list => list.map(n => n / 2) },
  wipe: { run: () => [], back: null },
};
function play(names) {
  let list = [1, 2, 3];
  const past = [];
  for (const [name, value] of names) { past.push([name, list]); list = commands[name].run(list, value); }
  while (past.length > 0) {
    const [name, before] = past.pop();
    list = commands[name].back ? commands[name].back(list) : before;
  }
  return list.join(" ");
}
console.log("add, double: ", play([["add", 9], ["double"]]));
console.log("double, wipe:", play([["double"], ["wipe"]]));
~~~

~~~text الناتج
add, double:  1 2 3
double, wipe: 1 2 3
~~~

الإضافة والضرب عكسهم معروف، فمش محتاجين نخزّن القايمة. المسح بيرمي معلومات، فمفيش عكس ممكن: لازم نخزّن «قبل». وخد بالك إن الضرب في ٢ عكسه مضمون، والضرب في ٠.١ لأ: التقريب ممكن يرجّع رقم مختلف في آخر خانة. ده ليه «قبل وبعد» هي الاختيار الآمن.` },
            { lvl: 'تحدي', t: R`**اشرحها:** في لوحة أدمن، «مسح عميل» بيروح للسيرفر على طول. المدير عايز زرار «تراجع» زي Gmail. اكتب خطة من ٥ سطور: إيه اللي يحصل في الواجهة، وفي الـ API، ولو المستخدم قفل الصفحة في نص الـ ٥ ثواني؟`, done: R`الخطة بتجاوب على سؤال قفل الصفحة، ومبتعتمدش على [[History]] لوحده.`, sol: R`إجابة نموذجية:

1. الواجهة بتشيل الصف فورًا وتعرض «اتمسح. تراجع» لمدة ٥ ثواني.
2. الـ API بيعمل soft delete على طول: [[deleted_at = now()]]، مش مسح حقيقي.
3. زرار التراجع بينادي endpoint بيرجّع [[deleted_at]] لـ [[NULL]].
4. لو الصفحة اتقفلت: المسح حصل خلاص على السيرفر، وده اللي المستخدم طلبه، ويقدر يرجّعه من «المحذوفات».
5. مهمة يومية بتمسح نهائيًا اللي عدّى عليه ٣٠ يوم.

البديل (الواجهة تستنى ٥ ثواني وبعدين تبعت المسح) أبسط، بس لو الصفحة اتقفلت المسح مش هيحصل والمستخدم فاكر إنه حصل.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`class History {
  constructor(state) {
    this.state = state;
    this.saved = state;
    this.start = null;
    this.past = [];
    this.future = [];
  }
  preview(next) {
    this.start ??= this.state;
    this.state = next;
  }
  commit(name, { merge = false } = {}) {
    const before = this.start;
    this.start = null;
    if (before === null || before === this.state) return;
    const last = this.past.at(-1);
    if (merge && last?.name === name && this.future.length === 0 && last.after !== this.saved) last.after = this.state;
    else this.past.push({ name, before, after: this.state });
    this.future = [];
  }
  undo() {
    const step = this.past.pop();
    if (!step) return;
    this.future.push(step);
    this.state = step.before;
  }
  redo() {
    const step = this.future.pop();
    if (!step) return;
    this.past.push(step);
    this.state = step.after;
  }
  save() { this.saved = this.state; }
  get dirty() { return this.state !== this.saved; }
}
const history = new History({ x: 0, color: "red" });
for (const x of [10, 25, 40, 70, 95]) history.preview({ ...history.state, x });
history.commit("move");
console.log("after the drag:", history.state.x, "| steps:", history.past.length);
history.undo();
console.log("after one undo:", history.state.x);
history.redo();
history.preview(history.state);
history.commit("move");
console.log("a click without a move | steps:", history.past.length);`,
              expect: [R`after the drag: 95 | steps: 1`, R`after one undo: 0`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function createEditor(keepStore) {
  let doc = { store: { p1: "cat" }, shown: ["p1"] };
  const past = [], future = [];
  function change(kind, next) {
    past.push({ kind, before: doc, after: next });
    future.length = 0;
    doc = next;
  }
  function show(step, side) {
    if (step.kind === "light") doc = { ...doc, shown: side.shown };
    else doc = keepStore ? { ...side, store: { ...doc.store, ...side.store } } : side;
  }
  return {
    resize: () => change("full", { ...doc, width: 800 }),
    add: (id, picture) => change("light", { ...doc, store: { ...doc.store, [id]: picture }, shown: [...doc.shown, id] }),
    undo() { const step = past.pop(); future.push(step); show(step, step.before); },
    redo() { const step = future.pop(); past.push(step); show(step, step.after); },
    read: () => doc.shown.map(id => doc.store[id] ?? "MISSING").join(" "),
  };
}
for (const keepStore of [false, true]) {
  const editor = createEditor(keepStore);
  editor.resize();
  editor.add("p2", "dog");
  const before = editor.read();
  editor.undo(); editor.undo(); editor.redo(); editor.redo();
  console.log(keepStore ? "merge the store:  " : "replace the store:", before, "->", editor.read());
}`,
              expect: [R`replace the store: cat dog -> cat MISSING`, R`merge the store:   cat dog -> cat dog`] },
          ],
          check: { lang: "js",
            starter: R`class History {
  constructor(state) { this.state = state; }
  preview(next) { /* حركة: الشاشة تتغيّر، والتاريخ لأ */ }
  commit() { /* الحركة خلصت: خطوة واحدة، ولو مفيش تغيير مفيش خطوة */ }
  undo() {}
  redo() {}
}`,
            tests: R`const drag = (h, list) => { list.forEach(v => h.preview(v)); h.commit(); };
test("السحبة خطوة واحدة", () => { const h = new History(0); drag(h, [1, 2, 3]); const now = h.state; h.undo(); expect([now, h.state]).toEqual([3, 0]); });
test("redo بيرجّع آخر السحبة", () => { const h = new History(0); drag(h, [1, 2, 3]); h.undo(); h.redo(); expect(h.state).toBe(3); });
test("ضغطة من غير حركة مش خطوة", () => { const h = new History(0); drag(h, [5]); h.commit(); h.preview(h.state); h.commit(); h.undo(); expect(h.state).toBe(0); });
test("تعديل جديد بيلغي الـ redo", () => { const h = new History(0); drag(h, [1]); drag(h, [2]); h.undo(); drag(h, [9]); h.redo(); expect(h.state).toBe(9); });
test("تاريخ فاضي", () => { const h = new History("x"); h.undo(); h.redo(); expect(h.state).toBe("x"); });`,
            solution: R`class History {
  constructor(state) { this.state = state; this.start = null; this.past = []; this.future = []; }
  preview(next) { if (this.start === null) this.start = { value: this.state }; this.state = next; }
  commit() {
    const start = this.start;
    this.start = null;
    if (start === null || start.value === this.state) return;
    this.past.push({ before: start.value, after: this.state });
    this.future = [];
  }
  undo() { const s = this.past.pop(); if (s) { this.future.push(s); this.state = s.before; } }
  redo() { const s = this.future.pop(); if (s) { this.past.push(s); this.state = s.after; } }
}` },
        },
        {
          cmd: "المصدر والنتيجة المحسوبة",
          title: "الخصم اختفى لما ضفت صنف: خمس حالات سببها قيمة محسوبة حد كتب عليها",
          learn: R`تفرّق بين المصدر والقيمة المحسوبة منه، وتخلي كل كتابة تروح للمصدر، وتختار مفتاح كاش مبيكدبش، وتلاقي مين بيكتب على نفس المتغير من مكانين، وتختبر الكاش بمقارنته بكاش فاضي.`,
          out: R`فاتورة خصمها بيفضل مهما الأصناف اتغيّرت، ودالة [[check()]] بتقول الكاش صادق ولا لأ.`,
          ref: [
            { t: "Python docs: id() (عناوين بتتكرر بعد ما الكائن يتمسح)", url: "https://docs.python.org/3/library/functions.html" },
            { t: "MDN: WeakMap", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap" },
            { t: "MDN: Object.defineProperty()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty" },
          ],
          pre: [
            { to: "dsa/LRU cache (Map)", why: R`شكل الكاش نفسه، وهنا بنسأل: إمتى الكاش بيكدب؟` },
            { to: "js/immutability", why: R`ليه object جديد لكل تغيير بيخلي المفتاح أسهل` },
          ],
          desc: R`في أي برنامج فيه نوعين قيم:
• **مصدر (source):** حاجة المستخدم قالها، ومفيش حد يقدر يحسبها. الأصناف، ونسبة الخصم، ومستوى الزوم اللي اختاره.
• **محسوبة (derived):** بتطلع من المصدر. الإجمالي، والصورة المرسومة، والنص اللي مكتوب «٢٥٠٪».

لما نخزّن القيمة المحسوبة عشان منحسبهاش كل مرة، بقت **كاش**. ومن هنا بتيجي عيلة كاملة من الباجات شكلها واحد: «عملت حاجة، اشتغلت، وبعدين اختفت لوحدها».

القاعدة اللي بتمنعهم كلهم: **الكتابة للمصدر بس. القيمة المحسوبة بتتقري وتتمسح، ومبتتكتبش بالإيد.**`,
          example: R`function createInvoice(lines) {
  const source = { lines, discount: 0 };
  let cached = null;
  const compute = () => source.lines.reduce((sum, l) => sum + l.price * l.count, 0) * (1 - source.discount);
  function change(update) {
    update(source);
    cached = null;
  }
  return {
    get total() { return (cached ??= compute()); },
    addLine: line => change(s => s.lines.push(line)),
    setDiscount: part => change(s => { s.discount = part; }),
    check: () => cached === null || cached === compute(),
  };
}
const invoice = createInvoice([{ name: "desk", price: 100, count: 2 }]);
invoice.setDiscount(0.1);
console.log("after the discount:", invoice.total);
invoice.addLine({ name: "lamp", price: 50, count: 1 });
console.log("after a new line:  ", invoice.total, "| cache is right:", invoice.check());`,
          lines: [
            R`الدالة بتعمل فاتورة، وبتخبّي المصدر جواها (closure) فمحدش يكتب عليه من برّه.`,
            R`المصدر كله في مكان واحد: الأصناف **والخصم**. الخصم مصدر لأن محدش يقدر يحسبه.`,
            R`الكاش: آخر إجمالي محسوب، و [[null]] معناها «مش عارف، احسب».`,
            R`الحسبة الوحيدة للإجمالي في البرنامج كله: مجموع الأصناف، وبعدين الخصم.`,
            R`الباب الوحيد للكتابة: بياخد دالة بتعدّل المصدر.`,
            R`نفّذ التعديل على المصدر.`,
            R`وامسح الكاش. السطر ده في مكان واحد، فمحدش هينساه.`,
            R`نهاية [[change]].`,
            R`اللي بيطلع برّه: قراية وأفعال، من غير المصدر نفسه.`,
            R`قراية الإجمالي: لو الكاش فاضي احسب وخزّن، ولو لأ رجّعه. وهي getter من غير setter، فمحدش يقدر يكتب عليه.`,
            R`إضافة صنف: تعديل في المصدر.`,
            R`الخصم: تعديل في المصدر برضه، مش ضرب في الإجمالي.`,
            R`للاختبار: الكاش يا فاضي، يا بيساوي الحساب من الأول.`,
            R`نهاية الـ object اللي بيرجع.`,
            R`نهاية الدالة.`,
            R`فاتورة فيها مكتبين بـ ١٠٠.`,
            R`خصم ١٠٪، وبيتسجّل كنسبة في المصدر.`,
            R`الإجمالي بعد الخصم: ٢٠٠ ناقص ٢٠.`,
            R`صنف جديد بـ ٥٠.`,
            R`الإجمالي الجديد، وهل الكاش صادق.`,
          ],
          try: R`شغّل المثال. وبعدين اكتب النسخة البايظة: [[applyDiscount]] بتضرب [[invoice.total]] في [[0.9]] على طول، و [[addLine]] بتعيد حساب المجموع. اطبع الإجمالي بعد كل خطوة.`,
          sol: R`المثال: ٢٠٠ ناقص ١٠٪ = ١٨٠، ومع اللمبة ٢٥٠ ناقص ١٠٪ = ٢٢٥:

~~~text الناتج
after the discount: 180
after a new line:   225 | cache is right: true
~~~

والبايظة:

~~~text الناتج
start:              200
after the discount: 180
after a new line:   250
~~~

بعد إضافة صنف الإجمالي ٢٥٠: الخصم راح من غير أي error. ولو جرّبت «خصم» لوحده أو «إضافة» لوحدها، الاتنين سليمين. الباج في الترتيب.`,
          solCode: R`const invoice = { lines: [{ name: "desk", price: 100, count: 2 }], total: 0 };
const recount = () => { invoice.total = invoice.lines.reduce((sum, l) => sum + l.price * l.count, 0); };
function addLine(line) { invoice.lines.push(line); recount(); }
function applyDiscount(part) { invoice.total = invoice.total * (1 - part); }

recount();
console.log("start:             ", invoice.total);
applyDiscount(0.1);
console.log("after the discount:", invoice.total);
addLine({ name: "lamp", price: 50, count: 1 });
console.log("after a new line:  ", invoice.total);`,
          flag: "script",
          deep: {
            why: R`الباجات دي صعبة لأن كل دالة لوحدها صح، والاختبار بتاعها ناجح، والمستخدم بيوصفها بـ «ساعات». واللي بيسأل السؤال الصح («دي مصدر ولا محسوبة؟») بيلاقي السبب من قراية الكود في دقايق.`,
            how: R`القيمة المحسوبة زي ورقة نتيجة: أي حد يعيد الحسبة هيرمي الورقة القديمة ويكتب واحدة جديدة من المصدر. فأي حاجة كتبتها على الورقة بإيدك بتعيش لحد أول إعادة حساب، والله أعلم إمتى.

ومسح الكاش أأمن من تحديثه: المسح مبيغلطش، والتحديث محتاج كل دالة تعرف الحسبة كلها.`,
            when: R`كل ما تلاقي نفسك بتخزّن حاجة تقدر تحسبها. ابدأ من غير كاش خالص (احسب مع كل قراية)، وزوّده لما القياس يقول. والكاش اللي بيعيش برّه البرنامج (Redis، CDN) ليه نفس القاعدة ومعاها مدة صلاحية: درس «طبقات الكاش».`,
            mistakes: R`تكتب على الإجمالي على طول. وتستخدم رقم الصف مفتاح كاش. وتستخدم عنوان الكائن أو [[id()]] وهو ممكن يتمسح. وتنسى إن المفتاح لازم يتغيّر مع المحتوى. وتصلّح النتيجة بعد ما اتبوّظت بدل ما تمنع اللي بوّظها. وتختبر كل دالة لوحدها من غير ترتيبين.`,
          },
          teach: R`## ١. حالة: الخصم اختفى

العَرَض: موظف عمل خصم ١٠٪، وبعد شوية العميل طلب صنف زيادة، فالفاتورة طلعت بالسعر الكامل.

### التضييق

1. الخصم لوحده: ٢٠٠ بقت ١٨٠. سليم.
2. إضافة صنف لوحدها: سليم.
3. خصم **وبعدين** إضافة: ٢٥٠ بدل ٢٢٥. يبقى التانية بتمسح الأولى.
4. ندوّر على كل مكان بيكتب على [[total]]: اتنين، [[applyDiscount]] و [[recount]].

~~~js
const invoice = { lines: [{ name: "desk", price: 100, count: 2 }], total: 0 };
const recount = () => { invoice.total = invoice.lines.reduce((sum, l) => sum + l.price * l.count, 0); };
function addLine(line) { invoice.lines.push(line); recount(); }
function applyDiscount(part) { invoice.total = invoice.total * (1 - part); }

recount();
console.log("start:             ", invoice.total);
applyDiscount(0.1);
console.log("after the discount:", invoice.total);
addLine({ name: "lamp", price: 50, count: 1 });
console.log("after a new line:  ", invoice.total);
~~~

~~~text الناتج
start:              200
after the discount: 180
after a new line:   250
~~~

[[total]] قيمة محسوبة: [[recount]] بتعيد حسابها من الأصناف، والأصناف متعرفش حاجة عن الخصم. الخصم اتكتب على الورقة، مش في المصدر.

### الإصلاح والبدايل

| الحل | الحكم |
|---|---|
| ننادي [[applyDiscount]] تاني بعد [[recount]] | ترقيع: كل دالة جديدة لازم تفتكر، ولو اتنادت مرتين الخصم يتضاعف |
| نخلي [[addLine]] تزوّد على الإجمالي بدل ما تعيد الحساب | الإجمالي بيبعد عن الحقيقة مع كل غلطة صغيرة |
| **نسجّل الخصم في المصدر** ونحسب من مكان واحد | المثال: أي ترتيب بيطلع نفس النتيجة |

### ومتتكررش

لما تضيف مصدر جديد (زي الخصم)، راجع **كل** الأماكن اللي بتكتب على النتيجة. ولما تشك، اكتب الاختبار اللي يثبت الشك قبل ما تصلّح: غيّر، وغيّر حاجة تانية، وبص على الأولى.

---

## ٢. حالة: الكاش رجّع إجمالي طلب تاني

المفتاح في الكاش بيقول «دي نتيجة مين». وأسهل مفتاح في Python هو عنوان الكائن [[id(order)]]:

~~~python
cache = {}

def total(order):
    key = id(order)
    if key not in cache:
        cache[key] = sum(order["prices"])
    return cache[key]

for prices in ([100, 50], [7], [30, 30]):
    print(prices, "->", total({"prices": prices}))
~~~

~~~text الناتج (Python 3.14 على ويندوز)
[100, 50] -> 150
[7] -> 7
[30, 30] -> 7
~~~

الطلب التالت مجموعه ٦٠، ورجع ٧. السبب مكتوب في وثائق [[id()]]: كائنين مش عايشين في نفس الوقت ممكن ياخدوا نفس الرقم. كل طلب هنا كائن مؤقت، اتمسح بعد السطر، والجديد قعد مكانه في الذاكرة. ومفيش أي error، والنتيجة بتتغيّر من جهاز لجهاز، فالاختبار ممكن يعدّي عندك.

في JavaScript مفيش عناوين، بس فيه نفس الغلطة بشكل تاني: **رقم الصف**.

~~~js
function createReport(keyOf) {
  const cache = new Map();
  return orders => orders.map((order, index) => {
    const key = keyOf(order, index);
    if (!cache.has(key)) cache.set(key, order.customer + " " + order.prices.reduce((a, b) => a + b, 0));
    return cache.get(key);
  });
}
const orders = [{ id: 11, customer: "Mona", prices: [100, 50] }, { id: 12, customer: "Omar", prices: [7] }, { id: 13, customer: "Sara", prices: [30, 30] }];
const byIndex = createReport((order, index) => index), byId = createReport(order => order.id);
byIndex(orders); byId(orders);
const left = orders.slice(1);
console.log("key = place in the list:", byIndex(left).join(", "));
console.log("key = order id:         ", byId(left).join(", "));
const edited = [{ ...left[0], prices: [7, 90] }, left[1]];
console.log("id, after an edit:      ", byId(edited).join(", "));
const weak = new WeakMap();
const byObject = list => list.map(order => weak.get(order) ?? (weak.set(order, order.customer + " " + order.prices.reduce((a, b) => a + b, 0)), weak.get(order)));
byObject(left);
console.log("WeakMap, after an edit: ", byObject(edited).join(", "));
~~~

~~~text الناتج
key = place in the list: Mona 150, Omar 7
key = order id:          Omar 7, Sara 60
id, after an edit:       Omar 7, Sara 60
WeakMap, after an edit:  Omar 97, Sara 60
~~~

| المفتاح | حذف أول طلب | تعديل طلب |
|---|---|---|
| رقم الصف | غلط: عمر بقى منى | غلط |
| رقم الطلب | صح | غلط: لسه ٧، والصح ٩٧ |
| الـ object نفسه في [[WeakMap]] | صح | صح، لأن التعديل عمل object جديد |

[[WeakMap]] مفتاحها object، ولما محدش يبقى محتاجه بيتشال هو ونتيجته لوحدهم. فمفيش عنوان بيتكرر ومفيش ذاكرة بتكبر.

---

## ٣. إزاي تختبر كاش؟

مش محتاج تعرف الناتج الصح. شغّل نفس الشغل مرتين: مرة بكاش واحد عايش طول الوقت، ومرة بكاش **جديد فاضي** لكل خطوة. لازم يتساووا:

~~~js
function reportWith(keyOf) {
  const cache = new Map();
  return (order, index) => {
    const key = keyOf(order, index);
    if (!cache.has(key)) cache.set(key, order.prices.reduce((a, b) => a + b, 0));
    return cache.get(key);
  };
}
const keys = { "place in the list": (o, i) => i, "order id": o => o.id, "id and version": o => o.id + ":" + o.version };
const first = [{ id: 1, version: 1, prices: [5] }, { id: 2, version: 1, prices: [6] }, { id: 3, version: 1, prices: [7] }];
const steps = [first, first.slice(1), [{ ...first[1], version: 2, prices: [60] }, first[2]]];
for (const [name, keyOf] of Object.entries(keys)) {
  const shared = reportWith(keyOf);
  const wrong = steps.filter(list => list.map(shared).join() !== list.map(reportWith(keyOf)).join()).length;
  console.log(name.padEnd(18), wrong === 0 ? "shared cache = fresh cache" : wrong + " of " + steps.length + " steps differ from a fresh cache");
}
~~~

~~~text الناتج
place in the list  2 of 3 steps differ from a fresh cache
order id           1 of 3 steps differ from a fresh cache
id and version     shared cache = fresh cache
~~~

المفتاح الصح فيه هوية **ونسخة**: مين ده، وأنهي إصدار منه. ونفس الفكرة وراها أسماء ملفات زي [[app.3f2a1c.js]] في مواقع الويب: المحتوى اتغيّر، الاسم اتغيّر.

---

## ٤. حالة: الرقم صح والرسمة غلط

العَرَض: المستخدم داس زوم، والشريط كتب «٢٠٠٪»، والصفحة بنفس الحجم. والاختبارات كلها خضرا.

### التضييق

1. الشريط بيقرا من نفس المتغير [[view.zoom]]. يعني الحساب اتعمل فعلًا، واللي بعده بوّظه.
2. السؤال بقى: **مين كتب على المتغير بعد الشريط وقبل الرسم؟** نرتّب نداءات الفريم:

~~~js
const view = { zoom: 1, mode: "fit" };
const log = [];
function handleKeys(keys) { if (keys.includes("+")) { view.mode = "manual"; view.zoom *= 2; log.push("keys -> " + view.zoom); } }
function showLabel() { log.push("label " + view.zoom * 100 + "%"); }
function fitToWindow(guard) { if (guard && view.mode === "manual") return; view.zoom = 1; log.push("fit -> " + view.zoom); }
function drawPage() { log.push("page " + view.zoom * 100 + "%"); }
function frame(keys, guard) { handleKeys(keys); showLabel(); fitToWindow(guard); drawPage(); }

for (const guard of [false, true]) {
  Object.assign(view, { zoom: 1, mode: "fit" });
  log.length = 0;
  frame(["+"], guard);
  console.log((guard ? "with the guard: " : "as it was:      ") + log.join(" | "));
}
~~~

~~~text الناتج
as it was:      keys -> 2 | label 200% | fit -> 1 | page 100%
with the guard: keys -> 2 | label 200% | page 200%
~~~

[[fitToWindow]] بتشتغل كل فريم، وبترجّع الزوم ١. كانت صح لما مكنش فيه زوم يدوي. دلوقتي فيه **كاتبين** لنفس الحالة في نفس الـ loop، والأخير بيكسب.

لو الكود كبير ومش عارف مين الكاتب، خلي المتغير نفسه يقولك:

~~~js
function watch(target, key) {
  let value = target[key];
  Object.defineProperty(target, key, {
    get: () => value,
    set(next) {
      const from = new Error().stack.split("\n")[2].trim().split(" ")[1];
      console.log(key, value, "->", next, "by", from);
      value = next;
    },
  });
}
const view = { zoom: 1 };
function handleKeys() { view.zoom *= 2; }
function fitToWindow() { view.zoom = 1; }
watch(view, "zoom");
handleKeys();
fitToWindow();
~~~

~~~text الناتج
zoom 1 -> 2 by handleKeys
zoom 2 -> 1 by fitToWindow
~~~

[[Object.defineProperty]] بتبدّل الخاصية بـ getter و setter، وكل كتابة بتطبع اسم الدالة اللي نادتها من الـ stack. دي أداة تشخيص مؤقتة، شيلها بعد ما تلاقي السبب.

الإصلاح: شرط عند الكاتب الغلط ([[if (view.mode === "manual") return;]])، مش إننا نعيد حساب الزوم بعده. ليه الاختبارات عدّت؟ لأن كل دالة اتختبرت لوحدها، والباج في الترتيب. الاختبار الناقص بينادي [[frame()]] كاملة.

---

## ٥. لما تحتاج تحفظ الاتنين

ساعات النتيجة لازم تتحفظ مع المصدر: يافطة مكتوبة بخط مش موجود على كل الأجهزة. لو حفظت النص بس، جهاز تاني مش هيعرف يرسمها. ولو حفظت الصورة بس، محدش هيعرف يعدّل النص.

~~~js
const fonts = new Set(["Fancy"]);
const render = label => {
  if (!fonts.has(label.font)) throw new Error("font " + label.font + " is not on this machine");
  return "<" + label.text.toUpperCase() + ">";
};
const saved = JSON.stringify({ source: { text: "sale", font: "Fancy" }, result: render({ text: "sale", font: "Fancy" }) });
function open(text) {
  const label = JSON.parse(text);
  try { return { show: render(label.source), editable: true }; }
  catch { return { show: label.result, editable: false }; }
}
console.log("the font is here:   ", open(saved));
fonts.clear();
console.log("the font is missing:", open(saved));
~~~

~~~text الناتج
the font is here:    { show: '<SALE>', editable: true }
the font is missing: { show: '<SALE>', editable: false }
~~~

احفظ المصدر **و** آخر نتيجة: تقدر ترسم؟ ارسم من المصدر. متقدرش؟ اعرض النتيجة المحفوظة وامنع التعديل. نفس اللي بيعمله ملف نصوص فيه خط مش عندك.

ولو عملية مش بتشتغل غير على النتيجة (قص حتة من الصورة)، متكتبش عليها وتسكت: قول للمستخدم إن اليافطة هتتحوّل لصورة ومش هتتعدّل كنص تاني، وبعدها امسح المصدر. الأسوأ إن الاتنين يفضلوا موجودين ومختلفين.

---

## الخلاصة

| السؤال | القاعدة |
|---|---|
| أكتب فين؟ | المصدر بس |
| الكاش قديم | امسحه من مكان واحد، متحدّثهوش |
| المفتاح | هوية + نسخة، أو الـ object نفسه في [[WeakMap]] |
| اتغيّر لوحده | مين كتب **بعد** الحساب وقبل الاستخدام؟ |
| الاختبار | كاش عايش ضد كاش فاضي، وترتيبين للأفعال |`,
          practice: [
            { lvl: 'سريع', t: R`**صنّف:** في متجر: السلة، وعدد الأصناف اللي على الأيقونة، والإجمالي، وكود الكوبون، و «الشحن مجاني» (لو الإجمالي فوق ٥٠٠)، واللغة المختارة. مين مصدر ومين محسوب؟`, done: R`الست حاجات متصنّفين، وقلت كل محسوبة بتتحسب من إيه.`, sol: R`| القيمة | النوع | من إيه |
|---|---|---|
| السلة | مصدر | المستخدم حط الأصناف بنفسه |
| عدد الأصناف | محسوب | مجموع الكميات في السلة |
| الإجمالي | محسوب | السلة والأسعار والكوبون |
| كود الكوبون | مصدر | المستخدم كتبه بإيده |
| الشحن مجاني | محسوب | الإجمالي وحد الـ ٥٠٠ |
| اللغة | مصدر | المستخدم اختارها من القايمة |

السؤال اللي بيحسم: «لو مسحت القيمة دي، أقدر أرجّعها من الباقي؟». لو آه، محسوبة. الغلطة المشهورة إن «الشحن مجاني» يتخزّن [[true]]، والمستخدم يشيل صنف ويفضل مجاني.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** عربة فيها كارت هدية بـ ١٠٠ جنيه، والكود بيعمل [[total = Math.max(0, total - 100)]] مرة واحدة. العربة كانت بـ ٨٠ فبقت صفر، وبعدين المستخدم ضاف صنف بـ ٧٠ فالإجمالي بقى ٧٠. الصح كام؟ وصلّحها.`, done: R`الإجمالي بعد الإضافة ٥٠، ومهما غيّرت ترتيب الكارت والإضافة بيطلع نفس الرقم.`, sol: R`~~~js
function createCart(lines) {
  const source = { lines: [...lines], gift: 0 };
  const compute = () => source.lines.reduce((sum, l) => sum + l.price * l.count, 0) - source.gift;
  return {
    add: line => { source.lines.push(line); },
    useGift: value => { source.gift = value; },
    get total() { return Math.max(0, compute()); },
  };
}
const cart = createCart([{ price: 80, count: 1 }]);
cart.useGift(100);
console.log("gift bigger than the cart:", cart.total);
cart.add({ price: 70, count: 1 });
console.log("after adding 70:          ", cart.total);
~~~

~~~text الناتج
gift bigger than the cart: 0
after adding 70:           50
~~~

الصح [[80 + 70 - 100 = 50]]. الـ [[Math.max(0, ...)]] على النتيجة المخزّنة رمت ٢٠ جنيه من الكارت للأبد. في النسخة دي قيمة الكارت مصدر، والحد الأدنى صفر بيتطبق **وقت القراية بس**، فمفيش معلومة بتضيع. ومن غير كاش خالص، لأن الحسبة رخيصة.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** object فيه [[price]] و [[count]] وكاش للإجمالي. شغّل ١٠٠٠ فعل عشوائي، وبعد كل واحد قارن الكاش بالحساب من الأول. وبعدين خلي واحدة من دوال الكتابة تنسى تمسح الكاش، واتأكد إن الاختبار بيمسكها.`, done: R`النسخة السليمة عدّت وطبعت حسبت كام مرة، والناسية وقعت برقم الفعل والقيمتين.`, sol: R`~~~js
function createStore() {
  const source = { price: 100, count: 1 };
  let cached = null, computed = 0;
  return {
    set(key, value, forget = true) { source[key] = value; if (forget) cached = null; },
    get total() { if (cached === null) { computed++; cached = source.price * source.count; } return cached; },
    get honest() { return source.price * source.count; },
    get computed() { return computed; },
  };
}
function firstLie(forgetful) {
  let seed = 2;
  const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
  const store = createStore();
  for (let i = 1; i <= 1000; i++) {
    const kind = random(4);
    if (kind === 0) store.set("price", 1 + random(50));
    if (kind === 1) store.set("count", 1 + random(9), !forgetful);
    if (store.total !== store.honest) return "wrong at action " + i + ": shows " + store.total + ", should be " + store.honest;
  }
  return "right in 1000 actions, computed " + store.computed + " times";
}
console.log("clears on every write:   ", firstLie(false));
console.log("one setter forgets to:   ", firstLie(true));
~~~

~~~text الناتج
clears on every write:    right in 1000 actions, computed 470 times
one setter forgets to:    wrong at action 2: shows 35, should be 280
~~~

الاختبار مش محتاج يعرف أي ناتج: الكاش عليه يساوي الحساب المباشر، وخلاص. وعدد المرات اللي اتحسب فيها أقل من ١٠٠٠، وده بيثبت إن الكاش شغال فعلًا ومش بيتمسح من غير داعي.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز يحفظ [[followers_count]] في جدول المستخدمين بدل [[COUNT(*)]] كل مرة، ويزوّده بـ 1 مع كل متابعة. اكتب ٤ سطور: ده مصدر ولا محسوب؟ إيه اللي ممكن يبعده عن الحقيقة؟ وإزاي تعيش معاه؟`, done: R`قلت إنه كاش، وذكرت سببين للاختلاف، وعندك طريقة إصلاح دورية.`, sol: R`إجابة نموذجية:

«ده كاش، والمصدر هو جدول المتابعات. ممكن يبعد عن الحقيقة لو المتابعة اتسجلت والزيادة لأ (مش في نفس الـ transaction)، أو لو حساب اتمسح ومتابعاته راحت معاه من غير ما ننقّص. نحطهم في transaction واحدة، ونكتب الزيادة [[followers_count = followers_count + 1]] في SQL مش قراية وكتابة من الكود. ومهمة ليلية تعيد الحساب من المصدر وتسجّل كام مستخدم رقمه كان غلط: لو الرقم ده بيزيد، فيه دالة بتكتب ناسية.»` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function createInvoice(lines) {
  const source = { lines, discount: 0 };
  let cached = null;
  const compute = () => source.lines.reduce((sum, l) => sum + l.price * l.count, 0) * (1 - source.discount);
  function change(update) {
    update(source);
    cached = null;
  }
  return {
    get total() { return (cached ??= compute()); },
    addLine: line => change(s => s.lines.push(line)),
    setDiscount: part => change(s => { s.discount = part; }),
    check: () => cached === null || cached === compute(),
  };
}
const invoice = createInvoice([{ name: "desk", price: 100, count: 2 }]);
invoice.setDiscount(0.1);
console.log("after the discount:", invoice.total);
invoice.addLine({ name: "lamp", price: 50, count: 1 });
console.log("after a new line:  ", invoice.total, "| cache is right:", invoice.check());`,
              expect: [R`after the discount: 180`, R`after a new line:   225 | cache is right: true`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const view = { zoom: 1, mode: "fit" };
const log = [];
function handleKeys(keys) { if (keys.includes("+")) { view.mode = "manual"; view.zoom *= 2; log.push("keys -> " + view.zoom); } }
function showLabel() { log.push("label " + view.zoom * 100 + "%"); }
function fitToWindow(guard) { if (guard && view.mode === "manual") return; view.zoom = 1; log.push("fit -> " + view.zoom); }
function drawPage() { log.push("page " + view.zoom * 100 + "%"); }
function frame(keys, guard) { handleKeys(keys); showLabel(); fitToWindow(guard); drawPage(); }

for (const guard of [false, true]) {
  Object.assign(view, { zoom: 1, mode: "fit" });
  log.length = 0;
  frame(["+"], guard);
  console.log((guard ? "with the guard: " : "as it was:      ") + log.join(" | "));
}`,
              expect: [R`label 200% | fit -> 1 | page 100%`, R`label 200% | page 200%`] },
          ],
        },
        {
          cmd: "إصدارات صيغة الملف",
          title: "زوّدت حقل فملفات المستخدمين القديمة بطلت تفتح: رقم إصدار وسلسلة ترقيات",
          learn: R`تغيّر شكل ملف (أو JSON في localStorage) من غير ما تكسر القديم، وترفض الأجدد برسالة واضحة، وتكتب من غير ما قطع النور يبوّظ الملف، وتدمج ملف في ملف من غير تصادم أرقام، وتختبر كل ده بملف محفوظ من كل إصدار.`,
          out: R`ملف من الإصدار الأول بيفتح في التالت بكل بياناته، والحفظ التاني مبيغيّرش حاجة.`,
          ref: [
            { t: "Node.js: fs (rename و writeFile)", url: "https://nodejs.org/api/fs.html" },
            { t: "MDN: Nullish coalescing (??)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing" },
          ],
          pre: [
            { to: "js/object destructuring و spread", why: R`الترقية كلها spread ونقل حقول` },
            { to: "mongo/schemaVersion و migration", why: R`نفس الفكرة على مستندات في قاعدة بيانات، وهنا على ملفات عند المستخدم` },
          ],
          desc: R`عندك برنامج بيحفظ ملفات (أو إعدادات في localStorage، أو تصدير JSON). النسخة الجديدة محتاجة حقل زيادة. الملفات القديمة عند الناس مفيهاش الحقل ده، ومش في إيدك تعدّلها: مفيش [[ALTER TABLE]] على أجهزة المستخدمين.

الحل تلات قواعد:
• كل ملف فيه [[version]]، وبيزيد مع كل تغيير في الشكل.
• عند الفتح، القديم بيعدّي على **سلسلة ترقيات**: من ١ لـ ٢، ومن ٢ لـ ٣. وباقي البرنامج ميعرفش غير الشكل الأخير.
• الأجدد من البرنامج **بيترفض برسالة**، لأن فتحه وحفظه هيمسح اللي مش فاهمه.`,
          example: R`const CURRENT = 3;
const upgrades = {
  1: file => ({ ...file, version: 2, theme: "light" }),
  2: ({ notes, ...file }) => ({ ...file, version: 3, pages: [{ title: "Page 1", notes }] }),
};

function openFile(text) {
  let file = JSON.parse(text);
  file.version ??= 1;
  if (file.version > CURRENT)
    throw new Error("this file is from a newer version (" + file.version + "), this program reads up to " + CURRENT);
  while (file.version < CURRENT) file = upgrades[file.version](file);
  return file;
}
const saveFile = file => JSON.stringify({ ...file, version: CURRENT });

const old = '{"name":"trip","notes":["tickets","hotel"]}';
console.log(JSON.stringify(openFile(old)));
console.log("round trip:", saveFile(openFile(saveFile(openFile(old)))) === saveFile(openFile(old)));
try { openFile('{"version":9,"name":"x"}'); } catch (error) { console.log(error.message); }`,
          lines: [
            R`رقم الشكل اللي البرنامج ده بيكتبه وبيفهمه.`,
            R`الترقيات: المفتاح هو الإصدار القديم، والقيمة دالة بترجّع الملف بالإصدار اللي بعده.`,
            R`من ١ لـ ٢: زوّدنا لون الواجهة، والقديم بياخد القيمة اللي كان شكله بيها ([[light]]).`,
            R`من ٢ لـ ٣: الملاحظات اتنقلت جوه صفحات. [[({ notes, ...file })]] بتطلّع [[notes]] لوحدها والباقي في [[file]]، فالحقل القديم مبيفضلش مكرر.`,
            R`نهاية الترقيات.`,
            R`فتح أي ملف، من أي إصدار.`,
            R`حوّل النص لـ object. لو النص بايظ [[JSON.parse]] بترمي SyntaxError.`,
            R`أول إصدار اتكتب من غير [[version]]، فالغياب معناه ١. [[??=]] بتكتب لو القيمة ناقصة بس.`,
            R`الملف أجدد من البرنامج...`,
            R`...ارفضه برسالة فيها الرقمين، عشان المستخدم يعرف يحدّث البرنامج.`,
            R`طول ما هو أقدم، رقّيه خطوة. ملف من ١ بيعدّي على الدالتين بالترتيب.`,
            R`رجّع الشكل الأخير، وهو الوحيد اللي باقي البرنامج هيشوفه.`,
            R`نهاية الفتح.`,
            R`الحفظ دايمًا بالإصدار الحالي.`,
            R`ملف زي اللي الإصدار الأول كان بيكتبه، من غير [[version]].`,
            R`افتحه بالنسخة الجديدة، واطبع الشكل اللي طلع.`,
            R`رحلة رايح جاي: افتح واحفظ وافتح واحفظ، والنصين لازم يتطابقوا.`,
            R`ملف من المستقبل: لازم يترفض، والرسالة تتطبع.`,
          ],
          try: R`شغّل المثال. وبعدين ضيف الإصدار ٤: كل ملاحظة كانت نص، وهتبقى [[{ text, done: false }]]. افتح ملف من كل إصدار من التلاتة القديمة واتأكد إن الناتج واحد.`,
          sol: R`~~~text الناتج
{"name":"trip","version":3,"theme":"light","pages":[{"title":"Page 1","notes":["tickets","hotel"]}]}
round trip: true
this file is from a newer version (9), this program reads up to 3
~~~

والإصدار ٤:

~~~text الناتج
[{"title":"Page 1","notes":[{"text":"tickets","done":false}]}]
[{"title":"Page 1","notes":[{"text":"tickets","done":false}]}]
[{"title":"Page 1","notes":[{"text":"tickets","done":false}]}]
~~~

ترقية واحدة جديدة، و [[CURRENT]] بقى ٤، ومفيش أي تعديل في [[1]] و [[2]]. ده المكسب: كل ترقية بتعرف خطوتها بس. لو كنت بتكتب «من ١ لـ ٤» و «من ٢ لـ ٤» و «من ٣ لـ ٤»، كل إصدار جديد هيخليك تعدّل كل القديم.`,
          solCode: R`const CURRENT = 4;
const upgrades = {
  1: file => ({ ...file, version: 2, theme: "light" }),
  2: ({ notes, ...file }) => ({ ...file, version: 3, pages: [{ title: "Page 1", notes }] }),
  3: file => ({ ...file, version: 4, pages: file.pages.map(page => ({ ...page, notes: page.notes.map(text => ({ text, done: false })) })) }),
};
function openFile(text) {
  let file = JSON.parse(text);
  file.version ??= 1;
  if (file.version > CURRENT) throw new Error("this file is from a newer version");
  while (file.version < CURRENT) file = upgrades[file.version](file);
  return file;
}
const samples = ['{"name":"trip","notes":["tickets"]}', '{"version":2,"name":"trip","theme":"dark","notes":["tickets"]}', '{"version":3,"name":"trip","theme":"dark","pages":[{"title":"Page 1","notes":["tickets"]}]}'];
for (const text of samples) console.log(JSON.stringify(openFile(text).pages));`,
          flag: "script",
          deep: {
            why: R`الملف عقد بينك وبين كل نسخة قديمة من برنامجك. الكود القديم بيتمسح، والملفات بتفضل سنين. وأكتر حاجة بتضيّع ثقة المستخدم إن شغله ميفتحش بعد تحديث، أو يفتح ناقص من غير ما حد يقول.`,
            how: R`السلسلة بتشتغل لأن كل ترقية دالة صغيرة من شكل معروف لشكل معروف، والـ [[while]] بيوصّلهم ببعض. والترقية بتحصل في الذاكرة ساعة الفتح، والملف على الجهاز مبيتغيّرش غير لما المستخدم يحفظ.

والقيمة الافتراضية للحقل الجديد لازم تبقى **اللي كان بيحصل قبله**، مش اللي بتحبه: لو الواجهة كانت فاتحة دايمًا، القديم ياخد [[light]] حتى لو الجديد بيبدأ [[dark]].`,
            when: R`أي بيانات بتعيش أطول من الكود: ملفات، و localStorage و IndexedDB، وتصدير واستيراد، ورسايل في queue. لو التغيير حقل اختياري وغيابه مفهوم، قيمة افتراضية كفاية ومش لازم ترفع الإصدار. ارفعه لما البرنامج القديم لو فتح الملف هيبوّظه.`,
            mistakes: R`تزوّد حقل من غير رقم إصدار وتقول «هبص لو موجود». وتفتح الأجدد وتحفظه فالحقول اللي مش عارفها تضيع. وتعدّل ترقية قديمة بعد ما الناس استخدمتها. وتكتب على الملف نفسه على طول. وتنسى كود الحفظ والتصدير لما تضيف مفهوم جديد. وتختبر بملف كتبته النسخة الجديدة بس.`,
          },
          teach: R`> **عشان تشغّل بلوكات الدرس:** انقل [[CURRENT]] و [[upgrades]] والدالتين من المثال لملف اسمه [[format-lib.mjs]] (من غير سطور التجربة والطباعة اللي في الآخر)، وآخر سطر فيه [[export { CURRENT, upgrades, openFile, saveFile };]]. أي بلوك بيبدأ بـ [[import]] من الملف ده، احفظه جنبه بأي اسم آخره [[.mjs]] وشغّله بـ [[node]].

## المشكلة من الناحيتين

برنامج ملاحظات: القديم بيحفظ [[notes]]، والجديد بيحفظ [[pages]] جواها [[notes]]. نجرّب كل برنامج على ملف التاني من غير أي احتياط:

~~~js
const old = '{"name":"trip","notes":["tickets","hotel"]}';
const fresh = '{"name":"trip","theme":"dark","pages":[{"title":"Page 1","notes":["tickets"]}],"locked":true}';
const newProgram = text => { const f = JSON.parse(text); return f.pages.map(p => p.title).join(", "); };
const oldProgram = text => { const f = JSON.parse(text); return JSON.stringify({ name: f.name, notes: f.notes ?? [] }); };
try { console.log(newProgram(old)); } catch (error) { console.log("new program, old file:", error.message); }
console.log("old program saves a new file as:", oldProgram(fresh));
~~~

~~~text الناتج
new program, old file: Cannot read properties of undefined (reading 'map')
old program saves a new file as: {"name":"trip","notes":[]}
~~~

- **برنامج جديد وملف قديم:** وقع. وحش، بس واضح.
- **برنامج قديم وملف جديد:** فتح عادي وحفظ، والصفحات والقفل **اتمسحوا**. ده الأخطر: مفيش error، والملاحظات راحت.

عشان كده محتاجين الاتنين: ترقية للقديم، ورفض للأجدد.

---

## ١. السلسلة

خد ملف من الإصدار الأول وامشي معاه:

| الخطوة | [[version]] | الشكل |
|---|---|---|
| بعد [[JSON.parse]] | مش موجود | [[{ name, notes }]] |
| بعد [[??= 1]] | ١ | نفس الشكل، بس بقى ليه رقم |
| بعد [[upgrades[1](file)]] | ٢ | زاد [[theme: "light"]] |
| بعد [[upgrades[2](file)]] | ٣ | الملاحظات جوه [[pages]]، و [[notes]] اختفت من فوق |

والـ [[while]] وقفت لأن [[3 < 3]] غلط. باقي البرنامج بيستخدم [[file.pages]] من غير ما يسأل «ممكن تكون مش موجودة؟».

### ليه مش قيمة افتراضية وخلاص؟

للحقول البسيطة كفاية، بس فيها فخ:

~~~js
const read = text => ({ theme: "light", gridSize: 10, ...JSON.parse(text) });
console.log(read('{"name":"trip"}'));
console.log(read('{"name":"trip","gridSize":null}'));
const careful = text => { const f = JSON.parse(text); return { ...f, theme: f.theme ?? "light", gridSize: f.gridSize ?? 10 }; };
console.log(careful('{"name":"trip","gridSize":null}'));
~~~

~~~text الناتج
{ theme: 'light', gridSize: 10, name: 'trip' }
{ theme: 'light', gridSize: null, name: 'trip' }
{ name: 'trip', gridSize: 10, theme: 'light' }
~~~

الـ spread بيملى الحقل **الغايب** بس. لو الملف فيه [[null]]، الـ [[null]] بتكسب. و [[??]] بتغطي الحالتين. والقيمة الافتراضية متعرفش تنقل حقل من مكان لمكان، وده شغل الترقية.

---

## ٢. ملف محفوظ من كل إصدار

أهم اختبار في الموضوع ده مش محتاج كود كتير: احتفظ بملف **حقيقي** كتبه كل إصدار، ومتعدّلوش أبدًا.

~~~js
import { CURRENT, upgrades, openFile, saveFile } from "./format-lib.mjs";
import test from "node:test";
import assert from "node:assert/strict";
const samples = {
  1: '{"name":"trip","notes":["tickets","hotel"]}',
  2: '{"version":2,"name":"trip","theme":"dark","notes":["tickets","hotel"]}',
  3: '{"version":3,"name":"trip","theme":"dark","pages":[{"title":"Page 1","notes":["tickets","hotel"]}]}',
};
for (let v = 1; v <= CURRENT; v++)
  test("a version " + v + " file opens with its notes, and a second save changes nothing", () => {
    const file = openFile(samples[v]);
    assert.deepEqual(file.pages[0].notes, ["tickets", "hotel"]);
    assert.equal(saveFile(openFile(saveFile(file))), saveFile(file));
  });
test("every old version has an upgrade step", () => {
  for (let v = 1; v < CURRENT; v++) assert.equal(typeof upgrades[v], "function");
});
test("a newer file is refused with a clear message", () => {
  assert.throws(() => openFile('{"version":4}'), /newer version \(4\)/);
});
~~~

~~~text الناتج
✔ a version 1 file opens with its notes, and a second save changes nothing (5.2838ms)
✔ a version 2 file opens with its notes, and a second save changes nothing (0.4031ms)
✔ a version 3 file opens with its notes, and a second save changes nothing (1.5526ms)
✔ every old version has an upgrade step (0.5137ms)
✔ a newer file is refused with a clear message (1.0585ms)
~~~

- «الحفظ التاني مبيغيّرش حاجة» بتمسك ترقية بتشتغل كل مرة (مثلًا بتلف الملاحظات في صفحة جوه صفحة).
- «كل إصدار ليه ترقية» بيقع أول ما حد يرفع [[CURRENT]] وينسى الدالة.
- لو النماذج دي كتبتها بإيدك من الذاكرة، ممكن تكون غلط زي الكود. خدها من نسخة البرنامج القديمة نفسها.

---

## ٣. حالة: الحفظ رمى صور الصفحات التانية

بعد ما الصفحات اتضافت، المستخدمين قالوا: «صور الصفحة التانية بتختفي بعد الحفظ». كود الحفظ بينضّف الصور اللي محدش بيستخدمها، وكان مكتوب لما كان فيه صفحة واحدة:

~~~js
const project = {
  pictures: { a: "cat.png", b: "dog.png", c: "old.png" },
  current: { title: "Page 1", uses: ["a"] },
  others: [{ title: "Page 2", uses: ["b"] }],
};
function pack(project, pages) {
  const used = new Set(pages.flatMap(page => page.uses));
  return Object.keys(project.pictures).filter(id => used.has(id));
}
const allPages = p => [p.current, ...p.others];
const broken = kept => allPages(project).filter(page => page.uses.some(id => !kept.includes(id))).map(page => page.title);
for (const [name, pages] of [["current page only", [project.current]], ["all pages", allPages(project)]]) {
  const kept = pack(project, pages);
  console.log(name.padEnd(18), "saved", kept.join(","), "| pages with a missing picture:", broken(kept).join(", ") || "none");
}
~~~

~~~text الناتج
current page only  saved a | pages with a missing picture: Page 2
all pages          saved a,b | pages with a missing picture: none
~~~

كود التنضيف سليم، بس افتراضه «الصفحة الحالية = كل الصفحات» بطل يبقى صح. لما تضيف مفهوم جديد لشكل قديم، اعمل قايمة بكل اللي بيقرا البيانات واسأل كل واحد: الحفظ، والتصدير، والبحث، والعدّ، والتنضيف، والنسخ. واختبار لكل واحد.

---

## ٤. الأرقام لما ملف يدخل في ملف

مستخدم عمل مكتبة عناصر في ملف، وعايز يضيفها لمشروعه. كل ملف بيرقّم من ١:

~~~js
const mine = [{ id: 1, name: "desk", parent: null }, { id: 2, name: "lamp", parent: 1 }];
const library = [{ id: 1, name: "robot", parent: null }, { id: 2, name: "arm", parent: 1 }, { id: 3, name: "hand", parent: 2 }];
const tree = list => list.map(x => x.name + "<" + (list.find(y => y.id === x.parent)?.name ?? "-")).join(" ");
const importInto = (target, incoming) => {
  let next = Math.max(0, ...target.map(x => x.id)) + 1;
  const newId = new Map(incoming.map(x => [x.id, next++]));
  return [...target, ...incoming.map(x => ({ ...x, id: newId.get(x.id), parent: newId.get(x.parent) ?? null }))];
};
console.log("ids kept:    ", tree([...mine, ...library]));
console.log("ids remapped:", tree(importInto(mine, library)));
~~~

~~~text الناتج
ids kept:     desk<- lamp<desk robot<- arm<desk hand<lamp
ids remapped: desk<- lamp<desk robot<- arm<robot hand<arm
~~~

من غير ترقيم جديد، «hand» أبوها رقم ٢، ورقم ٢ في المشروع هو اللمبة. فالإيد اتركبت على اللمبة. الإصلاح خريطة [[قديم ← جديد]] لكل اللي داخل، وبعدين **كل** حقل فيه رقم (هنا [[parent]]) يعدّي على الخريطة. والبديل: أرقام عشوائية طويلة ([[crypto.randomUUID()]]) من الأول، فالتصادم مش وارد إلا لو نفس الملف دخل مرتين.

---

## ٥. الكتابة نفسها

النور قطع في نص الحفظ. نقلّدها بكتابة أول ١٢ حرف بس:

~~~js
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "format-"));
const file = path.join(dir, "trip.json"), good = JSON.stringify({ version: 3, name: "trip" });
const tryRead = () => { try { return "opens: " + JSON.parse(fs.readFileSync(file, "utf8")).name; } catch (e) { return e.name + ": " + e.message; } };

fs.writeFileSync(file, good);
const fd = fs.openSync(file, "w");
fs.writeSync(fd, good.slice(0, 12));
fs.closeSync(fd);
console.log("power cut while writing the file itself ->", tryRead());

fs.writeFileSync(file, good);
fs.writeFileSync(file + ".tmp", good.slice(0, 12));
console.log("power cut while writing the .tmp file   ->", tryRead());

fs.writeFileSync(file + ".tmp", JSON.stringify({ version: 3, name: "trip 2" }));
fs.renameSync(file + ".tmp", file);
console.log("written, then renamed                   ->", tryRead(), "|", fs.readdirSync(dir).join(" "));
fs.rmSync(dir, { recursive: true });
~~~

~~~text الناتج
power cut while writing the file itself -> SyntaxError: Expected ',' or '}' after property value in JSON at position 12 (line 1 column 13)
power cut while writing the .tmp file   -> opens: trip
written, then renamed                   -> opens: trip 2 | trip.json
~~~

- الكتابة على الملف نفسه بتفضّيه الأول. لو وقفت في النص، القديم راح والجديد ناقص.
- الكتابة في ملف جنبه، وبعدين [[rename]]: لحد لحظة تغيير الاسم الملف القديم سليم كامل. وتغيير الاسم خطوة واحدة على نفس القرص، يا حصل يا محصلش.
- وللملفات المهمة جدًا نادي [[fsync]] على ملف الـ [[.tmp]] قبل تغيير الاسم: نظام التشغيل ممكن يأخّر الكتابة الفعلية على القرص، فقطع نور حقيقي في اللحظة دي ممكن يسيب اسم جديد على محتوى لسه ماتكتبش. التجربة هنا بتقلّد كتابة ناقصة، مش بتأخير القرص.

---

## ٦. الحفظ الجزئي: من غير ما تغيّر الصيغة

الملف كبر، والحفظ بقى بطيء عشان بنضغط كل الصفحات كل مرة. لو كل تعديل بيعمل object جديد، الصفحة اللي لسه هي هي نقدر نعيد استخدام بايتاتها المضغوطة:

~~~js
import { deflateRawSync } from "node:zlib";
let packed = 0;
const ready = new WeakMap();
const pack = page => { packed++; return deflateRawSync(JSON.stringify(page)); };
function save(pages, reuse) {
  return pages.map(page => {
    if (reuse && ready.has(page)) return ready.get(page);
    const bytes = pack(page);
    ready.set(page, bytes);
    return bytes;
  });
}
const pages = Array.from({ length: 300 }, (_, i) => ({ title: "Page " + i, cells: Array.from({ length: 3000 }, (_, k) => (i * k) % 251) }));
const time = run => { packed = 0; const start = performance.now(), out = run(); return { out, text: packed + " pages packed, " + (performance.now() - start).toFixed(0) + " ms" }; };
console.log("first save:  ", time(() => save(pages, true)).text);
const edited = pages.with(5, { ...pages[5], title: "Changed" });
const everything = time(() => save(edited, false)), changedOnly = time(() => { ready.delete(edited[5]); return save(edited, true); });
console.log("everything:  ", everything.text);
console.log("changed only:", changedOnly.text);
console.log("same bytes:  ", Buffer.compare(Buffer.concat(everything.out), Buffer.concat(changedOnly.out)) === 0);
~~~

~~~text الناتج (Node 24 على ويندوز، الوقت بيختلف من جهاز لجهاز)
first save:   300 pages packed, 90 ms
everything:   300 pages packed, 134 ms
changed only: 1 pages packed, 1 ms
same bytes:   true
~~~

الملف طلع **نفس البايتات**، فالصيغة متغيّرتش والبرامج القديمة لسه بتفتحه. والسطر الأخير هو الاختبار الأهم من السرعة: المتغيّر اتحفظ بمحتواه الجديد فعلًا.

---

## الخلاصة

| الحالة | اعمل |
|---|---|
| حقل جديد ممكن يغيب | [[??]] بقيمة تساوي السلوك القديم |
| شكل اتغيّر | ارفع [[version]] وضيف ترقية واحدة |
| ملف أجدد | ارفض برسالة فيها الرقمين |
| اختبار | ملف حقيقي من كل إصدار، ورايح جاي |
| مفهوم جديد | راجع كل اللي بيقرا البيانات |
| استيراد | خريطة أرقام قديم لجديد |
| كتابة | ملف [[.tmp]] وبعدين [[rename]] |`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[openFile]] بتاعة المثال على أربع نصوص: ملف من غير [[version]]، وملف إصداره ٢، وملف إصداره [[3.5]]، ونص مقطوع. كل واحد هيرجّع إيه أو هيرمي إيه؟`, done: R`توقعت الأربعة، وعرفت الفرق بين رسالة «أجدد» ورسالة «ملف بايظ».`, sol: R`~~~js
import { openFile } from "./format-lib.mjs";
for (const text of ['{"name":"a","notes":[]}', '{"version":2,"name":"b","theme":"dark","notes":["x"]}', '{"version":3.5,"name":"c"}', '{"name":"d"'])
  try { console.log(JSON.stringify(openFile(text))); } catch (error) { console.log(error.name + ":", error.message); }
~~~

~~~text الناتج
{"name":"a","version":3,"theme":"light","pages":[{"title":"Page 1","notes":[]}]}
{"version":3,"name":"b","theme":"dark","pages":[{"title":"Page 1","notes":["x"]}]}
Error: this file is from a newer version (3.5), this program reads up to 3
SyntaxError: Expected ',' or '}' after property value in JSON at position 11 (line 1 column 12)
~~~

[[3.5 > 3]] فاترفض، وده كويس. بس لو حد كتب [[1.5]]، الـ [[while]] هتدوّر على [[upgrades[1.5]]] وتقع برسالة مش مفهومة. فخلي الإصدارات أعداد صحيحة، ولو الملفات بتيجي من برّه افحص [[Number.isInteger(file.version)]] الأول.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** إعدادات بتتحفظ في [[settings.json]]: [[readSettings]] بتتعامل مع ملف مش موجود، وملف قديم ناقص حقول، وملف مقطوع. في الحالة الأخيرة متمسحش الملف: سيبه باسم تاني وقول للمستخدم.`, done: R`التلات حالات رجّعوا إعدادات كاملة، والملف البايظ لسه موجود بـ [[.broken]].`, sol: R`~~~js
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
function readSettings(file, defaults) {
  let text;
  try { text = fs.readFileSync(file, "utf8"); }
  catch (error) { if (error.code === "ENOENT") return { ...defaults }; throw error; }
  try { return { ...defaults, ...JSON.parse(text) }; }
  catch {
    const kept = file + ".broken";
    fs.renameSync(file, kept);
    console.log("could not read the settings, the old file is kept as", path.basename(kept));
    return { ...defaults };
  }
}
function writeSettings(file, settings) {
  fs.writeFileSync(file + ".tmp", JSON.stringify(settings, null, 2));
  fs.renameSync(file + ".tmp", file);
}
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "settings-")), file = path.join(dir, "settings.json");
const defaults = { theme: "light", size: 16 };
console.log("no file:    ", readSettings(file, defaults));
writeSettings(file, { theme: "dark" });
console.log("older file: ", readSettings(file, defaults));
fs.writeFileSync(file, '{"theme":"da');
console.log("broken file:", readSettings(file, defaults));
console.log(fs.readdirSync(dir).join(" "));
fs.rmSync(dir, { recursive: true });
~~~

~~~text الناتج
no file:     { theme: 'light', size: 16 }
older file:  { theme: 'dark', size: 16 }
could not read the settings, the old file is kept as settings.json.broken
broken file: { theme: 'light', size: 16 }
settings.json.broken
~~~

[[ENOENT]] بس هو اللي بيتعامل كـ «مفيش ملف». أي error تاني (صلاحيات مثلًا) بيترمي لفوق: لو رجّعنا الافتراضي، أول حفظ هيمسح إعدادات المستخدم. وملف [[.broken]] ممكن يكون فيه شغل يتنقذ بالإيد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** ترقية من ٢ لـ ٣ مكتوبة كده: [[2: file => { file.pages = [{ title: "Page 1", notes: file.notes }]; file.version = 3; return file; }]]. الناتج فيه حاجة زيادة، والدالة فيها خطر تاني. إيه هم؟`, done: R`شلت الحقل المكرر، والدالة بقت مبتعدّلش اللي داخلها.`, sol: R`~~~js
const bad = file => { file.pages = [{ title: "Page 1", notes: file.notes }]; file.version = 3; return file; };
const good = ({ notes, ...file }) => ({ ...file, version: 3, pages: [{ title: "Page 1", notes }] });
for (const [name, upgrade] of [["bad ", bad], ["good", good]]) {
  const before = { version: 2, name: "trip", notes: ["tickets"] };
  const after = upgrade(before);
  console.log(name, JSON.stringify(after), "| the input is still version", before.version);
}
~~~

~~~text الناتج
bad  {"version":3,"name":"trip","notes":["tickets"],"pages":[{"title":"Page 1","notes":["tickets"]}]} | the input is still version 3
good {"version":3,"name":"trip","pages":[{"title":"Page 1","notes":["tickets"]}]} | the input is still version 2
~~~

١. [[notes]] فضلت فوق وجوه الصفحة. بعد شهر حد هيعدّل واحدة ويقرا التانية، وتبقى نسختين مختلفتين من نفس المعلومة.
٢. بتعدّل الـ object اللي داخلها، فلو الترقية وقعت في النص، أو كان فيه نسخة منه في مكان تاني (للمقارنة أو للـ undo)، اتغيّرت هي كمان. النسخة اللي بترجّع object جديد أأمن وأقصر.` },
            { lvl: 'تحدي', t: R`**اشرحها:** مديرك بيسأل: «ليه البرنامج القديم ميفتحش الملفات الجديدة ويطنّش اللي مش فاهمه؟ المتصفحات بتعمل كده مع HTML». رد في ٤ سطور، وقول إمتى كلامه يبقى صح.`, done: R`الرد فيه الفرق بين «يعرض» و «يحفظ»، وحل وسط.`, sol: R`إجابة نموذجية:

«المتصفح بيعرض الصفحة ومبيحفظهاش فوق الأصل، فاللي مش فاهمه مش بيضيع. برنامجنا بيفتح ويعدّل ويحفظ، ولو طنّش حقل، الحفظ هيمسحه. ممكن نعمل حل وسط: الأجدد يتفتح **للقراية بس**، والحفظ يبقى باسم جديد. أو نقسم الرقم اتنين زي [[3.1]]: الرقم الأول لتغيير بيكسر القديم فيترفض، والتاني لإضافة، والبرنامج يحتفظ بالحقول اللي مش عارفها ويرجّعها زي ما هي عند الحفظ. وده لازم اختبار، لأن أي مكان بيبني object جديد بإيده هينساها.»` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const CURRENT = 3;
const upgrades = {
  1: file => ({ ...file, version: 2, theme: "light" }),
  2: ({ notes, ...file }) => ({ ...file, version: 3, pages: [{ title: "Page 1", notes }] }),
};

function openFile(text) {
  let file = JSON.parse(text);
  file.version ??= 1;
  if (file.version > CURRENT)
    throw new Error("this file is from a newer version (" + file.version + "), this program reads up to " + CURRENT);
  while (file.version < CURRENT) file = upgrades[file.version](file);
  return file;
}
const saveFile = file => JSON.stringify({ ...file, version: CURRENT });

const old = '{"name":"trip","notes":["tickets","hotel"]}';
console.log(JSON.stringify(openFile(old)));
console.log("round trip:", saveFile(openFile(saveFile(openFile(old)))) === saveFile(openFile(old)));
try { openFile('{"version":9,"name":"x"}'); } catch (error) { console.log(error.message); }`,
              expect: [R`"pages":[{"title":"Page 1","notes":["tickets","hotel"]}]`, R`round trip: true`, R`from a newer version (9)`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const mine = [{ id: 1, name: "desk", parent: null }, { id: 2, name: "lamp", parent: 1 }];
const library = [{ id: 1, name: "robot", parent: null }, { id: 2, name: "arm", parent: 1 }, { id: 3, name: "hand", parent: 2 }];
const tree = list => list.map(x => x.name + "<" + (list.find(y => y.id === x.parent)?.name ?? "-")).join(" ");
const importInto = (target, incoming) => {
  let next = Math.max(0, ...target.map(x => x.id)) + 1;
  const newId = new Map(incoming.map(x => [x.id, next++]));
  return [...target, ...incoming.map(x => ({ ...x, id: newId.get(x.id), parent: newId.get(x.parent) ?? null }))];
};
console.log("ids kept:    ", tree([...mine, ...library]));
console.log("ids remapped:", tree(importInto(mine, library)));`,
              expect: [R`ids remapped: desk<- lamp<desk robot<- arm<robot hand<arm`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "format-"));
const file = path.join(dir, "trip.json"), good = JSON.stringify({ version: 3, name: "trip" });
const tryRead = () => { try { return "opens: " + JSON.parse(fs.readFileSync(file, "utf8")).name; } catch (e) { return e.name + ": " + e.message; } };

fs.writeFileSync(file, good);
const fd = fs.openSync(file, "w");
fs.writeSync(fd, good.slice(0, 12));
fs.closeSync(fd);
console.log("power cut while writing the file itself ->", tryRead());

fs.writeFileSync(file, good);
fs.writeFileSync(file + ".tmp", good.slice(0, 12));
console.log("power cut while writing the .tmp file   ->", tryRead());

fs.writeFileSync(file + ".tmp", JSON.stringify({ version: 3, name: "trip 2" }));
fs.renameSync(file + ".tmp", file);
console.log("written, then renamed                   ->", tryRead(), "|", fs.readdirSync(dir).join(" "));
fs.rmSync(dir, { recursive: true });`,
              expect: [R`power cut while writing the .tmp file   -> opens: trip`] },
          ],
        },
      ]
    },
]);
