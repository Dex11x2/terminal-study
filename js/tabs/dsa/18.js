// تكملة تاب dsa: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/dsa/01.js (شرح حقول الدرس في أوله)
MORE("dsa", [
    {
      t: "الحركة والإحداثيات",
      l: 3,
      n: "easing و lerp، والتنصيف على دالة متزايدة، والتحويل بين الإحداثيات المحلية والعالمية، وتنعيم القراءات من غير تأخير",
      projects: [
        { lvl: 'صغير', t: R`«باقي دقيقة و ٢٠ ثانية» من غير رقص`, what: R`[[createEta(total, halfLife)]] بترجّع دالة: اديها اللي نزل لحد دلوقتي والوقت من آخر تحديث، تديك الوقت الباقي بسرعة متنعّمة. من درس «تنعيم القراءات».`, done: R`الوقت الباقي بيتغيّر بهدوء رغم إن السرعة بترقص، والثانية اللي منزلش فيها حاجة مبتطلعش [[Infinity]] ولا [[NaN]]، والناتج واحد سواء بتحدّث ٤ مرات في الثانية أو كل ثانيتين.`, sol: R`**هتشوف إيه:** تنزيل ٦٠٠ ميجا بسرعة بتتغيّر كل ثانية. عمود محسوب من آخر ثانية بس وبينط من نص دقيقة لعشر دقايق، وعمود متنعّم ماشي بالراحة.

~~~js eta.mjs
function createEta(total, halfLife = 3) {
  let speed = null, previous = 0;
  return (done, dt) => {
    const now = (done - previous) / dt;
    previous = done;
    speed = speed === null ? now : speed + (1 - 0.5 ** (dt / halfLife)) * (now - speed);
    return { now, speed, left: speed > 0 ? (total - done) / speed : Infinity };
  };
}
const text = seconds => (seconds === Infinity ? "--:--" : Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0"));

const total = 600, eta = createEta(total);
const chunks = [10, 14, 6, 12, 1, 13, 9, 0, 11, 15, 8, 10];
let done = 0;
console.log("second  MB   from the last second   smoothed");
chunks.forEach((mb, i) => {
  done += mb;
  const { now, left } = eta(done, 1);
  const jumpy = now > 0 ? (total - done) / now : Infinity;
  console.log(String(i + 1).padStart(6), String(done).padStart(4), text(jumpy).padStart(14), text(left).padStart(16));
});

const often = createEta(total), seldom = createEta(total);
let a, b;
for (let i = 1; i <= 40; i++) a = often(i * 2.5, 0.25);
for (let i = 1; i <= 5; i++) b = seldom(i * 20, 2);
console.log("same steady download, reported 4 times a second:", text(a.left), "| every 2 seconds:", text(b.left));
~~~

~~~text الناتج: node eta.mjs
second  MB   from the last second   smoothed
     1   10           0:59             0:59
     2   24           0:41             0:53
     3   30           1:35             0:57
     4   42           0:46             0:54
     5   43           9:17             1:06
     6   56           0:41             0:58
     7   65           0:59             0:57
     8   65          --:--             1:12
     9   76           0:47             1:04
    10   91           0:33             0:53
    11   99           1:02             0:54
    12  109           0:49             0:52
same steady download, reported 4 times a second: 0:50 | every 2 seconds: 0:50
~~~

**كل حتة بتعمل إيه:**

- بننعّم **السرعة** مش الوقت الباقي. الوقت الباقي قسمة على السرعة، فلو السرعة صفر بيبقى مالانهاية، ومالانهاية واحدة جوه المتوسط بتبوّظه للأبد.
- [[halfLife = 3]]: «تأثير القراية بيقل للنص كل ٣ ثواني». أسهل في الشرح من [[alpha]]، ومربوط بالوقت.
- [[1 - 0.5 ** (dt / halfLife)]]: نفس فكرة [[1 - Math.exp(-6 * dt)]] في الدرس، بس الأساس نص. لو عدّى [[dt]] = ٣ ثواني، الناتج 0.5: نص من القديم ونص من الجديد.
- [[speed > 0 ? ... : Infinity]] و [[text]] بتكتبها [[--:--]]: لو التنزيل لسه مبدأش مفيش تخمين نعرضه.

**الغلطة المشهورة:** [[speed = speed * 0.7 + now * 0.3]] من غير [[dt]]. بتشتغل عندك، وأول ما المتصفح يبعت التحديثات أسرع (نت أسرع) التنعيم بيختفي. آخر سطر في الناتج هو اختبار الحالة دي.` },
        { lvl: 'صغير', t: R`أكبر عدد سطور يدخل في الرسالة`, what: R`خدمة لوج بتقبل رسالة لحد ٨ كيلو **بعد الضغط**. اكتب [[split(lines, limit)]] بتقسّم اللوج لأقل عدد رسايل، وكل واحدة فيها أكبر عدد سطور يدخل. الحجم بعد [[gzip]] مبيتحسبش بمعادلة، لازم تضغط فعلًا. من درس «التنصيف».`, done: R`كل الرسايل تحت الحد، والسطور كلها موجودة بترتيبها، وعدد مرات الضغط عشرات مش آلاف، والسطر اللي لوحده أكبر من الحد بيطلّع رسالة واضحة بدل loop للأبد.`, sol: R`**هتشوف إيه:** ٥٠٠٠ سطر اتقسموا على رسايل كلها لازقة في الحد، وعدد مرات القياس، وإثبات إن مفيش سطر ضاع.

~~~js fit-lines.mjs
import { gzipSync } from "node:zlib";
let measured = 0;
const sizeOf = lines => { measured++; return gzipSync(lines.join("\n")).length; };

function largestCount(lines, limit) {
  let low = 0, high = lines.length;
  if (sizeOf(lines) <= limit) return high;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (sizeOf(lines.slice(0, middle)) <= limit) low = middle;
    else high = middle - 1;
  }
  return low;
}
function split(lines, limit) {
  const parts = [];
  for (let from = 0; from < lines.length;) {
    const count = largestCount(lines.slice(from), limit);
    if (count === 0) throw new Error("line " + (from + 1) + " alone is over " + limit + " bytes");
    parts.push(lines.slice(from, from + count));
    from += count;
  }
  return parts;
}
let seed = 8;
const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
const log = Array.from({ length: 5000 }, (_, i) => "2027-03-01T10:" + String(Math.floor(i / 60) % 60).padStart(2, "0") + ":" + String(i % 60).padStart(2, "0") + "Z order " + (1000 + random(9000)) + " took " + random(900) + " ms");

const limit = 8192, parts = split(log, limit), calls = measured;
console.log(parts.length, "messages,", calls, "measurements for", log.length, "lines");
console.log("bytes:", parts.map(p => sizeOf(p)).join(" "));
console.log("nothing lost:", parts.flat().join("\n") === log.join("\n"));
console.log("one more line in the first message:", sizeOf(log.slice(0, parts[0].length + 1)), "bytes");
try { split(["short", "x" + Array.from({ length: 200 }, () => random(10)).join("")], 60); } catch (error) { console.log(error.message); }
~~~

~~~text الناتج: node fit-lines.mjs
6 messages, 62 measurements for 5000 lines
bytes: 8189 8187 8189 8188 8188 883
nothing lost: true
one more line in the first message: 8197 bytes
line 2 alone is over 60 bytes
~~~

**كل حتة بتعمل إيه:**

- [[largestCount]]: تنصيف على **عدد السطور**. كل ما العدد يزيد الحجم بيزيد، فلو النص دخل نجرّب أكتر، ولو مدخلش نجرّب أقل.
- [[Math.ceil]] في النص و [[high = middle - 1]]: زي تمرين حجم الخط في الدرس. من غيرهم الـ loop بتعلّق لما يفضل رقمين ورا بعض.
- أول سطر في الدالة بيجرّب الكل: آخر رسالة بتدخل كاملة من أول قياس.
- [[count === 0]]: سطر واحد أكبر من الحد. من غير الفحص ده [[from]] مش هتزيد والـ [[for]] هتلف للأبد.

**الحد اللي لازم تعرفه:** «سطر زيادة = حجم أكبر» مع gzip صح تقريبًا، مش قانون: سطر متكرر ممكن يزوّد byte أو صفر. فالنتيجة دايمًا **تحت الحد** (لأننا مبنقبلش غير حجم اتقاس)، بس في حالة نادرة ممكن كان فيه مكان لسطر زيادة. لو ده مهم عندك، جرّب سطرين تلاتة بعد الناتج.` },
        { lvl: 'متوسط', t: R`من دالة JavaScript لـ easing في CSS`, what: R`أداة ترمنال بتاخد اسم دالة (ارتداد أو زنبرك) وبتطبع [[linear(...)]] جاهزة تتحط في CSS، بأقل عدد نقط يخلي الفرق عن الدالة الأصلية أقل من رقم انت بتحدده. من دروس «lerp و easing» و «التنصيف».`, done: R`الكورة بترتد في المتصفح من غير أي JavaScript بيحرّكها، والأداة بتطبع أكبر فرق عن الدالة الأصلية وهو أقل من اللي طلبته، والاسم الغلط بيطبع طريقة الاستخدام بكود خروج 2.`, sol: R`**هتشوف إيه:** كورة بتقع وترتد تلات مرات، والحركة كلها CSS. ارتداد زي ده [[cubic-bezier]] واحد ميقدرش عليه.

~~~live 300 demo.html الكورة
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<title>الكورة</title>
<style>
  :root { --bounce: linear(0, 0.015 4.5%, 0.061 9%, 0.14 13.6%, 0.248 18.1%, 0.386 22.6%, 0.555 27.1%, 0.75 31.5%, 0.999 36.4%, 0.891 40.9%, 0.812 45.5%, 0.766 50%, 0.75 54.6%, 0.766 59.1%, 0.812 63.6%, 0.889 68.1%, 0.999 72.7%, 0.953 77.3%, 0.938 81.8%, 0.953 86.3%, 1 90.9%, 0.984 95.5%, 1) }
  body { font: 16px system-ui, sans-serif; margin: 16px }
  #yard { height: 190px; border-bottom: 4px solid #334155; margin-top: 12px }
  #ball { width: 44px; height: 44px; margin: auto; border-radius: 50%; background: #e11d48 }
  #ball.drop { animation: drop 1.2s var(--bounce) both }
  @keyframes drop { from { transform: translateY(0) } to { transform: translateY(146px) } }
  @media (prefers-reduced-motion: reduce) { #ball.drop { animation-duration: 1ms } }
</style>
<button id="go">نزّل الكورة</button>
<div id="yard"><div id="ball"></div></div>
<script>
go.onclick = () => { ball.classList.remove('drop'); void ball.offsetWidth; ball.classList.add('drop'); };
</script>
</html>
~~~

الأرقام اللي جوه [[linear()]] طالعة من الأداة دي:

~~~js make-easing.mjs
const shapes = {
  bounce(t) {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
  spring: t => (t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(14 * t) * (1 - t)),
};
export function pointsFor(e, tolerance) {
  const steps = 1000, value = i => e(i / steps), keep = new Set([0, steps]);
  (function split(a, b) {
    let worst = tolerance, at = -1;
    for (let i = a + 1; i < b; i++) {
      const straight = value(a) + ((value(b) - value(a)) * (i - a)) / (b - a);
      const miss = Math.abs(value(i) - straight);
      if (miss > worst) { worst = miss; at = i; }
    }
    if (at < 0) return;
    keep.add(at);
    split(a, at);
    split(at, b);
  })(0, steps);
  return [...keep].sort((a, b) => a - b).map(i => ({ x: i / steps, y: value(i) }));
}
export function readAt(points, x) {
  const next = Math.max(1, points.findIndex(p => p.x >= x)), a = points[next - 1], b = points[next];
  return a.y + ((b.y - a.y) * (x - a.x)) / (b.x - a.x);
}
export { shapes };
if (process.argv[1].endsWith("make-easing.mjs")) {
  const [name, text = "0.01"] = process.argv.slice(2), tolerance = Number(text);
  if (!shapes[name] || !(tolerance > 0)) {
    console.error("usage: node make-easing.mjs " + Object.keys(shapes).join("|") + " [tolerance, like 0.01]");
    process.exit(2);
  }
  const points = pointsFor(shapes[name], tolerance);
  const round = v => String(Number(v.toFixed(3)));
  const list = points.map((p, i) => round(p.y) + (i === 0 || i === points.length - 1 ? "" : " " + round(p.x * 100) + "%"));
  let worst = 0;
  for (let i = 0; i <= 1000; i++) worst = Math.max(worst, Math.abs(readAt(points, i / 1000) - shapes[name](i / 1000)));
  console.log("/* " + points.length + " points, never more than " + worst.toFixed(4) + " away */");
  console.log(":root { --" + name + ": linear(" + list.join(", ") + "); }");
}
~~~

~~~text الناتج: node make-easing.mjs bounce
/* 23 points, never more than 0.0040 away */
:root { --bounce: linear(0, 0.015 4.5%, 0.061 9%, 0.14 13.6%, 0.248 18.1%, 0.386 22.6%, 0.555 27.1%, 0.75 31.5%, 0.999 36.4%, 0.891 40.9%, 0.812 45.5%, 0.766 50%, 0.75 54.6%, 0.766 59.1%, 0.812 63.6%, 0.889 68.1%, 0.999 72.7%, 0.953 77.3%, 0.938 81.8%, 0.953 86.3%, 1 90.9%, 0.984 95.5%, 1); }
~~~

~~~text نفس الدالة بدقة أقل، والزنبرك، واسم غلط
$ node make-easing.mjs bounce 0.05
/* 11 points, never more than 0.0311 away */
:root { --bounce: linear(0, 0.061 9%, 0.248 18.1%, 0.555 27.1%, 0.999 36.4%, 0.812 45.5%, 0.75 54.6%, 0.812 63.6%, 0.999 72.7%, 0.938 81.8%, 1); }
$ node make-easing.mjs spring
/* 15 points, never more than 0.0096 away */
:root { --spring: linear(0, 0.193 2.3%, 0.734 7.8%, 0.952 10.5%, 1.058 12.2%, 1.137 13.9%, 1.193 15.7%, 1.222 17.5%, 1.229 19.4%, 1.213 21.6%, 1.016 32.5%, 0.978 35.8%, 0.959 39.2%, 1.006 60.6%, 1); }
$ node make-easing.mjs jump; echo "exit $?"
usage: node make-easing.mjs bounce|spring [tolerance, like 0.01]
exit 2
~~~

**كل حتة بتعمل إيه:**

- [[linear()]] في CSS مش معناها «سرعة ثابتة»: بتاخد نقط وبتوصّل بينهم بخطوط مستقيمة. كل نقطة قيمة ونسبة وقت، زي [[0.75 31.5%]].
- [[split(a, b)]]: ارسم خط مستقيم بين نقطتين، ودوّر على أبعد مكان الدالة بتبعد فيه عنه. لو البعد أكبر من [[tolerance]]، حط نقطة هناك وكرّر على الناحيتين. فالنقط بتتزاحم عند الانحناءات وبتقل في الأماكن المستقيمة. الطريقة دي معروفة باسم Douglas–Peucker وبتتستخدم في تبسيط الخطوط على الخرايط.
- [[readAt]]: [[lerp]] بين النقطتين اللي حوالين [[x]]، وده نفس اللي المتصفح بيعمله. بنستخدمها نقيس أكبر فرق على ١٠٠١ نقطة، فالرقم في التعليق **متقاس** مش متوقع.
- [[void ball.offsetWidth]] في الصفحة: بتجبر المتصفح يحسب الصفحة بعد شيل الـ class، وإلا الشيل والإضافة بيتلموا في خطوة والحركة مبتعيدش.

**اتقاس في Chrome:** وقّفنا الحركة عند ٥١ لحظة، وأكبر فرق عن الدالة الأصلية 0.0042 من المسافة: 0.0040 من الخطوط المستقيمة، والباقي من تقريب الأرقام لـ ٣ خانات. والكورة بتقف عند ١٤٦ بكسل بالظبط.

**فكّر في التمن:** دقة 0.01 على ارتفاع ١٤٦ بكسل يعني بكسل ونص بالكتير، والعين مش هتشوفه. دقة أعلى = سطر CSS أطول من غير فايدة.` },
        { lvl: 'متوسط', t: R`خريطة بزوم وسحب ودبابيس`, what: R`خريطة قاعات في صفحة: عجلة الماوس بتقرّب **تحت المؤشر**، والسحب بيحرّك، والضغطة بتحط دبوس في مكانها على الخريطة، وزرار «الكل» بيرجّع المنظر. والحساب كله في ملف لوحده بيتختبر في Node. من درس «إحداثيات محلية وعالمية».`, done: R`النقطة اللي تحت الماوس مش بتهرب مع الزوم، والدبوس بيفضل لازق في القاعة بتاعته مهما قرّبت وسحبت، والخريطة مينفعش تختفي برّه الشاشة، و [[node --test]] ناجح.`, sol: R`**هتشوف إيه:** خريطة فيها خمس قاعات. حط دبوس في «المسرح»، وقرّب بالعجلة على «أكل»، وبعدين «الكل»: الدبوس لسه في المسرح.

~~~view 420 خريطة القاعات الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>خريطة المعرض</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
#screen { position: relative; height: 320px; overflow: hidden; direction: ltr; background: #cbd5e1; border-radius: 12px; touch-action: none; cursor: grab }
#page { position: absolute; left: 0; top: 0; transform-origin: 0 0; user-select: none }
</style>
</head>
<body>
<p class="bar"><button id="all">الكل</button> <button id="in">قرّب</button> <button id="out">بعّد</button> <span id="say">عجلة الماوس للزوم، واسحب للتحريك، واضغط لحط دبوس.</span></p>
<div id="screen">
  <svg id="page" width="480" height="300" viewBox="0 0 480 300" aria-label="خريطة قاعات">
    <rect width="480" height="300" fill="#fff" stroke="#334155" stroke-width="3"/>
    <g fill="#e2e8f0" stroke="#64748b">
      <rect x="20" y="20" width="130" height="110"/><rect x="170" y="20" width="180" height="70"/>
      <rect x="370" y="20" width="90" height="160"/><rect x="20" y="160" width="210" height="120"/><rect x="260" y="200" width="200" height="80"/>
    </g>
    <g font-size="16" fill="#0f172a" text-anchor="middle"><text x="85" y="80">كتب</text><text x="260" y="60">ألعاب</text><text x="415" y="105">أكل</text><text x="125" y="225">المسرح</text><text x="360" y="245">الدخول</text></g>
    <g id="pins" fill="#e11d48"></g>
  </svg>
</div>
<script>
// view = { x, y, zoom }: a page point p is drawn on the screen at p * zoom + (x, y)
const LIMITS = { min: 0.25, max: 8 };
const toPage = (view, p) => ({ x: (p.x - view.x) / view.zoom, y: (p.y - view.y) / view.zoom });
const toScreen = (view, p) => ({ x: p.x * view.zoom + view.x, y: p.y * view.zoom + view.y });
function zoomAt(view, mouse, factor) {
  const zoom = Math.min(LIMITS.max, Math.max(LIMITS.min, view.zoom * factor));
  const page = toPage(view, mouse);
  return { zoom, x: mouse.x - page.x * zoom, y: mouse.y - page.y * zoom };
}
function fit(page, screen, margin = 16) {
  const zoom = Math.min((screen.width - 2 * margin) / page.width, (screen.height - 2 * margin) / page.height);
  return { zoom, x: (screen.width - page.width * zoom) / 2, y: (screen.height - page.height * zoom) / 2 };
}
function keepVisible(view, page, screen, least = 60) {
  const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
  return {
    zoom: view.zoom,
    x: clamp(view.x, least - page.width * view.zoom, screen.width - least),
    y: clamp(view.y, least - page.height * view.zoom, screen.height - least),
  };
}
if (typeof module !== "undefined") module.exports = { toPage, toScreen, zoomAt, fit, keepVisible, LIMITS };
</script>
<script>
const box = document.getElementById("screen"), page = document.getElementById("page"), pins = document.getElementById("pins"), say = document.getElementById("say");
const PAGE = { width: 480, height: 300 };
let view, drag = null;
const size = () => ({ width: box.clientWidth, height: box.clientHeight });
function show(next) {
  view = keepVisible(next, PAGE, size());
  page.style.transform = "translate(" + view.x + "px, " + view.y + "px) scale(" + view.zoom + ")";
}
const mouseIn = e => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
const middle = () => ({ x: box.clientWidth / 2, y: box.clientHeight / 2 });

box.addEventListener("wheel", e => {
  e.preventDefault();
  show(zoomAt(view, mouseIn(e), Math.exp(-e.deltaY * 0.0015)));
}, { passive: false });
box.addEventListener("pointerdown", e => { box.setPointerCapture(e.pointerId); drag = { from: mouseIn(e), view, moved: false }; });
box.addEventListener("pointermove", e => {
  if (!drag) return;
  const p = mouseIn(e), dx = p.x - drag.from.x, dy = p.y - drag.from.y;
  if (Math.hypot(dx, dy) > 4) drag.moved = true;
  if (drag.moved) show({ ...drag.view, x: drag.view.x + dx, y: drag.view.y + dy });
});
box.addEventListener("pointerup", e => {
  if (drag && !drag.moved) {
    const p = toPage(view, mouseIn(e));
    if (p.x >= 0 && p.y >= 0 && p.x <= PAGE.width && p.y <= PAGE.height) {
      const pin = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      pin.setAttribute("cx", p.x); pin.setAttribute("cy", p.y); pin.setAttribute("r", 6);
      pins.append(pin);
      say.textContent = "دبوس عند (" + Math.round(p.x) + "، " + Math.round(p.y) + ") على الخريطة";
    }
  }
  drag = null;
});
box.addEventListener("pointercancel", () => { drag = null; });
document.getElementById("all").onclick = () => show(fit(PAGE, size()));
document.getElementById("in").onclick = () => show(zoomAt(view, middle(), 1.5));
document.getElementById("out").onclick = () => show(zoomAt(view, middle(), 1 / 1.5));
show(fit(PAGE, size()));
</script>
</body>
</html>
~~~

~~~js view.js
// view = { x, y, zoom }: a page point p is drawn on the screen at p * zoom + (x, y)
const LIMITS = { min: 0.25, max: 8 };
const toPage = (view, p) => ({ x: (p.x - view.x) / view.zoom, y: (p.y - view.y) / view.zoom });
const toScreen = (view, p) => ({ x: p.x * view.zoom + view.x, y: p.y * view.zoom + view.y });
function zoomAt(view, mouse, factor) {
  const zoom = Math.min(LIMITS.max, Math.max(LIMITS.min, view.zoom * factor));
  const page = toPage(view, mouse);
  return { zoom, x: mouse.x - page.x * zoom, y: mouse.y - page.y * zoom };
}
function fit(page, screen, margin = 16) {
  const zoom = Math.min((screen.width - 2 * margin) / page.width, (screen.height - 2 * margin) / page.height);
  return { zoom, x: (screen.width - page.width * zoom) / 2, y: (screen.height - page.height * zoom) / 2 };
}
function keepVisible(view, page, screen, least = 60) {
  const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
  return {
    zoom: view.zoom,
    x: clamp(view.x, least - page.width * view.zoom, screen.width - least),
    y: clamp(view.y, least - page.height * view.zoom, screen.height - least),
  };
}
if (typeof module !== "undefined") module.exports = { toPage, toScreen, zoomAt, fit, keepVisible, LIMITS };
~~~

~~~js view.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { toPage, toScreen, zoomAt, fit, LIMITS } = require("./view.js");
let seed = 6;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1e-6;
test("1000 random zooms: the point under the mouse stays under it", () => {
  let view = { x: 0, y: 0, zoom: 1 };
  for (let i = 0; i < 1000; i++) {
    const mouse = { x: random() * 600, y: random() * 400 }, before = toPage(view, mouse);
    view = zoomAt(view, mouse, 0.5 + random() * 1.5);
    assert.ok(near(toScreen(view, before), mouse), "zoom " + i);
    assert.ok(view.zoom >= LIMITS.min && view.zoom <= LIMITS.max);
  }
});
test("at the limit, more zoom does not move the page", () => {
  const view = { x: 10, y: 20, zoom: LIMITS.max };
  assert.ok(near(zoomAt(view, { x: 300, y: 200 }, 2), view));
});
test("fit centres the whole page", () => {
  const view = fit({ width: 400, height: 100 }, { width: 600, height: 400 });
  assert.ok(near(toScreen(view, { x: 200, y: 50 }), { x: 300, y: 200 }));
});
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>خريطة المعرض</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<p class="bar"><button id="all">الكل</button> <button id="in">قرّب</button> <button id="out">بعّد</button> <span id="say">عجلة الماوس للزوم، واسحب للتحريك، واضغط لحط دبوس.</span></p>
<div id="screen">
  <svg id="page" width="480" height="300" viewBox="0 0 480 300" aria-label="خريطة قاعات">
    <rect width="480" height="300" fill="#fff" stroke="#334155" stroke-width="3"/>
    <g fill="#e2e8f0" stroke="#64748b">
      <rect x="20" y="20" width="130" height="110"/><rect x="170" y="20" width="180" height="70"/>
      <rect x="370" y="20" width="90" height="160"/><rect x="20" y="160" width="210" height="120"/><rect x="260" y="200" width="200" height="80"/>
    </g>
    <g font-size="16" fill="#0f172a" text-anchor="middle"><text x="85" y="80">كتب</text><text x="260" y="60">ألعاب</text><text x="415" y="105">أكل</text><text x="125" y="225">المسرح</text><text x="360" y="245">الدخول</text></g>
    <g id="pins" fill="#e11d48"></g>
  </svg>
</div>
<script src="view.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
#screen { position: relative; height: 320px; overflow: hidden; direction: ltr; background: #cbd5e1; border-radius: 12px; touch-action: none; cursor: grab }
#page { position: absolute; left: 0; top: 0; transform-origin: 0 0; user-select: none }
~~~

~~~js app.js
const box = document.getElementById("screen"), page = document.getElementById("page"), pins = document.getElementById("pins"), say = document.getElementById("say");
const PAGE = { width: 480, height: 300 };
let view, drag = null;
const size = () => ({ width: box.clientWidth, height: box.clientHeight });
function show(next) {
  view = keepVisible(next, PAGE, size());
  page.style.transform = "translate(" + view.x + "px, " + view.y + "px) scale(" + view.zoom + ")";
}
const mouseIn = e => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
const middle = () => ({ x: box.clientWidth / 2, y: box.clientHeight / 2 });

box.addEventListener("wheel", e => {
  e.preventDefault();
  show(zoomAt(view, mouseIn(e), Math.exp(-e.deltaY * 0.0015)));
}, { passive: false });
box.addEventListener("pointerdown", e => { box.setPointerCapture(e.pointerId); drag = { from: mouseIn(e), view, moved: false }; });
box.addEventListener("pointermove", e => {
  if (!drag) return;
  const p = mouseIn(e), dx = p.x - drag.from.x, dy = p.y - drag.from.y;
  if (Math.hypot(dx, dy) > 4) drag.moved = true;
  if (drag.moved) show({ ...drag.view, x: drag.view.x + dx, y: drag.view.y + dy });
});
box.addEventListener("pointerup", e => {
  if (drag && !drag.moved) {
    const p = toPage(view, mouseIn(e));
    if (p.x >= 0 && p.y >= 0 && p.x <= PAGE.width && p.y <= PAGE.height) {
      const pin = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      pin.setAttribute("cx", p.x); pin.setAttribute("cy", p.y); pin.setAttribute("r", 6);
      pins.append(pin);
      say.textContent = "دبوس عند (" + Math.round(p.x) + "، " + Math.round(p.y) + ") على الخريطة";
    }
  }
  drag = null;
});
box.addEventListener("pointercancel", () => { drag = null; });
document.getElementById("all").onclick = () => show(fit(PAGE, size()));
document.getElementById("in").onclick = () => show(zoomAt(view, middle(), 1.5));
document.getElementById("out").onclick = () => show(zoomAt(view, middle(), 1 / 1.5));
show(fit(PAGE, size()));
~~~

~~~text الناتج: node --test view.test.js (شيلنا الأوقات)
✔ 1000 random zooms: the point under the mouse stays under it
✔ at the limit, more zoom does not move the page
✔ fit centres the whole page
ℹ tests 3
ℹ pass 3
ℹ fail 0
~~~

**كل حتة بتعمل إيه:**

- [[view]] تلات أرقام بس: الزوم ومكان ركن الخريطة. كل حاجة على الشاشة بتتحسب منهم، ومفيش متغير تاني فيه «المكان الحالي».
- [[toPage]] و [[toScreen]] عكس بعض. الضغطة بتعدّي على [[toPage]] قبل ما الدبوس يتسجّل، فالدبوس بيتسجّل **بإحداثيات الخريطة** وبيتحرك معاها لوحده.
- [[zoomAt]]: الحد الأقصى بيتطبق على الزوم **قبل** حساب المكان. لو طبّقته بعده، الخريطة هتتزحلق كل ما تلف العجلة وانت واصل للحد، وده اللي الاختبار التاني بيمسكه.
- [[Math.exp(-e.deltaY * 0.0015)]]: لفّة لقدام ولفّة لورا بيلغوا بعض بالظبط، والزوم بيبقى بالنسبة مش بالجمع (القسم ٤ في درس lerp).
- [[transform-origin: 0 0]]: المتصفح بيكبّر من **منتصف** العنصر لو سبته. والحساب بتاعنا مبني على الركن.
- [[moved]] لما السحب يعدّي ٤ بكسل: الإيد بتترعش وهي بتضغط، ومن غير السماحية دي نص الضغطات هتتحسب سحب.
- [[{ passive: false }]]: من غيرها [[preventDefault]] ممكن المتصفح يتجاهلها، فالصفحة كلها تعمل سكرول مع الزوم.

**اتجرّب في Chrome:** ست لفّات عجلة فوق نقطة واحدة، والنقطة فضلت تحت الماوس بفرق صفر بكسل. والدبوس بعد الزوم والسحب لسه في مكانه على الخريطة. وسحبة طويلة أوي لليمين وقفت وفي ٦٠ بكسل من الخريطة لسه باينين.` },
        { lvl: 'كبير', t: R`محرر مشهد: عناصر راكبة على بعض`, what: R`صفحة فيها عربية وصندوق وعلم: تسحب، وتلف، وتكبّر، وتركّب عنصر على عنصر فيمشي معاه، وتفكّه من غير ما يتنطّر. والمشهد كله بيتكتب JSON قدامك. من درس «إحداثيات محلية وعالمية».`, done: R`التركيب والفك مبيحركوش العنصر على الشاشة ولا بكسل، والضغط بيصيب العنصر وهو ملفوف، وتركيب الأب على ابنه بيترفض برسالة، و [[node --test]] ناجح.`, ext: R`زوّد زوم وسحب للصفحة من مشروع الخريطة، وتراجع من درس «undo/redo بالأوامر»، وفتح المشهد من ملف JSON مع رفض أي ملف فيه دايرة أو أب مش موجود.`, sol: R`**هتشوف إيه:** الصندوق راكب على العربية من الأول: اسحب العربية وهيمشي معاها. اسحب العلم فوق الصندوق واضغط «ركّب على اللي تحته»، ولف العربية من الدايرة السودا: الصندوق والعلم بيلفّوا معاها. جرّب بعدها تركّب العربية على العلم وشوف الرفض.

~~~view 620 محرر المشهد الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>محرر مشهد</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
canvas { width: 100%; max-width: 640px; background: #f1f5f9; border: 1px solid #94a3b8; border-radius: 12px; touch-action: none; display: block }
pre { background: #0f172a; color: #e2e8f0; padding: 10px; border-radius: 8px; overflow: auto }
</style>
</head>
<body>
<p>
  <button id="attach">ركّب على اللي تحته</button>
  <button id="detach">فك</button>
  <label>الحجم <input id="scale" type="range" min="0.4" max="2.5" step="0.05" value="1"></label>
</p>
<canvas id="c" width="640" height="340" aria-label="المشهد"></canvas>
<p id="say" role="status">اسحب أي عنصر، ولفّه من الدايرة الصغيرة.</p>
<details><summary>JSON المشهد</summary><pre id="json" dir="ltr"></pre></details>
<script>
// one place = { x, y, angle, scale }: where the item's own (0, 0) sits inside its parent
function toParent(place, p) {
  const c = Math.cos(place.angle), s = Math.sin(place.angle);
  return { x: place.x + (p.x * c - p.y * s) * place.scale, y: place.y + (p.x * s + p.y * c) * place.scale };
}
function toLocal(place, p) {
  const c = Math.cos(place.angle), s = Math.sin(place.angle), dx = p.x - place.x, dy = p.y - place.y;
  return { x: (dx * c + dy * s) / place.scale, y: (-dx * s + dy * c) / place.scale };
}
const parentsOf = (items, id) => {
  const list = [];
  for (let up = items[id].parent; up; up = items[up].parent) list.push(up);
  return list;
};
function toWorld(items, id, p) {
  for (const one of [id, ...parentsOf(items, id)]) p = toParent(items[one], p);
  return p;
}
function fromWorld(items, id, p) {
  for (const one of [id, ...parentsOf(items, id)].reverse()) p = toLocal(items[one], p);
  return p;
}
const total = (items, id) => [id, ...parentsOf(items, id)].reduce((sum, one) =>
  ({ angle: sum.angle + items[one].angle, scale: sum.scale * items[one].scale }), { angle: 0, scale: 1 });

function hit(items, order, p) {
  for (const id of [...order].reverse()) {
    const q = fromWorld(items, id, p), { w, h } = items[id];
    if (Math.abs(q.x) <= w / 2 && Math.abs(q.y) <= h / 2) return id;
  }
  return null;
}
// change the parent and keep the item exactly where it is on the page
function setParent(items, id, parent) {
  if (parent && (parent === id || parentsOf(items, parent).includes(id)))
    throw new Error("can not put " + id + " inside " + parent + ": " + parent + " already moves with " + id);
  const origin = toWorld(items, id, { x: 0, y: 0 }), mine = total(items, id);
  const base = parent ? total(items, parent) : { angle: 0, scale: 1 };
  const at = parent ? fromWorld(items, parent, origin) : origin;
  return { ...items, [id]: { ...items[id], parent, x: at.x, y: at.y, angle: mine.angle - base.angle, scale: mine.scale / base.scale } };
}
// put the item's centre on a page point, whatever its parent is
function moveTo(items, id, p) {
  const { parent } = items[id], at = parent ? fromWorld(items, parent, p) : p;
  return { ...items, [id]: { ...items[id], x: at.x, y: at.y } };
}
if (typeof module !== "undefined") module.exports = { toWorld, fromWorld, total, hit, setParent, moveTo };
</script>
<script>
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d");
const scaleInput = document.getElementById("scale"), say = document.getElementById("say"), json = document.getElementById("json");
const names = { cart: "العربية", box: "الصندوق", flag: "العلم" }, order = ["cart", "box", "flag"], KNOB = 26;
let items = {
  cart: { x: 230, y: 220, angle: 0, scale: 1, parent: null, w: 220, h: 70, color: "#0ea5e9" },
  box: { x: 40, y: -60, angle: 0, scale: 1, parent: "cart", w: 90, h: 50, color: "#f59e0b" },
  flag: { x: 520, y: 90, angle: 0.3, scale: 1, parent: null, w: 60, h: 40, color: "#e11d48" },
};
let picked = "flag", drag = null;

const knob = id => toWorld(items, id, { x: 0, y: -items[id].h / 2 - KNOB / total(items, id).scale });
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const id of order) {
    const { w, h, color } = items[id], centre = toWorld(items, id, { x: 0, y: 0 }), all = total(items, id);
    ctx.save();
    ctx.translate(centre.x, centre.y); ctx.rotate(all.angle); ctx.scale(all.scale, all.scale);
    ctx.fillStyle = color; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = "#fff"; ctx.font = "bold 17px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(names[id], 0, 0);
    if (id === picked) { ctx.lineWidth = 3 / all.scale; ctx.strokeStyle = "#0f172a"; ctx.strokeRect(-w / 2, -h / 2, w, h); }
    ctx.restore();
  }
  if (picked) { const k = knob(picked); ctx.beginPath(); ctx.arc(k.x, k.y, 8, 0, 7); ctx.fillStyle = "#0f172a"; ctx.fill(); scaleInput.value = items[picked].scale; }
  json.textContent = JSON.stringify(items, (key, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v), 1);
}
const pointer = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height }; };

canvas.addEventListener("pointerdown", e => {
  const p = pointer(e);
  if (picked && Math.hypot(p.x - knob(picked).x, p.y - knob(picked).y) < 14) drag = { turn: true };
  else {
    picked = hit(items, order, p);
    if (picked) { const c = toWorld(items, picked, { x: 0, y: 0 }); drag = { dx: c.x - p.x, dy: c.y - p.y }; }
  }
  if (drag) canvas.setPointerCapture(e.pointerId);
  draw();
});
canvas.addEventListener("pointermove", e => {
  if (!drag) return;
  const p = pointer(e), one = items[picked];
  if (drag.turn) {
    const c = toWorld(items, picked, { x: 0, y: 0 }), page = Math.atan2(p.y - c.y, p.x - c.x) + Math.PI / 2;
    const base = one.parent ? total(items, one.parent).angle : 0;
    items = { ...items, [picked]: { ...one, angle: page - base } };
  } else items = moveTo(items, picked, { x: p.x + drag.dx, y: p.y + drag.dy });
  draw();
});
for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => { drag = null; });
scaleInput.oninput = () => { if (picked) { items = { ...items, [picked]: { ...items[picked], scale: +scaleInput.value } }; draw(); } };

document.getElementById("attach").onclick = () => {
  if (!picked) return (say.textContent = "اختار عنصر الأول.");
  const under = hit(items, order.filter(id => id !== picked), toWorld(items, picked, { x: 0, y: 0 }));
  if (!under) return (say.textContent = "مفيش عنصر تحت منتصف " + names[picked] + ". اسحبه فوق عنصر الأول.");
  try { items = setParent(items, picked, under); say.textContent = names[picked] + " بقى راكب على " + names[under] + "."; }
  catch { say.textContent = "مينفعش: " + names[under] + " أصلًا ماشي مع " + names[picked] + "."; }
  draw();
};
document.getElementById("detach").onclick = () => {
  if (!picked || !items[picked].parent) return (say.textContent = "العنصر ده مش راكب على حاجة.");
  items = setParent(items, picked, null); say.textContent = names[picked] + " بقى لوحده."; draw();
};
draw();
</script>
</body>
</html>
~~~

**شجرة الملفات:**

~~~text scene/
scene.js        الحساب كله: تحويلات، وإصابة، وتركيب وفك. من غير canvas
scene.test.js   500 مشهد عشوائي في Node
index.html      الأزرار والـ canvas ومكان الـ JSON
style.css
app.js          رسم، وماوس، ورسائل
~~~

ترتيب البناء: [[scene.js]] واختبارها، وبعدين [[draw]] لوحدها، وبعدين السحب، وبعدين اللف، وآخر حاجة التركيب. لو بدأت بالتركيب قبل ما الرايح جاي ينجح في الاختبار، مش هتعرف العنصر بيتنطّر من الحساب ولا من الماوس.

~~~js scene.js
// one place = { x, y, angle, scale }: where the item's own (0, 0) sits inside its parent
function toParent(place, p) {
  const c = Math.cos(place.angle), s = Math.sin(place.angle);
  return { x: place.x + (p.x * c - p.y * s) * place.scale, y: place.y + (p.x * s + p.y * c) * place.scale };
}
function toLocal(place, p) {
  const c = Math.cos(place.angle), s = Math.sin(place.angle), dx = p.x - place.x, dy = p.y - place.y;
  return { x: (dx * c + dy * s) / place.scale, y: (-dx * s + dy * c) / place.scale };
}
const parentsOf = (items, id) => {
  const list = [];
  for (let up = items[id].parent; up; up = items[up].parent) list.push(up);
  return list;
};
function toWorld(items, id, p) {
  for (const one of [id, ...parentsOf(items, id)]) p = toParent(items[one], p);
  return p;
}
function fromWorld(items, id, p) {
  for (const one of [id, ...parentsOf(items, id)].reverse()) p = toLocal(items[one], p);
  return p;
}
const total = (items, id) => [id, ...parentsOf(items, id)].reduce((sum, one) =>
  ({ angle: sum.angle + items[one].angle, scale: sum.scale * items[one].scale }), { angle: 0, scale: 1 });

function hit(items, order, p) {
  for (const id of [...order].reverse()) {
    const q = fromWorld(items, id, p), { w, h } = items[id];
    if (Math.abs(q.x) <= w / 2 && Math.abs(q.y) <= h / 2) return id;
  }
  return null;
}
// change the parent and keep the item exactly where it is on the page
function setParent(items, id, parent) {
  if (parent && (parent === id || parentsOf(items, parent).includes(id)))
    throw new Error("can not put " + id + " inside " + parent + ": " + parent + " already moves with " + id);
  const origin = toWorld(items, id, { x: 0, y: 0 }), mine = total(items, id);
  const base = parent ? total(items, parent) : { angle: 0, scale: 1 };
  const at = parent ? fromWorld(items, parent, origin) : origin;
  return { ...items, [id]: { ...items[id], parent, x: at.x, y: at.y, angle: mine.angle - base.angle, scale: mine.scale / base.scale } };
}
// put the item's centre on a page point, whatever its parent is
function moveTo(items, id, p) {
  const { parent } = items[id], at = parent ? fromWorld(items, parent, p) : p;
  return { ...items, [id]: { ...items[id], x: at.x, y: at.y } };
}
if (typeof module !== "undefined") module.exports = { toWorld, fromWorld, total, hit, setParent, moveTo };
~~~

~~~js scene.test.js
const test = require("node:test"), assert = require("node:assert/strict");
const { toWorld, fromWorld, total, hit, setParent, moveTo } = require("./scene.js");
let seed = 9;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const item = parent => ({ x: random() * 400, y: random() * 300, angle: random() * 6 - 3, scale: 0.4 + random() * 2, parent, w: 60, h: 40 });
const corners = [{ x: 0, y: 0 }, { x: 30, y: 20 }, { x: -30, y: 20 }];
const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1e-6;

test("500 random scenes: page -> item -> page is the same point", () => {
  for (let i = 0; i < 500; i++) {
    const items = { cart: item(null), box: item("cart"), flag: item("box") }, p = { x: random() * 500, y: random() * 400 };
    assert.ok(near(toWorld(items, "flag", fromWorld(items, "flag", p)), p));
  }
});
test("attach and detach do not move the item on the page", () => {
  for (let i = 0; i < 500; i++) {
    const items = { cart: item(null), box: item("cart"), flag: item(null) };
    const before = corners.map(p => toWorld(items, "flag", p));
    const on = setParent(items, "flag", "box"), off = setParent(on, "flag", null);
    corners.forEach((p, k) => { assert.ok(near(toWorld(on, "flag", p), before[k])); assert.ok(near(toWorld(off, "flag", p), before[k])); });
  }
});
test("a child follows its parent", () => {
  const items = { cart: { ...item(null), angle: 0, scale: 1 }, flag: { ...item("cart") } };
  const before = toWorld(items, "flag", corners[1]);
  const after = toWorld(moveTo(items, "cart", { x: items.cart.x + 50, y: items.cart.y }), "flag", corners[1]);
  assert.ok(near(after, { x: before.x + 50, y: before.y }));
});
test("a loop of parents is refused and nothing changes", () => {
  const items = { cart: item(null), box: item("cart"), flag: item("box") }, copy = structuredClone(items);
  assert.throws(() => setParent(items, "cart", "flag"), /can not put cart inside flag/);
  assert.throws(() => setParent(items, "cart", "cart"), /can not put/);
  assert.deepEqual(items, copy);
});
test("hit finds the top item, also when it is rotated", () => {
  const items = { a: { x: 100, y: 100, angle: 0, scale: 1, parent: null, w: 100, h: 20 }, b: { x: 100, y: 100, angle: Math.PI / 2, scale: 1, parent: null, w: 100, h: 20 } };
  assert.equal(hit(items, ["a", "b"], { x: 100, y: 100 }), "b");
  assert.equal(hit(items, ["a", "b"], { x: 140, y: 100 }), "a");
  assert.equal(hit(items, ["a", "b"], { x: 100, y: 140 }), "b");
  assert.equal(hit(items, ["a", "b"], { x: 140, y: 140 }), null);
});
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>محرر مشهد</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<p>
  <button id="attach">ركّب على اللي تحته</button>
  <button id="detach">فك</button>
  <label>الحجم <input id="scale" type="range" min="0.4" max="2.5" step="0.05" value="1"></label>
</p>
<canvas id="c" width="640" height="340" aria-label="المشهد"></canvas>
<p id="say" role="status">اسحب أي عنصر، ولفّه من الدايرة الصغيرة.</p>
<details><summary>JSON المشهد</summary><pre id="json" dir="ltr"></pre></details>
<script src="scene.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
canvas { width: 100%; max-width: 640px; background: #f1f5f9; border: 1px solid #94a3b8; border-radius: 12px; touch-action: none; display: block }
pre { background: #0f172a; color: #e2e8f0; padding: 10px; border-radius: 8px; overflow: auto }
~~~

~~~js app.js
const canvas = document.getElementById("c"), ctx = canvas.getContext("2d");
const scaleInput = document.getElementById("scale"), say = document.getElementById("say"), json = document.getElementById("json");
const names = { cart: "العربية", box: "الصندوق", flag: "العلم" }, order = ["cart", "box", "flag"], KNOB = 26;
let items = {
  cart: { x: 230, y: 220, angle: 0, scale: 1, parent: null, w: 220, h: 70, color: "#0ea5e9" },
  box: { x: 40, y: -60, angle: 0, scale: 1, parent: "cart", w: 90, h: 50, color: "#f59e0b" },
  flag: { x: 520, y: 90, angle: 0.3, scale: 1, parent: null, w: 60, h: 40, color: "#e11d48" },
};
let picked = "flag", drag = null;

const knob = id => toWorld(items, id, { x: 0, y: -items[id].h / 2 - KNOB / total(items, id).scale });
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const id of order) {
    const { w, h, color } = items[id], centre = toWorld(items, id, { x: 0, y: 0 }), all = total(items, id);
    ctx.save();
    ctx.translate(centre.x, centre.y); ctx.rotate(all.angle); ctx.scale(all.scale, all.scale);
    ctx.fillStyle = color; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = "#fff"; ctx.font = "bold 17px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(names[id], 0, 0);
    if (id === picked) { ctx.lineWidth = 3 / all.scale; ctx.strokeStyle = "#0f172a"; ctx.strokeRect(-w / 2, -h / 2, w, h); }
    ctx.restore();
  }
  if (picked) { const k = knob(picked); ctx.beginPath(); ctx.arc(k.x, k.y, 8, 0, 7); ctx.fillStyle = "#0f172a"; ctx.fill(); scaleInput.value = items[picked].scale; }
  json.textContent = JSON.stringify(items, (key, v) => (typeof v === "number" ? Math.round(v * 1000) / 1000 : v), 1);
}
const pointer = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) * canvas.width / r.width, y: (e.clientY - r.top) * canvas.height / r.height }; };

canvas.addEventListener("pointerdown", e => {
  const p = pointer(e);
  if (picked && Math.hypot(p.x - knob(picked).x, p.y - knob(picked).y) < 14) drag = { turn: true };
  else {
    picked = hit(items, order, p);
    if (picked) { const c = toWorld(items, picked, { x: 0, y: 0 }); drag = { dx: c.x - p.x, dy: c.y - p.y }; }
  }
  if (drag) canvas.setPointerCapture(e.pointerId);
  draw();
});
canvas.addEventListener("pointermove", e => {
  if (!drag) return;
  const p = pointer(e), one = items[picked];
  if (drag.turn) {
    const c = toWorld(items, picked, { x: 0, y: 0 }), page = Math.atan2(p.y - c.y, p.x - c.x) + Math.PI / 2;
    const base = one.parent ? total(items, one.parent).angle : 0;
    items = { ...items, [picked]: { ...one, angle: page - base } };
  } else items = moveTo(items, picked, { x: p.x + drag.dx, y: p.y + drag.dy });
  draw();
});
for (const name of ["pointerup", "pointercancel"]) canvas.addEventListener(name, () => { drag = null; });
scaleInput.oninput = () => { if (picked) { items = { ...items, [picked]: { ...items[picked], scale: +scaleInput.value } }; draw(); } };

document.getElementById("attach").onclick = () => {
  if (!picked) return (say.textContent = "اختار عنصر الأول.");
  const under = hit(items, order.filter(id => id !== picked), toWorld(items, picked, { x: 0, y: 0 }));
  if (!under) return (say.textContent = "مفيش عنصر تحت منتصف " + names[picked] + ". اسحبه فوق عنصر الأول.");
  try { items = setParent(items, picked, under); say.textContent = names[picked] + " بقى راكب على " + names[under] + "."; }
  catch { say.textContent = "مينفعش: " + names[under] + " أصلًا ماشي مع " + names[picked] + "."; }
  draw();
};
document.getElementById("detach").onclick = () => {
  if (!picked || !items[picked].parent) return (say.textContent = "العنصر ده مش راكب على حاجة.");
  items = setParent(items, picked, null); say.textContent = names[picked] + " بقى لوحده."; draw();
};
draw();
~~~

~~~text الناتج: node --test scene.test.js (شيلنا الأوقات)
✔ 500 random scenes: page -> item -> page is the same point
✔ attach and detach do not move the item on the page
✔ a child follows its parent
✔ a loop of parents is refused and nothing changes
✔ hit finds the top item, also when it is rotated
ℹ tests 5
ℹ pass 5
ℹ fail 0
~~~

**القرارات المهمة:**

- **كل عنصر بيخزّن مكانه جوه أبوه بس.** مفيش «مكانه على الصفحة» متخزّن في أي حتة، [[toWorld]] بتحسبه. فلما العربية تتحرك، مفيش ولا رقم في الصندوق أو العلم بيتغيّر. افتح الـ JSON وانت بتسحب وشوفها بعينك.
- **[[toWorld]] بتطلع من العنصر لفوق، و [[fromWorld]] بتنزل من فوق للعنصر.** نفس القايمة مقلوبة ([[reverse()]]). لو نسيت القلب، كل حاجة هتشتغل طول ما كل الأحجام ١ ومفيش لف، والغلط هيظهر مع أول عنصر على عنصر على عنصر. عشان كده الاختبار بيعمل سلسلة من تلاتة.
- **[[setParent]] بتحسب مكان العنصر على الصفحة الأول، وبعدين تترجمه للأب الجديد.** الزاوية بتتطرح، والحجم بيتقسم. ده صح طالما الحجم **رقم واحد للعرض والطول**. لو سمحت بعرض غير الطول، عنصر ملفوف جوه أب ممطوط بيبقى فيه ميل، ومينفعش يتخزن في زاوية وحجم.
- **الرفض قبل الكتابة.** [[parentsOf(items, parent).includes(id)]] بتسأل: الأب الجديد أصلًا ماشي معايا؟ لو كتبنا الأول، [[parentsOf]] هتلف للأبد والصفحة تقف.
- **[[hit]] بتمشي من الآخر للأول**، لأن اللي اترسم آخر واحد هو اللي فوق. وبدل ما تلف المستطيل، بترجّع النقطة لإحداثيات العنصر، وهناك المستطيل واقف عدل والسؤال بقى مقارنتين.
- **السحب بيفتكر الفرق بين الماوس ومنتصف العنصر** ([[drag.dx]]). من غيره منتصف العنصر بينط تحت الماوس أول ما تحركه.
- **دايرة اللف بُعدها ثابت على الشاشة**: [[KNOB]] مقسومة على الحجم الكلي قبل التحويل، فبعد التكبير بترجع ٢٦ بكسل. من غير القسمة، عنصر حجمه 0.4 دايرته بتلزق فيه.

**اتجرّب في Chrome:** قارنّا بكسلات الـ canvas قبل زرار التركيب وبعده: ولا بكسل اتغيّر، وكذلك الفك. ولفّينا العربية وعليها الصندوق والعلم: الاتنين اتحركوا على الشاشة وأرقامهم في [[items]] زي ما هي بالحرف. وتركيب العربية على العلم وهو راكب عليها اترفض برسالته.` },
        { lvl: 'فكرة', t: R`لوحة توقيع بتشيل رعشة الإيد`, what: R`صفحة الواحد بيوقّع فيها بالماوس أو بصباعه، والخط يطلع ناعم من غير ما يجري ورا إيده، وتتحفظ SVG يتكبّر من غير ما يبكسل. الفكرة مفتوحة: توقيع، أو شخبطة على صورة، أو خط يد. من درس «تنعيم القراءات».`, done: R`الخط البطيء ناعم والسريع مش متأخر، وعندك **أرقام** بتقول كده مش عينك بس، والقراءات الأصلية محفوظة وتقدر تغيّر الإعداد بعد ما ترسم، والملف اللي نزل بيفتح في المتصفح.`, ext: R`خلي تخن الخط يتغير مع السرعة، واستخدم [[pressure]] من القلم، وقلل النقط من غير ما الشكل يتغيّر (دوّر على Ramer–Douglas–Peucker)، ولما القلم يترفع جرّب تنعّم الخط كله من الناحيتين فالتأخير يروح خالص.`, sol: R`**هتشوف إيه:** نسخة نموذجية. توقيع مخترع بإيد بترعش: الأحمر هو القراءات زي ما جات، والأسود بعد التنعيم. حرّك «التخفيف مع السرعة» للصفر وشوف الخط السريع اللي تحت بيبعد عن الأحمر، وبعدين علّيه للآخر وشوف الرعشة بترجع. وامسح ووقّع انت. (زرار «نزّل SVG» بيشتغل لما تفتح الملف عندك؛ المعاينة هنا مقفولة عن التنزيل.)

~~~view 480 لوحة التوقيع الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة توقيع</title>
<style>
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
#pad { width: 100%; max-width: 640px; background: #fff; border: 1px solid #94a3b8; border-radius: 12px; touch-action: none; display: block }
.set { display: flex; flex-wrap: wrap; gap: 4px 20px }
</style>
</head>
<body>
<p><button id="sample">توقيع بإيد بترعش</button> <button id="undo">تراجع</button> <button id="clear">امسح</button> <button id="save">نزّل SVG</button></p>
<svg id="pad" viewBox="0 0 640 200" role="img" aria-label="مكان التوقيع">
  <line x1="40" y1="160" x2="600" y2="160" stroke="#cbd5e1" stroke-width="1.5"/>
  <g id="ink" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></g>
  <g id="raw" fill="none" stroke="#f43f5e" stroke-width="1"></g>
</svg>
<p class="set">
  <label>التنعيم وانت بطيء <input id="min" type="range" min="0.3" max="6" step="0.1" value="1"></label>
  <label>التخفيف مع السرعة <input id="beta" type="range" min="0" max="0.08" step="0.005" value="0.02"></label>
  <label><input id="showRaw" type="checkbox" checked> ورّيني القراءات الأصلية</label>
</p>
<p id="say" role="status">وقّع بالماوس أو بصباعك، أو اضغط أول زرار.</p>
<script>
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
// one stroke = [{ x, y, t }], t in milliseconds. Both axes use the same strength.
function smooth(points, { minCutoff = 1, beta = 0.02 } = {}) {
  const fx = lowPass(), fy = lowPass(), fs = lowPass();
  return points.map((p, i) => {
    const before = points[i - 1] ?? p, dt = Math.max(1, p.t - (points[i - 1]?.t ?? p.t - 8)) / 1000;
    const speed = fs(Math.hypot(p.x - before.x, p.y - before.y) / dt, alphaFor(1, dt));
    const alpha = alphaFor(minCutoff + beta * speed, dt);
    return { x: fx(p.x, alpha), y: fy(p.y, alpha), t: p.t };
  });
}
// curves through the middle of every two points, so there are no corners
function toPath(points) {
  const n = v => Math.round(v * 10) / 10, [first, ...rest] = points;
  let d = "M" + n(first.x) + " " + n(first.y);
  rest.forEach((p, i) => {
    const next = rest[i + 1];
    d += next ? "Q" + n(p.x) + " " + n(p.y) + " " + n((p.x + next.x) / 2) + " " + n((p.y + next.y) / 2) : "L" + n(p.x) + " " + n(p.y);
  });
  return rest.length ? d : d + "h0.01";
}
// an invented signature: slow small loops, then one fast line, read every 8 ms with a shaking hand
function sample(shake = 1.5) {
  let seed = 4;
  const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648 * 2 - 1;
  const clean = [];
  for (let i = 0; i < 600; i++) clean.push({ x: 60 + i * 0.4 + 14 * Math.sin(i / 26), y: 90 + 26 * Math.cos(i / 26), t: i * 8 });
  const end = clean.at(-1);
  for (let i = 1; i <= 40; i++) clean.push({ x: end.x - i * 6, y: end.y + 50 * Math.sin(i / 20), t: end.t + i * 8 });
  return { clean, noisy: clean.map(p => ({ x: p.x + shake * random(), y: p.y + shake * random(), t: p.t })) };
}
if (typeof module !== "undefined") module.exports = { smooth, toPath, sample };
</script>
<script>
const pad = document.getElementById("pad"), ink = document.getElementById("ink"), raw = document.getElementById("raw"), say = document.getElementById("say");
const min = document.getElementById("min"), beta = document.getElementById("beta"), showRaw = document.getElementById("showRaw");
let strokes = [], now = null;          // the readings as they came: we never save the smooth line instead of them

const lineOf = points => toPath([...smooth(points, { minCutoff: +min.value, beta: +beta.value }), points.at(-1)]);
function draw() {
  const all = now ? [...strokes, now] : strokes;
  const paths = make => all.map(s => '<path d="' + make(s) + '"/>').join("");
  ink.innerHTML = paths(lineOf);
  raw.innerHTML = showRaw.checked ? paths(toPath) : "";
  if (all.length) say.textContent = all.length + " خط، و " + all.reduce((sum, s) => sum + s.length, 0) + " قراية، وملف SVG حجمه " + (svgFile().length / 1024).toFixed(1) + " كيلو.";
}
const point = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(pad.getScreenCTM().inverse()); return { x: p.x, y: p.y, t: e.timeStamp }; };
const svgFile = () => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200"><g fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + strokes.map(s => '<path d="' + lineOf(s) + '"/>').join("") + "</g></svg>";

pad.addEventListener("pointerdown", e => { pad.setPointerCapture(e.pointerId); now = [point(e)]; draw(); });
pad.addEventListener("pointermove", e => {
  if (!now) return;
  const events = e.getCoalescedEvents?.() ?? [];
  now.push(...(events.length ? events : [e]).map(point));
  draw();
});
for (const name of ["pointerup", "pointercancel"]) pad.addEventListener(name, () => { if (now) { strokes.push(now); now = null; draw(); } });

for (const input of [min, beta, showRaw]) input.addEventListener("input", draw);
document.getElementById("sample").onclick = () => { strokes = [sample().noisy.map(p => ({ ...p, x: p.x + 130 }))]; draw(); };
document.getElementById("undo").onclick = () => { strokes.pop(); draw(); };
document.getElementById("clear").onclick = () => { strokes = []; draw(); say.textContent = "وقّع بالماوس أو بصباعك."; };
document.getElementById("save").onclick = () => {
  if (!strokes.length) return (say.textContent = "وقّع الأول.");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([svgFile()], { type: "image/svg+xml" }));
  link.download = "signature.svg"; link.click();
  URL.revokeObjectURL(link.href);
};
document.getElementById("sample").click();
</script>
</body>
</html>
~~~

~~~js smooth.js
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
// one stroke = [{ x, y, t }], t in milliseconds. Both axes use the same strength.
function smooth(points, { minCutoff = 1, beta = 0.02 } = {}) {
  const fx = lowPass(), fy = lowPass(), fs = lowPass();
  return points.map((p, i) => {
    const before = points[i - 1] ?? p, dt = Math.max(1, p.t - (points[i - 1]?.t ?? p.t - 8)) / 1000;
    const speed = fs(Math.hypot(p.x - before.x, p.y - before.y) / dt, alphaFor(1, dt));
    const alpha = alphaFor(minCutoff + beta * speed, dt);
    return { x: fx(p.x, alpha), y: fy(p.y, alpha), t: p.t };
  });
}
// curves through the middle of every two points, so there are no corners
function toPath(points) {
  const n = v => Math.round(v * 10) / 10, [first, ...rest] = points;
  let d = "M" + n(first.x) + " " + n(first.y);
  rest.forEach((p, i) => {
    const next = rest[i + 1];
    d += next ? "Q" + n(p.x) + " " + n(p.y) + " " + n((p.x + next.x) / 2) + " " + n((p.y + next.y) / 2) : "L" + n(p.x) + " " + n(p.y);
  });
  return rest.length ? d : d + "h0.01";
}
// an invented signature: slow small loops, then one fast line, read every 8 ms with a shaking hand
function sample(shake = 1.5) {
  let seed = 4;
  const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648 * 2 - 1;
  const clean = [];
  for (let i = 0; i < 600; i++) clean.push({ x: 60 + i * 0.4 + 14 * Math.sin(i / 26), y: 90 + 26 * Math.cos(i / 26), t: i * 8 });
  const end = clean.at(-1);
  for (let i = 1; i <= 40; i++) clean.push({ x: end.x - i * 6, y: end.y + 50 * Math.sin(i / 20), t: end.t + i * 8 });
  return { clean, noisy: clean.map(p => ({ x: p.x + shake * random(), y: p.y + shake * random(), t: p.t })) };
}
if (typeof module !== "undefined") module.exports = { smooth, toPath, sample };
~~~

~~~js measure.js
const { smooth, toPath, sample } = require("./smooth.js");
const { clean, noisy } = sample();
// how much the direction changes from one step to the next (degrees): a shaking line turns all the time
const turning = list => {
  let sum = 0;
  for (let i = 2; i < list.length; i++) {
    const a = Math.atan2(list[i - 1].y - list[i - 2].y, list[i - 1].x - list[i - 2].x), b = Math.atan2(list[i].y - list[i - 1].y, list[i].x - list[i - 1].x);
    sum += Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) * 180 / Math.PI;
  }
  return (sum / (list.length - 2)).toFixed(1).padStart(5);
};
const behind = (list, from, to) => {
  let sum = 0;
  for (let i = from; i < to; i++) sum += Math.hypot(list[i].x - clean[i].x, list[i].y - clean[i].y);
  return (sum / (to - from)).toFixed(1).padStart(5);
};
const row = (name, list) => console.log(name.padEnd(22), turning(list), "  ", behind(list, 0, 600), "  ", behind(list, 605, 640));
console.log("                      turning  slow part  fast line   (degrees, px, px)");
row("clean (we never see it)", clean);
row("noisy", noisy);
row("always strong", smooth(noisy, { minCutoff: 1, beta: 0 }));
row("always light", smooth(noisy, { minCutoff: 12, beta: 0 }));
row("One Euro", smooth(noisy));
console.log("svg path:", toPath(smooth(noisy)).length, "characters, JSON of the points:", JSON.stringify(noisy).length);
~~~

~~~html index.html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>لوحة توقيع</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<p><button id="sample">توقيع بإيد بترعش</button> <button id="undo">تراجع</button> <button id="clear">امسح</button> <button id="save">نزّل SVG</button></p>
<svg id="pad" viewBox="0 0 640 200" role="img" aria-label="مكان التوقيع">
  <line x1="40" y1="160" x2="600" y2="160" stroke="#cbd5e1" stroke-width="1.5"/>
  <g id="ink" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></g>
  <g id="raw" fill="none" stroke="#f43f5e" stroke-width="1"></g>
</svg>
<p class="set">
  <label>التنعيم وانت بطيء <input id="min" type="range" min="0.3" max="6" step="0.1" value="1"></label>
  <label>التخفيف مع السرعة <input id="beta" type="range" min="0" max="0.08" step="0.005" value="0.02"></label>
  <label><input id="showRaw" type="checkbox" checked> ورّيني القراءات الأصلية</label>
</p>
<p id="say" role="status">وقّع بالماوس أو بصباعك، أو اضغط أول زرار.</p>
<script src="smooth.js"></script>
<script src="app.js"></script>
</body>
</html>
~~~

~~~css style.css
body { font: 16px/1.6 system-ui, sans-serif; margin: 12px; color: #0f172a }
button { font: inherit; padding: 4px 14px }
#pad { width: 100%; max-width: 640px; background: #fff; border: 1px solid #94a3b8; border-radius: 12px; touch-action: none; display: block }
.set { display: flex; flex-wrap: wrap; gap: 4px 20px }
~~~

~~~js app.js
const pad = document.getElementById("pad"), ink = document.getElementById("ink"), raw = document.getElementById("raw"), say = document.getElementById("say");
const min = document.getElementById("min"), beta = document.getElementById("beta"), showRaw = document.getElementById("showRaw");
let strokes = [], now = null;          // the readings as they came: we never save the smooth line instead of them

const lineOf = points => toPath([...smooth(points, { minCutoff: +min.value, beta: +beta.value }), points.at(-1)]);
function draw() {
  const all = now ? [...strokes, now] : strokes;
  const paths = make => all.map(s => '<path d="' + make(s) + '"/>').join("");
  ink.innerHTML = paths(lineOf);
  raw.innerHTML = showRaw.checked ? paths(toPath) : "";
  if (all.length) say.textContent = all.length + " خط، و " + all.reduce((sum, s) => sum + s.length, 0) + " قراية، وملف SVG حجمه " + (svgFile().length / 1024).toFixed(1) + " كيلو.";
}
const point = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(pad.getScreenCTM().inverse()); return { x: p.x, y: p.y, t: e.timeStamp }; };
const svgFile = () => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200"><g fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + strokes.map(s => '<path d="' + lineOf(s) + '"/>').join("") + "</g></svg>";

pad.addEventListener("pointerdown", e => { pad.setPointerCapture(e.pointerId); now = [point(e)]; draw(); });
pad.addEventListener("pointermove", e => {
  if (!now) return;
  const events = e.getCoalescedEvents?.() ?? [];
  now.push(...(events.length ? events : [e]).map(point));
  draw();
});
for (const name of ["pointerup", "pointercancel"]) pad.addEventListener(name, () => { if (now) { strokes.push(now); now = null; draw(); } });

for (const input of [min, beta, showRaw]) input.addEventListener("input", draw);
document.getElementById("sample").onclick = () => { strokes = [sample().noisy.map(p => ({ ...p, x: p.x + 130 }))]; draw(); };
document.getElementById("undo").onclick = () => { strokes.pop(); draw(); };
document.getElementById("clear").onclick = () => { strokes = []; draw(); say.textContent = "وقّع بالماوس أو بصباعك."; };
document.getElementById("save").onclick = () => {
  if (!strokes.length) return (say.textContent = "وقّع الأول.");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([svgFile()], { type: "image/svg+xml" }));
  link.download = "signature.svg"; link.click();
  URL.revokeObjectURL(link.href);
};
document.getElementById("sample").click();
~~~

~~~text الناتج: node measure.js
                      turning  slow part  fast line   (degrees, px, px)
clean (we never see it)   2.3      0.0      0.0
noisy                   98.3      1.2      1.1
always strong            7.4     13.5     79.3
always light            39.0      1.5     10.1
One Euro                21.9      3.2     10.1
svg path: 13726 characters, JSON of the points: 35492
~~~

**اقرا الجدول الأول، لأنه هو اللي بيختار الإعداد:**

- عندنا الخط السليم قبل الرعشة ([[clean]]) لأننا إحنا اللي اخترعناه. في الحقيقة عمرك ما هتشوفه، وعشان كده القياس لازم يبقى على مثال مولّد.
- [[turning]]: قد إيه الاتجاه بيتغيّر من خطوة للتانية. الخط السليم حوالي درجتين، والقراءات ٩٨ درجة: الإيد البطيئة خطوتها أصغر من الرعشة، فالاتجاه عشوائي تقريبًا.
- **always strong** بيشيل الرعشة، والخط السريع بيتأخر ٧٩ بكسل. و **always light** تأخيره ١٠ بكسل، بس سايب ٣٩ درجة رعشة.
- **One Euro** نفس تأخير الخفيف في السريع (١٠ بكسل)، ورعشته حوالي نصه (٢٢ بدل ٣٩). التمن: الجزء البطيء بعيد ٣ بكسل عن السليم بدل واحد ونص. مفيش إعداد بيكسب في كل العواميد، وده اختيارك انت.

**كل حتة بتعمل إيه:**

- [[smooth]]: نسخة من One Euro لمحورين **بقوة واحدة**، محسوبة من سرعة القلم نفسها. لو كل محور ليه فلتر لوحده، خط أفقي سريع هياخد تنعيم خفيف في x وجامد في y، والشكل يتلوي.
- [[dt]] من وقت القراية الحقيقي، ومينزلش عن مللي ثانية: قرايتين بنفس الوقت كانوا هيدّوا قسمة على صفر.
- [[toPath]]: كل قراية بقت نقطة شد ([[Q]])، والمنحنى بيعدّي من **منتصف** كل اتنين. كده مفيش كسرات من غير أي حساب زيادة. ولو فيه نقطة واحدة بس، [[h0.01]] بتزوّد خط أقصر من إنك تشوفه: مسار من غير أي خط المتصفح مبيرسموش، ومعاه [[stroke-linecap="round"]] بيبقى نقطة مدوّرة.
- [[lineOf]] بتزوّد آخر قراية زي ما هي: الفلتر دايمًا واصل متأخر شوية، ومن غيرها آخر الخط بيطلع أقصر من إيدك.
- [[getCoalescedEvents]]: المتصفح بيبعت [[pointermove]] مرة في الفريم، والقلم بيقرا أكتر من كده. دي بترجّع القراءات اللي اتلمّت، فالمنحنى السريع مبيبقاش مضلّع.
- [[strokes]] فيها **الأصل**. عشان كده المؤشرات بتغيّر الخط بعد الرسم. لو كنا حفظنا الناعم بس، مفيش رجوع.

**اختيارات تانية:** متوسط آخر N قراية أبسط وبيتأخر أكتر في السريع. و canvas أسرع لو عندك آلاف الخطوط، بس SVG هنا هو ملف الحفظ نفسه، فاللي بتشوفه هو اللي بينزل.

**اتجرّب في Chrome:** التوقيع النموذجي ٦٤٠ قراية، وملفه 13.9 كيلو، والمتصفح بيقراه SVG سليم. والتخفيف على صفر طول الخط بينزل من ٧٥٥ لـ ٦٥٨ وحدة (الفلتر بيقص اللفّات)، وعلى الآخر بيطلع لـ ٨١٠ (الرعشة بترجع). وضغطة من غير حركة طلعت نقطة.` },
      ],
      items: [
        {
          cmd: "lerp و easing",
          title: "أي حركة = رقم بين رقمين: lerp للمكان، و easing للإحساس",
          learn: R`تحوّل الوقت لنسبة من 0 لـ 1، وتحسب أي قيمة بين طرفين بـ [[lerp]]، وتكتب أربع دوال easing من دماغك، وتعرف إمتى الزوم محتاج معادلة تانية، وليه حركة «قرّب ١٠٪ كل فريم» بتختلف من شاشة لشاشة.`,
          out: R`أربع كور بتمشي نفس المسافة في نفس الوقت بأربع أحاسيس مختلفة، ودالة [[valueAt(tween, now)]] تنفع لأي قيمة.`,
          ref: [
            { t: "MDN: easing-function (CSS)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
            { t: "MDN: requestAnimationFrame()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame" },
            { t: "W3C: CSS Easing Functions Level 2 (فيها linear() لأشكال زي الارتداد)", url: "https://www.w3.org/TR/css-easing-2/" },
          ],
          pre: [
            { to: "js/canvas: ارسم أشكال وحرّكها", why: R`هناك حرّكنا بالسرعة × الوقت، وهنا الحركة ليها بداية ونهاية معروفين` },
            { to: "css/cubic-bezier و steps و linear", why: R`نفس الفكرة لما المتصفح هو اللي بيحسبها` },
          ],
          desc: R`قايمة بتنزل، ورقم بيعدّ لحد ١٠٠، ولون بيفتّح: كلهم نفس السؤال: «القيمة كانت كام، وهتبقى كام، واحنا فين دلوقتي؟».

الإجابة خطوتين:
• **النسبة** [[t]]: فات قد إيه من المدة، من 0 (البداية) لـ 1 (النهاية).
• **[[lerp(a, b, t)]]** (اختصار linear interpolation): القيمة اللي عند النسبة دي بين [[a]] و [[b]].

وبينهم دالة صغيرة اسمها **easing** بتغيّر النسبة نفسها: تبدأ بالراحة، أو تنتهي بالراحة. هي اللي بتفرّق بين حركة آلية وحركة طبيعية.`,
          example: R`const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  linear: t => t,
  in: t => t * t,
  out: t => t * (2 - t),
  inOut: t => t * t * (3 - 2 * t),
};
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, ease[tween.ease](t));
}
for (const name of Object.keys(ease)) {
  const tween = { from: 0, to: 100, start: 0, length: 1000, ease: name };
  const row = [0, 250, 500, 750, 1000].map(now => valueAt(tween, now).toFixed(1).padStart(6));
  console.log(name.padEnd(7), row.join(""));
}`,
          lines: [
            R`القيمة بين [[a]] و [[b]]: ابدأ من [[a]]، وزوّد جزء [[t]] من المسافة. عند [[t = 0]] الناتج [[a]]، وعند 1 الناتج [[b]].`,
            R`الدوال الأربعة في object واحد، عشان نختار بالاسم.`,
            R`من غير easing: النسبة زي ما هي، والسرعة ثابتة.`,
            R`بيبدأ بطيء: مربع رقم أقل من 1 بيبقى أصغر منه ([[0.25]] بتبقى [[0.0625]]).`,
            R`بينتهي بطيء: عكسها، بيجري في الأول ويهدّى قبل ما يوصل.`,
            R`بطيء من الناحيتين. اسمها المعروف smoothstep.`,
            R`نهاية الـ object.`,
            R`القيمة دلوقتي: بتاخد وصف الحركة، والوقت الحالي.`,
            R`النسبة = اللي فات ÷ المدة. و [[Math.max(0, ...)]] و [[Math.min(1, ...)]] بيمنعوها تخرج برّه 0 و 1 (قبل ما الحركة تبدأ، أو بعد ما تخلص).`,
            R`عدّي النسبة على دالة الـ easing المختارة، وبعدين [[lerp]] بين الطرفين.`,
            R`نهاية الدالة.`,
            R`جرّب الأربع دوال على نفس الحركة.`,
            R`وصف الحركة: من 0 لـ 100، في ١٠٠٠ مللي ثانية. مفيش أي كود متكرر، بس بيانات.`,
            R`القيمة عند ٥ أوقات، برقم عشري واحد، ومتحاذية.`,
            R`اطبع اسم الدالة وجنبه الخمس قيم.`,
            R`نهاية الـ loop.`,
          ],
          try: R`شغّل المثال، وبص على عمود النص (٥٠٠ مللي ثانية). وبعدين زوّد حركة لون: [[mix(from, to, t)]] بتاخد لونين [[#rrggbb]] وبترجّع اللون اللي بينهم. جرّبها على نص الطريق من [[#0f766e]] للأبيض.`,
          sol: R`~~~text الناتج
linear     0.0  25.0  50.0  75.0 100.0
in         0.0   6.3  25.0  56.3 100.0
out        0.0  43.8  75.0  93.8 100.0
inOut      0.0  15.6  50.0  84.4 100.0
~~~

في النص بالظبط: [[in]] لسه عند ٢٥، و [[out]] وصل ٧٥، و [[inOut]] عند ٥٠ زي [[linear]] بس وصلها من طريق تاني. وكلهم 0 في الأول و 100 في الآخر.

واللون تلات أرقام (أحمر وأخضر وأزرق)، فهو [[lerp]] تلات مرات:

~~~text الناتج
#0f766e #87bbb7 #ffffff
#050505
~~~

[[parseInt(..., 16)]] بيقرا الرقم السداسي، و [[toString(16)]] بيرجّعه. و [[padStart(2, "0")]] مهمة: من غيرها [[05]] هتتكتب [[5]] واللون يبوظ، وده باين في السطر التاني من الناتج.`,
          solCode: R`const lerp = (a, b, t) => a + (b - a) * t;
const hex = text => [1, 3, 5].map(i => parseInt(text.slice(i, i + 2), 16));
function mix(from, to, t) {
  const a = hex(from), b = hex(to);
  return "#" + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, "0")).join("");
}
console.log(mix("#0f766e", "#ffffff", 0), mix("#0f766e", "#ffffff", 0.5), mix("#0f766e", "#ffffff", 1));
console.log(mix("#000000", "#0a0a0a", 0.5));`,
          flag: "script",
          deep: {
            why: R`كل مكتبات الحركة (GSAP و Framer Motion والـ keyframes في CSS) مبنية على السطرين دول. اللي فاهمهم بيعرف يصلّح حركة «بتنط» أو «بتمشي أسرع عند ناس»، وبيعرف يحرّك أي حاجة مش CSS: رقم، أو رسمة canvas، أو صوت بيوطى.`,
            how: R`الـ easing دالة بتاخد [[t]] وبترجّع [[t]] تانية، بشرط واحد: [[e(0) = 0]] و [[e(1) = 1]]. اللي بينهم حر. دالة [[inOut]] هي [[t * t * (3 - 2 * t)]]: ميلها صفر عند الطرفين، فالحركة بتبدأ وتقف من غير خبطة.

والمتصفح بيعمل نفس الحاجة في [[transition-timing-function]]، بس شكل الدالة منحنى Bezier (الدرس الجاي بيحسبه).`,
            when: R`للـ hover وفتح القوايم استخدم CSS transition، المتصفح أشطر فيها. اكتبها بإيدك لما القيمة مش CSS (رقم في نص، أو canvas، أو سكرول)، أو لما الحركة لازم تتزامن مع حاجة تانية، أو في لعبة. الـ [[out]] مناسبة لحاجة داخلة الشاشة، والـ [[in]] لحاجة خارجة، و [[inOut]] لحاجة بتتنقل من مكان لمكان.

ومش كل حاجة بتتخلط: صورتين ملهمش «نص»، فبتتبدّل عند لحظة معينة ([[steps()]] في CSS).`,
            mistakes: R`تنسى تثبّت [[t]] بين 0 و 1، فالعنصر يكمّل بعد مكانه. وتزوّد نسبة ثابتة كل فريم بدل ما تحسب من الوقت. وتعمل [[lerp]] للزوم فيبان سريع في الأول وبطيء في الآخر. وتشغّل حركة عكسية بنفس الـ easing. وتنسى اللي طالب تقليل الحركة ([[prefers-reduced-motion]]): خلّيه يوصل للنهاية على طول.`,
          },
          teach: R`## المشكلة

عايز كارت يتحرك من 0 لـ ١٠٠ بكسل في ثانية. أول فكرة: زوّد بكسلين كل فريم. بس الفريمات مش ثابتة (٦٠ في الثانية على شاشة، و ١٤٤ على تانية، وأقل لو الجهاز مزحوم)، ولو المتصفح وقف لحظة الحركة تتأخر. الأسلم نقلب السؤال: مش «أزوّد كام؟»، لكن **«المفروض أكون فين دلوقتي؟»**.

---

## ١. من الوقت لنسبة، ومن النسبة لقيمة

~~~js
const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
return lerp(tween.from, tween.to, ease[tween.ease](t));
~~~

خدها من جوه لبرة، والحركة من 0 لـ 100 في ١٠٠٠ مللي ثانية، والوقت ٢٥٠:

| الخطوة | الحسبة | الناتج |
|---|---|---|
| اللي فات | [[250 - 0]] | ٢٥٠ |
| النسبة | [[250 / 1000]] | 0.25 |
| التثبيت | [[min(1, max(0, 0.25))]] | 0.25 |
| الـ easing ([[in]]) | [[0.25 * 0.25]] | 0.0625 |
| الـ lerp | [[0 + (100 - 0) * 0.0625]] | 6.25 |

المثال بيطبعها [[6.3]]. والسطر كله مفيش فيه «الفريم اللي فات»، فلو فاتك ١٠ فريمات المكان لسه صح.

---

## ٢. الأربع دوال بالعين

نحط علامة كل عُشر من الوقت. العلامات القريبة من بعض = سرعة بطيئة:

~~~js
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const [name, e] of Object.entries(ease)) {
  const track = Array(41).fill(".");
  for (let frame = 0; frame <= 10; frame++) track[Math.round(e(frame / 10) * 40)] = "o";
  console.log(name.padEnd(7) + track.join(""));
}
~~~

~~~text الناتج
linear o...o...o...o...o...o...o...o...o...o...o
in     o.o.o.o...o...o.....o.....o.....o.......o
out    o.......o.....o.....o.....o...o...o.o.o.o
inOut  oo..o....o....o.....o.....o....o....o..oo
~~~

- [[in]]: زحمة في الأول وفاضي في الآخر، يعني بدأ بطيء وبيجري.
- [[out]]: العكس.
- [[inOut]]: زحمة في الطرفين وسريع في النص.

ونفسها شغالة (دوس الزرار):

~~~live 320 الأربع دوال جنب بعض
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>
  body { font: 16px sans-serif; margin: 12px }
  .track { direction: ltr; background: #e2e8f0; border-radius: 99px; height: 26px; margin: 4px 0 12px }
  .dot { width: 26px; height: 26px; border-radius: 50%; background: #0f766e }
</style>
<button id="go">شغّل</button>
<div id="lanes"></div>
<script>
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const name of Object.keys(ease)) lanes.insertAdjacentHTML('beforeend', name + '<div class="track"><div class="dot" data-ease="' + name + '"></div></div>');
go.onclick = () => {
  let start = null;
  requestAnimationFrame(function frame(now) {
    start ??= now;
    const t = Math.min(1, (now - start) / 1600);
    for (const dot of document.querySelectorAll('.dot')) {
      const room = dot.parentElement.clientWidth - dot.offsetWidth;
      dot.style.transform = 'translateX(' + room * ease[dot.dataset.ease](t) + 'px)';
    }
    if (t < 1) requestAnimationFrame(frame);
  });
};
</script>
</html>
~~~

---

## ٣. حالة: الحركة أسرع عند زميلي

الكود ده منتشر جدًا لأنه سطر واحد وبيبان ناعم: كل فريم قرّب ١٠٪ من الباقي.

~~~js
function chase(fps, seconds) {
  let x = 0;
  for (let frame = 0; frame < fps * seconds; frame++) x += (100 - x) * 0.1;
  return x;
}
function byTime(fps, seconds) {
  let now = 0;
  for (let frame = 0; frame < fps * seconds; frame++) now += 1 / fps;
  const t = Math.min(1, now / 1);
  return 100 * t * (2 - t);
}
for (const fps of [30, 60, 144])
  console.log(String(fps).padStart(3) + " fps, after 0.5 s:  x += 0.1 of the rest -> " + chase(fps, 0.5).toFixed(1) + "   from the clock -> " + byTime(fps, 0.5).toFixed(1));
~~~

~~~text الناتج
 30 fps, after 0.5 s:  x += 0.1 of the rest -> 79.4   from the clock -> 75.0
 60 fps, after 0.5 s:  x += 0.1 of the rest -> 95.8   from the clock -> 75.0
144 fps, after 0.5 s:  x += 0.1 of the rest -> 99.9   from the clock -> 75.0
~~~

بعد نص ثانية: شاشة ٣٠ فريم وصلت ٧٩، وشاشة ١٤٤ خلصت تقريبًا. السبب إن الـ ١٠٪ بتتاخد **مرة لكل فريم**، فاللي عنده فريمات أكتر بياخدها مرات أكتر. ونفس الحركة محسوبة من الساعة طلعت ٧٥ عند الكل.

لو محتاج إحساس «بيقرّب» والهدف نفسه بيتحرك (كاميرا ورا لاعب)، خلي النسبة تعتمد على الوقت: درس «تنعيم القراءات» بيحسبها.

---

## ٤. الزوم مش lerp

زوم من 1× لـ 4×. بـ [[lerp]] النص 2.5×، بس العين بتحس بالزوم **كنسبة**: من 1 لـ 2 زي من 2 لـ 4 بالظبط، الاتنين «الضعف». فالنص الصح 2×:

~~~js
const lerp = (a, b, t) => a + (b - a) * t;
const zoomLerp = (a, b, t) => a * (b / a) ** t;
const show = values => values.map(v => v.toFixed(2).padStart(6)).join("");
const steps = [0, 0.25, 0.5, 0.75, 1];
const straight = steps.map(t => lerp(1, 4, t)), byRatio = steps.map(t => zoomLerp(1, 4, t));
const growth = v => v.slice(1).map((x, i) => x / v[i]);
console.log("lerp        ", show(straight), "  grew by", show(growth(straight)));
console.log("a*(b/a)^t   ", show(byRatio), "  grew by", show(growth(byRatio)));
~~~

~~~text الناتج
lerp           1.00  1.75  2.50  3.25  4.00   grew by   1.75  1.43  1.30  1.23
a*(b/a)^t      1.00  1.41  2.00  2.83  4.00   grew by   1.41  1.41  1.41  1.41
~~~

بـ [[lerp]] أول ربع كبّر الصورة 1.75 مرة، وآخر ربع 1.23 بس، فبيبان بيجري وبعدين يفرمل. والمعادلة [[a * (b / a) ** t]] ([[**]] يعني أُس) بتكبّر نفس النسبة كل مرة: 1.41. استخدمها لأي حاجة بتتضرب مش بتتجمع: زوم، وتردد صوت.

---

## ٥. bake: تحوّل الحركة لقيم جاهزة

ساعات محتاج الحركة كقايمة أرقام (تصديرها لبرنامج تاني، أو تعديل فريم واحد بالإيد). الطريقة المباشرة إنك تلف على الفريمات وتكتب كل قيمة مكانها. وفيها فخ:

~~~js
const lerp = (a, b, t) => a + (b - a) * t;
const inOut = t => t * t * (3 - 2 * t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next <= 0) return keys[next === -1 ? keys.length - 1 : 0].value;
  const a = keys[next - 1], b = keys[next];
  const t = (frame - a.frame) / (b.frame - a.frame);
  return lerp(a.value, b.value, a.ease ? a.ease(t) : t);
}
const original = [{ frame: 0, value: 0, ease: inOut }, { frame: 6, value: 60 }];
const want = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f).toFixed(1));

const wrong = [...original];
for (let f = 1; f < 6; f++) {
  wrong.push({ frame: f, value: valueAt(wrong, f), ease: inOut });
  wrong.sort((a, b) => a.frame - b.frame);
}
const values = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f));
const right = values.map((value, frame) => ({ frame, value }));

const read = keys => [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(keys, f).toFixed(1));
console.log("before the bake     ", want.join("  "));
console.log("write while reading ", read(wrong).join("  "), read(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("compute, then write ", read(right).join("  "), read(right).join() === want.join() ? "same" : "DIFFERENT");
~~~

~~~text الناتج
before the bake      0.0  4.4  15.6  30.0  44.4  55.6  60.0
write while reading  0.0  4.4  10.2  18.0  28.9  44.4  60.0 DIFFERENT
compute, then write  0.0  4.4  15.6  30.0  44.4  55.6  60.0 same
~~~

الكتابة وانت بتقرا بوّظت الأرقام: أول قيمة اتكتبت بقت هي «البداية» الجديدة للي بعدها. الإصلاح ترتيب بس: **احسب كل القيم من الأصل، وبعدين اكتبها**. القاعدة دي أوسع من الحركة: متعدّلش قايمة وانت بتحسب منها.

---

## ٦. اختبار الـ easing

~~~js
import test from "node:test";
import assert from "node:assert/strict";
const ease = { linear: t => t, in: t => t * t, out: t => t * (2 - t), inOut: t => t * t * (3 - 2 * t) };
for (const [name, e] of Object.entries(ease))
  test(name + ": starts at 0, ends at 1, never goes back", () => {
    assert.equal(e(0), 0);
    assert.equal(e(1), 1);
    for (let i = 1; i <= 100; i++) assert.ok(e(i / 100) >= e((i - 1) / 100));
  });
test("in is late at the middle, out is early", () => {
  assert.ok(ease.in(0.5) < 0.5);
  assert.ok(ease.out(0.5) > 0.5);
});
~~~

~~~text الناتج
✔ linear: starts at 0, ends at 1, never goes back (1.2314ms)
✔ in: starts at 0, ends at 1, never goes back (0.1709ms)
✔ out: starts at 0, ends at 1, never goes back (0.7922ms)
✔ inOut: starts at 0, ends at 1, never goes back (0.1873ms)
✔ in is late at the middle, out is early (0.1876ms)
~~~

شرط «مش بيرجع لورا» صح للأربعة دول، ومش صح لدوال زي الارتداد: الكورة بتقرّب وترجع كذا مرة. عشان كده الارتداد عمره ما يتعمل بمنحنى [[cubic-bezier]] واحد، وبيتكتب كدالة فيها أكتر من جزء (أو بـ [[linear()]] في CSS):

~~~js
function bounceOut(t) {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}
let turns = 0, direction = 1, previous = 0;
const row = [];
for (let i = 1; i <= 100; i++) {
  const value = bounceOut(i / 100), now = Math.sign(value - previous);
  if (now !== 0 && now !== direction) { turns++; direction = now; }
  previous = value;
  if (i % 10 === 0) row.push(value.toFixed(2));
}
console.log(row.join("  "));
console.log("changes of direction:", turns);
~~~

~~~text الناتج
0.08  0.30  0.68  0.91  0.77  0.77  0.93  0.94  0.99  1.00
changes of direction: 6
~~~

---

## الخلاصة

| عايز | اكتب |
|---|---|
| النسبة | [[(now - start) / length]] متثبتة بين 0 و 1 |
| قيمة بين اتنين | [[a + (b - a) * t]] |
| زوم | [[a * (b / a) ** t]] |
| يبدأ بطيء / ينتهي بطيء | [[t * t]] / [[t * (2 - t)]] |
| الاتنين | [[t * t * (3 - 2 * t)]] |
| bake | احسب الكل، وبعدين اكتب |`,
          practice: [
            { lvl: 'سريع', t: R`**من غير ما تبص:** اكتب [[inOut]]، واحسب بالقلم قيمتها عند 0.5، ومكان عنصر رايح من ٤٠ لـ ١٠٠ في اللحظة دي. وبعدين اطبع ٥ قيم وقارن.`, done: R`حسبت ٧٠ بالقلم، والكود وافق.`, sol: R`~~~js
const inOut = t => t * t * (3 - 2 * t);
console.log("t:       0   0.25  0.5  0.75  1");
console.log("inOut:  ", [0, 0.25, 0.5, 0.75, 1].map(t => inOut(t).toFixed(3)).join(" "));
console.log("halfway of 40 -> 100:", 40 + (100 - 40) * inOut(0.5));
~~~

~~~text الناتج
t:       0   0.25  0.5  0.75  1
inOut:   0.000 0.156 0.500 0.844 1.000
halfway of 40 -> 100: 70
~~~

[[0.5 * 0.5 * (3 - 1)]] = [[0.25 * 2]] = 0.5، وبعدين [[40 + 60 * 0.5]] = 70. الغلطة الشائعة [[lerp]] من غير طرح: [[a + b * t]]، وبتطلع 90، ولأن [[a = 0]] في أغلب التجارب محدش بيلاحظها.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** عدّاد في صفحة بيعدّ من 0 لـ 1250 في ثانية ونص بـ [[out]]، بأرقام صحيحة، ولازم يقف على 1250 بالظبط. ولو المستخدم طالب تقليل الحركة، يكتب 1250 على طول.`, done: R`الرقم بيجري ويهدّى، وآخر قيمة [[1,250]] مش [[1,249]].`, sol: R`~~~live 180 العدّاد
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>body { font: 16px sans-serif; text-align: center } output { font-size: 48px; font-weight: 700; color: #0f766e }</style>
<p>طلبات الشهر</p>
<output id="orders">0</output>
<script>
function countTo(element, target, length) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let start = null;
  requestAnimationFrame(function frame(now) {
    start ??= calm ? now - length : now;
    const t = Math.min(1, (now - start) / length);
    element.textContent = Math.round(target * t * (2 - t)).toLocaleString('en');
    if (t < 1) requestAnimationFrame(frame);
  });
}
countTo(orders, 1250, 1500);
</script>
</html>
~~~

- [[Math.round]] لأن الرقم بين الطرفين كسر، والمستخدم مستني عدد صحيح.
- آخر فريم [[t]] فيه 1 بالظبط بسبب [[Math.min]]، فالقيمة 1250 بالظبط. من غيرها آخر فريم ممكن يعدّي الثانية ونص بشوية والرقم يطلع أكبر.
- [[matchMedia("(prefers-reduced-motion: reduce)").matches]] بيقول المستخدم اختار تقليل الحركة من إعدادات جهازه، فبنبدأ من آخر الحركة.
- اتجرّب في Chrome: آخر نص مكتوب [[1,250]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حركة فيها مرحلتين، وزرار «شغّل بالعكس» بيعكس ترتيب المفاتيح بس. القيم في النص طالعة غلط. ليه؟ وإيه اللي ناقص؟`, done: R`القيم بالعكس بقت هي هي قيم الذهاب مقلوبة، فريم بفريم.`, sol: R`~~~js
function reverse(keys, length) {
  return keys.map((key, i) => {
    const from = i === 0 ? null : keys[i - 1];
    return { frame: length - key.frame, value: key.value, ease: from?.ease };
  }).reverse();
}
const linear = t => t, fastStart = t => t * (2 - t);
const flip = e => t => 1 - e(1 - t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next === 0) return keys[0].value;
  const a = keys[next - 1], b = keys[next], t = (frame - a.frame) / (b.frame - a.frame);
  return a.value + (b.value - a.value) * (a.ease ?? linear)(t);
}
const keys = [{ frame: 0, value: 0, ease: fastStart }, { frame: 4, value: 80, ease: linear }, { frame: 8, value: 100 }];
const all = list => Array.from({ length: 9 }, (_, f) => valueAt(list, f).toFixed(0));
const want = all(keys).reverse();
const wrong = reverse(keys, 8);
const right = wrong.map(k => ({ ...k, ease: k.ease && flip(k.ease) }));
console.log("forward           ", all(keys).join(" "));
console.log("wanted backwards  ", want.join(" "));
console.log("same ease         ", all(wrong).join(" "), all(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("ease flipped too  ", all(right).join(" "), all(right).join() === want.join() ? "same" : "DIFFERENT");
~~~

~~~text الناتج
forward            0 35 60 75 80 85 90 95 100
wanted backwards   100 95 90 85 80 75 60 35 0
same ease          100 95 90 85 80 45 20 5 0 DIFFERENT
ease flipped too   100 95 90 85 80 75 60 35 0 same
~~~

حاجتين لازم يحصلوا مع بعض: الـ easing مكتوب على المفتاح اللي **بيبدأ** المرحلة، فلما نعكس لازم ينتقل للطرف التاني ([[keys[i - 1].ease]]). والدالة نفسها بتتقلب: [[1 - e(1 - t)]]، فاللي كان بيبدأ سريع بقى ينتهي سريع. السطر التالت عمل الأولى بس، فالمرحلة اللي easing بتاعها [[linear]] طلعت صح والتانية غلط، وده بيخلي الباج يعدّي لو جرّبت مرحلة واحدة.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك كتب [[x += (target - x) * 0.1]] جوه [[requestAnimationFrame]] وبيقول «شغالة تمام عندي». اكتب له رد في ٤ سطور: المشكلة، وإزاي يشوفها على جهازه، والحل.`, done: R`الرد فيه طريقة يعيد بيها المشكلة من غير ما يشتري شاشة تانية.`, sol: R`إجابة نموذجية:

«السطر بياخد ١٠٪ من الباقي مرة كل فريم، فشاشة ١٤٤ هرتز بتاخدها ١٤٤ مرة في الثانية وشاشتك ٦٠، والحركة عندهم أسرع بكتير. تقدر تشوفها عندك من غير شاشة: شغّل السطر في loop بعدد فريمات مختلف واطبع [[x]] بعد نص ثانية، هتلاقي ٧٩ مع ٣٠ فريم و ٩٩.٩ مع ١٤٤. لو الحركة ليها بداية ونهاية، احسبها من الوقت: [[t = (now - start) / length]]. ولو الهدف بيتحرك، خلي النسبة تتحسب من [[dt]] بدل ما تبقى 0.1 ثابتة.»

الأرقام من ناتج القسم ٣.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const lerp = (a, b, t) => a + (b - a) * t;
const ease = {
  linear: t => t,
  in: t => t * t,
  out: t => t * (2 - t),
  inOut: t => t * t * (3 - 2 * t),
};
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, ease[tween.ease](t));
}
for (const name of Object.keys(ease)) {
  const tween = { from: 0, to: 100, start: 0, length: 1000, ease: name };
  const row = [0, 250, 500, 750, 1000].map(now => valueAt(tween, now).toFixed(1).padStart(6));
  console.log(name.padEnd(7), row.join(""));
}`,
              expect: [R`in         0.0   6.3  25.0  56.3 100.0`, R`inOut      0.0  15.6  50.0  84.4 100.0`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const lerp = (a, b, t) => a + (b - a) * t;
const inOut = t => t * t * (3 - 2 * t);
function valueAt(keys, frame) {
  const next = keys.findIndex(k => k.frame >= frame);
  if (next <= 0) return keys[next === -1 ? keys.length - 1 : 0].value;
  const a = keys[next - 1], b = keys[next];
  const t = (frame - a.frame) / (b.frame - a.frame);
  return lerp(a.value, b.value, a.ease ? a.ease(t) : t);
}
const original = [{ frame: 0, value: 0, ease: inOut }, { frame: 6, value: 60 }];
const want = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f).toFixed(1));

const wrong = [...original];
for (let f = 1; f < 6; f++) {
  wrong.push({ frame: f, value: valueAt(wrong, f), ease: inOut });
  wrong.sort((a, b) => a.frame - b.frame);
}
const values = [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(original, f));
const right = values.map((value, frame) => ({ frame, value }));

const read = keys => [0, 1, 2, 3, 4, 5, 6].map(f => valueAt(keys, f).toFixed(1));
console.log("before the bake     ", want.join("  "));
console.log("write while reading ", read(wrong).join("  "), read(wrong).join() === want.join() ? "same" : "DIFFERENT");
console.log("compute, then write ", read(right).join("  "), read(right).join() === want.join() ? "same" : "DIFFERENT");`,
              expect: [R`44.4  60.0 DIFFERENT`, R`55.6  60.0 same`] },
          ],
          check: { lang: "js",
            starter: R`const lerp = (a, b, t) => 0; // القيمة اللي عند النسبة t بين a و b
const easeInOut = t => 0;    // بطيئة من الناحيتين
function valueAt(tween, now) {
  // tween = { from, to, start, length }، بـ easeInOut، والنسبة متثبتة بين 0 و 1
}`,
            tests: R`const near = (a, b) => Math.abs(a - b) < 1e-9;
test("lerp(40, 100, 0.5) = 70", () => expect(lerp(40, 100, 0.5)).toBe(70));
test("easeInOut: 0 و 0.5 و 1", () => expect([easeInOut(0), easeInOut(0.5), easeInOut(1)]).toEqual([0, 0.5, 1]));
test("easeInOut بتبدأ بطيئة", () => expect(easeInOut(0.1) < 0.1 && easeInOut(0.9) > 0.9).toBe(true));
test("ربع الوقت من 200 لـ 100", () => expect(near(valueAt({ from: 200, to: 100, start: 1000, length: 400 }, 1100), 84.375 + 100)).toBe(true));
test("قبل البداية وبعد النهاية", () => { const m = { from: 5, to: 9, start: 100, length: 50 }; expect([valueAt(m, 0), valueAt(m, 999)]).toEqual([5, 9]); });`,
            solution: R`const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = t => t * t * (3 - 2 * t);
function valueAt(tween, now) {
  const t = Math.min(1, Math.max(0, (now - tween.start) / tween.length));
  return lerp(tween.from, tween.to, easeInOut(t));
}` },
        },
        {
          cmd: "التنصيف (bisection)",
          title: "عندك الناتج وعايز المدخل: دالة بتزيد دايمًا بتتحل بالتنصيف",
          learn: R`تحل [[f(t) = القيمة]] لأي دالة بتزيد باستمرار من غير ما تعرف معادلتها العكسية، وتحسب بيها منحنى [[cubic-bezier]] زي المتصفح بالظبط، وتعرف إمتى التنصيف بيكدب، وليه «سماحية» الضغط لازم تتقارن بخطوة البحث.`,
          out: R`دالة [[cubicBezier(0.25, 0.1, 0.25, 1)]] بترجّع نفس أرقام [[ease]] في Chrome لأربع خانات عشرية.`,
          ref: [
            { t: "W3C: CSS Easing Functions Level 1 (تعريف cubic-bezier)", url: "https://www.w3.org/TR/css-easing-1/" },
            { t: "MDN: easing-function", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/easing-function" },
          ],
          pre: [
            { to: "dsa/binary search on answer", why: R`نفس الفكرة على أعداد صحيحة، وهنا على أرقام بكسور` },
            { to: "dsa/lerp و easing", why: R`الدرس اللي بيبدأ بيه الـ easing، والمنحنى ده نوع منه` },
          ],
          desc: R`عندك دالة تعرف تحسبها في اتجاه واحد: من السعر للإجمالي بعد الضريبة والرسوم، أو من حجم الخط لارتفاع النص. والسؤال جاي بالعكس: «عايز الإجمالي ١٠٠٠، يبقى السعر كام؟».

لو الدالة **بتزيد باستمرار** (مدخل أكبر = ناتج أكبر)، مش محتاج تحل المعادلة: جرّب النص، لو الناتج قليل روح للنص الكبير، ولو كتير روح للصغير. كل خطوة بتقفل نص الاحتمالات، وبعد ٢٠ خطوة المدى بقى جزء من مليون. دي **bisection**، أخت الـ binary search بس على أرقام مش على array.`,
          example: R`const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;

function solveIncreasing(f, target, rounds = 20) {
  let low = 0, high = 1;
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function cubicBezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
    const t = solveIncreasing(t => bezier(x1, x2, t), x);
    return bezier(y1, y2, t);
  };
}

const cssEase = cubicBezier(0.25, 0.1, 0.25, 1);
for (const x of [0, 0.25, 0.5, 0.75, 1]) console.log(x, cssEase(x).toFixed(4));`,
          lines: [
            R`إحداثي نقطة على منحنى Bezier بدايته 0 ونهايته 1: [[p1]] و [[p2]] مكان نقطتي الشد، و [[t]] رقم من 0 لـ 1 بيمشي على المنحنى. [[**]] يعني أُس.`,
            R`الدالة العامة: دور على مدخل بين 0 و 1 بيخلي [[f]] يساوي [[target]].`,
            R`المدى اللي الإجابة أكيد جواه.`,
            R`كرّر عدد ثابت من المرات.`,
            R`نص المدى الحالي هو التخمين بتاع الخطوة دي.`,
            R`الناتج أقل من المطلوب: الإجابة في النص الكبير، فارفع البداية.`,
            R`وإلا الإجابة في النص الصغير، فنزّل النهاية.`,
            R`نهاية الـ loop: المدى بقى صغير جدًا.`,
            R`رجّع نص المدى اللي فاضل.`,
            R`نهاية الدالة.`,
            R`الدالة اللي زي CSS: بتاخد نقطتين الشد.`,
            R`وبترجّع دالة جديدة: اديها [[x]] (نسبة الوقت) تديك [[y]] (نسبة الحركة).`,
            R`عند الطرفين مفيش حساب: 0 بتفضل 0 و 1 بتفضل 1، وأي حاجة برّه بتتثبّت.`,
            R`السؤال العكسي: أنهي [[t]] بيخلي [[x(t)]] يساوي الوقت بتاعنا؟`,
            R`وبعد ما عرفنا [[t]]، نحسب بيه [[y]].`,
            R`نهاية الدالة اللي جوه.`,
            R`نهاية [[cubicBezier]].`,
            R`نفس أرقام الكلمة [[ease]] في CSS.`,
            R`اطبع القيمة عند ٥ أوقات.`,
          ],
          try: R`شغّل المثال. وبعدين استخدم نفس الفكرة لسؤال فلوس: الإجمالي = السعر + ضريبة ١٤٪ + رسوم (٣٪ من السعر وأقلها ٢٥) + ٥ جنيه تغليف. عايز الإجمالي يطلع ١٠٠٠ بالظبط: السعر كام؟ وخلي الدالة ترفض لو الإجابة مش جوه المدى.`,
          sol: R`المثال:

~~~text الناتج
0 0.0000
0.25 0.4085
0.5 0.8024
0.75 0.9605
1 1.0000
~~~

والسعر:

~~~text الناتج
price 850.43 -> total 1000.00 in 20 rounds
RangeError: the answer is not between 0 and 500
~~~

معادلة الرسوم فيها [[Math.max]]، يعني «لو» مستخبية، وحلها بالإيد محتاج حالتين. التنصيف مش فارق معاه، المهم إن الإجمالي بيزيد مع السعر. و [[closeEnough]] نص قرش: نقف لما المدى يبقى أصغر من أصغر عملة.

وفحص الطرفين في الأول هو اللي بيمسك المدى الغلط: من ٠ لـ ٥٠٠ الإجمالي عمره ما يوصل ١٠٠٠، ومن غير الفحص كانت هترجّع ٥٠٠ على إنها إجابة.`,
          solCode: R`function solveIncreasing(f, target, low, high, closeEnough) {
  if (f(low) > target || f(high) < target) throw new RangeError("the answer is not between " + low + " and " + high);
  let rounds = 0;
  while (high - low > closeEnough) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
    rounds++;
  }
  return { value: (low + high) / 2, rounds };
}
const total = price => price * 1.14 + Math.max(25, price * 0.03) + 5;
const answer = solveIncreasing(total, 1000, 0, 5000, 0.005);
console.log("price", answer.value.toFixed(2), "-> total", total(answer.value).toFixed(2), "in", answer.rounds, "rounds");
try { solveIncreasing(total, 1000, 0, 500, 0.005); } catch (error) { console.log(error.name + ": " + error.message); }`,
          flag: "script",
          deep: {
            why: R`أسئلة كتير في الشغل شكلها عكسي: أكبر حجم خط يكفي المكان، وأقل ضغط للصورة يخلي حجمها تحت ميجا، وأنهي سعر يدّي الربح المطلوب. وكلها عندك فيها دالة بتحسب في اتجاه واحد، وغالبًا مفيش معادلة عكسية أصلًا (الدالة بترسم أو بتضغط فعلًا).`,
            how: R`كل خطوة بتقسم المدى على 2، فبعد [[n]] خطوة عرضه [[(high - low) / 2 ** n]]. من 0 لـ 1 بعد ٢٠ خطوة: حوالي [[0.00000095]]. يعني عايز ٣ أرقام صح زيادة؟ ١٠ خطوات زيادة ([[2 ** 10]] حوالي ألف).

فيه طرق أسرع (Newton) بتوصل في ٣ أو ٤ خطوات، بس محتاجة ميل الدالة، وممكن تتوه لو الميل قريب من الصفر. التنصيف أبطأ ومضمون.`,
            when: R`أي دالة بتزيد (أو بتقل) باستمرار، وعارف مدى الإجابة جواه. لو الناتج أعداد صحيحة، استخدم «binary search on answer». ولو الدالة بتطلع وتنزل، التنصيف مش مناسب: قسّمها لأجزاء كل جزء في اتجاه واحد.`,
            mistakes: R`تستخدمها على دالة بتطلع وتنزل فترجّع إجابة من الاتنين من غير ما تقولك. وتنسى تتأكد إن الإجابة جوه المدى. وتكتب [[while (low !== high)]] على أرقام بكسور، فممكن متخلصش أبدًا. وتحسب [[y]] من [[x]] على طول في cubic-bezier وتفتكر إن [[t]] هي الوقت.`,
          },
          teach: R`## المشكلة: منحنى CSS فيه حاجة مستخبية

في CSS بنكتب [[transition: transform 1s cubic-bezier(0.25, 0.1, 0.25, 1)]]. الأرقام دي نقطتين شد: الأولى [[(0.25, 0.1)]] والتانية [[(0.25, 1)]]. المنحنى بيبدأ من [[(0, 0)]] ويخلص عند [[(1, 1)]]، والمحور الأفقي هو **الوقت** والرأسي هو **الحركة**.

السؤال اللي المتصفح بيجاوبه كل فريم: «فات ٢٥٪ من الوقت، الحركة كام؟» يعني عندنا [[x]] وعايزين [[y]]. بس معادلة المنحنى مش [[y = f(x)]]، هي معادلتين فيهم متغير تالت [[t]] بيمشي على المنحنى:

~~~js
const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
~~~

[[x(t)]] بأرقام الـ x، و [[y(t)]] بأرقام الـ y. يعني لازم الأول نلاقي [[t]] اللي بيدّي الـ [[x]] بتاعنا.

### الغلطة الأولى: تعتبر [[t]] هي الوقت

~~~js
const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
for (const x of [0.1, 0.25, 0.5, 0.75]) {
  let low = 0, high = 1;
  for (let i = 0; i < 20; i++) { const m = (low + high) / 2; if (bezier(0.25, 0.25, m) < x) low = m; else high = m; }
  console.log("x =", x, "  y(t = x) =", bezier(0.1, 1, x).toFixed(3), "  y(x) =", bezier(0.1, 1, low).toFixed(3));
}
~~~

~~~text الناتج
x = 0.1   y(t = x) = 0.052   y(x) = 0.095
x = 0.25   y(t = x) = 0.198   y(x) = 0.409
x = 0.5   y(t = x) = 0.537   y(x) = 0.802
x = 0.75   y(t = x) = 0.858   y(x) = 0.960
~~~

عند ربع الوقت الحركة الحقيقية [[0.409]]، والحسبة الغلط [[0.198]]: الضعف. وبتبان «شغالة»، لأن الطرفين صح والحركة ناعمة، بس مش نفس الحركة اللي المصمم اختارها.

---

## ١. الحل: نص، ونص النص

[[x(t)]] بتزيد دايمًا مع [[t]] (CSS بيشترط إن رقمين الـ x بين 0 و 1 عشان كده بالظبط). يبقى نقدر ندوّر. عايزين [[x(t) = 0.5]]، وهنطبع أول ٦ خطوات وآخر واحدة:

~~~js
const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;
let low = 0, high = 1;
for (let round = 1; round <= 20; round++) {
  const middle = (low + high) / 2, x = bezier(0.25, 0.25, middle), small = x < 0.5;
  if (round <= 6 || round === 20)
    console.log("round", String(round).padStart(2), "t =", middle.toFixed(6), " x(t) =", x.toFixed(6), small ? "too small, go right" : "too big, go left");
  if (small) low = middle;
  else high = middle;
}
console.log("width of the last range:", high - low);
~~~

~~~text الناتج
round  1 t = 0.500000  x(t) = 0.312500 too small, go right
round  2 t = 0.750000  x(t) = 0.562500 too big, go left
round  3 t = 0.625000  x(t) = 0.419922 too small, go right
round  4 t = 0.687500  x(t) = 0.486084 too small, go right
round  5 t = 0.718750  x(t) = 0.522919 too big, go left
round  6 t = 0.703125  x(t) = 0.504169 too big, go left
round 20 t = 0.699573  x(t) = 0.500000 too big, go left
width of the last range: 9.5367431640625e-7
~~~

كل سطر بيسأل سؤال واحد: «النص ده ناتجه أقل ولا أكبر؟». في ٦ خطوات قرّبنا من [[0.70]]، وبعد ٢٠ خطوة المدى عرضه أقل من جزء من مليون.

والدالة العامة [[solveIncreasing]] متعرفش أي حاجة عن Bezier: بتاخد أي [[f]] بتزيد، والهدف، وعدد الخطوات.

---

## ٢. التأكيد من مصدر تاني

مش كفاية إن الأرقام شكلها معقول. خلّينا Chrome يحسب نفس المنحنى: صفحة فيها عنصر عرضه بيتحرك من 0 لـ ١٠٠٠ بكسل بـ [[easing: 'ease']]، ووقّفنا الحركة عند كل لحظة بـ [[currentTime]] وقرينا العرض:

~~~html
<div id="box" style="height:10px;background:teal"></div>
<pre id="out"></pre>
<script>
const move = box.animate([{ width: '0px' }, { width: '1000px' }], { duration: 1000, easing: 'ease', fill: 'both' });
move.pause();
out.textContent = [250, 500, 750].map(ms => {
  move.currentTime = ms;
  return ms / 1000 + ' ' + (parseFloat(getComputedStyle(box).width) / 1000).toFixed(4);
}).join('\n');
</script>
~~~

| الوقت | الدالة بتاعتنا | Chrome |
|---|---|---|
| 0.25 | 0.4085 | 0.4085 |
| 0.5 | 0.8024 | 0.8024 |
| 0.75 | 0.9605 | 0.9605 |

---

## ٣. إمتى التنصيف بيكدب؟

الشرط «بتزيد باستمرار» مش تفصيلة. ربح بيزيد مع السعر لحد نقطة وبعدين بيقل، فالقيمة ٥٠٠ بتحصل عند سعرين:

~~~js
const profit = price => -((price - 40) ** 2) + 900;
let low = 0, high = 100;
for (let i = 0; i < 30; i++) { const m = (low + high) / 2; if (profit(m) < 500) low = m; else high = m; }
console.log("bisection says", low.toFixed(3), "with profit", profit(low).toFixed(1));
console.log("real answers: 20 and 60, with profit", profit(20), "and", profit(60));
~~~

~~~text الناتج
bisection says 20.000 with profit 500.0
real answers: 20 and 60, with profit 500 and 500
~~~

رجّع واحدة من الاتنين، من غير أي تحذير. فقبل ما تستخدمه: ارسم الدالة أو اطبع ١٠ قيم منها وبص هل بترجع لورا.

---

## ٤. حالة: الخط الطويل مش بيتمسك

العَرَض: في محرر رسم، الضغط على خط قصير بيحدده دايمًا، وعلى خط طويل بيشتغل في أماكن وأماكن لأ.

الكود بيدوّر على أقرب نقطة بإنه ياخد ٢٠ نقطة على المنحنى ويقيس بُعد كل واحدة عن الضغطة، والسماحية ٦ بكسل:

~~~js
const pointAt = (p, t) => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * p[0].x + b * p[1].x + c * p[2].x + d * p[3].x, y: a * p[0].y + b * p[1].y + c * p[2].y + d * p[3].y };
};
function isHit(curve, click, reach, samples) {
  for (let i = 0; i <= samples; i++) {
    const p = pointAt(curve, i / samples);
    if (Math.hypot(p.x - click.x, p.y - click.y) <= reach) return true;
  }
  return false;
}
function samplesFor(curve, reach) {
  let length = 0;
  for (let i = 1; i < curve.length; i++) length += Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
  return Math.min(2000, Math.max(8, Math.ceil((3 * length) / reach)));
}
~~~

التضييق: بدل ما نجرّب بالإيد، ضغطنا على ١٠٠٠ نقطة **على الخط نفسه**، فكلهم لازم يتمسكوا (في نفس الملف):

~~~js
const short = [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 40, y: 0 }, { x: 60, y: 0 }];
const long = [{ x: 0, y: 0 }, { x: 300, y: 0 }, { x: 600, y: 0 }, { x: 900, y: 0 }];
function missed(curve, samplesOf) {
  let miss = 0;
  for (let i = 0; i < 1000; i++) {
    const on = pointAt(curve, (i + 0.5) / 1000);
    if (!isHit(curve, on, 6, samplesOf(curve))) miss++;
  }
  return miss;
}
console.log("20 samples:   short curve missed", missed(short, () => 20), "of 1000, long curve missed", missed(long, () => 20), "of 1000");
console.log("by length:    short curve missed", missed(short, c => samplesFor(c, 6)), "of 1000, long curve missed", missed(long, c => samplesFor(c, 6)), "of 1000");
console.log("samples used:", samplesFor(short, 6), "and", samplesFor(long, 6), "| spacing on the long curve at 20 samples:", 900 / 20, "px, reach 6 px");
~~~

~~~text الناتج
20 samples:   short curve missed 0 of 1000, long curve missed 720 of 1000
by length:    short curve missed 0 of 1000, long curve missed 0 of 1000
samples used: 30 and 450 | spacing on the long curve at 20 samples: 45 px, reach 6 px
~~~

السبب في آخر سطر: على خط طوله ٩٠٠ بكسل المسافة بين كل نقطة واللي بعدها ٤٥ بكسل، والسماحية ٦. فبين كل نقطتين فيه منطقة ميتة. والخط القصير كان مغطّي على المشكلة.

الإصلاح: عدد النقط يتحسب من الطول ومن السماحية ([[samplesFor]])، وبحد أقصى. البديل اللي اترفض: نكبّر السماحية لـ ٢٥، وساعتها الضغط جنب الخط بعيد عنه بيمسكه. القاعدة: **أي سماحية لازم تبقى أكبر من نص خطوة البحث.** ونفس الغلطة موجودة في أي حاجة بتاخد عينات: فحص كل ساعة مش هيشوف وقعة مدتها ١٠ دقايق.

---

## الخلاصة

| الموضوع | القاعدة |
|---|---|
| عايز المدخل من الناتج | الدالة بتزيد؟ نصّف |
| عدد الخطوات | ٢٠ خطوة = جزء من مليون من المدى |
| قبل ما تبدأ | الإجابة جوه المدى؟ افحص الطرفين |
| cubic-bezier | [[x]] ← دوّر على [[t]] ← احسب [[y]] |
| السماحية | أكبر من نص المسافة بين العينات |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** المدى من ٠ لـ ٥٠٠٠ جنيه، وعايز الإجابة لأقرب نص قرش ([[0.005]]). كام خطوة؟ احسبها قبل ما تبص على ناتج السعر.`, done: R`طلعت ٢٠ خطوة، وعرفت تقول إيه اللي يحصل لو المدى بقى الضعف.`, sol: R`~~~js
console.log(Math.ceil(Math.log2(5000 / 0.005)));
console.log(Math.ceil(Math.log2(10000 / 0.005)));
~~~

~~~text الناتج
20
21
~~~

[[Math.log2(n)]] بترجّع «٢ أُس كام يساوي [[n]]». المدى فيه مليون خانة من نص قرش، فمحتاج ٢٠ تنصيف. ولو المدى اتضاعف بتزيد خطوة واحدة بس، فمتخافش تاخد مدى واسع.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الدالة دي بتعلّق أحيانًا. ليه؟ وصلّحها.
~~~js
function solve(f, target, low, high) {
  while (low !== high) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return low;
}
~~~`, done: R`شرحت ليه [[low]] و [[high]] ممكن ميتساووش أبدًا، والنسخة الجديدة بتخلص في عدد خطوات معروف.`, sol: R`~~~js
function solve(f, target, low, high, rounds = 60) {
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return high;
}
console.log(solve(x => x * x, 2, 0, 2), Math.SQRT2);

let low = 0, high = 2, turns = 0;
while (low !== high && turns < 100000) {
  const middle = (low + high) / 2;
  if (middle * middle < 2) low = middle; else high = middle;
  turns++;
}
console.log("the old loop after", turns, "turns: low", low, "high", high);
~~~

~~~text الناتج
1.4142135623730951 1.4142135623730951
the old loop after 100000 turns: low 1.414213562373095 high 1.4142135623730951
~~~

الأرقام في JavaScript ليها دقة محدودة. لما [[low]] و [[high]] يبقوا رقمين ورا بعض، مفيش رقم بينهم، فالنص بيطلع واحد منهم: لو طلع [[low]] والشرط قال [[low = middle]]، مفيش حاجة اتغيرت والـ loop بتلف للأبد. الحل: وقّف لما المدى يبقى «صغير كفاية» أو بعد عدد خطوات ثابت.` },
            { lvl: 'تطبيق', t: R`**ابني حاجة:** أكبر حجم خط (عدد صحيح من ٨ لـ ٦٠) يخلي نص طوله ١٢٠ حرف يدخل في صندوق عرضه ٣٠٠ وارتفاعه ١٥٠. استخدم قياس تقريبي: الحرف عرضه [[0.55]] من الحجم، والسطر ارتفاعه [[1.4]] منه. وعدّ ندهت القياس كام مرة.`, done: R`الحجم اللي طلع بيدخل، واللي أكبر منه بواحد لأ، وعدد القياسات أقل من ٨.`, sol: R`~~~js
let calls = 0;
const heightFor = size => { calls++; const perLine = Math.floor(300 / (size * 0.55)); return Math.ceil(120 / perLine) * size * 1.4; };
function largestThatFits(room) {
  let low = 8, high = 60;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (heightFor(middle) <= room) low = middle;
    else high = middle - 1;
  }
  return low;
}
const size = largestThatFits(150);
console.log("size", size, "-> height", heightFor(size).toFixed(1), "| size", size + 1, "-> height", heightFor(size + 1).toFixed(1), "| measured", calls - 2, "times instead of 53");
~~~

~~~text الناتج
size 21 -> height 147.0 | size 22 -> height 154.0 | measured 5 times instead of 53
~~~

دي نسخة الأعداد الصحيحة: [[Math.ceil]] في النص و [[high = middle - 1]] عشان المدى يصغر كل مرة، ومن غير [[Math.ceil]] كانت هتعلّق لما [[high = low + 1]]. وفي صفحة حقيقية [[heightFor]] بتغيّر الحجم وتقرا [[scrollHeight]]، وده بيكلّف المتصفح حساب للصفحة، فـ ٥ قياسات بدل ٥٣ فرق محسوس.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اختبار بيضغط على ٢٠٠ نقطة على كل منحنى من ٥٠ منحنى عشوائي بأطوال مختلفة، ويفشل لو نقطة واحدة متمسكتش. شغّله على ٢٠ عينة ثابتة وبعدين على [[samplesFor]].`, done: R`الأول فشل، والتاني عدّى على كل المنحنيات.`, sol: R`~~~js
import { pointAt, isHit, samplesFor } from "./hit-lib.mjs";
let seed = 21;
const random = n => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
const curves = Array.from({ length: 50 }, (_, i) => Array.from({ length: 4 }, () => ({ x: random(20 + i * 30), y: random(20 + i * 20) })));
function failures(samplesOf) {
  return curves.filter(curve => {
    for (let k = 0; k < 200; k++)
      if (!isHit(curve, pointAt(curve, (k + 0.5) / 200), 6, samplesOf(curve))) return true;
    return false;
  }).length;
}
console.log("20 samples: ", failures(() => 20), "of 50 curves have a dead spot");
console.log("samplesFor: ", failures(curve => samplesFor(curve, 6)), "of 50 curves have a dead spot");
~~~

[[hit-lib.mjs]] فيه التلات دوال من القسم ٤، وآخر سطر فيه [[export { pointAt, isHit, samplesFor };]].

~~~text الناتج
20 samples:  44 of 50 curves have a dead spot
samplesFor:  0 of 50 curves have a dead spot
~~~

البذرة ثابتة ([[seed = 21]]) عشان لو الاختبار وقع، يقع بنفس الشكل كل مرة وتعرف تصلّحه. وأهم حاجة إن النقط في أماكن مش مرتبطة بأماكن العينات: [[(k + 0.5) / 200]]. لو اختبرنا على [[i / 20]] كان هيعدّي، لأننا بنسأل عند العينات نفسها.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const bezier = (p1, p2, t) => 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t ** 2 * p2 + t ** 3;

function solveIncreasing(f, target, rounds = 20) {
  let low = 0, high = 1;
  for (let i = 0; i < rounds; i++) {
    const middle = (low + high) / 2;
    if (f(middle) < target) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function cubicBezier(x1, y1, x2, y2) {
  return x => {
    if (x <= 0 || x >= 1) return Math.min(1, Math.max(0, x));
    const t = solveIncreasing(t => bezier(x1, x2, t), x);
    return bezier(y1, y2, t);
  };
}

const cssEase = cubicBezier(0.25, 0.1, 0.25, 1);
for (const x of [0, 0.25, 0.5, 0.75, 1]) console.log(x, cssEase(x).toFixed(4));`,
              expect: [R`0.25 0.4085`, R`0.5 0.8024`, R`0.75 0.9605`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const pointAt = (p, t) => {
  const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * p[0].x + b * p[1].x + c * p[2].x + d * p[3].x, y: a * p[0].y + b * p[1].y + c * p[2].y + d * p[3].y };
};
function isHit(curve, click, reach, samples) {
  for (let i = 0; i <= samples; i++) {
    const p = pointAt(curve, i / samples);
    if (Math.hypot(p.x - click.x, p.y - click.y) <= reach) return true;
  }
  return false;
}
function samplesFor(curve, reach) {
  let length = 0;
  for (let i = 1; i < curve.length; i++) length += Math.hypot(curve[i].x - curve[i - 1].x, curve[i].y - curve[i - 1].y);
  return Math.min(2000, Math.max(8, Math.ceil((3 * length) / reach)));
}
const short = [{ x: 0, y: 0 }, { x: 20, y: 0 }, { x: 40, y: 0 }, { x: 60, y: 0 }];
const long = [{ x: 0, y: 0 }, { x: 300, y: 0 }, { x: 600, y: 0 }, { x: 900, y: 0 }];
function missed(curve, samplesOf) {
  let miss = 0;
  for (let i = 0; i < 1000; i++) {
    const on = pointAt(curve, (i + 0.5) / 1000);
    if (!isHit(curve, on, 6, samplesOf(curve))) miss++;
  }
  return miss;
}
console.log("20 samples:   short curve missed", missed(short, () => 20), "of 1000, long curve missed", missed(long, () => 20), "of 1000");
console.log("by length:    short curve missed", missed(short, c => samplesFor(c, 6)), "of 1000, long curve missed", missed(long, c => samplesFor(c, 6)), "of 1000");
console.log("samples used:", samplesFor(short, 6), "and", samplesFor(long, 6), "| spacing on the long curve at 20 samples:", 900 / 20, "px, reach 6 px");`,
              expect: [R`long curve missed 720 of 1000`, R`long curve missed 0 of 1000`] },
          ],
        },
        {
          cmd: "إحداثيات محلية وعالمية",
          title: "العلم اللي على العربية: مكانه جواها، ومكانه على الصفحة، والرجوع بينهم",
          learn: R`تحوّل نقطة من إحداثيات الأب للصفحة والعكس، وتركّب عنصر على عنصر من غير ما ينط، وترفض الحلقات، وتختبر التحويل برحلة رايح جاي بسماحية، وتعمل زوم ثابت تحت الماوس.`,
          out: R`رسمة عربية بتلف والعلم ماشي معاها، ودالتين [[toParent]] و [[toLocal]] كل واحدة عكس التانية.`,
          ref: [
            { t: "MDN: Canvas transformations", url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Transformations" },
            { t: "MDN: CanvasRenderingContext2D.transform()", url: "https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/transform" },
            { t: "MDN: DOMMatrix", url: "https://developer.mozilla.org/en-US/docs/Web/API/DOMMatrix" },
          ],
          pre: [
            { to: "js/canvas: ارسم أشكال وحرّكها", why: R`الإحداثيات بتبدأ من فوق شمال و y بيزيد لتحت` },
            { to: "dsa/cycle detection", why: R`القسم ٤ بيمنع عنصر يبقى أب لأبوه` },
          ],
          desc: R`عربية عليها علم. لو العربية اتحركت، العلم لازم يروح معاها. تقدر تحرّك الاتنين بإيدك كل مرة، بس لو فيه عشر حاجات على العربية وكل واحدة عليها حاجات، هتضيع.

الحل المستخدم في كل برامج الرسم والألعاب، وفي SVG و CSS نفسها: **العلم مكانه متسجّل بالنسبة للعربية** (إحداثيات محلية)، ومكانه على الصفحة (إحداثيات عالمية) بيتحسب وقت الرسم: كبّر، وبعدين لف، وبعدين انقل. ولما المستخدم يضغط على الصفحة نعمل العكس عشان نعرف ضغط فين على العربية.`,
          example: R`function toParent(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const x = p.x * place.scaleX, y = p.y * place.scaleY;
  return { x: place.x + cos * x - sin * y, y: place.y + sin * x + cos * y };
}
function toLocal(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const dx = p.x - place.x, dy = p.y - place.y;
  return { x: (cos * dx + sin * dy) / place.scaleX, y: (-sin * dx + cos * dy) / place.scaleY };
}
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const cart = { x: 100, y: 50, angle: Math.PI / 2, scaleX: 2, scaleY: 2 };
const flag = { x: 10, y: 0 };
const onScreen = toParent(cart, flag);
console.log("flag in the cart ", show(flag));
console.log("flag on the page ", show(onScreen));
console.log("and back again   ", show(toLocal(cart, onScreen)));`,
          lines: [
            R`من جوه لبرة: بتاخد وضع الأب ([[place]]) ونقطة بإحداثياته، وبترجّع مكانها على الصفحة.`,
            R`جيب التمام والجيب لزاوية الأب، مرة واحدة. الزاوية بالـ radian (٩٠ درجة = [[Math.PI / 2]]).`,
            R`الخطوة ١: كبّر النقطة بحجم الأب.`,
            R`الخطوة ٢ و ٣: لفّها، وبعدين زوّد مكان الأب.`,
            R`نهاية الدالة.`,
            R`من برّه لجوه: نقطة على الصفحة، عايز مكانها بالنسبة للأب.`,
            R`نفس الجيب وجيب التمام.`,
            R`العكس بيبدأ من الآخر: شيل مكان الأب الأول.`,
            R`وبعدين لف الناحية التانية (علامة [[sin]] اتقلبت)، وبعدين اقسم على الحجم.`,
            R`نهاية الدالة.`,
            R`طباعة نقطة برقمين عشريين.`,
            R`العربية: مكانها [[(100, 50)]]، وملفوفة ٩٠ درجة، وحجمها الضعف.`,
            R`العلم: ١٠ وحدات قدّام مركز العربية، بإحداثيات العربية.`,
            R`احسب مكانه على الصفحة.`,
            R`اطبع مكانه جوه العربية.`,
            R`واطبع مكانه المحسوب على الصفحة.`,
            R`وارجع بيه تاني: لازم يطلع زي الأول.`,
          ],
          try: R`شغّل المثال. وبعدين اكتب [[zoomAt(view, mouse, factor)]]: زوم على لوحة بعجلة الماوس، بحيث **النقطة اللي تحت الماوس تفضل تحته**. الـ [[view]] فيه [[x]] و [[y]] و [[zoom]]، من غير لف.`,
          sol: R`~~~text الناتج
flag in the cart  (10.00, 0.00)
flag on the page  (100.00, 70.00)
and back again    (10.00, 0.00)
~~~

العلم على بُعد ١٠، والحجم ضعف فبقى ٢٠، واللفة ٩٠ درجة خلّت «قدّام» تبقى «تحت»، فراح ٢٠ لتحت: [[50 + 20 = 70]].

والزوم:

~~~text الناتج
under the mouse before: 300.0, 200.0
zoom number only:       150.0, 100.0
zoomAt:                 300.0, 200.0 {"zoom":2,"x":-300,"y":-200}
and back:               {"zoom":1,"x":0,"y":0}
~~~

الفكرة: قبل الزوم احسب النقطة اللي تحت الماوس بإحداثيات الصفحة (نفس [[toLocal]] من غير لف)، وبعد الزوم حط الـ [[view]] في المكان اللي يخلي نفس النقطة تطلع تحت الماوس. لو غيّرت [[zoom]] لوحده، اللوحة بتكبر من ركنها فوق شمال واللي كنت بتبص عليه بيهرب، وده السطر التاني في الناتج.`,
          solCode: R`function zoomAt(view, mouse, factor) {
  const page = { x: (mouse.x - view.x) / view.zoom, y: (mouse.y - view.y) / view.zoom };
  const zoom = view.zoom * factor;
  return { zoom, x: mouse.x - page.x * zoom, y: mouse.y - page.y * zoom };
}
const under = (view, mouse) => ((mouse.x - view.x) / view.zoom).toFixed(1) + ", " + ((mouse.y - view.y) / view.zoom).toFixed(1);
let view = { x: 0, y: 0, zoom: 1 };
const mouse = { x: 300, y: 200 };
console.log("under the mouse before:", under(view, mouse));
console.log("zoom number only:      ", under({ ...view, zoom: 2 }, mouse));
view = zoomAt(view, mouse, 2);
console.log("zoomAt:                ", under(view, mouse), JSON.stringify(view));
view = zoomAt(view, mouse, 0.5);
console.log("and back:              ", JSON.stringify(view));`,
          flag: "script",
          deep: {
            why: R`أول مرة تعمل محرر، أو خريطة بزوم، أو لعبة، أو رسم بياني بيتسحب، هتحتاج السؤالين: «أرسم ده فين؟» و «المستخدم ضغط على إيه؟». الاتنين نفس التحويل رايح وجاي. واللي بيكتبهم بالتخمين بيقعد يزوّد وينقّص أرقام لحد ما «تظبط»، وتبوظ مع أول لفة.`,
            how: R`الترتيب ثابت: حجم، وبعدين لف، وبعدين نقل. والعكس بالترتيب المقلوب: شيل النقل، وعكس اللف، وقسمة على الحجم. زي ما بتلبس الشراب وبعدين الجزمة، وبتقلع الجزمة الأول.

معادلة اللف: النقطة [[(x, y)]] بعد لفة بزاوية [[A]] بتبقى [[(cos*x - sin*y, sin*x + cos*y)]]. ومع [[y]] لتحت (زي الشاشة) الزاوية الموجبة بتلف مع عقارب الساعة.`,
            when: R`لو بترسم على canvas، [[ctx.save()]] و [[translate]] و [[rotate]] و [[scale]] بيعملوا اتجاه الرسم عنك، وفي CSS خاصية [[transform]]. بس اتجاه الضغط ([[toLocal]]) محتاجه بإيدك، أو بـ [[DOMMatrix]] و [[inverse()]] لو السلسلة طويلة أو فيها ميل.`,
            mistakes: R`تعمل النقل قبل اللف. وتركّب عنصر على أب من غير ما تحوّل مكانه، فينط. وتنسى إن الحجم صفر بيخلي القسمة [[Infinity]]. وتقارن الرايح جاي بـ [[===]]. وتجمع الزوايا والأب مقلوب كمراية. وتسمح بأب يتبع ابنه، فالـ loop مبتخلصش.`,
          },
          teach: R`> **عشان تشغّل بلوكات الدرس:** انقل الدالتين من المثال لملف اسمه [[xf-lib.mjs]] (من غير سطور التجربة والطباعة اللي في الآخر)، وآخر سطر فيه [[export { toParent, toLocal };]]. أي بلوك بيبدأ بـ [[import]] من الملف ده، احفظه جنبه بأي اسم آخره [[.mjs]] وشغّله بـ [[node]].

## المشكلة

علم على عربية. مكانه على الصفحة بيتغير كل ما العربية تتحرك أو تلف أو تكبر، بس مكانه **على العربية** ثابت. فنسجّل الثابت، ونحسب المتغير.

~~~live 330 العربية والعلم
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>body { font: 16px sans-serif; margin: 12px } canvas { background: #eef2f7; border-radius: 12px; max-width: 100% }</style>
<label>زاوية العربية: <input id="angle" type="range" min="-60" max="60" value="-15"></label>
<p id="say"></p>
<canvas id="board" width="320" height="180"></canvas>
<script>
const ctx = board.getContext('2d');
function toParent(o, p) {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle);
  return { x: o.x + cos * p.x - sin * p.y, y: o.y + sin * p.x + cos * p.y };
}
function draw() {
  const cart = { x: 160, y: 110, angle: angle.value * Math.PI / 180 };
  const line = (points, color, width) => {
    ctx.beginPath();
    points.map(p => toParent(cart, p)).forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.stroke();
  };
  ctx.clearRect(0, 0, 320, 180);
  line([{ x: -50, y: -15 }, { x: 50, y: -15 }, { x: 50, y: 15 }, { x: -50, y: 15 }, { x: -50, y: -15 }], '#334155', 5);
  line([{ x: 30, y: -15 }, { x: 30, y: -70 }], '#64748b', 4);
  line([{ x: 30, y: -70 }, { x: 60, y: -58 }, { x: 30, y: -46 }], '#e11d48', 5);
  const tip = toParent(cart, { x: 60, y: -58 });
  say.textContent = 'طرف العلم جوه العربية: (60, -58)، وعلى الصفحة: (' + tip.x.toFixed(0) + ', ' + tip.y.toFixed(0) + ')';
}
angle.addEventListener('input', draw);
draw();
</script>
</html>
~~~

حرّك الزاوية وبص على الرقمين: [[(60, -58)]] مش بيتغير أبدًا، والتاني بيتغير. الكود فيه مكان واحد بس للزاوية.

---

## ١. تلات خطوات، والترتيب مهم

~~~js
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const turn = (p, a) => ({ x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y });
const scale = (p, s) => ({ x: p.x * s, y: p.y * s });
const move = (p, x, y) => ({ x: p.x + x, y: p.y + y });
const flag = { x: 10, y: 0 }, quarter = Math.PI / 2;
const a = scale(flag, 2), b = turn(a, quarter), c = move(b, 100, 50);
console.log("scale", show(a), " turn", show(b), " move", show(c));
const d = move(flag, 100, 50), e = turn(d, quarter), f = scale(e, 2);
console.log("move", show(d), " turn", show(e), " scale", show(f));
~~~

~~~text الناتج
scale (20.00, 0.00)  turn (0.00, 20.00)  move (100.00, 70.00)
move (110.00, 50.00)  turn (-50.00, 110.00)  scale (-100.00, 220.00)
~~~

السطر الأول: كبّر ([[10]] بقت [[20]])، لف ٩٠ درجة (بقى لتحت)، انقل لمكان العربية: [[(100, 70)]]. ده ناتج المثال.

> [[cos]] و [[sin]] من غير رهبة: هم مكان النقطة [[(1, 0)]] بعد اللفة. عند ٩٠ درجة [[cos = 0]] و [[sin = 1]]، يعني [[(1, 0)]] راحت [[(0, 1)]]: اللي كان يمين بقى تحت. ومعادلة اللف بتعمل نفس الحاجة لأي نقطة.

السطر التاني نفس الأرقام بترتيب معكوس: النقطة راحت [[(-100, 220)]]، برّه الشاشة خالص. لأن اللف دايمًا **حوالين نقطة الصفر**: لو نقلت الأول، بقيت بتلف حوالين ركن الصفحة مش حوالين العربية. ده أشهر سبب لـ «العنصر بيلف في دايرة كبيرة بدل ما يلف في مكانه».

---

## ٢. الرجوع، وليه مش بـ [[===]]

[[toLocal]] بتعمل العكس بالترتيب المقلوب. إزاي تتأكد إن الاتنين عكس بعض فعلًا؟ **رحلة رايح جاي** على نقط كتير، منها أحجام مختلفة وأب مقلوب:

~~~js
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const toLocal = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), dx = p.x - o.x, dy = p.y - o.y;
  return { x: (cos * dx + sin * dy) / o.scaleX, y: (-sin * dx + cos * dy) / o.scaleY };
};
let exact = 0, close = 0, worst = 0;
for (let i = 0; i < 1000; i++) {
  const place = { x: i, y: -i / 3, angle: i / 7, scaleX: 0.5 + (i % 5), scaleY: i % 2 ? 1.5 : -1.5 };
  const p = { x: (i * 37) % 101, y: (i * 53) % 97 };
  const back = toLocal(place, toParent(place, p));
  const miss = Math.max(Math.abs(back.x - p.x), Math.abs(back.y - p.y));
  if (back.x === p.x && back.y === p.y) exact++;
  if (miss < 1e-6) close++;
  worst = Math.max(worst, miss);
}
console.log("=== equal:", exact, "of 1000 | within 1e-6:", close, "of 1000 | worst miss:", worst.toExponential(1));
~~~

~~~text الناتج
=== equal: 114 of 1000 | within 1e-6: 1000 of 1000 | worst miss: 1.6e-13
~~~

لو كنا كتبنا الاختبار بـ [[===]] كان هيفشل في ٨٨٦ حالة من ١٠٠٠، والكود سليم. الـ [[sin]] و [[cos]] أرقام مقرّبة، فالناتج بيفرق في الرقم السادس عشر. اختبر بسماحية ([[1e-6]] يعني واحد على مليون)، والفرق الحقيقي هنا أصغر منها بملايين المرات.

---

## ٣. تركيب عنصر من غير ما ينط

العَرَض: يافطة مرسومة على الصفحة، المستخدم سحبها وقال «ركّبها على العربية»، فاليافطة طارت لآخر الشاشة.

~~~js
import { toParent, toLocal } from "./xf-lib.mjs";
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const cart = { x: 200, y: 100, angle: Math.PI / 6, scaleX: 1, scaleY: 1 };
const sign = { x: 260, y: 80 };
const wrong = toParent(cart, sign);
const local = toLocal(cart, sign);
const right = toParent(cart, local);
console.log("before attaching      ", show(sign));
console.log("attached as it is     ", show(wrong));
console.log("converted, then attached", show(right), "stored as", show(local));
~~~

~~~text الناتج
before attaching       (260.0, 80.0)
attached as it is      (385.2, 299.3)
converted, then attached (260.0, 80.0) stored as (42.0, -47.3)
~~~

السبب: مكان اليافطة [[(260, 80)]] بإحداثيات **الصفحة**، وبعد التركيب نفس الأرقام اتقرت بإحداثيات **العربية**. الإصلاح: ساعة التركيب حوّل المكان بـ [[toLocal]] وسجّل الناتج. ولو العنصر عنده حركة متسجلة (كذا مكان على كذا وقت)، كل مكان منهم لازم يتحوّل، مش الحالي بس. وعند الفك اعمل العكس.

---

## ٤. سلسلة، وحلقة

إيد على دراع على عربية: امشي لفوق في السلسلة، وكل أب يحوّل النقطة لإحداثيات اللي فوقه.

~~~js
const items = {
  cart: { parent: null, x: 100, y: 0, angle: 0, scaleX: 1, scaleY: 1 },
  arm: { parent: "cart", x: 20, y: 0, angle: Math.PI / 2, scaleX: 1, scaleY: 1 },
  hand: { parent: "arm", x: 10, y: 0, angle: 0, scaleX: 1, scaleY: 1 },
};
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
function toWorld(name, p) {
  for (let at = name; at !== null; at = items[at].parent) p = toParent(items[at], p);
  return p;
}
function attach(child, parent) {
  for (let at = parent; at !== null; at = items[at].parent)
    if (at === child) throw new Error(child + " cannot follow " + parent + ": it is above it already");
  items[child].parent = parent;
}
const tip = toWorld("hand", { x: 5, y: 0 });
console.log("tip of the hand:", tip.x.toFixed(1), tip.y.toFixed(1));
try { attach("cart", "hand"); } catch (error) { console.log(error.message); }
~~~

~~~text الناتج
tip of the hand: 120.0 15.0
cart cannot follow hand: it is above it already
~~~

[[attach]] بتمشي من الأب الجديد لفوق قبل ما تركّب: لو قابلت العنصر نفسه، يبقى كده هيبقى أب لنفسه و [[toWorld]] عمرها ما هتوصل لـ [[null]]. ارفض **قبل** ما تكتب، برسالة فيها الاسمين.

---

## ٥. الأب المقلوب كمراية

الحجم السالب ([[scaleX: -1]]) بيقلب الرسمة يمين وشمال. لو بتحوّل نقطة نقطة، كل حاجة بتطلع صح لوحدها. المشكلة لو بتجمع الزوايا الأول عشان ترسم صورة الابن مرة واحدة:

~~~js
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const arm = { x: 10, y: 0, angle: Math.PI / 6, scaleX: 1, scaleY: 1 }, tip = { x: 20, y: 0 };
const body = { x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1 }, flipped = { ...body, scaleX: -1 };
const byPoints = toParent(flipped, toParent(arm, tip));
console.log("normal                ", show(toParent(body, toParent(arm, tip))));
console.log("flipped, by the points", show(byPoints));
function combine(parent, child, minus) {
  const at = toParent(parent, child);
  return { ...at, angle: parent.angle + (minus ? -child.angle : child.angle), scaleX: parent.scaleX * child.scaleX, scaleY: parent.scaleY * child.scaleY };
}
console.log("angles added          ", show(toParent(combine(flipped, arm, false), tip)));
console.log("child angle reversed  ", show(toParent(combine(flipped, arm, true), tip)));
~~~

~~~text الناتج
normal                 (27.3, 10.0)
flipped, by the points (-27.3, 10.0)
angles added           (-27.3, -10.0)
child angle reversed   (-27.3, 10.0)
~~~

في المراية، اللي بيلف مع عقارب الساعة بيبان بيلف عكسها. فلو الأب مقلوب في محور واحد، زاوية الابن بتتطرح مش بتتجمع. والاختبار مش محتاج عينك: طرف الدراع المقلوب لازم يبقى نفس الأصل وعلامة [[x]] معكوسة، وده السطر التاني.

### وحاجة لازم متلفش

ضل كارت لازم يقع تحت يمين على الشاشة مهما الكارت لف. لو الضل بيترسم جوه الكارت وبعدين الكارت كله بيتلف، لف الإزاحة الأول بسالب الزاوية:

~~~js
const turn = (p, a) => ({ x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y });
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const shadow = { x: 6, y: 8 };
for (const degrees of [0, 90, 180]) {
  const a = (degrees * Math.PI) / 180;
  const naive = turn(shadow, a);
  const fixed = turn(turn(shadow, -a), a);
  console.log("card at", String(degrees).padStart(3), " drawn inside:", show(naive).padEnd(14), " turned back first:", show(fixed));
}
~~~

~~~text الناتج
card at   0  drawn inside: (6.0, 8.0)      turned back first: (6.0, 8.0)
card at  90  drawn inside: (-8.0, 6.0)     turned back first: (6.0, 8.0)
card at 180  drawn inside: (-6.0, -8.0)    turned back first: (6.0, 8.0)
~~~

---

## ٦. صورة: امشي من الناتج للأصل

عايز تكبّر صورة صغيرة. الطريقة الطبيعية: كل بكسل في الأصل حطه في مكانه الجديد. والنتيجة:

~~~js
const picture = ["......", ".AAAA.", ".A..A.", ".AAAA.", ".A....", ".A...."];
const size = 6, middle = (size - 1) / 2;
function rotate(degrees, scale) {
  const a = (degrees * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  const forward = Array.from({ length: size }, () => Array(size).fill("."));
  const inverse = Array.from({ length: size }, () => Array(size).fill("."));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const dx = x - middle, dy = y - middle;
      const toX = Math.round(middle + scale * (cos * dx - sin * dy)), toY = Math.round(middle + scale * (sin * dx + cos * dy));
      if (picture[y][x] !== "." && forward[toY]?.[toX]) forward[toY][toX] = picture[y][x];
      const fromX = Math.round(middle + (cos * dx + sin * dy) / scale), fromY = Math.round(middle + (-sin * dx + cos * dy) / scale);
      inverse[y][x] = picture[fromY]?.[fromX] ?? ".";
    }
  return forward.map((line, y) => line.join("") + "   " + inverse[y].join("")).join("\n");
}
console.log("source -> output   output <- source");
console.log(rotate(0, 1.6));
~~~

~~~text الناتج
source -> output   output <- source
A.AA.A   AAAAAA
......   A....A
A....A   A....A
A.AA.A   AAAAAA
......   AAAAAA
A.....   A.....
~~~

على الشمال فيه خروم: بكسلات الناتج أكتر من بكسلات الأصل، ففيه أماكن محدش راح لها. على اليمين العكس: لكل بكسل في **الناتج** اسأل «أنا جاي منين؟» بالتحويل العكسي، فمفيش خانة بتفوت. دي الطريقة اللي بيشتغل بيها أي محرك صور، واسمها inverse mapping.

---

## الخلاصة

| عايز | اعمل |
|---|---|
| جوه ← برّه | حجم، وبعدين لف، وبعدين نقل |
| برّه ← جوه | شيل النقل، وعكس اللف، واقسم على الحجم |
| تركيب على أب | [[toLocal]] مرة ساعة التركيب |
| حلقة | امشي لفوق قبل الكتابة، وارفض |
| اختبار | رايح جاي بسماحية |
| تكبير صورة | من الناتج للأصل |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب في دماغك:** النقطة [[(3, 1)]] بعد لفة ٩٠ درجة، و ١٨٠، و ٢٧٠. من غير [[sin]] و [[cos]].`, done: R`التلاتة طلعوا صح، وعندك قاعدة لكل لفة.`, sol: R`~~~js
const turn = (p, degrees) => {
  const a = (degrees * Math.PI) / 180;
  return { x: Math.cos(a) * p.x - Math.sin(a) * p.y, y: Math.sin(a) * p.x + Math.cos(a) * p.y };
};
for (const degrees of [90, 180, 270]) {
  const p = turn({ x: 3, y: 1 }, degrees);
  console.log(degrees, Math.round(p.x), Math.round(p.y));
}
~~~

~~~text الناتج
90 -1 3
180 -3 -1
270 1 -3
~~~

٩٠: [[(x, y)]] بتبقى [[(-y, x)]]. و ١٨٠: العلامتين بيتقلبوا. و ٢٧٠: [[(y, -x)]]. القواعد دي بتكشف غلطة العلامة بسرعة: لو كتبت المعادلة ومش متأكد، جرّبها على [[(3, 1)]] وبص هل طلعت [[(-1, 3)]].` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** كارت المفروض يلف في مكانه، بس بيلف في دايرة كبيرة حوالين ركن الصفحة:
~~~js
ctx.rotate(angle);
ctx.translate(card.x, card.y);
ctx.fillRect(-40, -25, 80, 50);
~~~
صلّحه، واشرح ليه [[fillRect]] بتبدأ من سالب.`, done: R`الكارت بيلف حوالين منتصفه، وقلت الجملة اللي فيها «اللف حوالين الصفر».`, sol: R`~~~js
ctx.save();
ctx.translate(card.x, card.y);
ctx.rotate(angle);
ctx.fillRect(-40, -25, 80, 50);
ctx.restore();
~~~

في canvas أوامر التحويل بتتكتب من برّه لجوه: انقل الصفر لمكان الكارت، وبعدين لف حواليه. و [[(-40, -25)]] نص العرض ونص الطول بالسالب، عشان **منتصف** المستطيل يبقى على الصفر؛ لو بدأت من [[(0, 0)]] هيلف حوالين ركنه. و [[save]] و [[restore]] عشان التحويل ميفضلش على الرسمة اللي بعدها.

اتأكد بالحساب من [[ctx.getTransform().transformPoint(new DOMPoint(0, 0))]]: مع [[card = { x: 200, y: 100 }]] وزاوية ٩٠، الترتيب الغلط بيحط المنتصف عند [[(-100, 200)]]، والصح عند [[(200, 100)]] (اتقاست في Chrome).` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** لـ [[toParent]] و [[toLocal]]: ٥٠٠ وضع عشوائي بأحجام موجبة وسالبة، والرايح جاي بسماحية [[1e-6]]. وبعدين اقلب علامة واحدة في [[toLocal]] واتأكد إن الاختبار بيقع.`, done: R`الاختبار بيعدّي على السليم، وبيقع على النسخة المكسورة، وبيطبع أول وضع وقع عنده.`, sol: R`~~~js
let seed = 4;
const random = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const backWith = sign => (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), dx = p.x - o.x, dy = p.y - o.y;
  return { x: (cos * dx + sin * dy) / o.scaleX, y: (sign * sin * dx + cos * dy) / o.scaleY };
};
function roundTrip(toLocal) {
  for (let i = 1; i <= 500; i++) {
    const size = () => (1 + random()) * (random() < 0.5 ? -1 : 1);
    const place = { x: random() * 500, y: random() * 500, angle: random() * 7, scaleX: size(), scaleY: size() };
    const p = { x: random() * 100, y: random() * 100 }, back = toLocal(place, toParent(place, p));
    if (Math.hypot(back.x - p.x, back.y - p.y) > 1e-6) return "fails at place " + i + ", angle " + place.angle.toFixed(2);
  }
  return "500 places pass";
}
console.log("toLocal:       ", roundTrip(backWith(-1)));
console.log("one sign wrong:", roundTrip(backWith(1)));
~~~

~~~text الناتج
toLocal:        500 places pass
one sign wrong: fails at place 1, angle 1.54
~~~

كسر الكود عن قصد هو اللي بيثبت إن الاختبار بيشوف حاجة. واختيار الحجم [[1 + random()]] بعلامة عشوائية مقصود: لو سمحت بصفر، القسمة هتطلع [[Infinity]] والاختبار هيقع لسبب تاني.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز يسجّل مكان كل عنصر على الصفحة (العالمي) بدل المحلي، ويقول «أسهل في الرسم». اكتب في ٤ سطور: إيه اللي هيبقى أسهل، وإيه اللي هيبوظ لما الأب يلف ١٠٠٠ مرة بزاوية صغيرة؟`, done: R`ذكرت إن كل الأبناء لازم تتعدّل مع كل حركة، وإن الغلط الصغير بيتجمع.`, sol: R`إجابة نموذجية:

«الرسم فعلًا هيبقى أسهل: مفيش تحويل. بس أي حركة للأب لازم تعدّل كل الأبناء وأبنائهم، ولو نسينا واحد هيتفك من مكانه. والأخطر إن كل تعديل فيه تقريب صغير بيتكتب فوق اللي قبله، فبعد آلاف اللفات الشكل بيبعد عن أصله. مع المحلي بنعدّل زاوية واحدة، والأبناء مبتتلمسش، والحساب كل مرة من الأرقام الأصلية.»

القاعدة العامة: خزّن اللي **مبيتغيّرش**، واحسب الباقي.` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function toParent(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const x = p.x * place.scaleX, y = p.y * place.scaleY;
  return { x: place.x + cos * x - sin * y, y: place.y + sin * x + cos * y };
}
function toLocal(place, p) {
  const cos = Math.cos(place.angle), sin = Math.sin(place.angle);
  const dx = p.x - place.x, dy = p.y - place.y;
  return { x: (cos * dx + sin * dy) / place.scaleX, y: (-sin * dx + cos * dy) / place.scaleY };
}
const show = p => "(" + p.x.toFixed(2) + ", " + p.y.toFixed(2) + ")";
const cart = { x: 100, y: 50, angle: Math.PI / 2, scaleX: 2, scaleY: 2 };
const flag = { x: 10, y: 0 };
const onScreen = toParent(cart, flag);
console.log("flag in the cart ", show(flag));
console.log("flag on the page ", show(onScreen));
console.log("and back again   ", show(toLocal(cart, onScreen)));`,
              expect: [R`flag on the page  (100.00, 70.00)`, R`and back again    (10.00, 0.00)`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const toParent = (o, p) => {
  const cos = Math.cos(o.angle), sin = Math.sin(o.angle), x = p.x * o.scaleX, y = p.y * o.scaleY;
  return { x: o.x + cos * x - sin * y, y: o.y + sin * x + cos * y };
};
const show = p => "(" + p.x.toFixed(1) + ", " + p.y.toFixed(1) + ")";
const arm = { x: 10, y: 0, angle: Math.PI / 6, scaleX: 1, scaleY: 1 }, tip = { x: 20, y: 0 };
const body = { x: 0, y: 0, angle: 0, scaleX: 1, scaleY: 1 }, flipped = { ...body, scaleX: -1 };
const byPoints = toParent(flipped, toParent(arm, tip));
console.log("normal                ", show(toParent(body, toParent(arm, tip))));
console.log("flipped, by the points", show(byPoints));
function combine(parent, child, minus) {
  const at = toParent(parent, child);
  return { ...at, angle: parent.angle + (minus ? -child.angle : child.angle), scaleX: parent.scaleX * child.scaleX, scaleY: parent.scaleY * child.scaleY };
}
console.log("angles added          ", show(toParent(combine(flipped, arm, false), tip)));
console.log("child angle reversed  ", show(toParent(combine(flipped, arm, true), tip)));`,
              expect: [R`child angle reversed   (-27.3, 10.0)`] },
          ],
        },
        {
          cmd: "تنعيم القراءات (EMA و One Euro)",
          title: "تشيل الرعشة من غير ما الحركة تتأخر: من المتوسط لـ One Euro filter",
          learn: R`تنعّم قراءات بترعش (قلم، ماوس، GPS، حساس حرارة) بسطر واحد، وتقيس تمن التنعيم بالبكسل، وتخلي قوة التنعيم تتغير مع السرعة، وتظبطها على الوقت مش على عدد القراءات.`,
          out: R`جدول فيه الرعشة والتأخير لكل طريقة، و One Euro واخد أحسن الاتنين.`,
          ref: [
            { t: "1€ Filter (Casiez, Roussel, Vogel): الصفحة الرسمية والمعادلات", url: "https://gery.casiez.net/1euro/" },
          ],
          pre: [
            { to: "dsa/lerp و easing", why: R`السطر [[s + alpha * (v - s)]] هو lerp، والهدف بيتحرك` },
            { to: "dsa/fixed sliding window", why: R`متوسط آخر N قراية هو window بيتزحلق` },
          ],
          desc: R`أي حساس بيرعش: القلم واقف مكانه والقراءات ١٠٠، ١٠٢، ٩٩، ١٠١. لو رسمت القراءات زي ما هي الخط يطلع مهزوز. فبننعّم: كل قيمة جديدة خليط من القراية والقيمة اللي قبلها.

بس التنعيم له تمن: **التأخير**. كل ما الخليط ياخد من القديم أكتر، الرسمة تمشي ورا إيدك. الدرس بيقيس الاتنين مع بعض، وبعدين يستخدم فكرة بسيطة وذكية: الرعشة بتبان وانت بطيء، والتأخير بيبان وانت سريع. يبقى **نعّم جامد وانت بطيء، وسيب وانت سريع**. ده One Euro filter.`,
          example: R`function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));

function oneEuro({ minCutoff = 1, beta = 0.01, speedCutoff = 1 } = {}) {
  const smoothValue = lowPass(), smoothSpeed = lowPass();
  let previous = null;
  return (value, dt) => {
    const rawSpeed = previous === null ? 0 : (value - previous) / dt;
    previous = value;
    const speed = smoothSpeed(rawSpeed, alphaFor(speedCutoff, dt));
    const cutoff = minCutoff + beta * Math.abs(speed);
    return smoothValue(value, alphaFor(cutoff, dt));
  };
}

const filter = oneEuro();
console.log([100, 102, 99, 101, 100, 98].map(v => filter(v, 1 / 100).toFixed(2)).join("  "));`,
          lines: [
            R`فلتر صغير بيفتكر آخر قيمة طلّعها. كل نداء لـ [[lowPass()]] بيعمل فلتر مستقل بذاكرته (closure).`,
            R`لسه مفيش قيمة قديمة.`,
            R`القيمة الجديدة = القديمة + جزء [[alpha]] من الفرق. أول قراية بتعدّي زي ما هي. والقوسين حوالين [[last = ...]] بيخزّنوا ويرجّعوا في نفس السطر.`,
            R`نهاية الفلتر.`,
            R`بيحوّل «تردد القطع» ([[cutoff]] بالهرتز) لـ [[alpha]]، حسب الوقت بين القرايتين [[dt]]. تردد أقل = تنعيم أقوى.`,
            R`إعدادات One Euro: [[minCutoff]] التنعيم وانت واقف، و [[beta]] قد إيه يخف مع السرعة، و [[speedCutoff]] تنعيم السرعة نفسها. والـ [[= {}]] عشان تنفع من غير أي إعدادات.`,
            R`فلترين: واحد للقيمة، وواحد للسرعة.`,
            R`القراية اللي فاتت، عشان نحسب منها السرعة.`,
            R`الدالة اللي هتستخدمها: القراية، والوقت اللي فات من اللي قبلها بالثواني.`,
            R`السرعة = الفرق ÷ الوقت (بكسل في الثانية). أول مرة 0.`,
            R`احفظ القراية للمرة الجاية.`,
            R`نعّم السرعة، لأن الرعشة بتعمل سرعة كدابة.`,
            R`قلب الفكرة: كل ما السرعة تزيد، تردد القطع يعلى، يعني تنعيم أقل. [[Math.abs]] عشان الاتجاه مش مهم.`,
            R`نعّم القيمة بالقوة اللي لسه حاسبينها.`,
            R`نهاية الدالة اللي جوه.`,
            R`نهاية [[oneEuro]].`,
            R`فلتر واحد بالإعدادات الافتراضية، وهيفتكر بين النداءات.`,
            R`٦ قراءات بترعش حوالين ١٠٠، كل واحدة بعد ١ على ١٠٠ من الثانية.`,
          ],
          try: R`شغّل المثال. وبعدين جرّب عدو تاني: قراية واحدة طايرة. حساس حرارة قال [[20.1, 20.0, 20.2, 85.0, 20.1, 20.3, 20.2, 20.1]]. نعّمها بـ EMA بـ [[alpha = 0.3]]، وبالوسيط (median) لآخر ٣، وقارن.`,
          sol: R`القراءات بين ٩٨ و ١٠٢، والناتج بين ٩٩.٩٧ و ١٠٠.١٣:

~~~text الناتج
100.00  100.13  100.06  100.12  100.11  99.97
~~~

والقراية الطايرة:

~~~text الناتج
readings     20.1  20.0  20.2  85.0  20.1  20.3  20.2  20.1
ema 0.3      20.1  20.1  20.1  39.6  33.7  29.7  26.9  24.8
median of 3  20.1  20.1  20.1  20.2  20.2  20.3  20.2  20.2
~~~

الـ EMA صدّق الـ ٨٥ وفضل متأثر بيها ٥ قراءات. الوسيط رماها، لأنه بيرتّب آخر ٣ وياخد اللي في النص، والطاير عمره ما يبقى في النص. فاختار حسب نوع الغلط: رعشة صغيرة حوالين القيمة الصح = EMA أو One Euro. قراية غلط خالص = وسيط الأول، وبعدين نعّم.`,
          solCode: R`const readings = [20.1, 20.0, 20.2, 85.0, 20.1, 20.3, 20.2, 20.1];
let s = null;
const ema = readings.map(v => (s = s === null ? v : s + 0.3 * (v - s)));
const median = readings.map((_, i) => {
  const three = readings.slice(Math.max(0, i - 2), i + 1).sort((a, b) => a - b);
  return three[Math.floor(three.length / 2)];
});
const row = values => values.map(v => v.toFixed(1).padStart(6)).join("");
console.log("readings   " + row(readings));
console.log("ema 0.3    " + row(ema));
console.log("median of 3" + row(median));`,
          flag: "script",
          deep: {
            why: R`نفس المشكلة في حتت كتير: مؤشر بيمشي ورا إيدك، ورقم سرعة نت بيرقص في الواجهة، ونقطة على الخريطة بتنط، ومقياس صوت. الناس بتزوّد التنعيم لحد ما الرعشة تختفي، وبعدين يجي لها شكوى «بقى تقيل»، وترجع تقلله. اللي بيقيس الاتنين مع بعض بيخرج من الدايرة دي.`,
            how: R`الـ EMA (exponential moving average) بيفتكر قيمة واحدة بس، مش آخر N قراية. كل قراية تأثيرها بيقل مع الوقت: بعد خطوة [[1 - alpha]] منها، وبعد خطوتين [[(1 - alpha) ** 2]].

و [[alpha]] بتتحسب من تردد القطع: [[alpha = 1 / (1 + tau / dt)]] و [[tau = 1 / (2 * PI * cutoff)]]. ده بيخلي الإعداد «بالهرتز» ومش مرتبط بعدد القراءات في الثانية.`,
            when: R`قلم وماوس وإيد وكاميرا: One Euro. رقم بيتعرض للمستخدم (سرعة تحميل، وقت باقي): EMA بسيط كفاية. قراءات فيها قيم طايرة: وسيط قبل أي حاجة. تحليل بعد ما البيانات كلها جت: متستخدمش أي واحد من دول، خد متوسط من الناحيتين (قبل وبعد) فميبقاش فيه تأخير أصلًا.`,
            mistakes: R`تثبّت [[alpha]] وتنسى إن جهاز تاني بيبعت قراءات أكتر. وتظبط [[beta]] على زوم ١٠٠٪ بس. وتنعّم اللي هيتحفظ وترمي الأصل، فمتقدرش ترجع. وتبدأ الفلتر من 0 بدل أول قراية، فالخط يبدأ من ركن الصفحة. وتقيس الرعشة بس من غير التأخير.`,
          },
          teach: R`## المشكلة، والمحاولة الأولى

أول فكرة في دماغ أي حد: متوسط آخر ٥ قراءات. بتشتغل، وبتأخّر. ليه؟ لأن من الخمسة فيه أربعة **قديمين**، فالمتوسط هو مكانك من شوية.

الأخف منها سطر واحد اسمه EMA (اختصار exponential moving average، متوسط بينسى القديم بالتدريج): امشي جزء ثابت من المسافة ناحية القراية الجديدة.

~~~js
let smooth = null;
for (const reading of [100, 100, 200, 200, 200, 200, 200]) {
  smooth = smooth === null ? reading : smooth + 0.3 * (reading - smooth);
  console.log("reading", reading, " smooth", smooth.toFixed(1));
}
~~~

~~~text الناتج
reading 100  smooth 100.0
reading 100  smooth 100.0
reading 200  smooth 130.0
reading 200  smooth 151.0
reading 200  smooth 165.7
reading 200  smooth 176.0
reading 200  smooth 183.2
~~~

القراية نطت من ١٠٠ لـ ٢٠٠. الناتج مشي ٣٠٪ من الفرق، وبعدين ٣٠٪ من الباقي، وهكذا. بعد ٥ قراءات لسه عند ١٨٣. ده هو التأخير بعينه.

---

## ١. قيس الاتنين مع بعض

معمل بتجربتين: قلم **واقف** بيرعش بكسلين في أي ناحية (نقيس الرعشة اللي فضلت)، وقلم **سريع** ماشي ١٥٠٠ بكسل في الثانية من غير رعشة (نقيس الناتج متأخر عنه كام بكسل):

~~~js
const DT = 1 / 100;
let seed = 11;
const noise = size => { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed / 2147483648 - 0.5) * 2 * size; };
const still = Array.from({ length: 300 }, () => 500 + noise(2));
const fast = Array.from({ length: 300 }, (_, i) => i * DT * 1500);

const none = () => v => v;
const average = n => () => { const box = []; return v => { box.push(v); if (box.length > n) box.shift(); return box.reduce((a, b) => a + b) / box.length; }; };
const ema = alpha => () => { let s = null; return v => (s = s === null ? v : s + alpha * (v - s)); };
const alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
const euro = (minCutoff, beta) => () => {
  let value = null, speed = 0, previous = null;
  return v => {
    const raw = previous === null ? 0 : (v - previous) / DT;
    previous = v;
    speed += alphaFor(1) * (raw - speed);
    return (value = value === null ? v : value + alphaFor(minCutoff + beta * Math.abs(speed)) * (v - value));
  };
};
function measure(name, make) {
  const calm = make(), a = still.map(v => calm(v)).slice(100);
  const run = make(), b = fast.map(v => run(v));
  const shake = Math.max(...a) - Math.min(...a);
  const behind = fast[299] - b[299];
  console.log(name.padEnd(22), "shake", shake.toFixed(2).padStart(5), "px | behind", behind.toFixed(1).padStart(6), "px");
}
measure("no filter", none);
measure("average of 5", average(5));
measure("average of 20", average(20));
measure("ema 0.3", ema(0.3));
measure("ema 0.06", ema(0.06));
measure("one euro 1 / 0.01", euro(1, 0.01));
measure("one euro 1 / 0.05", euro(1, 0.05));
~~~

~~~text الناتج
no filter              shake  3.94 px | behind    0.0 px
average of 5           shake  2.48 px | behind   30.0 px
average of 20          shake  0.98 px | behind  142.5 px
ema 0.3                shake  2.25 px | behind   35.0 px
ema 0.06               shake  0.70 px | behind  235.0 px
one euro 1 / 0.01      shake  0.74 px | behind   14.9 px
one euro 1 / 0.05      shake  0.89 px | behind    3.1 px
~~~

بص على الأربع سطور اللي في النص: كل ما الرعشة تقل، التأخير يزيد. متوسط ٢٠ قراية شال ٣ أرباع الرعشة وأخّر الخط ١٤٢ بكسل، يعني حوالي ٤ سنتي على شاشة عادية. مفيش رقم [[alpha]] بيكسب الاتنين.

وآخر سطرين كسروا القاعدة دي: رعشة أقل من بكسل، وتأخير ١٥ أو ٣ بكسل.

---

## ٢. ليه One Euro كسبت؟

لأنها مش بتستخدم [[alpha]] واحدة. بص على السطر ده:

~~~js
const cutoff = minCutoff + beta * Math.abs(speed);
~~~

| الحالة | السرعة | cutoff | النتيجة |
|---|---|---|---|
| واقف وبيرعش | حوالي 0 بعد تنعيمها | حوالي [[minCutoff]] = 1 | تنعيم جامد، والتأخير مش باين لأنك أصلًا واقف |
| ماشي بسرعة ١٥٠٠ | ١٥٠٠ | [[1 + 0.01 * 1500]] = 16 | تنعيم خفيف، والرعشة مش باينة لأنك بتتحرك |

### تظبطها في خطوتين

1. [[beta = 0]]، وامسك القلم ثابت، وقلل [[minCutoff]] لحد ما الرعشة تروح.
2. حرّك بسرعة، وزوّد [[beta]] لحد ما التأخير ميبقاش مضايق.

ده الترتيب المكتوب في الصفحة الرسمية للفلتر. ولو عكسته هتلف حوالين نفسك.

---

## ٣. حالة: ناعم عندي ومهزوز عند غيري

نفس الكود، وجهاز بيبعت ٦٠ قراية في الثانية وجهاز ٢٤٠:

~~~js
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function after(seconds, rate, alphaOf) {
  let s = 0;
  for (let i = 0; i < seconds * rate; i++) s += alphaOf(1 / rate) * (100 - s);
  return s.toFixed(1);
}
for (const rate of [60, 120, 240])
  console.log(String(rate).padStart(3), "readings/s:  fixed alpha 0.1 ->", after(0.1, rate, () => 0.1), "  alpha from dt ->", after(0.1, rate, dt => alphaFor(1.5, dt)));
~~~

~~~text الناتج
 60 readings/s:  fixed alpha 0.1 -> 46.9   alpha from dt -> 58.3
120 readings/s:  fixed alpha 0.1 -> 71.8   alpha from dt -> 59.6
240 readings/s:  fixed alpha 0.1 -> 92.0   alpha from dt -> 60.3
~~~

[[alpha]] الثابتة بتتطبق مرة لكل قراية، فاللي بيبعت ٢٤٠ وصل ٩٢ في عُشر ثانية والتاني ٤٧: يعني عند واحد تنعيم خفيف وعند التاني تقيل. ولما [[alpha]] بتتحسب من [[dt]] الأرقام بتقرّب من بعض (٥٨ و ٦٠ و ٦٠). دي نفس غلطة «قرّب ١٠٪ كل فريم» في درس الـ easing.

---

## ٤. فخ الزوم

المستخدم قرّب ١٦ مرة عشان يرسم تفاصيل، والقلم بقى يتأخر:

~~~js
const DT = 1 / 100, alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
function behind(zoom, beta) {
  let value = 0, speed = 0, previous = 0, now = 0;
  for (let i = 1; i < 300; i++) {
    now = (i * DT * 1500) / zoom;
    speed += alphaFor(1) * ((now - previous) / DT - speed);
    previous = now;
    value += alphaFor(1 + beta * Math.abs(speed)) * (now - value);
  }
  return ((now - value) * zoom).toFixed(1);
}
for (const zoom of [1, 4, 16]) console.log("zoom", String(zoom).padStart(2), " behind on the screen:", behind(zoom, 0.01), "px,  with beta * zoom:", behind(zoom, 0.01 * zoom), "px");
~~~

~~~text الناتج
zoom  1  behind on the screen: 14.9 px,  with beta * zoom: 14.9 px
zoom  4  behind on the screen: 50.3 px,  with beta * zoom: 14.9 px
zoom 16  behind on the screen: 123.2 px,  with beta * zoom: 14.9 px
~~~

الفلتر شغال على إحداثيات **الرسمة**، ومع زوم ١٦ حركة ١٥٠٠ بكسل على الشاشة بقت ٩٤ وحدة بس على الرسمة. السرعة اللي بيشوفها قلت، فافتكرك بطيء ونعّم جامد. [[beta]] وحدتها «لكل بكسل في الثانية»، فلو البكسل اتغير معناه لازم تتضرب في الزوم. القاعدة: أي إعداد ليه وحدة، اسأل الوحدة دي بتتغير مع إيه.

---

## الخلاصة

| عندك | استخدم |
|---|---|
| رقم بيرقص في الواجهة | EMA: [[s += alpha * (v - s)]] |
| قلم أو إيد أو كاميرا | One Euro |
| قراية طايرة | median لآخر ٣ أو ٥ |
| أجهزة بسرعات مختلفة | [[alpha]] من [[dt]] |
| زوم | [[beta * zoom]] |
| قبل ما تختار | قيس الرعشة **و** التأخير |`,
          practice: [
            { lvl: 'سريع', t: R`**احسب:** EMA بـ [[alpha = 0.5]]، والقيمة الحالية ١٠، وجت ٣ قراءات كلهم ٢٠. الناتج بعد كل واحدة؟ وهيوصل ٢٠ إمتى؟`, done: R`التلات أرقام صح، وقلت ليه «عمره ما يوصل بالظبط» نظريًا.`, sol: R`~~~js
let s = 10;
for (const reading of [20, 20, 20]) { s = s + 0.5 * (reading - s); console.log(s); }
~~~

~~~text الناتج
15
17.5
18.75
~~~

كل مرة بيقطع نص الباقي، فالباقي ٥ وبعدين ٢.٥ وبعدين ١.٢٥. نظريًا بيقرّب للأبد. ولو الواجهة لازم تقف (عشان متفضلش ترسم)، حط شرط: لو الفرق أقل من [[0.01]] خد القيمة نفسها.` },
            { lvl: 'تطبيق', t: R`**ابني وقيس:** البديل القديم اسمه «الحبل»: سن القلم مربوط بحبل طوله ١٠ بكسل، ومش بيتحرك غير لما الإيد تبعد أكتر من كده. اكتبه، وقيس التأخير على ٢٠٠ و ٢٠٠٠ بكسل في الثانية.`, done: R`عرفت التأخير بيساوي إيه، وليه الناس اشتكت منه.`, sol: R`~~~js
function deadZone(length) {
  let tip = null;
  return value => {
    if (tip === null) tip = value;
    const away = value - tip;
    if (Math.abs(away) > length) tip = value - Math.sign(away) * length;
    return tip;
  };
}
const still = deadZone(10), moving = deadZone(10);
console.log("shaking:", [100, 103, 98, 101, 97].map(v => still(v)).join(" "));
console.log("slow:   ", [0, 5, 10, 15, 20, 25, 30].map(v => moving(v)).join(" "));
for (const speed of [200, 2000]) {
  const rope = deadZone(10);
  let last = 0, tip = 0;
  for (let i = 0; i <= 100; i++) { last = (i * speed) / 100; tip = rope(last); }
  console.log("speed", speed, "px/s, behind", last - tip, "px");
}
~~~

~~~text الناتج
shaking: 100 100 100 100 100
slow:    0 0 0 5 10 15 20
speed 200 px/s, behind 10 px
speed 2000 px/s, behind 10 px
~~~

الرعشة راحت خالص، بس التأخير طول الحبل **مهما كانت السرعة**. حتى في الحركة البطيئة الدقيقة السن وراك ١٠ بكسل. ينفع لما التأخير الثابت مقصود (خط زخرفي ناعم)، ومش كإعداد افتراضي للكتابة.` },
            { lvl: 'تطبيق', t: R`**refactor:** كاميرا لعبة بتمشي ورا اللاعب بـ [[camera += (player - camera) * 0.1]] كل فريم. خلّيها تدّي نفس النتيجة على ٣٠ و ٦٠ و ١٤٤ فريم.`, done: R`بعد نص ثانية الأرقام التلاتة قريبة من بعض أو متساوية.`, sol: R`~~~js
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
function follow(rate, step) {
  let camera = 0;
  for (let i = 0; i < rate / 2; i++) camera = step(camera, 100, 1 / rate);
  return camera.toFixed(1);
}
const perFrame = (x, target) => x + 0.1 * (target - x);
const byTime = (x, target, dt) => x + (1 - Math.exp(-6 * dt)) * (target - x);
const lowPass = (x, target, dt) => x + alphaFor(1, dt) * (target - x);
for (const rate of [30, 60, 144]) console.log(String(rate).padStart(3), "fps  per frame", follow(rate, perFrame), " 1 - e^(-6 dt)", follow(rate, byTime), " cutoff 1 Hz", follow(rate, lowPass));
~~~

~~~text الناتج
 30 fps  per frame 79.4  1 - e^(-6 dt) 95.0  cutoff 1 Hz 94.2
 60 fps  per frame 95.8  1 - e^(-6 dt) 95.0  cutoff 1 Hz 95.0
144 fps  per frame 99.9  1 - e^(-6 dt) 95.0  cutoff 1 Hz 95.4
~~~

[[1 - Math.exp(-6 * dt)]] هي الصيغة الدقيقة: الباقي بيقل بنفس النسبة في نفس الوقت مهما قسمته على كام فريم، فالتلات أرقام متطابقين. ومعادلة [[cutoff]] تقريب ليها، بيقرّب كل ما [[dt]] تصغر. الـ ٦ معناها السرعة: أكبر = كاميرا أسرع.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز ينعّم خط بعد ما المستخدم خلّص رسمه (النقط كلها موجودة)، وبيسأل يستخدم One Euro بأنهي أرقام. رد عليه في ٣ سطور.`, done: R`قلت له إن المشكلة مش الأرقام، وإن فيه حل من غير تأخير.`, sol: R`إجابة نموذجية:

«One Euro معمولة للحالة اللي مش عارف فيها اللي جاي. انت عندك النقط كلها، فكل نقطة تقدر تاخد متوسطها من اللي قبلها **واللي بعدها** ([[(a + 2 * b + c) / 4]] وتكررها مرتين تلاتة)، وكده مفيش تأخير في أي اتجاه. بس ثبّت أول نقطة وآخر نقطة والأركان الحادة، وإلا الخط هيقصر والزوايا هتتدوّر. واحفظ النقط الأصلية جنب الناتج عشان تقدر تغيّر قوة التنعيم بعدين.»` },
          ],
          ci: [
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`function lowPass() {
  let last = null;
  return (value, alpha) => (last = last === null ? value : last + alpha * (value - last));
}
const alphaFor = (cutoff, dt) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));

function oneEuro({ minCutoff = 1, beta = 0.01, speedCutoff = 1 } = {}) {
  const smoothValue = lowPass(), smoothSpeed = lowPass();
  let previous = null;
  return (value, dt) => {
    const rawSpeed = previous === null ? 0 : (value - previous) / dt;
    previous = value;
    const speed = smoothSpeed(rawSpeed, alphaFor(speedCutoff, dt));
    const cutoff = minCutoff + beta * Math.abs(speed);
    return smoothValue(value, alphaFor(cutoff, dt));
  };
}

const filter = oneEuro();
console.log([100, 102, 99, 101, 100, 98].map(v => filter(v, 1 / 100).toFixed(2)).join("  "));`,
              expect: [R`100.00  100.13  100.06  100.12  100.11  99.97`] },
            { os: ["ubuntu","macos","windows"], sh: "node", run: R`const DT = 1 / 100;
let seed = 11;
const noise = size => { seed = (seed * 1103515245 + 12345) % 2147483648; return (seed / 2147483648 - 0.5) * 2 * size; };
const still = Array.from({ length: 300 }, () => 500 + noise(2));
const fast = Array.from({ length: 300 }, (_, i) => i * DT * 1500);

const none = () => v => v;
const average = n => () => { const box = []; return v => { box.push(v); if (box.length > n) box.shift(); return box.reduce((a, b) => a + b) / box.length; }; };
const ema = alpha => () => { let s = null; return v => (s = s === null ? v : s + alpha * (v - s)); };
const alphaFor = cutoff => 1 / (1 + 1 / (2 * Math.PI * cutoff * DT));
const euro = (minCutoff, beta) => () => {
  let value = null, speed = 0, previous = null;
  return v => {
    const raw = previous === null ? 0 : (v - previous) / DT;
    previous = v;
    speed += alphaFor(1) * (raw - speed);
    return (value = value === null ? v : value + alphaFor(minCutoff + beta * Math.abs(speed)) * (v - value));
  };
};
function measure(name, make) {
  const calm = make(), a = still.map(v => calm(v)).slice(100);
  const run = make(), b = fast.map(v => run(v));
  const shake = Math.max(...a) - Math.min(...a);
  const behind = fast[299] - b[299];
  console.log(name.padEnd(22), "shake", shake.toFixed(2).padStart(5), "px | behind", behind.toFixed(1).padStart(6), "px");
}
measure("no filter", none);
measure("average of 5", average(5));
measure("average of 20", average(20));
measure("ema 0.3", ema(0.3));
measure("ema 0.06", ema(0.06));
measure("one euro 1 / 0.01", euro(1, 0.01));
measure("one euro 1 / 0.05", euro(1, 0.05));`,
              expect: [R`one euro 1 / 0.05      shake  0.89 px | behind    3.1 px`] },
          ],
        },
      ]
    },
]);
