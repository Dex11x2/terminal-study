// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الحركة",
      pre: [
        { to: "css/display", why: R`opacity و visibility اللي الحركة بتلعب بيهم` },
        { to: "css/z-index", why: R`transform و translateY` },
      ],
      l: 3,
      n: "حركة سريعة وخفيفة على transform و opacity، وبتتلغي للي طالب كده",
      projects: [
        { lvl: "صغير",
          dir: "loaders",
          t: R`مكتبة loaders`,
          site: 1,
          pic: "loaders",
          what: R`«دوا» تطبيق صيدلية (متخيل)، وتلات شاشات منه واقفين مستنيين رد. الشاشات جاهزة، ومكان الـ loader في كل واحدة فاضي. اعمل التلاتة بـ CSS بس في [[css/loaders.css]]:
• **[[.spinner]]** في شاشة الدفع: دايرة 48px بتلف. [[border]] فاتح وناحية واحدة ملوّنة، و [[@keyframes]] على [[transform: rotate]].
• **[[.dots]]** في المحادثة: تلات نقط بتنط ورا بعض بـ [[animation-delay: calc(var(--i) * 120ms)]].
• **[[.sk]]** في نتيجة البحث: skeleton بـ shimmer. رتّب [[.skeleton]] بنفس شكل الصف الحقيقي: مربع 64px (4rem) وجنبه سطرين.
كل loader في الـ HTML جوه [[role="status"]] وفيه «بيحمّل» لقارئ الشاشة. والزرار «الرد وصل» بيبدّل الانتظار بالمحتوى. من درس «transition و @keyframes».`,
          tree: R`loaders/ | فولدر الصفحة
  index.html | التلات شاشات والجدول. جاهز
  css/ | ملفات الشكل، في ملفين
    page.css | شكل الصيدلية ومكان كل حاجة. جاهز ومتلمسهوش
    loaders.css | التلات loaders. انت اللي بتعمله | مكتبة يعني ملف تاخده لأي موقع تاني، فمينفعش يبقى جواه شكل الصيدلية
  images/ | الرسومات، جاهزة | كل صورة بيشاور عليها index.html بس، فمكانها جنبه مش جوه css
    logo.svg | الكبسولة
    card.svg | كارت البنك
    two-boxes.svg | صورة العلبتين في المحادثة
    drops.svg | النقط
    caps.svg | الكبسول
    spray.svg | البخّاخ
    fizz.svg | الأقراص الفوّارة
    bottles.svg | الإزازة اللي على الرف
    boxes.svg | العلب والترمومتر
    hala.svg | الصيدلانية`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/loaders.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تطبيق دوا: دواك لحد الباب</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/loaders.css">
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="36" height="36">دوا</a>
    <nav aria-label="الموقع">
      <a href="#screens" aria-current="true">الشاشات</a>
      <a href="#library">أنهي loader فين</a>
      <a href="#call">كلّم الصيدلي</a>
    </nav>
  </div>
</header>

<main>
  <section class="hero" id="screens" aria-labelledby="t">
    <div class="wrap intro">
      <h1 id="t">دواك لحد الباب في ساعة</h1>
      <p>تلات شاشات من التطبيق، وكل واحدة مستنية رد: البنك، والصيدلي، ونتيجة البحث.</p>
      <label class="switch"><input type="checkbox" id="arrived"><span>الرد وصل</span></label>
    </div>

    <div class="shelf">
      <div class="wrap phones">
        <article class="phone" aria-labelledby="p1">
          <h2 id="p1">تأكيد الدفع</h2>
          <div class="screen">
            <img class="pay-card" src="images/card.svg" alt="" width="220" height="138">
            <dl class="bill">
              <div><dt>٣ أصناف</dt><dd>٢٤٥ ج</dd></div>
              <div><dt>التوصيل</dt><dd>٢٠ ج</dd></div>
              <div class="total"><dt>المطلوب</dt><dd>٢٦٥ ج</dd></div>
            </dl>
            <div class="wait pay">
              <div class="spinner" role="status"><span class="sr-only">بيحمّل</span></div>
              <p>بنأكد الدفع مع البنك</p>
            </div>
            <p class="done pay-ok">اتدفع. الطلب رقم ٣١٨ بيتجهّز.</p>
          </div>
        </article>

        <img class="art" src="images/bottles.svg" alt="" width="150" height="300">

        <article class="phone" aria-labelledby="p2">
          <h2 id="p2">د. هالة، صيدلانية</h2>
          <div class="screen chat">
            <p class="msg me">عندي علبتين من السنة اللي فاتت. لسه ينفعوا؟</p>
            <p class="msg">ابعتلي صورة التاريخ اللي على كل علبة.</p>
            <p class="msg me"><img src="images/two-boxes.svg" alt="صورة علبتين دوا" width="130" height="84"></p>
            <div class="wait msg typing">
              <div class="dots" role="status">
                <span style="--i: 0"></span><span style="--i: 1"></span><span style="--i: 2"></span>
                <span class="sr-only">بيحمّل</span>
              </div>
            </div>
            <p class="done msg">الزرقا لسه فيها ٤ شهور. الحمرا خلصت، هاتها أي فرع وإحنا نتخلص منها.</p>
          </div>
        </article>

        <img class="art" src="images/boxes.svg" alt="" width="150" height="300">

        <article class="phone" aria-labelledby="p3">
          <h2 id="p3">بحث: فيتامين د</h2>
          <div class="screen">
            <div class="wait list" role="status">
              <span class="sr-only">بيحمّل نتيجة البحث</span>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
            </div>
            <ul class="done list">
              <li class="med"><img src="images/drops.svg" alt="" width="64" height="64"><h3>نقط للأطفال</h3><p>١٥ مل، ٦٥ ج</p></li>
              <li class="med"><img src="images/caps.svg" alt="" width="64" height="64"><h3>كبسول أسبوعي</h3><p>٨ كبسولات، ٩٠ ج</p></li>
              <li class="med"><img src="images/spray.svg" alt="" width="64" height="64"><h3>بخّاخ للفم</h3><p>٣٠ مل، ١٢٠ ج</p></li>
              <li class="med"><img src="images/fizz.svg" alt="" width="64" height="64"><h3>أقراص فوّارة</h3><p>٢٠ قرص، ٧٥ ج</p></li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="wrap library" id="library" aria-labelledby="lib">
    <h2 id="lib">أنهي loader فين</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-label="جدول الـ loaders">
      <table>
        <thead><tr><th scope="col">الـ loader</th><th scope="col">بيقول إيه</th><th scope="col">مكانه</th><th scope="col">بيتحرك بإيه</th></tr></thead>
        <tbody>
          <tr><th scope="row"><code>.spinner</code></th><td>فيه عملية واحدة شغالة، استنى</td><td>جنب زرار أو في نص شاشة قصيرة</td><td><code>transform</code></td></tr>
          <tr><th scope="row"><code>.dots</code></th><td>فيه حد بيكتب أو بيفكّر</td><td>محادثة، أو جنب كلمة</td><td><code>transform</code> و <code>opacity</code></td></tr>
          <tr><th scope="row"><code>.sk</code></th><td>المحتوى جاي، وده شكله</td><td>قوايم وكروت معروف مقاسها</td><td><code>background-position</code></td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="call" id="call" aria-labelledby="call-t">
    <div class="wrap">
      <img src="images/hala.svg" alt="" width="150" height="150">
      <div>
        <h2 id="call-t">فيه صيدلي صاحي دلوقتي</h2>
        <p>٢٤ ساعة، سبع أيام. المكالمة ببلاش من التطبيق ومن التليفون.</p>
      </div>
      <a class="btn" href="tel:+200000000000">كلّمنا</a>
    </div>
  </section>
</main>
<footer class="foot"><div class="wrap"><p>«دوا» صيدلية متخيلة للتمرين. متاخدش منها أي معلومة عن علاج.</p></div></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: the pharmacy's page, colours and places. Nothing here moves. Don't edit it: the loaders are yours, in loaders.css */
*, *::before, *::after { box-sizing: border-box; }
:root { --ink: #0f3b36; --soft: #3d615c; --mint: #bfe9dc; --mint-deep: #8fd3c0; --coral: #f2583e; --coral-deep: #b8321b; --cream: #fff6ea; --line: #cfe3dc; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.6; color: var(--ink); background: var(--cream); }
h1, h2, h3, p, dl, dd, ul { margin: 0; padding: 0; }
img { display: block; max-width: 100%; height: auto; }
.wrap { width: min(74rem, 100% - 2rem); margin-inline: auto; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 3px solid var(--coral-deep); outline-offset: 3px; border-radius: 4px; }

.top { background: var(--ink); color: #fff; }
.top .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 0 2rem; min-height: 3.75rem; }
.top a { color: inherit; text-decoration: none; }
.brand { display: flex; align-items: center; gap: 0.6rem; font-size: 1.5rem; font-weight: 800; }
.top nav { display: flex; flex-wrap: wrap; margin-inline-start: auto; }
.top nav a { padding: 0.9rem 0.8rem; }
.top nav a:hover, .top nav [aria-current] { box-shadow: inset 0 -4px var(--coral); }

.hero { background: var(--mint); }
.intro { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.25rem 2rem; padding-block: 1.6rem 1.4rem; }
.intro h1 { font-size: clamp(1.8rem, 1.2rem + 2.2vw, 2.7rem); line-height: 1.25; }
.intro p { grid-column: 1; font-size: 1.1rem; color: #23524c; }
.switch { grid-column: 2; grid-row: 1 / span 2; display: flex; align-items: center; gap: 0.7rem; padding: 0.7rem 1.1rem; border-radius: 0.8rem; background: #fff; font-weight: 700; cursor: pointer; }
.switch input { appearance: none; width: 3.4rem; height: 1.7rem; margin: 0; border: 2px solid var(--ink); border-radius: 1rem; background: linear-gradient(90deg, var(--cream) 50%, var(--coral) 50%); cursor: pointer; }
.switch input:checked { background: linear-gradient(90deg, #1d9a7c 50%, var(--cream) 50%); }

/* the shelf the phones stand on */
.shelf { background: linear-gradient(var(--mint) 0 calc(100% - 3.4rem), #fff 0 calc(100% - 2.2rem), var(--mint-deep) 0 calc(100% - 1.7rem), #a9dfcf 0); }
.phones { display: flex; justify-content: space-between; align-items: end; padding-block-end: 2.6rem; }
.art { flex: 0 1 150px; min-width: 0; height: auto; }
.phone { flex: 0 0 17rem; padding: 0.55rem; border-radius: 1.9rem; background: var(--ink); }
.phone h2 { padding: 0.35rem 0.75rem 0.6rem; font-size: 1rem; color: #fff; }
.screen { display: grid; align-content: start; gap: 0.8rem; height: 26.5rem; padding: 1rem; border-radius: 1.4rem; background: #fff; }

.pay-card { justify-self: center; }
.bill { display: grid; gap: 0.3rem; }
.bill div { display: flex; justify-content: space-between; color: var(--soft); }
.bill .total { padding-block-start: 0.4rem; border-block-start: 2px dashed var(--line); color: var(--ink); font-size: 1.15rem; font-weight: 800; }
.pay { display: grid; justify-items: center; align-content: center; gap: 0.6rem; min-height: 7.6rem; color: var(--soft); }
.pay-ok { display: grid; place-content: center; min-height: 7.6rem; padding: 1rem; border-radius: 1rem; background: #d9f3e9; font-weight: 700; text-align: center; }

.chat { background: #eaf6f2; gap: 0.6rem; }
.msg { justify-self: end; max-width: 88%; padding: 0.6rem 0.85rem; border-radius: 1rem 1rem 1rem 0.25rem; background: #fff; font-size: 0.95rem; }
.msg.me { justify-self: start; border-radius: 1rem 1rem 0.25rem 1rem; background: #ffd9cf; }
.typing { min-width: 4.6rem; min-height: 2.75rem; display: grid; place-items: center; }

.list { display: grid; gap: 0.75rem; list-style: none; }
.med, .skeleton { min-height: 5.5rem; align-content: center; padding: 0.75rem; border: 1px solid var(--line); border-radius: 0.9rem; }
.med { display: grid; grid-template-columns: 4rem 1fr; column-gap: 0.75rem; }
.med img { grid-row: span 2; }
.med h3 { font-size: 1rem; align-self: end; }
.med p { font-size: 0.9rem; color: var(--soft); }

/* the switch: waiting, or the answer is here */
.done { display: none; }
body:has(#arrived:checked) .wait { display: none; }
body:has(#arrived:checked) .done { display: block; }
body:has(#arrived:checked) .done:is(.list, .pay-ok) { display: grid; }

.library { padding-block: 3rem; }
.library h2 { margin-block-end: 1rem; font-size: 1.6rem; }
.table-wrap { overflow-x: auto; }
table { width: 100%; min-width: 40rem; border-collapse: collapse; background: #fff; }
th, td { padding: 0.8rem 1rem; border-block-end: 2px solid var(--cream); text-align: start; }
thead th { background: var(--ink); color: #fff; }
code { padding: 0.1em 0.4em; border-radius: 0.3em; background: #e3f3ed; font-size: 0.95em; }

.call { background: var(--coral); }
.call .wrap { display: flex; flex-wrap: wrap; align-items: end; gap: 1rem 1.5rem; padding-block-start: 1.5rem; }
.call .wrap > div { flex: 1 1 18rem; align-self: center; padding-block-end: 1.5rem; }
.call h2 { font-size: 1.6rem; color: #2b0d07; }
.call p { color: #2b0d07; font-size: 1.05rem; }
.btn { align-self: center; margin-block-end: 1.5rem; padding: 0.8rem 2rem; border-radius: 0.8rem; background: #2b0d07; color: #fff; font-size: 1.1rem; font-weight: 700; text-decoration: none; }
.btn:hover { background: #000; }
.foot { padding-block: 1.25rem; background: var(--ink); color: #d7ece6; font-size: 0.95rem; }

@media (max-width: 70rem) {
  .art { display: none; }
  .phones { justify-content: center; gap: 1rem; padding-block-start: 0.5rem; }
  .phone { flex: 0 1 17rem; min-width: 0; }
}
@media (max-width: 47rem) {
  .phones { flex-wrap: wrap; gap: 1.5rem; }
}
@media (max-width: 40rem) {
  .intro { grid-template-columns: 1fr; padding-block: 1.25rem; }
  .switch { grid-column: 1; grid-row: auto; justify-self: start; margin-block-start: 0.6rem; }
  .top .wrap { padding-block-start: 0.6rem; }
  .top nav { margin-inline: -0.8rem; }
  .phone { flex: 0 0 min(20rem, 100%); }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g transform="rotate(45 24 24)"><path d="M14 24V14a10 10 0 0 1 20 0v10z" fill="#f2583e"/><path d="M14 24h20v10a10 10 0 0 1-20 0z" fill="#fff6ea"/><path d="M18 13a6 6 0 0 1 4-4" fill="none" stroke="#ffc3b5" stroke-width="2.5" stroke-linecap="round"/></g></svg>
~~~

~~~svg images/card.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 138"><defs><clipPath id="c"><rect width="220" height="138" rx="14"/></clipPath></defs><g clip-path="url(#c)"><path fill="#0f3b36" d="M0 0h220v138H0z"/><path fill="#1c5a52" d="M0 138C40 60 120 90 220 20v118z"/><path fill="#f2583e" d="M0 138c60-46 130-14 220-62v62z"/></g><rect x="20" y="44" width="34" height="26" rx="5" fill="#ffd58a"/><path d="M20 57h34M32 44v26M42 44v26" stroke="#b98a3a" stroke-width="1.5"/><g fill="#fff6ea"><rect x="20" y="20" width="62" height="7" rx="3.5"/><g opacity=".9"><circle cx="24" cy="112" r="3"/><circle cx="34" cy="112" r="3"/><circle cx="44" cy="112" r="3"/><circle cx="54" cy="112" r="3"/></g><rect x="70" y="108" width="34" height="8" rx="4"/></g><g fill="none" stroke="#fff6ea" stroke-width="3" stroke-linecap="round"><path d="M176 28a14 14 0 0 1 0 16M184 22a24 24 0 0 1 0 28M192 16a34 34 0 0 1 0 40"/></g></svg>
~~~

~~~svg images/two-boxes.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 130 84"><defs><clipPath id="c"><rect width="130" height="84" rx="8"/></clipPath></defs><g clip-path="url(#c)"><path fill="#d9b98f" d="M0 0h130v84H0z"/><path d="M0 22h130M0 48h130M0 72h130" stroke="#c7a477" stroke-width="2"/><g transform="rotate(-7 40 42)"><path fill="#fff" d="M12 20h50v44H12z"/><path fill="#2f7fb8" d="M12 20h50v13H12z"/><path fill="#e6eef3" d="M62 20l8-6v44l-8 6z"/><path d="M19 42h26M19 49h18" stroke="#8fa9b8" stroke-width="3"/></g><g transform="rotate(6 92 44)"><path fill="#fff" d="M74 24h42v42H74z"/><path fill="#f2583e" d="M74 24h14v42H74z"/><circle cx="102" cy="38" r="6" fill="#ffc3b5"/><path d="M94 52h16M94 58h11" stroke="#c9a59c" stroke-width="3"/></g></g></svg>
~~~

~~~svg images/drops.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#e3f3ed"/><path fill="#0f3b36" d="M27 6h10v5H27z"/><path fill="#f2583e" d="M24 11h16v9H24z"/><path d="M21 27a7 7 0 0 1 7-7h8a7 7 0 0 1 7 7v25a5 5 0 0 1-5 5H26a5 5 0 0 1-5-5z" fill="#c47a2c"/><path fill="#fff" d="M21 32h22v15H21z"/><path d="M32 34c4 5 4 9 0 9s-4-4 0-9z" fill="#f2583e"/><path d="M25 25v26" stroke="#e8b26d" stroke-width="2.5" stroke-linecap="round"/></svg>
~~~

~~~svg images/caps.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#e3f3ed"/><rect x="9" y="12" width="46" height="40" rx="5" fill="#b9c9c6"/><rect x="9" y="12" width="46" height="36" rx="5" fill="#dfe9e7"/><g id="r"><path d="M14 20a4 4 0 0 1 8 0v2h-8z" fill="#f2583e"/><path d="M14 22h8v2a4 4 0 0 1-8 0z" fill="#fff6ea"/><path d="M28 20a4 4 0 0 1 8 0v2h-8z" fill="#f2583e"/><path d="M28 22h8v2a4 4 0 0 1-8 0z" fill="#fff6ea"/><path d="M42 20a4 4 0 0 1 8 0v2h-8z" fill="#f2583e"/><path d="M42 22h8v2a4 4 0 0 1-8 0z" fill="#fff6ea"/></g><use href="#r" y="16"/></svg>
~~~

~~~svg images/spray.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#e3f3ed"/><path fill="#0f3b36" d="M26 9h12v8H26z"/><path fill="#0f3b36" d="M22 13h8v5h-8z"/><path d="M22 26c0-5 4-7 4-9h12c0 2 4 4 4 9v27a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="#1d9a7c"/><path fill="#fff6ea" d="M22 30h20v16H22z"/><path d="M27 35h10M27 40h7" stroke="#1d9a7c" stroke-width="2.5" stroke-linecap="round"/><g fill="#8fd3c0"><circle cx="16" cy="13" r="2"/><circle cx="11" cy="9" r="1.8"/><circle cx="11" cy="17" r="1.8"/></g></svg>
~~~

~~~svg images/fizz.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#e3f3ed"/><path fill="#8fd3c0" d="M31 18h23l-3 38a3 3 0 0 1-3 2H37a3 3 0 0 1-3-2z" opacity=".55"/><path fill="#ffb59f" d="M32.300 32h20.500l-1.900 24a3 3 0 0 1-3 2H37a3 3 0 0 1-3-2z"/><circle cx="42" cy="49" r="5.500" fill="#fff6ea"/><g fill="#fff6ea"><circle cx="38" cy="39" r="1.600"/><circle cx="46" cy="36" r="1.800"/><circle cx="43" cy="28" r="1.500"/><circle cx="48" cy="24" r="1.200"/></g><rect x="8" y="14" width="17" height="44" rx="4" fill="#f2583e"/><path fill="#fff6ea" d="M8 25h17v20H8z"/><path fill="#0f3b36" d="M8 14a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4v3H8z"/><circle cx="16.500" cy="35" r="5" fill="#ffd58a"/></svg>
~~~

~~~svg images/bottles.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 300"><path fill="#0f3b36" d="M56 32h38v24H56z"/><path d="M60 36v16M67 36v16M74 36v16M81 36v16M88 36v16" stroke="#1c5a52" stroke-width="2"/><path d="M58 56h34c0 18 32 22 32 54v176a14 14 0 0 1-14 14H40a14 14 0 0 1-14-14V110c0-32 32-36 32-54z" fill="#b8671d"/><path d="M58 56h12c0 18-30 24-30 54v190h0a14 14 0 0 1-14-14V110c0-32 32-36 32-54z" fill="#d98a35"/><path fill="#fff6ea" d="M26 128h98v116H26z"/><path fill="#f2583e" d="M26 128h98v10H26zM26 234h98v10H26z"/><g transform="translate(75 176) rotate(40)"><path d="M-12 0v-14a12 12 0 0 1 24 0V0z" fill="#f2583e"/><path d="M-12 0h24v14a12 12 0 0 1-24 0z" fill="#0f3b36"/></g><path d="M46 216h58M56 224h38" stroke="#0f3b36" stroke-width="4" stroke-linecap="round"/><path d="M36 112v170" stroke="#f0b26a" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>
~~~

~~~svg images/boxes.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 300"><path fill="#f2583e" d="M18 206h104v94H18z"/><path fill="#c63f27" d="M122 206l12-10v94l-12 10zM18 206l12-10h104l-12 10z"/><path fill="#fff6ea" d="M18 226h104v36H18z"/><g fill="#f2583e"><path d="M62 230h12v28H62z"/><path d="M54 238h28v12H54z"/></g><path fill="#0f3b36" d="M34 138h74v58H34z"/><path fill="#092925" d="M108 138l10-8v58l-10 8zM34 138l10-8h74l-10 8z"/><path d="M44 152h34M44 162h24" stroke="#8fd3c0" stroke-width="5" stroke-linecap="round"/><circle cx="92" cy="176" r="9" fill="#ffd58a"/><g transform="translate(70 129) rotate(-6)"><path d="M-9 0V-62a9 9 0 0 1 18 0V0a13 13 0 1 1-18 0z" fill="#fff"/><path d="M-3.5 4v-46h7V4a8 8 0 1 1-7 0z" fill="#f2583e"/><path d="M9-52h-6M9-42h-6M9-32h-6M9-22h-6" stroke="#0f3b36" stroke-width="2"/></g></svg>
~~~

~~~svg images/hala.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150"><path fill="#fff" d="M18 150c0-30 20-44 57-44s57 14 57 44z"/><path fill="#1d9a7c" d="M58 106h34l-8 44H66z"/><path d="M57 106l-9 20 12 6-4 18M93 106l9 20-12 6 4 18" fill="none" stroke="#cfe3dc" stroke-width="3"/><path d="M75 12c30 0 38 24 36 48-2 26-8 44-10 54-14 8-38 8-52 0-2-10-8-28-10-54-2-24 6-48 36-48z" fill="#0f3b36"/><path d="M75 30c18 0 25 12 25 29 0 20-12 34-25 34S50 79 50 59c0-17 7-29 25-29z" fill="#e9b18c"/><path d="M49 52c4-18 16-24 26-24s22 6 26 24c-10-8-18-11-26-11s-16 3-26 11z" fill="#1c5a52"/><g fill="#3a1f14"><circle cx="65" cy="61" r="2.6"/><circle cx="85" cy="61" r="2.6"/></g><path d="M60 53c3-2 7-2 10 0M80 53c3-2 7-2 10 0" stroke="#3a1f14" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M75 62v8l-3 1" fill="none" stroke="#c98a63" stroke-width="2" stroke-linecap="round"/><path d="M66 78c5 5 13 5 18 0" fill="none" stroke="#a83e2c" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#fff6ea" stroke-width="2"><circle cx="65" cy="61" r="8"/><circle cx="85" cy="61" r="8"/><path d="M73 60h4"/></g><g transform="translate(108 122)"><rect width="16" height="6" x="-8" y="-3" fill="#f2583e"/><rect width="6" height="16" x="-3" y="-8" fill="#f2583e"/></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[loaders.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd loaders
ni css/loaders.css
code .
~~~

~~~bash
cd loaders
touch css/loaders.css
code .
~~~

**٣. افتح [[index.html]] قبل ما تكتب حاجة.** التلات أماكن باينين: فراغ فوق «بنأكد الدفع»، وفقاعة فاضية في المحادثة، وأربع إطارات فاضية في البحث.

**٤. ابدأ بالشكل من غير حركة.** ارسم الدايرة والنقط والمربعات الأول. لما الشكل يبقى صح، زوّد [[animation]] سطر سطر.

**٥. جرّب «الرد وصل».** لو الصفوف نطّت من مكانها وقت التبديل، يبقى الـ skeleton مش على مقاس الصف الحقيقي.`,
          done: R`التلاتة بيتحركوا بـ transform و opacity بس (و [[background-position]] للـ shimmer). ومع [[prefers-reduced-motion]] كل واحد بيبقى شكل ثابت مفهوم، و [[document.getAnimations().length]] = 0. وقارئ الشاشة بيقول «بيحمّل». ولما تدوس «الرد وصل» قايمة البحث ارتفاعها مبيتغيّرش: 396px قبل وبعد.`,
          sol: R`~~~css css/loaders.css
/* three loaders. The colours come from page.css (:root); take this file to another site and give it the two variables */

/* 1. spinner: a ring with one coloured side, turned by transform (no layout, no paint each frame) */
.spinner { width: 48px; height: 48px; border: 6px solid var(--mint); border-block-start-color: var(--coral); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(1turn); } }

/* 2. three dots: the same keyframes, each one later by --i */
.dots { display: flex; gap: 7px; }
.dots span:not(.sr-only) { width: 11px; height: 11px; border-radius: 50%; background: var(--ink); opacity: 0.4; animation: bounce 0.9s ease-in-out infinite; animation-delay: calc(var(--i) * 120ms); }
@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
  40% { transform: translateY(-8px); opacity: 1; }
}

/* 3. skeleton: grey blocks in the shape of the real row, and a light band slides over them */
.skeleton { display: grid; grid-template-columns: 4rem 1fr; column-gap: 0.75rem; row-gap: 0.6rem; }
.sk { border-radius: 8px; background: linear-gradient(90deg, #d6e6e0 0%, #f4faf8 50%, #d6e6e0 100%) 0 0 / 300% 100%; animation: shimmer 1.4s linear infinite; }
.sk--img { grid-row: span 2; height: 4rem; }
.sk--line { height: 14px; align-self: end; }
.sk--short { width: 60%; align-self: start; }
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }

/* reduced motion: no animation at all (not a shorter one), and a still shape that still says "loading" */
@media (prefers-reduced-motion: reduce) {
  /* the same selector as the one that set the animation: .dots span alone is (0,1,1) and loses to (0,2,1) */
  .spinner, .dots span:not(.sr-only), .sk { animation: none; }
  .spinner { border-color: var(--coral); border-inline-start-color: var(--mint); }   /* a ring three-quarters full */
  .dots span:nth-child(2) { opacity: 0.7; }
  .dots span:nth-child(3) { opacity: 1; }
  .sk { background: #d6e6e0; }
}
~~~

~~~view 760 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تطبيق دوا: دواك لحد الباب</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/loaders.css">
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="36" height="36">دوا</a>
    <nav aria-label="الموقع">
      <a href="#screens" aria-current="true">الشاشات</a>
      <a href="#library">أنهي loader فين</a>
      <a href="#call">كلّم الصيدلي</a>
    </nav>
  </div>
</header>

<main>
  <section class="hero" id="screens" aria-labelledby="t">
    <div class="wrap intro">
      <h1 id="t">دواك لحد الباب في ساعة</h1>
      <p>تلات شاشات من التطبيق، وكل واحدة مستنية رد: البنك، والصيدلي، ونتيجة البحث.</p>
      <label class="switch"><input type="checkbox" id="arrived"><span>الرد وصل</span></label>
    </div>

    <div class="shelf">
      <div class="wrap phones">
        <article class="phone" aria-labelledby="p1">
          <h2 id="p1">تأكيد الدفع</h2>
          <div class="screen">
            <img class="pay-card" src="images/card.svg" alt="" width="220" height="138">
            <dl class="bill">
              <div><dt>٣ أصناف</dt><dd>٢٤٥ ج</dd></div>
              <div><dt>التوصيل</dt><dd>٢٠ ج</dd></div>
              <div class="total"><dt>المطلوب</dt><dd>٢٦٥ ج</dd></div>
            </dl>
            <div class="wait pay">
              <div class="spinner" role="status"><span class="sr-only">بيحمّل</span></div>
              <p>بنأكد الدفع مع البنك</p>
            </div>
            <p class="done pay-ok">اتدفع. الطلب رقم ٣١٨ بيتجهّز.</p>
          </div>
        </article>

        <img class="art" src="images/bottles.svg" alt="" width="150" height="300">

        <article class="phone" aria-labelledby="p2">
          <h2 id="p2">د. هالة، صيدلانية</h2>
          <div class="screen chat">
            <p class="msg me">عندي علبتين من السنة اللي فاتت. لسه ينفعوا؟</p>
            <p class="msg">ابعتلي صورة التاريخ اللي على كل علبة.</p>
            <p class="msg me"><img src="images/two-boxes.svg" alt="صورة علبتين دوا" width="130" height="84"></p>
            <div class="wait msg typing">
              <div class="dots" role="status">
                <span style="--i: 0"></span><span style="--i: 1"></span><span style="--i: 2"></span>
                <span class="sr-only">بيحمّل</span>
              </div>
            </div>
            <p class="done msg">الزرقا لسه فيها ٤ شهور. الحمرا خلصت، هاتها أي فرع وإحنا نتخلص منها.</p>
          </div>
        </article>

        <img class="art" src="images/boxes.svg" alt="" width="150" height="300">

        <article class="phone" aria-labelledby="p3">
          <h2 id="p3">بحث: فيتامين د</h2>
          <div class="screen">
            <div class="wait list" role="status">
              <span class="sr-only">بيحمّل نتيجة البحث</span>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
              <div class="skeleton"><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
            </div>
            <ul class="done list">
              <li class="med"><img src="images/drops.svg" alt="" width="64" height="64"><h3>نقط للأطفال</h3><p>١٥ مل، ٦٥ ج</p></li>
              <li class="med"><img src="images/caps.svg" alt="" width="64" height="64"><h3>كبسول أسبوعي</h3><p>٨ كبسولات، ٩٠ ج</p></li>
              <li class="med"><img src="images/spray.svg" alt="" width="64" height="64"><h3>بخّاخ للفم</h3><p>٣٠ مل، ١٢٠ ج</p></li>
              <li class="med"><img src="images/fizz.svg" alt="" width="64" height="64"><h3>أقراص فوّارة</h3><p>٢٠ قرص، ٧٥ ج</p></li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="wrap library" id="library" aria-labelledby="lib">
    <h2 id="lib">أنهي loader فين</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-label="جدول الـ loaders">
      <table>
        <thead><tr><th scope="col">الـ loader</th><th scope="col">بيقول إيه</th><th scope="col">مكانه</th><th scope="col">بيتحرك بإيه</th></tr></thead>
        <tbody>
          <tr><th scope="row"><code>.spinner</code></th><td>فيه عملية واحدة شغالة، استنى</td><td>جنب زرار أو في نص شاشة قصيرة</td><td><code>transform</code></td></tr>
          <tr><th scope="row"><code>.dots</code></th><td>فيه حد بيكتب أو بيفكّر</td><td>محادثة، أو جنب كلمة</td><td><code>transform</code> و <code>opacity</code></td></tr>
          <tr><th scope="row"><code>.sk</code></th><td>المحتوى جاي، وده شكله</td><td>قوايم وكروت معروف مقاسها</td><td><code>background-position</code></td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section class="call" id="call" aria-labelledby="call-t">
    <div class="wrap">
      <img src="images/hala.svg" alt="" width="150" height="150">
      <div>
        <h2 id="call-t">فيه صيدلي صاحي دلوقتي</h2>
        <p>٢٤ ساعة، سبع أيام. المكالمة ببلاش من التطبيق ومن التليفون.</p>
      </div>
      <a class="btn" href="tel:+200000000000">كلّمنا</a>
    </div>
  </section>
</main>
<footer class="foot"><div class="wrap"><p>«دوا» صيدلية متخيلة للتمرين. متاخدش منها أي معلومة عن علاج.</p></div></footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات موبايلات واقفين على رف صيدلية. الأول فيه دايرة نعناعي بحتة برتقاني بتلف. التاني فقاعة فيها تلات نقط بيطلعوا ورا بعض زي الموجة. التالت أربع صفوف رمادي وعليهم لمعة بتعدّي. دوس «الرد وصل» والتلاتة يتبدّلوا بالمحتوى.

**كل واحد بيتحرك بإيه:**

- **الدايرة:** حد بلون واحد ([[border-block-start-color]]) و [[rotate(1turn)]]. الـ [[transform]] بيحرّك طبقة جاهزة، فمفيش layout ولا paint كل frame.
- **النقط:** نفس الـ keyframes للتلاتة، والتأخير [[calc(var(--i) * 120ms)]] من [[style="--i: 1"]] في الـ HTML.
- **الـ skeleton:** gradient عرضه 300٪، و [[background-position]] بيتحرك. ده بيعمل paint كل frame للعناصر دي بس. (في «معمل التأثيرات» عملته بـ [[translate]] لشريط فوقه عشان يبقى composite.)

**أنهي loader فين:** الدايرة بتقول «فيه عملية شغالة»، والنقط «فيه حد بيكتب»، والـ skeleton «المحتوى جاي وده شكله». لو حطيت دايرة مكان الـ skeleton في البحث، الصفحة هتنط لما النتيجة توصل.

**الـ skeleton بمقاس الصف الحقيقي:** مربع 4rem وعمودين زي [[.med]] بالظبط. القايمتين 396px، فمفيش layout shift.

**[[opacity: 0.4]] مكتوبة برّه الـ keyframes كمان:** أول 120ms النقطة التانية لسه مستنية دورها، والـ animation مابدأش عليها. من غير السطر ده بتبان غامقة لحظة وبعدين تبهت مرة واحدة.

**الغلطة اللي القياس مسكها:** لو كتبت في الإلغاء [[.dots span { animation: none }]]، [[getAnimations().length]] بيطلع **3** مش 0، والنقط تفضل تنط. السبب specificity: الحركة اتحطت على [[.dots span:not(.sr-only)]] ووزنه (0,2,1)، والإلغاء [[.dots span]] وزنه (0,1,1) فبيخسر. التصليح: نفس الـ selector بالظبط. [[animation: none]] مش «أقوى» من غيره، وبيمشي بنفس قواعد الـ cascade.

**[[animation: none]] مش مدة قصيرة:** فيه مواقع بتكتب [[animation-duration: .01ms]] مع reduce. ده بيخلّي الـ infinite بتلف آلاف المرات في الثانية. [[none]] بيشيلها خالص.

~~~text القياس من Chrome 159 (Windows)
عادي: document.getAnimations().length = 16
  spin ×1      transform
  bounce ×3    transform + opacity
  shimmer ×12  backgroundPositionX + backgroundPositionY   (٤ صفوف في ٣ قطع)
شجرة الـ accessibility: status "بيحمّل" | status "بيحمّل" | status "بيحمّل نتيجة البحث"
قايمة البحث: skeleton 222.4×396   الحقيقية 222.4×396   (والصف 222.4×90 في الاتنين)
reduce: getAnimations().length = 0
reduce والإلغاء مكتوب .dots span: getAnimations().length = 3   ← bounce لسه شغال
axe: 0   الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~` },
        { lvl: "صغير",
          dir: "flip-card",
          t: R`كارت بيتقلب`,
          site: 1,
          pic: "flip-card",
          what: R`«ورشة ضي» (متخيلة) أربع ناس بيعملوا مواقع، وصفحة الفريق جاهزة: كل واحد تحت لمبته، وكارته وشّين، صورة ونبذة. دلوقتي الوشين تحت بعض. خلّي الكارت يتقلب 3D:
• في [[css/flip.css]]: الحاوية [[.card]] عليها [[perspective: 1000px]] ونسبة 3 / 4. و [[.inner]] عليه [[transform-style: preserve-3d]] و [[transition: transform .6s]]. والوشين [[backface-visibility: hidden]]، والضهر [[rotateY(180deg)]].
• بيتقلب مع [[:hover]] و [[:focus-within]].
• في [[js/flip.js]]: زرار «اقلب» اللي تحت كل كارت، للموبايل. بيقلب الكلاس [[is-flipped]] و [[aria-pressed]].
من درس «transition و @keyframes».`,
          tree: R`flip-card/ | فولدر موقع الورشة
  index.html | صفحة الفريق والشغل. جاهزة
  css/ | ملفات الشكل، في ملفين
    page.css | ألوان الورشة واللمبات ومكان الكروت. جاهز ومتلمسهوش
    flip.css | القلبة نفسها. انت اللي بتعمله | لو وقع أو اتشال، الوشين بيفضلوا مقريين تحت بعض. الحركة زيادة فوق الصفحة مش شرط ليها
  js/ | السكربت
    flip.js | زرار «اقلب». انت اللي بتعمله | مش جوه index.html عشان المتصفح يحفظه، وعشان الأربع كروت يشتغلوا بنفس الكود
  images/ | الرسومات، جاهزة
    mona.svg | منى
    karim.svg | كريم
    yasmin.svg | ياسمين
    sherif.svg | عم شريف
    lamp.svg | اللمبة اللي فوق كل كارت
    work-bakery.svg | شغل المخبز
    work-trips.svg | موقع الرحلات
    work-chat.svg | تطبيق التوصيل
    work-ball.svg | الكورة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/flip.css]] و [[js/flip.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فريق «ورشة ضي»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/flip.css">
<script src="js/flip.js" defer></script>
</head>
<body>
<header class="top wrap">
  <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">ورشة ضي</a>
  <nav aria-label="الموقع">
    <a href="#team" aria-current="true">الفريق</a>
    <a href="#work">الشغل</a>
    <a href="#hello">كلّمنا</a>
  </nav>
</header>

<main>
  <section class="team-area" id="team" aria-labelledby="t">
    <div class="wrap title">
      <h1 id="t">فريق «ورشة ضي»</h1>
      <p>أربع ناس بيعملوا مواقع. اقلب الكارت تعرف كل واحد بيشتغل إزاي.</p>
    </div>
    <ul class="wrap team">
      <li class="member mona">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-mona">
          <div class="inner">
            <div class="face front">
              <img src="images/mona.svg" alt="" width="240" height="260">
              <h2>منى سامي</h2>
              <p>مصممة واجهات</p>
            </div>
            <div class="face back">
              <p>بتصمم من ورق وقلم الأول، وبعدين Figma. بتحب الخطوط العربي والألوان الهادية.</p>
              <p class="tools">على مكتبها: قلم رصاص، ومسطرة، و Figma.</p>
              <a href="#mona">شغل منى</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-mona" aria-pressed="false">اقلب كارت منى</button>
      </li>
      <li class="member karim">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-karim">
          <div class="inner">
            <div class="face front">
              <img src="images/karim.svg" alt="" width="240" height="260">
              <h2>كريم عادل</h2>
              <p>مطوّر front-end</p>
            </div>
            <div class="face back">
              <p>بيكتب CSS قبل الـ JavaScript، وبيقيس كل حاجة في DevTools قبل ما يقول «سريع».</p>
              <p class="tools">على مكتبه: VS Code، و Chrome، وقهوة تالتة.</p>
              <a href="#karim">شغل كريم</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-karim" aria-pressed="false">اقلب كارت كريم</button>
      </li>
      <li class="member yasmin">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-yasmin">
          <div class="inner">
            <div class="face front">
              <img src="images/yasmin.svg" alt="" width="240" height="260">
              <h2>ياسمين فؤاد</h2>
              <p>كاتبة محتوى</p>
            </div>
            <div class="face back">
              <p>بتكتب الزراير ورسايل الغلط بالعامية، وبتجرّبها على ناس حقيقيين.</p>
              <p class="tools">على مكتبها: كراسة رسايل، وتليفون للتجربة.</p>
              <a href="#yasmin">شغل ياسمين</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-yasmin" aria-pressed="false">اقلب كارت ياسمين</button>
      </li>
      <li class="member sherif">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-sherif">
          <div class="inner">
            <div class="face front">
              <img src="images/sherif.svg" alt="" width="240" height="260">
              <h2>عم شريف</h2>
              <p>رسوم متحركة</p>
            </div>
            <div class="face back">
              <p>٣٠ سنة رسم بإيده على ورق شفاف. دلوقتي بيرسم حركة المواقع بنفس القواعد.</p>
              <p class="tools">على مكتبه: صندوق إضاءة، وورق شفاف، وساعة إيقاف.</p>
              <a href="#sherif">شغل عم شريف</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-sherif" aria-pressed="false">اقلب كارت عم شريف</button>
      </li>
    </ul>
  </section>

  <section class="work-area" id="work" aria-labelledby="w">
    <div class="wrap">
      <h2 id="w">آخر أربع حاجات سلّمناها</h2>
      <ul class="works">
        <li id="mona">
          <img src="images/work-bakery.svg" alt="" width="320" height="200">
          <div>
            <h3>مخبز الفرن الكبير</h3>
            <p>هوية ولافتة ومنيو، وكلهم طالعين من شكل باب الفرن.</p>
            <p class="by">منى سامي<span>هوية، ٦ أسابيع</span></p>
          </div>
        </li>
        <li id="karim">
          <img src="images/work-trips.svg" alt="" width="320" height="200">
          <div>
            <h3>موقع رحلات المركب</h3>
            <p>صفحة حجز بتفتح في أقل من ثانية على موبايل قديم.</p>
            <p class="by">كريم عادل<span>موقع، ٤ أسابيع</span></p>
          </div>
        </li>
        <li id="yasmin">
          <img src="images/work-chat.svg" alt="" width="320" height="200">
          <div>
            <h3>كلام تطبيق توصيل</h3>
            <p>١٢٠ رسالة اتكتبوا من أول وجديد، والشكاوى قلّت للنص.</p>
            <p class="by">ياسمين فؤاد<span>كتابة، ٣ أسابيع</span></p>
          </div>
        </li>
        <li id="sherif">
          <img src="images/work-ball.svg" alt="" width="320" height="200">
          <div>
            <h3>كورة بتنط صح</h3>
            <p>دليل حركة لفريق كامل: كل نطّة ليها وزن ووقت.</p>
            <p class="by">عم شريف<span>حركة، أسبوعين</span></p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="hello" id="hello" aria-labelledby="h">
    <div class="wrap">
      <h2 id="h">عندك موقع ضلمة؟</h2>
      <p>ابعتلنا اللينك، وهنرد في يومين بتلات حاجات نبدأ بيهم.</p>
      <a class="btn" href="mailto:hello@example.com">ابعت اللينك</a>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«ورشة ضي» ورشة متخيلة للتمرين.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: colours, places and the light of the workshop. Nothing here moves. Don't edit it: the turning is yours, in flip.css.
   Before you write flip.css the two faces of each card lie one under the other, so nothing is lost */
*, *::before, *::after { box-sizing: border-box; }
:root { --dark: #241c1a; --wood: #3a2c27; --cream: #fff4e4; --light: #ffd98a; --red: #e4572e; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.6; color: var(--dark); background: var(--dark); }
h1, h2, h3, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
.wrap { width: min(72rem, 100% - 2rem); margin-inline: auto; }
:focus-visible { outline: 3px solid var(--light); outline-offset: 3px; border-radius: 4px; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; min-height: 4rem; color: var(--cream); }
.top a { color: inherit; text-decoration: none; }
.brand { display: flex; align-items: center; gap: 0.5rem; font-size: 1.3rem; font-weight: 800; }
.top nav a { display: inline-block; padding: 0.6rem 0.8rem; }
.top nav a:hover, .top nav [aria-current] { color: var(--light); text-decoration: underline; text-underline-offset: 0.4em; }

.title { display: grid; grid-template-columns: auto 1fr; align-items: baseline; gap: 0 1.5rem; padding-block: 0.25rem 1rem; color: var(--cream); }
.title h1 { font-size: clamp(1.8rem, 1.2rem + 2.4vw, 2.8rem); line-height: 1.3; }
.title p { font-size: 1.1rem; color: #e6d3c3; }

/* a rail across the page, a lamp on it over every card, and its light on the wall */
.team-area { background: linear-gradient(#5a463d, #5a463d) 0 5.1rem / 100% 6px no-repeat, linear-gradient(var(--dark) 85%, #1a1412 85%); }
.team { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; padding-block: 0 1.5rem; }
.member { position: relative; isolation: isolate; display: grid; justify-items: center; align-content: start; }
.member::before { content: ""; position: absolute; z-index: -1; inset: 5.4rem -0.5rem 0; background: linear-gradient(#ffd98a66, #ffd98a12); clip-path: polygon(calc(50% - 34px) 0, calc(50% + 34px) 0, 100% 100%, 0 100%); }
.lamp { width: 96px; margin-block-end: 0.75rem; }
.card { width: 100%; max-width: 16.5rem; }
.inner { height: 100%; }
.face { overflow: hidden; border-radius: 1.1rem; }
.front { display: grid; grid-template-rows: minmax(0, 1fr) auto auto; background: var(--tone); color: #fff; }
.front img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; }
.front h2 { padding: 0.55rem 1rem 0; font-size: 1.3rem; line-height: 1.4; }
.front p { padding: 0 1rem 0.7rem; }
.back { display: grid; align-content: space-between; gap: 1rem; padding: 1.4rem 1.25rem; background: var(--light); font-size: 1.15rem; }
.back .tools { padding-block-start: 0.7rem; border-block-start: 2px dashed #b9832a; font-size: 1rem; }
.back a { justify-self: start; padding: 0.5rem 1rem; border-radius: 0.6rem; background: var(--tone); color: #fff; font-weight: 700; }
.back a:hover { background: var(--dark); }
.back a:focus-visible { outline-color: var(--dark); }
.mona { --tone: #a5341a; }
.karim { --tone: #152a78; }
.yasmin { --tone: #0c4a33; }
.sherif { --tone: #7d2750; }

.flip-btn { margin-block-start: 1rem; padding: 0.55rem 1.2rem; border: 2px solid var(--light); border-radius: 0.6rem; background: transparent; color: var(--light); font: inherit; font-weight: 700; cursor: pointer; }
.flip-btn:hover, .flip-btn[aria-pressed="true"] { background: var(--light); color: var(--dark); }

.work-area { padding-block: 3rem; background: var(--cream); }
.work-area h2 { margin-block-end: 1.5rem; font-size: 1.7rem; }
.works { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
.works li { display: grid; grid-template-columns: 11rem 1fr; border-radius: 1rem; background: #fff; overflow: hidden; scroll-margin-block-start: 1.5rem; }
.works li:target { outline: 4px solid var(--red); }
.works img { width: 100%; height: 100%; object-fit: cover; }
.works li > div { display: grid; align-content: center; gap: 0.3rem; padding: 1.1rem 1.25rem; }
.works h3 { font-size: 1.15rem; }
.works p { color: #5c4a42; }
.works .by { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 1rem; margin-block-start: 0.4rem; padding-block-start: 0.5rem; border-block-start: 2px dotted #e2cdb6; color: var(--dark); font-size: 0.95rem; }

.hello { background: var(--red); color: #1d0b05; }
.hello .wrap { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.25rem 2rem; padding-block: 2.25rem; }
.hello h2 { font-size: 1.8rem; }
.hello p { font-size: 1.1rem; }
.btn { grid-column: 2; grid-row: 1 / span 2; padding: 0.8rem 1.8rem; border-radius: 0.7rem; background: var(--dark); color: #fff; font-size: 1.1rem; font-weight: 700; text-decoration: none; }
.btn:hover { background: #000; }
.foot { padding-block: 1.25rem; color: #e6d3c3; font-size: 0.95rem; }

@media (max-width: 62rem) {
  .title { grid-template-columns: 1fr; }
  .team-area { background: linear-gradient(var(--dark) 85%, #1a1412 85%); }
  .team { grid-template-columns: repeat(2, 1fr); row-gap: 2rem; }
  .works { grid-template-columns: 1fr; }
}
@media (max-width: 34rem) {
  .team { grid-template-columns: 1fr; }
  .works li { grid-template-columns: 1fr; }
  .works img { height: 9rem; }
  .hello .wrap { grid-template-columns: 1fr; }
  .btn { grid-column: 1; grid-row: auto; justify-self: start; margin-block-start: 0.75rem; }
}
~~~

~~~svg images/mona.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260"><defs><clipPath id="r"><path d="M124 0h116v260H124c8-40 2-60 0-90 6-40-4-90 0-170z"/></clipPath><clipPath id="j"><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z"/></clipPath></defs><path fill="#a5341a" d="M0 0h240v260H0z"/><path fill="#e4572e" d="M70 0h60l110 200v60H0V210z"/><path d="M120 30c44 0 58 34 58 74 0 34 8 52 2 82-20 12-34 8-34 8H94s-14 4-34-8c-6-30 2-48 2-82 0-40 14-74 58-74z" fill="#3a1410"/><path fill="#f0b98d" d="M104 150h32v44h-32z"/><path fill="#c97f56" d="M104 164c10 10 22 12 32 6v30h-32z"/><path fill="#ffe2a6" d="M24 260c2-44 30-62 78-70 8 14 28 14 36 0 48 8 76 26 78 70z"/><path fill="#e0a94e" d="M124 201c6-1 11-4 14-11 48 8 76 26 78 70h-88z"/><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z" fill="#f0b98d"/><g clip-path="url(#j)"><path fill="#c97f56" d="M126 40h40v140h-44c10-22 6-34 4-46l6-4c0-10-6-16-6-30z"/></g><ellipse cx="83" cy="112" rx="7" ry="11" fill="#f0b98d"/><ellipse cx="157" cy="112" rx="7" ry="11" fill="#c97f56"/><g fill="#1c1210"><ellipse cx="104" cy="108" rx="4" ry="5"/><ellipse cx="137" cy="108" rx="4" ry="5"/></g><path d="M96 97c4-4 11-4 15-1M130 96c4-3 11-3 15 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#3a1410" stroke-width="4"/><path d="M121 110l-4 14 6 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#a9623c" stroke-width="3"/><g fill="#e4572e"><circle cx="82" cy="130" r="5"/><circle cx="158" cy="130" r="5"/></g><path d="M106 138c8 9 20 9 28 0-8-3-20-3-28 0z" fill="#fff4e4"/><path d="M104 137c9 3 23 3 32 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#7a1f12" stroke-width="3"/><path d="M80 104c-4-34 14-56 42-56 26 0 42 20 38 56-4-20-14-30-26-34-16 12-38 14-48 16-4 4-6 10-6 18z" fill="#3a1410"/><path d="M92 66c10-10 24-13 36-10" fill="none" stroke="#6b2a1f" stroke-width="5" stroke-linecap="round"/><g transform="translate(182 196) rotate(24)"><path fill="#ffd98a" d="M-7-62H7V40H-7z"/><path fill="#d9a43f" d="M1-62h6V40H1z"/><path fill="#f0b98d" d="M-7-62L0-82l7 20z"/><path fill="#1c1210" d="M-2.500-75L0-82l2.500 7z"/><path fill="#fff4e4" d="M-7 30H7v10H-7z"/></g><path d="M160 222c8-16 30-18 40-8 8 10 4 28-8 46h-34c-4-14-4-26 2-38z" fill="#f0b98d"/><path d="M168 226l28-6M168 238l28-4" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#c97f56" stroke-width="4"/></svg>
~~~

~~~svg images/karim.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260"><defs><clipPath id="r"><path d="M124 0h116v260H124c8-40 2-60 0-90 6-40-4-90 0-170z"/></clipPath><clipPath id="j"><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z"/></clipPath></defs><path fill="#152a78" d="M0 0h240v260H0z"/><path fill="#2f5bd3" d="M70 0h60l110 200v60H0V210z"/><path d="M78 86c-6-36 18-58 44-56 30 0 48 20 42 58l-4 18H82z" fill="#0b0d18"/><path fill="#c98a5b" d="M104 150h32v44h-32z"/><path fill="#94592f" d="M104 164c10 10 22 12 32 6v30h-32z"/><path fill="#10183d" d="M24 260c2-44 30-62 78-70 8 14 28 14 36 0 48 8 76 26 78 70z"/><path fill="#080c22" d="M124 201c6-1 11-4 14-11 48 8 76 26 78 70h-88z"/><path d="M100 188c6 18 34 18 40 0l8 4c-6 24-50 24-56 0z" fill="#ffd98a"/><path d="M124 205c10-2 14-8 16-17l8 4c-2 12-12 18-24 18z" fill="#d9a43f"/><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z" fill="#c98a5b"/><g clip-path="url(#j)"><path fill="#94592f" d="M126 40h40v140h-44c10-22 6-34 4-46l6-4c0-10-6-16-6-30z"/></g><ellipse cx="83" cy="112" rx="7" ry="11" fill="#c98a5b"/><ellipse cx="157" cy="112" rx="7" ry="11" fill="#94592f"/><g fill="#1c1210"><ellipse cx="104" cy="108" rx="4" ry="5"/><ellipse cx="137" cy="108" rx="4" ry="5"/></g><path d="M95 95c5-3 12-3 16 0M130 95c4-3 11-3 16 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#0b0d18" stroke-width="5"/><path d="M121 110l-5 15 8 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#8a4d28" stroke-width="3"/><g fill="none" stroke="#ffd98a" stroke-width="3.500"><rect x="89" y="97" width="28" height="22" rx="7"/><rect x="123" y="97" width="28" height="22" rx="7"/><path d="M117 106h6"/></g><path d="M106 141c9 5 19 5 28-1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5b2a16" stroke-width="4"/><path d="M82 98c-4-26 10-48 40-48 28 0 40 20 36 48-4-12-8-18-10-26-20 6-44 4-56-2-6 8-8 16-10 28z" fill="#0b0d18"/><g fill="#0b0d18"><circle cx="92" cy="52" r="12"/><circle cx="108" cy="42" r="13"/><circle cx="126" cy="40" r="13"/><circle cx="144" cy="46" r="12"/><circle cx="154" cy="60" r="10"/></g><path d="M84 120c0 32 14 50 36 50s36-18 36-50c-4 14-10 18-20 14-8-4-24-4-32 0-10 4-16 0-20-14zm24 20c6-4 18-4 24 0 0 10-24 10-24 0z" fill="#0b0d18" opacity=".92"/><g transform="translate(178 214)"><rect x="-34" y="-24" width="68" height="48" rx="7" fill="#ffd98a"/><rect x="-34" y="-24" width="68" height="11" rx="5" fill="#e4572e"/><path d="M-12-2l-10 9 10 9M12-2l10 9-10 9M4-5l-8 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#152a78" stroke-width="5"/></g></svg>
~~~

~~~svg images/yasmin.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260"><defs><clipPath id="r"><path d="M124 0h116v260H124c8-40 2-60 0-90 6-40-4-90 0-170z"/></clipPath><clipPath id="j"><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z"/></clipPath></defs><path fill="#0c4a33" d="M0 0h240v260H0z"/><path fill="#1f8a5b" d="M70 0h60l110 200v60H0V210z"/><path d="M120 28c40 0 56 30 54 72-2 30 6 60 10 84-30 26-98 26-128 0 4-24 12-54 10-84-2-42 14-72 54-72z" fill="#ffd98a"/><path d="M122 28c40 2 54 32 52 72-2 30 6 60 10 84-14 12-36 18-62 19z" fill="#d9a43f"/><path fill="#e7a67a" d="M104 150h32v44h-32z"/><path fill="#b87148" d="M104 164c10 10 22 12 32 6v30h-32z"/><path fill="#0a2e22" d="M24 260c2-44 30-62 78-70 8 14 28 14 36 0 48 8 76 26 78 70z"/><path fill="#051a13" d="M124 201c6-1 11-4 14-11 48 8 76 26 78 70h-88z"/><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z" fill="#e7a67a"/><g clip-path="url(#j)"><path fill="#b87148" d="M126 40h40v140h-44c10-22 6-34 4-46l6-4c0-10-6-16-6-30z"/></g><g fill="#1c1210"><ellipse cx="104" cy="108" rx="4" ry="5"/><ellipse cx="137" cy="108" rx="4" ry="5"/></g><path d="M95 96c5-4 11-4 16-1M130 95c5-3 11-3 16 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#3a1f12" stroke-width="4"/><path d="M121 110l-4 14 6 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#a05a34" stroke-width="3"/><path d="M107 139c8 6 18 6 26 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#8a2c1c" stroke-width="4.500"/><path d="M80 110c-6-40 14-62 40-62s46 22 40 62c0-24-14-40-40-40s-40 16-40 40z" fill="#ffd98a"/><path d="M122 48c26 0 44 22 38 62 0-24-14-40-38-40z" fill="#d9a43f"/><path d="M80 106c0 40 14 68 40 68s40-28 40-68c14 46 4 84-40 88-44-4-54-42-40-88z" fill="#ffd98a"/><path d="M124 174c24-2 36-30 36-68 14 46 4 82-34 88z" fill="#d9a43f"/><path d="M88 176c14 14 46 18 66 4M84 190c20 14 54 16 76 2" fill="none" stroke="#b9832a" stroke-width="3" stroke-linecap="round"/><g transform="translate(66 206) rotate(-8)"><path fill="#fff4e4" d="M-38-30h76v44H0l-16 16 2-16h-24z"/><path d="M-26-16h50M-26-3h32" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#1f8a5b" stroke-width="6"/></g></svg>
~~~

~~~svg images/sherif.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 260"><defs><clipPath id="r"><path d="M124 0h116v260H124c8-40 2-60 0-90 6-40-4-90 0-170z"/></clipPath><clipPath id="j"><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z"/></clipPath></defs><path fill="#7d2750" d="M0 0h240v260H0z"/><path fill="#e07a9f" d="M70 0h60l110 200v60H0V210z"/><path d="M76 96c-6-44 18-62 46-62 30 0 48 20 42 62l-6 14H82z" fill="#e9e2dc"/><path fill="#dfa074" d="M104 150h32v44h-32z"/><path fill="#a86a40" d="M104 164c10 10 22 12 32 6v30h-32z"/><path fill="#fff4e4" d="M24 260c2-44 30-62 78-70 8 14 28 14 36 0 48 8 76 26 78 70z"/><path fill="#e6c9a8" d="M124 201c6-1 11-4 14-11 48 8 76 26 78 70h-88z"/><path d="M58 206c4 20 6 34 6 54h16c0-22-2-42-8-58zM182 206c-4 20-6 34-6 54h-16c0-22 2-42 8-58z" fill="#7d2750"/><path d="M84 96c0 40 12 72 36 72s36-32 36-72c0-28-14-44-36-44s-36 16-36 44z" fill="#dfa074"/><g clip-path="url(#j)"><path fill="#a86a40" d="M126 40h40v140h-44c10-22 6-34 4-46l6-4c0-10-6-16-6-30z"/></g><ellipse cx="83" cy="112" rx="7" ry="11" fill="#dfa074"/><ellipse cx="157" cy="112" rx="7" ry="11" fill="#a86a40"/><g fill="#1c1210"><ellipse cx="104" cy="108" rx="4" ry="5"/><ellipse cx="137" cy="108" rx="4" ry="5"/></g><path d="M94 95c5-4 12-4 17 0M130 95c5-4 12-4 17 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff8f0" stroke-width="5.500"/><path d="M121 108l-5 17 8 1" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#9a5a34" stroke-width="3"/><path d="M108 144c8 4 16 4 24 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#6b2a16" stroke-width="4"/><path d="M80 100c-6-32 12-54 42-54 32 0 44 22 38 54-2-12-6-20-12-26-22 2-40-4-50-12-8 10-14 22-18 38z" fill="#fff8f0"/><path d="M124 46c30 0 42 24 36 54-2-12-6-20-12-26l-18-1z" fill="#d8cbc0"/><path d="M96 137c4-9 14-11 24-6 10-5 20-3 24 6-8 5-16 5-24 1-8 4-16 4-24-1z" fill="#fff8f0"/><path d="M121 131c10-4 19-3 23 6-8 5-15 5-23 1z" fill="#d8cbc0"/><g transform="translate(60 214)"><rect x="-36" y="-26" width="72" height="52" rx="5" fill="#2a1a22"/><g fill="#fff4e4"><path d="M-31-21h8v7h-8zM-18-21h8v7h-8zM-4-21h8v7h-8zM10-21h8v7h-8zM23-21h8v7h-8zM-31 14h8v7h-8zM-18 14h8v7h-8zM-4 14h8v7h-8zM10 14h8v7h-8zM23 14h8v7h-8z"/></g><path fill="#ffd98a" d="M-31-10h62v20h-62z"/><circle cx="-20" cy="3" r="5" fill="#7d2750"/><circle cx="-1" cy="-4" r="5" fill="#7d2750"/><circle cx="19" cy="3" r="5" fill="#7d2750"/></g></svg>
~~~

~~~svg images/lamp.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130"><path d="M60 0v62" stroke="#8a7868" stroke-width="4"/><path d="M50 60h20v12H50z" fill="#ffd98a"/><path d="M60 68c30 0 46 22 48 44H12c2-22 18-44 48-44z" fill="#e4572e"/><path d="M62 68c30 0 44 22 46 44H74c0-20-4-36-12-44z" fill="#b53c1b"/><path d="M26 104c4-14 12-22 20-26" fill="none" stroke="#ff9a7a" stroke-width="5" stroke-linecap="round"/><path d="M40 112h40a20 14 0 0 1-40 0z" fill="#fff4c9"/></svg>
~~~

~~~svg images/work-bakery.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#f7c98b" d="M0 0h320v200H0z"/><path fill="#e4572e" d="M0 150h320v50H0z"/><path fill="#b53c1b" d="M0 150h320v8H0z"/><path d="M52 150V92c0-34 24-52 58-52s58 18 58 52v58z" fill="#fff4e4"/><path d="M66 150V94c0-26 18-40 44-40s44 14 44 40v56z" fill="#7a2b16"/><path d="M78 150c0-24 12-38 32-38s32 14 32 38z" fill="#ffb03a"/><path d="M92 150c0-14 6-24 18-24s18 10 18 24z" fill="#fff4c9"/><g fill="#c97a35"><ellipse cx="216" cy="132" rx="34" ry="18"/><ellipse cx="262" cy="136" rx="30" ry="15"/><ellipse cx="238" cy="112" rx="32" ry="17"/></g><path d="M196 128l10 8M210 122l10 10M224 104l10 9M240 101l9 10M250 130l8 8M264 127l8 9" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff0d4" stroke-width="4"/></svg>
~~~

~~~svg images/work-trips.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#bcd0ff" d="M0 0h320v200H0z"/><rect x="36" y="26" width="248" height="150" rx="10" fill="#fff"/><path d="M36 48V36a10 10 0 0 1 10-10h228a10 10 0 0 1 10 10v12z" fill="#152a78"/><g fill="#ffd98a"><circle cx="50" cy="37" r="4"/><circle cx="63" cy="37" r="4"/><circle cx="76" cy="37" r="4"/></g><path fill="#2f5bd3" d="M52 62h120v100H52z"/><path fill="#152a78" d="M52 138h120v24H52z"/><path d="M74 134h64l-10 16H84z" fill="#e4572e"/><path d="M104 74v58H78c2-24 12-46 26-58z" fill="#fff4e4"/><path d="M109 84v48h24c-2-20-10-38-24-48z" fill="#ffd98a"/><circle cx="154" cy="80" r="9" fill="#ffd98a"/><path d="M60 156h20M94 158h26M136 156h24" fill="none" stroke="#bcd0ff" stroke-width="3" stroke-linecap="round"/><g fill="#152a78"><path d="M188 66h80v10h-80zM188 84h56v7h-56z"/></g><path d="M188 102h80v7h-80zM188 116h70v7h-70z" fill="#bcd0ff"/><path fill="#e4572e" d="M188 138h46v20h-46z"/></svg>
~~~

~~~svg images/work-chat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#bfe6d2" d="M0 0h320v200H0z"/><g transform="translate(160 100)"><rect x="-58" y="-92" width="116" height="200" rx="16" fill="#0a2e22"/><rect x="-50" y="-76" width="100" height="180" rx="6" fill="#fff"/><path d="M-40-62h54v26h-54z" fill="#e3f3ea"/><path d="M-14-28h54v34h-54z" fill="#1f8a5b"/><path d="M-40 14h64v26h-64z" fill="#e3f3ea"/><path d="M-32-52h36M-32-44h22M-32 24h44M-32 32h26" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#0c4a33" stroke-width="4"/><path d="M-6-18h38M-6-8h38M-6 0h20" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff" stroke-width="4"/><path d="M-40 52h80v22h-80z" fill="#ffd98a"/></g><g fill="#0c4a33"><path d="M44 60h46v28H66l-10 10v-10H44z"/><path d="M230 112h46v28h-12v10l-10-10h-24z"/></g><path d="M54 74h26M240 126h26" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#bfe6d2" stroke-width="5"/></svg>
~~~

~~~svg images/work-ball.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#f6c9d6" d="M0 0h320v200H0z"/><path fill="#7d2750" d="M0 160h320v40H0z"/><g transform="translate(44 132)" opacity="0.35"><circle r="20" fill="#e4572e"/><path d="M-20 0a20 20 0 0 0 40 0z" fill="#b53c1b"/><circle cx="-7" cy="-7" r="5" fill="#ffc9b5"/></g><g transform="translate(102 86)" opacity="0.55"><circle r="20" fill="#e4572e"/><path d="M-20 0a20 20 0 0 0 40 0z" fill="#b53c1b"/><circle cx="-7" cy="-7" r="5" fill="#ffc9b5"/></g><g transform="translate(160 62)" opacity="1"><circle r="20" fill="#e4572e"/><path d="M-20 0a20 20 0 0 0 40 0z" fill="#b53c1b"/><circle cx="-7" cy="-7" r="5" fill="#ffc9b5"/></g><g transform="translate(218 86)" opacity="0.55"><circle r="20" fill="#e4572e"/><path d="M-20 0a20 20 0 0 0 40 0z" fill="#b53c1b"/><circle cx="-7" cy="-7" r="5" fill="#ffc9b5"/></g><g transform="translate(276 132)" opacity="0.35"><circle r="20" fill="#e4572e"/><path d="M-20 0a20 20 0 0 0 40 0z" fill="#b53c1b"/><circle cx="-7" cy="-7" r="5" fill="#ffc9b5"/></g><path d="M44 132C80 40 240 40 276 132" fill="none" stroke="#7d2750" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><g fill="#fff4e4"><path d="M20 172h20v16H20zM56 172h20v16H56zM92 172h20v16H92zM128 172h20v16h-20zM164 172h20v16h-20zM200 172h20v16h-20zM236 172h20v16h-20zM272 172h20v16h-20z"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 4v10" stroke="#ffd98a" stroke-width="3"/><path d="M24 12c10 0 16 7 17 16H7c1-9 7-16 17-16z" fill="#ffd98a"/><path d="M16 28h16a8 7 0 0 1-16 0z" fill="#fff4e4"/><path d="M24 39v5M12 36l-4 5M36 36l4 5" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[flip-card.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd flip-card
mkdir js
ni css/flip.css, js/flip.js
code .
~~~

~~~bash
cd flip-card
mkdir js
touch css/flip.css js/flip.js
code .
~~~

**٣. افتح [[index.html]].** كل كارت طويل: الصورة، وتحتها النبذة الصفرا. دي الصفحة لو الحركة وقعت، ولسه كل كلمة مقرية.

**٤. اكتب بالترتيب ده، واحفظ بعد كل سطر:** حط الوشين فوق بعض ([[position: absolute]])، وبعدها لف الضهر، وبعدها [[backface-visibility]]، وفي الآخر اللي بيقلب الكارت. كده لو حاجة طلعت غلط تعرف أنهي سطر.

**٥. جرّب التلات طرق لوحدهم:** الماوس، و Tab، والزرار. ومن DevTools › Rendering شغّل [[prefers-reduced-motion: reduce]] وجرّبهم تاني.`,
          done: R`بيتقلب بالماوس وبالكيبورد وبالزرار، والضهر مش باين معكوس في أي لحظة. ومع reduced motion الوشين بيتبدّلوا بـ crossfade بدل اللفة. والكلام اللي ورا بيتقري لقارئ الشاشة. ولو شيلت سطر [[flip.css]] من الـ HTML، الوشين يبانوا تحت بعض ومفيش كلمة ضاعت.`,
          sol: R`~~~css css/flip.css
/* 1. the stage: perspective on the parent decides how deep the turn looks. The faces are about to leave the flow, so the height comes from here */
.card { aspect-ratio: 3 / 4; perspective: 1000px; }

/* 2. the thing that turns: its children keep their own 3D place (preserve-3d) */
.inner { position: relative; transform-style: preserve-3d; transition: transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1); }

/* 3. two faces in the same spot; each one is invisible from behind */
.face { position: absolute; inset: 0; -webkit-backface-visibility: hidden; backface-visibility: hidden; }
.back { transform: rotateY(180deg); }   /* already turned, so it faces you when the card turns */

/* 4. what turns it: the mouse (only where there is a real hover), focus inside, or the button */
@media (hover: hover) { .card:hover .inner { transform: rotateY(180deg); } }
.card:focus-within .inner, .card.is-flipped .inner { transform: rotateY(180deg); }

/* 5. reduced motion: no turn; the faces cross-fade in place */
@media (prefers-reduced-motion: reduce) {
  .inner, .card:hover .inner, .card:focus-within .inner, .card.is-flipped .inner { transform: none; transition: none; }
  .face { transition: opacity 0.3s; }
  .back { transform: none; opacity: 0; }
  .card:hover .back, .card:focus-within .back, .card.is-flipped .back { opacity: 1; }
  .card:hover .front, .card:focus-within .front, .card.is-flipped .front { opacity: 0; }
}
~~~

~~~js js/flip.js
// the button sits under the card (not inside it): inside, its own focus would flip the card through :focus-within
document.querySelectorAll(".flip-btn").forEach(btn => {
  const card = document.getElementById(btn.getAttribute("aria-controls"));
  btn.addEventListener("click", () => {
    const flipped = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", String(flipped));
    card.classList.toggle("is-flipped", flipped);
  });
});
~~~

~~~view 760 820 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فريق «ورشة ضي»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/flip.css">
<script src="js/flip.js" defer></script>
</head>
<body>
<header class="top wrap">
  <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">ورشة ضي</a>
  <nav aria-label="الموقع">
    <a href="#team" aria-current="true">الفريق</a>
    <a href="#work">الشغل</a>
    <a href="#hello">كلّمنا</a>
  </nav>
</header>

<main>
  <section class="team-area" id="team" aria-labelledby="t">
    <div class="wrap title">
      <h1 id="t">فريق «ورشة ضي»</h1>
      <p>أربع ناس بيعملوا مواقع. اقلب الكارت تعرف كل واحد بيشتغل إزاي.</p>
    </div>
    <ul class="wrap team">
      <li class="member mona">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-mona">
          <div class="inner">
            <div class="face front">
              <img src="images/mona.svg" alt="" width="240" height="260">
              <h2>منى سامي</h2>
              <p>مصممة واجهات</p>
            </div>
            <div class="face back">
              <p>بتصمم من ورق وقلم الأول، وبعدين Figma. بتحب الخطوط العربي والألوان الهادية.</p>
              <p class="tools">على مكتبها: قلم رصاص، ومسطرة، و Figma.</p>
              <a href="#mona">شغل منى</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-mona" aria-pressed="false">اقلب كارت منى</button>
      </li>
      <li class="member karim">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-karim">
          <div class="inner">
            <div class="face front">
              <img src="images/karim.svg" alt="" width="240" height="260">
              <h2>كريم عادل</h2>
              <p>مطوّر front-end</p>
            </div>
            <div class="face back">
              <p>بيكتب CSS قبل الـ JavaScript، وبيقيس كل حاجة في DevTools قبل ما يقول «سريع».</p>
              <p class="tools">على مكتبه: VS Code، و Chrome، وقهوة تالتة.</p>
              <a href="#karim">شغل كريم</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-karim" aria-pressed="false">اقلب كارت كريم</button>
      </li>
      <li class="member yasmin">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-yasmin">
          <div class="inner">
            <div class="face front">
              <img src="images/yasmin.svg" alt="" width="240" height="260">
              <h2>ياسمين فؤاد</h2>
              <p>كاتبة محتوى</p>
            </div>
            <div class="face back">
              <p>بتكتب الزراير ورسايل الغلط بالعامية، وبتجرّبها على ناس حقيقيين.</p>
              <p class="tools">على مكتبها: كراسة رسايل، وتليفون للتجربة.</p>
              <a href="#yasmin">شغل ياسمين</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-yasmin" aria-pressed="false">اقلب كارت ياسمين</button>
      </li>
      <li class="member sherif">
        <img class="lamp" src="images/lamp.svg" alt="" width="120" height="130">
        <article class="card" id="card-sherif">
          <div class="inner">
            <div class="face front">
              <img src="images/sherif.svg" alt="" width="240" height="260">
              <h2>عم شريف</h2>
              <p>رسوم متحركة</p>
            </div>
            <div class="face back">
              <p>٣٠ سنة رسم بإيده على ورق شفاف. دلوقتي بيرسم حركة المواقع بنفس القواعد.</p>
              <p class="tools">على مكتبه: صندوق إضاءة، وورق شفاف، وساعة إيقاف.</p>
              <a href="#sherif">شغل عم شريف</a>
            </div>
          </div>
        </article>
        <button type="button" class="flip-btn" aria-controls="card-sherif" aria-pressed="false">اقلب كارت عم شريف</button>
      </li>
    </ul>
  </section>

  <section class="work-area" id="work" aria-labelledby="w">
    <div class="wrap">
      <h2 id="w">آخر أربع حاجات سلّمناها</h2>
      <ul class="works">
        <li id="mona">
          <img src="images/work-bakery.svg" alt="" width="320" height="200">
          <div>
            <h3>مخبز الفرن الكبير</h3>
            <p>هوية ولافتة ومنيو، وكلهم طالعين من شكل باب الفرن.</p>
            <p class="by">منى سامي<span>هوية، ٦ أسابيع</span></p>
          </div>
        </li>
        <li id="karim">
          <img src="images/work-trips.svg" alt="" width="320" height="200">
          <div>
            <h3>موقع رحلات المركب</h3>
            <p>صفحة حجز بتفتح في أقل من ثانية على موبايل قديم.</p>
            <p class="by">كريم عادل<span>موقع، ٤ أسابيع</span></p>
          </div>
        </li>
        <li id="yasmin">
          <img src="images/work-chat.svg" alt="" width="320" height="200">
          <div>
            <h3>كلام تطبيق توصيل</h3>
            <p>١٢٠ رسالة اتكتبوا من أول وجديد، والشكاوى قلّت للنص.</p>
            <p class="by">ياسمين فؤاد<span>كتابة، ٣ أسابيع</span></p>
          </div>
        </li>
        <li id="sherif">
          <img src="images/work-ball.svg" alt="" width="320" height="200">
          <div>
            <h3>كورة بتنط صح</h3>
            <p>دليل حركة لفريق كامل: كل نطّة ليها وزن ووقت.</p>
            <p class="by">عم شريف<span>حركة، أسبوعين</span></p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="hello" id="hello" aria-labelledby="h">
    <div class="wrap">
      <h2 id="h">عندك موقع ضلمة؟</h2>
      <p>ابعتلنا اللينك، وهنرد في يومين بتلات حاجات نبدأ بيهم.</p>
      <a class="btn" href="mailto:hello@example.com">ابعت اللينك</a>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«ورشة ضي» ورشة متخيلة للتمرين.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** أربع كروت تحت أربع لمبات: منى، وكريم، وياسمين، وعم شريف. الماوس على الكارت بيلفه 3D في 0.6 ثانية، وضهره أصفر فيه النبذة وزرار «شغل منى»، ولو دوست عليه بتنزل لشغلها. وتحت كل كارت زرار «اقلب».

**الطبقات التلاتة:**

1. **[[.card]]** عليه [[perspective: 1000px]]: بيحدد العمق. رقم أصغر = لفة متطرفة أكتر.
2. **[[.inner]]** هو اللي بيلف، وعليه [[transform-style: preserve-3d]] عشان الوشين جواه يفضلوا في الـ 3D بتاعهم.
3. **[[.face]]** الاتنين في نفس المكان. الضهر [[rotateY(180deg)]] من الأول، فلما [[.inner]] يلف 180 الضهر يبقى قدامك.

**لو نسيت سطر، هتشوف إيه (اتجرّبوا واحد واحد):**

- **من غير [[backface-visibility: hidden]]:** الكروت الأربعة وهي واقفة بتوري الضهر الأصفر، والكلام معكوس زي المراية. الوشين في نفس المستوى، والمتصفح بيرسم اللي بعد في الـ DOM فوق. ونسخة [[-webkit-]] لـ Safari.
- **من غير [[transform-style: preserve-3d]]:** الكارت بيلف، بس اللي بيبان بعد اللفة هو الوش نفسه معكوس. الاتنين اتبططوا في سطح واحد.
- **من غير [[aspect-ratio]]:** الكارت ارتفاعه بقى 0. الوشين [[absolute]] فمفيش حد جواه بيدّيله ارتفاع.

**٣ طرق يتقلب بيها:**

- **الماوس:** [[:hover]] جوه [[@media (hover: hover)]] بس. على الموبايل اللمسة بتعمل hover «لازق» مبيتشالش.
- **الكيبورد:** مفيش حاجة تتداس في الوش، بس اللينك اللي في الضهر بياخد Tab، فـ [[:focus-within]] بيقلب الكارت واللينك يبان.
- **الزرار:** **تحت** الكارت مش جواه. لو جواه، الـ focus بتاعه يقلب الكارت بـ [[:focus-within]]، والضغطة تقلبه تاني، فتحس إنه مش شغال.

**reduced motion:** مفيش لف خالص ([[transform: none]])، والوشين فوق بعض بـ [[opacity]] في 0.3 ثانية (crossfade).

**قارئ الشاشة:** الوشين في الـ DOM عاديين، و [[backface-visibility]] مبيخبيش حاجة عن قارئ الشاشة، فالنبذة بتتقري بعد الاسم.

~~~text القياس من Chrome 159 (الـ transition واقف عند كل لحظة بـ getAnimations().currentTime)
زاوية الكارت:  0ms 0° | 100ms 79° | 112ms 90° | 150ms 117° | 300ms 166° | 450ms 178° | 600ms 180°
               اللفة بتعدّي النص في أول خُمس الوقت، والباقي نزول ناعم
Tab لحد «شغل منى»:              الكارت 180°
Tab كمان («اقلب كارت منى»):      الكارت رجع 0° (الـ focus خرج منه)
Enter على الزرار:               aria-pressed=true، والكارت 180°
الشجرة:
- article:
  - heading "منى سامي" [level=2]
  - paragraph: مصممة واجهات
  - paragraph: بتصمم من ورق وقلم الأول، وبعدين Figma. بتحب الخطوط العربي والألوان الهادية.
  - paragraph: "على مكتبها: قلم رصاص، ومسطرة، و Figma."
  - link "شغل منى"
reduce + Tab: الكارت 0°، واللي بيتحرك opacity ×2 بس، وفي الآخر الضهر 1 والوش 0
axe: 0 (عادي و reduce)   الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~` },
        { lvl: "متوسط",
          dir: "coffee-story",
          t: R`صفحة قصة لمحمصة بن متخيلة «حبّاية»`,
          site: 1,
          pic: "coffee-story",
          what: R`«حبّاية» محمصة بن (متخيلة)، وصفحتها بتحكي قصة: فرع شجرة في الـ hero، وشريط من أربع مشاهد من المزرعة للفنجان، وأرقام، وأنواع البن، وآراء على كروت معلّقة في خيط. الصفحة جاهزة وواقفة. حرّكها:
• [[css/motion.css]]: الـ hero بيظهر بـ CSS keyframes (مش JavaScript)، والفرع بينزل ويستقر. والأقسام اللي عليها [[data-reveal]] بتظهر بالتتابع بـ [[--i]]. و marquee الآراء بيقف مع hover و focus.
• [[js/story.js]]: الظهور مع الـ scroll بـ IntersectionObserver و [[unobserve]] بعد أول مرة، والعدّادات بتعد لحد القيمة بـ [[requestAnimationFrame]].
• الإخفاء بيحصل بس لو فيه كلاس [[js]] على html. السكربت الصغير اللي بيحطه موجود في الـ head، اقراه الأول.
بيجمع دروس الوحدة.`,
          tree: R`coffee-story/ | فولدر موقع المحمصة
  index.html | الصفحة كلها، وجواها رسمة الفرع وسطر الكلاس js. جاهزة | الفرع مكتوب جوه الـ HTML عشان يوصل مع أول رد من السيرفر، من غير طلب تاني
  css/ | ملفات الشكل، في ملفين
    page.css | الألوان والأماكن. جاهز، ومفيهوش حركة ولا حاجة مستخبية
    motion.css | كل الحركة. انت اللي بتعمله | أي إخفاء بيستنى حركة لازم يعيش جنب الحركة اللي بتظهره. لو كانوا في ملفين وواحد وقع، الكلام يضيع
  js/ | السكربت
    story.js | الظهور والعدّادات. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    farm.svg | المزرعة
    roast.svg | المحمصة
    rest.svg | أكياس بترتاح
    cup.svg | الفنجان
    bag-yirga.svg | كيس اليرقاتشيفي
    bag-santos.svg | كيس السانتوس
    bag-haraz.svg | كيس الحرازي
    logo.svg | حبّة الكرز`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/motion.css]] و [[js/story.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حبّاية: قصة البن من المزرعة للفنجان</title>
<link rel="icon" href="images/logo.svg">
<!-- before the CSS and before the first paint: "JavaScript is on", so hiding things for a reveal is safe -->
<script>document.documentElement.classList.add("js");</script>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/story.js" defer></script>
</head>
<body>
<header class="hero">
  <div class="wrap bar">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">حبّاية</a>
    <nav aria-label="الموقع">
      <a href="#journey">الرحلة</a>
      <a href="#beans">البن</a>
      <a href="#reviews">الآراء</a>
    </nav>
  </div>
  <div class="wrap hero-in">
    <div class="intro">
      <p class="eyebrow">محمصة حبّاية</p>
      <h1>كل فنجان ليه قصة بتبدأ من شجرة</h1>
      <p class="lead">بنحمّص كل أسبوع كميات صغيرة، وبنكتب على الكيس يوم التحميص.</p>
      <a class="btn" href="#beans">شوف أنواع البن</a>
    </div>
    <svg class="branch" viewBox="0 0 640 560" aria-hidden="true"><g transform="matrix(-1 0 0 1 640 0)"><g transform="translate(360 190) rotate(-60)"><path d="M0 0C67.5 -81 189 -75.6 270 0 189 75.6 67.5 81 0 0z" fill="#245438"/><path d="M0 0C67.5 81 189 75.6 270 0z" fill="#1b4330"/><path d="M16.2 0H248.4M67.5 0l32.4 -35.1M121.5 0l32.4 -37.8M175.5 0l27 -27M67.5 0l32.4 35.1M121.5 0l32.4 37.8M175.5 0l27 27" stroke="#a9cc8d" stroke-width="3.2" opacity=".7" fill="none"/></g><g transform="translate(220 300) rotate(205)"><path d="M0 0C62.5 -75 175 -70 250 0 175 70 62.5 75 0 0z" fill="#245438"/><path d="M0 0C62.5 75 175 70 250 0z" fill="#1b4330"/><path d="M15 0H230M62.5 0l30 -32.5M112.5 0l30 -35M162.5 0l25 -25M62.5 0l30 32.5M112.5 0l30 35M162.5 0l25 25" stroke="#a9cc8d" stroke-width="3" opacity=".7" fill="none"/></g><g transform="translate(470 120) rotate(10)"><path d="M0 0C47.5 -57 133 -53.2 190 0 133 53.2 47.5 57 0 0z" fill="#245438"/><path d="M0 0C47.5 57 133 53.2 190 0z" fill="#1b4330"/><path d="M11.4 0H174.8M47.5 0l22.8 -24.7M85.5 0l22.8 -26.6M123.5 0l19 -19M47.5 0l22.8 24.7M85.5 0l22.8 26.6M123.5 0l19 19" stroke="#a9cc8d" stroke-width="2.3" opacity=".7" fill="none"/></g><path d="M640 30C520 60 420 120 330 220S180 420 60 470" fill="none" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M640 24C520 54 420 114 330 214S180 414 60 464" fill="none" stroke="#8a5d38" stroke-width="5" stroke-linecap="round"/><g transform="translate(480 92) rotate(-125)"><path d="M0 0C62.5 -75 175 -70 250 0 175 70 62.5 75 0 0z" fill="#6fa35f"/><path d="M0 0C62.5 75 175 70 250 0z" fill="#2f6b47"/><path d="M15 0H230M62.5 0l30 -32.5M112.5 0l30 -35M162.5 0l25 -25M62.5 0l30 32.5M112.5 0l30 35M162.5 0l25 25" stroke="#a9cc8d" stroke-width="3" opacity=".7" fill="none"/></g><g transform="translate(300 240) rotate(-140)"><path d="M0 0C70 -84 196 -78.4 280 0 196 78.4 70 84 0 0z" fill="#6fa35f"/><path d="M0 0C70 84 196 78.4 280 0z" fill="#2f6b47"/><path d="M16.8 0H257.6M70 0l33.6 -36.4M126 0l33.6 -39.2M182 0l28 -28M70 0l33.6 36.4M126 0l33.6 39.2M182 0l28 28" stroke="#a9cc8d" stroke-width="3.4" opacity=".7" fill="none"/></g><g transform="translate(410 130) rotate(65)"><path d="M0 0C65 -78 182 -72.8 260 0 182 72.8 65 78 0 0z" fill="#6fa35f"/><path d="M0 0C65 78 182 72.8 260 0z" fill="#2f6b47"/><path d="M15.6 0H239.2M65 0l31.2 -33.8M117 0l31.2 -36.4M169 0l26 -26M65 0l31.2 33.8M117 0l31.2 36.4M169 0l26 26" stroke="#a9cc8d" stroke-width="3.1" opacity=".7" fill="none"/></g><g transform="translate(190 370) rotate(60)"><path d="M0 0C55 -66 154 -61.6 220 0 154 61.6 55 66 0 0z" fill="#6fa35f"/><path d="M0 0C55 66 154 61.6 220 0z" fill="#2f6b47"/><path d="M13.2 0H202.4M55 0l26.4 -28.6M99 0l26.4 -30.8M143 0l22 -22M55 0l26.4 28.6M99 0l26.4 30.8M143 0l22 22" stroke="#a9cc8d" stroke-width="2.6" opacity=".7" fill="none"/></g><g transform="translate(70 466) rotate(130)"><path d="M0 0C47.5 -57 133 -53.2 190 0 133 53.2 47.5 57 0 0z" fill="#6fa35f"/><path d="M0 0C47.5 57 133 53.2 190 0z" fill="#2f6b47"/><path d="M11.4 0H174.8M47.5 0l22.8 -24.7M85.5 0l22.8 -26.6M123.5 0l19 -19M47.5 0l22.8 24.7M85.5 0l22.8 26.6M123.5 0l19 19" stroke="#a9cc8d" stroke-width="2.3" opacity=".7" fill="none"/></g><g transform="translate(120 440) rotate(-150)"><path d="M0 0C52.5 -63 147 -58.8 210 0 147 58.8 52.5 63 0 0z" fill="#6fa35f"/><path d="M0 0C52.5 63 147 58.8 210 0z" fill="#2f6b47"/><path d="M12.6 0H193.2M52.5 0l25.2 -27.3M94.5 0l25.2 -29.4M136.5 0l21 -21M52.5 0l25.2 27.3M94.5 0l25.2 29.4M136.5 0l21 21" stroke="#a9cc8d" stroke-width="2.5" opacity=".7" fill="none"/></g><g transform="translate(395 150)"><circle r="30" fill="#c9252d"/><path d="M6 -30A30 30 0 0 1 6 30 39 39 0 0 0 6 -30z" fill="#8f1420"/><circle cx="-10.5" cy="-12" r="6" fill="#ffb3a6"/><circle cy="24.6" r="4.8" fill="#3a2016"/></g><g transform="translate(430 178)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(372 196)"><circle r="31" fill="#c9252d"/><path d="M6.2 -31A31 31 0 0 1 6.2 31 40.3 40.3 0 0 0 6.2 -31z" fill="#8f1420"/><circle cx="-10.8" cy="-12.4" r="6.2" fill="#ffb3a6"/><circle cy="25.4" r="5" fill="#3a2016"/></g><g transform="translate(412 214)"><circle r="26" fill="#c9252d"/><path d="M5.2 -26A26 26 0 0 1 5.2 26 33.8 33.8 0 0 0 5.2 -26z" fill="#8f1420"/><circle cx="-9.1" cy="-10.4" r="5.2" fill="#ffb3a6"/><circle cy="21.3" r="4.2" fill="#3a2016"/></g><g transform="translate(246 300)"><circle r="31" fill="#c9252d"/><path d="M6.2 -31A31 31 0 0 1 6.2 31 40.3 40.3 0 0 0 6.2 -31z" fill="#8f1420"/><circle cx="-10.8" cy="-12.4" r="6.2" fill="#ffb3a6"/><circle cy="25.4" r="5" fill="#3a2016"/></g><g transform="translate(284 322)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(228 346)"><circle r="29" fill="#c9252d"/><path d="M5.8 -29A29 29 0 0 1 5.8 29 37.7 37.7 0 0 0 5.8 -29z" fill="#8f1420"/><circle cx="-10.1" cy="-11.6" r="5.8" fill="#ffb3a6"/><circle cy="23.8" r="4.6" fill="#3a2016"/></g><g transform="translate(266 364)"><circle r="30" fill="#c9252d"/><path d="M6 -30A30 30 0 0 1 6 30 39 39 0 0 0 6 -30z" fill="#8f1420"/><circle cx="-10.5" cy="-12" r="6" fill="#ffb3a6"/><circle cy="24.6" r="4.8" fill="#3a2016"/></g><g transform="translate(222 300)"><circle r="22" fill="#e9a13b"/><path d="M4.4 -22A22 22 0 0 1 4.4 22 28.6 28.6 0 0 0 4.4 -22z" fill="#b9701d"/><circle cx="-7.7" cy="-8.8" r="4.4" fill="#ffb3a6"/><circle cy="18" r="3.5" fill="#3a2016"/></g><g transform="translate(138 424)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(170 446)"><circle r="24" fill="#c9252d"/><path d="M4.8 -24A24 24 0 0 1 4.8 24 31.2 31.2 0 0 0 4.8 -24z" fill="#8f1420"/><circle cx="-8.4" cy="-9.6" r="4.8" fill="#ffb3a6"/><circle cy="19.7" r="3.8" fill="#3a2016"/></g><g transform="translate(128 464)"><circle r="26" fill="#7fae4f"/><path d="M5.2 -26A26 26 0 0 1 5.2 26 33.8 33.8 0 0 0 5.2 -26z" fill="#557d33"/><circle cx="-9.1" cy="-10.4" r="5.2" fill="#ffb3a6"/><circle cy="21.3" r="4.2" fill="#3a2016"/></g><g transform="translate(454 140)"><circle r="21" fill="#e9a13b"/><path d="M4.2 -21A21 21 0 0 1 4.2 21 27.3 27.3 0 0 0 4.2 -21z" fill="#b9701d"/><circle cx="-7.3" cy="-8.4" r="4.2" fill="#ffb3a6"/><circle cy="17.2" r="3.4" fill="#3a2016"/></g></g></svg>
  </div>
</header>

<main>
  <section class="section" id="journey" aria-labelledby="journey-t">
    <div class="wrap">
      <h2 id="journey-t">من المزرعة للفنجان</h2>
      <ol class="steps">
        <li class="step" data-reveal style="--i: 0">
          <img src="images/farm.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">١</span>
          <h3>المزرعة</h3>
          <p>بنشتري من مزارع صغيرة في إثيوبيا والبرازيل واليمن، وبنعرف اسم كل مزرعة.</p>
        </li>
        <li class="step" data-reveal style="--i: 1">
          <img src="images/roast.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٢</span>
          <h3>التحميص</h3>
          <p>١٢ دقيقة في المحمصة، وكل دفعة ليها ورقة فيها الحرارة دقيقة بدقيقة.</p>
        </li>
        <li class="step" data-reveal style="--i: 2">
          <img src="images/rest.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٣</span>
          <h3>الراحة</h3>
          <p>البن بيرتاح ٣ أيام بعد التحميص عشان الطعم يستقر.</p>
        </li>
        <li class="step" data-reveal style="--i: 3">
          <img src="images/cup.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٤</span>
          <h3>الفنجان</h3>
          <p>بنطحن قدامك على حسب طريقتك: إسبريسو، أو فلتر، أو تركي.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="numbers" aria-labelledby="in-numbers">
    <div class="wrap">
      <h2 id="in-numbers">حبّاية بالأرقام</h2>
      <ul class="stats">
        <li><strong class="count" data-to="12">١٢</strong> <span>سنة تحميص</span></li>
        <li><strong class="count" data-to="38">٣٨</strong> <span>نوع بن جرّبناه</span></li>
        <li><strong class="count" data-to="4500">٤٬٥٠٠</strong> <span>كيس في الشهر</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="beans" aria-labelledby="beans-t">
    <div class="wrap">
      <h2 id="beans-t">أنواع البن</h2>
      <ul class="beans">
        <li class="bean" data-reveal style="--i: 0">
          <img src="images/bag-yirga.svg" alt="" width="170" height="240">
          <div>
            <h3>يرقاتشيفي</h3>
            <p class="origin">إثيوبي، تحميص فاتح</p>
            <p>ليمون وورد. حلو في الفلتر، ومن غير لبن.</p>
            <p class="price">٢٤٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
        <li class="bean" data-reveal style="--i: 1">
          <img src="images/bag-santos.svg" alt="" width="170" height="240">
          <div>
            <h3>سانتوس</h3>
            <p class="origin">برازيلي، تحميص متوسط</p>
            <p>شوكولاتة وبندق. اللي بيحب اللبن يبدأ بيه.</p>
            <p class="price">١٩٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
        <li class="bean" data-reveal style="--i: 2">
          <img src="images/bag-haraz.svg" alt="" width="170" height="240">
          <div>
            <h3>حرازي</h3>
            <p class="origin">يمني، تحميص غامق</p>
            <p>توابل وزبيب. للكنكة وللي بيشربها على مهله.</p>
            <p class="price">٢٨٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="reviews" id="reviews" aria-labelledby="reviews-t">
    <h2 id="reviews-t" class="wrap">قالوا إيه</h2>
    <div class="marquee">
      <div class="track">
        <ul class="group">
          <li><blockquote>«أول مرة أعرف إن البن ليه طعم فواكه.»</blockquote><p>سلمى، <a href="#beans">يرقاتشيفي</a></p></li>
          <li><blockquote>«التاريخ على الكيس فرق معايا جدًا.»</blockquote><p>حسن، <a href="#beans">سانتوس</a></p></li>
          <li><blockquote>«الطحن على حسب الكنكة بتاعتي، ممتاز.»</blockquote><p>نادية، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«الحرازي بقى قهوة الصبح الوحيدة.»</blockquote><p>عمر، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«بعتولي ورقة التحميص مع الكيس. حد بيعمل كده؟»</blockquote><p>ليلى، <a href="#beans">سانتوس</a></p></li>
        </ul>
        <!-- the second copy makes the loop seamless; inert = no Tab and no screen reader for it -->
        <ul class="group" aria-hidden="true" inert>
          <li><blockquote>«أول مرة أعرف إن البن ليه طعم فواكه.»</blockquote><p>سلمى، <a href="#beans">يرقاتشيفي</a></p></li>
          <li><blockquote>«التاريخ على الكيس فرق معايا جدًا.»</blockquote><p>حسن، <a href="#beans">سانتوس</a></p></li>
          <li><blockquote>«الطحن على حسب الكنكة بتاعتي، ممتاز.»</blockquote><p>نادية، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«الحرازي بقى قهوة الصبح الوحيدة.»</blockquote><p>عمر، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«بعتولي ورقة التحميص مع الكيس. حد بيعمل كده؟»</blockquote><p>ليلى، <a href="#beans">سانتوس</a></p></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="visit" aria-labelledby="visit-t">
    <div class="wrap">
      <h2 id="visit-t">التحميص الجاي يوم الخميس</h2>
      <p>اطلب قبل الأربع بالليل، وكيسك يتحمّص باسمك.</p>
      <a class="btn" href="tel:+200000000000">اطلب بالتليفون</a>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«حبّاية» محمصة متخيلة للتمرين.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: the roastery's colours, type and places. Nothing here moves and nothing is hidden. Don't edit it: the motion is yours, in motion.css */
*, *::before, *::after { box-sizing: border-box; }
:root { --forest: #12382b; --leaf: #2f6b47; --cherry: #c9252d; --cream: #f8f1df; --kraft: #d8b283; --ink: #23150c; --muted: #5d4a3a; --gold: #f3c05a; }
html { scroll-padding-block-start: 1rem; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; color: var(--ink); background: var(--cream); }
h1, h2, h3, p, ul, ol, blockquote { margin: 0; padding: 0; }
ul, ol { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
.wrap { width: min(72rem, 100% - 2rem); margin-inline: auto; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 3px solid var(--cherry); outline-offset: 3px; border-radius: 3px; }
h2 { font-size: clamp(1.6rem, 1.3rem + 1.2vw, 2.2rem); line-height: 1.35; }
.section { padding-block: 3.5rem; }

.hero { overflow: hidden; background: var(--forest); color: var(--cream); }
.hero :focus-visible { outline-color: var(--gold); }
.bar { position: relative; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; min-height: 4.5rem; }
.bar a { color: inherit; text-decoration: none; }
.brand { display: flex; align-items: center; gap: 0.5rem; font-size: 1.5rem; font-weight: 800; }
.bar nav a { display: inline-block; padding: 0.6rem 0.9rem; }
.bar nav { border-radius: 0.6rem; background: var(--forest); }
.bar nav a:hover { color: var(--gold); }
.hero-in { position: relative; display: grid; grid-template-columns: minmax(0, 33rem) 1fr; align-items: center; min-height: 34rem; padding-block-end: 3rem; }
.intro { position: relative; z-index: 1; }
.branch { position: absolute; inset-inline-end: calc((100vw - min(72rem, 100vw - 2rem)) / -2); inset-block-start: -4.5rem; width: min(44rem, 92vw - 25rem); overflow: visible; }
.eyebrow { color: var(--gold); font-weight: 700; }
.hero h1 { margin-block: 0.25rem 0.9rem; font-size: clamp(2.2rem, 1.3rem + 4vw, 4rem); line-height: 1.25; }
.lead { max-width: 25rem; margin-block-end: 1.75rem; font-size: 1.2rem; color: #e8e0c8; }
.btn { display: inline-block; padding: 0.8rem 1.8rem; border-radius: 0.6rem; background: var(--gold); color: var(--ink); font-size: 1.05rem; font-weight: 800; text-decoration: none; }
.btn:hover { background: #ffd883; }

/* the journey: four pictures that share one ground line */
.steps { display: grid; grid-template-columns: repeat(4, 1fr); margin-block-start: 1.75rem; }
.step { position: relative; display: grid; grid-template-rows: auto auto 1fr; }
.step img { width: 100%; }
.step .num { position: absolute; inset-block-start: 0; inset-inline-start: 1rem; padding: 0.5rem 0.8rem 0.6rem; background: var(--forest); color: var(--cream); font-size: 1.3rem; font-weight: 800; line-height: 1; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%); }
.step h3 { padding: 0.9rem 1rem 0; font-size: 1.35rem; }
.step p { padding-inline: 1rem; color: var(--muted); }

.numbers { padding-block: 3rem; background: var(--cherry); color: #fff; }
.stats { display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; align-items: end; gap: 1rem 2rem; margin-block-start: 0.5rem; }
.stats li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 0.75rem; }
.count { display: inline-block; text-align: left; font-size: clamp(3.4rem, 2rem + 6vw, 6.5rem); font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; }
.stats span { font-size: 1.2rem; }

.beans { display: grid; grid-template-columns: repeat(3, 1fr); margin-block-start: 1.75rem; border-block-end: 14px solid #8a5d38; }
.bean { display: grid; grid-template-columns: 8.5rem 1fr; gap: 1.1rem; align-items: end; padding-inline-end: 1rem; }
.bean > div { align-self: center; }
.bean h3 { font-size: 1.4rem; line-height: 1.4; }
.bean .origin { color: var(--cherry); font-weight: 700; }
.bean p { color: var(--muted); }
.bean .price { margin-block-start: 0.4rem; color: var(--ink); font-size: 1.3rem; font-weight: 800; }
.bean .price span { font-size: 0.95rem; font-weight: 400; color: var(--muted); }

/* the reviews: kraft tags on a string. Without motion.css they are a plain strip you scroll by hand */
.reviews { padding-block: 2.5rem 3rem; background: #efe2c4; }
.marquee { margin-block-start: 1rem; overflow-x: auto; }
.track { display: flex; width: max-content; padding-block: 0.5rem; background: linear-gradient(var(--ink), var(--ink)) 0 1.5rem / 100% 2px no-repeat; }
.group { display: flex; gap: 1.5rem; padding-inline-end: 1.5rem; }
.group li { position: relative; display: grid; align-content: space-between; gap: 0.6rem; width: 19rem; padding: 2rem 1.25rem 1rem; background: var(--kraft); clip-path: polygon(1.5rem 0, calc(100% - 1.5rem) 0, 100% 1.5rem, 100% 100%, 0 100%, 0 1.5rem); }
.group li::before { content: ""; position: absolute; inset-block-start: 0.6rem; inset-inline-start: calc(50% - 0.45rem); width: 0.9rem; height: 0.9rem; border-radius: 50%; background: linear-gradient(var(--ink), var(--ink)) 0 50% / 100% 2px no-repeat #efe2c4; }
.group blockquote { font-size: 1.1rem; font-weight: 600; }
.group a { color: #7a1019; }
.group li :focus-visible { outline-offset: 1px; }

.visit { background: var(--leaf); color: #fff; }
.visit .wrap { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0.25rem 2rem; padding-block: 2.5rem; }
.visit p { font-size: 1.15rem; }
.visit .btn { grid-column: 2; grid-row: 1 / span 2; }
.visit :focus-visible { outline-color: #fff; }
.foot { padding-block: 1.25rem; background: var(--forest); color: #dfe8d6; font-size: 0.95rem; }

@media (max-width: 64rem) {
  .steps { grid-template-columns: 1fr 1fr; row-gap: 2rem; }
  .beans { grid-template-columns: 1fr; border: 0; }
  .bean { border-block-end: 10px solid #8a5d38; padding-block-start: 1.5rem; }
}
@media (max-width: 48rem) {
  .hero-in { grid-template-columns: 1fr; min-height: 0; padding-block: 0.5rem 0; }
  .branch { position: static; width: calc(100% + 2rem); max-width: none; margin: calc(20vw - 4.5rem) -1rem calc(2rem - 30vw); }
  .stats { grid-template-columns: 1fr; }
  .visit .wrap { grid-template-columns: 1fr; }
  .visit .btn { grid-column: 1; grid-row: auto; justify-self: start; margin-block-start: 0.75rem; }
}
@media (max-width: 34rem) {
  .steps { grid-template-columns: 1fr; }
  .step { grid-template-columns: 7.5rem 1fr; grid-template-rows: auto 1fr; }
  .step img { grid-row: 1 / span 2; }
  .bean { grid-template-columns: 6.5rem 1fr; }
}
~~~

~~~svg images/farm.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><path fill="#f6d9a0" d="M0 0h300v380H0z"/><circle cx="70" cy="92" r="38" fill="#f3c05a"/><path d="M0 200c50-40 90-50 150-34s100 0 150-40v254H0z" fill="#a9b26a"/><path d="M0 236c70-40 150-30 300-20v164H0z" fill="#6fa35f"/><g fill="none" stroke="#4f8a4f" stroke-width="5"><path d="M0 256c70-34 160-26 300-16"/><path d="M0 272c70-28 160-22 300-12"/><path d="M0 290c70-22 160-18 300-8"/></g><g transform="translate(40 262) scale(0.55)"><path d="M0 0c-24 0-38-14-34-32 2-10 10-14 14-16 2-16 12-24 22-24 14 0 22 10 22 22 12 4 18 14 14 28C35-6 22 0 0 0z" fill="#2f6b47"/><path d="M4 0c18-2 28-8 34-22 4-14-2-24-14-28-1-12-8-20-18-22 6 14 4 24 8 34 4 14-2 28-10 38z" fill="#245438"/><circle cx="-20" cy="-24" r="4.500" fill="#c9252d"/><circle cx="-6" cy="-44" r="4.500" fill="#c9252d"/><circle cx="12" cy="-20" r="4.500" fill="#c9252d"/><circle cx="20" cy="-40" r="4.500" fill="#c9252d"/><circle cx="-4" cy="-14" r="4.500" fill="#c9252d"/><circle cx="4" cy="-60" r="4.500" fill="#c9252d"/></g><g transform="translate(104 246) scale(0.5)"><path d="M0 0c-24 0-38-14-34-32 2-10 10-14 14-16 2-16 12-24 22-24 14 0 22 10 22 22 12 4 18 14 14 28C35-6 22 0 0 0z" fill="#2f6b47"/><path d="M4 0c18-2 28-8 34-22 4-14-2-24-14-28-1-12-8-20-18-22 6 14 4 24 8 34 4 14-2 28-10 38z" fill="#245438"/><circle cx="-20" cy="-24" r="4.500" fill="#c9252d"/><circle cx="-6" cy="-44" r="4.500" fill="#c9252d"/><circle cx="12" cy="-20" r="4.500" fill="#c9252d"/><circle cx="20" cy="-40" r="4.500" fill="#c9252d"/><circle cx="-4" cy="-14" r="4.500" fill="#c9252d"/><circle cx="4" cy="-60" r="4.500" fill="#c9252d"/></g><g transform="translate(168 240) scale(0.5)"><path d="M0 0c-24 0-38-14-34-32 2-10 10-14 14-16 2-16 12-24 22-24 14 0 22 10 22 22 12 4 18 14 14 28C35-6 22 0 0 0z" fill="#2f6b47"/><path d="M4 0c18-2 28-8 34-22 4-14-2-24-14-28-1-12-8-20-18-22 6 14 4 24 8 34 4 14-2 28-10 38z" fill="#245438"/><circle cx="-20" cy="-24" r="4.500" fill="#c9252d"/><circle cx="-6" cy="-44" r="4.500" fill="#c9252d"/><circle cx="12" cy="-20" r="4.500" fill="#c9252d"/><circle cx="20" cy="-40" r="4.500" fill="#c9252d"/><circle cx="-4" cy="-14" r="4.500" fill="#c9252d"/><circle cx="4" cy="-60" r="4.500" fill="#c9252d"/></g><g transform="translate(232 238) scale(0.55)"><path d="M0 0c-24 0-38-14-34-32 2-10 10-14 14-16 2-16 12-24 22-24 14 0 22 10 22 22 12 4 18 14 14 28C35-6 22 0 0 0z" fill="#2f6b47"/><path d="M4 0c18-2 28-8 34-22 4-14-2-24-14-28-1-12-8-20-18-22 6 14 4 24 8 34 4 14-2 28-10 38z" fill="#245438"/><circle cx="-20" cy="-24" r="4.500" fill="#c9252d"/><circle cx="-6" cy="-44" r="4.500" fill="#c9252d"/><circle cx="12" cy="-20" r="4.500" fill="#c9252d"/><circle cx="20" cy="-40" r="4.500" fill="#c9252d"/><circle cx="-4" cy="-14" r="4.500" fill="#c9252d"/><circle cx="4" cy="-60" r="4.500" fill="#c9252d"/></g><path d="M0 300c90-10 200-6 300 0v80H0z" fill="#8a5d38"/><path d="M0 312c90-10 200-6 300 0v14c-100-6-210-10-300 0z" fill="#a9764a"/><g transform="translate(262 318) scale(1.25)"><path d="M0 0c-24 0-38-14-34-32 2-10 10-14 14-16 2-16 12-24 22-24 14 0 22 10 22 22 12 4 18 14 14 28C35-6 22 0 0 0z" fill="#2f6b47"/><path d="M4 0c18-2 28-8 34-22 4-14-2-24-14-28-1-12-8-20-18-22 6 14 4 24 8 34 4 14-2 28-10 38z" fill="#245438"/><circle cx="-20" cy="-24" r="4.500" fill="#c9252d"/><circle cx="-6" cy="-44" r="4.500" fill="#c9252d"/><circle cx="12" cy="-20" r="4.500" fill="#c9252d"/><circle cx="20" cy="-40" r="4.500" fill="#c9252d"/><circle cx="-4" cy="-14" r="4.500" fill="#c9252d"/><circle cx="4" cy="-60" r="4.500" fill="#c9252d"/></g>
<g transform="translate(150 206)"><path d="M-14 116h12V72h4v44h12V60h-28z" fill="#274a63"/><path d="M-22 20c0-14 10-20 22-20s22 6 22 20v46h-44z" fill="#f8f1df"/><path d="M4 0c12 1 18 7 18 20v46H8c4-22 2-44-4-66z" fill="#e2cfa6"/><path d="M20 14l34 14 12-14 7 7-16 20-40-10z" fill="#f8f1df"/><circle cx="70" cy="16" r="6" fill="#a8683d"/><circle cx="80" cy="10" r="4.500" fill="#c9252d"/><path d="M-10-24h20v24h-20z" fill="#a8683d"/><path d="M-15-40h30v16c0 10-7 16-15 16s-15-6-15-16z" fill="#c4834f"/><path d="M-34-38c10-6 20-8 34-8s24 2 34 8c-12 5-56 5-68 0z" fill="#d8b283"/><path d="M-16-42c0-14 7-20 16-20s16 6 16 20z" fill="#e8c997"/><path d="M-16-45h32v5h-32z" fill="#c9252d"/><path d="M-26 52h28l-4 30h-20z" fill="#b98246"/><path d="M-26 52h28l-1 7h-26z" fill="#8f5f2d"/><circle cx="-20" cy="50" r="5" fill="#c9252d"/><circle cx="-12" cy="47" r="5" fill="#c9252d"/><circle cx="-4" cy="50" r="5" fill="#c9252d"/><circle cx="-16" cy="44" r="5" fill="#c9252d"/><circle cx="-7" cy="43" r="5" fill="#c9252d"/><path d="M-22 18l-10 24 8 12 8-4-6-12 8-14z" fill="#f8f1df"/></g></svg>
~~~

~~~svg images/roast.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><path fill="#eebf8a" d="M0 0h300v380H0z"/><path fill="#e3a869" d="M0 0h300v40H0z"/><path d="M0 40h300M0 90h300M0 140h300M0 190h300M0 240h300M50 40v50M150 40v50M250 40v50M100 90v50M200 90v50M50 140v50M150 140v50M250 140v50M100 190v50M200 190v50M50 240v60M150 240v60M250 240v60" stroke="#dca169" stroke-width="3"/><path d="M0 300h300v80H0z" fill="#8a5d38"/><path d="M0 312h300v14H0z" fill="#a9764a"/>
<path d="M118 0h26v110h-26z" fill="#6d757a"/><path d="M134 0h10v110h-10z" fill="#4c5358"/><path fill="#12382b" d="M70 108h122v18H70z"/><path d="M84 40h50l-12 0z" fill="none"/>
<path fill="#1b4a39" d="M56 296h14V210h-14zM178 296h14V210h-14z"/><circle cx="124" cy="196" r="72" fill="#12382b"/><circle cx="124" cy="196" r="58" fill="#1f5a45"/><circle cx="124" cy="196" r="44" fill="#3a2016"/><path d="M80 206c20 14 66 14 88 0a44 44 0 0 1-88 0z" fill="#7a4524"/><g fill="#a5683a"><ellipse cx="100" cy="214" rx="7" ry="4.500" transform="rotate(20 100 214)"/><ellipse cx="118" cy="222" rx="7" ry="4.500" transform="rotate(-14 118 222)"/><ellipse cx="138" cy="218" rx="7" ry="4.500" transform="rotate(30 138 218)"/><ellipse cx="152" cy="210" rx="6" ry="4" transform="rotate(-20 152 210)"/><ellipse cx="112" cy="180" rx="6" ry="4" transform="rotate(40 112 180)"/><ellipse cx="134" cy="172" rx="6" ry="4" transform="rotate(-30 134 172)"/></g><path d="M98 164a44 44 0 0 1 30-12" fill="none" stroke="#f8f1df" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<path d="M92 72h64l-14 40h-36z" fill="#c9252d"/><path d="M126 72h30l-14 40h-16z" fill="#8f1420"/><path d="M86 66h76v8H86z" fill="#f3c05a"/>
<path d="M186 214h40l26 34h-58z" fill="#f3c05a"/><path d="M206 214h20l26 34h-32z" fill="#cf9430"/><path d="M182 262h100a50 32 0 0 1-100 0z" fill="#4c5358"/><ellipse cx="232" cy="262" rx="50" ry="13" fill="#7a4524"/><g fill="#a5683a"><ellipse cx="210" cy="260" rx="7" ry="4"/><ellipse cx="228" cy="265" rx="7" ry="4"/><ellipse cx="246" cy="259" rx="7" ry="4"/><ellipse cx="260" cy="264" rx="7" ry="4"/></g><path d="M228 292h8v12h-8z" fill="#4c5358"/><path d="M196 304h72v8h-72z" fill="#33393d"/>
<g transform="translate(232 128)"><circle r="26" fill="#f8f1df"/><circle r="26" fill="none" stroke="#12382b" stroke-width="6"/><path d="M0 0l12-13" stroke="#c9252d" stroke-width="5" stroke-linecap="round"/><path d="M-17 0h4M13 0h4M0-17v4" stroke="#3a2016" stroke-width="3"/></g><path d="M48 296h30v8H48zM170 296h30v8h-30z" fill="#0c271e"/></svg>
~~~

~~~svg images/rest.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><path fill="#b9d3c0" d="M0 0h300v380H0z"/><path d="M170 34h104v112H170z" fill="#f8f1df"/><path d="M178 42h88v96h-88z" fill="#5d92a8"/><path d="M178 138V104c26-20 56-20 88-6v40z" fill="#3f7a5a"/><path d="M220 42h4v96h-4zM178 88h88v4h-88z" fill="#f8f1df"/><circle cx="244" cy="62" r="10" fill="#f3c05a"/><g transform="translate(76 84)"><path d="M-46-44h92v84h-92z" fill="#f8f1df"/><path fill="#c9252d" d="M-46-44h92v20h-92z"/><g fill="#d9cdb2"><path d="M-38-14h20v14h-20zM-10-14h20v14h-20zM18-14h20v14H18zM-38 12h20v14h-20zM-10 12h20v14h-20zM18 12h20v14H18z"/></g><path d="M-35-8l5 5 9-10M-7-8l5 5 9-10M21-8l5 5 9-10" fill="none" stroke="#12382b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M0 180h300v12H0z" fill="#8a5d38"/><path d="M0 192h300v5H0z" fill="#5f3d22"/><path d="M0 300h300v80H0z" fill="#8a5d38"/><path d="M0 312h300v14H0z" fill="#a9764a"/><g transform="translate(58 300) scale(0.98)"><path d="M-30-90h60l5 90h-70z" fill="#c9252d"/><path d="M12-90h18l5 90H16z" fill="#8f1420"/><path d="M-32-104h64v16h-64z" fill="#8f1420"/><circle cy="-74" r="4" fill="#0004"/><path d="M-22-58h44v38h-44z" fill="#f8f1df"/><ellipse cx="0" cy="-39" rx="9" ry="12" fill="#3a2016" transform="rotate(24 0 -39)"/><path d="M4-49c-6 6-2 13-8 20" fill="none" stroke="#d8b283" stroke-width="2.500"/></g><g transform="translate(240 300) scale(0.94)"><path d="M-30-90h60l5 90h-70z" fill="#12382b"/><path d="M12-90h18l5 90H16z" fill="#0b2419"/><path d="M-32-104h64v16h-64z" fill="#0b2419"/><circle cy="-74" r="4" fill="#0004"/><path d="M-22-58h44v38h-44z" fill="#f8f1df"/><ellipse cx="0" cy="-39" rx="9" ry="12" fill="#3a2016" transform="rotate(24 0 -39)"/><path d="M4-49c-6 6-2 13-8 20" fill="none" stroke="#d8b283" stroke-width="2.500"/></g><g transform="translate(150 302) scale(1.18)"><path d="M-30-90h60l5 90h-70z" fill="#d8b283"/><path d="M12-90h18l5 90H16z" fill="#b98a56"/><path d="M-32-104h64v16h-64z" fill="#b98a56"/><circle cy="-74" r="4" fill="#0004"/><path d="M-22-58h44v38h-44z" fill="#f8f1df"/><ellipse cx="0" cy="-39" rx="9" ry="12" fill="#3a2016" transform="rotate(24 0 -39)"/><path d="M4-49c-6 6-2 13-8 20" fill="none" stroke="#d8b283" stroke-width="2.500"/></g><g transform="translate(150 200)"></g></svg>
~~~

~~~svg images/cup.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 380"><path fill="#f2d3bd" d="M0 0h300v380H0z"/><path d="M0 0h300v70H0z" fill="#c9252d"/><path d="M0 62a25 25 0 0 0 50 0a25 25 0 0 0 50 0a25 25 0 0 0 50 0a25 25 0 0 0 50 0a25 25 0 0 0 50 0a25 25 0 0 0 50 0V0H0z" fill="#c9252d"/><path d="M0 0h50v62a25 25 0 0 1-50 0z" fill="#f8f1df"/><path d="M100 0h50v62a25 25 0 0 1-50 0z" fill="#f8f1df"/><path d="M200 0h50v62a25 25 0 0 1-50 0z" fill="#f8f1df"/><path d="M0 230h300v18H0z" fill="#f8f1df"/><path d="M0 248h300v52H0z" fill="#1f5a45"/><path d="M0 300h300v80H0z" fill="#8a5d38"/><path d="M0 312h300v14H0z" fill="#a9764a"/><path d="M28 258h24v32H28zM72 258h24v32H72zM116 258h24v32h-24zM160 258h24v32h-24zM204 258h24v32h-24zM248 258h24v32h-24z" fill="#17473a"/>
<g transform="translate(88 230)"><path d="M-34 0h68v-8h-68z" fill="#5f3d22"/><path d="M-26-54h52c4 20 0 34-10 46h-32c-10-12-14-26-10-46z" fill="#f3c05a"/><path d="M6-54h20c4 20 0 34-10 46H2c8-14 8-30 4-46z" fill="#cf9430"/><ellipse cy="-54" rx="26" ry="6" fill="#3a2016"/><path d="M26-46l44-18" stroke="#3a2016" stroke-width="9" stroke-linecap="round"/></g>
<g transform="translate(212 230)"><ellipse cy="-3" rx="44" ry="7" fill="#f8f1df"/><ellipse cy="-1" rx="44" ry="6" fill="#d9cdb2"/><path d="M-28-42h56c0 22-8 38-28 38s-28-16-28-38z" fill="#fff"/><path d="M8-42h20c0 22-8 38-28 38 10-8 12-22 8-38z" fill="#e2d6bd"/><path d="M27-36c16-4 20 16-2 20" fill="none" stroke="#fff" stroke-width="6"/><ellipse cy="-42" rx="28" ry="7" fill="#7a4524"/><ellipse cy="-42" rx="20" ry="4" fill="#c58b4c"/></g><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"><path d="M202 172c-10-12 10-20 0-34M222 170c-10-12 10-20 0-34"/></g></svg>
~~~

~~~svg images/bag-yirga.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 240"><path d="M14 40h142l10 200H4z" fill="#f3c05a"/><path d="M112 40h44l10 200h-44z" fill="#d79a2c"/><path d="M10 10h150v32H10z" fill="#d79a2c"/><path d="M10 30h150v5H10z" fill="#0003"/><circle cx="85" cy="58" r="6" fill="#0004"/><rect x="24" y="78" width="118" height="128" rx="6" fill="#f8f1df"/><g transform="translate(83 128)"><circle r="32" fill="#f7dc7a"/><circle r="32" fill="none" stroke="#e0b02f" stroke-width="5"/><circle r="26" fill="#fff6c9"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(0)"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(60)"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(120)"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(180)"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(240)"/><path d="M0 0L-9-21a24 24 0 0 1 18 0z" fill="#f3c83f" transform="rotate(300)"/></g><g transform="translate(118 150)"><ellipse cy="-9" rx="6" ry="9" fill="#e98fa5" transform="rotate(0)"/><ellipse cy="-9" rx="6" ry="9" fill="#e98fa5" transform="rotate(72)"/><ellipse cy="-9" rx="6" ry="9" fill="#e98fa5" transform="rotate(144)"/><ellipse cy="-9" rx="6" ry="9" fill="#e98fa5" transform="rotate(216)"/><ellipse cy="-9" rx="6" ry="9" fill="#e98fa5" transform="rotate(288)"/><circle r="5" fill="#f3c05a"/></g><path d="M40 186h30" stroke="#f3c05a" stroke-width="8" stroke-linecap="round"/><path d="M40 186h86" stroke="#3a2016" stroke-width="8" stroke-linecap="round" opacity=".14"/></svg>
~~~

~~~svg images/bag-santos.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 240"><path d="M14 40h142l10 200H4z" fill="#c9252d"/><path d="M112 40h44l10 200h-44z" fill="#8f1420"/><path d="M10 10h150v32H10z" fill="#8f1420"/><path d="M10 30h150v5H10z" fill="#0003"/><circle cx="85" cy="58" r="6" fill="#0004"/><rect x="24" y="78" width="118" height="128" rx="6" fill="#f8f1df"/><g transform="translate(83 126)"><path d="M-34-22h50v44h-50z" fill="#5a2c17"/><path d="M-34-22h50v5h-50zM-10-22h5v44h-5zM-34-2h50v5h-50z" fill="#7a4524"/><path d="M14 4c0-14 8-22 20-22s20 8 18 22c-2 16-10 26-19 26S14 20 14 4z" fill="#c4834f" transform="translate(-6 4)"/><path d="M8 4c4-14 34-16 40 0-6-4-10-1-13-4-4 4-9 2-13 0-4 3-9 1-14 4z" fill="#8a5d38" transform="translate(-1 -2)"/></g><path d="M40 186h56" stroke="#c9252d" stroke-width="8" stroke-linecap="round"/><path d="M40 186h86" stroke="#3a2016" stroke-width="8" stroke-linecap="round" opacity=".14"/></svg>
~~~

~~~svg images/bag-haraz.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 170 240"><path d="M14 40h142l10 200H4z" fill="#12382b"/><path d="M112 40h44l10 200h-44z" fill="#0b2419"/><path d="M10 10h150v32H10z" fill="#0b2419"/><path d="M10 30h150v5H10z" fill="#0003"/><circle cx="85" cy="58" r="6" fill="#0004"/><rect x="24" y="78" width="118" height="128" rx="6" fill="#f8f1df"/><g transform="translate(83 128)"><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(0)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(0)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(45)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(45)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(90)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(90)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(135)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(135)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(180)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(180)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(225)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(225)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(270)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(270)"/><path d="M0-4c-7-10-6-22 0-31 6 9 7 21 0 31z" fill="#8a4a26" transform="rotate(315)"/><circle cy="-21" r="3.500" fill="#f3c05a" transform="rotate(315)"/><circle r="5" fill="#5a2c17"/></g><g fill="#5a2348"><ellipse cx="118" cy="158" rx="9" ry="7"/><ellipse cx="104" cy="166" rx="9" ry="7"/></g><path d="M40 186h86" stroke="#12382b" stroke-width="8" stroke-linecap="round"/><path d="M40 186h86" stroke="#3a2016" stroke-width="8" stroke-linecap="round" opacity=".14"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M24 14C26 6 34 3 42 5c-1 8-8 12-16 10z" fill="#6fa35f"/><circle cx="22" cy="29" r="16" fill="#c9252d"/><path d="M26 13.500a16 16 0 0 1 0 31 22 22 0 0 0 0-31z" fill="#8f1420"/><circle cx="16" cy="22" r="3.500" fill="#ffb3a6"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[coffee-story.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd coffee-story
mkdir js
ni css/motion.css, js/story.js
code .
~~~

~~~bash
cd coffee-story
mkdir js
touch css/motion.css js/story.js
code .
~~~

**٣. اقرا الصفحة وهي واقفة.** افتح [[index.html]] وانزل لآخرها. كل حاجة ظاهرة، والأرقام النهائية مكتوبة، والآراء شريط بتسحبه بإيدك. ده اللي هيشوفه أي حد الـ JavaScript عنده وقع.

**٤. رتّب شغلك كده:** الـ hero (CSS بس)، وبعده الـ marquee (CSS بس)، وبعده الظهور (CSS والسكربت مع بعض)، وفي الآخر العدّادات. بعد كل واحد جرّب reduced motion على طول، متسيبوش للآخر.

**٥. اقفل الـ JavaScript وجرّب:** DevTools، و Ctrl+Shift+P، واكتب Disable JavaScript، وحدّث الصفحة. لو قسم اختفى، يبقى الإخفاء مكتوب من غير [[.js]].`,
          done: R`مع JavaScript مقفول (DevTools › Disable JavaScript) كل المحتوى ظاهر. مع reduced motion مفيش حركة، والعدّادات بتطلع بالرقم النهائي على طول، والـ marquee لستة ثابتة. والـ hero بيبان من غير ما يستنى JavaScript: الـ LCP هو العنوان، وبيفضل العنوان لو [[story.js]] مانزلش خالص.`,
          sol: R`~~~css css/motion.css
/* every motion of the page, and only transform, translate, rotate and opacity. Take this file out and the page still stands */
:root { --ease: cubic-bezier(0.2, 0.7, 0.2, 1); }

/* 1. hero: CSS keyframes only. It runs at the first paint, without waiting for story.js.
   It slides but never starts at opacity 0: a hero that fades from 0 stops being the LCP element (measured) */
.intro > * { animation: fade-up 0.7s var(--ease) both; }
.intro > :nth-child(2) { animation-delay: 0.08s; }
.intro > :nth-child(3) { animation-delay: 0.16s; }
.intro > :nth-child(4) { animation-delay: 0.24s; }
@keyframes fade-up { from { translate: 0 16px; } }
.branch { transform-origin: 0 5%; animation: settle 1.6s var(--ease) both; }   /* it hangs from the corner of the page and comes to rest */
@keyframes settle { from { rotate: 7deg; } }

/* 2. reveal: hidden only when JavaScript is on (html.js), so with JS off everything is there */
.js [data-reveal] { opacity: 0; translate: 0 24px; transition: opacity 0.6s var(--ease), translate 0.6s var(--ease); transition-delay: calc(var(--i, 0) * 90ms); }
.js [data-reveal].in { opacity: 1; translate: none; }

/* 3. marquee: two copies side by side, the track slides by half its width, then starts over (same picture) */
.marquee { overflow: hidden; }
.track { animation: slide 45s linear infinite; }
@keyframes slide { to { translate: 50% 0; } }          /* RTL: the content runs to the left, so the track moves right */
.marquee:hover .track, .marquee:focus-within .track { animation-play-state: paused; }

/* 4. reduced motion: nothing moves, nothing is hidden, the reviews are a plain list */
@media (prefers-reduced-motion: reduce) {
  .intro > *, .branch, .track { animation: none; }
  .js [data-reveal] { opacity: 1; translate: none; transition: none; }
  .track { width: auto; }
  .group { flex-wrap: wrap; padding-inline: 1rem; }
  .group[aria-hidden="true"] { display: none; }
}
~~~

~~~js js/story.js
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ar = n => Math.round(n).toLocaleString("ar-EG");

// 1. reveal once: add .in when it enters the screen, then stop watching it
const revealer = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add("in");
    revealer.unobserve(e.target);
  }
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll("[data-reveal]").forEach(el => revealer.observe(el));

// 2. counters: the HTML already has the final number (no JS = still right). With JS they count up once.
function countUp(el) {
  const to = Number(el.dataset.to), ms = 1200;
  let start;                                     // set on the first frame: an rAF time can be earlier than performance.now() here
  // while it counts, a screen reader gets the final number from a hidden copy, not 0, 184, 364…
  // (aria-label on <strong> is not allowed: that role takes no name)
  const said = Object.assign(document.createElement("span"), { className: "sr-only", textContent: ar(to) });
  el.after(said);
  el.setAttribute("aria-hidden", "true");
  function frame(now) {
    start ??= now;
    const t = Math.min(1, (now - start) / ms);
    el.textContent = ar(to * (1 - (1 - t) ** 3));   // ease-out: fast first, slow at the end
    if (t < 1) requestAnimationFrame(frame);
    else { el.removeAttribute("aria-hidden"); said.remove(); }
  }
  requestAnimationFrame(frame);
}
// lock each box at the widest number with as many digits (every digit an ٨), once, before anything counts,
// so the number and what's around it never move. The final number goes straight back in the same frame.
function lockWidth(el) {
  const final = el.textContent;
  el.textContent = final.replace(/[٠-٩]/g, "٨");
  el.style.inlineSize = el.getBoundingClientRect().width + "px";
  el.textContent = final;
}
if (!reduce) {
  document.querySelectorAll(".count").forEach(lockWidth);
  const counter = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      countUp(e.target);
      counter.unobserve(e.target);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll(".count").forEach(el => counter.observe(el));
}
~~~

~~~view 760 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حبّاية: قصة البن من المزرعة للفنجان</title>
<link rel="icon" href="images/logo.svg">
<!-- before the CSS and before the first paint: "JavaScript is on", so hiding things for a reveal is safe -->
<script>document.documentElement.classList.add("js");</script>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/story.js" defer></script>
</head>
<body>
<header class="hero">
  <div class="wrap bar">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">حبّاية</a>
    <nav aria-label="الموقع">
      <a href="#journey">الرحلة</a>
      <a href="#beans">البن</a>
      <a href="#reviews">الآراء</a>
    </nav>
  </div>
  <div class="wrap hero-in">
    <div class="intro">
      <p class="eyebrow">محمصة حبّاية</p>
      <h1>كل فنجان ليه قصة بتبدأ من شجرة</h1>
      <p class="lead">بنحمّص كل أسبوع كميات صغيرة، وبنكتب على الكيس يوم التحميص.</p>
      <a class="btn" href="#beans">شوف أنواع البن</a>
    </div>
    <svg class="branch" viewBox="0 0 640 560" aria-hidden="true"><g transform="matrix(-1 0 0 1 640 0)"><g transform="translate(360 190) rotate(-60)"><path d="M0 0C67.5 -81 189 -75.6 270 0 189 75.6 67.5 81 0 0z" fill="#245438"/><path d="M0 0C67.5 81 189 75.6 270 0z" fill="#1b4330"/><path d="M16.2 0H248.4M67.5 0l32.4 -35.1M121.5 0l32.4 -37.8M175.5 0l27 -27M67.5 0l32.4 35.1M121.5 0l32.4 37.8M175.5 0l27 27" stroke="#a9cc8d" stroke-width="3.2" opacity=".7" fill="none"/></g><g transform="translate(220 300) rotate(205)"><path d="M0 0C62.5 -75 175 -70 250 0 175 70 62.5 75 0 0z" fill="#245438"/><path d="M0 0C62.5 75 175 70 250 0z" fill="#1b4330"/><path d="M15 0H230M62.5 0l30 -32.5M112.5 0l30 -35M162.5 0l25 -25M62.5 0l30 32.5M112.5 0l30 35M162.5 0l25 25" stroke="#a9cc8d" stroke-width="3" opacity=".7" fill="none"/></g><g transform="translate(470 120) rotate(10)"><path d="M0 0C47.5 -57 133 -53.2 190 0 133 53.2 47.5 57 0 0z" fill="#245438"/><path d="M0 0C47.5 57 133 53.2 190 0z" fill="#1b4330"/><path d="M11.4 0H174.8M47.5 0l22.8 -24.7M85.5 0l22.8 -26.6M123.5 0l19 -19M47.5 0l22.8 24.7M85.5 0l22.8 26.6M123.5 0l19 19" stroke="#a9cc8d" stroke-width="2.3" opacity=".7" fill="none"/></g><path d="M640 30C520 60 420 120 330 220S180 420 60 470" fill="none" stroke="#5a3a22" stroke-width="16" stroke-linecap="round"/><path d="M640 24C520 54 420 114 330 214S180 414 60 464" fill="none" stroke="#8a5d38" stroke-width="5" stroke-linecap="round"/><g transform="translate(480 92) rotate(-125)"><path d="M0 0C62.5 -75 175 -70 250 0 175 70 62.5 75 0 0z" fill="#6fa35f"/><path d="M0 0C62.5 75 175 70 250 0z" fill="#2f6b47"/><path d="M15 0H230M62.5 0l30 -32.5M112.5 0l30 -35M162.5 0l25 -25M62.5 0l30 32.5M112.5 0l30 35M162.5 0l25 25" stroke="#a9cc8d" stroke-width="3" opacity=".7" fill="none"/></g><g transform="translate(300 240) rotate(-140)"><path d="M0 0C70 -84 196 -78.4 280 0 196 78.4 70 84 0 0z" fill="#6fa35f"/><path d="M0 0C70 84 196 78.4 280 0z" fill="#2f6b47"/><path d="M16.8 0H257.6M70 0l33.6 -36.4M126 0l33.6 -39.2M182 0l28 -28M70 0l33.6 36.4M126 0l33.6 39.2M182 0l28 28" stroke="#a9cc8d" stroke-width="3.4" opacity=".7" fill="none"/></g><g transform="translate(410 130) rotate(65)"><path d="M0 0C65 -78 182 -72.8 260 0 182 72.8 65 78 0 0z" fill="#6fa35f"/><path d="M0 0C65 78 182 72.8 260 0z" fill="#2f6b47"/><path d="M15.6 0H239.2M65 0l31.2 -33.8M117 0l31.2 -36.4M169 0l26 -26M65 0l31.2 33.8M117 0l31.2 36.4M169 0l26 26" stroke="#a9cc8d" stroke-width="3.1" opacity=".7" fill="none"/></g><g transform="translate(190 370) rotate(60)"><path d="M0 0C55 -66 154 -61.6 220 0 154 61.6 55 66 0 0z" fill="#6fa35f"/><path d="M0 0C55 66 154 61.6 220 0z" fill="#2f6b47"/><path d="M13.2 0H202.4M55 0l26.4 -28.6M99 0l26.4 -30.8M143 0l22 -22M55 0l26.4 28.6M99 0l26.4 30.8M143 0l22 22" stroke="#a9cc8d" stroke-width="2.6" opacity=".7" fill="none"/></g><g transform="translate(70 466) rotate(130)"><path d="M0 0C47.5 -57 133 -53.2 190 0 133 53.2 47.5 57 0 0z" fill="#6fa35f"/><path d="M0 0C47.5 57 133 53.2 190 0z" fill="#2f6b47"/><path d="M11.4 0H174.8M47.5 0l22.8 -24.7M85.5 0l22.8 -26.6M123.5 0l19 -19M47.5 0l22.8 24.7M85.5 0l22.8 26.6M123.5 0l19 19" stroke="#a9cc8d" stroke-width="2.3" opacity=".7" fill="none"/></g><g transform="translate(120 440) rotate(-150)"><path d="M0 0C52.5 -63 147 -58.8 210 0 147 58.8 52.5 63 0 0z" fill="#6fa35f"/><path d="M0 0C52.5 63 147 58.8 210 0z" fill="#2f6b47"/><path d="M12.6 0H193.2M52.5 0l25.2 -27.3M94.5 0l25.2 -29.4M136.5 0l21 -21M52.5 0l25.2 27.3M94.5 0l25.2 29.4M136.5 0l21 21" stroke="#a9cc8d" stroke-width="2.5" opacity=".7" fill="none"/></g><g transform="translate(395 150)"><circle r="30" fill="#c9252d"/><path d="M6 -30A30 30 0 0 1 6 30 39 39 0 0 0 6 -30z" fill="#8f1420"/><circle cx="-10.5" cy="-12" r="6" fill="#ffb3a6"/><circle cy="24.6" r="4.8" fill="#3a2016"/></g><g transform="translate(430 178)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(372 196)"><circle r="31" fill="#c9252d"/><path d="M6.2 -31A31 31 0 0 1 6.2 31 40.3 40.3 0 0 0 6.2 -31z" fill="#8f1420"/><circle cx="-10.8" cy="-12.4" r="6.2" fill="#ffb3a6"/><circle cy="25.4" r="5" fill="#3a2016"/></g><g transform="translate(412 214)"><circle r="26" fill="#c9252d"/><path d="M5.2 -26A26 26 0 0 1 5.2 26 33.8 33.8 0 0 0 5.2 -26z" fill="#8f1420"/><circle cx="-9.1" cy="-10.4" r="5.2" fill="#ffb3a6"/><circle cy="21.3" r="4.2" fill="#3a2016"/></g><g transform="translate(246 300)"><circle r="31" fill="#c9252d"/><path d="M6.2 -31A31 31 0 0 1 6.2 31 40.3 40.3 0 0 0 6.2 -31z" fill="#8f1420"/><circle cx="-10.8" cy="-12.4" r="6.2" fill="#ffb3a6"/><circle cy="25.4" r="5" fill="#3a2016"/></g><g transform="translate(284 322)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(228 346)"><circle r="29" fill="#c9252d"/><path d="M5.8 -29A29 29 0 0 1 5.8 29 37.7 37.7 0 0 0 5.8 -29z" fill="#8f1420"/><circle cx="-10.1" cy="-11.6" r="5.8" fill="#ffb3a6"/><circle cy="23.8" r="4.6" fill="#3a2016"/></g><g transform="translate(266 364)"><circle r="30" fill="#c9252d"/><path d="M6 -30A30 30 0 0 1 6 30 39 39 0 0 0 6 -30z" fill="#8f1420"/><circle cx="-10.5" cy="-12" r="6" fill="#ffb3a6"/><circle cy="24.6" r="4.8" fill="#3a2016"/></g><g transform="translate(222 300)"><circle r="22" fill="#e9a13b"/><path d="M4.4 -22A22 22 0 0 1 4.4 22 28.6 28.6 0 0 0 4.4 -22z" fill="#b9701d"/><circle cx="-7.7" cy="-8.8" r="4.4" fill="#ffb3a6"/><circle cy="18" r="3.5" fill="#3a2016"/></g><g transform="translate(138 424)"><circle r="27" fill="#c9252d"/><path d="M5.4 -27A27 27 0 0 1 5.4 27 35.1 35.1 0 0 0 5.4 -27z" fill="#8f1420"/><circle cx="-9.4" cy="-10.8" r="5.4" fill="#ffb3a6"/><circle cy="22.1" r="4.3" fill="#3a2016"/></g><g transform="translate(170 446)"><circle r="24" fill="#c9252d"/><path d="M4.8 -24A24 24 0 0 1 4.8 24 31.2 31.2 0 0 0 4.8 -24z" fill="#8f1420"/><circle cx="-8.4" cy="-9.6" r="4.8" fill="#ffb3a6"/><circle cy="19.7" r="3.8" fill="#3a2016"/></g><g transform="translate(128 464)"><circle r="26" fill="#7fae4f"/><path d="M5.2 -26A26 26 0 0 1 5.2 26 33.8 33.8 0 0 0 5.2 -26z" fill="#557d33"/><circle cx="-9.1" cy="-10.4" r="5.2" fill="#ffb3a6"/><circle cy="21.3" r="4.2" fill="#3a2016"/></g><g transform="translate(454 140)"><circle r="21" fill="#e9a13b"/><path d="M4.2 -21A21 21 0 0 1 4.2 21 27.3 27.3 0 0 0 4.2 -21z" fill="#b9701d"/><circle cx="-7.3" cy="-8.4" r="4.2" fill="#ffb3a6"/><circle cy="17.2" r="3.4" fill="#3a2016"/></g></g></svg>
  </div>
</header>

<main>
  <section class="section" id="journey" aria-labelledby="journey-t">
    <div class="wrap">
      <h2 id="journey-t">من المزرعة للفنجان</h2>
      <ol class="steps">
        <li class="step" data-reveal style="--i: 0">
          <img src="images/farm.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">١</span>
          <h3>المزرعة</h3>
          <p>بنشتري من مزارع صغيرة في إثيوبيا والبرازيل واليمن، وبنعرف اسم كل مزرعة.</p>
        </li>
        <li class="step" data-reveal style="--i: 1">
          <img src="images/roast.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٢</span>
          <h3>التحميص</h3>
          <p>١٢ دقيقة في المحمصة، وكل دفعة ليها ورقة فيها الحرارة دقيقة بدقيقة.</p>
        </li>
        <li class="step" data-reveal style="--i: 2">
          <img src="images/rest.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٣</span>
          <h3>الراحة</h3>
          <p>البن بيرتاح ٣ أيام بعد التحميص عشان الطعم يستقر.</p>
        </li>
        <li class="step" data-reveal style="--i: 3">
          <img src="images/cup.svg" alt="" width="300" height="380">
          <span class="num" aria-hidden="true">٤</span>
          <h3>الفنجان</h3>
          <p>بنطحن قدامك على حسب طريقتك: إسبريسو، أو فلتر، أو تركي.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="numbers" aria-labelledby="in-numbers">
    <div class="wrap">
      <h2 id="in-numbers">حبّاية بالأرقام</h2>
      <ul class="stats">
        <li><strong class="count" data-to="12">١٢</strong> <span>سنة تحميص</span></li>
        <li><strong class="count" data-to="38">٣٨</strong> <span>نوع بن جرّبناه</span></li>
        <li><strong class="count" data-to="4500">٤٬٥٠٠</strong> <span>كيس في الشهر</span></li>
      </ul>
    </div>
  </section>

  <section class="section" id="beans" aria-labelledby="beans-t">
    <div class="wrap">
      <h2 id="beans-t">أنواع البن</h2>
      <ul class="beans">
        <li class="bean" data-reveal style="--i: 0">
          <img src="images/bag-yirga.svg" alt="" width="170" height="240">
          <div>
            <h3>يرقاتشيفي</h3>
            <p class="origin">إثيوبي، تحميص فاتح</p>
            <p>ليمون وورد. حلو في الفلتر، ومن غير لبن.</p>
            <p class="price">٢٤٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
        <li class="bean" data-reveal style="--i: 1">
          <img src="images/bag-santos.svg" alt="" width="170" height="240">
          <div>
            <h3>سانتوس</h3>
            <p class="origin">برازيلي، تحميص متوسط</p>
            <p>شوكولاتة وبندق. اللي بيحب اللبن يبدأ بيه.</p>
            <p class="price">١٩٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
        <li class="bean" data-reveal style="--i: 2">
          <img src="images/bag-haraz.svg" alt="" width="170" height="240">
          <div>
            <h3>حرازي</h3>
            <p class="origin">يمني، تحميص غامق</p>
            <p>توابل وزبيب. للكنكة وللي بيشربها على مهله.</p>
            <p class="price">٢٨٠ ج <span>ربع كيلو</span></p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="reviews" id="reviews" aria-labelledby="reviews-t">
    <h2 id="reviews-t" class="wrap">قالوا إيه</h2>
    <div class="marquee">
      <div class="track">
        <ul class="group">
          <li><blockquote>«أول مرة أعرف إن البن ليه طعم فواكه.»</blockquote><p>سلمى، <a href="#beans">يرقاتشيفي</a></p></li>
          <li><blockquote>«التاريخ على الكيس فرق معايا جدًا.»</blockquote><p>حسن، <a href="#beans">سانتوس</a></p></li>
          <li><blockquote>«الطحن على حسب الكنكة بتاعتي، ممتاز.»</blockquote><p>نادية، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«الحرازي بقى قهوة الصبح الوحيدة.»</blockquote><p>عمر، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«بعتولي ورقة التحميص مع الكيس. حد بيعمل كده؟»</blockquote><p>ليلى، <a href="#beans">سانتوس</a></p></li>
        </ul>
        <!-- the second copy makes the loop seamless; inert = no Tab and no screen reader for it -->
        <ul class="group" aria-hidden="true" inert>
          <li><blockquote>«أول مرة أعرف إن البن ليه طعم فواكه.»</blockquote><p>سلمى، <a href="#beans">يرقاتشيفي</a></p></li>
          <li><blockquote>«التاريخ على الكيس فرق معايا جدًا.»</blockquote><p>حسن، <a href="#beans">سانتوس</a></p></li>
          <li><blockquote>«الطحن على حسب الكنكة بتاعتي، ممتاز.»</blockquote><p>نادية، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«الحرازي بقى قهوة الصبح الوحيدة.»</blockquote><p>عمر، <a href="#beans">حرازي</a></p></li>
          <li><blockquote>«بعتولي ورقة التحميص مع الكيس. حد بيعمل كده؟»</blockquote><p>ليلى، <a href="#beans">سانتوس</a></p></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="visit" aria-labelledby="visit-t">
    <div class="wrap">
      <h2 id="visit-t">التحميص الجاي يوم الخميس</h2>
      <p>اطلب قبل الأربع بالليل، وكيسك يتحمّص باسمك.</p>
      <a class="btn" href="tel:+200000000000">اطلب بالتليفون</a>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«حبّاية» محمصة متخيلة للتمرين.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** هيرو أخضر غامق، وفرع بن كبير بينزل من ركن الشاشة ويستقر، والعنوان بيطلع سطر ورا سطر. تحته شريط من أربع مشاهد على أرض واحدة: المزرعة، والمحمصة، والأكياس، والفنجان، بيظهروا ورا بعض لما توصلهم. وعلى الأحمر ١٢ و ٣٨ و ٤٬٥٠٠ بيعدّوا من الصفر. وبعدها رف الأكياس، وكروت الآراء ماشية على خيط وبتقف لما الماوس يقف عليها.

**[[html.js]] قبل أي حاجة:** سطر في الـ [[<head>]] قبل الـ CSS بيحط كلاس [[js]]. الإخفاء مكتوب [[.js [data-reveal]]]، فلو الـ JavaScript مقفول أو وقع، كل حاجة ظاهرة. لو الإخفاء من غير [[.js]]، الصفحة كانت هتبقى فاضية لحد ما السكربت يشتغل، أو للأبد لو مااشتغلش.

**الـ reveal مرة واحدة:** [[IntersectionObserver]] بيحط [[.in]] ويعمل [[unobserve]]. والتتابع من [[--i]] في الـ HTML: [[transition-delay: calc(var(--i) * 90ms)]].

**الفرع:** [[rotate]] من 7 درجات لصفر، و [[transform-origin: 0 5%]] عشان يلف حوالين المكان اللي خارج منه من ركن الشاشة، مش حوالين نصه.

**الـ marquee:** نسختين جنب بعض، والتانية [[inert]] و [[aria-hidden]]: مفيش Tab ليها ومفيش قراية مرتين. القياس: ٥ لينكات بس من ١٠ بتاخد Tab. وفي RTL المحتوى بيكمل ناحية الشمال، فالـ track بيتحرك يمين ([[translate: 50% 0]]).

**٥ حاجات القياس كشفها واتصلحت:**

1. **الهيرو مكانش LCP خالص:** جرّب [[from { opacity: 0; translate: 0 16px }]]، والـ LCP بيبقى عنوان القسم اللي **بعد** الـ hero («من المزرعة للفنجان»)، والعنوان الكبير مش في اللستة خالص: Chrome مبيحسبش عنصر بيبدأ شفاف. لما الحركة [[translate]] بس، الـ LCP هو العنوان. (ورسمة الفرع [[<svg>]] جوه الـ HTML، والنوع ده مبيتحسبش LCP أصلًا.)
2. **العدّاد طلّع رقم سالب:** لو كتبت [[start = performance.now()]]، أول [[requestAnimationFrame]] ممكن ييجي بوقت **أقدم** منه، فـ t بيبقى سالب ويطلع «-١٢». التصليح: [[start ??= now]] من أول frame.
3. **[[tabular-nums]] مبيعملش حاجة للأرقام العربي:** في Segoe UI على حجم 100px، «١١١١» عرضها 100.2 و «٨٨٨٨» عرضها 233.8، و [[tabular-nums]] ماغيّرش ولا رقم. وكمان الرقم نفسه بيكبر من خانة لأربعة. فاللي جنبه كان بيتزق وهو بيعد. التصليح: عرض الصندوق يتثبّت مرة على أعرض رقم بنفس عدد الخانات (كل خانة ٨)، والرقم يتحاذى من ناحية واحدة. القياس: الصندوق 301.5px في **كل** الـ frames.
4. **[[aria-label]] على [[<strong>]]:** ممنوع في ARIA 1.2 (الدور ده مالوش اسم) مع إن axe ماقالش حاجة. بدله: الرقم [[aria-hidden]] وهو بيعد، ونسخة [[sr-only]] فيها الرقم النهائي، والاتنين بيتشالوا لما العد يخلص.
5. **الفرع اختفى:** في أول نسخة كان مقلوب بـ [[transform: scaleX(-1)]] في [[page.css]]. أول ما [[motion.css]] غيّر [[transform-origin]]، القلبة نفسها بقت حوالين الركن وطيّرت الفرع برّه الشاشة. [[transform-origin]] واحدة لكل التحويلات على العنصر، فالقلبة اتنقلت لجوه الرسمة.

**فخ في القياس نفسه:** لو بتقيس محليًا بـ Playwright والأرقام كلها فوق ٨٠٠ms، المشكلة غالبًا مش في الصفحة: Chrome على Windows بيدوّر على إعدادات proxy (WPAD) أول ما يفتح. جرّب [[--no-proxy-server]] الأول.

~~~text القياس من Chrome 159 (Windows، سيرفر محلي، وبالـ flag --no-proxy-server)
1. JS مقفول: html من غير كلاس js | [data-reveal] شفافيتهم: 1 | العدّادات: ١٢ ٣٨ ٤٬٥٠٠
2. LCP عادي:                 164ms  <h1> كل فنجان ليه قصة بتبدأ من
   LCP و story.js متمنوع:     216ms  <h1>   (الهيرو مش مستني الـ JS)
   LCP والحركة من opacity 0:  208ms  <h2> من المزرعة للفنجان
3. الخطوات: 4 من 4 ظهروا، وتأخيرهم 0s 0.09s 0.18s 0.27s
   العدّاد: ٤٬٥٠٠ ← ٠ ← ٢٢١ ← ٢٥٨ ← ٢٩٤ ← ١٬٠٩٦ … ٤٬٥٠٠ | أرقام سالبة: 0
   أثناء العد: aria-hidden=true + sr-only:٤٬٥٠٠
   عرض الصندوق في كل الـ frames: 301.5px | الحرف الشمال ثابت عند 155.5
   marquee: hover ← paused | focus على لينك جواه ← paused | لينكات بتاخد Tab: 5 من 10
   axe: 0
4. reduce: getAnimations().length = 0 | العدّادات: ١٢ ٣٨ ٤٬٥٠٠ | النسخة التانية: display none

Lighthouse 13.9.1 (موبايل): Performance 100، Accessibility 100، LCP 0.9 s (<h1>)، CLS 0، TBT 20 ms
الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~` },
        { lvl: "متوسط",
          dir: "menu-book",
          t: R`منيو مطعم بيتقلب زي الكتاب`,
          site: 1,
          pic: "menu-book",
          what: R`«سفرة» مطعم (متخيل)، ومنيوه كتاب محطوط على طبلية خشب، حواليه العيش والشاي. الصفحة جاهزة، بس الورقات مفرودة تحت بعض. لمّهم في كتاب بيتقلب:
• [[css/book.css]]: الحاوية [[perspective: 2400px]]، وكل ورقة [[transform-style: preserve-3d]] ليها وش وضهر [[backface-visibility: hidden]]، وبتتقلب بـ [[rotateY(-180deg)]] حوالين الكعب. في العربي الكتاب بيفتح من الناحية التانية ([[transform-origin]] بيتقلب مع [[dir]] بمتغير).
• [[js/book.js]]: زرارين «اللي بعدها» و«اللي قبلها» والأسهم في الكيبورد، و [[aria-live]] بيقول رقم الصفحة.
الكتاب ٣ ورقات = ٦ صفحات، ونسبته جاهزة في متغير [[--shape]] (بتتغير على الموبايل).`,
          tree: R`menu-book/ | فولدر موقع المطعم
  index.html | الصفحة والمنيو كله نص. جاهزة | المنيو نص مش صورة: سعر يتغير في ثانية، والبحث وقارئ الشاشة بيقروه
  css/ | ملفات الشكل، في ملفين
    page.css | الطبلية والكليم وشكل الصفحات. جاهز ومتلمسهوش
    book.css | الورقات والكعب واللفة. انت اللي بتعمله | الكتاب بميكانيكته في ملف لوحده: تنقله لأي منيو تاني من غير ما تنقل ألوان «سفرة»
  js/ | السكربت
    book.js | الزراير والأسهم ومين فوق مين. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    cover.svg | زخرفة الغلاف
    fetar.svg | رسمة فوق صفحة الفطار
    grill.svg | المشويات
    tagen.svg | الطواجن
    sweets.svg | الحلو
    drinks.svg | المشروبات
    table.svg | الطبلية
    kilim.svg | الكليم، بلاطة بتتكرر
    side-bread.svg | العيش والليمون على يمين الكتاب
    side-tea.svg | الشاي والزيتون على شماله
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/book.css]] و [[js/book.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>منيو «سفرة»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/book.css">
<script src="js/book.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="42" height="42">سفرة</a>
    <nav aria-label="الموقع">
      <a href="#menu" aria-current="true">المنيو</a>
      <a href="#today">طبق النهارده</a>
      <a href="#visit">المواعيد</a>
    </nav>
    <a class="call" href="tel:+200000000000">احجز ترابيزة</a>
  </div>
</header>

<main>
  <div class="table" id="menu">
    <div class="ribbon">
      <h1>منيو «سفرة»</h1>
      <p>اقلب بالزراير، أو دوس على الكتاب وقلّب بالأسهم.</p>
    </div>

    <div class="setting">
      <img class="side" src="images/side-bread.svg" alt="" width="200" height="480">
      <section class="book" aria-label="المنيو" aria-roledescription="كتاب" tabindex="0">
        <!-- 3 sheets = 6 pages. Each sheet: its front is the page you see first, its back is the page after it -->
        <div class="sheet">
          <div class="page front cover">
            <img src="images/cover.svg" alt="" width="300" height="300">
            <p class="name">سفرة</p>
            <p>أكل بيتي، من الفرن للترابيزة</p>
          </div>
          <div class="page back">
            <img src="images/fetar.svg" alt="" width="320" height="130">
            <h2>الفطار</h2>
            <ul><li>فول بالزيت الحار <b>٣٥ ج</b></li><li>طعمية محشية <b>٢٠ ج</b></li><li>بيض بالبسطرمة <b>٧٥ ج</b></li><li>فطير مشلتت وعسل <b>٩٠ ج</b></li></ul>
            <span class="n">٢</span>
          </div>
        </div>
        <div class="sheet">
          <div class="page front">
            <img src="images/grill.svg" alt="" width="320" height="130">
            <h2>المشويات</h2>
            <ul><li>كفتة <b>١٨٠ ج</b></li><li>ريش ضاني <b>٣٢٠ ج</b></li><li>فراخ مشوية نص <b>١٥٠ ج</b></li><li>طرب <b>٢٢٠ ج</b></li></ul>
            <span class="n">٣</span>
          </div>
          <div class="page back">
            <img src="images/tagen.svg" alt="" width="320" height="130">
            <h2>الطواجن</h2>
            <ul><li>بامية باللحمة <b>١٧٠ ج</b></li><li>ملوخية بالأرانب <b>١٩٠ ج</b></li><li>رز معمّر <b>٩٥ ج</b></li><li>مسقعة <b>٨٠ ج</b></li></ul>
            <span class="n">٤</span>
          </div>
        </div>
        <div class="sheet">
          <div class="page front">
            <img src="images/sweets.svg" alt="" width="320" height="130">
            <h2>الحلو</h2>
            <ul><li>أم علي <b>٧٠ ج</b></li><li>رز بلبن بالفرن <b>٥٠ ج</b></li><li>بسبوسة بالقشطة <b>٦٠ ج</b></li><li>كنافة بالمانجا <b>٨٥ ج</b></li></ul>
            <span class="n">٥</span>
          </div>
          <div class="page back">
            <img src="images/drinks.svg" alt="" width="320" height="130">
            <h2>المشروبات</h2>
            <ul><li>شاي بالنعناع <b>٢٠ ج</b></li><li>قهوة تركي <b>٣٥ ج</b></li><li>سوبيا <b>٣٠ ج</b></li><li>عرقسوس <b>٢٥ ج</b></li></ul>
            <span class="n">٦</span>
          </div>
        </div>
      </section>
      <img class="side" src="images/side-tea.svg" alt="" width="200" height="480">
    </div>

    <div class="controls">
      <button type="button" class="prev">اللي قبلها</button>
      <p class="status" aria-live="polite">صفحة ١ من ٦</p>
      <button type="button" class="next">اللي بعدها</button>
    </div>
  </div>

  <section class="today" id="today" aria-labelledby="today-t">
    <div class="wrap">
      <img src="images/tagen.svg" alt="" width="320" height="130">
      <div>
        <h2 id="today-t">طبق النهارده: بامية باللحمة</h2>
        <p>من الفرن الساعة ١ الضهر، ومعاه رز أبيض وعيش بلدي. بيخلص بدري.</p>
      </div>
      <p class="price">١٧٠ ج</p>
    </div>
  </section>

  <section class="visit" id="visit" aria-labelledby="visit-t">
    <div class="wrap">
      <h2 id="visit-t">مستنيينك</h2>
      <dl>
        <div><dt>الفطار</dt><dd>٨ الصبح لـ ١٢</dd></div>
        <div><dt>الغدا والعشا</dt><dd>١ الضهر لـ ١١ بالليل</dd></div>
        <div><dt>الجمعة</dt><dd>بنفتح بعد الصلاة</dd></div>
      </dl>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«سفرة» مطعم متخيل للتمرين.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: the table, the pages and their drawings. Nothing here moves. Don't edit it: the book is yours, in book.css.
   Before book.css the three sheets lie open, one after the other, and every price can be read */
*, *::before, *::after { box-sizing: border-box; }
:root { --ink: #2a1a10; --navy: #22335e; --brick: #9c2f1d; --gold: #e8b84a; --paper: #fdf6e6; --soft: #6b5237; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.6; color: var(--ink); background: var(--paper); }
h1, h2, p, ul, dl, dd { margin: 0; padding: 0; }
ul { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
.wrap { width: min(72rem, 100% - 2rem); margin-inline: auto; }
:focus-visible { outline: 3px solid var(--navy); outline-offset: 3px; border-radius: 4px; }

.top .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: 0 1.5rem; min-height: 4rem; }
.top a { color: inherit; text-decoration: none; }
.brand { display: flex; align-items: center; gap: 0.6rem; font-size: 1.6rem; font-weight: 800; }
.top nav { display: flex; flex-wrap: wrap; margin-inline: auto; }
.top nav a { padding: 0.6rem 0.8rem; }
.top nav a:hover, .top nav [aria-current] { color: var(--brick); text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.45em; }
.top .call { padding: 0.5rem 1.2rem; border-radius: 0.5rem; background: var(--brick); color: #fff; font-weight: 700; }
.top .call:hover { background: #7a2114; }

/* a round wooden table on a kilim, seen from above */
.table { padding-block: 0 1.25rem; overflow: hidden; background: url("../images/table.svg") 50% 56% / 78rem no-repeat, url("../images/kilim.svg") 50% 0 / 13rem; }
.ribbon { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 0 1rem; width: fit-content; max-width: 100%; margin-inline: auto; padding: 0.5rem 1.75rem 0.7rem; background: var(--paper); clip-path: polygon(0 0, 100% 0, calc(100% - 1rem) 100%, 1rem 100%); text-align: center; }
.ribbon h1 { font-size: 1.45rem; }
.ribbon p { color: var(--soft); }
.setting { display: grid; grid-template-columns: 1fr minmax(0, 45rem) 1fr; align-items: center; gap: 1.5rem; width: min(74rem, 100% - 2rem); margin-inline: auto; padding-block: 1.25rem 1rem; }
.side { width: 11.5rem; justify-self: center; }

.book { --shape: 3 / 2; display: grid; gap: 1rem; border-radius: 0.4rem; }
.book:focus-visible { outline: 4px solid #fff; box-shadow: 0 0 0 9px var(--navy); }
.sheet { display: grid; grid-template-columns: 1fr 1fr; }
.page { position: relative; display: grid; align-content: start; gap: 0.35rem; padding: 1.1rem 1.4rem 2.8rem; background: var(--paper); box-shadow: inset 0 0 0 1px #d9c6a0; overflow: hidden; font-size: 1.05rem; }
.page::after { content: ""; position: absolute; inset-block: 0; width: 1.6rem; background: linear-gradient(90deg, #6b523700, #6b523738); }   /* the page bends into the spine */
.page.front::after { inset-inline-start: 0; }
.page.back::after { inset-inline-end: 0; transform: scaleX(-1); }
.page h2 { margin-block-start: 0.2rem; font-size: 1.5rem; line-height: 1.4; color: var(--brick); }
.page li { display: flex; justify-content: space-between; gap: 0.5rem; padding-block: 0.45em; border-block-end: 2px dotted #cbb48c; }
.page b { white-space: nowrap; }
.page .n { position: absolute; inset-block-end: 0.6rem; inset-inline: 0; text-align: center; color: var(--soft); }
.cover { align-content: center; justify-items: center; background: #22335e; color: #fff; text-align: center; box-shadow: inset 0 0 0 0.6rem #22335e, inset 0 0 0 0.75rem var(--gold); }
.cover img { width: 15rem; }
.cover .name { font-size: 3rem; font-weight: 800; line-height: 1.3; color: var(--gold); }

.controls { display: flex; align-items: center; justify-content: center; gap: 1rem; }
.controls button { min-width: 8.5rem; padding: 0.6rem 1.2rem; border: 0; border-radius: 0.5rem; background: var(--navy); color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
.controls button:hover { background: #152142; }
.controls button:disabled { background: #e5d2ae; color: #7a6244; cursor: default; }
.status { min-width: 11.5rem; padding: 0.55rem 0.75rem; border-radius: 0.5rem; background: var(--paper); font-weight: 700; text-align: center; }

.today { background: #f6dfae; }
.today .wrap { display: grid; grid-template-columns: 18rem 1fr auto; align-items: center; gap: 0.5rem 2rem; padding-block: 1.75rem; }
.today h2, .visit h2 { font-size: 1.7rem; line-height: 1.4; }
.today p { font-size: 1.1rem; }
.today .price { font-size: 2.6rem; font-weight: 800; color: var(--brick); }
.visit { background: var(--navy); color: #fff; }
.visit .wrap { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 1rem 3rem; padding-block: 2rem; }
.visit dl { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1rem 2rem; }
.visit dt { color: var(--gold); font-weight: 700; }
.visit dd { font-size: 1.15rem; }
.foot { padding-block: 1.1rem; font-size: 0.95rem; color: var(--soft); }

@media (max-width: 68rem) {
  .side { display: none; }
  .setting { grid-template-columns: minmax(0, 45rem); justify-content: center; }
}
@media (max-width: 40rem) {
  .top .wrap { padding-block-start: 0.5rem; justify-content: space-between; }
  .top nav { order: 3; width: 100%; margin: 0 -0.8rem; }
  .table { background-size: 60rem, 9rem; }
  .book { --shape: 7 / 8; }                     /* taller pages: the prices stay readable */
  .page { padding: 0.75rem 0.8rem 2.4rem; font-size: 0.86rem; }
  .page h2 { font-size: 1.2rem; }
  .cover { padding-inline: 1.5rem; }
  .cover img { width: 8.5rem; }
  .cover .name { font-size: 2.1rem; }
  .controls { gap: 0.5rem; padding-inline: 1rem; }
  .controls button { min-width: 0; flex: 1; padding-inline: 0.5rem; }
  .status { min-width: 9.8rem; padding-inline: 0.4rem; font-size: 0.95rem; }
  .today .wrap, .visit .wrap { grid-template-columns: 1fr; }
}
@media (max-width: 22rem) { .book { --shape: 3 / 4; } }
~~~

~~~svg images/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><g transform="translate(150 150)"><g transform="rotate(0)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(22.5)"/><g transform="rotate(45)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(67.5)"/><g transform="rotate(90)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(112.5)"/><g transform="rotate(135)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(157.5)"/><g transform="rotate(180)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(202.5)"/><g transform="rotate(225)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(247.5)"/><g transform="rotate(270)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(292.5)"/><g transform="rotate(315)"><path d="M0-104c10-14 10-26 0-38-10 12-10 24 0 38z" fill="#e8b84a"/><path d="M0-104c-20-4-28-16-26-28 14 2 24 12 26 28zM0-104c20-4 28-16 26-28-14 2-24 12-26 28z" fill="none" stroke="#e8b84a" stroke-width="2.500"/></g><circle r="4" cy="-126" fill="#e8b84a" transform="rotate(337.5)"/><circle r="96" fill="none" stroke="#e8b84a" stroke-width="3"/><circle r="88" fill="#f8efdc"/><circle r="64" fill="none" stroke="#1c2b52" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/><circle r="52" fill="#e9dcc0"/><path d="M-30-44v24a9 9 0 0 0 18 0v-24M-21-44V44" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#9c2f1d" stroke-width="6"/><ellipse cx="22" cy="-26" rx="13" ry="19" fill="#9c2f1d"/><path d="M22-10V44" stroke="#9c2f1d" stroke-width="6" stroke-linecap="round"/></g></svg>
~~~

~~~svg images/fetar.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130"><path d="M14 118h292" stroke="#e2c9a0" stroke-width="5" stroke-linecap="round"/><path d="M62 60c0-10 6-14 6-24h44c0 10 6 14 6 24 14 10 18 22 18 34 0 14-8 22-16 24H60c-8-2-16-10-16-24 0-12 4-24 18-34z" fill="#c98b3a"/><path d="M96 36h16c0 10 6 14 6 24 14 10 18 22 18 34 0 14-8 22-16 24H92c18-20 18-60 4-82z" fill="#a56a22"/><path d="M62 30h56v8H62z" fill="#8a5518"/><path d="M58 88c14 8 50 8 64 0" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#f0c777" stroke-width="4"/><path d="M56 74c-2 8-4 14-2 22" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#f0c777" stroke-width="5"/><path d="M100 30l34-24" stroke="#8a5518" stroke-width="7" stroke-linecap="round"/><ellipse cx="226" cy="112" rx="66" ry="9" fill="#1c2b52"/><ellipse cx="226" cy="108" rx="66" ry="9" fill="#33477e"/><g fill="#8a4f1d"><circle cx="196" cy="92" r="16"/><circle cx="226" cy="94" r="16"/><circle cx="256" cy="92" r="16"/><circle cx="211" cy="72" r="16"/><circle cx="241" cy="72" r="16"/></g><path d="M241 56a16 16 0 0 1 8 30c-14 0-20-18-8-30z" fill="#6fa14a"/><g fill="#e9c98f"><circle cx="190" cy="86" r="1.800"/><circle cx="198" cy="94" r="1.800"/><circle cx="206" cy="68" r="1.800"/><circle cx="214" cy="76" r="1.800"/><circle cx="222" cy="90" r="1.800"/><circle cx="230" cy="98" r="1.800"/><circle cx="253" cy="88" r="1.800"/><circle cx="261" cy="96" r="1.800"/></g><path transform="translate(84 20) scale(0.6)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/></svg>
~~~

~~~svg images/grill.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130"><path d="M26 96h268l-14 24H40z" fill="#2b2320"/><path d="M26 96h268l-3 6H29z" fill="#4a3d38"/><g fill="#e0561f"><path d="M48 96l10-8 14 8zM88 96l12-9 16 9zM136 96l12-8 14 8zM182 96l12-9 16 9zM230 96l12-8 16 8z"/></g><g fill="#f6b23c"><path d="M56 96l5-4 6 4zM98 96l5-4 7 4zM146 96l4-4 6 4zM192 96l5-4 7 4zM240 96l5-4 6 4z"/></g><path d="M6 44h308" stroke="#8d8782" stroke-width="4" stroke-linecap="round"/><path d="M6 44h26" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/><rect x="52" y="31" width="24" height="26" rx="6" fill="#8a3d1c"/><path d="M57 38h13M57 48h13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5d260f" stroke-width="3"/><rect x="78" y="33" width="10" height="22" rx="4" fill="#d0402b"/><rect x="90" y="34" width="7" height="20" rx="3" fill="#f3e2c4"/><rect x="102" y="31" width="24" height="26" rx="6" fill="#8a3d1c"/><path d="M107 38h13M107 48h13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5d260f" stroke-width="3"/><rect x="128" y="33" width="10" height="22" rx="4" fill="#6fa14a"/><rect x="140" y="34" width="7" height="20" rx="3" fill="#f3e2c4"/><rect x="152" y="31" width="24" height="26" rx="6" fill="#8a3d1c"/><path d="M157 38h13M157 48h13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5d260f" stroke-width="3"/><rect x="178" y="33" width="10" height="22" rx="4" fill="#d0402b"/><rect x="190" y="34" width="7" height="20" rx="3" fill="#f3e2c4"/><rect x="202" y="31" width="24" height="26" rx="6" fill="#8a3d1c"/><path d="M207 38h13M207 48h13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5d260f" stroke-width="3"/><rect x="228" y="33" width="10" height="22" rx="4" fill="#6fa14a"/><rect x="240" y="34" width="7" height="20" rx="3" fill="#f3e2c4"/><rect x="252" y="31" width="24" height="26" rx="6" fill="#8a3d1c"/><path d="M257 38h13M257 48h13" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#5d260f" stroke-width="3"/><rect x="278" y="33" width="10" height="22" rx="4" fill="#d0402b"/><rect x="290" y="34" width="7" height="20" rx="3" fill="#f3e2c4"/><path d="M6 66h308" stroke="#8d8782" stroke-width="4" stroke-linecap="round"/><path d="M6 66h26" stroke="#5a3a22" stroke-width="7" stroke-linecap="round"/><rect x="60" y="54" width="62" height="24" rx="12" fill="#a2522a"/><path d="M70 61h40M74 70h34" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#6e3014" stroke-width="3"/><rect x="130" y="54" width="62" height="24" rx="12" fill="#a2522a"/><path d="M140 61h40M144 70h34" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#6e3014" stroke-width="3"/><rect x="200" y="54" width="62" height="24" rx="12" fill="#a2522a"/><path d="M210 61h40M214 70h34" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#6e3014" stroke-width="3"/><path transform="translate(96 24) scale(0.8)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/><path transform="translate(196 24) scale(0.8)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/></svg>
~~~

~~~svg images/tagen.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130"><path d="M14 118h292" stroke="#e2c9a0" stroke-width="5" stroke-linecap="round"/><g transform="translate(74 118) scale(1)"><path d="M-46-46h92c0 28-14 46-28 46h-36c-14 0-28-18-28-46z" fill="#c65a34"/><path d="M14-46h32c0 28-14 46-28 46H2c14-10 16-28 12-46z" fill="#983c1d"/><path d="M-52-54h104v11H-52z" fill="#983c1d"/><path d="M-46-54c4-14 24-14 30-8 8-8 22-8 28 0 10-6 28-6 34 8z" fill="#7d1f16"/><g fill="#4f8a3a"><path d="M-34-58c-2-9 4-14 9-16 3 6 3 12 0 16zM-4-60c-2-9 4-14 9-16 3 6 3 12 0 16zM24-58c-2-9 4-14 9-16 3 6 3 12 0 16z"/></g><path d="M-40-34c2 10 6 18 12 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff5" stroke-width="5"/></g><g transform="translate(178 118) scale(1.12)"><path d="M-46-46h92c0 28-14 46-28 46h-36c-14 0-28-18-28-46z" fill="#b8472a"/><path d="M14-46h32c0 28-14 46-28 46H2c14-10 16-28 12-46z" fill="#872f16"/><path d="M-52-54h104v11H-52z" fill="#872f16"/><path d="M-46-54c6-10 86-10 92 0z" fill="#e8c070"/><path d="M-34-57c8-4 14-2 18 0M6-59c8-4 14-2 18 0" fill="none" stroke="#a8742c" stroke-width="4" stroke-linecap="round"/><path d="M-40-34c2 10 6 18 12 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff5" stroke-width="5"/></g><g transform="translate(270 118) scale(0.78)"><path d="M-46-46h92c0 28-14 46-28 46h-36c-14 0-28-18-28-46z" fill="#c65a34"/><path d="M14-46h32c0 28-14 46-28 46H2c14-10 16-28 12-46z" fill="#983c1d"/><path d="M-52-54h104v11H-52z" fill="#983c1d"/><path d="M-46-54c6-14 86-14 92 0z" fill="#3f6f2f"/><circle cx="-14" cy="-58" r="6" fill="#6fa14a"/><circle cx="12" cy="-58" r="6" fill="#6fa14a"/><path d="M-40-34c2 10 6 18 12 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fff5" stroke-width="5"/></g><path transform="translate(68 34) scale(0.8)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/><path transform="translate(172 38) scale(1)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/></svg>
~~~

~~~svg images/sweets.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130"><path d="M14 118h292" stroke="#e2c9a0" stroke-width="5" stroke-linecap="round"/><path d="M30 78h108c0 22-12 38-28 38H58c-16 0-28-16-28-38z" fill="#33477e"/><path d="M98 78h40c0 22-12 38-28 38H86c12-10 16-22 12-38z" fill="#1c2b52"/><path d="M30 78c6-16 28-14 34-8 8-10 26-10 34 0 10-8 34-6 40 8z" fill="#f3d9a0"/><g fill="#a86a2a"><ellipse cx="58" cy="70" rx="7" ry="4" transform="rotate(-20 58 70)"/><ellipse cx="84" cy="66" rx="7" ry="4" transform="rotate(16 84 66)"/><ellipse cx="112" cy="70" rx="7" ry="4"/></g><g fill="#6fa14a"><circle cx="72" cy="70" r="3"/><circle cx="98" cy="68" r="3"/></g><ellipse cx="232" cy="114" rx="62" ry="6" fill="#d9c29a"/><path d="M182 78h100v34H182z" fill="#e39a2e"/><path d="M182 78h100v9H182zM182 98h100v8H182z" fill="#c4761c"/><path d="M182 88h100v9H182z" fill="#fff3da"/><path d="M190 78c4-20 20-28 34-22-2 12-14 22-34 22zM222 78c2-20 16-30 32-26 0 14-12 26-32 26zM252 78c0-14 12-24 24-20 2 12-8 20-24 20z" fill="#f6b23c"/><path d="M196 74c6-10 14-14 22-14M228 74c6-12 14-17 22-18" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#fbd584" stroke-width="3"/><path d="M248 52c4-10 12-10 16-8-2 8-8 11-16 8z" fill="#4f8a3a"/><circle cx="246" cy="52" r="5" fill="#d0402b"/></svg>
~~~

~~~svg images/drinks.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 130"><path d="M14 118h292" stroke="#e2c9a0" stroke-width="5" stroke-linecap="round"/><path d="M44 50h54l-6 66H50z" fill="#f3e6cf" opacity=".7"/><path d="M46 66h50l-5 50H51z" fill="#a8431c"/><path d="M80 66h16l-5 50H78z" fill="#7d2d0f"/><path d="M50 64c-10-8-10-20-4-28 8 4 12 14 10 24 0-12 4-22 14-26 4 10 0 20-8 28z" fill="#4f8a3a"/><path d="M52 74v34" stroke="#e9a27f" stroke-width="4" stroke-linecap="round"/><ellipse cx="71" cy="117" rx="36" ry="5" fill="#d9c29a"/><path d="M142 70h48c4 18 2 34-6 46h-36c-8-12-10-28-6-46z" fill="#c98b3a"/><path d="M172 70h18c4 18 2 34-6 46h-18c10-14 10-30 6-46z" fill="#a56a22"/><ellipse cx="166" cy="70" rx="24" ry="6" fill="#3a2016"/><path d="M190 78l40-16" stroke="#3a2016" stroke-width="8" stroke-linecap="round"/><path transform="translate(160 58) scale(0.8)" d="M0 0c-7-9 7-14 0-24M12 0c-7-9 7-14 0-24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#cbb491" stroke-width="4"/><path d="M246 38h48l-7 78h-34z" fill="#fffaf0"/><path d="M248 54h44l-6 62h-32z" fill="#f7e7cf"/><path d="M276 54h16l-6 62h-14z" fill="#e6cfa8"/><path d="M280 38l10-26" stroke="#d0402b" stroke-width="5" stroke-linecap="round"/><g fill="#a86a2a"><circle cx="258" cy="62" r="2"/><circle cx="266" cy="58" r="2"/><circle cx="274" cy="63" r="2"/></g></svg>
~~~

~~~svg images/table.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200"><circle cx="600" cy="600" r="600" fill="#8a5426"/><circle cx="600" cy="592" r="592" fill="#b97a3c"/><circle cx="600" cy="592" r="560" fill="#c98b4a"/><g fill="none" stroke="#b6783a" stroke-width="5"><path d="M80 384.2V799.8"/><path d="M210 190.1V993.9"/><path d="M340 96V1088"/><path d="M470 47.3V1136.7"/><path d="M600 32V1152"/><path d="M730 47.3V1136.7"/><path d="M860 96V1088"/><path d="M990 190.1V993.9"/><path d="M1120 384.2V799.8"/></g><g fill="none" stroke="#d79d5e" stroke-width="4" stroke-linecap="round"><path d="M130 420c20 60-10 120 10 190M330 200c10 70-14 120 6 200M860 180c16 60-10 120 8 190M1060 460c14 60-12 110 6 170M330 760c10 60-10 110 6 160M860 800c16 60-10 90 6 150"/></g></svg>
~~~

~~~svg images/kilim.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><path fill="#9c2f1d" d="M0 0h240v240H0z"/><path fill="#22335e" d="M0 0h240v34H0zM0 120h240v34H0z"/><path d="M0 34h240v8H0zM0 112h240v8H0zM0 154h240v8H0zM0 232h240v8H0z" fill="#efd9ae"/><path d="M0 17l20-13 20 13-20 13zM40 17l20-13 20 13-20 13zM80 17l20-13 20 13-20 13zM120 17l20-13 20 13-20 13zM160 17l20-13 20 13-20 13zM200 17l20-13 20 13-20 13zM0 137l20-13 20 13-20 13zM40 137l20-13 20 13-20 13zM80 137l20-13 20 13-20 13zM120 137l20-13 20 13-20 13zM160 137l20-13 20 13-20 13zM200 137l20-13 20 13-20 13z" fill="#d9952f"/><path d="M10 17l10-7 10 7-10 7zM10 137l10-7 10 7-10 7zM50 17l10-7 10 7-10 7zM50 137l10-7 10 7-10 7zM90 17l10-7 10 7-10 7zM90 137l10-7 10 7-10 7zM130 17l10-7 10 7-10 7zM130 137l10-7 10 7-10 7zM170 17l10-7 10 7-10 7zM170 137l10-7 10 7-10 7zM210 17l10-7 10 7-10 7zM210 137l10-7 10 7-10 7z" fill="#efd9ae"/><path d="M0 77l40-30 40 30-40 30zM80 77l40-30 40 30-40 30zM160 77l40-30 40 30-40 30z" fill="#d9952f"/><path d="M14 77l26-20 26 20-26 20zM94 77l26-20 26 20-26 20zM174 77l26-20 26 20-26 20z" fill="#22335e"/><path d="M28 77l12-9 12 9-12 9zM108 77l12-9 12 9-12 9zM188 77l12-9 12 9-12 9z" fill="#efd9ae"/><path d="M0 214L20 178L40 214L60 178L80 214L100 178L120 214L140 178L160 214L180 178L200 214L220 178L240 214" fill="none" stroke="#efd9ae" stroke-width="7"/><path d="M0 226L20 190L40 226L60 190L80 226L100 190L120 226L140 190L160 226L180 190L200 226L220 190L240 226" fill="none" stroke="#d9952f" stroke-width="5"/></svg>
~~~

~~~svg images/side-bread.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 480"><g transform="translate(94 110)"><g fill="#0002"><circle cx="6" cy="8" r="76"/></g><circle r="76" fill="#d9a458"/><circle r="68" fill="#e8bd78"/><g fill="#b97a3c"><ellipse cx="-24" cy="-22" rx="17" ry="11"/><ellipse cx="20" cy="-34" rx="12" ry="8"/><ellipse cx="30" cy="8" rx="18" ry="12"/><ellipse cx="-14" cy="26" rx="20" ry="11"/><ellipse cx="-44" cy="8" rx="9" ry="7"/><ellipse cx="14" cy="46" rx="9" ry="6"/></g><g fill="#f4d79f"><circle cx="0" cy="-6" r="6"/><circle cx="-34" cy="-44" r="4"/><circle cx="48" cy="-22" r="4"/></g></g><g transform="translate(120 200)"><circle cx="6" cy="8" r="66" fill="#0002"/><circle r="66" fill="#cf974c"/><circle r="58" fill="#e2b46c"/><g fill="#b0702f"><ellipse cx="-18" cy="-10" rx="15" ry="10"/><ellipse cx="22" cy="12" rx="16" ry="11"/><ellipse cx="-10" cy="28" rx="12" ry="8"/><ellipse cx="20" cy="-28" rx="10" ry="7"/></g></g><g transform="translate(76 372)"><circle cx="5" cy="8" r="60" fill="#0002"/><circle r="60" fill="#f8efdc"/><circle r="60" fill="none" stroke="#9c2f1d" stroke-width="6"/><g transform="translate(-18 -12) rotate(0)"><circle r="24" fill="#e8b52a"/><circle r="20" fill="#fff6cf"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(0)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(60)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(120)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(180)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(240)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(300)"/></g><g transform="translate(20 4) rotate(24)"><circle r="24" fill="#e8b52a"/><circle r="20" fill="#fff6cf"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(0)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(60)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(120)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(180)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(240)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(300)"/></g><g transform="translate(-10 26) rotate(50)"><circle r="24" fill="#e8b52a"/><circle r="20" fill="#fff6cf"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(0)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(60)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(120)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(180)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(240)"/><path d="M0-2l-7-14a16 16 0 0 1 14 0z" fill="#f4d04a" transform="rotate(300)"/></g></g></svg>
~~~

~~~svg images/side-tea.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 480"><g transform="translate(92 86)"><circle cx="5" cy="8" r="62" fill="#0002"/><circle r="62" fill="#f8efdc"/><circle r="62" fill="none" stroke="#22335e" stroke-width="6"/><circle r="50" fill="none" stroke="#d9952f" stroke-width="3" stroke-dasharray="4 9"/><circle r="36" fill="#fff8"/><circle r="33" fill="#8f3412"/><circle r="33" fill="none" stroke="#fffaf0" stroke-width="4"/><path d="M-14 8c-10-10-6-22 4-26 8 6 8 16 2 24 6-8 16-10 24-4-2 10-14 14-22 8z" fill="#5c9a44"/></g><g transform="translate(150 250) rotate(12)"><ellipse cx="3" cy="-46" rx="17" ry="26" fill="#0002"/><path d="M-4-26h8l4 110a8 8 0 0 1-16 0z" fill="#d8d3c8"/><ellipse cy="-50" rx="17" ry="26" fill="#ebe7dd"/><ellipse cx="2" cy="-48" rx="11" ry="19" fill="#c3bdb0"/></g><g transform="translate(82 392)"><circle cx="5" cy="8" r="68" fill="#0002"/><circle r="68" fill="#33477e"/><circle r="56" fill="#22335e"/><g transform="translate(-26 -20)"><ellipse rx="14" ry="12" fill="#7d8f3a"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(2 -30)"><ellipse rx="14" ry="12" fill="#5b2440"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(28 -14)"><ellipse rx="14" ry="12" fill="#7d8f3a"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(-34 10)"><ellipse rx="14" ry="12" fill="#5b2440"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(-6 -2)"><ellipse rx="14" ry="12" fill="#8da243"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(22 14)"><ellipse rx="14" ry="12" fill="#5b2440"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(-14 28)"><ellipse rx="14" ry="12" fill="#7d8f3a"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(12 36)"><ellipse rx="14" ry="12" fill="#8da243"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g><g transform="translate(38 8)"><ellipse rx="14" ry="12" fill="#8da243"/><circle cx="-4" cy="-4" r="3" fill="#fff6"/><circle cx="6" cy="2" r="2.500" fill="#0005"/></g></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="#c98b4a"/><circle cx="24" cy="24" r="17" fill="#f8efdc"/><path d="M17 13v7a3 3 0 0 0 6 0v-7M20 13v22" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="#9c2f1d" stroke-width="2.500"/><ellipse cx="30" cy="18" rx="4" ry="6" fill="#9c2f1d"/><path d="M30 22v13" stroke="#9c2f1d" stroke-width="2.500" stroke-linecap="round"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[menu-book.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd menu-book
mkdir js
ni css/book.css, js/book.js
code .
~~~

~~~bash
cd menu-book
mkdir js
touch css/book.css js/book.js
code .
~~~

**٣. افتح [[index.html]].** ٣ ورقات مفرودة تحت بعض، وكل ورقة وشها يمين وضهرها شمال. كل الأسعار مقرية، والزراير لسه مبتعملش حاجة.

**٤. الـ CSS الأول، وجرّبه من غير JavaScript:** حط الورقات فوق بعض، وبعدها الوش والضهر. ومن DevTools زوّد كلاس [[turned]] على أول [[.sheet]] بإيدك: الغلاف لازم يتقلب **ناحية اليمين** ويبان «الفطار». لو ده مظبوط، السكربت كله شغلانته يزوّد الكلاس ده.

**٥. وانت بتكتب [[book.js]]،** امشي لحد آخر صفحة وارجع لحد الغلاف. أغلب الأخطاء (ورقة بتعدّي من تحت، أو صفحة غلط فوق) بتبان في الرجوع مش في المشي لقدام.`,
          done: R`الصفحات بتتقلب بالزراير والأسهم في الاتجاهين، وفي العربي من اليمين للشمال صح، ومفيش وش معكوس بيبان، و reduced motion بيبدّل الصفحات من غير لف، وقارئ الشاشة بيقول «صفحة ٢ و ٣ من ٦». وعلى موبايل 390 كل سعر مقري.`,
          sol: R`~~~css css/book.css
/* 1. the book: two pages wide; the depth of the turn comes from perspective */
.book {
  --origin: left;   --turn: -180deg;      /* a left-to-right book: the spine is on the left of each sheet */
  position: relative; aspect-ratio: var(--shape); perspective: 2400px;
}
[dir="rtl"] .book { --origin: right; --turn: 180deg; }   /* an Arabic book opens the other way */

/* 2. the closed sheets lie on the far side of the spine and turn over it:
   left half in Arabic, right half in English (inset-inline-start: 50% follows dir) */
.sheet {
  position: absolute; inset-block: 0; inset-inline-start: 50%; width: 50%;
  transform-origin: var(--origin) center;
  transform-style: preserve-3d;
  transition: transform 0.9s cubic-bezier(0.45, 0.05, 0.25, 1);
}
.sheet.turned { transform: rotateY(var(--turn)); }

/* 3. two faces on each sheet; the back one is already turned, and neither shows its back side */
.page { position: absolute; inset: 0; -webkit-backface-visibility: hidden; backface-visibility: hidden; }
.page.back { transform: rotateY(180deg); }

/* 4. reduced motion: the page changes, nothing turns */
@media (prefers-reduced-motion: reduce) {
  .sheet { transition: none; }
}
~~~

~~~js js/book.js
const book = document.querySelector(".book");
const sheets = [...book.querySelectorAll(".sheet")];
const prev = document.querySelector(".prev"), next = document.querySelector(".next");
const status = document.querySelector(".status");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const ar = n => n.toLocaleString("ar-EG");
const total = sheets.length * 2;
let turned = 0;                                  // how many sheets are on the other side

// who is on top: unturned sheets, the first one highest; turned sheets, the last one turned highest
function settle(sheet, i) {
  sheet.style.zIndex = sheet.classList.contains("turned") ? i + 1 : sheets.length - i;
}
sheets.forEach(settle);

function show() {
  // the pages you see: 1 alone, then 2–3, 4–5, then 6 alone
  const left = turned * 2, right = turned * 2 + 1;
  const pages = [left, right].filter(n => n >= 1 && n <= total);
  status.textContent = "صفحة " + pages.map(ar).join(" و ") + " من " + ar(total);
  prev.disabled = turned === 0;
  next.disabled = turned === sheets.length;
}

function turn(i, forward) {
  const sheet = sheets[i];
  sheet.style.zIndex = 100;                      // the turning sheet passes over all the others
  sheet.classList.toggle("turned", forward);
  if (reduce.matches) settle(sheet, i);          // no transition = no transitionend
  else sheet.addEventListener("transitionend", () => settle(sheet, i), { once: true });
}

function go(step) {
  if (step > 0 && turned < sheets.length) turn(turned++, true);
  if (step < 0 && turned > 0) turn(--turned, false);
  show();
}

next.addEventListener("click", () => go(1));
prev.addEventListener("click", () => go(-1));

// arrows follow the reading direction: in Arabic the next page is to the left
book.addEventListener("keydown", e => {
  const rtl = getComputedStyle(book).direction === "rtl";
  const dir = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key];
  if (!dir) return;
  e.preventDefault();
  go(dir);
});
show();
~~~

~~~view 1060 1370 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>منيو «سفرة»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/book.css">
<script src="js/book.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="42" height="42">سفرة</a>
    <nav aria-label="الموقع">
      <a href="#menu" aria-current="true">المنيو</a>
      <a href="#today">طبق النهارده</a>
      <a href="#visit">المواعيد</a>
    </nav>
    <a class="call" href="tel:+200000000000">احجز ترابيزة</a>
  </div>
</header>

<main>
  <div class="table" id="menu">
    <div class="ribbon">
      <h1>منيو «سفرة»</h1>
      <p>اقلب بالزراير، أو دوس على الكتاب وقلّب بالأسهم.</p>
    </div>

    <div class="setting">
      <img class="side" src="images/side-bread.svg" alt="" width="200" height="480">
      <section class="book" aria-label="المنيو" aria-roledescription="كتاب" tabindex="0">
        <!-- 3 sheets = 6 pages. Each sheet: its front is the page you see first, its back is the page after it -->
        <div class="sheet">
          <div class="page front cover">
            <img src="images/cover.svg" alt="" width="300" height="300">
            <p class="name">سفرة</p>
            <p>أكل بيتي، من الفرن للترابيزة</p>
          </div>
          <div class="page back">
            <img src="images/fetar.svg" alt="" width="320" height="130">
            <h2>الفطار</h2>
            <ul><li>فول بالزيت الحار <b>٣٥ ج</b></li><li>طعمية محشية <b>٢٠ ج</b></li><li>بيض بالبسطرمة <b>٧٥ ج</b></li><li>فطير مشلتت وعسل <b>٩٠ ج</b></li></ul>
            <span class="n">٢</span>
          </div>
        </div>
        <div class="sheet">
          <div class="page front">
            <img src="images/grill.svg" alt="" width="320" height="130">
            <h2>المشويات</h2>
            <ul><li>كفتة <b>١٨٠ ج</b></li><li>ريش ضاني <b>٣٢٠ ج</b></li><li>فراخ مشوية نص <b>١٥٠ ج</b></li><li>طرب <b>٢٢٠ ج</b></li></ul>
            <span class="n">٣</span>
          </div>
          <div class="page back">
            <img src="images/tagen.svg" alt="" width="320" height="130">
            <h2>الطواجن</h2>
            <ul><li>بامية باللحمة <b>١٧٠ ج</b></li><li>ملوخية بالأرانب <b>١٩٠ ج</b></li><li>رز معمّر <b>٩٥ ج</b></li><li>مسقعة <b>٨٠ ج</b></li></ul>
            <span class="n">٤</span>
          </div>
        </div>
        <div class="sheet">
          <div class="page front">
            <img src="images/sweets.svg" alt="" width="320" height="130">
            <h2>الحلو</h2>
            <ul><li>أم علي <b>٧٠ ج</b></li><li>رز بلبن بالفرن <b>٥٠ ج</b></li><li>بسبوسة بالقشطة <b>٦٠ ج</b></li><li>كنافة بالمانجا <b>٨٥ ج</b></li></ul>
            <span class="n">٥</span>
          </div>
          <div class="page back">
            <img src="images/drinks.svg" alt="" width="320" height="130">
            <h2>المشروبات</h2>
            <ul><li>شاي بالنعناع <b>٢٠ ج</b></li><li>قهوة تركي <b>٣٥ ج</b></li><li>سوبيا <b>٣٠ ج</b></li><li>عرقسوس <b>٢٥ ج</b></li></ul>
            <span class="n">٦</span>
          </div>
        </div>
      </section>
      <img class="side" src="images/side-tea.svg" alt="" width="200" height="480">
    </div>

    <div class="controls">
      <button type="button" class="prev">اللي قبلها</button>
      <p class="status" aria-live="polite">صفحة ١ من ٦</p>
      <button type="button" class="next">اللي بعدها</button>
    </div>
  </div>

  <section class="today" id="today" aria-labelledby="today-t">
    <div class="wrap">
      <img src="images/tagen.svg" alt="" width="320" height="130">
      <div>
        <h2 id="today-t">طبق النهارده: بامية باللحمة</h2>
        <p>من الفرن الساعة ١ الضهر، ومعاه رز أبيض وعيش بلدي. بيخلص بدري.</p>
      </div>
      <p class="price">١٧٠ ج</p>
    </div>
  </section>

  <section class="visit" id="visit" aria-labelledby="visit-t">
    <div class="wrap">
      <h2 id="visit-t">مستنيينك</h2>
      <dl>
        <div><dt>الفطار</dt><dd>٨ الصبح لـ ١٢</dd></div>
        <div><dt>الغدا والعشا</dt><dd>١ الضهر لـ ١١ بالليل</dd></div>
        <div><dt>الجمعة</dt><dd>بنفتح بعد الصلاة</dd></div>
      </dl>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«سفرة» مطعم متخيل للتمرين.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** كتاب كحلي ودهبي على طبلية. الغلاف في الشمال، ومكان الصفحة اليمين فاضي. «اللي بعدها» بيرفع الغلاف ويقلبه ناحية اليمين، ويظهر «الفطار» يمين و «المشويات» شمال. وتحت مكتوب «صفحة ٢ و ٣ من ٦».

**٣ ورقات = ٦ صفحات:** كل [[.sheet]] ليها وش وضهر. الوش هو الصفحة اللي بتشوفها الأول، والضهر الصفحة اللي بعدها. لما الورقة تتقلب، ضهرها بيبقى الصفحة اللي على الناحية التانية.

**الاتجاه بمتغيرين بس:**
- [[--origin]] (الكعب) و [[--turn]] (اتجاه اللفة): في الإنجليزي [[left]] و [[-180deg]]، وفي العربي [[[dir="rtl"] .book]] بيقلبهم [[right]] و [[180deg]].
- الورقات المقفولة مكانها [[inset-inline-start: 50%]]: في العربي ده النص الشمال، وفي الإنجليزي النص اليمين، من غير ولا سطر زيادة.

**مين فوق مين:** الورقات المقفولة الأولى فوق، واللي اتقلبت آخر واحدة فوق. والورقة **وهي بتلف** [[z-index: 100]]، وبعد [[transitionend]] بترجع لمكانها.

**لو نسيت سطر، هتشوف إيه (اتجرّبوا واحد واحد):**

- **من غير سطر الاتجاه ([[[dir="rtl"] .book]]):** الغلاف بيلف حوالين حرفه الشمال، والصفحة بتخرج برّه الكتاب من الشمال ونصها مقطوع برّه الشاشة.
- **من غير [[backface-visibility]]:** قبل ما تدوس أي زرار، اللي باين في الشمال هو «الفطار» معكوس زي المراية بدل الغلاف.
- **من غير [[z-index: 100]]:** لقدام شكله مظبوط. ارجع للغلاف، هيعدّي **من تحت** «المشويات» ويظهر فجأة في الآخر.
- **من غير [[if (reduce.matches)]]:** مع reduced motion مفيش transition، فمفيش [[transitionend]]، فالورقة بتفضل على 100. امشي صفحتين وارجع صفحتين: مكتوب «صفحة ١ من ٦» واللي باين «المشويات»، والغلاف تحتها.

**الأسهم:** في العربي الصفحة الجاية على الشمال، فـ ← = «اللي بعدها». الكود بيقرا [[direction]] من الكتاب نفسه.

**[[aria-live="polite"]]:** «صفحة ٢ و ٣ من ٦» بتتقري بعد كل قلبة.

**كل الصفحات بتتقري لقارئ الشاشة:** المنيو كله نص، فقراية كل الصفحات مفيدة. الكتاب شكل للعين بس.

**على الموبايل:** [[--shape]] بيبقى 7 / 8 بدل 3 / 2. نفس الكتاب، بس صفحاته أطول، فالكلام يفضل مقري من غير ما تلمس [[book.css]].

~~~text القياس من Chrome 159 (أنهي صفحة مرسومة في نص كل ناحية، بـ elementsFromPoint)
dir=rtl:
  البداية:   صفحة ١ من ٦      ← شمال: غلاف | يمين: فاضي   (prev disabled)
  next:      صفحة ٢ و ٣ من ٦  ← شمال: المشويات | يمين: الفطار
  next:      صفحة ٤ و ٥ من ٦  ← شمال: الحلو | يمين: الطواجن
  next:      صفحة ٦ من ٦      ← شمال: فاضي | يمين: المشروبات   (next disabled)
  prev:      صفحة ٤ و ٥ من ٦
  ArrowRight: صفحة ٢ و ٣ من ٦ | ArrowLeft: صفحة ٤ و ٥ من ٦
dir=ltr (نفس الكود):
  البداية: شمال: فاضي | يمين: غلاف
  next: شمال: الفطار | يمين: المشويات   … الصفحة ٦ على الشمال
٣ ضغطات ورا بعض من غير انتظار: صفحة ٦، و z-index = 1، 2، 3
next وبعد 300ms prev (قلبة اتقطعت في نصها): رجع للغلاف، و z-index = 3، 2، 1
reduce: بعد next على طول الصفحة اتغيرت، و getAnimations().length = 0
لقطات وسط اللفة (100 لـ 900ms): الورقة بتترفع والكلام مقري صح في كل لقطة، مفيش وش معكوس
عرض 320 و 390 و 768 و 1200: مفيش scroll بالعرض، ومفيش صفحة كلامها مقصوص
axe: 0   الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~` },
        { lvl: "كبير",
          dir: "effects-lab",
          t: R`معمل التأثيرات`,
          site: 1,
          pic: "effects-lab",
          what: R`«مسرح الضي» (متخيل) صفحة واحدة فيها ١٠ تأثيرات من اللي بيتكرر في المواقع الحقيقية، وكل واحد ليه دور في العرض. الصفحة جاهزة، والأنوار كلها منوّرة ومفيش حاجة بتتحرك. اعمل العشرة في [[css/effects.css]] و [[js/effects.js]]:
• كارت spotlight: المسرح ضلمة، وكشّاف بيتبع الماوس بـ [[--x]] و [[--y]] و [[radial-gradient]].
• tilt (التذكرة بتميل مع الماوس)، و flip card (كارت الساحر)، و marquee بيقف ومظبوط في RTL (يافطة العروض).
• لوحة زجاج بـ [[backdrop-filter]] و fallback، و blobs بتتحرك ببطء بـ [[filter: blur()]] (نور الكشّافات الملوّن).
• reveal بالتتابع (الممثلين)، و عدّاد (المتفرجين)، و skeleton (العرض اللي لسه بيحمّل)، وزرار مغناطيسي («احجز كرسي»).
• فوق الصفحة toggle «حركة أقل» بيقلب كلاس على html (غير إعداد النظام).
وكل تأثير بيشتغل بالكيبورد أو ليه بديل. بيجمع الوحدة دي مع وحدة الثيم والـ Accessibility.`,
          tree: R`effects-lab/ | فولدر المعمل
  index.html | المسرح كله، وجدول التكلفة. جاهزة | سكربت صغير في الـ head بيقرا «حركة أقل» قبل أول رسم، فمفيش frame بيتحرك غصب عن حد
  css/ | ملفات الشكل، في ملفين
    page.css | المسرح والأنوار مفتوحة. جاهز ومتلمسهوش
    effects.css | العشر تأثيرات، كل واحد تحت رقمه. انت اللي بتعمله | مترتب بأرقام الصفحة: عايز تاخد تأثير لموقع تاني؟ خد رقمه من هنا ومن effects.js
  js/ | السكربت
    effects.js | التأثيرات اللي محتاجة ماوس أو عدّ، والزرار «حركة أقل». انت اللي بتعمله
  images/ | الرسومات، جاهزة
    scene.svg | المشهد اللي ورا الستارة
    curtain.svg | الستارة، بتتعكس للناحية التانية
    valance.svg | الستارة القصيرة اللي فوق
    teller.svg | عم حكاية
    lady.svg | ست الدار
    cat.svg | القطة
    moon.svg | القمر
    card.svg | ضهر كارت الساحر
    rabbit.svg | الأرنب اللي ورا الكارت
    rig.svg | الكشّافات
    seat.svg | كرسي، بلاطة بتتكرر
    logo.svg | اللوجو
  measure.mjs | سكربت القياس، في الحل | ده للمطوّر مش للزائر، فمكانه جنب الصفحة مش جوه js/. مبيترفعش مع الموقع`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/effects.css]] و [[js/effects.js]] و [[measure.mjs]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل التأثيرات</title>
<link rel="icon" href="images/logo.svg">
<script>
  // before the first paint: "less motion" if the system asks for it, or if the reader chose it last time
  (() => {
    let saved = null;
    try { saved = localStorage.getItem("less-motion"); } catch {}
    const html = document.documentElement;
    html.classList.add("js");
    if (saved === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches) html.classList.add("reduce-motion");
  })();
</script>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/effects.css">
<script src="js/effects.js" defer></script>
</head>
<body>
<header class="panel">
  <div class="wrap panel__in">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">مسرح الضي</a>
    <nav aria-label="العرض">
      <a href="#fx2">الخدع</a>
      <a href="#fx7">الممثلين</a>
      <a href="#cost">البرنامج</a>
    </nav>
    <p class="less-note" id="less-note"></p>
    <button type="button" class="less" aria-pressed="false">حركة أقل</button>
  </div>
</header>

<main>
  <section class="fx fx--stage wrap" aria-labelledby="fx1">
    <div class="intro">
      <h1>معمل التأثيرات</h1>
      <p>١٠ تأثيرات بتتكرر في المواقع، كل واحد في الدور اللي بيعمله بجد. وليه بديل للكيبورد أو للمس.</p>
      <h2 id="fx1">١. كارت spotlight</h2>
      <p>المسرح ضلمة والكشّاف ماشي مع الماوس. الـ JS بيكتب <code>--x</code> و <code>--y</code> بس، والـ CSS بيرسم <code>radial-gradient</code>.</p>
      <p class="dare">فيه فار على المسرح. لقيته؟</p>
    </div>
    <a class="spot" href="#fx7" aria-label="مشهد من «ليلة على السطح»: شوف الممثلين">
      <img class="spot__scene" src="images/scene.svg" alt="" width="800" height="520">
      <span class="spot__drapes" aria-hidden="true"></span>
    </a>
  </section>

  <div class="wrap pair">
    <section class="fx" aria-labelledby="fx2">
      <h2 id="fx2">٢. tilt بيميل مع الماوس</h2>
      <p>التذكرة بتميل ناحية الماوس بـ <code>rotateX</code> و <code>rotateY</code>. مقاسها بيتقري مرة واحدة لما الماوس يدخل.</p>
      <div class="tilt" tabindex="0" role="group" aria-label="تذكرة">
        <div class="tilt__main"><strong>ليلة على السطح</strong><span>الخميس، الساعة ٩ بالليل</span><span>صف ٣، كرسي ١٤</span></div>
        <div class="tilt__stub"><img src="images/logo.svg" alt="" width="48" height="48"><span>دخول ١</span></div>
      </div>
    </section>

    <section class="fx fx--flip" aria-labelledby="fx3">
      <div>
        <h2 id="fx3">٣. flip card</h2>
        <p>بيتقلب مع الماوس، ومع الـ focus على اللينك اللي ورا، ومع الزرار.</p>
        <button type="button" class="flip-btn" aria-controls="flip" aria-pressed="false">اقلب الكارت</button>
      </div>
      <div class="flip" id="flip">
        <div class="flip__in">
          <div class="flip__face flip__front"><img src="images/card.svg" alt="كارت لعب مقلوب على ضهره" width="180" height="252"></div>
          <div class="flip__face flip__back"><img src="images/rabbit.svg" alt="" width="180" height="140"><strong>أرنب!</strong><a href="#cost">إزاي اتعملت؟</a></div>
        </div>
      </div>
    </section>
  </div>

  <section class="fx fx--sign" aria-labelledby="fx4">
    <div class="wrap">
      <h2 id="fx4">٤. marquee بيقف ومظبوط في RTL</h2>
      <p>نسختين جنب بعض، والتانية <code>inert</code>. بيقف مع الماوس والـ focus.</p>
    </div>
    <div class="marquee">
      <div class="track">
        <ul class="group"><li><a href="#fx4">ليلة على السطح</a></li><li><a href="#fx4">القطة اللي سرقت القمر</a></li><li><a href="#fx4">ست الدار</a></li><li><a href="#fx4">آخر أوتوبيس</a></li><li><a href="#fx4">عم حكاية</a></li></ul>
        <ul class="group" aria-hidden="true" inert><li><a href="#fx4">ليلة على السطح</a></li><li><a href="#fx4">القطة اللي سرقت القمر</a></li><li><a href="#fx4">ست الدار</a></li><li><a href="#fx4">آخر أوتوبيس</a></li><li><a href="#fx4">عم حكاية</a></li></ul>
      </div>
    </div>
  </section>

  <section class="fx fx--lights" aria-labelledby="fx5">
    <div class="wrap">
      <div>
        <h2 id="fx5">٥. لوحة زجاج و ٦. blobs</h2>
        <p>نور الكشّافات الملوّن: دايرتين مضببين بيتحركوا ببطء بـ <code>transform</code>، والـ blur بيترسم مرة. واللوحة فوقهم <code>backdrop-filter</code>، ولو المتصفح مش بيدعمه خلفيتها لون شبه مصمت.</p>
      </div>
      <div class="stage">
        <span class="blob blob--a" aria-hidden="true"></span>
        <span class="blob blob--b" aria-hidden="true"></span>
        <div class="glass"><strong>عرض الخميس</strong><span>الستارة الساعة ٩، والباب بيقفل ٨:٥٥</span></div>
      </div>
    </div>
  </section>

  <section class="fx wrap" aria-labelledby="fx7">
    <h2 id="fx7">٧. reveal بالتتابع</h2>
    <p>الممثلين بيطلعوا يحيّوا واحد ورا التاني، أول ما توصلهم بالـ scroll.</p>
    <ul class="reveal-list">
      <li data-reveal style="--i: 0"><img src="images/teller.svg" alt="" width="200" height="240"><strong>عم حكاية</strong><span>بيحكي وبينسى آخر الحكاية</span></li>
      <li data-reveal style="--i: 1"><img src="images/lady.svg" alt="" width="200" height="240"><strong>ست الدار</strong><span>عارفة أخبار الشارع كله</span></li>
      <li data-reveal style="--i: 2"><img src="images/cat.svg" alt="" width="200" height="240"><strong>القطة</strong><span>هي اللي عملتها</span></li>
      <li data-reveal style="--i: 3"><img src="images/moon.svg" alt="" width="200" height="240"><strong>القمر</strong><span>بيطلع في الفصل التالت</span></li>
    </ul>
  </section>

  <div class="wrap pair pair--flip">
    <section class="fx" aria-labelledby="fx8">
      <h2 id="fx8">٨. عدّاد</h2>
      <p>بيعدّ لحد القيمة مرة واحدة، والسطر مبيتحركش وهو بيعدّ.</p>
      <p class="stat"><strong class="count" data-to="1250">١٬٢٥٠</strong> متفرج حضروا الموسم ده</p>
    </section>

    <section class="fx" aria-labelledby="fx9">
      <h2 id="fx9">٩. skeleton</h2>
      <p>العرض الجاي لسه بيحمّل، فمكانه محجوز بنفس مقاس اللي جنبه.</p>
      <div class="shows">
        <article class="show"><img src="images/scene.svg" alt="" width="800" height="520"><h3>ليلة على السطح</h3><p>كل خميس</p></article>
        <div class="sk-card" role="status"><span class="sr-only">بيحمّل</span><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
      </div>
    </section>
  </div>

  <section class="fx fx--seats" aria-labelledby="fx10">
    <div class="wrap">
      <h2 id="fx10">١٠. زرار مغناطيسي</h2>
      <p>لما الماوس يقرب، الزرار بيتحرك ناحيته ٣٠٪ من المسافة. على اللمس وفي «حركة أقل» زرار عادي.</p>
      <div class="magnet-zone"><a class="btn magnet" href="#fx2">احجز كرسي</a></div>
    </div>
  </section>

  <section class="programme" aria-labelledby="cost">
    <div class="wrap">
      <h2 id="cost">كل تأثير بيكلّف إيه</h2>
      <p>برنامج العرض: مين بيتحرك، وبإيه، وبيكلّف قد إيه.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="جدول التكلفة">
        <table>
          <thead><tr><th scope="col">التأثير</th><th scope="col">بيتحرك بإيه</th><th scope="col">التكلفة كل frame</th><th scope="col">البديل</th></tr></thead>
          <tbody>
            <tr><th scope="row">spotlight</th><td><code>background</code> (gradient)</td><td>paint للكارت بس</td><td>المسرح كله منوّر مع الـ focus واللمس</td></tr>
            <tr><th scope="row">tilt</th><td><code>transform</code></td><td>composite</td><td>زينة: focus ring عادي</td></tr>
            <tr><th scope="row">flip</th><td><code>transform</code></td><td>composite</td><td>focus على اللينك، وزرار، و crossfade</td></tr>
            <tr><th scope="row">marquee</th><td><code>translate</code></td><td>composite</td><td>بيقف بالماوس والـ focus، و scroll عادي</td></tr>
            <tr><th scope="row">زجاج</th><td>ثابت</td><td>blur لكل frame وراه حاجة بتتحرك</td><td>خلفية شبه مصمتة</td></tr>
            <tr><th scope="row">blobs</th><td><code>transform</code></td><td>composite (الـ blur مرة)</td><td>بتقف</td></tr>
            <tr><th scope="row">reveal</th><td><code>opacity</code> و <code>translate</code></td><td>composite</td><td>كله ظاهر</td></tr>
            <tr><th scope="row">عدّاد</th><td>الكلام نفسه</td><td>layout و paint لعنصر واحد</td><td>الرقم النهائي على طول</td></tr>
            <tr><th scope="row">skeleton</th><td><code>translate</code> لشريط فوقه</td><td>composite</td><td>لون ثابت</td></tr>
            <tr><th scope="row">مغناطيسي</th><td><code>translate</code></td><td>composite</td><td>زرار عادي</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«مسرح الضي» مسرح متخيل للتمرين.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: the theatre and everything standing still. Don't edit it: the ten effects are yours, in effects.css.
   Without effects.css every word is here: the lights are on, and the two sides of the card lie side by side */
*, *::before, *::after { box-sizing: border-box; }
:root { --house: #2b0a12; --velvet: #7d0f20; --red: #a3172c; --brass: #f0b94a; --cream: #fff3dc; --soft: #e9c8bd; --night: #10161c; }
html { scroll-padding-block-start: 5rem; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; color: var(--cream); background: var(--house); }
h1, h2, h3, p, ul { margin: 0; padding: 0; }
ul { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
a { color: var(--brass); }
code { display: inline-block; direction: ltr; padding: 0 0.3em; border-radius: 4px; background: #ffffff1f; font-size: 0.9em; line-height: 1.5; }
.wrap { width: min(74rem, 100% - 2rem); margin-inline: auto; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
:focus-visible { outline: 3px solid var(--brass); outline-offset: 4px; }

/* the light desk: always on top */
.panel { position: sticky; top: 0; z-index: 20; background: var(--night); border-block-end: 3px solid var(--brass); }
.panel__in { display: flex; flex-wrap: wrap; align-items: center; gap: 0 1.25rem; min-height: 3.9rem; padding-block: 0.4rem; }
.brand { display: flex; align-items: center; gap: 0.6rem; color: var(--cream); font-size: 1.35rem; font-weight: 800; text-decoration: none; }
.panel nav { display: flex; margin-inline-end: auto; }
.panel nav a { padding: 0.5rem 0.7rem; color: var(--cream); text-decoration: none; }
.panel nav a:hover { color: var(--brass); text-decoration: underline; text-underline-offset: 0.4em; }
.less { padding: 0.45rem 1.1rem; border: 2px solid var(--brass); border-radius: 0.4rem; background: none; color: var(--brass); font: inherit; font-weight: 700; cursor: pointer; }
.less[aria-pressed="true"] { background: var(--brass); color: var(--night); }
.less:disabled { cursor: default; }
.less-note { color: var(--soft); font-size: 0.9rem; }

.fx { padding-block: 2.5rem; }
.fx h2, .programme h2 { font-size: 1.5rem; line-height: 1.4; color: var(--brass); }
.fx p { max-width: 38rem; color: var(--soft); }
.pair { display: grid; grid-template-columns: 1.15fr 1fr; gap: 0 4rem; }
.pair--flip { grid-template-columns: 1fr 1.4fr; }

/* 1. the stage. The drapes hang in front of the scene and of any light you add under them */
.fx--stage { display: grid; grid-template-columns: 21rem 1fr; align-items: center; gap: 2.5rem; padding-block: 1.75rem 2rem; }
.intro h1 { margin-block-end: 0.5rem; font-size: 3rem; line-height: 1.2; }
.intro h2 { margin-block-start: 1.5rem; }
.fx .dare { margin-block-start: 0.75rem; color: var(--cream); font-weight: 700; }
.spot { position: relative; display: block; overflow: hidden; border-block-end: 14px solid #5b2a1c; border-radius: 0.5rem; background: var(--night); }
.spot__scene { width: 100%; }
.spot__drapes { position: absolute; inset: 0; z-index: 2; background: url("../images/valance.svg") 50% 0 / 100% auto no-repeat; }
.spot__drapes::before, .spot__drapes::after { content: ""; position: absolute; inset-block: 0; right: 0; width: 18.75%; background: url("../images/curtain.svg") 100% 0 / 100% 100% no-repeat; z-index: -1; }
.spot__drapes::after { right: auto; left: 0; transform: scaleX(-1); }

/* 2. a paper ticket */
.tilt { display: grid; grid-template-columns: 1fr 8rem; max-width: 31rem; margin-block-start: 1.5rem; color: #3a1016; background: radial-gradient(circle at 8rem 0, #0000 0.7rem, var(--cream) 0.75rem) top / 100% 51% no-repeat, radial-gradient(circle at 8rem 100%, #0000 0.7rem, var(--cream) 0.75rem) bottom / 100% 51% no-repeat; }
.tilt__main { display: grid; align-content: center; padding: 1.4rem 1.6rem; }
.tilt strong { font-size: 1.7rem; line-height: 1.4; }
.tilt__stub { display: grid; place-content: center; justify-items: center; gap: 0.4rem; border-inline-start: 3px dashed #c99a5a; font-weight: 700; }

/* 3. a magician's card */
.fx--flip { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 1.5rem; }
.flip__in { display: flex; gap: 0.75rem; }
.flip__face { width: 9rem; aspect-ratio: 5 / 7; overflow: hidden; border-radius: 0.6rem; }
.flip__front img { width: 100%; }
.flip__back { display: grid; align-content: center; justify-items: center; padding: 0.5rem; background: #1f7a74; text-align: center; }
.flip__back strong { font-size: 1.3rem; }
.flip__back a { color: #fff; }
.flip-btn, .btn { display: inline-block; padding: 0.55rem 1.3rem; border: 0; border-radius: 0.4rem; background: var(--brass); color: var(--night); font: inherit; font-weight: 800; text-decoration: none; cursor: pointer; }
.flip-btn { margin-block-start: 1rem; }
.flip-btn:hover, .btn:hover { background: #ffd98a; }

/* 4. the bulbs above the door */
.fx--sign { background: var(--red); border-block: 6px dotted #ffe3a3; }
.fx--sign h2 { color: #ffd98a; }
.fx--sign p { color: #fff; }
.group { display: flex; flex-wrap: wrap; gap: 0.5rem 3rem; padding: 1rem 1.5rem 0; }
.group a { display: block; color: #fff; font-size: 2.4rem; font-weight: 800; line-height: 1.5; text-decoration: none; white-space: nowrap; }
.group a:hover { color: #ffd98a; }

/* 5 + 6. the coloured lights */
.fx--lights { background: var(--night) url("../images/rig.svg") 50% 0 / 75rem no-repeat; padding-block: 6.5rem 3rem; }
.fx--lights .wrap { display: grid; grid-template-columns: 1fr 1.5fr; align-items: center; gap: 3rem; }
.stage { display: grid; place-items: center; min-height: 18rem; border-radius: 0.5rem; background: #0a3b45; }
.glass { display: grid; padding: 1.4rem 2.2rem; border-radius: 0.75rem; background: #10161c; text-align: center; }
.glass strong { font-size: 1.9rem; line-height: 1.4; }

/* 7. the cast */
.reveal-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-block-start: 1.5rem; }
.reveal-list li { display: grid; text-align: center; }
.reveal-list img { width: 100%; margin-block-end: 0.75rem; border-radius: 50% 50% 0 0; border-block-end: 8px solid #5b2a1c; }
.reveal-list strong { font-size: 1.25rem; }
.reveal-list span { color: var(--soft); }

/* 8 + 9 */
.fx .stat { margin-block-start: 1.25rem; color: var(--cream); font-size: 1.15rem; }
.count { display: block; font-size: 4.5rem; line-height: 1.3; color: var(--brass); }
.shows { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-block-start: 1.25rem; }
.show img { border-radius: 0.5rem; }
.show h3 { margin-block-start: 0.6rem; line-height: 1.5; }

/* 10. the house, seen from the stage */
.fx--seats { padding-block-end: 0; text-align: center; }
.fx--seats p { margin-inline: auto; }
.fx--seats::after { content: ""; display: block; height: 7.5rem; margin-block-start: -0.5rem; background: url("../images/seat.svg") 50% 0 / 6rem repeat-x, url("../images/seat.svg") calc(50% + 3rem) 3rem / 6rem repeat-x; }
.btn { padding: 0.8rem 2.2rem; font-size: 1.25rem; }

/* the paper programme */
.programme { padding-block: 2.5rem; background: var(--cream); color: #3a1016; }
.programme h2 { color: var(--red); }
.programme code { background: #a3172c1c; }
.table-wrap { margin-block-start: 1rem; overflow-x: auto; }
table { width: 100%; min-width: 40rem; border-collapse: collapse; }
th, td { padding: 0.55rem 0.75rem; border-block-end: 1px solid #d9b98a; text-align: start; }
thead th { border-block-end: 3px solid var(--red); }
tbody th { white-space: nowrap; }
.foot { padding-block: 1.25rem; color: var(--soft); }

@media (max-width: 62rem) {
  .fx--stage { grid-template-columns: 1fr; gap: 1.25rem; }
  .intro h2 { margin-block-start: 0.75rem; }
  .pair, .pair--flip, .fx--lights .wrap { grid-template-columns: 1fr; gap: 0 2rem; }
  .fx--lights .wrap { row-gap: 1.5rem; }
}
@media (max-width: 40rem) {
  .panel nav { order: 3; width: 100%; margin: 0 -0.7rem; }
  .brand { margin-inline-end: auto; }
  .fx { padding-block: 1.75rem; }
  .intro h1 { font-size: 2.3rem; }
  .group a { font-size: 1.6rem; }
  .reveal-list { grid-template-columns: 1fr 1fr; }
  .fx--lights { padding-block-start: 5rem; background-size: 52rem; }
  .tilt { grid-template-columns: 1fr 6rem; background: var(--cream); }
  .tilt__main { padding: 1rem; }
  .tilt strong { font-size: 1.35rem; }
  .shows { gap: 1rem; }
}
@media (max-width: 24rem) { .fx--flip { grid-template-columns: 1fr; } }
~~~

~~~svg images/scene.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520" width="800" height="520"><rect x="0" y="0" width="800" height="520" fill="#1d4668"/><path d="M0 0H800V210Q600 300 400 250T0 260z" fill="#173a59"/><circle cx="600" cy="110" r="62" fill="#fbe9b7"/><circle cx="580" cy="95" r="9" fill="#ecd38f"/><circle cx="622" cy="124" r="13" fill="#ecd38f"/><circle cx="606" cy="78" r="6" fill="#ecd38f"/><path d="M600 0V48" fill="none" stroke="#c9d6e0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 0V55" fill="none" stroke="#c9d6e0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M120.0 55.0L124.0 64.5L134.3 65.4L126.4 72.1L128.8 82.1L120.0 76.8L111.2 82.1L113.6 72.1L105.7 65.4L116.0 64.5z" fill="#ffd98a"/><path d="M235 0V119" fill="none" stroke="#c9d6e0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M235.0 119.0L237.9 126.0L245.5 126.6L239.7 131.5L241.5 138.9L235.0 134.9L228.5 138.9L230.3 131.5L224.5 126.6L232.1 126.0z" fill="#ffd98a"/><path d="M330 0V39" fill="none" stroke="#c9d6e0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M330.0 39.0L333.4 47.3L342.4 48.0L335.6 53.8L337.6 62.5L330.0 57.9L322.4 62.5L324.4 53.8L317.6 48.0L326.6 47.3z" fill="#ffd98a"/><path d="M480 0V82" fill="none" stroke="#c9d6e0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M480.0 82.0L482.6 88.4L489.5 88.9L484.3 93.4L485.9 100.1L480.0 96.5L474.1 100.1L475.7 93.4L470.5 88.9L477.4 88.4z" fill="#ffd98a"/><path d="M700 0V48" fill="none" stroke="#c9d6e0" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M700.0 48.0L703.2 55.6L711.4 56.3L705.1 61.7L707.1 69.7L700.0 65.4L692.9 69.7L694.9 61.7L688.6 56.3L696.8 55.6z" fill="#ffd98a"/><path d="M0 300h90v-50h80v30h90v-60h70v80h470v-40h-60v220H0z" fill="#2f6c80"/><path d="M110 275h22v26h-22z" fill="#9fd0d3"/><path d="M121 275v26M110 287h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M300 250h22v26h-22z" fill="#9fd0d3"/><path d="M311 250v26M300 262h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M480 330h22v26h-22z" fill="#9fd0d3"/><path d="M491 330v26M480 342h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M676 380l10 -170h64l12 170z" fill="#e0a458"/><path d="M680 212q38 -52 76 0z" fill="#c4642f"/><path d="M692 246v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M712 246v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M732 246v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M692 276v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M712 276v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M732 276v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M692 306v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M712 306v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M732 306v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M692 336v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M712 336v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M732 336v-10a6 6 0 0 1 12 0v10z" fill="#7a3d1f"/><path d="M700 172q10 -14 24 -4l10 -4l-6 12q-14 12 -26 2z" fill="#fff"/><path d="M0 440V292h170v148z" fill="#d9703f"/><path d="M0 292h180v-14H0z" fill="#f0b94a"/><path d="M24 326h22v26h-22z" fill="#ffd98a"/><path d="M35 326v26M24 338h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 326h22v26h-22z" fill="#ffd98a"/><path d="M89 326v26M78 338h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 440v-66a20 20 0 0 1 30 0v66z" fill="#7a3d1f"/><path d="M560 440V330h240v110z" fill="#b8443a"/><path d="M552 330h248v-14H552z" fill="#f0b94a"/><path d="M590 356h22v26h-22z" fill="#ffd98a"/><path d="M601 356v26M590 368h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M640 356h22v26h-22z" fill="#ffd98a"/><path d="M651 356v26M640 368h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M760 356h22v26h-22z" fill="#ffd98a"/><path d="M771 356v26M760 368h22" fill="none" stroke="#5b2a1c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="36" y="236" width="56" height="36" fill="#8fb8bd"/><path d="M36 236h56l-6 -10H42z" fill="#c7dfe0"/><path d="M44 272v8M84 272v8" fill="none" stroke="#5a7d82" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M640 316v-22" fill="none" stroke="#c7dfe0" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M616 268q4 34 42 32z" fill="#e9f3f3"/><path d="M636 285l14 -18" fill="none" stroke="#c7dfe0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 296Q370 350 556 318" fill="none" stroke="#f3e6cf" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M232 309l44 9l-3 52l-42 -8z" fill="#f6d9c2"/><path d="M292 321l12 2v-6h14v8l12 1l6 20l-12 3v26l-30 -2v-28l-10 -6z" fill="#e8584f"/><path d="M470 330l30 -2l3 54l-12 1l-5 -34l-4 34l-12 0z" fill="#4aa3a2"/><path d="M190 440V356h108v84z" fill="#e9c07a"/><path d="M186 356h116v-10H186z" fill="#c4642f"/><path d="M214 424v-42a30 26 0 0 1 60 0v42z" fill="#5b2a1c"/><path d="M222 424q0 -30 22 -30t22 30z" fill="#2f8f83"/><path d="M222 392q-2 -34 22 -34t22 34l-6 14h-32z" fill="#f0b94a"/><g transform="translate(244 386) scale(0.72)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#c98a5e"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="208" y="422" width="72" height="8" fill="#8a4a26"/><path d="M268 424V462" fill="none" stroke="#f3e6cf" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M254 462h28l-4 20h-20z" fill="#c98a3f"/><path d="M256 468h24" fill="none" stroke="#8a5a22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M596 316q-4 -28 14 -34l-2 -12l9 6h8l9 -6l-1 14q8 14 2 32z" fill="#2a1a2e"/><circle cx="613" cy="284" r="2" fill="#ffd98a"/><circle cx="624" cy="284" r="2" fill="#ffd98a"/><path d="M632 312q22 4 18 -20" fill="none" stroke="#2a1a2e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 440H800V520H0z" fill="#a8632f"/><path d="M60 440L-10 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M174 440L127 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M288 440L264 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M402 440L401 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M516 440L538 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M630 440L675 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M744 440L812 520" fill="none" stroke="#7e4520" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 436h800v8H0z" fill="#7e4520"/><ellipse cx="414" cy="494" rx="92" ry="10" fill="#0003"/><path d="M368 490L376 366Q380 336 414 336Q448 336 452 366L462 490z" fill="#f3e6cf"/><path d="M388 346L385 488" fill="none" stroke="#d3543f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M406 346L405 488" fill="none" stroke="#d3543f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M424 346L425 488" fill="none" stroke="#d3543f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M442 346L445 488" fill="none" stroke="#d3543f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M378 372Q352 392 338 372L330 380Q348 414 384 396z" fill="#f3e6cf"/><circle cx="332" cy="372" r="9" fill="#a86a44"/><path d="M448 368Q478 350 484 306L496 310Q494 372 456 396z" fill="#f3e6cf"/><circle cx="491" cy="300" r="10" fill="#a86a44"/><path d="M491 292l4 -14M497 295l10 -8" fill="none" stroke="#a86a44" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M390 344q24 20 48 0l-6 18q-18 10 -36 0z" fill="#2f8f83"/><g transform="translate(414 312) scale(1.05)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#a86a44"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 7q6 -6 13 -1q7 -5 13 1q-6 6 -13 2q-7 4 -13 -2z" fill="#2a1712"/></g><path d="M394 292l5 -34h31l5 34q-20 -8 -41 0z" fill="#c22f2f"/><path d="M414 258q14 -4 18 14" fill="none" stroke="#2a1712" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="433" cy="274" r="3.5" fill="#2a1712"/><path d="M382 488h28v10h-34zM420 488h30l6 10h-36z" fill="#5b2a1c"/><ellipse cx="700" cy="484" rx="13" ry="8" fill="#d9d3d8"/><circle cx="711" cy="477" r="5" fill="#d9d3d8"/><circle cx="708" cy="473" r="4" fill="#eebfc4"/><circle cx="715" cy="477" r="1.3" fill="#2a1712"/><path d="M688 486q-14 6 -20 -4" fill="none" stroke="#d9d3d8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
~~~

~~~svg images/curtain.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 520" width="150" height="520"><path d="M0 0H150V520H60Q90 420 60 330Q10 260 0 0z" fill="#a3172c"/><path d="M150 0H112Q118 220 96 330Q120 420 112 520H150z" fill="#7d0f20"/><path d="M40 0H76Q84 220 74 330Q104 420 84 520H64Q92 420 64 330Q44 240 40 0z" fill="#c4243b"/><path d="M54 320Q90 340 150 326V344Q90 358 60 338z" fill="#f0b94a"/><path d="M66 346l-6 40h16l-4 -38z" fill="#f0b94a"/><circle cx="68" cy="342" r="8" fill="#ffd98a"/></svg>
~~~

~~~svg images/valance.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 80" width="800" height="80"><path d="M0 0h100v34q-50 46 -100 0z" fill="#b81d33"/><path d="M0 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 34h12l4 22h-20z" fill="#f0b94a"/><path d="M100 0h100v34q-50 46 -100 0z" fill="#a3172c"/><path d="M100 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M194 34h12l4 22h-20z" fill="#f0b94a"/><path d="M200 0h100v34q-50 46 -100 0z" fill="#b81d33"/><path d="M200 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M294 34h12l4 22h-20z" fill="#f0b94a"/><path d="M300 0h100v34q-50 46 -100 0z" fill="#a3172c"/><path d="M300 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M394 34h12l4 22h-20z" fill="#f0b94a"/><path d="M400 0h100v34q-50 46 -100 0z" fill="#b81d33"/><path d="M400 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M494 34h12l4 22h-20z" fill="#f0b94a"/><path d="M500 0h100v34q-50 46 -100 0z" fill="#a3172c"/><path d="M500 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M594 34h12l4 22h-20z" fill="#f0b94a"/><path d="M600 0h100v34q-50 46 -100 0z" fill="#b81d33"/><path d="M600 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M694 34h12l4 22h-20z" fill="#f0b94a"/><path d="M700 0h100v34q-50 46 -100 0z" fill="#a3172c"/><path d="M700 34q50 46 100 0" fill="none" stroke="#f0b94a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M794 34h12l4 22h-20z" fill="#f0b94a"/></svg>
~~~

~~~svg images/teller.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240"><rect x="0" y="0" width="200" height="240" fill="#1f7a74"/><path d="M20 240Q30 60 100 20Q170 60 180 240z" fill="#ffffff22"/><path d="M34 240Q40 158 100 156Q160 158 166 240z" fill="#f3e6cf"/><path d="M58 170V240" fill="none" stroke="#d3543f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 170V240" fill="none" stroke="#d3543f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 170V240" fill="none" stroke="#d3543f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M142 170V240" fill="none" stroke="#d3543f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M66 160q34 28 68 0l-8 26q-26 14 -52 0z" fill="#2f4f8f"/><g transform="translate(100 112) scale(1.9)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#a86a44"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13 7q6 -6 13 -1q7 -5 13 1q-6 6 -13 2q-7 4 -13 -2z" fill="#2a1712"/></g><path d="M64 78l9 -54h54l9 54q-36 -14 -72 0z" fill="#c22f2f"/><path d="M100 24q26 -6 32 24" fill="none" stroke="#2a1712" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="133" cy="52" r="6" fill="#2a1712"/></svg>
~~~

~~~svg images/lady.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240"><rect x="0" y="0" width="200" height="240" fill="#d9703f"/><path d="M20 240Q30 60 100 20Q170 60 180 240z" fill="#ffffff22"/><path d="M34 240Q40 160 100 158Q160 160 166 240z" fill="#2f8f83"/><path d="M54 124Q48 46 100 44Q152 46 146 124L158 190Q100 160 42 190z" fill="#f0b94a"/><g transform="translate(100 110) scale(1.8)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#c98a5e"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-10 13q10 9 20 0" fill="none" stroke="#b3261e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="70" cy="70" r="4.5" fill="#ffe3a3"/><circle cx="86" cy="62" r="4.5" fill="#ffe3a3"/><circle cx="100" cy="60" r="4.5" fill="#ffe3a3"/><circle cx="114" cy="62" r="4.5" fill="#ffe3a3"/><circle cx="130" cy="70" r="4.5" fill="#ffe3a3"/><circle cx="62" cy="128" r="5" fill="#ffe3a3"/><circle cx="138" cy="128" r="5" fill="#ffe3a3"/></svg>
~~~

~~~svg images/cat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240"><rect x="0" y="0" width="200" height="240" fill="#e9b44c"/><path d="M20 240Q30 60 100 20Q170 60 180 240z" fill="#ffffff22"/><path d="M40 240Q44 168 100 166Q156 168 160 240z" fill="#2a1a2e"/><path d="M52 66L48 22L84 44Q100 40 116 44L152 22L148 66Q160 160 100 164Q40 160 52 66z" fill="#2a1a2e"/><path d="M58 54l-3 -18l16 10zM142 54l3 -18l-16 10z" fill="#e58aa0"/><g transform="translate(100 108) scale(1.7)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#d9a27c"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4 5h8l-4 4z" fill="#2a1a2e"/></g><path d="M56 116l-26 -6M56 124l-26 4M144 116l26 -6M144 124l26 4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M70 172q30 14 60 0v12q-30 14 -60 0z" fill="#c22f2f"/><circle cx="100" cy="190" r="8" fill="#ffd98a"/></svg>
~~~

~~~svg images/moon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240" width="200" height="240"><rect x="0" y="0" width="200" height="240" fill="#234e7d"/><path d="M20 240Q30 60 100 20Q170 60 180 240z" fill="#ffffff22"/><path d="M44 240Q50 184 100 182Q150 184 156 240z" fill="#173a59"/><circle cx="100" cy="104" r="76" fill="#fbe9b7"/><circle cx="52" cy="74" r="9" fill="#ecd38f"/><circle cx="150" cy="92" r="7" fill="#ecd38f"/><circle cx="60" cy="142" r="7" fill="#ecd38f"/><circle cx="138" cy="152" r="10" fill="#ecd38f"/><g transform="translate(100 106) scale(1.55)"><path d="M-20 -6Q-20 22 0 24Q20 22 20 -6Q20 -26 0 -26Q-20 -26 -20 -6z" fill="#8a5a3c"/><circle cx="-7" cy="-3" r="2.2" fill="#2a1712"/><circle cx="7" cy="-3" r="2.2" fill="#2a1712"/><path d="M-12 -10q5 -4 9 -1M3 -11q5 -3 9 1" fill="none" stroke="#2a1712" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1l-2 6h4" fill="none" stroke="#0003" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7 11q7 6 14 0" fill="none" stroke="#8f2f2a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M62 206l2.5 5.5l5.5 2.5l-5.5 2.5l-2.5 5.5l-2.5 -5.5l-5.5 -2.5l5.5 -2.5z" fill="#ffd98a"/><path d="M136 198l2.5 5.5l5.5 2.5l-5.5 2.5l-2.5 5.5l-2.5 -5.5l-5.5 -2.5l5.5 -2.5z" fill="#ffd98a"/><path d="M104 216l2.5 5.5l5.5 2.5l-5.5 2.5l-2.5 5.5l-2.5 -5.5l-5.5 -2.5l5.5 -2.5z" fill="#ffd98a"/></svg>
~~~

~~~svg images/card.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 252" width="180" height="252"><rect x="0" y="0" width="180" height="252" fill="#fff3dc" rx="12"/><rect x="9" y="9" width="162" height="234" fill="#a3172c" rx="6"/><g transform="translate(0 2)"><path d="M30 22l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M60 22l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M90 22l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M120 22l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M150 22l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M30 52l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M60 52l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M90 52l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M120 52l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M150 52l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M30 82l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M60 82l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M90 82l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M120 82l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M150 82l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M30 112l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M60 112l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M90 112l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M120 112l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M150 112l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M30 142l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M60 142l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M90 142l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M120 142l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M150 142l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M30 172l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M60 172l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M90 172l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M120 172l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M150 172l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M30 202l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M60 202l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M90 202l11 15l-11 15l-11 -15z" fill="#fff3dc"/><path d="M120 202l11 15l-11 15l-11 -15z" fill="#f0b94a"/><path d="M150 202l11 15l-11 15l-11 -15z" fill="#fff3dc"/></g><circle cx="90" cy="126" r="40" fill="#fff3dc"/><path d="M78 116q0 -13 13 -13t13 12q0 8 -8 12q-5 3 -5 10" fill="none" stroke="#a3172c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="91" cy="149" r="4.5" fill="#a3172c"/></svg>
~~~

~~~svg images/rabbit.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 140" width="180" height="140"><ellipse cx="90" cy="130" rx="70" ry="7" fill="#0002"/><path d="M62 66Q48 8 62 6Q78 8 80 62zM118 66Q132 8 118 6Q102 8 100 62z" fill="#fff"/><path d="M66 58Q58 18 64 16Q72 18 74 58zM114 58Q122 18 116 16Q108 18 106 58z" fill="#f2b8bf"/><ellipse cx="90" cy="76" rx="34" ry="28" fill="#fff"/><circle cx="79" cy="72" r="3.4" fill="#2a1712"/><circle cx="101" cy="72" r="3.4" fill="#2a1712"/><path d="M86 80h8l-4 5z" fill="#e0707f"/><path d="M90 85v5M80 92q5 3 10 -2q5 5 10 2" fill="none" stroke="#8b6b6b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 92H130L122 130H58z" fill="#231319"/><path d="M54 98h72l-3 14H57z" fill="#a3172c"/><ellipse cx="90" cy="93" rx="58" ry="9" fill="#3a2029"/><path d="M60 92q30 -8 60 0q-30 8 -60 0z" fill="#160b10"/><ellipse cx="68" cy="92" rx="9" ry="6" fill="#fff"/><ellipse cx="112" cy="92" rx="9" ry="6" fill="#fff"/></svg>
~~~

~~~svg images/rig.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 90" width="1200" height="90"><rect x="0" y="14" width="1200" height="8" fill="#3b4753"/><rect x="0" y="40" width="1200" height="8" fill="#3b4753"/><path d="M0 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M80 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M200 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M240 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M280 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M320 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M360 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M400 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M440 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M480 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M520 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M560 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M600 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M640 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M680 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M720 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M760 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M800 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M840 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M880 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M920 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M960 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1000 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1040 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1080 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1120 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M1160 44l20 -26l20 26" fill="none" stroke="#3b4753" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="147" y="44" width="6" height="14" fill="#6b7986"/><g transform="rotate(-14 150 64)"><path d="M134 54h32l6 26h-44z" fill="#5c6b78"/><ellipse cx="150" cy="81" rx="20" ry="6" fill="#ffd98a"/></g><rect x="417" y="44" width="6" height="14" fill="#6b7986"/><g transform="rotate(-14 420 64)"><path d="M404 54h32l6 26h-44z" fill="#5c6b78"/><ellipse cx="420" cy="81" rx="20" ry="6" fill="#7fd6e0"/></g><rect x="777" y="44" width="6" height="14" fill="#6b7986"/><g transform="rotate(14 780 64)"><path d="M764 54h32l6 26h-44z" fill="#5c6b78"/><ellipse cx="780" cy="81" rx="20" ry="6" fill="#ff9f7a"/></g><rect x="1047" y="44" width="6" height="14" fill="#6b7986"/><g transform="rotate(14 1050 64)"><path d="M1034 54h32l6 26h-44z" fill="#5c6b78"/><ellipse cx="1050" cy="81" rx="20" ry="6" fill="#ffd98a"/></g></svg>
~~~

~~~svg images/seat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 96" width="90" height="96"><path d="M14 60V22Q14 6 45 6Q76 6 76 22V60z" fill="#c4243b"/><path d="M22 54V26Q22 14 45 14Q68 14 68 26V54z" fill="#a3172c"/><path d="M10 58H80V76Q80 82 74 82H16Q10 82 10 76z" fill="#c4243b"/><path d="M2 44h12v38q-12 0 -12 -8zM76 44h12v30q0 8 -12 8z" fill="#5c0a18"/><rect x="40" y="0" width="10" height="0" fill="#f0b94a"/><circle cx="45" cy="30" r="7" fill="#f0b94a"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="24" fill="#f0b94a"/><path d="M10 14Q24 20 38 14V26Q38 40 24 42Q10 40 10 26z" fill="#7d0f20"/><path d="M15 23q4 -4 7 0q-3 3 -7 0zM26 23q4 -4 7 0q-4 3 -7 0z" fill="#ffd98a"/><path d="M16 31q8 8 16 0" fill="none" stroke="#ffd98a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[effects-lab.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd effects-lab
mkdir js
ni css/effects.css, js/effects.js
code .
~~~

~~~bash
cd effects-lab
mkdir js
touch css/effects.css js/effects.js
code .
~~~

**٣. افتح [[index.html]] ولفّ فيها.** المشهد كله منوّر، والأسامي في اليافطة الحمرا متكررة مرتين، ووشّين كارت الساحر جنب بعض. دي الصفحة لو الـ CSS بتاعك وقع.

**٤. ابدأ بمفتاح «حركة أقل» قبل أي تأثير.** متغير [[--play]] في [[:root]]، والكلاس [[reduce-motion]] بيوقّفه. بعد كده كل animation تكتبها هتتوقف لوحدها، بدل ما ترجع تلف على العشرة في الآخر.

**٥. وبعدها تأثير تأثير بالترتيب.** بعد كل واحد جرّب تلات حاجات قبل ما تنقل: الماوس، و Tab، والزرار «حركة أقل».

**٦. وفي الآخر** افتح DevTools › Performance، وسجّل وانت بتحرّك الماوس على المسرح والتذكرة وبتعمل scroll.`,
          done: R`في Performance وانت بتحرّك الماوس وبتعمل scroll، مفيش frames أطول من 16.7ms كتير (Frames track أخضر) ومفيش «Forced reflow». الـ toggle وإعداد النظام الاتنين بيوقّفوا كل الحركات. التأثيرات اللي بتتبع الماوس مبتشتغلش على اللمس ([[(hover: hover) and (pointer: fine)]])، والمسرح على الموبايل منوّر كله. axe صفر مشاكل. وتقدر تقول لكل صف في جدول الصفحة ليه تكلفته كده (transform أو opacity أو paint).`,
          ext: R`زوّد لكل تأثير زرار «انسخ الكود»، وقيس الصفحة على CPU 6x slowdown وخفّف أتقل تأثير، وانشرها كـ portfolio piece.`,
          sol: R`~~~css css/effects.css
:root {
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --play: running;                        /* every CSS animation reads this, so one switch stops them all */
}
@media (prefers-reduced-motion: reduce) { :root { --play: paused; } }   /* works even with JavaScript off */
.reduce-motion { --play: paused; }                                       /* the "حركة أقل" button */

/* 1. spotlight: a dark sheet over the scene with a hole of light at --x/--y; paint only inside this card.
   Focus, touch and "less motion" get the house lights: the whole scene */
@media (hover: hover) and (pointer: fine) {
  html:not(.reduce-motion) .spot:not(:focus-visible)::after {
    content: ""; position: absolute; inset: 0; z-index: 1;
    background: radial-gradient(circle at var(--x, 52%) var(--y, 76%), #ffe9b01f 0 6rem, #0b0f14e8 11rem);
  }
}

/* 2. tilt: only transform changes, so the browser just moves a layer */
.tilt { transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transition: transform 0.15s ease-out; }

/* 3. flip */
.flip { width: 11.5rem; aspect-ratio: 5 / 7; perspective: 1000px; }
.flip__in { display: block; position: relative; height: 100%; transform-style: preserve-3d; transition: transform 0.6s var(--ease); }
.flip__face { position: absolute; inset: 0; width: auto; -webkit-backface-visibility: hidden; backface-visibility: hidden; }
.flip__back { transform: rotateY(180deg); }
@media (hover: hover) { .flip:hover .flip__in { transform: rotateY(180deg); } }
.flip:focus-within .flip__in, .flip.is-flipped .flip__in { transform: rotateY(180deg); }
.reduce-motion .flip .flip__in { transform: none; transition: none; }
.reduce-motion .flip__face { transform: none; transition: opacity 0.3s; }
.reduce-motion .flip__back { opacity: 0; }
.reduce-motion .flip:is(:hover, :focus-within, .is-flipped) .flip__back { opacity: 1; }
.reduce-motion .flip:is(:hover, :focus-within, .is-flipped) .flip__front { opacity: 0; }

/* 4. marquee: two copies side by side; the track moves by one copy, so the end looks like the start */
.marquee { overflow: hidden; }
.track { display: flex; width: max-content; animation: slide 30s linear infinite var(--play); }
.group { flex-wrap: nowrap; padding-inline: 3rem 0; }
.marquee:hover .track, .marquee:focus-within .track { animation-play-state: paused; }
@keyframes slide { to { translate: 50% 0; } }          /* RTL: the second copy waits on the left, so the track goes right */
.reduce-motion .marquee { overflow-x: auto; }          /* stopped: you scroll it yourself */

/* 5. glass + 6. blobs */
.stage { position: relative; overflow: hidden; isolation: isolate; }
.blob { position: absolute; z-index: -1; width: 17rem; height: 17rem; border-radius: 50%; filter: blur(34px); will-change: transform; animation: drift 14s ease-in-out infinite alternate var(--play); }
.blob--a { background: #ff8a3d; inset-inline-start: 4%; top: -2rem; }
.blob--b { background: #26c6d0; inset-inline-end: 14%; bottom: -3rem; animation-duration: 18s; }
@keyframes drift { to { transform: translate(-7rem, 2rem) scale(1.2); } }
.glass { border: 1px solid #ffffff4d; background: #10161ce6; }
@supports (backdrop-filter: blur(1px)) {
  .glass { background: #10161c94; backdrop-filter: blur(14px) saturate(1.4); }
}

/* 7. reveal: hidden only when JS is on and motion is allowed */
.js:not(.reduce-motion) [data-reveal]:not(.in) { opacity: 0; translate: 0 24px; }
.js:not(.reduce-motion) [data-reveal] { transition: opacity 0.5s var(--ease), translate 0.5s var(--ease); transition-delay: calc(var(--i) * 90ms); }

/* 8. counter: effects.js locks the width, and the digits hold on to the same edge */
.count { width: fit-content; text-align: start; }

/* 9. skeleton: a light band slides over (translate = composite), not background-position (paint) */
.sk { position: relative; overflow: hidden; display: block; border-radius: 0.5rem; background: #4d1a25; }
.sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0000, #ffffff2b, #0000); translate: 100% 0; animation: band 1.4s linear infinite var(--play); }
@keyframes band { to { translate: -100% 0; } }
.reduce-motion .sk::after { display: none; }
@media (prefers-reduced-motion: reduce) { .sk::after { display: none; } }
.sk--img { aspect-ratio: 80 / 52; }
.sk--line { height: 1rem; margin-block-start: 0.9rem; }
.sk--short { width: 45%; }

/* 10. magnetic */
.magnet-zone { display: inline-block; padding: 2.5rem 4rem; }
.magnet { translate: var(--mx, 0) var(--my, 0); transition: translate 0.2s ease-out; }
.reduce-motion :is(.magnet, .tilt) { transition: none; }   /* not even the slide back into place */
~~~

~~~js js/effects.js
const html = document.documentElement;
const system = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const calm = () => html.classList.contains("reduce-motion");
const ar = n => Math.round(n).toLocaleString("ar-EG");

// ---- the "حركة أقل" switch: the reader's choice OR the system setting
const less = document.querySelector(".less"), note = document.getElementById("less-note");
let chosen = false;
try { chosen = localStorage.getItem("less-motion") === "1"; } catch {}
function applyMotion() {
  const on = chosen || system.matches;
  html.classList.toggle("reduce-motion", on);
  less.setAttribute("aria-pressed", String(on));
  less.disabled = system.matches;                       // the system already asked: the button can't undo it
  note.textContent = system.matches ? "مفعّلة من إعدادات الجهاز." : "";
  if (on) document.querySelectorAll(".tilt, .magnet").forEach(el => el.removeAttribute("style"));
}
less.addEventListener("click", () => {
  chosen = !chosen;
  try { localStorage.setItem("less-motion", chosen ? "1" : "0"); } catch {}
  applyMotion();
});
system.addEventListener("change", applyMotion);
applyMotion();

// ---- pointer effects: only with a real mouse. The box is read once on enter, never on every move
function follow(el, onMove, onLeave) {
  let box = null;
  el.addEventListener("pointerenter", () => { box = el.getBoundingClientRect(); });
  el.addEventListener("pointermove", e => {
    if (!finePointer.matches || calm() || !box) return;
    onMove((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height, e, box);
  });
  el.addEventListener("pointerleave", () => { box = null; onLeave?.(); });
}

// 1. spotlight: two numbers, the CSS does the drawing
const spot = document.querySelector(".spot");
follow(spot, (x, y) => { spot.style.setProperty("--x", x * 100 + "%"); spot.style.setProperty("--y", y * 100 + "%"); });

// 2. tilt: up to 8 degrees each way
const tilt = document.querySelector(".tilt");
follow(tilt, (x, y) => { tilt.style.setProperty("--ry", (x - 0.5) * 16 + "deg"); tilt.style.setProperty("--rx", (0.5 - y) * 16 + "deg"); },
  () => tilt.removeAttribute("style"));

// 10. magnetic: 30% of the distance from the button's center to the pointer
const zone = document.querySelector(".magnet-zone"), magnet = zone.querySelector(".magnet");
let mbox = null;
zone.addEventListener("pointerenter", () => { mbox = magnet.getBoundingClientRect(); });
zone.addEventListener("pointermove", e => {
  if (!finePointer.matches || calm() || !mbox) return;
  magnet.style.setProperty("--mx", (e.clientX - (mbox.left + mbox.width / 2)) * 0.3 + "px");
  magnet.style.setProperty("--my", (e.clientY - (mbox.top + mbox.height / 2)) * 0.3 + "px");
});
zone.addEventListener("pointerleave", () => { mbox = null; magnet.removeAttribute("style"); });

// 3. flip button (outside the card, so its focus doesn't flip it through :focus-within)
const flipBtn = document.querySelector(".flip-btn"), flip = document.getElementById("flip");
flipBtn.addEventListener("click", () => {
  const on = flipBtn.getAttribute("aria-pressed") !== "true";
  flipBtn.setAttribute("aria-pressed", String(on));
  flip.classList.toggle("is-flipped", on);
});

// 7. reveal once
const io = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll("[data-reveal]").forEach(el => io.observe(el));

// 8. counter: width locked at the widest number with as many digits, final number in a hidden copy while it counts
const count = document.querySelector(".count");
const final = count.textContent;
count.textContent = final.replace(/[٠-٩]/g, "٨");
count.style.inlineSize = count.getBoundingClientRect().width + "px";
count.textContent = final;
new IntersectionObserver(([e], obs) => {
  if (!e.isIntersecting) return;
  obs.disconnect();
  if (calm()) return;                                    // less motion: the final number is already there
  const to = Number(count.dataset.to), said = Object.assign(document.createElement("span"), { className: "sr-only", textContent: final });
  count.after(said); count.setAttribute("aria-hidden", "true");
  let start;
  requestAnimationFrame(function frame(now) {
    start ??= now;
    const t = Math.min(1, (now - start) / 1200);
    count.textContent = ar(to * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(frame);
    else { count.removeAttribute("aria-hidden"); said.remove(); }
  });
}, { threshold: 0.6 }).observe(count);
~~~

~~~js measure.mjs
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
const U = new URL("index.html", import.meta.url).href;      // the page beside this file, no server
const b = await chromium.launch({ channel: "chrome" });

// moves the mouse across the three pointer effects, then scrolls the whole page; returns long frames and forced layouts
async function workout(p, label) {
  await p.evaluate(() => { window.__f = []; let last = performance.now(); const tick = now => { window.__f.push(now - last); last = now; if (!window.__stop) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  await b.startTracing(p, { categories: ["devtools.timeline", "disabled-by-default-devtools.timeline", "disabled-by-default-devtools.timeline.stack"] });
  for (const sel of [".spot", ".tilt", ".magnet-zone"]) {
    await p.locator(sel).scrollIntoViewIfNeeded();
    const r = await p.locator(sel).boundingBox();
    for (let i = 0; i <= 40; i++) await p.mouse.move(r.x + (r.width * i) / 40, r.y + r.height / 2 + Math.sin(i / 4) * r.height / 3);
  }
  for (let i = 0; i < 30; i++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(16); }
  const trace = JSON.parse((await b.stopTracing()).toString());
  const frames = await p.evaluate(() => { window.__stop = true; return window.__f.slice(1); });
  const events = trace.traceEvents || trace;
  const layouts = events.filter(e => e.name === "Layout");
  const forced = layouts.filter(e => e.args?.beginData?.stackTrace?.length);
  const forcedStyle = events.filter(e => e.name === "UpdateLayoutTree" && e.args?.beginData?.stackTrace?.length);
  const long = frames.filter(f => f > 16.7 * 1.5);
  console.log(label.padEnd(26) + " frames " + frames.length + "، أطول من 25ms: " + long.length + " (أطول واحد " + Math.round(Math.max(...frames)) + "ms) | Layout: " + layouts.length + "، forced layout: " + forced.length + "، forced style: " + forcedStyle.length + (forcedStyle.length && !forced.length ? " ← style من: " + [...new Set(forcedStyle.map(e => e.args.beginData.stackTrace[0].functionName + ":" + e.args.beginData.stackTrace[0].lineNumber))].join(" ") : "") + (forced[0] ? " ← " + forced[0].args.beginData.stackTrace[0].functionName + " سطر " + forced[0].args.beginData.stackTrace[0].lineNumber : ""));
}

// A. the real page, twice: a browser that has just opened draws every picture for the first time
let p;
for (const visit of ["أول زيارة", "تاني زيارة"]) {
  await p?.close();
  p = await (await b.newContext({ viewport: { width: 1000, height: 760 } })).newPage();
  await p.goto(U); await p.waitForTimeout(400);
  await workout(p, "الصفحة، " + visit);
}
const spotX = await p.$eval(".spot", e => e.style.getPropertyValue("--x"));
console.log("   spotlight --x بعد الحركة: " + spotX);
console.log("   axe: " + ((await new AxeBuilder({ page: p }).analyze()).violations.map(v => v.id + ":" + v.nodes.length).join(", ") || "0"));

// the switch
const running = () => p.evaluate(() => document.getAnimations().filter(a => a.playState === "running").map(a => (a.animationName || a.transitionProperty) + "@" + (a.effect.target.className || a.effect.target.tagName)));
console.log("B. قبل «حركة أقل»: animations شغالة " + (await running()).length + " | " + [...new Set(await running())].join(","));
await p.click(".less"); await p.waitForTimeout(300);
console.log("   بعد الضغط: aria-pressed=" + await p.$eval(".less", e => e.getAttribute("aria-pressed")) + " | شغالة " + (await running()).length + " " + (await running()).join(",") + " | وبعد 400ms كمان: " + (await p.waitForTimeout(400), (await running()).length) + " | reveal ظاهر: " + [...new Set(await p.$$eval("[data-reveal]", els => els.map(e => getComputedStyle(e).opacity)))].join(","));
const r = await p.locator(".tilt").boundingBox();
await p.locator(".tilt").scrollIntoViewIfNeeded(); await p.mouse.move(r.x + 5, r.y + 5); await p.mouse.move(r.x + r.width - 5, r.y + 5);
console.log("   tilt مع «حركة أقل»: style=" + await p.$eval(".tilt", e => e.getAttribute("style")));
await p.click(".less"); await p.close();

// C. the bad tilt: reads the box on every move, after writing a style
p = await (await b.newContext({ viewport: { width: 1000, height: 760 } })).newPage();
await p.goto(U); await p.waitForTimeout(300);
await p.evaluate(() => {
  const t = document.querySelector(".tilt"), c = t.cloneNode(true); t.replaceWith(c);          // drop the good listeners
  c.addEventListener("pointermove", function badTilt(e) {
    c.style.paddingBlock = 24 + Math.random() + "px";                                        // write something that changes layout
    const box = c.getBoundingClientRect();                                                   // then read: the browser must lay out now
    c.style.setProperty("--ry", ((e.clientX - box.left) / box.width - 0.5) * 16 + "deg");
  });
});
await workout(p, "tilt غلط (قراية كل حركة)");
await p.close();

// D. system setting + touch
p = await (await b.newContext({ viewport: { width: 1000, height: 760 }, reducedMotion: "reduce" })).newPage();
await p.goto(U); await p.waitForTimeout(300);
console.log("D. إعداد النظام reduce: شغالة " + (await p.evaluate(() => document.getAnimations().filter(a => a.playState === "running").length)) + " | الزرار disabled=" + await p.$eval(".less", e => e.disabled) + " | " + await p.textContent(".less-note"));
await p.close();
p = await (await b.newContext({ viewport: { width: 390, height: 760 }, hasTouch: true, isMobile: true })).newPage();
await p.goto(U); await p.waitForTimeout(300);
console.log("   موبايل باللمس: (hover: hover) and (pointer: fine) = " + await p.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches) + " | scrollWidth " + await p.evaluate(() => document.documentElement.scrollWidth));
const sb = await p.locator(".spot").boundingBox();
await p.dispatchEvent(".spot", "pointerenter"); await p.dispatchEvent(".spot", "pointermove", { clientX: sb.x + 10, clientY: sb.y + 10 });
console.log("   spotlight بعد pointermove باللمس: --x=" + JSON.stringify(await p.$eval(".spot", e => e.style.getPropertyValue("--x"))));
await p.close();
await b.close();
~~~

~~~view 900 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل التأثيرات</title>
<link rel="icon" href="images/logo.svg">
<script>
  // before the first paint: "less motion" if the system asks for it, or if the reader chose it last time
  (() => {
    let saved = null;
    try { saved = localStorage.getItem("less-motion"); } catch {}
    const html = document.documentElement;
    html.classList.add("js");
    if (saved === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches) html.classList.add("reduce-motion");
  })();
</script>
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/effects.css">
<script src="js/effects.js" defer></script>
</head>
<body>
<header class="panel">
  <div class="wrap panel__in">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">مسرح الضي</a>
    <nav aria-label="العرض">
      <a href="#fx2">الخدع</a>
      <a href="#fx7">الممثلين</a>
      <a href="#cost">البرنامج</a>
    </nav>
    <p class="less-note" id="less-note"></p>
    <button type="button" class="less" aria-pressed="false">حركة أقل</button>
  </div>
</header>

<main>
  <section class="fx fx--stage wrap" aria-labelledby="fx1">
    <div class="intro">
      <h1>معمل التأثيرات</h1>
      <p>١٠ تأثيرات بتتكرر في المواقع، كل واحد في الدور اللي بيعمله بجد. وليه بديل للكيبورد أو للمس.</p>
      <h2 id="fx1">١. كارت spotlight</h2>
      <p>المسرح ضلمة والكشّاف ماشي مع الماوس. الـ JS بيكتب <code>--x</code> و <code>--y</code> بس، والـ CSS بيرسم <code>radial-gradient</code>.</p>
      <p class="dare">فيه فار على المسرح. لقيته؟</p>
    </div>
    <a class="spot" href="#fx7" aria-label="مشهد من «ليلة على السطح»: شوف الممثلين">
      <img class="spot__scene" src="images/scene.svg" alt="" width="800" height="520">
      <span class="spot__drapes" aria-hidden="true"></span>
    </a>
  </section>

  <div class="wrap pair">
    <section class="fx" aria-labelledby="fx2">
      <h2 id="fx2">٢. tilt بيميل مع الماوس</h2>
      <p>التذكرة بتميل ناحية الماوس بـ <code>rotateX</code> و <code>rotateY</code>. مقاسها بيتقري مرة واحدة لما الماوس يدخل.</p>
      <div class="tilt" tabindex="0" role="group" aria-label="تذكرة">
        <div class="tilt__main"><strong>ليلة على السطح</strong><span>الخميس، الساعة ٩ بالليل</span><span>صف ٣، كرسي ١٤</span></div>
        <div class="tilt__stub"><img src="images/logo.svg" alt="" width="48" height="48"><span>دخول ١</span></div>
      </div>
    </section>

    <section class="fx fx--flip" aria-labelledby="fx3">
      <div>
        <h2 id="fx3">٣. flip card</h2>
        <p>بيتقلب مع الماوس، ومع الـ focus على اللينك اللي ورا، ومع الزرار.</p>
        <button type="button" class="flip-btn" aria-controls="flip" aria-pressed="false">اقلب الكارت</button>
      </div>
      <div class="flip" id="flip">
        <div class="flip__in">
          <div class="flip__face flip__front"><img src="images/card.svg" alt="كارت لعب مقلوب على ضهره" width="180" height="252"></div>
          <div class="flip__face flip__back"><img src="images/rabbit.svg" alt="" width="180" height="140"><strong>أرنب!</strong><a href="#cost">إزاي اتعملت؟</a></div>
        </div>
      </div>
    </section>
  </div>

  <section class="fx fx--sign" aria-labelledby="fx4">
    <div class="wrap">
      <h2 id="fx4">٤. marquee بيقف ومظبوط في RTL</h2>
      <p>نسختين جنب بعض، والتانية <code>inert</code>. بيقف مع الماوس والـ focus.</p>
    </div>
    <div class="marquee">
      <div class="track">
        <ul class="group"><li><a href="#fx4">ليلة على السطح</a></li><li><a href="#fx4">القطة اللي سرقت القمر</a></li><li><a href="#fx4">ست الدار</a></li><li><a href="#fx4">آخر أوتوبيس</a></li><li><a href="#fx4">عم حكاية</a></li></ul>
        <ul class="group" aria-hidden="true" inert><li><a href="#fx4">ليلة على السطح</a></li><li><a href="#fx4">القطة اللي سرقت القمر</a></li><li><a href="#fx4">ست الدار</a></li><li><a href="#fx4">آخر أوتوبيس</a></li><li><a href="#fx4">عم حكاية</a></li></ul>
      </div>
    </div>
  </section>

  <section class="fx fx--lights" aria-labelledby="fx5">
    <div class="wrap">
      <div>
        <h2 id="fx5">٥. لوحة زجاج و ٦. blobs</h2>
        <p>نور الكشّافات الملوّن: دايرتين مضببين بيتحركوا ببطء بـ <code>transform</code>، والـ blur بيترسم مرة. واللوحة فوقهم <code>backdrop-filter</code>، ولو المتصفح مش بيدعمه خلفيتها لون شبه مصمت.</p>
      </div>
      <div class="stage">
        <span class="blob blob--a" aria-hidden="true"></span>
        <span class="blob blob--b" aria-hidden="true"></span>
        <div class="glass"><strong>عرض الخميس</strong><span>الستارة الساعة ٩، والباب بيقفل ٨:٥٥</span></div>
      </div>
    </div>
  </section>

  <section class="fx wrap" aria-labelledby="fx7">
    <h2 id="fx7">٧. reveal بالتتابع</h2>
    <p>الممثلين بيطلعوا يحيّوا واحد ورا التاني، أول ما توصلهم بالـ scroll.</p>
    <ul class="reveal-list">
      <li data-reveal style="--i: 0"><img src="images/teller.svg" alt="" width="200" height="240"><strong>عم حكاية</strong><span>بيحكي وبينسى آخر الحكاية</span></li>
      <li data-reveal style="--i: 1"><img src="images/lady.svg" alt="" width="200" height="240"><strong>ست الدار</strong><span>عارفة أخبار الشارع كله</span></li>
      <li data-reveal style="--i: 2"><img src="images/cat.svg" alt="" width="200" height="240"><strong>القطة</strong><span>هي اللي عملتها</span></li>
      <li data-reveal style="--i: 3"><img src="images/moon.svg" alt="" width="200" height="240"><strong>القمر</strong><span>بيطلع في الفصل التالت</span></li>
    </ul>
  </section>

  <div class="wrap pair pair--flip">
    <section class="fx" aria-labelledby="fx8">
      <h2 id="fx8">٨. عدّاد</h2>
      <p>بيعدّ لحد القيمة مرة واحدة، والسطر مبيتحركش وهو بيعدّ.</p>
      <p class="stat"><strong class="count" data-to="1250">١٬٢٥٠</strong> متفرج حضروا الموسم ده</p>
    </section>

    <section class="fx" aria-labelledby="fx9">
      <h2 id="fx9">٩. skeleton</h2>
      <p>العرض الجاي لسه بيحمّل، فمكانه محجوز بنفس مقاس اللي جنبه.</p>
      <div class="shows">
        <article class="show"><img src="images/scene.svg" alt="" width="800" height="520"><h3>ليلة على السطح</h3><p>كل خميس</p></article>
        <div class="sk-card" role="status"><span class="sr-only">بيحمّل</span><span class="sk sk--img"></span><span class="sk sk--line"></span><span class="sk sk--line sk--short"></span></div>
      </div>
    </section>
  </div>

  <section class="fx fx--seats" aria-labelledby="fx10">
    <div class="wrap">
      <h2 id="fx10">١٠. زرار مغناطيسي</h2>
      <p>لما الماوس يقرب، الزرار بيتحرك ناحيته ٣٠٪ من المسافة. على اللمس وفي «حركة أقل» زرار عادي.</p>
      <div class="magnet-zone"><a class="btn magnet" href="#fx2">احجز كرسي</a></div>
    </div>
  </section>

  <section class="programme" aria-labelledby="cost">
    <div class="wrap">
      <h2 id="cost">كل تأثير بيكلّف إيه</h2>
      <p>برنامج العرض: مين بيتحرك، وبإيه، وبيكلّف قد إيه.</p>
      <div class="table-wrap" tabindex="0" role="region" aria-label="جدول التكلفة">
        <table>
          <thead><tr><th scope="col">التأثير</th><th scope="col">بيتحرك بإيه</th><th scope="col">التكلفة كل frame</th><th scope="col">البديل</th></tr></thead>
          <tbody>
            <tr><th scope="row">spotlight</th><td><code>background</code> (gradient)</td><td>paint للكارت بس</td><td>المسرح كله منوّر مع الـ focus واللمس</td></tr>
            <tr><th scope="row">tilt</th><td><code>transform</code></td><td>composite</td><td>زينة: focus ring عادي</td></tr>
            <tr><th scope="row">flip</th><td><code>transform</code></td><td>composite</td><td>focus على اللينك، وزرار، و crossfade</td></tr>
            <tr><th scope="row">marquee</th><td><code>translate</code></td><td>composite</td><td>بيقف بالماوس والـ focus، و scroll عادي</td></tr>
            <tr><th scope="row">زجاج</th><td>ثابت</td><td>blur لكل frame وراه حاجة بتتحرك</td><td>خلفية شبه مصمتة</td></tr>
            <tr><th scope="row">blobs</th><td><code>transform</code></td><td>composite (الـ blur مرة)</td><td>بتقف</td></tr>
            <tr><th scope="row">reveal</th><td><code>opacity</code> و <code>translate</code></td><td>composite</td><td>كله ظاهر</td></tr>
            <tr><th scope="row">عدّاد</th><td>الكلام نفسه</td><td>layout و paint لعنصر واحد</td><td>الرقم النهائي على طول</td></tr>
            <tr><th scope="row">skeleton</th><td><code>translate</code> لشريط فوقه</td><td>composite</td><td>لون ثابت</td></tr>
            <tr><th scope="row">مغناطيسي</th><td><code>translate</code></td><td>composite</td><td>زرار عادي</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</main>
<footer class="foot"><p class="wrap">«مسرح الضي» مسرح متخيل للتمرين.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** ستارة حمرا ومسرح ضلمة، ودايرة نور على عم حكاية. حرّك الماوس والنور بيمشي معاه، والفار مستخبي في الركن اللي تحت على اليمين. تحتها التذكرة بتميل، وكارت الساحر بيتقلب ويطلّع أرنب، ويافطة حمرا بأسامي العروض ماشية، ولوحة شفافة قدام نور برتقاني وتركواز. وبعدها أربع ممثلين بيطلعوا ورا بعض، وعدّاد لحد ١٬٢٥٠، وعرض لسه بيحمّل، وزرار «احجز كرسي» بيتشد للماوس فوق صفوف الكراسي، وفي الآخر برنامج العرض: جدول التكلفة.

**مفتاح واحد بيوقّف كل حاجة:**
- **CSS:** كل animation مكتوب فيها [[var(--play)]]. [[--play: paused]] بيتحط من [[@media (prefers-reduced-motion: reduce)]] (شغال حتى والـ JS مقفول)، ومن [[.reduce-motion]] (الزرار).
- **JS:** كل تأثير بيسأل [[calm()]] قبل ما يعمل حاجة.
- **السكربت اللي في الـ [[<head>]]:** بيحط الكلاس قبل أول رسم، فمفيش frame واحد بيتحرك قبل ما الإعداد يتقري.
- **لو الجهاز نفسه طالب reduce:** الزرار بيبقى مضغوط و [[disabled]]، ومكتوب جنبه «مفعّلة من إعدادات الجهاز». الصفحة متقدرش تلغي طلب الجهاز.

**الضلمة نفسها هي التأثير:** المشهد صورة كاملة، و [[effects.css]] بيفرش فوقها [[::after]] غامق فيه خرم نور عند [[--x]] و [[--y]]. فأي حد مالوش ماوس بيشوف المشهد كله: على اللمس الـ media مش بتشتغل، ومع «حركة أقل» و مع Tab ([[:not(:focus-visible)]]) الأنوار بتتفتح. البديل هنا مش كود زيادة، هو إن الضلمة ماتتفرشش.

**الماوس بس:** [[(hover: hover) and (pointer: fine)]] في الـ CSS وفي الـ JS. القياس على موبايل باللمس: الـ media = false، و [[pointermove]] ماغيّرش [[--x]].

**من غير forced reflow:** [[follow()]] بيقرا [[getBoundingClientRect()]] **مرة** في [[pointerenter]]، وكل [[pointermove]] بيكتب متغيرات بس. القراية بعد الكتابة في نفس الـ event بتجبر المتصفح يعمل layout حالًا (forced reflow). [[measure.mjs]] فيه نسخة غلط من الـ tilt بتعمل كده عشان نتأكد إن القياس بيمسكها: 40 forced layout، وكلهم بيشاوروا على [[badTilt]].

**تلات غلطات في القياس نفسه:**
- **الـ trace مكانش بيطلّع مين عمل الـ layout:** [[stackTrace]] بيظهر بس مع الـ category [[disabled-by-default-devtools.timeline.stack]]. من غيرها كل الـ forced كانت 0، حتى في النسخة الغلط.
- **النسخة الغلط الأولى مكانتش غلط كفاية:** كانت بتكتب [[--ry]] (transform بس) وبعدين تقرا. ده بيعمل style recalc مش layout. لازم تكتب حاجة بتغيّر المقاس ([[padding]]) **قبل** القراية.
- **أول زيارة في متصفح لسه فاتح طلّعت من 4 لـ 6 frames طويلة**، وأطول واحد بيوصل 547ms. شكلها الـ blobs، بس من غيرهم خالص الرقم زي ما هو. وتاني زيارة في نفس المتصفح: 0. ده أول رسم للصور في متصفح بارد، مش التأثيرات. عشان كده السكربت بيقيس زيارتين ويكتبهم الاتنين.

**الـ 6 «forced style» في الصفحة السليمة:** جايين من [[check:7653]]، ده كود Playwright نفسه وهو بيعمل [[boundingBox]] و [[scrollIntoViewIfNeeded]]، مش من الصفحة.

**«حركة أقل» والزرار المغناطيسي بعيد عن مكانه:** لازم يرجع على طول من غير ما يتزحلق: [[.reduce-motion :is(.magnet, .tilt) { transition: none }]]. الحركة الوحيدة اللي بتفضل هي fade كارت الساحر (0.3 ثانية)، وده البديل الهادي نفسه.

**الـ glass fallback:** [[@supports (backdrop-filter: blur(1px))]]. من غير دعم، اللوحة [[#10161ce6]] شبه مصمتة والكلام مقري. Chrome بيدعمه، فالـ fallback ماتجرّبش في متصفح من غير دعم.

**عشان تشغّل القياس عندك:** من جوه الفولدر [[npm i --no-save playwright-core @axe-core/playwright]]، وبعدها [[node measure.mjs]]. بيستعمل Chrome اللي على جهازك. وامسح [[node_modules]] قبل ما ترفع الموقع.

~~~text node measure.mjs على Chrome 159 (الماوس على ٣ تأثيرات ٤٠ حركة لكل واحد، و ٣٠ scroll)
الصفحة، أول زيارة          frames 621، أطول من 25ms: 6 (أطول واحد 547ms) | Layout: 0، forced layout: 0، forced style: 6 ← style من: check:7653 (Playwright)
الصفحة، تاني زيارة         frames 582، أطول من 25ms: 0 (أطول واحد 14ms) | Layout: 0، forced layout: 0، forced style: 6
   spotlight --x بعد الحركة: 97.5%
   axe: 0
B. قبل «حركة أقل»: animations شغالة 6 | slide@track، drift@blob ×2، band@sk ×3
   بعد الضغط: aria-pressed=true | شغالة 0 | reveal ظاهر: 1
   tilt مع «حركة أقل»: style=null (ماتحركش)
tilt غلط (قراية كل حركة)   frames 661، أطول من 25ms: 0 (أطول واحد 10ms) | Layout: 41، forced layout: 40 ← badTilt سطر 5
D. إعداد النظام reduce: شغالة 0 | الزرار disabled=true | مفعّلة من إعدادات الجهاز.
   موبايل باللمس: (hover: hover) and (pointer: fine) = false | scrollWidth 390
   spotlight بعد pointermove باللمس: --x=""

قياس تاني: CPU 6x slowdown (‏Emulation.setCPUThrottlingRate)، ٨٠ حركة على التذكرة، كل نسخة مرتين:
   tilt صح:   140 و 146 frame، أطول من 25ms: 30 و 12، الوسيط 16.7 و 13.4ms
   tilt غلط:   88 و 80 frame، أطول من 25ms: 77 و 79، الوسيط 53.4ms في الاتنين

العدّاد وهو بيعد: العرض 186px والحرف اليمين مكانه في ٨ قياسات، و CLS = 0
الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~

**الصراحة في الأرقام:** على جهاز سريع النسخة الغلط **مابتبانش**: ولا frame طويل، والفرق كله في عدد الـ forced layouts (40 مقابل 0). بطّأ الـ CPU ست مرات وهتبان: كل frame تقريبًا بقى 53ms. لو قست على جهازك بس، كنت هتقول «شغالة تمام». والـ ext (زرار «انسخ الكود»، والنشر) ماتعملش.` },
        { lvl: "فكرة",
          dir: "motion-tokens",
          t: R`حركة بهوية`,
          site: 1,
          pic: "motion-tokens",
          what: R`اختار ٣ قيم حركة لهوية موقعك: مدة قصيرة وطويلة، و easing واحد ([[--ease: cubic-bezier(...)]])، ومسافة الطلوع. وطبّقهم على كل الحركات في موقعك عشان تبقى «عيلة واحدة»، وصمّم بديل هادي لكل حركة لـ reduced motion بدل ما تلغيها بس.
معندكش موقع؟ «نسمة» محل شاي (متخيل) جاهز بصفحتين وواقف: صفحة المحل، وصفحة «دليل الحركة» فيها كل حركة بمثال حي وزرار «شغّل تاني». انت تكتب القيم في [[css/tokens.css]]، والحركات في [[css/motion.css]]، وأداة [[check-tokens.mjs]] بتمسك أي مدة اتكتبت برّه مكانها.`,
          tree: R`motion-tokens/ | فولدر المحل
  index.html | صفحة المحل. جاهزة
  guide.html | دليل الحركة: كل حركة شغالة قدامك، والأصل والبديل. جاهزة | أي حد جديد في الفريق يفتحها بدل ما يخمّن المدة من الكود
  css/ | ملفات الشكل، وكل ملف بيجاوب على سؤال واحد
    tokens.css | بكام؟ القيم بس. انت اللي بتعمله | الملف الوحيد اللي مسموح فيه رقم مدة. عايز الموقع كله أهدى؟ سطر واحد هنا
    motion.css | إيه بيتحرك وإزاي؟ انت اللي بتعمله | مفيهوش ولا رقم مدة، كله var()
    page.css | الشكل وهو واقف. جاهز ومتلمسهوش
  js/ | السكربت
    nasma.js | السلة والـ dialog و«شغّل تاني». جاهز | حتى هو مفيهوش مدد: الـ JavaScript بيقول إمتى، والـ CSS بيقول إزاي
  images/ | الرسومات، جاهزة
    hills.svg | التلال والهوا
    leaf.svg | الورقة اللي بتطير
    green.svg | علبة الشاي الأخضر
    mint.svg | علبة النعناع
    karkade.svg | علبة الكركديه
    chamomile.svg | علبة البابونج
    box.svg | علبة الاشتراك
    logo.svg | اللوجو
  check-tokens.mjs | الأداة اللي بتفتش على الأرقام. انت اللي بتعملها | جنب الصفحات مش جوه js/: دي بتشتغل على جهازك أو في الـ CI، مش عند الزائر`,
          ready: R`ده محل «نسمة» كامل من غير حركة، لو هتتمرّن عليه. ولو عندك موقع، استخدمه مكانه. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نسمة، شاي بياخد وقته</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/nasma.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نسمة</a>
    <nav aria-label="الموقع">
      <a href="index.html" aria-current="page">الشاي</a>
      <a href="guide.html">دليل الحركة</a>
    </nav>
    <p class="cart">السلة <b id="count">٠</b></p>
  </div>
</header>

<main>
  <section class="hero">
    <div class="wrap">
      <h1>شاي بياخد وقته</h1>
      <p>من التل لحد الكوباية، وعلى مهله.</p>
      <div class="row"><a class="btn btn--dark" href="#teas">اختار علبتك</a><button type="button" class="btn btn--line open">اشترك كل شهر</button></div>
    </div>
    <img class="hero__leaf glide" src="images/leaf.svg" alt="" width="92" height="48">
  </section>

  <section class="teas wrap" id="teas" aria-labelledby="teas-t">
    <h2 id="teas-t">٤ علب، وكل واحدة ليها وقتها</h2>
    <ul class="cards play">
      <li class="card" style="--i: 0"><img src="images/green.svg" alt="" width="200" height="260"><strong>شاي أخضر</strong><span>خفيف، للصبح</span><b>١٢٠ ج</b><button type="button" class="btn btn--ghost add" data-name="شاي أخضر" aria-label="ضيف شاي أخضر للسلة">ضيف</button></li>
      <li class="card" style="--i: 1"><img src="images/mint.svg" alt="" width="200" height="260"><strong>نعناع</strong><span>بعد الغدا</span><b>٨٥ ج</b><button type="button" class="btn btn--ghost add" data-name="نعناع" aria-label="ضيف نعناع للسلة">ضيف</button></li>
      <li class="card" style="--i: 2"><img src="images/karkade.svg" alt="" width="200" height="260"><strong>كركديه</strong><span>سخن أو متلّج</span><b>٩٥ ج</b><button type="button" class="btn btn--ghost add" data-name="كركديه" aria-label="ضيف كركديه للسلة">ضيف</button></li>
      <li class="card" style="--i: 3"><img src="images/chamomile.svg" alt="" width="200" height="260"><strong>بابونج</strong><span>قبل النوم</span><b>١١٠ ج</b><button type="button" class="btn btn--ghost add" data-name="بابونج" aria-label="ضيف بابونج للسلة">ضيف</button></li>
    </ul>
  </section>

  <section class="monthly" aria-labelledby="monthly-t">
    <div class="wrap">
      <img src="images/box.svg" alt="علبة كرتون فيها تلات علب شاي" width="420" height="300">
      <div>
        <h2 id="monthly-t">علبة كل شهر</h2>
        <p>٣ أنواع بنختارهم على حسب الجو، وبتوصلك أول الشهر. توقفها وقت ما تحب.</p>
        <button type="button" class="btn open">اشترك</button>
      </div>
    </div>
  </section>
</main>

<div class="toast" role="status"></div>
<dialog id="dlg" aria-labelledby="dlg-t">
  <img src="images/box.svg" alt="" width="420" height="300">
  <h2 id="dlg-t">اشترك في «نسمة»</h2>
  <p>علبة شاي كل شهر، وأول علبة هدية.</p>
  <form method="dialog"><button class="btn">تمام</button></form>
</dialog>
<footer class="foot"><p class="wrap">«نسمة» محل شاي متخيل للتمرين.</p></footer>
</body>
</html>
~~~

~~~html guide.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حركة «نسمة»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/nasma.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نسمة</a>
    <nav aria-label="الموقع">
      <a href="index.html">الشاي</a>
      <a href="guide.html" aria-current="page">دليل الحركة</a>
    </nav>
    <p class="cart">السلة <b id="count">٠</b></p>
  </div>
</header>

<main>
  <div class="cover">
    <div class="wrap">
      <h1>حركة «نسمة»</h1>
      <p>نسيم: بيبدأ بسرعة، وبينزل على مهله. القيم دي بس بيتعمل منها كل حركة في الموقع.</p>
      <dl class="tokens">
        <div><dt>قصيرة <code>--dur-short</code></dt><dd><bdi>160ms</bdi></dd></div>
        <div><dt>طويلة <code>--dur-long</code></dt><dd><bdi>420ms</bdi></dd></div>
        <div><dt>طلوع <code>--rise</code></dt><dd><bdi>12px</bdi></dd></div>
        <div class="curve"><dt>النسيم <code>--ease</code></dt><dd>
          <svg viewBox="0 0 240 130" role="img" aria-label="منحنى السرعة: بيطلع بسرعة في الأول، وبعدين بيفرد لحد الآخر"><path class="axis" d="M20 10V110H230"/><path class="line" d="M20 110C66.200 10 95.600 10 230 10"/></svg>
        </dd></div>
      </dl>
    </div>
  </div>

  <div class="wrap">
    <section class="demo" aria-labelledby="d1">
      <div>
        <h2 id="d1">١. الزرار</h2>
        <p>الـ hover والضغط: <code>--dur-short</code>.</p>
      </div>
      <div class="show row"><button type="button" class="btn">اطلب دلوقتي</button><button type="button" class="btn btn--ghost">المنيو</button></div>
    </section>

    <section class="demo" aria-labelledby="d2">
      <div>
        <h2 id="d2">٢. علب بتوصل</h2>
        <p>كل علبة <code>--dur-long</code> وبتطلع <code>--rise</code>، والتأخير بين كل واحدة نص المدة القصيرة.</p>
        <button type="button" class="btn btn--ghost replay" data-target="#arrive">شغّل تاني</button>
      </div>
      <ul class="show cards play" id="arrive">
        <li class="card" style="--i: 0"><img src="images/green.svg" alt="" width="200" height="260"><strong>شاي أخضر</strong></li>
        <li class="card" style="--i: 1"><img src="images/mint.svg" alt="" width="200" height="260"><strong>نعناع</strong></li>
        <li class="card" style="--i: 2"><img src="images/karkade.svg" alt="" width="200" height="260"><strong>كركديه</strong></li>
        <li class="card" style="--i: 3"><img src="images/chamomile.svg" alt="" width="200" height="260"><strong>بابونج</strong></li>
      </ul>
    </section>

    <section class="demo" aria-labelledby="d3">
      <div>
        <h2 id="d3">٣. toast و ٤. dialog</h2>
        <p>الاتنين <code>--dur-long</code>: الـ toast بيطلع، والـ dialog بيكبر من <code>--scale-from</code>.</p>
      </div>
      <div class="show row"><button type="button" class="btn add" data-name="نعناع">ضيف للسلة</button><button type="button" class="btn btn--ghost open">افتح الـ dialog</button></div>
    </section>

    <section class="demo" aria-labelledby="d5">
      <div>
        <h2 id="d5">٥. الورقة</h2>
        <p>نفس الـ easing على مهله: خمس مرات <code>--dur-long</code>، ومشوارها ٣٠ مرة <code>--rise</code>.</p>
        <button type="button" class="btn btn--ghost replay" data-target="#leaf">شغّل تاني</button>
      </div>
      <div class="show wind"><span id="leaf" class="play"><img class="glide" src="images/leaf.svg" alt="" width="92" height="48"></span></div>
    </section>

    <section class="calm" aria-labelledby="d6">
      <h2 id="d6">الأصل والبديل الهادي</h2>
      <div class="table-wrap" tabindex="0" role="region" aria-label="جدول الحركات">
        <table>
          <thead><tr><th scope="col">الحركة</th><th scope="col">الأصل</th><th scope="col">مع reduced motion</th></tr></thead>
          <tbody>
            <tr><th scope="row">hover وضغط الزرار</th><td>لون و <code>scale(0.97)</code> في 160ms</td><td>زي ما هي (صغيرة ومكانها)</td></tr>
            <tr><th scope="row">علب بتوصل</th><td>fade وطلوع 12px في 420ms بالتتابع</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">toast</th><td>fade وطلوع 12px في 420ms</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">dialog</th><td>fade وتكبير من 0.96 في 420ms</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">الورقة</th><td>fade ومشوار 360px في 2100ms</td><td>fade في مكانها في 800ms</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</main>

<div class="toast" role="status"></div>
<dialog id="dlg" aria-labelledby="dlg-t">
  <img src="images/box.svg" alt="" width="420" height="300">
  <h2 id="dlg-t">اشترك في «نسمة»</h2>
  <p>علبة شاي كل شهر، وأول علبة هدية.</p>
  <form method="dialog"><button class="btn">تمام</button></form>
</dialog>
<footer class="foot"><p class="wrap">«نسمة» محل شاي متخيل للتمرين.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready: the shop and the guide standing still, for both pages. Don't edit it, and don't write a duration here:
   what moves lives in motion.css, and the numbers it moves with live in tokens.css */
*, *::before, *::after { box-sizing: border-box; }
:root { --sun: #ffd23f; --deep: #125c45; --ink: #0c3429; --rust: #b83f1c; --paper: #fffaeb; --sage: #e4efc9; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; color: var(--ink); background: var(--paper); }
h1, h2, p, ul, dl, dd { margin: 0; padding: 0; }
ul { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
code { display: inline-block; direction: ltr; padding: 0 0.35em; border-radius: 4px; background: #125c4521; font-size: 0.88em; line-height: 1.5; }
.wrap { width: min(72rem, 100% - 2rem); margin-inline: auto; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
:focus-visible { outline: 3px solid var(--rust); outline-offset: 3px; }

.top { background: var(--sun); }
.top .wrap { display: flex; align-items: center; gap: 0.5rem 1.5rem; min-height: 4.5rem; }
.brand { display: flex; align-items: center; gap: 0.6rem; margin-inline-end: auto; color: inherit; font-size: 1.6rem; font-weight: 800; text-decoration: none; }
.top nav { display: flex; }
.top nav a { padding: 0.6rem 0.8rem; color: inherit; font-weight: 600; text-decoration: none; }
.top nav a:hover, .top nav [aria-current] { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 0.45em; }
.cart b { display: inline-block; min-width: 2em; border-radius: 0.4rem; background: var(--deep); color: #fff; text-align: center; }

.btn { display: inline-block; padding: 0.55rem 1.4rem; border: 2px solid var(--deep); border-radius: 0.5rem; background: var(--deep); color: #fff; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }
.btn:hover { background: #0c4434; }
.btn--ghost, .btn--line { background: none; color: var(--deep); }
.btn--ghost:hover { background: #125c451f; }
.btn--line { background: var(--sun); }
.btn--line:hover { background: #ffe48a; }

.hero { position: relative; min-height: 31rem; background: var(--sun) url("../images/hills.svg") 50% 100% / max(100%, 62rem) auto no-repeat; overflow: hidden; }
.hero .wrap { position: relative; z-index: 1; padding-block-start: 2.25rem; }
.hero h1 { max-width: 7em; font-size: 4.25rem; line-height: 1.15; }
.hero p { margin-block: 0.5rem 1.25rem; font-size: 1.3rem; }
.hero__leaf { position: absolute; inset-inline-start: 49%; top: 4.5rem; width: 7.5rem; }

/* tins on a shelf */
.teas { padding-block: 2.5rem; }
.teas h2, .monthly h2 { margin-block-end: 1.5rem; font-size: 2rem; line-height: 1.4; }
.cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; text-align: center; }
.card { display: grid; justify-items: center; align-content: start; }
.card img { width: 11rem; }
.card strong { width: 100%; border-block-start: 12px solid #c9934a; padding-block-start: 0.6rem; font-size: 1.25rem; }
.card b { font-size: 1.15rem; }
.card .btn { margin-block-start: 0.6rem; }

.monthly { background: var(--deep); color: #fff; }
.monthly .wrap { display: grid; grid-template-columns: 24rem 1fr; align-items: center; gap: 2rem 4rem; padding-block: 2.5rem; }
.monthly h2 { margin-block-end: 0.5rem; }
.monthly p { max-width: 30rem; margin-block-end: 1.25rem; font-size: 1.15rem; }
.monthly .btn { border-color: var(--sun); background: var(--sun); color: var(--ink); }
.monthly .btn:hover { background: #ffe48a; }

/* the guide */
.cover { background: var(--deep); color: #fff; }
.cover .wrap { padding-block: 2.25rem; }
.cover h1 { font-size: 3.25rem; line-height: 1.2; }
.cover p { max-width: 36rem; font-size: 1.15rem; }
.cover code { background: #ffffff24; }
.tokens { display: grid; grid-template-columns: repeat(3, auto) 17rem; align-items: end; justify-content: space-between; gap: 1.5rem 2.5rem; margin-block-start: 1.75rem; }
.tokens dd { font-size: 3.25rem; font-weight: 800; line-height: 1.3; color: var(--sun); }
.curve svg { display: block; width: 100%; direction: ltr; }
.curve path { fill: none; stroke-linecap: round; }
.axis { stroke: #ffffff80; stroke-width: 2; }
.line { stroke: var(--sun); stroke-width: 6; }

.demo { display: grid; grid-template-columns: 20rem 1fr; align-items: center; gap: 1rem 3rem; padding-block: 2rem; border-block-end: 2px solid #c9dca0; }
.demo h2, .calm h2 { font-size: 1.5rem; line-height: 1.5; }
.demo .replay { margin-block-start: 0.75rem; }
.show { min-height: 9rem; padding: 1.5rem; border-radius: 0.75rem; background: var(--sage); }
.show.row { justify-content: center; }
.show .card img { width: 7rem; }
.show .card strong { border-block-start-width: 8px; font-size: 1rem; }
.wind { display: grid; align-items: center; justify-items: end; overflow: hidden; background: var(--sun); }
.wind img { margin-inline-end: 3rem; }

.calm { padding-block: 2rem 2.5rem; }
.table-wrap { overflow-x: auto; }
table { width: 100%; min-width: 34rem; border-collapse: collapse; }
th, td { padding: 0.65rem 0.75rem; border-block-end: 1px solid #b9cf8b; text-align: start; }
thead th { border-block-end: 3px solid var(--deep); }

.toast { position: fixed; inset-block-end: 1.25rem; inset-inline: 0; z-index: 5; width: fit-content; margin-inline: auto; padding: 0.8rem 1.5rem; border-radius: 0.5rem; border-inline-start: 8px solid var(--sun); background: var(--ink); color: #fff; font-weight: 700; }
.toast:empty { display: none; }
dialog { width: min(25rem, 100vw - 2rem); padding: 1.5rem; border: 0; border-block-start: 10px solid var(--sun); border-radius: 0.75rem; background: var(--paper); color: inherit; text-align: center; }
dialog img { width: 14rem; margin-inline: auto; }
dialog h2 { font-size: 1.5rem; }
dialog p { margin-block-end: 1rem; }
dialog::backdrop { background: #0c3429a6; }
.foot { padding-block: 1.25rem; background: var(--sage); }

@media (max-width: 60rem) {
  .cards { grid-template-columns: 1fr 1fr; row-gap: 2rem; }
  .show.cards { grid-template-columns: repeat(4, 1fr); }
  .monthly .wrap { grid-template-columns: 1fr 1fr; gap: 1.5rem; }
  .demo { grid-template-columns: 1fr; }
  .tokens { grid-template-columns: repeat(3, auto); }
}
@media (max-width: 40rem) {
  .top .wrap { flex-wrap: wrap; padding-block: 0.5rem; }
  .top nav { order: 3; width: 100%; margin-inline: -0.8rem; }
  .hero { min-height: 33rem; }
  .hero h1 { font-size: 3rem; }
  .hero__leaf { inset-inline-start: 12%; top: 17rem; }
  .card img { width: 9rem; }
  .monthly .wrap { grid-template-columns: 1fr; }
  .tokens { grid-template-columns: 1fr 1fr; justify-content: start; }
  .tokens dd { font-size: 2.3rem; }
  .cover h1 { font-size: 2.5rem; }
  .show { padding: 1rem; }
  .show.cards { grid-template-columns: 1fr 1fr; }
}
~~~

~~~js js/nasma.js
// ready, for both pages. No duration here either: JavaScript only says when, the CSS says how
const ar = n => n.toLocaleString("ar-EG");

// «شغّل تاني»: take the class off, force one style pass, put it back, so the animation starts from zero
document.querySelectorAll(".replay").forEach(btn => btn.addEventListener("click", () => {
  const el = document.querySelector(btn.dataset.target);
  el.classList.remove("play");
  void el.offsetWidth;                    // a deliberate read: without it the browser merges remove+add and nothing replays
  el.classList.add("play");
}));

const toast = document.querySelector(".toast"), count = document.getElementById("count");
let items = 0;
document.querySelectorAll(".add").forEach(btn => btn.addEventListener("click", () => {
  count.textContent = ar(++items);
  toast.textContent = "";                 // empty first, so the same words are a new message and a new arrival
  requestAnimationFrame(() => (toast.textContent = btn.dataset.name + " في السلة."));
}));
document.querySelectorAll(".open").forEach(btn => btn.addEventListener("click", () => document.getElementById("dlg").showModal()));
~~~

~~~svg images/hills.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 460" width="1200" height="460"><circle cx="250" cy="150" r="96" fill="#fff3c4"/><circle cx="250" cy="150" r="74" fill="#fff"/><path d="M0 310Q240 180 520 290T1200 330V460H0z" fill="#8cc152"/><path d="M0 380Q260 280 560 360T1200 330V460H0z" fill="#2f9e5b"/><path d="M-20 404Q300 364 640 392T1220 384" fill="none" stroke="#1f7f49" stroke-width="10.92" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 20" stroke-dashoffset="0"/><path d="M-20 430Q300 390 640 418T1220 410" fill="none" stroke="#1f7f49" stroke-width="10.92" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 20" stroke-dashoffset="13"/><path d="M0 440Q360 350 760 410T1200 392V460H0z" fill="#125c45"/><path d="M-20 448Q300 412 640 437.2T1220 430" fill="none" stroke="#0c4a37" stroke-width="10.08" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="26 20" stroke-dashoffset="0"/><g transform="translate(-345 86)"><path d="M905 250V210h70v52z" fill="#fff"/><path d="M892 214l48 -36l48 36z" fill="#d9532c"/><rect x="930" y="222" width="18" height="33" fill="#125c45"/></g><path d="M672 122Q600 62 520 100T330 70Q290 40 330 22T370 60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M684 168Q600 132 520 170T380 160" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M190 34Q140 14 90 30M640 40Q590 20 540 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(660 214) rotate(200) scale(0.55)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#125c45"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(470 196) rotate(150) scale(0.6)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#2f9e5b"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(120 60) rotate(20) scale(0.5)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#125c45"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
~~~

~~~svg images/leaf.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 92 48" width="92" height="48"><g transform="translate(4 24) rotate(0) scale(1)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#2f9e5b"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
~~~

~~~svg images/green.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260"><ellipse cx="100" cy="250" rx="86" ry="8" fill="#0002"/><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#1f7f49"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#2f9e5b"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#1f7f49"/><path d="M20 222H180V232H20z" fill="#ffd23f"/><rect x="36" y="74" width="128" height="136" fill="#fff8dc" rx="64"/><g transform="translate(0 -8)"><g transform="translate(100 152)"><g transform="translate(0 40) rotate(-115) scale(0.85)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#2f9e5b"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(0 40) rotate(-65) scale(0.85)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#8cc152"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#1f7f49" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M0 40v16" fill="none" stroke="#1f7f49" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>
~~~

~~~svg images/mint.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260"><ellipse cx="100" cy="250" rx="86" ry="8" fill="#0002"/><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#177a73"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#22a39a"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#177a73"/><path d="M20 222H180V232H20z" fill="#ffd23f"/><rect x="36" y="74" width="128" height="136" fill="#fff8dc" rx="64"/><g transform="translate(0 -8)"><g transform="translate(100 150)"><g transform="translate(0 34) rotate(-90) scale(1)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#1f7f49"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(0 34) rotate(-140) scale(0.72)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#1f7f49"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(0 34) rotate(-40) scale(0.72)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#1f7f49"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#d8f0b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M0 34V54" fill="none" stroke="#1f7f49" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>
~~~

~~~svg images/karkade.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260"><ellipse cx="100" cy="250" rx="86" ry="8" fill="#0002"/><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#8f1537"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#c4204b"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#8f1537"/><path d="M20 222H180V232H20z" fill="#ffd23f"/><rect x="36" y="74" width="128" height="136" fill="#fff8dc" rx="64"/><g transform="translate(0 -8)"><g transform="translate(100 146)"><g transform="rotate(0)"><path d="M0 0Q-26 -22 -14 -46Q0 -56 14 -46Q26 -22 0 0z" fill="#c4204b"/><path d="M0 -8V-36" fill="none" stroke="#7d1030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(72)"><path d="M0 0Q-26 -22 -14 -46Q0 -56 14 -46Q26 -22 0 0z" fill="#c4204b"/><path d="M0 -8V-36" fill="none" stroke="#7d1030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(144)"><path d="M0 0Q-26 -22 -14 -46Q0 -56 14 -46Q26 -22 0 0z" fill="#c4204b"/><path d="M0 -8V-36" fill="none" stroke="#7d1030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(216)"><path d="M0 0Q-26 -22 -14 -46Q0 -56 14 -46Q26 -22 0 0z" fill="#c4204b"/><path d="M0 -8V-36" fill="none" stroke="#7d1030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="rotate(288)"><path d="M0 0Q-26 -22 -14 -46Q0 -56 14 -46Q26 -22 0 0z" fill="#c4204b"/><path d="M0 -8V-36" fill="none" stroke="#7d1030" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M0 0Q10 22 4 44" fill="none" stroke="#f0b429" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="46" r="5" fill="#f0b429"/><circle cx="-3" cy="40" r="3.5" fill="#f0b429"/><circle cx="11" cy="40" r="3.5" fill="#f0b429"/></g></g></svg>
~~~

~~~svg images/chamomile.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 260" width="200" height="260"><ellipse cx="100" cy="250" rx="86" ry="8" fill="#0002"/><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#c95d14"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#f07f2e"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#c95d14"/><path d="M20 222H180V232H20z" fill="#ffd23f"/><rect x="36" y="74" width="128" height="136" fill="#fff8dc" rx="64"/><g transform="translate(0 -8)"><g transform="translate(100 148)"><path d="M0 10Q2 36 -4 56M-2 40q14 -4 20 -14" fill="none" stroke="#2f9e5b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="rotate(0 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(30 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(60 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(90 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(120 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(150 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(180 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(210 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(240 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(270 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(300 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><g transform="rotate(330 0 -6)"><ellipse cx="0" cy="-36" rx="8" ry="17" fill="#fff" stroke="#e2d3a0" stroke-width="2"/></g><circle cx="0" cy="-6" r="17" fill="#f0b429"/><circle cx="-5" cy="-10" r="2.5" fill="#c98a12"/><circle cx="5" cy="-4" r="2.5" fill="#c98a12"/><circle cx="0" cy="-1" r="2" fill="#c98a12"/></g></g></svg>
~~~

~~~svg images/box.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300"><ellipse cx="210" cy="284" rx="180" ry="10" fill="#0003"/><g transform="translate(60 10) scale(.62)"><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#1f7f49"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#2f9e5b"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#1f7f49"/><path d="M20 222H180V232H20z" fill="#ffd23f"/></g><g transform="translate(150 -4) scale(.68)"><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#8f1537"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#c4204b"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#8f1537"/><path d="M20 222H180V232H20z" fill="#ffd23f"/></g><g transform="translate(250 14) scale(.6)"><path d="M46 40V22Q46 10 58 10H142Q154 10 154 22V40z" fill="#c95d14"/><path d="M20 72Q20 38 54 38H146Q180 38 180 72V236Q180 250 166 250H34Q20 250 20 236z" fill="#f07f2e"/><path d="M150 38Q180 40 180 72V236Q180 250 166 250H150z" fill="#c95d14"/><path d="M20 222H180V232H20z" fill="#ffd23f"/></g><path d="M40 120H380V270Q380 284 366 284H54Q40 284 40 270z" fill="#e0b06a"/><path d="M300 120H380V270Q380 284 366 284H300z" fill="#c9934a"/><path d="M40 120L8 160H296L300 120zM380 120l32 40H330L300 120z" fill="#f0c98a"/><g transform="translate(130 218) rotate(-14) scale(1.05)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#125c45"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#f0c98a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="24" fill="#125c45"/><path d="M8 20Q20 10 30 18T42 16M8 31Q18 24 27 29" fill="none" stroke="#ffd23f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(17 36) rotate(-28) scale(0.32)"><path d="M0 0Q14 -24 44 -20Q66 -14 84 0Q62 20 40 20Q14 18 0 0z" fill="#8cc152"/><path d="M4 0Q40 2 78 0M22 0l10 -9M38 1l11 -10M30 1l9 9M48 1l9 8" fill="none" stroke="#125c45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>
~~~`,
          start: R`**١. موقعك ولا «نسمة»؟** لو عندك موقع، اشتغل عليه: دوّر في الـ CSS على [[transition]] و [[animation]]، واكتب كل المدد اللي لقيتها. غالبًا هتلاقي 200 و 250 و 300 و 0.4s من غير سبب، وده بالظبط اللي هنلمّه. ولو معندكش، افتح «ملفات جاهزة» اللي فوق ونزّل [[motion-tokens.zip]] وفكّه.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd motion-tokens
ni css/tokens.css, css/motion.css, check-tokens.mjs
code .
~~~

~~~bash
cd motion-tokens
touch css/tokens.css css/motion.css check-tokens.mjs
code .
~~~

(الصفحتين بيقروا الملفين دول من الأول. في موقعك انت زوّد اللينكين بإيدك، و [[tokens.css]] الأول.)

**٣. القيم قبل الحركات.** اوصف البراند بكلمة واحدة (نسيم؟ زنبرك؟ آلة دقيقة؟)، وبعدها اختار easing شبه الكلمة. جرّب المنحنى من DevTools: دوس على المربع الصغير اللي جنب [[cubic-bezier]] في لوحة Styles.

**٤. حركة حركة، والدليل مفتوح جنبك.** اكتب قاعدة في [[motion.css]]، واحفظ، ودوس «شغّل تاني» في [[guide.html]].

**٥. البديل الهادي في [[tokens.css]] بس.** لو لقيت نفسك بتكتب [[@media (prefers-reduced-motion)]] جوه [[motion.css]]، يبقى فيه قيمة كان المفروض تبقى توكن.`,
          done: R`كل الحركات في الموقع بتقرا من التوكنز دي ومفيش مدة مكتوبة بإيدك ([[node check-tokens.mjs]] بيخرج بـ 0)، ولكل حركة سطر في جدول: الأصل والبديل الهادي.`,
          ext: R`زوّد في [[guide.html]] شريط يغيّر [[--dur-long]] من 100 لـ 1000 والصفحة شغالة، وجرّب DevTools › Animations panel لتبطيئها. وشغّل [[check-tokens.mjs]] في الـ CI.`,
          sol: R`المثال: هوية حركة لبراند شاي متخيل «نسمة». الفكرة «نسيم»: بداية سريعة ونزول طويل ناعم.

~~~css css/tokens.css
/* motion tokens for «نسمة»: the only place in the site where a duration, an easing or a distance is written */
:root {
  --dur-short: 160ms;                         /* small feedback: hover, press, a toggle */
  --dur-long: 420ms;                          /* something arrives: a card, a toast, a dialog */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);     /* fast start, long soft landing: the "breeze" of the brand */
  --rise: 12px;                               /* how far things travel when they arrive */
  --scale-from: 0.96;                         /* a dialog grows from this */
}

/* the calm version is the same family, not "nothing": no travel, no growing, everything a short fade */
@media (prefers-reduced-motion: reduce) {
  :root {
    --dur-long: var(--dur-short);
    --rise: 0px;
    --scale-from: 1;
  }
}
~~~

~~~css css/motion.css
/* every motion here reads the tokens: no "ms", no cubic-bezier, no px of travel written by hand */

/* 1. button: hover and press = small feedback = short */
.btn { transition: background-color var(--dur-short) var(--ease), scale var(--dur-short) var(--ease); }
.btn:active { scale: 0.97; }

/* 2. tins arrive = long + rise, one after the other */
.play .card { animation: arrive var(--dur-long) var(--ease) both; animation-delay: calc(var(--i) * var(--dur-short) / 2); }
@keyframes arrive { from { opacity: 0; translate: 0 var(--rise); } }

/* 3. toast = long + rise from the bottom */
.toast:not(:empty) { animation: arrive var(--dur-long) var(--ease) both; }

/* 4. dialog = long + grow (scale-from) */
dialog[open] { animation: grow var(--dur-long) var(--ease); }
@keyframes grow { from { opacity: 0; scale: var(--scale-from); } }

/* 5. the leaf: the same breeze, five times slower. Its journey is counted in --rise, so the calm version doesn't travel */
.hero .glide, .play .glide { animation: glide calc(var(--dur-long) * 5) var(--ease) both; }
@keyframes glide { from { opacity: 0; translate: calc(var(--rise) * 30) calc(var(--rise) * -3); } }
~~~

~~~js check-tokens.mjs
// node check-tokens.mjs: fails if any file in css/ except tokens.css writes a duration or an easing by hand
import fs from "node:fs";

const bad = [], files = fs.readdirSync("css").filter(f => f.endsWith(".css") && f !== "tokens.css");
for (const file of files) {
  fs.readFileSync("css/" + file, "utf8").split("\n").forEach((line, i) => {
    const code = line.replace(/\/\*.*?\*\//g, "");                       // comments don't count
    // (?<![-\w]): the keyword ease alone, not the end of var(--ease)
    const hit = code.match(/\b\d*\.?\d+m?s\b|cubic-bezier\(|(?<![-\w])(ease|ease-in|ease-out|ease-in-out|linear)(?![-\w])/);
    if (hit && /transition|animation/.test(code)) bad.push("css/" + file + ":" + (i + 1) + "  " + hit[0] + "  ← " + code.trim());
  });
}
if (bad.length) { console.log("مكتوب بإيدك بدل التوكن:\n" + bad.join("\n")); process.exitCode = 1; }
else console.log("كل الحركات في " + files.join(" و ") + " بتقرا من tokens.css");
~~~

~~~view 900 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نسمة، شاي بياخد وقته</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/nasma.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نسمة</a>
    <nav aria-label="الموقع">
      <a href="index.html" aria-current="page">الشاي</a>
      <a href="guide.html">دليل الحركة</a>
    </nav>
    <p class="cart">السلة <b id="count">٠</b></p>
  </div>
</header>

<main>
  <section class="hero">
    <div class="wrap">
      <h1>شاي بياخد وقته</h1>
      <p>من التل لحد الكوباية، وعلى مهله.</p>
      <div class="row"><a class="btn btn--dark" href="#teas">اختار علبتك</a><button type="button" class="btn btn--line open">اشترك كل شهر</button></div>
    </div>
    <img class="hero__leaf glide" src="images/leaf.svg" alt="" width="92" height="48">
  </section>

  <section class="teas wrap" id="teas" aria-labelledby="teas-t">
    <h2 id="teas-t">٤ علب، وكل واحدة ليها وقتها</h2>
    <ul class="cards play">
      <li class="card" style="--i: 0"><img src="images/green.svg" alt="" width="200" height="260"><strong>شاي أخضر</strong><span>خفيف، للصبح</span><b>١٢٠ ج</b><button type="button" class="btn btn--ghost add" data-name="شاي أخضر" aria-label="ضيف شاي أخضر للسلة">ضيف</button></li>
      <li class="card" style="--i: 1"><img src="images/mint.svg" alt="" width="200" height="260"><strong>نعناع</strong><span>بعد الغدا</span><b>٨٥ ج</b><button type="button" class="btn btn--ghost add" data-name="نعناع" aria-label="ضيف نعناع للسلة">ضيف</button></li>
      <li class="card" style="--i: 2"><img src="images/karkade.svg" alt="" width="200" height="260"><strong>كركديه</strong><span>سخن أو متلّج</span><b>٩٥ ج</b><button type="button" class="btn btn--ghost add" data-name="كركديه" aria-label="ضيف كركديه للسلة">ضيف</button></li>
      <li class="card" style="--i: 3"><img src="images/chamomile.svg" alt="" width="200" height="260"><strong>بابونج</strong><span>قبل النوم</span><b>١١٠ ج</b><button type="button" class="btn btn--ghost add" data-name="بابونج" aria-label="ضيف بابونج للسلة">ضيف</button></li>
    </ul>
  </section>

  <section class="monthly" aria-labelledby="monthly-t">
    <div class="wrap">
      <img src="images/box.svg" alt="علبة كرتون فيها تلات علب شاي" width="420" height="300">
      <div>
        <h2 id="monthly-t">علبة كل شهر</h2>
        <p>٣ أنواع بنختارهم على حسب الجو، وبتوصلك أول الشهر. توقفها وقت ما تحب.</p>
        <button type="button" class="btn open">اشترك</button>
      </div>
    </div>
  </section>
</main>

<div class="toast" role="status"></div>
<dialog id="dlg" aria-labelledby="dlg-t">
  <img src="images/box.svg" alt="" width="420" height="300">
  <h2 id="dlg-t">اشترك في «نسمة»</h2>
  <p>علبة شاي كل شهر، وأول علبة هدية.</p>
  <form method="dialog"><button class="btn">تمام</button></form>
</dialog>
<footer class="foot"><p class="wrap">«نسمة» محل شاي متخيل للتمرين.</p></footer>
</body>
</html>
~~~

~~~view 1000 1100 guide.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حركة «نسمة»</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/motion.css">
<script src="js/nasma.js" defer></script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نسمة</a>
    <nav aria-label="الموقع">
      <a href="index.html">الشاي</a>
      <a href="guide.html" aria-current="page">دليل الحركة</a>
    </nav>
    <p class="cart">السلة <b id="count">٠</b></p>
  </div>
</header>

<main>
  <div class="cover">
    <div class="wrap">
      <h1>حركة «نسمة»</h1>
      <p>نسيم: بيبدأ بسرعة، وبينزل على مهله. القيم دي بس بيتعمل منها كل حركة في الموقع.</p>
      <dl class="tokens">
        <div><dt>قصيرة <code>--dur-short</code></dt><dd><bdi>160ms</bdi></dd></div>
        <div><dt>طويلة <code>--dur-long</code></dt><dd><bdi>420ms</bdi></dd></div>
        <div><dt>طلوع <code>--rise</code></dt><dd><bdi>12px</bdi></dd></div>
        <div class="curve"><dt>النسيم <code>--ease</code></dt><dd>
          <svg viewBox="0 0 240 130" role="img" aria-label="منحنى السرعة: بيطلع بسرعة في الأول، وبعدين بيفرد لحد الآخر"><path class="axis" d="M20 10V110H230"/><path class="line" d="M20 110C66.200 10 95.600 10 230 10"/></svg>
        </dd></div>
      </dl>
    </div>
  </div>

  <div class="wrap">
    <section class="demo" aria-labelledby="d1">
      <div>
        <h2 id="d1">١. الزرار</h2>
        <p>الـ hover والضغط: <code>--dur-short</code>.</p>
      </div>
      <div class="show row"><button type="button" class="btn">اطلب دلوقتي</button><button type="button" class="btn btn--ghost">المنيو</button></div>
    </section>

    <section class="demo" aria-labelledby="d2">
      <div>
        <h2 id="d2">٢. علب بتوصل</h2>
        <p>كل علبة <code>--dur-long</code> وبتطلع <code>--rise</code>، والتأخير بين كل واحدة نص المدة القصيرة.</p>
        <button type="button" class="btn btn--ghost replay" data-target="#arrive">شغّل تاني</button>
      </div>
      <ul class="show cards play" id="arrive">
        <li class="card" style="--i: 0"><img src="images/green.svg" alt="" width="200" height="260"><strong>شاي أخضر</strong></li>
        <li class="card" style="--i: 1"><img src="images/mint.svg" alt="" width="200" height="260"><strong>نعناع</strong></li>
        <li class="card" style="--i: 2"><img src="images/karkade.svg" alt="" width="200" height="260"><strong>كركديه</strong></li>
        <li class="card" style="--i: 3"><img src="images/chamomile.svg" alt="" width="200" height="260"><strong>بابونج</strong></li>
      </ul>
    </section>

    <section class="demo" aria-labelledby="d3">
      <div>
        <h2 id="d3">٣. toast و ٤. dialog</h2>
        <p>الاتنين <code>--dur-long</code>: الـ toast بيطلع، والـ dialog بيكبر من <code>--scale-from</code>.</p>
      </div>
      <div class="show row"><button type="button" class="btn add" data-name="نعناع">ضيف للسلة</button><button type="button" class="btn btn--ghost open">افتح الـ dialog</button></div>
    </section>

    <section class="demo" aria-labelledby="d5">
      <div>
        <h2 id="d5">٥. الورقة</h2>
        <p>نفس الـ easing على مهله: خمس مرات <code>--dur-long</code>، ومشوارها ٣٠ مرة <code>--rise</code>.</p>
        <button type="button" class="btn btn--ghost replay" data-target="#leaf">شغّل تاني</button>
      </div>
      <div class="show wind"><span id="leaf" class="play"><img class="glide" src="images/leaf.svg" alt="" width="92" height="48"></span></div>
    </section>

    <section class="calm" aria-labelledby="d6">
      <h2 id="d6">الأصل والبديل الهادي</h2>
      <div class="table-wrap" tabindex="0" role="region" aria-label="جدول الحركات">
        <table>
          <thead><tr><th scope="col">الحركة</th><th scope="col">الأصل</th><th scope="col">مع reduced motion</th></tr></thead>
          <tbody>
            <tr><th scope="row">hover وضغط الزرار</th><td>لون و <code>scale(0.97)</code> في 160ms</td><td>زي ما هي (صغيرة ومكانها)</td></tr>
            <tr><th scope="row">علب بتوصل</th><td>fade وطلوع 12px في 420ms بالتتابع</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">toast</th><td>fade وطلوع 12px في 420ms</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">dialog</th><td>fade وتكبير من 0.96 في 420ms</td><td>fade بس في 160ms</td></tr>
            <tr><th scope="row">الورقة</th><td>fade ومشوار 360px في 2100ms</td><td>fade في مكانها في 800ms</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</main>

<div class="toast" role="status"></div>
<dialog id="dlg" aria-labelledby="dlg-t">
  <img src="images/box.svg" alt="" width="420" height="300">
  <h2 id="dlg-t">اشترك في «نسمة»</h2>
  <p>علبة شاي كل شهر، وأول علبة هدية.</p>
  <form method="dialog"><button class="btn">تمام</button></form>
</dialog>
<footer class="foot"><p class="wrap">«نسمة» محل شاي متخيل للتمرين.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** محل شاي أصفر، وورقة شجر بتدخل من ناحية العنوان وتهدى فوق خط الهوا، و ٤ علب بيوصلوا على الرف ورا بعض. «ضيف» بيطلّع toast تحت، و «اشترك» بيفتح dialog بيكبر من الوسط. وصفحة «دليل الحركة» فيها القيم بخط كبير، وتحتها كل حركة لوحدها مع «شغّل تاني»، وفي الآخر جدول الأصل والبديل.

**٣ قيم بس:** مدة قصيرة للرد على إيدك (hover وضغط)، وطويلة لحاجة بتوصل (علبة وtoast وdialog)، و easing واحد، ومسافة طلوع. كل حركة في [[css/motion.css]] بتقرا [[var(--…)]]. لو غيّرت [[--ease]] في سطر واحد، الصفحتين بيتغيروا مع بعض.

**محتاج حركة أبطأ؟ احسبها، ماتكتبش رقم جديد:** الورقة بتطير 2100ms و 360px. مفيش توكن رابع: [[calc(var(--dur-long) * 5)]] و [[calc(var(--rise) * 30)]]. فهي لسه من العيلة، ولو التوكن اتغير بتتغير معاه.

**البديل الهادي من التوكنز نفسها:** مع reduce، [[tokens.css]] بيغيّر ٣ قيم: [[--rise: 0px]] و [[--scale-from: 1]] و [[--dur-long]] = القصيرة. فكل حركة بتبقى fade قصير من غير ما تتحرك، من غير ولا سطر زيادة في [[motion.css]]. والورقة كمان: ٣٠ مرة صفر = صفر، فبتظهر في مكانها. ده الفرق بين «بديل» و «إلغاء»: لسه فيه إشارة إن حاجة جت، بس من غير حركة.

**[[check-tokens.mjs]]:** بيلف على كل ملف في [[css/]] غير [[tokens.css]]، وأي [[300ms]] أو [[ease]] أو [[cubic-bezier(]] في سطر فيه [[transition]] أو [[animation]] بيوقّعه. حطه في الـ CI جنب الـ lint. وهو بيقرا سطر سطر: لو كتبت الـ transition على كذا سطر، المدة اللي في سطر لوحدها هتعدّي.

**غلطة في الأداة نفسها:** أول نسخة وقّعت الملف السليم، وقالت إن [[var(--ease)]] = [[ease]]، لأن [[\b]] بيعتبر الـ [[-]] حد كلمة. التصليح: [[(?<![-\w])ease]]، يعني «ease» مش جاية بعد شرطة أو حرف.

**«شغّل تاني»:** شيل الكلاس، واقرا [[offsetWidth]]، ورجّعه. من غير القراية المتصفح بيدمج الشيل والرجوع في frame واحد، فمحصلش حاجة (اتجرّب: صفر حركات اشتغلت). دي القراية الوحيدة المقصودة.

~~~text node check-tokens.mjs
الملفات السليمة:
كل الحركات في motion.css و page.css بتقرا من tokens.css        exit 0
نسخة فيها transition: background-color 300ms ease:
مكتوب بإيدك بدل التوكن:
css/motion.css:4  300ms  ← .btn { transition: background-color 300ms ease, scale var(--dur-short) var(--ease); }        exit 1
(أول نسخة من الأداة كانت بتوقّع السليم: css/motion.css:4 ease ← … var(--ease) … ٥ سطور)
~~~

~~~text المدد الحقيقية وقت التشغيل على Chrome 159 (getAnimations() و getComputedTiming().duration)
            arrive (علبة و toast)     grow (dialog)       glide (الورقة)            background-color
عادي:       420ms translate 12px     420ms scale 0.96    2100ms translate 360px    160ms
reduce:     160ms translate 0px      160ms scale 1       800ms translate 0px       160ms
العلب: التأخير 0 و 80 و 160 و 240ms في الحالتين
«شغّل تاني»: currentTime بعد 30ms = 20ms (الحركة بدأت من الأول)
عرض 320 و 390 و 768 و 1200: مفيش scroll بالعرض في الصفحتين
axe على الصفحتين (والـ dialog مفتوح): 0   الـ validator على الـ HTML والـ CSS: مفيش رسايل
~~~` }
      ],
      items: [
        {
          cmd: "transition و @keyframes",
          ref: [
            { t: "MDN: Using CSS transitions", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions/Using" },
            { t: "MDN: Using CSS animations", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using" },
            { t: "MDN: transition", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition" },
            { t: "MDN: @keyframes", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes" },
            { t: "MDN: <time>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/time" },
            { t: "MDN: transition-delay", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-delay" },
            { t: "MDN: transition-property", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-property" },
            { t: "MDN Curriculum: Transform & animate CSS", url: "https://developer.mozilla.org/en-US/curriculum/extensions/transform-and-animate-css/" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "حركة ناعمة بالـ CSS بس",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** مع [[transition: all 300ms]]، أنهي تغيير من دول هيتحرك بنعومة وأنهي هيقفز: [[opacity: 0 → 1]]، و [[transform: scale(.9) → none]]، و [[background-color]]، و [[display: none → block]]، و [[height: 0 → auto]]، و [[visibility: hidden → visible]]؟ اكتب، وجرّب كل واحد بكلاس بيتضاف.`, done: R`opacity و transform و background-color ناعمين، و display و [[height: auto]] بيقفزوا (محتاجين [[@starting-style]] و [[transition-behavior: allow-discrete]] و [[interpolate-size]] في درس لاحق)، و visibility بيتقلب مرة واحدة في أول أو آخر الـ transition. وفهمت ليه [[transition: all]] خطر: بيحرّك حاجات مكنتش قاصدها.`, sol: R`~~~live 190 190 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>إيه اللي بيتحرك؟</title>
<style>
  .box { transition: all 300ms; background-color: #fff; }
  #o { opacity: 0; } #o.on { opacity: 1; }
  #t { transform: scale(.9); } #t.on { transform: none; }
  #b.on { background-color: #000; }
  #d { display: none; } #d.on { display: block; }
  #h { height: 0; overflow: hidden; } #h.on { height: auto; }
  #v { visibility: hidden; } #v.on { visibility: visible; }
</style>
</head>
<body>
<main>
  <h1>التجربة</h1>
  <div class="box" id="o">opacity</div>
  <div class="box" id="t">transform</div>
  <div class="box" id="b">background</div>
  <div class="box" id="d">display</div>
  <div class="box" id="h">height</div>
  <div class="box" id="v">visibility</div>
  <button onclick="document.querySelectorAll('.box').forEach((b) => b.classList.add('on'))">شغّل</button>
</main>
</body>
</html>
~~~

~~~js console
document.querySelector("button").click();
document.getAnimations().map((a) => a.transitionProperty);
~~~

**الإجابة:** [[opacity]] و [[transform]] و [[background-color]] ناعمين، و [[display]] و [[height: auto]] بيقفزوا، و [[visibility]] بيتقلب مرة واحدة.

**القاعدة:** الـ transition محتاج قيمتين يقدر يحسب بينهم. رقم لرقم تمام، و [[none]] لـ [[matrix]] تمام، لون للون تمام.

- [[display]] مفيش حاجة بين [[none]] و [[block]].
- [[height: auto]] مش رقم، فالمتصفح مش عارف يحسب خطوات. الحل الحديث [[interpolate-size]] (درس لاحق).
- [[visibility]] بيبقى visible طول الحركة لو رايح visible، فبيظهر فجأة ويفضل ظاهر.

**ليه [[transition: all]] خطر:** بيحرّك أي خاصية هتتغيّر في المستقبل، حتى لو مش قصدك، وبيأثر على الأداء.

**الغلطة الشائعة:** تعمل [[height: 0 → auto]] وتستنى حركة. الكلام بيقفز، و [[transition]] ملوش أثر.

~~~text الناتج
الـ transitions اللي اشتغلت فعلًا:
opacity ، transform ، background-color ، visibility

بعد 120ms:
opacity 0.855 ، scale 0.9855 ، background rgb(37, 37, 37)   (لسه بيتحركوا)
display block ، height 18px ، visibility visible            (وصلوا فورًا)

display و height مش في اللستة خالص.
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** موقع حاطط [[@media (prefers-reduced-motion: reduce) { * { animation-duration: .01ms !important } }]] بس، وفيه loader بـ [[infinite]]. فعّل reduce من DevTools › Rendering وبص على الـ loader، واطبع [[document.getAnimations()[0].effect.getComputedTiming().currentIteration]].`, done: R`الـ loader بيترعش بدل ما يقف، والرقم بيطلع بالآلاف (قسناه 10001 بعد 300ms في Chrome 156). بعد ما زوّدت [[animation-iteration-count: 1 !important]] الحركة خلصت و [[getAnimations()]] رجّعت لستة فاضية.`, sol: R`~~~live 130 130 loader.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>loader</title>
<style>
  .loader { width: 2rem; height: 2rem; border: 3px solid #cbd5e1; border-top-color: #0f766e; border-radius: 50%; animation: spin 1s linear infinite; }
  @keyframes spin { to { rotate: 1turn; } }
  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
  }
</style>
</head>
<body>
<main><h1>بيحمّل</h1><div class="loader" role="status" aria-label="بيحمّل"></div></main>
</body>
</html>
~~~

**ليه كان بيترعش:** [[animation-duration: .01ms]] بيخلي كل لفة تخلص في جزء من الميلي ثانية، و [[infinite]] لسه شغالة، فالأنيميشن بيلف آلاف المرات. ده عكس المطلوب: الحركة بقت أسرع مش أقل.

**التصليح:** [[animation-iteration-count: 1 !important]] بيخليها لفة واحدة، فبتخلص على طول.

**ملحوظة:** الـ loader بيفضل واقف، والـ [[role="status"]] و [[aria-label]] لسه بيقولوا إنه بيحمّل. حركة أقل مش معناها إن المعلومة تضيع.

**الغلطة الشائعة:** تنسخ الـ snippet ده من النت وتفتكر إن duration لوحدها كفاية.

~~~text الناتج
مع reduce بعد 300ms:

قبل:  document.getAnimations().length = 1 ، currentIteration = 5385
بعد:  document.getAnimations().length = 0

(الرقم بيتغيّر مع وقت القياس. الدرس قاس 10001.)
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** اعمل ٣ حركات صغيرة من غير JavaScript: نقطة «مباشر» بتنبض بـ [[scale]] و [[opacity]] (ping)، ونجوم بتلمع كل واحدة بـ [[animation-delay]] مختلف من [[--i]]، و «موجة صوت» من ٥ أعمدة بـ [[scaleY]] و delays متدرجة.`, done: R`التلاتة شغالين بـ transform و opacity بس (مفيش width ولا height ولا top في الـ keyframes)، والأعمدة بتتحرك من تحت مش من النص ([[transform-origin: bottom]])، ومع reduce التلاتة واقفين في شكل مفهوم.`, sol: R`~~~live 350 350 shapes.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>٣ حركات</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; display: grid; gap: 2rem; }
  .live { display: inline-flex; align-items: center; gap: .5rem; }
  .dot { position: relative; inline-size: .75rem; block-size: .75rem; border-radius: 50%; background: #dc2626; }
  .dot::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: inherit; animation: ping 1.2s ease-out infinite; }
  @keyframes ping { to { transform: scale(2.5); opacity: 0; } }

  .stars { display: flex; gap: .5rem; font-size: 2rem; color: #b45309; }
  .stars span { animation: twinkle 1.6s ease-in-out infinite; animation-delay: calc(var(--i) * 200ms); }
  @keyframes twinkle { 50% { transform: scale(.7); opacity: .4; } }

  .wave { display: flex; align-items: flex-end; gap: .25rem; block-size: 3rem; }
  .wave span { inline-size: .5rem; block-size: 100%; background: #0f766e; transform-origin: bottom;
               animation: bar 1s ease-in-out infinite; animation-delay: calc(var(--i) * 120ms); }
  @keyframes bar { 0%, 100% { transform: scaleY(.3); } 50% { transform: scaleY(1); } }

  @media (prefers-reduced-motion: reduce) {
    .dot::after, .stars span, .wave span { animation: none; }
    .wave span { transform: scaleY(.6); }
  }
</style>
</head>
<body>
<main>
  <h1>حركات صغيرة</h1>
  <p class="live"><span class="dot" aria-hidden="true"></span> مباشر</p>
  <p class="stars" aria-hidden="true">
    <span style="--i: 0">★</span><span style="--i: 1">★</span><span style="--i: 2">★</span>
  </p>
  <div class="wave" aria-hidden="true">
    <span style="--i: 0"></span><span style="--i: 1"></span><span style="--i: 2"></span><span style="--i: 3"></span><span style="--i: 4"></span>
  </div>
</main>
</body>
</html>
~~~

**كل حركة:**

- **ping:** [[::after]] دايرة فوق النقطة، بتكبر وتختفي. الدايرة الأصلية ثابتة، فالمعنى فاضل.
- **النجوم:** [[--i]] في الـ HTML، و [[animation-delay: calc(var(--i) * 200ms)]] بيفرّق البداية من غير ما تكتب class لكل نجمة.
- **الموجة:** [[transform-origin: bottom]] عشان [[scaleY]] يكبّر من تحت. من غيره العمود يكبر من النص.

كل الـ keyframes [[transform]] و [[opacity]] بس، ودول بيتعملوا في الـ compositor من غير layout.

**reduce:** مش بس وقف. [[.wave span]] ليها [[scaleY(.6)]] عشان تفضل شكل مفهوم، بدل ما تبقى أعمدة كاملة متساوية.

**الغلطة الشائعة:** تعمل الموجة بـ [[height]]. ده layout في كل frame.

~~~text الناتج
عادي:    9 animations ، transform-origin 4px 48px (تحت)
reduce:  0 animations ، scaleY = 0.6 ثابت

width و height و top و left في الـ keyframes: صفر
axe صفر ، وعلى 360 مفيش scroll أفقي
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** shimmer للـ skeleton مرتين: مرة بـ [[@keyframes]] على [[background-position]]، ومرة بـ [[::after]] فيه gradient بيتحرك بـ [[translateX]]. شغّل DevTools › Rendering › Paint flashing.`, done: R`النسخة الأولى بتنوّر أخضر طول الوقت (repaint كل frame)، والتانية مبتنوّرش غير مرة في الأول لأن transform بيتعمل في الـ compositor. وكتبت إمتى الفرق ده يهم (لستة فيها ٢٠ skeleton على موبايل ضعيف).`, sol: R`النسخة التقيلة:

~~~live 160 160 bad.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>shimmer بالخلفية</title>
<style>
  .sk { block-size: 1rem; margin-block: .5rem; border-radius: .25rem;
        background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%);
        background-size: 200% 100%; animation: move 1.2s linear infinite; }
  @keyframes move { to { background-position: -200% 0; } }
</style>
</head>
<body><main><h1>قايمة</h1><div class="sk"></div><div class="sk"></div><div class="sk"></div></main></body>
</html>
~~~

النسخة الخفيفة:

~~~live 160 160 good.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>shimmer بـ transform</title>
<style>
  .sk { position: relative; overflow: hidden; block-size: 1rem; margin-block: .5rem; border-radius: .25rem; background: #e2e8f0; }
  .sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, #f8fafc, transparent);
               transform: translateX(-100%); animation: slide 1.2s linear infinite; }
  @keyframes slide { to { transform: translateX(100%); } }
  @media (prefers-reduced-motion: reduce) { .sk::after { animation: none; } }
</style>
</head>
<body><main><h1>قايمة</h1><div class="sk"></div><div class="sk"></div><div class="sk"></div></main></body>
</html>
~~~

**ليه الفرق:** [[background-position]] لازم يترسم من جديد كل frame، فالمتصفح بيعيد الـ paint. [[transform]] على عنصر في طبقة لوحده: الصورة مرسومة مرة، والـ compositor بيحركها بس.

**ازاي تشوفها:** DevTools › Rendering › Paint flashing: اللي بيتعمل له repaint بينوّر أخضر. وفي القياس استخدمت trace وعدّيت أحداث [[Paint]].

**امتى يهم:** ٣ عناصر على لابتوب مش هتحس. ٢٠ skeleton في لستة على موبايل ضعيف الفرق بيبان بطارية وسلاسة.

**الغلطة الشائعة:** تنسى [[overflow: hidden]] على الأب، فالـ [[::after]] يطلع برا الكارت.

~~~text الناتج
trace لمدة ثانية واحدة:

               Paint     Layout
background     608       0
transform      28        0
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** scroll reveal: [[[data-reveal]]] بيبدأ [[opacity: 0; translate: 0 16px]] وبيظهر لما يدخل الشاشة بكلاس [[in]] من IntersectionObserver، وكل عنصر [[transition-delay: calc(var(--i) * 80ms)]]، و [[unobserve]] بعد أول ظهور. والإخفاء بيبدأ بس لو html عليه كلاس [[js]].`, done: R`مع JavaScript مقفول كل المحتوى ظاهر من الأول، ومعاه العناصر بتطلع ورا بعض مرة واحدة بس (الـ scroll لفوق وتحت مبيعيدهاش)، ومع reduce بتظهر من غير حركة.`, sol: R`~~~live 470 470 reveal.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>scroll reveal</title>
<script>document.documentElement.classList.add("js");$__lt/script>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .gap { block-size: 120vh; }
  .card { padding: 1rem; margin-block: 1rem; border: 1px solid #94a3b8; border-radius: .5rem; }
  .js [data-reveal] { opacity: 0; translate: 0 16px; transition: opacity .4s, translate .4s; transition-delay: calc(var(--i) * 80ms); }
  .js [data-reveal].in { opacity: 1; translate: 0 0; }
  @media (prefers-reduced-motion: reduce) {
    .js [data-reveal] { opacity: 1; translate: 0 0; transition: none; }
  }
</style>
</head>
<body>
<main>
  <h1>مميزاتنا</h1>
  <div class="gap"></div>
  <div class="card" data-reveal style="--i: 0">سرعة</div>
  <div class="card" data-reveal style="--i: 1">أمان</div>
  <div class="card" data-reveal style="--i: 2">دعم</div>
</main>
<script>
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
$__lt/script>
</body>
</html>
~~~

**ليه شغال:**

- سكربت صغير جدًا في [[<head>]] بيحط كلاس [[js]] على html، و CSS الإخفاء كله شرطه [[.js]]. فلو JavaScript مقفول، مفيش إخفاء أصلًا.
- [[IntersectionObserver]] بيقول إمتى العنصر دخل الشاشة، من غير ما تقرا مقاسات مع كل scroll.
- [[unobserve]] بعد أول ظهور، فالحركة مبتتكررش.
- [[transition-delay: calc(var(--i) * 80ms)]] بيطلّعهم ورا بعض.

**reduce:** الـ media بتلغي الإخفاء والحركة، فالمحتوى ظاهر من الأول.

**الغلطة الشائعة:** تكتب [[[data-reveal] { opacity: 0 }]] من غير [[.js]]. أي خطأ في تحميل JavaScript يخفي المحتوى كله، ومحركات البحث ممكن تشوف صفحة فاضية.

~~~text الناتج
قبل الـ scroll:    opacity 0 ، 0 ، 0
بعد الـ scroll:    opacity 1 ، 1 ، 1 ، وكلهم عليهم in
لفوق وتحت تاني:    فضلوا 1 (مبتتعادش)

JavaScript مقفول: الكروت الـ 3 ظاهرة في لقطة الصفحة
reduce: opacity 1 ، transition-duration 0s
axe صفر
~~~` },
            { lvl: 'تحدي', t: R`**مسألة:** marquee لوجوهات لا نهائي: المحتوى مكرر مرتين جوه [[display: flex; width: max-content]] و [[translateX(-50%)]] بيلف من غير ما يبان مكان الوصلة. وقّفه مع [[:hover]] و [[:focus-within]] بـ [[animation-play-state: paused]]، وظبّطه في RTL، ومع reduce خليه لستة بـ scroll أفقي عادي.`, done: R`مفيش نطة ولا فراغ عند نقطة التكرار في الاتجاهين، وفي RTL عملت keyframes تانية لـ [[translateX(50%)]] (لأن [[animation-direction: reverse]] بيعكس الوقت مش الاتجاه فبيبيّن فراغ)، والنسخة المكررة عليها [[aria-hidden="true"]] فقارئ الشاشة بيقرا اللوجوهات مرة واحدة.`, sol: R`~~~live 160 160 marquee.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>marquee</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .marquee { overflow: hidden; padding-block: 1rem; }
  .track { display: flex; inline-size: max-content; animation: slide 20s linear infinite; }
  :dir(rtl) .track { animation-name: slide-rtl; }
  .group { display: flex; gap: 2rem; padding-inline-end: 2rem; margin: 0; list-style: none; }
  .group li { padding: .5rem 1rem; border: 1px solid #94a3b8; border-radius: .5rem; white-space: nowrap; }
  .marquee:hover .track, .marquee:focus-within .track { animation-play-state: paused; }
  @keyframes slide { to { transform: translateX(-50%); } }
  @keyframes slide-rtl { to { transform: translateX(50%); } }
  @media (prefers-reduced-motion: reduce) {
    .marquee { overflow-x: auto; }
    .track { animation: none; }
    .group[aria-hidden] { display: none; }
  }
</style>
</head>
<body>
<main>
  <h1>عملاؤنا</h1>
  <section class="marquee" aria-label="لوجوهات العملاء" tabindex="0">
    <div class="track">
      <ul class="group">
        <li>النور</li><li>الشروق</li><li>البحيرة</li><li>الواحة</li><li>الفيروز</li><li>القلعة</li>
      </ul>
      <ul class="group" aria-hidden="true">
        <li>النور</li><li>الشروق</li><li>البحيرة</li><li>الواحة</li><li>الفيروز</li><li>القلعة</li>
      </ul>
    </div>
  </section>
</main>
</body>
</html>
~~~

**ليه مفيش وصلة باينة:** المحتوى مكرر مرتين في [[.track]]، و [[width: max-content]] عرضه ضعف. [[translateX(-50%)]] بيحرّكه نص عرضه، يعني نسخة كاملة بالظبط، فآخر frame شكله زي أول frame.

**[[padding-inline-end]]** على كل مجموعة، مش [[gap]] بين المجموعتين، عشان المسافة الأخيرة تتحسب جوه الـ 50%.

**RTL:** [[reverse]] بيعكس الوقت مش الاتجاه، والـ track بيبدأ من اليمين، فبيبان فراغ. keyframes تانية بـ [[translateX(50%)]] هي الصح.

**قارئ الشاشة:** النسخة المكررة [[aria-hidden="true"]]، فالأسماء بتتقري مرة.

**reduce:** الحركة تقف، والنسخة المكررة تختفي، و [[overflow-x: auto]] يديك scroll عادي.

**الغلطة الشائعة:** تكرر المحتوى وتنسى [[aria-hidden]]، فالقارئ يقول كل لوجو مرتين.

~~~text الناتج
                 البداية (left - right)   النهاية            الحركة
ltr              0 - 1353                 -676.5 - 676.5     676.5
rtl              -73 - 1280               603.5 - 1956.5     676.5

عرض track = 1353 ، كل مجموعة 676: الحركة = مجموعة واحدة بالظبط.

الحالة: running ، مع hover: paused ، مع Tab: paused
ariaSnapshot: 6 عناصر مش 12
reduce: 0 animations ، scroll أفقي جوه القسم 676 / 360 ، والصفحة نفسها مفيش فيها scroll
axe صفر
~~~` },
          ],
          desc: R`[[transition]] بيحرّك التغيير بين حالتين: من العادي للـ hover مثلًا. و [[@keyframes]] بيعرّف حركة بمراحل تشتغل لوحدها (loader بيلف، أو عنصر بيطلع من تحت أول ما الصفحة تفتح) وبتتشغّل بـ [[animation]].

حرّك [[transform]] و [[opacity]] بس لو تقدر، دول المتصفح بيحرّكهم من غير ما يعيد حساب الصفحة. وأي حركة لازم تتلغي أو تخف مع [[prefers-reduced-motion]].`,
          example: R`.card {
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgb(0 0 0 / 0.12); }
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
.reveal { animation: fade-up 500ms ease-out both; animation-delay: calc(var(--i, 0) * 80ms); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}`,
          try: R`اعمل 6 كروت بـ [[.reveal]] و [[style="--i: 0"]] و 1 و 2... وشوفهم بيطلعوا ورا بعض. وبعدين من DevTools › Rendering فعّل [[prefers-reduced-motion: reduce]] واعمل refresh.`,
          flag: "script",
          deep: {
            why: "الحركة الصغيرة بتقول للمستخدم إيه اللي حصل (الكارت ده بيتضغط، والمنيو دي فتحت منين). بس الحركة التقيلة بتخلي الموقع يقطّع على الموبايل، والحركة الكبيرة (parallax و zoom) بتعمل دوخة حقيقية لناس عندهم مشاكل في الاتزان، ودول بيفعّلوا «reduce motion» في النظام.",
            how: R`المتصفح بيرسم كل frame على مراحل: Style (يحسب الـ CSS)، وبعدين Layout (يحسب أماكن ومقاسات كل حاجة)، وبعدين Paint (يلوّن البكسلات)، وبعدين Composite (يركّب الطبقات). تغيير [[width]] أو [[top]] أو [[margin]] بيعيد الـ Layout لكل اللي حواليه كل frame. تغيير [[background]] أو [[color]] بيعيد الـ Paint. أما [[transform]] و [[opacity]] فبيتعملوا في مرحلة الـ Composite غالبًا، على الـ GPU، فالحركة بتفضل ناعمة حتى لو الـ JavaScript مشغول.

[[transition: all]] بيحرّك أي خاصية تتغير، حتى اللي مش قصدك، فحدد الخصائص. والـ easing: [[ease-out]] للحاجات اللي بتدخل (سريع وبيهدى)، و [[ease-in]] للي بتخرج، والمدة للـ UI بين 150 و 300ms.

[[animation-fill-mode: both]] بيطبّق أول frame قبل ما الحركة تبدأ (مهم مع الـ delay) وآخر frame بعد ما تخلص.

في Tailwind: [[transition-transform duration-200 ease-out hover:-translate-y-1]]، و [[animate-spin]] و [[animate-pulse]] جاهزين، وتعمل حركة جديدة بـ [[--animate-fade-up]] في [[@theme]] ومعاها الـ keyframes. و [[motion-safe:]] و [[motion-reduce:]] للـ media query. وفي مشاريع حقيقية كان فيه [[@media (prefers-reduced-motion: reduce)]] بيوقف الحركات الزينة، ودا بالظبط الصح.`,
            when: "الـ hover والـ focus وفتح وقفل العناصر والتحميل. لو الحركة محتاجة تتبع state في React أو تشتغل والعنصر بيتشال من الصفحة، استخدم motion (الدرس الجاي).",
            mistakes: R`تحرّك [[height]] أو [[left]] فالموبايل يقطّع. [[transition: all 1s]]. حركات طويلة (أكتر من نص ثانية) على حاجات بتتكرر كتير. وتنسى reduced-motion، أو تحلها بـ [[animation: none]] على عنصر بيبدأ [[opacity: 0]] فيفضل مخفي للأبد.`
          },
          teach: R`## نوعين حركة: transition بين حالتين، و animation بمراحل

المثال 3 أجزاء: كارت بيطلع لفوق ناعم وقت الـ hover ([[transition]])، وكروت بتظهر ورا بعض أول ما الصفحة تفتح ([[@keyframes]] و [[animation]])، وقاعدة بتلغي الحركة للي طالب كده. حطيناه في صفحة HTML فيها كارت للـ hover و 6 كروت [[.reveal]] بـ [[--i]] من 0 لـ 5، وفي Chrome وقّفنا كل animation عند لحظة معينة ([[currentTime]]) وقرينا [[opacity]] و [[transform]] بـ [[getComputedStyle]]، فالأرقام تحت مضبوطة مش بالعين.

---

## ١. الـ transition

~~~text CSS
.card {
  transition: transform 200ms ease-out, box-shadow 200ms ease-out;
}
~~~

[[transition]] بيقول: «لو الخاصية دي اتغيرت، متنطش للقيمة الجديدة، اتحرك ليها». كل جزء مفصول بـ [[,]] خاصية لوحدها، وجواه 3 حاجات:

| الحتة | المعنى |
|---|---|
| [[transform]] | الخاصية اللي هتتحرك |
| [[200ms]] | المدة: ms = ميلي ثانية، يعني 0.2 ثانية |
| [[ease-out]] | شكل السرعة: سريع في الأول وبيهدى في الآخر |

~~~text CSS
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgb(0 0 0 / 0.12); }
~~~

- [[:hover]]: الحالة لما الماوس واقف على العنصر.
- [[translateY(-4px)]]: حرّكه على محور Y (رأسي) 4px. السالب = لفوق.
- [[box-shadow: 0 12px 24px ...]]: ظل: 0 إزاحة أفقية، و 12px لتحت، و 24px blur (قد إيه الظل ناعم ومفرود). و [[rgb(0 0 0 / 0.12)]] أسود بشفافية 12%.

### القياس

~~~text اتقاس في Chrome
بعد 100ms من الـ hover:   matrix(1, 0, 0, 1, 0, -3.01185)
بعد 350ms:                matrix(1, 0, 0, 1, 0, -4)    والظل rgba(0, 0, 0, 0.12) 0px 12px 24px 0px
~~~

[[getComputedStyle]] بيرجّع الـ transform كـ [[matrix(...)]]، وآخر رقم فيه هو الإزاحة الرأسية. في نص المدة (100 من 200ms) العنصر قطع 3 من 4 بكسل، مش 2، وده الـ [[ease-out]]: أغلب المسافة في الأول.

---

## ٢. الـ keyframes

~~~text CSS
@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
~~~

- [[@keyframes fade-up]]: عرّف حركة اسمها [[fade-up]] (الاسم من اختيارك).
- [[from]] = البداية (0%): شفاف تمامًا ([[opacity: 0]]) و 16px تحت مكانه.
- [[to]] = النهاية (100%): ظاهر ([[opacity: 1]]) وفي مكانه ([[transform: none]]).
- المتصفح بيحسب كل اللي في النص لوحده. وممكن تكتب مراحل في النص زي [[50% { ... }]].

## ٣. تشغيلها

~~~text CSS
.reveal { animation: fade-up 500ms ease-out both; animation-delay: calc(var(--i, 0) * 80ms); }
~~~

[[animation]] اختصار لكذا خاصية:

| الحتة | الخاصية | المعنى |
|---|---|---|
| [[fade-up]] | [[animation-name]] | أنهي keyframes |
| [[500ms]] | [[animation-duration]] | نص ثانية |
| [[ease-out]] | [[animation-timing-function]] | شكل السرعة |
| [[both]] | [[animation-fill-mode]] | طبّق [[from]] قبل ما تبدأ و [[to]] بعد ما تخلص |

و [[animation-delay: calc(var(--i, 0) * 80ms)]] من جوه لبرة:

1. [[var(--i, 0)]]: قيمة المتغير [[--i]] اللي على العنصر ([[style="--i: 3"]])، ولو مش موجود [[0]] (القيمة بعد الفاصلة اسمها fallback).
2. [[calc(... * 80ms)]]: اضربها في 80ms. فالكارت 3 بيتأخر 240ms.

اللي Chrome حسبه لكل كارت:

~~~text اتقاس في Chrome (getComputedTiming)
0: delay=0    end=500
1: delay=80   end=580
2: delay=160  end=660
3: delay=240  end=740
4: delay=320  end=820
5: delay=400  end=900
~~~

يعني الكل بيخلص في 900ms. ودي الكروت في لحظات مختلفة (op = opacity، و ty = كام بكسل لسه تحت):

~~~text اتقاس في Chrome
t=0     كلهم op=0.00 ty=16
t=200   0:op=0.57 ty=6.9   1:op=0.36 ty=10.2   2:op=0.13 ty=13.9   3 و 4 و 5: op=0.00 ty=16
t=330   0:op=0.84   1:op=0.68   2:op=0.50   3:op=0.28   4:op=0.03   5:op=0.00
t=900   كلهم op=1.00 ty=0
~~~

الكروت 3 و 4 و 5 عند t=200 لسه **مخفيين تمامًا** (op=0) مع إن الحركة بتاعتهم مبدأتش. ده الـ [[both]]: بيطبّق الـ [[from]] وقت الـ delay. من غيره كانوا هيبانوا عادي وبعدين يختفوا فجأة ويبدأوا.

---

## ٤. reduced motion

~~~text CSS
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
~~~

- [[prefers-reduced-motion: reduce]]: بيتحقق لما المستخدم يفعّل «قلّل الحركة» من إعدادات النظام.
- [[*]] = أي عنصر، و [[*::before]] و [[*::after]] = العناصر الوهمية اللي الـ CSS بيعملها قبل وبعد المحتوى (مش بتتمسك بـ [[*]] لوحدها).
- [[0.01ms]] مش [[0]]: الحركة لسه بتشتغل وتخلص فورًا، فالعنصر بيوصل لحالة [[to]] وأحداث زي [[animationend]] بتحصل عادي.
- [[!important]]: يكسب أي قيمة تانية مكتوبة على العناصر.
- [[animation-iteration-count: 1]]: من غيرها أي حركة [[infinite]] (loader بيلف مثلًا) بتفضل شغالة بس كل لفة 0.01ms، فبتلف آلاف المرات في الثانية وتبان بتترعش. قسناها على spinner بـ [[infinite]] بعد 300ms: من غير السطر ده [[playState]] = [[running]] و [[currentIteration]] = 10001، ومعاه الحركة خلصت واختفت من [[document.getAnimations()]].
- [[scroll-behavior: auto]]: يلغي الـ smooth scroll اللي بيتحط على html، فالقفز لـ anchor بيبقى فوري.

عملنا emulate لـ reduce من Playwright:

~~~text اتقاس في Chrome مع reduce
timing:  0: dur=0.01 end=0.01   1: delay=80 end=80.01  ...  5: delay=400 end=400.01
t=200   0 و 1 و 2: op=1.00 ty=0     3 و 4 و 5: op=0.00 ty=16
t=330   0 لـ 4: op=1.00             5: op=0.00
hover بعد 100ms:  matrix(1, 0, 0, 1, 0, -4)   (وصل على طول)
transition-duration: 1e-05s
~~~

مفيش fade ولا طلوع، كل كارت بيظهر مرة واحدة. بس لسه ورا بعض بفرق 80ms، لأن القاعدة صفّرت الـ duration بس والـ delay شغال. و [[1e-05s]] هي 0.01ms مكتوبة بالثواني (1 × 10 أس سالب 5).

## الخلاصة

| الأداة | امتى |
|---|---|
| [[transition]] | تغيير بين حالتين بسبب حاجة حصلت (hover، focus، class اتضافت) |
| [[@keyframes]] + [[animation]] | حركة بمراحل بتشتغل لوحدها |
| [[both]] | العنصر ياخد شكل البداية وقت الـ delay |
| [[var(--i)]] في الـ delay | عناصر ورا بعض من غير ما تكتب قاعدة لكل واحد |
| [[prefers-reduced-motion]] | الحركة تخلص فورًا، والعنصر يوصل لشكله النهائي |

وحرّك [[transform]] و [[opacity]] بس: دول اللي المتصفح بيحرّكهم من غير ما يعيد حساب الـ layout.`,
          lines: [
            R`الكارت في حالته العادية، وهنا بيتكتب الـ transition مش في الـ hover، عشان الحركة تشتغل في الدخول والخروج.`,
            "لما الـ transform أو الظل يتغيروا، اتحرك في 200ms بـ ease-out (سريع في الأول وبيهدى).",
            "قفلة.",
            "الحالة التانية: يطلع 4px لفوق وظله يكبر. الـ transition هو اللي بيخليها ناعمة.",
            "حركة بمراحل اسمها fade-up.",
            "البداية: شفاف وتحت بـ 16px.",
            "النهاية: ظاهر وفي مكانه.",
            "قفلة.",
            R`شغّل الحركة نص ثانية، و [[both]] يخلي العنصر شفاف قبل ما تبدأ. و [[--i]] بيأخّر كل عنصر عن اللي قبله.`,
            "لو المستخدم طالب حركة أقل من إعدادات النظام...",
            R`...خلّي كل الحركات تخلص فورًا ومرة واحدة بس (حتى اللي [[infinite]])، والـ smooth scroll يبقى قفزة، فالعناصر تظهر في مكانها النهائي على طول.`,
            "قفلة."
          ],
          sol: R`الكروت الـ 6 بيطلعوا ورا بعض من تحت لفوق مع fade: الأول على طول، والتاني بعد 80ms، وهكذا لحد السادس بعد 400ms، فالكل بيخلص في حوالي 900ms. قبل ما دور الكارت ييجي بيبقى مخفي تمامًا (مش ظاهر وبعدين يختفي)، وده سبب [[both]]: بيطبّق الـ [[from]] وقت الـ delay.

بعد تفعيل [[prefers-reduced-motion: reduce]] و refresh: مفيش حركة خالص، كل كارت بيظهر مرة واحدة من غير fade ولا طلوع. بس هتلاحظ إنهم لسه بيظهروا ورا بعض بفرق 80ms، لأن الـ media query صفّرت الـ duration بس، والـ [[animation-delay]] لسه شغال (بعد 200ms مثلًا: الكروت اللي الـ delay بتاعها 0 و 80 و 160 ظاهرين، والـ 3 التانيين لأ). لو عايزهم يظهروا مع بعض، ضيف [[animation-delay: 0s !important]] في نفس القاعدة.

والـ hover على الكارت: بيطلع 4px لفوق وله ظل، في 200ms. مع reduced-motion بيتنقل على طول. لو الكروت فضلت مخفية للأبد، غالبًا كتبت [[animation: none]] في الـ reduce بدل تقليل الـ duration، فالعنصر فضل على [[opacity: 0]].`
        },
        {
          cmd: "motion",
          ref: [
            { t: "Motion for React", url: "https://motion.dev/docs/react" },
            { t: "Motion: AnimatePresence", url: "https://motion.dev/docs/react-animate-presence" },
            { t: "Motion: Layout animations", url: "https://motion.dev/docs/react-layout-animations" },
            { t: "MDN: prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
          ],
          title: "حركة مربوطة بالـ state، ودخول وخروج العناصر",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في المثال، لو شلت [[<AnimatePresence>]] حركة الخروج هتحصل؟ ولو شلت [[key="panel"]]؟ ولو المستخدم مفعّل reduce و [[reducedMotion="user"]]، إيه اللي لسه بيتحرك؟`, done: R`من غير AnimatePresence العنصر بيختفي على طول من غير exit، ومن غير key الـ exit ممكن ميشتغلش صح لما العنصر يتبدّل بغيره، ومع reduce الـ [[y]] والـ [[layoutId]] اتلغوا والـ opacity بس فضلت. واتأكدت بـ DevTools › Rendering.`, sol: R`~~~jsx M0.jsx
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";

const q = new URLSearchParams(location.search);
const mode = q.get("m") ?? "ok";
const a = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 8 }, transition: { duration: 0.2 } };

export function M0() {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState("أ");
  const box = open && (mode === "nokey" ? <motion.div id="panel" {...a}>{tab}</motion.div> : <motion.div id="panel" key={tab} {...a}>{tab}</motion.div>);
  return (
    <MotionConfig reducedMotion="user">
      <button id="t" onClick={() => setOpen(!open)}>بدّل</button>
      <button id="s" onClick={() => setTab(tab === "أ" ? "ب" : "أ")}>تاب تاني</button>
      {mode === "nopresence" ? box : <AnimatePresence>{box}</AnimatePresence>}
    </MotionConfig>
  );
}
~~~

~~~bash
npm i motion react react-dom
~~~

**الإجابات:**

- **من غير [[AnimatePresence]]:** React بيمسح العنصر فورًا، فمفيش وقت لـ [[exit]]. الكومبوننت ده هو اللي بيأجل المسح لحد ما الحركة تخلص.
- **من غير [[key]]:** قفل العنصر لسه بيعمل exit، بس لما العنصر يتبدّل بغيره المحتوى بيتغيّر جوه نفس العنصر، فمفيش خروج ودخول. الـ [[key]] هو اللي بيقول «ده عنصر جديد».
- **مع reduce:** حركات المكان ([[y]] و [[layoutId]]) بتتلغي، و [[opacity]] بتفضل.

**الغلطة الشائعة:** تحط [[AnimatePresence]] جوه الشرط: [[{open && <AnimatePresence>...}]]. لازم يفضل موجود بعد ما العنصر يروح.

~~~text الناتج
بعد الضغط بـ 40ms (عدد العناصر):

                       قفل     تبديل بعنصر تاني
الأصلي                  1       2 (القديم خارج والجديد داخل)
من غير AnimatePresence  0       1
من غير key              1       1 (مفيش خروج)

دخول العنصر (قيم مختلفة اتسجلت في 600ms):
عادي:    transform 61 قيمة ، opacity 55 قيمة
reduce:  transform 2 قيمة (قفزة) ، opacity 56 قيمة
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** كل الأقسام عليها [[initial={{ opacity: 0 }}]] و [[whileInView]]، حتى الـ hero. فالـ HTML اللي جاي من السيرفر كله [[opacity: 0]]، ومفيش حاجة بتبان لحد ما الـ JavaScript يتحمّل. صلّح الـ hero بـ CSS keyframes ([[animation: fade-up .5s both]])، وسيب [[whileInView]] للي تحت أول شاشة بس.`, done: R`Lighthouse بيدّي LCP أحسن (رقم قبل وبعد)، ومع JavaScript مقفول الـ hero ظاهر، وفي View Source عنوان الـ hero مفيش عليه [[style="opacity:0"]].`, sol: R`~~~css hero.css
@keyframes fade-up {
  from { opacity: 0; translate: 0 12px; }
  to   { opacity: 1; translate: 0 0; }
}
.hero-title { animation: fade-up .5s both; }
@media (prefers-reduced-motion: reduce) {
  .hero-title { animation: none; }
}
~~~

~~~jsx Hero.jsx
<section>
  <h1 className="hero-title">بنبني مواقع سريعة</h1>
</section>
~~~

**ليه كان بطيء:** [[initial={{ opacity: 0 }}]] بيتكتب في الـ HTML اللي جاي من السيرفر، فالعنوان واصل شفاف. لحد ما JavaScript يتحمّل ويشتغل، مفيش حاجة باينة. و LCP مش بيحسب عنصر شفاف، فالرقم استنى لحد الـ JavaScript.

**ليه CSS أحسن هنا:** الـ animation بيبدأ مع أول رسم، من غير JavaScript. و [[both]] بيخلي العنصر ياخد قيمة البداية قبل الحركة وقيمة النهاية بعدها.

وسيب [[whileInView]] للأقسام اللي تحت أول شاشة: محدش بيشوفهم أول ما الصفحة تفتح.

**الغلطة الشائعة:** تحط حركة على كل قسم «عشان الموقع يبان حي»، ومنهم الهيرو.

~~~text الناتج
View Source قبل:  <h1 style="opacity:0">بنبني مواقع سريعة</h1>
View Source بعد:  <h1 class="hero-title">بنبني مواقع سريعة</h1>

Lighthouse (devtools throttling ، JavaScript 400KB):
         FCP      LCP
قبل      0.7 s    4.0 s
بعد      0.7 s    0.7 s

JavaScript مقفول: opacity قبل 0 ، وبعد 1
~~~

**خطوة كمان أحسن (اتقاست في مشروع «حبّاية» تحت):** Chrome مبيحسبش عنصر بيبدأ من [[opacity: 0]] كـ LCP. في صفحة فيها محتوى تاني، الـ LCP بيروح لحاجة غيره، وممكن تبقى حاجة بتظهر متأخر. الهيرو اللي بيعمل fade من 0 خلّى الـ LCP فقرة ظهرت بعد 864ms. ونفس الهيرو بـ [[translate]] بس (من غير opacity) خلّى الـ LCP هو العنوان نفسه في 136ms. فخلّي حركة الهيرو طلوع بس: [[@keyframes fade-up { from { translate: 0 12px; } }]].` },
            { lvl: 'تطبيق', t: R`**ابني:** زرار مغناطيسي: لما الماوس يقرب بيتحرك ناحيته بـ ٣٠٪ من المسافة بين المؤشر ومركز الزرار ([[useMotionValue]] و [[useSpring]] أو متغيرات CSS)، ويرجع مكانه لما يبعد. وبيتلغي على اللمس و reduce.`, done: R`على الديسكتوب بيتحرك بنعومة وبيرجع، وفي Device Toolbar (لمس) مبيتحركش خالص ([[matchMedia("(hover: hover) and (pointer: fine)")]] = [[false]])، ومع reduce واقف، والزرار لسه بيتضغط بالكيبورد عادي.`, sol: R`~~~jsx MagneticButton.jsx
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function MagneticButton({ children, style, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const canMove = () =>
    matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;

  function onPointerMove(e) {
    if (!canMove()) return;
    const box = ref.current.getBoundingClientRect();
    const centerX = box.left + box.width / 2 - x.get();
    const centerY = box.top + box.height / 2 - y.get();
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  }
  function onPointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button ref={ref} style={{ ...style, x: springX, y: springY }} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} {...props}>
      {children}
    </motion.button>
  );
}
~~~

~~~jsx استخدامه
<MagneticButton className="rounded-lg bg-teal-700 px-6 py-3 text-white">اشترك</MagneticButton>
~~~

**ليه شغال:**

- [[useMotionValue]] بيغيّر القيمة من غير re-render، وده مهم لأن الماوس بيتحرك ١٠٠ مرة في الثانية.
- [[useSpring]] بيخلي الحركة نعومة وبترجع بارتداد.
- [[box.left + box.width / 2 - x.get()]]: مركز الزرار الأصلي. [[getBoundingClientRect]] بيرجع المكان بعد الحركة، فلو مطرحتش [[x]] القيمة هتجري.
- [[canMove()]] بتتسأل مع كل حركة: [[hover: hover]] و [[pointer: fine]] للماوس بس، و reduce.
- [[style={{ ...style, x, y }}]]: لو [[style]] جه من [[...props]] هيمسح الحركة. دي وقعت معايا في أول تجربة.

**الغلطة الشائعة:** تستخدم [[useState]] للإحداثيات، فكل حركة ماوس تعمل render.

~~~text الناتج
زرار عرضه 43.6 ، الماوس على بعد حوالي 20 من المركز:
transform: matrix(1, 0, 0, 1, 6.05, 0)   (30٪ تقريبًا)
بعد ما الماوس بعد: none

لمس:     transform none ، matchMedia(...) = false
reduce:  transform none
Enter على الزرار شغّال عادي (click اتعد مرة)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** لستة مهام بتتفلتر جوه [[AnimatePresence]] بـ [[key={i}]]. امسح المهمة التانية: الحركة بتحصل على آخر عنصر مش اللي اتمسح، والعلامة اللي حطيتها على التانية بتفضل في مكانها وتبان على التالتة. صلّحه بـ id ثابت.`, done: R`بعد [[key={task.id}]] العنصر اللي اتمسح هو اللي بيعمل exit، والباقي بيتزحلق لمكانه بـ [[layout]]، والحالة المتعلّمة فاضلة مع المهمة الصح.`, sol: R`~~~jsx Tasks.jsx
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const start = [
  { id: "a", text: "اشتري قهوة" },
  { id: "b", text: "كلّم العميل" },
  { id: "c", text: "ابعت الفاتورة" },
];

export function Tasks({ useIndex = false }) {
  const [tasks, setTasks] = useState(start);
  return (
    <ul>
      <AnimatePresence>
        {tasks.map((task, i) => (
          <motion.li
            key={useIndex ? i : task.id}
            layout
            data-id={task.id}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.3 }}
          >
            <label><input type="checkbox" /> {task.text}</label>
            <button onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))} aria-label={"امسح " + task.text}>✕</button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
~~~

الباج كله في سطر: [[key={i}]] بدل [[key={task.id}]].

**ليه:** React بيربط العنصر بالـ DOM عن طريق الـ key. لما تمسح التانية، الترتيب بيتغيّر: اللي كان رقم 2 بقى رقم 1. فبالنسبة لـ React، key=2 هو اللي اختفى، و key=1 لسه موجود بمحتوى تاني.

النتيجة: آخر صف هو اللي بيعمل exit، والـ DOM بتاع الصف التاني بيفضل، ومعاه حالة الـ checkbox، فتتحط على المهمة اللي بعده.

**التصليح:** id ثابت من الداتا. و [[layout]] بيزحلق الباقي لمكانه.

**الغلطة الشائعة:** الباج ده مش بيبان في لستة بتتضاف في آخرها بس، فيفضل مستخبي لحد أول مسح في النص.

~~~text الناتج
علّمت المهمة التانية ومسحتها.

key={i}:
بعد 60ms: a ، c ، c (opacity 1) ← آخر صف هو اللي خارج
النتيجة:  اشتري قهوة □ ، ابعت الفاتورة ☑  (العلامة راحت لمهمة تانية)

key={task.id}:
بعد 60ms: a ، b (opacity 1) ، c ← اللي اتمسح هو اللي خارج
النتيجة:  اشتري قهوة □ ، ابعت الفاتورة □
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اعمل build لصفحة فيها [[motion.div]] واحد، وبعدين غيّرها لـ [[m.div]] جوه [[<LazyMotion features={domAnimation}>]]. قارن حجم الـ JavaScript.`, done: R`حجم الـ chunk قبل وبعد من ناتج [[npm run build]] (أو Network في الصفحة)، والحركة شغالة زي ما هي، وكتبت إمتى الفرق يستاهل (صفحة landing بحركة أو اتنين).`, sol: R`~~~jsx before.jsx
import { createRoot } from "react-dom/client";
import { motion } from "motion/react";

createRoot(document.getElementById("root")).render(
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>أهلًا</motion.div>
);
~~~

~~~jsx after.jsx
import { createRoot } from "react-dom/client";
import { LazyMotion, domAnimation } from "motion/react";
import * as m from "motion/react-m";

createRoot(document.getElementById("root")).render(
  <LazyMotion features={domAnimation}>
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>أهلًا</m.div>
  </LazyMotion>
);
~~~

**الفرق:** [[motion.div]] بيجيب معاه كل ميزات المكتبة. [[m.div]] مكوّن فاضي، و [[LazyMotion]] بيحمّل الميزات اللي انت اخترتها. [[domAnimation]] فيه الحركات والـ exit والـ hover، ومش فيه السحب والـ layout (دول في [[domMax]]).

**إمتى يستاهل:** صفحة landing بحركة أو اتنين، و JavaScript فيها قليل. في Dashboard فيه ١٠ مكتبات، الـ 15KB مش هتفرق.

**الغلطة الشائعة:** تستخدم [[motion.div]] جوه [[LazyMotion]]، فالمكتبة كلها تنزل. الوضع [[strict]] بيرمي error لو عملت كده.

~~~text الناتج
esbuild --minify (motion 14.9.1 ، React 19.3.1) ، بالـ byte:

                 الحجم      gzip
React بس         222,682    69,038
motion.div       357,620    114,546
m + LazyMotion   308,139    99,757

توفير 14.8KB بعد gzip ، والحركة شغالة (opacity وصلت 1).
~~~

(القياس بـ esbuild مش [[npm run build]]، بس الرقم هو هو نوعيًا.)` },
          ],
          desc: R`مكتبة [[motion]] (اسمها زمان framer-motion) بتحوّل أي عنصر لـ [[<motion.div>]] بيقبل [[initial]] (البداية) و [[animate]] (يروح لفين) و [[exit]] (يعمل إيه وهو خارج). و [[<AnimatePresence>]] بيخلي العنصر يفضل في الصفحة لحد ما حركة الخروج تخلص، ودي حاجة CSS مش بيعرف يعملها.

و [[layout]] بيحرّك العنصر لوحده لما مكانه أو حجمه يتغير (قايمة اتفلترت، أو كارت كبر)، و [[layoutId]] بيحرّك عنصر من مكان لمكان (الخلفية تحت التاب المختار).`,
          example: R`import { AnimatePresence, motion, MotionConfig } from "motion/react";
<MotionConfig reducedMotion="user">
  <AnimatePresence>
    {open && (
      <motion.div key="panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>محتوى</motion.div>
    )}
  </AnimatePresence>
  {tabs.map((t) => (
    <button key={t} onClick={() => setActive(t)} className="relative isolate px-4 py-2">
      {active === t && <motion.span layoutId="tab-bg" className="absolute inset-0 -z-10 rounded-full bg-gray-100" />}
      {t}
    </button>
  ))}
</MotionConfig>`,
          try: R`اعمل زرار بيعمل toggle لـ open وشوف حركة الخروج. شيل AnimatePresence وشوف العنصر بيختفي فجأة. وبعدين في التابات دوس بسرعة بين تابين وشوف الخلفية بتتزحلق.`,
          flag: "script",
          deep: {
            why: R`CSS بيحرّك بين حالتين لعنصر موجود. بس في React العناصر بتظهر وتختفي من الـ DOM ([[{open && ...}]])، والعنصر اللي اتشال مفيش حاجة تحرّكه. وكمان حركة عنصر من مكان لمكان لما الـ layout يتغير مستحيلة تقريبًا بالـ CSS العادي. motion بيحل الاتنين.`,
            how: R`[[motion.div]] بيقرا [[animate]]، ولما القيم تتغير بيحرّكها (spring افتراضيًا للـ transform، و tween للباقي). الحركة شغالة بـ JavaScript، بس بتكتب [[transform]] و [[opacity]] مباشرة، وبتستخدم Web Animations API لما تقدر فتبقى على الـ GPU.

AnimatePresence: لما ابن يختفي من الـ render، بيحتفظ بآخر نسخة منه، يشغّل [[exit]]، ويشيله لما تخلص. عشان كده الابن المباشر لازم يبقى ليه [[key]] ثابت، والـ [[exit]] يبقى على motion component (هو نفسه أو أي حاجة جواه). [[mode="wait"]] يستنى القديم يخرج قبل ما الجديد يدخل، و [[mode="popLayout"]] يطلّع القديم من الـ layout فورًا فالباقي يتحرك مكانه (مع [[layout]]).

[[layout]] بيستخدم تقنية اسمها FLIP: بيقيس مكان العنصر قبل التغيير وبعده، ويحط [[transform]] يرجّعه لمكانه القديم، وبعدين يحرّك الـ transform لصفر. فالشكل بيتحرك بنعومة مع إن الـ layout الحقيقي اتغير مرة واحدة. و [[layoutId]] نفس الفكرة بين عنصرين مختلفين بنفس الاسم.

و [[MotionConfig reducedMotion="user"]] بيلغي حركات الـ transform والـ layout لوحده عند اللي مفعّل reduce motion، ويسيب الـ opacity. والـ package اتغير اسمه لـ [[motion]] والـ import من [[motion/react]]؛ المشاريع اللي فيها [[framer-motion]] شغالة عادي، والتنقل تغيير import. وأي مكون فيه motion لازم [["use client"]] في Next.`,
            when: "دخول وخروج (مودال، و toast، و dropdown لو مش Radix)، وقوايم بتتفلتر، والخلفية المتزحلقة تحت التاب، وحركة مربوطة بالـ scroll. للـ hover البسيط CSS أخف.",
            mistakes: R`AnimatePresence جوه الشرط بدل ما يبقى برّاه ([[{open && <AnimatePresence>...}]])، فيتشال هو كمان ومفيش exit. ابن من غير [[key]]. تحرّك [[width]] و [[height]] بدل [[layout]]. و motion.div حوالين مودال [[fixed]]، فالـ transform يحبسه (درس sticky و fixed). وفي مشروع حقيقي فلتر المشاريع كان [[AnimatePresence mode="popLayout"]] مع [[layout]] على الشبكة و [[layoutId]] على خلفية الفلتر المختار، ودا بالظبط الاستخدام الصح.`
          },
          teach: R`## عنصر بيخرج بحركة، وخلفية بتتزحلق بين التابات

المثال جزئين: panel بيظهر ويختفي بـ [[open]] ومعاه حركة دخول وخروج، و 3 تابات خلفية المختار فيهم بتتنقل بنعومة. حطيناه حرفيًا في تطبيق React + Tailwind (Vite، و motion 14.0)، ضفنا بس زرار [[toggle]] وتابات «الكل» و «ويب» و «موبايل»، وفي Chrome قرينا [[opacity]] و [[transform]] بتوع الـ panel في كل frame بعد الضغط (بـ [[requestAnimationFrame]]).

---

## ١. الـ import

~~~text JSX
import { AnimatePresence, motion, MotionConfig } from "motion/react";
~~~

3 حاجات من [[motion/react]] (الـ package اسمه [[motion]]، و [[/react]] = النسخة بتاعة React):

| الاسم | بيعمل إيه |
|---|---|
| [[motion]] | object فيه نسخة متحركة من كل عنصر HTML: [[motion.div]] و [[motion.span]]... |
| [[AnimatePresence]] | بيأخّر شيل العنصر من الـ DOM لحد ما حركة الخروج تخلص |
| [[MotionConfig]] | إعدادات لكل الحركات اللي جواه |

## ٢. [[<MotionConfig reducedMotion="user">]]

[[reducedMotion="user"]] = اتبع إعداد المستخدم. لو مفعّل «قلّل الحركة»، حركات الـ transform والـ layout تتلغي، والـ opacity تفضل. (القياس تحت.)

## ٣. الـ panel

~~~text JSX
<AnimatePresence>
  {open && (
    <motion.div key="panel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}>محتوى</motion.div>
  )}
</AnimatePresence>
~~~

- [[{open && (...)}]]: لو [[open]] true ارسم الـ div، ولو false مفيش حاجة.
- الأقواس المزدوجة [[{{ ... }}]]: الخارجية «JavaScript جوه JSX»، والداخلية object.
- [[initial={{ opacity: 0, y: 8 }}]]: شكله أول ما يتعمل: شفاف و 8px تحت. و [[y]] اختصار motion لـ [[translateY]].
- [[animate={{ opacity: 1, y: 0 }}]]: يروح لفين.
- [[exit={{ opacity: 0, y: 8 }}]]: يعمل إيه وهو خارج.
- [[transition={{ duration: 0.2 }}]]: المدة بالثواني هنا (0.2 = 200ms)، مش بالـ ms زي CSS.
- [[key="panel"]]: [[AnimatePresence]] بيعرف أولاده بالـ key. من غيره مش هيعرف إن ده نفس العنصر اللي خرج.

### القياس: الخروج مع AnimatePresence وبدونه

~~~text اتقاس في Chrome (الوقت بالـ ms بعد الضغطة: opacity / الإزاحة y)
مع AnimatePresence، قفل:
0: 0.99/y=0.13   48: 0.61/y=3.14   98: 0.31/y=5.56   147: 0.09/y=7.31   198: 0.00/y=8   207: GONE

من غير AnimatePresence، قفل:
0: GONE
~~~

مع [[AnimatePresence]] العنصر فضل في الـ DOM 200ms وهو بيختفي وينزل، وبعدين اتشال. من غيره اتشال في نفس اللحظة. أما الفتح فشغال في الحالتين (من 0.08/y=7.3 لـ 1.00/none في حوالي 190ms)، لأن [[initial]] و [[animate]] مش محتاجين حد يستنى.

## ٤. التابات

~~~text JSX
{tabs.map((t) => (
  <button key={t} onClick={() => setActive(t)} className="relative isolate px-4 py-2">
    {active === t && <motion.span layoutId="tab-bg" className="absolute inset-0 -z-10 rounded-full bg-gray-100" />}
    {t}
  </button>
))}
~~~

- [[tabs.map((t) => ...)]]: لكل اسم في الـ array اعمل زرار. و [[key={t}]] لازم في أي قايمة في React.
- [[relative]]: الزرار يبقى المرجع للـ span اللي [[absolute]] جواه.
- [[isolate]]: [[isolation: isolate]]، بيعمل stacking context جديد، فالـ [[-z-10]] (z-index سالب) يحط الخلفية ورا كلام الزرار بس، مش ورا الصفحة كلها.
- [[absolute inset-0]]: الـ span ماليّ الزرار كله ([[inset: 0]] = top و right و bottom و left كلهم 0).
- [[rounded-full bg-gray-100]]: كبسولة رمادي فاتح.
- [[{active === t && ...}]]: الخلفية موجودة في التاب المختار بس.
- [[layoutId="tab-bg"]]: الخلفية القديمة والجديدة بنفس الاسم، فـ motion بيعتبرهم نفس العنصر اتنقل.

### القياس

دسنا «موبايل» وقرينا الـ span الجديد كل 60ms:

~~~text اتقاس في Chrome
x=1220  transform: matrix(0.803, 0, 0, 1, 128.8, 0)
x=1144  transform: matrix(0.913, 0, 0, 1, 57.2, 0)
x=1096  transform: matrix(0.982, 0, 0, 1, 12.0, 0)
x=1088  transform: matrix(0.994, 0, 0, 1, 4.2, 0)
~~~

دي تقنية FLIP: الـ span اتحط فعلًا في مكانه الجديد، بس motion حطله [[transform]] يرجّعه لمكان وعرض القديم (إزاحة 128.8px و scale ‏0.80 لأن «الكل» أضيق من «موبايل»)، وبعدين بيصغّر الـ transform لحد صفر. أول رقم في الـ matrix هو الـ scale الأفقي، والخامس الإزاحة الأفقية.

## ٥. مع «قلّل الحركة»

عملنا emulate لـ [[prefers-reduced-motion: reduce]]:

~~~text اتقاس في Chrome مع reduce
فتح:   0: 0.05/none   48: 0.42/none   98: 0.72/none   188: 1.00/none
قفل:   0: 0.99/y=8    99: 0.31/y=8    199: 0.00/y=8   209: GONE
التاب: x=1084 transform: none   (اتنقل على طول)
~~~

الـ opacity لسه بتتحرك (fade عادي)، بس الـ [[y]] بقى في مكانه النهائي على طول، وخلفية التاب نطت من غير زحلقة. ده بالظبط [[reducedMotion="user"]].

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[initial]] → [[animate]] | حركة الدخول |
| [[exit]] + [[AnimatePresence]] + [[key]] | حركة الخروج، والعنصر يتشال بعدها |
| [[layoutId]] | عنصرين بنفس الاسم = عنصر واحد بيتنقل (FLIP) |
| [[MotionConfig reducedMotion="user"]] | الـ transform والـ layout يتلغوا للي طالب كده |

ولو الـ exit مش شغال: [[AnimatePresence]] لازم يبقى برا الشرط، والابن ليه [[key]].`,
          lines: [
            R`من [[motion/react]] (الـ package الجديد اسمه [[motion]]).`,
            R`[[reducedMotion="user"]]: لو المستخدم طالب حركة أقل، الـ transform والـ layout بيتلغوا لوحدهم والـ opacity تفضل.`,
            "بيراقب الأولاد: لما واحد يتشال، يستنى حركة الخروج بتاعته.",
            "لما open تبقى false العنصر هيتشال...",
            R`...بس الأول: يبدأ شفاف وتحت 8، ويطلع لمكانه، ولما يتشال ينزل ويختفي في 200ms. الـ [[key]] لازم.`,
            "قفلة الشرط.",
            R`قفلة [[AnimatePresence]]: اللي جواها بس هو اللي بيستنى حركة الخروج.`,
            R`لستة التابات، وكل تاب زرار بيغيّر [[active]] لما تدوس عليه.`,
            R`كل تاب. [[isolate]] عشان الخلفية اللي عليها [[-z-10]] تفضل جوه الزرار (درس z-index).`,
            R`الخلفية موجودة في التاب المختار بس، وبنفس الـ [[layoutId]]، فبتتزحلق من التاب القديم للجديد.`,
            R`اسم التاب نفسه، فوق الخلفية بسبب [[-z-10]] على الخلفية.`,
            R`قفلة الزرار؛ الـ [[relative]] اللي عليه هو اللي الخلفية [[absolute inset-0]] بتتحسب منه.`,
            "قفلة map.",
            R`قفلة [[MotionConfig]]؛ أي motion جوّاها بيحترم إعداد reduced motion.`
          ],
          sol: R`مع [[AnimatePresence]]: لما تقفل، العنصر بيعمل fade وبينزل 8px في 0.2 ثانية، وبعدين بس بيتشال من الـ DOM (لو فتحت Elements هتشوفه لسه موجود لحظة الحركة). ومع الفتح بيعمل العكس: بيطلع من تحت وبيظهر.

من غير [[AnimatePresence]]: الفتح لسه بيتحرك (الـ [[initial]] و [[animate]] شغالين)، بس القفل بيختفي فجأة، لأن React بيشيل العنصر على طول ومحدش بيستنى الـ [[exit]]. ده أشهر سبب إن «الـ exit مش شغال»، والسبب التاني إنك ناسي [[key]] ثابت على العنصر.

في التابات: لما تدوس على تاب تاني، الخلفية الرمادي بتتزحلق من التاب القديم للجديد بدل ما تختفي وتظهر، لأن الاتنين بنفس [[layoutId]]. ولو دوست بسرعة بين تابين، الحركة بتتقطع وتغيّر اتجاهها من مكانها الحالي من غير ما تنط. ومع reduce motion من النظام، [[reducedMotion="user"]] بيلغي حركات الـ transform والـ layout ويسيب الـ opacity.`
        },
        {
          cmd: "كلمة بتتبدّل في عنوان",
          ref: [
            { t: "MDN: prefers-reduced-motion", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion" },
            { t: "MDN: aria-hidden", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden" },
            { t: "MDN: grid-area", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-area" },
          ],
          title: "كلمة بتتغيّر جوه العنوان («بنعمل متاجر / مواقع / تطبيقات») من غير ما السطر يتهز أو يتكسر",
          desc: R`العنوان فيه كلمة بتتبدّل كل كام ثانية. لو غيّرت نص [[<span>]] بس، الكلمات اللي بعدها بتتحرك مع كل تبديل (الكلمة الأطول بتزقّها)، وعلى الموبايل السطر بيتكسر ويرجع. ولو حطيت الكلمات [[position: absolute]] فوق بعض (زي مكوّنات «GooeyText»)، مبتاخدش مكان خالص فبتركب على الكلام اللي بعدها وتخرج برا الشاشة.

الحل: [[display: inline-grid]] وكل الكلمات في **نفس الخلية** ([[grid-area: 1 / 1]])، فالخلية عرضها قد **أطول** كلمة، والمستخبي [[opacity: 0]]. العرض ثابت، والسطر مبيتهزش. ومعاها: [[prefers-reduced-motion]] يوقف التبديل، وقارئ الشاشة ياخد جملة ثابتة، وفلتر الـ gooey (لو عايزه) يشتغل وقت التبديل بس لأنه بيبوّظ الحروف العربي وهي واقفة.`,
          example: R`<h1>بنعمل <span class="swap" aria-hidden="true"><span class="on">متاجر</span><span>مواقع</span><span>تطبيقات موبايل</span></span><span class="sr-only">متاجر ومواقع وتطبيقات موبايل</span> بسرعة</h1>
.swap { display: inline-grid; vertical-align: bottom; }
.swap > span { grid-area: 1 / 1; white-space: nowrap; transition: opacity .6s; }
.swap > span:not(.on) { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .swap > span { transition: none; } }
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(next, 2500);`,
          lines: [
            R`العنوان: الكلمات التلاتة موجودة في الـ HTML جوه [[.swap]]، وواحدة بس عليها [[on]]. و [[aria-hidden]] يخلّي قارئ الشاشة يتجاهل الحتة المتحركة، و [[sr-only]] جملة ثابتة ليه بدالها (مستخبية من الشاشة).`,
            R`[[inline-grid]]: الـ span بيفضل جوه السطر زي كلمة، بس جواه grid. و [[vertical-align: bottom]] يخلّي قاعدته على نفس خط الكلام اللي جنبه.`,
            R`كل كلمة في الخلية الأولى ([[grid-area: 1 / 1]] = صف 1 وعمود 1)، فالكلمات فوق بعض والخلية عرضها قد أطولهم. و [[nowrap]] الكلمة متتكسرش جواها، و [[transition]] التبديل يبقى fade.`,
            R`أي كلمة مش [[on]] شفافة. لسه واخدة مكانها في الحساب (عكس [[display: none]])، وده اللي مثبّت العرض.`,
            R`لو المستخدم طالب «حركة أقل» من نظامه: من غير fade.`,
            R`والـ JavaScript: لو مش طالب حركة أقل بس، بدّل الكلمة كل ٢٫٥ ثانية ([[next]] بتشيل [[on]] من الحالية وتحطها على اللي بعدها). مع «حركة أقل» الكلمة الأولى بتفضل ثابتة.`,
          ],
          try: R`اعمل العنوان بـ ٣ طرق في صفحة واحدة: (١) span بيتغيّر نصه بـ [[textContent]]، (٢) كلمات [[position: absolute]] فوق بعض، (٣) [[inline-grid]]. بدّل الكلمات وقيس في Console عرض الـ span ومكان آخر كلمة في السطر ([[getBoundingClientRect().right]]) في كل حالة، على 900 و 360.`,
          flag: "script",
          teach: R`## العَرَض

عنوان الـ hero: «بنعمل **متاجر** بسرعة»، والكلمة الوسطانية بتتبدّل: متاجر، مواقع، تطبيقات موبايل. مع كل تبديل كلمة «بسرعة» بتتنطط يمين وشمال، وعلى الموبايل العنوان بيبقى سطر ساعة وسطرين ساعة فكل اللي تحته بيتهز. وجربنا مكوّن جاهز (GooeyText: كلمات فوق بعض بفلتر SVG بيعمل «blob» بينهم): الكلمة ركبت على «بسرعة» وطلعت برا الشاشة على الموبايل.

---

## المعمل

صفحة فيها ٣ عناوين بنفس الجملة و ٣ طرق، وخط [[system-ui]] عريض 40px، وسكربت Playwright (باكدج [[playwright-core]] 1.64.1 على Chrome 156) بيبدّل الكلمة ٣ مرات ويقيس: ارتفاع العنوان، وعرض الكلمة المتبدّلة، ومكان حافة كلمة «بسرعة» ([[end.x]])، و [[scrollWidth]].

~~~text الناتج على عرض 900
word 0: v1: h1=52 word=87 end.x=667 | v2: h1=52 word=0 end.x=754 | v3: h1=52 word=258 end.x=496
word 1: v1: h1=52 word=97 end.x=657 | v2: h1=52 word=0 end.x=754 | v3: h1=52 word=258 end.x=496
word 2: v1: h1=52 word=258 end.x=496 | v2: h1=52 word=0 end.x=754 | v3: h1=52 word=258 end.x=496
~~~

~~~text الناتج على عرض 360
word 0: v1: h1=52 word=87 end.x=127 | v2: h1=52 word=0 end.x=214 | v3: h1=156 word=258 end.x=336
word 1: v1: h1=104 word=97 end.x=336 | v2: h1=52 word=0 end.x=214 | v3: h1=156 word=258 end.x=336
word 2: v1: h1=104 word=252 end.x=218 | v2: h1=52 word=0 end.x=214 | v3: h1=156 word=258 end.x=336
~~~

## ١. الطريقة الساذجة (v1): span بيتغيّر نصه

- على 900: «بسرعة» اتحركت من 667 لـ 657 لـ 496: **171px** في تبديلة واحدة. ده layout shift في نص العنوان.
- على 360: ارتفاع العنوان 52 ثم 104 (سطر ثم سطرين). كل اللي تحت العنوان بيتزق 52px لتحت ويرجع. ودي بتتحسب في CLS (درس «CLS» في الفئة الجاية).

## ٢. كلمات absolute فوق بعض (v2، طريقة GooeyText)

- [[word=0]]: الـ span اللي شايل الكلمات **عرضه صفر**، لأن العناصر الـ absolute مبتاخدش مكان. فالسطر ثابت (end.x 754 دايمًا)، بس الكلمة مرسومة **فوق** «بسرعة».
- على 360 قسنا الصفحة لوحدها: [[scrollWidth=393]] والعنصر الخارج [[تطبيقات موبايل]]. الكلمة الطويلة خرجت برا الشاشة.

وفلتر الـ gooey نفسه:

~~~html
<filter id="goo">
  <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
</filter>
~~~

- [[feGaussianBlur]]: يغبّش الحروف 4px.
- [[feColorMatrix]]: آخر سطر في الـ matrix بيحسب الشفافية الجديدة = الشفافية × 20 ناقص 8. يعني أي حتة شفافيتها أقل من حوالي 0.4 تختفي، والباقي يبقى مصمت. فالحروف المغبّشة اللي جنب بعض بتلزق في بعض كـ «blob».

ولما الفلتر ده متساب على العنوان **وهو واقف**، الحروف العربي العريضة اتلزقت في بعض والنقط ساحت (في اللقطة الكلمة بقت بقعة). يعني لو عايز التأثير ده، الفلتر يتحط بكلاس وقت التبديل بس (٦٠٠ms) ويتشال بعده.

## ٣. الحل (v3): [[inline-grid]] وكل الكلمات في خلية واحدة

~~~css
.swap { display: inline-grid; vertical-align: bottom; }
.swap > span { grid-area: 1 / 1; white-space: nowrap; transition: opacity .6s; }
.swap > span:not(.on) { opacity: 0; }
~~~

- [[word=258]] ثابت في التلات تبديلات: عرض «تطبيقات موبايل»، أطول كلمة. الخلية بتاخد عرض أعرض حاجة جواها حتى لو شفافة.
- [[end.x=496]] ثابت على 900، و [[336]] ثابت على 360. «بسرعة» مبتتحركش.
- [[h1=156]] على 360 (٣ سطور) بس **ثابت**: العنوان أطول من الأول، بس مبيتهزش. والـ [[scrollWidth]] على 360 = 360 (مفيش scroll أفقي).

ليه [[opacity: 0]] مش [[display: none]] أو [[visibility]]؟ [[display: none]] بيشيل الكلمة من الحساب فالعرض يرجع يتغيّر. [[visibility: hidden]] كان هيشتغل كمان (بيسيب المكان)، بس [[opacity]] هي اللي بتتعمل لها transition ناعم.

### فخ: أطول كلمة أعرض من الشاشة

جربنا نفس الكود والعنوان بالحجم الافتراضي لـ [[<h1>]] (2em = 80px هنا): على 360 الـ [[.swap]] عرضه 516 و [[scrollWidth=540]]. لأن [[nowrap]] + أطول كلمة = عرض ثابت ممكن يبقى أكبر من الموبايل. الحل حجم خط بيصغر مع الشاشة:

~~~css
h1 { font-size: clamp(1.75rem, 8vw, 5rem); }
~~~

بعدها على 360: [[.swap]] بقى 186 و [[scrollWidth=360]]، وعلى 900: 465 و [[900]]. وفي الحالتين الارتفاع ثابت مع كل تبديل.

---

## ٤. الحركة المخففة وقارئ الشاشة

~~~js
const words = document.querySelectorAll(".swap > span");
let i = 0;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    words[i].classList.remove("on");
    i = (i + 1) % words.length;
    words[i].classList.add("on");
  }, 2500);
}
~~~

- [[i = (i + 1) % words.length]]: الكلمة اللي بعدها، ولما توصل للآخر ترجع لـ 0.
- جربناه في Playwright بـ [[reducedMotion: "reduce"]]: ٤ قراءات على ٤ ثواني والكلمة «متاجر» في الأربعة. ومن غيره: متاجر، مواقع، تطبيقات موبايل، متاجر.

وقارئ الشاشة: كلمة بتتغيّر كل ٢٫٥ ثانية مع [[aria-live="polite"]] هتتقري كل مرة، وده مزعج في عنوان. عشان كده المثال حاطط [[aria-hidden="true"]] على الحتة المتحركة، وجملة ثابتة [[sr-only]] فيها التلات كلمات. لو التبديل معلومة مهمة وبطيء (مش ديكور)، ساعتها [[aria-live="polite"]] على الـ [[.swap]] نفسه وشيل [[aria-hidden]]. (ده من وثائق ARIA؛ ماجربناهوش على قارئ شاشة حقيقي.)

## ٥. العربي: [[letter-spacing]] و «scramble»

- قسنا الجملة العربي بـ [[letter-spacing: -0.025em]] (اللي [[tracking-tight]] بيعمله): العرض 352.7 بقى 350.7، يعني ٢px بس، والإنجليزي 321.7 بقى 306.7. و [[0.2em]] زوّد المسافات بين الكلمات بس، والحروف المتصلة فضلت متصلة. يعني Chrome 156 **مبيطبّقش** letter-spacing جوه الكلمة العربي. بس متعتمدش على ده في كل متصفح ونسخة: شيل [[tracking-*]] من العناوين العربي، لأنه مش بيعمل الشكل اللي انت عايزه أصلًا.
- تأثير «scramble» (حروف عشوائية بتتقلب لحد ما الكلمة تظهر) معمول للحروف اللاتيني: الحرف العربي شكله بيتغيّر حسب مكانه في الكلمة، فحروف عشوائية متصلة بتطلع شكل مكسور. خليه للإنجليزي بس. (دي قاعدة من الحالة الأصلية، ماقسناهاش.)

## الخلاصة

| الطريقة | السطر بيتهز؟ | بيركب على اللي بعده؟ | الموبايل |
|---|---|---|---|
| [[textContent]] بيتغيّر | أيوه (171px على 900) | لأ | الارتفاع بيتغيّر (52 و 104) |
| [[absolute]] فوق بعض | لأ | **أيوه** (عرضه صفر) | خارج برا الشاشة ([[393]]) |
| [[inline-grid]] و [[grid-area: 1 / 1]] | لأ | لأ | ثابت، بشرط حجم الخط يصغر |

> عرض الكلمة المتبدّلة = عرض أطولهم، من الأول. ده اللي بيخلّي السطر ثابت.`,
          deep: {
            why: R`العناوين المتحركة في الـ hero بتبقى أول حاجة الزائر يشوفها، وأي اهتزاز فيها بيبان رخيص وبيحرّك كل الصفحة (CLS). والطرق الجاهزة (absolute فوق بعض) بتحل الاهتزاز بأنها تشيل الكلمة من حساب العرض، فتكسر حاجة تانية: الركوب على الكلام، والخروج برا الشاشة.`,
            how: R`في الـ grid، الأطفال اللي ليهم نفس [[grid-area]] بيتحطوا فوق بعض في نفس الخلية، وعرض العمود بيتحسب من أعرض طفل ([[auto]] track بياخد max-content). و [[opacity: 0]] مبيشيلش العنصر من الـ layout، فالكلمات المستخبية لسه بتحدد العرض. و [[inline-grid]] بيخلّي الـ grid يقعد جوه السطر كأنه كلمة. وفلتر الـ gooey بيشتغل على الصورة المرسومة (بعد الـ layout)، فمبيأثرش على العرض بس بيأثر على شكل الحروف.`,
            when: R`أي نص بيتبدّل في مكانه: كلمة في عنوان، عدّاد، حالة زرار («احفظ» / «اتحفظ ✓»)، سعر بعملات مختلفة. نفس الفكرة: كل الحالات موجودة في نفس الخلية، والظاهر واحدة بس. ومش للنص الطويل اللي المفروض يلف على كذا سطر.`,
            mistakes: R`[[textContent]] بيتغيّر فالسطر يتهز. [[position: absolute]] فيركب ويخرج برا. [[display: none]] للكلمات المستخبية فالعرض يرجع يتغيّر. أطول كلمة [[nowrap]] بخط ثابت كبير فتخرج برا الموبايل. فلتر gooey متساب على النص وهو واقف. [[aria-live]] على تبديل كل ثانيتين. ومفيش [[prefers-reduced-motion]].`
          },
          sol: R`(١) [[textContent]]: على 900 حافة آخر كلمة بتتحرك مع كل تبديل (في المعمل 667 ثم 657 ثم 496)، وعلى 360 ارتفاع العنوان بيتغيّر (52 و 104). (٢) [[absolute]]: عرض الـ span صفر، والكلمة راكبة على اللي بعدها، وعلى 360 [[scrollWidth]] أكبر من 360. (٣) [[inline-grid]]: عرض الـ span ثابت = أطول كلمة (258 في المعمل)، وحافة آخر كلمة ثابتة، والارتفاع ثابت. ولو العنوان كبير والكلمة الطويلة خرجت برا 360، صغّر الخط بـ [[clamp()]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[.swap { display: inline-grid }]] فيه ٣ كلمات عرضها 87 و 97 و 258، وكلهم [[grid-area: 1 / 1]] والمستخبيين [[opacity: 0]]. عرض [[.swap]] كام؟ ولو المستخبيين [[display: none]] بدل [[opacity: 0]]؟ اكتب، وبعدين قيس بـ [[getBoundingClientRect().width]].`, done: R`كتبت 258 في الحالة الأولى، وفي التانية عرض الكلمة الظاهرة بس (87 أو 97 أو 258 حسب الظاهرة)، والقياس طابق.`, sol: R`~~~live 120 120 test.html
<!doctype html>
<meta charset="utf-8">
<title>عرض الخلية</title>
<style>
  .swap { display: inline-grid; }
  .swap > span { grid-area: 1 / 1; display: inline-block; }
  .opacity > span:not(.on) { opacity: 0; }
  .none > span:not(.on) { display: none; }
</style>
<span id="a" class="swap opacity"><span class="on" style="width: 87px">.</span><span style="width: 97px">.</span><span style="width: 258px">.</span></span>
<br>
<span id="b" class="swap none"><span class="on" style="width: 87px">.</span><span style="width: 97px">.</span><span style="width: 258px">.</span></span>
<script>
  console.log(a.getBoundingClientRect().width, b.getBoundingClientRect().width);
$__lt/script>
~~~

**ليه:** الـ grid بيحسب عرض العمود من أعرض عنصر **داخل في الـ layout**. [[opacity: 0]] بيخفي الرسم بس، والعنصر لسه بياخد مكانه. [[display: none]] بيشيله من الـ layout، فالعرض بيبقى قد الظاهر بس، وكل تبديلة تحرّك اللي جنبها.

**الغلطة الشائعة:** تستخدم [[visibility: hidden]] وتفتكرها زي [[display: none]]. هي زي [[opacity]] في النقطة دي.

~~~text الناتج
opacity: 0    →  258
display: none →  87 (عرض الكلمة الظاهرة)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** الـ hero ده: عنوان فيه كلمة بتتبدّل بين ٤ كلمات (عربي)، وزرار تحت العنوان. اعمله بـ [[inline-grid]]، و [[prefers-reduced-motion]]، وجملة [[sr-only]]. اتأكد بـ Playwright إن مكان الزرار ([[getBoundingClientRect().top]]) ثابت في ٤ تبديلات على 1440 و 360.`, done: R`٨ أرقام لـ [[top]] الزرار: ٤ متساويين على 1440، و ٤ متساويين على 360، ومفيش scroll أفقي على 360.`, sol: R`~~~live 240 150 hero.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كلمة بتتبدّل</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; text-align: center; }
  h1 { font-size: clamp(1.75rem, 8vw, 4rem); line-height: 1.2; }
  .swap { display: inline-grid; vertical-align: bottom; }
  .swap > span { grid-area: 1 / 1; white-space: nowrap; transition: opacity .3s; }
  .swap > span:not(.on) { opacity: 0; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .cta { display: inline-block; padding: .75rem 1.5rem; background: #0f766e; color: #fff; border-radius: .5rem; text-decoration: none; }
  @media (prefers-reduced-motion: reduce) { .swap > span { transition: none; } }
</style>
</head>
<body>
<main>
  <h1>بنبني <span class="swap" aria-hidden="true"><span class="on">متاجر</span><span>مواقع</span><span>تطبيقات</span><span>لوحات تحكم</span></span><span class="sr-only">متاجر ومواقع وتطبيقات ولوحات تحكم</span></h1>
  <a class="cta" href="#start">ابدأ مشروعك</a>
</main>
<script>
  const words = [...document.querySelectorAll(".swap > span")];
  let i = 0;
  window.next = () => {
    words[i].classList.remove("on");
    i = (i + 1) % words.length;
    words[i].classList.add("on");
  };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(next, 2500);
$__lt/script>
</body>
</html>
~~~

~~~js check.mjs
for (const width of [1440, 360]) {
  const page = await browser.newPage({ viewport: { width, height: 800 } });
  await page.goto(url);
  for (let i = 0; i < 4; i++) {
    console.log(width, await page.$eval(".cta", (el) => el.getBoundingClientRect().top));
    await page.evaluate(() => next());
  }
}
~~~

**ليه الزرار ثابت:** الكلمات الأربعة في نفس الخلية، فالخلية عرضها قد [[لوحات تحكم]] دايمًا. [[white-space: nowrap]] بيمنع كسر السطر جوه الكلمة.

**[[aria-hidden]] و [[sr-only]]:** الحتة المتحركة مخفية عن القارئ، والجملة الكاملة مكتوبة مرة. من غير كده القارئ بيقرا كل الكلمات مرة واحدة.

**reduce:** مفيش [[setInterval]]، والكلمة الأولى تفضل.

**الغلطة الشائعة:** تقيس على 1440 بس. على 360 العنوان بيلف على سطرين، فأي تغيّر في العرض بيحرّك الزرار سطر كامل.

~~~text الناتج
1440:  top = 178.55 ، 178.55 ، 178.55 ، 178.55
360:   top = 89.11 ، 89.11 ، 89.11 ، 89.11

scrollWidth = clientWidth في الاتنين ، axe صفر
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[<span class="w"></span>]] و [[setInterval(() => w.textContent = words[i++ % 3], 2000)]]، والكلام اللي بعد الكلمة بيتنطط. حوّله لـ [[inline-grid]] من غير ما تغيّر الكلمات ولا الوقت، وقيس [[right]] بتاع الكلمة اللي بعده قبل وبعد.`, done: R`قبل: ٣ قيم مختلفة لـ [[right]]. بعد: قيمة واحدة في الـ ٣ تبديلات.`, sol: R`قبل:

~~~live 250 250 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>قبل</title><style>body { font: 2rem system-ui; }</style></head>
<body>
<main><h1>عنوان</h1><p>بنعمل <span class="w"></span> <b id="after">كويس</b></p></main>
<script>
  const words = ["متاجر", "مواقع", "تطبيقات موبايل"];
  const w = document.querySelector(".w");
  let i = 0;
  w.textContent = words[0];
  window.step = () => (w.textContent = words[++i % 3]);
$__lt/script>
</body>
</html>
~~~

بعد:

~~~live 250 290 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>بعد</title>
<style>
  body { font: 2rem system-ui; }
  .w { display: inline-grid; }
  .w > span { grid-area: 1 / 1; white-space: nowrap; }
  .w > span:not(.on) { opacity: 0; }
</style>
</head>
<body>
<main><h1>عنوان</h1><p>بنعمل <span class="w"><span class="on">متاجر</span><span>مواقع</span><span>تطبيقات موبايل</span></span> <b id="after">كويس</b></p></main>
<script>
  const spans = [...document.querySelectorAll(".w > span")];
  let i = 0;
  window.step = () => {
    spans[i % 3].classList.remove("on");
    spans[++i % 3].classList.add("on");
  };
  // في الصفحة الحقيقية: setInterval(step, 2000);
$__lt/script>
</body>
</html>
~~~

**التحويل:** بدل عنصر واحد بيتغيّر نصه، كل الكلمات موجودة، وكلاس [[on]] هو اللي بيتنقل. والـ [[inline-grid]] بيحجز عرض أطول كلمة.

**ليه قسنا [[right]]:** الكلام اللي بعد الكلمة هو اللي بيتهز، فلو [[right]] بتاعه ثابت يبقى مفيش تنطيط.

**الغلطة الشائعة:** تحط [[min-width]] برقم ثابت. رقم بيتظبط على خط واحد وكلمات معينة، ويبوظ لو الكلمة أو الخط أو اللغة اتغيّرت.

~~~text الناتج
right بتاع «كويس» في الـ 3 تبديلات:

قبل:  1104.83 ، 1096.81 ، 967.81
بعد:  967.81 ، 967.81 ، 967.81
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس العنوان بخط 80px ثابت، وبـ [[clamp(1.75rem, 8vw, 5rem)]]. على 320 و 360 و 414: [[scrollWidth]] كام في كل حالة؟`, done: R`جدول ٣ عروض × حالتين: الخط الثابت فيه [[scrollWidth]] أكبر من العرض في واحدة على الأقل، و [[clamp]] مساوي للعرض في التلاتة.`, sol: R`~~~css title.css
/* (أ) */
h1 { font-size: 80px; }

/* (ب) */
h1 { font-size: clamp(1.75rem, 8vw, 5rem); }
~~~

~~~view 420 360 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } h1 { margin: 0.5rem 0; line-height: 1.2; }
</style>

</head>
<body>
<h1 style="font-size: 80px">(أ) ٨٠px: الاستضافةالمجانية</h1>
<h1 style="font-size: clamp(1.75rem, 8vw, 5rem)">(ب) clamp: الاستضافةالمجانية</h1>
<p>على «موبايل» (360) العنوان الأول بيطلع برّه الإطار، والتاني لأ.</p>
</body>
</html>
~~~

**ليه:** [[.swap]] [[nowrap]] وعرضها قد أطول كلمة. لو الخط 80px، العرض ده أكبر من الشاشة الصغيرة، والنص مش بيلف، فالصفحة كلها بتعمل scroll أفقي.

[[clamp(min, ideal, max)]]: 8vw بيتبع عرض الشاشة، بحد أدنى 28px وأقصى 80px.

**الغلطة الشائعة:** تصلّحها بـ [[overflow-x: hidden]] على body. الـ scroll اختفى، بس الكلمة مقصوصة.

~~~text الناتج
عرض الشاشة      80px ثابت      clamp
320             scrollWidth 405   320
360             scrollWidth 405   360
414             scrollWidth 414   414

الثابت طالع برا في 320 و 360.
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** اعمل تأثير gooey بالفلتر اللي في الدرس، بس الفلتر يتحط بكلاس [[morphing]] وقت التبديل بس (٦٠٠ms) ويتشال بعدها. خد لقطتين بـ Playwright: والعنوان واقف، ووسط التبديل. والعربي لازم يبقى مقري في اللقطة الأولى.`, done: R`لقطة الوقوف: الحروف والنقط واضحة ومفيش فلتر على العنصر ([[getComputedStyle(el).filter]] = [[none]]). لقطة التبديل: الكلمتين ملزوقين كـ blob، و [[filter]] فيها [[url]].`, sol: R`~~~live 210 210 gooey.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>gooey</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 2rem; }
  h1 { font-size: 3rem; }
  .swap { display: inline-grid; vertical-align: bottom; }
  .swap > span { grid-area: 1 / 1; white-space: nowrap; transition: opacity .6s, filter .6s; }
  .swap > span:not(.on) { opacity: 0; filter: blur(6px); }
  .swap.morphing { filter: url(#goo); }
  @media (prefers-reduced-motion: reduce) { .swap > span { transition: none; } }
</style>
</head>
<body>
<svg width="0" height="0" aria-hidden="true" style="position: absolute">
  <filter id="goo">
    <feGaussianBlur in="SourceGraphic" stdDeviation="4"/>
    <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>
  </filter>
</svg>
<main>
  <h1>بنعمل <span id="swap" class="swap" aria-hidden="true"><span class="on">متاجر</span><span>مواقع</span></span></h1>
</main>
<script>
  const swap = document.getElementById("swap");
  const words = [...swap.children];
  let i = 0;
  window.next = () => {
    swap.classList.add("morphing");
    words[i].classList.remove("on");
    i = (i + 1) % words.length;
    words[i].classList.add("on");
    setTimeout(() => swap.classList.remove("morphing"), 600);
  };
$__lt/script>
</body>
</html>
~~~

**ليه الفلتر وقت التبديل بس:** الـ [[filter]] بيعمل blur قوي وبعدين threshold بـ [[feColorMatrix]]، فالحروف القريبة بتلزق كـ blob. لو سايبه طول الوقت، النقط تحت الحروف العربي بتلزق في الحرف، والكلمة متتقريش.

- [[.swap.morphing { filter: url(#goo); }]] بيشتغل بس وكلاس [[morphing]] موجود.
- [[setTimeout(..., 600)]] بنفس مدة الـ transition.
- [[<svg>]] فيه [[width="0"]]، مش [[display: none]]، لأن الفلتر ممكن ميشتغلش من svg مخفي.

**القيم:** [[18 -7]] في الـ matrix هي الحدّة. ارفعها فالحواف تبقى أحد، ونزّلها فالـ blob يكبر.

**الغلطة الشائعة:** تسيب الفلتر دايمًا وتجرّب بالإنجليزي، فتبان تمام. العربي بنقطه هو اللي بيفضح.

~~~text الناتج
واقف:         filter = none (الحروف والنقط واضحة في اللقطة)
وسط التبديل:  filter = url("#goo") (الكلمتين ملزوقين في اللقطة)
بعد 780ms:    filter = none
~~~` },
          ],
        }
      ]
    }
]);
