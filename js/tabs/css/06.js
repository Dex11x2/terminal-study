// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الفورم: كل أنواع الحقول والأخطاء",
      pre: [
        { to: "css/form و label", why: R`الـ label و for و required والـ submit اللي الوحدة دي بتبني عليهم` },
      ],
      projects: [
        { lvl: 'صغير', dir: "bmi-calc", site: 1, pic: "bmi-calc", t: R`حاسبة BMI`, what: R`صفحة «ميزان»: فورم فيه الوزن ([[type="number"]] و [[min="20"]] و [[max="300"]] و [[step="0.1"]]) والطول بالسنتي، والنتيجة في [[<output>]] عليه [[aria-live="polite"]] بتتحدّث مع كل [[input]]، وجنبها التصنيف (نحيف، طبيعي، زيادة)، وتحت الفورم التصنيفات التلاتة في [[<dl>]]. الشكل جاهز: النتيجة بتطلع على شاشة ميزان حمام. شغلك الـ HTML والحساب في [[js/bmi.js]]. من دروس «textarea و date و number» و «Constraint Validation API».`, tree: R`bmi-calc/ | فولدر المشروع
  index.html | الفورم والنتيجة (شغلك)
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    bmi.js | الحساب ورسالة الخطأ (شغلك) | لوحده عشان الـ HTML يفضل صفحة تتقري
  css/ | ملفات الشكل | برّه الـ HTML، فكل صفحات الموقع بتاخد نفس الشكل من ملف واحد
    site.css | الميزان وشريط القياس (جاهز)
  images/ | الرسومات | الـ css بيوصلها بـ ../images لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    plate.svg | لوح الميزان | خلفية النتيجة من الـ css، مش <img>
    tape.svg | شريط القياس | حتة صغيرة بتتكرر بعرض الصفحة`, done: R`70 كيلو و 175 سم بيطلّعوا 22.9 «طبيعي»، والحقل الفاضي أو 500 كيلو بيطلّع رسالة المتصفح ([[rangeOverflow]]) ومفيش رقم غلط في النتيجة، وكتابة حرف [[e]] لوحده في الوزن مش بتكسر الحساب ([[validity.badInput]]).`, ext: R`لوّن خانة التصنيف اللي الزائر فيها: حط [[class]] على الـ [[<div>]] الصح من [[update()]]، واكتبله لون في ملف css تاني بتاعك.`, ready: R`الأسماء اللي التصميم مستنيها: الفورم [[id="bmi"]]، والنتيجة جوه [[class="result"]] بالترتيب: [[<output>]] وبعده [[id="kind"]] وبعده [[class="msg"]]، والـ [[<dl>]] عليها [[class="zones"]] وكل صف فيها جوه [[<div>]].

~~~css css/site.css
/* تصميم «ميزان»: النتيجة شاشة ميزان حمام، والتصنيف شريط قياس. */
:root { --ink: #1f2a37; --pink: #ff9aa9; --cool: #dfe7ec; --soft: #4a5a69; --bad: #a3182c }
* { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--cool); color: var(--ink); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
h1, p, dl, dd { margin: 0 }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px }

header { padding: 18px max(20px, calc(50% - 540px)) 74px; background: url("../images/tape.svg") 0 100% / 200px 56px repeat-x, #fff }
header a { display: inline-flex; align-items: center; gap: 12px; color: inherit; font-size: 24px; font-weight: 900; text-decoration: none }

main { display: grid; align-content: center; gap: 44px; width: min(1080px, 100% - 40px); margin: 0 auto; padding: 48px 0 }
#bmi { display: grid; grid-template-columns: 1fr minmax(0, 420px); align-content: center; gap: 20px 72px }
#bmi > * { grid-column: 1 }
h1 { font-size: clamp(38px, 5vw, 60px); font-weight: 900; line-height: 1.25 }
.lead { max-width: 38ch; margin-bottom: 8px; color: var(--soft); font-size: 20px }
label { display: grid; grid-template-columns: 1fr 190px; align-items: center; gap: 12px; padding: 12px 0; border-top: 2px solid #b9c7d1; font-size: 20px; font-weight: 700 }
input { width: 100%; padding: 6px 14px; border: 2px solid var(--ink); border-radius: 10px; background: #fff; color: inherit; font: 700 30px/1.5 Consolas, monospace; text-align: center }
input:invalid { border-color: var(--bad); color: var(--bad) }

/* الميزان: .result لوح الميزان، و output الشاشة اللي فوق */
#bmi .result { display: flex; flex-direction: column; grid-area: 1 / 2 / span 5; align-items: center; align-self: center; aspect-ratio: 1; padding: 11% 10% 0; background: url("../images/plate.svg") 50% / 100% no-repeat }
output { min-width: 200px; padding: 2px 20px; border: 6px solid var(--ink); border-radius: 14px; background: #d3e2b0; font: 700 54px/1.35 Consolas, monospace; text-align: center }
#kind { min-height: 1.6em; font-size: 24px; font-weight: 900; line-height: 1.6 }
.msg:not(:empty) { padding: 8px 14px; border-radius: 10px; background: var(--bad); color: #fff; font-size: 16px; text-align: center }

/* التصنيف: ٣ خانات على شريط قياس واحد */
.zones { display: grid; grid-template-columns: repeat(3, 1fr); border-radius: 12px; overflow: hidden; background: url("../images/tape.svg") 0 100% / 200px 56px repeat-x, #fff; padding-bottom: 56px }
.zones div { padding: 14px 20px 12px }
.zones div + div { border-inline-start: 3px solid var(--ink) }
dt { font-size: 20px; font-weight: 900 }
dd { color: var(--soft) }

footer { padding: 18px max(20px, calc(50% - 540px)); background: var(--ink); color: #fff; font-size: 16px }

@media (max-width: 820px) {
  main { gap: 30px; padding: 30px 0 }
  #bmi { grid-template-columns: minmax(0, 1fr); gap: 14px }
  label { grid-template-columns: 1fr 140px }
  #bmi .result { grid-area: auto; width: min(100%, 360px); margin: 8px auto 0 }
  output { min-width: 170px; font-size: 44px }
  .zones div { padding: 10px 12px }
  dt { font-size: 18px }
  dd { font-size: 15px; line-height: 1.5 }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" rx="15" fill="#ff9aa9"/><path d="M12 36a16 16 0 0 1 32 0z" fill="#fff"/><path d="M28 36l8-12" stroke="#1f2a37" stroke-width="4" stroke-linecap="round"/><path d="M10 42h36" stroke="#1f2a37" stroke-width="5" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/plate.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="420" height="420">
  <rect x="6" y="14" width="408" height="402" rx="54" fill="#9fb1bf"/><rect x="6" y="4" width="408" height="400" rx="54" fill="#fff"/><rect x="22" y="20" width="376" height="368" rx="42" fill="none" stroke="#dbe4ea" stroke-width="4"/>
  <g transform="translate(138 292) scale(-0.86 .86)" fill="#dbe4ea"><path d="M-6-62c30-6 46 20 38 52-6 26-4 40-6 62-2 26-44 28-48 0-4-24-6-30-10-54-6-34 4-56 26-60z"/><circle cx="-18" cy="-78" r="13"/><circle cx="6" cy="-84" r="9"/><circle cx="25" cy="-78" r="8"/><circle cx="40" cy="-67" r="7"/><circle cx="51" cy="-53" r="6"/></g><g transform="translate(282 292) scale(0.86 .86)" fill="#dbe4ea"><path d="M-6-62c30-6 46 20 38 52-6 26-4 40-6 62-2 26-44 28-48 0-4-24-6-30-10-54-6-34 4-56 26-60z"/><circle cx="-18" cy="-78" r="13"/><circle cx="6" cy="-84" r="9"/><circle cx="25" cy="-78" r="8"/><circle cx="40" cy="-67" r="7"/><circle cx="51" cy="-53" r="6"/></g>
</svg>
~~~

~~~svg images/tape.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 56" width="200" height="56">
  <rect width="200" height="56" fill="#ff9aa9"/><path d="M0 0h200v5H0z" fill="#e87587"/><path d="M10 56v-30M30 56v-14M50 56v-14M70 56v-14M90 56v-14M110 56v-24M130 56v-14M150 56v-14M170 56v-14M190 56v-14" stroke="#1f2a37" stroke-width="3"/>
</svg>
~~~`, sol: R`~~~live 930 1170 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حاسبة BMI | ميزان</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> ميزان</a>
</header>
<main>
  <form id="bmi">
    <h1>احسب الـ BMI</h1>
    <p class="lead">وزنك على مربع طولك بالمتر. رقم واحد بيقولك انت فين على الشريط.</p>
    <label>الوزن بالكيلو
      <input name="weight" type="number" min="20" max="300" step="0.1" inputmode="decimal" required value="70">
    </label>
    <label>الطول بالسنتي
      <input name="height" type="number" min="100" max="250" step="1" inputmode="numeric" required value="175">
    </label>
    <div class="result">
      <output name="bmi" for="weight height" aria-live="polite"></output>
      <span id="kind"></span>
      <p class="msg" id="msg"></p>
    </div>
  </form>
  <dl class="zones">
    <div><dt>نحيف</dt><dd>أقل من 18.5</dd></div>
    <div><dt>طبيعي</dt><dd>من 18.5 لـ 24.9</dd></div>
    <div><dt>زيادة</dt><dd>25 وأكتر</dd></div>
  </dl>
</main>
<footer>
  <p>ميزان: أدوات صغيرة لصحتك. الرقم ده مؤشر عام للكبار، ومش تشخيص.</p>
</footer>
<script src="js/bmi.js"></script>
</body>
</html>
~~~

~~~js js/bmi.js
const form = document.getElementById('bmi');
const { weight, height, bmi } = form.elements;
const kind = document.getElementById('kind');
const msg = document.getElementById('msg');

function update() {
  // a field that is empty, out of range, or not a number: show the browser's own message, never a wrong number
  const bad = [weight, height].find(f => !f.checkValidity());
  if (bad) {
    bmi.value = '—';
    kind.textContent = '';
    msg.textContent = bad.validationMessage;
    return;
  }
  const m = height.valueAsNumber / 100;
  const n = weight.valueAsNumber / (m * m);
  bmi.value = n.toFixed(1);
  kind.textContent = n < 18.5 ? 'نحيف' : n < 25 ? 'طبيعي' : 'زيادة';
  msg.textContent = '';
}
form.addEventListener('input', update);
form.addEventListener('submit', e => e.preventDefault());
update();
~~~

**هتشوف إيه:** حقلين (70 و 175 مكتوبين من الأول)، وجنبهم ميزان حمام شاشته مكتوب فيها **22.9** وتحتها «طبيعي». غيّر الوزن والرقم بيتغيّر وانت بتكتب. امسح الوزن: الشاشة بتبقى «—» وتحتها بالأحمر رسالة المتصفح.

**ليه كده:**
- [[type="number"]] مع [[min]] و [[max]] و [[step]]: المتصفح نفسه بيعرف إن 500 غلط، فمش محتاج تكتب الشروط دي في JavaScript. و [[inputmode="decimal"]] بيفتح كيبورد فيه علامة عشرية على الموبايل.
- [[valueAsNumber]] بيرجّع رقم على طول بدل [[Number(value)]].
- قبل أي حساب: [[checkValidity()]] على الحقلين. لو حقل مش سليم بنعرض [[validationMessage]] (رسالة المتصفح نفسها، بلغة المتصفح) ومبنحسبش. ده اللي بيمنع «BMI = 163» لما حد يكتب 500.
- [[<output for="weight height">]] بيقول لقارئ الشاشة النتيجة دي جاية من الحقلين دول، و [[aria-live="polite"]] بيخليه يقرا الرقم الجديد لما يتغيّر من غير ما يقطع الكلام.
- التصنيفات [[<dl>]]: كل خانة اسم ومعناه.

**فخ قسته:** لما تكتب حرف [[e]] لوحده في حقل رقم، [[value]] بيرجّع نص فاضي [[""]] زي الحقل الفاضي بالظبط. الفرق في [[validity.badInput]]: [[true]] مع الحرف. عشان كده بنسأل [[checkValidity()]] مش [[value === ""]].

**وفخ تاني:** [[step="0.1"]] معناه 70.25 غلط، والمتصفح بيقولك أقرب رقمين صح.

~~~text الناتج (Chrome، 70 كيلو و 175 سم في الأول)
70 و 175                      22.9 طبيعي
55                            18.0 نحيف
90                            29.4 زيادة
الوزن فاضي                     —  Please fill out this field.
500                           —  Value must be less than or equal to 300.   (rangeOverflow = true)
70.25                         —  Please enter a valid value. The two nearest valid values are 70.2 and 70.3.
كتبت e بالكيبورد                —  Please enter a number.   (value = "" و badInput = true)
axe: 0 violations   الـ validator: مفيش رسايل   overflow على 360: 0
~~~` },
        { lvl: 'صغير', dir: "gym-plans", site: 1, pic: "gym-plans", t: R`اختيار باقة جيم بالكروت`, what: R`صفحة الباقات لـ «جيم الأبطال»: ٣ باقات (شهر، ٣ شهور، سنة) كل واحدة [[<label class="plan">]] شكلها كارت وجواها radio وطارة حديد مكتوب عليها عدد الشهور. الكارت المختار بيتلوّن بـ [[.plan:has(input:checked)]] من غير JavaScript، والـ radio نفسه مخفي بالشكل بس (مش [[display: none]]). البوستر والخطوط والأزرار جاهزة. شغلك [[index.html]] و [[css/plans.css]] (الكارت وحالاته) و [[js/plans.js]]. من درس «fieldset و radio».`, tree: R`gym-plans/ | فولدر المشروع
  index.html | صفحة الباقات (شغلك)
  css/ | ملفات الشكل | ملفين مش واحد: الجاهز، واللي بتكتبه. تبدّل الجاهز من غير ما تلمس شغلك
    site.css | شكل الجيم: البوستر والهيدر والأزرار (جاهز) | متلمسوش: أي صفحة تانية للجيم هتستخدمه هو هو
    plans.css | الكارت: مختار، وعليه focus، والـ radio المخفي (شغلك) | متوصّل بعد site.css في الـ head
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    plans.js | بيكتب الباقة اللي هتتبعت (شغلك)
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    bar.svg | البار اللي في البوستر
    plate-month.svg | طارة الشهر | اسم الملف هو الـ value بتاع الباقة، فمتتلخبطش
    plate-quarter.svg | طارة الـ ٣ شهور
    plate-year.svg | طارة السنة
    stripes.svg | خطوط البوستر | خلفية من الـ css`, done: R`الأسهم بتنقّل الاختيار بين الكروت، والكارت اللي عليه الـ focus عليه outline واضح ([[:has(:focus-visible)]])، و [[getComputedStyle]] على الكارت المختار بيرجّع لون الحدود الجديد، و [[new FormData(form).get('plan')]] بيرجّع الباقة. وعلى 360px الكروت تحت بعض ومفيش scroll أفقي.`, ext: R`زوّد باقة «يوم واحد» بـ ١٠٠ جنيه: كارت رابع وطارة صغيرة تانية (انسخ [[plate-month.svg]] وغيّر الرقم). شوف الشبكة هترصّهم إزاي على الكمبيوتر، وعدّل رقم [[minmax]] لو محتاج.`, ready: R`حط [[css]] و [[images]] جنب [[index.html]]. التصميم مستني: [[class="poster"]] على الـ [[<section>]] اللي فوق، و [[class="plans"]] على الـ [[<fieldset>]]، وجوه كل كارت [[<b>]] للمدة و [[class="price"]] للسعر و [[<small>]] للسطر الصغير.

~~~css css/site.css
/* تصميم صفحة الباقات في «جيم الأبطال»: البوستر الأحمر والبار فوق، والكروت بتركب عليه. شكل الكارت المختار مش هنا، ده شغلك. */
:root { --red: #d0340a; --coal: #141414; --bone: #f4efe6; --belt: #ffc400; --line: #8d857a }
* { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--bone); color: var(--coal); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, p { margin: 0 }

header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 20px; padding: 12px max(20px, calc(50% - 500px)); background: var(--coal); color: var(--bone) }
header a { display: flex; align-items: center; gap: 12px; color: #fff; font-size: 22px; font-weight: 900; text-decoration: none }
header img { width: 44px }
header a:focus-visible { outline: 4px solid var(--belt); outline-offset: 3px }
header p { font-size: 16px }

.poster { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: 44px max(20px, calc(50% - 500px)) 128px; background: var(--red) url("../images/stripes.svg"); color: #fff }
.poster::after { content: ""; position: absolute; inset: auto 0 0; height: 14px; background: repeating-linear-gradient(90deg, var(--coal) 0 28px, var(--belt) 28px 56px) }
h1 { font-size: clamp(42px, 5.6vw, 74px); font-weight: 900; line-height: 1.15 }
.poster p { margin-top: 10px; font-size: 21px; font-weight: 600 }
.poster img { width: min(46%, 520px) }

form { width: min(1000px, 100% - 40px); margin: -92px auto 0; padding-bottom: 56px }
fieldset { min-width: 0; margin: 0; padding: 0; border: 0 }
legend { float: inline-start; grid-column: 1 / -1; width: 100%; margin: 0; padding: 6px 20px; background: var(--coal); color: var(--belt); font-size: 22px; font-weight: 900 }
legend + * { clear: both }
.plans { position: relative; z-index: 1 }
.plan { background: #fff; text-align: center }
.plan img { width: 170px; margin: 0 auto }
.plan b { font-size: 24px; font-weight: 900 }
.plan .price { font-size: 40px; font-weight: 900; line-height: 1.2 }
.plan small { color: #5f584f; font-size: 17px }

button { display: block; width: min(100%, 380px); margin: 34px auto 0; padding: 14px; border: 0; background: var(--red); color: #fff; font: inherit; font-size: 22px; font-weight: 900; cursor: pointer }
button:hover { background: var(--coal) }
button:focus-visible { outline: 4px solid var(--coal); outline-offset: 4px }
#chosen { min-height: 1.7em; margin-top: 14px; font-weight: 700; text-align: center }
footer { padding: 16px max(20px, calc(50% - 500px)); background: var(--coal); color: var(--bone); font-size: 16px }

@media (max-width: 760px) {
  .poster { flex-direction: column; align-items: start; gap: 20px; padding-block: 26px 118px }
  .poster img { width: 260px; margin: 0 auto }
  .plan img { width: 116px }
}
~~~

~~~svg images/bar.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" width="640" height="260">
  <path d="M10 130h620" stroke="#f4efe6" stroke-width="14" stroke-linecap="round"/><rect x="55" y="64" width="30" height="132" rx="8" fill="#141414"/><rect x="55" y="97" width="30" height="66" fill="#f4efe6"/><rect x="91" y="40" width="30" height="180" rx="8" fill="#141414"/><rect x="91" y="85" width="30" height="90" fill="#ffc400"/><rect x="127" y="18" width="30" height="224" rx="8" fill="#141414"/><rect x="127" y="74" width="30" height="112" fill="#f4efe6"/><rect x="555" y="64" width="30" height="132" rx="8" fill="#141414"/><rect x="555" y="97" width="30" height="66" fill="#f4efe6"/><rect x="519" y="40" width="30" height="180" rx="8" fill="#141414"/><rect x="519" y="85" width="30" height="90" fill="#ffc400"/><rect x="483" y="18" width="30" height="224" rx="8" fill="#141414"/><rect x="483" y="74" width="30" height="112" fill="#f4efe6"/>
  <path d="M166 112h14v36h-14zM460 112h14v36h-14z" fill="#8d857a"/><path d="M226 130h60M354 130h60" stroke="#8d857a" stroke-width="14" stroke-dasharray="5 5"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#d0340a"/><path d="M8 32h48" stroke="#fff" stroke-width="6"/><path d="M16 18v28M48 18v28" stroke="#fff" stroke-width="9"/><path d="M8 24v16M56 24v16" stroke="#ffc400" stroke-width="6"/>
</svg>
~~~

~~~svg images/plate-month.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="100" cy="100" r="66" fill="#141414"/><circle cx="100" cy="100" r="57" fill="none" stroke="#8d857a" stroke-width="7"/><circle cx="100" cy="100" r="39.6" fill="#f4efe6"/>
  <text x="100" y="114.5" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-weight="900" font-size="43.6" fill="#141414">١</text>
</svg>
~~~

~~~svg images/plate-quarter.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="100" cy="100" r="82" fill="#141414"/><circle cx="100" cy="100" r="73" fill="none" stroke="#ffc400" stroke-width="7"/><circle cx="100" cy="100" r="49.2" fill="#f4efe6"/>
  <text x="100" y="118" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-weight="900" font-size="54.1" fill="#141414">٣</text>
</svg>
~~~

~~~svg images/plate-year.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="100" cy="100" r="98" fill="#141414"/><circle cx="100" cy="100" r="89" fill="none" stroke="#d0340a" stroke-width="7"/><circle cx="100" cy="100" r="58.8" fill="#f4efe6"/>
  <text x="100" y="121.6" text-anchor="middle" font-family="Segoe UI, Tahoma, sans-serif" font-weight="900" font-size="64.7" fill="#141414">١٢</text>
</svg>
~~~

~~~svg images/stripes.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" fill="#d0340a"/><path d="M-14 42L42-14M14 70L70 14" stroke="#c22f08" stroke-width="14"/>
</svg>
~~~`, sol: R`~~~live 1000 1780 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقات | جيم الأبطال</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/plans.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> جيم الأبطال</a>
  <p>كل يوم من ٦ الصبح لـ ١٢ بالليل</p>
</header>
<main>
  <section class="poster">
    <div>
      <h1>كل باقة ليها وزنها</h1>
      <p>نفس الأجهزة ونفس المدربين. الفرق في المدة بس.</p>
    </div>
    <img src="images/bar.svg" alt="" width="640" height="260">
  </section>
  <form id="plans">
    <fieldset class="plans">
      <legend>اختار باقتك</legend>
      <label class="plan"><input type="radio" name="plan" value="month" checked><img src="images/plate-month.svg" alt="" width="200" height="200"><b>شهر</b><span class="price">٥٠٠ ج</span><small>تجرّب من غير التزام</small></label>
      <label class="plan"><input type="radio" name="plan" value="quarter"><img src="images/plate-quarter.svg" alt="" width="200" height="200"><b>٣ شهور</b><span class="price">١٣٠٠ ج</span><small>بتوفّر ٢٠٠ جنيه</small></label>
      <label class="plan"><input type="radio" name="plan" value="year"><img src="images/plate-year.svg" alt="" width="200" height="200"><b>سنة</b><span class="price">٤٥٠٠ ج</span><small>بتوفّر ١٥٠٠ جنيه</small></label>
    </fieldset>
    <button>اشترك</button>
    <p id="chosen" aria-live="polite"></p>
  </form>
</main>
<footer>
  <p>جيم الأبطال: تقدر توقف الاشتراك أسبوعين في السنة لو سافرت.</p>
</footer>
<script src="js/plans.js"></script>
</body>
</html>
~~~

~~~css css/plans.css
/* three cards beside each other when there is room, one per row on a phone */
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 24px; }
.plan { position: relative; display: grid; gap: 6px; align-content: end; padding: 22px 18px; border: 4px solid #141414; cursor: pointer; }

/* hidden to the eye only: still reachable with Tab and the arrow keys, still read by a screen reader */
.plan input { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }

.plan:has(input:checked) { border-color: rgb(208, 52, 10); background: #fff3c4; box-shadow: 10px 10px 0 #141414; }
.plan:has(input:checked) b::after { content: " ✓"; color: rgb(208, 52, 10); }
.plan:has(input:focus-visible) { outline: 3px solid #1d4ed8; outline-offset: 4px; }
~~~

~~~js js/plans.js
const form = document.getElementById('plans');
form.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('chosen').textContent = 'الباقة اللي هتتبعت: ' + new FormData(form).get('plan');
});
~~~

**هتشوف إيه:** بوستر أحمر عليه بار حديد، وراكب على آخره ٣ كروت بيضا (تحت بعض على الموبايل)، والطارة بتكبر مع المدة. الكارت المختار حدوده حمرا وخلفيته صفرا وليه ضل أسود، وجنب اسمه علامة ✓. دوس «اشترك» والسطر اللي تحت بيقول الباقة اللي هتتبعت.

**ليه كده:**
- الكارت كله [[<label>]] والـ radio جواه: الضغط على أي حتة في الكارت (حتى الطارة) بيختار.
- صورة الطارة [[alt=""]]: المدة مكتوبة جنبها، فلو كتبت alt قارئ الشاشة هيقولها مرتين.
- الـ radio **مش** [[display: none]]: مخفي بالشكل بس ([[width: 1px]] و [[clip-path: inset(50%)]])، فالأسهم و Tab شغالين وقارئ الشاشة بيقول «radio button، 2 of 3».
- [[.plan:has(input:checked)]]: الكارت بيتلوّن حسب اللي جواه، من غير JavaScript.
- [[.plan:has(input:focus-visible)]]: الدايرة اللي كان عليها الـ focus اختفت، فلازم الكارت كله ياخد الـ outline، وإلا اللي بيستخدم الكيبورد مش هيعرف هو فين.
- الكروت [[grid]] بـ [[repeat(auto-fit, minmax(min(250px, 100%), 1fr))]]: تلاتة جنب بعض على الكمبيوتر، وواحد في السطر على الموبايل.

**الغلطة اللي axe مسكها في نسختي الأولى:** البوستر كان برّه [[<main>]]، و axe قال [[region]]: كلام في الصفحة مش جوه أي landmark. نقلته جوه [[<main>]] والرسالة راحت. وقبلها مكانش فيه [[<h1>]] (الـ legend كان هو العنوان الوحيد) فقال [[page-has-heading-one]]: الـ legend اسم للمجموعة مش عنوان للصفحة.

**وفخ في الشبكة:** الـ [[<legend>]] جوه الـ grid كان بياخد خانة كارت لوحده. [[grid-column: 1 / -1]] (في [[site.css]]) خلّاه سطر كامل. بس لو كتبت [[minmax]] بـ 220px هيفضل فيه عمود رابع فاضي: الـ legend ماسك كل الأعمدة، فـ [[auto-fit]] مبيقفلش الفاضي. 250px في فورم عرضه 1000px مبتسعش غير تلاتة.

**ملحوظة عن الرقم:** الـ outline مكتوب [[3px]]. على شاشة عليها تكبير 125% ([[devicePixelRatio = 1.25]]) Chrome بيرجّع [[2.4px]]: 3 × 1.25 = 3.75 بكسل حقيقي، و Chrome بيقرّب السُمك لتحت لبكسل كامل (3)، و 3 ÷ 1.25 = 2.4. على شاشة 100% بيرجع 3px.

~~~text الناتج (Chrome، Tab ثم سهم لتحت ثم «اشترك»)
الـ focus                    radio "quarter" (عرضه في الصفحة 1px)
حدود الكارت المختار           rgb(208, 52, 10)    وحدود الباقي: rgb(20, 20, 20)
outline الكارت                solid 3px rgb(29, 78, 216)   (devicePixelRatio = 1)
outline الكارت                2.4px   (devicePixelRatio = 1.25)
new FormData(form).get('plan')   "quarter"
السطر تحت الزرار              الباقة اللي هتتبعت: quarter
axe: 0 violations (كانت region قبل ما البوستر يدخل main)   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "shifa-booking", site: 1, pic: "shifa-booking", t: R`حجز ميعاد في عيادة متخيلة`, what: R`موقع حجز لـ «عيادة الشفاء» من صفحتين. [[index.html]] فيها الفورم: الاسم، والموبايل بـ pattern، والتخصص (select بـ optgroup)، والتاريخ ([[min]] = النهارده بالتوقيت المحلي)، والوقت ([[type="time"]] و [[step="900"]] كل ربع ساعة)، وملاحظات (textarea بـ maxlength وعداد حروف)، وملخص أخطاء فوق. و [[thanks.html]] «الميعاد اتحجز». الشكل جاهز: الفورم ورقة من نتيجة حائط. من دروس الوحدة كلها.`, tree: R`shifa-booking/ | فولدر المشروع
  index.html | الكلام عن العيادة والفورم (شغلك)
  thanks.html | بعد الحجز | صفحة لوحدها عشان الـ action يوصلها، واللي يعمل Refresh عليها مايبعتش الفورم تاني
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    booking.js | أقل تاريخ، والعداد، والملخص، والحجز مرة واحدة (شغلك) | thanks.html مش محتاجاه فمش متوصّل فيها
  css/ | ملفات الشكل | برّه الـ HTML، فكل صفحات الموقع بتاخد نفس الشكل من ملف واحد
    site.css | الصفحتين (جاهز) | فيه شكل الحقل الغلط والملخص
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    doctor.svg | جنب الفورم
    booked.svg | في صفحة «اتحجز»`, done: R`تاريخ امبارح مقفول في الـ calendar، والإرسال الفاضي بيطلّع ملخص فيه لينك لكل حقل غلط والضغط على اللينك بيحط الـ focus في الحقل، والعداد بيقف عند الـ maxlength. وفي Network › Slow 3G: الدبل كليك على «احجز» بيوصّل request واحد بس للسيرفر (من غير الحماية بيوصل اتنين).`, ext: R`زوّد [[prices.html]] فيها جدول أسعار الكشف لكل تخصص، ولينك ليها في الهيدر، واللينك جنب كل تخصص يرجّع للفورم والتخصص مختار: [[index.html?dept=heart]] و [[new URLSearchParams(location.search)]].`, ready: R`الأسماء اللي التصميم مستنيها: [[class="intro"]] للكلام والرسمة، والفورم [[id="book"]] وأول حاجة فيه [[<h2>]]، وكل حقل جوه [[class="field"]] (و [[half]] معاها لو جنبه حقل تاني)، والسطر الصغير [[class="hint"]]، والملخص [[class="summary"]]. والحقل الغلط بيتلوّن من [[aria-invalid="true"]] لوحدها.

~~~css css/site.css
/* تصميم «عيادة الشفاء»: فورم الحجز ورقة من نتيجة حائط، بالحلقات اللي فوقها. */
:root { --ink: #17274f; --blue: #2446a8; --pale: #e8eeff; --sun: #ffb52e; --soft: #4c5b82; --line: #8b9ac4; --bad: #b0202b }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--pale); color: var(--ink); font: 17px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, dl, dd { margin: 0 }
a { color: var(--blue) }
:focus-visible { outline: 3px solid var(--blue); outline-offset: 3px }

header, footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px; padding: 14px max(20px, calc(50% - 560px)); background: var(--blue); color: #fff }
header a, footer a { color: #fff }
header a:first-child { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 900; text-decoration: none }
header img { width: 44px }
header :focus-visible, footer :focus-visible { outline-color: var(--sun) }
footer { background: var(--ink); font-size: 16px }

main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); align-items: start; gap: clamp(28px, 4.5vw, 56px); width: min(1120px, 100% - 32px); margin: 0 auto; padding: 56px 0 }
.intro { display: grid; gap: 20px; position: sticky; top: 24px }
h1 { font-size: clamp(34px, 4.4vw, 54px); font-weight: 900; line-height: 1.25 }
.intro p { max-width: 36ch; font-size: 20px }
.hours { display: grid; border-top: 3px solid var(--ink) }
.hours div { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0; border-bottom: 1px solid var(--line) }
.hours dt { font-weight: 700 }

/* الورقة: شريط أصفر وتلات حلقات */
#book { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 18px 16px; padding: 92px 30px 30px; border-radius: 18px; background: linear-gradient(var(--sun) 66px, #fff 0); box-shadow: 10px 12px 0 var(--ink) }
#book::before { content: ""; position: absolute; top: -16px; inset-inline: 0; height: 32px }
#book::before { background: linear-gradient(var(--ink), var(--ink)) 20% 0 / 14px 32px no-repeat, linear-gradient(var(--ink), var(--ink)) 50% 0 / 14px 32px no-repeat, linear-gradient(var(--ink), var(--ink)) 80% 0 / 14px 32px no-repeat }
#book h2 { position: absolute; top: 18px; inset-inline: 30px; font-size: 24px; font-weight: 900; line-height: 40px }
.field { display: grid; grid-column: 1 / -1; align-content: start; gap: 4px }
.field.half { grid-column: auto }
label { font-weight: 700 }
.hint { color: var(--soft); font-size: 15px }
input, select, textarea { width: 100%; padding: 10px 12px; border: 2px solid var(--line); border-radius: 8px; background: #fff; color: inherit; font: inherit }
input[dir="ltr"] { text-align: right }
input:focus, select:focus, textarea:focus { border-color: var(--blue) }
[aria-invalid="true"] { border-color: var(--bad); background: #fff0f0 }
button { grid-column: 1 / -1; padding: 14px; border: 0; border-radius: 8px; background: var(--blue); color: #fff; font: inherit; font-size: 20px; font-weight: 900; cursor: pointer }
button:hover { background: var(--ink) }
button:disabled { background: var(--soft); cursor: wait }

/* ملخص الأخطاء: مبيبانش غير لما الـ hidden يتشال */
.summary { grid-column: 1 / -1; padding: 14px 18px; border-inline-start: 10px solid var(--bad); border-radius: 8px; background: #fff0f0 }
#book .summary h2 { position: static; color: var(--bad); font-size: 19px; line-height: 1.6 }
.summary ul { margin: 0; padding-inline-start: 20px }
.summary a { color: var(--bad) }

/* صفحة «اتحجز» */
.done { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr minmax(0, 420px); align-items: center; gap: 40px }
.done p { margin-top: 14px; font-size: 20px }

@media (max-width: 820px) {
  main, .done { grid-template-columns: minmax(0, 1fr) }
  main { gap: 44px; padding: 30px 0 44px }
  .intro { position: static }
}
@media (max-width: 480px) {
  #book { padding-inline: 18px }
  #book h2 { inset-inline: 18px }
  .field.half { grid-column: 1 / -1 }
}
~~~

~~~svg images/booked.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 360" width="420" height="360">
  <rect x="50" y="44" width="320" height="296" rx="18" fill="#17274f"/><rect x="40" y="34" width="320" height="296" rx="18" fill="#fff"/><path d="M40 110V52a18 18 0 0 1 18-18h284a18 18 0 0 1 18 18v58z" fill="#ffb52e"/><path d="M104 14v44M200 14v44M296 14v44" stroke="#17274f" stroke-width="13" stroke-linecap="round"/>
  <g fill="#dfe8ff"><rect x="64" y="130" width="42" height="34" rx="6"/><rect x="120" y="130" width="42" height="34" rx="6"/><rect x="176" y="130" width="42" height="34" rx="6"/><rect x="232" y="130" width="42" height="34" rx="6"/><rect x="288" y="130" width="42" height="34" rx="6"/><rect x="64" y="177" width="42" height="34" rx="6"/><rect x="120" y="177" width="42" height="34" rx="6"/><rect x="176" y="177" width="42" height="34" rx="6"/><rect x="232" y="177" width="42" height="34" rx="6"/><rect x="288" y="177" width="42" height="34" rx="6"/><rect x="64" y="224" width="42" height="34" rx="6"/><rect x="120" y="224" width="42" height="34" rx="6"/><rect x="176" y="224" width="42" height="34" rx="6"/><rect x="232" y="224" width="42" height="34" rx="6"/><rect x="288" y="224" width="42" height="34" rx="6"/><rect x="64" y="271" width="42" height="34" rx="6"/><rect x="120" y="271" width="42" height="34" rx="6"/><rect x="176" y="271" width="42" height="34" rx="6"/><rect x="232" y="271" width="42" height="34" rx="6"/><rect x="288" y="271" width="42" height="34" rx="6"/></g><circle cx="197" cy="212" r="62" fill="#2446a8"/><path d="M170 213l20 21 36-42" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~

~~~svg images/doctor.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 460" width="560" height="460">
  <rect width="560" height="460" rx="20" fill="#cddcff"/><path d="M0 330h560v110a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#b3c7f7"/>
  <circle cx="120" cy="110" r="56" fill="#fff" stroke="#17274f" stroke-width="9"/><path d="M120 68v8M120 144v8M78 110h8M154 110h8" stroke="#17274f" stroke-width="5"/><path d="M120 110L98 97M120 110V78" stroke="#17274f" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="110" r="6" fill="#ffb52e"/>
  <rect x="400" y="48" width="112" height="126" rx="8" fill="#fff"/><path d="M400 80V56a8 8 0 0 1 8-8h96a8 8 0 0 1 8 8v24z" fill="#ffb52e"/><path d="M424 40v18M488 40v18" stroke="#17274f" stroke-width="7" stroke-linecap="round"/><g fill="#cddcff"><rect x="413" y="92" width="16" height="16" rx="3"/><rect x="436" y="92" width="16" height="16" rx="3"/><rect x="459" y="92" width="16" height="16" rx="3"/><rect x="482" y="92" width="16" height="16" rx="3"/><rect x="413" y="117" width="16" height="16" rx="3"/><rect x="436" y="117" width="16" height="16" rx="3"/><rect x="459" y="117" width="16" height="16" rx="3" fill="#2446a8"/><rect x="482" y="117" width="16" height="16" rx="3"/><rect x="413" y="142" width="16" height="16" rx="3"/><rect x="436" y="142" width="16" height="16" rx="3"/><rect x="459" y="142" width="16" height="16" rx="3"/><rect x="482" y="142" width="16" height="16" rx="3"/></g>
  <g transform="translate(280 186)"><path d="M-92 170c0-78 30-110 92-110s92 32 92 110z" fill="#fff"/><path d="M-26 62L0 112 26 62z" fill="#7fc3d8"/><path d="M-30 58l30 56-20 56M30 58L0 114l20 56" fill="none" stroke="#c9d5ee" stroke-width="5"/><path d="M-40 66q-4 60 26 66M42 66q2 34-6 44" fill="none" stroke="#17274f" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="118" r="9" fill="#ffb52e" stroke="#17274f" stroke-width="5"/>
  <path d="M-56 14c0-52 22-76 56-76s56 24 56 76c0 34-26 58-56 58s-56-24-56-58z" fill="#2446a8"/><path d="M-36 8c0-30 14-42 36-42s36 12 36 42c0 28-16 44-36 44s-36-16-36-44z" fill="#d79b72"/><path d="M-14 6h.1M14 6h.1" stroke="#17274f" stroke-width="8" stroke-linecap="round"/><path d="M-12 24q12 12 24 0" fill="none" stroke="#17274f" stroke-width="5" stroke-linecap="round"/></g>
  <path d="M40 350h480v26H40z" fill="#17274f"/><path d="M66 376h26v84H66zM468 376h26v84h-26z" fill="#17274f"/><path d="M372 350l12-58h96l-12 58z" fill="#fff"/><path d="M394 308h66M391 322h52" stroke="#9db4ec" stroke-width="5"/>
  <path d="M96 350l-7-44h50l-7 44z" fill="#ffb52e"/><path d="M114 306c-6-30-30-34-38-30 4 20 20 32 38 30zM114 306c0-38 22-48 34-44 0 24-12 42-34 44zM114 306c-4-34 0-50 4-58 12 16 8 40-4 58z" fill="#2f8f6b"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" rx="14" fill="#fff"/><path d="M28 12v32M12 28h32" stroke="#2446a8" stroke-width="11" stroke-linecap="round"/><circle cx="28" cy="28" r="6" fill="#ffb52e"/>
</svg>
~~~`, sol: R`~~~live 1120 1850 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>احجز ميعاد | عيادة الشفاء</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> عيادة الشفاء</a>
  <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a>
</header>
<main>
  <div class="intro">
    <h1>احجز ميعادك من غير ما تستنى على التليفون</h1>
    <p>اختار التخصص واليوم، وهنكلمك قبل الميعاد بيوم نأكّد.</p>
    <img src="images/doctor.svg" alt="دكتورة قاعدة على مكتبها، وراها ساعة على ١٠ ونتيجة حائط" width="560" height="460">
    <dl class="hours">
      <div><dt>السبت للخميس</dt><dd>من ١٠ الصبح لـ ٩ بالليل</dd></div>
      <div><dt>مدة الكشف</dt><dd>ربع ساعة</dd></div>
    </dl>
  </div>
  <form id="book" action="thanks.html" method="get" novalidate>
    <h2>كارت الحجز</h2>

    <div class="summary" id="summary" tabindex="-1" hidden>
      <h2>فيه <span id="count"></span> لازم تتصلّح:</h2>
      <ul id="errors"></ul>
    </div>

    <div class="field">
      <label for="name">الاسم</label>
      <input id="name" name="name" autocomplete="name" required>
    </div>

    <div class="field">
      <label for="phone">الموبايل</label>
      <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr" required
             pattern="01[0125][0-9]{8}" aria-describedby="phone-hint">
      <span class="hint" id="phone-hint">١١ رقم بيبدأ بـ 010 أو 011 أو 012 أو 015</span>
    </div>

    <div class="field">
      <label for="dept">التخصص</label>
      <select id="dept" name="dept" required>
        <option value="">اختار…</option>
        <optgroup label="باطنة">
          <option value="heart">قلب</option>
          <option value="stomach">جهاز هضمي</option>
        </optgroup>
        <optgroup label="جراحة">
          <option value="bones">عظام</option>
          <option value="general">جراحة عامة</option>
        </optgroup>
      </select>
    </div>

    <div class="field half">
      <label for="day">اليوم</label>
      <input id="day" name="day" type="date" required>
    </div>

    <div class="field half">
      <label for="time">الساعة</label>
      <input id="time" name="time" type="time" min="10:00" max="21:00" step="900" required aria-describedby="time-hint">
      <span class="hint" id="time-hint">من ١٠ الصبح لـ ٩ بالليل، كل ربع ساعة</span>
    </div>

    <div class="field">
      <label for="notes">ملاحظات (اختياري)</label>
      <textarea id="notes" name="notes" rows="3" maxlength="200" aria-describedby="left"></textarea>
      <span class="hint" id="left">فاضل 200 حرف</span>
    </div>

    <button id="send">احجز</button>
  </form>
</main>
<footer>
  <p>عيادة الشفاء (عيادة متخيلة): الطوارئ مش بالحجز، اتصل على طول.</p>
</footer>
<script src="js/booking.js"></script>
</body>
</html>
~~~

~~~js js/booking.js
const form = document.getElementById('book');
const summary = document.getElementById('summary');
const list = document.getElementById('errors');
const send = document.getElementById('send');

// the earliest day is today in the reader's own time zone (toISOString() would give the UTC date: yesterday after midnight in Cairo)
const now = new Date();
const pad = n => String(n).padStart(2, '0');
document.getElementById('day').min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

const notes = document.getElementById('notes');
notes.addEventListener('input', () => {
  document.getElementById('left').textContent = 'فاضل ' + (notes.maxLength - notes.value.length) + ' حرف';
});

// a summary link moves the focus into its field, not just the scroll
list.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a) return;
  e.preventDefault();
  document.querySelector(a.hash).focus();
});

let sent = false;
form.addEventListener('submit', e => {
  const bad = [...form.elements].filter(f => f.willValidate && !f.checkValidity());
  for (const f of form.elements) if (f.willValidate) f.setAttribute('aria-invalid', String(bad.includes(f)));
  if (bad.length) {
    e.preventDefault();
    list.innerHTML = '';
    for (const f of bad) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + f.id;
      a.textContent = form.querySelector('label[for="' + f.id + '"]').textContent + ': ' + f.validationMessage;
      li.append(a);
      list.append(li);
    }
    document.getElementById('count').textContent = bad.length === 1 ? 'حاجة واحدة' : bad.length + ' حاجات';
    summary.hidden = false;
    summary.focus();
    return;
  }
  // the second click of a double click: the first one already sent the form
  if (sent) { e.preventDefault(); return; }
  sent = true;
  send.disabled = true;
  send.textContent = 'بنحجز…';
});
~~~

~~~live 600 760 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتحجز | عيادة الشفاء</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> عيادة الشفاء</a>
  <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a>
</header>
<main>
  <div class="done">
    <div>
      <h1>الميعاد اتحجز</h1>
      <p>هنكلمك على الموبايل قبل الميعاد بيوم. هات معاك آخر تحاليل لو عندك.</p>
      <p><a href="index.html">احجز ميعاد تاني</a></p>
    </div>
    <img src="images/booked.svg" alt="" width="420" height="360">
  </div>
</main>
<footer>
  <p>عيادة الشفاء (عيادة متخيلة): الطوارئ مش بالحجز، اتصل على طول.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** على ناحية دكتورة على مكتبها ومواعيد العيادة، وعلى الناحية التانية «كارت الحجز». تحت الموبايل والساعة سطر بيشرح المطلوب. دوس «احجز» والفورم فاضي: فوق بيظهر «فيه 5 حاجات لازم تتصلّح» وتحته لينك لكل حقل، والحقول الغلط بتبقى حمرا.

**ليه كده:**
- [[novalidate]] على الفورم: بنقفل فقاعة المتصفح عشان نعرض كل الأخطاء مرة واحدة في الملخص. بس الشروط نفسها ([[required]] و [[pattern]] و [[min]]) لسه شغالة، وبنسألها بـ [[checkValidity()]].
- **أقل تاريخ = النهارده بتوقيتك:** [[toISOString()]] بيرجّع التاريخ بتوقيت جرينتش، فبعد نص الليل في القاهرة لحد الساعة 2 بيقول امبارح. عشان كده بنبني التاريخ من [[getFullYear()]] و [[getMonth()]] و [[getDate()]].
- [[step="900"]] في الوقت = 900 ثانية = ربع ساعة. و [[min]] و [[max]] بيحددوا مواعيد العيادة.
- [[optgroup]] بيجمّع التخصصات تحت عنوان، والاختيار الأول [[value=""]] عشان [[required]] يرفضه.
- الملخص [[tabindex="-1"]] وبناخد عليه الـ focus: قارئ الشاشة بيقرا عدد الأخطاء على طول. واللينك بيعمل [[focus()]] على الحقل بإيدنا، لأن [[href="#phone"]] لوحده بينزّل الصفحة بس.
- [[aria-invalid="true"]] على الحقول الغلط: لونها بيتغيّر، وقارئ الشاشة بيقول «invalid entry».
- [[aria-describedby]]: السطر الرمادي بيتقري مع اسم الحقل.
- عنوان الصفحة [[<h1>]] برّه الفورم، و «كارت الحجز» والملخص [[<h2>]]: الاتنين أجزاء من نفس الصفحة.

**الدبل كليك (اتقاس، والنتيجة مش زي ما كنت متوقع):** على سيرفر محلي سريع، حتى **من غير** الحماية، السيرفر استلم طلب واحد: Chrome بيلغي التنقّل الأولاني لما التاني يبدأ قبل ما يتبعت. بس على Slow 3G، من غير الحماية، السيرفر استلم **طلبين** (حجزين لنفس الشخص). ومع المتغير [[sent]] وزرار [[disabled]]: طلب واحد. يعني المشكلة بتظهر عند الناس اللي النت عندهم بطيء بس، ومش هتشوفها على جهازك غير لو جربت Slow 3G.

~~~text الناتج (Chrome، ٢٦ ديسمبر)
day.min                     2026-12-26
اختيار 2020-01-01           Value must be 12/26/2026 or later.
الساعة 10:10                Please enter a valid value. The two nearest valid values are 10:00 AM and 10:15 AM.
الساعة 22:00                Value must be 9:00 PM or earlier.

«احجز» والفورم فاضي          الـ focus على الملخص، و 5 حقول aria-invalid="true":
  الاسم: Please fill out this field.
  الموبايل: Please fill out this field.
  التخصص: Please select an item in the list.
  اليوم: Please fill out this field.
  الساعة: Please fill out this field.
الضغط على لينك «الموبايل»     الـ focus راح لـ #phone
كتبت 210 حرف في الملاحظات    اتكتب 200، والعداد: فاضل 0 حرف

دبل كليك، Slow 3G، من غير الحماية    السيرفر استلم 2 طلب
دبل كليك، Slow 3G، بالحماية           السيرفر استلم 1 طلب
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "coffee-quiz", site: 1, pic: "coffee-quiz", t: R`اختبار «أنسب قهوة ليك» خطوة خطوة`, what: R`صفحة لمتجر «بُن الصباح» فيها ٤ أسئلة، كل سؤال fieldset بـ legend و radios، وسؤال واحد بس ظاهر في المرة ([[hidden]] على الباقي)، وزرار «التالي» مبيعدّيش لو السؤال مش متجاوب ([[reportValidity()]] على الـ radio)، وزرار «رجوع»، وفي الآخر كارت نتيجة عليه [[aria-live="polite"]]. وجنب الأسئلة كوباية بتتملي خط مع كل سؤال، ودي جاهزة: الـ CSS بيشوف أنهي [[<fieldset>]] مش [[hidden]]. فكرة «quiz بيخلص بتوصية» اللي بتتعمل في صفحات الهبوط.`, tree: R`coffee-quiz/ | فولدر المشروع
  index.html | الأسئلة الأربعة والنتيجة والكوباية (شغلك) | كل الأسئلة في صفحة واحدة، فالإجابات بتفضل مكانها مع «رجوع»
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    quiz.js | أنهي سؤال ظاهر، وحساب النتيجة (شغلك)
  css/ | ملفات الشكل | برّه الـ HTML، فكل صفحات الموقع بتاخد نفس الشكل من ملف واحد
    site.css | الإجابات والكوباية وهي بتتملي (جاهز)
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    glass.svg | الكوباية الفاضية | القهوة نفسها لون من الـ css وراها، فتقدر تعلى
    rays.svg | الشمس اللي ورا الكوباية | خلفية من الـ css`, done: R`بالكيبورد بس تقدر تجاوب الأربعة (الأسهم للاختيار و Enter للتالي)، و «التالي» من غير اختيار بيطلّع رسالة المتصفح على المجموعة، و «رجوع» بيرجّع اختيارك زي ما هو، والنتيجة بتتغيّر لو غيّرت إجابة. والكوباية بتعلى مع «التالي» وتنزل مع «رجوع».`, ext: R`زوّد سؤال خامس. الـ JavaScript مش هيتغيّر فيه حاجة ([[steps.length]])، بس الكوباية هتقف عند الرابع: زوّد قاعدة [[fieldset:nth-of-type(5)]] في [[site.css]] ووزّع الارتفاعات من جديد.`, ready: R`الأسماء اللي التصميم مستنيها: الفورم [[id="quiz"]] وجواه الـ [[<fieldset>]] ورا بعض، و [[class="step"]] و [[class="nav"]] و [[class="result"]]، وبعد الفورم [[<div class="glass"><span><img></span></div>]].

~~~css css/site.css
/* تصميم اختبار «بُن الصباح»: كوباية بتتملي خط مع كل سؤال. مفيش JavaScript هنا: الـ CSS بيشوف أنهي سؤال ظاهر. */
:root { --plum: #3c1f33; --apricot: #f08a4b; --sun: #ffcf5c; --rose: #b23a34; --cream: #fff3e6; --soft: #6d4a5f; --line: #dcb999 }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--cream); color: var(--plum); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
a { color: var(--rose) }
:focus-visible { outline: 3px solid var(--rose); outline-offset: 3px }
h1 { font: 700 clamp(40px, 5vw, 62px)/1.2 "Times New Roman", "Noto Naskh Arabic", serif }

header { padding: 14px max(20px, calc(50% - 560px)); background: var(--plum) }
header a { display: inline-flex; align-items: center; gap: 12px; color: #fff; font: 700 27px/1.4 "Times New Roman", "Noto Naskh Arabic", serif; text-decoration: none }
header img { width: 44px }
header :focus-visible { outline-color: var(--sun) }
footer { padding: 18px max(20px, calc(50% - 560px)); background: var(--plum); color: #f4dfd0; font-size: 16px }

main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) }
#quiz { display: flex; flex-direction: column; justify-content: center; width: 100%; max-width: 620px; min-height: 640px; padding: 44px 56px 44px 20px; justify-self: end }
.step { margin: 10px 0 22px; color: var(--rose); font-weight: 700 }
fieldset { min-width: 0; margin: 0; padding: 0; border: 0 }
fieldset:not([hidden]) { display: grid; gap: 12px }
legend { margin-bottom: 14px; padding: 0; font-size: 26px; font-weight: 900 }
fieldset label { display: flex; align-items: center; gap: 14px; padding: 15px 20px; border: 2px solid var(--plum); border-radius: 6px; background: #fff; font-size: 20px; cursor: pointer }
fieldset label:hover { background: #ffe9d2 }
fieldset label:has(input:checked) { background: var(--sun); font-weight: 700 }
fieldset label:has(input:focus-visible) { outline: 3px solid var(--rose); outline-offset: 3px }
[type="radio"] { flex: none; width: 22px; height: 22px; margin: 0; accent-color: var(--plum) }
[type="radio"]:focus-visible { outline: 0 }
.nav { display: flex; gap: 12px; margin-top: 24px }
button { padding: 12px 28px; border: 2px solid var(--plum); border-radius: 6px; background: transparent; color: var(--plum); font: inherit; font-weight: 700; cursor: pointer }
button[type="submit"] { flex: 1; order: -1; background: var(--plum); color: #fff }
button[type="submit"]:hover { background: var(--rose); border-color: var(--rose) }
.result { margin-top: 24px; padding: 20px 24px; border-top: 10px solid var(--sun); background: var(--plum); color: #f4dfd0 }
.result b { display: block; color: #fff; font: 700 46px/1.35 "Times New Roman", "Noto Naskh Arabic", serif }

/* الكوباية: --fill هو ارتفاع القهوة، وبيتغير حسب الـ fieldset اللي ظاهر */
.glass { --fill: 14%; display: grid; place-items: center; min-height: 460px; background: var(--apricot) url("../images/rays.svg") 50% 100% / cover }
.glass span { position: relative; width: min(56%, 300px); aspect-ratio: 3 / 4 }
.glass span::before { content: ""; position: absolute; inset: 0; clip-path: polygon(13.4% 10%, 86.6% 10%, 76% 90%, 24% 90%); background: linear-gradient(#5b2f28, #3b1a17) 0 100% / 100% var(--fill) no-repeat; transition: background-size .6s ease-in-out }
.glass img { position: relative; width: 100% }
main:has(fieldset:nth-of-type(2):not([hidden])) .glass { --fill: 28.5% }
main:has(fieldset:nth-of-type(3):not([hidden])) .glass { --fill: 47% }
main:has(fieldset:nth-of-type(4):not([hidden])) .glass { --fill: 65.5% }
main:has(#quiz .result:not([hidden])) .glass { --fill: 84% }
@media (prefers-reduced-motion: reduce) { .glass span::before { transition: none } }

@media (max-width: 820px) {
  main { grid-template-columns: minmax(0, 1fr) }
  .glass { order: -1; min-height: 0; padding: 18px 0 14px; background-position: 50% 58% }
  .glass span { width: 118px }
  #quiz { min-height: 0; max-width: none; padding: 26px 18px 40px }
  legend { font-size: 23px }
}
~~~

~~~svg images/glass.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <path d="M40 40h220l-32 320H72z" fill="#fff" fill-opacity=".28"/><path d="M40 40l32 320h156l32-320" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="M76 80l20 200" stroke="#fff" stroke-opacity=".75" stroke-width="10" stroke-linecap="round"/><g stroke="#3c1f33" stroke-width="5" stroke-linecap="round"><path d="M208 286h20M214 212h20M221 138h20"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
~~~

~~~svg images/rays.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 760" width="600" height="760">
  <rect width="600" height="760" fill="#f08a4b"/><path d="M300 430L1200 430L1191 558zM300 430L1164 684L1119 804zM300 430L1057 917L980 1019zM300 430L889 1110L787 1187zM300 430L674 1249L554 1294zM300 430L428 1321L300 1330zM300 430L172 1321L46 1294zM300 430L-74 1249L-187 1187zM300 430L-289 1110L-380 1019zM300 430L-457 917L-519 804zM300 430L-564 684L-591 558zM300 430L-600 430L-591 302zM300 430L-564 176L-519 56zM300 430L-457 -57L-380 -159zM300 430L-289 -250L-187 -327zM300 430L-74 -389L46 -434zM300 430L172 -461L300 -470zM300 430L428 -461L554 -434zM300 430L674 -389L787 -327zM300 430L889 -250L980 -159zM300 430L1057 -57L1119 56zM300 430L1164 176L1191 302z" fill="#f49a5f"/><circle cx="300" cy="430" r="236" fill="#ffcf5c"/><path d="M0 646q150-46 300-16t300-10v140H0z" fill="#d9574f"/><path d="M0 690q200-40 600-4v74H0z" fill="#3c1f33"/>
</svg>
~~~`, sol: R`~~~live 800 880 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أنسب قهوة ليك | بُن الصباح</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> بُن الصباح</a>
</header>
<main>
  <form id="quiz" novalidate>
    <h1>أنسب قهوة ليك</h1>
    <p class="step" id="step">سؤال 1 من 4</p>

    <fieldset>
      <legend>بتحب طعم القهوة إزاي؟</legend>
      <label><input type="radio" name="q1" value="strong" required> تقيلة ومُرّة</label>
      <label><input type="radio" name="q1" value="milk"> بلبن كتير</label>
      <label><input type="radio" name="q1" value="sweet"> مسكّرة</label>
    </fieldset>

    <fieldset hidden>
      <legend>بتشربها إمتى؟</legend>
      <label><input type="radio" name="q2" value="strong" required> أول ما أصحى</label>
      <label><input type="radio" name="q2" value="milk"> مع الفطار</label>
      <label><input type="radio" name="q2" value="sweet"> بالليل مع الحلو</label>
    </fieldset>

    <fieldset hidden>
      <legend>سخنة ولا ساقعة؟</legend>
      <label><input type="radio" name="q3" value="strong" required> سخنة دايمًا</label>
      <label><input type="radio" name="q3" value="milk"> على حسب الجو</label>
      <label><input type="radio" name="q3" value="sweet"> ساقعة بتلج</label>
    </fieldset>

    <fieldset hidden>
      <legend>كوباية كبيرة ولا صغيرة؟</legend>
      <label><input type="radio" name="q4" value="strong" required> فنجان صغير</label>
      <label><input type="radio" name="q4" value="milk"> مج كبير</label>
      <label><input type="radio" name="q4" value="sweet"> كوباية بشفاطة</label>
    </fieldset>

    <div class="nav">
      <button type="button" id="back" hidden>رجوع</button>
      <button type="submit" id="next">التالي</button>
    </div>

    <div class="result" id="result" aria-live="polite" hidden></div>
  </form>
  <div class="glass"><span><img src="images/glass.svg" alt="" width="300" height="400"></span></div>
</main>
<footer>
  <p>بُن الصباح: بنحمّص كل يوم الصبح.</p>
</footer>
<script src="js/quiz.js"></script>
</body>
</html>
~~~

~~~js js/quiz.js
const form = document.getElementById('quiz');
const steps = [...form.querySelectorAll('fieldset')];
const back = document.getElementById('back');
const next = document.getElementById('next');
const result = document.getElementById('result');
const coffees = {
  strong: ['إسبريسو', 'فنجان صغير مركّز، من غير سكر ولا لبن.'],
  milk: ['لاتيه', 'إسبريسو على لبن سخن كتير ورغوة خفيفة.'],
  sweet: ['آيس موكا', 'قهوة بشوكولاتة وتلج، حلوة وساقعة.'],
};
let at = 0;

function show(i) {
  steps.forEach((s, n) => s.hidden = n !== i);
  at = i;
  back.hidden = i === 0;
  next.textContent = i === steps.length - 1 ? 'شوف النتيجة' : 'التالي';
  document.getElementById('step').textContent = 'سؤال ' + (i + 1) + ' من ' + steps.length;
}

// Enter on a radio submits the form, so «التالي» works from the keyboard without extra code
form.addEventListener('submit', e => {
  e.preventDefault();
  const first = steps[at].querySelector('input');
  // the group is valid once any radio with this name is checked; reportValidity shows the browser's message on the group
  if (!first.reportValidity()) return;
  if (at < steps.length - 1) { show(at + 1); focusStep(); return; }
  const votes = {};
  for (const [, v] of new FormData(form)) votes[v] = (votes[v] || 0) + 1;
  const best = Object.keys(votes).sort((a, b) => votes[b] - votes[a])[0];
  result.innerHTML = 'أنسب قهوة ليك: <b>' + coffees[best][0] + '</b>' + coffees[best][1];
  result.hidden = false;
});

// the focus goes to the chosen answer if there is one (coming back), else to the first
function focusStep() {
  (steps[at].querySelector('input:checked') || steps[at].querySelector('input')).focus();
}

back.addEventListener('click', () => { result.hidden = true; show(at - 1); focusStep(); });
show(0);
~~~

**هتشوف إيه:** «سؤال 1 من 4» وتحته السؤال و ٣ إجابات، وجنبهم كوباية فيها شوية قهوة في القاع. اختار إجابة وبتتلوّن أصفر. «التالي» بيوديك للسؤال اللي بعده والقهوة بتوصل لأول علامة على الكوباية. في الآخر الزرار بيبقى «شوف النتيجة»، وبيظهر تحته كارت غامق فيه اسم القهوة والكوباية بتتملي.

**ليه كده:**
- كل سؤال [[<fieldset>]] و [[<legend>]]: قارئ الشاشة بيقرا السؤال قبل كل إجابة.
- [[hidden]] على كل الأسئلة ماعدا اللي انت فيه. والكوباية بتقرا نفس الحاجة: القاعدة في [[site.css]] بـ [[:has()]] معناها «لو السؤال التاني مش [[hidden]]، علّي القهوة للعلامة الأولى». فمفيش سطر JavaScript واحد للرسمة.
- «التالي» زرار [[submit]]: لما تدوس Enter وانت على radio المتصفح بيبعت الفورم، فـ «التالي» بيشتغل من الكيبورد ببلاش.
- [[novalidate]]: من غيره المتصفح كان هيحاول يتأكد من **كل** الأسئلة مع أول «التالي»، ويقف عند سؤال مخفي ميقدرش يوريهولك. فبنسأل بإيدنا عن سؤال واحد بس: [[reportValidity()]] على أول radio في السؤال الحالي (والمجموعة كلها بتبقى سليمة لو أي واحد فيها متعلّم).
- «رجوع» بيخفي ويظهر بس، فالإجابة اللي اخترتها بتفضل زي ما هي. والـ focus بيروح على الإجابة المختارة مش أول واحدة.
- النتيجة: كل إجابة ليها نوع قهوة، والنوع اللي اتختار أكتر بيكسب. ولو حصل تعادل، النوع اللي جه الأول في إجاباتك هو اللي بيكسب.
- الكوباية [[alt=""]]: زينة، و «سؤال 1 من 4» مكتوبة كلام للي مش شايفها.

**الغلطة الشائعة:** «التالي» زرار [[type="button"]] بـ click listener: الماوس شغال بس Enter مبيعملش حاجة.

~~~text الناتج (Chrome، بالكيبورد بس)
Tab ثم Enter من غير اختيار      فضل في «سؤال 1 من 4»: Please select one of these options.
سهم لتحت ثم Enter               سؤال 2 من 4
Space ثم Enter                  سؤال 3 من 4
سهم لتحت ثم Enter (مرتين)        الإجابات: q1=milk q2=strong q3=milk q4=milk
                                أنسب قهوة ليك: لاتيه
«رجوع»                          سؤال 3 من 4، والـ focus على q3=milk (الإجابة زي ما هي)
غيّرت q3 و q4 لـ sweet          أنسب قهوة ليك: آيس موكا
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "free-chapter", site: 1, pic: "free-chapter", t: R`فورم «اقرا الفصل الأول ببلاش» لرواية متخيلة`, what: R`موقع صغير لدار نشر متخيلة اسمها «حبر»: صفحة غامقة فيها غلاف رواية «ليالي البحر» وفورم (الاسم، ورقم الواتساب، والإيميل، و checkbox موافقة) بيفتح الفصل الأول في [[thanks.html]]. المطلوب: (١) رسالة الخطأ تحت كل حقل تظهر بس بعد ما الشخص يسيب الحقل أو يدوس الزرار ([[:user-invalid]] و [[:has()]])، مش أول ما الصفحة تفتح. (٢) رقم الموبايل يتقبل بالأرقام العربي ([[٠١٠...]]) ويتحوّل لأرقام إنجليزي وانت بتكتب. (٣) الرقم يتبعت بشكل واحد دايمًا: [[+201012345678]]، سواء اتكتب بـ 0 أو بـ +20. الشكل جاهز، وشغلك الصفحتين و [[css/form.css]] و [[js/signup.js]]. ده نمط صفحات «سيب بياناتك وخد حاجة ببلاش» اللي بيستخدمها أي حد بيبيع منتج رقمي. من دروس «Constraint Validation API» و «textarea و date و number».`, tree: R`free-chapter/ | فولدر المشروع
  index.html | الغلاف والفورم (شغلك)
  thanks.html | الفصل نفسه (شغلك) | ده اللي الزائر جه عشانه، فالإرسال بيوديه عليه على طول
  css/ | ملفات الشكل | ملفين مش واحد: الجاهز، واللي بتكتبه. تبدّل الجاهز من غير ما تلمس شغلك
    site.css | البحر بالليل، وورقة الكتاب (جاهز)
    form.css | إمتى رسالة الخطأ تظهر (شغلك) | ٣ قواعد. متوصّل في index.html بس، صفحة الفصل مفيهاش فورم
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    signup.js | الأرقام العربي، وشكل الرقم اللي بيتبعت (شغلك)
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    cover.svg | غلاف الرواية
    sea.svg | الموج اللي تحت | خلفية من الـ css`, done: R`أول ما الصفحة تفتح مفيش ولا رسالة حمرا رغم إن الحقول فاضية، وكتابة [[٠١٠١٢٣٤٥٦٧٨]] بالكيبورد بتبقى [[01012345678]] والحقل سليم، وكتابة [[0123]] وبعدين Tab بتظهّر «الرقم ده مش رقم موبايل مصري»، والإرسال بيفتح [[thanks.html]] وفي الرابط [[wa=+201012345678]].`, ext: R`زوّد «الفصل التاني» مقفول: في آخر [[thanks.html]] عنوانه وأول سطر منه، ولينك «كمّل الرواية» لصفحة الدفع بتاعة المشروع اللي بعده.`, ready: R`الأسماء اللي التصميم مستنيها: [[class="cover"]] على الغلاف، وكل حقل ورسالته جوه [[class="field"]]، والرسالة [[class="err"]]، والسطر الصغير [[class="hint"]]، والموافقة [[class="agree"]]. و [[<main class="chapter">]] في صفحة الفصل. من غير [[form.css]] بتاعك كل الرسايل هتبقى ظاهرة: ده طبيعي، وهو أول حاجة تصلحها.

~~~css css/site.css
/* تصميم «حبر» الليلي: الفورم فوق بحر الرواية، وصفحة الفصل ورقة كتاب. إمتى رسالة الخطأ تظهر مش هنا: ده في css/form.css، وده شغلك. */
:root { --night: #0f1a30; --sea: #24406d; --moon: #f3cf72; --paper: #f7f1e3; --foam: #c3d0e6; --bad: #ffb3a4 }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; font: 18px/1.75 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
h1, h2 { font-family: "Times New Roman", "Noto Naskh Arabic", serif; line-height: 1.3 }
header { padding: 16px max(20px, calc(50% - 540px)); background: var(--night) }
header a { display: inline-flex; align-items: center; gap: 12px; color: #fff; font: 700 28px/1.3 "Times New Roman", "Noto Naskh Arabic", serif; text-decoration: none }
header img { width: 42px }
header a:focus-visible { outline: 3px solid var(--moon); outline-offset: 4px }
footer { padding: 16px max(20px, calc(50% - 540px)); background: #0a1222; color: var(--foam); font-size: 16px }

/* صفحة الفورم */
body { background: var(--night); color: #fff }
main { display: grid; grid-template-columns: minmax(0, 1fr) 320px; align-items: center; gap: 72px; padding: 36px max(20px, calc(50% - 540px)) 130px; background: url("../images/sea.svg") 50% 100% / max(1440px, 100%) auto no-repeat }
h1 { font-size: clamp(38px, 4.8vw, 58px) }
.lead { margin: 6px 0 24px; color: var(--foam); font-size: 20px }
.cover { width: 100%; box-shadow: -14px 16px 0 #0a1222; transform: rotate(-2.5deg) }
form { display: grid; gap: 16px; padding: 26px; border-radius: 4px; background: #16294b; border-top: 6px solid var(--moon) }
.field { display: grid; gap: 4px }
label { font-weight: 700 }
.field input { width: 100%; padding: 11px 14px; border: 2px solid #7f95bd; border-radius: 4px; background: var(--night); color: #fff; font: inherit }
.field input[dir="ltr"] { text-align: right }
.hint { color: var(--foam); font-size: 16px }
.err { color: var(--bad); font-size: 16px; font-weight: 700 }
.agree { display: flex; align-items: start; gap: 12px; font-weight: 400 }
[type="checkbox"] { flex: none; width: 24px; height: 24px; margin: 4px 0 0; accent-color: var(--moon) }
button { padding: 13px; border: 0; border-radius: 4px; background: var(--moon); color: var(--night); font: inherit; font-size: 21px; font-weight: 900; cursor: pointer }
button:hover { background: #fff }
form :focus-visible { outline: 3px solid var(--moon); outline-offset: 3px }

/* صفحة الفصل: سطر مريح للقراية */
.chapter { display: block; width: min(760px, 100% - 32px); margin: 40px auto; padding: 56px clamp(22px, 7vw, 84px) 60px; background: var(--paper); color: #2a2418; font: 22px/2.1 "Times New Roman", "Noto Naskh Arabic", serif }
.chapter h1 { margin-bottom: 26px; padding-bottom: 14px; border-bottom: 3px double #a08a55; font-size: clamp(34px, 5vw, 48px) }
.chapter p + p { margin-top: 16px }
.chapter a { color: #7a3a16; font-weight: 700 }
.chapter a:focus-visible { outline: 3px solid #7a3a16; outline-offset: 3px }

@media (max-width: 820px) {
  main { grid-template-columns: minmax(0, 1fr); gap: 26px; padding-top: 26px }
  .cover { order: -1; width: 170px; margin: 0 auto }
  .chapter { margin: 16px auto; padding-block: 34px }
  .chapter { font-size: 20px }
}
~~~

~~~svg images/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520" width="360" height="520">
  <rect width="360" height="520" rx="6" fill="#16294b"/><circle cx="180" cy="196" r="76" fill="#f3cf72"/><g fill="#e9e2cf"><circle cx="54" cy="150" r="3"/><circle cx="306" cy="128" r="3"/><circle cx="326" cy="236" r="2.5"/><circle cx="40" cy="250" r="2.5"/><circle cx="92" cy="206" r="2"/></g>
  <path d="M0 330q45-14 90 0t90 0 90 0 90 0v190H0z" fill="#24406d"/><path d="M154 344h52M140 366h80M160 390h40M146 414h68" stroke="#f3cf72" stroke-width="6" stroke-linecap="round"/><path d="M0 440q45-14 90 0t90 0 90 0 90 0v80H0z" fill="#0a1222"/>
  <path d="M150 326h60l-12 18h-36z" fill="#c9553d"/><path d="M180 326v-50" stroke="#16294b" stroke-width="5"/><path d="M185 268l30 50h-30z" fill="#fff"/>
  <g font-family="Times New Roman, Noto Naskh Arabic, serif" text-anchor="middle" fill="#f7f1e3"><text x="180" y="78" font-size="52" font-weight="700">ليالي البحر</text><text x="180" y="488" font-size="22">رواية · دار حبر</text></g><path d="M340 0h14a6 6 0 0 1 6 6v508a6 6 0 0 1-6 6h-14z" fill="#0a1222" opacity=".45"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#f3cf72"/><path d="M28 9c10 14 15 21 15 28a15 15 0 0 1-30 0c0-7 5-14 15-28z" fill="#0f1a30"/><path d="M20 37a8 8 0 0 0 7 8" fill="none" stroke="#f3cf72" stroke-width="4" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/sea.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 400" width="1440" height="400">
  <path d="M0 230q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0V400H0z" fill="#1b2f52"/><path d="M0 286q60 -18 120 0q60 18 120 0q60 -18 120 0q60 18 120 0q60 -18 120 0q60 18 120 0q60 -18 120 0q60 18 120 0q60 -18 120 0q60 18 120 0q60 -18 120 0q60 18 120 0V400H0z" fill="#24406d"/><path d="M0 344q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0q60 -14 120 0q60 14 120 0V400H0z" fill="#0a1222"/>
</svg>
~~~`, sol: R`~~~live 1030 1400 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اقرا الفصل الأول ببلاش | حبر</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/form.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> حبر</a>
</header>
<main>
  <div>
    <h1>اقرا الفصل الأول ببلاش</h1>
    <p class="lead">من رواية «ليالي البحر». سيب بياناتك والفصل يفتح على طول.</p>
  <form id="signup" action="thanks.html" method="get">
      <div class="field">
        <label for="name">اسمك</label>
        <input id="name" name="name" type="text" autocomplete="name" required>
        <span class="err">اكتب اسمك.</span>
      </div>

      <div class="field">
        <label for="wa">رقم الواتساب</label>
        <input id="wa" name="wa" type="tel" autocomplete="tel" dir="ltr" required aria-describedby="wa-hint"
               pattern="(\+20|0)?1[0125][0-9]{8}">
        <span class="hint" id="wa-hint">زي 01012345678، وينفع بالأرقام العربي</span>
        <span class="err">الرقم ده مش رقم موبايل مصري.</span>
      </div>

      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" dir="ltr" required>
        <span class="err">الإيميل ناقص أو فيه غلط.</span>
      </div>

      <label class="agree"><input type="checkbox" name="agree" value="yes" required> موافق أستلم رسايل عن الرواية (تقدر تلغي في أي وقت).</label>

      <button>ابعتلي الفصل</button>
    </form>
  </div>
  <img class="cover" src="images/cover.svg" alt="غلاف رواية ليالي البحر: مركب صغير تحت قمر كبير" width="360" height="520">
</main>
<footer>
  <p>دار حبر للنشر (دار متخيلة).</p>
</footer>
<script src="js/signup.js"></script>
</body>
</html>
~~~

~~~css css/form.css
/* the message shows after the person left the field or pressed «ابعتلي»: :user-invalid, not :invalid */
.err { display: none; }
.field input:user-invalid { border-color: #ff8d78; }
.field:has(input:user-invalid) .err { display: block; }
~~~

~~~js js/signup.js
const wa = document.getElementById('wa');
// ٠١٠ written with Arabic-Indic digits (or Persian ones from some keyboards) becomes 010 before the pattern checks it
function latinDigits(s) {
  return s.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x0660)
          .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x06F0)
          .replace(/[\s-]/g, '');
}
wa.addEventListener('input', () => {
  const fixed = latinDigits(wa.value);
  if (fixed !== wa.value) wa.value = fixed;
});
// what gets sent is one shape: +201012345678
document.getElementById('signup').addEventListener('submit', () => {
  wa.value = '+20' + wa.value.replace(/^(\+20|0)/, '');
});
~~~

~~~live 880 1080 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الفصل الأول | ليالي البحر</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> حبر</a>
</header>
<main class="chapter">
  <h1>الفصل الأول: الرجوع</h1>
  <p>رجع سالم القرية بعد عشرين سنة، ولقى البحر زي ما هو. البيوت هي اللي صغرت.</p>
  <p>كان فاكر الطريق من المحطة للمينا طويل، وكان بيمشيه وهو صغير في ساعة. مشاه الليلة دي في عشر دقايق، وفي إيده شنطة واحدة، وفي جيبه مفتاح باب مش متأكد إنه لسه موجود.</p>
  <p>على الرصيف كان فيه مركب واحد منوّر. راجل كبير قاعد على حبل ملفوف، بيخيّط شبكة على ضوء كلوب، ومرفعش راسه. قال: «اتأخرت».</p>
  <p>سالم وقف مكانه. الصوت ده كان متأكد إن صاحبه غرق في نفس البحر، من عشرين سنة بالظبط.</p>
  <p><a href="index.html">ارجع لصفحة الرواية</a></p>
</main>
<footer>
  <p>دار حبر للنشر (دار متخيلة).</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** ليل كحلي وغلاف الرواية (مركب تحت قمر كبير) وتحتهم موج، والفورم عليه خط أصفر بلون القمر. مفيش أي أحمر في الأول. اكتب رقم ناقص وسيب الحقل: الحدود بتبقى حمرا وتحتها «الرقم ده مش رقم موبايل مصري.» املا الفورم صح وابعته: بتفتح ورقة كتاب عليها الفصل.

**ليه كده:**
- **[[:user-invalid]] مع [[:has()]]:** [[.field:has(input:user-invalid) .err]] معناها «رسالة الخطأ اللي في نفس الـ field مع حقل الشخص لمسه وطلع غلط». من غير JavaScript.
- **الأرقام العربي:** الحرف [[٠]] رقمه في Unicode [[0x0660]]، و [[١]] بعده وهكذا. فـ [[charCodeAt(0) - 0x0660]] بيطلّع الرقم. والأرقام الفارسي ([[۰]] من [[0x06F0]]) بتيجي من بعض الكيبوردات، فبنحوّلها هي كمان. وبنشيل المسافات والشَرط.
- **[[pattern="(\+20|0)?1[0125][0-9]{8}"]]:** بيقبل [[010...]] و [[+2010...]] و [[10...]]. ووقت الإرسال بنشيل البداية ونحط [[+20]]، فالسيرفر يستلم شكل واحد بس ويقدر يدوّر عليه.
- **[[autocomplete]]** على الاسم والموبايل والإيميل: الموبايل بيملاهم بضغطة.
- **checkbox الموافقة [[required]]:** إذن صريح قبل أي رسايل، ومكتوب جنبه إنه يقدر يلغي.
- **الغلاف [[alt]] بيوصفه** («مركب صغير تحت قمر كبير»): ده المنتج نفسه، مش زينة.

**الغلطة الشائعة:** [[input:invalid { border-color: red }]]: الصفحة بتفتح والحقول كلها حمرا قبل ما الشخص يكتب حرف، وده بيخوّف الناس.

~~~text الناتج (Chrome)
أول ما الصفحة تفتح                 رسالة الخطأ: display = none (والحقل :invalid فعلًا)
كتبت ٠١٠١٢٣٤٥٦٧٨ بالكيبورد          value = "01012345678"   checkValidity() = true
كتبت 0123 وبعدين Tab                :user-invalid = true، والرسالة display = block
                                   حقل الاسم اللي متلمسش: :invalid = true بس رسالته لسه none
لصقت +20 101 234 5678 وبعتّ        /free-chapter/thanks.html?name=سارة&wa=+201012345678&email=sara@example.com&agree=yes
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "pay-tabs", site: 1, pic: "pay-tabs", t: R`صفحة دفع بتابات من غير JavaScript`, what: R`صفحة «ادفع تمن الرواية» لدار «حبر»: على ناحية الرواية والحساب، وعلى الناحية التانية ٣ تابات (محفظة موبايل، تحويل بنكي، كارت). التابات radios حقيقية مخفية بالشكل وكل radio جوه [[<label>]] شكله تاب، والمحتوى بيظهر بـ [[form:has(#t-bank:checked) .bank]] من غير سطر JavaScript. في كل تاب صفوف «الاسم والقيمة وزرار انسخ»، والقيمة ممكن تبقى طويلة جدًا (رقم حساب IBAN من ٢٩ حرف): على 360px لازم القيمة تلف لسطرين والزرار يفضل جنبها، مش يقع تحتها ([[grid-template-columns: minmax(0, 1fr) auto]] و [[overflow-wrap: anywhere]]). وتحت التابات [[<input type="file" accept="image/*">]] لصورة الإيصال، و «بعت» بيفتح [[thanks.html]]. شغلك الصفحتين و [[css/pay.css]] (التابات والصفوف) و [[js/copy.js]]. نمط صفحات الدفع اليدوي في المتاجر الصغيرة. من دروس «fieldset و radio» و «ملخص الأخطاء».`, tree: R`pay-tabs/ | فولدر المشروع
  index.html | الحساب والتابات والإيصال (شغلك)
  thanks.html | «الإيصال وصل» (شغلك)
  css/ | ملفات الشكل | ملفين مش واحد: الجاهز، واللي بتكتبه. تبدّل الجاهز من غير ما تلمس شغلك
    site.css | شكل «حبر» في النور (جاهز)
    pay.css | التابات، وصف «القيمة والزرار» (شغلك) | هو درس المشروع كله
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    copy.js | زرار «انسخ» بس (شغلك) | لو اتمسح الصفحة لسه بتشتغل
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    cover.svg | غلاف الرواية جنب الحساب | نفس ملف المشروع اللي فات
    receipt.svg | في صفحة «الإيصال وصل»`, done: R`Tab بيوقف على التابات والأسهم بتنقّل بينها والمحتوى بيتغيّر، والصفحة بتشتغل لو قفلت JavaScript من DevTools (ماعدا زرار انسخ)، وعلى 360px في تاب «تحويل بنكي» رقم الحساب في سطرين وزرار «انسخ» جنبه ومفيش scroll أفقي، و axe صفر violations.`, ext: R`الإيصال مطلوب في المحفظة والتحويل ومش مطلوب في الكارت: اخفي مربع الإيصال لما تاب «كارت» يبقى مختار، بقاعدة [[:has()]] واحدة في [[pay.css]].`, ready: R`الأسماء اللي التصميم مستنيها: [[class="tabs"]]، و [[class="panel wallet"]] و [[panel bank]] و [[panel card]]، و [[class="row"]] وجواها [[class="copy"]]، و [[class="receipt"]] و [[class="send"]]، والحساب [[<aside class="order">]]. من غير [[pay.css]] بتاعك التلات محتويات هيبقوا ظاهرين تحت بعض: ابدأ من هنا.

~~~css css/site.css
/* تصميم الدفع في «حبر»: الرواية والحساب على ناحية، والدفع على الناحية التانية. التابات وصف «القيمة والزرار» مش هنا: دول في css/pay.css، وده شغلك. */
:root { --night: #0f1a30; --sea: #24406d; --moon: #f3cf72; --paper: #f7f1e3; --foam: #c3d0e6; --bad: #ffb3a4 }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; font: 18px/1.75 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
h1, h2 { font-family: "Times New Roman", "Noto Naskh Arabic", serif; line-height: 1.3 }
header { padding: 16px max(20px, calc(50% - 540px)); background: var(--night) }
header a { display: inline-flex; align-items: center; gap: 12px; color: #fff; font: 700 28px/1.3 "Times New Roman", "Noto Naskh Arabic", serif; text-decoration: none }
header img { width: 42px }
header a:focus-visible { outline: 3px solid var(--moon); outline-offset: 4px }
footer { padding: 16px max(20px, calc(50% - 540px)); background: #0a1222; color: var(--foam); font-size: 16px }

body { background: #e6ebf3; color: var(--night) }
main { display: grid; grid-template-columns: minmax(0, 1fr) 340px; align-items: start; gap: 48px; width: min(1080px, 100% - 32px); margin: 0 auto; padding: 40px 0 56px }
h1 { grid-column: 1 / -1; font-size: clamp(34px, 4.6vw, 54px) }
form { min-width: 0 }
fieldset { min-width: 0; margin: 0; padding: 0; border: 0 }
legend { margin-bottom: 12px; padding: 0; font-size: 21px; font-weight: 900 }
.tabs label { font-weight: 700; font-size: 19px }
.panel { padding: 24px 26px; background: #fff }
.panel p { margin-bottom: 10px }
.row span { display: block; color: #4a5b7d; font-size: 16px }
.row code { font: 700 21px/1.5 Consolas, monospace }
.copy { min-width: 96px; padding: 8px 14px; border: 2px solid var(--night); border-radius: 4px; background: #fff; color: var(--night); font: inherit; font-weight: 700; cursor: pointer }
.copy:hover { background: var(--moon) }
.receipt { display: grid; gap: 8px; margin-top: 22px }
.receipt label { font-weight: 700 }
[type="file"] { width: 100%; padding: 16px; border: 2px dashed #6f82a8; border-radius: 4px; background: #fff; color: inherit; font: inherit }
::file-selector-button { margin-inline-end: 14px; padding: 8px 16px; border: 0; border-radius: 4px; background: var(--sea); color: #fff; font: inherit; font-weight: 700; cursor: pointer }
.send { width: 100%; margin-top: 22px; padding: 14px; border: 0; border-radius: 4px; background: var(--night); color: #fff; font: inherit; font-size: 21px; font-weight: 900; cursor: pointer }
.send:hover { background: var(--sea) }
:focus-visible { outline: 3px solid #b5461f; outline-offset: 3px }

/* الحساب */
.order { padding: 28px; background: var(--night); color: #fff }
.order img { width: 190px; margin: 0 auto 20px }
.order h2 { font-size: 30px }
.order dl { margin: 10px 0 0 }
.order dl div { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #40557f }
.order dd { margin: 0 }
.order div:last-child { border: 0; color: var(--moon); font-size: 24px; font-weight: 900 }

.done { grid-template-columns: 1fr 360px; align-items: center }
.done h1 { grid-column: auto }
.done p { margin-top: 12px; font-size: 20px }
.done a { color: #8f3514; font-weight: 700 }

@media (max-width: 820px) {
  main, .done { grid-template-columns: minmax(0, 1fr); gap: 24px; padding-top: 26px }
  .order { display: grid; grid-template-columns: 96px 1fr; gap: 0 20px; padding: 18px; order: -1 }
  h1 { order: -2 }
  .order img { grid-row: span 2; margin: 0 }
  .order h2 { font-size: 24px }
  .panel { padding: 18px }
}
~~~

~~~svg images/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520" width="360" height="520">
  <rect width="360" height="520" rx="6" fill="#16294b"/><circle cx="180" cy="196" r="76" fill="#f3cf72"/><g fill="#e9e2cf"><circle cx="54" cy="150" r="3"/><circle cx="306" cy="128" r="3"/><circle cx="326" cy="236" r="2.5"/><circle cx="40" cy="250" r="2.5"/><circle cx="92" cy="206" r="2"/></g>
  <path d="M0 330q45-14 90 0t90 0 90 0 90 0v190H0z" fill="#24406d"/><path d="M154 344h52M140 366h80M160 390h40M146 414h68" stroke="#f3cf72" stroke-width="6" stroke-linecap="round"/><path d="M0 440q45-14 90 0t90 0 90 0 90 0v80H0z" fill="#0a1222"/>
  <path d="M150 326h60l-12 18h-36z" fill="#c9553d"/><path d="M180 326v-50" stroke="#16294b" stroke-width="5"/><path d="M185 268l30 50h-30z" fill="#fff"/>
  <g font-family="Times New Roman, Noto Naskh Arabic, serif" text-anchor="middle" fill="#f7f1e3"><text x="180" y="78" font-size="52" font-weight="700">ليالي البحر</text><text x="180" y="488" font-size="22">رواية · دار حبر</text></g><path d="M340 0h14a6 6 0 0 1 6 6v508a6 6 0 0 1-6 6h-14z" fill="#0a1222" opacity=".45"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#f3cf72"/><path d="M28 9c10 14 15 21 15 28a15 15 0 0 1-30 0c0-7 5-14 15-28z" fill="#0f1a30"/><path d="M20 37a8 8 0 0 0 7 8" fill="none" stroke="#f3cf72" stroke-width="4" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/receipt.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 320" width="360" height="320">
  <circle cx="180" cy="160" r="150" fill="#d6deeb"/><path d="M96 40h168v236l-21-14-21 14-21-14-21 14-21-14-21 14-21-14-21 14z" fill="#fff"/><path d="M122 74h76M122 98h116M122 122h116" stroke="#9fb0c9" stroke-width="8" stroke-linecap="round"/><path d="M122 154h116" stroke="#0f1a30" stroke-width="4" stroke-dasharray="8 7"/><circle cx="236" cy="214" r="50" fill="#1d6b4f"/><path d="M212 215l17 18 32-36" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~`, sol: R`~~~live 970 1290 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادفع | رواية ليالي البحر</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/pay.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> حبر</a>
</header>
<main>
  <h1>ادفع تمن الرواية: ٢٥٠ جنيه</h1>
  <form action="thanks.html" method="get">
    <fieldset>
      <legend>هتدفع إزاي؟</legend>
      <div class="tabs">
        <label><input type="radio" name="method" id="t-wallet" value="wallet" checked> محفظة موبايل</label>
        <label><input type="radio" name="method" id="t-bank" value="bank"> تحويل بنكي</label>
        <label><input type="radio" name="method" id="t-card" value="card"> كارت</label>
      </div>
    </fieldset>

    <div class="panel wallet">
      <p>حوّل على رقم المحفظة ده، وبعدين ارفع صورة الإيصال تحت.</p>
      <div class="row"><div><span>رقم المحفظة</span><code>01000000000</code></div><button type="button" class="copy">انسخ</button></div>
      <div class="row"><div><span>المبلغ</span><code>250</code></div><button type="button" class="copy">انسخ</button></div>
    </div>

    <div class="panel bank">
      <p>حوّل من تطبيق البنك على الحساب ده.</p>
      <div class="row"><div><span>اسم الحساب</span><code>دار حبر للنشر</code></div><button type="button" class="copy">انسخ</button></div>
      <div class="row"><div><span>رقم الحساب (IBAN)</span><code>EG000000000000000000000000000</code></div><button type="button" class="copy">انسخ</button></div>
    </div>

    <div class="panel card">
      <p>الدفع بالكارت بيفتح صفحة الدفع الآمنة بتاعة البنك (مش في المشروع ده).</p>
    </div>

    <div class="receipt">
      <label for="receipt">صورة الإيصال (لو حوّلت)</label>
      <input id="receipt" name="receipt" type="file" accept="image/*">
    </div>
    <button class="send">بعت</button>
  </form>
  <aside class="order" aria-label="طلبك">
    <img src="images/cover.svg" alt="غلاف رواية ليالي البحر" width="360" height="520">
    <h2>ليالي البحر</h2>
    <dl>
      <div><dt>نسخة ورقية</dt><dd>٢٢٠ ج</dd></div>
      <div><dt>الشحن</dt><dd>٣٠ ج</dd></div>
      <div><dt>المطلوب</dt><dd>٢٥٠ ج</dd></div>
    </dl>
  </aside>
</main>
<footer>
  <p>دار حبر للنشر (دار متخيلة).</p>
</footer>
<script src="js/copy.js"></script>
</body>
</html>
~~~

~~~css css/pay.css
/* the tabs: real radios (keyboard + screen reader), the label is what you see */
.tabs { display: flex; gap: 6px; }
.tabs input { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
.tabs label { flex: 1; text-align: center; padding: 12px 6px; border-radius: 8px 8px 0 0; background: #c6d1e4; cursor: pointer; }
.tabs label:has(input:checked) { background: white; box-shadow: inset 0 5px 0 #f3cf72; }
.tabs label:has(input:focus-visible) { outline: 3px solid #b5461f; outline-offset: -3px; }

/* one rule per tab: the panel whose radio is checked shows */
.panel { display: none; }
form:has(#t-wallet:checked) .wallet,
form:has(#t-bank:checked) .bank,
form:has(#t-card:checked) .card { display: block; }

/* the value can be long (an account number): it wraps, and the copy button stays beside it */
.row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 10px 0; border-block-end: 1px solid #ccd6e6; }
.row code { overflow-wrap: anywhere; }
~~~

~~~js js/copy.js
// the only JavaScript on the page: the copy buttons (the tabs work without it)
document.addEventListener('click', async e => {
  const b = e.target.closest('.copy');
  if (!b) return;
  const text = b.previousElementSibling.querySelector('code').textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = 'اتنسخ ✓'; }
  catch { b.textContent = 'انسخ بإيدك'; }
  setTimeout(() => b.textContent = 'انسخ', 1500);
});
~~~

~~~live 570 690 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الإيصال وصل | حبر</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> حبر</a>
</header>
<main class="done">
  <div>
    <h1>الإيصال وصل</h1>
    <p>بنراجع التحويل في نفس اليوم، والنسخة بتطلع مع أول مندوب.</p>
    <p><a href="index.html">ارجع لصفحة الدفع</a></p>
  </div>
  <img src="images/receipt.svg" alt="" width="360" height="320">
</main>
<footer>
  <p>دار حبر للنشر (دار متخيلة).</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** عنوان «ادفع تمن الرواية: ٢٥٠ جنيه»، وكارت كحلي فيه الغلاف والحساب، و ٣ تابات المختار فيهم أبيض وعليه خط أصفر ولازق في المربع اللي تحته. في «محفظة موبايل» رقم المحفظة والمبلغ وجنب كل واحد زرار «انسخ». دوس «تحويل بنكي» والمحتوى بيتغيّر. على الموبايل رقم الحساب الطويل بيلف لسطرين والزرار جنبه. (المعاينة هنا جوه صندوق المتصفح مانعه من الـ clipboard، فـ «انسخ» فيها بيقول «انسخ بإيدك». عندك هينسخ.)

**ليه كده:**
- **التابات radios:** [[name="method"]] واحد، فواحد بس مختار، والأسهم بتنقّل بينهم، وقيمته بتتبعت مع الفورم. وكل radio ليه [[id]] عشان الـ CSS يسأل عنه: [[form:has(#t-bank:checked) .bank { display: block; }]].
- **مفيش JavaScript للتابات:** الزرار الوحيد اللي محتاج سكربت هو «انسخ» ([[navigator.clipboard.writeText]])، ولو النسخ اترفض بيقول «انسخ بإيدك».
- **القيمة الطويلة:** [[grid-template-columns: minmax(0, 1fr) auto]]: العمود التاني على قد الزرار، والأول ياخد الباقي. و [[minmax(0, …)]] بيسمح للعمود يصغر عن طول الكلمة، و [[overflow-wrap: anywhere]] بيكسر الرقم الطويل.
- **[[type="file"]] و [[accept="image/*"]]:** المتصفح بيفتح الصور بس. ومع [[method="get"]] اسم الملف بس اللي بيتبعت، مش الصورة. رفع الملف الحقيقي محتاج [[method="post"]] و [[enctype="multipart/form-data"]] وسيرفر (درس «إرسال الفورم» في الوحدة اللي بعدها).
- **الحساب [[<aside aria-label="طلبك">]]:** جزء جنب الموضوع الأساسي وليه اسم، فاللي بيتنقّل بقارئ الشاشة يوصله على طول.

**فخ قسته:** الصفحة [[dir="rtl"]]، فالسهم **الشمال** هو اللي بيروح للتاب اللي بعده، واليمين بيرجع (ومن أول تاب بيلف لآخر واحد). ده صح: الاتجاه بيمشي مع اتجاه الصفحة.

**المشكلة اللي الصفحة دي بتحلها:** الطريقة اللي بتيجي على البال [[.row { display: flex; flex-wrap: wrap; justify-content: space-between; }]]. على 360px رقم الحساب مبيتكسرش، فالزرار بيقع لسطر لوحده تحت القيمة، والرقم نفسه بيزق الصفحة بالعرض. قستها جنب الحل (الأرقام من أول الصف):

~~~text الناتج (Chrome، 360px، تاب «تحويل بنكي»، رقم الحساب)
                 overflow أفقي   أول القيمة   أول الزرار    الزرار فين
flex + wrap      9px             41           82            تحت القيمة
grid (الحل)      0               41           30            جنبها (والقيمة سطرين، طولها 56px)

Tab ثم سهم يمين    من «محفظة» لـ «كارت» (لفّ لآخر تاب)
سهم شمال           رجع لـ «محفظة»
«انسخ»             الزرار بقى «اتنسخ ✓»، والـ clipboard فيه 01000000000
«بعت»              /pay-tabs/thanks.html?method=wallet&receipt=receipt.png
JavaScript مقفول   تاب «تحويل بنكي» فتح عادي
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'كبير', dir: "sabah-checkout", site: 1, pic: "sabah-checkout", t: R`Checkout لمتجر قهوة متخيل (من غير دفع حقيقي)`, what: R`صفحة طلب لـ «بُن الصباح»: بياناتك (autocomplete كامل)، وعنوان الشحن في شبكة عمودين بتبقى عمود واحد على الموبايل والحقل الطويل [[grid-column: 1 / -1]]، وطريقة الدفع radio cards (كارت أو كاش)، وكوبون بتاريخ انتهاء بيتحسب لآخر اليوم مش أوله، وملخص أخطاء، ومنع الإرسال مرتين، ومسودة بتتحفظ في localStorage كل ثانية **من غير** أي حقل حساس (رقم الكارت مثلًا)، وصفحة «البن في السكة» بعد النجاح. الألوان والخطوط والإيصال جاهزين في [[css/site.css]]. شغلك الصفحتين، و [[css/checkout.css]] (العمودين والشبكة وكروت الدفع)، و [[js/checkout.js]]. فكرة «الفورم الطويل اللي بيرجع مكان ما وقفت».`, tree: R`sabah-checkout/ | فولدر المشروع
  index.html | الفورم والسلة (شغلك)
  thanks.html | «البن في السكة» (شغلك) | مؤقتًا هي كمان السيرفر: الكود بيسألها قبل ما يفتحها
  css/ | ملفات الشكل | ملفين مش واحد: الجاهز، واللي بتكتبه. تبدّل الجاهز من غير ما تلمس شغلك
    site.css | هوية «بُن الصباح» والإيصال (جاهز) | نفس ألوان باقي صفحات المتجر
    checkout.css | العمودين والشبكة وكروت الدفع (شغلك) | متوصّل بعد site.css
  js/ | ملفات JavaScript | الـ HTML بيقول الصفحة فيها إيه، وده بيقول بتعمل إيه لما الزائر يلمسها
    checkout.js | الدفع والكوبون والمسودة والإرسال (شغلك) | أكبر ملف في المشروع: ٥ أجزاء، وكل جزء ليه عنوان في تعليق
  images/ | الرسومات | الصفحة بتوصلها بـ images/، والـ css بـ ../images/ لأنه جوه فولدر جنبها
    logo.svg | في الهيدر
    bags.svg | كيسين البن فوق الإيصال
    scooter.svg | المندوب في صفحة النجاح`, done: R`على 360px عمود واحد وعلى 800px عمودين، والإرسال الفاضي بيحط الـ focus على الملخص وفيه عدد الأخطاء ولينك لكل واحد، وقفل التاب وفتحه بيرجّع كل الحقول ما عدا الحساسة (اتأكد من Application › Local Storage إن رقم الكارت مش متخزن)، وكوبون بينتهي النهارده لسه شغال الساعة 11 بالليل، و axe صفر violations، والدبل كليك بيبعت طلب واحد، ولو الطلب فشل (Network › Offline) الزرار بيرجع والبيانات متمسحتش.`, ext: R`زوّد رسالة تأكيد بتفتح واتساب برسالة جاهزة ([[wa.me/?text=]] و [[encodeURIComponent]])، ونسخة إنجليزي بـ [[dir="ltr"]] من غير ما تغيّر الـ CSS.`, ready: R`الأسماء اللي التصميم مستنيها: الفورم [[id="checkout"]]، وكل حقل جوه [[class="field"]]، و [[class="cardbox"]] و [[class="coupon"]] و [[class="summary"]] و [[class="fail"]] و [[class="send"]]، والسلة [[<aside class="cart">]] والإجمالي [[class="total"]]، و [[<main class="done">]] في صفحة النجاح.

~~~css css/site.css
/* تصميم صفحة الدفع في «بُن الصباح». العمودين وكروت الدفع مش هنا: دول في css/checkout.css، وده شغلك. */
:root { --plum: #3c1f33; --apricot: #f08a4b; --sun: #ffcf5c; --rose: #b23a34; --cream: #fff3e6; --soft: #6d4a5f; --line: #dcb999 }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--cream); color: var(--plum); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
a { color: var(--rose) }
:focus-visible { outline: 3px solid var(--rose); outline-offset: 3px }
h1 { font: 700 clamp(40px, 5vw, 62px)/1.2 "Times New Roman", "Noto Naskh Arabic", serif }

header { padding: 14px max(20px, calc(50% - 560px)); background: var(--plum) }
header a { display: inline-flex; align-items: center; gap: 12px; color: #fff; font: 700 27px/1.4 "Times New Roman", "Noto Naskh Arabic", serif; text-decoration: none }
header img { width: 44px }
header :focus-visible { outline-color: var(--sun) }
footer { padding: 18px max(20px, calc(50% - 560px)); background: var(--plum); color: #f4dfd0; font-size: 16px }

main { width: min(1120px, 100% - 32px); margin: 0 auto; padding: 40px 0 56px }
main > h1 { margin-bottom: 26px }
fieldset { min-width: 0; margin: 0; padding: 0; border: 0 }
#checkout > fieldset { padding: 22px 26px 26px; background: #fff; border-top: 10px solid var(--apricot) }
#checkout > fieldset > legend { float: inline-start; width: 100%; margin-bottom: 14px; padding: 0; font-size: 24px; font-weight: 900 }
#checkout > fieldset > legend + * { clear: both }
.cardbox legend { padding: 0; font-weight: 900 }
.cardbox { background: #fff8ee; border: 2px dashed var(--line) }
label { font-weight: 700 }
.field input, .coupon input { width: 100%; min-width: 0; padding: 10px 12px; border: 2px solid var(--line); border-radius: 6px; background: #fff; color: inherit; font: inherit }
input[dir="ltr"] { text-align: right }
.field input:focus, .coupon input:focus { border-color: var(--plum) }
[type="radio"] { width: 22px; height: 22px; margin: 0; accent-color: var(--rose) }
button { padding: 10px 26px; border: 2px solid var(--plum); border-radius: 6px; background: #fff; color: var(--plum); font: inherit; font-weight: 700; cursor: pointer }
.send { padding: 15px; background: var(--plum); color: #fff; font-size: 22px; font-weight: 900 }
.send:hover { background: var(--rose); border-color: var(--rose) }
.send:disabled { background: var(--soft); border-color: var(--soft); cursor: wait }
.hint { margin-top: 6px; color: var(--soft); font-size: 16px }
.fail { padding: 12px 18px; background: var(--rose); color: #fff; font-weight: 700 }
.summary { padding: 16px 22px; background: #fff; border-inline-start: 12px solid var(--rose) }
.summary h2 { color: var(--rose); font-size: 21px }
.summary ul { margin: 6px 0 0; padding-inline-start: 20px }

/* السلة: كيسين البن فوق، والإيصال تحتهم بحرف مشرشر */
.cart { padding: 0 22px 34px; background: #fff; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 14px), 95% 100%, 90% calc(100% - 14px), 85% 100%, 80% calc(100% - 14px), 75% 100%, 70% calc(100% - 14px), 65% 100%, 60% calc(100% - 14px), 55% 100%, 50% calc(100% - 14px), 45% 100%, 40% calc(100% - 14px), 35% 100%, 30% calc(100% - 14px), 25% 100%, 20% calc(100% - 14px), 15% 100%, 10% calc(100% - 14px), 5% 100%, 0 calc(100% - 14px)) }
.cart img { width: calc(100% + 44px); max-width: none; margin: 0 -22px 16px }
.cart h2 { font: 700 32px/1.4 "Times New Roman", "Noto Naskh Arabic", serif }
.cart ul { margin: 0; padding: 0; list-style: none }
.cart li:not([hidden]), .total { display: flex; justify-content: space-between; gap: 10px; padding: 9px 0; border-bottom: 2px dotted var(--line) }
.total { border: 0; font-size: 24px; font-weight: 900 }
.total output { color: var(--rose) }

/* صفحة «اتطلب»: رسمة بعرض الصفحة */
.done { display: grid; grid-template-columns: 1fr 1.1fr; align-items: center; gap: 40px; width: auto; margin: 0; padding: 0 max(20px, calc(50vw - 560px)) 0 0; background: #fff }
.done img { width: 100% }
.done p { margin-top: 14px; font-size: 20px }
@media (max-width: 820px) {
  .done { grid-template-columns: minmax(0, 1fr); padding: 0; gap: 0 }
  .done div { padding: 30px 20px }
  .done img { order: -1 }
}
@media (max-width: 480px) { #checkout > fieldset { padding-inline: 18px } }
~~~

~~~svg images/bags.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 190" width="320" height="190">
  <rect width="320" height="190" fill="#f08a4b"/><path d="M160 190L480 190L477 236zM160 190L467 280L451 323zM160 190L429 363L402 400zM160 190L370 432L333 459zM160 190L293 481L250 497zM160 190L206 507L160 510zM160 190L114 507L70 497zM160 190L27 481L-13 459zM160 190L-50 432L-82 400zM160 190L-109 363L-131 323zM160 190L-147 280L-157 236zM160 190L-160 190L-157 144zM160 190L-147 100L-131 57zM160 190L-109 17L-82 -20zM160 190L-50 -52L-13 -79zM160 190L27 -101L70 -117zM160 190L114 -127L160 -130zM160 190L206 -127L250 -117zM160 190L293 -101L333 -79zM160 190L370 -52L402 -20zM160 190L429 17L451 57zM160 190L467 100L477 144z" fill="#f49a5f"/><path d="M44 190a116 116 0 0 1 232 0z" fill="#ffcf5c"/><g transform="translate(54 0)"><path d="M0 34h92l10 128q-56 14-112 0z" fill="#fff3e6"/><path d="M-2 12h96v26H-2z" fill="#5a3049"/><path d="M-2 21h96" stroke="#ffcf5c" stroke-width="3"/><circle cx="46" cy="98" r="28" fill="#8a4a2c"/><path d="M18 98a28 28 0 0 1 56 0z" fill="#5b2f28"/><path d="M20 106h52M26 115h40" stroke="#fff3e6" stroke-width="4"/><path d="M22 54h48" stroke="#3c1f33" stroke-width="6" stroke-linecap="round"/></g><g transform="translate(174 0)"><path d="M0 34h92l10 128q-56 14-112 0z" fill="#fff3e6"/><path d="M-2 12h96v26H-2z" fill="#5a3049"/><path d="M-2 21h96" stroke="#ffcf5c" stroke-width="3"/><circle cx="46" cy="98" r="28" fill="#f08a4b"/><path d="M18 98a28 28 0 0 1 56 0z" fill="#ffcf5c"/><path d="M20 106h52M26 115h40" stroke="#fff3e6" stroke-width="4"/><path d="M22 54h48" stroke="#3c1f33" stroke-width="6" stroke-linecap="round"/></g><path d="M0 170h320v20H0z" fill="#3c1f33"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
~~~

~~~svg images/scooter.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 420" width="620" height="420">
  <rect width="620" height="420" fill="#f08a4b"/><path d="M310 340L930 340L924 428zM310 340L905 515L874 598zM310 340L832 675L779 746zM310 340L716 809L645 862zM310 340L568 904L485 935zM310 340L398 954L310 960zM310 340L222 954L135 935zM310 340L52 904L-25 862zM310 340L-96 809L-159 746zM310 340L-212 675L-254 598zM310 340L-285 515L-304 428zM310 340L-310 340L-304 252zM310 340L-285 165L-254 82zM310 340L-212 5L-159 -66zM310 340L-96 -129L-25 -182zM310 340L52 -224L135 -255zM310 340L222 -274L310 -280zM310 340L398 -274L485 -255zM310 340L568 -224L645 -182zM310 340L716 -129L779 -66zM310 340L832 5L874 82zM310 340L905 165L924 252z" fill="#f49a5f"/><circle cx="310" cy="340" r="210" fill="#ffcf5c"/><path d="M0 356h620v64H0z" fill="#3c1f33"/><path d="M30 388h70M160 388h70M290 388h70M420 388h70M550 388h50" stroke="#ffcf5c" stroke-width="7"/>
  <circle cx="196" cy="322" r="38" fill="#3c1f33"/><circle cx="196" cy="322" r="17" fill="#fff3e6"/><circle cx="446" cy="322" r="38" fill="#3c1f33"/><circle cx="446" cy="322" r="17" fill="#fff3e6"/><path d="M150 292c4-34 30-52 66-52h70l22 58h52l36-128h34l28 128-30 4-16-66-26 98H236c0-26-18-42-40-42s-34 10-46 0z" fill="#b23a34"/><path d="M382 168h52" stroke="#3c1f33" stroke-width="13" stroke-linecap="round"/><path d="M222 226h86" stroke="#3c1f33" stroke-width="18" stroke-linecap="round"/>
  <rect x="128" y="126" width="108" height="100" rx="8" fill="#3c1f33"/><circle cx="182" cy="176" r="26" fill="#ffcf5c"/><path d="M156 178h52a26 26 0 0 1-52 0z" fill="#d9574f"/>
  <path d="M272 222l64-4 4 76h34" fill="none" stroke="#2c1420" stroke-width="28" stroke-linejoin="round" stroke-linecap="round"/><path d="M252 220c-6-60 6-96 40-96 30 0 40 34 38 98z" fill="#fff3e6"/><path d="M302 146l44 34 44-10" fill="none" stroke="#fff3e6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><circle cx="396" cy="170" r="11" fill="#b97852"/><circle cx="296" cy="88" r="32" fill="#b97852"/><path d="M260 92c-4-36 14-54 38-54 26 0 40 20 36 46z" fill="#3c1f33"/><path d="M318 92h.1" stroke="#2c1420" stroke-width="7" stroke-linecap="round"/><path d="M308 106q8 6 15 1" stroke="#2c1420" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>
~~~`, sol: R`**ترتيب البناء:** الـ HTML الأول بكل الحقول وأنواعها و [[autocomplete]]، وبعدين [[checkout.css]] (عمود واحد، وبعدين العمودين)، وبعدين JavaScript حتة حتة بالترتيب ده: الكارت أو الكاش، والكوبون، والمسودة، والملخص، والإرسال. وجرّب كل حتة قبل اللي بعدها.

**مهم:** شغّله من سيرفر محلي (Live Server في VS Code، أو [[python -m http.server]] في الفولدر) مش بفتح الملف على طول، لأن [[fetch]] مبيشتغلش على [[file://]].

~~~live 1430 2200 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>إتمام الطلب | بُن الصباح</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/checkout.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> بُن الصباح</a>
</header>
<main>
<h1>إتمام الطلب</h1>

<div class="layout">
<form id="checkout" novalidate>
  <div class="summary" id="summary" tabindex="-1" hidden>
    <h2>فيه <span id="count"></span> لازم تتصلّح:</h2>
    <ul id="errors"></ul>
  </div>

  <fieldset>
    <legend>بياناتك</legend>
    <div class="grid">
      <div class="field wide">
        <label for="name">الاسم بالكامل</label>
        <input id="name" name="name" autocomplete="name" required>
      </div>
      <div class="field">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" dir="ltr" required>
      </div>
      <div class="field">
        <label for="phone">الموبايل</label>
        <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr" required pattern="01[0125][0-9]{8}">
      </div>
    </div>
  </fieldset>

  <fieldset>
    <legend>عنوان الشحن</legend>
    <div class="grid">
      <div class="field wide">
        <label for="street">الشارع ورقم العمارة والشقة</label>
        <input id="street" name="street" autocomplete="address-line1" required>
      </div>
      <div class="field">
        <label for="city">المدينة</label>
        <input id="city" name="city" autocomplete="address-level2" required>
      </div>
      <div class="field">
        <label for="area">المحافظة</label>
        <input id="area" name="area" autocomplete="address-level1" required>
      </div>
    </div>
  </fieldset>

  <fieldset>
    <legend>طريقة الدفع</legend>
    <div class="pay">
      <label class="card"><input type="radio" name="pay" value="cash" checked> كاش عند الاستلام</label>
      <label class="card"><input type="radio" name="pay" value="card"> كارت</label>
    </div>
    <!-- disabled while «كاش» is chosen: a disabled field is neither validated nor sent -->
    <fieldset class="cardbox" id="cardbox" disabled hidden>
      <legend>بيانات الكارت</legend>
      <div class="grid">
        <div class="field wide">
          <label for="ccnum">رقم الكارت</label>
          <input id="ccnum" name="ccnum" autocomplete="cc-number" inputmode="numeric" dir="ltr" required pattern="[0-9 ]{12,23}">
        </div>
        <div class="field">
          <label for="ccexp">تاريخ الانتهاء</label>
          <input id="ccexp" name="ccexp" autocomplete="cc-exp" dir="ltr" placeholder="MM/YY" required pattern="(0[1-9]|1[0-2])/[0-9]{2}">
        </div>
        <div class="field">
          <label for="cccsc">CVV</label>
          <input id="cccsc" name="cccsc" autocomplete="cc-csc" inputmode="numeric" dir="ltr" required pattern="[0-9]{3,4}">
        </div>
      </div>
    </fieldset>
  </fieldset>

  <fieldset>
    <legend>كوبون خصم</legend>
    <div class="coupon">
      <label for="coupon" class="visually-hidden">كود الكوبون</label>
      <input id="coupon" name="coupon" dir="ltr" autocomplete="off" aria-describedby="coupon-msg">
      <button type="button" id="apply">طبّق</button>
    </div>
    <p id="coupon-msg" class="hint" aria-live="polite"></p>
  </fieldset>

  <p id="fail" class="fail" role="alert" hidden>الطلب متبعتش (النت فاصل؟). بياناتك زي ما هي، جرّب تاني.</p>
  <button id="send" class="send">اطلب</button>
</form>

<aside class="cart" aria-labelledby="cart-title">
  <img src="images/bags.svg" alt="كيسين بن من بُن الصباح: محوّج وفاتح" width="320" height="190">
  <h2 id="cart-title">طلبك</h2>
  <ul>
    <li><span>بن محوّج، ربع كيلو</span><span>١٨٠ ج</span></li>
    <li><span>بن فاتح، ربع كيلو</span><span>١٦٠ ج</span></li>
    <li><span>الشحن</span><span>٤٠ ج</span></li>
    <li id="discount-row" hidden><span>الخصم</span><span id="discount"></span></li>
  </ul>
  <p class="total"><span>الإجمالي</span><output id="total">٣٨٠ ج</output></p>
</aside>
</div>
</main>
<footer>
  <p>بُن الصباح (متجر متخيل): مفيش دفع حقيقي في المشروع ده.</p>
</footer>
<script src="js/checkout.js"></script>
</body>
</html>
~~~

~~~css css/checkout.css
/* the form beside the cart from 800px up, the cart under it on a phone */
.layout { display: grid; gap: 24px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 800px) { .layout { grid-template-columns: minmax(0, 1fr) 300px; align-items: start; } .cart { position: sticky; top: 20px; } }

form { display: grid; gap: 20px; }

/* two columns from 600px up, the long fields take the whole row */
.grid { clear: both; display: grid; gap: 14px; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 600px) { .grid { grid-template-columns: 1fr 1fr; } .wide { grid-column: 1 / -1; } }
.field { display: grid; gap: 4px; min-width: 0; }
[aria-invalid="true"] { border-color: #b23a34 !important; background: #fdeeed !important; }

.pay { clear: both; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.card { display: flex; gap: 10px; align-items: center; padding: 14px; border: 2px solid #dcb999; border-radius: 6px; cursor: pointer; }
.card:has(input:checked) { border-color: #3c1f33; background: #ffcf5c; }
.card:has(input:focus-visible) { outline: 3px solid #b23a34; outline-offset: 3px; }
.cardbox { margin-block-start: 14px; padding: 16px; }

.coupon { clear: both; display: flex; gap: 10px; }

.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
~~~

~~~js js/checkout.js
const form = document.getElementById('checkout');
const send = document.getElementById('send');
const fail = document.getElementById('fail');
const cardbox = document.getElementById('cardbox');
const DRAFT = 'sabah-checkout-draft';
const SUBTOTAL = 380; // 180 + 160 + 40 shipping

// ---------- card or cash ----------
function payChanged() {
  const card = form.elements.pay.value === 'card';
  cardbox.hidden = !card;
  cardbox.disabled = !card; // disabled: not validated, not sent
}
form.addEventListener('change', e => { if (e.target.name === 'pay') payChanged(); });

// ---------- coupon: valid until the END of its last day, in the reader's time zone ----------
const COUPONS = {
  SABAH10: { pct: 10, until: '2026-12-31' },
  WINTER5: { pct: 5, until: '2026-01-31' },
};
function couponState(code, now = new Date()) {
  const c = COUPONS[code.trim().toUpperCase()];
  if (!c) return { ok: false, msg: 'الكود ده مش موجود.' };
  // new Date('2026-12-31') is midnight UTC: 2 AM in Cairo, and the code would die at the START of the day
  const [y, m, d] = c.until.split('-').map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59, 999);
  if (now > end) return { ok: false, msg: 'الكود ده خلص يوم ' + c.until + '.' };
  return { ok: true, pct: c.pct, msg: 'اتطبّق خصم ' + c.pct + '٪.' };
}
const money = n => n.toLocaleString('ar-EG') + ' ج';
function applyCoupon() {
  const input = form.elements.coupon;
  const s = input.value ? couponState(input.value) : { ok: false, msg: '' };
  document.getElementById('coupon-msg').textContent = s.msg;
  const off = s.ok ? Math.round(SUBTOTAL * s.pct / 100) : 0;
  document.getElementById('discount-row').hidden = !off;
  document.getElementById('discount').textContent = '- ' + money(off);
  document.getElementById('total').textContent = money(SUBTOTAL - off);
}
document.getElementById('apply').addEventListener('click', applyCoupon);

// ---------- draft: saved every second, never the card fields ----------
const isPrivate = f => (f.autocomplete || '').startsWith('cc-');
function saveDraft() {
  const data = {};
  for (const f of form.elements) {
    if (!f.name || isPrivate(f) || f.type === 'button' || f.type === 'submit') continue;
    if (f.type === 'radio') { if (f.checked) data[f.name] = f.value; }
    else data[f.name] = f.value;
  }
  try { localStorage.setItem(DRAFT, JSON.stringify(data)); } catch {}
}
function loadDraft() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(DRAFT)); } catch {}
  if (!data) return;
  for (const [k, v] of Object.entries(data)) {
    // form.elements.pay is a RadioNodeList: setting its value checks the radio with that value
    if (form.elements[k]) form.elements[k].value = v;
  }
}
loadDraft();
payChanged();
applyCoupon();
const autosave = setInterval(saveDraft, 1000);

// ---------- errors summary ----------
const summary = document.getElementById('summary');
const list = document.getElementById('errors');
list.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a) return;
  e.preventDefault();
  document.querySelector(a.hash).focus();
});
function showErrors(bad) {
  list.innerHTML = '';
  for (const f of bad) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + f.id;
    a.textContent = form.querySelector('label[for="' + f.id + '"]').textContent + ': ' + f.validationMessage;
    li.append(a);
    list.append(li);
  }
  document.getElementById('count').textContent = bad.length === 1 ? 'حاجة واحدة' : bad.length + ' حاجات';
  summary.hidden = false;
  summary.focus();
}

// ---------- send once ----------
let sending = false;
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (sending) return;
  const bad = [...form.elements].filter(f => f.willValidate && !f.checkValidity());
  for (const f of form.elements) if (f.willValidate) f.setAttribute('aria-invalid', String(bad.includes(f)));
  if (bad.length) { showErrors(bad); return; }
  summary.hidden = true;
  fail.hidden = true;
  sending = true;
  send.disabled = true;
  send.textContent = 'بنبعت الطلب…';
  try {
    // no server in this project: thanks.html stands in for the API (a real shop sends a POST to its own /api/orders)
    const res = await fetch('thanks.html', { method: 'HEAD', cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    // stop the autosave FIRST: the next page can take seconds to load, and a save in between writes the draft back
    clearInterval(autosave);
    localStorage.removeItem(DRAFT);
    location.href = 'thanks.html';
  } catch {
    fail.hidden = false;
    sending = false;
    send.disabled = false;
    send.textContent = 'اطلب';
  }
});
~~~

~~~live 460 630 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتطلب | بُن الصباح</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> بُن الصباح</a>
</header>
<main class="done">
  <div>
    <h1>البن في السكة</h1>
    <p>الطلب هيوصلك خلال يومين، وهنكلمك على الموبايل قبلها.</p>
    <p><a href="index.html">ارجع لصفحة الطلب</a></p>
  </div>
  <img src="images/scooter.svg" alt="مندوب على موتوسيكل، وراه صندوق عليه شمس بُن الصباح" width="620" height="420">
</main>
<footer>
  <p>بُن الصباح (متجر متخيل): مفيش دفع حقيقي في المشروع ده.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** على الكمبيوتر عمودين: الفورم في ٤ كروت (بياناتك، والعنوان، وطريقة الدفع، والكوبون)، وجنبه إيصال عليه رسمة كيسين البن وطلبك والإجمالي ٣٨٠ ج، وبيفضل قدامك وانت نازل. على الموبايل كله عمود واحد والسلة تحت. اختار «كارت» وبيظهر مربع فيه رقم الكارت والتاريخ والـ CVV. اكتب [[sabah10]] ودوس «طبّق»: سطر خصم بيظهر والإجمالي يبقى ٣٤٢ ج. (المعاينة هنا و «افتح الموقع» جوه صندوق مقفول، فـ «اطلب» فيهم هيطلّع رسالة «الطلب متبعتش». جرّبه عندك من سيرفر محلي، والصفحة اللي بعده تحت.)

**الأجزاء المهمة:**
- **السلة [[position: sticky]]:** الفورم طويل، فالإجمالي بيفضل ظاهر لحد زرار «اطلب». على عمود واحد القاعدة مش موجودة أصلًا لأنها جوه الـ [[@media]].
- **الكارت والكاش:** مربع الكارت [[<fieldset disabled>]] لما تختار كاش. الحقل الـ disabled المتصفح مبيتأكدش منه ومبيبعتوش، فمش محتاج تشيل [[required]] وترجّعه.
- **[[autocomplete]]:** [[cc-number]] و [[cc-exp]] و [[cc-csc]] للكارت، و [[address-line1]] و [[address-level2]] (المدينة) و [[address-level1]] (المحافظة) للعنوان. كنت كاتب [[street-address]] على [[<input>]] والـ validator قال: [[The autofill field name "street-address" is not allowed in this context.]] لأن [[street-address]] للعنوان كله في سطور كتير، يعني [[<textarea>]] بس.
- **الكوبون لآخر اليوم:** [[new Date('2026-12-31')]] معناه نص الليل بتوقيت جرينتش = الساعة ٢ الصبح في القاهرة، فالكوبون كان هيخلص في **أول** يومه الأخير. الحل: [[new Date(y, m - 1, d, 23, 59, 59, 999)]] بتوقيت الجهاز.
- **المسودة:** [[setInterval]] كل ثانية بيحفظ كل الحقول في [[localStorage]] **ماعدا** أي حقل [[autocomplete]] بتاعه بيبدأ بـ [[cc-]]. رقم الكارت مكانه السيرفر بس، ولو اتحفظ في المتصفح أي سكربت على الصفحة يقدر يقراه.
- **الإرسال مرة واحدة:** المتغير [[sending]] والزرار [[disabled]]. ولو الطلب فشل ([[catch]])، الزرار بيرجع والبيانات بتفضل.
- **[[fetch('thanks.html', { method: 'HEAD' })]]** بدل السيرفر الحقيقي: المشروع مفيهوش backend، فبنسأل عن صفحة موجودة كأنها الـ API. في متجر حقيقي ده بيبقى [[POST]] لـ [[/api/orders]] (تاب Node).

**باج حقيقي لقيته وانا بجرّب الحل:** بعد طلب ناجح المسودة كانت لسه في [[localStorage]]. اللي حصل: [[removeItem]] اشتغل، وبعدين صفحة «اتطلب» خدت ثانيتين تحمّل على Slow 3G، وفي الوقت ده [[setInterval]] اشتغل تاني وحفظ المسودة من جديد. الحل: [[clearInterval(autosave)]] **قبل** [[removeItem]]. والدرس: أي حاجة شغالة بالتوقيت لازم توقفها قبل ما تمسح اللي بتكتبه.

**وفخ في التجربة نفسها:** بعد ما صلّحت [[checkout.js]] وعملت Refresh، Chrome شغّل النسخة القديمة من الذاكرة ومطلبش الملف أصلًا من السيرفر. علّم **Disable cache** في Network وانت شغال.

~~~text الناتج (Chrome)
360px      الفورم عمود واحد، والسلة تحته، و overflow = 0
800px      الصفحة: فورم + سلة 300px، وجوه الفورم عمودين، و overflow = 0
1200px     زيها: فورم 796px + سلة 300px، و overflow = 0

«اطلب» والفورم فاضي       الـ focus على الملخص: «فيه 6 حاجات»  #name #email #phone #street #city #area
نفس الكلام والدفع «كارت»   9 حاجات: الـ 6 و #ccnum #ccexp #cccsc

couponState('SABAH10', 31 ديسمبر 11 بالليل)   ok: true، خصم 10٪
couponState('sabah10', 1 يناير 12:00:01)     الكود ده خلص يوم 2026-12-31.
couponState('WINTER5')                       الكود ده خلص يوم 2026-01-31.
new Date('2026-12-31') في القاهرة             Thu Dec 31 2026 02:00:00
بعد «طبّق» sabah10                            الإجمالي ٣٤٢ ج، الخصم - ٣٨ ج

المسودة بعد ثانية    {"name":"منى سامي","email":"mona@example.com",...,"pay":"card","coupon":"sabah10"}   (مفيش ccnum ولا cccsc)
Refresh             الاسم والمدينة والكارت مختار رجعوا، ورقم الكارت فاضي ""

3 ضغطات على «اطلب» (Slow 3G)   السيرفر استلم HEAD واحد، وبعدها thanks.html
المسودة بعد النجاح               قبل التصليح: لسه موجودة   بعد clearInterval: null
Offline                          «الطلب متبعتش (النت فاصل؟)...»، الزرار رجع «اطلب»، والاسم زي ما هو
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'فكرة', dir: "tutor-form", site: 1, pic: "tutor-form", t: R`فورم لنشاط حقيقي حواليك`, what: R`اختار نشاط تعرفه (درس خصوصي، ورشة تصليح، ماتش كورة في الحي) واعمل صفحة الحجز بتاعته: جملة بتقول النشاط بيقدّم إيه، والفورم اللي هيستقبل الطلبات، وصفحة «الطلب وصل». انت اللي تقرر الحقول وأنواعها والقواعد والرسايل. الشكل جاهز (صفحة كراسة)، وأول سطر فيه ٤ ألوان تغيّرها لألوان النشاط.`, tree: R`tutor-form/ | سمّيه باسم نشاطك
  index.html | الجملة والفورم (شغلك)
  thanks.html | «الطلب وصل» (شغلك) | قول للعميل هيحصل إيه بعد كده وإمتى
  css/ | ملفات الشكل | ملفين مش واحد: الجاهز، واللي بتكتبه. تبدّل الجاهز من غير ما تلمس شغلك
    site.css | الكراسة والحقول (جاهز) | ألوانه الأربعة في أول سطر
    form.css | شكل الحقل الغلط (شغلك)
  images/ | الرسومات | بتاعة النموذج (رياضيات). حط مكانها رسومات نشاطك
    logo.svg | في الهيدر
    curve.svg | جنب الفورم
    curve-done.svg | في صفحة «الطلب وصل»
    grid.svg | مربعات الكراسة | خلفية من الـ css`, done: R`كل حقل ليه سبب مكتوب في تعليق (ليه النوع ده وليه required أو لأ)، و ٣ أصحاب ملوه من موبايلاتهم من غير ما يسألوك حاجة، و axe صفر violations.`, ext: R`اربطه بـ Google Sheets أو بـ backend بسيط من تاب Node، وابعت إيميل تأكيد.`, ready: R`الأسماء اللي التصميم مستنيها: [[class="intro"]] للجملة والرسمة، و [[<mark>]] حوالين الكلمة المهمة في العنوان، وكل حقل جوه [[class="field"]]، والسطر الصغير [[class="hint"]]، والاختيارات [[<label>]] جوه [[<fieldset>]].

~~~css css/site.css
/* تصميم الفورم: صفحة كراسة مربعات. غيّر الألوان الأربعة لألوان نشاطك. */
:root { --ink: #1c2f73; --pen: #cc2b33; --mark: #ffc93c; --paper: #fdfefe }
*, *::before, *::after { box-sizing: border-box }
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; margin: 0; background: var(--paper) url("../images/grid.svg"); color: var(--ink); font: 18px/24px "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, p { margin: 0 }
a { color: var(--pen); font-weight: 700 }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px }

header { padding: 14px max(20px, calc(50% - 540px)); border-bottom: 4px solid var(--pen); background: var(--paper) }
header a { display: inline-flex; align-items: center; gap: 12px; color: var(--ink); font-size: 23px; font-weight: 900; text-decoration: none }
header img { width: 44px }
footer { padding: 16px max(20px, calc(50% - 540px)); background: var(--ink); color: #fff; font-size: 16px }

main { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); align-items: start; gap: 24px clamp(28px, 5vw, 60px); width: min(1080px, 100% - 36px); margin: 0 auto; padding: 48px 0 }
h1 { font-size: clamp(36px, 4.8vw, 58px); font-weight: 900; line-height: 1.3 }
h1 mark { padding: 0 8px; background: linear-gradient(transparent 58%, var(--mark) 0 92%, transparent 0); color: inherit }
.intro { display: grid; gap: 18px }
.intro p { max-width: 34ch; padding: 4px 0; background: var(--paper); font-size: 20px; line-height: 1.7 }

/* الفورم: ورقة مشبوكة بهامش أحمر */
form { display: grid; gap: 20px; padding: 30px 48px 30px 28px; border: 2px solid var(--ink); border-radius: 4px; background: linear-gradient(var(--pen), var(--pen)) calc(100% - 28px) 0 / 2px 100% no-repeat, #fff; box-shadow: 0 0 0 8px var(--paper) }
.field { display: grid; gap: 6px }
label, legend { font-weight: 700 }
input:not([type="radio"], [type="checkbox"]), select, textarea { width: 100%; padding: 10px 12px; border: 0; border-bottom: 3px solid var(--ink); border-radius: 4px 4px 0 0; background: #eef3fc; color: inherit; font: inherit; line-height: 1.6 }
input[dir="ltr"] { text-align: right }
fieldset { display: flex; flex-wrap: wrap; gap: 10px; min-width: 0; margin: 0; padding: 0; border: 0 }
legend { margin-bottom: 8px; padding: 0 }
fieldset label { display: flex; align-items: center; gap: 10px; padding: 9px 16px; border: 2px solid var(--ink); border-radius: 30px; background: #fff; cursor: pointer }
fieldset label:has(:checked) { background: var(--mark) }
fieldset label:has(:focus-visible) { outline: 3px solid var(--ink); outline-offset: 3px }
fieldset input { width: 20px; height: 20px; margin: 0; accent-color: var(--ink) }
fieldset input:focus-visible { outline: 0 }
.hint { color: #47568d; font-size: 16px }
button { padding: 13px; border: 0; border-radius: 4px; background: var(--ink); color: #fff; font: inherit; font-size: 20px; font-weight: 900; cursor: pointer }
button:hover { background: var(--pen) }

@media (max-width: 820px) {
  main { grid-template-columns: minmax(0, 1fr); padding: 28px 0 40px }
  .intro img { width: 200px }
  form { padding: 22px 38px 22px 16px; background-position: calc(100% - 20px) 0, 0 0 }
}
~~~

~~~svg images/curve-done.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 400" width="460" height="400">
  <g stroke="#1c2f73" stroke-width="6" stroke-linecap="round"><path d="M40 316h380M150 372V30"/><path d="M408 304l14 12-14 12M138 42l12-14 12 14" fill="none"/><path d="M210 308v16M270 308v16M330 308v16M142 256h16M142 196h16M142 136h16" stroke-width="4"/></g>
  <path d="M182 50Q270 498 358 50" fill="none" stroke="#cc2b33" stroke-width="9" stroke-linecap="round"/><path d="M150 274h120v42" fill="none" stroke="#1c2f73" stroke-width="4" stroke-dasharray="9 8"/><circle cx="270" cy="274" r="11" fill="#ffc93c" stroke="#1c2f73" stroke-width="5"/>
  <path d="M300 268l34 38 86-112" fill="none" stroke="#1d7a4f" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
  <g font-family="Times New Roman, serif" font-style="italic" font-size="28" fill="#1c2f73"><text x="112" y="54">y</text><text x="404" y="298">x</text></g>
</svg>
~~~

~~~svg images/curve.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 400" width="460" height="400">
  <g stroke="#1c2f73" stroke-width="6" stroke-linecap="round"><path d="M40 316h380M150 372V30"/><path d="M408 304l14 12-14 12M138 42l12-14 12 14" fill="none"/><path d="M210 308v16M270 308v16M330 308v16M142 256h16M142 196h16M142 136h16" stroke-width="4"/></g>
  <path d="M182 50Q270 498 358 50" fill="none" stroke="#cc2b33" stroke-width="9" stroke-linecap="round"/><path d="M150 274h120v42" fill="none" stroke="#1c2f73" stroke-width="4" stroke-dasharray="9 8"/><circle cx="270" cy="274" r="11" fill="#ffc93c" stroke="#1c2f73" stroke-width="5"/>
  <g transform="translate(376 214) rotate(28)"><path d="M-13-120h26v150l-13 30-13-30z" fill="#ffc93c"/><path d="M-13 30h26l-13 30z" fill="#f3dcc0"/><path d="M-5 48h10l-5 12z" fill="#1c2f73"/><path d="M-13-120h26v-16a8 8 0 0 0-8-8H-5a8 8 0 0 0-8 8z" fill="#cc2b33"/><path d="M0-118v146" stroke="#e0a81f" stroke-width="5"/></g>
  <g font-family="Times New Roman, serif" font-style="italic" font-size="28" fill="#1c2f73"><text x="112" y="54">y</text><text x="404" y="298">x</text></g>
</svg>
~~~

~~~svg images/grid.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
  <path d="M24 0H0v24" fill="none" stroke="#c4d6f0" stroke-width="1"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" rx="8" fill="#1c2f73"/><path d="M12 12q16 60 32 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="42" r="5" fill="#ffc93c"/>
</svg>
~~~`, sol: R`**نسخة نموذجية:** صفحة حجز حصص لأستاذ رياضيات متخيل. التعليقات في الكود هي الجزء المهم: كل حقل جنبه ليه هو موجود وليه النوع ده.

~~~live 1100 1670 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>احجز حصة رياضيات | أستاذ حمدي</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/form.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> أستاذ حمدي</a>
</header>
<main>
  <div class="intro">
    <h1>الرياضيات <mark>بتتفهم</mark>، مش بتتحفظ</h1>
    <p>اكتب بيانات الطالب، وهكلمك النهارده نتفق على أول حصة.</p>
    <img src="images/curve.svg" alt="محورين عليهم منحنى مرسوم بالأحمر، وجنبه قلم رصاص" width="460" height="400">
  </div>
  <form action="thanks.html" method="get">
    <!-- الاسم: لازم، عشان المدرس يعرف بيكلم مين -->
    <div class="field">
      <label for="student">اسم الطالب</label>
      <input id="student" name="student" autocomplete="off" required>
    </div>

    <!-- رقم ولي الأمر مش الطالب: هو اللي بيدفع وبيأكّد الميعاد. tel عشان كيبورد الأرقام -->
    <div class="field">
      <label for="parent">موبايل ولي الأمر</label>
      <input id="parent" name="parent" type="tel" autocomplete="tel" dir="ltr" required pattern="01[0125][0-9]{8}">
    </div>

    <!-- select مش radio: ٦ اختيارات كتير على أزرار جنب بعض في الموبايل -->
    <div class="field">
      <label for="grade">السنة الدراسية</label>
      <select id="grade" name="grade" required>
        <option value="">اختار…</option>
        <option>أولى إعدادي</option><option>تانية إعدادي</option><option>تالتة إعدادي</option>
        <option>أولى ثانوي</option><option>تانية ثانوي</option><option>تالتة ثانوي</option>
      </select>
    </div>

    <!-- radio: اختيار واحد من ٢ بس، فكله ظاهر من غير ضغط -->
    <fieldset>
      <legend>نوع الحصة</legend>
      <label><input type="radio" name="kind" value="home" required> في البيت</label>
      <label><input type="radio" name="kind" value="online"> أونلاين</label>
    </fieldset>

    <!-- checkboxes: الطالب ممكن يختار أكتر من يوم -->
    <fieldset>
      <legend>الأيام المناسبة</legend>
      <label><input type="checkbox" name="days" value="sat"> السبت</label>
      <label><input type="checkbox" name="days" value="mon"> الاتنين</label>
      <label><input type="checkbox" name="days" value="wed"> الأربع</label>
    </fieldset>

    <!-- مش required: مش كل طالب عنده حاجة معيّنة يقولها -->
    <div class="field">
      <label for="topic">في درس معيّن صعب عليك؟ (اختياري)</label>
      <textarea id="topic" name="topic" rows="3" maxlength="300"></textarea>
      <span class="hint">مثلًا: المعادلات، الهندسة</span>
    </div>

    <button>ابعت الطلب</button>
  </form>
</main>
<footer>
  <p>أستاذ حمدي: رياضيات إعدادي وثانوي، في البيت أو أونلاين.</p>
</footer>
</body>
</html>
~~~

~~~css css/form.css
/* red only after the person touched the field, not the moment the page opens */
input:user-invalid, select:user-invalid { border-color: #cc2b33; background: #fdecec; }
fieldset:has(input:user-invalid) legend { color: #cc2b33; }
~~~

~~~live 590 740 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلب وصل | أستاذ حمدي</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="56" height="56"> أستاذ حمدي</a>
</header>
<main>
  <div class="intro">
    <h1>طلبك <mark>وصل</mark></h1>
    <p>هكلم ولي الأمر النهارده بعد المغرب. جهّز آخر امتحان الطالب حلّه، هنبدأ منه.</p>
    <p><a href="index.html">احجز لطالب تاني</a></p>
  </div>
  <img src="images/curve-done.svg" alt="" width="460" height="400">
</main>
<footer>
  <p>أستاذ حمدي: رياضيات إعدادي وثانوي، في البيت أو أونلاين.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** كراسة مربعات عليها عنوان كبير ومنحنى مرسوم بالأحمر، والفورم ورقة ليها هامش أحمر. نوع الحصة والأيام أزرار مدوّرة جنب بعض، واللي تختاره بيتلوّن أصفر. وأول ما تفتح الصفحة **مفيش ولا حقل أحمر**. دوس «ابعت الطلب» والفورم فاضي: الحقول الناقصة بتبقى حمرا والـ focus بيروح لأول واحد.

**ليه اخترت كده:**
- **مين بيملا الفورم؟** ولي الأمر غالبًا، فالموبايل اللي بنطلبه بتاعه هو.
- **كل نوع بسبب:** ٦ سنين دراسية = [[select]]؛ اختيارين بس = [[radio]] ظاهرين؛ أكتر من يوم = [[checkbox]]؛ كلام حر = [[textarea]] بـ [[maxlength]].
- **الأيام مش required:** لو مفيش يوم مناسب المدرس يتصل ويتفقوا. الحقل الإجباري اللي ملوش لازمة بيخلي ناس تقفل الصفحة.
- **[[:user-invalid]] مش [[:invalid]]:** [[:invalid]] بيلوّن الحقول الإجبارية بالأحمر أول ما الصفحة تفتح، قبل ما حد يكتب أي حاجة. [[:user-invalid]] بيستنى لحد ما الشخص يلمس الحقل أو يدوس «ابعت».
- **صفحة «الطلب وصل» فيها ميعاد:** «هكلم ولي الأمر النهارده بعد المغرب». من غيرها العميل هيبعت الطلب تاني.

~~~text الناتج (Chrome)
أول ما الصفحة تفتح     6 عناصر :invalid، و 0 منهم :user-invalid (مفيش أحمر)
«ابعت» والفورم فاضي     5 حقول بقت حمرا (الاسم، والموبايل، والسنة، والاختيارين)، والـ focus على #student
مليته وبعت              /tutor-form/thanks.html?student=يوسف&parent=01000000000&grade=أولى+ثانوي&kind=online&days=sat&days=wed&topic=
axe: 0 violations   الـ validator: مفيش رسايل   overflow على 360: 0
~~~` },
      ],
      l: 1,
      n: "اختيارات بـ fieldset، والنوع الصح لكل حقل، و validation المتصفح من JavaScript، وأخطاء واضحة للكل",
      items: [
        {
          cmd: "fieldset و radio",
          ref: [
            { t: "WHATWG: the fieldset element", url: "https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element" },
            { t: "MDN: <fieldset>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset" },
            { t: "MDN: <input type=\"radio\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/radio" },
            { t: "WHATWG: the legend element", url: "https://html.spec.whatwg.org/multipage/form-elements.html#the-legend-element" },
            { t: "MDN: <legend>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/legend" },
            { t: "WHATWG: the select element", url: "https://html.spec.whatwg.org/multipage/form-elements.html#the-select-element" },
            { t: "MDN: <select>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**أشكال:** اختيار باقة في جيم متخيل بـ ٣ كروت: كل كارت [[<label class="plan">]] جواه radio ونص، والـ radio مخفي بالشكل بس (حجم 1px و [[clip-path: inset(50%)]])، والكارت المختار حدوده بلون مختلف بـ [[.plan:has(input:checked)]].`, done: R`الضغط على أي حتة في الكارت بيختاره، والأسهم بتنقّل بين الكروت، و [[getComputedStyle(card).borderColor]] على المختار بيرجّع اللون اللي حطيته في الـ :has، ومفيش ولا سطر JavaScript.`, sol: R`~~~live 310 310
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  fieldset { border: 0; padding: 0; margin: 0; display: grid; gap: 12px; max-width: 420px; }
  .plan { display: block; padding: 14px; border: 2px solid #d4d4d8; border-radius: 12px; cursor: pointer; }
  .plan input {
    position: absolute;
    width: 1px;
    height: 1px;
    clip-path: inset(50%);
  }
  .plan:has(input:checked) { border-color: rgb(15, 118, 110); background: #f0fdfa; }
  .plan:has(input:focus-visible) { outline: 3px solid #1d4ed8; outline-offset: 2px; }
</style>
</head>
<body>
<main>
<h1>اختار باقتك</h1>
<form>
  <fieldset>
    <legend>الباقة</legend>
    <label class="plan"><input type="radio" name="plan" value="month" checked> شهر، ٥٠٠ جنيه</label>
    <label class="plan"><input type="radio" name="plan" value="quarter"> ٣ شهور، ١٣٠٠ جنيه</label>
    <label class="plan"><input type="radio" name="plan" value="year"> سنة، ٤٥٠٠ جنيه</label>
  </fieldset>
</form>
</main>
</body>
</html>
~~~

**اللي بيخلي الكارت كله يتداس:** الـ [[input]] جوه الـ [[label]]، فأي ضغطة على الـ label بتعلّم الـ radio من غير [[for]] ولا JavaScript.

**ليه الإخفاء بالشكل مش** [[display: none]]**:** الـ [[input]] لازم يفضل موجود عشان يتوصله بالكيبورد وقارئ الشاشة يقراه. [[width: 1px]] و [[height: 1px]] و [[clip-path: inset(50%)]] بيخلوه مش مرئي بس لسه في الصفحة. و [[position: absolute]] عشان ميزقّش النص.

**الجزء الجديد:** [[.plan:has(input:checked)]] معناها «الكارت اللي جواه radio متعلّم». ده اللي بيخلي الأب يتغيّر حسب ابنه.

**الغلطة الشائعة:** تخفي الـ radio وتنسى السطر بتاع [[:focus-visible]]. اللي بيستخدم الكيبورد مش هيشوف هو واقف فين، لأن الدايرة اللي كان عليها الإطار اختفت.

~~~text الناتج
الضغط على نص الكارت التاني: quarter
لون حدود المختار: rgb(15, 118, 110)   ولون حدود غير المختار: rgb(212, 212, 216)
Tab ثم سهم لتحت: quarter   وسهم تاني: year
عرض الـ radio في الصفحة: 1px، ومفيش ولا سطر JavaScript
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** نفس كروت الباقات بس الـ radio عليه [[display: none]] عشان «ميبانش». جرّب توصل للكروت بالكيبورد بس، وبعدين صلّحها.`, done: R`مع [[display: none]] الـ Tab بيعدّي من غير ما يقف على أي كارت (الـ radio اتشال من الكيبورد وشجرة الـ accessibility)، وبعد ما خبّيته بالشكل بس بقى الـ Tab بيقف على المجموعة والأسهم بتختار.`, sol: R`قبل:

~~~css
.plan input { display: none; }
~~~

بعد:

~~~css
.plan input {
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
}
.plan:has(input:focus-visible) { outline: 3px solid #1d4ed8; }
~~~

والـ HTML كامل عشان تجرب:

~~~live 260 260
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقات</title>
<style>
  .plan { display: block; padding: 12px; border: 2px solid #999; margin-block-end: 8px; }
  .plan input { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
  .plan:has(input:checked) { border-color: rgb(15, 118, 110); }
  .plan:has(input:focus-visible) { outline: 3px solid #1d4ed8; }
</style>
</head>
<body>
<main>
<h1>الباقات</h1>
<form>
  <fieldset>
    <legend>الباقة</legend>
    <label class="plan"><input type="radio" name="plan" value="a"> شهر</label>
    <label class="plan"><input type="radio" name="plan" value="b"> سنة</label>
  </fieldset>
  <button>اشترك</button>
</form>
</main>
</body>
</html>
~~~

**اللي بيحصل:** [[display: none]] مش بس بيخفي العنصر، ده بيشيله من الصفحة كلها: مبيتوصلش بـ Tab، وقارئ الشاشة مبيشوفوش، حتى لو الـ label ظاهر. الماوس بس هو اللي شغال، لأن الضغط بيروح للـ label.

**الغلطة الشائعة:** تجرب بالماوس بس، فتلاقيه شغال وتقفل التذكرة. جرّب كل كروت الاختيار بالكيبورد قبل ما تعتبرها خلصت. ونفس المشكلة بتحصل مع [[visibility: hidden]].

~~~text الناتج
                       أول Tab وقف عند     الأسهم اختارت    راديوز في شجرة الـ a11y
display: none          BUTTON               ولا حاجة             0
مخفي بالشكل بس         INPUT a               b             2
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** مجموعة radios اسمها [[pay]] ومفيش ولا واحد متعلّم. [[form.elements.pay.value]] هيرجّع إيه؟ وبعد ما تعلّم «كاش» ([[value="cod"]])؟ وهل [[pay]] هيبقى موجود في [[FormData]] قبل الاختيار؟`, done: R`قبل الاختيار رجّع نص فاضي [[""]] (مش null)، وبعده [[cod]]، و [[new FormData(form).has('pay')]] كان [[false]] قبل الاختيار: المجموعة اللي مفيهاش اختيار مبتتبعتش خالص.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الدفع</title>
</head>
<body>
<form id="f">
  <label><input type="radio" name="pay" value="card"> كارت</label>
  <label><input type="radio" name="pay" value="cod"> كاش</label>
</form>
</body>
</html>
~~~

~~~js
const form = document.querySelector('#f');
form.elements.pay.value;
new FormData(form).has('pay');
form.elements.pay[1].checked = true;   // علّم كاش
form.elements.pay.value;
~~~

**الإجابة:** [[form.elements.pay]] مش عنصر واحد، ده مجموعة اسمها [[RadioNodeList]]، و [[.value]] بتاعتها قيمة المتعلّم. ولو مفيش متعلّم بترجّع نص فاضي [[""]]، مش [[null]].

أما [[FormData]] فبيجمع اللي هيتبعت فعلًا، والمجموعة اللي مفيهاش اختيار مش بتتبعت خالص. عشان كده [[has]] رجّعت [[false]].

**الغلطة الشائعة:** تكتب [[if (form.elements.pay.value === null)]]. الشرط ده عمره ما هيتحقق. اكتب [[if (!form.elements.pay.value)]]، أو حط [[required]] على المجموعة.

~~~text الناتج
قبل الاختيار: value = ""   FormData.has = false
بعد «كاش»:   value = "cod"   FormData.has = true
نوع form.elements.pay = RadioNodeList
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** فورم دفع فيه [[<input type="radio" name="pay1" value="card">]] و [[<input type="radio" name="pay2" value="cod">]]، و [[<legend>]] مكتوب برّه الـ fieldset. المستخدم قدر يعلّم الاتنين!`, done: R`بعد ما بقوا نفس الـ [[name]] تعليم واحد بيشيل التاني، و [[FormData]] فيه قيمة واحدة لـ [[pay]]، والـ legend جوه الـ fieldset كأول عنصر فتاب Accessibility بقى بيقول اسم المجموعة «طريقة الدفع».`, sol: R`~~~live 150 150
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الدفع</title>
</head>
<body>
<main>
<h1>الدفع</h1>
<form id="f">
  <fieldset>
    <legend>طريقة الدفع</legend>
    <label><input type="radio" name="pay" value="card"> كارت</label>
    <label><input type="radio" name="pay" value="cod"> كاش عند الاستلام</label>
  </fieldset>
</form>
</main>
</body>
</html>
~~~

**الغلطتين:**

- الـ radios بتبقى مجموعة واحدة بس لو ليهم نفس [[name]]. [[pay1]] و [[pay2]] يعني مجموعتين، كل واحدة فيها اختيار واحد، فالمستخدم قدر يعلّم الاتنين.
- [[legend]] لازم يبقى أول ابن جوه [[fieldset]]. برّه الـ fieldset ده مجرد كلام، مش اسم المجموعة.

و [[fieldset]] مهم لقارئ الشاشة: لما يدخل المجموعة بيقول «طريقة الدفع» قبل ما يقرا «كارت»، فالمستخدم يعرف بيختار إيه.

**الغلطة الشائعة:** تكتب JavaScript يلغي تعليم الراديو التاني، بدل ما تصلّح الـ [[name]]. سطر الـ HTML بيعمل ده ببلاش، والأسهم كمان بتتظبط لوحدها.

~~~text الناتج
قبل: اتعلّم 2 راديو في نفس الوقت
بعد: اتعلّم 1 راديو، و FormData.getAll('pay') = ["cod"]

تاب Accessibility:
- group "طريقة الدفع":
  - text: طريقة الدفع
  - radio "كارت"
  - text: كارت
  - radio "كاش عند الاستلام" [checked]
  - text: كاش عند الاستلام
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** اختبار صغير «أنسب قهوة ليك» من ٣ أسئلة، كل سؤال fieldset و legend و ٣ radios ليهم [[value]] بنقط (1 و 2 و 3)، وزرار يحسب المجموع ويعرض النتيجة في [[<output aria-live="polite">]].`, done: R`لو سؤال مش متجاوب الإرسال بيقف عنده (حط [[required]] على أول radio في كل مجموعة)، والمجموع 3 بيقول «إسبريسو» و 9 بيقول «لاتيه» مثلًا، والنتيجة بتتغيّر من غير reload.`, sol: R`~~~live 550 550
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أنسب قهوة ليك</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  fieldset { border: 1px solid #d4d4d8; border-radius: 12px; margin-block-end: 12px; }
  label { display: block; padding: 4px 0; }
  output { display: block; margin-block-start: 12px; font-size: 1.25rem; font-weight: 700; }
</style>
</head>
<body>
<main>
<h1>أنسب قهوة ليك</h1>
<form id="quiz">
  <fieldset>
    <legend>بتحبها قد إيه؟</legend>
    <label><input type="radio" name="q1" value="1" required> تقيلة جدًا</label>
    <label><input type="radio" name="q1" value="2"> وسط</label>
    <label><input type="radio" name="q1" value="3"> خفيفة</label>
  </fieldset>
  <fieldset>
    <legend>اللبن؟</legend>
    <label><input type="radio" name="q2" value="1" required> من غير</label>
    <label><input type="radio" name="q2" value="2"> شوية</label>
    <label><input type="radio" name="q2" value="3"> كتير</label>
  </fieldset>
  <fieldset>
    <legend>السكر؟</legend>
    <label><input type="radio" name="q3" value="1" required> من غير</label>
    <label><input type="radio" name="q3" value="2"> معلقة</label>
    <label><input type="radio" name="q3" value="3"> معلقتين</label>
  </fieldset>
  <button>شوف النتيجة</button>
  <output id="result" aria-live="polite"></output>
</form>
</main>
<script>
  const form = document.querySelector('#quiz');
  const result = document.querySelector('#result');

  function coffeeFor(score) {
    if (score <= 4) return 'إسبريسو';
    if (score <= 7) return 'كابتشينو';
    return 'لاتيه';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const score = ['q1', 'q2', 'q3'].reduce((sum, q) => sum + Number(data.get(q)), 0);
    result.textContent = coffeeFor(score) + ' (مجموعك ' + score + ')';
  });
$__lt/script>
</body>
</html>
~~~

**كل جزء بيعمل إيه:**

- [[required]] على راديو واحد كفاية: القاعدة بتتطبق على المجموعة كلها اللي ليها نفس الـ [[name]].
- [[e.preventDefault()]]: بيوقف إعادة تحميل الصفحة. والفحص بتاع [[required]] بيحصل قبل event الـ submit أصلًا، فالكود بتاعك مش هيشتغل لو فيه سؤال ناقص.
- [[data.get(q)]] بترجّع نص، فـ [[Number]] لازمة، وإلا [[0 + "1"]] تبقى [[01]].
- [[reduce]] بتجمع القيم، و [[0]] في آخرها هي بداية العداد.
- [[aria-live="polite"]]: قارئ الشاشة بيقرا النتيجة لما تتغيّر من غير ما الـ focus يتحرك.

**الغلطة الشائعة:** تستخدم [[click]] على الزرار بدل [[submit]] على الفورم. كده الفحص ممكن يتعدّى، و Enter من الكيبورد مش هيتعامل زي الضغط.

~~~text الناتج
إرسال من غير إجابة: النتيجة = «»   والـ focus عند q1 value=1
كل الإجابات 1: إسبريسو (مجموعك 3)
كل الإجابات 2: كابتشينو (مجموعك 6)
كل الإجابات 3: لاتيه (مجموعك 9)
الصفحة اتعمل لها reload: false
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN اعرف الفرق بين [[<select>]] و [[<input list="...">]] مع [[<datalist>]]، واعمل حقل «المدينة» بـ datalist فيه ٥ مدن.`, done: R`تقدر تختار من الاقتراحات أو تكتب مدينة مش في اللستة وتتبعت عادي (ده الفرق: datalist اقتراح مش إجبار)، والـ select مبيقبلش غير اللي فيه.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المدينة</title>
</head>
<body>
<main>
<h1>العنوان</h1>
<form id="f">
  <label for="city">المدينة</label>
  <input id="city" name="city" list="cities">
  <datalist id="cities">
    <option value="القاهرة"></option>
    <option value="الإسكندرية"></option>
    <option value="المنصورة"></option>
    <option value="أسوان"></option>
    <option value="طنطا"></option>
  </datalist>

  <label for="gov">المحافظة</label>
  <select id="gov" name="gov">
    <option>القاهرة</option>
    <option>الجيزة</option>
  </select>
</form>
</main>
</body>
</html>
~~~

| | [[select]] | [[input]] مع [[datalist]] |
|---|---|---|
| القيم | لازم من اللستة | أي نص، واللستة اقتراح |
| الكتابة | مفيش | عادي، والاقتراحات بتتفلتر |
| الشكل | ثابت | بيختلف من متصفح للتاني |
| إمتى | اللستة مقفولة: البلد، المقاس | أغلب الناس هيختاروا، والباقي يكتب |

**الربط:** [[list="cities"]] على الـ input لازم يساوي [[id="cities"]] بتاع الـ datalist.

**الغلطة الشائعة:** تستخدم datalist وانت عايز إجبار، فتستقبل في السيرفر مدينة مكتوبة غلط. لو القيمة لازم تبقى من اللستة استخدم select، وافحصها في السيرفر في كل الأحوال.

~~~text الناتج
كتابة «دمياط» في datalist (مش في اللستة): اتقبلت = true، و FormData = دمياط
محاولة تعيين select بقيمة مش فيه: القيمة بقت ""
عدد الاقتراحات = 5
axe: 0 violations
~~~` },
          ],
          title: "اختيار واحد ولا أكتر؟ radio و checkbox و select",
          desc: R`[[radio]] لاختيار واحد بس من مجموعة، وكل الـ radios اللي في المجموعة ليهم نفس الـ [[name]]. و [[checkbox]] لصفر أو أكتر. و [[<select>]] لاختيار واحد من قايمة طويلة.

والمجموعة كلها بتتلف في [[<fieldset>]] وأول حاجة جواه [[<legend>]] فيه السؤال. من غيرهم قارئ الشاشة بيقول «كارت، radio button» ومش بيقول السؤال أصلًا. ومعاهم بيقول «طريقة الدفع، مجموعة، كارت، radio button، 1 من 2».

قاعدة سريعة: 5 اختيارات أو أقل يبقى radio (كلهم باينين وضغطة واحدة)، أكتر من كده select.`,
          example: R`<fieldset>
  <legend>طريقة الدفع</legend>
  <label><input type="radio" name="pay" value="card" required> كارت</label>
  <label><input type="radio" name="pay" value="cod"> كاش عند الاستلام</label>
</fieldset>
<fieldset>
  <legend>ابعتلي إشعارات على</legend>
  <label><input type="checkbox" name="notify" value="email" checked> الإيميل</label>
  <label><input type="checkbox" name="notify" value="sms"> SMS</label>
</fieldset>
<label for="city">المحافظة</label>
<select id="city" name="city" required>
  <option value="">اختار…</option>
  <optgroup label="الدلتا">
    <option value="gharbia">الغربية</option>
    <option value="dakahlia">الدقهلية</option>
  </optgroup>
</select>`,
          try: R`حط الكود في [[<form>]] ومعاه زرار submit، ودوس عليه من غير ما تختار حاجة وشوف المتصفح بيقف فين. وبعدين علّم الـ checkboxes الاتنين، وافتح الـ Console واكتب [[Object.fromEntries(new FormData(document.forms[0]))]] وبعدها [[new FormData(document.forms[0]).getAll('notify')]] وقارن.`,
          flag: "script",
          deep: {
            why: R`أي فورم دفع أو تسجيل أو إعدادات فيه اختيارات. ولو المجموعة ملهاش legend، مستخدم قارئ الشاشة بيسمع «نعم، لا» ومش عارف السؤال إيه. ولو الـ radios أسماءهم مختلفة، المستخدم يقدر يختار الاتنين مع بعض والسيرفر يستلم بيانات متناقضة.`,
            how: R`الـ radios اللي ليهم نفس الـ [[name]] جوه نفس الفورم بقوا مجموعة: تعليم واحد بيشيل التاني، والمجموعة كلها وقفة Tab واحدة، وجواها بتتنقل بالأسهم (والسهم بيختار كمان). و [[required]] على radio واحد بس بيكفي للمجموعة كلها.

وقت الإرسال: الـ checkbox اللي مش متعلّم مش بيتبعت خالص (مش [[false]])، والمتعلّم بيتبعت بالـ [[value]] بتاعه (ولو ملوش value بيتبعت [[on]]). ولو كذا checkbox ليهم نفس الـ name بيتبعتوا كذا مرة، فلازم [[formData.getAll('notify')]] مش [[get]].

في الـ select: أول option بـ [[value=""]] هو اللي بيخلي [[required]] يشتغل، لأن الـ required بيرفض القيمة الفاضية. و [[<optgroup>]] بيقسّم القايمة بعناوين مبتتختارش.

والشكل: [[accent-color: var(--color-brand)]] بيلوّن الـ checkbox والـ radio الأصليين من غير ما تكسرهم. وفيه [[appearance: base-select]] جديد بيخليك تعمل ستايل كامل للـ select، بس لسه مش في كل المتصفحات، فاتأكد من caniuse قبل ما تعتمد عليه.`,
            when: R`radio: اختيار واحد إجباري وقليل (الجنس، طريقة الدفع، حجم). checkbox لوحده: موافقة أو تشغيل/إطفاء. checkboxes: اختيارات متعددة. select: قايمة طويلة (محافظات، دول). ولو القايمة طويلة جدًا ومحتاجة بحث، ده combobox (مستوى تالت).`,
            mistakes: R`كل radio بـ name مختلف فيتعلّموا كلهم. checkbox لاختيار واحد من اتنين. select لـ «نعم/لا». option أولاني من غير [[value=""]] فالـ required ميشتغلش. [[Object.fromEntries(formData)]] مع checkboxes بنفس الاسم: بيسيب آخر قيمة بس. وتخفي الـ input بـ [[display: none]] عشان تعمل شكل مخصص: كده اتشال من الكيبورد وقارئ الشاشة. وسؤال انترفيو: «ليه الـ radio group وقفة Tab واحدة؟» لأنها widget واحد، والأسهم للتنقل جواه، ودا نفس فكرة roving tabindex.`
          },
          teach: R`## الفكرة في سطرين

3 أنواع اختيار: radio (واحد بس)، و checkbox (صفر أو أكتر)، و select (واحد من قايمة). والمجموعات ملفوفة في [[fieldset]] عشان يبقى ليها سؤال. حطيت المثال جوه [[<form>]] ومعاه زرار، وجرّبته في Chrome (headless): الكيبورد، ورسايل المتصفح، و [[FormData]].

---

## ١. [[<fieldset>]] و [[<legend>]]

- [[fieldset]]: صندوق بيجمّع حقول ليها علاقة ببعض. المتصفح بيرسم حواليه برواز.
- [[legend]]: عنوان الصندوق (السؤال). لازم يبقى أول حاجة جواه.

في شجرة الـ accessibility بتاعة Chrome:

~~~text الناتج
group "طريقة الدفع"
  radio "كارت"
  radio "كاش عند الاستلام"
group "ابعتلي إشعارات على"
  checkbox "الإيميل"
  checkbox "SMS"
~~~

الـ fieldset بقى [[group]]، واسمه جه من الـ legend. فقارئ الشاشة لما يدخل على «كارت» يقول السؤال الأول.

---

## ٢. الـ radios

~~~text index.html
<label><input type="radio" name="pay" value="card" required> كارت</label>
<label><input type="radio" name="pay" value="cod"> كاش عند الاستلام</label>
~~~

| الحتة | معناها |
|---|---|
| [[type="radio"]] | دايرة، واحدة بس فيها بتتعلّم |
| [[name="pay"]] | نفس الاسم = نفس المجموعة. ده اللي بيربطهم |
| [[value="card"]] | اللي بيتبعت للسيرفر لو ده اللي اتختار |
| [[required]] | على واحد بس، وبيسري على المجموعة كلها |
| [[cod]] | اختصار cash on delivery: كاش عند الاستلام |

اللي اتقاس:

- دوست «ابعت» من غير ما أختار: الرسالة «Please select one of these options.» والـ focus راح لأول radio. مع إن [[required]] مكتوب على الأولاني بس، الاتنين اتعلّموا [[invalid]].
- وقفت على «كارت» ودوست السهم لتحت: الـ focus راح لـ «كاش» **واتعلّم كمان** ([[:checked]] بقى [[cod]]). يعني الأسهم بتتنقل وبتختار.

---

## ٣. الـ checkboxes

~~~text index.html
<label><input type="checkbox" name="notify" value="email" checked> الإيميل</label>
<label><input type="checkbox" name="notify" value="sms"> SMS</label>
~~~

[[checked]] attribute من غير قيمة: المربع متعلّم من الأول. والاتنين ليهم نفس الـ [[name]]، بس ده مش بيخليهم مجموعة زي الـ radio: كل واحد بيتعلّم لوحده.

---

## ٤. الـ [[<select>]]

| الحتة | معناها |
|---|---|
| [[<select id="city" name="city" required>]] | القايمة. الـ id عشان الـ label، والـ name عشان الإرسال |
| [[<option value="">اختار…</option>]] | أول اختيار وقيمته فاضية |
| [[<optgroup label="الدلتا">]] | عنوان مجموعة جوه القايمة، مبيتختارش |
| [[<option value="gharbia">الغربية</option>]] | المستخدم بيشوف «الغربية»، والسيرفر بيستلم [[gharbia]] |

Chrome سمّى الـ select [[combobox "المحافظة"]] (من الـ label)، والـ optgroup ظهر [[group "الدلتا"]] جواه.

بعد ما اخترت الدفع ودوست «ابعت» تاني، المتصفح وقف عند المحافظة: «Please select an item in the list.». السبب: الاختيار المبدئي قيمته [[""]]، و [[required]] بيرفض القيمة الفاضية.

---

## ٥. الكيبورد: كام وقفة Tab؟

~~~text ترتيب Tab
radio كارت  →  checkbox الإيميل  →  checkbox SMS  →  select  →  زرار
~~~

الـ radio group كله وقفة واحدة (الـ «كاش» مظهرش)، والجوه بالأسهم. أما كل checkbox وقفة لوحده.

---

## ٦. إيه اللي بيتبعت؟ ([[FormData]])

[[new FormData(form)]] بيجمّع اللي الفورم هيبعته. اخترت كارت والغربية وعلّمت الـ checkboxes الاتنين:

~~~text Console
[...new FormData(document.forms[0])]
Object.fromEntries(new FormData(document.forms[0]))
new FormData(document.forms[0]).getAll('notify')
~~~

~~~text الناتج
pay=card & notify=email & notify=sms & city=gharbia
{ pay: 'card', notify: 'sms', city: 'gharbia' }
[ 'email', 'sms' ]
~~~

- [[document.forms]]: كل الفورمات اللي في الصفحة، و [[0]] بين الأقواس المربعة يعني أولهم.
- السطر الأول: [[notify]] اتبعتت **مرتين**.
- [[Object.fromEntries]] بيحوّل الأزواج لـ object، والـ object مينفعش فيه مفتاح مكرر، فاتبقى آخر واحد ([[sms]]) وضاع [[email]].
- [[getAll('notify')]] بترجّع كل القيم في array.

وشلت العلامة من الاتنين:

~~~text الناتج
pay=card & city=gharbia
getAll('notify')  →  []
get('notify')     →  null
~~~

[[notify]] اختفت خالص. مش [[false]] ولا [[""]].

---

## الخلاصة

| | radio | checkbox | select |
|---|---|---|---|
| كام اختيار | واحد | صفر أو أكتر | واحد |
| اللي بيربطهم | نفس [[name]] | (كل واحد لوحده) | عنصر واحد |
| [[required]] | على واحد بيكفي | على كل واحد لوحده | محتاج option بـ [[value=""]] |
| الكيبورد | وقفة واحدة والأسهم جواها | وقفة لكل واحد | وقفة واحدة |
| لو مش متختار | مش بيتبعت | مش بيتبعت | بيتبعت [[""]] |

- لفّ أي مجموعة في [[fieldset]] و [[legend]].
- checkboxes بنفس الاسم: [[getAll]] مش [[get]] ولا [[Object.fromEntries]].`,
          lines: [
            R`بداية المجموعة الأولى: [[<fieldset>]] بيلف الـ radios اللي بيجاوبوا على نفس السؤال، والمتصفح بيرسم حواليهم برواز لحد ما تشيله بالـ CSS.`,
            "السؤال. قارئ الشاشة بيقوله قبل أول اختيار.",
            R`radio متعلّم باسم [[pay]]. [[required]] على واحد بيكفي للمجموعة.`,
            R`نفس الـ [[name]]، فتعليمه بيشيل التاني.`,
            R`نهاية مجموعة الدفع: قارئ الشاشة بيعرف إن الاختيارين دول بس اللي تبع سؤال «طريقة الدفع».`,
            "مجموعة checkboxes: تختار صفر أو أكتر.",
            R`السؤال بتاع المجموعة التانية: [[<legend>]] لازم يبقى أول عنصر جوه الـ fieldset عشان يتقري كاسمها.`,
            R`[[checked]] متعلّم من الأول، وهيتبعت [[notify=email]].`,
            R`نفس الاسم، فلو اتعلّموا الاتنين هيتبعتوا مرتين.`,
            R`نهاية مجموعة الإشعارات. الـ select اللي بعدها مش محتاج fieldset لأنه حقل واحد وليه label عادي.`,
            "label الـ select مربوط بالـ id زي أي حقل.",
            R`قايمة، و [[required]] يرفض القيمة الفاضية.`,
            R`اختيار مبدئي قيمته فاضية، فالمستخدم مجبر يختار حاجة تانية.`,
            "عنوان مجموعة جوه القايمة، مبيتختارش.",
            R`الكلام بالعربي للمستخدم، والـ [[value]] ثابت للسيرفر.`,
            R`اختيار تاني في نفس المجموعة: [[value="dakahlia"]] هو اللي بيتبعت، و «الدقهلية» اللي بيظهر.`,
            R`نهاية الـ [[<optgroup>]]: لو عندك مجموعة تانية (الصعيد مثلًا) تبدأ بعدها بـ optgroup جديد.`,
            R`نهاية الـ select: قيمته وقت الإرسال هي [[value]] الاختيار المتعلّم، ولو لسه على «اختار…» قيمته فاضية والـ [[required]] بيوقف الإرسال.`
          ],
          sol: R`لما تدوس submit والحقول فاضية: المتصفح بيقف عند أول حقل required فاضي (مجموعة الدفع) ويعرض رسالة جنبها، ومش بيبعت حاجة.

بعد ما تختار وتعلّم الـ checkboxes الاتنين، [[Object.fromEntries(...)]] هيطلّع حاجة زي [[{pay: 'cod', notify: 'sms', city: 'gharbia'}]]: الـ [[notify]] فيها قيمة واحدة بس (آخر واحدة) لأن الـ object مينفعش يبقى فيه نفس المفتاح مرتين. أما [[getAll('notify')]] فبترجّع [[['email', 'sms']]].

ولو شلت العلامة من الاتنين، [[notify]] مش هتظهر خالص في الـ FormData. الغلط الشائع: تتوقعها [[false]] أو [[[]]] وتكتب كود في السيرفر على الأساس ده.`
        },
        {
          cmd: "textarea و date و number",
          ref: [
            { t: "WHATWG: the textarea element", url: "https://html.spec.whatwg.org/multipage/form-elements.html#the-textarea-element" },
            { t: "MDN: <textarea>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea" },
            { t: "MDN: <input type=\"date\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/date" },
            { t: "MDN: <input type=\"number\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number" },
            { t: "MDN: <input type=\"url\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/url" },
            { t: "WHATWG: inputmode attribute", url: "https://html.spec.whatwg.org/multipage/interaction.html#attr-inputmode" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على جهاز توقيته نيويورك (في DevTools: Sensors › Location، أو [[timezoneId]] في Playwright) إيه ناتج [[new Date('2026-06-26').getDate()]] و [[new Date('2026-06-26T00:00').getDate()]]؟`, done: R`الأول طلع 25 والتاني 26: النص اللي فيه تاريخ بس بيتقري منتصف الليل UTC (ودي الساعة 8 بالليل يوم 25 في نيويورك)، واللي فيه وقت من غير Z بيتقري بالتوقيت المحلي. وده نفس اللي بيرجع من [[date.valueAsDate]] (اتطبع [[2026-06-26T00:00:00.000Z]]).`, sol: R`~~~js
// في Console على جهاز توقيته نيويورك
new Date('2026-06-26').getDate();
new Date('2026-06-26T00:00').getDate();

const i = document.createElement('input');
i.type = 'date';
i.value = '2026-06-26';
i.valueAsDate.toISOString();
~~~

عشان تغيّر التوقيت من غير ما تلمس الجهاز: DevTools، ثم More tools، ثم Sensors، ثم Location واختار نيويورك.

**ليه مختلفين:** المعيار قايل حاجتين مختلفتين:

- تاريخ بس [[2026-06-26]]: يتقري منتصف الليل **UTC**. ونيويورك في يونيو ورا UTC بـ ٤ ساعات، فده الساعة 8 بالليل يوم 25.
- تاريخ ووقت من غير Z: يتقري بالتوقيت **المحلي**، فهو 26 فعلًا.

و [[getDate()]] بترجّع اليوم بالتوقيت المحلي، فالأول طلع 25.

**الغلطة الشائعة:** تعمل [[new Date(input.value)]] من حقل [[type="date"]] وتعرض اليوم. في مصر مش هتشوف المشكلة لأنها قدام UTC، وأول عميل في أمريكا هيشوف ميعاده قبلها بيوم. لو عايز اليوم نفسه، قارن النص زي ما هو، أو ضيف [[T00:00]].

~~~text الناتج
التوقيت: America/New_York
new Date('2026-06-26').getDate()        = 25
new Date('2026-06-26T00:00').getDate()  = 26
input.valueAsDate                       = 2026-06-26T00:00:00.000Z
~~~` },
            { lvl: 'تحدي', t: R`**مسألة:** كوبون فيه حقل «ينتهي في» ([[type="date"]]). اكتب [[isExpired(dateStr, now)]] بترجّع true بس بعد آخر اليوم ده بالتوقيت المحلي، مش من أوله.`, done: R`مع [[isExpired('2026-06-26', new Date('2026-06-26T23:00'))]] بترجّع false، ومع [[new Date('2026-06-27T00:01')]] بترجّع true، ومع [[new Date('2026-06-26T00:30')]] false. والحل بيبني [[new Date(dateStr + 'T23:59:59.999')]] مش [[new Date(dateStr)]].`, sol: R`~~~js
function isExpired(dateStr, now = new Date()) {
  const lastMoment = new Date(dateStr + 'T23:59:59.999');
  return now > lastMoment;
}
~~~

**السطر المهم:** [[dateStr + 'T23:59:59.999']] بيبني آخر لحظة في اليوم **بالتوقيت المحلي**، لأن النص فيه وقت ومن غير [[Z]]. والكوبون مكتوب عليه «ينتهي في 26» يعني طول يوم 26 شغال.

**ليه** [[now]] **parameter:** عشان تقدر تختبر الدالة بوقت ثابت. لو جوه الدالة [[new Date()]] مباشرة، النتيجة هتتغيّر كل مرة تشغّلها. و [[= new Date()]] قيمة افتراضية للاستخدام العادي.

و [[>]] بين تاريخين شغالة لأن JavaScript بيحوّلهم لأرقام (milliseconds).

**الغلطة الشائعة:** تكتب [[new Date(dateStr) < now]]. ده بيقرا التاريخ منتصف الليل UTC، يعني الكوبون بينتهي **أول** اليوم، مش آخره. في القاهرة صيفًا بعد الساعة 3 الفجر هيقولك الكوبون انتهى.

~~~text الناتج
isExpired('2026-06-26', new Date('2026-06-26T23:00'))  → false
isExpired('2026-06-26', new Date('2026-06-27T00:01'))  → true
isExpired('2026-06-26', new Date('2026-06-26T00:30'))  → false

الحل الغلط new Date(dateStr) < now في القاهرة 3:01 الفجر يوم 26 → true
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** حاسبة BMI: وزن ([[step="0.1"]] و min و max) وطول بالسنتي، والنتيجة في [[<output>]] بـ [[aria-live="polite"]] بتتحدّث مع كل حرف، وبتستخدم [[valueAsNumber]] مش [[Number(value)]].`, done: R`70 و 175 بيطلّعوا 22.9، والحقل الفاضي بيخلي [[valueAsNumber]] بـ [[NaN]] والنتيجة بتقول «اكتب الوزن» مش NaN، وكتابة 70.55 في الوزن بتطلّع رسالة المتصفح عن أقرب قيمتين.`, sol: R`~~~live 290 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حاسبة BMI</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  form { display: grid; gap: 8px; max-width: 280px; }
  input { padding: 8px; font: inherit; }
  output { font-size: 1.5rem; font-weight: 700; }
</style>
</head>
<body>
<main>
<h1>حاسبة BMI</h1>
<form id="bmi">
  <label for="w">الوزن (كجم)</label>
  <input id="w" type="number" step="0.1" min="20" max="300" value="70">
  <label for="h">الطول (سنتي)</label>
  <input id="h" type="number" min="100" max="250" value="175">
  <output id="res" for="w h" aria-live="polite"></output>
</form>
</main>
<script>
  const w = document.querySelector('#w');
  const h = document.querySelector('#h');
  const res = document.querySelector('#res');

  function update() {
    const weight = w.valueAsNumber;
    const height = h.valueAsNumber;
    if (Number.isNaN(weight)) { res.textContent = 'اكتب الوزن'; return; }
    if (Number.isNaN(height)) { res.textContent = 'اكتب الطول'; return; }
    const meters = height / 100;
    res.textContent = (weight / (meters * meters)).toFixed(1);
  }

  document.querySelector('#bmi').addEventListener('input', update);
  update();
$__lt/script>
</body>
</html>
~~~

**السطور المهمة:**

- [[valueAsNumber]] بيرجّع رقم جاهز، أو [[NaN]] لو الحقل فاضي. أما [[Number("")]] فبترجّع [[0]]، يعني الحقل الفاضي هيتحسب وزن صفر.
- [[Number.isNaN]] هي اللي بتمسك الحالة دي قبل الحساب.
- الـ [[input]] event على الـ form نفسه، لأن الأحداث بتطلع لأعلى (bubbling)، فمستمع واحد بيغطي الحقلين.
- [[toFixed(1)]] رقم واحد بعد العلامة.
- [[step="0.1"]] هو اللي بيخلي 70.5 مقبولة، والافتراضي [[step="1"]] كان هيرفضها.

**الغلطة الشائعة:** تعرض الناتج من غير فحص الفاضي، فالمستخدم يشوف [[NaN]] أو [[Infinity]] وهو بيمسح الطول عشان يكتبه من الأول.

~~~text الناتج
70 و 175            → 22.9
الوزن فاضي           → اكتب الوزن   (valueAsNumber = NaN)
الطول فاضي           → اكتب الطول
الوزن 70.55          → stepMismatch = true
رسالة المتصفح: Please enter a valid value. The two nearest valid values are 70.5 and 70.6.
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** فورم شكوى فيه [[<textarea name="msg" required value="اكتب هنا">]] وبعده [[</textarea>]] في سطر تاني بعد مسافات. المستخدم بيبعت الشكوى فاضية والـ required ساكت!`, done: R`عرفت إن [[value]] مش attribute على الـ textarea (الكلام بيتكتب بين التاجين)، وإن المسافات اللي بين التاجين بقت قيمة الحقل ([[ta.value]] رجّع [["   "]] فـ [[valueMissing]] بـ false). بعد ما خليت [[<textarea ...></textarea>]] لازقين و [[placeholder]] للتلميح، الإرسال الفاضي بيقف.`, sol: R`قبل (كل المشكلة في السطرين دول):

~~~html
<textarea name="msg" required value="اكتب هنا">
   </textarea>
~~~

بعد:

~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شكوى</title>
</head>
<body>
<main>
<h1>شكوى</h1>
<form id="f">
  <label for="msg">الشكوى</label>
  <textarea id="msg" name="msg" required placeholder="اكتب هنا"></textarea>
  <button>ابعت</button>
</form>
</main>
</body>
</html>
~~~

**المشكلتين:**

- [[textarea]] ملوش [[value]] attribute. الـ [[input]] بيقراه، لكن الـ textarea قيمته هي الكلام اللي **بين** التاجين. فـ [[value="اكتب هنا"]] متجاهلة.
- اللي بين التاجين كان سطر جديد ومسافات. والمتصفح بيشيل أول سطر جديد بعد الفتحة، والمسافات اللي بعده بتفضل قيمة حقيقية. فالحقل مش فاضي، و [[required]] راضي.

**الغلطة الشائعة:** تشوف الحقل فاضي بالعين وتدوّر على باج في الـ JavaScript. لما حقل [[required]] يعدّي وهو باين فاضي، اطبع [[JSON.stringify(ta.value)]]. وعشان كده [[<textarea></textarea>]] لازم يبقوا لازقين، حتى لو الـ formatter عايز يفصلهم.

~~~text الناتج
قبل: ta.value = "   "   valueMissing = false   الفورم بيتبعت = true
بعد: ta.value = ""   valueMissing = true   الفورم بيتبعت = false
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**قارن وقيس:** حقل [[type="number" step="1"]]: اكتب فيه 2.5 بالكيبورد واقرا [[validity.stepMismatch]] و [[validationMessage]]. وبعدين غيّر لـ [[step="any"]].`, done: R`مع step 1 رجّع [[true]] والرسالة في Chrome «Please enter a valid value. The two nearest valid values are 2 and 3.»، ومع [[step="any"]] بقى سليم. والفلوس والوزن محتاجين [[step="0.01"]] أو any.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>step</title>
</head>
<body>
<label for="n">السعر</label>
<input id="n" type="number" step="1">
</body>
</html>
~~~

~~~js
const n = document.querySelector('#n');
n.value = '2.5';
n.validity.stepMismatch;
n.validationMessage;
n.step = 'any';
n.validity.stepMismatch;
~~~

**معنى** [[step]]**:** القيم المسموحة تبدأ من [[min]] (أو صفر) وتزيد بمقدار الـ step. فـ [[step="1"]] وهو الافتراضي يعني أرقام صحيحة بس، ورقم زي 2.5 مش مسموح.

وعشان كده المتصفح بيقولك أقرب قيمتين مسموحتين.

| القيمة | تستخدمها في |
|---|---|
| [[step="1"]] (افتراضي) | عدد قطع، عمر |
| [[step="0.01"]] | فلوس بقرشين |
| [[step="any"]] | وزن أو قياس من غير حد للكسور |

**الغلطة الشائعة:** تنسى الـ step في حقل السعر. تجربتك انت بـ 100 هتعدّي، وأول عميل يكتب 99.5 الفورم هيرفض.

~~~text الناتج
step="1"   القيمة 2.5:
  stepMismatch = true
  الرسالة: Please enter a valid value. The two nearest valid values are 2 and 3.
step="any" القيمة 2.5:
  stepMismatch = false   valid = true
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN اعرف شكل الـ value لـ [[type="time"]] و [[month]] و [[week]] و [[datetime-local]]، وبعدين اتأكد بنفسك في الـ Console.`, done: R`طلعوا [[14:30]] و [[2026-10]] و [[2026-W41]] و [[2026-10-05T14:30]] مهما كان الشكل اللي المستخدم شايفه بالعربي، وعرفت إن السيرفر بيستقبل الصيغ دي بالظبط.`, sol: R`~~~js
for (const [type, value] of [
  ['time', '14:30'],
  ['month', '2026-10'],
  ['week', '2026-W41'],
  ['datetime-local', '2026-10-05T14:30'],
]) {
  const i = document.createElement('input');
  i.type = type;
  i.value = value;
  console.log(type, JSON.stringify(i.value));
}
~~~

| الـ type | شكل الـ value | ملحوظة |
|---|---|---|
| [[time]] | [[HH:mm]] | ٢٤ ساعة دايمًا، حتى لو ظاهر 2:30 PM |
| [[month]] | [[YYYY-MM]] | |
| [[week]] | [[YYYY-Www]] | حرف W ورقم الأسبوع |
| [[datetime-local]] | [[YYYY-MM-DDTHH:mm]] | من غير توقيت، يعني مفيش Z |

**ليه ده مهم:** الشكل اللي المستخدم شايفه بيتغيّر حسب لغة جهازه، لكن اللي بيوصل للسيرفر ثابت. فالسيرفر مش محتاج يعرف لغة المستخدم.

**الغلطة الشائعة:** تحوّل [[datetime-local]] لـ UTC من غير ما تفكر. القيمة دي مفيهاش توقيت، فلازم السيرفر يعرف توقيت المستخدم، أو تبعته في حقل تاني. وكمان، لو القيمة شكلها غلط المتصفح بيفضّي الحقل في صمت، زي ما هتشوف في آخر سطر.

~~~text الناتج
time "14:30"
month "2026-10"
week "2026-W41"
datetime-local "2026-10-05T14:30"

time بقيمة "2:30 PM" → ""
~~~` },
          ],
          title: "كل حقل بنوعه، وإمتى متستخدمش type=\"number\"",
          desc: R`[[<textarea>]] للكلام اللي أكتر من سطر. و [[type="date"]] بيدّي calendar أصلي، وقيمته دايمًا [[2026-10-05]] مهما كان الشكل اللي المستخدم شايفه. و [[type="number"]] للكميات الحقيقية (كمية، سن) ومعاه [[min]] و [[max]] و [[step]]. و [[email]] و [[tel]] و [[url]] بيغيّروا الكيبورد وبعضهم بيعمل validation.

وإمتى متستخدمش number: أي رقم مش «كمية» (تليفون، كارت، كود OTP، رقم قومي، رمز بريدي). هنا [[inputmode="numeric"]] على حقل نص: كيبورد أرقام من غير أسهم ولا شيل للأصفار.`,
          example: R`<label for="msg">رسالتك</label>
<textarea id="msg" name="msg" rows="4" maxlength="500"></textarea>
<label for="qty">الكمية</label>
<input id="qty" name="qty" type="number" min="1" max="10" step="1" value="1">
<label for="date">ميعاد التوصيل</label>
<input id="date" name="date" type="date" min="2026-10-01">
<label for="otp">كود التأكيد</label>
<input id="otp" name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6">
<label for="site">موقعك</label>
<input id="site" name="site" type="url" placeholder="https://" dir="ltr">`,
          try: R`حط الحقول في صفحة وافتح الـ Console. اختار تاريخ واكتب [[date.value]] و [[date.valueAsDate]]. وبعدين [[qty.value = 'abc']] واقرا [[qty.value]] و [[qty.valueAsNumber]]. وافتح الصفحة من الموبايل وشوف كيبورد كل حقل.`,
          flag: "script",
          deep: {
            why: R`النوع الصح بيوفّر على المستخدم: كيبورد مناسب، و calendar بدل ما يكتب التاريخ بإيده ويغلط في الترتيب، و validation ببلاش. والنوع الغلط بيبوّظ البيانات: [[type="number"]] على تليفون بيشيل الصفر اللي على الشمال، وفيه أسهم، والـ scroll بالماوس فوقه بيغيّر القيمة من غير ما تاخد بالك.`,
            how: R`[[value]] دايمًا string. للأرقام فيه [[valueAsNumber]] (و [[NaN]] لو فاضي)، وللتاريخ [[valueAsDate]] (Date بتوقيت UTC). و type=number لما تكتب فيه حاجة مش رقم، [[value]] بيرجع [[""]] مش الكلام اللي اتكتب، فمتعرفش من JavaScript المستخدم كتب إيه غلط.

الـ [[date]] بيعرض التاريخ بلغة وشكل جهاز المستخدم، بس القيمة اللي بتتبعت وبتتقري ثابتة [[YYYY-MM-DD]]، ودا اللي خلّي الحقل ده أحسن من نص حر. و [[min]] و [[max]] بيقفلوا الأيام اللي مينفعش تتختار.

[[autocomplete="one-time-code"]] بيخلي الموبايل يقترح الكود اللي جه في SMS. و [[maxlength]] على textarea بيوقف الكتابة عند الحد، واعرض عدّاد جنبه عشان المستخدم ميتفاجئش.

وفيه [[field-sizing: content]] في CSS بيخلي الـ textarea يكبر مع الكلام من غير JavaScript، بس لسه مش في كل المتصفحات، فخليه تحسين إضافي.`,
            when: R`number: كمية، سن، عدد أفراد. date: ميعاد قريب (توصيل، حجز). تاريخ الميلاد: ناس كتير (زي GOV.UK) بيفضّلوا 3 حقول نص (يوم وشهر وسنة) لأن الـ calendar بيخليك ترجع 30 سنة ورا. tel: أي تليفون. inputmode=numeric: أكواد وأرقام تعريفية.`,
            mistakes: R`type=number لتليفون أو كارت. [[pattern]] من غير رسالة واضحة جنب الحقل، فالمستخدم يشوف «Please match the requested format» ومش فاهم. تعتمد على [[qty.value]] كرقم فتجمع strings ([[1 + '1']] بيطلّع [[11]]). و date بتحوّله بـ [[new Date(value)]] وتعرضه بتوقيت محلي فيطلع يوم قبله في بعض المناطق: خليه string أو اتعامل معاه كتاريخ من غير وقت. وسؤال انترفيو: «امتى type=number مش مناسب؟» والإجابة: لما القيمة مش حاجة بتتجمع وتطرح.`
          },
          teach: R`## الفكرة في سطرين

5 حقول، كل واحد نوعه على قد البيانات اللي فيه. هنفك كل حقل، ونشوف قيمته بتتقري إزاي من JavaScript، والمتصفح بيرفض إيه. كل النتايج من Chrome (headless، لغته إنجليزي)، بقيم حطيتها من الـ Console وبكتابة بالكيبورد المتقلّد.

> أي عنصر ليه [[id]] المتصفح بيعمل له متغير بنفس الاسم، عشان كده [[date.value]] في الـ Console شغالة من غير querySelector. ده للتجربة بس، في الكود الحقيقي امسك العنصر بـ querySelector.

---

## ١. [[<textarea>]]

~~~text index.html
<textarea id="msg" name="msg" rows="4" maxlength="500"></textarea>
~~~

- [[textarea]]: حقل كلام متعدد السطور. ليه قفلة، والكلام اللي بين الـ tags هو القيمة المبدئية.
- [[rows="4"]]: الارتفاع المبدئي 4 سطور. اتقاس 66 بيكسل.
- [[maxlength="500"]]: أقصى عدد حروف. كتبت 510 حرف بالكيبورد، والقيمة وقفت عند 500: المتصفح بيمنع الكتابة، مش بيعرض غلط.

---

## ٢. [[type="number"]]

~~~text index.html
<input id="qty" name="qty" type="number" min="1" max="10" step="1" value="1">
~~~

[[min]] أقل قيمة، و [[max]] أكبر قيمة، و [[step]] الخطوة (القيم المسموحة 1، 2، 3...)، و [[value]] القيمة المبدئية.

### القيمة string مش رقم

~~~text Console
qty.value
typeof qty.value
qty.value + 1
qty.valueAsNumber + 1
~~~

~~~text الناتج
'1'
'string'
'11'
2
~~~

[[qty.value + 1]] طلعت [[11]] لأن الـ [[+]] بين string ورقم بيلزقهم. [[valueAsNumber]] بيرجّع رقم بجد.

### لما القيمة متبقاش رقم

| اللي حصل | [[value]] | [[valueAsNumber]] |
|---|---|---|
| [[qty.value = 'abc']] من الكود | [[""]] | [[NaN]] |
| كتبت [[1e3abc]] بالكيبورد | [[1e3]] | 1000 |

الحروف اتمنعت وانت بتكتب، بس [[e]] عدّت لأن [[1e3]] رقم سليم (1 × 10 أس 3). و [[NaN]] اختصار Not a Number.

### المتصفح بيرفض إيه؟

| القيمة | الخاصية في [[validity]] | الرسالة |
|---|---|---|
| 11 | [[rangeOverflow]] | Value must be less than or equal to 10. |
| 2.5 | [[stepMismatch]] | Please enter a valid value. The two nearest valid values are 2 and 3. |

---

## ٣. [[type="date"]]

~~~text index.html
<input id="date" name="date" type="date" min="2026-10-01">
~~~

### القيمة دايمًا [[YYYY-MM-DD]]

[[YYYY]] السنة 4 أرقام، و [[MM]] الشهر، و [[DD]] اليوم. ده الشكل اللي بيتبعت وبيتقري، مهما كان الشكل اللي المستخدم شايفه. وجرّبت أحط [[05/10/2026]] من الكود: [[date.value]] رجع [[""]]، يعني الحقل رفض أي شكل تاني.

و [[min]] بنفس الشكل: حطيت [[2026-09-30]] فطلع [[rangeUnderflow]] والرسالة «Value must be 10/01/2026 or later.».

### [[valueAsDate]] وفرق التوقيت

حطيت [[2026-10-05]] وقريته في منطقتين زمنيتين:

| المنطقة | [[valueAsDate]] | [[toLocaleDateString()]] |
|---|---|---|
| القاهرة | Mon Oct 05 2026 03:00 GMT+0300 | 05/10/2026 |
| نيويورك | Sun Oct 04 2026 20:00 GMT-0400 | **04/10/2026** |

[[valueAsDate]] بيرجّع [[Date]] الساعة 00:00 بتوقيت UTC (التوقيت العالمي). في نيويورك الساعة دي لسه يوم 4 بالليل، فالتاريخ ظهر يوم قبله. و [[new Date(date.value)]] عمل نفس الغلطة. عشان كده خلي التاريخ string لو مش محتاج الوقت.

---

## ٤. كود التأكيد: نص بكيبورد أرقام

~~~text index.html
<input id="otp" name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6">
~~~

- مفيش [[type]]، فهو [[text]] (اتقاس [[otp.type]] = [[text]]).
- [[inputmode="numeric"]]: يغيّر كيبورد الموبايل بس لأرقام، من غير ما يغيّر نوع الحقل.
- [[autocomplete="one-time-code"]]: الموبايل يقترح الكود اللي جه في SMS. [[OTP]] اختصار one-time password.
- [[pattern="[0-9]{6}"]]: regular expression. [[0-9]] بين القوسين المربعين يعني أي رقم من 0 لـ 9، و [[{6}]] 6 مرات بالظبط. حطيت [[12a]] فطلع [[patternMismatch]] والرسالة «Please match the requested format.» (رسالة عامة، عشان كده اكتب القاعدة جنب الحقل).
- [[maxlength="6"]]: الكتابة بتقف عند 6 حروف.

ليه مش [[type="number"]]؟ لأن الكود ممكن يبدأ بصفر، ومش حاجة بتتجمع.

---

## ٥. [[type="url"]]

~~~text index.html
<input id="site" name="site" type="url" placeholder="https://" dir="ltr">
~~~

| القيمة | سليمة؟ | الرسالة |
|---|---|---|
| [[example.com]] | لأ ([[typeMismatch]]) | Please enter a URL. |
| [[https://example.com]] | أيوه | |

لازم الرابط كامل ومعاه [[https://]]، عشان كده الـ [[placeholder]] بيوريه للمستخدم.

---

## الخلاصة

| الحقل | قيمته | امتى |
|---|---|---|
| [[textarea]] | string | كلام أكتر من سطر |
| [[type="number"]] | string، ورقم من [[valueAsNumber]] | كمية أو سن |
| [[type="date"]] | [[YYYY-MM-DD]] | ميعاد |
| [[inputmode="numeric"]] | string | تليفون، كود، رقم قومي |
| [[type="url"]] | string | رابط كامل |

- [[value]] دايمًا string، حتى في number.
- [[valueAsDate]] بتوقيت UTC، فممكن يطلع يوم قبله.`,
          lines: [
            R`اسم حقل الرسالة: [[for="msg"]] بيربطه بالـ textarea اللي [[id="msg"]] زي أي input بالظبط.`,
            R`حقل كلام متعدد السطور. [[rows]] الارتفاع المبدئي، و [[maxlength]] أقصى عدد حروف.`,
            R`اسم حقل الكمية: [[for="qty"]] = [[id]] الـ input، والضغط على الكلمة بيحط المؤشر في الحقل.`,
            R`رقم حقيقي: أقل حاجة 1 وأكتر حاجة 10 وبيزيد 1، ومبدئيًا 1.`,
            R`اسم حقل التاريخ: لازم label حتى لو فيه calendar، لأن قارئ الشاشة مش هيعرف «تاريخ إيه» من غيره.`,
            R`calendar أصلي، والأيام قبل [[min]] مقفولة. القيمة دايمًا [[YYYY-MM-DD]].`,
            R`اسم حقل كود التأكيد: [[for="otp"]] = [[id="otp"]]. اكتب جنبه «٦ أرقام» عشان المستخدم يعرف الشكل قبل ما يغلط.`,
            R`نص مش number: كيبورد أرقام، والموبايل يقترح الكود من الـ SMS، و [[pattern]] 6 أرقام بالظبط.`,
            R`اسم حقل الموقع: [[for="site"]] مربوط بالـ input اللي [[type="url"]] تحته.`,
            R`[[type="url"]]: كيبورد فيه / و .com، ومبيقبلش غير رابط كامل. و [[dir="ltr"]] عشان الرابط ميتقلبش.`
          ],
          sol: R`[[date.value]] بيرجع حاجة زي [[2026-10-05]] حتى لو الحقل بيعرض «٥/١٠/٢٠٢٦» أو بالإنجليزي. و [[date.valueAsDate]] بيرجع Date الساعة 00:00 UTC، فلو عملته [[toLocaleDateString()]] في منطقة غرب جرينتش هيطلع يوم 4.

[[qty.value = 'abc']] وبعدها [[qty.value]] بيرجع [[""]] لأن الحقل رفض القيمة، و [[qty.valueAsNumber]] بيرجع [[NaN]].

على الموبايل: qty و otp كيبورد أرقام، و url كيبورد فيه [[/]]، و date بيفتح calendar. لو otp طلعلك كيبورد حروف يبقى نسيت [[inputmode="numeric"]].`
        },
        {
          cmd: "Constraint Validation API",
          ref: [
            { t: "MDN: Constraint validation", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation" },
            { t: "MDN: ValidityState", url: "https://developer.mozilla.org/en-US/docs/Web/API/ValidityState" },
            { t: "MDN: setCustomValidity()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/setCustomValidity" },
            { t: "MDN: :user-invalid", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:user-invalid" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** حقل [[type="email"]]. أنهي قيمة هتعدّي: [[a@b]] و [[a@b.]] و [[a..b@c.com]] و [[a b@c.com]] و [[أحمد@example.com]] و [[ a@b.com ]] (بمسافات)؟ قول الأول وبعدين اسأل [[validity.valid]].`, done: R`في Chrome عدّوا [[a@b]] (مش لازم .com) و [[a..b@c.com]] واللي بمسافات (المتصفح بيشيل المسافات من الأول والآخر)، ووقعوا [[a@b.]] واللي فيه مسافة في النص والعربي. يعني validation المتصفح شكل بس، والسيرفر لازم يتأكد تاني.`, sol: R`~~~js
const i = document.createElement('input');
i.type = 'email';
for (const v of ['a@b', 'a@b.', 'a..b@c.com', 'a b@c.com', 'أحمد@example.com', ' a@b.com ']) {
  i.value = v;
  console.log(JSON.stringify(v), '→', JSON.stringify(i.value), i.validity.valid);
}
~~~

**ليه النتيجة كده:** المتصفح بيطبّق regex من المعيار، وهو بسيط عن قصد.

- [[a@b]] يعدّي: الإيميل من غير نقطة صح نظريًا، زي [[admin@localhost]].
- [[a@b.]] يقع: نقطة في الآخر من غير حاجة بعدها.
- [[a..b@c.com]] يعدّي: الـ regex مبيفحصش النقطتين ورا بعض.
- [[a b@c.com]] يقع: مسافة في النص.
- [[أحمد@example.com]] يقع: الجزء قبل الـ @ حروف لاتيني بس.
- القيمة بالمسافات تعدّي، لأن المتصفح بيشيل المسافات من الأول والآخر، وده بان في القيمة نفسها.

**الاستنتاج:** الفحص ده شكل بس. ميعرفش الإيميل موجود ولا لأ. السيرفر لازم يفحص تاني، والفحص الوحيد المضمون هو إنك تبعت رسالة تأكيد.

**الغلطة الشائعة:** تكتب regex طويل تبقى فاكر إنه «أدق». هيرفض إيميلات سليمة، وهيعدّي إيميلات مش موجودة.

~~~text الناتج
القيمة               بعد التنضيف       valid
"a@b"   "a@b"   true
"a@b."   "a@b."   false
"a..b@c.com"   "a..b@c.com"   true
"a b@c.com"   "a b@c.com"   false
"أحمد@example.com"   "أحمد@example.com"   false
" a@b.com "   "a@b.com"   true
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حقل اسم مستخدم عليه [[pattern="[a-z0-9-]+"]]، والمستخدم كتب [[ABC]] والفورم اتبعت عادي! افتح الـ Console قبل ما تصلّح.`, done: R`الـ Console فيه «Pattern attribute value [a-z0-9-]+ is not a valid regular expression» لأن Chrome بيقرا الـ pattern بفلاج [[v]] وفيه الشَرطة في الآخر لازم تتهرّب، فالـ pattern اتجاهل خالص. بعد [[pattern="[a-z0-9\-]+"]] الـ ABC بقى [[patternMismatch]] و [[ab-1]] بيعدّي.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اسم المستخدم</title>
</head>
<body>
<main>
<h1>حساب جديد</h1>
<form id="f">
  <label for="u">اسم المستخدم</label>
  <input id="u" name="u" pattern="[a-z0-9\-]+" required>
  <button>تسجيل</button>
</form>
</main>
</body>
</html>
~~~

**اللي حصل:** Chrome بيقرا الـ [[pattern]] بالفلاج [[v]]، وده أكتر تشددًا من الفلاج [[u]] القديم. وفي الوضع ده [[-]] في آخر [[[...]]] لازم تتهرّب بـ [[\-]]. ولو الـ regex غلط، المتصفح **بيتجاهل الـ pattern خالص** ويكتب تحذير في الـ Console، والفورم بيتبعت عادي.

**ليه الـ Console أول حاجة:** من غيره هتقعد تعدّل في الحروف وتدوّر على باج في مكان تاني. الفورم مش بيقول حاجة، ده الـ Console بس.

**الغلطة الشائعة:** تنقل regex من ملف JavaScript للـ [[pattern]] من غير تجربة. والـ [[pattern]] مش محتاج [[^]] و [[$]]، المتصفح بيطابق القيمة كلها لوحده.

~~~text الناتج
قبل، رسالة الـ Console:
Pattern attribute value [a-z0-9-]+ is not a valid regular expression: Uncaught SyntaxError: Invalid regular expression: /[a-z0-9-]+/v: Invalid character class

قبل: ABC → patternMismatch = false  valid = true

بعد:
ABC  → patternMismatch = true  valid = false
ab-1 → patternMismatch = false  valid = true
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الكود ده بيعرض رسالة عربي: [[email.addEventListener('invalid', () => email.setCustomValidity('اكتب إيميل صح'))]]. المستخدم غلط مرة، وبعدين كتب إيميل سليم، ولسه مش قادر يبعت.`, done: R`عرفت إن [[customError]] فضل [[true]] بعد الإيميل السليم ([[checkValidity()]] رجّع false)، لأن محدش رجّعها فاضية. بعد ما زوّدت [[email.addEventListener('input', () => email.setCustomValidity(''))]] بقى بيبعت.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اشتراك</title>
</head>
<body>
<main>
<h1>اشتراك</h1>
<form id="f">
  <label for="email">الإيميل</label>
  <input id="email" type="email" required>
  <button>اشترك</button>
</form>
</main>
<script>
  const email = document.querySelector('#email');

  email.addEventListener('invalid', () => {
    email.setCustomValidity('اكتب إيميل صح');
  });

  email.addEventListener('input', () => {
    email.setCustomValidity('');
  });
$__lt/script>
</body>
</html>
~~~

**السبب:** [[setCustomValidity('أي كلام')]] مش بس بتغيّر الرسالة، دي بتعلن إن الحقل **غلط**. والحالة دي بتفضل ثابتة لحد ما تنادي نفس الدالة بنص فاضي. المتصفح مبيعيدش الفحص ويشيلها لوحده.

فالترتيب اللي كان بيحصل: الإيميل غلط، فـ [[invalid]] بيتنادي ويحط الرسالة. المستخدم صلّح، بس الحقل لسه عليه [[customError]]. يدوس إرسال، يترفض، و [[invalid]] يتنادي تاني. دايرة مقفولة.

**الحل:** مع كل كتابة فضّي الرسالة، والفحص العادي يشتغل من الأول.

**الغلطة الشائعة:** تحط [[setCustomValidity('')]] جوه [[invalid]] نفسه. الحدث ده بيتنادي بس لو الحقل غلط، فالسطر مش هيتنفّذ في الوقت الصح.

~~~text الناتج
قبل التصليح، بعد ما كتب a@b.com: customError = true  checkValidity = false
بعد التصليح، نفس الخطوات:        customError = false  checkValidity = true
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** مقياس قوة كلمة السر: [[<meter min="0" max="4" low="2" high="3" optimum="4">]] بيتحدّث مع كل حرف (نقطة للطول 8+، وللحروف الكبيرة، وللأرقام، وللرموز)، و [[setCustomValidity]] بيرفض أقل من 3 برسالة بتقول ناقص إيه.`, done: R`[[abc]] بيسيب المقياس فاضي (صفر نقطة) و [[abc1]] بيدّيه أحمر، والاتنين ليهم رسالة فيها الناقص، و [[Abcdef12!]] بيدّيه أخضر والفورم بيتبعت، والمقياس ليه label مربوط ([[<label for="strength">]]) فتاب Accessibility بيقول اسمه.`, sol: R`~~~live 260 260
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كلمة السر</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  form { display: grid; gap: 8px; max-width: 320px; }
  input { padding: 8px; font: inherit; }
  meter { width: 100%; height: 16px; }
</style>
</head>
<body>
<main>
<h1>حساب جديد</h1>
<form id="f">
  <label for="pass">كلمة السر</label>
  <input id="pass" type="password" autocomplete="new-password">
  <label for="strength">القوة</label>
  <meter id="strength" min="0" max="4" low="2" high="3" optimum="4" value="0"></meter>
  <button>تسجيل</button>
  <p id="ok" hidden>اتسجلت</p>
</form>
</main>
<script>
  const pass = document.querySelector('#pass');
  const meter = document.querySelector('#strength');

  const RULES = [
    { ok: (s) => s.length >= 8, need: '٨ حروف على الأقل' },
    { ok: (s) => /[A-Z]/.test(s), need: 'حرف كبير' },
    { ok: (s) => /[0-9]/.test(s), need: 'رقم' },
    { ok: (s) => /[^A-Za-z0-9]/.test(s), need: 'رمز' },
  ];

  function check() {
    const missing = RULES.filter((r) => !r.ok(pass.value));
    const score = RULES.length - missing.length;
    meter.value = score;
    pass.setCustomValidity(score < 3 ? 'ناقص: ' + missing.map((r) => r.need).join('، ') : '');
  }

  pass.addEventListener('input', check);
  check();

  document.querySelector('#f').addEventListener('submit', (e) => {
    e.preventDefault();
    document.querySelector('#ok').hidden = false;
  });
$__lt/script>
</body>
</html>
~~~

**الفكرة:** القواعد في array، كل قاعدة دالة بترجّع true أو false ومعاها الكلام اللي هيظهر لو ناقصة. كده زيادة قاعدة سطر واحد.

- [[RULES.filter]] بيجيب القواعد الفاشلة، والنقط هي الفرق.
- [[low]] و [[high]] و [[optimum]] هما اللي بيخلوا المتصفح يختار اللون: تحت [[low]] بعيد عن الأمثل فأحمر، وعند [[optimum]] أخضر.
- [[setCustomValidity]] بنص يرفض، وبنص فاضي يقبل، فالفورم بيقف لوحده.
- [[check()]] أول ما الصفحة تفتح، عشان الحقل الفاضي يترفض من غير ما حد يكتب.
- لو القيمة صفر الشريط بيبقى فاضي خالص، مفيهوش لون أصلًا. الأحمر بيبدأ من نقطة واحدة.

**الغلطة الشائعة:** تعمل [[if (score < 3) alert(...)]] في الـ submit. كده الفحص بعيد عن المتصفح، وقارئ الشاشة مش هيربطه بالحقل.

~~~text الناتج
القيمة       المقياس   اللون          الرسالة
abc          0/4     فاضي           ناقص: ٨ حروف على الأقل، حرف كبير، رقم، رمز
abc1         1/4     أحمر           ناقص: ٨ حروف على الأقل، حرف كبير، رمز
abcD12       2/4     أصفر           ناقص: ٨ حروف على الأقل، رمز
abcD1234     3/4     أخضر           (مفيش رسالة) و valid = true
Abcdef12!    4/4     أخضر           (مفيش رسالة) والفورم اتبعت: true

اسم المقياس في تاب Accessibility: - meter "القوة"
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** سكربت للـ Console بيلف على [[form.elements]] ويطبع لكل حقل اسمه وأسماء الـ validity اللي بـ true بس (زي [[email: valueMissing]]).`, done: R`على فورم فاضي فيه required بيطبع [[valueMissing]] للحقول الإجبارية بس، وبعد ما تكتب [[abc]] في الإيميل بيطبع [[typeMismatch]]، ولما كله سليم مبيطبعش غير الحقول اللي [[valid]] بس أو مبيطبعش حاجة.`, sol: R`~~~js
function report(form) {
  for (const el of form.elements) {
    if (!el.name) continue;
    const bad = [];
    for (const key in el.validity) {
      if (key !== 'valid' && el.validity[key]) bad.push(key);
    }
    if (bad.length) console.log(el.name + ': ' + bad.join(', '));
  }
}
report(document.forms[0]);
~~~

وفورم تجرب عليه:

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الفورم</title>
</head>
<body>
<form>
  <input name="email" type="email" required aria-label="الإيميل">
  <input name="age" type="number" min="18" required aria-label="السن">
  <input name="note" aria-label="ملاحظة">
  <button>ابعت</button>
</form>
</body>
</html>
~~~

**إزاي بيشتغل:**

- [[form.elements]] فيها كل الحقول، والزرار كمان. و [[if (!el.name) continue]] بتعدّي اللي مالوش اسم زي الزرار.
- [[el.validity]] object فيه ١١ property. و [[for...in]] بتلف عليها بما فيها اللي جاية من الـ prototype.
- بنعدّي [[valid]] لأنها مش نوع غلط، هي النتيجة النهائية.

**الغلطة الشائعة:** تعمل [[Object.keys(el.validity)]]. بترجّع لستة فاضية، لأن القيم دي مش properties مباشرة على الـ object، دي getters في الـ prototype. عشان كده [[for...in]] هنا.

~~~text الناتج
فورم فاضي:
email: valueMissing
age: valueMissing

بعد abc في الإيميل:
email: typeMismatch
age: valueMissing

بعد ما كله سليم:
(مطبعش حاجة)

Object.keys(el.validity).length = 0
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** صفحة [[ValidityState]] على MDN فيها ١١ property. اعمل حقل يطلّع [[badInput]] وحقل يطلّع [[rangeOverflow]].`, done: R`[[badInput]] طلع لما كتبت حرف [[e]] لوحده في [[type="number"]] (والـ value بقى [[""]] والرسالة «Please enter a number.»)، و [[rangeOverflow]] لما كتبت 15 في حقل [[max="10"]] (الرسالة «Value must be less than or equal to 10.»).`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>validity</title>
</head>
<body>
<label for="n">الكمية</label>
<input id="n" type="number">
<label for="m">التقييم</label>
<input id="m" type="number" max="10">
</body>
</html>
~~~

اكتب بالكيبورد، مش بالكود: حرف [[e]] لوحده في الأول، و [[15]] في التاني.

**الفرق بين الاتنين:**

- [[badInput]]: اللي مكتوب مش رقم أصلًا. الحرف [[e]] مسموح بيه في الكتابة لأن [[1e5]] رقم، بس لوحده مش رقم. والـ [[value]] بيبقى فاضي، لأن المتصفح مش قادر يحوّله. ده معناه إن JavaScript ميعرفش إن فيه حاجة مكتوبة، غير من [[badInput]].
- [[rangeOverflow]]: الرقم سليم، بس أكبر من [[max]].

| الـ property | بتبقى true لما |
|---|---|
| [[valueMissing]] | حقل [[required]] فاضي |
| [[typeMismatch]] | شكل email أو url غلط |
| [[patternMismatch]] | مش مطابق لـ [[pattern]] |
| [[tooLong]] و [[tooShort]] | أطول من [[maxlength]] أو أقصر من [[minlength]] |
| [[rangeUnderflow]] و [[rangeOverflow]] | برّه [[min]] و [[max]] |
| [[stepMismatch]] | مش على الـ [[step]] |
| [[badInput]] | المتصفح مش قادر يفهم اللي اتكتب |
| [[customError]] | عليه [[setCustomValidity]] |
| [[valid]] | كله سليم |

**الغلطة الشائعة:** تفحص [[input.value === '']] عشان تعرف الحقل فاضي. في حالة [[badInput]] الجملة دي true والمستخدم كاتب حاجة فعلًا.

~~~text الناتج
حرف e لوحده:
  badInput = true   value = ""
  الرسالة: Please enter a number.

15 مع max="10":
  rangeOverflow = true
  الرسالة: Value must be less than or equal to 10.

عدد الـ properties في ValidityState: 11
~~~` },
          ],
          title: "validation المتصفح من JavaScript: validity و setCustomValidity",
          desc: R`كل حقل فيه [[validity]]: object فيه سبب الغلط ([[valueMissing]] و [[typeMismatch]] و [[tooShort]] و [[rangeUnderflow]] و [[patternMismatch]] و [[customError]]) و [[valid]] لو كله تمام. و [[validationMessage]] الرسالة اللي المتصفح هيعرضها.

[[checkValidity()]] بترجع true أو false، و [[reportValidity()]] كمان بتعرض الرسالة وتحط الـ focus على الحقل. و [[setCustomValidity('...')]] بتخلي الحقل غلط برسالتك انت (زي «كلمتين السر مش زي بعض»)، و [[setCustomValidity('')]] بترجّعه سليم.

و [[novalidate]] على الفورم بيوقف رسايل المتصفح وقت الإرسال عشان تعرض انت أخطائك، بس الـ API كله لسه شغال. وفي CSS، [[:user-invalid]] بتلوّن الحقل الغلط بعد ما المستخدم يلمسه بس، مش أول ما الصفحة تفتح زي [[:invalid]].`,
          example: R`const form = document.querySelector('#signup');
const pass = form.elements.password;
const confirm = form.elements.confirm;
confirm.addEventListener('input', () => {
  confirm.setCustomValidity(confirm.value === pass.value ? '' : 'كلمتين السر مش زي بعض');
});
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
  }
});
console.log(pass.validity.valueMissing, pass.validity.tooShort, pass.validationMessage);
// styles.css
input:user-invalid { border-color: crimson; }`,
          try: R`اعمل [[<form id="signup" method="post" novalidate>]] فيه [[password]] بـ [[required minlength="8"]] و [[confirm]]، وحط السكربت. اكتب باسورد وتأكيد مختلف ودوس submit. وبعدين في الـ Console اكتب [[confirm.validity]] و [[form.checkValidity()]]. وبعدين غيّر الباسورد الأصلي بس (مش التأكيد) لحد ما يبقوا زي بعض: الرسالة لسه موجودة؟`,
          flag: "script",
          deep: {
            why: R`الـ attributes ([[required]] و [[minlength]] و [[type]]) بتغطي أغلب الحالات، بس فيه قواعد بتعتمد على أكتر من حقل (تأكيد الباسورد، تاريخ النهاية بعد البداية) أو على السيرفر (الإيميل مستخدم قبل كده). الـ API ده بيخليك تحط القواعد دي في نفس نظام المتصفح، فالـ [[:user-invalid]] والرسايل و [[checkValidity]] كلهم يشتغلوا عليها من غير ما تبني نظام validation من الصفر.`,
            how: R`لو الفورم من غير [[novalidate]]، المتصفح بيعمل validation قبل حدث [[submit]]، ولو فيه غلط حدث submit مش بيحصل أصلًا. ولو بـ [[novalidate]]، حدث submit بيحصل دايمًا وانت اللي بتسأل [[form.checkValidity()]].

[[setCustomValidity]] بتلزق في الحقل: طول ما الرسالة مش فاضية الحقل غلط، حتى لو المستخدم صلّح. عشان كده لازم تنادي [[setCustomValidity('')]] (string فاضي) في كل تغيير يخلي الحقل سليم، وعلى الحقلين (الباسورد والتأكيد) مش واحد بس.

[[tooShort]] و [[tooLong]] بيتحسبوا بس لما المستخدم هو اللي يكتب، مش لما تحط [[value]] من الكود. ودي تفصيلة بتلخبط في الاختبارات.

[[:user-invalid]] (وأختها [[:user-valid]]) بتشتغل بعد ما المستخدم يعدّل الحقل ويسيبه، أو بعد محاولة submit. ودي Baseline في كل المتصفحات الحديثة، وأحسن بكتير من [[:invalid]] اللي بتلوّن الفورم كله أحمر أول ما يفتح.`,
            when: R`قواعد بين أكتر من حقل، ورسايل بلغتك بدل رسايل المتصفح، وأخطاء راجعة من السيرفر تحطها على الحقل بتاعها. ولو بتستخدم React Hook Form أو Zod في الفرونت، هما بيعملوا نفس الفكرة بنظامهم، بس الـ attributes الأصلية لسه مفيدة كخط أول.`,
            mistakes: R`تنادي [[setCustomValidity('غلط')]] ومترجعش تناديها بـ string فاضي لما الغلط يتصلح، فالحقل يفضل غلط للأبد والفورم مبيتبعتش. تسمع على التأكيد بس فلو المستخدم غيّر الباسورد الأصلي الغلط ميتحدثش. تستخدم [[:invalid]] فالحقول تبقى حمرا قبل ما حد يكتب. وتفتكر إن validation المتصفح أمان: أي حد يقدر يبعت request من غير الفورم، فالسيرفر لازم يتأكد تاني.`
          },
          teach: R`## الفكرة في سطرين

نفس الـ validation اللي المتصفح بيعمله لوحده من [[required]] و [[minlength]]، بس من JavaScript: تسأله الحقل سليم ولا لأ وليه، وتضيف قواعدك انت (زي «التأكيد = كلمة السر»). جرّبت الكود في Chrome (headless) على الفورم ده:

~~~text index.html
<form id="signup" method="post" novalidate>
  <label for="p">كلمة السر</label>
  <input id="p" name="password" type="password" required minlength="8">
  <label for="c">التأكيد</label>
  <input id="c" name="confirm" type="password">
  <button>سجّل</button>
</form>
~~~

[[novalidate]] على الفورم: «متعرضش رسايلك لوحدك وقت الإرسال، أنا هقرر». الـ API نفسه بيفضل شغال.

---

## ١. مسك الحقول

~~~text app.js
const form = document.querySelector('#signup');
const pass = form.elements.password;
const confirm = form.elements.confirm;
~~~

- [[const]]: متغير مش هيتغيّر.
- [[querySelector('#signup')]]: أول عنصر الـ id بتاعه [[signup]] (الـ [[#]] = id).
- [[form.elements]]: كل حقول الفورم، وتقدر تجيب الحقل باسمه ([[name]]): [[.password]] و [[.confirm]].

---

## ٢. [[validity]]: الحقل غلط ليه؟

آخر سطر في المثال:

~~~text app.js
console.log(pass.validity.valueMissing, pass.validity.tooShort, pass.validationMessage);
~~~

~~~text الناتج أول ما الصفحة فتحت
true false Please fill out this field.
~~~

- [[valueMissing]] بـ [[true]]: الحقل [[required]] وفاضي.
- [[tooShort]] بـ [[false]]: مفيش كلام أصلًا عشان يبقى قصير.
- [[validationMessage]]: الرسالة اللي المتصفح كان هيعرضها.

[[validity]] فيه خانة لكل سبب. ده اللي رجع لحقل التأكيد بعد ما بقى غلط:

~~~text الناتج
valueMissing: false   typeMismatch: false   patternMismatch: false
tooLong: false        tooShort: false       rangeUnderflow: false
rangeOverflow: false  stepMismatch: false   badInput: false
customError: true     valid: false
~~~

[[valid]] بيبقى [[true]] بس لو كل الباقي [[false]].

---

## ٣. [[setCustomValidity]]: قاعدة من عندك

~~~text app.js
confirm.addEventListener('input', () => {
  confirm.setCustomValidity(confirm.value === pass.value ? '' : 'كلمتين السر مش زي بعض');
});
~~~

فكها من جوه:

1. [[confirm.value === pass.value]]: [[===]] مقارنة، بترجّع true أو false.
2. [[? '' : '...']]: الـ ternary. لو الشرط true خد اللي بعد [[?]] (string فاضي)، لو false خد اللي بعد [[:]] (الرسالة).
3. [[setCustomValidity(...)]]: string فاضي = الحقل سليم. أي كلام = الحقل غلط والكلام ده رسالته.
4. [[addEventListener('input', ...)]]: شغّل ده مع كل حرف بيتكتب في التأكيد.

كتبت [[secret123]] في كلمة السر و [[secret12]] في التأكيد:

~~~text الناتج
customError: true   valid: false
validationMessage: كلمتين السر مش زي بعض
form.checkValidity(): false
~~~

---

## ٤. الإرسال: [[checkValidity]] و [[reportValidity]]

~~~text app.js
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
  }
});
~~~

| الدالة | بتعمل إيه |
|---|---|
| [[form.checkValidity()]] | بترجّع [[true]] لو كل الحقول سليمة. ساكتة |
| [[!]] قبلها | عكس: «لو مش سليم» |
| [[e.preventDefault()]] | [[e]] هو الحدث. امنع الإرسال العادي |
| [[form.reportValidity()]] | اعرض الرسالة على أول حقل غلط وحط الـ focus عليه |

دوست «سجّل»: الصفحة فضلت مكانها، والـ focus راح لحقل التأكيد ([[document.activeElement.name]] = [[confirm]]).

---

## ٥. المشكلة اللي في المثال

مسحت آخر حرف من كلمة السر عشان تبقى [[secret12]] زي التأكيد:

~~~text الناتج
pass.value === confirm.value   →  true
confirm.validationMessage      →  كلمتين السر مش زي بعض
form.checkValidity()           →  false
~~~

الرسالة لسه لازقة، لأن الـ listener على التأكيد بس، ومحدش نادى [[setCustomValidity('')]]. الحل (الـ solCode): دالة واحدة [[sync]] بتتنادي من الحقلين. جرّبتها بنفس الخطوات: الرسالة بقت [[""]] و [[checkValidity()]] بقت [[true]]، والفورم اتبعت.

> ليه [[method="post"]] في الفورم فوق؟ جرّبته من غيرها: الفورم اتبعت بـ GET (الـ default) والباسوردات ظهرت في الـ URL: [[/ok?password=secret12&confirm=secret12]]، يعني تتسجل في الـ history وفي logs السيرفر. أي فورم فيه كلمة سر لازم [[method="post"]].

---

## ٦. [[tooShort]] بيتحسب إمتى؟

| اللي عملته | [[tooShort]] |
|---|---|
| كتبت [[abc]] بالكيبورد | [[true]]، والرسالة: Please lengthen this text to 8 characters or more (you are currently using 3 characters). |
| [[pass.value = 'abc']] من الكود | [[false]]، و [[valid]] بـ [[true]] |

الطول بيتحسب بس على اللي المستخدم كتبه.

---

## ٧. [[:user-invalid]] في الـ CSS

~~~text style.css
input:user-invalid { border-color: crimson; }
~~~

[[crimson]] اسم لون أحمر غامق. قست [[border-top-color]] لحقل كلمة السر:

| الوقت | [[:invalid]] | [[:user-invalid]] | لون البوردر |
|---|---|---|---|
| أول ما الصفحة فتحت | أيوه | لأ | [[rgb(118, 118, 118)]] رمادي |
| كتبت [[abc]] وخرجت من الحقل | أيوه | أيوه | [[rgb(220, 20, 60)]] = crimson |

يعني [[:invalid]] شغال من أول لحظة (الحقل فاضي و required)، و [[:user-invalid]] استنى لحد ما المستخدم لمس الحقل.

---

## الخلاصة

| الأداة | امتى |
|---|---|
| [[el.validity]] | تعرف السبب: فاضي ولا قصير ولا شكله غلط |
| [[el.validationMessage]] | الرسالة الجاهزة بلغة المتصفح، تعرضها جنب الحقل |
| [[setCustomValidity('msg')]] و [[('')]] | قاعدة من عندك. لازم ترجّعها فاضية لما الغلط يتصلح |
| [[form.checkValidity()]] | سؤال ساكت: true أو false من غير ما يعرض حاجة |
| [[form.reportValidity()]] | سؤال ويعرض الرسالة والـ focus |
| [[:user-invalid]] | تلوين بعد ما المستخدم يلمس الحقل |`,
          lines: [
            R`الفورم، وعليه [[novalidate]] في الـ HTML عشان احنا اللي نقرر امتى نعرض.`,
            R`[[form.elements]] بيجيب الحقل بالـ [[name]] بتاعه.`,
            R`حقل تأكيد كلمة السر بنفس الطريقة: [[name="confirm"]]. سمّيناه [[confirm]] بس ده بيغطي على [[window.confirm]] جوه السكربت ده، فلو احتجتها سمّيه [[confirmEl]].`,
            "مع كل حرف في التأكيد...",
            R`...لو زي الباسورد الرسالة فاضية (الحقل سليم)، غير كده الحقل غلط بالرسالة دي.`,
            "قفلة.",
            R`لما المستخدم يدوس «سجّل» أو Enter، الحدث [[submit]] بيوصل هنا قبل ما الفورم تتبعت فعلًا، فلسه تقدر توقفها.`,
            "لو فيه أي حقل غلط (بما فيهم الـ custom)...",
            R`...امنع الإرسال: [[e.preventDefault()]] بيلغي الإرسال العادي فالصفحة متتحمّلش والبيانات متروحش.`,
            "...واعرض رسالة المتصفح على أول حقل غلط وحط الـ focus عليه.",
            "قفلة الـ if.",
            "قفلة الـ listener.",
            R`تقدر تسأل عن أي سبب: فاضي؟ قصير؟ والرسالة بلغة المتصفح.`,
            R`بوردر أحمر بعد ما المستخدم يلمس الحقل بس، مش أول ما الصفحة تفتح.`
          ],
          sol: R`بعد ما تكتب تأكيد مختلف: [[confirm.validity.customError]] بـ true و [[valid]] بـ false، و [[form.checkValidity()]] بـ false، والـ submit بيعرض «كلمتين السر مش زي بعض» على حقل التأكيد.

المشكلة اللي هتلاقيها: لو غيّرت الباسورد الأصلي لحد ما يبقى زي التأكيد، الرسالة لسه موجودة، لأن الـ listener على التأكيد بس. الحل تعمل دالة واحدة وتسمع بيها على الحقلين.

وتفصيلة: لو حطيت [[pass.value = 'abc']] من الـ Console، [[pass.validity.tooShort]] هتفضل false، لأنها بتتحسب بس لما المستخدم يكتب بإيده.`,
          solCode: R`const form = document.querySelector('#signup');
const pass = form.elements.password;
const confirm = form.elements.confirm;
const sync = () => confirm.setCustomValidity(confirm.value === pass.value ? '' : 'كلمتين السر مش زي بعض');
pass.addEventListener('input', sync);
confirm.addEventListener('input', sync);
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
  }
});`
        },
        {
          cmd: "ملخص الأخطاء",
          ref: [
            { t: "MDN: Client-side form validation", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation" },
            { t: "WAI Tutorials: User notifications (forms)", url: "https://www.w3.org/WAI/tutorials/forms/notifications/" },
            { t: "MDN: aria-disabled", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled" },
            { t: "MDN: aria-invalid", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**ابني:** فورم طلب لمتجر قهوة متخيل في شبكة: [[.row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px }]]، والعنوان حقل طويل [[grid-column: 1 / -1]]، وعلى الموبايل عمود واحد، وفوقه صندوق الملخص.`, done: R`على 800px الاسم والموبايل جنب بعض والعنوان واخد السطر كله، وعلى 360px كله تحت بعض، والملخص بيظهر فوق الشبكة مش جواها، والأخطاء تحت كل حقل مش بتكسر الشبكة.`, sol: R`~~~live 510 620
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلب قهوة</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  form { max-width: 720px; margin-inline: auto; }
  .summary { border: 2px solid #b91c1c; border-radius: 8px; padding: 12px; margin-block-end: 16px; }
  .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .wide { grid-column: 1 / -1; }
  .field { display: grid; gap: 4px; align-content: start; min-width: 0; }
  input { padding: 10px; font: inherit; width: 100%; box-sizing: border-box; }
  .err { color: #b91c1c; font-size: .875rem; margin: 0; }
  button { margin-block-start: 12px; padding: 10px 20px; font: inherit; }
  @media (max-width: 520px) {
    .row { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
<main>
<h1>اطلب قهوتك</h1>
<form novalidate>
  <div class="summary" role="alert">
    <h2>فيه غلطتين</h2>
    <ul>
      <li><a href="#name">الاسم مطلوب</a></li>
      <li><a href="#phone">الموبايل ناقص</a></li>
    </ul>
  </div>
  <div class="row">
    <div class="field">
      <label for="name">الاسم</label>
      <input id="name" name="name" autocomplete="name" aria-describedby="name-e" aria-invalid="true">
      <p class="err" id="name-e">اكتب اسمك</p>
    </div>
    <div class="field">
      <label for="phone">الموبايل</label>
      <input id="phone" name="phone" type="tel" dir="ltr" autocomplete="tel" aria-describedby="phone-e" aria-invalid="true">
      <p class="err" id="phone-e">١١ رقم</p>
    </div>
    <div class="field wide">
      <label for="addr">العنوان</label>
      <input id="addr" name="addr" autocomplete="address-line1">
    </div>
  </div>
  <button>اطلب</button>
</form>
</main>
</body>
</html>
~~~

**اللي بيعمل الشبكة:**

- [[grid-template-columns: 1fr 1fr]]: عمودين متساويين.
- [[grid-column: 1 / -1]] معناها من أول خط لآخر خط، يعني السطر كله. و [[-1]] هو آخر خط مهما كان عدد الأعمدة.
- [[align-content: start]] على الـ field: لو حقل تحته غلطة وحقل تاني لأ، اللي مفيهوش مبيتمطّش.
- [[min-width: 0]]: من غيرها، الحقول ممكن تعمل overflow لأن الـ grid item مبيصغرش عن محتواه.
- الملخص برّه [[.row]]، فمبيبقاش خلية في الشبكة.

**الغلطة الشائعة:** تحط الملخص جوه [[.row]]، فياخد عمود واحد ويزق الحقول. وأي عنصر زيادة في الشبكة بيتحسب خلية.

~~~text الناتج
على 800:
الاسم x=406 عرض=354، الموبايل x=40 عرض=354، نفس السطر: true
العنوان عرضه 720  (السطر كله)

على 360:
أعمدة الشبكة: 328px
الترتيب تحت بعض: y = 260 , 365 , 470
overflow: 0px
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في الملخص لينك [[<a href="#email">الإيميل</a>]]. لما تدوس عليه، الـ focus هيروح فين: اللينك، ولا الحقل نفسه، ولا مفيش؟`, done: R`في Chrome [[document.activeElement]] بقى الحقل نفسه ([[#email]])، فالمستخدم يكتب على طول. ده بيحصل بس لو الهدف عنصر بيتركّز عليه (input)؛ لو اللينك رايح لـ div الـ focus مش بيروح له.`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الملخص</title>
<style>form { padding-block-start: 900px; }</style>
</head>
<body>
<main>
<h1>الفورم</h1>
<a id="l1" href="#email">الإيميل</a>
<a id="l2" href="#box">الصندوق</a>
<form>
  <label for="email">الإيميل</label>
  <input id="email" type="email">
  <div id="box">صندوق عادي</div>
</form>
</main>
</body>
</html>
~~~

**الإجابة:** الـ focus بيروح للحقل نفسه. لما اللينك يودّي لعنصر بيقبل الـ focus زي [[input]]، المتصفح بينزل له ويركّز فيه، فالمستخدم يكتب على طول. وده اللي بيخلي ملخص الأخطاء مفيد فعلًا.

لو الهدف [[div]] عادي، الصفحة بتنزل له، بس [[document.activeElement]] مش بيبقى الـ div. المتصفح بيحرّك نقطة بداية الـ Tab بس.

**لو محتاج الـ focus يروح لعنصر عادي** (زي عنوان الصفحة): حط عليه [[tabindex="-1"]]. الرقم ده معناه «يقبل الـ focus من الكود واللينكات، بس مش من Tab».

**الغلطة الشائعة:** تكتب JavaScript يعمل [[scrollIntoView]] ثم [[focus()]] لكل لينك. اللينك بيعمل ده لوحده.

~~~text الناتج
الضغط على لينك #email:
document.activeElement = input#email   الـ URL = #email   الحقل نزل لجوه الشاشة: true

الضغط على لينك #box:
document.activeElement = body

بعد tabindex="-1" على الصندوق:
document.activeElement = div#box
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** زرارين «بيبعت…»: واحد [[disabled]] وواحد [[aria-disabled="true"]]. من الحقل اللي قبلهم دوس Tab، وبعدين دوس Enter على اللي وصلت له.`, done: R`الـ Tab عدّى الـ disabled ووقف على الـ aria-disabled، والضغط عليه شغّل الـ onclick عادي (اتعدّ مرتين في التجربة). يعني aria-disabled بيسيب الزرار في الكيبورد ويقول إنه مقفول، بس الكود لازم يتأكد بنفسه بـ flag زي [[sending]] في الدرس.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الإرسال</title>
</head>
<body>
<main>
<h1>تسجيل</h1>
<label for="n">الاسم</label>
<input id="n">
<button id="a" disabled onclick="count()">بيبعت…</button>
<button id="b" aria-disabled="true" onclick="count()">بيبعت…</button>
<p id="c">0</p>
</main>
<script>
  let clicks = 0;
  function count() { clicks++; document.querySelector('#c').textContent = clicks; }
$__lt/script>
</body>
</html>
~~~

**اللي طلع:**

| | [[disabled]] | [[aria-disabled="true"]] |
|---|---|---|
| Tab بيقف عليه | لأ | أيوه |
| قارئ الشاشة يعرف إنه مقفول | أيوه، لو وصله | أيوه |
| الضغط بيشغّل onclick | لأ | **أيوه** |

الـ ARIA مش بتغيّر سلوك العنصر. دي بتقول لقارئ الشاشة معلومة بس. فالزرار لسه زرار عادي، والكود بتاعك لازم يمنع الضغط بنفسه:

~~~js
let sending = false;
async function send() {
  if (sending) return;
  sending = true;
  // ...
}
~~~

**إمتى كل واحد:** أثناء إرسال بتاخد ثواني، [[aria-disabled]] أحسن، لأن [[disabled]] بيرمي الـ focus من الزرار، واللي بيستخدم الكيبورد بيضيع مكانه. أما زرار مش متاح أصلًا، فـ [[disabled]] أوضح.

**الغلطة الشائعة:** تكتب [[aria-disabled]] وتفتكر إن الضغط اتمنع.

~~~text الناتج
Tab من الحقل: وقف عند #b
Enter عليه + Space عليه: العداد = 2
- button "بيبعت…" [disabled]
- button "بيبعت…" [disabled]
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**محاكاة:** خلي السيرفر بطيء: بدل الـ fetch حط [[await new Promise((r) => setTimeout(r, 2000))]]، وغيّر كلمة الزرار لـ «بيبعت…» وقت الانتظار. اضغط ٥ مرات ورا بعض بسرعة.`, done: R`عداد في الكود بيقول إن الإرسال اتنفّذ مرة واحدة بس، والزرار رجع «سجّل» بعد ثانيتين، ولو رميت error جوه الـ Promise الزرار برضه رجع (بسبب [[finally]]).`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تسجيل</title>
</head>
<body>
<main>
<h1>تسجيل</h1>
<form id="f">
  <label for="n">الاسم</label>
  <input id="n" value="منى">
  <button id="send">سجّل</button>
</form>
<p>مرات الإرسال: <output id="count">0</output></p>
</main>
<script>
  const button = document.querySelector('#send');
  let sending = false;
  let count = 0;
  window.shouldFail = false;

  async function fakeServer() {
    await new Promise((r) => setTimeout(r, 2000));
    if (window.shouldFail) throw new Error('السيرفر وقع');
  }

  document.querySelector('#f').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    sending = true;
    button.textContent = 'بيبعت…';
    button.setAttribute('aria-disabled', 'true');
    try {
      count++;
      document.querySelector('#count').textContent = count;
      await fakeServer();
    } catch (err) {
      console.error(err.message);
    } finally {
      sending = false;
      button.textContent = 'سجّل';
      button.removeAttribute('aria-disabled');
    }
  });
$__lt/script>
</body>
</html>
~~~

**السطور اللي بتمنع الإرسال المكرر:**

- [[if (sending) return;]] أول سطر بعد [[preventDefault]]. الـ flag بيتغيّر قبل أي [[await]]، فالضغطة التانية بتلاقيه true.
- [[finally]]: بيتنفّذ سواء الطلب نجح أو فشل. من غيره، أول خطأ بيسيب الزرار مقفول للأبد.
- بنعالج الـ [[submit]] مش الـ [[click]]، عشان Enter في الحقل يتعامل نفس المعاملة.

**ليه مش كفاية نعمل** [[button.disabled = true]]**:** ده بيرمي الـ focus من الزرار، والـ Enter في الحقل ممكن يوصل قبل ما السطر يتنفّذ. الـ flag أضمن.

**الغلطة الشائعة:** تحط [[sending = false]] في آخر الـ try. لو الطلب وقع، السطر ده مش هيتنفّذ.

~~~text الناتج
٥ ضغطات ورا بعض:
مرات الإرسال = 1
كلمة الزرار أثناء الانتظار = بيبعت…
بعد ثانيتين = سجّل

مع رمي error جوه الـ Promise:
كلمة الزرار بعد الخطأ = سجّل
الضغط تاني اشتغل: مرات الإرسال = 3
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** فورم حجز لعيادة متخيلة بيفتح واتساب برسالة جاهزة: الاسم والميعاد والملاحظات في سطور، و [[window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener')]].`, done: R`الرسالة بتوصل كاملة بالسطور (الـ [[\n]] اتحوّلت [[%0A]])، واسم زي «سلمى & أحمد» بيوصل كامل. ومن غير [[encodeURIComponent]] الـ [[&]] بتقطع الرسالة: [[new URL('https://wa.me/?text=سلمى & أحمد').searchParams.get('text')]] رجّع [[سلمى ]] بس.`, sol: R`~~~live 390 390
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>احجز</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  form { display: grid; gap: 8px; max-width: 340px; }
  input, textarea { padding: 10px; font: inherit; }
</style>
</head>
<body>
<main>
<h1>احجز عند عيادة الشفاء</h1>
<form id="f">
  <label for="n">الاسم</label>
  <input id="n" name="name" required autocomplete="name">
  <label for="d">الميعاد</label>
  <input id="d" name="when" type="datetime-local" required>
  <label for="m">ملاحظات</label>
  <textarea id="m" name="notes"></textarea>
  <button>افتح واتساب</button>
</form>
</main>
<script>
  document.querySelector('#f').addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const msg = [
      'حجز جديد',
      'الاسم: ' + data.get('name'),
      'الميعاد: ' + data.get('when'),
      'ملاحظات: ' + (data.get('notes') || 'مفيش'),
    ].join('\n');
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
$__lt/script>
</body>
</html>
~~~

**السطور المهمة:**

- [[.join('\n')]]: بيحط سطر جديد بين كل جزء.
- [[encodeURIComponent]]: بيحوّل أي حرف ليه معنى في الـ URL لشكل آمن. السطر الجديد بقى [[%0A]]، و [[&]] بقت [[%26]].
- [[data.get('notes') || 'مفيش']]: لو الحقل فاضي، اكتب «مفيش».
- [[noopener]]: الصفحة الجديدة متقدرش توصل لصفحتك.

**ليه** [[encodeURIComponent]] **لازم:** الـ [[&]] في الـ URL معناها «اللي بعدي parameter جديد». فمن غيرها، اسم زي «سلمى & أحمد» بيقطع الرسالة عند الـ &، وباقيها بيتفهم كـ parameter تاني.

**الغلطة الشائعة:** تستخدم [[encodeURI]] بدل [[encodeURIComponent]]. الأولى بتسيب [[&]] زي ما هي، لأنها معمولة لـ URL كامل مش لقيمة جواه.

~~~text الناتج
الـ URL اللي اتفتح (أوله):
https://wa.me/?text=%D8%AD%D8%AC%D8%B2%20%D8%AC%D8%AF%D9%8A%D8…

فيه %0A بدل السطر الجديد: true
الرسالة اللي واتساب هيقراها:
حجز جديد
الاسم: سلمى & أحمد
الميعاد: 2026-07-01T10:30
ملاحظات: أول زيارة

من غير encodeURIComponent:
new URL('https://wa.me/?text=سلمى & أحمد').searchParams.get('text') = "سلمى "
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك عايز يشيل الملخص ويكتفي بالرسالة الحمرا تحت كل حقل. اكتبله في ٣ سطور إمتى الملخص بيفرق.`, done: R`الشرح فيه: الفورم الطويل اللي الغلط فيه تحت الشاشة، ومستخدم قارئ الشاشة اللي بيسمع العدد واللينكات مرة واحدة، والموبايل اللي الرسالة الحمرا فيه ممكن تبقى برّه الشاشة.`, sol: R`**الرد النموذجي لزميلك:**

~~~text الشرح
الرسالة تحت الحقل كفاية لو الفورم قصير والغلط قدامك. الملخص بيفرق في ٣ حالات:
١. فورم طويل والغلطة في حقل تحت الشاشة: من غير ملخص المستخدم بيدوس إرسال ومش شايف أي حاجة حصلت.
٢. قارئ الشاشة: بيسمع «فيه ٣ غلطات» والأسامي مرة واحدة، ويدخل على اللينك مباشرة بدل ما يدوّر حقل حقل.
٣. الموبايل: الشاشة صغيرة والكيبورد واكلة نصها، فالرسالة الحمرا غالبًا برّه الشاشة.
~~~

**الحل الصح الاتنين مع بعض:** الملخص بيقول إيه الغلط، والرسالة تحت كل حقل بتقول إزاي تصلّحه. والصفحة دي بتوضّح الحالة الأولى: الحقل فوق والزرار تحت:

~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فورم طويل</title>
<style>.gap { height: 1400px; }</style>
</head>
<body>
<main>
<h1>فورم طويل</h1>
<form novalidate>
  <label for="e">الإيميل</label>
  <input id="e" required>
  <p class="err" hidden>اكتب إيميلك</p>
  <div class="gap"></div>
  <button type="button" onclick="document.querySelector('.err').hidden = false">ابعت</button>
</form>
</main>
</body>
</html>
~~~

**الغلطة الشائعة:** تحط الملخص من غير ما تنقل الـ focus له. قارئ الشاشة مش هيعرف إنه ظهر، إلا لو عليه [[role="alert"]] أو الـ focus راحله.

~~~text الناتج
شاشة 360×640، نزلت لآخر الفورم ودست ابعت:
الرسالة الحمرا موقعها y = -823، يعني فوق الشاشة ومش باينة
هل ظهرت في الشاشة؟ لأ
وكل اللي المستخدم شايفه: زرار مفيش بعده أي تغيير
~~~` },
          ],
          title: "الفورم رفض: المستخدم يعرف الغلط فين، وميبعتش مرتين",
          desc: R`لما الإرسال يفشل، اعمل 3 حاجات: رسالة جنب كل حقل غلط ومربوطة بيه بـ [[aria-describedby]] ومعاها [[aria-invalid="true"]]، وملخص فوق الفورم فيه لينك لكل حقل غلط (مهم في الفورمات الطويلة)، وحط الـ focus على أول حقل غلط عشان قارئ الشاشة يقول اسمه والغلط بتاعه على طول.

ولما الإرسال يبدأ فعلًا، امنع الضغطة التانية: flag في الكود، والزرار يبقى [[aria-disabled]] لحد ما الرد يرجع.

الـ HTML المتوقع: كل حقل ليه [[id]] و [[aria-describedby="<id>-err"]] وبعده [[<p id="<id>-err">]]، وفوق الفورم [[<div id="summary" hidden>]] فيه [[<h2>]] و [[<ul>]].`,
          example: R`const form = document.querySelector('#signup');
const summary = document.querySelector('#summary');
const submitBtn = form.querySelector('[type=submit]');
let sending = false;
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (sending) return;
  const fields = [...form.querySelectorAll('input, select, textarea')];
  const bad = fields.filter((el) => !el.checkValidity());
  for (const el of fields) {
    el.setAttribute('aria-invalid', String(!el.validity.valid));
    document.getElementById(el.id + '-err').textContent = el.validationMessage;
  }
  summary.hidden = bad.length === 0;
  summary.querySelector('h2').textContent = $__btفيه $__{bad.length} حاجات محتاجة تتصلح$__bt;
  summary.querySelector('ul').innerHTML = bad.map((el) => $__bt<li><a href="#$__{el.id}">$__{el.labels[0].textContent}</a></li>$__bt).join('');
  if (bad.length) return bad[0].focus();
  sending = true;
  submitBtn.setAttribute('aria-disabled', 'true');
  try {
    await fetch(form.action, { method: 'POST', body: new FormData(form) });
  } finally {
    sending = false;
    submitBtn.removeAttribute('aria-disabled');
  }
});`,
          try: R`اعمل فورم فيه الاسم والإيميل (required) بالـ HTML اللي في الشرح، وحط [[novalidate]] على الفورم وشغّل السكربت. دوس سجّل والحقول فاضية: الـ focus راح فين؟ الملخص فيه كام لينك؟ وبعدين املاهم صح، ودوس سجّل مرتين ورا بعض بسرعة وبص في Network › Fetch/XHR: كام request اتبعت؟`,
          flag: "script",
          deep: {
            why: R`لو الفورم رفض من غير ما يقول ليه، أو الرسالة ظهرت فوق والمستخدم تحت، أو قارئ الشاشة فضل ساكت، المستخدم بيمشي. والضغطة المزدوجة على «ادفع» أو «اطلب» بتعمل طلبين ودفع مرتين، ودي من أشهر مشاكل المتاجر.`,
            how: R`[[aria-describedby]] بيخلي قارئ الشاشة يقرا الرسالة بعد اسم الحقل ونوعه: «الإيميل، edit، invalid entry، اكتب الإيميل». و [[aria-invalid]] هو اللي بيقول «invalid». فلما الـ focus يروح لأول حقل غلط، المستخدم بيسمع كل اللي محتاجه في جملة واحدة.

الملخص: اللينكات [[href="#email"]] بتنقل الـ focus للحقل نفسه لما تتضغط. في فورم قصير (2 أو 3 حقول) ممكن تستغنى عن الملخص وتكتفي بالـ focus على أول حقل. في فورم طويل (زي GOV.UK) بيحطوا الـ focus على الملخص نفسه ([[tabindex="-1"]]) عشان المستخدم يعرف العدد الأول.

الـ [[validationMessage]] بيبقى فاضي لما الحقل سليم، فنفس السطر بيمسح الرسالة القديمة. ورسايل المتصفح بلغته، ولو عايز رسايلك انت استخدم [[setCustomValidity]] (الدرس اللي فات).

ليه [[aria-disabled]] مش [[disabled]]؟ [[disabled]] بيشيل الزرار من الـ Tab، فلو الـ focus كان عليه بيضيع لأول الصفحة. [[aria-disabled]] بيقول لقارئ الشاشة إنه مقفول والـ focus بيفضل مكانه، والـ flag [[sending]] هو اللي بيمنع فعلًا. وفي React 19 فيه [[useFormStatus]] بيدّيك [[pending]] جوه الفورم، وفي السيرفر الحماية الحقيقية idempotency key (نفس المفتاح مرتين = طلب واحد).`,
            when: R`أي فورم فيه أكتر من حقل، وخصوصًا الدفع والتسجيل. ومنع الضغطة المزدوجة في أي زرار بيعمل حاجة مش بتتعاد (طلب، دفع، إرسال رسالة).`,
            mistakes: R`رسالة واحدة عامة «فيه أخطاء» من غير ما تقول فين. الأخطاء بالأحمر بس (اللي عنده عمى ألوان مش هيشوفها). رسالة مش مربوطة بالحقل فقارئ الشاشة ميقولهاش. الـ focus يفضل على الزرار. [[disabled]] على الزرار وقت الإرسال فالـ focus يضيع. تنسى ترجّع الزرار لو الطلب فشل فالمستخدم يفضل محبوس. و [[innerHTML]] بكلام جاي من المستخدم (XSS)، هنا الـ labels بتاعتنا فمفيش مشكلة، بس لو فيه أي قيمة من المستخدم استخدم [[textContent]].`
          },
          teach: R`## الفكرة في سطرين

الكود ده بيستلم حدث الإرسال بنفسه: يفحص كل حقل، ويكتب رسالة تحت كل حقل غلط، ويعمل ملخص فوقه، ويحط الـ focus على أول غلط. ولو كله سليم يبعت بـ [[fetch]] ويمنع الضغطة التانية. جرّبته في Chrome (headless) على الـ HTML اللي في الحل (الاسم والإيميل required و [[novalidate]] على الفورم)، والسيرفر المحلي بيتأخر ثانية قبل ما يرد عشان أقدر أدوس تاني والطلب لسه شغال.

---

## ١. التجهيز

~~~text app.js
const form = document.querySelector('#signup');
const summary = document.querySelector('#summary');
const submitBtn = form.querySelector('[type=submit]');
let sending = false;
~~~

- [[[type=submit]]]: selector بالـ attribute: العنصر اللي [[type]] بتاعه [[submit]]. و [[form.querySelector]] بيدوّر جوه الفورم بس.
- [[let]]: متغير هيتغيّر (عكس [[const]]). [[sending]] اسمه flag: true أو false بيقول «فيه إرسال شغال دلوقتي».

---

## ٢. أول الـ listener

~~~text app.js
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (sending) return;
~~~

- [[async]]: الدالة جواها [[await]] (هنستنى الـ fetch).
- [[e.preventDefault()]]: امنع الإرسال العادي (اللي بيعمل reload)، إحنا اللي هنبعت.
- [[if (sending) return;]]: لو فيه طلب لسه مخلصش، اخرج من غير ما تعمل حاجة.

---

## ٣. مين الغلط؟

~~~text app.js
const fields = [...form.querySelectorAll('input, select, textarea')];
const bad = fields.filter((el) => !el.checkValidity());
~~~

- [[querySelectorAll('input, select, textarea')]]: الفاصلة في الـ selector معناها «أو». بيرجّع NodeList.
- [[[...]]] حوالين الـ NodeList: الـ [[...]] (spread) بيفرده جوه array جديدة، عشان يبقى عندنا [[filter]].
- [[filter]]: بيرجّع array فيها العناصر اللي الشرط بتاعها true بس. والشرط [[!el.checkValidity()]] يعني «الحقل مش سليم».

---

## ٤. علامة ورسالة على كل حقل

~~~text app.js
for (const el of fields) {
  el.setAttribute('aria-invalid', String(!el.validity.valid));
  document.getElementById(el.id + '-err').textContent = el.validationMessage;
}
~~~

- [[for (const el of fields)]]: لف على كل حقل، واسمه جوه اللفة [[el]].
- [[String(!el.validity.valid)]]: عكس [[valid]] ومحوّل لنص: [[true]] أو [[false]]. و [[setAttribute]] بيحطه على العنصر.
- [[el.id + '-err']]: لو الـ id [[email]] يبقى [[email-err]]، وده الـ [[<p>]] اللي تحت الحقل.
- [[textContent]] = الرسالة. والحقل السليم رسالته [[""]]، فنفس السطر بيمسح الرسالة القديمة.

---

## ٥. الملخص

~~~text app.js
summary.hidden = bad.length === 0;
summary.querySelector('h2').textContent = $__btفيه $__{bad.length} حاجات محتاجة تتصلح$__bt;
summary.querySelector('ul').innerHTML = bad.map((el) => $__bt<li><a href="#$__{el.id}">$__{el.labels[0].textContent}</a></li>$__bt).join('');
~~~

- [[hidden]]: لو مفيش غلط (الطول 0) خبّي الملخص.
- الـ backticks حوالين النص اسمها template literal، و [[$__{...}]] جواها بيحط قيمة.
- [[bad.map(...)]]: بيحوّل كل حقل غلط لسطر [[<li>]] فيه لينك [[#id]]، والاسم من [[el.labels[0].textContent]] (أول label مربوط بالحقل).
- [[.join('')]]: يلزق السطور في string واحد من غير فاصل.

---

## ٦. الـ focus، وبعدين الإرسال

~~~text app.js
if (bad.length) return bad[0].focus();
sending = true;
submitBtn.setAttribute('aria-disabled', 'true');
try {
  await fetch(form.action, { method: 'POST', body: new FormData(form) });
} finally {
  sending = false;
  submitBtn.removeAttribute('aria-disabled');
}
~~~

- لو فيه غلط: الـ focus على أول واحد ([[bad[0]]]) واخرج.
- [[sending = true]] **قبل** الـ [[await]]: ده اللي بيقفل الباب على الضغطة التانية.
- [[try]] و [[finally]]: اللي في [[finally]] بيتنفّذ دايمًا، سواء الطلب نجح أو رمى error، فالزرار مبيفضلش مقفول للأبد.
- [[fetch(form.action, ...)]]: يبعت لنفس العنوان اللي في [[action]]، بـ [[POST]]، والجسم [[new FormData(form)]].

---

## ٧. اللي اتقاس

### دوست «سجّل» والحقلين فاضيين

~~~text الناتج
الـ focus على:      name
الملخص ظاهر:        نعم
العنوان:            فيه 2 حاجات محتاجة تتصلح
الـ ul:             <li><a href="#name">الاسم</a></li><li><a href="#email">الإيميل</a></li>
name:  aria-invalid=true   الرسالة: Please fill out this field.
email: aria-invalid=true   الرسالة: Please fill out this field.
~~~

وفي شجرة الـ accessibility كل حقل بقى كده:

~~~text الناتج
textbox "الإيميل"  invalid=true  description: Please fill out this field.
~~~

الـ description جاية من [[aria-describedby="email-err"]] اللي في الـ HTML، فقارئ الشاشة بيقول الاسم وإنه غلط والرسالة مع بعض. وضغطت على لينك «الإيميل» في الملخص: الـ hash بقى [[#email]] والـ focus راح للحقل نفسه.

### ملّيتهم صح ودوست دبل كليك

~~~text الناتج
حدث submit:   مرتين (بينهم 1 ملّي ثانية)
POST للسيرفر: واحد بس
~~~

الضغطة التانية لقت [[sending]] بـ [[true]] فرجعت. ونفس النتيجة مع Enter مرتين ورا بعض في حقل الإيميل. وفي الثانية اللي الطلب شغال فيها: [[aria-disabled="true"]] على الزرار، وبعد ما الرد رجع اتشال.

---

## الخلاصة

| الخطوة | السطر |
|---|---|
| امنع الإرسال العادي | [[e.preventDefault()]] |
| امنع الضغطة التانية | [[if (sending) return]] و [[sending = true]] قبل الـ await |
| مين الغلط | [[filter(el => !el.checkValidity())]] |
| علّم كل حقل | [[aria-invalid]] ورسالة في [[<p id="...-err">]] |
| ملخص بلينكات | [[href="#id"]] |
| الـ focus | [[bad[0].focus()]] |
| رجّع الزرار مهما حصل | [[finally]] |`,
          lines: [
            "الفورم (عليه novalidate في الـ HTML).",
            "صندوق الملخص فوق الفورم.",
            R`زرار الإرسال: [[form.querySelector('[type=submit]')]] بيمسك الزرار اللي بيبعت الفورم، عشان نقفله وقت الإرسال.`,
            "flag: بنبعت دلوقتي ولا لأ.",
            R`لما الفورم تتبعت: الـ function [[async]] عشان نقدر نستنى الـ fetch جواها بـ [[await]].`,
            "إحنا اللي هنبعت بـ fetch، فامنع الإرسال العادي.",
            "لو فيه طلب لسه مخلصش، تجاهل الضغطة دي.",
            R`كل الحقول (من غير الأزرار، لأن الزرار كمان ليه [[checkValidity]]).`,
            R`الحقول الغلط بس: [[filter]] بيسيب الحقل اللي [[checkValidity()]] بيرجّعه false.`,
            R`نلف على كل الحقول (السليم والغلط)، عشان السليم كمان لازم رسالته القديمة تتمسح.`,
            R`[[aria-invalid]] بـ true أو false حسب حالته.`,
            "رسالته تحته، وبتتمسح لوحدها لو بقى سليم.",
            "قفلة.",
            "الملخص يظهر لو فيه غلط.",
            R`عنوان الملخص فيه عدد الأخطاء، عشان أول حاجة قارئ الشاشة يقولها لما يوصل للملخص «فيه 2 حاجات محتاجة تتصلح».`,
            "لينك لكل حقل غلط باسمه من الـ label.",
            "لو فيه غلط: الـ focus على أول حقل غلط ووقف هنا.",
            "كله سليم: علّم إننا بنبعت.",
            "الزرار يبان مقفول ويفضل ماسك الـ focus.",
            R`[[try]] عشان لو الطلب فشل (النت قطع مثلًا) الكود اللي في [[finally]] يشتغل برضه.`,
            R`الطلب نفسه: [[fetch]] لعنوان الـ [[action]] بـ POST، و [[new FormData(form)]] بيجمع كل حقل ليه name.`,
            "...ومهما حصل (نجح أو فشل)...",
            R`...افتح الإرسال تاني: [[sending = false]] عشان الضغطة الجاية تتقبل.`,
            R`...ورجّع الزرار: شيل [[aria-disabled]] فقارئ الشاشة مبقاش يقول إنه مقفول.`,
            "قفلة الـ finally.",
            "قفلة الـ listener."
          ],
          sol: R`أول submit والحقول فاضية: الـ focus بيروح لحقل الاسم (أول حقل غلط)، وقارئ الشاشة بيقول اسمه و invalid والرسالة. الملخص بيظهر وفيه لينكين (الاسم والإيميل) والعنوان «فيه 2 حاجات محتاجة تتصلح». وكل حقل عليه [[aria-invalid="true"]] وتحته رسالة المتصفح.

بعد ما تملاهم صح وتدوس مرتين بسرعة: request واحد بس في Network، لأن الضغطة التانية لقت [[sending]] بـ true ورجعت. ولو لقيت اتنين يبقى الـ flag اتحط بعد الـ await مش قبله.

لو الـ focus مراحش للحقل: اتأكد إن الـ id في الـ HTML زي اللي في [[aria-describedby]]، وإن الـ [[<p>]] بتاع الغلط موجود (لو مش موجود [[getElementById]] بيرجع null والسكربت يقع).`,
          solCode: R`<div id="summary" hidden>
  <h2></h2>
  <ul></ul>
</div>
<form id="signup" action="/api/signup" novalidate>
  <label for="name">الاسم</label>
  <input id="name" name="name" required aria-describedby="name-err">
  <p id="name-err"></p>
  <label for="email">الإيميل</label>
  <input id="email" name="email" type="email" required aria-describedby="email-err">
  <p id="email-err"></p>
  <button type="submit">سجّل</button>
</form>`
        }
      ]
    }
]);
