// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "position و responsive",
      pre: [
        { to: "css/display", why: R`الـ flow العادي اللي position بيطلّع منه` },
        { to: "css/grid", why: R`الـ layouts اللي الـ media queries بتغيّرها` },
      ],
      l: 1,
      n: "position بيطلّع العنصر من الترتيب العادي، و media queries بتغيّر الشكل حسب الشاشة",
      projects: [
        { lvl: "صغير",
          dir: "float-contact",
          t: R`زرار تواصل عايم مبيغطّيش حاجة`,
          site: 1,
          pic: "float-contact",
          what: R`«ريشة» مركز علاج طبيعي (متخيل)، وصفحته جاهزة ومتلوّنة. ناقصها حاجتين المفروض يفضلوا على الشاشة وانت بتنزل، ودلوقتي هما في آخر الصفحة خالص. عليك [[css/float.css]]:
• زرار [[.contact]] ثابت في ركن **النهاية** تحت، على بعد [[1rem]] من الحافتين، ومحسوب معاه شريط الـ home بتاع iPhone.
• على شاشة أضيق من 640px: الأيقونة بس اللي تبان. وكلمة «كلّمنا» تستخبى عن العين، وقارئ الشاشة لسه يقراها.
• وعليها كمان يظهر شريط [[.cta-bar]] لازق تحت بعرض الشاشة وفيه «احجز جلسة». والزرار يطلع فوقه لوحده.
• آخر سطر في الصفحة ميستخباش ورا الشريط.
من درس [[sticky و fixed]].`,
          tree: R`float-contact/ | فولدر الموقع
  index.html | الصفحة كلها، وفي آخرها الزرار والشريط. جاهزة ومتغيّرش فيها حاجة
  css/ | ملفات الشكل، في ملفين | الصفحة حاجة واللي عايم فوقها حاجة: تقدر تاخد float.css على موقع تاني
    theme.css | الألوان والخطوط وترتيب الصفحة. جاهز ومتلمسهوش
    float.css | مكان الزرار والشريط. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    feather.svg | الريشة اللي ضلعها عمود فقري
    back.svg | الضهر
    knee.svg | الركبة
    neck.svg | الرقبة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/float.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>مركز ريشة للعلاج الطبيعي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/float.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> ريشة</p>
    <p>كل يوم من ١٠ الصبح لـ ١٠ بالليل، ما عدا الجمعة</p>
  </header>

  <main>
    <section class="hero">
      <div>
        <h1>ضهرك يرجع خفيف زي الريشة</h1>
        <p>علاج طبيعي للضهر والركبة والرقبة، ومتابعة بعد العمليات. الجلسة ٤٥ دقيقة، ومع نفس الأخصائي كل مرة.</p>
      </div>
      <img src="images/feather.svg" alt="ريشة خضرا، وضلعها عمود فقري" width="500" height="620">
    </section>

    <section class="where">
      <h2>الوجع فين؟</h2>
      <ul>
        <li><img src="images/back.svg" alt="" width="160" height="120"><h3>الضهر</h3><p>قعدة المكتب، والغضروف، وشيل الحاجات التقيلة. بنبدأ بتمارين وانت نايم.</p></li>
        <li><img src="images/knee.svg" alt="" width="160" height="120"><h3>الركبة</h3><p>بعد الكورة، أو بعد عملية الرباط. ومن رابع جلسة بتمشي على السلم.</p></li>
        <li><img src="images/neck.svg" alt="" width="160" height="120"><h3>الرقبة</h3><p>لأصحاب الموبايل والكمبيوتر. تمرينين بتعملهم على كرسيك كل ساعتين.</p></li>
      </ul>
    </section>

    <section class="steps">
      <h2>أول زيارة ماشية إزاي</h2>
      <ol>
        <li><b>كشف ٢٠ دقيقة.</b> بنشوف حركتك، ونقرا الأشعة لو معاك.</li>
        <li><b>خطة مكتوبة.</b> عدد الجلسات والسعر قبل ما تبدأ، ومن غير مفاجآت.</li>
        <li><b>أول جلسة في نفس اليوم،</b> وتمارين البيت بتوصلك فيديو.</li>
      </ol>
    </section>

    <section class="prices" id="book">
      <h2>الأسعار</h2>
      <table>
        <tbody>
          <tr><th scope="row">الكشف</th><td>٣٠٠ جنيه</td></tr>
          <tr><th scope="row">الجلسة</th><td>٢٥٠ جنيه</td></tr>
          <tr><th scope="row">١٠ جلسات مع بعض</th><td>٢٠٠٠ جنيه</td></tr>
        </tbody>
      </table>
      <p>٤ شارع النخيل، الدور التاني، فوق الصيدلية. وفيه أسانسير.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ مركز ريشة (اسم متخيل)</footer>

  <aside aria-label="تواصل سريع">
    <a class="contact" href="tel:+200000000000">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M6.6 2.6 9.5 2l2 5-2.3 1.9a13 13 0 0 0 5.9 5.9L17 12.5l5 2-.6 2.9A4 4 0 0 1 17.5 21 15.5 15.5 0 0 1 3 6.5a4 4 0 0 1 3.6-3.9Z"/></svg>
      <span class="contact__text">كلّمنا</span>
    </a>
    <div class="cta-bar">
      <a class="cta-bar__btn" href="#book">احجز جلسة</a>
    </div>
  </aside>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: الصفحة كلها، ولون الزرار والشريط وشكلهم. مفيش هنا أي حاجة عن مكانهم: ده شغلك في float.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul, ol { margin: 0; }
ul, ol { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

body { background: #fff6ea; color: #3a1d14; font: 18px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
.top, .hero, .where, .steps, .prices, .end { padding-inline: max(20px, (100% - 1080px) / 2); }
h1 { font-size: clamp(42px, 6vw, 78px); line-height: 1.15; font-weight: 900; }
h2 { margin-bottom: 24px; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.3; }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0 24px; padding-block: 12px; background: #f3b795; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 26px; font-weight: 900; }
.brand img { width: 40px; }

.hero { display: grid; grid-template-columns: 1fr 420px; gap: 16px 40px; align-items: center; padding-block: 32px 0; background: #f3b795; }
.hero p { max-width: 26em; margin-top: 20px; font-size: 20px; }
.hero img { margin-bottom: -70px; }

.where { padding-block: 64px; }
.where ul { display: grid; gap: 40px; }
.where li { display: grid; grid-template-columns: 160px 1fr; gap: 0 28px; align-items: center; padding-top: 24px; border-top: 3px solid #3a1d14; }
.where li img { grid-row: 1 / 3; }
.where h3 { align-self: end; font-size: 26px; line-height: 1.4; }
.where li p { align-self: start; max-width: 32em; }

.steps { padding-block: 56px; background: #146356; color: #fff6ea; }
.steps ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; counter-reset: s; }
.steps li { counter-increment: s; }
.steps li::before { content: counter(s, arabic-indic); display: block; font-size: 72px; line-height: 1.2; font-weight: 900; color: #f3b795; }
.steps b { display: block; font-size: 21px; }

.prices { padding-block: 64px; }
.prices table { width: 100%; margin-bottom: 24px; border-collapse: collapse; font-size: 22px; }
.prices tr { border-top: 2px solid #e2bfa6; }
.prices th, .prices td { padding: 14px 0; text-align: start; }
.prices td { text-align: end; font-weight: 900; color: #a6321e; }
.end { padding-block: 20px; background: #3a1d14; color: #fff6ea; font-size: 16px; }

/* شكل زرار التواصل وشريط الحجز */
.contact { align-items: center; gap: 8px; padding: 12px 22px; border-radius: 999px; background: #146356; color: white; font-weight: 700; text-decoration: none; box-shadow: 0 0 0 3px #fff6ea, 0 8px 20px rgb(58 29 20 / 0.35); }
.contact:hover { background: #0e4a40; }
.cta-bar { background: #fff6ea; border-top: 2px solid #3a1d14; }
.cta-bar__btn { place-items: center; border-radius: 12px; background: #a6321e; color: white; font-size: 20px; font-weight: 700; text-decoration: none; }
.contact:focus-visible, .cta-bar__btn:focus-visible { outline: 3px solid #3a1d14; outline-offset: 4px; }

@media (max-width: 860px) {
  .hero { grid-template-columns: minmax(0, 1fr); padding-top: 20px; }
  .hero img { width: 260px; justify-self: center; }
  .steps ol { grid-template-columns: minmax(0, 1fr); }
  .where { padding-top: 96px; }
}
@media (max-width: 480px) {
  .top p:last-child { font-size: 15px; }
  .where li { grid-template-columns: 110px 1fr; gap: 0 16px; }
}
~~~

~~~svg images/feather.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 620" width="500" height="620"><g fill="none" stroke-width="9" stroke-linecap="round"><path d="M336.9 502.8Q360.1 498.4 373.6 480.8" stroke="#146356"/><path d="M336.9 502.8Q315.4 493.4 306 473.3" stroke="#0e4a40"/><path d="M337.8 494.2Q365.2 488.2 380.9 467" stroke="#0e4a40"/><path d="M337.8 494.2Q312 483.2 300.6 459.4" stroke="#1d8270"/><path d="M338.6 485.5Q370 477.9 387.6 453" stroke="#1d8270"/><path d="M338.6 485.5Q308.6 473.2 295.1 445.9" stroke="#146356"/><path d="M339.2 476.9Q374.5 467.5 393.6 438.8" stroke="#146356"/><path d="M339.2 476.9Q305.2 463.4 289.6 432.7" stroke="#0e4a40"/><path d="M339.6 468.2Q378.5 456.9 399 424.6" stroke="#0e4a40"/><path d="M339.6 468.2Q301.7 453.7 283.9 419.8" stroke="#1d8270"/><path d="M339.9 459.6Q382.3 446.1 403.9 410.2" stroke="#1d8270"/><path d="M339.9 459.6Q298.1 444.2 278.2 407.3" stroke="#146356"/><path d="M340 451Q385.6 435.2 408.2 395.6" stroke="#146356"/><path d="M340 451Q294.5 434.8 272.4 395" stroke="#0e4a40"/><path d="M340 442.3Q388.7 424.2 411.9 381" stroke="#0e4a40"/><path d="M340 442.3Q290.8 425.5 266.5 382.9" stroke="#1d8270"/><path d="M339.8 433.7Q391.4 413.1 415.1 366.3" stroke="#1d8270"/><path d="M339.8 433.7Q287 416.3 260.5 371.1" stroke="#146356"/><path d="M339.4 425Q393.7 401.9 417.7 351.6" stroke="#146356"/><path d="M339.4 425Q283.1 407.3 254.4 359.6" stroke="#0e4a40"/><path d="M338.9 416.4Q395.7 390.5 419.8 336.8" stroke="#0e4a40"/><path d="M338.9 416.4Q279.2 398.3 248.2 348.3" stroke="#1d8270"/><path d="M338.3 407.8Q397.3 379.2 421.3 322.1" stroke="#1d8270"/><path d="M338.3 407.8Q275.3 389.5 242 337.2" stroke="#146356"/><path d="M337.5 399.1Q398.6 367.7 422.3 307.4" stroke="#146356"/><path d="M337.5 399.1Q271.2 380.7 235.8 326.4" stroke="#0e4a40"/><path d="M336.5 390.5Q399.5 356.2 422.8 292.7" stroke="#0e4a40"/><path d="M336.5 390.5Q267.2 372.1 229.6 315.8" stroke="#1d8270"/><path d="M335.4 381.8Q400.1 344.7 422.8 278.1" stroke="#1d8270"/><path d="M335.4 381.8Q263.1 363.5 223.4 305.4" stroke="#146356"/><path d="M334.1 373.2Q400.3 333.2 422.3 263.6" stroke="#146356"/><path d="M334.1 373.2Q259 355 217.2 295.2" stroke="#0e4a40"/><path d="M332.7 364.6Q400.2 321.7 421.3 249.3" stroke="#0e4a40"/><path d="M332.7 364.6Q254.9 346.5 211 285.2" stroke="#1d8270"/><path d="M331.2 355.9Q250.8 338.1 204.9 275.3" stroke="#146356"/><path d="M329.5 347.3Q399 298.8 417.9 221.2" stroke="#146356"/><path d="M329.5 347.3Q246.7 329.7 198.9 265.7" stroke="#0e4a40"/><path d="M327.7 338.6Q397.8 287.5 415.6 207.5" stroke="#0e4a40"/><path d="M327.7 338.6Q242.6 321.4 193 256.2" stroke="#1d8270"/><path d="M325.7 330Q396.4 276.2 412.9 194" stroke="#1d8270"/><path d="M325.7 330Q238.5 313.2 187.3 246.9" stroke="#146356"/><path d="M323.6 321.4Q394.6 265 409.8 180.8" stroke="#146356"/><path d="M323.6 321.4Q234.5 304.9 181.7 237.7" stroke="#0e4a40"/><path d="M321.4 312.7Q392.6 253.9 406.3 168" stroke="#0e4a40"/><path d="M321.4 312.7Q230.5 296.6 176.2 228.6" stroke="#1d8270"/><path d="M319.1 304.1Q390.2 243 402.5 155.4" stroke="#1d8270"/><path d="M319.1 304.1Q226.6 288.4 171 219.7" stroke="#146356"/><path d="M316.6 295.4Q387.6 232.2 398.4 143.2" stroke="#146356"/><path d="M314.1 286.8Q384.6 221.5 393.9 131.3" stroke="#0e4a40"/><path d="M311.4 278.2Q381.5 211.1 389.2 119.9" stroke="#1d8270"/><path d="M311.4 278.2Q215.4 263.7 156.5 193.6" stroke="#146356"/><path d="M308.6 269.5Q378 200.8 384.3 108.8" stroke="#146356"/><path d="M308.6 269.5Q211.9 255.4 152.3 185.1" stroke="#0e4a40"/><path d="M305.7 260.9Q374.3 190.7 379.1 98.2" stroke="#0e4a40"/><path d="M305.7 260.9Q208.5 247.1 148.3 176.8" stroke="#1d8270"/><path d="M302.7 252.2Q370.4 180.8 373.7 88" stroke="#1d8270"/><path d="M302.7 252.2Q205.2 238.8 144.6 168.5" stroke="#146356"/><path d="M299.6 243.6Q366.2 171.1 368.2 78.3" stroke="#146356"/><path d="M299.6 243.6Q202.1 230.5 141.2 160.3" stroke="#0e4a40"/><path d="M296.5 235Q361.8 161.7 362.5 69.1" stroke="#0e4a40"/><path d="M296.5 235Q199.1 222.1 138.2 152.3" stroke="#1d8270"/><path d="M293.2 226.3Q196.3 213.7 135.6 144.3" stroke="#146356"/><path d="M289.9 217.7Q193.7 205.3 133.4 136.5" stroke="#0e4a40"/><path d="M286.5 209Q347.5 135 344.5 44.5" stroke="#0e4a40"/><path d="M286.5 209Q191.3 196.8 131.6 128.8" stroke="#1d8270"/><path d="M283 200.4Q342.3 126.6 338.3 37.4" stroke="#1d8270"/><path d="M283 200.4Q189.1 188.3 130.2 121.3" stroke="#146356"/><path d="M279.5 191.8Q337 118.5 332.1 30.9" stroke="#146356"/><path d="M279.5 191.8Q187.2 179.8 129.3 113.9" stroke="#0e4a40"/><path d="M276 183.1Q331.5 110.8 325.7 25" stroke="#0e4a40"/><path d="M276 183.1Q185.5 171.3 128.9 106.6" stroke="#1d8270"/><path d="M272.4 174.5Q325.8 103.4 319.4 19.7" stroke="#1d8270"/><path d="M272.4 174.5Q184.2 162.8 129 99.6" stroke="#146356"/><path d="M268.7 165.8Q320 96.3 312.9 15" stroke="#146356"/><path d="M268.7 165.8Q183.1 154.3 129.6 92.7" stroke="#0e4a40"/><path d="M265 157.2Q314 89.5 306.5 11.1" stroke="#0e4a40"/><path d="M261.3 148.6Q307.8 83.2 300 7.9" stroke="#1d8270"/><path d="M261.3 148.6Q181.9 137.3 132.7 79.8" stroke="#146356"/><path d="M257.6 139.9Q301.5 77.2 293.5 5.5" stroke="#146356"/><path d="M257.6 139.9Q181.9 128.8 135.2 73.8" stroke="#0e4a40"/><path d="M253.9 131.3Q295 71.7 286.9 3.9" stroke="#0e4a40"/><path d="M253.9 131.3Q182.3 120.4 138.4 68.2" stroke="#1d8270"/><path d="M250.1 122.6Q288.2 66.6 280.3 3.3" stroke="#1d8270"/><path d="M250.1 122.6Q183.3 112.1 142.5 63" stroke="#146356"/><path d="M246.4 114Q281.2 62.1 273.6 3.7" stroke="#146356"/><path d="M246.4 114Q184.7 103.9 147.4 58.3" stroke="#0e4a40"/><path d="M242.7 105.4Q274 58.2 266.8 5.3" stroke="#0e4a40"/><path d="M242.7 105.4Q186.9 95.8 153.3 54.3" stroke="#1d8270"/><path d="M238.9 96.7Q266.4 55.1 259.8 8.5" stroke="#1d8270"/><path d="M238.9 96.7Q189.8 88 160.6 51.1" stroke="#146356"/><path d="M235.2 88.1Q258.2 52.9 252.5 13.7" stroke="#146356"/><path d="M235.2 88.1Q193.9 80.4 169.5 49.1" stroke="#0e4a40"/><path d="M231.6 79.4Q249.1 52.3 244.7 22.2" stroke="#0e4a40"/><path d="M231.6 79.4Q199.9 73.2 181.3 49.1" stroke="#1d8270"/><path d="M227.9 70.8Q236.6 57.4 234.3 42.4" stroke="#1d8270"/><path d="M227.9 70.8Q212.2 67.6 203.2 55.5" stroke="#146356"/></g><g fill="#fff6ea" stroke="#3a1d14" stroke-width="3"><g transform="translate(232.5 81.6) rotate(-23) scale(0.62)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(243.6 107.5) rotate(-23.4) scale(0.65)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(254.8 133.4) rotate(-23.4) scale(0.67)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(266 159.4) rotate(-23.1) scale(0.70)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(276.9 185.3) rotate(-22.5) scale(0.73)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(287.4 211.2) rotate(-21.5) scale(0.75)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(297.3 237.1) rotate(-20.2) scale(0.78)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(306.4 263) rotate(-18.7) scale(0.81)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(314.7 289) rotate(-16.8) scale(0.83)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(322 314.9) rotate(-14.6) scale(0.86)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(328.2 340.8) rotate(-12.1) scale(0.89)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(333.1 366.7) rotate(-9.4) scale(0.91)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(336.8 392.6) rotate(-6.6) scale(0.94)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(339.1 418.6) rotate(-3.6) scale(0.97)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(340 444.5) rotate(-0.5) scale(0.99)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(339.5 470.4) rotate(2.6) scale(1.02)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(337.6 496.3) rotate(5.6) scale(1.04)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(334.4 522.2) rotate(8.6) scale(1.07)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(329.8 548.2) rotate(11.3) scale(1.10)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g><g transform="translate(324.1 574.1) rotate(13.8) scale(1.12)"><path d="M-26 -3Q-15 -11 0 -9Q15 -11 26 -3Q16 2 13 9Q0 13 -13 9Q-16 2 -26 -3Z"/></g></g></svg>
~~~

~~~svg images/back.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 104H150" stroke="#146356" stroke-width="8"/><circle cx="30" cy="72" r="15" fill="#3a1d14"/><path d="M56 82H96L122 48L138 90" stroke="#3a1d14" stroke-width="16"/><circle cx="76" cy="80" r="20" fill="#d8432b" opacity=".25"/><circle cx="76" cy="80" r="9" fill="#d8432b"/></g></svg>
~~~

~~~svg images/knee.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 112H150" stroke="#146356" stroke-width="8"/><path d="M34 20H88L70 98H96" stroke="#3a1d14" stroke-width="16"/><circle cx="88" cy="22" r="20" fill="#d8432b" opacity=".25"/><circle cx="88" cy="22" r="9" fill="#d8432b"/></g></svg>
~~~

~~~svg images/neck.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" width="160" height="120"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M28 116C30 86 52 82 72 78" stroke="#3a1d14" stroke-width="16"/><path d="M72 78L88 54" stroke="#3a1d14" stroke-width="16"/><circle cx="100" cy="36" r="22" fill="#3a1d14"/><rect x="128" y="52" width="16" height="30" rx="3" fill="#146356"/><circle cx="78" cy="68" r="20" fill="#d8432b" opacity=".25"/><circle cx="78" cy="68" r="9" fill="#d8432b"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M40 6C22 6 10 18 10 34l-4 8 3 1 5-8c16 0 26-12 26-29Z" fill="#146356"/><path d="M12 36C16 26 24 16 34 11" fill="none" stroke="#fff6ea" stroke-width="3" stroke-dasharray="3 3"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[float-contact.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[float-contact]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd float-contact
ni css/float.css
code .
~~~

~~~bash
cd float-contact
touch css/float.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك وانزل لآخرها.** هتلاقي «كلّمنا» و «احجز جلسة» تحت الـ footer. مكانهم في الـ HTML صح، واللي ناقص هو مكانهم على الشاشة.

**٤. ابدأ بالزرار على الشاشة الواسعة، وبعده الموبايل.** ومن أول سطر اعمل المتغيّر [[--cta-h: 0px]] وادخّله في حساب [[bottom]]. ولما توصل للشريط هتغيّر الرقم في مكان واحد بس.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 1200 الزرار في الركن الشمال تحت، وبعد ما تنزل لآخر الصفحة أرقام [[getBoundingClientRect]] بتاعته زي ما هي. وعلى 360×640 الزرار بيخلص عند 552 والشريط بيبدأ عند 568، يعني مفيش تداخل. والـ footer بيخلص عند 568، فوق الشريط بالظبط. ولو كتبت [[dir="ltr"]] في DevTools الزرار بيروح يمين لوحده.`,
          sol: R`~~~css css/float.css
:root {
  --cta-h: 0px;                                       /* طول شريط الحجز: صفر طول ما هو مستخبي */
  --safe-bottom: env(safe-area-inset-bottom, 0px);    /* شريط الـ home في iPhone، وصفر في أي حتة تانية */
}

/* الزرار: في ركن النهاية تحت، وفوق شريط الحجز لو ظاهر */
.contact {
  position: fixed;
  inset-inline-end: 1rem;
  bottom: calc(1rem + var(--cta-h) + var(--safe-bottom));
  z-index: 20;
  display: flex;
}

.cta-bar { display: none; }

@media (max-width: 639px) {
  :root { --cta-h: 4.5rem; }

  /* الأيقونة بس. الكلام مخفي عن العين، وقارئ الشاشة لسه بيقراه */
  .contact { padding: 14px; }
  .contact__text { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

  .cta-bar {
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    z-index: 10;
    display: flex;
    height: calc(var(--cta-h) + var(--safe-bottom));
    padding: 0.6rem 1rem calc(0.6rem + var(--safe-bottom));
  }
  .cta-bar__btn { flex: 1; display: grid; }

  /* الشريط بيغطي آخر الصفحة، فالصفحة بتطوّل قده */
  body { padding-bottom: calc(var(--cta-h) + var(--safe-bottom)); }
}
~~~

~~~view 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>مركز ريشة للعلاج الطبيعي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/float.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> ريشة</p>
    <p>كل يوم من ١٠ الصبح لـ ١٠ بالليل، ما عدا الجمعة</p>
  </header>

  <main>
    <section class="hero">
      <div>
        <h1>ضهرك يرجع خفيف زي الريشة</h1>
        <p>علاج طبيعي للضهر والركبة والرقبة، ومتابعة بعد العمليات. الجلسة ٤٥ دقيقة، ومع نفس الأخصائي كل مرة.</p>
      </div>
      <img src="images/feather.svg" alt="ريشة خضرا، وضلعها عمود فقري" width="500" height="620">
    </section>

    <section class="where">
      <h2>الوجع فين؟</h2>
      <ul>
        <li><img src="images/back.svg" alt="" width="160" height="120"><h3>الضهر</h3><p>قعدة المكتب، والغضروف، وشيل الحاجات التقيلة. بنبدأ بتمارين وانت نايم.</p></li>
        <li><img src="images/knee.svg" alt="" width="160" height="120"><h3>الركبة</h3><p>بعد الكورة، أو بعد عملية الرباط. ومن رابع جلسة بتمشي على السلم.</p></li>
        <li><img src="images/neck.svg" alt="" width="160" height="120"><h3>الرقبة</h3><p>لأصحاب الموبايل والكمبيوتر. تمرينين بتعملهم على كرسيك كل ساعتين.</p></li>
      </ul>
    </section>

    <section class="steps">
      <h2>أول زيارة ماشية إزاي</h2>
      <ol>
        <li><b>كشف ٢٠ دقيقة.</b> بنشوف حركتك، ونقرا الأشعة لو معاك.</li>
        <li><b>خطة مكتوبة.</b> عدد الجلسات والسعر قبل ما تبدأ، ومن غير مفاجآت.</li>
        <li><b>أول جلسة في نفس اليوم،</b> وتمارين البيت بتوصلك فيديو.</li>
      </ol>
    </section>

    <section class="prices" id="book">
      <h2>الأسعار</h2>
      <table>
        <tbody>
          <tr><th scope="row">الكشف</th><td>٣٠٠ جنيه</td></tr>
          <tr><th scope="row">الجلسة</th><td>٢٥٠ جنيه</td></tr>
          <tr><th scope="row">١٠ جلسات مع بعض</th><td>٢٠٠٠ جنيه</td></tr>
        </tbody>
      </table>
      <p>٤ شارع النخيل، الدور التاني، فوق الصيدلية. وفيه أسانسير.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ مركز ريشة (اسم متخيل)</footer>

  <aside aria-label="تواصل سريع">
    <a class="contact" href="tel:+200000000000">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M6.6 2.6 9.5 2l2 5-2.3 1.9a13 13 0 0 0 5.9 5.9L17 12.5l5 2-.6 2.9A4 4 0 0 1 17.5 21 15.5 15.5 0 0 1 3 6.5a4 4 0 0 1 3.6-3.9Z"/></svg>
      <span class="contact__text">كلّمنا</span>
    </a>
    <div class="cta-bar">
      <a class="cta-bar__btn" href="#book">احجز جلسة</a>
    </div>
  </aside>
</body>
</html>
~~~

**هتشوف إيه:** ريشة خضرا ضلعها عمود فقري، وزرار «كلّمنا» في الركن الشمال تحت (في العربي النهاية هي الشمال). انزل في الصفحة: الزرار مبيتحركش. وعلى الموبايل الكلام بيستخبى والأيقونة بس اللي بتفضل، وتحتها شريط فيه «احجز جلسة».

**ليه كل سطر:**

- **[[position: fixed]]:** الزرار بيتقاس من الشاشة نفسها مش من الصفحة، فالـ scroll مبيحركوش.
- **[[inset-inline-end: 1rem]]:** ناحية نهاية الكلام. في العربي شمال، ولو الصفحة إنجليزي يمين، من غير سطر زيادة.
- **[[bottom: calc(1rem + var(--cta-h) + var(--safe-bottom))]]:** المسافة من تحت فيها تلات حاجات: مسافة عادية، وطول شريط الحجز لو ظاهر، ومكان شريط الـ home في iPhone.
- **[[--cta-h]]:** صفر برّه الـ media query لأن مفيش شريط، و [[4.5rem]] جواها. والزرار والشريط ومسافة آخر الصفحة بيقروا نفس المتغيّر. فلو غيّرت طول الشريط، التلاتة بيتظبطوا مع بعض.
- **[[padding-bottom]] على الـ body:** العنصر [[fixed]] مبياخدش مكان في الصفحة، فآخر سطر كان هيستخبى وراه. المسافة دي بتطوّل الصفحة قد الشريط.

**[[env(safe-area-inset-bottom)]]:** الـ iPhone اللي من غير زرار home فيه خط رفيع تحت الشاشة بتسحب منه. [[env()]] بترجّع المساحة اللي محتاجها، والـ [[0px]] بعد الفاصلة هي القيمة لو الجهاز ميعرفهاش. ومعاها لازم [[viewport-fit=cover]] في الـ meta viewport، وهتلاقيها في [[index.html]]. على الكمبيوتر القيمة صفر، فالسطر مبيغيّرش حاجة هناك.

**الكلام اللي اختفى على الموبايل:** مستخبيش بـ [[display: none]]، لأن دي بتشيله من قارئ الشاشة كمان، واللينك كان هيبقى أيقونة من غير اسم. القاعدة بتصغّره لـ 1px وبتقصّه: العين مش شايفاه، والاسم لسه «كلّمنا».

**ليه الاتنين جوه [[<aside>]]:** أي حاجة برّه الـ header والـ main والـ footer مبتبقاش جوه قسم معروف، وفاحص axe بيبلّغ عنها باسم [[region]]. الـ [[<aside aria-label="تواصل سريع">]] بيدّيها مكان بإسم.

**الغلطة الشايعة:** تكتب [[bottom: 80px]] للموبايل بإيدك. هتظبط النهارده، وأول ما طول الشريط يتغيّر الزرار هيركب فوقه.

**القياس من Chrome:**

| الشاشة | الحاجة | شمال | فوق | يمين | تحت |
|---|---|---|---|---|---|
| 360×640 عربي | الزرار | 16 | 500 | 68 | 552 |
| 360×640 إنجليزي | الزرار | 292 | 500 | 344 | 552 |
| 360×640 | الشريط | 0 | 568 | 360 | 640 |
| 1200×640 عربي | الزرار | 16 | 569 | 128 | 624 |
| 1200×640 إنجليزي | الزرار | 1072 | 569 | 1184 | 624 |

بعد scroll لآخر الصفحة الأرقام هي هي. وآخر الـ footer على 360 عند 568، ومن غير [[padding-bottom]] عند 640، يعني ورا الشريط.

**اللي متجربش هنا:** شريط الـ home نفسه، لأن مفيش iPhone في التجربة. الجزء ده من صفحات MDN عن [[env()]] و [[viewport-fit]].` },
        { lvl: "صغير",
          dir: "badge-card",
          t: R`كارت منتج بشارات ولينك واحد`,
          site: 1,
          pic: "badge-card",
          what: R`«مشغل خيط» بيعمل شنط بالإيد (متخيل). أربع كروت جاهزين، بس الشارات والقلب واقفين في الصف بين الصورة والاسم، والاسم بس هو اللي بيتداس. عليك [[css/card.css]]:
• الشارات تطلع فوق الصورة، لازقة في ناحية **البداية** وعلى بعد [[5.5rem]] من فوق، وتحت بعض لو أكتر من واحدة.
• القلب في ركن **النهاية** فوق، على بعد [[0.5rem]].
• الكارت كله يتداس ويفتح الشنطة، بلينك واحد بس وهو لينك الاسم.
• القلب لسه بيتداس لوحده ومبيفتحش الشنطة.
• مع الـ Tab الحلقة تبان حوالين الكارت كله، مش حوالين الاسم بس.
من درس [[position: absolute]].`,
          tree: R`badge-card/ | فولدر الموقع
  index.html | أربع شنط، ولكل واحدة شارات وقلب ولينك. جاهز ومتغيّرش فيه حاجة
  css/ | ملفات الشكل، في ملفين | card.css فيه الأماكن بس، فتقدر تحطه على كروت بألوان تانية خالص
    theme.css | الألوان والخطوط وصف الكروت. جاهز ومتلمسهوش
    card.css | أماكن الشارات والقلب واللينك. انت اللي بتعمله
  js/ | السكربت
    fav.js | بيشغّل القلب ويطفيه وبيعدّ المفضّلة. جاهز
  images/ | الرسومات، جاهزة
    crochet.svg | شنطة الكروشيه
    canvas.svg | شنطة القماش
    patch.svg | شنطة المرقّعات
    bucket.svg | شنطة البحر
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/card.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شنط الصيف | مشغل خيط</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/card.css">
  <script src="js/fav.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> مشغل خيط</p>
    <p class="count" role="status">المفضّلة: <b id="count">٠</b></p>
  </header>

  <main>
    <h1>شنط الصيف وصلت</h1>
    <p class="lead">كل شنطة شغل إيد، وبتتعمل منها عشر قطع بس.</p>
    <ul class="cards">
      <li class="card">
        <img class="card__img" src="images/crochet.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--sale">خصم ٢٠٪</span> <span class="badge badge--new">جديد</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة كروشيه بشراشيب» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#crochet">شنطة كروشيه بشراشيب</a></h2>
        <p class="card__about">قطن تقيل، وبطانة بسوستة</p>
        <p class="card__price"><del>٤٥٠ جنيه</del> <b>٣٦٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/canvas.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--new">جديد</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة قماش مطرّزة» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#canvas">شنطة قماش مطرّزة</a></h2>
        <p class="card__about">التطريز بالإيد، يومين شغل</p>
        <p class="card__price"><b>٣٢٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/patch.svg" alt="" width="400" height="440">
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة مرقّعات» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#patch">شنطة مرقّعات</a></h2>
        <p class="card__about">٣٠ حتة قماش، ومفيش اتنين زي بعض</p>
        <p class="card__price"><b>٤٢٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/bucket.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--sale">خصم ٢٠٪</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة بحر بحبل» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#bucket">شنطة بحر بحبل</a></h2>
        <p class="card__about">بتشيل فوطتين وإزازة مية</p>
        <p class="card__price"><del>٣٥٠ جنيه</del> <b>٢٨٠ جنيه</b></p>
      </li>
    </ul>
  </main>

  <footer class="end">© ٢٠٢٦ مشغل خيط (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: الصفحة، والكارت من غير مكان الشارات والقلب، وألوانهم.
   مفيش هنا position خالص: ده شغلك في card.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }

body { background: #fdf3e7; color: #3b1f2b; font: 18px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
.top, main, .end { padding-inline: max(20px, (100% - 1200px) / 2); }

/* الهيدر: قماشة حمرا وعليها غرز */
.top { display: flex; justify-content: space-between; align-items: center; padding-block: 14px 24px; background: linear-gradient(90deg, #fdf3e7 60%, transparent 0) 0 calc(100% - 9px) / 22px 3px repeat-x #b3264a; color: white; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 26px; font-weight: 900; }
.brand img { width: 44px; height: 44px; }

h1 { margin-top: 36px; font-size: clamp(38px, 5.4vw, 68px); line-height: 1.2; font-weight: 900; }
.lead { margin: 8px 0 32px; font-size: 20px; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 36px 24px; margin-bottom: 64px; }

.card__img { display: block; width: 100%; height: auto; border-radius: 120px 120px 8px 8px; }
.card__title { margin-top: 14px; font-size: 21px; line-height: 1.4; }
.card__link { color: inherit; text-decoration: none; }
.card:hover .card__link { color: #b3264a; text-decoration: underline; }
.card__about { font-size: 16px; }
.card__price { margin-top: 4px; font-size: 20px; }
.card__price del { color: #7a5a62; font-size: 16px; }

.badge { padding: 3px 12px; color: white; font-size: 15px; font-weight: 700; }
.badge--sale { background: #b3264a; }
.badge--new { background: #24487f; }

.fav { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: white; color: #b3264a; box-shadow: 0 2px 8px rgb(59 31 43 / 0.25); cursor: pointer; }
.fav path { fill: none; stroke: currentColor; stroke-width: 2; }
.fav[aria-pressed="true"] path { fill: currentColor; }
.end { padding-block: 20px; background: #3b1f2b; color: #fdf3e7; font-size: 16px; }
~~~

~~~js js/fav.js
// جاهز. كل قلب زرار بيتشغل ويتقفل، والعدّاد اللي فوق بيعدّهم
const count = document.getElementById('count');
for (const btn of document.querySelectorAll('.fav')) {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-pressed', btn.getAttribute('aria-pressed') !== 'true');
    count.textContent = document.querySelectorAll('.fav[aria-pressed="true"]').length.toLocaleString('ar-EG');
  });
}
~~~

~~~svg images/crochet.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440" width="400" height="440"><rect width="400" height="440" fill="#f6c9b4"/><path d="M0 372H400V440H0Z" fill="#3b1f2b" opacity=".12"/><path d="M132 206C132 70 268 70 268 206" fill="none" stroke="#c2543f" stroke-width="14"/><path d="M92 196H308L322 372Q200 396 78 372Z" fill="#fbf0dc"/><g fill="none" stroke="#d9b98c" stroke-width="4"><path d="M104 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M122 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M140 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M158 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M176 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M194 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M212 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M230 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M248 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M266 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M284 212q7 -18 14 0q-7 10 -14 0Z"/><path d="M110 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M128 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M146 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M164 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M182 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M200 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M218 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M236 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M254 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M272 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M290 234q7 -18 14 0q-7 10 -14 0Z"/><path d="M104 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M122 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M140 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M158 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M176 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M194 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M212 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M230 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M248 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M266 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M284 256q7 -18 14 0q-7 10 -14 0Z"/><path d="M110 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M128 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M146 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M164 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M182 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M200 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M218 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M236 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M254 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M272 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M290 278q7 -18 14 0q-7 10 -14 0Z"/><path d="M104 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M122 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M140 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M158 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M176 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M194 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M212 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M230 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M248 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M266 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M284 300q7 -18 14 0q-7 10 -14 0Z"/><path d="M110 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M128 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M146 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M164 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M182 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M200 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M218 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M236 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M254 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M272 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M290 322q7 -18 14 0q-7 10 -14 0Z"/><path d="M104 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M122 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M140 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M158 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M176 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M194 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M212 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M230 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M248 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M266 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M284 344q7 -18 14 0q-7 10 -14 0Z"/><path d="M110 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M128 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M146 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M164 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M182 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M200 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M218 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M236 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M254 366q7 -18 14 0q-7 10 -14 0Z"/><path d="M272 366q7 -18 14 0q-7 10 -14 0Z"/></g><path d="M92 196H308L309 212H91Z" fill="#c2543f"/><g fill="#c2543f"><path d="M84 374v22" stroke="#c2543f" stroke-width="5"/><path d="M101.5 374v28" stroke="#c2543f" stroke-width="5"/><path d="M119 374v34" stroke="#c2543f" stroke-width="5"/><path d="M136.5 374v22" stroke="#c2543f" stroke-width="5"/><path d="M154 374v28" stroke="#c2543f" stroke-width="5"/><path d="M171.5 374v34" stroke="#c2543f" stroke-width="5"/><path d="M189 374v22" stroke="#c2543f" stroke-width="5"/><path d="M206.5 374v28" stroke="#c2543f" stroke-width="5"/><path d="M224 374v34" stroke="#c2543f" stroke-width="5"/><path d="M241.5 374v22" stroke="#c2543f" stroke-width="5"/><path d="M259 374v28" stroke="#c2543f" stroke-width="5"/><path d="M276.5 374v34" stroke="#c2543f" stroke-width="5"/><path d="M294 374v22" stroke="#c2543f" stroke-width="5"/><path d="M311.5 374v28" stroke="#c2543f" stroke-width="5"/></g></svg>
~~~

~~~svg images/canvas.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440" width="400" height="440"><rect width="400" height="440" fill="#cfe0c8"/><path d="M0 372H400V440H0Z" fill="#3b1f2b" opacity=".12"/><path d="M150 170V96Q200 48 250 96V170" fill="none" stroke="#7a4a2b" stroke-width="13"/><path d="M84 164H316V374H84Z" fill="#fffaf0"/><g fill="none" stroke="#3f7a4e" stroke-width="6"><path d="M200 356C196 300 206 262 200 232M200 320C172 316 150 300 142 274M200 334C232 328 252 306 260 284"/></g><g transform="translate(200 222)"><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(0)"/><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(60)"/><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(120)"/><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(180)"/><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(240)"/><ellipse rx="8" ry="17" cy="-19" fill="#b3264a" transform="rotate(300)"/><circle r="8" fill="#f2b134"/></g><g transform="translate(140 262)"><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(0)"/><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(60)"/><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(120)"/><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(180)"/><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(240)"/><ellipse rx="8" ry="17" cy="-19" fill="#2f5fa8" transform="rotate(300)"/><circle r="8" fill="#f2b134"/></g><g transform="translate(264 272)"><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(0)"/><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(60)"/><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(120)"/><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(180)"/><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(240)"/><ellipse rx="8" ry="17" cy="-19" fill="#d9692b" transform="rotate(300)"/><circle r="8" fill="#f2b134"/></g><g fill="#3f7a4e"><ellipse cx="176" cy="342" rx="14" ry="6" transform="rotate(20 176 342)"/><ellipse cx="226" cy="350" rx="14" ry="6" transform="rotate(-20 226 350)"/></g><path d="M96 176H304V362H96Z" fill="none" stroke="#b3264a" stroke-width="3" stroke-dasharray="10 7"/></svg>
~~~

~~~svg images/patch.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440" width="400" height="440"><rect width="400" height="440" fill="#f3d58a"/><path d="M0 372H400V440H0Z" fill="#3b1f2b" opacity=".12"/><path d="M112 176C70 60 330 60 288 176" fill="none" stroke="#3b1f2b" stroke-width="12"/><path d="M80 176h40v40h-40Z" fill="#b3264a"/><circle cx="100" cy="196" r="9" fill="#fffaf0"/><path d="M120 176h40v40h-40Z" fill="#f2b134"/><path d="M120 176h40l-40 40Z" fill="#fffaf0"/><path d="M160 176h40v40h-40Z" fill="#2f5fa8"/><circle cx="180" cy="196" r="9" fill="#e88a9a"/><path d="M200 176h40v40h-40Z" fill="#fffaf0"/><path d="M200 176h40l-40 40Z" fill="#e88a9a"/><path d="M240 176h40v40h-40Z" fill="#3f7a4e"/><circle cx="260" cy="196" r="9" fill="#f2b134"/><path d="M280 176h40v40h-40Z" fill="#e88a9a"/><path d="M280 176h40l-40 40Z" fill="#f2b134"/><path d="M80 216h40v40h-40Z" fill="#2f5fa8"/><path d="M80 216h40l-40 40Z" fill="#3f7a4e"/><path d="M120 216h40v40h-40Z" fill="#fffaf0"/><circle cx="140" cy="236" r="9" fill="#b3264a"/><path d="M160 216h40v40h-40Z" fill="#3f7a4e"/><path d="M160 216h40l-40 40Z" fill="#b3264a"/><path d="M200 216h40v40h-40Z" fill="#e88a9a"/><circle cx="220" cy="236" r="9" fill="#2f5fa8"/><path d="M240 216h40v40h-40Z" fill="#b3264a"/><path d="M240 216h40l-40 40Z" fill="#2f5fa8"/><path d="M280 216h40v40h-40Z" fill="#f2b134"/><circle cx="300" cy="236" r="9" fill="#3f7a4e"/><path d="M80 256h40v40h-40Z" fill="#3f7a4e"/><circle cx="100" cy="276" r="9" fill="#f2b134"/><path d="M120 256h40v40h-40Z" fill="#e88a9a"/><path d="M120 256h40l-40 40Z" fill="#f2b134"/><path d="M160 256h40v40h-40Z" fill="#b3264a"/><circle cx="180" cy="276" r="9" fill="#fffaf0"/><path d="M200 256h40v40h-40Z" fill="#f2b134"/><path d="M200 256h40l-40 40Z" fill="#fffaf0"/><path d="M240 256h40v40h-40Z" fill="#2f5fa8"/><circle cx="260" cy="276" r="9" fill="#e88a9a"/><path d="M280 256h40v40h-40Z" fill="#fffaf0"/><path d="M280 256h40l-40 40Z" fill="#e88a9a"/><path d="M80 296h40v40h-40Z" fill="#b3264a"/><path d="M80 296h40l-40 40Z" fill="#2f5fa8"/><path d="M120 296h40v40h-40Z" fill="#f2b134"/><circle cx="140" cy="316" r="9" fill="#3f7a4e"/><path d="M160 296h40v40h-40Z" fill="#2f5fa8"/><path d="M160 296h40l-40 40Z" fill="#3f7a4e"/><path d="M200 296h40v40h-40Z" fill="#fffaf0"/><circle cx="220" cy="316" r="9" fill="#b3264a"/><path d="M240 296h40v40h-40Z" fill="#3f7a4e"/><path d="M240 296h40l-40 40Z" fill="#b3264a"/><path d="M280 296h40v40h-40Z" fill="#e88a9a"/><circle cx="300" cy="316" r="9" fill="#2f5fa8"/><path d="M80 336h40v40h-40Z" fill="#2f5fa8"/><circle cx="100" cy="356" r="9" fill="#e88a9a"/><path d="M120 336h40v40h-40Z" fill="#fffaf0"/><path d="M120 336h40l-40 40Z" fill="#e88a9a"/><path d="M160 336h40v40h-40Z" fill="#3f7a4e"/><circle cx="180" cy="356" r="9" fill="#f2b134"/><path d="M200 336h40v40h-40Z" fill="#e88a9a"/><path d="M200 336h40l-40 40Z" fill="#f2b134"/><path d="M240 336h40v40h-40Z" fill="#b3264a"/><circle cx="260" cy="356" r="9" fill="#fffaf0"/><path d="M280 336h40v40h-40Z" fill="#f2b134"/><path d="M280 336h40l-40 40Z" fill="#fffaf0"/><path d="M80 176H320V376H80Z" fill="none" stroke="#3b1f2b" stroke-width="5"/></svg>
~~~

~~~svg images/bucket.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440" width="400" height="440"><rect width="400" height="440" fill="#c9d8ea"/><path d="M0 372H400V440H0Z" fill="#3b1f2b" opacity=".12"/><path d="M128 168C110 40 290 40 272 168" fill="none" stroke="#c98b4a" stroke-width="12" stroke-dasharray="14 4"/><path d="M100 160H300L284 376H116Z" fill="#2f5fa8"/><path d="M100 160H300L297 196H103Z" fill="#24487f"/><g fill="none" stroke="#fffaf0" stroke-width="5"><path d="M108 232l12 -22l12 22l12 22l12 -22l12 -22l12 22l12 22l12 -22l12 -22l12 22l12 22l12 -22l12 -22l12 22"/><path d="M110 268l11.6 -22l11.6 22l11.6 22l11.6 -22l11.6 -22l11.6 22l11.6 22l11.6 -22l11.6 -22l11.6 22l11.6 22l11.6 -22l11.6 -22l11.6 22"/><path d="M112 304l11.2 -22l11.2 22l11.2 22l11.2 -22l11.2 -22l11.2 22l11.2 22l11.2 -22l11.2 -22l11.2 22l11.2 22l11.2 -22l11.2 -22l11.2 22"/><path d="M114 340l10.8 -22l10.8 22l10.8 22l10.8 -22l10.8 -22l10.8 22l10.8 22l10.8 -22l10.8 -22l10.8 22l10.8 22l10.8 -22l10.8 -22l10.8 22"/></g><path d="M200 178c-26 -20 -26 16 0 0c26 16 26 -20 0 0l-16 44m16 -44l16 44" fill="none" stroke="#c98b4a" stroke-width="7"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56"><circle cx="26" cy="30" r="20" fill="#f2b134"/><g fill="none" stroke="#b3264a" stroke-width="3"><path d="M9 22Q26 10 43 22M7 31Q26 18 45 31M10 41Q26 28 42 41"/></g><path d="M44 36Q54 40 50 52" fill="none" stroke="#f2b134" stroke-width="3"/><path d="M52 4L22 52" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[badge-card.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[badge-card]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd badge-card
ni css/card.css
code .
~~~

~~~bash
cd badge-card
touch css/card.css
code .
~~~

**٣. افتح [[index.html]] ودوس على صورة شنطة.** مفيش حاجة بتحصل، لأن اللينك على الاسم بس. ودوس على القلب: ده شغال من دلوقتي، والعدّاد فوق بيزيد.

**٤. اكتب [[position: relative]] على الكارت قبل أي [[absolute]].** ولو حابب تشوف الغلطة بعينك، اكتب مكان القلب الأول: هتلاقي الأربع قلوب فوق بعض في ركن الصفحة.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`اكتب [[document.elementFromPoint(x, y)]] في الـ Console على نص القلب: بيرجّع حاجة جوه [[BUTTON]]. وعلى الشارة والصورة والسعر: بيرجّع [[A]]. والقلب بيزوّد العدّاد والعنوان فوق مبيتغيّرش، والصورة بتوديك لـ [[#crochet]]. ولو كتبت [[dir="ltr"]] الشارات والقلب بيبدّلوا الناحية. وفي كل كارت [[<a>]] واحدة بس.`,
          sol: R`~~~css css/card.css
/* الكارت هو اللي كل حاجة absolute جواه بتتقاس منه */
.card { position: relative; }

/* الكارت كله لينك: لينك العنوان بيمد طبقة شفافة فوق الكارت */
.card__link::after { content: ""; position: absolute; inset: 0; }

/* الشارات: صندوق واحد في ركن البداية، والشارات مرصوصة جواه */
.badges {
  position: absolute;
  inset-block-start: 5.5rem;
  inset-inline-start: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

/* القلب: ركن النهاية، وفوق طبقة اللينك */
.fav {
  position: absolute;
  inset-block-start: 0.5rem;
  inset-inline-end: 0.5rem;
  z-index: 1;
}

/* الكيبورد: الحلقة على الكارت كله مش على العنوان بس */
.card__link:focus-visible { outline: none; }
.card:has(.card__link:focus-visible) { outline: 3px solid #24487f; outline-offset: 6px; }
.fav:focus-visible { outline: 3px solid #24487f; outline-offset: 2px; }
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>شنط الصيف | مشغل خيط</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/card.css">
  <script src="js/fav.js" defer></script>
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> مشغل خيط</p>
    <p class="count" role="status">المفضّلة: <b id="count">٠</b></p>
  </header>

  <main>
    <h1>شنط الصيف وصلت</h1>
    <p class="lead">كل شنطة شغل إيد، وبتتعمل منها عشر قطع بس.</p>
    <ul class="cards">
      <li class="card">
        <img class="card__img" src="images/crochet.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--sale">خصم ٢٠٪</span> <span class="badge badge--new">جديد</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة كروشيه بشراشيب» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#crochet">شنطة كروشيه بشراشيب</a></h2>
        <p class="card__about">قطن تقيل، وبطانة بسوستة</p>
        <p class="card__price"><del>٤٥٠ جنيه</del> <b>٣٦٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/canvas.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--new">جديد</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة قماش مطرّزة» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#canvas">شنطة قماش مطرّزة</a></h2>
        <p class="card__about">التطريز بالإيد، يومين شغل</p>
        <p class="card__price"><b>٣٢٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/patch.svg" alt="" width="400" height="440">
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة مرقّعات» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#patch">شنطة مرقّعات</a></h2>
        <p class="card__about">٣٠ حتة قماش، ومفيش اتنين زي بعض</p>
        <p class="card__price"><b>٤٢٠ جنيه</b></p>
      </li>
      <li class="card">
        <img class="card__img" src="images/bucket.svg" alt="" width="400" height="440">
        <p class="badges"><span class="badge badge--sale">خصم ٢٠٪</span></p>
        <button class="fav" type="button" aria-pressed="false" aria-label="ضيف «شنطة بحر بحبل» للمفضّلة"><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path d="M12 20S3 14.5 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 14.5 12 20 12 20Z"/></svg></button>
        <h2 class="card__title"><a class="card__link" href="#bucket">شنطة بحر بحبل</a></h2>
        <p class="card__about">بتشيل فوطتين وإزازة مية</p>
        <p class="card__price"><del>٣٥٠ جنيه</del> <b>٢٨٠ جنيه</b></p>
      </li>
    </ul>
  </main>

  <footer class="end">© ٢٠٢٦ مشغل خيط (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** أربع شنط، وكل واحدة شاراتها لازقة في حافتها اليمين وقلبها في الركن الشمال. دوس في أي حتة في الكارت وهتلاقي العنوان بيتغيّر، إلا القلب: ده بيحمر والعدّاد بيزيد.

**[[position: relative]] على الكارت:** أي ابن [[absolute]] بيتقاس من أقرب جد عليه position. السطر ده مبيحرّكش الكارت، بس بيخليه هو المرجع. ومن غيره القلب بيتقاس من الصفحة كلها، وأربعتهم بيقفوا فوق بعض في ركنها.

**الشارات في صندوق واحد:** [[.badges]] هو اللي [[absolute]]، والشارات جواه flex عمودي. لو كانت كل شارة [[absolute]] لوحدها كنت هتحتاج [[top]] مختلف لكل واحدة. والشنطة اللي عليها «جديد» من غير خصم كان هيبقى فيها مكان فاضي. الصندوق بيرص الموجود وخلاص.

**الكارت كله لينك، والـ HTML فيه لينك واحد:** [[.card__link::after]] طبقة شفافة بتمد اللينك على الكارت كله. الضغط عليها هو ضغط على اللينك. ولو كنت لفّيت الكارت كله بـ [[<a>]] كان هيحصل حاجتين: قارئ الشاشة يقرا الشارات والوصف والسعر كلهم على إنهم اسم اللينك. ويبقى فيه زرار جوه لينك، وده ممنوع في HTML والـ validator بيرفضه.

**[[z-index: 1]] على القلب:** الطبقة الشفافة جاية بعد القلب في الـ HTML، فبتترسم فوقه وبتاخد الضغطة بداله. الرقم ده بيرفعه فوقها. والشارات سايبينها تحت الطبقة، لأن الضغط عليها المفروض يفتح الشنطة.

**الحلقة على الكارت كله:** [[.card:has(.card__link:focus-visible)]] معناها «الكارت اللي جواه لينك واقف عليه الكيبورد». من غيرها الحلقة كانت هتبان حوالين الاسم بس، والمكان اللي بيتداس أكبر منه بكتير.

**[[aria-pressed]] في القلب:** زرار بيتشغل ويتقفل، فقارئ الشاشة بيقول «مضغوط» أو «مش مضغوط». و [[fav.js]] بيغيّرها، والـ CSS بيلوّن القلب منها.

**الغلطة الشايعة:** تحط [[position: relative]] على الصورة أو على [[.card__title]]. الطبقة الشفافة هتتقاس من أقرب جد، فهتغطي الاسم بس، والكارت مش هيتداس.

**[[elementFromPoint]] من Chrome على عرض 1200:**

| الاتجاه | القلب | الشارة | الصورة | السعر |
|---|---|---|---|---|
| [[rtl]] | [[BUTTON]] | [[A]] | [[A]] | [[A]] |
| [[ltr]] | [[BUTTON]] | [[A]] | [[A]] | [[A]] |
| من غير [[z-index]] على القلب | [[A]] |  |  |  |

- الشارات لازقة في حافة البداية، وعلى بعد 88 من فوق.
- القلب على بعد 8 من حافة النهاية و 8 من فوق.
- من غير [[position: relative]] على الكارت: القلب عند (8, 8) من ركن الصفحة.` },
        { lvl: "صغير",
          dir: "watermark",
          t: R`علامة مائية «نسخة تجريبية» مبتمنعش الضغط`,
          site: 1,
          pic: "watermark",
          what: R`«مطبعة سطور» (متخيلة) بتبعت عرض السعر لينك، ولحد ما العميل يوافق لازم يبان إنه مسودة. الورقة جاهزة، وكل شغلك قاعدة واحدة في [[css/mark.css]]:
• طبقة من [[.draft::after]] على قد الشاشة كلها، وتفضل مغطياها وانت بتنزل.
• خلفيتها [[images/draft.svg]] متكررة، وباهتة لدرجة إن الأرقام تفضل مقروءة.
• فوق الورقة البيضا نفسها، مش وراها.
• زرار «وافق على العرض» لسه بيتداس، وكلام الجدول لسه بيتحدد ويتنسخ.
من دروس [[sticky و fixed]] و [[z-index]].`,
          tree: R`watermark/ | فولدر الصفحة
  index.html | عرض السعر. على الـ body فيه class اسمها draft. جاهز ومتغيّرش فيه حاجة
  css/ | ملفات الشكل، في ملفين | العلامة ملفها لوحدها: لما العرض يتوافق عليه تشيل سطر الـ link بتاعها وخلاص
    theme.css | الورقة والجدول وعلامات القص. جاهز ومتلمسهوش
    mark.css | العلامة المائية. انت اللي بتعمله
  js/ | السكربت
    approve.js | بيقفل الزرار ويقول «تمت الموافقة». جاهز
  images/ | الرسومات، جاهزة
    draft.svg | «نسخة تجريبية» مرة واحدة ومايلة، وبتتكرر
    dots.svg | نقط الترابيزة ورا الورقة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/mark.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عرض سعر ١٠٤ | مطبعة سطور</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/mark.css">
  <script src="js/approve.js" defer></script>
</head>
<body class="draft">
  <main class="sheet">
    <header>
      <p class="brand"><img src="images/logo.svg" alt="" width="64" height="64"> مطبعة سطور</p>
      <div>
        <h1>عرض سعر ١٠٤</h1>
        <p>لكافيه الركن، ٣ ديسمبر ٢٠٢٦</p>
      </div>
    </header>

    <table>
      <thead>
        <tr><th scope="col">البند</th><th scope="col">الكمية</th><th scope="col">السعر</th></tr>
      </thead>
      <tbody>
        <tr><td>منيو <bdi>A4</bdi> على ورق مقوّى<small>وشين، وسلوفان مط</small></td><td>٥٠</td><td>١٢٥٠ ج</td></tr>
        <tr><td>كروت شخصية<small>٣٥٠ جرام، وأركان مدوّرة</small></td><td>٥٠٠</td><td>٤٠٠ ج</td></tr>
        <tr><td>ستيكر اللوجو<small>٦ سم، ومقاوم للمية</small></td><td>٢٠٠</td><td>٣٠٠ ج</td></tr>
        <tr><td>أكياس ورق كرافت<small>مقاس وسط، ولون واحد</small></td><td>١٠٠٠</td><td>٢٢٠٠ ج</td></tr>
      </tbody>
      <tfoot>
        <tr><th scope="row" colspan="2">الإجمالي</th><td>٤١٥٠ ج</td></tr>
      </tfoot>
    </table>

    <p class="note">التسليم بعد ٤ أيام شغل من الموافقة على البروفة. والسعر ثابت لحد آخر الشهر.</p>

    <div class="agree">
      <button type="button" id="approve">وافق على العرض</button>
      <p id="said" role="status">لو فيه بند مش مظبوط، علّم عليه وانسخه وابعتهولنا.</p>
    </div>
  </main>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: ورقة مطبعة قبل القص. علامات القص على الأركان، وشريط ألوان الحبر تحت.
   العلامة المائية نفسها شغلك في mark.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, p { margin: 0; }

body { min-height: 100vh; padding: 48px 20px; background: #d9d6cf url("../images/dots.svg"); color: #1b1b1b; font: 18px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }

.sheet {
  position: relative; max-width: 860px; margin-inline: auto; padding: 72px 72px 96px;
  --cut: #1b1b1b;
  background:
    /* علامات القص: خطين على كل ركن */
    linear-gradient(var(--cut), var(--cut)) 0 40px / 28px 2px, linear-gradient(var(--cut), var(--cut)) 40px 0 / 2px 28px,
    linear-gradient(var(--cut), var(--cut)) 100% 40px / 28px 2px, linear-gradient(var(--cut), var(--cut)) calc(100% - 40px) 0 / 2px 28px,
    linear-gradient(var(--cut), var(--cut)) 0 calc(100% - 40px) / 28px 2px, linear-gradient(var(--cut), var(--cut)) 40px 100% / 2px 28px,
    linear-gradient(var(--cut), var(--cut)) 100% calc(100% - 40px) / 28px 2px, linear-gradient(var(--cut), var(--cut)) calc(100% - 40px) 100% / 2px 28px,
    /* شريط الأحبار: سماوي، وماجنتا، وأصفر، وأسود */
    linear-gradient(90deg, #00a0dc 0 25%, #e5097f 25% 50%, #ffe000 50% 75%, #1b1b1b 75%) 50% calc(100% - 28px) / 160px 20px,
    white;
  background-repeat: no-repeat;
  box-shadow: 0 2px 0 #b9b5ab, 0 30px 50px -20px rgb(0 0 0 / 0.35);
}
header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 12px 32px; margin-bottom: 32px; padding-bottom: 20px; border-bottom: 6px solid #1b1b1b; }
.brand { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 900; }
.brand img { width: 52px; height: 52px; }
h1 { font-size: clamp(32px, 5vw, 48px); line-height: 1.2; font-weight: 900; }

table { width: 100%; border-collapse: collapse; }
th, td { padding: 14px 0; text-align: start; vertical-align: top; }
th:last-child, td:last-child { text-align: end; }
thead th { padding-top: 0; font-size: 16px; color: #55524b; }
tbody tr { border-top: 1px solid #c9c5ba; }
tbody td:first-child { font-weight: 700; }
tbody td:not(:first-child) { white-space: nowrap; }
small { display: block; font-size: 16px; font-weight: 400; color: #55524b; }
tfoot tr { border-top: 6px solid #1b1b1b; font-size: 26px; font-weight: 900; }
.note { max-width: 34em; margin-block: 20px 28px; }

.agree { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; }
.agree p { flex: 1 1 260px; }
button { padding: 14px 32px; border: 0; background: #b80563; color: white; font: inherit; font-size: 20px; font-weight: 700; cursor: pointer; }
button:hover { background: #1b1b1b; }
button:focus-visible { outline: 3px solid #0077a6; outline-offset: 4px; }

@media (max-width: 640px) {
  body { padding: 16px 10px; }
  .sheet { padding: 60px 22px 84px; }
  table { font-size: 17px; }
}
button:disabled { background: #1f6b3a; cursor: default; }
~~~

~~~js js/approve.js
// جاهز. الموافقة بتقفل الزرار وبتغيّر الرسالة
const btn = document.getElementById('approve');
btn.addEventListener('click', () => {
  btn.disabled = true;
  btn.textContent = 'تمت الموافقة';
  document.getElementById('said').textContent = 'شكرًا. البروفة هتوصلك بكرة.';
});
~~~

~~~svg images/draft.svg
<svg xmlns="http://www.w3.org/2000/svg" width="300" height="190" viewBox="0 0 300 190"><text x="150" y="108" text-anchor="middle" transform="rotate(-25 150 95)" font-family="Tahoma, sans-serif" font-size="32" font-weight="700" fill="#b80563">نسخة تجريبية</text></svg>
~~~

~~~svg images/dots.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="1.6" fill="#1b1b1b" opacity=".22"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><g style="mix-blend-mode:multiply"><circle cx="24" cy="24" r="20" fill="#00a0dc"/></g><g style="mix-blend-mode:multiply"><circle cx="40" cy="24" r="20" fill="#e5097f"/></g><g style="mix-blend-mode:multiply"><circle cx="32" cy="40" r="20" fill="#ffe000"/></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[watermark.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[watermark]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd watermark
ni css/mark.css
code .
~~~

~~~bash
cd watermark
touch css/mark.css
code .
~~~

**٣. افتح [[index.html]] وجرّب حاجتين.** حدد كلمة من الجدول بالماوس، ودوس «وافق على العرض». الاتنين شغالين. اعمل [[Ctrl+R]] عشان الزرار يرجع. شغلك إنهم يفضلوا شغالين بعد العلامة.

**٤. اكتب الطبقة الأول من غير [[pointer-events]]،** وجرّب نفس الحاجتين تاني: ولا واحدة هتشتغل. دي أحسن طريقة تفهم السطر ده بيعمل إيه. وبعدها ضيفه.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`العلامة باينة على الورقة البيضا وعلى الترابيزة اللي وراها، ولما تنزل بتفضل مغطية الشاشة. وفي الـ Console: [[document.elementFromPoint]] على نص الزرار بيرجّع [[button#approve]]، ولو شلت [[pointer-events: none]] بيرجّع [[body.draft]]. وتحديد «كروت شخصية» بالماوس شغال.`,
          sol: R`~~~css css/mark.css
/* العلامة المائية: طبقة واحدة فوق الشاشة كلها، من غير ولا عنصر في الـ HTML */
.draft::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 100;                        /* فوق الورقة البيضا كمان، مش وراها */
  background: url("../images/draft.svg");
  opacity: 0.14;                       /* باهتة: الكلام اللي تحتها يفضل مقروء */
  pointer-events: none;                /* الماوس بيعدّي منها للي تحتها */
}
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عرض سعر ١٠٤ | مطبعة سطور</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/mark.css">
  <script src="js/approve.js" defer></script>
</head>
<body class="draft">
  <main class="sheet">
    <header>
      <p class="brand"><img src="images/logo.svg" alt="" width="64" height="64"> مطبعة سطور</p>
      <div>
        <h1>عرض سعر ١٠٤</h1>
        <p>لكافيه الركن، ٣ ديسمبر ٢٠٢٦</p>
      </div>
    </header>

    <table>
      <thead>
        <tr><th scope="col">البند</th><th scope="col">الكمية</th><th scope="col">السعر</th></tr>
      </thead>
      <tbody>
        <tr><td>منيو <bdi>A4</bdi> على ورق مقوّى<small>وشين، وسلوفان مط</small></td><td>٥٠</td><td>١٢٥٠ ج</td></tr>
        <tr><td>كروت شخصية<small>٣٥٠ جرام، وأركان مدوّرة</small></td><td>٥٠٠</td><td>٤٠٠ ج</td></tr>
        <tr><td>ستيكر اللوجو<small>٦ سم، ومقاوم للمية</small></td><td>٢٠٠</td><td>٣٠٠ ج</td></tr>
        <tr><td>أكياس ورق كرافت<small>مقاس وسط، ولون واحد</small></td><td>١٠٠٠</td><td>٢٢٠٠ ج</td></tr>
      </tbody>
      <tfoot>
        <tr><th scope="row" colspan="2">الإجمالي</th><td>٤١٥٠ ج</td></tr>
      </tfoot>
    </table>

    <p class="note">التسليم بعد ٤ أيام شغل من الموافقة على البروفة. والسعر ثابت لحد آخر الشهر.</p>

    <div class="agree">
      <button type="button" id="approve">وافق على العرض</button>
      <p id="said" role="status">لو فيه بند مش مظبوط، علّم عليه وانسخه وابعتهولنا.</p>
    </div>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** عرض سعر على ورقة لسه عليها علامات القص، وفوقها «نسخة تجريبية» مايلة ومتكررة بأحمر باهت. ودوس على الزرار: شغال من تحت العلامة.

**ليه كل سطر:**

- **[[::after]] على الـ body:** العلامة زينة، فمكانها الـ CSS. الـ HTML فيه بس [[class="draft"]]، ولو شلتها العلامة بتروح.
- **[[position: fixed]] و [[inset: 0]]:** الأربع حواف على حواف الشاشة، فالطبقة على قدها أيًّا كان طول الصفحة.
- **[[z-index: 100]]:** بيحطها فوق أي طبقة في الصفحة. العلامة اللي ورا ورقة بيضا مبتبانش.
- **[[background: url(...)]]:** الرسمة فيها الكلمة مرة واحدة بس، والخلفية بتتكرر لوحدها. و [[../]] في الأول لأن المسار بيتحسب من مكان ملف الـ CSS: بيطلع من [[css]] وبعدين يدخل [[images]].
- **[[opacity: 0.14]]:** باينة، والأرقام تحتها لسه بتتقري.
- **[[pointer-events: none]]:** أهم سطر. الطبقة فوق كل حاجة، فأي ضغطة كانت هتقع عليها هي. السطر ده بيخلي الماوس يعدّي منها كأنها مش موجودة. والكيبورد مكانش واقف أصلًا، لأنه مبيتأثرش باللي مرسوم فوق.

**ليه [[fixed]] مش [[absolute]]:** [[absolute]] على الـ body هنا كانت هتتقاس من أول شاشة بس، فلما تنزل العلامة تخلص والباقي يبان نضيف.

**لما تطبع:** مفيش قاعدة بتشيلها في الطباعة، فالمسودة المطبوعة عليها العلامة برضه. بس المتصفح لازم يكون مسموحله يطبع الخلفيات ([[Background graphics]] في شباك الطباعة).

**دي مش حماية:** أي حد يقدر يشيلها من DevTools في ثانية. هي بتقول «دي مسودة»، مش بتمنع حد يستخدمها.

**القياس من Chrome:**

| الاختبار | مع [[pointer-events: none]] | من غيرها |
|---|---|---|
| [[elementFromPoint]] في نص الزرار | [[button#approve]] | [[body.draft]] |
| الضغط على الزرار | بقى «تمت الموافقة» | مبيحصلش حاجة |
| تحديد أول خانة في السطر التاني | «كروت شخصية» | نص فاضي |` },
        { lvl: "متوسط",
          dir: "nav-drawer",
          t: R`navbar بحالتين و drawer للموبايل`,
          site: 1,
          pic: "nav-drawer",
          what: R`«وادي النجوم» رحلات تخييم في الصحرا (متخيلة). السما والجبال والخيم جاهزين، والقايمة لسه لستة عادية فوقهم. عليك [[css/nav.css]]:
• الهيدر لازق فوق طوله 72px. فوق الهيرو شفاف، ولما ياخد [[.is-solid]] (السكربت بيحطها بعد 40px scroll) يبقى مصمت وبضل.
• من 768px وطالع: اللينكات في سطر واحد في الهيدر، وزرار القايمة مستخبي.
• تحت 768px: اللينكات في درج عرضه [[min(80vw, 300px)]] بطول الشاشة. مستخبي برّه ناحية **النهاية**، وبيدخل لما ياخد [[.is-open]].
• وراه غطا غامق [[.scrim]] على الشاشة كلها.
• أرقام [[z-index]] التلاتة من متغيّرات بأسامي، مش من الهوا.
• الدرج المقفول الـ Tab ميدخلوش، ولينكات القايمة بتوقّف العنوان تحت الهيدر.
من دروس [[sticky و fixed]] و [[z-index]] و [[media queries]].`,
          tree: R`nav-drawer/ | فولدر الموقع
  index.html | الصفحة كلها، والدرج والغطا جوه الهيدر. جاهزة ومتغيّرش فيها حاجة
  css/ | ملفات الشكل، في ملفين | القايمة أكتر حاجة بتتنقل بين المواقع، فملفها لوحدها
    theme.css | السما والأقسام والألوان. جاهز ومتلمسهوش
    nav.css | الهيدر والدرج والغطا. انت اللي بتعمله
  js/ | السكربت
    nav.js | بيحط is-solid و is-open، وبيقفل بـ Escape. جاهز
  images/ | الرسومات، جاهزة
    night.svg | السما والجبال والخيم والتلسكوب
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/nav.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>وادي النجوم | ليالي في الصحرا</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/nav.css">
  <script src="js/nav.js" defer></script>
</head>
<body>
  <header class="header" id="header">
    <a class="header__logo" href="#top"><img src="images/logo.svg" alt="" width="40" height="40"> وادي النجوم</a>
    <button class="header__toggle" type="button" aria-expanded="false" aria-controls="drawer" aria-label="القايمة"><svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    <!-- الغطا الغامق جوه الهيدر جنب الدرج: الهيدر طبقة لوحده (sticky ومعاه z-index)،
         فالأرقام اللي جواه بتتقارن ببعضها بس -->
    <div class="scrim" id="scrim" hidden></div>
    <nav class="drawer" id="drawer" aria-label="الرئيسية">
      <ul>
        <li><a href="#trips">الرحلات</a></li>
        <li><a href="#night">الليلة ماشية إزاي</a></li>
        <li><a href="#bag">شنطتك</a></li>
        <li><a href="#book">احجز</a></li>
      </ul>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <h1>نام تحت مليون نجمة</h1>
      <p>خيمة، ونار، وتلسكوب، ومفيش شبكة موبايل. الخميس بالليل من كل أسبوع.</p>
    </section>

    <section class="part trips" id="trips">
      <h2>الرحلات</h2>
      <ul>
        <li><h3>ليلة واحدة</h3><p>نطلع الخميس العصر ونرجع الجمعة الضهر. مناسبة لأول مرة.</p><b>١٢٠٠ جنيه</b></li>
        <li><h3>ليلتين ومشي</h3><p>١٢ كيلو على مرحلتين، والشنط بتسبقك بالعربية.</p><b>٢١٠٠ جنيه</b></li>
        <li><h3>ليلة شهب</h3><p>أربع مرات في السنة، والميعاد على حسب السما. المكان بيخلص بدري.</p><b>١٥٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="part night" id="night">
      <h2>الليلة ماشية إزاي</h2>
      <ol>
        <li><time datetime="17:00">٥:٠٠</time><p>نوصل قبل الغروب، وكل واحد يختار خيمته.</p></li>
        <li><time datetime="19:30">٧:٣٠</time><p>العشا على النار: فراخ مندي، ورز، وسلطة.</p></li>
        <li><time datetime="21:00">٩:٠٠</time><p>التلسكوب: زحل بحلقاته، وأقمار المشتري الأربعة.</p></li>
        <li><time datetime="05:30">٥:٣٠</time><p>شاي وشروق من فوق التبّة الكبيرة.</p></li>
      </ol>
    </section>

    <section class="part bag" id="bag">
      <h2>شنطتك</h2>
      <p>الخيمة والمرتبة والأكل علينا. هات معاك جاكيت تقيل، وكشاف نوره أحمر لو عندك، وجزمة مقفولة، وإزازة مية كبيرة.</p>
      <p>النور الأبيض بيبوّظ رؤيتك بالليل نص ساعة كاملة. عشان كده المخيم كله نوره أحمر.</p>
    </section>

    <section class="part book" id="book">
      <h2>احجز</h2>
      <p>الخميس الجاي فاضل فيه ٦ أماكن.</p>
      <p>كلّمنا من ٩ لـ ٩: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ وادي النجوم (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: السما والأقسام والخطوط.
   مفيش هنا أي سطر عن الهيدر والدرج: دول شغلك في nav.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul, ol { margin: 0; }
ul, ol { padding: 0; list-style: none; }

body { background: #26142a; color: #fff3d6; font: 18px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
.part, .hero, .end { padding-inline: max(20px, (100% - 1080px) / 2); }
h1 { font-size: clamp(46px, 8vw, 104px); line-height: 1.1; font-weight: 900; }
h2 { font-size: clamp(30px, 4vw, 46px); line-height: 1.3; }

.hero { min-height: min(760px, 100vh); padding-top: 140px; background: #26142a url("../images/night.svg") 68% 100% / cover; }
.hero p { max-width: 24em; margin-top: 16px; font-size: 22px; }

.part { padding-block: 72px; }
.trips h3 { font-size: 26px; }
.trips li { display: grid; grid-template-columns: 220px 1fr auto; gap: 4px 32px; align-items: baseline; padding-block: 22px; border-top: 1px solid #7a5a62; }
.trips ul { margin-top: 24px; }
.trips b { font-size: 24px; color: #ffd166; }

.night { background: #f0944d; color: #26142a; }
.night ol { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; margin-top: 24px; }
.night time { font-size: 52px; line-height: 1.3; font-weight: 900; }

.bag { background: #fff3d6; color: #26142a; }
.bag p { max-width: 34em; margin-top: 12px; font-size: 20px; }
.book p { font-size: 22px; }
.book a { color: #ffd166; font-weight: 700; }
.end { padding-block: 20px; border-top: 1px solid #7a5a62; font-size: 16px; }

@media (max-width: 767px) {
  .hero { padding-top: 110px; }
  .trips li, .night ol { grid-template-columns: minmax(0, 1fr); }
}
~~~

~~~js js/nav.js
// جاهز. بيحط class وبيغيّر aria-expanded بس. الشكل كله من nav.css
const header = document.getElementById('header');
const toggle = document.querySelector('.header__toggle');
const drawer = document.getElementById('drawer');
const scrim = document.getElementById('scrim');

// مصمت بعد أول 40px. passive: مش هنعمل preventDefault، فالمتصفح ميستناناش وهو بيعمل scroll
const onScroll = () => header.classList.toggle('is-solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

function setOpen(open) {
  drawer.classList.toggle('is-open', open);
  scrim.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  if (open) drawer.querySelector('a').focus();
}
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
scrim.addEventListener('click', () => setOpen(false));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
});
~~~

~~~svg images/night.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10182f"/><stop offset=".45" stop-color="#2b2a52"/><stop offset=".66" stop-color="#a34a4a"/><stop offset=".78" stop-color="#f0944d"/></linearGradient></defs><rect width="1600" height="900" fill="url(#s)"/><g fill="#fff3d6"><circle cx="0.1" cy="432.8" r="0.9" opacity="0.57"/><circle cx="387.2" cy="175.9" r="2" opacity="0.83"/><circle cx="86.2" cy="321.4" r="1.3" opacity="0.96"/><circle cx="923.9" cy="428.6" r="2.8" opacity="0.65"/><circle cx="536.6" cy="393.5" r="1" opacity="0.53"/><circle cx="476.2" cy="201.4" r="0.9" opacity="0.97"/><circle cx="93.8" cy="128.5" r="1.5" opacity="0.73"/><circle cx="87.8" cy="171.8" r="1" opacity="0.82"/><circle cx="732.5" cy="405.6" r="1.7" opacity="0.80"/><circle cx="401.8" cy="275.8" r="1" opacity="0.63"/><circle cx="177.7" cy="385" r="0.7" opacity="0.67"/><circle cx="352" cy="297.2" r="0.8" opacity="0.70"/><circle cx="1415.3" cy="418.6" r="2.7" opacity="0.95"/><circle cx="4.8" cy="429.1" r="1.8" opacity="0.96"/><circle cx="33.6" cy="423" r="0.8" opacity="0.98"/><circle cx="356.4" cy="98.2" r="1.5" opacity="0.48"/><circle cx="1378.2" cy="466.6" r="3.1" opacity="0.87"/><circle cx="647.8" cy="416.9" r="1.5" opacity="0.64"/><circle cx="498.7" cy="463.2" r="3.3" opacity="0.80"/><circle cx="1395.5" cy="431.6" r="0.8" opacity="0.80"/><circle cx="216.6" cy="233.8" r="1.5" opacity="0.87"/><circle cx="41.6" cy="140.5" r="1.5" opacity="0.56"/><circle cx="40.3" cy="358.1" r="1.6" opacity="0.85"/><circle cx="15.2" cy="284.4" r="3" opacity="0.56"/><circle cx="213.8" cy="95" r="1.9" opacity="0.58"/><circle cx="730.2" cy="467.2" r="1.2" opacity="0.82"/><circle cx="97.9" cy="108.2" r="2.4" opacity="0.99"/><circle cx="243.9" cy="435" r="1.4" opacity="0.52"/><circle cx="336.2" cy="283.2" r="0.8" opacity="0.49"/><circle cx="436.4" cy="303.9" r="1.5" opacity="0.71"/><circle cx="698.9" cy="401.8" r="3.1" opacity="0.89"/><circle cx="1352.3" cy="464.5" r="1.2" opacity="0.72"/><circle cx="1531.5" cy="458.3" r="1" opacity="0.49"/><circle cx="548.4" cy="414.8" r="2" opacity="0.86"/><circle cx="381.1" cy="375.3" r="0.7" opacity="0.95"/><circle cx="901.4" cy="410.6" r="0.9" opacity="0.83"/><circle cx="186.9" cy="294.5" r="0.7" opacity="0.90"/><circle cx="530" cy="336" r="3.1" opacity="0.75"/><circle cx="72.6" cy="288.2" r="0.8" opacity="0.77"/><circle cx="401.5" cy="104.8" r="1.7" opacity="0.80"/><circle cx="84.4" cy="324.6" r="1.1" opacity="0.89"/><circle cx="679.9" cy="407.2" r="2.3" opacity="0.85"/><circle cx="1452.5" cy="403.3" r="0.8" opacity="0.85"/><circle cx="419.2" cy="442.1" r="2.7" opacity="0.98"/><circle cx="517" cy="226" r="0.8" opacity="0.48"/><circle cx="981.4" cy="453.7" r="2.2" opacity="0.98"/><circle cx="1337.2" cy="408.6" r="0.7" opacity="0.87"/><circle cx="509.2" cy="189.1" r="2.8" opacity="0.89"/><circle cx="18.6" cy="466.9" r="0.8" opacity="0.80"/><circle cx="1410.4" cy="408.9" r="1.9" opacity="0.72"/><circle cx="1217.1" cy="456.1" r="1.9" opacity="0.61"/><circle cx="260.7" cy="397.3" r="1.8" opacity="0.90"/><circle cx="68.1" cy="109" r="0.8" opacity="0.46"/><circle cx="1365.5" cy="406.8" r="2.4" opacity="0.56"/><circle cx="407.3" cy="288.6" r="1.5" opacity="0.97"/></g><path d="M200 520L1500 -40L1600 60L340 600Z" fill="#fff3d6" opacity=".06"/><g fill="#fff3d6" opacity=".75"><circle cx="443.8" cy="320.1" r="1.1"/><circle cx="400.7" cy="323.8" r="1.4"/><circle cx="395.8" cy="373.3" r="0.9"/><circle cx="294.9" cy="387.6" r="2"/><circle cx="537.1" cy="391.8" r="0.9"/><circle cx="277.1" cy="516.1" r="2.2"/><circle cx="540.4" cy="343" r="0.7"/><circle cx="352.1" cy="421.3" r="1.3"/><circle cx="313.2" cy="369.9" r="1.9"/><circle cx="384" cy="407.2" r="1"/><circle cx="576.7" cy="331.2" r="1.1"/><circle cx="296.5" cy="502.4" r="1"/><circle cx="595" cy="354.2" r="1.7"/><circle cx="442.3" cy="400.1" r="1.2"/><circle cx="471.3" cy="402.5" r="2.2"/><circle cx="330.2" cy="446.4" r="0.8"/><circle cx="396.7" cy="318.8" r="1.4"/><circle cx="393.5" cy="367.9" r="1.6"/><circle cx="543.4" cy="350.8" r="1.8"/><circle cx="583.3" cy="334.1" r="1.5"/><circle cx="536.5" cy="455.1" r="1.7"/><circle cx="468.8" cy="375.8" r="1.8"/><circle cx="256.9" cy="473.5" r="1.5"/><circle cx="290.5" cy="506.8" r="0.6"/><circle cx="316.5" cy="456.9" r="1.7"/><circle cx="356.6" cy="372.3" r="1.1"/><circle cx="264.7" cy="443.8" r="1.9"/><circle cx="390.5" cy="354.4" r="1"/><circle cx="484.7" cy="293" r="1.6"/><circle cx="353.8" cy="410.9" r="1.7"/><circle cx="320.8" cy="377.3" r="1.2"/><circle cx="435" cy="450.5" r="0.8"/><circle cx="428.7" cy="421.7" r="1.6"/><circle cx="371" cy="399.9" r="1.5"/><circle cx="285.7" cy="366" r="0.6"/><circle cx="257.6" cy="437.7" r="2.1"/><circle cx="330.7" cy="419.9" r="1.4"/><circle cx="260.8" cy="383.8" r="1.3"/><circle cx="497.6" cy="343.2" r="1.1"/><circle cx="543.1" cy="315.2" r="2"/><circle cx="386.7" cy="351.5" r="0.7"/><circle cx="385.8" cy="411.1" r="1.8"/><circle cx="365.9" cy="464.5" r="1.7"/><circle cx="462.5" cy="454" r="0.9"/><circle cx="510.2" cy="393.8" r="1.7"/><circle cx="521.1" cy="412.8" r="1.6"/><circle cx="503.5" cy="376.7" r="1"/><circle cx="440.9" cy="402.6" r="1.3"/><circle cx="308.9" cy="428.3" r="1.8"/><circle cx="367.8" cy="417.8" r="2.1"/><circle cx="439.5" cy="401.8" r="1.4"/><circle cx="330.1" cy="390" r="0.7"/><circle cx="470.5" cy="412.8" r="1.9"/><circle cx="496.7" cy="312.7" r="0.7"/><circle cx="477.7" cy="408" r="2.2"/><circle cx="551.4" cy="352.8" r="2.2"/><circle cx="527.8" cy="388.4" r="2"/><circle cx="532.9" cy="366.5" r="1.5"/><circle cx="373.3" cy="443.5" r="1.1"/><circle cx="554.4" cy="318.8" r="1.8"/><circle cx="403.5" cy="426.6" r="0.6"/><circle cx="411.6" cy="450.6" r="0.9"/><circle cx="574.6" cy="372.8" r="1.6"/><circle cx="501.2" cy="457.1" r="2"/><circle cx="465.4" cy="313.7" r="1.2"/><circle cx="297.3" cy="453.8" r="0.6"/><circle cx="256.6" cy="551" r="1.7"/><circle cx="496.2" cy="435.4" r="1.3"/><circle cx="285.2" cy="437.5" r="1"/><circle cx="282" cy="503.2" r="1.8"/><circle cx="251.7" cy="479.4" r="1.4"/><circle cx="271.4" cy="444.2" r="1.9"/><circle cx="364.2" cy="463.4" r="1.1"/><circle cx="583.2" cy="311.9" r="0.9"/><circle cx="489.7" cy="402.7" r="2.2"/><circle cx="385.1" cy="436.6" r="1.6"/><circle cx="341.9" cy="432.9" r="2"/><circle cx="494" cy="384.3" r="2.2"/><circle cx="570" cy="366.4" r="0.6"/><circle cx="325.6" cy="449.6" r="1.1"/><circle cx="282.1" cy="400.4" r="1.2"/><circle cx="566.6" cy="292.6" r="1.6"/><circle cx="361.7" cy="332.8" r="1.5"/><circle cx="439.5" cy="427.9" r="2.1"/><circle cx="502.3" cy="306" r="1.2"/><circle cx="290.1" cy="376.4" r="1"/><circle cx="599.4" cy="263.9" r="0.9"/><circle cx="418.1" cy="394.5" r="1.4"/><circle cx="509.4" cy="325.4" r="1.5"/><circle cx="584.9" cy="319.1" r="1.7"/><circle cx="524.4" cy="377.2" r="0.9"/><circle cx="461.3" cy="459.3" r="2"/><circle cx="512.4" cy="401" r="0.6"/><circle cx="577.8" cy="294" r="1.4"/><circle cx="593.5" cy="274.1" r="1.9"/><circle cx="357" cy="412.2" r="1.6"/><circle cx="464.4" cy="399.4" r="1.5"/></g><path d="M250 230l70 -34M420 150l54 -26" stroke="#fff3d6" stroke-width="2.5" stroke-linecap="round" opacity=".8"/><path d="M0 640Q240 560 470 640T900 612T1290 640T1600 590V900H0Z" fill="#7a3340"/><path d="M0 712Q330 620 640 716T1210 690T1600 706V900H0Z" fill="#4d2236"/><path d="M0 800Q420 700 830 800T1600 770V900H0Z" fill="#26142a"/>
<g><path d="M1130 782L1230 650L1330 782Z" fill="#f7c873"/><path d="M1230 650L1206 782H1254Z" fill="#26142a"/><path d="M1330 782L1230 650L1376 790Z" fill="#c97b3a"/><path d="M1040 800L1098 722L1156 800Z" fill="#c97b3a"/><path d="M1098 722L1084 800H1112Z" fill="#26142a"/></g><g transform="translate(960 806)"><ellipse rx="90" ry="16" fill="#f0944d" opacity=".35"/><path d="M-14 0Q-20 -26 0 -46Q-2 -28 10 -22Q18 -12 12 0Z" fill="#ffd166"/><path d="M-22 6L22 -4M-22 -4L22 6" stroke="#7a3340" stroke-width="7" stroke-linecap="round"/></g>
<g stroke="#26142a" stroke-width="7" fill="none" stroke-linecap="round"><path d="M700 786L728 716M760 786L728 716M728 786V716"/><path d="M700 724L770 680" stroke-width="17"/></g><g fill="#26142a"><circle cx="664" cy="716" r="13"/><path d="M646 786Q644 736 664 732Q684 736 682 786Z"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><path d="M20 2l4.2 11.8L36 18l-11.8 4.2L20 34l-4.2-11.8L4 18l11.8-4.2Z" fill="#ffd166"/><path d="M2 38Q20 26 38 38Z" fill="#f0944d"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[nav-drawer.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[nav-drawer]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd nav-drawer
ni css/nav.css
code .
~~~

~~~bash
cd nav-drawer
touch css/nav.css
code .
~~~

**٣. اقرا [[js/nav.js]] قبل ما تكتب.** ٢٥ سطر تقريبًا، وبيعمل حاجة واحدة: يحط class ويشيلها. اكتب على ورقة الأسامي اللي بيحطها، هي دي اللي هتكتبلها شكل.

**٤. اعمل الشاشة الواسعة للآخر، وبعدها الدرج.** وانت بتعمل الدرج سيبه مفتوح: اختار [[.drawer]] في DevTools وضيفله [[is-open]] من زرار [[.cls]]. ولما شكله يعجبك خبّيه.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 360: الدرج مقفول ومفيش scroll أفقي، والـ Tab بعد زرار القايمة بيروح لأول لينك في الصفحة مش لينكات الدرج. وهو مفتوح: [[elementFromPoint]] على نصه بيرجّع حاجة جوه [[nav#drawer]]. والغطا و Escape بيقفلوه، و [[aria-expanded]] بيرجع [[false]]. وعلى 1200: لينك «الليلة ماشية إزاي» بيوقّف القسم عند 72 بالظبط، تحت الهيدر. والدرج بيدخل من الشمال في العربي ومن اليمين مع [[dir="ltr"]].`,
          sol: R`~~~css css/nav.css
/* كل طبقة ليها اسم: مفيش 9999 من الهوا */
:root {
  --z-header: 10;
  --z-scrim: 20;
  --z-drawer: 30;
  --header-h: 72px;
  --off: 100%;              /* الدرج مستخبي ورا حافة النهاية. في الإنجليزي النهاية يمين */
}
[dir="rtl"] { --off: -100%; }    /* وفي العربي شمال */

/* الهيدر: لازق فوق، وشفاف فوق السما، ومصمت بعد أول 40px */
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  display: flex;
  align-items: center;
  height: var(--header-h);
  padding-inline: max(20px, (100% - 1080px) / 2);
  transition: background-color 0.2s, box-shadow 0.2s;
}
.header.is-solid { background: #26142a; box-shadow: 0 1px 0 #7a5a62, 0 8px 24px rgb(0 0 0 / 0.4); }
.header__logo { display: flex; align-items: center; gap: 10px; color: inherit; font-size: 22px; font-weight: 900; text-decoration: none; }
.header__toggle { display: none; margin-inline-start: auto; width: 48px; height: 48px; padding: 0; border: 0; background: transparent; color: inherit; cursor: pointer; }

.drawer { margin-inline-start: auto; }
.drawer ul { display: flex; gap: 28px; }
.drawer a { color: inherit; font-weight: 700; text-decoration: none; }
.drawer a:hover { color: #ffd166; }

/* الهيرو بيبدأ من أول الصفحة، تحت الهيدر الشفاف */
.hero { margin-top: calc(-1 * var(--header-h)); }

/* اللينك يوقف العنوان تحت الهيدر، مش وراه */
.part { scroll-margin-top: var(--header-h); }

.header a:focus-visible, .header button:focus-visible { outline: 3px solid #ffd166; outline-offset: 4px; }

/* ---------- الموبايل: اللينكات في درج من ناحية النهاية ---------- */
@media (max-width: 767px) {
  .header__toggle { display: grid; place-items: center; }

  .drawer {
    position: fixed;
    inset-block: 0;
    inset-inline-end: 0;
    z-index: var(--z-drawer);
    width: min(80vw, 300px);
    padding: 88px 24px 24px;
    background: #fff3d6;
    color: #26142a;
    transform: translateX(var(--off));
    visibility: hidden;                              /* مستخبي عن الكيبورد وقارئ الشاشة كمان */
    transition: transform 0.25s, visibility 0s 0.25s;
  }
  .drawer.is-open { transform: none; visibility: visible; transition: transform 0.25s; }
  .drawer ul { display: block; }
  .drawer a { display: block; padding-block: 14px; border-bottom: 1px solid #c9a98f; font-size: 21px; }
  .drawer a:hover { color: #a34a4a; }
  .drawer a:focus-visible { outline-color: #a34a4a; }

  .scrim { position: fixed; inset: 0; z-index: var(--z-scrim); background: rgb(10 8 20 / 0.7); }
}

@media (prefers-reduced-motion: reduce) {
  .header, .drawer, .drawer.is-open { transition: none; }
}
~~~

~~~view 760 740 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>وادي النجوم | ليالي في الصحرا</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/nav.css">
  <script src="js/nav.js" defer></script>
</head>
<body>
  <header class="header" id="header">
    <a class="header__logo" href="#top"><img src="images/logo.svg" alt="" width="40" height="40"> وادي النجوم</a>
    <button class="header__toggle" type="button" aria-expanded="false" aria-controls="drawer" aria-label="القايمة"><svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    <!-- الغطا الغامق جوه الهيدر جنب الدرج: الهيدر طبقة لوحده (sticky ومعاه z-index)،
         فالأرقام اللي جواه بتتقارن ببعضها بس -->
    <div class="scrim" id="scrim" hidden></div>
    <nav class="drawer" id="drawer" aria-label="الرئيسية">
      <ul>
        <li><a href="#trips">الرحلات</a></li>
        <li><a href="#night">الليلة ماشية إزاي</a></li>
        <li><a href="#bag">شنطتك</a></li>
        <li><a href="#book">احجز</a></li>
      </ul>
    </nav>
  </header>

  <main id="top">
    <section class="hero">
      <h1>نام تحت مليون نجمة</h1>
      <p>خيمة، ونار، وتلسكوب، ومفيش شبكة موبايل. الخميس بالليل من كل أسبوع.</p>
    </section>

    <section class="part trips" id="trips">
      <h2>الرحلات</h2>
      <ul>
        <li><h3>ليلة واحدة</h3><p>نطلع الخميس العصر ونرجع الجمعة الضهر. مناسبة لأول مرة.</p><b>١٢٠٠ جنيه</b></li>
        <li><h3>ليلتين ومشي</h3><p>١٢ كيلو على مرحلتين، والشنط بتسبقك بالعربية.</p><b>٢١٠٠ جنيه</b></li>
        <li><h3>ليلة شهب</h3><p>أربع مرات في السنة، والميعاد على حسب السما. المكان بيخلص بدري.</p><b>١٥٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="part night" id="night">
      <h2>الليلة ماشية إزاي</h2>
      <ol>
        <li><time datetime="17:00">٥:٠٠</time><p>نوصل قبل الغروب، وكل واحد يختار خيمته.</p></li>
        <li><time datetime="19:30">٧:٣٠</time><p>العشا على النار: فراخ مندي، ورز، وسلطة.</p></li>
        <li><time datetime="21:00">٩:٠٠</time><p>التلسكوب: زحل بحلقاته، وأقمار المشتري الأربعة.</p></li>
        <li><time datetime="05:30">٥:٣٠</time><p>شاي وشروق من فوق التبّة الكبيرة.</p></li>
      </ol>
    </section>

    <section class="part bag" id="bag">
      <h2>شنطتك</h2>
      <p>الخيمة والمرتبة والأكل علينا. هات معاك جاكيت تقيل، وكشاف نوره أحمر لو عندك، وجزمة مقفولة، وإزازة مية كبيرة.</p>
      <p>النور الأبيض بيبوّظ رؤيتك بالليل نص ساعة كاملة. عشان كده المخيم كله نوره أحمر.</p>
    </section>

    <section class="part book" id="book">
      <h2>احجز</h2>
      <p>الخميس الجاي فاضل فيه ٦ أماكن.</p>
      <p>كلّمنا من ٩ لـ ٩: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ وادي النجوم (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** خيم منوّرة تحت السما، والقايمة شفافة فوقها. انزل شوية والهيدر بيبقى مصمت. وعلى الموبايل زرار القايمة بيدخّل درج فاتح من الشمال، والصفحة وراه بتغمق.

**الهيدر الشفاف فوق الهيرو:** [[position: sticky]] بياخد مكانه في الصفحة، فالهيرو كان هيبدأ تحته بـ 72px ويبان شريط فاضي. [[margin-top: calc(-1 * var(--header-h))]] بيطلّع الهيرو لأول الصفحة، والهيدر واقف فوقه.

**الدرج المستخبي، تلات سطور مع بعض:**

- [[transform: translateX(var(--off))]]: بيزقّه برّه الشاشة بعرضه كله. والـ [[translateX]] مش logical: الموجب دايمًا يمين. عشان كده [[--off]] بـ [[100%]] في الإنجليزي و [[-100%]] في العربي.
- [[visibility: hidden]]: من غيرها الدرج مش باين بس لينكاته لسه موجودة، والـ Tab بيدخلها واحد واحد في الضلمة.
- [[transition: ..., visibility 0s 0.25s]]: وهو بيقفل، الإخفا بيستنى ربع ثانية لحد ما الحركة تخلص. من غير التأخير الدرج كان هيختفي فجأة.

**الأرقام بأسامي:** [[--z-header]] و [[--z-scrim]] و [[--z-drawer]]. لما تقرا الأسامي بتعرف مين فوق مين، ولما تزوّد طبقة بتعرف مكانها. الـ 9999 مبتقولش حاجة.

**ليه الغطا جوه الهيدر:** دي أكتر حاجة بتوقّع الناس في القوايم. الهيدر عليه [[sticky]] ومعاه [[z-index]]، فبقى طبقة لوحده. كل اللي جواه بيترتب **جواه بس**. لو الغطا برّه الهيدر، المقارنة بتبقى بين الهيدر كله (10) والغطا (20)، والـ 30 بتاعة الدرج مبتدخلش في الحساب أصلًا. فالغطا بيبقى فوق الدرج، واللينكات مبتتداسش. جرّبتها: نقلت الغطا لآخر الـ body، و [[elementFromPoint]] في نص الدرج رجّع الغطا. ولما الاتنين جوه الهيدر، الـ 30 بتتقارن بالـ 20.

**[[scroll-margin-top]] على الأقسام:** اللينك بيودّي القسم لأول الشاشة، وأول الشاشة عليها هيدر. المسافة دي بتوقّفه تحته.

**في [[nav.js]]:**

- [[{ passive: true }]]: وعد للمتصفح إن الدالة مش هتوقّف الـ scroll، فبيحرّك الصفحة على طول ومبيستناهاش.
- لما تقفل بـ Escape الـ focus بيرجع لزرار القايمة، عشان اللي ماشي بالكيبورد يكمّل من مكانه.

**[[prefers-reduced-motion]]:** ناس بتقفل الحركة من إعدادات الجهاز لأنها بتدوّخهم. عندهم الدرج بيفتح ويقفل على طول.

**القياس من Chrome على 360×740 (من الشمال لليمين):**

| الحالة | عربي | إنجليزي |
|---|---|---|
| الهيدر عند scroll 0 | شفاف | شفاف |
| الهيدر عند scroll 41 | [[rgb(38, 20, 42)]] | [[rgb(38, 20, 42)]] |
| الدرج مقفول | من [[-288]] لحد [[0]] | من [[360]] لحد [[648]] |
| الدرج مفتوح | من [[0]] لحد [[288]] | من [[72]] لحد [[360]] |
| اللي في نص الدرج | [[nav#drawer]] | [[nav#drawer]] |
| نفسه لو الغطا برّه الهيدر | [[div.scrim]] |  |
| عرض الصفحة وهو مقفول | [[360]] | [[360]] |` },
        { lvl: "متوسط",
          dir: "docs-toc",
          t: R`صفحة docs بفهرس لازق`,
          site: 1,
          pic: "docs-toc",
          what: R`صفحة توثيق لمكتبة JavaScript متخيلة اسمها «رف». الكلام طويل وفيه ٨ عناوين، والفهرس دلوقتي صندوق فوق بيختفي أول ما تنزل. عليك [[css/layout.css]]:
• الشريط اللي فوق لازق طوله 60px.
• من 1024px وطالع: عمودين، الفهرس 240px والكلام الباقي، وبينهم 64px. والفهرس لازق تحت الشريط بـ 24px وانت بتقرا.
• تحت 1024px: الفهرس صندوق [[<details>]] مقفول فوق الكلام، بيتفتح بالضغط.
• أي لينك في الفهرس يوقّف العنوان تحت الشريط بـ 16px، مش وراه.
• على أي عرض، حتى 360، مفيش scroll أفقي في الصفحة.
من درس [[sticky و fixed]] و [[media queries]].`,
          tree: R`docs-toc/ | فولدر الصفحة
  index.html | التوثيق كله والفهرس. جاهز ومتغيّرش فيه حاجة
  css/ | ملفات الشكل، في ملفين | أي صفحة توثيق تانية هتاخد layout.css زي ما هو، وتغيّر الألوان بس
    theme.css | الخطوط والألوان وشكل الكود ورف الكتب. جاهز ومتلمسهوش
    layout.css | الشريط والعمودين والفهرس اللازق. انت اللي بتعمله
  js/ | السكربت
    toc.js | بيفتح الفهرس على الشاشة الواسعة. جاهز
  images/ | الرسومات
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/layout.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>البداية | توثيق «رف»</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
  <script src="js/toc.js" defer></script>
</head>
<body>
  <header class="top">
    <a class="logo" href="#intro"><img src="images/logo.svg" alt="" width="36" height="36"> رف</a>
    <p>الإصدار <bdi>2.1</bdi></p>
  </header>

  <div class="layout">
    <details class="toc" id="toc">
      <summary>المحتويات</summary>
      <nav aria-label="محتويات الصفحة">
        <ol>
          <li><a href="#intro">مقدمة</a></li>
          <li><a href="#install">التثبيت</a></li>
          <li><a href="#first">أول رف</a></li>
          <li><a href="#options">الخيارات</a></li>
          <li><a href="#colors">ألوان الخشب</a></li>
          <li><a href="#events">لما حد يسحب كتاب</a></li>
          <li><a href="#a11y">الكيبورد وقارئ الشاشة</a></li>
          <li><a href="#faq">أسئلة</a></li>
        </ol>
      </nav>
    </details>

    <main class="doc">
      <h1 id="intro">اعرض كتبك على رف</h1>
      <p class="lead">«رف» مكتبة JavaScript صغيرة: بتديها قايمة كتب، وبترسمهم واقفين على رف خشب. ملف واحد، ومن غير أي مكتبة تانية معاه.</p>
      <div class="shelf" role="img" aria-label="رف خشب عليه ست كتب واقفة جنب بعض"><span class="book" style="--h: 150px; --c: #1f3d36; --k: #fff">بيت على البحر</span><span class="book" style="--h: 128px; --c: #c43f31; --k: #fff">مدينة من ورق</span><span class="book" style="--h: 164px; --c: #f4c95d; --k: #222">ألف ليلة</span><span class="book" style="--h: 118px; --c: #3066be; --k: #fff">النقطة</span><span class="book" style="--h: 142px; --c: #eee4d0; --k: #222">صيف قديم</span><span class="book" style="--h: 156px; --c: #222; --k: #fff">الحي</span></div>

      <h2 id="install">التثبيت</h2>
      <p>نزّل <code>raf.js</code> وحطه جنب صفحتك، واربطه قبل ما تقفل الـ <code>body</code>:</p>
      <pre tabindex="0"><code>&lt;script src="raf.js"&gt;&lt;/script&gt;</code></pre>
      <p>الملف حجمه ٤ كيلو، ومفيش حاجة تانية تتنزّل.</p>

      <h2 id="first">أول رف</h2>
      <p>اعمل عنصر فاضي في الصفحة، واديله <code>id</code>:</p>
      <pre tabindex="0"><code>&lt;div id="shelf"&gt;&lt;/div&gt;</code></pre>
      <p>ونادي الدالة باسمه وبقايمة الكتب:</p>
      <pre tabindex="0"><code>raf('#shelf', [
  'بيت على البحر',
  'مدينة من ورق',
]);</code></pre>
      <p>كل كتاب بياخد لون وطول من اسمه، فنفس الكتاب بيطلع بنفس الشكل في كل مرة.</p>

      <h2 id="options">الخيارات</h2>
      <p>التالت في الترتيب كائن فيه الإعدادات، وكلها اختيارية:</p>
      <div class="table" tabindex="0" role="region" aria-label="جدول الخيارات">
        <table>
          <thead><tr><th scope="col">الاسم</th><th scope="col">القيمة لو مكتبتهاش</th><th scope="col">بيعمل إيه</th></tr></thead>
          <tbody>
            <tr><th scope="row"><code>perShelf</code></th><td><code>12</code></td><td>عدد الكتب قبل ما يبدأ رف جديد</td></tr>
            <tr><th scope="row"><code>wood</code></th><td><code>'oak'</code></td><td>لون الخشب</td></tr>
            <tr><th scope="row"><code>lean</code></th><td><code>true</code></td><td>آخر كتاب يميل على اللي قبله</td></tr>
            <tr><th scope="row"><code>onPull</code></th><td>مفيش</td><td>دالة بتشتغل لما حد يدوس على كتاب</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="colors">ألوان الخشب</h2>
      <p>تلات أنواع جاهزة: <code>oak</code> فاتح، و <code>walnut</code> غامق، و <code>white</code> مدهون أبيض. ولو عندك لون تاني، غيّر المتغيّر:</p>
      <pre tabindex="0"><code>#shelf {
  --raf-wood: #7a4a2b;
}</code></pre>

      <h2 id="events">لما حد يسحب كتاب</h2>
      <p>الدالة بتستلم اسم الكتاب ومكانه على الرف:</p>
      <pre tabindex="0"><code>raf('#shelf', books, {
  onPull(title, index) {
    console.log(title, index);
  },
});</code></pre>
      <p>لو رجّعت <code>false</code> الكتاب بيفضل في مكانه.</p>

      <h2 id="a11y">الكيبورد وقارئ الشاشة</h2>
      <p>الرف قايمة عادية، وكل كتاب زرار. الـ Tab بيدخل الرف مرة واحدة، والأسهم بتتنقل بين الكتب، و Enter بيسحب الكتاب.</p>
      <p>قارئ الشاشة بيقول اسم الكتاب ومكانه: «مدينة من ورق، ٢ من ٦».</p>

      <h2 id="faq">أسئلة</h2>
      <h3>بتشتغل من غير إنترنت؟</h3>
      <p>أيوه. الملف كله عندك، ومبيطلبش أي حاجة من برّه.</p>
      <h3>ينفع أحط صور الأغلفة؟</h3>
      <p>لأ. الرف بيعرض كعب الكتاب. لو عايز الأغلفة، grid عادي هيبقى أسهل.</p>
    </main>
  </div>

  <footer class="end">توثيق «رف»، مكتبة متخيلة. آخر تعديل: ديسمبر ٢٠٢٦</footer>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: الخطوط والألوان والكود والرف المرسوم.
   مفيش هنا أماكن: الشريط والفهرس والأعمدة شغلك في layout.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ol, pre { margin: 0; }
body { background: #fbfaf6; color: #222; font: 18px/1.8 system-ui, "Segoe UI", Tahoma, sans-serif; }
code { direction: ltr; unicode-bidi: isolate; font: 0.92em/1.6 Consolas, "Courier New", monospace; }
p code, td code, th code { padding: 1px 6px; background: #ece7da; }

.top { background: #222; color: #fbfaf6; }
.top p { font-size: 16px; }
.logo { display: flex; align-items: center; gap: 10px; color: inherit; font-size: 24px; font-weight: 900; text-decoration: none; }

.toc summary { font-size: 18px; font-weight: 800; }
.toc ol { padding: 0; list-style: none; }
.toc a { display: block; padding: 6px 14px; border-inline-start: 4px solid #d9d2c0; color: #222; text-decoration: none; }
.toc a:hover { border-color: #e2574c; background: #ece7da; }

h1 { font-size: clamp(38px, 5.4vw, 64px); line-height: 1.2; font-weight: 900; }
h2 { margin-top: 56px; padding-top: 20px; border-top: 3px solid #222; font-size: 32px; line-height: 1.4; }
h3 { margin-top: 20px; font-size: 21px; }
.lead { margin-top: 12px; font-size: 21px; }
.doc p { max-width: 36em; margin-block: 12px; }
pre { overflow-x: auto; margin-block: 16px; padding: 18px 20px; border-inline-start: 8px solid #e2574c; background: #222; color: #f8efd9; direction: ltr; text-align: left; }

/* الرف المرسوم: كعوب كتب واقفة على لوح خشب */
.shelf { display: flex; align-items: flex-end; gap: 5px; margin-top: 28px; padding: 28px 24px 0; border-bottom: 18px solid #9a6236; background: #e9dcc3; overflow: hidden; }
.book { display: grid; place-items: center; width: 52px; height: var(--h); background: linear-gradient(90deg, rgb(0 0 0 / 0.18), transparent 25% 80%, rgb(0 0 0 / 0.14)) var(--c); color: var(--k); font-size: 15px; font-weight: 700; line-height: 1; writing-mode: vertical-rl; white-space: nowrap; }
.book:last-child { transform: rotate(7deg); transform-origin: 100% 100%; margin-inline-start: 14px; }

.table { overflow-x: auto; }
table { width: 100%; min-width: 520px; border-collapse: collapse; }
th, td { padding: 10px 8px; border-bottom: 1px solid #d9d2c0; text-align: start; }
thead th { border-bottom: 3px solid #222; }
.end { margin-top: 72px; padding: 24px 20px; background: #ece7da; font-size: 16px; text-align: center; }
:focus-visible { outline: 3px solid #3066be; outline-offset: 3px; }
.top :focus-visible { outline-color: #f4c95d; }
~~~

~~~js js/toc.js
// جاهز. <details> المقفول بيخبّي اللي جواه مهما كتبت في الـ CSS،
// فعلى الشاشة الكبيرة لازم يتفتح من هنا
const toc = document.getElementById('toc');
const wide = matchMedia('(min-width: 1024px)');
const sync = () => { toc.open = wide.matches; };
wide.addEventListener('change', sync);
sync();
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36"><path d="M4 28H32" stroke="#c9864f" stroke-width="5"/><path d="M6 8h6v17H6Z" fill="#e2574c"/><path d="M14 4h6v21h-6Z" fill="#f4c95d"/><path d="M23.5 8.8l5.7-1.8 5 16.4-5.7 1.8Z" fill="#fbfaf6"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[docs-toc.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[docs-toc]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd docs-toc
ni css/layout.css
code .
~~~

~~~bash
cd docs-toc
touch css/layout.css
code .
~~~

**٣. افتح [[index.html]] على شاشة واسعة ودوس «أسئلة» في الفهرس.** هتنزل للعنوان، بس عشان تروح لعنوان تاني لازم ترجع لأول الصفحة. دي المشكلة اللي الفهرس اللازق بيحلها.

**٤. اعمل العمودين الأول، وبعدهم [[sticky]].** ولو كتبت [[position: sticky]] والفهرس لسه بيطلع مع الصفحة، متزوّدش سطور: المشكلة في طوله، والحل سطر واحد.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 1280: انزل لآخر الصفحة والفهرس لسه عند 84 من فوق. ودوس «الخيارات»: العنوان بيقف عند 76 والشريط بيخلص عند 60. وعلى 768: الفهرس مقفول وفوق الكلام، ومفيش scroll أفقي. ومفيش [[overflow]] على أي عنصر من اللي الفهرس جواهم.`,
          sol: R`~~~css css/layout.css
:root { --top-h: 60px; }

/* الشريط: لازق فوق طول الصفحة */
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--top-h);
  padding-inline: max(20px, (100% - 1160px) / 2);
}

.layout { max-width: 1200px; margin-inline: auto; padding: 24px 20px; }
.doc { min-width: 0; }

/* اللينك بيوقف العنوان تحت الشريط بـ 16px، مش وراه */
.doc h1, .doc h2 { scroll-margin-top: calc(var(--top-h) + 16px); }

/* الموبايل والتابلت: الفهرس صندوق مقفول فوق الكلام */
.toc { margin-bottom: 28px; border: 3px solid #222; }
.toc summary { padding: 10px 16px; cursor: pointer; }
.toc ol { padding: 0 16px 16px; }

/* الكمبيوتر: عمودين، والفهرس لازق وانت بتقرا */
@media (min-width: 1024px) {
  .layout { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 64px; padding-top: 48px; }
  .toc {
    position: sticky;
    top: calc(var(--top-h) + 24px);
    align-self: start;              /* من غيرها طوله يبقى قد الكلام كله، ومش هيلاقي مكان يتحرك فيه */
    margin: 0;
    border: 0;
  }
  .toc summary { display: none; }   /* toc.js بيفتحه هنا دايمًا */
  .toc ol { padding: 0; }
}
~~~

~~~view 760 740 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>البداية | توثيق «رف»</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
  <script src="js/toc.js" defer></script>
</head>
<body>
  <header class="top">
    <a class="logo" href="#intro"><img src="images/logo.svg" alt="" width="36" height="36"> رف</a>
    <p>الإصدار <bdi>2.1</bdi></p>
  </header>

  <div class="layout">
    <details class="toc" id="toc">
      <summary>المحتويات</summary>
      <nav aria-label="محتويات الصفحة">
        <ol>
          <li><a href="#intro">مقدمة</a></li>
          <li><a href="#install">التثبيت</a></li>
          <li><a href="#first">أول رف</a></li>
          <li><a href="#options">الخيارات</a></li>
          <li><a href="#colors">ألوان الخشب</a></li>
          <li><a href="#events">لما حد يسحب كتاب</a></li>
          <li><a href="#a11y">الكيبورد وقارئ الشاشة</a></li>
          <li><a href="#faq">أسئلة</a></li>
        </ol>
      </nav>
    </details>

    <main class="doc">
      <h1 id="intro">اعرض كتبك على رف</h1>
      <p class="lead">«رف» مكتبة JavaScript صغيرة: بتديها قايمة كتب، وبترسمهم واقفين على رف خشب. ملف واحد، ومن غير أي مكتبة تانية معاه.</p>
      <div class="shelf" role="img" aria-label="رف خشب عليه ست كتب واقفة جنب بعض"><span class="book" style="--h: 150px; --c: #1f3d36; --k: #fff">بيت على البحر</span><span class="book" style="--h: 128px; --c: #c43f31; --k: #fff">مدينة من ورق</span><span class="book" style="--h: 164px; --c: #f4c95d; --k: #222">ألف ليلة</span><span class="book" style="--h: 118px; --c: #3066be; --k: #fff">النقطة</span><span class="book" style="--h: 142px; --c: #eee4d0; --k: #222">صيف قديم</span><span class="book" style="--h: 156px; --c: #222; --k: #fff">الحي</span></div>

      <h2 id="install">التثبيت</h2>
      <p>نزّل <code>raf.js</code> وحطه جنب صفحتك، واربطه قبل ما تقفل الـ <code>body</code>:</p>
      <pre tabindex="0"><code>&lt;script src="raf.js"&gt;&lt;/script&gt;</code></pre>
      <p>الملف حجمه ٤ كيلو، ومفيش حاجة تانية تتنزّل.</p>

      <h2 id="first">أول رف</h2>
      <p>اعمل عنصر فاضي في الصفحة، واديله <code>id</code>:</p>
      <pre tabindex="0"><code>&lt;div id="shelf"&gt;&lt;/div&gt;</code></pre>
      <p>ونادي الدالة باسمه وبقايمة الكتب:</p>
      <pre tabindex="0"><code>raf('#shelf', [
  'بيت على البحر',
  'مدينة من ورق',
]);</code></pre>
      <p>كل كتاب بياخد لون وطول من اسمه، فنفس الكتاب بيطلع بنفس الشكل في كل مرة.</p>

      <h2 id="options">الخيارات</h2>
      <p>التالت في الترتيب كائن فيه الإعدادات، وكلها اختيارية:</p>
      <div class="table" tabindex="0" role="region" aria-label="جدول الخيارات">
        <table>
          <thead><tr><th scope="col">الاسم</th><th scope="col">القيمة لو مكتبتهاش</th><th scope="col">بيعمل إيه</th></tr></thead>
          <tbody>
            <tr><th scope="row"><code>perShelf</code></th><td><code>12</code></td><td>عدد الكتب قبل ما يبدأ رف جديد</td></tr>
            <tr><th scope="row"><code>wood</code></th><td><code>'oak'</code></td><td>لون الخشب</td></tr>
            <tr><th scope="row"><code>lean</code></th><td><code>true</code></td><td>آخر كتاب يميل على اللي قبله</td></tr>
            <tr><th scope="row"><code>onPull</code></th><td>مفيش</td><td>دالة بتشتغل لما حد يدوس على كتاب</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="colors">ألوان الخشب</h2>
      <p>تلات أنواع جاهزة: <code>oak</code> فاتح، و <code>walnut</code> غامق، و <code>white</code> مدهون أبيض. ولو عندك لون تاني، غيّر المتغيّر:</p>
      <pre tabindex="0"><code>#shelf {
  --raf-wood: #7a4a2b;
}</code></pre>

      <h2 id="events">لما حد يسحب كتاب</h2>
      <p>الدالة بتستلم اسم الكتاب ومكانه على الرف:</p>
      <pre tabindex="0"><code>raf('#shelf', books, {
  onPull(title, index) {
    console.log(title, index);
  },
});</code></pre>
      <p>لو رجّعت <code>false</code> الكتاب بيفضل في مكانه.</p>

      <h2 id="a11y">الكيبورد وقارئ الشاشة</h2>
      <p>الرف قايمة عادية، وكل كتاب زرار. الـ Tab بيدخل الرف مرة واحدة، والأسهم بتتنقل بين الكتب، و Enter بيسحب الكتاب.</p>
      <p>قارئ الشاشة بيقول اسم الكتاب ومكانه: «مدينة من ورق، ٢ من ٦».</p>

      <h2 id="faq">أسئلة</h2>
      <h3>بتشتغل من غير إنترنت؟</h3>
      <p>أيوه. الملف كله عندك، ومبيطلبش أي حاجة من برّه.</p>
      <h3>ينفع أحط صور الأغلفة؟</h3>
      <p>لأ. الرف بيعرض كعب الكتاب. لو عايز الأغلفة، grid عادي هيبقى أسهل.</p>
    </main>
  </div>

  <footer class="end">توثيق «رف»، مكتبة متخيلة. آخر تعديل: ديسمبر ٢٠٢٦</footer>
</body>
</html>
~~~

**هتشوف إيه:** على الشاشة الواسعة فهرس على اليمين واقف مكانه، والكلام والرف بيتحركوا جنبه. وعلى الموبايل صندوق «المحتويات» مقفول، بيتفتح لما تدوس عليه.

**[[align-self: start]] أهم سطر هنا:** الـ grid بيمط كل عمود لطول الصف. فالفهرس كان طوله هيبقى قد الكلام كله، حوالي 3000px. والـ sticky بيتحرك جوه أبوه بس، وعنصر طوله قد أبوه ملوش مكان يتحرك فيه. السطر ده بيرجّعه لطوله الطبيعي (355px)، فيلاقي مكان.

**[[top: calc(var(--top-h) + 24px)]]:** الفهرس بيلزق تحت الشريط، مش في أول الشاشة. من غيرها كان هيقف ورا الشريط.

**ليه [[overflow]] على أي أب بيموّته:** الـ sticky بيلزق في أقرب صندوق بيعمل scroll. و [[overflow: hidden]] بيخلي العنصر صندوق scroll، حتى لو مفيهوش شريط. جرّبتها على [[.layout]]: الفهرس بقى يلزق فيه، وهو نفسه بيطلع مع الصفحة، فالفهرس طلع معاه.

**[[scroll-margin-top]] على العناوين:** لينك [[#options]] بيجيب العنوان لأول الشاشة بالظبط، يعني ورا الشريط. الخاصية دي بتقول للمتصفح «سيب المسافة دي فوقي».

**[[minmax(0, 1fr)]] مش [[1fr]]:** ده احتياط. الـ [[1fr]] لوحدها مبترضاش تصغر عن أطول كلمة أو سطر كود جواها، فلو حد زوّد سطر كود طويل كان ممكن يزق الصفحة كلها. الصفر بيسمح للعمود يصغر. بالكود الموجود دلوقتي الاتنين واحد: جرّبت [[1fr]] على 1024 و 1280 والعرض متغيّرش.

**ليه [[toc.js]] موجود:** [[<details>]] المقفول بيخبّي اللي جواه مهما كتبت في الـ CSS. فعلى الشاشة الواسعة لازم يتفتح فعلًا، و [[matchMedia]] بيعمل ده وبيتابع لو عرض الشاشة اتغيّر. وساعتها [[summary]] مستخبي، فبيبان فهرس عادي.

**القياس من Chrome على 1280×800 (المسافة من أول الشاشة):**

| الاختبار | النتيجة |
|---|---|
| آخر الشريط | [[60]] |
| «التثبيت» و «الخيارات» بعد الضغط | [[76]] |
| الفهرس بعد scroll لآخر الصفحة | [[84]]، لسه ظاهر |
| من غير [[align-self: start]]، بعد scroll 1500 | [[-1392]]، وطوله 3055 |
| مع [[overflow: hidden]] على الأب، بعد scroll 1500 | [[-1308]]، طلع مع الصفحة |
| شاشة 768 | الفهرس مقفول، وعرض الصفحة [[768]] |

**آخر عنوان مختلف:** «أسئلة» بيقف عند 343 مش 76. الصفحة خلصت تحته، فمفيش مكان ينزل أكتر من كده. ده طبيعي.` },
        { lvl: "متوسط",
          dir: "sticky-fix",
          t: R`صلّح ملخص طلب sticky مغطّي الشاشة`,
          site: 1,
          pic: "sticky-fix",
          what: R`**صلّح الكود البايظ:** «نت الحارة» شركة نت متخيلة، وفي صفحة اختيار الباقة ملخص للطلب [[position: sticky; top: 0]] على كل الشاشات. وصلت شكوتين:
• «على الموبايل الصفحة واقفة مبتتحركش»: الملخص واخد أغلب الشاشة، والباقات بتعدّي من تحته.
• «على اللابتوب الصغير مفيش زرار كمّل الطلب»: الملخص أطول من الشاشة، وآخره مبيبانش.
افتح [[broken.html]] وقيس العطلين الأول. وبعدين اكتب النسخة السليمة في [[css/layout.css]]، ومن غير ما تشيل الـ sticky من الكمبيوتر.
من درس [[sticky و fixed]] و [[media queries]].`,
          tree: R`sticky-fix/ | فولدر الصفحة
  broken.html | الصفحة زي ما وصلت، ومربوطة بـ broken.css. اقراها وقيس عليها، وسيبها زي ما هي
  index.html | نفس الصفحة بالظبط، ومربوطة بـ layout.css بتاعك
  css/ | ملفات الشكل | البايظ والسليم في ملفين، فتقدر تقارن بينهم وانت شغال
    theme.css | الألوان والخطوط والباقات. مفيهوش عطل، ومتلمسهوش
    broken.css | مكان الملخص والباقات، وفيه العطلين
    layout.css | النسخة السليمة. انت اللي بتعملها
  images/ | الرسومات، جاهزة
    speed-100.svg | عدّاد سرعة أول باقة
    speed-200.svg | عدّاد التانية
    speed-400.svg | عدّاد التالتة
    speed-max.svg | عدّاد اللي من غير حد
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/layout.css]]. دي الملفات لو عايز تقراها:

~~~html broken.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اختار باقتك | نت الحارة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/broken.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> نت الحارة</p>
    <p>خطوة ٢ من ٣</p>
  </header>

  <main>
    <h1>اختار باقتك</h1>

    <div class="layout">
      <aside class="summary" aria-label="ملخص اختيارك">
        <h2>اختيارك</h2>
        <p class="summary__plan">٢٠٠ جيجا</p>
        <ul>
          <li>سرعة لحد ١٠٠ ميجا</li>
          <li>راوتر مجاني</li>
          <li>تركيب خلال ٤٨ ساعة</li>
          <li>دعم فني ٢٤ ساعة</li>
          <li>مكالمات أرضي مجانًا</li>
          <li>تجديد تلقائي كل شهر</li>
          <li>إلغاء في أي وقت</li>
          <li>خصم ١٠٪ لو دفعت سنة</li>
        </ul>
        <p class="summary__total">الإجمالي <b>٤٥٠ جنيه</b> في الشهر</p>
        <a class="summary__btn" href="#done">كمّل الطلب</a>
      </aside>

      <section class="plans" aria-label="الباقات">
        <article class="plan">
          <img src="images/speed-100.svg" alt="" width="240" height="140">
          <h2>١٠٠ جيجا</h2>
          <p class="plan__price"><b>٣٠٠</b> جنيه في الشهر</p>
          <p>لشخص واحد: مذاكرة، وواتساب، ومسلسل بالليل.</p>
          <p class="plan__speed">لحد ٣٠ ميجا</p>
        </article>
        <article class="plan plan--on">
          <img src="images/speed-200.svg" alt="" width="240" height="140">
          <h2>٢٠٠ جيجا</h2>
          <p class="plan__price"><b>٤٥٠</b> جنيه في الشهر</p>
          <p>لبيت صغير: تلات موبايلات وشاشة شغالين مع بعض.</p>
          <p class="plan__speed">لحد ١٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-400.svg" alt="" width="240" height="140">
          <h2>٤٠٠ جيجا</h2>
          <p class="plan__price"><b>٧٠٠</b> جنيه في الشهر</p>
          <p>للبيت اللي فيه ألعاب أونلاين وأفلام 4K.</p>
          <p class="plan__speed">لحد ٢٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-max.svg" alt="" width="240" height="140">
          <h2>من غير حد</h2>
          <p class="plan__price"><b>١١٠٠</b> جنيه في الشهر</p>
          <p>للشغل من البيت: رفع فيديوهات، ومكالمات طول اليوم.</p>
          <p class="plan__speed">لحد ٣٠٠ ميجا</p>
        </article>
      </section>
    </div>

    <section class="done" id="done">
      <h2>الخطوة الجاية</h2>
      <p>هناخد عنوانك، ونقولك أقرب ميعاد للتركيب.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ نت الحارة (اسم متخيل)</footer>
</body>
</html>
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اختار باقتك | نت الحارة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> نت الحارة</p>
    <p>خطوة ٢ من ٣</p>
  </header>

  <main>
    <h1>اختار باقتك</h1>

    <div class="layout">
      <aside class="summary" aria-label="ملخص اختيارك">
        <h2>اختيارك</h2>
        <p class="summary__plan">٢٠٠ جيجا</p>
        <ul>
          <li>سرعة لحد ١٠٠ ميجا</li>
          <li>راوتر مجاني</li>
          <li>تركيب خلال ٤٨ ساعة</li>
          <li>دعم فني ٢٤ ساعة</li>
          <li>مكالمات أرضي مجانًا</li>
          <li>تجديد تلقائي كل شهر</li>
          <li>إلغاء في أي وقت</li>
          <li>خصم ١٠٪ لو دفعت سنة</li>
        </ul>
        <p class="summary__total">الإجمالي <b>٤٥٠ جنيه</b> في الشهر</p>
        <a class="summary__btn" href="#done">كمّل الطلب</a>
      </aside>

      <section class="plans" aria-label="الباقات">
        <article class="plan">
          <img src="images/speed-100.svg" alt="" width="240" height="140">
          <h2>١٠٠ جيجا</h2>
          <p class="plan__price"><b>٣٠٠</b> جنيه في الشهر</p>
          <p>لشخص واحد: مذاكرة، وواتساب، ومسلسل بالليل.</p>
          <p class="plan__speed">لحد ٣٠ ميجا</p>
        </article>
        <article class="plan plan--on">
          <img src="images/speed-200.svg" alt="" width="240" height="140">
          <h2>٢٠٠ جيجا</h2>
          <p class="plan__price"><b>٤٥٠</b> جنيه في الشهر</p>
          <p>لبيت صغير: تلات موبايلات وشاشة شغالين مع بعض.</p>
          <p class="plan__speed">لحد ١٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-400.svg" alt="" width="240" height="140">
          <h2>٤٠٠ جيجا</h2>
          <p class="plan__price"><b>٧٠٠</b> جنيه في الشهر</p>
          <p>للبيت اللي فيه ألعاب أونلاين وأفلام 4K.</p>
          <p class="plan__speed">لحد ٢٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-max.svg" alt="" width="240" height="140">
          <h2>من غير حد</h2>
          <p class="plan__price"><b>١١٠٠</b> جنيه في الشهر</p>
          <p>للشغل من البيت: رفع فيديوهات، ومكالمات طول اليوم.</p>
          <p class="plan__speed">لحد ٣٠٠ ميجا</p>
        </article>
      </section>
    </div>

    <section class="done" id="done">
      <h2>الخطوة الجاية</h2>
      <p>هناخد عنوانك، ونقولك أقرب ميعاد للتركيب.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ نت الحارة (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/broken.css
/* البايظ: ده اللي هتصلّحه. سيبه زي ما هو، واكتب النسخة السليمة في layout.css */
.layout { display: flex; flex-direction: column; gap: 16px; }

.summary { position: sticky; top: 0; z-index: 1; }

@media (min-width: 768px) {
  .layout { flex-direction: row-reverse; align-items: flex-start; }
  .summary { flex: 0 0 300px; }
  .plans { flex: 1; }
}
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: الألوان والخطوط وشكل الباقات. الأماكن كلها في الملف التاني */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, p, ul { margin: 0; }
img { display: block; max-width: 100%; height: auto; }

body { background: #ffe14d; color: #101a5c; font: 18px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
.top, main, .end { padding-inline: max(16px, (100% - 1080px) / 2); }
.top { display: flex; justify-content: space-between; align-items: center; padding-block: 12px; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 900; }
.brand img { width: 40px; }
h1 { padding-block: 16px 24px; font-size: clamp(42px, 6.4vw, 84px); line-height: 1.15; font-weight: 900; }

.summary { padding: 20px; border: 4px solid #101a5c; background: white; }
.summary h2 { font-size: 20px; }
.summary__plan { font-size: 34px; line-height: 1.3; font-weight: 900; }
.summary ul { margin-block: 8px 12px; padding-inline-start: 22px; }
.summary__total { padding-block: 10px; border-top: 4px solid #101a5c; }
.summary__total b { font-size: 24px; }
.summary__btn { display: block; padding: 12px; background: #c81d5e; color: white; font-size: 20px; font-weight: 700; text-align: center; text-decoration: none; }
.summary__btn:hover { background: #101a5c; }

.plan { min-height: 224px; margin-bottom: 16px; padding: 24px; background: #1f36d1; color: white; }
.plan--on { background: #101a5c; box-shadow: inset 0 0 0 6px #c81d5e; }
.plan { display: grid; grid-template-columns: minmax(0, 1fr) clamp(84px, 24%, 200px); gap: 0 24px; align-content: center; }
.plan img { grid-column: 2; grid-row: 1 / 5; align-self: center; }
.plan > :not(img) { grid-column: 1; }
.plan h2 { font-size: 36px; line-height: 1.3; font-weight: 900; }
.plan__price b { font-size: 26px; color: #ffe14d; }
.plan__speed { margin-top: 8px; font-weight: 700; }

.done { padding-block: 32px 48px; }
.done h2 { font-size: 30px; }
.end { padding-block: 16px; background: #101a5c; color: white; font-size: 16px; }
:focus-visible { outline: 3px solid #101a5c; outline-offset: 3px; }
~~~

~~~svg images/speed-100.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140" width="240" height="140"><g fill="none" stroke-width="13" stroke-linecap="round"><path d="M36.0 124.0L10.0 124.0" stroke="#ffe14d"/><path d="M40.1 98.0L15.4 90.0" stroke="#ffe14d"/><path d="M52.0 74.6L31.0 59.3" stroke="#7f8ff0"/><path d="M70.6 56.0L55.3 35.0" stroke="#7f8ff0"/><path d="M94.0 44.1L86.0 19.4" stroke="#7f8ff0"/><path d="M120.0 40.0L120.0 14.0" stroke="#7f8ff0"/><path d="M146.0 44.1L154.0 19.4" stroke="#7f8ff0"/><path d="M169.4 56.0L184.7 35.0" stroke="#7f8ff0"/><path d="M188.0 74.6L209.0 59.3" stroke="#7f8ff0"/><path d="M199.9 98.0L224.6 90.0" stroke="#7f8ff0"/><path d="M204.0 124.0L230.0 124.0" stroke="#7f8ff0"/></g><path d="M117.2 132.6L53.4 102.4L122.8 115.4Z" fill="#fff"/><circle cx="120" cy="124" r="13" fill="#fff"/></svg>
~~~

~~~svg images/speed-200.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140" width="240" height="140"><g fill="none" stroke-width="13" stroke-linecap="round"><path d="M36.0 124.0L10.0 124.0" stroke="#ffe14d"/><path d="M40.1 98.0L15.4 90.0" stroke="#ffe14d"/><path d="M52.0 74.6L31.0 59.3" stroke="#ffe14d"/><path d="M70.6 56.0L55.3 35.0" stroke="#ffe14d"/><path d="M94.0 44.1L86.0 19.4" stroke="#ffe14d"/><path d="M120.0 40.0L120.0 14.0" stroke="#7f8ff0"/><path d="M146.0 44.1L154.0 19.4" stroke="#7f8ff0"/><path d="M169.4 56.0L184.7 35.0" stroke="#7f8ff0"/><path d="M188.0 74.6L209.0 59.3" stroke="#7f8ff0"/><path d="M199.9 98.0L224.6 90.0" stroke="#7f8ff0"/><path d="M204.0 124.0L230.0 124.0" stroke="#7f8ff0"/></g><path d="M111.4 126.8L98.4 57.4L128.6 121.2Z" fill="#fff"/><circle cx="120" cy="124" r="13" fill="#fff"/></svg>
~~~

~~~svg images/speed-400.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140" width="240" height="140"><g fill="none" stroke-width="13" stroke-linecap="round"><path d="M36.0 124.0L10.0 124.0" stroke="#ffe14d"/><path d="M40.1 98.0L15.4 90.0" stroke="#ffe14d"/><path d="M52.0 74.6L31.0 59.3" stroke="#ffe14d"/><path d="M70.6 56.0L55.3 35.0" stroke="#ffe14d"/><path d="M94.0 44.1L86.0 19.4" stroke="#ffe14d"/><path d="M120.0 40.0L120.0 14.0" stroke="#ffe14d"/><path d="M146.0 44.1L154.0 19.4" stroke="#ffe14d"/><path d="M169.4 56.0L184.7 35.0" stroke="#ffe14d"/><path d="M188.0 74.6L209.0 59.3" stroke="#7f8ff0"/><path d="M199.9 98.0L224.6 90.0" stroke="#7f8ff0"/><path d="M204.0 124.0L230.0 124.0" stroke="#7f8ff0"/></g><path d="M112.7 118.7L161.1 67.4L127.3 129.3Z" fill="#fff"/><circle cx="120" cy="124" r="13" fill="#fff"/></svg>
~~~

~~~svg images/speed-max.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140" width="240" height="140"><g fill="none" stroke-width="13" stroke-linecap="round"><path d="M36.0 124.0L10.0 124.0" stroke="#ffe14d"/><path d="M40.1 98.0L15.4 90.0" stroke="#ffe14d"/><path d="M52.0 74.6L31.0 59.3" stroke="#ffe14d"/><path d="M70.6 56.0L55.3 35.0" stroke="#ffe14d"/><path d="M94.0 44.1L86.0 19.4" stroke="#ffe14d"/><path d="M120.0 40.0L120.0 14.0" stroke="#ffe14d"/><path d="M146.0 44.1L154.0 19.4" stroke="#ffe14d"/><path d="M169.4 56.0L184.7 35.0" stroke="#ffe14d"/><path d="M188.0 74.6L209.0 59.3" stroke="#ffe14d"/><path d="M199.9 98.0L224.6 90.0" stroke="#ffe14d"/><path d="M204.0 124.0L230.0 124.0" stroke="#ffe14d"/></g><path d="M120.0 115.0L190.0 124.0L120.0 133.0Z" fill="#fff"/><circle cx="120" cy="124" r="13" fill="#fff"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M4 22L24 6L44 22V44H4Z" fill="#101a5c"/><g fill="none" stroke="#ffe14d" stroke-width="4" stroke-linecap="round"><path d="M12 27Q24 17 36 27M17 33Q24 27 31 33"/></g><circle cx="24" cy="39" r="3" fill="#ffe14d"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[sticky-fix.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[sticky-fix]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd sticky-fix
ni css/layout.css
code .
~~~

~~~bash
cd sticky-fix
touch css/layout.css
code .
~~~

**٣. شوف العطلين بعينك في [[broken.html]].** دوس [[F12]] وبعدها [[Ctrl+Shift+M]]، واكتب المقاس [[360 × 640]] وانزل. وبعدين اكتب [[1280 × 400]] وانزل، ودوّر على الزرار.

**٤. انسخ [[broken.css]] في [[layout.css]]، وامسح سطر الـ sticky.** عطل الموبايل اتحل. دلوقتي رجّعه جوه الـ media query، وفكّر: إيه اللي يمنع الملخص يبقى أطول من الشاشة؟

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`في [[index.html]] على 360×640: الملخص بيطلع مع الصفحة، وبعد scroll 600 و 900 [[elementFromPoint(180, 320)]] بيرجّع حاجة من الباقات. وفي البايظة بيرجّع سطر من الملخص مهما نزلت. وعلى 1280×400 بعد scroll 600: الملخص من 16 لحد 384، يعني كله جوه الشاشة. وبالـ Tab بتوصل لـ «كمّل الطلب» وبيبان لوحده.`,
          sol: R`~~~css css/layout.css
/* الموبايل: الملخص صندوق عادي فوق، وبيطلع مع الصفحة زي أي حاجة */
.layout { display: flex; flex-direction: column; gap: 16px; }

/* الكمبيوتر: عمود جنب الباقات، لازق، وعمره ما يبقى أطول من الشاشة */
@media (min-width: 768px) {
  .layout { flex-direction: row-reverse; align-items: flex-start; }
  .plans { flex: 1; }
  .summary {
    flex: 0 0 300px;
    position: sticky;
    top: 16px;
    max-height: calc(100dvh - 32px);   /* الشاشة، ناقص 16 فوق و 16 تحت */
    overflow-y: auto;                  /* لو الشاشة قصيرة، الملخص بيعمل scroll جواه */
  }
}
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اختار باقتك | نت الحارة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> نت الحارة</p>
    <p>خطوة ٢ من ٣</p>
  </header>

  <main>
    <h1>اختار باقتك</h1>

    <div class="layout">
      <aside class="summary" aria-label="ملخص اختيارك">
        <h2>اختيارك</h2>
        <p class="summary__plan">٢٠٠ جيجا</p>
        <ul>
          <li>سرعة لحد ١٠٠ ميجا</li>
          <li>راوتر مجاني</li>
          <li>تركيب خلال ٤٨ ساعة</li>
          <li>دعم فني ٢٤ ساعة</li>
          <li>مكالمات أرضي مجانًا</li>
          <li>تجديد تلقائي كل شهر</li>
          <li>إلغاء في أي وقت</li>
          <li>خصم ١٠٪ لو دفعت سنة</li>
        </ul>
        <p class="summary__total">الإجمالي <b>٤٥٠ جنيه</b> في الشهر</p>
        <a class="summary__btn" href="#done">كمّل الطلب</a>
      </aside>

      <section class="plans" aria-label="الباقات">
        <article class="plan">
          <img src="images/speed-100.svg" alt="" width="240" height="140">
          <h2>١٠٠ جيجا</h2>
          <p class="plan__price"><b>٣٠٠</b> جنيه في الشهر</p>
          <p>لشخص واحد: مذاكرة، وواتساب، ومسلسل بالليل.</p>
          <p class="plan__speed">لحد ٣٠ ميجا</p>
        </article>
        <article class="plan plan--on">
          <img src="images/speed-200.svg" alt="" width="240" height="140">
          <h2>٢٠٠ جيجا</h2>
          <p class="plan__price"><b>٤٥٠</b> جنيه في الشهر</p>
          <p>لبيت صغير: تلات موبايلات وشاشة شغالين مع بعض.</p>
          <p class="plan__speed">لحد ١٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-400.svg" alt="" width="240" height="140">
          <h2>٤٠٠ جيجا</h2>
          <p class="plan__price"><b>٧٠٠</b> جنيه في الشهر</p>
          <p>للبيت اللي فيه ألعاب أونلاين وأفلام 4K.</p>
          <p class="plan__speed">لحد ٢٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-max.svg" alt="" width="240" height="140">
          <h2>من غير حد</h2>
          <p class="plan__price"><b>١١٠٠</b> جنيه في الشهر</p>
          <p>للشغل من البيت: رفع فيديوهات، ومكالمات طول اليوم.</p>
          <p class="plan__speed">لحد ٣٠٠ ميجا</p>
        </article>
      </section>
    </div>

    <section class="done" id="done">
      <h2>الخطوة الجاية</h2>
      <p>هناخد عنوانك، ونقولك أقرب ميعاد للتركيب.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ نت الحارة (اسم متخيل)</footer>
</body>
</html>
~~~

**والنسخة البايظة.** انزل فيها على الموبايل وشوف الملخص:

~~~view 760 700 broken.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اختار باقتك | نت الحارة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/broken.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="48" height="48"> نت الحارة</p>
    <p>خطوة ٢ من ٣</p>
  </header>

  <main>
    <h1>اختار باقتك</h1>

    <div class="layout">
      <aside class="summary" aria-label="ملخص اختيارك">
        <h2>اختيارك</h2>
        <p class="summary__plan">٢٠٠ جيجا</p>
        <ul>
          <li>سرعة لحد ١٠٠ ميجا</li>
          <li>راوتر مجاني</li>
          <li>تركيب خلال ٤٨ ساعة</li>
          <li>دعم فني ٢٤ ساعة</li>
          <li>مكالمات أرضي مجانًا</li>
          <li>تجديد تلقائي كل شهر</li>
          <li>إلغاء في أي وقت</li>
          <li>خصم ١٠٪ لو دفعت سنة</li>
        </ul>
        <p class="summary__total">الإجمالي <b>٤٥٠ جنيه</b> في الشهر</p>
        <a class="summary__btn" href="#done">كمّل الطلب</a>
      </aside>

      <section class="plans" aria-label="الباقات">
        <article class="plan">
          <img src="images/speed-100.svg" alt="" width="240" height="140">
          <h2>١٠٠ جيجا</h2>
          <p class="plan__price"><b>٣٠٠</b> جنيه في الشهر</p>
          <p>لشخص واحد: مذاكرة، وواتساب، ومسلسل بالليل.</p>
          <p class="plan__speed">لحد ٣٠ ميجا</p>
        </article>
        <article class="plan plan--on">
          <img src="images/speed-200.svg" alt="" width="240" height="140">
          <h2>٢٠٠ جيجا</h2>
          <p class="plan__price"><b>٤٥٠</b> جنيه في الشهر</p>
          <p>لبيت صغير: تلات موبايلات وشاشة شغالين مع بعض.</p>
          <p class="plan__speed">لحد ١٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-400.svg" alt="" width="240" height="140">
          <h2>٤٠٠ جيجا</h2>
          <p class="plan__price"><b>٧٠٠</b> جنيه في الشهر</p>
          <p>للبيت اللي فيه ألعاب أونلاين وأفلام 4K.</p>
          <p class="plan__speed">لحد ٢٠٠ ميجا</p>
        </article>
        <article class="plan">
          <img src="images/speed-max.svg" alt="" width="240" height="140">
          <h2>من غير حد</h2>
          <p class="plan__price"><b>١١٠٠</b> جنيه في الشهر</p>
          <p>للشغل من البيت: رفع فيديوهات، ومكالمات طول اليوم.</p>
          <p class="plan__speed">لحد ٣٠٠ ميجا</p>
        </article>
      </section>
    </div>

    <section class="done" id="done">
      <h2>الخطوة الجاية</h2>
      <p>هناخد عنوانك، ونقولك أقرب ميعاد للتركيب.</p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ نت الحارة (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** في السليمة الملخص على الموبايل بيطلع مع الصفحة والباقات بتاخد الشاشة كلها. وعلى الكمبيوتر عمود على الشمال واقف مكانه وانت بتقارن.

**العطل الأول: sticky على الموبايل.** طول الملخص 514 والشاشة 640، فاللي فاضل للباقات 126px. كل ما تنزل حتة صغيرة بتتحرك ورا الملخص، وباقي الشاشة ثابت. القياس قالها: نص الشاشة عليه سطر من الملخص عند كل scroll. وعلى الموبايل مفيش عمودين أصلًا، فاللزق ملوش لازمة. الحل مش [[position: static]] في media query زيادة. الحل إن الـ sticky يتكتب جوه [[min-width: 768px]] من الأول.

**العطل التاني: sticky أطول من الشاشة.** الـ sticky بيلزق الحافة اللي فوق. فلو الصندوق 514 والشاشة 400، آخر 114px تحت الشاشة وفيها الزرار. ومهما نزلت مش هيبان، لحد ما أبوه يخلص. الحل سطرين:

- [[max-height: calc(100dvh - 32px)]]: عمره ما يبقى أطول من الشاشة. الـ 32 هي 16 فوق و 16 تحت.
- [[overflow-y: auto]]: لو الكلام أطول من كده، الـ scroll يبقى جواه. ولو الشاشة مكفّية مفيش شريط بيظهر.

**[[dvh]] مش [[vh]]:** على الموبايل [[100vh]] بتحسب الشاشة من غير شريط العنوان، فبتطلع أطول من اللي باين فعلًا. و [[dvh]] بتتغيّر معاه. هنا القاعدة للكمبيوتر بس والاتنين واحد، بس [[dvh]] أسلم لو حد نقلها.

**الكيبورد:** أي صندوق بيعمل scroll جواه لازم يتوصله من غير ماوس. هنا جواه لينك، فالـ Tab بيوصله والمتصفح بينزّل الصندوق للينك لوحده: 146px في القياس.

**الغلطة الشايعة:** تصغّر الخط أو تشيل سطور من الملخص لحد ما «يكفّي». هيكفّي على شاشتك انت، وأول شاشة أقصر هترجّع العطل.

**القياس من Chrome على 360×640:**

| بعد scroll | نص الشاشة في البايظة | نص الشاشة في السليمة | أول الملخص في السليمة |
|---|---|---|---|
| 300 | الملخص | الملخص لسه بيعدّي | [[-147]] |
| 600 | الملخص | باقة | [[-447]] |
| 900 | الملخص | باقة | [[-747]] |

**وعلى 1280×400 بعد scroll 600:**

| الصفحة | الملخص | «كمّل الطلب» |
|---|---|---|
| [[broken.html]] | من 0 لحد 514 | من 432 لحد 490، تحت الشاشة |
| [[index.html]] | من 16 لحد 384 | جوه الملخص تحت |
| [[index.html]] بعد Tab | من 16 لحد 384 | من 302 لحد 360، ظاهر |` },
        { lvl: "كبير",
          dir: "dental-landing",
          t: R`landing page لعيادة أسنان متخيلة`,
          site: 1,
          pic: "dental-landing",
          what: R`«ابتسامة» عيادة أسنان متخيلة، وصفحتها بالعربي والإنجليزي. الـ HTML والألوان والسكربتات جاهزين، وعليك المكان والمقاس وإثبات إنها سليمة:
• [[css/layout.css]]: هيدر زجاجي لازق، ولينكاته بتوقّف كل عنوان تحته. وعلى الموبايل اللينكات في سطر لوحدها.
• عنوان الهيرو بيكبر مع الشاشة بـ [[clamp()]]، من 40px لحد 104px.
• كروت الخدمات والأسعار بـ grid من غير media query.
• «قبل وبعد»: الصورتين فوق بعض، و «بعد» مقصوصة بـ [[clip-path]] عند [[--pos]].
• زرار حجز عايم، بيختفي لما ياخد [[.is-hidden]] (السكربت بيحطها طول ما الأسعار على الشاشة).
• أرقام [[z-index]] من متغيّرات.
• [[matrix.js]]: سكربت بيفتح الصفحة على ١٥ عرض × لغتين، وبيقول أي مقاس مكسور وليه. من درس «مصفوفة مقاسات».
بيجمع الوحدة دي مع Flexbox و Grid والوحدات والمتغيرات.`,
          tree: R`dental-landing/ | فولدر الموقع
  index.html | الصفحة بالعربي، والإنجليزي جنب كل عنصر في data-en. جاهزة
  css/ | ملفات الشكل، في ملفين | theme.css لو العيادة غيّرت ألوانها، و layout.css لو غيّرت ترتيبها
    theme.css | الألوان والخطوط وشكل كل قطعة. جاهز ومتلمسهوش
    layout.css | الأماكن والمقاسات والطبقات. انت اللي بتعمله
  js/ | السكربتات، جاهزة
    lang.js | لما العنوان فيه lang=en بيقلب الصفحة إنجليزي. في الـ head
    page.js | طول الهيدر، والسلايدر، وزرار الحجز
  images/ | الرسومات، جاهزة
    smile.svg | الضحكة الكبيرة
    before.svg | السنان قبل
    after.svg | نفس السنان بعد
    logo.svg | اللوجو
  matrix.js | اختبار المقاسات. انت اللي بتعمله | برّه js/ لأنه بيشتغل عندك في الترمنال، ومش جزء من الموقع
  shots/ | لقطة لكل مقاس. بيتعمل لوحده لما الاختبار يشتغل`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/layout.css]] و [[matrix.js]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عيادة ابتسامة لطب الأسنان</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
  <script src="js/lang.js"></script>
  <script src="js/page.js" defer></script>
</head>
<body>
  <a class="skip" href="#main" data-en="Skip to content">اتخطى للمحتوى</a>

  <header class="header" id="header">
    <a class="brand" href="#main"><img class="logo" src="images/logo.svg" alt="" width="56" height="56"> <span data-en="Ebtesama">ابتسامة</span></a>
    <a class="lang" href="?lang=en" lang="en" data-en="عربي" data-en-href="?lang=ar" data-en-lang="ar">English</a>
    <nav class="nav" aria-label="أقسام الصفحة" data-en-label="Page sections">
      <a href="#services" data-en="Services">الخدمات</a>
      <a href="#before-after" data-en="Before &amp; after">قبل وبعد</a>
      <a href="#prices" data-en="Prices">الأسعار</a>
      <a href="#faq" data-en="FAQ">الأسئلة</a>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <h1 data-en="Smile like nobody is counting">اضحك وسنانك باينة</h1>
      <p data-en="Cleaning, whitening, fillings and braces. Appointments within the week.">تنضيف وتبييض وحشو وتقويم، ومواعيد في نفس الأسبوع.</p>
      <img src="images/smile.svg" alt="ضحكة كبيرة سنانها بيضا" data-en-alt="A big smile with white teeth" width="1200" height="420">
    </section>

    <section class="section services" aria-labelledby="services">
      <h2 id="services" data-en="Services">الخدمات</h2>
      <ul class="grid">
        <li><h3 data-en="Cleaning">تنضيف</h3><p data-en="Scaling and polishing in one 40-minute visit.">إزالة الجير وتلميع في زيارة واحدة، ٤٠ دقيقة.</p></li>
        <li><h3 data-en="Whitening">تبييض</h3><p data-en="Two to four shades lighter, checked with a colour guide.">من درجتين لأربعة أفتح، وبنقيسها قدامك بدليل ألوان.</p></li>
        <li><h3 data-en="Fillings">حشو</h3><p data-en="Matched to your tooth, so they do not show.">بلون السنة نفسها، ومبيبانش وانت بتضحك.</p></li>
        <li><h3 data-en="Braces">تقويم</h3><p data-en="Clear aligners or metal, with a monthly check.">شفاف أو معدن، ومتابعة كل شهر.</p></li>
      </ul>
    </section>

    <section class="section shot" aria-labelledby="before-after">
      <h2 id="before-after" data-en="Before &amp; after">قبل وبعد</h2>
      <!-- المقارنة صورة: «قبل» على الشمال في اللغتين -->
      <figure class="compare" dir="ltr" style="--pos: 50%">
        <div class="compare__pics">
          <img src="images/before.svg" alt="السنان قبل التبييض: لونها أصفر" data-en-alt="Teeth before whitening: yellow" width="800" height="420">
          <img class="compare__after" src="images/after.svg" alt="نفس السنان بعد التبييض: لونها أبيض" data-en-alt="The same teeth after whitening: white" width="800" height="420">
        </div>
        <figcaption>
          <label for="pos" data-en="Drag to compare">اسحب وقارن</label>
          <input id="pos" type="range" min="0" max="100" value="50">
        </figcaption>
      </figure>
    </section>

    <section class="section prices" aria-labelledby="prices">
      <h2 id="prices" data-en="Prices">الأسعار</h2>
      <ul class="grid">
        <li><h3 data-en="Check-up and X-ray">كشف وأشعة</h3><p data-en="EGP 300">٣٠٠ جنيه</p></li>
        <li><h3 data-en="Cleaning">تنضيف</h3><p data-en="EGP 500">٥٠٠ جنيه</p></li>
        <li><h3 data-en="Filling">حشو</h3><p data-en="from EGP 600">من ٦٠٠ جنيه</p></li>
        <li><h3 data-en="Whitening">تبييض</h3><p data-en="EGP 2,500">٢٥٠٠ جنيه</p></li>
      </ul>
      <p class="call"><span data-en="To book, call">للحجز كلّمنا على</span> <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>

    <section class="section faq" aria-labelledby="faq">
      <h2 id="faq" data-en="FAQ">الأسئلة</h2>
      <details><summary data-en="Does whitening hurt?">التبييض بيوجع؟</summary><p data-en="Some people feel sensitive for a day or two. We use a calming gel.">ممكن حساسية يوم أو اتنين، وبنستخدم جل مهدّي.</p></details>
      <details><summary data-en="Are you open on Fridays?">بتشتغلوا الجمعة؟</summary><p data-en="No. Saturdays are for children, and the other days run from 10 to 9.">لأ. السبت كله للأطفال، وباقي الأيام من ١٠ لـ ٩.</p></details>
      <details><summary data-en="Can I pay in instalments?">ينفع أقسّط؟</summary><p data-en="Braces only, over 6 or 12 months.">التقويم بس، على ٦ أو ١٢ شهر.</p></details>
    </section>
  </main>

  <footer class="end"><p data-en="14 Nakheel St., opposite the garden. © 2026 Ebtesama (invented name)">١٤ شارع النخيل، قدام الجنينة. © ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p></footer>

  <aside aria-label="الحجز" data-en-label="Booking"><a class="book" id="book" href="#prices" data-en="Book a visit">احجز كشف</a></aside>
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: ألوان العيادة والخطوط وشكل كل قطعة. الأماكن والمقاسات والطبقات شغلك في layout.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul, figure { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

:root { --red: #c42233; --navy: #12305a; --sky: #eaf5fc; --sun: #ffc533; }
body { background: white; color: var(--navy); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-weight: 900; line-height: 1.1; }
h2 { line-height: 1.3; }
h3 { font-size: 24px; line-height: 1.4; }
main:focus { outline: none; }

.skip { background: var(--navy); color: white; }
.header { border-bottom: 4px solid var(--red); }
.brand { color: inherit; font-size: 24px; font-weight: 900; text-decoration: none; }
.nav a { color: inherit; font-weight: 700; text-decoration: none; }
.nav a:hover { color: var(--red); text-decoration: underline; }
.lang { border: 2px solid currentColor; border-radius: 999px; color: inherit; font-size: 16px; font-weight: 700; text-decoration: none; }

.hero { background: var(--red); color: white; text-align: center; }
.services li { border-top: 6px solid var(--red); }
.services li:nth-child(even) { border-color: #2fa9c4; }
.shot { background: var(--navy); color: white; }
.compare input { accent-color: var(--sun); }
.prices { background: var(--sky); }
.prices li { border: 2px dashed var(--navy); background: var(--sun); }
.prices li p { font-size: 26px; font-weight: 900; }
.prices .call { font-size: 22px; }
.prices a { color: inherit; font-weight: 900; }
.faq details { border-bottom: 2px solid #c3d9e8; }
.faq summary { font-size: 20px; font-weight: 700; cursor: pointer; }
.end { background: var(--navy); color: white; font-size: 16px; }

.book { border-radius: 999px; background: var(--sun); color: var(--navy); font-size: 20px; font-weight: 900; text-decoration: none; box-shadow: 0 0 0 3px white, 0 10px 24px rgb(18 48 90 / 0.4); }
.book:hover { background: white; }
:focus-visible { outline: 3px solid #2456c7; outline-offset: 3px; }
.shot :focus-visible { outline-color: var(--sun); }
~~~

~~~js js/lang.js
// جاهز. ?lang=en في العنوان بيقلب الصفحة إنجليزي. مربوط في الـ head من غير defer،
// فالاتجاه بيتقلب قبل ما أي حاجة تترسم. والكلام الإنجليزي مكتوب جنب كل عنصر في data-en
if (new URLSearchParams(location.search).get('lang') === 'en') {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
  document.title = 'Ebtesama Dental Clinic';
  document.addEventListener('DOMContentLoaded', () => {
    for (const el of document.querySelectorAll('[data-en]')) el.textContent = el.dataset.en;
    for (const el of document.querySelectorAll('[data-en-alt]')) el.alt = el.dataset.enAlt;
    for (const el of document.querySelectorAll('[data-en-label]')) el.setAttribute('aria-label', el.dataset.enLabel);
    for (const el of document.querySelectorAll('[data-en-href]')) el.setAttribute('href', el.dataset.enHref);
    for (const el of document.querySelectorAll('[data-en-lang]')) el.lang = el.dataset.enLang;
  });
}
~~~

~~~js js/page.js
// جاهز. تلات حاجات:
// ١. طول الهيدر الحقيقي في --header-h. بيتغيّر لما اللينكات تلف سطر تاني.
//    مرة على طول قبل أول قفزة، وبعدها كل ما الهيدر يتغيّر
const header = document.getElementById('header');
const setHeaderH = () => document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
document.addEventListener('DOMContentLoaded', setHeaderH);
new ResizeObserver(setHeaderH).observe(header);

// ٢. الشريط بيحرّك --pos، والـ CSS بيقص الصورة عندها
const compare = document.querySelector('.compare');
const range = document.getElementById('pos');
range.addEventListener('input', () => compare.style.setProperty('--pos', range.value + '%'));

// ٣. زرار الحجز بيختفي طول ما الأسعار على الشاشة
const book = document.getElementById('book');
new IntersectionObserver(([entry]) => book.classList.toggle('is-hidden', entry.isIntersecting))
  .observe(document.querySelector('.prices'));
~~~

~~~svg images/smile.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420"><rect width="1200" height="420" fill="#c42233"/><path d="M36 94.5Q600 393.5 1164 94.5Q960 470.4 600 470.4Q240 470.4 36 94.5Z" fill="#5c0f1d"/><ellipse cx="600" cy="436.8" rx="240" ry="71.4" fill="#ef7d84"/><path d="M36 94.5Q600 342 1164 94.5L1164 132.3Q600 440.6 36 132.3Z" fill="#ef7d84"/><rect x="-46" y="0" width="92.1" height="76.4" rx="23.9" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(124.8 123.7) rotate(21.6)"/><rect x="-47.3" y="0" width="94.6" height="86.5" rx="24.6" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(230.4 169.4) rotate(16.8)"/><rect x="-48.6" y="0" width="97.2" height="96.6" rx="25.3" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(336 203.7) rotate(12)"/><rect x="-49.8" y="0" width="99.7" height="106.7" rx="25.9" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(441.6 226.5) rotate(7.2)"/><rect x="-51.1" y="0" width="102.2" height="116.8" rx="26.6" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(547.2 238) rotate(2.4)"/><rect x="-51.1" y="0" width="102.2" height="116.8" rx="26.6" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(652.8 238) rotate(-2.4)"/><rect x="-49.8" y="0" width="99.7" height="106.7" rx="25.9" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(758.4 226.5) rotate(-7.2)"/><rect x="-48.6" y="0" width="97.2" height="96.6" rx="25.3" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(864 203.7) rotate(-12)"/><rect x="-47.3" y="0" width="94.6" height="86.5" rx="24.6" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(969.6 169.4) rotate(-16.8)"/><rect x="-46" y="0" width="92.1" height="76.4" rx="23.9" fill="#fffdf6" stroke="#e6dccb" stroke-width="3" transform="translate(1075.2 123.7) rotate(-21.6)"/></svg>
~~~

~~~svg images/before.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420"><rect width="800" height="420" fill="#f4b9a0"/><path d="M24 94.5Q400 393.5 776 94.5Q640 470.4 400 470.4Q160 470.4 24 94.5Z" fill="#5c0f1d"/><ellipse cx="400" cy="436.8" rx="160" ry="71.4" fill="#ef7d84"/><path d="M24 94.5Q400 342 776 94.5L776 132.3Q400 440.6 24 132.3Z" fill="#ef7d84"/><rect x="-30.7" y="0" width="61.4" height="76.4" rx="16" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(83.2 123.7) rotate(21.6)"/><rect x="-31.5" y="0" width="63.1" height="86.5" rx="16.4" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(153.6 169.4) rotate(16.8)"/><rect x="-32.4" y="0" width="64.8" height="96.6" rx="16.8" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(224 203.7) rotate(12)"/><rect x="-33.2" y="0" width="66.5" height="106.7" rx="17.3" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(294.4 226.5) rotate(7.2)"/><rect x="-34.1" y="0" width="68.1" height="116.8" rx="17.7" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(364.8 238) rotate(2.4)"/><rect x="-34.1" y="0" width="68.1" height="116.8" rx="17.7" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(435.2 238) rotate(-2.4)"/><rect x="-33.2" y="0" width="66.5" height="106.7" rx="17.3" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(505.6 226.5) rotate(-7.2)"/><rect x="-32.4" y="0" width="64.8" height="96.6" rx="16.8" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(576 203.7) rotate(-12)"/><rect x="-31.5" y="0" width="63.1" height="86.5" rx="16.4" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(646.4 169.4) rotate(-16.8)"/><rect x="-30.7" y="0" width="61.4" height="76.4" rx="16" fill="#e8cd7c" stroke="#c7a64f" stroke-width="3" transform="translate(716.8 123.7) rotate(-21.6)"/></svg>
~~~

~~~svg images/after.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420"><rect width="800" height="420" fill="#f4b9a0"/><path d="M24 94.5Q400 393.5 776 94.5Q640 470.4 400 470.4Q160 470.4 24 94.5Z" fill="#5c0f1d"/><ellipse cx="400" cy="436.8" rx="160" ry="71.4" fill="#ef7d84"/><path d="M24 94.5Q400 342 776 94.5L776 132.3Q400 440.6 24 132.3Z" fill="#ef7d84"/><rect x="-30.7" y="0" width="61.4" height="76.4" rx="16" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(83.2 123.7) rotate(21.6)"/><rect x="-31.5" y="0" width="63.1" height="86.5" rx="16.4" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(153.6 169.4) rotate(16.8)"/><rect x="-32.4" y="0" width="64.8" height="96.6" rx="16.8" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(224 203.7) rotate(12)"/><rect x="-33.2" y="0" width="66.5" height="106.7" rx="17.3" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(294.4 226.5) rotate(7.2)"/><rect x="-34.1" y="0" width="68.1" height="116.8" rx="17.7" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(364.8 238) rotate(2.4)"/><rect x="-34.1" y="0" width="68.1" height="116.8" rx="17.7" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(435.2 238) rotate(-2.4)"/><rect x="-33.2" y="0" width="66.5" height="106.7" rx="17.3" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(505.6 226.5) rotate(-7.2)"/><rect x="-32.4" y="0" width="64.8" height="96.6" rx="16.8" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(576 203.7) rotate(-12)"/><rect x="-31.5" y="0" width="63.1" height="86.5" rx="16.4" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(646.4 169.4) rotate(-16.8)"/><rect x="-30.7" y="0" width="61.4" height="76.4" rx="16" fill="#fffdf6" stroke="#ddd3c2" stroke-width="3" transform="translate(716.8 123.7) rotate(-21.6)"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <path d="M4 18c0 22 10 34 24 34s24-12 24-34c-14 8-34 8-48 0z" fill="#d92b3a"/><path d="M10 22c10 5 26 5 36 0l-2 9c-9 5-23 5-32 0z" fill="#fff"/><path d="M19 25v8M28 26v9M37 25v8" stroke="#f0c9c4" stroke-width="2"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[dental-landing.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[dental-landing]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd dental-landing
ni css/layout.css
code .
~~~

~~~bash
cd dental-landing
touch css/layout.css
code .
~~~

**٣. افتح [[index.html]] واقرا [[js/page.js]].** الصفحة ملوّنة بس كله تحت بعضه، والصورتين «قبل» و «بعد» واحدة تحت التانية. وفي السكربت تلات حاجات مستنياك تستخدمها: [[--header-h]] و [[--pos]] و [[.is-hidden]].

**٤. امشي بالترتيب ده:** الهيدر ومعاه [[scroll-margin-top]]، وبعده الهيرو، والكروت، والسلايدر، وزرار الحجز. وآخر حاجة [[matrix.js]]، وصلّح اللي هيطلّعه.

**عشان تشغّل الاختبار** محتاج Node. في ترمنال أول، جوه الفولدر، شغّل سيرفر وسيبه مفتوح:

~~~bash
python -m http.server 8931
~~~

وفي ترمنال تاني، جوه نفس الفولدر:

~~~bash
npm init -y
npm i -D playwright-core
node matrix.js
~~~

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`[[node matrix.js]] بيطلّع [[OK]] في الـ ٣٠ سطر، وبعدهم [[slider 53%]] و [[all sizes OK]]، ونفس النتيجة لو شغّلته تاني. ولو شلت [[scroll-margin-top]] بيطلّع [[BROKEN]] ويقول أنهي عنوان مستخبي. وزرار الحجز بيختفي عند الأسعار، والصفحة على [[?lang=en]] متظبطة من غير ولا قاعدة زيادة في [[layout.css]].`,
          ext: R`زوّد quiz «محتاج إيه؟» بخطوات، و dark mode، وحط [[matrix.js]] في GitHub Actions يفشل لو أي مقاس اتكسر.`,
          sol: R`~~~css css/layout.css
:root {
  --z-header: 10;
  --z-book: 20;
  --z-skip: 30;
  --header-h: 64px;                      /* page.js بيكتب هنا الطول الحقيقي */
  --side: max(16px, (100% - 1120px) / 2);
}

.skip { position: absolute; inset-inline-start: 16px; top: -80px; z-index: var(--z-skip); padding: 8px 20px; }
.skip:focus { top: 12px; }

/* ---------- الهيدر الزجاجي ---------- */
.header {
  position: sticky;
  top: 0;
  z-index: var(--z-header);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 24px;
  padding: 8px var(--side);
  background: rgb(255 255 255 / 0.85);
  backdrop-filter: blur(10px);
}
.brand { display: flex; align-items: center; gap: 8px; }
.logo { width: 40px; height: 40px; }
.lang { padding: 2px 14px; }
.nav { display: flex; flex-wrap: wrap; flex-basis: 100%; gap: 0 20px; }    /* الموبايل: سطر لوحدها */
.nav a { padding-block: 4px; }
h1, h2 { scroll-margin-top: calc(var(--header-h) + 16px); }

/* ---------- الهيرو ---------- */
.hero { padding: clamp(32px, 6vw, 72px) var(--side) 0; }
.hero h1 { font-size: clamp(2.5rem, 1.1rem + 6.2vw, 6.5rem); }
.hero p { max-width: 34em; margin: 16px auto 0; font-size: clamp(1.1rem, 1rem + 0.5vw, 1.4rem); }
.hero img { width: 100%; }

/* ---------- الأقسام ---------- */
.section { padding: clamp(40px, 7vw, 80px) var(--side); }
.section h2 { margin-bottom: 20px; font-size: clamp(1.8rem, 1.4rem + 1.8vw, 3rem); }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 20px; }
.services li { padding-top: 16px; }
.prices li { padding: 20px; }
.prices .call { margin-top: 28px; }
.faq details { padding-block: 14px; }
.faq summary { min-height: 32px; }

/* ---------- قبل وبعد: الصورتين في نفس الخانة، و «بعد» مقصوصة لحد --pos ---------- */
.compare { max-width: 800px; margin-inline: auto; }
.compare__pics { position: relative; display: grid; }
.compare__pics img { grid-area: 1 / 1; width: 100%; }
.compare__after { clip-path: inset(0 0 0 var(--pos)); }
.compare__pics::after { content: ""; position: absolute; inset-block: 0; left: var(--pos); width: 4px; background: white; transform: translateX(-50%); pointer-events: none; }
.compare figcaption { display: flex; align-items: center; gap: 16px; padding-top: 16px; }
.compare input { flex: 1; min-width: 0; height: 32px; }

/* ---------- زرار الحجز العايم ---------- */
.book {
  position: fixed;
  inset-inline-end: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  z-index: var(--z-book);
  padding: 12px 28px;
  transition: opacity 0.2s, transform 0.2s;
}
/* page.js بيحط الـ class دي طول ما الأسعار على الشاشة */
.book.is-hidden { opacity: 0; transform: translateY(16px); visibility: hidden; transition: opacity 0.2s, transform 0.2s, visibility 0s 0.2s; }

.end { padding: 24px var(--side) 96px; text-align: center; }

/* ---------- الشاشة الواسعة: الهيدر كله سطر واحد، واللغة في الآخر ---------- */
@media (min-width: 900px) {
  .nav { flex-basis: auto; margin-inline-start: auto; }
  .lang { order: 1; }
  .hero img { width: min(100%, 1000px); margin-inline: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .book, .book.is-hidden { transition: none; }
}
~~~

~~~js matrix.js
// node matrix.js : 15 عرض × لغتين. بيخرج بـ 0 بس لو كل المقاسات سليمة
const { chromium } = require('playwright-core');
const fs = require('fs');
const BASE = 'http://127.0.0.1:8931/';
const widths = [320, 360, 375, 414, 600, 761, 768, 820, 899, 900, 1024, 1100, 1280, 1440, 1920];

// بتشتغل جوه الصفحة: بترجّع كل حاجة مكسورة باسمها
async function look() {
  const box = e => e.getBoundingClientRect();
  const name = e => e.className || e.tagName.toLowerCase();
  const frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const bad = [];

  if (document.documentElement.scrollWidth > innerWidth) bad.push('scrollWidth=' + document.documentElement.scrollWidth);
  for (const e of document.querySelectorAll('body *')) {
    const b = box(e);
    if (b.width && (b.right > innerWidth + 0.5 || b.left < -0.5)) bad.push('طالع برّه: ' + name(e));
  }
  // أصغر مساحة للصباع: 24×24 (WCAG 2.5.8)
  for (const e of document.querySelectorAll('a, button, summary, input')) {
    const b = box(e);
    if (b.width && (b.width < 24 || b.height < 24)) bad.push('صغير: ' + name(e) + ' ' + Math.round(b.height));
  }
  // كل لينك في الـ nav لازم يوقف عنوانه تحت الهيدر
  for (const a of document.querySelectorAll('.nav a')) {
    const h = document.querySelector(a.getAttribute('href'));
    h.scrollIntoView();
    await frame();
    const top = box(h).top, end = box(document.getElementById('header')).bottom;
    if (top < end) bad.push('مستخبي: ' + a.getAttribute('href') + ' ' + Math.round(top) + '<' + Math.round(end));
  }
  scrollTo(0, 0);
  return bad;
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  fs.mkdirSync('shots', { recursive: true });
  let broken = 0;

  for (const lang of ['ar', 'en']) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(BASE + '?lang=' + lang);
      const bad = await page.evaluate(look);
      await page.screenshot({ path: $__btshots/$__{lang}-$__{width}.png$__bt });
      if (bad.length) broken++;
      console.log(lang, String(width).padStart(4), bad.length ? 'BROKEN ' + bad.join(' | ') : 'OK');
    }
  }

  // السلايدر من الكيبورد: سهم يمين تلات مرات
  await page.goto(BASE);
  await page.focus('#pos');
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight');
  const pos = await page.$eval('.compare', e => e.style.getPropertyValue('--pos'));
  if (pos !== '53%') broken++;
  console.log('slider', pos);

  console.log(broken ? broken + ' broken' : 'all sizes OK');
  await browser.close();
  process.exitCode = broken ? 1 : 0;
})();
~~~

~~~view 760 740 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عيادة ابتسامة لطب الأسنان</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
  <script src="js/lang.js"></script>
  <script src="js/page.js" defer></script>
</head>
<body>
  <a class="skip" href="#main" data-en="Skip to content">اتخطى للمحتوى</a>

  <header class="header" id="header">
    <a class="brand" href="#main"><img class="logo" src="images/logo.svg" alt="" width="56" height="56"> <span data-en="Ebtesama">ابتسامة</span></a>
    <a class="lang" href="?lang=en" lang="en" data-en="عربي" data-en-href="?lang=ar" data-en-lang="ar">English</a>
    <nav class="nav" aria-label="أقسام الصفحة" data-en-label="Page sections">
      <a href="#services" data-en="Services">الخدمات</a>
      <a href="#before-after" data-en="Before &amp; after">قبل وبعد</a>
      <a href="#prices" data-en="Prices">الأسعار</a>
      <a href="#faq" data-en="FAQ">الأسئلة</a>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <h1 data-en="Smile like nobody is counting">اضحك وسنانك باينة</h1>
      <p data-en="Cleaning, whitening, fillings and braces. Appointments within the week.">تنضيف وتبييض وحشو وتقويم، ومواعيد في نفس الأسبوع.</p>
      <img src="images/smile.svg" alt="ضحكة كبيرة سنانها بيضا" data-en-alt="A big smile with white teeth" width="1200" height="420">
    </section>

    <section class="section services" aria-labelledby="services">
      <h2 id="services" data-en="Services">الخدمات</h2>
      <ul class="grid">
        <li><h3 data-en="Cleaning">تنضيف</h3><p data-en="Scaling and polishing in one 40-minute visit.">إزالة الجير وتلميع في زيارة واحدة، ٤٠ دقيقة.</p></li>
        <li><h3 data-en="Whitening">تبييض</h3><p data-en="Two to four shades lighter, checked with a colour guide.">من درجتين لأربعة أفتح، وبنقيسها قدامك بدليل ألوان.</p></li>
        <li><h3 data-en="Fillings">حشو</h3><p data-en="Matched to your tooth, so they do not show.">بلون السنة نفسها، ومبيبانش وانت بتضحك.</p></li>
        <li><h3 data-en="Braces">تقويم</h3><p data-en="Clear aligners or metal, with a monthly check.">شفاف أو معدن، ومتابعة كل شهر.</p></li>
      </ul>
    </section>

    <section class="section shot" aria-labelledby="before-after">
      <h2 id="before-after" data-en="Before &amp; after">قبل وبعد</h2>
      <!-- المقارنة صورة: «قبل» على الشمال في اللغتين -->
      <figure class="compare" dir="ltr" style="--pos: 50%">
        <div class="compare__pics">
          <img src="images/before.svg" alt="السنان قبل التبييض: لونها أصفر" data-en-alt="Teeth before whitening: yellow" width="800" height="420">
          <img class="compare__after" src="images/after.svg" alt="نفس السنان بعد التبييض: لونها أبيض" data-en-alt="The same teeth after whitening: white" width="800" height="420">
        </div>
        <figcaption>
          <label for="pos" data-en="Drag to compare">اسحب وقارن</label>
          <input id="pos" type="range" min="0" max="100" value="50">
        </figcaption>
      </figure>
    </section>

    <section class="section prices" aria-labelledby="prices">
      <h2 id="prices" data-en="Prices">الأسعار</h2>
      <ul class="grid">
        <li><h3 data-en="Check-up and X-ray">كشف وأشعة</h3><p data-en="EGP 300">٣٠٠ جنيه</p></li>
        <li><h3 data-en="Cleaning">تنضيف</h3><p data-en="EGP 500">٥٠٠ جنيه</p></li>
        <li><h3 data-en="Filling">حشو</h3><p data-en="from EGP 600">من ٦٠٠ جنيه</p></li>
        <li><h3 data-en="Whitening">تبييض</h3><p data-en="EGP 2,500">٢٥٠٠ جنيه</p></li>
      </ul>
      <p class="call"><span data-en="To book, call">للحجز كلّمنا على</span> <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>

    <section class="section faq" aria-labelledby="faq">
      <h2 id="faq" data-en="FAQ">الأسئلة</h2>
      <details><summary data-en="Does whitening hurt?">التبييض بيوجع؟</summary><p data-en="Some people feel sensitive for a day or two. We use a calming gel.">ممكن حساسية يوم أو اتنين، وبنستخدم جل مهدّي.</p></details>
      <details><summary data-en="Are you open on Fridays?">بتشتغلوا الجمعة؟</summary><p data-en="No. Saturdays are for children, and the other days run from 10 to 9.">لأ. السبت كله للأطفال، وباقي الأيام من ١٠ لـ ٩.</p></details>
      <details><summary data-en="Can I pay in instalments?">ينفع أقسّط؟</summary><p data-en="Braces only, over 6 or 12 months.">التقويم بس، على ٦ أو ١٢ شهر.</p></details>
    </section>
  </main>

  <footer class="end"><p data-en="14 Nakheel St., opposite the garden. © 2026 Ebtesama (invented name)">١٤ شارع النخيل، قدام الجنينة. © ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p></footer>

  <aside aria-label="الحجز" data-en-label="Booking"><a class="book" id="book" href="#prices" data-en="Book a visit">احجز كشف</a></aside>
</body>
</html>
~~~

**هتشوف إيه:** ضحكة بعرض الشاشة، وفوقها هيدر أبيض اللي بيعدّي تحته بيبان مموّه. وتحت: الخدمات، والسنان الصفرا والبيضا بينهم خط بتحركه، والأسعار، والأسئلة. وزرار «احجز كشف» بيختفي لما توصل للأسعار، لأن رقم التليفون مكتوب هناك.

**الهيدر الزجاجي:** خلفية بيضا [[0.85]] ومعاها [[backdrop-filter: blur(10px)]] بتموّه اللي وراها. وخد بالك: [[backdrop-filter]] بيخلي العنصر مرجع لأي ابن [[position: fixed]]. جرّبتها: عنصر [[fixed; bottom: 0]] جوه الهيدر وقف في آخر **الهيدر** مش آخر الشاشة. عشان كده زرار الحجز برّه الهيدر.

**العناوين تحت الهيدر بالظبط:** الهيدر طوله 142 على شاشة 320، و 103 على 375، و 61 على الكمبيوتر. فمينفعش رقم ثابت. [[page.js]] بيقيس طوله ويكتبه في [[--header-h]]، والعناوين بتقراه في [[scroll-margin-top]].

**[[clamp(2.5rem, 1.1rem + 6.2vw, 6.5rem)]]:** أقل حاجة، والمقاس اللي بيكبر مع الشاشة، وأكبر حاجة. والـ [[1.1rem]] في النص مش زيادة: من غيرها الخط كان هيبقى [[vw]] بس، ومش هيكبر لما حد يعمل zoom.

**الكروت من غير media query:** [[repeat(auto-fit, minmax(min(210px, 100%), 1fr))]] معناها «حط أكبر عدد أعمدة كل واحد فيهم 210 على الأقل». و [[min(210px, 100%)]] عشان الشاشة الأضيق من كده.

**السلايدر:** الصورتين في نفس الخانة بـ [[grid-area: 1 / 1]]، والتانية بتترسم فوق الأولى. و [[clip-path: inset(0 0 0 var(--pos))]] بيقص «بعد» من الشمال لحد [[--pos]]، فاللي تحتها يبان. وهو [[<input type="range">]] عادي، فالأسهم شغالة من غير كود. و [[left]] هنا مقصودة: السلايدر [[dir="ltr"]] في اللغتين، و «قبل» دايمًا على الشمال.

**زرار الحجز المستخبي:** [[opacity: 0]] لوحدها كانت هتسيبه يتداس ويتوصله بالـ Tab وهو مش باين. [[visibility: hidden]] بتقفل الاتنين.

**[[matrix.js]] بيفحص إيه:** لكل عرض ولكل لغة:

- عرض الصفحة أكبر من الشاشة؟ وأي عنصر حافته طالعة برّه؟
- أي زرار أو لينك أصغر من 24×24؟
- كل لينك في القايمة: عنوانه وقف تحت الهيدر ولا وراه؟

وكل عطل بيطلع بإسمه ورقمه. و [[process.exitCode = 1]] بيخلي GitHub Actions يعرف إن فيه حاجة اتكسرت.

**العطل اللي المصفوفة مسكته:** [[page.js]] كان بيكتب طول الهيدر من [[ResizeObserver]] بس. وده بيبلّغ بعد ما الصفحة تترسم، فأول قفزة على شاشة 320 حصلت والقيمة لسه [[64px]] والهيدر 142. العين متمسكهاش، لأن تاني ضغطة بتبقى سليمة. الحل كان سطر واحد: قياس في [[DOMContentLoaded]] قبل أي قفزة. شيله وشغّل المصفوفة وهتشوفه.

~~~text node matrix.js
ar  320 OK
ar  360 OK
...
en 1440 OK
en 1920 OK
slider 53%
all sizes OK
~~~

~~~text من غير سطر DOMContentLoaded
ar  320 BROKEN مستخبي: #services 80<142
ar  360 OK
...
slider 53%
1 broken
~~~

**قياسات تانية من Chrome:**

| الاختبار | النتيجة |
|---|---|
| خط العنوان على 320 و 900 و 1200 و 1920 | 40 و 73.4 و 92 و 104 |
| فتح [[index.html#prices]] على 320 | العنوان عند 158، والهيدر بيخلص 142 |
| زرار الحجز عند الأسعار | [[visibility: hidden]] |
| عنصر [[fixed; bottom: 0]] جوه الهيدر | وقف عند 57، والهيدر طوله 61 |
| نفسه من غير [[backdrop-filter]] | وقف عند 760، آخر الشاشة |` },
        { lvl: "فكرة",
          dir: "rescue-page",
          t: R`صفحة إنقاذ: ٦ أعطال responsive`,
          site: 1,
          pic: "rescue-page",
          what: R`«نشرة الحي» لوحة إعلانات شارع (متخيلة)، ومعمولة وفيها **٦ أعطال مقصودة**. الألوان والورق سليمين، والأعطال كلها في الأماكن والمقاسات. دول اللي الناس اشتكت منهم:
• ١: الهيدر المفروض لازق، وبيطلع مع الصفحة.
• ٢: شريط «عدد جديد كل خميس» أعرض من الشاشة، ومحدش واخد باله.
• ٣: أيقونة البحث في الناحية الغلط.
• ٤: «الأقسام» بتتفتح ومفيش حاجة بتبان.
• ٥: على الموبايل الصفحة كلها صغيرة أوي.
• ٦: لينك «مواعيد» بيخبّي العنوان ورا الهيدر.
اعمل [[index.html]] سليم و [[css/layout.css]]، واكتب [[FIXES.md]]: لكل عطل «العَرَض / إزاي لقيته / التصليح / إزاي اتأكدت»، وفيه رقم متقاس.
من دروس الوحدة كلها.`,
          tree: R`rescue-page/ | فولدر الصفحة
  broken.html | الصفحة البايظة. سيبها زي ما هي عشان تقيس عليها
  index.html | النسخة السليمة. انت اللي بتعملها، نسخة من broken.html بتعديلين
  FIXES.md | جدول الأعطال. انت اللي بتكتبه | اللي هييجي بعدك هيعرف ليه السطر ده موجود، ومش هيشيله
  css/ | ملفات الشكل
    theme.css | الفلّين والورق والألوان. مفيهوش عطل، ومتلمسهوش
    broken.css | فيه خمسة من الأعطال
    layout.css | النسخة السليمة. انت اللي بتعملها
  images/ | الرسومات، جاهزة
    street.svg | عمارات الشارع
    cork.svg | حتة الفلّين اللي بتتكرر`,
          ready: R`الفولدر فيه الصفحة البايظة بملفاتها. دي الملفات لو عايز تقراها:

~~~html broken.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>نشرة الحي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/broken.css">
</head>
<body>
  <header class="header">
    <a class="header__name" href="#top">نشرة الحي</a>
    <details class="menu">
      <summary>الأقسام</summary>
      <ul class="menu__list">
        <li><a href="#news">أخبار</a></li>
        <li><a href="#events">مواعيد</a></li>
        <li><a href="#ads">إعلانات</a></li>
      </ul>
    </details>
  </header>

  <main id="top">
    <section class="hero">
      <h1>كل اللي بيحصل في الشارع</h1>
      <form class="search" role="search" action="#news">
        <label class="visually-hidden" for="q">دوّر في النشرة</label>
        <svg class="search__icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M15 15l6 6M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0Z"/></svg>
        <input class="search__input" id="q" name="q" type="search" placeholder="دوّر في النشرة">
      </form>
    </section>

    <div class="stripe-wrap"><p class="stripe">عدد جديد كل خميس</p></div>

    <div class="board">
      <section>
        <h2 id="news">أخبار</h2>
        <article class="note"><h3>المكتبة هتفتح السبت كمان</h3><p>من أول الشهر الجاي، من ١٠ لـ ٤. والدور التاني بقى كله للأطفال.</p></article>
        <article class="note"><h3>الشارع هيتقفل يومين</h3><p>الاتنين والتلات، عشان بيغيّروا مواسير المية. اركن عربيتك في شارع المدرسة.</p></article>
        <article class="note"><h3>عم سيد رجّع الفرن البلدي</h3><p>العيش بيطلع ٦ الصبح و ٤ العصر، والرغيف لسه بنفس السعر.</p></article>
      </section>
      <section>
        <h2 id="events">مواعيد</h2>
        <article class="note"><h3>دوري كورة للأطفال</h3><p>كل جمعة الساعة ٥ في الساحة. الفرقة خمسة، والتسجيل عند كشك الجرايد.</p></article>
        <article class="note"><h3>فيلم على السطوح</h3><p>الخميس ٨ بالليل، عمارة ٧. هات كرسيك معاك.</p></article>
      </section>
      <section>
        <h2 id="ads">إعلانات</h2>
        <article class="note"><h3>قطة ضايعة</h3><p>رمادي وعينيها خضرا، واسمها «سمسمة». آخر مرة كانت جنب الصيدلية.</p></article>
        <article class="note"><h3>شقة للإيجار</h3><p>عمارة ٧، الدور التالت، أوضتين وصالة وبلكونة على الشارع.</p></article>
        <article class="note"><h3>دروس عود</h3><p>للمبتدئين، ساعتين في الأسبوع. والعود الأول سلف.</p></article>
      </section>
    </div>
  </main>

  <footer class="end">© ٢٠٢٦ نشرة الحي (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/broken.css
/* النسخة البايظة: ست أعطال. سيبها زي ما هي، وصلّح في layout.css */

/* عطل ١ */
html, body { overflow-x: hidden; }

.header { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; height: 64px; padding-inline: max(20px, (100% - 1080px) / 2); }
.menu { position: relative; }
/* عطل ٤ */
.menu__list { position: absolute; inset-inline-end: 0; top: 52px; z-index: 9999; min-width: 180px; }

.hero { position: relative; z-index: 2; padding: 40px 20px 260px; }

/* عطل ٣ */
.search { position: relative; max-width: 460px; margin: 24px auto 0; }
.search__icon { position: absolute; left: 14px; top: 50%; translate: 0 -50%; }
.search__input { padding: 12px 48px 12px 14px; }

/* عطل ٢ */
.stripe-wrap { padding-block: 28px; }
.stripe { width: 106%; margin-inline: -3%; padding: 10px; rotate: -2deg; }

.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 16px 40px; max-width: 1120px; margin-inline: auto; padding: 40px 20px 24px; }

/* عطل ٥ في broken.html نفسه، وعطل ٦ سطر ناقص */
~~~

~~~css css/theme.css
/* جاهز: لوحة الفلّين والورق المتعلّق والألوان. مفيش هنا ولا عطل من الستة */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }

body { background: #c4925c url("../images/cork.svg"); color: #2b2118; font: 18px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.header { background: #2b2118; color: #fff8e8; }
.header__name { color: inherit; font-size: 24px; font-weight: 900; text-decoration: none; }
.menu summary { padding: 8px; font-weight: 700; cursor: pointer; }
.menu__list { padding: 8px; background: #fff8e8; box-shadow: 0 10px 24px rgb(0 0 0 / 0.4); }
.menu__list a { display: block; padding: 8px 12px; color: #2b2118; font-weight: 700; }

.hero { background: #cfe6ea url("../images/street.svg") 50% 100% / auto 330px repeat-x; }
.hero h1 { font-size: clamp(38px, 6vw, 72px); line-height: 1.15; font-weight: 900; text-align: center; }
.search__icon { color: #a5341f; }
.search__input { width: 100%; border: 3px solid #2b2118; background: white; color: inherit; font: inherit; }
.stripe { background: #a5341f; color: white; font-size: 24px; font-weight: 900; text-align: center; }

/* الورق: كل ورقة ميلها ولونها، وعليها دبوس */
h2 { width: fit-content; margin-bottom: 28px; padding: 2px 20px; background: #2b2118; color: #fff8e8; font-size: 28px; }
.note { position: relative; margin-bottom: 32px; padding: 32px 22px 22px; background: #fff8e8; box-shadow: 0 6px 10px rgb(43 33 24 / 0.4); rotate: -1deg; }
.note:nth-of-type(2) { background: #ffe48a; rotate: 1.2deg; }
.note:nth-of-type(3) { background: #f7c4bb; rotate: -0.6deg; }
.note::before { content: ""; position: absolute; top: -9px; inset-inline-start: 50%; width: 20px; height: 20px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #ff9c86 0 15%, #a5341f 45%); box-shadow: 0 5px 5px rgb(43 33 24 / 0.5); }
.note h3 { font-size: 22px; line-height: 1.4; }
.end { padding: 20px; background: #2b2118; color: #fff8e8; font-size: 16px; text-align: center; }
:focus-visible { outline: 3px solid #1d5fa8; outline-offset: 3px; }
.header :focus-visible { outline-color: #ffe48a; }
.menu__list a:focus-visible { outline-color: #1d5fa8; }
~~~

~~~svg images/street.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 330" width="1200" height="330" preserveAspectRatio="xMidYMax slice"><rect width="1200" height="330" fill="#cfe6ea"/><path d="M0 108h167V300H0Z" fill="#e9c46a"/><path d="M0 108h167v9H0Z" fill="#2b2118" opacity=".35"/><path d="M16 134h22v28h-22Z" fill="#2b2118"/><path d="M64 134h22v28h-22Z" fill="#fff1b8"/><path d="M112 134h22v28h-22Z" fill="#fff1b8"/><path d="M107 154h32v10h-32ZM111 154v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M16 186h22v28h-22Z" fill="#fff1b8"/><path d="M11 206h32v10h-32ZM15 206v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M64 186h22v28h-22Z" fill="#fff1b8"/><path d="M59 206h32v10h-32ZM63 206v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M112 186h22v28h-22Z" fill="#fff1b8"/><path d="M16 238h22v28h-22Z" fill="#fff1b8"/><path d="M11 258h32v10h-32ZM15 258v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M64 238h22v28h-22Z" fill="#fff1b8"/><path d="M112 238h22v28h-22Z" fill="#2b2118"/><path d="M167 149h137V300H167Z" fill="#d96c4f"/><path d="M167 149h137v9H167Z" fill="#2b2118" opacity=".35"/><path d="M183 175h22v28h-22Z" fill="#2b2118"/><path d="M178 195h32v10h-32ZM182 195v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M231 175h22v28h-22Z" fill="#2b2118"/><path d="M226 195h32v10h-32ZM230 195v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M183 227h22v28h-22Z" fill="#fff1b8"/><path d="M178 247h32v10h-32ZM182 247v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M231 227h22v28h-22Z" fill="#2b2118"/><path d="M304 73h145V300H304Z" fill="#6fa8a0"/><path d="M304 73h145v9H304Z" fill="#2b2118" opacity=".35"/><path d="M320 99h22v28h-22Z" fill="#2b2118"/><path d="M315 119h32v10h-32ZM319 119v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M368 99h22v28h-22Z" fill="#2b2118"/><path d="M416 99h22v28h-22Z" fill="#2b2118"/><path d="M411 119h32v10h-32ZM415 119v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M320 151h22v28h-22Z" fill="#fff1b8"/><path d="M368 151h22v28h-22Z" fill="#2b2118"/><path d="M416 151h22v28h-22Z" fill="#2b2118"/><path d="M320 203h22v28h-22Z" fill="#2b2118"/><path d="M368 203h22v28h-22Z" fill="#2b2118"/><path d="M416 203h22v28h-22Z" fill="#2b2118"/><path d="M449 141h174V300H449Z" fill="#f1dcc0"/><path d="M449 141h174v9H449Z" fill="#2b2118" opacity=".35"/><path d="M465 167h22v28h-22Z" fill="#2b2118"/><path d="M460 187h32v10h-32ZM464 187v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M513 167h22v28h-22Z" fill="#2b2118"/><path d="M508 187h32v10h-32ZM512 187v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M561 167h22v28h-22Z" fill="#2b2118"/><path d="M556 187h32v10h-32ZM560 187v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M465 219h22v28h-22Z" fill="#2b2118"/><path d="M513 219h22v28h-22Z" fill="#2b2118"/><path d="M561 219h22v28h-22Z" fill="#2b2118"/><path d="M556 239h32v10h-32ZM560 239v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M623 129h123V300H623Z" fill="#b5564a"/><path d="M623 129h123v9H623Z" fill="#2b2118" opacity=".35"/><path d="M639 155h22v28h-22Z" fill="#2b2118"/><path d="M634 175h32v10h-32ZM638 175v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M687 155h22v28h-22Z" fill="#2b2118"/><path d="M682 175h32v10h-32ZM686 175v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M639 207h22v28h-22Z" fill="#fff1b8"/><path d="M634 227h32v10h-32ZM638 227v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M687 207h22v28h-22Z" fill="#2b2118"/><path d="M682 227h32v10h-32ZM686 227v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M746 68h180V300H746Z" fill="#8fb3cf"/><path d="M746 68h180v9H746Z" fill="#2b2118" opacity=".35"/><path d="M762 94h22v28h-22Z" fill="#2b2118"/><path d="M757 114h32v10h-32ZM761 114v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M810 94h22v28h-22Z" fill="#fff1b8"/><path d="M858 94h22v28h-22Z" fill="#2b2118"/><path d="M853 114h32v10h-32ZM857 114v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M762 146h22v28h-22Z" fill="#2b2118"/><path d="M810 146h22v28h-22Z" fill="#fff1b8"/><path d="M805 166h32v10h-32ZM809 166v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M858 146h22v28h-22Z" fill="#fff1b8"/><path d="M762 198h22v28h-22Z" fill="#fff1b8"/><path d="M757 218h32v10h-32ZM761 218v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M810 198h22v28h-22Z" fill="#fff1b8"/><path d="M858 198h22v28h-22Z" fill="#2b2118"/><path d="M926 85h166V300H926Z" fill="#e9c46a"/><path d="M926 85h166v9H926Z" fill="#2b2118" opacity=".35"/><path d="M942 111h22v28h-22Z" fill="#fff1b8"/><path d="M990 111h22v28h-22Z" fill="#2b2118"/><path d="M1038 111h22v28h-22Z" fill="#2b2118"/><path d="M1033 131h32v10h-32ZM1037 131v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M942 163h22v28h-22Z" fill="#2b2118"/><path d="M990 163h22v28h-22Z" fill="#fff1b8"/><path d="M985 183h32v10h-32ZM989 183v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M1038 163h22v28h-22Z" fill="#fff1b8"/><path d="M942 215h22v28h-22Z" fill="#2b2118"/><path d="M937 235h32v10h-32ZM941 235v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M990 215h22v28h-22Z" fill="#fff1b8"/><path d="M985 235h32v10h-32ZM989 235v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M1038 215h22v28h-22Z" fill="#2b2118"/><path d="M1092 109h130V300H1092Z" fill="#d96c4f"/><path d="M1092 109h130v9H1092Z" fill="#2b2118" opacity=".35"/><path d="M1108 135h22v28h-22Z" fill="#fff1b8"/><path d="M1103 155h32v10h-32ZM1107 155v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M1156 135h22v28h-22Z" fill="#2b2118"/><path d="M1151 155h32v10h-32ZM1155 155v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M1108 187h22v28h-22Z" fill="#fff1b8"/><path d="M1103 207h32v10h-32ZM1107 207v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M1156 187h22v28h-22Z" fill="#fff1b8"/><path d="M1108 239h22v28h-22Z" fill="#fff1b8"/><path d="M1156 239h22v28h-22Z" fill="#2b2118"/><path d="M1151 259h32v10h-32ZM1155 259v10m7 -10v10m7 -10v10m7 -10v10m7 -10v10" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M160 100Q250 130 330 96" fill="none" stroke="#2b2118" stroke-width="2"/><path d="M190 109v26h18v-23ZM226 113v32h14v-33ZM262 112v22h22v-25Z" fill="#fff"/><path d="M0 300H1200V330H0Z" fill="#4a4038"/></svg>
~~~

~~~svg images/cork.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><rect width="200" height="200" fill="#c4925c"/><ellipse cx="0" cy="89.4" rx="2.2" ry="1.1" fill="#a9743f" opacity=".5" transform="rotate(77.4 100 100)"/><ellipse cx="81.7" cy="103.5" rx="2.9" ry="1.9" fill="#d9ab76" opacity=".5" transform="rotate(25.3 100 100)"/><ellipse cx="43.7" cy="142.7" rx="1.6" ry="1.8" fill="#8f5f31" opacity=".5" transform="rotate(52.9 100 100)"/><ellipse cx="165.3" cy="76.5" rx="1.3" ry="1.4" fill="#a9743f" opacity=".5" transform="rotate(66.2 100 100)"/><ellipse cx="118.5" cy="110.9" rx="2.9" ry="1.5" fill="#d9ab76" opacity=".5" transform="rotate(27.7 100 100)"/><ellipse cx="159.2" cy="2.3" rx="1.8" ry="2.2" fill="#8f5f31" opacity=".5" transform="rotate(64.2 100 100)"/><ellipse cx="2.7" cy="76.8" rx="4.5" ry="2" fill="#a9743f" opacity=".5" transform="rotate(8.7 100 100)"/><ellipse cx="122.1" cy="191.8" rx="2.3" ry="2.8" fill="#d9ab76" opacity=".5" transform="rotate(1.7 100 100)"/><ellipse cx="143.5" cy="161.6" rx="4.8" ry="1.6" fill="#8f5f31" opacity=".5" transform="rotate(15 100 100)"/><ellipse cx="159.9" cy="189.6" rx="3.9" ry="3" fill="#a9743f" opacity=".5" transform="rotate(72 100 100)"/><ellipse cx="86.3" cy="51" rx="3.5" ry="1" fill="#d9ab76" opacity=".5" transform="rotate(85.7 100 100)"/><ellipse cx="166.3" cy="70.3" rx="4.5" ry="1" fill="#8f5f31" opacity=".5" transform="rotate(60 100 100)"/><ellipse cx="190.2" cy="110" rx="3.7" ry="2" fill="#a9743f" opacity=".5" transform="rotate(76.8 100 100)"/><ellipse cx="86.7" cy="185.5" rx="5" ry="1.9" fill="#d9ab76" opacity=".5" transform="rotate(73 100 100)"/><ellipse cx="101.6" cy="45.1" rx="1.2" ry="1.1" fill="#8f5f31" opacity=".5" transform="rotate(74.4 100 100)"/><ellipse cx="21.8" cy="70.2" rx="3.2" ry="1.8" fill="#a9743f" opacity=".5" transform="rotate(42.5 100 100)"/><ellipse cx="21.2" cy="75.8" rx="1.7" ry="2.1" fill="#d9ab76" opacity=".5" transform="rotate(49.6 100 100)"/><ellipse cx="185" cy="19.7" rx="4.9" ry="3" fill="#8f5f31" opacity=".5" transform="rotate(69.7 100 100)"/><ellipse cx="113" cy="73.9" rx="4.4" ry="2.3" fill="#a9743f" opacity=".5" transform="rotate(45.2 100 100)"/><ellipse cx="61.2" cy="106.6" rx="2" ry="2.9" fill="#d9ab76" opacity=".5" transform="rotate(51.2 100 100)"/><ellipse cx="182.1" cy="29.4" rx="1.6" ry="2.9" fill="#8f5f31" opacity=".5" transform="rotate(62.2 100 100)"/><ellipse cx="57.6" cy="165.3" rx="2.5" ry="2.8" fill="#a9743f" opacity=".5" transform="rotate(43.5 100 100)"/><ellipse cx="101.8" cy="46.2" rx="1.4" ry="2.6" fill="#d9ab76" opacity=".5" transform="rotate(78.6 100 100)"/><ellipse cx="52.5" cy="151.5" rx="2.4" ry="2.7" fill="#8f5f31" opacity=".5" transform="rotate(39.1 100 100)"/><ellipse cx="0.2" cy="4.1" rx="1.1" ry="2.1" fill="#a9743f" opacity=".5" transform="rotate(26.6 100 100)"/><ellipse cx="161.6" cy="63.4" rx="3.6" ry="3" fill="#d9ab76" opacity=".5" transform="rotate(44.4 100 100)"/><ellipse cx="151.4" cy="34.5" rx="3.6" ry="2" fill="#8f5f31" opacity=".5" transform="rotate(22 100 100)"/><ellipse cx="53" cy="99.4" rx="3.5" ry="1.9" fill="#a9743f" opacity=".5" transform="rotate(27.1 100 100)"/><ellipse cx="98.2" cy="101.9" rx="1.5" ry="2.3" fill="#d9ab76" opacity=".5" transform="rotate(73.5 100 100)"/><ellipse cx="99.3" cy="112" rx="1.9" ry="2.5" fill="#8f5f31" opacity=".5" transform="rotate(33.6 100 100)"/><ellipse cx="20.9" cy="114.4" rx="2.5" ry="1.4" fill="#a9743f" opacity=".5" transform="rotate(46.1 100 100)"/><ellipse cx="184.4" cy="78.8" rx="1.7" ry="2.7" fill="#d9ab76" opacity=".5" transform="rotate(75 100 100)"/><ellipse cx="145.3" cy="48.1" rx="2.1" ry="1.5" fill="#8f5f31" opacity=".5" transform="rotate(28.1 100 100)"/><ellipse cx="183.7" cy="138.3" rx="3.2" ry="1.8" fill="#a9743f" opacity=".5" transform="rotate(46.2 100 100)"/><ellipse cx="88.6" cy="148.4" rx="1.1" ry="2.6" fill="#d9ab76" opacity=".5" transform="rotate(70.4 100 100)"/><ellipse cx="3.7" cy="156.7" rx="2.9" ry="2.2" fill="#8f5f31" opacity=".5" transform="rotate(0.8 100 100)"/><ellipse cx="169" cy="195.1" rx="4.6" ry="1.5" fill="#a9743f" opacity=".5" transform="rotate(15.1 100 100)"/><ellipse cx="73.5" cy="95.1" rx="5" ry="2.5" fill="#d9ab76" opacity=".5" transform="rotate(42.3 100 100)"/><ellipse cx="36.8" cy="113.1" rx="3.4" ry="3" fill="#8f5f31" opacity=".5" transform="rotate(28.3 100 100)"/><ellipse cx="16.9" cy="93" rx="4.8" ry="2.7" fill="#a9743f" opacity=".5" transform="rotate(6.5 100 100)"/><ellipse cx="115.8" cy="144.9" rx="4.4" ry="2" fill="#d9ab76" opacity=".5" transform="rotate(32.8 100 100)"/><ellipse cx="36.5" cy="182.3" rx="3.6" ry="1.3" fill="#8f5f31" opacity=".5" transform="rotate(49.9 100 100)"/><ellipse cx="68.8" cy="128.4" rx="4.4" ry="1.1" fill="#a9743f" opacity=".5" transform="rotate(50.6 100 100)"/><ellipse cx="174.4" cy="161.6" rx="4.1" ry="1.3" fill="#d9ab76" opacity=".5" transform="rotate(18.9 100 100)"/><ellipse cx="149.3" cy="155" rx="1.4" ry="2.4" fill="#8f5f31" opacity=".5" transform="rotate(76.3 100 100)"/><ellipse cx="75.7" cy="68.9" rx="3" ry="1.4" fill="#a9743f" opacity=".5" transform="rotate(7.5 100 100)"/><ellipse cx="104.9" cy="158" rx="4.9" ry="2.1" fill="#d9ab76" opacity=".5" transform="rotate(85.8 100 100)"/><ellipse cx="176.6" cy="74.2" rx="4.6" ry="1.9" fill="#8f5f31" opacity=".5" transform="rotate(59.5 100 100)"/><ellipse cx="139.3" cy="167.4" rx="1.6" ry="2.7" fill="#a9743f" opacity=".5" transform="rotate(1.5 100 100)"/><ellipse cx="65.3" cy="198.1" rx="3.8" ry="2.9" fill="#d9ab76" opacity=".5" transform="rotate(70.2 100 100)"/><ellipse cx="1.3" cy="1.9" rx="3" ry="1" fill="#8f5f31" opacity=".5" transform="rotate(46 100 100)"/><ellipse cx="119" cy="101.5" rx="2.9" ry="1.5" fill="#a9743f" opacity=".5" transform="rotate(18.1 100 100)"/><ellipse cx="159.6" cy="23.2" rx="1.2" ry="2.8" fill="#d9ab76" opacity=".5" transform="rotate(36.4 100 100)"/><ellipse cx="185.1" cy="70.5" rx="2.4" ry="2.8" fill="#8f5f31" opacity=".5" transform="rotate(24.9 100 100)"/><ellipse cx="94.8" cy="84.6" rx="2.2" ry="2.9" fill="#a9743f" opacity=".5" transform="rotate(55.2 100 100)"/><ellipse cx="24.9" cy="109.1" rx="3.5" ry="2.3" fill="#d9ab76" opacity=".5" transform="rotate(9.3 100 100)"/><ellipse cx="26.7" cy="24.9" rx="1.4" ry="2.6" fill="#8f5f31" opacity=".5" transform="rotate(61.6 100 100)"/><ellipse cx="3.4" cy="100.2" rx="2.5" ry="2.2" fill="#a9743f" opacity=".5" transform="rotate(85.1 100 100)"/><ellipse cx="22.4" cy="147" rx="4.5" ry="2.7" fill="#d9ab76" opacity=".5" transform="rotate(51.3 100 100)"/><ellipse cx="23.6" cy="82.7" rx="4.9" ry="2.3" fill="#8f5f31" opacity=".5" transform="rotate(66.8 100 100)"/><ellipse cx="131.7" cy="56.5" rx="2.5" ry="2.9" fill="#a9743f" opacity=".5" transform="rotate(55.9 100 100)"/><ellipse cx="116.1" cy="99.4" rx="3" ry="2.4" fill="#d9ab76" opacity=".5" transform="rotate(26.3 100 100)"/><ellipse cx="77.7" cy="157.5" rx="1.4" ry="1.9" fill="#8f5f31" opacity=".5" transform="rotate(56.4 100 100)"/><ellipse cx="146.6" cy="114.7" rx="4.1" ry="1.7" fill="#a9743f" opacity=".5" transform="rotate(41.6 100 100)"/><ellipse cx="189.2" cy="25" rx="1.5" ry="2" fill="#d9ab76" opacity=".5" transform="rotate(44 100 100)"/><ellipse cx="162.8" cy="83.6" rx="2.9" ry="2.4" fill="#8f5f31" opacity=".5" transform="rotate(66.5 100 100)"/><ellipse cx="169.5" cy="14.5" rx="2.3" ry="2.8" fill="#a9743f" opacity=".5" transform="rotate(21.1 100 100)"/><ellipse cx="53.2" cy="14.4" rx="4.4" ry="1.1" fill="#d9ab76" opacity=".5" transform="rotate(71.4 100 100)"/><ellipse cx="77.9" cy="87.7" rx="3.6" ry="1" fill="#8f5f31" opacity=".5" transform="rotate(83.6 100 100)"/><ellipse cx="78.5" cy="13.5" rx="2.4" ry="2.1" fill="#a9743f" opacity=".5" transform="rotate(5.8 100 100)"/><ellipse cx="137.7" cy="55" rx="2.7" ry="2.3" fill="#d9ab76" opacity=".5" transform="rotate(76.6 100 100)"/><ellipse cx="130.9" cy="74.2" rx="4.1" ry="2.9" fill="#8f5f31" opacity=".5" transform="rotate(67.6 100 100)"/><ellipse cx="24.3" cy="32.9" rx="1.1" ry="1.1" fill="#a9743f" opacity=".5" transform="rotate(0.7 100 100)"/><ellipse cx="19.3" cy="186.5" rx="3.7" ry="2.4" fill="#d9ab76" opacity=".5" transform="rotate(25.5 100 100)"/><ellipse cx="126.9" cy="2.7" rx="5" ry="1.5" fill="#8f5f31" opacity=".5" transform="rotate(69.1 100 100)"/><ellipse cx="155.3" cy="157.2" rx="4.2" ry="1.8" fill="#a9743f" opacity=".5" transform="rotate(24.2 100 100)"/><ellipse cx="181.4" cy="130.5" rx="1.3" ry="1.6" fill="#d9ab76" opacity=".5" transform="rotate(79.5 100 100)"/><ellipse cx="9.4" cy="90.5" rx="4.5" ry="2.6" fill="#8f5f31" opacity=".5" transform="rotate(84.3 100 100)"/><ellipse cx="122.6" cy="42.7" rx="4.2" ry="1.1" fill="#a9743f" opacity=".5" transform="rotate(38.9 100 100)"/><ellipse cx="140.7" cy="147.1" rx="4.9" ry="1.6" fill="#d9ab76" opacity=".5" transform="rotate(33.7 100 100)"/><ellipse cx="48.7" cy="179.1" rx="2" ry="2.6" fill="#8f5f31" opacity=".5" transform="rotate(83.3 100 100)"/><ellipse cx="16.6" cy="195.1" rx="1.4" ry="2.1" fill="#a9743f" opacity=".5" transform="rotate(37.1 100 100)"/><ellipse cx="20.6" cy="28.4" rx="3.9" ry="2.1" fill="#d9ab76" opacity=".5" transform="rotate(38.5 100 100)"/><ellipse cx="121.6" cy="155.4" rx="4.1" ry="2.9" fill="#8f5f31" opacity=".5" transform="rotate(24.1 100 100)"/><ellipse cx="111.3" cy="51.2" rx="1.1" ry="2.4" fill="#a9743f" opacity=".5" transform="rotate(82 100 100)"/><ellipse cx="130.7" cy="29.1" rx="1.7" ry="2.3" fill="#d9ab76" opacity=".5" transform="rotate(32 100 100)"/><ellipse cx="98.6" cy="128.6" rx="3.5" ry="2.7" fill="#8f5f31" opacity=".5" transform="rotate(87 100 100)"/><ellipse cx="3.6" cy="83.6" rx="2.3" ry="1.3" fill="#a9743f" opacity=".5" transform="rotate(34.8 100 100)"/><ellipse cx="67.6" cy="25.7" rx="2.9" ry="2.8" fill="#d9ab76" opacity=".5" transform="rotate(35.2 100 100)"/><ellipse cx="69.5" cy="141.4" rx="1.3" ry="2.7" fill="#8f5f31" opacity=".5" transform="rotate(68 100 100)"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[rescue-page.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[rescue-page]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** [[index.html]] بيبدأ نسخة من البايظة. من الترمنال:

~~~powershell
cd rescue-page
cp broken.html index.html
ni css/layout.css, FIXES.md
code .
~~~

~~~bash
cd rescue-page
cp broken.html index.html
touch css/layout.css FIXES.md
code .
~~~

**٣. قيس قبل ما تصلّح.** افتح [[broken.html]]، و [[F12]] وبعدها [[Ctrl+Shift+M]]، واختار موبايل عرضه 360. واكتب رقم لكل عطل في [[FIXES.md]]. العطل ٥ مبيبانش غير في وضع الموبايل ده.

**٤. صلّح بالترتيب: ٥، وبعده ١.** الاتنين دول بيخبّوا غيرهم. وبعد كل تصليح قيس الستة كلهم من الأول.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`في [[index.html]] على 360: الهيدر [[top]] صفر بعد scroll 500. و [[document.documentElement.scrollWidth]] بـ [[360]]. والأيقونة في ناحية بداية الكلام. و [[elementFromPoint]] على أول لينك في «الأقسام» بيرجّع اللينك. و [[innerWidth]] في وضع الموبايل [[360]] مش [[980]]. و «مواعيد» بتقف عند 80 والهيدر بيخلص عند 64. ومفيش [[9999]] ولا [[overflow-x: hidden]] في ملفك.`,
          ext: R`ابعت الصفحة البايظة لزميل يحلّها وانت تراجع جدوله، وحوّل القياسات لسكربت زي [[matrix.js]] بيفشل لو أي عطل رجع.`,
          sol: R`في [[index.html]] تعديلين بس عن البايظة: سطر [[<meta name="viewport">]] رجع، والـ [[<link>]] بقى على [[css/layout.css]].

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نشرة الحي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
</head>
<body>
  <header class="header">
    <a class="header__name" href="#top">نشرة الحي</a>
    <details class="menu">
      <summary>الأقسام</summary>
      <ul class="menu__list">
        <li><a href="#news">أخبار</a></li>
        <li><a href="#events">مواعيد</a></li>
        <li><a href="#ads">إعلانات</a></li>
      </ul>
    </details>
  </header>

  <main id="top">
    <section class="hero">
      <h1>كل اللي بيحصل في الشارع</h1>
      <form class="search" role="search" action="#news">
        <label class="visually-hidden" for="q">دوّر في النشرة</label>
        <svg class="search__icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M15 15l6 6M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0Z"/></svg>
        <input class="search__input" id="q" name="q" type="search" placeholder="دوّر في النشرة">
      </form>
    </section>

    <div class="stripe-wrap"><p class="stripe">عدد جديد كل خميس</p></div>

    <div class="board">
      <section>
        <h2 id="news">أخبار</h2>
        <article class="note"><h3>المكتبة هتفتح السبت كمان</h3><p>من أول الشهر الجاي، من ١٠ لـ ٤. والدور التاني بقى كله للأطفال.</p></article>
        <article class="note"><h3>الشارع هيتقفل يومين</h3><p>الاتنين والتلات، عشان بيغيّروا مواسير المية. اركن عربيتك في شارع المدرسة.</p></article>
        <article class="note"><h3>عم سيد رجّع الفرن البلدي</h3><p>العيش بيطلع ٦ الصبح و ٤ العصر، والرغيف لسه بنفس السعر.</p></article>
      </section>
      <section>
        <h2 id="events">مواعيد</h2>
        <article class="note"><h3>دوري كورة للأطفال</h3><p>كل جمعة الساعة ٥ في الساحة. الفرقة خمسة، والتسجيل عند كشك الجرايد.</p></article>
        <article class="note"><h3>فيلم على السطوح</h3><p>الخميس ٨ بالليل، عمارة ٧. هات كرسيك معاك.</p></article>
      </section>
      <section>
        <h2 id="ads">إعلانات</h2>
        <article class="note"><h3>قطة ضايعة</h3><p>رمادي وعينيها خضرا، واسمها «سمسمة». آخر مرة كانت جنب الصيدلية.</p></article>
        <article class="note"><h3>شقة للإيجار</h3><p>عمارة ٧، الدور التالت، أوضتين وصالة وبلكونة على الشارع.</p></article>
        <article class="note"><h3>دروس عود</h3><p>للمبتدئين، ساعتين في الأسبوع. والعود الأول سلف.</p></article>
      </section>
    </div>
  </main>

  <footer class="end">© ٢٠٢٦ نشرة الحي (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/layout.css
:root {
  --header-h: 64px;
  --z-header: 10;    /* الهيدر وقايمته فوق كل حاجة في الصفحة */
  --z-menu: 1;       /* جوه الهيدر: محتاجة تعلى على اللي جنبها بس */
}

/* تصليح ١: مفيش overflow على html ولا body. الشريط اللي كان طالع اتقص في مكانه (تصليح ٢) */
/* تصليح ٦: أي قفزة تقف تحت الهيدر */
html { scroll-padding-top: calc(var(--header-h) + 16px); }

.header { position: sticky; top: 0; z-index: var(--z-header); display: flex; align-items: center; justify-content: space-between; height: var(--header-h); padding-inline: max(20px, (100% - 1080px) / 2); }
.menu { position: relative; }
/* تصليح ٤: الهيدر هو اللي كان لازم يعلى، مش القايمة */
.menu__list { position: absolute; inset-inline-end: 0; top: 52px; z-index: var(--z-menu); min-width: 180px; }

.hero { padding: 40px 20px 260px; }    /* من غير z-index: مكانش محتاجه أصلًا */

/* تصليح ٣: ناحية البداية، أيًّا كانت اللغة */
.search { position: relative; max-width: 460px; margin: 24px auto 0; }
.search__icon { position: absolute; inset-inline-start: 14px; top: 50%; translate: 0 -50%; }
.search__input { padding-block: 12px; padding-inline: 48px 14px; }

/* تصليح ٢: clip على أبو الشريط بس، مش على الصفحة كلها */
.stripe-wrap { padding-block: 28px; overflow-x: clip; }
.stripe { width: 106%; margin-inline: -3%; padding: 10px; rotate: -2deg; }

.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 16px 40px; max-width: 1120px; margin-inline: auto; padding: 40px 20px 24px; }
~~~

~~~md FIXES.md
# نشرة الحي: ٦ أعطال وتصليحها

الأرقام من Chrome على عرض 360. $__btbroken.html$__bt قبل، و $__btindex.html$__bt بعد.

| # | العَرَض | إزاي لقيته | التصليح | إزاي اتأكدت |
|---|---|---|---|---|
| ١ | الهيدر بيطلع مع الصفحة رغم $__btsticky$__bt | بعد scroll 500 الـ $__bttop$__bt بتاعه -500 | شلت $__btoverflow-x: hidden$__bt من $__bthtml, body$__bt | بعد scroll 500: صفر |
| ٢ | الشريط أعرض من الشاشة | العطل ١ كان مخبّيه. بعد ما اتشال: $__btscrollWidth$__bt بـ 372 | $__btoverflow-x: clip$__bt على $__bt.stripe-wrap$__bt بس | $__btscrollWidth$__bt بـ 360 |
| ٣ | أيقونة البحث في آخر الخانة | بعيدة 14 عن **شمال** الخانة، والعربي بيبدأ يمين | $__btinset-inline-start$__bt و $__btpadding-inline$__bt | بعيدة 14 عن يمينها |
| ٤ | «الأقسام» بتتفتح ومحدش شايفها | $__btelementFromPoint$__bt على أول لينك رجّع $__btsection.hero$__bt | $__btz-index$__bt على الهيدر نفسه، واتشال من الهيرو | رجّع اللينك |
| ٥ | الصفحة متصغّرة على الموبايل | $__btinnerWidth$__bt بـ 980 على موبايل 360، والـ scale 0.367 | رجّعت $__bt<meta name="viewport">$__bt | $__btinnerWidth$__bt بـ 360، والـ scale 1 |
| ٦ | «مواعيد» بتستخبى ورا الهيدر | بعد تصليح ١: العنوان عند 0 والهيدر لحد 64 | $__btscroll-padding-top$__bt على $__bthtml$__bt | العنوان عند 80 |
~~~

~~~view 760 740 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نشرة الحي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/layout.css">
</head>
<body>
  <header class="header">
    <a class="header__name" href="#top">نشرة الحي</a>
    <details class="menu">
      <summary>الأقسام</summary>
      <ul class="menu__list">
        <li><a href="#news">أخبار</a></li>
        <li><a href="#events">مواعيد</a></li>
        <li><a href="#ads">إعلانات</a></li>
      </ul>
    </details>
  </header>

  <main id="top">
    <section class="hero">
      <h1>كل اللي بيحصل في الشارع</h1>
      <form class="search" role="search" action="#news">
        <label class="visually-hidden" for="q">دوّر في النشرة</label>
        <svg class="search__icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M15 15l6 6M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0Z"/></svg>
        <input class="search__input" id="q" name="q" type="search" placeholder="دوّر في النشرة">
      </form>
    </section>

    <div class="stripe-wrap"><p class="stripe">عدد جديد كل خميس</p></div>

    <div class="board">
      <section>
        <h2 id="news">أخبار</h2>
        <article class="note"><h3>المكتبة هتفتح السبت كمان</h3><p>من أول الشهر الجاي، من ١٠ لـ ٤. والدور التاني بقى كله للأطفال.</p></article>
        <article class="note"><h3>الشارع هيتقفل يومين</h3><p>الاتنين والتلات، عشان بيغيّروا مواسير المية. اركن عربيتك في شارع المدرسة.</p></article>
        <article class="note"><h3>عم سيد رجّع الفرن البلدي</h3><p>العيش بيطلع ٦ الصبح و ٤ العصر، والرغيف لسه بنفس السعر.</p></article>
      </section>
      <section>
        <h2 id="events">مواعيد</h2>
        <article class="note"><h3>دوري كورة للأطفال</h3><p>كل جمعة الساعة ٥ في الساحة. الفرقة خمسة، والتسجيل عند كشك الجرايد.</p></article>
        <article class="note"><h3>فيلم على السطوح</h3><p>الخميس ٨ بالليل، عمارة ٧. هات كرسيك معاك.</p></article>
      </section>
      <section>
        <h2 id="ads">إعلانات</h2>
        <article class="note"><h3>قطة ضايعة</h3><p>رمادي وعينيها خضرا، واسمها «سمسمة». آخر مرة كانت جنب الصيدلية.</p></article>
        <article class="note"><h3>شقة للإيجار</h3><p>عمارة ٧، الدور التالت، أوضتين وصالة وبلكونة على الشارع.</p></article>
        <article class="note"><h3>دروس عود</h3><p>للمبتدئين، ساعتين في الأسبوع. والعود الأول سلف.</p></article>
      </section>
    </div>
  </main>

  <footer class="end">© ٢٠٢٦ نشرة الحي (اسم متخيل)</footer>
</body>
</html>
~~~

**والنسخة البايظة.** افتح «الأقسام»، وانزل، ودوس لينك:

~~~view 760 740 broken.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>نشرة الحي</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/broken.css">
</head>
<body>
  <header class="header">
    <a class="header__name" href="#top">نشرة الحي</a>
    <details class="menu">
      <summary>الأقسام</summary>
      <ul class="menu__list">
        <li><a href="#news">أخبار</a></li>
        <li><a href="#events">مواعيد</a></li>
        <li><a href="#ads">إعلانات</a></li>
      </ul>
    </details>
  </header>

  <main id="top">
    <section class="hero">
      <h1>كل اللي بيحصل في الشارع</h1>
      <form class="search" role="search" action="#news">
        <label class="visually-hidden" for="q">دوّر في النشرة</label>
        <svg class="search__icon" aria-hidden="true" viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M15 15l6 6M17 10a7 7 0 1 1-14 0a7 7 0 0 1 14 0Z"/></svg>
        <input class="search__input" id="q" name="q" type="search" placeholder="دوّر في النشرة">
      </form>
    </section>

    <div class="stripe-wrap"><p class="stripe">عدد جديد كل خميس</p></div>

    <div class="board">
      <section>
        <h2 id="news">أخبار</h2>
        <article class="note"><h3>المكتبة هتفتح السبت كمان</h3><p>من أول الشهر الجاي، من ١٠ لـ ٤. والدور التاني بقى كله للأطفال.</p></article>
        <article class="note"><h3>الشارع هيتقفل يومين</h3><p>الاتنين والتلات، عشان بيغيّروا مواسير المية. اركن عربيتك في شارع المدرسة.</p></article>
        <article class="note"><h3>عم سيد رجّع الفرن البلدي</h3><p>العيش بيطلع ٦ الصبح و ٤ العصر، والرغيف لسه بنفس السعر.</p></article>
      </section>
      <section>
        <h2 id="events">مواعيد</h2>
        <article class="note"><h3>دوري كورة للأطفال</h3><p>كل جمعة الساعة ٥ في الساحة. الفرقة خمسة، والتسجيل عند كشك الجرايد.</p></article>
        <article class="note"><h3>فيلم على السطوح</h3><p>الخميس ٨ بالليل، عمارة ٧. هات كرسيك معاك.</p></article>
      </section>
      <section>
        <h2 id="ads">إعلانات</h2>
        <article class="note"><h3>قطة ضايعة</h3><p>رمادي وعينيها خضرا، واسمها «سمسمة». آخر مرة كانت جنب الصيدلية.</p></article>
        <article class="note"><h3>شقة للإيجار</h3><p>عمارة ٧، الدور التالت، أوضتين وصالة وبلكونة على الشارع.</p></article>
        <article class="note"><h3>دروس عود</h3><p>للمبتدئين، ساعتين في الأسبوع. والعود الأول سلف.</p></article>
      </section>
    </div>
  </main>

  <footer class="end">© ٢٠٢٦ نشرة الحي (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** في السليمة الهيدر بيفضل فوق، و «الأقسام» بتفتح ورقة فوق السما، والشريط المايل بيخلص عند حافة الشاشة. وفي البايظة الهيدر بيطلع، والقايمة بتتفتح ورا السما.

**١. ليه [[overflow-x: hidden]] موّت الـ sticky:** لما [[html]] و [[body]] الاتنين عليهم [[overflow]]، الـ body بيبقى صندوق scroll لوحده. والـ sticky بيلزق في أقرب صندوق scroll، يعني في الـ body. والـ body نفسه بيطلع مع الصفحة، فالهيدر بيطلع معاه.

**٢. ليه [[clip]] مش [[hidden]]:** الاتنين بيقصّوا اللي طالع برّه. بس [[hidden]] بيعمل صندوق scroll، ولو جواه أي sticky هترجع لعطل ١. و [[clip]] بتقص وبس. وعلى أبو الشريط لوحده، مش على الصفحة كلها.

**٣. [[left]] في صفحة عربي:** الشمال هنا آخر السطر مش أوله. [[inset-inline-start]] معناها «ناحية البداية» في أي لغة.

**٤. ليه [[9999]] معملتش حاجة:** القايمة جوه الهيدر، والهيدر [[z-index: 1]] والهيرو [[z-index: 2]]. الـ 9999 بتترتب جوه الهيدر بس، والهيدر كله تحت الهيرو. اللي كان لازم يعلى هو الهيدر، والقايمة رقمها 1 وشغالة.

**٥. من غير meta viewport:** الموبايل بيفترض إن الصفحة معمولة لكمبيوتر، فبيرسمها على عرض 980 وبيصغّرها. الكلام اللي 18px بيتشاف كأنه 6.6px. والعطل ده مبيبانش في شباك المتصفح العادي مهما ضيّقته، ولا في المعاينة اللي فوق. لازم وضع الموبايل في DevTools أو موبايل حقيقي.

**٦. [[scroll-padding-top]] على [[html]]:** سطر واحد لأي قفزة في الصفحة كلها، بدل [[scroll-margin-top]] على كل عنوان.

**اللي تطلع بيه من المشروع:** عطل بيخبّي عطل. [[overflow-x: hidden]] كان مخبّي الشريط العريض، والهيدر اللي مبيلزقش كان مخبّي إنه بيغطي العناوين. صلّح اللي بيخبّي الأول، وبعدها قيس الكل من جديد.

**القياس من Chrome على 360:**

| العطل | البايظة | السليمة |
|---|---|---|
| ١: الهيدر بعد scroll 500 | [[-500]] | [[0]] |
| ٢: عرض الصفحة | [[360]]، ومن غير عطل ١ [[372]] | [[360]] |
| ٣: الأيقونة من حافة الخانة | 14 من الشمال | 14 من اليمين |
| ٤: أول لينك في القايمة | [[section.hero]] | [[a]] |
| ٥: [[innerWidth]] في وضع الموبايل | [[980]] | [[360]] |
| ٦: «مواعيد» بعد القفزة | [[0]] بعد تصليح ١ | [[80]] |` }
      ],
      items: [
        {
          cmd: "position: absolute",
          ref: [
            { t: "MDN: position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position" },
            { t: "MDN: inset", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset" },
            { t: "MDN: inset-inline-end", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/inset-inline-end" },
            { t: "MDN: top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/top" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "حط شارة على ركن الكارت بالظبط",
          desc: R`[[position: relative]] العنصر في مكانه العادي، بس بيبقى «مرجع» لأي ابن [[absolute]]. [[position: absolute]] بيطلّع العنصر من الترتيب خالص (الباقي بيتصرف كأنه مش موجود)، ومكانه بيتحسب من أقرب جد عليه position غير [[static]].

عشان كده النمط المشهور: الأب [[relative]] والابن [[absolute]] بـ [[top: 0]] و [[inset-inline-end: 0]].`,
          example: R`<article class="card">
  <span class="badge">جديد</span>
  <img src="/p.webp" alt="سماعة" width="400" height="300">
  <a class="stretched" href="/products/42">سماعة لاسلكي</a>
</article>
<style>
  .card { position: relative; }
  .badge { position: absolute; top: 0.5rem; inset-inline-end: 0.5rem; }
  .stretched::after { content: ""; position: absolute; inset: 0; }
  .overlay { position: absolute; inset: 0; background: rgb(0 0 0 / 0.5); }
</style>`,
          try: R`امسح [[position: relative]] من الكارت وشوف الشارة طارت لركن الصفحة (أو لأقرب جد relative). وبعدين دوس على أي مكان في الكارت: اللينك بيشتغل بسبب [[::after]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شارة [[position: absolute; top: 8px; inset-inline-end: 8px]] جوه كارت **مش** عليه [[relative]]، بس جد الكارت (div حواليه) عليه [[transform: translateY(0)]]. الشارة هتتحسب من مين؟ وبعدين قيس.`, done: R`الشارة اتحسبت من الجد اللي عليه transform مش من الصفحة: في المعمل الجد بيبدأ عند (400، 100) والشارة عند (408، 108) في rtl. عرفت إن [[transform]] بيعمل containing block للـ absolute زي ما بيعمل للـ fixed.`, sol: R`~~~live 300 300
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشارة</title>
<style>
  body { margin: 0; }
  .grand { width: 300px; height: 200px; margin-block-start: 100px; margin-inline-start: 580px; background: #f4f4f5; transform: translateY(0); }
  .card { height: 100px; background: #bfdbfe; }
  .badge { position: absolute; top: 8px; inset-inline-end: 8px; width: 20px; height: 20px; background: #dc2626; }
</style>
</head>
<body>
<div class="grand">
  <div class="card"><span class="badge"></span></div>
</div>
</body>
</html>
~~~

**الإجابة:** الشارة بتتحسب من الجد، مش من الصفحة ومش من الكارت.

[[absolute]] بتطلع لفوق تدوّر على أول أب يكون containing block. والأب ده مش لازم يكون عليه [[position]]. أي عنصر عليه [[transform]] أو [[filter]] أو [[perspective]] بيعمل نفس الحكاية، حتى لو القيمة [[translateY(0)]] ومش بتحرّك حاجة.

**ليه الرقم 408:** الصفحة RTL، فـ [[inset-inline-end]] معناها الشمال. الجد شماله عند 400، زائد 8.

**الغلطة الشائعة:** تزوّد animation فيها [[transform]] على أب بعيد، فكل [[absolute]] و [[fixed]] جواه يتحرك مكانه فجأة، وتدوّر على الغلط في العنصر نفسه.

~~~text الناتج
الجد عند (400, 100)
الشارة عند (408, 108)

بعد ما شيلنا transform من الجد:
الشارة عند (8, 8)  (اتحسبت من الصفحة)

والحل المقصود: position: relative على الكارت:
الشارة عند (408, 108)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت منتج لمحل ورد متخيل: صورتين فوق بعض (التانية [[absolute; inset: 0; opacity: 0]] وتظهر مع [[:hover]] و [[:focus-within]])، وشارة خصم على ناحية النهاية، وزرار مفضّلة على ناحية البداية، والكارت كله لينك بـ [[::after]]، بس زرار المفضّلة لسه بيتضغط لوحده.`, done: R`[[document.elementFromPoint]] فوق زرار المفضّلة بيرجّع [[BUTTON]]، وفوق أي حتة تانية في الكارت بيرجّع [[A]]. بـ Tab على اللينك الصورة التانية بتظهر من غير ماوس. ولما تقلب [[dir]] الشارة والزرار بيبدّلوا الناحية.`, sol: R`~~~live 360 360
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>محل الورد</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui; margin: 16px; }
  .card { position: relative; max-width: 280px; border: 1px solid #e7e5e4; border-radius: 12px; overflow: hidden; }
  .card__media { position: relative; aspect-ratio: 4 / 3; }
  .card__media img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .card__media img + img { position: absolute; inset: 0; opacity: 0; transition: opacity .2s; }
  .card:hover img + img, .card:focus-within img + img { opacity: 1; }
  .card__badge { position: absolute; top: 8px; inset-inline-end: 8px; padding: 2px 8px; background: #b91c1c; color: #fff; border-radius: 999px; }
  .card__fav { position: absolute; z-index: 1; top: 8px; inset-inline-start: 8px; width: 44px; height: 44px; font: inherit; }
  .card__body { padding: 12px; }
  .card__title { margin: 0; font-size: 1.125rem; }
  .card__link::after { content: ""; position: absolute; inset: 0; }
</style>
</head>
<body>
<main>
<h1>الورد</h1>
<article class="card">
  <div class="card__media">
    <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23fda4af'/></svg>" alt="باقة ورد أحمر" width="400" height="300">
    <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23fde68a'/></svg>" alt="" width="400" height="300">
  </div>
  <span class="card__badge">خصم ٢٠٪</span>
  <button class="card__fav" type="button" aria-label="أضف للمفضلة">♡</button>
  <div class="card__body">
    <h2 class="card__title"><a class="card__link" href="#rose">باقة ورد أحمر</a></h2>
  </div>
</article>
</main>
</body>
</html>
~~~

**الفكرة:** اللينك عنصر صغير، بس [[::after]] بتاعه [[absolute]] و [[inset: 0]]، فبيغطي الكارت كله لأن [[.card]] هو الأقرب اللي عليه [[position: relative]]. فالكارت كله بيتداس، والـ HTML فيه لينك واحد بس.

- [[.card__fav]]: [[z-index: 1]] بيطلّعه فوق الـ [[::after]]، فبيتضغط لوحده. ومن غيره الضغطة هتروح للينك.
- [[:focus-within]]: الكارت بياخد الحالة لما اللي جواه عليه focus، فالكيبورد بيشوف نفس اللي الماوس بيشوفه.
- [[alt=""]] على الصورة التانية: زينة، نفس المنتج.
- [[inset-inline-end]] و [[inset-inline-start]]: يبدّلوا الناحية مع [[dir]].

**الغلطة الشائعة:** تلف الكارت كله في [[<a>]] وتحط جواه [[<button>]]. عنصر تفاعلي جوه عنصر تفاعلي، والـ validator بيرفضه.

~~~text الناتج
elementFromPoint فوق زرار المفضلة: BUTTON
elementFromPoint فوق الصورة:      A
elementFromPoint فوق الشارة:      A
بـ Tab على اللينك: opacity الصورة التانية = 1
الـ Tab الأول وقف عند: card__fav

            الشارة x     الزرار x
rtl         993        1211
ltr         209        25
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حقل بحث في صفحة عربي: الأيقونة [[position: absolute; left: 12px]] والحقل [[padding-left: 40px]]. الكلام اللي بتكتبه بيبدأ تحت الأيقونة. صلّحه بحيث نفس الـ CSS يشتغل في العربي والإنجليزي.`, done: R`بعد [[inset-inline-start: 12px]] و [[padding-inline-start: 40px]]: في rtl الأيقونة يمين والكلام بيبدأ بعدها، وفي ltr الأيقونة شمال، ومفيش ولا [[left]] ولا [[right]] في الـ CSS.`, sol: R`~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>البحث</title>
<style>
  .search { position: relative; max-width: 300px; }
  .search__icon { position: absolute; inset-inline-start: 12px; top: 50%; translate: 0 -50%; }
  .search input { width: 100%; box-sizing: border-box; padding-block: 8px; padding-inline-start: 40px; padding-inline-end: 8px; font: inherit; }
</style>
</head>
<body>
<main>
<h1>المتجر</h1>
<div class="search">
  <span class="search__icon" aria-hidden="true">⌕</span>
  <input type="search" aria-label="ابحث" value="قهوة">
</div>
</main>
</body>
</html>
~~~

**السبب:** في صفحة عربي الكلام بيبدأ من اليمين. و [[left: 12px]] و [[padding-left: 40px]] بيحطوا الأيقونة والمسافة على الشمال، وهي نهاية السطر. فالبداية مفيهاش مسافة، وكلام طويل هيوصل تحت الأيقونة.

**التصليح:** [[inline-start]] معناها «ناحية بداية السطر»، أيًا كانت. سطرين، ومن غير [[[dir="rtl"]]] ومن غير نسخة تانية.

- [[top: 50%]] و [[translate: 0 -50%]]: توسيط رأسي لعنصر [[absolute]] من غير ما تعرف ارتفاعه.
- [[aria-hidden="true"]]: الأيقونة زينة.

**الغلطة الشائعة:** تكتب [[[dir="rtl"] .search input { padding-right: 40px }]] وتسيب الأصلية. ده سطر لكل اتجاه لكل عنصر.

~~~text الناتج
                 بداية الحقل     الأيقونة من البداية    padding-inline-start
rtl              يمين            12px                  40px
ltr              شمال            12px                  40px

left أو right في الـ CSS: 0
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** فقاعة كلام (tooltip) بديل مثلث بـ [[::after]] و [[border]] شفاف من ٣ نواحي، والمثلث تحت الفقاعة على ناحية البداية، بـ [[inset-inline-start]].`, done: R`المثلث لازق في الفقاعة من غير خط أبيض بينهم، ولما تقلب [[dir]] بيروح للناحية التانية لوحده، والفقاعة مبتأثرش على مكان أي عنصر حواليها (absolute).`, sol: R`~~~live 320 320
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الفقاعة</title>
<style>
  body { font-family: system-ui; margin: 80px 40px; }
  .tip { position: relative; display: inline-block; }
  .tip__bubble {
    --bg: #1c1917;
    position: absolute;
    bottom: calc(100% + 12px);
    inset-inline-start: 0;
    width: max-content;
    max-width: 200px;
    padding: 8px 12px;
    background: var(--bg);
    color: #fff;
    border-radius: 8px;
  }
  .tip__bubble::after {
    content: "";
    position: absolute;
    top: 100%;
    inset-inline-start: 16px;
    border: 8px solid transparent;
    border-top-color: var(--bg);
  }
</style>
</head>
<body>
<main>
<h1>الشحن</h1>
<p class="tip">
  <a href="#ship">الشحن المجاني</a>
  <span class="tip__bubble" role="tooltip">فوق ٥٠٠ جنيه</span>
</p>
<p>الفقرة اللي بعدها</p>
</main>
</body>
</html>
~~~

**المثلث:** عنصر مقاسه صفر و [[border: 8px]]، والحدود الأربعة مثلثات متقابلة. بنخلي التلاتة شفافين ونلوّن اللي فوق بس، فيفضل مثلث راسه تحت.

- [[top: 100%]]: يبدأ من آخر الفقاعة بالظبط، فمفيش مسافة بينهم.
- [[bottom: calc(100% + 12px)]]: الفقاعة فوق العنصر بمسافة قد المثلث.
- [[width: max-content]] مع [[max-width]]: الفقاعة قد كلامها، ومن غيرها بتتزنق على عرض أبوها.
- [[--bg]]: المثلث والفقاعة نفس اللون من مكان واحد.

**الغلطة الشائعة:** تستخدم [[left: 16px]] للمثلث. في RTL هيبقى في الناحية الغلط.

~~~text الناتج
آخر الفقاعة y = 148.4375   وبداية المثلث y = 148.4375   (لازقين)
لون حد المثلث = rgb(28, 25, 23)   ولون الفقاعة = rgb(28, 25, 23)

المثلث من اليمين في rtl: 16px
المثلث من الشمال في ltr: 16px

مكان الفقرة اللي بعدها، مع الفقاعة ومن غيرها: 213.44 و 213.44
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** سلايدر «قبل وبعد» لصور ترميم متخيلة: صورتين فوق بعض في أب [[relative]]، والعليا [[clip-path: inset(0 0 0 var(--pos))]]، وفوقهم [[<input type="range">]] شفاف [[absolute; inset: 0]] بيكتب قيمته في [[--pos]]، وخط رأسي عند [[--pos]].`, done: R`الأسهم من الكيبورد بتحرّك الخط (لأن الـ range input حقيقي)، وعند 50 الخط في نص الصورة بالظبط، وعلى 360 الصورتين بعرض الشاشة ومفيش scroll أفقي، وكتبت إن [[clip-path]] و [[left]] مش logical فلازم تختبر في rtl.`, sol: R`~~~live 470 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الترميم</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 16px; font-family: system-ui; }
  .ba { --pos: 50%; position: relative; direction: ltr; max-width: 640px; margin-inline: auto; aspect-ratio: 16 / 9; }
  .ba img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .ba__after { position: absolute; inset: 0; clip-path: inset(0 0 0 var(--pos)); }
  .ba__line { position: absolute; top: 0; bottom: 0; left: var(--pos); width: 2px; translate: -50% 0; background: #fff; box-shadow: 0 0 0 1px #000; pointer-events: none; }
  .ba input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
  .ba:has(input:focus-visible) { outline: 3px solid #1d4ed8; outline-offset: 2px; }
</style>
</head>
<body>
<main>
<h1>الترميم</h1>
<div class="ba">
  <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='100%' height='100%' fill='%2378716c'/></svg>" alt="الحيطة قبل الترميم" width="640" height="360">
  <div class="ba__after"><img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'><rect width='100%' height='100%' fill='%23fde68a'/></svg>" alt="الحيطة بعد الترميم" width="640" height="360"></div>
  <span class="ba__line"></span>
  <input type="range" min="0" max="100" value="50" aria-label="قارن قبل وبعد الترميم">
</div>
</main>
<script>
  const box = document.querySelector('.ba');
  const range = box.querySelector('input');
  range.addEventListener('input', () => box.style.setProperty('--pos', range.value + '%'));
$__lt/script>
</body>
</html>
~~~

**كل قطعة:**

- [[clip-path: inset(0 0 0 var(--pos))]]: اقطع من الشمال بمقدار [[--pos]]. فـ 50% يبان نص الصورة العليا اليمين.
- [[<input type="range">]] شفاف فوق كل حاجة: كيبورد وسحب وقارئ شاشة ببلاش، بدل JavaScript طويل للسحب.
- [[opacity: 0]] مش [[display: none]]: عشان يفضل بيتوصله.
- [[:has(input:focus-visible)]]: الـ range شفاف، فالحلقة لازم تترسم على الأب.
- [[direction: ltr]] على الصندوق، وده الجزء اللي بيحل مشكلة RTL.

**فخ RTL:** [[clip-path]] و [[left]] مش logical، بس الـ range بيتقلب في RTL: القيمة 25 تبقى ناحية اليمين، و [[--pos: 25%]] من الشمال. فالخط بيمشي عكس إيدك. [[direction: ltr]] بيثبّت الاتنين على نفس الاتجاه.

**الغلطة الشائعة:** تختبر بالعربي بالماوس عند النص بس. عند 50 الاتجاهين بيتقابلوا، فالمشكلة مش هتبان.

~~~text الناتج
عند 50: الخط x = 640   ونص الصورة x = 640
سهم يمين ٥ مرات: القيمة = 55   الخط من شمال الصورة = 55%
Tab وقف عند: INPUT type=range
ضغط عند 80% من العرض: القيمة = 81
على 360: عرض الصورتين 328px   overflow 0px
من غير direction: ltr، الضغط عند 80%: القيمة = 19  (عكس مكان الضغطة)
axe: 0 violations
~~~` },
          ],
          deep: {
            why: "فيه حاجات لازم تبقى فوق حاجات: شارة على صورة، وأيقونة جوه input، وطبقة غامقة على هيرو، وزرار X في ركن المودال. الترتيب العادي (flow) مش بيعمل ده، و absolute بيعمله بالظبط.",
            how: R`[[static]] الافتراضي: العنصر في الـ flow، و top و left ملهمش تأثير. [[relative]]: في الـ flow ومكانه محجوز، و top و left بيزقوه بصريًا بس من غير ما يأثروا على الباقي. [[absolute]]: برا الـ flow، ومكانه بيتحسب من الـ containing block، اللي هو أقرب جد position بتاعه مش static. لو مفيش، بيتحسب من أول الصفحة.

[[inset]] اختصار للأربعة، و [[inset: 0]] مع absolute = غطّي الأب كله. و [[inset-inline-start]] و [[inset-inline-end]] بيتقلبوا مع [[dir]]، فالشارة تفضل في ركن «النهاية» في العربي والإنجليزي من غير تعديل.

العنصر الـ absolute عرضه بيبقى قد محتواه مش قد الأب، إلا لو حددت left و right الاتنين أو width.

وفيه حاجات تانية بتعمل containing block للـ absolute: [[transform]] و [[filter]] على الجد. ودا مهم أكتر مع [[fixed]] (الدرس الجاي).

في Tailwind: [[relative]] و [[absolute]] و [[inset-0]] و [[top-2]] و [[inset-e-2]] (من v4.2 بدل [[end-2]] اللي بقت deprecated).`,
            when: "عنصر فوق عنصر جوه حدود الأب: شارات، وأيقونات جوه حقول، و overlays، وزرار إغلاق، وكارت كله clickable.",
            mistakes: R`absolute من غير أب relative فالعنصر يروح مكان غريب. absolute للـ layout العادي (أعمدة وكروت) فأي تغيير في الكلام يبوّظ كل حاجة: ده شغل flex و grid. و [[right: 0]] في موقع عربي وإنجليزي فالشارة في نفس الناحية في اللغتين.`
          },
          teach: R`## الشارة بتتحط بالأرقام، بس من أنهي نقطة؟

[[position: absolute]] بيقول للعنصر: «اطلع من الترتيب العادي، واتحط على بُعد كذا من حافة **مرجع**». والسؤال كله: مين المرجع؟ حطينا المثال في صفحة عرضها 1200 وارتفاعها 800، والكارت عرضه 400 ونازل 100px من فوق، وقسنا كل حاجة بـ [[getBoundingClientRect()]].

---

## ١. الـ HTML

~~~text index.html
<article class="card">
  <span class="badge">جديد</span>
  <img src="/p.webp" alt="سماعة" width="400" height="300">
  <a class="stretched" href="/products/42">سماعة لاسلكي</a>
</article>
~~~

[[<article>]] عنصر لمحتوى قايم بذاته (كارت منتج). جواه شارة، وصورة، ولينك واحد.

## ٢. [[.card { position: relative; }]]

[[relative]] لوحدها مش بتحرك الكارت ولا مليمتر: هو لسه في مكانه، والكارت فضل عند left = 50 و top = 100. فايدتها إنها بتخلي الكارت **مرجع** لأي ابن absolute. والمرجع ده اسمه containing block.

## ٣. [[.badge { position: absolute; top: 0.5rem; inset-inline-end: 0.5rem; }]]

- [[absolute]]: الشارة طلعت من الترتيب، والصورة طلعت لفوق مكانها كأنها مش موجودة.
- [[top: 0.5rem]]: 8px تحت حافة الكارت اللي فوق.
- [[inset-inline-end: 0.5rem]]: 8px من حافة **نهاية السطر**. [[inline]] = اتجاه الكلام، و [[end]] = نهايته: يمين في الإنجليزي، شمال في العربي.

| الصفحة | الكارت | الشارة |
|---|---|---|
| ltr | من 50 لـ 450 | من 418.81 لـ 442، و top = 108 |
| rtl | من 750 لـ 1150 | من 758، و top = 108 |

في ltr الشارة آخرها 442 = 450 - 8، وفي rtl أولها 758 = 750 + 8. نفس السطر، والناحية اتقلبت لوحدها.

## ٤. [[.stretched::after { content: ""; position: absolute; inset: 0; }]]

- [[::after]] اسمه pseudo-element: عنصر وهمي المتصفح بيعمله جوه اللينك، بعد كلامه. ومبيظهرش إلا لو ليه [[content]]، حتى لو فاضي [[""]].
- [[inset: 0]] اختصار [[top: 0; right: 0; bottom: 0; left: 0]]: اتمد على المرجع كله.

المرجع هنا الكارت (اللينك نفسه مش عليه position)، فالـ ::after بقى طبقة شفافة فوق الكارت كله:

~~~text الناتج
::after  position: absolute   width: 400px   height: 318px
العنصر اللي تحت الماوس فوق الصورة: A.stretched
~~~

[[document.elementFromPoint(x, y)]] دالة بترجع العنصر اللي فوق خالص عند النقطة دي. فوق الصورة رجعت اللينك، يعني الضغطة هناك بتفتح المنتج.

## ٥. [[.overlay { position: absolute; inset: 0; background: rgb(0 0 0 / 0.5); }]]

طبقة غامقة على الأب كله. [[rgb(0 0 0 / 0.5)]] = أسود (أحمر وأخضر وأزرق صفر)، والرقم بعد [[/]] الشفافية: 0.5 يعني نص. جربناها في أب 300 × 200 relative: طلعت 300 × 200 بالظبط من نقطة (0، 0)، ولونها [[rgba(0, 0, 0, 0.5)]].

---

## التجربة: نشيل [[position: relative]] من الكارت

| | مع relative | من غيره |
|---|---|---|
| الشارة (ltr) | left 418.81، top 108 | left 1168.81، top 8 |
| الشارة (rtl) | left 758، top 108 | left 8، top 8 |
| مقاس الـ ::after | 400 × 318 | 1200 × 800 |
| ضغطة برا الكارت خالص | div عادي | A.stretched |

من غير مرجع، الاتنين اتحسبوا من أول شاشة في الصفحة (اسمها initial containing block، قد الـ viewport): الشارة طارت لركن الصفحة، واللينك الوهمي غطى أول شاشة كلها.

## الخلاصة

| القيمة | في الترتيب؟ | top و left بيتحسبوا من |
|---|---|---|
| [[static]] (الافتراضي) | آه | ملهمش تأثير |
| [[relative]] | آه، ومكانه محجوز | مكانه هو |
| [[absolute]] | لأ | أقرب جد position بتاعه مش static |

- النمط: الأب [[relative]] والابن [[absolute]].
- [[inset-inline-end]] بدل [[right]] عشان العربي والإنجليزي.`,
          lines: [
            R`الكارت: [[<article>]] لأنه منتج قايم بذاته، وهو اللي هيبقى المرجع للشارة.`,
            R`الشارة «جديد»: [[<span>]] هيتطلّع من الترتيب ويتحط في ركن الكارت.`,
            R`صورة المنتج بمقاسها الأصلي (400 × 300) عشان المتصفح يحجز مكانها قبل ما تتحمّل.`,
            R`اسم المنتج لينك واحد بس، والـ [[::after]] بتاعه هيغطي الكارت كله.`,
            R`قفلة الكارت، وبعدها الـ CSS اللي بيحط كل حاجة مكانها.`,
            R`بداية الـ CSS: ٤ قواعد، كل واحدة لعنصر من اللي فوق.`,
            "الكارت مرجع للأولاد الـ absolute، ومكانه هو متغيرش.",
            "الشارة: فوق بنص rem، وعلى ناحية النهاية (يمين في الإنجليزي، شمال في العربي).",
            "الكارت كله يبقى clickable: طبقة شفافة من اللينك مغطية الكارت، والـ HTML لسه لينك واحد صح.",
            R`طبقة غامقة على الأب كله. [[inset: 0]] = top و right و bottom و left كلهم صفر.`,
            R`قفلة الـ [[<style>]]، وكده المثال خلص.`
          ],
          sol: R`بـ [[position: relative]]: شارة «جديد» في ركن الكارت فوق، ناحية نهاية السطر (الشمال في صفحة rtl، واليمين في ltr) لأن [[inset-inline-end]] منطقية. بعد ما تمسحه: الشارة بتطير لركن الصفحة فوق خالص (أو لركن أقرب جد عليه position غير static)، لأن الـ absolute بيتحسب من أقرب أب positioned، ولو مفيش بيتحسب من الصفحة.

والحاجة اللي ممكن متاخدش بالك منها: الـ [[::after]] بتاع اللينك برضه بقى [[inset: 0]] على أول شاشة من الصفحة كلها (الـ initial containing block)، يعني أي ضغطة في أي حتة فيها بتفتح المنتج، حتى برا الكارت. ترجّع الـ relative وتدوس على الصورة أو على فراغ في الكارت: اللينك بيشتغل والماوس بيبقى إيد، وده من [[::after]] اللي مغطي الكارت.

لو اللينك مش بيشتغل لما تدوس على الصورة، غالبًا فيه عنصر تاني عليه position وجاي بعد اللينك في الـ HTML فهو فوقه، أو الـ card ناقصها relative.`
        },
        {
          cmd: "sticky و fixed",
          ref: [
            { t: "MDN: position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "هيدر ثابت وانت بتعمل scroll",
          desc: R`[[position: fixed]] ثابت في الشاشة نفسها مهما عملت scroll (هيدر، أو زرار واتساب في الركن). وبيطلع من الـ flow، فلازم تسيب مكانه بـ padding.

[[position: sticky]] عادي في مكانه لحد ما يوصل لحد معين ([[top: 0]])، ساعتها يلزق وانت نازل، ويفضل لازق لحد ما أبوه يخلص. مش بياخد مكان حد ومش محتاج padding.`,
          example: R`.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgb(255 255 255 / 0.8);
  backdrop-filter: blur(12px);
}
.whatsapp {
  position: fixed;
  bottom: 1rem;
  inset-inline-end: 1rem;
}
.table th { position: sticky; top: 0; }`,
          try: R`اعمل صفحة طويلة بالهيدر ده، وبعدين حط [[overflow: hidden]] على div بيلف الصفحة كلها: الـ sticky هيبطّل. غيّره لـ [[overflow: clip]] وشوفه رجع يشتغل.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** صفحة تفاصيل كورس: grid بعمودين ([[1fr 22rem]])، والـ aside فيه كارت الحجز عليه [[position: sticky; top: 6rem]]، ومش بيلزق. الـ CSS مفيهوش overflow خالص. لاقي السبب.`, done: R`الـ aside بيتمطّ لطول الصف كله (align الافتراضي stretch)، فمفيش مكان يتحرك فيه: في المعمل طوله 3000 وبعد scroll 800 الـ top بقى -800. بعد [[align-self: start]] طوله قد محتواه وفضل لازق عند 96 (6rem).`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكورس</title>
<style>
  body { margin: 0; font-family: system-ui; }
  .page { display: grid; grid-template-columns: 1fr 22rem; gap: 16px; }
  .content { height: 3000px; background: #f4f4f5; }
  aside { align-self: start; position: sticky; top: 6rem; }
  .book { padding: 16px; border: 1px solid #d4d4d8; }
</style>
</head>
<body>
<main class="page">
  <div class="content"><h1>الكورس</h1></div>
  <aside aria-label="الحجز"><div class="book">احجز مكانك</div></aside>
</main>
</body>
</html>
~~~

**السبب:** الـ sticky بيتحرك جوه أبوه بس. وعناصر الـ grid افتراضيًا [[align-self: stretch]]، فالـ aside بيتمد قد الصف كله، 3000. فمفيش مكان فاضي يتحرك فيه، وهو لازق من الأول لآخر الصفحة بس مش ماشي معاك.

**التصليح:** [[align-self: start]] بيخلي الـ aside قد محتواه، فبقى عنده مكان طويل يتحرك فيه جوه الصف.

والمشكلة مش [[overflow]]، ده أول سبب الكل بيدوّر عليه. ولو عايز تفحص: اطبع ارتفاع الأب والعنصر. لو متساويين، مفيش sticky ممكن يحصل.

و [[position: sticky]] هنا على الـ [[aside]] نفسه. ولو سبت الـ aside يتمد وحطيت sticky على [[.book]] هيشتغل برضه، لأن [[.book]] جوه أب طويل.

**الغلطة الشائعة:** تحط [[height: 100%]] على الـ aside. نفس المشكلة.

~~~text الناتج
                       ارتفاع aside     top بعد scroll 800
قبل (stretch)          3000            -800
بعد (align-self: start) 55            96   (6rem = 96)
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** ٣ صفحات فيها نفس الهيدر [[sticky; top: 0]]: (١) [[body { overflow-x: hidden }]]، (٢) [[html, body { overflow-x: hidden }]]، (٣) [[html, body { overflow-x: clip }]]. بعد [[scrollTo(0, 1000)]] الهيدر هيبقى فين في كل واحدة؟`, done: R`(١) [[top]] = 0 (لازق، لأن overflow الـ body لوحده بيتنقل للـ viewport)، (٢) [[top]] = -1000 (الـ body بقى scroll container مبيعملش scroll، فالهيدر مشي مع الصفحة)، (٣) [[top]] = 0. وعرفت ليه [[overflow-x: clip]] هو البديل الآمن.`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيدر</title>
<style>
  body { margin: 0; }
  header { position: sticky; top: 0; background: #124; color: #fff; padding: 12px; }
  main { height: 3000px; }
</style>
</head>
<body>
<header>الهيدر</header>
<main><h1>المحتوى</h1></main>
</body>
</html>
~~~

وضيف واحد من التلاتة في كل نسخة:

~~~css
body { overflow-x: hidden; }             /* ١ */
html, body { overflow-x: hidden; }       /* ٢ */
html, body { overflow-x: clip; }         /* ٣ */
~~~

**ليه الأولى شغالة والتانية لأ:** فيه قاعدة قديمة في CSS: لو [[html]] مفيهوش overflow، الـ overflow بتاع [[body]] بيتنقل للشاشة نفسها، والـ body بيفضل عادي. فالسطر ١ مبيعملش scroll container على الـ body.

في السطر ٢: [[html]] عليه overflow، فده اللي بيتنقل للشاشة، و overflow الـ [[body]] بيفضل عليه. فالـ body بقى scroll container، طوله قد محتواه فمبيتحركش جواه، والهيدر لازق فيه ومش في الشاشة. فبيمشي مع الصفحة.

و [[clip]] بيقص من غير ما يعمل scroll container خالص.

**الغلطة الشائعة:** تكتب [[html, body]] مع بعض «عشان تضمن»، فتكسر كل sticky في الموقع.

~~~text الناتج
بعد scrollTo(0, 1000):
١  body { overflow-x: hidden }        top = 0
٢  html, body { overflow-x: hidden }  top = -1000
٣  html, body { overflow-x: clip }    top = 0
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** navbar كبسولة عايمة لمدونة رحالة متخيلة: [[position: fixed; inset-inline: 0; top: 0.75rem]]، وجواه صندوق [[max-width]] ومدوّر بالكامل وخلفيته نص شفافة و [[backdrop-filter: blur(16px)]]، ومعاه [[@supports not (backdrop-filter: blur(1px))]] بخلفية مصمتة. والأقسام عليها [[scroll-margin-top]] قد الـ nav.`, done: R`لما تدوس على لينك [[#الأقسام]] العنوان بيبان كله تحت الـ nav مش مستخبي وراه (الـ top بتاع العنوان أكبر من أو يساوي bottom بتاع الـ nav)، والـ nav فاضل على بعد 12 من فوق بعد أي scroll، وأول محتوى في الصفحة مش مستخبي (padding-top على الـ main).`, sol: R`~~~live 370 370
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الرحالة</title>
<style>
  :root { --nav-h: 3.5rem; --nav-top: 0.75rem; }
  * { box-sizing: border-box; }
  html { scroll-behavior: auto; }
  body { margin: 0; font-family: system-ui; }
  .nav { position: fixed; inset-inline: 0; top: var(--nav-top); z-index: 10; padding-inline: 16px; }
  .nav__box {
    display: flex; align-items: center; gap: 16px;
    max-width: 720px; height: var(--nav-h); margin-inline: auto; padding-inline: 20px;
    border-radius: 999px;
    background: rgb(255 255 255 / .6);
    backdrop-filter: blur(16px);
    box-shadow: 0 2px 8px rgb(0 0 0 / .15);
  }
  @supports not (backdrop-filter: blur(1px)) {
    .nav__box { background: #fff; }
  }
  main { padding-block-start: calc(var(--nav-h) + var(--nav-top) * 2); padding-inline: 16px; }
  section { min-height: 90vh; scroll-margin-top: calc(var(--nav-h) + var(--nav-top) * 2); }
</style>
</head>
<body>
<header class="nav">
  <nav class="nav__box" aria-label="الأقسام">
    <a href="#asia">آسيا</a>
    <a href="#africa">أفريقيا</a>
  </nav>
</header>
<main>
  <h1>مدونة رحالة</h1>
  <section id="asia"><h2>آسيا</h2></section>
  <section id="africa"><h2>أفريقيا</h2></section>
</main>
</body>
</html>
~~~

**اللي بيحل مشكلة العنصر الـ fixed:** أي عنصر [[fixed]] بيخرج من الصفحة، فالمحتوى بيبدأ تحته.

- [[padding-block-start]] على [[main]]: أول محتوى يبدأ بعد الـ nav.
- [[scroll-margin-top]] على الأقسام: لما لينك [[#asia]] ينزل، المتصفح بيسيب المسافة دي. من غيرها العنوان بيقف تحت الـ nav ومستخبي.
- [[--nav-h]] متغير واحد، فلو الارتفاع اتغيّر كله يمشي معاه.
- [[@supports not (backdrop-filter: blur(1px))]]: المتصفح اللي مش بيدعم البلور ياخد خلفية مصمتة، عشان الكلام يفضل مقروء.

**الغلطة الشائعة:** تحط الـ [[max-width]] والتدوير على [[.nav]] نفسه. [[inset-inline: 0]] هو اللي بيعرّضه، والصندوق جواه هو الكبسولة.

~~~text الناتج
بعد الضغط على «أفريقيا»:
bottom الـ nav = 68   top عنوان القسم = 79.78   (العنوان ظاهر)
top الـ nav بعد الـ scroll = 12   (0.75rem = 12)
top أول h1 قبل أي scroll = 101.44   وbottom الـ nav = 68
الـ URL: #africa
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** جدول طلبات طويل جوه صندوق [[max-height: 20rem; overflow: auto]] ورأسه [[th { position: sticky; top: 0 }]] بخلفية، وتحت الشاشة على الموبايل شريط تنقل [[fixed]] بـ [[padding-bottom: env(safe-area-inset-bottom)]].`, done: R`لما تعمل scroll **جوه** صندوق الجدول، الـ th بيفضل فوق الصندوق (هنا الـ overflow هو المقصود: الصندوق نفسه بيعمل scroll). وآخر صف في الصفحة باين فوق الشريط اللي تحت مش مستخبي تحته.`, sol: R`~~~live 540 540
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px 16px calc(64px + env(safe-area-inset-bottom)); font-family: system-ui; }
  .scroll { max-height: 20rem; overflow: auto; border: 1px solid #d4d4d8; }
  table { border-collapse: separate; border-spacing: 0; width: 100%; }
  th, td { padding: 8px; text-align: start; }
  th { position: sticky; top: 0; background: #f4f4f5; }
  .tabs {
    position: fixed; inset-inline: 0; bottom: 0;
    display: flex; justify-content: space-around;
    padding-block: 8px; padding-bottom: calc(8px + env(safe-area-inset-bottom));
    background: #fff; border-block-start: 1px solid #d4d4d8;
  }
  .tabs a { padding: 10px; }
</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<div class="scroll" tabindex="0" role="region" aria-label="جدول الطلبات">
  <table>
    <thead><tr><th scope="col">الرقم</th><th scope="col">العميل</th></tr></thead>
    <tbody id="rows"></tbody>
  </table>
</div>
<p id="last">آخر سطر في الصفحة</p>
</main>
<nav class="tabs" aria-label="التنقل">
  <a href="#a">الرئيسية</a><a href="#b">الطلبات</a><a href="#c">حسابي</a>
</nav>
<script>
  let html = '';
  for (let i = 1; i <= 40; i++) html += '<tr><td>' + i + '</td><td>عميل ' + i + '</td></tr>';
  document.querySelector('#rows').innerHTML = html;
$__lt/script>
</body>
</html>
~~~

**مين بيلزق في مين:** الـ sticky بيلزق في أقرب أب بيعمل scroll. وهنا [[.scroll]] هو اللي بيعمل scroll فعلًا، فالعنوان بيلزق فوقه، وده المقصود. نفس الـ [[overflow]] اللي بيكسر هيدر الصفحة بيبقى هو الحل هنا.

- [[env(safe-area-inset-bottom)]]: المسافة اللي نظام الموبايل بيحجزها لخط الـ home. على كمبيوتر قيمتها 0. الرقم الحقيقي مبيتشافش غير على جهاز فيه الخط ده.
- [[padding-bottom]] على الـ [[body]]: عشان آخر سطر في الصفحة ميستخباش تحت الشريط.

**الغلطة الشائعة:** تنسى المسافة دي، فآخر زرار في الصفحة يبقى تحت الشريط ومستحيل يتضغط.

~~~text الناتج
على 360×640:
top العنوان قبل وبعد scroll 300 جوه الصندوق: 102.88 و 102.88
بعد ما نزلنا لآخر الصفحة:
bottom آخر سطر = 458.88   top الشريط = 582   (السطر فوق الشريط)
overflow: 0px   axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس الهيدر (ارتفاعه 64) مرة [[fixed]] ومرة [[sticky]]، وتحته [[<h1>]]. قيس [[top]] بتاع الـ h1 قبل أي scroll في الاتنين، وصلّح نسخة الـ fixed.`, done: R`مع sticky الـ h1 بيبدأ تحت الهيدر (top أكبر من أو يساوي 64). مع fixed الـ h1 بيبدأ من فوق خالص تحت الهيدر ومستخبي (top أقل من 64)، والتصليح [[padding-top: 64px]] على الـ body أو متغير [[--nav-h]] بيرجّعه 64 أو أكتر.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيدر</title>
<style>
  :root { --nav-h: 64px; }
  body { margin: 0; padding-block-start: var(--nav-h); }
  header { position: fixed; inset-inline: 0; top: 0; height: var(--nav-h); background: #124; color: #fff; }
  h1 { margin: 0; }
</style>
</head>
<body>
<header>الهيدر</header>
<main><h1>العنوان</h1></main>
</body>
</html>
~~~

**الفرق:**

- [[sticky]] لسه واخد مكانه في الصفحة، فاللي بعده بييجي تحته. وبيلزق بس لما توصل له.
- [[fixed]] طالع من الصفحة خالص، فالعناصر بتتصرف كأنه مش موجود، والعنوان بيبدأ من فوق خالص ومستخبي تحته.

**التصليح:** مسافة قد ارتفاع الهيدر على [[body]]، ومن متغير واحد. لو الارتفاع رقم في مكان ورقم في مكان تاني، هيختلفوا أول تعديل.

و [[inset-inline: 0]] لازمة: الـ fixed عرضه قد محتواه لو مفيش طرفين محددين.

**الغلطة الشائعة:** تستخدم [[fixed]] وانت عايز [[sticky]]. لو الهيدر في أول الصفحة ومش عايز حاجة خاصة، [[sticky]] أبسط ومن غير تعويض.

~~~text الناتج
                        top الـ h1
sticky                  64
fixed من غير تعويض      0  (مستخبي تحت الهيدر)
fixed بعد التصليح       64
~~~` },
          ],
          deep: {
            why: R`الهيدر الثابت والأزرار العايمة موجودين في كل موقع تقريبًا. وأشهر شكوى: «الـ sticky مش شغال»، وليها أسباب محددة لو عرفتها مش هتضيّع ساعة.`,
            how: R`[[fixed]]: الـ containing block بتاعه الشاشة، فبيفضل مكانه والصفحة بتتحرك تحته. وبيطلع من الـ flow، فلو هيدر fixed ارتفاعه 64، أول 64 من المحتوى هتستخبى تحته، ولازم [[padding-top]] على الـ body أو الـ main. والاستثناء المهم: لو أي جد عليه [[transform]] أو [[filter]] أو [[backdrop-filter]] أو [[will-change: transform]]، الـ fixed بيتحسب منه هو مش من الشاشة. ودا بيحصل كتير لما تحط مودال fixed جوه عنصر عليه animation بـ framer-motion (بيستخدم transform)، فالمودال يطلع جوه الكارت. الحل portal لآخر الـ body (Radix بيعمل ده).

[[sticky]]: هجين. بيتصرف relative لحد ما الـ scroll يوصّله للحد اللي حددته (لازم [[top]] أو [[bottom]]، من غيرهم مش هيلزق). وبيلزق جوه حدود أبوه بس: لما الأب يخلص يمشي معاه، عشان كده sticky جوه div قد ارتفاعه بالظبط مش هيعمل حاجة.

والسبب التاني: sticky بيلزق بالنسبة لأقرب جد «بيعمل scroll». أي جد عليه [[overflow: hidden]] أو [[auto]] بيبقى هو الـ scroll container، ولو هو نفسه مش بيعمل scroll، الـ sticky مش هيتحرك. [[overflow: clip]] بيقص زي hidden بس مش بيعمل scroll container.

و [[backdrop-filter]] على الهيدر شكله حلو بس تقيل على الموبايلات الضعيفة، لأن المتصفح بيعيد حساب الـ blur مع كل scroll.`,
            when: "sticky للهيدر والـ sidebar وعناوين الجداول وعناوين الأقسام في قايمة طويلة. fixed للأزرار العايمة، والمودال والـ overlay (أحسن في portal)، والإشعارات.",
            mistakes: R`sticky من غير [[top]]. جد عليه [[overflow-x: hidden]] (اتحط عشان يمنع scroll أفقي) فالـ sticky يموت: استخدم [[overflow-x: clip]]. وهيدر fixed من غير padding فأول عنوان في الصفحة مستخبي تحته.`
          },
          teach: R`## عنصرين بيفضلوا ظاهرين وانت بتعمل scroll

حطينا المثال في صفحة [[dir="rtl"]] عرضها 1200 وارتفاعها 800، فيها الهيدر، وبعده محتوى طوله 3000، وزرار الواتساب. وقسنا مكان كل عنصر **على الشاشة** بـ [[getBoundingClientRect()]] قبل الـ scroll وبعد [[scrollTo(0, 1000)]] (يعني نزلنا 1000px).

---

## ١. الهيدر

~~~text style.css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgb(255 255 255 / 0.8);
  backdrop-filter: blur(12px);
}
~~~

- [[position: sticky]]: العنصر في مكانه العادي، لحد ما الـ scroll يوصّله للحد اللي تحت.
- [[top: 0]]: الحد = أول الشاشة. لما الهيدر يوصل له يلزق. من غير [[top]] الـ sticky مبيعملش حاجة.
- [[z-index: 10]]: يبقى فوق المحتوى اللي بيعدّي تحته (الدرس الجاي).
- [[rgb(255 255 255 / 0.8)]]: أبيض شفافيته 80%.
- [[backdrop-filter: blur(12px)]]: يغبّش اللي **ورا** العنصر بـ 12px. أبيض نص شفاف + blur = الشكل «الزجاجي».

~~~text الناتج
قبل الـ scroll:      header top: 0
بعد scroll 1000:    header top: 0   (لازق)
~~~

## ٢. زرار الواتساب

~~~text style.css
.whatsapp {
  position: fixed;
  bottom: 1rem;
  inset-inline-end: 1rem;
}
~~~

[[fixed]] = المرجع الشاشة نفسها. [[bottom: 1rem]] = 16px من تحت، و [[inset-inline-end]] = 16px من نهاية السطر (الشمال في rtl).

~~~text الناتج (قبل وبعد الـ scroll)
whatsapp left: 16   top: 766   width: 37.72   height: 18
~~~

766 + 18 = 784 = 800 - 16. ونفس الرقم بعد ما نزلنا 1000: مبيتحركش.

## ٣. [[.table th { position: sticky; top: 0; }]]

[[th]] خانة العنوان في الجدول. sticky عليها = رأس الجدول يفضل ظاهر وانت نازل في الصفوف، بس جوه حدود الجدول (sticky بيلزق جوه أبوه بس).

---

## التجربة: [[overflow]] على div بيلف الصفحة

لفّينا كل حاجة في [[<div class="wrap">]] وجربنا ٣ قيم:

| الـ wrap | header top بعد scroll 1000 | النتيجة |
|---|---|---|
| من غير overflow | 0 | لازق |
| [[overflow: hidden]] | -1000 | مشي مع الصفحة واختفى |
| [[overflow: clip]] | 0 | لازق |

ليه؟ [[overflow: hidden]] بيخلي الـ div ده **scroll container** (عنصر ممكن يعمل scroll جواه)، والـ sticky بيلزق بالنسبة لأقرب scroll container. والـ div نفسه مبيعملش scroll (الصفحة هي اللي بتتحرك)، فالهيدر مالقاش حاجة يلزق فيها. [[overflow: clip]] بيقص زي hidden بالظبط، بس مش بيعمل scroll container.

## فخ الـ fixed: [[transform]] على جد

حطينا عنصر [[position: fixed; inset: 0]] جوه div عليه [[transform: translateY(0)]] (transform مبيحركش حاجة، بس موجود):

~~~text الناتج
المتوقع:  0، 0، 1200 × 800 (الشاشة كلها)
الفعلي:   left 100، top 300، 300 × 200 (قد الـ div)
~~~

أي [[transform]] أو [[filter]] على جد بيخليه هو المرجع بدل الشاشة. عشان كده المودال بيتحط في portal في آخر الـ body.

## الخلاصة

| | في الترتيب؟ | بيلزق في |
|---|---|---|
| [[sticky]] | آه، ومحتاج [[top]] | أقرب scroll container، جوه حدود أبوه |
| [[fixed]] | لأ، فاحجز مكانه بـ padding | الشاشة (إلا لو جد عليه transform أو filter) |

- sticky مش شغال؟ دوّر على [[top]] ناقص، أو أب قد الهيدر بس، أو [[overflow]] على جد. وبدل [[overflow-x: hidden]] استخدم [[overflow-x: clip]].`,
          lines: [
            R`هيدر الموقع: هنخليه يلزق فوق وانت نازل من غير ما ياخد مكان حد.`,
            "sticky: في مكانه العادي لحد ما يوصل للحد...",
            "...اللي هو أول الشاشة، وساعتها يلزق.",
            "فوق المحتوى اللي بيعدّي تحته.",
            "خلفية بيضا نص شفافة.",
            "blur للي تحته: الشكل «الزجاجي» المشهور.",
            R`قفلة [[.site-header]]، والزرار العايم جاي بعده.`,
            R`زرار واتساب عايم: هيفضل في ركن الشاشة مهما عملت scroll.`,
            "ثابت في الشاشة مهما عملت scroll.",
            R`16px من تحت الشاشة (وعلى موبايل فيه شق زوّد [[env(safe-area-inset-bottom)]] عليها).`,
            "وعلى ناحية النهاية (بيتقلب في العربي).",
            R`قفلة [[.whatsapp]]، وآخر سطر لعناوين الجداول.`,
            "رأس الجدول يفضل ظاهر وانت نازل في الصفوف."
          ],
          sol: R`الأول الهيدر بيلزق فوق وانت بتعمل scroll، ولما تنزل تحته الكلام بيبان مغبّش ورا الخلفية النص شفافة. بعد [[overflow: hidden]] على الـ div اللي بيلف الصفحة: الهيدر بيمشي مع الصفحة ويختفي فوق زي أي عنصر عادي. السبب إن [[overflow: hidden]] بيخلي الـ div ده scroll container، فالـ sticky بيلزق جواه هو، وهو نفسه مش بيعمل scroll (الصفحة هي اللي بتعمل)، فمفيش حاجة تحصل.

مع [[overflow: clip]]: الهيدر رجع يلزق. [[clip]] بيقص اللي طالع برا زي hidden بالظبط، بس من غير ما يعمل scroll container. زرار الواتساب ([[fixed]]) في الحالات التلاتة ثابت في ركن الشاشة (تحت ناحية الشمال في rtl).

لو الـ sticky مش شغال من الأول خالص، الأسباب المعتادة: ناسي [[top: 0]]، أو الأب المباشر للهيدر طوله قد الهيدر بس (sticky بيلزق جوه أبوه بس)، أو فيه [[overflow]] على أي جد فوق.`
        },
        {
          cmd: "z-index",
          ref: [
            { t: "MDN: z-index", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/z-index" },
            { t: "MDN: translateY()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateY" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "مين فوق مين: الطبقات في الصفحة",
          desc: R`[[z-index]] بيحدد مين فوق مين، بس بيشتغل على عنصر position بتاعه مش static (أو ابن flex أو grid). والأهم: المقارنة بتحصل جوه نفس الـ stacking context بس.

الـ stacking context زي «طبقة مقفولة»: كل اللي جواها بيترتب مع بعض، وبعدين الطبقة كلها بتترتب مع اللي برا كوحدة واحدة. فابن عليه 9999 جوه أب عليه [[z-index: 1]] عمره ما هيطلع فوق عنصر برا عليه 2.`,
          example: R`<header class="header">
  <div class="dropdown">قايمة</div>
</header>
<main class="hero">...</main>
<style>
  .header { position: relative; z-index: 1; }
  .dropdown { position: absolute; z-index: 9999; }
  .hero { position: relative; z-index: 2; }
  .card { isolation: isolate; }
  .fade-in { opacity: 0.99; transform: translateY(0); }
</style>`,
          try: R`اعمل الكود ده وشوف القايمة مستخبية تحت الهيرو رغم الـ 9999. غيّر z-index الهيدر لـ 3 وشوفها ظهرت. وبعدين ضيف [[opacity: 0.99]] على الهيدر من غير z-index وشوف إنه عمل طبقة جديدة برضه.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كارت عليه [[transform: translateY(-4px)]] عند الـ hover، وجواه قايمة [[absolute; z-index: 50]] بتنزل على الكارت اللي بعده (اللي عليه نفس الـ hover). لما تقف على الكارت الأول القايمة هتبان؟ ولما الماوس يروح على القايمة نفسها؟`, done: R`كتبت توقعك، وجرّبت: الـ transform عمل stacking context للكارت، فالقايمة اتحبست جواه، والكارت اللي بعده (جاي بعده في الـ HTML وفي نفس المستوى) بيغطيها. والحل [[position: relative; z-index: 1]] على الكارت اللي عليه hover أو [[:focus-within]]، أو portal.`, sol: R`~~~live 240 240
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  body { margin: 16px; font-family: system-ui; }
  .card { position: relative; height: 80px; margin-block-end: 8px; padding: 8px; background: #f4f4f5; }
  .card:hover { transform: translateY(-4px); }
  .menu { display: none; position: absolute; z-index: 50; top: 100%; inset-inline-start: 8px; width: 160px; height: 60px; background: #fde68a; }
  .card:hover .menu { display: block; }
</style>
</head>
<body>
<article class="card" id="a">الكارت الأول <div class="menu">القايمة</div></article>
<article class="card" id="b">الكارت التاني <div class="menu">قايمة تانية</div></article>
</body>
</html>
~~~

**اللي بيحصل:**

- وقت الـ hover، الـ [[transform]] بيعمل stacking context للكارت. فـ [[z-index: 50]] بقى معناه «50 جوه الكارت الأول بس»، والكارت كله طبقة واحدة.
- الكارت التاني [[position: relative]]، وجاي بعده في الـ HTML، ففوقه. فالقايمة بتتغطى عند الجزء المتداخل.
- ولما الماوس يتحرك للجزء ده، هو فعليًا فوق الكارت التاني، فالـ hover بيروح منه، والقايمة بتختفي.

**الحل:** ارفع الكارت نفسه:

~~~css
.card:hover, .card:focus-within { z-index: 1; }
~~~

**الغلطة الشائعة:** تزوّد الرقم لـ 9999. الرقم محبوس جوه الكارت، ومش هيفرق مهما كبر.

~~~text الناتج
hover على الأول، نقطة جوه القايمة فوق الكارت التاني:
قبل:   elementFromPoint = ARTICLE#b.card   (الكارت التاني غطاها)
       z-index: 9999 بدل 50 = ARTICLE#b.card
       بعد تحريك الماوس لنفس النقطة: القايمة ظاهرة؟ false
من غير transform خالص: DIV.menu
بعد الحل: elementFromPoint = DIV.menu
       بعد تحريك الماوس لنفس النقطة: القايمة ظاهرة؟ true
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** المثال بتاع الدرس بالظبط (هيدر [[z-index: 1]] وجواه قايمة [[9999]] وهيرو [[2]]). صلّحه بـ **تلات** طرق مختلفة ومن غير ما تزوّد أي رقم على القايمة.`, done: R`في التلات طرق [[document.elementFromPoint(50, 150)]] بيرجّع [[DIV.dropdown]]: (١) الهيدر [[z-index: 3]]، (٢) شيل الـ z-index من الهيدر، (٣) شيل [[z-index]] من الهيرو أو خليه [[auto]]. وكتبت أنهي واحدة أأمن لما الصفحة تكبر.`, sol: R`~~~live 390 390
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطبقات</title>
<style>
  body { margin: 0; }
  .header { position: relative; z-index: 1; height: 60px; background: #bfdbfe; }
  .dropdown { position: absolute; top: 100%; left: 0; z-index: 9999; width: 200px; height: 200px; background: #fde68a; }
  .hero { position: relative; z-index: 2; height: 300px; background: #bbf7d0; }
</style>
</head>
<body>
<header class="header"><div class="dropdown">قايمة</div></header>
<main class="hero"><h1>الهيرو</h1></main>
</body>
</html>
~~~

**المشكلة:** الهيدر stacking context برقم 1، والقايمة محبوسة جواه. فـ 9999 بتتقارن بإخواتها جوه الهيدر بس، والهيرو 2 فوق الهيدر كله.

**التلات طرق:**

~~~css
/* ١: ارفع الهيدر فوق الهيرو */
.header { z-index: 3; }

/* ٢: شيل z-index من الهيدر، فمبقاش stacking context */
.header { z-index: auto; }

/* ٣: شيل z-index من الهيرو */
.hero { z-index: auto; }
~~~

**أنهي أأمن:** الأولى، وبتوكن زي [[--z-header]]. السبب إن الترتيب بقى مكتوب صريح. الطريقة التانية بتحرر القايمة، فـ 9999 بتتقارن في الصفحة كلها، وده بيفتح نفس الحرب بعد كده. والتالتة بتعتمد على إن محدش هيدي الهيرو رقم تاني.

**الغلطة الشائعة:** تزوّد 99999 على القايمة. أي رقم جواها ميعدّيش حدود الهيدر.

~~~text الناتج
elementFromPoint(50, 150):
قبل:                       MAIN.hero
١  الهيدر z-index: 3:       DIV.dropdown
٢  الهيدر z-index: auto:    DIV.dropdown
٣  الهيرو z-index: auto:    DIV.dropdown
قايمة 99999:                MAIN.hero
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** scale طبقات كتوكنز: [[--z-sticky: 10]] و [[--z-dropdown: 40]] و [[--z-modal: 50]] و [[--z-toast: 100]]، وصفحة فيها هيدر sticky وقايمة ومودال و toast كلهم فوق نفس النقطة.`, done: R`[[elementFromPoint]] عند النقطة اللي فيها الأربعة بيرجّع الـ toast، ولما تقفل الـ toast بيرجّع المودال، و grep على الـ CSS مفيهوش [[z-index:]] برقم مكتوب غير في تعريف التوكنز.`, sol: R`~~~live 290 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطبقات</title>
<style>
  :root {
    --z-sticky: 10;
    --z-dropdown: 40;
    --z-modal: 50;
    --z-toast: 100;
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .head { position: sticky; top: 0; z-index: var(--z-sticky); height: 200px; background: #bfdbfe; }
  .drop { position: fixed; top: 20px; left: 20px; z-index: var(--z-dropdown); width: 200px; height: 200px; background: #fde68a; }
  .modal { position: fixed; top: 40px; left: 40px; z-index: var(--z-modal); width: 200px; height: 200px; background: #bbf7d0; }
  .toast { position: fixed; top: 60px; left: 60px; z-index: var(--z-toast); width: 200px; height: 100px; background: #fecaca; }
</style>
</head>
<body>
<header class="head">هيدر</header>
<main><h1>الصفحة</h1></main>
<div class="drop">قايمة</div>
<div class="modal">مودال</div>
<div class="toast">toast</div>
</body>
</html>
~~~

**ليه scale:** بدل ما كل واحد يختار رقم، الأرقام في مكان واحد، وبأسماء بتقول الترتيب. فمحدش محتاج يخمّن.

**ليه أرقام متباعدة:** مش محتاجة تبقى متتالية، بس المسافة بتسيب مكان لطبقة جديدة من غير ما تعدّل الباقي.

**شرط أساسي:** الأربعة لازم يبقوا في نفس stacking context. لو المودال جوه عنصر عليه [[transform]]، توكن 50 مش هيساعده. عشان كده المودالات والـ toasts غالبًا بتتحط آخر [[body]].

**الغلطة الشائعة:** تكتب [[z-index: 50]] مباشرة مرة واحدة «على السريع». في الآخر الملف فيه ١٥ رقم محدش فاهمهم.

~~~text الناتج
النقطة (100, 100):
كلهم موجودين  → toast
قفلنا الـ toast → modal
قفلنا المودال  → drop
قفلنا القايمة  → head

z-index برقم مكتوب برّه تعريف التوكنز: 0
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** كوتشينة ٣ كروت فوق بعض متفرّدين بـ [[rotate]] و [[translate]]، والكارت اللي الماوس عليه يطلع فوق الكل من غير ما الباقيين يتحركوا.`, done: R`الكارت اللي عليه hover أو focus هو اللي [[elementFromPoint]] بيرجّعه في المكان اللي متداخل فيه، والترتيب بيرجع زي ما كان لما الماوس يمشي، وكل الـ z-index أرقام صغيرة (1 لـ 3).`, sol: R`~~~live 350 350
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكوتشينة</title>
<style>
  body { margin: 40px; font-family: system-ui; }
  .deck { position: relative; width: 320px; height: 200px; margin-inline: auto; }
  .play {
    position: absolute;
    top: 0;
    left: 80px;
    width: 120px;
    height: 170px;
    z-index: 1;
    border: 1px solid #44403c;
    border-radius: 10px;
    background: #fff;
    font: 700 1.5rem system-ui;
    cursor: pointer;
  }
  .play:nth-child(1) { rotate: -12deg; translate: -48px 8px; }
  .play:nth-child(3) { rotate: 12deg; translate: 48px 8px; }
  .play:hover, .play:focus-visible { z-index: 2; }
</style>
</head>
<body>
<main>
<h1>الكوتشينة</h1>
<div class="deck">
  <button class="play" type="button">٩</button>
  <button class="play" type="button">١٠</button>
  <button class="play" type="button">آس</button>
</div>
</main>
</body>
</html>
~~~

**ليه بيطلع فوق من غير ما يتحرك:** [[z-index]] بيغيّر ترتيب الرسم بس، مش المكان. والـ [[rotate]] و [[translate]] ثابتين. فالكارت بيطلع قدام، والباقيين مكانهم.

- [[rotate]] و [[translate]] خصائص منفصلة، فالقاعدة دي مش بتلغي غيرها.
- [[position: absolute]]: عشان [[z-index]] يشتغل، وعشان الكروت يبقوا فوق بعض.
- [[:focus-visible]]: نفس الحركة بالكيبورد.
- كل الكروت [[z-index: 1]]، فالترتيب بينهم جاي من ترتيب الـ HTML، و hover بيبقى 2. رقمين كفاية، فمفيش سباق أرقام.

**الغلطة الشائعة:** تستخدم [[transform: scale()]] في الـ hover فوق [[transform: rotate()]]. القيمة الجديدة بتشيل القديمة، فالكارت بيتعدل فجأة.

~~~text الناتج
النقطة المتداخلة بين التاني والتالت (642, 189):
من غير hover: الكارت آس
بعد hover على التاني: الكارت ١٠
نفس النقطة والماوس فيها: z-index الكارت التاني = 2
بعد ما الماوس مشي: الكارت آس
rotate الكارت الأول قبل وبعد: -12deg و -12deg
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من MDN (صفحة «Stacking context») لاقي ٣ خصائص بتعمل stacking context ومش مذكورة في الدرس، وجرّب كل واحدة على الهيدر بتاع المثال من غير z-index.`, done: R`عندك ٣ خصائص (مثلًا [[mix-blend-mode]] و [[contain: layout]] و [[perspective]] و [[view-transition-name]]) والرابط، ولكل واحدة ناتج [[elementFromPoint]] في نقطة جوه الهيدر نفسه (عشان القص ميلخبطش النتيجة): لو رجّعت [[MAIN.hero]] يبقى عملت context وحبست القايمة. ولو خاصية مكتوبة في MDN ومطلعتش context عندك (في Chrome 156 جربنا [[container-type: inline-size]] ومعملش) اكتب ده.`, sol: R`~~~live 300 300
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطبقات</title>
<style>
  body { margin: 0; }
  .header { position: relative; height: 60px; background: #bfdbfe; }
  .dropdown { position: absolute; top: 0; left: 0; z-index: 9999; width: 200px; height: 60px; background: #fde68a; }
  .hero { position: relative; z-index: 2; height: 300px; margin-block-start: -60px; background: rgb(187 247 208 / .9); }
</style>
</head>
<body>
<header class="header"><div class="dropdown">قايمة</div></header>
<main class="hero"></main>
</body>
</html>
~~~

**طريقة التجربة:** كل خاصية بتتحط على [[.header]] لوحدها. الهيدر مفيهوش [[z-index]] والقايمة 9999. والهيرو طالع فوق الهيدر بـ margin سالب. والنقطة (50, 30) جوه الهيدر نفسه. لو القايمة حرة، هترجع [[DIV.dropdown]]. لو الخاصية عملت context، القايمة اتحبست، والهيرو هيغطيها، فهترجع [[MAIN.hero]].

و [[isolation: isolate]] و [[opacity]] مش في الجدول لأنهم في الدرس. دي الخصائص الجديدة، من صفحة Stacking context في MDN.

**الغلطة الشائعة:** تعتبر كل حاجة مكتوبة في مرجع هتتصرف زي ما هو قايل. نفس الصفحة بتتحدّث، فجرّب. و [[container-type: inline-size]] زمان كانت بتعمل context، والصف بتاعها تحت بيقول إيه في Chrome 156.

~~~text الناتج
elementFromPoint(50, 30):

(من غير أي خاصية)               DIV.dropdown   
mix-blend-mode: multiply;       MAIN.hero   عملت context
contain: layout;                MAIN.hero   عملت context
perspective: 100px;             MAIN.hero   عملت context
view-transition-name: head;     MAIN.hero   عملت context
will-change: opacity;           MAIN.hero   عملت context
container-type: inline-size;    DIV.dropdown   معملتش context
clip-path: inset(0);            MAIN.hero   عملت context
~~~` },
          ],
          deep: {
            why: "الـ dropdown اللي مستخبي تحت السكشن اللي بعده، والمودال اللي تحت الهيدر، مشاكل كل مشروع. والحل الغلط إنك تزوّد أصفار في الـ z-index، ومش هيشتغل مهما زوّدت، لأن المشكلة في الطبقات مش في الرقم.",
            how: R`الصفحة نفسها stacking context. وأي عنصر بيعمل context جديد لو: position (relative أو absolute) ومعاه z-index مش auto، أو position fixed أو sticky، أو ابن flex أو grid عليه z-index، أو [[opacity]] أقل من 1، أو [[transform]] أو [[filter]] أو [[backdrop-filter]] أو [[clip-path]] أو [[mask]] مش none، أو [[isolation: isolate]]، أو [[will-change]] على حاجة منهم.

جوه أي context، الترتيب من تحت لفوق: خلفية وحدود صاحب الـ context، وبعدين الأولاد اللي z-index بتاعهم سالب، وبعدين العناصر العادية، وبعدين الـ floats، وبعدين الـ inline، وبعدين الـ positioned اللي z-index بتاعهم auto أو 0 بترتيب الـ HTML، وبعدين الموجب بالترتيب.

الـ context بيتعامل كوحدة: الـ z-index بتاع أي حد جواه ملوش معنى برا. عشان كده الحل دايمًا إنك ترفع العنصر صاحب الـ context (الهيدر)، أو تطلّع العنصر برا خالص بـ portal، زي ما Radix و shadcn بيعملوا للمودال والـ dropdown: بيحطوهم في آخر الـ body.

framer-motion بيحط transform على العناصر اللي بيحركها، فبيعمل context جديد. قايمة جوه كارت متحرك ممكن تستخبى فجأة بسبب ده.`,
            when: R`خلي عندك scale صغير ثابت: 10 للـ sticky، و 40 للـ dropdown، و 50 للمودال، و 100 للـ toast. وفي Tailwind [[z-10]] و [[z-50]]. واستخدم portal لأي حاجة لازم تبقى فوق كل حاجة.`,
            mistakes: R`[[z-index: 99999]] بدل ما تفهم الطبقات. z-index على عنصر static (مش بيعمل حاجة، إلا لو ابن flex أو grid). وتنسى إن opacity و transform بيعملوا context، فبعد ما تضيف animation الترتيب يتلخبط.`
          },
          teach: R`## ليه 9999 خسرت قدام 2؟

[[z-index]] رقم بيقول مين فوق مين لما عنصرين يقعوا على نفس المكان. بس الرقم بيتقارن **جوه مجموعة** بس، والمجموعة دي اسمها stacking context. حطينا المثال في Chrome: هيدر ارتفاعه 60، وجواه قايمة حمرا 200 × 150 نازلة من top = 40 (يعني نازلة على الهيرو)، وتحته هيرو ارتفاعه 400. وسألنا المتصفح بـ [[document.elementFromPoint(50, 150)]]: مين العنصر اللي فوق خالص عند النقطة دي؟ النقطة دي جوه القايمة وجوه الهيرو في نفس الوقت.

---

## ١. الـ HTML

~~~text index.html
<header class="header">
  <div class="dropdown">قايمة</div>
</header>
<main class="hero">...</main>
~~~

القايمة **ابن** الهيدر، والهيرو **أخو** الهيدر.

## ٢. [[.header { position: relative; z-index: 1; }]]

[[z-index]] بيشتغل على عنصر عليه position (أو ابن flex أو grid). و [[relative]] مع [[z-index]] رقم = الهيدر عمل stacking context جديد. من دلوقتي الهيدر وكل اللي جواه بيتعاملوا **كطبقة واحدة رقمها 1** قدام أي حد برا.

## ٣. [[.dropdown { position: absolute; z-index: 9999; }]]

الـ 9999 بتتقارن مع إخوات القايمة جوه الهيدر بس. بالنسبة للصفحة القايمة جزء من طبقة الهيدر (1).

## ٤. [[.hero { position: relative; z-index: 2; }]]

الهيرو في نفس مستوى الهيدر (الاتنين أولاد body)، فالمقارنة 2 ضد 1: الهيرو فوق، وبيغطي القايمة.

~~~text الناتج
elementFromPoint(50, 150) → MAIN.hero
~~~

## ٥. [[.card { isolation: isolate; }]]

[[isolation: isolate]] بيعمل stacking context **من غير** z-index ومن غير ما يغيّر أي حاجة في الشكل. فايدته: الـ z-index اللي جوه الكارت ميأثرش على اللي برا.

## ٦. [[.fade-in { opacity: 0.99; transform: translateY(0); }]]

[[opacity]] الشفافية من 0 لـ 1، و [[translateY(0)]] تحريك رأسي بصفر. الاتنين مش بيغيّروا الشكل تقريبًا، بس كل واحد منهم لوحده بيعمل stacking context. ده الفخ.

---

## التجربة: غيّرنا اللي على الهيدر بس

| على [[.header]] | مين فوق عند (50، 150) | ليه |
|---|---|---|
| [[z-index: 1]] (المثال) | MAIN.hero | الهيدر طبقة رقمها 1 والهيرو 2 |
| [[z-index: 3]] | DIV.dropdown | الطبقة كلها بقت أعلى من الهيرو |
| من غير z-index خالص | DIV.dropdown | مفيش طبقة، فالـ 9999 بتتقارن مع الهيرو مباشرة |
| [[opacity: 0.99]] من غير z-index | MAIN.hero | opacity عمل طبقة لوحده |
| [[transform: translateY(0)]] من غير z-index | MAIN.hero | transform عمل طبقة لوحده |
| [[isolation: isolate]] من غير z-index | MAIN.hero | isolation عمل طبقة مقصودة |

- [[z-index: 3]]: الطبقة كلها بقت أعلى من 2، فالقايمة طلعت معاها.
- من غير z-index: مفيش context، فالقايمة بتتقارن بالـ 9999 مع الهيرو مباشرة وتكسب.
- opacity و transform و isolation: كل واحد عمل context (رقمه زي 0)، فالقايمة اتحبست تاني تحت الهيرو.

## الخلاصة

- الـ z-index بيتقارن جوه نفس الـ stacking context بس.
- الأب اللي عليه z-index أو opacity أقل من 1 أو transform أو filter أو isolation بيحبس أولاده جواه.
- القايمة مستخبية؟ متزوّدش أصفار: ارفع الأب صاحب الـ context، أو طلّع القايمة برا بـ portal.`,
          lines: [
            R`الهيدر: هيعمل stacking context لما ناخد عليه [[z-index]] في الـ CSS.`,
            "قايمة بتنزل من الهيدر فوق الهيرو.",
            R`قفلة الهيدر: القايمة **ابن** الهيدر، ودي النقطة اللي هتفرق.`,
            R`الهيرو جاي بعد الهيدر، وهو **أخو** الهيدر مش أخو القايمة.`,
            R`بداية الـ CSS: كل سطر بيحط طبقة لعنصر واحد.`,
            "الهيدر عمل stacking context بـ z-index 1.",
            "9999 بس جوه طبقة الهيدر. بالنسبة للصفحة هو «1» زي أبوه.",
            "الهيرو 2 فبيغطّي الهيدر كله بما فيه القايمة. الحل: ارفع الهيدر نفسه، مش القايمة.",
            R`[[isolation: isolate]]: اعمل stacking context مقصود من غير z-index، عشان الـ z-index اللي جوه الكارت ميهربش برا.`,
            "خد بالك: opacity أقل من 1 و transform بيعملوا stacking context من غير ما تاخد بالك.",
            R`قفلة الـ [[<style>]]، وكده المثال خلص.`
          ],
          sol: R`بالكود زي ما هو: القايمة الحمرا اللي تحت الهيدر مستخبية ورا الهيرو، رغم الـ 9999. الهيدر عنده [[z-index: 1]] فعمل stacking context، وكل اللي جواه محبوس في الطبقة 1 كوحدة واحدة، والهيرو بـ 2 فوقها كلها. الـ 9999 بتتقارن بس مع إخوات القايمة جوه الهيدر.

غيّر الهيدر لـ 3: القايمة ظهرت فوق الهيرو، لأن الطبقة كلها بقت أعلى من 2. امسح الـ z-index من الهيدر خالص: القايمة برضه بتظهر (مفيش context، فالـ 9999 بتتقارن مع الهيرو مباشرة). ضيف [[opacity: 0.99]] من غير z-index: القايمة استخبت تاني، لأن opacity أقل من 1 بتعمل stacking context لوحدها، وكذلك [[transform]] و [[filter]] و [[isolation: isolate]].

الغلط الشائع إنك تزوّد القايمة لـ 99999: مش هيفرق أبدًا. ابحث عن الأب اللي عامل الـ context (في DevTools › Layers أو بإنك تشيل خصائص من الأب واحدة واحدة).`
        },
        {
          cmd: "media queries",
          ref: [
            { t: "MDN: Using media queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using" },
            { t: "MDN: @media", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media" },
            { t: "WHATWG: media attribute", url: "https://html.spec.whatwg.org/multipage/semantics.html#attr-link-media" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          title: "تصميم يبدأ من الموبايل ويكبر",
          desc: R`[[@media (min-width: 48rem) { ... }]] = القواعد دي تشتغل بس لما الشاشة 768 أو أكبر. mobile-first معناها تكتب الـ CSS العادي للموبايل الأول (عمود واحد، وخط أصغر)، وتضيف بـ [[min-width]] للشاشات الأكبر.

ودا نفس اللي Tailwind بيعمله: [[md:grid-cols-3]] = من md وطالع. والكلاس من غير prefix = الموبايل وكل حاجة فوقه.`,
          example: R`.products { display: grid; gap: 1rem; grid-template-columns: 1fr; }
@media (min-width: 40rem) {
  .products { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 64rem) {
  .products { grid-template-columns: repeat(4, 1fr); }
}
@media (hover: hover) {
  .card:hover { transform: translateY(-4px); }
}
@media (prefers-color-scheme: dark) {
  :root { --bg: oklch(0.17 0.03 265); }
}`,
          try: R`افتح DevTools وضع الموبايل (Ctrl+Shift+M) واسحب العرض ببطء، وشوف عدد الأعمدة بيتغير عند 640 و 1024. وبعدين من DevTools › Rendering › Emulate CSS media feature جرّب prefers-color-scheme: dark.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[@media (max-width: 768px) { .x { color: red } }]] وبعدها [[@media (min-width: 768px) { .x { color: blue } }]]. اللون هيبقى إيه على 767 و 768 و 769؟`, done: R`على 767 أحمر، وعلى 768 أزرق (الشرطين اتحققوا، والأخير في الملف كسب)، وعلى 769 أزرق. وعرفت ليه خلط [[max-width]] و [[min-width]] بنفس الرقم بيعمل نقطة فيها القاعدتين.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحد</title>
<style>
  @media (max-width: 768px) { .x { color: red; } }
  @media (min-width: 768px) { .x { color: blue; } }
</style>
</head>
<body>
<p class="x">كلام</p>
</body>
</html>
~~~

**الإجابة:**

| العرض | [[max-width: 768px]] | [[min-width: 768px]] | اللون |
|---|---|---|---|
| 767 | متحقق | لأ | أحمر |
| 768 | متحقق | متحقق | أزرق |
| 769 | لأ | متحقق | أزرق |

**السبب:** [[min-width]] و [[max-width]] بيشملوا الرقم نفسه، فعند 768 الاتنين شغالين، والأخير في الملف بيكسب.

هنا الفرق لون، بس لو قاعدتين بيحطوا [[padding]] و [[display]] مختلفين، عند 768 بالظبط هيتخلطوا، وده باج بيظهر في مقاس واحد بس.

**الحل:** [[(width < 768px)]] و [[(width >= 768px)]]، أو [[max-width: 767px]].

**الغلطة الشائعة:** تختبر على 767 و 769 بس. iPad الكلاسيكي عرضه 768 بالظبط.

~~~text الناتج
767 → rgb(255, 0, 0)
768 → rgb(0, 0, 255)
769 → rgb(0, 0, 255)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** قسم باقات mobile-first: عمود واحد، ومن [[40rem]] عمودين، ومن [[64rem]] ٣. على الموبايل الباقة المميزة تيجي الأول بـ [[order: -1]]، وعلى الديسكتوب ترجع في النص.`, done: R`على 360 المميزة أول كارت، وعلى 768 عمودين، وعلى 1280 ٣ أعمدة والمميزة في النص. والـ CSS مفيهوش ولا [[max-width]]، ومفيش scroll أفقي في التلاتة.`, sol: R`~~~live 370 500
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقات</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 16px; font-family: system-ui; }
  .plans { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); max-width: 1000px; margin-inline: auto; }
  .plan { padding: 20px; border: 1px solid #d4d4d8; border-radius: 12px; }
  .plan--best { order: -1; border-color: #0f766e; border-width: 2px; }

  @media (min-width: 40rem) {
    .plans { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (min-width: 64rem) {
    .plans { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .plan--best { order: 0; }
  }
</style>
</head>
<body>
<main>
<h1>الباقات</h1>
<section class="plans" aria-label="الباقات">
  <article class="plan"><h2>أساسي</h2></article>
  <article class="plan plan--best"><h2>ذهبي</h2></article>
  <article class="plan"><h2>سنوي</h2></article>
</section>
</main>
</body>
</html>
~~~

**mobile-first:** الأساس بدون media query للموبايل، وكل [[min-width]] بتضيف بس. فالموبايل بياخد CSS أقل، والقواعد مش بتلغي بعضها.

- الباقة المميزة في النص في الـ HTML. [[order: -1]] بتقدّمها في الموبايل، و [[order: 0]] بترجّعها على الكبير. الترتيب ده شكل بس.
- 40rem = 640، و 64rem = 1024.

**فخ [[order]]:** ترتيب Tab بيتبع الـ HTML مش الشكل. فعلى الموبايل الباقة الأولى في الشكل هي التانية في Tab. هنا مقبول لأن الاختلاف بسيط، بس متبالغش.

**الغلطة الشائعة:** تكتب [[order: -1]] جوه [[max-width]]. كده رجعت تخلط اتجاهين.

~~~text الناتج
العرض    الأعمدة    الأول بالشكل      المميزة في العمود    scrollWidth
360      1          ذهبي              1                  360
768      2          ذهبي              1                  768
1280     3          أساسي              2                  1280

max-width في الـ CSS: 0
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة الـ media queries بتاعتها صح بس على الموبايل الحقيقي بتظهر بشكل الديسكتوب. شغّلها في DevTools وضع الموبايل (أو Playwright بـ [[isMobile: true]] وعرض 390) واقرا [[innerWidth]].`, done: R`قبل: [[innerWidth]] = 980 وقاعدة [[min-width: 48rem]] متحققة على موبايل 390. بعد ما ضفت [[<meta name="viewport" content="width=device-width, initial-scale=1">]]: [[innerWidth]] = 390 والقاعدة مش متحققة.`, sol: R`الصفحة بعد التصليح:

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الموقع</title>
<style>
  body { font-family: system-ui; }
  .desk { display: none; }
  @media (min-width: 48rem) { .desk { display: block; } }
</style>
</head>
<body>
<main>
<h1>الموقع</h1>
<p class="desk">شكل الكمبيوتر</p>
</main>
</body>
</html>
~~~

والسطر اللي كان ناقص هو السطر اللي في قالب [[#HEAD]] فوق:

~~~html
<meta name="viewport" content="width=device-width, initial-scale=1">
~~~

**ليه الموبايل عمل كده:** من غير السطر ده، المتصفح بيفترض إن الصفحة قديمة ومعمولة لكمبيوتر، فبيرسمها على عرض وهمي 980 ويصغّرها عشان تكفي الشاشة. فالـ [[innerWidth]] 980، وكل الـ media queries بتتحسب عليه.

**ليه بيخدع في DevTools:** لو صغّرت نافذة الكمبيوتر بس، الصفحة بتشتغل صح، فالمشكلة مش هتبان. لازم وضع الموبايل أو جهاز حقيقي.

- [[width=device-width]]: العرض = عرض الجهاز.
- [[initial-scale=1]]: من غير تكبير أو تصغير.

**الغلطة الشائعة:** تزوّد [[user-scalable=no]] معاه. ده بيمنع التكبير، وهي مشكلة accessibility حقيقية.

~~~text الناتج
موبايل عرضه 390 (isMobile: true):

                     innerWidth     min-width: 48rem
من غير viewport      980           true
بالـ viewport        390           false
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ملف CSS قديم فيه الـ breakpoints دي بـ [[max-width]] متوزعة: 1024 و 768 و 600 و 480 و 768 و 320 و 1024 و 600 و 768. اعدّهم واعمل جدول، وبعدين حوّلهم لـ ٣ أو ٤ breakpoints mobile-first بـ [[min-width]].`, done: R`عندك جدول فيه ٥ قيم فريدة وعدد كل واحدة (768 ×٣، و 1024 ×٢، و 600 ×٢، و 480 و 320 ×١)، والملف الجديد فيه ٤ [[min-width]] أو أقل، ولقطات 320 و 768 و 1280 قبل وبعد شبه بعض.`, sol: R`~~~js count.js
const list = [1024, 768, 600, 480, 768, 320, 1024, 600, 768];
const count = {};
for (const w of list) count[w] = (count[w] ?? 0) + 1;
console.table(Object.entries(count).sort((a, b) => b[0] - a[0]));
~~~

قبل، نموذج مختصر من الملف:

~~~css old.css
.g { display: grid; grid-template-columns: repeat(4, 1fr); }
@media (max-width: 1024px) { .g { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 768px) { .g { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .g { grid-template-columns: 1fr; } }
~~~

بعد، mobile-first:

~~~css new.css
.g { display: grid; grid-template-columns: 1fr; }
@media (min-width: 481px) { .g { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 769px) { .g { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1025px) { .g { grid-template-columns: repeat(4, 1fr); } }
~~~

والصفحة:

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>التحويل</title>
<link rel="stylesheet" href="new.css">
</head>
<body>
<main class="g"><h1>أ</h1><p>ب</p><p>ج</p><p>د</p></main>
</body>
</html>
~~~

~~~view 150 250 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>التحويل</title>
<style>
.g { display: grid; grid-template-columns: 1fr; }
@media (min-width: 481px) { .g { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 769px) { .g { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1025px) { .g { grid-template-columns: repeat(4, 1fr); } }
</style>
</head>
<body>
<main class="g"><h1>أ</h1><p>ب</p><p>ج</p><p>د</p></main>
</body>
</html>
~~~

**إزاي بنختصر:** ناخد القيم الأكتر استخدامًا (768 و 1024) ونسيب 480. أما 320 فعرض قليل جدًا، و 600 قريب من 480 و 768، فالقواعد بتاعتهم تتدمج في الأقرب.

**ليه** [[481]] **مش** [[480]]**:** [[max-width: 480px]] بتشمل 480، فأول عرض «فوقها» 481. لو كتبت 480 هيبقى فيه عرض واحد بقاعدة مختلفة عن القديم.

**الغلطة الشائعة:** تستبدل [[max-width]] بـ [[min-width]] بنفس الرقم. عند الحد بالظبط هتتغيّر النتيجة.

~~~text الناتج
القيمة   العدد
1024    ×2
768     ×3
600     ×2
480     ×1
320     ×1
قيم فريدة: 5
عدد min-width في الملف الجديد: 3

مقارنة الأعمدة قبل وبعد:
320    قبل 1  بعد 1  متطابق
480    قبل 1  بعد 1  متطابق
481    قبل 2  بعد 2  متطابق
768    قبل 2  بعد 2  متطابق
769    قبل 3  بعد 3  متطابق
1024   قبل 3  بعد 3  متطابق
1025   قبل 4  بعد 4  متطابق
1280   قبل 4  بعد 4  متطابق
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** ٣ شروط مش للعرض: [[(hover: none)]] أزرار «أضف للسلة» تبان دايمًا على اللمس، و [[(prefers-reduced-motion: reduce)]] يلغي حركة الكروت، و [[print]] يخفي الـ nav والفوتر.`, done: R`من DevTools › Rendering جرّبت [[prefers-reduced-motion]] والحركة وقفت، ومن وضع الموبايل الأزرار باينة من غير hover، و Ctrl+P بيطلّع صفحة من غير nav.`, sol: R`~~~live 290 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المتجر</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .card { position: relative; padding: 16px; border: 1px solid #d4d4d8; transition: transform .3s; }
  .card:hover { transform: translateY(-4px); }
  .add { opacity: 0; transition: opacity .2s; }
  .card:hover .add, .add:focus-visible { opacity: 1; }

  @media (hover: none) {
    .add { opacity: 1; }
  }
  @media (prefers-reduced-motion: reduce) {
    .card, .add { transition: none; }
    .card:hover { transform: none; }
  }
  @media print {
    nav, footer { display: none; }
  }
</style>
</head>
<body>
<nav aria-label="الرئيسية"><a href="#a">الرئيسية</a></nav>
<main>
<h1>المنتجات</h1>
<article class="card"><h2>قهوة</h2><button class="add" type="button">أضف للسلة</button></article>
</main>
<footer>كل الحقوق محفوظة</footer>
</body>
</html>
~~~

**التلات شروط:**

- [[(hover: none)]]: الجهاز مفيهوش ماوس. الزرار اللي بيظهر بالـ hover مش هيظهر خالص على اللمس، فلازم يبان دايمًا.
- [[(prefers-reduced-motion: reduce)]]: المستخدم مختار تقليل الحركة من إعدادات جهازه، غالبًا لأنها بتتعبه.
- [[print]]: القايمة والفوتر مالهمش لازمة على ورق.

والتجربة من DevTools: تاب Rendering فيه «Emulate CSS media feature prefers-reduced-motion».

**الغلطة الشائعة:** تعتبر كل شاشة صغيرة لمس. [[(hover: none)]] بيسأل عن الجهاز فعلًا، والعرض مش دليل: تابلت كبير برضه لمس.

~~~text الناتج
الزرار على ماوس:         opacity = 0
الزرار على لمس (موبايل): opacity = 1
transition عادي:         0.3s
بعد reduced-motion:      0s
hover مع reduced-motion: transform = none
طباعة: nav = none   footer = none
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**refactor:** حوّل الـ media queries بتاعة المثال للشكل الجديد [[(width >= 40rem)]] و [[(40rem <= width < 64rem)]] وشيل أي تداخل.`, done: R`على 639 و 640 و 1023 و 1024 عدد الأعمدة نفسه زي قبل التحويل (1 و 2 و 2 و 4 في [[gridTemplateColumns]])، ومفيش عرض بتتحقق فيه قاعدتين متعارضتين.`, sol: R`~~~live 210 340
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشكل الجديد</title>
<style>
  .products { display: grid; gap: 1rem; grid-template-columns: 1fr; }
  @media (40rem <= width < 64rem) {
    .products { grid-template-columns: repeat(2, 1fr); }
  }
  @media (width >= 64rem) {
    .products { grid-template-columns: repeat(4, 1fr); }
  }
</style>
</head>
<body>
<main><h1>المنتجات</h1><div class="products"><p>١</p><p>٢</p><p>٣</p><p>٤</p></div></main>
</body>
</html>
~~~

**الفرق:**

- [[(width >= 64rem)]] بديل [[(min-width: 64rem)]]، بس [[<]] و [[>]] بيسمحوا بحد مش شامل، وده كان محتاج [[max-width: 63.99rem]] زمان.
- [[(40rem <= width < 64rem)]] نطاق واحد مكتوب في سطر، فمفيش عرض بيتحقق فيه قاعدتين.

**ليه القديم كان فيه تداخل:** من 1024 وفوق، [[min-width: 40rem]] و [[min-width: 64rem]] الاتنين متحققين، والأخير بيكسب بالترتيب. لو حد بدّل ترتيب الملف، النتيجة تتغيّر. مع النطاقات الترتيب مبيفرقش.

**التوافق:** الصيغة دي مدعومة في Chrome 104 و Firefox 63 و Safari 16.4، حسب caniuse.

**الغلطة الشائعة:** تكتب [[(width => 40rem)]]. العلامة [[>=]] بالترتيب ده، والعكس بيخلي الشرط كله غلط.

~~~text الناتج
العرض     قبل    بعد
639     1      1
640     2      2
1023    2      2
1024    4      4

عرض 1024: قبل بيتحقق 2 شرط، وبعد بيتحقق 1 شرط
~~~` },
          ],
          deep: {
            why: "أكتر من نص الزيارات من الموبايل. لو بدأت من الديسكتوب، هتقعد تكتب قواعد تلغي قواعد (float none، و width auto، و display none) لحد ما الموبايل يبان كويس. من الموبايل، الأبسط هو الأساس، والشاشات الكبيرة بتضيف بس.",
            how: R`الـ media query بتتقيّم على الـ viewport (بعد meta viewport). و [[min-width: 40rem]] الـ rem فيها من خط المتصفح الافتراضي، فلو المستخدم كبّر الخط، الـ breakpoint بيتنقل معاه، ودا صح (الشاشة «بقت أضيق» بالنسبة للكلام).

الشكل الجديد [[@media (width >= 48rem)]] نفس المعنى وأوضح، وبيدعم ranges: [[(40rem <= width < 64rem)]]. و Tailwind v4 بيطلّع الشكل ده.

مش كل media queries للعرض: [[hover: hover]] و [[pointer: coarse]] بيفرّقوا الماوس عن اللمس، و [[prefers-color-scheme]] للثيم، و [[prefers-reduced-motion]] للحركة، و [[print]] للطباعة. و Tailwind v4 بيلف [[hover:]] في [[@media (hover: hover)]] لوحده، عشان على الموبايل الـ hover بيعلق بعد اللمس.

الـ breakpoints بتختارها حسب المحتوى مش حسب أجهزة معينة: صغّر الشاشة لحد ما الشكل يبوظ، وهناك حط breakpoint. وافتراضي Tailwind: [[sm]] 40rem، و [[md]] 48rem، و [[lg]] 64rem، و [[xl]] 80rem، و [[2xl]] 96rem.`,
            when: "أي موقع. ابدأ من 375px، وكبّر، وضيف breakpoint لما الشكل يحتاج. ولو المكون نفسه لازم يتغير حسب مكانه مش حسب الشاشة، استخدم container queries (المستوى التالت).",
            mistakes: R`تكتب desktop-first بـ [[max-width]] وبعدين تخلطه مع min-width، فعند 768 بالظبط قاعدتين بيشتغلوا. وفي Tailwind تفتكر [[sm:]] = الموبايل: لأ، sm = من 640 وطالع، والموبايل هو الكلاس من غير prefix. وتنسى meta viewport فالـ media queries مش بتشتغل على الموبايل أصلًا.`
          },
          teach: R`## قواعد بتشتغل بشرط

[[@media (شرط) { ... }]] = القواعد اللي جوه تشتغل بس لما الشرط يتحقق. والشرط ممكن يبقى عرض الشاشة، أو نوع الماوس، أو ثيم الجهاز. فتحنا المثال في Chrome بعروض مختلفة، وقرينا الأعمدة بـ [[getComputedStyle(...).gridTemplateColumns]]، والشروط نفسها بـ [[matchMedia("(شرط)").matches]]، ودي دالة بترجع true لو الشرط متحقق دلوقتي.

---

## ١. الأساس للموبايل (من غير أي شرط)

~~~text style.css
.products { display: grid; gap: 1rem; grid-template-columns: 1fr; }
~~~

عمود واحد. السطر ده بيشتغل على **كل** الشاشات، والشروط اللي تحت بتغطي عليه في الشاشات الأكبر.

## ٢. من 640 وطالع

~~~text style.css
@media (min-width: 40rem) {
  .products { grid-template-columns: repeat(2, 1fr); }
}
~~~

[[min-width: 40rem]] = «العرض 40rem **أو أكتر**». والـ rem جوه الـ media query بيتحسب من خط المتصفح الافتراضي (16)، يعني 640px. والقاعدة اللي جوه ليها نفس الـ specificity بتاعة الأساس وجاية بعده، فبتكسب.

## ٣. من 1024 وطالع

~~~text style.css
@media (min-width: 64rem) {
  .products { grid-template-columns: repeat(4, 1fr); }
}
~~~

64 × 16 = 1024. فوق 1024 الشرطين متحققين، والأخير في الملف بيكسب: ٤ أعمدة.

| العرض | الأعمدة المتقاسة |
|---|---|
| 375 | 375px |
| 639 | 639px |
| 640 | 312px 312px |
| 1023 | 503.5px 503.5px |
| 1024 | 244px 244px 244px 244px |
| 1440 | 348px 348px 348px 348px |

التغيير حصل عند 640 و 1024 بالظبط. و 312 = (640 - 16) ÷ 2، و 244 = (1024 - 3 × 16) ÷ 4.

## ٤. [[@media (hover: hover)]]

~~~text style.css
@media (hover: hover) {
  .card:hover { transform: translateY(-4px); }
}
~~~

[[hover: hover]] = الجهاز عنده حاجة تقدر «تقف» فوق العناصر (ماوس). و [[translateY(-4px)]] = حرّك العنصر 4px لفوق (السالب لفوق).

| الجهاز في التجربة | [[(hover: hover)]] | [[(pointer: coarse)]] | transform بعد الوقوف على الكارت |
|---|---|---|---|
| ديسكتوب بماوس | true | false | matrix(1, 0, 0, 1, 0, -4) |
| موبايل باللمس | false | true | none |

[[matrix(1, 0, 0, 1, 0, -4)]] هي الطريقة اللي المتصفح بيكتب بيها [[translateY(-4px)]]: آخر رقم هو التحريك الرأسي. و [[pointer: coarse]] = مؤشر «تخين» (صباع). على اللمس الكارت متحركش، فمفيش hover يعلق بعد اللمس.

## ٥. [[@media (prefers-color-scheme: dark)]]

~~~text style.css
@media (prefers-color-scheme: dark) {
  :root { --bg: oklch(0.17 0.03 265); }
}
~~~

الشرط متحقق لو نظام التشغيل على الوضع الغامق. فتحنا الصفحة مرة بثيم فاتح ومرة غامق (والـ body فيه [[background: var(--bg, white)]]):

| ثيم الجهاز | [[--bg]] | خلفية الـ body |
|---|---|---|
| light | (مش متعرّف) | rgb(255, 255, 255) |
| dark | oklch(0.17 0.03 265) | oklch(0.17 0.03 265) |

---

## الخلاصة

- mobile-first: الأساس من غير شرط للموبايل، و [[min-width]] بيضيف للأكبر.
- لما كذا شرط يتحققوا، الأخير في الملف بيكسب، فرتّبهم من الصغير للكبير.
- [[40rem]] = 640 و [[64rem]] = 1024 لو خط المتصفح 16.
- [[hover: hover]] للماوس بس، و [[prefers-color-scheme]] لثيم الجهاز.`,
          lines: [
            "الأساس للموبايل: عمود واحد.",
            "من 640px (sm في Tailwind)...",
            R`...المنتجات تبقى عمودين متساويين جنب بعض.`,
            R`قفلة أول media query، والتانية بتكمّل عليها.`,
            R`ومن 1024px وطالع (lg في Tailwind)...`,
            R`...المنتجات تبقى ٤ أعمدة، والقاعدة دي بتكسب لأنها جاية آخر الملف.`,
            R`قفلة التانية، وبعدها شروط مش للعرض خالص.`,
            "بس على أجهزة فيها ماوس بجد (مش شاشات لمس)...",
            "...الكارت يطلع لفوق عند الـ hover.",
            R`قفلة شرط الـ hover، وآخر شرط للثيم.`,
            "لو نظام التشغيل على الوضع الغامق...",
            R`...غيّر متغير الخلفية [[--bg]]، وكل اللي بيستخدمه بيتغيّر معاه.`,
            R`قفلة آخر media query، وكده المثال خلص.`
          ],
          sol: R`وانت بتسحب العرض: من الأصغر لحد 639px عمود واحد (كل كارت بعرض الشاشة). عند 640 بالظبط (يعني [[40rem]] لو خط المتصفح 16px) بيبقوا عمودين. عند 1024 ([[64rem]]) أربعة أعمدة. العرض الحالي بيظهر فوق الشاشة في وضع الموبايل، وشريط الـ media queries (من قايمة الـ ⋮ › Show media queries) بيرسم الـ breakpoints ألوان تدوس عليها.

من Rendering › Emulate CSS media feature prefers-color-scheme اختار [[dark]]: متغيّر [[--bg]] على [[:root]] اتغير؛ لو الـ body بيستخدم [[var(--bg)]] الخلفية هتغمق فورًا من غير ما تغيّر ثيم الجهاز. وتأثير الـ hover على الكروت مش هيشتغل في وضع الموبايل بالـ touch، لأن [[(hover: hover)]] مش متحققة.

لو عدد الأعمدة اتغير عند أرقام تانية، غالبًا خط المتصفح مش 16px (الـ rem في الـ media query بيتحسب من إعداد المتصفح، مش من [[html { font-size }]]). ولو مفيش أي تغيير، اتأكد إن الـ viewport meta موجود.`
        },
        {
          cmd: "مصفوفة مقاسات",
          ref: [
            { t: "MDN: Responsive design", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design" },
            { t: "MDN: Element.scrollWidth", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollWidth" },
            { t: "MDN: FontFaceSet.ready", url: "https://developer.mozilla.org/en-US/docs/Web/API/FontFaceSet/ready" },
            { t: "Playwright: page.setViewportSize()", url: "https://playwright.dev/docs/api/class-page#page-set-viewport-size" },
          ],
          title: "اختبار responsive بجد: كل العروض × العربي والإنجليزي، وقياس الـ scroll الأفقي، ولقطة لكل مقاس",
          desc: R`سحب حافة المتصفح بإيدك بيفوّت حاجات: بتبص على ٣ عروض بلغة واحدة. الطريقة اللي بتمسك المقاسات اللي بتتكسر **فعلًا**: سكربت Playwright بيلف على مصفوفة عروض ([[320]] و [[360]] و [[375]] و [[414]] و [[600]] و [[761]] لحد [[1024]] و [[1100]] و [[1440]] و [[1920]]) × لغتين (عربي RTL وإنجليزي)، ولكل واحدة: [[page.setViewportSize]]، ويقيس [[document.documentElement.scrollWidth]] مقابل [[innerWidth]] (أكبر = فيه scroll أفقي)، ويطلّع العناصر اللي خارجة برا الشاشة بالاسم، ويقيس أهداف اللمس الصغيرة، وياخد لقطة.

والأهم: **بعد كل تصليح شغّل المصفوفة كلها تاني**. في المعمل تصليح اللوجو على التابلت ([[flex: none]]) كسر الموبايل من 320 لـ 414، ومحدش كان هيشوفه لو اختبر التابلت بس. وكمان المصفوفة بتقولك أنهي قاعدة CSS بقت ملهاش لازمة.`,
          example: R`npm i -D playwright-core@1.64.1
node matrix.js
node matrix.js "fix=menu,touch,logo,phone"
# في Console المتصفح على أي صفحة:
document.documentElement.scrollWidth > innerWidth
[...document.querySelectorAll("body *")].filter(e => { const b = e.getBoundingClientRect(); return b.right > innerWidth || b.left < 0; })`,
          lines: [
            R`باكدج Playwright من غير المتصفحات ([[-D]] للتطوير بس). هنستخدم Chrome المتسطب على الجهاز بـ [[channel: "chrome"]] بدل ما ننزّل متصفح.`,
            R`شغّل السكربت اللي في الشرح على الصفحة زي ما هي: ٣٠ سطر (١٥ عرض × لغتين)، و [[OK]] أو [[BROKEN]] لكل واحد، ولقطة في [[shots/]].`,
            R`نفس المصفوفة على الصفحة بالتصليحات (المعمل بيشغّل كل تصليح بكلاس على [[<html>]] عشان نقارن). رقم الخروج [[0]] لو كله تمام، و [[1]] لو فيه مقاس مكسور: ينفع في CI.`,
            R`في Console: [[true]] = الصفحة أعرض من الشاشة، يعني فيه scroll أفقي.`,
            R`مين اللي خارج؟ كل عنصر في الـ body، اطلب مستطيله ([[getBoundingClientRect]])، وسيب اللي حافته اليمين بعد عرض الشاشة أو حافته الشمال قبل صفر (ده اللي بيحصل في RTL).`,
          ],
          try: R`خد صفحة عندك فيها navbar (أو ابني المعمل اللي في الشرح)، وشغّل المصفوفة عليها بالعربي والإنجليزي. اكتب كل مقاس [[BROKEN]] والعنصر اللي خارج. صلّح واحد بس، وشغّل المصفوفة كلها تاني: فيه مقاس كان سليم واتكسر؟`,
          flag: "term",
          teach: R`## العَرَض

الـ navbar «شغّال على الموبايل والديسكتوب»: جربته على 375 و 1440 من DevTools. وبعدين حد فتح الموقع على تابلت بالعربي، وزرار تغيير اللغة و «اشترك» مش ظاهرين خالص، والصفحة بتتسحب يمين وشمال. وحد تاني على موبايل صغير (320) زرار القايمة نصه برا الشاشة.

---

## المعمل

صفحة navbar فيها: لوجو (صورة 40×40 واسم)، و ٦ روابط، وزرار لغة، وزرار «اشترك الآن»، وزرار قايمة (☰) بيظهر على الموبايل. والصفحة بتشتغل بالعربي ([[dir="rtl"]]) وبـ [[?lang=en]] بالإنجليزي. واتشغّلت على ويندوز 11 بـ [[playwright-core]] 1.64.1 و Chrome 156 المتسطب (Node 24.22).

~~~css style.css (قبل)
.nav { display: flex; align-items: center; gap: 24px; padding: 12px 24px; }
.logo { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 20px; }
.links { display: flex; gap: 20px; white-space: nowrap; }
.actions { display: flex; align-items: center; gap: 12px; margin-inline-start: auto; white-space: nowrap; }
.lang { font-size: 14px; }
.cta { padding: 10px 18px; border-radius: 8px; }
.menu-btn { display: none; font-size: 22px; padding: 8px 14px; }
@media (max-width: 760px) {
  .links { display: none; }
  .menu-btn { display: inline-flex; }
}
~~~

والسكربت:

~~~js matrix.js
const { chromium } = require("playwright-core");
const BASE = "http://127.0.0.1:8931/";
const widths = [320, 360, 375, 414, 600, 761, 768, 820, 900, 1000, 1024, 1100, 1280, 1440, 1920];
const extra = process.argv[2] ? "&" + process.argv[2] : "";
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const bad = [];
  for (const lang of ["ar", "en"]) {
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.goto(BASE + "?lang=" + lang + extra);
      const r = await page.evaluate(() => {
        const iw = innerWidth, sw = document.documentElement.scrollWidth;
        const out = [...document.querySelectorAll("body *")]
          .filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > iw + 0.5 || b.left < -0.5); })
          .map(e => e.className || e.tagName.toLowerCase());
        const logo = Math.round(document.querySelector(".logo").getBoundingClientRect().height);
        const small = [...document.querySelectorAll("a, button")]
          .filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.width < 24 || b.height < 24); })
          .map(e => e.className + " " + Math.round(e.getBoundingClientRect().height) + "px");
        return { iw, sw, out: [...new Set(out)], logo, small };
      });
      await page.screenshot({ path: "shots/" + lang + "-" + w + ".png" });
      const ok = r.sw <= r.iw && r.logo <= 40 && !r.small.length;
      if (!ok) bad.push(lang + "-" + w);
      console.log(lang, String(w).padStart(4), "scrollWidth=" + r.sw, "logo=" + r.logo + "px", ok ? "OK" : "BROKEN", r.out.join(","), r.small.length ? "small: " + r.small.join(",") : "");
    }
  }
  console.log(bad.length ? "broken: " + bad.join(" ") : "all sizes OK");
  await browser.close();
  process.exitCode = bad.length ? 1 : 0;
})();
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[widths]] | العروض: موبايلات صغيرة (320 و 360) وشائعة (375 و 414)، وتابلت (761 لحد 1024)، و [[1100]] حدود القايمة، وديسكتوب. ومعاها حدود كل breakpoint (760 و 761) |
| [[channel: "chrome"]] | Chrome المتسطب. من غير [[npx playwright install]] |
| [[setViewportSize]] | غيّر عرض الصفحة. ده اللي الـ media queries بتشوفه |
| [[scrollWidth]] مقابل [[innerWidth]] | الصفحة أعرض من الشاشة = scroll أفقي. وده بيمسك RTL كمان (العنصر بيخرج شمال) |
| [[out]] | أسامي العناصر اللي حافتها برا الشاشة. [[0.5]] سماح للكسور |
| [[logo]] | ارتفاع اللوجو. أكتر من 40 = الاسم اتكسر على سطرين (اللوجو «اتضغط») |
| [[small]] | روابط وزراير أصغر من 24px في أي اتجاه (الحد الأدنى في WCAG 2.2، معيار 2.5.8، من الوثائق) |
| [[process.exitCode]] | [[1]] لو فيه مقاس مكسور، فينفع يتحط في CI |

---

## ١. أول تشغيل: كل حاجة مكسورة، بس بأشكال مختلفة

~~~text node matrix.js (مختصر)
ar  320 scrollWidth=363 logo=60px BROKEN actions,menu-btn small: lang 21px
ar  375 scrollWidth=375 logo=60px BROKEN  small: lang 21px
ar  600 scrollWidth=600 logo=40px BROKEN  small: lang 21px
ar  761 scrollWidth=924 logo=60px BROKEN actions,lang,cta small: lang 21px
ar  900 scrollWidth=924 logo=60px BROKEN actions,cta small: lang 21px
ar 1000 scrollWidth=1000 logo=40px BROKEN  small: lang 21px
en  320 scrollWidth=366 logo=60px BROKEN actions,menu-btn small: lang 21px
en  761 scrollWidth=761 logo=60px BROKEN  small: lang 21px
en  820 scrollWidth=820 logo=40px BROKEN  small: lang 21px
~~~

نقرا المشاكل الأربعة:

| المشكلة | فين | الدليل |
|---|---|---|
| (أ) اللوجو بيتضغط | إنجليزي 761 و 768، والموبايل في الاتنين | [[logo=60px]]: الاسم نزل سطر تاني لأن [[.logo]] بيتصغّر عشان يدّي مكان للروابط |
| (ب) الأزرار برا الشاشة | **عربي** من 761 لحد 900 | [[scrollWidth=924]] والخارج [[lang]] و [[cta]]. الكلام العربي أطول ([[الصفحة الرئيسية]] مقابل [[Home]])، فالروابط ([[nowrap]]) زقّت الأزرار برا |
| (ج) زرار القايمة برا | 320 و 360 في الاتنين | [[scrollWidth=363]] و [[366]]، والخارج [[menu-btn]] |
| (د) هدف لمس صغير | كل المقاسات | [[lang 21px]]: زرار اللغة ارتفاعه 21 بس |

لاحظ إن (ب) **مش موجودة بالإنجليزي** على نفس العرض (en 761 الـ [[scrollWidth=761]] سليم). لو جربت بلغة واحدة، كنت هتفوّتها. ولاحظ إن [[scrollWidth]] بالعربي سليم على 1000 ومكسور على 900 (و 1000 مكتوب عليه [[BROKEN]] بسبب زرار اللغة بس): الكسر في **نطاق** (761 لحد 900 تقريبًا)، مش عند breakpoint واحد.

> في RTL العنصر اللي بيخرج بيخرج **شمال** ([[left]] بالسالب). الشرط [[b.left < -0.5]] هو اللي مسكه. ولو كنت بتدوّر على [[right > innerWidth]] بس، هتقول «سليم».

---

## ٢. التصليح الأول: القايمة من 1100، و 359، واللمس

~~~css
.lang { padding-block: 10px; }
@media (max-width: 1100px) {
  .links { display: none; }
  .menu-btn { display: inline-flex; }
}
@media (max-width: 359px) {
  .nav { gap: 12px; padding-inline: 12px; }
  .actions { gap: 8px; }
  .cta { padding: 8px 12px; font-size: 14px; }
  .menu-btn { padding: 6px 10px; }
}
~~~

- (ب): بدل ما الروابط تستخبى تحت 761، تستخبى تحت 1100 ويظهر ☰. الحد اتاخد من المصفوفة: العربي مكسور لحد 900 وسليم من 1000، و 1100 فيه هامش للكلام الأطول.
- (ج): الشاشات اللي أصغر من 360: مسافات وأحجام أصغر.
- (د): [[padding-block: 10px]] على زرار اللغة يكبّر مساحة اللمس من غير ما يكبّر الكلام.

~~~text node matrix.js "fix=menu,small,touch" (اللي فضل مكسور بس)
ar  320 scrollWidth=320 logo=60px BROKEN
ar  360 scrollWidth=363 logo=60px BROKEN actions,menu-btn
ar  375 scrollWidth=375 logo=60px BROKEN
ar  414 scrollWidth=414 logo=60px BROKEN
en  320 scrollWidth=320 logo=60px BROKEN
en  360 scrollWidth=366 logo=60px BROKEN actions,menu-btn
en  375 scrollWidth=375 logo=60px BROKEN
en  414 scrollWidth=414 logo=60px BROKEN
broken: ar-320 ar-360 ar-375 ar-414 en-320 en-360 en-375 en-414
~~~

التابلت كله سليم، واللمس اتحل في كل المقاسات. بس شوف 320 و 360: قاعدة 359 صلّحت 320 ([[scrollWidth=320]])، و **360 لسه مكسور** ([[363]]) لأن 360 مش أقل من 359. الحد اتحط بالتخمين، والمصفوفة كشفته.

---

## ٣. التصليح التاني: اللوجو [[flex: none]]... وكسر الموبايل

~~~css
.logo { flex: none; }
~~~

[[flex: none]] = [[flex: 0 0 auto]]: متكبرش، ومتصغرش، وعرضك قد محتواك. فالاسم مش هينزل سطر تاني.

~~~text node matrix.js "fix=menu,small,touch,logo" (اللي فضل مكسور بس)
ar  320 scrollWidth=346 logo=40px BROKEN actions,menu-btn
ar  360 scrollWidth=407 logo=40px BROKEN actions,menu-btn
ar  375 scrollWidth=407 logo=40px BROKEN actions,menu-btn
en  320 scrollWidth=360 logo=40px BROKEN actions,menu-btn
en  360 scrollWidth=420 logo=40px BROKEN actions,menu-btn
en  375 scrollWidth=420 logo=40px BROKEN actions,menu-btn
en  414 scrollWidth=420 logo=40px BROKEN actions,menu-btn
~~~

اللوجو بقى 40 في كل حتة، **بس** الموبايل بقى أسوأ: 375 و 414 كانوا من غير scroll أفقي، دلوقتي [[407]] و [[420]]. اللوجو كان بيتصغّر عشان يدّي مكان للأزرار على الموبايل، ولما منعناه، الأزرار اتزقّت برا. ده **بالظبط** اللي سحب الحافة بالإيد مبيمسكوش: صلّحت التابلت وانت بتبص على التابلت.

---

## ٤. التصليح التالت: الموبايل يشيل اسم اللوجو بصريًا

~~~css
@media (max-width: 480px) {
  .logo span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
~~~

ده نمط «sr-only»: الاسم مستخبي من الشاشة بس قارئ الشاشة لسه بيقراه (درس aria)، فاللينك لسه اسمه «متجر أكمي». والصورة 40px كفاية كلوجو على الموبايل.

~~~text node matrix.js "fix=menu,small,touch,logo,phone"
all sizes OK
~~~

ورقم الخروج [[0]].

## ٥. وقاعدة 359؟ المصفوفة بتقول إنها مبقتش لازمة

شلنا قاعدة [[max-width: 359px]] وشغّلنا تاني:

~~~text node matrix.js "fix=menu,touch,logo,phone"
all sizes OK
~~~

لما الاسم اتشال على الموبايل، اتوفّر مكان كفاية لـ 320. فالقاعدة دي بقت كود ميت: امسحها. (في الحالة الأصلية قاعدة [[max-width: 359px]] كانت هي اللي صلّحت 320، لأن ترتيب التصليحات كان مختلف. المصفوفة هي اللي بتقرر، مش الذاكرة.)

---

## اللي المصفوفة دي **مبتقولهوش**

- Chromium مش Safari. وأجهزة آيفون في Playwright بتشتغل على WebKit (محتاج [[npx playwright install webkit]]، مش متسطب هنا). فالـ [[100vh]] في Safari، والفيديو، و [[env(safe-area-inset-top)]] (النوتش) محتاجين جهاز حقيقي أو على الأقل WebKit.
- الخطوط: لو الخط بيتحمّل من النت والسكربت صوّر قبل ما يحمّل، العرض هيختلف. استنى [[document.fonts.ready]] قبل القياس.
- التفاعل: القايمة لما تتفتح، والـ hover، والكيبورد. ده اختبار تاني.
- الشكل: [[scrollWidth]] سليم ميعنيش إن الشكل حلو. عشان كده فيه لقطة لكل مقاس في [[shots/]]: ٣٠ صورة تبص عليهم في دقيقة.

## الخلاصة

| | |
|---|---|
| المصفوفة | عروض الموبايل والتابلت والديسكتوب **وحدود كل breakpoint** × كل لغة |
| scroll أفقي | [[document.documentElement.scrollWidth > innerWidth]] |
| مين خارج | [[getBoundingClientRect()]]: [[right > innerWidth]] **أو** [[left < 0]] (RTL) |
| اللمس | أصغر من 24px = مشكلة (WCAG 2.2، معيار 2.5.8) |
| بعد كل تصليح | المصفوفة **كلها** تاني. تصليح مقاس بيكسر مقاس |
| رقم الخروج | [[0]] أو [[1]]: حطها في CI |

> سحب الحافة بالإيد بيوريك المقاسات اللي انت بتبص عليها. المصفوفة بتوريك المقاسات اللي الزوار عليها.`,
          deep: {
            why: R`أغلب كسر الـ responsive بيحصل في نطاقات مش عند أرقام مشهورة: تابلت بالعربي، أو موبايل صغير، أو حد الـ breakpoint بالظبط. والعربي والإنجليزي بيتكسروا في أماكن مختلفة لأن طول الكلام مختلف. والأخطر: التصليح بيتعمل وانت بتبص على مقاس واحد، فبيكسر مقاس تاني مش قدامك. المصفوفة بتخلّي «سليم» رقم بيتقاس، مش إحساس.`,
            how: R`[[setViewportSize]] بيغيّر عرض الـ viewport اللي الـ media queries بتتقيّم عليه، وبعد [[goto]] الصفحة بتتبني من جديد بالعرض ده. [[scrollWidth]] بتاع [[documentElement]] هو عرض المحتوى كله بما فيه اللي خارج، فلو أكبر من [[innerWidth]] فيه scroll أفقي. وفي RTL الصفحة بتبدأ من اليمين، فالعنصر اللي بيفيض بيروح شمال ([[left]] سالب)، وده بيزوّد [[scrollWidth]] برضه. و [[flex: none]] بيلغي [[flex-shrink]]، فالعنصر مبيتنازلش عن مكانه، فاللي جنبه هو اللي بيتزق. والـ sr-only بيشيل العنصر من حساب العرض ([[position: absolute]]) من غير ما يشيله من الـ accessibility tree.`,
            when: R`قبل أي إطلاق، وبعد أي تعديل في الـ header أو الـ navbar أو أي حاجة [[nowrap]] أو [[flex]]، وبعد إضافة لغة. وكخطوة في CI: السكربت بيخرج [[1]] لو فيه مقاس مكسور، فالـ PR بيقف. ولو الصفحة طويلة، اعمل المصفوفة على أهم ٣ صفحات بس (الرئيسية، والمنتج، والدفع).`,
            mistakes: R`تختبر ٣ عروض بلغة واحدة. تدوّر على [[right > innerWidth]] بس فتفوّت RTL. تحط breakpoint بالتخمين (359) من غير ما تجرّب الرقم اللي بعده (360). تصلّح مقاس ومتعيدش الباقي. تسيب قواعد بقت ميتة بعد تصليح تاني. تفتكر Chromium = Safari. وتشيل اسم اللوجو بـ [[display: none]] فيضيع اسم اللينك عند قارئ الشاشة.`
          },
          sol: R`أول تشغيل على صفحة فيها navbar طويل غالبًا هيطلع [[BROKEN]] في: الموبايلات الصغيرة (عنصر في [[actions]] برا)، والتابلت بالعربي ([[scrollWidth]] أكبر من العرض)، وأي رابط ارتفاعه أقل من 24. على المعمل: [[broken:]] فيها الـ ٣٠ مقاس في أول تشغيل (بسبب زرار اللغة 21px)، و ٨ بعد التصليح الأول (الموبايل)، و ٧ بعد [[flex: none]] على اللوجو، وصفر ([[all sizes OK]]) بعد قاعدة 480.

والإجابة على السؤال: أيوه. تصليح اللوجو على التابلت ([[flex: none]]) خلّى 375 و 414 (اللي كانوا من غير scroll أفقي) يطلّعوا [[scrollWidth=407]] و [[420]]. ده اللي بيحصل لما تصلّح وانت بتبص على مقاس واحد.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة RTL فيها زرار [[position: absolute; left: -40px]]. [[document.documentElement.scrollWidth > innerWidth]] هيرجّع إيه؟ والفلتر اللي بيدوّر على [[b.right > innerWidth]] بس هيلاقي الزرار؟ جرّب في Console.`, done: R`كتبت توقعك للاتنين، وجربت: الفلتر بـ [[right]] بس ملقاش الزرار، والفلتر بـ [[left < 0]] لقاه.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الزرار</title>
<style>
  body { margin: 0; }
  .btn { position: absolute; left: -40px; top: 8px; width: 100px; height: 40px; }
</style>
</head>
<body>
<main><h1>الصفحة</h1><button class="btn">زرار</button></main>
</body>
</html>
~~~

~~~js
document.documentElement.scrollWidth > innerWidth;

const all = [...document.querySelectorAll('body *')];
all.filter((e) => e.getBoundingClientRect().right > innerWidth);
all.filter((e) => e.getBoundingClientRect().left < 0);
~~~

**اللي بيفرق:** في RTL الصفحة بتبدأ من اليمين، والـ scroll الأفقي بيتمد ناحية الشمال. فالعنصر اللي طالع من الشمال بيعمل scroll فعلًا، وعشان كده السطر الأول [[true]]. بس الفلتر بـ [[right]] بيدوّر على اليمين بس، وده مش مكان المشكلة.

وعشان كده فلتر السكربت في الدرس فيه الشرطين: [[b.right > iw + 0.5 || b.left < -0.5]].

**الفرق في LTR:** نفس الزرار طالع من الشمال، بس في LTR مفيش scroll ناحية الشمال خالص، فالجزء ده بيضيع، و [[scrollWidth]] مبيبيّنهوش. وده باج أخبث.

**الغلطة الشائعة:** تنقل سكربت فحص من موقع إنجليزي، وتشغّله على موقع عربي، فيقولك «سليم».

~~~text الناتج
عرض 800:
                          rtl             ltr
scrollWidth > innerWidth  true           false
scrollWidth               840          800
الفلتر بـ right           0 عنصر      0 عنصر
الفلتر بـ left < 0        1 عنصر      1 عنصر
left الزرار               -40          -40
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة navbar بالعربي والإنجليزي (٦ روابط وزرارين ولوجو)، وشغّل عليها [[matrix.js]] من غير تعديل. اكتب جدول: كل مقاس [[BROKEN]] والعنصر الخارج، ومجمّعة في «نطاقات» (من كام لكام).`, done: R`عندك جدول فيه نطاق واحد على الأقل بيختلف بين العربي والإنجليزي، وكل سطر فيه اسم العنصر الخارج من ناتج السكربت.`, sol: R`الصفحة، وبتفتح بـ [[?lang=ar]] أو [[?lang=en]]. وشغّل عليها [[matrix.js]] من الدرس زي ما هو:

~~~live 150 150
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الموقع</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .bar { display: flex; align-items: center; gap: 12px; padding: 8px 16px; }
  .logo { flex: none; height: 32px; font-weight: 800; line-height: 32px; text-decoration: none; }
  .links { display: flex; gap: 12px; }
  .links a { padding: 6px 4px; white-space: nowrap; }
  .actions { display: flex; gap: 8px; margin-inline-start: auto; }
  .cta { padding: 8px 12px; font: inherit; white-space: nowrap; }
</style>
</head>
<body>
<header class="bar">
  <a class="logo" href="#home" data-t="logo"></a>
  <nav class="links" aria-label="الرئيسية">
    <a href="#1" data-t="a"></a><a href="#2" data-t="b"></a><a href="#3" data-t="c"></a>
    <a href="#4" data-t="d"></a><a href="#5" data-t="e"></a><a href="#6" data-t="f"></a>
  </nav>
  <div class="actions">
    <button class="cta" type="button" data-t="g"></button>
    <button class="cta" type="button" data-t="h"></button>
  </div>
</header>
<main><h1 data-t="logo"></h1></main>
<script>
  const T = {
    ar: { logo: 'متجر', a: 'الرئيسية', b: 'المنتجات', c: 'العروض', d: 'الفروع', e: 'المدونة', f: 'تواصل', g: 'ادخل', h: 'سجّل' },
    en: { logo: 'Store', a: 'Home', b: 'Products', c: 'Special offers', d: 'Our branches', e: 'The blog', f: 'Contact us', g: 'Sign in', h: 'Create account' },
  };
  const lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = T[lang][el.dataset.t];
$__lt/script>
</body>
</html>
~~~

**ليه النطاق بيختلف بين اللغتين:** الكلام الإنجليزي هنا أطول، فبيعدّي عرض الشاشة عند مقاس أكبر. عشان كده المصفوفة لازم تجرب اللغتين، مش واحدة.

**إزاي تطلّع النطاقات:** اقرا السطور [[BROKEN]] المتتالية. أول عرض وآخر عرض هم النطاق. والعنصر الخارج آخر السطر، وده اللي هتصلّحه.

**الغلطة الشائعة:** تصلّح عند أول مقاس مكسور بس. النطاق كله لازم يتصلّح، و [[.actions]] هو اللي بيطلع برّه هنا في الحالتين.

~~~text الناتج
آخر سطر من matrix.js:
broken: ar-320 ar-360 ar-375 ar-414 en-320 en-360 en-375 en-414 en-600 en-761 en-768 en-820

النطاقات:
اللغة     من      لحد      العنصر الخارج
ar        320     414      links , a , actions , cta
en        320     820      links , a , actions , cta
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[@media (max-width: 359px) { .menu-btn { padding: 4px } }]] اتكتب عشان زرار القايمة برا الشاشة على «الموبايلات الصغيرة»، والمصفوفة لسه بتقول [[360 BROKEN]]. ليه؟ صلّحه بقيمة متقاسة مش متخمّنة، وأثبت بالمصفوفة.`, done: R`شرحت إن 360 مش أقل من 359، ولقيت أصغر عرض سليم بالمصفوفة، والحد الجديد بيخلّي 320 و 360 و 375 [[OK]] من غير ما يكسر الباقي.`, sol: R`~~~live 150 150
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الموقع</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui; }
  .bar { display: flex; align-items: center; gap: 12px; padding: 8px; }
  .logo { flex: none; width: 120px; height: 32px; line-height: 32px; font-weight: 800; }
  .phone { flex: none; width: 110px; padding-block: 6px; white-space: nowrap; }
  .menu-btn { flex: none; padding: 10px 28px; font: inherit; white-space: nowrap; }
  @media (max-width: 365px) {
    .menu-btn { padding: 10px 4px; }
  }
</style>
</head>
<body>
<header class="bar">
  <a class="logo" href="#home">المتجر</a>
  <a class="phone" href="tel:+200000000000">اتصل بينا</a>
  <button class="menu-btn" type="button">القايمة</button>
</header>
<main><h1>المتجر</h1></main>
</body>
</html>
~~~

**ليه القاعدة ماتطبّقتش:** [[max-width: 359px]] معناها «359 وأقل». والشاشة 360، فمش متحقق. الرقم اتخمّن من اسم «موبايلات صغيرة» مش من قياس.

**الطريقة الصح:** اسأل المصفوفة، مش خيالك. جرّب عروض متتالية حوالين النقطة، ولاقي أصغر عرض سليم، واكتب الحد قبله برقم واحد.

**ليه مش نختار رقم «مريح» زي 400:** هيشتغل، بس هيصغّر الزرار على عروض مش محتاجة. الحد المتقاس بيغيّر اللي لازم بس.

**الغلطة الشائعة:** تعدّل الحد بعد ما تجرب 360 بس. لازم تشغّل المصفوفة كلها، لأن الحد الجديد ممكن يكسر عرض تاني.

~~~text الناتج
قبل (max-width: 359px):
ar  320 scrollWidth=320 logo=32px OK
ar  360 scrollWidth=366 logo=32px BROKEN menu-btn
ar  375 scrollWidth=375 logo=32px OK
ar  414 scrollWidth=414 logo=32px OK

البحث عن الحد، من غير أي media query:
360 → scrollWidth 366 BROKEN
365 → scrollWidth 366 BROKEN
366 → scrollWidth 366 OK
375 → scrollWidth 375 OK
أصغر عرض سليم = 366، فالحد = 365

بعد (max-width: 365px):
ar  320 scrollWidth=320 logo=32px OK
ar  360 scrollWidth=360 logo=32px OK
ar  375 scrollWidth=375 logo=32px OK
ar  414 scrollWidth=414 logo=32px OK
آخر سطر: all sizes OK
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** زوّد على السكربت: لكل مقاس مكسور، احفظ لقطة للعنصر الخارج بس ([[element.screenshot]]) في [[shots/broken/]]، واطبع حجم الصفحة الكلي ([[scrollWidth]]) جنب العرض.`, done: R`بعد التشغيل [[shots/broken/]] فيه صورة لكل مقاس [[BROKEN]] (وفاضي لو [[all sizes OK]])، والناتج فيه العرضين جنب بعض.`, sol: R`~~~js matrix-shots.js
const fs = require("fs");
const { chromium } = require("playwright-core");
const BASE = "http://127.0.0.1:8931/";
const widths = [320, 360, 375, 414, 600, 768, 1024, 1280];

(async () => {
  fs.rmSync("shots/broken", { recursive: true, force: true });
  fs.mkdirSync("shots/broken", { recursive: true });

  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  const bad = [];

  for (const lang of ["ar", "en"]) {
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.goto(BASE + "?lang=" + lang);

      const r = await page.evaluate(() => {
        const iw = innerWidth;
        const sw = document.documentElement.scrollWidth;
        const out = [...document.querySelectorAll("body *")]
          .filter((e) => {
            const b = e.getBoundingClientRect();
            return b.width && (b.right > iw + 0.5 || b.left < -0.5);
          })
          .map((e) => (e.className ? "." + e.className.split(" ")[0] : e.tagName.toLowerCase()));
        return { iw, sw, out: [...new Set(out)] };
      });

      const ok = r.sw <= r.iw;
      if (!ok) {
        bad.push(lang + "-" + w);
        await page.locator(r.out[0]).first().screenshot({
          path: "shots/broken/" + lang + "-" + w + ".png",
        });
      }
      console.log(lang, String(w).padStart(4), "width=" + r.iw, "scrollWidth=" + r.sw, ok ? "OK" : "BROKEN", r.out.join(","));
    }
  }

  console.log(bad.length ? "broken: " + bad.join(" ") : "all sizes OK");
  await browser.close();
  process.exitCode = bad.length ? 1 : 0;
})();
~~~

**اللي اتزوّد على [[matrix.js]]:**

- [[fs.rmSync]] ثم [[fs.mkdirSync]]: الفولدر يبدأ فاضي كل مرة، فالصور اللي فيه بتاعة التشغيلة دي بس.
- [[.map(...)]] بقت بترجّع selector جاهز: [[.actions]] أو اسم العنصر.
- [[page.locator(r.out[0]).first().screenshot()]]: لقطة للعنصر نفسه، مش الصفحة كلها.
- [[.first()]]: عشان لو الـ class مكرر.
- [[r.out[0]]]: أول عنصر طالع، وده غالبًا الأب اللي فيه المشكلة.
- [[process.exitCode]]: الـ CI يفشل لو فيه كسر.

**الغلطة الشائعة:** تستخدم الـ class كـ selector من غير نقطة. [[.actions]] و [[actions]] حاجتين مختلفتين، والتانية هتدوّر على عنصر اسمه actions.

~~~text الناتج
ar  320 width=320 scrollWidth=520 BROKEN .actions
ar  360 width=360 scrollWidth=520 BROKEN .actions
ar  375 width=375 scrollWidth=520 BROKEN .actions
broken: ar-320 ar-360 ar-375 ar-414 en-320 en-360 en-375 en-414

عدد الصور في shots/broken/: 8
عدد سطور BROKEN: 8
ar-320.png , ar-360.png , ar-375.png , ar-414.png ...
بعد تصليح الصفحة: all sizes OK، وعدد الصور = 0
~~~` },
            { lvl: 'تحدي', t: R`**مسألة:** اكتب [[bounds.js]]: بياخد ملف CSS ويطلّع كل [[min-width]] و [[max-width]] بالبكسل، ويطبع لكل واحد العرض اللي عنده والعرض اللي بعده أو قبله (يعني [[max-width: 359px]] = 359 و 360)، ويدمجهم مع المصفوفة الأساسية مترتبين ومن غير تكرار. وبعدين خلي [[matrix.js]] يقرا المصفوفة منه.`, done: R`[[node bounds.js style.css]] على المعمل بيطبع لستة فيها [[359 360]] و [[760 761]] و [[1100 1101]] جنب 320 و 1440، و [[matrix.js]] بيلف عليهم.`, sol: R`~~~js bounds.js
const fs = require("fs");

const BASE = [320, 375, 414, 768, 1024, 1280, 1440];

// كل حد في الملف بيدّي عرضين: آخر عرض قبل التغيير وأول عرض بعده
function widthsFrom(file) {
  const css = fs.readFileSync(file, "utf8");
  const pairs = [];
  for (const [, kind, px] of css.matchAll(/\((min|max)-width:\s*(\d+)px\)/g)) {
    const n = Number(px);
    pairs.push(kind === "max" ? [n, n + 1] : [n - 1, n]);
  }
  const all = [...BASE, ...pairs.flat()];
  return { pairs, widths: [...new Set(all)].sort((a, b) => a - b) };
}

if (require.main === module) {
  const { pairs, widths } = widthsFrom(process.argv[2]);
  for (const [a, b] of pairs) console.log(a, b);
  console.log("matrix:", widths.join(" "));
}

module.exports = { widthsFrom };
~~~

و [[style.css]] المعمل:

~~~css style.css
.menu-btn { padding: 12px; }
@media (max-width: 359px) { .menu-btn { padding: 4px; } }
@media (max-width: 760px) { .links { display: none; } }
@media (max-width: 1100px) { .cta { display: none; } }
@media (min-width: 1440px) { .wrap { max-width: 1200px; } }
~~~

والتغيير في [[matrix.js]]، بدل سطر [[const widths]]:

~~~js
const { widthsFrom } = require("./bounds.js");
const { widths } = widthsFrom("style.css");
~~~

**الفكرة:** الكسر غالبًا عند الحدود بالظبط، فبدل لستة ثابتة بنسأل ملف الـ CSS نفسه. فكل حد جديد بيتختبر من غير ما حد يفتكر.

- [[matchAll]]: كل التطابقات في الملف، مع المجموعتين (النوع والرقم).
- [[max]] بيدّي [[n]] و [[n + 1]]، و [[min]] بيدّي [[n - 1]] و [[n]]. لأن [[max-width: 359px]] آخر عرض متحقق فيه 359، وأول عرض مش متحقق 360.
- [[new Set]]: يشيل المكرر. و [[sort((a, b) => a - b)]] عشان الأرقام تترتب كأرقام، لأن [[sort()]] لوحدها بتحط 1024 قبل 320.
- [[require.main === module]]: الجزء ده يشتغل لما تشغّل الملف مباشرة بس، مش لما [[matrix.js]] يعمله require.

**القيد:** ده بيقرا القيم بالـ px بس. [[40rem]] هتحتاج تحويل، وده الخطوة الجاية لو ملفك بالـ rem.

**الغلطة الشائعة:** تعمل [[.sort()]] من غير دالة مقارنة.

~~~text الناتج
$ node bounds.js style.css
359 360
760 761
1100 1101
1439 1440
matrix: 320 359 360 375 414 760 761 768 1024 1100 1101 1280 1439 1440

matrix.js بعد التعديل لف على 14 عرض، وآخر سطر: all sizes OK
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس الصفحة بخط من Google Fonts. شغّل المصفوفة مرة من غير انتظار الخط، ومرة بعد [[await page.evaluate(() => document.fonts.ready)]]. فيه مقاس نتيجته اختلفت؟ اكتب ليه.`, done: R`عندك نتيجتين، ولو فيه فرق مكتوب المقاس واللي اتغيّر (عرض أو ارتفاع اللوجو)، ولو مفيش مكتوب ليه (الخط كان متخزّن، أو مقاساته قريبة من الافتراضي).`, sol: R`~~~live 140 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر الخط</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@800&display=swap">
<style>
  body { margin: 0; font-family: system-ui; }
  .bar { display: flex; padding: 8px; }
  .logo { font: 800 28px Cairo, system-ui; white-space: nowrap; }
</style>
</head>
<body>
<header class="bar"><a class="logo" href="#home">متجر الخط الجميل</a></header>
<main><h1>الصفحة</h1></main>
</body>
</html>
~~~

والتغيير في السكربت، بعد [[page.goto]]:

~~~js
await page.evaluate(() => document.fonts.ready);
~~~

**ليه بيفرق:** مع [[display=swap]] المتصفح بيعرض الكلام بخط بديل، وبعد ما الخط يتحمّل بيبدّل. فالقياس قبل التبديل بيقيس خط تاني خالص، بعرض وارتفاع مختلفين.

[[document.fonts.ready]] بيرجّع Promise بيخلص لما كل الخطوط المطلوبة تتحمّل. ولازم الصفحة تكون طلبت الخط فعلًا، وده بيحصل أول ما عنصر يستخدمه.

**لو طلعت النتيجتين زي بعض:** الخط ممكن يكون اتخزّن في الـ cache، أو تم تحميله قبل القياس. عشان كده التجربة هنا بتمسح الـ cache وبتأخر الخط صناعيًا.

**الغلطة الشائعة:** تستخدم [[waitForTimeout(1000)]] بدل [[document.fonts.ready]]. رقم عشوائي، بيفشل على نت بطيء، وبيضيّع وقت على نت سريع.

~~~text الناتج
                       font-family المعروض    عرض اللوجو    ارتفاع اللوجو
من غير انتظار          الخط البديل           162.64px       37px
بعد fonts.ready        Cairo                 221.91px       52px

الخط اتحمّل فعلًا: document.fonts.check = true
المقاس اللي نتيجته اختلفت: عرض 360، اللوجو اتغيّر 59.27px في العرض
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`import fs from "node:fs";
fs.writeFileSync("style.css", ".a{}\n@media (max-width: 760px) { .x{} }\n@media (max-width: 1100px) { .y{} }\n@media (max-width: 359px) { .z{} }\n@media (min-width: 48rem) { .w{} }\n");
const base = [320, 375, 414, 768, 1024, 1440];
const css = fs.readFileSync("style.css", "utf8");
const extra = [];
for (const m of css.matchAll(/\((min|max)-width:\s*([\d.]+)(px|rem)\)/g)) {
  const px = m[3] === "rem" ? Number(m[2]) * 16 : Number(m[2]);
  extra.push(...(m[1] === "max" ? [px, px + 1] : [px - 1, px]));
}
const widths = [...new Set([...base, ...extra])].sort((a, b) => a - b);
console.log("widths: " + widths.join(" "));
const rows = [{ w: 360, sw: 363, iw: 360 }, { w: 375, sw: 375, iw: 375 }, { w: 761, sw: 924, iw: 761 }];
console.log("broken: " + rows.filter(r => r.sw > r.iw).map(r => r.w).join(" "));`, expect: [R`widths: 320 359 360 375 414 760 761 767 768 1024 1100 1101 1440`, R`broken: 360 761`] },
          ],
        }
      ]
    }
]);
