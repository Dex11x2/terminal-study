// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "HTML: القوايم والاقتباسات",
      l: 1,
      n: "أي مجموعة عناصر قايمة، وأي كلام منقول اقتباس، وكل واحد ليه عنصر بيقول ده للمتصفح",
      pre: [
        { to: "css/مقدمة HTML والـ Tags", why: R`لازم تكون عارف الـ tag والـ attribute وإزاي تفتح ملف HTML في المتصفح` },
        { to: "css/semantic HTML", why: R`الوحدة دي بتكمّل عليه: [[<nav>]] و [[<article>]] وشجرة الـ accessibility` }
      ],
      goal: [
        R`تختار بين [[<ul>]] و [[<ol>]] و [[<dl>]] من معنى المحتوى، وتتحكم في ترقيم [[<ol>]] بـ [[start]] و [[reversed]] و [[type]] و [[value]].`,
        R`تكتب قايمة جوه قايمة صح، وتبني قايمة تنقل ومسار صفحة (breadcrumb) وفهرس محتويات.`,
        R`تعرض بيانات «اسم وقيمة» (مواصفات، أسئلة، قاموس) بـ [[<dl>]] وتعرف إمتى الجدول أحسن.`,
        R`تكتب اقتباس طويل وقصير واسم مصدر بـ [[<blockquote>]] و [[<q>]] و [[<cite>]]، وتربط المقولة بصاحبها بـ [[<figure>]] و [[<figcaption>]].`,
        R`تمسك الغلطات اللي شكلها سليم (قايمة جوه [[<p>]]، [[<ul>]] جوه [[<ul>]] مباشرة) من الـ validator ومن شجرة الـ DOM.`
      ],
      projects: [
        { lvl: 'صغير', dir: "bakery-menu", site: 1, pic: "bakery-menu", t: R`منيو مخبز السنابل`, what: R`مخبز «السنابل» (اسم متخيل) كل زباينه بيسألوا في التليفون نفس التلات أسئلة: عندكم إيه؟ وأطلب إزاي؟ وبتفتحوا إمتى؟ الصفحة دي بترد عليهم. المصمم رسم مفرش كاروهات وتندة ورف العيش، وناقص الكلام في القوايم الصح.
• [[header]]: صورة السنبلة، و [[div]] فيه [[h1]] وفقرة، وبعده صورة الرف بوصفها.
• كل سؤال [[<section>]] بعنوان [[h2]]، وعليه [[aria-labelledby]] بيشاور على العنوان.
• المنيو قايمة من مستويين: [[ul]] فيها قسمين، وجوه كل قسم [[ul]] بأصنافه. والسعر في [[<data>]].
• «إزاي تطلب» [[ol]] من تلات خطوات، فيها لينك [[tel:]]. والمواعيد [[<dl>]].
من دروس «ul و ol» و «قوايم جوه قوايم» و «dl و dt و dd».`, tree: R`bakery-menu/ | فولدر المخبز
  index.html | الصفحة كلها | صفحة واحدة: التلات أسئلة بيتردّ عليهم في شاشة واحدة
  css/ | ملفات الشكل
    site.css | المفرش والتندة والصواني، جاهز | بيرسم الصينية على li القسم، فلازم الأصناف تبقى جواه
  images/ | الرسومات
    wheat.svg | السنبلة، جنب الاسم
    shelf.svg | رف العيش بعرض الصفحة`, done: R`كل قسم في المنيو باين صينية واحدة بأصنافها جواها. المنيو [[<ul>]] جواها اتنين [[<ul>]] وكل واحدة جوه الـ [[<li>]] بتاع قسمها، والخطوات [[<ol>]] من ٣، والمواعيد [[<dl>]] فيها اتنين [[<dt>]] واتنين [[<dd>]]، والـ validator صفر errors.`, ready: R`فك الفولدر، واعمل جواه [[index.html]] بإيدك، وفي الـ [[head]] سطر التصميم [[<link rel="stylesheet" href="css/site.css">]]. ابدأ بالمنيو: أول ما القسم الأول يطلع صينية كاملة، الباقي زيه.

~~~css css/site.css
/* تصميم «مخبز السنابل»: مفرش كاروهات أزرق، وتندة، وصواني على ورق زبدة. القواعد بتمسك tags بس. */
:root { --blue: #2f62aa; --deep: #21467c; --brown: #552c12; --wheat: #f2b632; --cream: #fff9ea; --crust: #96551c }
* { box-sizing: border-box }
body { margin: 0; background: linear-gradient(90deg, #3a6fb766 50%, #0000 50%) 0 0 / 48px 48px, linear-gradient(#3a6fb766 50%, #0000 50%) 0 0 / 48px 48px, #fff; color: var(--brown); font: 19px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, ul, ol, dl, dd { margin: 0; padding: 0 }
a { color: var(--deep); font-weight: 700 }
:focus-visible { outline: 3px solid var(--deep); outline-offset: 3px }

/* الواجهة: يافطة، وتندة مقلمة، ورف العيش */
header, main, footer { max-width: 1040px; margin-inline: auto; background: var(--cream) }
header { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 0 22px; margin-top: 36px }
header > img:first-child { width: 86px; margin-inline-start: 44px }
header > div { padding: 24px 0; padding-inline-end: 44px }
h1 { color: var(--crust); font-size: 62px; font-weight: 900; line-height: 1.25 }
header > img:last-child { grid-column: 1 / -1; width: 100%; padding-top: 0; border-top: 34px solid; border-image: repeating-linear-gradient(90deg, var(--blue) 0 40px, #fff 40px 80px) 34 }

/* المنيو: كل قسم صينية */
main { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 0 48px; padding: 44px }
section:first-child { grid-column: 1 / -1; padding-bottom: 44px }
h2 { margin-bottom: 12px; color: var(--deep); font-size: 36px; font-weight: 900; line-height: 1.3 }
section > ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; list-style-position: inside }
section > ul > li { padding: 18px 26px 24px; background: #fff; border: 3px solid var(--brown); border-radius: 6px 6px 26px 26px; font-size: 27px; font-weight: 900 }
section > ul > li::marker { color: var(--wheat) }
li ul { margin-top: 8px; padding-inline-start: 26px; font-size: 20px; font-weight: 500 }
li li { padding-block: 7px; border-top: 2px dotted #d9b98a }
li li::marker { color: var(--crust) }
data { float: inline-end; color: var(--crust); font-weight: 800 }

/* الطلب والمواعيد */
ol { padding-inline-start: 34px }
ol li { padding: 6px 0; padding-inline-start: 8px }
ol li::marker { color: var(--crust); font-size: 27px; font-weight: 900 }
dl { padding: 20px 24px; background: var(--deep); border-radius: 6px; color: #fff }
dt { font-size: 21px; font-weight: 800; color: #ffd987 }
dd + dt { margin-top: 12px; padding-top: 12px; border-top: 1px solid #ffffff55 }

footer { margin-bottom: 36px; padding: 18px 44px; background: var(--brown); color: #fff; font-size: 17px }

@media (max-width: 760px) {
  body { background-size: 32px 32px, 32px 32px, auto }
  header, main, footer { width: calc(100% - 24px) }
  header { margin-top: 12px; gap: 0 14px }
  header > img:first-child { width: 58px; margin-inline-start: 18px }
  header > div { padding: 16px 0; padding-inline-end: 14px }
  h1 { font-size: 35px }
  header > img:last-child { height: 170px; object-fit: cover; border-top-width: 24px }
  main { grid-template-columns: minmax(0, 1fr); gap: 32px; padding: 26px 18px 32px }
  section:first-child { padding-bottom: 0 }
  section > ul { grid-template-columns: minmax(0, 1fr); gap: 18px }
  section > ul > li { padding: 14px 18px 18px }
  footer { margin-bottom: 12px; padding: 16px 18px }
}
~~~

~~~svg images/shelf.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 330" width="1200" height="330">
  <rect width="1200" height="330" fill="#fff6e0"/><path d="M0 0h1200v26H0z" fill="#e7cfa0"/><path d="M0 280h1200v50H0z" fill="#8a4b20"/><path d="M0 280h1200v12H0z" fill="#a9622f"/>
  <path d="M60 170h330l-26 110H86z" fill="#c4833c"/><path d="M60 170h330l-5 20H65z" fill="#a4662a"/><g stroke="#a4662a" stroke-width="4"><path d="M76 214h298M82 246h286"/></g><g transform="translate(120 140) rotate(10)"><circle r="46" fill="#c9853a"/><circle r="39" fill="#e3a857"/><path d="M-22-14q10-10 22-9M6 18q14-2 19-14" stroke="#b36f28" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#8f551b"><circle cx="-8" cy="8" r="4"/><circle cx="14" cy="-8" r="5"/><circle cx="-18" cy="20" r="3"/></g></g><g transform="translate(330 142) rotate(60)"><circle r="46" fill="#c9853a"/><circle r="39" fill="#e3a857"/><path d="M-22-14q10-10 22-9M6 18q14-2 19-14" stroke="#b36f28" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#8f551b"><circle cx="-8" cy="8" r="4"/><circle cx="14" cy="-8" r="5"/><circle cx="-18" cy="20" r="3"/></g></g><g transform="translate(222 140) rotate(0)"><circle r="46" fill="#c9853a"/><circle r="39" fill="#e3a857"/><path d="M-22-14q10-10 22-9M6 18q14-2 19-14" stroke="#b36f28" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#8f551b"><circle cx="-8" cy="8" r="4"/><circle cx="14" cy="-8" r="5"/><circle cx="-18" cy="20" r="3"/></g></g><g transform="translate(172 112) rotate(30)"><circle r="46" fill="#c9853a"/><circle r="39" fill="#e3a857"/><path d="M-22-14q10-10 22-9M6 18q14-2 19-14" stroke="#b36f28" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#8f551b"><circle cx="-8" cy="8" r="4"/><circle cx="14" cy="-8" r="5"/><circle cx="-18" cy="20" r="3"/></g></g><g transform="translate(280 110) rotate(-20)"><circle r="46" fill="#c9853a"/><circle r="39" fill="#e3a857"/><path d="M-22-14q10-10 22-9M6 18q14-2 19-14" stroke="#b36f28" stroke-width="5" stroke-linecap="round" fill="none"/><g fill="#8f551b"><circle cx="-8" cy="8" r="4"/><circle cx="14" cy="-8" r="5"/><circle cx="-18" cy="20" r="3"/></g></g><path d="M60 168h330l-3 14H63z" fill="#c4833c"/>
  <g transform="translate(474 186)"><rect x="-27" y="-92" width="54" height="184" rx="27" fill="#b8702a"/><rect x="-21" y="-86" width="42" height="172" rx="21" fill="#dd9a47"/><g stroke="#f3cd8c" stroke-width="7" stroke-linecap="round"><path d="M-10-48L10-62M-10-14L10-28M-10 20L10 6M-10 54L10 40"/></g><g fill="#fff3d6"><circle cx="-6" cy="-70" r="3"/><circle cx="8" cy="-42" r="3"/><circle cx="-9" cy="-32" r="3"/><circle cx="6" cy="-10" r="3"/><circle cx="-5" cy="4" r="3"/><circle cx="8" cy="26" r="3"/><circle cx="-8" cy="38" r="3"/><circle cx="4" cy="60" r="3"/></g></g><g transform="translate(540 186)"><rect x="-27" y="-92" width="54" height="184" rx="27" fill="#b8702a"/><rect x="-21" y="-86" width="42" height="172" rx="21" fill="#dd9a47"/><g stroke="#f3cd8c" stroke-width="7" stroke-linecap="round"><path d="M-10-48L10-62M-10-14L10-28M-10 20L10 6M-10 54L10 40"/></g><g fill="#fff3d6"><circle cx="-6" cy="-70" r="3"/><circle cx="8" cy="-42" r="3"/><circle cx="-9" cy="-32" r="3"/><circle cx="6" cy="-10" r="3"/><circle cx="-5" cy="4" r="3"/><circle cx="8" cy="26" r="3"/><circle cx="-8" cy="38" r="3"/><circle cx="4" cy="60" r="3"/></g></g><g transform="translate(606 186)"><rect x="-27" y="-92" width="54" height="184" rx="27" fill="#b8702a"/><rect x="-21" y="-86" width="42" height="172" rx="21" fill="#dd9a47"/><g stroke="#f3cd8c" stroke-width="7" stroke-linecap="round"><path d="M-10-48L10-62M-10-14L10-28M-10 20L10 6M-10 54L10 40"/></g><g fill="#fff3d6"><circle cx="-6" cy="-70" r="3"/><circle cx="8" cy="-42" r="3"/><circle cx="-9" cy="-32" r="3"/><circle cx="6" cy="-10" r="3"/><circle cx="-5" cy="4" r="3"/><circle cx="8" cy="26" r="3"/><circle cx="-8" cy="38" r="3"/><circle cx="4" cy="60" r="3"/></g></g><g transform="translate(672 186)"><rect x="-27" y="-92" width="54" height="184" rx="27" fill="#b8702a"/><rect x="-21" y="-86" width="42" height="172" rx="21" fill="#dd9a47"/><g stroke="#f3cd8c" stroke-width="7" stroke-linecap="round"><path d="M-10-48L10-62M-10-14L10-28M-10 20L10 6M-10 54L10 40"/></g><g fill="#fff3d6"><circle cx="-6" cy="-70" r="3"/><circle cx="8" cy="-42" r="3"/><circle cx="-9" cy="-32" r="3"/><circle cx="6" cy="-10" r="3"/><circle cx="-5" cy="4" r="3"/><circle cx="8" cy="26" r="3"/><circle cx="-8" cy="38" r="3"/><circle cx="4" cy="60" r="3"/></g></g><path d="M436 210h276v70H436z" fill="#3a6fb7"/><path d="M436 210h276v14H436z" fill="#2c5796"/><path d="M556 236h36v24h-36z" fill="#fff6e0"/>
  <g transform="translate(760 0)"><path d="M0 232h190v18a30 30 0 0 1-30 30H30A30 30 0 0 1 0 250z" fill="#b9c3cc"/><g fill="#d9913d" stroke="#fff6e0" stroke-width="5"><path d="M8 186h58v46H8zM66 186h58v46H66zM124 186h58v46h-58z"/></g><g fill="#fff"><ellipse cx="37" cy="203" rx="9" ry="6"/><ellipse cx="95" cy="203" rx="9" ry="6"/><ellipse cx="153" cy="203" rx="9" ry="6"/></g></g>
  <g transform="translate(1070 0)"><ellipse cy="262" rx="104" ry="18" fill="#dfe4e8"/><path d="M-84 258c4-60 164-60 168 0z" fill="#e88b22"/><g stroke="#f9bd5c" stroke-width="4" fill="none"><path d="M-70 250c20-34 60-40 80-32M-46 254c26-26 66-30 94-14M-20 222c30-8 60 2 78 28M-62 236c40-24 80-14 104 16"/></g><g fill="#6f9a4a"><path d="M-6 208l12-10 4 12zM30 222l12-6 0 12zM-44 226l10-10 6 12z"/></g></g>
</svg>
~~~

~~~svg images/wheat.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 120" width="96" height="120">
  <g transform="translate(48 56)"><g transform="rotate(-24)"><path d="M0 60V-10" stroke="#a86a1c" stroke-width="4" stroke-linecap="round"/><path d="M0 26q-17-2-15-20 15 2 15 20zM0 26q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 11q-17-2-15-20 15 2 15 20zM0 11q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 -4q-17-2-15-20 15 2 15 20zM0 -4q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 -19q-17-2-15-20 15 2 15 20zM0 -19q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0-24q-9-9 0-24 9 15 0 24z" fill="#f2b632"/></g><g transform="rotate(24)"><path d="M0 60V-10" stroke="#a86a1c" stroke-width="4" stroke-linecap="round"/><path d="M0 26q-17-2-15-20 15 2 15 20zM0 26q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 11q-17-2-15-20 15 2 15 20zM0 11q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 -4q-17-2-15-20 15 2 15 20zM0 -4q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0 -19q-17-2-15-20 15 2 15 20zM0 -19q17-2 15-20-15 2-15 20z" fill="#f2b632"/><path d="M0-24q-9-9 0-24 9 15 0 24z" fill="#f2b632"/></g><path d="M0 60V-10" stroke="#a86a1c" stroke-width="4" stroke-linecap="round"/><path d="M0 26q-17-2-15-20 15 2 15 20zM0 26q17-2 15-20-15 2-15 20z" fill="#f7cb5f"/><path d="M0 11q-17-2-15-20 15 2 15 20zM0 11q17-2 15-20-15 2-15 20z" fill="#f7cb5f"/><path d="M0 -4q-17-2-15-20 15 2 15 20zM0 -4q17-2 15-20-15 2-15 20z" fill="#f7cb5f"/><path d="M0 -19q-17-2-15-20 15 2 15 20zM0 -19q17-2 15-20-15 2-15 20z" fill="#f7cb5f"/><path d="M0-24q-9-9 0-24 9 15 0 24z" fill="#f7cb5f"/></g>
</svg>
~~~`, sol: R`~~~live 900 1300 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو مخبز السنابل</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <img src="images/wheat.svg" alt="" width="96" height="120">
    <div>
      <h1>مخبز السنابل</h1>
      <p>عيش طازة كل يوم من ٦ الصبح.</p>
    </div>
    <img src="images/shelf.svg" alt="رف المخبز: سبت عيش بلدي، وفينو بالسمسم، وبسبوسة، وصينية كنافة" width="1200" height="330">
  </header>
  <main>
    <section aria-labelledby="menu-title">
      <h2 id="menu-title">المنيو</h2>
      <ul>
        <li>مخبوزات
          <ul>
            <li>عيش بلدي <data value="2">٢ جنيه</data></li>
            <li>فينو بالسمسم <data value="4">٤ جنيه</data></li>
            <li>بقسماط (ربع كيلو) <data value="30">٣٠ جنيه</data></li>
          </ul>
        </li>
        <li>حلويات
          <ul>
            <li>بسبوسة بالقشطة <data value="25">٢٥ جنيه</data></li>
            <li>كنافة (ربع كيلو) <data value="60">٦٠ جنيه</data></li>
          </ul>
        </li>
      </ul>
    </section>
    <section aria-labelledby="order-title">
      <h2 id="order-title">إزاي تطلب</h2>
      <ol>
        <li>اتصل على <a href="tel:+200000000000">رقم المخبز</a>.</li>
        <li>قول الأصناف والعنوان.</li>
        <li>ادفع لما الطلب يوصل.</li>
      </ol>
    </section>
    <section aria-labelledby="hours-title">
      <h2 id="hours-title">المواعيد</h2>
      <dl>
        <dt>السبت للخميس</dt>
        <dd>من ٦ الصبح لـ ١٠ بالليل</dd>
        <dt>الجمعة</dt>
        <dd>من ٢ الضهر لـ ١٠ بالليل</dd>
      </dl>
    </section>
  </main>
  <footer>
    <p>مخبز السنابل، شارع النخيل.</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** ورقة على مفرش كاروهات أزرق، فوقها تندة ورف العيش. كل قسم صينية: نقطة جنب اسمه، ودواير فاضية جنب الأصناف، والأسعار على الناحية التانية. وتحت، الخطوات بأرقامها والمواعيد في لوحة زرقا.

**القرارات:**

- **المنيو [[<ul>]] من مستويين:** الأقسام ترتيبها مش فارق، والأصناف جوه كل قسم كذلك. والقايمة الفرعية جوه الـ [[<li>]] بتاع القسم، و [[</li>]] بعدها.
- **الطلب [[<ol>]]:** تتصل، وبعدين تقول، وبعدين تدفع. الأرقام المتصفح اللي كاتبها، التصميم كبّرها بس.
- **المواعيد [[<dl>]]:** الأيام هي الاسم والساعات هي القيمة. لو كانت [[<ul>]] («السبت للخميس: من ٦...») كان الاسم والقيمة هيبقوا نص واحد.
- **السعر [[<data value="2">]]:** القارئ شايف «٢ جنيه»، والبرنامج بيقرا رقم.
- كل [[<section>]] ليه [[aria-labelledby]] بيشاور على عنوانه، فبيبقى landmark باسمه (درس «semantic HTML»).
- صورة الرف ليها وصف، والسنبلة [[alt=""]]: زينة جنب الاسم.

**حل تاني سليم:** كل قسم [[<h3>]] وتحته قايمة. ده بيغيّر فهرس العناوين. القايمة من مستويين أنسب لمنيو قصير، والعناوين أنسب لو كل قسم فيه شرح وصور.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الصواني فاضية، والأصناف طايرة جنبها | [[</li>]] اتقفل بعد اسم القسم، فالقايمة الفرعية بقت برّه. الـ validator: [[Element “ul” not allowed as child of element “ul”]] | [[</li>]] بعد [[</ul>]] الداخلية |
| أرقام الخطوات مكتوبة مرتين | كتبت «١.» بإيدك جوه [[<li>]] في [[<ol>]] | سيب الرقم للقايمة |
| ميعاد الجمعة شكله غير السبت | مكتوب [[<p>]] جوه الـ [[<dl>]]. الـ validator: [[Element “p” not allowed as child of element “dl”]] | [[<dt>]] للأيام و [[<dd>]] للساعات |

~~~text الناتج (Chrome 159)
ul=3  ol=1  li=10  dl=1  dt=2  dd=2  data=5  section=3  h1=1  h2=3
العلامات:  • (◦ ◦ ◦)  • (◦ ◦)    1 2 3
الـ landmarks:  banner ، main ، region ×3 (المنيو ، إزاي تطلب ، المواعيد) ، contentinfo
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'صغير', dir: "book-card", site: 1, pic: "book-card", t: R`بطاقة كتاب`, what: R`صفحة لرواية متخيلة اسمها «بيت القمر» خلّصتها وعاوز ترشّحها لصاحبك. مش ملخص: بياناتها، وليه عجبتك، وجملة منها تخليه يفتحها. المصمم رسم الغلاف وليلة كحلي، وناقص الكلام.
• كله [[article]] واحد جوه [[main]]: صورة الغلاف بوصفها، وبعدها [[h1]] جواه اسم الكتاب في [[<cite>]].
• البيانات [[<dl>]]: الكاتبة، والصفحات، والتصنيف (قيمتين)، وتقييمك.
• [[section]] «ليه عجبتني» بقايمة من تلات أسباب.
• [[section]] «أحلى جملة»: [[<blockquote>]] جوه [[<figure>]]، ومصدرها في [[<figcaption>]].
• آخر حاجة فقرة فيها تعليق صاحبتك بـ [[<q>]].
من دروس «dl و dt و dd» و «blockquote و q و cite» و «figure و figcaption».`, tree: R`book-card/ | فولدر البطاقة
  index.html | البطاقة كلها
  css/ | ملفات الشكل
    site.css | الليل ونور الشباك، جاهز | الهلال اللي جنب كل سبب من هنا: التصميم غيّر علامة القايمة، والقايمة فضلت ul
  images/ | الرسومات
    cover.svg | غلاف الرواية | طولي (420×600) زي أي غلاف كتاب
    night.svg | النجوم، التصميم بينادي عليها`, done: R`اسم الكتاب جوه [[<cite>]] في كل مرة اتذكر ومفيش اسم شخص جوه [[<cite>]]، والتصنيف ليه اتنين [[<dd>]]، والـ [[<figcaption>]] آخر ابن للـ [[<figure>]] ومش جوه الـ [[<blockquote>]]، ومفيش علامات تنصيص مكتوبة جوه الـ [[<q>]]، والـ validator صفر errors.`, ready: R`فك الفولدر واعمل جواه [[index.html]]، وفي الـ [[head]] سطر التصميم [[<link rel="stylesheet" href="css/site.css">]]. الصفحة هتبقى كحلي من أول تحميل: لو فضلت بيضا، المسار في الـ [[link]] غلط.

~~~css css/site.css
/* تصميم «بيت القمر»: ليل كحلي، ونور أصفر طالع من شباك. القواعد بتمسك tags بس. */
:root { --night: #111643; --dusk: #2c2f7c; --moon: #f6e7b4; --lamp: #ffb84d; --mist: #c6cbf0 }
* { box-sizing: border-box }
body { margin: 0; min-height: 100vh; background: url("../images/night.svg") center top / 900px, linear-gradient(var(--night), var(--dusk)); color: #fff; font: 20px/1.85 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, ul, dl, dd, figure, blockquote { margin: 0; padding: 0 }
cite { font-style: normal }

article { display: grid; grid-template-columns: 380px minmax(0, 1fr) minmax(0, 1fr); gap: 0 60px; max-width: 1080px; margin-inline: auto; padding: 64px 24px 72px }
article > img { grid-row: 1 / span 3; align-self: start; width: 380px; border-radius: 3px 10px 10px 3px; box-shadow: 0 0 90px #f6e7b455, 12px 18px 30px #0009 }
h1 { grid-column: 2 / -1; margin-bottom: 14px; color: var(--moon); font-size: 80px; font-weight: 900; line-height: 1.2 }
h2 { color: var(--moon); font-size: 25px; font-weight: 800; line-height: 1.4 }

/* البيانات: الاسم فوق قيمته، وخط فاصل */
dl { grid-column: 2; display: grid; grid-template-columns: auto minmax(0, 1fr); align-content: start }
dt { grid-column: 1; padding-top: 10px; padding-inline-end: 20px; color: var(--mist); font-size: 18px }
dt, dt + dd { border-top: 1px solid #ffffff33 }
dd { grid-column: 2; font-weight: 700 }
dt + dd { padding-top: 8px }
section:nth-of-type(1) { grid-column: 3 }
section:nth-of-type(1) ul { margin-top: 8px; padding-inline-start: 26px }
li::marker { content: "☾  "; color: var(--lamp) }

/* أحلى جملة: نور الشباك */
section:nth-of-type(2) { grid-column: 2 / -1; margin-top: 38px; padding: 26px 32px 24px; background: var(--moon); color: var(--night); border-radius: 4px }
section:nth-of-type(2) h2 { color: #7a4a00; font-size: 19px }
blockquote { margin-block: 8px 12px; font: 700 33px/1.6 "Times New Roman", "Noto Naskh Arabic", serif; text-wrap: balance }
figcaption { font-size: 18px }
article > p { grid-column: 2 / -1; margin-top: 26px; color: var(--mist) }
q { color: #fff; font-weight: 700 }

@media (max-width: 1000px) {
  article { grid-template-columns: 260px minmax(0, 1fr); gap: 0 36px; padding: 40px 24px 50px }
  article > img { width: 260px; grid-row: 1 / span 2 }
  h1 { font-size: 54px }
  section:nth-of-type(1), section:nth-of-type(2), article > p { grid-column: 1 / -1; margin-top: 32px }
}
@media (max-width: 620px) {
  article { grid-template-columns: minmax(0, 1fr); padding: 26px 20px 40px }
  article > img { width: 210px; margin: 0 auto 26px }
  h1, dl { grid-column: 1 }
  h1 { font-size: 50px; text-align: center }
  section:nth-of-type(2) { padding: 20px }
  blockquote { font-size: 27px }
}
~~~

~~~svg images/cover.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 600" width="420" height="600">
  <defs><linearGradient id="n" x2="0" y2="1"><stop stop-color="#141a4a"/><stop offset="1" stop-color="#3f3f92"/></linearGradient></defs><rect width="420" height="600" fill="url(#n)"/><circle cx="210" cy="196" r="136" fill="#f6e7b4"/><g fill="#e4d090"><circle cx="164" cy="150" r="22"/><circle cx="260" cy="214" r="30"/><circle cx="204" cy="272" r="12"/><circle cx="268" cy="130" r="10"/></g>
  <g fill="#fff"><circle cx="40" cy="60" r="3"/><circle cx="380" cy="86" r="3"/><circle cx="52" cy="300" r="2.5"/><circle cx="372" cy="330" r="3"/><circle cx="350" cy="30" r="2.5"/><circle cx="90" cy="24" r="2"/></g>
  <path d="M0 470q110-70 210-60t210 40v150H0z" fill="#0d1136"/><path d="M130 420V268l80-66 80 66v152z" fill="#0d1136"/><path d="M250 226v-46h22v64z" fill="#0d1136"/><path d="M112 276l98-82 98 82-12 14-86-72-86 72z" fill="#1c2260"/><g fill="#ffb84d"><path d="M154 292h36v44h-36zM230 292h36v44h-36z"/><path d="M194 420v-52a16 16 0 0 1 32 0v52z"/></g><g stroke="#0d1136" stroke-width="4"><path d="M172 292v44M154 314h36M248 292v44M230 314h36"/></g><path d="M196 420h28l50 180H140z" fill="#ffb84d" opacity=".22"/>
  <path d="M0 0h16v600H0z" fill="#000" opacity=".25"/><rect x="34" y="506" width="352" height="66" fill="none" stroke="#f6e7b4" stroke-width="2"/><g fill="#f6e7b4"><path d="M120 528h180v9H120zM160 548h100v6H160z"/></g>
</svg>
~~~

~~~svg images/night.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" width="900" height="600">
  <g fill="#fff"><circle cx="512" cy="155" r="2.0" opacity="0.5"/><circle cx="733" cy="78" r="1.4" opacity="0.6"/><circle cx="384" cy="136" r="0.9" opacity="0.6"/><circle cx="574" cy="180" r="1.1" opacity="0.7"/><circle cx="142" cy="47" r="0.8" opacity="0.6"/><circle cx="338" cy="38" r="0.6" opacity="0.9"/><circle cx="410" cy="478" r="0.7" opacity="0.3"/><circle cx="813" cy="539" r="0.8" opacity="0.7"/><circle cx="769" cy="517" r="1.4" opacity="0.8"/><circle cx="642" cy="100" r="1.1" opacity="0.7"/><circle cx="692" cy="525" r="1.2" opacity="0.5"/><circle cx="664" cy="455" r="1.4" opacity="0.3"/><circle cx="140" cy="347" r="1.0" opacity="0.6"/><circle cx="555" cy="414" r="1.8" opacity="0.8"/><circle cx="788" cy="325" r="1.7" opacity="0.8"/><circle cx="450" cy="182" r="1.0" opacity="0.3"/><circle cx="802" cy="430" r="1.0" opacity="0.6"/><circle cx="489" cy="537" r="1.4" opacity="0.6"/><circle cx="813" cy="122" r="1.6" opacity="0.4"/><circle cx="376" cy="499" r="1.4" opacity="0.6"/><circle cx="839" cy="53" r="0.9" opacity="0.7"/><circle cx="248" cy="481" r="1.2" opacity="0.8"/><circle cx="701" cy="528" r="1.2" opacity="0.8"/><circle cx="288" cy="407" r="1.3" opacity="0.4"/><circle cx="853" cy="9" r="2.0" opacity="0.9"/><circle cx="211" cy="63" r="0.9" opacity="0.7"/><circle cx="677" cy="369" r="1.6" opacity="0.3"/><circle cx="630" cy="549" r="0.8" opacity="0.6"/><circle cx="793" cy="265" r="1.1" opacity="0.4"/><circle cx="220" cy="3" r="0.7" opacity="0.5"/><circle cx="611" cy="382" r="2.2" opacity="0.5"/><circle cx="887" cy="155" r="1.7" opacity="0.6"/><circle cx="292" cy="518" r="0.6" opacity="0.9"/><circle cx="570" cy="381" r="1.9" opacity="0.8"/><circle cx="386" cy="23" r="2.2" opacity="0.6"/><circle cx="146" cy="509" r="1.7" opacity="0.3"/><circle cx="0" cy="50" r="1.4" opacity="0.5"/><circle cx="423" cy="260" r="2.1" opacity="0.9"/><circle cx="843" cy="394" r="2.0" opacity="0.9"/><circle cx="867" cy="46" r="0.6" opacity="0.7"/><circle cx="154" cy="144" r="1.2" opacity="0.7"/><circle cx="177" cy="159" r="1.9" opacity="0.7"/><circle cx="832" cy="443" r="1.7" opacity="0.6"/><circle cx="100" cy="400" r="0.7" opacity="0.6"/><circle cx="183" cy="507" r="1.3" opacity="0.3"/><circle cx="609" cy="1" r="1.0" opacity="0.9"/><circle cx="271" cy="69" r="1.3" opacity="0.4"/><circle cx="301" cy="525" r="0.8" opacity="0.7"/><circle cx="163" cy="304" r="1.2" opacity="0.7"/><circle cx="259" cy="159" r="0.7" opacity="0.4"/><circle cx="659" cy="385" r="1.8" opacity="0.8"/><circle cx="709" cy="295" r="2.0" opacity="0.6"/><circle cx="382" cy="493" r="1.6" opacity="0.7"/><circle cx="460" cy="104" r="2.1" opacity="0.4"/><circle cx="363" cy="36" r="0.8" opacity="0.9"/><circle cx="90" cy="122" r="0.9" opacity="0.6"/><circle cx="663" cy="399" r="1.8" opacity="0.8"/><circle cx="285" cy="405" r="0.9" opacity="0.4"/><circle cx="790" cy="204" r="0.9" opacity="0.4"/><circle cx="624" cy="523" r="1.1" opacity="0.4"/><circle cx="469" cy="542" r="1.8" opacity="0.8"/><circle cx="23" cy="49" r="1.0" opacity="0.6"/><circle cx="613" cy="582" r="1.6" opacity="0.5"/><circle cx="475" cy="386" r="1.4" opacity="0.8"/><circle cx="509" cy="284" r="1.5" opacity="0.8"/><circle cx="29" cy="261" r="1.6" opacity="0.6"/><circle cx="816" cy="498" r="1.0" opacity="0.3"/><circle cx="848" cy="336" r="0.7" opacity="0.4"/><circle cx="558" cy="375" r="2.1" opacity="0.3"/><circle cx="387" cy="400" r="0.8" opacity="0.6"/></g>
</svg>
~~~`, sol: R`~~~live 900 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>بطاقة كتاب: بيت القمر</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <main>
    <article>
      <img src="images/cover.svg" alt="غلاف الكتاب: بيت على تل، شبابيكه منوّرة، ووراه قمر كبير" width="420" height="600">
      <h1><cite>بيت القمر</cite></h1>
      <dl>
        <dt>الكاتبة</dt>
        <dd>هدى منصور</dd>
        <dt>عدد الصفحات</dt>
        <dd>٣٢٠</dd>
        <dt>التصنيف</dt>
        <dd>رواية</dd>
        <dd>غموض</dd>
        <dt>تقييمي</dt>
        <dd>٤ من ٥</dd>
      </dl>
      <section aria-labelledby="why">
        <h2 id="why">ليه عجبتني</h2>
        <ul>
          <li>الفصول قصيرة.</li>
          <li>النهاية مش متوقعة.</li>
          <li>اللغة سهلة.</li>
        </ul>
      </section>
      <section aria-labelledby="line">
        <h2 id="line">أحلى جملة</h2>
        <figure>
          <blockquote>
            <p>البيت مكانش مسكون، هو بس كان فاكر كل اللي عدّوا عليه.</p>
          </blockquote>
          <figcaption>من الفصل التالت في <cite>بيت القمر</cite></figcaption>
        </figure>
      </section>
      <p>وصاحبتي لما خلّصتها قالت لي <q>مش هعرف أنام النهارده</q>.</p>
    </article>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** غلاف حواليه نور القمر، وجنبه الاسم كبير والبيانات في صفوف. وتحتهم الجملة على خلفية صفرا زي نور شباك البيت، لأنها أهم حاجة بترشّح الكتاب.

**القرارات:**

- [[<cite>]] جوه [[<h1>]]: العنوان كله اسم عمل. و «هدى منصور» نص عادي في [[<dd>]]: اسم شخص.
- «التصنيف» ليه قيمتين، فاتنين [[<dd>]]. و «تقييمي: ٤ من ٥» اسم وقيمة زي الباقي.
- «ليه عجبتني» [[<ul>]]: تلات أسباب من غير ترتيب ومن غير أسماء.
- الجملة المنقولة من الكتاب [[<blockquote>]]، ومصدرها (الفصل والكتاب) في [[<figcaption>]]. وتعليق الصاحبة [[<q>]] لأنه قصير وجوه جملتي.
- وصف الغلاف بيقول المرسوم عليه: اللي مش شايف الصورة من حقه يعرف الجو العام للرواية.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| علامتين تنصيص ورا بعض حوالين كلام صاحبتك | كتبت العلامات بإيدك جوه [[<q>]]، والمتصفح بيحط بتوعه | امسح بتوعك |
| سطر المصدر صغير وتقيل، ولازق في الجملة | [[<figcaption>]] جوه [[<blockquote>]]. الـ validator: [[Element “figcaption” not allowed as child of element “blockquote”]] | بعد [[</blockquote>]]، لسه جوه [[<figure>]] |
| البيانات كلها سطور عادية | فقرات زي «الكاتبة: هدى منصور»: مفيش حاجة بتقول مين الاسم ومين القيمة | [[<dt>]] و [[<dd>]] |

~~~text الناتج (Chrome 159)
dl=1  dt=4  dd=5  ul=1  li=3  figure=1  blockquote=1  figcaption=1  q=1  cite=2
cite جواه: «بيت القمر» مرتين (ولا اسم شخص)
قبل الـ q: content = open-quote   (العلامة من المتصفح)
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'متوسط', dir: "product-specs", site: 1, pic: "product-specs", t: R`صفحة منتج لمتجر متخيل`, what: R`«متجر الخيمة» (اسم متخيل) بيبيع عدة رحلات. الرئيسية وصفحة الكشّافات والسلة شغالين، واللينك بتاع «كشّاف الرحلات» لسه مبيفتحش حاجة. اعمل صفحته: [[kr-204.html]]، على اسم كود المنتج.
• نفس هيدر وفوتر [[lights.html]]، ولينك «كشّافات» هو اللي عليه [[aria-current="page"]].
• أول الـ [[main]]: مسار الصفحة، [[<ol>]] جوه [[<nav>]] باسم مختلف، وآخر لينك فيه الصفحة نفسها.
• بعده [[h1]]، وصورة الكشّاف في [[<figure>]] بوصف، والزرارين في [[<menu>]]. كل زرار جوه فورم صغير: واحد بيروح [[cart.html]] والتاني [[saved.html]].
• أربع [[section]]: المواصفات [[<dl>]] وكل مجموعة في [[<div>]]، والمميزات [[<ul>]]، وطريقة الطلب [[<ol>]]، ورأيين كل واحد [[<figure>]] فيه [[<blockquote>]].
ده هيكل أي صفحة منتج حقيقية. من دروس الوحدة كلها.`, tree: R`product-specs/ | فولدر المتجر
  index.html | الرئيسية، جاهزة
  lights.html | الكشّافات اللي في المتجر، جاهزة
  kr-204.html | صفحة المنتج، اللي هتكتبها | على اسم الكود مش الاسم: الاسم التجاري بيتغيّر، والكود لأ، فاللينكات القديمة تفضل شغالة
  cart.html | السلة، جاهزة
  saved.html | اللي اتحفظ لبعدين، جاهزة
  css/ | ملفات الشكل
    site.css | تصميم المتجر | الخمس صفحات بيشاوروا عليه
  images/ | الصور
    logo.svg | الخيمة، في كل هيدر
    camp.svg | المعسكر بالليل، في الرئيسية
    torch.svg | الكشّاف ونوره، في صفحة المنتج
    torch-small.svg | نفس الكشّاف لوحده، في القوايم | من غير النور: النور مرسوم على خلفية ضلمة، وفي القايمة الخلفية فاتحة
    head-lamp.svg | كشّاف الراس
    map.svg | خطوط الخريطة، التصميم بينادي عليها`, done: R`لينك «كشّاف الرحلات» في صفحة الكشّافات بيفتح صفحتك، والزرارين بيوصّلوا. وشجرة الـ accessibility فيها اتنين [[navigation]] بأسماء مختلفة، و ٥ [[list]] (تنقل، مسار، أوامر، مميزات، خطوات)، و ٣ [[figure]]، وكل [[<dt>]] و [[<dd>]] جوه [[<div>]]، ولينك واحد في كل [[<nav>]] عليه [[aria-current="page"]]، والـ validator صفر errors، وعلى عرض 360 مفيش scroll أفقي.`, ready: R`الزرار بينزّل المتجر كله من غير صفحة المنتج. افتح [[index.html]] ولف فيه، وبعدين خد [[lights.html]] نسخة سمّيها [[kr-204.html]]، وامسح اللي جوه الـ [[main]].

~~~css css/site.css
/* تصميم «متجر الخيمة»: غابة بالليل وخريطة كنتور وبرتقالي تحذيري. القواعد بتمسك tags بس. */
:root { --dark: #12211a; --forest: #1f3a2c; --khaki: #e9dfc6; --paper: #f7f2e6; --orange: #ff7a1a; --rust: #a63f00; --ink: #1d231f }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--paper); color: var(--ink); font: 19px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, ul, ol, menu, dl, dd, figure, blockquote { margin: 0; padding: 0 }
a { color: inherit }
:focus-visible { outline: 3px solid var(--orange); outline-offset: 3px }

/* الهيدر: لوحة طريق */
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 40px; padding: 14px max(20px, calc(50% - 560px)); background: var(--dark); color: var(--khaki) }
header > a { display: flex; align-items: center; gap: 12px; font-size: 27px; font-weight: 900; text-decoration: none }
header img { width: 46px }
nav ul, nav ol { display: flex; flex-wrap: wrap; list-style: none }
header li a { display: block; padding: 8px 16px; text-decoration: none }
header a[aria-current] { background: var(--orange); color: var(--dark); font-weight: 800; clip-path: polygon(12px 0, 100% 0, 100% 100%, 12px 100%, 0 50%) ; padding-inline-end: 26px }

/* الـ main شبكة: الجزء الضلمة فوق بعرض الشاشة، والباقي عمودين */
main { flex: 1; align-content: start; display: grid; grid-template-columns: max(20px, 50vw - 560px) minmax(0, 1fr) minmax(0, 1fr) max(20px, 50vw - 560px); padding-bottom: 80px }
main > * { grid-column: 2 / 4 }
main > nav:first-child, main > nav + h1, main > nav + h1 + figure, menu { position: relative; z-index: 1; color: var(--khaki) }
main > nav:first-child { grid-row: 1; padding-top: 26px }
main > nav li + li::before { content: "‹"; margin-inline: 12px; color: var(--orange) }
main > nav a[aria-current] { font-weight: 800; text-decoration: none }
main::before { content: ""; grid-column: 1 / -1; grid-row: 1 / 5; background: url("../images/map.svg") center / 600px, var(--forest) }
main > nav + h1 { grid-column: 2; grid-row: 2; padding-block: 22px; color: #fff; font-size: 78px; font-weight: 900; line-height: 1.15 }
main > nav + h1 + figure { grid-column: 1 / -1; grid-row: 3; direction: ltr }
main > nav + h1 + figure img { width: min(1300px, 100%); max-height: 460px; object-fit: cover; object-position: left }
main > nav + h1 + figure figcaption { padding-inline: max(20px, 50vw - 560px); direction: rtl }
menu { grid-row: 4; display: flex; flex-wrap: wrap; gap: 14px; padding-block: 26px 40px; list-style: none }
button { padding: 12px 34px; background: var(--orange); border: 3px solid var(--orange); color: var(--dark); font: 800 20px "Segoe UI", Tahoma, sans-serif; cursor: pointer }
li + li button { background: none; color: #fff; border-color: var(--khaki) }
button:hover { background: #fff; border-color: #fff; color: var(--dark) }

/* المواصفات: بطاقة عتاد، كل مجموعة صف */
section { padding-top: 56px }
section:nth-of-type(1) { grid-column: 2; padding-inline-end: 56px }
section:nth-of-type(2) { grid-column: 3 }
section:nth-of-type(3) { grid-column: 2; padding-inline-end: 56px }
section:nth-of-type(4) { grid-column: 3 }
h2 { margin-bottom: 14px; font-size: 31px; font-weight: 900; line-height: 1.35 }
dl { border-top: 5px solid var(--ink) }
dl div { display: grid; grid-template-columns: 130px minmax(0, 1fr); padding: 11px 0; border-bottom: 1px solid #1d231f44 }
dt { grid-column: 1; color: #5b5f50 }
dd { grid-column: 2; font-weight: 800 }
section ul, section ol { padding-inline-start: 34px }
section li { padding: 7px 6px }
section ul li::marker { content: "▲  "; color: var(--orange); font-size: 15px }
section ol li::marker { color: var(--rust); font-size: 26px; font-weight: 900 }
section figure { padding: 18px 24px; background: var(--khaki); border-inline-start: 6px solid var(--rust) }
section figure + figure { margin-top: 16px }
blockquote { font-size: 21px; font-weight: 700 }
figcaption { font-size: 17px }

/* صفحات المتجر التانية: الرئيسية والقايمة والسلة */
main > img:first-child { grid-column: 1 / -1; grid-row: 1 / 5; width: 100%; height: 440px; object-fit: cover; object-position: 50% 70% }
main > img + h1 { margin-top: 40px; font-size: 52px; font-weight: 900; line-height: 1.3 }
main > nav + h1 ~ p { padding-top: 34px; font-size: 21px }
article { display: grid; grid-template-columns: 260px minmax(0, 1fr); align-items: center; align-content: center; gap: 0 34px; margin-top: 30px; padding-bottom: 30px; border-bottom: 1px solid #1d231f44 }
article img { grid-row: 1 / span 4; background: var(--khaki) }
article h2 { margin: 0 }

footer { padding: 24px max(20px, calc(50% - 560px)); background: var(--dark); color: var(--khaki); font-size: 17px }

@media (max-width: 820px) {
  main > nav + h1 { grid-column: 2 / 4; font-size: 46px }
  main > nav + h1 + figure { overflow: hidden }
  main > nav + h1 + figure img { width: 600px; max-width: none }
  section:nth-of-type(n) { grid-column: 2 / 4; padding-top: 40px; padding-inline-end: 0 }
  article { grid-template-columns: 110px minmax(0, 1fr); gap: 0 18px }
  article h2 { font-size: 24px }
  main > img:first-child { height: 280px }
  main > img + h1 { font-size: 36px }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>متجر الخيمة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="56"> متجر الخيمة</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html" aria-current="page">الرئيسية</a></li>
        <li><a href="lights.html">كشّافات</a></li>
        <li><a href="cart.html">السلة</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <img src="images/camp.svg" alt="خيمة برتقالي منوّرة في الغابة بالليل، وجنبها نار" width="1200" height="520">
    <h1>كل اللي هتحتاجه بعد ما الشمس تغيب</h1>
    <p>عدة رحلات متجرّبة. ابدأ من <a href="lights.html">الكشّافات</a>.</p>
  </main>
  <footer>
    <p>متجر الخيمة، كل الحقوق محفوظة.</p>
  </footer>
</body>
</html>
~~~

~~~html lights.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كشّافات | متجر الخيمة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="56"> متجر الخيمة</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html" aria-current="page">كشّافات</a></li>
        <li><a href="cart.html">السلة</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html" aria-current="page">كشّافات</a></li>
      </ol>
    </nav>
    <h1>كشّافات</h1>
    <article>
      <img src="images/torch-small.svg" alt="" width="420" height="300">
      <h2><a href="kr-204.html">كشّاف الرحلات</a></h2>
      <p>كشّاف يد، ضد المية.</p>
      <p>٤٥٠ جنيه</p>
    </article>
    <article>
      <img src="images/head-lamp.svg" alt="" width="420" height="300">
      <h2>كشّاف الراس</h2>
      <p>إيدك فاضية وانت بتنصب الخيمة.</p>
      <p>خلص، وهيرجع الشهر الجاي</p>
    </article>
  </main>
  <footer>
    <p>متجر الخيمة، كل الحقوق محفوظة.</p>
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
  <title>السلة | متجر الخيمة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="56"> متجر الخيمة</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html">كشّافات</a></li>
        <li><a href="cart.html" aria-current="page">السلة</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="cart.html" aria-current="page">السلة</a></li>
      </ol>
    </nav>
    <h1>السلة</h1>
    <article>
      <img src="images/torch-small.svg" alt="" width="420" height="300">
      <h2><a href="kr-204.html">كشّاف الرحلات</a></h2>
      <p>٤٥٠ جنيه</p>
      <p>الدفع عند الاستلام.</p>
    </article>
  </main>
  <footer>
    <p>متجر الخيمة، كل الحقوق محفوظة.</p>
  </footer>
</body>
</html>
~~~

~~~html saved.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>المحفوظات | متجر الخيمة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="56"> متجر الخيمة</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html">كشّافات</a></li>
        <li><a href="cart.html">السلة</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="saved.html" aria-current="page">المحفوظات</a></li>
      </ol>
    </nav>
    <h1>المحفوظات</h1>
    <article>
      <img src="images/torch-small.svg" alt="" width="420" height="300">
      <h2><a href="kr-204.html">كشّاف الرحلات</a></h2>
      <p>٤٥٠ جنيه</p>
      <p>هتلاقيه هنا لما ترجع.</p>
    </article>
  </main>
  <footer>
    <p>متجر الخيمة، كل الحقوق محفوظة.</p>
  </footer>
</body>
</html>
~~~

~~~svg images/camp.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" width="1200" height="520">
  <rect width="1200" height="520" fill="#12211a"/><circle cx="210" cy="104" r="42" fill="#e9dfc6"/><g fill="#fff"><circle cx="420" cy="70" r="3"/><circle cx="560" cy="130" r="2"/><circle cx="760" cy="60" r="3"/><circle cx="930" cy="120" r="2"/><circle cx="1090" cy="70" r="3"/><circle cx="90" cy="200" r="2"/><circle cx="340" cy="190" r="2"/></g><path d="M0 330l190-140 150 110 180-170 210 190 160-100 310 170v130H0z" fill="#1f3a2c"/><path d="M0 420q300-60 600-20t600-10v130H0z" fill="#2f5641"/>
  <path d="M560 180L760 440H360z" fill="#ff7a1a"/><path d="M560 180l70 260H500z" fill="#ffe9a3"/><path d="M560 180l-60 260-26 0z" fill="#d95f08"/><path d="M560 180L340 456M560 180l224 276" stroke="#e9dfc6" stroke-width="4"/>
  <g fill="#12211a"><path d="M930 440l54-190 54 190zM1040 450l66-240 66 240zM90 440l54-180 54 180z"/></g><g transform="translate(850 440)"><path d="M-40 8h80" stroke="#6b3f1d" stroke-width="14" stroke-linecap="round"/><path d="M-24 0q-6-40 22-66 0 22 16 34 14 14 8 32z" fill="#ff7a1a"/><path d="M-10 0q-2-20 12-32 2 16 10 32z" fill="#ffe9a3"/></g>
</svg>
~~~

~~~svg images/head-lamp.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300">
  <path d="M40 150a170 120 0 0 1 340 0" fill="none" stroke="#343d43" stroke-width="34"/><path d="M40 150a170 120 0 0 1 340 0" fill="none" stroke="#ff7a1a" stroke-width="6"/><rect x="138" y="108" width="144" height="104" rx="22" fill="#20262a"/><circle cx="210" cy="160" r="38" fill="#ffe9a3"/><circle cx="210" cy="160" r="20" fill="#fff"/><rect x="180" y="96" width="60" height="16" rx="8" fill="#ff7a1a"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 56" width="64" height="56">
  <path d="M32 4L62 52H2z" fill="#ff7a1a"/><path d="M32 18l14 34H18z" fill="#12211a"/><path d="M32 4L62 52" stroke="#e9dfc6" stroke-width="0"/>
</svg>
~~~

~~~svg images/map.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <g fill="none" stroke="#2f5641" stroke-width="2"><path d="M116 150c0-19 12-23 24-19s26 10 24 22-14 18-25 17S116 162 116 150z"/><path d="M92 150c0-38 24-46 48-38s53 19 47 43-29 36-50 34S92 174 92 150z"/><path d="M64 150c0-61 38-72 76-61s84 30 74 68-46 57-80 53S64 188 64 150z"/><path d="M32 150c0-86 54-103 108-86s119 43 106 97-65 81-113 76S32 204 32 150z"/><path d="M410 400c0-16 10-19 20-16s22 8 20 18-12 15-21 14S410 410 410 400z"/><path d="M384 400c0-37 23-44 46-37s51 18 45 41-28 35-48 32S384 423 384 400z"/><path d="M354 400c0-61 38-72 76-61s84 30 74 68-46 57-80 53S354 438 354 400z"/><path d="M320 400c0-88 55-105 110-88s121 44 108 99-66 83-116 77S320 455 320 400z"/><path d="M282 400c0-118 74-141 148-118s163 59 145 133-89 111-155 104S282 474 282 400z"/><path d="M462 90c0-14 9-17 18-14s20 7 18 16-11 14-19 13S462 99 462 90z"/><path d="M440 90c0-32 20-38 40-32s44 16 39 36-24 30-42 28S440 110 440 90z"/><path d="M414 90c0-53 33-63 66-53s73 26 65 59-40 50-69 46S414 123 414 90z"/></g>
</svg>
~~~

~~~svg images/torch-small.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300">
  <g transform="translate(48 150) rotate(0) scale(0.95)"><rect x="0" y="-30" width="250" height="60" rx="8" fill="#20262a"/><path d="M0-30h250v14H0z" fill="#343d43"/><g fill="#343d43"><rect x="30" y="-30" width="9" height="60"/><rect x="50" y="-30" width="9" height="60"/><rect x="70" y="-30" width="9" height="60"/><rect x="90" y="-30" width="9" height="60"/><rect x="110" y="-30" width="9" height="60"/><rect x="130" y="-30" width="9" height="60"/></g><rect x="176" y="-42" width="46" height="18" rx="9" fill="#ff7a1a"/><path d="M250-30l46-26h34v112h-34l-46-26z" fill="#343d43"/><rect x="326" y="-60" width="16" height="120" rx="5" fill="#20262a"/><path d="M-14-24H0v48h-14z" fill="#343d43"/></g>
</svg>
~~~

~~~svg images/torch.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 520" width="1100" height="520">
  <defs><linearGradient id="b"><stop stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></linearGradient></defs><path d="M392 210L1100-60V560L392 324z" fill="url(#b)"/><path d="M392 236L1100 90V420L392 298z" fill="url(#b)" opacity=".6"/><g fill="#0c1712"><path d="M760 520l60-190 60 190zM900 520l78-250 78 250zM1010 520l50-160 50 160z"/></g><g transform="translate(46 267) rotate(0) scale(1)"><rect x="0" y="-30" width="250" height="60" rx="8" fill="#20262a"/><path d="M0-30h250v14H0z" fill="#343d43"/><g fill="#343d43"><rect x="30" y="-30" width="9" height="60"/><rect x="50" y="-30" width="9" height="60"/><rect x="70" y="-30" width="9" height="60"/><rect x="90" y="-30" width="9" height="60"/><rect x="110" y="-30" width="9" height="60"/><rect x="130" y="-30" width="9" height="60"/></g><rect x="176" y="-42" width="46" height="18" rx="9" fill="#ff7a1a"/><path d="M250-30l46-26h34v112h-34l-46-26z" fill="#343d43"/><rect x="326" y="-60" width="16" height="120" rx="5" fill="#20262a"/><path d="M-14-24H0v48h-14z" fill="#343d43"/></g>
</svg>
~~~`, sol: R`~~~live 1000 1500 kr-204.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كشّاف الرحلات KR-204 | متجر الخيمة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="56"> متجر الخيمة</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html" aria-current="page">كشّافات</a></li>
        <li><a href="cart.html">السلة</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="lights.html">كشّافات</a></li>
        <li><a href="kr-204.html" aria-current="page">كشّاف الرحلات</a></li>
      </ol>
    </nav>
    <h1>كشّاف الرحلات</h1>
    <figure>
      <img src="images/torch.svg" alt="كشّاف يد أسود وطالع منه نور أصفر على شجر" width="1100" height="520">
      <figcaption>الكشّاف باللون الأسود.</figcaption>
    </figure>
    <menu>
      <li><form action="cart.html"><button>ضيف للسلة</button></form></li>
      <li><form action="saved.html"><button>احفظه لبعدين</button></form></li>
    </menu>
    <section>
      <h2>المواصفات</h2>
      <dl>
        <div>
          <dt>الكود</dt>
          <dd>KR-204</dd>
        </div>
        <div>
          <dt>السعر</dt>
          <dd>٤٥٠ جنيه</dd>
        </div>
        <div>
          <dt>الألوان</dt>
          <dd>أسود</dd>
          <dd>أصفر</dd>
        </div>
        <div>
          <dt>الضمان</dt>
          <dd>سنة</dd>
        </div>
      </dl>
    </section>
    <section>
      <h2>المميزات</h2>
      <ul>
        <li>ضد المية</li>
        <li>بيتشحن USB</li>
        <li>٣ درجات إضاءة</li>
      </ul>
    </section>
    <section>
      <h2>طريقة الطلب</h2>
      <ol>
        <li>اضغط «ضيف للسلة».</li>
        <li>اكتب العنوان ورقم الموبايل.</li>
        <li>ادفع عند الاستلام.</li>
      </ol>
    </section>
    <section>
      <h2>آراء العملا</h2>
      <figure>
        <blockquote>
          <p>نوره قوي والبطارية كمّلت معايا الرحلة كلها.</p>
        </blockquote>
        <figcaption>كريم عادل</figcaption>
      </figure>
      <figure>
        <blockquote>
          <p>وقع مني في المية واشتغل عادي.</p>
        </blockquote>
        <figcaption>منى سامي</figcaption>
      </figure>
    </section>
  </main>
  <footer>
    <p>متجر الخيمة، كل الحقوق محفوظة.</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** اسم المنتج على خريطة جبال بالليل، والكشّاف منوّر بعرض الشاشة، وتحته الزرارين. وبعد كده على ورق فاتح: المواصفات صفوف، والمميزات بمثلثات، والخطوات بأرقام، والرأيين.

**ترتيب البناء:**

1. الهيكل الكبير: [[<header>]] و [[<main>]] و [[<footer>]]، والـ [[<h1>]] باسم المنتج.
2. الاتنين [[<nav>]]: الرئيسي [[<ul>]] في الـ header، والمسار [[<ol>]] أول حاجة في الـ main. كل واحد باسمه.
3. الصورة جوه [[<figure>]] بنص بديل بيوصف شكلها، ووصف بيقول لونها.
4. [[<menu>]] للزرارين: أوامر على المنتج. كل [[<button>]] جوه [[<form action="…">]]، فالدوسة بتودّي للصفحة. في متجر شغال السيرفر هو اللي بيستلم الفورم ده ويزوّد المنتج، وبعدين يعرض السلة.
5. المواصفات [[<dl>]] بـ [[<div>]] حوالين كل مجموعة. هنا هتشوف فايدته بعينك: الخط اللي بين الصفوف مرسوم على الـ [[<div>]].
6. المميزات [[<ul>]] والطلب [[<ol>]].
7. كل رأي [[<figure>]] لوحده: الكلام في [[<blockquote>]] والاسم في [[<figcaption>]].

**ليه لينك «كشّافات» عليه** [[aria-current="page"]] **وانت مش في صفحتها:** صفحة المنتج جوه القسم ده، والقايمة الرئيسية مفيهاش لينك للمنتج نفسه. والمسار اللي تحتها هو اللي بيقول المكان بالظبط.

**ليه المميزات مش في الـ [[<dl>]]:** «ضد المية» ملهاش اسم وقيمة. ولو كتبتها «ضد المية: أيوه» بقت مواصفة وتدخل الـ [[<dl>]].

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| المواصفات سطور تحت بعض من غير صفوف | [[<dt>]] و [[<dd>]] في الـ [[<dl>]] على طول. HTML سليم، بس مفيش صندوق للصف | كل مجموعة في [[<div>]] |
| الزراير واقفة على الورق الفاتح | [[<ul>]] بدل [[<menu>]]. دي أوامر مش معلومات | [[<menu>]] |
| الزرار مبيعملش حاجة | برّه الفورم | [[<form action="cart.html">]] حواليه |
| كل القوايم [[<ul>]] | الصفحة فيها ٥ قوايم من ٣ أنواع | اسأل كل واحدة: الترتيب فارق؟ فيها اسم وقيمة؟ أوامر؟ |

~~~text الناتج (Chrome 159)
nav=2  ul=2  ol=2  menu=1  li=14  dl=1  dt=4  dd=5  figure=3  blockquote=2  figcaption=3  button=2
شجرة الـ accessibility (مختصرة):
banner › link ، navigation "الرئيسية" › list (3)
main › navigation "مسار الصفحة" › list (3) ، heading level=1 ، figure › image ، list (2 button) ،
       DescriptionList (4 term ، 5 definition) ، list (3) ، list (3) ، figure ، figure
contentinfo
كل dt و dd أبوه div: true      عدد aria-current="page": 2
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'متوسط', dir: "device-manual", site: 1, pic: "device-manual", t: R`دليل استخدام لجهاز متخيل`, what: R`دليل مكنة قهوة متخيلة اسمها «صباح». اللي بيفتح دليل مبيقراهوش من الأول: بيدوّر على حاجة واحدة وإيده مبلولة. فالفهرس هنا أهم من أي كلام. المصمم عمله كتيّب بلونين، والفهرس ثابت جنبك وانت نازل.
• [[header]]: [[div]] فيه [[h1]] وفقرة، وبعده صورة المكنة.
• أول الـ [[main]]: [[nav]] فيه [[h2]] «المحتويات» وفهرس [[<ol>]] من مستويين، كل سطر لينك لقسمه.
• قسم «أجزاء المكنة»: الرسم جوه [[<figure>]] ليه [[id]]، والكلام بيشاور عليه «شكل ١».
• قسم «أول تشغيل» فيه اتنين [[<h3>]] تحت كل واحد خطوات [[<ol>]]، وخطوة منهم جواها قايمة تحذيرات [[<ul>]].
• قسم «التنضيف»: شرط الضمان بـ [[<blockquote>]]، وجملة قصيرة بـ [[<q>]].
• قسم «معاني الكلمات»: [[<dl>]] فيها كلمة ليها اسمين. واسم الكتيّب في الفوتر [[<cite>]].
من دروس الوحدة كلها.`, tree: R`device-manual/ | فولدر الدليل
  index.html | الدليل كله | صفحة واحدة: Ctrl+F بيدوّر في كل الأقسام مرة واحدة، وبتتطبع مرة واحدة
  css/ | ملفات الشكل
    site.css | تصميم الكتيّب، جاهز | بيعدّ العناوين ويكتب أرقامها، والفهرس بيعدّ سطوره. لو الاتنين مش زي بعض هتعرف إن فيه عنوان ناقص
  images/ | الرسومات
    icon.svg | المكنة، على الغلاف
    parts.svg | نفس المكنة وعليها أرقام الأجزاء | الأرقام جوه الرسم بس، ومعناها في الكلام اللي تحته عشان يتقري ويتترجم`, done: R`كل لينك في الفهرس بينزل لقسمه، ورقم القسم في الفهرس هو نفس رقمه في الصفحة من غير ما تكتب ولا رقم (معناها إن شكل الفهرس مطابق لترتيب العناوين: [[<h2>]] ثم [[<h3>]]). والقاموس فيه مجموعة ليها اتنين [[<dt>]]، والـ validator صفر errors.`, ready: R`فك الفولدر واعمل جواه [[index.html]]. وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: من غيره الصفحة بتطلع بيضا. ابدأ بالعناوين كلها من غير كلام تحتها: التصميم هيرقّمها قدامك، ومنها تكتب الفهرس.

~~~css css/site.css
/* تصميم دليل «صباح»: كتيّب مطبوع بلونين، حبر أسود وأزرق كوبالت. القواعد بتمسك tags بس. */
:root { --blue: #0a3fd0; --ink: #1b1f27; --grey: #d8dce3; --soft: #565d6a }
* { box-sizing: border-box }
html { scroll-behavior: smooth }
body { margin: 0; background: #fff; color: var(--ink); font: 19px/1.8 Arial, Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, h3, p, ul, ol, dl, dd, figure, blockquote { margin: 0; padding: 0 }
a { color: var(--blue); text-underline-offset: 5px }
:focus-visible { outline: 3px solid var(--blue); outline-offset: 3px }

/* الغلاف */
header { display: grid; grid-template-columns: minmax(0, 1fr) 400px; align-items: end; gap: 40px; padding: 0 max(20px, calc(50% - 560px)); background: var(--grey) }
header div { align-self: center; padding: 50px 0 }
h1 { font-size: 66px; font-weight: 700; line-height: 1.25; text-wrap: balance }
header p { margin-top: 14px; font-size: 21px }
header img { margin-bottom: -46px; width: 400px }

/* الفهرس عمود ثابت، والأقسام جنبه */
main { counter-reset: part; display: grid; grid-template-columns: 290px minmax(0, 1fr); gap: 0 70px; padding: 70px max(20px, calc(50% - 560px)) 60px }
main > nav { grid-row: 1 / span 9; align-self: start; position: sticky; top: 24px; padding-top: 14px; border-top: 6px solid var(--blue) }
nav h2 { font-size: 23px; line-height: 1.5 }
nav ol { list-style-position: inside }
nav li { padding-block: 5px }
nav li::marker { content: counters(list-item, ".") "  "; color: var(--blue); font-weight: 700 }
nav ol ol { padding-inline-start: 26px }

section { grid-column: 2; counter-increment: part; counter-reset: sub; padding-bottom: 54px }
section h2 { display: flex; align-items: baseline; gap: 18px; margin-bottom: 18px; border-bottom: 2px solid var(--ink); font-size: 36px; line-height: 1.6 }
section h2::before { content: counter(part); color: var(--blue); font-size: 62px; line-height: 1 }
h3 { counter-increment: sub; margin: 26px 0 8px; font-size: 25px }
h3::before { content: counter(part) "." counter(sub); margin-inline-end: 12px; color: var(--blue) }
:target { scroll-margin-top: 20px }
h2:target, h3:target { background: #e5ecff }

/* رسم القطع */
figure { margin-top: 18px; border: 2px solid var(--ink) }
figure img { margin-inline: auto }
figcaption { padding: 10px 18px; border-top: 2px solid var(--ink); font-size: 17px }

/* الخطوات، والتحذيرات جواها */
section ol { padding-inline-start: 34px }
section ol > li { padding: 5px 8px }
section ol > li::marker { color: var(--blue); font-size: 24px; font-weight: 700 }
section li ul { margin: 6px 0; padding: 10px 40px 10px 16px; background: #fff4c9 }
section li ul li::marker { content: "✕  "; color: #a01616; font-weight: 700 }
blockquote { margin: 14px 0; padding: 16px 22px; border: 3px solid var(--blue); color: var(--blue); font-size: 23px; font-weight: 700 }
q { font-weight: 700 }

/* معاني الكلمات */
dl { display: grid; grid-template-columns: 170px minmax(0, 1fr) }
dt { grid-column: 1; padding: 10px 0 0; font-weight: 700 }
dt + dt { padding-top: 0; color: var(--soft) }
dd { grid-column: 2; padding: 10px 0; border-bottom: 1px solid var(--grey) }
dt:has(+ dt) + dt + dd { grid-row: span 2; margin-top: -36px; padding-top: 0 }

footer { padding: 26px max(20px, calc(50% - 560px)); background: var(--ink); color: #fff; font-size: 17px }

@media (max-width: 820px) {
  header { grid-template-columns: minmax(0, 1fr); gap: 0 }
  header div { padding: 34px 0 6px }
  h1 { font-size: 40px }
  header img { width: 250px; margin-bottom: -28px }
  main { grid-template-columns: minmax(0, 1fr); padding-top: 56px }
  main > nav { grid-row: auto; position: static; margin-bottom: 50px }
  section { grid-column: 1; min-width: 0 }
  section h2 { font-size: 28px }
  section h2::before { font-size: 48px }
  dl { grid-template-columns: 105px minmax(0, 1fr) }
}
@media print { main { display: block } main > nav { position: static } section { break-inside: avoid } }
~~~

~~~svg images/icon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 560" width="640" height="560">
  <g transform="translate(-30 40)"><g stroke="#1b1f27" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M250 60h190l-10 118H260z" fill="#fff"/><path d="M257 116h176l-6 62H263z" fill="#0a3fd0" stroke="none" opacity=".22"/><path d="M257 116h176" stroke="#0a3fd0"/><path d="M244 60h202l-8-26H252z" fill="#d8dce3"/><rect x="214" y="178" width="262" height="86" rx="10" fill="#d8dce3"/><path d="M214 264v170h70V264z" fill="#d8dce3"/><path d="M200 434h296v32H200z" fill="#fff"/><circle cx="440" cy="222" r="15" fill="#fff"/><path d="M440 214v10" stroke="#0a3fd0"/><path d="M338 264h76l-14 34h-48z" fill="#fff"/><path d="M314 340h124l-10 94H324z" fill="#fff"/><path d="M438 356h22a22 22 0 0 1 0 52h-26" fill="none"/><path d="M320 386h112l-5 44H325z" fill="#0a3fd0" stroke="none"/><path d="M376 306v22" stroke="#0a3fd0" stroke-dasharray="2 9"/></g></g><path d="M470 520V180" stroke="#1b1f27" stroke-width="0"/>
</svg>
~~~

~~~svg images/parts.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 500" width="760" height="500">
  <rect width="760" height="500" fill="#fff"/><g stroke="#1b1f27" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M250 60h190l-10 118H260z" fill="#fff"/><path d="M257 116h176l-6 62H263z" fill="#0a3fd0" stroke="none" opacity=".22"/><path d="M257 116h176" stroke="#0a3fd0"/><path d="M244 60h202l-8-26H252z" fill="#d8dce3"/><rect x="214" y="178" width="262" height="86" rx="10" fill="#d8dce3"/><path d="M214 264v170h70V264z" fill="#d8dce3"/><path d="M200 434h296v32H200z" fill="#fff"/><circle cx="440" cy="222" r="15" fill="#fff"/><path d="M440 214v10" stroke="#0a3fd0"/><path d="M338 264h76l-14 34h-48z" fill="#fff"/><path d="M314 340h124l-10 94H324z" fill="#fff"/><path d="M438 356h22a22 22 0 0 1 0 52h-26" fill="none"/><path d="M320 386h112l-5 44H325z" fill="#0a3fd0" stroke="none"/><path d="M376 306v22" stroke="#0a3fd0" stroke-dasharray="2 9"/></g><g stroke="#0a3fd0" stroke-width="3"><path d="M446 92h154M476 222h124M464 382h136"/></g><circle cx="622" cy="92" r="21" fill="#0a3fd0"/><path d="M-4-7l6-4v22" transform="translate(622 92)" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="622" cy="222" r="21" fill="#0a3fd0"/><path d="M-7-6q2-6 8-5 6 1 5 7-1 4-13 14h14" transform="translate(622 222)" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="622" cy="382" r="21" fill="#0a3fd0"/><path d="M-7-9q12-5 13 3 0 6-8 6 9 0 9 7-1 8-15 4" transform="translate(622 382)" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~`, sol: R`~~~live 1000 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>دليل استخدام مكنة القهوة «صباح»</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <div>
      <h1>دليل استخدام مكنة القهوة «صباح»</h1>
      <p>اقراه مرة قبل أول كوباية، وسيبه جنب المكنة.</p>
    </div>
    <img src="images/icon.svg" alt="" width="640" height="560">
  </header>
  <main>
    <nav aria-label="محتويات الدليل">
      <h2>المحتويات</h2>
      <ol>
        <li><a href="#parts">أجزاء المكنة</a></li>
        <li><a href="#first">أول تشغيل</a>
          <ol>
            <li><a href="#wash">الغسيل</a></li>
            <li><a href="#fill">الملي</a></li>
          </ol>
        </li>
        <li><a href="#clean">التنضيف</a></li>
        <li><a href="#terms">معاني الكلمات</a></li>
      </ol>
    </nav>
    <section aria-labelledby="parts">
      <h2 id="parts">أجزاء المكنة</h2>
      <p>المكنة فيها ٣ أجزاء أساسية (<a href="#fig-1">شكل ١</a>).</p>
      <figure id="fig-1">
        <img src="images/parts.svg" alt="رسم للمكنة من قدام: الخزان فوق وعليه رقم 1، والجسم في النص وعليه رقم 2، والكوباية تحت وعليها رقم 3" width="760" height="500">
        <figcaption>شكل ١: (1) الخزان، (2) الجسم وفيه زرار التشغيل، (3) الكوباية.</figcaption>
      </figure>
    </section>
    <section aria-labelledby="first">
      <h2 id="first">أول تشغيل</h2>
      <h3 id="wash">الغسيل</h3>
      <ol>
        <li>فك الخزان.</li>
        <li>اغسله بمية دافية.
          <ul>
            <li>من غير صابون.</li>
            <li>من غير سلك.</li>
          </ul>
        </li>
        <li>نشّفه وركّبه.</li>
      </ol>
      <h3 id="fill">الملي</h3>
      <ol>
        <li>املا الخزان لحد علامة MAX.</li>
        <li>حط البن في الفلتر.</li>
        <li>دوس زرار التشغيل واستنى ٣ دقايق.</li>
      </ol>
    </section>
    <section aria-labelledby="clean">
      <h2 id="clean">التنضيف</h2>
      <p>شروط الضمان بتقول:</p>
      <blockquote>
        <p>الضمان بيسقط لو المكنة اتغسلت وهي موصّلة بالكهربا.</p>
      </blockquote>
      <p>يعني افصل الفيشة الأول، وده معنى جملة <q>افصل قبل ما تغسل</q> المكتوبة على ضهر المكنة.</p>
    </section>
    <section aria-labelledby="terms">
      <h2 id="terms">معاني الكلمات</h2>
      <dl>
        <dt>الخزان</dt>
        <dd>الوعاء اللي فوق اللي بتتحط فيه المية.</dd>
        <dt>الفلتر</dt>
        <dd>المصفاة اللي بيتحط فيها البن.</dd>
        <dt>التقطير</dt>
        <dt>الـ drip</dt>
        <dd>نزول القهوة نقطة نقطة في الكوباية.</dd>
      </dl>
    </section>
  </main>
  <footer>
    <p>الدليل ده مأخوذ من <cite>كتيّب مكنة صباح</cite>، الطبعة التانية.</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** كتيّب أبيض بحبر أسود وأزرق واحد. الفهرس في عمود اليمين وبيفضل قدامك، وكل قسم برقمه الكبير. ورسم المكنة عليه أرقام 1 و 2 و 3، ومعناها تحته.

**ترتيب البناء:**

1. العناوين الأول: ٤ [[<h2>]]، وتحت «أول تشغيل» اتنين [[<h3>]]. وكل واحد ليه [[id]].
2. الفهرس صورة منهم: [[<ol>]] وجواها [[<ol>]] تحت «أول تشغيل». وهو جوه [[<nav>]] باسمه.
3. كل قسم [[<section>]] و [[aria-labelledby]] بيشاور على [[id]] عنوانه، فنفس الـ [[id]] بيخدم الفهرس والـ landmark.
4. الرسم [[<figure id="fig-1">]] والفقرة بتشاور عليه بلينك.
5. الخطوات [[<ol>]]، والتحذيرين تحت «اغسله» [[<ul>]] جوه الـ [[<li>]] بتاعه: هم تفاصيل للخطوة دي، ومش مترتبين.
6. نص شروط الضمان [[<blockquote>]] لأنه منقول بالنص، والجملة المكتوبة على المكنة [[<q>]].
7. القاموس [[<dl>]]. «التقطير» و «الـ drip» اتنين [[<dt>]] ورا بعض: اسمين لنفس المعنى.
8. اسم الكتيّب في الفوتر جوه [[<cite>]].

**ليه العنوان «المحتويات» [[<h2>]] جوه الـ [[<nav>]]:** الفهرس جزء من الصفحة وليه عنوان ظاهر. والـ [[aria-label]] برضه موجود عشان اسم الـ landmark.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| لينك في الفهرس مبيعملش حاجة | الـ [[id]] مش مطابق. جرّبت [[id="Clean"]] واللينك [[#clean]]: الصفحة متحركتش، الحروف الكبيرة بتفرق | نسخ ولزق من الـ [[id]] للـ [[href]] |
| رقمين على العنوان («3 ٣. التنضيف») | كتبت الرقم بإيدك. وأول ما تزوّد قسم هتعدّل في كل حتة | العنوان كلام بس، والترقيم على القايمة والتصميم |
| رقم 2 مكتوب على عنوانين ورا بعض، و «الملي» بقى 2.1 والفهرس بيقول 2.2 | «الغسيل» مكتوب [[<h2>]] بدل [[<h3>]] | مستوى السطر في الفهرس = مستوى العنوان |

~~~text الناتج (Chrome 159)
nav=1  ol=4  ul=1  li=14  figure=1  blockquote=1  q=1  cite=1  dl=1  dt=4  dd=3  section=4  h2=5  h3=2
أرقام الفهرس:   1   2 (2.1  2.2)   3   4
كل href ليه id موجود: true   (#parts #first #wash #fill #clean #terms #fig-1)
دوس «التنضيف»: الصفحة نزلت 1806px (شاشة 1200×760) ، والفهرس فضل ظاهر
مجموعات القاموس: 3   (الخزان | الفلتر | التقطير ، الـ drip)
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'كبير', dir: "recipes-site", site: 1, pic: "recipes-site", t: R`موقع وصفات من ٣ صفحات بـ HTML بس`, what: R`«مطبخ سلمى» (اسم متخيل) موقع وصفات لسه بادئ بوصفة واحدة، بس هيكله لازم يستحمل مية. المصمم سلّمك بلاط المطبخ ويافطة المينا والرسومات، وعليك التلات صفحات:
• كلهم فيهم نفس الـ [[header]] (لينك باللوجو والاسم، و [[nav]] بقايمة) ونفس الـ [[footer]] ([[nav]] تاني باسم مختلف). و [[aria-current="page"]] على لينك الصفحة الحالية.
• [[index.html]]: صورة المطبخ، وأكتر ٣ وصفات اتفتحت [[<ol>]] بصورهم، وآراء كل واحد [[<figure>]] و [[<blockquote>]].
• [[koshary.html]]: مسار الصفحة، و [[article]] فيه بيانات الوصفة [[<dl>]]، والصورة في [[<figure>]]، والمكونات قايمة من مستويين، والطريقة [[<ol>]] جواها خطوات فرعية، ونصيحة مقتبسة.
• [[glossary.html]]: قاموس المطبخ [[<dl>]]، كل مجموعة في [[<div>]] ليه [[id]]، والوصفة بتلينك على كلمة فيه.
يجمع الوحدة كلها.`, tree: R`recipes-site/ | فولدر الموقع
  index.html | الرئيسية
  koshary.html | وصفة الكشري | كل وصفة ملف باسمها: الرابط بيتبعت لوحده، واللي بيستلمه يعرف هيفتح إيه
  glossary.html | قاموس المطبخ | صفحة واحدة لكل الوصفات: «التقلية» بتتشرح مرة، وكل وصفة تلينك عليها
  css/ | ملفات الشكل
    site.css | التصميم، جاهز | التلات صفحات بتشاور عليه
  images/ | الصور
    logo.svg | الحلة، في كل هيدر
    kitchen.svg | المطبخ، في أول الرئيسية
    koshary.svg | الكشري من قدام، في صفحة الوصفة
    koshary-small.svg | الكشري من فوق، في قايمة الرئيسية
    mahshi.svg | المحشي، في القايمة
    om-ali.svg | أم علي، في القايمة`, done: R`التلات صفحات صفر errors في الـ validator، وكل لينك بين الصفحات بيفتح صفحة موجودة، ولينك «التقلية» في الوصفة بيفتح القاموس وكلمتها متلوّنة بالأصفر، وكل صفحة فيها لينك واحد في قايمة التنقل عليه [[aria-current="page"]] وهو لينك الصفحة نفسها، وعلى عرض 360 مفيش scroll أفقي في أي صفحة.`, ext: R`زوّد وصفة تانية (المحشي، ورسمته عندك) بنفس الهيكل، وخلّي صفحة الرئيسية تلينك عليها بدل «قريب». كام ملف اتلمس؟ ولما توصل لوحدات الـ CSS افتح [[css/site.css]] وغيّر التصميم من غير ما تلمس الـ HTML: لو احتجت تغيّره، يبقى الهيكل كان ناقصه حاجة.`, ready: R`الزرار بينزّل فولدر [[recipes-site]] وفيه [[css]] و [[images]]. فكّه واعمل جواه التلات صفحات بإيدك. وفي كل صفحة، أول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: الصفحة اللي ناقصها السطر ده بتطلع بيضا.

~~~css css/site.css
/* تصميم «مطبخ سلمى»: بلاط أبيض، ويافطة مينا تركواز، وطماطم. القواعد بتمسك tags بس. */
:root { --teal: #0f7f86; --deep: #0a4f57; --tomato: #c23420; --sun: #ffd977; --mint: #e2f2f0; --ink: #22302f }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: #fff; color: var(--ink); font: 19px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, ul, ol, dl, dd, figure, blockquote { margin: 0; padding: 0 }
a { color: var(--deep); text-underline-offset: 5px }
:focus-visible { outline: 3px solid var(--tomato); outline-offset: 3px }

/* الهيدر: يافطة مينا على البلاط */
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 40px; padding: 18px max(20px, calc(50% - 540px)); background: linear-gradient(#cfe6e4 0 0) 0 100% / 100% 3px no-repeat, linear-gradient(90deg, #cfe6e4 2px, #0000 2px) 0 0 / 54px 54px, linear-gradient(#cfe6e4 2px, #0000 2px) 0 0 / 54px 54px, #fff }
header > a { display: flex; align-items: center; gap: 12px; padding: 5px 8px; padding-inline-end: 24px; background: var(--teal); border-radius: 40px; box-shadow: inset 0 0 0 3px var(--teal), inset 0 0 0 5px #fff; color: #fff; font-size: 26px; font-weight: 900; text-decoration: none }
header img { width: 48px }
nav ul, nav ol { display: flex; flex-wrap: wrap; gap: 4px 8px; list-style: none }
header li a { display: block; padding: 6px 16px; background: #fff; border-radius: 30px; font-weight: 700; text-decoration: none }
header li a[aria-current] { background: var(--tomato); color: #fff }

main { flex: 1; padding: 34px max(20px, calc(50% - 540px)) 70px }
main > nav { margin-bottom: 22px; font-size: 17px }
main > nav li + li::before { content: "/"; margin-inline-end: 8px; color: var(--tomato) }
main > nav a[aria-current] { color: var(--ink); font-weight: 700; text-decoration: none }
h1 { color: var(--teal); font-size: 72px; font-weight: 900; line-height: 1.2 }
h2 { color: var(--deep); font-size: 32px; font-weight: 900; line-height: 1.4 }

/* الرئيسية: المطبخ بعرض الشاشة، والوصفات التلاتة بأرقامها */
main > img { width: 100vw; max-width: none; height: clamp(200px, 32vw, 460px); margin: -34px calc(50% - 50vw) 34px; object-fit: cover; object-position: 50% 100%; background: linear-gradient(90deg, #cfe6e4 2px, #0000 2px) 50% 0 / 54px 54px, linear-gradient(#cfe6e4 2px, #0000 2px) 50% 0 / 54px 54px, #fff }
h1 + p { font-size: 22px }
main > section { margin-top: 50px }
main > section > ol { counter-reset: place; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px; margin-top: 18px; list-style: none }
main > section > ol > li { counter-increment: place; position: relative; padding-bottom: 14px; border-bottom: 5px solid var(--teal); font-size: 24px; font-weight: 900 }
main > section > ol > li::before { content: counter(place); position: absolute; top: -12px; inset-inline-start: -8px; width: 54px; height: 54px; background: var(--tomato); border-radius: 50%; color: #fff; font-size: 30px; line-height: 52px; text-align: center }
main > section > ol img { width: 100%; margin-bottom: 12px }
main > section > figure { margin-top: 16px; padding: 18px 26px; background: var(--mint); border-radius: 4px 26px 26px 26px }
main > section > figure:nth-of-type(even) { margin-inline-start: 70px }
main > section > figure:nth-of-type(odd) { margin-inline-end: 70px }
blockquote { font-size: 23px; font-weight: 700 }
figcaption { font-size: 17px }

/* صفحة الوصفة */
article { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 0 44px }
article > * { grid-column: 1 / -1 }
article > h1 { grid-column: 1; align-self: end; font-size: clamp(68px, 9vw, 104px) }
article > dl { grid-column: 1; align-self: start; display: grid; grid-template-columns: auto minmax(0, 1fr); margin-top: 14px }
article > dl dt { padding: 8px 0; padding-inline-end: 24px; border-top: 2px solid var(--mint) }
article > dl dd { padding: 8px 0; border-top: 2px solid var(--mint); font-weight: 900 }
article > dl + figure { grid-column: 2; grid-row: 1 / 3 }
article > dl + figure img { border-radius: 4px 60px 4px 4px }
article > dl + figure figcaption { padding-top: 8px }
article > h2 { margin-top: 52px }
article > ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0 30px; margin-top: 14px; padding: 24px 30px 26px; background: var(--teal); border-radius: 24px; box-shadow: inset 0 0 0 5px var(--teal), inset 0 0 0 8px #fff; color: #fff; list-style-position: inside }
article > ul > li { font-size: 23px; font-weight: 900 }
article > ul > li::marker { color: var(--sun) }
article ul ul { padding-inline-start: 24px; font-size: 19px; font-weight: 500 }
article > ol { max-width: 820px; padding-inline-start: 44px }
article ol li { padding: 7px 8px }
article > ol > li { font-size: 21px }
article > ol > li::marker { color: var(--tomato); font-size: 34px; font-weight: 900 }
article ol ol { margin-top: 6px; padding: 8px 30px 8px 16px; background: var(--mint) }
article ol ol li { padding-block: 3px; font-size: 19px }
article ol ol li::marker { color: var(--deep); font-weight: 800 }
article > figure:last-child { margin-top: 16px; padding: 24px 30px; background: linear-gradient(90deg, #d8402b44 50%, #0000 50%) 0 0 / 14px 14px repeat-x, linear-gradient(90deg, #d8402b44 50%, #0000 50%) 0 100% / 14px 14px repeat-x, #fff8e4 }

/* القاموس */
main > dl { margin-top: 22px }
main > dl div { display: grid; grid-template-columns: 260px minmax(0, 1fr); gap: 0 30px; padding: 18px 16px; border-top: 3px solid var(--mint) }
main > dl dt { grid-column: 1; color: var(--tomato); font-size: 27px; font-weight: 900; line-height: 1.5 }
main > dl dd { grid-column: 2; grid-row: span 1; padding-top: 5px }
main > dl dt + dt { font-size: 21px }
main > dl dt + dt + dd { grid-row: 1 }
main > dl div:target { background: var(--sun); scroll-margin-top: 30px }
main > dl div:target dt { color: #8f1f10 }

footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 40px; padding: 24px max(20px, calc(50% - 540px)); background: var(--deep); color: #fff }
footer a { color: #fff }
footer ul { gap: 4px 26px }

@media (max-width: 760px) {
  h1 { font-size: 46px }
  main > section > ol { grid-template-columns: minmax(0, 1fr); gap: 22px }
  main > section > ol > li { display: grid; grid-template-columns: 130px minmax(0, 1fr); align-items: center; gap: 0 18px }
  main > section > ol img { margin: 0 }
  main > section > figure:nth-of-type(n) { margin-inline: 0; padding: 16px 20px }
  article { grid-template-columns: minmax(0, 1fr) }
  article > *, article > h1, article > dl, article > dl + figure { grid-column: 1; grid-row: auto }
  article > h1 { font-size: 68px }
  article > dl + figure { margin-top: 24px }
  article > ul { grid-template-columns: minmax(0, 1fr); gap: 16px }
  article > ol { padding-inline-start: 34px }
  main > dl div { grid-template-columns: minmax(0, 1fr); padding-inline: 8px }
  main > dl dd, main > dl dt + dt + dd { grid-column: 1; grid-row: auto }
}
~~~

~~~svg images/kitchen.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420">
  <path d="M0 64h1200v12H0z" fill="#0a4f57"/><path d="M150 76v18" stroke="#0a4f57" stroke-width="6"/><path d="M145 94h10v86h-10z" fill="#0a4f57"/><circle cx="150" cy="206" r="32" fill="#d8402b"/><path d="M230 76v18" stroke="#0a4f57" stroke-width="6"/><path d="M225 94h10v70h-10z" fill="#0a4f57"/><path d="M202 164h56l-6 74h-44z" fill="#0f7f86"/><path d="M218 178v44M230 178v44M242 178v44" stroke="#fff" stroke-width="5"/><path d="M310 76v18" stroke="#0a4f57" stroke-width="6"/><path d="M305 94h10v60h-10z" fill="#0a4f57"/><ellipse cx="310" cy="188" rx="26" ry="40" fill="none" stroke="#0a4f57" stroke-width="6"/><path d="M310 150v76M297 154q-6 34 0 68M323 154q6 34 0 68" stroke="#0a4f57" stroke-width="4" fill="none"/>
  <path d="M0 344h1200v76H0z" fill="#0f7f86"/><path d="M0 344h1200v14H0z" fill="#0a4f57"/>
  <path d="M440 322h420v22H440z" fill="#2b2f33"/><g fill="#f3b63f"><path d="M520 322q-6-20 10-30 0 14 8 18 8 6 2 12zM560 322q-6-20 10-30 0 14 8 18 8 6 2 12zM740 322q-6-20 10-30 0 14 8 18 8 6 2 12zM780 322q-6-20 10-30 0 14 8 18 8 6 2 12z"/></g><path d="M480 292h160M700 292h140" stroke="#2b2f33" stroke-width="8"/>
  <g transform="translate(486 288)"><path d="M0-128h146v102a26 26 0 0 1-26 26H26a26 26 0 0 1-26-26z" fill="#d8402b"/><path d="M-8-128h162v12H-8z" fill="#a52a19"/><path d="M-26-102h26v14h-26zM146-102h26v14h-26z" fill="#a52a19"/><path d="M6-128q67-40 134 0z" fill="#d8402b"/><rect x="61" y="-162" width="24" height="14" rx="7" fill="#a52a19"/><path d="M18-94v58" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/></g><g transform="translate(716 288)"><path d="M0-84h110v58a26 26 0 0 1-26 26H26a26 26 0 0 1-26-26z" fill="#8fd0cc"/><path d="M-8-84h126v12H-8z" fill="#0f7f86"/><path d="M-26-58h26v14h-26zM110-58h26v14h-26z" fill="#0f7f86"/><path d="M6-84q49-40 98 0z" fill="#8fd0cc"/><rect x="43" y="-118" width="24" height="14" rx="7" fill="#0f7f86"/><path d="M18-50v14" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/></g><g fill="none" stroke="#b7d9d9" stroke-width="7" stroke-linecap="round"><path d="M540 96q-14-18 0-34t0-34M580 96q-14-18 0-34t0-34"/></g>
  <g transform="translate(980 344)"><circle cx="0" cy="-34" r="34" fill="#d8402b"/><path d="M-14-64l14 8 14-8-6 14h-16z" fill="#3f7d3a"/><circle cx="62" cy="-30" r="30" fill="#d8402b"/><path d="M50-56l12 7 12-7-5 12H55z" fill="#3f7d3a"/><path d="M126 0c-34 0-36-46-8-58 6-8 8-14 8-22 2 8 4 14 10 22 28 12 24 58-10 58z" fill="#f4ead8"/><path d="M126-4c-10-14-8-38 0-54 8 16 10 40 0 54z" fill="#dcc9a8"/></g>
  <g transform="translate(90 344)"><path d="M0-86h84V0H0z" fill="#d6b88a"/><path d="M-4-102h92v18H-4z" fill="#6b3a1c"/><path d="M18-62h48v32H18z" fill="#fff"/></g><g transform="translate(206 344)"><path d="M0-66h70V0H0z" fill="#f3b63f"/><path d="M-4-82h78v18H-4z" fill="#6b3a1c"/><path d="M14-48h42v26H14z" fill="#fff"/></g>
</svg>
~~~

~~~svg images/koshary-small.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" height="240">
  <rect width="360" height="240" fill="#bfe3e0"/><ellipse cx="180" cy="128" rx="140" ry="92" fill="#0002"/><ellipse cx="180" cy="120" rx="140" ry="92" fill="#fff"/><ellipse cx="180" cy="116" rx="112" ry="70" fill="#d9b887"/><ellipse cx="180" cy="112" rx="84" ry="50" fill="#d8402b"/><ellipse cx="180" cy="106" rx="50" ry="30" fill="#6b3a1c"/><g fill="none" stroke="#a5672f" stroke-width="5" stroke-linecap="round"><path d="M150 104q14-16 30-2M184 114q16-14 30-2"/></g><g fill="#f1d59a"><circle cx="124" cy="104" r="7"/><circle cx="230" cy="126" r="7"/><circle cx="166" cy="148" r="7"/><circle cx="222" cy="84" r="7"/></g>
</svg>
~~~

~~~svg images/koshary.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <rect width="800" height="480" fill="#bfe3e0"/><path d="M0 380h800v100H0z" fill="#0f7f86"/><ellipse cx="400" cy="420" rx="270" ry="22" fill="#0a4f57"/><clipPath id="c"><path d="M130 170h540c0 150-90 246-200 246H330c-110 0-200-96-200-246z"/></clipPath><g clip-path="url(#c)"><path d="M130 160h540v260H130z" fill="#d9b887"/><ellipse cx="419" cy="332" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="544" cy="347" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="362" cy="379" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="293" cy="366" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="499" cy="334" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="263" cy="350" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="445" cy="369" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="543" cy="323" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="585" cy="311" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="577" cy="345" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="386" cy="376" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="445" cy="338" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="234" cy="342" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="362" cy="340" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="508" cy="336" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="206" cy="379" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="519" cy="345" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="214" cy="337" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="238" cy="340" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="225" cy="394" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="199" cy="389" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="262" cy="322" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="510" cy="393" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="570" cy="383" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="557" cy="356" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="515" cy="405" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="623" cy="337" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="299" cy="347" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="358" cy="323" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="429" cy="316" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="236" cy="334" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="554" cy="354" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="509" cy="368" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="243" cy="322" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="189" cy="403" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="209" cy="340" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="528" cy="328" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="471" cy="311" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="395" cy="391" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="232" cy="339" rx="7" ry="5" fill="#7a4a24"/><ellipse cx="542" cy="355" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="474" cy="369" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="511" cy="394" rx="7" ry="5" fill="#fbeed3"/><ellipse cx="226" cy="356" rx="7" ry="5" fill="#7a4a24"/><path d="M130 246h540v60q-60 16-135 0t-135 0-135 0-135 0z" fill="#f2cf7a"/><path d="M158 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M194 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M230 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M266 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M302 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M338 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M374 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M410 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M446 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M482 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M518 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M554 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M590 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M626 284q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M662 266q12-14 24 0" stroke="#c98f2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M130 160h540v86q-50 22-108 2t-108 4-108-4-108 2-108-2z" fill="#d8402b"/></g>
  <path d="M170 172c40-70 90-40 120-74 40-44 90-30 120-6 50-20 90 6 110 34 50-10 90 20 110 46z" fill="#6b3a1c"/><g fill="none" stroke="#a5672f" stroke-width="7" stroke-linecap="round"><path d="M230 156q20-34 54-20M320 128q30-34 60-6M420 120q34-16 54 14M500 150q30-14 56 8M360 158q26-20 52-2M280 166q10-14 28-10"/></g><g fill="#f1d59a" stroke="#c98f2a" stroke-width="3"><circle cx="262" cy="118" r="12"/><circle cx="350" cy="100" r="12"/><circle cx="452" cy="96" r="12"/><circle cx="540" cy="126" r="12"/><circle cx="398" cy="140" r="12"/><circle cx="592" cy="156" r="12"/></g>
  <path d="M130 170h540c0 150-90 246-200 246H330c-110 0-200-96-200-246z" fill="none" stroke="#fff" stroke-width="12"/><path d="M172 206c8 70 36 120 74 154" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none" opacity=".7"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="72" height="72">
  <circle cx="36" cy="36" r="34" fill="#0f7f86"/><circle cx="36" cy="36" r="28" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M18 34h36v7a16 16 0 0 1-16 15h-4a16 16 0 0 1-16-15z" fill="#fff"/><path d="M16 28h40v5H16zM32 21h8v5h-8z" fill="#fff"/>
</svg>
~~~

~~~svg images/mahshi.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" height="240">
  <rect width="360" height="240" fill="#f7d9a0"/><ellipse cx="180" cy="128" rx="140" ry="92" fill="#0002"/><ellipse cx="180" cy="120" rx="140" ry="92" fill="#fff"/><g fill="#5f8f3e" stroke="#3f6d29" stroke-width="4"><rect x="88" y="79" width="60" height="26" rx="13" transform="rotate(0 118 92)"/><rect x="148" y="71" width="60" height="26" rx="13" transform="rotate(0 178 84)"/><rect x="208" y="81" width="60" height="26" rx="13" transform="rotate(0 238 94)"/><rect x="70" y="123" width="60" height="26" rx="13" transform="rotate(0 100 136)"/><rect x="132" y="117" width="60" height="26" rx="13" transform="rotate(-12 162 130)"/><rect x="194" y="123" width="60" height="26" rx="13" transform="rotate(12 224 136)"/><rect x="110" y="157" width="60" height="26" rx="13" transform="rotate(12 140 170)"/><rect x="174" y="159" width="60" height="26" rx="13" transform="rotate(-12 204 172)"/></g><circle cx="254" cy="168" r="20" fill="#f3df5b"/>
</svg>
~~~

~~~svg images/om-ali.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 240" width="360" height="240">
  <rect width="360" height="240" fill="#f3b9a9"/><ellipse cx="180" cy="128" rx="140" ry="92" fill="#0002"/><ellipse cx="180" cy="120" rx="140" ry="92" fill="#fff"/><ellipse cx="180" cy="120" rx="112" ry="70" fill="#0f7f86"/><ellipse cx="180" cy="114" rx="98" ry="58" fill="#f0c877"/><g fill="#c98132"><path d="M110 104l40-20 16 24-36 16zM180 80l44 10-14 26-40-8zM214 118l40-6-6 30-40 6zM138 134l44-8 8 26-44 6z"/></g><g fill="#7fa650"><circle cx="160" cy="118" r="5"/><circle cx="200" cy="138" r="5"/><circle cx="232" cy="106" r="5"/><circle cx="124" cy="126" r="5"/></g>
</svg>
~~~`, sol: R`**ترتيب البناء:**

1. اكتب الـ [[<header>]] (اسم الموقع وقايمة التنقل) والـ [[<footer>]] مرة واحدة في [[index.html]]، واتأكد منهم.
2. انسخهم زي ما هم للصفحتين التانيين، وغيّر حاجة واحدة بس: مكان [[aria-current="page"]].
3. اكتب القاموس قبل الوصفة، عشان الوصفة هتلينك على [[id]] جواه.
4. اكتب الوصفة.
5. ارجع للرئيسية وحط اللينكات.
6. عدّي التلاتة على الـ validator، ودوس على كل لينك.

## الرئيسية

~~~live 900 1300 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مطبخ سلمى</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="72" height="72"> مطبخ سلمى</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html" aria-current="page">الرئيسية</a></li>
        <li><a href="koshary.html">وصفة الكشري</a></li>
        <li><a href="glossary.html">قاموس المطبخ</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <img src="images/kitchen.svg" alt="" width="1200" height="420">
    <h1>مطبخ سلمى</h1>
    <p>وصفات مصرية مجرّبة، مكتوبة خطوة خطوة.</p>
    <section aria-labelledby="top-title">
      <h2 id="top-title">أكتر ٣ وصفات اتفتحت الشهر ده</h2>
      <ol>
        <li><img src="images/koshary-small.svg" alt="" width="360" height="240"> <a href="koshary.html">الكشري</a></li>
        <li><img src="images/mahshi.svg" alt="" width="360" height="240"> المحشي (قريب)</li>
        <li><img src="images/om-ali.svg" alt="" width="360" height="240"> أم علي (قريب)</li>
      </ol>
    </section>
    <section aria-labelledby="said-title">
      <h2 id="said-title">قالوا عن الوصفات</h2>
      <figure>
        <blockquote>
          <p>أول مرة الكشري يطلع معايا زي بتاع المحل.</p>
        </blockquote>
        <figcaption>منى سامي</figcaption>
      </figure>
      <figure>
        <blockquote>
          <p>الخطوات واضحة حتى للي أول مرة يدخل المطبخ.</p>
        </blockquote>
        <figcaption>كريم عادل</figcaption>
      </figure>
    </section>
  </main>
  <footer>
    <nav aria-label="روابط الفوتر">
      <ul>
        <li><a href="glossary.html">قاموس المطبخ</a></li>
        <li><a href="mailto:hello@example.test">راسلنا</a></li>
      </ul>
    </nav>
    <p>مطبخ سلمى، ٢٠٢٦.</p>
  </footer>
</body>
</html>
~~~

- «أكتر ٣ وصفات» [[<ol>]]: ده ترتيب، والدايرة الحمرا بتكتب رقم المكان. والتانية والتالتة نص من غير لينك لأن صفحاتهم لسه مش موجودة. لينك لصفحة مش موجودة أسوأ من مفيش لينك.
- كل رأي [[<figure>]] لوحده.
- الفوتر فيه [[<nav>]] تاني باسم مختلف.
- صورة المطبخ وصور القايمة [[alt=""]]: الاسم مكتوب جنب كل واحدة.

## صفحة الكشري

~~~live 1000 1600 koshary.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الكشري | مطبخ سلمى</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="72" height="72"> مطبخ سلمى</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="koshary.html" aria-current="page">وصفة الكشري</a></li>
        <li><a href="glossary.html">قاموس المطبخ</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="koshary.html" aria-current="page">الكشري</a></li>
      </ol>
    </nav>
    <article>
      <h1>الكشري</h1>
      <dl>
        <dt>بيكفّي</dt>
        <dd>٤ أفراد</dd>
        <dt>الوقت</dt>
        <dd>ساعة</dd>
        <dt>الصعوبة</dt>
        <dd>متوسطة</dd>
      </dl>
      <figure>
        <img src="images/koshary.svg" alt="طبق كشري إزاز: رز وعدس تحت، وفوقهم مكرونة، وصلصة حمرا، وبصل بني وحمص على الوش" width="800" height="480">
        <figcaption>شكل ١: الطبق بعد التقديم.</figcaption>
      </figure>
      <h2>المكونات</h2>
      <ul>
        <li>للطبق
          <ul>
            <li>كوباية رز</li>
            <li>كوباية عدس بجبة</li>
            <li>كوباية مكرونة صغيرة</li>
          </ul>
        </li>
        <li>للصلصة
          <ul>
            <li>٤ طماطم</li>
            <li>٣ فصوص توم</li>
            <li>معلقة خل</li>
          </ul>
        </li>
        <li>للوش
          <ul>
            <li>بصلتين كبار</li>
            <li>حمص مسلوق</li>
          </ul>
        </li>
      </ul>
      <h2>الطريقة</h2>
      <ol>
        <li>اسلق العدس ١٥ دقيقة.</li>
        <li>ضيف الرز على العدس وسيبهم على نار هادية ٢٠ دقيقة.</li>
        <li>اسلق المكرونة في حلة تانية.</li>
        <li>اعمل الصلصة:
          <ol>
            <li>حمّر التوم.</li>
            <li>ضيف الطماطم المضروبة والخل.</li>
            <li>سيبها تتسبك ١٠ دقايق.</li>
          </ol>
        </li>
        <li>حمّر البصل لحد ما يبقى بني ومقرمش (شوف <a href="glossary.html#taqliya">التقلية</a> في القاموس).</li>
        <li>رص الرز والعدس، وبعدهم المكرونة، وبعدهم الصلصة، والبصل والحمص على الوش (شكل ١).</li>
      </ol>
      <h2>نصيحة</h2>
      <figure>
        <blockquote>
          <p>زيت تحمير البصل متكبّوش: حط منه معلقتين على الرز وهتلاقي الطعم اتغيّر.</p>
        </blockquote>
        <figcaption>تيتة نعمات، في <cite>دفتر وصفات العيلة</cite></figcaption>
      </figure>
    </article>
  </main>
  <footer>
    <nav aria-label="روابط الفوتر">
      <ul>
        <li><a href="glossary.html">قاموس المطبخ</a></li>
        <li><a href="mailto:hello@example.test">راسلنا</a></li>
      </ul>
    </nav>
    <p>مطبخ سلمى، ٢٠٢٦.</p>
  </footer>
</body>
</html>
~~~

- بيانات الوصفة (بيكفّي، الوقت، الصعوبة) [[<dl>]]: اسم وقيمة.
- المكونات [[<ul>]] من مستويين: ٣ مجموعات (للطبق، للصلصة، للوش) وتحت كل واحدة مكوناتها. التصميم فرشهم على صينية مينا.
- الطريقة [[<ol>]]، والخطوة ٤ جواها [[<ol>]] فرعية لأن الصلصة ليها ٣ خطوات مترتبة. والترقيم بعدها بيكمّل 5 و 6 لوحده.
- لينك «التقلية» [[href="glossary.html#taqliya"]]: اسم الملف وبعده [[#]] والـ [[id]]. بيفتح الصفحة وينزل للكلمة ويلوّنها. دوس عليه من الملفات على جهازك: في «افتح الموقع» هنا القاموس بيفتح من أوله ومن غير تلوين.
- النصيحة منقولة من حد، فهي [[<blockquote>]] جوه [[<figure>]]، واسم الدفتر جوه [[<cite>]].
- الطبق بيتشاور عليه «شكل ١» في آخر خطوة، ووصف الصورة بيقول الطبقات بالترتيب: دي المعلومة اللي الصورة جاية عشانها.

## القاموس

~~~live 620 900 glossary.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>قاموس المطبخ | مطبخ سلمى</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="72" height="72"> مطبخ سلمى</a>
    <nav aria-label="الرئيسية">
      <ul>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="koshary.html">وصفة الكشري</a></li>
        <li><a href="glossary.html" aria-current="page">قاموس المطبخ</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <nav aria-label="مسار الصفحة">
      <ol>
        <li><a href="index.html">الرئيسية</a></li>
        <li><a href="glossary.html" aria-current="page">قاموس المطبخ</a></li>
      </ol>
    </nav>
    <h1>قاموس المطبخ</h1>
    <p>الكلمات اللي بتتكرر في الوصفات ومعناها.</p>
    <dl>
      <div id="taqliya">
        <dt>التقلية</dt>
        <dd>بصل أو توم متحمّر في الزيت لحد ما يبقى بني.</dd>
      </div>
      <div id="tasbeek">
        <dt>التسبيك</dt>
        <dd>إن الصلصة تتساب على النار لحد ما تتقل.</dd>
      </div>
      <div id="nar-hadya">
        <dt>نار هادية</dt>
        <dt>نار واطية</dt>
        <dd>أصغر شعلة في البوتاجاز.</dd>
      </div>
      <div id="rashet">
        <dt>رشّة</dt>
        <dd>أقل من ربع معلقة صغيرة.</dd>
        <dd>في الملح: اللي بيتمسك بين صباعين.</dd>
      </div>
    </dl>
  </main>
  <footer>
    <nav aria-label="روابط الفوتر">
      <ul>
        <li><a href="glossary.html">قاموس المطبخ</a></li>
        <li><a href="mailto:hello@example.test">راسلنا</a></li>
      </ul>
    </nav>
    <p>مطبخ سلمى، ٢٠٢٦.</p>
  </footer>
</body>
</html>
~~~

- كل مجموعة في [[<div>]] وعليه الـ [[id]]. كده اللينك بينزل للمجموعة كلها (الاسم وتعريفه)، والتصميم بيلوّنها كلها.
- «نار هادية» و «نار واطية» اتنين [[<dt>]] لتعريف واحد. و «رشّة» ليها اتنين [[<dd>]].

**اللي بيتكرر في التلات صفحات:** الـ header والـ footer حرف بحرف، ما عدا [[aria-current]]. في HTML لوحده مفيش طريقة تكتبهم مرة واحدة، وده من الأسباب اللي بتخلي الناس تستخدم أدوات بناء و frameworks بعدين.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| كل حاجة شكلها مظبوط، والـ validator بيقول [[Element “ol” not allowed as child of element “ol”]] | [[</li>]] اتقفل بعد «اعمل الصلصة:» قبل القايمة الفرعية. جرّبتها: الشكل والأرقام متغيّروش، فمش هتعرف من غير الـ validator | [[</li>]] بعد [[</ol>]] الداخلية |
| دوست «التقلية» والقاموس فتح، بس مفيش كلمة صفرا | الـ [[id]] على الـ [[<dt>]]. ولما المجموعة يبقى فيها اتنين [[<dt>]] مش هتعرف تحطه على مين | على الـ [[<div>]] |
| صفحة القاموس والأحمر على «الرئيسية» | الهيدر اتنسخ و [[aria-current]] متنقلش | خطوة 2 في كل صفحة جديدة |

~~~text الناتج (Chrome 159)
index.html:     nav=2  ul=2  ol=1  li=8   figure=2  blockquote=2
koshary.html:   nav=3  ul=6  ol=3  li=27  dl=1  dt=3  dd=3  figure=2  blockquote=1  cite=1
glossary.html:  nav=3  ul=2  ol=1  li=7   dl=1  dt=5  dd=5
علامات «الطريقة» في koshary.html:  1 2 3 4 (1 2 3) 5 6
aria-current="page" في قايمة التنقل:  index ← الرئيسية   koshary ← وصفة الكشري   glossary ← قاموس المطبخ
دوس «التقلية»:  glossary.html#taqliya  ، والهدف div وخلفيته rgb(255, 217, 119)
عرض 360 في التلاتة:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'فكرة', dir: "my-shelf", site: 1, pic: "my-shelf", t: R`رف كتبك (أو أفلامك أو ألعابك)`, what: R`صفحة عن الحاجات اللي بتحبها: كتب، أفلام، ألعاب، ألبومات. انت اللي بتختار. التصميم رف محايد: هياخد لونك وأغلفتك، والترقيم عليه.
• [[header]]: [[h1]]، و [[nav]] بقايمة لينكات لأجزاء الصفحة.
• [[section]] أحسن ٣: [[<ol>]]، وكل [[<li>]] فيه صورة الغلاف، والاسم في [[<cite>]]، وبياناته [[<dl>]].
• [[section]] الحاجة اللي بتتابعها دلوقتي: صورتها، وفقرة، وجملة منها عجبتك في [[<figure>]] و [[<blockquote>]].
• [[section]] «بعدين»: [[<ul>]].
• في أول [[css/site.css]] لونين: [[--accent]] و [[--accent-dark]]. غيّرهم، وبدّل الصور اللي في [[images]].`, tree: R`my-shelf/ | فولدر الرف
  index.html | الرف كله
  css/ | ملفات الشكل
    site.css | رف محايد، ولونك في أول سطر
  images/ | الأغلفة، وكلها بتتبدّل بتوعك
    cover-1.svg | غلاف المركز الأول | الرقم في الاسم هو المركز. لو الترتيب اتغيّر، بدّل الـ src في الصفحة ومتغيّرش أسامي الملفات
    cover-2.svg | غلاف المركز التاني
    cover-3.svg | غلاف المركز التالت
    now.svg | غلاف اللي بتقراه دلوقتي`, done: R`فيها على الأقل قايمة مرقّمة وقايمة بنقط و [[<dl>]] واقتباس بمصدره، وكل عنوان عمل جوه [[<cite>]]، والأغلفة التلاتة واقفين على الرف، والـ validator صفر errors، ومفيش ولا اسم باقي من النسخة النموذجية. وواحد صاحبك قراها وعرف أحسن حاجة عندك إيه من غير ما تقوله.`, ext: R`زوّد لكل عمل لينك لصفحته، وصفحة لوحدها للي خد المركز الأول. ولما توصل لوحدات الـ CSS افتح [[css/site.css]] وخلي الرف يشيل أربعة.`, ready: R`فك الفولدر واعمل جواه [[index.html]]. وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: من غيره الصفحة بتطلع بيضا. الأغلفة اللي فيه مرسومة مؤقتًا عشان الرف ميبقاش فاضي: اكتب كلامك الأول، وبعدين بدّلها.

~~~css css/site.css
/* تصميم محايد لرف حاجاتك. غيّر السطرين دول للونك، والباقي بياخد منهم. */
:root { --accent: #b9552f; --accent-dark: #7a3216 }

:root { --ink: #26231f; --soft: #665f56; --wall: #f1ede6; --line: #cfc7ba }
* { box-sizing: border-box }
html { scroll-behavior: smooth }
body { margin: 0; background: var(--wall); color: var(--ink); font: 19px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p, ul, ol, dl, dd, figure, blockquote { margin: 0; padding: 0 }
cite { font-style: normal; font-weight: 800 }
:focus-visible { outline: 3px solid var(--accent-dark); outline-offset: 3px }

header { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 10px 40px; max-width: 1080px; margin-inline: auto; padding: 48px 20px 10px }
h1 { font-size: 66px; font-weight: 900; line-height: 1.2 }
nav ul { display: flex; flex-wrap: wrap; gap: 6px 26px; list-style: none }
nav a { color: var(--accent-dark); font-weight: 700; text-underline-offset: 6px }
main { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 0 60px; max-width: 1080px; margin-inline: auto; padding: 0 20px 70px }
section { padding-top: 40px }
h2 { color: var(--accent-dark); font-size: 28px; font-weight: 900; line-height: 1.4 }

/* الرف: التلاتة واقفين على لوح خشب واحد */
section:nth-of-type(1) { grid-column: 1 / -1 }
section:nth-of-type(1) ol { counter-reset: place; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); list-style: none }
section:nth-of-type(1) li { counter-increment: place; align-content: start; position: relative; display: grid; grid-template-rows: 390px auto auto; justify-items: center }
section:nth-of-type(1) li::before { content: counter(place); position: absolute; top: 10px; inset-inline-start: 6px; color: var(--accent); font-size: 92px; font-weight: 900; line-height: 1 }
section:nth-of-type(1) li img { align-self: end; width: min(230px, 62%); box-shadow: -8px 0 14px #0003 }
section:nth-of-type(1) li cite { justify-self: stretch; margin-bottom: 8px; padding: 24px 26px 0; border-top: 18px solid var(--accent-dark); font-size: 26px; line-height: 1.4 }
section:nth-of-type(1) dl { justify-self: stretch; margin-inline: 26px }
dl { display: grid; grid-template-columns: 110px minmax(0, 1fr); align-content: start }
dt { grid-column: 1; color: var(--soft) }
dd { grid-column: 2; font-weight: 700 }

/* بقرا دلوقتي */
section:nth-of-type(2) { display: grid; grid-template-columns: 190px minmax(0, 1fr); gap: 0 30px; align-content: start }
section:nth-of-type(2) h2 { grid-column: 1 / -1; margin-bottom: 14px }
section:nth-of-type(2) > img { grid-row: 2 / span 2; width: 190px; box-shadow: -6px 0 12px #0003 }
blockquote { margin-top: 12px; padding-inline-start: 18px; border-inline-start: 5px solid var(--accent); font-size: 25px; font-weight: 700; line-height: 1.6 }
figcaption { margin-top: 8px; padding-inline-start: 23px; color: var(--soft); font-size: 17px }

/* هقرا بعدين */
section:nth-of-type(3) ul { margin-top: 8px; padding-inline-start: 24px }
section:nth-of-type(3) li { padding-block: 10px; border-bottom: 1px solid var(--line) }
section:nth-of-type(3) li::marker { color: var(--accent); font-size: 26px }

footer { padding: 20px max(20px, calc(50% - 520px)); background: var(--ink); color: #fff; font-size: 17px }

@media (max-width: 760px) {
  header { padding-top: 30px }
  h1 { font-size: 42px }
  main { grid-template-columns: minmax(0, 1fr) }
  section:nth-of-type(1) ol { grid-template-columns: minmax(0, 1fr); gap: 34px }
  section:nth-of-type(1) li { grid-template-rows: 270px auto auto }
  section:nth-of-type(1) li img { width: auto; height: 250px }
  section:nth-of-type(2) { grid-template-columns: 110px minmax(0, 1fr); gap: 0 18px }
  section:nth-of-type(2) > img { width: 110px }
  blockquote { font-size: 21px }
}
~~~

~~~svg images/cover-1.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" width="240" height="340">
  <rect width="240" height="340" fill="#2e4a62"/><path d="M0 250l70-96 50 60 46-74 74 110v90H0z" fill="#16283a"/><circle cx="170" cy="84" r="34" fill="#f0c27a"/><path d="M30 34h90v10H30zM30 54h56v8H30z" fill="#fff"/><path d="M0 0h12v340H0z" fill="#0003"/>
</svg>
~~~

~~~svg images/cover-2.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" width="240" height="300">
  <rect width="240" height="300" fill="#efe3cf"/><g fill="#c4552d"><rect x="50" y="220" width="22" height="30"/><rect x="80" y="188" width="22" height="62"/><rect x="110" y="156" width="22" height="94"/><rect x="140" y="124" width="22" height="126"/><rect x="170" y="92" width="22" height="158"/></g><path d="M40 40h130v12H40zM40 62h84v8H40z" fill="#3a2b20"/><path d="M0 0h12v300H0z" fill="#0002"/>
</svg>
~~~

~~~svg images/cover-3.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 360" width="240" height="360">
  <rect width="240" height="360" fill="#3d3a7c"/><circle cx="124" cy="142" r="72" fill="#f6e7b4"/><path d="M76 260v-84l48-42 48 42v84z" fill="#191741"/><path d="M112 260v-34h24v34z" fill="#ffb84d"/><path d="M0 260h240v100H0z" fill="#191741"/><path d="M52 300h144v10H52zM80 320h88v7H80z" fill="#f6e7b4"/><path d="M0 0h12v360H0z" fill="#0003"/>
</svg>
~~~

~~~svg images/now.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 340" width="240" height="340">
  <rect width="240" height="340" fill="#d9e4e2"/><path d="M116 340q-50-90 10-150t-4-110l12 0q66 60 6 116t56 144z" fill="#fff"/><path d="M0 120h240" stroke="#5f7f7c" stroke-width="4"/><circle cx="60" cy="86" r="22" fill="#c4552d"/><path d="M30 26h120v11H30zM30 46h70v8H30z" fill="#22383a"/><path d="M0 0h12v340H0z" fill="#0002"/>
</svg>
~~~`, sol: R`نسخة نموذجية لواحد متخيل اسمه كريم (وأسماء الكتب متخيلة). رفك هيبقى بكلامك ولونك وأغلفتك.

~~~live 1000 1900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>رف كتب كريم</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <h1>رف كتب كريم</h1>
    <nav aria-label="أجزاء الصفحة">
      <ul>
        <li><a href="#top3">أحسن ٣ كتب</a></li>
        <li><a href="#now">بقرا دلوقتي</a></li>
        <li><a href="#next">هقرا بعدين</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section aria-labelledby="top3">
      <h2 id="top3">أحسن ٣ كتب قريتهم السنة دي</h2>
      <ol>
        <li>
          <img src="images/cover-1.svg" alt="" width="240" height="340">
          <cite>ظل الجبل</cite>
          <dl>
            <dt>النوع</dt>
            <dd>رواية</dd>
            <dt>خلّصته في</dt>
            <dd>٣ أيام</dd>
          </dl>
        </li>
        <li>
          <img src="images/cover-2.svg" alt="" width="240" height="300">
          <cite>عادات صغيرة</cite>
          <dl>
            <dt>النوع</dt>
            <dd>تطوير ذات</dd>
            <dt>خلّصته في</dt>
            <dd>أسبوعين</dd>
          </dl>
        </li>
        <li>
          <img src="images/cover-3.svg" alt="" width="240" height="360">
          <cite>بيت القمر</cite>
          <dl>
            <dt>النوع</dt>
            <dd>رواية</dd>
            <dd>غموض</dd>
            <dt>خلّصته في</dt>
            <dd>أسبوع</dd>
          </dl>
        </li>
      </ol>
    </section>
    <section aria-labelledby="now">
      <h2 id="now">بقرا دلوقتي</h2>
      <img src="images/now.svg" alt="" width="240" height="340">
      <p><cite>طريق الملح</cite>، ووصلت لنصه.</p>
      <figure>
        <blockquote>
          <p>الطريق مكانش طويل، إحنا اللي كنا بنمشي ببطء.</p>
        </blockquote>
        <figcaption>من <cite>طريق الملح</cite>، صفحة ٨٨</figcaption>
      </figure>
    </section>
    <section aria-labelledby="next">
      <h2 id="next">هقرا بعدين</h2>
      <ul>
        <li><cite>آخر القطارات</cite></li>
        <li><cite>حديقة الرماد</cite></li>
      </ul>
    </section>
  </main>
  <footer>
    <p>كل الكتب دي أسماء متخيلة للتمرين.</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات كتب بأطوال مختلفة واقفين على لوح خشب واحد، وفوق كل واحد رقم مركزه. وتحتهم الكتاب اللي في إيده دلوقتي بجملة منه، والقايمة اللي لسه مبدأهاش.

**ليه التصميم ده:**

- **أحسن ٣ [[<ol>]]:** ده ترتيب، والأول أحسن من التاني.
- **[[<dl>]] جوه كل [[<li>]]:** الـ [[<li>]] بيقبل أي محتوى، فكل كتاب عنصر في القايمة وجواه صورته واسمه وبياناته.
- **اسم الكتاب [[<cite>]] مش عنوان:** العناوين [[<h2>]] لأجزاء الصفحة. لو كل كتاب بقى ليه شرح طويل، ساعتها كل واحد يبقى [[<article>]] بعنوانه.
- **الجملة من الكتاب [[<figure>]]:** فيها الاقتباس ومصدره (الكتاب والصفحة).
- **«هقرا بعدين» [[<ul>]]:** لسه مرتبتهمش.
- **الأغلفة [[alt=""]]:** اسم الكتاب مكتوب تحت الغلاف على طول. لو غلافك عليه حاجة مهمة غير الاسم، اكتبها في الـ [[alt]].

**اختيارات تانية كانت ممكنة:** جدول بدل الـ [[<dl>]] (الأسماء بتتكرر لتلات كتب، فالجدول منطقي لو عايز القارئ يقارن). اخترت [[<dl>]] لأن المهم هنا الترتيب، مش المقارنة.

## خلّيها بتاعتك، بالترتيب

1. اختار موضوع واحد، واكتب التلاتة بترتيبهم. لو محتار بين اتنين، اكتب ليه في [[<dd>]].
2. غيّر أسماء البيانات على موضوعك: فيلم (المخرج، السنة)، لعبة (الجهاز، ساعات اللعب).
3. غيّر اللونين. [[--accent-dark]] هو لون العناوين واللينكات والخشب، فخليه غامق عشان يتقري.
4. بدّل الأغلفة. الصورة اللي نازلة من النت حقوقها لصاحبها: صوّر نسختك انت، وراجع الـ [[width]] والـ [[height]].

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| حتة من الرف ناقصة تحت كتاب | اسمه مش جوه [[<cite>]]، والخشب مرسوم على الـ [[<cite>]] | لف الاسم |
| الرف طلع لفوق عند كتاب واحد | الـ [[<img>]] بتاعته ناقصة | الترتيب جوه كل [[<li>]]: صورة، اسم، بيانات |

~~~text الناتج (Chrome 159)
ol=1  ul=2  li=8  dl=3  dt=6  dd=7  figure=1  blockquote=1  cite=7  nav=1  section=3
كل عنوان كتاب جوه cite: 7 من 7
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
      ],
      items: [
        {
          cmd: "ul و ol",
          title: "قايمة بنقط ولا قايمة بأرقام؟ ul و ol و li",
          pre: [{ to: "css/مقدمة HTML والـ Tags", why: R`لو لسه مش متعود على الـ tag اللي بيفتح ويقفل وعلى الـ attributes` }],
          ref: [
            { t: "MDN: <ul>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul" },
            { t: "MDN: <ol>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol" },
            { t: "MDN: <li>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li" },
            { t: "MDN: <menu>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/menu" },
            { t: "WHATWG: the ol element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-ol-element" },
            { t: "WHATWG: the ul element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-ul-element" },
            { t: "WHATWG: the menu element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-menu-element" },
            { t: "WHATWG: the li element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-li-element" },
            { t: "W3C WAI: Content Structure (Lists)", url: "https://www.w3.org/WAI/tutorials/page-structure/content/" }
          ],
          desc: R`أي مجموعة حاجات جنب بعض في الصفحة هي قايمة: [[<ul>]] لو ترتيبهم مش فارق (مشتريات، مميزات، روابط)، و [[<ol>]] لو الترتيب جزء من المعنى (خطوات، ترتيب فايزين). وكل عنصر جوه أي واحدة منهم بيتكتب في [[<li>]].

المتصفح هو اللي بيرسم النقطة أو الرقم، مش انت. وقارئ الشاشة بيعرف إن دي قايمة وفيها كام عنصر. ولو كتبتها فقرات وشرطات بإيدك، كل ده بيضيع.`,
          example: R`<h2>طلبات المخبز</h2>
<ul>
  <li>عيش بلدي</li>
  <li>فينو</li>
  <li>بقسماط</li>
</ul>
<h2>طريقة الطلب</h2>
<ol>
  <li>اختار الأصناف</li>
  <li>اكتب العنوان</li>
  <li>ادفع عند الاستلام</li>
</ol>`,
          flag: "script",
          lines: [
            R`عنوان القايمة الأولى. القايمة نفسها ملهاش اسم، فالعنوان اللي قبلها هو اللي بيقول للقارئ دي قايمة إيه.`,
            R`[[<ul>]] من unordered list (قايمة مش مترتبة): لو بدّلت أماكن العناصر المعنى ميتغيّرش. جواها [[<li>]] بس.`,
            R`[[<li>]] من list item: عنصر واحد في القايمة. المتصفح بيرسم قدامه نقطة سودا لوحده.`,
            R`عنصر تاني. كل حاجة ليها [[<li>]] بتاعها، ومفيش [[<br>]] ولا شرطة بتتكتب بالإيد.`,
            R`عنصر تالت. لو جيت بعدين وزوّدت رابع، بتزوّد [[<li>]] وخلاص.`,
            R`نهاية القايمة. [[</ul>]] لازم تتكتب: المتصفح مش بيقفلها لوحده زي ما بيعمل مع [[</li>]].`,
            R`عنوان القايمة التانية: بيفصل بين القايمتين وبيقول دي خطوات إيه.`,
            R`[[<ol>]] من ordered list (قايمة مترتبة): الترتيب هنا جزء من المعنى، ولو بدّلت خطوتين الطلب يبوظ.`,
            R`أول خطوة. مكتبتش «1.» في الكلام: المتصفح هو اللي بيعدّ ويرسم الرقم.`,
            R`تاني خطوة، ورقمها 2 بييجي من مكانها في القايمة.`,
            R`تالت خطوة. لو مسحت اللي قبلها، دي تبقى 2 لوحدها من غير ما تلمسها.`,
            R`نهاية القايمة المترتبة: العد بيخلص هنا، وأي [[<ol>]] بعدها بتبدأ من 1 تاني.`
          ],
          teach: R`## الفكرة في سطرين

القايمة في HTML عنصرين مع بعض: غلاف ([[<ul>]] أو [[<ol>]]) بيقول «اللي جوايا مجموعة واحدة»، و [[<li>]] لكل عنصر فيها. والفرق بين الغلافين سؤال واحد: **لو بدّلت ترتيب العناصر، المعنى هيتغيّر؟** لأ يبقى [[<ul>]]، أيوه يبقى [[<ol>]].

كل الأرقام والأشكال اللي في الدرس متقاسة من Chrome 157 (headless على Windows 11): الـ computed style من [[getComputedStyle]]، والـ role من شجرة الـ accessibility اللي Chrome بيبنيها.

---

## ١. [[<ul>]] و [[<li>]]: الترتيب مش فارق

~~~live 136 قايمة بنقط
<p>عندنا النهارده:</p>
<ul>
  <li>عيش بلدي</li>
  <li>فينو</li>
  <li>بقسماط</li>
</ul>
~~~

بص على تلات حاجات:

- قدام كل عنصر **نقطة سودا** انت مكتبتهاش. المتصفح هو اللي رسمها.
- القايمة **داخلة لجوه** عن الفقرة اللي فوقها.
- كل [[<li>]] في **سطر لوحده**.

[[ul]] اختصار unordered list، و [[li]] اختصار list item. والقاعدة: جوه [[<ul>]] مباشرة مفيش غير [[<li>]]. أي كلام أو فقرة أو لينك لازم يبقى جوه [[<li>]].

---

## ٢. [[<ol>]]: الترتيب جزء من المعنى

~~~live 136 قايمة بأرقام
<p>طريقة الطلب:</p>
<ol>
  <li>اختار الأصناف</li>
  <li>اكتب العنوان</li>
  <li>ادفع عند الاستلام</li>
</ol>
~~~

نفس الشكل، بس مكان النقطة **رقم**. والرقم مش مكتوب في الكود: المتصفح بيعدّ العناصر ويرسمه. يعني لو مسحت الخطوة التانية، التالتة بتبقى 2 لوحدها، ولو زوّدت خطوة في النص كل اللي بعدها بيتزحزح.

[[ol]] اختصار ordered list. والمواصفة (WHATWG) بتعرّفها كده: قايمة عناصرها **مترتبة بقصد**، بحيث تغيير الترتيب يغيّر معنى الصفحة.

### أختار أنهي واحدة؟

| الحالة | العنصر | ليه |
|---|---|---|
| مكونات وصفة، مميزات منتج، روابط الفوتر | [[<ul>]] | بدّل أي اتنين والمعنى زي ما هو |
| خطوات تسطيب، طريقة عمل، اتجاهات طريق | [[<ol>]] | الخطوة ٣ قبل ٢ تبوّظ النتيجة |
| ترتيب فايزين، أكتر ١٠ مبيعًا | [[<ol>]] | المكان نفسه هو المعلومة |
| بنود عقد هتشاور عليها («شوف البند ٤») | [[<ol>]] | الرقم بقى اسم للبند |

> الرقم مش زينة. لو اخترت [[<ol>]] عشان «الأرقام شكلها أحلى» وترتيب العناصر مش فارق، انت بتقول معلومة غلط. شكل العلامة بيتغيّر بالـ CSS، والعنصر بيتحدد بالمعنى.

---

## ٣. الشكل الافتراضي بالأرقام

قست القايمتين في صفحة عربي ([[dir="rtl"]]) عرضها 400px:

~~~text الناتج
ul:  display=block      margin-top=16px  margin-bottom=16px  padding-right=40px  padding-left=0px  list-style-type=disc
ol:  display=block      margin-top=16px  margin-bottom=16px  padding-right=40px  padding-left=0px  list-style-type=decimal
li:  display=list-item  margin=0px       الارتفاع=18px
عرض الـ ul = 384px      عرض الـ li = 344px   (الفرق 40px هو الـ padding)
~~~

| اللي شفته | جاي منين |
|---|---|
| القايمة داخلة لجوه | [[padding]] قدره 40px في **بداية السطر**. في صفحة عربي بيبقى على اليمين، وفي صفحة إنجليزي على الشمال |
| مسافة فوق وتحت القايمة | [[margin]] قدره 16px فوق وتحت، زي الفقرة |
| النقطة أو الرقم | الـ [[<li>]] نوع عرضه [[list-item]]: block قدامه **marker** (علامة). شكل العلامة من [[list-style-type]]: [[disc]] نقطة مليانة، و [[decimal]] أرقام |
| العلامة مرسومة جوه الـ 40px | العلامة بتترسم برّه صندوق الـ [[<li>]]، في مساحة الـ padding بتاع القايمة |

وفي صفحة عربي الرقم بيتكتب بالأرقام دي: 1 و 2 و 3، مش ١ و ٢ و ٣. تغيير شكل العلامة أو إخفاؤها أو تحريك المسافات كله شغل CSS ([[list-style-type]] وأخواتها)، وليه وحدة لوحده بعدين في الكورس. هنا المهم إنك تعرف الشكل ده جاي منين.

---

## ٤. المتصفح فاهم إيه؟ القايمة الحقيقية والقايمة المزيفة

ناس كتير بتكتب القايمة كده:

~~~live 102 قايمة مزيفة: فقرة وشرطات
<p>
  • عيش بلدي<br>
  • فينو<br>
  • بقسماط
</p>
~~~

على الشاشة شبه القايمة. بس شوف شجرة الـ accessibility (اللي قارئ الشاشة بيقراها) للاتنين:

~~~text القايمة الحقيقية (ul)
list
  listitem   "عيش بلدي"
  listitem   "فينو"
  listitem   "بقسماط"
~~~

~~~text المزيفة (p و br)
paragraph
  "• عيش بلدي"
  "• فينو"
  "• بقسماط"
~~~

في الأولى Chrome ادّى الـ [[<ul>]] role اسمه [[list]] وكل [[<li>]] role اسمه [[listitem]]. في التانية مفيش غير فقرة واحدة فيها كلام، والنقطة «•» بقت جزء من النص وبتتقري.

الفرق العملي:

- **قارئ الشاشة** لما يوصل لقايمة حقيقية بيقول إنها قايمة وفيها كام عنصر قبل ما يقراها، والمستخدم يقدر ينط للقايمة اللي بعدها أو يعدّيها كلها. ده من دليل W3C WAI (صفحة Content Structure): التقنيات المساعدة بتبلّغ المستخدم بعدد العناصر. النطق نفسه مجرّبتوش هنا، اللي اتقاس هو الـ roles اللي Chrome بيطلّعها.
- **انت** لما تيجي تنسّق: العناصر الحقيقية تقدر تمسك كل واحد منها بالـ CSS. الفقرة الواحدة لأ.
- **التعديل**: تزوّد عنصر يعني [[<li>]] جديد، والترقيم بيتظبط لوحده.

---

## ٥. الـ attributes بتاعة [[<ol>]]

[[<ul>]] ملهاش attributes خاصة بيها. [[<ol>]] ليها تلاتة، و [[<li>]] ليه واحد.

### [[<ol start="3">]]: ابدأ العد من رقم تاني

لما قايمة واحدة تتقطع بفقرة في النص، القايمة التانية بتبدأ من 1 تاني. [[start]] بيقول لها تكمّل:

~~~live 170 قايمة مقطوعة بتكمّل العد
<ol>
  <li>اختار الأصناف</li>
  <li>اكتب العنوان</li>
</ol>
<p>لو معاك كود خصم، اكتبه دلوقتي.</p>
<ol start="3">
  <li>راجع الطلب</li>
  <li>ادفع عند الاستلام</li>
</ol>
~~~

الأرقام اللي Chrome رسمها: [[1 2]] وبعدين [[3 4]]. والقيمة لازم رقم صحيح، حتى لو شكل العلامة حروف (شوف [[type]] تحت).

### [[<ol reversed>]]: عد تنازلي

[[reversed]] attribute من غير قيمة (boolean): وجوده كفاية. بيخلي الأرقام تنزل بدل ما تطلع:

~~~live 136 عد تنازلي
<p>أكتر ٣ أصناف اتباعت الأسبوع ده، من التالت للأول:</p>
<ol reversed>
  <li>بقسماط</li>
  <li>فينو</li>
  <li>عيش بلدي</li>
</ol>
~~~

الأرقام: [[3 2 1]]. خد بالك: [[reversed]] بيعكس **الأرقام بس**. العناصر نفسها بتفضل بنفس ترتيب كتابتها في الكود. فلو عايز تعرض من التالت للأول، انت اللي بتكتب التالت أول واحد.

ولو معاه [[start]] بيبدأ منه وينزل: [[<ol reversed start="10">]] بتلات عناصر طلّع [[10 9 8]].

### [[<ol type="a">]]: حروف أو أرقام رومانية

~~~live 170 بنود بالحروف
<p>شروط المسابقة:</p>
<ol type="a">
  <li>السن من ١٨ سنة.</li>
  <li>مشاركة واحدة لكل شخص.</li>
  <li>آخر ميعاد يوم ٣٠ في الشهر.</li>
</ol>
<p>اللي يخالف الشرط b مشاركته بتتلغي.</p>
~~~

| القيمة | الشكل | اللي Chrome رسمه لتلات عناصر |
|---|---|---|
| [[type="1"]] | أرقام (الافتراضي) | 1 و 2 و 3 |
| [[type="a"]] | حروف صغيرة | a و b و c |
| [[type="A"]] | حروف كبيرة | A و B و C |
| [[type="i"]] | رومانية صغيرة | i و ii و iii |
| [[type="I"]] | رومانية كبيرة | I و II و III |

القيمة حرف واحد وحالته فارقة: [[a]] غير [[A]]. ومفيش قيمة للحروف العربي ولا للأرقام الهندي (١ ٢ ٣): دول بييجوا من الـ CSS بس.

**إمتى [[type]] وإمتى CSS؟** المواصفة بتقول استخدم [[type]] لما شكل العلامة **جزء من المعنى**، يعني في الصفحة كلام بيشاور على البند بحرفه، زي «الشرط b» في المثال. لو الحروف مجرد شكل، سيبها للـ CSS.

ومع [[start]] الحساب بالرقم: [[<ol type="a" start="4">]] طلّع [[d e f]]، لأن d هو الحرف الرابع.

### [[<li value="2">]]: رقم العنصر ده بالذات

[[value]] بيتحط على [[<li>]] واحد جوه [[<ol>]]، وبيقول «رقمي كذا»، واللي بعده بيكمّل منه:

~~~live 154 تعادل في المركز التاني
<p>ترتيب سباق الجري:</p>
<ol>
  <li>نادي النسور</li>
  <li>نادي الشعلة</li>
  <li value="2">نادي الأمل</li>
  <li value="4">نادي البحر</li>
</ol>
~~~

الأرقام: [[1 2 2 4]]. ناديين اتعادلوا في المركز التاني، فالتاني منهم خد [[value="2"]]، واللي بعدهم خد [[value="4"]] لأن مفيش مركز تالت.

[[value]] ملوش معنى جوه [[<ul>]] ولا [[<menu>]]: جرّبته والنقط فضلت نقط، والـ validator قال [[Attribute “value” not allowed on element “li” at this point.]]

### الحالات الطرفية (كلها متجرّبة في Chrome 157)

| الكود | اللي اترسم | ليه |
|---|---|---|
| [[<ol start="0">]] | 0 و 1 و 2 | الصفر والسالب مسموحين |
| [[<ol start="abc">]] | 1 و 2 و 3 | قيمة مش رقم بتتجاهل، والـ validator بيقول [[Bad value “abc” for attribute “start”]] |
| [[<ol start="2.9">]] | 2 و 3 و 4 | بياخد الجزء الصحيح بس |
| [[<ol type="x">]] | 1 و 2 و 3 | نوع مش معروف بيرجع للأرقام |
| [[<ol type="a" start="26">]] | z و aa و ab | بعد z بيكمّل بحرفين |
| [[<ol type="a" start="-1">]] | 1- و 0 و a | الصفر والسالب بيترسموا أرقام دايمًا |
| [[<li hidden>]] جوه [[<ol>]] | العناصر الظاهرة 1 و 2 | العنصر المخفي مبيتعدّش |
| [[<ol reversed>]] وفي النص [[<li value="7">]] | 8 و 7 و 6 | Chrome حسب الأول من الـ value. خطوات المواصفة بتطلّع 3 و 7 و 6. متخلطش الاتنين من غير [[start]] |

---

## ٦. [[<menu>]]: قايمة أوامر

~~~live 145 شريط أوامر
<p>الطلب رقم ١٢٠:</p>
<menu>
  <li><button type="button">اطبع</button></li>
  <li><button type="button">عدّل</button></li>
  <li><button type="button">الغي</button></li>
</menu>
~~~

[[<menu>]] في المواصفة «بديل semantic لـ [[<ul>]]» معناه **شريط أدوات**: قايمة مش مترتبة، وكل عنصر فيها أمر المستخدم ينفّذه (زراير نسخ ولصق وطباعة). جواها [[<li>]] برضه.

قستها جنب [[<ul>]]:

~~~text الناتج
menu:  display=block  margin=16px  padding-right=40px  list-style-type=disc  role=list
ul:    display=block  margin=16px  padding-right=40px  list-style-type=disc  role=list
النوع في الـ DOM:  HTMLMenuElement  مقابل  HTMLUListElement
~~~

نفس الشكل ونفس الـ role بالظبط. و MDN بيقولها صريحة: المتصفحات بتعامل [[<menu>]] زي [[<ul>]] من غير أي فرق. فالفرق للي بيقرا الكود بس. استخدمها لمجموعة زراير أوامر لو حابب، و [[<ul>]] مكانها مش غلط.

> [[<menu>]] مش قايمة التنقل بتاعة الموقع. روابط التنقل بتتحط في [[<ul>]] جوه [[<nav>]]، وده الدرس الجاي.

---

## ٧. جوه الـ [[<li>]] إيه اللي ينفع؟

أي حاجة: كلام، لينك، صورة، فقرات، وحتى قايمة تانية (الدرس الجاي).

~~~live 168 عنصر فيه لينك وفقرة
<ul>
  <li>
    <a href="#baladi">عيش بلدي</a>
    <p>بيتخبز كل يوم الساعة ٦ الصبح.</p>
  </li>
  <li>
    <a href="#fino">فينو</a>
    <p>سادة أو بالسمسم.</p>
  </li>
</ul>
~~~

بس جوه [[<ul>]] و [[<ol>]] **مباشرة** مفيش غير [[<li>]].

---

## ٨. الغلطات اللي بتحصل فعلًا

### قايمة جوه فقرة

شكلها منطقي: «هتحتاج:» وبعدها القايمة وبعدها تكملة الجملة، كله في [[<p>]] واحد.

~~~live 152 قايمة جوه p
<p>هتحتاج:
  <ul>
    <li>دقيق</li>
    <li>سكر</li>
  </ul>
وبس كده.</p>
~~~

الشكل طلع عادي، بس المتصفح مبناش اللي انت كتبته. [[<p>]] مينفعش يبقى جواه قايمة، فالـ parser (الجزء اللي بيقرا الـ HTML) قفل الفقرة أول ما شاف [[<ul>]]. ده اللي اتبنى فعلًا:

~~~text الـ DOM اللي Chrome بناه
p    "هتحتاج:"
ul
  li "دقيق"
  li "سكر"
"وبس كده."        (نص سايب، مش جوه أي فقرة)
p                 (فقرة فاضية اتعملت من </p> اللي في الآخر)
~~~

يعني بقى عندك فقرتين (واحدة منهم فاضية) ونص ملوش عنصر. والـ validator بيقول:

~~~text validator.w3.org/nu
error: No “p” element in scope but a “p” end tag seen.
~~~

الصح: الفقرة تتقفل قبل القايمة.

~~~live 152 الصح
<p>هتحتاج:</p>
<ul>
  <li>دقيق</li>
  <li>سكر</li>
</ul>
<p>وبس كده.</p>
~~~

### كلام مباشر جوه [[<ul>]]

[[<ul>كلام<p>فقرة</p><li>فول</li></ul>]]: المتصفح بيسيبه في مكانه ومبيصلّحوش، بس الكلام والفقرة مبقوش عناصر في القايمة (في شجرة الـ accessibility طلعوا نص وفقرة جوه الـ list، والـ listitem واحد بس). والـ validator:

~~~text validator.w3.org/nu
error: Text not allowed in element “ul” in this context.
error: Element “p” not allowed as child of element “ul” in this context.
~~~

### [[<li>]] من غير قايمة

[[<li>]] لوحده برّه [[<ul>]] و [[<ol>]] و [[<menu>]]: Chrome عامله [[list-item]] وادّاله نقطة، بس النقطة اترسمت برّه حافة الصفحة لأن مفيش قايمة حواليه تدّيها الـ 40px. وفي شجرة الـ accessibility طلع [[listitem]] من غير [[list]]، يعني عنصر في قايمة مش موجودة. والـ validator: [[Element “li” not allowed as child of element “body” in this context.]]

### نسيت [[</li>]]

[[<ul><li>فول<li>طعمية<li>بطاطس</ul>]] اتبنى منه تلات عناصر مظبوطين. قفلة الـ [[<li>]] اختيارية في المواصفة: بيتقفل لوحده لما ييجي [[<li>]] تاني أو القايمة تخلص. اكتبها برضه عشان الكود يتقري، ومع القوايم اللي جوه بعض (الدرس الجاي) غيابها بيلخبط.

---

## الخلاصة

- [[<ul>]] لمجموعة ترتيبها مش فارق، و [[<ol>]] لما الترتيب جزء من المعنى، وكل عنصر في [[<li>]].
- جوه القايمة مباشرة [[<li>]] بس، وجوه الـ [[<li>]] أي حاجة.
- النقطة والرقم والـ 40px بيرسمهم المتصفح، وتغييرهم شغل CSS.
- [[start]] بيبدأ العد من رقم، و [[reversed]] بيعكس الأرقام (مش العناصر)، و [[type]] للحروف والرومانية لما العلامة ليها معنى، و [[value]] لرقم عنصر واحد.
- القايمة الحقيقية بتطلع [[list]] و [[listitem]] في شجرة الـ accessibility. الفقرة اللي فيها شرطات لأ.
- القايمة متتحطش جوه [[<p>]].`,
          try: R`اعمل ملف [[lists.html]] بالهيكل الكامل ([[<!doctype html>]] و [[lang="ar" dir="rtl"]] و charset)، وفيه قايمة مشتريات من ٣ حاجات بـ [[<ul>]]، وتحتها طريقة عمل الشاي في ٣ خطوات بـ [[<ol>]]. افتحه في المتصفح، وبعدين جرّب بالترتيب: (١) زوّد [[reversed]] على الـ [[<ol>]]. (٢) شيله واكتب [[start="10"]]. (٣) امسح الخطوة اللي في النص وبص على الأرقام.`,
          sol: R`الصفحة قبل أي تغيير:

~~~live 334 lists.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قوايم</title>
</head>
<body>
<h1>يوم الجمعة</h1>
<h2>هشتري</h2>
<ul>
  <li>شاي</li>
  <li>سكر</li>
  <li>نعناع</li>
</ul>
<h2>طريقة الشاي</h2>
<ol>
  <li>اغلي المية</li>
  <li>حط الشاي والسكر</li>
  <li>سيبه ٣ دقايق</li>
</ol>
</body>
</html>
~~~

والتجارب التلاتة:

~~~live 154 بعد reversed، وبعد start="10" ومسح الخطوة اللي في النص
<ol reversed>
  <li>اغلي المية</li>
  <li>حط الشاي والسكر</li>
  <li>سيبه ٣ دقايق</li>
</ol>
<ol start="10">
  <li>اغلي المية</li>
  <li>سيبه ٣ دقايق</li>
</ol>
~~~

- مع [[reversed]] الأرقام بقت [[3 2 1]] والخطوات نفسها فضلت بترتيبها. يعني القايمة دلوقتي بتقول إن «اغلي المية» هي الخطوة رقم 3، وده غلط في المعنى. [[reversed]] للعد التنازلي اللي ترتيب عناصره مكتوب تنازلي أصلًا.
- مع [[start="10"]] العد بدأ من 10.
- لما مسحت الخطوة اللي في النص، الأرقام بقت [[10 11]] من غير ما تلمس حاجة. ده معنى إن المتصفح هو اللي بيعدّ.

~~~text الناتج
عدد العناصر: ul=1  ol=1  li=6
العلامات في الصفحة الأولى:  • • •   1 2 3
بعد reversed:  3 2 1
بعد start="10" ومسح عنصر:  10 11
validator.w3.org/nu على lists.html: صفر errors
~~~

لو النقط أو الأرقام مظهرتش خالص: غالبًا كتبت [[<il>]] بدل [[<li>]]، أو نسيت تقفل [[</ul>]] قبل العنوان اللي بعده.`,
          deep: {
            why: R`من غير عناصر القوايم، كل مجموعة حاجات في الصفحة هتتكتب فقرات وشرطات بالإيد. الشكل ممكن يطلع شبه القايمة، بس المتصفح شايف نص عادي: مفيش عدد عناصر لقارئ الشاشة، ومفيش ترقيم بيتظبط لوحده، ومفيش عنصر تمسكه بالـ CSS. والقوايم في كل صفحة تقريبًا: المنيو، وروابط الفوتر، ونتايج البحث، وخطوات الدفع، والتعليقات.`,
            how: R`الـ [[<li>]] نوع عرضه [[display: list-item]]: صندوق block ومعاه صندوق تاني صغير قدامه اسمه marker. المتصفح بيملا الـ marker حسب [[list-style-type]] بتاع القايمة: نقطة، أو عدّاد.

العدّاد بيتحسب بخطوات المواصفة: يبدأ من [[start]] لو موجود (أو من عدد العناصر لو فيه [[reversed]]، أو من 1)، وكل [[<li>]] ياخد الرقم الحالي، ولو عليه [[value]] ياخد قيمته، وبعدين الرقم يزيد واحد أو ينقص واحد مع [[reversed]].

وفي نفس الوقت المتصفح بيبني شجرة الـ accessibility: [[<ul>]] و [[<ol>]] و [[<menu>]] بيطلعوا [[list]]، وكل [[<li>]] بيطلع [[listitem]].`,
            when: R`[[<ul>]]: مشتريات، مميزات، روابط، كروت منتجات، تاجات. [[<ol>]]: خطوات، ترتيب، بنود بيتشاور عليها بالرقم. [[<menu>]]: مجموعة زراير أوامر، ولو كتبتها [[<ul>]] مفيش مشكلة. ومتستخدمش قايمة عشان تدخّل كلام لجوه بس، ولا لعنصر واحد ملوش أخوات.`,
            mistakes: R`تكتب القايمة فقرة فيها [[<br>]] وشرطات. تكتب الأرقام بإيدك جوه [[<li>]] فتطلع «1. 1.». تحط القايمة جوه [[<p>]] فالمتصفح يقسم الفقرة. تختار [[<ol>]] عشان شكل الأرقام والترتيب مش فارق. تفتكر [[reversed]] بيعكس العناصر وهو بيعكس الأرقام بس. تكتب [[type="A"]] وانت قصدك [[a]]. تحط [[start]] أو [[reversed]] على [[<ul>]] (الـ validator: [[Attribute “reversed” not allowed on element “ul” at this point.]]).`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من غير ما تفتح المتصفح، اكتب الأرقام أو الحروف اللي هتترسم قدام كل عنصر في القوايم التلاتة دي بالترتيب: (أ) [[<ol start="3">]] فيها ٤ عناصر والتالت عليه [[value="10"]]. (ب) [[<ol reversed>]] فيها ٣ عناصر. (ج) [[<ol type="A" start="3">]] فيها عنصرين. وبعدين اكتبهم وشوف.`, done: R`اللي كتبته على الورق هو اللي ظهر: (أ) 3 و 4 و 10 و 11. (ب) 3 و 2 و 1. (ج) C و D.`, sol: R`~~~live 242 القوايم التلاتة
<ol start="3">
  <li>أ</li>
  <li>ب</li>
  <li value="10">ج</li>
  <li>د</li>
</ol>
<ol reversed>
  <li>هـ</li>
  <li>و</li>
  <li>ز</li>
</ol>
<ol type="A" start="3">
  <li>ح</li>
  <li>ط</li>
</ol>
~~~

**ليه كده:**

- (أ) العد بدأ من [[start="3"]]: 3 ثم 4. التالت عليه [[value="10"]] فخد 10، واللي بعده كمّل من عنده: 11. الـ [[value]] مبيرجعش للعد القديم.
- (ب) [[reversed]] من غير [[start]] بيبدأ من عدد العناصر (3) وينزل.
- (ج) [[start]] دايمًا رقم: 3 يعني الحرف التالت، و [[type="A"]] حروف كبيرة، فطلع C ثم D.

**الغلطة الشائعة:** تكتب [[start="C"]]. القيمة مش رقم فبتتجاهل، والقايمة تبدأ من A.

~~~text الناتج
العلامات اللي Chrome رسمها:
(أ)  3  4  10  11
(ب)  3  2  1
(ج)  C  D
~~~` },
            { lvl: 'سريع', t: R`**صنّف واشرح:** لكل حالة قول [[<ul>]] ولا [[<ol>]] ولا [[<menu>]]، وليه في جملة: (١) مكونات كيكة. (٢) ترتيب الفرق في الدوري. (٣) زراير «عدّل» و «امسح» تحت بوست. (٤) خطوات تسطيب برنامج. (٥) روابط «عن الشركة» و «وظايف» في الفوتر. (٦) بنود شروط استخدام بيتقال عليها «زي ما في البند ٣».`, done: R`إجابتك زي الجدول اللي في الحل، وكل اختيار ليه سبب من سؤال «لو بدّلت الترتيب المعنى يتغيّر؟»، مش من شكل العلامة.`, sol: R`| الحالة | العنصر | السبب |
|---|---|---|
| مكونات كيكة | [[<ul>]] | بدّل الدقيق والبيض والمعنى زي ما هو |
| ترتيب الدوري | [[<ol>]] | المركز هو المعلومة |
| زراير عدّل وامسح | [[<menu>]] أو [[<ul>]] | مجموعة أوامر، وترتيبها مش فارق |
| خطوات تسطيب | [[<ol>]] | الخطوة ٢ مش هتنفع قبل ١ |
| روابط الفوتر | [[<ul>]] | مجموعة روابط من غير ترتيب |
| بنود الشروط | [[<ol>]] | الرقم بقى اسم للبند وبيتشاور عليه |

تلاتة منهم مبنيين:

~~~live 360 تلات حالات
<h3>مكونات الكيكة</h3>
<ul>
  <li>دقيق</li>
  <li>بيض</li>
  <li>برتقان</li>
</ul>
<h3>ترتيب الدوري</h3>
<ol>
  <li>نادي النسور</li>
  <li>نادي الشعلة</li>
  <li>نادي البحر</li>
</ol>
<h3>زراير البوست</h3>
<menu>
  <li><button type="button">عدّل</button></li>
  <li><button type="button">امسح</button></li>
</menu>
~~~

**الحالة اللي بتلخبط:** «المكونات بكتبها بالترتيب اللي هستخدمها بيه، يبقى [[<ol>]]؟» لأ. اسأل: لو حد قراها بترتيب تاني، هيفهم حاجة غلط؟ في المكونات لأ. في الخطوات أيوه.

**الغلطة الشائعة:** تختار بالشكل («عايز أرقام»). الشكل بيتغيّر بسطر CSS، والعنصر الغلط بيفضل بيقول معلومة غلط لقارئ الشاشة ولمحرك البحث.

~~~text الناتج
في المعاينة:  ul=1  ol=1  menu=1  li=8
العلامات:  • • •   1 2 3   • •
الـ role من Chrome: التلاتة list، وكل li جواهم listitem
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة وصفة «كيكة البرتقان» كاملة: [[<h1>]] باسمها، وفقرة فيها بتكفّي كام فرد ووقتها، و [[<h2>]] «المكونات» وتحته قايمة من ٦ مكونات، و [[<h2>]] «الطريقة» وتحته ٥ خطوات. اختار نوع كل قايمة بنفسك.`, done: R`الصفحة فيها [[<ul>]] واحدة جواها ٦ [[<li>]] و [[<ol>]] واحدة جواها ٥، والخطوات مرقّمة من 1 لـ 5 من غير ما تكتب ولا رقم بإيدك، والـ validator (validator.w3.org/nu) صفر errors.`, work: { h: 480, start: R`كيكة البرتقان
بتكفّي ٨ أفراد، وبتاخد ساعة.
المكونات
٢ كوباية دقيق
كوباية سكر
٣ بيضات
نص كوباية زيت
عصير برتقانتين وبشرهم
معلقة صغيرة بيكنج بودر
الطريقة
سخّن الفرن على ١٨٠ درجة.
اخفق البيض والسكر لحد ما اللون يفتح.
ضيف الزيت وعصير البرتقان والبشر.
نزّل الدقيق والبيكنج بودر وقلّب بالراحة.
صب الخليط في صينية مدهونة وادخلها الفرن ٤٠ دقيقة.`, checks: [
              { say: R`اسم الوصفة [[<h1>]]`, q: "h1", has: "كيكة البرتقان", n: 1 },
              { say: R`فيه [[<h2>]] اتنين: المكونات والطريقة`, q: "h2", n: 2 },
              { say: R`المكونات قايمة [[<ul>]] فيها ٦ [[<li>]]`, q: "ul > li", n: 6 },
              { say: R`الخطوات قايمة [[<ol>]] فيها ٥ [[<li>]]`, q: "ol > li", n: 5 },
              { say: R`جملة «بتكفّي ٨ أفراد» فقرة [[<p>]]`, q: "p", has: "أفراد" },
            ] }, sol: R`~~~live 480 كيكة البرتقان
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كيكة البرتقان</title>
</head>
<body>
<main>
  <h1>كيكة البرتقان</h1>
  <p>بتكفّي ٨ أفراد، وبتاخد ساعة.</p>
  <h2>المكونات</h2>
  <ul>
    <li>٢ كوباية دقيق</li>
    <li>كوباية سكر</li>
    <li>٣ بيضات</li>
    <li>نص كوباية زيت</li>
    <li>عصير برتقانتين وبشرهم</li>
    <li>معلقة صغيرة بيكنج بودر</li>
  </ul>
  <h2>الطريقة</h2>
  <ol>
    <li>سخّن الفرن على ١٨٠ درجة.</li>
    <li>اخفق البيض والسكر لحد ما اللون يفتح.</li>
    <li>ضيف الزيت وعصير البرتقان والبشر.</li>
    <li>نزّل الدقيق والبيكنج بودر وقلّب بالراحة.</li>
    <li>صب الخليط في صينية مدهونة وادخلها الفرن ٤٠ دقيقة.</li>
  </ol>
</main>
</body>
</html>
~~~

**ليه كده:**

- المكونات [[<ul>]]: هتجيبهم كلهم بأي ترتيب. والكميات («٢ كوباية») جزء من الكلام جوه الـ [[<li>]]، مش ترقيم.
- الطريقة [[<ol>]]: الفرن بيسخن الأول، والدقيق بينزل بعد السوايل.
- كل قايمة قبلها [[<h2>]]. القايمة ملهاش عنوان خاص بيها، فالعنوان اللي قبلها هو اللي بيعرّفها. وده كمان اللي بيخلي قارئ الشاشة ينط لها من فهرس العناوين.
- الجملة اللي تحت الـ [[<h1>]] فقرة عادية: معلومتين في جملة واحدة مش قايمة.

**الغلطة الشائعة:** تكتب [[<li>1. سخّن الفرن</li>]]. هتطلع «1. 1. سخّن الفرن»، ولما تمسح خطوة لازم تعيد ترقيم الباقي بإيدك.

~~~text الناتج
ul=1  ol=1  li=11  h1=1  h2=2
العلامات:  • • • • • •   1 2 3 4 5
validator.w3.org/nu: صفر errors
على عرض 360: مفيش scroll أفقي
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة دورة تدريبية فيها المواعيد مكتوبة فقرة واحدة فيها شرطات و [[<br>]]، وخطوات الحجز فقرة تانية فيها «1)» و «2)» و «3)» مكتوبين بالإيد. الكود في أول الحل. حوّلهم لقوايم حقيقية، وبعدين امسح خطوة «ادفع المقدم» وشوف الترقيم.`, done: R`قبل: شجرة الـ accessibility فيها فقرتين بس. بعد: فيها اتنين [[list]] جواهم ٦ [[listitem]]، ومفيش ولا شرطة ولا رقم مكتوب بالإيد، ولما تمسح خطوة اللي بعدها بتاخد رقمها لوحدها.`, work: { h: 240, solAt: 1, start: R`<p>مواعيد الدورة:<br>
- السبت: HTML<br>
- الاتنين: CSS<br>
- الأربع: مشروع</p>
<p>خطوات الحجز:<br>
1) املا الاستمارة<br>
2) ادفع المقدم<br>
3) استنى رسالة التأكيد</p>`, checks: [
              { say: R`مفيش [[<br>]] في الصفحة`, q: "br", n: 0 },
              { say: R`المواعيد قايمة [[<ul>]] من ٣ [[<li>]]`, q: "ul > li", n: 3 },
              { say: R`خطوات الحجز قايمة [[<ol>]] من ٣ [[<li>]]`, q: "ol > li", n: 3 },
              { say: R`مفيش شرطة «-» مكتوبة بالإيد في أول أي عنصر`, q: "li", has: "- ", n: 0 },
              { say: R`مفيش رقم «1)» مكتوب بالإيد`, q: "li", has: ")", n: 0 },
            ] }, sol: R`قبل:

~~~live 208 قبل: فقرتين
<p>مواعيد الدورة:<br>
- السبت: HTML<br>
- الاتنين: CSS<br>
- الأربع: مشروع</p>
<p>خطوات الحجز:<br>
1) املا الاستمارة<br>
2) ادفع المقدم<br>
3) استنى رسالة التأكيد</p>
~~~

بعد:

~~~live 240 بعد: قايمتين
<p>مواعيد الدورة:</p>
<ul>
  <li>السبت: HTML</li>
  <li>الاتنين: CSS</li>
  <li>الأربع: مشروع</li>
</ul>
<p>خطوات الحجز:</p>
<ol>
  <li>املا الاستمارة</li>
  <li>ادفع المقدم</li>
  <li>استنى رسالة التأكيد</li>
</ol>
~~~

**اللي اتغيّر:**

- الجملة اللي بتقدّم القايمة («مواعيد الدورة:») فضلت [[<p>]] لوحدها واتقفلت **قبل** القايمة. القايمة مبتتحطش جوه فقرة.
- المواعيد [[<ul>]]: تلات أيام، ومفيش واحد «قبل» التاني في المعنى. ممكن حد يقول دي مرتبة بالأيام فتبقى [[<ol>]]، وده مقبول لو الدورة لازم تتاخد بالترتيب. المهم يبقى عندك سبب.
- الخطوات [[<ol>]]، والـ «1)» اتشالت من الكلام.
- كل الـ [[<br>]] اتشالت: كل [[<li>]] بينزل سطر لوحده.

**الغلطة الشائعة:** تحوّل لقايمة وتسيب الشرطة أو الرقم في أول الكلام، فتطلع «• - السبت».

~~~text الناتج
شجرة الـ accessibility قبل:
paragraph   "مواعيد الدورة:"  "- السبت: HTML"  "- الاتنين: CSS"  "- الأربع: مشروع"
paragraph   "خطوات الحجز:"  "1) املا الاستمارة"  "2) ادفع المقدم"  "3) استنى رسالة التأكيد"

بعد:
paragraph   "مواعيد الدورة:"
list        3 listitem
paragraph   "خطوات الحجز:"
list        3 listitem

العلامات بعد:  • • •   1 2 3
بعد مسح «ادفع المقدم»:  1 2   («استنى رسالة التأكيد» بقت 2 لوحدها)
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** مكتبة الحي (اسم متخيل) طلّعت أكتر ٥ كتب استعارة: ١. ظل الجبل (٤١٢). ٢. طريق الملح (٣٨٠). ٣. بيت القمر (٣٥٥). ٤. آخر القطارات (٢٩٠). ٥. حديقة الرماد (٢٤١). اعرضهم **عد تنازلي** من الخامس للأول، وكل كتاب قدامه رقم مركزه الصح.`, done: R`أول سطر في القايمة «حديقة الرماد» وقدامه 5، وآخر سطر «ظل الجبل» وقدامه 1، والأرقام جاية من [[reversed]] مش مكتوبة بالإيد.`, work: { h: 250, start: R`أكتر ٥ كتب استعارة في مكتبة الحي
ظل الجبل (٤١٢ استعارة)
طريق الملح (٣٨٠ استعارة)
بيت القمر (٣٥٥ استعارة)
آخر القطارات (٢٩٠ استعارة)
حديقة الرماد (٢٤١ استعارة)`, checks: [
              { say: R`القايمة [[<ol>]] فيها ٥ [[<li>]]`, q: "ol > li", n: 5 },
              { say: R`العد تنازلي بـ [[reversed]] مش بكتابة الأرقام`, q: "ol", attr: ["reversed"], n: 1 },
              { say: R`أول سطر «حديقة الرماد» (اللي رقمه 5)`, q: "ol > li:first-child", has: "حديقة الرماد", n: 1 },
              { say: R`آخر سطر «ظل الجبل» (اللي رقمه 1)`, q: "ol > li:last-child", has: "ظل الجبل", n: 1 },
              { say: R`مفيش [[value]] مكتوب بالإيد على أي [[<li>]]`, q: "li[value]", n: 0 },
            ] }, sol: R`~~~live 250 من الخامس للأول
<h2>أكتر ٥ كتب استعارة في مكتبة الحي</h2>
<p>من الخامس للأول:</p>
<ol reversed>
  <li>حديقة الرماد (٢٤١ استعارة)</li>
  <li>آخر القطارات (٢٩٠ استعارة)</li>
  <li>بيت القمر (٣٥٥ استعارة)</li>
  <li>طريق الملح (٣٨٠ استعارة)</li>
  <li>ظل الجبل (٤١٢ استعارة)</li>
</ol>
~~~

**الفكرة:** [[reversed]] بيعكس الأرقام بس. فعشان الخامس يظهر الأول، انت اللي بتكتبه أول [[<li>]]. المتصفح بيعدّ ٥ عناصر ويبدأ من 5 وينزل.

**الغلطة الشائعة:** تسيب العناصر بترتيب البيانات (الأول فوق) وتزوّد [[reversed]] وتفتكر إنه هيقلبهم:

~~~live 138 الغلط: reversed على نفس الترتيب
<ol reversed>
  <li>ظل الجبل (٤١٢ استعارة)</li>
  <li>طريق الملح (٣٨٠ استعارة)</li>
  <li>بيت القمر (٣٥٥ استعارة)</li>
  <li>آخر القطارات (٢٩٠ استعارة)</li>
  <li>حديقة الرماد (٢٤١ استعارة)</li>
</ol>
~~~

هنا «ظل الجبل» (أكتر كتاب استعارة) قدامه 5، و «حديقة الرماد» قدامه 1. الصفحة بتقول عكس الحقيقة، والـ validator مش هيشتكي لأن الكود سليم.

~~~text الناتج
الصح:   العلامات 5 4 3 2 1   وأول عنصر «حديقة الرماد (٢٤١ استعارة)»
الغلط:  العلامات 5 4 3 2 1   وأول عنصر «ظل الجبل (٤١٢ استعارة)»
نفس الأرقام في الاتنين: الفرق كله في ترتيب الـ li في الكود
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** اكتب نفس التلات مشروبات (شاي، قهوة، ينسون) ٤ مرات في صفحة واحدة: [[<ul>]]، و [[<ol>]]، و [[<menu>]]، وفقرة فيها «•» و [[<br>]]. افتح DevTools › Elements، واختار كل واحدة وافتح تاب Accessibility (درس «semantic HTML»)، واكتب الـ role بتاعها وبتاع العناصر اللي جواها. وبعدين من تاب Computed اكتب [[padding-inline-start]] لكل واحدة.`, done: R`عندك جدول فيه ٤ صفوف: التلاتة الأولانيين [[list]] وجواهم [[listitem]] والـ padding بتاعهم 40px، والرابعة [[paragraph]] والـ padding صفر. وعرفت تقول الفرق بين [[<ul>]] و [[<menu>]] في المتصفح: مفيش.`, sol: R`~~~live 480 ٤ طرق لنفس القايمة
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>٤ طرق لنفس القايمة</title>
</head>
<body>
<h1>٤ طرق لنفس القايمة</h1>
<h2>ul</h2>
<ul>
  <li>شاي</li>
  <li>قهوة</li>
  <li>ينسون</li>
</ul>
<h2>ol</h2>
<ol>
  <li>شاي</li>
  <li>قهوة</li>
  <li>ينسون</li>
</ol>
<h2>menu</h2>
<menu>
  <li>شاي</li>
  <li>قهوة</li>
  <li>ينسون</li>
</menu>
<h2>p و br</h2>
<p>• شاي<br>• قهوة<br>• ينسون</p>
</body>
</html>
~~~

| الطريقة | الـ role | العناصر جواها | padding-inline-start | العلامة |
|---|---|---|---|---|
| [[<ul>]] | list | ٣ listitem | 40px | نقطة من المتصفح |
| [[<ol>]] | list | ٣ listitem | 40px | رقم من المتصفح |
| [[<menu>]] | list | ٣ listitem | 40px | نقطة من المتصفح |
| [[<p>]] و [[<br>]] | paragraph | نص بس | 0px | «•» مكتوبة في النص |

**اللي تطلع بيه:**

- [[<ul>]] و [[<ol>]] و [[<menu>]] التلاتة [[list]] عند قارئ الشاشة. الفرق بين [[<ul>]] و [[<ol>]] في العلامة وفي المعنى اللي انت قاصده، و [[<menu>]] زي [[<ul>]] بالظبط في المتصفح.
- الفقرة ملهاش أي علاقة بالقوايم، مهما شكلها قرّب.
- [[padding-inline-start]] يعني الـ padding اللي في بداية السطر: يمين في العربي وشمال في الإنجليزي. عشان كده القايمة بتدخل من الناحية الصح لوحدها لما [[dir]] يتغيّر.

**الغلطة الشائعة:** تبص في تاب Accessibility على الـ [[<li>]] بس وتنسى الغلاف. الـ [[listitem]] من غير [[list]] حواليه (زي [[<li>]] لوحده) عنصر في قايمة مش موجودة.

~~~text الناتج
من Chrome 157:
ul    role=list   padding-right=40px   list-style-type=disc      li: role=listitem ×3
ol    role=list   padding-right=40px   list-style-type=decimal   li: role=listitem ×3
menu  role=list   padding-right=40px   list-style-type=disc      li: role=listitem ×3
p     role=paragraph   padding=0px   جواه: "• شاي"  "• قهوة"  "• ينسون"
validator.w3.org/nu: صفر errors
~~~` },
          ]
        },
        {
          cmd: "قوايم جوه قوايم",
          title: "القايمة الفرعية بتتحط فين؟ وقايمة التنقل ومسار الصفحة",
          pre: ["css/ul و ol", { to: "css/semantic HTML", why: R`عشان [[<nav>]] و [[aria-label]] وشجرة الـ accessibility` }],
          ref: [
            { t: "MDN: <ul> (Nesting a list)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul" },
            { t: "MDN: <ol> (Nesting lists)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol" },
            { t: "WHATWG: the li element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-li-element" },
            { t: "W3C WAI: Menu Structure", url: "https://www.w3.org/WAI/tutorials/menus/structure/" },
            { t: "W3C APG: Breadcrumb Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/" },
            { t: "MDN Curriculum: Semantic HTML (2.3 Lists)", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" }
          ],
          desc: R`القايمة الفرعية بتتحط **جوه الـ [[<li>]]** اللي هي تبعه، مش بعده. وبنفس الفكرة بتتبني أهم قايمتين في أي موقع: قايمة التنقل ([[<ul>]] جوه [[<nav>]])، ومسار الصفحة أو الـ breadcrumb ([[<ol>]] جوه [[<nav>]]).

لو حطيت القايمة الفرعية في المكان الغلط، الشكل هيطلع زي ما هو والمعنى هيضيع: المتصفح مش هيعرف «شاي» تبع «مشروبات» ولا لأ.`,
          example: R`<nav aria-label="الرئيسية">
  <ul>
    <li><a href="#home">الرئيسية</a></li>
    <li>
      <a href="#menu">المنيو</a>
      <ul>
        <li><a href="#bread">مخبوزات</a></li>
        <li><a href="#sweets">حلويات</a></li>
      </ul>
    </li>
    <li><a href="#contact">تواصل</a></li>
  </ul>
</nav>`,
          flag: "script",
          lines: [
            R`[[<nav>]] بيقول إن اللي جواه روابط تنقل، و [[aria-label]] بيسمّيه عشان يتفرّق عن أي [[<nav>]] تاني في الصفحة (درس «semantic HTML»).`,
            R`الروابط مجموعة واحدة ترتيبها مش فارق في المعنى، فهي [[<ul>]].`,
            R`كل رابط في [[<li>]] لوحده. اللينك جوه الـ [[<li>]]، مش العكس.`,
            R`[[<li>]] اتفتح ومتقفلش على نفس السطر، لأن جواه حاجتين: اللينك والقايمة الفرعية.`,
            R`لينك القسم نفسه: «المنيو» بيفضل رابط يتداس عليه حتى لو تحته قايمة فرعية.`,
            R`القايمة الفرعية [[<ul>]] اتفتحت **جوه** الـ [[<li>]] بتاع «المنيو»، فالمتصفح عارف إنها تبعه.`,
            R`عنصر في القايمة الفرعية.`,
            R`عنصر تاني في القايمة الفرعية.`,
            R`نهاية القايمة الفرعية، ولسه جوه الـ [[<li>]] بتاع «المنيو».`,
            R`هنا بس الـ [[<li>]] بتاع «المنيو» بيتقفل، بعد القايمة الفرعية مش قبلها.`,
            R`عنصر عادي في القايمة الرئيسية، راجع للمستوى الأول.`,
            R`نهاية القايمة الرئيسية: فيها ٣ عناصر مباشرين، والتاني فيهم جواه قايمة.`,
            R`نهاية الـ [[<nav>]]: كل الروابط اللي فوق دي landmark واحد اسمه «الرئيسية».`
          ],
          teach: R`## الفكرة في سطرين

جوه [[<ul>]] و [[<ol>]] مباشرة مفيش غير [[<li>]] (درس «ul و ol»). يبقى القايمة الفرعية ملهاش غير مكان واحد: **جوه [[<li>]]**. والـ [[<li>]] اللي هي جواه هو «أبوها»: العنصر اللي هي بتفصّله.

القياسات من Chrome 157 (headless على Windows 11)، ورسايل الـ validator من Nu Html Checker.

---

## ١. القايمة الفرعية جوه الـ [[<li>]]

~~~live 156 قايمة من مستويين
<ul>
  <li>مخبوزات
    <ul>
      <li>عيش بلدي</li>
      <li>فينو</li>
    </ul>
  </li>
  <li>حلويات
    <ul>
      <li>بسبوسة</li>
      <li>كنافة</li>
    </ul>
  </li>
</ul>
~~~

اقرا الكود من عند «مخبوزات»:

1. [[<li>]] اتفتح وجواه كلمة «مخبوزات».
2. قبل ما يتقفل، اتفتحت [[<ul>]] جديدة فيها عنصرين.
3. القايمة اتقفلت [[</ul>]].
4. وبعدها بس الـ [[</li>]] بتاع «مخبوزات».

يعني [[</li>]] بييجي **بعد** القايمة الفرعية. دي الحتة اللي بتتنسي.

اللي المتصفح عمله لوحده:

~~~text الناتج
المستوى الأول:   list-style-type=disc     margin-top=16px  margin-bottom=16px  padding-right=40px
المستوى التاني:  list-style-type=circle   margin-top=0px   margin-bottom=0px   padding-right=40px
~~~

- العلامة اتغيّرت من نقطة مليانة لدايرة فاضية.
- القايمة الفرعية دخلت 40px كمان، ومن غير مسافة فوقها ولا تحتها.

وفي شجرة الـ accessibility:

~~~text من Chrome
list
  listitem  level=1   "مخبوزات"
    list
      listitem  level=2   "عيش بلدي"
      listitem  level=2   "فينو"
  listitem  level=1   "حلويات"
    list
      listitem  level=2   "بسبوسة"
      listitem  level=2   "كنافة"
~~~

الـ [[list]] التانية **جوه** الـ [[listitem]] بتاع «مخبوزات». ده اللي بيخلي قارئ الشاشة يعرف إن «عيش بلدي» تفصيل لـ «مخبوزات».

### لحد كام مستوى؟

~~~live 120 أربع مستويات
<ul>
  <li>المستوى الأول
    <ul>
      <li>المستوى التاني
        <ul>
          <li>المستوى التالت
            <ul>
              <li>المستوى الرابع</li>
            </ul>
          </li>
        </ul>
      </li>
    </ul>
  </li>
</ul>
~~~

~~~text الناتج
المستوى:   1      2        3        4
العلامة:   disc   circle   square   square
~~~

من التالت العلامة بتثبت على المربع. المواصفة مبتحددش حد للعمق، بس لو وصلت لرابع مستوى غالبًا المحتوى محتاج يتقسّم لصفحات أو عناوين.

---

## ٢. الغلطة الكلاسيكية: [[<ul>]] مباشرة جوه [[<ul>]]

~~~live 156 الغلط: القايمة الفرعية بعد الـ li
<ul>
  <li>مخبوزات</li>
  <ul>
    <li>عيش بلدي</li>
    <li>فينو</li>
  </ul>
  <li>حلويات</li>
  <ul>
    <li>بسبوسة</li>
    <li>كنافة</li>
  </ul>
</ul>
~~~

قارن المعاينة دي بالأولى: **نفس الشكل بالظبط**. عشان كده الغلطة دي بتعيش في مواقع كتير. الفرق في الكود: الـ [[<li>]] بتاع «مخبوزات» اتقفل، والقايمة الفرعية جت **بعده** كأنها أخته.

الـ parser مبيصلّحش ده. بيبني اللي اتكتب:

~~~text الـ DOM: الغلط
ul
  li "مخبوزات"
  ul                  (ابن مباشر للـ ul، مش جوه li)
    li "عيش بلدي"
    li "فينو"
  li "حلويات"
  ul
    li "بسبوسة"
    li "كنافة"
~~~

~~~text الـ DOM: الصح
ul
  li "مخبوزات"
    ul                (جوه الـ li)
      li "عيش بلدي"
      li "فينو"
  li "حلويات"
    ul
      li "بسبوسة"
      li "كنافة"
~~~

في الغلط، «مخبوزات» عنصر خلص، وجنبه قايمة ملهاش صاحب. والـ validator:

~~~text Nu Html Checker
error: Element “ul” not allowed as child of element “ul” in this context.
~~~

والنتيجة في شجرة الـ accessibility: الـ [[list]] الفرعية بقت ابن للـ [[list]] الكبيرة مباشرة، مش جوه [[listitem]]. والقايمة الكبيرة بقى فيها حاجات مش عناصر. ولما تيجي تنسّق بالـ CSS «القايمة اللي جوه العنصر ده»، مش هتلاقيها جواه.

**العلاج:** امسح [[</li>]] اللي بعد «مخبوزات» وحطه بعد [[</ul>]] بتاع القايمة الفرعية.

---

## ٣. [[<ol>]] جوه [[<ol>]]، وخلط النوعين

~~~live 174 خطوات جواها خطوات واختيارات
<ol>
  <li>جهّز العجينة
    <ol>
      <li>انخل الدقيق</li>
      <li>ضيف الخميرة والمية</li>
    </ol>
  </li>
  <li>سيبها تخمر ساعة</li>
  <li>اخبزها
    <ul>
      <li>في الفرن: ٢٠ دقيقة</li>
      <li>على الصاج: ٥ دقايق</li>
    </ul>
  </li>
</ol>
~~~

~~~text العلامات اللي Chrome رسمها
1
   1
   2
2
3
   ◦
   ◦
~~~

- القايمة المرقّمة الفرعية **بتبدأ من 1 تاني**. المتصفح مش بيكتب «1.1» و «1.2» لوحده. الترقيم المركّب ده بييجي من CSS counters في وحدة بعدين.
- جوه الخطوة ٣ القايمة الفرعية [[<ul>]]، لأن «في الفرن» و «على الصاج» اختيارين مش خطوتين. كل مستوى بتختار نوعه بنفس سؤال الدرس اللي فات.

---

## ٤. قايمة التنقل: [[<ul>]] جوه [[<nav>]]

روابط الموقع الرئيسية مجموعة عناصر، يعني قايمة. والعادة المتفق عليها (ودليل W3C WAI بيوصّي بيها): [[<nav>]] وجواه [[<ul>]] وكل رابط في [[<li>]].

~~~live 120 قايمة التنقل
<nav aria-label="الرئيسية">
  <ul>
    <li><a href="#home">الرئيسية</a></li>
    <li><a href="#menu" aria-current="page">المنيو</a></li>
    <li><a href="#branches">الفروع</a></li>
    <li><a href="#contact">تواصل</a></li>
  </ul>
</nav>
~~~

> في المعاينات هنا الـ [[href]] مكتوب [[#menu]] عشان اللينك ميخرجش من الصندوق. في موقعك هيبقى مسار صفحة زي [[/menu]].

[[aria-current="page"]] على لينك واحد بيقول لقارئ الشاشة «انت في الصفحة دي دلوقتي».

النقط لسه ظاهرة والروابط تحت بعض، وده طبيعي من غير CSS. في المواقع بتشوفها صف أفقي من غير نقط لأن الـ CSS شال العلامة ورصّهم جنب بعض (وحدة الـ CSS). الـ HTML بيفضل زي ما هو.

### ليه قايمة ومش روابط ورا بعض؟

~~~live 56 من غير قايمة
<nav aria-label="الرئيسية">
  <a href="#home">الرئيسية</a>
  <a href="#menu" aria-current="page">المنيو</a>
  <a href="#branches">الفروع</a>
  <a href="#contact">تواصل</a>
</nav>
~~~

~~~text شجرة الـ accessibility: بالقايمة
navigation "الرئيسية"
  list
    listitem   link "الرئيسية"
    listitem   link "المنيو"
    listitem   link "الفروع"
    listitem   link "تواصل"
~~~

~~~text من غير قايمة
navigation "الرئيسية"
  link "الرئيسية"
  link "المنيو"
  link "الفروع"
  link "تواصل"
~~~

الاتنين شغالين، ومن غير قايمة مش غلط في المواصفة. بس مع القايمة:

- قارئ الشاشة بيقول عدد الروابط قبل ما يقراها («list, 4 items»)، فالمستخدم يعرف القايمة طويلة ولا قصيرة. ده من دليل W3C WAI (Menu Structure)، والنطق نفسه مجرّبتوش هنا.
- كل رابط في صندوق لوحده، فالتنسيق والمسافات أسهل.
- لو زوّدت قايمة فرعية (زي المثال اللي في أول الدرس) ليها مكان جاهز: جوه الـ [[<li>]].

> ملاحظة لبعدين: لما تشيل النقط بـ [[list-style: none]]، Safari بيبطّل يعتبرها قايمة في شجرة الـ accessibility، والعلاج [[role="list"]] على القايمة. ده من MDN (صفحة list-style-type)، ومتجرّبش هنا. في Chrome 157 فضلت [[list]] بعد ما شلت النقط.

---

## ٥. مسار الصفحة (breadcrumb): [[<ol>]] جوه [[<nav>]]

المسار هو السطر اللي فوق في المتاجر: الرئيسية ‹ المنيو ‹ حلويات ‹ بسبوسة. بيقولك انت فين في الموقع وتطلع لفوق إزاي.

~~~live 184 مسار الصفحة
<nav aria-label="مسار الصفحة">
  <ol>
    <li><a href="#home">الرئيسية</a></li>
    <li><a href="#menu">المنيو</a></li>
    <li><a href="#sweets">حلويات</a></li>
    <li><a href="#basbousa" aria-current="page">بسبوسة بالقشطة</a></li>
  </ol>
</nav>
<h1>بسبوسة بالقشطة</h1>
~~~

- [[<ol>]] مش [[<ul>]]: الترتيب هنا هو المعنى. «الرئيسية» قبل «المنيو» لأن المنيو جواها.
- [[<nav>]] تاني في الصفحة، فلازم اسم مختلف: [[aria-label="مسار الصفحة"]].
- آخر عنصر هو الصفحة الحالية وعليه [[aria-current="page"]].

ده نفس الهيكل اللي في W3C APG (Breadcrumb Pattern): [[<nav>]] ليه اسم، وجواه [[<ol>]]، واللينك الأخير عليه [[aria-current="page"]].

الأرقام 1 و 2 و 3 و 4 ظاهرة والعناصر تحت بعض، وفي الموقع الحقيقي الـ CSS بيشيل الأرقام ويرصّهم في سطر ويحط فاصل بينهم. المعنى بيفضل في الـ HTML: قايمة مترتبة من ٤ خطوات.

---

## ٦. فهرس المحتويات: قايمة فرعية جوه مرقّمة

~~~live 138 فهرس صفحة طويلة
<nav aria-label="محتويات الصفحة">
  <ol>
    <li><a href="#intro">مقدمة</a></li>
    <li><a href="#tools">الأدوات</a>
      <ol>
        <li><a href="#oven">الفرن</a></li>
        <li><a href="#tray">الصواني</a></li>
      </ol>
    </li>
    <li><a href="#steps">الخطوات</a></li>
  </ol>
</nav>
~~~

كل لينك [[href="#tools"]] بينزل للعنوان اللي الـ [[id]] بتاعه [[tools]] (درس «a و button»). والقايمة الفرعية تحت «الأدوات» بتقول إن «الفرن» و «الصواني» أقسام جواها. شكل الفهرس هو نفسه شكل العناوين: [[<h2>]] مستوى أول، و [[<h3>]] مستوى تاني.

---

## ٧. مراجعة: أنهي قايمة لأنهي حاجة؟

| الحاجة | الهيكل |
|---|---|
| قايمة التنقل الرئيسية | [[<nav>]] › [[<ul>]] › [[<li>]] › [[<a>]] |
| قايمة منسدلة تحت رابط | [[<ul>]] جوه الـ [[<li>]] بتاع الرابط |
| مسار الصفحة | [[<nav>]] › [[<ol>]] › [[<li>]] › [[<a>]] |
| فهرس محتويات | [[<nav>]] › [[<ol>]] وجواها [[<ol>]] للأقسام الفرعية |
| روابط الفوتر | [[<nav>]] باسم تاني › [[<ul>]] |
| أقسام وتحتها أصناف | [[<ul>]] وجوه كل [[<li>]] قايمة |

---

## الخلاصة

- القايمة الفرعية جوه الـ [[<li>]]، و [[</li>]] بيتقفل بعدها.
- [[<ul>]] مباشرة جوه [[<ul>]] شكلها زي الصح، والـ validator بيرفضها، والعلاقة بين العنصر وتفاصيله بتضيع.
- كل مستوى بيختار نوعه لوحده، والمرقّمة الفرعية بتبدأ من 1.
- قايمة التنقل [[<ul>]] جوه [[<nav>]]، ومسار الصفحة [[<ol>]] جوه [[<nav>]]، وكل [[<nav>]] ليه [[aria-label]].
- الشكل الأفقي ومن غير نقط شغل CSS. الـ HTML قايمة في الحالتين.`,
          try: R`اعمل ملف [[bag.html]] فيه قايمة «شنطة السفر»: تلات عناصر (هدوم، أوراق، شاحن الموبايل)، وتحت «هدوم» قايمة فرعية من عنصرين، وتحت «أوراق» قايمة فرعية من عنصرين. افتحه وشوف شكل العلامة في كل مستوى. وبعدين انقل [[</li>]] بتاع «هدوم» وحطه قبل القايمة الفرعية، وافتح الصفحة تاني: الشكل اتغيّر؟ وافتح DevTools › Elements وشوف القايمة الفرعية بقت ابن مين.`,
          sol: R`~~~live 238 bag.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شنطة السفر</title>
</head>
<body>
<h1>شنطة السفر</h1>
<ul>
  <li>هدوم
    <ul>
      <li>٣ قمصان</li>
      <li>بنطلونين</li>
    </ul>
  </li>
  <li>أوراق
    <ul>
      <li>البطاقة</li>
      <li>التذكرة</li>
    </ul>
  </li>
  <li>شاحن الموبايل</li>
</ul>
</body>
</html>
~~~

المستوى الأول نقطة مليانة، والتاني دايرة فاضية وداخل 40px كمان.

لما تنقل [[</li>]] لقبل القايمة الفرعية: **الشكل مبيتغيّرش**. بس في تاب Elements القايمة الفرعية بتاعة «هدوم» بقت ابن مباشر للـ [[<ul>]] الكبيرة، وجنب الـ [[<li>]] مش جواه. والـ [[</li>]] اللي فضل بعد القايمة ملوش فتحة، فالمتصفح بيتجاهله، والـ validator بيطلّع عليه error تاني.

~~~text الناتج
الصح:   ul=3  li=7   العلامات: • ◦ ◦ • ◦ ◦ •
        validator: صفر errors
بعد نقل </li>:  نفس العلامات ونفس الشكل
        validator: error: Element “ul” not allowed as child of element “ul” in this context.
                   error: No “li” element in scope but a “li” end tag seen.
        أبناء الـ ul الكبيرة المباشرين: LI , UL , LI , LI
~~~

يعني عينك مش هتمسك الغلطة دي. اللي بيمسكها الـ validator، أو إنك تبص على الشجرة في DevTools.`,
          deep: {
            why: R`المحتوى الحقيقي شجري: قسم وتحته أصناف، رابط وتحته روابط، فصل وتحته أجزاء. لو كل ده اتكتب قايمة واحدة مسطحة، القارئ هيضطر يخمّن مين تبع مين من الكلام نفسه. القايمة جوه [[<li>]] بتقول العلاقة دي للمتصفح صريحة.

وقايمة التنقل ومسار الصفحة أكتر قوايم بتتكتب في أي موقع، وكل framework ومكتبة مكونات بتطلّعهم بنفس الهيكل ده.`,
            how: R`الـ parser بيمشي على الـ tags بالترتيب. لما يشوف [[<ul>]] وهو لسه جوه [[<li>]] مفتوح، بيحط القايمة ابن للـ [[<li>]]. ولو الـ [[<li>]] اتقفل قبلها، بيحطها ابن للقايمة الكبيرة زي ما هي، من غير تصليح.

الشكل واحد في الحالتين لأن الـ CSS الافتراضي بتاع المتصفح بيتكلم عن «قايمة جوه قايمة» بأي عمق: أي [[<ul>]] جوه [[<ul>]] بتاخد [[circle]] و margin صفر، سواء بينهم [[<li>]] ولا لأ.

وفي شجرة الـ accessibility Chrome بيدّي كل [[listitem]] رقم مستوى (level) حسب عدد القوايم اللي حواليه.`,
            when: R`قايمة فرعية: لما عنصر ليه تفاصيل من نفس نوع القايمة (أصناف تحت قسم، خطوات صغيرة تحت خطوة). قايمة تنقل: روابط الموقع الرئيسية وروابط الفوتر. مسار الصفحة: أي موقع فيه أكتر من مستويين (متجر، وثائق، مدونة بأقسام). ولو التفاصيل فقرة شرح مش عناصر، حطها [[<p>]] جوه الـ [[<li>]] مش قايمة.`,
            mistakes: R`تقفل [[</li>]] قبل القايمة الفرعية. تكتب العناصر الفرعية [[<li>]] عادية وتزقّها بمسافات في الكود وتفتكر إنها بقت فرعية (المسافات في الكود ملهاش أي أثر). تعمل قايمة فرعية عشان تدخّل الكلام لجوه بس. تستخدم [[<ul>]] لمسار الصفحة مع إن الترتيب هو المعنى. تحط اتنين [[<nav>]] من غير [[aria-label]] فيطلعوا بنفس الاسم. تحط [[aria-current="page"]] على أكتر من لينك في نفس القايمة.`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في الكود اللي في أول الحل قايمة فيها «فطار» و «غدا» وتحت كل واحد أصناف. من غير ما تشغّله: الـ [[<ul>]] الكبيرة ليها كام ابن مباشر؟ ومين فيهم مش [[<li>]]؟ وهل قايمة «فول وطعمية» جوه العنصر «فطار»؟`, done: R`إجابتك: ٣ أبناء مباشرين (li «فطار»، و ul، و li «غدا»)، والقايمة بتاعة الفول والطعمية **مش** جوه «فطار»، وقايمة الكشري جوه «غدا». واتأكدت من تاب Elements.`, sol: R`~~~live 138 الكود
<ul>
  <li>فطار</li>
  <ul>
    <li>فول</li>
    <li>طعمية</li>
  </ul>
  <li>غدا
    <ul>
      <li>كشري</li>
    </ul>
  </li>
</ul>
~~~

~~~text الـ DOM اللي Chrome بناه
ul
  li "فطار"
  ul                (ابن مباشر: غلط)
    li "فول"
    li "طعمية"
  li "غدا"
    ul              (جوه الـ li: صح)
      li "كشري"
~~~

**ليه:** الـ [[<li>]] بتاع «فطار» اتقفل على نفس السطر، فالقايمة اللي بعده بقت أخته. الـ [[<li>]] بتاع «غدا» فضل مفتوح لحد بعد القايمة الفرعية.

في المعاينة الاتنين شكلهم واحد: دايرة فاضية وداخلين 40px. الفرق مش بيبان غير في الشجرة.

**الغلطة الشائعة:** تعدّ الـ [[<li>]] بس وتقول «أبناء القايمة اتنين». الأبناء المباشرين تلاتة، وواحد منهم مش مسموح.

~~~text الناتج
أبناء الـ ul الكبيرة المباشرين: LI , UL , LI
العلامات:  • ◦ ◦ • ◦
Nu Html Checker: error: Element “ul” not allowed as child of element “ul” in this context.
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** قايمة «أقسام المكتبة» فيها غلطتين: تحت «روايات» القايمة الفرعية محطوطة بعد الـ [[<li>]] مش جواه، وتحت «أطفال» الأصناف مكتوبة [[<li>]] عادية ومزقوقة بمسافات في الكود بس. الكود في أول الحل. صلّحها بحيث كل قسم أصنافه جواه.`, done: R`الـ validator صفر errors، وفي تاب Elements كل قايمة فرعية جوه الـ [[<li>]] بتاع قسمها، و «قصص مصورة» و «تلوين» علامتهم دايرة فاضية زي «عربي» و «مترجم».`, work: { h: 225, solAt: 1, start: R`<h2>أقسام المكتبة</h2>
<ul>
  <li>روايات</li>
  <ul>
    <li>عربي</li>
    <li>مترجم</li>
  </ul>
  <li>أطفال</li>
    <li>قصص مصورة</li>
    <li>تلوين</li>
  <li>علوم</li>
</ul>`, checks: [
              { say: R`القايمة الرئيسية فيها ٣ أقسام بس: روايات وأطفال وعلوم`, q: "body > ul > li", n: 3 },
              { say: R`أصناف «روايات» جوه الـ [[<li>]] بتاعها`, q: "li > ul", has: "مترجم", n: 1 },
              { say: R`أصناف «أطفال» جوه الـ [[<li>]] بتاعها`, q: "li > ul", has: "قصص مصورة", n: 1 },
              { say: R`مفيش [[<ul>]] واقفة على [[<ul>]] مباشرة`, q: "ul > ul", n: 0 },
            ] }, sol: R`قبل:

~~~live 225 قبل
<h2>أقسام المكتبة</h2>
<ul>
  <li>روايات</li>
  <ul>
    <li>عربي</li>
    <li>مترجم</li>
  </ul>
  <li>أطفال</li>
    <li>قصص مصورة</li>
    <li>تلوين</li>
  <li>علوم</li>
</ul>
~~~

في المعاينة «عربي» و «مترجم» شكلهم فرعيين، بس «قصص مصورة» و «تلوين» طالعين في المستوى الأول بنقطة مليانة، مع إنهم مزقوقين في الكود. **المسافات اللي في أول السطر في الكود ملهاش أي أثر**: المتصفح بيشوف الـ tags بس.

بعد:

~~~live 225 بعد
<h2>أقسام المكتبة</h2>
<ul>
  <li>روايات
    <ul>
      <li>عربي</li>
      <li>مترجم</li>
    </ul>
  </li>
  <li>أطفال
    <ul>
      <li>قصص مصورة</li>
      <li>تلوين</li>
    </ul>
  </li>
  <li>علوم</li>
</ul>
~~~

**التصليحين:**

- «روايات»: [[</li>]] اتنقل من آخر السطر لبعد [[</ul>]] بتاع قايمته.
- «أطفال»: اتعمل [[<ul>]] جديدة جوه الـ [[<li>]] بتاعه، واتحط فيها العنصرين.

**الغلطة الشائعة:** تصلّح الأولى بس عشان الـ validator يسكت. التانية مش error خالص (خمس [[<li>]] ورا بعض كود سليم)، بس المعنى غلط: «تلوين» بقى قسم من أقسام المكتبة.

~~~text الناتج
قبل:  ul=2  li=7   العلامات: • ◦ ◦ • • • •
      شجرة الـ accessibility: list › listitem «روايات» ، list (عربي، مترجم) ، listitem «أطفال» ، listitem «قصص مصورة» ، listitem «تلوين» ، listitem «علوم»
      Nu Html Checker: error: Element “ul” not allowed as child of element “ul” in this context.
بعد:  ul=3  li=7   العلامات: • ◦ ◦ • ◦ ◦ •
      Nu Html Checker: صفر errors
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** رأس صفحة كتاب «بيت القمر» في موقع «مكتبة الحروف» (اسم متخيل): [[<header>]] فيه اسم الموقع وقايمة تنقل من ٤ روابط (الرئيسية، الكتب، العروض، تواصل) والصفحة الحالية تحت «الكتب». وجوه [[<main>]] مسار الصفحة: الرئيسية ‹ الكتب ‹ روايات ‹ بيت القمر، وبعده [[<h1>]].`, done: R`تاب Accessibility فيه اتنين [[navigation]] بأسماء مختلفة: «الرئيسية» وجواه [[list]] من ٤، و «مسار الصفحة» وجواه [[list]] من ٤ مرقّمين. وفيه لينك واحد في كل قايمة عليه [[aria-current="page"]]، والـ validator صفر errors.`, work: { h: 332, start: R`<header>
  مكتبة الحروف
  الرئيسية، الكتب، العروض، تواصل
</header>
<main>
  مسار الصفحة: الرئيسية ‹ الكتب ‹ روايات ‹ بيت القمر
  <h1>بيت القمر</h1>
</main>`, checks: [
              { say: R`جوه [[<header>]] قايمة تنقل [[<nav>]] فيها ٤ روابط في [[<ul>]]`, q: "header nav ul > li a", n: 4 },
              { say: R`جوه [[<main>]] مسار الصفحة [[<nav>]] فيه ٤ روابط في [[<ol>]]`, q: "main nav ol > li a", n: 4 },
              { say: R`الـ [[<nav>]] الاتنين ليهم [[aria-label]] مختلف`, q: "nav[aria-label]", n: 2 },
              { say: R`الصفحة الحالية عليها [[aria-current="page"]] في كل قايمة`, q: 'nav a[aria-current="page"]', n: 2 },
            ] }, sol: R`~~~live 332 صفحة الكتاب
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بيت القمر | مكتبة الحروف</title>
</head>
<body>
<header>
  <a href="#home">مكتبة الحروف</a>
  <nav aria-label="الرئيسية">
    <ul>
      <li><a href="#home">الرئيسية</a></li>
      <li><a href="#books" aria-current="page">الكتب</a></li>
      <li><a href="#offers">العروض</a></li>
      <li><a href="#contact">تواصل</a></li>
    </ul>
  </nav>
</header>
<main>
  <nav aria-label="مسار الصفحة">
    <ol>
      <li><a href="#home">الرئيسية</a></li>
      <li><a href="#books">الكتب</a></li>
      <li><a href="#novels">روايات</a></li>
      <li><a href="#moon-house" aria-current="page">بيت القمر</a></li>
    </ol>
  </nav>
  <h1 id="moon-house">بيت القمر</h1>
  <p>رواية من ٣٢٠ صفحة عن بيت قديم على البحر.</p>
</main>
</body>
</html>
~~~

**ليه كده:**

- قايمة التنقل [[<ul>]]: ترتيب «العروض» و «تواصل» مش فارق في المعنى. المسار [[<ol>]]: كل مستوى جوه اللي قبله.
- الاتنين [[<nav>]]، وكل واحد ليه [[aria-label]] مختلف. من غيره قارئ الشاشة يعرض اتنين «navigation» ومحدش يعرف يفرّق.
- المسار جوه [[<main>]] لأنه بيوصف مكان المحتوى ده، وقايمة التنقل في الـ [[<header>]] لأنها بتاعة الموقع كله.
- في قايمة التنقل [[aria-current="page"]] على «الكتب» (القسم اللي انت فيه)، وفي المسار على «بيت القمر» (الصفحة نفسها).
- الـ [[href]] هنا [[#...]] عشان المعاينة. في الموقع: [[/books]] و [[/books/novels]] وهكذا.

**الغلطة الشائعة:** تكتب الفاصل «‹» أو «/» بإيدك بين الروابط جوه الـ [[<li>]]. قارئ الشاشة هيقراه مع كل عنصر. الفاصل زينة وبيتحط بالـ CSS.

~~~text الناتج
شجرة الـ accessibility من Chrome:
banner
  link "مكتبة الحروف"
  navigation "الرئيسية"
    list   4 listitem: الرئيسية ، الكتب ، العروض ، تواصل
main
  navigation "مسار الصفحة"
    list   4 listitem: الرئيسية ، الكتب ، روايات ، بيت القمر
  heading "بيت القمر" level=1

ul=1  ol=1  li=8  nav=2   العلامات: • • • •   1 2 3 4
عدد aria-current="page": 2 (واحد في كل nav)
Nu Html Checker: صفر errors
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** دي خطة كورس مكتوبة نص، والمسافات هي اللي بتبيّن المستويات. حوّلها لقوايم HTML:
الأسبوع الأول: HTML (العناصر والـ attributes، القوايم والاقتباسات، الفورم).
الأسبوع التاني: CSS (الألوان والخطوط، الـ box model).
الأسبوع التالت: مشروع (صفحة شخصية: الهيكل، ثم التنسيق).
الأسابيع لازم بالترتيب. المواضيع جوه الأسبوع ترتيبها مش فارق.`, done: R`القايمة الخارجية [[<ol>]] من ٣ أسابيع مرقّمين، وجوه كل أسبوع [[<ul>]]، وتحت «صفحة شخصية» مستوى تالت. والعلامات في المعاينة: رقم، ثم دايرة فاضية، ثم مربع.`, work: { h: 300, start: R`<h2>خطة كورس الويب</h2>
الأسبوع الأول: HTML
  العناصر والـ attributes
  القوايم والاقتباسات
  الفورم
الأسبوع التاني: CSS
  الألوان والخطوط
  الـ box model
الأسبوع التالت: مشروع
  صفحة شخصية
    الهيكل
    التنسيق`, checks: [
              { say: R`الأسابيع التلاتة قايمة [[<ol>]] مرقّمة`, q: "body > ol > li", n: 3 },
              { say: R`جوه كل أسبوع قايمة [[<ul>]] لمواضيعه`, q: "ol > li > ul", n: 3 },
              { say: R`تحت «صفحة شخصية» مستوى تالت: الهيكل والتنسيق`, q: "ul ul > li", n: 2 },
              { say: R`المواضيع مش مرقّمة: مفيش [[<ol>]] جوه [[<ol>]]`, q: "ol ol", n: 0 },
            ] }, sol: R`~~~live 297 خطة الكورس
<h2>خطة كورس الويب</h2>
<ol>
  <li>الأسبوع الأول: HTML
    <ul>
      <li>العناصر والـ attributes</li>
      <li>القوايم والاقتباسات</li>
      <li>الفورم</li>
    </ul>
  </li>
  <li>الأسبوع التاني: CSS
    <ul>
      <li>الألوان والخطوط</li>
      <li>الـ box model</li>
    </ul>
  </li>
  <li>الأسبوع التالت: مشروع
    <ul>
      <li>صفحة شخصية
        <ul>
          <li>الهيكل</li>
          <li>التنسيق</li>
        </ul>
      </li>
    </ul>
  </li>
</ol>
~~~

**القرارات:**

- الأسابيع [[<ol>]]: التاني مبني على الأول.
- المواضيع [[<ul>]]: التمرين قال ترتيبها مش فارق.
- «الهيكل» و «التنسيق» تحت «صفحة شخصية»: التمرين قال «ثم»، يعني مترتبين. فالأدق إن المستوى التالت يبقى [[<ol>]]. الحل هنا سابه [[<ul>]] عشان تشوف شكل المربع، فجرّب تغيّره لـ [[<ol>]] وشوف الفرق.
- كل قايمة فرعية جوه الـ [[<li>]] بتاع صاحبها، وكل [[</li>]] بعد القايمة.

**الغلطة الشائعة:** تعمل كل أسبوع [[<h3>]] وتحته قايمة منفصلة. ده حل سليم كمان لو كل أسبوع قسم كبير في الصفحة. بس لو المطلوب «خطة» تتقري كحاجة واحدة وتتعد («٣ أسابيع»)، القايمة الواحدة أصدق.

~~~text الناتج
ol=1  ul=4  li=11
العلامات بالترتيب:  1 ◦ ◦ ◦   2 ◦ ◦   3 ◦ ■ ■
المستويات في شجرة الـ accessibility: level=1 للأسابيع، level=2 للمواضيع، level=3 للهيكل والتنسيق
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** صفحة «دليل تشغيل الفرن» فيها ٣ أقسام [[<h2>]] (قبل التشغيل، التشغيل، التنضيف)، والأول والتاني تحت كل واحد قسمين [[<h3>]]. وفي أول الصفحة فهرس محتويات: قايمة مرقّمة من مستويين، كل عنصر فيها لينك بينزل لعنوانه.`, done: R`الفهرس فيه ٧ لينكات، وكل [[href]] ليه [[id]] مطابق في الصفحة (مفيش لينك بيودّي لحتة مش موجودة)، والضغط على «التايمر» بينزل لعنوانه والـ URL بيبقى آخره [[#timer]]، وشكل الفهرس مطابق لترتيب العناوين.`, work: { h: 480, start: R`دليل تشغيل الفرن
قبل التشغيل
المكان
سيب ١٠ سم فاضيين حوالين الفرن من كل ناحية.
الكهربا
وصّله في فيشة لوحده من غير مشترك.
التشغيل
التسخين
سخّنه ١٠ دقايق قبل ما تحط الأكل.
التايمر
لف المفتاح للوقت اللي عايزه، وهيرن لما يخلص.
التنضيف
افصل الكهربا واستنى لما يبرد.`, checks: [
              { say: R`تلات أقسام [[<h2>]]`, q: "h2", n: 3 },
              { say: R`تحت الأول والتاني قسمين [[<h3>]] كل واحد: ٤`, q: "h3", n: 4 },
              { say: R`الفهرس مستويين: [[<ol>]] جوه [[<ol>]] لقسمين`, q: "ol ol", n: 2 },
              { say: R`الفهرس فيه ٧ لينكات [[href="#..."]]`, q: 'ol a[href^="#"]', n: 7 },
              { say: R`كل عنوان ليه [[id]] عشان اللينك ينزل له`, q: "h2[id], h3[id]", n: 7 },
            ] }, sol: R`~~~live 480 دليل تشغيل الفرن
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دليل تشغيل الفرن</title>
</head>
<body>
<main>
  <h1>دليل تشغيل الفرن</h1>
  <nav aria-label="محتويات الصفحة">
    <ol>
      <li><a href="#before">قبل التشغيل</a>
        <ol>
          <li><a href="#place">المكان</a></li>
          <li><a href="#power">الكهربا</a></li>
        </ol>
      </li>
      <li><a href="#use">التشغيل</a>
        <ol>
          <li><a href="#heat">التسخين</a></li>
          <li><a href="#timer">التايمر</a></li>
        </ol>
      </li>
      <li><a href="#clean">التنضيف</a></li>
    </ol>
  </nav>
  <h2 id="before">قبل التشغيل</h2>
  <h3 id="place">المكان</h3>
  <p>سيب ١٠ سم فاضيين حوالين الفرن من كل ناحية.</p>
  <h3 id="power">الكهربا</h3>
  <p>وصّله في فيشة لوحده من غير مشترك.</p>
  <h2 id="use">التشغيل</h2>
  <h3 id="heat">التسخين</h3>
  <p>سخّنه ١٠ دقايق قبل ما تحط الأكل.</p>
  <h3 id="timer">التايمر</h3>
  <p>لف المفتاح للوقت اللي عايزه، وهيرن لما يخلص.</p>
  <h2 id="clean">التنضيف</h2>
  <p>افصل الكهربا واستنى لما يبرد.</p>
</main>
</body>
</html>
~~~

**إزاي اتبنى:**

1. اكتب العناوين الأول وادّي كل واحد [[id]] قصير بالإنجليزي ومن غير مسافات.
2. الفهرس صورة من العناوين: كل [[<h2>]] عنصر في القايمة الخارجية، وكل [[<h3>]] تحته عنصر في قايمة جوه الـ [[<li>]] بتاعه.
3. كل عنصر لينك [[href="#id"]].
4. الفهرس جوه [[<nav aria-label="محتويات الصفحة">]] لأنه روابط تنقل جوه الصفحة.

**ليه [[<ol>]]:** الأقسام مترتبة، والدليل بيتقري من أوله. والقايمة الفرعية بتبدأ من 1 تاني، فالفهرس طالع 1 (1، 2)، 2 (1، 2)، 3.

**الغلطة الشائعة:** تغيّر عنوان أو الـ [[id]] بتاعه وتنسى اللينك في الفهرس. اللينك اللي الـ [[id]] بتاعه مش موجود مبيعملش حاجة لما تدوس عليه، ومفيش error بيظهر.

~~~text الناتج
ol=3  li=7  a=7  h2=3  h3=4
العلامات:  1 (1 2)   2 (1 2)   3
كل href ليه id موجود: true   (#before #place #power #use #heat #timer #clean)
بعد الضغط على «التايمر»: الـ URL آخره #timer
Nu Html Checker: صفر errors
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك كتب روابط الفوتر كده: [[<div><a>عن المخبز</a> | <a>وظايف</a> | <a>الخصوصية</a></div>]]. اكتب له في ٣ سطور ليه تتكتب [[<nav>]] جواه [[<ul>]]، واكتب النسخة الصح.`, done: R`التلات سطور فيهم: المعنى (روابط تنقل، ومجموعة)، واللي قارئ الشاشة بياخده (landmark باسم، وعدد العناصر)، والفاصل «|» اللي بيتقري. والنسخة الصح فيها [[nav]] باسم و [[ul]] وتلات [[li]].`, sol: R`إجابة نموذجية:

1. دي روابط تنقل، فمكانها [[<nav>]] باسم ([[aria-label="روابط الفوتر"]]) عشان قارئ الشاشة يلاقيها في قايمة الـ landmarks ويفرّقها عن قايمة التنقل اللي فوق.
2. وهي مجموعة عناصر، فتتكتب [[<ul>]]: قارئ الشاشة يقول عددها، وكل رابط ياخد صندوق لوحده يتنسّق.
3. الـ «|» المكتوبة بالإيد بتتقري «خط رأسي» بين كل رابطين. الفاصل زينة، ومكانه الـ CSS.

~~~live 102 النسخة الصح
<nav aria-label="روابط الفوتر">
  <ul>
    <li><a href="#about">عن المخبز</a></li>
    <li><a href="#jobs">وظايف</a></li>
    <li><a href="#privacy">الخصوصية</a></li>
  </ul>
</nav>
~~~

**الغلطة الشائعة:** تسيب الـ [[<a>]] من غير [[href]] «مؤقتًا». لينك من غير [[href]] مش لينك: مبيتوصلوش بـ Tab ومبيتقريش link (درس «a و button»).

~~~text الناتج
شجرة الـ accessibility:
navigation "روابط الفوتر"
  list
    listitem   link "عن المخبز"
    listitem   link "وظايف"
    listitem   link "الخصوصية"
nav=1  ul=1  li=3  a=3
~~~` },
          ]
        },
        {
          cmd: "dl و dt و dd",
          title: "قايمة اسم وقيمة: المواصفات والأسئلة والقاموس",
          pre: ["css/ul و ol"],
          ref: [
            { t: "MDN: <dl>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl" },
            { t: "MDN: <dt>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dt" },
            { t: "MDN: <dd>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dd" },
            { t: "WHATWG: the dl element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dl-element" },
            { t: "WHATWG: the dt element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dt-element" },
            { t: "WHATWG: the dd element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-dd-element" },
            { t: "MDN Curriculum: Semantic HTML (2.3 Lists)", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" }
          ],
          desc: R`[[<dl>]] هي النوع التالت من القوايم: قايمة **أسماء وقيمها**. كل اسم في [[<dt>]] وكل قيمة ليه في [[<dd>]]. بتستخدمها لمواصفات منتج (السعر: ٤٥٠ جنيه)، وأسئلة وإجاباتها، ومصطلحات وتعريفها، وبيانات مقال (الكاتب، التاريخ).

هي أقل التلاتة استخدامًا، وأكتر مكان بتشوفها فيه الوثائق والقواميس والصفحات الأكاديمية. بس لما المحتوى يبقى اسم وقيمة، هي العنصر الصح، مش فقرات فيها كلمة تقيلة ونقطتين.`,
          example: R`<h2>مواصفات الكشّاف</h2>
<dl>
  <dt>السعر</dt>
  <dd>٤٥٠ جنيه</dd>
  <dt>الألوان</dt>
  <dd>أسود</dd>
  <dd>أصفر</dd>
  <dt>الضمان</dt>
  <dd>سنة</dd>
</dl>`,
          flag: "script",
          lines: [
            R`عنوان القايمة. زي [[<ul>]] و [[<ol>]]، الـ [[<dl>]] ملهاش اسم، فالعنوان اللي قبلها هو اللي بيعرّفها.`,
            R`[[<dl>]] من description list: الغلاف. جواه مباشرة [[<dt>]] و [[<dd>]] بس (أو [[<div>]] حوالين كل مجموعة، في الشرح).`,
            R`[[<dt>]] من description term: الاسم، يعني «إيه المعلومة دي؟».`,
            R`[[<dd>]] من description details: القيمة بتاعة الاسم اللي قبله. المتصفح بيدخّله 40px لجوه.`,
            R`اسم تاني: من هنا بتبدأ مجموعة جديدة.`,
            R`أول قيمة للألوان: كل لون في [[<dd>]] لوحده.`,
            R`قيمة تانية لنفس الاسم: [[<dd>]] ورا [[<dd>]] يعني الاسم ليه أكتر من قيمة.`,
            R`اسم تالت: [[<dt>]] جه بعد [[<dd>]] فبدأ مجموعة جديدة.`,
            R`قيمة الضمان، وهي آخر مجموعة في القايمة.`,
            R`نهاية القايمة. [[</dl>]] لازم تتكتب.`
          ],
          teach: R`## الفكرة في سطرين

[[<ul>]] و [[<ol>]] كل عنصر فيهم حتة واحدة. في [[<dl>]] كل عنصر **حتتين**: اسم ([[<dt>]]) وقيمة ([[<dd>]]). والمواصفة (WHATWG) بتسمّيها «name-value groups»: مجموعات اسم وقيمة.

القياسات من Chrome 157 (headless على Windows 11)، ورسايل الـ validator من Nu Html Checker.

---

## ١. [[<dl>]] و [[<dt>]] و [[<dd>]]

~~~live 120 اسم وتحته قيمته
<dl>
  <dt>السعر</dt>
  <dd>٤٥٠ جنيه</dd>
  <dt>الضمان</dt>
  <dd>سنة</dd>
</dl>
~~~

- [[<dt>]]: الاسم («السعر»). من description term.
- [[<dd>]]: القيمة («٤٥٠ جنيه»). من description details. بييجي **بعد** الـ [[<dt>]] بتاعه.
- [[<dl>]]: الغلاف اللي بيلمّهم. من description list.

الشكل الافتراضي:

~~~text الناتج
dl:  display=block  margin-top=16px  margin-bottom=16px  padding=0px
dt:  display=block  margin=0px   font-weight=400 (عادي، مش تقيل)
dd:  display=block  margin-right=40px  (margin-inline-start)   font-weight=400
~~~

| اللي شفته | جاي منين |
|---|---|
| القيمة داخلة لجوه عن الاسم | [[<dd>]] ليه [[margin]] قدره 40px في بداية السطر |
| مفيش نقط ولا أرقام | [[<dt>]] و [[<dd>]] نوع عرضهم [[block]] عادي، مش [[list-item]] |
| الاسم **مش** تقيل | Chrome مبيدّيش [[<dt>]] أي تنسيق. ناس كتير فاكرة إنه bold افتراضيًا، وهو لأ |

يعني الفرق بين الاسم والقيمة في الشكل الافتراضي هو الـ 40px بس. التقيل والألوان والصف الأفقي بييجوا من الـ CSS.

---

## ٢. أكتر من قيمة، وأكتر من اسم

~~~live 156 قيمتين لاسم، واسمين لقيمة
<dl>
  <dt>الألوان</dt>
  <dd>أسود</dd>
  <dd>أصفر</dd>
  <dt>الموبايل</dt>
  <dt>واتساب</dt>
  <dd dir="ltr">0100 000 0000</dd>
</dl>
~~~

- «الألوان» ليها [[<dd>]] اتنين: الاسم ليه **قيمتين**.
- «الموبايل» و «واتساب» اتنين [[<dt>]] ورا بعض وبعدهم [[<dd>]] واحد: **اسمين لنفس القيمة**.

المتصفح بيقسّم المجموعات بقاعدة بسيطة من المواصفة: المجموعة بتبدأ بـ [[<dt>]] واحد أو أكتر، وبعدهم [[<dd>]] واحد أو أكتر. وأول [[<dt>]] ييجي **بعد** [[<dd>]] بيبدأ مجموعة جديدة.

~~~text المجموعات في المثال
المجموعة 1:   الأسماء: الألوان            القيم: أسود ، أصفر
المجموعة 2:   الأسماء: الموبايل ، واتساب   القيم: 0100 000 0000
~~~

> لو القيمة فقرتين (شرح طويل)، الفقرتين بيتحطوا في [[<dd>]] **واحد**. اتنين [[<dd>]] معناهم قيمتين مختلفتين، مش قيمة واحدة مقسومة.

---

## ٣. المتصفح فاهم إيه؟

~~~text شجرة الـ accessibility من Chrome للمثال اللي فات
DescriptionList
  term        "الألوان"
  definition  "أسود"
  definition  "أصفر"
  term        "الموبايل"
  term        "واتساب"
  definition  "0100 000 0000"
~~~

Chrome ادّى كل [[<dt>]] role اسمه [[term]]، وكل [[<dd>]] role اسمه [[definition]]، والغلاف نوع داخلي اسمه DescriptionList.

قارن بالطريقة اللي ناس كتير بتكتب بيها المواصفات:

~~~live 100 المزيفة: فقرات وكلمة تقيلة
<p><b>السعر:</b> ٤٥٠ جنيه</p>
<p><b>الضمان:</b> سنة</p>
~~~

دي في الشجرة فقرتين وبس. مفيش حاجة بتقول إن «السعر» اسم و «٤٥٠ جنيه» قيمته: العلاقة في دماغ القارئ بس.

**قارئ الشاشة:** MDN بيقول إن كل قارئ شاشة بيعرض [[<dl>]] بطريقته (العدد، وسياق المصطلح والتعريف، وطريقة التنقل)، وإن الاختلاف ده مش bug. فمتعتمدش على نطق معيّن. ده من وثائق MDN ومتجرّبش هنا.

---

## ٤. بتتستخدم فين؟

المواصفة بتقول المجموعات ممكن تبقى: مصطلحات وتعريفها، أو مواضيع وقيمها (metadata)، أو أسئلة وإجابات، أو أي بيانات اسم وقيمة.

### مواصفات منتج

ده المثال اللي في أول الدرس: السعر، والألوان، والضمان.

### أسئلة وإجابات

~~~live 221 أسئلة شائعة
<h2>أسئلة بتتكرر</h2>
<dl>
  <dt>بتوصّلوا لحد فين؟</dt>
  <dd>جوه المدينة كلها، والتوصيل في نفس اليوم.</dd>
  <dt>ينفع أرجّع الطلب؟</dt>
  <dd>
    <p>أيوه، خلال ٢٤ ساعة.</p>
    <p>المخبوزات الطازة مبتترجعش.</p>
  </dd>
</dl>
~~~

السؤال [[<dt>]] والإجابة [[<dd>]]. والإجابة التانية فقرتين جوه [[<dd>]] واحد.

### بيانات مقال (metadata)

~~~live 268 مين كتب وإمتى
<article>
  <h2>إزاي تخزّن العيش من غير ما ينشف</h2>
  <dl>
    <dt>الكاتبة</dt>
    <dd>هدى منصور</dd>
    <dt>اتنشر</dt>
    <dd>٣ مارس ٢٠٢٦</dd>
    <dt>وقت القراية</dt>
    <dd>٤ دقايق</dd>
  </dl>
  <p>العيش بينشف لما الهوا يسحب منه المية...</p>
</article>
~~~

### قاموس مصطلحات

~~~live 171 قاموس
<h2>قاموس الخبّاز</h2>
<dl>
  <dt><dfn>التخمير</dfn></dt>
  <dd>إن العجينة تتساب لحد ما الخميرة تنفخها.</dd>
  <dt><dfn>اللت</dfn></dt>
  <dd>عجن العجينة باليد عشان تبقى مطاطة.</dd>
</dl>
~~~

[[<dfn>]] بيقول «دي الكلمة اللي بتتعرّف هنا» (اتشرح في وحدة «معنى الكلام جوه الفقرة»)، والمتصفح بيميّلها. المواصفة بتنبّه إن [[<dt>]] لوحده مبيقولش إن اللي جواه مصطلح بيتعرّف، وعشان كده القواميس بتزوّد [[<dfn>]].

---

## ٥. [[<div>]] حوالين كل مجموعة

لو عايز تمسك كل مجموعة (الاسم وقيمه) كوحدة واحدة عشان تحط حواليها إطار أو ترصّ الاسم والقيمة في صف، المواصفة بتسمح بـ [[<div>]] حوالين كل مجموعة جوه الـ [[<dl>]]:

~~~live 182 كل مجموعة في div
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مواصفات الكشّاف</title>
<style>
  dl > div { border: 1px solid #999; padding: 8px; margin-bottom: 8px; }
</style>
</head>
<body>
<dl>
  <div>
    <dt>السعر</dt>
    <dd>٤٥٠ جنيه</dd>
  </div>
  <div>
    <dt>الألوان</dt>
    <dd>أسود</dd>
    <dd>أصفر</dd>
  </div>
</dl>
</body>
</html>
~~~

سطر الـ CSS اللي في [[<style>]] بيقول: كل [[<div>]] ابن مباشر للـ [[<dl>]] ياخد إطار ومسافة. اتكتب هنا عشان تشوف فايدة الـ [[<div>]]، والـ CSS نفسه في وحدته.

- الـ [[<div>]] مبيغيّرش المعنى. شجرة الـ accessibility طلعت زي ما هي: [[term]] و [[definition]] جوه DescriptionList.
- ده المكان الوحيد اللي [[<div>]] مسموح فيه جوه [[<dl>]]، ومسموح [[<div>]] بس (مش [[<section>]] ولا [[<li>]]).
- **يا كله يا بلاش:** لو مجموعة واحدة في [[<div>]]، كل المجموعات لازم تبقى في [[<div>]]. جرّبت أخلط فالـ validator قال:

~~~text Nu Html Checker
error: Element “dt” not allowed as child of element “dl” in this context.
error: Element “dd” not allowed as child of element “dl” in this context.
~~~

---

## ٦. [[<dl>]] ولا [[<ul>]] ولا جدول؟

~~~live 378 نفس النوع من البيانات بتلات أشكال
<h3>ul: حاجات من غير اسم وقيمة</h3>
<ul>
  <li>ضد المية</li>
  <li>بيتشحن USB</li>
</ul>
<h3>dl: اسم وقيمة لحاجة واحدة</h3>
<dl>
  <dt>السعر</dt>
  <dd>٤٥٠ جنيه</dd>
  <dt>الوزن</dt>
  <dd>١٢٠ جرام</dd>
</dl>
<h3>table: نفس الأسماء لكذا حاجة</h3>
<table>
  <tr><th>الموديل</th><th>السعر</th><th>الوزن</th></tr>
  <tr><td>كشّاف ١</td><td>٤٥٠ جنيه</td><td>١٢٠ جرام</td></tr>
  <tr><td>كشّاف ٢</td><td>٦٠٠ جنيه</td><td>٩٠ جرام</td></tr>
</table>
~~~

| المحتوى | العنصر | ليه |
|---|---|---|
| حاجات كل واحدة حتة واحدة (مميزات) | [[<ul>]] | مفيش اسم وقيمة |
| أسماء وقيم **لحاجة واحدة** (مواصفات منتج واحد) | [[<dl>]] | كل سطر اسم وقيمته |
| **نفس الأسماء لكذا حاجة** (مقارنة منتجين) | [[<table>]] | الأسماء بقت عواميد، وكل حاجة صف. ده درس «table» في وحدة الجداول |
| خطوات مترتبة | [[<ol>]] | الترتيب هو المعنى |

سؤال سريع: لو البيانات اتحطت في Excel، هتاخد كام عمود؟ عمودين (اسم وقيمة) يبقى [[<dl>]]. أكتر من عمودين يبقى جدول.

---

## ٧. الغلطات اللي بتحصل فعلًا

| الغلطة | اللي بيحصل |
|---|---|
| [[<dd>]] قبل الـ [[<dt>]] بتاعه | Chrome بيعرضه زي ما هو (قيمة داخلة وتحتها اسم). والـ validator: [[Element “dl” is missing a required child element.]] |
| [[<dt>]] من غير أي [[<dd>]] بعده | الـ validator: [[Element “dl” is missing a required instance of child element “dd”.]] |
| عنوان جوه [[<dt>]]، زي [[<dt><h3>سؤال</h3></dt>]] | بيترسم، والـ validator: [[The element “h3” must not appear as a descendant of the “dt” element.]] الـ [[<dt>]] ممنوع فيه عناوين و [[<header>]] و [[<footer>]] وعناصر تقسيم. الـ [[<dd>]] مسموح فيه أي حاجة |
| [[<li>]] أو [[<p>]] مباشرة جوه [[<dl>]] | الـ validator: [[Element “li” not allowed as child of element “dl” in this context.]] |
| [[<dd>]] لوحده برّه [[<dl>]] | Chrome برضه بيدخّله 40px، وده اللي بيغري ناس تستخدمه للتدخيل. الـ validator: [[Element “dd” not allowed as child of element “body” in this context.]] |
| [[<dl>]] لحوار بين اتنين (فلان: كذا) | المواصفة بتقول صريح إن [[<dl>]] مش مناسبة للحوارات |
| نسيت [[</dt>]] أو [[</dd>]] | بيتقفلوا لوحدهم: [[<dl><dt>السعر<dd>٤٥٠<dt>اللون<dd>أسود</dl>]] اتبنى منه اتنين [[<dt>]] واتنين [[<dd>]] مظبوطين. اكتب القفلة برضه |

---

## الخلاصة

- [[<dl>]] قايمة أسماء وقيم: [[<dt>]] الاسم وبعده [[<dd>]] القيمة.
- ينفع أكتر من [[<dd>]] لنفس الاسم، وأكتر من [[<dt>]] لنفس القيمة. والقيمة الطويلة فقراتها في [[<dd>]] واحد.
- الشكل الافتراضي: القيمة داخلة 40px، والاسم مش تقيل.
- [[<div>]] حوالين كل مجموعة مسموح للتنسيق، يا كل المجموعات يا ولا واحدة.
- اسم وقيمة لحاجة واحدة [[<dl>]]، ونفس الأسماء لكذا حاجة جدول، وحاجات من غير أسماء [[<ul>]].
- هي أقل القوايم التلاتة استخدامًا، ومكانها المواصفات والأسئلة والقواميس والبيانات الوصفية.`,
          try: R`اعمل ملف [[card.html]] فيه «بطاقة تعريف» بـ [[<dl>]]: الاسم، والمدينة، واللغات (لغتين، كل لغة في [[<dd>]] لوحدها). افتحه وبص على المسافة قدام القيم. وبعدين بدّل مكان أول [[<dt>]] و [[<dd>]] (القيمة قبل الاسم) وشوف المتصفح هيعرض إيه، وحط الكود في الـ validator (validator.w3.org/nu).`,
          sol: R`~~~live 238 card.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بطاقة تعريف</title>
</head>
<body>
<h1>بطاقة تعريف</h1>
<dl>
  <dt>الاسم</dt>
  <dd>كريم عادل</dd>
  <dt>المدينة</dt>
  <dd>المنصورة</dd>
  <dt>اللغات</dt>
  <dd>عربي</dd>
  <dd>إنجليزي</dd>
</dl>
</body>
</html>
~~~

الأسماء في أول السطر، والقيم داخلة 40px. و «اللغات» تحتها قيمتين.

لما تبدّل أول اتنين، المتصفح بيعرض «كريم عادل» داخل لجوه وتحته «الاسم» في أول السطر، من غير أي تحذير. هو بيرسم اللي مكتوب. بس المعنى باظ: دلوقتي فيه قيمة من غير اسم، و «الاسم» و «المدينة» بقوا اسمين لقيمة واحدة هي «المنصورة».

~~~text الناتج
الصح:   dl=1  dt=3  dd=4     validator: صفر errors
        المجموعات: الاسم ← كريم عادل | المدينة ← المنصورة | اللغات ← عربي ، إنجليزي
بعد التبديل:  validator: error: Element “dl” is missing a required child element.
        المجموعات: (من غير اسم) ← كريم عادل | الاسم ، المدينة ← المنصورة | اللغات ← عربي ، إنجليزي
~~~`,
          deep: {
            why: R`بيانات «اسم: قيمة» في كل موقع: مواصفات، وتفاصيل طلب، وبيانات حساب، وإعدادات، وأسئلة شائعة. من غير [[<dl>]] بتتكتب فقرات فيها كلمة تقيلة ونقطتين، أو جدول من عمودين من غير عناوين، أو [[<ul>]] كل عنصر فيها «السعر: ٤٥٠». التلاتة شكلهم مقبول، بس مفيش واحدة فيهم بتقول للمتصفح مين الاسم ومين القيمة.`,
            how: R`المتصفح بيمشي على أبناء الـ [[<dl>]] بالترتيب (ولو فيه [[<div>]] بيدخل جواه)، وبيلمّهم مجموعات: كل [[<dt>]] بيتضاف لأسماء المجموعة الحالية، وكل [[<dd>]] لقيمها، وأول [[<dt>]] ييجي بعد [[<dd>]] بيقفل المجموعة ويبدأ واحدة جديدة. مفيش attribute بيربط الاسم بالقيمة: الربط بالترتيب بس.

والتنسيق الافتراضي سطر واحد تقريبًا: [[<dd>]] ليه 40px margin في بداية السطر.`,
            when: R`مواصفات منتج واحد، تفاصيل طلب أو حجز، بيانات مقال أو ملف، أسئلة شائعة قصيرة، قاموس مصطلحات، شرح اختصارات. ومتستخدمهاش: للمقارنة بين كذا حاجة (جدول)، ولا لحوار، ولا عشان الـ 40px بتاعة التدخيل، ولا لأسئلة شائعة عايزها تتفتح وتتقفل (دي [[<details>]] في وحدة تانية).`,
            mistakes: R`تفتكر إن [[<dt>]] تقيل افتراضيًا فتستغرب الشكل. تحط القيمة قبل الاسم. تقسم إجابة طويلة على اتنين [[<dd>]] فتبقى قيمتين. تحط عنوان [[<h3>]] جوه [[<dt>]]. تلف بعض المجموعات بـ [[<div>]] وتسيب الباقي. تستخدم [[<dd>]] لوحده للتدخيل. تكتب [[<dl>]] لمقارنة تلات منتجات وكل واحد بيكرر نفس الأسماء، والمفروض جدول.`
          },
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الـ [[<dl>]] اللي في أول الحل فيها ٤ [[<dt>]] و ٥ [[<dd>]]. من غير ما تشغّلها: فيها كام مجموعة اسم وقيمة؟ ومين الاسم اللي ليه أكتر من قيمة؟ ومين القيمة اللي ليها أكتر من اسم؟`, done: R`إجابتك: ٣ مجموعات. «الألوان» ليها ٣ قيم. و «KR-204» ليها اسمين: «الكود» و «رقم الصنف».`, sol: R`~~~live 210 الكود
<dl>
  <dt>الاسم</dt>
  <dd>كشّاف الرحلات</dd>
  <dt>الكود</dt>
  <dt>رقم الصنف</dt>
  <dd>KR-204</dd>
  <dt>الألوان</dt>
  <dd>أسود</dd>
  <dd>أصفر</dd>
  <dd>أحمر</dd>
</dl>
~~~

| المجموعة | الأسماء | القيم |
|---|---|---|
| 1 | الاسم | كشّاف الرحلات |
| 2 | الكود، رقم الصنف | KR-204 |
| 3 | الألوان | أسود، أصفر، أحمر |

**القاعدة:** المجموعة = [[<dt>]] واحد أو أكتر وبعدهم [[<dd>]] واحد أو أكتر. وأول [[<dt>]] بعد [[<dd>]] بيبدأ مجموعة جديدة. فعدّ المرات اللي [[<dt>]] جه فيها بعد [[<dd>]] وزوّد واحد.

**الغلطة الشائعة:** تعدّ الـ [[<dt>]] وتقول ٤ مجموعات. «الكود» و «رقم الصنف» ورا بعض من غير [[<dd>]] بينهم، فهم اسمين لنفس المجموعة.

~~~text الناتج
dl=1  dt=4  dd=5
شجرة الـ accessibility من Chrome:
term "الاسم" ، definition "كشّاف الرحلات"
term "الكود" ، term "رقم الصنف" ، definition "KR-204"
term "الألوان" ، definition "أسود" ، definition "أصفر" ، definition "أحمر"
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة «أسئلة شائعة» لجيم الأبطال (اسم متخيل) فيها ٤ أسئلة بإجاباتها في [[<dl>]] واحدة. واحدة من الإجابات فقرتين، وواحدة فيها لينك.`, done: R`الصفحة فيها [[<dl>]] واحدة جواها ٤ [[<dt>]] و ٤ [[<dd>]] بالظبط (الإجابة اللي من فقرتين [[<dd>]] واحد)، والـ validator صفر errors.`, work: { h: 360, start: R`أسئلة شائعة
الجيم بيفتح إمتى؟
كل يوم من ٦ الصبح لـ ١٢ بالليل، والجمعة من ٢ الضهر.
فيه اشتراك شهري؟
أيوه: شهر بـ ٤٠٠ جنيه، و٣ شهور بـ ١٠٠٠ جنيه.
ينفع أجرّب قبل ما أشترك؟
أول حصة مجانًا.
هات معاك فوطة وجزمة رياضة.
فيه مدرب خاص؟
أيوه، بحجز مسبق من صفحة الحجز.`, checks: [
              { say: R`الأسئلة في [[<dl>]] واحدة`, q: "dl", n: 1 },
              { say: R`٤ أسئلة كل واحد [[<dt>]]`, q: "dl > dt", n: 4 },
              { say: R`٤ إجابات كل واحدة [[<dd>]]`, q: "dl > dd", n: 4 },
              { say: R`الإجابة اللي من فقرتين [[<dd>]] واحد فيه ٢ [[<p>]]`, q: "dd p", n: 2 },
              { say: R`الإجابة الأخيرة فيها لينك [[<a>]]`, q: "dd a", n: 1 },
            ] }, sol: R`~~~live 358 أسئلة شائعة
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أسئلة شائعة | جيم الأبطال</title>
</head>
<body>
<main>
  <h1>أسئلة شائعة</h1>
  <dl>
    <dt>الجيم بيفتح إمتى؟</dt>
    <dd>كل يوم من ٦ الصبح لـ ١٢ بالليل، والجمعة من ٢ الضهر.</dd>
    <dt>فيه اشتراك شهري؟</dt>
    <dd>أيوه: شهر بـ ٤٠٠ جنيه، و٣ شهور بـ ١٠٠٠ جنيه.</dd>
    <dt>ينفع أجرّب قبل ما أشترك؟</dt>
    <dd>
      <p>أول حصة مجانًا.</p>
      <p>هات معاك فوطة وجزمة رياضة.</p>
    </dd>
    <dt>فيه مدرب خاص؟</dt>
    <dd>أيوه، بحجز مسبق من <a href="#booking">صفحة الحجز</a>.</dd>
  </dl>
</main>
</body>
</html>
~~~

**ليه كده:**

- كل سؤال [[<dt>]] وإجابته [[<dd>]] بعده على طول.
- الإجابة التالتة فقرتين جوه [[<dd>]] واحد. لو كانوا اتنين [[<dd>]] كانت بقت «إجابتين بديلتين» لنفس السؤال.
- اللينك جوه الـ [[<dd>]] عادي: الـ [[<dd>]] بيقبل أي محتوى.
- السؤال نص عادي جوه [[<dt>]] من غير عنوان: العناوين ممنوعة جوه [[<dt>]].

**الغلطة الشائعة:** تكتب «س:» و «ج:» قدام الكلام. العنصر نفسه بيقول مين السؤال ومين الإجابة.

**حدود الحل ده:** لو الأسئلة كتير وعايز كل إجابة تتفتح بالضغط على سؤالها، ده عنصر [[<details>]] في وحدة تانية. و [[<dl>]] مناسبة لما كله يبقى ظاهر.

~~~text الناتج
dl=1  dt=4  dd=4  p=2  a=1
Nu Html Checker: صفر errors
على عرض 360: مفيش scroll أفقي
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** «مواصفات الشنطة» فيها ٣ غلطات: السعة قيمتها مكتوبة قبل اسمها، و «الخامة» مكتوبة [[<h3>]] جوه [[<dt>]]، والضمان مكتوب [[<p><b>الضمان:</b> سنتين</p>]] جوه الـ [[<dl>]]. الكود في أول الحل. صلّحهم.`, done: R`الـ validator قبل التصليح طلّع ٣ errors وبعده صفر، والـ [[<dl>]] بقى فيها ٣ [[<dt>]] و ٣ [[<dd>]] بالتبادل، ومفيش [[<h3>]] ولا [[<p>]] ولا [[<b>]] جواها.`, work: { h: 207, solAt: 1, start: R`<h2>مواصفات الشنطة</h2>
<dl>
  <dd>٣٥ لتر</dd>
  <dt>السعة</dt>
  <dt><h3>الخامة</h3></dt>
  <dd>قماش ضد المية</dd>
  <p><b>الضمان:</b> سنتين</p>
</dl>`, checks: [
              { say: R`كل اسم [[<dt>]] وراه قيمته [[<dd>]] على طول: ٣ أزواج`, q: "dt + dd", n: 3 },
              { say: R`فيه ٣ [[<dt>]] جوه الـ [[<dl>]]`, q: "dl > dt", n: 3 },
              { say: R`مفيش [[<h3>]] ولا [[<p>]] ولا [[<b>]] جوه الـ [[<dl>]]`, q: "dl h3, dl p, dl b", n: 0 },
              { say: R`«الضمان» بقت [[<dt>]] وقيمتها بعدها`, q: "dt", has: "الضمان", n: 1 },
            ] }, sol: R`قبل:

~~~live 246 قبل
<h2>مواصفات الشنطة</h2>
<dl>
  <dd>٣٥ لتر</dd>
  <dt>السعة</dt>
  <dt><h3>الخامة</h3></dt>
  <dd>قماش ضد المية</dd>
  <p><b>الضمان:</b> سنتين</p>
</dl>
~~~

~~~text Nu Html Checker على «قبل»
error: Element “dl” is missing a required child element.
error: The element “h3” must not appear as a descendant of the “dt” element.
error: Element “p” not allowed as child of element “dl” in this context.
~~~

بعد:

~~~live 207 بعد
<h2>مواصفات الشنطة</h2>
<dl>
  <dt>السعة</dt>
  <dd>٣٥ لتر</dd>
  <dt>الخامة</dt>
  <dd>قماش ضد المية</dd>
  <dt>الضمان</dt>
  <dd>سنتين</dd>
</dl>
~~~

**التلات تصليحات:**

- **الترتيب:** [[<dt>]] الأول وبعده [[<dd>]]. في «قبل» كان «٣٥ لتر» قيمة من غير اسم، و «السعة» و «الخامة» اسمين لقيمة واحدة هي «قماش ضد المية». يعني الصفحة كانت بتقول إن السعة قماش.
- **العنوان:** [[<h3>]] اتشال. لو عايز الاسم يبقى أكبر أو أتقل، ده CSS على [[<dt>]].
- **الفقرة:** «الضمان» بقى [[<dt>]] و «سنتين» [[<dd>]]. والنقطتين اتشالوا من الكلام: لو عايزهم يظهروا بعد كل اسم، الـ CSS بيزوّدهم.

**الغلطة الشائعة:** تصلّح اللي الـ validator قاله بس من غير ما تقرا المعنى. أول error («missing a required child element») مش بيقولك إن السعة والخامة اتلخبطوا، انت اللي لازم تشوفها.

~~~text الناتج
قبل:  dt=2  dd=2  p=1  h3=1    Nu Html Checker: 3 errors
      شجرة الـ accessibility: definition "٣٥ لتر" ، term "السعة" ، term "الخامة" ، definition "قماش ضد المية" ، paragraph
بعد:  dt=3  dd=3               Nu Html Checker: صفر errors
      term "السعة" ، definition "٣٥ لتر" ، term "الخامة" ، definition "قماش ضد المية" ، term "الضمان" ، definition "سنتين"
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** عندك بيانات منتج بالشكل ده: [[{"name":"سماعة النغم ٢","sku":"NG-2","price":"٨٩٠ جنيه","colors":["أسود","أبيض","كحلي"],"battery":"٣٠ ساعة","warranty":"سنة"}]]. اعرضها [[<dl>]]، وكل مجموعة جوه [[<div>]] عشان يتحط تحتها خط فاصل بسطر CSS واحد.`, done: R`الـ [[<dl>]] فيها ٥ [[<div>]] وكل [[<dt>]] و [[<dd>]] جوه [[<div>]] (مفيش واحد سايب)، والألوان ٣ [[<dd>]] في نفس الـ [[<div>]]، وتحت كل مجموعة خط، والـ validator صفر errors.`, work: { h: 393, start: R`<h1>سماعة النغم ٢</h1>
الكود: NG-2
السعر: ٨٩٠ جنيه
الألوان: أسود، أبيض، كحلي
البطارية: ٣٠ ساعة
الضمان: سنة`, checks: [
              { say: R`البيانات في [[<dl>]] واحدة`, q: "dl", n: 1 },
              { say: R`كل مجموعة (كود، سعر، ألوان، بطارية، ضمان) جوه [[<div>]]: ٥`, q: "dl > div", n: 5 },
              { say: R`كل [[<div>]] فيه [[<dt>]] واحد`, q: "dl > div > dt", n: 5 },
              { say: R`القيم ٧ [[<dd>]]: الألوان التلاتة كل لون [[<dd>]]`, q: "dd", n: 7 },
              { say: R`مفيش [[<dt>]] ولا [[<dd>]] سايب برّه [[<div>]]`, q: "dl > dt, dl > dd", n: 0 },
            ] }, sol: R`~~~live 393 سماعة النغم ٢
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سماعة النغم ٢</title>
<style>
  dl > div { border-bottom: 1px solid #bbb; padding: 6px 0; }
</style>
</head>
<body>
<h1>سماعة النغم ٢</h1>
<dl>
  <div>
    <dt>الكود</dt>
    <dd>NG-2</dd>
  </div>
  <div>
    <dt>السعر</dt>
    <dd>٨٩٠ جنيه</dd>
  </div>
  <div>
    <dt>الألوان</dt>
    <dd>أسود</dd>
    <dd>أبيض</dd>
    <dd>كحلي</dd>
  </div>
  <div>
    <dt>البطارية</dt>
    <dd>٣٠ ساعة</dd>
  </div>
  <div>
    <dt>الضمان</dt>
    <dd>سنة</dd>
  </div>
</dl>
</body>
</html>
~~~

**القرارات:**

- اسم المنتج [[<h1>]] مش صف في القايمة: هو عنوان الحاجة اللي المواصفات بتاعتها.
- أسماء الحقول اتترجمت للقارئ: [[sku]] بقت «الكود»، و [[warranty]] «الضمان». الـ [[<dt>]] مكتوب للإنسان.
- [[colors]] مصفوفة من ٣، فبقت ٣ [[<dd>]] تحت [[<dt>]] واحد، والتلاتة في نفس الـ [[<div>]] عشان الخط ييجي تحت المجموعة كلها.
- سطر الـ CSS: [[dl > div]] معناه كل [[<div>]] ابن مباشر للـ [[<dl>]]، و [[border-bottom]] خط تحته، و [[padding]] مسافة جواه (وحدة الـ CSS).

**الغلطة الشائعة:** تكتب الألوان في [[<dd>]] واحد «أسود، أبيض، كحلي». مش غلط في الـ validator، بس تلات قيم بقوا نص واحد، ومش هتعرف تمسك كل لون لوحده.

~~~text الناتج
dl=1  div=5  dt=5  dd=7
كل dt و dd أبوه div: true
خط تحت كل مجموعة: border-bottom-width=1px على الـ 5
Nu Html Checker: صفر errors
~~~` },
            { lvl: 'تحدي', t: R`**قارن واختار:** عندك ٣ محتويات: (أ) مواصفات موبايل واحد (الشاشة، البطارية). (ب) مقارنة ٣ موبايلات في الشاشة والبطارية. (ج) مميزات باقة (مكالمات من غير حد، ٢٠ جيجا، من غير عقد). اختار لكل واحد [[<dl>]] أو [[<table>]] أو [[<ul>]] واكتبه، وقول ليه التانيين مينفعوش.`, done: R`(أ) [[<dl>]]، و (ب) [[<table>]] فيه صف عناوين و ٣ صفوف، و (ج) [[<ul>]]. وعندك سبب لكل اختيار من شكل البيانات نفسه: كام «عمود» فيها.`, work: { h: 448, start: R`<h2>أ. مواصفات موبايل واحد</h2>
الشاشة: ٦٫٥ بوصة
البطارية: ٥٠٠٠ مللي أمبير
<h2>ب. مقارنة ٣ موبايلات</h2>
نجم ١: ٦٫١ بوصة، ٤٠٠٠
نجم ٢: ٦٫٥ بوصة، ٥٠٠٠
نجم ٣: ٦٫٧ بوصة، ٥٥٠٠
<h2>ج. مميزات الباقة</h2>
مكالمات من غير حد
٢٠ جيجا نت
من غير عقد`, checks: [
              { say: R`(أ) مواصفات موبايل واحد في [[<dl>]]: اسم وقيمة`, q: "dl > dt", min: 2 },
              { say: R`(ب) المقارنة في [[<table>]] فيه صف عناوين و ٣ صفوف`, q: "table tr", n: 4 },
              { say: R`صف العناوين فيه [[<th>]]`, q: "table th", min: 3 },
              { say: R`(ج) المميزات في [[<ul>]] من ٣ عناصر [[<li>]]`, q: "ul > li", n: 3 },
            ] }, sol: R`~~~live 448 التلاتة
<h2>أ. مواصفات موبايل واحد</h2>
<dl>
  <dt>الشاشة</dt>
  <dd>٦٫٥ بوصة</dd>
  <dt>البطارية</dt>
  <dd>٥٠٠٠ مللي أمبير</dd>
</dl>
<h2>ب. مقارنة ٣ موبايلات</h2>
<table>
  <tr><th>الموديل</th><th>الشاشة</th><th>البطارية</th></tr>
  <tr><td>نجم ١</td><td>٦٫١ بوصة</td><td>٤٠٠٠</td></tr>
  <tr><td>نجم ٢</td><td>٦٫٥ بوصة</td><td>٥٠٠٠</td></tr>
  <tr><td>نجم ٣</td><td>٦٫٧ بوصة</td><td>٥٥٠٠</td></tr>
</table>
<h2>ج. مميزات الباقة</h2>
<ul>
  <li>مكالمات من غير حد</li>
  <li>٢٠ جيجا نت</li>
  <li>من غير عقد</li>
</ul>
~~~

| المحتوى | الاختيار | ليه مش التانيين |
|---|---|---|
| (أ) موبايل واحد | [[<dl>]] | عمودين: اسم وقيمة. الجدول من عمودين من غير عناوين كتير عليه، و [[<ul>]] هتضيّع العلاقة |
| (ب) ٣ موبايلات | [[<table>]] | نفس الأسماء بتتكرر لكل موبايل. في [[<dl>]] هتكتب «الشاشة» ٣ مرات ومش هتعرف تقارن بالعين |
| (ج) مميزات | [[<ul>]] | كل عنصر حتة واحدة، مفيش اسم وقيمة |

**الجدول:** [[<tr>]] صف، و [[<th>]] خانة عنوان، و [[<td>]] خانة بيانات. ده كله في درس «table» في وحدة الجداول. المهم هنا القرار.

**الغلطة الشائعة:** تعمل (ب) تلات [[<dl>]] جنب بعض، واحدة لكل موبايل. كل واحدة لوحدها سليمة، بس القارئ عايز يقارن البطاريات، والمقارنة بتتقري في عمود.

~~~text الناتج
(أ) DescriptionList: term "الشاشة" ، definition "٦٫٥ بوصة" ، term "البطارية" ، definition "٥٠٠٠ مللي أمبير"
(ب) table: 4 صفوف (صف عناوين و 3) × 3 عواميد
(ج) list: 3 listitem
dl=1  table=1  ul=1
~~~` },
          ]
        },
        {
          cmd: "blockquote و q و cite",
          title: "كلام منقول: اقتباس في فقرة لوحده، واقتباس جوه الجملة، واسم المصدر",
          pre: [{ to: "css/lang و dir", why: R`علامات التنصيص اللي المتصفح بيحطها بتتحدد من [[lang]]` }, "css/a و button"],
          ref: [
            { t: "MDN: <blockquote>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote" },
            { t: "MDN: <q>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/q" },
            { t: "MDN: <cite>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/cite" },
            { t: "WHATWG: the blockquote element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-blockquote-element" },
            { t: "WHATWG: the q element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-q-element" },
            { t: "WHATWG: the cite element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-cite-element" },
            { t: "MDN: quotes (CSS)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/quotes" }
          ],
          desc: R`لما تنقل كلام حد تاني، HTML فيه تلات حاجات: [[<blockquote>]] لاقتباس طويل واقف لوحده، و [[<q>]] لاقتباس قصير جوه الجملة (والمتصفح هو اللي بيحط علامات التنصيص)، و [[<cite>]] لـ **اسم العمل** اللي بتتكلم عنه: كتاب، فيلم، مقال.

وفيه كمان attribute اسمه [[cite]] (غير العنصر) بيتحط على [[<blockquote>]] و [[<q>]] وفيه لينك المصدر، ومبيظهرش للقارئ.`,
          example: R`<p>في <cite>دليل المذاكرة الذكية</cite> الكاتبة بتقول:</p>
<blockquote cite="https://example.test/books/smart-study#ch2">
  <p>ساعة مذاكرة بتركيز أحسن من تلات ساعات والموبايل جنبك.</p>
</blockquote>
<p>وبتلخّص الفصل كله في جملة: <q>ذاكر أقل، وركّز أكتر</q>.</p>`,
          flag: "script",
          lines: [
            R`فقرة بتقدّم الاقتباس. اسم الكتاب جوه [[<cite>]] لأنه عنوان عمل، والمتصفح بيميّله.`,
            R`[[<blockquote>]]: اللي جواه منقول من مصدر تاني. و [[cite="..."]] هنا attribute فيه عنوان المصدر: المتصفح مش بيعرضه، هو معلومة للكود وللأدوات.`,
            R`نص الاقتباس نفسه في [[<p>]] جوه الـ [[<blockquote>]]، ومن غير علامات تنصيص: الـ [[<blockquote>]] مبيحطش علامات.`,
            R`نهاية الاقتباس. المتصفح بيسيب 40px فاضية على يمينه وشماله.`,
            R`اقتباس قصير جوه الجملة في [[<q>]]. مفيش علامات تنصيص مكتوبة: المتصفح بيحطها قبله وبعده، والنقطة برّه الـ [[<q>]] لأنها مش من الكلام المنقول.`
          ],
          teach: R`## الفكرة في سطرين

تلات عناصر، كل واحد بيجاوب على سؤال: **ده كلام مين؟** ([[<blockquote>]] و [[<q>]]: كلام حد تاني)، و **اسمه إيه العمل ده؟** ([[<cite>]]).

القياسات من Chrome 157 (headless على Windows 11)، ورسايل الـ validator من Nu Html Checker.

---

## ١. [[<blockquote>]]: اقتباس واقف لوحده

~~~live 186 اقتباس من فقرتين
<p>صاحب المخبز كتب في إعلان الافتتاح:</p>
<blockquote>
  <p>هنخبز كل يوم الصبح، واللي يفضل آخر اليوم بيتوزّع.</p>
  <p>مفيش عيش بايت عندنا.</p>
</blockquote>
<p>وده اللي خلّى الناس تقف طابور من أول يوم.</p>
~~~

بص على الاقتباس: داخل لجوه **من الناحيتين**، وقبله وبعده مسافة.

~~~text الناتج
blockquote:  display=block  margin-top=16px  margin-bottom=16px  margin-right=40px  margin-left=40px
role=blockquote    (في صفحة عرضها 720: بيبدأ عند 48px وعرضه 624px)
~~~

- المواصفة بتعرّفه: «قسم منقول من مصدر تاني». يعني الشرط إن الكلام **مش كلامك**.
- جواه أي محتوى: فقرات، قوايم، عناوين، وحتى [[<blockquote>]] تاني (رد على رد). والكلام ينفع يتحط جواه مباشرة من غير [[<p>]] لو سطر واحد.
- مبيحطش علامات تنصيص. التدخيل هو العلامة.
- Chrome ادّاله role اسمه [[blockquote]]، ودليل W3C WAI بيقول إن التقنيات المساعدة بتقدر تبلّغ المستخدم الاقتباس بدأ فين وخلص فين (من الدليل، والنطق مجرّبتوش).

### مش للتدخيل

~~~live 84 الغلط: كلامك انت جوه blockquote
<blockquote>
  <p>الفقرة دي مش منقولة من حد، أنا بس عايزها تدخل لجوه.</p>
</blockquote>
~~~

ده أشهر سوء استخدام: حد عايز فقرة تدخل لجوه فيلفّها بـ [[<blockquote>]]. الـ validator مش هيشتكي، بس قارئ الشاشة هيقول «اقتباس» على كلام مش منقول. التدخيل بيتعمل بالـ CSS ([[margin]]).

---

## ٢. [[<blockquote cite="...">]]: لينك المصدر اللي مبيظهرش

~~~html
<blockquote cite="https://example.test/ads/opening">
  <p>مفيش عيش بايت عندنا.</p>
</blockquote>
~~~

الـ attribute [[cite]] قيمته **URL** للمصدر أو لصفحة فيها تفاصيل عن الاقتباس. قسته:

~~~text الناتج
blockquote.cite  →  "https://example.test/ads/opening"
مع قيمة نسبية cite="/review/12" (والصفحة ملف مفتوح من القرص C):  →  "file:///C:/review/12"
اللي ظهر على الشاشة من الـ attribute: ولا حاجة
~~~

المتصفح بيحوّل القيمة لعنوان كامل، وبس. **مبيعرضهاش ومبيعملش لينك.** والمواصفة بتقول إن العناوين دي «للاستخدام الخاص» أساسًا (سكربت بيجمع إحصائيات مثلًا)، مش للقرّاء.

يعني لو عايز القارئ يشوف المصدر أو يدوس عليه، **اكتبه في الصفحة** بلينك عادي (القسم ٦).

لو كتبت فيه كلام مش URL، زي [[cite="مصدر الكلام"]]، الـ validator بيقول:

~~~text Nu Html Checker
error: Bad value “مصدر الكلام” for attribute “cite” on element “blockquote”: Illegal character in path segment. Space is not allowed.
~~~

---

## ٣. [[<q>]]: اقتباس جوه الجملة

~~~live 84 المتصفح حط علامات التنصيص
<p>الإعلان بيقول <q>مفيش عيش بايت عندنا</q> وده وعد كبير.</p>
~~~

في الكود مفيش ولا علامة تنصيص. المتصفح هو اللي حطهم قبل وبعد الـ [[<q>]].

~~~text الناتج
q:  display=inline   quotes=auto   role=generic
q::before  content=open-quote      q::after  content=close-quote
~~~

- [[display=inline]]: جوه السطر، مبيكسرش الفقرة. ده الفرق الأساسي عن [[<blockquote>]].
- العلامات مرسومة بالـ CSS ([[::before]] و [[::after]]) ومش جزء من النص. جرّبت: [[textContent]] و [[innerText]] بتوع الفقرة رجّعوا الجملة **من غير** العلامات، ولما حدّدت الكل ونسخت، العلامات مجتش معايا.
- بس في شجرة الـ accessibility Chrome حطهم كنص، فقارئ الشاشة بيوصله إن فيه تنصيص.

### اكتب العلامات مرة واحدة

المواصفة: علامات التنصيص **ممنوع** تتكتب قبل الـ [[<q>]] أو بعده أو جواه، لأن المتصفح هيحطها.

~~~live 84 الغلط: علامات مكتوبة وعلامات من المتصفح
<p>الإعلان بيقول <q>"مفيش عيش بايت عندنا"</q> وده وعد كبير.</p>
~~~

طلعت علامتين ورا بعض. يا [[<q>]] من غير علامات، يا علامات بإيدك من غير [[<q>]].

### أنهي علامات؟ حسب اللغة

العلامة بتتحدد من [[lang]]. قست نفس الجملة ([[<q>]] جواه [[<q>]]) في صفحات بلغات مختلفة:

| [[lang]] | الاقتباس الخارجي | اللي جواه |
|---|---|---|
| [[ar]] | ” … “ | ’ … ‘ |
| [[en]] أو من غير [[lang]] | “ … ” | ‘ … ’ |
| [[fr]] | « … » | « … » |
| [[de]] | „ … “ | ‚ … ‘ |

~~~live 84 اقتباس جواه اقتباس
<p>الزبون حكى: <q>سألته عن العيش فقال لي <q>لسه طالع من الفرن</q> فاشتريت</q>.</p>
~~~

المتصفح غيّر العلامة للاقتباس اللي جوه لوحده.

**العربي:** Chrome بيحط للعربي العلامتين ” و “، مش الـ «» اللي متعودين عليها في الكتب العربي. لو عايز «» عندك حلين: تكتبهم بإيدك من غير [[<q>]] (تحت)، أو تغيّر علامات الـ [[<q>]] بخاصية [[quotes]] في الـ CSS (وحدة بعدين).

**لغة مين؟** خاصية [[quotes: auto]] بتاخد لغة **الأب**، مش لغة الـ [[<q>]] نفسه:

~~~live 100 نفس الاقتباس الإنجليزي جوه فقرة عربي وجوه فقرة إنجليزي
<p>الشعار بتاعهم <q lang="en">Fresh every morning</q>.</p>
<p lang="en" dir="ltr">Their slogan is <q>Fresh every morning</q>.</p>
~~~

في السطر الأول الـ [[<q lang="en">]] جوه فقرة عربي، فخد علامات العربي ” “. في التاني الفقرة نفسها [[lang="en"]] فخد “ ”. ده مطابق لوصف MDN لـ [[quotes: auto]]: العلامات المناسبة للغة الموروثة من الأب.

### [[<q>]] اختياري

المواصفة بتقولها صريحة: استخدام [[<q>]] اختياري، والتنصيص بعلامات مكتوبة من غير [[<q>]] «صح بنفس الدرجة».

~~~live 84 من غير q: علامات مكتوبة
<p>الإعلان بيقول «مفيش عيش بايت عندنا» وده وعد كبير.</p>
~~~

الفرق إن [[<q>]] بيقول للمتصفح «ده اقتباس» (فتقدر تنسّقه وتحط له [[cite]])، والعلامات المكتوبة نص وخلاص.

### [[<q cite="...">]]

زي [[<blockquote>]] بالظبط: URL للمصدر، ومبيظهرش. قست [[q.cite]] ورجّع العنوان كامل.

### إمتى **لأ**

- كلمة بتسمّيها أو بتتكلم عنها: كلمة «كارديو» جاية من اليوناني. دي مش اقتباس من حد، فالعلامات تتكتب بالإيد.
- سخرية أو «يعني»: المواصفة بتقول [[<q>]] مش لعلامات التنصيص اللي مش اقتباس.
- اقتباس من كذا فقرة: ده [[<blockquote>]]. الـ [[<q>]] ممنوع جواه [[<p>]] (الـ validator: [[Element “p” not allowed as child of element “q” in this context.]]).

---

## ٤. [[<cite>]]: اسم العمل

~~~live 84 عنوانين
<p>قريت <cite>دليل المذاكرة الذكية</cite> في يومين، وبعده بدأت <cite>بيت القمر</cite>.</p>
~~~

~~~text الناتج
cite:  display=inline   font-style=italic   font-weight=400
~~~

المتصفح ميّل الاسمين. والمواصفة بتعرّف العنصر: «عنوان عمل»، وبتعدّ: كتاب، مقال، قصيدة، أغنية، فيلم، برنامج، لعبة، لوحة، مسرحية، برنامج كمبيوتر. و MDN بيزوّد: موقع، صفحة، بوست.

### اسم شخص مش عمل

المواصفة: «اسم الشخص مش عنوان عمل»، والعنصر **ممنوع** يتحط على أسماء الناس.

~~~live 66 الغلط: cite على اسم شخص
<p><q>مفيش عيش بايت عندنا</q>، <cite>الحاج سيد</cite>.</p>
~~~

~~~live 84 الصح: الاسم نص عادي، و cite على الجريدة
<p><q>مفيش عيش بايت عندنا</q>، الحاج سيد في <cite>جريدة الحي</cite>.</p>
~~~

وهو كمان مش للاقتباس نفسه: [[<cite>مفيش عيش بايت</cite>]] غلط. الكلام المنقول [[<q>]]، واسم العمل [[<cite>]].

ولو اسم العمل حواليه علامات (زي ما بنكتب «بيت القمر»)، العلامات **برّه** الـ [[<cite>]]: هي مش جزء من الاسم.

> ملاحظة: MDN بيقول إن العمل ممكن يبقى «تصريح مكتوب أو شفوي» كمان، فبعض الناس بتحط [[<cite>]] على اسم صاحب المقولة. مواصفة WHATWG (المرجع بتاع الكورس) بتمنعه صريح. امشي على المواصفة.

---

## ٥. [[cite]] الـ attribute و [[<cite>]] العنصر

نفس الاسم وحاجتين مختلفتين:

| | [[cite="..."]] الـ attribute | [[<cite>]] العنصر |
|---|---|---|
| بيتحط فين | على [[<blockquote>]] و [[<q>]] | في أي مكان جوه الكلام |
| جواه إيه | URL | اسم العمل، نص |
| القارئ بيشوفه؟ | لأ | أيوه، مايل |
| بيقول إيه | الكلام ده منقول من العنوان ده | ده عنوان كتاب أو فيلم أو مقال |

---

## ٦. صاحب الكلام بيتكتب فين؟

المواصفة: نسبة الاقتباس (مين قاله ومنين) لازم تبقى **برّه** الـ [[<blockquote>]]، لأن اسم القائل مش جزء من الكلام المنقول.

~~~live 100 المصدر في فقرة بعد الاقتباس
<blockquote cite="https://example.test/ads/opening">
  <p>مفيش عيش بايت عندنا.</p>
</blockquote>
<p>الحاج سيد، من <a href="https://example.test/ads/opening"><cite>إعلان الافتتاح</cite></a></p>
~~~

هنا المصدر ظاهر للقارئ وبلينك يتداس عليه، ونفس العنوان في [[cite]] للأدوات. والطريقة التانية، اللي بتربط الاقتباس بصاحبه كوحدة واحدة، هي [[<figure>]] و [[<figcaption>]] في الدرس الجاي.

### لو غيّرت في الاقتباس

لو شلت حتة من الكلام أو زوّدت توضيح، المواصفة بتقول اعمله بالطريقة المتعارف عليها في اللغة. وأشهرها الأقواس المربعة:

~~~live 84 حتة محذوفة
<blockquote>
  <p>هنخبز كل يوم الصبح [...] مفيش عيش بايت عندنا.</p>
</blockquote>
~~~

---

## الخلاصة

- [[<blockquote>]] لاقتباس واقف لوحده: block، ومتدخّل 40px من الناحيتين، ومن غير علامات.
- [[<q>]] لاقتباس جوه الجملة: inline، والمتصفح بيحط العلامات حسب لغة الأب، فمتكتبهاش.
- [[<cite>]] لاسم العمل بس. مش للشخص ولا للكلام المنقول.
- [[cite="URL"]] على [[<blockquote>]] و [[<q>]] مبيظهرش. المصدر اللي عايز القارئ يشوفه اكتبه في الصفحة.
- صاحب الكلام برّه الـ [[<blockquote>]].
- الاتنين للكلام المنقول فعلًا، مش للتدخيل ولا لأي علامات تنصيص.`,
          try: R`اعمل ملف [[quotes.html]] فيه: فقرة فيها اسم كتاب جوه [[<cite>]]، وبعدها [[<blockquote>]] فيه جملة من الكتاب، وبعدها فقرة فيها [[<q>]]. افتحه وشوف التلات أشكال. وبعدين: (١) حدّد الجملة اللي فيها [[<q>]] بالماوس وانسخها والصقها في أي محرر: العلامات اتنسخت؟ (٢) غيّر [[lang="ar"]] في أول الصفحة لـ [[lang="en"]] وشوف العلامات.`,
          sol: R`~~~live 216 quotes.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اقتباسات</title>
</head>
<body>
<h1>من دفتر القراية</h1>
<p>من كتاب <cite>عادات صغيرة</cite>:</p>
<blockquote>
  <p>اللي بتعمله كل يوم أهم من اللي بتعمله مرة في السنة.</p>
</blockquote>
<p>وصاحبي لخّصه لي: <q>ابدأ بخمس دقايق</q>.</p>
</body>
</html>
~~~

- اسم الكتاب مايل ([[<cite>]])، والاقتباس الطويل متدخّل من الناحيتين ([[<blockquote>]])، والقصير جوه الجملة وحواليه علامات ([[<q>]]).
- (١) اللي اتلصق: «وصاحبي لخّصه لي: ابدأ بخمس دقايق.» **من غير علامات**. العلامات مرسومة بالـ CSS ومش جزء من النص.
- (٢) مع [[lang="en"]] العلامات بقت “ ” بدل ” “.

~~~text الناتج
blockquote=1  q=1  cite=1
cite: font-style=italic    blockquote: margin-right=40px margin-left=40px    q: display=inline
العلامات مع lang="ar":  ” (U+201D) قبل   و “ (U+201C) بعد
العلامات مع lang="en":  “ (U+201C) قبل   و ” (U+201D) بعد
النص المنسوخ من الفقرة الأخيرة:  وصاحبي لخّصه لي: ابدأ بخمس دقايق.
~~~`,
          deep: {
            why: R`الكلام المنقول غير كلامك: القارئ لازم يعرف ده رأي مين، ومحرك البحث لازم يعرف إن النص ده مش أصلي عندك، وقارئ الشاشة لازم يقول فين الاقتباس بدأ وخلص. من غير العناصر دي الاقتباس بيبقى فقرة مايلة أو متدخّلة بالـ CSS، يعني شكل من غير معنى.`,
            how: R`[[<blockquote>]] عنصر block ليه margin افتراضي 40px يمين وشمال، وبياخد role اسمه [[blockquote]].

[[<q>]] عنصر inline، والمتصفح بيزوّد له [[::before]] و [[::after]] قيمتهم [[open-quote]] و [[close-quote]]. والعلامة الفعلية بتيجي من خاصية [[quotes]] وقيمتها الافتراضية [[auto]]: المتصفح بيختار العلامات المناسبة للغة الأب، وبيبدّل للعلامات الداخلية لو الـ [[<q>]] جوه [[<q>]].

[[<cite>]] عنصر inline تنسيقه الافتراضي [[font-style: italic]] وملوش role خاص.`,
            when: R`[[<blockquote>]]: مقولة في مقال، رأي عميل، بند من لايحة، رسالة بترد عليها. [[<q>]]: جملة قصيرة جوه كلامك. [[<cite>]]: أي عنوان كتاب أو فيلم أو مقال أو موقع بتذكره، سواء اقتبست منه ولا لأ. ومتستخدمش التلاتة لكلامك انت، ولا لحوار بين شخصيات بتألّفه في نفس الصفحة.`,
            mistakes: R`[[<blockquote>]] عشان التدخيل. علامات تنصيص مكتوبة جوه [[<q>]] فتطلع مرتين. [[<cite>]] على اسم شخص. [[<cite>]] على الكلام المنقول نفسه. تفتكر إن [[cite="..."]] هيظهر للقارئ أو هيبقى لينك. تكتب اسم القائل جوه الـ [[<blockquote>]]. تحط [[<p>]] جوه [[<q>]]. تستخدم [[<q>]] لكلمة بتسمّيها مش بتقتبسها.`
          },
          practice: [
            { lvl: 'سريع', t: R`**صنّف:** لكل جملة قول [[<q>]] ولا [[<blockquote>]] ولا [[<cite>]] ولا ولا حاجة: (١) المدرب قال: الإحماء نص التمرين. (٢) بندين من لايحة الجيم منقولين بالنص. (٣) اسم فيلم اتفرجت عليه. (٤) كلمة «كارديو» وانت بتشرح أصلها. (٥) اسم الست اللي كتبت اللايحة.`, done: R`إجابتك: (١) [[<q>]]. (٢) [[<blockquote>]]. (٣) [[<cite>]]. (٤) ولا حاجة، علامات مكتوبة. (٥) ولا حاجة، نص عادي.`, sol: R`~~~live 306 الخمسة
<p>المدرب قال <q>الإحماء نص التمرين</q>.</p>
<p>من لايحة الجيم:</p>
<blockquote>
  <p>ممنوع استخدام الأجهزة من غير فوطة.</p>
  <p>الاشتراك شخصي ومينفعش يتنقل لحد تاني.</p>
</blockquote>
<p>اتفرجت على فيلم <cite>الطريق الطويل</cite> امبارح.</p>
<p>كلمة «كارديو» جاية من كلمة يوناني معناها القلب.</p>
<p>سلمى فؤاد هي اللي كتبت اللايحة.</p>
~~~

| الجملة | العنصر | ليه |
|---|---|---|
| كلام المدرب | [[<q>]] | منقول، وقصير، وجوه الجملة |
| بندين من اللايحة | [[<blockquote>]] | منقول، وفقرتين، وواقف لوحده |
| اسم الفيلم | [[<cite>]] | عنوان عمل |
| كلمة «كارديو» | ولا حاجة | مش اقتباس من حد، انت بتسمّي الكلمة. العلامات بالإيد |
| اسم الكاتبة | ولا حاجة | اسم شخص مش عنوان عمل |

**الغلطة الشائعة:** أي حاجة حواليها علامات تنصيص تتحط [[<q>]]. السؤال الصح: الكلام ده قاله أو كتبه حد تاني؟

~~~text الناتج
q=1  blockquote=1  cite=1  p=7
شكل كل واحد:  q حواليه ” “ من المتصفح   blockquote متدخّل 40px من الناحيتين   cite مايل
«كارديو» حواليها «» مكتوبة في النص
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة «آراء القرّاء» فيها ٤ غلطات: جملة الترحيب (كلام الموقع نفسه) جوه [[<blockquote>]]، ورأي القارئة مكتوب [[<q>"..."</q>]] بعلامات، واسمها جوه [[<cite>]]، واسم الكتاب جوه [[<i>]]. الكود في أول الحل.`, done: R`مفيش [[<blockquote>]] في الصفحة، والرأي حواليه علامات تنصيص مرة واحدة بس، و [[<cite>]] واحد بس وجواه اسم الكتاب، واسم القارئة نص عادي.`, work: { h: 134, solAt: 1, start: R`<blockquote>
  <p>أهلًا بيكم في صفحة آراء القرّاء.</p>
</blockquote>
<p><q>"الكتاب ده خلّاني أحب القراية"</q>، <cite>منى سامي</cite>.</p>
<p>والكتاب اسمه <i>بيت القمر</i>.</p>`, checks: [
              { say: R`مفيش [[<blockquote>]] في الصفحة (الترحيب كلام الموقع نفسه)`, q: "blockquote", n: 0 },
              { say: R`رأي القارئة جوه [[<q>]]`, q: "q", has: "الكتاب ده", n: 1 },
              { say: R`من غير علامات تنصيص مكتوبة بإيدك جوه [[<q>]]`, q: "q", has: "\"", n: 0 },
              { say: R`اسم الكتاب بس جوه [[<cite>]]`, q: "cite", has: "بيت القمر", n: 1 },
              { say: R`اسم القارئة نص عادي من غير [[<cite>]]`, q: "cite", has: "منى", n: 0 },
              { say: R`مفيش [[<i>]] في الصفحة`, q: "i", n: 0 },
            ] }, sol: R`قبل:

~~~live 134 قبل
<blockquote>
  <p>أهلًا بيكم في صفحة آراء القرّاء.</p>
</blockquote>
<p><q>"الكتاب ده خلّاني أحب القراية"</q>، <cite>منى سامي</cite>.</p>
<p>والكتاب اسمه <i>بيت القمر</i>.</p>
~~~

بعد:

~~~live 134 بعد
<p>أهلًا بيكم في صفحة آراء القرّاء.</p>
<p><q>الكتاب ده خلّاني أحب القراية</q>، منى سامي.</p>
<p>والكتاب اسمه <cite>بيت القمر</cite>.</p>
~~~

**الأربع تصليحات:**

- الترحيب كلام الموقع، فبقى [[<p>]]. لو كان المطلوب إنه يدخل لجوه، ده CSS.
- العلامات المكتوبة اتشالت من جوه الـ [[<q>]]. في «قبل» كانت طالعة ”"..."“.
- «منى سامي» اسم شخص، فخرجت من الـ [[<cite>]].
- «بيت القمر» عنوان عمل، فبقى [[<cite>]] بدل [[<i>]]. الشكل واحد (مايل) والمعنى اتغيّر: [[<i>]] بيقول «كلام بنبرة تانية»، و [[<cite>]] بيقول «عنوان عمل» ([[<i>]] اتشرح في وحدة «معنى الكلام جوه الفقرة»).

**الغلطة الشائعة:** الـ validator مش هيمسك ولا واحدة من الأربعة. كلها كود سليم ومعنى غلط. لازم تقرا.

~~~text الناتج
قبل:  blockquote=1  q=1  cite=1 (جواه اسم شخص)   النص حوالين الرأي:  ” " … " “
      Nu Html Checker: صفر errors (ومع كده ٤ غلطات في المعنى)
بعد:  blockquote=0  q=1  cite=1 (جواه «بيت القمر»)   النص حوالين الرأي:  ” … “
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** مراجعة قصيرة لرواية متخيلة اسمها «ظل الجبل»: [[<h1>]] فيه اسمها، وفقرة تعريف، واقتباس طويل منها ليه [[cite]] بعنوان الفصل، وجملة قصيرة منها جوه كلامك بـ [[<q>]]، وفي الآخر لينك ظاهر للمصدر. استخدم [[example.test]] للعناوين.`, done: R`الصفحة فيها [[<blockquote>]] واحد و [[<q>]] واحد والاتنين عليهم [[cite]] بـ URL سليم، واسم الرواية جوه [[<cite>]] في كل مرة اتذكر، واسم الكاتب نص عادي، وفيه لينك مصدر القارئ يشوفه، والـ validator صفر errors.`, work: { h: 320, start: R`<h1>مراجعة: ظل الجبل</h1>
خلّصت ظل الجبل لكريم عادل في تلات أيام. الرواية عن قرية بتستنى القطر اللي مبيجيش.
أحلى حتة فيها وصف الجبل في أول فصل:
الجبل مكانش بيتحرك، بس كل يوم الصبح كان ضله بيوصل لبيت جديد.
والبطلة بتكرر جملة واحدة طول الرواية: القطر جاي، ومحدش بيصدقها.
المصدر: صفحة الرواية عند الناشر.`, checks: [
              { say: R`الاقتباس الطويل [[<blockquote>]] عليه [[cite]] بعنوان في [[example.test]]`, q: 'blockquote[cite*="example.test"]', n: 1 },
              { say: R`الجملة القصيرة [[<q>]] عليها [[cite]] كمان`, q: 'q[cite*="example.test"]', n: 1 },
              { say: R`اسم الرواية في العنوان جوه [[<cite>]]`, q: "h1 cite", has: "ظل الجبل", n: 1 },
              { say: R`اسم الرواية جوه [[<cite>]] كل مرة اتذكر (مرتين على الأقل)`, q: "cite", has: "ظل الجبل", min: 2 },
              { say: R`اسم الكاتب نص عادي من غير [[<cite>]]`, q: "cite", has: "كريم", n: 0 },
              { say: R`لينك ظاهر للمصدر [[<a>]]`, q: 'a[href*="example.test"]', n: 1 },
            ] }, sol: R`~~~live 320 مراجعة: ظل الجبل
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مراجعة: ظل الجبل</title>
</head>
<body>
<main>
  <article>
    <h1>مراجعة: <cite>ظل الجبل</cite></h1>
    <p>خلّصت <cite>ظل الجبل</cite> لكريم عادل في تلات أيام. الرواية عن قرية بتستنى القطر اللي مبيجيش.</p>
    <p>أحلى حتة فيها وصف الجبل في أول فصل:</p>
    <blockquote cite="https://example.test/books/mountain-shadow#ch1">
      <p>الجبل مكانش بيتحرك، بس كل يوم الصبح كان ضله بيوصل لبيت جديد.</p>
    </blockquote>
    <p>والبطلة بتكرر جملة واحدة طول الرواية: <q cite="https://example.test/books/mountain-shadow#ch4">القطر جاي</q>، ومحدش بيصدقها.</p>
    <p>المصدر: <a href="https://example.test/books/mountain-shadow">صفحة الرواية عند الناشر</a>.</p>
  </article>
</main>
</body>
</html>
~~~

**ليه كده:**

- «ظل الجبل» جوه [[<cite>]] في العنوان وفي الفقرة: عنوان عمل. و «كريم عادل» نص عادي: اسم شخص.
- وصف الجبل جملة كاملة واقفة لوحدها، فهي [[<blockquote>]]. و «القطر جاي» كلمتين جوه جملتي، فهي [[<q>]].
- الـ [[cite]] على الاتنين فيه عنوان الفصل ([[#ch1]] و [[#ch4]]). ده للأدوات.
- آخر فقرة فيها اللينك اللي القارئ بيشوفه. من غيرها القارئ ميعرفش المصدر، لأن [[cite]] مبيظهرش.
- بعد الـ [[<q>]] فاصلة مكتوبة برّه العنصر: هي من جملتي مش من الاقتباس.

**الغلطة الشائعة:** تكتفي بـ [[cite="..."]] وتقول «المصدر موجود». موجود في الكود بس.

~~~text الناتج
blockquote=1  q=1  cite=2  a=1
blockquote.cite = https://example.test/books/mountain-shadow#ch1
q.cite          = https://example.test/books/mountain-shadow#ch4
Nu Html Checker: صفر errors
على عرض 360: مفيش scroll أفقي
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة [[lang="en"]] فيها تلات فقرات، وفي كل واحدة [[<q>]] جواه [[<q>]]: الأولى إنجليزي، والتانية عليها [[lang="ar"]]، والتالتة عليها [[lang="fr"]]. اكتب العلامات الأربعة اللي هتظهر في كل فقرة (فتحة الخارجي، فتحة الداخلي، قفلة الداخلي، قفلة الخارجي)، وبعدين شغّلها.`, done: R`توقّعك مطابق: الإنجليزي “ ‘ ’ ”، والعربي ” ’ ‘ “، والفرنساوي « « » ». وعرفت ليه الفقرة العربي خدت علامات العربي مع إن الصفحة إنجليزي.`, sol: R`~~~live 152 تلات لغات
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quotes</title>
</head>
<body>
<p>She said <q>he told me <q>wait here</q> and left</q>.</p>
<p lang="ar" dir="rtl">قالت <q>قال لي <q>استني هنا</q> ومشي</q>.</p>
<p lang="fr">Elle a dit <q>il m'a dit <q>attends ici</q> et il est parti</q>.</p>
</body>
</html>
~~~

| الفقرة | فتحة الخارجي | فتحة الداخلي | قفلة الداخلي | قفلة الخارجي |
|---|---|---|---|---|
| إنجليزي | “ | ‘ | ’ | ” |
| عربي | ” | ’ | ‘ | “ |
| فرنساوي | « | « | » | » |

**ليه:** [[quotes: auto]] بياخد لغة أب الـ [[<q>]]. الأب هنا هو الـ [[<p>]]، والـ [[lang]] اللي عليه بيغطّي على لغة الصفحة. فكل فقرة خدت علامات لغتها.

**الغلطة الشائعة:** تحط [[lang]] على الـ [[<q>]] نفسه وتستنى العلامات تتغيّر. مش هتتغيّر، لأن اللي بيتحسب لغة الأب.

~~~text الناتج
من شجرة الـ accessibility في Chrome (العلامات بتطلع كنص):
en:  “ U+201C   ‘ U+2018   ’ U+2019   ” U+201D
ar:  ” U+201D   ’ U+2019   ‘ U+2018   “ U+201C
fr:  « U+00AB   « U+00AB   » U+00BB   » U+00BB
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** صفحة موضوع في منتدى متخيل: ٣ مشاركات، كل واحدة [[<article>]] ليها [[id]]. المشاركة التانية بتقتبس جملة من الأولى وبترد عليها. والتالتة بتقتبس التانية **بما فيها اقتباسها** وبترد. كل اقتباس عليه [[cite]] بيشاور على المشاركة الأصلية.`, done: R`فيه ٣ [[<blockquote>]]، واحد منهم جوه واحد تاني، وكل [[cite]] قيمته [[#post-1]] أو [[#post-2]] وليه [[id]] مطابق في الصفحة، وكلام صاحب المشاركة نفسه برّه أي [[<blockquote>]]، والـ validator صفر errors.`, work: { h: 480, start: R`سؤال عن الخميرة
هدى
العجينة مبتخمرش معايا في الشتا. أعمل إيه؟
كريم
حطيها جنب الفرن وهو دافي، وغطّيها بفوطة.
هدى
جرّبتها وخمرت في ساعة. شكرًا!`, checks: [
              { say: R`٣ مشاركات كل واحدة [[<article>]]`, q: "article", n: 3 },
              { say: R`كل [[<article>]] ليه [[id]]`, q: "article[id]", n: 3 },
              { say: R`فيه ٣ [[<blockquote>]]`, q: "blockquote", n: 3 },
              { say: R`واحد منهم جوه [[<blockquote>]] تاني (اقتباس جوه اقتباس)`, q: "blockquote blockquote", n: 1 },
              { say: R`اقتباسين بيشاوروا على المشاركة الأولى [[cite="#post-1"]]`, q: 'blockquote[cite="#post-1"]', n: 2 },
              { say: R`واقتباس بيشاور على المشاركة التانية [[cite="#post-2"]]`, q: 'blockquote[cite="#post-2"]', n: 1 },
            ] }, sol: R`~~~live 480 سؤال عن الخميرة
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سؤال عن الخميرة | منتدى الخبّازين</title>
</head>
<body>
<main>
  <h1>سؤال عن الخميرة</h1>
  <article id="post-1">
    <h2>هدى</h2>
    <p>العجينة مبتخمرش معايا في الشتا. أعمل إيه؟</p>
  </article>
  <article id="post-2">
    <h2>كريم</h2>
    <blockquote cite="#post-1">
      <p>العجينة مبتخمرش معايا في الشتا.</p>
    </blockquote>
    <p>حطيها جنب الفرن وهو دافي، وغطّيها بفوطة.</p>
  </article>
  <article id="post-3">
    <h2>هدى</h2>
    <blockquote cite="#post-2">
      <blockquote cite="#post-1">
        <p>العجينة مبتخمرش معايا في الشتا.</p>
      </blockquote>
      <p>حطيها جنب الفرن وهو دافي، وغطّيها بفوطة.</p>
    </blockquote>
    <p>جرّبتها وخمرت في ساعة. شكرًا!</p>
  </article>
</main>
</body>
</html>
~~~

**الهيكل:**

- كل مشاركة [[<article>]]: حاجة كاملة لوحدها (درس «semantic HTML»).
- في المشاركة التانية: الـ [[<blockquote>]] فيه كلام هدى، والفقرة اللي بعده كلام كريم. الحد بين كلامين واضح.
- في التالتة: [[<blockquote>]] خارجي فيه مشاركة كريم كلها، وجواه [[<blockquote>]] تاني فيه الجملة اللي كريم كان مقتبسها. كل مستوى تدخيل = حد أبعد في السلسلة. وده نفس مثال المواصفة للمنتديات.
- [[cite="#post-1"]]: الـ [[cite]] بياخد أي URL، و [[#post-1]] عنوان جوه نفس الصفحة.

**الغلطة الشائعة:** تكتب «هدى كتبت:» جوه الـ [[<blockquote>]]. اسم القائل مش من الكلام المنقول. لو عايز تكتبه، حطه في فقرة قبل الاقتباس.

~~~text الناتج
article=3  blockquote=3  (واحد منهم جوه واحد)
شجرة الـ accessibility للمشاركة التالتة:
article
  heading "هدى" level=2
  blockquote
    blockquote
      paragraph  "العجينة مبتخمرش معايا في الشتا."
    paragraph  "حطيها جنب الفرن وهو دافي، وغطّيها بفوطة."
  paragraph  "جرّبتها وخمرت في ساعة. شكرًا!"
التدخيل: الاقتباس الخارجي 40px من كل ناحية، والداخلي 80px
Nu Html Checker: صفر errors
~~~` },
          ]
        },
        {
          cmd: "figure و figcaption",
          title: "شكل وتحته وصفه: صورة أو كود أو مقولة بتتشاور عليها",
          pre: ["css/blockquote و q و cite", { to: "css/img", why: R`عشان [[alt]] والفرق بينه وبين الوصف الظاهر` }],
          ref: [
            { t: "MDN: <figure>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figure" },
            { t: "MDN: <figcaption>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/figcaption" },
            { t: "WHATWG: the figure element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element" },
            { t: "WHATWG: the figcaption element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-figcaption-element" },
            { t: "WHATWG: the blockquote element (attribution)", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-blockquote-element" }
          ],
          desc: R`[[<figure>]] بيلف حاجة كاملة لوحدها الكلام بيشاور عليها: صورة، رسم بياني، كود، جدول، مقولة. و [[<figcaption>]] جواه هو الوصف أو العنوان بتاعها. الاتنين مع بعض وحدة واحدة: «شكل ١» ووصفه.

وهو الطريقة اللي المواصفة بتربط بيها الاقتباس بصاحبه: [[<blockquote>]] جوه [[<figure>]]، واسم القائل في [[<figcaption>]].`,
          example: R`<figure>
  <blockquote>
    <p>أول مرة أفهم الـ HTML من غير ما أحفظ.</p>
  </blockquote>
  <figcaption>سلمى فؤاد، طالبة في <cite>كورس الويب من الصفر</cite></figcaption>
</figure>`,
          flag: "script",
          lines: [
            R`[[<figure>]]: اللي جواه وحدة واحدة قايمة بذاتها. المتصفح بيدّيه 40px فاضية يمين وشمال.`,
            R`الاقتباس نفسه. [[<blockquote>]] جواه الكلام المنقول بس.`,
            R`نص الاقتباس في فقرة.`,
            R`نهاية الاقتباس. اسم القائلة مش جواه، لأنه مش من الكلام المنقول.`,
            R`[[<figcaption>]]: وصف الـ [[<figure>]]. هنا فيه مين قال الكلام، واسم الكورس جوه [[<cite>]] لأنه عنوان عمل. مكانه أول ابن أو آخر ابن للـ [[<figure>]].`,
            R`نهاية الـ [[<figure>]]: الاقتباس وصاحبه بقوا وحدة واحدة.`
          ],
          teach: R`## الفكرة في سطرين

المواصفة بتعرّف [[<figure>]]: محتوى **قايم بذاته**، ليه وصف اختياري، و «بيتشاور عليه كوحدة واحدة من الكلام الأساسي». والاختبار العملي: لو نقلت الحاجة دي لجنب الصفحة أو لملحق في الآخر، الكلام يفضل مفهوم؟ لو أيوه، دي figure.

القياسات من Chrome 157 (headless على Windows 11)، ورسايل الـ validator من Nu Html Checker. والصور في المعاينات مرسومة بـ [[<svg>]] صغير (درس «SVG») لأن المعاينة ملهاش ملفات صور. في صفحتك هتبقى [[<img>]] عادي.

---

## ١. [[<figure>]] و [[<figcaption>]]

~~~live 276 رسم بياني ووصفه
<p>المبيعات زادت كل يوم في أول الأسبوع (شكل ١).</p>
<figure id="fig-1">
  <svg role="img" aria-label="تلات أعمدة بتعلى: السبت ٤٠ رغيف، الأحد ٦٥، الاتنين ٩٠" width="220" height="120" viewBox="0 0 220 120">
    <rect x="20" y="80" width="40" height="40" fill="#c2410c"/>
    <rect x="90" y="55" width="40" height="65" fill="#c2410c"/>
    <rect x="160" y="30" width="40" height="90" fill="#c2410c"/>
  </svg>
  <figcaption>شكل ١: مبيعات العيش في أول ٣ أيام.</figcaption>
</figure>
<p>ويوم الاتنين كان الأعلى.</p>
~~~

- الفقرة بتقول «(شكل ١)»، والرسم تحته مكتوب «شكل ١: ...». الكلام بيشاور على الشكل **باسمه**.
- الرسم والوصف داخلين لجوه من الناحيتين.
- الوصف في سطر لوحده تحت الرسم.

~~~text الناتج
figure:      display=block  margin-top=16px  margin-bottom=16px  margin-right=40px  margin-left=40px   role=figure
figcaption:  display=block  margin=0px   font-weight=400   (نص عادي من غير أي تنسيق)
~~~

يعني [[<figure>]] شكله الافتراضي زي [[<blockquote>]] بالظبط (16px فوق وتحت و 40px من الجنبين)، و [[<figcaption>]] مجرد سطر block. أي تنسيق تاني (خط أصغر، توسيط) CSS.

وفي شجرة الـ accessibility:

~~~text من Chrome
paragraph   "المبيعات زادت كل يوم في أول الأسبوع (شكل ١)."
figure
  image "تلات أعمدة بتعلى: السبت ٤٠ رغيف، الأحد ٦٥، الاتنين ٩٠"
  Figcaption   "شكل ١: مبيعات العيش في أول ٣ أيام."
paragraph   "ويوم الاتنين كان الأعلى."
~~~

الصورة والوصف بقوا جوه [[figure]] واحد. قارئ الشاشة بيقول «figure» لما يدخل، وبيعرف إن الوصف تبع الصورة دي.

### من غير [[<figure>]]

~~~live 158 صورة وتحتها فقرة
<svg role="img" aria-label="رغيف عيش بلدي" width="120" height="80" viewBox="0 0 120 80">
  <ellipse cx="60" cy="40" rx="55" ry="30" fill="#d9a441"/>
</svg>
<p>رغيف بلدي طالع من الفرن.</p>
~~~

~~~text من Chrome
image "رغيف عيش بلدي"
paragraph   "رغيف بلدي طالع من الفرن."
~~~

صورة، وبعدها فقرة. مفيش حاجة بتقول إن الفقرة دي وصف الصورة: ممكن تكون بداية الكلام اللي بعدها. ونفس المحتوى جوه [[<figure>]]:

~~~live 150 نفس الصورة جوه figure
<figure>
  <svg role="img" aria-label="رغيف عيش بلدي" width="120" height="80" viewBox="0 0 120 80">
    <ellipse cx="60" cy="40" rx="55" ry="30" fill="#d9a441"/>
  </svg>
  <figcaption>رغيف بلدي طالع من الفرن.</figcaption>
</figure>
~~~

---

## ٢. قواعد [[<figcaption>]]

- **مكانه:** أول ابن أو آخر ابن للـ [[<figure>]]. فوق المحتوى أو تحته، مش في النص.
- **عدده:** واحد بس.
- **اختياري:** [[<figure>]] من غير [[<figcaption>]] سليم.
- **جواه:** أي محتوى: نص، لينك، [[<cite>]]، فقرتين.
- **برّه [[<figure>]] ملوش معنى.**

جرّبت أكسر كل قاعدة:

| الكود | Nu Html Checker |
|---|---|
| [[<figcaption>]] بين فقرتين جوه الـ [[<figure>]] | الـ validator رفضه كده: [[Element “p” not allowed as child of element “figure” in this context.]] |
| اتنين [[<figcaption>]] في نفس الـ [[<figure>]] | الـ validator رفضه كده: [[Element “figcaption” not allowed as child of element “figure” in this context.]] |
| [[<figcaption>]] جوه [[<div>]] عادي | الـ validator رفضه كده: [[Element “figcaption” not allowed as child of element “div” in this context.]] |

المتصفح بيعرض التلاتة عادي من غير أي تصليح، فالـ validator هو اللي بيمسكهم.

---

## ٣. إيه اللي بيتحط في [[<figure>]]؟

مش صور بس. المواصفة بتقول: رسومات، ومخططات، وصور، وكود، وغيرهم.

### مقولة وصاحبها

~~~live 154 رأي عميلة
<figure>
  <blockquote>
    <p>أول مرة أفهم الـ HTML من غير ما أحفظ.</p>
  </blockquote>
  <figcaption>سلمى فؤاد، طالبة في <cite>كورس الويب من الصفر</cite></figcaption>
</figure>
~~~

ده حل مشكلة الدرس اللي فات: اسم القائل لازم يبقى برّه [[<blockquote>]]، بس عايزه مربوط بيه. الـ [[<figure>]] بيلمّ الاتنين، و [[<figcaption>]] فيه الاسم. وده المثال اللي المواصفة نفسها بتستخدمه.

### كود

~~~live 124 كود ووصفه فوقه
<figure>
  <figcaption>كود ١: أصغر قايمة ممكنة.</figcaption>
  <pre><code>&lt;ul&gt;
  &lt;li&gt;عيش&lt;/li&gt;
&lt;/ul&gt;</code></pre>
</figure>
~~~

هنا [[<figcaption>]] **أول** ابن، فالعنوان طلع فوق الكود. [[<pre>]] بيعرض اللي جواه بسطوره ومسافاته زي ما هي، و [[<code>]] بيقول إن ده كود (اتشرح في وحدة «معنى الكلام جوه الفقرة»)، و [[&lt;]] هي طريقة كتابة علامة [[<]] عشان المتصفح ميفتكرهاش بداية tag.

### قايمة ليها عنوان

~~~live 136 قايمة جوه figure
<figure>
  <figcaption>أكتر ٣ أصناف اتباعت في مارس</figcaption>
  <ol>
    <li>عيش بلدي</li>
    <li>فينو</li>
    <li>بقسماط</li>
  </ol>
</figure>
~~~

القوايم ملهاش عنصر عنوان خاص بيها. لو القايمة «شكل» الكلام بيشاور عليه (أكتر ٣ أصناف، ترتيب)، [[<figure>]] بيدّيها عنوان مربوط بيها. ده مثال من المواصفة برضه. ولو القايمة جزء عادي من الكلام، عنوان [[<h2>]] قبلها كفاية.

### مجموعة أشكال

[[<figure>]] جوه [[<figure>]]: وصف للمجموعة ووصف لكل واحد.

~~~live 360 تلات أشكال ووصف واحد للكل
<figure>
  <figcaption>العيش في ٣ مراحل</figcaption>
  <figure>
    <svg role="img" aria-label="كورة عجينة بيضا" width="80" height="60" viewBox="0 0 80 60">
      <circle cx="40" cy="30" r="24" fill="#f5e6c8" stroke="#999"/>
    </svg>
    <figcaption>١. العجينة</figcaption>
  </figure>
  <figure>
    <svg role="img" aria-label="رغيف مفرود فاتح اللون" width="80" height="60" viewBox="0 0 80 60">
      <ellipse cx="40" cy="30" rx="36" ry="14" fill="#ecd9a8" stroke="#999"/>
    </svg>
    <figcaption>٢. بعد الفرد</figcaption>
  </figure>
  <figure>
    <svg role="img" aria-label="رغيف منفوخ لونه دهبي" width="80" height="60" viewBox="0 0 80 60">
      <ellipse cx="40" cy="30" rx="36" ry="22" fill="#d9a441" stroke="#999"/>
    </svg>
    <figcaption>٣. بعد الخبز</figcaption>
  </figure>
</figure>
~~~

---

## ٤. [[alt]] ولا [[<figcaption>]]؟

الاتنين، وكل واحد ليه شغلة:

| | [[alt]] | [[<figcaption>]] |
|---|---|---|
| بيظهر لمين | اللي مش شايف الصورة (قارئ شاشة، أو الصورة محمّلتش) | الكل |
| بيقول إيه | **اللي في الصورة**: بديل عنها | **معلومة عن الصورة**: عنوانها، مكانها، مصدرها، اللي تطلع بيه منها |
| لازم؟ | أيوه على كل صورة ليها معنى | اختياري |

في أول معاينة: البديل «تلات أعمدة بتعلى: السبت ٤٠...» بيوصف الرسم، والوصف «شكل ١: مبيعات العيش في أول ٣ أيام» بيقول هو عن إيه. متكتبش نفس الجملة في الاتنين: قارئ الشاشة هيقراها مرتين.

(في المعاينة البديل مكتوب [[aria-label]] على [[<svg role="img">]] لأنه مش [[<img>]]. مع [[<img>]] بتكتب [[alt]].)

---

## ٥. اسم الـ [[<figure>]] عند قارئ الشاشة

MDN بيقول إن [[<figcaption>]] بيدّي الـ [[<figure>]] الـ accessible name بتاعه (الاسم اللي قارئ الشاشة بيقوله). قست ده في Chrome 157:

~~~text الناتج
figure وجواه figcaption:   role=figure   computedName=""   وفي الشجرة: figure وجواه ابن نوعه Figcaption
figure عليه aria-label:    role=figure   computedName="اسم يدوي"
~~~

يعني في Chrome الـ [[figcaption]] ظاهر كابن للـ [[figure]] بنوعه، بس خانة الاسم نفسها فاضية. فاللي أكيد: العلاقة بين الوصف والشكل موجودة في الشجرة. أما «قارئ الشاشة هينطق الوصف كاسم للشكل» فده كلام MDN ومتجرّبش هنا.

---

## ٦. إمتى **لأ**

المواصفة بتفرّق: الجملة جوه الفقرة «قايمة بذاتها» برضه، بس الصورة اللي جزء من جملة مش figure.

| الحاجة | figure؟ | بدلها |
|---|---|---|
| لوجو الموقع في الـ header | لأ | [[<img>]] جوه اللينك |
| أيقونة جوه جملة أو زرار | لأ | [[<img>]] أو [[<svg>]] في مكانها |
| صورة زينة (خلفية، فاصل) | لأ | [[alt=""]]، أو CSS |
| صورة منتج في كارت، من غير وصف، ومحدش بيشاور عليها | مش لازم | [[<img>]] كفاية |
| جملة مكررة من المقال بخط كبير عشان تشد القارئ (pull quote) | لأ | [[<aside>]]: المواصفة بتقول ده تكرار مش جزء من المحتوى |
| رسم بياني المقال بيقول عليه «شكل ٢» | أيوه | |
| كود بتقول عليه «كود ١» | أيوه | |
| مقولة واسم صاحبها | أيوه | |

و [[<figure>]] مش غلاف لكل [[<img>]]. لو مفيش وصف ومفيش حد بيشاور عليها، الغلاف مبيضيفش حاجة.

### شاور بالاسم مش بالمكان

المواصفة بتنصح: اكتب «شكل ١» مش «الصورة اللي فوق». لأن الـ [[<figure>]] ممكن يتنقل (على الموبايل ينزل تحت، أو في الطباعة يروح آخر الصفحة)، و «اللي فوق» تبقى غلط. ولو ادّيته [[id]] تقدر تعمل اللينك [[<a href="#fig-1">شكل ١</a>]].

---

## الخلاصة

- [[<figure>]] لحاجة قايمة بذاتها الكلام بيشاور عليها: صورة، رسم، كود، قايمة، مقولة.
- [[<figcaption>]] وصفها: واحد بس، وأول ابن أو آخر ابن، واختياري.
- الشكل الافتراضي: 16px فوق وتحت و 40px من الجنبين، والوصف نص عادي.
- مقولة وصاحبها: [[<blockquote>]] جوه [[<figure>]]، والاسم في [[<figcaption>]].
- [[alt]] بيوصف اللي في الصورة، و [[<figcaption>]] بيقول معلومة عنها. متكررش.
- مش كل صورة figure: اللوجو والأيقونة وصورة الزينة لأ.`,
          try: R`اعمل ملف [[review.html]] فيه رأي عميل: [[<figure>]] جواه [[<blockquote>]] فيه جملة، و [[<figcaption>]] فيه اسم العميل. افتحه وافتح DevTools › Elements › Accessibility على الـ [[<figure>]] وشوف الـ role. وبعدين انقل الـ [[<figcaption>]] وحطه **جوه** الـ [[<blockquote>]]، وحط الكود في الـ validator.`,
          sol: R`~~~live 182 review.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رأي عميل</title>
</head>
<body>
<h1>رأي عميل</h1>
<figure>
  <blockquote>
    <p>الطلب وصل سخن وفي ميعاده.</p>
  </blockquote>
  <figcaption>منى سامي، عميلة من ٢٠٢٤</figcaption>
</figure>
</body>
</html>
~~~

الاقتباس متدخّل مرتين: 40px من الـ [[<figure>]] و 40px كمان من الـ [[<blockquote>]] اللي جواه. والاسم تحته على حد الـ [[<figure>]]. والـ role بتاع الـ [[<figure>]] هو [[figure]]، وجواه [[blockquote]] و Figcaption.

لما تنقل الـ [[<figcaption>]] جوه الـ [[<blockquote>]]: الشكل بيتغيّر حاجة بسيطة (الاسم بيدخل مع الاقتباس)، والمتصفح مبيشتكيش. بس دلوقتي اسم العميل بقى جزء من الكلام المنقول، والـ [[<figure>]] بقى من غير وصف.

~~~text الناتج
الصح:   figure=1  blockquote=1  figcaption=1     role=figure
        بداية الـ figure من اليمين: 48px   وبداية الـ blockquote: 88px
        Nu Html Checker: صفر errors
بعد النقل:  Nu Html Checker: error: Element “figcaption” not allowed as child of element “blockquote” in this context.
~~~`,
          deep: {
            why: R`في أي مقال أو وثيقة فيه حاجات مش من مجرى الكلام نفسه: صورة، جدول، كود، مقولة. الكلام بيشاور عليها وهي بتوضّحه. من غير [[<figure>]] بتبقى [[<div>]] جواه صورة وفقرة، ومفيش حاجة بتربط الوصف بالصورة غير إنهم جنب بعض. [[<figure>]] و [[<figcaption>]] بيقولوا العلاقة دي للمتصفح، وبيدّوك غلاف واحد تنسّقه وتنقله.`,
            how: R`[[<figure>]] عنصر block ليه margin افتراضي 16px فوق وتحت و 40px يمين وشمال، وبياخد role اسمه [[figure]]. و [[<figcaption>]] عنصر block من غير أي تنسيق. المتصفح بيعتبر **أول** [[<figcaption>]] ابن مباشر للـ [[<figure>]] هو الوصف.

الـ [[<figure>]] جزء من مجرى الصفحة العادي: بيتعرض في مكانه في الكود. إنه «ممكن يتنقل» ده معنى انت بتقوله، والـ CSS هو اللي بينقله فعلًا لو عايز.`,
            when: R`صورة أو رسم بياني في مقال، كود في شرح، جدول أو قايمة بتشاور عليها باسمها، مقولة واسم صاحبها (آراء العملا)، قصيدة أو مقطع من نص. ومتستخدمهوش للوجو والأيقونات وصور الزينة، ولا كغلاف تلقائي لكل صورة.`,
            mistakes: R`[[<figcaption>]] في النص بين المحتوى. [[<figcaption>]] برّه [[<figure>]] أو جوه [[<blockquote>]]. نفس الجملة في [[alt]] وفي [[<figcaption>]]. تعتبر الـ [[<figcaption>]] بديل عن [[alt]] وتسيب الصورة من غيره. تلف اللوجو بـ [[<figure>]]. تكتب الوصف [[<p>]] تحت الصورة. تشاور على الشكل بـ «الصورة اللي فوق». تنسى إن [[<blockquote>]] جوه [[<figure>]] بيتدخّل مرتين (40 و 40) وتستغرب الشكل.`
          },
          practice: [
            { lvl: 'سريع', t: R`**صنّف:** أنهي من دول [[<figure>]] وأنهي لأ، وليه: (١) أيقونة سلة جوه جملة «اضغط على … عشان تشوف طلبك». (٢) خريطة الفرع والمقال بيقول «شوف خريطة ١». (٣) لوجو الموقع. (٤) كود من ٥ سطور الشرح بيقول عليه «كود ٢». (٥) صورة خلفية ورا العنوان. (٦) رأي عميل واسمه.`, done: R`إجابتك: (٢) و (٤) و (٦) figure. و (١) و (٣) و (٥) لأ. وكل «لأ» ليها بديل: الأيقونة في مكانها جوه الجملة، واللوجو [[<img>]] جوه لينك، والخلفية CSS.`, sol: R`| الحالة | figure؟ | السبب |
|---|---|---|
| أيقونة جوه جملة | لأ | جزء من الجملة. لو اتنقلت الجملة تبوظ |
| خريطة بيتشاور عليها | أيوه | قايمة بذاتها وليها اسم |
| اللوجو | لأ | مش محتوى بيتشاور عليه |
| كود بيتشاور عليه | أيوه | [[<figure>]] جواه [[<pre>]] |
| صورة خلفية | لأ | زينة، مكانها الـ CSS |
| رأي عميل واسمه | أيوه | [[<blockquote>]] و [[<figcaption>]] |

الحالتين (١) و (٢) مبنيين:

~~~live 196 أيقونة جوه جملة، وخريطة في figure
<p>اضغط على <svg role="img" aria-label="علامة السلة" width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="5" width="12" height="9" fill="#444"/></svg> عشان تشوف طلبك.</p>
<figure>
  <svg role="img" aria-label="خريطة: المخبز على ناصية شارعين" width="200" height="90" viewBox="0 0 200 90">
    <rect width="200" height="90" fill="#e5e7eb"/>
    <rect x="0" y="38" width="200" height="14" fill="#fff"/>
    <rect x="93" y="0" width="14" height="90" fill="#fff"/>
    <circle cx="120" cy="25" r="7" fill="#c2410c"/>
  </svg>
  <figcaption>خريطة ١: مكان الفرع الرئيسي.</figcaption>
</figure>
~~~

**الاختبار:** انقلها ذهنيًا لآخر الصفحة. الخريطة تفضل مفهومة، والجملة تقول «شوف خريطة ١» وخلاص. الأيقونة لو اتنقلت الجملة هتبقى «اضغط على عشان تشوف طلبك».

**الغلطة الشائعة:** «أي صورة يبقى figure». الصورة اللي جزء من جملة أو من واجهة مش figure.

~~~text الناتج
figure=1  figcaption=1
شجرة الـ accessibility:
paragraph   "اضغط على "  image "علامة السلة"  " عشان تشوف طلبك."
figure
  image "خريطة: المخبز على ناصية شارعين"
  Figcaption   "خريطة ١: مكان الفرع الرئيسي."
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** مقال قصير «ليه العيش بينفش؟» فيه ٣ أشكال، كل واحد [[<figure>]] ليه [[id]] ووصف: رسم (SVG بسيط: ٣ دواير بتكبر)، وكود (قايمة مكونات)، ومقولة واسم صاحبها. وكل شكل الكلام اللي قبله بيشاور عليه بلينك [[href="#..."]].`, done: R`فيه ٣ [[<figure>]] وكل واحد ليه [[<figcaption>]] واحد و [[id]]، و ٣ لينكات كل واحد بينزل لشكله، ومفيش في الكلام «اللي فوق» ولا «اللي تحت»، والـ validator صفر errors.`, work: { h: 480, start: R`<h1>ليه العيش بينفش؟</h1>
الخميرة بتاكل السكر وبتطلّع غاز، والغاز هو اللي بينفخ العجينة. شكل ١ بيورّي حجم العجينة مع الوقت.
شكل ١: العجينة بعد ٠ و ٣٠ و ٦٠ دقيقة.
ولو كتبت الوصفة في صفحة، المكونات بتبقى قايمة زي كود ١.
كود ١: مكونات العجينة.
وزي ما مكتوب في المقولة اللي تحت، الصبر نص الشغل.
العجينة اللي بتستعجلها بتطلع ناشفة.
الحاج سيد، في دفتر الخبّاز`, checks: [
              { say: R`فيه ٣ أشكال كل واحد [[<figure>]]`, q: "figure", n: 3 },
              { say: R`كل [[<figure>]] ليه [[id]]`, q: "figure[id]", n: 3 },
              { say: R`كل [[<figure>]] ليه [[<figcaption>]] واحد`, q: "figure > figcaption", n: 3 },
              { say: R`الكلام قبل كل شكل بيشاور عليه بلينك [[href="#..."]]: ٣ لينكات`, q: 'a[href^="#"]', n: 3 },
              { say: R`الرسم [[<svg>]] جوه [[<figure>]]`, q: "figure svg", n: 1 },
              { say: R`المقولة [[<blockquote>]] جوه [[<figure>]]`, q: "figure blockquote", n: 1 },
            ] }, sol: R`~~~live 480 ليه العيش بينفش؟
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ليه العيش بينفش؟</title>
</head>
<body>
<main>
  <article>
    <h1>ليه العيش بينفش؟</h1>
    <p>الخميرة بتاكل السكر وبتطلّع غاز، والغاز هو اللي بينفخ العجينة. <a href="#fig-1">شكل ١</a> بيورّي حجم العجينة مع الوقت.</p>
    <figure id="fig-1">
      <svg role="img" aria-label="تلات دواير بتكبر: بعد ٠ دقيقة، و٣٠، و٦٠" width="240" height="100" viewBox="0 0 240 100">
        <circle cx="35" cy="65" r="18" fill="#f5e6c8" stroke="#999"/>
        <circle cx="110" cy="58" r="27" fill="#f5e6c8" stroke="#999"/>
        <circle cx="195" cy="50" r="38" fill="#f5e6c8" stroke="#999"/>
      </svg>
      <figcaption>شكل ١: العجينة بعد ٠ و ٣٠ و ٦٠ دقيقة.</figcaption>
    </figure>
    <p>ولو كتبت الوصفة في صفحة، المكونات بتبقى قايمة زي <a href="#code-1">كود ١</a>.</p>
    <figure id="code-1">
      <figcaption>كود ١: مكونات العجينة.</figcaption>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;دقيق&lt;/li&gt;
  &lt;li&gt;خميرة&lt;/li&gt;
  &lt;li&gt;مية دافية&lt;/li&gt;
&lt;/ul&gt;</code></pre>
    </figure>
    <p>وزي ما مكتوب في <a href="#quote-1">المقولة</a> اللي تحت، الصبر نص الشغل.</p>
    <figure id="quote-1">
      <blockquote>
        <p>العجينة اللي بتستعجلها بتطلع ناشفة.</p>
      </blockquote>
      <figcaption>الحاج سيد، في <cite>دفتر الخبّاز</cite></figcaption>
    </figure>
  </article>
</main>
</body>
</html>
~~~

**ليه كده:**

- كل [[<figure>]] ليه [[id]] ([[fig-1]] و [[code-1]] و [[quote-1]])، والكلام بيشاور عليه بلينك. لو الشكل اتنقل، اللينك لسه شغال.
- في الرسم الـ [[<figcaption>]] آخر ابن (تحت)، وفي الكود أول ابن (فوق). الاتنين مسموحين، والعادة: وصف الصورة تحتها وعنوان الكود أو الجدول فوقه.
- الرسم ليه [[aria-label]] بيوصف اللي فيه (٣ دواير بتكبر)، والـ [[<figcaption>]] بيقول هو عن إيه. مش نفس الجملة.
- في المقولة: الكلام جوه [[<blockquote>]]، والاسم واسم الدفتر (جوه [[<cite>]]) في [[<figcaption>]].
- جوه [[<pre>]] علامة [[<]] مكتوبة [[&lt;]] وعلامة [[>]] مكتوبة [[&gt;]]. لو اتكتبوا عادي المتصفح هيعمل قايمة حقيقية بدل ما يعرض الكود.

**الغلطة الشائعة:** تنسخ الكود جوه [[<pre>]] زي ما هو. جرّبها: القايمة هتترسم، والكود مش هيبان.

~~~text الناتج
figure=3  figcaption=3  a=3  blockquote=1  cite=1
كل href ليه id موجود: true   (#fig-1 #code-1 #quote-1)
مكان figcaption:  fig-1 آخر ابن   code-1 أول ابن   quote-1 آخر ابن
Nu Html Checker: صفر errors
على عرض 360: مفيش scroll أفقي
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الكود في أول الحل فيه ٤ غلطات: اللوجو ملفوف بـ [[<figure>]]، وصورة الفرع الـ [[<figcaption>]] بتاعها في النص بين فقرة والصورة، والصورة نفسها من غير نص بديل، ورأي العميل الـ [[<figcaption>]] بتاعه جوه الـ [[<blockquote>]]. صلّحهم.`, done: R`الـ validator قبل التصليح طلّع errors وبعده صفر، واللوجو بقى من غير [[<figure>]]، وكل [[<figcaption>]] آخر ابن لـ [[<figure>]]، والصورة ليها نص بديل مختلف عن الوصف.`, work: { h: 322, solAt: 1, start: R`<header>
  <figure>
    <svg role="img" aria-label="لوجو مخبز السنابل" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#c2410c"/></svg>
  </figure>
</header>
<figure>
  <p>صورة الفرع الجديد:</p>
  <figcaption>الفرع الجديد</figcaption>
  <svg width="160" height="90" viewBox="0 0 160 90"><rect width="160" height="90" fill="#d9a441"/><rect x="60" y="45" width="40" height="45" fill="#7c2d12"/></svg>
</figure>
<blockquote>
  <p>أحسن عيش في المنطقة.</p>
  <figcaption>كريم عادل</figcaption>
</blockquote>`, checks: [
              { say: R`اللوجو من غير [[<figure>]]`, q: "header figure", n: 0 },
              { say: R`صورة الفرع الرسم جواها [[<svg>]] ليه [[aria-label]] (نص بديل)`, q: "figure svg[aria-label]", n: 1 },
              { say: R`كل [[<figcaption>]] آخر ابن في [[<figure>]] بتاعه`, q: "figure > figcaption:last-child", n: 2 },
              { say: R`مفيش [[<figcaption>]] جوه [[<blockquote>]]`, q: "blockquote figcaption", n: 0 },
              { say: R`مفيش فقرة [[<p>]] تايهة جوه [[<figure>]] قبل الصورة`, q: "figure > p", n: 0 },
            ] }, sol: R`قبل:

~~~live 322 قبل
<header>
  <figure>
    <svg role="img" aria-label="لوجو مخبز السنابل" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#c2410c"/></svg>
  </figure>
</header>
<figure>
  <p>صورة الفرع الجديد:</p>
  <figcaption>الفرع الجديد</figcaption>
  <svg width="160" height="90" viewBox="0 0 160 90"><rect width="160" height="90" fill="#d9a441"/><rect x="60" y="45" width="40" height="45" fill="#7c2d12"/></svg>
</figure>
<blockquote>
  <p>أحسن عيش في المنطقة.</p>
  <figcaption>كريم عادل</figcaption>
</blockquote>
~~~

~~~text Nu Html Checker على «قبل»
error: Element “svg” not allowed as child of element “figure” in this context.
error: Element “figcaption” not allowed as child of element “blockquote” in this context.
~~~

أول error صياغته غريبة: هو بيشتكي من الـ [[<svg>]] اللي جه **بعد** الـ [[<figcaption>]]. معناه إن الـ [[<figcaption>]] مبقاش آخر ابن.

بعد:

~~~live 298 بعد
<header>
  <svg role="img" aria-label="لوجو مخبز السنابل" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#c2410c"/></svg>
</header>
<figure>
  <svg role="img" aria-label="واجهة محل لونها دهبي وبابها بني" width="160" height="90" viewBox="0 0 160 90"><rect width="160" height="90" fill="#d9a441"/><rect x="60" y="45" width="40" height="45" fill="#7c2d12"/></svg>
  <figcaption>الفرع الجديد في شارع النخيل.</figcaption>
</figure>
<figure>
  <blockquote>
    <p>أحسن عيش في المنطقة.</p>
  </blockquote>
  <figcaption>كريم عادل</figcaption>
</figure>
~~~

**الأربع تصليحات:**

- **اللوجو:** الـ [[<figure>]] اتشال. اللوجو مش شكل بيتشاور عليه. والـ validator مكانش بيشتكي منه، لأن الكود سليم والمعنى هو اللي غلط.
- **مكان الوصف:** الصورة الأول وبعدها [[<figcaption>]] آخر ابن. وفقرة «صورة الفرع الجديد:» اتشالت لأنها تكرار للوصف.
- **النص البديل:** الصورة خدت [[role="img"]] و [[aria-label]] بيوصف اللي فيها («واجهة محل لونها دهبي وبابها بني»)، والوصف بيقول هي إيه («الفرع الجديد في شارع النخيل»). في «قبل» الصورة مكانتش ظاهرة لقارئ الشاشة باسم خالص، والـ validator ممسكهاش.
- **المقولة:** اتلفّت بـ [[<figure>]]، والـ [[<figcaption>]] خرج من الـ [[<blockquote>]] وبقى أخوه.

**الغلطة الشائعة:** تصلّح الـ errors الاتنين وتقف. الغلطتين التانيين (اللوجو والنص البديل) مش errors، ومحدش هيقولك عليهم.

~~~text الناتج
قبل:  شجرة الـ accessibility:
      banner › figure › image "لوجو مخبز السنابل"
      figure › paragraph ، Figcaption "الفرع الجديد" ، image (من غير اسم)
      blockquote › paragraph ، Figcaption "كريم عادل"
      Nu Html Checker: 2 errors
بعد:  banner › image "لوجو مخبز السنابل"
      figure › image "واجهة محل لونها دهبي وبابها بني" ، Figcaption "الفرع الجديد في شارع النخيل."
      figure › blockquote ، Figcaption "كريم عادل"
      Nu Html Checker: صفر errors
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** معرض من ٣ أعلام إشارة لنادي مراكب متخيل، مرسومين بـ [[<svg>]] من مستطيلات ودواير بس: علم أحمر كله، وعلم نصه أصفر ونصه أزرق، وعلم أخضر في نصه دايرة بيضا. كل علم [[<figure>]] بوصفه، والتلاتة جوه [[<figure>]] واحد ليه وصف للمجموعة.`, done: R`فيه ٤ [[<figure>]] (واحد خارجي وتلاتة جواه) و ٤ [[<figcaption>]]، وكل علم ليه نص بديل بيوصف شكله ووصف بيقول معناه، ووصف المجموعة أول ابن للـ [[<figure>]] الخارجي، والـ validator صفر errors.`, work: { h: 460, start: R`<h1>معرض أعلام الإشارة</h1>
تلات أعلام بيستخدمهم نادي المراكب (اسم متخيل)
علم ١: ممنوع النزول. (علم أحمر كله)
علم ٢: انزل بحذر. (نصه الفوقاني أصفر ونصه التحتاني أزرق)
علم ٣: البحر هادي. (أخضر في نصه دايرة بيضا)`, checks: [
              { say: R`فيه ٤ [[<figure>]]: واحد خارجي وتلاتة جواه`, q: "figure", n: 4 },
              { say: R`الـ [[<figure>]] التلاتة الصغيرين جوه الخارجي`, q: "figure figure", n: 3 },
              { say: R`كل علم رسمة [[<svg>]] ليها [[aria-label]]`, q: "figure figure svg[aria-label]", n: 3 },
              { say: R`٤ [[<figcaption>]]: وصف لكل علم ووصف للمجموعة`, q: "figcaption", n: 4 },
              { say: R`وصف المجموعة أول ابن للـ [[<figure>]] الخارجي`, q: "figure > figcaption:first-child", n: 1 },
              { say: R`العلم الأخضر فيه [[<circle>]] واحدة`, q: "svg circle", n: 1 },
            ] }, sol: R`~~~live 460 معرض أعلام الإشارة
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معرض أعلام الإشارة</title>
</head>
<body>
<main>
  <h1>معرض أعلام الإشارة</h1>
  <figure>
    <figcaption>تلات أعلام بيستخدمهم نادي المراكب (اسم متخيل)</figcaption>
    <figure>
      <svg role="img" aria-label="علم أحمر كله" width="90" height="60" viewBox="0 0 90 60">
        <rect width="90" height="60" fill="#b91c1c"/>
      </svg>
      <figcaption>علم ١: ممنوع النزول.</figcaption>
    </figure>
    <figure>
      <svg role="img" aria-label="علم نصه الفوقاني أصفر ونصه التحتاني أزرق" width="90" height="60" viewBox="0 0 90 60">
        <rect width="90" height="30" fill="#facc15"/>
        <rect y="30" width="90" height="30" fill="#1d4ed8"/>
      </svg>
      <figcaption>علم ٢: انزل بحذر.</figcaption>
    </figure>
    <figure>
      <svg role="img" aria-label="علم أخضر في نصه دايرة بيضا" width="90" height="60" viewBox="0 0 90 60">
        <rect width="90" height="60" fill="#15803d"/>
        <circle cx="45" cy="30" r="14" fill="#fff"/>
      </svg>
      <figcaption>علم ٣: البحر هادي.</figcaption>
    </figure>
  </figure>
</main>
</body>
</html>
~~~

**الرسم:** كل [[<svg>]] عرضه 90 وارتفاعه 60. [[<rect>]] مستطيل ([[width]] و [[height]] و [[y]] لبدايته من فوق) و [[<circle>]] دايرة ([[cx]] و [[cy]] مركزها و [[r]] نصف قطرها) و [[fill]] اللون. التفاصيل في درس «SVG».

**الهيكل:**

- الـ [[<figure>]] الخارجي الـ [[<figcaption>]] بتاعه **أول** ابن، فوصف المجموعة طالع فوق.
- كل علم [[<figure>]] جواه، والـ [[<figcaption>]] بتاعه آخر ابن.
- النص البديل بيقول الشكل («نصه الفوقاني أصفر ونصه التحتاني أزرق») لأن اللي مش شايف محتاج يعرف العلم شكله إيه. والوصف بيقول المعنى («انزل بحذر»).
- كل [[<figure>]] جواني بيتدخّل 40px كمان عن الخارجي، فالأعلام طالعة داخلة 80px. ده الـ margin الافتراضي، وبيتصفّر بالـ CSS.

**الغلطة الشائعة:** تحط التلات أوصاف في [[<figcaption>]] واحد طويل. مش غلط (والمواصفة فيها مثال كده)، بس مش هتعرف تربط كل وصف بعَلَمه.

~~~text الناتج
figure=4  figcaption=4
شجرة الـ accessibility:
figure
  Figcaption   "تلات أعلام بيستخدمهم نادي المراكب (اسم متخيل)"
  figure › image "علم أحمر كله" ، Figcaption "علم ١: ممنوع النزول."
  figure › image "علم نصه الفوقاني أصفر ونصه التحتاني أزرق" ، Figcaption "علم ٢: انزل بحذر."
  figure › image "علم أخضر في نصه دايرة بيضا" ، Figcaption "علم ٣: البحر هادي."
Nu Html Checker: صفر errors
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك كتب [[<img alt="شكل ٢: الاشتراكات اتضاعفت">]] وتحتها [[<figcaption>]] فيه نفس الجملة بالظبط. اشرح له في ٣ سطور الفرق بين [[alt]] و [[<figcaption>]]، واكتب نسخة صح لرسم فيه ٣ أعمدة: يناير ٢٠، فبراير ٣٥، مارس ٦٠.`, done: R`شرحك فيه: مين بيشوف كل واحد، وكل واحد بيقول إيه، وليه التكرار وحش. والنسخة الصح البديل فيها بيقول الأرقام والوصف بيقول الخلاصة.`, sol: R`إجابة نموذجية:

1. [[alt]] بديل الصورة للي مش شايفها: بيقول **اللي فيها**. و [[<figcaption>]] ظاهر للكل: بيقول **هي عن إيه** أو تطلع منها بإيه.
2. لو الاتنين نفس الجملة، قارئ الشاشة هيقراها مرتين ورا بعض، واللي شايف مخدش أي معلومة زيادة.
3. والبديل اللي بيبدأ بـ «شكل ٢:» بيضيّع أهم حاجة: اللي مش شايف الرسم لسه ميعرفش الأرقام.

~~~live 178 النسخة الصح
<figure>
  <svg role="img" aria-label="تلات أعمدة: يناير ٢٠، فبراير ٣٥، مارس ٦٠" width="180" height="90" viewBox="0 0 180 90">
    <rect x="15" y="60" width="35" height="30" fill="#0f766e"/>
    <rect x="72" y="38" width="35" height="52" fill="#0f766e"/>
    <rect x="130" y="0" width="35" height="90" fill="#0f766e"/>
  </svg>
  <figcaption>شكل ٢: الاشتراكات اتضاعفت ٣ مرات من يناير لمارس.</figcaption>
</figure>
~~~

البديل: «تلات أعمدة: يناير ٢٠، فبراير ٣٥، مارس ٦٠» (البيانات نفسها). والوصف: «شكل ٢: الاشتراكات اتضاعفت ٣ مرات من يناير لمارس» (الاسم والخلاصة).

**الغلطة الشائعة:** تسيب [[alt]] فاضي وتقول «الوصف موجود في الـ [[<figcaption>]]». الوصف مبيقولش اللي في الصورة، فاللي مش شايف خد العنوان من غير المحتوى.

~~~text الناتج
شجرة الـ accessibility:
figure
  image "تلات أعمدة: يناير ٢٠، فبراير ٣٥، مارس ٦٠"
  Figcaption   "شكل ٢: الاشتراكات اتضاعفت ٣ مرات من يناير لمارس."
النص البديل ≠ نص الوصف: true
~~~` },
          ]
        },
      ]
    }
]);
