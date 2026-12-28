// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الوحدات والمتغيرات",
      pre: [
        { to: "css/box model", why: R`الـ padding والـ margin اللي هتكتبهم بـ rem و clamp()` },
        { to: "css/cascade", why: R`المتغير بيتورث زي أي خاصية` },
      ],
      projects: [
        { lvl: "صغير",
          dir: "type-scale",
          t: R`مقياس خطوط بيكبر مع الشاشة`,
          site: 1,
          pic: "type-scale",
          what: R`«بُن الصباح» (محمصة متخيلة) بتعمل دليل لهويتها، ورقة ورقة. ودي ورقة الخط: ست سطور مكتوبة على كيس بن، وقدام كل سطر مقاسه. الكيس والألوان والمسطرة اللي فوق جاهزين، بس **كل عنوان لسه بالمقاس اللي المتصفح اختاره**. المقاسات شغلك:
• في [[css/type.css]]: ست متغيرات على [[:root]]، من [[--step-0]] (أصغر سطر) لحد [[--step-5]] (اسم البن). كل واحد [[clamp()]] جواها جزء [[rem]] وجزء [[vw]]، أصغر قيمة ليه عند شاشة 320 وأكبر قيمة عند 1440.
• وزّعهم: [[h1]] ياخد [[--step-5]]، و [[h2]] و [[h3]] و [[h4]] اللي بعده بالترتيب، و [[.body]] ياخد [[--step-1]]، و [[.small]] ياخد [[--step-0]].
• في [[js/sizes.js]]: كل [[<output data-for="...">]] يتكتب فيه حجم السطر بتاعه دلوقتي بالبكسل (بـ [[getComputedStyle]])، ويتحدّث مع [[resize]]. و [[#vw]] فوق يتكتب فيه عرض الشاشة.
من دروس «rem و em» و «clamp()» و «CSS variables».`,
          tree: R`type-scale/ | فولدر الورقة
  index.html | الكيس بسطوره الستة، وتحته نفس المقاسات في صفحة. جاهزة
  css/ | ملفات الشكل، وهنا ملفين | مقاسات الخط لوحدها في ملف، لأنها هي اللي كل صفحة في الموقع هتاخدها. انسخ [[type.css]] لأي مشروع تاني وهيشتغل من غير الكيس
    page.css | الألوان والكيس والأماكن. جاهز ومتلمسهوش
    type.css | الست مقاسات ومين بياخد إيه. انت اللي بتعمله
  js/ | الكود اللي بيشتغل في المتصفح
    sizes.js | بيكتب جنب كل سطر حجمه دلوقتي. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    logo.svg | لوجو المحمصة
    ruler.svg | مسطرة 2000 بكسل | مرسومة بمقاسها الحقيقي: كل علامة صغيرة 10 بكسل على الشاشة
    bags.svg | الأكياس التلاتة`,
          ready: R`الفولدر فيه كل حاجة ما عدا ملفين: [[css/type.css]] و [[js/sizes.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: ورقة الخط</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/type.css">
<script src="js/sizes.js" defer></script>
</head>
<body>
<header class="top">
  <p class="brand"><img src="images/logo.svg" alt="" width="44" height="44">بُن الصباح</p>
  <p class="sheet">دليل الهوية: ورقة الخط</p>
</header>

<main>
  <p class="ruler">عرض الشاشة دلوقتي: <output id="vw">؟</output> بكسل</p>
  <div class="bag">
    <div class="level" style="--s: var(--step-5)"><h1>بُن يمني محمّص</h1><p class="size"><b>--step-5</b> <output data-for="h1"></output></p></div>
    <div class="level" style="--s: var(--step-4)"><h2>من مزارع الجبل</h2><p class="size"><b>--step-4</b> <output data-for="h2"></output></p></div>
    <div class="level" style="--s: var(--step-3)"><h3>ربع كيلو، حبوب كاملة</h3><p class="size"><b>--step-3</b> <output data-for="h3"></output></p></div>
    <div class="level" style="--s: var(--step-2)"><h4>طعمه شوكولاتة وتين</h4><p class="size"><b>--step-2</b> <output data-for="h4"></output></p></div>
    <div class="level" style="--s: var(--step-1)"><p class="body">بنحمّصه كل يوم الفجر على نار هادية، ونقفل الكيس وهو لسه دافي.</p><p class="size"><b>--step-1</b> <output data-for=".body"></output></p></div>
    <div class="level" style="--s: var(--step-0)"><p class="small">كود ٤٤٧١. يتحفظ في مكان ناشف، ويخلص خلال شهرين من الفتح.</p><p class="size"><b>--step-0</b> <output data-for=".small"></output></p></div>
  </div>

  <section class="use">
    <img src="images/bags.svg" alt="تلات أكياس بن من بُن الصباح والشمس طالعة وراهم" width="640" height="520">
    <div class="use-text">
      <h2>نفس المقاسات على الموقع</h2>
      <h3>الكيس والصفحة بنفس الصوت</h3>
      <p class="body">العنوان اللي على الكيس هو العنوان اللي فوق صفحة المنتج، والسطر الصغير اللي تحته هو نفس السطر الصغير. ست مقاسات بس، وأي حاجة جديدة بنكتبها بتاخد واحد منهم.</p>
      <h4>لو احتاجت مقاس سابع</h4>
      <p class="body">غالبًا انت محتاج وزن أتقل أو لون تاني، مش حجم جديد.</p>
      <p class="small">الورقة دي للي بيصمّم، واللي بيكتب الـ CSS، واللي بيطبع الكيس.</p>
    </div>
  </section>
</main>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، متلمسهوش: الألوان، والكيس، والمسطرة، ومكان كل حاجة.
   مقاسات الخط مش هنا: دي شغلك في css/type.css. */
:root { --plum: #3c1f33; --apricot: #f08a4b; --sun: #ffcf5c; --rose: #b23a34; --cream: #fff3e6 }
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: var(--apricot); color: var(--plum); font-family: "Segoe UI", system-ui, Tahoma, sans-serif; line-height: 1.6 }
h1, h2, h3, h4, p { margin: 0 }
h1, h2, h3 { font-family: "Times New Roman", "Noto Naskh Arabic", serif; line-height: 1.25 }
img { display: block; max-width: 100%; height: auto }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; padding: 12px max(18px, (100% - 1120px) / 2); background: var(--plum); color: #fff }
.brand { display: flex; align-items: center; gap: 12px; font: 700 27px/1.4 "Times New Roman", "Noto Naskh Arabic", serif }
.sheet { color: var(--sun) }

/* المسطرة: كل علامة بـ 10 بكسل حقيقي من شمال الشاشة، فرقم آخر علامة = عرض الشاشة */
.ruler { padding: 42px 18px 6px; background: var(--sun) url("../images/ruler.svg") left top no-repeat; font-weight: 700; text-align: center }
.ruler output { font: 700 1.25em Consolas, monospace }

/* الكيس: كل سطر فيه الكلام، وقدامه المقاس بتاعه */
.bag { position: relative; max-width: 1120px; margin: 0 auto; padding-block: 118px 34px }
.bag::before { content: ""; position: absolute; inset: 0 0 0 auto; width: 70%; background: linear-gradient(var(--plum) 58px, var(--sun) 58px 64px, var(--plum) 64px 86px, transparent 86px), linear-gradient(to right, #efd5c0 26px, var(--cream) 26px) }
.level { position: relative; display: grid; grid-template-columns: 70% 1fr; align-items: center; padding-block: 12px; border-bottom: 2px dashed rgb(60 31 51 / 0.35) }
.level:last-child { border: 0 }
.level > :first-child { padding-inline: 44px 48px }
.size { display: flex; flex-wrap: wrap; align-items: center; gap: 0 10px; padding-inline: 20px 0; font-family: Consolas, monospace; font-size: 15px; direction: ltr }
/* العمود الغامق ده طوله = حجم الخط بالظبط */
.size::before { content: ""; width: 12px; height: var(--s, 16px); background: var(--plum); border-block: 3px solid var(--sun) }
.size output { font-size: 21px; font-weight: 700 }

.use { display: grid; grid-template-columns: 1fr 1fr; background: var(--cream) }
.use img { width: 100%; height: 100%; object-fit: cover }
.use-text { display: grid; gap: 14px; align-content: center; max-width: 560px; padding: 56px 48px }
.use-text h3 { color: var(--rose) }
.use-text h4 { margin-top: 10px }

@media (max-width: 760px) {
  .bag::before { width: 74% }
  .level { grid-template-columns: 74% 1fr }
  .level > :first-child { padding-inline: 18px 38px }
  .size { padding-inline: 10px 0; font-size: 12px }
  .size output { font-size: 15px }
  .use { grid-template-columns: 1fr }
  .use-text { padding: 32px 18px 44px }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
~~~

~~~svg images/ruler.svg
<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="36" viewBox="0 0 2000 36">
  <defs><pattern id="t" width="100" height="36" patternUnits="userSpaceOnUse"><path d="M10 0v8M20 0v8M30 0v8M40 0v8M50 0v14M60 0v8M70 0v8M80 0v8M90 0v8M99 0v36" stroke="#3c1f33" stroke-width="1.5"/></pattern></defs>
  <rect width="2000" height="36" fill="#ffcf5c"/><rect width="2000" height="36" fill="url(#t)"/>
  <g fill="#3c1f33" font-family="Consolas,monospace" font-size="14" font-weight="700"><text x="96" y="30" text-anchor="end">100</text><text x="196" y="30" text-anchor="end">200</text><text x="296" y="30" text-anchor="end">300</text><text x="396" y="30" text-anchor="end">400</text><text x="496" y="30" text-anchor="end">500</text><text x="596" y="30" text-anchor="end">600</text><text x="696" y="30" text-anchor="end">700</text><text x="796" y="30" text-anchor="end">800</text><text x="896" y="30" text-anchor="end">900</text><text x="996" y="30" text-anchor="end">1000</text><text x="1096" y="30" text-anchor="end">1100</text><text x="1196" y="30" text-anchor="end">1200</text><text x="1296" y="30" text-anchor="end">1300</text><text x="1396" y="30" text-anchor="end">1400</text><text x="1496" y="30" text-anchor="end">1500</text><text x="1596" y="30" text-anchor="end">1600</text><text x="1696" y="30" text-anchor="end">1700</text><text x="1796" y="30" text-anchor="end">1800</text><text x="1896" y="30" text-anchor="end">1900</text><text x="1996" y="30" text-anchor="end">2000</text></g>
</svg>
~~~

~~~svg images/bags.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 520" width="640" height="520">
  <rect width="640" height="520" fill="#f08a4b"/>
  <circle cx="320" cy="330" r="210" fill="#ffcf5c"/>
  <path d="M0 400q160-60 320-20t320-10v150H0z" fill="#d9574f"/><path d="M0 456q200-40 640-6v70H0z" fill="#3c1f33"/>
  <g>
    <path d="M96 176h150l12 290q-88 16-176 0z" fill="#b23a34"/><path d="M96 134h150v52H96z" fill="#7c2433"/><path d="M96 150h150" stroke="#ffcf5c" stroke-width="5"/>
    <circle cx="170" cy="312" r="46" fill="#ffcf5c"/><path d="M124 316h92a46 46 0 0 1-92 0z" fill="#3c1f33"/><path d="M130 392h80M146 410h48" stroke="#fff3e6" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g>
    <path d="M394 176h150l14 290q-88 16-176 0z" fill="#5b3350"/><path d="M394 134h150v52H394z" fill="#3c1f33"/><path d="M394 150h150" stroke="#ffcf5c" stroke-width="5"/>
    <circle cx="470" cy="312" r="46" fill="#f08a4b"/><path d="M424 316h92a46 46 0 0 1-92 0z" fill="#fff3e6"/><path d="M430 392h80M446 410h48" stroke="#ffcf5c" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g>
    <path d="M222 130h196l18 352q-116 20-232 0z" fill="#fff3e6"/><path d="M392 130h26l18 352-32 5z" fill="#efd5c0"/><path d="M222 78h196v62H222z" fill="#3c1f33"/><path d="M222 98h196" stroke="#ffcf5c" stroke-width="6"/>
    <circle cx="312" cy="292" r="62" fill="#ffcf5c"/><path d="M250 298h124a62 62 0 0 1-124 0z" fill="#f08a4b"/><path d="M254 314h116M264 330h96" stroke="#fff3e6" stroke-width="6"/>
    <path d="M250 184h124M272 206h80" stroke="#3c1f33" stroke-width="10" stroke-linecap="round"/><path d="M244 390h136M266 412h92" stroke="#d9574f" stroke-width="8" stroke-linecap="round"/>
  </g>
  <g fill="#7b3b2a" stroke="#3c1f33" stroke-width="4"><ellipse cx="196" cy="488" rx="21" ry="14" transform="rotate(-24 196 488)"/><ellipse cx="462" cy="492" rx="21" ry="14" transform="rotate(28 462 492)"/><ellipse cx="506" cy="484" rx="21" ry="14" transform="rotate(-14 506 484)"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[type-scale.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[type-scale]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd type-scale
ni css/type.css, js/sizes.js
code .
~~~

~~~bash
cd type-scale
touch css/type.css js/sizes.js
code .
~~~

**٣. افتح الصفحة قبل ما تكتب حاجة.** دبل كليك على [[index.html]]، وصغّر الشباك وكبّره وبص على المسطرة: العرض بيتغيّر، والكلام على الكيس واقف على مقاسه.

**٤. ابدأ بمتغير واحد.** اكتب [[--step-5]] وادّيه للـ [[h1]]، واحفظ، ودوس [[Ctrl+R]]، وغيّر عرض الشباك. لما يشتغل اعمل الخمسة الباقيين.

**٥. وبعدها [[js/sizes.js]].** الأرقام هتظهر على الشمال، والعمود الغامق جنب كل رقم طوله = حجم الخط.`,
          done: R`على 375 و 768 و 1440 الأرقام بتتغيّر ومحدش فيهم نزل تحت حده الأدنى ولا عدّى الأقصى، ولما تكبّر خط المتصفح لـ Large كل المستويات بتكبر، والـ zoom لـ 200% بيكبّرهم كلهم. ورقم «عرض الشاشة» = آخر علامة باينة على المسطرة.`,
          sol: R`~~~css css/type.css
/* كل متغير فيه تلات قيم: أصغر مقاس، والمقاس المتحرك، وأكبر مقاس.
   في المتحرك: جزء rem بيمشي مع إعداد الخط والـ zoom، وجزء vw بيمشي مع عرض الشاشة.
   الأصغر عند شاشة 320، والأكبر عند 1440 */
:root {
  --step-0: clamp(0.875rem, 0.857rem + 0.089vw, 0.938rem);  /* 14   -> 15 */
  --step-1: clamp(1.05rem, 0.993rem + 0.285vw, 1.25rem);    /* 16.8 -> 20 */
  --step-2: clamp(1.26rem, 1.144rem + 0.58vw, 1.666rem);    /* 20.2 -> 26.7 */
  --step-3: clamp(1.512rem, 1.31rem + 1.012vw, 2.221rem);   /* 24.2 -> 35.5 */
  --step-4: clamp(1.814rem, 1.487rem + 1.637vw, 2.96rem);   /* 29   -> 47.4 */
  --step-5: clamp(2.177rem, 1.672rem + 2.526vw, 3.946rem);  /* 34.8 -> 63.1 */
}

h1 { font-size: var(--step-5); }
h2 { font-size: var(--step-4); }
h3 { font-size: var(--step-3); }
h4 { font-size: var(--step-2); }
.body { font-size: var(--step-1); }
.small { font-size: var(--step-0); }
~~~

~~~js js/sizes.js
// جنب كل سطر: حجمه الحالي بالبكسل، وبيتحدّث كل ما الشباك يتغيّر
const outs = document.querySelectorAll('output[data-for]');

function show() {
  document.getElementById('vw').textContent = innerWidth;
  for (const o of outs) {
    const px = parseFloat(getComputedStyle(document.querySelector(o.dataset.for)).fontSize);
    o.textContent = px.toFixed(1) + 'px';
  }
}

addEventListener('resize', show);
show();
~~~

~~~view 760 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: ورقة الخط</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/type.css">
<script src="js/sizes.js" defer></script>
</head>
<body>
<header class="top">
  <p class="brand"><img src="images/logo.svg" alt="" width="44" height="44">بُن الصباح</p>
  <p class="sheet">دليل الهوية: ورقة الخط</p>
</header>

<main>
  <p class="ruler">عرض الشاشة دلوقتي: <output id="vw">؟</output> بكسل</p>
  <div class="bag">
    <div class="level" style="--s: var(--step-5)"><h1>بُن يمني محمّص</h1><p class="size"><b>--step-5</b> <output data-for="h1"></output></p></div>
    <div class="level" style="--s: var(--step-4)"><h2>من مزارع الجبل</h2><p class="size"><b>--step-4</b> <output data-for="h2"></output></p></div>
    <div class="level" style="--s: var(--step-3)"><h3>ربع كيلو، حبوب كاملة</h3><p class="size"><b>--step-3</b> <output data-for="h3"></output></p></div>
    <div class="level" style="--s: var(--step-2)"><h4>طعمه شوكولاتة وتين</h4><p class="size"><b>--step-2</b> <output data-for="h4"></output></p></div>
    <div class="level" style="--s: var(--step-1)"><p class="body">بنحمّصه كل يوم الفجر على نار هادية، ونقفل الكيس وهو لسه دافي.</p><p class="size"><b>--step-1</b> <output data-for=".body"></output></p></div>
    <div class="level" style="--s: var(--step-0)"><p class="small">كود ٤٤٧١. يتحفظ في مكان ناشف، ويخلص خلال شهرين من الفتح.</p><p class="size"><b>--step-0</b> <output data-for=".small"></output></p></div>
  </div>

  <section class="use">
    <img src="images/bags.svg" alt="تلات أكياس بن من بُن الصباح والشمس طالعة وراهم" width="640" height="520">
    <div class="use-text">
      <h2>نفس المقاسات على الموقع</h2>
      <h3>الكيس والصفحة بنفس الصوت</h3>
      <p class="body">العنوان اللي على الكيس هو العنوان اللي فوق صفحة المنتج، والسطر الصغير اللي تحته هو نفس السطر الصغير. ست مقاسات بس، وأي حاجة جديدة بنكتبها بتاخد واحد منهم.</p>
      <h4>لو احتاجت مقاس سابع</h4>
      <p class="body">غالبًا انت محتاج وزن أتقل أو لون تاني، مش حجم جديد.</p>
      <p class="small">الورقة دي للي بيصمّم، واللي بيكتب الـ CSS، واللي بيطبع الكيس.</p>
    </div>
  </section>
</main>
</body>
</html>
~~~

**هتشوف إيه:**

- كيس بن كبير، عليه ست سطور كل واحد أصغر من اللي فوقه، وقدام كل سطر اسم المتغير وحجمه بالبكسل.
- عمود غامق جنب كل رقم، طوله بيكبر ويصغر مع الخط.
- صغّر الشباك: «بُن يمني محمّص» بيصغر كتير، والسطر الصغير تقريبًا ثابت.
- قسم «نفس المقاسات على الموقع» اتظبط لوحده: عناوينه [[h2]] و [[h3]] و [[h4]] وكلامه [[.body]]، فأخد نفس المتغيرات.

**[[clamp(أقل, المفضّل, أكتر)]]:** المتصفح بيحسب القيمة اللي في النص. لو طلعت أقل من الأولى بياخد الأولى، ولو أكتر من التالتة بياخد التالتة.

**القيمة اللي في النص فيها جزئين:**

- [[vw]] = 1% من عرض الشاشة، وده اللي بيخلّي الخط يكبر مع الشاشة.
- [[rem]] = خط المتصفح الأساسي (16px لو محدش غيّره)، وده اللي بيخلّي الخط يكبر لو القارئ كبّر خط المتصفح أو عمل zoom.

**ليه مش [[4vw]] لوحدها:** جرّبتها على [[h1]]. على شباك 1440 الخط [[57.6px]]، ومع zoom لـ 200% الـ CSS بيشوف الشباك 720 بس، فالخط بقى [[28.8px]] ومتكبّر مرتين = 57.6 تاني. يعني القارئ كبّر الصفحة والعنوان متحركش. و WCAG بتطلب إن الكلام يكبر لحد 200%.

**الأرقام اتحسبت إزاي ([[--step-1]] مثال):** عايز 16.8px على شاشة 320 و 20px على 1440. الفرق 3.2px على 1120px عرض، يعني 0.00285 بكسل لكل بكسل عرض = [[0.285vw]]. وعند 320 الجزء ده بيدّي 0.9px، فالباقي 15.9px = [[0.993rem]]. والأقل والأكتر هما 16.8 و 20 بعد ما تقسمهم على 16.

**[[innerWidth]] مش [[clientWidth]]:** الـ vw بيتحسب من عرض الشباك كله **شامل** شريط السكرول، و [[innerWidth]] هو اللي بيرجّع الرقم ده.

~~~text القياس من Chrome
عرض الشاشة   step-5  step-4  step-3  step-2  step-1  step-0
320          34.8    29.0    24.2    20.2    16.8    14.0   (الحد الأدنى)
375          36.2    29.9    24.8    20.5    17.0    14.0
768          46.2    36.4    28.7    22.8    18.1    14.4
1440         63.1    47.4    35.5    26.7    20.0    15.0   (الحد الأقصى)
1920         63.1    47.4    35.5    26.7    20.0    15.0   (وقف ومكبرش)

zoom 200% على شباك 1440 (الـ CSS بيشوف 720)
720          44.9    35.6    28.2    22.5    17.9    14.4   (كل رقم ×2 على الشاشة)
خط المتصفح 20px بدل 16 على شباك 1440
1440         69.8    53.3    40.8    31.2    24.0    18.4   (كلهم كبروا)
~~~

**جرّب «Large» بنفسك:** افتح [[chrome://settings/fonts]] وغيّر Font size لـ Large، وارجع للصفحة. رجّعها Medium بعد ما تخلص.` },
        { lvl: "صغير",
          dir: "btn-vars",
          t: R`مكتبة أزرار بمتغيرين`,
          site: 1,
          pic: "btn-vars",
          what: R`الورقة التانية من دليل «بُن الصباح»: الزراير. الصفحة مكنة إسبريسو، وعلى وشها ١٥ زرار، وتحتها تلات شاشات من الموقع بيستخدموا نفس الزراير. كله جاهز ما عدا الزراير نفسها: لسه بشكل المتصفح الرمادي. في [[css/buttons.css]]:
• ألوان المحل على [[:root]]: [[--brand]] و [[--danger]] و [[--success]] و [[--ink]].
• زرار واحد [[.btn]] بيقرا [[--bg]] و [[--fg]] و [[--pad]]، وليهم قيم يبدأوا بيها جواه.
• ٥ أنواع (primary، و secondary، و ghost، و danger، و success)، كل نوع **بيغيّر متغيرات بس**.
• ٣ أحجام (sm و md و lg) بتغيّر حجم الخط بس. الـ padding والأركان بالـ [[em]]، فبيكبروا لوحدهم.
• الـ hover من نفس لون الزرار بـ [[color-mix()]].
من دروس «rem و em» و «CSS variables».`,
          tree: R`btn-vars/ | فولدر الورقة
  index.html | المكنة بالـ ١٥ زرار، وتحتها المنتج والسلة والاستلام. جاهزة
  css/ | ملفات الشكل، وهنا ملفين | الزراير لوحدها في ملف، لأن أي صفحة جديدة هتحتاجها هي بس. لو كانت وسط ألوان المكنة كنت هتنقلهم سوا
    page.css | الهيدر والمكنة والشاشات. جاهز ومتلمسهوش
    buttons.css | الزرار وأنواعه وأحجامه. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    logo.svg | لوجو المحمصة
    cups.svg | الفناجين اللي فوق المكنة
    groups.svg | المكنة من تحت: تلات فناجين بيتملوا
    bag.svg | كيس البن في صفحة المنتج`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/buttons.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: ورقة الزراير</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/buttons.css">
</head>
<body>
<header class="top">
  <p class="brand"><img src="images/logo.svg" alt="" width="44" height="44">بُن الصباح</p>
  <p class="sheet">دليل الهوية: ورقة الزراير</p>
</header>

<main>
  <div class="wall">
    <h1>زرار واحد، وخمستاشر شكل</h1>
    <img class="cups" src="images/cups.svg" alt="" width="1200" height="110">
    <div class="panel">
      <div class="set">
        <h2><code>.btn--primary</code></h2>
        <button type="button" class="btn btn--primary btn--sm">احجز</button>
        <button type="button" class="btn btn--primary btn--md">احجز</button>
        <button type="button" class="btn btn--primary btn--lg">احجز</button>
      </div>
      <div class="set">
        <h2><code>.btn--secondary</code></h2>
        <button type="button" class="btn btn--secondary btn--sm">التفاصيل</button>
        <button type="button" class="btn btn--secondary btn--md">التفاصيل</button>
        <button type="button" class="btn btn--secondary btn--lg">التفاصيل</button>
      </div>
      <div class="set">
        <h2><code>.btn--ghost</code></h2>
        <button type="button" class="btn btn--ghost btn--sm">إلغاء</button>
        <button type="button" class="btn btn--ghost btn--md">إلغاء</button>
        <button type="button" class="btn btn--ghost btn--lg">إلغاء</button>
      </div>
      <div class="set">
        <h2><code>.btn--danger</code></h2>
        <button type="button" class="btn btn--danger btn--sm">احذف</button>
        <button type="button" class="btn btn--danger btn--md">احذف</button>
        <button type="button" class="btn btn--danger btn--lg">احذف</button>
      </div>
      <div class="set">
        <h2><code>.btn--success</code></h2>
        <button type="button" class="btn btn--success btn--sm">تمام</button>
        <button type="button" class="btn btn--success btn--md">تمام</button>
        <button type="button" class="btn btn--success btn--lg">تمام</button>
      </div>
    </div>
    <img class="groups" src="images/groups.svg" alt="مكنة إسبريسو بتلات فناجين، والزراير على وشها" width="1200" height="270">
  </div>

  <section class="screens">
    <h2>كل زرار في مكانه</h2>
    <div class="screen">
      <h3>صفحة المنتج</h3>
      <div class="item"><img src="images/bag.svg" alt="" width="200" height="240"><p><b>بُن يمني محمّص</b> ربع كيلو<br>٢٦٠ جنيه</p></div>
      <p class="acts"><button type="button" class="btn btn--primary btn--lg">ضيف للسلة</button> <button type="button" class="btn btn--ghost btn--md">غيّر الطحنة</button></p>
      <p class="why">فعل واحد كبير بلون البراند، والباقي بحد بس.</p>
    </div>
    <div class="screen">
      <h3>السلة</h3>
      <ul class="lines">
        <li><span>بُن يمني محمّص</span> <b>٢٦٠</b> <button type="button" class="btn btn--danger btn--sm" aria-label="شيل بُن يمني محمّص">شيل</button></li>
        <li><span>تركي محوّج</span> <b>١٨٠</b> <button type="button" class="btn btn--danger btn--sm" aria-label="شيل تركي محوّج">شيل</button></li>
      </ul>
      <p class="acts"><button type="button" class="btn btn--primary btn--md">ادفع ٤٤٠ جنيه</button> <button type="button" class="btn btn--secondary btn--md">كمّل شراء</button></p>
      <p class="why">الأحمر صغير: بيبان لما تدوّر عليه، ومبيناديش عليك.</p>
    </div>
    <div class="screen">
      <h3>الطلب وصل؟</h3>
      <p class="ask">المندوب بيقول إنه سلّم طلب ٤٤٧١ من خمس دقايق.</p>
      <p class="acts"><button type="button" class="btn btn--success btn--lg">أيوه، استلمته</button> <button type="button" class="btn btn--ghost btn--sm">لسه</button></p>
      <p class="why">الأخضر للتأكيد بس، مش لكل زرار «كمّل».</p>
    </div>
  </section>
</main>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، متلمسهوش: الهيدر، والمكنة، والتلات شاشات. الزراير مش هنا: دي شغلك في css/buttons.css. */
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: #fff3e6; color: #3c1f33; font: 17px/1.7 "Segoe UI", system-ui, Tahoma, sans-serif }
h1, h2, h3, p, ul { margin: 0; padding: 0 }
h1, h2, h3 { font-family: "Times New Roman", "Noto Naskh Arabic", serif; line-height: 1.25 }
img { display: block; max-width: 100%; height: auto }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; padding: 12px max(18px, (100% - 1120px) / 2); background: #3c1f33; color: #fff }
.brand { display: flex; align-items: center; gap: 12px; font: 700 27px/1.4 "Times New Roman", "Noto Naskh Arabic", serif }
.sheet { color: #ffcf5c }

/* المكنة: فناجين فوق، ولوحة الزراير على وشها، والبن بينزل تحت */
.wall { padding: 26px 18px 0; background: #ffcf5c }
.wall h1 { max-width: 1120px; margin: 0 auto 8px; font-size: clamp(32px, 4.4vw, 54px) }
.cups, .groups { width: 100%; max-width: 1120px; margin-inline: auto; object-fit: cover }
.cups { height: 96px }
.groups { height: 238px }
.panel { display: grid; grid-template-columns: repeat(5, 1fr); max-width: 1120px; margin-inline: auto; padding: 20px; background: #b23a34 }
.set { display: grid; gap: 12px; justify-items: center; align-content: start; padding: 14px 8px 20px; background: #fff3e6; border-inline-end: 1px solid #e2c4ab }
.set:last-child { border: 0 }
.set h2 { font: 700 15px/1.5 Consolas, monospace; direction: ltr }

.screens { display: grid; grid-template-columns: repeat(3, 1fr); max-width: 1120px; margin: 0 auto; padding: 56px 0 72px }
.screens > h2 { grid-column: 1 / -1; margin-bottom: 24px; font-size: clamp(28px, 3.4vw, 40px) }
.screen { display: flex; flex-direction: column; gap: 16px; padding: 22px 26px 0; border-inline-start: 1px solid #d9b89d }
.screen:nth-child(2) { padding-inline-start: 0; border: 0 }
.screen h3 { font-size: 23px; color: #b23a34 }
.item { display: flex; align-items: center; gap: 16px }
.item img { width: 104px; padding: 8px 8px 0; background: #f08a4b }
.item b, .lines span { font-weight: 700 }
.item b { display: block; font-size: 20px }
.lines { list-style: none }
.lines li { display: flex; align-items: center; gap: 12px; padding-block: 10px; border-bottom: 1px solid #d9b89d }
.lines span { flex: 1 }
.acts { display: flex; flex-wrap: wrap; align-items: center; gap: 12px }
.why { margin-top: auto; padding-top: 12px; border-top: 6px solid #ffcf5c; font-size: 16px }

@media (max-width: 860px) {
  .wall { padding-inline: 0 }
  .wall h1 { padding-inline: 18px }
  .panel { grid-template-columns: 1fr; padding: 12px }
  .set { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-start; gap: 6px 10px; padding: 10px 14px 14px; border: 0; border-bottom: 1px solid #e2c4ab }
  .set h2 { width: 100%; text-align: end }
  .groups { height: 200px }
  .screens { grid-template-columns: 1fr; gap: 36px; padding: 40px 18px 56px }
  .screens > h2 { margin: 0 }
  .screen, .screen:nth-child(2) { padding: 0; border: 0 }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
~~~

~~~svg images/cups.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 110" width="1200" height="110">
  <defs>
    <g id="a"><path d="M0 0h84l-9 54q-2 10-12 10H21Q11 64 9 54z"/><path d="M82 12h12q14 0 12 15t-19 15h-9" fill="none" stroke-width="8"/></g>
    <g id="b"><path d="M0 0h60l-7 38q-1 8-9 8H16q-8 0-9-8z"/><path d="M58 9h8q11 0 9 11t-14 11h-7" fill="none" stroke-width="6"/></g>
  </defs>
  <path d="M0 98h1200v12H0z" fill="#3c1f33"/><path d="M20 84h1160v6H20z" fill="#3c1f33"/><path d="M30 84v16M330 84v16M630 84v16M930 84v16M1170 84v16" stroke="#3c1f33" stroke-width="6"/>
  <g transform="translate(60 34)" fill="#fff3e6" stroke="#fff3e6"><use href="#a"/><use href="#a" x="118"/><use href="#a" x="236" fill="#f08a4b" stroke="#f08a4b"/></g>
  <g transform="translate(436 52)" fill="#3c1f33" stroke="#3c1f33"><use href="#b"/><use href="#b" x="88" fill="#d9574f" stroke="#d9574f"/><use href="#b" x="176"/></g>
  <g transform="translate(480 6)" fill="#fff3e6" stroke="#fff3e6"><use href="#b"/><use href="#b" x="88"/></g>
  <g transform="translate(730 34)" fill="#fff3e6" stroke="#fff3e6"><use href="#a"/><use href="#a" x="118" fill="#d9574f" stroke="#d9574f"/></g>
  <g transform="translate(984 52)" fill="#fff3e6" stroke="#fff3e6"><use href="#b"/><use href="#b" x="88" fill="#f08a4b" stroke="#f08a4b"/></g>
</svg>
~~~

~~~svg images/groups.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 270" width="1200" height="270">
  <defs>
    <g id="g">
      <path d="M-62 0H62v30H-62z" fill="#e9d6c6"/><path d="M-50 30H50v20H-50z" fill="#c9b0a2"/><path d="M-58 50H58l-9 24H-49z" fill="#3c1f33"/><path d="M50 54h128q14 0 14 9t-14 9H50z" fill="#3c1f33"/><path d="M-22 74h12v14h-12zM10 74h12v14H10z" fill="#3c1f33"/>
      <path d="M-16 88v66M16 88v66" stroke="#7b3b2a" stroke-width="6"/>
      <path d="M-54 128H54l-9 52q-2 12-14 12h-62q-12 0-14-12z" fill="#fff3e6"/><path d="M52 140h12q14 0 12 15t-20 15h-8" fill="none" stroke="#fff3e6" stroke-width="8"/><path d="M-48 144h96l-2 10h-92z" fill="#7b3b2a"/><ellipse cy="200" rx="76" ry="9" fill="#ffcf5c"/>
    </g>
  </defs>
  <rect width="1200" height="270" fill="#8c2a2c"/><path d="M0 0h1200v16H0z" fill="#6d1f26"/>
  <g><use href="#g" x="330"/><use href="#g" x="600"/><use href="#g" x="870"/></g>
  <path d="M1040 0q-6 90 22 170" fill="none" stroke="#e9d6c6" stroke-width="12" stroke-linecap="round"/><circle cx="1063" cy="172" r="9" fill="#3c1f33"/><path d="M1050 190q16 12 0 26M1076 190q16 12 0 26" fill="none" stroke="#f7c9b8" stroke-width="5" stroke-linecap="round"/>
  <circle cx="140" cy="88" r="52" fill="#fff3e6"/><circle cx="140" cy="88" r="52" fill="none" stroke="#3c1f33" stroke-width="8"/><path d="M104 104a38 38 0 0 1 60-46" fill="none" stroke="#1f6b45" stroke-width="8"/><path d="M164 58a38 38 0 0 1 12 46" fill="none" stroke="#d9574f" stroke-width="8"/><path d="M140 88l16-28" stroke="#3c1f33" stroke-width="6" stroke-linecap="round"/><circle cx="140" cy="88" r="7" fill="#3c1f33"/>
  <path d="M0 212h1200v58H0z" fill="#3c1f33"/><path d="M40 226h1120" stroke="#6d4a5f" stroke-width="8" stroke-dasharray="34 14"/><path d="M0 250h1200v20H0z" fill="#2a1424"/>
</svg>
~~~

~~~svg images/bag.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240">
  <path d="M42 62h116l12 160q-70 14-140 0z" fill="#fff3e6"/><path d="M142 62h16l12 160-18 3z" fill="#efd5c0"/><path d="M42 26h116v40H42z" fill="#3c1f33"/><path d="M42 40h116" stroke="#ffcf5c" stroke-width="4"/>
  <path d="M60 84h72M74 98h44" stroke="#3c1f33" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="146" r="34" fill="#ffcf5c"/><path d="M62 150h68a34 34 0 0 1-68 0z" fill="#f08a4b"/><path d="M58 196h76M72 209h48" stroke="#d9574f" stroke-width="5" stroke-linecap="round"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[btn-vars.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[btn-vars]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd btn-vars
ni css/buttons.css
code .
~~~

~~~bash
cd btn-vars
touch css/buttons.css
code .
~~~

**٣. افتح [[index.html]] قبل ما تكتب حاجة.** دبل كليك عليه: المكنة ملوّنة والزراير رمادي صغيرين. وبص على أي زرار في [[F12]]: عليه تلات كلاسات، زي [[btn btn--danger btn--lg]]. واحد للأساس، وواحد للنوع، وواحد للحجم.

**٤. اكتب [[.btn]] الأول كاملة** بقيمها الافتراضية واحفظ: كل الـ ٢٣ زرار اللي في الصفحة يبقوا شكل واحد. بعدها كل نوع سطر، وكل حجم سطر.`,
          done: R`كل variant سطر أو اتنين CSS بس، والـ hover مفيهوش ولا لون مكتوب بإيده، وتغيير [[--brand]] على [[:root]] من DevTools بيغيّر الـ primary والـ hover بتاعه مع بعض (و secondary معاهم)، والـ ١٥ تركيبة (٥×٣) ظاهرين على المكنة. وفي Computed: [[.btn--sm]] [[padding-top: 8.4px]]، و [[.btn--lg]] [[12px]].`,
          sol: R`~~~css css/buttons.css
:root {
  --brand: #7a2f5f;
  --danger: #b3261e;
  --success: #1f6b45;
  --ink: #3c1f33;
}

/* الزرار الوحيد. أي حاجة بتختلف من نوع لنوع بقت متغير، وليه قيمة يبدأ بيها */
.btn {
  --bg: var(--brand);
  --fg: white;
  --line: transparent;
  --pad: 0.6em 1.2em;
  padding: var(--pad);
  border: 2px solid var(--line);
  border-radius: 0.5em;
  background: var(--bg);
  color: var(--fg);
  font: inherit;
  font-size: var(--size, 1rem);
  font-weight: 700;
  cursor: pointer;
}

/* نفس لون الزرار ومعاه 20% أسود. مفيش لون hover مكتوب بالإيد */
.btn:hover { background: color-mix(in srgb, var(--bg), black 20%); }
.btn:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }

/* الأنواع: بتغيّر متغيرات بس */
.btn--secondary { --bg: color-mix(in srgb, var(--brand), white 80%); --fg: color-mix(in srgb, var(--brand), black 30%); }
.btn--ghost { --bg: white; --fg: var(--ink); --line: var(--ink); }
.btn--danger { --bg: var(--danger); }
.btn--success { --bg: var(--success); }

/* الأحجام: حجم الخط بس. المسافات والأركان بالـ em، فبيكبروا معاه */
.btn--sm { --size: 0.875rem; }
.btn--md { --size: 1rem; }
.btn--lg { --size: 1.25rem; }
~~~

~~~view 760 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: ورقة الزراير</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/buttons.css">
</head>
<body>
<header class="top">
  <p class="brand"><img src="images/logo.svg" alt="" width="44" height="44">بُن الصباح</p>
  <p class="sheet">دليل الهوية: ورقة الزراير</p>
</header>

<main>
  <div class="wall">
    <h1>زرار واحد، وخمستاشر شكل</h1>
    <img class="cups" src="images/cups.svg" alt="" width="1200" height="110">
    <div class="panel">
      <div class="set">
        <h2><code>.btn--primary</code></h2>
        <button type="button" class="btn btn--primary btn--sm">احجز</button>
        <button type="button" class="btn btn--primary btn--md">احجز</button>
        <button type="button" class="btn btn--primary btn--lg">احجز</button>
      </div>
      <div class="set">
        <h2><code>.btn--secondary</code></h2>
        <button type="button" class="btn btn--secondary btn--sm">التفاصيل</button>
        <button type="button" class="btn btn--secondary btn--md">التفاصيل</button>
        <button type="button" class="btn btn--secondary btn--lg">التفاصيل</button>
      </div>
      <div class="set">
        <h2><code>.btn--ghost</code></h2>
        <button type="button" class="btn btn--ghost btn--sm">إلغاء</button>
        <button type="button" class="btn btn--ghost btn--md">إلغاء</button>
        <button type="button" class="btn btn--ghost btn--lg">إلغاء</button>
      </div>
      <div class="set">
        <h2><code>.btn--danger</code></h2>
        <button type="button" class="btn btn--danger btn--sm">احذف</button>
        <button type="button" class="btn btn--danger btn--md">احذف</button>
        <button type="button" class="btn btn--danger btn--lg">احذف</button>
      </div>
      <div class="set">
        <h2><code>.btn--success</code></h2>
        <button type="button" class="btn btn--success btn--sm">تمام</button>
        <button type="button" class="btn btn--success btn--md">تمام</button>
        <button type="button" class="btn btn--success btn--lg">تمام</button>
      </div>
    </div>
    <img class="groups" src="images/groups.svg" alt="مكنة إسبريسو بتلات فناجين، والزراير على وشها" width="1200" height="270">
  </div>

  <section class="screens">
    <h2>كل زرار في مكانه</h2>
    <div class="screen">
      <h3>صفحة المنتج</h3>
      <div class="item"><img src="images/bag.svg" alt="" width="200" height="240"><p><b>بُن يمني محمّص</b> ربع كيلو<br>٢٦٠ جنيه</p></div>
      <p class="acts"><button type="button" class="btn btn--primary btn--lg">ضيف للسلة</button> <button type="button" class="btn btn--ghost btn--md">غيّر الطحنة</button></p>
      <p class="why">فعل واحد كبير بلون البراند، والباقي بحد بس.</p>
    </div>
    <div class="screen">
      <h3>السلة</h3>
      <ul class="lines">
        <li><span>بُن يمني محمّص</span> <b>٢٦٠</b> <button type="button" class="btn btn--danger btn--sm" aria-label="شيل بُن يمني محمّص">شيل</button></li>
        <li><span>تركي محوّج</span> <b>١٨٠</b> <button type="button" class="btn btn--danger btn--sm" aria-label="شيل تركي محوّج">شيل</button></li>
      </ul>
      <p class="acts"><button type="button" class="btn btn--primary btn--md">ادفع ٤٤٠ جنيه</button> <button type="button" class="btn btn--secondary btn--md">كمّل شراء</button></p>
      <p class="why">الأحمر صغير: بيبان لما تدوّر عليه، ومبيناديش عليك.</p>
    </div>
    <div class="screen">
      <h3>الطلب وصل؟</h3>
      <p class="ask">المندوب بيقول إنه سلّم طلب ٤٤٧١ من خمس دقايق.</p>
      <p class="acts"><button type="button" class="btn btn--success btn--lg">أيوه، استلمته</button> <button type="button" class="btn btn--ghost btn--sm">لسه</button></p>
      <p class="why">الأخضر للتأكيد بس، مش لكل زرار «كمّل».</p>
    </div>
  </section>
</main>
</body>
</html>
~~~

**هتشوف إيه:**

- على وش المكنة خمس أعمدة، كل عمود نوع، وفي كل عمود نفس الزرار بتلات أحجام.
- الماوس على أي زرار بيغمّق لونه هو.
- في الشاشات اللي تحت: زرار براند واحد كبير في كل شاشة، والأحمر صغير جنب كل سطر في السلة، والأخضر للاستلام.

**الفكرة:** [[.btn]] هو الزرار الوحيد. كل حاجة بتختلف من نوع لنوع بقت متغير ليه قيمة افتراضية جواه. والنوع بيغيّر المتغير بس، مش الخاصية. عشان كده [[.btn--danger]] سطر واحد: [[--bg: var(--danger)]].

**ليه [[--bg]] جوه [[.btn]] مش على [[:root]]:** المتغير بيتورث لتحت. وهو جوه [[.btn]]، كل زرار بيبدأ من نفس القيمة، ومفيش حاجة برّه الزراير بتتأثر بيه.

**الـ hover من غير ولا لون:** [[color-mix(in srgb, var(--bg), black 20%)]] بيخلط لون الزرار بـ 20% أسود. سطر واحد للخمس أنواع.

**الأحجام بـ em:** [[.btn--lg]] بيغيّر [[--size]] بس. الـ padding ([[0.6em 1.2em]]) والأركان ([[0.5em]]) نسبة من خط الزرار نفسه، فلما الخط كبر كبروا معاه.

**[[.btn--secondary]]** لونه هو كمان من [[--brand]]: فاتح ([[white 80%]]) وكلامه غامق ([[black 30%]]).

**الغلطات الشايعة:**

- [[font-size]] قبل [[font: inherit]]: الـ [[font]] المختصرة بترجّع الحجم لحجم الصفحة، فالتلات أحجام يبقوا واحد. لازم [[font-size]] تيجي بعدها.
- الـ padding بالـ [[rem]]: الكلام بيكبر والمسافة حواليه ثابتة، فالزرار الكبير يبان مخنوق.

~~~text القياس من Chrome
الحجم   font-size   padding (فوق / جنب)   الأركان
sm      14px        8.4px / 16.8px        7px
md      16px        9.6px / 19.2px        8px
lg      20px        12px / 24px           10px

«احذف» عادي           rgb(179, 38, 30)
«احذف» والماوس عليه    color(srgb 0.561569 0.119216 0.0941176)    (80% من كل رقم)

غيّرت --brand على :root لـ #0f766e
primary       rgb(15, 118, 110)
hover بتاعه   color(srgb 0.0470588 0.370196 0.345098)
secondary     color(srgb 0.811765 0.892549 0.886275)
axe: 0 violations
~~~

**خد بالك:** [[color-mix()]] بيرجّع اللون بصيغة [[color(srgb ...)]] وأرقامه من 0 لـ 1. لو JavaScript بيقارن اللون بـ [[rgb(...)]] هيلاقيه مختلف.` },
        { lvl: "صغير",
          dir: "book-cq",
          t: R`كارت كتاب على قد مكانه بـ cqi`,
          site: 1,
          pic: "book-cq",
          what: R`«مكتبة حفر» (متخيلة) بتطبع أغلفة كتبها بالحفر على اللينوليوم: أسود، وورق، وأحمر واحد. كتاب الشهر متحط في الصفحة **مرتين بنفس الـ HTML بالظبط**: مرة في عمود واسع، ومرة في عمود ضيق على الجنب. الألوان والأغلفة وترتيب الكارت جاهزين، بس الكارتين مقاساتهم واحدة، فواحد فيهم فاضي والتاني مزنوق.
في [[css/book.css]] خلّي كل مقاسات الكارت تمشي على مكانه هو، مش على الشاشة:
• [[.slot]] (الصندوق اللي حوالين الكارت): [[container-type: inline-size]]. ومن بعدها [[1cqi]] جوه الكارت = 1% من عرض الصندوق ده. (الوحدة دي جديدة، وشرحها كله في الحل.)
• على [[.book]]: الـ [[gap]] والـ [[padding]] والأركان بـ [[cqi]] جوه [[clamp()]].
• نفس الفكرة لحجم [[.book__title]] و [[.book__tag]] و [[.book__meta]] و [[.book__cta]].
من دروس «clamp()» و «الوحدات» (‏[[cqi]] زي [[vw]]، بس بتقيس الصندوق بدل الشاشة).`,
          tree: R`book-cq/ | فولدر المكتبة
  index.html | كتاب الشهر في مكانين، ورف فيه تلات كتب. جاهزة
  css/ | ملفات الشكل، وهنا ملفين | الكارت ليه ملف لوحده عشان بيتحط في أي صفحة. وملف الصفحة ميعرفش مقاساته: كل صفحة بتدّيه صندوق، والكارت بيتصرّف
    page.css | الصفحة، وألوان الكارت، ومكان الغلاف جنب الكلام. جاهز ومتلمسهوش
    book.css | مقاسات الكارت. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    press.svg | علامة المكتبة: أزميل
    carve.svg | خربشة الأزميل اللي ورا الكارت
    city.svg | غلاف «مدينة من ورق»
    palm.svg | غلاف «نخلة البيت»
    train.svg | غلاف «آخر قطر»
    fish.svg | غلاف «سمكة الترعة»`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/book.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكتبة حفر: كتاب الشهر</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/book.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/press.svg" alt="" width="64" height="64">مكتبة حفر</p>
  <p>كل غلاف محفور ومطبوع بالإيد</p>
</header>
<main>
<div class="layout">
  <section class="wide">
    <h1>كتاب الشهر</h1>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/city.svg" alt="غلاف حفر: بيوت من ورق مطوي وشمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">اختيار الشهر</p>
          <h2 class="book__title">مدينة من ورق</h2>
          <p class="book__meta">رواية، ٢٤٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
  </section>
  <aside class="narrow" aria-label="اختيار البيّاع">
    <h2 class="side">البيّاع بينصحك بـ</h2>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/city.svg" alt="غلاف حفر: بيوت من ورق مطوي وشمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">اختيار الشهر</p>
          <h2 class="book__title">مدينة من ورق</h2>
          <p class="book__meta">رواية، ٢٤٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <p class="note">«خلصته في ليلتين، وبعدها بقيت أبص على شبابيك الناس.»</p>
  </aside>
</div>

<section class="shelf" id="shelf">
  <h2>على الرف جنبه</h2>
  <div class="row">
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/palm.svg" alt="غلاف حفر: نخلة قدام شمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">رجع تاني</p>
          <h3 class="book__title">نخلة البيت</h3>
          <p class="book__meta">قصص، ١٦٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/train.svg" alt="غلاف حفر: وش قطر على القضبان" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">جديد</p>
          <h3 class="book__title">آخر قطر</h3>
          <p class="book__meta">رواية بوليسية، ٣١٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/fish.svg" alt="غلاف حفر: سمكة كبيرة في مية" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">للصغيرين</p>
          <h3 class="book__title">سمكة الترعة</h3>
          <p class="book__meta">حكاية، ٤٨ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
  </div>
</section>
</main>
<footer class="foot"><p>مكتبة حفر، الدور الأرضي ورا الورشة. مفتوحة كل يوم من ١١ الصبح لـ ٩ بالليل.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، متلمسهوش: الصفحة، وألوان الكارت، ومكان الغلاف جنب الكلام.
   مقاسات الكارت مش هنا: دي شغلك في css/book.css. */
:root { --ink: #17130f; --paper: #f6eedd; --red: #c22d17 }
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: var(--paper); color: var(--ink); font: 18px/1.7 "Segoe UI", system-ui, Tahoma, sans-serif }
h1, h2, h3, p { margin: 0 }
h1, h2, h3, .logo { font-weight: 900; line-height: 1.15 }
img { display: block; max-width: 100%; height: auto }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px; padding: 14px max(16px, (100% - 1120px) / 2); border-bottom: 6px double var(--ink) }
.logo { display: flex; align-items: center; gap: 12px; font-size: 28px }
.logo img { width: 50px }

/* عمود واسع وعمود ضيق جنب بعض، وعلى الموبايل تحت بعض */
.layout { display: grid; grid-template-columns: 1fr; gap: 32px; max-width: 1152px; margin: auto; padding: 32px 16px 56px }
@media (min-width: 768px) { .layout { grid-template-columns: 3fr 1fr; gap: 32px } .side { padding-top: 18px } }
h1 { margin-bottom: 14px; font-size: clamp(40px, 6vw, 72px) }
.side { margin-bottom: 16px; font-size: 21px }
.note { margin-top: 18px; padding-top: 14px; border-top: 3px solid var(--red) }

/* الكارت: ألوانه وترتيبه. نفس القواعد للواسع والضيق */
.book { display: grid; grid-template-columns: 38% minmax(0, 1fr); align-items: center; background: var(--ink) url("../images/carve.svg") left bottom / 1200px; color: var(--paper) }
.book__cover { width: 100%; border: 1px solid #6b6052 }
.book__text { display: grid; justify-items: start }
.book__tag { color: #ff9a83; font-weight: 700 }
.book__cta { padding: 0.4em 1.1em; background: var(--red); color: #fff; font-weight: 700; text-decoration: none }
.book__cta:focus-visible { outline: 3px solid var(--paper); outline-offset: 3px }

.shelf { padding: 44px max(16px, (100% - 1120px) / 2) 64px; background: var(--red); color: #fff }
.shelf > h2 { margin-bottom: 22px; font-size: clamp(28px, 4vw, 44px) }
.row { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 24px }
.shelf .book__cta { background: var(--paper); color: var(--ink) }
.foot { padding: 22px max(16px, (100% - 1120px) / 2); background: var(--ink); color: var(--paper) }
~~~

~~~svg images/press.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" fill="#d8371f"/><path d="M12 46L38 20l8 8-26 24H12z" fill="#f6eedd"/><path d="M40 18l4-6 10 10-6 4z" fill="#17130f"/><path d="M10 56h44" stroke="#f6eedd" stroke-width="4"/></svg>
~~~

~~~svg images/carve.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 200" width="1200" height="200"><rect width="1200" height="200" fill="#17130f"/><path d="M0 0q9-6 18 -1M137 53q24.5-6 49 0M274 106q17-6 34 1M411 159q9.5-6 19 -1M548 12q25-6 50 0M685 65q17.5-6 35 1M822 118q10-6 20 -1M959 171q25.5-6 51 0M1096 24q18-6 36 1M33 77q10.5-6 21 -1M170 130q26-6 52 0M307 183q18.5-6 37 1M444 36q11-6 22 -1M581 89q26.5-6 53 0M718 142q19-6 38 1M855 195q11.5-6 23 -1M992 48q27-6 54 0M1129 101q19.5-6 39 1M66 154q12-6 24 -1M203 7q27.5-6 55 0M340 60q20-6 40 1M477 113q12.5-6 25 -1M614 166q28-6 56 0M751 19q20.5-6 41 1M888 72q13-6 26 -1M1025 125q28.5-6 57 0M1162 178q21-6 42 1M99 31q13.5-6 27 -1M236 84q29-6 58 0M373 137q21.5-6 43 1M510 190q14-6 28 -1M647 43q29.5-6 59 0M784 96q22-6 44 1M921 149q14.5-6 29 -1M1058 2q30-6 60 0M1195 55q22.5-6 45 1M132 108q15-6 30 -1M269 161q30.5-6 61 0M406 14q23-6 46 1M543 67q15.5-6 31 -1M680 120q31-6 62 0M817 173q23.5-6 47 1M954 26q16-6 32 -1M1091 79q31.5-6 63 0M28 132q24-6 48 1M165 185q16.5-6 33 -1" fill="none" stroke="#30281f" stroke-width="4" stroke-linecap="round"/></svg>
~~~

~~~svg images/city.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
  <defs><pattern id="a" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="c" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0h7" stroke="#f6eedd" stroke-width="2.4"/></pattern><pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M0 0h8" stroke="#f6eedd" stroke-width="2.2"/></pattern></defs>
  <rect width="300" height="420" fill="#17130f"/><path d="M20 22h260v250H20z" fill="url(#a)" opacity=".55"/><circle cx="198" cy="112" r="58" fill="#d8371f"/>
  <path d="M26 214l37-31.08 37 31.08v190h-74z" fill="#f6eedd"/><path d="M63 182.92000000000002l37 31.08v190h-37z" fill="#17130f"/><path d="M63 182.92000000000002l37 31.08v190h-37z" fill="url(#b)"/><path d="M34.879999999999995 230h16.28v19.240000000000002h-16.28z" fill="#17130f"/><path d="M26 331.8h37" stroke="#17130f" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M196 196l40-33.6 40 33.6v210h-80z" fill="#f6eedd"/><path d="M236 162.4l40 33.6v210h-40z" fill="#17130f"/><path d="M236 162.4l40 33.6v210h-40z" fill="url(#c)"/><path d="M205.6 212h17.6v20.8h-17.6z" fill="#17130f"/><path d="M196 326.2h40" stroke="#17130f" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M112 170l36-30.24 36 30.24v240h-72z" fill="#f6eedd"/><path d="M148 139.76l36 30.24v240h-36z" fill="#17130f"/><path d="M148 139.76l36 30.24v240h-36z" fill="url(#b)"/><path d="M120.64 186h15.84v18.72h-15.84z" fill="#17130f"/><path d="M112 318.8h36" stroke="#17130f" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M62 290l35-29.4 35 29.4v120h-70z" fill="#f6eedd"/><path d="M97 260.6l35 29.4v120h-35z" fill="#17130f"/><path d="M97 260.6l35 29.4v120h-35z" fill="url(#c)"/><path d="M70.4 306h15.4v18.2h-15.4z" fill="#17130f"/><path d="M62 364.4h35" stroke="#17130f" stroke-width="2.5" stroke-dasharray="7 5"/><path d="M160 300l38-31.919999999999998 38 31.919999999999998v110h-76z" fill="#f6eedd"/><path d="M198 268.08l38 31.919999999999998v110h-38z" fill="#17130f"/><path d="M198 268.08l38 31.919999999999998v110h-38z" fill="url(#d)"/><path d="M169.12 316h16.72v19.76h-16.72z" fill="#17130f"/><path d="M160 368.2h38" stroke="#17130f" stroke-width="2.5" stroke-dasharray="7 5"/>
  <path d="M46 92l42 14-26 8-2 14-8-16-18-2zM118 62l32 12-20 6-2 10-6-12-14-2z" fill="#f6eedd"/>
  <path d="M10 12l280-3 1 401-282 2z" fill="none" stroke="#f6eedd" stroke-width="5"/>
</svg>
~~~

~~~svg images/palm.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
  <defs><pattern id="a" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="c" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0h7" stroke="#f6eedd" stroke-width="2.4"/></pattern><pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M0 0h8" stroke="#f6eedd" stroke-width="2.2"/></pattern></defs>
  <rect width="300" height="420" fill="#17130f"/><circle cx="150" cy="142" r="104" fill="#d8371f"/><path d="M20 300h260v104H20z" fill="url(#a)"/><path d="M138 398c4-90 2-150 10-226h12c0 80 2 140 14 226z" fill="#f6eedd"/><path d="M140 380h30M140 356h29M141 332h27M142 308h26M143 284h24M144 260h22M145 236h20M146 212h18M147 190h16" stroke="#17130f" stroke-width="5"/>
  <g fill="#f6eedd"><path d="M152 170Q100 90 40 128q58-4 112 42z"/><path d="M152 170Q200 90 262 128q-60-4-110 42z"/><path d="M152 170Q110 60 78 54q34 34 74 116z"/><path d="M152 170Q192 60 226 54q-36 34-74 116z"/><path d="M152 170q-66-10-104 44 48-30 104-44z"/><path d="M152 170q68-10 106 44-50-30-106-44z"/></g><g stroke="#17130f" stroke-width="3"><path d="M60 122l90 46M244 122l-92 46M88 66l62 100M216 66l-62 100"/></g><path d="M196 400v-54l22-14 22 14v54z" fill="#f6eedd"/><path d="M210 400v-30h14v30z" fill="#17130f"/>
  <path d="M10 12l280-3 1 401-282 2z" fill="none" stroke="#f6eedd" stroke-width="5"/>
</svg>
~~~

~~~svg images/train.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
  <defs><pattern id="a" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="c" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0h7" stroke="#f6eedd" stroke-width="2.4"/></pattern><pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M0 0h8" stroke="#f6eedd" stroke-width="2.2"/></pattern></defs>
  <rect width="300" height="420" fill="#17130f"/><path d="M20 20h260v150H20z" fill="url(#c)" opacity=".7"/><path d="M52 190Q48 90 150 90t98 100v128H52z" fill="#f6eedd"/><path d="M70 190q0-80 80-80t80 80v20H70z" fill="#17130f"/><path d="M84 190q2-62 58-66v78H84zM158 124q56 4 58 66v12h-58z" fill="#d8371f"/><circle cx="92" cy="262" r="17" fill="#17130f"/><circle cx="92" cy="262" r="8" fill="#d8371f"/><circle cx="208" cy="262" r="17" fill="#17130f"/><circle cx="208" cy="262" r="8" fill="#d8371f"/><path d="M122 238h56v40h-56z" fill="url(#d)" stroke="#17130f" stroke-width="5"/><path d="M44 318h212l-18 28H62z" fill="#f6eedd"/><path d="M90 346l-60 60M210 346l60 60" stroke="#f6eedd" stroke-width="9"/><path d="M78 362h144M62 380h176M46 398h208" stroke="#f6eedd" stroke-width="7"/>
  <path d="M10 12l280-3 1 401-282 2z" fill="none" stroke="#f6eedd" stroke-width="5"/>
</svg>
~~~

~~~svg images/fish.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" width="300" height="420">
  <defs><pattern id="a" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(0)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="b" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><path d="M0 0h9" stroke="#f6eedd" stroke-width="3"/></pattern><pattern id="c" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><path d="M0 0h7" stroke="#f6eedd" stroke-width="2.4"/></pattern><pattern id="d" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><path d="M0 0h8" stroke="#f6eedd" stroke-width="2.2"/></pattern></defs>
  <rect width="300" height="420" fill="#17130f"/><path d="M20 20h260v380H20z" fill="url(#a)" opacity=".5"/><path d="M150 52c74 40 84 150 30 236l44 70-74-26-74 26 44-70C66 202 76 92 150 52z" fill="#f6eedd"/><path d="M150 60c56 44 62 146 14 224h-14z" fill="#17130f"/><path d="M150 60c56 44 62 146 14 224h-14z" fill="url(#b)"/><circle cx="124" cy="116" r="13" fill="#17130f"/><circle cx="124" cy="116" r="5" fill="#f6eedd"/><path d="M104 152q22 18 44 0M96 182q26 20 52 0M96 212q26 20 52 0M102 242q22 18 46 0" fill="none" stroke="#17130f" stroke-width="5"/><path d="M42 74l18 6M236 88l22-8M40 330l22 4M240 300l20 6" stroke="#f6eedd" stroke-width="6"/><circle cx="238" cy="62" r="20" fill="#d8371f"/>
  <path d="M10 12l280-3 1 401-282 2z" fill="none" stroke="#f6eedd" stroke-width="5"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[book-cq.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[book-cq]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd book-cq
ni css/book.css
code .
~~~

~~~bash
cd book-cq
touch css/book.css
code .
~~~

**٣. افتح [[index.html]] على الكمبيوتر.** الكارت الواسع كلامه صغير في نص مساحة سودا كبيرة، والضيق كلامه بنفس الحجم. ده اللي هتصلحه.

**٤. ابدأ بسطرين:** [[container-type]] على [[.slot]]، و [[font-size: 9.5cqi]] على [[.book__title]]. احفظ وشوف: العنوانين بقوا مختلفين. بعدها حط الـ [[clamp()]] حواليها، وكمّل الباقي.`,
          done: R`على 1280 العنوان في الكارت الواسع [[72px]] وفي الضيق [[25.84px]] (والاتنين نفس الـ class)، وعلى 360 الاتنين [[31.16px]] لأنهم بقوا نفس العرض، ولو بدّلت [[cqi]] بـ [[vw]] الكارتين بياخدوا نفس الحجم على أي شاشة، ومفيش scroll أفقي.`,
          sol: R`~~~css css/book.css
/* الصندوق اللي الكارت قاعد فيه. من بعد السطر ده: 1cqi = واحد في المية من عرض الصندوق ده */
.slot { container-type: inline-size; }

/* كل مقاسات الكارت من صندوقه هو، مش من الشاشة. و clamp بتحط أقل وأكتر قيمة */
.book {
  gap: clamp(0.75rem, 5cqi, 2.75rem);
  padding: clamp(0.75rem, 5cqi, 2.75rem);
  border-radius: clamp(0.5rem, 3cqi, 1.5rem);
}
.book__text { gap: 2cqi; }
.book__tag { font-size: clamp(0.875rem, 3cqi, 1.25rem); }
.book__title { font-size: clamp(1.25rem, 9.5cqi, 4.5rem); }
.book__meta { font-size: clamp(0.875rem, 3.5cqi, 1.375rem); }
.book__cta { font-size: clamp(0.875rem, 3.5cqi, 1.25rem); }
~~~

~~~view 900 1400 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكتبة حفر: كتاب الشهر</title>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/book.css">
</head>
<body>
<header class="top">
  <p class="logo"><img src="images/press.svg" alt="" width="64" height="64">مكتبة حفر</p>
  <p>كل غلاف محفور ومطبوع بالإيد</p>
</header>
<main>
<div class="layout">
  <section class="wide">
    <h1>كتاب الشهر</h1>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/city.svg" alt="غلاف حفر: بيوت من ورق مطوي وشمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">اختيار الشهر</p>
          <h2 class="book__title">مدينة من ورق</h2>
          <p class="book__meta">رواية، ٢٤٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
  </section>
  <aside class="narrow" aria-label="اختيار البيّاع">
    <h2 class="side">البيّاع بينصحك بـ</h2>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/city.svg" alt="غلاف حفر: بيوت من ورق مطوي وشمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">اختيار الشهر</p>
          <h2 class="book__title">مدينة من ورق</h2>
          <p class="book__meta">رواية، ٢٤٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <p class="note">«خلصته في ليلتين، وبعدها بقيت أبص على شبابيك الناس.»</p>
  </aside>
</div>

<section class="shelf" id="shelf">
  <h2>على الرف جنبه</h2>
  <div class="row">
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/palm.svg" alt="غلاف حفر: نخلة قدام شمس حمرا" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">رجع تاني</p>
          <h3 class="book__title">نخلة البيت</h3>
          <p class="book__meta">قصص، ١٦٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/train.svg" alt="غلاف حفر: وش قطر على القضبان" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">جديد</p>
          <h3 class="book__title">آخر قطر</h3>
          <p class="book__meta">رواية بوليسية، ٣١٠ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
    <div class="slot">
      <article class="book">
        <img class="book__cover" src="images/fish.svg" alt="غلاف حفر: سمكة كبيرة في مية" width="300" height="420">
        <div class="book__text">
          <p class="book__tag">للصغيرين</p>
          <h3 class="book__title">سمكة الترعة</h3>
          <p class="book__meta">حكاية، ٤٨ صفحة</p>
          <a class="book__cta" href="#shelf">اقرا أول فصل</a>
        </div>
      </article>
    </div>
  </div>
</section>
</main>
<footer class="foot"><p>مكتبة حفر، الدور الأرضي ورا الورشة. مفتوحة كل يوم من ١١ الصبح لـ ٩ بالليل.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:**

- على الكمبيوتر: كارت أسود كبير، غلافه وعنوانه ضخام، وجنبه نفس الكارت بالظبط بس مصغّر في كل حاجة: الخط، والمسافات، والأركان.
- على الرف الأحمر تلات كتب بنفس الـ class، ومقاسهم في النص بين الاتنين.
- على الموبايل كل الكروت بعرض واحد، فكلهم مقاس واحد.

**[[container-type: inline-size]] على [[.slot]]:** بيقول للمتصفح «الصندوق ده مرجع: اللي جواه يقدر يقيس على عرضه». **من غيره** الـ [[cqi]] ملهاش صندوق تقيس عليه فبترجع تقيس على الشاشة. شلته وقست: العنوان في الكارت الضيق بقى 72px زي الواسع.

**[[cqi]]:** ‏1% من عرض الصندوق ([[i]] من inline، يعني اتجاه السطر). [[9.5cqi]] في صندوق 816px = 77.5px، وفي صندوق 272px = 25.84px.

**ليه الصندوق عنصر لوحده مش الكارت نفسه:** العنصر مينفعش يقيس على نفسه. لو حطيت [[container-type]] على [[.book]]، الـ [[padding]] بتاع [[.book]] هيقيس على حاجة برّه.

**ليه [[clamp()]] برضه:** ‏[[9.5cqi]] في صندوق 150px تطلع 14px، وده مش عنوان. وفي صندوق 816 كانت هتطلع 77.5، فوقفت عند [[4.5rem]] = 72px.

**ليه مش [[vw]]:** الشاشة واحدة للكارتين. جرّبت [[5vw]]: العنوان 64px في الاتنين، وفي الكارت الضيق بقى كلمة في كل سطر.

**الغلطة الشايعة:** تكتب [[@media]] للكارت الضيق. ده بيشتغل لحد ما حد يحط الكارت في مكان تالت.

~~~text القياس من Chrome
                    عرض الصندوق   العنوان     padding    الأركان
1280  الواسع        816           72px        40.8px     24px       (العنوان وصل لحده الأقصى)
1280  الضيق         272           25.84px     13.6px     8.16px
1280  على الرف      357           33.95px     17.87px    10.72px
360   كلهم          328           31.16px     16.4px     9.84px

نفس العنوان بـ clamp(1.25rem, 5vw, 4.5rem)
1280  64px في الاتنين (الضيق كلامه تلات سطور)      360  20px في الاتنين
من غير container-type على 1280: التلاتة 72px
scrollWidth = عرض الشاشة على 1280 و 360     axe: 0 violations
~~~` },
        { lvl: "متوسط",
          dir: "style-guide",
          t: R`صفحة «style guide» لمتجر قهوة متخيل`,
          site: 1,
          pic: "style-guide",
          what: R`الورقة التالتة هي الدليل كله. «بُن الصباح» عندها تلات خطوط إنتاج (قهوة، ونعناع، وتوت)، والكيس واحد: اللي بيتغيّر بينهم **خمس ألوان بس**. الصفحة بتعرض كل قيمة في الهوية، وفوقها تلات زراير بيبدّلوا الخط. الـ HTML ورسمة الكيس جاهزين، ورمادي.
في [[css/style.css]]:
• على [[:root]]: الخمس ألوان ([[--brand]] و [[--brand-soft]] و [[--accent]] و [[--bg]] و [[--ink]])، و [[--on-brand]] للكلام اللي على لون البراند، والمسافات من [[--space-1]] لـ [[--space-6]]، وتلات أركان، وتلات ظلال (كل واحد صغير حاد وكبير ناعم فوق بعض)، وخطين.
• تحت [[:root]] **مفيش ولا لون مكتوب بالإيد**: الصفحة، والهيدر، وزراير التبديل، والهيرو، والفوتر، كلهم [[var()]].
• المربعات بقاعدة واحدة: [[.chip]] بيقرا [[--c]]، و [[.bar]] بيقرا [[--w]]، و [[.tile]] بيقرا [[--r]] و [[--s]]. القيم دي مكتوبة على كل عنصر في الـ HTML.
وفي [[js/brands.js]]: كل زرار بيغيّر الخمس متغيرات على [[:root]] بـ [[setProperty]]، ويعلّم المختار بـ [[aria-pressed]]، وكل [[data-token]] يتكتب فيه قيمة المتغير بتاعه من [[getPropertyValue]].
من دروس الوحدة كلها.`,
          tree: R`style-guide/ | فولدر الدليل
  index.html | الدليل: الألوان، والمسافات، والأركان، والخطوط. جاهزة | كل مربع مكتوب عليه **اسم** المتغير بتاعه ([[--c: var(--brand)]]) مش قيمته، فلما القيمة تتغيّر المربع يتغيّر
  css/ | ملفات الشكل، وهنا ملفين
    layout.css | الأماكن، ورمادي مؤقت، وألوان رسمة الكيس. جاهز ومتلمسهوش | الرسمة جوه الـ HTML وبتقرا متغيراتك: [[fill: var(--brand, #777)]]. الرمادي بيشتغل لحد ما تكتب المتغير
    style.css | القيم كلها على [[:root]]، والقواعد اللي بتقراها. انت اللي بتعمله
  js/ | الكود اللي بيشتغل في المتصفح
    brands.js | التلات خطوط، والتبديل، وكتابة القيم. انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/style.css]] و [[js/brands.js]]. دول الملفين لو عايز تقراهم:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: دليل الهوية</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/style.css">
<script src="js/brands.js" defer></script>
</head>
<body>
<header class="top">
  <p class="top-name">دليل الهوية، نسخة ٣</p>
  <div class="brands" role="group" aria-label="خط الإنتاج">
    <button type="button" data-brand="coffee" aria-pressed="true">قهوة</button>
    <button type="button" data-brand="mint" aria-pressed="false">نعناع</button>
    <button type="button" data-brand="berry" aria-pressed="false">توت</button>
  </div>
</header>

<main>
  <section class="hero">
    <div>
      <h1>بُن الصباح</h1>
      <p class="lead">تلات خطوط إنتاج، وكيس واحد. اللي بيتغيّر بينهم خمس ألوان بس، والباقي ثابت: المسافات، والأركان، والظلال، والخطين.</p>
      <p><a class="btn" href="#colors">ابدأ بالألوان</a></p>
    </div>
    <svg class="art" viewBox="0 0 620 460" role="img" aria-label="كيس بن بألوان خط الإنتاج، والشمس طالعة وراه">
      <circle class="f-accent" cx="310" cy="300" r="230"/>
      <path class="f-bg" opacity=".35" d="M310 300L70 60l70-50zM310 300L190 0h84zM310 300L430 0h-84zM310 300L550 60l-70-50zM310 300L0 250v-80z"/>
      <path class="f-brand" d="M0 380q160-70 330-16t290 96H0z"/>
      <path class="f-bg" d="M206 128h208l20 316q-124 22-248 0z"/><path class="f-soft" d="M386 128h28l20 316-34 5z"/><path class="f-ink" d="M206 62h208v72H206z"/><path class="s-accent" d="M206 84h208" stroke-width="7"/>
      <path class="s-ink" d="M236 172h124M258 196h80" stroke-width="10" stroke-linecap="round"/>
      <circle class="f-accent" cx="298" cy="284" r="62"/><path class="f-brand" d="M236 290h124a62 62 0 0 1-124 0z"/><path class="s-bg" d="M242 308h112M254 326h88" stroke-width="6"/>
      <path class="s-brand" d="M228 382h140M250 406h96" stroke-width="8" stroke-linecap="round"/>
      <path class="f-ink" d="M0 430q180-34 620 30H0z"/>
    </svg>
  </section>

  <section id="colors" class="part">
    <h2>الألوان</h2>
    <ul class="swatches">
      <li><span class="chip" style="--c: var(--brand)"></span><b>--brand</b><code data-token="--brand"></code><small>الهيدر والزراير والعناوين</small></li>
      <li><span class="chip" style="--c: var(--brand-soft)"></span><b>--brand-soft</b><code data-token="--brand-soft"></code><small>خلفية الأقسام المهمة</small></li>
      <li><span class="chip" style="--c: var(--accent)"></span><b>--accent</b><code data-token="--accent"></code><small>الشمس، وحلقة الكيبورد</small></li>
      <li><span class="chip" style="--c: var(--bg)"></span><b>--bg</b><code data-token="--bg"></code><small>ورق الصفحة</small></li>
      <li><span class="chip" style="--c: var(--ink)"></span><b>--ink</b><code data-token="--ink"></code><small>الكلام، وقفلة الكيس</small></li>
    </ul>
  </section>

  <section class="part">
    <h2>المسافات</h2>
    <ul class="spaces">
      <li><span class="bar" style="--w: var(--space-1)"></span><b>--space-1</b><code data-token="--space-1"></code></li>
      <li><span class="bar" style="--w: var(--space-2)"></span><b>--space-2</b><code data-token="--space-2"></code></li>
      <li><span class="bar" style="--w: var(--space-3)"></span><b>--space-3</b><code data-token="--space-3"></code></li>
      <li><span class="bar" style="--w: var(--space-4)"></span><b>--space-4</b><code data-token="--space-4"></code></li>
      <li><span class="bar" style="--w: var(--space-5)"></span><b>--space-5</b><code data-token="--space-5"></code></li>
      <li><span class="bar" style="--w: var(--space-6)"></span><b>--space-6</b><code data-token="--space-6"></code></li>
    </ul>
  </section>

  <section class="part">
    <h2>الأركان والظلال</h2>
    <ul class="tiles">
      <li class="tile" style="--r: var(--radius-sm); --s: var(--shadow-1)"><b>للخانات</b><code>--radius-sm <span data-token="--radius-sm"></span></code><code>--shadow-1</code></li>
      <li class="tile" style="--r: var(--radius-md); --s: var(--shadow-2)"><b>للكروت</b><code>--radius-md <span data-token="--radius-md"></span></code><code>--shadow-2</code></li>
      <li class="tile" style="--r: var(--radius-lg); --s: var(--shadow-3)"><b>للنوافذ</b><code>--radius-lg <span data-token="--radius-lg"></span></code><code>--shadow-3</code></li>
    </ul>
  </section>

  <section class="part fonts">
    <h2>الخطوط</h2>
    <div class="font-head"><p class="sample">أول كوباية قبل الشمس</p><code>--font-head: <span data-token="--font-head"></span></code></div>
    <div class="font-body"><p class="sample">بنحمّص كل يوم الفجر، ونكتب تاريخ التحميص على الكيس بخط الإيد.</p><code>--font-body: <span data-token="--font-body"></span></code></div>
  </section>
</main>

<footer class="foot"><p>الدليل ده صفحة شغالة، مش صورة: كل رقم مكتوب هنا مقري من الـ CSS وقت ما الصفحة فتحت.</p></footer>
</body>
</html>
~~~

~~~css css/layout.css
/* جاهز، متلمسهوش: أماكن العناصر ومقاساتها، ورمادي مؤقت.
   رسمة الكيس بتاخد ألوانها من متغيراتك. طول ما المتغير لسه متكتبش، بتاخد الرمادي اللي بعد الفاصلة. */
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: #f3f3f3; color: #333; font: 17px/1.7 system-ui, sans-serif }
h1, h2, p, ul { margin: 0; padding: 0 }
ul { list-style: none }
h1, h2 { line-height: 1.2 }
code { font: 15px/1.6 Consolas, ui-monospace, monospace; direction: ltr; unicode-bidi: isolate; overflow-wrap: anywhere }

.swatches b, .spaces b { direction: ltr; unicode-bidi: isolate; justify-self: start }

.f-brand { fill: var(--brand, #777) }
.f-soft { fill: var(--brand-soft, #ddd) }
.f-accent { fill: var(--accent, #bbb) }
.f-bg { fill: var(--bg, #fff) }
.f-ink { fill: var(--ink, #444) }
.s-brand { stroke: var(--brand, #777) }
.s-accent { stroke: var(--accent, #bbb) }
.s-bg { stroke: var(--bg, #fff) }
.s-ink { stroke: var(--ink, #444) }

.top, .hero, .part, .foot { padding-inline: max(20px, (100% - 1120px) / 2) }
.top { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; padding-block: 10px; background: #e2e2e2 }
.top-name { font-weight: 700 }
.brands { display: flex; gap: 8px }
.brands button { min-width: 76px; padding: 5px 16px; font: inherit; font-weight: 700; cursor: pointer }

.hero { display: grid; grid-template-columns: 1fr 1.25fr; align-items: end; gap: 12px; padding-inline-end: 0; background: #e9e9e9 }
.hero > div { align-self: center; padding-block: 40px }
.hero h1 { font-size: clamp(64px, 10vw, 128px); line-height: 1.05 }
.lead { max-width: 40ch; margin-block: 18px 26px; font-size: 20px }
.art { display: block; width: 100%; height: auto; fill: none }
.btn { display: inline-block; font-weight: 700; text-decoration: none }

.part { padding-block: 64px 0 }
.part h2 { margin-bottom: 24px; font-size: clamp(30px, 4vw, 46px) }
.swatches { display: grid; grid-template-columns: 2.4fr 1.6fr 1.2fr 1fr 1.4fr }
.swatches li { display: grid; align-content: start }
.swatches li > :not(.chip) { padding-inline-end: 10px }
.swatches small { font-size: 15px; line-height: 1.5 }
.swatches code { justify-self: start }
.chip { height: 210px; margin-bottom: 12px; background: #d4d4d4; box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.1) }

.spaces { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 44px }
.spaces li { display: grid; justify-items: start }
.spaces b { margin-top: 10px }
.bar { display: block; width: 16px; height: 16px; background: #bbb }

.tiles { display: grid; grid-template-columns: 1fr 1.3fr 1.7fr; align-items: end; gap: 40px }
.tile { display: grid; justify-items: start; padding: 24px; border: 1px solid #ccc }
.tile:nth-child(2) { padding-block: 40px }
.tile:nth-child(3) { padding-block: 60px }
.tile b { font-size: 22px }

.fonts { padding-bottom: 72px }
.fonts div { padding-block: 14px 18px; border-top: 1px solid }
.sample { font-size: clamp(24px, 3vw, 34px); line-height: 1.5 }
.font-head .sample { font-size: clamp(38px, 6.6vw, 84px); line-height: 1.25 }
.foot { padding-block: 26px; background: #ddd }

@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; gap: 0 }
  .hero > div { padding-block: 32px 8px; padding-inline-end: 20px }
  .part { padding-block-start: 48px }
  .swatches { grid-template-columns: 1fr }
  .swatches li { grid-template-columns: 120px 1fr; column-gap: 16px; align-content: center }
  .chip { grid-row: 1 / span 3; height: 100%; min-height: 96px; margin: 0 }
  .spaces { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px }
  .tiles { grid-template-columns: 1fr; gap: 28px }
  .tile:nth-child(n) { padding-block: 24px }
}
~~~

ودول قيم التلات خطوط، عشان متضيّعش وقتك في اختيار ألوان:

~~~text الخمس ألوان
           --brand   --brand-soft   --accent   --bg      --ink
قهوة       #7a2f5f   #ffdcb8        #e4572e    #fff6ec   #3c1f33
نعناع      #0b6655   #c9ecd9        #e08a1e    #f6fbf4   #12322c
توت        #a8144a   #ffd3dd        #3f8f5b    #fff7f7   #3f0c22
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[style-guide.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[style-guide]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd style-guide
ni css/style.css, js/brands.js
code .
~~~

~~~bash
cd style-guide
touch css/style.css js/brands.js
code .
~~~

**٣. افتح [[index.html]] وهي رمادي.** كل حاجة في مكانها، ومربعات الألوان كلها زي بعض.

**٤. اكتب الخمس ألوان على [[:root]] واحفظ.** قبل ما تكتب أي قاعدة تانية، الكيس والشمس هيتلوّنوا: الرسمة كانت مستنية المتغيرات. بعدها باقي الـ [[:root]]، وبعده القواعد.

**٥. آخر حاجة [[js/brands.js]].** ابدأ بكتابة القيم جنب كل مربع، وبعدها زراير التبديل.`,
          done: R`الضغط على براند بيغيّر الصفحة كلها من غير ما ولا قاعدة غير [[:root]] تتلمس، والأرقام المكتوبة جنب كل token بتتحدّث لوحدها، ومفيش ولا لون مكتوب بإيده برّه [[:root]] (اعمل بحث على [[#]] و [[rgb(]] و [[oklch(]] في باقي الملف).`,
          sol: R`~~~css css/style.css
/* كل لون ومسافة وضل مكتوب هنا مرة واحدة. تحت :root مفيش ولا لون مكتوب بالإيد */
:root {
  /* الخمسة دول هم اللي زراير البراند بتغيّرهم */
  --brand: #7a2f5f;
  --brand-soft: #ffdcb8;
  --accent: #e4572e;
  --bg: #fff6ec;
  --ink: #3c1f33;

  /* الباقي ثابت في التلات خطوط */
  --on-brand: white;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 1rem;
  --space-4: 1.5rem;
  --space-5: 2.5rem;
  --space-6: 4rem;

  --radius-sm: 4px;
  --radius-md: 12px;
  --radius-lg: 28px;

  /* كل ضل اتنين فوق بعض: صغير حاد، وكبير ناعم */
  --shadow-1: 0 1px 2px rgb(0 0 0 / 0.16), 0 1px 4px rgb(0 0 0 / 0.1);
  --shadow-2: 0 2px 4px rgb(0 0 0 / 0.12), 0 10px 20px rgb(0 0 0 / 0.12);
  --shadow-3: 0 4px 8px rgb(0 0 0 / 0.1), 0 24px 48px rgb(0 0 0 / 0.2);

  --font-head: "Times New Roman", "Noto Naskh Arabic", serif;
  --font-body: "Segoe UI", system-ui, Tahoma, sans-serif;
}

body { background: var(--bg); color: var(--ink); font-family: var(--font-body); }
h1, h2 { font-family: var(--font-head); color: var(--brand); }

.top { background: var(--brand); color: var(--on-brand); }
.brands button { border: 2px solid var(--on-brand); border-radius: var(--radius-sm); background: transparent; color: inherit; }
.brands button[aria-pressed="true"] { background: var(--on-brand); color: var(--brand); }
.brands button:focus-visible { outline: 3px solid var(--on-brand); outline-offset: 3px; }

.hero { background: var(--brand-soft); }
.btn { padding: var(--space-2) var(--space-4); border-radius: var(--radius-md); background: var(--brand); color: var(--on-brand); }
.btn:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

/* كل مربع بيقول هو أنهي متغير، والقاعدة واحدة للكل */
.chip { background: var(--c); }
.bar { width: var(--w); height: var(--w); background: var(--accent); }
.tile { border: 0; border-radius: var(--r); background: var(--bg); box-shadow: var(--s); }

.font-head { font-family: var(--font-head); }
.font-body { font-family: var(--font-body); }
.foot { background: var(--ink); color: var(--bg); }
~~~

~~~js js/brands.js
// تلات خطوط إنتاج: نفس الخمس متغيرات بقيم تانية
const BRANDS = {
  coffee: { '--brand': '#7a2f5f', '--brand-soft': '#ffdcb8', '--accent': '#e4572e', '--bg': '#fff6ec', '--ink': '#3c1f33' },
  mint:   { '--brand': '#0b6655', '--brand-soft': '#c9ecd9', '--accent': '#e08a1e', '--bg': '#f6fbf4', '--ink': '#12322c' },
  berry:  { '--brand': '#a8144a', '--brand-soft': '#ffd3dd', '--accent': '#3f8f5b', '--bg': '#fff7f7', '--ink': '#3f0c22' },
};
const root = document.documentElement;

// الرقم اللي جنب كل متغير مقري من الصفحة، فهو دايمًا القيمة اللي شغالة دلوقتي
function showValues() {
  for (const el of document.querySelectorAll('[data-token]')) {
    el.textContent = getComputedStyle(root).getPropertyValue(el.dataset.token).trim();
  }
}

const buttons = document.querySelectorAll('[data-brand]');
for (const btn of buttons) {
  btn.addEventListener('click', () => {
    // setProperty على <html> يعني على :root. مفيش قاعدة تانية بتتلمس
    for (const [name, value] of Object.entries(BRANDS[btn.dataset.brand])) root.style.setProperty(name, value);
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === btn));
    showValues();
  });
}
showValues();
~~~

~~~view 760 1100 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: دليل الهوية</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/style.css">
<script src="js/brands.js" defer></script>
</head>
<body>
<header class="top">
  <p class="top-name">دليل الهوية، نسخة ٣</p>
  <div class="brands" role="group" aria-label="خط الإنتاج">
    <button type="button" data-brand="coffee" aria-pressed="true">قهوة</button>
    <button type="button" data-brand="mint" aria-pressed="false">نعناع</button>
    <button type="button" data-brand="berry" aria-pressed="false">توت</button>
  </div>
</header>

<main>
  <section class="hero">
    <div>
      <h1>بُن الصباح</h1>
      <p class="lead">تلات خطوط إنتاج، وكيس واحد. اللي بيتغيّر بينهم خمس ألوان بس، والباقي ثابت: المسافات، والأركان، والظلال، والخطين.</p>
      <p><a class="btn" href="#colors">ابدأ بالألوان</a></p>
    </div>
    <svg class="art" viewBox="0 0 620 460" role="img" aria-label="كيس بن بألوان خط الإنتاج، والشمس طالعة وراه">
      <circle class="f-accent" cx="310" cy="300" r="230"/>
      <path class="f-bg" opacity=".35" d="M310 300L70 60l70-50zM310 300L190 0h84zM310 300L430 0h-84zM310 300L550 60l-70-50zM310 300L0 250v-80z"/>
      <path class="f-brand" d="M0 380q160-70 330-16t290 96H0z"/>
      <path class="f-bg" d="M206 128h208l20 316q-124 22-248 0z"/><path class="f-soft" d="M386 128h28l20 316-34 5z"/><path class="f-ink" d="M206 62h208v72H206z"/><path class="s-accent" d="M206 84h208" stroke-width="7"/>
      <path class="s-ink" d="M236 172h124M258 196h80" stroke-width="10" stroke-linecap="round"/>
      <circle class="f-accent" cx="298" cy="284" r="62"/><path class="f-brand" d="M236 290h124a62 62 0 0 1-124 0z"/><path class="s-bg" d="M242 308h112M254 326h88" stroke-width="6"/>
      <path class="s-brand" d="M228 382h140M250 406h96" stroke-width="8" stroke-linecap="round"/>
      <path class="f-ink" d="M0 430q180-34 620 30H0z"/>
    </svg>
  </section>

  <section id="colors" class="part">
    <h2>الألوان</h2>
    <ul class="swatches">
      <li><span class="chip" style="--c: var(--brand)"></span><b>--brand</b><code data-token="--brand"></code><small>الهيدر والزراير والعناوين</small></li>
      <li><span class="chip" style="--c: var(--brand-soft)"></span><b>--brand-soft</b><code data-token="--brand-soft"></code><small>خلفية الأقسام المهمة</small></li>
      <li><span class="chip" style="--c: var(--accent)"></span><b>--accent</b><code data-token="--accent"></code><small>الشمس، وحلقة الكيبورد</small></li>
      <li><span class="chip" style="--c: var(--bg)"></span><b>--bg</b><code data-token="--bg"></code><small>ورق الصفحة</small></li>
      <li><span class="chip" style="--c: var(--ink)"></span><b>--ink</b><code data-token="--ink"></code><small>الكلام، وقفلة الكيس</small></li>
    </ul>
  </section>

  <section class="part">
    <h2>المسافات</h2>
    <ul class="spaces">
      <li><span class="bar" style="--w: var(--space-1)"></span><b>--space-1</b><code data-token="--space-1"></code></li>
      <li><span class="bar" style="--w: var(--space-2)"></span><b>--space-2</b><code data-token="--space-2"></code></li>
      <li><span class="bar" style="--w: var(--space-3)"></span><b>--space-3</b><code data-token="--space-3"></code></li>
      <li><span class="bar" style="--w: var(--space-4)"></span><b>--space-4</b><code data-token="--space-4"></code></li>
      <li><span class="bar" style="--w: var(--space-5)"></span><b>--space-5</b><code data-token="--space-5"></code></li>
      <li><span class="bar" style="--w: var(--space-6)"></span><b>--space-6</b><code data-token="--space-6"></code></li>
    </ul>
  </section>

  <section class="part">
    <h2>الأركان والظلال</h2>
    <ul class="tiles">
      <li class="tile" style="--r: var(--radius-sm); --s: var(--shadow-1)"><b>للخانات</b><code>--radius-sm <span data-token="--radius-sm"></span></code><code>--shadow-1</code></li>
      <li class="tile" style="--r: var(--radius-md); --s: var(--shadow-2)"><b>للكروت</b><code>--radius-md <span data-token="--radius-md"></span></code><code>--shadow-2</code></li>
      <li class="tile" style="--r: var(--radius-lg); --s: var(--shadow-3)"><b>للنوافذ</b><code>--radius-lg <span data-token="--radius-lg"></span></code><code>--shadow-3</code></li>
    </ul>
  </section>

  <section class="part fonts">
    <h2>الخطوط</h2>
    <div class="font-head"><p class="sample">أول كوباية قبل الشمس</p><code>--font-head: <span data-token="--font-head"></span></code></div>
    <div class="font-body"><p class="sample">بنحمّص كل يوم الفجر، ونكتب تاريخ التحميص على الكيس بخط الإيد.</p><code>--font-body: <span data-token="--font-body"></span></code></div>
  </section>
</main>

<footer class="foot"><p>الدليل ده صفحة شغالة، مش صورة: كل رقم مكتوب هنا مقري من الـ CSS وقت ما الصفحة فتحت.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:**

- هيدر بلون البراند وفيه التلات زراير، و «قهوة» هو المليان.
- كيس بن كبير والشمس وراه، وتحته الخمس ألوان شريط واحد من الحافة للحافة، وتحت كل لون اسمه وقيمته وبيتستخدم فين.
- ست مربعات بيكبروا للمسافات، وتلات كروت كل واحد أركانه وضله أكبر، وسطرين بالخطين.
- دوس «نعناع»: الصفحة كلها تخضر، والكيس والشمس معاها، والقيم اللي تحت الألوان تتغيّر.

**ليه الصفحة كلها بتتغيّر:** كل قاعدة تحت [[:root]] بتقرا متغير. والزرار بيعمل [[root.style.setProperty('--brand', ...)]] على [[<html>]]، وده هو [[:root]]. القيمة الجديدة بتتورث لكل عنصر، فخمس قيم كفاية. ورسمة الكيس كمان: مكتوبة جوه الـ HTML وألوانها [[var()]]. لو كانت ملف [[<img>]] مكانتش هتشوف متغيرات الصفحة.

**[[style="--c: var(--brand)"]] في الـ HTML:** كل المربعات نفس الـ class. كل واحد بيقول هو أنهي متغير **بالاسم**، والقاعدة [[.chip { background: var(--c) }]] مكتوبة مرة واحدة.

**القيم المكتوبة:** ‏[[getPropertyValue('--brand')]] بيرجّع المتغير زي ما هو مكتوب ([[#7a2f5f]])، مش متحوّل لـ [[rgb]] زي الخصايص العادية. و [[.trim()]] بتشيل أي مسافة في أوله.

**الظلال:** الصغير الحاد بيقول إن الكارت لازق في حاجة، والكبير الناعم بيقول إنه مرفوع. واحد لوحده شكله ناقص.

**[[aria-pressed]]:** بيقول لقارئ الشاشة مين المختار. والـ CSS بيلوّن المختار من نفس الـ attribute، فالشكل والمعنى مينفعش يختلفوا.

**[[--on-brand]] مش من الخمسة:** الأبيض مقروء على التلات ألوان الغامقة. لو زوّدت خط لون برانده فاتح (أصفر مثلًا)، ضيفه للخمسة وخلّيه غامق في الخط ده.

~~~text القياس من Chrome
أول فتحة (قهوة)   #7a2f5f #ffdcb8 #e4572e #fff6ec #3c1f33    لون h2: rgb(122, 47, 95)
بعد «نعناع»        #0b6655 #c9ecd9 #e08a1e #f6fbf4 #12322c    لون h2: rgb(11, 102, 85)
بعد «توت»          #a8144a #ffd3dd #3f8f5b #fff7f7 #3f0c22    لون h2: rgb(168, 20, 74)
                   aria-pressed: false,false,true
                   style على <html>: --brand: #a8144a; --brand-soft: #ffd3dd; --accent: #3f8f5b; --bg: #fff7f7; --ink: #3f0c22;
المسافات           0.25rem 0.5rem 1rem 1.5rem 2.5rem 4rem
بحث على # و rgb( و oklch( في style.css بعد :root: ولا واحد
axe في التلات خطوط: 0 violations
~~~` },
        { lvl: "متوسط",
          dir: "club-hero",
          t: R`هيرو بيملا الشاشة صح على الموبايل`,
          site: 1,
          pic: "club-hero",
          what: R`نادي كتاب متخيل اسمه «صفحة»: بيتقابلوا كل خميس على كليم، وفي النص ترابيزة وشاي. أول شاشة لازم تملا الموبايل بالظبط، والزرار باين فيها **من غير سكرول**. الـ HTML والكليم وأماكن العناصر جاهزين، ومقاساتها شغلك في [[css/style.css]]:
• [[.hero]]: ‏[[min-height: 100svh]]، وقبلها [[100vh]] احتياطي. والمسافات اللي فوق وتحت بـ [[clamp()]] في متغير.
• الهالة: تلات [[radial-gradient]] ألوانهم متغيرات، كأن في نور على الكليم. وشريط النقشة اللي تحت ([[images/border.svg]]) أول طبقة في نفس الـ [[background]].
• [[.hero__title]]: ‏[[clamp()]] كبير، وعرضه بالكتير [[14ch]]. و [[.hero__cta]]: زرار غامق، والـ padding بتاعه بالـ [[em]].
• [[.app-shell]] (شاشة التطبيق تحت): طولها [[100dvh]] وقبلها [[100vh]]. الشريطين ثابتين، والليستة بس هي اللي بتتحرك.
• ومن غير ولا [[100vw]] في الملف.
من دروس «dvh» و «clamp()» و «CSS variables».`,
          tree: R`club-hero/ | فولدر الموقع
  index.html | الهيرو، وشاشة التطبيق، وحجز القعدة الجاية. جاهزة
  css/ | ملفات الشكل، وهنا ملفين
    layout.css | أماكن العناصر، وألوان الأقسام اللي تحت. جاهز ومتلمسهوش | على الموبايل الكليم بياخد «المكان اللي فاضل» تحت الزرار. عشان كده طول الهيرو اللي انت هتكتبه هو اللي هيحدد حجمه
    style.css | مقاسات الهيرو والهالة وشاشة التطبيق. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    rug.svg | الكليم والترابيزة من فوق
    border.svg | معيّن واحد من النقشة | صورة صغيرة بتتكرر بالعرض، فالشريط بيمشي على أي عرض شاشة`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/style.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نادي «صفحة» للقراءة</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<main>
<section class="hero">
  <div class="hero__text">
    <p class="hero__tag">نادي «صفحة» للقراءة</p>
    <h1 class="hero__title">كتاب كل شهر، وقعدة كل خميس</h1>
    <p>بنقرا نفس الكتاب ونتقابل نتكلم عنه. مفيش امتحانات ولا واجب.</p>
    <a class="hero__cta" href="#join">انضم</a>
  </div>
  <img class="hero__art" src="images/rug.svg" alt="ترابيزة مدورة على كليم، عليها أربع كتب مفتوحة وأربع كوبايات شاي، وقطة نايمة على الطرف" width="640" height="600">
</section>

<section class="app">
  <div class="app__text">
    <h2>كتب السنة في جيبك</h2>
    <p>التطبيق بيفتح على ليستة الكتب على طول. الشريطين اللي فوق وتحت ثابتين، والكتب بس هي اللي بتتحرك.</p>
    <p>علّم على الكتاب لما تخلصه، وهتلاقي ميعاد القعدة اللي بعده جاهز تحت.</p>
  </div>
  <div class="app-shell">
    <header class="app-shell__bar"><b>كتب السنة</b> <span>خلصت ٤ من ٨</span></header>
    <ul class="app-shell__list" tabindex="0" aria-label="كتب السنة، بتتحرك بالأسهم">
      <li><span class="cover cover--a"></span><p><b>الطريق للبحر</b><br>رواية، يناير</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--b"></span><p><b>حكايات الحارة</b><br>قصص قصيرة، فبراير</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--c"></span><p><b>دفتر السفر</b><br>رحلات، مارس</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--d"></span><p><b>شاي بالنعناع</b><br>رواية، أبريل</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--e"></span><p><b>مدينة من ورق</b><br>رواية، مايو</p></li>
      <li><span class="cover cover--b"></span><p><b>آخر قطر</b><br>رواية بوليسية، يونيو</p></li>
      <li><span class="cover cover--a"></span><p><b>الشباك اللي فوق</b><br>رواية، يوليو</p></li>
      <li><span class="cover cover--c"></span><p><b>صندوق الجوابات</b><br>رسايل، أغسطس</p></li>
    </ul>
    <footer class="app-shell__bar"><span>القعدة الجاية</span> <b>الخميس ٧ مساءً</b></footer>
  </div>
</section>

<section class="join" id="join">
  <div>
    <h2>القعدة الجاية</h2>
    <p>الخميس الساعة ٧، على سطح العمارة. الكتاب: «مدينة من ورق». هات كوبايتك، والشاي علينا.</p>
  </div>
  <form action="#join">
    <label for="name">اسمك</label>
    <input id="name" name="name" autocomplete="name" required>
    <button class="hero__cta">احجزلي مكان</button>
  </form>
</section>
</main>
</body>
</html>
~~~

~~~css css/layout.css
/* جاهز، متلمسهوش: أماكن العناصر، وألوان الأقسام اللي تحت.
   مقاسات الهيرو والهالة وشاشة التطبيق مش هنا: دول شغلك في css/style.css. */
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: #fbeed7; color: #2a0f1e; font: 18px/1.7 "Segoe UI", system-ui, Tahoma, sans-serif }
h1, h2, p, ul { margin: 0; padding: 0 }
h1, h2 { line-height: 1.15; font-weight: 900 }
img { display: block; max-width: 100%; height: auto }
ul { list-style: none }

/* الكلام على ناحية والكليم على الناحية التانية. وعلى الموبايل الكليم بياخد المكان اللي فاضل تحت الزرار */
.hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; background: #ddd url("../images/border.svg") center bottom / 64px repeat-x }
.hero__text { display: grid; justify-items: start; gap: 18px; max-width: 580px; margin-inline-start: auto; padding-bottom: 32px }
.hero__tag { font-weight: 700 }
.hero__art { width: min(100%, 78vh); max-height: 100%; margin: auto; padding-bottom: 32px }
.hero__cta { display: inline-block; border: 0; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer }

.app { display: grid; grid-template-columns: 1fr minmax(0, 430px); align-items: center; gap: 48px; max-width: 1120px; margin: auto; padding: 72px 20px }
.app__text { display: grid; gap: 16px; max-width: 26em }
.app h2, .join h2 { font-size: clamp(30px, 4.4vw, 52px) }
.app-shell { background: #fff }
.app-shell__bar { display: flex; justify-content: space-between; padding: 14px 20px; background: #23315c; color: #fff }
.app-shell__list li { display: flex; align-items: center; gap: 16px; padding: 14px 20px; border-bottom: 1px solid #ecdcc2 }
.app-shell__list p { flex: 1; line-height: 1.5 }
.app-shell__list:focus-visible { outline: 4px solid #f4b23c; outline-offset: -4px }
.cover { width: 48px; height: 68px; background: linear-gradient(#fbeed7, #fbeed7) center 14px / 26px 5px no-repeat, linear-gradient(to left, #0004 6px, #0000 6px), var(--c) }
.cover--a { --c: #2f7f79 } .cover--b { --c: #a62639 } .cover--c { --c: #b86a10 } .cover--d { --c: #4c6b2f } .cover--e { --c: #23315c }
.read { padding: 0 12px; border: 2px solid #2f7f79; color: #1f625d; font-size: 15px; font-weight: 700 }

.join { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 64px; padding: 56px max(20px, (100% - 1080px) / 2) 104px; background: #23315c url("../images/border.svg") center bottom / 64px repeat-x; color: #fbeed7 }
.join form { display: grid; gap: 8px; align-content: start; justify-items: start }
.join .hero__cta { background: #f4b23c; color: #2a0f1e }
.join label { font-weight: 700 }
.join input { width: 100%; padding: 10px 14px; border: 0; background: #fff; color: #2a0f1e; font: inherit }
.join input:focus-visible { outline: 4px solid #f4b23c }

@media (max-width: 760px) {
  body { font-size: 17px }
  .hero { display: flex; flex-direction: column; align-items: stretch }
  .hero__text { gap: 12px; margin: 0; padding: 0 }
  .hero__art { flex: 1 1 0px; width: 100%; min-height: 0; object-fit: contain; padding: 14px 0 32px }
  .app, .join { grid-template-columns: minmax(0, 1fr); gap: 28px }
  .app { padding-block: 48px }
}
~~~

~~~svg images/rug.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 600" width="640" height="600">
  <defs>
    <pattern id="k" width="80" height="60" patternUnits="userSpaceOnUse"><path d="M0 0h80v60H0z" fill="#a62639"/><path d="M40 4l32 26-32 26L8 30z" fill="#f4b23c"/><path d="M40 14l20 16-20 16-20-16z" fill="#23315c"/><path d="M40 23l9 7-9 7-9-7z" fill="#fbeed7"/><path d="M0 22l8 8-8 8zM80 22l-8 8 8 8z" fill="#2f7f79"/></pattern>
    <pattern id="z" width="32" height="28" patternUnits="userSpaceOnUse"><path d="M0 0h32v28H0z" fill="#23315c"/><path d="M0 28L16 4l16 24z" fill="#fbeed7"/></pattern>
  </defs>
  <g transform="rotate(-7 320 300)">
    <path d="M52 60v480M588 60v480" stroke="#fbeed7" stroke-width="34" stroke-dasharray="5 7"/>
    <rect x="64" y="56" width="512" height="488" fill="#23315c"/><rect x="64" y="64" width="512" height="28" fill="url(#z)"/><rect x="64" y="508" width="512" height="28" fill="url(#z)"/>
    <rect x="80" y="100" width="480" height="400" fill="url(#k)"/>
  </g>
  <g transform="translate(320 64) rotate(-3)"><rect x="-62" y="-44" width="124" height="88" rx="20" fill="#2f7f79"/><path d="M-62 0L0-44 62 0 0 44z" fill="#fbeed7"/><path d="M-26 0L0-19 26 0 0 19z" fill="#2f7f79"/></g><g transform="translate(88 300) rotate(84)"><rect x="-62" y="-44" width="124" height="88" rx="20" fill="#f4b23c"/><path d="M-62 0L0-44 62 0 0 44z" fill="#a62639"/><path d="M-26 0L0-19 26 0 0 19z" fill="#f4b23c"/></g><g transform="translate(560 286) rotate(96)"><rect x="-62" y="-44" width="124" height="88" rx="20" fill="#fbeed7"/><path d="M-62 0L0-44 62 0 0 44z" fill="#23315c"/><path d="M-26 0L0-19 26 0 0 19z" fill="#fbeed7"/></g><g transform="translate(336 546) rotate(4)"><rect x="-62" y="-44" width="124" height="88" rx="20" fill="#23315c"/><path d="M-62 0L0-44 62 0 0 44z" fill="#f4b23c"/><path d="M-26 0L0-19 26 0 0 19z" fill="#23315c"/></g>
  <circle cx="326" cy="310" r="158" fill="#2a0f1e" opacity=".28"/><circle cx="320" cy="300" r="156" fill="#8a4b2a"/><circle cx="320" cy="300" r="140" fill="#a8623a"/><path d="M196 250q124-28 248 0M182 300q138-22 276 0M196 354q124-22 248 0" stroke="#8a4b2a" stroke-width="4" fill="none"/>
  <g transform="translate(320 212) rotate(3)"><path d="M-50-32h100v66h-100z" fill="#2f7f79"/><path d="M-46-35Q-20-42 0-32q20-10 46-3v62Q20 22 0 31q-20-9-46-4z" fill="#fbeed7"/><path d="M0-32v63" stroke="#d8c3a5" stroke-width="3"/><path d="M-37-20h26M-37-9h26M-37 2h20M12-20h26M12-9h26M12 2h26M12 13h16" stroke="#c4a98a" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(232 308) rotate(82)"><path d="M-50-32h100v66h-100z" fill="#a62639"/><path d="M-46-35Q-20-42 0-32q20-10 46-3v62Q20 22 0 31q-20-9-46-4z" fill="#fbeed7"/><path d="M0-32v63" stroke="#d8c3a5" stroke-width="3"/><path d="M-37-20h26M-37-9h26M-37 2h20M12-20h26M12-9h26M12 2h26M12 13h16" stroke="#c4a98a" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(412 318) rotate(-86)"><path d="M-50-32h100v66h-100z" fill="#23315c"/><path d="M-46-35Q-20-42 0-32q20-10 46-3v62Q20 22 0 31q-20-9-46-4z" fill="#fbeed7"/><path d="M0-32v63" stroke="#d8c3a5" stroke-width="3"/><path d="M-37-20h26M-37-9h26M-37 2h20M12-20h26M12-9h26M12 2h26M12 13h16" stroke="#c4a98a" stroke-width="4" stroke-linecap="round"/></g><g transform="translate(318 398) rotate(184)"><path d="M-50-32h100v66h-100z" fill="#f4b23c"/><path d="M-46-35Q-20-42 0-32q20-10 46-3v62Q20 22 0 31q-20-9-46-4z" fill="#fbeed7"/><path d="M0-32v63" stroke="#d8c3a5" stroke-width="3"/><path d="M-37-20h26M-37-9h26M-37 2h20M12-20h26M12-9h26M12 2h26M12 13h16" stroke="#c4a98a" stroke-width="4" stroke-linecap="round"/></g>
  <g transform="translate(258 238)"><circle r="24" fill="#fbeed7"/><circle r="24" fill="none" stroke="#a62639" stroke-width="3" stroke-dasharray="6 5"/><circle r="15" fill="#fff"/><circle r="12" fill="#a8431c"/><path d="M-6-4a8 8 0 0 1 9-4" stroke="#f3b98a" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(392 242)"><circle r="24" fill="#fbeed7"/><circle r="24" fill="none" stroke="#a62639" stroke-width="3" stroke-dasharray="6 5"/><circle r="15" fill="#fff"/><circle r="12" fill="#a8431c"/><path d="M-6-4a8 8 0 0 1 9-4" stroke="#f3b98a" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(396 394)"><circle r="24" fill="#fbeed7"/><circle r="24" fill="none" stroke="#a62639" stroke-width="3" stroke-dasharray="6 5"/><circle r="15" fill="#fff"/><circle r="12" fill="#a8431c"/><path d="M-6-4a8 8 0 0 1 9-4" stroke="#f3b98a" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(244 378)"><circle r="24" fill="#fbeed7"/><circle r="24" fill="none" stroke="#a62639" stroke-width="3" stroke-dasharray="6 5"/><circle r="15" fill="#fff"/><circle r="12" fill="#a8431c"/><path d="M-6-4a8 8 0 0 1 9-4" stroke="#f3b98a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
  <circle cx="320" cy="304" r="38" fill="#f4b23c"/><circle cx="320" cy="304" r="27" fill="#ffe3a3"/><circle cx="320" cy="304" r="12" fill="#fff"/>
  <g transform="translate(516 470) rotate(-18)"><path d="M-46 6a46 38 0 1 1 92 0 46 34 0 0 1-92 0z" fill="#e98b3a"/><path d="M-30 26q34 20 66-6" stroke="#fbeed7" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="-26" cy="-8" r="21" fill="#e98b3a"/><path d="M-44-18l-2-18 15 9zM-14-26l12-13 3 18z" fill="#e98b3a"/><path d="M-36-6q4 4 8 0M-22-9q4 4 8 0" stroke="#2a0f1e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8-30q6 10 2 18M24-24q6 10 2 18" stroke="#c2651f" stroke-width="6" stroke-linecap="round" fill="none"/></g>
</svg>
~~~

~~~svg images/border.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 48" width="96" height="48"><path d="M0 0h96v48H0z" fill="#23315c"/><path d="M48 4l28 20-28 20-28-20z" fill="#f4b23c"/><path d="M48 14l14 10-14 10-14-10z" fill="#a62639"/><path d="M0 4l14 20L0 44zM96 4L82 24l14 20z" fill="#fbeed7"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[club-hero.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[club-hero]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd club-hero
ni css/style.css
code .
~~~

~~~bash
cd club-hero
touch css/style.css
code .
~~~

**٣. افتح [[index.html]] على مقاس موبايل:** ‏[[F12]] وبعدها [[Ctrl+Shift+M]]، واختار 375×667. الهيرو على قد كلامه، والكليم مضغوط في 46px.

**٤. اكتب سطرين الطول بس واحفظ.** الهيرو يملا الشاشة والكليم يظهر في المكان اللي فاضل. بعدها الهالة، والعنوان، والزرار، وآخر حاجة [[.app-shell]].`,
          done: R`على موبايل حقيقي (أو DevTools بأبعاد 375×667 و 360×640) الزرار ظاهر من غير scroll، ومفيش [[100vw]] في الملف ولا scroll أفقي، وعنوان الهيرو مبيعدّيش سطرين على 320px. وفي شاشة التطبيق: اسحب الكتب، والشريطين يفضلوا مكانهم.`,
          sol: R`~~~css css/style.css
:root {
  --base: #f0785a;
  --ink: #2a0f1e;
  --glow-1: rgb(255 219 130 / 0.95);
  --glow-2: rgb(255 176 150 / 0.8);
  --glow-3: rgb(232 72 85 / 0.7);
  --cta: #2a0f1e;
  --on-cta: #ffe9c4;
  --space-hero: clamp(1.25rem, 0.75rem + 3vw, 4.5rem);
}

.hero {
  /* السطر الأول للمتصفح اللي ميعرفش svh. والتاني = الشاشة وأشرطة المتصفح ظاهرة:
     أصغر حالة ليها، فالزرار باين قبل أي سكرول */
  min-height: 100vh;
  min-height: 100svh;
  padding-block: var(--space-hero);
  padding-inline: clamp(1rem, 4vw, 4rem);
  color: var(--ink);
  background:
    url("../images/border.svg") center bottom / 64px repeat-x,
    radial-gradient(circle at 25% 45%, var(--glow-1), transparent 42%),
    radial-gradient(circle at 92% 8%, var(--glow-2), transparent 45%),
    radial-gradient(circle at 60% 110%, var(--glow-3), transparent 50%),
    var(--base);
}

.hero__title { max-width: 14ch; font-size: clamp(1.9rem, 1.1rem + 4vw, 4.75rem); }

.hero__cta {
  padding: 0.7em 2em;
  background: var(--cta);
  color: var(--on-cta);
  font-size: clamp(1.1rem, 1rem + 0.5vw, 1.4rem);
}
.hero__cta:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

/* شاشة تطبيق كاملة: dvh بيمشي مع أشرطة المتصفح وهي بتظهر وتختفي، فالشريط اللي تحت دايمًا باين */
.app-shell {
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  border: 10px solid var(--ink);
  border-radius: 34px;
  overflow: hidden;
}
.app-shell__bar { flex: none; }
.app-shell__list { flex: 1; overflow-y: auto; }
~~~

~~~view 700 780 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نادي «صفحة» للقراءة</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<main>
<section class="hero">
  <div class="hero__text">
    <p class="hero__tag">نادي «صفحة» للقراءة</p>
    <h1 class="hero__title">كتاب كل شهر، وقعدة كل خميس</h1>
    <p>بنقرا نفس الكتاب ونتقابل نتكلم عنه. مفيش امتحانات ولا واجب.</p>
    <a class="hero__cta" href="#join">انضم</a>
  </div>
  <img class="hero__art" src="images/rug.svg" alt="ترابيزة مدورة على كليم، عليها أربع كتب مفتوحة وأربع كوبايات شاي، وقطة نايمة على الطرف" width="640" height="600">
</section>

<section class="app">
  <div class="app__text">
    <h2>كتب السنة في جيبك</h2>
    <p>التطبيق بيفتح على ليستة الكتب على طول. الشريطين اللي فوق وتحت ثابتين، والكتب بس هي اللي بتتحرك.</p>
    <p>علّم على الكتاب لما تخلصه، وهتلاقي ميعاد القعدة اللي بعده جاهز تحت.</p>
  </div>
  <div class="app-shell">
    <header class="app-shell__bar"><b>كتب السنة</b> <span>خلصت ٤ من ٨</span></header>
    <ul class="app-shell__list" tabindex="0" aria-label="كتب السنة، بتتحرك بالأسهم">
      <li><span class="cover cover--a"></span><p><b>الطريق للبحر</b><br>رواية، يناير</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--b"></span><p><b>حكايات الحارة</b><br>قصص قصيرة، فبراير</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--c"></span><p><b>دفتر السفر</b><br>رحلات، مارس</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--d"></span><p><b>شاي بالنعناع</b><br>رواية، أبريل</p><span class="read">اتقرا</span></li>
      <li><span class="cover cover--e"></span><p><b>مدينة من ورق</b><br>رواية، مايو</p></li>
      <li><span class="cover cover--b"></span><p><b>آخر قطر</b><br>رواية بوليسية، يونيو</p></li>
      <li><span class="cover cover--a"></span><p><b>الشباك اللي فوق</b><br>رواية، يوليو</p></li>
      <li><span class="cover cover--c"></span><p><b>صندوق الجوابات</b><br>رسايل، أغسطس</p></li>
    </ul>
    <footer class="app-shell__bar"><span>القعدة الجاية</span> <b>الخميس ٧ مساءً</b></footer>
  </div>
</section>

<section class="join" id="join">
  <div>
    <h2>القعدة الجاية</h2>
    <p>الخميس الساعة ٧، على سطح العمارة. الكتاب: «مدينة من ورق». هات كوبايتك، والشاي علينا.</p>
  </div>
  <form action="#join">
    <label for="name">اسمك</label>
    <input id="name" name="name" autocomplete="name" required>
    <button class="hero__cta">احجزلي مكان</button>
  </form>
</section>
</main>
</body>
</html>
~~~

**هتشوف إيه:**

- شاشة كاملة مرجاني، وفي حتة منها نور أصفر، وعليها كليم فيه أربع كتب مفتوحة وشاي وقطة نايمة.
- على الموبايل: الكلام والزرار فوق، والكليم مالي اللي فاضل، وشريط النقشة لازق في آخر الشاشة.
- تحتها شاشة تطبيق بطول الموبايل: شريط فوق، وشريط تحت فيه القعدة الجاية، والكتب بتتحرك بينهم.

**[[100vh]] ثم [[100svh]]:** نفس الخاصية مرتين، والمتصفح بياخد آخر سطر يفهمه. القديم مبيعرفش [[svh]]، فبيرمي السطر التاني ويفضل على الأول.

**ليه مش [[100vh]] بس:** على الموبايل [[vh]] محسوب كأن شريط العنوان مستخبي. فأول ما الصفحة تفتح والشريط ظاهر، آخر الهيرو بيبقى تحت الشاشة.

**التلات وحدات:**

- [[svh]] (small): الشاشة وأشرطة المتصفح **ظاهرة**. للهيرو: اللي فيه باين من أول لحظة.
- [[lvh]] (large): والأشرطة **مستخبية**. هي نفس [[vh]].
- [[dvh]] (dynamic): بتتغيّر مع الأشرطة. لشاشة التطبيق، عشان الشريط اللي تحت يفضل باين. ومش للهيرو: الصفحة هتتهز وانت بتسحب.

**[[.app-shell]]:** الشريطين [[flex: none]] (على قد كلامهم)، والليستة [[flex: 1]] (الباقي) و [[overflow-y: auto]] (السحب جواها هي). والليستة عليها [[tabindex="0"]] في الـ HTML عشان اللي على الكيبورد يحرّكها بالأسهم.

**الهالة:** كل [[radial-gradient]] لون شفاف في النص بيختفي قبل ما يوصل للحافة (عند 42% لـ 50%). الأولى في القايمة هي اللي فوق، واللون السادة [[var(--base)]] آخر واحدة. والكلام غامق على كل الدرجات: قست أغمق نقطة ورا الكلام وطلعت 5.64:1.

**مفيش [[100vw]]:** ‏[[vw]] بيشمل عرض شريط السكرول. جرّبت [[width: 100vw]] على الهيرو على الكمبيوتر: الشباك 1280 والصفحة 1265، فطلع سكرول بالعرض 15px. القسم بياخد العرض كله لوحده من غير ما تكتب حاجة.

**[[max-width: 14ch]]:** ‏[[ch]] عرض حرف الصفر في الخط ده. العنوان بيكسر بعد «شهر،» على كل الشاشات، من غير [[<br>]].

~~~text القياس من Chrome (أبعاد موبايل)
            الزرار بيخلص عند   الهيرو   العنوان            .app-shell   scrollWidth
375×667     276                667      32.6px، سطرين      667          375
360×640     274                640      32px، سطرين        640          360
320×568     269                568      30.4px، سطرين      568          320
1200×760    531                760      65.6px، سطرين      760          1200

375×667 وشاشة التطبيق قدامك: الشريط اللي فوق عند 10 واللي تحت بيخلص عند 657
بعد ما سحبت الكتب 200px: نفس الرقمين
بحث على 100vw في style.css: مفيش     axe: 0 violations
~~~

**حدود القياس:** DevTools مبيعملش شريط عنوان بيظهر ويستخبى، فالتلات وحدات بيطلعوا فيه نفس الرقم. عشان تشوف الفرق افتح الصفحة من موبايل حقيقي: شغّل [[npx serve]] على الكمبيوتر، وافتح عنوانه من موبايل على نفس الـ Wi-Fi.` },
        { lvl: "كبير",
          dir: "coffee-ds",
          t: R`design system صغير لمتجر قهوة متخيل`,
          site: 1,
          pic: "coffee-ds",
          what: R`دلوقتي المحل نفسه: موقع «بُن الصباح» من أربع صفحات (المحل، والسلة، وتأكيد الطلب، وصفحة بتعرض المكوّنات). الـ HTML والرسومات والأماكن جاهزين، ومفيش ولا مكوّن ليه شكل. هتعمل النظام اللي الصفحات الأربعة ماشية عليه، في تلات ملفات:
• [[css/tokens.css]]، طبقتين. الأولى ألوان خام ([[--coffee-700]] وأخواتها، والرمادي، والأخضر والكهرماني والأحمر). والتانية أسامي **بالمعنى**: ‏[[--color-bg]] و [[--color-surface]] و [[--color-fg]] و [[--color-brand]] و [[--color-success-soft]] و [[--color-success-text]] وزيهم للتحذير والخطأ. ومعاهم مسافات، وأركان، وظلال، و [[--z-header]] و [[--z-modal]] بدل أرقام z-index عشوائية، و [[--ease]] للحركة.
• [[css/components.css]]: مكوّنات بتقرا الأسامي بس: الهيدر اللازق، والزرار بأنواعه، وشارات الحالة (soft و solid)، وكارت المنتج، والخانة بحلقة focus من متغير، والتنبيه.
• الوضع الغامق بيعيد تعريف الأسامي **بس** جوه [[ [data-theme="dark"] ]]. و [[js/theme.js]] بيبدّل ويفتكر الاختيار في الأربع صفحات.
يجمع الوحدة دي مع وحدة «CSS: مين بيكسب»: التوكنز في [[@layer tokens]] والمكوّنات في [[@layer components]]، والأسامي BEM.`,
          tree: R`coffee-ds/ | فولدر الموقع
  index.html | المحل: الهيرو والمنتجات. جاهزة
  cart.html | السلة، والطلبات اللي فاتت، وفورم التوصيل. جاهزة
  done.html | الطلب اتسجّل وحالته. جاهزة
  system.html | كل مكوّن لوحده وجنبه المتغيرات اللي بيقراها. جاهزة | اللي هيزوّد صفحة جديدة بيبص هنا الأول، بدل ما يخترع زرار سابع
  css/ | ملفات الشكل، وهنا تلاتة | كل ملف ليه سبب واحد يتغيّر عشانه: التصميم اتنقل من مكانه، أو لون المحل اتغيّر، أو مكوّن اتعدّل
    layout.css | الأماكن، وترتيب الطبقات. جاهز ومتلمسهوش | أول سطر فيه [[@layer reset, layout, tokens, components]]: الترتيب ده بيحدد مين يكسب، مهما كان مين اتربط الأول
    tokens.css | الألوان الخام، والأسامي، والمقاسات، والوضع الغامق. انت اللي بتعمله | الملف الوحيد اللي مكتوب فيه لون
    components.css | الهيدر والزرار والشارة والكارت والخانة والتنبيه. انت اللي بتعمله
  js/ | الكود اللي بيشتغل في المتصفح
    theme.js | الوضع الغامق. انت اللي بتعمله | مربوط في الـ [[head]] من غير [[defer]]: لازم يشتغل قبل ما الصفحة تترسم
  images/ | صور المنتجات، جاهزة. كل صورة بخلفيتها، فبتنفع في الوضعين
    turkish.svg | كنكة وفنجان
    espresso.svg | كيس الإسبريسو
    filter.svg | قمع ودورق
    hazelnut.svg | كيس البندق
    cardamom.svg | برطمان الحبهان
    mug.svg | المج`,
          ready: R`الفولدر فيه كل حاجة ما عدا التلات ملفات بتوعك. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: المحل</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/theme.js"></script>
</head>
<body>
<header class="header">
  <a class="header__logo" href="index.html">بُن الصباح</a>
  <nav aria-label="الموقع">
    <ul class="menu">
      <li><a href="index.html" aria-current="page">المحل</a></li>
      <li><a href="cart.html">السلة</a></li>
      <li><a href="system.html">المكوّنات</a></li>
    </ul>
  </nav>
  <button type="button" class="btn btn--ghost" id="theme" aria-pressed="false">الوضع الغامق</button>
</header>
<main>
  <section class="hero">
    <div class="hero__text">
      <h1>اتحمّص الفجر، ويوصلك قبل الضهر</h1>
      <p>اختار البن والطحنة، والباقي علينا. الكيس عليه تاريخ التحميص مكتوب بالإيد.</p>
      <p class="row"><a class="btn" href="#shop">شوف البن</a> <a class="btn btn--soft" href="cart.html">كمّل طلبك</a></p>
    </div>
    <svg class="scene" viewBox="0 0 620 400" role="img" aria-label="محمصة بُن الصباح في الشارع">
      <circle class="sun" cx="150" cy="120" r="66"/>
      <path class="hill" d="M0 300q150-90 330-40 210 60 290 140H0z"/>
      <path class="wall" d="M210 130h330v232H210z"/><path class="roof" d="M190 108h370v30H190z"/>
      <path class="sign" d="M236 152h278v42H236z"/><path class="sign-line" d="M300 173h150"/>
      <path class="lamp" d="M238 224h150v92H238zM420 214h88v148h-88z"/>
      <path class="frame" d="M238 224h150v92H238zM313 224v92M238 268h150M420 214h88v148h-88zM432 292v18"/>
      <path class="roof" d="M226 206h174l12 26H214z"/>
      <path class="ground" d="M0 356q300-16 620 44H0z"/>
      <g class="roof"><path d="M72 356V262h8v94z"/><circle cx="76" cy="246" r="40"/><path d="M566 356v-60h6v60zM552 280h34v18h-34z"/></g>
      <path class="steam" d="M560 268q-10-14 0-26t0-24M578 268q-10-14 0-26t0-24"/>
    </svg>
  </section>

  <section class="part" id="shop">
    <h2>البن والأدوات</h2>
    <p class="alert alert--warning">التوصيل النهارده متأخر ساعة بسبب الزحمة.</p>
    <ul class="cards">
    <li class="card">
      <img src="images/turkish.svg" alt="" width="400" height="300">
      <h3 class="card__title">تركي محوّج</h3>
      <p class="card__note">ربع كيلو، تحميص وسط، بالحبهان</p>
      <p class="card__price">١٨٠ جنيه</p>
      <span class="badge badge--solid badge--success">الأكتر طلبًا</span>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/espresso.svg" alt="" width="400" height="300">
      <h3 class="card__title">إسبريسو بلند</h3>
      <p class="card__note">ربع كيلو، تحميص غامق</p>
      <p class="card__price">٢٤٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/filter.svg" alt="" width="400" height="300">
      <h3 class="card__title">قهوة فلتر</h3>
      <p class="card__note">ربع كيلو، تحميص فاتح</p>
      <p class="card__price">٢١٠ جنيه</p>
      <span class="badge badge--warning">باقي ٤ أكياس</span>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/hazelnut.svg" alt="" width="400" height="300">
      <h3 class="card__title">فرنساوي بالبندق</h3>
      <p class="card__note">ربع كيلو، تحميص وسط</p>
      <p class="card__price">٢٢٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/cardamom.svg" alt="" width="400" height="300">
      <h3 class="card__title">حبهان مطحون</h3>
      <p class="card__note">برطمان ٥٠ جرام</p>
      <p class="card__price">٧٥ جنيه</p>
      <span class="badge badge--danger">خلص</span>
      <a class="btn btn--ghost" href="cart.html">نبّهني لما يرجع</a>
    </li>
    <li class="card">
      <img src="images/mug.svg" alt="" width="400" height="300">
      <h3 class="card__title">مج الصباح</h3>
      <p class="card__note">سيراميك، ٣٠٠ مللي</p>
      <p class="card__price">١٢٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    </ul>
  </section>
</main>
<footer class="foot">
  <p><b>بُن الصباح</b> بنحمّص كل يوم الساعة ٥ الفجر.</p>
  <p>التوصيل جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
</footer>
</body>
</html>
~~~

~~~html cart.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: السلة</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/theme.js"></script>
</head>
<body>
<header class="header">
  <a class="header__logo" href="index.html">بُن الصباح</a>
  <nav aria-label="الموقع">
    <ul class="menu">
      <li><a href="index.html">المحل</a></li>
      <li><a href="cart.html" aria-current="page">السلة</a></li>
      <li><a href="system.html">المكوّنات</a></li>
    </ul>
  </nav>
  <button type="button" class="btn btn--ghost" id="theme" aria-pressed="false">الوضع الغامق</button>
</header>
<main class="part split">
  <section>
    <h1>السلة</h1>
    <ul class="lines">
      <li class="line"><img src="images/turkish.svg" alt="" width="400" height="300"><p><b>تركي محوّج</b><br>كيسين، طحن ناعم</p><b>٣٦٠ جنيه</b><button type="button" class="btn btn--danger" aria-label="شيل تركي محوّج">شيل</button></li>
      <li class="line"><img src="images/mug.svg" alt="" width="400" height="300"><p><b>مج الصباح</b><br>واحد</p><b>١٢٠ جنيه</b><button type="button" class="btn btn--danger" aria-label="شيل مج الصباح">شيل</button></li>
    </ul>
    <p class="total">الإجمالي <b>٤٨٠ جنيه</b></p>
    <h2>طلباتك اللي فاتت</h2>
    <ul class="orders">
      <li><b>٤٤٧١</b> <span>إسبريسو بلند</span> <span class="badge badge--success">اتوصّل</span></li>
      <li><b>٤٤٦٠</b> <span>قهوة فلتر، ومج الصباح</span> <span class="badge badge--warning">بيتجهّز</span></li>
      <li><b>٤٤٣٢</b> <span>حبهان مطحون</span> <span class="badge badge--danger">اتلغى</span></li>
    </ul>
  </section>
  <form class="card form" action="done.html">
    <h2>التوصيل</h2>
    <div class="field">
      <label for="name">الاسم</label>
      <input class="field__input" id="name" name="name" autocomplete="name" required>
    </div>
    <div class="field">
      <label for="phone">رقم الموبايل</label>
      <input class="field__input" id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" aria-describedby="phone-hint" required>
      <p class="field__hint" id="phone-hint">المندوب هيكلمك عليه لما يوصل.</p>
    </div>
    <div class="field">
      <label for="addr">العنوان</label>
      <input class="field__input" id="addr" name="addr" autocomplete="address-line1" required>
    </div>
    <p class="alert alert--warning">آخر ميعاد لتوصيل النهارده الساعة ٦.</p>
    <button class="btn">أكّد الطلب</button>
  </form>
</main>
<footer class="foot">
  <p><b>بُن الصباح</b> بنحمّص كل يوم الساعة ٥ الفجر.</p>
  <p>التوصيل جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
</footer>
</body>
</html>
~~~

~~~html done.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: الطلب اتسجّل</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/theme.js"></script>
</head>
<body>
<header class="header">
  <a class="header__logo" href="index.html">بُن الصباح</a>
  <nav aria-label="الموقع">
    <ul class="menu">
      <li><a href="index.html">المحل</a></li>
      <li><a href="cart.html">السلة</a></li>
      <li><a href="system.html">المكوّنات</a></li>
    </ul>
  </nav>
  <button type="button" class="btn btn--ghost" id="theme" aria-pressed="false">الوضع الغامق</button>
</header>
<main class="part narrow">
  <h1>الطلب اتسجّل</h1>
  <p class="alert alert--success">رقم طلبك ٤٤٨٠. هنبعتلك رسالة أول ما يخرج من المحمصة.</p>
  <ol class="track">
    <li><b>اتسجّل</b> <span class="badge badge--solid badge--success">تم</span></li>
    <li><b>بيتحمّص</b> <span class="badge badge--solid badge--warning">دلوقتي</span></li>
    <li><b>في الطريق</b> <span class="badge badge--warning">بعد الضهر</span></li>
  </ol>
  <p class="row"><a class="btn" href="index.html">ارجع للمحل</a> <a class="btn btn--ghost" href="cart.html">شوف طلباتك</a></p>
</main>
<footer class="foot">
  <p><b>بُن الصباح</b> بنحمّص كل يوم الساعة ٥ الفجر.</p>
  <p>التوصيل جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
</footer>
</body>
</html>
~~~

~~~html system.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: المكوّنات</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/theme.js"></script>
</head>
<body>
<header class="header">
  <a class="header__logo" href="index.html">بُن الصباح</a>
  <nav aria-label="الموقع">
    <ul class="menu">
      <li><a href="index.html">المحل</a></li>
      <li><a href="cart.html">السلة</a></li>
      <li><a href="system.html" aria-current="page">المكوّنات</a></li>
    </ul>
  </nav>
  <button type="button" class="btn btn--ghost" id="theme" aria-pressed="false">الوضع الغامق</button>
</header>
<main class="part docs">
  <nav class="toc" aria-label="المكوّنات">
    <a href="#buttons">الزراير</a> <a href="#badges">شارات الحالة</a> <a href="#card">كارت المنتج</a> <a href="#field">الخانة</a> <a href="#alerts">التنبيه</a>
  </nav>
  <div>
    <h1>المكوّنات</h1>
    <section class="doc" id="buttons">
      <h2>الزراير</h2>
      <p>زرار أساسي واحد في الشاشة. الباقي soft أو ghost، والأحمر للحاجة اللي مترجعش.</p>
      <div class="demo">
        <p class="row"><button type="button" class="btn">اطلب دلوقتي</button> <button type="button" class="btn btn--soft">ضيف للسلة</button> <button type="button" class="btn btn--ghost">التفاصيل</button> <button type="button" class="btn btn--danger">شيل من السلة</button></p>
      </div>
      <p class="reads">بيقرا: <code>--color-brand</code> <code>--color-on-brand</code> <code>--color-surface</code> <code>--color-line</code> <code>--ease</code></p>
    </section>
    <section class="doc" id="badges">
      <h2>شارات الحالة</h2>
      <p>الفاتح جوه القوايم، والمليان لما الحالة هي أهم حاجة في الشاشة.</p>
      <div class="demo">
        <p class="row"><span class="badge badge--success">اتوصّل</span> <span class="badge badge--warning">بيتجهّز</span> <span class="badge badge--danger">اتلغى</span></p>
        <p class="row"><span class="badge badge--solid badge--success">اتوصّل</span> <span class="badge badge--solid badge--warning">بيتجهّز</span> <span class="badge badge--solid badge--danger">اتلغى</span></p>
      </div>
      <p class="reads">بيقرا: <code>--color-success-soft</code> <code>--color-success-text</code> <code>--radius-pill</code></p>
    </section>
    <section class="doc" id="card">
      <h2>كارت المنتج</h2>
      <p>صورة، واسم، وسطر، وسعر، وفعل واحد.</p>
      <div class="demo">
        <ul class="cards">
    <li class="card">
      <img src="images/filter.svg" alt="" width="400" height="300">
      <h3 class="card__title">قهوة فلتر</h3>
      <p class="card__note">ربع كيلو، تحميص فاتح</p>
      <p class="card__price">٢١٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
        </ul>
      </div>
      <p class="reads">بيقرا: <code>--color-surface</code> <code>--color-muted</code> <code>--shadow-1</code> <code>--radius-md</code></p>
    </section>
    <section class="doc" id="field">
      <h2>الخانة</h2>
      <p>العنوان فوقها على طول، والملاحظة تحتها. الحلقة بتظهر وانت جواها.</p>
      <div class="demo">
        <div class="field"><label for="demo">رقم الموبايل</label><input class="field__input" id="demo" type="tel" aria-describedby="demo-hint"><p class="field__hint" id="demo-hint">من غير كود الدولة.</p></div>
      </div>
      <p class="reads">بيقرا: <code>--color-surface</code> <code>--color-line</code> <code>--color-focus</code></p>
    </section>
    <section class="doc" id="alerts">
      <h2>التنبيه</h2>
      <p>جملة واحدة: حصل إيه، والزبون يعمل إيه.</p>
      <div class="demo">
        <p class="alert alert--warning">التوصيل النهارده متأخر ساعة بسبب الزحمة.</p>
        <p class="alert alert--success">الطلب اتسجّل. رقمه ٤٤٨٠.</p>
      </div>
      <p class="reads">بيقرا: <code>--color-warning-soft</code> <code>--color-warning-text</code></p>
    </section>
  </div>
</main>
<footer class="foot">
  <p><b>بُن الصباح</b> بنحمّص كل يوم الساعة ٥ الفجر.</p>
  <p>التوصيل جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
</footer>
</body>
</html>
~~~

~~~css css/layout.css
/* جاهز، متلمسهوش: أماكن العناصر ومقاساتها.
   السطر الأول بيرتّب الطبقات: كل طبقة بتكسب اللي مكتوبة قبلها في السطر. components الأخيرة، فمكوّناتك بتكسب الملف ده. */
@layer reset, layout, tokens, components;

@layer reset {
  *, *::before, *::after { box-sizing: border-box }
  body, h1, h2, h3, p, ul, ol { margin: 0; padding: 0 }
  ul, ol { list-style: none }
  img, svg { display: block; max-width: 100%; height: auto }
}

@layer layout {
  body { min-height: 100vh; display: grid; grid-template-rows: auto 1fr auto; background: #f3f3f3; color: #333; font: 17px/1.7 system-ui, sans-serif }
  main { min-width: 0 }
  h1, h2, .header__logo { font-family: var(--font-head, serif) }
  h1 { font-size: clamp(2.4rem, 1.6rem + 3.4vw, 4.2rem); line-height: 1.15 }
  h2 { font-size: clamp(1.6rem, 1.3rem + 1.2vw, 2.3rem); line-height: 1.25 }
  h3 { font-size: 1.2rem }
  .header, .hero, .part, .foot { padding-inline: max(18px, (100% - 1120px) / 2) }
  .header { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 26px; padding-block: 12px }
  .header__logo { margin-inline-end: auto; font-size: 1.6rem; font-weight: 700; text-decoration: none }
  .menu { display: flex; gap: 20px }
  .menu a { color: inherit; text-decoration: none; padding-block: 4px }
  .menu [aria-current] { font-weight: 700; border-bottom: 3px solid var(--color-brand, #777) }
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px }

  /* الهيرو: السما والشمس والمحل ألوانهم من أسامي tokens.css، فالوضع الغامق بيقلبها ليل */
  .hero { display: grid; grid-template-columns: 1fr 1.15fr; align-items: end; gap: 12px; padding-inline-end: 0; background: var(--color-brand-soft, #ddd); color: var(--color-brand-strong, #333) }
  .hero__text { display: grid; gap: 18px; align-self: center; padding-block: 48px }
  .hero__text p { max-width: 42ch; font-size: 1.15rem }
  .scene { width: 100% }
  .sun { fill: var(--color-sun, #eee) }
  .hill { fill: var(--color-line, #ccc) }
  .wall { fill: var(--color-surface, #fff) }
  .roof { fill: var(--color-brand, #777) }
  .ground { fill: var(--color-bg, #f3f3f3) }
  .sign { fill: var(--color-brand-strong, #555) }
  .sign-line { stroke: var(--color-brand-soft, #ddd); stroke-width: 12; stroke-linecap: round }
  .lamp { fill: var(--color-lamp, #eee) }
  .frame { fill: none; stroke: var(--color-brand, #777); stroke-width: 7 }
  .steam { fill: none; stroke: var(--color-surface, #fff); stroke-width: 6; stroke-linecap: round }

  .part { padding-block: 48px 72px }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr)); gap: 26px; margin-top: 26px }
  .part > h2 + .alert { margin-top: 18px }
  .card { display: grid; justify-items: start; align-content: start; gap: 4px; padding-bottom: 22px; overflow: hidden }
  .card > :not(img) { margin-inline: 20px }
  .card img { width: 100%; margin-bottom: 12px }
  .card .badge { margin-bottom: 8px }
  .card .btn { margin-top: 8px }

  .split { display: grid; grid-template-columns: 1.4fr 1fr; align-items: start; gap: 48px }
  .split h2 { margin-block: 40px 8px }
  .form { justify-items: stretch; gap: 16px; padding: 26px 4px }
  .form h2 { margin-block: 0 }
  .lines { margin-top: 20px }
  .line, .orders li, .track li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; padding-block: 14px; border-bottom: 1px solid var(--color-line, #ccc) }
  .line img { width: 92px }
  .line p, .orders span:nth-child(2), .track b { flex: 1; min-width: 8em }
  .total { display: flex; justify-content: space-between; padding-block: 16px; font-size: 1.4rem }
  .narrow > * { max-width: 640px }
  .narrow { display: grid; gap: 22px; align-content: start }

  .docs { display: grid; grid-template-columns: 190px minmax(0, 1fr); align-items: start; gap: 48px }
  .toc { position: sticky; top: 96px; display: grid; gap: 4px; border-inline-start: 3px solid var(--color-line, #ccc) }
  .toc a { padding: 5px 16px; color: inherit; text-decoration: none }
  .doc { display: grid; gap: 14px; padding-top: 44px; scroll-margin-top: 70px }
  .demo { display: grid; gap: 14px; padding: 26px; border: 1px solid var(--color-line, #ccc) }
  .demo .cards { margin: 0 }
  .reads code { direction: ltr; unicode-bidi: isolate; display: inline-block; font: 15px/1.7 Consolas, ui-monospace, monospace; margin-inline-end: 12px }

  .foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 30px; padding-block: 26px; background: var(--color-brand-strong, #ddd); color: var(--color-bg, #333) }

  @media (max-width: 820px) {
    .hero, .split, .docs { grid-template-columns: minmax(0, 1fr) }
    .header nav { order: 1; flex-basis: 100% }
    .hero { gap: 0 }
    .hero__text { padding-block: 32px 0; padding-inline-end: 18px }
    .split { gap: 32px }
    .docs { gap: 24px }
    .toc { position: static; display: flex; flex-wrap: wrap; border: 0 }
    .toc a { padding: 4px 12px 4px 0 }
    .demo { padding: 18px 14px }
  }
}
~~~

~~~svg images/turkish.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#f08a4b"/><circle cx="200" cy="210" r="140" fill="#ffcf5c"/><path d="M0 252h400v48H0z" fill="#3c1f33"/>
  <path d="M124 118h104l18 124q2 18-16 18H122q-18 0-16-18z" fill="#b23a34"/><path d="M118 106h116v16H118z" fill="#7c2433"/><path d="M234 118l118-44" stroke="#7b3b2a" stroke-width="15" stroke-linecap="round"/><path d="M118 172h118" stroke="#ffcf5c" stroke-width="6" stroke-dasharray="14 8"/><path d="M150 92q-16-18 0-36t0-34M192 92q-16-18 0-36t0-34" fill="none" stroke="#fff3e6" stroke-width="8" stroke-linecap="round"/><g fill="#fff3e6"><path d="M280 214h76l-8 34q-2 10-12 10h-36q-10 0-12-10z"/><path d="M270 258h96v8h-96z"/></g>
</svg>
~~~

~~~svg images/espresso.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#3c1f33"/><circle cx="200" cy="160" r="120" fill="#5b3350"/><path d="M0 252h400v48H0z" fill="#b23a34"/>
  <g transform="translate(200 0) scale(1)"><path d="M-62 62H62l10 204q-72 14-144 0z" fill="#f08a4b"/><path d="M44 62h18l10 204-22 4z" fill="#000" opacity=".12"/><path d="M-62 22H62v44H-62z" fill="#fff3e6"/><path d="M-62 38H62" stroke="#ffcf5c" stroke-width="5"/><circle cx="-6" cy="150" r="38" fill="#fff3e6"/><path d="M-44 154h76a38 38 0 0 1-76 0z" fill="#3c1f33"/><path d="M-46 88h80M-30 104h48" stroke="#3c1f33" stroke-width="7" stroke-linecap="round"/><path d="M-48 212h84M-32 228h52" stroke="#3c1f33" stroke-width="6" stroke-linecap="round" opacity=".8"/></g><g transform="translate(80 254) rotate(-20)"><ellipse rx="17" ry="11" fill="#7b3b2a"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="#3c1f33" stroke-width="3"/></g><g transform="translate(322 262) rotate(24)"><ellipse rx="17" ry="11" fill="#7b3b2a"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="#3c1f33" stroke-width="3"/></g><g transform="translate(292 250) rotate(-8)"><ellipse rx="17" ry="11" fill="#7b3b2a"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="#3c1f33" stroke-width="3"/></g>
</svg>
~~~

~~~svg images/filter.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#9fcfb8"/><path d="M0 252h400v48H0z" fill="#2f6b52"/>
  <path d="M126 50h148l-46 86h-56z" fill="#fff3e6"/><path d="M118 40h164v16H118z" fill="#d9574f"/><path d="M160 136h80v12h-80z" fill="#d9574f"/><path d="M200 148v36" stroke="#7b3b2a" stroke-width="5"/><path d="M152 164h96l14 84q2 14-14 14h-96q-16 0-14-14z" fill="#fff" fill-opacity=".55"/><path d="M144 212h112l6 38q0 12-12 12H150q-12 0-12-12z" fill="#7b3b2a"/><path d="M258 182h20q16 0 14 26t-26 28" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="10"/>
</svg>
~~~

~~~svg images/hazelnut.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#b23a34"/><circle cx="200" cy="170" r="126" fill="#d9574f"/><path d="M0 252h400v48H0z" fill="#3c1f33"/>
  <g transform="translate(200 0) scale(1)"><path d="M-62 62H62l10 204q-72 14-144 0z" fill="#2f6b52"/><path d="M44 62h18l10 204-22 4z" fill="#000" opacity=".12"/><path d="M-62 22H62v44H-62z" fill="#3c1f33"/><path d="M-62 38H62" stroke="#ffcf5c" stroke-width="5"/><circle cx="-6" cy="150" r="38" fill="#ffcf5c"/><path d="M-44 154h76a38 38 0 0 1-76 0z" fill="#7b3b2a"/><path d="M-46 88h80M-30 104h48" stroke="#fff3e6" stroke-width="7" stroke-linecap="round"/><path d="M-48 212h84M-32 228h52" stroke="#fff3e6" stroke-width="6" stroke-linecap="round" opacity=".8"/></g><g transform="translate(92 246)"><path d="M-24-6a24 26 0 0 0 48 0z" fill="#c98a4e"/><path d="M-28-6q28-26 56 0z" fill="#7b3b2a"/></g><g transform="translate(318 252) scale(.85)"><path d="M-24-6a24 26 0 0 0 48 0z" fill="#c98a4e"/><path d="M-28-6q28-26 56 0z" fill="#7b3b2a"/></g>
</svg>
~~~

~~~svg images/cardamom.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#cfe3b4"/><path d="M0 252h400v48H0z" fill="#2f6b52"/>
  <path d="M136 92h128v156q0 16-16 16h-96q-16 0-16-16z" fill="#fff" fill-opacity=".6"/><path d="M136 158h128v90q0 16-16 16h-96q-16 0-16-16z" fill="#8a9a4b"/><path d="M128 60h144v36H128z" fill="#7b3b2a"/><path d="M150 176h100v56H150z" fill="#fff3e6"/><path d="M166 194h68M178 212h44" stroke="#3c1f33" stroke-width="6" stroke-linecap="round"/><g fill="#8a9a4b" stroke="#2f6b52" stroke-width="3"><ellipse cx="84" cy="256" rx="24" ry="11" transform="rotate(-16 84 256)"/><ellipse cx="322" cy="260" rx="24" ry="11" transform="rotate(18 322 260)"/></g>
</svg>
~~~

~~~svg images/mug.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#f3d3ae"/><path d="M0 252h400v48H0z" fill="#7a2f5f"/>
  <path d="M128 104h136v124q0 34-34 34h-68q-34 0-34-34z" fill="#3c1f33"/><path d="M262 128h22q34 0 34 38t-40 38h-18" fill="none" stroke="#3c1f33" stroke-width="18"/><path d="M128 104h136v14H128z" fill="#5b3350"/><circle cx="196" cy="184" r="36" fill="#ffcf5c"/><path d="M160 188h72a36 36 0 0 1-72 0z" fill="#d9574f"/><path d="M166 80q-14-16 0-32t0-30M214 80q-14-16 0-32t0-30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[coffee-ds.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[coffee-ds]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd coffee-ds
ni css/tokens.css, css/components.css, js/theme.js
code .
~~~

~~~bash
cd coffee-ds
touch css/tokens.css css/components.css js/theme.js
code .
~~~

**٣. افتح [[system.html]] الأول، مش المحل.** دي ليستة شغلك: خمس مكوّنات، وتحت كل واحد أسامي المتغيرات اللي بيقراها.

**٤. الترتيب:** الألوان الخام، وبعدها الأسامي ([[--color-bg: var(--gray-50)]])، وبعدها مكوّن مكوّن. كل ما تخلّص واحد افتح [[index.html]] و [[cart.html]] وشوفه في مكانه الحقيقي.

**٥. الوضع الغامق آخر حاجة.** قبل ما تكتب [[theme.js]]، حط [[data-theme="dark"]] بإيدك على [[<html>]] من تاب Elements، وظبط الأسامي لحد ما الصفحات الأربعة تبقى مقروءة.`,
          done: R`المكوّنات مفيهاش ولا لون خام (بحث على [[--coffee-]] جوه ملف المكوّنات يرجّع صفر)، والثيم الغامق ٢٠ سطر أو أقل وكله [[--color-*]]، وتباين كل كلام على خلفيته 4.5:1 أو أكتر في الثيمين (DevTools color picker، أو axe)، وتغيير البراند كله بيتعمل بتغيير ٣ متغيرات خام، والصفحات الأربعة على 360 و 1280 من غير scroll أفقي، و axe صفر مشاكل في الثيمين. ولو شغّلت الغامق في المحل ورحت السلة، تفتح غامق.`,
          ext: R`صدّر الـ tokens لملف JSON وولّد منه الـ CSS بسكربت Node صغير، وزوّد ثيم تالت «ورقي»، وصفحة بتقارن الثيمات جنب بعض.`,
          sol: R`~~~css css/tokens.css
@layer tokens {
  :root {
    /* ---------- الطبقة الأولى: ألوان خام. الملف ده بس اللي يعرفها ---------- */
    /* لون الماركة: غيّر التلاتة دول والمحل كله يتغيّر */
    --coffee-100: #ffdcb8;
    --coffee-700: #7a2f5f;
    --coffee-900: #3c1f33;

    --gray-0: #ffffff;
    --gray-50: #fff8f0;
    --gray-200: #ead3bf;
    --gray-600: #6d5162;
    --gray-800: #33202f;
    --gray-900: #1f121c;
    --sun-400: #f2842f;
    --moon-100: #f7ecd2;
    --green-100: #d5f0de;
    --green-800: #1d5c3c;
    --amber-100: #ffefb8;
    --amber-300: #ffcf5c;
    --amber-800: #7d4300;
    --red-100: #ffdfda;
    --red-800: #97211b;

    /* ---------- الطبقة التانية: أسامي بالمعنى. المكوّنات بتقرا دي بس ---------- */
    --color-bg: var(--gray-50);
    --color-surface: var(--gray-0);
    --color-fg: var(--coffee-900);
    --color-muted: var(--gray-600);
    --color-line: var(--gray-200);
    --color-brand: var(--coffee-700);
    --color-brand-soft: var(--coffee-100);
    --color-brand-strong: var(--coffee-900);
    --color-on-brand: var(--gray-0);
    --color-success-soft: var(--green-100);
    --color-success-text: var(--green-800);
    --color-warning-soft: var(--amber-100);
    --color-warning-text: var(--amber-800);
    --color-danger-soft: var(--red-100);
    --color-danger-text: var(--red-800);
    --color-focus: var(--coffee-700);
    --color-sun: var(--sun-400);
    --color-lamp: var(--amber-100);

    /* ---------- مقاسات، وأركان، وظلال، وطبقات، وحركة ---------- */
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 1rem;
    --space-4: 1.5rem;
    --space-5: 2.5rem;
    --radius-sm: 6px;
    --radius-md: 14px;
    --radius-pill: 999px;
    --shadow-1: 0 1px 2px rgb(0 0 0 / 0.14), 0 3px 8px rgb(0 0 0 / 0.08);
    --shadow-2: 0 4px 8px rgb(0 0 0 / 0.1), 0 16px 32px rgb(0 0 0 / 0.16);
    --z-header: 10;
    --z-modal: 100;
    --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    --font-head: "Times New Roman", "Noto Naskh Arabic", serif;
    --font: "Segoe UI", system-ui, Tahoma, sans-serif;
  }

  /* الوضع الغامق: الأسامي بس هي اللي بتتغيّر */
  [data-theme="dark"] {
    --color-bg: var(--gray-900);
    --color-surface: var(--gray-800);
    --color-fg: var(--gray-50);
    --color-muted: var(--gray-200);
    --color-line: var(--gray-600);
    --color-brand: var(--coffee-100);
    --color-brand-soft: var(--coffee-900);
    --color-brand-strong: var(--coffee-100);
    --color-on-brand: var(--gray-900);
    --color-success-soft: var(--green-800);
    --color-success-text: var(--green-100);
    --color-warning-soft: var(--amber-800);
    --color-warning-text: var(--amber-100);
    --color-danger-soft: var(--red-800);
    --color-danger-text: var(--red-100);
    --color-focus: var(--amber-300);
    --color-sun: var(--moon-100);
    --color-lamp: var(--amber-300);
  }
}
~~~

~~~css css/components.css
@layer components {
  body { background: var(--color-bg); color: var(--color-fg); font: 1.0625rem/1.7 var(--font); }

  /* ---------- الهيدر ---------- */
  .header { position: sticky; top: 0; z-index: var(--z-header); background: var(--color-surface); border-block-end: 1px solid var(--color-line); }
  .header__logo { color: var(--color-brand); }

  /* ---------- الزرار: بلوك واحد، والأنواع بتغيّر متغيراته ---------- */
  .btn {
    --bg: var(--color-brand);
    --fg: var(--color-on-brand);
    --line: transparent;
    display: inline-block;
    padding: 0.5em 1.3em;
    border: 2px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--bg);
    color: var(--fg);
    font: inherit;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    transition: transform 0.15s var(--ease), box-shadow 0.15s var(--ease);
  }
  .btn:hover { transform: translateY(-2px); box-shadow: var(--shadow-1); }
  .btn--soft { --bg: var(--color-surface); --fg: var(--color-brand); }
  .btn--ghost { --bg: transparent; --fg: var(--color-fg); --line: var(--color-line); }
  .btn--danger { --bg: var(--color-danger-soft); --fg: var(--color-danger-text); }

  /* ---------- حلقة الكيبورد: لون واحد لكل حاجة بتاخد focus ---------- */
  a:focus-visible,
  .btn:focus-visible,
  .field__input:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }

  /* ---------- شارات الحالة: soft و solid ---------- */
  .badge { display: inline-block; padding: 0.05em 0.85em; border-radius: var(--radius-pill); background: var(--soft); color: var(--text); font-size: 0.9375rem; font-weight: 700; }
  .badge--solid { background: var(--text); color: var(--soft); }
  .badge--success, .alert--success { --soft: var(--color-success-soft); --text: var(--color-success-text); }
  .badge--warning, .alert--warning { --soft: var(--color-warning-soft); --text: var(--color-warning-text); }
  .badge--danger { --soft: var(--color-danger-soft); --text: var(--color-danger-text); }

  /* ---------- كارت المنتج ---------- */
  .card { border-radius: var(--radius-md); background: var(--color-surface); box-shadow: var(--shadow-1); }
  .card__price { color: var(--color-brand); font-size: 1.5rem; font-weight: 800; }
  .card__note { color: var(--color-muted); }

  /* ---------- الخانة ---------- */
  .field label { font-weight: 700; }
  .field__input { width: 100%; padding: var(--space-2) var(--space-3); border: 2px solid var(--color-muted); border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-fg); font: inherit; }
  .field__hint { color: var(--color-muted); font-size: 0.9375rem; }

  /* ---------- التنبيه ---------- */
  .alert { padding: var(--space-2) var(--space-4); border-inline-start: 6px solid var(--text); border-radius: var(--radius-sm); background: var(--soft); color: var(--text); }
}
~~~

~~~js js/theme.js
// بيشتغل من الـ <head> قبل ما الصفحة تترسم: بيحط الوضع المحفوظ على <html>، فمفيش لمحة بالوضع الغلط
try {
  const saved = localStorage.getItem('bon-theme');
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
} catch {
  document.documentElement.dataset.theme = 'light';
}

// الزرار: بيقلب، ويحفظ، ويقول هو مضغوط ولا لأ
addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement, btn = document.getElementById('theme');
  const sync = () => btn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('bon-theme', root.dataset.theme); } catch {}
    sync();
  });
  sync();
});
~~~

~~~view 760 1200 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح: المحل</title>
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/components.css">
<script src="js/theme.js"></script>
</head>
<body>
<header class="header">
  <a class="header__logo" href="index.html">بُن الصباح</a>
  <nav aria-label="الموقع">
    <ul class="menu">
      <li><a href="index.html" aria-current="page">المحل</a></li>
      <li><a href="cart.html">السلة</a></li>
      <li><a href="system.html">المكوّنات</a></li>
    </ul>
  </nav>
  <button type="button" class="btn btn--ghost" id="theme" aria-pressed="false">الوضع الغامق</button>
</header>
<main>
  <section class="hero">
    <div class="hero__text">
      <h1>اتحمّص الفجر، ويوصلك قبل الضهر</h1>
      <p>اختار البن والطحنة، والباقي علينا. الكيس عليه تاريخ التحميص مكتوب بالإيد.</p>
      <p class="row"><a class="btn" href="#shop">شوف البن</a> <a class="btn btn--soft" href="cart.html">كمّل طلبك</a></p>
    </div>
    <svg class="scene" viewBox="0 0 620 400" role="img" aria-label="محمصة بُن الصباح في الشارع">
      <circle class="sun" cx="150" cy="120" r="66"/>
      <path class="hill" d="M0 300q150-90 330-40 210 60 290 140H0z"/>
      <path class="wall" d="M210 130h330v232H210z"/><path class="roof" d="M190 108h370v30H190z"/>
      <path class="sign" d="M236 152h278v42H236z"/><path class="sign-line" d="M300 173h150"/>
      <path class="lamp" d="M238 224h150v92H238zM420 214h88v148h-88z"/>
      <path class="frame" d="M238 224h150v92H238zM313 224v92M238 268h150M420 214h88v148h-88zM432 292v18"/>
      <path class="roof" d="M226 206h174l12 26H214z"/>
      <path class="ground" d="M0 356q300-16 620 44H0z"/>
      <g class="roof"><path d="M72 356V262h8v94z"/><circle cx="76" cy="246" r="40"/><path d="M566 356v-60h6v60zM552 280h34v18h-34z"/></g>
      <path class="steam" d="M560 268q-10-14 0-26t0-24M578 268q-10-14 0-26t0-24"/>
    </svg>
  </section>

  <section class="part" id="shop">
    <h2>البن والأدوات</h2>
    <p class="alert alert--warning">التوصيل النهارده متأخر ساعة بسبب الزحمة.</p>
    <ul class="cards">
    <li class="card">
      <img src="images/turkish.svg" alt="" width="400" height="300">
      <h3 class="card__title">تركي محوّج</h3>
      <p class="card__note">ربع كيلو، تحميص وسط، بالحبهان</p>
      <p class="card__price">١٨٠ جنيه</p>
      <span class="badge badge--solid badge--success">الأكتر طلبًا</span>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/espresso.svg" alt="" width="400" height="300">
      <h3 class="card__title">إسبريسو بلند</h3>
      <p class="card__note">ربع كيلو، تحميص غامق</p>
      <p class="card__price">٢٤٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/filter.svg" alt="" width="400" height="300">
      <h3 class="card__title">قهوة فلتر</h3>
      <p class="card__note">ربع كيلو، تحميص فاتح</p>
      <p class="card__price">٢١٠ جنيه</p>
      <span class="badge badge--warning">باقي ٤ أكياس</span>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/hazelnut.svg" alt="" width="400" height="300">
      <h3 class="card__title">فرنساوي بالبندق</h3>
      <p class="card__note">ربع كيلو، تحميص وسط</p>
      <p class="card__price">٢٢٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    <li class="card">
      <img src="images/cardamom.svg" alt="" width="400" height="300">
      <h3 class="card__title">حبهان مطحون</h3>
      <p class="card__note">برطمان ٥٠ جرام</p>
      <p class="card__price">٧٥ جنيه</p>
      <span class="badge badge--danger">خلص</span>
      <a class="btn btn--ghost" href="cart.html">نبّهني لما يرجع</a>
    </li>
    <li class="card">
      <img src="images/mug.svg" alt="" width="400" height="300">
      <h3 class="card__title">مج الصباح</h3>
      <p class="card__note">سيراميك، ٣٠٠ مللي</p>
      <p class="card__price">١٢٠ جنيه</p>
      <a class="btn" href="cart.html">ضيف للسلة</a>
    </li>
    </ul>
  </section>
</main>
<footer class="foot">
  <p><b>بُن الصباح</b> بنحمّص كل يوم الساعة ٥ الفجر.</p>
  <p>التوصيل جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:**

- المحل: محمصة في الشارع والشمس جنبها، وتحتها ست منتجات كل واحد في كارت، وشارات «الأكتر طلبًا» و «باقي ٤ أكياس» و «خلص».
- دوس «الوضع الغامق»: السما تبقى ليل، والشمس قمر، وشبابيك المحل تنوّر. وبعدها افتح السلة: لسه غامق.
- السلة: كل منتج جنبه زرار «شيل»، وطلباتك اللي فاتت بحالتها، وفورم التوصيل.
- «المكوّنات»: نفس الزرار والشارة والكارت، كل واحد لوحده.

**الطبقتين في [[tokens.css]]:**

1. **ألوان خام** ([[--coffee-700]] و [[--green-800]]): الاسم بيقول اللون ودرجته. محدش يستخدمها غير الملف ده.
2. **أسامي بالمعنى** ([[--color-brand]] و [[--color-success-text]]): الاسم بيقول **الاستخدام**. المكوّنات بتقرا دي بس.

**ليه طبقتين:** الوضع الغامق مبيلمسش ولا مكوّن. بيقول بس إن [[--color-bg]] بقى [[--gray-900]] بدل [[--gray-50]]. ١٨ سطر، كلهم [[--color-*]]. ولو المحل غيّر لونه، بتغيّر التلات ألوان بتوع القهوة، والوضعين بيمشوا وراهم.

**ليه «تركي محوّج» مبيتغيّرش:** صور المنتجات ملفات، والملف ميشوفش متغيرات الصفحة. رسمة المحمصة جوه الـ HTML وألوانها [[var(--color-sun)]] و [[var(--color-lamp)]]، عشان كده بتعمل ليل.

**[[@layer]] هنا بيعمل إيه:** ‏[[layout.css]] كاتب [[h1]] و [[.card]] و [[body]]، وانت كمان. من غير الطبقات كنت هتحسب specificity كل مرة. بالترتيب اللي في أول سطر، [[components]] آخر واحدة، فأي قاعدة فيها بتكسب [[layout]]. وفخ مهم: أي CSS **من غير** طبقة بيكسب كل الطبقات، فلو نسيت [[@layer components]] حوالين ملفك هيشتغل برضه، بس مش هتعرف تغلبه من طبقة تانية.

**المكوّنات بتقرا متغيرات محلية:** ‏[[.badge]] بيقرا [[--soft]] و [[--text]]، و [[.badge--success]] بيقول هم مين. و [[.badge--solid]] بيعكسهم. كده ٣ حالات × شكلين بأربع قواعد، والتنبيه بياخد نفس الأسامي.

**[[theme.js]] في الـ [[<head>]]:** بيحط [[data-theme]] على [[<html>]] قبل ما الـ [[body]] يترسم، فمفيش لمحة بيضا. ولو مفيش اختيار محفوظ بياخد إعداد الجهاز ([[prefers-color-scheme]]).

**زرار الوضع:** كلامه ثابت «الوضع الغامق»، و [[aria-pressed]] بيقول شغال ولا لأ. لو الكلام بيتغيّر مع [[aria-pressed]]، قارئ الشاشة هيقول «الوضع الفاتح، مضغوط»، ومحدش هيفهم.

**[[--z-header]] و [[--z-modal]]:** الأرقام في مكان واحد، فترتيب الطبقات باين من نظرة. الموقع لسه مفيهوش نافذة، والرقم محجوز ليها.

~~~text القياس من Chrome
أقل تباين في الأربع صفحات: الفاتح 6.55:1   الغامق 6.55:1   (المطلوب 4.5)
            الزرار   soft    danger  شارات (نجاح/تحذير/خطأ)   السعر   ملاحظة الكارت
الفاتح      8.75     8.75    6.60    6.55 / 6.84 / 6.60       8.75    6.99
الغامق      13.93    11.65   6.60    6.55 / 6.84 / 6.60       11.65   10.49

بحث في components.css على أي لون خام أو #: صفر      الوضع الغامق: 18 سطر
غيّرت --coffee-100 و --coffee-700 و --coffee-900 بس (أزرق)
السعر والزرار rgb(29, 78, 216)     الهيرو rgb(219, 234, 254)     الفوتر rgb(23, 37, 84)

بعد «الوضع الغامق» و Refresh:  data-theme = dark   aria-pressed = true   bon-theme = dark   والسلة: dark
بعد سكرول 900px: الهيدر عند 0، و z-index: 10
scrollWidth = clientWidth في الأربع صفحات على 360 و 1280     axe في الوضعين: 0 violations
~~~` },
        { lvl: "فكرة",
          dir: "pharmacy-id",
          t: R`هوية لمكان حقيقي حواليك`,
          what: R`اختار مكان تعرفه (قهوة، أو صيدلية، أو جيم في الحي) واعمله tokens: ٥ ألوان بالمعنى، وخطين، ومقياس مسافات، وصفحة واحدة بتستخدمهم. انت اللي تختار الألوان والسبب.`,
          done: R`كل لون ليه سبب مكتوب (ليه الأخضر للحجز مثلًا)، والتباين سليم، وتقدر تغيّر الهوية كلها من [[:root]] بس.`,
          ext: R`اعمل منها ٣ صفحات (رئيسية، ومنيو، وتواصل) بنفس الـ tokens، وورّيها لصاحب المكان.`,
          sol: R`المكان اللي اخترته: صيدلية حي متخيلة اسمها «الشفا». ده مثال واحد، وانت اعمل لمكانك انت.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صيدلية «الشفا»: الهوية</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="bar">
  <p class="bar__name">صيدلية «الشفا»</p>
  <p class="bar__open">مفتوحة ٢٤ ساعة</p>
</header>
<main class="page">
  <h1>الدوا يوصلك في نص ساعة</h1>
  <p class="lead">ابعت صورة الروشتة، والصيدلي يكلمك يأكد الأصناف والسعر قبل ما الطلب يخرج.</p>
  <p class="actions">
    <a class="btn btn--main" href="#order">ابعت الروشتة</a>
    <a class="btn btn--call" href="tel:+20225550133">كلّم الصيدلي</a>
  </p>
  <p class="notice">صنف «شراب الكحة للأطفال» ناقص النهارده، وهيوصل بكرة الصبح.</p>

  <h2>ليه الألوان دي</h2>
  <ul class="why">
    <li><span class="dot dot--main"></span><b>أخضر غامق</b> للطلب: لون الصيدليات اللي الناس عارفاه من الشارع، وغامق كفاية للكلام الأبيض.</li>
    <li><span class="dot dot--call"></span><b>أزرق</b> للتليفون: فعل تاني غير الطلب، فلونه مختلف عشان محدش يدوس غلط.</li>
    <li><span class="dot dot--warn"></span><b>كهرماني</b> للتنبيهات: بيلفت النظر من غير ما يخض زي الأحمر.</li>
    <li><span class="dot dot--bg"></span><b>أبيض مايل للأخضر</b> للخلفية: نضيف ومش باهت زي الرمادي.</li>
    <li><span class="dot dot--ink"></span><b>كحلي غامق</b> للكلام: أريح للعين من الأسود الصافي.</li>
  </ul>
</main>
</body>
</html>
~~~

~~~css style.css
/* the whole identity: change these and the page is someone else's */
:root {
  /* 5 colours by meaning */
  --color-main: #166534;     /* order: the green people know from pharmacy signs */
  --color-call: #1d4ed8;     /* phone: a second action, a different colour */
  --color-warn: #fef3c7;     /* notices: catches the eye without alarm */
  --color-warn-text: #78350f;
  --color-bg: #f6fbf8;       /* clean, a little green */
  --color-ink: #0f1f2e;      /* softer than pure black */
  --color-on-main: white;    /* text on the green and the blue */

  /* 2 fonts: one for headings, one for text */
  --font-head: "Segoe UI", Tahoma, sans-serif;
  --font-body: system-ui, "Segoe UI", Tahoma, sans-serif;

  /* spacing scale: every step 1.5 times the one before */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1.125rem;
  --space-5: 1.75rem;
  --space-6: 2.625rem;
  --radius: 10px;
}

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--color-bg); color: var(--color-ink); font: 1rem/1.7 var(--font-body); }
h1, h2 { font-family: var(--font-head); line-height: 1.3; }
h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); margin: 0 0 var(--space-3); }
h2 { font-size: 1.25rem; margin: var(--space-6) 0 var(--space-3); }

.bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); padding: var(--space-3) var(--space-4); background: var(--color-main); color: var(--color-on-main); }
.bar p { margin: 0; }
.bar__name { font-weight: 800; }

.page { max-width: 44rem; margin-inline: auto; padding: var(--space-5) var(--space-4) var(--space-6); }
.lead { margin: 0 0 var(--space-4); font-size: 1.125rem; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin: 0 0 var(--space-4); }

.btn { padding: var(--space-3) var(--space-5); border-radius: var(--radius); color: var(--color-on-main); font-weight: 700; text-decoration: none; }
.btn--main { background: var(--color-main); }
.btn--call { background: var(--color-call); }
.btn:focus-visible { outline: 3px solid var(--color-ink); outline-offset: 3px; }

.notice { margin: 0; padding: var(--space-3) var(--space-4); border-radius: var(--radius); background: var(--color-warn); color: var(--color-warn-text); }

.why { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--space-3); }
.why li { display: flex; gap: var(--space-3); align-items: baseline; }
.dot { flex: none; width: 1rem; height: 1rem; border-radius: 50%; border: 1px solid var(--color-ink); translate: 0 0.15em; }
.dot--main { background: var(--color-main); }
.dot--call { background: var(--color-call); }
.dot--warn { background: var(--color-warn); }
.dot--bg { background: var(--color-bg); }
.dot--ink { background: var(--color-ink); }
~~~

~~~view 600 1000 الشكل النهائي
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صيدلية «الشفا»: الهوية</title>
<style>
/* the whole identity: change these and the page is someone else's */
:root {
  /* 5 colours by meaning */
  --color-main: #166534;     /* order: the green people know from pharmacy signs */
  --color-call: #1d4ed8;     /* phone: a second action, a different colour */
  --color-warn: #fef3c7;     /* notices: catches the eye without alarm */
  --color-warn-text: #78350f;
  --color-bg: #f6fbf8;       /* clean, a little green */
  --color-ink: #0f1f2e;      /* softer than pure black */
  --color-on-main: white;    /* text on the green and the blue */

  /* 2 fonts: one for headings, one for text */
  --font-head: "Segoe UI", Tahoma, sans-serif;
  --font-body: system-ui, "Segoe UI", Tahoma, sans-serif;

  /* spacing scale: every step 1.5 times the one before */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1.125rem;
  --space-5: 1.75rem;
  --space-6: 2.625rem;
  --radius: 10px;
}

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--color-bg); color: var(--color-ink); font: 1rem/1.7 var(--font-body); }
h1, h2 { font-family: var(--font-head); line-height: 1.3; }
h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); margin: 0 0 var(--space-3); }
h2 { font-size: 1.25rem; margin: var(--space-6) 0 var(--space-3); }

.bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-2); padding: var(--space-3) var(--space-4); background: var(--color-main); color: var(--color-on-main); }
.bar p { margin: 0; }
.bar__name { font-weight: 800; }

.page { max-width: 44rem; margin-inline: auto; padding: var(--space-5) var(--space-4) var(--space-6); }
.lead { margin: 0 0 var(--space-4); font-size: 1.125rem; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin: 0 0 var(--space-4); }

.btn { padding: var(--space-3) var(--space-5); border-radius: var(--radius); color: var(--color-on-main); font-weight: 700; text-decoration: none; }
.btn--main { background: var(--color-main); }
.btn--call { background: var(--color-call); }
.btn:focus-visible { outline: 3px solid var(--color-ink); outline-offset: 3px; }

.notice { margin: 0; padding: var(--space-3) var(--space-4); border-radius: var(--radius); background: var(--color-warn); color: var(--color-warn-text); }

.why { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--space-3); }
.why li { display: flex; gap: var(--space-3); align-items: baseline; }
.dot { flex: none; width: 1rem; height: 1rem; border-radius: 50%; border: 1px solid var(--color-ink); translate: 0 0.15em; }
.dot--main { background: var(--color-main); }
.dot--call { background: var(--color-call); }
.dot--warn { background: var(--color-warn); }
.dot--bg { background: var(--color-bg); }
.dot--ink { background: var(--color-ink); }
</style>
</head>
<body>
<header class="bar">
  <p class="bar__name">صيدلية «الشفا»</p>
  <p class="bar__open">مفتوحة ٢٤ ساعة</p>
</header>
<main class="page">
  <h1>الدوا يوصلك في نص ساعة</h1>
  <p class="lead">ابعت صورة الروشتة، والصيدلي يكلمك يأكد الأصناف والسعر قبل ما الطلب يخرج.</p>
  <p class="actions">
    <a class="btn btn--main" href="#order">ابعت الروشتة</a>
    <a class="btn btn--call" href="tel:+20225550133">كلّم الصيدلي</a>
  </p>
  <p class="notice">صنف «شراب الكحة للأطفال» ناقص النهارده، وهيوصل بكرة الصبح.</p>

  <h2>ليه الألوان دي</h2>
  <ul class="why">
    <li><span class="dot dot--main"></span><b>أخضر غامق</b> للطلب: لون الصيدليات اللي الناس عارفاه من الشارع، وغامق كفاية للكلام الأبيض.</li>
    <li><span class="dot dot--call"></span><b>أزرق</b> للتليفون: فعل تاني غير الطلب، فلونه مختلف عشان محدش يدوس غلط.</li>
    <li><span class="dot dot--warn"></span><b>كهرماني</b> للتنبيهات: بيلفت النظر من غير ما يخض زي الأحمر.</li>
    <li><span class="dot dot--bg"></span><b>أبيض مايل للأخضر</b> للخلفية: نضيف ومش باهت زي الرمادي.</li>
    <li><span class="dot dot--ink"></span><b>كحلي غامق</b> للكلام: أريح للعين من الأسود الصافي.</li>
  </ul>
</main>
</body>
</html>
~~~

**هتشوف إيه:** شريط أخضر غامق فوق فيه الاسم و «مفتوحة ٢٤ ساعة». عنوان كبير، وسطر شرح، وزرارين: «ابعت الروشتة» أخضر و «كلّم الصيدلي» أزرق. تحتهم تنبيه أصفر عن صنف ناقص، وفي الآخر لستة «ليه الألوان دي» وجنب كل سبب دايرة باللون.

**الهوية كلها في [[:root]]:** ٥ ألوان بالمعنى (ومعاها لون الكلام اللي على التنبيه، ولون الكلام اللي على الأزرار)، وخطين، ومقياس مسافات كل خطوة فيه ١.٥ مرة اللي قبلها، والتدوير. باقي الملف مفيهوش ولا لون: كل حاجة [[var(--...)]].

**الأسباب مكتوبة في مكانين:** كومنت جنب كل لون في الـ CSS (للي هيعدّل الكود بعدك)، ولستة في الصفحة (لصاحب المكان).

**مقياس المسافات:** [[0.25rem]] وبعدها كل خطوة ×١.٥ تقريبًا. لما كل المسافات من نفس المقياس، الصفحة بتبان مترتبة حتى لو مش واخد بالك ليه.

**التباين اتحسب لكل لون:** الأخضر الغامق والأزرق مختارين غامقين كفاية للكلام الأبيض. والتنبيه كلامه بني غامق على أصفر فاتح، مش أبيض على أصفر (ده تباينه قليل جدًا).

~~~text الناتج (Chrome)
التباين: زرار الطلب 7.13:1   زرار التليفون 6.70:1   التنبيه 8.15:1   الكلام على الخلفية 15.98:1   الشريط 7.13:1
بحث على # و rgb( و white و black في الملف بعد :root: ولا واحد
غيّرت --color-main و --color-call و --color-bg من DevTools بس:
  الشريط rgb(124, 45, 18)   زرار التليفون rgb(67, 56, 202)   الخلفية rgb(255, 251, 235)   دايرة اللون rgb(124, 45, 18)
axe: 0 violations   الـ validator: مفيش رسايل   CSS validator: No Error Found
~~~` }
      ],
      l: 1,
      n: "px ثابت، و rem بيحترم إعدادات المستخدم، و clamp بيكبّر مع الشاشة، والمتغيرات بتخلي التغيير في مكان واحد",
      items: [
        {
          cmd: "rem و em",
          ref: [
            { t: "MDN: rem", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types" },
            { t: "MDN: <dimension>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/dimension" },
            { t: "MDN: <length>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length" },
            { t: "MDN: <length-percentage>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length-percentage" },
            { t: "MDN: <percentage>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/percentage" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[html { font-size: 100% }]] والمستخدم مخلّي خط المتصفح 20px (Large). احسب بالبكسل: [[h2 { font-size: 1.5rem }]]، و [[.btn { font-size: 0.875rem; padding: 0.75em 1.5em }]]، و [[.note { font-size: 0.8em }]] جوه فقرة [[1.25rem]].`, done: R`h2 = 30، والزرار خطه 17.5 والـ padding 13.125 و 26.25، والـ note = 0.8 × 25 = 20. واتأكدت من Computed بعد ما غيّرت الخط لـ Large.`, sol: R`~~~live 240 240
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الوحدات</title>
<style>
  html { font-size: 100%; }
  h2 { font-size: 1.5rem; }
  .btn { font-size: 0.875rem; padding: 0.75em 1.5em; }
  .para { font-size: 1.25rem; }
  .note { font-size: 0.8em; }
</style>
</head>
<body>
<main>
  <h1>الحساب</h1>
  <h2>عنوان</h2>
  <button class="btn">زرار</button>
  <p class="para">فقرة <span class="note">ملاحظة</span></p>
</main>
</body>
</html>
~~~

**الحساب خطوة بخطوة، و 1rem = 20px لأن [[html]] بـ 100% من إعداد المتصفح:**

| العنصر | الحساب | الناتج |
|---|---|---|
| h2 | 1.5 × 20 | 30 |
| خط الزرار | 0.875 × 20 | 17.5 |
| padding فوق وتحت | 0.75 × 17.5 | 13.125 |
| padding الجنب | 1.5 × 17.5 | 26.25 |
| الفقرة | 1.25 × 20 | 25 |
| note | 0.8 × 25 | 20 |

**الفرق:** [[rem]] بيتحسب من خط الـ [[html]] دايمًا. [[em]] بيتحسب من خط العنصر نفسه لو استخدمته في [[padding]]، ومن خط الأب لو استخدمته في [[font-size]]. عشان كده الـ padding اتحسب من 17.5، والـ note من 25.

**الغلطة الشائعة:** تحسب الـ padding من 20. الـ [[em]] في الـ padding بيقرا خط الزرار نفسه بعد ما اتحسب.

~~~text الناتج
الخط الافتراضي في المتصفح = 20px (Large)
h2 font-size    = 30px
.btn font-size  = 17.5px
.btn padding    = 13.125px 26.25px
.note font-size = 20px
~~~` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** حد كتب [[html { font-size: 62.5%; }]] عشان «1rem = 10px أسهل في الحساب»، وعنده [[@media (min-width: 40rem)]]. على شاشة عرضها 500: عنصر [[width: 40rem]] عرضه كام؟ والـ media query دي شغالة؟`, done: R`العنصر 400px (40 × 10)، بس الـ media query **مش** شغالة: الـ rem جوه media query بيتحسب على 16 مش على html، يعني 640px. اتقاس في Chrome: [[matchMedia('(min-width: 40rem)').matches]] رجّع false و [[30rem]] (480) رجّع true. فالـ 62.5% بتخلي الأرقام في الـ CSS والـ media queries تتكلم لغتين.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>62.5</title>
<style>
  html { font-size: 62.5%; }
  .box { width: 40rem; background: #bfdbfe; }
  @media (min-width: 40rem) {
    .box { background: #fca5a5; }
  }
</style>
</head>
<body>
<div class="box">عرضي كام؟</div>
</body>
</html>
~~~

**الإجابة:** العنصر 400px، والـ media query مش شغالة.

**ليه الرقمين مختلفين:** جوه الـ CSS العادي [[rem]] بيقرا خط الـ [[html]]، فـ 40 × 10 = 400. لكن media query بتتفحص على مستوى المتصفح نفسه قبل ما يطبّق أي CSS، فبتاخد الخط الافتراضي 16: 40 × 16 = 640. والشاشة 500، يعني الشرط مش متحقق.

يعني نفس الكلمة [[40rem]] في نفس الملف معناها حاجتين.

**الحل:** سيب [[html]] على 100%، وخلي الأرقام بسيطة بمتغيرات لو عايز، زي [[--space-4: 1rem]].

**الغلطة الشائعة:** تعمل 62.5% وبعدين تحتاج تكتب [[font-size: 1.6rem]] على الـ body عشان ترجع النص 16، وأي مكتبة بتفترض 1rem = 16 هتبان صغيرة.

~~~text الناتج
شاشة عرضها 500:
عرض .box = 400px
matchMedia('(min-width: 40rem)').matches = false
matchMedia('(min-width: 30rem)').matches = true   (30 × 16 = 480)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** قايمة متداخلة ٣ مستويات، وكل [[li]] عليه [[font-size: 0.9em]]، والمستوى التالت بقى صغير جدًا (اتقاس 11.664px في الدرس).`, done: R`بعد [[font-size: 0.9rem]] التلات مستويات بقوا 14.4px كلهم، ولو عايز المستوى الأول بس أصغر استخدم [[.menu > li]]. وكتبت إمتى em جوه em بيبقى مقصود (padding الزرار) وإمتى غلط (الخط المتداخل).`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>القايمة</title>
<style>
  .menu li { font-size: 0.9rem; }
</style>
</head>
<body>
<ul class="menu">
  <li id="a">المستوى ١
    <ul>
      <li id="b">المستوى ٢
        <ul><li id="c">المستوى ٣</li></ul>
      </li>
    </ul>
  </li>
</ul>
</body>
</html>
~~~

**السبب:** [[em]] في الـ [[font-size]] نسبة من خط الأب. فكل مستوى بياخد 90% من اللي قبله، والأرقام بتتضرب: 16 ثم 14.4 ثم 12.96 ثم 11.664. دي اسمها compounding.

**الحل:** [[rem]] بيتحسب من الجذر، فمبيتراكمش.

ولو عايز المستوى الأول بس أصغر: [[.menu > li { font-size: 0.9em; }]].

**إمتى em جوه em مقصود:** padding الزرار والمسافة حوالين أيقونة، لأنك عايزها تكبر مع حجم الزرار نفسه. وإمتى غلط: خط عناصر متداخلة في بعضها، زي قوايم وتعليقات.

**الغلطة الشائعة:** تعالجها بتحديد حجم لكل مستوى بإيدك. كل مستوى جديد هيحتاج سطر.

~~~text الناتج
                 مستوى ١      مستوى ٢      مستوى ٣
قبل (0.9em)      14.4px       12.96px       11.664px
بعد (0.9rem)     14.4px       14.4px       14.4px
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** ٣ أزرار sm و md و lg، الفرق بينهم سطر [[font-size]] بس، والـ padding و [[border-radius]] والأيقونة ([[width: 1.25em]]) كلهم بـ em فبيكبروا لوحدهم.`, done: R`الـ CSS بتاع الأحجام ٣ سطور بس، وفي Computed الـ padding بتاع الـ lg ضعف الـ sm لو الخط ضعف، والأيقونة دايمًا قد الكلام، والـ border نفسه [[1px]] في التلاتة.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأحجام</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5em;
    padding: 0.5em 1em;
    border: 1px solid #0f766e;
    border-radius: 0.5em;
    background: #0f766e;
    color: #fff;
    cursor: pointer;
  }
  .btn svg { width: 1.25em; height: 1.25em; }
  .btn--sm { font-size: 0.75rem; }
  .btn--md { font-size: 1rem; }
  .btn--lg { font-size: 1.5rem; }
</style>
</head>
<body>
<main>
<h1>الأزرار</h1>
<button class="btn btn--sm"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>احفظ</button>
<button class="btn btn--md"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>احفظ</button>
<button class="btn btn--lg"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>احفظ</button>
</main>
</body>
</html>
~~~

**الفكرة:** كل مقاس في [[.btn]] مكتوب بـ [[em]]، يعني نسبة من خط الزرار. فلما خط الزرار يتغيّر، الـ padding والزوايا والأيقونة والمسافة بيتغيّروا معاه تلقائي. الثلاث سطور الأخيرة هم كل الفرق.

**ليه الـ border** [[1px]] **مش em:** الحدود مش بتحتاج تكبر مع الخط. لو كتبتها [[0.1em]] هتطلع 2.4px في الكبير، وممكن 1.2px في الصغير، والزرار يبان باهت.

**الغلطة الشائعة:** تكتب [[.btn--lg { padding: 18px 36px; }]] لكل حجم. كده أي تعديل في النسبة لازم يتكرر ٣ مرات.

~~~text الناتج
          font-size   padding         radius   الأيقونة   border
sm        12px        6px 12px      6px      15×15    1px
md        16px        8px 16px      8px      20×20    1px
lg        24px        12px 24px     12px     30×30    1px

padding الـ lg ÷ padding الـ sm = 2  ونسبة الخط = 2
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**قارن وقيس:** صفحتين نسخة واحدة، واحدة كلها px وواحدة كلها rem. كبّر خط المتصفح من الإعدادات لـ Very large، وقيس h1 والفقرة والـ padding في الاتنين.`, done: R`صفحة الـ px متغيّرتش ولا بكسل، وصفحة الـ rem كبرت كلها بنفس النسبة. وكتبت ليه ده بيفرق لمستخدم نظره ضعيف (مش بيعمل zoom، بيغيّر الخط من الإعدادات مرة واحدة).`, sol: R`الصفحتين نسخة واحدة، والفرق الوحدة:

~~~live 200 200 px.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>px</title>
<style>
  h1 { font-size: 40px; padding: 16px; }
  p { font-size: 16px; padding: 16px; }
</style>
</head>
<body>
<h1>عنوان</h1>
<p>فقرة</p>
</body>
</html>
~~~

~~~live 200 200 rem.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>rem</title>
<style>
  h1 { font-size: 2.5rem; padding: 1rem; }
  p { font-size: 1rem; padding: 1rem; }
</style>
</head>
<body>
<h1>عنوان</h1>
<p>فقرة</p>
</body>
</html>
~~~

**اللي بيحصل:** في إعدادات المتصفح، Font size تغيير بيأثر على الخط الافتراضي. و [[rem]] مبني عليه، فالصفحة كلها بتكبر بنفس النسبة. أما [[px]] فرقم ثابت مش بيسأل الإعدادات.

**ليه بيفرق:** مستخدم نظره ضعيف غالبًا مش بيعمل zoom لكل موقع. بيغيّر الخط مرة واحدة من الإعدادات، ومتوقع كل المواقع تحترم ده. لو موقعك px، اختياره اتجاهل.

**الغلطة الشائعة:** تعتبر zoom كفاية. الـ zoom بيكبّر الاتنين، لكنه إعداد تاني غير حجم الخط.

~~~text الناتج
خط المتصفح 16 ثم 24 (Very large):

                      16px        24px
px.html   h1          40px      40px
px.html   p           16px      16px
px.html   padding     16px      16px
rem.html  h1          40px      60px
rem.html  p           16px      24px
rem.html  padding     16px      24px
~~~` },
          ],
          title: "أنهي وحدة للخط والمسافات؟",
          desc: R`[[px]] ثابت. [[rem]] مضروب في حجم خط الـ [[html]] (افتراضيًا 16px، فـ [[1rem]] = 16px). [[em]] مضروب في حجم خط العنصر نفسه. و [[%]] نسبة من الأب (العرض غالبًا).

القاعدة العملية: [[rem]] للخطوط والمسافات، عشان لو المستخدم كبّر خط المتصفح من الإعدادات، الموقع كله يكبر معاه. و [[em]] للحاجات اللي لازم تكبر مع خط العنصر نفسه، زي padding الزرار. و [[px]] للحاجات الرفيعة زي الـ border.`,
          example: R`html { font-size: 100%; }
h1 { font-size: 2rem; }
.btn { font-size: 1rem; padding: 0.5em 1em; }
.btn-lg { font-size: 1.25rem; }
.card { border: 1px solid lightgray; border-radius: 0.75rem; }
.sidebar { width: 25%; }
.menu li { font-size: 0.9em; }`,
          try: R`من إعدادات المتصفح › Appearance › Font size خليها Large، وافتح صفحة مكتوبة بـ px وصفحة بـ rem: الأولى مش هتتغير. وبعدين اعمل ul جوه ul جوه ul بـ [[font-size: 0.9em]] وشوف الخط بيصغر مع كل مستوى.`,
          flag: "script",
          deep: {
            why: "فيه ناس كتير مكبّرة خط المتصفح لأن نظرهم ضعيف. لو موقعك كله px، الإعداد ده ملوش أي تأثير عليك. و rem بيحترمه من غير ما تعمل حاجة، وكمان التغيير بيبقى من مكان واحد.",
            how: R`[[rem]] = root em: بيتحسب من [[font-size]] بتاع [[<html>]] بس، مهما كان العنصر عميق. [[em]] على خاصية [[font-size]] بيتحسب من خط الأب، وعلى أي خاصية تانية (padding و margin و width) بيتحسب من خط العنصر نفسه. عشان كده em بيتراكم لما تستخدمه في font-size لعناصر جوه بعض.

الـ [[%]] مش دايمًا من نفس الحاجة: في [[width]] و [[padding]] و [[margin]] من عرض الأب، وفي [[height]] من ارتفاع الأب (ولو ارتفاع الأب auto، الـ % مش بتشتغل)، وفي [[font-size]] من خط الأب، وفي [[translate]] من العنصر نفسه.

Tailwind v4 كله rem: [[p-4]] = [[calc(var(--spacing) * 4)]] و [[--spacing]] = [[0.25rem]]، فـ p-4 = 1rem = 16px. و [[text-lg]] = [[1.125rem]]. ودا ليه المقاسات بتتظبط لوحدها مع إعدادات المستخدم.

والـ media queries بـ em أو rem بتتحسب من خط المتصفح الافتراضي، مش من خط الـ html بتاعك. و breakpoints بتاعة Tailwind v4 بالـ rem ([[md]] = [[48rem]] = 768px).`,
            when: R`rem للخطوط والمسافات والـ breakpoints. em للـ padding جوه مكون بيتغير حجمه، وللأيقونة اللي لازم تبقى قد الكلام ([[1em]]). px للـ borders والظلال.`,
            mistakes: R`[[html { font-size: 62.5% }]] عشان 1rem يبقى 10px: بيكسر أي مكتبة مفترضة 16 وبيكسر مقاسات Tailwind. وخط أساسي بـ px على html ([[font-size: 16px]]) بيلغي إعداد المستخدم. وفي الانترفيو: «rem من الأب» غلط، rem من الـ root، و em هو اللي من الأب (في font-size).`
          },
          teach: R`## المثال بيحوّل كل قيمة لبكسل في الآخر

المتصفح مبيرسمش بـ rem ولا em: قبل الرسم بيحوّل كل طول لـ px. فأحسن طريقة تفهم الوحدات إنك تشوف كل سطر في المثال **طلع كام px**. الأرقام اللي تحت مش تخمين: حطينا المثال في صفحة جوه div عرضه 800px وفتحناها في Chrome (headless)، وقرينا القيم بـ [[getComputedStyle]].

### إزاي تقرا الرقم النهائي بنفسك

[[getComputedStyle(عنصر)]] دالة في المتصفح بترجع القيم **المحسوبة** للعنصر، يعني بعد ما كل الوحدات اتحولت. اكتب في الـ Console:

~~~text Console
getComputedStyle(document.querySelector("h1")).fontSize
~~~

~~~text الناتج
'32px'
~~~

[[document.querySelector("h1")]] بيجيب أول [[h1]] في الصفحة، و [[.fontSize]] الخانة اللي عايزينها. ونفس الرقم موجود في DevTools › Elements › تاب Computed.

---

## ١. [[html { font-size: 100%; }]]

[[html]] هو العنصر الجذر (الـ root)، اللي كل الصفحة جواه. و [[100%]] هنا معناها «١٠٠٪ من حجم الخط الافتراضي بتاع المتصفح»، وده 16px لو المستخدم مغيّرش حاجة. ليه مكتبناش [[16px]] على طول؟ لأن [[16px]] رقم ثابت بيدوس على إعداد المستخدم، أما [[100%]] فبتاخد اللي هو اختاره.

## ٢. [[h1 { font-size: 2rem; }]]

[[rem]] اختصار **root em**: «اضرب في خط الـ root». يعني ٢ × 16 = **32px**، ومهما كان الـ h1 جوه عناصر كتير، الحسبة دايمًا من [[html]].

## ٣. [[.btn { font-size: 1rem; padding: 0.5em 1em; }]]

- [[.btn]] النقطة معناها كلاس: أي عنصر عليه [[class="btn"]].
- [[font-size: 1rem]] = 16px.
- [[padding: 0.5em 1em]]: لما تكتب قيمتين لـ padding، الأولى فوق وتحت والتانية يمين وشمال.
- [[em]] هنا (على خاصية غير font-size) بيتضرب في **خط العنصر نفسه**، وهو 16: يعني ٠.٥ × 16 = 8 فوق وتحت، و ١ × 16 = 16 على الجنبين.

~~~text المقاس الفعلي
font-size: 16px   padding-top: 8px   padding-left: 16px
~~~

## ٤. [[.btn-lg { font-size: 1.25rem; }]]

الزرار الكبير مكتوب [[class="btn btn-lg"]]، فعليه القاعدتين. الاتنين ليهم نفس الـ specificity (كلاس واحد)، فاللي جاية بعد في الملف تكسب في [[font-size]]: يبقى 1.25 × 16 = 20px. والـ padding لسه جاي من [[.btn]] بـ em، فبيتحسب من الـ 20 الجديدة لوحده:

~~~text المقاس الفعلي
font-size: 20px   padding-top: 10px   padding-left: 20px
~~~

ده بالظبط ليه الـ padding بالـ em: غيّرت الخط بس، والزرار كله كبر بنفس النسبة.

## ٥. [[.card { border: 1px solid lightgray; border-radius: 0.75rem; }]]

[[border]] اختصار ٣ حاجات: السُمك ([[1px]]) والشكل ([[solid]] = خط متصل) واللون. والتدوير ٠.٧٥ × 16 = **12px**. الـ border بالـ px عشان يفضل خط رفيع مهما الخط كبر.

## ٦. [[.sidebar { width: 25%; }]]

[[%]] في [[width]] من عرض الأب. الأب في التجربة عرضه 800، فالـ sidebar طلع **200px**.

## ٧. [[.menu li { font-size: 0.9em; }]]

المسافة بين [[.menu]] و [[li]] معناها «أي [[li]] جوه [[.menu]] في أي عمق». فلو عندك قايمة جوه قايمة جوه قايمة، التلات [[li]] كلهم عليهم القاعدة. و [[em]] على [[font-size]] بالذات بيتحسب من **خط الأب**، فبيتضرب مرة ورا مرة:

| المستوى | الحسبة | الناتج المتقاس |
|---|---|---|
| li الأول | 0.9 × 16 | 14.4px |
| li التاني | 0.9 × 14.4 | 12.96px |
| li التالت | 0.9 × 12.96 | 11.664px |

---

## لما المستخدم يكبّر الخط من الإعدادات

في Chrome، Settings › Appearance › Font size لما تختار Large، خط المتصفح الافتراضي بيبقى 20px بدل 16. فتحنا نفس الصفحة في Chrome متظبط على 20، وجنبها نسخة مكتوبة بـ [[html { font-size: 16px }]] و [[h1 { font-size: 32px }]]:

| العنصر | افتراضي (16) | Large (20) |
|---|---|---|
| h1 بـ [[2rem]] | 32px | 40px |
| h1 بـ [[32px]] | 32px | 32px (مكبرش) |
| .btn خط / padding | 16 / 8 و 16 | 20 / 10 و 20 |
| .btn-lg خط / padding | 20 / 10 و 20 | 25 / 12.5 و 25 |
| تدوير الكارت [[0.75rem]] | 12px | 15px |
| border الكارت [[1px]] | 1px | 1px |
| .sidebar [[25%]] | 200px | 200px |
| li الأول [[0.9em]] | 14.4px | 18px |

كل اللي بالـ rem و em كبر، واللي بالـ px والـ % فضل زي ما هو. والنسخة اللي بالـ px محستش بالإعداد خالص.

---

## الخلاصة

- [[px]] ثابت. [[rem]] = رقم × خط الـ [[html]]. [[em]] = رقم × خط العنصر نفسه، إلا في [[font-size]] فبيبقى × خط الأب.
- [[%]] في [[width]] من عرض الأب.
- الخطوط والمسافات بـ rem، والـ padding اللي لازم يكبر مع خط الزرار بـ em، والـ border بـ px.
- em على font-size في عناصر جوه بعض بيتضرب ويصغر مع كل مستوى.`,
          lines: [
            R`سيب الأساس زي ما هو (16px أو اللي المستخدم اختاره). متكتبش [[62.5%]] ولا px هنا.`,
            "32px افتراضيًا، وبيكبر لو المستخدم كبّر الخط.",
            "الخط 16، والـ padding بـ em يبقى 8 و 16. لو الخط اتغير الـ padding يتغير معاه.",
            "زرار أكبر: غيّر الخط بس، والـ padding كبر لوحده (0.5em من 20 = 10).",
            "الـ border بـ px عشان يفضل خط رفيع، والتدوير بـ rem.",
            R`ربع عرض الأب: الـ [[%]] في [[width]] نسبة من عرض العنصر اللي جواه، فلو الأب 800 الـ sidebar 200 مهما كبر الخط.`,
            "خطر: em جوه em بيتضرب. li جوه li جوه li بيصغر كل مرة."
          ],
          sol: R`بعد ما تخلّي Font size «Large» (بيبقى 20px بدل 16): الصفحة المكتوبة بـ rem الخط بتاعها كبر (h1 بـ [[2rem]] بقى 40px بدل 32)، والمسافات اللي بالـ rem و em كبرت معاه. الصفحة المكتوبة بـ [[font-size: 16px]] مفيش فيها حاجة اتغيرت. (الـ zoom بـ Ctrl و + بيكبّر الاتنين، فهو مش الاختبار ده.)

الـ ul المتداخلة بـ [[0.9em]]: المستوى الأول 14.4px، والتاني 12.96px، والتالت 11.664px، لأن كل em بيتحسب من خط الأب اللي اتصغّر قبله. تقدر تشوف الأرقام دي في Computed › font-size على كل li.

لو الخط مصغرش مع كل مستوى، غالبًا حطيت الـ font-size على [[li]] بس بدل [[ul]]، أو كتبت rem بدل em. والحل لو مش عايز الصغر ده: استخدم [[rem]] للخط، و em للحاجات اللي المفروض تتناسب مع خط العنصر نفسه زي الـ padding.`
        },
        {
          cmd: "dvh",
          ref: [
            { t: "MDN: dvh", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** على الكمبيوتر، قيس ارتفاع ٤ عناصر: [[100vh]] و [[100svh]] و [[100lvh]] و [[100dvh]]، وقارنهم بـ [[innerHeight]].`, done: R`في Chrome على الكمبيوتر الأربعة نفس الرقم (700 في نافذة ارتفاعها 700) لأن مفيش شريط بيظهر ويختفي. الفرق بيبان على الموبايل بس، فاعرف إن DevTools وضع الموبايل مش بيحاكي الشريط ده، ولازم تجرّب على جهاز حقيقي.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>vh</title>
<style>
  body { margin: 0; }
  div { position: absolute; top: 0; width: 10px; }
  #a { height: 100vh; }
  #b { height: 100svh; }
  #c { height: 100lvh; }
  #d { height: 100dvh; }
</style>
</head>
<body>
<div id="a"></div><div id="b"></div><div id="c"></div><div id="d"></div>
</body>
</html>
~~~

~~~js
for (const id of ['a', 'b', 'c', 'd']) {
  console.log(id, document.getElementById(id).getBoundingClientRect().height);
}
console.log('innerHeight', innerHeight);
~~~

| الوحدة | معناها على الموبايل |
|---|---|
| [[svh]] | أصغر ارتفاع: شريط المتصفح ظاهر |
| [[lvh]] | أكبر ارتفاع: الشريط مستخبي |
| [[dvh]] | الارتفاع الحالي، وبيتغيّر وانت بتنزل |
| [[vh]] | غالبًا زي [[lvh]] على الموبايل |

**ليه الأربعة زي بعض:** على الكمبيوتر مفيش شريط بيختفي، فالأصغر والأكبر رقم واحد.

**الغلطة الشائعة:** تختبر في وضع الموبايل في DevTools وتقول «شغال». الوضع ده بيغيّر مقاس الشاشة بس، وشريط العنوان بتاع الموبايل مش موجود فيه. لازم جهاز حقيقي.

~~~text الناتج
نافذة ارتفاعها 700:
100vh   = 700
100svh  = 700
100lvh  = 700
100dvh  = 700
innerHeight = 700
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** هيرو عليه [[height: 100vh]] وزرار «احجز» في آخره، وعلى موبايل حقيقي الزرار تحت شريط المتصفح. وكمان فيه [[.banner { width: 100vw }]] عامل scroll أفقي على ويندوز.`, done: R`الهيرو بقى [[min-height: 100svh]] (و [[100vh]] قبلها للمتصفحات القديمة) فالزرار ظاهر على الموبايل والمحتوى لو طويل بيطوّل الهيرو بدل ما يتقص، والـ banner بقى [[width: 100%]] و [[scrollWidth]] بقى زي [[clientWidth]].`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيرو</title>
<style>
  body { margin: 0; font-family: system-ui; }
  .hero {
    min-height: 100vh;
    min-height: 100svh;
    display: grid;
    align-content: space-between;
    padding: 24px;
    box-sizing: border-box;
    background: #ecfeff;
  }
  .banner { width: 100%; background: #0f766e; color: #fff; }
  .more { height: 1200px; }
</style>
</head>
<body>
<main>
  <section class="hero">
    <h1>احجز ميعادك</h1>
    <a href="#book">احجز</a>
  </section>
  <div class="banner">عرض اليوم</div>
  <div class="more"></div>
</main>
</body>
</html>
~~~

**تصليح الهيرو:**

- [[100vh]] على الموبايل بيساوي الارتفاع الأكبر، يعني الزرار اللي في آخره بيروح تحت شريط المتصفح. [[100svh]] أصغر ارتفاع مضمون، فالزرار دايمًا ظاهر.
- [[min-height]] مش [[height]]: لو المحتوى طويل، الهيرو يطول بدل ما يتقص.
- السطر الأول [[100vh]] للمتصفحات القديمة: اللي مبيعرفش [[svh]] بيرمي السطر التاني، ويفضل على الأول.

**تصليح الـ banner:** [[100vw]] بتحسب عرض النافذة **شامل** شريط الـ scroll. على ويندوز الشريط بياخد مكان، فالعنصر بيبقى أعرض من الصفحة بعرضه. [[100%]] بتحسب من الأب، فمفيش زيادة.

**الغلطة الشائعة:** تختبر على ماك أو موبايل، الشريط هناك عايم ومبياخدش مكان، فالمشكلة مش هتبان وهتظهر عند أول مستخدم ويندوز.

~~~text الناتج
Chrome بشريط scroll ظاهر (زي ويندوز) على عرض 800:

                     scrollWidth    clientWidth    scroll أفقي
banner: 100vw        800           785           15px
banner: 100%         785           785           0px

الهيرو: min-height = 600px  وارتفاعه الفعلي 600 على نافذة 600
لو المحتوى طويل، الهيرو بقى 1054.88 بدل ما يتقص
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** شاشة شات لتطبيق متخيل: [[.chat { height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }]]، والرسايل في النص عليها [[overflow-y: auto]]، وحقل الكتابة تحت.`, done: R`الهيدر وحقل الكتابة ثابتين والرسايل بس اللي بتعمل scroll، والصفحة نفسها مفيهاش scroll ([[document.documentElement.scrollHeight]] = [[innerHeight]])، وعلى موبايل حقيقي حقل الكتابة مش بيستخبى تحت الشريط.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشات</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .chat { height: 100dvh; display: grid; grid-template-rows: auto 1fr auto; }
  .chat__head { padding: 12px; background: #0f766e; color: #fff; }
  .chat__head h1 { margin: 0; font-size: 1.125rem; }
  .chat__msgs { overflow-y: auto; padding: 12px; background: #f4f4f5; }
  .chat__msgs p { margin: 0 0 8px; padding: 8px 12px; background: #fff; border-radius: 12px; width: fit-content; max-width: 80%; }
  .chat__form { display: flex; gap: 8px; padding: 8px; border-block-start: 1px solid #d4d4d8; }
  .chat__form input { flex: 1; min-width: 0; padding: 10px; font: inherit; }
</style>
</head>
<body>
<main class="chat">
  <header class="chat__head"><h1>شات الدعم</h1></header>
  <section class="chat__msgs" id="msgs" tabindex="0" aria-label="الرسايل"></section>
  <form class="chat__form">
    <input id="m" aria-label="اكتب رسالة" autocomplete="off">
    <button>ابعت</button>
  </form>
</main>
<script>
  const msgs = document.querySelector('#msgs');
  for (let i = 1; i <= 40; i++) {
    const p = document.createElement('p');
    p.textContent = 'رسالة رقم ' + i;
    msgs.append(p);
  }
  msgs.scrollTop = msgs.scrollHeight;
$__lt/script>
</body>
</html>
~~~

**السطور المهمة:**

- [[height: 100dvh]]: الشات بالظبط قد الشاشة الحالية، فالحقل مبيستخباش.
- [[grid-template-rows: auto 1fr auto]]: الهيدر والحقل قد محتواهم، والنص ياخد الباقي.
- [[overflow-y: auto]]: الـ scroll في الرسايل بس. وهو كمان اللي بيسمح للصف يصغر عن محتواه. من غيره عنصر الـ grid مبيصغرش، فالرسايل بتزق الصفحة كلها، زي ما هتشوف في الناتج.
- [[msgs.scrollTop = msgs.scrollHeight]]: ابدأ من آخر رسالة.

**الغلطة الشائعة:** تستخدم [[100vh]] هنا. على الموبايل حقل الكتابة هيبقى تحت شريط المتصفح، وده الجزء الأهم في الشاشة.

~~~text الناتج
شاشة 360×640:
scrollHeight للصفحة = 640   innerHeight = 640   (مفيش scroll للصفحة)
الرسايل: 530px ظاهر من 1824px، وبتعمل scroll لوحدها
y الهيدر قبل وبعد scroll الرسايل: 0 و 0
bottom الحقل = 640
من غير overflow-y: auto: scrollHeight للصفحة = 1934
overflow أفقي: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN اعرف الوحدات اللي من نفس العيلة غير vh: [[vi]] و [[vb]] و [[vmin]] و [[vmax]]، وإيه علاقة [[vi]] بالـ RTL والكتابة الرأسي.`, done: R`كتبت تعريف كل واحدة، وعرفت إن [[vi]] و [[vb]] «logical» (inline و block) فبتتبع اتجاه الكتابة، وإن [[vmin]] مفيدة لحاجة لازم تكفي الشاشة في الاتجاهين (لوجو في نص الشاشة مثلًا).`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الوحدات</title>
<style>
  div { height: 10px; background: teal; }
  #vi { width: 10vi; }
  #vb { width: 10vb; }
  #vmin { width: 10vmin; }
  #vmax { width: 10vmax; }
</style>
</head>
<body>
<div id="vi"></div><div id="vb"></div><div id="vmin"></div><div id="vmax"></div>
</body>
</html>
~~~

**التعاريف:**

| الوحدة | 1 منها يساوي |
|---|---|
| [[vi]] | 1% من الشاشة في اتجاه سطر الكلام (inline) |
| [[vb]] | 1% من الشاشة في اتجاه تتابع السطور (block) |
| [[vmin]] | 1% من الأصغر بين العرض والارتفاع |
| [[vmax]] | 1% من الأكبر بين العرض والارتفاع |

**علاقتها بالـ RTL:** في العربي والإنجليزي الكلام أفقي، فـ [[vi]] = [[vw]]، سواء [[rtl]] أو [[ltr]]. الفرق بيظهر في [[writing-mode: vertical-rl]]، زي الياباني: السطر بقى رأسي، فـ [[vi]] بقت من الارتفاع. يعني [[vi]] مش مرتبطة باتجاه الكلام شمال ويمين، مرتبطة بمحور السطر.

**إمتى** [[vmin]]**:** لوجو في نص الشاشة لازم يكفي طولًا وعرضًا: [[width: 50vmin]] مش هيطلع برّه في أي وضع للموبايل.

**الغلطة الشائعة:** تفتكر إن [[vi]] بتتعكس في RTL. الاتجاه بيقلب مكان البداية، مش مقاس المحور.

~~~text الناتج
نافذة 1280×800:
           أفقي     vertical-rl
10vi       128    80
10vb       80    128
10vmin     80
10vmax     128
~~~` },
            { lvl: 'تطبيق', t: R`**محاكاة:** اعمل صفحة بتطبع في ركنها [[innerHeight]] وارتفاع عنصر [[100vh]] و [[100dvh]] و [[100svh]] كل ما الشاشة تتغيّر ([[resize]])، وافتحها من موبايلك وانزل وطلع عشان الشريط يختفي ويظهر.`, done: R`كتبت الأرقام في الحالتين (الشريط ظاهر ومستخبي) من موبايلك واسم المتصفح ونسخته، ولاحظت مين فيهم اتغيّر (dvh) ومين ثابت (svh و lvh)، والـ vh ساوى أنهي واحد فيهم.`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قياس</title>
<style>
  body { margin: 0; font: 14px system-ui; }
  #hud { position: fixed; inset-block-start: 8px; inset-inline-start: 8px; padding: 8px; background: #111; color: #fff; direction: ltr; }
  .probe { position: absolute; top: 0; width: 1px; visibility: hidden; }
  #vh { height: 100vh; } #dvh { height: 100dvh; } #svh { height: 100svh; } #lvh { height: 100lvh; }
  main { height: 3000px; }
</style>
</head>
<body>
<main><h1>انزل واطلع</h1></main>
<div class="probe" id="vh"></div><div class="probe" id="dvh"></div>
<div class="probe" id="svh"></div><div class="probe" id="lvh"></div>
<pre id="hud"></pre>
<script>
  const h = (id) => Math.round(document.getElementById(id).getBoundingClientRect().height);
  function show() {
    document.querySelector('#hud').textContent =
      $__btinnerHeight $__{innerHeight}\nvh $__{h('vh')}  dvh $__{h('dvh')}\nsvh $__{h('svh')}  lvh $__{h('lvh')}$__bt;
  }
  addEventListener('resize', show);
  addEventListener('scroll', show, { passive: true });
  show();
$__lt/script>
</body>
</html>
~~~

ارفعها أو شغّل سيرفر محلي على نفس الشبكة ([[npx serve .]])، وافتحها من موبايلك.

**القراءة المتوقعة، والأرقام نفسها هتكتبها انت من جهازك:**

| العنصر | الشريط ظاهر | الشريط مستخبي |
|---|---|---|
| [[svh]] | ثابت (الأصغر) | ثابت |
| [[lvh]] | ثابت (الأكبر) | ثابت |
| [[dvh]] | يساوي svh | يساوي lvh |
| [[vh]] | غالبًا يساوي lvh | يساوي lvh |

الجدول ده من وثائق MDN، لأن شريط المتصفح مش موجود في Chrome على الكمبيوتر، فمش ممكن يتقاس هنا. اللي اتقاس هنا هو تحديث الأرقام مع [[resize]].

- [[position: absolute]] و [[visibility: hidden]]: عناصر قياس مبتأثرش على الصفحة.
- [[passive: true]]: بتقول للمتصفح إن الدالة مش هتمنع الـ scroll، فالنزول يفضل ناعم.
- [[direction: ltr]] على الشاشة الصغيرة، عشان الأرقام تتقري بالترتيب.

**الغلطة الشائعة:** تستخدم [[dvh]] لهيرو طويل. وانت بتنزل الشريط بيختفي، فالهيرو يتغيّر مقاسه والصفحة تتهز. لهيرو استخدم [[svh]]، و [[dvh]] لشاشات زي الشات.

~~~text الناتج
في Chrome على الكمبيوتر، أول ما النافذة تفتح 1280×700:
innerHeight 700
vh 700  dvh 700
svh 700  lvh 700

بعد resize لـ 1280×500:
innerHeight 500
vh 500  dvh 500
svh 500  lvh 500
~~~` },
          ],
          title: "ارتفاع الشاشة بالظبط على الموبايل",
          desc: R`[[vw]] و [[vh]] نسبة من عرض وارتفاع الشاشة: [[100vh]] = الشاشة كلها. المشكلة إن على الموبايل شريط العنوان بيظهر ويختفي، و [[100vh]] محسوب على الشاشة وهو مستخبي، فالعنصر بيطلع أطول من الشاشة وزرار تحت بيستخبى.

الحل الوحدات الجديدة: [[dvh]] (dynamic) بتتغير مع الشريط، و [[svh]] (small) على أصغر حالة، و [[lvh]] (large) على أكبر حالة.`,
          example: R`.hero {
  min-height: 100vh;
  min-height: 100svh;
}
.app-shell {
  height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}
.full-bleed { width: 100vw; }
.full-width { width: 100%; }`,
          try: R`افتح صفحة فيها [[height: 100vh]] وزرار في آخرها من موبايل حقيقي: هتلاقي الزرار تحت الشريط. غيّر لـ [[100dvh]] وبعدين [[100svh]] وقارن وانت بتعمل scroll.`,
          flag: "script",
          deep: {
            why: "أي صفحة فيها hero «قد الشاشة»، أو تطبيق شكله app (شات، داشبورد) على الموبايل، كان بيبوظ بسبب شريط العنوان. سنين والناس بتحسب الارتفاع بـ JavaScript. الوحدات الجديدة حلّت ده بالـ CSS بس.",
            how: R`المتصفح على الموبايل ليه حالتين: الشريط ظاهر (الشاشة أصغر) ومستخبي (أكبر). [[vh]] القديمة بتتحسب على الحالة الكبيرة عشان الصفحة متتنطش وانت بتعمل scroll. [[svh]] على الصغيرة، و [[lvh]] على الكبيرة، و [[dvh]] بتتغير مع الشريط لحظة بلحظة.

[[dvh]] حلوة للتطبيقات اللي شاشتها ثابتة (شات، محرر). بس في صفحة بتعمل scroll، تغيّرها ممكن يعمل relayout وحركة في المحتوى وانت نازل، عشان كده [[svh]] غالبًا أأمن للـ hero.

المتصفحات كلها بتدعمهم من أواخر 2022، و Tailwind فيه [[h-dvh]] و [[min-h-svh]] و [[h-screen]] (اللي هي 100vh). وكمان [[vw]] بيشمل عرض الـ scrollbar على الديسكتوب، فـ [[100vw]] أعرض من الصفحة بشوية ويطلع scroll أفقي. لو عايز العرض الكامل خد [[100%]] من عنصر عرضه الصفحة.`,
            when: R`hero بـ [[min-h-svh]]. تطبيق بهيدر وفوتر ثابتين بـ [[h-dvh]]. و vw للخطوط المرنة مع clamp (الدرس الجاي).`,
            mistakes: R`[[h-screen]] لسكشن فيه كلام كتير على الموبايل: [[height]] ثابت فالكلام يطلع برا، استخدم [[min-height]]. و [[w-screen]] يعمل scroll أفقي على ويندوز.`
          },
          teach: R`## المثال فيه ٣ قواعد: هيرو، وهيكل تطبيق، وعرض كامل

قبل ما نفك الكود: [[vh]] اختصار **viewport height**، و [[vw]] **viewport width**. الـ viewport هو الجزء من الشاشة اللي الصفحة بتترسم فيه. و [[1vh]] = ١٪ من ارتفاعه، فـ [[100vh]] = الارتفاع كله.

القيم اللي تحت اتقاست في Chrome على ديسكتوب بـ viewport مقاسه 1200 × 800. على الديسكتوب مفيش شريط عنوان بيظهر ويختفي، فـ vh و svh و dvh كلهم بيطلعوا نفس الرقم (800). الفرق بينهم بيبان على الموبايل بس، وده جاي من الـ specs ومن تجربة الـ sol على موبايل حقيقي.

---

## ١. الهيرو: نفس الخاصية مكتوبة مرتين

~~~text style.css
.hero {
  min-height: 100vh;
  min-height: 100svh;
}
~~~

- [[min-height]] = «أقل ارتفاع». العنصر ممكن يطول عن كده لو المحتوى كتير، بس عمره ما يقصر.
- ليه سطرين؟ لما المتصفح يلاقي نفس الخاصية مرتين، **الأخيرة بتكسب**. بس لو المتصفح مش فاهم قيمة (متصفح قديم ميعرفش [[svh]])، بيرمي السطر ده كله كأنه مش موجود، فيفضل الأول. ده اسمه fallback: قيمة احتياطية للقديم، والجديدة للي فاهمها.
- [[svh]] = small viewport height: الارتفاع وشريط العنوان **ظاهر** (أصغر حالة)، فالهيرو عمره ما يطلع أطول من اللي باين.

~~~text الناتج (Chrome، شاشة 800)
min-height: 800px   الارتفاع الفعلي: 800px
~~~

## ٢. هيكل التطبيق

~~~text style.css
.app-shell {
  height: 100dvh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}
~~~

- [[dvh]] = dynamic viewport height: بيتغير لحظة بلحظة مع ظهور واختفاء الشريط. ومعاه [[height]] مش [[min-height]]، يعني الهيكل قد الشاشة **بالظبط**.
- [[display: grid]] و [[grid-template-rows: auto 1fr auto]]: ٣ صفوف. [[auto]] = قد المحتوى (الهيدر والفوتر)، و [[1fr]] = خد كل الباقي (المحتوى). الـ grid ليه درس جاي.

حطينا جواه header و main و footer فيهم كلمة واحدة، وده اللي اتقاس:

~~~text الناتج
height: 800px
grid-template-rows: 18px 764px 18px
~~~

الهيدر والفوتر 18px (ارتفاع سطر كلام واحد)، والـ main أخد الباقي: 800 - 18 - 18 = 764.

## ٣. [[100vw]] ضد [[100%]]

~~~text style.css
.full-bleed { width: 100vw; }
.full-width { width: 100%; }
~~~

[[100vw]] = عرض الـ viewport **شامل الـ scrollbar**، و [[100%]] = عرض الأب (وعرض الـ body من غير الـ scrollbar). شغّلنا صفحة طويلة (فيها scroll) في Chrome مع scrollbar عادي عرضه 15px على ويندوز:

| القيمة | العرض المتقاس |
|---|---|
| [[100vw]] | 1200px: عرض النافذة كلها شامل الـ scrollbar |
| [[100%]] | 1185px: عرض الأب من غير الـ scrollbar (15px) |
| عرض الصفحة الظاهر ([[clientWidth]]) | 1185px، نفس الـ 100% بالظبط |
| عرض المحتوى كله ([[scrollWidth]]) | 1200px: يعني فيه 15px طالعين برّه وعاملين scroll أفقي |

يعني الـ [[100vw]] أعرض من الصفحة بـ 15px، والصفحة بقى فيها scroll أفقي 15px. على الماك والموبايل الـ scrollbar بيبقى عايم فوق المحتوى (عرضه صفر)، فمش هتشوف المشكلة هناك وهتتفاجئ بيها على ويندوز.

---

## الوحدات الأربعة على الموبايل

| الوحدة | بتتحسب على | مناسبة لـ |
|---|---|---|
| [[vh]] | الشاشة والشريط مستخبي (أكبر حالة) | مش أحسن اختيار على الموبايل |
| [[svh]] | الشريط ظاهر (أصغر حالة) | هيرو في صفحة بتعمل scroll |
| [[lvh]] | الشريط مستخبي (زي vh) | نادرًا |
| [[dvh]] | الحالة الحالية، وبتتغير | تطبيق شاشته ثابتة (شات، داشبورد) |

## الخلاصة

- الخاصية المكتوبة مرتين: الأخيرة بتكسب، والمتصفح القديم بيتجاهل اللي مش فاهمه ويفضل على الأولى.
- [[min-height: 100svh]] للهيرو، و [[height: 100dvh]] لهيكل تطبيق.
- [[100vw]] بيشمل الـ scrollbar، فللعرض الكامل استخدم [[100%]].
- DevTools على الديسكتوب مش هيوريك فرق بين vh و svh و dvh: جرّب على موبايل حقيقي.`,
          lines: [
            R`قاعدة سكشن الهيرو: أول جزء في الصفحة، وعايزينه يملا الشاشة على الأقل.`,
            "قيمة احتياطية للمتصفحات القديمة جدًا.",
            "لو المتصفح فاهم svh ياخدها: ارتفاع الشاشة والشريط ظاهر، فمش هيستخبى جزء منها.",
            "قفلة.",
            "هيكل تطبيق: هيدر ومحتوى وفوتر ثابتين على الشاشة.",
            "بالظبط قد الشاشة الظاهرة دلوقتي، وبيتغير لما الشريط يظهر ويختفي.",
            R`[[display: grid]] عشان نقسم الارتفاع ده لتلات صفوف في السطر اللي بعده.`,
            "الهيدر والفوتر قد محتواهم، والنص بياخد الباقي (grid في درس جاي).",
            "قفلة.",
            "عرض الشاشة كلها. خد بالك: على ويندوز بيشمل الـ scrollbar فيعمل scroll أفقي.",
            "عرض الأب. غالبًا ده اللي انت عايزه."
          ],
          sol: R`على موبايل حقيقي (Chrome على Android أو Safari على iPhone) أول ما الصفحة تفتح وشريط العنوان ظاهر: مع [[100vh]] الزرار اللي في الآخر مستخبي تحت شريط المتصفح، لأن 100vh = ارتفاع الشاشة لما الشريط يختفي (أكبر حالة)، ولازم تعمل scroll شوية عشان تشوفه.

مع [[100dvh]]: الزرار باين من الأول، ولما تعمل scroll والشريط يختفي العنصر بيطول معاه (ممكن تحس بنطّة صغيرة). مع [[100svh]]: الزرار باين من الأول، ولما الشريط يختفي بيفضل ثابت ويبان تحته فراغ صغير، بس مفيش أي نطّة.

وضع الموبايل في DevTools مش هيوريك الفرق ده، لأن مفيش شريط عنوان بيظهر ويختفي، فالتلاتة بيطلعوا نفس الرقم. لو جرّبت على موبايل ولسه الزرار مستخبي مع dvh، اتأكد إن مفيش [[height: 100vh]] تانية على body أو على أب فوقه.`
        },
        {
          cmd: "clamp()",
          ref: [
            { t: "MDN: clamp()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/clamp" },
            { t: "MDN: gap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/gap" },
            { t: "MDN: margin-inline", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-inline" },
            { t: "MDN: padding-block", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block" },
            { t: "MDN: max()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/max" },
            { t: "MDN: min()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/min" },
            { t: "MDN: padding-block-end", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-end" },
            { t: "MDN: padding-block-start", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-block-start" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[font-size: clamp(1rem, 0.5rem + 2vw, 1.5rem)]]. احسب الحجم على 375 و 768 و 1440، وبعدين اتأكد من Computed.`, done: R`375: 8 + 7.5 = 15.5 أقل من 16 فطلع 16px. 768: 8 + 15.36 = 23.36px. 1440: 8 + 28.8 = 36.8 أكبر من 24 فطلع 24px. و Chrome قال نفس التلاتة.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>clamp</title>
<style>
  h1 { font-size: clamp(1rem, 0.5rem + 2vw, 1.5rem); }
</style>
</head>
<body>
<h1>عنوان</h1>
</body>
</html>
~~~

**[[clamp(MIN, الوسط, MAX)]]** بيحسب الوسط، ولو طلع برّه الحد بيرجّع الحد. و 0.5rem = 8px، و 2vw = 2% من العرض.

| العرض | الوسط | النتيجة |
|---|---|---|
| 375 | 8 + 7.5 = 15.5 | أقل من 16، فـ 16 |
| 768 | 8 + 15.36 = 23.36 | جوه الحدود، فـ 23.36 |
| 1440 | 8 + 28.8 = 36.8 | أكبر من 24، فـ 24 |

**إمتى بيوصل للحدود:** المنطقة المرنة من عرض 400 (8 + 2vw = 16) لحد عرض 800 (8 + 2vw = 24).

**الغلطة الشائعة:** تكتب الحدود بالعكس [[clamp(24px, ..., 16px)]]. لما الـ MIN أكبر من الـ MAX، الـ MIN هو اللي بيكسب دايمًا، والخط يبقى ثابت.

~~~text الناتج
375   → 16px
768   → 23.36px
1440  → 24px
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** إيقاع مسافات واحد لكل أجزاء الصفحة: متغير [[--section-space: clamp(3rem, 8vw, 8rem)]] و [[section { padding-block: var(--section-space) }]]، و container بـ [[width: min(100% - 2rem, 1200px)]].`, done: R`على 375 الـ padding فوق وتحت 48px والـ container 343 (لو الـ body من غير margin)، وعلى 768 الـ padding 61.44 والـ container 736، وعلى 1440 الـ padding 115.2 والـ container 1200 وفي النص. ومفيش ولا media query.`, sol: R`~~~live 600 520
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الإيقاع</title>
<style>
  :root { --section-space: clamp(3rem, 8vw, 8rem); }
  body { margin: 0; font-family: system-ui; }
  section { padding-block: var(--section-space); }
  .container { width: min(100% - 2rem, 1200px); margin-inline: auto; }
  section:nth-child(even) { background: #f4f4f5; }
</style>
</head>
<body>
<main>
  <section><div class="container"><h1>الرئيسية</h1></div></section>
  <section><div class="container"><h2>المميزات</h2></div></section>
  <section><div class="container"><h2>الأسعار</h2></div></section>
</main>
</body>
</html>
~~~

**سطرين بيغنوا عن كذا media query:**

- [[clamp(3rem, 8vw, 8rem)]]: المسافة بين 48 و 128، وبتكبر مع الشاشة. ومكتوبة في متغير واحد، فكل الأجزاء بنفس الإيقاع.
- [[min(100% - 2rem, 1200px)]]: خد الأصغر. على الموبايل عرض الصفحة ناقص 32، فبيسيب 16 من كل ناحية. على الكبير 1200.
- [[margin-inline: auto]]: يوسّط الـ container.

وجوه [[min()]] مش محتاج [[calc()]]، والعلامات الحسابية شغالة مباشرة.

**الغلطة الشائعة:** تكتب [[max-width: 1200px; padding-inline: 16px]] من غير [[box-sizing]]. وكمان تكتب [[100% -2rem]] من غير مسافة بعد السالب. الـ [[-]] لازم مسافة من الناحيتين.

~~~text الناتج
العرض    padding-block    عرض الـ container    x
375      48px             343                 16
768      61.44px           736                 16
1440     115.2px            1200                120

media queries في الملف: 0
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** footer فيه اسم المتجر بخط عملاق ورا الروابط كخلفية: [[font-size: clamp(5rem, 20vw, 18rem)]] و [[line-height: 0.8]] و [[opacity: 0.08]]، ونصه السفلاني مقصوص بـ [[overflow: hidden]] على الـ footer.`, done: R`الكلمة عرضها قريب من عرض الشاشة على 375 و 1440 من غير ما تعمل scroll أفقي، والروابط اللي فوقها مقروءة وبتتضغط ([[pointer-events: none]] على الكلمة أو z-index)، والكلمة عليها [[aria-hidden="true"]] عشان متتقريش مرتين.`, sol: R`~~~live 190 190
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قهوة الصباح</title>
<style>
  body { margin: 0; font-family: system-ui; }
  .foot {
    position: relative;
    overflow: hidden;
    padding: 32px 16px 0;
    background: #1c1917;
    color: #fff;
  }
  .foot__links { position: relative; display: flex; gap: 16px; padding-block-end: 48px; }
  .foot a { color: #fff; }
  .foot__word {
    position: absolute;
    inset-inline: 0;
    bottom: -0.15em;
    text-align: center;
    white-space: nowrap;
    font-size: clamp(5rem, 20vw, 18rem);
    line-height: 0.8;
    font-weight: 800;
    opacity: 0.08;
    pointer-events: none;
  }
</style>
</head>
<body>
<main><h1>قهوة الصباح</h1></main>
<footer class="foot">
  <div class="foot__word" aria-hidden="true">قهوة الصباح</div>
  <nav class="foot__links" aria-label="الفوتر">
    <a href="#about">عننا</a>
    <a href="#menu">المنيو</a>
    <a href="#contact">تواصل</a>
  </nav>
</footer>
</body>
</html>
~~~

**اللي بيعمل الشكل:**

- [[position: absolute]] على الكلمة: مش بتاخد مكان، فالروابط بتحدد ارتفاع الفوتر.
- [[bottom: -0.15em]]: الكلمة نازلة تحت الفوتر شوية، و [[overflow: hidden]] بيقص نصها السفلاني.
- [[position: relative]] على الروابط: عشان تقف فوق الكلمة.
- [[pointer-events: none]]: الضغط يعدّي من الكلمة للي تحتها.
- [[aria-hidden="true"]]: اسم المتجر مكتوب في الصفحة، فالزينة متتقريش.

و [[overflow: hidden]] هنا مش خطر، لأن الفوتر مفيهوش sticky، والهدف قص حقيقي.

**الغلطة الشائعة:** تنسى [[white-space: nowrap]]، فالكلمة تنزل سطرين على الموبايل، أو تنسى [[overflow: hidden]] فيبقى فيه scroll أفقي على الشاشات الصغيرة.

~~~text الناتج
           عرض الشاشة    عرض الكلمة    scroll أفقي
375        375            331          0px
1440       1440           1190         0px

font-size: 375 = 80px   1440 = 288px
الضغط على مكان «المنيو» وصل لـ: المنيو
تباين الروابط: 17.49:1
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عنوان عربي كبير [[clamp()]] عليه [[letter-spacing: -0.02em]] (زي ما المواقع الإنجليزي بتعمل للعناوين). قيس عرض الكلام بـ [[Range.getBoundingClientRect()]] مع وبدون، وجرّب [[0.2em]] كمان، وبص على الحروف متوصلة ولا لأ.`, done: R`في Chrome 156 الحروف العربي فضلت متوصلة والعرض اتغيّر بالكاد (304 و 302 و 324 بخط 48px على «قهوة الصباح الطازة»، والفرق جاي من المسافات بين الكلمات) لأن Chrome مش بيفرّق حروف الكلمة العربي. المتصفحات التانية ممكن تفرّقها، فالمواقع بتكتب [[:lang(ar) h1 { letter-spacing: 0; }]] احتياطي.`, sol: R`~~~live 300 300
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحروف</title>
<style>
  h1 { font-size: 48px; width: fit-content; }
  #a { letter-spacing: normal; }
  #b { letter-spacing: -0.02em; }
  #c { letter-spacing: 0.2em; }
  :lang(ar) h1.safe { letter-spacing: 0; }
</style>
</head>
<body>
<main>
<h1 id="a">قهوة الصباح الطازة</h1>
<h1 id="b">قهوة الصباح الطازة</h1>
<h1 id="c">قهوة الصباح الطازة</h1>
</main>
</body>
</html>
~~~

~~~js
for (const id of ['a', 'b', 'c']) {
  const r = document.createRange();
  r.selectNodeContents(document.getElementById(id));
  console.log(id, r.getBoundingClientRect().width);
}
~~~

**اللي بيفرق:** العربي خط متصل: الحرف لازق في اللي بعده. لو المتصفح زوّد مسافة بين الحروف الوصلة هتتقطع. عشان كده Chrome مبيضيفش مسافة جوه الكلمة العربي، والعرض بيتغيّر بالكاد، والفرق جاي من المسافات بين الكلمات.

**ليه الاحتياطي:** مش كل المتصفحات بتتصرف كده، فـ [[letter-spacing]] المنسوخ من قالب إنجليزي ممكن يفرّق الحروف. السطر ده بيقفله:

~~~css
:lang(ar) h1 { letter-spacing: 0; }
~~~

**الغلطة الشائعة:** تنسخ [[letter-spacing: -0.02em]] من تصميم إنجليزي على موقع عربي من غير ما تفتحه بعينك. ولو عايز تمد الكلمة العربي بشكل صح، ده اسمه كشيدة، وليها طريقة تانية خالص.

~~~text الناتج
بخط 48px في Chrome 156:
من غير letter-spacing   → 304px
-0.02em                 → 302px
0.2em                   → 324px
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** ليه [[clamp(2rem, 5vw, 3.5rem)]] (من غير جزء rem في النص) مشكلة لمستخدم بيعمل zoom؟ ارجع لجدول الـ zoom في الدرس واكتبها في ٣ سطور.`, done: R`الشرح فيه: الـ vw مش بيكبر مع الـ zoom (الشاشة نفسها بتصغر بالـ CSS pixels)، فالخط بيفضل زي ما هو لحد ما يوصل للـ MIN، وده بيخالف WCAG (تكبير الكلام لـ 200%). وجزء rem جوه القيمة هو اللي بيخليه يكبر.`, sol: R`**الرد النموذجي في ٣ سطور:**

~~~text الشرح
الـ zoom بيصغّر عرض الشاشة بالـ CSS pixels، فـ 5vw بتصغر، وهي اللي بتتحكم في الخط بعد كده.
فالخط بينزل لحد ما يوصل للـ MIN، واللي بيظهر للعين تقريبًا هو هو، فالتكبير مفيهوش تأثير كبير.
وده بيخالف WCAG 1.4.4 (تكبير الكلام لـ 200%)، وجزء rem جوه القيمة هو اللي بيخليه يكبر فعلًا.
~~~

~~~css
/* مشكلة */
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }

/* أحسن: جزء rem + جزء بيتغيّر */
h1 { font-size: clamp(2rem, 1rem + 3vw, 3.5rem); }

/* الأقرب للضعف: جزء الـ rem أكبر، والـ MAX واسع */
h1 { font-size: clamp(2rem, 2.5rem + 1vw, 5rem); }
~~~

~~~view 360 500 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } h1 { margin: 0.5rem 0; line-height: 1.3; }
</style>

</head>
<body>
<p>نفس العنوان بالـ ٣ قيم (كبّر بـ Ctrl و + في الصفحة الكبيرة وشوف أنهي بيكبر):</p>
<h1 style="font-size: clamp(2rem, 5vw, 3.5rem)">مشكلة: clamp(2rem, 5vw, 3.5rem)</h1>
<h1 style="font-size: clamp(2rem, 1rem + 3vw, 3.5rem)">أحسن: clamp(2rem, 1rem + 3vw, 3.5rem)</h1>
<h1 style="font-size: clamp(2rem, 2.5rem + 1vw, 5rem)">الأقرب للضعف: clamp(2rem, 2.5rem + 1vw, 5rem)</h1>
</body>
</html>
~~~

**إزاي بنقيس:** zoom 200% على شاشة 1280 معناها إن عرض الصفحة بالـ CSS بقى 640، وكل CSS px بيترسم 2 بكسل حقيقي. فالحجم على الشاشة = الـ font-size × 2.

**ملحوظة:** جزء الـ rem لوحده مش كفاية: الصف التاني زاد 29% بس. كل ما جزء الـ rem يكبر قدام جزء الـ vw، الـ zoom يقرب من الضعف، زي الصف التالت. والـ MAX لازم يبقى واسع كفاية عشان ميوقفش الزيادة.

**الغلطة الشائعة:** تجرب الـ zoom على شاشتك وتقول «كبر». لازم تقارن بالأرقام، لأن زيادة 14% شكلها تكبير برضه.

~~~text الناتج
شاشة 1280:
                         بدون zoom    zoom 200% (font-size)    الحجم الفعلي    الزيادة
clamp(2rem, 5vw, 3.5rem)    56px      32px                 64px        14%
clamp(2rem, 1rem + 3vw, 3.5rem)  54.4px  35.2px                70.4px        29%
clamp(2rem, 2.5rem + 1vw, 5rem)  52.8px  46.4px                92.8px        76%
~~~` },
          ],
          title: "خط يكبر مع الشاشة من غير ولا media query",
          desc: R`[[clamp(MIN, PREFERRED, MAX)]] بترجع القيمة المفضلة، بس عمرها ما تنزل تحت الأصغر ولا تطلع فوق الأكبر. [[clamp(2rem, 1.2rem + 3vw, 3.5rem)]]: العنوان بيكبر مع عرض الشاشة، بس مش أصغر من 32 ولا أكبر من 56.

ومعاها [[min()]] و [[max()]] و [[calc()]]: [[width: min(100%, 1200px)]] = عرض الأب لحد 1200 وبعدها يقف.`,
          example: R`h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); }
.section { padding-block: clamp(3rem, 8vw, 8rem); }
.container { width: min(100% - 2rem, 1200px); margin-inline: auto; }
.sidebar { width: max(250px, 20%); }
.cols { gap: calc(1rem + 1vw); }`,
          try: R`حط الـ h1 ده في صفحة، وافتح DevTools وضع الموبايل واسحب العرض من 320 لـ 1600: الخط بيكبر بنعومة ويقف عند الحد. وبعدين غيّر [[1.2rem + 3vw]] لـ [[5vw]] بس، وخلّي عرض الشاشة حوالي 800px (عشان الخط ميبقاش واقف عند الـ MIN أو الـ MAX)، واعمل zoom بـ Ctrl و +: الخط مش هيكبر لحد ما يوصل للحد الأدنى، عكس [[1.2rem + 3vw]] اللي بيكبر مع كل zoom.`,
          flag: "script",
          deep: {
            why: "زمان كنت بتكتب خط العنوان 4 مرات في 4 media queries، والخط بيتنط عند كل breakpoint. clamp بتعمل ده في سطر واحد وبنعومة، ودا اسمه fluid typography.",
            how: R`القيمة المفضلة غالبًا فيها جزء ثابت (rem) وجزء بيتغير مع الشاشة (vw). [[1vw]] = 1% من عرض الشاشة، فعلى 400px = 4px، وعلى 1600px = 16px. يعني [[1.2rem + 3vw]] على موبايل 375: 19.2 + 11.25 = 30.45، فالـ clamp يرفعها لـ 32. وعلى 1440: 19.2 + 43.2 = 62.4، فالـ clamp ينزلها لـ 56.

ليه مش [[5vw]] بس؟ لأن الـ vw مش بيتأثر بـ zoom المتصفح ولا بإعداد الخط، فاللي بيكبّر الخط مش هيستفيد. خلط rem مع vw بيخلي جزء من الحجم يحترم المستخدم، ودا شرط accessibility (الكلام لازم يتكبّر لـ 200%).

[[min()]] و [[max()]] و [[clamp()]] بيقبلوا عمليات حسابية جواهم من غير calc، وبيشتغلوا في أي خاصية بتاخد طول: width و padding و gap و font-size.

في Tailwind: [[text-[clamp(2rem,1.2rem+3vw,3.5rem)]]] (من غير مسافات)، أو أحسن [[@utility]] باسم زي [[hero-title]]، زي ما اتعمل في مشروع حقيقي.`,
            when: "خطوط العناوين الكبيرة، ومسافات السكاشن، وعرض الـ container. خط الفقرات العادي سيبه rem ثابت.",
            mistakes: "clamp على خط الفقرات فيبقى صغير قوي على الموبايل. vw لوحدها من غير rem فالـ zoom ميشتغلش. والـ MIN أكبر من الـ MAX بالغلط، فالنتيجة تبقى الـ MIN دايمًا."
          },
          teach: R`## ٤ دوال حسابية بتحسب الطول وقت ما الصفحة بتترسم

[[clamp()]] و [[min()]] و [[max()]] و [[calc()]] كلهم بياخدوا أطوال ويرجّعوا طول واحد. والحسبة بتتعمل في المتصفح مع كل تغيير في عرض الشاشة، فالقيمة بتتغير لوحدها من غير media query.

قبل ما نبدأ: [[1vw]] = ١٪ من عرض الشاشة. على شاشة 800px يبقى 8px، و [[3vw]] = 24px. والأرقام اللي تحت اتقاست في Chrome على عروض مختلفة بـ [[getComputedStyle]].

---

## ١. [[h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3.5rem); }]]

[[clamp]] معناها «حصر»: [[clamp(MIN, المفضلة, MAX)]] بترجع القيمة المفضلة، بس لو نزلت تحت MIN ترجع MIN، ولو طلعت فوق MAX ترجع MAX.

- MIN = [[2rem]] = 32px.
- المفضلة = [[1.2rem + 3vw]] = 19.2px + ٣٪ من العرض. (جوه clamp تقدر تجمع وتطرح من غير ما تكتب calc.)
- MAX = [[3.5rem]] = 56px.

| عرض الشاشة | 1.2rem + 3vw | الناتج المتقاس |
|---|---|---|
| 320 | 19.2 + 9.6 = 28.8 | 32px (رجعت للـ MIN) |
| 375 | 19.2 + 11.25 = 30.45 | 32px |
| 427 | 19.2 + 12.81 = 32.01 | 32.01px (بدأ يكبر) |
| 800 | 19.2 + 24 = 43.2 | 43.2px |
| 1227 | 19.2 + 36.81 = 56.01 | 56px (وصل للـ MAX) |
| 1440 | 19.2 + 43.2 = 62.4 | 56px |

يعني من 320 لحد حوالي 427 الخط واقف عند 32، وبعدين بيكبر بنعومة، ومن حوالي 1227 بيقف عند 56.

## ٢. [[.section { padding-block: clamp(3rem, 8vw, 8rem); }]]

[[padding-block]] = الـ padding فوق وتحت (الاتجاه اللي البلوكات بتترص فيه). والحسبة نفسها: 8vw بين 48 و 128.

| العرض | 8vw | الناتج |
|---|---|---|
| 320 | 25.6 | 48px |
| 800 | 64 | 64px |
| 1600 | 128 | 128px |

## ٣. [[.container { width: min(100% - 2rem, 1200px); margin-inline: auto; }]]

[[min()]] بترجع **الأصغر** من القيم اللي جواها. [[100% - 2rem]] = عرض الأب ناقص 32. و [[margin-inline: auto]] = margin يمين وشمال auto، فالمساحة الفاضية بتتقسم نصين والعنصر يتوسّط.

| العرض | 100% - 2rem | الأصغر | margin كل ناحية |
|---|---|---|---|
| 375 | 343 | 343px | 16px |
| 800 | 768 | 768px | 16px |
| 1440 | 1408 | 1200px | 120px |
| 1600 | 1568 | 1200px | 200px |

على الموبايل: 16 من كل ناحية. وعلى الشاشة الكبيرة: 1200 بالظبط في النص.

## ٤. [[.sidebar { width: max(250px, 20%); }]]

[[max()]] العكس: بترجع **الأكبر**. 20% من الأب، بس مش أقل من 250. على 800 و 1227: 20% أقل من 250، فطلع 250px. على 1440: 288px، وعلى 1600: 320px.

## ٥. [[.cols { gap: calc(1rem + 1vw); }]]

[[calc]] = calculate: احسب. بتخلط وحدات مختلفة (rem مع vw) في حسبة واحدة. على 800: 16 + 8 = **24px**، وعلى 1600: 16 + 16 = **32px**.

---

## ليه جزء rem جوه القيمة المفضلة؟ (تجربة الـ zoom)

الـ zoom بتاع المتصفح بيكبّر كل حاجة، بس بيصغّر عرض الشاشة **بالـ CSS px**: zoom 125% على شاشة 800 بيخلي الصفحة تتحسب كأن عرضها 640. جرّبنا ده في Chrome (عرض 640 مع pixel ratio 1.25، وده اللي الـ zoom بيعمله) وقارنا القيمة المفضلة بتاعة المثال بـ [[clamp(2rem, 5vw, 3.5rem)]]:

| الـ zoom | [[1.2rem + 3vw]] على الشاشة | [[5vw]] لوحدها على الشاشة |
|---|---|---|
| 100% | 43.2px | 40px |
| 125% | 38.4 × 1.25 = 48px | 32 × 1.25 = 40px (مكبرش) |
| 200% | 32 × 2 = 64px | 32 × 2 = 64px (عشان وصل للـ MIN) |

الـ vw لوحدها بتصغر بنفس نسبة الـ zoom فالخط على الشاشة مبيتحركش، لحد ما يخبط في الـ MIN. وجزء الـ rem هو اللي بيخلي الـ zoom شغال.

## الخلاصة

| الدالة | بترجع |
|---|---|
| [[clamp(a, b, c)]] | b، بس مش أقل من a ولا أكتر من c |
| [[min(a, b)]] | الأصغر من القيمتين، فبتستخدمها كـ «حد أقصى» |
| [[max(a, b)]] | الأكبر من القيمتين، فبتستخدمها كـ «حد أدنى» |
| [[calc(a + b)]] | ناتج الحسبة، وينفع تخلط وحدات ([[100% - 2rem]]) |

- القيمة المفضلة في clamp خليها rem + vw مش vw لوحدها.
- [[min(100% - 2rem, 1200px)]] أشهر سطر للـ container: مسافة على الموبايل، وحد أقصى على الكبير.`,
          lines: [
            "العنوان: 32px على الموبايل، ويكبر مع الشاشة لحد 56px. الـ rem في النص عشان zoom المستخدم يفضل شغال.",
            "مسافة فوق وتحت السكشن بتكبر مع الشاشة.",
            "أصغر قيمة من الاتنين: عرض الأب ناقص 16 من كل ناحية، لحد 1200. وبعدين يتوسّط.",
            "أكبر قيمة: 20% من الأب، بس مش أقل من 250.",
            "حسبة بتخلط وحدات مختلفة."
          ],
          sol: R`وانت بتسحب العرض: من 320 لحد حوالي 427px الخط ثابت 32px (الـ MIN، لأن [[1.2rem + 3vw]] لسه أقل من 2rem)، وبعدها بيكبر بنعومة مع كل بكسل، لحد حوالي 1227px يوصل 56px ([[3.5rem]]) ويقف. عند 800px مثلًا هتلاقي في Computed ‏43.2px (19.2 + 24).

مع [[5vw]] بس على عرض 800: الخط 40px. اعمل zoom 110% و 125%: الخط على الشاشة مش بيكبر، لأن الـ zoom بيصغّر عرض الـ viewport بالـ CSS px فالـ 5vw بتقل بنفس النسبة. بعد حوالي 125% الـ 5vw بتنزل تحت 32px فالـ MIN يشتغل والخط يبدأ يكبر. مع [[1.2rem + 3vw]] الخط بيكبر من أول ضغطة لأن جزء الـ rem بيكبر مع الـ zoom.

ده بالظبط سبب قاعدة WCAG إن الكلام لازم يكبر لـ 200% مع الـ zoom: قيمة بـ vw لوحدها بتكسرها. لو الخط مش بيتحرك خالص وانت بتسحب العرض، اتأكد إن الـ viewport meta موجود (من غيره الموبايل بيعتبر العرض 980).`
        },
        {
          cmd: "CSS variables",
          ref: [
            { t: "MDN: Using CSS custom properties", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties" },
            { t: "MDN: var()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var" },
            { t: "MDN: --*", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/--*" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[:root { --gap: 20; }]] (من غير px) و [[.card { padding: 8px; padding: var(--gap); }]]. الـ padding هيبقى كام: 8 ولا 20 ولا صفر؟`, done: R`صفر ([[0px]] في Chrome)، مش 8! المتصفح بيقبل السطر وقت القراية لأن فيه [[var()]]، ولما يحسب القيمة يلاقيها [[20]] من غير وحدة فيرجّع الخاصية لقيمتها الأصلية (initial)، والسطر اللي قبله (8px) خلاص اتشال. الحل [[--gap: 20px]] أو [[calc(var(--gap) * 1px)]].`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المتغير</title>
<style>
  :root { --gap: 20; }
  .card { padding: 8px; padding: var(--gap); background: #eee; }
</style>
</head>
<body>
<div class="card">كارت</div>
</body>
</html>
~~~

**الإجابة:** صفر، مش 8 ولا 20.

**اللي بيحصل بالترتيب:**

1. وقت قراية الملف: أي قيمة فيها [[var()]] بتتقبل من غير فحص، لأن قيمة المتغير لسه مش معروفة. فالسطر التاني كسب، والـ 8px اتشال نهائيًا.
2. وقت الحساب: القيمة طلعت [[20]] من غير وحدة، وده مش padding سليم.
3. ملوش سطر تاني يرجعله، فبيرجع لقيمة الخاصية الأولية. ده اسمه invalid at computed-value time.

**الحل:**

~~~css
:root { --gap: 20px; }
~~~

أو خلي المتغير رقم صافي، واضرب في الوحدة: [[calc(var(--gap) * 1px)]]. وده مفيد لو هتستخدم نفس الرقم في نسب وأماكن تانية.

**الغلطة الشائعة:** تعتمد على سطر احتياطي قبل [[var()]]. الاحتياطي بيشتغل مع قيمة المتصفح مش فاهمها وقت القراية، مش مع المتغيرات. الاحتياطي الصح: [[var(--gap, 8px)]]، وده بيشتغل لو المتغير مش معرّف، مش لو قيمته غلط.

~~~text الناتج
--gap: 20      → padding = 0px
--gap: 20px    → padding = 20px
calc(var(--gap) * 1px) مع 20 → padding = 20px
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** صفحة جاهزة فيها نفس الأزرق [[#2563eb]] مكتوب ١٢ مرة، ونفس الـ [[12px]] للتدوير ٨ مرات، و ٣ ظلال مختلفة شوية. حوّلها لـ tokens على [[:root]] من غير ما الشكل يتغيّر.`, done: R`البحث على [[#2563eb]] بيلاقيه مرة واحدة بس (في [[:root]])، والظلال بقوا ٣ مستويات بأسامي ([[--shadow-sm]] و [[--shadow]] و [[--shadow-lg]])، والـ screenshot قبل وبعد زي بعض، وتغيير لون واحد في [[:root]] بيغيّر الـ ١٢ مكان.`, sol: R`قبل (مختصر، نفس اللون متكرر):

~~~css before.css
.btn { background: #2563eb; border-radius: 12px; box-shadow: 0 1px 2px rgb(0 0 0 / .2); }
.link { color: #2563eb; }
.card { border: 1px solid #2563eb; border-radius: 12px; box-shadow: 0 4px 8px rgb(0 0 0 / .2); }
.badge { background: #2563eb; border-radius: 12px; }
.modal { border-radius: 12px; box-shadow: 0 16px 32px rgb(0 0 0 / .25); }
~~~

بعد:

~~~css after.css
:root {
  --brand: #2563eb;
  --radius: 12px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / .2);
  --shadow: 0 4px 8px rgb(0 0 0 / .2);
  --shadow-lg: 0 16px 32px rgb(0 0 0 / .25);
}
.btn { background: var(--brand); border-radius: var(--radius); box-shadow: var(--shadow-sm); }
.link { color: var(--brand); }
.card { border: 1px solid var(--brand); border-radius: var(--radius); box-shadow: var(--shadow); }
.badge { background: var(--brand); border-radius: var(--radius); }
.modal { border-radius: var(--radius); box-shadow: var(--shadow-lg); }
~~~

والصفحة اللي بنقارن عليها:

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الألوان</title>
<link rel="stylesheet" href="after.css">
<style>div, button, a { display: block; margin: 16px; padding: 12px; }</style>
</head>
<body>
<button class="btn">زرار</button>
<a class="link" href="#x">لينك</a>
<div class="card">كارت</div>
<div class="badge">شارة</div>
<div class="modal">مودال</div>
</body>
</html>
~~~

~~~view 310 310 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الألوان</title>
<style>
:root {
  --brand: #2563eb;
  --radius: 12px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / .2);
  --shadow: 0 4px 8px rgb(0 0 0 / .2);
  --shadow-lg: 0 16px 32px rgb(0 0 0 / .25);
}
.btn { background: var(--brand); border-radius: var(--radius); box-shadow: var(--shadow-sm); }
.link { color: var(--brand); }
.card { border: 1px solid var(--brand); border-radius: var(--radius); box-shadow: var(--shadow); }
.badge { background: var(--brand); border-radius: var(--radius); }
.modal { border-radius: var(--radius); box-shadow: var(--shadow-lg); }
</style>
<style>div, button, a { display: block; margin: 16px; padding: 12px; }</style>
</head>
<body>
<button class="btn">زرار</button>
<a class="link" href="#x">لينك</a>
<div class="card">كارت</div>
<div class="badge">شارة</div>
<div class="modal">مودال</div>
</body>
</html>
~~~

**الترتيب في الشغل:** ابحث عن كل قيمة متكررة، وادّيها اسم بالمعنى مش باللون. [[--brand]] مش [[--blue]]، لأن لما اللون يتغيّر الاسم يفضل صحيح. والظلال الثلاثة كانوا مختلفين عن قصد، فبقوا ٣ مستويات باسم.

**الغلطة الشائعة:** تعمل [[--blue-500]] وتكتبها في كل مكان. ده hex باسم أطول. والـ tokens في اللي بتتكرر فعلًا، مش كل قيمة ظهرت مرة.

~~~text الناتج
البحث عن #2563eb:  قبل 4 مرات   بعد 1 مرة (في :root)
البحث عن 12px:     قبل 4 مرات   بعد 1 مرة
الـ screenshot قبل وبعد: متطابق بايت ببايت

تغيير --brand لـ #dc2626 من الـ Console:
خلفية الزرار = rgb(220, 38, 38)   حدود الكارت = rgb(220, 38, 38)   خلفية الشارة = rgb(220, 38, 38)
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** دايرة تقدم من غير SVG: [[background: conic-gradient(var(--c) calc(var(--v) * 1%), #ddd 0)]] و [[border-radius: 50%]]، ودايرة أصغر فوقها بلون الخلفية فيها الرقم. ٣ دواير لتطبيق عادات متخيل بـ [[style="--v: 72; --c: green"]] وزيّه.`, done: R`الدايرة اللي [[--v: 72]] متلوّنة ٧٢٪ بالظبط (Computed بيقول [[conic-gradient(rgb(0, 128, 0) 72%, ...)]])، وتغيير الرقم في الـ style بيغيّر الشكل من غير CSS جديد، والدايرة عليها [[role="progressbar"]] و [[aria-valuenow]] بنفس الرقم.`, sol: R`~~~live 200 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عاداتي</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .rings { display: flex; flex-wrap: wrap; gap: 16px; }
  .ring {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    background: conic-gradient(var(--c) calc(var(--v) * 1%), #ddd 0);
    display: grid;
    place-items: center;
  }
  .ring__in {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: #fff;
    display: grid;
    place-items: center;
    font-weight: 700;
  }
</style>
</head>
<body>
<main>
<h1>عاداتي</h1>
<div class="rings">
  <div class="ring" style="--v: 72; --c: green" role="progressbar" aria-label="الشرب" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100"><span class="ring__in">72</span></div>
  <div class="ring" style="--v: 40; --c: #b45309" role="progressbar" aria-label="المشي" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100"><span class="ring__in">40</span></div>
  <div class="ring" style="--v: 95; --c: #1d4ed8" role="progressbar" aria-label="القراية" aria-valuenow="95" aria-valuemin="0" aria-valuemax="100"><span class="ring__in">95</span></div>
</div>
</main>
</body>
</html>
~~~

**إزاي بتشتغل:**

- [[conic-gradient]]: تدرج بيلف حوالين المركز زي عقارب الساعة.
- [[var(--c) calc(var(--v) * 1%)]]: اللون لحد 72%.
- [[#ddd 0]]: رقم [[0]] معناه «ابدأ من مكان آخر لون»، فالحد بيبقى حاد مش تدرج.
- [[--v]] رقم صافي، فبنحوّله لنسبة بـ [[calc]]. ولو اتكتب [[72%]] مكانش هينفع في أماكن تانية زي الـ JavaScript أو [[aria]].
- [[.ring__in]] دايرة بيضا فوقها، فبيفضل الحلقة بس.

**الغلطة الشائعة:** تعتمد على الشكل بس. [[role="progressbar"]] و [[aria-valuenow]] و [[aria-label]] هم اللي بيقولوا لقارئ الشاشة الرقم، ولازم تحدّثهم مع [[--v]].

~~~text الناتج
background-image المحسوب للدايرة الأولى:
conic-gradient(rgb(0, 128, 0) 72%, rgb(221, 221, 221) 0deg)

بعد تغيير --v لـ 30 في الـ style:
conic-gradient(rgb(0, 128, 0) 30%, rgb(221, 221, 221) 0deg)

الأدوار: progressbar "الشرب": "72" ، progressbar "المشي": "40" ، progressbar "القراية": "95"
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كروت ٧ أقسام لمكتبة متخيلة (روايات، وعلوم، وأطفال...) كل كارت عليه [[style="--c: ..."]] بلون مختلف، وكل أجزاء الكارت (الشريط اللي فوق، والأيقونة، والحدود، والخلفية الفاتحة بـ [[color-mix(in oklch, var(--c), white 85%)]]) بتقرا [[var(--c)]].`, done: R`فيه قاعدة CSS واحدة للكارت مش ٧، وزوّدت قسم تامن بسطر HTML بس، والـ hover بـ [[color-mix]] من نفس اللون، والكلام على كل خلفية تباينه 4.5:1 أو أكتر.`, sol: R`~~~live 230 360
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأقسام</title>
<style>
  body { font-family: system-ui; margin: 16px; color: #18181b; }
  .cats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
  .cat {
    position: relative;
    display: block;
    padding: 20px 12px 12px;
    color: inherit;
    text-decoration: none;
    border: 1px solid var(--c);
    border-radius: 8px;
    background: color-mix(in oklch, var(--c), white 85%);
    overflow: hidden;
  }
  .cat::before { content: ""; position: absolute; inset: 0 0 auto; height: 4px; background: var(--c); }
  .cat__icon { display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: var(--c); }
  .cat:hover { background: color-mix(in oklch, var(--c), white 70%); }
</style>
</head>
<body>
<main>
<h1>الأقسام</h1>
<div class="cats">
  <a class="cat" href="#a" style="--c: #b91c1c"><span class="cat__icon"></span> روايات</a>
  <a class="cat" href="#b" style="--c: #1d4ed8"><span class="cat__icon"></span> علوم</a>
  <a class="cat" href="#c" style="--c: #15803d"><span class="cat__icon"></span> أطفال</a>
  <a class="cat" href="#d" style="--c: #a16207"><span class="cat__icon"></span> تاريخ</a>
  <a class="cat" href="#e" style="--c: #7e22ce"><span class="cat__icon"></span> فن</a>
  <a class="cat" href="#f" style="--c: #0f766e"><span class="cat__icon"></span> طبخ</a>
  <a class="cat" href="#g" style="--c: #be185d"><span class="cat__icon"></span> شعر</a>
</div>
</main>
</body>
</html>
~~~

**الفكرة:** قاعدة CSS واحدة، وكل كارت بيقول لونه بس. فقسم تامن هو سطر HTML واحد.

- [[color-mix(in oklch, var(--c), white 85%)]]: اخلط لون القسم مع 85% أبيض. فالفاتح من نفس العيلة، ومن غير ما تكتب لون تاني لكل قسم.
- [[in oklch]]: الخلط في مساحة لون أقرب للعين، فالدرجات الفاتحة بتفضل نضيفة.
- الـ hover نسبة تانية من نفس المعادلة.
- لون الكلام [[inherit]] غامق ثابت، فالتباين مش معتمد على لون كل قسم.

**الغلطة الشائعة:** تخلي لون الكلام نفسه [[var(--c)]]. الألوان المتوسطة زي الأصفر هتسقط في التباين على خلفيتها الفاتحة.

~~~text الناتج
عدد قواعد .cat في الملف: واحدة + ::before + hover
القسم       الخلفية المحسوبة بالـ rgb    التباين مع الكلام
روايات    rgb(249, 224, 220)    14.11:1
علوم      rgb(219, 230, 252)    14.12:1
أطفال     rgb(222, 236, 224)    14.49:1
تاريخ     rgb(242, 231, 220)    14.54:1
فن        rgb(234, 225, 250)    14.05:1
طبخ       rgb(222, 234, 232)    14.38:1
شعر       rgb(250, 224, 229)    14.22:1

بعد زيادة قسم تامن بسطر HTML: عدد الكروت = 8
hover على أول كارت: الخلفية بقت rgb(242, 193, 186)
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[:root { --bp: 400px; }]] و [[@media (min-width: var(--bp)) { p { color: red } }]] على شاشة 500. الفقرة هتبقى حمرا؟`, done: R`لأ: فضلت سودا في Chrome. الـ [[var()]] مبيشتغلش جوه شرط الـ media query (المتغيرات بتتحسب على العناصر، والـ media query مش عنصر). فالـ breakpoints بتتكتب أرقام، أو بأداة build زي Sass أو PostCSS أو [[@custom-media]] لما يبقى مدعوم.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>media</title>
<style>
  :root { --bp: 400px; }
  @media (min-width: var(--bp)) {
    p { color: red; }
  }
</style>
</head>
<body>
<p>فقرة</p>
</body>
</html>
~~~

**الإجابة:** لأ، هتفضل سودا. المتغيرات بتتحسب على **عناصر**، و [[--bp]] معرّف على [[:root]]. أما شرط [[@media]] فمش عنصر ومش بيتحسب جواه cascade أصلًا، فالمتصفح مش عارف يقرا [[var()]] هناك، والشرط كله بيبقى غلط.

**الحلول:**

- تكتب الرقم مباشرة: [[@media (min-width: 25rem)]].
- أداة build: Sass بمتغير [[$bp]]، أو PostCSS مع [[@custom-media]].
- [[@custom-media]] نفسها لسه مش مدعومة في المتصفحات.

**الغلطة الشائعة:** تفتكر إن المشكلة في الترتيب وتحرك القاعدة. الشرط نفسه عمره ما هيتحقق، مهما كان مكانه.

~~~text الناتج
شاشة 500:
لون الفقرة = rgb(0, 0, 0)   (أسود، القاعدة ماتطبّقتش)
matchMedia('(min-width: var(--bp))').matches = false
نص الشرط بعد ما المتصفح قراه = (min-width: var(--bp))
لو كتبت 400px مباشرة: لون الفقرة = rgb(255, 0, 0)
~~~` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** من JavaScript اقرا كل المتغيرات اللي على [[:root]] ([[getComputedStyle(document.documentElement).getPropertyValue('--brand')]] لكل اسم) واعمل منهم جدول ([[console.table]]) فيه الاسم والقيمة، وبعدين غيّر واحد بـ [[document.documentElement.style.setProperty('--brand', '...')]].`, done: R`الجدول فيه كل الأسامي وقيمها زي ما هي مكتوبة (في Chrome 156 [[--brand]] رجعت [[oklch(0.55 0.2 265)]] من غير مسافات زيادة)، والـ setProperty غيّرت الصفحة كلها في نفس اللحظة، و [[removeProperty]] رجّعتها.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الألوان</title>
<style>
  :root {
    --brand: oklch(0.55 0.2 265);
    --radius: 12px;
    --space: 1rem;
  }
  button { background: var(--brand); color: #fff; border: 0; border-radius: var(--radius); padding: var(--space); }
</style>
</head>
<body>
<main><h1>المتغيرات</h1><button>زرار</button></main>
</body>
</html>
~~~

~~~js
const root = document.documentElement;
const names = [...document.styleSheets]
  .flatMap((sheet) => [...sheet.cssRules])
  .filter((rule) => rule.selectorText === ':root')
  .flatMap((rule) => [...rule.style])
  .filter((prop) => prop.startsWith('--'));

const rows = names.map((name) => ({
  name,
  value: getComputedStyle(root).getPropertyValue(name),
}));
console.table(rows);

root.style.setProperty('--brand', 'crimson');
// ولما تخلص:
root.style.removeProperty('--brand');
~~~

**خطوات الكود:**

- [[document.styleSheets]] كل ملفات الـ CSS، و [[cssRules]] القواعد جواها. و [[flatMap]] بتفرد كل ده في لستة واحدة.
- [[rule.style]] بيتلف عليه كأنه لستة أسماء خصايص.
- [[getPropertyValue]]: القيمة بعد الحساب والوراثة. وكانت زمان بترجع بمسافة في الأول، وفي Chrome 156 بترجع نضيفة.
- [[setProperty]] بيكتب في [[style]] على [[html]]، وده أقوى من [[:root]]، فالصفحة كلها بتتغيّر في نفس اللحظة.
- [[removeProperty]] بيشيل اللي كتبته، فترجع القيمة الأصلية.

**فخ مهم:** لو ملف الـ CSS من دومين تاني، قراية [[cssRules]] بترمي [[SecurityError]]. استخدمها على ملفات موقعك، أو لف الكود في [[try]].

**الغلطة الشائعة:** تقرا [[root.style.getPropertyValue('--brand')]] بدل [[getComputedStyle]]. دي بتقرا اللي مكتوب في [[style=""]] على العنصر بس، فبترجع نص فاضي لو المتغير معرّف في ملف CSS.

~~~text الناتج
--brand     oklch(0.55 0.2 265)
--radius    12px
--space     1rem

بعد setProperty('--brand', 'crimson'): خلفية الزرار = rgb(220, 20, 60)
بعد removeProperty: خلفية الزرار = oklch(0.55 0.2 265)
root.style.getPropertyValue('--brand') = ""
~~~` },
          ],
          title: "الألوان في مكان واحد وتتغير من غير build",
          desc: R`[[--brand: #4f46e5;]] بتعرّف متغير، و [[var(--brand)]] بتستخدمه. غالبًا بيتعرّف على [[:root]] فيبقى متاح في الصفحة كلها، وأي عنصر يقدر يغيّر قيمته لنفسه ولأولاده.

ودي أساس الـ dark mode والـ themes: نفس الكود بيقول [[var(--bg)]]، وانت بتغيّر قيمة [[--bg]] بس. والألوان الحديثة بتتكتب بـ [[oklch()]] لأنها بتدّي درجات فاتحة وغامقة متناسقة.`,
          example: R`:root {
  --bg: white;
  --fg: oklch(0.21 0.03 265);
  --brand: oklch(0.55 0.2 265);
  --radius: 0.75rem;
}
[data-theme="dark"] {
  --bg: oklch(0.17 0.03 265);
  --fg: oklch(0.93 0.01 265);
}
body { background: var(--bg); color: var(--fg); }
.btn { background: var(--brand); border-radius: var(--radius); }
.btn:hover { background: color-mix(in oklch, var(--brand), black 15%); }
.card { padding: var(--card-padding, 1rem); }`,
          try: R`حط الكود ده، وفي Console اكتب [[document.documentElement.dataset.theme = "dark"]] وشوف الصفحة كلها اتقلبت. وبعدين غيّر [[--brand]] من DevTools › Styles على :root وشوف كل الزراير اتغيرت مع بعض.`,
          flag: "script",
          deep: {
            why: "من غير متغيرات، لون البراند مكتوب في 40 مكان، وتغييره search and replace. والـ dark mode يبقى نسخة تانية من كل القواعد. المتغيرات بتخلي القيمة في مكان واحد، وبتتغير وقت التشغيل من غير build، وحتى من JavaScript.",
            how: R`اسمها الرسمي custom properties. على عكس متغيرات Sass (اللي بتتحسب وقت الـ build وتختفي)، دي عايشة في المتصفح: بتتورث زي [[color]]، وبتتبع الـ cascade، وتقدر تغيّرها بـ [[element.style.setProperty("--x", "10px")]].

الوراثة هي السحر: لما تحط [[--bg]] على [[:root]] كل العناصر بتورثها. ولو عنصر جوه عرّفها تاني، هو وأولاده بس بياخدوا القيمة الجديدة. عشان كده ثيم لجزء من الصفحة ممكن ([[<section data-theme="dark">]]).

[[var(--x, fallback)]]: القيمة التانية لو المتغير مش متعرّف. والمتغير اللي قيمته [[var()]] تاني بيتحسب في المكان اللي اتعرّف فيه، ودي نقطة مهمة مع Tailwind (درس [[@theme]]).

[[oklch(L C H)]]: L الإضاءة من 0 لـ 1، و C التشبع، و H زاوية اللون. ميزته إن الإضاءة فيه قريبة من اللي العين شايفاه: لونين بنفس L شكلهم بنفس الفتاحة، عكس hsl. Tailwind v4 كل ألوانه بـ oklch. و [[color-mix()]] بيخلط لونين بنسبة، فتعمل hover وخلفيات شفافة من نفس المتغير.`,
            when: "كل ألوان وخطوط ومسافات التصميم (design tokens). الـ theming والـ dark mode. وأي قيمة JavaScript محتاج تبعتها للـ CSS (مكان الماوس، نسبة الـ scroll).",
            mistakes: R`تكتب [[var(--brand)]] وانت معرّفه [[--Brand]]: الأسماء case-sensitive. متغير متعرّف على [[.dark]] وانت حاطط الكلاس على body، والعنصر اللي بيستخدمه هو html نفسه. وتستخدمه في media query: [[@media (min-width: var(--md))]] مش بتشتغل، المتغيرات مش بتتقري هناك.`
          },
          teach: R`## متغيرات بتعرّفها مرة وتستخدمها في كل حتة

أي خاصية اسمها بيبدأ بـ [[--]] بتبقى متغير بتعرّفه انت (اسمه الرسمي custom property)، و [[var(--اسم)]] بتقرا قيمته. حطينا المثال في صفحة فيها زرار [[.btn]] وكارتين [[.card]] وفتحناها في Chrome، وكل القيم تحت متقاسة بـ [[getComputedStyle]].

---

## ١. التعريف على [[:root]]

~~~text style.css
:root {
  --bg: white;
  --fg: oklch(0.21 0.03 265);
  --brand: oklch(0.55 0.2 265);
  --radius: 0.75rem;
}
~~~

- [[:root]] selector معناه «العنصر الجذر»، وهو [[<html>]]. المتغيرات بتتورث زي لون الكلام، فاللي على [[<html>]] كل الصفحة بتشوفه.
- [[--bg]] و [[--fg]]: الخلفية (background) والكلام (foreground).
- [[oklch(L C H)]] طريقة لكتابة الألوان: L الإضاءة من 0 (أسود) لـ 1 (أبيض)، و C التشبّع (0 = رمادي)، و H زاوية اللون على الدايرة (265 أزرق بنفسجي).
- [[--radius]] مش لون: المتغير يشيل أي قيمة.

## ٢. القيم الغامقة

~~~text style.css
[data-theme="dark"] {
  --bg: oklch(0.17 0.03 265);
  --fg: oklch(0.93 0.01 265);
}
~~~

[[[data-theme="dark"]]] اسمه attribute selector: أي عنصر عليه [[data-theme="dark"]]. لما نحطه على [[<html>]] المتغيرين دول بيتعرّفوا تاني بقيم غامقة، وكل اللي بيقراهم بيتغير. و [[--brand]] و [[--radius]] مش متعرّفين هنا، فبيفضلوا زي ما هم.

## ٣. الاستخدام

~~~text style.css
body { background: var(--bg); color: var(--fg); }
.btn { background: var(--brand); border-radius: var(--radius); }
~~~

~~~text الناتج (الوضع الفاتح)
body background: rgb(255, 255, 255)
body color:      oklch(0.21 0.03 265)
.btn background: oklch(0.55 0.2 265)
.btn radius:     12px
~~~

[[white]] اتحولت لـ [[rgb(255, 255, 255)]] (نفس اللون بصيغة تانية)، و [[0.75rem]] بقت 12px.

## ٤. لون الـ hover من نفس المتغير

~~~text style.css
.btn:hover { background: color-mix(in oklch, var(--brand), black 15%); }
~~~

- [[:hover]] = لما الماوس يبقى فوق الزرار.
- [[color-mix(in oklch, لون1, لون2 15%)]] بيخلط لونين: 15% من الأسود و 85% من البراند، والخلط بيتحسب بأرقام oklch.

وقفنا بالماوس على الزرار:

~~~text الناتج
oklch(0.4675 0.17 265)
~~~

الإضاءة 0.55 × 0.85 = 0.4675، والتشبع 0.2 × 0.85 = 0.17، والدرجة 265 زي ما هي (الأسود ملوش درجة لون فبتفضل بتاعة البراند). يعني نفس اللون أغمق شوية، من غير ما تعرّف لون تاني.

## ٥. قيمة احتياطية

~~~text style.css
.card { padding: var(--card-padding, 1rem); }
~~~

القيمة التانية جوه [[var()]] بتشتغل لو المتغير مش متعرّف. كارت عادي طلع padding بتاعه **16px**، وكارت كتبنا عليه [[style="--card-padding: 2rem"]] طلع **32px**: المتغير اتعرّف على العنصر ده بس.

---

## ٦. فخ: متغيرات بتلف حوالين بعض

موقع محل بن اسمه «ركوة»، والحدود اللي حوالين الكروت كلها اختفت مرة واحدة بعد ما اتضاف ملف ثيم جديد. مفيش خطأ في الـ Console، والسطر [[border: 2px solid var(--line)]] ماتغيّرش.

~~~text الملف القديم + الملف الجديد
body { --line: var(--card-line); --card-line: var(--box-line); }   /* القديم */
body { --box-line: var(--line); }                                  /* الجديد */
.card { border: 2px solid var(--line); }
~~~

كل سطر لوحده سليم. بس لو مشيت وراهم: [[--line]] بياخد من [[--card-line]]، اللي بياخد من [[--box-line]]، اللي بياخد من [[--line]] تاني. حلقة ملهاش أول. المتصفح بيعتبر **التلاتة** من غير قيمة، والـ [[border]] كله بيرجع لأصله، يعني مفيش حدود.

**تلاقيها إزاي؟** اسأل عن قيمة المتغير على نفس العنصر:

~~~text Console
getComputedStyle(document.body).getPropertyValue("--line")
""
~~~

نص فاضي مع إن المتغير مكتوب قدامك = يا إما اسمه غلط يا إما في حلقة. اكتب كل متغير وبياخد من مين لحد ما ترجع لنقطة البداية.

**الحل:** واحد في الحلقة ياخد قيمة حقيقية بدل [[var()]]، زي [[--line: #c9ced5]]. الحدود رجعت على طول.

**حل جرّبناه ومش كفاية:** [[var(--line, red)]] رجّع الحدود، بس بالأحمر الاحتياطي. ده بيداري المشكلة، والمتغير لسه من غير قيمة في باقي الصفحة.

**لاحظ:** الحلقة لازم تبقى على **نفس العنصر**. لو [[--card-line: var(--line)]] على [[:root]]، و [[--line: var(--card-line)]] على [[body]]، مفيش حلقة: الأول اتحسب خلاص على [[<html>]]، والـ body بيورث قيمته الجاهزة.

**عشان ماتتكررش:** خلي السهم في اتجاه واحد: ألوان أساسية بقيم حقيقية، ومتغيرات المكوّنات تاخد منها، والعكس لأ.

---

## التجربة: قلب الثيم من JavaScript

~~~text Console
document.documentElement.dataset.theme = "dark"
~~~

[[document.documentElement]] هو [[<html>]]، و [[dataset.theme]] هو الـ attribute [[data-theme]]. بعد السطر ده:

| | قبل | بعد |
|---|---|---|
| خلفية الـ body | rgb(255, 255, 255) | oklch(0.17 0.03 265) |
| لون الكلام | oklch(0.21 0.03 265) | oklch(0.93 0.01 265) |
| [[--bg]] على html | white | oklch(0.17 0.03 265) |
| الزرار | oklch(0.55 0.2 265) | زي ما هو |

وبعدين غيّرنا [[--brand]] على [[<html>]] لـ [[oklch(0.6 0.2 30)]] (برتقاني): الزرار بقى [[oklch(0.6 0.2 30)]]، والـ hover بقى [[oklch(0.51 0.17 30)]] لوحده، لأن [[color-mix]] بيقرا المتغير كل مرة.

## الخلاصة

- [[--اسم: قيمة]] بيعرّف، و [[var(--اسم, احتياطي)]] بيقرا.
- المتغير بيتورث: اللي على [[:root]] للصفحة كلها، واللي على عنصر ليه هو وأولاده بس.
- الثيم = تغيير قيم المتغيرات بس، والقواعد نفسها متتلمسش.
- الأسماء case-sensitive: [[--Brand]] غير [[--brand]].`,
          lines: [
            R`[[:root]] = عنصر [[<html>]]. المتغيرات هنا متاحة في الصفحة كلها.`,
            R`متغير لون الخلفية اسمه [[--bg]] وقيمته [[white]]. الاسم لازم يبدأ بشرطتين، وحروفه الكبيرة والصغيرة بتفرق ([[--BG]] متغير تاني).`,
            "لون الكلام: كحلي غامق جدًا.",
            "لون البراند: الإضاءة 0.55، والتشبع 0.2، والدرجة 265 (أزرق بنفسجي).",
            "متغير مش لون: أي قيمة تنفع.",
            "قفلة.",
            R`selector بالـ attribute: لما يبقى [[<html data-theme="dark">]]، القواعد اللي جوه بتعيد تعريف نفس المتغيرات...`,
            R`...فـ [[--bg]] تبقى كحلي غامق جدًا (الإضاءة 0.17)، وده بيغلب [[white]] اللي على [[:root]] لأن الاتنين وزنهم (0,1,0) والقاعدة دي مكتوبة بعدها...`,
            "...والكلام فاتح. ومحتاجناش نغيّر ولا قاعدة تحت.",
            "قفلة.",
            "الـ body بيستخدم المتغيرات، فبيتغير لوحده مع الثيم.",
            "الزرار بلون البراند وتدويره.",
            "عند الـ hover: نفس اللون متخلوط بـ 15% أسود، من غير ما تعرّف لون تاني.",
            R`لو [[--card-padding]] مش متعرّف، خد 1rem.`
          ],
          sol: R`بعد [[document.documentElement.dataset.theme = "dark"]]: الخلفية بقت كحلي غامق والكلام فاتح في لحظة، من غير refresh ولا build، لأن [[--bg]] و [[--fg]] اتغيروا على [[<html>]] وكل حاجة بتقراهم اتحدّثت. والزراير فضلت بنفس لونها لأن [[--brand]] مش متعرّف تاني جوه الـ dark. ارجع بـ [[delete document.documentElement.dataset.theme]].

لما تغيّر [[--brand]] على [[:root]] من Styles (مثلًا لـ [[oklch(0.6 0.2 30)]] برتقاني): كل الزراير اتغيرت مرة واحدة، ولون الـ hover كمان اتغير لوحده لأن [[color-mix]] بيحسبه من [[--brand]]. والـ [[.card]] بياخد [[1rem]] padding لأن [[--card-padding]] مش متعرّف فبيستخدم القيمة الاحتياطية.

لو الصفحة متقلبتش: اتأكد إن القيمة [["dark"]] بالظبط زي اللي في الـ selector (من غير مسافة ولا حرف كابيتال)، وإن مفيش لون ثابت مكتوب مباشرة على عنصر بيغطي على [[var(--fg)]]. ولو الزراير متغيرتش لما عدّلت [[--brand]]، غالبًا عدّلته على عنصر تاني مش [[:root]].`
        },
        {
          cmd: "قيس دوشة الصفحة",
          title: R`«الصفحة دوشة»: عدّ الألوان والمقاسات اللي باينة، وحط ميزانية`,
          pre: ["css/CSS variables"],
          learn: R`تحوّل كلمة «دوشة» لخمس أرقام من الصفحة نفسها، وتعرف منهم تبدأ التصليح منين، وتثبّت حد ميتعداهوش التصميم بعد كده.`,
          out: R`نفس الصفحة ونفس الكلام: قبل ١٠ ألوان كلام و ١٢ مقاس خط و ٧ أركان، وبعد ٤ و ٤ و ١.`,
          desc: R`عرضت الصفحة على حد، وقالك: «حاسسها دوشة، كل حاجة داخلة في بعض». ده رأي صح، بس مش بيقولك تغيّر إيه. هتبدأ تلعب في لون هنا ومقاس هناك، وتطلع دوشة تانية.

الدوشة غالبًا ليها سبب يتعدّ: كل حتة في الصفحة خدت قرار لوحدها. لون عنوان لكل كارت، وركن مختلف لكل زرار، ومقاس خط زيادة ٢ بكسل. الكونسول يقدر يعدّهم في الشاشة الأولى، اللي هي أول انطباع.`,
          example: R`const sizes = new Map();
for (const el of document.body.querySelectorAll("*")) {
  if (![...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) continue;
  const size = getComputedStyle(el).fontSize;
  sizes.set(size, (sizes.get(size) ?? 0) + 1);
}
console.table([...sizes].sort((a, b) => b[1] - a[1]));`,
          try: R`افتح أي موقع بتحبه وشكله هادي، والصق السكربت الكامل (تحت) في الـ Console. وبعده موقعك. قارن سطر سطر: أنهي رقم أبعد؟ ابدأ منه.`,
          flag: "script",
          deep: {
            why: R`من غير أرقام، النقاش بيبقى ذوق: انت شايفها حلوة وهو شايفها زحمة. الرقم بيقول **فين** الزحمة، وبيخلّيك تتأكد إن التعديل قلّلها مش نقلها.`,
            how: R`العين بتسأل عن كل فرق: «ليه الكارت ده أخضر وده أحمر؟ معناها إيه؟». لو الفرق ليه معنى (المتأخر أحمر) بيساعد. لو مالوش، بيستهلك انتباه وخلاص. لما كل حاجة مختلفة، مفيش حاجة بتبان مهمة.

[[getComputedStyle]] بيرجّع القيمة **النهائية** اللي اترسمت، مهما كانت مكتوبة فين وبأنهي وحدة. فبيعدّ اللي اليوزر شايفه، مش اللي في ملف الـ CSS.`,
            when: R`لما حد يقولك زحمة، أو دوشة، أو «مش مريحة». وقبل وبعد أي إعادة تصميم. وفي مشروع كبير بيشتغل فيه كذا حد، كحد في الـ CI.`,
            mistakes: R`تعتبر الرقم الصغير هدف: صفحة بلون واحد ومقاس واحد هادية وممكن متتفهمش. تعدّ ملف الـ CSS بدل الصفحة. تقيس الصفحة كلها لآخرها. تمسح لون ليه معنى (المتأخر، الخطأ) عشان تنزّل الرقم. وتقلّل الألوان وتسيب التباين ضعيف.`
          },
          teach: R`## الصفحة

~~~live 420 760 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>كورساتي</title>
<style>
  body { margin: 0; font: 16px system-ui; background: #fff7ed; color: #1f2937; }
  header { padding: 14px 24px; background: linear-gradient(90deg, #7c3aed, #db2777); color: #fff; font-weight: 900; font-size: 22px; }
  main { padding: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
  h1 { grid-column: 1 / -1; margin: 0; font-size: 34px; font-weight: 800; color: #7c3aed; }
  h2 { margin: 0 0 6px; }
  p { margin: 0 0 10px; }
  .a { background: #ecfdf5; border: 2px solid #10b981; border-radius: 22px; padding: 18px; }
  .a h2 { color: #047857; font-size: 21px; font-weight: 800; }
  .b { background: #eff6ff; border: 1px dashed #3b82f6; border-radius: 8px; padding: 14px; }
  .b h2 { color: #1d4ed8; font-size: 19px; font-weight: 600; }
  .c { background: #fef2f2; border-radius: 14px; padding: 16px; box-shadow: 0 6px 20px #ef444455; }
  .c h2 { color: #b91c1c; font-size: 23px; font-weight: 700; }
  .tag { display: inline-block; font-size: 12px; font-weight: 700; padding: 3px 9px; border-radius: 99px; background: #fde047; color: #713f12; }
  .tag.x { background: #c7d2fe; color: #3730a3; border-radius: 5px; font-size: 11px; }
  .small { font-size: 13px; color: #6b7280; }
  .note { font-size: 14px; color: #9333ea; font-weight: 500; }
  button { border: 0; font: inherit; padding: 9px 18px; border-radius: 99px; background: #10b981; color: #fff; font-weight: 700; }
  .b button { background: #3b82f6; border-radius: 6px; font-size: 15px; }
  .c button { background: #ef4444; border-radius: 12px; font-size: 17px; }
</style>
</head>
<body>
<header>كورساتي</header>
<main>
  <h1>كمّل من حيث وقفت</h1>
  <section class="a"><span class="tag">جديد</span><h2>أساسيات الشبكات</h2><p>١٢ درس، خلصت ٤</p><p class="note">فاضل ساعتين</p><button>كمّل</button></section>
  <section class="b"><span class="tag x">متوسط</span><h2>قواعد البيانات</h2><p>٢٠ درس، خلصت ٩</p><p class="small">آخر مرة: امبارح</p><button>كمّل</button></section>
  <section class="c"><span class="tag">مطلوب</span><h2>أمان الويب</h2><p>٨ دروس، خلصت ١</p><p class="small">آخر مرة: من أسبوع</p><button>كمّل</button></section>
</main>
</body>
</html>
~~~

كل كارت لوحده شكله مقبول. المشكلة في وقفتهم جنب بعض: ٣ أشكال للحدود، و ٣ ألوان عناوين، و ٣ أركان مختلفة للزرار اللي بيعمل نفس الحاجة.

---

## العدّاد

~~~js noise.js
// noise: what is really visible in the first screen. paste in the console
(() => {
  const seen = { "text colors": new Map(), backgrounds: new Map(), sizes: new Map(), weights: new Map(), radius: new Map() };
  const add = (kind, value) => seen[kind].set(value, (seen[kind].get(value) ?? 0) + 1);
  for (const el of document.body.querySelectorAll("*")) {
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || r.top >= innerHeight || r.bottom <= 0) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const s = getComputedStyle(el);
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    if (ownText) { add("text colors", s.color); add("sizes", s.fontSize); add("weights", s.fontWeight); }
    if (s.backgroundImage !== "none") add("backgrounds", "image or gradient");
    else if (s.backgroundColor !== "rgba(0, 0, 0, 0)") add("backgrounds", s.backgroundColor);
    if (s.borderTopLeftRadius !== "0px") add("radius", s.borderTopLeftRadius);
  }
  console.table(Object.fromEntries(Object.entries(seen).map(([k, m]) => [k, { count: m.size, values: [...m].sort((a, b) => b[1] - a[1]).map(([v, n]) => $__bt$__{v} ×$__{n}$__bt).join("  ") }])));
  return Object.fromEntries(Object.entries(seen).map(([k, m]) => [k, m.size]));
})();
~~~

الصقه في الـ Console. اللي بيعمله:

- **الشاشة الأولى بس:** [[r.top >= innerHeight]] بيعدّي أي حاجة تحت. و [[checkVisibility]] بيشيل المخفي.
- **لون الخط ومقاسه للعنصر اللي فيه كلام بإيده:** [[ownText]] بيدوّر على نص مباشر ([[nodeType === 3]]). من غيرها كل [[div]] بيتعدّ، حتى اللي مفيهوش كلمة.
- **الخلفية لو مرسومة:** [[rgba(0, 0, 0, 0)]] معناها شفاف، فمتتعدّش. والـ gradient بيتحسب واحد.
- [[console.table]] بيعرض جنب كل رقم القيم وعدد مراتها. اللي مكتوب جنبها [[×1]] هي أول مرشحة للشيل: قيمة اتعملت لعنصر واحد.

~~~text شاشة 1000 × 420
              قبل    بعد
text colors    10      4
backgrounds     9      2
sizes          12      4
weights         6      2
radius          7      1
~~~

(عدّ على نفس مقاس الشاشة قبل وبعد. شاشة أطول بتبيّن عناصر أكتر.)

---

## التصليح: قرار واحد لكل نوع

**١. اكتب القرارات فوق، كمتغيرات.** لون كلام، ولون كلام هادي، ولون كارت، ولون مميّز **واحد**. وأربع مقاسات. وركن واحد.

**٢. قالب كارت واحد** بدل [[.a]] و [[.b]] و [[.c]].

**٣. اسأل على كل فرق: معناه إيه؟** «جديد» و «متوسط» و «مطلوب» كانوا شارات بألوان، بقوا كلمة في سطر هادي. والزرار المليان بقى واحد بس: الكورس اللي عليه الدور.

~~~live 420 760 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>كورساتي</title>
<style>
  :root {
    --ink: #1f2937; --soft: #5b6472; --page: #ffffff; --card: #f6f7f9; --accent: #1d4ed8;
    --s: 14px; --m: 16px; --l: 20px; --xl: 32px;
    --radius: 12px;
  }
  body { margin: 0; font: var(--m) system-ui; background: var(--page); color: var(--ink); }
  header { padding: 14px 24px; border-bottom: 1px solid #e5e7eb; font-weight: 700; font-size: var(--l); }
  main { padding: 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
  h1 { grid-column: 1 / -1; margin: 0; font-size: var(--xl); font-weight: 700; }
  h2 { margin: 0 0 6px; font-size: var(--l); font-weight: 700; }
  p { margin: 0 0 10px; }
  .card { background: var(--card); border-radius: var(--radius); padding: 18px; }
  .soft { font-size: var(--s); color: var(--soft); }
  button { border: 1px solid var(--accent); font: inherit; padding: 9px 18px; border-radius: var(--radius); background: transparent; color: var(--accent); }
  .next button { background: var(--accent); color: #fff; }
</style>
</head>
<body>
<header>كورساتي</header>
<main>
  <h1>كمّل من حيث وقفت</h1>
  <section class="card next"><h2>أساسيات الشبكات</h2><p>١٢ درس، خلصت ٤</p><p class="soft">جديد · فاضل ساعتين</p><button>كمّل</button></section>
  <section class="card"><h2>قواعد البيانات</h2><p>٢٠ درس، خلصت ٩</p><p class="soft">متوسط · آخر مرة: امبارح</p><button>كمّل</button></section>
  <section class="card"><h2>أمان الويب</h2><p>٨ دروس، خلصت ١</p><p class="soft">مطلوب · آخر مرة: من أسبوع</p><button>كمّل</button></section>
</main>
</body>
</html>
~~~

الكلام هو هو، وعدد الكروت هو هو. اللي اتشال فروق مالهاش معنى، والعين بقت تروح على طول للزرار الأزرق.

### مكسب مكانش في الحسبة: التباين

الألوان الكتير بتتختار بالعين، ومحدش بيقيسها كلها. أبيض على الأخضر [[#10b981]] في زرار الصفحة القديمة تباينه **2.54**، والمطلوب 4.5 للكلام العادي. في الجديدة: الكلام الهادي 5.58، والأزرق على الكارت 6.25. أربع ألوان تقدر تقيسهم كلهم؛ عشرة لأ.

---

## الميزانية

نقطة بداية معقولة لشاشة واحدة، مش قانون:

| النوع | الحد | ليه |
|---|---|---|
| ألوان الكلام | ٤ لـ ٥ | أساسي، وهادي، ومميّز، وأبيض فوق المميّز، وأحمر للخطأ |
| مقاسات الخط | ٦ | أكتر من كده الفرق بين مقاسين مبيبانش كترتيب، بيبان كغلطة |
| الأوزان | ٢ | عادي وعريض |
| الأركان | ٢ | الكروت والحاجات المدوّرة |
| لون مميّز | ١ | لو كل حاجة مميّزة، مفيش حاجة مميّزة |

**الرقم بيدلّك على السبب، والحكم الأخير بالعين.** بعد ما الأرقام تنزل، ابعد عن الشاشة وضيّق عينك: أول حاجة شفتها هي أهم حاجة في الصفحة؟

**اللي اترفض:** نزوّد مسافات وبس. بتساعد، بس ١٢ مقاس خط متباعدين لسه ١٢ مقاس. و [[filter: saturate(.6)]] على الصفحة كلها: بيبهّت، ومبيشيلش ولا فرق.`,
          lines: [
            R`[[Map]] هنجمع فيه: المقاس، وظهر كام مرة.`,
            R`لفّ على كل عناصر الصفحة واحد واحد، بأي عمق.`,
            R`عدّي أي عنصر مفيهوش نص مباشر جواه، زي [[div]] بيلفّ عناصر بس.`,
            R`المقاس النهائي بالبكسل، سواء كان مكتوب [[rem]] أو [[em]] أو جاي من عنصر فوق.`,
            R`زوّد واحد على عدّاد المقاس ده. [[?? 0]] لأول مرة نشوفه.`,
            R`قفلة اللفّة.`,
            R`جدول مترتب من الأكتر للأقل. آخر السطور هي المقاسات اليتيمة.`,
          ],
          sol: R`في مواقع كتير هتلاقي مقاسين قريبين زي [[14px]] و [[13.3333px]]. التاني غالبًا مش قرار حد: ده المقاس الافتراضي لـ [[button]] و [[input]] في المتصفح، وسطر [[button, input { font: inherit }]] بيشيله. و [[small]] جوه نص 16px بيطلع نفس الرقم من سبب تاني ([[font-size: smaller]])، ومحتاج مقاس صريح.

اتقاس في Chrome 159 على شاشة 1000 × 420، والتباين بمعادلة WCAG.`,
          practice: [
            { lvl: 'سريع', t: R`**عدّاد قال ٤ ألوان، وانت شايف ٢.** شغّل السكربت على الصفحة دي واقرا القيم مش العدد. إيه اللي حصل، وتصلّحه إزاي من غير ما الشكل يتغيّر؟

~~~html near.html
<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<style>
  body { font: 16px system-ui; background: #fff; }
  .a { color: #6b7280; } .b { color: #6c7381; } .c { color: rgb(107 114 130); } .d { color: #1f2937; }
</style>
<p class="a">آخر مرة: امبارح</p><p class="b">فاضل ساعتين</p><p class="c">٣ تمارين</p><p class="d">كمّل الدرس</p>
~~~`, done: R`اللون الهادي مكتوب مرة واحدة، والعدّاد بيقول ٢.`, sol: R`~~~text القيم
rgb(107, 114, 128) ×1   rgb(108, 115, 129) ×1   rgb(107, 114, 130) ×1   rgb(31, 41, 55) ×1
~~~

٣ رماديات بينهم درجة أو اتنين: محدش قصد كده. كل واحد نسخ اللون من مكان مختلف (صورة، أو تصميم، أو كود قديم). العين مش شايفاهم، بس اللي هيغيّر اللون بعد شهر هيغيّر واحد ويسيب اتنين.

~~~css
:root { --soft: #6b7280; }
.a, .b, .c { color: var(--soft); }
~~~

عشان كده اقرا العمود التاني دايمًا. العدد بيقول فيه مشكلة، والقيم بتقول نوعها: قرارات كتير، ولا قرار واحد اتكتب غلط كذا مرة.` },
            { lvl: 'تطبيق', t: R`**قالب واحد:** كارتين فواتير، كل واحد باستايل لوحده. خليهم class واحدة اسمها [[card]] بركن 12px وعنوان 20px، و «اتدفعت» رمادي [[#5b6472]] أو [[#6b7280]]. والفرق الوحيد اللي يفضل: المتأخرة كلمتها حمرا، لأن ده فرق ليه معنى.`, done: R`الشروط تحت كلها خضرا.`, work: { start: R`<style>
  body { margin: 0; padding: 16px; font: 16px system-ui; color: #1f2937; }
  .one { background: #ecfdf5; border: 2px solid #10b981; border-radius: 22px; padding: 18px; }
  .one h2 { color: #047857; font-size: 23px; font-weight: 800; }
  .two { background: #fef2f2; border-radius: 6px; padding: 12px; margin-top: 12px; }
  .two h2 { color: #b91c1c; font-size: 18px; font-weight: 600; }
  .one small { color: #9333ea; }
  .two small { color: #6b7280; }
</style>
<section class="one"><h2>فاتورة يناير</h2><small>اتدفعت</small></section>
<section class="two"><h2>فاتورة فبراير</h2><small>متأخرة أسبوع</small></section>`, h: 260, checks: [
              { say: R`الكارتين بنفس الـ class`, q: `.card`, n: 2 },
              { say: R`الركن 12px في الاتنين`, q: `.card`, n: 2, style: [`border-top-left-radius`, `12px`] },
              { say: R`العنوانين 20px`, q: `.card h2`, n: 2, style: [`font-size`, `20px`] },
              { say: R`المتأخرة بس كلمتها حمرا`, q: `small`, has: `متأخرة`, style: [`color`, `rgb(185, 28, 28)`] },
              { say: R`«اتدفعت» مش حمرا ولا خضرا: رمادي هادي`, q: `small`, has: `اتدفعت`, style: [`color`, `rgb(91, 100, 114)`, `rgb(107, 114, 128)`] },
              { say: R`مفيش لون بنفسجي`, nosrc: `#9333ea` },
            ] }, sol: R`~~~live 260 260 invoices.html
<style>
  :root { --ink: #1f2937; --soft: #5b6472; --card: #f6f7f9; --radius: 12px; }
  body { margin: 0; padding: 16px; font: 16px system-ui; color: var(--ink); }
  .card { background: var(--card); border-radius: var(--radius); padding: 16px; }
  .card + .card { margin-top: 12px; }
  .card h2 { margin: 0 0 6px; font-size: 20px; font-weight: 700; }
  .card small { color: var(--soft); }
  .late small { color: #b91c1c; font-weight: 700; }
</style>
<section class="card"><h2>فاتورة يناير</h2><small>اتدفعت</small></section>
<section class="card late"><h2>فاتورة فبراير</h2><small>متأخرة أسبوع</small></section>
~~~

- [[.card]] فيها كل المشترك، و [[.late]] فيها الفرق بس. لو بكرة فيه حالة «اتلغت»، هتكتب سطر مش كارت جديد.
- الأخضر حوالين «اتدفعت» اتشال: الطبيعي مش محتاج لون. لما المدفوع أخضر والمتأخر أحمر، الاتنين بيصرخوا.
- [[.card + .card]] المسافة بين كارتين بس، من غير ما أول واحد ياخد مسافة فوقه.

العدّاد: ألوان الكلام من ٤ لـ ٣، والخلفيات من ٢ لـ ١، والأوزان من ٣ لـ ٢، والأركان من ٢ لـ ١.

**الغلطة الشائعة:** تكتب «متأخرة» بالأحمر وبس. اللي مش بيفرّق الألوان محتاج الكلمة نفسها، وهي موجودة هنا.` },
            { lvl: 'تحدي', t: R`**حد في الـ CI:** اكتب [[budget.mjs]] بـ Playwright: يفتح كام صفحة على مقاس ثابت، يشغّل [[noise.js]] جواهم، ويقارن بالميزانية، ويخرج بـ 1 لو حد عدّى. ليه المقاس لازم يبقى ثابت؟`, done: R`[[before.html]] وقعت بالأرقام، و [[after.html]] عدّت.`, sol: R`~~~js budget.mjs
import fs from "node:fs";
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";

const BUDGET = { "text colors": 5, backgrounds: 5, sizes: 6, weights: 2, radius: 2 };
const count = fs.readFileSync("noise.js", "utf8");

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1000, height: 420 } });
let over = 0;
for (const file of process.argv.slice(2)) {
  await page.goto(pathToFileURL(file).href);
  const got = await page.evaluate(count);
  const bad = Object.keys(BUDGET).filter((k) => got[k] > BUDGET[k]);
  over += bad.length;
  console.log(file, bad.length ? bad.map((k) => $__bt$__{k} $__{got[k]} (max $__{BUDGET[k]})$__bt).join(", ") : "ok");
}
await browser.close();
process.exitCode = over ? 1 : 0;
~~~

~~~text node budget.mjs before.html after.html
before.html text colors 10 (max 5), backgrounds 9 (max 5), sizes 12 (max 6), weights 6 (max 2), radius 7 (max 2)
after.html ok
~~~

قبله مرة واحدة في الفولدر: [[npm i -D @playwright/test]] (بيشغّل Chrome اللي متسطب عندك).

[[noise.js]] بيرجّع الأرقام في آخره، فنفس الملف شغال في الـ Console وهنا: [[page.evaluate]] بياخد نصّه ويشغّله جوه الصفحة.

المقاس ثابت لأننا بنعدّ «أول شاشة»، وعدد العناصر فيها بيتغيّر مع الطول. من غير [[viewport]] ثابت نفس الصفحة ممكن تعدّي عندك وتقع في الـ CI.

لو مشروعك قديم وأرقامه عالية: حط الحد على الرقم **الحالي**، ونزّله كل ما تصلّح. كده محدش يزوّد، وانت مش مضطر تصلّح كله النهارده.` },
          ],
          ref: [
            { t: "MDN: getComputedStyle()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle" },
            { t: "MDN: Element.checkVisibility()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/checkVisibility" },
            { t: "WCAG 2.2: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
          ],
        }
      ]
    }
]);
