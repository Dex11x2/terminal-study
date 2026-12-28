// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "Flexbox و Grid",
      pre: [
        { to: "css/display", why: R`flex و grid قيم لـ display` },
        { to: "css/box model", why: R`الـ gap والمقاسات جوه الصندوق` },
      ],
      l: 1,
      n: "flex لصف أو عمود واحد، و grid لشبكة بصفوف وأعمدة مع بعض",
      projects: [
        { lvl: "صغير",
          dir: "resto-nav",
          t: R`navbar لمطعم متخيل بـ flex بس`,
          site: 1,
          pic: "resto-nav",
          what: R`موقع «بيت الزعتر»، مطعم مشويات متخيل: منقد فحم بعرض الشاشة، والمنيو والعروض والفروع. كله جاهز ما عدا الـ navbar: اللوجو والروابط و «احجز» و ☰ ليهم ألوانهم، بس واقفين تحت بعض. في [[css/nav.css]] و [[js/menu.js]]:
• سطر واحد بـ [[flex]] بس: اللوجو، وجنبه الروابط، و «احجز» في الحافة التانية بـ [[margin-inline-start: auto]] (مش left ولا right).
• تحت 768: الروابط تستخبى ويظهر ☰.
• لما تدوس ☰ الروابط تنزل تحت بعض في سطر لوحدها، و [[aria-expanded]] تتغيّر.
من درس [[flexbox]] و [[flex: 1]].`,
          tree: R`resto-nav/ | فولدر الموقع
  index.html | الهيدر، والمنقد، والمنيو والعروض والفروع. جاهزة
  css/ | ملفات الشكل، وهنا ملفين
    theme.css | ألوان الموقع وكل الأقسام. جاهز ومتلمسهوش
    nav.css | أماكن حاجات الـ navbar. انت اللي بتعمله | الـ navbar هو الجزء اللي بيتكرر في كل صفحة، فملفه لوحده بيتنقل معاه
  js/ | الكود اللي بيشتغل في المتصفح
    menu.js | زرار ☰. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    logo.svg | عود الزعتر
    grill.svg | المنقد والأسياخ`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/nav.css]] و [[js/menu.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الزعتر: مشويات على الفحم</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/nav.css">
<script src="js/menu.js" defer></script>
</head>
<body>
<header class="site-header">
  <nav class="nav" aria-label="الرئيسية">
    <a class="nav__logo" href="#top"><img src="images/logo.svg" alt="" width="28" height="30"> بيت الزعتر</a>
    <ul class="nav__links" id="nav-links">
      <li><a href="#menu">المنيو</a></li>
      <li><a href="#offers">العروض</a></li>
      <li><a href="#branches">الفروع</a></li>
      <li><a href="#contact">تواصل</a></li>
    </ul>
    <a class="nav__cta" href="#contact">احجز</a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="القايمة">☰</button>
  </nav>
</header>
<main id="top">
  <section class="hero">
    <div class="hero__text">
      <h1>أكل بيتي على الفحم</h1>
      <p>الفحم بيولّع الساعة ١٢، وأول سيخ بينزل الساعة ١. اللحمة متتبّلة من بالليل بزعتر الجبل.</p>
      <a class="hero__link" href="#menu">شوف المنيو</a>
    </div>
    <img class="hero__grill" src="images/grill.svg" alt="منقد فحم طويل عليه أسياخ كفتة وكباب وشيش طاووق وطماطم" width="1600" height="420">
  </section>

  <section class="menu" id="menu">
    <h2>على الفحم النهارده</h2>
    <p>الأسعار بالجنيه، والسلطة علينا.</p>
    <dl class="dishes">
      <div><dt>كفتة بالزعتر</dt><dd class="price">١٩٠</dd><dd>ست أصابع، وعيش بلدي من فرننا</dd></div>
      <div><dt>كباب ضاني</dt><dd class="price">٣١٠</dd><dd>ربع كيلو، ببصل وفلفل أخضر</dd></div>
      <div><dt>شيش طاووق</dt><dd class="price">٢٢٠</dd><dd>متتبّل في زبادي وليمون يوم كامل</dd></div>
      <div><dt>طماطم وفلفل مشوي</dt><dd class="price">٦٠</dd><dd>بزيت زيتون وملح خشن</dd></div>
      <div><dt>فتة حمص بالزعتر</dt><dd class="price">٨٥</dd><dd>عيش محمص وصنوبر وسمنة</dd></div>
      <div><dt>كنافة على الفحم</dt><dd class="price">١١٠</dd><dd>جبنة وقطر، بتيجي سخنة</dd></div>
    </dl>
  </section>

  <section class="offers" id="offers">
    <h2>العروض</h2>
    <div class="offers__row">
      <article><p class="big">٥٤٠</p><h3>صينية العيلة</h3><p>كيلو مشكل وسلطتين وعيش. من الحد للأربع.</p></article>
      <article><p class="big">١ + ١</p><h3>غدا الشغل</h3><p>سيخين كفتة بسعر واحد، من ١ لـ ٤ العصر.</p></article>
    </div>
  </section>

  <section class="branches" id="branches">
    <h2>الفروع</h2>
    <table>
      <thead><tr><th scope="col">الفرع</th><th scope="col">العنوان</th><th scope="col">مفتوح</th></tr></thead>
      <tbody>
        <tr><th scope="row">الأول</th><td>شارع الفرن القديم، على الناصية</td><td>١ الضهر لـ ١ بالليل</td></tr>
        <tr><th scope="row">البحر</th><td>الممشى، قدام المرسى</td><td>١ الضهر لـ ٢ بالليل</td></tr>
        <tr><th scope="row">الجنينة</th><td>ورا نادي الشجرة</td><td>٤ العصر لـ ١٢ بالليل</td></tr>
      </tbody>
    </table>
  </section>
</main>
<footer class="foot" id="contact">
  <h2>احجز ترابيزة</h2>
  <p>كلّمنا على <a href="tel:01000000000" dir="ltr">0100 000 0000</a> من ١٢ الضهر. لو انتوا أكتر من ٨ كلّمنا قبلها بيوم.</p>
</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: ألوان الموقع وخطوطه وكل الأقسام. وشكل حاجات الـ navbar بس من غير أماكنها:
   كل عنصر فيها ليه لونه، ولسه واقفين تحت بعض مستنيين css/nav.css */
:root { --herb: #1f3d25; --pistachio: #d3e29b; --ruby: #a81e3a; --char: #1d1614; --paper: #fbf8ea; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 1.0625rem/1.7 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--paper); color: var(--char); }
h1, h2, h3, p, dl, dd { margin: 0; }
h1, h2, .big, .nav__logo { font-family: "Arial Black", "Segoe UI", Tahoma, sans-serif; font-weight: 900; line-height: 1.15; }
h2 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); color: var(--ruby); }
a:focus-visible, button:focus-visible { outline: 3px solid var(--ruby); outline-offset: 3px; }

.site-header { background: var(--herb); color: #fff; }
.nav a { text-decoration: none; }
.nav__logo { color: #fff; font-size: 1.375rem; }
.nav__logo img { vertical-align: -5px; }
.nav__links { margin: 0; padding: 0; list-style: none; }
.nav__links a { color: var(--pistachio); font-weight: 600; }
.nav__links a:hover { color: #fff; text-decoration: underline; text-underline-offset: 0.4em; }
.nav__cta { padding: 0.45rem 1.5rem; background: var(--ruby); color: #fff; font-weight: 700; }
.nav__cta:hover { background: #c42a4a; }
.nav__toggle { padding: 0.25rem 0.75rem; border: 2px solid var(--pistachio); background: transparent; color: var(--pistachio); font: 700 1.25rem/1.4 "Segoe UI", sans-serif; cursor: pointer; }
.nav a:focus-visible, .nav__toggle:focus-visible { outline-color: var(--pistachio); }

.hero { background: var(--pistachio); }
.hero__text { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 0.75rem 2rem; max-width: 72rem; margin-inline: auto; padding: clamp(1.5rem, 4vw, 3rem) 1rem 0.5rem; }
h1 { grid-column: 1 / -1; font-size: clamp(2.75rem, 1.2rem + 7vw, 6.5rem); color: var(--herb); }
.hero__text p { max-width: 34rem; font-size: 1.1875rem; }
.hero__link { padding: 0.6rem 1.75rem; background: var(--char); color: var(--pistachio); font-weight: 700; text-decoration: none; }
.hero__grill { display: block; width: 100%; height: clamp(300px, 46vh, 440px); object-fit: cover; object-position: center top; }

.menu, .offers, .branches { max-width: 72rem; margin-inline: auto; padding: clamp(2.5rem, 6vw, 4.5rem) 1rem; }
.dishes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr)); gap: 0 3.5rem; margin-top: 1rem; }
.dishes div { display: grid; grid-template-columns: 1fr auto; padding-block: 1rem; border-bottom: 2px solid var(--char); }
.dishes dt { font-size: 1.375rem; font-weight: 800; }
.dishes .price { grid-row: 1; grid-column: 2; font-size: 1.375rem; font-weight: 800; color: var(--ruby); }
.dishes dd:last-child { grid-column: 1 / -1; color: #57504a; }

.offers { max-width: none; padding-inline: max(1rem, (100% - 70rem) / 2); background: var(--ruby); color: #fff; }
.offers h2 { color: var(--pistachio); }
.offers__row { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(20rem, 100%), 1fr)); gap: 2rem 3.5rem; margin-top: 1rem; }
.offers .big { font-size: clamp(4rem, 3rem + 5vw, 7rem); color: var(--pistachio); }
.offers h3 { font-size: 1.5rem; }

.branches table { width: 100%; margin-top: 1rem; border-collapse: collapse; }
.branches th, .branches td { padding: 0.75rem 0.5rem; border-bottom: 2px solid var(--char); text-align: start; }
.branches tbody th { font-size: 1.25rem; color: var(--herb); }

.foot { padding: 3rem max(1rem, (100% - 70rem) / 2); background: var(--char); color: #fff; }
.foot h2, .foot a { color: var(--pistachio); }

@media (max-width: 40rem) {
  .hero__text { grid-template-columns: 1fr; justify-items: start; }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 52" width="48" height="52"><path d="M24 50V8" stroke="#cfe08f" stroke-width="3"/><g fill="#cfe08f"><path d="M24 44q-14-2-15-13 13 0 15 13zM24 44q14-2 15-13-13 0-15 13z"/><path d="M24 36q-14-2-15-13 13 0 15 13zM24 36q14-2 15-13-13 0-15 13z"/><path d="M24 28q-14-2-15-13 13 0 15 13zM24 28q14-2 15-13-13 0-15 13z"/><path d="M24 20q-14-2-15-13 13 0 15 13zM24 20q14-2 15-13-13 0-15 13z"/><path d="M24 12q-14-2-15-13 13 0 15 13zM24 12q14-2 15-13-13 0-15 13z"/><circle cx="24" cy="6" r="4"/></g></svg>
~~~

~~~svg images/grill.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 420" width="1600" height="420">
<defs>
<g id="k"><path d="M0 0v400" stroke="#8a837b" stroke-width="7"/><circle cy="-2" r="13" fill="none" stroke="#8a837b" stroke-width="7"/></g>
<g id="kofta"><use href="#k"/><path d="M-21 116q21-16 42 0l3 224q-24 18-48 0z" fill="#7d3b22"/><path d="M-20 150l40-14M-21 190l42-14M-21 230l42-14M-22 270l44-14M-22 310l44-14" stroke="#4d1f12" stroke-width="7"/><path d="M-13 128v196" stroke="#a65a34" stroke-width="5" stroke-linecap="round"/></g>
<g id="kebab"><use href="#k"/><g fill="#8f3a26"><rect x="-27" y="118" width="54" height="46" rx="12"/><rect x="-27" y="212" width="54" height="46" rx="12"/><rect x="-27" y="306" width="54" height="42" rx="12"/></g><path d="M-18 130h34M-18 224h34M-18 318h34" stroke="#c2643f" stroke-width="6" stroke-linecap="round"/><path d="M-25 168h50l-6 18h-38zM-25 262h50l-6 18h-38z" fill="#5f8f2f"/><path d="M-23 190q23-10 46 0v14q-23 10-46 0zM-23 284q23-10 46 0v14q-23 10-46 0z" fill="#f3e6d2"/></g>
<g id="tawook"><use href="#k"/><g fill="#e2a23b"><rect x="-26" y="116" width="52" height="50" rx="16"/><rect x="-26" y="170" width="52" height="50" rx="16"/><rect x="-26" y="250" width="52" height="50" rx="16"/><rect x="-26" y="304" width="52" height="44" rx="16"/></g><path d="M-16 132h30M-14 186h30M-16 266h30M-14 318h30" stroke="#9a5a17" stroke-width="7" stroke-linecap="round"/><path d="M-24 224h48v20h-48z" fill="#d8342b"/></g>
<g id="tomato"><use href="#k"/><g fill="#d8342b"><circle cy="144" r="29"/><circle cy="264" r="29"/></g><g fill="#7cae3c"><circle cy="204" r="26"/><circle cy="322" r="26"/></g><path d="M-14 132q6-10 16-10M-14 252q6-10 16-10" stroke="#ff8a70" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-12 194q6-8 14-8M-12 312q6-8 14-8" stroke="#b9dc7a" stroke-width="6" fill="none" stroke-linecap="round"/></g></defs>
<path d="M0 96h1600v300H0z" fill="#3a2f2b"/>
<path d="M0 112h1600v268H0z" fill="#1d1614"/>
<path d="M0 346l20 -7 9 13 -20 6 -11 -9zM924 344l32 -5 11 14 -32 6 -7 -6zM824 169l22 -5 9 13 -22 6 -9 -8zM1404 156l30 -5 7 11 -30 4 -12 -6zM1186 245l28 -8 7 13 -28 6 -11 -6zM1143 247l15 -9 7 11 -15 7 -11 -5zM1160 229l18 -9 12 14 -18 7 -11 -10zM42 200l25 -7 8 12 -25 5 -10 -7zM968 352l18 -4 10 12 -18 5 -9 -10zM1034 261l24 -3 8 22 -24 6 -6 -5zM1064 279l29 -8 12 21 -29 6 -9 -10zM709 335l25 -5 10 20 -25 6 -8 -6zM1516 294l18 -7 6 11 -18 8 -10 -9zM1007 321l19 -3 10 21 -19 6 -11 -8zM123 192l33 -9 8 20 -33 5 -6 -7zM1539 297l26 -4 6 20 -26 8 -10 -7zM644 343l30 -9 7 10 -30 7 -9 -5zM1553 292l20 -5 11 19 -20 5 -11 -8zM861 307l24 -6 7 15 -24 8 -11 -6zM556 224l17 -3 9 12 -17 6 -7 -8zM998 303l32 -9 8 17 -32 9 -6 -6zM1107 290l15 -9 11 18 -15 7 -9 -6zM1249 327l16 -7 9 14 -16 6 -8 -5zM1345 156l19 -4 8 18 -19 5 -11 -7zM183 275l29 -5 8 11 -29 8 -10 -8zM295 327l21 -6 7 22 -21 6 -9 -5zM745 130l16 -3 9 11 -16 5 -7 -7zM1557 304l33 -9 12 13 -33 8 -9 -8zM876 332l32 -3 11 21 -32 6 -10 -5zM72 195l27 -9 11 12 -27 7 -7 -7zM1504 144l19 -5 8 12 -19 5 -6 -6zM1028 289l30 -6 6 20 -30 6 -12 -8zM1232 262l30 -7 10 20 -30 8 -8 -10zM992 146l21 -6 9 16 -21 7 -10 -8zM1393 234l21 -7 7 12 -21 5 -10 -5zM82 193l24 -4 9 16 -24 5 -8 -8zM1523 139l17 -8 10 20 -17 5 -9 -7z" fill="#5a2318"/>
<path d="M869 291l27 -4 8 20 -27 8 -10 -5zM686 199l33 -7 11 17 -33 4 -8 -8zM373 343l23 -7 10 20 -23 7 -9 -8zM1012 164l23 -4 12 17 -23 8 -11 -9zM783 131l32 -9 6 18 -32 9 -7 -10zM1413 332l34 -8 9 21 -34 5 -10 -9zM319 282l17 -6 11 16 -17 9 -9 -6zM120 312l30 -8 10 21 -30 9 -6 -9zM676 288l29 -5 6 15 -29 5 -11 -10zM662 151l19 -8 11 21 -19 6 -11 -10zM1560 214l16 -8 10 14 -16 8 -12 -9zM942 184l32 -5 10 20 -32 8 -7 -7zM205 208l28 -6 10 21 -28 8 -10 -9zM1287 155l32 -8 9 16 -32 8 -11 -9zM895 163l20 -4 6 16 -20 4 -7 -8zM872 221l24 -3 6 11 -24 6 -8 -6zM276 308l29 -8 11 13 -29 6 -9 -6zM1306 240l30 -3 7 20 -30 5 -6 -8zM407 274l25 -6 8 21 -25 7 -9 -8zM646 238l16 -5 8 20 -16 5 -7 -7zM492 331l32 -6 7 19 -32 7 -11 -6zM1008 263l23 -8 10 10 -23 9 -8 -9zM591 232l27 -6 9 16 -27 7 -11 -10zM999 308l14 -8 11 20 -14 9 -6 -6zM251 349l34 -7 7 17 -34 8 -7 -7zM867 322l23 -3 10 13 -23 6 -7 -9zM1047 187l19 -8 10 19 -19 8 -7 -6zM1431 173l24 -8 10 15 -24 7 -10 -5zM659 149l20 -5 8 14 -20 4 -8 -7zM1121 197l23 -5 7 14 -23 4 -7 -8zM816 358l17 -7 7 16 -17 9 -10 -9zM1179 325l22 -5 9 19 -22 4 -9 -5zM599 218l15 -4 6 11 -15 7 -10 -6zM1162 210l31 -3 10 10 -31 9 -7 -5zM903 348l14 -4 10 21 -14 4 -11 -8zM1345 213l16 -4 6 12 -16 9 -10 -8zM1191 283l19 -4 9 11 -19 9 -10 -9z" fill="#c4391d"/>
<path d="M1094 240l32 -4 9 20 -32 9 -10 -8zM814 229l18 -3 8 21 -18 6 -10 -10zM1503 223l28 -7 8 13 -28 6 -8 -9zM1452 309l20 -4 6 10 -20 4 -10 -6zM904 290l19 -4 9 13 -19 4 -11 -9zM637 185l22 -6 8 21 -22 7 -10 -7zM715 169l27 -6 9 16 -27 8 -8 -9zM962 300l32 -4 6 10 -32 5 -7 -5zM244 348l24 -4 10 11 -24 5 -6 -6zM1282 286l25 -5 9 14 -25 6 -9 -9zM331 186l30 -8 11 11 -30 7 -10 -8zM1473 130l17 -3 10 15 -17 8 -7 -6zM956 154l15 -4 9 17 -15 5 -7 -8zM1453 332l18 -4 7 19 -18 9 -12 -5zM749 320l29 -7 8 16 -29 7 -12 -9zM1024 159l15 -8 11 10 -15 4 -11 -7zM405 337l31 -6 11 18 -31 8 -11 -9zM1299 277l31 -8 7 20 -31 7 -9 -7zM914 168l18 -5 10 11 -18 8 -10 -7zM319 273l26 -8 9 19 -26 8 -10 -6zM1299 291l26 -5 6 21 -26 8 -9 -8zM1501 264l26 -4 9 12 -26 6 -6 -8zM740 326l34 -5 10 18 -34 4 -8 -5zM62 361l24 -6 11 13 -24 8 -11 -5zM1115 229l23 -6 9 22 -23 7 -7 -6zM33 344l28 -7 10 21 -28 8 -8 -8zM875 225l26 -6 11 15 -26 8 -8 -7zM475 309l25 -6 12 10 -25 4 -12 -8zM1282 323l15 -6 10 15 -15 5 -7 -7zM1049 137l33 -4 10 11 -33 7 -10 -8zM1501 292l17 -6 8 15 -17 5 -8 -9zM823 245l22 -6 7 12 -22 7 -7 -5zM10 140l28 -8 11 22 -28 9 -10 -8zM345 139l23 -7 8 18 -23 8 -6 -9zM408 274l21 -6 12 16 -21 8 -12 -9zM1334 146l26 -4 9 20 -26 6 -11 -8z" fill="#f2792b"/>
<path d="M0 168h1600M0 246h1600M0 324h1600" stroke="#6d6460" stroke-width="7"/>
<use href="#kofta" x="40" y="34"/>
<use href="#kebab" x="120" y="28"/>
<use href="#kofta" x="200" y="42"/>
<use href="#tomato" x="280" y="34"/>
<use href="#tawook" x="360" y="28"/>
<use href="#kebab" x="440" y="42"/>
<use href="#kofta" x="520" y="34"/>
<use href="#tawook" x="600" y="28"/>
<use href="#kebab" x="680" y="42"/>
<use href="#tomato" x="760" y="34"/>
<use href="#kofta" x="840" y="28"/>
<use href="#kofta" x="920" y="42"/>
<use href="#tawook" x="1000" y="34"/>
<use href="#kebab" x="1080" y="28"/>
<use href="#tomato" x="1160" y="42"/>
<use href="#kofta" x="1240" y="34"/>
<use href="#tawook" x="1320" y="28"/>
<use href="#kebab" x="1400" y="42"/>
<use href="#kofta" x="1480" y="34"/>
<use href="#tomato" x="1560" y="28"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[resto-nav.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[resto-nav]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd resto-nav
ni css/nav.css, js/menu.js
code .
~~~

~~~bash
cd resto-nav
touch css/nav.css js/menu.js
code .
~~~

**٣. افتح [[index.html]].** الهيدر الأخضر طويل، واللوجو والروابط والزرارين تحت بعض على اليمين.

**٤. ابدأ بالكمبيوتر:** [[display: flex]] على [[.nav]] وعلى [[.nav__links]]، وبعدها [[margin-inline-start: auto]] على «احجز». شوفه وهو بيروح للحافة.

**٥. بعدها الموبايل:** الـ [[@media]] (بيقول «القواعد دي تحت العرض ده بس»)، وآخر حاجة [[js/menu.js]].`,
          done: R`على 360 و 768 و 1280 مفيش scroll أفقي، واللوجو والزرار في حافتين الشاشة، ولما تقلب [[dir]] لـ ltr كل حاجة بتتقلب من غير تعديل CSS.`,
          sol: R`~~~css css/nav.css
/* سطر واحد: اللوجو، والروابط، وبعدهم الزرار مزقوق للحافة التانية */
.nav {
  display: flex;
  flex-wrap: wrap;               /* عشان القايمة المفتوحة تعرف تنزل في سطر لوحدها */
  align-items: center;
  gap: 0.75rem 1.75rem;
  max-width: 72rem;
  margin-inline: auto;
  padding: 0.75rem 1rem;
}
.nav__links { display: flex; gap: 1.5rem; }

/* الـ auto بتاكل كل المكان الفاضي اللي قبل الزرار، فالزرار يوصل لآخر السطر */
.nav__cta { margin-inline-start: auto; }

.nav__toggle { display: none; }

@media (max-width: 767.98px) {
  .nav__toggle { display: block; }
  .nav__links { display: none; }

  /* مفتوحة: واخدة السطر كله، فبتنزل تحت لوحدها */
  .nav__links.is-open {
    display: flex;
    flex-direction: column;
    flex-basis: 100%;
    order: 1;
    gap: 0;
  }
  .nav__links.is-open a { display: block; padding-block: 0.75rem; border-top: 1px solid #ffffff40; }
}
~~~

~~~js js/menu.js
const toggle = document.querySelector('.nav__toggle');
const links = document.getElementById('nav-links');

function setOpen(open) {
  links.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));   // قارئ الشاشة يقول «مفتوحة» أو «مقفولة»
}

toggle.addEventListener('click', () => setOpen(!links.classList.contains('is-open')));
// اللينكات بتنزل لقسم في نفس الصفحة، فالقايمة تتقفل بعد ما تختار
links.addEventListener('click', () => setOpen(false));
~~~

~~~view 720 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت الزعتر: مشويات على الفحم</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/nav.css">
<script src="js/menu.js" defer></script>
</head>
<body>
<header class="site-header">
  <nav class="nav" aria-label="الرئيسية">
    <a class="nav__logo" href="#top"><img src="images/logo.svg" alt="" width="28" height="30"> بيت الزعتر</a>
    <ul class="nav__links" id="nav-links">
      <li><a href="#menu">المنيو</a></li>
      <li><a href="#offers">العروض</a></li>
      <li><a href="#branches">الفروع</a></li>
      <li><a href="#contact">تواصل</a></li>
    </ul>
    <a class="nav__cta" href="#contact">احجز</a>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="القايمة">☰</button>
  </nav>
</header>
<main id="top">
  <section class="hero">
    <div class="hero__text">
      <h1>أكل بيتي على الفحم</h1>
      <p>الفحم بيولّع الساعة ١٢، وأول سيخ بينزل الساعة ١. اللحمة متتبّلة من بالليل بزعتر الجبل.</p>
      <a class="hero__link" href="#menu">شوف المنيو</a>
    </div>
    <img class="hero__grill" src="images/grill.svg" alt="منقد فحم طويل عليه أسياخ كفتة وكباب وشيش طاووق وطماطم" width="1600" height="420">
  </section>

  <section class="menu" id="menu">
    <h2>على الفحم النهارده</h2>
    <p>الأسعار بالجنيه، والسلطة علينا.</p>
    <dl class="dishes">
      <div><dt>كفتة بالزعتر</dt><dd class="price">١٩٠</dd><dd>ست أصابع، وعيش بلدي من فرننا</dd></div>
      <div><dt>كباب ضاني</dt><dd class="price">٣١٠</dd><dd>ربع كيلو، ببصل وفلفل أخضر</dd></div>
      <div><dt>شيش طاووق</dt><dd class="price">٢٢٠</dd><dd>متتبّل في زبادي وليمون يوم كامل</dd></div>
      <div><dt>طماطم وفلفل مشوي</dt><dd class="price">٦٠</dd><dd>بزيت زيتون وملح خشن</dd></div>
      <div><dt>فتة حمص بالزعتر</dt><dd class="price">٨٥</dd><dd>عيش محمص وصنوبر وسمنة</dd></div>
      <div><dt>كنافة على الفحم</dt><dd class="price">١١٠</dd><dd>جبنة وقطر، بتيجي سخنة</dd></div>
    </dl>
  </section>

  <section class="offers" id="offers">
    <h2>العروض</h2>
    <div class="offers__row">
      <article><p class="big">٥٤٠</p><h3>صينية العيلة</h3><p>كيلو مشكل وسلطتين وعيش. من الحد للأربع.</p></article>
      <article><p class="big">١ + ١</p><h3>غدا الشغل</h3><p>سيخين كفتة بسعر واحد، من ١ لـ ٤ العصر.</p></article>
    </div>
  </section>

  <section class="branches" id="branches">
    <h2>الفروع</h2>
    <table>
      <thead><tr><th scope="col">الفرع</th><th scope="col">العنوان</th><th scope="col">مفتوح</th></tr></thead>
      <tbody>
        <tr><th scope="row">الأول</th><td>شارع الفرن القديم، على الناصية</td><td>١ الضهر لـ ١ بالليل</td></tr>
        <tr><th scope="row">البحر</th><td>الممشى، قدام المرسى</td><td>١ الضهر لـ ٢ بالليل</td></tr>
        <tr><th scope="row">الجنينة</th><td>ورا نادي الشجرة</td><td>٤ العصر لـ ١٢ بالليل</td></tr>
      </tbody>
    </table>
  </section>
</main>
<footer class="foot" id="contact">
  <h2>احجز ترابيزة</h2>
  <p>كلّمنا على <a href="tel:01000000000" dir="ltr">0100 000 0000</a> من ١٢ الضهر. لو انتوا أكتر من ٨ كلّمنا قبلها بيوم.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:**

- شريط أخضر: اللوجو على اليمين وجنبه أربع روابط، و «احجز» أحمر على الشمال خالص. وتحته العنوان والمنقد.
- صغّر الشاشة تحت 768: الروابط تختفي ويظهر ☰. دوس عليه: الروابط تنزل تحت بعض.
- دوس على أي رابط: القايمة تتقفل وتنزل للقسم.

**ليه «احجز» بيروح للحافة:** الـ [[auto]] في flex بتاكل كل المكان الفاضي اللي في ناحيتها. و [[inline-start]] يعني «ناحية بداية الكلام»: في العربي يمين، فالفراغ بيتحط على يمين الزرار وهو يتزق للشمال.

**ليه مش [[margin-right: auto]]:** جرّبتها. في العربي شغالة، وأول ما قلبت [[dir="ltr"]] الزرار وقف في نص الشريط (من 535 لـ 615 على شاشة 1280). الاتجاه المنطقي بيتقلب مع اللغة لوحده.

**القايمة على الموبايل:**

- [[flex-wrap: wrap]] على [[.nav]] بيسمح بسطر تاني.
- [[flex-basis: 100%]] على الليستة: عايزة السطر كله، فمفيش مكان ليها جنب حد وبتنزل لوحدها.
- [[order: 1]] بيحطها بعد الزرارين في الشكل، حتى لو هي قبلهم في الـ HTML.
- الـ JavaScript بيحط كلاس [[is-open]] ويغيّر [[aria-expanded]]، عشان قارئ الشاشة يقول «مفتوحة» أو «مقفولة».

**الغلطة الشايعة:** قاعدة زي [[.nav a { color: ... }]] في نفس الملف. وزنها (0,1,1)، أتقل من [[.nav__cta]] (0,1,0)، فهتلوّن «احجز» كمان مهما كتبتها قبله. اكتب [[.nav__links a]] بدلها، ومتحلهاش بـ [[!important]].

~~~text القياس من Chrome (يسار-يمين بالبكسل)
العرض  الاتجاه  اللوجو       احجز         ☰          الروابط     scrollWidth
360    rtl      203-344      90-169       16-62      مستخبية     360
360    ltr      16-157       191-270      298-344    مستخبية     360
768    rtl      611-752      16-95        مستخبي     325-583     768
768    ltr      16-157       673-752      مستخبي     185-443     768
1280   rtl      1059-1200    80-159       مستخبي     773-1031    1280
1280   ltr      80-221       1121-1200    مستخبي     249-507     1280

360 بعد ☰: aria-expanded = true، والروابط عمود بعرض 328، والهيدر طوله 295 بدل 67
axe على التلات مقاسات والقايمة مفتوحة: 0 violations
~~~

**على 360 الـ ☰ هو اللي على الحافة** و «احجز» جنبه، لأنه بعده في السطر. ولو عايز «احجز» على الحافة على الموبايل كمان، جوه الـ [[@media]]: اللوجو [[order: -2]]، و ☰ [[order: -1]] ومعاه [[margin-inline-start: auto]]، و «احجز» [[margin-inline-start: 0]].` },
        { lvl: "صغير",
          dir: "coffee-grid",
          t: R`شبكة منتجات قهوة بعدد متغيّر`,
          site: 1,
          pic: "coffee-grid",
          what: R`«رف المحمصة» في موقع «بُن الصباح»: تمن منتجات، وفوقهم فلتر (الكل ٨، للكنكة ٣، أدوات ١). الكارت من جوه جاهز، والفلتر شغال، بس الكروت تحت بعض وكل واحد بعرض الصفحة. اعمل في [[css/grid.css]] شبكة واحدة تنفع للتلات أعداد وكل الشاشات:
• ابدأ من سطر الدرس: [[repeat(auto-fit, minmax(min(240px, 100%), 1fr))]].
• دوس «أدوات»: المنتج الواحد هيتمطّ بعرض الصفحة. عدّل السطر لحد ما ده ميحصلش.
من درس [[auto-fit و minmax]].`,
          tree: R`coffee-grid/ | فولدر الصفحة
  index.html | الهيدر والفلتر والتمن منتجات. جاهزة
  css/ | ملفات الشكل، وهنا ملفين | الكارت حاجة ومكانه حاجة: نفس الكارت ممكن يتحط في السلة أو في صفحة تانية بشبكة مختلفة
    theme.css | الألوان والهيدر وشكل الكارت من جوه. جاهز ومتلمسهوش
    grid.css | الشبكة. انت اللي بتعمله، وهو قاعدة واحدة
  js/ | الكود اللي بيشتغل في المتصفح
    shop.js | الفلتر وعدّاد السلة. جاهز
  images/ | لوجو المحمصة وصورة لكل منتج، جاهزين
    logo.svg | لوجو المحمصة
    turkish.svg | كنكة وفنجان
    espresso.svg | كيس الإسبريسو
    filter.svg | قمع ودورق
    plain.svg | كيس البن السادة
    cappuccino.svg | أكياس الكابتشينو
    hazelnut.svg | كيس البندق
    cardamom.svg | برطمان الحبهان
    mug.svg | المج`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/grid.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رف المحمصة: بُن الصباح</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/grid.css">
<script src="js/shop.js" defer></script>
</head>
<body>
<header class="top">
  <a class="top__logo" href="#shelf"><img src="images/logo.svg" alt="" width="36" height="36"> بُن الصباح</a>
  <p class="top__cart" role="status">السلة: <b id="cart">٠</b></p>
</header>
<main id="shelf">
  <div class="head">
    <h1>رف المحمصة</h1>
    <div class="filters" role="group" aria-label="اعرض">
      <button type="button" data-kind="all" aria-pressed="true">الكل <span>٨</span></button>
      <button type="button" data-kind="turkish" aria-pressed="false">للكنكة <span>٣</span></button>
      <button type="button" data-kind="tools" aria-pressed="false">أدوات <span>١</span></button>
    </div>
  </div>
  <ul class="products">
    <li class="product" data-kind="turkish">
      <img src="images/turkish.svg" alt="" width="400" height="300">
      <h2>تركي محوّج</h2>
      <p class="product__note">ربع كيلو، تحميص وسط بالحبهان</p>
      <p class="product__price">١٨٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف تركي محوّج للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/espresso.svg" alt="" width="400" height="300">
      <h2>إسبريسو بلند</h2>
      <p class="product__note">ربع كيلو، تحميص غامق</p>
      <p class="product__price">٢٤٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف إسبريسو بلند للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/filter.svg" alt="" width="400" height="300">
      <h2>قهوة فلتر</h2>
      <p class="product__note">ربع كيلو، تحميص فاتح</p>
      <p class="product__price">٢١٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف قهوة فلتر للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="turkish">
      <img src="images/plain.svg" alt="" width="400" height="300">
      <h2>بُن سادة</h2>
      <p class="product__note">ربع كيلو، تحميص وسط</p>
      <p class="product__price">١٦٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف بُن سادة للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/cappuccino.svg" alt="" width="400" height="300">
      <h2>كابتشينو سريع</h2>
      <p class="product__note">١٠ أكياس، بالمية السخنة بس</p>
      <p class="product__price">٩٥ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف كابتشينو سريع للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/hazelnut.svg" alt="" width="400" height="300">
      <h2>فرنساوي بالبندق</h2>
      <p class="product__note">ربع كيلو، تحميص وسط</p>
      <p class="product__price">٢٢٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف فرنساوي بالبندق للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="turkish">
      <img src="images/cardamom.svg" alt="" width="400" height="300">
      <h2>حبهان مطحون</h2>
      <p class="product__note">برطمان ٥٠ جرام</p>
      <p class="product__price">٧٥ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف حبهان مطحون للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="tools">
      <img src="images/mug.svg" alt="" width="400" height="300">
      <h2>مج الصباح</h2>
      <p class="product__note">سيراميك، ٣٠٠ مللي</p>
      <p class="product__price">١٢٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف مج الصباح للسلة">ضيف</button>
    </li>
  </ul>
</main>
<footer class="foot">
  <p><b>التوصيل</b> جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
  <p><b>التاريخ</b> مكتوب بالإيد على كل كيس: يوم التحميص، مش يوم البيع.</p>
</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: ألوان المحل، وشكل كارت المنتج من جوه. الكروت لسه تحت بعض وبعرض الصفحة:
   عددها في الصف وعرضها شغل css/grid.css */
:root { --wall: #642850; --night: #2a1424; --apricot: #f08a4b; --sun: #ffcf5c; --cream: #fff3e6; }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1.0625rem/1.6 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--wall); color: var(--cream); }
h1, h2, p { margin: 0; }
h1 { font: 700 clamp(2.5rem, 1.6rem + 4vw, 4.5rem)/1.2 "Times New Roman", "Noto Naskh Arabic", serif; }
button { font: inherit; cursor: pointer; }
a:focus-visible, button:focus-visible { outline: 3px solid var(--sun); outline-offset: 3px; }

.top { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem max(1rem, (100% - 78rem) / 2); background: var(--apricot); color: var(--night); }
.top__logo { display: flex; align-items: center; gap: 0.6rem; font: 700 1.375rem "Times New Roman", serif; color: inherit; text-decoration: none; }
.top a:focus-visible { outline-color: var(--night); }

main { max-width: 80rem; margin-inline: auto; padding: 1.75rem 1rem 3.5rem; }
.head { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.75rem 2.5rem; margin-bottom: 1.75rem; }
.filters { display: flex; flex-wrap: wrap; border: 2px solid var(--sun); }
.filters button { padding: 0.4rem 1.1rem; border: 0; background: transparent; color: var(--sun); font-weight: 700; }
.filters button[aria-pressed="true"] { background: var(--sun); color: var(--night); }
.filters span { opacity: 0.85; font-weight: 400; }

.products { margin: 0; padding: 0; list-style: none; }

/* الكارت من جوه: صورة على رف، وتحته الاسم والسعر والزرار */
.product { display: grid; grid-template-columns: 1fr auto; grid-template-rows: auto auto 1fr auto; column-gap: 0.75rem; }
.product[hidden] { display: none; }
.product img { grid-column: 1 / -1; display: block; width: 100%; height: auto; border-bottom: 10px solid var(--night); outline: 0; box-shadow: 0 10px 0 -4px rgb(0 0 0 / 0.25); }
.product h2 { margin-top: 0.9rem; font-size: 1.1875rem; line-height: 1.4; }
.product__note { grid-column: 1; color: #f3dbe6; font-size: 0.9375rem; }
.product__price { grid-column: 2; grid-row: 2 / 4; margin-top: 0.8rem; color: var(--sun); font-size: 1.625rem; font-weight: 800; line-height: 1.2; text-align: end; }
.product__price small { display: block; font-size: 0.875rem; font-weight: 400; }
.product__add { grid-column: 1 / -1; margin-top: 0.6rem; padding: 0.35rem; border: 2px solid var(--apricot); background: transparent; color: var(--cream); font-weight: 700; }
.product__add:hover { background: var(--apricot); color: var(--night); }

.foot { display: flex; flex-wrap: wrap; gap: 0.5rem 3rem; padding: 1.5rem max(1rem, (100% - 78rem) / 2); background: var(--night); }
.foot b { color: var(--sun); }
~~~

~~~js js/shop.js
// جاهز: الفلتر وعدّاد السلة
const items = document.querySelectorAll('.product');
const filters = document.querySelectorAll('.filters button');
for (const btn of filters) {
  btn.addEventListener('click', () => {
    for (const li of items) li.hidden = btn.dataset.kind !== 'all' && li.dataset.kind !== btn.dataset.kind;
    for (const b of filters) b.setAttribute('aria-pressed', String(b === btn));
  });
}

let count = 0;
document.querySelector('.products').addEventListener('click', e => {
  if (!e.target.closest('.product__add')) return;
  document.getElementById('cart').textContent = (++count).toLocaleString('ar-EG');
});
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <circle cx="28" cy="28" r="28" fill="#ffcf5c"/><path d="M0 30h56a28 28 0 0 1-56 0z" fill="#3c1f33"/><path d="M14 30a14 14 0 0 1 28 0z" fill="#d9574f"/><path d="M12 38h32M17 45h22" stroke="#ffcf5c" stroke-width="3"/>
</svg>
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

~~~svg images/plain.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#ffcf5c"/><path d="M0 252h400v48H0z" fill="#f08a4b"/>
  <g transform="translate(200 0) scale(1)"><path d="M-62 62H62l10 204q-72 14-144 0z" fill="#fff3e6"/><path d="M44 62h18l10 204-22 4z" fill="#000" opacity=".12"/><path d="M-62 22H62v44H-62z" fill="#3c1f33"/><path d="M-62 38H62" stroke="#ffcf5c" stroke-width="5"/><circle cx="-6" cy="150" r="38" fill="#ffcf5c"/><path d="M-44 154h76a38 38 0 0 1-76 0z" fill="#f08a4b"/><path d="M-46 88h80M-30 104h48" stroke="#3c1f33" stroke-width="7" stroke-linecap="round"/><path d="M-48 212h84M-32 228h52" stroke="#3c1f33" stroke-width="6" stroke-linecap="round" opacity=".8"/></g><g transform="translate(92 262) rotate(18)"><ellipse rx="17" ry="11" fill="#7b3b2a"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="#3c1f33" stroke-width="3"/></g><g transform="translate(306 258) rotate(-26)"><ellipse rx="17" ry="11" fill="#7b3b2a"/><path d="M-15 0q8-6 15 0t15 0" fill="none" stroke="#3c1f33" stroke-width="3"/></g>
</svg>
~~~

~~~svg images/cappuccino.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
  <rect width="400" height="300" fill="#f6b7a6"/><path d="M0 252h400v48H0z" fill="#b23a34"/>
  <g stroke="#3c1f33" stroke-width="0"><g transform="translate(96 156) rotate(-12)"><path d="M-30-100h60v200h-60z" fill="#7a2f5f"/><path d="M-30-86h60M-30 86h60" stroke="#ffcf5c" stroke-width="5"/><circle r="17" fill="#ffcf5c"/></g><g transform="translate(164 156) rotate(-4)"><path d="M-30-100h60v200h-60z" fill="#fff3e6"/><path d="M-30-86h60M-30 86h60" stroke="#d9574f" stroke-width="5"/><circle r="17" fill="#f08a4b"/></g><g transform="translate(232 156) rotate(4)"><path d="M-30-100h60v200h-60z" fill="#f08a4b"/><path d="M-30-86h60M-30 86h60" stroke="#fff3e6" stroke-width="5"/><circle r="17" fill="#3c1f33"/></g><g transform="translate(300 156) rotate(12)"><path d="M-30-100h60v200h-60z" fill="#3c1f33"/><path d="M-30-86h60M-30 86h60" stroke="#ffcf5c" stroke-width="5"/><circle r="17" fill="#d9574f"/></g></g>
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
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[coffee-grid.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[coffee-grid]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd coffee-grid
ni css/grid.css
code .
~~~

~~~bash
cd coffee-grid
touch css/grid.css
code .
~~~

**٣. افتح [[index.html]].** كنكة بعرض الشاشة كلها، والباقي تحتها.

**٤. اكتب سطر الدرس زي ما هو** واحفظ: تمن منتجات في صفين، تمام. ودلوقتي دوس «أدوات» على شاشة كمبيوتر وشوف المج.`,
          done: R`بمنتج واحد على 1280 الكارت مش أعرض من 300، وبـ ٨ الصفوف مليانة، وعلى 320 الكارت بعرض الشاشة ومفيش scroll أفقي.`,
          sol: R`~~~css css/grid.css
.products {
  display: grid;
  gap: 2rem 1rem;
  /* كل عمود: أقله 240px (أو العرض كله لو الشاشة أصغر)، وأكتره 300px */
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 300px));
  justify-content: center;   /* المكان اللي فاضل يتقسم على الجنبين، مش جوه الكروت */
}
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رف المحمصة: بُن الصباح</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/grid.css">
<script src="js/shop.js" defer></script>
</head>
<body>
<header class="top">
  <a class="top__logo" href="#shelf"><img src="images/logo.svg" alt="" width="36" height="36"> بُن الصباح</a>
  <p class="top__cart" role="status">السلة: <b id="cart">٠</b></p>
</header>
<main id="shelf">
  <div class="head">
    <h1>رف المحمصة</h1>
    <div class="filters" role="group" aria-label="اعرض">
      <button type="button" data-kind="all" aria-pressed="true">الكل <span>٨</span></button>
      <button type="button" data-kind="turkish" aria-pressed="false">للكنكة <span>٣</span></button>
      <button type="button" data-kind="tools" aria-pressed="false">أدوات <span>١</span></button>
    </div>
  </div>
  <ul class="products">
    <li class="product" data-kind="turkish">
      <img src="images/turkish.svg" alt="" width="400" height="300">
      <h2>تركي محوّج</h2>
      <p class="product__note">ربع كيلو، تحميص وسط بالحبهان</p>
      <p class="product__price">١٨٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف تركي محوّج للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/espresso.svg" alt="" width="400" height="300">
      <h2>إسبريسو بلند</h2>
      <p class="product__note">ربع كيلو، تحميص غامق</p>
      <p class="product__price">٢٤٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف إسبريسو بلند للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/filter.svg" alt="" width="400" height="300">
      <h2>قهوة فلتر</h2>
      <p class="product__note">ربع كيلو، تحميص فاتح</p>
      <p class="product__price">٢١٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف قهوة فلتر للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="turkish">
      <img src="images/plain.svg" alt="" width="400" height="300">
      <h2>بُن سادة</h2>
      <p class="product__note">ربع كيلو، تحميص وسط</p>
      <p class="product__price">١٦٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف بُن سادة للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/cappuccino.svg" alt="" width="400" height="300">
      <h2>كابتشينو سريع</h2>
      <p class="product__note">١٠ أكياس، بالمية السخنة بس</p>
      <p class="product__price">٩٥ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف كابتشينو سريع للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="beans">
      <img src="images/hazelnut.svg" alt="" width="400" height="300">
      <h2>فرنساوي بالبندق</h2>
      <p class="product__note">ربع كيلو، تحميص وسط</p>
      <p class="product__price">٢٢٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف فرنساوي بالبندق للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="turkish">
      <img src="images/cardamom.svg" alt="" width="400" height="300">
      <h2>حبهان مطحون</h2>
      <p class="product__note">برطمان ٥٠ جرام</p>
      <p class="product__price">٧٥ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف حبهان مطحون للسلة">ضيف</button>
    </li>
    <li class="product" data-kind="tools">
      <img src="images/mug.svg" alt="" width="400" height="300">
      <h2>مج الصباح</h2>
      <p class="product__note">سيراميك، ٣٠٠ مللي</p>
      <p class="product__price">١٢٠ <small>جنيه</small></p>
      <button type="button" class="product__add" aria-label="ضيف مج الصباح للسلة">ضيف</button>
    </li>
  </ul>
</main>
<footer class="foot">
  <p><b>التوصيل</b> جوه القاهرة والجيزة، من ١٠ الصبح لـ ٩ بالليل.</p>
  <p><b>التاريخ</b> مكتوب بالإيد على كل كيس: يوم التحميص، مش يوم البيع.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** ٨ منتجات، كل صورة واقفة على رف، وتحتها الاسم والسعر. دوس «للكنكة»: ٣ في نص الصفحة. دوس «أدوات»: مج واحد في النص بنفس مقاسه.

**المشكلة:** بسطر الدرس ومنتج واحد على 1280، قست الكارت: 1248px. السبب إن [[auto-fit]] بيقفل الأعمدة الفاضية (عرضها 0)، و [[1fr]] بيدّي كل المكان اللي فضل للعمود الوحيد اللي فيه حاجة.

**الحل: سقف للعمود.** [[minmax(min(240px, 100%), 300px)]] بدل [[1fr]]. المتصفح بيعدّ كام عمود عرضه 300 يدخل، والعمود مبيعدّيش 300 مهما فضل مكان. وأقل من كده بس لو الصندوق نفسه أضيق من 300: على 320 العمود بقى 288.

**والمكان اللي فاضل؟** [[justify-content: center]] بيقسمه على الجنبين، فالكروت في نص الصفحة.

**حل تاني:** سيب [[1fr]] وبدّل [[auto-fit]] بـ [[auto-fill]]. دي بتسيب الأعمدة الفاضية مفتوحة، فالكارت الواحد 300. بس هيقف على البداية مش في النص.

**[[min(240px, 100%)]] ليه:** لو الصندوق أضيق من أقل عمود، العمود بيطلع برّه ويعمل scroll أفقي. [[min()]] بتاخد الأصغر. جرّبت أقل عمود 340px من غيرها على شاشة 320: الصفحة بقت 330.

~~~text القياس من Chrome
العرض  المنتجات  الأعمدة                      عرض الكارت   الصفوف
320    8         288px                        288          8
768    1         300px 0px                    300          1
768    8         300px 300px                  300          4
1280   1         300px 0px 0px 0px            300          1    (في النص: 490 يمين و 490 شمال)
1280   3         300px 300px 300px 0px        300          1    (174 و 174)
1280   8         300px 300px 300px 300px      300          2    (الصفين مليانين)

منتج واحد على 1280 بـ auto-fit و 1fr:  1248
                 وبـ auto-fill و 1fr:  300
scrollWidth = عرض الشاشة في كل الحالات     axe على 320 و 1280 بالتلات فلاتر: 0 violations
~~~

الـ [[0px]] أعمدة موجودة بس مقفولة، والـ gap اللي حواليها بيتقفل معاها.` },
        { lvl: "صغير",
          dir: "split-login",
          t: R`شاشة دخول متقسمة نصين`,
          site: 1,
          pic: "split-login",
          what: R`«مكتبة سطر» (متخيلة) للقراية أونلاين: واحدة قاعدة تقرا على سطور كتاب وقت الغروب. عندها تلات شاشات (دخول، وحساب جديد، ونسيت كلمة السر)، والتلاتة ليهم نفس الهيكل. الـ HTML والألوان والغروب جاهزين. الهيكل كله في [[css/layout.css]]:
• على الكمبيوتر نصين **بنفس العرض** وبطول الشاشة: نص فيه الاسم والجملة والمميزات على الغروب، ونص فيه الفورم **في النص بالظبط**.
• على الموبايل: الجزء الملون شريط قصير فوق (من غير المميزات)، والفورم تحته على طول.
• حدود الحقول بلون تختاره انت، تباينه مع الخلفية 3:1 على الأقل.
من دروس [[grid]] و [[flexbox]].`,
          tree: R`split-login/ | فولدر الشاشات
  index.html | الدخول. جاهزة
  signup.html | حساب جديد. جاهزة
  forgot.html | نسيت كلمة السر. جاهزة | التلات صفحات فيهم نفس الكلاسات: [[split]] و [[brand]] و [[panel]] و [[form]]. فالهيكل اللي هتكتبه مرة بيشتغل عليهم كلهم
  css/ | ملفات الشكل، وهنا ملفين
    theme.css | الألوان والخطوط والغروب. جاهز ومتلمسهوش
    layout.css | النصين، والتوسيط، وترتيب الفورم. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    logo.svg | سطور ونقطة
    reader.svg | القارية والقطة على السطور`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/layout.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادخل: مكتبة سطر</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<div class="split">
  <aside class="brand" aria-label="عن مكتبة سطر">
    <p class="brand__logo"><img src="images/logo.svg" alt="" width="40" height="40"> مكتبة سطر</p>
    <p class="brand__tag">اقرا سطر كل يوم، وكمّل من مكان ما وقفت.</p>
    <ul class="brand__perks">
      <li>أكتر من ٢٠٠ كتاب عربي</li>
      <li>أول فصل ببلاش من كل كتاب</li>
      <li>بيفتكر صفحتك على أي جهاز</li>
    </ul>
  </aside>

  <main class="panel">
    <form class="form" method="post">
      <h1>أهلًا بيك تاني</h1>
      <label for="email">الإيميل</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <label for="password">كلمة السر</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
      <div class="form__row">
        <label class="check"><input type="checkbox" name="remember"> افتكرني</label>
        <a href="forgot.html">نسيت كلمة السر؟</a>
      </div>
      <button type="submit">ادخل</button>
      <p class="form__alt">ملكش حساب؟ <a href="signup.html">اعمل حساب</a></p>
    </form>
  </main>
</div>
</body>
</html>
~~~

~~~html signup.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اعمل حساب: مكتبة سطر</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<div class="split">
  <aside class="brand" aria-label="عن مكتبة سطر">
    <p class="brand__logo"><img src="images/logo.svg" alt="" width="40" height="40"> مكتبة سطر</p>
    <p class="brand__tag">أول سطر عليك، والباقي علينا.</p>
    <ul class="brand__perks">
      <li>من غير كارت بنك</li>
      <li>أول فصل ببلاش من كل كتاب</li>
      <li>تقدر تمسح حسابك في أي وقت</li>
    </ul>
  </aside>

  <main class="panel">
    <form class="form" method="post">
      <h1>اعمل حساب</h1>
      <label for="name">اسمك</label>
      <input id="name" name="name" autocomplete="name" required>
      <label for="email">الإيميل</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <label for="password">كلمة السر</label>
      <input id="password" name="password" type="password" autocomplete="new-password" minlength="8" aria-describedby="hint" required>
      <p class="form__hint" id="hint">٨ حروف أو أكتر.</p>
      <button type="submit">ابدأ القراية</button>
      <p class="form__alt">عندك حساب؟ <a href="index.html">ادخل</a></p>
    </form>
  </main>
</div>
</body>
</html>
~~~

~~~html forgot.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نسيت كلمة السر: مكتبة سطر</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<div class="split">
  <aside class="brand" aria-label="عن مكتبة سطر">
    <p class="brand__logo"><img src="images/logo.svg" alt="" width="40" height="40"> مكتبة سطر</p>
    <p class="brand__tag">ولا يهمك، صفحتك لسه متعلّمة.</p>
    <ul class="brand__perks">
      <li>اللينك بيوصل في دقيقة</li>
      <li>بيشتغل مرة واحدة</li>
      <li>كتبك زي ما هي</li>
    </ul>
  </aside>

  <main class="panel">
    <form class="form" method="post">
      <h1>نسيت كلمة السر؟</h1>
      <p class="form__hint">اكتب إيميلك، وهنبعتلك لينك تعمل بيه كلمة سر جديدة.</p>
      <label for="email">الإيميل</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <button type="submit">ابعت اللينك</button>
      <p class="form__alt">افتكرتها؟ <a href="index.html">ادخل</a></p>
    </form>
  </main>
</div>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: الألوان والخطوط والغروب. أماكن كل حاجة شغل css/layout.css */
:root { --night: #4a0d38; --rose: #b5215a; --coral: #ff8a5c; --cream: #fff3e2; --paper: #fffaf5; --ink: #2f0a26; }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1.0625rem/1.7 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--paper); color: var(--ink); }
h1, p { margin: 0; }
h1, .brand__logo { font-family: "Times New Roman", "Noto Naskh Arabic", serif; font-weight: 700; line-height: 1.25; }

/* الغروب: غامق فوق ورا الكلام، ومنوّر تحت ورا الرسمة. على الموبايل الرسمة صغيرة على الجنب */
.brand {
  color: #fff;
  background:
    url("../images/reader.svg") left -1.25rem top 1rem / 155px auto no-repeat,
    linear-gradient(170deg, var(--night), var(--rose));
}
.brand__logo { font-size: 1.75rem; }
.brand__logo img { width: 1.75rem; height: 1.75rem; vertical-align: -5px; }
.brand__tag { max-width: 12rem; color: var(--cream); }
.brand__perks { margin: 0; padding: 0; list-style: none; line-height: 2; }
.brand__perks li::before { content: ""; display: inline-block; width: 1.25rem; height: 5px; margin-inline-end: 0.75rem; border-radius: 3px; background: #ffc46b; vertical-align: 4px; }

.form h1 { font-size: 2.25rem; }
.form label { font-weight: 600; }
.form input:not([type="checkbox"]) { width: 100%; padding: 0.7rem 0.85rem; border-radius: 0; background: #fff; color: inherit; font: inherit; }
.form input[type="checkbox"] { width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--rose); }
.form .check { font-weight: 400; }
.form button { padding: 0.8rem; border: 0; background: var(--coral); color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.form button:hover { background: #ffa27c; }
.form a { color: #97174a; font-weight: 600; }
.form__hint { color: #6b4560; }
.form input:focus-visible, .form button:focus-visible, .form a:focus-visible { outline: 3px solid var(--rose); outline-offset: 2px; }

@media (min-width: 56rem) {
  .brand { background: url("../images/reader.svg") center bottom / min(100%, 80vh) auto no-repeat, linear-gradient(170deg, var(--night), var(--rose) 55%, var(--coral)); }
  .brand__logo { font-size: 3.25rem; }
  .brand__logo img { width: 3rem; height: 3rem; vertical-align: -8px; }
  .brand__tag { max-width: 26rem; font-size: 1.375rem; }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" width="44" height="44"><path d="M4 8h36M12 18h28M20 28h20M32 38h8" stroke="#ffc46b" stroke-width="6" stroke-linecap="round"/><circle cx="12" cy="34" r="8" fill="#ffe0a3"/></svg>
~~~

~~~svg images/reader.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 620" width="640" height="620">
<circle cx="250" cy="214" r="150" fill="#ffc46b"/><circle cx="250" cy="214" r="112" fill="#ffe0a3"/>
<g stroke="#4a0d38" stroke-width="13" stroke-linecap="round"><path d="M40 322H600"/><path d="M96 352H600"/><path d="M20 382H600"/><path d="M150 412H600"/><path d="M60 442H600"/><path d="M250 472H600"/><path d="M120 512H600"/><path d="M36 542H600"/><path d="M90 572H600"/><path d="M30 602H600"/></g>
<g stroke="#4a0d38" stroke-width="5" stroke-linecap="round" fill="none"><path d="M548 316V196M548 250q-34-6-40-44M548 232q30-8 34-40"/></g>
<g fill="#7d1a52"><path d="M548 200q-46-8-52-52 44 4 52 52zM548 200q46-8 52-52-44 4-52 52zM508 212q-34 2-46-28 34-8 46 28zM582 196q32-4 38-36-34 0-38 36z"/></g>
<path d="M200 300q-4-88 44-98 54-2 58 50l4 58h-96q-10 0-10-10z" fill="#0f7f7a"/>
<path d="M206 296h92q22 2 22 26v70h-32v-58h-66q-20-2-16-38z" fill="#2b1140"/><path d="M250 316q28 0 28 26v62h-30v-60h-20z" fill="#3d1b58"/>
<path d="M286 390h38q22 4 22 18h-60zM246 402h36q20 4 20 16h-56z" fill="#fff3e2"/>
<circle cx="262" cy="166" r="36" fill="#d98e63"/><path d="M226 178q-14-60 34-62 48 0 42 38-18 2-30-10-2 26-22 28 0 14-24 6z" fill="#2b1140"/><circle cx="226" cy="146" r="18" fill="#2b1140"/>
<path d="M284 172q5 5 10 0M288 188q-5 5-12 3" fill="none" stroke="#4a0d38" stroke-width="4" stroke-linecap="round"/><path d="M250 232q30 40 74 34" fill="none" stroke="#0b625e" stroke-width="22" stroke-linecap="round"/><circle cx="330" cy="264" r="11" fill="#d98e63"/>
<path d="M300 268l44-22q22-14 48-6l-10 52q-24-6-42 6l-48 18z" fill="#fff3e2"/><path d="M344 246l-4 52" stroke="#4a0d38" stroke-width="4"/><path d="M312 274l22-11M314 285l20-9M352 252q14-6 28-4M350 264q14-6 28-4M349 276q14-6 26-4" stroke="#b5215a" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M78 308q-14-44 14-52l4-16 12 14h16l12-14 2 24q2 20-12 28 10 18 6 26H82zM84 316q-30 2-34-30 0-14 10-12 8 2 6 14 2 14 20 14z" fill="#fff3e2"/><path d="M108 266h.1M124 266h.1" stroke="#4a0d38" stroke-width="6" stroke-linecap="round"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[split-login.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[split-login]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd split-login
ni css/layout.css
code .
~~~

~~~bash
cd split-login
touch css/layout.css
code .
~~~

**٣. افتح [[index.html]].** الشريط الملون فوق على قد كلامه، والحقول بعرض الشاشة.

**٤. ابدأ بالموبايل** (من غير [[@media]]): صفين بس. وبعدها النصين جوه [[@media (min-width: 56rem)]]، يعني «القواعد دي من 896px وانت طالع».

**٥. لما تخلص افتح [[signup.html]] و [[forgot.html]].** لازم يبقوا مظبوطين من غير ولا سطر زيادة.`,
          done: R`على 1280 النصين 640 و 640 وطولهم = طول الشاشة، والفورم بنفس المسافة من فوق وتحت، وبنفس المسافة من اليمين والشمال، وعلى 360 مفيش scroll أفقي والفورم بيبدأ تحت الشريط على طول، وكل حقل ليه [[<label>]] و [[autocomplete]] صح (بص عليهم في الـ HTML)، وحدود الحقل باينة (3:1 على الأقل مع الخلفية). والتلات صفحات بنفس الملف.`,
          sol: R`~~~css css/layout.css
/* الموبايل: صفين. الشريط الملون على قد كلامه، والباقي كله للفورم */
.split {
  display: grid;
  grid-template-rows: auto 1fr;
  min-height: 100vh;
  min-height: 100svh;
}

.brand { display: flex; flex-direction: column; gap: 0.5rem; padding: 1.5rem; }
.brand__perks { display: none; }

/* start في الطول: الفورم تحت الشريط على طول. و center في العرض */
.panel { display: grid; place-items: start center; padding: 2rem 1.5rem; }

.form { display: flex; flex-direction: column; gap: 0.5rem; width: 100%; max-width: 24rem; }
.form input:not([type="checkbox"]) { border: 2px solid #9c5c82; }   /* 3:1 أو أكتر مع الخلفية */
.form__row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.5rem 1rem; margin-block: 0.25rem 0.5rem; }
.check { display: flex; align-items: center; gap: 0.5rem; }
.form__alt { margin-top: 0.5rem; text-align: center; }

/* الشاشة الكبيرة: نصين جنب بعض، والفورم في نص نصه بالظبط */
@media (min-width: 56rem) {
  .split { grid-template-columns: 1fr 1fr; grid-template-rows: none; }
  .brand { padding: 3rem; }
  .brand__perks { display: block; }
  .panel { place-items: center; }
}
~~~

~~~view 740 800 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ادخل: مكتبة سطر</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<div class="split">
  <aside class="brand" aria-label="عن مكتبة سطر">
    <p class="brand__logo"><img src="images/logo.svg" alt="" width="40" height="40"> مكتبة سطر</p>
    <p class="brand__tag">اقرا سطر كل يوم، وكمّل من مكان ما وقفت.</p>
    <ul class="brand__perks">
      <li>أكتر من ٢٠٠ كتاب عربي</li>
      <li>أول فصل ببلاش من كل كتاب</li>
      <li>بيفتكر صفحتك على أي جهاز</li>
    </ul>
  </aside>

  <main class="panel">
    <form class="form" method="post">
      <h1>أهلًا بيك تاني</h1>
      <label for="email">الإيميل</label>
      <input id="email" name="email" type="email" autocomplete="email" required>
      <label for="password">كلمة السر</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
      <div class="form__row">
        <label class="check"><input type="checkbox" name="remember"> افتكرني</label>
        <a href="forgot.html">نسيت كلمة السر؟</a>
      </div>
      <button type="submit">ادخل</button>
      <p class="form__alt">ملكش حساب؟ <a href="signup.html">اعمل حساب</a></p>
    </form>
  </main>
</div>
</body>
</html>
~~~

**هتشوف إيه:**

- على الكمبيوتر: نص غروب من البنفسجي الغامق للمرجاني وتحته السطور والقارية، ونص فاتح والفورم في نصه.
- على الموبايل: شريط قصير فيه الاسم وجملة والقارية صغيرة، والفورم تحته على طول.
- «اعمل حساب» و «نسيت كلمة السر؟» بيفتحوا صفحتين بنفس الهيكل.

**النصين:** [[.split]] grid. على الموبايل [[grid-template-rows: auto 1fr]]: الشريط على قد كلامه والباقي للفورم. وعلى الكبير [[grid-template-columns: 1fr 1fr]]، والصفوف [[none]] يعني «ارجع من غير صفوف محددة». و [[min-height: 100svh]] (وقبلها [[100vh]] للمتصفح القديم) بتملا الشاشة حتى لو الكلام قليل. و [[min]] مش [[height]] عشان لو الفورم أطول من الشاشة الصفحة تطول معاه.

**الفورم في النص:** [[.panel { display: grid; place-items: center }]]. ‏[[place-items]] اختصار لـ [[align-items]] و [[justify-items]]: بيوسّط في الاتجاهين. والفورم [[width: 100%]] و [[max-width: 24rem]]: العرض كله على الموبايل، ويقف عند 24rem على الكبير.

**ليه على الموبايل [[start center]]:** لو وسّطت في الطول كمان، الفورم هينزل في نص اللي فاضل وفوقه فراغ. على الموبايل لازم يبقى أول حاجة تبان.

**حدود الحقل:** WCAG بيطلب 3:1 لحدود أي حقل (1.4.11)، عشان اللي نظره ضعيف يشوف فين يكتب. لون فاتح زي [[#e3cdda]] شكله لطيف بس 1.50:1. اخترت [[#9c5c82]]: ‏4.74 على لون الصفحة و 4.92 على أبيض الحقل. و axe مبيقيسش الحدود، فاحسبها انت من أي contrast checker.

**الكلام على الغروب:** axe بيقول على كلام فوق gradient «incomplete»: مش عارف يحسبه. قست أفتح نقطة ورا كل سطر: أقل تباين 7.25 على 360 و 8.07 على 1280. عشان كده الغامق فوق ورا الكلام، والمرجاني تحت ورا الرسمة.

**[[autocomplete]]:** ‏[[current-password]] في الدخول و [[new-password]] في الحساب الجديد. كده مدير كلمات السر بيملا القديمة في الأولى، ويقترح واحدة قوية في التانية.

~~~text القياس من Chrome (المسافة من الفورم لحافة نصه)
                      الجزء الملون    الفورم: فوق  تحت   يمين  شمال    المميزات    scrollWidth
360×740   الدخول      360 × 149       32           158   24    24      مستخبية     360
1280×800  الدخول      640 × 800       199          199   128   128     ظاهرة       1280
1280×800  حساب جديد   640 × 800       155          155   128   128     ظاهرة       1280
1280×800  نسيت        640 × 800       255          255   128   128     ظاهرة       1280
طول الصفحة = طول الشاشة في الأربعة     axe على 360 و 1280 و 1920: 0 violations
~~~

**الفورم لسه مش بيبعت لحد:** ‏[[method="post"]] محتاج سيرفر يستقبل. لو دوست «ادخل» وانت فاتح الملف من جهازك الصفحة بتتفتح تاني بس.` },
        { lvl: "متوسط",
          dir: "studio-bento",
          t: R`bento لصفحة «عني» لاستوديو متخيل`,
          site: 1,
          pic: "studio-bento",
          what: R`«استوديو نقطة» (متخيل): كل رسوماته دواير، وصفحة «عني» بتاعته ٦ كروت ملونة بأحجام مختلفة، وتحتهم آخر شغله وخدماته. الألوان والرسومات والأقسام اللي تحت جاهزين، والكروت تحت بعض. في [[css/bento.css]]:
• شبكة ١٢ عمود. على الكمبيوتر الهيرو [[span 7]] وبطول صفين ([[grid-row: span 2]])، و «إحنا مين» و «بالأرقام» [[span 5]]، والتلاتة اللي تحت [[span 4]]. وعلى الموبايل كله [[span 12]].
• كارت الهيرو: الصورة والعنوان فوق بعض بـ [[grid-area: 1 / 1]].
• جوه الكروت: [[flex: 1]] على الكلام، فاللينك ينزل لآخر الكارت.
• كارت «نشتغل سوا؟» أجزاؤه بـ [[grid-template-areas]].
• من غير ولا [[position: absolute]].
بيجمع [[grid]] و [[grid-template-areas]] و [[flex: 1]].`,
          tree: R`studio-bento/ | فولدر الصفحة
  index.html | الست كروت، وآخر الشغل، والخدمات. جاهزة
  css/ | ملفات الشكل، وهنا ملفين
    theme.css | لون كل كارت وخطوطه، والأقسام اللي تحت. جاهز ومتلمسهوش
    bento.css | مكان كل كارت وحجمه وترتيب اللي جواه. انت اللي بتعمله | لو عايز ترتّب الكروت غير كده بكرة، ده الملف الوحيد اللي هيتغيّر
  images/ | الرسومات، جاهزة، وكلها دواير
    noon.svg | حرف النون ونقطته، للهيرو
    trades.svg | لوجو وموقع ويافطة
    team.svg | الستة اللي في الاستوديو
    work-orange.svg | شغل العصّارة
    work-owl.svg | شغل النضارات
    work-wheel.svg | شغل ورشة العجل`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/bento.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عن استوديو نقطة</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/bento.css">
</head>
<body>
<main>
  <div class="bento">
    <section class="card card--hero">
      <img src="images/noon.svg" alt="" width="800" height="600">
      <h1 class="hero__title">استوديو نقطة: هويات ومواقع</h1>
    </section>
    <section class="card card--about">
      <h2>إحنا مين</h2>
      <p class="card__body">فريق صغير من ٦ مصممين ومطورين. بنشتغل مع محلات ومشاريع لسه بتبدأ، من ٢٠١٩.</p>
      <a class="card__link" href="#work">شوف شغلنا</a>
    </section>
    <section class="card card--numbers">
      <h2>بالأرقام</h2>
      <ul class="numbers">
        <li><strong>١٢٠</strong> مشروع</li>
        <li><strong>٤٥</strong> هوية</li>
        <li><strong>٧</strong> سنين</li>
      </ul>
    </section>
    <section class="card card--services">
      <img src="images/trades.svg" alt="" width="300" height="72">
      <h2>بنعمل إيه</h2>
      <p class="card__body">لوجو وهوية كاملة، ومواقع سريعة، ويفط ومنيوهات.</p>
      <a class="card__link" href="#services">كل الخدمات</a>
    </section>
    <section class="card card--team">
      <img src="images/team.svg" alt="" width="360" height="64">
      <h2>الفريق</h2>
      <p class="card__body">ريم للتصميم، وكريم للمواقع، وسارة للحروف العربي، و ٣ كمان.</p>
      <a class="card__link" href="#services">قابل الفريق</a>
    </section>
    <section class="card card--contact">
      <h2 class="contact__title">نشتغل سوا؟</h2>
      <p class="contact__text">احكيلنا فكرتك في سطرين، والرد خلال يومين.</p>
      <a class="contact__mail" href="mailto:hello@example.com">hello@example.com</a>
      <a class="contact__btn" href="mailto:hello@example.com">ابدأ</a>
    </section>
  </div>

  <section class="work" id="work">
    <h2>آخر تلات شغلانات</h2>
    <div class="work__row">
      <figure><img src="images/work-orange.svg" alt="نص برتقالة مرسومة من دواير" width="600" height="450"><figcaption><b>عصّارة الناصية</b> لوجو ومنيو وكوبايات</figcaption></figure>
      <figure><img src="images/work-owl.svg" alt="بومة لابسة نضارة" width="600" height="450"><figcaption><b>نضارات بومة</b> هوية ويافطة المحل</figcaption></figure>
      <figure><img src="images/work-wheel.svg" alt="عجلة بسكلتة" width="600" height="450"><figcaption><b>ورشة لفّة</b> موقع وحجز مواعيد</figcaption></figure>
    </div>
  </section>

  <section class="list" id="services">
    <h2>الخدمات، ومين بيعملها</h2>
    <dl>
      <div><dt>هوية كاملة</dt><dd>لوجو وألوان وخطوط ودليل استخدام. ريم وسارة، ٣ أسابيع.</dd></div>
      <div><dt>موقع</dt><dd>من ٣ لـ ٨ صفحات، بيفتح في أقل من ثانيتين. كريم ونادين، ٤ أسابيع.</dd></div>
      <div><dt>يافطة ومنيو</dt><dd>تصميم ومتابعة مع المطبعة. فارس وملك، أسبوع.</dd></div>
    </dl>
  </section>
</main>
<footer class="foot">استوديو نقطة، الدور الأرضي ورا السينما القديمة.</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: لون كل كارت وخطوطه، والأقسام اللي تحت. أماكن الكروت وأحجامها شغل css/bento.css */
:root { --ink: #15120f; --red: #ff5230; --sun: #ffd21f; --cream: #fff8e7; --green: #0c6b4a; --sky: #9fdcff; --rose: #ffc2cf; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 1.0625rem/1.65 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--ink); color: var(--cream); }
h1, h2, p, figure, dl, dd { margin: 0; }
h1, h2, strong, dt { font-weight: 900; line-height: 1.25; }
a:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }

.card { border-radius: 2rem; color: var(--ink); }
.card h2 { font-size: 1.625rem; }
.card > img { max-width: 100%; height: auto; }
.card__link { color: inherit; font-weight: 800; text-underline-offset: 0.35em; text-decoration-thickness: 2px; }
.card--hero { background: var(--ink); }
.hero__title { padding: 0.9rem 1.5rem 1.1rem; background: var(--cream); color: var(--ink); font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem); }
.card--about { background: var(--cream); }
.card--numbers { background: var(--sun); }
.card--services { background: var(--sky); }
.card--team { background: var(--rose); }
.card--contact { background: var(--green); color: var(--cream); }
.numbers { margin: 0; padding: 0; list-style: none; font-weight: 700; }
.numbers strong { display: block; font-size: clamp(2.75rem, 2rem + 2.5vw, 4rem); line-height: 1.1; }
.contact__mail { color: var(--cream); overflow-wrap: anywhere; }
.contact__btn { padding: 0.5rem 1.6rem; border-radius: 99px; background: var(--sun); color: var(--ink); font-weight: 800; text-decoration: none; }

.work, .list { max-width: 76rem; margin-inline: auto; padding: 3rem 1rem 0; }
.work h2, .list h2 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); }
.work__row { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); gap: 1.5rem 1rem; margin-top: 1.25rem; }
.work img { display: block; width: 100%; height: auto; border-radius: 2rem; }
.work figcaption { padding: 0.75rem 0.5rem 0; }
.work figcaption b { display: block; font-size: 1.25rem; color: var(--sun); }
.list dl { margin-top: 1rem; }
.list dl div { display: grid; grid-template-columns: minmax(8rem, 1fr) 3fr; gap: 0 1.5rem; padding-block: 1rem; border-top: 1px solid #5b534a; }
.list dt { font-size: 1.25rem; color: var(--red); }
.foot { margin-top: 3rem; padding: 1.5rem 1rem; background: var(--red); color: var(--ink); font-weight: 700; text-align: center; }
~~~

~~~svg images/noon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<rect width="800" height="600" fill="#ff5230"/><path d="M-6.2 0a6.2 6.2 0 1 0 12.4 0 6.2 6.2 0 1 0-12.4 0M42.6 0a7.4 7.4 0 1 0 14.8 0 7.4 7.4 0 1 0-14.8 0M91.5 0a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0M140.4 0a9.6 9.6 0 1 0 19.2 0 9.6 9.6 0 1 0-19.2 0M189.2 0a10.8 10.8 0 1 0 21.6 0 10.8 10.8 0 1 0-21.6 0M238 0a12 12 0 1 0 24 0 12 12 0 1 0-24 0M286.9 0a13.1 13.1 0 1 0 26.2 0 13.1 13.1 0 1 0-26.2 0M335.8 0a14.2 14.2 0 1 0 28.4 0 14.2 14.2 0 1 0-28.4 0M384.6 0a15.4 15.4 0 1 0 30.8 0 15.4 15.4 0 1 0-30.8 0M433.5 0a16.5 16.5 0 1 0 33 0 16.5 16.5 0 1 0-33 0M482.3 0a17.7 17.7 0 1 0 35.4 0 17.7 17.7 0 1 0-35.4 0M531.2 0a18.8 18.8 0 1 0 37.6 0 18.8 18.8 0 1 0-37.6 0M580 0a20 20 0 1 0 40 0 20 20 0 1 0-40 0M628.8 0a21.2 21.2 0 1 0 42.4 0 21.2 21.2 0 1 0-42.4 0M677.7 0a22.3 22.3 0 1 0 44.6 0 22.3 22.3 0 1 0-44.6 0M726.5 0a23.5 23.5 0 1 0 47 0 23.5 23.5 0 1 0-47 0M775.4 0a24.6 24.6 0 1 0 49.2 0 24.6 24.6 0 1 0-49.2 0M19.1 50a5.9 5.9 0 1 0 11.8 0 5.9 5.9 0 1 0-11.8 0M68 50a7 7 0 1 0 14 0 7 7 0 1 0-14 0M116.9 50a8.1 8.1 0 1 0 16.2 0 8.1 8.1 0 1 0-16.2 0M165.7 50a9.3 9.3 0 1 0 18.6 0 9.3 9.3 0 1 0-18.6 0M214.5 50a10.5 10.5 0 1 0 21 0 10.5 10.5 0 1 0-21 0M263.4 50a11.6 11.6 0 1 0 23.2 0 11.6 11.6 0 1 0-23.2 0M312.3 50a12.7 12.7 0 1 0 25.4 0 12.7 12.7 0 1 0-25.4 0M361.1 50a13.9 13.9 0 1 0 27.8 0 13.9 13.9 0 1 0-27.8 0M409.9 50a15.1 15.1 0 1 0 30.2 0 15.1 15.1 0 1 0-30.2 0M458.8 50a16.2 16.2 0 1 0 32.4 0 16.2 16.2 0 1 0-32.4 0M507.6 50a17.4 17.4 0 1 0 34.8 0 17.4 17.4 0 1 0-34.8 0M556.5 50a18.5 18.5 0 1 0 37 0 18.5 18.5 0 1 0-37 0M605.3 50a19.7 19.7 0 1 0 39.4 0 19.7 19.7 0 1 0-39.4 0M654.2 50a20.8 20.8 0 1 0 41.6 0 20.8 20.8 0 1 0-41.6 0M703.1 50a21.9 21.9 0 1 0 43.8 0 21.9 21.9 0 1 0-43.8 0M751.9 50a23.1 23.1 0 1 0 46.2 0 23.1 23.1 0 1 0-46.2 0M800.7 50a24.3 24.3 0 1 0 48.6 0 24.3 24.3 0 1 0-48.6 0M-5.5 100a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0M43.3 100a6.7 6.7 0 1 0 13.4 0 6.7 6.7 0 1 0-13.4 0M92.2 100a7.8 7.8 0 1 0 15.6 0 7.8 7.8 0 1 0-15.6 0M141 100a9 9 0 1 0 18 0 9 9 0 1 0-18 0M189.9 100a10.1 10.1 0 1 0 20.2 0 10.1 10.1 0 1 0-20.2 0M238.7 100a11.3 11.3 0 1 0 22.6 0 11.3 11.3 0 1 0-22.6 0M287.6 100a12.4 12.4 0 1 0 24.8 0 12.4 12.4 0 1 0-24.8 0M336.4 100a13.6 13.6 0 1 0 27.2 0 13.6 13.6 0 1 0-27.2 0M385.3 100a14.7 14.7 0 1 0 29.4 0 14.7 14.7 0 1 0-29.4 0M434.1 100a15.9 15.9 0 1 0 31.8 0 15.9 15.9 0 1 0-31.8 0M483 100a17 17 0 1 0 34 0 17 17 0 1 0-34 0M531.8 100a18.2 18.2 0 1 0 36.4 0 18.2 18.2 0 1 0-36.4 0M580.7 100a19.3 19.3 0 1 0 38.6 0 19.3 19.3 0 1 0-38.6 0M629.5 100a20.5 20.5 0 1 0 41 0 20.5 20.5 0 1 0-41 0M678.4 100a21.6 21.6 0 1 0 43.2 0 21.6 21.6 0 1 0-43.2 0M727.2 100a22.8 22.8 0 1 0 45.6 0 22.8 22.8 0 1 0-45.6 0M776.1 100a23.9 23.9 0 1 0 47.8 0 23.9 23.9 0 1 0-47.8 0M19.8 150a5.2 5.2 0 1 0 10.4 0 5.2 5.2 0 1 0-10.4 0M68.7 150a6.3 6.3 0 1 0 12.6 0 6.3 6.3 0 1 0-12.6 0M117.5 150a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0M166.4 150a8.6 8.6 0 1 0 17.2 0 8.6 8.6 0 1 0-17.2 0M215.2 150a9.8 9.8 0 1 0 19.6 0 9.8 9.8 0 1 0-19.6 0M264.1 150a10.9 10.9 0 1 0 21.8 0 10.9 10.9 0 1 0-21.8 0M313 150a12 12 0 1 0 24 0 12 12 0 1 0-24 0M361.8 150a13.2 13.2 0 1 0 26.4 0 13.2 13.2 0 1 0-26.4 0M410.6 150a14.4 14.4 0 1 0 28.8 0 14.4 14.4 0 1 0-28.8 0M459.5 150a15.5 15.5 0 1 0 31 0 15.5 15.5 0 1 0-31 0M508.3 150a16.7 16.7 0 1 0 33.4 0 16.7 16.7 0 1 0-33.4 0M557.2 150a17.8 17.8 0 1 0 35.6 0 17.8 17.8 0 1 0-35.6 0M606 150a19 19 0 1 0 38 0 19 19 0 1 0-38 0M654.9 150a20.1 20.1 0 1 0 40.2 0 20.1 20.1 0 1 0-40.2 0M703.8 150a21.2 21.2 0 1 0 42.4 0 21.2 21.2 0 1 0-42.4 0M752.6 150a22.4 22.4 0 1 0 44.8 0 22.4 22.4 0 1 0-44.8 0M801.5 150a23.5 23.5 0 1 0 47 0 23.5 23.5 0 1 0-47 0M-4.8 200a4.8 4.8 0 1 0 9.6 0 4.8 4.8 0 1 0-9.6 0M44.1 200a5.9 5.9 0 1 0 11.8 0 5.9 5.9 0 1 0-11.8 0M92.9 200a7.1 7.1 0 1 0 14.2 0 7.1 7.1 0 1 0-14.2 0M141.7 200a8.3 8.3 0 1 0 16.6 0 8.3 8.3 0 1 0-16.6 0M190.6 200a9.4 9.4 0 1 0 18.8 0 9.4 9.4 0 1 0-18.8 0M239.4 200a10.6 10.6 0 1 0 21.2 0 10.6 10.6 0 1 0-21.2 0M288.3 200a11.7 11.7 0 1 0 23.4 0 11.7 11.7 0 1 0-23.4 0M337.2 200a12.8 12.8 0 1 0 25.6 0 12.8 12.8 0 1 0-25.6 0M386 200a14 14 0 1 0 28 0 14 14 0 1 0-28 0M434.8 200a15.2 15.2 0 1 0 30.4 0 15.2 15.2 0 1 0-30.4 0M483.7 200a16.3 16.3 0 1 0 32.6 0 16.3 16.3 0 1 0-32.6 0M532.5 200a17.5 17.5 0 1 0 35 0 17.5 17.5 0 1 0-35 0M581.4 200a18.6 18.6 0 1 0 37.2 0 18.6 18.6 0 1 0-37.2 0M630.2 200a19.8 19.8 0 1 0 39.6 0 19.8 19.8 0 1 0-39.6 0M679.1 200a20.9 20.9 0 1 0 41.8 0 20.9 20.9 0 1 0-41.8 0M727.9 200a22.1 22.1 0 1 0 44.2 0 22.1 22.1 0 1 0-44.2 0M776.8 200a23.2 23.2 0 1 0 46.4 0 23.2 23.2 0 1 0-46.4 0M20.6 250a4.4 4.4 0 1 0 8.8 0 4.4 4.4 0 1 0-8.8 0M69.4 250a5.6 5.6 0 1 0 11.2 0 5.6 5.6 0 1 0-11.2 0M118.2 250a6.8 6.8 0 1 0 13.6 0 6.8 6.8 0 1 0-13.6 0M167.1 250a7.9 7.9 0 1 0 15.8 0 7.9 7.9 0 1 0-15.8 0M216 250a9 9 0 1 0 18 0 9 9 0 1 0-18 0M264.8 250a10.2 10.2 0 1 0 20.4 0 10.2 10.2 0 1 0-20.4 0M313.7 250a11.3 11.3 0 1 0 22.6 0 11.3 11.3 0 1 0-22.6 0M362.5 250a12.5 12.5 0 1 0 25 0 12.5 12.5 0 1 0-25 0M411.3 250a13.7 13.7 0 1 0 27.4 0 13.7 13.7 0 1 0-27.4 0M460.2 250a14.8 14.8 0 1 0 29.6 0 14.8 14.8 0 1 0-29.6 0M509 250a16 16 0 1 0 32 0 16 16 0 1 0-32 0M557.9 250a17.1 17.1 0 1 0 34.2 0 17.1 17.1 0 1 0-34.2 0M606.7 250a18.3 18.3 0 1 0 36.6 0 18.3 18.3 0 1 0-36.6 0M655.6 250a19.4 19.4 0 1 0 38.8 0 19.4 19.4 0 1 0-38.8 0M704.5 250a20.5 20.5 0 1 0 41 0 20.5 20.5 0 1 0-41 0M753.3 250a21.7 21.7 0 1 0 43.4 0 21.7 21.7 0 1 0-43.4 0M802.2 250a22.8 22.8 0 1 0 45.6 0 22.8 22.8 0 1 0-45.6 0M-4.1 300a4.1 4.1 0 1 0 8.2 0 4.1 4.1 0 1 0-8.2 0M44.7 300a5.3 5.3 0 1 0 10.6 0 5.3 5.3 0 1 0-10.6 0M93.6 300a6.4 6.4 0 1 0 12.8 0 6.4 6.4 0 1 0-12.8 0M142.5 300a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0M191.3 300a8.7 8.7 0 1 0 17.4 0 8.7 8.7 0 1 0-17.4 0M240.1 300a9.9 9.9 0 1 0 19.8 0 9.9 9.9 0 1 0-19.8 0M289 300a11 11 0 1 0 22 0 11 11 0 1 0-22 0M337.9 300a12.1 12.1 0 1 0 24.2 0 12.1 12.1 0 1 0-24.2 0M386.7 300a13.3 13.3 0 1 0 26.6 0 13.3 13.3 0 1 0-26.6 0M435.5 300a14.5 14.5 0 1 0 29 0 14.5 14.5 0 1 0-29 0M484.4 300a15.6 15.6 0 1 0 31.2 0 15.6 15.6 0 1 0-31.2 0M533.2 300a16.8 16.8 0 1 0 33.6 0 16.8 16.8 0 1 0-33.6 0M582.1 300a17.9 17.9 0 1 0 35.8 0 17.9 17.9 0 1 0-35.8 0M631 300a19 19 0 1 0 38 0 19 19 0 1 0-38 0M679.8 300a20.2 20.2 0 1 0 40.4 0 20.2 20.2 0 1 0-40.4 0M728.6 300a21.4 21.4 0 1 0 42.8 0 21.4 21.4 0 1 0-42.8 0M777.5 300a22.5 22.5 0 1 0 45 0 22.5 22.5 0 1 0-45 0M21.2 350a3.8 3.8 0 1 0 7.6 0 3.8 3.8 0 1 0-7.6 0M70.1 350a4.9 4.9 0 1 0 9.8 0 4.9 4.9 0 1 0-9.8 0M118.9 350a6.1 6.1 0 1 0 12.2 0 6.1 6.1 0 1 0-12.2 0M167.8 350a7.2 7.2 0 1 0 14.4 0 7.2 7.2 0 1 0-14.4 0M216.6 350a8.4 8.4 0 1 0 16.8 0 8.4 8.4 0 1 0-16.8 0M265.5 350a9.5 9.5 0 1 0 19 0 9.5 9.5 0 1 0-19 0M314.4 350a10.6 10.6 0 1 0 21.2 0 10.6 10.6 0 1 0-21.2 0M363.2 350a11.8 11.8 0 1 0 23.6 0 11.8 11.8 0 1 0-23.6 0M412 350a13 13 0 1 0 26 0 13 13 0 1 0-26 0M460.9 350a14.1 14.1 0 1 0 28.2 0 14.1 14.1 0 1 0-28.2 0M509.7 350a15.3 15.3 0 1 0 30.6 0 15.3 15.3 0 1 0-30.6 0M558.6 350a16.4 16.4 0 1 0 32.8 0 16.4 16.4 0 1 0-32.8 0M607.5 350a17.5 17.5 0 1 0 35 0 17.5 17.5 0 1 0-35 0M656.3 350a18.7 18.7 0 1 0 37.4 0 18.7 18.7 0 1 0-37.4 0M705.2 350a19.8 19.8 0 1 0 39.6 0 19.8 19.8 0 1 0-39.6 0M754 350a21 21 0 1 0 42 0 21 21 0 1 0-42 0M802.8 350a22.2 22.2 0 1 0 44.4 0 22.2 22.2 0 1 0-44.4 0M-3.4 400a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0M45.4 400a4.6 4.6 0 1 0 9.2 0 4.6 4.6 0 1 0-9.2 0M94.3 400a5.7 5.7 0 1 0 11.4 0 5.7 5.7 0 1 0-11.4 0M143.1 400a6.9 6.9 0 1 0 13.8 0 6.9 6.9 0 1 0-13.8 0M192 400a8 8 0 1 0 16 0 8 8 0 1 0-16 0M240.8 400a9.2 9.2 0 1 0 18.4 0 9.2 9.2 0 1 0-18.4 0M289.7 400a10.3 10.3 0 1 0 20.6 0 10.3 10.3 0 1 0-20.6 0M338.5 400a11.5 11.5 0 1 0 23 0 11.5 11.5 0 1 0-23 0M387.4 400a12.6 12.6 0 1 0 25.2 0 12.6 12.6 0 1 0-25.2 0M436.2 400a13.8 13.8 0 1 0 27.6 0 13.8 13.8 0 1 0-27.6 0M485.1 400a14.9 14.9 0 1 0 29.8 0 14.9 14.9 0 1 0-29.8 0M534 400a16 16 0 1 0 32 0 16 16 0 1 0-32 0M582.8 400a17.2 17.2 0 1 0 34.4 0 17.2 17.2 0 1 0-34.4 0M631.7 400a18.3 18.3 0 1 0 36.6 0 18.3 18.3 0 1 0-36.6 0M680.5 400a19.5 19.5 0 1 0 39 0 19.5 19.5 0 1 0-39 0M729.3 400a20.7 20.7 0 1 0 41.4 0 20.7 20.7 0 1 0-41.4 0M778.2 400a21.8 21.8 0 1 0 43.6 0 21.8 21.8 0 1 0-43.6 0M21.9 450a3.1 3.1 0 1 0 6.2 0 3.1 3.1 0 1 0-6.2 0M70.8 450a4.2 4.2 0 1 0 8.4 0 4.2 4.2 0 1 0-8.4 0M119.6 450a5.4 5.4 0 1 0 10.8 0 5.4 5.4 0 1 0-10.8 0M168.5 450a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0M217.3 450a7.7 7.7 0 1 0 15.4 0 7.7 7.7 0 1 0-15.4 0M266.2 450a8.8 8.8 0 1 0 17.6 0 8.8 8.8 0 1 0-17.6 0M315 450a10 10 0 1 0 20 0 10 10 0 1 0-20 0M363.9 450a11.1 11.1 0 1 0 22.2 0 11.1 11.1 0 1 0-22.2 0M412.7 450a12.3 12.3 0 1 0 24.6 0 12.3 12.3 0 1 0-24.6 0M461.6 450a13.4 13.4 0 1 0 26.8 0 13.4 13.4 0 1 0-26.8 0M510.4 450a14.6 14.6 0 1 0 29.2 0 14.6 14.6 0 1 0-29.2 0M559.3 450a15.7 15.7 0 1 0 31.4 0 15.7 15.7 0 1 0-31.4 0M608.2 450a16.8 16.8 0 1 0 33.6 0 16.8 16.8 0 1 0-33.6 0M657 450a18 18 0 1 0 36 0 18 18 0 1 0-36 0M705.8 450a19.2 19.2 0 1 0 38.4 0 19.2 19.2 0 1 0-38.4 0M754.7 450a20.3 20.3 0 1 0 40.6 0 20.3 20.3 0 1 0-40.6 0M803.5 450a21.5 21.5 0 1 0 43 0 21.5 21.5 0 1 0-43 0M-2.7 500a2.7 2.7 0 1 0 5.4 0 2.7 2.7 0 1 0-5.4 0M46.1 500a3.9 3.9 0 1 0 7.8 0 3.9 3.9 0 1 0-7.8 0M95 500a5 5 0 1 0 10 0 5 5 0 1 0-10 0M143.9 500a6.1 6.1 0 1 0 12.2 0 6.1 6.1 0 1 0-12.2 0M192.7 500a7.3 7.3 0 1 0 14.6 0 7.3 7.3 0 1 0-14.6 0M241.5 500a8.5 8.5 0 1 0 17 0 8.5 8.5 0 1 0-17 0M290.4 500a9.6 9.6 0 1 0 19.2 0 9.6 9.6 0 1 0-19.2 0M339.3 500a10.7 10.7 0 1 0 21.4 0 10.7 10.7 0 1 0-21.4 0M388.1 500a11.9 11.9 0 1 0 23.8 0 11.9 11.9 0 1 0-23.8 0M436.9 500a13.1 13.1 0 1 0 26.2 0 13.1 13.1 0 1 0-26.2 0M485.8 500a14.2 14.2 0 1 0 28.4 0 14.2 14.2 0 1 0-28.4 0M534.7 500a15.3 15.3 0 1 0 30.6 0 15.3 15.3 0 1 0-30.6 0M583.5 500a16.5 16.5 0 1 0 33 0 16.5 16.5 0 1 0-33 0M632.3 500a17.7 17.7 0 1 0 35.4 0 17.7 17.7 0 1 0-35.4 0M681.2 500a18.8 18.8 0 1 0 37.6 0 18.8 18.8 0 1 0-37.6 0M730 500a20 20 0 1 0 40 0 20 20 0 1 0-40 0M778.9 500a21.1 21.1 0 1 0 42.2 0 21.1 21.1 0 1 0-42.2 0M22.6 550a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0M71.5 550a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M120.4 550a4.6 4.6 0 1 0 9.2 0 4.6 4.6 0 1 0-9.2 0M169.2 550a5.8 5.8 0 1 0 11.6 0 5.8 5.8 0 1 0-11.6 0M218 550a7 7 0 1 0 14 0 7 7 0 1 0-14 0M266.9 550a8.1 8.1 0 1 0 16.2 0 8.1 8.1 0 1 0-16.2 0M315.8 550a9.2 9.2 0 1 0 18.4 0 9.2 9.2 0 1 0-18.4 0M364.6 550a10.4 10.4 0 1 0 20.8 0 10.4 10.4 0 1 0-20.8 0M413.5 550a11.5 11.5 0 1 0 23 0 11.5 11.5 0 1 0-23 0M462.3 550a12.7 12.7 0 1 0 25.4 0 12.7 12.7 0 1 0-25.4 0M511.1 550a13.9 13.9 0 1 0 27.8 0 13.9 13.9 0 1 0-27.8 0M560 550a15 15 0 1 0 30 0 15 15 0 1 0-30 0M608.8 550a16.2 16.2 0 1 0 32.4 0 16.2 16.2 0 1 0-32.4 0M657.7 550a17.3 17.3 0 1 0 34.6 0 17.3 17.3 0 1 0-34.6 0M706.5 550a18.5 18.5 0 1 0 37 0 18.5 18.5 0 1 0-37 0M755.4 550a19.6 19.6 0 1 0 39.2 0 19.6 19.6 0 1 0-39.2 0M804.2 550a20.8 20.8 0 1 0 41.6 0 20.8 20.8 0 1 0-41.6 0M-2 600a2 2 0 1 0 4 0 2 2 0 1 0-4 0M46.8 600a3.2 3.2 0 1 0 6.4 0 3.2 3.2 0 1 0-6.4 0M95.7 600a4.3 4.3 0 1 0 8.6 0 4.3 4.3 0 1 0-8.6 0M144.6 600a5.4 5.4 0 1 0 10.8 0 5.4 5.4 0 1 0-10.8 0M193.4 600a6.6 6.6 0 1 0 13.2 0 6.6 6.6 0 1 0-13.2 0M242.2 600a7.8 7.8 0 1 0 15.6 0 7.8 7.8 0 1 0-15.6 0M291.1 600a8.9 8.9 0 1 0 17.8 0 8.9 8.9 0 1 0-17.8 0M340 600a10 10 0 1 0 20 0 10 10 0 1 0-20 0M388.8 600a11.2 11.2 0 1 0 22.4 0 11.2 11.2 0 1 0-22.4 0M437.6 600a12.4 12.4 0 1 0 24.8 0 12.4 12.4 0 1 0-24.8 0M486.5 600a13.5 13.5 0 1 0 27 0 13.5 13.5 0 1 0-27 0M535.3 600a14.7 14.7 0 1 0 29.4 0 14.7 14.7 0 1 0-29.4 0M584.2 600a15.8 15.8 0 1 0 31.6 0 15.8 15.8 0 1 0-31.6 0M633 600a17 17 0 1 0 34 0 17 17 0 1 0-34 0M681.9 600a18.1 18.1 0 1 0 36.2 0 18.1 18.1 0 1 0-36.2 0M730.7 600a19.3 19.3 0 1 0 38.6 0 19.3 19.3 0 1 0-38.6 0M779.6 600a20.4 20.4 0 1 0 40.8 0 20.4 20.4 0 1 0-40.8 0" fill="#e03a1a"/>
<g transform="translate(20 -42) scale(.95)"><path d="M190 200c-30 150 40 240 205 240s245-90 205-250" fill="none" stroke="#15120f" stroke-width="96" stroke-linecap="round"/>
<circle cx="395" cy="170" r="72" fill="#ffd21f"/><circle cx="372" cy="146" r="16" fill="#fff3b8"/></g>
</svg>
~~~

~~~svg images/trades.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 72" width="300" height="72">
<circle cx="36" cy="36" r="34" fill="#15120f"/><circle cx="36" cy="36" r="16" fill="#ffd21f"/><circle cx="48" cy="24" r="6" fill="#ff5230"/><circle cx="150" cy="36" r="34" fill="#15120f"/><path d="M130 24h40M130 36h40M130 48h22" stroke="#9fdcff" stroke-width="6" stroke-linecap="round"/><circle cx="264" cy="36" r="34" fill="#15120f"/><path d="M264 2v14M246 26h36v24h-36z" stroke="#ff5230" stroke-width="5" fill="#fff8e7"/><circle cx="264" cy="38" r="6" fill="#0c6b4a"/>
</svg>
~~~

~~~svg images/team.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 64" width="360" height="64">
<circle cx="32" cy="32" r="28" fill="#ff5230"/><path d="M17 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#d98e63"/><circle cx="32" cy="30" r="13" fill="#d98e63"/><path d="M18 30a14 14 0 0 1 28 0q-6-6-28 0z" fill="#15120f"/>
<circle cx="91" cy="32" r="28" fill="#ffd21f"/><path d="M76 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#8a5136"/><circle cx="91" cy="30" r="13" fill="#8a5136"/><path d="M77 30a14 14 0 0 1 28 0q-22-6-28 0z" fill="#3b2316"/>
<circle cx="150" cy="32" r="28" fill="#0c6b4a"/><path d="M135 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#f0bd96"/><circle cx="150" cy="30" r="13" fill="#f0bd96"/><path d="M136 30a14 14 0 0 1 28 0q-6-6-28 0z" fill="#c2410c"/>
<circle cx="209" cy="32" r="28" fill="#9fdcff"/><path d="M194 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#c47a4e"/><circle cx="209" cy="30" r="13" fill="#c47a4e"/><path d="M195 30a14 14 0 0 1 28 0q-22-6-28 0z" fill="#15120f"/>
<circle cx="268" cy="32" r="28" fill="#15120f"/><path d="M253 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#6b3d27"/><circle cx="268" cy="30" r="13" fill="#6b3d27"/><path d="M254 30a14 14 0 0 1 28 0q-6-6-28 0z" fill="#15120f"/>
<circle cx="327" cy="32" r="28" fill="#fff8e7"/><path d="M312 55a15 13 0 0 1 30 0 28 28 0 0 1-30 0z" fill="#e8a77c"/><circle cx="327" cy="30" r="13" fill="#e8a77c"/><path d="M313 30a14 14 0 0 1 28 0q-22-6-28 0z" fill="#7a4a22"/>
</svg>
~~~

~~~svg images/work-orange.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
<rect width="600" height="450" fill="#0c6b4a"/><circle cx="300" cy="225" r="170" fill="#f58a1f"/><circle cx="300" cy="225" r="150" fill="#fff3d6"/><circle cx="300" cy="225" r="138" fill="#ffab3d"/><path d="M300 225L417 189A122 122 0 0 1 417 261z" fill="#ff7a1a"/><path d="M300 225L408 282A122 122 0 0 1 357 333z" fill="#ff7a1a"/><path d="M300 225L336 342A122 122 0 0 1 264 342z" fill="#ff7a1a"/><path d="M300 225L243 333A122 122 0 0 1 192 282z" fill="#ff7a1a"/><path d="M300 225L183 261A122 122 0 0 1 183 189z" fill="#ff7a1a"/><path d="M300 225L192 168A122 122 0 0 1 243 117z" fill="#ff7a1a"/><path d="M300 225L264 108A122 122 0 0 1 336 108z" fill="#ff7a1a"/><path d="M300 225L357 117A122 122 0 0 1 408 168z" fill="#ff7a1a"/><circle cx="500" cy="370" r="26" fill="#ffd21f"/><circle cx="546" cy="330" r="12" fill="#ffd21f"/>
</svg>
~~~

~~~svg images/work-owl.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
<rect width="600" height="450" fill="#ffd21f"/><circle cx="300" cy="280" r="190" fill="#7a3b1d"/><circle cx="300" cy="350" r="110" fill="#d08a4f"/><circle cx="230" cy="200" r="84" fill="#15120f"/><circle cx="230" cy="200" r="68" fill="#fff8e7"/><circle cx="230" cy="204" r="34" fill="#15120f"/><circle cx="242" cy="190" r="10" fill="#fff"/><circle cx="370" cy="200" r="84" fill="#15120f"/><circle cx="370" cy="200" r="68" fill="#fff8e7"/><circle cx="370" cy="204" r="34" fill="#15120f"/><circle cx="382" cy="190" r="10" fill="#fff"/><path d="M300 226l22 34h-44z" fill="#ff5230"/><path d="M146 200h-60M454 200h60" stroke="#15120f" stroke-width="16"/>
</svg>
~~~

~~~svg images/work-wheel.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450" width="600" height="450">
<rect width="600" height="450" fill="#9fdcff"/><circle cx="300" cy="225" r="176" fill="#15120f"/><circle cx="300" cy="225" r="142" fill="#9fdcff"/><path d="M300 225L438 225M300 225L420 294M300 225L369 345M300 225L300 363M300 225L231 345M300 225L180 294M300 225L162 225M300 225L180 156M300 225L231 105M300 225L300 87M300 225L369 105M300 225L420 156" stroke="#15120f" stroke-width="5"/><circle cx="300" cy="225" r="44" fill="#ff5230"/><circle cx="300" cy="225" r="18" fill="#fff8e7"/><circle cx="424" cy="100" r="12" fill="#ffd21f"/><circle cx="176" cy="350" r="12" fill="#ffd21f"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[studio-bento.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[studio-bento]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd studio-bento
ni css/bento.css
code .
~~~

~~~bash
cd studio-bento
touch css/bento.css
code .
~~~

**٣. افتح [[index.html]].** كل كارت بلونه وبعرض الصفحة، والكلام لازق في الحافة.

**٤. ارسم على ورقة الأول:** سطر من ١٢ خانة، واكتب فيه كل صف: ٧ + ٥، وبعده ٤ + ٤ + ٤. لو المجموع مش ١٢ الكارت اللي زيادة هينزل سطر لوحده.

**٥. الترتيب:** الموبايل، وبعده التابلت (اتنين اتنين)، وبعده الكمبيوتر.`,
          done: R`٣ لقطات (360 و 768 و 1280) من غير scroll أفقي، وفي DevTools الشبكة 13 خط، ومفيش ولا [[position: absolute]] في الـ CSS، ولما تطوّل كلام أي كارت الشبكة بتكبر معاه ومحدش بيطلع برا.`,
          sol: R`~~~css css/bento.css
/* 12 عمود متساويين، والصفوف على قد الكلام */
.bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 0.75rem;
  max-width: 76rem;
  margin-inline: auto;
  padding: 0.75rem;
}

/* الموبايل: كل كارت واخد الـ 12 */
.card {
  grid-column: span 12;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 1.5rem;
}
.card__body { flex: 1; }   /* الكلام ياخد الطول الزيادة، فاللينك ينزل لآخر الكارت */

/* الهيرو: الصورة والعنوان في نفس الخانة، فوق بعض */
.card--hero { display: grid; padding: 0; overflow: hidden; }
.card--hero > * { grid-area: 1 / 1; }
.card--hero > img { width: 100%; height: 100%; min-height: 20rem; object-fit: cover; }
.hero__title { align-self: end; }

.numbers { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; width: 100%; margin-block: auto; }
.numbers li { flex: 1; }

/* كارت التواصل: أماكن الأجزاء بالأسامي */
.card--contact {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    "title title"
    "text  text"
    "mail  btn";
  align-items: center;
}
.contact__title { grid-area: title; }
.contact__text { grid-area: text; }
.contact__mail { grid-area: mail; }
.contact__btn { grid-area: btn; }

/* التابلت: الهيرو سطر لوحده، والباقي اتنين اتنين */
@media (min-width: 40rem) {
  .card { grid-column: span 6; }
  .card--hero, .card--contact { grid-column: span 12; }
}

/* الكمبيوتر: الـ bento نفسه */
@media (min-width: 64rem) {
  .card--hero { grid-column: span 7; grid-row: span 2; }
  .card--about, .card--numbers { grid-column: span 5; }
  .card--services, .card--team, .card--contact { grid-column: span 4; }
}
~~~

~~~view 800 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عن استوديو نقطة</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/bento.css">
</head>
<body>
<main>
  <div class="bento">
    <section class="card card--hero">
      <img src="images/noon.svg" alt="" width="800" height="600">
      <h1 class="hero__title">استوديو نقطة: هويات ومواقع</h1>
    </section>
    <section class="card card--about">
      <h2>إحنا مين</h2>
      <p class="card__body">فريق صغير من ٦ مصممين ومطورين. بنشتغل مع محلات ومشاريع لسه بتبدأ، من ٢٠١٩.</p>
      <a class="card__link" href="#work">شوف شغلنا</a>
    </section>
    <section class="card card--numbers">
      <h2>بالأرقام</h2>
      <ul class="numbers">
        <li><strong>١٢٠</strong> مشروع</li>
        <li><strong>٤٥</strong> هوية</li>
        <li><strong>٧</strong> سنين</li>
      </ul>
    </section>
    <section class="card card--services">
      <img src="images/trades.svg" alt="" width="300" height="72">
      <h2>بنعمل إيه</h2>
      <p class="card__body">لوجو وهوية كاملة، ومواقع سريعة، ويفط ومنيوهات.</p>
      <a class="card__link" href="#services">كل الخدمات</a>
    </section>
    <section class="card card--team">
      <img src="images/team.svg" alt="" width="360" height="64">
      <h2>الفريق</h2>
      <p class="card__body">ريم للتصميم، وكريم للمواقع، وسارة للحروف العربي، و ٣ كمان.</p>
      <a class="card__link" href="#services">قابل الفريق</a>
    </section>
    <section class="card card--contact">
      <h2 class="contact__title">نشتغل سوا؟</h2>
      <p class="contact__text">احكيلنا فكرتك في سطرين، والرد خلال يومين.</p>
      <a class="contact__mail" href="mailto:hello@example.com">hello@example.com</a>
      <a class="contact__btn" href="mailto:hello@example.com">ابدأ</a>
    </section>
  </div>

  <section class="work" id="work">
    <h2>آخر تلات شغلانات</h2>
    <div class="work__row">
      <figure><img src="images/work-orange.svg" alt="نص برتقالة مرسومة من دواير" width="600" height="450"><figcaption><b>عصّارة الناصية</b> لوجو ومنيو وكوبايات</figcaption></figure>
      <figure><img src="images/work-owl.svg" alt="بومة لابسة نضارة" width="600" height="450"><figcaption><b>نضارات بومة</b> هوية ويافطة المحل</figcaption></figure>
      <figure><img src="images/work-wheel.svg" alt="عجلة بسكلتة" width="600" height="450"><figcaption><b>ورشة لفّة</b> موقع وحجز مواعيد</figcaption></figure>
    </div>
  </section>

  <section class="list" id="services">
    <h2>الخدمات، ومين بيعملها</h2>
    <dl>
      <div><dt>هوية كاملة</dt><dd>لوجو وألوان وخطوط ودليل استخدام. ريم وسارة، ٣ أسابيع.</dd></div>
      <div><dt>موقع</dt><dd>من ٣ لـ ٨ صفحات، بيفتح في أقل من ثانيتين. كريم ونادين، ٤ أسابيع.</dd></div>
      <div><dt>يافطة ومنيو</dt><dd>تصميم ومتابعة مع المطبعة. فارس وملك، أسبوع.</dd></div>
    </dl>
  </section>
</main>
<footer class="foot">استوديو نقطة، الدور الأرضي ورا السينما القديمة.</footer>
</body>
</html>
~~~

**هتشوف إيه:**

- على الكمبيوتر: نون سودا كبيرة على أحمر، وجنبها كارتين فوق بعض، وتحتهم تلات كروت.
- على التابلت: النون سطر لوحدها، والباقي اتنين اتنين، و «نشتغل سوا؟» سطر لوحده.
- على الموبايل: كله تحت بعض.

**ليه ١٢:** بتتقسم على ٢ و ٣ و ٤ و ٦، فأي تقسيمة بتطلع أرقام صحيحة. و [[minmax(0, 1fr)]] بدل [[1fr]]: ‏[[1fr]] لوحدها مبتصغرش عن أطول كلمة جواها، فكلمة طويلة زي الإيميل ممكن توسّع عمودها على حساب جيرانها.

**الموبايل الأول:** [[.card { grid-column: span 12 }]] من غير [[@media]]، وبعدها بنكبّر.

**صورة وكلام في نفس الخانة:** [[.card--hero > * { grid-area: 1 / 1 }]] بتحط الاتنين في الصف ١ والعمود ١، واللي بعد في الـ HTML بيترسم فوق. و [[align-self: end]] بتنزّل العنوان لتحت. ده أحسن من [[position: absolute]]: الخانة بتاخد طول أطول حاجة فيهم. كتبت عنوان ٤٠ مرة طول، والكارت بقى 752px زي العنوان بالظبط ومفيش حاجة اتقصّت.

**[[flex: 1]] على الكلام:** الكارت flex عمودي، والفقرة بتاخد أي طول زيادة. فاللينك تحت خالص حتى لو الكارت اللي جنبه أطول.

**[[grid-template-areas]] في «نشتغل سوا؟»:** تلات سطور بأسامي: العنوان على العمودين، والكلام على العمودين، والإيميل والزرار جنب بعض. الشكل مكتوب في الـ CSS كأنه رسمة.

**الغلطة الشايعة:** تنسى [[grid-row: span 2]] على الهيرو. ساعتها «بالأرقام» بينزل سطر جديد مع «بنعمل إيه» (٥ + ٤ = ٩)، وتفضل ٣ خانات فاضية، وباقي الكروت كلها تزحف لتحت.

~~~text القياس من Chrome (يسار، فوق، عرض × طول)
1280   hero 546,12  690×518 (span 7 و span 2)     about 44,12  490×251     numbers 44,275  490×255
       services 847,542  389×265     team 445,542  389×265     contact 44,542  389×265
768    hero 744 عرض (السطر كله)، وبعده 366 و 366، و 366 و 366، و contact 744
360    كلهم 336 تحت بعض

الأعمدة في كل المقاسات: 12 (يعني 13 خط)     عناصر position: absolute: 0
كلام «بنعمل إيه» ×6 على 1280: الكارت بقى 406 بدل 265، وجيرانه 406 معاه، و scrollHeight = clientHeight
scrollWidth = عرض الشاشة     axe على التلات مقاسات: 0 violations
~~~

**شوف الـ 13 خط بنفسك:** في DevTools › Elements دوس على كلمة [[grid]] جنب [[<div class="bento">]].` },
        { lvl: "متوسط",
          dir: "class-week",
          t: R`جدول حصص أسبوعي`,
          site: 1,
          pic: "class-week",
          what: R`جدول «استوديو حركة» (متخيل): ١٢ حصة في الأسبوع، كل حصة مستطيل ملون طوله على قد وقتها. الهيدر والألوان وليستة الحصص ([[js/classes.js]]) جاهزين، ومكان الجدول فاضي. اعمله:
• في [[css/week.css]]: ‏grid فيه عمود للوقت و ٧ أيام، وصف للأيام و ١٠ صفوف كل واحد نص ساعة (من 9:00 لـ 14:00). والسحب بالعرض جوه [[.scroll]] بس.
• في [[js/week.js]]: ارسم الأيام والأوقات والخطوط، وبعدها كل حصة، ومكانها بـ [[style.gridColumn]] و [[style.gridRow]] محسوب من وقتها. حصة ساعة ونص = ٣ صفوف.
من درس [[grid]].`,
          tree: R`class-week/ | فولدر الجدول
  index.html | الهيدر، وصندوق فاضي [[<div class="week">]]، وتعليمات قبل الحصة. جاهزة
  css/ | ملفات الشكل، وهنا ملفين
    theme.css | الألوان والهيدر وشكل الخانة. جاهز ومتلمسهوش
    week.css | الأعمدة والصفوف والسحب. انت اللي بتعمله
  js/ | الكود اللي بيشتغل في المتصفح، وهنا ملفين | البيانات في ملف والرسم في ملف: اللي هيغيّر معاد حصة هيفتح الليستة بس
    classes.js | الأيام والـ ١٢ حصة: اليوم والوقت والاسم والمدرب واللون. جاهز
    week.js | بيرسم الجدول من الليستة. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    ribbon.svg | لاعبة الجمباز والشريط`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/week.css]] و [[js/week.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>جدول الأسبوع: استوديو حركة</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/week.css">
<script src="js/classes.js" defer></script>
<script src="js/week.js" defer></script>
</head>
<body>
<header class="top">
  <div class="top__text">
    <p class="top__logo">استوديو حركة</p>
    <h1>جدول الأسبوع</h1>
    <p>من ٩ الصبح لـ ٢ الضهر، السبت للجمعة. أول حصة ليك علينا.</p>
  </div>
  <img src="images/ribbon.svg" alt="" width="760" height="250">
</header>
<main>
  <div class="scroll" tabindex="0" role="region" aria-label="جدول الأسبوع، بيتسحب بالعرض">
    <div class="week" id="week"></div>
  </div>
  <section class="notes">
    <h2>قبل ما تيجي</h2>
    <ul>
      <li><b>هدوم مريحة</b> والجزمة بتفضل على الباب، ما عدا الكروس فيت والملاكمة.</li>
      <li><b>المكان بيتحجز</b> لحد ٣ ساعات قبل الحصة، والحصة أكترها ١٤ فرد.</li>
      <li><b>الدور التاني</b> فوق الصيدلية، والأسانسير شغال.</li>
    </ul>
  </section>
</main>
<footer class="foot"><p>احجز على <a href="tel:01000000000" dir="ltr">0100 000 0000</a> أو من الاستوديو.</p></footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: الألوان والهيدر وشكل كل خانة. الجدول نفسه (الأعمدة والصفوف والسحب) شغل css/week.css */
:root { --ink: #10212b; --mint: #c9efe2; --pink: #ff3d6e; --gold: #ffb400; --line: #b9cfca; }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.6 "Segoe UI", system-ui, Tahoma, sans-serif; background: #fff; color: var(--ink); }
h1, h2, p { margin: 0; }
a:focus-visible, .scroll:focus-visible { outline: 3px solid var(--pink); outline-offset: -3px; }

.top { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0 2rem; padding: 1rem max(1rem, (100% - 74rem) / 2) 0.5rem; background: var(--mint); }
.top img { justify-self: end; width: min(100%, 640px); height: auto; }
.top__logo { display: inline-block; padding: 0.15rem 0.9rem; background: var(--ink); color: #fff; font-weight: 700; }
h1 { margin-block: 0.35rem 0.25rem; font-size: clamp(2.5rem, 1.6rem + 3vw, 4rem); font-weight: 900; line-height: 1.15; }
.top__text p:last-child { max-width: 24rem; font-size: 1.0625rem; }

main { max-width: 76rem; margin-inline: auto; padding: 0 1rem 3rem; }
.week__day { padding: 0.6rem 0.25rem; border-bottom: 3px solid var(--ink); background: #fff; font-size: 1.0625rem; font-weight: 800; text-align: center; }
.week__time { padding-inline-end: 0.75rem; color: #46606a; font-size: 0.875rem; font-weight: 600; font-variant-numeric: tabular-nums; line-height: 1; }
.week__line { border-top: 1px solid var(--line); }
.slot { position: relative; margin: 2px; padding: 0.3rem 0.6rem; background: var(--c, #46606a); color: #fff; font-size: 0.9375rem; line-height: 1.4; overflow: hidden; }
.slot b { display: block; font-size: 1.0625rem; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.notes { margin-top: 2.5rem; }
.notes h2 { font-size: 1.75rem; }
.notes ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr)); gap: 0.5rem 2.5rem; margin: 0.75rem 0 0; padding: 0; list-style: none; }
.notes li { padding-top: 0.6rem; border-top: 3px solid var(--gold); }
.notes b { display: block; font-size: 1.125rem; }
.foot { padding: 1.25rem max(1rem, (100% - 74rem) / 2); background: var(--ink); color: #fff; }
.foot a { color: var(--gold); font-weight: 700; }

@media (max-width: 48rem) {
  .top { grid-template-columns: 1fr; }
  .top img { width: 100%; max-width: 420px; }
}
~~~

~~~js js/classes.js
// جاهز: حصص الأسبوع. اليوم بالرقم: 0 السبت، 6 الجمعة
const DAYS = ['السبت', 'الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة'];
const CLASSES = [
  { day: 0, from: '10:00', to: '11:30', name: 'يوجا', coach: 'منى', c: '#0b7a5f' },
  { day: 0, from: '12:00', to: '13:00', name: 'زومبا', coach: 'هبة', c: '#c81e5b' },
  { day: 1, from: '09:00', to: '10:00', name: 'إطالة', coach: 'منى', c: '#1f63c4' },
  { day: 1, from: '11:00', to: '12:30', name: 'بيلاتس', coach: 'سلمى', c: '#7a3fb0' },
  { day: 2, from: '10:00', to: '11:00', name: 'زومبا', coach: 'هبة', c: '#c81e5b' },
  { day: 2, from: '12:30', to: '13:30', name: 'ملاكمة', coach: 'عمر', c: '#10212b' },
  { day: 3, from: '09:00', to: '10:30', name: 'يوجا', coach: 'منى', c: '#0b7a5f' },
  { day: 3, from: '12:00', to: '14:00', name: 'كروس فيت', coach: 'عمر', c: '#b8430a' },
  { day: 4, from: '11:30', to: '12:30', name: 'ملاكمة', coach: 'عمر', c: '#10212b' },
  { day: 5, from: '09:30', to: '11:00', name: 'بيلاتس', coach: 'سلمى', c: '#7a3fb0' },
  { day: 5, from: '12:00', to: '13:00', name: 'إطالة', coach: 'منى', c: '#1f63c4' },
  { day: 6, from: '10:00', to: '12:00', name: 'رقص معاصر', coach: 'هبة', c: '#c81e5b' },
];
~~~

~~~svg images/ribbon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" width="760" height="250">
  <path d="M176 60C250-10 330 30 300 110s-130 90-120 20 150-120 260-40 40 150-40 120 20-170 150-150 90 150 20 150-50-110 60-150 100-30 130-50" fill="none" stroke="#b3164a" stroke-width="22" stroke-linejoin="round"/>
  <path d="M176 60C250-10 330 30 300 110s-130 90-120 20 150-120 260-40 40 150-40 120 20-170 150-150 90 150 20 150-50-110 60-150 100-30 130-50" fill="none" stroke="#ff3d6e" stroke-width="16" stroke-linejoin="round" transform="translate(0 -5)"/>
  <g stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M118 104L176 60" stroke="#c98056" stroke-width="13"/><path d="M96 108L48 78 22 50" stroke="#c98056" stroke-width="13"/>
    <path d="M176 60l16-14" stroke="#10212b" stroke-width="6"/>
    <path d="M100 168L52 196 6 214" stroke="#10212b" stroke-width="22"/><path d="M112 168l54 14 58 40" stroke="#10212b" stroke-width="22"/>
    <path d="M6 214l-2 3M224 222l12 8" stroke="#c98056" stroke-width="14"/>
  </g>
  <path d="M92 96q18-10 34 2l4 76q-22 14-42 0z" fill="#ffb400"/>
  <circle cx="112" cy="62" r="21" fill="#c98056"/><path d="M90 62q0-26 24-26 18 0 20 16-24 0-30 10-2 10-10 12z" fill="#10212b"/><circle cx="90" cy="38" r="11" fill="#10212b"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[class-week.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[class-week]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd class-week
ni css/week.css, js/week.js
code .
~~~

~~~bash
cd class-week
touch css/week.css js/week.js
code .
~~~

**٣. افتح [[index.html]].** الهيدر و «قبل ما تيجي»، ومفيش جدول بينهم.

**٤. جرّب خانة واحدة بإيدك الأول.** حط [[<div class="slot" style="grid-column: 2; grid-row: 4 / 7">يوجا</div>]] جوه [[.week]]، واكتب الشبكة في [[week.css]] لحد ما الخانة تقف صح. بعدها امسحها.

**٥. احسب رقم الخط على ورقة:** ‏9:00 هو الخط 2، و 9:30 الخط 3. يبقى 10:00؟ و 11:30؟ نفس الحساب هو الدالة اللي هتكتبها في [[week.js]].`,
          done: R`حصة من 10:00 لـ 11:30 بتاخد ٣ صفوف بالظبط تحت يومها، وحصتين في نفس الوقت في يومين مختلفين على نفس الخط، وعلى 360 الجدول بيعمل scroll أفقي جوه صندوقه بس (الصفحة نفسها [[scrollWidth]] = 360).`,
          sol: R`~~~css css/week.css
/* الصندوق ده بس اللي بيتسحب بالعرض، الصفحة لأ */
.scroll { overflow-x: auto; }

.week {
  display: grid;
  /* عمود الوقت، وبعده ٧ أيام: اليوم أقله 7.5rem عشان الاسم يتقري، ويكبر لو في مكان */
  grid-template-columns: 4rem repeat(7, minmax(7.5rem, 1fr));
  /* صف الأيام، وبعده ١٠ صفوف: صف لكل نص ساعة من 9:00 لـ 14:00 */
  grid-template-rows: auto repeat(10, 2.75rem);
  min-width: max-content;
}

.week__day { grid-row: 1; }
.week__time { grid-column: 1; }
.week__line { grid-column: 2 / -1; }   /* خط بعرض الأيام كلها، ورا الحصص */
~~~

~~~js js/week.js
const week = document.getElementById('week');
const START = 9 * 60, STEP = 30, ROWS = 10;            // الشبكة بتبدأ 9:00، والصف نص ساعة
const minutes = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const line = t => 2 + (minutes(t) - START) / STEP;     // رقم الخط: الخط 2 هو 9:00، لأن أول صف للأيام

function cell(cls, col, row, text = '') {
  const el = document.createElement('div');
  el.className = cls;
  el.textContent = text;
  if (col) el.style.gridColumn = col;
  el.style.gridRow = row;
  week.append(el);
  return el;
}

DAYS.forEach((name, i) => cell('week__day', i + 2, 1, name));

for (let r = 0; r < ROWS; r++) {
  const t = START + r * STEP;
  cell('week__time', '', r + 2, String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'));
  cell('week__line', '', r + 2);
}

for (const k of CLASSES) {
  const el = cell('slot', k.day + 2, line(k.from) + ' / ' + line(k.to));   // من خط البداية لخط النهاية
  el.style.setProperty('--c', k.c);
  el.innerHTML = '<b></b> <span></span><span class="visually-hidden"></span>';
  el.children[0].textContent = k.name;
  el.children[1].textContent = k.coach;
  el.children[2].textContent = $__bt، $__{DAYS[k.day]} من $__{k.from} لـ $__{k.to}$__bt;
}
~~~

~~~view 780 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>جدول الأسبوع: استوديو حركة</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/week.css">
<script src="js/classes.js" defer></script>
<script src="js/week.js" defer></script>
</head>
<body>
<header class="top">
  <div class="top__text">
    <p class="top__logo">استوديو حركة</p>
    <h1>جدول الأسبوع</h1>
    <p>من ٩ الصبح لـ ٢ الضهر، السبت للجمعة. أول حصة ليك علينا.</p>
  </div>
  <img src="images/ribbon.svg" alt="" width="760" height="250">
</header>
<main>
  <div class="scroll" tabindex="0" role="region" aria-label="جدول الأسبوع، بيتسحب بالعرض">
    <div class="week" id="week"></div>
  </div>
  <section class="notes">
    <h2>قبل ما تيجي</h2>
    <ul>
      <li><b>هدوم مريحة</b> والجزمة بتفضل على الباب، ما عدا الكروس فيت والملاكمة.</li>
      <li><b>المكان بيتحجز</b> لحد ٣ ساعات قبل الحصة، والحصة أكترها ١٤ فرد.</li>
      <li><b>الدور التاني</b> فوق الصيدلية، والأسانسير شغال.</li>
    </ul>
  </section>
</main>
<footer class="foot"><p>احجز على <a href="tel:01000000000" dir="ltr">0100 000 0000</a> أو من الاستوديو.</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** تحت الشريط الوردي سبع أيام، وعلى اليمين الأوقات من 09:00 لـ 13:30، و ١٢ مستطيل. «كروس فيت» يوم التلات طوله ساعتين، و «يوجا» السبت ساعة ونص. على الموبايل اسحب الجدول بالعرض.

**الشبكة:** ٨ أعمدة و ١١ صف. كل صف 2.75rem ثابت، عشان نص الساعة تاخد نفس الطول في كل يوم. والأيام [[minmax(7.5rem, 1fr)]]: متتقريش أقل من 7.5rem، وتكبر لو في مكان.

**الحصة بتتحط فين:** الحساب بيطلع رقم **الخط** مش رقم الصف. الخط 2 هو 9:00 (أول صف للأيام)، وكل ٣٠ دقيقة خط. يعني 10:00 = الخط 4، و 11:30 = الخط 7. فاليوجا [[grid-row: 4 / 7]]: ‏٣ صفوف. الدالة [[line()]] بتعمل ده، فأي حصة جديدة تتكتب في الليستة بوقتها بس.

**الخطوط الرمادي** عناصر في نفس الشبكة: [[grid-column: 2 / -1]] من أول يوم لآخر خط. اترسمت قبل الحصص، والعنصر اللي بعد بيتحط فوق اللي قبل في نفس الخانة، فالحصة بتغطي الخط.

**السحب جوه الصندوق بس:** ‏[[overflow-x: auto]] على [[.scroll]]، والجدول [[min-width: max-content]] فمبيتضغطش. وفي الـ HTML الصندوق عليه [[tabindex="0"]] عشان اللي على الكيبورد يسحبه بالأسهم، و [[role="region"]] و [[aria-label]] عشان قارئ الشاشة يقول ده إيه.

**قارئ الشاشة:** الجدول مرسوم بـ divs، فالمكان لوحده مبيقولش اليوم والوقت. كل حصة جواها جملة مستخبية بالشكل: «، السبت من 10:00 لـ 11:30».

**الغلطة الشايعة:** ‏[[<b></b><span></span>]] لازقين في بعض. الشكل تمام لأن [[<b>]] في سطر لوحده، بس النص بيتقري «يوجامنى». حط مسافة بينهم.

~~~text القياس من Chrome
                                          360           1280
طول الصف                                  44            44
اليوجا (10:00 لـ 11:30)                   grid-row: 4 / 7، طولها 128 + 4 margin = 132 = 3 × 44
بداية يوجا السبت / زومبا الاتنين          411.6 / 411.6   373.9 / 373.9
الصفحة scrollWidth                        360           1280
الصندوق scrollWidth / clientWidth         904 / 328     1184 / 1184

نص الحصة لقارئ الشاشة: «يوجا منى، السبت من 10:00 لـ 11:30»     axe على 360 و 1280: 0 violations
~~~` },
        { lvl: "متوسط",
          dir: "challenge-map",
          t: R`خريطة تحدي أفقية على الكمبيوتر ورأسية على الموبايل`,
          what: R`صفحة تحدي مشي ٣٠ يوم متخيل: ٥ مراحل في [[<ol>]]، كل مرحلة دايرة برقمها وتحتها اسمها. على الكمبيوتر المراحل في سطر واحد بعرض متساوي، وعلى الموبايل تحت بعض والكلام جنب الدايرة. خط واصل بين الدواير مرسوم بـ [[::after]] (مفيش ولا عنصر زيادة في الـ HTML)، ولونه أخضر لحد المرحلة الحالية ورمادي بعدها، والمرحلة الحالية عليها [[aria-current="step"]]. من دروس [[flexbox]] و [[flex: 1]] (والـ pseudo-elements من وحدة «مين بيكسب»).`,
          done: R`الخط بيبدأ من نص دايرة وبيخلص في نص اللي بعدها بالظبط (قيس بـ [[getBoundingClientRect]]) في الوضعين، وفي [[dir="ltr"]] كمان، وآخر مرحلة ملهاش خط، ومفيش [[!important]] ولا scroll أفقي على 360.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>خريطة تحدي ٣٠ يوم مشي</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main class="page">
  <h1>تحدي ٣٠ يوم مشي</h1>
  <p>انت في المرحلة التالتة. كمّل!</p>
  <ol class="map">
    <li class="stage stage--done"><span class="stage__dot">١</span><span class="stage__text"><b>البداية</b> ٢٠٠٠ خطوة في اليوم</span></li>
    <li class="stage stage--done"><span class="stage__dot">٢</span><span class="stage__text"><b>الأسبوع الأول</b> ٤٠٠٠ خطوة</span></li>
    <li class="stage stage--now" aria-current="step"><span class="stage__dot">٣</span><span class="stage__text"><b>نص التحدي</b> ٦٠٠٠ خطوة ويوم راحة</span></li>
    <li class="stage"><span class="stage__dot">٤</span><span class="stage__text"><b>الأسبوع الرابع</b> ٨٠٠٠ خطوة</span></li>
    <li class="stage"><span class="stage__dot">٥</span><span class="stage__text"><b>خط النهاية</b> ١٠٬٠٠٠ خطوة</span></li>
  </ol>
</main>
</body>
</html>
~~~

~~~css style.css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; background: #f0fdf4; color: #052e16; }
.page { max-width: 64rem; margin-inline: auto; padding: 1rem; }

.map {
  --dot: 2.5rem;           /* circle size */
  --gap: 1.5rem;           /* space between stages */
  --line: 4px;
  display: flex;
  flex-direction: column;  /* phone: one stage under the other */
  gap: var(--gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.stage { position: relative; display: flex; align-items: flex-start; gap: 0.75rem; }
.stage__dot {
  position: relative;
  z-index: 1;              /* the circle covers the line that passes behind it */
  flex: none;
  display: grid;
  place-items: center;
  width: var(--dot);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  border: 3px solid #86efac;
  font-weight: 800;
}
.stage__text b { display: block; }

/* the line: from this circle's center to the next circle's center. The last stage has none */
.stage:not(:last-child)::after {
  content: "";
  position: absolute;
  /* phone: straight down, from the middle of my circle to the middle of the next one */
  inset-inline-start: calc(var(--dot) / 2 - var(--line) / 2);
  top: calc(var(--dot) / 2);
  bottom: calc(-1 * (var(--gap) + var(--dot) / 2));
  width: var(--line);
  background: #bbf7d0;
}

.stage--done .stage__dot { background: #15803d; border-color: #15803d; color: #fff; }
.stage--done:not(:last-child)::after { background: #15803d; }   /* same weight as the rule above, later in the file, so it wins */
.stage--now .stage__dot { border-color: #15803d; box-shadow: 0 0 0 4px #bbf7d0; }

/* computer: one row, every stage the same width, the text under its circle */
@media (min-width: 48rem) {
  .map { flex-direction: row; }
  .stage { flex: 1 1 0; flex-direction: column; align-items: center; text-align: center; }
  .stage:not(:last-child)::after {
    /* sideways now: from my center to the next stage's center = my width + the gap */
    inset-inline-start: 50%;
    top: calc(var(--dot) / 2 - var(--line) / 2);
    bottom: auto;
    width: calc(100% + var(--gap));
    height: var(--line);
  }
}
~~~

~~~view 480 490 الشكل النهائي
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>خريطة تحدي ٣٠ يوم مشي</title>
<style>
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; background: #f0fdf4; color: #052e16; }
.page { max-width: 64rem; margin-inline: auto; padding: 1rem; }

.map {
  --dot: 2.5rem;           /* circle size */
  --gap: 1.5rem;           /* space between stages */
  --line: 4px;
  display: flex;
  flex-direction: column;  /* phone: one stage under the other */
  gap: var(--gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.stage { position: relative; display: flex; align-items: flex-start; gap: 0.75rem; }
.stage__dot {
  position: relative;
  z-index: 1;              /* the circle covers the line that passes behind it */
  flex: none;
  display: grid;
  place-items: center;
  width: var(--dot);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  border: 3px solid #86efac;
  font-weight: 800;
}
.stage__text b { display: block; }

/* the line: from this circle's center to the next circle's center. The last stage has none */
.stage:not(:last-child)::after {
  content: "";
  position: absolute;
  /* phone: straight down, from the middle of my circle to the middle of the next one */
  inset-inline-start: calc(var(--dot) / 2 - var(--line) / 2);
  top: calc(var(--dot) / 2);
  bottom: calc(-1 * (var(--gap) + var(--dot) / 2));
  width: var(--line);
  background: #bbf7d0;
}

.stage--done .stage__dot { background: #15803d; border-color: #15803d; color: #fff; }
.stage--done:not(:last-child)::after { background: #15803d; }   /* same weight as the rule above, later in the file, so it wins */
.stage--now .stage__dot { border-color: #15803d; box-shadow: 0 0 0 4px #bbf7d0; }

/* computer: one row, every stage the same width, the text under its circle */
@media (min-width: 48rem) {
  .map { flex-direction: row; }
  .stage { flex: 1 1 0; flex-direction: column; align-items: center; text-align: center; }
  .stage:not(:last-child)::after {
    /* sideways now: from my center to the next stage's center = my width + the gap */
    inset-inline-start: 50%;
    top: calc(var(--dot) / 2 - var(--line) / 2);
    bottom: auto;
    width: calc(100% + var(--gap));
    height: var(--line);
  }
}
</style>
</head>
<body>
<main class="page">
  <h1>تحدي ٣٠ يوم مشي</h1>
  <p>انت في المرحلة التالتة. كمّل!</p>
  <ol class="map">
    <li class="stage stage--done"><span class="stage__dot">١</span><span class="stage__text"><b>البداية</b> ٢٠٠٠ خطوة في اليوم</span></li>
    <li class="stage stage--done"><span class="stage__dot">٢</span><span class="stage__text"><b>الأسبوع الأول</b> ٤٠٠٠ خطوة</span></li>
    <li class="stage stage--now" aria-current="step"><span class="stage__dot">٣</span><span class="stage__text"><b>نص التحدي</b> ٦٠٠٠ خطوة ويوم راحة</span></li>
    <li class="stage"><span class="stage__dot">٤</span><span class="stage__text"><b>الأسبوع الرابع</b> ٨٠٠٠ خطوة</span></li>
    <li class="stage"><span class="stage__dot">٥</span><span class="stage__text"><b>خط النهاية</b> ١٠٬٠٠٠ خطوة</span></li>
  </ol>
</main>
</body>
</html>
~~~

**هتشوف إيه:** على الكمبيوتر ٥ دواير في سطر: الأولى والتانية خضرا مليانة وبينهم خط أخضر تقيل، والتالتة بيضا بحلقة خضرا حواليها (انت هنا)، والرابعة والخامسة باهتين وبينهم خط فاتح. على الموبايل نفس الدواير تحت بعض والخط رأسي.

**المراحل:** [[.map]] flex. على الموبايل [[column]]، وعلى الكمبيوتر [[row]] وكل مرحلة [[flex: 1 1 0]]: كلهم يبدأوا من صفر وياخدوا نصيب متساوي، فعرضهم واحد مهما كان طول الكلام.

**الخط:** كل مرحلة (ما عدا الأخيرة بـ [[:not(:last-child)]]) ليها [[::after]] بـ [[position: absolute]]. المرحلة نفسها [[position: relative]] عشان الخط يتقاس منها. الدايرة [[z-index: 1]] فبتغطي الخط اللي معدّي وراها.

**الحساب (أهم حتة):**
- **رأسي:** الخط بيبدأ من نص دايرتي: [[top: calc(var(--dot) / 2)]]. وبيخلص في نص الدايرة اللي بعدي، وهي بعد آخري بـ [[--gap]] وبعدين نص دايرة. فـ [[bottom]] بالسالب: [[calc(-1 * (var(--gap) + var(--dot) / 2))]].
- **أفقي:** نص مرحلتي هو [[50%]]، ونص المرحلة اللي بعدي بعد عرضي كله والـ gap. فالخط [[inset-inline-start: 50%]] وعرضه [[calc(100% + var(--gap))]]. الـ [[inline-start]] بيخليه يمشي ناحية الشمال في العربي واليمين في الإنجليزي من غير تعديل.

علشان كده [[--dot]] و [[--gap]] متغيرين: لو غيّرت حجم الدايرة أو المسافة، الخط بيتظبط لوحده.

**اللون الأخضر للمراحل اللي خلصت:** [[.stage--done:not(:last-child)::after]]. وزنه زي القاعدة العامة بالظبط (كلاس و pseudo-class و pseudo-element)، وجاي بعدها في الملف، فبيكسب من غير [[!important]]. لو كتبت [[.stage--done::after]] بس، وزنه أقل والخط هيفضل رمادي.

~~~text الناتج (Chrome 157، كل خط: [فرق البداية عن نص دايرته، فرق النهاية عن نص اللي بعدها، انحرافه عن الخط المستقيم])
360  rtl:   [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
360  ltr:   [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
1024 rtl:   [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
1024 ltr:   [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]
ألوان الخطوط الـ 4: rgb(21, 128, 61) rgb(21, 128, 61) rgb(187, 247, 208) rgb(187, 247, 208)
scrollWidth = عرض الشاشة   axe: 0 violations   الـ validator: مفيش رسايل   CSS validator: No Error Found
~~~

**قست إزاي:** الـ [[::after]] ملوش [[getBoundingClientRect]]، فعملت [[<span>]] مؤقت جوه نفس المرحلة بنفس قيم [[getComputedStyle(stage, "::after")]] (الـ inset والعرض والطول)، وقست هو، وشلته.` },
        { lvl: "كبير",
          dir: "stock-admin",
          t: R`لوحة إدارة مخزن متخيل (app shell كامل)`,
          site: 1,
          pic: "stock-admin",
          what: R`«مخزن السنبلة» للأجهزة (متخيل): اللوحة اللي أمين المخزن فاتحها طول اليوم. فيها أرقام النهارده، وخريطة الأرفف، ومبيعات الأسبوع، والمنتجات، والطلبات. الـ HTML والرسومات وشكل كل جزء جاهزين، ومفيش مكان لحاجة ولا لون. عليك أربع ملفات:
• [[css/tokens.css]]: الألوان والمسافات وعرض القايمة على [[:root]]، والعناوين [[--step-1]] و [[--step-2]] بـ [[clamp()]] (درس [[CSS variables]]).
• [[css/layout.css]]: الهيكل بـ [[grid-template-areas]] (‏side و top و main)، والـ main بس اللي بيتسحب. وتحت 1024 القايمة تختفي ويظهر زرار يفتحها. وكروت الأرقام بـ auto-fit، وكروت المنتجات أجزاؤها على خط واحد بـ [[subgrid]]، والرسم أعمدة بـ grid وطول كل عمود من [[--h]].
• [[js/shell.js]]: زرار القايمة.
• [[CHECK.md]]: لقطة لكل مقاس، وجدول بكل جزء ومقاسه اللي قسته.
بيجمع الوحدة كلها مع وحدة الوحدات والمتغيرات.`,
          tree: R`stock-admin/ | فولدر اللوحة
  index.html | القايمة والشريط والخمس أقسام. جاهزة | كل عمود في الرسم مكتوب عليه رقمه: [[style="--h: 65"]]. الرقم بيانات، فمكانه الـ HTML
  CHECK.md | نتيجة القياس على أربع مقاسات. انت اللي بتعمله | اللي هيعدّل بعدك يقيس تاني ويقارن، بدل ما يخمّن مين اللي اتكسر
  shots/ | اللقطات الأربعة اللي هتصورها
  css/ | ملفات الشكل، وهنا تلاتة
    theme.css | شكل كل جزء. جاهز ومتلمسهوش | كل لون فيه بيقرا متغير من ملفك، وبعده رمادي احتياطي
    tokens.css | الألوان والمسافات والمقاسات. انت اللي بتعمله
    layout.css | الهيكل والأعمدة والصفوف. انت اللي بتعمله
  js/ | الكود اللي بيشتغل في المتصفح
    shell.js | فتح القايمة وقفلها. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    ear.svg | السنبلة
    shelves.svg | خريطة الأرفف: ٤ ممرات في كل واحد ١٢ خانة
    dishwasher.svg | غسالة أطباق
    blender.svg | خلاط
    vacuum.svg | مكنسة
    iron.svg | مكواة
    microwave.svg | ميكروويف
    kettle.svg | غلاية
    fan.svg | مروحة
    fridge.svg | تلاجة`,
          ready: R`الفولدر فيه كل حاجة ما عدا ملفاتك الأربعة. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مخزن السنبلة: لوحة التحكم</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/layout.css">
<script src="js/shell.js" defer></script>
</head>
<body>
<div class="app" id="app">
  <header class="top">
    <button class="top__menu" type="button" aria-expanded="false" aria-controls="side">☰ القايمة</button>
    <p class="top__name">مخزن السنبلة</p>
    <p class="top__user">مناوبة يوسف، لحد ٦</p>
  </header>

  <nav class="side" id="side" aria-label="أقسام اللوحة">
    <img class="side__logo" src="images/ear.svg" alt="" width="64" height="64">
    <ul>
      <li><a href="#kpi" aria-current="page">الملخص</a></li>
      <li><a href="#shelves">الأرفف <span>٤٨</span></a></li>
      <li><a href="#products">المنتجات <span>٨</span></a></li>
      <li><a href="#sales">المبيعات</a></li>
      <li><a href="#orders">الطلبات <span>٦</span></a></li>
    </ul>
    <p class="side__note">الجرد الجاي يوم الخميس، من ٨ الصبح.</p>
  </nav>

  <main class="main" id="main">
    <h1 id="kpi">الملخص</h1>
    <ul class="kpis">
      <li class="kpi"><span class="kpi__label">قطع في المخزن</span><strong class="kpi__value">١٬٢٤٠</strong></li>
      <li class="kpi"><span class="kpi__label">قربت تخلص</span><strong class="kpi__value kpi__value--warn">٢</strong></li>
      <li class="kpi"><span class="kpi__label">طلبات النهارده</span><strong class="kpi__value">٦</strong></li>
      <li class="kpi"><span class="kpi__label">مبيعات الأسبوع</span><strong class="kpi__value">٩٠ ألف</strong></li>
    </ul>

    <div class="panels">
      <section class="panel" aria-labelledby="shelves">
        <h2 id="shelves">الأرفف دلوقتي</h2>
        <img class="shelves" src="images/shelves.svg" alt="أربع ممرات في كل ممر ١٢ خانة: خانتين فاضيين، واحدة في الممر B وواحدة في الممر D" width="556" height="210">
        <ul class="key"><li class="key--full">مليان</li><li class="key--half">نصه</li><li class="key--low">قرب يفضى</li><li class="key--none">فاضي</li></ul>
      </section>
      <section class="panel" aria-labelledby="sales">
        <h2 id="sales">مبيعات الأسبوع <small>بالألف جنيه</small></h2>
        <ol class="chart">
          <li style="--h: 40"><span class="chart__bar"></span><span class="chart__label">سبت <b>٨</b></span></li>
          <li style="--h: 65"><span class="chart__bar"></span><span class="chart__label">حد <b>١٣</b></span></li>
          <li style="--h: 55"><span class="chart__bar"></span><span class="chart__label">اتنين <b>١١</b></span></li>
          <li style="--h: 90"><span class="chart__bar"></span><span class="chart__label">تلات <b>١٨</b></span></li>
          <li style="--h: 70"><span class="chart__bar"></span><span class="chart__label">أربع <b>١٤</b></span></li>
          <li style="--h: 100"><span class="chart__bar"></span><span class="chart__label">خميس <b>٢٠</b></span></li>
          <li style="--h: 30"><span class="chart__bar"></span><span class="chart__label">جمعة <b>٦</b></span></li>
        </ol>
      </section>
    </div>

    <h2 id="products">المنتجات</h2>
    <ul class="products">
      <li class="product">
        <img src="images/dishwasher.svg" alt="" width="120" height="90">
        <h3 class="product__name">غسالة أطباق ١٢ فرد</h3>
        <p class="product__meta">A-104، تلات قطع في البالتة</p>
        <p class="product__stock">فاضل <b>٧</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات غسالة أطباق ١٢ فرد">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/blender.svg" alt="" width="120" height="90">
        <h3 class="product__name">خلاط</h3>
        <p class="product__meta">B-221</p>
        <p class="product__stock product__stock--low">فاضل <b>٢</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات خلاط">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/vacuum.svg" alt="" width="120" height="90">
        <h3 class="product__name">مكنسة لاسلكي بخزان كبير وفرشتين</h3>
        <p class="product__meta">C-310، بتتشحن في ٤ ساعات</p>
        <p class="product__stock">فاضل <b>٢٥</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مكنسة لاسلكي بخزان كبير وفرشتين">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/iron.svg" alt="" width="120" height="90">
        <h3 class="product__name">مكواة بخار</h3>
        <p class="product__meta">D-015</p>
        <p class="product__stock">فاضل <b>١٤</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مكواة بخار">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/microwave.svg" alt="" width="120" height="90">
        <h3 class="product__name">ميكروويف ٣٠ لتر</h3>
        <p class="product__meta">A-118</p>
        <p class="product__stock">فاضل <b>٩</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات ميكروويف ٣٠ لتر">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/kettle.svg" alt="" width="120" height="90">
        <h3 class="product__name">غلاية ستانلس</h3>
        <p class="product__meta">B-207، كرتونة ٦</p>
        <p class="product__stock product__stock--low">فاضل <b>٣</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات غلاية ستانلس">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/fan.svg" alt="" width="120" height="90">
        <h3 class="product__name">مروحة عمود</h3>
        <p class="product__meta">C-342</p>
        <p class="product__stock">فاضل <b>٣١</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مروحة عمود">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/fridge.svg" alt="" width="120" height="90">
        <h3 class="product__name">تلاجة ١٤ قدم نوفروست</h3>
        <p class="product__meta">A-101، رف أرضي بس</p>
        <p class="product__stock">فاضل <b>٤</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات تلاجة ١٤ قدم نوفروست">الطلبات</a>
      </li>
    </ul>

    <h2 id="orders">آخر الطلبات</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="orders">
      <table>
        <thead><tr><th scope="col">رقم الطلب</th><th scope="col">العميل</th><th scope="col">المنتج</th><th scope="col">الكمية</th><th scope="col">الحالة</th></tr></thead>
        <tbody>
          <tr><td>٥٠٢٦</td><td>بيت الأجهزة</td><td>غلاية ستانلس</td><td>٦</td><td><span class="state state--wait">بيتجهّز</span></td></tr>
          <tr><td>٥٠٢٥</td><td>محل الهدى</td><td>تلاجة ١٤ قدم</td><td>١</td><td><span class="state state--stop">مستني رصيد</span></td></tr>
          <tr><td>٥٠٢٤</td><td>النور للكهربا</td><td>مروحة عمود</td><td>١٠</td><td><span class="state state--ok">اتشحن</span></td></tr>
          <tr><td>٥٠٢٣</td><td>النور للكهربا</td><td>مكواة بخار</td><td>٣</td><td><span class="state state--ok">اتشحن</span></td></tr>
          <tr><td>٥٠٢٢</td><td>بيت الأجهزة</td><td>خلاط</td><td>٥</td><td><span class="state state--wait">بيتجهّز</span></td></tr>
          <tr><td>٥٠٢١</td><td>محل الهدى</td><td>غسالة أطباق</td><td>٢</td><td><span class="state state--ok">اتشحن</span></td></tr>
        </tbody>
      </table>
    </div>
  </main>
</div>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: شكل كل جزء. كل لون هنا بيقرا متغير من css/tokens.css، والرمادي اللي بعد الفاصلة
   بيشتغل لحد ما تكتب الملف. الأماكن والأعمدة شغل css/layout.css */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font: 0.9375rem/1.55 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--bg, #eee); color: var(--ink, #222); }
h1, h2, h3, p, ul, ol { margin: 0; padding: 0; }
ul, ol { list-style: none; }
h1 { font-size: var(--step-2, 2em); line-height: 1.2; }
h2 { font-size: var(--step-1, 1.5em); line-height: 1.3; }
h2 small { font-size: 0.875rem; font-weight: 400; color: var(--muted, #555); }
img { display: block; max-width: 100%; height: auto; }
a:focus-visible, button:focus-visible, .table-wrap:focus-visible { outline: 3px solid var(--focus, #555); outline-offset: 2px; }

.top { background: var(--ink, #222); color: var(--surface, #fff); }
.top__name { font-size: 1.125rem; font-weight: 800; }
.top__user { color: var(--side, #ccc); }
.top p, .top__menu { white-space: nowrap; }
.top__menu { padding: 0.25rem 0.75rem; border: 2px solid var(--side, #ccc); background: transparent; color: var(--side, #ccc); font: inherit; font-weight: 700; cursor: pointer; }

.side { background: var(--side, #ccc); color: var(--ink, #222); }
.side__logo { width: 3.5rem; margin-inline: auto; }
.side a { padding: 0.45rem 0.75rem; color: inherit; font-size: 1.0625rem; font-weight: 600; text-decoration: none; }
.side a:hover { text-decoration: underline; }
.side a[aria-current="page"] { background: var(--ink, #222); color: var(--side, #ccc); }
.side__note { border-top: 2px solid var(--ink, #222); }

.kpi, .panel, .product, .table-wrap { background: var(--surface, #fff); border: 1px solid var(--line, #ccc); }
.kpi { border-top: 4px solid var(--ink, #222); }
.kpi__label, .product__meta, .chart__label { color: var(--muted, #555); }
.kpi__value { font-size: 2.25rem; line-height: 1.1; }
.kpi__value--warn, .product__stock--low { color: var(--warn, #333); }

.key { font-size: 0.875rem; }
.key li::before { content: ""; display: inline-block; width: 0.8rem; height: 0.8rem; margin-inline-end: 0.35rem; vertical-align: -1px; background: #1d5b45; }
.key .key--half::before { background: #8fb58f; }
.key .key--low::before { background: #f6dd96; }
.key .key--none::before { background: #c8402a; }

.chart__bar { background: var(--brand, #888); }
.chart__label { font-size: 0.8125rem; text-align: center; }
.chart__label b { display: block; color: var(--ink, #222); font-size: 1rem; line-height: 1.2; }

.product__name { font-size: 1rem; line-height: 1.4; }
.product__meta { font-size: 0.875rem; }
.product__stock b { font-size: 1.375rem; line-height: 1; }
.product__link { color: var(--brand, #333); font-weight: 700; }

table { width: 100%; border-collapse: collapse; white-space: nowrap; }
th, td { padding: 0.45rem 0.85rem; text-align: start; border-bottom: 1px solid var(--line, #ccc); }
thead th { background: var(--ink, #222); color: var(--surface, #fff); font-weight: 600; }
.state { font-weight: 700; }
.state::before { content: ""; display: inline-block; width: 0.6rem; height: 0.6rem; margin-inline-end: 0.4rem; border-radius: 50%; background: var(--brand, #888); }
.state--wait::before { background: var(--side, #ccc); }
.state--stop::before { background: var(--warn, #333); }

@media (max-width: 40rem) { .top__user { display: none; } }
~~~

~~~svg images/ear.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<path d="M32 62V14" stroke="#1a1d16" stroke-width="4"/><g fill="#1a1d16"><path d="M30 54q-16-1-17-15 15 0 17 15zM34 54q16-1 17-15-15 0-17 15z"/><path d="M30 43q-16-1-17-15 15 0 17 15zM34 43q16-1 17-15-15 0-17 15z"/><path d="M30 32q-16-1-17-15 15 0 17 15zM34 32q16-1 17-15-15 0-17 15z"/><path d="M30 21q-16-1-17-15 15 0 17 15zM34 21q16-1 17-15-15 0-17 15z"/><path d="M32 14q-8-6 0-13 8 7 0 13z"/></g>
</svg>
~~~

~~~svg images/shelves.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 556 210" width="556" height="210">
<rect x="44" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="86" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="128" y="14" width="38" height="36" fill="#8fb58f"/>
<rect x="170" y="14" width="38" height="36" fill="#f6dd96"/>
<rect x="212" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="254" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="296" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="338" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="380" y="14" width="38" height="36" fill="#f6dd96"/>
<rect x="422" y="14" width="38" height="36" fill="#8fb58f"/>
<rect x="464" y="14" width="38" height="36" fill="#1d5b45"/>
<rect x="506" y="14" width="38" height="36" fill="#1d5b45"/>
<text x="20" y="40" text-anchor="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" font-weight="700" fill="#1a1d16">A</text>
<rect x="44" y="64" width="38" height="36" fill="#f6dd96"/>
<rect x="86" y="64" width="38" height="36" fill="#8fb58f"/>
<rect x="128" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="170" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="212" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="254" y="64" width="38" height="36" fill="#8fb58f"/>
<rect x="296" y="64" width="38" height="36" fill="#f6dd96"/>
<rect x="338" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="380" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="422" y="64" width="38" height="36" fill="#1d5b45"/>
<rect x="464" y="64" width="38" height="36" fill="#c8402a"/>
<rect x="506" y="64" width="38" height="36" fill="#1d5b45"/>
<text x="20" y="90" text-anchor="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" font-weight="700" fill="#1a1d16">B</text>
<rect x="44" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="86" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="128" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="170" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="212" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="254" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="296" y="114" width="38" height="36" fill="#8fb58f"/>
<rect x="338" y="114" width="38" height="36" fill="#f6dd96"/>
<rect x="380" y="114" width="38" height="36" fill="#8fb58f"/>
<rect x="422" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="464" y="114" width="38" height="36" fill="#1d5b45"/>
<rect x="506" y="114" width="38" height="36" fill="#1d5b45"/>
<text x="20" y="140" text-anchor="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" font-weight="700" fill="#1a1d16">C</text>
<rect x="44" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="86" y="164" width="38" height="36" fill="#c8402a"/>
<rect x="128" y="164" width="38" height="36" fill="#f6dd96"/>
<rect x="170" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="212" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="254" y="164" width="38" height="36" fill="#8fb58f"/>
<rect x="296" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="338" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="380" y="164" width="38" height="36" fill="#1d5b45"/>
<rect x="422" y="164" width="38" height="36" fill="#f6dd96"/>
<rect x="464" y="164" width="38" height="36" fill="#8fb58f"/>
<rect x="506" y="164" width="38" height="36" fill="#1d5b45"/>
<text x="20" y="190" text-anchor="middle" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" font-weight="700" fill="#1a1d16">D</text>
</svg>
~~~

~~~svg images/dishwasher.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M30 8h60v76H30z" fill="#e9e4d4"/><path d="M30 8h60v14H30z" fill="#1a1d16"/><circle cx="40" cy="15" r="3" fill="#f2b727"/><path d="M62 15h20" stroke="#9fb8c4" stroke-width="4"/><path d="M38 32h44v44H38z" fill="#9fb8c4"/><path d="M46 70V48M56 70V48M66 70V48M76 70V48" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/blender.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M42 10h36l-6 46H48z" fill="#9fb8c4"/><path d="M45 34h30l-3 22H48z" fill="#c8402a"/><path d="M78 18h12v22H76" fill="none" stroke="#1a1d16" stroke-width="5"/><path d="M46 4h28v7H46z" fill="#1a1d16"/><path d="M44 56h32l6 28H38z" fill="#f2b727"/><circle cx="60" cy="72" r="6" fill="#1a1d16"/>
</svg>
~~~

~~~svg images/vacuum.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M92 6L58 66" stroke="#1a1d16" stroke-width="6" stroke-linecap="round"/><path d="M84 12q18 2 12 20" fill="none" stroke="#1a1d16" stroke-width="6"/><path d="M82 20l14 8-18 32-14-8z" fill="#1d5b45"/><path d="M76 34l10 6-6 10-10-6z" fill="#9fb8c4"/><path d="M26 74q0-12 14-12h28v18H26z" fill="#f2b727"/><path d="M22 80h50" stroke="#1a1d16" stroke-width="5"/>
</svg>
~~~

~~~svg images/iron.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M16 70q6-34 44-36h44v36z" fill="#1d5b45"/><path d="M52 34q4-20 24-20h26v20h-14v-8H76q-8 0-10 8z" fill="#1a1d16"/><path d="M12 70h94v8H12z" fill="#9fb8c4"/><circle cx="82" cy="52" r="7" fill="#f2b727"/>
</svg>
~~~

~~~svg images/microwave.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M12 16h96v58H12z" fill="#1a1d16"/><path d="M20 24h58v42H20z" fill="#9fb8c4"/><path d="M36 56h28M42 56q0-14 8-14t8 14" stroke="#c8402a" stroke-width="5" fill="none"/><path d="M86 28h14" stroke="#f2b727" stroke-width="7"/><circle cx="93" cy="46" r="6" fill="#e9e4d4"/><circle cx="93" cy="62" r="4" fill="#e9e4d4"/><path d="M20 74h10v6H20zM90 74h10v6H90z" fill="#1a1d16"/>
</svg>
~~~

~~~svg images/kettle.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M38 26h40l10 50H28z" fill="#c8402a"/><path d="M44 18h28v8H44z" fill="#1a1d16"/><path d="M80 32q26-4 24 18t-20 18" fill="none" stroke="#1a1d16" stroke-width="7"/><path d="M38 34L20 26l6 20z" fill="#c8402a"/><path d="M24 76h68v8H24z" fill="#1a1d16"/><path d="M46 38l-4 28" stroke="#ec8b78" stroke-width="5" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/fan.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<circle cx="60" cy="36" r="32" fill="none" stroke="#1a1d16" stroke-width="4"/><g fill="#1d5b45"><path d="M60 36q-22-6-18-24 16-4 18 24zM60 36q22-10 28 8-10 14-28-8zM60 36q2 24-18 24-10-14 18-24z"/></g><circle cx="60" cy="36" r="6" fill="#f2b727"/><path d="M60 68v10M40 82h40" stroke="#1a1d16" stroke-width="7" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/fridge.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="120" height="90">
<path d="M36 4h48v80H36z" fill="#9fb8c4"/><path d="M36 32h48" stroke="#1a1d16" stroke-width="4"/><path d="M44 14v10M44 42v18" stroke="#1a1d16" stroke-width="5" stroke-linecap="round"/><path d="M64 42h12v12H64z" fill="#f2b727"/><path d="M40 84h8v4h-8zM72 84h8v4h-8z" fill="#1a1d16"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[stock-admin.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[stock-admin]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd stock-admin
ni css/tokens.css, css/layout.css, js/shell.js, CHECK.md
code .
~~~

~~~bash
cd stock-admin
touch css/tokens.css css/layout.css js/shell.js CHECK.md
code .
~~~

**٣. افتح [[index.html]] ومعاه [[css/theme.css]].** الصفحة رمادي وكله تحت بعض. كل [[var(--...)]] في الملف ده اسم انت اللي هتدّيله قيمة: دي ليستة [[tokens.css]].

**٤. الهيكل قبل أي حاجة جواه.** [[.app]] والتلات مناطق، وجرّب السحب: الشريط والقايمة لازم يفضلوا مكانهم.

**٥. بعده جزء جزء** بالترتيب اللي في الصفحة، وبعد كل جزء ضيّق الشاشة وشوف.

**٦. [[CHECK.md]] آخر حاجة.** صوّر الأربع مقاسات، وقيس من الكونسول بـ [[getBoundingClientRect()]]، واكتب اللي طلعلك.`,
          done: R`على 360 و 768 و 1280 و 1920 بالعربي والإنجليزي ([[dir]] بس اللي بيتغيّر) مفيش scroll أفقي، والـ main بس اللي بيعمل scroll، والكروت متصفة، والرسم البياني بيتغيّر لما تغيّر [[--h]] من DevTools، وفيه ملف [[CHECK.md]] فيه لقطة لكل مقاس وجدول بكل جزء ومقاسه المتقاس.`,
          ext: R`زوّد dark mode بالتوكنز، وخلّي الـ sidebar يتطوى لأيقونات بس بزرار، وحوّل الجدول لكروت تحت 640 (درس [[جدول responsive]])، واعمل نسخة تانية بـ Tailwind بعد وحدته.`,
          sol: R`~~~css css/tokens.css
:root {
  --bg: #f4f0e2;
  --surface: #ffffff;
  --ink: #1a1d16;
  --muted: #5a5c50;
  --line: #d8d2bd;
  --brand: #1d5b45;
  --side: #f2b727;
  --warn: #b3321d;
  --focus: #2458d6;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1.25rem;
  --side-w: 13rem;

  --step-1: clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem);
  --step-2: clamp(1.5rem, 1.25rem + 1.2vw, 2.125rem);
}
~~~

~~~css css/layout.css
/* ---------- الهيكل: الشاشة ثابتة، والـ main بس اللي بيتسحب ---------- */
.app {
  display: grid;
  height: 100vh;
  height: 100dvh;
  grid-template-columns: var(--side-w) minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-areas:
    "side top"
    "side main";
}
.top  { grid-area: top; }
.side { grid-area: side; }
.main { grid-area: main; overflow: auto; padding: var(--space-4); }

.top { display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) var(--space-4); }
.top__user { margin-inline-start: auto; }
.top__menu { display: none; }

.side { display: flex; flex-direction: column; gap: var(--space-4); padding: var(--space-4) var(--space-3); overflow-y: auto; }
.side a { display: flex; justify-content: space-between; }
.side__note { margin-top: auto; padding-top: var(--space-3); }

/* ---------- تحت 1024: عمود واحد، والقايمة ورا زرار ---------- */
@media (max-width: 1023.98px) {
  .app {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "top"
      "main";
  }
  .top__menu { display: block; }
  .side { display: none; }
  /* مفتوحة: في نفس خانة الـ main، وفوقه */
  .app.is-open .side { display: flex; grid-area: main; z-index: 1; }
}

/* ---------- جوه الـ main ---------- */
.main > * + * { margin-top: var(--space-4); }

.kpis { display: grid; gap: var(--space-3); grid-template-columns: repeat(auto-fit, minmax(min(8.5rem, 100%), 1fr)); }
.kpi { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-3); }

.panels { display: grid; gap: var(--space-3); grid-template-columns: repeat(auto-fit, minmax(min(22rem, 100%), 1fr)); }
.panel { display: flex; flex-direction: column; gap: var(--space-3); padding: var(--space-3) var(--space-4); }
.key { display: flex; flex-wrap: wrap; gap: var(--space-1) var(--space-4); margin-top: auto; }

/* كل كارت بيستخدم 5 صفوف من الأب: الصورة، والاسم، والكود، والرصيد، واللينك */
.products { display: grid; gap: var(--space-3); grid-template-columns: repeat(2, minmax(0, 1fr)); }
@media (min-width: 640px) {
  .products { grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr)); }
}
.product {
  display: grid;
  grid-row: span 5;
  grid-template-rows: subgrid;
  row-gap: var(--space-1);
  padding: var(--space-3);
}
.product__link { justify-self: start; }

/* ---------- الرسم: كل عمود طوله --h في المية من مكانه ---------- */
.chart { flex: 1; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: var(--space-2); min-height: 13rem; }
.chart li { display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: var(--space-1); }
.chart__bar { align-self: end; height: calc(var(--h) * 1%); }

.table-wrap { overflow-x: auto; }
~~~

~~~js js/shell.js
const app = document.getElementById('app');
const btn = document.querySelector('.top__menu');

function setOpen(open) {
  app.classList.toggle('is-open', open);
  btn.setAttribute('aria-expanded', String(open));
}

btn.addEventListener('click', () => setOpen(!app.classList.contains('is-open')));
// بعد ما تختار قسم القايمة تتقفل، عشان تشوف القسم اللي رحتله
document.getElementById('side').addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
~~~

~~~view 700 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مخزن السنبلة: لوحة التحكم</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/layout.css">
<script src="js/shell.js" defer></script>
</head>
<body>
<div class="app" id="app">
  <header class="top">
    <button class="top__menu" type="button" aria-expanded="false" aria-controls="side">☰ القايمة</button>
    <p class="top__name">مخزن السنبلة</p>
    <p class="top__user">مناوبة يوسف، لحد ٦</p>
  </header>

  <nav class="side" id="side" aria-label="أقسام اللوحة">
    <img class="side__logo" src="images/ear.svg" alt="" width="64" height="64">
    <ul>
      <li><a href="#kpi" aria-current="page">الملخص</a></li>
      <li><a href="#shelves">الأرفف <span>٤٨</span></a></li>
      <li><a href="#products">المنتجات <span>٨</span></a></li>
      <li><a href="#sales">المبيعات</a></li>
      <li><a href="#orders">الطلبات <span>٦</span></a></li>
    </ul>
    <p class="side__note">الجرد الجاي يوم الخميس، من ٨ الصبح.</p>
  </nav>

  <main class="main" id="main">
    <h1 id="kpi">الملخص</h1>
    <ul class="kpis">
      <li class="kpi"><span class="kpi__label">قطع في المخزن</span><strong class="kpi__value">١٬٢٤٠</strong></li>
      <li class="kpi"><span class="kpi__label">قربت تخلص</span><strong class="kpi__value kpi__value--warn">٢</strong></li>
      <li class="kpi"><span class="kpi__label">طلبات النهارده</span><strong class="kpi__value">٦</strong></li>
      <li class="kpi"><span class="kpi__label">مبيعات الأسبوع</span><strong class="kpi__value">٩٠ ألف</strong></li>
    </ul>

    <div class="panels">
      <section class="panel" aria-labelledby="shelves">
        <h2 id="shelves">الأرفف دلوقتي</h2>
        <img class="shelves" src="images/shelves.svg" alt="أربع ممرات في كل ممر ١٢ خانة: خانتين فاضيين، واحدة في الممر B وواحدة في الممر D" width="556" height="210">
        <ul class="key"><li class="key--full">مليان</li><li class="key--half">نصه</li><li class="key--low">قرب يفضى</li><li class="key--none">فاضي</li></ul>
      </section>
      <section class="panel" aria-labelledby="sales">
        <h2 id="sales">مبيعات الأسبوع <small>بالألف جنيه</small></h2>
        <ol class="chart">
          <li style="--h: 40"><span class="chart__bar"></span><span class="chart__label">سبت <b>٨</b></span></li>
          <li style="--h: 65"><span class="chart__bar"></span><span class="chart__label">حد <b>١٣</b></span></li>
          <li style="--h: 55"><span class="chart__bar"></span><span class="chart__label">اتنين <b>١١</b></span></li>
          <li style="--h: 90"><span class="chart__bar"></span><span class="chart__label">تلات <b>١٨</b></span></li>
          <li style="--h: 70"><span class="chart__bar"></span><span class="chart__label">أربع <b>١٤</b></span></li>
          <li style="--h: 100"><span class="chart__bar"></span><span class="chart__label">خميس <b>٢٠</b></span></li>
          <li style="--h: 30"><span class="chart__bar"></span><span class="chart__label">جمعة <b>٦</b></span></li>
        </ol>
      </section>
    </div>

    <h2 id="products">المنتجات</h2>
    <ul class="products">
      <li class="product">
        <img src="images/dishwasher.svg" alt="" width="120" height="90">
        <h3 class="product__name">غسالة أطباق ١٢ فرد</h3>
        <p class="product__meta">A-104، تلات قطع في البالتة</p>
        <p class="product__stock">فاضل <b>٧</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات غسالة أطباق ١٢ فرد">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/blender.svg" alt="" width="120" height="90">
        <h3 class="product__name">خلاط</h3>
        <p class="product__meta">B-221</p>
        <p class="product__stock product__stock--low">فاضل <b>٢</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات خلاط">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/vacuum.svg" alt="" width="120" height="90">
        <h3 class="product__name">مكنسة لاسلكي بخزان كبير وفرشتين</h3>
        <p class="product__meta">C-310، بتتشحن في ٤ ساعات</p>
        <p class="product__stock">فاضل <b>٢٥</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مكنسة لاسلكي بخزان كبير وفرشتين">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/iron.svg" alt="" width="120" height="90">
        <h3 class="product__name">مكواة بخار</h3>
        <p class="product__meta">D-015</p>
        <p class="product__stock">فاضل <b>١٤</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مكواة بخار">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/microwave.svg" alt="" width="120" height="90">
        <h3 class="product__name">ميكروويف ٣٠ لتر</h3>
        <p class="product__meta">A-118</p>
        <p class="product__stock">فاضل <b>٩</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات ميكروويف ٣٠ لتر">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/kettle.svg" alt="" width="120" height="90">
        <h3 class="product__name">غلاية ستانلس</h3>
        <p class="product__meta">B-207، كرتونة ٦</p>
        <p class="product__stock product__stock--low">فاضل <b>٣</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات غلاية ستانلس">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/fan.svg" alt="" width="120" height="90">
        <h3 class="product__name">مروحة عمود</h3>
        <p class="product__meta">C-342</p>
        <p class="product__stock">فاضل <b>٣١</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات مروحة عمود">الطلبات</a>
      </li>
      <li class="product">
        <img src="images/fridge.svg" alt="" width="120" height="90">
        <h3 class="product__name">تلاجة ١٤ قدم نوفروست</h3>
        <p class="product__meta">A-101، رف أرضي بس</p>
        <p class="product__stock">فاضل <b>٤</b></p>
        <a class="product__link" href="#orders" aria-label="طلبات تلاجة ١٤ قدم نوفروست">الطلبات</a>
      </li>
    </ul>

    <h2 id="orders">آخر الطلبات</h2>
    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="orders">
      <table>
        <thead><tr><th scope="col">رقم الطلب</th><th scope="col">العميل</th><th scope="col">المنتج</th><th scope="col">الكمية</th><th scope="col">الحالة</th></tr></thead>
        <tbody>
          <tr><td>٥٠٢٦</td><td>بيت الأجهزة</td><td>غلاية ستانلس</td><td>٦</td><td><span class="state state--wait">بيتجهّز</span></td></tr>
          <tr><td>٥٠٢٥</td><td>محل الهدى</td><td>تلاجة ١٤ قدم</td><td>١</td><td><span class="state state--stop">مستني رصيد</span></td></tr>
          <tr><td>٥٠٢٤</td><td>النور للكهربا</td><td>مروحة عمود</td><td>١٠</td><td><span class="state state--ok">اتشحن</span></td></tr>
          <tr><td>٥٠٢٣</td><td>النور للكهربا</td><td>مكواة بخار</td><td>٣</td><td><span class="state state--ok">اتشحن</span></td></tr>
          <tr><td>٥٠٢٢</td><td>بيت الأجهزة</td><td>خلاط</td><td>٥</td><td><span class="state state--wait">بيتجهّز</span></td></tr>
          <tr><td>٥٠٢١</td><td>محل الهدى</td><td>غسالة أطباق</td><td>٢</td><td><span class="state state--ok">اتشحن</span></td></tr>
        </tbody>
      </table>
    </div>
  </main>
</div>
</body>
</html>
~~~

**هتشوف إيه:**

- على الكمبيوتر: عمود أصفر فيه السنبلة والأقسام، وشريط أسود فوق. جنبهم ٤ أرقام، وخريطة الأرفف جنب رسم المبيعات، والمنتجات، والجدول. الصفحة نفسها مبتتحركش، اللي جوه بس.
- تحت 1024: العمود الأصفر يختفي ويظهر «☰ القايمة». دوس عليه: القايمة تغطي اللوحة، وتختار قسم فتتقفل وتروحله.

**الهيكل:** [[.app]] طوله الشاشة بالظبط ([[100dvh]]، وقبلها [[100vh]])، وفيه صفين: الشريط بطوله، والباقي للـ main. والـ main عليه [[overflow: auto]]، فاللي زيادة بيتسحب جواه. لو خليتها [[min-height]] بدل [[height]] الصفحة كلها بتطول وتتسحب: جرّبتها، وطولها بقى 1432 بدل 800.

**[[minmax(0, 1fr)]] في الصفوف:** يعني «الباقي، ومسموح يصغر عن اللي جواه». هنا الـ [[overflow: auto]] لوحدها كانت كفاية (قست [[1fr]] وطلعت نفس الأرقام)، بس لو حد شالها بكرة الهيكل ميتكسرش.

**القايمة تحت 1024:** الخريطة بتبقى عمود واحد (top و main)، والقايمة [[display: none]]. لما تتفتح بتاخد [[grid-area: main]]: عنصرين في نفس الخانة بيترسموا فوق بعض، و [[z-index: 1]] بيخليها فوق. من غير [[position]] خالص.

**كروت المنتجات بـ subgrid:** كل كارت [[grid-row: span 5]] و [[grid-template-rows: subgrid]]: مبيعملش صفوف لنفسه، بيستخدم ٥ صفوف من الأب. كل كروت السطر على نفس الصفوف، فالصف بياخد طول أطول اسم. شلتها وقست: «فاضل» في كارت المكنسة نزل 9px عن جيرانه، و «الطلبات» 5px.

**الأعمدة على الموبايل:** عمودين ثابتين تحت 640، وفوقها [[auto-fill]]. مع [[auto-fill]] لوحدها على 360 كان هيبقى كارت واحد في السطر ونصه فاضي.

**الرسم:** ٧ أعمدة، والـ CSS بيقرا رقم كل واحد: [[height: calc(var(--h) * 1%)]]. والأرقام الحقيقية مكتوبة تحت، عشان اللي مش شايف الرسم يقراها.

~~~text CHECK.md
# مخزن السنبلة: فحص المقاسات

اللقطات في $__btshots/$__bt: 360.png و 768.png و 1280.png و 1920.png، متصورة من DevTools (Device toolbar بالمقاس بالظبط).
الأرقام من الكونسول بـ $__btgetBoundingClientRect()$__bt و $__btscrollWidth$__bt، بارتفاع 800، بالعربي ($__btdir="rtl"$__bt) والإنجليزي ($__btdir="ltr"$__bt)، ونفس النتيجة.

| الجزء | 360 | 768 | 1280 | 1920 |
|---|---|---|---|---|
| scroll أفقي للصفحة | لأ | لأ | لأ | لأ |
| طول الصفحة (الـ main بس اللي بيتسحب) | 800 | 800 | 800 | 800 |
| القايمة | ورا زرار ☰ | ورا زرار ☰ | 208px على البداية | 208px على البداية |
| كروت الأرقام في الصف | 2 | 4 | 4 | 4 |
| كروت المنتجات في الصف | 2 | 3 | 4 | 7 |
| الأرفف والرسم | تحت بعض | جنب بعض | جنب بعض | جنب بعض |
| «فاضل» و «الطلبات» على خط واحد في كل صف | نعم | نعم | نعم | نعم |
| أطول عمود في الرسم ($__bt--h: 100$__bt) | 165px | 165px | 167px | 200px |

- القايمة مفتوحة على 768: نفس مربع الـ main بالظبط (768 × 748.75 من عند 51.25)، وفوقه.
- غيّرت $__bt--h$__bt لعمود الجمعة من 30 لـ 80 من DevTools على 1280: من 50px لـ 134px.
- axe على الأربع مقاسات، والقايمة مفتوحة: 0 violations.
~~~

~~~text القياس من Chrome (ارتفاع 800، rtl و ltr نفس الأرقام)
العرض  scrollWidth  طول الصفحة  الـ main (اللي جواه / اللي باين)  القايمة                          أرقام  منتجات في الصف
360    360          800         2247 / 749                        مستخبية                          2      2
768    768          800         1610 / 749                        مستخبية                          4      3
1280   1280         800         1388 / 756                        rtl 1072-1280     ltr 0-208      4      4
1920   1920         800         1422 / 756                        rtl 1712-1920     ltr 0-208      4      7

أعمدة الرسم على 1280: 67,109,92,150,117,167,50     الجمعة --h من 30 لـ 80: من 50 لـ 134
القايمة مفتوحة على 768: نفس مربع الـ main (0، 51.25، 768 × 748.75)     axe: 0 violations
~~~

**فخ في التصوير:** لو صوّرت بـ [[chrome --headless=new --window-size=360,800 --screenshot]] الصورة هتطلع غلط. قست [[innerWidth]] جوه الأمر ده: 504 مش 360 (و 768 طلعت 750). الأمر ده بيحدد مقاس الشباك مش الصفحة، والشباك ليه أقل عرض. صوّر من DevTools: ‏Device toolbar بالمقاس، وبعدها ⋮ › Capture screenshot.` },
        { lvl: "كبير",
          dir: "photo-landing",
          t: R`landing page لاستوديو تصوير متخيل`,
          site: 1,
          pic: "photo-landing",
          what: R`«استوديو ضيّ» (متخيل) بيصوّر بنور الشباك، والصور هي اللي بتبيع. الصور والألوان والـ HTML جاهزين، والأماكن كلها عليك في [[css/layout.css]]. من غير أي framework:
• الهيدر: اللوجو في ناحية والروابط في التانية.
• الهيرو: عمودين [[minmax(0, 1fr) minmax(0, 1.08fr)]]، والصورة واصلة لحافة الشاشة. وعلى الموبايل عمود واحد والصورة فوق بـ [[order: -1]].
• «من آخر فيلم»: bento فيه صورة كبيرة وصورة طويلة واتنين صغيرين.
• الباقات: أجزاؤها على خط واحد بـ [[subgrid]].
• الخطوات بـ flex، والفوتر أعمدة بـ auto-fit.
• كل قسم ليه id، والروابط بتروحله.`,
          tree: R`photo-landing/ | فولدر الموقع
  index.html | الهيدر والهيرو والأعمال والباقات والخطوات والفوتر. جاهزة | الصورة في الـ HTML **بعد** الكلام، عشان قارئ الشاشة يبدأ بالعنوان. مكانها في الشكل شغل الـ CSS
  css/ | ملفات الشكل، وهنا ملفين
    theme.css | الألوان والخطوط. جاهز ومتلمسهوش
    layout.css | مكان كل حاجة. انت اللي بتعمله
  images/ | الصور، جاهزة. ولو عندك صور حقيقية حطها بنفس الأسامي
    logo.svg | مربع نصه منوّر
    hero.svg | إبريق وبرتقال ونور شباك، 900×700
    kunafa.svg | صينية كنافة، 800×600
    portrait.svg | بورتريه، 600×800 بالطول
    perfume.svg | برفان على حرير، 800×600
    office.svg | مكتب بالليل، 800×600`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/layout.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>استوديو ضيّ للتصوير</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<header class="header">
  <a class="header__logo" href="#top"><img src="images/logo.svg" alt="" width="32" height="32"> استوديو ضيّ</a>
  <nav aria-label="أقسام الصفحة">
    <ul class="header__links">
      <li><a href="#work">أعمالنا</a></li>
      <li><a href="#pricing">الباقات</a></li>
      <li><a href="#steps">إزاي بنشتغل</a></li>
    </ul>
  </nav>
</header>

<main id="top">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__text">
      <h1 id="hero-title">النور الصح، قبل الكاميرا الصح</h1>
      <p>بنصوّر منتجات ووشوش وأماكن بنور الشباك. في الاستوديو، أو بنيجي لحد عندك.</p>
      <a class="btn" href="#pricing">شوف الباقات</a>
    </div>
    <img class="hero__img" src="images/hero.svg" alt="إبريق فيه فروع خضرا وطبق برتقال، ونور شباك على الحيطة وراهم" width="900" height="700">
  </section>

  <section class="gallery" id="work" aria-labelledby="work-title">
    <h2 id="work-title">من آخر فيلم</h2>
    <ul class="work">
      <li class="work__item work__item--big"><img src="images/kunafa.svg" alt="صينية كنافة من فوق ناقصها حتة" width="800" height="600"><p><b>12A</b> منيو حلواني</p></li>
      <li class="work__item work__item--tall"><img src="images/portrait.svg" alt="بورتريه لواحدة وراها ورق شجر" width="600" height="800"><p><b>13</b> بورتريه</p></li>
      <li class="work__item"><img src="images/perfume.svg" alt="إزازة برفان على حرير أحمر" width="800" height="600"><p><b>14</b> منتجات</p></li>
      <li class="work__item"><img src="images/office.svg" alt="مكتب بالليل والمدينة ورا الشباك" width="800" height="600"><p><b>15A</b> أماكن</p></li>
    </ul>
  </section>

  <section class="pricing" id="pricing" aria-labelledby="pricing-title">
    <h2 id="pricing-title">الباقات</h2>
    <ul class="plans">
      <li class="plan">
        <h3 class="plan__name">لقطة</h3>
        <p class="plan__price">١٬٥٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>ساعة تصوير</li><li>١٠ صور متعدّلة</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة لقطة">احجز</a>
      </li>
      <li class="plan plan--featured">
        <h3 class="plan__name">محل</h3>
        <p class="plan__price">٣٬٥٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>٣ ساعات تصوير</li><li>٤٠ صورة متعدّلة</li><li>خلفيتين بألوان المحل</li><li>مقاسات جاهزة للسوشيال</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة محل">احجز</a>
      </li>
      <li class="plan">
        <h3 class="plan__name">يوم كامل</h3>
        <p class="plan__price">٦٬٠٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>٨ ساعات عندك</li><li>كل الصور متعدّلة</li><li>ألبوم مطبوع</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة يوم كامل">احجز</a>
      </li>
    </ul>
  </section>

  <section class="how" id="steps" aria-labelledby="steps-title">
    <h2 id="steps-title">إزاي بنشتغل</h2>
    <ol class="steps">
      <li><b>١</b><span>مكالمة ربع ساعة نعرف فيها عايز الصور لإيه.</span></li>
      <li><b>٢</b><span>بنبعتلك خطة اللقطات والمعاد.</span></li>
      <li><b>٣</b><span>يوم التصوير، وبتشوف الصور على الشاشة أول بأول.</span></li>
      <li><b>٤</b><span>الصور المتعدّلة عندك في ٥ أيام.</span></li>
    </ol>
  </section>
</main>

<footer class="footer" id="book">
  <div><h2>احجز</h2><p><a href="tel:01000000000" dir="ltr">0100 000 0000</a></p><p>كل يوم من ١٠ لـ ٦ ما عدا الجمعة</p></div>
  <div><h2>الاستوديو</h2><p>الدور الأخير فوق المخبز القديم،</p><p>وفيه شباك ٤ متر على الشرق</p></div>
  <div><h2>قبل ما تيجي</h2><p>النور أحسن حاجة من ٨ لـ ١١ الصبح،</p><p>فالمعاد بدري لو نقدر</p></div>
</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، متلمسهوش: الألوان والخطوط. أماكن كل حاجة (الأعمدة والصفوف والمحاذاة) شغل css/layout.css */
:root { --wall: #125a62; --light: #ffd94a; --black: #0e1112; --paper: #ffffff; --grey: #5b6466; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font: 1.0625rem/1.7 "Segoe UI", system-ui, Tahoma, sans-serif; background: var(--paper); color: var(--black); }
h1, h2, h3, p, ul, ol { margin: 0; padding: 0; }
ul, ol { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
h1, h2 { font-weight: 800; line-height: 1.2; }
h2 { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.75rem); }
a:focus-visible { outline: 3px solid var(--light); outline-offset: 3px; }
.btn { display: inline-block; padding: 0.65rem 1.9rem; background: var(--light); color: var(--black); font-weight: 700; text-decoration: none; }
.btn:hover { background: #ffe88a; }

.header { background: var(--wall); }
.header a { color: #fff; text-decoration: none; }
.header__logo { font-size: 1.25rem; font-weight: 800; }
.header__logo img { display: inline-block; width: 1.75rem; height: 1.75rem; margin-inline-end: 0.35rem; vertical-align: -6px; }
.header__links a:hover { text-decoration: underline; text-underline-offset: 0.4em; }

.hero { background: var(--wall); color: #fff; }
.hero h1 { font-size: clamp(2.5rem, 1.4rem + 4.2vw, 5rem); }
.hero p { margin-block: 1rem 1.5rem; max-width: 28rem; font-size: 1.1875rem; }

.gallery { background: var(--black); color: #fff; }
.work__item p { color: #e8eaea; font-size: 0.9375rem; }
.work__item b { margin-inline-end: 0.5rem; color: var(--light); font: 700 0.9375rem Consolas, monospace; }

.plan { border-top: 6px solid var(--black); }
.plan--featured { border-color: var(--wall); background: #e3f0ef; }
.plan__name { font-size: 1.375rem; }
.plan__price { font-size: 2.5rem; font-weight: 800; line-height: 1.2; }
.plan__price small { font-size: 1rem; font-weight: 400; }
.plan__features li { padding-block: 0.35rem; border-top: 1px solid #a9b5b5; }
.plan a:focus-visible, .how a:focus-visible { outline-color: var(--wall); }

.how { background: var(--light); }
.steps b { font-size: 4.5rem; line-height: 1; }

.footer { background: var(--black); color: #d5dada; }
.footer h2 { font-size: 1.25rem; color: #fff; }
.footer a { color: var(--light); font-weight: 700; }
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">
<path d="M4 4h32v32H4z" fill="#125a62"/>
<path d="M4 36L36 4v32z" fill="#ffd94a"/>
</svg>
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 700" width="900" height="700">
<defs>
<linearGradient id="li" x1="0" y1="0" x2="1" y2="1">
<stop stop-color="#ffe9a6"/>
<stop offset="1" stop-color="#f3bf5a"/>
</linearGradient>
<linearGradient id="tb" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#e39a4b"/>
<stop offset="1" stop-color="#a65a26"/>
</linearGradient>
<linearGradient id="jug" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#ffffff"/>
<stop offset="1" stop-color="#9fb6b4"/>
</linearGradient>
<linearGradient id="bw" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#f3553d"/>
<stop offset="1" stop-color="#8f2318"/>
</linearGradient>
<radialGradient id="or" cx=".35" cy=".3" r=".9">
<stop stop-color="#ffb443"/>
<stop offset="1" stop-color="#d3600f"/>
</radialGradient>
</defs>
<rect width="900" height="700" fill="#125a62"/>
<g fill="url(#li)">
<path d="M150 40l150 44v176l-150-44zM322 90l150 44v176l-150-44zM150 238l150 44v176l-150-44zM322 288l150 44v176l-150-44zM494 141l130 38v176l-130-38zM494 339l130 38v176l-130-38z"/>
</g>
<g fill="#125a62" opacity=".72">
<path d="M560 560Q520 380 400 250M400 250" stroke="#125a62" stroke-width="7" fill="none"/>
<path d="M410 262q26-34 74-30-18 44-74 30z" transform="rotate(-30 410 262)"/>
<path d="M440 300q26-34 74-30-18 44-74 30z" transform="rotate(20 440 300)"/>
<path d="M466 344q26-34 74-30-18 44-74 30z" transform="rotate(-25 466 344)"/>
<path d="M492 388q26-34 74-30-18 44-74 30z" transform="rotate(25 492 388)"/>
<path d="M516 434q26-34 74-30-18 44-74 30z" transform="rotate(-22 516 434)"/>
<path d="M536 482q26-34 74-30-18 44-74 30z" transform="rotate(24 536 482)"/>
<path d="M424 282q26-34 74-30-18 44-74 30z" transform="rotate(150 424 282)"/>
<path d="M454 322q26-34 74-30-18 44-74 30z" transform="rotate(200 454 322)"/>
<path d="M482 368q26-34 74-30-18 44-74 30z" transform="rotate(155 482 368)"/>
<path d="M506 412q26-34 74-30-18 44-74 30z" transform="rotate(205 506 412)"/>
</g>
<path d="M0 540h800v44H0z" fill="url(#tb)"/>
<path d="M0 584h800v14H0z" fill="#7a3d17"/>
<path d="M60 598h38v102H60zM700 598h38v102h-38z" fill="#7a3d17"/>
<path d="M330 540h330l60 18H350z" fill="#6b3413" opacity=".55"/>
<path d="M560 540h180l40 14H590z" fill="#6b3413" opacity=".45"/>
<path d="M232 300q-10-34 6-44h96q30-4 44 14l-22 12q26 60 26 130 0 100-36 128H238q-40-30-40-122 0-60 34-118z" fill="url(#jug)"/>
<path d="M212 330q-74 4-70 78t74 82" fill="none" stroke="#e8efee" stroke-width="20"/>
<path d="M238 270h104" stroke="#8aa3a1" stroke-width="6"/>
<path d="M226 360q-10 70 10 140" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/>
<path d="M300 262q10-120 84-190M316 262q50-80 130-96M306 262q-30-90-96-130" stroke="#0c3b2c" stroke-width="7" fill="none" stroke-linecap="round"/>
<g fill="#1f7a4d">
<path d="M384 72q30-34 86-26-26 48-86 26z" transform="rotate(-50 384 72)" fill="#8fbf4a"/>
<path d="M446 166q30-34 86-26-26 48-86 26z" transform="rotate(-10 446 166)" fill="#2c8f5a"/>
<path d="M210 132q30-34 86-26-26 48-86 26z" transform="rotate(-140 210 132)" fill="#2c8f5a"/>
<path d="M352 130q30-34 86-26-26 48-86 26z" transform="rotate(-90 352 130)" fill="#8fbf4a"/>
<path d="M340 150q30-34 86-26-26 48-86 26z" transform="rotate(10 340 150)" fill="#2c8f5a"/>
<path d="M398 186q30-34 86-26-26 48-86 26z" transform="rotate(-60 398 186)" fill="#2c8f5a"/>
<path d="M250 170q30-34 86-26-26 48-86 26z" transform="rotate(-40 250 170)" fill="#8fbf4a"/>
<path d="M262 190q30-34 86-26-26 48-86 26z" transform="rotate(-170 262 190)" fill="#2c8f5a"/>
<path d="M330 190q30-34 86-26-26 48-86 26z" transform="rotate(-120 330 190)" fill="#2c8f5a"/>
<path d="M420 110q30-34 86-26-26 48-86 26z" transform="rotate(20 420 110)" fill="#8fbf4a"/>
</g>
<circle cx="484" cy="456" r="40" fill="url(#or)"/>
<path d="M464 434q16 -14 36 -8" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round" fill="none"/>
<circle cx="566" cy="458" r="42" fill="url(#or)"/>
<path d="M545 434.9q16.8 -14.7 37.800000000000004 -8.4" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round" fill="none"/>
<circle cx="524" cy="424" r="40" fill="url(#or)"/>
<path d="M504 402q16 -14 36 -8" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round" fill="none"/>
<path d="M424 470h204q-4 58-54 70h-96q-50-12-54-70z" fill="url(#bw)"/>
<path d="M444 486q4 24 24 38" stroke="#ff9a80" stroke-width="8" stroke-linecap="round" fill="none"/>
<circle cx="692" cy="508" r="34" fill="url(#or)"/>
<path d="M675 489.3q13.600000000000001 -11.899999999999999 30.6 -6.800000000000001" stroke="#ffe0a0" stroke-width="7" stroke-linecap="round" fill="none"/>
</svg>
~~~

~~~svg images/kunafa.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<defs>
<linearGradient id="w1" x1="0" y1="0" x2="1" y2="1">
<stop stop-color="#5b3320"/>
<stop offset="1" stop-color="#2d170e"/>
</linearGradient>
<radialGradient id="k1" cx=".35" cy=".3" r=".85">
<stop stop-color="#ffc24d"/>
<stop offset="1" stop-color="#d06a10"/>
</radialGradient>
</defs>
<rect width="800" height="600" fill="url(#w1)"/>
<path d="M0 120h800M0 262h800M0 404h800M0 520h800" stroke="#231009" stroke-width="5"/>
<path d="M430 340L800 520v80H520z" fill="#170a05" opacity=".45"/>
<circle cx="400" cy="300" r="244" fill="#c9ced0"/>
<circle cx="400" cy="300" r="228" fill="#7f878b"/>
<circle cx="400" cy="300" r="212" fill="url(#k1)"/>
<path d="M484 300q13 -16 20 32M342 330q-16 -3 -3 11M291 314q0 11 -31 -29M255 346q11 -14 -13 -8M273 188q14 16 16 -12M463 470q-6 -3 8 30M338 134q18 -9 -18 23M226 295q16 6 12 31M218 353q17 -8 -24 -1M414 437q-5 -18 -21 3M490 412q6 16 25 -3M259 408q1 7 0 -2M307 303q11 -14 -2 -3M514 149q-2 -16 -24 -20M462 152q5 1 33 33M538 399q-14 5 -12 7M361 156q-3 10 22 -19M268 222q-5 -15 -18 -13M450 172q4 10 33 -32M293 195q-2 18 -4 -22M456 177q-20 10 -17 -7M327 328q5 15 32 25M357 356q-1 0 0 -11M367 449q-8 4 -33 -11M494 168q-9 -18 -15 -7M470 441q-16 13 25 11M515 440q4 -11 -18 -14M221 295q-10 -16 23 -15M239 272q-14 20 22 -2M332 219q-9 -12 -30 -27M431 341q-9 -5 24 29M461 355q-10 10 -17 3M303 366q13 -14 4 13M521 263q-13 -7 26 6M319 170q14 5 29 15M467 471q20 2 21 -4M431 413q7 -14 32 15M472 431q-3 -4 -33 -24M427 206q12 -21 26 -16M576 361q19 -21 23 8M575 221q-12 -10 -14 27M521 293q7 2 -33 -33M540 263q16 11 -24 -25M481 183q-5 -1 23 16M513 187q18 18 15 0M270 240q0 -3 -18 3M445 297q13 1 16 -27M372 121q-13 -5 -18 5M273 381q-1 -3 26 -12M550 412q20 9 -16 -23M382 471q-20 8 0 -7M576 348q-8 -19 24 15M505 289q20 -7 -14 -3M286 424q-7 -21 10 23M434 467q13 -9 11 25M345 399q1 -21 -14 0M236 286q-7 -9 -30 -28M296 196q0 0 -24 -2M458 253q6 19 7 -3M483 219q-20 -17 25 13M330 316q-1 12 28 -16M264 399q-12 4 -17 -27M346 369q-2 -6 -8 29M408 471q18 -10 1 19M362 290q-1 9 -2 -25M559 348q18 -19 -16 11M250 189q0 19 -1 9M510 248q15 0 -10 -10M479 455q-18 19 12 32M537 287q5 -2 0 11M296 329q-16 7 -32 -10M275 238q-10 -13 -25 32M216 280q16 -21 13 -16M299 374q-13 6 -26 22M373 356q11 8 -22 1M329 314q20 3 -19 2M412 187q-10 14 -12 -28M454 471q-10 -19 -8 33M575 356q-20 18 -30 5M254 414q10 -13 -8 1M529 411q-10 9 -3 28M318 354q-11 18 0 16M468 321q13 -7 -28 33M568 371q2 -6 -32 -26M498 203q8 -2 -4 31M502 401q-6 3 -18 -23M324 415q-1 0 32 11M542 250q21 12 -19 31M562 313q15 1 -10 -2M356 202q5 -16 16 -4M296 139q3 -8 21 30M324 340q15 14 1 -13M273 298q-2 -10 24 -27M340 247q10 12 -16 7M579 234q-12 10 -32 18M443 416q-5 -2 15 -24M464 344q-3 -20 -7 32M474 156q7 -12 -22 0M272 267q3 -16 8 5M272 357q1 20 -19 12M299 365q-5 17 3 11M274 448q15 13 -13 -9M288 335q-4 -4 20 -27M482 257q11 12 -33 -13M376 198q12 -7 -6 31M551 394q16 5 26 13M300 154q13 -7 32 17M428 418q-12 -7 25 -23M272 357q-4 -4 -8 -27M582 288q7 -13 -30 14M369 257q5 -9 -20 15M463 315q4 -10 -14 33M309 348q0 -11 -19 24M255 376q-8 -7 -9 25M271 255q-9 -3 0 11M285 365q12 -14 -2 19M397 311q16 19 0 -33M328 320q-8 20 -9 1M308 248q-1 8 26 -12M452 485q-2 20 -8 0M234 395q5 -5 23 -15M340 194q-8 -4 20 0M265 344q-7 12 -3 -25M378 181q-19 -9 -24 -7M398 247q-9 -17 -16 24M522 334q0 10 0 4M340 276q10 -7 29 31M546 186q20 -17 11 21M585 355q0 -15 -9 21M568 332q12 -3 -13 -17M274 332q0 -6 -19 -5M569 248q9 15 18 2M373 348q-9 -17 29 2M460 385q-11 8 17 0M447 207q0 -8 15 -2M417 209q10 18 -31 14M348 175q18 6 -7 27M417 475q-2 11 25 -29M501 342q17 18 14 -29M499 232q-21 -4 -3 -21M534 392q-9 -8 -8 -24M227 279q6 -16 -21 -16M391 224q15 7 0 -9M529 348q7 -4 13 -12M566 289q11 7 -24 11M226 298q-14 11 -30 -21M499 275q17 -8 -4 -6M475 214q-20 20 -14 8M325 205q-15 -5 -28 -12M401 122q13 -13 -7 -19" stroke="#ffdf8f" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M484 300q13 -16 20 32M342 330q-16 -3 -3 11M291 314q0 11 -31 -29M255 346q11 -14 -13 -8M273 188q14 16 16 -12M463 470q-6 -3 8 30M338 134q18 -9 -18 23M226 295q16 6 12 31M218 353q17 -8 -24 -1M414 437q-5 -18 -21 3M490 412q6 16 25 -3M259 408q1 7 0 -2M307 303q11 -14 -2 -3M514 149q-2 -16 -24 -20M462 152q5 1 33 33M538 399q-14 5 -12 7M361 156q-3 10 22 -19M268 222q-5 -15 -18 -13M450 172q4 10 33 -32M293 195q-2 18 -4 -22M456 177q-20 10 -17 -7M327 328q5 15 32 25M357 356q-1 0 0 -11M367 449q-8 4 -33 -11M494 168q-9 -18 -15 -7M470 441q-16 13 25 11M515 440q4 -11 -18 -14M221 295q-10 -16 23 -15M239 272q-14 20 22 -2M332 219q-9 -12 -30 -27M431 341q-9 -5 24 29M461 355q-10 10 -17 3M303 366q13 -14 4 13M521 263q-13 -7 26 6M319 170q14 5 29 15M467 471q20 2 21 -4M431 413q7 -14 32 15M472 431q-3 -4 -33 -24M427 206q12 -21 26 -16M576 361q19 -21 23 8M575 221q-12 -10 -14 27M521 293q7 2 -33 -33M540 263q16 11 -24 -25M481 183q-5 -1 23 16M513 187q18 18 15 0M270 240q0 -3 -18 3M445 297q13 1 16 -27M372 121q-13 -5 -18 5M273 381q-1 -3 26 -12M550 412q20 9 -16 -23M382 471q-20 8 0 -7M576 348q-8 -19 24 15M505 289q20 -7 -14 -3M286 424q-7 -21 10 23M434 467q13 -9 11 25M345 399q1 -21 -14 0M236 286q-7 -9 -30 -28M296 196q0 0 -24 -2M458 253q6 19 7 -3M483 219q-20 -17 25 13M330 316q-1 12 28 -16M264 399q-12 4 -17 -27M346 369q-2 -6 -8 29M408 471q18 -10 1 19M362 290q-1 9 -2 -25M559 348q18 -19 -16 11M250 189q0 19 -1 9M510 248q15 0 -10 -10M479 455q-18 19 12 32M537 287q5 -2 0 11M296 329q-16 7 -32 -10M275 238q-10 -13 -25 32M216 280q16 -21 13 -16M299 374q-13 6 -26 22M373 356q11 8 -22 1M329 314q20 3 -19 2M412 187q-10 14 -12 -28M454 471q-10 -19 -8 33M575 356q-20 18 -30 5M254 414q10 -13 -8 1M529 411q-10 9 -3 28M318 354q-11 18 0 16M468 321q13 -7 -28 33M568 371q2 -6 -32 -26M498 203q8 -2 -4 31M502 401q-6 3 -18 -23M324 415q-1 0 32 11M542 250q21 12 -19 31M562 313q15 1 -10 -2M356 202q5 -16 16 -4M296 139q3 -8 21 30M324 340q15 14 1 -13M273 298q-2 -10 24 -27M340 247q10 12 -16 7M579 234q-12 10 -32 18M443 416q-5 -2 15 -24M464 344q-3 -20 -7 32M474 156q7 -12 -22 0M272 267q3 -16 8 5M272 357q1 20 -19 12M299 365q-5 17 3 11M274 448q15 13 -13 -9M288 335q-4 -4 20 -27M482 257q11 12 -33 -13M376 198q12 -7 -6 31M551 394q16 5 26 13M300 154q13 -7 32 17M428 418q-12 -7 25 -23M272 357q-4 -4 -8 -27M582 288q7 -13 -30 14M369 257q5 -9 -20 15M463 315q4 -10 -14 33M309 348q0 -11 -19 24M255 376q-8 -7 -9 25M271 255q-9 -3 0 11M285 365q12 -14 -2 19M397 311q16 19 0 -33M328 320q-8 20 -9 1M308 248q-1 8 26 -12M452 485q-2 20 -8 0M234 395q5 -5 23 -15M340 194q-8 -4 20 0M265 344q-7 12 -3 -25M378 181q-19 -9 -24 -7M398 247q-9 -17 -16 24M522 334q0 10 0 4M340 276q10 -7 29 31M546 186q20 -17 11 21M585 355q0 -15 -9 21M568 332q12 -3 -13 -17M274 332q0 -6 -19 -5M569 248q9 15 18 2M373 348q-9 -17 29 2M460 385q-11 8 17 0M447 207q0 -8 15 -2M417 209q10 18 -31 14M348 175q18 6 -7 27M417 475q-2 11 25 -29M501 342q17 18 14 -29M499 232q-21 -4 -3 -21M534 392q-9 -8 -8 -24M227 279q6 -16 -21 -16M391 224q15 7 0 -9M529 348q7 -4 13 -12M566 289q11 7 -24 11M226 298q-14 11 -30 -21M499 275q17 -8 -4 -6M475 214q-20 20 -14 8M325 205q-15 -5 -28 -12M401 122q13 -13 -7 -19" stroke="#a84f0a" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(5 6)" opacity=".7"/>
<circle cx="384" cy="299" r="5" fill="#9cc455"/>
<circle cx="355" cy="426" r="5" fill="#6f9c33"/>
<circle cx="341" cy="156" r="6" fill="#6f9c33"/>
<circle cx="366" cy="318" r="6" fill="#9cc455"/>
<circle cx="273" cy="352" r="5" fill="#6f9c33"/>
<circle cx="304" cy="393" r="7" fill="#6f9c33"/>
<circle cx="504" cy="397" r="6" fill="#9cc455"/>
<circle cx="476" cy="373" r="6" fill="#6f9c33"/>
<circle cx="454" cy="139" r="5" fill="#6f9c33"/>
<circle cx="421" cy="330" r="7" fill="#9cc455"/>
<circle cx="389" cy="140" r="7" fill="#6f9c33"/>
<circle cx="272" cy="322" r="5" fill="#6f9c33"/>
<circle cx="440" cy="393" r="6" fill="#9cc455"/>
<circle cx="320" cy="167" r="5" fill="#6f9c33"/>
<circle cx="248" cy="315" r="7" fill="#6f9c33"/>
<circle cx="312" cy="197" r="5" fill="#9cc455"/>
<circle cx="321" cy="351" r="6" fill="#6f9c33"/>
<circle cx="467" cy="419" r="7" fill="#6f9c33"/>
<circle cx="333" cy="206" r="5" fill="#9cc455"/>
<circle cx="304" cy="410" r="8" fill="#6f9c33"/>
<circle cx="471" cy="448" r="8" fill="#6f9c33"/>
<circle cx="318" cy="299" r="8" fill="#9cc455"/>
<circle cx="436" cy="240" r="6" fill="#6f9c33"/>
<circle cx="401" cy="156" r="7" fill="#6f9c33"/>
<circle cx="282" cy="293" r="6" fill="#9cc455"/>
<circle cx="281" cy="274" r="8" fill="#6f9c33"/>
<circle cx="265" cy="232" r="5" fill="#6f9c33"/>
<circle cx="465" cy="145" r="8" fill="#9cc455"/>
<circle cx="473" cy="148" r="6" fill="#6f9c33"/>
<circle cx="272" cy="308" r="5" fill="#6f9c33"/>
<circle cx="395" cy="176" r="7" fill="#9cc455"/>
<circle cx="545" cy="296" r="8" fill="#6f9c33"/>
<circle cx="332" cy="378" r="8" fill="#6f9c33"/>
<circle cx="443" cy="408" r="6" fill="#9cc455"/>
<path d="M400 300L612 288A212 212 0 0 1 562 436z" fill="#7f878b"/>
<path d="M400 300L562 436" stroke="#fff3d0" stroke-width="12"/>
<path d="M640 430l120 120" stroke="#d9dde0" stroke-width="20" stroke-linecap="round"/>
<ellipse cx="626" cy="416" rx="40" ry="26" transform="rotate(45 626 416)" fill="#eef1f2"/>
</svg>
~~~

~~~svg images/portrait.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
<defs>
<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
<stop stop-color="#f0c14b"/>
<stop offset="1" stop-color="#d9702b"/>
</linearGradient>
<linearGradient id="sk" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#d89a70"/>
<stop offset="1" stop-color="#9b5836"/>
</linearGradient>
</defs>
<rect width="600" height="800" fill="url(#g1)"/>
<g fill="#1c5b45">
<path d="M40 90q70-90 210-50-70 110-210 50z" transform="rotate(30 40 90)" fill="#2f7d55"/>
<path d="M120 30q70-90 210-50-70 110-210 50z" transform="rotate(80 120 30)" fill="#17503d"/>
<path d="M0 240q70-90 210-50-70 110-210 50z" transform="rotate(10 0 240)" fill="#2f7d55"/>
<path d="M560 60q70-90 210-50-70 110-210 50z" transform="rotate(130 560 60)" fill="#17503d"/>
<path d="M600 220q70-90 210-50-70 110-210 50z" transform="rotate(170 600 220)" fill="#2f7d55"/>
<path d="M520 10q70-90 210-50-70 110-210 50z" transform="rotate(100 520 10)" fill="#17503d"/>
<path d="M30 420q70-90 210-50-70 110-210 50z" transform="rotate(-20 30 420)" fill="#2f7d55"/>
<path d="M590 430q70-90 210-50-70 110-210 50z" transform="rotate(200 590 430)" fill="#17503d"/>
</g>
<path d="M80 800q0-210 150-240h140q150 30 150 240z" fill="#f6efe4"/>
<path d="M300 560h70q150 30 150 240H330z" fill="#cdbfae"/>
<path d="M250 480h100v96q-50 44-100 0z" fill="#8a4c2e"/>
<path d="M196 330q0-130 104-130t104 130q0 170-104 190-104-20-104-190z" fill="url(#sk)"/>
<path d="M176 372q-34-222 124-226 160 0 126 230-22 120 10 190-60-10-66-90 26-60 22-140-90 4-140-60-24 60-46 66-6 90 18 140-6 70-62 84 30-90 14-194z" fill="#241410"/>
<path d="M232 350q18-12 36 0M330 350q18-12 36 0" stroke="#241410" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M300 360l-10 52h16" stroke="#8a4c2e" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M270 448q30 22 62-2" stroke="#a02e2a" stroke-width="10" fill="none" stroke-linecap="round"/>
<circle cx="196" cy="430" r="9" fill="#ffd95c"/>
<circle cx="404" cy="430" r="9" fill="#ffd95c"/>
</svg>
~~~

~~~svg images/perfume.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<defs>
<linearGradient id="c1" x1="0" y1="0" x2="1" y2="1">
<stop stop-color="#c2243f"/>
<stop offset="1" stop-color="#4d0a1b"/>
</linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="0">
<stop stop-color="#ffd98a"/>
<stop offset="1" stop-color="#c9721a"/>
</linearGradient>
</defs>
<rect width="800" height="600" fill="url(#c1)"/>
<g fill="none" stroke-linecap="round">
<path d="M-20 160q220 90 420-10t440 40M-20 330q180 100 380 10t460 60M-20 500q260 80 460-20t380 50" stroke="#6d1024" stroke-width="44"/>
<path d="M-20 130q220 90 420-10t440 40M-20 300q180 100 380 10t460 60M-20 470q260 80 460-20t380 50" stroke="#e5506a" stroke-width="12"/>
</g>
<path d="M470 480l330 60v60H500z" fill="#2c0510" opacity=".55"/>
<path d="M300 216h200q24 0 24 26v232q0 26-26 26H302q-26 0-26-26V242q0-26 24-26z" fill="#fff1cf" opacity=".9"/>
<path d="M296 290h208v180q0 12-12 12H308q-12 0-12-12z" fill="url(#gl)"/>
<path d="M348 176h104v40H348z" fill="#e7c25e"/>
<path d="M336 92h128v84H336z" fill="#1a1012"/>
<path d="M350 104v60" stroke="#6b5055" stroke-width="8" stroke-linecap="round"/>
<path d="M344 330h112v92H344z" fill="#fffaf0"/>
<path d="M400 346v60M372 376h56" stroke="#1a1012" stroke-width="5"/>
<path d="M304 240v220" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/office.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<defs>
<linearGradient id="n1" x1="0" y1="0" x2="0" y2="1">
<stop stop-color="#0a1f3d"/>
<stop offset="1" stop-color="#27507e"/>
</linearGradient>
</defs>
<rect width="800" height="600" fill="#10192b"/>
<path d="M40 40h520v350H40z" fill="url(#n1)"/>
<path d="M40 260h70V160h70v90h60V120h90v150h60v-90h80v110h90v100H40z" fill="#071326"/>
<path d="M54 276h9v13h-9zM54 302h9v13h-9zM94 302h9v13h-9zM124 176h9v13h-9zM124 202h9v13h-9zM124 228h9v13h-9zM124 254h9v13h-9zM124 306h9v13h-9zM124 332h9v13h-9zM124 358h9v13h-9zM144 176h9v13h-9zM144 228h9v13h-9zM144 280h9v13h-9zM164 254h9v13h-9zM164 306h9v13h-9zM164 332h9v13h-9zM164 358h9v13h-9zM194 266h9v13h-9zM194 292h9v13h-9zM194 318h9v13h-9zM214 266h9v13h-9zM214 318h9v13h-9zM254 162h9v13h-9zM254 214h9v13h-9zM254 240h9v13h-9zM254 344h9v13h-9zM274 136h9v13h-9zM274 240h9v13h-9zM274 266h9v13h-9zM274 292h9v13h-9zM294 214h9v13h-9zM294 240h9v13h-9zM294 266h9v13h-9zM314 162h9v13h-9zM314 188h9v13h-9zM314 318h9v13h-9zM344 312h9v13h-9zM344 338h9v13h-9zM364 312h9v13h-9zM364 338h9v13h-9zM364 364h9v13h-9zM404 248h9v13h-9zM404 274h9v13h-9zM404 352h9v13h-9zM424 196h9v13h-9zM424 248h9v13h-9zM424 300h9v13h-9zM444 196h9v13h-9zM444 352h9v13h-9zM504 358h9v13h-9zM524 306h9v13h-9zM524 358h9v13h-9zM544 306h9v13h-9zM544 332h9v13h-9zM544 358h9v13h-9z" fill="#ffd667"/>
<circle cx="486" cy="100" r="30" fill="#fff2c2"/>
<path d="M300 40v350M40 214h520" stroke="#10192b" stroke-width="10"/>
<path d="M620 60h140v14H620zM620 190h140v14H620z" fill="#2c3b57"/>
<path d="M632 100h18v90h-18zM656 112h16v78h-16zM678 94h20v96h-20zM706 120h36v70h-36z" fill="#e2603c"/>
<path d="M632 146h18v44h-18zM706 150h36v40h-36z" fill="#f2b727"/>
<path d="M560 300L760 600H380z" fill="#ffd667" opacity=".28"/>
<path d="M0 470h800v26H0z" fill="#b86f37"/>
<path d="M0 496h800v104H0z" fill="#6f3b1c"/>
<path d="M190 300h230v144H190z" fill="#dfe6ee"/>
<path d="M202 312h206v120H202z" fill="#1c7a78"/>
<path d="M222 340h90M222 362h140M222 384h60" stroke="#bfeee6" stroke-width="8"/>
<path d="M290 444h34v26h-60z" fill="#aab4c0"/>
<path d="M560 470v-90l-40-70" stroke="#f2b727" stroke-width="10" fill="none" stroke-linejoin="round"/>
<path d="M492 286l70 26-34 44-60-26z" fill="#f2b727"/>
<path d="M536 462h50v10h-50z" fill="#f2b727"/>
<path d="M640 412h46v58h-46z" fill="#f6efe4"/>
<path d="M686 424q24 0 20 20t-20 14" fill="none" stroke="#f6efe4" stroke-width="7"/>
<path d="M654 400q-8-14 0-26M672 400q-8-14 0-26" stroke="#8fa0b8" stroke-width="5" fill="none" stroke-linecap="round"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[photo-landing.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[photo-landing]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd photo-landing
ni css/layout.css
code .
~~~

~~~bash
cd photo-landing
touch css/layout.css
code .
~~~

**٣. افتح [[index.html]].** الصور بمقاسها الحقيقي، وكله تحت بعض ولازق في الحافة.

**٤. الحافة الأول:** سطر [[padding-inline: max(1rem, (100% - 76rem) / 2)]] على كل الأقسام. بيدّي 1rem على الموبايل، ويوسّط المحتوى على الشاشات الكبيرة، والخلفية تفضل بعرض الشاشة.

**٥. بعده قسم قسم من فوق لتحت.** لكل قسم اسأل: صف واحد بيلف؟ flex. صفوف وأعمدة مع بعض؟ grid. كروت جنب بعض وأجزاؤها لازم تتساوى؟ subgrid.`,
          done: R`الصفحة كلها flex و grid من غير [[float]] ولا [[position]] للـ layout، وعلى ٤ مقاسات مفيش scroll أفقي، وباقات الأسعار زراريرها على خط واحد على 1280، و axe صفر مشاكل، وترتيب Tab منطقي رغم إن الصورة بتتنقل بـ [[order]] (لأنها مش عنصر بياخد focus).`,
          ext: R`زوّد فلاتر للأعمال بـ [[:has()]] من غير JavaScript، وحركة ظهور للأقسام بتحترم reduced motion، واختبر الصفحة بسكربت درس [[مصفوفة مقاسات]].`,
          sol: R`~~~css css/layout.css
/* نفس الحافة لكل الأقسام: 1rem على الموبايل، والمحتوى أقصاه 76rem في النص */
.header, .gallery, .pricing, .how, .footer { padding-inline: max(1rem, (100% - 76rem) / 2); }
.gallery, .pricing, .how { padding-block: clamp(2.5rem, 6vw, 4.5rem); }
.gallery h2, .pricing h2, .how h2 { margin-bottom: 1.25rem; }

.header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.25rem 1.5rem; padding-block: 0.75rem; }
.header__links { display: flex; flex-wrap: wrap; gap: 0.25rem 1.5rem; }

/* الهيرو. الموبايل: عمود واحد، والصورة فوق في الشكل بس */
.hero { display: grid; align-items: center; }
.hero__img { order: -1; width: 100%; }
.hero__text { padding: 1.5rem 1rem 2.5rem; }

@media (min-width: 48rem) {
  /* الحافة على ناحية الكلام بس، فالصورة توصل لآخر الشاشة */
  .hero { padding-inline-start: max(1rem, (100% - 76rem) / 2); }
  /* minmax(0, …): العمود مسموحله يصغر عن محتواه، فالنسبة تفضل زي ما كتبتها */
  .hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr); }
  .hero__img { order: 0; }
  .hero__text { padding: 1.5rem 0; padding-inline-end: 1rem; }
}

/* الأعمال: bento صغير */
.work { display: grid; gap: 1rem 0.75rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.work__item { display: grid; grid-template-rows: minmax(0, 1fr) auto; gap: 0.35rem; }
.work__item img { width: 100%; height: 100%; object-fit: cover; }
.work__item--big { grid-column: span 2; }
.work__item--tall { grid-row: span 2; }

@media (min-width: 48rem) {
  .work { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .work__item--big { grid-row: span 2; }
}

/* الباقات: كل باقة بتستخدم نفس الـ 4 صفوف من الأب، فالزراير على خط واحد */
.plans { display: grid; gap: 1.5rem 1rem; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); }
.plan {
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  row-gap: 0.75rem;
  padding: 1.25rem;
}
.plan__btn { justify-self: start; align-self: end; }

/* الخطوات: كل خطوة أقلها 13rem، والباقي يتقسم بالتساوي */
.steps { display: flex; flex-wrap: wrap; gap: 1.25rem 2rem; }
.steps li { flex: 1 1 13rem; display: flex; align-items: flex-start; gap: 0.75rem; }

.footer { display: grid; gap: 1.5rem 2rem; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); padding-block: 2.5rem; }
~~~

~~~view 760 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>استوديو ضيّ للتصوير</title>
<link rel="stylesheet" href="css/theme.css">
<link rel="stylesheet" href="css/layout.css">
</head>
<body>
<header class="header">
  <a class="header__logo" href="#top"><img src="images/logo.svg" alt="" width="32" height="32"> استوديو ضيّ</a>
  <nav aria-label="أقسام الصفحة">
    <ul class="header__links">
      <li><a href="#work">أعمالنا</a></li>
      <li><a href="#pricing">الباقات</a></li>
      <li><a href="#steps">إزاي بنشتغل</a></li>
    </ul>
  </nav>
</header>

<main id="top">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__text">
      <h1 id="hero-title">النور الصح، قبل الكاميرا الصح</h1>
      <p>بنصوّر منتجات ووشوش وأماكن بنور الشباك. في الاستوديو، أو بنيجي لحد عندك.</p>
      <a class="btn" href="#pricing">شوف الباقات</a>
    </div>
    <img class="hero__img" src="images/hero.svg" alt="إبريق فيه فروع خضرا وطبق برتقال، ونور شباك على الحيطة وراهم" width="900" height="700">
  </section>

  <section class="gallery" id="work" aria-labelledby="work-title">
    <h2 id="work-title">من آخر فيلم</h2>
    <ul class="work">
      <li class="work__item work__item--big"><img src="images/kunafa.svg" alt="صينية كنافة من فوق ناقصها حتة" width="800" height="600"><p><b>12A</b> منيو حلواني</p></li>
      <li class="work__item work__item--tall"><img src="images/portrait.svg" alt="بورتريه لواحدة وراها ورق شجر" width="600" height="800"><p><b>13</b> بورتريه</p></li>
      <li class="work__item"><img src="images/perfume.svg" alt="إزازة برفان على حرير أحمر" width="800" height="600"><p><b>14</b> منتجات</p></li>
      <li class="work__item"><img src="images/office.svg" alt="مكتب بالليل والمدينة ورا الشباك" width="800" height="600"><p><b>15A</b> أماكن</p></li>
    </ul>
  </section>

  <section class="pricing" id="pricing" aria-labelledby="pricing-title">
    <h2 id="pricing-title">الباقات</h2>
    <ul class="plans">
      <li class="plan">
        <h3 class="plan__name">لقطة</h3>
        <p class="plan__price">١٬٥٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>ساعة تصوير</li><li>١٠ صور متعدّلة</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة لقطة">احجز</a>
      </li>
      <li class="plan plan--featured">
        <h3 class="plan__name">محل</h3>
        <p class="plan__price">٣٬٥٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>٣ ساعات تصوير</li><li>٤٠ صورة متعدّلة</li><li>خلفيتين بألوان المحل</li><li>مقاسات جاهزة للسوشيال</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة محل">احجز</a>
      </li>
      <li class="plan">
        <h3 class="plan__name">يوم كامل</h3>
        <p class="plan__price">٦٬٠٠٠ <small>جنيه</small></p>
        <ul class="plan__features"><li>٨ ساعات عندك</li><li>كل الصور متعدّلة</li><li>ألبوم مطبوع</li></ul>
        <a class="btn plan__btn" href="#book" aria-label="احجز باقة يوم كامل">احجز</a>
      </li>
    </ul>
  </section>

  <section class="how" id="steps" aria-labelledby="steps-title">
    <h2 id="steps-title">إزاي بنشتغل</h2>
    <ol class="steps">
      <li><b>١</b><span>مكالمة ربع ساعة نعرف فيها عايز الصور لإيه.</span></li>
      <li><b>٢</b><span>بنبعتلك خطة اللقطات والمعاد.</span></li>
      <li><b>٣</b><span>يوم التصوير، وبتشوف الصور على الشاشة أول بأول.</span></li>
      <li><b>٤</b><span>الصور المتعدّلة عندك في ٥ أيام.</span></li>
    </ol>
  </section>
</main>

<footer class="footer" id="book">
  <div><h2>احجز</h2><p><a href="tel:01000000000" dir="ltr">0100 000 0000</a></p><p>كل يوم من ١٠ لـ ٦ ما عدا الجمعة</p></div>
  <div><h2>الاستوديو</h2><p>الدور الأخير فوق المخبز القديم،</p><p>وفيه شباك ٤ متر على الشرق</p></div>
  <div><h2>قبل ما تيجي</h2><p>النور أحسن حاجة من ٨ لـ ١١ الصبح،</p><p>فالمعاد بدري لو نقدر</p></div>
</footer>
</body>
</html>
~~~

**هتشوف إيه:**

- الهيرو: حيطة تركواز، والكلام على اليمين، والإبريق ونور الشباك على الشمال لحد آخر الشاشة. على الموبايل الصورة فوق.
- «من آخر فيلم» على أسود: الكنافة كبيرة، وجنبها البورتريه بالطول، وبعدهم صورتين فوق بعض.
- ٣ باقات وزراير «احجز» على خط واحد، و ٤ خطوات على أصفر، والفوتر ٣ أعمدة.

**الهيرو:** [[minmax(0, 1fr)]] مش [[1fr]] لوحدها: ‏[[1fr]] مبتصغرش عن اللي جواها. جرّبت صورة عرضها ثابت 900px مع [[1fr 1.08fr]] على 1280: الأعمدة بقت 348 و 900 بدل 600 و 648.

**الصورة لحد الحافة:** الـ padding على الهيرو من ناحية البداية بس ([[padding-inline-start]])، فالكلام على نفس خط الأقسام والصورة واصلة للآخر. ومنطقية، فمع [[dir="ltr"]] بتتقلب لوحدها.

**[[order: -1]]:** بتطلّع الصورة فوق على الموبايل في الشكل بس. ده آمن هنا لأن الصورة مبتاخدش focus. لو كانت لينك، الـ Tab كان هينط من تحت لفوق.

**الأعمال:** ٤ أعمدة. الكبيرة [[span 2]] في العرض والطول، والطويلة [[grid-row: span 2]]. وكل صورة [[object-fit: cover]]: بتملا خانتها وبتقص الزيادة بدل ما تتمط.

**الباقات:** كل باقة بتستخدم ٤ صفوف من الأب، فالاسم والسعر والمميزات والزرار كل واحد في صف مشترك. من غير [[subgrid]] الزراير طلعت على تلات خطوط: 1674 و 1756 و 1715.

**الغلطة الشايعة:** تميّز باقة بحد أتخن. جرّبت 9px بدل 6px: اسمها نزل 3px عن جيرانها. خلّي الحد نفس التخن وغيّر اللون.

**الخطوات:** [[flex: 1 1 13rem]]: كل خطوة أقلها 13rem، والزيادة تتقسم بالتساوي، ولو مفيش مكان بتلف. **والفوتر:** [[auto-fit]] بـ 16rem، فبينزل من ٣ أعمدة لـ ٢ لـ ١ من غير [[@media]].

~~~text القياس من Chrome
العرض  scrollWidth  أعمدة الهيرو      الصورة                    زراير الباقات             الفوتر   الخطوات
360    360          360              فوق الكلام                كل باقة لوحدها            1        4 سطور
768    768          361.5 / 390.5    من 0 لـ 390 (الشمال)      اتنين جنب بعض وواحدة      2        سطرين
1280   1280         600 / 648        من 0 لـ 648               خط واحد (1755.98 ×3)      3        سطر
1920   1920         753.8 / 814.2    من 0 لـ 814               خط واحد (1885.20 ×3)      3        سطر

حافة اللوجو = حافة عنوان الهيرو = حافة عناوين الأقسام: 344 و 752 و 1248 و 1568
عناصر float أو position غير static: 0
ترتيب Tab على 360: استوديو ضيّ، أعمالنا، الباقات، إزاي بنشتغل، شوف الباقات، احجز ×3، التليفون
axe على الأربع مقاسات: 0 violations
~~~` },
        { lvl: "فكرة",
          dir: "layout-lab",
          t: R`layout lab: اعمل هيكل موقع بتحبه`,
          what: R`اختار موقع بتستخدمه كل يوم، واعمل هيكله بس (صناديق رمادي من غير محتوى حقيقي) بـ flex و grid في ٣ مقاسات، وقرّر في كل جزء: flex ولا grid ولا subgrid، واكتب ليه.`,
          done: R`عندك صفحة فيها الهيكل في ٣ مقاسات، وجدول «الجزء / اخترت إيه / ليه»، ومفيش ولا رقم ارتفاع ثابت على حاجة فيها كلام.`,
          ext: R`زوّد container queries (درس [[container queries]]) لجزء بيتحط في أماكن مختلفة، وقارن بالـ media queries، وحوّل نفس الهيكل لـ Tailwind بعد الوحدة بتاعته.`,
          sol: R`الموقع اللي اخترته: موقع فيديوهات (الشكل العام اللي في أي موقع زيه: هيدر فيه بحث، وأقسام على الجنب، وتصنيفات، وشبكة فيديوهات). ده مثال واحد، وانت اختار موقعك.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هيكل موقع فيديوهات</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="shell">
  <header class="head">
    <span class="box box--logo">لوجو</span>
    <span class="box box--search">بحث</span>
    <span class="box box--avatar" aria-hidden="true"></span>
  </header>

  <nav class="side" aria-label="الأقسام">
    <span class="box box--nav">الرئيسية</span>
    <span class="box box--nav">اشتراكات</span>
    <span class="box box--nav">المكتبة</span>
    <span class="box box--nav">السجل</span>
  </nav>

  <main class="main">
    <h1 class="visually-hidden">الرئيسية</h1>
    <div class="chips" tabindex="0" role="region" aria-label="التصنيفات، بتتسحب بالعرض">
      <span class="box box--chip">الكل</span>
      <span class="box box--chip">طبخ</span>
      <span class="box box--chip">برمجة</span>
      <span class="box box--chip">كورة</span>
      <span class="box box--chip">مزيكا</span>
      <span class="box box--chip">سفر</span>
      <span class="box box--chip">علوم</span>
      <span class="box box--chip">ألعاب</span>
    </div>
    <ul class="videos">
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
    </ul>
  </main>
</div>
</body>
</html>
~~~

~~~css style.css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; background: #f8fafc; color: #334155; }
ul { margin: 0; padding: 0; list-style: none; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* a gray box with a label: the size comes from its padding and text, never a fixed height */
.box { display: block; padding: 0.6rem 0.9rem; border-radius: 0.5rem; background: #cbd5e1; font-size: 0.85rem; }

/* ---------- the page: grid, because it is rows AND columns ---------- */
.shell {
  display: grid;
  min-height: 100vh;
  /* phone: the side becomes a bar at the bottom of the page */
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "head"
    "main"
    "side";
}
.head { grid-area: head; }
.side { grid-area: side; }
.main { grid-area: main; min-width: 0; padding: 1rem; }

/* ---------- the header: flex, because it is one row ---------- */
.head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; background: #fff; border-bottom: 1px solid #e2e8f0; }
.box--search { flex: 1; max-width: 36rem; margin-inline: auto; }   /* takes the free space, centered */
.box--avatar { flex: none; width: 2.25rem; aspect-ratio: 1; padding: 0; border-radius: 50%; }

/* ---------- the side: one line of items, flex ---------- */
.side { display: flex; justify-content: space-around; gap: 0.5rem; padding: 0.5rem; background: #fff; border-top: 1px solid #e2e8f0; }
.box--nav { flex: 1; text-align: center; }

/* ---------- category chips: one row that scrolls inside itself ---------- */
.chips { display: flex; gap: 0.5rem; overflow-x: auto; padding-bottom: 0.5rem; }
.box--chip { flex: none; border-radius: 999px; }
.chips:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }

/* ---------- videos: grid with auto-fill, the count follows the width ---------- */
.videos { display: grid; gap: 1.25rem 1rem; margin-top: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr)); }
/* every card: the thumbnail across, then the avatar beside the text lines */
.video { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr); gap: 0.6rem; }
.video__thumb { grid-column: 1 / -1; aspect-ratio: 16 / 9; border-radius: 0.75rem; background: #cbd5e1; }
.video__avatar { aspect-ratio: 1; border-radius: 50%; background: #cbd5e1; }
.video__lines { display: flex; flex-direction: column; gap: 0.4rem; padding-top: 0.2rem; }
.line { display: block; height: 0.75rem; border-radius: 0.25rem; background: #e2e8f0; }   /* empty: no text, so a height is fine */
.line--short { width: 60%; }

/* ---------- tablet: the side becomes a narrow rail on the start ---------- */
@media (min-width: 40rem) {
  .shell {
    grid-template-columns: 5.5rem minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "head head"
      "side main";
  }
  .side { flex-direction: column; justify-content: flex-start; padding: 0.75rem 0.5rem; border-top: 0; border-inline-end: 1px solid #e2e8f0; }
  .box--nav { flex: none; padding-inline: 0.25rem; font-size: 0.75rem; }
}

/* ---------- desktop: a full sidebar ---------- */
@media (min-width: 70rem) {
  .shell { grid-template-columns: 14rem minmax(0, 1fr); }
  .box--nav { text-align: start; padding-inline: 0.9rem; font-size: 0.85rem; }
}
~~~

~~~text DECISIONS.md
# هيكل موقع فيديوهات: اخترت إيه وليه

| الجزء | اخترت | ليه |
|---|---|---|
| الصفحة كلها | grid بـ $__btgrid-template-areas$__bt | صفوف وأعمدة مع بعض، وعلى كل مقاس بغيّر الخريطة بس (الشريط تحت على الموبايل، وعمود على التابلت والكمبيوتر) من غير ما ألمس الـ HTML |
| الهيدر | flex | صف واحد: لوجو، وبحث بياخد المساحة الفاضية ($__btflex: 1$__bt)، وصورة |
| الأقسام (الجنب) | flex | خط واحد بس، مرة أفقي (موبايل) ومرة رأسي ($__btflex-direction: column$__bt) |
| التصنيفات | flex بـ $__btoverflow-x: auto$__bt | صف واحد بيتسحب جوه نفسه، والصفحة مبتعملش scroll أفقي |
| الفيديوهات | grid بـ $__btauto-fill$__bt و $__btminmax$__bt | عدد الأعمدة بيمشي مع العرض لوحده من غير media query |
| كارت الفيديو | grid عمودين | الصورة على العمودين، وتحتها الصورة الصغيرة جنب السطور |
| subgrid | مش محتاجه هنا | الكروت كلها نفس الشكل وطول السطور ثابت، فمفيش أجزاء محتاجة تتصف بين الكروت |

**قاعدة الارتفاع:** مفيش $__btheight$__bt على أي حاجة فيها كلام. الصور بـ $__btaspect-ratio$__bt، والسطور الرمادي الفاضية بس ليها ارتفاع لأنها مفيهاش كلام.
~~~

~~~view 880 900 الشكل النهائي
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هيكل موقع فيديوهات</title>
<style>
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; background: #f8fafc; color: #334155; }
ul { margin: 0; padding: 0; list-style: none; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* a gray box with a label: the size comes from its padding and text, never a fixed height */
.box { display: block; padding: 0.6rem 0.9rem; border-radius: 0.5rem; background: #cbd5e1; font-size: 0.85rem; }

/* ---------- the page: grid, because it is rows AND columns ---------- */
.shell {
  display: grid;
  min-height: 100vh;
  /* phone: the side becomes a bar at the bottom of the page */
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "head"
    "main"
    "side";
}
.head { grid-area: head; }
.side { grid-area: side; }
.main { grid-area: main; min-width: 0; padding: 1rem; }

/* ---------- the header: flex, because it is one row ---------- */
.head { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; background: #fff; border-bottom: 1px solid #e2e8f0; }
.box--search { flex: 1; max-width: 36rem; margin-inline: auto; }   /* takes the free space, centered */
.box--avatar { flex: none; width: 2.25rem; aspect-ratio: 1; padding: 0; border-radius: 50%; }

/* ---------- the side: one line of items, flex ---------- */
.side { display: flex; justify-content: space-around; gap: 0.5rem; padding: 0.5rem; background: #fff; border-top: 1px solid #e2e8f0; }
.box--nav { flex: 1; text-align: center; }

/* ---------- category chips: one row that scrolls inside itself ---------- */
.chips { display: flex; gap: 0.5rem; overflow-x: auto; padding-bottom: 0.5rem; }
.box--chip { flex: none; border-radius: 999px; }
.chips:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }

/* ---------- videos: grid with auto-fill, the count follows the width ---------- */
.videos { display: grid; gap: 1.25rem 1rem; margin-top: 1rem; grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr)); }
/* every card: the thumbnail across, then the avatar beside the text lines */
.video { display: grid; grid-template-columns: 2.25rem minmax(0, 1fr); gap: 0.6rem; }
.video__thumb { grid-column: 1 / -1; aspect-ratio: 16 / 9; border-radius: 0.75rem; background: #cbd5e1; }
.video__avatar { aspect-ratio: 1; border-radius: 50%; background: #cbd5e1; }
.video__lines { display: flex; flex-direction: column; gap: 0.4rem; padding-top: 0.2rem; }
.line { display: block; height: 0.75rem; border-radius: 0.25rem; background: #e2e8f0; }   /* empty: no text, so a height is fine */
.line--short { width: 60%; }

/* ---------- tablet: the side becomes a narrow rail on the start ---------- */
@media (min-width: 40rem) {
  .shell {
    grid-template-columns: 5.5rem minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "head head"
      "side main";
  }
  .side { flex-direction: column; justify-content: flex-start; padding: 0.75rem 0.5rem; border-top: 0; border-inline-end: 1px solid #e2e8f0; }
  .box--nav { flex: none; padding-inline: 0.25rem; font-size: 0.75rem; }
}

/* ---------- desktop: a full sidebar ---------- */
@media (min-width: 70rem) {
  .shell { grid-template-columns: 14rem minmax(0, 1fr); }
  .box--nav { text-align: start; padding-inline: 0.9rem; font-size: 0.85rem; }
}
</style>
</head>
<body>
<div class="shell">
  <header class="head">
    <span class="box box--logo">لوجو</span>
    <span class="box box--search">بحث</span>
    <span class="box box--avatar" aria-hidden="true"></span>
  </header>

  <nav class="side" aria-label="الأقسام">
    <span class="box box--nav">الرئيسية</span>
    <span class="box box--nav">اشتراكات</span>
    <span class="box box--nav">المكتبة</span>
    <span class="box box--nav">السجل</span>
  </nav>

  <main class="main">
    <h1 class="visually-hidden">الرئيسية</h1>
    <div class="chips" tabindex="0" role="region" aria-label="التصنيفات، بتتسحب بالعرض">
      <span class="box box--chip">الكل</span>
      <span class="box box--chip">طبخ</span>
      <span class="box box--chip">برمجة</span>
      <span class="box box--chip">كورة</span>
      <span class="box box--chip">مزيكا</span>
      <span class="box box--chip">سفر</span>
      <span class="box box--chip">علوم</span>
      <span class="box box--chip">ألعاب</span>
    </div>
    <ul class="videos">
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
      <li class="video"><span class="video__thumb"></span><span class="video__avatar"></span><span class="video__lines"><span class="line"></span><span class="line line--short"></span></span></li>
    </ul>
  </main>
</div>
</body>
</html>
~~~

**هتشوف إيه:** صناديق رمادي بس: هيدر فيه «لوجو» و «بحث» في النص ودايرة، وعلى الجنب ٤ أقسام، وتحت الهيدر سطر تصنيفات بيتسحب، وتحته كروت فيديو (مستطيل الصورة، ودايرة صغيرة، وسطرين). على الموبايل الأقسام بتنزل شريط تحت خالص، وعلى التابلت عمود ضيق، وعلى الكمبيوتر عمود عريض.

**الفكرة من المشروع:** تبص على موقع وتسأل في كل جزء «ده سطر واحد ولا صفوف وأعمدة؟». سطر واحد = flex. صفوف وأعمدة مع بعض = grid. ولو كروت جنب بعض أجزاؤها لازم تتصف = subgrid.

**نفس الـ HTML بـ ٣ أشكال:** الصفحة [[grid-template-areas]]، وكل media query بتغيّر الخريطة بس: على الموبايل [[head main side]] تحت بعض، فالأقسام بقت تحت رغم إنها قبل الـ main في الـ HTML. والأقسام نفسها flex: أفقي على الموبايل، و [[flex-direction: column]] على الأكبر.

**قاعدة الارتفاع:** مفيش [[height]] على أي حاجة فيها كلام، لأن الكلام لو كبر (خط أكبر أو ترجمة أطول) هيطلع برّه. الصور الفاضية بـ [[aspect-ratio]]، والسطور الرمادي الفاضية بس ليها [[height]].

**سطر التصنيفات:** [[overflow-x: auto]] بيخليه يتسحب لوحده من غير ما الصفحة تعمل scroll أفقي. axe قال [[scrollable-region-focusable]] في أول نسخة: صندوق بيتسحب والكيبورد مش عارف يوصله. الحل [[tabindex="0"]] و [[role="region"]] و [[aria-label]]. في الموقع الحقيقي التصنيفات هتبقى أزرار، فالكيبورد هيوصلها لوحده.

~~~text الناتج (Chrome 157)
العرض  الخريطة                         الأقسام                 أعمدة الفيديو  التصنيفات (scrollWidth / clientWidth)
360    "head" "main" "side"            شريط تحت بعرض 345       1              503 / 313 (بتتسحب)
768    "head head" "side main"         عمود 88px               2              633 / 633
1280   "head head" "side main"         عمود 224px              3              1024 / 1024

scrollWidth للصفحة = عرض الشاشة في الـ 3
عناصر فيها كلام وليها height في الـ CSS: ولا واحد (غير .visually-hidden)
axe: 0 violations (كان scrollable-region-focusable قبل tabindex)   الـ validator: مفيش رسايل   CSS validator: No Error Found
~~~` }
      ],
      items: [
        {
          cmd: "flexbox",
          ref: [
            { t: "MDN: align-items", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/align-items" },
            { t: "MDN: justify-content", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/justify-content" },
            { t: "MDN: min-height", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/min-height" },
            { t: "MDN: vh", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types" },
            { t: "MDN: flex-direction", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-direction" },
            { t: "MDN Curriculum: CSS text styling", url: "https://developer.mozilla.org/en-US/curriculum/core/css-text-styling/" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "رص عناصر جنب بعض واتحكم في المسافات",
          desc: R`[[display: flex]] على الأب بيخلي أولاده يترصّوا في صف. [[justify-content]] بيوزّعهم على الاتجاه الأساسي (أفقي)، و [[align-items]] بيظبطهم على الاتجاه التاني (رأسي)، و [[gap]] المسافة بينهم. و [[flex-direction: column]] بيقلب الاتجاه الأساسي لرأسي.

أشهر استخدام: navbar، لوجو في ناحية وروابط في النص وزرار في الناحية التانية.`,
          example: R`<nav class="nav">
  <a class="logo" href="/">متجري</a>
  <ul class="links">
    <li><a href="/products">المنتجات</a></li>
    <li><a href="/about">عننا</a></li>
  </ul>
  <a class="cta" href="/signup">ابدأ</a>
</nav>
<style>
  .nav { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .links { display: flex; gap: 1.5rem; list-style: none; padding: 0; margin: 0; }
  .center { display: flex; align-items: center; justify-content: center; min-height: 50vh; }
</style>`,
          try: R`اعمل الـ nav ده، وغيّر [[justify-content]] لـ [[flex-start]] و [[center]] و [[space-around]]. وبعدين حط [[dir="rtl"]] على html وشوف اللوجو راح يمين لوحده: flex بيمشي مع اتجاه الصفحة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[.row { display: flex; flex-direction: column; justify-content: center; height: 300px; }]] وجواه ٣ مربعات كل واحد 40 × 40. هيتوسّطوا أفقي ولا رأسي؟ والمربع الأول هيبدأ من top كام؟ اكتب توقعك وبعدين قيس بـ [[getBoundingClientRect()]].`, done: R`عرفت إن [[justify-content]] بقى رأسي لأن الاتجاه column: المربعات فوق بعض في نص الارتفاع، و top بتاعهم 90 و 130 و 170 ((300 - 120) ÷ 2 = 90)، وأفقيًا لازقين في بداية السطر (اليمين في rtl) لأن مفيش [[align-items: center]].`, sol: R`~~~live 300 300
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>column</title>
<style>
  body { margin: 0; }
  .row { display: flex; flex-direction: column; justify-content: center; height: 300px; background: #f4f4f5; }
  .row div { width: 40px; height: 40px; background: #0f766e; }
</style>
</head>
<body>
<div class="row"><div></div><div></div><div></div></div>
</body>
</html>
~~~

**الإجابة:** رأسي. [[justify-content]] مش معناها «أفقي»، معناها «على المحور الرئيسي». والمحور الرئيسي بييجي من [[flex-direction]]: في [[row]] أفقي، وفي [[column]] رأسي. فلما غيّرنا الاتجاه، الخاصيتين بدّلوا شغلهم.

**الحساب:** الفاضي = 300 − 120 = 180، والتوسيط بيسيب نصه فوق: 180 ÷ 2 = 90. وبعدين كل مربع 40.

**وأفقيًا:** المحور التاني شغل [[align-items]]. افتراضيها [[stretch]]، لكن المربعات عرضها محدد، فبتفضل عند بداية السطر، يعني يمين في RTL.

**الغلطة الشائعة:** تحفظ «justify أفقي و align رأسي». الجملة دي صح في [[row]] بس.

~~~text الناتج
top المربعات: 90 , 130 , 170
right المربعات: 1280 , 1280 , 1280  (عرض الصفحة 1280، يعني يمين في rtl)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** navbar لـ «مخبز الريحان» (اسم متخيل): لوجو في البداية، و ٤ روابط، وزرارين («اطلب» و «احجز») في النهاية، بـ flex بس. تحت 768 الروابط تستخبى ويظهر زرار ☰ مكانها.`, done: R`على 1280 و 768: كله في سطر واحد، واللوجو لازق في حافة البداية (يمين في rtl) والزرارين في حافة النهاية. على 360: [[document.documentElement.scrollWidth]] = 360 (مفيش scroll أفقي) والـ ☰ باين كله. وشارة [[flex]] في DevTools › Elements بترسم الأولاد.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مخبز الريحان</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .nav { display: flex; align-items: center; gap: 16px; padding: 12px 16px; border-block-end: 1px solid #e4e4e7; }
  .nav__logo { font-weight: 800; color: #14532d; text-decoration: none; }
  .nav__links { display: flex; gap: 16px; list-style: none; margin: 0; padding: 0; }
  .nav__links a { color: inherit; text-decoration: none; white-space: nowrap; }
  .nav__actions { display: flex; gap: 8px; margin-inline-start: auto; }
  .btn { padding: 8px 14px; font: inherit; white-space: nowrap; }
  .nav__toggle { display: none; min-width: 44px; min-height: 44px; font: inherit; }

  @media (max-width: 767px) {
    .nav__links { display: none; }
    .nav__toggle { display: block; }
  }
</style>
</head>
<body>
<header>
  <nav class="nav" aria-label="الرئيسية">
    <a class="nav__logo" href="#home">مخبز الريحان</a>
    <ul class="nav__links">
      <li><a href="#menu">المنيو</a></li>
      <li><a href="#branches">الفروع</a></li>
      <li><a href="#offers">العروض</a></li>
      <li><a href="#contact">تواصل</a></li>
    </ul>
    <div class="nav__actions">
      <button class="btn" type="button">اطلب</button>
      <button class="btn" type="button">احجز</button>
    </div>
    <button class="nav__toggle" type="button" aria-label="افتح القايمة">☰</button>
  </nav>
</header>
<main><h1>عيش طازة كل يوم</h1></main>
</body>
</html>
~~~

**السطر الأهم:** [[margin-inline-start: auto]] على الزرارين. الـ margin التلقائي بياكل كل الفاضي في ناحيته، فبيزق المجموعة لحافة النهاية. ولأنها [[inline-start]] مش [[left]]، بتشتغل في العربي والإنجليزي.

- [[align-items: center]]: كله على نفس الخط، مهما كان ارتفاعه.
- [[white-space: nowrap]]: الكلمات متتكسرش لما المكان يقل.
- [[@media (max-width: 767px)]]: تحت 768 بس. فعلى 768 الروابط لسه ظاهرة.
- [[aria-label="افتح القايمة"]] على ☰: عشان قارئ الشاشة ميقولش اسم الرمز.

**الغلطة الشائعة:** تخفي الروابط بـ [[display: none]] وتنسى إن الزرار لازم يفتح قايمة فعلًا في موقع حقيقي. ده تمرين layout، والفتح نفسه درس تاني.

~~~text الناتج
العرض    اللوجو right   الزرارين left   السطر واحد   الروابط    ☰       scrollWidth
1280     1264           16             أيوه         ظاهرة    مخفي    1280
768      752           16             أيوه         ظاهرة    مخفي    768
360      344           76             أيوه         مخفية    ظاهر    360
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة [[dir="rtl"]] فيها nav عليه [[display: flex; gap: 16px]]، وزرار «احجز» آخر ابن عليه [[margin-left: auto]] عشان «يروح للآخر». على 1280 الزرار لازق في الروابط مش في حافة الشاشة. ليه؟ صلّحه بسطر واحد يشتغل في العربي والإنجليزي.`, done: R`فهمت إن [[margin-left: auto]] بياكل الفاضي **شمال** الزرار فبيزقه يمين ناحية الروابط (في المعمل الزرار كان من 973.84 لـ 1003.23 والروابط بتبدأ عند 1019.23). بعد [[margin-inline-start: auto]] الزرار راح لحافة النهاية (left = 16 مع padding 16)، ولو قلبت الصفحة [[dir="ltr"]] بيروح يمين من غير أي تعديل.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحجز</title>
<style>
  body { margin: 0; font-family: system-ui; }
  nav { display: flex; gap: 16px; padding: 16px; align-items: center; }
  .book { margin-inline-start: auto; }
</style>
</head>
<body>
<header>
<nav aria-label="الرئيسية">
  <a href="#a">الرئيسية</a>
  <a href="#b">المنيو</a>
  <a href="#c">الفروع</a>
  <a class="book" href="#d">احجز</a>
</nav>
</header>
<main><h1>المطعم</h1></main>
</body>
</html>
~~~

**السبب:** في RTL العناصر بتبدأ من اليمين، فالزرار آخر واحد ناحية الشمال. و [[margin-left: auto]] بياكل الفاضي **على شماله**، يعني بيزقه يمين، ناحية الروابط. فهو واقف مكانه أصلًا.

**التصليح:** [[margin-inline-start: auto]] معناها «الفاضي في ناحية بداية الزرار». والبداية في RTL يمين، فالزرار بينزق شمال لآخر الصف. وفي LTR البداية شمال، فبينزق يمين. نفس السطر للغتين.

**الغلطة الشائعة:** تحل بـ [[margin-right: auto]] لأنها «اشتغلت». هتبوظ في أول نسخة إنجليزي.

~~~text الناتج
                          left الزرار    right الزرار
margin-left: auto         1057.02         1086.41      (لازق في الروابط، آخرها 1102.41)
margin-inline-start، rtl  16         45.39      (حافة النهاية)
margin-inline-start، ltr  1234.61         1264      (حافة النهاية التانية)
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قايمة ٥ عناصر عرض كل واحد 100px في flex عليه [[flex-wrap: wrap]] على شاشة 360. نسخة بـ [[li + li { margin-inline-start: 24px }]]، ونسخة بـ [[gap: 0 24px]]. قيس مكان أول عنصر في السطر التاني في الاتنين.`, done: R`في نسخة الـ margin، العنصر الرابع (أول السطر التاني) right بتاعه 336 بدل 360: داخل 24px عن الحافة لأن الـ margin لسه عليه. في نسخة الـ gap لازق في الحافة (360)، لأن gap بيتحط بين العناصر بس.`, sol: R`~~~live 120 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>gap</title>
<style>
  body { margin: 0; }
  ul { display: flex; flex-wrap: wrap; list-style: none; margin: 0 0 16px; padding: 0; }
  li { width: 100px; height: 40px; background: #bfdbfe; }
  .a li + li { margin-inline-start: 24px; }
  .b { gap: 0 24px; }
</style>
</head>
<body>
<ul class="a"><li>١</li><li>٢</li><li>٣</li><li>٤</li><li>٥</li></ul>
<ul class="b"><li>١</li><li>٢</li><li>٣</li><li>٤</li><li>٥</li></ul>
</body>
</html>
~~~

**الفرق:** [[li + li]] معناها «كل li قبله li»، فده بيتطبق على الرابع برضه، رغم إنه نزل سطر جديد. الـ CSS مبيعرفش مين نزل، فالرابع بيفضل عليه margin من اليمين.

أما [[gap]] فبيتحط **بين** العناصر المتجاورة في السطر بس. وأول عنصر في كل سطر بيفضل لازق في الحافة.

**[[gap: 0 24px]]:** الأول بين الصفوف، والتاني بين الأعمدة.

**الغلطة الشائعة:** تعالجها بـ margin سالب على الأب، زي الأنظمة القديمة. مبقاش فيه داعي.

~~~text الناتج
العنصر الرابع (أول السطر التاني)، على 360:
بالـ margin:  right = 336  (داخل عن الحافة 24px)
بالـ gap:     right = 360  (لازق في الحافة)
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** وشوش زهر الطاولة (من ١ لـ ٦ نقط) بـ flex بس: كل وش مربع 96 × 96، والنقط بتترتّب بـ [[justify-content]] و [[align-items]] و [[align-self]] و [[flex-direction: column]]. ممنوع [[position]] وممنوع grid.`, done: R`الستة وشوش شكلهم صح، وكل وش فيه خاصية flex واحدة على الأقل مختلفة عن اللي قبله، و grep على الـ CSS مفيهوش [[position]] ولا [[grid]]. والستة جوه صف عليه [[flex-wrap: wrap]] فبيبقوا ٣ × ٢ على 360.`, sol: R`~~~live 200 310
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الزهر</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 16px; font-family: system-ui; }
  .dice { display: flex; flex-wrap: wrap; gap: 16px; }
  .face {
    display: flex;
    width: 96px;
    height: 96px;
    padding: 12px;
    background: #fafaf9;
    border: 2px solid #44403c;
    border-radius: 12px;
  }
  .dot { display: block; width: 20px; height: 20px; border-radius: 50%; background: #1c1917; }
  .col { display: flex; flex-direction: column; justify-content: space-between; }

  .one { justify-content: center; align-items: center; }
  .two, .three { justify-content: space-between; }
  .two .dot:last-child, .three .dot:last-child { align-self: flex-end; }
  .three .dot:nth-child(2) { align-self: center; }
  .four, .six { justify-content: space-between; }
  .five { justify-content: space-between; }
  .five .col:nth-child(2) { justify-content: center; }
</style>
</head>
<body>
<main>
<h1>وشوش الزهر</h1>
<div class="dice">
  <div class="face one" role="img" aria-label="وش ١"><span class="dot"></span></div>
  <div class="face two" role="img" aria-label="وش ٢"><span class="dot"></span><span class="dot"></span></div>
  <div class="face three" role="img" aria-label="وش ٣"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>
  <div class="face four" role="img" aria-label="وش ٤">
    <span class="col"><span class="dot"></span><span class="dot"></span></span>
    <span class="col"><span class="dot"></span><span class="dot"></span></span>
  </div>
  <div class="face five" role="img" aria-label="وش ٥">
    <span class="col"><span class="dot"></span><span class="dot"></span></span>
    <span class="col"><span class="dot"></span></span>
    <span class="col"><span class="dot"></span><span class="dot"></span></span>
  </div>
  <div class="face six" role="img" aria-label="وش ٦">
    <span class="col"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>
    <span class="col"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>
  </div>
</div>
</main>
</body>
</html>
~~~

**كل وش بفكرة:**

- ١: توسيط في المحورين.
- ٢: [[space-between]] يودّي النقطتين للحافتين، و [[align-self: flex-end]] ينزّل التانية.
- ٣: نفس ٢، والوسطى [[align-self: center]].
- ٤ و ٦: عمودين، كل عمود flex رأسي بـ [[space-between]].
- ٥: ٣ أعمدة، والوسطاني [[justify-content: center]].

**الفكرة العامة:** لما شكل يبقى صعب بمستوى واحد، قسّمه لأعمدة، وكل عمود flex جوه flex. ده nesting مش حيلة.

**الغلطة الشائعة:** تستخدم [[margin]] بأرقام لتحريك النقط. أول ما مقاس الوش يتغيّر الشكل يبوظ. هنا لو غيّرت [[.face]] لـ 120 الشكل هيفضل صح.

~~~text الناتج
عدد النقط في كل وش: 1 , 2 , 3 , 4 , 5 , 6
مكان نقطة وش ١ من مركز الوش: 0 , 0
وش ٣: قطر من (62, 14) لـ (14, 62)
grep "position" و "grid" في الـ CSS: 0 نتيجة
على 360: الصفوف 3 × 3، و scrollWidth = 360
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** شاشة شات: رسايلك ناحية النهاية ورسايل التاني ناحية البداية، وكل فقاعة [[max-width: 75%]]، بـ [[align-self]] أو [[margin-inline-start: auto]] من غير [[left]] و [[right]].`, done: R`لما تغيّر [[dir]] على الـ html من rtl لـ ltr، الرسايل بتبدّل ناحيتها لوحدها من غير ولا سطر CSS زيادة، وعلى 360 مفيش فقاعة أعرض من 270 (75% من 360) وفقاعة فيها كلمة طويلة بتلف ومبتعملش scroll أفقي.`, sol: R`~~~live 380 400
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشات</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .chat { display: flex; flex-direction: column; gap: 8px; padding: 12px; }
  .msg {
    max-width: 75%;
    padding: 8px 12px;
    border-radius: 12px;
    background: #e4e4e7;
    align-self: flex-start;
    overflow-wrap: anywhere;
  }
  .msg--me { align-self: flex-end; background: #0f766e; color: #fff; }
</style>
</head>
<body>
<main>
<h1>الرسايل</h1>
<section class="chat" aria-label="المحادثة">
  <p class="msg">أهلًا، الطلب وصل؟</p>
  <p class="msg msg--me">أيوه وصل، شكرًا جدًا</p>
  <p class="msg">ده الكود: ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJKLMNOPQRSTUVWXYZABCDEFGHIJ</p>
</section>
</main>
</body>
</html>
~~~

**ليه مفيش سطر لكل لغة:** [[flex-start]] و [[flex-end]] مرتبطين باتجاه السطر، مش بيمين وشمال. فلما تقلب [[dir]]، المحور كله بيتقلب، والرسايل بتبدّل ناحيتها.

- [[flex-direction: column]]: الرسايل تحت بعض. فـ [[align-self]] بقى أفقي.
- [[max-width: 75%]] نسبة من عرض الأب، مش الشاشة. عشان كده الرقم هنا أقل من 270.
- [[overflow-wrap: anywhere]]: الكلمة الطويلة تتكسر، وتتحسب كمان في الحد الأدنى لعرض العنصر.

**الغلطة الشائعة:** تستخدم [[float: left]] أو [[position]] أو [[margin-left]]. كلها بتحتاج سطر تاني للعربي.

~~~text الناتج
                   أول رسالة (التاني)       رسالتي
rtl: x بداية       202                   12
ltr: x بداية       12                   195

أعرض فقاعة على 360: 252px
overflow على 360: 0px   axe: 0 violations
~~~` },
          ],
          deep: {
            why: "قبل flex، توسيط حاجة رأسيًا أو عمل navbar كان floats و hacks. flex بيحل كل مشاكل «رص حاجات في خط واحد وتوزيع المسافة بينها»، ودا أغلب أي layout.",
            how: R`flex ليه محورين: الـ main axis (اتجاه [[flex-direction]]، والافتراضي row) والـ cross axis (العمودي عليه). [[justify-content]] دايمًا على الـ main، و [[align-items]] دايمًا على الـ cross. لما تقلب لـ column، justify بقى رأسي و align بقى أفقي، ودي أكتر حاجة بتلخبط.

[[row]] مش معناها «من الشمال لليمين»: معناها «في اتجاه الكتابة». في صفحة [[dir="rtl"]] الـ row بيبدأ من اليمين، و [[flex-start]] يمين. عشان كده flex بيشتغل في العربي من غير ولا تعديل.

[[align-items]] الافتراضي [[stretch]]: كل الأولاد بياخدوا ارتفاع أطول واحد فيهم. عشان كده كروت جنب بعض بتطلع بنفس الطول لوحدها. لو مش عايز كده حط [[align-items: start]] أو [[center]].

[[gap]] بيحط مسافة بين العناصر بس (مش قبل الأول ولا بعد الآخر)، وأنضف من margin على كل عنصر. و [[flex-wrap: wrap]] بيخلي العناصر تنزل سطر جديد لو المكان مكفاش.`,
            when: "أي حاجة في اتجاه واحد: navbar، وزراير جنب بعض، وأيقونة جنب كلام، وكارت محتواه فوق بعض، والتوسيط.",
            mistakes: R`تفتكر [[justify-content: center]] بيوسّط أفقي في column: لأ، ده بقى رأسي، والأفقي بقى [[align-items]]. [[margin-left: auto]] عشان تزق عنصر للآخر، وفي العربي بيروح الناحية الغلط: استخدم [[margin-inline-start: auto]] ([[ms-auto]] في Tailwind). و [[space-between]] مع عنصرين بس وتستغرب ليه مفيش حاجة في النص.`
          },
          teach: R`## flex بيرص أولاد العنصر في خط واحد

[[display: flex]] بيتكتب على **الأب**، والتأثير بيبان على **أولاده المباشرين**. حطينا المثال في صفحة عرضها 1200 (من غير margin على الـ body) وقسنا مكان كل عنصر بـ [[getBoundingClientRect()]]، ودي دالة بترجع مكان العنصر على الشاشة: [[left]] (بُعده عن الشمال) و [[width]] (عرضه).

---

## ١. الـ HTML

~~~text index.html
<nav class="nav">
  <a class="logo" href="/">متجري</a>
  <ul class="links">
    <li><a href="/products">المنتجات</a></li>
    <li><a href="/about">عننا</a></li>
  </ul>
  <a class="cta" href="/signup">ابدأ</a>
</nav>
~~~

- [[<nav>]] عنصر معناه «قايمة تنقّل». ليه ٣ أولاد مباشرين بس: اللوجو، والـ [[<ul>]]، وزرار «ابدأ». الـ [[<li>]] أولاد الـ ul مش أولاد الـ nav.
- [[<ul>]] = unordered list (قايمة نقط)، و [[<li>]] = list item.

## ٢. [[.nav { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }]]

- [[display: flex]]: الأولاد التلاتة يترصّوا جنب بعض في صف (الاتجاه الافتراضي [[row]]).
- [[justify-content]]: توزيع الأولاد على **اتجاه الصف** (أفقي هنا). [[space-between]] = الأول في البداية، والأخير في النهاية، والفاضي يتقسم بينهم.
- [[align-items: center]]: توسيط على **الاتجاه التاني** (رأسي).
- [[gap: 1rem]]: مسافة 16px بين كل ابن واللي بعده.

~~~text الناتج (ltr، عرض 1200)
logo   left: 0        width: 36.72
links  left: 566.28   width: 88.22
cta    left: 1184.06  width: 15.94
~~~

اللوجو لازق في الشمال، و «ابدأ» آخره عند 1184.06 + 15.94 = 1200 بالظبط، والروابط في النص.

## ٣. [[.links { display: flex; gap: 1.5rem; list-style: none; padding: 0; margin: 0; }]]

flex جوه flex: الـ ul نفسه ابن في الـ nav، وفي نفس الوقت أب لـ li بيرصّهم جنب بعض بمسافة 24px. و [[list-style: none]] بيشيل النقط، و [[padding: 0]] و [[margin: 0]] بيشيلوا المسافات اللي المتصفح بيحطها للقوايم من نفسه.

## ٤. [[.center { display: flex; align-items: center; justify-content: center; min-height: 50vh; }]]

التوسيط في الاتجاهين. حطينا جواه كلمة: الـ div ارتفاعه 400 (نص شاشة 800)، والكلمة اتحطت عند top = 209 و left = 577، يعني في النص بالظبط.

---

## التجربة: غيّر [[justify-content]]

نفس الـ nav بأربع قيم، والأرقام هي [[left]] لكل ابن:

| القيمة | logo | links | cta | المعنى |
|---|---|---|---|---|
| [[space-between]] | 0 | 566.28 | 1184.06 | الفاضي بينهم |
| [[flex-start]] | 0 | 52.72 | 156.94 | لازقين في البداية والمسافة الـ gap بس |
| [[center]] | 513.56 | 566.28 | 670.5 | متجمّعين في النص |
| [[space-around]] | 171.19 | 566.28 | 1012.88 | كل واحد حواليه مسافة متساوية |

في [[flex-start]]: الروابط عند 36.72 + 16 = 52.72، يعني عرض اللوجو + الـ gap. وفي [[space-around]] الفاضي = 1200 - العروض - الـ gap = 1027.12، والطرف خد نص نصيب العنصر: 1027.12 ÷ 3 ÷ 2 = 171.19.

## ومع [[dir="rtl"]]

| القيمة | logo | cta |
|---|---|---|
| [[space-between]] | 1163.28 (أقصى اليمين) | 0 (أقصى الشمال) |
| [[flex-start]] | 1163.28 | 1027.13 |

نفس الـ CSS، بس [[flex-start]] بقت يمين: [[start]] معناها «بداية السطر»، وبداية السطر في العربي يمين.

## الخلاصة

| الخاصية | على مين | بتعمل إيه |
|---|---|---|
| [[display: flex]] | الأب | الأولاد في صف |
| [[justify-content]] | الأب | توزيع على اتجاه الصف |
| [[align-items]] | الأب | ترتيب على الاتجاه التاني |
| [[gap]] | الأب | مسافة بين الأولاد بس |
| [[flex-direction: column]] | الأب | الصف يبقى عمود والاتجاهين يتبدلوا |

- flex بيأثر على الأولاد المباشرين بس، و [[start]] و [[end]] بيتقلبوا مع اتجاه الصفحة لوحدهم.`,
          lines: [
            R`بداية الـ navbar: عنصر [[<nav>]] معناه «قايمة تنقّل»، وهو الأب اللي هنكتب عليه [[display: flex]].`,
            R`اللوجو لينك للرئيسية، وده أول ابن مباشر للـ nav فهيقعد في أول السطر.`,
            R`الروابط في قايمة [[<ul>]] (semantic)، والقايمة كلها بتتحسب ابن واحد بس من ولاد الـ nav.`,
            R`أول لينك جوه [[<li>]]: ده ابن الـ ul مش ابن الـ nav، فـ flex بتاع الـ nav مش بيلمسه.`,
            R`تاني لينك، وهيترص جنب الأول لأن الـ ul نفسه عليه flex في السطر التاني من الـ CSS.`,
            R`قفلة القايمة: كده الـ nav ليه تلات أولاد مباشرين بس (لوجو وقايمة وزرار).`,
            R`زرار «ابدأ»: الابن التالت والأخير، و [[space-between]] هيزقه لآخر السطر.`,
            R`قفلة الـ nav، وبعدها الـ CSS اللي بيرتّب الأولاد.`,
            R`CSS جوه الصفحة نفسها عشان التجربة تبقى ملف واحد، وفي مشروع حقيقي بيبقى في ملف لوحده.`,
            "الـ nav: الأولاد في صف ومتوسّطين رأسي، والمساحة الفاضية بينهم (اللوجو في ناحية والزرار في الناحية التانية).",
            "الروابط نفسها flex تاني جوه الأول، وشيلنا شكل القايمة الافتراضي.",
            "أشهر 3 خصائص: أي حاجة في النص أفقي ورأسي.",
            R`قفلة الـ [[<style>]]، وكده المثال خلص.`
          ],
          sol: R`على شاشة عرضها 1200 (ltr): [[space-between]] اللوجو لازق في أقصى الشمال، و «ابدأ» في أقصى اليمين، واللينكات في النص. [[flex-start]]: التلاتة لازقين في بعض ناحية الشمال والمسافة بينهم الـ [[gap]] بس (16px). [[center]]: التلاتة متجمّعين في نص الشاشة. [[space-around]]: كل عنصر حواليه مسافة متساوية، فالطرفين بعاد عن الحافة بنص المسافة اللي بين العناصر.

بعد [[dir="rtl"]] على html ومع [[space-between]]: اللوجو بقى على أقصى اليمين و «ابدأ» على أقصى الشمال، ومن غير ما تغيّر ولا سطر CSS. ده لأن [[flex-start]] معناها «بداية السطر» مش «الشمال»، وبداية السطر في العربي يمين.

لو اللوجو فضل على الشمال في rtl، غالبًا عندك [[flex-direction: row-reverse]] أو [[margin-left: auto]] مكتوب صريح، أو حطيت [[dir]] على عنصر تاني مش على الـ html أو الـ nav أو أب ليها.`
        },
        {
          cmd: "flex: 1",
          ref: [
            { t: "MDN: flex", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex" },
            { t: "MDN: flex-wrap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-wrap" },
            { t: "MDN: flex-basis", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-basis" },
            { t: "MDN: flex-grow", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-grow" },
            { t: "MDN: flex-shrink", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/flex-shrink" },
          ],
          title: "مين ياخد المساحة الفاضية ومين يتزنق",
          desc: R`كل ابن في flex ليه 3 قيم: [[flex-grow]] (ياخد من المساحة الفاضية ولا لأ)، و [[flex-shrink]] (يصغر لو المكان مش كفاية ولا لأ)، و [[flex-basis]] (حجمه قبل التوزيع). [[flex: 1]] اختصار لـ [[1 1 0%]]: كبّر وصغّر وابدأ من صفر، فكل اللي عليهم flex: 1 بياخدوا نفس المساحة.

وأشهر bug: كلام طويل جوه عنصر flex مش راضي يصغر وبيطلع برا. الحل [[min-width: 0]].`,
          example: R`<div class="row">
  <img class="avatar" src="/u.jpg" alt="" width="48" height="48">
  <div class="info">
    <p class="name">اسم طويل جدا جدا ممكن يكسر الشكل لو ملوش حدود</p>
  </div>
  <button>متابعة</button>
</div>
<style>
  .row { display: flex; align-items: center; gap: 12px; }
  .avatar { flex: none; border-radius: 50%; }
  .info { flex: 1; min-width: 0; }
  .name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cards { display: flex; flex-wrap: wrap; gap: 1rem; }
  .cards > * { flex: 1 1 250px; }
</style>`,
          try: R`امسح [[min-width: 0]] وشوف الاسم بيزق الزرار برا الشاشة على الموبايل. رجّعه وشوف الـ «...» ظهرت. وبعدين غيّر عرض الشاشة وشوف الكروت بتنزل سطر.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** أب عرضه 600 فيه ٣ عناصر فاضيين: [[flex: 1]] و [[flex: 2]] و [[flex: 1]]. وأب تاني فيه عنصرين عليهم [[flex-grow: 1]] بس، واحد فيه حرف وواحد فيه جملة طويلة. العروض هتبقى كام؟`, done: R`الأول 150 و 300 و 150 بالظبط. التاني مش متساوي (في المعمل 220.42 و 379.58) لأن الـ basis فضل [[auto]] = حجم المحتوى، والفاضي بس هو اللي اتقسم بالنص. ولما تغيّرهم لـ [[flex: 1]] بيبقوا 300 و 300.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>flex</title>
<style>
  .box { display: flex; width: 600px; margin-block-end: 8px; }
  .box > div { background: #bfdbfe; }
  .a > div:nth-child(2) { flex: 2; }
  .a > div:not(:nth-child(2)) { flex: 1; }
  .b > div { flex-grow: 1; }
</style>
</head>
<body>
<div class="box a"><div></div><div></div><div></div></div>
<div class="box b"><div>أ</div><div>جملة طويلة بتاخد مكان أكتر من الحرف</div></div>
</body>
</html>
~~~

**الفرق بين** [[flex: 1]] **و** [[flex-grow: 1]]**:**

| الكتابة | basis | معناها |
|---|---|---|
| [[flex: 1]] | 0 | قسّم **كل** المساحة بالنسبة |
| [[flex-grow: 1]] لوحده | auto | خد حجم محتواك، وقسّم **الفاضي** بس |

في الأب الأول: الكل بيبدأ من صفر، و 600 ÷ 4 = 150 لكل حصة، فـ 150 و 300 و 150.

في الأب التاني: كل عنصر بيبدأ من حجم كلامه، والفاضي بيتقسم بالنص. فالفرق بينهم هو فرق الكلام نفسه.

**الغلطة الشائعة:** تفتكر إن [[flex-grow: 1]] معناها «متساويين». لو عايز أعمدة متساوية مهما كان المحتوى، [[flex: 1]].

~~~text الناتج
flex: 1 و 2 و 1:    150 و 300 و 150
flex-grow: 1 بس:    202.06 و 397.94
بعد flex: 1:        300 و 300
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** أب 1000 و [[gap: 20px]]، فيه ٣ أولاد: [[flex: 1 1 200px]] و [[flex: 2 1 300px]] و [[flex: 1 1 100px]]. احسب العروض بالورقة والقلم، وبعدين نفس الأولاد في أب عرضه 400. وبعدين قيس.`, done: R`على 1000: الفاضي 1000 - 600 - 40 = 360، بيتقسم 1 : 2 : 1، فالعروض 290 و 480 و 190. على 400: الناقص 240 بيتشال بنسبة basis × shrink (200 : 300 : 100)، فالعروض 120 و 180 و 60. والأرقام دي طلعت بالظبط في Chrome (لو الأولاد عليهم [[min-width: 0]]).`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحساب</title>
<style>
  .box { display: flex; gap: 20px; }
  .box > div { min-width: 0; background: #bfdbfe; height: 40px; }
  .x { flex: 1 1 200px; }
  .y { flex: 2 1 300px; }
  .z { flex: 1 1 100px; }
</style>
</head>
<body>
<div class="box" style="width: 1000px"><div class="x"></div><div class="y"></div><div class="z"></div></div>
<div class="box" style="width: 400px; margin-block-start: 8px"><div class="x"></div><div class="y"></div><div class="z"></div></div>
</body>
</html>
~~~

**على 1000 (فيه فاضي، فـ grow هو اللي بيشتغل):**

| الخطوة | الحساب |
|---|---|
| الـ basis والـ gaps | 200 + 300 + 100 + 40 = 640 |
| الفاضي | 1000 − 640 = 360 |
| الحصة (1 + 2 + 1 = 4) | 360 ÷ 4 = 90 |
| العروض | 200+90 = 290 ، 300+180 = 480 ، 100+90 = 190 |

**على 400 (مفيش مكان، فـ shrink هو اللي بيشتغل):**

| الخطوة | الحساب |
|---|---|
| الناقص | 640 − 400 = 240 |
| النسبة basis × shrink | 200 : 300 : 100 = 2 : 3 : 1 |
| المتشال | 80 و 120 و 40 |
| العروض | 120 و 180 و 60 |

**الفرق المهم:** الـ grow بيتوزّع بالأرقام بس، أما الـ shrink فبيتضرب في الـ basis. فالعنصر الكبير بيتنازل أكتر.

**الغلطة الشائعة:** تنسى الـ [[gap]] في الحساب. وكمان تنسى [[min-width: 0]]: عناصر flex مبتصغرش عن محتواها من غيره.

~~~text الناتج
أب 1000: 290 و 480 و 190
أب 400:  120 و 180 و 60
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** لستة أعضاء: دايرة [[<div class="avatar">]] عليها [[width: 40px; height: 40px; border-radius: 50%; overflow: hidden]] وجواها الصورة، جنب اسم طويل وزرار، والدايرة بتبقى بيضاوي على الموبايل. لاقي السبب وصلّحه، وصلّح كمان الاسم اللي بيزق الزرار برا.`, done: R`على 320 [[getComputedStyle(avatar).width]] = 40px والدايرة مدورة (الحل [[flex: none]] أو [[flex-shrink: 0]])، والاسم مقصوص بـ «…» (الحل [[min-width: 0]] على الـ div بتاعه)، و [[scrollWidth]] = 320.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأعضاء</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .member { display: flex; align-items: center; gap: 12px; padding: 12px; }
  .member__avatar { flex: none; width: 40px; height: 40px; border-radius: 50%; overflow: hidden; background: #a8a29e; }
  .member__avatar img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .member__info { flex: 1; min-width: 0; }
  .member__name { margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .member button { flex: none; padding: 8px 12px; font: inherit; }
</style>
</head>
<body>
<main>
<h1>الأعضاء</h1>
<div class="member">
  <div class="member__avatar"><img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="" width="40" height="40"></div>
  <div class="member__info">
    <p class="member__name">عبد الرحمن محمد عبد الله السيد إبراهيم الشناوي الكبير</p>
  </div>
  <button type="button">تواصل</button>
</div>
</main>
</body>
</html>
~~~

**المشكلتين وسبب كل واحدة:**

- الدايرة بيضاوي: أي عنصر flex افتراضيًا [[flex-shrink: 1]]، فلما المكان يقل بيصغر، حتى لو [[width]] مكتوبة، والطول لسه 40. الحل [[flex: none]].
- ليه [[<img>]] مباشر مش بيتزنق: [[min-width: auto]] معناها «ميصغرش عن محتواه»، والصورة محتواها مقاسها نفسه. لكن [[overflow: hidden]] على الـ div بتلغي الحماية دي، وده بالظبط اللي بنكتبه عشان نقص الصورة دايرة.
- الاسم بيزق الزرار: عناصر flex افتراضيًا [[min-width: auto]]، يعني مبتصغرش عن أطول محتوى. والجملة في سطر واحد طويلة جدًا. الحل [[min-width: 0]] على الأب المباشر للنص.

و [[text-overflow: ellipsis]] محتاجة التلاتة مع بعض: [[white-space: nowrap]] و [[overflow: hidden]] و [[text-overflow]].

**الغلطة الشائعة:** تحط [[min-width: 0]] على الاسم نفسه. لازم على عنصر الـ flex، يعني [[.member__info]].

~~~text الناتج
على 320:
                      قبل             بعد
عرض الدايرة           0px          40px
ارتفاعها              40px          40px
scrollWidth           457          320
الاسم مقصوص بـ …      false          true

اسم متوسط من غير flex: none: الدايرة 6.02px × 40  (بيضاوي)
اسم طويل: 0px، يعني اختفت خالص
<img> مباشر من غير الـ div ومن غير flex: none: عرضه 40px  (مبيتزنقش)

axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** شريط بحث: أيقونة ثابتة، و input ياخد الباقي، وزرار «ابحث». وجنبه صف في سلة مشتريات: صورة 64، واسم المنتج (سطر واحد)، و stepper للكمية، والسعر في النهاية بـ [[margin-inline-start: auto]].`, done: R`على 320 و 768 و 1280: الـ input هو الوحيد اللي عرضه بيتغيّر، والزرار والأيقونة نفس العرض في التلاتة. اسم المنتج الطويل بيتقص بـ «…» والسعر باين كله، ومفيش scroll أفقي على 320.`, sol: R`~~~live 240 240
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>السلة</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px; font-family: system-ui; }
  .search { display: flex; align-items: center; gap: 8px; margin-block-end: 16px; }
  .search__icon { flex: none; width: 24px; text-align: center; }
  .search input { flex: 1; min-width: 0; padding: 8px; font: inherit; }
  .search button { flex: none; padding: 8px 12px; font: inherit; }

  .item { display: flex; align-items: center; gap: 8px; }
  .item__img { flex: none; width: 64px; height: 64px; background: #d6d3d1; border-radius: 8px; }
  .item__name { min-width: 0; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .qty { flex: none; display: flex; align-items: center; }
  .qty button { width: 32px; height: 32px; }
  .qty span { width: 24px; text-align: center; }
  .item__price { flex: none; margin-block: 0; margin-inline: auto 0; font-weight: 700; }
</style>
</head>
<body>
<main>
<h1>السلة</h1>
<form class="search" role="search">
  <span class="search__icon" aria-hidden="true">⌕</span>
  <input type="search" aria-label="ابحث عن منتج">
  <button>ابحث</button>
</form>
<div class="item">
  <div class="item__img"></div>
  <p class="item__name">سماعة لاسلكي بعزل الضوضاء ومايك وبطارية ٤٠ ساعة</p>
  <div class="qty">
    <button type="button" aria-label="قلل">−</button><span>2</span><button type="button" aria-label="زوّد">+</button>
  </div>
  <p class="item__price">1,250 ج</p>
</div>
</main>
</body>
</html>
~~~

**القاعدة في الصفين:** عنصر واحد بس بياخد الباقي، والباقيين [[flex: none]].

- [[.search input { flex: 1; min-width: 0 }]]: الحقل هو اللي بيتغيّر. و [[min-width: 0]] لازمة لأن الـ input عنده عرض افتراضي بيمنعه يصغر.
- [[margin-inline-start: auto]] على السعر: بيزقه لآخر الصف، زي الدرس.
- [[.item__name]] من غير [[flex: 1]]: عرضه من كلامه، ولما يضيق بيتقص.

**الغلطة الشائعة:** تدي الاسم عرض ثابت بالبكسل. على 320 هيكسر الصف، وعلى 1280 هيسيب فاضي.

~~~text الناتج
العرض    الحقل    الزرار    الأيقونة    السعر ظاهر كله    scrollWidth
320      195      61        24          true              320
768      643      61        24          true              768
1280     1155      61        24          true              1280

الاسم مقصوص على 320: true
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك كتب [[width: 50%]] على كارتين جنب بعض في flex عليه [[gap: 1rem]] و [[flex-wrap: wrap]]، والكارت التاني نزل سطر لوحده. اكتبله ٣ سطور: ليه، وإيه الفرق لو مفيش wrap، والحل.`, done: R`الشرح فيه إن 50% + 50% + 16 أعرض من السطر فالتاني بينزل مع wrap، ومن غير wrap الـ shrink الافتراضي (1) بيصغّرهم شوية فيدخلوا، والحل [[flex: 1]] أو [[calc(50% - 0.5rem)]]. وجرّبت التلاتة وطلعوا زي ما كتبت.`, sol: R`**الرد النموذجي في ٣ سطور:**

~~~text الشرح
ليه نزل: 50% + 50% + الـ gap 16 أعرض من 100%، فمع wrap المتصفح بينزّل التاني سطر جديد.
من غير wrap: الـ flex-shrink الافتراضي 1 بيصغّرهم شوية، فالاتنين بيدخلوا في سطر واحد.
الحل: flex: 1 على الاتنين، أو width: calc(50% - 0.5rem).
~~~

وصفحة التجربة للتلات حالات:

~~~live 280 280
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  body { margin: 0; }
  .row { display: flex; gap: 1rem; margin-block-end: 16px; }
  .wrap { flex-wrap: wrap; }
  .row > div { background: #bfdbfe; height: 40px; }
  .half > div { width: 50%; }
  .fix1 > div { flex: 1; }
  .fix2 > div { width: calc(50% - 0.5rem); }
</style>
</head>
<body>
<div class="row wrap half" id="a"><div></div><div></div></div>
<div class="row half" id="b"><div></div><div></div></div>
<div class="row wrap fix1" id="c"><div></div><div></div></div>
<div class="row wrap fix2" id="d"><div></div><div></div></div>
</body>
</html>
~~~

**ليه [[calc(50% - 0.5rem)]]:** الـ gap الواحد 16، والكارتين بيتقاسموه، فكل كارت بينقص 8 = 0.5rem.

**الغلطة الشائعة:** تصلّحها بـ [[width: 49%]]. على شاشة عريضة هيعدّي، وعلى الموبايل هينزل تاني، لأن الـ gap رقم ثابت والنسبة بتتغيّر.

~~~text الناتج
على عرض 1000:
                              عرض كل كارت   سطر واحد
width: 50% + wrap             500         لأ
width: 50% من غير wrap        492         أيوه
flex: 1 + wrap                492         أيوه
calc(50% - 0.5rem) + wrap     492         أيوه
~~~` },
          ],
          deep: {
            why: "flex بيوزّع المساحة بحسبة، ولو مش فاهمها هتلاقي عناصر بتصغر لوحدها (الصورة الدايرة بقت بيضاوي) أو مش راضية تصغر (الكلام زق الزرار برا). تلات أرقام بيحلّوا كل ده.",
            how: R`الحسبة: كل ابن بيبدأ بحجم الـ [[flex-basis]] (أو حجم محتواه لو [[auto]]). لو فيه مساحة فاضية، بتتوزع على اللي عندهم [[flex-grow]] بنسبة أرقامهم (اللي عليه 2 ياخد ضعف اللي عليه 1). لو المساحة ناقصة، اللي عندهم [[flex-shrink]] بيصغروا بنسبة أرقامهم مضروبة في حجمهم.

القيم المختصرة: [[flex: 1]] = [[1 1 0%]] (ابدأ من صفر وخد نصيبك، فالكل متساوي مهما كان محتواه). [[flex: auto]] = [[1 1 auto]] (ابدأ من حجم محتواك وبعدين كبّر). [[flex: none]] = [[0 0 auto]] (ثابت). والافتراضي [[0 1 auto]]: مش بيكبر، بس بيصغر.

ليه min-width: 0؟ ابن الـ flex الافتراضي بتاعه [[min-width: auto]]، يعني «متصغرش عن أطول كلمة أو أطول سطر nowrap جوايا». فالكلام الطويل بيمنعه يصغر ويدفع الباقي برا. [[min-width: 0]] (في Tailwind [[min-w-0]]) بيلغي الحد ده. ونفس المشكلة في grid بتتحل بـ [[minmax(0, 1fr)]].

والصورة اللي بقت بيضاوي: الافتراضي shrink = 1، فلما المكان يضيق بتصغر في العرض بس. الحل [[flex: none]] أو [[shrink-0]] في Tailwind.`,
            when: R`[[flex-1]] للجزء اللي ياخد الباقي (محتوى جنب sidebar، أو input جنب زرار). [[shrink-0]] للأيقونات والصور. [[min-w-0]] على أي ابن flex فيه كلام ممكن يطول.`,
            mistakes: R`تنسى [[min-w-0]] فالـ [[truncate]] مش شغال. أيقونة من غير [[shrink-0]] بتتزنق جنب كلام طويل. و [[width: 50%]] على ابنين ومعاهم gap في flex عليه [[flex-wrap: wrap]]: مجموعهم (100% + الـ gap) أعرض من السطر، فالتاني بينزل سطر لوحده (من غير wrap الـ shrink الافتراضي بيصغّرهم شوية فبيدخلوا عادي): استخدم [[flex: 1]].`
          },
          teach: R`## مين بياخد المساحة الفاضية

لما الأولاد في flex مجموع عرضهم مش قد عرض الأب بالظبط، المتصفح لازم يقرر: مين يكبر ومين يصغر. الـ [[flex]] اللي على كل ابن هو اللي بيقول. فتحنا المثال في Chrome على عرض 360 (موبايل) وقسنا كل عنصر بـ [[getBoundingClientRect()]].

---

## ١. الـ HTML: صف فيه ٣ حاجات

~~~text index.html
<div class="row">
  <img class="avatar" src="/u.jpg" alt="" width="48" height="48">
  <div class="info">
    <p class="name">اسم طويل جدا جدا ممكن يكسر الشكل لو ملوش حدود</p>
  </div>
  <button>متابعة</button>
</div>
~~~

صورة 48×48، و div فيه اسم طويل، وزرار. و [[alt=""]] فاضي لأن الصورة زينة جنب الاسم.

## ٢. [[.row { display: flex; align-items: center; gap: 12px; }]]

صف، والأولاد متوسّطين رأسي، و 12px بينهم.

## ٣. [[.avatar { flex: none; border-radius: 50%; }]]

[[flex]] اختصار ٣ أرقام بالترتيب: **grow** (تكبر من الفاضي؟) و **shrink** (تصغر لو المكان ناقص؟) و **basis** (المقاس اللي بتبدأ منه):

| الكتابة | grow | shrink | basis |
|---|---|---|---|
| الافتراضي | 0 | 1 | auto |
| [[flex: none]] | 0 | 0 | auto |
| [[flex: 1]] | 1 | 1 | 0% |
| [[flex: 1 1 250px]] | 1 | 1 | 250px |

[[flex: none]] = الصورة متكبرش ولا تصغرش: تفضل 48. و [[border-radius: 50%]] بيدوّرها دايرة.

## ٤. [[.info { flex: 1; min-width: 0; }]]

[[flex: 1]] = ابدأ من صفر وخد **كل** الفاضي (هو الوحيد اللي grow بتاعه 1). والمهم [[min-width: 0]]: أي ابن flex عنده افتراضيًا [[min-width: auto]]، يعني «متصغرش عن محتواك». والاسم جوه مش بيلف (السطر الجاي)، فطوله 265px.

قسنا الحالتين على 360:

| | من غير [[min-width: 0]] | مع [[min-width: 0]] |
|---|---|---|
| min-width المحسوب | auto | 0px |
| عرض [[.info]] | 265.28 | 246.92 |
| الزرار من / لحد | 337.28 / 378.36 | 318.92 / 360 |
| عرض الصفحة كلها ([[scrollWidth]]) | 378 (scroll أفقي) | 360 |

من غيره الـ info رفض يصغر عن 265، فالزرار اتزق 18px برا الشاشة. ومعاه صغر لـ 246.92 بالظبط: 360 - 48 - 41.08 (الزرار) - 12 - 12 = 246.92.

## ٥. [[.name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }]]

- [[white-space: nowrap]]: الكلام في سطر واحد، ميلفّش.
- [[overflow: hidden]]: اللي طالع برا يتقص.
- [[text-overflow: ellipsis]]: مكان القص يتحط «…».

مع [[min-width: 0]]: عرض الاسم الكامل 265 والظاهر منه 247، فالـ «…» ظهرت. من غيره الاتنين 265، فمفيش حاجة تتقص.

## ٦. الكروت: [[flex-wrap: wrap]] و [[flex: 1 1 250px]]

~~~text style.css
.cards { display: flex; flex-wrap: wrap; gap: 1rem; }
.cards > * { flex: 1 1 250px; }
~~~

[[flex-wrap: wrap]] = اللي مش لاقي مكان ينزل سطر جديد. و [[.cards > *]]: الـ [[>]] معناها «ابن مباشر»، و [[*]] أي عنصر. كل كارت بيبدأ من 250 ويكبر يملا السطر. جربنا ٥ كروت:

| العرض | في كل سطر | عرض الكارت | الكارت الخامس |
|---|---|---|---|
| 360 | 1 | 360 | 360 لوحده |
| 600 | 2 | 292 | 600 لوحده |
| 1200 | 4 | 288 | 1200 لوحده |

على 1200: ٤ كروت محتاجين 4 × 250 + 3 × 16 = 1048، والخامس هيخلّيها 1314 فنزل. الفاضي 152 اتقسم على الأربعة: 250 + 38 = 288. والخامس لوحده في سطر فخد السطر كله.

## الخلاصة

- [[flex: none]] للحاجات الثابتة (صور، أيقونات)، و [[flex: 1]] للجزء اللي ياخد الباقي.
- ابن flex مش بيصغر عن محتواه إلا لو كتبت [[min-width: 0]]. ده سبب إن [[text-overflow: ellipsis]] «مش شغال».
- [[flex: 1 1 250px]] مع [[flex-wrap: wrap]] = كروت بتنزل سطور، بس الأخير بيتمطّ لوحده.`,
          lines: [
            "صف: صورة، وكلام، وزرار.",
            R`الصورة الدايرة 48 × 48، و [[alt=""]] فاضي لأنها زينة جنب الاسم المكتوب.`,
            R`الـ div اللي في النص: هو اللي هياخد المساحة الفاضية كلها ويصغر لما المكان يضيق.`,
            R`اسم طويل عمدًا من غير ما يلف، عشان نشوف الكلام بيزق الزرار برا ولا لأ.`,
            R`قفلة الـ div بتاع الاسم، والابن التالت جاي بعده.`,
            R`زرار «متابعة»: آخر ابن، ولازم يفضل باين كله حتى على 320.`,
            R`قفلة الصف، وبعدها الـ CSS اللي بيوزّع المساحة.`,
            R`بداية الـ CSS: كل سطر فيه قاعدة واحدة لعنصر واحد من اللي فوق.`,
            R`الصف نفسه: الأولاد جنب بعض ومتوسّطين رأسي، و 12px بين كل واحد واللي بعده.`,
            R`[[flex: none]] = [[0 0 auto]]: الصورة متكبرش ولا تصغرش أبدًا.`,
            R`ياخد كل المساحة الفاضية، و [[min-width: 0]] بيسمحله يصغر عن طول الكلام.`,
            "الكلام في سطر واحد، والزيادة تتقص وتظهر «...».",
            "كروت بتنزل سطر جديد لو المكان مكفاش.",
            "كل كارت يبدأ من 250px ويكبر يملا السطر، ولو مفيش مكان ينزل تحت.",
            R`قفلة الـ [[<style>]]، وكده المثال خلص.`
          ],
          sol: R`على موبايل عرضه 360 من غير [[min-width: 0]]: الاسم بيطلع في سطر واحد طويل، والـ [[.info]] بيرفض يصغر عن طول الاسم، فالزرار «متابعة» بيتزق برا الشاشة (في Chrome على ويندوز آخره وصل 378px على شاشة 360، والرقم بيختلف حسب الخط) ويظهر scroll أفقي للصفحة كلها. والـ «...» مش بتظهر لأن الـ div واسع قد الكلام، فمفيش حاجة تتقص.

ترجّع [[min-width: 0]]: الزرار رجع جوه الشاشة لازق في الحافة، والاسم اتقص وفي آخره «...». السبب إن عناصر flex الـ min-width الافتراضي بتاعها [[auto]] يعني «مش أصغر من المحتوى»، و [[0]] بتسمحله يصغر.

الكروت ([[flex: 1 1 250px]]) مع 5 كروت: على 360 كل كارت في سطر لوحده بعرض الشاشة. على 600 اتنين في السطر وكارت خامس لوحده تحت ممطوط بعرض السطر كله. على 1200 أربعة في السطر والخامس برضه ممطوط لوحده. ده الفرق اللي هيخليك تستخدم grid بعدين لو عايز الكارت الأخير بنفس عرض الباقيين.`
        },
        {
          cmd: "grid",
          ref: [
            { t: "MDN: grid", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid" },
            { t: "MDN: grid-column", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column" },
            { t: "MDN: grid-row", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-row" },
            { t: "MDN: grid-auto-flow", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-flow" },
            { t: "MDN: grid-auto-rows", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-rows" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "شبكة صفوف وأعمدة بتتحكم فيها من الأب",
          desc: R`[[display: grid]] مع [[grid-template-columns]] بيقسّم الأب لأعمدة. [[1fr]] = جزء من المساحة الفاضية، فـ [[1fr 1fr 1fr]] = 3 أعمدة متساوية، و [[250px 1fr]] = sidebar ثابت ومحتوى ياخد الباقي. و [[repeat(3, 1fr)]] اختصار.

و [[grid-column: span 2]] بيخلي عنصر ياخد عمودين. والفرق عن flex: grid بيتحكم في الصفوف والأعمدة مع بعض من الأب، فالعناصر بتتصف تحت بعض بالظبط.`,
          example: R`.layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
}
.gallery {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}
.gallery .featured { grid-column: span 2; grid-row: span 2; }
.full { grid-column: 1 / -1; }`,
          try: R`اعمل gallery فيها 8 صور وجرّب [[.featured]] على أول واحدة. وبعدين في DevTools › Elements اضغط على شارة [[grid]] جنب العنصر: هيرسملك الخطوط وأرقامها فوق الصفحة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[grid-template-columns: 200px 1fr 2fr; gap: 20px]] على عرض 1000. العمودين التانيين هيبقوا كام؟ وبعدين اقرا [[getComputedStyle(el).gridTemplateColumns]].`, done: R`الحسبة: 1000 - 200 - 40 = 760، والـ fr = 760 ÷ 3، فالناتج [[200px 253.328px 506.672px]] (الكسور من تقسيم المتصفح).`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأعمدة</title>
<style>
  body { margin: 0; }
  .g { display: grid; grid-template-columns: 200px 1fr 2fr; gap: 20px; width: 1000px; }
</style>
</head>
<body>
<div class="g"><div>أ</div><div>ب</div><div>ج</div></div>
</body>
</html>
~~~

**الحساب:** [[fr]] بياخد من اللي **فاضل**، مش من العرض كله.

- الثابت: 200، و gapين: 40. الباقي 1000 − 240 = 760.
- مجموع الحصص 3، فالـ fr = 760 ÷ 3 = 253.33.
- العمود التاني 253.33، والتالت 506.67.

والكسور جاية من تقسيم المتصفح، وبيخزن الأرقام بدقة 1/64 من البكسل، عشان كده الناتج مش 253.33 بالظبط.

**الغلطة الشائعة:** تحسب [[1fr]] كنسبة من 1000 وتنسى الـ gap.

~~~text الناتج
gridTemplateColumns = 200px 253.328px 506.672px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[.gallery { display: grid; grid-template-columns: repeat(4, 25%); gap: 1rem; }]]. على 1000 الصفحة فيها scroll أفقي. قيسه وصلّحه.`, done: R`قبل: الأعمدة [[250px 250px 250px 250px]] و [[scrollWidth]] = 1048 (الـ 25% ×٤ = 100% وفوقهم ٣ gaps). بعد [[repeat(4, minmax(0, 1fr))]]: الأعمدة 238 والـ [[scrollWidth]] = 1000.`, sol: R`~~~live 260 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الجاليري</title>
<style>
  body { margin: 0; }
  .gallery { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
  .gallery div { aspect-ratio: 1; background: #d6d3d1; }
</style>
</head>
<body>
<main>
<h1>الجاليري</h1>
<div class="gallery"><div></div><div></div><div></div><div></div></div>
</main>
</body>
</html>
~~~

**السبب:** [[25%]] نسبة من عرض الشبكة كله. أربعة منهم 100%، وفوقهم ٣ gaps كل واحد 16، يعني 48 زيادة.

**الحل:** [[fr]] بيتوزّع بعد ما الـ gaps تتخصم، فالمجموع دايمًا بيساوي العرض. و [[minmax(0, 1fr)]] أحسن من [[1fr]] لوحدها، لأن [[1fr]] حدها الأدنى [[auto]]، يعني صورة كبيرة أو كلمة طويلة ممكن تكبّر العمود.

الحساب: (1000 − 48) ÷ 4 = 238.

**الغلطة الشائعة:** تعالجها بـ [[overflow-x: hidden]]، فآخر عمود يتقص من غير ما تعرف.

~~~text الناتج
على 1000:
قبل (25%):  الأعمدة 250px 250px 250px 250px
            scrollWidth = 1048
بعد:        الأعمدة 238px 238px 238px 238px
            scrollWidth = 1000
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** bento لصفحة «عني» لاستوديو فخار متخيل: شبكة 12 عمود و ٦ كروت. الكبير [[grid-column: span 7]] و [[grid-row: span 2]]، وجنبه كارتين [[span 5]]، وتحت ٣ كروت [[span 4]]. على الموبايل كل كارت [[span 12]].`, done: R`على 360 الستة فوق بعض وكل واحد بعرض الشبكة. على 768 و 1280 الكبير عرضه حوالي 7 ÷ 12 من الشبكة وطوله قد الكارتين اللي جنبه مع الـ gap، والـ ٣ اللي تحت متساويين. وشارة [[grid]] في DevTools بترسم 13 خط، ومفيش scroll أفقي في التلات مقاسات.`, sol: R`~~~live 550 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>استوديو طين</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; background: #fafaf9; }
  .bento { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px; max-width: 1100px; margin-inline: auto; }
  .bento > * { grid-column: span 12; padding: 16px; background: #fff; border: 1px solid #e7e5e4; border-radius: 12px; }

  @media (min-width: 700px) {
    .big { grid-column: span 7; grid-row: span 2; }
    .side { grid-column: span 5; }
    .small { grid-column: span 4; }
  }
</style>
</head>
<body>
<main>
<h1>استوديو طين</h1>
<section class="bento" aria-label="عن الاستوديو">
  <article class="big"><h2>حكايتنا</h2><p>بدأنا في ورشة صغيرة بفرن واحد.</p></article>
  <article class="side"><h2>الورشة</h2><p>كل قطعة بالإيد.</p></article>
  <article class="side"><h2>المواد</h2><p>طين محلي.</p></article>
  <article class="small"><h2>الكورسات</h2></article>
  <article class="small"><h2>المعرض</h2></article>
  <article class="small"><h2>تواصل</h2></article>
</section>
</main>
</body>
</html>
~~~

**اللي بيعمل الشكل:**

- [[repeat(12, ...)]]: ١٢ عمود بيتقسموا على ٢ و ٣ و ٤ و ٦، فمرن لأي تقسيمة.
- الافتراضي [[span 12]] (موبايل أول)، وبعدين الـ media query بتزوّد.
- [[.big]]: [[span 7]] و [[grid-row: span 2]]، فالكارتين [[span 5]] بيقعدوا جنبه فوق بعض لوحدهم.
- [[.small]]: ٣ × 4 = 12، فبيملوا صف.

**ليه** [[minmax(0, 1fr)]]**:** عشان أطول كلمة متكبّرش العمود، وال 13 خط يفضلوا متساويين.

**الغلطة الشائعة:** تكتب [[grid-column: span 12]] في الـ media query بدل الأساس، فعلى الموبايل يبقى فيه ١٢ عمود ضيقين.

~~~text الناتج
العرض    الكبير      الشبكة     7/12 تقريبًا    الكارتين جنبه    scrollWidth
360      328       328      1.00          فوق بعض        360
768      423       736      0.57          طوله قدهم        768
1280     635       1100      0.58          طوله قدهم        1280

عدد خطوط الأعمدة = 13
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** لوحة شطرنج 8 × 8 بـ grid و [[:nth-child]] للتلوين، مربعة دايمًا بـ [[aspect-ratio: 1]] ومن غير ولا رقم بالبكسل للخانات.`, done: R`على 360 و 768 و 1280 اللوحة مربعة (العرض = الارتفاع في [[getBoundingClientRect]])، و [[gridTemplateColumns]] فيها ٨ قيم متساوية، والألوان متبادلة صح في كل صف (أول خانة في الصف التاني لونها عكس أول خانة في الأول).`, sol: R`~~~live 170 170
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شطرنج</title>
<style>
  body { margin: 16px; }
  .board {
    display: grid;
    grid-template-columns: repeat(8, 1fr);
    grid-template-rows: repeat(8, 1fr);
    aspect-ratio: 1;
    width: min(100%, 70dvh);
    margin-inline: auto;
    border: 2px solid #44403c;
    box-sizing: border-box;
  }
  .board > div { background: #f5f5f4; }
  .board > div:is(
    :nth-child(16n + 1), :nth-child(16n + 3), :nth-child(16n + 5), :nth-child(16n + 7),
    :nth-child(16n + 10), :nth-child(16n + 12), :nth-child(16n + 14), :nth-child(16n + 16)
  ) { background: #57534e; }
</style>
</head>
<body>
<main><h1>شطرنج</h1><div class="board" id="b" role="img" aria-label="لوحة شطرنج فاضية"></div></main>
<script>
  document.querySelector('#b').innerHTML = '<div></div>'.repeat(64);
$__lt/script>
</body>
</html>
~~~

**تلوين الخانات:** كل صفين هم 16 خانة والنمط بيتكرر. فـ [[16n + 1]] معناها الخانة 1 و 17 و 33. والصف الأول الغامق 1 و 3 و 5 و 7، والتاني 10 و 12 و 14 و 16 (الزوجية عشان اللون يتقلب).

ليه مش [[:nth-child(odd)]] بس؟ لأن كده كل الأعمدة هتطلع خطوط طول: خانة 9 فردية، تحت خانة 1 الغامقة مباشرة.

- [[aspect-ratio: 1]] بيحافظ على المربع مع أي عرض.
- [[min(100%, 70dvh)]]: أصغر من عرض الأب وارتفاع الشاشة، فاللوحة دايمًا ظاهرة كلها.
- ومفيش px في الخانات: الـ [[1fr]] هي اللي بتقسم.

**الغلطة الشائعة:** تستخدم [[background-size]] و [[conic-gradient]] هنا. جميلة، بس التمرين عن [[:nth-child]].

~~~text الناتج
العرض    لوحة W×H             أعمدة متساوية   عدد الأعمدة
360      328×328        true           8
768      560×560        true           8
1280     560×560        true           8

أول خانة: صف ١ = rgb(87, 83, 78)   صف ٢ = rgb(245, 245, 244)   (عكس بعض)
تاني خانة في صف ١ = rgb(245, 245, 244)
scrollWidth على 360 = 360   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** تقويم شهر: ٧ أعمدة (السبت لحد الجمعة)، وأول يوم في الشهر بيقع يوم التلات بـ [[grid-column-start]] على أول خانة بس، وباقي الأيام بتترص لوحدها.`, done: R`يوم 1 تحت عمود التلات، ويوم 2 جنبه، و 30 يوم بيملوا ٥ صفوف، ولما تغيّر رقم [[grid-column-start]] بتاع يوم 1 بس، الشهر كله بيتزحلق صح. ومفيش ولا [[margin]] ولا خانات فاضية في الـ HTML.`, sol: R`~~~live 360 360
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>التقويم</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; max-width: 420px; margin-inline: auto; padding: 0; list-style: none; text-align: center; }
  .cal--head { font-weight: 700; font-size: .75rem; margin-block-end: 4px; }
  .cal li { padding: 8px 0; background: #f5f5f4; border-radius: 4px; }
  .first { grid-column-start: 4; }
</style>
</head>
<body>
<main>
<h1>مارس</h1>
<ul class="cal cal--head" aria-hidden="true"><li>سبت</li><li>أحد</li><li>اتنين</li><li id="tue">تلات</li><li>أربع</li><li>خميس</li><li>جمعة</li></ul>
<ol class="cal" id="days"></ol>
</main>
<script>
  const days = document.querySelector('#days');
  for (let d = 1; d <= 30; d++) {
    const li = document.createElement('li');
    li.textContent = d;
    if (d === 1) li.className = 'first';
    days.append(li);
  }
$__lt/script>
</body>
</html>
~~~

**الفكرة:** سطر واحد بيعمل كل الشغل: [[.first { grid-column-start: 4; }]]. التلات العمود الرابع من السبت. وباقي الأيام بتترص بعده لوحدها، لأن الشبكة بتملا خانة ورا خانة.

- مفيش خانات فاضية في الـ HTML: الفراغ قبل يوم 1 مساحة في الشبكة.
- الحساب: ٤ أيام في الصف الأول، و 26 ÷ 7 = 3.7، يعني ٤ صفوف تانية، المجموع ٥.

**تغيير الشهر:** رقم واحد. ولو جاي من JavaScript: [[(new Date(y, m, 1).getDay() + 1) % 7 + 1]] بيدّيك عمود أول يوم لأسبوع بيبدأ بالسبت.

**الغلطة الشائعة:** تكتب [[<li></li>]] فاضية عشان تزق الأيام. قارئ الشاشة هيقراها خانات فاضية، وتغيير الشهر هيبقى مسح وإضافة.

~~~text الناتج
يوم 1: x = 612   وعنوان التلات: x = 612
يوم 2: x = 551   (جنبه ناحية الأربع)
عدد الصفوف = 5

بعد grid-column-start: 6: يوم 1 x = 491، وعدد الصفوف = 5
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** كارت هيرو فيه صورة وفوقها عنوان في الركن تحت، من غير [[position: absolute]]: الصورة والعنوان الاتنين [[grid-area: 1 / 1]] (نفس الخانة)، والعنوان [[align-self: end]].`, done: R`الصورة والعنوان ليهم نفس [[left]] و [[top]] بتاع الخانة في DevTools، والعنوان قاعد تحت جوه الصورة، و grep على الـ CSS مفيهوش [[absolute]]. ولما الكلام يطول الكارت بيطول معاه بدل ما الكلام يطلع برا (ده الفرق عن absolute).`, sol: R`~~~live 400 280
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيرو</title>
<style>
  body { margin: 16px; font-family: system-ui; }
  .hero { display: grid; max-width: 640px; margin-inline: auto; border-radius: 12px; overflow: hidden; }
  .hero > * { grid-area: 1 / 1; }
  .hero img { width: 100%; height: 100%; min-height: 240px; object-fit: cover; display: block; background: #1c1917; }
  .hero__title { align-self: end; margin: 0; padding: 16px; background: rgb(0 0 0 / .65); color: #fff; }
</style>
</head>
<body>
<main>
<section class="hero" aria-label="الرحلة">
  <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='100%' height='100%' fill='%23334155'/></svg>" alt="جبال وقت الغروب" width="640" height="360">
  <h1 class="hero__title">رحلة الجبال</h1>
</section>
</main>
</body>
</html>
~~~

**الحيلة:** [[grid-area: 1 / 1]] معناها صف 1 عمود 1. الاتنين في نفس الخانة، فبيتركبوا فوق بعض. والعنوان بعد الصورة في الـ HTML، فهو فوقها.

- [[align-self: end]]: العنوان ينزل لآخر الخانة.
- [[height: 100%]] و [[object-fit: cover]]: الصورة تملا الخانة من غير ما تتمط.

**الفرق عن** [[absolute]]**:** العناصر اللي في الـ grid لسه بتحسب في الـ layout. فالخانة بتكبر قد أكبرهم. لو الكلام طال جدًا الكارت يطول، أما [[absolute]] فكان هيطلع برّه.

**الغلطة الشائعة:** تحط [[position: absolute]] ثم تضطر تحدد ارتفاع ثابت للكارت. ده بالظبط اللي بيكسر على الموبايل مع عنوان طويل.

~~~text الناتج
الخانة: الصورة x=320 y=16، والعنوان x=320
أسفل العنوان = 376   وأسفل الكارت = 376
absolute في الـ CSS: 0 مرة

عنوان ٤٠ سطر:
ارتفاع الكارت من 360 لـ 1752، والعنوان لسه جوه الكارت: true
نفس العنوان بـ absolute، وارتفاع الكارت: 360 والعنوان طالع برّه: true
axe: 0 violations
~~~` },
          ],
          deep: {
            why: "flex بيفكر في سطر واحد، فلما تعمل كروت في صفوف بـ flex-wrap، الكارت الأخير لوحده بيبقى عرضه مختلف والأعمدة مش متصفة. grid بيعرّف الشبكة من الأب، فكل عنصر بيقع في خانة، وتقدر تخلي عنصر ياخد أكتر من خانة.",
            how: R`[[fr]] بيتحسب بعد المساحات الثابتة والـ gap: في [[250px 1fr]] على عرض 1000 مع gap 32، العمود التاني = 1000 - 250 - 32 = 718. و [[1fr 2fr]] = التاني ضعف الأول.

الخطوط مترقمة من 1، والسالب من الآخر: [[grid-column: 1 / -1]] = من أول خط لآخر خط. و [[span 2]] = خد خانتين من مكانك. العناصر اللي ملهاش مكان محدد بتتحط لوحدها في أول خانة فاضية (auto-placement)، و [[grid-auto-flow: dense]] بيخليه يرجع يملا الفراغات.

الصفوف: لو معرّفتش [[grid-template-rows]]، الصفوف بتتعمل لوحدها قد محتواها، وعناصر الصف الواحد بياخدوا ارتفاع أطولهم، فالكروت بنفس الطول.

[[1fr]] في الحقيقة = [[minmax(auto, 1fr)]]، يعني العمود مش هيصغر عن أطول كلمة جواه، فممكن عمود «متساوي» يطلع أعرض. [[minmax(0, 1fr)]] بيلغي ده، و Tailwind بيستخدمها في [[grid-cols-4]].

وفي RTL الخط 1 بيبقى على اليمين، فالـ sidebar في [[250px 1fr]] بيبقى يمين لوحده.`,
            when: "أي layout بصفوف وأعمدة: الصفحة نفسها (sidebar ومحتوى)، وشبكة كروت، وداشبورد، وفورم بعمودين. و flex جوه كل خانة للتفاصيل.",
            mistakes: R`تستخدم grid لحاجة في سطر واحد بس (flex أسهل). عمود من غير [[minmax(0, …)]] جواه كود طويل أو جدول فيوسّع الصفحة. وتنسى إن [[gap]] بيتحسب قبل الـ fr، فـ [[repeat(4, 25%)]] مع gap يطلع برا.`
          },
          teach: R`## grid بيقسّم الأب لخانات، والأولاد بيقعدوا فيها

في flex الأولاد بيقرروا مقاسهم. في grid **الأب** بيرسم الأعمدة، والأولاد بيتحطوا في الخانات بالترتيب. حطينا المثال في صفحة عرضها 1000 (من غير margin على الـ body)، وقرينا مقاسات الأعمدة من [[getComputedStyle(...).gridTemplateColumns]]، ومكان كل عنصر من [[getBoundingClientRect()]].

---

## ١. صفحة بـ sidebar

~~~text style.css
.layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
}
~~~

- [[display: grid]]: الأولاد يبقوا خانات في شبكة.
- [[grid-template-columns: 250px 1fr]]: عمودين. الأول 250 ثابت، والتاني [[1fr]]. [[fr]] اختصار **fraction** (جزء): «جزء من المساحة اللي فاضلة» بعد الأطوال الثابتة والـ gap.
- [[gap: 2rem]]: 32px بين الأعمدة (وبين الصفوف لو فيه).

حطينا جواه [[<aside>]] و [[<main>]]:

~~~text الناتج (عرض 1000)
grid-template-columns: 250px 718px
aside  left: 0     width: 250
main   left: 282   width: 718
~~~

الحسبة: 1000 - 250 - 32 = 718. والـ main بدأ عند 250 + 32 = 282.

## ٢. معرض صور

~~~text style.css
.gallery {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}
~~~

- [[repeat(4, X)]] = اكتب X أربع مرات.
- [[minmax(0, 1fr)]] = العمود أقل حاجة 0 وأكتر حاجة 1fr. ليه مش [[1fr]] بس؟ لأن [[1fr]] لوحدها مش بتصغر عن أطول كلمة جوه العمود. جربنا ٤ أعمدة في عرض 600 وفي أول خانة كلمة طويلة من غير مسافات:

| الكتابة | الأعمدة المتقاسة |
|---|---|
| [[repeat(4, 1fr)]] | 269.86 و 110.05 و 110.05 و 110.05 |
| [[repeat(4, minmax(0, 1fr))]] | 150 و 150 و 150 و 150 |

## ٣. [[.gallery .featured { grid-column: span 2; grid-row: span 2; }]]

[[span 2]] = «خد خانتين من مكانك». الصورة المميزة بقت عمودين في صفين. حطينا ٨ صور، كل صورة عادية ارتفاعها 100، والمميزة من غير ارتفاع:

~~~text الناتج (عرض 1000)
grid-template-columns: 238px 238px 238px 238px
grid-template-rows:    100px 100px 100px
صورة 1 (featured)  left: 0     width: 492   height: 216
صورة 2             left: 508   top: 0
صورة 3             left: 762   top: 0
صورة 4             left: 508   top: 116
صورة 5             left: 762   top: 116
صور 6 و 7 و 8       top: 232   left: 0 و 254 و 508
~~~

- العمود = (1000 - 3 × 16) ÷ 4 = 238.
- المميزة عرضها 238 + 16 + 238 = 492، وارتفاعها 100 + 16 + 100 = 216.
- الصور 2 لـ 5 اتحطت لوحدها في الخانات الفاضية جنبها (ده اسمه auto-placement)، و 6 و 7 و 8 في صف تالت والخانة الرابعة فاضية.

## ٤. [[.full { grid-column: 1 / -1; }]]

خطوط الشبكة مترقمة: ٤ أعمدة ليهم ٥ خطوط، من 1 لـ 5. والرقم السالب بيعدّ من الآخر: [[-1]] = آخر خط. فـ [[1 / -1]] = من أول خط لآخر خط. ضفنا عنصر [[.full]] في آخر المعرض: طلع في صف لوحده بعرض 1000 كامل.

---

## ومع [[dir="rtl"]]

نفس الكود: الـ aside بقى عند left = 750 (على اليمين) والـ main عند 0، والصورة المميزة في الركن اليمين فوق (left = 508، عرض 492). العمود رقم 1 في العربي على اليمين.

## الخلاصة

| الكتابة | المعنى |
|---|---|
| [[250px 1fr]] | عمود ثابت والتاني ياخد الباقي |
| [[repeat(4, minmax(0, 1fr))]] | ٤ أعمدة متساوية فعلًا |
| [[span 2]] | خد خانتين |
| [[1 / -1]] | من أول خط لآخر خط |

- الـ gap بيتطرح الأول، وبعدين الـ fr بيتقسم.
- grid للحاجات اللي فيها صفوف وأعمدة مع بعض، و flex لخط واحد.`,
          lines: [
            R`صفحة فيها sidebar جنب المحتوى: الأب اللي هنقسّمه أعمدة.`,
            R`[[display: grid]]: الأولاد يبقوا خانات في شبكة بيرسمها الأب.`,
            "عمود 250 ثابت، والتاني ياخد الباقي.",
            R`مسافة 32px بين الأعمدة (وبين الصفوف لو فيه)، وبتتطرح قبل ما الـ fr يتقسم.`,
            R`قفلة [[.layout]]، والمعرض جاي بعده.`,
            R`معرض صور: أب تاني بشبكة أعمدة متساوية.`,
            R`نفس [[display: grid]]، بس المرة دي هنقسّم لأربعة أعمدة.`,
            R`4 أعمدة متساوية. [[minmax(0, 1fr)]] بدل [[1fr]] عشان محتوى طويل ميوسّعش عمود.`,
            R`16px بين الصور في الاتجاهين، والصورة المميزة بتاخدها جواها لما تمتد.`,
            R`قفلة [[.gallery]]، وبعدها قواعد لأولاد معينين.`,
            "الصورة المميزة تاخد عمودين وصفين.",
            "من أول خط لآخر خط: عرض الـ grid كله مهما كان عدد الأعمدة."
          ],
          sol: R`على عرض 1000: الصورة الأولى ([[.featured]]) واخدة مربع 2×2 في الركن (عرضها عمودين + الـ gap، وطولها صفين)، والصور 2 و 3 على جنبها في الصف الأول، و 4 و 5 تحتهم في الصف التاني، وبعدين 6 و 7 و 8 في صف تالت كامل تحت، والخانة الرابعة في الصف ده فاضية. يعني الـ 8 صور بياخدوا 3 صفوف.

لما تدوس على شارة [[grid]] جنب الـ div في Elements: هيترسم فوق الصفحة خطوط الأعمدة (5 خطوط لأن 4 أعمدة) وأرقامها من 1 لـ 5 ومن -1 لـ -5 من الناحية التانية، والـ gap متظلل. من Layout panel تقدر تشغّل «Show area names» و «Extend grid lines».

لو الصورة الكبيرة طلعت عمودين بس من غير ما تطول صفين، اتأكد إن مفيش [[height]] ثابت على العنصر. ولو الصفحة rtl هتلاقي العمود 1 على اليمين والـ featured في الركن اليمين فوق، وده صح.`
        },
        {
          cmd: "auto-fit و minmax",
          ref: [
            { t: "MDN: <flex>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/flex_value" },
            { t: "MDN: minmax()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/minmax" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "كروت responsive من غير ولا media query",
          desc: R`[[repeat(auto-fit, minmax(250px, 1fr))]] معناها: اعمل أعمدة على قد ما تقدر، كل عمود مش أقل من 250، والباقي يتوزّع عليهم. على الموبايل عمود، وعلى التابلت 2 أو 3، وعلى شاشة كبيرة 4 أو أكتر، من غير سطر media query.

الفرق بين [[auto-fit]] و [[auto-fill]] بيبان لما العناصر قليلة: fit بيمطّطهم يملوا السطر، و fill بيسيب أعمدة فاضية.`,
          example: R`.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 1.5rem;
}
.tags {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 0.5rem;
}`,
          try: R`اعمل 3 كروت بس في [[.cards]] على شاشة عريضة وشوفهم اتمطّوا. غيّر لـ [[auto-fill]] وشوف الفرق. وبعدين صغّر الشاشة لـ 200px واكتب [[250px]] بدل [[min(250px, 100%)]] وشوف الـ scroll الأفقي.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** عرض 900 و [[gap: 16px]] و [[repeat(auto-fit, minmax(200px, 1fr))]] و ٨ كروت. كام عمود، وعرض كل واحد كام؟ احسب الأول وبعدين اقرا [[gridTemplateColumns]].`, done: R`٤ أعمدة (4 × 200 + 3 × 16 = 848 تدخل، و 5 = 1064 لأ)، وكل عمود (900 - 48) ÷ 4 = 213، والمتصفح طلّع [[213px 213px 213px 213px]].`, sol: R`~~~live 120 260
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  body { margin: 0; }
  .g { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
</style>
</head>
<body>
<div class="g" id="g"></div>
<script>
  document.querySelector('#g').innerHTML = '<div>كارت</div>'.repeat(8);
$__lt/script>
</body>
</html>
~~~

**الحساب:** المتصفح بيجرّب أكبر عدد أعمدة بالـ MIN:

- 4 أعمدة: 4 × 200 + 3 × 16 = 848 ≤ 900، بتدخل.
- 5 أعمدة: 5 × 200 + 4 × 16 = 1064 > 900، مبتدخلش.

فبعد كده [[1fr]] بتوزّع الفاضي: (900 − 48) ÷ 4 = 213.

**الغلطة الشائعة:** تنسى الـ gaps في الحساب، فتتوقع 4 أعمدة على 800، والحساب الحقيقي 848.

~~~text الناتج
على 900: 213px 213px 213px 213px
على 800: 256px 256px 256px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** section عليه [[padding-inline: 1.5rem]] وجواه شبكة [[repeat(auto-fit, minmax(300px, 1fr))]]. على موبايل 320 فيه scroll أفقي. قيسه في الاتجاهين وصلّحه.`, done: R`قبل: العمود 300 والمكان 272، و [[scrollWidth]] = 324 في ltr و rtl (في rtl الكارت بيبدأ من -4 فحتة منه مقصوصة شمال). بعد [[min(300px, 100%)]]: العمود 272 و [[scrollWidth]] = 320.`, sol: R`~~~live 130 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  body { margin: 0; }
  section { padding-inline: 1.5rem; }
  .g { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); }
  .g div { background: #bfdbfe; padding: 16px; }
</style>
</head>
<body>
<main>
<h1>الكروت</h1>
<section><div class="g"><div>١</div><div>٢</div></div></section>
</main>
</body>
</html>
~~~

**السبب:** الـ MIN في [[minmax(300px, 1fr)]] رقم إلزامي. والمكان المتاح 320 − 48 = 272، يعني أقل من 300، فالعمود بيطلع برّه الصندوق بـ 28، والصفحة بتبقى 324 (الـ 300 + padding البداية 24).

**التصليح:** [[min(300px, 100%)]] معناها «300، بس لو المكان أقل خد المكان كله». فالعمود مبيعدّيش الأب أبدًا. وعلى الشاشات الكبيرة [[min]] بترجّع 300 عادي.

**ليه في الاتجاهين:** في RTL بيبدأ من اليمين، فالزيادة بتطلع من الشمال، و [[left]] بيبقى سالب. يعني حتة من الكارت مقصوصة، والـ scroll مش بيوصلها كويس.

**الغلطة الشائعة:** تصغّر الـ 300 لـ 250 بدل ما تصلّح. المشكلة هترجع مع padding أكبر أو شاشة أصغر.

~~~text الناتج
على 320:
                  العمود    scrollWidth    left الكارت
قبل، ltr          300       324          24
قبل، rtl          300       324          -4
بعد، rtl          272       320          24
بعد، ltr          272       320          24
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة منتجات لـ «بن الصباح» (متخيل) بتتعرض صح بـ ١ و ٢ و ٣ و ٨ منتجات: لو منتج واحد ميتمطّش على الشاشة كلها ويبقى في النص. جرّب [[repeat(auto-fit, minmax(min(240px, 100%), 300px))]] مع [[justify-content: center]]، وبعدين نفس الكلام بـ [[auto-fill]].`, done: R`على 1280 بمنتج واحد و [[auto-fit]]: الكارت عرضه 300 بالظبط وفي نص الشبكة (في المعمل rtl من 490 لـ 790). بـ [[auto-fill]] نفس العرض بس لازق في البداية (من 964 لـ 1264)، لأن الأعمدة الفاضية لسه واخدة مكانها فالتوسيط بيوسّط الصف كله مش الكارت. بـ ٨ منتجات الصفوف مليانة. وعلى 360 كل كارت عرضه 300 (الـ MAX) في النص، ومفيش scroll أفقي في أي حالة.`, sol: R`~~~live 590 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بن الصباح</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .products {
    display: grid;
    gap: 16px;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 300px));
    justify-content: center;
  }
  .product { padding: 16px; border: 1px solid #d6d3d1; border-radius: 12px; }
</style>
</head>
<body>
<main>
<h1>المنتجات</h1>
<section class="products" id="p" aria-label="المنتجات"></section>
</main>
<script>
  const n = Number(new URLSearchParams(location.search).get('n') ?? 8);
  document.querySelector('#p').innerHTML = Array.from({ length: n }, (_, i) =>
    '<article class="product"><h2>منتج ' + (i + 1) + '</h2></article>').join('');
$__lt/script>
</body>
</html>
~~~

افتح الصفحة بـ [[?n=1]] و [[?n=2]] و [[?n=3]]، وغيّر [[auto-fit]] لـ [[auto-fill]].

**كل قطعة بتعمل إيه:**

- [[minmax(..., 300px)]]: الـ MAX رقم، فالكارت ميتمطّش مهما زاد المكان.
- [[min(240px, 100%)]]: مفيش scroll على الموبايل الصغير.
- [[justify-content: center]]: وسّط الأعمدة كلها. ولازم مكانش [[1fr]]، لأن [[1fr]] مش بيسيب فاضي يتوسّط.

**الفرق:** [[auto-fit]] بيقفل الأعمدة الفاضية لصفر، فمنتج واحد هو الصف كله، والتوسيط بيوسّطه. [[auto-fill]] بيسيبها موجودة بالمكان، فالتوسيط بيوسّط ٤ أعمدة، والمنتج الواحد في أول واحد.

**الغلطة الشائعة:** تستخدم [[1fr]] مع منتج واحد، فالكارت ياخد الشاشة كلها وشكله كارت مفرود.

~~~text الناتج
على 1280:
                      x الكارت الأول           عرض
auto-fit، منتج واحد   من 490 لـ 790         300   (في الصف 1)
auto-fill، منتج واحد  من 964 لـ 1264         300   (في الصف 1)
auto-fit، منتجين      من 648 لـ 948         300   (في الصف 2)
auto-fit، ٣ منتجات    من 806 لـ 1106         300   (في الصف 3)
auto-fit، ٨ منتجات    من 964 لـ 1264         300   (في الصف 4)

على 360، ٨ منتجات: عرض الكارت 300 (الـ MAX) في عرض متاح 328   overflow 0px
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** ٥ كروت على 1200: مرة بـ flex ([[flex: 1 1 250px]] و [[flex-wrap: wrap]] و [[gap: 16px]]) ومرة بـ grid ([[repeat(auto-fit, minmax(250px, 1fr))]] و [[gap: 16px]]). قيس عرض الكارت الخامس في الاتنين.`, done: R`في الاتنين ٤ كروت في الصف الأول عرض كل واحد 288. الكارت الخامس في flex عرضه 1200 (اتمطّ لوحده)، وفي grid عرضه 288 زي الباقيين لأنه قاعد في عمود.`, sol: R`~~~live 290 490
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قارن</title>
<style>
  body { margin: 0; }
  .f { display: flex; flex-wrap: wrap; gap: 16px; margin-block-end: 16px; }
  .f > div { flex: 1 1 250px; background: #bfdbfe; padding: 8px 0; }
  .g { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
  .g > div { background: #bbf7d0; padding: 8px 0; }
</style>
</head>
<body>
<div class="f"><div>١</div><div>٢</div><div>٣</div><div>٤</div><div id="f5">٥</div></div>
<div class="g"><div>١</div><div>٢</div><div>٣</div><div>٤</div><div id="g5">٥</div></div>
</body>
</html>
~~~

**الفرق الجوهري:** flex بيوزّع المساحة **سطر بسطر**. كل سطر بيتحسب لوحده، فالخامس لوحده في سطره، والفاضي كله ليه.

أما grid فبيحسب **الأعمدة** الأول، وكل عنصر بيقعد في عمود. فالخامس قد أي عمود.

**القاعدة:** عايز كروت متساوية في شبكة: grid. عايز العناصر تاخد قد محتواها وتتوزّع، زي tags أو أزرار: flex.

**الغلطة الشائعة:** تحل كارت flex اليتيم بـ [[max-width]]. ده بيحله شكلًا، بس grid معمول لكده.

~~~text الناتج
عرض 1200:
                 الكروت الأربعة     الخامس
flex             288              1200
grid             288              288
~~~` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب لزميل في ٣ سطور ليه ٨ كروت شكلهم واحد بـ [[auto-fit]] و [[auto-fill]]، بس ٣ كروت لأ. وارسم الأعمدة في الحالتين على عرض 1200.`, done: R`الشرح فيه إن الاتنين بيعملوا نفس عدد الأعمدة، والفرق إن fit بيقفل الأعمدة الفاضية لصفر وبيوزّع مكانها، والرسمة فيها [[384 384 384 0]] للـ fit و [[282 × 4]] للـ fill مع ٣ كروت.`, sol: R`**الرد النموذجي:**

~~~text الشرح
الاتنين بيحسبوا نفس عدد الأعمدة اللي تكفي في الصف، ولما الكروت تملا كل الأعمدة مفيش فرق خالص.
الفرق لما الكروت أقل من الأعمدة: auto-fit بيقفل العمود الفاضي لصفر ويدّي مكانه للباقيين، و auto-fill بيسيبه محجوز.
فـ ٣ كروت على 1200: fit بيفردهم على الصف كله، و fill بيسيب مكان عمود رابع فاضي في الآخر.
~~~

~~~text الرسمة على عرض 1200 و gap 24 و ٣ كروت
auto-fit:   [   384   ][   384   ][   384   ]  (العمود الرابع 0)
auto-fill:  [ 282 ][ 282 ][ 282 ][ فاضي 282 ]
~~~

والكود اللي قاس الأرقام:

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>fit</title>
<style>
  body { margin: 0; }
  .g { display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
  .g > div { background: #bfdbfe; }
</style>
</head>
<body>
<div class="g" id="g"></div>
<script>
  const n = Number(new URLSearchParams(location.search).get('n') ?? 3);
  document.querySelector('#g').innerHTML = '<div>كارت</div>'.repeat(n);
$__lt/script>
</body>
</html>
~~~

**الغلطة الشائعة:** تختبر بـ ٨ كروت بس، وتتفاجئ لما البيانات الحقيقية تبقى ٣. جرّب دايمًا بعدد قليل.

~~~text الناتج
٣ كروت، fit:   384px 384px 384px 0px
٣ كروت، fill:  282px 282px 282px 282px
٨ كروت، fit:   282px 282px 282px 282px
٨ كروت، fill:  282px 282px 282px 282px
~~~` },
          ],
          deep: {
            why: "شبكة الكروت (منتجات، كورسات، مقالات) موجودة في كل موقع. بدل 4 media queries بعدد أعمدة مختلف، سطر واحد بيخلي الشبكة تتأقلم مع أي عرض، حتى لو الشبكة جوه sidebar ضيق.",
            how: R`المتصفح بيحسب: كام عمود بعرض 250 (مع الـ gap) يدخلوا في العرض المتاح؟ لو 1000px و gap 24: 3 أعمدة (3×250 + 2×24 = 798)، و 4 مش هيدخلوا (1072). فبيعمل 3، والـ [[1fr]] بيوزّع الـ 202 الباقيين عليهم.

auto-fill بيعمل نفس الحسبة وبيسيب الأعمدة اللي ملهاش عناصر موجودة وفاضية. auto-fit بيصغّر الأعمدة الفاضية لصفر، فالـ 1fr بيوزّع مساحتها على العناصر الموجودة. لو العناصر كفاية تملا السطر، الاتنين زي بعض بالظبط.

[[minmax(250px, 1fr)]] لوحدها فيها مشكلة: لو الأب أضيق من 250 (موبايل صغير فيه padding)، العمود مش هيصغر ويعمل overflow. [[min(250px, 100%)]] بتحل ده. وفي Tailwind: [[grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))]]] (من غير مسافات).`,
            when: R`أي شبكة عناصر متشابهة عددها بيتغير. ولما عايز تتحكم بالظبط (3 على التابلت و 4 على الديسكتوب) استخدم breakpoints عادي: [[grid-cols-1 md:grid-cols-3 lg:grid-cols-4]].`,
            mistakes: R`auto-fit مع عنصر واحد بس فيتمطّ على الشاشة كلها وشكله غريب: حط [[max-width]] على الكارت أو استخدم fill. ونسيان [[min()]] فالموبايل الصغير يعمل scroll أفقي.`
          },
          teach: R`## سطر واحد بيقرر عدد الأعمدة لوحده

بدل ما تقول «٤ أعمدة»، بتقول «أقل عرض للعمود 250، واعمل أعمدة على قد ما يدخل». فتحنا المثال في Chrome على عروض مختلفة، وقرينا الأعمدة اللي المتصفح عملها من [[getComputedStyle(...).gridTemplateColumns]].

---

## ١. نفك القيمة من جوه لبرة

~~~text style.css
grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
~~~

### الخطوة ١: [[min(250px, 100%)]]

الأصغر من 250 ومن عرض الشبكة كلها. على شاشة عادية ده 250، وعلى شاشة أضيق من 250 بيبقى عرض الشبكة.

### الخطوة ٢: [[minmax(..., 1fr)]]

العمود أقل حاجة القيمة اللي فوق، وأكتر حاجة [[1fr]] (نصيبه من الفاضي).

### الخطوة ٣: [[repeat(auto-fit, ...)]]

بدل رقم ثابت، [[auto-fit]] بتقول: «احسب كام عمود بأقل عرض يدخلوا». والحسبة مع [[gap: 1.5rem]] (24px):

| العرض | كام عمود يدخل؟ | الأعمدة |
|---|---|---|
| 1000 | 3 × 250 + 2 × 24 = 798 يدخل، و 4 = 1072 لأ | 3 |
| 1200 | 4 × 250 + 3 × 24 = 1072 يدخل، و 5 = 1346 لأ | 4 |

وبعدين الفاضي يتوزع: على 1000 حطينا ٨ كروت، فطلع [[317.328px 317.328px 317.344px]] (الـ 202 الفاضيين اتقسموا على ٣، والكسور اتوزعت).

## ٢. الفرق بين [[auto-fit]] و [[auto-fill]]

جربنا **٣ كروت بس** على 1200، يعني السطر يساع ٤ والعناصر ٣:

| الكتابة | الأعمدة المتقاسة |
|---|---|
| [[auto-fit]] | 384px 384px 384px 0px |
| [[auto-fill]] | 282px 282px 282px 282px |

الاتنين عملوا ٤ أعمدة. [[auto-fill]] ساب العمود الرابع فاضي بعرضه (282)، و [[auto-fit]] قفله لصفر ووزّع مكانه على التلاتة: (1200 - 2 × 24) ÷ 3 = 384.

## ٣. ليه [[min(250px, 100%)]] مش [[250px]] بس؟

على شاشة عرضها 200:

| الكتابة | العمود | عرض الصفحة ([[scrollWidth]]) |
|---|---|---|
| [[minmax(min(250px, 100%), 1fr)]] | 200px | 200 |
| [[minmax(250px, 1fr)]] | 250px | 250 (scroll أفقي 50) |

العمود مبيصغرش عن أقل قيمة، فلو هي 250 والشاشة 200 يطلع برا.

## ٤. التاجات: [[repeat(auto-fill, minmax(120px, 1fr))]] مع [[gap: 0.5rem]]

حطينا ٣ تاجات بس:

| العرض | الأعمدة |
|---|---|
| 1000 | ٧ أعمدة × 136px |
| 1200 | ٩ أعمدة × 126.22px |

على 1000: ٧ × 120 + ٦ × 8 = 888 يدخل، و ٨ = 1016 لأ. فالتاجات التلاتة بعرض 136 والأربعة الباقيين فاضيين. ده المقصود: تاج قصير ميتمطّش على السطر كله.

## الخلاصة

- [[repeat(auto-fit, minmax(min(250px, 100%), 1fr))]] = كروت responsive من غير media query.
- [[auto-fit]] بيمطّ العناصر لما تبقى قليلة، و [[auto-fill]] بيسيب أعمدة فاضية.
- لو العناصر كفاية تملا السطر، الاتنين نفس النتيجة.
- [[min(..., 100%)]] بيحمي الشاشات الأضيق من أقل عرض.`,
          lines: [
            R`شبكة كروت (منتجات أو مقالات) عددها بيتغيّر، ومش عايزين media query.`,
            R`[[display: grid]] على الأب: الكروت خانات، والأعمدة هيحسبها المتصفح لوحده.`,
            R`أكبر عدد أعمدة كل واحد 250 على الأقل ويتمطّ. [[min(250px, 100%)]] عشان لو الشاشة أصغر من 250 الكارت ميطلعش برا.`,
            R`24px بين الكروت، وبتدخل في حسبة «كام عمود يدخل» قبل التوزيع.`,
            R`قفلة [[.cards]]، والتاجات جاية بعدها.`,
            R`شبكة تاجات: عناصر قصيرة مش عايزينها تتمطّ على السطر كله.`,
            R`نفس [[display: grid]]، بس المرة دي بـ [[auto-fill]].`,
            "fill: لو فيه 3 تاجات بس، هيفضلوا بعرض 120 تقريبًا والباقي أعمدة فاضية، مش هيتمطّوا على السطر كله.",
            R`8px بس بين التاجات لأنها صغيرة، وده بيخلي عدد الأعمدة أكبر.`,
            R`قفلة [[.tags]]، وكده المثال خلص.`
          ],
          sol: R`بـ 3 كروت على شاشة 1200: مع [[auto-fit]] الـ 3 كروت اتمطّوا وكل واحد حوالي 384px ومالين السطر كله. مع [[auto-fill]] كل كارت حوالي 282px وفيه خانة رابعة فاضية على الطرف. في DevTools هتلاقي [[grid-template-columns]] في Computed: [[384px 384px 384px 0px]] للـ fit (العمود الرابع اتقفل لصفر) و [[282px 282px 282px 282px]] للـ fill.

على عرض 200 مع [[min(250px, 100%)]]: كارت واحد في السطر بعرض 200 بالظبط، ومفيش scroll. بـ [[250px]] بس: الشبكة عرضها 250 أكبر من الشاشة، فالصفحة بقى فيها scroll أفقي 50px والكروت مقصوصة.

القاعدة اللي تطلع بيها: الفرق بين fit و fill بيبان بس لما الكروت أقل من اللي يملوا السطر. لو مشفتش فرق، غالبًا عندك كروت كفاية تملا السطر، قللهم.`
        },
        {
          cmd: "grid-template-areas",
          ref: [
            { t: "MDN: grid-template-areas", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas" },
          ],
          title: "ارسم الصفحة بأسماء وغيّر شكلها على الموبايل",
          desc: R`بدل أرقام الخطوط، بتسمّي كل جزء ([[grid-area: header]]) وترسم الـ layout بالكلام في [[grid-template-areas]]: كل string صف، وكل كلمة خانة.

والحلو إن على الموبايل بتغيّر الرسمة بس في media query، والـ HTML زي ما هو.`,
          example: R`.page { display: grid; gap: 1rem; grid-template-areas: "header" "main" "aside" "footer"; }
@media (min-width: 64rem) {
  .page {
    grid-template-columns: 1fr 300px;
    grid-template-areas:
      "header header"
      "main   aside"
      "footer footer";
  }
}
.page > header { grid-area: header; }
.page > main { grid-area: main; }
.page > aside { grid-area: aside; }
.page > footer { grid-area: footer; }`,
          try: R`غيّر الرسمة بحيث الـ aside يبقى على الناحية التانية ([["aside main"]]) من غير ما تلمس الـ HTML. وبعدين جرّب ترسم منطقة شكلها حرف L (نفس الاسم في خانات مش مستطيل) وشوف الـ layout كله بيبوظ.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[grid-template-areas: "header header" "main aside" "footer";]] والشكل على الديسكتوب رجع عمود واحد. لاقي الغلطة من غير ما تجرّب، وبعدين أكّد بـ [[CSS.supports()]].`, done: R`الصف التالت فيه كلمة واحدة والباقي كلمتين، فالقيمة كلها اترفضت: [[CSS.supports("grid-template-areas", '"header header" "main aside" "footer"')]] رجّعت [[false]]، وبعد [["footer footer"]] رجّعت [[true]] والـ layout رجع عمودين.`, sol: R`~~~css
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "header header"
    "main   aside"
    "footer footer";
}
~~~

~~~view 210 210 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } .layout { gap: 8px; } .layout > * { padding: 1rem; background: #e0e7ff; border-radius: 8px; }
.layout > header { grid-area: header; } .layout > main { grid-area: main; } .layout > aside { grid-area: aside; } .layout > footer { grid-area: footer; }
</style>
<style>
/* من الحل */
.layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "header header"
    "main   aside"
    "footer footer";
}
</style>
</head>
<body>
<div class="layout"><header>header</header><main>main</main><aside>aside</aside><footer>footer</footer></div>
</body>
</html>
~~~

والفحص من الـ Console:

~~~js
CSS.supports('grid-template-areas', '"header header" "main aside" "footer"');
CSS.supports('grid-template-areas', '"header header" "main aside" "footer footer"');
~~~

**الغلطة:** كل سطر في الرسمة لازم يبقى فيه نفس عدد الخلايا. الصف التالت فيه كلمة واحدة والباقي كلمتين، والقيمة مش بتتصلّح جزئيًا: السطر كله بيترفض، والعناصر بتبان كأن مفيش [[areas]] خالص، فبتبقى عمود واحد.

**ليه مفيش رسالة:** أخطاء CSS مبتظهرش في الـ Console. لكن [[CSS.supports]] أداة سريعة لسؤال المتصفح: القيمة دي سليمة ولا لأ؟ وفي DevTools، السطر متشطّب عليه.

**الغلطة الشائعة:** تعتبر إن [["footer"]] معناها «خد السطر كله». لازم تكتبها مرتين.

~~~text الناتج
الصف التالت كلمة واحدة: false
الصف التالت كلمتين:     true
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** holy grail لمجلة متخيلة: header و nav و main و aside و footer. على 1280 ٣ أعمدة ([[nav main aside]])، وعلى 768 عمودين والـ aside ينزل تحت الـ main، وعلى 360 عمود واحد. الـ HTML بالترتيب المنطقي ومش بيتغيّر.`, done: R`في التلات مقاسات الأجزاء في الأماكن المكتوبة (قيس [[left]] و [[top]] لكل جزء)، والـ footer تحت الكل، و Tab بيمشي header ثم nav ثم main ثم aside بنفس ترتيب الـ HTML، ومفيش scroll أفقي.`, sol: R`~~~live 290 350
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المجلة</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .page { display: grid; gap: 8px; grid-template-columns: minmax(0, 1fr); grid-template-areas: "header" "nav" "main" "aside" "footer"; }
  .page > * { padding: 12px; background: #f5f5f4; }
  .page > header { grid-area: header; }
  .page > nav { grid-area: nav; }
  .page > main { grid-area: main; }
  .page > aside { grid-area: aside; }
  .page > footer { grid-area: footer; }

  @media (min-width: 700px) {
    .page {
      grid-template-columns: 180px minmax(0, 1fr);
      grid-template-areas:
        "header header"
        "nav    main"
        "nav    aside"
        "footer footer";
    }
  }
  @media (min-width: 1100px) {
    .page {
      grid-template-columns: 200px minmax(0, 1fr) 240px;
      grid-template-areas:
        "header header header"
        "nav    main   aside"
        "footer footer footer";
    }
  }
</style>
</head>
<body>
<div class="page">
  <header><a href="#h">المجلة</a></header>
  <nav aria-label="الأقسام"><a href="#n">الأقسام</a></nav>
  <main><h1>المقال</h1><a href="#m">اقرا كمان</a></main>
  <aside aria-label="الأكثر قراءة"><a href="#a">الأكثر قراءة</a></aside>
  <footer><a href="#f">عن المجلة</a></footer>
</div>
</body>
</html>
~~~

**الميزة:** الـ HTML بالترتيب المنطقي، والرسمة بتتغيّر من CSS بس. وكل نقطة قطع بتغيّر الرسمة والأعمدة، مش أماكن العناصر.

- [[.page > header { grid-area: header; }]]: تربط العنصر باسمه.
- الموبايل هو الأساس، والأكبر بيتضاف.
- الـ [[nav]] مكتوب في صفين في رسمة 768، فبيفضل طوله قد الـ main والـ aside.

**ليه ترتيب Tab ثابت:** الكيبورد بيتبع ترتيب الـ HTML، مش الشكل. فده سبب إن الرسمة لازم تفضل قريبة من ترتيب الـ HTML.

**الغلطة الشائعة:** تستخدم [[order]] أو رسمة بعيدة جدًا عن الـ HTML، فالـ Tab ينط على الشاشة بشكل غريب.

~~~text الناتج
الأماكن (x , y):
           nav            main           aside          footer y
360        0 , 53         0 , 106        0 , 245        298
768        588 , 53       0 , 53         0 , 192        245
1280       1080 , 53      248 , 53       0 , 53         192

ترتيب Tab: header ثم nav ثم main ثم aside ثم footer
overflow: 360 = 0  768 = 0  1280 = 0
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** app shell لصيدلية متخيلة: [[grid-template-areas: "side top" "side main"]] على 1024 وطالع، والـ sidebar عرضه 240 وطوله الشاشة ([[height: 100dvh]] على الـ shell، مش min-height، عشان الـ main يقدر يعمل scroll لوحده)، والـ main لوحده بيعمل scroll بـ [[overflow: auto]]. تحت 1024 الـ sidebar يختفي والرسمة [["top" "main"]].`, done: R`على 1280 الـ sidebar من فوق لتحت والـ topbar جنبه فوق الـ main بس. لما تعمل scroll جوه الـ main الـ sidebar والـ topbar مبيتحركوش. على 768 و 360 الـ topbar فوق والمحتوى تحته، ومفيش scroll أفقي.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصيدلية</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .shell {
    height: 100dvh;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas: "top" "main";
  }
  .side { grid-area: side; display: none; background: #134e4a; color: #fff; padding: 16px; }
  .top { grid-area: top; padding: 12px 16px; border-block-end: 1px solid #e4e4e7; }
  .main { grid-area: main; overflow: auto; padding: 16px; }

  @media (min-width: 1024px) {
    .shell {
      grid-template-columns: 240px minmax(0, 1fr);
      grid-template-areas:
        "side top"
        "side main";
    }
    .side { display: block; }
  }
</style>
</head>
<body>
<div class="shell">
  <aside class="side" aria-label="القايمة">القايمة</aside>
  <header class="top">صيدلية النور</header>
  <main class="main" tabindex="0" id="m"><h1>الطلبات</h1></main>
</div>
<script>
  document.querySelector('#m').insertAdjacentHTML('beforeend', '<p>طلب جديد</p>'.repeat(80));
$__lt/script>
</body>
</html>
~~~

**ليه** [[height]] **مش** [[min-height]]**:** [[min-height]] بتسمح للـ shell يطول مع المحتوى، فالـ main بيتمد بدل ما يعمل scroll، والصفحة كلها هي اللي بتتحرك والـ sidebar معاها. [[height: 100dvh]] بتدّي الصف [[1fr]] طول محدد، وده اللي بيخلي [[overflow: auto]] يشتغل.

- [[minmax(0, 1fr)]] في الصفوف: تسمح للصف يصغر عن محتواه.
- [[overflow: auto]] على الـ main: الـ scroll جواه بس.
- [[tabindex="0"]]: عشان اللي بالكيبورد يقدر يعمل scroll.
- تحت 1024: [[.side]] مخفي، والرسمة [["top" "main"]].

**الغلطة الشائعة:** تحط الـ [[.side]] في رسمة مفيهاش اسم [[side]]. الـ grid بيعمل خانة ضمنية، والشكل يبوظ. [[display: none]] بيشيله من الشبكة.

~~~text الناتج
على 1280×700:
الـ sidebar: x=1040 عرض=240 طول=700
الـ topbar جنبه: x=0 عرض=1040
بعد scroll الـ main بـ 500: y الـ sidebar = 0   y الـ topbar = 0   scrollTop = 500
scrollHeight للصفحة = 700

نفس الصفحة بـ min-height: 100dvh:
scrollHeight للصفحة = 3124   والـ main بيعمل scroll: false

على 768: display الـ sidebar = none   overflow = 0px
على 360: display الـ sidebar = none   overflow = 0px
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** layout مكتوب بأرقام خطوط ([[grid-column: 1 / 3]] و [[grid-row: 2]] لكل جزء). حوّله لأسماء بـ [[grid-template-areas]] من غير ما الشكل يتغيّر بكسل واحد.`, done: R`قبل وبعد: [[getBoundingClientRect()]] لكل جزء نفس الأرقام على 1280 و 360، و grep على الـ CSS الجديد مفيهوش [[grid-column:]] ولا [[grid-row:]] بأرقام.`, sol: R`قبل:

~~~css before.css
.page { display: grid; grid-template-columns: 200px 1fr; gap: 8px; }
.head { grid-column: 1 / 3; grid-row: 1; }
.side { grid-column: 1; grid-row: 2; }
.body { grid-column: 2; grid-row: 2; }
.foot { grid-column: 1 / 3; grid-row: 3; }
@media (max-width: 600px) {
  .page { grid-template-columns: 1fr; }
  .head, .side, .body, .foot { grid-column: 1; grid-row: auto; }
}
~~~

بعد:

~~~css after.css
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 8px;
  grid-template-areas:
    "head head"
    "side body"
    "foot foot";
}
.head { grid-area: head; }
.side { grid-area: side; }
.body { grid-area: body; }
.foot { grid-area: foot; }
@media (max-width: 600px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas: "head" "side" "body" "foot";
  }
}
~~~

والصفحة:

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصفحة</title>
<link rel="stylesheet" href="after.css">
</head>
<body>
<div class="page">
  <header class="head">الراس</header>
  <aside class="side" aria-label="جانبي">الجانب</aside>
  <main class="body"><h1>المحتوى</h1></main>
  <footer class="foot">الآخر</footer>
</div>
</body>
</html>
~~~

~~~view 150 180 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصفحة</title>
<style>
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 8px;
  grid-template-areas:
    "head head"
    "side body"
    "foot foot";
}
.head { grid-area: head; }
.side { grid-area: side; }
.body { grid-area: body; }
.foot { grid-area: foot; }
@media (max-width: 600px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-areas: "head" "side" "body" "foot";
  }
}
</style>
</head>
<body>
<div class="page">
  <header class="head">الراس</header>
  <aside class="side" aria-label="جانبي">الجانب</aside>
  <main class="body"><h1>المحتوى</h1></main>
  <footer class="foot">الآخر</footer>
</div>
</body>
</html>
~~~

**ليه أوضح:** الرسمة شكلها زي الصفحة نفسها، فأي حد يقراها يفهم الـ layout من غير حساب خطوط. وفي الموبايل كنا بنكرر ٤ عناصر عشان نلغي الأرقام، دلوقتي رسمة واحدة.

**الغلطة الشائعة:** تنسى [[grid-template-columns]] في الـ media query، فالرسمة بعمود واحد والأعمدة لسه اتنين، والعمود التاني يفضل فاضي.

~~~text الناتج
قبل وبعد متطابقين (x,y,w,h لكل جزء):
1280: أيوه
360:  أيوه

الأرقام على 1280:
.head 8,8,1264,18
.side 1072,34,200,79.88
.body 8,34,1056,79.88
.foot 8,121.88,1264,18
grep "grid-column:\|grid-row:" after.css: 0 نتيجة
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**اقرا وتوقّع:** [[grid-template-areas: "a a ." "b c c"]] مع [[grid-template-columns: 1fr 1fr 1fr]]. أنهي خانة فاضية؟ وعرض [[c]] قد كام عمود؟ وبعدين شغّل «Show area names» في DevTools › Layout.`, done: R`الخانة الفاضية الصف الأول العمود التالت، و [[a]] عمودين، و [[b]] عمود، و [[c]] عمودين. والأسماء اللي DevTools رسمها فوق الصفحة طابقت توقعك.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الرسمة</title>
<style>
  body { margin: 0; }
  .g {
    display: grid;
    width: 600px;
    grid-template-columns: 1fr 1fr 1fr;
    grid-template-rows: 40px 40px;
    grid-template-areas: "a a ." "b c c";
  }
  .a { grid-area: a; background: #bfdbfe; }
  .b { grid-area: b; background: #bbf7d0; }
  .c { grid-area: c; background: #fde68a; }
</style>
</head>
<body>
<div class="g"><div class="a">a</div><div class="b">b</div><div class="c">c</div></div>
</body>
</html>
~~~

**الإجابة:** النقطة [[.]] معناها خلية فاضية. فالفاضية الصف الأول، العمود التالت. و [[a]] عمودين، و [[b]] عمود، و [[c]] عمودين.

وفي RTL العمود الأول على اليمين، فالفاضي هيبان شمال.

**إزاي تشوفها:** DevTools، تاب Layout، واختار الشبكة في Grid overlays، وعلّم «Show area names». الأسماء هتترسم فوق الصفحة.

**الغلطة الشائعة:** تعتقد إن الرسمة لازم تبقى مستطيلات متصلة بأي شكل. كل اسم لازم يكوّن مستطيل واحد، وشكل L بيرفض السطر كله.

~~~text الناتج
عرض 600، كل عمود 200 (في rtl من اليمين):
a: من x=200 بعرض 400   (عمودين)
b: من x=400 بعرض 200   (عمود)
c: من x=0 بعرض 400   (عمودين)
العمود الفاضي: من x=0 لـ 200، صف أول

رسمة L: CSS.supports = false
~~~` },
          ],
          deep: {
            why: "لما الـ layout بيتغير كتير بين الموبايل والديسكتوب، أرقام الخطوط بتبقى صعبة تتقري وتتعدل. الرسمة بالأسماء بتخلي الـ CSS نفسه شبه الـ wireframe: تقراه تفهم الصفحة شكلها إيه.",
            how: R`كل string في [[grid-template-areas]] صف، وكل كلمة فيه عمود. نفس الاسم في خانات جنب بعض = العنصر بياخدهم كلهم. لازم المنطقة تبقى مستطيل: شكل L أو خانات مش متلاصقة بيخلي الخاصية كلها invalid وتتجاهل. و [[.]] = خانة فاضية.

عدد الكلمات في كل string لازم يبقى واحد. ومقاسات الأعمدة من [[grid-template-columns]]، والرسمة بتقول بس مين فين.

الترتيب البصري بيتغير بس ترتيب الـ HTML لأ، وقارئ الشاشة والـ Tab بيمشوا على ترتيب الـ HTML. فخلي ترتيب الـ HTML هو الترتيب المنطقي (هيدر، محتوى، جانبي، فوتر)، والـ areas تغيّر الشكل بس.

Tailwind مفيهوش utility للـ areas، فبتكتبها arbitrary property أو في CSS عادي، أو بتستخدم [[col-span-*]] و [[order-*]] بدالها.`,
            when: "الـ layout الرئيسي للصفحة، أو داشبورد أجزاءه بتتنقل بين المقاسات.",
            mistakes: "تغيّر الترتيب بالـ areas لحد ما الترتيب البصري يبقى عكس الـ HTML خالص، فمستخدم الكيبورد يلاقي الـ focus بينط. وعدد كلمات مختلف في الصفوف فالقاعدة كلها تتجاهل من غير أي error."
          },
          teach: R`## بترسم الصفحة بالكلام

[[grid-template-areas]] بتاخد strings: كل string صف، وكل كلمة جواه خانة. وكل عنصر بيتقاله اسمه بـ [[grid-area]]، فيروح للخانات اللي عليها اسمه. فتحنا المثال على عرض 600 (موبايل) و 1200 (ديسكتوب)، وجواه [[<header>]] و [[<main>]] و [[<aside>]] و [[<footer>]] بالترتيب ده في الـ HTML.

---

## ١. الموبايل (السطر الأول)

~~~text style.css
.page { display: grid; gap: 1rem; grid-template-areas: "header" "main" "aside" "footer"; }
~~~

٤ strings = ٤ صفوف، وكل string فيه كلمة واحدة = عمود واحد. يعني الأجزاء فوق بعض.

~~~text الناتج (عرض 600)
header  top: 0     width: 600
main    top: 34    width: 600
aside   top: 68    width: 600
footer  top: 102   width: 600
~~~

كل جزء ارتفاعه 18 (سطر كلام)، و 16 gap بين كل واحد واللي بعده.

## ٢. الـ media query

~~~text style.css
@media (min-width: 64rem) {
  .page {
    grid-template-columns: 1fr 300px;
    grid-template-areas:
      "header header"
      "main   aside"
      "footer footer";
  }
}
~~~

- [[@media (min-width: 64rem)]]: القواعد جوه تشتغل بس لما الشاشة 64 × 16 = 1024 أو أكتر.
- [[1fr 300px]]: عمودين، الثاني 300 ثابت.
- الرسمة: ٣ صفوف × عمودين. [[header header]] = الهيدر في الخانتين. والمسافات الزيادة في [["main   aside"]] للتنظيم بس، المتصفح بيعتبر أي عدد مسافات فاصل.

## ٣. ربط العناصر بالأسماء

~~~text style.css
.page > header { grid-area: header; }
.page > main { grid-area: main; }
.page > aside { grid-area: aside; }
.page > footer { grid-area: footer; }
~~~

[[.page > header]] = الـ header اللي ابن مباشر لـ [[.page]]. و [[grid-area: header]] بتقوله «مكانك الخانات اللي اسمها header».

~~~text الناتج (عرض 1200)
grid-template-columns: 884px 300px
header  left: 0     width: 1200
main    left: 0     width: 884
aside   left: 900   width: 300
footer  left: 0     width: 1200
~~~

1200 - 300 - 16 = 884 للـ main.

---

## التجربة الأولى: نبدّل الأماكن

| اللي غيّرناه | main | aside |
|---|---|---|
| الرسمة بس [["aside main"]] | left 900، عرض 300 | left 0، عرض 884 |
| الرسمة + [[300px 1fr]] (الـ solCode) | left 316، عرض 884 | left 0، عرض 300 |

مع الرسمة بس، الـ aside اتنقل فعلًا بس أخد العمود العريض، لأن العرض مربوط بمكان العمود مش بالاسم. لازم تقلب الأعمدة كمان.

## التجربة التانية: منطقة شكلها L

غيّرنا قيمة الـ areas جوه الـ media query لـ [["main aside" "main main"]]: main واخد خانة فوق وخانتين تحت، يعني مش مستطيل. سألنا المتصفح بـ [[CSS.supports()]] (دالة بترجع true لو القيمة صالحة):

~~~text الناتج
CSS.supports("grid-template-areas", '"main aside" "main main"')    false
CSS.supports("grid-template-areas", '"main aside" "main footer"')  true
~~~

القيمة اترفضت، فالمتصفح رجع للرسمة بتاعة الموبايل والأعمدة لسه [[884px 300px]]: الأربع أجزاء فوق بعض، كل واحد عرضه 884، والعمود الـ 300 فاضي على الجنب.

## الخلاصة

- كل string صف، وكل كلمة خانة، و [[.]] خانة فاضية.
- كل منطقة لازم تبقى مستطيل، وكل الصفوف بنفس عدد الكلمات، وإلا القيمة كلها بتترفض من غير error.
- عرض الأعمدة من [[grid-template-columns]]، والرسمة بتقول بس مين فين.
- الترتيب في الـ HTML هو اللي الكيبورد وقارئ الشاشة بيمشوا عليه، فخليه منطقي.`,
          lines: [
            "على الموبايل: عمود واحد، والأجزاء فوق بعض بالترتيب ده.",
            R`القواعد اللي جوه تشتغل بس من 1024px وطالع (64 × 16)، وتغطي على رسمة الموبايل.`,
            R`نفس العنصر [[.page]]: بنغيّر الرسمة والأعمدة بس، والـ HTML زي ما هو.`,
            "عمودين: المحتوى ياخد الباقي، والجانبي 300.",
            R`والرسمة الجديدة: ٣ strings جايين في السطور اللي بعده، كل string صف.`,
            "الصف الأول: الهيدر واخد العمودين.",
            "الصف التاني: المحتوى والجانبي جنب بعض. المسافات للتنظيم بس.",
            "الصف التالت: الفوتر واخد العمودين.",
            "قفلة .page.",
            "قفلة الـ media query.",
            "الهيدر اسمه header في الرسمة.",
            R`المحتوى بيروح للخانات اللي عليها [[main]] في الرسمة.`,
            R`الجانبي بيروح للخانات اللي عليها [[aside]]، ومكانه بيتغيّر مع الرسمة بس.`,
            R`الفوتر بيروح لخانات [[footer]]، واخد العمودين في الرسمة الكبيرة.`
          ],
          sol: R`الحل إنك تغيّر الرسمة بس، مع عكس الأعمدة كمان. لو غيّرت [[main aside]] لـ [[aside main]] بس، الـ aside هيروح فعلًا للناحية التانية، بس هيبقى هو العريض (العمود [[1fr]]) والـ main محشور في الـ 300px، لأن عرض الأعمدة مرتبط بمكانها مش بالاسم. عشان كده لازم تقلب [[grid-template-columns]] لـ [[300px 1fr]] (الحل تحت).

شكل L زي [["main aside" "main main"]]: المتصفح بيرفض الـ declaration كلها. في Styles هتلاقيها متشطّب عليها وجنبها علامة تحذير (Invalid property value)، والـ layout بيرجع للرسمة بتاعة الموبايل (عمود واحد) رغم إن الشاشة كبيرة، وعمود الـ 300px بيبقى فاضي على الجنب. كل منطقة لازم تبقى مستطيل (عمود واحد متصل أو صف أو مربع)، فـ [["main aside" "main footer"]] مثلًا تنفع لأن main مستطيل طولي.`,
          solCode: R`@media (min-width: 64rem) {
  .page {
    grid-template-columns: 300px 1fr;
    grid-template-areas:
      "header header"
      "aside  main"
      "footer footer";
  }
}`
        },
        {
          cmd: "subgrid",
          ref: [
            { t: "MDN: grid-template-columns", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns" },
            { t: "MDN: grid-template-rows", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-rows" },
            { t: "MDN: row-gap", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/row-gap" },
          ],
          title: "كروت أجزاؤها على نفس الخط: subgrid",
          desc: R`كروت أسعار جنب بعض: الأول وصفه سطر، والتاني وصفه ٣ سطور. كل كارت grid لوحده، فالعنوان والوصف والمميزات والزرار كل واحد بيبدأ من مكان مختلف في كل كارت، والصف كله شكله مايل.

[[grid-template-rows: subgrid]] بيخلي الكارت **ميعملش صفوف بتاعته**، ويستخدم صفوف الأب. فالكارت بياخد ٤ صفوف من الشبكة الكبيرة ([[grid-row: span 4]])، وكل جزء جواه بيقع في صف منهم، والصف بيتمطّ قد أطول جزء في كل الكروت اللي جنب بعض. النتيجة: كل الأجزاء على نفس الخط.

ونفس الفكرة للأعمدة: [[grid-template-columns: subgrid]] في فورم كل سطر فيه div، فالـ labels كلها تبقى عمود واحد بعرض أطول label. و Tailwind: [[grid-rows-subgrid]] و [[grid-cols-subgrid]] و [[row-span-4]].`,
          example: R`<section class="plans">
  <article class="plan">
    <h3>بداية</h3>
    <p>للي لسه بادئ.</p>
    <ul><li>مشروع واحد</li><li>دعم بالإيميل</li></ul>
    <a href="/signup?plan=start">اشترك</a>
  </article>
</section>
<style>
  .plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); gap: 1rem; }
  .plan { display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: 0.5rem; }
  .form { display: grid; grid-template-columns: max-content 1fr; gap: 0.5rem 1rem; }
  .form .row { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; }
</style>
<article className="row-span-4 grid grid-rows-subgrid gap-y-2">...</article>`,
          try: R`اعمل ٣ كروت بوصف وطول مميزات مختلفين. شغّل DevTools › Elements واضغط شارة [[subgrid]] جنب الكارت: هيرسملك خطوط الأب جوه الكارت. وبعدين امسح [[grid-row: span 4]] بس وشوف الأجزاء راحت فين.`,
          flag: "script",
          deep: {
            why: R`كروت الأسعار والمنتجات والمقالات جنب بعض في كل موقع، والمحتوى بتاعها عمره ما بيبقى نفس الطول. من غير subgrid الحلول كانت: ارتفاع ثابت للوصف (والكلام الطويل يتقص أو يطلع برا)، أو [[margin-top: auto]] على الزرار (الزرار بيتظبط بس والمميزات لأ)، أو JavaScript بيقيس ويساوي الارتفاعات. subgrid بيحلها بسطرين CSS ومن غير أرقام.`,
            how: R`grid عادي جوه grid = شبكتين مالهمش علاقة ببعض: كل كارت بيحسب صفوفه من محتواه هو بس. [[subgrid]] بيقول للشبكة اللي جوه: «متعملش tracks، استعمل tracks الأب في المكان اللي انتي واخداه». عشان كده لازم الكارت ياخد من الأب عدد صفوف قد عدد أجزاءه بالظبط ([[grid-row: span 4]] لأربع أجزاء)، والأب هو اللي بيحسب ارتفاع كل صف: أطول عنوان، وأطول وصف، وأطول قايمة، في كل الكروت اللي في نفس الصف بتاعه.

الـ gap: الـ subgrid بيورث gap الأب، ولو كتبت [[row-gap]] عليه بيغطي عليه **جوه الكارت بس**، والمسافة بين الكروت نفسها بتفضل gap الأب. والـ padding والـ border بتوع الكارت بيتحسبوا كمان، فالأجزاء بتفضل جوه حدوده.

الأجزاء الزيادة: subgrid **مبيعملش صفوف ضمنية** (implicit). لو الكارت فيه ٥ أجزاء و [[span 4]]، الخامس بيتحط فوق الرابع في نفس الصف بدل ما يعمل صف جديد. ونفس الكلام لو نسيت الـ span خالص: الأربعة فوق بعض في صف واحد.

الاتجاه: subgrid ممكن يبقى للصفوف بس، أو للأعمدة بس، أو الاتنين. وفي RTL العمود الأول على اليمين زي أي grid.

الدعم: Baseline من 2023 (Firefox 71 و Safari 16 و Chrome و Edge 117، من MDN و caniuse). لمتصفح قديم: [[@supports not (grid-template-rows: subgrid)]] وجواه [[display: flex; flex-direction: column]] و [[margin-top: auto]] على الزرار، فالشكل يبقى مقبول من غير ما يتصف.`,
            when: R`أي مجموعة كروت جنب بعض أجزاؤها لازم تتصف: أسعار، ومنتجات بعنوان وسعر، ومقالات بصورة وعنوان وتاريخ، وكروت فريق. وفورم أو جدول وصف (dl) كل سطر فيه wrapper وعايز الأعمدة متصفة. ومش محتاجه لو الكروت تحت بعض في عمود واحد (مفيش حاجة تتصف معاها).`,
            mistakes: R`تنسى [[grid-row: span 4]] فالأجزاء تتراكب فوق بعض. الـ span أقل من عدد الأجزاء فالأخير يركب على اللي قبله. تحط wrapper زيادة (div حوالين الوصف والمميزات) فبيبقوا جزء واحد في صف واحد. تفتكر الكروت في صفين مختلفين هتتصف مع بعض (لأ: كل صف من الأب ليه tracks بتاعته). و [[display: contents]] كبديل قديم: بيشيل صندوق الكارت (مفيش border ولا خلفية) وكان بيبوّظ الـ accessibility في متصفحات كتير.`
          },
          teach: R`## المشكلة: كل كارت بيحسب صفوفه لوحده

عملنا معمل صغير: ٣ كروت أسعار جنب بعض في صفحة rtl، وكل كارت فيه ٤ أجزاء: عنوان، ووصف، وقايمة مميزات، وزرار. الوصف في الكارت التاني سطرين، والمميزات فيه ٤ بدل ٢ و ٣. كل كارت عليه [[padding: 1rem]] وحد 1px، والصفحة [[padding: 16px]]. فتحناه في Chrome على ويندوز بعروض 1280 و 768 و 360، وقسنا [[top]] كل جزء بـ [[getBoundingClientRect()]].

---

## ١. من غير subgrid (الحل القديم)

الكارت [[display: flex; flex-direction: column]] والزرار [[margin-top: auto]]:

~~~text الناتج (عرض 1280، top لكل جزء)
            عنوان   وصف     مميزات   زرار
كارت ١      33      69.08   101.08   229.08
كارت ٢      33      69.08   125.08   229.08
كارت ٣      33      69.08   101.08   229.08
~~~

الزرار اتصف (بفضل [[margin-top: auto]] والـ grid اللي بيمطّ الكروت لنفس الطول)، بس المميزات في الكارت التاني بادية 24px تحت التانيين: الوصف بتاعه سطرين.

## ٢. الشبكة الكبيرة

~~~css style.css
.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr)); gap: 1rem; }
~~~

نفس شبكة الكروت بتاعة درس [[auto-fit و minmax]]: أعمدة 16rem على الأقل، وعلى 1280 بتبقى ٣ أعمدة. والصفوف هنا مش متعرّفة، فالمتصفح بيعملها لوحده (implicit rows).

## ٣. [[.plan { display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: 0.5rem; }]]

- [[display: grid]]: الكارت نفسه grid.
- [[grid-row: span 4]]: الكارت ياخد ٤ صفوف من الشبكة الكبيرة، صف لكل جزء.
- [[grid-template-rows: subgrid]]: متعملش صفوف جديدة، استعمل الـ ٤ دول. فالعنوان في صف ١، والوصف في صف ٢، وهكذا.
- [[row-gap: 0.5rem]]: المسافة بين الأجزاء جوه الكارت 8px بدل 16 بتاعة الأب.

~~~text الناتج (عرض 1280، من top لـ bottom)
            عنوان          وصف              مميزات            زرار
كارت ١      33 - 61.08     69.08 - 117.08    125.08 - 221.08    229.08 - 269.08
كارت ٢      33 - 61.08     69.08 - 117.08    125.08 - 221.08    229.08 - 269.08
كارت ٣      33 - 61.08     69.08 - 117.08    125.08 - 221.08    229.08 - 269.08
~~~

- التلات كروت نفس الأرقام بالظبط في كل جزء.
- صف الوصف 48 (سطرين، قد أطول وصف)، وصف المميزات 96 (٤ عناصر × 24، قد أطول قايمة).
- بين كل جزء واللي بعده 8: 61.08 لـ 69.08.

ومن غير [[row-gap: 0.5rem]] جربنا: المسافة بقت 16 (ورثها من الأب)، وكل كارت طوله زاد من 270 لـ 294.

## ٤. على مقاسات تانية

| العرض | الكروت في الصف | اللي حصل |
|---|---|---|
| 1280 | ٣ | التلاتة متصفين، وطول كل كارت 270 |
| 768 | ٢ | الأول والتاني متصفين (270)، والتالت في صف لوحده بطول 222 |
| 360 | ١ | كل كارت لوحده: 198 و 270 و 222، زي من غير subgrid بالظبط |

الكروت بتتصف مع اللي **في نفس الصف** بس، لأن كل صف من الشبكة الكبيرة ليه ٤ tracks بتوعه.

## ٥. الفورم: [[.form .row { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; }]]

~~~html index.html
<form class="form">
  <div class="row"><label for="n">الاسم</label><input id="n"></div>
  <div class="row"><label for="e">الإيميل الشخصي</label><input id="e"></div>
  <div class="row"><label for="p">الموبايل</label><input id="p"></div>
</form>
~~~

- [[.form]]: عمودين، الأول [[max-content]] (قد أعرض label) والتاني الباقي.
- [[grid-column: 1 / -1]]: كل [[.row]] واخد العمودين.
- [[grid-template-columns: subgrid]]: الـ label والـ input جوه الـ row بيقعدوا في عمودين الفورم نفسه.

~~~text الناتج (عرض 1280، الحافة اليمين لكل input)
من غير subgrid (الـ row عليه flex):   1211.92   1142.08   1195.89
بـ subgrid:                          1142.08   1142.08   1142.08
~~~

من غير subgrid كل input بيبدأ بعد الـ label بتاعه، فالتلاتة مايلين. بـ subgrid التلاتة بيبدأوا من نفس الخط، وعمود الـ labels بعرض «الإيميل الشخصي» (الأطول).

---

## التجربة: امسح [[grid-row: span 4]] بس

~~~text الناتج (عرض 1280، top: عنوان / وصف / مميزات / زرار)
كارت ١   33 / 33 / 33 / 89
~~~

الكارت لسه subgrid، بس واخد صف واحد. الـ subgrid مبيعملش صفوف زيادة، فالعنوان والوصف والمميزات اتحطوا **فوق بعض في نفس الصف**، والزرار ظاهر لوحده تحت لأن عليه [[align-self: end]]. ده أشهر غلط، وشكله زي كلام متراكب.

## الخلاصة

| الكتابة | معناها |
|---|---|
| [[grid-template-rows: subgrid]] | استعمل صفوف الأب بدل ما تعمل صفوف |
| [[grid-row: span 4]] | لازم: عدد الصفوف = عدد الأجزاء |
| [[row-gap]] على الكارت | المسافة جوه الكارت بس، والأب بيحتفظ بتاعته بين الكروت |
| [[grid-template-columns: subgrid]] | نفس الفكرة للأعمدة: labels متصفة |
| [[grid-rows-subgrid row-span-4]] | نفس الكلام في Tailwind |

- الكروت بتتصف مع اللي في نفس الصف بس.
- جزء زيادة عن الـ span بيركب على اللي قبله، فاعدّ الأجزاء.
- متحطش wrapper حوالين أجزاء عايزها تتصف لوحدها.`,
          lines: [
            R`شبكة الكروت: الأب اللي هيعمل الأعمدة والصفوف للكل.`,
            R`كارت واحد (وفي المعمل ٣)، [[<article>]] لأنه محتوى قايم بذاته.`,
            R`الجزء الأول: اسم الباقة، وهيقع في صف ١ من صفوف الأب.`,
            R`الجزء التاني: الوصف، وطوله بيختلف من كارت للتاني.`,
            R`الجزء التالت: المميزات، وعددها كمان بيختلف، والقايمة كلها جزء واحد.`,
            R`الجزء الرابع: زرار الاشتراك، ولينك عادي لصفحة التسجيل.`,
            R`قفلة الكارت: ٤ أجزاء بالظبط، ودا الرقم اللي هيتكتب في [[span 4]].`,
            R`قفلة الشبكة، وبعدها الـ CSS.`,
            R`بداية الـ CSS، وكل سطر فيه قاعدة لعنصر واحد.`,
            R`أعمدة 16rem على الأقل (أو عرض الشبكة لو أضيق)، والصفوف بيعملها المتصفح لوحده.`,
            R`الكارت ياخد ٤ صفوف من الأب ويستعملهم هما بدل صفوف جديدة، و 8px بين أجزاءه.`,
            R`فورم بعمودين: labels بعرض أطول واحد فيهم، والحقول تاخد الباقي.`,
            R`كل سطر في الفورم واخد العمودين، وبيستعمل أعمدة الفورم نفسها جواه.`,
            R`قفلة الـ [[<style>]]، والسطر الجاي نفس الكارت بـ Tailwind.`,
            R`نفس الكارت في React و Tailwind: [[row-span-4]] و [[grid-rows-subgrid]] و [[gap-y-2]] (= 0.5rem).`
          ],
          sol: R`من غير subgrid (أو قبل ما تضيفه): العناوين على خط واحد، بس الوصف الطويل بيزق مميزات الكارت بتاعه لتحت، فقوايم المميزات مش على نفس الخط. بعد [[grid-template-rows: subgrid]] و [[grid-row: span 4]]: كل جزء على نفس الخط في كل الكروت اللي في الصف، وفي المعمل على 1280 الأرقام كانت 33 و 69.08 و 125.08 و 229.08 في التلات كروت.

شارة [[subgrid]] في Elements بترسم خطوط الصفوف جوه الكارت، وهتلاقيها نفس خطوط الكارت اللي جنبه.

لما تمسح [[grid-row: span 4]]: العنوان والوصف والمميزات بيتراكبوا فوق بعض في أول الكارت (في المعمل الـ top بتاعهم كلهم 33)، لأن الـ subgrid واخد صف واحد ومبيعملش صفوف زيادة. لو اتراكبوا وانت لسه كاتب الـ span، عدّ الأجزاء: غالبًا عندك جزء زيادة أو wrapper.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كارت عليه [[grid-template-rows: subgrid]] و [[grid-row: span 3]] وجواه ٤ أجزاء. الجزء الرابع هيروح فين؟ اكتب توقعك وبعدين قيس الـ [[top]] بتاع الأربعة.`, done: R`الرابع بيتحط في نفس الصف التالت فوق التالت (نفس الـ [[top]])، مش في صف جديد، لأن الـ subgrid مبيعملش صفوف ضمنية. والحل [[span 4]].`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>subgrid</title>
<style>
  body { margin: 0; }
  .g { display: grid; grid-auto-rows: 40px; gap: 8px; }
  .card { display: grid; grid-template-rows: subgrid; grid-row: span 3; }
  .card > div { background: rgb(15 118 110 / .3); }
</style>
</head>
<body>
<div class="g">
  <div class="card">
    <div id="a">١</div><div id="b">٢</div><div id="c">٣</div><div id="d">٤</div>
  </div>
</div>
</body>
</html>
~~~

**الإجابة:** الرابع بيتحط في نفس الصف التالت فوق التالت. [[subgrid]] معناها «استخدم صفوف الأب»، والكارت واخد ٣ صفوف بس. وعلى عكس أي grid عادي، الـ subgrid مبيعملش صفوف ضمنية جديدة، فمفيش مكان تاني للرابع.

**الحل:** [[grid-row: span 4]]، يعني عدد الأجزاء لازم يطابق الـ span.

**الغلطة الشائعة:** تزوّد جزء للكارت وتنسى تغيّر الـ span، فجزئين يبانوا فوق بعض، ومن غير أي خطأ.

~~~text الناتج
span 3:  top = 0 , 48 , 96 , 96
span 4:  top = 0 , 48 , 96 , 144
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة أسعار لنادي رياضي متخيل: ٣ باقات (اسم، وسعر، ووصف، ومميزات، وزرار)، والوسطانية مميزة بـ badge «الأشهر» وحد ملوّن، والأجزاء متصفة بـ subgrid.`, done: R`على 1280 الزراير التلاتة ليهم نفس [[top]]، والأسعار كمان. على 768 الأولى والتانية متصفين والتالتة لوحدها. على 360 الباقات فوق بعض ومفيش scroll أفقي. والـ badge جوه الكارت مش جزء زيادة بيبوّظ الـ span (حطه absolute أو جوه جزء الاسم).`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>النادي</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .plans { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); max-width: 1000px; margin-inline: auto; }
  .plan {
    display: grid;
    grid-row: span 5;
    grid-template-rows: subgrid;
    row-gap: 8px;
    position: relative;
    padding: 20px;
    border: 2px solid #d4d4d8;
    border-radius: 12px;
  }
  .plan h2, .plan p, .plan ul { margin: 0; }
  .plan__price { font-size: 1.75rem; font-weight: 700; }
  .plan__cta { align-self: end; padding: 10px; text-align: center; background: #0f766e; color: #fff; border-radius: 8px; text-decoration: none; }
  .plan--best { border-color: #0f766e; }
  .plan__badge { position: absolute; top: -12px; inset-inline-start: 16px; padding: 0 8px; background: #0f766e; color: #fff; border-radius: 999px; font-size: .75rem; }
</style>
</head>
<body>
<main>
<h1>الباقات</h1>
<section class="plans" aria-label="الباقات">
  <article class="plan">
    <h2>أساسي</h2>
    <p class="plan__price">٥٠٠ ج</p>
    <p>للي بيبدأ.</p>
    <ul><li>الصالة</li></ul>
    <a class="plan__cta" href="#a">اشترك في الأساسي</a>
  </article>
  <article class="plan plan--best">
    <span class="plan__badge">الأشهر</span>
    <h2>ذهبي</h2>
    <p class="plan__price">٩٠٠ ج</p>
    <p>الباقة اللي معظم الأعضاء بيختاروها عشان فيها الحصص والمتابعة.</p>
    <ul><li>الصالة</li><li>الحصص</li><li>متابعة شهرية</li></ul>
    <a class="plan__cta" href="#b">اشترك في الذهبي</a>
  </article>
  <article class="plan">
    <h2>سنوي</h2>
    <p class="plan__price">٧٥٠٠ ج</p>
    <p>وفّر شهرين.</p>
    <ul><li>الصالة</li><li>الحصص</li></ul>
    <a class="plan__cta" href="#c">اشترك في السنوي</a>
  </article>
</section>
</main>
</body>
</html>
~~~

**الفخ هنا:** الـ badge. لو كان جزء عادي، الكارت يبقى ٦ أجزاء و [[span 5]]، فيحصل زي التمرين اللي فات. عشان كده [[position: absolute]]، فبيخرج من حسابات الشبكة.

- [[grid-row: span 5]]: كل كارت بياخد ٥ صفوف من الأب.
- [[grid-template-rows: subgrid]]: أجزاؤه بتقعد على صفوف الأب، فكل صف طوله قد أطول جزء فيه من الكروت التلاتة.
- [[row-gap: 8px]]: الـ subgrid بياخد gap الأب إلا لو غيّرته.

**الغلطة الشائعة:** تحط subgrid من غير [[grid-row: span]]، فالكارت ياخد صف واحد والأجزاء فوق بعض.

~~~text الناتج
على 1280:
top الأسعار: 163.88 , 163.88 , 163.88
top الزراير: 329.88 , 329.88 , 329.88

على 768:
الكارتين الأولين: top الزرار 329.88 , 329.88 , 594.88   والتالت في صف لوحده: y = 408.88

على 360: x الكروت 16   overflow 0px
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** فورم تسجيل ٥ حقول، كل حقل في [[<div class="row">]] فيه label و input ورسالة مساعدة تحت الـ input. الأعمدة بـ [[grid-template-columns: subgrid]]، والرسالة [[grid-column: 2]].`, done: R`الحافة اللي بتبدأ منها الـ inputs واحدة في الخمس سطور (نفس الرقم في [[getBoundingClientRect]])، والرسايل تحت الـ inputs مش تحت الـ labels، وعلى 360 بتغيّر الفورم لعمود واحد بـ media query وكله مقري.`, sol: R`~~~live 540 660
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>التسجيل</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .form { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 12px 16px; max-width: 560px; }
  .row { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; row-gap: 4px; align-items: center; }
  .row input { padding: 8px; font: inherit; width: 100%; }
  .row small { grid-column: 2; color: #52525b; }
  .form button { grid-column: 2; padding: 10px; font: inherit; }

  @media (max-width: 480px) {
    .form { grid-template-columns: minmax(0, 1fr); }
    .row small, .form button { grid-column: 1; }
  }
</style>
</head>
<body>
<main>
<h1>حساب جديد</h1>
<form class="form">
  <div class="row"><label for="n">الاسم</label><input id="n" autocomplete="name" aria-describedby="n-h"><small id="n-h">زي البطاقة</small></div>
  <div class="row"><label for="e">الإيميل</label><input id="e" type="email" autocomplete="email" aria-describedby="e-h"><small id="e-h">هنبعتلك تأكيد</small></div>
  <div class="row"><label for="p">الموبايل</label><input id="p" type="tel" dir="ltr" autocomplete="tel" aria-describedby="p-h"><small id="p-h">١١ رقم</small></div>
  <div class="row"><label for="c">العنوان بالتفصيل</label><input id="c" autocomplete="address-line1" aria-describedby="c-h"><small id="c-h">الشارع والمدينة</small></div>
  <div class="row"><label for="w">كلمة السر</label><input id="w" type="password" autocomplete="new-password" aria-describedby="w-h"><small id="w-h">٨ حروف على الأقل</small></div>
  <button>سجّل</button>
</form>
</main>
</body>
</html>
~~~

**المشكلة اللي بيحلها subgrid:** كل [[.row]] grid لوحده، فأعمدته بتتحسب من label بتاعه، وكل سطر الـ input يبدأ من مكان مختلف.

- [[max-content]] في الأب: عرض العمود قد أطول label في الفورم كله.
- [[grid-template-columns: subgrid]]: كل صف بيستخدم أعمدة الأب، فأطول label بيحدد الحافة للخمسة.
- [[grid-column: 2]] على [[small]]: الرسالة تحت الـ input.
- [[aria-describedby]]: قارئ الشاشة بيقرا الرسالة مع الحقل.

**الغلطة الشائعة:** تدي الـ labels عرض ثابت بالـ px. أول ترجمة أطول هتكسر الصف.

~~~text الناتج
على 800:
حافة الـ inputs اليمين: 656.73  (نفس الرقم في الخمسة)
حافة الرسايل اليمين:    656.73  (تحت الـ inputs)
حافة الـ labels اليمين: 784
عرض العمود الأول = عرض أطول label = 111.266px

على 360:
الأعمدة: 328px   overflow 0px
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس ٣ الكروت بطريقتين: flex عمودي مع [[margin-top: auto]] على الزرار، و subgrid. قيس [[top]] بتاع قايمة المميزات والزرار في كل كارت في الطريقتين على 1280.`, done: R`في flex: الزراير متصفة بس قوايم المميزات لأ (في المعمل 101.08 و 125.08 و 101.08). في subgrid الاتنين متصفين (125.08 و 229.08 في التلاتة). وكتبت سطر بيقول إمتى flex كفاية.`, sol: R`~~~live 590 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قارن</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-block-end: 32px; }
  .card { padding: 12px; border: 1px solid #d4d4d8; }
  .card h2, .card ul { margin: 0; }

  .flex .card { display: flex; flex-direction: column; gap: 8px; }
  .flex .card a { margin-top: auto; }

  .sub .card { display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: 8px; }
</style>
</head>
<body>
<main>
<h1>قارن</h1>
<section class="cards flex" aria-label="flex">
  <article class="card"><h2>قصير</h2><ul><li>ميزة</li></ul><a href="#a">اشترك في ١</a></article>
  <article class="card"><h2>عنوان طويل جدًا بينزل سطرين في الكارت ده بالذات</h2><ul><li>ميزة</li></ul><a href="#b">اشترك في ٢</a></article>
  <article class="card"><h2>قصير</h2><ul><li>ميزة</li><li>ميزة</li><li>ميزة</li></ul><a href="#c">اشترك في ٣</a></article>
</section>
<section class="cards sub" aria-label="subgrid">
  <article class="card"><h2>قصير</h2><ul><li>ميزة</li></ul><a href="#d">اشترك في ٤</a></article>
  <article class="card"><h2>عنوان طويل جدًا بينزل سطرين في الكارت ده بالذات</h2><ul><li>ميزة</li></ul><a href="#e">اشترك في ٥</a></article>
  <article class="card"><h2>قصير</h2><ul><li>ميزة</li><li>ميزة</li><li>ميزة</li></ul><a href="#f">اشترك في ٦</a></article>
</section>
</main>
</body>
</html>
~~~

**الفرق:** flex كل كارت بيحسب لوحده، و [[margin-top: auto]] بيزق الزرار لآخره. فالزراير بتتصف، لكن اللي في النص مبيعرفش حاجة عن الكروت التانية. أما subgrid فكل الكروت بتتشارك نفس الصفوف، فكل جزء بيتصف مع نظيره.

**إمتى flex كفاية:** لما الجزء اللي عايز تصفّه هو الآخر بس (الزرار)، أو العناوين كلها نفس الطول. و subgrid لما الأجزاء اللي في النص كمان لازم تتصف.

**الغلطة الشائعة:** تثبّت [[min-height]] للعناوين عشان تتصف. أول ترجمة أطول هتكسرها.

~~~text الناتج
الأرقام نسبة لأول الكارت، على 1280:

              top القايمة في الكروت التلاتة    top الزرار في الكروت التلاتة
flex          53 و 85 و 53             124 و 124 و 124
subgrid       85 و 85 و 85             156 و 156 و 156
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من MDN أو caniuse: subgrid اتدعم من أنهي نسخة في Chrome و Firefox و Safari؟ وبعدين اكتب [[@supports not (grid-template-rows: subgrid)]] بـ fallback بالـ flex، وجرّبه بإنك تغيّر الشرط مؤقتًا لـ [[@supports not (display: grid)]] عشان تتأكد إن الجزء ده مبيشتغلش في Chrome.`, done: R`عندك النسخ الثلاثة مكتوبة مع الرابط (Chrome و Edge 117، و Firefox 71، و Safari 16)، والـ fallback لما تشغّله بالقوة بيطلّع كروت شغالة والزراير تحت، بس من غير ما الأجزاء تتصف.`, sol: R`**النسخ (من caniuse و MDN، مش من تجربة):**

| المتصفح | subgrid من نسخة |
|---|---|
| Chrome و Edge | 117 |
| Firefox | 71 |
| Safari | 16 |

وده الـ fallback:

~~~live 360 580
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 16px; }
  .card { display: grid; grid-row: span 3; grid-template-rows: subgrid; padding: 12px; border: 1px solid #d4d4d8; }

  @supports not (grid-template-rows: subgrid) {
    .card { display: flex; flex-direction: column; gap: 8px; grid-row: auto; }
    .card a { margin-top: auto; }
  }
</style>
</head>
<body>
<main>
<h1>الكروت</h1>
<div class="cards">
  <article class="card"><h2>قصير</h2><p>وصف</p><a href="#a">اشترك في ١</a></article>
  <article class="card"><h2>عنوان طويل جدًا بينزل سطرين في الكارت ده</h2><p>وصف</p><a href="#b">اشترك في ٢</a></article>
</div>
</main>
</body>
</html>
~~~

**إزاي تتأكد إن الـ fallback سليم، مع إن Chrome بيدعم subgrid:** غيّر الشرط مؤقتًا لشرط **دايمًا** صح، زي [[@supports not (display: nothing)]]، فالجزء يتنفّذ. وبعد التجربة رجّعه.

و [[@supports not (display: grid)]] اللي في نص التمرين عكس كده: عمره ما بيتنفّذ في Chrome، وده بيأكد إن قاعدة [[not]] مش بتشتغل على متصفح داعم.

**الغلطة الشائعة:** تكتب fallback ومتجربهوش أبدًا، لأن متصفحك مش محتاجه. كود مش بيتشغّل هو كود بايظ.

~~~text الناتج
CSS.supports('grid-template-rows', 'subgrid') = true

الشرط الأصلي في Chrome: display الكارت = grid  (subgrid شغال)
                  top الزراير: 272 , 272

الـ fallback بالقوة، على عرض 600: display الكارت = flex
                  bottom الزراير نسبة لآخر الكارت: 13 , 13
                  top الوصف في الكارتين: 211 , 243  (مش متصف، زي ما التمرين قال)

@supports not (display: grid) في Chrome: display الكارت = grid  (الجزء ما اتنفّذش)
~~~` },
          ],
        }
      ]
    }
]);
