// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "Accessibility",
      pre: [
        { to: "css/semantic HTML", why: R`العنصر الصح قبل أي aria` },
        { to: "css/a و button", why: R`الفرق بين اللينك والزرار للكيبورد` },
      ],
      l: 3,
      n: "الموقع لازم يشتغل بالكيبورد وقارئ الشاشة ولمن نظره ضعيف، ومعظم ده ببلاش لو الـ HTML صح",
      projects: [
        { lvl: "صغير",
          dir: "icon-toolbar",
          t: R`زراير أيقونات ليها اسم`,
          site: 1,
          pic: "icon-toolbar",
          what: R`«ورقة» موقع أوريجامي (متخيل)، وصفحة طائر الكركي جاهزة بثيمين. ناقصها شريط الأدوات اللي فوق: ٦ زراير من غير ولا كلمة. رسومات الأيقونات في أول [[index.html]]، وعليك الشريط كله:
• في [[index.html]]: بحث، ومفضّلة، وسلة فيها ٣ منتجات، ومشاركة، والوضع الغامق، و English. كل واحد [[<button>]] حقيقي عليه [[aria-label]]، والأيقونة نفسها [[aria-hidden]].
• المفضّلة زرار بيتشغّل ويتقفل بـ [[aria-pressed]]، والثيم [[role="switch"]] بـ [[aria-checked]]. الاتنين دول شغالين في [[js/toolbar.js]]. البحث والسلة والمشاركة محتاجين صفحات تانية، فهنا اسمهم بس.
• في [[css/toolbar.css]]: كل زرار 44 في 44، و tooltip بيظهر بالماوس وبالكيبورد، وبيختفي بـ Escape.
من درسين [[aria]] و [[focus-visible]].`,
          tree: R`icon-toolbar/ | فولدر الموقع
  index.html | الصفحة ورسومات الأيقونات. جاهزة، وانت بتزوّد فيها الشريط
  css/ | ملفات الشكل، في ملفين | الشريط ليه ملف لوحده، فتاخده على أي موقع من غير ما تاخد الموقع كله
    site.css | ألوان الثيمين وترتيب الصفحة. جاهز ومتلمسهوش
    toolbar.css | شكل الزراير والـ tooltip. انت اللي بتعمله
  js/ | السكربت
    toolbar.js | بيقلب المفضّلة والثيم. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    crane.svg | الكركي الكبير
    step-1.svg | أول طيّة
    step-2.svg | تاني طيّة
    step-3.svg | تالت طيّة
    step-4.svg | رابع طيّة
    boat.svg | المركب
    fox.svg | وش التعلب
    butterfly.svg | الفراشة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه الموقع كله، والشريط بس اللي ناقص. مكانه معلّم بتعليق في [[index.html]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>طائر الكركي | ورقة</title>
  <link rel="stylesheet" href="css/site.css">
  <link rel="stylesheet" href="css/toolbar.css">
  <script src="js/toolbar.js" defer></script>
</head>
<body>
  <!-- الأيقونات مرسومة مرة واحدة هنا. عشان تستخدم واحدة: <use href="#i-search"/> -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.3 11h10.4l2 -8H6.2M9 19.5h.01M17 19.5h.01"/></symbol>
    <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V4M8 7.5L12 3.5L16 7.5M5 12v7.5h14V12"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4A8.5 8.5 0 1 0 20 14.5Z"/></symbol>
    <symbol id="i-lang" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0 -17ZM3.5 12h17M12 3.5c-5 5 -5 12 0 17c5 -5 5 -12 0 -17Z"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="48" height="48"> ورقة</a>
    <!-- الشريط مكانه هنا: ست زراير -->
  </header>

  <main id="main">
    <section class="hero">
      <img class="hero__pic" src="images/crane.svg" alt="طائر كركي مطوي من ورقة حمرا" width="720" height="560">
      <div class="hero__text">
        <p class="level">متوسط، ٢١ طيّة</p>
        <h1>طائر الكركي</h1>
        <p>ورقة مربعة واحدة، من غير مقص ولا لزق. الجناحات بتتحرك لما تشد الديل.</p>
        <dl class="facts">
          <div><dt>المقاس</dt><dd>١٥ × ١٥ سم</dd></div>
          <div><dt>الوقت</dt><dd>٢٥ دقيقة</dd></div>
          <div><dt>الورق</dt><dd>٧٠ جرام</dd></div>
        </dl>
        <p class="price"><b>٤٥ جنيه</b> كيس فيه ٢٠ ورقة ودليل مطبوع</p>
      </div>
    </section>

    <section class="steps" aria-labelledby="steps">
      <h2 id="steps">أول أربع طيّات</h2>
      <ol>
        <li><img src="images/step-1.svg" alt="" width="160" height="160"><p>اطوي القطرين وافتحهم، عشان يبقى عندك خطين تمشي عليهم.</p></li>
        <li><img src="images/step-2.svg" alt="" width="160" height="160"><p>هات ركن على الركن اللي قصاده، والوش الملوّن برّه.</p></li>
        <li><img src="images/step-3.svg" alt="" width="160" height="160"><p>افتح الجيب واضغطه لمعيّن. واقلب واعمل نفس الطيّة.</p></li>
        <li><img src="images/step-4.svg" alt="" width="160" height="160"><p>اسحب الطرفين لفوق: واحد للرقبة، والتاني للديل.</p></li>
      </ol>
    </section>

    <section class="more" aria-labelledby="more">
      <h2 id="more">أشكال أسهل تبدأ بيها</h2>
      <ul>
        <li><img src="images/boat.svg" alt="" width="240" height="180"><h3>مركب</h3><p>سهل، ٨ طيّات</p></li>
        <li><img src="images/fox.svg" alt="" width="240" height="180"><h3>وش تعلب</h3><p>سهل، ٦ طيّات</p></li>
        <li><img src="images/butterfly.svg" alt="" width="240" height="180"><h3>فراشة</h3><p>متوسط، ١٤ طيّة</p></li>
      </ul>
    </section>
  </main>

  <footer class="end"><p>ورقة، أشكال أوريجامي بالعربي. © ٢٠٢٦ (اسم متخيل)</p></footer>
</body>
</html>
~~~

~~~css css/site.css
/* جاهز، ومتلمسهوش: ألوان الموقع في الثيمين وترتيب الصفحة. شريط الأدوات شغلك في toolbar.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ol, ul, dl, dd { margin: 0; }
ol, ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

:root { --paper: #f3efe6; --sheet: #ffffff; --ink: #1f2a37; --soft: #55606e; --red: #b7331f; --on-red: #ffffff; --sky: #bcd9dd; }
:root[data-theme="dark"] { --paper: #141c26; --sheet: #1f2a37; --ink: #f3efe6; --soft: #b6bfca; --red: #f58a70; --on-red: #141c26; --sky: #24424b; }

body { background: var(--paper); color: var(--ink); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.6rem, 1.4rem + 5vw, 5.2rem); font-weight: 900; line-height: 1.1; }
h2 { font-size: clamp(1.6rem, 1.3rem + 1.2vw, 2.3rem); line-height: 1.3; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; max-width: 1200px; margin-inline: auto; padding: 12px clamp(16px, 5vw, 20px); }
.brand { display: flex; align-items: center; gap: 8px; color: inherit; font-size: 28px; font-weight: 900; text-decoration: none; }

/* ركن الورقة المتني: مثلث بلون الصفحة فوق ومثلث أغمق تحته */
.hero { position: relative; display: grid; align-items: center; gap: 24px; max-width: 1200px; margin-inline: auto; padding: clamp(24px, 5vw, 56px); background: linear-gradient(135deg, var(--paper) 40px, #1f2a3733 40px 80px, transparent 80px), var(--sky); }
.hero__pic { width: 100%; }
.level { width: fit-content; padding: 2px 14px; background: var(--ink); color: var(--paper); font-weight: 700; }
.hero h1 { margin-block: 12px; }
.facts { display: flex; flex-wrap: wrap; gap: 12px 32px; margin-block: 24px; }
.facts dt { font-size: 15px; }
.facts dd { font-size: 20px; font-weight: 800; }
.price b { display: block; font-size: 30px; }

.steps, .more { max-width: 1200px; margin-inline: auto; padding: clamp(36px, 6vw, 72px) 20px 0; }
.steps ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 24px; margin-block-start: 24px; counter-reset: s; }
.steps li { counter-increment: s; padding: 20px; background: var(--sheet); }
.steps li::before { content: counter(s, arabic-indic); color: var(--red); font-size: 34px; font-weight: 900; line-height: 1; }
.steps img { width: 150px; margin: 4px auto 16px; padding: 10px; background: #f3efe6; }
.more ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 24px; margin-block-start: 24px; }
.more img { width: 100%; }
.more h3 { margin-block-start: 10px; font-size: 22px; }
.more p { color: var(--soft); }
.end { margin-block-start: 64px; padding: 24px 20px; border-block-start: 2px solid var(--ink); text-align: center; }

@media (min-width: 860px) {
  .hero { grid-template-columns: 5fr 6fr; }
  .hero__pic { order: 1; }
}
~~~

~~~svg images/crane.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 560" width="720" height="560"><circle cx="372" cy="268" r="226" fill="#f6c667"/><path d="M330 344 520 40 500 330Z" fill="#a02a1f"/><path d="M520 40 500 330 588 286Z" fill="#7f1f17"/><path d="M470 330 690 168 432 392Z" fill="#c63a2a"/><path d="M690 168 432 392 470 398Z" fill="#8f241a"/><path d="M214 338 306 26 470 340Z" fill="#ee6b52"/><path d="M306 26 470 340 372 356Z" fill="#d8472f"/><path d="M306 26 214 338 262 344Z" fill="#f58a70"/><path d="M226 350 96 128 300 392Z" fill="#d8472f"/><path d="M96 128 300 392 262 408Z" fill="#a9301f"/><path d="M96 128 22 188 112 178Z" fill="#ee6b52"/><path d="M96 128 112 178 126 178Z" fill="#8f241a"/><path d="M214 338 470 340 362 470Z" fill="#c63a2a"/><path d="M470 340 362 470 344 372Z" fill="#a02a1f"/><path d="M214 338 344 372 362 470Z" fill="#b7331f"/><path d="M150 498H590" stroke="#1f2a37" stroke-opacity=".16" stroke-width="14" stroke-linecap="round"/></svg>
~~~

~~~svg images/step-1.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><path d="M20 20H140V140H20Z" fill="#ee6b52"/><path d="M20 20L140 140M140 20L20 140" fill="none" stroke="#1f2a37" stroke-width="3" stroke-dasharray="7 6"/></svg>
~~~

~~~svg images/step-2.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><path d="M20 20 140 20 20 140Z" fill="#ee6b52"/><path d="M140 20 140 140 20 140Z" fill="#fbd3c8"/><path d="M140 20L20 140" fill="none" stroke="#1f2a37" stroke-width="3" stroke-dasharray="7 6"/><path d="M118 118Q82 116 62 76m-2 16l2 -16l14 8" fill="none" stroke="#1f2a37" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
~~~

~~~svg images/step-3.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><path d="M80 14 134 80 80 146 26 80Z" fill="#ee6b52"/><path d="M80 14 80 146 26 80Z" fill="#d8472f"/><path d="M80 14V146M53 47L80 120L107 47" fill="none" stroke="#1f2a37" stroke-width="3" stroke-dasharray="7 6"/></svg>
~~~

~~~svg images/step-4.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160"><path d="M80 10 104 84 80 150 56 84Z" fill="#d8472f"/><path d="M80 10 80 150 56 84Z" fill="#a9301f"/><path d="M56 84 80 150 34 150Z" fill="#ee6b52"/><path d="M104 84 80 150 126 150Z" fill="#ee6b52"/><path d="M30 132Q24 96 44 78m-15 4l15 -4l2 15" fill="none" stroke="#1f2a37" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
~~~

~~~svg images/boat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" width="240" height="180"><path d="M0 0H240V180H0Z" fill="#bcd9dd"/><path d="M30 104 210 104 170 146 70 146Z" fill="#1f5f7a"/><path d="M30 104 120 104 70 146Z" fill="#2f7f9e"/><path d="M120 34 120 104 62 104Z" fill="#f3efe6"/><path d="M120 34 120 104 178 104Z" fill="#cfd8d6"/><path d="M18 154q17 -10 34 0t34 0t34 0t34 0t34 0t34 0" fill="none" stroke="#1f5f7a" stroke-width="5"/></svg>
~~~

~~~svg images/fox.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" width="240" height="180"><path d="M0 0H240V180H0Z" fill="#f6dfb4"/><path d="M64 40 120 92 176 40 186 96 120 158 54 96Z" fill="#e07b2e"/><path d="M64 40 54 96 120 92Z" fill="#c4601b"/><path d="M176 40 186 96 120 92Z" fill="#c4601b"/><path d="M54 96 120 158 98 100Z" fill="#fff7ea"/><path d="M186 96 120 158 142 100Z" fill="#fff7ea"/><path d="M108 144 132 144 120 158Z" fill="#1f2a37"/><circle cx="98" cy="104" r="5" fill="#1f2a37"/><circle cx="142" cy="104" r="5" fill="#1f2a37"/></svg>
~~~

~~~svg images/butterfly.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" width="240" height="180"><path d="M0 0H240V180H0Z" fill="#cfe3c4"/><path d="M120 90 40 30 34 96Z" fill="#3f8a5b"/><path d="M120 90 200 30 206 96Z" fill="#3f8a5b"/><path d="M120 90 34 96 66 146Z" fill="#2b6b44"/><path d="M120 90 206 96 174 146Z" fill="#2b6b44"/><path d="M120 90 40 30 84 44Z" fill="#6fb286"/><path d="M120 90 200 30 156 44Z" fill="#6fb286"/><path d="M114 58 126 58 124 142 116 142Z" fill="#1f2a37"/></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M6 40 24 6 42 40Z" fill="#d8472f"/><path d="M24 6 42 40 24 30Z" fill="#a9301f"/><path d="M6 40 24 30 42 40Z" fill="#f58a70"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[icon-toolbar.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd icon-toolbar
mkdir js
ni css/toolbar.css, js/toolbar.js
code .
~~~

~~~bash
cd icon-toolbar
mkdir js
touch css/toolbar.css js/toolbar.js
code .
~~~

**٣. ابدأ بالـ HTML من غير أي شكل.** اعمل أول زرار بأيقونته:

~~~html مثال لزرار واحد
<button type="button" class="tool" aria-label="بحث"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg></button>
~~~

الأيقونات الستة أساميهم [[i-search]] و [[i-heart]] و [[i-cart]] و [[i-share]] و [[i-moon]] و [[i-lang]].

**٤. اتأكد من الأسامي قبل الألوان.** [[F12]]، واختار الزرار، وتاب Accessibility. لازم تلاقي [[Name: "بحث"]] و [[Role: button]]. لو Name فاضي، أي شكل هتعمله بعد كده بيتبني على زرار محدش عارف هو إيه.

**٥. بعدها الشكل، وبعده السكربت.** وفي الآخر جرّب الشريط كله والماوس بعيد: Tab و Space و Escape بس.`,
          done: R`DevTools › Accessibility بيدّي لكل زرار دور واسم بالعربي، ما عدا «English». و Space بيقلب [[aria-pressed]] في المفضّلة و [[aria-checked]] في الثيم، والشكل بيتغيّر معاهم. والـ tooltip بيظهر بالـ Tab زي الماوس، و Escape بيخفيه. وعلى 320 الستة في صف واحد عرضه 282، وكل زرار 44 في 44، ومفيش scroll بالعرض. و axe صفر مشاكل في الثيمين.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>طائر الكركي | ورقة</title>
  <link rel="stylesheet" href="css/site.css">
  <link rel="stylesheet" href="css/toolbar.css">
  <script src="js/toolbar.js" defer></script>
</head>
<body>
  <!-- الأيقونات مرسومة مرة واحدة هنا. عشان تستخدم واحدة: <use href="#i-search"/> -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.3 11h10.4l2 -8H6.2M9 19.5h.01M17 19.5h.01"/></symbol>
    <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V4M8 7.5L12 3.5L16 7.5M5 12v7.5h14V12"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4A8.5 8.5 0 1 0 20 14.5Z"/></symbol>
    <symbol id="i-lang" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0 -17ZM3.5 12h17M12 3.5c-5 5 -5 12 0 17c5 -5 5 -12 0 -17Z"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="48" height="48"> ورقة</a>
    <div class="toolbar" id="toolbar" role="group" aria-label="أدوات الصفحة">
      <button type="button" class="tool" aria-label="بحث"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg></button>
      <button type="button" class="tool" aria-label="المفضّلة" aria-pressed="false" id="fav"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg></button>
      <button type="button" class="tool" aria-label="السلة، ٣ منتجات"><svg class="icon" aria-hidden="true"><use href="#i-cart"/></svg><span class="count" aria-hidden="true">٣</span></button>
      <button type="button" class="tool" aria-label="مشاركة"><svg class="icon" aria-hidden="true"><use href="#i-share"/></svg></button>
      <button type="button" class="tool" role="switch" aria-label="الوضع الغامق" aria-checked="false" id="theme"><svg class="icon" aria-hidden="true"><use href="#i-moon"/></svg></button>
      <button type="button" class="tool" aria-label="English" lang="en"><svg class="icon" aria-hidden="true"><use href="#i-lang"/></svg></button>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <img class="hero__pic" src="images/crane.svg" alt="طائر كركي مطوي من ورقة حمرا" width="720" height="560">
      <div class="hero__text">
        <p class="level">متوسط، ٢١ طيّة</p>
        <h1>طائر الكركي</h1>
        <p>ورقة مربعة واحدة، من غير مقص ولا لزق. الجناحات بتتحرك لما تشد الديل.</p>
        <dl class="facts">
          <div><dt>المقاس</dt><dd>١٥ × ١٥ سم</dd></div>
          <div><dt>الوقت</dt><dd>٢٥ دقيقة</dd></div>
          <div><dt>الورق</dt><dd>٧٠ جرام</dd></div>
        </dl>
        <p class="price"><b>٤٥ جنيه</b> كيس فيه ٢٠ ورقة ودليل مطبوع</p>
      </div>
    </section>

    <section class="steps" aria-labelledby="steps">
      <h2 id="steps">أول أربع طيّات</h2>
      <ol>
        <li><img src="images/step-1.svg" alt="" width="160" height="160"><p>اطوي القطرين وافتحهم، عشان يبقى عندك خطين تمشي عليهم.</p></li>
        <li><img src="images/step-2.svg" alt="" width="160" height="160"><p>هات ركن على الركن اللي قصاده، والوش الملوّن برّه.</p></li>
        <li><img src="images/step-3.svg" alt="" width="160" height="160"><p>افتح الجيب واضغطه لمعيّن. واقلب واعمل نفس الطيّة.</p></li>
        <li><img src="images/step-4.svg" alt="" width="160" height="160"><p>اسحب الطرفين لفوق: واحد للرقبة، والتاني للديل.</p></li>
      </ol>
    </section>

    <section class="more" aria-labelledby="more">
      <h2 id="more">أشكال أسهل تبدأ بيها</h2>
      <ul>
        <li><img src="images/boat.svg" alt="" width="240" height="180"><h3>مركب</h3><p>سهل، ٨ طيّات</p></li>
        <li><img src="images/fox.svg" alt="" width="240" height="180"><h3>وش تعلب</h3><p>سهل، ٦ طيّات</p></li>
        <li><img src="images/butterfly.svg" alt="" width="240" height="180"><h3>فراشة</h3><p>متوسط، ١٤ طيّة</p></li>
      </ul>
    </section>
  </main>

  <footer class="end"><p>ورقة، أشكال أوريجامي بالعربي. © ٢٠٢٦ (اسم متخيل)</p></footer>
</body>
</html>
~~~

~~~css css/toolbar.css
.toolbar { display: flex; gap: 2px; padding: 4px; background: var(--sheet); }

.tool {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;                    /* مساحة مريحة للصباع */
  height: 44px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}
.tool:hover { background: color-mix(in srgb, var(--ink) 10%, transparent); }
.tool:focus-visible { outline: 3px solid var(--red); outline-offset: 2px; }

.icon { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

/* الشكل بيتقري من نفس الـ attribute اللي قارئ الشاشة بيقراه */
.tool[aria-pressed="true"], .tool[aria-checked="true"] { background: var(--red); color: var(--on-red); }
.tool[aria-pressed="true"] .icon { fill: currentColor; }

.count { position: absolute; top: 0; inset-inline-end: 0; min-width: 18px; padding-inline: 4px; border-radius: 9px; background: var(--red); color: var(--on-red); font-size: 12px; font-weight: 800; line-height: 18px; }

/* الـ tooltip هو اسم الزرار نفسه: اللي بيتشاف هو اللي بيتقري */
.tool::after {
  content: attr(aria-label);
  position: absolute;
  top: 100%;                      /* لازق في الزرار: الماوس يقدر ينزل عليه من غير ما يختفي */
  left: 50%;
  z-index: 1;
  padding: 2px 10px;
  background: var(--ink);
  color: var(--paper);
  font: 700 15px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif;
  white-space: nowrap;
  transform: translateX(-50%);
  visibility: hidden;
}
.tool:hover::after, .tool:focus-visible::after { visibility: visible; }
.toolbar.is-quiet .tool::after { visibility: hidden; }
~~~

~~~js js/toolbar.js
// كل الزراير <button> حقيقي، فالـ Enter والـ Space بيوصلوا هنا على إنهم click
const bar = document.getElementById('toolbar');
const fav = document.getElementById('fav');
const theme = document.getElementById('theme');

// بيقلب الـ attribute من true لـ false والعكس، وبيرجّع القيمة الجديدة
function flip(button, attribute) {
  const on = button.getAttribute(attribute) !== 'true';
  button.setAttribute(attribute, String(on));
  return on;
}

fav.addEventListener('click', () => flip(fav, 'aria-pressed'));
theme.addEventListener('click', () => {
  document.documentElement.dataset.theme = flip(theme, 'aria-checked') ? 'dark' : 'light';
});

// Escape بيخفي الـ tooltip والماوس أو الـ focus لسه مكانه، وبيرجع يشتغل أول ما تتنقل لزرار تاني
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') bar.classList.add('is-quiet'); });
bar.addEventListener('pointerout', () => bar.classList.remove('is-quiet'));
bar.addEventListener('focusout', () => bar.classList.remove('is-quiet'));
~~~

~~~view 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>طائر الكركي | ورقة</title>
  <link rel="stylesheet" href="css/site.css">
  <link rel="stylesheet" href="css/toolbar.css">
  <script src="js/toolbar.js" defer></script>
</head>
<body>
  <!-- الأيقونات مرسومة مرة واحدة هنا. عشان تستخدم واحدة: <use href="#i-search"/> -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-search" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></symbol>
    <symbol id="i-cart" viewBox="0 0 24 24"><path d="M3 4h2.5l2.3 11h10.4l2 -8H6.2M9 19.5h.01M17 19.5h.01"/></symbol>
    <symbol id="i-share" viewBox="0 0 24 24"><path d="M12 15V4M8 7.5L12 3.5L16 7.5M5 12v7.5h14V12"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4A8.5 8.5 0 1 0 20 14.5Z"/></symbol>
    <symbol id="i-lang" viewBox="0 0 24 24"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0 -17ZM3.5 12h17M12 3.5c-5 5 -5 12 0 17c5 -5 5 -12 0 -17Z"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="48" height="48"> ورقة</a>
    <div class="toolbar" id="toolbar" role="group" aria-label="أدوات الصفحة">
      <button type="button" class="tool" aria-label="بحث"><svg class="icon" aria-hidden="true"><use href="#i-search"/></svg></button>
      <button type="button" class="tool" aria-label="المفضّلة" aria-pressed="false" id="fav"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg></button>
      <button type="button" class="tool" aria-label="السلة، ٣ منتجات"><svg class="icon" aria-hidden="true"><use href="#i-cart"/></svg><span class="count" aria-hidden="true">٣</span></button>
      <button type="button" class="tool" aria-label="مشاركة"><svg class="icon" aria-hidden="true"><use href="#i-share"/></svg></button>
      <button type="button" class="tool" role="switch" aria-label="الوضع الغامق" aria-checked="false" id="theme"><svg class="icon" aria-hidden="true"><use href="#i-moon"/></svg></button>
      <button type="button" class="tool" aria-label="English" lang="en"><svg class="icon" aria-hidden="true"><use href="#i-lang"/></svg></button>
    </div>
  </header>

  <main id="main">
    <section class="hero">
      <img class="hero__pic" src="images/crane.svg" alt="طائر كركي مطوي من ورقة حمرا" width="720" height="560">
      <div class="hero__text">
        <p class="level">متوسط، ٢١ طيّة</p>
        <h1>طائر الكركي</h1>
        <p>ورقة مربعة واحدة، من غير مقص ولا لزق. الجناحات بتتحرك لما تشد الديل.</p>
        <dl class="facts">
          <div><dt>المقاس</dt><dd>١٥ × ١٥ سم</dd></div>
          <div><dt>الوقت</dt><dd>٢٥ دقيقة</dd></div>
          <div><dt>الورق</dt><dd>٧٠ جرام</dd></div>
        </dl>
        <p class="price"><b>٤٥ جنيه</b> كيس فيه ٢٠ ورقة ودليل مطبوع</p>
      </div>
    </section>

    <section class="steps" aria-labelledby="steps">
      <h2 id="steps">أول أربع طيّات</h2>
      <ol>
        <li><img src="images/step-1.svg" alt="" width="160" height="160"><p>اطوي القطرين وافتحهم، عشان يبقى عندك خطين تمشي عليهم.</p></li>
        <li><img src="images/step-2.svg" alt="" width="160" height="160"><p>هات ركن على الركن اللي قصاده، والوش الملوّن برّه.</p></li>
        <li><img src="images/step-3.svg" alt="" width="160" height="160"><p>افتح الجيب واضغطه لمعيّن. واقلب واعمل نفس الطيّة.</p></li>
        <li><img src="images/step-4.svg" alt="" width="160" height="160"><p>اسحب الطرفين لفوق: واحد للرقبة، والتاني للديل.</p></li>
      </ol>
    </section>

    <section class="more" aria-labelledby="more">
      <h2 id="more">أشكال أسهل تبدأ بيها</h2>
      <ul>
        <li><img src="images/boat.svg" alt="" width="240" height="180"><h3>مركب</h3><p>سهل، ٨ طيّات</p></li>
        <li><img src="images/fox.svg" alt="" width="240" height="180"><h3>وش تعلب</h3><p>سهل، ٦ طيّات</p></li>
        <li><img src="images/butterfly.svg" alt="" width="240" height="180"><h3>فراشة</h3><p>متوسط، ١٤ طيّة</p></li>
      </ul>
    </section>
  </main>

  <footer class="end"><p>ورقة، أشكال أوريجامي بالعربي. © ٢٠٢٦ (اسم متخيل)</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** كركي أحمر كبير، وفوقه شريط أبيض فيه ٦ أيقونات. قف على أي واحدة بالماوس أو بالـ Tab واسمها بيطلع تحتها. القلب بيتملي لما تدوس عليه، والقمر بيقلب الصفحة غامق.

**ليه كل حاجة كده:**

- **[[<button>]] مش [[<div>]]:** الـ Tab بيقف عليه، و Enter و Space بيدوسوه، وقارئ الشاشة بيقول «زرار». كل ده من غير سطر JavaScript.
- **[[aria-label]] على الزرار، و [[aria-hidden]] على الأيقونة:** الزرار مفيهوش كلام، فاسمه بييجي من الـ label. والأيقونة رسمة بس، فبتستخبى عن قارئ الشاشة.
- **«السلة، ٣ منتجات»:** العدد جزء من الاسم. والرقم الأحمر نفسه [[aria-hidden]]، وإلا العدد كان هيتقري مرتين.
- **[[lang="en"]] على زرار English:** من غيره قارئ الشاشة العربي بينطق الكلمة بحروف عربي.

**زرار بيتشغّل ويتقفل نوعين:**

- **المفضّلة [[aria-pressed]]:** زرار مضغوط أو لأ.
- **الثيم [[role="switch"]] و [[aria-checked]]:** إعداد شغال أو مقفول، زي مفتاح النور.

الاتنين شكلهم بيتبني من نفس الـ attribute: [[.tool[aria-pressed="true"]]]. فلو نسيت تغيّره في السكربت، الشكل نفسه مش هيتغيّر وهتاخد بالك على طول.

**الـ tooltip هو اسم الزرار:** [[content: attr(aria-label)]] بياخد الكلام من الـ label. مفيش نسختين ممكن يختلفوا. وعشان الـ tooltip ميضايقش حد، بند WCAG 1.4.13 بيطلب تلات حاجات:

- يظهر بالكيبورد زي الماوس: [[:hover]] و [[:focus-visible]].
- الماوس يقدر ينزل عليه من غير ما يختفي: [[top: 100%]] بتلزقه في الزرار، فمفيش فراغ بينهم.
- Escape يخفيه والماوس لسه مكانه: ده شغل الكلاس [[is-quiet]].

**ليه [[role="group"]] ومش [[role="toolbar"]]:** الـ toolbar وعد. اللي بيستخدم قارئ شاشة هيتوقع إن الـ Tab يقف على الشريط مرة واحدة، والأسهم تنقله جواه. إحنا سايبين كل زرار ليه Tab بتاعه، فـ [[group]] بيقول الحقيقة: دول مجموعة اسمها «أدوات الصفحة».

**فخ في الأيقونات:** الـ [[<svg>]] اللي فيه الرسومات عليه [[width="0" height="0"]]. لو كتبت مكانهم [[hidden]] هتلاقي 150px فاضية فوق الصفحة، لأن [[hidden]] شغال على عناصر HTML بس، والـ svg مش منهم.

~~~text شجرة الـ accessibility (Chrome 159، من Playwright)
- group "أدوات الصفحة":
  - button "بحث"
  - button "المفضّلة"
  - button "السلة، ٣ منتجات"
  - button "مشاركة"
  - switch "الوضع الغامق"
  - button "English"
~~~

**اللي حصل بالكيبورد:**

| الحركة | النتيجة |
|---|---|
| Tab لحد «المفضّلة» | الـ tooltip ظاهر |
| Space | [[aria-pressed="true"]]، والقلب اتملى |
| Escape | الـ tooltip اختفى والـ focus مكانه |
| Tab | «السلة، ٣ منتجات»، والـ tooltip بتاعها ظهر |
| Space على «الوضع الغامق» | [[aria-checked="true"]]، والصفحة [[data-theme="dark"]] |

**اللي متجربش هنا:** صوت قارئ الشاشة نفسه. الشجرة اللي فوق هي اللي NVDA و Narrator بيقروا منها، بس اسمعها بنفسك مرة.` },
        { lvl: "صغير",
          dir: "palette-aa",
          t: R`palette بتعدّي AA`,
          site: 1,
          pic: "palette-aa",
          what: R`«كرة صوف» محل خيوط (متخيل) بألوان هادية جدًا، لدرجة إن نص الكلام مش بيتقري. المحل جاهز في [[shop.html]]، وألوانه التمانية في [[css/colors.css]]. اكتب سكربتين Node:
• [[palette.mjs]]: فيه التمن ألوان، وقايمة بكل تركيبة كلام وخلفية مستخدمة فعلًا في المحل. بيحسب نسبة كل واحدة، والساقط بيغمّقه لأقرب درجة بتعدّي من **نفس عيلة اللون**. وبيكتب [[palette.json]] و [[css/colors.css]] الجديد.
• [[report.mjs]]: بيقرا الـ json وبيكتب [[index.html]]: تقرير فيه كارت من المحل قبل وبعد، والألوان، وجدول النسب.
لو عندك موقع بألوانك، حطها مكان دي. من درس [[contrast ratio]].`,
          tree: R`palette-aa/ | فولدر المشروع
  shop.html | المحل نفسه. جاهز، وده اللي ألوانه هتتصلح
  palette.mjs | بيقيس التركيبات ويصلّح الساقط. انت اللي بتكتبه | في الأول لأنه مش جزء من الموقع: أداة بتشغّلها من الترمنال وقت التصميم
  report.mjs | بيعمل صفحة التقرير. انت اللي بتكتبه
  palette.json | الأرقام. بيكتبه palette.mjs، ومتعدّلوش بإيدك
  index.html | التقرير. بيكتبه report.mjs
  css/ | ملفات الشكل، في تلات ملفات
    colors.css | التمن ألوان بس، كل واحد متغيّر. السكربت بيكتبه من جديد | لوحده عشان السكربت يغيّره كله من غير ما يلمس باقي الـ css
    shop.css | شكل المحل. جاهز، وكل ألوانه أسامي من colors.css
    report.css | شكل التقرير. جاهز
  images/ | الرسومات، جاهزة
    basket.svg | سبت الصوف
    rose.svg | الكرة الوردي
    sage.svg | الكرة الخضرا
    shawl.svg | الشال
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه المحل كامل وشكل التقرير. ناقص السكربتين، والصفحة اللي بيعملوها. دي الملفات لو عايز تقراها:

~~~html shop.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كرة صوف | خيوط تريكو وكروشيه</title>
  <link rel="stylesheet" href="css/colors.css">
  <link rel="stylesheet" href="css/shop.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="shop.html"><img src="images/logo.svg" alt="" width="48" height="48"> كرة صوف</a>
    <nav aria-label="الرئيسية"><a href="#yarn">الخيوط</a> <a href="#ask">اسأل عن لون</a> <a href="index.html">تقرير الألوان</a></nav>
  </header>

  <main>
    <section class="hero">
      <div>
        <p class="small-title">خيوط الشتا وصلت</p>
        <h1>ابدأ بأول غرزة</h1>
        <p>صوف وقطن بألوان هادية، ومع كل كرة ورقة فيها غرزتين تبدأ بيهم.</p>
        <a class="button" href="#yarn">شوف الألوان</a>
      </div>
      <img src="images/basket.svg" alt="سبت خوص فيه أربع كور صوف وإبرتين تريكو" width="640" height="480">
    </section>

    <section class="yarn" aria-labelledby="yarn">
      <h2 id="yarn">خيوط الأسبوع</h2>
      <ul>
        <li class="card"><img src="images/rose.svg" alt="" width="320" height="240"><p class="tag tag--in">متاح</p><h3><a href="#ask">صوف وردي</a></h3><p class="note">١٠٠ جرام، إبرة ٥ مللي</p><p class="price">٩٥ جنيه</p></li>
        <li class="card"><img src="images/sage.svg" alt="" width="320" height="240"><p class="tag tag--new">جديد</p><h3><a href="#ask">قطن أخضر</a></h3><p class="note">٥٠ جرام، إبرة ٣ مللي</p><p class="price">٦٠ جنيه</p></li>
        <li class="card"><img src="images/shawl.svg" alt="" width="320" height="240"><p class="tag tag--off">خصم ٢٠٪</p><h3><a href="#ask">طقم شال كامل</a></h3><p class="note">٤ كور ودليل مطبوع</p><p class="price">٣٤٠ جنيه</p></li>
      </ul>
    </section>

    <section class="ask" aria-labelledby="ask">
      <h2 id="ask">بتدوّر على لون معيّن؟</h2>
      <form action="#ask">
        <label for="colour">اكتب اللون اللي في بالك</label>
        <input id="colour" name="colour" type="text">
        <button class="button">اسأل</button>
      </form>
    </section>
  </main>

  <footer class="end"><p>كرة صوف، ٢٢ شارع الورشة. © ٢٠٢٦ (اسم متخيل)</p></footer>
</body>
</html>
~~~

~~~css css/colors.css
:root {
  --cream: #fbf4ec;
  --white: #ffffff;
  --plum: #4a2b3a;
  --rose: #e08c9d;
  --sage: #8fb287;
  --sky: #7faccc;
  --honey: #ecc46e;
  --taupe: #a8999f;
}
~~~

~~~css css/shop.css
/* جاهز، ومتلمسهوش: شكل المحل. كل الألوان جاية من css/colors.css بالاسم */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

body { background: var(--cream); color: var(--plum); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.6rem, 1.4rem + 5vw, 5rem); font-weight: 900; line-height: 1.15; }
h2 { font-size: clamp(1.7rem, 1.4rem + 1.3vw, 2.5rem); line-height: 1.3; }
:focus-visible { outline: 3px solid var(--plum); outline-offset: 3px; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; max-width: 1160px; margin-inline: auto; padding: 14px 20px; }
.brand { display: flex; align-items: center; gap: 10px; color: inherit; font-size: 26px; font-weight: 900; text-decoration: none; }
.top nav { display: flex; flex-wrap: wrap; gap: 4px 22px; }
.top nav a { color: inherit; font-weight: 700; }

.hero { display: grid; align-items: center; gap: 28px; max-width: 1160px; margin-inline: auto; padding: 20px 20px 48px; }
.hero h1 { margin-block: 6px 14px; }
.small-title { color: var(--rose); font-size: 20px; font-weight: 700; }
.button { display: inline-block; padding: 10px 30px; border: 0; border-radius: 26px; background: var(--rose); color: var(--white); font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }
.hero .button { margin-block-start: 22px; }

/* غرز تريكو في سطر، مرسومة بـ gradient */
.yarn { padding: 64px max(20px, (100% - 1120px) / 2) 56px; background: repeating-linear-gradient(60deg, transparent 0 7px, var(--plum) 7px 10px, transparent 10px 14px) 0 0 / 100% 14px no-repeat, var(--white); }
.yarn ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 28px; margin-block-start: 26px; }
.card img { width: 100%; }
.tag { width: fit-content; margin-block: 14px 6px; padding: 0 14px; border-radius: 14px; font-size: 16px; font-weight: 700; }
.tag--in { background: var(--sage); color: var(--white); }
.tag--new { background: var(--sky); color: var(--white); }
.tag--off { background: var(--honey); color: var(--plum); }
.card h3 { font-size: 23px; }
.card h3 a { color: inherit; }
.note { color: var(--taupe); }
.price { font-size: 22px; font-weight: 900; }

.ask { max-width: 1160px; margin-inline: auto; padding: 56px 20px; }
.ask form { display: grid; justify-items: start; gap: 8px; margin-block-start: 16px; }
.ask label { font-weight: 700; }
.ask input { width: min(420px, 100%); height: 48px; padding-inline: 14px; border: 2px solid var(--taupe); border-radius: 0; background: var(--cream); color: inherit; font: inherit; }
.end { padding: 22px 20px; background: var(--plum); color: var(--cream); text-align: center; }

@media (min-width: 860px) { .hero { grid-template-columns: 1fr 1fr; } }
~~~

~~~css css/report.css
/* جاهز، ومتلمسهوش: شكل صفحة التقرير، وكارت المحل الصغير اللي بيتلوّن من المتغيرات */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, p, ul, figure { margin: 0; }
ul { padding: 0; list-style: none; }

body { background: #ffffff; color: #33202a; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
main, .top { max-width: 1160px; margin-inline: auto; padding-inline: 20px; }
.top { padding-block: 32px 24px; }
h1 { font-size: clamp(2rem, 1.4rem + 2.6vw, 3.6rem); font-weight: 900; line-height: 1.2; }
h2 { margin-block: 52px 18px; font-size: 28px; }
a { color: inherit; font-weight: 700; }
:focus-visible { outline: 3px solid #33202a; outline-offset: 3px; }
code { font: 16px Consolas, "Cascadia Mono", monospace; direction: ltr; unicode-bidi: isolate; }

.pair { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); }
.mini figcaption { padding: 4px 20px; background: #33202a; color: #ffffff; font-size: 20px; font-weight: 800; }
.mini + .mini figcaption { background: #1f6b3f; }
.mini__page { display: grid; gap: 14px; padding: 28px clamp(16px, 4vw, 40px); background: var(--cream); color: var(--plum); }
.mini__small { color: var(--rose); font-weight: 700; }
.mini__title { font-size: clamp(2rem, 1.4rem + 2.2vw, 3rem); font-weight: 900; line-height: 1.2; }
.mini__row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.mini__button { padding: 8px 24px; border-radius: 24px; background: var(--rose); color: var(--white); font-weight: 700; }
.mini__tag { padding: 0 14px; border-radius: 14px; font-size: 16px; font-weight: 700; }
.mini__tag--in { background: var(--sage); color: var(--white); }
.mini__tag--new { background: var(--sky); color: var(--white); }
.mini__tag--off { background: var(--honey); color: var(--plum); }
.mini__card { padding: 12px 18px; background: var(--white); color: var(--taupe); }
.mini__field { height: 44px; border: 2px solid var(--taupe); }

.balls { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 26px 20px; }
.balls li { min-height: 76px; padding-inline-start: 132px; position: relative; font-size: 16px; }
.balls b { display: block; font-size: 20px; line-height: 1.4; }
.ball { position: absolute; inset-inline-start: 46px; top: 0; width: 72px; height: 72px; border-radius: 50%; box-shadow: inset 0 0 0 1px #33202a40; }
.ball--after { inset-inline-start: 0; box-shadow: inset 0 0 0 1px #33202a40, 0 0 0 4px #ffffff; }

.scroll { overflow-x: auto; margin-block-end: 64px; }
table { width: 100%; min-width: 760px; border-collapse: collapse; }
th, td { padding: 12px 10px; border-block-end: 1px solid #d9cfd4; text-align: start; white-space: nowrap; }
thead th { border-block-end: 3px solid #33202a; }
.sample { display: inline-block; min-width: 84px; padding: 4px 14px; border: 1px solid #d9cfd4; font-weight: 700; text-align: center; }
.pass { color: #1f6b3f; }
.fail { color: #a3162e; }
~~~

~~~svg images/basket.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480" width="640" height="480"><path d="M96 206Q320 150 544 206" fill="none" stroke="#7a4a3a" stroke-width="0"/><g transform="translate(200 168)"><circle r="92" fill="#e8a0ae"/><g fill="none" stroke-width="5.1" stroke-linecap="round"><g stroke="#c97989"><path d="M-87 -15Q9 -107 82 11"/><path d="M-81 -30Q9 -72 80 24"/><path d="M-71 -44Q9 -38 77 37"/><path d="M-59 -55Q9 -7 73 48"/></g><g stroke="#f7cfd6"><path d="M-69 17Q3 108 69 47"/><path d="M-58 31Q5 94 69 39"/><path d="M-46 46Q7 80 69 31"/></g></g></g><g transform="translate(438 176)"><circle r="86" fill="#94bcd8"/><g fill="none" stroke-width="4.8" stroke-linecap="round"><g stroke="#6d9abb"><path d="M-81 -14Q9 -100 77 11"/><path d="M-75 -28Q9 -68 75 22"/><path d="M-66 -41Q9 -35 72 34"/><path d="M-55 -51Q9 -6 68 45"/></g><g stroke="#c6deee"><path d="M-65 16Q3 101 65 44"/><path d="M-54 29Q5 88 65 37"/><path d="M-43 43Q7 75 65 29"/></g></g></g><g transform="translate(322 120)"><circle r="98" fill="#e6b95f"/><g fill="none" stroke-width="5.4" stroke-linecap="round"><g stroke="#c79738"><path d="M-92 -16Q10 -114 88 12"/><path d="M-86 -32Q10 -77 85 26"/><path d="M-75 -47Q10 -40 82 39"/><path d="M-63 -58Q10 -7 77 51"/></g><g stroke="#f6dda2"><path d="M-74 18Q3 115 74 50"/><path d="M-61 33Q5 100 74 42"/><path d="M-49 49Q8 85 74 33"/></g></g></g><g transform="translate(320 232)"><circle r="84" fill="#a3c09c"/><g fill="none" stroke-width="4.7" stroke-linecap="round"><g stroke="#7fa277"><path d="M-79 -13Q8 -97 75 10"/><path d="M-74 -27Q8 -66 73 22"/><path d="M-65 -40Q8 -35 70 33"/><path d="M-54 -50Q8 -6 66 44"/></g><g stroke="#cfe0ca"><path d="M-63 16Q3 98 63 43"/><path d="M-53 29Q5 86 63 36"/><path d="M-42 42Q7 73 63 29"/></g></g></g><g stroke="#7a4a3a" stroke-width="13" stroke-linecap="round"><path d="M414 214L560 34M452 206L520 22"/></g><circle cx="562" cy="32" r="13" fill="#4a2b3a"/><circle cx="521" cy="20" r="13" fill="#4a2b3a"/><path d="M86 238H554L512 436Q320 462 128 436Z" fill="#c98f63"/><g fill="none" stroke="#a56d45" stroke-width="7"><path d="M94 274q18.8 22 37.7 0q18.8 -22 37.7 0q18.8 22 37.7 0q18.8 -22 37.7 0q18.8 22 37.7 0q18.8 -22 37.7 0q18.8 22 37.7 0q18.8 -22 37.7 0q18.8 22 37.7 0q18.8 -22 37.7 0q18.8 22 37.7 0q18.8 -22 37.7 0"/><path d="M104 316q17.9 22 36.0 0q17.9 -22 36.0 0q17.9 22 36.0 0q17.9 -22 36.0 0q17.9 22 36.0 0q17.9 -22 36.0 0q17.9 22 36.0 0q17.9 -22 36.0 0q17.9 22 36.0 0q17.9 -22 36.0 0q17.9 22 36.0 0q17.9 -22 36.0 0"/><path d="M114 358q17.1 22 34.3 0q17.1 -22 34.3 0q17.1 22 34.3 0q17.1 -22 34.3 0q17.1 22 34.3 0q17.1 -22 34.3 0q17.1 22 34.3 0q17.1 -22 34.3 0q17.1 22 34.3 0q17.1 -22 34.3 0q17.1 22 34.3 0q17.1 -22 34.3 0"/><path d="M124 400q16.3 22 32.6 0q16.3 -22 32.6 0q16.3 22 32.6 0q16.3 -22 32.6 0q16.3 22 32.6 0q16.3 -22 32.6 0q16.3 22 32.6 0q16.3 -22 32.6 0q16.3 22 32.6 0q16.3 -22 32.6 0q16.3 22 32.6 0q16.3 -22 32.6 0"/></g><path d="M72 222H568V256H72Z" fill="#a56d45"/><path d="M72 222H568V232H72Z" fill="#dba67c"/></svg>
~~~

~~~svg images/rose.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240"><path d="M0 0H320V240H0Z" fill="#fbeaec"/><path d="M196 196q70 26 124 -10" fill="none" stroke="#e8a0ae" stroke-width="7"/><g transform="translate(152 118)"><circle r="88" fill="#e8a0ae"/><g fill="none" stroke-width="4.9" stroke-linecap="round"><g stroke="#c97989"><path d="M-83 -14Q9 -102 79 11"/><path d="M-77 -29Q9 -69 77 23"/><path d="M-68 -42Q9 -36 73 35"/><path d="M-56 -52Q9 -6 69 46"/></g><g stroke="#f7cfd6"><path d="M-66 16Q3 103 66 45"/><path d="M-55 30Q5 90 66 38"/><path d="M-44 44Q7 77 66 30"/></g></g></g></svg>
~~~

~~~svg images/sage.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240"><path d="M0 0H320V240H0Z" fill="#eaf2e6"/><path d="M196 196q70 26 124 -10" fill="none" stroke="#a3c09c" stroke-width="7"/><g transform="translate(152 118)"><circle r="88" fill="#a3c09c"/><g fill="none" stroke-width="4.9" stroke-linecap="round"><g stroke="#7fa277"><path d="M-83 -14Q9 -102 79 11"/><path d="M-77 -29Q9 -69 77 23"/><path d="M-68 -42Q9 -36 73 35"/><path d="M-56 -52Q9 -6 69 46"/></g><g stroke="#cfe0ca"><path d="M-66 16Q3 103 66 45"/><path d="M-55 30Q5 90 66 38"/><path d="M-44 44Q7 77 66 30"/></g></g></g></svg>
~~~

~~~svg images/shawl.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240"><path d="M0 0H320V240H0Z" fill="#efe3ee"/><path d="M36 48H284L160 210Z" fill="#8c6a9a"/><g fill="none" stroke="#c9b0d3" stroke-width="5"><path d="M60 70l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 0"/><path d="M85 98l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 0"/><path d="M110 126l10 12l10 -12l10 12l10 -12l10 12l10 -12l10 0"/><path d="M135 154l10 12l10 -12l10 12l10 -12l10 0"/></g><g stroke="#8c6a9a" stroke-width="4"><path d="M48 64l-10 20M272 64l10 20"/><path d="M61 80l-10 20M259 80l10 20"/><path d="M73 97l-10 20M247 97l10 20"/><path d="M86 113l-10 20M234 113l10 20"/><path d="M98 129l-10 20M222 129l10 20"/><path d="M110 145l-10 20M210 145l10 20"/><path d="M123 161l-10 20M197 161l10 20"/><path d="M135 178l-10 20M185 178l10 20"/><path d="M148 194l-10 20M172 194l10 20"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><g transform="translate(24 24)"><circle r="20" fill="#4a2b3a"/><g fill="none" stroke-width="1.1" stroke-linecap="round"><g stroke="#8a5f75"><path d="M-19 -3Q2 -23 18 2"/><path d="M-18 -7Q2 -16 17 5"/><path d="M-15 -10Q2 -8 17 8"/><path d="M-13 -12Q2 -1 16 10"/></g><g stroke="#c9a5b7"><path d="M-15 4Q1 23 15 10"/><path d="M-13 7Q1 20 15 9"/><path d="M-10 10Q2 17 15 7"/></g></g></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[palette-aa.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd palette-aa
ni palette.mjs, report.mjs
code .
~~~

~~~bash
cd palette-aa
touch palette.mjs report.mjs
code .
~~~

**٣. افتح [[shop.html]] وحاول تقراه من بعيد.** «١٠٠ جرام، إبرة ٥ مللي» وكلام الزرار الوردي هيضيعوا منك. دول اللي هتلاقيهم ساقطين.

**٤. اكتب قايمة التركيبات من [[css/shop.css]].** عدّي على كل قاعدة فيها [[color]] واسأل: إيه الخلفية اللي وراها؟ هيطلعلك ٧ تركيبات كلام، وتركيبة ثامنة لحد خانة الكتابة.

**٥. ابدأ بحساب النسبة بس، واطبعها.** قبل ما تصلّح أي حاجة قارن رقم بأداة DevTools: اختار الزرار، ودوس على مربع اللون في Styles، وهتلاقي Contrast ratio مكتوبة.`,
          done: R`كل تركيبة كلام 4.5:1 أو أكتر، وحد الخانة 3:1 أو أكتر، والتقرير فيه النسبة قبل وبعد لكل تركيبة. و [[shop.html]] اتغيّر لوحده من غير ما تفتحه، ولسه باين إنه نفس المحل: الوردي وردي، والأخضر أخضر. ولو شغّلت [[palette.mjs]] مرتين، النتيجة هي هي.`,
          sol: R`~~~js palette.mjs
// node palette.mjs: بيقيس كل تركيبة ألوان مستخدمة في المحل، وبيصلّح الساقط بتغيير الإضاءة بس (OKLCH)،
// وبيكتب palette.json للتقرير و css/colors.css للموقع
import fs from 'node:fs';

const colors = {
  cream: '#fbf4ec',
  white: '#ffffff',
  plum: '#4a2b3a',
  rose: '#e08c9d',
  sage: '#8fb287',
  sky: '#7faccc',
  honey: '#ecc46e',
  taupe: '#a8999f',
};

// [الكلام، الخلفية، مستخدمة فين، المطلوب، اللون اللي مسموح يتغيّر]
const pairs = [
  ['plum', 'cream', 'الكلام على الصفحة', 4.5, null],
  ['rose', 'cream', 'العنوان الصغير', 4.5, 'rose'],
  ['white', 'rose', 'كلام الزرار', 4.5, 'rose'],
  ['white', 'sage', 'شارة «متاح»', 4.5, 'sage'],
  ['white', 'sky', 'شارة «جديد»', 4.5, 'sky'],
  ['plum', 'honey', 'شارة «خصم»', 4.5, null],
  ['taupe', 'white', 'الكلام الهادي على الكارت', 4.5, 'taupe'],
  ['taupe', 'cream', 'حد خانة الكتابة', 3, 'taupe'],
];

// ---------- التباين: معادلة WCAG ----------
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toScreen = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function luminance(hex) {
  const [r, g, b] = channels(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// ---------- من hex لـ OKLCH والعكس (أرقام Björn Ottosson) ----------
function toOklch(hex) {
  const [r, g, b] = channels(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [lightness, Math.hypot(A, B), Math.atan2(B, A)];
}

function toHex([lightness, chroma, hue]) {
  const A = chroma * Math.cos(hue);
  const B = chroma * Math.sin(hue);
  const l = (lightness + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (lightness - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (lightness - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return '#' + rgb.map((c) => Math.round(Math.min(1, Math.max(0, toScreen(c))) * 255).toString(16).padStart(2, '0')).join('');
}

// ---------- التصليح: غمّق اللون خطوة 0.005 في الإضاءة لحد ما النسبة تعدّي ----------
function darken(hex, other, target) {
  const [lightness, chroma, hue] = toOklch(hex);
  for (let steps = 0; steps <= 200; steps++) {
    const candidate = toHex([Math.max(0, lightness - steps * 0.005), chroma, hue]);
    if (ratio(candidate, other) >= target) return { hex: candidate, steps };
  }
  throw new Error('مفيش درجة بتعدّي: ' + hex);
}

const fixed = { ...colors };
const most = {};                       // لكل لون: أكبر عدد خطوات احتاجه
for (const [text, back, use, target, change] of pairs) {
  const before = ratio(colors[text], colors[back]);
  const name = $__bt$__{text} على $__{back} ($__{use})$__bt;
  if (before >= target) { console.log($__btتمام   $__{before.toFixed(2)}  $__{name}$__bt); continue; }
  if (!change) throw new Error('ساقطة ومفيش لون مسموح يتغيّر: ' + name);
  const fix = darken(colors[change], colors[change === text ? back : text], target);
  console.log($__btاتصلح  $__{before.toFixed(2)}  $__{name}: $__{change} بقى $__{fix.hex} بعد $__{fix.steps} خطوة$__bt);
  // نفس اللون ممكن يتصلح في تركيبتين: خد الأغمق
  if (fix.steps > (most[change] ?? 0)) { most[change] = fix.steps; fixed[change] = fix.hex; }
}

// ---------- قيس كل التركيبات تاني بالألوان النهائية ----------
const rows = pairs.map(([text, back, use, target]) => ({
  text, back, use, target,
  before: +ratio(colors[text], colors[back]).toFixed(2),
  after: +ratio(fixed[text], fixed[back]).toFixed(2),
}));
const failed = rows.filter((row) => row.after < row.target);
console.log($__bt\nبعد التصليح: $__{rows.length - failed.length} من $__{rows.length} بيعدّوا، وأقل نسبة كلام $__{Math.min(...rows.filter((r) => r.target === 4.5).map((r) => r.after))}$__bt);

fs.writeFileSync('palette.json', JSON.stringify({ colors, fixed, rows }, null, 2) + '\n');
fs.writeFileSync('css/colors.css', ':root {\n' + Object.entries(fixed).map(([k, v]) => $__bt  --$__{k}: $__{v};$__bt).join('\n') + '\n}\n');
if (failed.length) process.exitCode = 1;
~~~

~~~js report.mjs
// node report.mjs: بيقرا palette.json وبيكتب index.html
import fs from 'node:fs';
const { colors, fixed, rows } = JSON.parse(fs.readFileSync('palette.json', 'utf8'));

const vars = (set) => Object.entries(set).map(([k, v]) => $__bt--$__{k}: $__{v}$__bt).join('; ');
const mark = (value, target) => $__bt<b class="$__{value >= target ? 'pass' : 'fail'}">$__{value.toFixed(2)} $__{value >= target ? '✓' : '✗'}</b>$__bt;

// كارت صغير من المحل، بيتلوّن من المتغيرات اللي على العنصر
const mini = (title, set) => $__bt
      <figure class="mini" style="$__{vars(set)}">
        <figcaption>$__{title}</figcaption>
        <div class="mini__page" aria-hidden="true">
          <p class="mini__small">خيوط الشتا وصلت</p>
          <p class="mini__title">ابدأ بأول غرزة</p>
          <p class="mini__row"><span class="mini__button">شوف الألوان</span> <span class="mini__tag mini__tag--in">متاح</span> <span class="mini__tag mini__tag--new">جديد</span> <span class="mini__tag mini__tag--off">خصم</span></p>
          <p class="mini__card">١٠٠ جرام، إبرة ٥ مللي</p>
          <p class="mini__field"></p>
        </div>
      </figure>$__bt;

const swatch = (name) => $__bt
        <li><span class="ball" style="background: $__{colors[name]}"></span><span class="ball ball--after" style="background: $__{fixed[name]}"></span><b>$__{name}</b> <code>$__{colors[name]}</code> $__{fixed[name] === colors[name] ? 'زي ما هو' : $__btبقى <code>$__{fixed[name]}</code>$__bt}</li>$__bt;

const row = ({ text, back, use, target, before, after }) => $__bt
          <tr>
            <th scope="row">$__{use}</th>
            <td><code>$__{text}</code> على <code>$__{back}</code></td>
            <td>$__{target}</td>
            <td><span class="sample" style="color: $__{colors[text]}; background: $__{colors[back]}">$__{target === 3 ? '▢' : 'غرزة'}</span> $__{mark(before, target)}</td>
            <td><span class="sample" style="color: $__{fixed[text]}; background: $__{fixed[back]}">$__{target === 3 ? '▢' : 'غرزة'}</span> $__{mark(after, target)}</td>
          </tr>$__bt;

const bad = (key) => rows.filter((r) => r[key] < r.target).length.toLocaleString('ar-EG');

fs.writeFileSync('index.html', $__bt<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تقرير الألوان | كرة صوف</title>
  <link rel="stylesheet" href="css/report.css">
</head>
<body>
  <header class="top">
    <h1>ألوان كرة صوف: مين بيتقري؟</h1>
    <p>كل تركيبة ألوان في <a href="shop.html">المحل</a> اتقاست. الساقط قبل التصليح: $__{bad('before')} من $__{rows.length.toLocaleString('ar-EG')}، وبعده: $__{bad('after')}.</p>
  </header>
  <main>
    <section class="pair" aria-label="المحل قبل وبعد">$__{mini('قبل', colors)}$__{mini('بعد', fixed)}
    </section>
    <section aria-labelledby="balls">
      <h2 id="balls">التمن ألوان</h2>
      <ul class="balls">$__{Object.keys(colors).map(swatch).join('')}
      </ul>
    </section>
    <section aria-labelledby="table">
      <h2 id="table">كل تركيبة ونسبتها</h2>
      <div class="scroll" tabindex="0" role="region" aria-label="جدول التباين">
        <table>
          <thead><tr><th scope="col">فين في المحل</th><th scope="col">التركيبة</th><th scope="col">المطلوب</th><th scope="col">قبل</th><th scope="col">بعد</th></tr></thead>
          <tbody>$__{rows.map(row).join('')}
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>
$__bt);
console.log('index.html:', rows.length, 'تركيبات');
~~~

~~~bash الترمنال
node palette.mjs
node report.mjs
~~~

السكربت الأول كتب الملف ده مكان القديم:

~~~css css/colors.css
:root {
  --cream: #fbf4ec;
  --white: #ffffff;
  --plum: #4a2b3a;
  --rose: #a65869;
  --sage: #5e7f57;
  --sky: #507b99;
  --honey: #ecc46e;
  --taupe: #807278;
}
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تقرير الألوان | كرة صوف</title>
  <link rel="stylesheet" href="css/report.css">
</head>
<body>
  <header class="top">
    <h1>ألوان كرة صوف: مين بيتقري؟</h1>
    <p>كل تركيبة ألوان في <a href="shop.html">المحل</a> اتقاست. الساقط قبل التصليح: ٦ من ٨، وبعده: ٠.</p>
  </header>
  <main>
    <section class="pair" aria-label="المحل قبل وبعد">
      <figure class="mini" style="--cream: #fbf4ec; --white: #ffffff; --plum: #4a2b3a; --rose: #e08c9d; --sage: #8fb287; --sky: #7faccc; --honey: #ecc46e; --taupe: #a8999f">
        <figcaption>قبل</figcaption>
        <div class="mini__page" aria-hidden="true">
          <p class="mini__small">خيوط الشتا وصلت</p>
          <p class="mini__title">ابدأ بأول غرزة</p>
          <p class="mini__row"><span class="mini__button">شوف الألوان</span> <span class="mini__tag mini__tag--in">متاح</span> <span class="mini__tag mini__tag--new">جديد</span> <span class="mini__tag mini__tag--off">خصم</span></p>
          <p class="mini__card">١٠٠ جرام، إبرة ٥ مللي</p>
          <p class="mini__field"></p>
        </div>
      </figure>
      <figure class="mini" style="--cream: #fbf4ec; --white: #ffffff; --plum: #4a2b3a; --rose: #a65869; --sage: #5e7f57; --sky: #507b99; --honey: #ecc46e; --taupe: #807278">
        <figcaption>بعد</figcaption>
        <div class="mini__page" aria-hidden="true">
          <p class="mini__small">خيوط الشتا وصلت</p>
          <p class="mini__title">ابدأ بأول غرزة</p>
          <p class="mini__row"><span class="mini__button">شوف الألوان</span> <span class="mini__tag mini__tag--in">متاح</span> <span class="mini__tag mini__tag--new">جديد</span> <span class="mini__tag mini__tag--off">خصم</span></p>
          <p class="mini__card">١٠٠ جرام، إبرة ٥ مللي</p>
          <p class="mini__field"></p>
        </div>
      </figure>
    </section>
    <section aria-labelledby="balls">
      <h2 id="balls">التمن ألوان</h2>
      <ul class="balls">
        <li><span class="ball" style="background: #fbf4ec"></span><span class="ball ball--after" style="background: #fbf4ec"></span><b>cream</b> <code>#fbf4ec</code> زي ما هو</li>
        <li><span class="ball" style="background: #ffffff"></span><span class="ball ball--after" style="background: #ffffff"></span><b>white</b> <code>#ffffff</code> زي ما هو</li>
        <li><span class="ball" style="background: #4a2b3a"></span><span class="ball ball--after" style="background: #4a2b3a"></span><b>plum</b> <code>#4a2b3a</code> زي ما هو</li>
        <li><span class="ball" style="background: #e08c9d"></span><span class="ball ball--after" style="background: #a65869"></span><b>rose</b> <code>#e08c9d</code> بقى <code>#a65869</code></li>
        <li><span class="ball" style="background: #8fb287"></span><span class="ball ball--after" style="background: #5e7f57"></span><b>sage</b> <code>#8fb287</code> بقى <code>#5e7f57</code></li>
        <li><span class="ball" style="background: #7faccc"></span><span class="ball ball--after" style="background: #507b99"></span><b>sky</b> <code>#7faccc</code> بقى <code>#507b99</code></li>
        <li><span class="ball" style="background: #ecc46e"></span><span class="ball ball--after" style="background: #ecc46e"></span><b>honey</b> <code>#ecc46e</code> زي ما هو</li>
        <li><span class="ball" style="background: #a8999f"></span><span class="ball ball--after" style="background: #807278"></span><b>taupe</b> <code>#a8999f</code> بقى <code>#807278</code></li>
      </ul>
    </section>
    <section aria-labelledby="table">
      <h2 id="table">كل تركيبة ونسبتها</h2>
      <div class="scroll" tabindex="0" role="region" aria-label="جدول التباين">
        <table>
          <thead><tr><th scope="col">فين في المحل</th><th scope="col">التركيبة</th><th scope="col">المطلوب</th><th scope="col">قبل</th><th scope="col">بعد</th></tr></thead>
          <tbody>
          <tr>
            <th scope="row">الكلام على الصفحة</th>
            <td><code>plum</code> على <code>cream</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #4a2b3a; background: #fbf4ec">غرزة</span> <b class="pass">11.34 ✓</b></td>
            <td><span class="sample" style="color: #4a2b3a; background: #fbf4ec">غرزة</span> <b class="pass">11.34 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">العنوان الصغير</th>
            <td><code>rose</code> على <code>cream</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #e08c9d; background: #fbf4ec">غرزة</span> <b class="fail">2.29 ✗</b></td>
            <td><span class="sample" style="color: #a65869; background: #fbf4ec">غرزة</span> <b class="pass">4.56 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">كلام الزرار</th>
            <td><code>white</code> على <code>rose</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #ffffff; background: #e08c9d">غرزة</span> <b class="fail">2.50 ✗</b></td>
            <td><span class="sample" style="color: #ffffff; background: #a65869">غرزة</span> <b class="pass">4.97 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">شارة «متاح»</th>
            <td><code>white</code> على <code>sage</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #ffffff; background: #8fb287">غرزة</span> <b class="fail">2.36 ✗</b></td>
            <td><span class="sample" style="color: #ffffff; background: #5e7f57">غرزة</span> <b class="pass">4.52 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">شارة «جديد»</th>
            <td><code>white</code> على <code>sky</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #ffffff; background: #7faccc">غرزة</span> <b class="fail">2.42 ✗</b></td>
            <td><span class="sample" style="color: #ffffff; background: #507b99">غرزة</span> <b class="pass">4.53 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">شارة «خصم»</th>
            <td><code>plum</code> على <code>honey</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #4a2b3a; background: #ecc46e">غرزة</span> <b class="pass">7.47 ✓</b></td>
            <td><span class="sample" style="color: #4a2b3a; background: #ecc46e">غرزة</span> <b class="pass">7.47 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">الكلام الهادي على الكارت</th>
            <td><code>taupe</code> على <code>white</code></td>
            <td>4.5</td>
            <td><span class="sample" style="color: #a8999f; background: #ffffff">غرزة</span> <b class="fail">2.72 ✗</b></td>
            <td><span class="sample" style="color: #807278; background: #ffffff">غرزة</span> <b class="pass">4.57 ✓</b></td>
          </tr>
          <tr>
            <th scope="row">حد خانة الكتابة</th>
            <td><code>taupe</code> على <code>cream</code></td>
            <td>3</td>
            <td><span class="sample" style="color: #a8999f; background: #fbf4ec">▢</span> <b class="fail">2.49 ✗</b></td>
            <td><span class="sample" style="color: #807278; background: #fbf4ec">▢</span> <b class="pass">4.19 ✓</b></td>
          </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</body>
</html>
~~~

والمحل نفسه بعد الألوان الجديدة:

~~~view 760 640 shop.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كرة صوف | خيوط تريكو وكروشيه</title>
  <link rel="stylesheet" href="css/colors.css">
  <link rel="stylesheet" href="css/shop.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="shop.html"><img src="images/logo.svg" alt="" width="48" height="48"> كرة صوف</a>
    <nav aria-label="الرئيسية"><a href="#yarn">الخيوط</a> <a href="#ask">اسأل عن لون</a> <a href="index.html">تقرير الألوان</a></nav>
  </header>

  <main>
    <section class="hero">
      <div>
        <p class="small-title">خيوط الشتا وصلت</p>
        <h1>ابدأ بأول غرزة</h1>
        <p>صوف وقطن بألوان هادية، ومع كل كرة ورقة فيها غرزتين تبدأ بيهم.</p>
        <a class="button" href="#yarn">شوف الألوان</a>
      </div>
      <img src="images/basket.svg" alt="سبت خوص فيه أربع كور صوف وإبرتين تريكو" width="640" height="480">
    </section>

    <section class="yarn" aria-labelledby="yarn">
      <h2 id="yarn">خيوط الأسبوع</h2>
      <ul>
        <li class="card"><img src="images/rose.svg" alt="" width="320" height="240"><p class="tag tag--in">متاح</p><h3><a href="#ask">صوف وردي</a></h3><p class="note">١٠٠ جرام، إبرة ٥ مللي</p><p class="price">٩٥ جنيه</p></li>
        <li class="card"><img src="images/sage.svg" alt="" width="320" height="240"><p class="tag tag--new">جديد</p><h3><a href="#ask">قطن أخضر</a></h3><p class="note">٥٠ جرام، إبرة ٣ مللي</p><p class="price">٦٠ جنيه</p></li>
        <li class="card"><img src="images/shawl.svg" alt="" width="320" height="240"><p class="tag tag--off">خصم ٢٠٪</p><h3><a href="#ask">طقم شال كامل</a></h3><p class="note">٤ كور ودليل مطبوع</p><p class="price">٣٤٠ جنيه</p></li>
      </ul>
    </section>

    <section class="ask" aria-labelledby="ask">
      <h2 id="ask">بتدوّر على لون معيّن؟</h2>
      <form action="#ask">
        <label for="colour">اكتب اللون اللي في بالك</label>
        <input id="colour" name="colour" type="text">
        <button class="button">اسأل</button>
      </form>
    </section>
  </main>

  <footer class="end"><p>كرة صوف، ٢٢ شارع الورشة. © ٢٠٢٦ (اسم متخيل)</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** نفس الكارت مرتين. على اليمين «قبل»: زرار وردي كلامه الأبيض بيضيع. وعلى الشمال «بعد»: نفس الوردي بس أغمق، والكلام واضح. وتحتهم كورتين لكل لون، وبعدهم الجدول.

**المطلوب كام:** الكلام العادي 4.5:1 (بند 1.4.3)، وحد الخانة 3:1 (بند 1.4.11). قبل التصليح ٦ من ٨ ساقطين، وأسوأهم العنوان الصغير الوردي: 2.29.

**«من نفس العيلة» يعني إيه في الكود:** اللون الـ hex مبيقولش هو فاتح قد إيه. OKLCH بيقسمه لتلات أرقام: الإضاءة، وقوة اللون، والدرجة. [[darken]] بتنزّل **الإضاءة بس** بخطوة 0.005 لحد ما النسبة تعدّي، والرقمين التانيين مكانهم. عشان كده الوردي فضل وردي.

**فخ: لون واحد في تركيبتين.** [[rose]] كلام على الكريمي، وخلفية تحت كلام الزرار. الأولى احتاجت ٣٥ خطوة والتانية ٣١. لو كل تركيبة كتبت لونها، آخر واحدة هتكسب وممكن الأولى تفضل ساقطة. السكربت بيحتفظ بالأغمق في [[most]]، وبعدها **بيقيس التمانية من الأول** بالألوان النهائية. والعمود «بعد» في التقرير من القياس التاني ده.

**ليه الأخضر والأزرق والوردي طلعوا كلهم غامقين كده:** لأن الكلام فوقهم أبيض. فيه حل تاني تصميمي: سيب اللون فاتح وخلّي الكلام [[plum]]، زي شارة «خصم» (7.47 من غير أي تعديل). السكربت بيصلّح اللون، والاختيار بين الحلّين قرارك.

**متعتمدش على axe في التباين العربي.** على المحل قبل التصليح فيه ٨ كلمات ساقطة، و axe بلّغ عن ٢ بس (الزرارين). بيفتكر الكلام العربي المتشبك خط أيقونات فمبيقيسوش. الشرح كامل في وحدة «اختبار الـ accessibility».

~~~text node palette.mjs
تمام   11.34  plum على cream (الكلام على الصفحة)
اتصلح  2.29  rose على cream (العنوان الصغير): rose بقى #a65869 بعد 35 خطوة
اتصلح  2.50  white على rose (كلام الزرار): rose بقى #ac5d6f بعد 31 خطوة
اتصلح  2.36  white على sage (شارة «متاح»): sage بقى #5e7f57 بعد 33 خطوة
اتصلح  2.42  white على sky (شارة «جديد»): sky بقى #507b99 بعد 32 خطوة
تمام   7.47  plum على honey (شارة «خصم»)
اتصلح  2.72  taupe على white (الكلام الهادي على الكارت): taupe بقى #807278 بعد 26 خطوة
اتصلح  2.49  taupe على cream (حد خانة الكتابة): taupe بقى #998a90 بعد 10 خطوة

بعد التصليح: 8 من 8 بيعدّوا، وأقل نسبة كلام 4.52
~~~

**تفصيلة في الأرقام:** النسبة بتتقرّب عند الطباعة بس. المقارنة بـ 4.5 بتحصل على الرقم الكامل، عشان 4.496 متعدّيش على إنها 4.50.` },
        { lvl: "متوسط",
          dir: "alerts-lib",
          t: R`مكتبة alerts و badges`,
          site: 1,
          pic: "alerts-lib",
          what: R`«عدّادي» تطبيق (متخيل) لعدّاد كهربا بالكارت. الشاشة جاهزة بثيمين، ومعاها [[kit.html]]: صفحة بتعرض كل التنبيهات، وكلها دلوقتي من غير لون. عليك المكتبة، وتشغيلها في التطبيق:
• [[css/alerts.css]]: أربع حالات (نجاح، وتحذير، وخطر، ومعلومة) في شكلين: [[alert--soft]] خلفية هادية وكلام غامق من نفس اللون، و [[alert--solid]] مليان. وفي الثيمين. ونفس الكلاسات بتلوّن [[.badge]].
• [[index.html]]: تنبيه «رصيدك ٣٨ جنيه» ومعلومة الصيانة فوق، ومنطقتين فاضيين تحت الكروت: [[role="status"]] للنجاح، و [[role="alert"]] للغلط.
• [[js/alerts.js]]: كارت البنك بيزوّد الرصيد ١٠٠ وبيكتب رسالة نجاح ويخفي تنبيه الرصيد القليل. والكارت القديم بيكتب رسالة غلط. والـ focus مبيتحركش.
بيجمع دروس الوحدة التلاتة.`,
          tree: R`alerts-lib/ | فولدر التطبيق
  index.html | شاشة العدّاد. جاهزة، وانت بتزوّد التنبيهات ومنطقتين الرسايل
  kit.html | كل التنبيهات والشارات في صفحة واحدة. جاهزة | صفحة للفريق مش للمستخدم: بتفتحها لما تغيّر لون، وتشوف الـ ١٦ شكل مع بعض
  css/ | ملفات الشكل، في ملفين
    app.css | شكل التطبيق في الثيمين. جاهز ومتلمسهوش
    alerts.css | مكتبة التنبيهات. انت اللي بتعمله | لوحده عشان الصفحتين يستخدموه، وأي تطبيق تاني كمان
  js/ | السكربتات، في ملفين
    theme.js | زرار الثيم في الصفحتين. جاهز
    alerts.js | الشحن والرسايل. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    plate.svg | مسامير لوحة العدّاد
    logo.svg | اللوجو`,
          ready: R`الصفحتين وشكل التطبيق جاهزين. افتح [[kit.html]] الأول: هو اللي هيوريك ألوانك وانت بتكتبها. وانسخ منه شكل التنبيه لما تحتاجه في [[index.html]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدّادي | رصيد الكهربا</title>
  <link rel="stylesheet" href="css/app.css">
  <link rel="stylesheet" href="css/alerts.css">
  <script src="js/theme.js" defer></script>
  <script src="js/alerts.js" defer></script>
</head>
<body>
  <!-- أربع أيقونات، ولكل حالة شكل مختلف: دايرة، ومثلث، ومثمّن، ومربع -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-ok" viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 0 0 0 -19ZM7.5 12.5L10.5 15.5L16.5 9"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3L22 20.5H2ZM12 9.5V14M12 17.2h.01"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8ZM9 9L15 15M15 9L9 15"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><path d="M4 3.5H20V20.5H4ZM12 11V16.5M12 7.5h.01"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40"> عدّادي</a>
    <nav aria-label="الرئيسية"><a href="index.html" aria-current="page">العدّاد</a> <a href="kit.html">مكتبة التنبيهات</a></nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main>
    <!-- ١. تنبيه الرصيد القليل ومعلومة الصيانة مكانهم هنا، ثابتين في الصفحة -->

    <div class="board">
      <section class="meter" aria-labelledby="h-meter">
        <h1 id="h-meter">رصيد الكهربا</h1>
        <p class="lcd"><b id="balance">٣٨</b> جنيه</p>
        <p class="meter__info">شقة ٧، عدّاد كارت. آخر شحن يوم ١٢ ديسمبر.</p>
        <span class="lamp" aria-hidden="true"></span>
      </section>

      <section class="charge" aria-labelledby="h-charge">
        <h2 id="h-charge">اشحن</h2>
        <p>اختار كارت، والشحن بـ ١٠٠ جنيه.</p>
        <div class="cards">
          <button type="button" id="good" class="card"><b>كارت البنك</b> <span>بينتهي ٠٩/٢٨</span></button>
          <button type="button" id="bad" class="card"><b>الكارت القديم</b> <span>انتهى ٠١/٢٦</span></button>
        </div>
        <!-- ٢. رسالة نجاح الشحن ورسالة فشله هيظهروا هنا -->
      </section>
    </div>

    <section class="week" aria-labelledby="h-week">
      <h2 id="h-week">استهلاك الأسبوع</h2>
      <ol>
        <li style="--k: 14"><span>السبت</span> <b>١٤ كيلو وات ساعة</b></li>
        <li style="--k: 11"><span>الأحد</span> <b>١١ كيلو وات ساعة</b></li>
        <li style="--k: 12"><span>الاتنين</span> <b>١٢ كيلو وات ساعة</b></li>
        <li style="--k: 19"><span>التلات</span> <b>١٩ كيلو وات ساعة</b></li>
        <li style="--k: 13"><span>الأربع</span> <b>١٣ كيلو وات ساعة</b></li>
        <li style="--k: 16"><span>الخميس</span> <b>١٦ كيلو وات ساعة</b></li>
        <li style="--k: 21"><span>الجمعة</span> <b>٢١ كيلو وات ساعة</b></li>
      </ol>
    </section>
  </main>

  <footer class="end"><p>عدّادي، تطبيق متخيل لعدّادات الكارت. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~html kit.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مكتبة التنبيهات | عدّادي</title>
  <link rel="stylesheet" href="css/app.css">
  <link rel="stylesheet" href="css/alerts.css">
  <script src="js/theme.js" defer></script>
</head>
<body>
  <!-- أربع أيقونات، ولكل حالة شكل مختلف: دايرة، ومثلث، ومثمّن، ومربع -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-ok" viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 0 0 0 -19ZM7.5 12.5L10.5 15.5L16.5 9"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3L22 20.5H2ZM12 9.5V14M12 17.2h.01"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8ZM9 9L15 15M15 9L9 15"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><path d="M4 3.5H20V20.5H4ZM12 11V16.5M12 7.5h.01"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40"> عدّادي</a>
    <nav aria-label="الرئيسية"><a href="index.html">العدّاد</a> <a href="kit.html" aria-current="page">مكتبة التنبيهات</a></nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main class="kit">
    <h1>مكتبة التنبيهات</h1>
    <p class="lead">أربع حالات في شكلين. الشكل الفاتح للي بيفضل على الصفحة، والمليان للي لازم يتشاف حالًا.</p>

    <section aria-labelledby="h-soft">
      <h2 id="h-soft">فاتح <code>alert--soft</code></h2>
      <div class="set">
        <p class="alert alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> <span><b>تمام:</b> اتشحن ١٠٠ جنيه. رصيدك دلوقتي ١٣٨ جنيه.</span></p>
        <p class="alert alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
        <p class="alert alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> <span><b>غلط:</b> الكارت منتهي، والمبلغ متخصمش.</span></p>
        <p class="alert alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
      </div>
      <p class="badges"><span class="badge alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span> <span class="badge alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span> <span class="badge alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span> <span class="badge alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></p>
    </section>

    <section aria-labelledby="h-solid">
      <h2 id="h-solid">مليان <code>alert--solid</code></h2>
      <div class="set">
        <p class="alert alert--success alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> <span><b>تمام:</b> اتشحن ١٠٠ جنيه. رصيدك دلوقتي ١٣٨ جنيه.</span></p>
        <p class="alert alert--warning alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
        <p class="alert alert--danger alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> <span><b>غلط:</b> الكارت منتهي، والمبلغ متخصمش.</span></p>
        <p class="alert alert--info alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
      </div>
      <p class="badges"><span class="badge alert--success alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span> <span class="badge alert--warning alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span> <span class="badge alert--danger alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span> <span class="badge alert--info alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></p>
    </section>

    <section aria-labelledby="h-when">
      <h2 id="h-when">أستخدم أنهي؟</h2>
      <dl>
        <div><dt><span class="badge alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span></dt><dd>الحاجة اللي طلبتها اتعملت.</dd></div>
        <div><dt><span class="badge alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span></dt><dd>لسه مفيش مشكلة، بس هتحصل لو سيبتها.</dd></div>
        <div><dt><span class="badge alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span></dt><dd>الحاجة وقفت، ومحتاجة منك تصرّف.</dd></div>
        <div><dt><span class="badge alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></dt><dd>حاجة تعرفها، ومش مطلوب منك حاجة.</dd></div>
      </dl>
    </section>
  </main>

  <footer class="end"><p>عدّادي، تطبيق متخيل لعدّادات الكارت. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~css css/app.css
/* جاهز، ومتلمسهوش: شكل التطبيق في الثيمين. ألوان التنبيهات كلها شغلك في alerts.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, p, ol, dl, dd { margin: 0; }
ol { padding: 0; list-style: none; }

:root { --wall: #dfe3e6; --panel: #ffffff; --ink: #1c2026; --soft: #505a66; --case: #23272e; --amber: #ffb020; --bar: #5a6675; --edge: #7b8693; }
:root[data-theme="dark"] { --wall: #14171b; --panel: #22272e; --ink: #eef0f2; --soft: #b3bcc6; --case: #2f353e; --bar: #97a3b0; --edge: #7f8b98; }

body { background: var(--wall); color: var(--ink); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h2 { font-size: 26px; line-height: 1.4; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
code { font: 0.7em Consolas, "Cascadia Mono", monospace; direction: ltr; unicode-bidi: isolate; }

.top { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 12px max(16px, (100% - 1100px) / 2); background: var(--panel); }
.brand { display: flex; align-items: center; gap: 10px; color: inherit; font-size: 25px; font-weight: 900; text-decoration: none; }
.top nav { display: flex; gap: 18px; }
.top nav a { color: inherit; }
.top nav a[aria-current] { font-weight: 800; text-decoration-thickness: 4px; text-decoration-color: var(--amber); text-underline-offset: 8px; }
.theme { margin-inline-start: auto; min-height: 44px; padding: 0 18px; border: 2px solid var(--edge); background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
.theme[aria-pressed="true"] { background: var(--ink); color: var(--panel); }

main { display: grid; gap: 28px; max-width: 1132px; margin-inline: auto; padding: 28px 16px 56px; }
.notes { display: grid; gap: 10px; }

/* العدّاد نفسه: علبة غامقة، وشاشة LCD، ولمبة بتنوّر */
.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 28px; }
.meter { position: relative; padding: 36px 44px; background: url("../images/plate.svg") center / 100% 100% no-repeat, var(--case); color: #ffffff; }
.meter h1 { font-size: 26px; line-height: 1.4; }
.lcd { margin-block: 14px 18px; padding: 6px 20px; background: #c7d9a3; color: #1d2613; font-size: 26px; font-weight: 700; box-shadow: inset 0 6px 14px #1d261366; }
.lcd b { font-size: clamp(5rem, 3.6rem + 6vw, 8.5rem); font-weight: 900; line-height: 1.25; }
.lamp { position: absolute; top: 42px; inset-inline-end: 44px; width: 20px; height: 20px; border-radius: 50%; background: var(--amber); box-shadow: 0 0 0 5px #00000059, 0 0 22px var(--amber); }

.charge { padding: 30px 32px; background: var(--panel); }
.cards { display: grid; gap: 12px; margin-block: 14px 20px; }
.card { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 16px; min-height: 64px; padding: 14px 20px; border: 2px solid var(--edge); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
.card:hover { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.card span { color: var(--soft); }

.week ol { display: grid; gap: 8px; margin-block-start: 14px; }
.week li { display: grid; grid-template-columns: 5.2rem 1fr; align-items: center; }
.week b { width: calc(var(--k) / 22 * 100%); min-width: fit-content; padding: 4px 14px; background: var(--bar); color: var(--panel); white-space: nowrap; }
.week li:last-child b { box-shadow: inset 8px 0 var(--amber); }

.kit h1 { font-size: clamp(2.2rem, 1.6rem + 2.4vw, 3.8rem); font-weight: 900; line-height: 1.2; }
.kit .lead { max-width: 40em; margin-block-start: -16px; font-size: 20px; }
.set { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(400px, 100%), 1fr)); gap: 12px; margin-block: 14px; }
.badges { display: flex; flex-wrap: wrap; gap: 10px; }
.kit dl { display: grid; gap: 12px; margin-block-start: 14px; }
.kit dl div { display: grid; grid-template-columns: 8rem 1fr; align-items: center; }
.end { padding: 20px 16px; background: var(--case); color: #ffffff; text-align: center; }
~~~

~~~js js/theme.js
// جاهز: زرار الثيم في الصفحتين
const themeButton = document.getElementById('theme');
themeButton.addEventListener('click', () => {
  const dark = themeButton.getAttribute('aria-pressed') !== 'true';
  themeButton.setAttribute('aria-pressed', String(dark));
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
});
~~~

~~~svg images/plate.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><g fill="none" stroke="#000" stroke-opacity=".28" stroke-width="3"><circle cx="24" cy="24" r="8"/><circle cx="376" cy="24" r="8"/><circle cx="24" cy="276" r="8"/><circle cx="376" cy="276" r="8"/><path d="M18 24h12M370 24h12M18 276h12M370 276h12"/></g><g fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"><path d="M60 292v-14"/><path d="M85 292v-14"/><path d="M110 292v-14"/><path d="M135 292v-14"/><path d="M160 292v-14"/><path d="M185 292v-14"/><path d="M210 292v-14"/><path d="M235 292v-14"/><path d="M260 292v-14"/><path d="M285 292v-14"/><path d="M310 292v-14"/><path d="M335 292v-14"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M6 4H42V44H6Z" fill="#23272e"/><path d="M11 9H37V21H11Z" fill="#c7d9a3"/><path d="M26 23L17 34H23L21 42L32 30H26Z" fill="#ffb020"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[alerts-lib.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd alerts-lib
ni css/alerts.css, js/alerts.js
code .
~~~

~~~bash
cd alerts-lib
touch css/alerts.css js/alerts.js
code .
~~~

**٣. ابدأ من [[kit.html]].** لوّن حالة واحدة بشكليها، واتأكد من تباينها، وبعدها التلاتة التانيين هيبقوا نسخ بأسامي تانية.

**٤. الثيم الغامق متغيّرات بس.** لو لقيت نفسك بتكتب [[.alert]] تاني جوه [[data-theme="dark"]]، ارجع: اللون مكتوب مباشر في مكان ومحتاج يبقى متغيّر.

**٥. وبعدها التطبيق.** حط المنطقتين الفاضيين في الـ HTML الأول، وبعدين اكتب السكربت اللي بيملاهم.`,
          done: R`الـ ١٦ تركيبة (٤ حالات في شكلين في ثيمين) كلامها 4.5:1 أو أكتر. و Enter على كارت البنك بيخلي الرصيد ١٣٨، والرسالة تظهر، و «رصيدك ٣٨ جنيه» يختفي، والـ focus يفضل على الكارت. وفي DevTools › Rendering › Emulate vision deficiencies › Achromatopsia الصفحة بالأبيض والأسود لسه مفهومة. ولو عندك NVDA أو Narrator: بيقرا الرسالة لوحدها.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدّادي | رصيد الكهربا</title>
  <link rel="stylesheet" href="css/app.css">
  <link rel="stylesheet" href="css/alerts.css">
  <script src="js/theme.js" defer></script>
  <script src="js/alerts.js" defer></script>
</head>
<body>
  <!-- أربع أيقونات، ولكل حالة شكل مختلف: دايرة، ومثلث، ومثمّن، ومربع -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-ok" viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 0 0 0 -19ZM7.5 12.5L10.5 15.5L16.5 9"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3L22 20.5H2ZM12 9.5V14M12 17.2h.01"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8ZM9 9L15 15M15 9L9 15"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><path d="M4 3.5H20V20.5H4ZM12 11V16.5M12 7.5h.01"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40"> عدّادي</a>
    <nav aria-label="الرئيسية"><a href="index.html" aria-current="page">العدّاد</a> <a href="kit.html">مكتبة التنبيهات</a></nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main>
    <div class="notes">
      <p id="low" class="alert alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
      <p class="alert alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
    </div>

    <div class="board">
      <section class="meter" aria-labelledby="h-meter">
        <h1 id="h-meter">رصيد الكهربا</h1>
        <p class="lcd"><b id="balance">٣٨</b> جنيه</p>
        <p class="meter__info">شقة ٧، عدّاد كارت. آخر شحن يوم ١٢ ديسمبر.</p>
        <span class="lamp" aria-hidden="true"></span>
      </section>

      <section class="charge" aria-labelledby="h-charge">
        <h2 id="h-charge">اشحن</h2>
        <p>اختار كارت، والشحن بـ ١٠٠ جنيه.</p>
        <div class="cards">
          <button type="button" id="good" class="card"><b>كارت البنك</b> <span>بينتهي ٠٩/٢٨</span></button>
          <button type="button" id="bad" class="card"><b>الكارت القديم</b> <span>انتهى ٠١/٢٦</span></button>
        </div>
        <!-- المنطقتين في الصفحة من الأول وفاضيين. قارئ الشاشة بيراقبهم، وبيقرا اللي يتحط جواهم -->
        <div id="status" role="status"></div>
        <div id="error" role="alert"></div>
      </section>
    </div>

    <section class="week" aria-labelledby="h-week">
      <h2 id="h-week">استهلاك الأسبوع</h2>
      <ol>
        <li style="--k: 14"><span>السبت</span> <b>١٤ كيلو وات ساعة</b></li>
        <li style="--k: 11"><span>الأحد</span> <b>١١ كيلو وات ساعة</b></li>
        <li style="--k: 12"><span>الاتنين</span> <b>١٢ كيلو وات ساعة</b></li>
        <li style="--k: 19"><span>التلات</span> <b>١٩ كيلو وات ساعة</b></li>
        <li style="--k: 13"><span>الأربع</span> <b>١٣ كيلو وات ساعة</b></li>
        <li style="--k: 16"><span>الخميس</span> <b>١٦ كيلو وات ساعة</b></li>
        <li style="--k: 21"><span>الجمعة</span> <b>٢١ كيلو وات ساعة</b></li>
      </ol>
    </section>
  </main>

  <footer class="end"><p>عدّادي، تطبيق متخيل لعدّادات الكارت. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~css css/alerts.css
/* لكل حالة تلات ألوان: خلفية هادية، وكلام غامق من نفس العيلة، ولون مليان */
:root {
  --success-soft: #d5efda; --success-ink: #0f4a24; --success: #1b7a3d;
  --warning-soft: #fbe7b8; --warning-ink: #5c3a00; --warning: #8f5a00;
  --danger-soft: #fbdcd7;  --danger-ink: #7c1510;  --danger: #b3261e;
  --info-soft: #d6e6f7;    --info-ink: #143f6b;    --info: #1f5f9e;
  --on-solid: #ffffff;
}
/* نفس الأسامي بقيم معكوسة: الهادي بقى غامق، والمليان بقى فاتح */
:root[data-theme="dark"] {
  --success-soft: #12351f; --success-ink: #b9ecc8; --success: #63cf87;
  --warning-soft: #3d2b07; --warning-ink: #ffdf9a; --warning: #f3b73e;
  --danger-soft: #481a17;  --danger-ink: #ffcfc9;  --danger: #ff9187;
  --info-soft: #17334f;    --info-ink: #c5dffa;    --info: #7db8f2;
  --on-solid: #14171b;
}

.alert { display: flex; align-items: flex-start; gap: 12px; padding: 14px 18px; border-inline-start: 8px solid; }
.alert[hidden] { display: none; }          /* من غيره display: flex اللي فوق بيغلب hidden والتنبيه بيفضل باين */
.badge { display: inline-flex; align-items: center; gap: 6px; padding: 2px 12px; font-size: 16px; font-weight: 700; }
.icon { flex: none; width: 26px; height: 26px; margin-block-start: 2px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.badge .icon { width: 20px; height: 20px; margin: 0; }

/* كل حالة بتقول ألوانها التلاتة مرة واحدة، والشكلين تحت بياخدوا منها */
.alert--success { --bg: var(--success-soft); --ink-on: var(--success-ink); --full: var(--success); }
.alert--warning { --bg: var(--warning-soft); --ink-on: var(--warning-ink); --full: var(--warning); }
.alert--danger  { --bg: var(--danger-soft);  --ink-on: var(--danger-ink);  --full: var(--danger); }
.alert--info    { --bg: var(--info-soft);    --ink-on: var(--info-ink);    --full: var(--info); }

.alert--soft  { background: var(--bg); color: var(--ink-on); border-color: var(--full); }
.alert--solid { background: var(--full); color: var(--on-solid); border-color: var(--ink-on); }
~~~

~~~js js/alerts.js
const statusRegion = document.getElementById('status');
const errorRegion = document.getElementById('error');
const icons = { success: 'ok', danger: 'stop' };

// بيرسم التنبيه جوه منطقة موجودة من الأول. الـ focus مبيتحركش
function say(region, kind, word, text) {
  region.innerHTML = $__bt<p class="alert alert--$__{kind} alert--solid">
    <svg class="icon" aria-hidden="true"><use href="#i-$__{icons[kind]}"/></svg>
    <span><b></b> <span></span></span>
  </p>$__bt;
  region.querySelector('b').textContent = word + ':';
  region.querySelector('span span').textContent = text;      // نص، مش HTML: ممكن ييجي من السيرفر
}

const balanceEl = document.getElementById('balance');
let balance = 38;

document.getElementById('good').addEventListener('click', () => {
  balance += 100;
  balanceEl.textContent = balance.toLocaleString('ar-EG');
  document.getElementById('low').hidden = true;              // الرصيد مبقاش قليل
  errorRegion.textContent = '';
  say(statusRegion, 'success', 'تمام', $__btاتشحن ١٠٠ جنيه. رصيدك دلوقتي $__{balance.toLocaleString('ar-EG')} جنيه.$__bt);
});

document.getElementById('bad').addEventListener('click', () => {
  statusRegion.textContent = '';
  say(errorRegion, 'danger', 'غلط', 'الكارت منتهي، والمبلغ متخصمش. جرّب كارت تاني.');
});
~~~

~~~view 760 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدّادي | رصيد الكهربا</title>
  <link rel="stylesheet" href="css/app.css">
  <link rel="stylesheet" href="css/alerts.css">
  <script src="js/theme.js" defer></script>
  <script src="js/alerts.js" defer></script>
</head>
<body>
  <!-- أربع أيقونات، ولكل حالة شكل مختلف: دايرة، ومثلث، ومثمّن، ومربع -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-ok" viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 0 0 0 -19ZM7.5 12.5L10.5 15.5L16.5 9"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3L22 20.5H2ZM12 9.5V14M12 17.2h.01"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8ZM9 9L15 15M15 9L9 15"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><path d="M4 3.5H20V20.5H4ZM12 11V16.5M12 7.5h.01"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40"> عدّادي</a>
    <nav aria-label="الرئيسية"><a href="index.html" aria-current="page">العدّاد</a> <a href="kit.html">مكتبة التنبيهات</a></nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main>
    <div class="notes">
      <p id="low" class="alert alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
      <p class="alert alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
    </div>

    <div class="board">
      <section class="meter" aria-labelledby="h-meter">
        <h1 id="h-meter">رصيد الكهربا</h1>
        <p class="lcd"><b id="balance">٣٨</b> جنيه</p>
        <p class="meter__info">شقة ٧، عدّاد كارت. آخر شحن يوم ١٢ ديسمبر.</p>
        <span class="lamp" aria-hidden="true"></span>
      </section>

      <section class="charge" aria-labelledby="h-charge">
        <h2 id="h-charge">اشحن</h2>
        <p>اختار كارت، والشحن بـ ١٠٠ جنيه.</p>
        <div class="cards">
          <button type="button" id="good" class="card"><b>كارت البنك</b> <span>بينتهي ٠٩/٢٨</span></button>
          <button type="button" id="bad" class="card"><b>الكارت القديم</b> <span>انتهى ٠١/٢٦</span></button>
        </div>
        <!-- المنطقتين في الصفحة من الأول وفاضيين. قارئ الشاشة بيراقبهم، وبيقرا اللي يتحط جواهم -->
        <div id="status" role="status"></div>
        <div id="error" role="alert"></div>
      </section>
    </div>

    <section class="week" aria-labelledby="h-week">
      <h2 id="h-week">استهلاك الأسبوع</h2>
      <ol>
        <li style="--k: 14"><span>السبت</span> <b>١٤ كيلو وات ساعة</b></li>
        <li style="--k: 11"><span>الأحد</span> <b>١١ كيلو وات ساعة</b></li>
        <li style="--k: 12"><span>الاتنين</span> <b>١٢ كيلو وات ساعة</b></li>
        <li style="--k: 19"><span>التلات</span> <b>١٩ كيلو وات ساعة</b></li>
        <li style="--k: 13"><span>الأربع</span> <b>١٣ كيلو وات ساعة</b></li>
        <li style="--k: 16"><span>الخميس</span> <b>١٦ كيلو وات ساعة</b></li>
        <li style="--k: 21"><span>الجمعة</span> <b>٢١ كيلو وات ساعة</b></li>
      </ol>
    </section>
  </main>

  <footer class="end"><p>عدّادي، تطبيق متخيل لعدّادات الكارت. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~view 760 760 kit.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مكتبة التنبيهات | عدّادي</title>
  <link rel="stylesheet" href="css/app.css">
  <link rel="stylesheet" href="css/alerts.css">
  <script src="js/theme.js" defer></script>
</head>
<body>
  <!-- أربع أيقونات، ولكل حالة شكل مختلف: دايرة، ومثلث، ومثمّن، ومربع -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true">
    <symbol id="i-ok" viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19a9.5 9.5 0 0 0 0 -19ZM7.5 12.5L10.5 15.5L16.5 9"/></symbol>
    <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3L22 20.5H2ZM12 9.5V14M12 17.2h.01"/></symbol>
    <symbol id="i-stop" viewBox="0 0 24 24"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8ZM9 9L15 15M15 9L9 15"/></symbol>
    <symbol id="i-info" viewBox="0 0 24 24"><path d="M4 3.5H20V20.5H4ZM12 11V16.5M12 7.5h.01"/></symbol>
  </svg>

  <header class="top">
    <a class="brand" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40"> عدّادي</a>
    <nav aria-label="الرئيسية"><a href="index.html">العدّاد</a> <a href="kit.html" aria-current="page">مكتبة التنبيهات</a></nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main class="kit">
    <h1>مكتبة التنبيهات</h1>
    <p class="lead">أربع حالات في شكلين. الشكل الفاتح للي بيفضل على الصفحة، والمليان للي لازم يتشاف حالًا.</p>

    <section aria-labelledby="h-soft">
      <h2 id="h-soft">فاتح <code>alert--soft</code></h2>
      <div class="set">
        <p class="alert alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> <span><b>تمام:</b> اتشحن ١٠٠ جنيه. رصيدك دلوقتي ١٣٨ جنيه.</span></p>
        <p class="alert alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
        <p class="alert alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> <span><b>غلط:</b> الكارت منتهي، والمبلغ متخصمش.</span></p>
        <p class="alert alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
      </div>
      <p class="badges"><span class="badge alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span> <span class="badge alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span> <span class="badge alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span> <span class="badge alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></p>
    </section>

    <section aria-labelledby="h-solid">
      <h2 id="h-solid">مليان <code>alert--solid</code></h2>
      <div class="set">
        <p class="alert alert--success alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> <span><b>تمام:</b> اتشحن ١٠٠ جنيه. رصيدك دلوقتي ١٣٨ جنيه.</span></p>
        <p class="alert alert--warning alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> <span><b>تنبيه:</b> رصيدك ٣٨ جنيه، يكفي يومين تقريبًا.</span></p>
        <p class="alert alert--danger alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> <span><b>غلط:</b> الكارت منتهي، والمبلغ متخصمش.</span></p>
        <p class="alert alert--info alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> <span><b>معلومة:</b> صيانة في منطقتك الخميس من ٢ لـ ٤ العصر.</span></p>
      </div>
      <p class="badges"><span class="badge alert--success alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span> <span class="badge alert--warning alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span> <span class="badge alert--danger alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span> <span class="badge alert--info alert--solid"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></p>
    </section>

    <section aria-labelledby="h-when">
      <h2 id="h-when">أستخدم أنهي؟</h2>
      <dl>
        <div><dt><span class="badge alert--success alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-ok"/></svg> تمام</span></dt><dd>الحاجة اللي طلبتها اتعملت.</dd></div>
        <div><dt><span class="badge alert--warning alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-warn"/></svg> تنبيه</span></dt><dd>لسه مفيش مشكلة، بس هتحصل لو سيبتها.</dd></div>
        <div><dt><span class="badge alert--danger alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-stop"/></svg> غلط</span></dt><dd>الحاجة وقفت، ومحتاجة منك تصرّف.</dd></div>
        <div><dt><span class="badge alert--info alert--soft"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg> معلومة</span></dt><dd>حاجة تعرفها، ومش مطلوب منك حاجة.</dd></div>
      </dl>
    </section>
  </main>

  <footer class="end"><p>عدّادي، تطبيق متخيل لعدّادات الكارت. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** عدّاد غامق شاشته خضرا مكتوب عليها ٣٨. دوس «كارت البنك»: الرقم يبقى ١٣٨، ويظهر تحت الكروت شريط أخضر، ويختفي التنبيه الأصفر اللي فوق. ودوس «الكارت القديم»: الأخضر يروح وييجي مكانه أحمر.

**اللون مش لوحده أبدًا:** كل حالة فيها كلمة («تمام:»، «تنبيه:»، «غلط:»، «معلومة:») وأيقونة شكلها مختلف. ده بند WCAG 1.4.1. شغّل Achromatopsia وبص على المليان: الأربعة بقوا رمادي قريب من بعض جدًا، والأيقونة والكلمة هما اللي بيفرّقوا.

**الألوان متكتوبة مرة واحدة:** كل حالة بتحط ألوانها في تلات متغيرات: [[--bg]] و [[--ink-on]] و [[--full]]. والشكلين [[--soft]] و [[--solid]] بياخدوا منهم، فمحتاجين ٦ قواعد بدل ٨. ولو زوّدت حالة خامسة، هتكتب سطر واحد. والثيم الغامق بيغيّر القيم بس.

**منطقة الرسايل موجودة من الأول وفاضية:** قارئ الشاشة بيبدأ يراقب المنطقة لما يلاقيها في الصفحة. لو المنطقة والرسالة اتضافوا مع بعض، قارئات كتير مش هتقول حاجة.

- **[[role="status"]]:** مؤدب، بيستنى القارئ يخلّص جملته. للنجاح.
- **[[role="alert"]]:** بيقاطع على طول. للغلط اللي وقّف شغل المستخدم.

وكل رسالة بتمسح التانية الأول، وإلا كان هيبقى فيه أخضر وأحمر مع بعض.

**ليه الـ focus ميتحركش:** المستخدم واقف على الكارت. لو نقلته للرسالة، هيرجع يدوّر على مكانه. المنطقة بتوصّل الكلام وهو مكانه.

**[[textContent]] مش [[innerHTML]] للنص:** شكل التنبيه ثابت وإحنا كاتبينه، فـ [[innerHTML]] مقبول ليه. لكن الرسالة نفسها ممكن تيجي من السيرفر، فبتتحط نص.

**فخ: [[hidden]] مش بيخفي.** [[low.hidden = true]] بيحط الـ attribute، بس [[.alert { display: flex }]] بتغلب [[display: none]] بتاعة المتصفح، والتنبيه بيفضل باين. من غير [[.alert[hidden] { display: none; }]] القياس كان [[display: flex]] والـ attribute موجود.

**التباين من Chrome 159 (المطلوب 4.5):**

| الحالة | فاتح، soft | فاتح، solid | غامق، soft | غامق، solid |
|---|---|---|---|---|
| نجاح | 8.49 | 5.39 | 10.22 | 9.25 |
| تحذير | 8.36 | 5.78 | 10.52 | 9.98 |
| خطر | 8.28 | 6.54 | 10.46 | 8.26 |
| معلومة | 8.46 | 6.59 | 9.43 | 8.57 |

**الرسايل بالكيبورد:**

| الحركة | status | alert | الـ focus |
|---|---|---|---|
| قبل أي حاجة | فاضي | فاضي |  |
| Enter على كارت البنك | «تمام: اتشحن ١٠٠ جنيه. رصيدك دلوقتي ١٣٨ جنيه.» | فاضي | كارت البنك |
| Enter على الكارت القديم | فاضي | «غلط: الكارت منتهي، والمبلغ متخصمش. جرّب كارت تاني.» | الكارت القديم |

axe على الصفحتين في الثيمين: صفر مشاكل.

**اللي متجربش هنا:** صوت قارئ الشاشة. اللي اتقاس إن المنطقتين ودورهم والنص موجودين في الشجرة، وسلوك القراية من صفحة MDN عن ARIA live regions. جرّبه بـ NVDA أو Narrator على ويندوز.` },
        { lvl: "متوسط",
          dir: "kbd-navbar",
          t: R`navbar بالكيبورد بس`,
          site: 1,
          pic: "kbd-navbar",
          what: R`«عُدّة» محل عدد وأدوات (متخيل)، وصفحته جاهزة من تحت الهيدر لآخرها، وبتقلب غامق مع الجهاز. الهيدر نفسه مش موجود، وعليك تعمله كله:
• لوجو، و «الرئيسية» بـ [[aria-current="page"]]، و «الأقسام» وتحتها منيو كبيرة فيها ٦ لينكات، و «تأجير» و «الفروع».
• المنيو الكبيرة بتفتح بـ [[:hover]] و [[:focus-within]] من غير JavaScript.
• على شاشة أضيق من 768px: زرار «القايمة» بـ [[aria-expanded]] و [[aria-controls]]، و Escape بيقفل ويرجّع الـ focus للزرار.
• لينك «اتخطى للمحتوى» أول حاجة في الصفحة.
• الهيدر لازق فوق، ومفيش عنصر عليه focus يستخبى تحته.
الملفات: [[css/nav.css]] و [[js/nav.js]]. من درس [[focus-visible]].`,
          tree: R`kbd-navbar/ | فولدر الموقع
  index.html | الصفحة كلها. جاهزة، وانت بتزوّد الهيدر في أولها
  css/ | ملفات الشكل، في ملفين | الهيدر بيتكرر في كل صفحات الموقع، فليه ملف لوحده
    shop.css | ألوان المحل في الثيمين وكل اللي تحت الهيدر. جاهز ومتلمسهوش
    nav.css | لينك التخطي والهيدر والمنيو. انت اللي بتعمله
  js/ | السكربت
    nav.js | منيو الموبايل بس. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    wall.svg | حيطة العدة
    drills.svg | الشنيور
    hand.svg | المفتاح
    paint.svg | الرولة
    water.svg | الحنفية
    light.svg | اللمبة
    safe.svg | الجوانتي
    logo.svg | اللوجو`,
          ready: R`كل حاجة جاهزة ما عدا الهيدر. أسامي الأقسام اللي هتربط عليها: [[#drills]] و [[#hand]] و [[#paint]] و [[#water]] و [[#light]] و [[#safe]]، وبعدهم [[#rent]] و [[#branches]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عُدّة | كل اللي الورشة محتاجاه</title>
  <link rel="stylesheet" href="css/shop.css">
  <link rel="stylesheet" href="css/nav.css">
  <script src="js/nav.js" defer></script>
</head>
<body>
  <!-- ١. لينك التخطي، وبعده الهيدر كله، هنا -->

  <main id="main" tabindex="-1">
    <section class="hero">
      <img src="images/wall.svg" alt="حيطة عدة متعلّق عليها شاكوش ومفتاح ومنشار وحنفية وشنيور ورولة دهان" width="1200" height="440">
      <div class="hero__text">
        <h1>كل عدة ليها مكانها</h1>
        <p>ستة أقسام، و ٣٤٠٠ صنف، وحد فاهم على كل رف.</p>
        <p><a class="button" href="#departments">ابدأ من الأقسام</a></p>
      </div>
    </section>

    <section class="departments" aria-labelledby="departments">
      <h2 id="departments">الأقسام</h2>
      <article class="dep" id="drills">
        <img src="images/drills.svg" alt="شنيور" width="400" height="300">
        <div>
          <h3>شنيور ومفكات</h3>
          <p>شنيور ١٣ مللي بضربة، وبطاريتين، وشنطة فيها ٢٤ بنطة.</p>
          <p class="dep__price">من ٩٥٠ جنيه</p>
          <a href="#ask">شوف الشنيور كله</a>
        </div>
      </article>
      <article class="dep" id="hand">
        <img src="images/hand.svg" alt="مفتاح" width="400" height="300">
        <div>
          <h3>عدة يدوية</h3>
          <p>شواكيش ومفاتيح ومناشير، وكل يد متجرّبة في الورشة.</p>
          <p class="dep__price">من ٦٠ جنيه</p>
          <a href="#ask">شوف العدة اليدوية</a>
        </div>
      </article>
      <article class="dep" id="paint">
        <img src="images/paint.svg" alt="رولة" width="400" height="300">
        <div>
          <h3>دهانات</h3>
          <p>رولات وفُرش ومعجون، وبنخلطلك اللون من عيّنة.</p>
          <p class="dep__price">من ٤٥ جنيه</p>
          <a href="#ask">شوف الدهانات</a>
        </div>
      </article>
      <article class="dep" id="water">
        <img src="images/water.svg" alt="حنفية" width="400" height="300">
        <div>
          <h3>سباكة</h3>
          <p>حنفيات ومواسير ووصلات، والمقاس بالمللي على كل رف.</p>
          <p class="dep__price">من ٣٥ جنيه</p>
          <a href="#ask">شوف السباكة</a>
        </div>
      </article>
      <article class="dep" id="light">
        <img src="images/light.svg" alt="لمبة" width="400" height="300">
        <div>
          <h3>كهربا وإضاءة</h3>
          <p>لمبات LED وأسلاك ومفاتيح، وكلها بضمان سنة.</p>
          <p class="dep__price">من ٢٥ جنيه</p>
          <a href="#ask">شوف الكهربا</a>
        </div>
      </article>
      <article class="dep" id="safe">
        <img src="images/safe.svg" alt="جوانتي" width="400" height="300">
        <div>
          <h3>أمان الشغل</h3>
          <p>جوانتيات ونضارات وخوذ، بمقاسات رجالي وحريمي.</p>
          <p class="dep__price">من ٣٠ جنيه</p>
          <a href="#ask">شوف أدوات الأمان</a>
        </div>
      </article>
    </section>

    <section class="band" aria-labelledby="rent">
      <h2 id="rent">أجّر بدل ما تشتري</h2>
      <p>محتاج هيلتي يوم واحد؟ خده الصبح ورجّعه بالليل بـ ١٢٠ جنيه، والتأمين بيرجعلك كله.</p>
      <a href="#ask">اعرف شروط التأجير</a>
    </section>

    <section class="branches" aria-labelledby="branches">
      <h2 id="branches">الفروع</h2>
      <ul>
        <li><h3>الورش</h3><p>١٢ شارع الحدادين. كل يوم من ٨ لـ ٨.</p><a href="tel:+200000000001">كلّم فرع الورش</a></li>
        <li><h3>الميدان</h3><p>٣ ميدان الساعة. كل يوم من ١٠ لـ ١٠.</p><a href="tel:+200000000002">كلّم فرع الميدان</a></li>
      </ul>
    </section>
  </main>

  <footer class="end" id="ask"><p>اسأل عن أي صنف: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p><p>عُدّة، محل متخيل. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~css css/shop.css
/* جاهز، ومتلمسهوش: ألوان المحل في الثيمين، وكل اللي تحت الهيدر. الهيدر كله شغلك في nav.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

:root { --page: #fffaf1; --ink: #143642; --panel: #143642; --on-panel: #fffaf1; --orange: #f47b20; --ring: #b34700; --line: #cfd8d6; }
@media (prefers-color-scheme: dark) {
  :root { --page: #0f1f26; --ink: #f2ede2; --panel: #1b333d; --on-panel: #f2ede2; --ring: #ffb067; --line: #3a525b; }
}

body { background: var(--page); color: var(--ink); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.5rem, 1.4rem + 4.6vw, 5rem); font-weight: 900; line-height: 1.15; }
h2 { font-size: clamp(1.8rem, 1.4rem + 1.7vw, 2.8rem); line-height: 1.3; }
h3 { font-size: 27px; line-height: 1.4; }
main a { color: inherit; font-weight: 700; }
main:focus { outline: none; }

.hero > img { width: 100%; height: clamp(220px, 34vw, 440px); object-fit: cover; }
.hero__text { max-width: 1160px; margin-inline: auto; padding: 32px 20px 0; }
.hero__text p { margin-block-start: 12px; font-size: 20px; }
.button { display: inline-block; margin-block-start: 6px; padding: 12px 30px; background: var(--orange); color: #143642; text-decoration: none; }

.departments { max-width: 1160px; margin-inline: auto; padding: 64px 20px; }
.dep { display: grid; align-items: center; gap: 12px 40px; margin-block-start: 28px; padding-block-end: 28px; border-block-end: 2px solid var(--line); }
.dep img { width: 100%; }
.dep__price { margin-block: 6px 10px; font-size: 22px; font-weight: 900; }
@media (min-width: 700px) {
  .dep { grid-template-columns: 2fr 3fr; }
  .dep:nth-of-type(even) { grid-template-columns: 3fr 2fr; }
  .dep:nth-of-type(even) img { order: 1; }
}

.band { padding: 52px max(20px, (100% - 1120px) / 2); background: var(--orange); color: #143642; }
.band p { max-width: 38em; margin-block: 10px 16px; font-size: 20px; }
.band :focus-visible, .button:focus-visible { outline-color: var(--ink); }
.band :focus-visible { outline-color: #143642; }
.branches { max-width: 1160px; margin-inline: auto; padding: 64px 20px; }
.branches ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 24px; margin-block-start: 20px; }
.branches li { padding: 22px 26px; border-inline-start: 10px solid var(--orange); background: var(--panel); color: var(--on-panel); }
.branches li :focus-visible { outline-color: #ffb067; }
.end { padding: 24px 20px; border-block-start: 2px solid var(--line); text-align: center; }
.end a { color: inherit; font-weight: 700; }
~~~

~~~svg images/wall.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 440" width="1200" height="440" preserveAspectRatio="xMidYMid slice"><path d="M0 0H1200V440H0Z" fill="#2f7f86"/><path d="M20 20h.1M60 20h.1M100 20h.1M140 20h.1M180 20h.1M220 20h.1M260 20h.1M300 20h.1M340 20h.1M380 20h.1M420 20h.1M460 20h.1M500 20h.1M540 20h.1M580 20h.1M620 20h.1M660 20h.1M700 20h.1M740 20h.1M780 20h.1M820 20h.1M860 20h.1M900 20h.1M940 20h.1M980 20h.1M1020 20h.1M1060 20h.1M1100 20h.1M1140 20h.1M1180 20h.1M20 60h.1M60 60h.1M100 60h.1M140 60h.1M180 60h.1M220 60h.1M260 60h.1M300 60h.1M340 60h.1M380 60h.1M420 60h.1M460 60h.1M500 60h.1M540 60h.1M580 60h.1M620 60h.1M660 60h.1M700 60h.1M740 60h.1M780 60h.1M820 60h.1M860 60h.1M900 60h.1M940 60h.1M980 60h.1M1020 60h.1M1060 60h.1M1100 60h.1M1140 60h.1M1180 60h.1M20 100h.1M60 100h.1M100 100h.1M140 100h.1M180 100h.1M220 100h.1M260 100h.1M300 100h.1M340 100h.1M380 100h.1M420 100h.1M460 100h.1M500 100h.1M540 100h.1M580 100h.1M620 100h.1M660 100h.1M700 100h.1M740 100h.1M780 100h.1M820 100h.1M860 100h.1M900 100h.1M940 100h.1M980 100h.1M1020 100h.1M1060 100h.1M1100 100h.1M1140 100h.1M1180 100h.1M20 140h.1M60 140h.1M100 140h.1M140 140h.1M180 140h.1M220 140h.1M260 140h.1M300 140h.1M340 140h.1M380 140h.1M420 140h.1M460 140h.1M500 140h.1M540 140h.1M580 140h.1M620 140h.1M660 140h.1M700 140h.1M740 140h.1M780 140h.1M820 140h.1M860 140h.1M900 140h.1M940 140h.1M980 140h.1M1020 140h.1M1060 140h.1M1100 140h.1M1140 140h.1M1180 140h.1M20 180h.1M60 180h.1M100 180h.1M140 180h.1M180 180h.1M220 180h.1M260 180h.1M300 180h.1M340 180h.1M380 180h.1M420 180h.1M460 180h.1M500 180h.1M540 180h.1M580 180h.1M620 180h.1M660 180h.1M700 180h.1M740 180h.1M780 180h.1M820 180h.1M860 180h.1M900 180h.1M940 180h.1M980 180h.1M1020 180h.1M1060 180h.1M1100 180h.1M1140 180h.1M1180 180h.1M20 220h.1M60 220h.1M100 220h.1M140 220h.1M180 220h.1M220 220h.1M260 220h.1M300 220h.1M340 220h.1M380 220h.1M420 220h.1M460 220h.1M500 220h.1M540 220h.1M580 220h.1M620 220h.1M660 220h.1M700 220h.1M740 220h.1M780 220h.1M820 220h.1M860 220h.1M900 220h.1M940 220h.1M980 220h.1M1020 220h.1M1060 220h.1M1100 220h.1M1140 220h.1M1180 220h.1M20 260h.1M60 260h.1M100 260h.1M140 260h.1M180 260h.1M220 260h.1M260 260h.1M300 260h.1M340 260h.1M380 260h.1M420 260h.1M460 260h.1M500 260h.1M540 260h.1M580 260h.1M620 260h.1M660 260h.1M700 260h.1M740 260h.1M780 260h.1M820 260h.1M860 260h.1M900 260h.1M940 260h.1M980 260h.1M1020 260h.1M1060 260h.1M1100 260h.1M1140 260h.1M1180 260h.1M20 300h.1M60 300h.1M100 300h.1M140 300h.1M180 300h.1M220 300h.1M260 300h.1M300 300h.1M340 300h.1M380 300h.1M420 300h.1M460 300h.1M500 300h.1M540 300h.1M580 300h.1M620 300h.1M660 300h.1M700 300h.1M740 300h.1M780 300h.1M820 300h.1M860 300h.1M900 300h.1M940 300h.1M980 300h.1M1020 300h.1M1060 300h.1M1100 300h.1M1140 300h.1M1180 300h.1M20 340h.1M60 340h.1M100 340h.1M140 340h.1M180 340h.1M220 340h.1M260 340h.1M300 340h.1M340 340h.1M380 340h.1M420 340h.1M460 340h.1M500 340h.1M540 340h.1M580 340h.1M620 340h.1M660 340h.1M700 340h.1M740 340h.1M780 340h.1M820 340h.1M860 340h.1M900 340h.1M940 340h.1M980 340h.1M1020 340h.1M1060 340h.1M1100 340h.1M1140 340h.1M1180 340h.1M20 380h.1M60 380h.1M100 380h.1M140 380h.1M180 380h.1M220 380h.1M260 380h.1M300 380h.1M340 380h.1M380 380h.1M420 380h.1M460 380h.1M500 380h.1M540 380h.1M580 380h.1M620 380h.1M660 380h.1M700 380h.1M740 380h.1M780 380h.1M820 380h.1M860 380h.1M900 380h.1M940 380h.1M980 380h.1M1020 380h.1M1060 380h.1M1100 380h.1M1140 380h.1M1180 380h.1M20 420h.1M60 420h.1M100 420h.1M140 420h.1M180 420h.1M220 420h.1M260 420h.1M300 420h.1M340 420h.1M380 420h.1M420 420h.1M460 420h.1M500 420h.1M540 420h.1M580 420h.1M620 420h.1M660 420h.1M700 420h.1M740 420h.1M780 420h.1M820 420h.1M860 420h.1M900 420h.1M940 420h.1M980 420h.1M1020 420h.1M1060 420h.1M1100 420h.1M1140 420h.1M1180 420h.1" stroke="#1f5e64" stroke-width="9" stroke-linecap="round"/><g transform="translate(130 226) rotate(0) scale(1.15)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-13 -60H13L18 128Q0 142 -18 128Z"/><path d="M-18 70H18V128Q0 142 -18 128Z"/><path d="M-70 -108H52Q74 -108 82 -84V-66H-50Q-56 -84 -88 -78Q-86 -100 -70 -108Z"/><path d="M52 -112H86V-62H52Z"/></g><path d="M-13 -60H13L18 128Q0 142 -18 128Z" fill="#8a5a35"/><path d="M-18 70H18V128Q0 142 -18 128Z" fill="#f47b20"/><path d="M-70 -108H52Q74 -108 82 -84V-66H-50Q-56 -84 -88 -78Q-86 -100 -70 -108Z" fill="#c9d2d3"/><path d="M52 -112H86V-62H52Z" fill="#9fb0b3"/></g><g transform="translate(330 222) rotate(0) scale(1.2)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-15 -52L-15 96Q-15 128 0 128Q15 128 15 96V-52Q50 -70 44 -110Q40 -128 26 -136V-98L0 -84L-26 -98V-136Q-40 -128 -44 -110Q-50 -70 -15 -52Z"/><circle cy="104" r="8"/><path d="M-5 -30H5V70H-5Z"/></g><path d="M-15 -52L-15 96Q-15 128 0 128Q15 128 15 96V-52Q50 -70 44 -110Q40 -128 26 -136V-98L0 -84L-26 -98V-136Q-40 -128 -44 -110Q-50 -70 -15 -52Z" fill="#c9d2d3"/><circle cy="104" r="8" fill="#143642"/><path d="M-5 -30H5V70H-5Z" fill="#9fb0b3"/></g><g transform="translate(546 140) rotate(0) scale(0.92)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-120 -30L96 -44V34L-120 8Z"/><path d="M-120 8l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6Z"/><path d="M78 -58Q140 -70 146 -14Q150 44 104 56L78 40Z"/><path d="M100 -26Q122 -30 122 -6Q122 20 102 24Z"/></g><path d="M-120 -30L96 -44V34L-120 8Z" fill="#c9d2d3"/><path d="M-120 8l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6l6 10l6 -8.6Z" fill="#c9d2d3"/><path d="M78 -58Q140 -70 146 -14Q150 44 104 56L78 40Z" fill="#f47b20"/><path d="M100 -26Q122 -30 122 -6Q122 20 102 24Z" fill="#143642"/></g><g transform="translate(560 330) rotate(0) scale(0.78)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-88 -30H20V10H-50V44H-88Z"/><path d="M8 -52H44V34H8Z"/><path d="M44 -34H110V14H44Z"/><path d="M18 -86H34V-50H18Z"/><path d="M-20 -102H72V-82H-20Z"/><path d="M-69 62Q-50 92 -69 104Q-88 92 -69 62Z"/></g><path d="M-88 -30H20V10H-50V44H-88Z" fill="#c9d2d3"/><path d="M8 -52H44V34H8Z" fill="#9fb0b3"/><path d="M44 -34H110V14H44Z" fill="#c9d2d3"/><path d="M18 -86H34V-50H18Z" fill="#c9d2d3"/><path d="M-20 -102H72V-82H-20Z" fill="#f47b20"/><path d="M-69 62Q-50 92 -69 104Q-88 92 -69 62Z" fill="#4fa3c7"/></g><g transform="translate(836 226) rotate(0) scale(1.08)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-128 -58H-72V-44H-128Z"/><path d="M-80 -74H-44V-28H-80Z"/><path d="M-50 -88H74Q98 -88 98 -52Q98 -18 74 -18H-50Z"/><path d="M8 -18H66L82 84H30Z"/><path d="M-14 -18H12V14Q-10 16 -14 -18Z"/><path d="M16 80H100V122H16Z"/><path d="M0 -72H56V-60H0ZM0 -50H56V-38H0Z"/></g><path d="M-128 -58H-72V-44H-128Z" fill="#9fb0b3"/><path d="M-80 -74H-44V-28H-80Z" fill="#143642"/><path d="M-50 -88H74Q98 -88 98 -52Q98 -18 74 -18H-50Z" fill="#f47b20"/><path d="M8 -18H66L82 84H30Z" fill="#f47b20"/><path d="M-14 -18H12V14Q-10 16 -14 -18Z" fill="#143642"/><path d="M16 80H100V122H16Z" fill="#143642"/><path d="M0 -72H56V-60H0ZM0 -50H56V-38H0Z" fill="#143642" opacity=".35"/></g><g transform="translate(1062 232) rotate(0) scale(1.02)"><g fill="#000" opacity=".16" transform="translate(7 9)"><path d="M-90 -110H70V-52H-90Z"/><path d="M-90 -110H70V-96H-90Z"/><path d="M70 -81H104V-8H0V20" fill="none" stroke="#000" stroke-width="12"/><path d="M-15 16H15L20 126Q0 138 -20 126Z"/></g><path d="M-90 -110H70V-52H-90Z" fill="#f6c453"/><path d="M-90 -110H70V-96H-90Z" fill="#fbe08c"/><path d="M70 -81H104V-8H0V20" fill="none" stroke="#9fb0b3" stroke-width="12"/><path d="M-15 16H15L20 126Q0 138 -20 126Z" fill="#f47b20"/></g></svg>
~~~

~~~svg images/drills.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#fbe3cb"/><g transform="translate(200 150) rotate(0) scale(1)"><path d="M-128 -58H-72V-44H-128Z" fill="#9fb0b3"/><path d="M-80 -74H-44V-28H-80Z" fill="#143642"/><path d="M-50 -88H74Q98 -88 98 -52Q98 -18 74 -18H-50Z" fill="#f47b20"/><path d="M8 -18H66L82 84H30Z" fill="#f47b20"/><path d="M-14 -18H12V14Q-10 16 -14 -18Z" fill="#143642"/><path d="M16 80H100V122H16Z" fill="#143642"/><path d="M0 -72H56V-60H0ZM0 -50H56V-38H0Z" fill="#143642" opacity=".35"/></g></svg>
~~~

~~~svg images/hand.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#d5e8e8"/><g transform="translate(200 150) rotate(0) scale(0.95)"><path d="M-15 -52L-15 96Q-15 128 0 128Q15 128 15 96V-52Q50 -70 44 -110Q40 -128 26 -136V-98L0 -84L-26 -98V-136Q-40 -128 -44 -110Q-50 -70 -15 -52Z" fill="#c9d2d3"/><circle cy="104" r="8" fill="#143642"/><path d="M-5 -30H5V70H-5Z" fill="#9fb0b3"/></g></svg>
~~~

~~~svg images/paint.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#e9e3f0"/><g transform="translate(200 150) rotate(0) scale(1)"><path d="M-90 -110H70V-52H-90Z" fill="#2f7f86"/><path d="M-90 -110H70V-96H-90Z" fill="#4f9ea4"/><path d="M70 -81H104V-8H0V20" fill="none" stroke="#9fb0b3" stroke-width="12"/><path d="M-15 16H15L20 126Q0 138 -20 126Z" fill="#f47b20"/></g></svg>
~~~

~~~svg images/water.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#dceaf3"/><g transform="translate(200 150) rotate(0) scale(1.1)"><path d="M-88 -30H20V10H-50V44H-88Z" fill="#c9d2d3"/><path d="M8 -52H44V34H8Z" fill="#9fb0b3"/><path d="M44 -34H110V14H44Z" fill="#c9d2d3"/><path d="M18 -86H34V-50H18Z" fill="#c9d2d3"/><path d="M-20 -102H72V-82H-20Z" fill="#f47b20"/><path d="M-69 62Q-50 92 -69 104Q-88 92 -69 62Z" fill="#4fa3c7"/></g></svg>
~~~

~~~svg images/light.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#efe6d8"/><g transform="translate(200 150) rotate(0) scale(1)"><path d="M0 -118Q74 -116 74 -44Q72 -4 36 26V56H-36V26Q-72 -4 -74 -44Q-74 -116 0 -118Z" fill="#f6c453"/><path d="M-26 30L-14 -36L0 -16L14 -36L26 30" fill="none" stroke="#8a5a35" stroke-width="6"/><path d="M-32 60H32V74H-32ZM-32 80H32V94H-32ZM-18 100H18V112H-18Z" fill="#9fb0b3"/></g></svg>
~~~

~~~svg images/safe.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><path d="M0 0H400V300H0Z" fill="#dfe9d8"/><g transform="translate(200 150) rotate(0) scale(1)"><path d="M-54 116V24L-86 -10Q-96 -34 -72 -34L-46 -8V-92Q-44 -112 -28 -110Q-14 -108 -14 -92V-112Q-10 -128 6 -126Q20 -124 20 -108V-96Q26 -108 38 -104Q50 -100 50 -86V-60Q58 -70 68 -64Q76 -58 74 -44L60 40V116Z" fill="#f6c453"/><path d="M-54 84H60V124H-54Z" fill="#f47b20"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M4 4H44V44H4Z" fill="#143642"/><g transform="translate(24 25) rotate(-35) scale(0.15)"><path d="M-13 -60H13L18 128Q0 142 -18 128Z" fill="#8a5a35"/><path d="M-18 70H18V128Q0 142 -18 128Z" fill="#f47b20"/><path d="M-70 -108H52Q74 -108 82 -84V-66H-50Q-56 -84 -88 -78Q-86 -100 -70 -108Z" fill="#c9d2d3"/><path d="M52 -112H86V-62H52Z" fill="#9fb0b3"/></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[kbd-navbar.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd kbd-navbar
mkdir js
ni css/nav.css, js/nav.js
code .
~~~

~~~bash
cd kbd-navbar
mkdir js
touch css/nav.css js/nav.js
code .
~~~

**٣. اكتب الـ HTML كله الأول من غير شكل، وامشي عليه بـ Tab.** لازم كل لينك يتوصله بالترتيب. لو الترتيب غلط هنا، الـ CSS مش هيصلّحه.

**٤. بعده الشاشة الواسعة، وبعدها الموبايل.** ابعد الماوس عن الشاشة خالص وانت بتجرّب المنيو الكبيرة، عشان متفتكرش إن الـ Tab هو اللي فتحها وهو الماوس.

**٥. جرّب Shift+Tab من آخر الصفحة لفوق.** المشي لتحت مبيكشفش الاستخباء ورا الهيدر، والطلوع هو اللي بيكشفه.`,
          done: R`والماوس بعيد: ٢٣ وقفة Tab من «اتخطى للمحتوى» لرقم التليفون، منهم الـ ٦ لينكات اللي في المنيو. و Shift+Tab من آخر الصفحة: مفيش عنصر يقف فوق 72، وده آخر الهيدر. وعلى 375: Enter على «القايمة» بيفتح، و Escape بيقفل والـ focus يرجع للزرار. وحلقة الـ focus باينة في الثيمين، و axe صفر مشاكل.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عُدّة | كل اللي الورشة محتاجاه</title>
  <link rel="stylesheet" href="css/shop.css">
  <link rel="stylesheet" href="css/nav.css">
  <script src="js/nav.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">اتخطى للمحتوى</a>

  <header class="header">
    <a class="logo" href="#main"><img src="images/logo.svg" alt="" width="48" height="48"> عُدّة</a>

    <button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav">القايمة</button>

    <nav class="nav" id="nav" aria-label="الرئيسية">
      <ul class="nav__list">
        <li><a href="#main" aria-current="page">الرئيسية</a></li>
        <li class="has-mega">
          <a href="#departments">الأقسام</a>
          <div class="mega">
            <ul>
              <li><a href="#drills">شنيور ومفكات</a></li>
              <li><a href="#hand">عدة يدوية</a></li>
              <li><a href="#paint">دهانات</a></li>
              <li><a href="#water">سباكة</a></li>
              <li><a href="#light">كهربا وإضاءة</a></li>
              <li><a href="#safe">أمان الشغل</a></li>
            </ul>
          </div>
        </li>
        <li><a href="#rent">تأجير</a></li>
        <li><a href="#branches">الفروع</a></li>
      </ul>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <img src="images/wall.svg" alt="حيطة عدة متعلّق عليها شاكوش ومفتاح ومنشار وحنفية وشنيور ورولة دهان" width="1200" height="440">
      <div class="hero__text">
        <h1>كل عدة ليها مكانها</h1>
        <p>ستة أقسام، و ٣٤٠٠ صنف، وحد فاهم على كل رف.</p>
        <p><a class="button" href="#departments">ابدأ من الأقسام</a></p>
      </div>
    </section>

    <section class="departments" aria-labelledby="departments">
      <h2 id="departments">الأقسام</h2>
      <article class="dep" id="drills">
        <img src="images/drills.svg" alt="شنيور" width="400" height="300">
        <div>
          <h3>شنيور ومفكات</h3>
          <p>شنيور ١٣ مللي بضربة، وبطاريتين، وشنطة فيها ٢٤ بنطة.</p>
          <p class="dep__price">من ٩٥٠ جنيه</p>
          <a href="#ask">شوف الشنيور كله</a>
        </div>
      </article>
      <article class="dep" id="hand">
        <img src="images/hand.svg" alt="مفتاح" width="400" height="300">
        <div>
          <h3>عدة يدوية</h3>
          <p>شواكيش ومفاتيح ومناشير، وكل يد متجرّبة في الورشة.</p>
          <p class="dep__price">من ٦٠ جنيه</p>
          <a href="#ask">شوف العدة اليدوية</a>
        </div>
      </article>
      <article class="dep" id="paint">
        <img src="images/paint.svg" alt="رولة" width="400" height="300">
        <div>
          <h3>دهانات</h3>
          <p>رولات وفُرش ومعجون، وبنخلطلك اللون من عيّنة.</p>
          <p class="dep__price">من ٤٥ جنيه</p>
          <a href="#ask">شوف الدهانات</a>
        </div>
      </article>
      <article class="dep" id="water">
        <img src="images/water.svg" alt="حنفية" width="400" height="300">
        <div>
          <h3>سباكة</h3>
          <p>حنفيات ومواسير ووصلات، والمقاس بالمللي على كل رف.</p>
          <p class="dep__price">من ٣٥ جنيه</p>
          <a href="#ask">شوف السباكة</a>
        </div>
      </article>
      <article class="dep" id="light">
        <img src="images/light.svg" alt="لمبة" width="400" height="300">
        <div>
          <h3>كهربا وإضاءة</h3>
          <p>لمبات LED وأسلاك ومفاتيح، وكلها بضمان سنة.</p>
          <p class="dep__price">من ٢٥ جنيه</p>
          <a href="#ask">شوف الكهربا</a>
        </div>
      </article>
      <article class="dep" id="safe">
        <img src="images/safe.svg" alt="جوانتي" width="400" height="300">
        <div>
          <h3>أمان الشغل</h3>
          <p>جوانتيات ونضارات وخوذ، بمقاسات رجالي وحريمي.</p>
          <p class="dep__price">من ٣٠ جنيه</p>
          <a href="#ask">شوف أدوات الأمان</a>
        </div>
      </article>
    </section>

    <section class="band" aria-labelledby="rent">
      <h2 id="rent">أجّر بدل ما تشتري</h2>
      <p>محتاج هيلتي يوم واحد؟ خده الصبح ورجّعه بالليل بـ ١٢٠ جنيه، والتأمين بيرجعلك كله.</p>
      <a href="#ask">اعرف شروط التأجير</a>
    </section>

    <section class="branches" aria-labelledby="branches">
      <h2 id="branches">الفروع</h2>
      <ul>
        <li><h3>الورش</h3><p>١٢ شارع الحدادين. كل يوم من ٨ لـ ٨.</p><a href="tel:+200000000001">كلّم فرع الورش</a></li>
        <li><h3>الميدان</h3><p>٣ ميدان الساعة. كل يوم من ١٠ لـ ١٠.</p><a href="tel:+200000000002">كلّم فرع الميدان</a></li>
      </ul>
    </section>
  </main>

  <footer class="end" id="ask"><p>اسأل عن أي صنف: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p><p>عُدّة، محل متخيل. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

~~~css css/nav.css
:root { --header-h: 72px; }

/* أي قفزة لـ #id، وأي Tab لعنصر برّه الشاشة، المتصفح بيسيبله المسافة دي فوق */
html { scroll-padding-top: calc(var(--header-h) + 16px); }

:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }

/* ---------- لينك التخطي: برّه الشاشة لحد ما ياخد focus ---------- */
.skip { position: absolute; top: -100px; inset-inline-start: 16px; z-index: 30; padding: 10px 22px; background: var(--ink); color: var(--page); font-weight: 700; }
.skip:focus { top: 12px; }

/* ---------- الهيدر ---------- */
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 32px;
  height: var(--header-h);
  padding-inline: max(20px, (100% - 1120px) / 2);
  background: var(--page);
  border-block-end: 4px solid var(--orange);
}
.logo { display: flex; align-items: center; gap: 10px; color: var(--ink); font-size: 28px; font-weight: 900; text-decoration: none; }

.nav__list { display: flex; gap: 4px; }
.nav__list a { display: block; padding: 8px 16px; color: var(--ink); font-weight: 700; text-decoration: none; }
.nav__list a:hover { background: var(--panel); color: var(--on-panel); }
.nav__list a[aria-current="page"] { box-shadow: inset 0 -4px var(--orange); }

/* ---------- المنيو الكبيرة: مفتوحة طول ما الماوس عليها أو الـ focus جواها ---------- */
.has-mega { position: relative; }
.has-mega > a::after { content: ""; display: inline-block; width: 9px; height: 9px; margin-inline-start: 10px; border: solid; border-width: 0 3px 3px 0; transform: translateY(-3px) rotate(45deg); }
.mega { display: none; position: absolute; top: 100%; inset-inline-start: 0; width: 440px; padding: 14px; background: var(--page); border: 3px solid var(--ink); }
.has-mega:hover .mega, .has-mega:focus-within .mega { display: block; }
.mega ul { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; }

.menu-btn { display: none; min-height: 44px; margin-inline-start: auto; padding: 0 20px; border: 3px solid var(--ink); background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.menu-btn[aria-expanded="true"] { background: var(--ink); color: var(--page); }

/* ---------- الموبايل: الزرار بيفتح، والحالة بتتقري من aria-expanded ---------- */
@media (max-width: 767px) {
  .menu-btn { display: block; }
  .nav { display: none; position: absolute; top: 100%; inset-inline: 0; max-height: calc(100vh - var(--header-h)); overflow-y: auto; padding: 12px 20px 20px; background: var(--page); border-block-end: 4px solid var(--orange); }
  .menu-btn[aria-expanded="true"] + .nav { display: block; }
  .nav__list { display: block; }
  .has-mega > a::after { display: none; }
  .mega { display: block; position: static; width: auto; padding: 0 16px; border: 0; }
}
~~~

~~~js js/nav.js
const button = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

const isOpen = () => button.getAttribute('aria-expanded') === 'true';
const setOpen = (open) => button.setAttribute('aria-expanded', String(open));

button.addEventListener('click', () => setOpen(!isOpen()));

// Escape بيقفل، والـ focus بيرجع للزرار. لو فضل على لينك جوه المنيو المقفولة، بيضيع
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    setOpen(false);
    button.focus();
  }
});

// اللينكات بتودّي لمكان في نفس الصفحة، فالمنيو لازم تتقفل بإيدك
nav.addEventListener('click', (e) => {
  if (e.target.closest('a')) setOpen(false);
});
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عُدّة | كل اللي الورشة محتاجاه</title>
  <link rel="stylesheet" href="css/shop.css">
  <link rel="stylesheet" href="css/nav.css">
  <script src="js/nav.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">اتخطى للمحتوى</a>

  <header class="header">
    <a class="logo" href="#main"><img src="images/logo.svg" alt="" width="48" height="48"> عُدّة</a>

    <button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="nav">القايمة</button>

    <nav class="nav" id="nav" aria-label="الرئيسية">
      <ul class="nav__list">
        <li><a href="#main" aria-current="page">الرئيسية</a></li>
        <li class="has-mega">
          <a href="#departments">الأقسام</a>
          <div class="mega">
            <ul>
              <li><a href="#drills">شنيور ومفكات</a></li>
              <li><a href="#hand">عدة يدوية</a></li>
              <li><a href="#paint">دهانات</a></li>
              <li><a href="#water">سباكة</a></li>
              <li><a href="#light">كهربا وإضاءة</a></li>
              <li><a href="#safe">أمان الشغل</a></li>
            </ul>
          </div>
        </li>
        <li><a href="#rent">تأجير</a></li>
        <li><a href="#branches">الفروع</a></li>
      </ul>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <img src="images/wall.svg" alt="حيطة عدة متعلّق عليها شاكوش ومفتاح ومنشار وحنفية وشنيور ورولة دهان" width="1200" height="440">
      <div class="hero__text">
        <h1>كل عدة ليها مكانها</h1>
        <p>ستة أقسام، و ٣٤٠٠ صنف، وحد فاهم على كل رف.</p>
        <p><a class="button" href="#departments">ابدأ من الأقسام</a></p>
      </div>
    </section>

    <section class="departments" aria-labelledby="departments">
      <h2 id="departments">الأقسام</h2>
      <article class="dep" id="drills">
        <img src="images/drills.svg" alt="شنيور" width="400" height="300">
        <div>
          <h3>شنيور ومفكات</h3>
          <p>شنيور ١٣ مللي بضربة، وبطاريتين، وشنطة فيها ٢٤ بنطة.</p>
          <p class="dep__price">من ٩٥٠ جنيه</p>
          <a href="#ask">شوف الشنيور كله</a>
        </div>
      </article>
      <article class="dep" id="hand">
        <img src="images/hand.svg" alt="مفتاح" width="400" height="300">
        <div>
          <h3>عدة يدوية</h3>
          <p>شواكيش ومفاتيح ومناشير، وكل يد متجرّبة في الورشة.</p>
          <p class="dep__price">من ٦٠ جنيه</p>
          <a href="#ask">شوف العدة اليدوية</a>
        </div>
      </article>
      <article class="dep" id="paint">
        <img src="images/paint.svg" alt="رولة" width="400" height="300">
        <div>
          <h3>دهانات</h3>
          <p>رولات وفُرش ومعجون، وبنخلطلك اللون من عيّنة.</p>
          <p class="dep__price">من ٤٥ جنيه</p>
          <a href="#ask">شوف الدهانات</a>
        </div>
      </article>
      <article class="dep" id="water">
        <img src="images/water.svg" alt="حنفية" width="400" height="300">
        <div>
          <h3>سباكة</h3>
          <p>حنفيات ومواسير ووصلات، والمقاس بالمللي على كل رف.</p>
          <p class="dep__price">من ٣٥ جنيه</p>
          <a href="#ask">شوف السباكة</a>
        </div>
      </article>
      <article class="dep" id="light">
        <img src="images/light.svg" alt="لمبة" width="400" height="300">
        <div>
          <h3>كهربا وإضاءة</h3>
          <p>لمبات LED وأسلاك ومفاتيح، وكلها بضمان سنة.</p>
          <p class="dep__price">من ٢٥ جنيه</p>
          <a href="#ask">شوف الكهربا</a>
        </div>
      </article>
      <article class="dep" id="safe">
        <img src="images/safe.svg" alt="جوانتي" width="400" height="300">
        <div>
          <h3>أمان الشغل</h3>
          <p>جوانتيات ونضارات وخوذ، بمقاسات رجالي وحريمي.</p>
          <p class="dep__price">من ٣٠ جنيه</p>
          <a href="#ask">شوف أدوات الأمان</a>
        </div>
      </article>
    </section>

    <section class="band" aria-labelledby="rent">
      <h2 id="rent">أجّر بدل ما تشتري</h2>
      <p>محتاج هيلتي يوم واحد؟ خده الصبح ورجّعه بالليل بـ ١٢٠ جنيه، والتأمين بيرجعلك كله.</p>
      <a href="#ask">اعرف شروط التأجير</a>
    </section>

    <section class="branches" aria-labelledby="branches">
      <h2 id="branches">الفروع</h2>
      <ul>
        <li><h3>الورش</h3><p>١٢ شارع الحدادين. كل يوم من ٨ لـ ٨.</p><a href="tel:+200000000001">كلّم فرع الورش</a></li>
        <li><h3>الميدان</h3><p>٣ ميدان الساعة. كل يوم من ١٠ لـ ١٠.</p><a href="tel:+200000000002">كلّم فرع الميدان</a></li>
      </ul>
    </section>
  </main>

  <footer class="end" id="ask"><p>اسأل عن أي صنف: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p><p>عُدّة، محل متخيل. © ٢٠٢٦</p></footer>
</body>
</html>
~~~

**هتشوف إيه:** حيطة عدة خضرا، وفوقها هيدر تحته خط برتقالي. الماوس أو الـ Tab على «الأقسام» بيفتح منيو فيها ٦ أقسام في عمودين. وعلى الموبايل اللينكات ورا زرار «القايمة».

**المنيو الكبيرة من غير JavaScript:** لما «الأقسام» ياخد focus، الـ [[<li>]] اللي حواليه بيبقى [[:focus-within]]، فالمنيو بتظهر. الـ Tab اللي بعده بيدخل على أول لينك جواها. ولما تعدّي آخر لينك، الـ focus بيخرج والمنيو بتتقفل لوحدها.

**ليه [[display: none]]:** المنيو المقفولة لازم تطلع من الـ Tab كمان. لو خبّيتها بـ [[opacity: 0]] بس، الـ Tab هيمشي على ٦ لينكات محدش شايفهم.

**لينك التخطي:** أول وقفة في الصفحة. من غيره، اللي بيستخدم الكيبورد بيعدّي على اللوجو و ٩ لينكات في كل صفحة قبل ما يوصل للكلام. وبيودّي على [[<main tabindex="-1">]]: الـ [[-1]] بتخلي الـ main يقبل focus من لينك، من غير ما يدخل في ترتيب الـ Tab.

**[[scroll-padding-top]]:** الهيدر لازق فوق وطوله 72. لما الـ focus يروح لعنصر برّه الشاشة، المتصفح بيعمل scroll عشان يبان، ومبيعرفش إن فيه هيدر مغطّي. السطر ده بيقوله سيب 88 فوق. ونفس السطر بيظبط القفز لـ [[#water]]: القسم وقف عند 88 بالظبط.

**الموبايل:** الحالة مكتوبة في مكان واحد، [[aria-expanded]] على الزرار. الـ CSS بيقرا منها ([[.menu-btn[aria-expanded="true"] + .nav]])، وقارئ الشاشة كمان. مفيش كلاس [[open]] ممكن يقول حاجة والـ attribute يقول حاجة تانية.

**ليه الـ focus بيرجع للزرار:** لو قفلت المنيو والـ focus على لينك جواها، اللينك بقى [[display: none]] ومكان الـ focus بيضيع. [[button.focus()]] بتسيب المستخدم في المكان اللي فتح منه.

**حلقة الـ focus بتتغيّر مع الخلفية:** [[--ring]] بني محروق على الفاتح (5.29:1)، وبرتقالي فاتح على الغامق (9.37:1). والمطلوب 3:1. ومكتوبة [[outline]] مش [[box-shadow]]، لأن الظل بيختفي في وضع التباين العالي بتاع ويندوز.

**حد الحل ده:** المنيو اللي بتفتح بـ CSS بس مبتتقفلش بـ Escape والماوس لسه عليها، وبند 1.4.13 بيطلبها. لو عايز البند كامل، خلّي «الأقسام» زرار بـ [[aria-expanded]] زي زرار الموبايل.

~~~text ترتيب الـ Tab على 1200 (Chrome 159، والماوس في الركن)
اتخطى للمحتوى → عُدّة → الرئيسية → الأقسام
→ شنيور ومفكات → عدة يدوية → دهانات → سباكة → كهربا وإضاءة → أمان الشغل    (جوه المنيو)
→ تأجير → الفروع → ابدأ من الأقسام → ٦ لينكات أقسام → التأجير → الفرعين → التليفون
~~~

**بداية كل عنصر أخد focus وانت طالع بـ Shift+Tab، والهيدر آخره عند 72:**

|  | ١ | ٢ | ٣ | ٤ | ٥ | ٦ | ٧ | ٨ | ٩ | ١٠ |
|---|---|---|---|---|---|---|---|---|---|---|
| مع [[scroll-padding-top]] | 535 | 535 | 222 | 412 | 412 | 412 | 412 | 412 | 412 | 395 |
| من غيره | 535 | 535 | 222 | 368 | **0** | 368 | **0** | 368 | **0** | 351 |

التلاتة اللي عند 0 كانوا ورا الهيدر بالكامل: الـ focus عليهم ومحدش شايفه. وده بند WCAG 2.4.11.` },
        { lvl: "كبير",
          dir: "smile-booking",
          t: R`صفحة حجز لعيادة أسنان متخيلة «ابتسامة» من غير عوائق`,
          site: 1,
          pic: "smile-booking",
          what: R`نفس عيادة «ابتسامة» اللي في وحدة position، ودي صفحة الحجز بتاعتها. الهيدر والهيرو والخدمات والأسئلة جاهزين. وكل حاجة بتتحرك عليك:
• **قبل وبعد:** صورتين فوق بعض، وفوقهم [[<input type="range">]] شفاف. بيكتب [[--pos]]، والصورة اللي فوق مقصوصة بـ [[clip-path: inset(0 0 0 var(--pos))]]. فالأسهم وقارئ الشاشة شغالين لوحدهم.
• **فورم الحجز:** الاسم، والموبايل، والخدمة، والميعاد. رسايل بكلامك، كل واحدة مربوطة بخانتها بـ [[aria-describedby]]، والخانة الغلط عليها [[aria-invalid]]، والـ focus بيروح لأول غلطة.
• **نافذة تأكيد** بـ [[showModal()]]، والـ focus بيرجع للزرار اللي فتحها. وبعد التأكيد رسالة في [[role="status"]].
• **الثيم الغامق:** كل ألوان الصفحة متغيرات في [[theme.css]]، وانت بتكتب قيمها الغامقة.
الملفات: [[css/booking.css]] و [[js/booking.js]]، وتلات أماكن معلّمة في [[index.html]].`,
          tree: R`smile-booking/ | فولدر الصفحة
  index.html | الصفحة. جاهزة، وانت بتملا التلات أماكن اللي عليهم تعليق
  css/ | ملفات الشكل، في ملفين | الأول هوية العيادة وبيتشارك مع باقي صفحاتها، والتاني لصفحة الحجز بس
    theme.css | ألوان العيادة والهيدر والأقسام والزراير. جاهز ومتلمسهوش
    booking.css | القيم الغامقة، والسلايدر، والفورم، والنافذة. انت اللي بتعمله
  js/ | السكربت
    booking.js | الثيم والسلايدر والفورم والنافذة. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    brush.svg | الفرشة
    before.svg | قبل التبييض
    after.svg | بعد التبييض
    logo.svg | اللوجو`,
          ready: R`الصفحة جاهزة ما عدا التلات أماكن. وفي [[theme.css]] هتلاقي [[.button]] و [[.button--quiet]] جاهزين لأي زرار تعمله. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>احجز ميعادك | عيادة ابتسامة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/booking.css">
  <script src="js/booking.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">اتخطى للمحتوى</a>

  <header class="header">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="44" height="44"> ابتسامة</a>
    <nav aria-label="أقسام الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#results">قبل وبعد</a>
      <a href="#faq">أسئلة</a>
      <a href="#book">احجز</a>
    </nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <h1>ميعادك في دقيقة</h1>
      <p>اختار الخدمة واليوم، وإحنا نكلّمك نأكد. من غير دفع دلوقتي.</p>
      <a class="button button--sun" href="#book">احجز دلوقتي</a>
      <img src="images/brush.svg" alt="" width="1000" height="260">
    </section>

    <section class="section" aria-labelledby="services">
      <h2 id="services">الخدمات</h2>
      <ul class="services">
        <li><h3>كشف</h3><p>كشف كامل وأشعة، والدكتور بيوريك الصورة على الشاشة.</p><b>٣٠٠ جنيه</b></li>
        <li><h3>تنضيف</h3><p>إزالة الجير وتلميع في زيارة واحدة، ٤٠ دقيقة.</p><b>٥٠٠ جنيه</b></li>
        <li><h3>تبييض</h3><p>من درجتين لأربعة أفتح، وبنقيسها قدامك بدليل ألوان.</p><b>٢٥٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="section section--navy" aria-labelledby="results">
      <h2 id="results">قبل وبعد التبييض</h2>
      <!-- ١. السلايدر: صورتين فوق بعض و input من نوع range فوقهم -->
    </section>

    <section class="section" aria-labelledby="faq">
      <h2 id="faq">أسئلة</h2>
      <details><summary>التبييض بيوجع؟</summary><p>ممكن حساسية يوم أو اتنين، وبنستخدم جل مهدّي.</p></details>
      <details><summary>لو اتأخرت على الميعاد؟</summary><p>بنستناك ربع ساعة. بعد كده بنديك أقرب ميعاد فاضي في نفس اليوم.</p></details>
      <details><summary>ينفع أقسّط؟</summary><p>التقويم بس، على ٦ أو ١٢ شهر.</p></details>
    </section>

    <section class="section section--book" aria-labelledby="book">
      <h2 id="book">احجز ميعادك</h2>
      <!-- ٢. الفورم: الاسم، والموبايل، والخدمة، والميعاد -->
    </section>
  </main>

  <footer class="end"><p>١٤ شارع النخيل، قدام الجنينة. © ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p></footer>

  <!-- ٣. نافذة التأكيد، ومنطقة رسالة «اتحجز» -->
</body>
</html>
~~~

~~~css css/theme.css
/* جاهز، ومتلمسهوش: ألوان العيادة وشكل الصفحة. كل الألوان متغيرات، وقيمها الغامقة شغلك في booking.css */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, p, ul, fieldset { margin: 0; }
ul { padding: 0; list-style: none; }
img { display: block; max-width: 100%; height: auto; }

:root {
  --header-h: 68px;
  --page: #ffffff; --ink: #12305a; --soft: #465c7c; --tint: #eaf5fc; --edge: #6f86a3;
  --red: #c42233; --navy: #12305a; --sun: #ffc533;
  --ring: #2456c7; --error: #b3152a; --done: #0f5c33;
}

html { scroll-padding-top: calc(var(--header-h) + 16px); }
body { background: var(--page); color: var(--ink); font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.7rem, 1.2rem + 6vw, 6.2rem); font-weight: 900; line-height: 1.1; }
h2 { margin-block-end: 20px; font-size: clamp(1.8rem, 1.4rem + 1.8vw, 3rem); line-height: 1.3; }
h3 { font-size: 26px; line-height: 1.4; }
main:focus { outline: none; }

.skip { position: absolute; top: -100px; inset-inline-start: 16px; z-index: 30; padding: 8px 20px; background: var(--ink); color: var(--page); font-weight: 700; }
.skip:focus { top: 14px; }

.header { position: sticky; top: 0; z-index: 20; display: flex; align-items: center; gap: 8px 28px; min-height: var(--header-h); padding: 6px max(16px, (100% - 1100px) / 2); background: var(--page); border-block-end: 4px solid var(--red); }
.brand { display: flex; align-items: center; gap: 8px; color: inherit; font-size: 25px; font-weight: 900; text-decoration: none; }
.header nav { display: flex; gap: 4px 20px; margin-inline-start: auto; }
.header nav a { color: inherit; font-weight: 700; }
.theme { min-height: 44px; padding: 0 16px; border: 2px solid var(--edge); border-radius: 22px; background: none; color: inherit; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
.theme[aria-pressed="true"] { background: var(--ink); color: var(--page); }
@media (max-width: 767px) { .header nav { display: none; } .theme { margin-inline-start: auto; } }

.hero { overflow: hidden; padding: clamp(36px, 6vw, 68px) 16px 0; background: var(--red); color: #ffffff; text-align: center; }
.hero p { margin-block: 14px 24px; font-size: clamp(1.1rem, 1rem + 0.5vw, 1.4rem); }
.hero img { width: min(1000px, 130%); max-width: none; margin: 28px auto -14px; }
@media (max-width: 767px) { .hero img { margin-inline: -30% -10%; } }

.button { display: inline-block; min-height: 52px; padding: 10px 34px; border: 0; border-radius: 26px; background: var(--red); color: #ffffff; font: inherit; font-size: 20px; font-weight: 800; text-decoration: none; cursor: pointer; }
.button--sun { background: var(--sun); color: #12305a; }
.button--quiet { background: none; color: var(--ink); box-shadow: inset 0 0 0 2px var(--edge); }

.section { padding: clamp(44px, 7vw, 84px) max(16px, (100% - 1100px) / 2); }
.section--navy { background: var(--navy); color: #ffffff; }
.section--book { background: var(--tint); }

.services li { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 2px 24px; padding-block: 18px; border-block-end: 2px solid var(--edge); }
.services p { grid-row: 2; grid-column: 1 / -1; color: var(--soft); }
.services b { font-size: 23px; }

details { padding-block: 14px; border-block-end: 2px solid var(--edge); }
summary { font-size: 20px; font-weight: 700; cursor: pointer; }
.end { padding: 24px 16px; background: var(--navy); color: #ffffff; text-align: center; }
~~~

~~~svg images/brush.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" width="1000" height="260"><g transform="rotate(-4 500 130)"><path d="M52 154H310Q340 154 372 140L444 132H920Q962 132 962 168Q962 204 920 204H444L372 196Q340 188 310 188H52Q34 188 34 171Q34 154 52 154Z" fill="#ffc533"/><path d="M560 146H900V160H560Z" fill="#ffe08f"/><path d="M70 96h18l-2 62h-14Z" fill="#eaf5fc"/><path d="M94 96h18l-2 62h-14Z" fill="#2fa9c4"/><path d="M118 96h18l-2 62h-14Z" fill="#eaf5fc"/><path d="M142 96h18l-2 62h-14Z" fill="#2fa9c4"/><path d="M166 96h18l-2 62h-14Z" fill="#eaf5fc"/><path d="M190 96h18l-2 62h-14Z" fill="#2fa9c4"/><path d="M214 96h18l-2 62h-14Z" fill="#eaf5fc"/><path d="M238 96h18l-2 62h-14Z" fill="#2fa9c4"/><path d="M262 96h18l-2 62h-14Z" fill="#eaf5fc"/><path d="M64 98C60 60 92 52 108 66C116 34 156 34 166 62C182 38 220 42 226 68C250 52 290 58 286 98Q176 112 64 98Z" fill="#fff"/><path d="M80 84C100 70 118 92 140 76C160 62 178 92 202 76C222 64 244 88 272 80" fill="none" stroke="#2fa9c4" stroke-width="9" stroke-linecap="round"/></g></svg>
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
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[smile-booking.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd smile-booking
mkdir js
ni css/booking.css, js/booking.js
code .
~~~

~~~bash
cd smile-booking
mkdir js
touch css/booking.css js/booking.js
code .
~~~

**٣. امشي بالترتيب ده:**

- الـ HTML بتاع التلات أماكن من غير أي شكل، وجرّبه بالـ Tab.
- السلايدر.
- الفورم: الأول الرسايل من غير نافذة، وبعد ما تظبط زوّد النافذة.
- رسالة النجاح.
- الثيم الغامق في الآخر.

**٤. احجز مرة كاملة والماوس بعيد.** Tab و Shift+Tab والأسهم و Space و Enter و Escape بس. ولو وقفت في حتة، دي أول حاجة تتصلح.

**٥. وبعدها axe و Lighthouse في الثيمين.** هما بيمسكوا الاسم الناقص والعلاقة المكسورة. وتجربتك انت بتمسك الباقي.`,
          done: R`الحجز كله بيخلص بالكيبورد. والسلايدر بيتحرك بالأسهم، وقارئ الشاشة بياخد «٥٢٪ قبل، ٤٨٪ بعد» بدل رقم لوحده. وفورم فاضي بيطلّع ٤ رسايل مع بعض والـ focus على الاسم. و Escape بيقفل النافذة و [[document.activeElement]] هو زرار «احجز»، ومفيش رسالة نجاح. و axe صفر مشاكل و Lighthouse Accessibility ‏100 في الثيمين. وكل كلام 4.5:1 أو أكتر.`,
          ext: R`زوّد [[prefers-contrast: more]] بألوان أغمق. وجرّب الصفحة بـ [[forced-colors: active]] (التباين العالي في ويندوز) وصلّح أي حاجة اختفت. واكتب صفحة «إعلان الـ accessibility» فيها اللي اتعمل واللي لسه.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>احجز ميعادك | عيادة ابتسامة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/booking.css">
  <script src="js/booking.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">اتخطى للمحتوى</a>

  <header class="header">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="44" height="44"> ابتسامة</a>
    <nav aria-label="أقسام الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#results">قبل وبعد</a>
      <a href="#faq">أسئلة</a>
      <a href="#book">احجز</a>
    </nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <h1>ميعادك في دقيقة</h1>
      <p>اختار الخدمة واليوم، وإحنا نكلّمك نأكد. من غير دفع دلوقتي.</p>
      <a class="button button--sun" href="#book">احجز دلوقتي</a>
      <img src="images/brush.svg" alt="" width="1000" height="260">
    </section>

    <section class="section" aria-labelledby="services">
      <h2 id="services">الخدمات</h2>
      <ul class="services">
        <li><h3>كشف</h3><p>كشف كامل وأشعة، والدكتور بيوريك الصورة على الشاشة.</p><b>٣٠٠ جنيه</b></li>
        <li><h3>تنضيف</h3><p>إزالة الجير وتلميع في زيارة واحدة، ٤٠ دقيقة.</p><b>٥٠٠ جنيه</b></li>
        <li><h3>تبييض</h3><p>من درجتين لأربعة أفتح، وبنقيسها قدامك بدليل ألوان.</p><b>٢٥٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="section section--navy" aria-labelledby="results">
      <h2 id="results">قبل وبعد التبييض</h2>
      <!-- «قبل» على الشمال في أي لغة، فالاتجاه هنا ثابت -->
      <div class="compare" dir="ltr" style="--pos: 50%">
        <img src="images/before.svg" alt="السنان قبل التبييض: لونها أصفر" width="800" height="420">
        <img class="compare__after" src="images/after.svg" alt="نفس السنان بعد التبييض: لونها أبيض" width="800" height="420">
        <input class="compare__range" id="range" type="range" min="0" max="100" value="50" aria-label="الخط بين قبل وبعد" aria-valuetext="٥٠٪ قبل، ٥٠٪ بعد">
      </div>
    </section>

    <section class="section" aria-labelledby="faq">
      <h2 id="faq">أسئلة</h2>
      <details><summary>التبييض بيوجع؟</summary><p>ممكن حساسية يوم أو اتنين، وبنستخدم جل مهدّي.</p></details>
      <details><summary>لو اتأخرت على الميعاد؟</summary><p>بنستناك ربع ساعة. بعد كده بنديك أقرب ميعاد فاضي في نفس اليوم.</p></details>
      <details><summary>ينفع أقسّط؟</summary><p>التقويم بس، على ٦ أو ١٢ شهر.</p></details>
    </section>

    <section class="section section--book" aria-labelledby="book">
      <h2 id="book">احجز ميعادك</h2>
      <form class="form" id="form" novalidate>
        <p>كل الخانات مطلوبة.</p>

        <div class="field">
          <label for="name">الاسم</label>
          <input id="name" name="name" type="text" autocomplete="name" required aria-describedby="name-error">
          <p class="error" id="name-error"></p>
        </div>

        <div class="field">
          <label for="phone">الموبايل</label>
          <input id="phone" name="phone" type="tel" autocomplete="tel" required pattern="01[0-9]{9}" aria-describedby="phone-hint phone-error">
          <p class="hint" id="phone-hint">١١ رقم، وأوله 01</p>
          <p class="error" id="phone-error"></p>
        </div>

        <div class="field">
          <label for="service">الخدمة</label>
          <select id="service" name="service" required aria-describedby="service-error">
            <option value="">اختار</option>
            <option>كشف</option>
            <option>تنضيف</option>
            <option>تبييض</option>
          </select>
          <p class="error" id="service-error"></p>
        </div>

        <fieldset class="field" aria-describedby="time-error">
          <legend>الميعاد</legend>
          <div class="mouth">
            <label class="tooth"><input type="radio" name="time" value="السبت ١١ الصبح" required> السبت<br>١١ الصبح</label>
            <label class="tooth"><input type="radio" name="time" value="الأحد ٦ المغرب"> الأحد<br>٦ المغرب</label>
            <label class="tooth"><input type="radio" name="time" value="الاتنين ١ الضهر"> الاتنين<br>١ الضهر</label>
            <label class="tooth"><input type="radio" name="time" value="التلات ٨ بالليل"> التلات<br>٨ بالليل</label>
            <label class="tooth"><input type="radio" name="time" value="الأربع ٤ العصر"> الأربع<br>٤ العصر</label>
            <label class="tooth"><input type="radio" name="time" value="الخميس ٢ الضهر"> الخميس<br>٢ الضهر</label>
          </div>
          <p class="error" id="time-error"></p>
        </fieldset>

        <button class="button" id="submit">احجز</button>
      </form>
    </section>
  </main>

  <footer class="end"><p>١٤ شارع النخيل، قدام الجنينة. © ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p></footer>

  <dialog class="dialog" id="confirm" aria-labelledby="confirm-title">
    <h2 id="confirm-title">الكلام ده مظبوط؟</h2>
    <p id="confirm-text"></p>
    <form method="dialog">
      <button class="button" value="yes">أكّد الحجز</button>
      <button class="button button--quiet" value="no">ارجع عدّل</button>
    </form>
  </dialog>

  <!-- فاضي وموجود من الأول، عشان قارئ الشاشة يكون بيراقبه لما الرسالة تيجي -->
  <div class="toast" id="toast" role="status"></div>
</body>
</html>
~~~

~~~css css/booking.css
/* ---------- ١. القيم الغامقة: نفس الأسامي، فباقي الـ css زي ما هو ---------- */
:root[data-theme="dark"] {
  --page: #0d1b2e; --ink: #edf3fa; --soft: #b4c4d8; --tint: #14273f; --edge: #7f97b5;
  --red: #b51e2e; --navy: #081322;
  --ring: #ffd76a; --error: #ff9da6; --done: #a8efc6;
}

/* ---------- ٢. حلقة الـ focus: لون واحد للصفحة، ولون تاني فوق الأقسام الغامقة ---------- */
:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }
.hero :focus-visible { outline-color: #ffffff; }

/* ---------- ٣. قبل وبعد: الـ range شفاف وفوق الصورة كلها ---------- */
.compare { position: relative; display: grid; max-width: 800px; margin-inline: auto; }
.compare img { grid-area: 1 / 1; width: 100%; }
.compare__after { clip-path: inset(0 0 0 var(--pos)); }
.compare::after { content: ""; position: absolute; inset-block: 0; left: var(--pos); width: 6px; background: var(--sun); transform: translateX(-50%); pointer-events: none; }
.compare__range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
/* الـ range شفاف، فالحلقة بتاعته مش هتبان. بنرسمها على الصندوق */
.compare:has(.compare__range:focus-visible) { outline: 4px solid var(--sun); outline-offset: 4px; }

/* ---------- ٤. الفورم ---------- */
.form { display: grid; gap: 22px; max-width: 760px; }
.field { display: grid; gap: 6px; min-width: 0; padding: 0; border: 0; }
.field > label, legend { padding: 0; font-size: 20px; font-weight: 700; }
.field > input, .field > select { width: min(420px, 100%); height: 52px; padding-inline: 14px; border: 2px solid var(--edge); border-radius: 0; background: var(--page); color: var(--ink); font: inherit; }
.field > [aria-invalid="true"] { border: 3px solid var(--error); }
.hint { color: var(--soft); font-size: 16px; }
.error { color: var(--error); font-weight: 700; }
.error:empty { display: none; }

/* المواعيد: سنان في بُق مفتوح. الـ radio الحقيقي جوه السنة */
.mouth { display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 6px; padding: 22px 18px 34px; border-radius: 28px 28px 90px 90px; background: #7c1020; }
.tooth { display: grid; justify-items: center; gap: 6px; padding: 14px 6px 18px; border-radius: 12px 12px 34px 34px; background: #ffffff; color: #12305a; font-weight: 700; line-height: 1.4; text-align: center; cursor: pointer; }
.tooth input { width: 24px; height: 24px; margin: 0; accent-color: #12305a; }
.tooth:has(:checked) { background: var(--sun); }
.tooth:has(:focus-visible) { outline: 4px solid #ffffff; outline-offset: 3px; }
.tooth input:focus-visible { outline: 2px solid #12305a; outline-offset: 2px; }
.form .button { justify-self: start; }

/* ---------- ٥. نافذة التأكيد والرسالة ---------- */
.dialog { max-width: min(460px, 100% - 32px); padding: 28px; border: 0; border-top: 10px solid var(--red); background: var(--page); color: var(--ink); }
.dialog::backdrop { background: rgb(8 19 34 / 0.7); }
.dialog h2 { font-size: 28px; }
.dialog form { display: flex; flex-wrap: wrap; gap: 12px; margin-block-start: 24px; }

.toast { position: fixed; bottom: 20px; inset-inline: 16px; z-index: 40; width: fit-content; margin-inline: auto; padding: 14px 26px; border: 3px solid currentColor; background: var(--page); color: var(--done); font-weight: 800; }
.toast:empty { display: none; }
~~~

~~~js js/booking.js
const get = (id) => document.getElementById(id);

// ---------- الثيم ----------
get('theme').addEventListener('click', (e) => {
  const dark = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', String(dark));
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
});

// ---------- قبل وبعد: الرقم للصورة، والكلام لقارئ الشاشة ----------
const range = get('range');
range.addEventListener('input', () => {
  const before = Number(range.value);
  range.parentElement.style.setProperty('--pos', before + '%');
  range.setAttribute('aria-valuetext', $__bt$__{before.toLocaleString('ar-EG')}٪ قبل، $__{(100 - before).toLocaleString('ar-EG')}٪ بعد$__bt);
});

// ---------- الفورم ----------
const form = get('form');
const fields = [get('name'), get('phone'), get('service')];
const times = [...form.elements.time];

const messages = {
  name: () => 'اكتب اسمك.',
  phone: (field) => (field.validity.valueMissing ? 'اكتب رقم الموبايل.' : 'الرقم لازم يكون ١١ رقم وأوله 01.'),
  service: () => 'اختار الخدمة.',
};

// بيكتب الرسالة تحت الخانة ويعلّمها. ولو الخانة سليمة بيشيل الاتنين
function check(field) {
  const ok = field.checkValidity();
  get(field.id + '-error').textContent = ok ? '' : messages[field.id](field);
  field.setAttribute('aria-invalid', String(!ok));
  return ok;
}

function checkTime() {
  const ok = times.some((time) => time.checked);
  get('time-error').textContent = ok ? '' : 'اختار ميعاد.';
  times.forEach((time) => time.setAttribute('aria-invalid', String(!ok)));
  return ok;
}

// اللي كاتب بلوحة مفاتيح عربي: ٠١٠ تبقى 010
get('phone').addEventListener('change', (e) => {
  e.target.value = e.target.value.replace(/[٠-٩]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)).replace(/\s/g, '');
});

// الخانة اللي اتعلّمت غلط بتتفحص تاني أول ما تتغيّر، فالرسالة بتختفي لما الغلط يتصلح
for (const field of fields) field.addEventListener('change', () => { if (field.hasAttribute('aria-invalid')) check(field); });
for (const time of times) time.addEventListener('change', () => { if (time.hasAttribute('aria-invalid')) checkTime(); });

const dialog = get('confirm');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const wrong = fields.filter((field) => !check(field));      // filter بيعدّي على كلهم، فكل الرسايل بتظهر مع بعض
  if (!checkTime()) wrong.push(times[0]);
  if (wrong.length) { wrong[0].focus(); return; }

  const data = new FormData(form);
  get('confirm-text').textContent = $__bt$__{data.get('name')}، $__{data.get('service')} يوم $__{data.get('time')}. هنكلّمك على $__{data.get('phone')}.$__bt;
  get('toast').textContent = '';
  dialog.returnValue = '';                                    // امسح إجابة الحجز اللي فات، عشان Escape يبقى «لأ» في كل المتصفحات
  dialog.showModal();
});

dialog.addEventListener('close', () => {
  if (dialog.returnValue !== 'yes') return;
  get('toast').textContent = 'اتحجز ميعادك. هنكلّمك نأكد.';
  form.reset();
  for (const field of [...fields, ...times]) field.removeAttribute('aria-invalid');
});
~~~

~~~view 800 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>احجز ميعادك | عيادة ابتسامة</title>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/booking.css">
  <script src="js/booking.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">اتخطى للمحتوى</a>

  <header class="header">
    <a class="brand" href="#main"><img src="images/logo.svg" alt="" width="44" height="44"> ابتسامة</a>
    <nav aria-label="أقسام الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#results">قبل وبعد</a>
      <a href="#faq">أسئلة</a>
      <a href="#book">احجز</a>
    </nav>
    <button type="button" class="theme" id="theme" aria-pressed="false">الوضع الغامق</button>
  </header>

  <main id="main" tabindex="-1">
    <section class="hero">
      <h1>ميعادك في دقيقة</h1>
      <p>اختار الخدمة واليوم، وإحنا نكلّمك نأكد. من غير دفع دلوقتي.</p>
      <a class="button button--sun" href="#book">احجز دلوقتي</a>
      <img src="images/brush.svg" alt="" width="1000" height="260">
    </section>

    <section class="section" aria-labelledby="services">
      <h2 id="services">الخدمات</h2>
      <ul class="services">
        <li><h3>كشف</h3><p>كشف كامل وأشعة، والدكتور بيوريك الصورة على الشاشة.</p><b>٣٠٠ جنيه</b></li>
        <li><h3>تنضيف</h3><p>إزالة الجير وتلميع في زيارة واحدة، ٤٠ دقيقة.</p><b>٥٠٠ جنيه</b></li>
        <li><h3>تبييض</h3><p>من درجتين لأربعة أفتح، وبنقيسها قدامك بدليل ألوان.</p><b>٢٥٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="section section--navy" aria-labelledby="results">
      <h2 id="results">قبل وبعد التبييض</h2>
      <!-- «قبل» على الشمال في أي لغة، فالاتجاه هنا ثابت -->
      <div class="compare" dir="ltr" style="--pos: 50%">
        <img src="images/before.svg" alt="السنان قبل التبييض: لونها أصفر" width="800" height="420">
        <img class="compare__after" src="images/after.svg" alt="نفس السنان بعد التبييض: لونها أبيض" width="800" height="420">
        <input class="compare__range" id="range" type="range" min="0" max="100" value="50" aria-label="الخط بين قبل وبعد" aria-valuetext="٥٠٪ قبل، ٥٠٪ بعد">
      </div>
    </section>

    <section class="section" aria-labelledby="faq">
      <h2 id="faq">أسئلة</h2>
      <details><summary>التبييض بيوجع؟</summary><p>ممكن حساسية يوم أو اتنين، وبنستخدم جل مهدّي.</p></details>
      <details><summary>لو اتأخرت على الميعاد؟</summary><p>بنستناك ربع ساعة. بعد كده بنديك أقرب ميعاد فاضي في نفس اليوم.</p></details>
      <details><summary>ينفع أقسّط؟</summary><p>التقويم بس، على ٦ أو ١٢ شهر.</p></details>
    </section>

    <section class="section section--book" aria-labelledby="book">
      <h2 id="book">احجز ميعادك</h2>
      <form class="form" id="form" novalidate>
        <p>كل الخانات مطلوبة.</p>

        <div class="field">
          <label for="name">الاسم</label>
          <input id="name" name="name" type="text" autocomplete="name" required aria-describedby="name-error">
          <p class="error" id="name-error"></p>
        </div>

        <div class="field">
          <label for="phone">الموبايل</label>
          <input id="phone" name="phone" type="tel" autocomplete="tel" required pattern="01[0-9]{9}" aria-describedby="phone-hint phone-error">
          <p class="hint" id="phone-hint">١١ رقم، وأوله 01</p>
          <p class="error" id="phone-error"></p>
        </div>

        <div class="field">
          <label for="service">الخدمة</label>
          <select id="service" name="service" required aria-describedby="service-error">
            <option value="">اختار</option>
            <option>كشف</option>
            <option>تنضيف</option>
            <option>تبييض</option>
          </select>
          <p class="error" id="service-error"></p>
        </div>

        <fieldset class="field" aria-describedby="time-error">
          <legend>الميعاد</legend>
          <div class="mouth">
            <label class="tooth"><input type="radio" name="time" value="السبت ١١ الصبح" required> السبت<br>١١ الصبح</label>
            <label class="tooth"><input type="radio" name="time" value="الأحد ٦ المغرب"> الأحد<br>٦ المغرب</label>
            <label class="tooth"><input type="radio" name="time" value="الاتنين ١ الضهر"> الاتنين<br>١ الضهر</label>
            <label class="tooth"><input type="radio" name="time" value="التلات ٨ بالليل"> التلات<br>٨ بالليل</label>
            <label class="tooth"><input type="radio" name="time" value="الأربع ٤ العصر"> الأربع<br>٤ العصر</label>
            <label class="tooth"><input type="radio" name="time" value="الخميس ٢ الضهر"> الخميس<br>٢ الضهر</label>
          </div>
          <p class="error" id="time-error"></p>
        </fieldset>

        <button class="button" id="submit">احجز</button>
      </form>
    </section>
  </main>

  <footer class="end"><p>١٤ شارع النخيل، قدام الجنينة. © ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p></footer>

  <dialog class="dialog" id="confirm" aria-labelledby="confirm-title">
    <h2 id="confirm-title">الكلام ده مظبوط؟</h2>
    <p id="confirm-text"></p>
    <form method="dialog">
      <button class="button" value="yes">أكّد الحجز</button>
      <button class="button button--quiet" value="no">ارجع عدّل</button>
    </form>
  </dialog>

  <!-- فاضي وموجود من الأول، عشان قارئ الشاشة يكون بيراقبه لما الرسالة تيجي -->
  <div class="toast" id="toast" role="status"></div>
</body>
</html>
~~~

**هتشوف إيه:** هيرو أحمر وفرشة سنان صفرا كبيرة. وتحت قسم كحلي فيه بُق نصه أصفر ونصه أبيض وخط بينهم بتسحبه. وفي الآخر الفورم، ومواعيده سنان في بُق مفتوح: اللي تختاره بيبقى أصفر.

**السلايدر ببلاش:** المتصفح عنده سلايدر كامل، [[<input type="range">]]. بيتحرك بالأسهم و Home و End وباللمس، وقارئ الشاشة عارفه. فبنخليه شفاف ونفرده على الصورة كلها، والرسمة هي اللي بتبان. وحاجتين لازم تتعمل بإيدك:

- **[[aria-valuetext]]:** من غيره القارئ بيقول «50». معاه بيقول «٥٠٪ قبل، ٥٠٪ بعد».
- **حلقة الـ focus:** العنصر شفاف، فحلقته شفافة كمان. [[.compare:has(:focus-visible)]] بترسمها على الصندوق.

**رسايل الفورم:**

- **[[novalidate]]:** بيقفل فقاعة المتصفح، و [[checkValidity()]] و [[validity]] لسه شغالين. فالقواعد مكتوبة في الـ HTML ([[required]] و [[pattern]])، والكلام بتاعك.
- **[[aria-describedby="phone-hint phone-error"]]:** لما الـ focus يقف على الموبايل، القارئ بيقول الاسم، وبعده التلميح، وبعده الغلط.
- **[[aria-invalid]]:** بيقول إن الخانة غلط. والحد الأحمر بييجي من نفس الـ attribute.
- **كل الغلطات مع بعض:** [[fields.filter]] بيعدّي على الخانات كلها. لو وقفت عند أول غلطة، المستخدم هيبعت الفورم ٤ مرات.
- **الرسالة بتختفي أول ما الغلط يتصلح:** عشان كده [[change]] بيفحص تاني، بس الخانة اللي اتعلّمت قبل كده. اللي لسه بيكتب أول مرة محدش بيزعّقله.
- **أرقام عربي:** لوحة المفاتيح العربي بتكتب «٠١٠»، والـ [[pattern]] عايز [[01]]. السكربت بيحوّلها بدل ما يقول للمستخدم غلطان.

**المواعيد radios حقيقية:** السنة [[<label>]] وجواها الـ radio. الـ Tab بيقف على المجموعة مرة واحدة والأسهم بتتنقل، و [[<fieldset>]] و [[<legend>]] بيقولوا «الميعاد» قبل الاختيارات. والشكل من [[:has(:checked)]].

**النافذة:** [[showModal()]] بتعمل ٤ حاجات كنت هتكتبهم بإيدك: الـ focus بيدخل، واللي ورا مبيتوصلوش، و Escape بيقفل، والـ focus بيرجع لزرار «احجز». و [[<form method="dialog">]] بيقفلها ويحط [[value]] الزرار في [[returnValue]].

**ليه [[dialog.returnValue = '']] قبل الفتح:** بعد أول حجز بتبقى قيمتها [[yes]]. ومواصفة HTML بتقول إن القفل بـ Escape مبيغيّرهاش، يعني تاني مرة تفتح وتدوس Escape ممكن تتحسب «أكّد». Chrome 159 بيفضّيها لوحده وقت الـ Escape (اتجرّب)، بس السطر ده بيضمنها في أي متصفح.

**الـ toast:** [[role="status"]] فاضي من أول الصفحة، والرسالة بتتكتب فيه بعد «أكّد». نفس فكرة مشروع التنبيهات.

**حجز كامل بالكيبورد (Chrome 159):**

| الحركة | النتيجة |
|---|---|
| السلايدر: سهم مرتين | القيمة 52، «٥٢٪ قبل، ٤٨٪ بعد» |
| End | القيمة 100، «١٠٠٪ قبل، ٠٪ بعد» |
| Enter على «احجز» والفورم فاضي | ٤ رسايل، والـ focus على الاسم |
| الموبايل «0123» و Enter | «الرقم لازم يكون ١١ رقم وأوله 01.»، والـ focus على الموبايل |
| الموبايل «٠١٠٠٠٠٠٠٠٠٠» | اتحوّل [[01000000000]]، والرسالة اختفت |
| Enter على «احجز» بعد ما كله اتصلح | النافذة: «منى، كشف يوم الأحد ٦ المغرب. هنكلّمك على 01000000000.»، والـ focus على «أكّد الحجز» |
| Escape | النافذة اتقفلت، والـ focus على «احجز»، ومفيش رسالة نجاح |
| Enter، و Enter على «أكّد الحجز» | «اتحجز ميعادك. هنكلّمك نأكد.»، والفورم فضي |
| Tab جوه النافذة | بيلف بين الزرارين وشريط المتصفح. مفيش عنصر من الصفحة اللي ورا بياخد focus |

axe في الثيمين: صفر. و Lighthouse 13.9.1 ‏Accessibility: ‏100 في الاتنين. والتباين اتقاس لكل كلام في الصفحة من البكسلات نفسها على 1200 و 390 في الثيمين: مفيش ولا كلمة تحت المطلوب.

**اللي متجربش هنا:** قارئ شاشة حقيقي، والحجز نفسه مبيتبعتش لحد. في موقع حقيقي [[submit]] هيبعت لسيرفر، ومحتاج رسالة تالتة: «مقدرناش نوصل، جرّب تاني».` },
        { lvl: "فكرة",
          dir: "fix-a-site",
          t: R`صلّح موقع حقيقي (بإذن صاحبه)`,
          site: 1,
          pic: "fix-a-site",
          what: R`اختار موقع صغير لحد تعرفه (محل، أو جمعية، أو مشروع صاحبك) أو موقع قديم ليك، واعمل لستة بكل مشكلة accessibility فيه: أزرار من غير اسم، وتباين، و focus مختفي، ومنيو مبتتفتحش بالكيبورد. وصلّح أهم ٥ بـ pull request أو نسخة محلية. ولو مفيش موقع قدامك دلوقتي، الملفات الجاهزة فيها موقع جمعية «ونس» للتبنّي (متخيلة): شكله حلو، وفيه ٧ مشاكل.`,
          tree: R`fix-a-site/ | فولدر المراجعة
  broken.html | الموقع قبل التصليح. جاهز، وسيبه زي ما هو | من غير نسخة قديمة مش هتعرف تقارن ولا تقيس الفرق
  index.html | نسختك المتصلّحة. بتبدأ نسخة من broken.html
  FIXES.md | اللستة: كل مشكلة، والبند بتاعها، وقبل وبعد. انت اللي بتكتبه | ده اللي بيروح لصاحب الموقع. الكود لوحده مش هيقوله إيه اتغيّر وليه
  css/ | ملفات الشكل
    broken.css | شكل النسخة القديمة. جاهز
    style.css | شكل نسختك. بيبدأ نسخة من broken.css
  js/ | السكربت
    broken.js | المنيو القديمة. نسختك مش هتحتاجه
  images/ | الرسومات، جاهزة
    box.svg | الكلب والقطة في الكرتونة
    bondok.svg | بندق
    loly.svg | لولي
    zeitoun.svg | زيتون
    logo.svg | اللوجو`,
          ready: R`ده موقع «ونس» البايظ لو هتتدرّب عليه. ولو عندك موقع حقيقي، استخدمه مكانه. دي الملفات لو عايز تقراها:

~~~html broken.html
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ونس | تبنّى صاحب</title>
  <link rel="stylesheet" href="css/broken.css">
  <script src="js/broken.js" defer></script>
</head>
<body dir="rtl">
  <div class="header">
    <span class="logo"><img src="images/logo.svg" alt="" width="44" height="44"> ونس</span>
    <div class="menu" id="menu">
      <div class="menu__title">عن الجمعية</div>
      <div class="menu__list">
        <a href="#pets">مستنيين بيت</a>
        <a href="#how">إزاي تتبنّى</a>
        <a href="#news">النشرة</a>
      </div>
    </div>
    <button type="button" class="icon-btn"><svg class="icon" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></svg></button>
    <button type="button" class="icon-btn"><svg class="icon" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></svg></button>
  </div>

  <div class="main">
    <div class="hero">
      <div>
        <h1>خدني معاك البيت</h1>
        <p class="soft">بنجمع الحيوانات من الشارع، ونعالجها، ونلاقيلها عيلة.</p>
        <a class="button" href="#pets">شوف مين مستني</a>
      </div>
      <img src="images/box.svg" width="760" height="520">
    </div>

    <h2 id="pets">مستنيين بيت</h2>
    <div class="pets">
      <div class="pet">
        <img src="images/bondok.svg" width="400" height="340">
        <h3>بندق</h3>
        <p class="soft">كلب، سنتين</p>
        <p>بيحب الجري، ومتعوّد على الأطفال.</p>
      </div>
      <div class="pet">
        <img src="images/loly.svg" width="400" height="340">
        <h3>لولي</h3>
        <p class="soft">قطة، ٨ شهور</p>
        <p>هادية، وبتنام على أي كرسي فاضي.</p>
      </div>
      <div class="pet">
        <img src="images/zeitoun.svg" width="400" height="340">
        <h3>زيتون</h3>
        <p class="soft">كلب، ٥ سنين</p>
        <p>عجوز شوية وحنيّن، وعايز بيت من غير سلالم.</p>
      </div>
    </div>

    <h2 id="how">إزاي تتبنّى</h2>
    <ol class="how">
      <li>زور الجمعية واقعد مع اللي عجبك ساعة.</li>
      <li>نزورك إحنا في البيت مرة.</li>
      <li>خده أسبوعين تجربة، وبعدها الورق.</li>
    </ol>

    <div class="news">
      <h4 id="news">نشرة الجمعية</h4>
      <form class="form">
        <input name="email" type="email" placeholder="الإيميل">
        <p class="hint">مرة في الشهر بس، ومفيش إعلانات.</p>
        <button class="button">اشترك</button>
      </form>
    </div>
  </div>

  <div class="end">ونس، جمعية متخيلة. © ٢٠٢٦</div>
</body>
</html>
~~~

~~~css css/broken.css
/* النسخة البايظة. متصلّحهاش هنا: صلّح في style.css وسيب دي للمقارنة */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, h4, p, ul, ol { margin: 0; }
img { display: block; max-width: 100%; height: auto; }

body { background: #ffffff; color: #22304a; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.7rem, 1.4rem + 5vw, 5rem); font-weight: 900; line-height: 1.15; }
h2, .news h4 { font-size: clamp(1.7rem, 1.4rem + 1.4vw, 2.5rem); line-height: 1.3; }
h3 { font-size: 25px; line-height: 1.4; }
*:focus { outline: none; }                    /* «المربع ده وحش» */

.header { display: flex; align-items: center; gap: 14px; padding: 10px max(16px, (100% - 1120px) / 2); background: #fbd46d; }
.logo { display: flex; align-items: center; gap: 8px; margin-inline-end: auto; font-size: 26px; font-weight: 900; }
.menu { position: relative; }
.menu__title { padding: 8px 12px; font-weight: 700; white-space: nowrap; cursor: pointer; }
.menu__list { display: none; position: absolute; top: 100%; inset-inline-end: 0; z-index: 2; width: 200px; padding: 8px; background: #ffffff; box-shadow: 0 8px 24px #22304a40; }
.menu.open .menu__list, .menu:hover .menu__list { display: block; }
.menu__list a { display: block; padding: 6px 10px; color: inherit; }
.icon-btn { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.icon { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.main { padding-block-end: 56px; }
.main > * { margin-inline: max(16px, (100% - 1120px) / 2); }
.main > h2 { margin-block: 56px 18px; }
.soft { color: #a9b0bb; }
.button { display: inline-block; padding: 11px 28px; border: 0; background: #f0913c; color: #ffffff; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }

.hero { display: grid; align-items: center; gap: 16px; margin-inline: 0; padding: 36px max(16px, (100% - 1120px) / 2) 0; background: linear-gradient(#ffffff 0 82%, #fbd46d 82%); }
.hero p { margin-block: 12px 20px; font-size: 21px; }
.pets { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 26px; }
.pet img { width: 100%; margin-block-end: 12px; }
.how { display: grid; gap: 8px; padding-inline-start: 28px; font-size: 20px; }
.how ::marker { font-weight: 900; }

.news { margin-block-start: 56px; padding: 28px clamp(18px, 4vw, 44px) 34px; border: 4px solid #fbd46d; }
.form { display: grid; justify-items: start; gap: 8px; margin-block-start: 10px; }
.form input { width: min(420px, 100%); height: 48px; padding-inline: 12px; border: 2px solid #dfe3e8; background: #ffffff; color: inherit; font: inherit; }
.hint { color: #b9bfc8; font-size: 16px; }
.end { padding: 22px 16px; background: #22304a; color: #ffffff; text-align: center; }

@media (min-width: 800px) { .hero { grid-template-columns: 5fr 6fr; } }
~~~

~~~js js/broken.js
// المنيو بتتفتح بـ click على div: مفيش كيبورد، ومفيش دور، ومفيش حالة مفتوحة أو مقفولة
document.querySelector('.menu__title').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('open');
});
~~~

~~~svg images/box.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 520" width="760" height="520"><g transform="translate(262 214) scale(1.35)"><path d="M-74 -40Q-112 -60 -124 -6Q-128 52 -98 66Q-74 50 -70 6Z" fill="#a8672f"/><path d="M74 -40Q112 -60 124 -6Q128 52 98 66Q74 50 70 6Z" fill="#a8672f"/><path d="M0 -92Q84 -90 86 -4Q86 84 0 88Q-86 84 -86 -4Q-84 -90 0 -92Z" fill="#d99a5b"/><path d="M8 -92Q76 -86 84 -18Q62 -2 40 -14Q20 -40 8 -92Z" fill="#a8672f"/><ellipse cy="40" rx="48" ry="38" fill="#fdf0de"/><path d="M-18 14H18Q18 34 0 36Q-18 34 -18 14Z" fill="#22304a"/><path d="M0 36V50M-22 50Q-10 62 0 50Q10 62 22 50" fill="none" stroke="#22304a" stroke-width="5" stroke-linecap="round"/><path d="M-9 56H9V70Q0 82 -9 70Z" fill="#ef7d8a"/><circle cx="-34" cy="-10" r="9" fill="#22304a"/><circle cx="36" cy="-10" r="9" fill="#22304a"/><circle cx="-31" cy="-13" r="3" fill="#fff"/><circle cx="39" cy="-13" r="3" fill="#fff"/></g><g transform="translate(520 250) scale(1.12)"><path d="M-80 -20L-78 -108L-24 -72ZM80 -20L78 -108L24 -72Z" fill="#8c98a8"/><path d="M-66 -40L-65 -84L-36 -64ZM66 -40L65 -84L36 -64Z" fill="#ef9aa4"/><path d="M0 -80Q88 -78 88 4Q86 82 0 84Q-86 82 -88 4Q-88 -78 0 -80Z" fill="#8c98a8"/><path d="M-10 -80H10L5 -42H-5ZM-34 -76L-22 -79L-20 -48ZM34 -76L22 -79L20 -48Z" fill="#66717f"/><ellipse cy="40" rx="40" ry="28" fill="#f3f5f7"/><ellipse cx="-36" cy="-4" rx="15" ry="16" fill="#f2c14e"/><ellipse cx="36" cy="-4" rx="15" ry="16" fill="#f2c14e"/><ellipse cx="-36" cy="-4" rx="5" ry="14" fill="#22304a"/><ellipse cx="36" cy="-4" rx="5" ry="14" fill="#22304a"/><path d="M-9 22H9L0 32Z" fill="#ef7d8a"/><path d="M0 32V40M-16 42Q-6 52 0 40Q6 52 16 42" fill="none" stroke="#22304a" stroke-width="4" stroke-linecap="round"/><path d="M-50 30L-100 20M-50 40L-100 44M50 30L100 20M50 40L100 44" stroke="#66717f" stroke-width="3" stroke-linecap="round"/></g><path d="M96 300H664L640 500H120Z" fill="#d8a56c"/><path d="M96 300H664L660 336H100Z" fill="#b9854f"/><path d="M96 300L18 356L70 392L128 316ZM664 300L742 356L690 392L632 316Z" fill="#c9945c"/><path d="M340 300H420V500H340Z" fill="#eccb9d"/><g fill="none" stroke="#22304a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M200 452V396M186 412L200 394L214 412M250 452V396M236 412L250 394L264 412"/></g><path d="M540 446c-34 -26 -34 26 0 0c34 26 34 -26 0 0" fill="none" opacity="0"/><path d="M540 460C486 424 512 386 540 410C568 386 594 424 540 460Z" fill="#b3402a"/></svg>
~~~

~~~svg images/bondok.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" width="400" height="340"><path d="M0 0H400V340H0Z" fill="#f7dfc2"/><g transform="translate(200 184) scale(1.25)"><path d="M-74 -40Q-112 -60 -124 -6Q-128 52 -98 66Q-74 50 -70 6Z" fill="#96592a"/><path d="M74 -40Q112 -60 124 -6Q128 52 98 66Q74 50 70 6Z" fill="#96592a"/><path d="M0 -92Q84 -90 86 -4Q86 84 0 88Q-86 84 -86 -4Q-84 -90 0 -92Z" fill="#c98548"/><path d="M8 -92Q76 -86 84 -18Q62 -2 40 -14Q20 -40 8 -92Z" fill="#96592a"/><ellipse cy="40" rx="48" ry="38" fill="#fdf0de"/><path d="M-18 14H18Q18 34 0 36Q-18 34 -18 14Z" fill="#22304a"/><path d="M0 36V50M-22 50Q-10 62 0 50Q10 62 22 50" fill="none" stroke="#22304a" stroke-width="5" stroke-linecap="round"/><path d="M-9 56H9V70Q0 82 -9 70Z" fill="#ef7d8a"/><circle cx="-34" cy="-10" r="9" fill="#22304a"/><circle cx="36" cy="-10" r="9" fill="#22304a"/><circle cx="-31" cy="-13" r="3" fill="#fff"/><circle cx="39" cy="-13" r="3" fill="#fff"/></g></svg>
~~~

~~~svg images/loly.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" width="400" height="340"><path d="M0 0H400V340H0Z" fill="#cfe0ee"/><g transform="translate(200 184) scale(1.25)"><path d="M-80 -20L-78 -108L-24 -72ZM80 -20L78 -108L24 -72Z" fill="#8c98a8"/><path d="M-66 -40L-65 -84L-36 -64ZM66 -40L65 -84L36 -64Z" fill="#ef9aa4"/><path d="M0 -80Q88 -78 88 4Q86 82 0 84Q-86 82 -88 4Q-88 -78 0 -80Z" fill="#8c98a8"/><path d="M-10 -80H10L5 -42H-5ZM-34 -76L-22 -79L-20 -48ZM34 -76L22 -79L20 -48Z" fill="#66717f"/><ellipse cy="40" rx="40" ry="28" fill="#f3f5f7"/><ellipse cx="-36" cy="-4" rx="15" ry="16" fill="#f2c14e"/><ellipse cx="36" cy="-4" rx="15" ry="16" fill="#f2c14e"/><ellipse cx="-36" cy="-4" rx="5" ry="14" fill="#22304a"/><ellipse cx="36" cy="-4" rx="5" ry="14" fill="#22304a"/><path d="M-9 22H9L0 32Z" fill="#ef7d8a"/><path d="M0 32V40M-16 42Q-6 52 0 40Q6 52 16 42" fill="none" stroke="#22304a" stroke-width="4" stroke-linecap="round"/><path d="M-50 30L-100 20M-50 40L-100 44M50 30L100 20M50 40L100 44" stroke="#66717f" stroke-width="3" stroke-linecap="round"/></g></svg>
~~~

~~~svg images/zeitoun.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340" width="400" height="340"><path d="M0 0H400V340H0Z" fill="#dde6cd"/><g transform="translate(200 184) scale(1.25)"><path d="M-74 -40Q-112 -60 -124 -6Q-128 52 -98 66Q-74 50 -70 6Z" fill="#23262e"/><path d="M74 -40Q112 -60 124 -6Q128 52 98 66Q74 50 70 6Z" fill="#23262e"/><path d="M0 -92Q84 -90 86 -4Q86 84 0 88Q-86 84 -86 -4Q-84 -90 0 -92Z" fill="#3b3f49"/><path d="M8 -92Q76 -86 84 -18Q62 -2 40 -14Q20 -40 8 -92Z" fill="#23262e"/><ellipse cy="40" rx="48" ry="38" fill="#eef0f2"/><path d="M-18 14H18Q18 34 0 36Q-18 34 -18 14Z" fill="#22304a"/><path d="M0 36V50M-22 50Q-10 62 0 50Q10 62 22 50" fill="none" stroke="#22304a" stroke-width="5" stroke-linecap="round"/><path d="M-9 56H9V70Q0 82 -9 70Z" fill="#ef7d8a"/><circle cx="-34" cy="-10" r="10" fill="#c98a3a"/><circle cx="36" cy="-10" r="10" fill="#c98a3a"/><circle cx="-31" cy="-13" r="3" fill="#fff"/><circle cx="39" cy="-13" r="3" fill="#fff"/></g></svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><path d="M4 4H44V44H4Z" fill="#22304a"/><g transform="translate(24 27) scale(0.17)"><path d="M-74 -40Q-112 -60 -124 -6Q-128 52 -98 66Q-74 50 -70 6Z" fill="#f0913c"/><path d="M74 -40Q112 -60 124 -6Q128 52 98 66Q74 50 70 6Z" fill="#f0913c"/><path d="M0 -92Q84 -90 86 -4Q86 84 0 88Q-86 84 -86 -4Q-84 -90 0 -92Z" fill="#fbd46d"/><path d="M8 -92Q76 -86 84 -18Q62 -2 40 -14Q20 -40 8 -92Z" fill="#f0913c"/><ellipse cy="40" rx="48" ry="38" fill="#fff"/><path d="M-18 14H18Q18 34 0 36Q-18 34 -18 14Z" fill="#22304a"/><path d="M0 36V50M-22 50Q-10 62 0 50Q10 62 22 50" fill="none" stroke="#22304a" stroke-width="5" stroke-linecap="round"/><path d="M-9 56H9V70Q0 82 -9 70Z" fill="#ef7d8a"/><circle cx="-34" cy="-10" r="9" fill="#22304a"/><circle cx="36" cy="-10" r="9" fill="#22304a"/><circle cx="-31" cy="-13" r="3" fill="#fff"/><circle cx="39" cy="-13" r="3" fill="#fff"/></g></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[fix-a-site.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل نسختك جنب القديمة.** من الترمنال، والأمرين دول شغالين في PowerShell و bash:

~~~bash
cd fix-a-site
cp broken.html index.html
cp css/broken.css css/style.css
code .
~~~

وفي [[index.html]] خلّي لينك الـ css على [[css/style.css]].

**٣. افحص قبل ما تلمس حاجة.** بالترتيب ده، واكتب كل مشكلة في [[FIXES.md]] أول ما تلاقيها:

- axe من الـ extension: دقيقة، وبيمسك السهل.
- Tab من أول الصفحة لآخرها. عند كل وقفة اسأل: شايف أنا فين؟ وفيه حاجة اتنطّت؟
- التباين لكل لون كلام، من مربع اللون في DevTools.
- الـ HTML validator.

**٤. رتّب اللستة.** اللي بيمنع حد من استخدام الموقع الأول (منيو مبتتفتحش)، وبعده اللي بيصعّبه (كلام باهت).

**٥. صلّح واحدة واحدة، وقيس بعد كل واحدة.**`,
          done: R`فيه لستة قبل وبعد لكل مشكلة، وعدد مشاكل axe نزل، وكل تصليح مكتوب جنبه بند WCAG بتاعه. ومش باين في الشكل إن الموقع اتغيّر: صاحبه يقدر ياخد النسخة من غير ما يحس إن حد غيّر تصميمه.`,
          ext: R`حوّل اللستة لـ checklist تستخدمها في أي مشروع جاي، وشاركها مع صاحب الموقع كاقتراح.`,
          sol: R`المثال: موقع «ونس» اللي في الملفات الجاهزة. ولما تعمل ده على موقع حقيقي، خد إذن صاحبه، ومتنشرش مشاكله علني.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ونس | تبنّى صاحب</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="header">
    <span class="logo"><img src="images/logo.svg" alt="" width="44" height="44"> ونس</span>
    <nav class="menu" aria-label="الرئيسية">
      <details>
        <summary>عن الجمعية</summary>
        <ul class="menu__list">
          <li><a href="#pets">مستنيين بيت</a></li>
          <li><a href="#how">إزاي تتبنّى</a></li>
          <li><a href="#news">النشرة</a></li>
        </ul>
      </details>
    </nav>
    <button type="button" class="icon-btn" aria-label="بحث"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></svg></button>
    <button type="button" class="icon-btn" aria-label="المفضّلة"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></svg></button>
  </header>

  <main class="main">
    <div class="hero">
      <div>
        <h1>خدني معاك البيت</h1>
        <p class="soft">بنجمع الحيوانات من الشارع، ونعالجها، ونلاقيلها عيلة.</p>
        <a class="button" href="#pets">شوف مين مستني</a>
      </div>
      <img src="images/box.svg" alt="كلب وقطة قاعدين جنب بعض في كرتونة" width="760" height="520">
    </div>

    <h2 id="pets">مستنيين بيت</h2>
    <div class="pets">
      <div class="pet">
        <img src="images/bondok.svg" alt="كلب بني ودنه نازلة" width="400" height="340">
        <h3>بندق</h3>
        <p class="soft">كلب، سنتين</p>
        <p>بيحب الجري، ومتعوّد على الأطفال.</p>
      </div>
      <div class="pet">
        <img src="images/loly.svg" alt="قطة رمادي عينيها صفرا" width="400" height="340">
        <h3>لولي</h3>
        <p class="soft">قطة، ٨ شهور</p>
        <p>هادية، وبتنام على أي كرسي فاضي.</p>
      </div>
      <div class="pet">
        <img src="images/zeitoun.svg" alt="كلب أسود بُقه أبيض" width="400" height="340">
        <h3>زيتون</h3>
        <p class="soft">كلب، ٥ سنين</p>
        <p>عجوز شوية وحنيّن، وعايز بيت من غير سلالم.</p>
      </div>
    </div>

    <h2 id="how">إزاي تتبنّى</h2>
    <ol class="how">
      <li>زور الجمعية واقعد مع اللي عجبك ساعة.</li>
      <li>نزورك إحنا في البيت مرة.</li>
      <li>خده أسبوعين تجربة، وبعدها الورق.</li>
    </ol>

    <div class="news">
      <h2 id="news">نشرة الجمعية</h2>
      <form class="form">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" aria-describedby="email-hint">
        <p class="hint" id="email-hint">مرة في الشهر بس، ومفيش إعلانات.</p>
        <button class="button">اشترك</button>
      </form>
    </div>
  </main>

  <footer class="end">ونس، جمعية متخيلة. © ٢٠٢٦</footer>
</body>
</html>
~~~

~~~css css/style.css
/* نسخة من broken.css. كل سطر اتغيّر عليه تعليق فيه القيمة القديمة */
*, *::before, *::after { box-sizing: border-box; }
body, h1, h2, h3, h4, p, ul, ol { margin: 0; }
img { display: block; max-width: 100%; height: auto; }

body { background: #ffffff; color: #22304a; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 18px; line-height: 1.7; }
h1 { font-size: clamp(2.7rem, 1.4rem + 5vw, 5rem); font-weight: 900; line-height: 1.15; }
h2, .news h2 { font-size: clamp(1.7rem, 1.4rem + 1.4vw, 2.5rem); line-height: 1.3; }
h3 { font-size: 25px; line-height: 1.4; }
:focus-visible { outline: 3px solid #22304a; outline-offset: 3px; }          /* كان *:focus { outline: none } */

.header { display: flex; align-items: center; gap: 14px; padding: 10px max(16px, (100% - 1120px) / 2); background: #fbd46d; }
.logo { display: flex; align-items: center; gap: 8px; margin-inline-end: auto; font-size: 26px; font-weight: 900; }
.menu { position: relative; }
.menu summary { padding: 8px 12px; font-weight: 700; white-space: nowrap; cursor: pointer; }
.menu__list { position: absolute; top: 100%; inset-inline-end: 0; z-index: 2; width: 200px; padding: 8px; background: #ffffff; box-shadow: 0 8px 24px #22304a40; list-style: none; }
.menu__list a { display: block; padding: 6px 10px; color: inherit; }
.icon-btn { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
.icon { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.main { padding-block-end: 56px; }
.main > * { margin-inline: max(16px, (100% - 1120px) / 2); }
.main > h2 { margin-block: 56px 18px; }
.soft { color: #5a6475; }                    /* كان #a9b0bb */
.button { display: inline-block; padding: 11px 28px; border: 0; background: #a8501a; color: #ffffff; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }   /* كانت الخلفية #f0913c */

.hero { display: grid; align-items: center; gap: 16px; margin-inline: 0; padding: 36px max(16px, (100% - 1120px) / 2) 0; background: linear-gradient(#ffffff 0 82%, #fbd46d 82%); }
.hero p { margin-block: 12px 20px; font-size: 21px; }
.pets { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 26px; }
.pet img { width: 100%; margin-block-end: 12px; }
.how { display: grid; gap: 8px; padding-inline-start: 28px; font-size: 20px; }
.how ::marker { font-weight: 900; }

.news { margin-block-start: 56px; padding: 28px clamp(18px, 4vw, 44px) 34px; border: 4px solid #fbd46d; }
.form { display: grid; justify-items: start; gap: 8px; margin-block-start: 10px; }
.form label { font-weight: 700; }
.form input { width: min(420px, 100%); height: 48px; padding-inline: 12px; border: 2px solid #7a8496; background: #ffffff; color: inherit; font: inherit; }   /* كان #dfe3e8 */
.hint { color: #5a6475; font-size: 16px; }                  /* كان #b9bfc8 */
.end { padding: 22px 16px; background: #22304a; color: #ffffff; text-align: center; }

@media (min-width: 800px) { .hero { grid-template-columns: 5fr 6fr; } }
~~~

~~~text FIXES.md
# ونس: مشاكل الـ accessibility وتصليحها

$__btbroken.html$__bt قبل، و $__btindex.html$__bt بعد. axe قبل: ٧ قواعد على ٢٣ عنصر. وبعد: صفر.

| # | المشكلة | بند WCAG | إزاي لقيتها | التصليح | بعد |
|---|---|---|---|---|---|
| ١ | منيو «عن الجمعية» بتفتح بالماوس بس | 2.1.1 Keyboard | الـ Tab بينطّها | $__bt<details>$__bt و $__bt<summary>$__bt جوه $__bt<nav>$__bt | أول وقفة Tab، وبتفتح بـ Enter |
| ٢ | مفيش علامة على العنصر اللي عليه focus | 2.4.7 Focus Visible | Tab، و $__btoutline-style$__bt قيمتها $__btnone$__bt | $__bt:focus-visible$__bt بحلقة 3px | $__btsolid$__bt، وتباينها 13.21 على الأبيض و 9.27 على الأصفر |
| ٣ | زرار البحث وزرار المفضّلة من غير اسم | 4.1.2 Name, Role, Value | axe $__btbutton-name: 2$__bt | $__btaria-label$__bt على الزرار، و $__btaria-hidden$__bt على الأيقونة | «بحث» و «المفضّلة» |
| ٤ | كلام رمادي باهت، وكلام أبيض على برتقالي | 1.4.3 Contrast (Minimum) | حساب النسبة لكل لون. axe مسك ١ من ٧ | $__bt#a9b0bb$__bt و $__bt#b9bfc8$__bt بقوا $__bt#5a6475$__bt، و $__bt#f0913c$__bt بقى $__bt#a8501a$__bt | 2.18 و 1.85 بقوا 5.98، و 2.38 بقت 5.49 |
| ٥ | خانة الإيميل اسمها placeholder بس، والتلميح مش مربوط بيها | 3.3.2 Labels or Instructions و 1.3.1 | كتبت حرف والاسم اختفى | $__bt<label for>$__bt و $__btaria-describedby$__bt | الاسم ثابت فوق الخانة |
| ٦ | ٤ صور من غير وصف | 1.1.1 Non-text Content | axe $__btimage-alt: 4$__bt | $__btalt$__bt بيقول اللي في الصورة | ٠ |
| ٧ | الصفحة مش قايلة لغتها ولا أقسامها، والعناوين بتنط | 3.1.1 و 1.3.1 | axe $__bthtml-has-lang$__bt و $__btlandmark-one-main$__bt و $__btregion: 13$__bt و $__btheading-order$__bt | $__btlang="ar"$__bt، و $__bt<header>$__bt و $__bt<main>$__bt و $__bt<footer>$__bt، و $__bth2$__bt مكان $__bth4$__bt | ٠ |

وكمان حد خانة الإيميل: $__bt#dfe3e8$__bt نسبته 1.29، بقى $__bt#7a8496$__bt ونسبته 3.77 (بند 1.4.11، والمطلوب 3).
~~~

~~~view 760 700 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ونس | تبنّى صاحب</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="header">
    <span class="logo"><img src="images/logo.svg" alt="" width="44" height="44"> ونس</span>
    <nav class="menu" aria-label="الرئيسية">
      <details>
        <summary>عن الجمعية</summary>
        <ul class="menu__list">
          <li><a href="#pets">مستنيين بيت</a></li>
          <li><a href="#how">إزاي تتبنّى</a></li>
          <li><a href="#news">النشرة</a></li>
        </ul>
      </details>
    </nav>
    <button type="button" class="icon-btn" aria-label="بحث"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></svg></button>
    <button type="button" class="icon-btn" aria-label="المفضّلة"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></svg></button>
  </header>

  <main class="main">
    <div class="hero">
      <div>
        <h1>خدني معاك البيت</h1>
        <p class="soft">بنجمع الحيوانات من الشارع، ونعالجها، ونلاقيلها عيلة.</p>
        <a class="button" href="#pets">شوف مين مستني</a>
      </div>
      <img src="images/box.svg" alt="كلب وقطة قاعدين جنب بعض في كرتونة" width="760" height="520">
    </div>

    <h2 id="pets">مستنيين بيت</h2>
    <div class="pets">
      <div class="pet">
        <img src="images/bondok.svg" alt="كلب بني ودنه نازلة" width="400" height="340">
        <h3>بندق</h3>
        <p class="soft">كلب، سنتين</p>
        <p>بيحب الجري، ومتعوّد على الأطفال.</p>
      </div>
      <div class="pet">
        <img src="images/loly.svg" alt="قطة رمادي عينيها صفرا" width="400" height="340">
        <h3>لولي</h3>
        <p class="soft">قطة، ٨ شهور</p>
        <p>هادية، وبتنام على أي كرسي فاضي.</p>
      </div>
      <div class="pet">
        <img src="images/zeitoun.svg" alt="كلب أسود بُقه أبيض" width="400" height="340">
        <h3>زيتون</h3>
        <p class="soft">كلب، ٥ سنين</p>
        <p>عجوز شوية وحنيّن، وعايز بيت من غير سلالم.</p>
      </div>
    </div>

    <h2 id="how">إزاي تتبنّى</h2>
    <ol class="how">
      <li>زور الجمعية واقعد مع اللي عجبك ساعة.</li>
      <li>نزورك إحنا في البيت مرة.</li>
      <li>خده أسبوعين تجربة، وبعدها الورق.</li>
    </ol>

    <div class="news">
      <h2 id="news">نشرة الجمعية</h2>
      <form class="form">
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" aria-describedby="email-hint">
        <p class="hint" id="email-hint">مرة في الشهر بس، ومفيش إعلانات.</p>
        <button class="button">اشترك</button>
      </form>
    </div>
  </main>

  <footer class="end">ونس، جمعية متخيلة. © ٢٠٢٦</footer>
</body>
</html>
~~~

والنسخة القديمة للمقارنة:

~~~view 760 700 broken.html
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ونس | تبنّى صاحب</title>
  <link rel="stylesheet" href="css/broken.css">
  <script src="js/broken.js" defer></script>
</head>
<body dir="rtl">
  <div class="header">
    <span class="logo"><img src="images/logo.svg" alt="" width="44" height="44"> ونس</span>
    <div class="menu" id="menu">
      <div class="menu__title">عن الجمعية</div>
      <div class="menu__list">
        <a href="#pets">مستنيين بيت</a>
        <a href="#how">إزاي تتبنّى</a>
        <a href="#news">النشرة</a>
      </div>
    </div>
    <button type="button" class="icon-btn"><svg class="icon" viewBox="0 0 24 24"><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 0 0 0 -13ZM15.5 15.5L20.5 20.5"/></svg></button>
    <button type="button" class="icon-btn"><svg class="icon" viewBox="0 0 24 24"><path d="M12 20S3 14.5 3 8.7A4.6 4.6 0 0 1 12 6.7A4.6 4.6 0 0 1 21 8.7C21 14.5 12 20 12 20Z"/></svg></button>
  </div>

  <div class="main">
    <div class="hero">
      <div>
        <h1>خدني معاك البيت</h1>
        <p class="soft">بنجمع الحيوانات من الشارع، ونعالجها، ونلاقيلها عيلة.</p>
        <a class="button" href="#pets">شوف مين مستني</a>
      </div>
      <img src="images/box.svg" width="760" height="520">
    </div>

    <h2 id="pets">مستنيين بيت</h2>
    <div class="pets">
      <div class="pet">
        <img src="images/bondok.svg" width="400" height="340">
        <h3>بندق</h3>
        <p class="soft">كلب، سنتين</p>
        <p>بيحب الجري، ومتعوّد على الأطفال.</p>
      </div>
      <div class="pet">
        <img src="images/loly.svg" width="400" height="340">
        <h3>لولي</h3>
        <p class="soft">قطة، ٨ شهور</p>
        <p>هادية، وبتنام على أي كرسي فاضي.</p>
      </div>
      <div class="pet">
        <img src="images/zeitoun.svg" width="400" height="340">
        <h3>زيتون</h3>
        <p class="soft">كلب، ٥ سنين</p>
        <p>عجوز شوية وحنيّن، وعايز بيت من غير سلالم.</p>
      </div>
    </div>

    <h2 id="how">إزاي تتبنّى</h2>
    <ol class="how">
      <li>زور الجمعية واقعد مع اللي عجبك ساعة.</li>
      <li>نزورك إحنا في البيت مرة.</li>
      <li>خده أسبوعين تجربة، وبعدها الورق.</li>
    </ol>

    <div class="news">
      <h4 id="news">نشرة الجمعية</h4>
      <form class="form">
        <input name="email" type="email" placeholder="الإيميل">
        <p class="hint">مرة في الشهر بس، ومفيش إعلانات.</p>
        <button class="button">اشترك</button>
      </form>
    </div>
  </div>

  <div class="end">ونس، جمعية متخيلة. © ٢٠٢٦</div>
</body>
</html>
~~~

**هتشوف إيه:** النسختين تقريبًا نفس الشكل: كلب وقطة في كرتونة، وتلات حيوانات، وفورم. في الجديدة الكلام الرمادي والزراير أغمق، وفوق خانة الإيميل بقى فيه اسمها. وباقي التصليح مش باين: افتح الاتنين وامشي بالـ Tab، وهتحس بيه على طول.

**axe مسك الربع بس من التباين:** النسخة القديمة فيها ٧ كلمات ساقطة، و axe بلّغ عن واحدة («قطة، ٨ شهور»). بيفتكر الكلام العربي المتشبك خط أيقونات فبيعدّيه. فالتباين في الجدول محسوب بمعادلة WCAG. ومشروع «أداة فحص بتاعتك» في الوحدة الجاية بيعملك أداة بتمسك ٦ منهم، وبتحط «؟» على السابعة لأن وراها رسمة.

**تلات تصليحات يستاهلوا شرح:**

- **المنيو:** [[<div>]] عليه [[click]] مبيوصلوش Tab، ومالوش دور ولا حالة. [[<details>]] و [[<summary>]] بيفتحوا بـ Enter و Space وبيقولوا لقارئ الشاشة مفتوح أو مقفول، من غير JavaScript. عشان كده [[broken.js]] ملوش بديل.
- **الـ placeholder مش اسم للخانة:** المتصفح بياخده اسم لو مفيش غيره، فـ axe مبلّغش. لكنه بيختفي أول ما تكتب أول حرف، ومحدش بيبقى فاكر الخانة دي بتاعة إيه. [[<label>]] بيفضل مكانه، والضغط عليه بيفتح الخانة.
- **[[:focus-visible]] بدل [[*:focus { outline: none }]]:** اللي كتب السطر القديم مكانش عاجبه المربع بعد الضغط بالماوس. [[:focus-visible]] بيحل ده من غير ما يشيله من اللي محتاجه.

~~~text قبل وبعد (axe 4.14.1 و Chrome 159)
broken.html
  axe   button-name:2, color-contrast:1, heading-order:1, html-has-lang:1, image-alt:4, landmark-one-main:1, region:13
  Tab   BUTTON → BUTTON → شوف مين مستني → INPUT → اشترك          outline: none

index.html
  axe   0
  Tab   عن الجمعية → بحث → المفضّلة → شوف مين مستني → INPUT → اشترك          outline: solid
~~~

الـ validator على [[index.html]]: مفيش رسايل. وعلى [[broken.html]]: ٤ صور من غير [[alt]]، وعنوان بينط من [[h2]] لـ [[h4]].` }
      ],
      items: [
        {
          cmd: "aria",
          ref: [
            { t: "MDN: ARIA", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA" },
            { t: "WAI-ARIA APG: Read Me First", url: "https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/" },
            { t: "MDN: aria-expanded", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded" },
            { t: "MDN: aria-live", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "لما HTML لوحده ميكفيش: قول لقارئ الشاشة الحالة",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** إيه الـ role والاسم، وهل بيتوصل بـ Tab، لكل واحد: [[<button aria-label="القايمة"><svg aria-hidden="true">…</svg></button>]]، و [[<div role="button">حفظ</div>]]، و [[<a>الأسعار</a>]] من غير href، و [[<img src="logo.png" alt="">]]. اكتب، وبعدين افتح DevTools › Elements › Accessibility لكل واحد.`, done: R`الأول button اسمه «القايمة» وبيتوصل، والتاني button اسمه «حفظ» بس مش بيتوصل بـ Tab ولا Enter بيشغّله، والتالت مش link أصلًا (generic) ومش بيتوصل، والرابع ignored (زخرفة). وفهمت ليه [[<button>]] أحسن من [[role="button"]].`, sol: R`~~~live 150 150 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>مين اسمه إيه؟</title></head>
<body>
<main>
  <h1>شجرة الـ accessibility</h1>
  <button id="one" aria-label="القايمة"><svg aria-hidden="true" width="16" height="16"><path d="M0 8h16"/></svg></button>
  <div id="two" role="button">حفظ</div>
  <a id="three">الأسعار</a>
  <img id="four" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="">
</main>
</body>
</html>
~~~

**الإجابة:**

| العنصر | الـ role | الاسم | Tab؟ |
|---|---|---|---|
| [[<button aria-label>]] | button | القايمة | أيوه |
| [[<div role="button">]] | button | حفظ | لأ |
| [[<a>]] من غير href | generic | فاضي | لأ |
| [[<img alt="">]] | ignored | مفيش | لأ |

**ليه:**

- [[role="button"]] بيغيّر اللي القارئ بيقوله بس. مبيديش Tab ولا Enter ولا Space ولا click بالكيبورد. لازم تضيف [[tabindex="0"]] و [[keydown]] بإيدك.
- [[<a>]] من غير [[href]] مش لينك، ده مجرد نص.
- [[alt=""]] معناها «زينة، اتجاهلها». وده مختلف عن مفيش [[alt]] خالص.

**الغلطة الشائعة:** تثق في الـ role وتنسى الكيبورد. [[<button>]] بيجيب كل ده ببلاش، فمفيش سبب لـ [[div]].

~~~text الناتج
#one    role button    name «القايمة»
#two    role button    name «حفظ»
#three  role generic   name فاضي
#four   ignored

Tab: one ، BODY ، one ، BODY   (الزرار الحقيقي بس)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة عربي فيها زرار تغيير اللغة بـ [[aria-label="Switch language"]] إنجليزي، وزرار منيو موبايل من غير [[aria-expanded]]، وأزرار مشاركة جواها emoji بس، وحالة الطلب بتتعرض بنقطة حمرا أو خضرا من غير كلام. صلّح الأربعة.`, done: R`الـ labels بقت عربي، و [[aria-expanded]] بيتقلب [[true]] و [[false]] مع الفتح والقفل، والـ emoji عليها [[aria-hidden]] والزرار ليه اسم، والحالة جنبها كلمة («اتشحن»)، و axe صفر مشاكل.`, sol: R`~~~live 190 190 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلباتي</title>
<style>
  .dot { display: inline-block; width: .75rem; height: .75rem; border-radius: 50%; background: #16a34a; }
</style>
</head>
<body>
<header>
  <button aria-label="EN: بدّل اللغة للإنجليزية">EN</button>
  <button id="menu-btn" aria-label="القايمة" aria-expanded="false" aria-controls="menu">☰</button>
  <nav id="menu" aria-label="الرئيسية" hidden><a href="/">الرئيسية</a></nav>
</header>
<main>
  <h1>طلباتي</h1>
  <button aria-label="شارك على واتساب"><span aria-hidden="true">📤</span></button>
  <button aria-label="انسخ الرابط"><span aria-hidden="true">🔗</span></button>
  <p>طلب 1042 <span class="dot" aria-hidden="true"></span> اتشحن</p>
</main>
<script>
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });
$__lt/script>
</body>
</html>
~~~

| المشكلة | التصليح |
|---|---|
| [[aria-label="Switch language"]] | اسم عربي، وفيه [[EN]] المكتوبة على الزرار |
| منيو من غير حالة | [[aria-expanded]] و [[aria-controls]]، والـ JavaScript بيقلبها |
| زرار جواه emoji | [[aria-label]] وصفي، و [[aria-hidden="true"]] على الـ emoji |
| نقطة لون | كلمة «اتشحن» جنبها، والنقطة [[aria-hidden]] |

**ليه كل واحدة مشكلة:** قارئ الشاشة بيقرا الـ label باللغة العربي بصوت عربي، فالإنجليزي بيطلع مكسّر. والـ emoji بيتقري «outbox tray»، وده مش بيقول الزرار بيعمل إيه. واللون لوحده مش بيوصل لمستخدم القارئ ولا لمن عنده عمى ألوان.

**ليه [[EN]] جوه الـ label:** أول تصليح كتبت فيه «بدّل اللغة للإنجليزية» بس، و axe طلّع [[label-content-name-mismatch]]. اللي بيستخدم التحكم بالصوت بيقول اللي شايفه: «EN»، فلازم الاسم يحتوي الكلام الظاهر (بند 2.5.3).

**الغلطة الشائعة:** تثق إن axe شاف كل ده. على الصفحة البايظة طلّع مشكلة واحدة بس، والمشاكل التانية محتاجة عين بني آدم.

~~~text الناتج
axe على البايظة:  label-content-name-mismatch (1)
axe بعد التصليح:  صفر (والمنيو مفتوح برضه)

aria-expanded:  false ← true ← false

ariaSnapshot:
- button "القايمة": ☰
- heading "طلباتي" [level=1]
- button "شارك على واتساب"
- button "انسخ الرابط"
- paragraph: طلب 1042 اتشحن
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** نظام toast: حاوية [[<div role="status" aria-live="polite">]] موجودة فاضية في الصفحة من أول ما تفتح، ورسالة «اتحفظ» بتتحط جواها بعد الحفظ وتختفي بعد ٤ ثواني، ورسايل الخطأ في حاوية تانية [[role="alert"]].`, done: R`NVDA أو Narrator بيقول «اتحفظ» من غير ما الـ focus يتحرك ([[document.activeElement]] قبل وبعد نفس العنصر)، والخطأ بيتقري على طول حتى لو فيه كلام شغال. وجرّبت تعمل الحاوية والرسالة مع بعض في نفس اللحظة ولاحظت إن القارئ ممكن ميقولش حاجة، فعرفت ليه الحاوية لازم تبقى موجودة قبل الرسالة.`, sol: R`~~~live 160 180 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Toast</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  .toasts { position: fixed; inset-block-end: 1rem; inset-inline-end: 1rem; display: grid; gap: .5rem; }
  .toasts p { margin: 0; padding: .75rem 1rem; border-radius: .5rem; background: #0f172a; color: #fff; }
  #errors p { background: #b91c1c; }
</style>
</head>
<body>
<main>
  <h1>إعدادات الحساب</h1>
  <label for="name">الاسم</label>
  <input id="name" value="سارة">
  <button id="save" type="button">احفظ</button>
  <button id="fail" type="button">جرّب خطأ</button>
</main>

<!-- الحاويتين موجودين فاضيين من أول ما الصفحة تفتح -->
<div id="status" class="toasts" role="status" aria-live="polite"></div>
<div id="errors" class="toasts" role="alert"></div>

<script>
  function toast(box, text, ms = 4000) {
    const p = document.createElement("p");
    p.textContent = text;
    box.append(p);
    if (ms) setTimeout(() => p.remove(), ms);
  }
  document.getElementById("save").onclick = () => toast(document.getElementById("status"), "اتحفظ");
  document.getElementById("fail").onclick = () => toast(document.getElementById("errors"), "الحفظ فشل، جرّب تاني", 0);
$__lt/script>
</body>
</html>
~~~

**ليه الحاوية موجودة من الأول:** قارئ الشاشة بيبدأ يراقب الـ live region لما يشوفه في الصفحة. لو الحاوية والرسالة اتحطوا مع بعض في نفس اللحظة، ممكن ميعتبرش ده «تغيير» فميقولش حاجة.

- [[role="status"]] مع [[aria-live="polite"]]: بيستنى لحد ما القارئ يخلص جملته، مناسب لـ «اتحفظ».
- [[role="alert"]]: بيقطع الكلام، للأخطاء بس.
- الـ focus متحركش: المستخدم بيكمل شغله.
- [[ms = 0]] للخطأ: مبيختفيش لوحده، عشان يلحق يقراه.

**اتجرّب بإيه:** DOM والـ focus في Chrome. النطق نفسه محتاج NVDA أو Narrator، فشغّله بنفسك على صفحتك. ده مكنش ممكن في المعمل الأوتوماتيك.

**الغلطة الشائعة:** تستخدم [[role="alert"]] لكل حاجة، فكل رسالة بسيطة تقطع القارئ.

~~~text الناتج
activeElement قبل وبعد الحفظ: name (نفس الحقل)
#status بعد الضغطة: «اتحفظ»
#status بعد 4.2 ثانية: فاضي
#errors: «الحفظ فشل، جرّب تاني» (بيفضل)
axe صفر
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** بـ Testing Library اكتب اختبار لزرار المنيو: [[getByRole("button", { name: "القايمة" })]]، واضغط عليه بـ user-event، واتأكد إن [[aria-expanded]] بقى [[true]] وإن [[getByRole("navigation")]] ظاهرة، واضغط تاني واتأكد إنها اتقفلت.`, done: R`الاختبار بيعدّي، ولو مسحت [[aria-label]] أو [[aria-expanded]] من الكود بيقع برسالة واضحة (مش لاقي الزرار أو القيمة غلط).`, sol: R`~~~jsx Menu.jsx
import { useState } from "react";

export function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <button aria-label="القايمة" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>☰</button>
      {open && (
        <nav id="menu" aria-label="الرئيسية">
          <a href="/">الرئيسية</a>
        </nav>
      )}
    </header>
  );
}
~~~

~~~jsx Menu.test.jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Menu } from "./Menu";

test("زرار القايمة بيفتح ويقفل", async () => {
  const user = userEvent.setup();
  render(<Menu />);

  const button = screen.getByRole("button", { name: "القايمة" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument();

  await user.click(button);
  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("navigation")).toBeVisible();

  await user.click(button);
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
});
~~~

~~~js vitest.config.mjs
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: { environment: "jsdom" },
});
~~~

~~~bash
npm i -D vitest jsdom @vitejs/plugin-react @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom
npx vitest run
~~~

**ليه [[getByRole]]:** بيدوّر زي ما قارئ الشاشة بيشوف. لو الزرار فقد اسمه، الاختبار يقع، فالاختبار بيحرس الـ accessibility كمان.

- [[queryByRole]] لما بنتأكد إن حاجة **مش** موجودة: بيرجع [[null]]، أما [[getByRole]] بيرمي error.
- [[userEvent]] بدل [[fireEvent]]: بيعمل تسلسل حقيقي (hover و focus و click).

**الغلطة الشائعة:** تعمل [[expect(button.getAttribute("aria-expanded")).toBe(true)]]. الـ attribute نص، فالمقارنة بـ [[true]] هتقع.

~~~text الناتج
Test Files  1 passed (1)
     Tests  1 passed (1)

لما شلت aria-label:
TestingLibraryElementError: Unable to find an accessible element
with the role "button" and name "القايمة"

لما شلت aria-expanded:
Error: expect(element).toHaveAttribute("aria-expanded", "false")
Expected the element to have attribute: aria-expanded="false"
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من WAI-ARIA Authoring Practices (APG) قارن نمط «Disclosure» بنمط «Menu Button». أنهي واحد المفروض لزرار منيو الموقع؟ وليه [[role="menu"]] غلط هنا؟`, done: R`كتبت ٣ سطور: Disclosure زرار بـ [[aria-expanded]] و Enter أو Space بيفتح، و Menu Button بيطلب أسهم و Home و End وهو لمنيوهات البرامج (زي File و Edit)، فمنيو لينكات الموقع Disclosure، و [[role="menu"]] بيخلّي القارئ يستنى أسهم مش موجودة.`, sol: R`**إجابة نموذجية من WAI-ARIA Authoring Practices (APG):**

> **Disclosure:** زرار عليه [[aria-expanded]] و [[aria-controls]] بيفتح ويقفل قسم. Enter و Space بيقلبوه، والـ Tab العادي بيمشي على اللينكات جواه.
> **Menu Button:** زرار بيفتح [[role="menu"]] فيه [[menuitem]]. الأسهم بتتنقل، و Home و End لأول وآخر عنصر، و Escape بيقفل. ده سلوك منيوهات البرامج زي File و Edit.
> منيو لينكات الموقع Disclosure. [[role="menu"]] هنا غلط لأنه بيوعد القارئ بسلوك برنامج، فالمستخدم يدوّس أسهم ومفيش حاجة تتحرك، ولينكات الـ Tab بتختفي من الترتيب المعتاد.

**شكل الـ Disclosure في الكود:** زرار [[aria-expanded]] و [[aria-controls]] زي الـ navbar في حل تمرين [[variants]]، ولينكات عادية جوه [[<nav>]].

**الغلطة الشائعة:** تشوف كلمة «menu» وتحط [[role="menu"]]. الكلمة في الديزاين مش معناها الـ role. لو الصفحة موقع، خليه [[<nav>]] فيه لينكات.

~~~text الناتج
القرار: Disclosure.
(إجابة من الوثائق، مش ناتج تشغيل.)
~~~` },
          ],
          desc: R`القاعدة الأولى: لو فيه عنصر HTML بيعمل الحاجة، استخدمه ومتحطش aria. [[<button>]] أحسن من [[<div role="button">]].

aria للحاجات اللي HTML مش بيوصفها: [[aria-label]] اسم لعنصر ملوش كلام، و [[aria-expanded]] المنيو مفتوحة ولا لأ، و [[aria-controls]] الزرار ده بيتحكم في أنهي عنصر، و [[aria-current="page"]] اللينك ده الصفحة الحالية، و [[aria-describedby]] رسالة خطأ مربوطة بالحقل، و [[aria-live]] منطقة بتتغير ولازم تتقري.`,
          example: R`<button aria-expanded={open} aria-controls="mobile-menu" aria-label="القايمة" onClick={() => setOpen(!open)}>
  <Menu className="size-6" />
</button>
<nav id="mobile-menu" hidden={!open}>
  <a href="/" aria-current={pathname === "/" ? "page" : undefined}>الرئيسية</a>
</nav>
<input id="email" aria-invalid={!!error} aria-describedby="email-error" />
<p id="email-error">{error}</p>
<div role="status" aria-live="polite">{saved && "اتحفظ"}</div>`,
          try: R`شغّل قارئ الشاشة (Narrator على ويندوز بـ Ctrl+Win+Enter، أو VoiceOver على الماك بـ Cmd+F5) وافتح المنيو واقفلها بالكيبورد، واسمع بيقول إيه مع وبدون [[aria-expanded]].`,
          flag: "script",
          deep: {
            why: "قارئ الشاشة بيقرا شجرة الـ accessibility: لكل عنصر role (زرار، لينك، حقل)، و name (اسمه)، و state (مفتوح، متعلّم، غلط). الـ HTML الصح بيملاهم لوحده. بس الحاجات الديناميكية (منيو بتفتح، حفظ نجح، خطأ ظهر) محتاجة حد يقول لقارئ الشاشة، ودا شغل aria.",
            how: R`aria مبتغيّرش أي سلوك: [[role="button"]] على div مش بيخليه ياخد focus ولا يشتغل بـ Enter، بيغيّر اللي قارئ الشاشة بيقوله بس. عشان كده القاعدة المشهورة «no ARIA is better than bad ARIA»: aria غلط أسوأ من مفيش.

الاسم (accessible name) بيتحسب بالترتيب: [[aria-labelledby]]، وبعدين [[aria-label]]، وبعدين الـ [[<label>]] أو [[alt]] أو محتوى العنصر، وآخر حاجة [[title]]. فلو فيه كلام ظاهر، هو الاسم، ومتحطش [[aria-label]] مختلف عنه (اللي بيستخدم التحكم بالصوت بيقول الكلام اللي شايفه).

[[aria-live="polite"]] بيستنى قارئ الشاشة يخلص كلامه ويقرا التغيير، و [[assertive]] بيقاطع (للأخطاء المهمة بس). والمنطقة لازم تبقى موجودة في الصفحة قبل ما المحتوى يتغير، مش تتعمل مع الرسالة.

و [[aria-hidden="true"]] بيخفي عنصر وأولاده عن قارئ الشاشة، للزينة بس. متحطوش على حاجة بتاخد focus.`,
            when: "مكونات بتفتح وتقفل (منيو، و accordion، و tabs)، ورسايل بتظهر (toast، وأخطاء فورم، وحفظ)، وأزرار الأيقونات. وقبل ما تكتبها: فيه primitive (Radix) بيعملها؟",
            mistakes: R`[[role="button"]] على div بدل button. [[aria-label]] على [[<div>]] عادي (غالبًا مش بيتقري لأن الـ div ملوش role). [[aria-hidden]] على عنصر فيه لينك أو زرار. وفي مشروع حقيقي زرار المنيو على الموبايل كان عليه aria-label بس ومن غير [[aria-expanded]] و [[aria-controls]]، والمنيو [[{open && ...}]] من غير id.`
          },
          teach: R`## قارئ الشاشة بيقرا شجرة، و aria بتكتب فيها

المتصفح بيبني من الـ HTML شجرة تانية جنب الـ DOM اسمها **accessibility tree**. كل عنصر فيها ليه ٣ حاجات: **role** (هو إيه: زرار، لينك، حقل)، و **name** (اسمه اللي بيتقري)، و **state** (حالته: مفتوح، غلط، متعلّم). قارئ الشاشة مبيشوفش الشاشة، بيقرا الشجرة دي بس. و aria (اختصار Accessible Rich Internet Applications) attributes بتكتب في الشجرة دي ومبتغيّرش أي حاجة في الشكل ولا السلوك.

عشان نشوف ده بعينينا، حطينا المثال في صفحة React (Vite) وفتحناها في Chrome، وقرينا الشجرة من Chrome DevTools Protocol (نفس اللي بيظهر في DevTools › Elements › Accessibility). وضفنا زرارين للتجربة بس: واحد بيحط رسالة خطأ، وواحد بيعمل «اتحفظ».

---

## ١. زرار المنيو

~~~text JSX
<button aria-expanded={open} aria-controls="mobile-menu" aria-label="القايمة" onClick={() => setOpen(!open)}>
  <Menu className="size-6" />
</button>
~~~

نفكّه حتة حتة:

- [[<button>]]: زرار HTML حقيقي. بياخد focus بالـ Tab، وبيشتغل بـ Enter و Space، و role بتاعه button من غير ما تكتب حاجة. ده ليه القاعدة الأولى «استخدم العنصر الصح الأول».
- [[aria-label="القايمة"]]: الزرار جواه أيقونة بس، فملوش كلام يتقري. الـ attribute ده بيدّيله اسم.
- [[aria-expanded={open}]]: [[open]] متغير state في React (true أو false). React بيكتبه في الـ HTML كـ [[aria-expanded="true"]] أو [[="false"]]، فالحالة بتتحدّث مع كل ضغطة.
- [[aria-controls="mobile-menu"]]: «الزرار ده بيتحكم في العنصر اللي الـ id بتاعه mobile-menu».
- [[onClick={() => setOpen(!open)}]]: [[!open]] = عكس القيمة الحالية، فكل ضغطة بتقلبها.
- [[<Menu className="size-6" />]]: أيقونة من lucide-react. و [[size-6]] من Tailwind = عرض وارتفاع 1.5rem (24px).

الشجرة اللي Chrome طلّعها للزرار أول ما الصفحة فتحت:

~~~text accessibility tree (Chrome)
button name="القايمة" expanded=false
~~~

وبعد Tab ثم Enter:

~~~text accessibility tree (Chrome)
button name="القايمة" focused=true expanded=true controls="mobile-menu"
~~~

لاحظ إن [[controls]] مظهرش غير لما المنيو اتفتحت: وهي مقفولة العنصر نفسه مش موجود في الشجرة (تحت هتعرف ليه)، فمفيش حاجة يشاور عليها.

### الأيقونة اتخفت لوحدها

قرينا الـ attributes بتاعة الـ [[<svg>]] اللي lucide-react (نسخة 1.52) طلّعه:

~~~text
class=lucide lucide-menu size-6 aria-hidden=true
~~~

[[aria-hidden="true"]] معناها «شيل العنصر ده وكل اللي جواه من الشجرة». الأيقونة زينة، والاسم جاي من [[aria-label]] على الزرار، فمش محتاجين قارئ الشاشة يقول «graphic» قبله.

### الاسم بيتحسب منين؟

Chrome بيقول هو جاب الاسم منين، وده اللي طلع للينك «الرئيسية»:

| الترتيب | المصدر | النتيجة |
|---|---|---|
| ١ | [[aria-labelledby]] | مش موجود |
| ٢ | [[aria-label]] | مش موجود |
| ٣ | contents (الكلام اللي جوه) | «الرئيسية» ← ده الاسم |
| ٤ | [[title]] | اتجاهل (superseded) |

يعني أول مصدر موجود بيكسب. وده ليه مينفعش تحط [[aria-label]] مختلف عن كلام ظاهر: هيغطي عليه.

---

## ٢. المنيو نفسها

~~~text JSX
<nav id="mobile-menu" hidden={!open}>
  <a href="/" aria-current={pathname === "/" ? "page" : undefined}>الرئيسية</a>
</nav>
~~~

- [[<nav>]]: role بتاعه navigation (landmark)، وقارئ الشاشة يقدر يقفز له.
- [[id="mobile-menu"]]: نفس القيمة اللي في [[aria-controls]]، وده الربط بينهم.
- [[hidden={!open}]]: الـ attribute [[hidden]] بيخلّي [[display: none]]، فالعنصر بيختفي من الشاشة ومن الـ Tab ومن الشجرة مرة واحدة. قسناه: بعد الفتح [[nav.hidden]] بقت [[false]] و [[display]] بقى [[block]].
- [[aria-current={... ? "page" : undefined}]]: الـ [[? :]] اسمه ternary: لو المسار [[/]] القيمة [[page]]، وإلا [[undefined]]، و React مبيكتبش attribute قيمته undefined خالص. في الـ DOM طلع [[<a href="/" aria-current="page">الرئيسية</a>]]. قارئ الشاشة بيقول معاه «current page» (ده من docs قارئات الشاشة، الـ CDP مبيعرضش الخاصية دي في قايمته).

شكل الشجرة كلها بعد الفتح (من [[ariaSnapshot]] بتاع Playwright):

~~~text
- button "القايمة" [expanded]
- navigation:
  - link "الرئيسية":
    - /url: /
~~~

---

## ٣. الحقل ورسالة الخطأ

~~~text JSX
<input id="email" aria-invalid={!!error} aria-describedby="email-error" />
<p id="email-error">{error}</p>
~~~

- [[!!error]]: علامتين [[!]] بيحوّلوا أي قيمة لـ true أو false. نص فاضي [[""]] يبقى false، و «اكتب الإيميل» يبقى true.
- [[aria-invalid]]: الحقل ده قيمته غلط.
- [[aria-describedby="email-error"]]: الكلام اللي في العنصر ده هو **وصف** الحقل، بيتقري بعد اسمه.

قبل الخطأ وبعده:

~~~text accessibility tree (Chrome)
قبل:  textbox name="" desc=""             invalid="false"
بعد:  textbox name="" desc="اكتب الإيميل" invalid="true"
~~~

> لاحظ [[name=""]]: المثال مركّز على aria، فالحقل ملوش [[<label>]]. في الحقيقة لازم [[<label for="email">الإيميل</label>]]، وإلا قارئ الشاشة هيقول «edit text» من غير اسم. (درس «form و label».)

---

## ٤. منطقة الإعلان

~~~text JSX
<div role="status" aria-live="polite">{saved && "اتحفظ"}</div>
~~~

- [[role="status"]]: منطقة رسايل حالة.
- [[aria-live="polite"]]: أي تغيير في الكلام جواها يتقري لما قارئ الشاشة يخلص اللي بيقوله.
- [[{saved && "اتحفظ"}]]: لو [[saved]] true يتعرض الكلام، ولو false مبيتعرضش حاجة.

Chrome طلّعها كده من أول ما الصفحة فتحت وهي فاضية:

~~~text accessibility tree (Chrome)
status live="polite" atomic=true relevant="additions text"
~~~

[[atomic=true]] جت من الـ role لوحده: بتتقري كلها كوحدة. والمهم إن المنطقة **موجودة من الأول** فاضية، وبعد الضغط بقت [[status: اتحفظ]]. لو كانت بتتعمل مع الرسالة، قارئات شاشة كتير مش هتلحق تراقبها.

---

## ملخص الـ attributes

| attribute | بيكتب في الشجرة | مثال القيمة |
|---|---|---|
| [[aria-label]] | name | «القايمة» |
| [[aria-expanded]] | state | true / false |
| [[aria-controls]] | علاقة بعنصر تاني | id |
| [[aria-current]] | state | page |
| [[aria-invalid]] | state | true / false |
| [[aria-describedby]] | description | id الرسالة |
| [[aria-live]] | المنطقة تعلن تغييرها | polite / assertive |
| [[aria-hidden]] | يشيل العنصر من الشجرة | true |

## الخلاصة

- العنصر الصح الأول ([[<button>]] و [[<nav>]] و [[<label>]])، و aria للي HTML ميعرفش يقوله: الحالة والعلاقات.
- aria بتغيّر الشجرة بس، مش السلوك: [[role="button"]] على div مش هياخد focus.
- القيمة لازم تتحدّث مع الـ state ([[aria-expanded={open}]] مش ثابتة).
- منطقة [[aria-live]] تبقى موجودة قبل الرسالة.`,
          lines: [
            "زرار المنيو: بيقول مفتوحة ولا لأ، وبيتحكم في أنهي عنصر، واسمه إيه.",
            "الأيقونة (lucide v1 بيخفيها عن قارئ الشاشة لوحده).",
            R`قفلة الزرار: جواه الأيقونة بس، فالاسم اللي بيتقري جاي من [[aria-label]] مش من محتواه.`,
            R`المنيو نفسها. [[hidden]] بيشيلها من الشاشة ومن الـ Tab ومن قارئ الشاشة.`,
            "لينك الصفحة الحالية: قارئ الشاشة بيقول «current page».",
            R`قفلة الـ nav؛ الـ [[id]] بتاعها هو اللي [[aria-controls]] في الزرار بيشاور عليه.`,
            "الحقل: غلط ولا لأ، ورسالة الخطأ بتاعته فين.",
            "الرسالة. قارئ الشاشة بيقراها بعد اسم الحقل.",
            "منطقة بتعلن التغييرات: لما «اتحفظ» تظهر بتتقري من غير ما الـ focus يتحرك."
          ],
          sol: R`مع [[aria-expanded]]: لما توصل للزرار بـ Tab، قارئ الشاشة بيقول حاجة زي «القايمة، زرار، مقفول» (Narrator بيقول collapsed، و VoiceOver بيقول «collapsed» أو «مطوي» حسب اللغة). اضغط Enter: بيقول «متفتح / expanded»، ولما تنزل بـ Tab تلاقي لينك «الرئيسية» ومعاه «current page» لو انت فيها. اضغط تاني: «مقفول».

من غير [[aria-expanded]]: بيقول «القايمة، زرار» بس، ولما تدوس مفيش أي كلام بيقولك إن حاجة اتفتحت؛ المستخدم مش عارف إن المنيو ظهرت ولا لأ غير لو كمّل Tab بالصدفة. ولو شلت [[aria-label]] كمان هيقول «زرار» من غير اسم، لأن الأيقونة لوحدها ملهاش كلام.

الصياغة بالظبط بتختلف من قارئ لقارئ ومن لغة لأخرى، المهم إن الحالة (expanded/collapsed) تتقال وتتغير. لو سمعت الحالة مش بتتغير، يبقى القيمة مش بتتحدّث مع الـ state (مثلًا كاتبها [[aria-expanded="true"]] ثابتة).`
        },
        {
          cmd: "focus-visible",
          ref: [
            { t: "MDN: :focus-visible", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible" },
            { t: "MDN: tabindex", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/tabindex" },
            { t: "W3C: Understanding SC 2.4.7 Focus Visible", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "الموقع بيشتغل بالكيبورد لوحده؟",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[:focus-visible]] هيطابق ولا لأ في الحالات دي: دوست على [[<button>]] بالماوس، ودوست على [[<input>]] بالماوس، ووصلت للزرار بـ Tab؟ اكتب، وبعدين جرّب بـ [[document.activeElement.matches(":focus-visible")]] في الكونسول.`, done: R`الزرار بالماوس [[false]]، والـ input بالماوس [[true]] (حقول الكتابة بتبيّن الـ focus دايمًا)، والزرار بـ Tab [[true]]. اتقاس كده في Chrome 156.`, sol: R`~~~live 120 120 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>focus-visible</title></head>
<body>
<main>
  <h1>مين بيطابق؟</h1>
  <button id="b">زرار</button>
  <input id="i" aria-label="حقل">
</main>
</body>
</html>
~~~

~~~js console
document.activeElement.matches(":focus-visible")
~~~

**الإجابة:** زرار بالماوس [[false]]، و input بالماوس [[true]]، وزرار بـ Tab [[true]].

**المنطق:** المتصفح بيسأل «المستخدم محتاج يعرف الـ focus فين؟». اللي ضغط زرار بالماوس عارف، فمفيش حلقة. أما حقل الكتابة فهيكتب جواه، فلازم يعرف. والكيبورد دايمًا محتاج.

**الغلطة الشائعة:** تفتكر إن [[:focus-visible]] معناها «كيبورد بس». الـ input بالماوس بيطابق كمان، وده صح.

~~~text الناتج
زرار بالماوس:   false
input بالماوس:  true
زرار بـ Tab:    true
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الموقع فيه [[*:focus { outline: none }]] عشان «شكله وحش»، وفيه [[:focus-visible { border-radius: 4px }]] بيغيّر شكل الزراير المدورة وقت الـ focus. شيل الاتنين واعمل حلقة focus واحدة بتبان على الفاتح والغامق: [[outline: 2px solid var(--ring)]] و [[outline-offset: 2px]].`, done: R`Tab على كل عنصر بيطلّع حلقة 2px أو أكتر، تباينها مع اللي جنبها 3:1 أو أكتر في الثيمين (من مربع اللون في DevTools)، وشكل الزرار المدوّر مبيتغيرش، وبالماوس مفيش حلقة على الزراير.`, sol: R`~~~live 190 190 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حلقة focus</title>
<style>
  :root { --bg: #ffffff; --fg: #0f172a; --ring: #0f766e; color-scheme: light; }
  :root[data-theme="dark"] { --bg: #0b1120; --fg: #f1f5f9; --ring: #2dd4bf; color-scheme: dark; }
  body { margin: 0; padding: 2rem; background: var(--bg); color: var(--fg); font-family: system-ui, sans-serif; }
  :focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
  .pill { padding: .5rem 1.25rem; border: 1px solid currentColor; border-radius: 999px; background: none; color: inherit; font: inherit; }
</style>
</head>
<body>
<main>
  <h1>الحلقة</h1>
  <button class="pill" id="a">زرار مدوّر</button>
  <a id="b" href="#x">لينك</a>
</main>
</body>
</html>
~~~

**ليه شغال:**

- [[:focus-visible]] بيغطي كل عنصر، فمش محتاج تكتبها لكل كومبوننت.
- [[--ring]] توكن ليه قيمة لكل ثيم.
- [[outline]] مبيغيّرش الـ layout، و [[outline-offset]] بيبعّده عشان يبان.
- مسحنا [[border-radius]] من قاعدة الـ focus، فالـ pill فضل مدوّر. و [[outline]] في المتصفحات الحديثة بيتبع الـ radius.
- مسحنا [[*:focus { outline: none }]] خالص. دي كانت بتشيل الحلقة من كل الناس.

**التباين:** 3:1 مطلوب بين الحلقة واللي حواليها (بند 1.4.11): [[#0f766e]] على الأبيض 5.47، و [[#2dd4bf]] على الغامق 10.12.

**الغلطة الشائعة:** تسيب [[outline: none]] وتضيف [[box-shadow]] بس. الظل بيختفي في وضع Forced Colors بتاع ويندوز، و outline لأ.

~~~text الناتج
Tab على الزرار:   solid 2px ، offset 2px ، rgb(15, 118, 110) ، radius 999px
Tab على اللينك:   solid 2px ، offset 2px ، rgb(15, 118, 110)
ضغطة ماوس:        outline-style none ، radius 999px
الثيم الغامق:     solid 2px ، rgb(45, 212, 191)
axe صفر
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** skip link و [[<main id="main" tabindex="-1">]] في صفحة طويلة بهيدر sticky ارتفاعه 64px. امشي بـ Tab لتحت: لينكات بتستخبى تحت الهيدر. صلّحها بـ [[scroll-padding-top: 72px]] على html (WCAG 2.4.11 Focus Not Obscured).`, done: R`أول Tab بيطلّع لينك التخطي و Enter بينقل الـ focus لـ main، ولما تمشي بـ Tab للآخر [[document.activeElement.getBoundingClientRect().top]] دايمًا أكبر من 64، يعني مفيش عنصر عليه focus تحت الهيدر.`, sol: R`~~~live 600 720 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سكرول تحت هيدر ثابت</title>
<style>
  html { scroll-padding-top: 72px; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .skip { position: absolute; inset-inline-start: 1rem; inset-block-start: -4rem; z-index: 2; padding: .5rem 1rem; background: #fff; }
  .skip:focus { inset-block-start: .5rem; }
  header { position: sticky; top: 0; z-index: 1; height: 64px; display: flex; align-items: center; gap: 1rem; padding-inline: 1rem; background: #0f172a; }
  header a { color: #fff; }
  main { padding: 1rem; }
  main:focus { outline: none; }
  p { margin-block: 2.5rem; }
</style>
</head>
<body>
<a class="skip" href="#main">اتخطى للمحتوى</a>
<header><a href="/">الرئيسية</a><a href="/about">عن الموقع</a></header>
<main id="main" tabindex="-1">
  <h1>المقال</h1>
  <p><a href="#1">لينك 1</a></p><p><a href="#2">لينك 2</a></p><p><a href="#3">لينك 3</a></p><p><a href="#4">لينك 4</a></p>
  <p><a href="#5">لينك 5</a></p><p><a href="#6">لينك 6</a></p><p><a href="#7">لينك 7</a></p><p><a href="#8">لينك 8</a></p>
  <p><a href="#9">لينك 9</a></p><p><a href="#10">لينك 10</a></p><p><a href="#11">لينك 11</a></p><p><a href="#12">لينك 12</a></p>
</main>
</body>
</html>
~~~

**ليه شغال:**

- **لينك التخطي:** مستخبي فوق الشاشة وبيظهر مع [[:focus]]، وأول Tab بيوصله. Enter بينقل الـ focus لـ [[main]]، و [[tabindex="-1"]] بيخلي العنصر ياخد focus بالكود من غير ما يدخل ترتيب Tab.
- **[[scroll-padding-top: 72px]]:** المتصفح لما يعمل scroll لعنصر عليه focus بيسيب 72px فاضية فوق: ارتفاع الهيدر 64 وهامش 8.

المشكلة بتبان أكتر لما ترجع بـ Shift+Tab: العنصر بيطلع من فوق، تحت الهيدر.

**الغلطة الشائعة:** تجرّب لتحت بس. Tab لقدام غالبًا بيخلي العنصر تحت، و Shift+Tab هو اللي بيكشف المشكلة.

~~~text الناتج
Tab الأول:  «اتخطى للمحتوى» ظاهر عند top = 8
Enter:      activeElement = main

Tab لتحت على 12 لينك: أصغر top = 184.4

Shift+Tab بـ scroll-padding-top: 72px:
423.4 ، 362.4 ، 301.4 ، 240.4 ، 179.4 ، 118.4 ، 72.4
كله أكبر من 64.

Shift+Tab من غيره:
239.4 ، 178.4 ، 117.4 ، 56.4 ، 21.5
آخر رقمين تحت الهيدر.
axe صفر
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** مودال بـ [[<dialog>]] و [[showModal()]]: فيه حقل وزرار «قفل». افتحه بزرار، وامشي جواه بـ Tab، واقفله بـ Escape.`, done: R`أول ما يفتح الـ focus على الحقل، و Tab بيلف بين الحقل والزرار (وممكن يعدّي على شريط المتصفح) ومبيوصلش لأي عنصر ورا المودال، وبعد Escape [[document.activeElement]] هو زرار الفتح. اتقاس في Chrome 156: الترتيب حقل ← قفل ← المتصفح ← حقل، وبعد Escape رجع للزرار.`, sol: R`~~~live 160 160 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>dialog</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; }
  dialog { padding: 1.5rem; border: 0; border-radius: .75rem; }
  dialog::backdrop { background: #0008; }
</style>
</head>
<body>
<main>
  <h1>الملف الشخصي</h1>
  <button id="open" type="button">عدّل الاسم</button>
  <a id="behind" href="#x">لينك ورا المودال</a>
</main>
<dialog id="dlg" aria-labelledby="dlg-title">
  <h2 id="dlg-title">الاسم الجديد</h2>
  <label for="name">الاسم</label>
  <input id="name">
  <button id="close" type="button">قفل</button>
</dialog>
<script>
  const dlg = document.getElementById("dlg");
  document.getElementById("open").onclick = () => dlg.showModal();
  document.getElementById("close").onclick = () => dlg.close();
$__lt/script>
</body>
</html>
~~~

**[[showModal()]] بيعمل إيه:** بيحط المودال في top layer، وبيعمل الصفحة ورا [[inert]]، فمفيش ضغط ولا Tab يوصلها. بينقل الـ focus لأول عنصر، و Escape بيقفل، والـ focus بيرجع لوحده للزرار اللي فتحه. ده كله من غير ولا سطر trap.

**[[aria-labelledby]]:** بيدّي المودال اسم من العنوان.

**[[BODY]] في الترتيب:** ده شريط المتصفح، مش عنصر ورا المودال. المودال الأصلي مبيحبسش المستخدم جوه الصفحة، وده مسموح.

**الغلطة الشائعة:** تستخدم [[dlg.show()]]. ده بيفتحه عادي من غير modal، فلا فيه backdrop ولا inert ولا Escape.

~~~text الناتج
بعد الفتح:      name
Tab 1:          close
Tab 2:          BODY (شريط المتصفح)
Tab 3:          name
بعد Escape:     open (زرار الفتح) ، dialog.open = false
axe صفر
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة فيها بالترتيب: [[<button>]] ثم [[<input>]] ثم [[<div tabindex="2">]] ثم [[<div tabindex="1">]] ثم [[<a href="#">]]. ترتيب Tab هيبقى إيه؟ وليه الـ tabindex الموجب ممنوع تقريبًا؟`, done: R`الترتيب: [[tabindex="1"]] ثم [[tabindex="2"]] ثم الزرار ثم الـ input ثم اللينك (الموجب بيتنط قبل كل الصفحة)، واتأكدت بالضغط على Tab. وكتبت إن الحل [[0]] أو [[-1]] بس، والترتيب ييجي من ترتيب الـ HTML.`, sol: R`~~~live 170 170 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>ترتيب Tab</title></head>
<body>
<main>
  <h1>الترتيب</h1>
  <button id="btn">زرار</button>
  <input id="inp" aria-label="حقل">
  <div id="two" tabindex="2">tabindex 2</div>
  <div id="one" tabindex="1">tabindex 1</div>
  <a id="lnk" href="#">لينك</a>
</main>
</body>
</html>
~~~

**الإجابة:** [[tabindex="1"]] ثم [[tabindex="2"]] ثم الزرار ثم الـ input ثم اللينك.

**القاعدة:** المتصفح بياخد كل الأرقام الموجبة الأول بترتيبها، وبعدين كل اللي عليهم 0 أو طبيعي، بترتيب الـ HTML.

**ليه الموجب ممنوع تقريبًا:** عنصر واحد بـ [[tabindex="1"]] بيتنط قبل الصفحة كلها، حتى الهيدر. ولو حد زوّد عنصر جديد، الترتيب كله بيتلخبط، وصيانة أرقام على موقع كامل مستحيلة.

- [[0]]: اعمل العنصر يتوصله بـ Tab، بترتيب الـ HTML.
- [[-1]]: بالكود بس.

**الغلطة الشائعة:** تصلّح ترتيب غريب بـ tabindex موجب. السبب غالبًا إن ترتيب الـ HTML مش مطابق الشكل، فصلّح الـ HTML.

~~~text الناتج
Tab: one ← two ← btn ← inp ← lnk
~~~` },
            { lvl: 'تحدي', t: R`**مسألة:** mega menu بيفتح بـ [[:hover]] بس، فبالكيبورد اللينكات اللي جواه مخفية ومبتتوصلش. خليه يفتح بالكيبورد كمان من غير JavaScript بـ [[:focus-within]]، ويفضل مفتوح وانت ماشي جواه بـ Tab، ويتقفل لما تخرج منه.`, done: R`بالماوس بعيد: Tab على عنوان القسم بيفتح المنيو، و Tab جواه بيعدّي على كل لينك وهو باين، و Tab بعد آخر لينك بيقفله. والـ outline باين على كل لينك.`, sol: R`~~~live 140 140 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>mega menu</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  nav > ul { display: flex; gap: 1rem; margin: 0; padding: 1rem; list-style: none; }
  .has-mega { position: relative; }
  .mega { position: absolute; inset-block-start: 100%; inset-inline-start: 0; min-inline-size: 14rem; margin: 0; padding: 1rem; list-style: none;
          background: #fff; box-shadow: 0 .5rem 1rem #0003; visibility: hidden; opacity: 0; }
  .has-mega:hover .mega,
  .has-mega:focus-within .mega { visibility: visible; opacity: 1; }
  a:focus-visible { outline: 2px solid #0f766e; outline-offset: 2px; }
</style>
</head>
<body>
<nav aria-label="الرئيسية">
  <ul>
    <li class="has-mega">
      <a id="top" href="/products">المنتجات</a>
      <ul class="mega">
        <li><a id="m1" href="/products/audio">سماعات</a></li>
        <li><a id="m2" href="/products/watches">ساعات</a></li>
        <li><a id="m3" href="/products/bags">شنط</a></li>
      </ul>
    </li>
    <li><a id="next" href="/offers">العروض</a></li>
  </ul>
</nav>
<main><h1>الرئيسية</h1></main>
</body>
</html>
~~~

**ليه شغال:**

- [[:focus-within]] على الأب بيطابق لو أي حد جواه عليه focus، فالـ selector الواحد بيغطي الماوس والكيبورد.
- [[visibility: hidden]]، مش [[display: none]] لوحده، بتشيل اللينكات من Tab وهي مقفولة. ولما الأب ياخد focus تبقى [[visible]]، فـ Tab اللي بعدها يدخل.
- لما الـ focus يخرج من الـ [[li]]، الـ selector مبيطابقش، فبتقفل لوحدها.

**ملاحظة من 1.4.13:** المحتوى اللي بيظهر بالـ hover لازم الماوس يقدر يتحرك عليه، وعشان كده [[.mega]] جوه الـ [[li]].

**الغلطة الشائعة:** تخبّي بـ [[opacity: 0]] بس، فالمنيو يبان مقفول بس Tab يمشي جوه لينكات مش شايفها.

~~~text الناتج
الماوس بعيد:
Tab 1  top   (المنتجات)   القايمة visible
Tab 2  m1                 visible
Tab 3  m2                 visible
Tab 4  m3                 visible
Tab 5  next               hidden

scripts: 0 ، axe صفر
~~~` },
          ],
          desc: R`جرّب موقعك بـ Tab و Shift+Tab و Enter و Space و Escape بس. كل حاجة بتتضغط لازم يتوصلها، والـ focus لازم يبقى باين، والترتيب منطقي.

[[:focus-visible]] بيظهر الـ outline لما المستخدم ماشي بالكيبورد بس، فمفيش سبب تشيله. و [[tabindex="0"]] بيدخّل عنصر في الـ Tab (نادرًا تحتاجه)، و [[tabindex="-1"]] بيخليه ياخد focus من الكود بس. ولينك «تخطى للمحتوى» كأول حاجة في الصفحة بيوفّر على مستخدم الكيبورد 20 Tab.`,
          example: R`<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:inset-s-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">
  تخطى للمحتوى
</a>
<main id="main" tabIndex={-1}>...</main>
<button className="rounded-lg px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">حفظ</button>
// globals.css
:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 2px; }`,
          try: R`سيب الماوس وامشي في موقعك بالكيبورد بس: سجّل دخول، وافتح منيو، واقفل مودال. كل مرة الـ focus يختفي أو يروح مكان غريب اكتبها. وبعدين دوس Tab أول ما الصفحة تفتح وشوف لينك التخطي.`,
          flag: "script",
          deep: {
            why: R`ناس كتير مش بتستخدم ماوس: إعاقة حركية، أو نظر ضعيف مع قارئ شاشة، أو مبرمج بيحب الكيبورد. وأشهر غلطة [[outline: none]] على كل حاجة عشان «شكلها وحش»، فالموقع يبقى مستحيل من الكيبورد.`,
            how: R`الـ Tab بيمشي على العناصر اللي بتاخد focus لوحدها (a بـ href، و button، و input، و select، و textarea، و summary) بترتيبها في الـ HTML. [[tabindex="0"]] بيضيف أي عنصر للترتيب ده في مكانه الطبيعي. [[tabindex="-1"]] بيخليه يقبل [[element.focus()]] من غير ما يدخل الـ Tab. وأي رقم موجب ([[tabindex="3"]]) بيعمل ترتيب منفصل ويلخبط كل حاجة: متستخدموش.

[[:focus]] بتتطبق مع أي focus (ماوس أو كيبورد). [[:focus-visible]] المتصفح هو اللي بيقرر: لما تدوس بالماوس على زرار مبتظهرش، ولما تيجي بـ Tab بتظهر، وفي حقول الكتابة دايمًا بتظهر (لأنك هتكتب). فالـ outline موجود للي محتاجه ومش بيضايق الباقي.

إدارة الـ focus: لما تفتح مودال حط الـ focus جواه، ولما يقفل رجّعه للزرار. لما تمسح عنصر من قايمة، ودّي الـ focus للي بعده. لما تتنقل لصفحة في SPA، ودّيه للعنوان أو الـ main. و Radix بيعمل أول اتنين لوحده.

و attribute [[inert]] بيخلي جزء كامل من الصفحة مش بيتوصله ولا بيتقري، مفيد للمحتوى اللي ورا drawer مفتوح.`,
            when: R`مع كل مكون تفاعلي بتعمله: اختبره بالكيبورد قبل ما تقول خلص. و [[focus-visible:]] على كل زرار ولينك شكله مخصص.`,
            mistakes: R`[[outline: none]] من غير بديل. [[tabindex]] موجب. div بيتضغط ومش بيتوصله. مودال بيتقفل والـ focus يرجع لأول الصفحة. وفي Tailwind v4 [[outline-none]] بقى بيشيل الـ outline فعلًا، و [[outline-hidden]] هو اللي بيسيب outline شفاف يبان في وضع التباين العالي (forced colors) بتاع ويندوز.`
          },
          teach: R`## ٣ حاجات: لينك تخطي، ومكان يستقبل الـ focus، و outline يبان بالكيبورد بس

المثال فيه لينك «تخطى للمحتوى» مستخبي لحد ما ياخد focus، و [[<main>]] يقدر يستقبل الـ focus لما اللينك يتداس، وزرار عليه outline بلون البراند. حطيناه في صفحة React + Tailwind 4.3.3 (Vite) بـ [[dir="rtl"]] وشاشة 800×600، وضفنا قبل الـ main هيدر فيه لينكين عشان نشوف التخطي بيعدّي عليهم، ومشينا فيها بالكيبورد من Playwright في Chrome، وقسنا كل خطوة بـ [[getComputedStyle]] و [[getBoundingClientRect]].

---

## ١. لينك التخطي

~~~text JSX
<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:inset-s-2 focus:z-50 focus:rounded focus:bg-white focus:p-3">
  تخطى للمحتوى
</a>
~~~

[[href="#main"]]: الـ [[#]] معناها «عنصر في نفس الصفحة الـ id بتاعه main». الضغط عليه بينزل للعنصر ده من غير تحميل صفحة.

### [[sr-only]]: مستخبي من الشاشة بس

sr = screen reader. القاعدة اللي Tailwind طلّعها (من ملف الـ CSS بعد الـ build):

~~~text CSS ناتج
.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}
~~~

يعني العنصر بقى ١×١ بكسل، و [[clip-path: inset(50%)]] قصّه لحد ما مفيش حاجة باينة. بس هو لسه موجود في الـ DOM، فقارئ الشاشة بيقراه والـ Tab بيوصله. ولو كنا استخدمنا [[display: none]] كان اختفى من الاتنين.

### [[focus:]]: كل اللي بعدها يتطبق وقت الـ focus بس

[[focus:X]] بتطلّع قاعدة على [[:focus]]. القواعد اللي طلعت:

| الكلاس | القاعدة |
|---|---|
| [[focus:not-sr-only]] | يرجّع كل حاجة: [[clip-path:none]] و [[width:auto]] و [[height:auto]] و [[position:static]]... |
| [[focus:fixed]] | [[position:fixed]]: مثبّت في الشاشة فوق أي حاجة |
| [[focus:top-2]] | [[top: calc(var(--spacing) * 2)]] = 0.5rem = 8px |
| [[focus:inset-s-2]] | [[inset-inline-start]] = 8px. الـ s = start: بداية السطر، يمين في العربي وشمال في الإنجليزي |
| [[focus:z-50]] | [[z-index: 50]]: فوق باقي الصفحة |
| [[focus:rounded]] | [[border-radius: .25rem]] |
| [[focus:bg-white]] | خلفية بيضا |
| [[focus:p-3]] | padding = 12px |

ليه [[fixed]] بيكسب [[static]] اللي جاي من [[not-sr-only]]؟ لأن Tailwind بيرتّب القواعد في الملف، و [[focus:fixed]] جاية بعدها.

### القياس

~~~text اتقاس في Chrome
وقت التحميل:   rect x=800 y=-1  1×1          position=absolute  clip=inset(50%)
بعد أول Tab:   rect x=667 y=8   124.6×48     position=fixed     clip=none  bg=rgb(255,255,255)  padding=12px  z=50
~~~

أول Tab اللينك ظهر فوق على اليمين: [[y=8]] من [[top-2]]، وحافته اليمين عند 792 يعني 8px من حافة الشاشة (800) من [[inset-s-2]]. والارتفاع 48 = سطر الكلام + 12px فوق و 12px تحت.

---

## ٢. الـ main

~~~text JSX
<main id="main" tabIndex={-1}>...</main>
~~~

- [[id="main"]]: الهدف بتاع [[#main]].
- [[tabIndex={-1}]]: في JSX بيتكتب [[tabIndex]] بحرف I كبير، وهو [[tabindex]] في HTML. القيمة [[-1]] معناها «يقبل focus من الكود أو من لينك، بس الـ Tab ميقفش عنده».

بعد Enter على لينك التخطي، ثم Tab:

~~~text اتقاس في Chrome
Enter:  activeElement = MAIN#main   location.hash = #main   (لينك التخطي رجع 1×1)
Tab:    activeElement = BUTTON#save
~~~

يعني الـ focus نفسه بقى على الـ main، والـ Tab اللي بعده بدأ من جواه وعدّى لينكين الهيدر.

وجربنا نفس الصفحة من غير [[tabIndex]] (HTML عادي): بعد Enter الصفحة نزلت، بس [[document.activeElement]] فضل [[BODY]]، يعني مفيش عنصر عليه focus وقارئ الشاشة مش هيقول إنه وصل حاجة. (الـ Tab الجاي في Chrome كمّل من الـ main برضه، لأن المتصفح بيفتكر «نقطة البداية»، بس ده مش كفاية لقارئ الشاشة.) فـ [[tabIndex={-1}]] هو اللي بيخلّي الـ focus يتنقل فعلًا.

---

## ٣. الزرار

~~~text JSX
<button className="rounded-lg px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">حفظ</button>
~~~

- [[rounded-lg]] تدوير 8px، و [[px-4]] padding 16px يمين وشمال، و [[py-2]] 8px فوق وتحت.
- [[focus-visible:]] زي [[focus:]] بس على [[:focus-visible]]. والقواعد اللي طلعت:

~~~text CSS ناتج
.focus-visible\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}
.focus-visible\:outline-offset-2:focus-visible{outline-offset:2px}
.focus-visible\:outline-brand:focus-visible{outline-color:var(--color-brand)}
~~~

[[outline-brand]] اشتغلت لأن الـ CSS فيه [[@theme { --color-brand: oklch(0.55 0.2 265); }]] (درس [[@theme]]). و [[outline-offset]] = مسافة بين الزرار والخط حواليه.

القياس بعد ما وصلنا للزرار بالـ Tab، وبعد ما دسنا عليه بالماوس:

| إزاي الـ focus جه | [[:focus]] | [[:focus-visible]] | الـ outline |
|---|---|---|---|
| Tab | true | true | [[solid 2px oklch(0.55 0.2 265)]] و offset 2px |
| ضغطة ماوس | true | false | [[none]] |

وده الفرق كله: المتصفح هو اللي بيقرر [[:focus-visible]]، وبيقول «أيوه» مع الكيبورد و «لأ» مع الماوس على الزراير. وفي حقول الكتابة بيقول «أيوه» دايمًا.

---

## ٤. نفس الفكرة بـ CSS عادي

~~~text globals.css
:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 2px; }
~~~

سطر [[// globals.css]] في المثال مجرد اسم الملف، والسطر اللي بعده CSS. الـ selector هنا [[:focus-visible]] لوحده من غير عنصر قبله، يعني «أي عنصر». [[outline]] اختصار لـ 3 خصائص مرة واحدة: العرض (2px) والشكل (solid) واللون. وبيطبق على الموقع كله، فمش محتاج تكتب كلاسات على كل زرار.

وجربنا كمان: الـ main لما بياخد focus من الكود بعد ضغطة ماوس، [[:focus-visible]] بتطلع false والـ outline [[none]]. ولو اتنقل له بالكيبورد (Enter على اللينك) بيبقى عليه outline، فلو مش عايزه على عنصر مش تفاعلي زي main أو h1 اشيله منه هو بس.

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[sr-only]] | يخبي من الشاشة ويسيب العنصر لقارئ الشاشة والـ Tab |
| [[focus:not-sr-only focus:fixed ...]] | يظهر لينك التخطي فوق في ركن البداية وقت الـ focus بس |
| [[tabIndex={-1}]] | الـ main يستقبل الـ focus من اللينك، والـ Tab الجاي يكمّل من جواه |
| [[focus-visible:outline-*]] | outline بالكيبورد بس |
| [[:focus-visible { outline: ... }]] | نفس الكلام للموقع كله بقاعدة واحدة |

ومتشيلش الـ outline من غير بديل: [[:focus-visible]] أصلًا مش هيضايق اللي بيستخدم الماوس.`,
          lines: [
            R`لينك التخطي: مخفي بـ [[sr-only]]، وأول ما ياخد focus بيظهر فوق في ركن البداية.`,
            R`نص اللينك بالعربي، وهو اللي بيتقري وبيبان لما الـ focus يوصله.`,
            R`قفلة اللينك؛ لازم يبقى أول عنصر بياخد focus في الصفحة عشان أول Tab يوصله.`,
            R`المحتوى. [[tabIndex={-1}]] عشان الـ focus يتنقل له فعلًا لما تدوس اللينك.`,
            "زرار عليه outline واضح بلون البراند، لما ييجي من الكيبورد بس.",
            "أو قاعدة واحدة للموقع كله: أي عنصر ياخد focus من الكيبورد عليه outline."
          ],
          sol: R`دي تجربة ملهاش إجابة واحدة، بس النتيجة الكويسة شكلها قايمة زي دي: «بعد ما فتحت المودال الـ focus فضل ورا على الصفحة»، «زرار إغلاق المنيو مش بيتوصله»، «الـ dropdown بيفتح بالماوس بس»، «بعد ما المودال يقفل الـ focus بيروح لأول الصفحة»، «الـ outline مختفي على الزراير لأن فيه [[outline: none]] في الـ CSS»، «ترتيب الـ Tab بيقفز من الهيدر للفوتر بسبب [[tabindex]] موجب». كل واحدة منهم bug حقيقي تصلّحه.

أول ما الصفحة تفتح وتدوس Tab: لينك «تخطى للمحتوى» بيظهر فوق في الركن ناحية بداية السطر (يمين في العربي) على خلفية بيضا. Enter: الصفحة بتنزل للـ main والـ focus نفسه بيبقى عليه (ده سبب [[tabIndex={-1}]]: من غيره [[document.activeElement]] بيفضل الـ body)، والـ Tab اللي بعده بيبدأ من جوه المحتوى مش من الهيدر. ولو دوست عليه بالماوس (نادر) مش هيبان outline، بالكيبورد هتلاقي outline الـ brand بـ offset 2px.

لو لينك التخطي مظهرش، اتأكد إنه أول عنصر في الـ body فعلًا وإن مفيش حاجة قبله بتاخد الـ focus (زي بانر الكوكيز)، وإن [[focus:not-sr-only]] مكتوبة صح.`
        },
        {
          cmd: "contrast ratio",
          ref: [
            { t: "W3C: Understanding SC 1.4.3 Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
            { t: "W3C: relative luminance (WCAG 2.2)", url: "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance" },
            { t: "axe: color-contrast rule", url: "https://dequeuniversity.com/rules/axe/4.10/color-contrast" },
            { t: "MDN: var()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/var" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          title: "الكلام الرمادي الفاتح اللي محدش بيعرف يقراه",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** احسب بالمعادلة بإيدك (أو في الكونسول) تباين [[#777777]] و [[#767676]] على الأبيض. الفرق بينهم درجة واحدة في كل قناة: الاتنين بيعدّوا AA؟`, done: R`[[#777777]] = 4.48:1 ساقط، و [[#767676]] = 4.54:1 ناجح. عرفت إن الحد بالظبط 4.5 مفيهوش تقريب، وإن «قريب من 4.5» مش كفاية.`, sol: R`~~~js console
const ch = (v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const L = (v) => { const c = ch(v); return 0.2126 * c + 0.7152 * c + 0.0722 * c; };   // رمادي: القنوات متساوية
const ratio = (v) => 1.05 / (L(v) + 0.05);
console.log(ratio(0x77).toFixed(2), ratio(0x76).toFixed(2));
~~~

**بالإيد:** الأبيض إضاءته 1، فالمعادلة [[(1 + 0.05) / (L + 0.05)]]. و [[0x77]] = 119، فالقناة 119 ÷ 255 = 0.4667، وبعد المنحنى ≈ 0.184. فالنسبة 1.05 ÷ 0.234 ≈ 4.48.

**القراية:** المطلوب في AA للكلام العادي 4.5:1. درجة واحدة في كل قناة نقلتك من ساقط لناجح.

**الغلطة الشائعة:** تقرّب 4.48 لـ 4.5. WCAG مفيهاش تقريب: الحد 4.5 بالظبط، و 4.499 ساقط.

~~~text الناتج
#777777 على الأبيض: 4.48:1  ساقط
#767676 على الأبيض: 4.54:1  ناجح
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** اكتب [[contrast(a, b)]] بتاخد لونين hex وترجّع النسبة بحرفين بعد العلامة (luminance لكل قناة، و [[(L1 + 0.05) / (L2 + 0.05)]]). واكتب اختبارات: أسود وأبيض = 21، ونفس اللون = 1، والترتيب مبيفرقش، و [[#777777]] على الأبيض = 4.48.`, done: R`الأربع اختبارات بيعدّوا، والدالة بترجّع نفس رقم DevTools لـ ٣ ألوان من موقعك.`, sol: R`~~~js contrast.mjs
function channel(v) {
  const s = v / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}
~~~

~~~js contrast.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { contrast } from "./contrast.mjs";

test("أسود وأبيض = 21", () => assert.equal(contrast("#000000", "#ffffff"), 21));
test("نفس اللون = 1", () => assert.equal(contrast("#123456", "#123456"), 1));
test("الترتيب مبيفرقش", () => assert.equal(contrast("#777777", "#ffffff"), contrast("#ffffff", "#777777")));
test("#777777 على الأبيض = 4.48", () => assert.equal(contrast("#777777", "#ffffff"), 4.48));
~~~

~~~bash
node --test contrast.test.mjs
~~~

**الخطوات:**

1. [[channel]]: يحوّل القناة لقيمة خطية، لأن العين مش بتشوف الدرجات بالتساوي.
2. [[luminance]]: الأخضر وزنه 0.7152 لأن العين أحسست بيه.
3. [[contrast]]: الأفتح فوق، و 0.05 بتمنع القسمة على صفر. و [[sort]] بتخلي الترتيب ميفرقش.

**الغلطة الشائعة:** تستخدم [[0.03928]] بدل [[0.04045]]. دي قيمة قديمة في نص WCAG، والفرق مش بيأثر على ألوان 8-bit، بس الثانية هي الصح في sRGB. أو تنسى [[Number]]، فـ [[toFixed]] ترجّع نص.

~~~text الناتج
ℹ tests 4
ℹ pass 4
ℹ fail 0
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في كارت منتج: الكلام الباهت [[#8a8f98]] على أبيض، و badge «عرض» خلفيته [[#f59e0b]] (كهرماني) والكلام عليه أبيض. قيس الاتنين وصلّحهم من غير ما الكهرماني يتغير.`, done: R`قبل: 3.25:1 للباهت و 2.15:1 للـ badge. بعد: الباهت [[#6b7280]] (‏4.83:1)، والـ badge فضل كهرماني بس الكلام عليه غامق [[#1f2937]] (‏6.83:1)، و axe مبيطلّعش [[color-contrast]].`, sol: R`~~~live 200 200 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كارت منتج</title>
<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; background: #fff; }
  .muted { color: #6b7280; }
  .badge { display: inline-block; padding: .125rem .625rem; border-radius: 1rem; background: #f59e0b; color: #1f2937; }
</style>
</head>
<body>
<main>
  <h1>سماعة لاسلكية</h1>
  <p class="muted">بطارية 30 ساعة</p>
  <span class="badge">عرض</span>
</main>
</body>
</html>
~~~

**التصليح:**

- الباهت: [[#8a8f98]] فاتح زيادة، فنغمّقه لـ [[#6b7280]].
- الـ badge: الكهرماني لازم يفضل. الأبيض عليه ساقط، فنغيّر لون الكلام مش الخلفية: الكهرماني فاتح، فالكلام الغامق هو الحل.

**القاعدة:** لما الخلفية ثابتة، حرّك لون الكلام.

**الغلطة الشائعة:** تكبّر الخط أو تعمله bold. الكلام الكبير (24px، أو 18.66px عريض) بس اللي بياخد 3:1، و 2.15 ساقط حتى كده.

~~~text الناتج
                       قبل       بعد
الكلام الباهت          3.25:1    4.83:1
الـ badge              2.15:1    6.83:1

axe قبل: color-contrast (1)
axe بعد: صفر
~~~` },
            { lvl: 'سريع', t: R`**قارن وقيس:** لون الـ placeholder الافتراضي في Chrome كام؟ ([[getComputedStyle(input, "::placeholder").color]]). وتباينه كام على الأبيض؟ وقارنه بـ [[#a9a9a9]] اللي ديزاينر حطه «عشان أنعم».`, done: R`Chrome 156 بيدّي [[rgb(117, 117, 117)]] = [[#757575]] ‏4.61:1 ناجح، و [[#a9a9a9]] ‏2.35:1 ساقط. فالتغيير «الناعم» كسر حاجة كانت سليمة.`, sol: R`~~~js console
const input = document.querySelector("input");
getComputedStyle(input, "::placeholder").color;
~~~

**القراية:** الافتراضي في Chrome 156 [[rgb(117, 117, 117)]] = [[#757575]]، وده معمول عشان يعدّي 4.5:1 على الأبيض. لون الديزاينر [[#a9a9a9]] بيقع.

**الـ placeholder بيتحسب؟** أيوه، كلام وبيتقري، فـ 4.5:1 مطلوبة.

**الغلطة الشائعة:** axe مطلّعش حاجة على [[#a9a9a9]] في التجربة، فالتقرير نضيف والمشكلة موجودة. قس بإيدك. وكمان الـ placeholder مش بديل لـ label.

~~~text الناتج
Chrome:    rgb(117, 117, 117) = #757575 = 4.61:1  ناجح
الديزاينر: #a9a9a9 = 2.35:1  ساقط
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** شغّل axe على صفحة (من الـ extension أو [[@axe-core/playwright]]) وخد الـ JSON. في [[violations]] دوّر على [[color-contrast]]، وطلّع من كل [[nodes[i].any[0].data]] الـ [[fgColor]] و [[bgColor]] و [[contrastRatio]] و [[expectedContrastRatio]] في جدول متترتب من الأسوأ.`, done: R`جدول بكل عنصر ساقط ونسبته والمطلوب، والأسوأ فوق، وكل لون مكرر في أكتر من عنصر بقى صف واحد بعدد مرات ظهوره، فعرفت أنهي توكن واحد لو اتصلّح هيحل أكتر مشاكل.`, sol: R`~~~js report.mjs
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const browser = await chromium.launch({ channel: "chrome" });
const page = await (await browser.newContext()).newPage();
await page.goto(process.argv[2]);

const { violations } = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
await browser.close();

const rows = new Map();
for (const v of violations) {
  for (const node of v.nodes) {
    const d = node.any[0].data;
    const key = $__bt$__{d.fgColor} على $__{d.bgColor}$__bt;
    const row = rows.get(key) ?? { key, ratio: d.contrastRatio, need: d.expectedContrastRatio, count: 0 };
    row.count++;
    rows.set(key, row);
  }
}

const sorted = [...rows.values()].sort((a, b) => a.ratio - b.ratio);
for (const r of sorted) console.log(r.ratio, "المطلوب", r.need, "×" + r.count, r.key);
~~~

~~~bash
npm i -D playwright-core @axe-core/playwright
node report.mjs http://localhost:4000/page
~~~

**ليه [[Map]]:** المفتاح هو الزوج (لون الكلام على الخلفية). لو ٣ عناصر بنفس الزوج، ده صف واحد بعدد ٣، وده معناه توكن واحد يتصلّح ويحل ٣ مشاكل.

**ليه الترتيب مش كفاية:** الأسوأ رقمًا هو اللي فوق، بس ابدأ بأكبر عدد. هنا 2.14 مرة واحدة، و 2.32 تلات مرات.

**[[node.any[0].data]]:** axe بيحط تفاصيل كل فحص هناك، ومعاه [[fgColor]] و [[bgColor]] و [[contrastRatio]] و [[expectedContrastRatio]].

**الغلطة الشائعة:** تلف على [[violations]] بس وتنسى [[nodes]]. كل violation هو rule واحدة، والعناصر جواها.

~~~text الناتج
2.14 المطلوب 4.5:1 ×1 #ffffff على #f59e0b
2.32 المطلوب 4.5:1 ×3 #aaaaaa على #ffffff
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من WCAG 2.2 بند 1.4.11 Non-text Contrast: إيه اللي محتاج 3:1 غير الكلام؟ وإيه المستثنى؟`, done: R`لستة: حدود الحقول، وحلقة الـ focus، والأيقونات اللي ليها معنى، وخطوط الرسوم البيانية، وحالة الـ checkbox. والمستثنى: العناصر الـ disabled، واللوجوهات، والحاجات اللي شكلها من المتصفح ومحدش غيّره.`, sol: R`**إجابة نموذجية من WCAG 2.2، بند 1.4.11 Non-text Contrast:**

3:1 مطلوب لـ:

- حدود الحقول، لو الحد هو اللي بيعرّف إن ده حقل.
- حلقة الـ focus.
- الأيقونات اللي ليها معنى.
- خطوط الرسوم البيانية.
- حالة الـ checkbox والـ radio.

المستثنى:

- العناصر الـ disabled.
- اللوجوهات.
- الحاجات اللي شكلها من المتصفح ومحدش غيّره.
- لو الشكل لازم يبقى كده عشان يوصّل المعلومة (زي علم أو صورة حقيقية).

**مثال سريع:** حد الـ input [[#d1d5db]] على الأبيض 1.47:1، وده ساقط لأن البند بيطلب 3:1. اتحسب بدالة [[contrast]] اللي فاتت.

**الغلطة الشائعة:** تطبّق 4.5:1 على الأيقونات أو 3:1 على الكلام. دول بندين مختلفين.

~~~text الناتج
لستة ٥ بنود مطلوبة ، و ٤ مستثناة.
(إجابة من الوثائق، مش ناتج تشغيل.)
~~~` },
          ],
          desc: R`التباين نسبة بين إضاءة لون الكلام ولون الخلفية، من 1:1 (نفس اللون) لـ 21:1 (أسود على أبيض). WCAG AA بيطلب [[4.5:1]] للكلام العادي، و [[3:1]] للكلام الكبير (حوالي 24px، أو 18.5px bold) ولحدود الحقول والأيقونات المهمة.

أشهر مشكلة: [[text-gray-400]] على أبيض عشان «شيك». نسبته حوالي 2.6:1، يعني ساقط.`,
          example: R`.muted { color: var(--color-gray-500); }
.hint { color: var(--color-gray-400); }
.dark .muted { color: var(--color-gray-400); }
.input { border: 1px solid var(--color-gray-500); }
.btn-primary { background: var(--color-indigo-600); color: white; }
.on-image { background: rgb(0 0 0 / 0.55); color: white; }
@media (prefers-contrast: more) {
  .muted { color: var(--color-gray-700); }
}`,
          try: R`في Chrome DevTools اختار أي كلام، وفي Styles دوس على مربع اللون: هيقولك Contrast ratio وعلامة صح أو غلط لـ AA و AAA. وكمان Lighthouse › Accessibility بيطلّع كل العناصر اللي ساقطة.`,
          flag: "script",
          deep: {
            why: "مش بس لضعاف النظر: أي حد ماسك موبايل في الشمس، أو شاشة رخيصة، أو كبير في السن. الكلام الباهت أشهر مشكلة accessibility في المواقع (موجود في أغلب الصفحات حسب مسح WebAIM السنوي)، وأسهل واحدة تتحل.",
            how: R`النسبة = (L1 + 0.05) / (L2 + 0.05)، حيث L الـ relative luminance: إضاءة اللون محسوبة بأوزان للأحمر والأخضر والأزرق حسب حساسية العين. الأبيض 1 والأسود 0، فأقصى نسبة 21.

الحدود: AA للكلام العادي 4.5، وللكبير 3. وللعناصر اللي مش كلام (حدود حقل، أو أيقونة لوحدها بتعني حاجة، أو شكل الـ focus) 3. و AAA أعلى (7 و 4.5). الزراير الـ disabled مستثناة، بس الـ placeholder كلام ولازم يتقري.

الألوان بـ oklch بتسهّل: الـ L فيها قريبة من اللي العين شايفاه، ففرق كبير في L = تباين كبير غالبًا. في الرماديات (gray و slate و zinc و neutral و stone) على خلفية بيضا: 600 و 700 للكلام بأمان، و 500 على الحافة، و 400 وأفتح للزينة بس. أما الألوان الفاتحة بطبيعتها (yellow و amber و lime و green و emerald و teal و cyan و sky و orange) فحتى 600 بيسقط (بين 3:1 و 4:1 تقريبًا)، ومحتاجة 700 أو أغمق، فاتأكد بالأداة.

وفي الـ dark mode متقلبش الألوان بالظبط: أبيض صافي على أسود صافي بيتعب العين، الأحسن رمادي فاتح على رمادي غامق جدًا، ولسه فوق 4.5.`,
            when: "وقت اختيار الـ palette، ومع كل لون كلام جديد، وفي الوضعين الفاتح والغامق.",
            mistakes: "تختار الألوان من التصميم على شاشة غالية وتفتكرها واضحة. تعدّي الوضع الفاتح وتنسى الغامق. وتعتمد على اللون بس (حقل أحمر من غير رسالة، أو لينك لونه مختلف من غير underline): اللي عنده عمى ألوان مش هيشوف الفرق."
          },
          teach: R`## رقم واحد بيقولك الكلام مقروء ولا لأ

التباين (contrast ratio) رقم بين 1 و 21 بيقارن إضاءة لونين. المثال فيه ٦ قواعد CSS لونها مختار عشان تعدّي الحد، وواحدة ([[.hint]]) ساقطة عمدًا. حطينا المثال في صفحة HTML بقيم ألوان Tailwind v4 (من [[tailwindcss/theme.css]] نسخة 4.3.3)، وفي Chrome حوّلنا كل لون لـ RGB عن طريق canvas، وحسبنا النسبة بمعادلة WCAG نفسها.

---

## ١. المعادلة في سطرين

~~~text المعادلة
L = 0.2126 × R + 0.7152 × G + 0.0722 × B      (بعد ما R و G و B يتحوّلوا لقيم «خطية» من 0 لـ 1)
النسبة = (L الأفتح + 0.05) ÷ (L الأغمق + 0.05)
~~~

- [[L]] = relative luminance، يعني الإضاءة زي ما العين شايفاها. الأخضر واخد 0.7152 لأن العين أحسّ بيه، والأزرق 0.0722 بس.
- الأبيض L = 1 والأسود L = 0، فأقصى نسبة (1 + 0.05) ÷ (0 + 0.05) = **21**.
- الـ 0.05 موجودة عشان القسمة متبقاش على صفر.

والحدود في WCAG AA:

| العنصر | لازم يبقى على الأقل |
|---|---|
| كلام عادي | 4.5 |
| كلام كبير (حوالي 24px، أو 18.5px bold) | 3 |
| حدود حقل، أيقونة بتعني حاجة، شكل الـ focus | 3 |

---

## ٢. القواعد واحدة واحدة

### [[.muted { color: var(--color-gray-500); }]]

- [[var(--color-gray-500)]]: [[var()]] بتجيب قيمة متغير CSS، والمتغير ده من Tailwind قيمته [[oklch(55.1% 0.027 264.364)]].
- oklch طريقة لكتابة اللون بـ 3 أرقام: L الإضاءة (55.1%)، و C التشبع (0.027 = رمادي تقريبًا)، و H درجة اللون (264 = مايل للأزرق).

~~~text اتقاس في Chrome
gray-500  →  rgb(106, 114, 130)  →  على أبيض 4.84:1   ✓ AA للكلام العادي
~~~

### [[.hint { color: var(--color-gray-400); }]]

~~~text اتقاس في Chrome
gray-400  →  rgb(153, 161, 175)  →  على أبيض 2.6:1   ✗ حتى للكلام الكبير (محتاج 3)
~~~

ده «الرمادي الشيك» اللي في عنوان الدرس.

### [[.dark .muted { color: var(--color-gray-400); }]]

المسافة بين [[.dark]] و [[.muted]] معناها «[[.muted]] اللي جوه عنصر عليه [[.dark]]». القاعدة دي أتقل من [[.muted]] لوحدها (كلاسين مش واحد)، فبتكسب في الوضع الغامق. وعلى خلفية [[gray-950]]:

~~~text اتقاس في Chrome
gray-400 على gray-950 rgb(3, 7, 18)  →  7.74:1   ✓ (حتى AAA)
~~~

نفس اللون اللي ساقط على أبيض ناجح على غامق. التباين دايمًا **بين لونين**، مش صفة في لون لوحده.

### [[.input { border: 1px solid var(--color-gray-500); }]]

[[border]] اختصار: سُمك 1px، وشكل [[solid]] (خط متصل)، واللون. حد الحقل مش كلام، فمحتاج 3 بس، و gray-500 عامل 4.84. لو كان gray-400 (2.6) الحقل كان هيبان كأنه مش موجود.

### [[.btn-primary { background: var(--color-indigo-600); color: white; }]]

~~~text اتقاس في Chrome
indigo-600 → rgb(79, 57, 246)  مع أبيض  →  6.46:1   ✓
~~~

هنا الخلفية هي الغامقة والكلام هو الفاتح، والمعادلة مش فارق معاها مين فوق مين.

### [[.on-image { background: rgb(0 0 0 / 0.55); color: white; }]]

- [[rgb(0 0 0 / 0.55)]]: أسود، و [[/ 0.55]] = شفافية 55% (alpha). يعني طبقة سودا نص شفافة ورا الكلام.
- أسوأ حالة إن الصورة اللي تحتها بيضا خالص. خلطنا الطبقة على أبيض:

~~~text اتقاس في Chrome
فوق صورة بيضا:  rgb(115, 115, 115)  مع كلام أبيض  →  4.74:1  ✓
فوق صورة سودا:  rgb(0, 0, 0)        مع كلام أبيض  →  21:1    ✓
~~~

فمهما كانت الصورة الكلام فوق 4.5. لو قللت الـ 0.55 لـ 0.4 مثلًا، الحالة البيضا هتسقط.

### [[@media (prefers-contrast: more)]]

[[@media]] = طبّق القواعد اللي جوه لو الشرط اتحقق. و [[prefers-contrast: more]] بيتحقق لما المستخدم يطلب تباين أعلى من إعدادات النظام (زي Increase contrast في إعدادات الماك، حسب الـ docs؛ و DevTools › Rendering بيعمله emulate). عملنا emulate للإعداد ده من Playwright:

~~~text اتقاس في Chrome
عادي:              .muted = gray-500 → 4.84:1
prefers-contrast:  .muted = gray-700 → rgb(54, 65, 83) → 10.3:1
~~~

---

## ملخص الأرقام

| القاعدة | اللون | الخلفية | النسبة | الحكم |
|---|---|---|---|---|
| [[.muted]] | gray-500 | أبيض | 4.84 | AA ✓ |
| [[.hint]] | gray-400 | أبيض | 2.6 | ✗ |
| [[.dark .muted]] | gray-400 | gray-950 | 7.74 | AAA ✓ |
| [[.input]] (حد) | gray-500 | أبيض | 4.84 | ✓ (محتاج 3) |
| [[.btn-primary]] | أبيض | indigo-600 | 6.46 | AA ✓ |
| [[.on-image]] | أبيض | أسود 55% على أبيض | 4.74 | AA ✓ |
| [[prefers-contrast]] | gray-700 | أبيض | 10.3 | AAA ✓ |

## الخلاصة

- 4.5 للكلام العادي، و 3 للكبير وللحدود والأيقونات.
- النسبة بين لونين: gray-400 ساقط على أبيض وناجح على gray-950.
- كلام فوق صورة: طبقة غامقة نص شفافة، واحسب على أسوأ صورة (بيضا).
- متخمّنش: DevTools بيوريك الرقم لما تدوس على مربع اللون في Styles.`,
          lines: [
            "رمادي 500 على أبيض: حوالي 4.8:1، عدّى للكلام العادي.",
            "رمادي 400 على أبيض: حوالي 2.6:1، ساقط. حتى الـ placeholder المفروض يبقى مقروء.",
            "في الغامق الموضوع بيتقلب: 400 على خلفية شبه سودا بيعدّي.",
            "حدود الحقل محتاجة 3:1 عشان الحقل نفسه يبان: 500 على أبيض بيعدّي، و 400 لأ.",
            "زرار غامق وكلام أبيض: حوالي 6:1.",
            "كلام فوق صورة: طبقة غامقة ورا الكلام تضمن التباين مهما كانت الصورة.",
            "لو المستخدم طالب تباين أعلى من إعدادات النظام...",
            "...خلّي الكلام الباهت أغمق.",
            "قفلة."
          ],
          sol: R`الأرقام اللي هتشوفها على خلفية بيضا (بألوان Tailwind v4، قستها): [[gray-500]] حوالي 4.8:1، يعني AA ✓ للكلام العادي (محتاج 4.5) و AAA ✗ (محتاج 7). [[gray-400]] حوالي 2.6:1، ساقط في الاتنين، وحتى للكلام الكبير (محتاج 3). [[gray-700]] حوالي 10:1 وناجح في كله. والزرار [[indigo-600]] مع أبيض حوالي 6.5:1 ناجح AA. وفي الـ dark: [[gray-400]] على [[gray-950]] حوالي 7.7:1 وده ليه المثال بيستخدمه هناك.

Chrome بيوريك الرقم مع علامة ✓ أو ⚠ جنب AA و AAA، وخط أو اتنين على لوحة الألوان: أي لون تحت الخط ناجح. اسحب اللون لتحت الخط وشوف الرقم بيتغير. Lighthouse › Accessibility بيطلّع «Background and foreground colors do not have a sufficient contrast ratio» ومعاه كل العناصر الساقطة.

الغلط الشائع: تقيس placeholder أو كلام disabled وتفتكره مشكلة لازم تتحل؛ الـ disabled مستثنى من القاعدة، لكن الـ placeholder لو هو الـ label الوحيد يبقى لازم يعدّي. وبرضه Lighthouse مش بيعرف يقيس الكلام اللي فوق صورة، فده لازم تبص عليه بعينك. وفي موقع عربي خلي بالك: axe-core (اللي جوه Lighthouse) بيتخطى الكلام العربي المتصل في فحص التباين (بيفتكره أيقونة، شوف درس «axe و Lighthouse»)، فقيس بـ DevTools على العنصر نفسه.`
        }
      ]
    }
]);
